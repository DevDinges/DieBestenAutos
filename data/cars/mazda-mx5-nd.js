registerAutoDuelVehicle({
  roster: {
    id: 'mazda-mx5-nd',
    number: '21',
    carType: 'roadster',
    gridOrder: 21,
    gridLabel: 'Mazda MX-5 (ND)',
    yearMake: '2015-2026 MAZDA',
    shortTitle: 'MX-5 (ND)',
    fullName: '2015-2026 Mazda MX-5 (ND)',
    rarityClass: 'rarity-epic',
    rarityLabel: { en: "DRIVER'S ICON", de: 'FAHRER-IKONE', ru: 'ИКОНА ДРАЙВА' },
    drivetrain: 'RWD',
    image: 'assets/mazda-mx5-nd.webp',
    defaultEngineId: '2.0-skyactiv-g-184',
    productionSite: {
      country: 'JP',
      en: 'Japan (Hiroshima)',
      de: 'Japan (Hiroshima)',
      ru: 'Япония (Хиросима)'
    },

    sharedSpecs: {
      rustProtection: '@rustWatch',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLow',
      rideTuning: { en: 'Balanced Sport · Bilstein on Sport Trims', de: 'Ausgewogen Sportlich · Bilstein je nach Linie', ru: 'Сбалансированная · Bilstein в топ-версиях' },
      highwayNoise: { en: '~74 dB · Roadster Roof Wind', de: '~74 dB · Dach- & Windgeräusche', ru: '~74 дБ · Шум крыши и ветра' },
      cabinMaterials: { en: 'Body-Color Door Caps · Tight Cockpit', de: 'Lackierte Türleisten · Enges Cockpit', ru: 'Вставки в цвет кузова · Тесный кокпит' },
      controls: '@physButtons',
      turningCircle: '9.4 m',
      visibility: { en: 'Open Front · Blind Rear Quarters (Top Up)', de: 'Gute Frontsicht · Tote Winkel geschlossen', ru: 'Хороший обзор вперёд · Слепые зоны с крышей' },
      euroNcap: '★★★★☆ (2015)',
      safetyTech: { en: '✓ ESP · ✓ 4 Airbags · ✓ City AEB (ND2+)', de: '✓ ESP · ✓ 4 Airbags · ✓ City-Notbrems (ND2+)', ru: '✓ ESP · ✓ 4 подушки · ✓ AEB (с ND2)' },
      rearRoom: { en: '✕ 2-Seater Only (No Rear Bench)', de: '✕ Reiner Zweisitzer (Kein Fond)', ru: '✕ Строго 2 места (заднего ряда нет)' },
      isofixEntry: { en: '1× Passenger ISOFIX · Low Sill', de: '1× Beifahrer-ISOFIX · Tiefer Einstieg', ru: '1× ISOFIX спереди · Низкая посадка' },
      bootVolume: '130 L (ST) / 127 L (RF)',
      seatUtility: { en: 'Fixed 2-Seat Bulkhead · No Glovebox', de: 'Feste Rückwand · Kein Handschuhfach', ru: 'Глухая перегородка · Без бардачка' },
      payloadRoof: '165 kg · 0 kg Roof',
      towingBraked: '0 kg',
      driveline: 'RWD · Front-Mid Engine',
      chassisFeel: { en: 'Featherweight 50:50 Balance', de: 'Federleichte 50:50-Balance', ru: 'Лёгкое шасси с развесовкой 50:50' },
      braking1000: '~34.8 m',
      brakeSetup: '@discs4',
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Mazda SKYACTIV-MT 6-Speed Manual', de: 'Mazda SKYACTIV-MT 6-Gang-Schaltgetriebe', ru: 'Mazda SKYACTIV-MT 6-ст. МКПП' } },
            { k: 'gearsStages', v: { en: '6 Forward (Direct-Linkage Shifter) + Reverse', de: '6 Vorwärts (Direkt-Schaltgestänge) + R', ru: '6 вперёд (прямой привод кулисы) + R' } },
            { k: 'fluidService', v: { en: '75W-80 GL-4 Oil (~60,000 km)', de: '75W-80 GL-4 Getriebeöl (~60.000 km)', ru: 'Масло 75W-80 GL-4 (~60 тыс. км)' } }
          ],
          note: { en: 'Short-throw direct-linkage manual is benchmark-crisp; 2015–2017 ND1 2.0 units had fragile 2nd/3rd gear teeth under hard launches.', de: 'Direktes Schaltgefühl auf Referenz-Niveau; frühe ND1 2.0 (2015–2017) zeigten vereinzelt schwache 2./3.-Gang-Zahnräder.', ru: 'Эталонная чёткость кулисы; на ранних ND1 2.0 (2015–2017) встречались слабые шестерни 2-й/3-й передачи.' }
        },
        clutchDmf: '@clutchSingle',
        driveline: {
          specs: [
            { k: 'driveLayout', v: { en: 'Front-Mid Engine · Rear-Wheel Drive', de: 'Front-Mittelmotor · Hinterradantrieb', ru: 'Передний среднемоторный · Задний привод' } },
            { k: 'diffAxles', v: { en: 'Power Plant Frame (PPF) + Rear Diff', de: 'Power-Plant-Frame (PPF) + Heckdiff', ru: 'Силовая рама PPF + задний редуктор' } }
          ],
          note: { en: 'Aluminum Power Plant Frame rigidly links gearbox and differential for zero driveline slack.', de: 'Der Aluminium-PPF verbindet Getriebe und Differenzial verwindungssteif ohne Spiel.', ru: 'Алюминиевая балка PPF жёстко связывает КПП и редуктор для мгновенного отклика.' }
        }
      },
      buildQualityRust: {
        rustProtection: {
          specs: [
            { k: 'bodyProtection', v: { en: 'Aluminum Hood, Trunk, Wings & Front Subframe', de: 'Alu-Hauben, Kotflügel & Vorderachsträger', ru: 'Алюминиевые капот, крылья и передний подрамник' } },
            { k: 'underbody', v: { en: 'Light Factory Coating (Seal If Winter-Driven)', de: 'Dünner Werksschutz (bei Winterbetrieb versiegeln)', ru: 'Тонкий заводской антикор (нужна обработка зимой)' } },
            { k: 'rustWarranty', v: { en: '12 Years Perforation', de: '12 Jahre Durchrostungsgarantie', ru: '12 лет от сквозной коррозии' } }
          ],
          note: { en: 'Aluminum outer panels resist rust, but steel rear subframe and sills need cavity wax for salted winter roads.', de: 'Alu-Teile rosten nicht, aber Stahl-Hinterachse und Schweller brauchen bei Streusalz Hohlraumwachs.', ru: 'Алюминиевые панели не ржавеют, но стальной задний подрамник зимой требует антикора.' }
        },
        suspensionWear: '@suspDoubleWishbone'
      },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'Double-Wishbone Front / Multi-Link Rear', de: 'Doppelquerlenker vorn / Mehrlenker hinten', ru: 'Двухрычажка спереди / многорычажка сзади' } }],
          note: { en: 'Supple suspension travel absorbs rough B-roads remarkably well; Sport Bilstein dampers firm up sharp bumps.', de: 'Überraschend geschmeidiges Fahrwerk auf Landstraßen; Bilstein-Dämpfer reagieren auf Querfugen straffer.', ru: 'Неожиданно энергоёмкая подвеска для родстера; стойки Bilstein жёстче на стыках.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~74 dB(A) Soft Top / ~72 dB(A) RF Closed', de: '~74 dB(A) Softtop / ~72 dB(A) RF geschlossen', ru: '~74 дБ(А) мягкий верх / ~72 дБ(А) RF закрытая' } }],
          note: { en: 'Wind and tyre roar rise noticeably above 110 km/h; RF hardtop cuts motorway fatigue slightly.', de: 'Ab 110 km/h dominieren Wind- und Abrollgeräusche; das RF-Hardtop dämmt etwas ruhiger.', ru: 'После 110 км/ч заметны ветер и шины; жёсткая крыша RF немного тише.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Body-Colored Upper Door Caps · Tight Ergonomics', de: 'Lackierte Tür-Oberteile · Kompakte Ergonomie', ru: 'Окрашенные накладки дверей · Плотная посадка' } },
            { k: 'seatUpholstery', v: { en: 'Cloth, Leather, or Recaro Alcantara', de: 'Stoff, Leder oder Recaro-Alcantara', ru: 'Ткань, кожа или Recaro-алькантара' } }
          ],
          note: { en: 'Driver-centric cabin feels snug over 1.85 m; check lower seat-bolster leather wear and MZD screen delamination.', de: 'Ab 1,85 m Körpergröße wird es eng; auf abgewetzte Sitzwangen und MZD-Display-Blasen achten.', ru: 'Водителям выше 185 см тесновато; проверяйте боковины кресел и расслоение экрана MZD.' }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: { specs: [{ k: 'turningDiam', v: '9.4 m' }, { k: 'bodyDimensions', v: '3,915 × 1,735 mm' }], note: { en: 'Sub-4-meter footprint and 9.4 m lock make city parking effortless.', de: 'Unter 4 m Länge und 9,4 m Wendekreis machen Einparken kinderleicht.', ru: 'Длина до 4 м и разворот 9,4 м делают парковку элементарной.' } },
        visibility: { specs: [{ k: 'sightlines', v: { en: 'Panoramic Top-Down · Thick Rear Corners Top-Up', de: 'Offen perfekt · Geschlossen breite Heckzone', ru: 'Идеально без крыши · Широкие стойки с крышей' } }], note: { en: 'Rear camera (ND2+) or parking sensors are valuable when reversing with the roof closed.', de: 'Rückfahrkamera (ND2+) oder Parksensoren helfen beim Rangieren mit geschlossenem Dach enorm.', ru: 'Камера (с ND2) и парктроники очень выручают при парковке с закрытой крышей.' } }
      },
      safetyProtection: {
        euroNcap: { specs: [{ k: 'ncapOverall', v: '★★★★☆ (2015)' }, { k: 'airbagsCount', v: { en: '4 Airbags + Active Pop-Up Hood', de: '4 Airbags + aktive Motorhaube', ru: '4 подушки + активный капот' } }], note: { en: 'Four stars reflect 2015 active-assist scoring; ND2/ND3 added AEB and blind-spot monitoring.', de: '4 Sterne wegen fehlender 2015er Assistenzpunkte; ND2/ND3 brachten Notbrems und Totwinkelwarner.', ru: '4 звезды из-за нехватки ассистентов в 2015 г.; с ND2 появились AEB и контроль слепых зон.' } },
        safetyTech: { specs: [{ k: 'activeAssists', v: { en: '✓ ESP · ✓ Lane Warning · ✓ City AEB (2018+)', de: '✓ ESP · ✓ Spurwarner · ✓ City-Notbrems (ab 2018)', ru: '✓ ESP · ✓ Контроль полосы · ✓ AEB (с 2018)' } }], note: { en: 'Check rollover hoops and active bonnet sensors if front bumper has been repainted.', de: 'Nach Frontschäden Sensoren der aktiven Motorhaube prüfen lassen.', ru: 'После ремонта передка проверяйте датчики активного капота.' } }
      },
      passengerSpaceErgonomics: {
        rearRoom: { specs: [{ k: 'wheelbase', v: '2,310 mm' }], note: { en: 'Strictly a two-seat roadster with minimal cabin storage behind the seats.', de: 'Reiner Zweisitzer mit zwei kleinen Staufächern hinter den Sitzen.', ru: 'Строго двухместный родстер с парой небольших боксов за спинками.' } },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '1× Passenger ISOFIX · Low Seating', de: '1× Beifahrer-ISOFIX · Tiefer Einstieg', ru: '1× ISOFIX спереди · Низкий порог' } }], note: { en: 'Passenger airbag deactivation switch allows a child seat, though entry is very low.', de: 'Beifahrer-Airbag abschaltbar für einen Kindersitz, Einstieg liegt jedoch sehr tief.', ru: 'Подушка пассажира отключается для детского кресла, но садиться низко.' } }
      },
      interiorBootSpace: {
        bootVolume: { specs: [{ k: 'bootUpDown', v: '130 L (Soft Top) / 127 L (RF)' }], note: { en: 'Deep rectangular well fits two cabin trolleys, but no folding seats or pass-through.', de: 'Tiefe Mulde fasst zwei Bordtrolleys, jedoch ohne Durchlade oder Umklappmöglichkeit.', ru: 'Глубокий колодец вмещает пару чемоданов ручной клади, но спинка глухая.' } },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: 'Fixed Bulkhead · Cupholders Removable', de: 'Feste Rückwand · Entnehmbare Becherhalter', ru: 'Глухая перегородка · Съёмные подстаканники' } }], note: { en: 'No traditional glovebox; lockable center bin between seatbacks holds essentials.', de: 'Kein klassisches Handschuhfach; abschließbares Fach zwischen den Sitzen.', ru: 'Привычного бардачка нет — вместо него запираемый бокс между сиденьями.' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '165 kg' }, { k: 'roofLoad', v: '0 kg (Not Approved)' }], note: { en: 'Strict 165 kg payload covers two adults plus weekend bags; zero roof-rack approval.', de: 'Knappe 165 kg Zuladung reichen für zwei Personen samt Wochenendgepäck; keine Dachlast.', ru: 'Запас 165 кг рассчитан ровно на двоих и пару сумок; нагрузка на крышу 0 кг.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '975–1,130 kg (DIN)' }], note: { en: 'Near-50:50 weight distribution and featherweight mass deliver unmatched cornering agility.', de: 'Nahezu 50:50-Gewichtsverteilung und geringes Gewicht sorgen für unerreichte Agilität.', ru: 'Развесовка близка к 50:50 и малый вес дают эталонную лёгкость в поворотах.' } },
        tractionDiff: {
          specs: [{ k: 'tractionSys', v: { en: 'RWD · Open Diff (1.5) / Torsen LSD (2.0 MT)', de: 'RWD · Offenes Diff (1.5) / Torsen-Sperre (2.0 MT)', ru: 'RWD · Свободный (1.5) / Torsen LSD (2.0 MT)' } }],
          note: { en: '2.0L manual models feature a mechanical limited-slip differential (asymmetric LSD on 2024 ND3).', de: 'Die 2.0-Handschalter bieten serienmäßig eine mechanische Differenzialsperre (asymmetrisch ab ND3).', ru: 'Версии 2.0 на механике оснащены механической блокировкой Torsen (асимметричной с ND3).' }
        }
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: '@brakeSetupDiscs4' },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        mx5PureDriving: {
          en: 'You prioritize pure driving joy: Rear-wheel drive, ~1,050 kg kerb weight, and a rifle-bolt 6-speed manual make every B-road an event.',
          de: 'Du suchst puren Fahrspaß: Hinterradantrieb, rund 1.050 kg Gewicht und die knackige 6-Gang-Schaltung machen jede Landstraße zum Erlebnis.',
          ru: 'Ты ценишь чистый драйв: Задний привод, масса около 1050 кг и эталонная 6-ст. механика дарят эмоции в каждом повороте.'
        },
        mx5ReliableNa: {
          en: 'You want trouble-free sports-car ownership: Naturally aspirated chain-driven SKYACTIV engines avoid turbo, DSG, and complex air-suspension bills.',
          de: 'Du willst sorgenfreien Sportwagen-Unterhalt: Saugmotoren mit Steuerkette ersparen dir teure Turbo-, DSG- oder Luftfahrwerk-Rechnungen.',
          ru: 'Тебе нужен надёжный спорткар без сюрпризов: Атмосферный мотор с цепью избавляет от трат на турбину, робот и пневмоподвеску.'
        },
        mx5StrongResale: {
          en: 'You value strong resale protection: Lightweight RWD roadsters are increasingly rare, keeping clean MX-5 NDs in high enthusiast demand.',
          de: 'Du achtest auf stabilen Werterhalt: Leichte Hecktriebler-Roadster werden rar und halten gepflegte ND-Modelle preisstabil.',
          ru: 'Тебе важна высокая ликвидность: Лёгкие заднеприводные родстеры становятся редкостью и отлично держат цену.'
        },
        mx5TwoSeatLimit: {
          en: 'You need family or cargo versatility: Strictly 2 seats, a 130 L boot, zero roof load, and 0 kg towing limit it to weekend or solo duties.',
          de: 'Du brauchst Familien- oder Transport-Platz: Nur 2 Sitze, 130-L-Kofferraum, null Dach- und Anhängelast setzen klare Grenzen.',
          ru: 'Тебе нужна семейная практичность: Строго 2 места, багажник 130 л, ноль нагрузки на крышу и запрет на прицеп.'
        },
        mx5HighwayNoise: {
          en: 'You commute long motorway distances daily: Cabin wind noise above 120 km/h and snug cabin width feel tiring for tall drivers on autobahn trips.',
          de: 'Du fährst täglich lange Autobahnetappen: Ab 120 km/h wird es laut, und für Fahrer über 1,85 m ist das Cockpit auf Dauer eng.',
          ru: 'Ты много ездишь по трассе: После 120 км/ч шумит ветер, а высоким водителям в тесном салоне утомительно на дальняках.'
        },
        mx5RevHappy15: {
          en: 'You want effortless low-rev surge: The 1.5L SKYACTIV-G makes peak torque high up and asks for frequent downshifts on steep hills.',
          de: 'Du willst mühelosen Durchzug aus dem Keller: Der 1.5-Sauger braucht am Berg oder beim Überholen fleißig Drehzahl.',
          ru: 'Тебе важна тяга на низах: 1,5-литровый атмосферник любит высокие обороты и требует частых переключений на подъёмах.'
        }
      }
    },
    buyerFitGroups: {
      '15-nd': {
        summary: {
          en: 'Purist lightweight roadster tuned for high-revving B-road flow and remarkably low running costs.',
          de: 'Puristischer Leichtbau-Roadster für drehfreudige Landstraßenrunden mit überraschend niedrigen Unterhaltskosten.',
          ru: 'Лёгкий пуристский родстер для серпантинов с оборотистым мотором и скромными расходами.'
        },
        ideal: ['mx5PureDriving', 'mx5ReliableNa', 'globalPetrolCityZones'],
        skip: ['mx5TwoSeatLimit', 'mx5HighwayNoise', 'mx5RevHappy15']
      },
      '20-nd': {
        summary: {
          en: 'The sweet-spot ND roadster pairing sub-7s punch and a Torsen LSD with everyday reliability and top-tier resale.',
          de: 'Der Sweet-Spot-Roadster mit kräftigem 2.0-Sauger, Torsen-Sperre, hoher Zuverlässigkeit und starkem Werterhalt.',
          ru: 'Оптимальный MX-5 ND с быстрым 2.0-литровым мотором, блокировкой Torsen, надёжностью и высокой ликвидностью.'
        },
        ideal: ['mx5PureDriving', 'mx5ReliableNa', 'mx5StrongResale'],
        skip: ['mx5TwoSeatLimit', 'mx5HighwayNoise', 'globalNoTowingHotHatch']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Aluminum Body Panels Keep Weight Down — Treat Steel Rear Subframe Early',
          strengths: [
            'Aluminum bonnet, boot lid, front wings, and front subframe resist corrosion naturally.',
            'Simple mechanical architecture ages gracefully without complex air-suspension or active aero.'
          ],
          watchouts: [
            'Factory underbody wax is thin; steel rear subframe, sills, and suspension arms rust on salted roads.',
            'Soft-top water drains behind the seats clog with leaves; RF targa drainage channels need annual clearing.'
          ],
          beforeYouBuy: [
            'Look underneath at the rear subframe and sill pinch welds for orange surface rust.',
            'Feel the carpets behind both seats for dampness from blocked roof drains.',
            'Inspect front bumper and bonnet edge for stone chips (thin Soul Red paint chips easily).'
          ]
        },
        de: {
          headline: 'Alu-Karosserieteile sparen Gewicht — Stahl-Hinterachse früh konservieren',
          strengths: [
            'Motorhaube, Kofferraumdeckel, Kotflügel und Vorderachsträger bestehen aus korrosionsfreiem Aluminium.',
            'Schlichte Technik ohne Luftfederung oder komplizierte Anbauteile altert sehr würdevoll.'
          ],
          watchouts: [
            'Dünner Werksschutz ab Werk: Stahl-Hinterachsträger und Schweller rosten bei Winterbetrieb schnell an.',
            'Verstopfte Dachabläufe hinter den Sitzen (Softtop & RF) führen bei Regen zu Wassereintritt.'
          ],
          beforeYouBuy: [
            'Auf der Bühne Hinterachsträger und Schwellerkanten auf Rostansatz prüfen.',
            'Teppich hinter beiden Sitzen auf Feuchtigkeit durch verstopfte Abläufe abtasten.',
            'Frontschürze und Haube auf Steinschläge prüfen (besonders empfindlich bei Magmarot/Soul Red).'
          ]
        },
        ru: {
          headline: 'Алюминиевые панели снижают вес — задний подрамник требует антикора',
          strengths: [
            'Капот, крышка багажника, передние крылья и передний подрамник выполнены из алюминия и не ржавеют.',
            'Простая конструкция без пневмоподвески и сложной электроники отлично переносит годы.'
          ],
          watchouts: [
            'Заводской антикор тонкий: стальной задний подрамник и кромки порогов боятся зимних реагентов.',
            'Дренажи крыши за сиденьями (и на Soft Top, и на RF) забиваются листвой и пропускают воду в салон.'
          ],
          beforeYouBuy: [
            'Осмотрите снизу задний подрамник и кромки порогов на наличие рыжего налёта.',
            'Пощупайте ковролин за сиденьями — не сыро ли там из-за забитых дренажей.',
            'Оцените передний бампер и кромку капота на сколы (особенно на цвете Soul Red).'
          ]
        }
      },
      nd1GearboxNote: {
        en: {
          headline: 'Crisp Direct-Linkage 6-MT — Verify 2nd/3rd Gear Health on 2015–2017 ND1 2.0',
          strengths: ['Benchmark mechanical shift feel with short throws and minimal linkage play.'],
          watchouts: ['Early 2015–2017 ND1 2.0L gearboxes had fragile 2nd/3rd gear teeth; later revised OEM units fixed this.'],
          beforeYouBuy: ['Perform firm 1st-to-2nd and 2nd-to-3rd shifts above 5,000 rpm listening for any crunch or whine.']
        },
        de: {
          headline: 'Knackiges 6-Gang-Getriebe — Bei 2015–2017 ND1 2.0 den 2./3. Gang prüfen',
          strengths: ['Referenz-Schaltgefühl mit extrem kurzen Wegen und direkter Mechanik.'],
          watchouts: ['Frühe ND1-2.0-Getriebe (2015–2017) zeigten teils Zahnausfall im 2./3. Gang; überarbeitete Revisionen sind standfest.'],
          beforeYouBuy: ['Kräftige Schaltvorgänge 1–2 und 2–3 bei über 5.000/min auf Kratzen oder Jaulen testen.']
        },
        ru: {
          headline: 'Эталонная 6-МКПП — на ND1 2.0 (2015–2017) проверьте 2-ю и 3-ю передачи',
          strengths: ['Короткоходная кулиса с прямым приводом задаёт стандарт класса.'],
          watchouts: ['На ранних ND1 2.0 (2015–2017) встречалась поломка зубьев 2-й/3-й передачи; поздние ревизии надёжны.'],
          beforeYouBuy: ['Проверьте чёткость переключения 1–2 и 2–3 под нагрузкой выше 5000 об/мин без хруста и гула.']
        }
      },
      nd2GearboxNote: {
        en: {
          headline: 'Reinforced ND2/ND3 6-Speed Manual with Dual-Mass Flywheel',
          strengths: [
            'Revised internal gears and dual-mass flywheel resolved early ND1 2nd/3rd-gear fragility.',
            'Direct-linkage shifter remains one of the best manual transmissions on sale.'
          ],
          watchouts: ['Keep 60,000 km manual gearbox and Torsen differential oil changes for smooth cold shifts.'],
          beforeYouBuy: ['Test cold 1st-to-2nd engagement and listen for rear differential whine at steady 70 km/h.']
        },
        de: {
          headline: 'Verstärktes ND2/ND3-6-Gang-Getriebe mit Zweimassenschwungrad',
          strengths: [
            'Überarbeitete Zahnräder und Zweimassenschwungrad behoben die frühen ND1-Schwächen.',
            'Direkte Schaltführung bleibt Benchmark unter den modernen Sportwagen.'
          ],
          watchouts: ['Getriebe- und Torsen-Differenzialöl alle 60.000 km wechseln für sauberes Kaltschalten.'],
          beforeYouBuy: ['Kalten Wechsel von Gang 1 in 2 testen und bei 70 km/h auf Diff-Jaulen achten.']
        },
        ru: {
          headline: 'Усиленная 6-МКПП ND2/ND3 с двухмассовым маховиком',
          strengths: [
            'Доработанные шестерни и маховик устранили ранние проблемы КПП первых лет.',
            'Одна из лучших механических коробок передач в индустрии по чёткости.'
          ],
          watchouts: ['Меняйте масло в МКПП и редукторе Torsen каждые 60 тыс. км для мягкого включения на холодную.'],
          beforeYouBuy: ['Проверьте включение 2-й передачи на холодную и отсутствие гула редуктора на 70 км/ч.']
        }
      }
    },
    dossierGroups: {
      'nd1-20': ['buildQualityRust', 'nd1GearboxNote'],
      'nd2-20': ['buildQualityRust', 'nd2GearboxNote'],
      'nd1-15': ['buildQualityRust'],
      'nd2-15': ['buildQualityRust']
    },

    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'SKYACTIV-MT · Direct-Linkage Manual', de: 'SKYACTIV-MT · Schaltgetriebe', ru: 'SKYACTIV-MT · Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@singleClutch' }
      },
      '6-at': {
        category: 'automatic',
        label: { en: '6-Speed Torque Auto (RF)', de: '6-Stufen-Automatik (RF)', ru: '6-ст. Автомат (RF)' },
        shortLabel: { en: '6-AT', de: '6-AT', ru: '6-АКПП' },
        subLabel: { en: 'SKYACTIV-Drive · Torque Converter', de: 'SKYACTIV-Drive · Wandlerautomatik', ru: 'SKYACTIV-Drive · Гидроавтомат' },
        specOverrides: { gearbox: '@auto6', clutchDmf: '@torqueConv' },
        subStatDeltas: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Smooth 6-AT', 'Paddle Shifters'], de: ['Sanfte 6-AT', 'Schaltwippen'], ru: ['Плавная 6-АКПП', 'Лепестки'] } }
        },
        dossier: {
          en: {
            headline: 'Durable Aisin-Based 6-Speed Torque Converter (RF Only) — Drops Mechanical LSD',
            strengths: ['Smooth urban and grand-touring shifts with zero clutch wear in traffic.'],
            watchouts: ['Automatic RF omits the mechanical Torsen LSD and slightly dulls shift engagement.'],
            beforeYouBuy: ['Check paddle-shift responsiveness and smooth D-to-R engagement when warm.']
          },
          de: {
            headline: 'Robuste 6-Stufen-Wandlerautomatik (nur RF) — ohne mechanische Sperre',
            strengths: ['Ruhiges Schalten in Stadt und Stau ohne Kupplungsverschleiß.'],
            watchouts: ['Mit Automatik entfällt die mechanische Torsen-Sperre und die Schaltfreude sinkt etwas.'],
            beforeYouBuy: ['Schaltwippen sowie ruckfreien D-R-Wechsel im warmen Zustand prüfen.']
          },
          ru: {
            headline: 'Надёжный 6-ст. гидроавтомат (только RF) — без блокировки Torsen',
            strengths: ['Плавная работа в пробках и на трассе без износа сцепления.'],
            watchouts: ['На версиях с АКПП нет механической блокировки Torsen и менее азартный отклик.'],
            beforeYouBuy: ['Проверьте работу подрулевых лепестков и мягкость переключения D–R на горячую.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'ATF FZ fluid drain & fill service', de: 'ATF-FZ-Getriebeölwechsel', ru: 'Замена жидкости ATF FZ' },
              cost: '€240–€350'
            }
          ],
          critical: []
        }
      }
    },

    engines: [
      {
        id: '1.5-skyactiv-g-131',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: '15-nd',
        dossierGroup: 'nd1-15',
        isDefault: false,
        fuelType: 'petrol',
        hp: 131,
        drivetrain: 'RWD',
        engineBadge: '1.5L SKYACTIV-G • 131 HP',
        engineSubLabel: {
          en: '1.5L SKYACTIV-G (08/2015–07/2018) • 6-MT • 150 Nm',
          de: '1.5L Sauger SKYACTIV-G (08/2015–07/2018) • 6-Gang • 150 Nm',
          ru: '1.5L Атмосферный SKYACTIV-G (08/2015–07/2018) • 6-МКПП • 150 Н·м'
        },
        originalMsrp: { en: '€22,990 New', de: '22.990 € Neu', ru: '€22 990 новый' },
        estUsedPrice: '€17,200',
        perkLabel: { en: '7,500 rpm Revver • Lightest ND (~975 kg)', de: '7.500/min Drehfreude • Leichtester ND (~975 kg)', ru: '7500 об/мин • Самый лёгкий ND (~975 кг)' },
        remarkablePositives: {
          en: [
            'Featherweight ~975 kg kerb weight makes steering telepathic',
            'Eager 7,500 rpm naturally aspirated engine loves chasing redline',
            'Crisp direct-linkage 6-speed manual shifts with short throws',
            'Low 5.7–6.4 L/100km fuel economy and modest road tax',
            'Simple timing-chain engine with strong value retention'
          ],
          de: [
            'Federleichte ~975 kg Leergewicht sorgen für direktes Einlenken',
            'Drehfreudiger Sauger bis 7.500/min belohnt aktives Fahren',
            'Knackige 6-Gang-Schaltung mit extrem kurzen Wegen',
            'Unter 6,5 L/100km Praxisverbrauch und niedrige Kfz-Steuer',
            'Robuster Kettenmotor ohne Turbo mit sehr hohem Werterhalt'
          ],
          ru: [
            'Минимальная масса ~975 кг дарит острую и лёгкую рулёжку',
            'Азартный атмосферник охотно крутится до 7500 об/мин',
            'Эталонная 6-ст. механика с короткими и чёткими ходами',
            'Реальный расход до 6,5 л/100 км и скромный транспортный налог',
            'Простой цепной мотор без турбины отлично держит цену'
          ]
        },
        notableNegatives: {
          en: [
            '150 Nm torque requires frequent downshifts on steep hills',
            'Open differential (no Torsen LSD) on 1.5L European models',
            'Tiny 130 L boot and strict 2-seat / 0 kg towing limits',
            'Noticeable wind roar above 120 km/h on long motorway runs',
            'Early ND1 MZD screen lacks factory CarPlay and can delaminate'
          ],
          de: [
            '150 Nm Drehmoment erfordern am Berg häufiges Zurückschalten',
            'Kein mechanisches Torsen-Sperrdifferenzial im 1.5L-Modell',
            'Nur 130 L Kofferraum, 2 Sitze und 0 kg Anhängelast',
            'Deutliche Windgeräusche ab 120 km/h auf der Autobahn',
            'Frühes ND1-MZD-Display ohne CarPlay neigt zu Blasenbildung'
          ],
          ru: [
            'Скромный момент 150 Н·м требует частых переключений на подъёмах',
            'На 1.5L для Европы нет механической блокировки Torsen',
            'Багажник 130 л, строго 2 места и запрет на буксировку прицепа',
            'Заметный шум ветра на трассе при скорости выше 120 км/ч',
            'Ранний экран MZD без CarPlay склонен к расслоению тачскрина'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5L I4 SKYACTIV-G (P5-VP)', de: '1.5L Reihenvierzylinder Sauger', ru: '1.5L R4 Атмосферный (P5-VP)' },
          forcedInduction: '@na',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          tractionDiff: { en: 'RWD · Open Differential', de: 'RWD · Offenes Differenzial', ru: 'RWD · Свободный дифференциал' },
          sprint0100: '8.3 s',
          topSpeed: '204 km/h',
          peakTorque: '150 Nm @ 4,800 rpm',
          passingPunch: { en: 'Rev-Happy · Needs Downshifts', de: 'Drehfreudig · Braucht Drehzahl', ru: 'Крутильный · Любит обороты' },
          realWorldFuel: '5.7–6.4 L/100km',
          tankRange: '45 L (~740 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.6,
            badges: { en: ['Chain-Driven NA', 'Low Thermal Stress'], de: ['Ketten-Sauger', 'Kaum Defekte'], ru: ['Цепной атмосферник', 'Высокий ресурс'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.5L SKYACTIV-G Naturally Aspirated (P5-VP)', de: '1.5L SKYACTIV-G Reihenvierzylinder Sauger', ru: '1.5L SKYACTIV-G рядный 4-цил. атмосферный' } },
                  { k: 'displacement', v: '1,496 cc (13.0:1 CR)' },
                  { k: 'output', v: { en: '96 kW (131 HP) @ 7,000 rpm', de: '96 kW (131 PS) @ 7.000/min', ru: '96 кВт (131 л.с.) @ 7000 об/мин' } }
                ],
                note: { en: 'High-compression naturally aspirated unit with zero turbo hardware and a robust timing chain.', de: 'Hochverdichteter Saugmotor ohne Turbolader mit haltbarer Steuerkette.', ru: 'Высокостепенный атмосферник без турбины с надёжной цепью ГРМ.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Bulletproof 1.5L Chain-Driven NA — Built to Rev Past 200,000 km',
                strengths: [
                  'Zero turbocharger, intercooler, or dual-mass flywheel complexity.',
                  '1.5L gearbox handles 150 Nm effortlessly with far fewer failures than early 2.0 ND1 units.'
                ],
                watchouts: [
                  'Direct injection builds gradual intake valve carbon deposits after 100,000+ km.',
                  'High 13.0:1 compression responds best to fresh spark plugs and quality 95+ RON fuel.'
                ],
                beforeYouBuy: [
                  'Listen for smooth cold idle and clean revving all the way to 7,500 rpm.',
                  'Check stamped annual 10–15k km oil change records.',
                  'Inspect underbody rear subframe and roof drain carpets for moisture.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual synthetic oil & cabin/air filters', cost: '€160–€230', ifIgnored: 'Varnish & VVT sluggishness', damageCost: '€450+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & gearbox/diff oil refresh', cost: '€240–€340', ifIgnored: 'Notchy cold shifts & misfires', damageCost: '€600–€950' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Intake valve walnut blast & serpentine belt', cost: '€320–€480', ifIgnored: 'Rough idle & belt snap', damageCost: '€900–€1,400' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Coolant flush, water pump & clutch kit check', cost: '€480–€780', ifIgnored: 'Overheating or clutch slip', damageCost: '€1,200+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Dampers, suspension bushes & rear subframe rust coat', cost: '€550–€900', ifIgnored: 'Loose handling & MOT rust fail', damageCost: '€1,500+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain tensioner check & catalytic converter', cost: '€650–€1,100', ifIgnored: 'Emissions failure or chain rattle', damageCost: '€2,200+' }
                ]
              },
              de: {
                headline: 'Unverwüstlicher 1.5L-Ketten-Sauger — Ideal für hohe Drehzahlen & Laufleistung',
                strengths: [
                  'Kein Turbolader, kein Ladeluftkühler und kein Zweimassenschwungrad.',
                  'Das Getriebe verkraftet die 150 Nm souverän ohne die frühen 2.0-ND1-Probleme.'
                ],
                watchouts: [
                  'Direkteinspritzung führt ab 100.000 km zu leichten Verkokungen an den Einlassventilen.',
                  'Hohe 13,0:1-Verdichtung dankt frische Zündkerzen und sauberen 95-Oktan-Sprit.'
                ],
                beforeYouBuy: [
                  'Ruhigen Kaltstart und sauberes Hochdrehen bis 7.500/min prüfen.',
                  'Jährliche Ölwechsel-Nachweise (alle 10–15 Tkm) kontrollieren.',
                  'Hinterachsträger auf Rost und Teppich hinter Sitzen auf Nässe prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Filterservice', cost: '160–230 €', ifIgnored: 'Träge Phasenverstellung', damageCost: '450 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Iridium-Zündkerzen & Getriebe-/Difföl wechseln', cost: '240–340 €', ifIgnored: 'Hakelige Schaltung & Aussetzer', damageCost: '600–950 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Einlassventile reinigen & Keilrippenriemen', cost: '320–480 €', ifIgnored: 'Unruhiger Leerlauf & Riemenriss', damageCost: '900–1.400 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kühlmittel, Wasserpumpe & Kupplungs-Check', cost: '480–780 €', ifIgnored: 'Überhitzung oder Kupplungsrutschen', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Stoßdämpfer, Buchsen & Unterbodenschutz erneuern', cost: '550–900 €', ifIgnored: 'Schwammiges Fahrwerk & HU-Rostmangel', damageCost: '1.500 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Kettenspanner & Katalysator prüfen', cost: '650–1.100 €', ifIgnored: 'AU-Ausfall oder Kettenrasseln', damageCost: '2.200 €+' }
                ]
              },
              ru: {
                headline: 'Сверхнадёжный цепной 1.5L — легко ходит за 200 000 км',
                strengths: [
                  'Нет турбины, интеркулера и двухмассового маховика.',
                  'МКПП без труда переваривает 150 Н·м и не страдает детскими болезнями ранних 2.0.'
                ],
                watchouts: [
                  'Прямой впрыск после 100 тыс. км постепенно даёт нагар на впускных клапанах.',
                  'Степень сжатия 13.0:1 любит свежие свечи и качественный бензин АИ-95+.'
                ],
                beforeYouBuy: [
                  'Оцените ровный холодный пуск и чистую раскрутку до 7500 об/мин.',
                  'Проверьте отметки о замене масла каждые 10–15 тыс. км.',
                  'Осмотрите задний подрамник на коррозию и ковролин за спинками на влагу.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла и фильтров', cost: '€160–230', ifIgnored: 'Загрязнение фазовращателей', damageCost: '€450+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Иридиевые свечи и масло в МКПП/редукторе', cost: '€240–340', ifIgnored: 'Тугое включение и пропуски', damageCost: '€600–950' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка впуска (Walnut) и приводной ремень', cost: '€320–480', ifIgnored: 'Троение и обрыв ремня', damageCost: '€900–1 400' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Антифриз, помпа и ревизия сцепления', cost: '€480–780', ifIgnored: 'Перегрев или пробуксовка', damageCost: '€1 200+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Амортизаторы, сайлентблоки и антикор подрамника', cost: '€550–900', ifIgnored: 'Люфты шасси и коррозия', damageCost: '€1 500+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Проверка натяжителя цепи и катализатора', cost: '€650–1 100', ifIgnored: 'Провал экологии или шум цепи', damageCost: '€2 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.6, badges: { en: ['Benchmark 6-MT', 'Light PPF Drive'], de: ['Referenz-6-Gang', 'Direktantrieb'], ru: ['Эталонная 6-МКПП', 'Острый отклик'] } },
          buildQualityRust: { score: 6.8, badges: { en: ['Alu Body Panels', 'Treat Rear Subframe'], de: ['Alu-Hauben', 'Unterboden schützen'], ru: ['Алюм. панели', 'Антикор подрамника'] } },
          electronicsReliability: { score: 8.3, badges: { en: ['Simple Electronics', 'MZD Screen Check'], de: ['Robuste Elektrik', 'MZD-Display prüfen'], ru: ['Простая электрика', 'Экран MZD'] } },
          rideNoiseComfort: { score: 5.8, badges: { en: ['Supple B-Road Ride', '~74 dB Wind Roar'], de: ['Geschmeidig', '~74 dB Wind'], ru: ['Упругая подвеска', '~74 дБ ветер'] } },
          interiorQualityFeatures: { score: 6.4, badges: { en: ['Snug Cockpit', 'Physical Dials'], de: ['Enges Cockpit', 'Echte Regler'], ru: ['Плотный кокпит', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['9.4m Turning', 'Tight Roof-Up View'], de: ['9,4m Wendekreis', 'Eng geschlossen'], ru: ['Разворот 9,4м', 'Слепые зоны'] } },
          safetyProtection: { score: 6.8, badges: { en: ['4★ Euro NCAP', 'Pop-Up Hood'], de: ['4★ Euro NCAP', 'Aktive Haube'], ru: ['4★ Euro NCAP', 'Активный капот'] } },
          passengerSpaceErgonomics: { score: 3.4, badges: { en: ['2-Seater Only', 'Snug >1.85m'], de: ['Nur 2 Sitze', 'Eng ab 1,85m'], ru: ['Строго 2 места', 'Тесно >185 см'] } },
          interiorBootSpace: { score: 3.2, badges: { en: ['130L Micro Boot', 'No Glovebox'], de: ['130L Kofferraum', 'Kein Handschuhfach'], ru: ['Багажник 130 л', 'Без бардачка'] } },
          payloadTowing: { score: 2.0, badges: { en: ['165 kg Payload', '0 kg Towing / Roof'], de: ['165 kg Zuladung', '0 kg Anhänger/Dach'], ru: ['Нагрузка 165 кг', '0 кг прицеп/крыша'] } },
          accelerationOvertaking: { score: 7.3, badges: { en: ['8.3s 0–100 km/h', '7,500 rpm Redline'], de: ['8,3s 0–100 km/h', '7.500/min Limit'], ru: ['8,3с 0–100 км/ч', '7500 об/мин'] } },
          midRangeTorquePassing: { score: 4.3, badges: { en: ['150 Nm Peak', 'Needs Downshifts'], de: ['150 Nm Spitze', 'Schaltarbeit nötig'], ru: ['150 Н·м пик', 'Нужны обороты'] } },
          handlingAgility: { score: 9.2, badges: { en: ['~975 kg Mass', '50:50 RWD Balance'], de: ['~975 kg Masse', '50:50-RWD-Balance'], ru: ['~975 кг масса', 'Баланс 50:50 RWD'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['~34.8m Stop', 'Low Mass Fade-Free'], de: ['~34,8m Bremsweg', 'Kaum Fading'], ru: ['~34,8м торможение', 'Стойкость к перегреву'] } },
          efficiencyFuel: { score: 7.5, badges: { en: ['5.7–6.4 L/100km', '45L Tank'], de: ['5,7–6,4 L/100km', '45L Tank'], ru: ['5,7–6,4 л/100 км', 'Бак 45 л'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Euro 6 · 1.5L Tax', 'Roadster Ins.'], de: ['Euro 6 · 1,5L-Steuer', 'Roadster-Tarif'], ru: ['Euro 6 · Налог 1.5L', 'Тариф родстер'] } },
          maintenanceRepairCosts: {
            score: 8.6,
            badges: { en: ['Chain · No Turbo', 'Small 16" Tyres'], de: ['Kette · Kein Turbo', '16"-Reifen günstig'], ru: ['Цепь · Без турбо', 'Доступные 16" шины'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Manual gearbox & rear differential oil change', de: 'Schaltgetriebe- & Hinterachsöl wechseln', ru: 'Замена масла в МКПП и заднем редукторе' }, cost: '€150–€240' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 000 км / 6 лет' }, action: { en: 'Iridium spark plugs & roof drain channel cleaning', de: 'Iridium-Zündkerzen & Dachabläufe reinigen', ru: 'Иридиевые свечи и чистка дренажей крыши' }, cost: '€160–€260' }
              ],
              critical: [
                { when: { en: '80,000–140,000 km', de: '80.000–140.000 km', ru: '80–140 тыс. км' }, action: { en: 'Rear subframe & sill cavity anti-corrosion treatment', de: 'Hinterachsträger & Schweller konservieren', ru: 'Антикор заднего подрамника и порогов' }, cost: '€350–€650', risk: { en: 'Winter road-salt corrosion on steel subframe', de: 'Rostbefall an Achsträger durch Streusalz', ru: 'Коррозия стального подрамника от реагентов' }, damage: '€1,400–€2,400' },
                { when: { en: '60,000–110,000 km', de: '60.000–110.000 km', ru: '60–110 тыс. км' }, action: { en: 'MZD Connect touchscreen digitizer replacement', de: 'MZD-Connect-Touchscreen erneuern', ru: 'Замена тачскрина экрана MZD Connect' }, cost: '€180–€420', risk: { en: 'Screen delamination & ghost touch inputs', de: 'Spiderweb-Risse & Geistereingaben', ru: 'Расслоение стекла и ложные нажатия' }, damage: '€650+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Cult Roadster Demand', 'Low Supply'], de: ['Kult-Nachfrage', 'Knappes Angebot'], ru: ['Высокий спрос', 'Редкий формат'] } }
        }
      },

      {
        id: '1.5-skyactiv-g-132',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: '15-nd',
        dossierGroup: 'nd2-15',
        isDefault: false,
        fuelType: 'petrol',
        hp: 132,
        drivetrain: 'RWD',
        engineBadge: '1.5L SKYACTIV-G • 132 HP',
        engineSubLabel: {
          en: '1.5L SKYACTIV-G (08/2018–Present) • 6-MT • 152 Nm',
          de: '1.5L Sauger SKYACTIV-G (08/2018–Heute) • 6-Gang • 152 Nm',
          ru: '1.5L Атмосферный SKYACTIV-G (08/2018–н.в.) • 6-МКПП • 152 Н·м'
        },
        originalMsrp: { en: '€25,490 New', de: '25.490 € Neu', ru: '€25 490 новый' },
        estUsedPrice: '€21,400',
        perkLabel: { en: 'ND2/ND3 Updates • Telescopic Wheel', de: 'ND2/ND3-Updates • Teleskop-Lenkrad', ru: 'Обновления ND2/ND3 • Регулировка руля по вылету' },
        remarkablePositives: {
          en: [
            'Featherweight ~990 kg chassis with telescoping steering column',
            'Rev-happy 7,500 rpm naturally aspirated engine with Euro 6d',
            'Crisp 6-speed manual and updated CarPlay/Android Auto infotainment',
            'Low 5.8–6.5 L/100km fuel burn and affordable 16" consumables',
            'Standard City AEB and strong enthusiast resale demand'
          ],
          de: [
            'Leichte ~990 kg mit längsverstellbarer Lenksäule (ab ND2)',
            'Drehfreudiger 7.500/min-Sauger mit sauberer Euro-6d-Norm',
            'Präzises 6-Gang-Getriebe und moderneres CarPlay-Infotainment',
            'Niedrige 5,8–6,5 L/100km Verbrauch und günstige 16"-Reifen',
            'Serienmäßiger Notbremsassistent und starker Werterhalt'
          ],
          ru: [
            'Масса ~990 кг и долгожданная регулировка руля по вылету',
            'Крутильный атмосферник до 7500 об/мин класса Euro 6d',
            'Чёткая 6-МКПП и обновлённая мультимедиа с CarPlay',
            'Скромный расход 5,8–6,5 л/100 км и недорогие 16" шины',
            'Системы безопасности в базе и высокая ликвидность'
          ]
        },
        notableNegatives: {
          en: [
            '152 Nm torque still demands downshifts for brisk overtakes',
            'No mechanical Torsen LSD fitted to 1.5L European models',
            'Tiny 130 L boot, 2 seats, and zero approved towing capacity',
            'Noticeable motorway wind roar above 120 km/h',
            'Thin factory underbody wax needs sealing for winter driving'
          ],
          de: [
            '152 Nm Drehmoment brauchen beim Überholen weiter Drehzahl',
            'Auch im ND2/ND3 kein Torsen-Sperrdifferenzial beim 1.5L',
            'Kleiner 130-L-Kofferraum, 2 Sitze und 0 kg Anhängelast',
            'Spürbare Windgeräusche auf der Autobahn über 120 km/h',
            'Dünner Unterbodenschutz erfordert bei Winterbetrieb Nacharbeit'
          ],
          ru: [
            'Момент 152 Н·м по-прежнему требует переключений для обгона',
            'На 1.5L даже в ND2/ND3 нет блокировки дифференциала Torsen',
            'Минимальный багажник 130 л, 2 места и запрет на прицеп',
            'Заметный шум ветра на скорости выше 120 км/ч',
            'Тонкий заводской антикор требует защиты перед зимой'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5L I4 SKYACTIV-G (ND2/ND3)', de: '1.5L Reihenvierzylinder Sauger (ND2/ND3)', ru: '1.5L R4 Атмосферный (ND2/ND3)' },
          forcedInduction: '@na',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          tractionDiff: { en: 'RWD · Open Differential', de: 'RWD · Offenes Differenzial', ru: 'RWD · Свободный дифференциал' },
          sprint0100: '8.3 s',
          topSpeed: '204 km/h',
          peakTorque: '152 Nm @ 4,500 rpm',
          passingPunch: { en: 'Rev-Happy · Needs Downshifts', de: 'Drehfreudig · Braucht Drehzahl', ru: 'Крутильный · Любит обороты' },
          realWorldFuel: '5.8–6.5 L/100km',
          tankRange: '45 L (~730 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.7,
            badges: { en: ['Chain-Driven NA', 'Euro 6d Updated'], de: ['Ketten-Sauger', 'Euro 6d Update'], ru: ['Цепной атмосферник', 'Обновлён под Euro 6d'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.5L SKYACTIV-G Revised (ND2/ND3)', de: '1.5L SKYACTIV-G Überarbeitet (ND2/ND3)', ru: '1.5L SKYACTIV-G Обновлённый (ND2/ND3)' } },
                  { k: 'displacement', v: '1,496 cc (13.0:1 CR)' },
                  { k: 'output', v: { en: '97 kW (132 HP) @ 7,000 rpm', de: '97 kW (132 PS) @ 7.000/min', ru: '97 кВт (132 л.с.) @ 7000 об/мин' } }
                ],
                note: { en: 'Revised pistons and combustion tuning sharpen mid-range response without adding turbo complexity.', de: 'Überarbeitete Kolben und Abstimmung schärfen das Ansprechverhalten ohne Turbo-Komplexität.', ru: 'Доработанные поршни и калибровка улучшили отклик на средних оборотах без турбины.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Refined ND2/ND3 1.5L — Zero Turbo Complexity & Clean Euro 6d',
                strengths: [
                  'Revised combustion chamber and injector spray pattern improve responsiveness.',
                  'Zero turbocharger or particulate-filter maintenance worries on short drives.'
                ],
                watchouts: [
                  'Direct injection still benefits from quality fuel and occasional highway Italian tune-ups.'
                ],
                beforeYouBuy: [
                  'Verify smooth cold idle and linear pull to 7,500 rpm.',
                  'Check annual service stamps and clean underbody condition.',
                  'Confirm telescoping steering column lock and CarPlay/camera operation.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil changes & air filter service', cost: '€170–€240', ifIgnored: 'Sluggish VVT response', damageCost: '€450+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs & gearbox/differential oil service', cost: '€240–€350', ifIgnored: 'Notchy shifts & misfires', damageCost: '€600–€950' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Intake valve carbon clean & drive belt', cost: '€320–€480', ifIgnored: 'Rough idle or belt snap', damageCost: '€900–€1,400' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Coolant flush, water pump & clutch check', cost: '€480–€780', ifIgnored: 'Cooling leak or clutch slip', damageCost: '€1,200+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Shock absorbers, bushes & subframe wax coat', cost: '€550–€900', ifIgnored: 'Worn ride & subframe rust', damageCost: '€1,500+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain tensioner & catalytic converter inspection', cost: '€650–€1,100', ifIgnored: 'Emissions fail or chain noise', damageCost: '€2,200+' }
                ]
              },
              de: {
                headline: 'Verfeinerter ND2/ND3-1.5L — Maximal schlicht & Euro-6d-konform',
                strengths: [
                  'Optimierte Brennraumgeometrie und Einspritzung verbessern das Ansprechverhalten.',
                  'Kein Turbolader und kein komplexer Partikelfilter-Stress auf Kurzstrecken.'
                ],
                watchouts: [
                  'Direkteinspritzung profitiert weiterhin von gutem Kraftstoff und gelegentlicher Autobahnfahrt.'
                ],
                beforeYouBuy: [
                  'Sauberen Kaltlauf und Drehfreude bis 7.500/min testen.',
                  'Jährliche Ölwechsel und rostfreien Unterboden prüfen.',
                  'Längsverstellung des Lenkrads, Kamera und CarPlay testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Filterservice', cost: '170–240 €', ifIgnored: 'Träge Ventilsteuerung', damageCost: '450 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Getriebe-/Difföl wechseln', cost: '240–350 €', ifIgnored: 'Hakelige Gänge & Aussetzer', damageCost: '600–950 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Einlassventile reinigen & Keilriemen', cost: '320–480 €', ifIgnored: 'Unruhiger Lauf & Riemenriss', damageCost: '900–1.400 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kühlmittel, Wasserpumpe & Kupplung prüfen', cost: '480–780 €', ifIgnored: 'Überhitzung oder Rutschen', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Dämpfer, Buchsen & Unterbodenschutz', cost: '550–900 €', ifIgnored: 'Fahrwerksspiel & Rostmangel', damageCost: '1.500 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Kettenspanner & Katalysator prüfen', cost: '650–1.100 €', ifIgnored: 'AU-Mangel oder Kettenrasseln', damageCost: '2.200 €+' }
                ]
              },
              ru: {
                headline: 'Обновлённый 1.5L ND2/ND3 — максимум простоты и класс Euro 6d',
                strengths: [
                  'Доработанная форма поршней и впрыск улучшили отклик на педаль газа.',
                  'Нет турбины и проблем с короткими городскими поездками.'
                ],
                watchouts: [
                  'Прямому впрыску полезны качественное топливо и периодические прохваты по трассе.'
                ],
                beforeYouBuy: [
                  'Проверьте ровный холодный запуск и раскрутку до 7500 об/мин.',
                  'Изучите историю ежегодного ТО и состояние днища.',
                  'Проверьте работу вылета руля, камеры и CarPlay.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО: масло и фильтры', cost: '€170–240', ifIgnored: 'Задержка фазовращателей', damageCost: '€450+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи зажигания и масло МКПП/редуктора', cost: '€240–350', ifIgnored: 'Жёсткое включение и пропуски', damageCost: '€600–950' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка клапанов от нагара и ремень', cost: '€320–480', ifIgnored: 'Троение или обрыв ремня', damageCost: '€900–1 400' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Антифриз, помпа и проверка сцепления', cost: '€480–780', ifIgnored: 'Перегрев или пробуксовка', damageCost: '€1 200+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Амортизаторы, сайлентблоки и антикор', cost: '€550–900', ifIgnored: 'Стуки шасси и коррозия', damageCost: '€1 500+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Контроль натяжителя цепи и катализатора', cost: '€650–1 100', ifIgnored: 'Шум цепи или ошибки экологии', damageCost: '€2 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.7, badges: { en: ['Benchmark 6-MT', 'Light PPF Drive'], de: ['Referenz-6-Gang', 'Direktantrieb'], ru: ['Эталонная 6-МКПП', 'Острый отклик'] } },
          buildQualityRust: { score: 6.9, badges: { en: ['Alu Body Panels', 'Treat Rear Subframe'], de: ['Alu-Hauben', 'Unterboden schützen'], ru: ['Алюм. панели', 'Антикор подрамника'] } },
          electronicsReliability: { score: 8.4, badges: { en: ['Updated Infotainment', 'Simple Bus'], de: ['Modernes MZD/CarPlay', 'Robuste Elektrik'], ru: ['Обновлённая MZD', 'Простая электрика'] } },
          rideNoiseComfort: { score: 6.0, badges: { en: ['Telescopic Wheel', 'Roadster Wind'], de: ['Teleskop-Lenkrad', 'Roadster-Wind'], ru: ['Вылет руля', 'Шум ветра'] } },
          interiorQualityFeatures: { score: 6.8, badges: { en: ['CarPlay · Camera', 'Snug Cockpit'], de: ['CarPlay · Kamera', 'Enges Cockpit'], ru: ['CarPlay · Камера', 'Плотный кокпит'] } },
          visibilityManeuverability: { score: 7.6, badges: { en: ['9.4m Turning', 'Rear Camera'], de: ['9,4m Wendekreis', 'Rückfahrkamera'], ru: ['Разворот 9,4м', 'Камера сзади'] } },
          safetyProtection: { score: 7.3, badges: { en: ['City AEB Standard', 'Blind-Spot Alert'], de: ['City-Notbrems Serie', 'Totwinkelwarner'], ru: ['AEB в базе', 'Слепые зоны'] } },
          passengerSpaceErgonomics: { score: 3.4, badges: { en: ['2-Seater Only', 'Snug >1.85m'], de: ['Nur 2 Sitze', 'Eng ab 1,85m'], ru: ['Строго 2 места', 'Тесно >185 см'] } },
          interiorBootSpace: { score: 3.2, badges: { en: ['130L Micro Boot', 'No Glovebox'], de: ['130L Kofferraum', 'Kein Handschuhfach'], ru: ['Багажник 130 л', 'Без бардачка'] } },
          payloadTowing: { score: 2.0, badges: { en: ['165 kg Payload', '0 kg Towing / Roof'], de: ['165 kg Zuladung', '0 kg Anhänger/Dach'], ru: ['Нагрузка 165 кг', '0 кг прицеп/крыша'] } },
          accelerationOvertaking: { score: 7.3, badges: { en: ['8.3s 0–100 km/h', '7,500 rpm Redline'], de: ['8,3s 0–100 km/h', '7.500/min Limit'], ru: ['8,3с 0–100 км/ч', '7500 об/мин'] } },
          midRangeTorquePassing: { score: 4.3, badges: { en: ['152 Nm Peak', 'Needs Downshifts'], de: ['152 Nm Spitze', 'Schaltarbeit nötig'], ru: ['152 Н·м пик', 'Любит обороты'] } },
          handlingAgility: { score: 9.2, badges: { en: ['~990 kg Mass', '50:50 RWD Balance'], de: ['~990 kg Masse', '50:50-RWD-Balance'], ru: ['~990 кг масса', 'Баланс 50:50 RWD'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['~34.8m Stop', 'Fade-Free'], de: ['~34,8m Bremsweg', 'Kaum Fading'], ru: ['~34,8м торможение', 'Без перегрева'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.5 L/100km', '45L Tank'], de: ['5,8–6,5 L/100km', '45L Tank'], ru: ['5,8–6,5 л/100 км', 'Бак 45 л'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Euro 6d · 1.5L Tax', 'Roadster Ins.'], de: ['Euro 6d · 1,5L-Steuer', 'Roadster-Tarif'], ru: ['Euro 6d · Налог 1.5L', 'Тариф родстер'] } },
          maintenanceRepairCosts: {
            score: 8.6,
            badges: { en: ['Chain · No Turbo', 'Small 16" Tyres'], de: ['Kette · Kein Turbo', '16"-Reifen günstig'], ru: ['Цепь · Без турбо', 'Доступные 16" шины'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Manual gearbox & rear differential oil change', de: 'Schaltgetriebe- & Hinterachsöl wechseln', ru: 'Замена масла в МКПП и заднем редукторе' }, cost: '€150–€240' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 000 км / 6 лет' }, action: { en: 'Iridium spark plugs & roof drain cleaning', de: 'Iridium-Zündkerzen & Dachabläufe reinigen', ru: 'Иридиевые свечи и чистка дренажей крыши' }, cost: '€160–€260' }
              ],
              critical: [
                { when: { en: '80,000–140,000 km', de: '80.000–140.000 km', ru: '80–140 тыс. км' }, action: { en: 'Rear subframe & sill cavity anti-corrosion wax', de: 'Hinterachsträger & Schweller konservieren', ru: 'Антикор заднего подрамника и порогов' }, cost: '€350–€650', risk: { en: 'Winter salt corrosion on steel rear subframe', de: 'Rostbefall an Achsträger durch Streusalz', ru: 'Коррозия стального подрамника зимой' }, damage: '€1,400–€2,400' },
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Intake valve carbon deposit cleaning', de: 'Einlassventil-Reinigung (Verkokung)', ru: 'Чистка впускных клапанов от нагара' }, cost: '€240–€380', risk: { en: 'Cold misfires & power loss', de: 'Kaltlauf-Ruckeln & Leistungsverlust', ru: 'Троение на холодную и потеря тяги' }, damage: '€600+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['High Demand', 'Modern ND2/ND3'], de: ['Hohe Nachfrage', 'Gesuchter ND2/ND3'], ru: ['Высокий спрос', 'Свежий ND2/ND3'] } }
        }
      },

      {
        id: '2.0-skyactiv-g-160',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€20,200',
            specOverrides: {
              sprint0100: '8.4 s',
              topSpeed: '199 km/h',
              realWorldFuel: '6.8–7.6 L/100km',
              tractionDiff: { en: 'RWD · Open Differential (6-AT)', de: 'RWD · Offenes Differenzial (6-AT)', ru: 'RWD · Свободный дифференциал (6-АКПП)' }
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.3, badges: { en: ['8.4s 0–100 km/h'], de: ['8,4s 0–100 km/h'], ru: ['8,4с до 100 км/ч'] } },
              efficiencyFuel: { score: 6.4, badges: { en: ['6.8–7.6 L/100km'], de: ['6,8–7,6 L/100km'], ru: ['6,8–7,6 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: '20-nd',
        dossierGroup: 'nd1-20',
        isDefault: false,
        fuelType: 'petrol',
        hp: 160,
        drivetrain: 'RWD',
        engineBadge: '2.0L SKYACTIV-G • 160 HP',
        engineSubLabel: {
          en: '2.0L SKYACTIV-G (08/2015–07/2018) • 6-MT / 6-AT • 200 Nm',
          de: '2.0L Sauger SKYACTIV-G (08/2015–07/2018) • 6-Gang / 6-AT • 200 Nm',
          ru: '2.0L Атмосферный SKYACTIV-G (08/2015–07/2018) • 6-МКПП / 6-АКПП • 200 Н·м'
        },
        originalMsrp: { en: '€26,890 New', de: '26.890 € Neu', ru: '€26 890 новый' },
        estUsedPrice: '€19,500',
        perkLabel: { en: '200 Nm Mid-Range • Torsen LSD (6-MT)', de: '200 Nm Durchzug • Torsen-Sperre (6-Gang)', ru: 'Тяга 200 Н·м • Блокировка Torsen (6-МКПП)' },
        remarkablePositives: {
          en: [
            'Strong 200 Nm mid-range torque makes overtakes effortless',
            'Torsen mechanical LSD & Bilstein dampers on Sport 6-MT models',
            'Lightweight ~1,020 kg balance with crisp rear-wheel-drive poise',
            'Chain-driven naturally aspirated engine avoids turbo maintenance',
            'Strong used demand keeps depreciation very shallow'
          ],
          de: [
            'Kräftige 200 Nm Durchzug sorgen für souveräne Überholmanöver',
            'Torsen-Sperre & Bilstein-Dämpfer bei Sport-Modellen (6-Gang)',
            'Leichte ~1.020 kg Balance mit lebendigem Heckantrieb',
            'Robuster Ketten-Sauger ohne teure Turbo-Verschleißteile',
            'Hohe Nachfrage hält den Wertverlust äußerst gering'
          ],
          ru: [
            'Уверенные 200 Н·м в середине упрощают обгоны на трассе',
            'Блокировка Torsen и стойки Bilstein в версии Sport (6-МКПП)',
            'Лёгкое ~1020 кг шасси с азартным заднеприводным балансом',
            'Атмосферник с цепью избавляет от дорогих турбо-ремонтов',
            'Стабильный спрос на вторичке отлично удерживает цену'
          ]
        },
        notableNegatives: {
          en: [
            'Early 2015–2017 2.0L manuals had fragile 2nd/3rd gear synchros/teeth',
            'Lower 6,800 rpm redline feels less eager up top than the 184 HP ND2',
            'Tiny 130 L boot, 2 seats, and zero approved towing capacity',
            'Wind roar above 120 km/h and snug cabin for drivers over 1.85 m',
            'Early ND1 lacks telescoping steering column and CarPlay'
          ],
          de: [
            'Frühe 2015–2017er 2.0L-Getriebe hatten teils schwache 2./3.-Gang-Räder',
            'Früheres 6.800/min-Limit wirkt obenherum zäher als beim 184-PS-ND2',
            'Nur 130 L Kofferraum, 2 Sitze und 0 kg Anhängelast',
            'Windgeräusche über 120 km/h und enges Cockpit ab 1,85 m',
            'ND1 noch ohne längsverstellbares Lenkrad und Werks-CarPlay'
          ],
          ru: [
            'На ранних 2.0 (2015–2017) встречались слабые шестерни 2-й/3-й передач',
            'Отсечка на 6800 об/мин скромнее наверху, чем у 184-сильного ND2',
            'Малый багажник 130 л, 2 места и запрет на прицеп',
            'Шум ветра свыше 120 км/ч и тесный салон для высоких водителей',
            'В ND1 нет регулировки руля по вылету и штатного CarPlay'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 SKYACTIV-G (PE-VPS)', de: '2.0L Reihenvierzylinder Sauger', ru: '2.0L R4 Атмосферный (PE-VPS)' },
          forcedInduction: '@na',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          tractionDiff: { en: 'RWD · Torsen LSD (6-MT)', de: 'RWD · Torsen-Sperre (6-Gang)', ru: 'RWD · Блокировка Torsen (6-МКПП)' },
          sprint0100: '7.3 s',
          topSpeed: '214 km/h',
          peakTorque: '200 Nm @ 4,600 rpm',
          passingPunch: { en: 'Strong Mid-Range Surge', de: 'Kräftiger Durchzug', ru: 'Уверенная тяга в середине' },
          realWorldFuel: '6.4–7.2 L/100km',
          tankRange: '45 L (~660 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: { en: ['Chain-Driven NA', 'Check ND1 Gearbox'], de: ['Ketten-Sauger', 'ND1-Getriebe prüfen'], ru: ['Цепной атмосферник', 'Проверить КПП ND1'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L SKYACTIV-G Naturally Aspirated (PE-VPS)', de: '2.0L SKYACTIV-G Reihenvierzylinder Sauger', ru: '2.0L SKYACTIV-G рядный 4-цил. атмосферный' } },
                  { k: 'displacement', v: '1,998 cc (13.0:1 CR)' },
                  { k: 'output', v: { en: '118 kW (160 HP) @ 6,000 rpm', de: '118 kW (160 PS) @ 6.000/min', ru: '118 кВт (160 л.с.) @ 6000 об/мин' } }
                ],
                note: { en: 'Engine block and timing chain are extremely durable; early 2015–2017 ND1 manual transmissions are the main watch-out.', de: 'Motorblock und Steuerkette sind sehr robust; einzig frühe 2015–2017er Schaltgetriebe verlangen genaue Prüfung.', ru: 'Сам мотор и цепь ГРМ крайне надёжны; главное внимание — состоянию ранних МКПП 2015–2017 гг.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Robust 2.0L NA Block — Inspect Early ND1 6-Speed Gearbox Carefully',
                strengths: [
                  'Under-stressed 160 HP naturally aspirated 2.0L block regularly clears 200,000+ km.',
                  '200 Nm torque delivers relaxed daily driving without constant shifting.'
                ],
                watchouts: [
                  '2015–2017 ND1 6-MT units had weak 2nd/3rd gear teeth if abused or tracked hard.',
                  'Check MZD Connect screen for spiderweb delamination and rear subframe for winter rust.'
                ],
                beforeYouBuy: [
                  'Shift briskly 1st-to-2nd and 2nd-to-3rd at 5,500+ rpm to verify zero crunch or whine.',
                  'Ask if the gearbox was ever replaced under Mazda’s revised warranty unit.',
                  'Inspect rear subframe and roof drain carpets for moisture.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual synthetic oil & filter service', cost: '€180–€250', ifIgnored: 'Sluggish VVT actuation', damageCost: '€480+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs & frequent 6-MT/Torsen oil changes', cost: '€260–€380', ifIgnored: 'Accelerated synchro wear', damageCost: '€1,500–€2,600' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Intake valve carbon clean & drive belt', cost: '€340–€500', ifIgnored: 'Rough idle & belt failure', damageCost: '€950–€1,500' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch kit, coolant flush & water pump', cost: '€650–€950', ifIgnored: 'Clutch slip or overheating', damageCost: '€1,400+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Bilstein dampers, bushes & subframe anti-rust', cost: '€650–€1,050', ifIgnored: 'Worn ride & MOT rust fail', damageCost: '€1,600+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain tensioner & catalytic converter', cost: '€700–€1,150', ifIgnored: 'Emissions fail or chain noise', damageCost: '€2,400+' }
                ]
              },
              de: {
                headline: 'Standfester 2.0L-Sauger — Frühes ND1-Schaltgetriebe genau prüfen',
                strengths: [
                  'Wenig belasteter 160-PS-2.0L-Block erreicht problemlos über 200.000 km.',
                  '200 Nm Drehmoment erlauben entspanntes Fahren ohne ständiges Herunterschalten.'
                ],
                watchouts: [
                  'Bei 2015–2017er ND1-Modellen zeigten 2. und 3. Gang bei harter Belastung Zahnschäden.',
                  'MZD-Display auf Blasenbildung und Hinterachsträger auf Winterrost prüfen.'
                ],
                beforeYouBuy: [
                  'Schnelle Schaltvorgänge 1–2 und 2–3 bei 5.500+/min auf Kratzen oder Jaulen testen.',
                  'Prüfen, ob bereits ein überarbeitetes Austauschgetriebe verbaut wurde.',
                  'Hinterachsträger auf Rost und Teppich hinter den Sitzen auf Feuchtigkeit prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Filterservice', cost: '180–250 €', ifIgnored: 'Träge Phasenverstellung', damageCost: '480 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & häufige Getriebe-/Torsen-Ölwechsel', cost: '260–380 €', ifIgnored: 'Erhöhter Synchronring-Verschleiß', damageCost: '1.500–2.600 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Einlassventile reinigen & Keilrippenriemen', cost: '340–500 €', ifIgnored: 'Unruhiger Leerlauf & Riemenriss', damageCost: '950–1.500 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung, Kühlmittel & Wasserpumpe', cost: '650–950 €', ifIgnored: 'Kupplungsrutschen oder Hitze', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Bilstein-Dämpfer, Buchsen & Unterbodenschutz', cost: '650–1.050 €', ifIgnored: 'Schwammiges Fahrwerk & Rost', damageCost: '1.600 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Kettenspanner & Katalysator prüfen', cost: '700–1.150 €', ifIgnored: 'AU-Ausfall oder Kettenrasseln', damageCost: '2.400 €+' }
                ]
              },
              ru: {
                headline: 'Выносливый 2.0L без турбины — проверьте раннюю МКПП ND1',
                strengths: [
                  'Нефорсированный 2-литровый блок легко проходит 200+ тыс. км.',
                  'Момент 200 Н·м обеспечивает комфортную езду без постоянных переключений.'
                ],
                watchouts: [
                  'На 2.0 ND1 (2015–2017) при жёстких стартах страдали шестерни 2-й/3-й передач.',
                  'Проверяйте экран MZD на расслоение и задний подрамник на коррозию.'
                ],
                beforeYouBuy: [
                  'Быстро переключитесь 1–2 и 2–3 на 5500+ об/мин — без хруста и гула.',
                  'Уточните, менялась ли КПП по гарантии на усиленную ревизию.',
                  'Осмотрите задний подрамник и проверьте ковролин за спинками на влагу.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО: масло и фильтры', cost: '€180–250', ifIgnored: 'Загрязнение фазовращателей', damageCost: '€480+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи и частая замена масла МКПП/Torsen', cost: '€260–380', ifIgnored: 'Износ синхронизаторов и шестерён', damageCost: '€1 500–2 600' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка впуска (Walnut) и приводной ремень', cost: '€340–500', ifIgnored: 'Троение или обрыв ремня', damageCost: '€950–1 500' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление, антифриз и помпа', cost: '€650–950', ifIgnored: 'Пробуксовка или перегрев', damageCost: '€1 400+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Стойки Bilstein, сайлентблоки и антикор', cost: '€650–1 050', ifIgnored: 'Стуки подвески и коррозия', damageCost: '€1 600+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Проверка натяжителя цепи и катализатора', cost: '€700–1 150', ifIgnored: 'Шум цепи или ошибки экологии', damageCost: '€2 400+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Crisp 6-MT', 'Early ND1 Watch-Out'], de: ['Knackige 6-Gang', 'ND1-Getriebe prüfen'], ru: ['Чёткая 6-МКПП', 'Риск ранних 2015–17'] } },
          buildQualityRust: { score: 6.8, badges: { en: ['Alu Body Panels', 'Treat Rear Subframe'], de: ['Alu-Hauben', 'Unterboden schützen'], ru: ['Алюм. панели', 'Антикор подрамника'] } },
          electronicsReliability: { score: 8.2, badges: { en: ['Simple Electronics', 'MZD Screen Check'], de: ['Robuste Elektrik', 'MZD-Display prüfen'], ru: ['Простая электрика', 'Экран MZD'] } },
          rideNoiseComfort: { score: 5.7, badges: { en: ['Firm Bilstein Sport', '~74 dB Wind Roar'], de: ['Straff mit Bilstein', '~74 dB Wind'], ru: ['Жёстче на Bilstein', '~74 дБ ветер'] } },
          interiorQualityFeatures: { score: 6.5, badges: { en: ['Snug Cockpit', 'Physical Dials'], de: ['Enges Cockpit', 'Echte Regler'], ru: ['Плотный кокпит', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['9.4m Turning', 'Tight Roof-Up View'], de: ['9,4m Wendekreis', 'Eng geschlossen'], ru: ['Разворот 9,4м', 'Слепые зоны'] } },
          safetyProtection: { score: 6.9, badges: { en: ['4★ Euro NCAP', 'Pop-Up Hood'], de: ['4★ Euro NCAP', 'Aktive Haube'], ru: ['4★ Euro NCAP', 'Активный капот'] } },
          passengerSpaceErgonomics: { score: 3.4, badges: { en: ['2-Seater Only', 'Snug >1.85m'], de: ['Nur 2 Sitze', 'Eng ab 1,85m'], ru: ['Строго 2 места', 'Тесно >185 см'] } },
          interiorBootSpace: { score: 3.2, badges: { en: ['130L Micro Boot', 'No Glovebox'], de: ['130L Kofferraum', 'Kein Handschuhfach'], ru: ['Багажник 130 л', 'Без бардачка'] } },
          payloadTowing: { score: 2.0, badges: { en: ['165 kg Payload', '0 kg Towing / Roof'], de: ['165 kg Zuladung', '0 kg Anhänger/Dach'], ru: ['Нагрузка 165 кг', '0 кг прицеп/крыша'] } },
          accelerationOvertaking: { score: 8.0, badges: { en: ['7.3s 0–100 km/h', '214 km/h Top Speed'], de: ['7,3s 0–100 km/h', '214 km/h Spitze'], ru: ['7,3с 0–100 км/ч', 'Макс. 214 км/ч'] } },
          midRangeTorquePassing: { score: 5.1, badges: { en: ['200 Nm Mid-Range', 'Crisp Throttle'], de: ['200 Nm Durchzug', 'Direktes Gas'], ru: ['200 Н·м тяга', 'Острый газ'] } },
          handlingAgility: { score: 9.3, badges: { en: ['Torsen LSD (6-MT)', '50:50 RWD Balance'], de: ['Torsen-Sperre', '50:50-RWD-Balance'], ru: ['Блокировка Torsen', 'Баланс 50:50 RWD'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['~34.8m Stop', 'Low Mass Fade-Free'], de: ['~34,8m Bremsweg', 'Kaum Fading'], ru: ['~34,8м торможение', 'Стойкость к перегреву'] } },
          efficiencyFuel: { score: 6.8, badges: { en: ['6.4–7.2 L/100km', '45L Tank'], de: ['6,4–7,2 L/100km', '45L Tank'], ru: ['6,4–7,2 л/100 км', 'Бак 45 л'] } },
          taxInsuranceNorm: { score: 6.9, badges: { en: ['Euro 6 · 2.0L Tax', 'Sport Roadster Ins.'], de: ['Euro 6 · 2,0L-Steuer', 'Sport-Tarif'], ru: ['Euro 6 · Налог 2.0L', 'Спорт-тариф'] } },
          maintenanceRepairCosts: {
            score: 7.8,
            badges: { en: ['Chain · No Turbo', '17" Sport Tyres'], de: ['Kette · Kein Turbo', '17"-Sportreifen'], ru: ['Цепь · Без турбо', 'Шины 17"'] },
            repairGuide: {
              routine: [
                { when: { en: '45,000–60,000 km', de: '45.000–60.000 km', ru: '45–60 тыс. км' }, action: { en: '6-MT gearbox & Torsen LSD oil refresh', de: 'Getriebe- & Torsen-Sperröl wechseln', ru: 'Замена масла в МКПП и редукторе Torsen' }, cost: '€170–€270' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 000 км / 6 лет' }, action: { en: 'Iridium spark plugs & roof drain cleaning', de: 'Iridium-Zündkerzen & Dachabläufe reinigen', ru: 'Иридиевые свечи и чистка дренажей крыши' }, cost: '€170–€280' }
              ],
              critical: [
                { when: { en: '2015–2017 ND1 2.0', de: '2015–2017 ND1 2.0', ru: '2015–2017 ND1 2.0' }, action: { en: 'Early 6-MT 2nd/3rd gear set revision if noisy', de: 'Frühes 6-Gang-Getriebe (2./3. Gang) prüfen', ru: 'Ревизия 2-й/3-й передач ранней МКПП' }, cost: '€1,400–€2,600', risk: { en: 'Gear tooth shear under aggressive shifts', de: 'Zahnausfall bei harten Schaltvorgängen', ru: 'Срез зубьев при жёстких переключениях' }, damage: '€2,800+' },
                { when: { en: '80,000–140,000 km', de: '80.000–140.000 km', ru: '80–140 тыс. км' }, action: { en: 'Rear subframe & sill anti-corrosion sealing', de: 'Hinterachsträger & Schweller versiegeln', ru: 'Антикор заднего подрамника и порогов' }, cost: '€350–€650', risk: { en: 'Winter road-salt rust on steel subframe', de: 'Streusalz-Rost am Hinterachsträger', ru: 'Коррозия подрамника от реагентов' }, damage: '€1,400–€2,400' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Strong Demand', '2.0L Spec Popular'], de: ['Hohe Nachfrage', 'Beliebter 2.0L'], ru: ['Высокий спрос', 'Популярный 2.0L'] } }
        }
      },

      {
        id: '2.0-skyactiv-g-184',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€26,400',
            specOverrides: {
              sprint0100: '7.9 s',
              topSpeed: '206 km/h',
              realWorldFuel: '6.9–7.7 L/100km',
              tractionDiff: { en: 'RWD · Open Differential (6-AT)', de: 'RWD · Offenes Differenzial (6-AT)', ru: 'RWD · Свободный дифференциал (6-АКПП)' }
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.7, badges: { en: ['7.9s 0–100 km/h'], de: ['7,9s 0–100 km/h'], ru: ['7,9с до 100 км/ч'] } },
              efficiencyFuel: { score: 6.3, badges: { en: ['6.9–7.7 L/100km'], de: ['6,9–7,7 L/100km'], ru: ['6,9–7,7 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: '20-nd',
        dossierGroup: 'nd2-20',
        isDefault: true,
        fuelType: 'petrol',
        hp: 184,
        drivetrain: 'RWD',
        engineBadge: '2.0L SKYACTIV-G • 184 HP',
        engineSubLabel: {
          en: '2.0L SKYACTIV-G (08/2018–06/2024) • 6-MT / 6-AT • 205 Nm',
          de: '2.0L Sauger SKYACTIV-G (08/2018–06/2024) • 6-Gang / 6-AT • 205 Nm',
          ru: '2.0L Атмосферный SKYACTIV-G (08/2018–06/2024) • 6-МКПП / 6-АКПП • 205 Н·м'
        },
        originalMsrp: { en: '€31,990 New', de: '31.990 € Neu', ru: '€31 990 новый' },
        estUsedPrice: '€25,500',
        perkLabel: { en: '7,500 rpm Screamer • Torsen LSD • Reinforced 6-MT', de: '7.500/min Drehfreude • Torsen-Sperre • Verstärkte 6-Gang', ru: '7500 об/мин • Torsen LSD • Усиленная 6-МКПП' },
        remarkablePositives: {
          en: [
            '7,500 rpm 184 HP engine sprints 0–100 in 6.5 s with instant throttle',
            'Reinforced ND2/ND3 6-speed manual + Torsen LSD + dual-mass flywheel',
            'Lightweight ~1,030–1,080 kg chassis delivers pure analog agility',
            'Telescoping steering wheel, CarPlay & City AEB standard on ND2+',
            'Blue-chip enthusiast demand (discontinued in EU 2024) protects value'
          ],
          de: [
            '7.500/min-184-PS-Sauger sprintet in 6,5 s mit messerscharfem Gas',
            'Verstärktes ND2/ND3-Getriebe + Torsen-Sperre + ZMS ab Werk',
            'Leichte ~1.030–1.080 kg sorgen für unerreicht direkte Kurvendynamik',
            'Teleskop-Lenkrad, CarPlay & City-Notbrems ab ND2 serienmäßig',
            'Enorme Liebhaber-Nachfrage (EU-Aus 2024) sichert Top-Restwerte'
          ],
          ru: [
            '184 л.с. до 7500 об/мин разгоняют родстер до 100 км/ч за 6,5 с',
            'Усиленная 6-МКПП ND2/ND3, блокировка Torsen и двухмассовый маховик',
            'Масса ~1030–1080 кг обеспечивает чистейшую аналоговую управляемость',
            'Вылет руля, CarPlay и автоторможение AEB в базе с поколения ND2',
            'Культовый статус (снят в ЕС в 2024 г.) гарантирует высокий спрос'
          ]
        },
        notableNegatives: {
          en: [
            'Tiny 130 L boot, 2 seats, and 0 kg roof or trailer towing load',
            'Noticeable wind roar above 120 km/h even with RF hardtop closed',
            'Snug cockpit shoulder and legroom for drivers taller than 1.85 m',
            'Thin factory underbody protection needs sealing for winter salt',
            '2.0L engine discontinued in Europe in 2024 — clean ones command a premium'
          ],
          de: [
            'Nur 130 L Kofferraum, 2 Sitze und 0 kg Dach- oder Anhängelast',
            'Windgeräusche ab 120 km/h auch beim geschlossenen RF hörbar',
            'Für Fahrer über 1,85 m bietet das Cockpit kaum Längsreserve',
            'Dünner Werksschutz verlangt bei Winterbetrieb Zusatz-Konservierung',
            'EU-Aus für den 2.0L in 2024 treibt die Gebrauchtpreise spürbar hoch'
          ],
          ru: [
            'Багажник 130 л, 2 места и ноль нагрузки на крышу или прицеп',
            'Шум ветра свыше 120 км/ч заметен даже с закрытой крышей RF',
            'Водителям выше 185 см тесновато по ногам и плечам',
            'Тонкий заводской антикор нуждается в доработке для зимы',
            'Уход 2.0L из Европы в 2024 году держит высокие цены на вторичке'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 SKYACTIV-G (ND2/ND3)', de: '2.0L Reihenvierzylinder Sauger (ND2/ND3)', ru: '2.0L R4 Атмосферный (ND2/ND3)' },
          forcedInduction: '@na',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          tractionDiff: { en: 'RWD · Torsen LSD (6-MT)', de: 'RWD · Torsen-Sperre (6-Gang)', ru: 'RWD · Блокировка Torsen (6-МКПП)' },
          sprint0100: '6.5 s',
          topSpeed: '219 km/h',
          peakTorque: '205 Nm @ 4,000 rpm',
          passingPunch: { en: 'Instant 7,500 rpm Pull', de: 'Spontaner Durchzug bis 7.500/min', ru: 'Моментальный отклик до 7500 об/мин' },
          realWorldFuel: '6.5–7.3 L/100km',
          tankRange: '45 L (~650 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.8,
            badges: { en: ['Chain-Driven NA', 'Revised ND2 Internals'], de: ['Ketten-Sauger', 'Leichte ND2-Kolben'], ru: ['Цепной атмосферник', 'Усиленный ND2'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L SKYACTIV-G High-Rev (ND2/ND3)', de: '2.0L SKYACTIV-G Hochdrehzahl (ND2/ND3)', ru: '2.0L SKYACTIV-G высокооборотистый (ND2/ND3)' } },
                  { k: 'displacement', v: '1,998 cc (13.0:1 CR)' },
                  { k: 'output', v: { en: '135 kW (184 HP) @ 7,000 rpm', de: '135 kW (184 PS) @ 7.000/min', ru: '135 кВт (184 л.с.) @ 7000 об/мин' } }
                ],
                note: { en: 'Lighter pistons, forged conrods, larger throttle body, and 7,500 rpm redline deliver 184 HP with zero turbo heat stress.', de: 'Leichtere Kolben, geschmiedete Pleuel, größere Drosselklappe und 7.500/min Limit leisten 184 PS ohne Turbo-Hitze.', ru: 'Облегчённые поршни, кованые шатуны и отсечка на 7500 об/мин дают 184 л.с. без турбины.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Benchmark Naturally Aspirated 184 HP — Built for High-Rev Durability',
                strengths: [
                  'Lighter ND2 pistons, stronger conrods, and dual-mass flywheel improve smoothness and durability.',
                  'Zero turbocharger, intercooler, or EGR-cooler failures under spirited driving.'
                ],
                watchouts: [
                  'Direct injection gradually builds intake valve carbon deposits after 90,000+ km.',
                  'Always check rear subframe cavity protection on year-round cars.'
                ],
                beforeYouBuy: [
                  'Listen for quiet cold start and linear pull cleanly to 7,500 rpm.',
                  'Confirm smooth 1st-to-2nd shift engagement and zero rear diff whine at 70 km/h.',
                  'Inspect rear subframe for winter salt rust and carpets behind seats for dampness.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual synthetic 0W-20/5W-30 oil & filter service', cost: '€180–€260', ifIgnored: 'Sluggish VVT actuation', damageCost: '€480+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & 6-MT/Torsen oil refresh', cost: '€270–€390', ifIgnored: 'Notchy cold shifts & misfires', damageCost: '€750–€1,200' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Intake valve carbon cleaning & serpentine belt', cost: '€340–€500', ifIgnored: 'Rough idle & belt failure', damageCost: '€950–€1,500' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch + dual-mass flywheel check, coolant & pump', cost: '€780–€1,250', ifIgnored: 'DMF rattle or clutch slip', damageCost: '€1,600+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Bilstein dampers, bushes & rear subframe wax', cost: '€650–€1,050', ifIgnored: 'Loose handling & MOT rust fail', damageCost: '€1,600+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain tensioner check & catalytic converter', cost: '€700–€1,150', ifIgnored: 'Emissions fail or chain rattle', damageCost: '€2,400+' }
                ]
              },
              de: {
                headline: 'Hochdrehzahl-Sauger mit 184 PS — Standfest bis weit über 200.000 km',
                strengths: [
                  'Leichtere Kolben, verstärkte Pleuel und ZMS sorgen für hohe Laufkultur und Haltbarkeit.',
                  'Kein Turbolader und kein Ladeluftkühler — minimaler Hitzestress bei sportlicher Fahrt.'
                ],
                watchouts: [
                  'Direkteinspritzung erfordert ab 90.000 km gelegentliche Reinigung der Einlassventile.',
                  'Bei Ganzjahreswagen stets den Stahl-Hinterachsträger auf Konservierung prüfen.'
                ],
                beforeYouBuy: [
                  'Ruhigen Kaltstart und sauberes Ausdrehen bis 7.500/min prüfen.',
                  'Sauberen Gangwechsel 1–2 sowie ruhiges Torsen-Differenzial bei 70 km/h testen.',
                  'Hinterachsträger auf Rost und Teppich hinter den Sitzen auf Trockenheit prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Filterservice', cost: '180–260 €', ifIgnored: 'Träge Phasenverstellung', damageCost: '480 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Iridium-Zündkerzen & Getriebe-/Torsen-Ölwechsel', cost: '270–390 €', ifIgnored: 'Hakelige Gänge & Aussetzer', damageCost: '750–1.200 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Einlassventile reinigen & Keilrippenriemen', cost: '340–500 €', ifIgnored: 'Unruhiger Leerlauf & Riemenriss', damageCost: '950–1.500 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung + ZMS prüfen, Kühlmittel & Pumpe', cost: '780–1.250 €', ifIgnored: 'ZMS-Klappern oder Rutschen', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Bilstein-Dämpfer, Buchsen & Unterbodenschutz', cost: '650–1.050 €', ifIgnored: 'Fahrwerksspiel & Rostmangel', damageCost: '1.600 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Kettenspanner & Katalysator prüfen', cost: '700–1.150 €', ifIgnored: 'AU-Mangel oder Kettenrasseln', damageCost: '2.400 €+' }
                ]
              },
              ru: {
                headline: 'Эталонный атмосферник на 184 л.с. — создан крутиться без проблем',
                strengths: [
                  'Облегчённые поршни, кованые шатуны и двухмассовый маховик повысили ресурс и плавность.',
                  'Отсутствие турбины исключает перегрев и дорогостоящий ремонт наддува.'
                ],
                watchouts: [
                  'Прямой впрыск после 90 тыс. км нуждается в профилактической чистке клапанов.',
                  'На всесезонных машинах обязательно проверяйте состояние заднего подрамника.'
                ],
                beforeYouBuy: [
                  'Проверьте тихий холодный пуск и ровный набор оборотов вплоть до 7500 об/мин.',
                  'Оцените чёткость 1–2 передач и отсутствие гула редуктора на 70 км/ч.',
                  'Проверьте задний подрамник на коррозию и ковролин за сиденьями на влагу.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла и фильтров', cost: '€180–260', ifIgnored: 'Загрязнение фазовращателей', damageCost: '€480+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи зажигания и масло МКПП/Torsen', cost: '€270–390', ifIgnored: 'Тугое включение и пропуски', damageCost: '€750–1 200' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка впуска (Walnut) и приводной ремень', cost: '€340–500', ifIgnored: 'Троение или обрыв ремня', damageCost: '€950–1 500' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Проверка сцепления с ДММ, антифриз и помпа', cost: '€780–1 250', ifIgnored: 'Стук маховика или пробуксовка', damageCost: '€1 600+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Стойки Bilstein, сайлентблоки и антикор', cost: '€650–1 050', ifIgnored: 'Стуки подвески и коррозия', damageCost: '€1 600+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Проверка натяжителя цепи и катализатора', cost: '€700–1 150', ifIgnored: 'Шум цепи или ошибки экологии', damageCost: '€2 400+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['Reinforced 6-MT', 'Torsen LSD'], de: ['Verstärkte 6-Gang', 'Torsen-Sperre'], ru: ['Усиленная 6-МКПП', 'Torsen LSD'] } },
          buildQualityRust: { score: 6.9, badges: { en: ['Alu Body Panels', 'Treat Rear Subframe'], de: ['Alu-Hauben', 'Unterboden schützen'], ru: ['Алюм. панели', 'Антикор подрамника'] } },
          electronicsReliability: { score: 8.4, badges: { en: ['CarPlay Updated', 'Simple Bus'], de: ['CarPlay-Update', 'Robuste Elektrik'], ru: ['Обновлённая MZD', 'Простая электрика'] } },
          rideNoiseComfort: { score: 5.9, badges: { en: ['Telescopic Wheel', 'Bilstein Firmness'], de: ['Teleskop-Lenkrad', 'Bilstein straff'], ru: ['Вылет руля', 'Стойки Bilstein'] } },
          interiorQualityFeatures: { score: 6.8, badges: { en: ['CarPlay · Camera', 'Recaro Option'], de: ['CarPlay · Kamera', 'Recaro-Option'], ru: ['CarPlay · Камера', 'Опция Recaro'] } },
          visibilityManeuverability: { score: 7.6, badges: { en: ['9.4m Turning', 'Rear Camera'], de: ['9,4m Wendekreis', 'Rückfahrkamera'], ru: ['Разворот 9,4м', 'Камера сзади'] } },
          safetyProtection: { score: 7.3, badges: { en: ['City AEB Standard', 'Blind-Spot Alert'], de: ['City-Notbrems Serie', 'Totwinkelwarner'], ru: ['AEB в базе', 'Слепые зоны'] } },
          passengerSpaceErgonomics: { score: 3.4, badges: { en: ['2-Seater Only', 'Snug >1.85m'], de: ['Nur 2 Sitze', 'Eng ab 1,85m'], ru: ['Строго 2 места', 'Тесно >185 см'] } },
          interiorBootSpace: { score: 3.2, badges: { en: ['130L Micro Boot', 'No Glovebox'], de: ['130L Kofferraum', 'Kein Handschuhfach'], ru: ['Багажник 130 л', 'Без бардачка'] } },
          payloadTowing: { score: 2.0, badges: { en: ['165 kg Payload', '0 kg Towing / Roof'], de: ['165 kg Zuladung', '0 kg Anhänger/Dach'], ru: ['Нагрузка 165 кг', '0 кг прицеп/крыша'] } },
          accelerationOvertaking: { score: 8.6, badges: { en: ['6.5s 0–100 km/h', '7,500 rpm Redline'], de: ['6,5s 0–100 km/h', '7.500/min Limit'], ru: ['6,5с 0–100 км/ч', '7500 об/мин'] } },
          midRangeTorquePassing: { score: 5.4, badges: { en: ['205 Nm Peak', 'Sharp Throttle'], de: ['205 Nm Spitze', 'Messerscharf'], ru: ['205 Н·м пик', 'Острый отклик'] } },
          handlingAgility: { score: 9.5, badges: { en: ['Torsen LSD · Bilstein', '50:50 RWD Icon'], de: ['Torsen + Bilstein', '50:50-RWD-Ikone'], ru: ['Torsen + Bilstein', 'Эталон 50:50 RWD'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['~34.5m Stop', 'Brembo Option'], de: ['~34,5m Bremsweg', 'Brembo-Option'], ru: ['~34,5м торможение', 'Опция Brembo'] } },
          efficiencyFuel: { score: 6.7, badges: { en: ['6.5–7.3 L/100km', '45L Tank'], de: ['6,5–7,3 L/100km', '45L Tank'], ru: ['6,5–7,3 л/100 км', 'Бак 45 л'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 6d · 2.0L Tax', 'Sport Roadster Ins.'], de: ['Euro 6d · 2,0L-Steuer', 'Sport-Tarif'], ru: ['Euro 6d · Налог 2.0L', 'Спорт-тариф'] } },
          maintenanceRepairCosts: {
            score: 8.3,
            badges: { en: ['Chain · No Turbo', '17" Sport Tyres'], de: ['Kette · Kein Turbo', '17"-Sportreifen'], ru: ['Цепь · Без турбо', 'Шины 17"'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: '6-MT gearbox & Torsen LSD oil refresh', de: 'Getriebe- & Torsen-Sperröl wechseln', ru: 'Замена масла в МКПП и редукторе Torsen' }, cost: '€170–€270' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 000 км / 6 лет' }, action: { en: 'Iridium spark plugs & roof drain cleaning', de: 'Iridium-Zündkerzen & Dachabläufe reinigen', ru: 'Иридиевые свечи и чистка дренажей крыши' }, cost: '€170–€280' }
              ],
              critical: [
                { when: { en: '80,000–140,000 km', de: '80.000–140.000 km', ru: '80–140 тыс. км' }, action: { en: 'Rear subframe & sill anti-corrosion sealing', de: 'Hinterachsträger & Schweller versiegeln', ru: 'Антикор заднего подрамника и порогов' }, cost: '€350–€650', risk: { en: 'Winter road-salt rust on steel subframe', de: 'Streusalz-Rost am Hinterachsträger', ru: 'Коррозия подрамника от реагентов' }, damage: '€1,400–€2,400' },
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Intake valve carbon deposit cleaning', de: 'Einlassventil-Reinigung (Verkokung)', ru: 'Чистка впускных клапанов от нагара' }, cost: '€240–€380', risk: { en: 'Cold misfires & dulled top-end pull', de: 'Kaltlauf-Ruckeln & Leistungsverlust', ru: 'Троение на холодную и потеря тяги' }, damage: '€600+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Discontinued EU 2.0', 'Collector Demand'], de: ['EU-2.0-Auslaufmodell', 'Sammler-Nachfrage'], ru: ['Снят с ЕС в 2024', 'Спрос коллекционеров'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Soul Red Crystal Metallic', code: '46V', hex: '#9e131e', glow: 'rgba(190, 28, 42, 0.28)', isDefault: true },
    { name: 'Machine Grey Metallic', code: '46G', hex: '#4f545c', glow: 'rgba(110, 118, 129, 0.22)' },
    { name: 'Snowflake White Pearl', code: '25D', hex: '#f0f1f3', glow: 'rgba(240, 241, 243, 0.18)' },
    { name: 'Jet Black Mica', code: '41W', hex: '#14171c', glow: 'rgba(60, 70, 86, 0.18)' },
    { name: 'Polymetal Grey Metallic', code: '47C', hex: '#6c7a86', glow: 'rgba(108, 122, 134, 0.22)' },
    { name: 'Deep Crystal Blue Mica', code: '42M', hex: '#183359', glow: 'rgba(24, 51, 89, 0.24)' },
    { name: 'Aero Grey Metallic', code: '52C', hex: '#9ba2a8', glow: 'rgba(155, 162, 168, 0.20)' },
    { name: 'Zircon Sand Metallic', code: '48T', hex: '#988c79', glow: 'rgba(152, 140, 121, 0.20)' }
  ],
  engineDates: {
    '1.5-skyactiv-g-131': '08/2015–07/2018',
    '1.5-skyactiv-g-132': '08/2018–Present',
    '2.0-skyactiv-g-160': '08/2015–07/2018',
    '2.0-skyactiv-g-184': '08/2018–06/2024'
  },
  inDepth: {
    defaultEngineId: '2.0-skyactiv-g-184',
    defaultGroupKey: 'nd2-20',
    verdict: {
      en: 'The **Mazda MX-5 (ND)** is the purest affordable sports car of its era, combining **~1,000–1,080 kg featherweight mass**, rear-wheel drive, and a rifle-bolt 6-speed manual. Both Soft Top and RF retractable targa variants deliver **effortless B-road poise** with naturally aspirated, chain-driven reliability.\n\nPracticality is unapologetically minimal: **two seats**, a 130 L boot, zero towing, and noticeable motorway wind noise above 120 km/h. Choose the **2018+ ND2 2.0 SKYACTIV-G (184 HP)** with the reinforced 6-speed manual and Torsen LSD for the ultimate sweet spot, or the **1.5L (131/132 HP)** for budget-friendly high-revving purity.',
      de: 'Der **Mazda MX-5 (ND)** ist der puristischste bezahlbare Sportwagen seiner Ära und kombiniert **~1.000–1.080 kg Leichtbau**, Hinterradantrieb und eine messerscharfe 6-Gang-Schaltung. Als Softtop wie als RF-Targa liefert er **unerreichte Landstraßen-Agilität** bei robuster Sauger-Technik.\n\nDie Alltagstauglichkeit bleibt kompromisslos klein: **zwei Sitze**, 130 L Kofferraum, 0 kg Anhängelast und spürbarer Autobahnwind ab 120 km/h. Der **2.0 SKYACTIV-G mit 184 PS (ab 2018 ND2)** samt verstärktem Getriebe und Torsen-Sperre ist der klare Sweet Spot — der **1.5L** lockt als günstiger Drehzahl-Purist.',
      ru: '**Mazda MX-5 (ND)** — самый чистый и доступный спорткар своего времени, объединяющий **массу ~1000–1080 кг**, задний привод и эталонную 6-ст. механику. И мягкий верх, и жёсткая тарга RF дарят **неповторимую лёгкость в поворотах** и надёжность цепных атмосферников.\n\nПрактичность сведена к минимуму: **строго два места**, багажник 130 л, ноль буксировки и заметный шум ветра на трассе. Лучший выбор — **ND2 2.0 SKYACTIV-G (184 л.с., с 2018 г.)** с усиленной МКПП и блокировкой Torsen, а **1.5L** подойдёт любителям бюджетного драйва на высоких оборотах.'
    },
    engineCosts: {
      '1.5-skyactiv-g-131': { group: 'nd1-15', avgFuelL100: 6.1, fuelPrice: 1.75, tax: 105, ins: 620, service: 290 },
      '1.5-skyactiv-g-132': { group: 'nd2-15', avgFuelL100: 6.2, fuelPrice: 1.75, tax: 105, ins: 640, service: 290 },
      '2.0-skyactiv-g-160': { group: 'nd1-20', avgFuelL100: 6.8, fuelPrice: 1.75, tax: 155, ins: 720, service: 330 },
      '2.0-skyactiv-g-184': { group: 'nd2-20', avgFuelL100: 6.9, fuelPrice: 1.75, tax: 155, ins: 750, service: 340 }
    },
    groups: {
      'nd1-15': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Above Average', note: 'Strong mechanical pass rates; watch early rear brake corrosion on weekend cars.' },
            { source: 'ADAC Pannenstatistik', value: 'Very Rare', note: 'Simple NA powertrain keeps roadside breakdowns minimal.' },
            { source: 'Owner Survey', value: '96.2% Reliability', note: 'Highest durability score within the ND1 lineup.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Über Schnitt', note: 'Starke Mechanik-Werte; bei Saisonwagen hintere Bremsscheiben auf Rost prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr selten', note: 'Schlichter Saugmotor sorgt für minimale Pannenquote.' },
            { source: 'Käufer-Feedback', value: '96,2 % Zuverlässigkeit', note: 'Zuverlässigste Motorisierung der frühen ND1-Baureihe.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Отличные результаты по технике; на машинах выходного дня смотрите задние тормоза.' },
            { source: 'ADAC Pannenstatistik', value: 'Крайне редко', note: 'Простой атмосферник почти не даёт поводов для эвакуатора.' },
            { source: 'Опрос владельцев', value: '96,2% надёжность', note: 'Самый беспроблемный вариант в линейке ND1.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check rear subframe and sill pinch welds for winter salt corrosion.',
            'Feel behind both seats for dampness from blocked roof drain tubes.',
            'Test MZD Connect touchscreen for spiderweb delamination or ghost touches.'
          ],
          de: [
            'Hinterachsträger und Schwellerkanten auf Streusalz-Rost prüfen.',
            'Teppich hinter beiden Sitzen auf Feuchtigkeit durch verstopfte Dachabläufe abtasten.',
            'MZD-Connect-Display auf Blasenbildung und Geistereingaben testen.'
          ],
          ru: [
            'Осмотрите задний подрамник и кромки порогов на предмет коррозии.',
            'Пощупайте ковролин за спинками на влагу от забитых дренажей.',
            'Проверьте экран MZD Connect на расслоение и ложные срабатывания.'
          ]
        },
        savingsNote: {
          en: 'Small 16" tyres, zero turbo hardware, and ~6.1 L/100km fuel burn make it one of the cheapest sports cars to run.',
          de: 'Kleine 16"-Reifen, kein Turbo und ca. 6,1 L/100km halten die Unterhaltskosten extrem niedrig.',
          ru: 'Недорогие 16" шины, отсутствие турбины и расход ~6,1 л/100 км делают содержание бюджетным.'
        },
        market: {
          supplyDemand: {
            en: 'Healthy European supply of well-kept summer cars keeps entry prices accessible.',
            de: 'Gutes Angebot an gepflegten Sommerfahrzeugen ermöglicht einen fairen Einstieg.',
            ru: 'Достаточный выбор ухоженных летних машин обеспечивает доступный вход.'
          },
          sweetSpot: {
            en: '2016–2018 Exclusive-Line Soft Top under 80,000 km (€16,500–€18,500).',
            de: 'Baujahr 2016–2018 Exclusive-Line Softtop unter 80.000 km (16.500–18.500 €).',
            ru: '2016–2018 г.в. Exclusive-Line Soft Top с пробегом до 80 тыс. км (€16 500–18 500).'
          },
          outlook3to5yr: {
            en: 'Flat, enthusiast-supported depreciation (~€14,500–€16,500 in 3–5 yrs).',
            de: 'Sehr flacher Wertverlauf (ca. 14.500–16.500 € in 3–5 Jahren) dank Kultstatus.',
            ru: 'Минимальное падение цены (€14 500–16 500 через 3–5 лет) за счёт спроса.'
          }
        },
        watchoutExtra: {
          en: [
            'Inspect soft-top rear edges for frame rubbing marks when folded down.',
            'Check 12V battery health if the car sits parked over winter months.'
          ],
          de: [
            'Stoffdach-Kanten auf Scheuerstellen durch den Verdeckmechanismus prüfen.',
            'Bei Saisonfahrzeugen Zustand der 12V-Batterie kontrollieren.'
          ],
          ru: [
            'Осмотрите кромки мягкого верха на потёртости от каркаса при складывании.',
            'У машин с зимним хранением проверьте остаточную ёмкость АКБ 12В.'
          ]
        }
      },
      'nd2-15': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Low Defect Rate', note: 'Clean suspension and brake inspections on 2–6 yr old cars.' },
            { source: 'ADAC Pannenstatistik', value: 'Minimal Callouts', note: 'Updated Euro 6d electronics remain trouble-free.' },
            { source: 'Owner Survey', value: '97.0% Reliability', note: 'Top-tier owner satisfaction with minimal unscheduled repairs.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Niedrige Mängelquote', note: 'Saubere Fahrwerks- und Bremswerte bei 2–6 Jahre alten Wagen.' },
            { source: 'ADAC Pannenstatistik', value: 'Kaum Pannen', note: 'Moderne Euro-6d-Technik bleibt im Alltag unauffällig.' },
            { source: 'Käufer-Feedback', value: '97,0 % Zuverlässigkeit', note: 'Höchste Zufriedenheit ohne außerplanmäßige Werkstattbesuche.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Минимум поломок', note: 'Чистые проверки по подвеске и тормозам в возрасте 2–6 лет.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие отказы', note: 'Обновлённая электрика Euro 6d работает без сбоев.' },
            { source: 'Опрос владельцев', value: '97,0% надёжность', note: 'Максимальная удовлетворённость при минимальных поломках.' }
          ]
        },
        extendedChecks: {
          en: [
            'Confirm telescoping steering column locks firmly and CarPlay connects cleanly.',
            'Inspect rear subframe and sills for winter salt protection.',
            'Check roof drain channels behind seats for leaves or moisture.'
          ],
          de: [
            'Längsverstellung des Lenkrads und Apple-CarPlay-Verbindung testen.',
            'Hinterachsträger und Schweller auf ausreichenden Rostschutz prüfen.',
            'Dachabläufe hinter den Sitzen auf Laub und Feuchtigkeit kontrollieren.'
          ],
          ru: [
            'Проверьте фиксацию регулировки вылета руля и работу CarPlay.',
            'Осмотрите задний подрамник и пороги на наличие антикора.',
            'Проверьте чистоту дренажей крыши и сухость ковролина за спинками.'
          ]
        },
        savingsNote: {
          en: 'Modern Euro 6d compliance, low 1.5L tax, and light consumable wear keep annual bills low.',
          de: 'Euro-6d-Norm, günstige 1,5L-Steuer und geringer Verschleiß halten die Jahreskosten niedrig.',
          ru: 'Класс Euro 6d, низкий налог на 1.5L и скромный износ экономят бюджет.'
        },
        market: {
          supplyDemand: {
            en: 'Lower sales volume than 2.0L makes clean ND2/ND3 1.5L examples sought after by purists.',
            de: 'Geringere Stückzahlen als beim 2.0L machen gepflegte ND2-1.5L bei Puristen beliebt.',
            ru: 'Меньший тираж по сравнению с 2.0L делает свежие 1.5L редкими и желанными.'
          },
          sweetSpot: {
            en: '2019–2022 Exclusive-Line Soft Top under 55,000 km (€20,000–€22,800).',
            de: 'Baujahr 2019–2022 Exclusive-Line Softtop unter 55.000 km (20.000–22.800 €).',
            ru: '2019–2022 г.в. Exclusive-Line Soft Top до 55 тыс. км (€20 000–22 800).'
          },
          outlook3to5yr: {
            en: 'Strong retention (~€17,500–€19,500 in 3–5 yrs) as new ICE roadsters disappear.',
            de: 'Starker Restwert (ca. 17.500–19.500 € in 3–5 Jahren), da neue Roadster aussterben.',
            ru: 'Отличная сохранность цены (€17 500–19 500 через 3–5 лет) на фоне ухода ДВС-родстеров.'
          }
        },
        watchoutExtra: {
          en: [
            'Check for front-end stone chips on metallic Soul Red or Machine Grey paint.',
            'Verify smooth RF hardtop roof operation (13 seconds) with zero creaks if RF.'
          ],
          de: [
            'Frontpartie bei Magmarot oder Matrixgrau auf Steinschläge prüfen.',
            'Beim RF den 13-Sekunden-Dachmechanismus auf ruhigen Lauf testen.'
          ],
          ru: [
            'Осмотрите передок на сколы, особенно в цветах Soul Red и Machine Grey.',
            'На RF проверьте плавность работы крыши (13 секунд) без посторонних скрипов.'
          ]
        }
      },
      'nd1-20': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Above Average', note: 'Strong chassis reliability; watch early 2015–2017 6-MT gearbox health.' },
            { source: 'ADAC Pannenstatistik', value: 'Very Rare', note: 'Proven 2.0L NA block rarely strands owners.' },
            { source: 'Owner Survey', value: '92.8% Reliability', note: 'High satisfaction aside from early ND1 gearbox cases.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Über Schnitt', note: 'Solides Fahrwerk; bei 2015–2017er 2.0L auf Getriebe-Historie achten.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr selten', note: 'Robuster 2.0L-Sauger sorgt für minimale Liegenbleiber.' },
            { source: 'Käufer-Feedback', value: '92,8 % Zuverlässigkeit', note: 'Sehr hohe Zufriedenheit bis auf frühe ND1-Getriebefälle.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Крепкое шасси; на ранних 2015–2017 гг. проверяйте историю МКПП.' },
            { source: 'ADAC Pannenstatistik', value: 'Крайне редко', note: 'Проверенный 2.0L атмосферник почти не подводит.' },
            { source: 'Опрос владельцев', value: '92,8% надёжность', note: 'Высокая оценка за исключением случаев ранних МКПП ND1.' }
          ]
        },
        extendedChecks: {
          en: [
            'Test brisk 1–2 and 2–3 shifts above 5,500 rpm to rule out early ND1 gearbox wear.',
            'Inspect rear subframe for winter salt rust and roof drains for damp carpets.',
            'Check MZD screen for spiderweb delamination and Bilstein dampers for weeping.'
          ],
          de: [
            'Kräftige Schaltvorgänge 1–2 und 2–3 über 5.500/min auf Getriebe-Verschleiß testen.',
            'Hinterachsträger auf Rost und Teppiche hinter Sitzen auf Feuchtigkeit prüfen.',
            'MZD-Display auf Blasen sowie Bilstein-Dämpfer auf Ölnebel kontrollieren.'
          ],
          ru: [
            'Проверьте быстрые переключения 1–2 и 2–3 выше 5500 об/мин на отсутствие износа КПП.',
            'Осмотрите задний подрамник на ржавчину и ковролин за креслами на влагу.',
            'Проверьте экран MZD на расслоение и стойки Bilstein на подтёки масла.'
          ]
        },
        savingsNote: {
          en: 'Avoids turbo/DSG maintenance bills, though 17" sport tyres and 2.0L tax cost slightly more than 1.5L.',
          de: 'Spart Turbo- und DSG-Kosten; 17"-Sportreifen und 2.0L-Steuer liegen etwas über dem 1.5L.',
          ru: 'Нет трат на турбину и робот, хотя 17" шины и налог чуть выше, чем у 1.5L.'
        },
        market: {
          supplyDemand: {
            en: 'Strong enthusiast demand for Sport-Nav / Sports-Line models with Torsen LSD.',
            de: 'Hohe Nachfrage nach Sports-Line-Modellen mit Torsen-Sperre und Bilstein.',
            ru: 'Высокий спрос на комплектации Sports-Line с блокировкой Torsen.'
          },
          sweetSpot: {
            en: 'Late 2017–2018 Sports-Line 6-MT (revised gearbox) under 85,000 km (€18,800–€21,000).',
            de: 'Späte 2017–2018er Sports-Line 6-Gang (überarbeitetes Getriebe) unter 85 Tkm (18.800–21.000 €).',
            ru: 'Поздний 2017–2018 Sports-Line на 6-МКПП (после ревизии КПП) до 85 тыс. км (€18 800–21 000).'
          },
          outlook3to5yr: {
            en: 'Very steady floor (~€16,500–€18,500 in 3–5 yrs) backed by rising ND2 prices.',
            de: 'Stabiler Boden (ca. 16.500–18.500 € in 3–5 Jahren) im Sog steigender ND2-Preise.',
            ru: 'Уверенный уровень цен (€16 500–18 500 через 3–5 лет) на фоне дорогих ND2.'
          }
        },
        watchoutExtra: {
          en: [
            'Check alignment cam bolts on front/rear control arms — they seize if never greased.',
            'Verify whether Sport-package Recaro seat bolsters show entry wear.'
          ],
          de: [
            'Exzenterschrauben der Achsvermessung auf Festrosten prüfen.',
            'Seitenwangen optionaler Recaro-Sitze auf Einstiegs-Abrieb prüfen.'
          ],
          ru: [
            'Проверьте развальные болты рычагов — они закисают без смазки.',
            'Оцените боковины опциональных кресел Recaro на потёртости.'
          ]
        }
      },
      'nd2-20': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Top-Tier Pass Rate', note: 'Reinforced ND2 powertrain and low-mileage weekend usage yield clean inspections.' },
            { source: 'ADAC Pannenstatistik', value: 'Minimal Callouts', note: 'Simple NA electronics and revised gearbox deliver rock-solid dependability.' },
            { source: 'Owner Survey', value: '96.8% Reliability', note: 'Consistently ranked among the most reliable sports cars in Europe.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Top-Bestehensquote', note: 'Verstärkter ND2-Antrieb und gepflegte Nutzung sorgen für beste Prüfergebnisse.' },
            { source: 'ADAC Pannenstatistik', value: 'Minimal', note: 'Schlichte Sauger-Elektronik und überarbeitetes Getriebe laufen extrem stabil.' },
            { source: 'Käufer-Feedback', value: '96,8 % Zuverlässigkeit', note: 'Zählt europaweit zu den zuverlässigsten Sportwagen überhaupt.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Лидер класса', note: 'Усиленный агрегат ND2 и бережная эксплуатация дают отличные результаты ТО.' },
            { source: 'ADAC Pannenstatistik', value: 'Единичные случаи', note: 'Простая электрика и доработанная МКПП работают безотказно.' },
            { source: 'Опрос владельцев', value: '96,8% надёжность', note: 'Регулярно входит в топ самых надёжных спорткаров Европы.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check rear subframe and sill seams for winter salt corrosion.',
            'Test RF roof mechanism (13s) or soft-top rear drain channels for dampness.',
            'Verify smooth 1st-to-2nd shift and clean pull all the way to 7,500 rpm.'
          ],
          de: [
            'Hinterachsträger und Schwellerkanten auf Streusalz-Rost kontrollieren.',
            'RF-Klappdach (13 s) bzw. Softtop-Abläufe auf Feuchtigkeit prüfen.',
            'Sauberes Schalten 1–2 und gleichmäßigen Zug bis 7.500/min testen.'
          ],
          ru: [
            'Осмотрите задний подрамник и кромки порогов на наличие антикора.',
            'Проверьте работу крыши RF (13 с) или чистоту дренажей мягкого верха.',
            'Оцените чёткость 1–2 передач и ровную тягу вплоть до 7500 об/мин.'
          ]
        },
        savingsNote: {
          en: '184 HP performance with ~6.9 L/100km fuel economy and zero turbo or dual-clutch repair exposure.',
          de: '184 PS Fahrleistungen bei ca. 6,9 L/100km Verbrauch ohne Turbo- oder DSG-Kostenrisiko.',
          ru: 'Динамика 184 л.с. при расходе ~6,9 л/100 км и без рисков по турбине или роботу.'
        },
        market: {
          supplyDemand: {
            en: 'Very high enthusiast demand after Mazda ended European 2.0L sales in 2024.',
            de: 'Sehr hohe Nachfrage seit dem EU-Aus des 2.0L-Modells im Jahr 2024.',
            ru: 'Ажиотажный спрос среди энтузиастов после ухода версии 2.0L с рынка ЕС в 2024 г.'
          },
          sweetSpot: {
            en: '2019–2023 Selection / Kazari / Homura 6-MT under 50,000 km (€24,500–€27,500).',
            de: 'Baujahr 2019–2023 Selection / Kazari / Homura 6-Gang unter 50.000 km (24.500–27.500 €).',
            ru: '2019–2023 г.в. Selection / Kazari / Homura 6-МКПП до 50 тыс. км (€24 500–27 500).'
          },
          outlook3to5yr: {
            en: 'Future classic value floor (~€22,000–€25,500 in 3–5 yrs) with minimal depreciation.',
            de: 'Klassiker-Wertstabilität (ca. 22.000–25.500 € in 3–5 Jahren) mit minimalem Verlust.',
            ru: 'Потенциал будущей классики (€22 000–25 500 через 3–5 лет) с минимальной потерей цены.'
          }
        },
        watchoutExtra: {
          en: [
            'Confirm Brembo caliper dust boots are intact if the car has seen track days.',
            'Inspect front bumper lip and bonnet for stone chips.'
          ],
          de: [
            'Bei Homura/Brembo-Sätteln Staubmanschetten auf Hitzeschäden prüfen.',
            'Frontlippe und Motorhaube auf Steinschläge kontrollieren.'
          ],
          ru: [
            'На версиях с Brembo проверьте пыльники поршней, если машина бывала на треке.',
            'Осмотрите переднюю губу и капот на предмет сколов от камней.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: 'ND1 → ND2 (2018) → ND3 (2024) Updates', de: 'ND1 → ND2 (2018) → ND3 (2024) Updates', ru: 'Обновления ND1 → ND2 (2018) → ND3 (2024)' },
      faceliftKicker: { en: 'Generations', de: 'Modellpflege', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'prime-line',
          tierClass: 'tier-2',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Prime-Line', de: 'Prime-Line', ru: 'Prime-Line' },
          delta: { en: '-€1,500 – €2,200', de: '-1.500 – 2.200 €', ru: '-€1 500 – €2 200' },
          isSweetSpot: false,
          summary: { en: 'Manual AC, cloth seats, LED headlights, 16" alloys (1.5L only).', de: 'Manuelle Klima, Stoffsitze, LED-Scheinwerfer, 16"-Felgen (nur 1.5L).', ru: 'Кондиционер, тканевый салон, LED-фары, диски 16" (только 1.5L).' },
          highlights: { en: ['LED Headlights', 'Manual AC', '16" Alloys'], de: ['LED-Scheinwerfer', 'Manuelle Klima', '16"-Alufelgen'], ru: ['LED-оптика', 'Кондиционер', 'Диски 16"'] }
        },
        {
          id: 'center-line',
          tierClass: 'tier-4',
          tier: { en: 'Mid-Spec', de: 'Mitte', ru: 'Средняя' },
          name: { en: 'Center-Line', de: 'Center-Line', ru: 'Center-Line' },
          delta: { en: '-€600 – €1,100', de: '-600 – 1.100 €', ru: '-€600 – €1 100' },
          isSweetSpot: false,
          summary: { en: 'Adds MZD infotainment touchscreen, cruise control & leather steering wheel.', de: 'Ergänzt MZD-Touchscreen, Tempomat & Lederlenkrad.', ru: 'Добавляет экран MZD, круиз-контроль и кожаный руль.' },
          highlights: { en: ['MZD Touchscreen', 'Cruise Control', 'CarPlay (ND2+)'], de: ['MZD-Touchscreen', 'Tempomat', 'CarPlay (ND2+)'], ru: ['Экран MZD', 'Круиз-контроль', 'CarPlay (ND2+)'] }
        },
        {
          id: 'exclusive-line',
          tierClass: 'tier-6',
          tier: { en: 'Sweet Spot', de: 'Empfehlung', ru: 'Оптимальная' },
          name: { en: 'Exclusive-Line / Selection', de: 'Exclusive-Line / Selection', ru: 'Exclusive-Line / Selection' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Best all-round spec: climate control, heated leather seats, Bose audio & Torsen LSD (2.0 MT).', de: 'Bester Allrounder: Klimaautomatik, beheiztes Leder, Bose-Sound & Torsen-Sperre (2.0 MT).', ru: 'Лучший баланс: климат-контроль, кожа с подогревом, Bose и Torsen (на 2.0 МКПП).' },
          highlights: { en: ['Heated Leather Seats', 'Bose Headrest Audio', 'Torsen LSD (2.0 MT)'], de: ['Leder + Sitzheizung', 'Bose Kopfstützen-Sound', 'Torsen-Sperre (2.0 MT)'], ru: ['Кожа с подогревом', 'Аудио Bose', 'Блокировка Torsen'] }
        },
        {
          id: 'homura',
          tierClass: 'tier-9',
          tier: { en: 'Sport Flagship', de: 'Sport-Topmodell', ru: 'Спорт-флагман' },
          name: { en: 'Homura / Sports-Line+', de: 'Homura / Sports-Line+', ru: 'Homura / Sports-Line+' },
          delta: { en: '+€1,800 – €2,800', de: '+1.800 – 2.800 €', ru: '+€1 800 – €2 800' },
          isSweetSpot: false,
          summary: { en: 'Recaro Alcantara seats, Bilstein dampers, forged BBS 17" wheels & Brembo front brakes.', de: 'Recaro-Alcantara-Sitze, Bilstein-Fahrwerk, BBS-Schmiedefelgen & Brembo-Bremse vorn.', ru: 'Ковши Recaro, стойки Bilstein, ковка BBS 17" и передние тормоза Brembo.' },
          highlights: { en: ['Recaro Alcantara', 'Bilstein + Strut Brace', 'BBS + Brembo (2.0)'], de: ['Recaro-Alcantara', 'Bilstein + Domstrebe', 'BBS + Brembo (2.0)'], ru: ['Кресла Recaro', 'Bilstein + распорка', 'BBS + Brembo (2.0)'] }
        }
      ],
      matrix: [
        { feature: { en: 'LED Headlights', de: 'LED-Scheinwerfer', ru: 'LED-фары' }, vals: ['std', 'std', 'std', 'std'] },
        { feature: { en: 'MZD Infotainment + CarPlay (ND2+)', de: 'MZD-System + CarPlay (ND2+)', ru: 'Мультимедиа MZD + CarPlay' }, vals: ['no', 'std', 'std', 'std'] },
        { feature: { en: 'Automatic Climate Control', de: 'Klimaautomatik', ru: 'Климат-контроль' }, vals: ['no', 'no', 'std', 'std'] },
        { feature: { en: 'Heated Seats & Bose Audio', de: 'Sitzheizung & Bose-Audio', ru: 'Подогрев сидений и Bose' }, vals: ['no', 'no', 'std', 'std'] },
        { feature: { en: 'Bilstein Dampers & Torsen LSD (2.0 MT)', de: 'Bilstein & Torsen-Sperre (2.0 MT)', ru: 'Bilstein и Torsen (2.0 МКПП)' }, vals: ['no', 'no', 'opt', 'std'] },
        { feature: { en: 'Recaro Seats, BBS Wheels & Brembo', de: 'Recaro, BBS-Felgen & Brembo', ru: 'Recaro, диски BBS и Brembo' }, vals: ['no', 'no', 'no', 'std'] }
      ],
      interiorNotes: {
        en: ['Snug, driver-focused cabin with physical rotary climate dials and body-colored upper door trim.'],
        de: ['Enges, fahrerorientiertes Cockpit mit echten Klima-Drehreglern und lackierten Türleisten.'],
        ru: ['Плотный водительский кокпит с физическими крутилками климата и окрашенными вставками дверей.']
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Short-throw shifter sits inches from the wheel; Bose headrest speakers keep audio audible top-down.',
          de: 'Kurzer Schalthebel direkt neben dem Lenkrad; Bose-Kopfstützenlautsprecher bleiben offen gut hörbar.',
          ru: 'Короткий рычаг КПП рядом с рулём; динамики Bose в подголовниках отлично слышны без крыши.'
        }
      },
      faceliftUpgrades: {
        en: [
          'ND2 (08/2018): Added 184 HP / 7,500 rpm 2.0L, telescoping steering column, reinforced 6-MT, City AEB & reversing camera.',
          'ND3 (2024): Introduced new 8.8" widescreen display, wireless CarPlay, asymmetric LSD & DSC-Track mode (1.5L only in EU).'
        ],
        de: [
          'ND2 (08/2018): Brachte 184 PS / 7.500/min, Teleskop-Lenksäule, verstärkte 6-Gang-Box, City-Notbrems & Rückfahrkamera.',
          'ND3 (2024): Ergänzte 8,8"-Breitbild-Display, kabelloses CarPlay, asymmetrisches Sperrdiff & DSC-Rennstrecken-Modus (EU nur 1.5L).'
        ],
        ru: [
          'ND2 (08/2018): Мотор 2.0 на 184 л.с. (7500 об/мин), вылет руля, усиленная МКПП, автоторможение AEB и камера.',
          'ND3 (2024): Новый экран 8.8", беспроводной CarPlay, асимметричная блокировка и режим DSC-Track (в ЕС только 1.5L).'
        ]
      }
    }
  }
});
