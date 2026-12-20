// AutoDuel Vehicle Data — cupra-leon-kl
registerAutoDuelVehicle({
  roster: {
    id: 'cupra-leon-kl',
    number: '20',
    carType: 'sedan',
    gridOrder: 20,
    gridLabel: 'Cupra Leon ST (KL)',
    yearMake: '2020-2026 CUPRA',
    shortTitle: 'LEON ST (KL)',
    fullName: '2020-2026 Cupra Leon Sportstourer (KL)',
    rarityClass: 'rarity-epic',
    rarityLabel: { en: 'SPORT WAGON', de: 'SPORTKOMBI', ru: 'СПОРТ-УНИВЕРСАЛ' },
    drivetrain: 'FWD',
    image: 'assets/cupra-leon-kl.webp',
    defaultEngineId: '1.5-etsi-150',
    productionSite: {
      country: 'ES',
      en: 'Spain (Martorell)',
      de: 'Spanien (Martorell)',
      ru: 'Испания (Марторель)'
    },

    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspTorsion',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecMod',
      rideTuning: { en: 'Sporty -15 mm Cupra Chassis', de: 'Straffes -15-mm-Cupra-Fahrwerk', ru: 'Спортивное шасси -15 мм Cupra' },
      highwayNoise: { en: '~68.0 dB · Firm Sporty Cruiser', de: '~68,0 dB · Straffer Gleiter', ru: '~68,0 дБ · Упругий круизер' },
      cabinMaterials: { en: 'Copper Trim · Sport Bucket Seats', de: 'Kupfer-Akzente · Sportsitze', ru: 'Медный декор · Спорт-кресла' },
      controls: { en: '10–12.9" Touch + Steering Satellites', de: '10–12,9" Touch + Lenkradtasten', ru: '10–12,9" экран + кнопки на руле' },
      turningCircle: '10.5 m',
      visibility: { en: 'Low Sporty Stance · Sleek Tail', de: 'Flache Sitzposition · Schräges Heck', ru: 'Низкая посадка · Покатая корма' },
      euroNcap: '★★★★★ (2020)',
      safetyTech: { en: '✓ ESP · ✓ 7 Airbags · ✓ Travel Assist', de: '✓ ESP · ✓ 7 Airbags · ✓ Travel Assist', ru: '✓ ESP · ✓ 7 подушек · ✓ Travel Assist' },
      rearRoom: { en: 'Generous MQB Evo Legroom', de: 'Großzügige Beinfreiheit im Fond', ru: 'Хороший запас места сзади' },
      isofixEntry: { en: '✓ 3× ISOFIX (Incl. Front) · Sleek Roofline', de: '✓ 3× ISOFIX (inkl. Beifahrer) · Flaches Dach', ru: '✓ 3× ISOFIX (вкл. переднее) · Низкая крыша' },
      bootVolume: '620 L / 1,600 L',
      seatUtility: { en: '60/40 Split + Boot Release Levers', de: '60/40 + Fernentriegelung im Heck', ru: 'Спинка 60/40 + рычаги в багажнике' },
      payloadRoof: '515 kg · 75 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: { en: 'Agile Turn-In · Progressive Steering', de: 'Agiles Einlenken · Progressivlenkung', ru: 'Острый вход в поворот · Прогрессивный руль' },
      tractionDiff: { en: 'FWD · XDS Electronic Diff', de: 'FWD · XDS Quersperre', ru: 'FWD · Электронная XDS' },
      braking1000: '~34.8 m',
      brakeSetup: '@discs4',
      valueRetention: '@retHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'VW DQ200 7-Speed Dry DSG + 48V Coasting', de: 'VW DQ200 7-Gang-Trocken-DSG + 48V-Segeln', ru: 'VW DQ200 7-ст. Сухой DSG + 48V накат' } },
            { k: 'gearsStages', v: { en: '7 Forward + Reverse (250 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 250 Nm)', ru: '7 вперёд + задняя (до 250 Н·м)' } },
            { k: 'fluidService', v: { en: 'Dry Clutches · Separate Gear/Mechatronic Oils (~80,000 km Check)', de: 'Trockenkupplung · Getriebe-/Mechatroniköl (~80.000 km prüfen)', ru: 'Сухие сцепления · Проверка масел (~80 тыс. км)' } }
          ],
          note: { en: 'Crisp, efficient shifts with 48V engine-off coasting; dry clutches wear faster in heavy hill traffic.', de: 'Effiziente Schaltvorgänge mit 48V-Segelfunktion; Trockenkupplung altert im Stau schneller.', ru: 'Быстрые переключения и накат 48V; сухие сцепления быстрее устают в пробках.' }
        },
        clutchDmf: '@clutchDmf',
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
            { k: 'elecArch', v: { en: 'MQB Evo Ethernet / CAN-FD Bus', de: 'MQB-Evo-Ethernet / CAN-FD-Bordnetz', ru: 'Шина MQB Evo Ethernet / CAN-FD' } },
            { k: 'powerSteering', v: { en: 'Progressive Variable-Ratio EPS Rack', de: 'Progressive Elektromechanische Lenkung', ru: 'Прогрессивный электроусилитель (EPS)' } },
            { k: 'highRiskModules', v: { en: 'Pre-FL 2020–2023 MIB3 Screen, SOS Module & Capacitive Steering Sensors', de: 'Vor-FL 2020–2023 MIB3-Screen, SOS-Modul & Lenkrad-Sensoren', ru: 'Дорест 2020–2023 экран MIB3, модуль SOS и датчики руля' } }
          ],
          note: { en: 'Pre-facelift MIB3 infotainment had early software freezes; 2024+ facelift MIB4 12.9" screen is noticeably faster and more stable.', de: 'Frühe Vor-Facelift-MIB3-Systeme zeigten Software-Hänger; das 12,9"-MIB4-System ab 2024 läuft spürbar stabiler.', ru: 'Ранняя MIB3 страдала от зависаний; система MIB4 12,9" с 2024 года работает намного стабильнее.' }
        }
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            { k: 'damperSetup', v: { en: '-15 mm Sport Springs (Torsion <190 HP / Multi-Link ≥190 HP & PHEV)', de: '-15 mm Sportfahrwerk (Verbundlenker / Mehrlenker ≥190 PS & PHEV)', ru: 'Спорт-пружины -15 мм (балка / многорычажка ≥190 л.с. и PHEV)' } },
            { k: 'seatSupport', v: { en: 'Cupra Bucket Sport Seats · Strong Lateral Bolsters', de: 'Cupra-Sportschalensitze · Starker Seitenhalt', ru: 'Ковши Cupra · Развитая боковая поддержка' } }
          ],
          note: { en: 'Firmer and sharper than an Octavia Combi; optional DCC adaptive dampers soften rough urban cobbles nicely.', de: 'Straffer und direkter als ein Octavia Combi; mit optionalem DCC deutlich geschmeidiger auf Kopfsteinpflaster.', ru: 'Жёстче и острее, чем Octavia Combi; опциональные амортизаторы DCC делают ход мягче на неровностях.' }
        },
        highwayNoise: {
          specs: [
            { k: 'cabinNoise130', v: { en: '~68.0 dB(A) at 130 km/h', de: '~68,0 dB(A) bei 130 km/h', ru: '~68,0 дБ(А) при 130 км/ч' } },
            { k: 'acousticGlass', v: { en: 'Standard Tinted Glass · Optional Sound Actor', de: 'Wärmeschutzglas · Optionaler Soundaktuator', ru: 'Тонировка · Опциональный синтезатор звука' } }
          ],
          note: { en: 'Slightly more tyre roar on 18–19" wheels than comfort-focused rivals, balanced by stable high-speed composure.', de: 'Auf 18–19"-Rädern etwas mehr Abrollgeräusch als Komfort-Kombis, dafür sehr ruhiger Geradeauslauf.', ru: 'На дисках 18–19" чуть слышнее шины, но на высокой скорости кузов стоит монолитно.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Copper Stitch Accents · Dark Soft-Touch Dash', de: 'Kupfer-Ziernähte · Dunkles Soft-Touch-Cockpit', ru: 'Медная прострочка · Тёмный мягкий пластик' } },
            { k: 'buildFit', v: { en: 'Deep Bucket Seats · Ambient Wrap-Around LED', de: 'Tiefe Schalensitze · Umlaufendes Ambientelicht', ru: 'Глубокие ковши · Контурная LED-подсветка' } }
          ],
          note: { en: 'Distinctive copper stitching and sport bucket seats set the cabin apart from standard VW/Škoda siblings.', de: 'Kupferfarbene Akzente und serienmäßige Sportsitze heben das Cockpit klar von VW und Škoda ab.', ru: 'Медные акценты и спортивные сиденья сразу выделяют салон среди соплатформенных моделей.' }
        },
        controls: {
          specs: [
            { k: 'climateUi', v: { en: '10" / 12.9" Central Screen + Touch Climate Bar', de: '10" / 12,9" Zentraldisplay + Touch-Klimaleiste', ru: '10" / 12,9" экран + сенсорная панель климата' } }
          ],
          note: { en: 'Pre-facelift climate sliders are unlit at night; 2024+ facelift adds illuminated sliders and faster MIB4 UI.', de: 'Vor-Facelift-Touchslider unbeleuchtet; ab 2024 mit beleuchteten Slidern und schnellem MIB4.', ru: 'Дорестайлинговые ползунки без подсветки; с 2024 года — подсветка и быстрая MIB4.' }
        }
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '10.5 m' },
            { k: 'bodyDimensions', v: '4,657 × 1,799 mm' }
          ],
          note: { en: 'Compact 1.80 m width and quick progressive steering make city parking agile despite 4.66 m estate length.', de: 'Schlanke 1,80 m Breite und direkte Progressivlenkung erleichtern das Rangieren trotz 4,66 m Länge.', ru: 'Умеренная ширина 1,80 м и острый руль упрощают парковку для 4,66-метрового универсала.' }
        },
        visibility: {
          specs: [
            { k: 'sightlines', v: { en: 'Low Sporty Seating · Raked Rear Glass', de: 'Tiefe Sitzposition · Schräge Heckscheibe', ru: 'Низкая посадка · Покатое заднее стекло' } },
            { k: 'parkingAids', v: { en: 'Front/Rear Sensors Std. · Rear Camera Opt.', de: 'Parksensoren v./h. Serie · Rückfahrkamera opt.', ru: 'Парктроники в базе · Камера заднего вида (опц.)' } }
          ],
          note: { en: 'Sloping sport-wagon tailgate narrows the rear window; prioritize examples with the rear-view camera.', de: 'Die schräge Heckscheibe schränkt die Sicht nach hinten etwas ein — Rückfahrkamera lohnt sich.', ru: 'Покатая задняя стойка ограничивает обзор назад — ищите версию с камерой.' }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2020)' },
            { k: 'ncapBreakdown', v: '92% Adult · 88% Child' },
            { k: 'airbagsCount', v: { en: '7 Airbags (Incl. Center Front Airbag)', de: '7 Airbags (inkl. Zentralairbag vorn)', ru: '7 подушек (вкл. центральную)' } }
          ],
          note: { en: '92% adult occupant protection with standard center airbag and autonomous emergency braking.', de: '92 % Insassenschutz inklusive Mittenairbag vorn und serienmäßigem Notbremsassistent.', ru: '92% защиты взрослых с центральной подушкой и автоторможением в базе.' }
        },
        safetyTech: {
          specs: [
            { k: 'activeAssists', v: { en: '✓ Front Assist AEB · ✓ Lane Assist · ✓ Fatigue Alert', de: '✓ Front Assist · ✓ Spurhalteassistent · ✓ Müdigkeitswarner', ru: '✓ Front Assist AEB · ✓ Удержание в полосе' } },
            { k: 'driverAssists', v: { en: 'Travel Assist & Matrix LED Optional', de: 'Travel Assist & Matrix-LED optional', ru: 'Travel Assist и матричные фары (опция)' } }
          ],
          note: { en: 'Strong active safety suite; 2024+ Matrix LED headlights feature sharp triangular signatures.', de: 'Umfangreiche Assistenzsysteme; ab 2024 mit markanten Dreiecks-Matrix-LED-Scheinwerfern.', ru: 'Богатый набор систем безопасности; с 2024 года — матричные фары с треугольной графикой.' }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,686 mm' },
            { k: 'rearLegHead', v: { en: 'Generous Rear Kneeroom · Sporty Roofline', de: 'Viel Kniefreiheit · Leicht abfallendes Dach', ru: 'Хороший запас в коленях · Спортивная крыша' } }
          ],
          note: { en: 'Long 2,686 mm wheelbase gives adults plenty of knee space, though bucket front seats trim under-seat foot room slightly.', de: '2.686 mm Radstand bieten viel Kniefreiheit; die tiefen Schalensitze verengen den Fußraum etwas.', ru: 'Колёсная база 2 686 мм даёт отличный простор в ногах, хотя ковши слегка перекрывают обзор вперёд.' }
        },
        isofixEntry: {
          specs: [
            { k: 'isofixAccess', v: { en: '✓ 2× Rear ISOFIX + 1× Front Passenger ISOFIX', de: '✓ 2× ISOFIX hinten + 1× Beifahrersitz', ru: '✓ 2× ISOFIX сзади + 1× спереди' } }
          ],
          note: { en: 'Three ISOFIX mounts handle family duties cleanly, though the lower roofline sits slightly closer than an Octavia.', de: 'Drei ISOFIX-Punkte machen ihn familientauglich; das flachere Dach erfordert etwas mehr Bücken.', ru: 'Три крепления ISOFIX удобны для семьи, но при посадке детей крыша чуть ниже, чем у Octavia.' }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [
            { k: 'bootUpDown', v: '620 L / 1,600 L' },
            { k: 'loadSill', v: { en: '630 mm Low Sill · Variable Floor Std.', de: '630 mm Ladekante · Variabler Ladeboden', ru: 'Порог 630 мм · Двойной пол' } }
          ],
          note: { en: '620 L seats-up capacity (470 L on e-Hybrid) matches practical family wagons while keeping a sleeker profile.', de: '620 L Normalvolumen (470 L beim e-Hybrid) bieten vollwertigen Kombi-Nutzen bei sportlicher Linie.', ru: '620 л под шторкой (470 л у e-Hybrid) сохраняют полноценную практичность универсала.' }
        },
        seatUtility: {
          specs: [
            { k: 'foldingMech', v: { en: '60/40 Split + Boot Release Levers & Ski Hatch', de: '60/40 + Fernentriegelung & Durchlade', ru: '60/40 + рычаги в багажнике и лючок' } }
          ],
          note: { en: 'Remote backrest release levers in the boot drop seats flat for 1,600 L of cargo room.', de: 'Fernentriegelung im Kofferraum klappt die Lehnen bequem auf bis zu 1.600 Liter um.', ru: 'Рычаги в багажнике быстро складывают спинки до 1 600 л полезного объёма.' }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '515 kg' },
            { k: 'roofLoad', v: '75 kg' }
          ],
          note: { en: 'Solid 515 kg payload and 75 kg roof load for holiday bikes or ski boxes.', de: 'Solide 515 kg Zuladung und 75 kg Dachlast für Urlaub und Skibox.', ru: 'Хороший запас 515 кг и 75 кг на крышу для багажника или лыжного бокса.' }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [
            { k: 'kerbWeight', v: '1,390–1,680 kg' },
            { k: 'handlingChar', v: { en: 'Sharp Turn-In · Lowered Sport Stance', de: 'Direktes Einlenken · Tieferes Sportfahrwerk', ru: 'Чёткий вход в поворот · Заниженная подвеска' } }
          ],
          note: { en: 'Quick progressive steering and -15 mm ride height make it noticeably keener to corner than Octavia or Golf.', de: 'Direkte Progressivlenkung und -15 mm Tieferlegung machen ihn spürbar handlicher als Octavia oder Golf.', ru: 'Острый руль и клиренс -15 мм дают более живую управляемость, чем у Octavia или Golf.' }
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
        cupraSportWagonStyle: {
          en: 'You want sharp styling with real wagon space: 620 L boot, bucket seats, and -15 mm stance beat plain family estates.',
          de: 'Du willst sportliche Optik mit echtem Kombi-Nutzen: 620 L Kofferraum, Schalensitze und -15-mm-Fahrwerk.',
          ru: 'Тебе нужен яркий стиль и практичность: Багажник 620 л, ковши и посадка -15 мм выделяются в потоке.'
        },
        cupraFirmTouch: {
          en: 'You prefer soft suspension and physical climate knobs: -15 mm springs are firmer and climate lives on the touchscreen.',
          de: 'Du willst weiche Federung und echte Klima-Drehregler: Das Sportfahrwerk ist straffer und Klima läuft per Touch.',
          ru: 'Тебе важна мягкость и крутилки климата: Подвеска здесь плотнее, а климат управляется с экрана.'
        },
        cupraEtsiAllRound: {
          en: 'You want balanced daily running costs: 48V mild-hybrid coasting, low road tax, and full 620 L boot space.',
          de: 'Du suchst ausgewogene Alltagskosten: 48V-Segelfunktion, niedrige Steuer und volle 620 L Kofferraum.',
          ru: 'Тебе нужен баланс на каждый день: Мягкий гибрид 48V, низкий налог и полный багажник 620 л.'
        },
        cupraDryDsgTraffic: {
          en: 'You crawl daily in steep stop-and-go hills: Dry-clutch DQ200 7-DSG wears faster in creeping traffic than wet-clutch units.',
          de: 'Du stehst täglich im Stop-and-Go am Berg: Das trockene DQ200-7-DSG verschleißt im Stau schneller als Nass-DSG.',
          ru: 'Ты ежедневно стоишь в пробках на подъёмах: Сухое сцепление DQ200 изнашивается быстрее мокрого.'
        },
        cupraTdiLongHaul: {
          en: 'You cover 20,000+ km/year on motorways: 360 Nm torque, 900+ km tank range, and tough wet DQ381 7-DSG shine.',
          de: 'Du fährst über 20.000 km/Jahr Autobahn: 360 Nm Durchzug, 900+ km Reichweite und robustes Nass-DSG glänzen.',
          ru: 'Ты проезжаешь 20+ тыс. км в год по трассе: Тяга 360 Н·м, запас хода 900+ км и мокрый DQ381 идеальны.'
        },
        cupraPhevHomeCharge: {
          en: 'You can charge overnight at home or work: 1.5 e-Hybrid delivers 95–110 km real EV range plus 50 kW DC fast charging.',
          de: 'Du kannst zu Hause oder im Büro laden: Der 1.5 e-Hybrid schafft 95–110 km elektrisch plus 50-kW-DC-Laden.',
          ru: 'У тебя есть зарядка дома или на работе: 1.5 e-Hybrid даёт 95–110 км на токе и быструю зарядку 50 кВт.'
        },
        cupraPhevSmallerBoot: {
          en: 'You need the full 620 L under-floor boot: The e-Hybrid battery trims luggage space to 470 L without a deep well.',
          de: 'Du brauchst die vollen 620 Liter Kofferraum: Der e-Hybrid-Akku reduziert das Volumen auf 470 L.',
          ru: 'Тебе нужен полный багажник 620 л: Батарея e-Hybrid уменьшает объём до 470 л.'
        },
        cupra20TsiPace: {
          en: 'You want fast non-VZ petrol performance: 190–204 HP EA888 evo4 with wet 7-DSG and multi-link rear handles cleanly.',
          de: 'Du willst flotten Vortrieb ohne VZ-Kosten: 190–204 PS EA888 evo4 mit nassem 7-DSG und Mehrlenkerachse.',
          ru: 'Тебе нужна быстрая машина без затрат на VZ: 190–204 л.с. EA888 evo4 с мокрым 7-DSG и многорычажкой.'
        },
        cupra20TsiFuelCost: {
          en: 'You shop on a tight fuel budget: 2.0 TSI engines drink 7.0–8.5 L/100km and cost more to tax and insure.',
          de: 'Du achtest streng auf Spritkosten: Die 2.0-TSI-Motoren brauchen 7,0–8,5 L/100km bei höherer Steuer & Versicherung.',
          ru: 'Ты экономишь на топливе: Версии 2.0 TSI расходуют 7,0–8,5 л/100 км и дороже в страховке.'
        }
      }
    },
    buyerFitGroups: {
      'etsi-150': {
        summary: {
          en: 'The balanced everyday Cupra Sportstourer: sharp styling, 620 L boot, 48V mild-hybrid coasting, and accessible upkeep.',
          de: 'Der vernünftige Sportkombi: scharfe Cupra-Optik, 620 L Kofferraum, 48V-Segeln und überschaubare Kosten.',
          ru: 'Сбалансированный спорт-универсал: яркий дизайн, багажник 620 л, мягкий гибрид 48V и умеренное содержание.'
        },
        ideal: ['cupraSportWagonStyle', 'cupraEtsiAllRound', 'globalPetrolCityZones'],
        skip: ['cupraFirmTouch', 'cupraDryDsgTraffic', 'cupra20TsiFuelCost']
      },
      'tdi-evo': {
        summary: {
          en: 'Sharp-looking motorway commuter combining Cupra bucket seats and 620 L boot with 360 Nm diesel economy and wet 7-DSG.',
          de: 'Sportlicher Langstrecken-Kombi mit 620 L Platz, 360 Nm Durchzug, rund 5,4 L/100km Verbrauch und nassem 7-DSG.',
          ru: 'Спортивный универсал для трассы: 620 л, тяга 360 Н·м, низкий расход дизеля и надёжный мокрый 7-DSG.'
        },
        ideal: ['cupraSportWagonStyle', 'cupraTdiLongHaul', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'cupraFirmTouch', 'cupraPhevSmallerBoot']
      },
      'phev-ehybrid': {
        summary: {
          en: 'Punchy 204 HP plug-in hybrid Sportstourer with silent electric commuting (45–55 km pre-FL / 95–110 km FL) and wet 6-DSG.',
          de: 'Kräftiger 204-PS-Plug-in-Hybrid für leises Pendeln (45–55 km Vor-FL / 95–110 km FL) mit nassem 6-DSG.',
          ru: 'Бодрый гибрид 204 л.с. для тихих поездок по городу (45–55 км дорест / 95–110 км рест) и мокрый 6-DSG.'
        },
        ideal: ['cupraSportWagonStyle', 'cupraPhevHomeCharge', 'globalPetrolCityZones'],
        skip: ['cupraPhevSmallerBoot', 'cupraFirmTouch', 'cupraDryDsgTraffic']
      },
      'tsi-20-fwd': {
        summary: {
          en: 'Smooth 190 HP 2.0 TSI FWD grand tourer with multi-link rear axle, tough wet 7-DSG, and full 620 L luggage bay.',
          de: 'Souveräner 190-PS-Benziner mit Mehrlenker-Hinterachse, nassem 7-DSG und vollen 620 Litern Kofferraum.',
          ru: 'Быстрый 190-сильный бензиновый универсал с многорычажкой, мокрым 7-DSG и полным багажником 620 л.'
        },
        ideal: ['cupraSportWagonStyle', 'cupra20TsiPace', 'globalPetrolCityZones'],
        skip: ['cupra20TsiFuelCost', 'cupraFirmTouch', 'cupraPhevSmallerBoot']
      },
      'tsi-20-4drive': {
        summary: {
          en: '2024+ Facelift 204 HP 4Drive all-weather Sportstourer delivering 6.7 s pace and Haldex AWD grip without full VZ running costs.',
          de: 'Facelift-Allradkombi (204 PS) mit 6,7 s auf 100 km/h und Haldex-Grip ohne hohe VZ-Unterhaltskosten.',
          ru: 'Полноприводный универсал 2024+ (204 л.с., 6,7 с до сотни) с муфтой Haldex без дорогих затрат версии VZ.'
        },
        ideal: ['cupraSportWagonStyle', 'cupra20TsiPace', 'globalPetrolCityZones'],
        skip: ['cupra20TsiFuelCost', 'cupraFirmTouch', 'cupraPhevSmallerBoot']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized MQB Evo Sport Wagon — Watch Alloy Kerbing & Rear Discs',
          strengths: ['12-year anti-perforation warranty and full underbody aero shielding keep rust at bay.'],
          watchouts: ['Low-profile 18–19" tyres and copper-accented alloys are prone to kerb rash; rear discs rust on gentle town cars.'],
          beforeYouBuy: ['Inspect all four alloy wheel rims for kerb scuffs and check rear brake disc faces for corrosion.']
        },
        de: {
          headline: 'Verzinkter MQB-Evo-Sportkombi — Felgen & hintere Bremsen prüfen',
          strengths: ['12 Jahre Durchrostungsgarantie und vollflächige Unterbodenverkleidung schützen zuverlässig vor Rost.'],
          watchouts: ['Flache 18–19"-Felgen nehmen schnell Bordsteinschäden; hintere Bremsscheiben neigen bei wenig Last zu Flugrost.'],
          beforeYouBuy: ['Alle vier Leichtmetallfelgen auf Bordsteinkratzer und hintere Bremsscheiben auf sauberes Tragbild prüfen.']
        },
        ru: {
          headline: 'Оцинкованный универсал MQB Evo — проверьте диски колёс и задние тормоза',
          strengths: ['12-летняя гарантия от коррозии и сплошная защита днища отлично берегут кузов.'],
          watchouts: ['Низкопрофильные диски 18–19" легко поцарапать о бордюры; задние тормозные диски ржавеют при спокойной езде.'],
          beforeYouBuy: ['Осмотрите кромки всех дисков на бордюрную болезнь и зеркало задних тормозных дисков.']
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Pre-FL MIB3 Glitches vs. 2024+ MIB4 — Verify Software & Steering Wheel',
          strengths: ['2024+ facelift MIB4 12.9" hardware is fast and reliable; updated 2022+ MIB3 software runs far better than 2020 launch cars.'],
          watchouts: ['2020–2022 MIB3 screens suffered blackouts, SOS eCall faults, and Travel Assist capacitive steering-wheel warnings.'],
          beforeYouBuy: ['Test infotainment responsiveness, wireless CarPlay/Android Auto, and check for SOS or Travel Assist warnings.']
        },
        de: {
          headline: 'Vor-FL MIB3 vs. 2024+ MIB4 — Softwarestand & Lenkrad testen',
          strengths: ['Ab Facelift 2024 mit schnellem 12,9"-MIB4; aktualisierte Softwarestände ab 2022 laufen deutlich stabiler.'],
          watchouts: ['Frühe 2020–2022er MIB3-Systeme zeigten Abstürze, SOS-Notruf-Fehler und Travel-Assist-Fehlalarme am Lenkrad.'],
          beforeYouBuy: ['Infotainment, Rückfahrkamera und Assistenzsysteme auf der Probefahrt ohne Fehlermeldungen testen.']
        },
        ru: {
          headline: 'Дорест MIB3 и рестайлинг MIB4 — проверьте прошивку и руль',
          strengths: ['Рестайлинг 2024+ получил быструю MIB4 12,9", а обновления с 2022 года убрали большинство глюков MIB3.'],
          watchouts: ['Ранние машины 2020–2022 гг. склонны к перезагрузкам экрана MIB3, ошибкам SOS и датчика рук на руле.'],
          beforeYouBuy: ['Проверьте скорость работы экрана, камеру и отсутствие ошибок SOS или Travel Assist на ходу.']
        }
      },
      interiorQualityFeatures: {
        en: {
          headline: 'Copper-Accented Sport Cabin — Great Bucket Seats, Touch Sliders Take Habit',
          strengths: ['Standard Cupra sport seats, copper stitching, and wrap-around ambient lighting feel special.'],
          watchouts: ['Pre-facelift climate sliders lack backlighting at night; gloss-black console trim scratches easily.'],
          beforeYouBuy: ['Inspect bucket seat side bolsters for entry wear and verify all ambient LEDs and USB-C ports work.']
        },
        de: {
          headline: 'Sportliches Kupfer-Cockpit — Tolle Schalensitze, Touch-Leiste gewöhnungsbedürftig',
          strengths: ['Serienmäßige Sportsitze, Kupfer-Ziernähte und umlaufendes Ambientelicht schaffen sportliches Flair.'],
          watchouts: ['Vor-Facelift-Klima-Slider sind nachts unbeleuchtet; Klavierlack-Mittelkonsole verkratzt leicht.'],
          beforeYouBuy: ['Sitzwangen auf Einstiegsfalten prüfen sowie Ambientebeleuchtung und USB-C-Buchsen testen.']
        },
        ru: {
          headline: 'Спортивный салон с медью — отличные ковши, сенсорный климат',
          strengths: ['Базовые спорт-кресла Cupra, медная прострочка и круговая подсветка создают яркую атмосферу.'],
          watchouts: ['На дорестайлинге ползунки климата не подсвечиваются ночью; глянец на консоли легко царапается.'],
          beforeYouBuy: ['Оцените состояние боковин водительского ковша и проверьте работу подсветки и разъёмов USB-C.']
        }
      }
    },
    dossierGroups: {
      'standard-chassis': ['buildQualityRust', 'electronicsReliability', 'interiorQualityFeatures']
    },

    sharedGearboxes: {
      'dq200-7dsg-etsi': {
        category: 'automatic',
        label: { en: '7-Speed Dry DSG (eTSI)', de: '7-Gang-Trocken-DSG (eTSI)', ru: '7-ст. Сухой DSG (eTSI)' },
        shortLabel: { en: '7-DSG', de: '7-DSG', ru: '7-DSG' },
        subLabel: { en: 'DQ200 · Dry Dual-Clutch 48V', de: 'DQ200 · Trocken-DSG 48V', ru: 'DQ200 · Сухой робот 48V' },
        specOverrides: { gearbox: '@dsg7Dry', clutchDmf: '@dualClutchDry', driveline: 'FWD · Open Diff' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ200 7-Speed Dry DSG + 48V Coasting', de: 'VW DQ200 7-Gang-Trocken-DSG + 48V-Segeln', ru: 'VW DQ200 7-ст. Сухой DSG + 48V накат' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (250 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 250 Nm)', ru: '7 вперёд + задняя (до 250 Н·м)' } },
                { k: 'fluidService', v: { en: 'Dry Clutches · Separate Gear/Mechatronic Oils (~80,000 km Check)', de: 'Trockenkupplung · Getriebe-/Mechatroniköl (~80.000 km prüfen)', ru: 'Сухие сцепления · Проверка масел (~80 тыс. км)' } }
              ],
              note: { en: 'Crisp shifts with 48V engine-off coasting; dry clutches wear faster in heavy stop-and-go hills.', de: 'Schnelle Wechsel mit 48V-Segeln; Trockenkupplung altert im Berg-Stau schneller.', ru: 'Быстрые переключения и накат 48V; сухие сцепления быстрее устают в пробках на подъёмах.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 7.4, badges: { en: ['Dry DQ200 + 48V eTSI', 'Check Clutch Shudder'], de: ['Trocken-DSG + 48V eTSI', 'Auf Anfahrruckeln achten'], ru: ['Сухой DQ200 + 48V', 'Проверить рывки на старте'] } }
        },
        dossier: {
          en: {
            headline: 'Efficient DQ200 7-DSG eTSI — Great on Open Roads, Watch City Clutch Wear',
            strengths: ['Fast gear shifts and 48V mild-hybrid coasting cut real-world consumption below the manual.'],
            watchouts: ['Dry dual-clutch packs wear faster in creeping hill traffic; clutch replacement runs €1,200–€1,700.'],
            beforeYouBuy: ['Test gentle uphill creeping in 2nd gear for clutch judder and verify smooth 48V coasting restarts.']
          },
          de: {
            headline: 'Sparsames DQ200 7-DSG eTSI — Top über Land, Stadtverkehr beachten',
            strengths: ['Schnelle Gangwechsel und 48V-Segelfunktion senken den Praxisverbrauch unter den Handschalter.'],
            watchouts: ['Trockenkupplungen verschleißen im Berg-Stau schneller; Kupplungstausch ca. 1.200–1.700 €.'],
            beforeYouBuy: ['Sanftes Anrollen bergauf im 2. Gang auf Ruckeln prüfen und 48V-Wiederanlassen testen.']
          },
          ru: {
            headline: 'Экономичный DQ200 7-DSG eTSI — идеален на трассе, берегите в пробках',
            strengths: ['Быстрые переключения и накат 48V снижают расход ниже, чем на механике.'],
            watchouts: ['В глухих пробках на подъёмах сухие сцепления устают быстрее; замена стоит €1 200–1 700.'],
            beforeYouBuy: ['Проверьте плавный старт в горку на 2-й передаче без вибраций и мягкий запуск от 48V.']
          }
        },
        repairGuideExtra: {
          routine: [],
          critical: [
            {
              when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' },
              action: { en: 'DQ200 dry dual-clutch pack & flywheel replacement', de: 'DQ200 Trockenkupplungssatz & ZMS erneuern', ru: 'Замена сухого сцепления и маховика DQ200' },
              cost: '€1,200–€1,700',
              risk: { en: 'Severe launch judder or loss of odd/even gears', de: 'Starkes Anfahrruckeln oder Ausfall einer Ganggruppe', ru: 'Сильные рывки при старте или отказ передач' },
              damage: '€2,200+'
            }
          ]
        }
      },
      'mq281-6mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'MQ281-6F · 6-Speed Manual + DMF', de: 'MQ281-6F · 6-Gang-Schaltgetriebe + ZMS', ru: 'MQ281-6F · 6-ст. Механика + ДММ' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf', driveline: 'FWD · Open Diff' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW MQ281-6F Efficiency 6-Speed Manual', de: 'VW MQ281-6F Effizienz-6-Gang-Schaltgetriebe', ru: 'VW MQ281-6F Экономичная 6-ст. МКПП' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (340 Nm Rated)', de: '6 Vorwärts + Rückwärts (bis 340 Nm)', ru: '6 вперёд + задняя (до 340 Н·м)' } },
                { k: 'fluidService', v: { en: 'Low-Viscosity 75W Gear Oil (~120,000 km)', de: 'Leichtlauf-Getriebeöl 75W (~120.000 km)', ru: 'Маловязкое масло 75W (~120 тыс. км)' } }
              ],
              note: { en: 'Crisp, low-friction 6-speed manual avoiding dual-clutch mechatronic costs.', de: 'Präzises, reibungsarmes 6-Gang-Schaltgetriebe ohne DSG-Mechatronik-Risiko.', ru: 'Чёткая 6-ст. механика без затрат на обслуживание робота.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.5, badges: { en: ['Modern MQ281 6-MT', 'Zero Mechatronic Risk'], de: ['Modernes MQ281 6-Gang', 'Kein DSG-Risiko'], ru: ['Новая 6-МКПП MQ281', 'Без риска мехатроника'] } }
        },
        dossier: {
          en: {
            headline: 'Modern MQ281 6-Speed Manual — Crisp Shifts & Lower Upkeep',
            strengths: ['Light clutch effort, engaging mechanical shifts, and zero dry-DSG replacement bills.'],
            watchouts: ['Dual-mass flywheel wear after 160,000+ km of heavy city traffic.'],
            beforeYouBuy: ['Test all 6 gears smoothly and verify clean clutch bite without judder.']
          },
          de: {
            headline: 'Modernes MQ281 6-Gang — Knackig & Günstig im Unterhalt',
            strengths: ['Leichtgängige Kupplung, exakte Schaltwege und keine Trocken-DSG-Kosten.'],
            watchouts: ['ZMS-Verschleiß nach über 160.000 km mit viel Stadtbetrieb möglich.'],
            beforeYouBuy: ['Alle 6 Gänge sauber durchschalten und rupffreies Anfahren testen.']
          },
          ru: {
            headline: 'Современная 6-МКПП MQ281 — чёткий ход и экономия на ТО',
            strengths: ['Лёгкое сцепление, приятная механика и отсутствие трат на сухой робот.'],
            watchouts: ['После 160 тыс. км в городе возможен износ двухмассового маховика.'],
            beforeYouBuy: ['Проверьте включение всех 6 передач и плавность сцепления при старте.']
          }
        },
        repairGuideExtra: { routine: [], critical: [] }
      },
      'dq381-7dsg-fwd': {
        category: 'automatic',
        label: { en: '7-Speed Wet DSG', de: '7-Gang-Nass-DSG', ru: '7-ст. Мокрый DSG' },
        shortLabel: { en: '7-DSG', de: '7-DSG', ru: '7-DSG' },
        subLabel: { en: 'DQ381-7F · Wet Dual-Clutch', de: 'DQ381-7F · Nass-DSG', ru: 'DQ381-7F · Мокрый робот' },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet', driveline: 'FWD · Open Diff' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ381-7F 7-Speed Wet Dual-Clutch', de: 'VW DQ381-7F 7-Gang-Nass-DSG', ru: 'VW DQ381-7F 7-ст. Мокрый DSG' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (420 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 420 Nm)', ru: '7 вперёд + задняя (до 420 Н·м)' } },
                { k: 'fluidService', v: { en: 'DSG Oil & Filter (~120,000 km Factory / 60–80k Ideal)', de: 'DSG-Öl & Filter (~120.000 km Werk / 60–80 Tkm ideal)', ru: 'Масло и фильтр DSG (~120 тыс. км / реком. 60–80 тыс.)' } }
              ],
              note: { en: 'Tough wet-clutch 7-DSG handling high torque cleanly without dry-clutch shudder.', de: 'Standfestes Nass-DSG für hohes Drehmoment ohne Trockenkupplungs-Ruckeln.', ru: 'Надёжный мокрый 7-DSG под высокий крутящий момент без рывков.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Wet-Clutch DQ381 DSG', 'Smooth & Durable'], de: ['Nass-DSG DQ381', 'Standfest & Sanft'], ru: ['Мокрый DQ381 DSG', 'Плавный и крепкий'] } }
        },
        dossier: {
          en: {
            headline: 'Tough Wet-Clutch DQ381 7-DSG — Halve the 120,000 km Oil Interval',
            strengths: ['Wet multi-plate clutches handle 320–360 Nm cleanly in both city traffic and autobahn cruising.'],
            watchouts: ['Change fluid every 60,000–80,000 km instead of 120,000 km to protect mechatronic sensors.'],
            beforeYouBuy: ['Check smooth D/R engagement when warm and ask for DSG fluid service receipts.']
          },
          de: {
            headline: 'Robustes Nass-DSG DQ381 — Ölwechsel alle 60–80 Tkm ratsam',
            strengths: ['Nasse Lamellenkupplungen verarbeiten 320–360 Nm souverän im Stau wie auf der Autobahn.'],
            watchouts: ['Ölwechsel alle 60–80 Tkm schützt die Mechatronik besser als das lange 120-Tkm-Intervall.'],
            beforeYouBuy: ['Warmes Einlegen von D und R sowie DSG-Service-Nachweise prüfen.']
          },
          ru: {
            headline: 'Выносливый мокрый DQ381 7-DSG — меняйте масло каждые 60–80 тыс. км',
            strengths: ['Мокрое сцепление спокойно держит 320–360 Н·м в городе и на трассе.'],
            watchouts: ['Замена масла каждые 60–80 тыс. км бережёт мехатроник лучше заводских 120 тыс. км.'],
            beforeYouBuy: ['Проверьте плавность включения D и R на горячую и историю ТО коробки.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' },
              action: { en: 'DQ381 wet-clutch DSG fluid & filter change', de: 'DQ381 DSG-Getriebeöl & Filter wechseln', ru: 'Замена масла и фильтра в DSG DQ381' },
              cost: '€320–€450'
            }
          ],
          critical: []
        }
      },
      'dq381-7dsg-awd': {
        category: 'automatic',
        label: { en: '7-Speed Wet DSG (4Drive)', de: '7-Gang-Nass-DSG (4Drive)', ru: '7-ст. Мокрый DSG (4Drive)' },
        shortLabel: { en: '7-DSG 4Drive', de: '7-DSG 4Drive', ru: '7-DSG 4Drive' },
        subLabel: { en: 'DQ381-7A · Wet Dual-Clutch 4Drive', de: 'DQ381-7A · Nass-DSG Allrad', ru: 'DQ381-7A · Мокрый робот 4Drive' },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet', driveline: '@awdHaldex' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ381-7A 7-Speed Wet DSG + Haldex 4Drive', de: 'VW DQ381-7A 7-Gang-Nass-DSG + Haldex-4Drive', ru: 'VW DQ381-7A 7-ст. Мокрый DSG + Haldex 4Drive' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (420 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 420 Nm)', ru: '7 вперёд + задняя (до 420 Н·м)' } },
                { k: 'fluidService', v: { en: 'DSG Oil + Haldex Coupling Fluid (~60,000 km)', de: 'DSG-Öl + Haldex-Öl (~60.000 km)', ru: 'Масло DSG + масло муфты Haldex (~60 тыс. км)' } }
              ],
              note: { en: 'Pairs wet-clutch DQ381 with Haldex 4Drive AWD for 6.7 s wet-road traction.', de: 'Kombiniert das nasse DQ381 mit Haldex-4Drive-Allrad für 6,7 s Sprint und volle Traktion.', ru: 'Сочетает мокрый DQ381 с полным приводом 4Drive для уверенного старта 6,7 с.' }
            },
            driveline: '@awdHaldex'
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.2, badges: { en: ['Wet DQ381 + 4Drive AWD', 'Service Haldex Oil'], de: ['Nass-DSG + 4Drive Allrad', 'Haldex-Öl beachten'], ru: ['Мокрый DSG + 4Drive', 'ТО муфты Haldex'] } }
        },
        dossier: {
          en: {
            headline: 'DQ381 7-DSG + Haldex 4Drive — Service Both Fluids Every 60,000 km',
            strengths: ['Effortless wet-road and alpine grip without front-wheel spin under 204 HP launch.'],
            watchouts: ['Haldex pump gauze screen clogs if oil is neglected; adds weight and fuel burn over FWD.'],
            beforeYouBuy: ['Confirm both DSG and Haldex 4Drive fluid changes are stamped and test tight full-lock turns.']
          },
          de: {
            headline: 'DQ381-DSG + Haldex 4Drive — Beide Öle alle 60.000 km wechseln',
            strengths: ['Souveräne Traktion bei Nässe und Schnee ohne Traktionsverlust beim Anfahren.'],
            watchouts: ['Haldex-Pumpensieb verstopft ohne Ölwechsel; etwas Mehrverbrauch gegenüber Frontantrieb.'],
            beforeYouBuy: ['Nachweise für DSG- und Haldex-Ölservice prüfen und enge Kreisfahrt testen.']
          },
          ru: {
            headline: 'DQ381 DSG + Haldex 4Drive — обслуживайте оба узла каждые 60 тыс. км',
            strengths: ['Уверенный старт в дождь и снег без пробуксовки передних колёс.'],
            watchouts: ['Сетка насоса Haldex забивается при редкой замене масла; чуть выше расход.'],
            beforeYouBuy: ['Проверьте чеки по ТО DSG и Haldex и отсутствие толчков в крутом повороте.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' },
              action: { en: 'DQ381 DSG oil + Haldex 4Drive coupling fluid & screen clean', de: 'DQ381 DSG-Öl + Haldex-Ölwechsel mit Siebreinigung', ru: 'Замена масла DSG DQ381 и Haldex с чисткой сетки' },
              cost: '€420–€580'
            }
          ],
          critical: []
        }
      },
      'dq400e-6dsg': {
        category: 'automatic',
        label: { en: '6-Speed Hybrid DSG', de: '6-Gang-Hybrid-DSG', ru: '6-ст. Гибридный DSG' },
        shortLabel: { en: '6-DSG', de: '6-DSG', ru: '6-DSG' },
        subLabel: { en: 'DQ400e · Hybrid Wet Dual-Clutch', de: 'DQ400e · Hybrid-Nass-DSG', ru: 'DQ400e · Гибридный мокрый DSG' },
        specOverrides: { gearbox: '@dsg6Wet', clutchDmf: '@dualClutchWet', driveline: 'FWD · Open Diff' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ400e 6-Speed Wet DSG + Integrated E-Motor', de: 'VW DQ400e 6-Gang-Nass-DSG + E-Motor', ru: 'VW DQ400e 6-ст. Мокрый DSG + эл. мотор' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse + K0 Decoupler', de: '6 Vorwärts + Rückwärts + K0-Kupplung', ru: '6 вперёд + задняя + муфта K0' } },
                { k: 'fluidService', v: { en: 'DQ400e DSG Fluid (~60,000 km)', de: 'DQ400e DSG-Öl (~60.000 km)', ru: 'Масло DSG DQ400e (~60 тыс. км)' } }
              ],
              note: { en: 'Dedicated PHEV wet-clutch gearbox integrating the electric motor for seamless EV/petrol handoffs.', de: 'Spezielles PHEV-Nasskupplungsgetriebe mit integriertem E-Motor für sanfte Übergänge.', ru: 'Специальный мокрый гибридный робот со встроенным электромотором.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.0, badges: { en: ['Wet 6-DSG Hybrid Unit', 'Service Oil 60k km'], de: ['Nasses Hybrid-6-DSG', 'Ölwechsel 60 Tkm'], ru: ['Мокрый 6-DSG гибрид', 'ТО масла 60 тыс. км'] } }
        },
        dossier: {
          en: {
            headline: 'DQ400e 6-Speed Hybrid DSG — Smooth EV Integration, 60k Oil Service',
            strengths: ['Seamless handoff between silent electric drive and petrol turbo under full throttle.'],
            watchouts: ['Complex K0 decoupler clutch and mechatronic unit make out-of-warranty repairs pricey.'],
            beforeYouBuy: ['Test EV-to-petrol kickdown transition and verify 60,000 km DSG oil changes are stamped.']
          },
          de: {
            headline: 'DQ400e 6-Gang-Hybrid-DSG — Harmonie aus E-Antrieb & Benziner',
            strengths: ['Geschmeidiger Übergang zwischen reinem E-Fahren und Turbo-Boost beim Kickdown.'],
            watchouts: ['Komplexe K0-Trennkupplung und Mechatronik sind außerhalb der Garantie teuer.'],
            beforeYouBuy: ['Übergang vom E-Modus zum Benziner unter Last testen und 60-Tkm-DSG-Service prüfen.']
          },
          ru: {
            headline: 'Гибридный DQ400e 6-DSG — плавный переход, ТО раз в 60 тыс. км',
            strengths: ['Незаметное подключение бензинового мотора к электротяге при ускорении.'],
            watchouts: ['Сложная муфта K0 и мехатроник дороги в ремонте после окончания гарантии.'],
            beforeYouBuy: ['Проверьте плавность подключения ДВС при кикдауне и отметки о замене масла в DSG.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' },
              action: { en: 'DQ400e hybrid wet-DSG fluid & filter service', de: 'DQ400e Hybrid-DSG-Öl & Filter wechseln', ru: 'Замена масла и фильтра в гибридной DSG DQ400e' },
              cost: '€340–€480'
            }
          ],
          critical: []
        }
      }
    },

    engines: [
      {
        id: '1.5-etsi-150',
        engineRef: 'vag-1.5-tsi-evo-150',
        defaultGearboxId: 'dq200-7dsg-etsi',
        gearboxes: [
          { id: 'dq200-7dsg-etsi', isDefault: true },
          {
            id: 'mq281-6mt',
            estUsedPrice: '€24,800',
            specOverrides: {
              sprint0100: '8.9 s',
              topSpeed: '216 km/h',
              realWorldFuel: '6.0–6.8 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.0, badges: { en: ['8.9s 0–100 km/h', '216 km/h Top'], de: ['8,9s 0–100 km/h', '216 km/h Spitze'], ru: ['8,9с до 100 км/ч', 'Макс. 216 км/ч'] } },
              efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.8 L/100km', 'No 48V Coasting'], de: ['6,0–6,8 L/100km', 'Ohne 48V-Segeln'], ru: ['6,0–6,8 л/100 км', 'Без 48V наката'] } }
            }
          }
        ],
        buyerFitGroup: 'etsi-150',
        dossierGroup: 'standard-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '1.5 eTSI • 150 HP',
        engineSubLabel: {
          en: '1.5L EA211 evo/evo2 Mild-Hybrid (09/2022–Present) • 7-DSG / 6-MT • FWD',
          de: '1.5L EA211 evo/evo2 Mildhybrid (09/2022–Heute) • 7-DSG / 6-Gang • FWD',
          ru: '1.5L EA211 evo/evo2 Мягкий гибрид (09/2022–н.в.) • 7-DSG / 6-МКПП • FWD'
        },
        originalMsrp: { en: '€39,800 New', de: '39.800 € Neu', ru: '€39 800 новый' },
        estUsedPrice: '€26,400',
        perkLabel: { en: '48V eTSI Coasting • 620 L Sport Wagon • Sharp Chassis', de: '48V-eTSI-Segeln • 620 L Sportkombi • Agiles Fahrwerk', ru: 'Накат 48V eTSI • Багажник 620 л • Острое шасси' },
        remarkablePositives: {
          en: [
            'No DPF or AdBlue, galvanized MQB Evo',
            '8.9s 0–100 and progressive steering feel',
            '620 L / 1,600 L boot, 1,500 kg tow',
            '5-star Euro NCAP and bolstered sport buckets',
            '48V coasting yields 5.8–6.6 L/100km',
            'Low road tax and strong private resale'
          ],
          de: [
            'Ohne DPF und AdBlue, verzinkter MQB Evo',
            '8,9 s auf 100 und direkte Progressivlenkung',
            '620 L / 1.600 L Kofferraum, 1.500 kg Zuglast',
            '5 Sterne Euro NCAP und straffe Sportsitze',
            '48V-Segelfunktion senkt Verbrauch auf 5,8–6,6 L',
            'Günstige Steuer & Versicherung, hoher Wiederverkauf'
          ],
          ru: [
            'Без DPF и AdBlue, оцинкованный MQB Evo',
            '8,9 с до 100 и острый прогрессивный руль',
            'Багажник 620 / 1600 л и прицеп 1 500 кг',
            '5 звёзд Euro NCAP и цепкие спорт-ковши',
            'Накат 48V снижает расход до 5,8–6,6 л',
            'Низкий налог и высокий спрос на вторичке'
          ]
        },
        notableNegatives: {
          en: [
            'Dry DQ200 7-DSG dislikes steep hill traffic',
            'Plastic thermostat housing seepage past 90k km',
            'Torsion-beam rear and 250 Nm DSG cap',
            'Sleek tailgate reduces tall-cargo vertical height',
            'Pre-facelift MIB3 freezes and unlit sliders',
            '120k–170k km dry clutch pack replacement'
          ],
          de: [
            'Trockenes DQ200-DSG leidet im Bergstau',
            'Thermostatgehäuse neigt ab 90.000 km zum Leck',
            'Verbundlenker-Hinterachse und 250-Nm-Limit im DSG',
            'Schräge Heckklappe kostet Höhe für Sperriges',
            'Vor-Facelift-MIB3 hängt, Touch-Slider unbeleuchtet',
            'DQ200-Kupplungswechsel bei 120.000–170.000 km'
          ],
          ru: [
            'Сухой робот DQ200 не любит пробки на подъёмах',
            'Пластиковый термостат течёт после 90 тыс. км',
            'Задняя балка и лимит DSG 250 Н·м',
            'Покатая крышка багажника режет высоту проёма',
            'Ранняя MIB3 тормозит, ползунки без подсветки',
            'Замена сцепления DQ200 на 120–170 тыс. км'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5 eTSI (150 HP)', de: '1.5 eTSI (150 PS)', ru: '1.5 eTSI (150 л.с.)' },
          gearbox: '@dsg7Dry',
          clutchDmf: '@dualClutchDry',
          towingBraked: '1,500 kg',
          sprint0100: '8.9 s',
          topSpeed: '216 km/h',
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '45 L (~725 km)',
          euroNorm: 'Euro 6d / 6e',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 7.4, badges: { en: ['Dry DQ200 + 48V eTSI', 'Check Clutch Shudder'], de: ['Trocken-DSG + 48V eTSI', 'Auf Anfahrruckeln achten'], ru: ['Сухой DQ200 + 48V', 'Проверить рывки на старте'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Galvanized MQB Evo', 'Check Alloy Kerbing'], de: ['Verzinkter MQB Evo', 'Felgen prüfen'], ru: ['Оцинкованный MQB Evo', 'Диски колёс'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['2024+ MIB4 Faster', 'Update Pre-FL MIB3'], de: ['2024+ MIB4 stabiler', 'Vor-FL MIB3 updaten'], ru: ['MIB4 2024+ быстрее', 'Прошивка MIB3'] } },
          rideNoiseComfort: { score: 8.0, badges: { en: ['Firm -15 mm Sport Ride', 'Great Bucket Seats'], de: ['Straffes -15-mm-Fahrwerk', 'Tolle Sportsitze'], ru: ['Упругое шасси -15 мм', 'Отличные ковши'] } },
          interiorQualityFeatures: { score: 8.3, badges: { en: ['Copper Sport Cabin', 'Touch Climate UI'], de: ['Kupfer-Sportcockpit', 'Touch-Klima'], ru: ['Спорт-салон с медью', 'Сенсорный климат'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.5m Turning Circle', 'Narrow 1.80m Width'], de: ['10,5m Wendekreis', 'Schlanke 1,80m Breite'], ru: ['Разворот 10,5м', 'Ширина 1,80м'] } },
          safetyProtection: { score: 9.0, badges: { en: ['5★ Euro NCAP (2020)', '92% Adult · 7 Airbags'], de: ['5★ Euro NCAP (2020)', '92% Schutz · 7 Airbags'], ru: ['5★ Euro NCAP (2020)', '92% защита · 7 подуш.'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Generous Rear Kneeroom', '3× ISOFIX Points'], de: ['Viel Kniefreiheit hinten', '3× ISOFIX'], ru: ['Хороший запас сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.2, badges: { en: ['620L / 1,600L Boot', 'Low 630mm Sill'], de: ['620L / 1.600L Kofferraum', '630mm Ladekante'], ru: ['Багажник 620 / 1600л', 'Порог 630 мм'] } },
          payloadTowing: { score: 7.6, badges: { en: ['1,500 kg Towing', '515 kg Payload'], de: ['1.500 kg Zuglast', '515 kg Zuladung'], ru: ['Прицеп 1 500 кг', 'Нагрузка 515 кг'] } },
          accelerationOvertaking: { score: 7.1, badges: { en: ['8.9s 0–100 km/h', '216 km/h Top'], de: ['8,9s 0–100 km/h', '216 km/h Spitze'], ru: ['8,9с до 100 км/ч', 'Макс. 216 км/ч'] } },
          handlingAgility: { score: 8.1, badges: { en: ['Progressive Steering', 'Sharp Turn-In'], de: ['Progressivlenkung', 'Agiles Einlenken'], ru: ['Острый руль', 'Чёткий вход в поворот'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.8m', 'Strong Pedal Bite'], de: ['4× Scheiben · ~34,8m', 'Gute Dosierung'], ru: ['4× диски · ~34,8м', 'Уверенный тормоз'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '48V Coasting'], de: ['5,8–6,6 L/100km', '48V-Segelfunktion'], ru: ['5,8–6,6 л/100 км', 'Накат 48V'] } },
          taxInsuranceNorm: { score: 7.9, badges: { en: ['Euro 6d/6e Petrol', 'Low Road Tax'], de: ['Euro 6d/6e Benziner', 'Niedrige Kfz-Steuer'], ru: ['Euro 6d/6e Бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.8,
            badges: { en: ['No AdBlue / DPF', 'Watch 48V & DQ200'], de: ['Ohne AdBlue / DPF', '48V & DQ200 beachten'], ru: ['Без AdBlue и DPF', 'Контроль 48V и DQ200'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' },
                  action: { en: 'Iridium spark plugs & 48V belt inspection', de: 'Zündkerzen wechseln & 48V-Riemen prüfen', ru: 'Замена свечей и проверка ремня 48V' },
                  cost: '€210–€310'
                },
                {
                  when: { en: '180,000–210,000 km', de: '180.000–210.000 km', ru: '180–210 тыс. км' },
                  action: { en: 'Timing belt kit & tensioner replacement', de: 'Zahnriemensatz mit Spannrollen erneuern', ru: 'Замена комплекта ремня ГРМ и роликов' },
                  cost: '€640–€960'
                }
              ],
              critical: [
                {
                  when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' },
                  action: { en: 'DQ200 dry dual-clutch pack & flywheel (DSG)', de: 'DQ200-Trockenkupplung & ZMS (DSG)', ru: 'Сухое сцепление и маховик DQ200 (DSG)' },
                  cost: '€1,200–€1,700',
                  risk: { en: 'Launch judder or gear selection loss', de: 'Anfahrruckeln oder Gang-Ausfall', ru: 'Рывки при старте или отказ передач' },
                  damage: '€2,200+'
                },
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: { en: 'Plastic thermostat / water-pump housing', de: 'Thermostat- und Wasserpumpen-Gehäuse', ru: 'Корпус термостата и помпы' },
                  cost: '€480–€780',
                  risk: { en: 'Coolant seepage leading to overheat', de: 'Kühlmittelverlust bis zur Überhitzung', ru: 'Утечка антифриза и перегрев' },
                  damage: '€1,800–€3,000'
                }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Popular Sport Wagon', 'Strong Private Demand'], de: ['Beliebter Sportkombi', 'Starke Nachfrage'], ru: ['Популярный универсал', 'Высокий спрос'] } }
        }
      },
      {
        id: '2.0-tdi-150',
        engineRef: 'vag-2.0-tdi-evo-150',
        defaultGearboxId: 'dq381-7dsg-fwd',
        gearboxes: [{ id: 'dq381-7dsg-fwd', isDefault: true }],
        buyerFitGroup: 'tdi-evo',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '2.0 TDI • 150 HP',
        engineSubLabel: {
          en: '2.0L EA288 evo Turbo-Diesel (11/2022–Present) • 7-DSG • FWD',
          de: '2.0L EA288 evo Turbodiesel (11/2022–Heute) • 7-DSG • FWD',
          ru: '2.0L EA288 evo Турбодизель (11/2022–н.в.) • 7-DSG • FWD'
        },
        originalMsrp: { en: '€42,900 New', de: '42.900 € Neu', ru: '€42 900 новый' },
        estUsedPrice: '€27,800',
        perkLabel: { en: '360 Nm Tourer • 900+ km Range • Tough Wet 7-DSG', de: '360 Nm Gleiter • 900+ km Reichweite • Robustes Nass-DSG', ru: '360 Н·м для трассы • Запас 900+ км • Мокрый DSG' },
        remarkablePositives: {
          en: [
            'Tough wet-clutch DQ381 7-DSG gearbox',
            '360 Nm diesel torque and 216 km/h top',
            'Full 620 L boot and 1,600 kg towing',
            '5-star safety and composed motorway cruising',
            '5.0–5.8 L/100km and ~925 km tank range',
            'Strong fleet and private diesel resale'
          ],
          de: [
            'Robustes Nasskupplungs-DSG DQ381 statt Trocken-DSG',
            'Kräftige 360 Nm Drehmoment und 216 km/h Spitze',
            'Volle 620 L Kofferraum und 1.600 kg Zuglast',
            '5 Sterne Sicherheit und ruhiger Autobahn-Lauf',
            '5,0–5,8 L/100km und rund 925 km Reichweite',
            'Starke Nachfrage bei Vielfahrern und Privatkäufern'
          ],
          ru: [
            'Выносливый мокрый робот DSG DQ381',
            'Момент 360 Н·м и макс. 216 км/ч',
            'Полные 620 л багажника и прицеп 1 600 кг',
            '5 звёзд безопасности и спокойный ход по трассе',
            '5,0–5,8 л/100 км и запас хода ~925 км',
            'Высокий спрос у трассовых покупателей'
          ]
        },
        notableNegatives: {
          en: [
            'Twin-dosing AdBlue sensors and DPF dislike cities',
            'Torsion-beam rear and 8.9s 0–100 pace',
            'Sloping rear glass limits boxy load height',
            'Firm -15 mm ride and touch climate controls',
            'Higher diesel tax and 60k DSG oil',
            '€42,900 MSRP and costly SCR repairs'
          ],
          de: [
            'AdBlue-Sensorik und DPF mögen keine Kurzstrecken',
            'Verbundlenker-Hinterachse und 8,9 s auf 100',
            'Schräge Heckscheibe begrenzt kantige Ladehöhe',
            'Straffes -15-mm-Sportfahrwerk und Touch-Klima',
            'Höhere Steuer & Versicherung plus 60-Tkm-DSG-Öl',
            '42.900 € Neupreis und teure SCR-Reparaturen'
          ],
          ru: [
            'Датчики AdBlue и DPF не любят короткие поездки',
            'Задняя балка и разгон 8,9 с до 100',
            'Покатое заднее стекло ограничивает высоту груза',
            'Жёсткая подвеска -15 мм и сенсорный климат',
            'Выше дизельный налог и ТО DSG каждые 60 тыс.',
            'Высокая цена и дорогой ремонт системы SCR'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0 TDI evo (150 HP)', de: '2.0 TDI evo (150 PS)', ru: '2.0 TDI evo (150 л.с.)' },
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '1,600 kg',
          sprint0100: '8.9 s',
          topSpeed: '216 km/h',
          realWorldFuel: '5.0–5.8 L/100km',
          tankRange: '50 L (~925 km)',
          euroNorm: 'Euro 6d / 6e (Twin-Dosing)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Wet-Clutch DQ381 DSG', 'Smooth & Durable'], de: ['Nass-DSG DQ381', 'Standfest & Sanft'], ru: ['Мокрый DQ381 DSG', 'Плавный и крепкий'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Galvanized MQB Evo', 'Check Alloy Kerbing'], de: ['Verzinkter MQB Evo', 'Felgen prüfen'], ru: ['Оцинкованный MQB Evo', 'Диски колёс'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['2024+ MIB4 Faster', 'AdBlue SCR Sensors'], de: ['2024+ MIB4 stabiler', 'AdBlue-SCR-Sensorik'], ru: ['MIB4 2024+ быстрее', 'Датчики AdBlue'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['Firm -15 mm Sport Ride', 'Quiet Autobahn Cruise'], de: ['Straffes -15-mm-Fahrwerk', 'Ruhiger Gleiter'], ru: ['Упругое шасси -15 мм', 'Тихий на трассе'] } },
          interiorQualityFeatures: { score: 8.3, badges: { en: ['Copper Sport Cabin', 'Touch Climate UI'], de: ['Kupfer-Sportcockpit', 'Touch-Klima'], ru: ['Спорт-салон с медью', 'Сенсорный климат'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.5m Turning Circle', 'Narrow 1.80m Width'], de: ['10,5m Wendekreis', 'Schlanke 1,80m Breite'], ru: ['Разворот 10,5м', 'Ширина 1,80м'] } },
          safetyProtection: { score: 9.0, badges: { en: ['5★ Euro NCAP (2020)', '92% Adult · 7 Airbags'], de: ['5★ Euro NCAP (2020)', '92% Schutz · 7 Airbags'], ru: ['5★ Euro NCAP (2020)', '92% защита · 7 подуш.'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Generous Rear Kneeroom', '3× ISOFIX Points'], de: ['Viel Kniefreiheit hinten', '3× ISOFIX'], ru: ['Хороший запас в коленях', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.2, badges: { en: ['620L / 1,600L Boot', 'Low 630mm Sill'], de: ['620L / 1.600L Kofferraum', '630mm Ladekante'], ru: ['Багажник 620 / 1600л', 'Порог 630 мм'] } },
          payloadTowing: { score: 7.8, badges: { en: ['1,600 kg Towing', '515 kg Payload'], de: ['1.600 kg Zuglast', '515 kg Zuladung'], ru: ['Прицеп 1 600 кг', 'Нагрузка 515 кг'] } },
          accelerationOvertaking: { score: 7.1, badges: { en: ['8.9s 0–100 km/h', '216 km/h Top'], de: ['8,9s 0–100 km/h', '216 km/h Spitze'], ru: ['8,9с до 100 км/ч', 'Макс. 216 км/ч'] } },
          handlingAgility: { score: 7.9, badges: { en: ['Progressive Steering', 'Sharp Turn-In'], de: ['Progressivlenkung', 'Agiles Einlenken'], ru: ['Острый руль', 'Чёткий вход в поворот'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.8m', 'Strong Pedal Bite'], de: ['4× Scheiben · ~34,8m', 'Gute Dosierung'], ru: ['4× диски · ~34,8м', 'Уверенный тормоз'] } },
          efficiencyFuel: { score: 8.2, badges: { en: ['5.0–5.8 L/100km', '925 km Tank Range'], de: ['5,0–5,8 L/100km', '925 km Reichweite'], ru: ['5,0–5,8 л/100 км', 'Запас 925 км'] } },
          taxInsuranceNorm: { score: 6.9, badges: { en: ['Euro 6d/6e Twin-Dosing', 'Moderate Diesel Tax'], de: ['Euro 6d/6e Twin-Dosing', 'Mittlere Dieselsteuer'], ru: ['Euro 6d/6e Twin-Dosing', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['210k km Belt Interval', 'DSG & AdBlue Upkeep'], de: ['210 Tkm Zahnriemen', 'DSG- & AdBlue-Pflege'], ru: ['Ремень 210 тыс. км', 'Уход за DSG и AdBlue'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' },
                  action: { en: 'Wet DQ381 DSG oil & filter change', de: 'DQ381 Nass-DSG-Öl & Filter wechseln', ru: 'Замена масла и фильтра DSG DQ381' },
                  cost: '€320–€450'
                },
                {
                  when: { en: '210,000 km', de: '210.000 km', ru: '210 000 км' },
                  action: { en: 'Timing belt kit, tensioners & water pump replacement', de: 'Zahnriemensatz mit Spannrollen & Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ, роликов и помпы' },
                  cost: '€720–€1,050'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: { en: 'Twin-Dosing AdBlue injector / NOx sensor replacement', de: 'Twin-Dosing-AdBlue-Dosierventil / NOx-Sensor erneuern', ru: 'Замена форсунки AdBlue или датчика NOx' },
                  cost: '€480–€850',
                  risk: { en: 'AdBlue countdown preventing engine restart', de: 'AdBlue-Restreichweiten-Sperre verhindert Motorstart', ru: 'Блокировка запуска двигателя системой AdBlue' },
                  damage: '€1,500+'
                },
                {
                  when: { en: '110,000–155,000 km', de: '110.000–155.000 km', ru: '110–155 тыс. км' },
                  action: { en: 'Switchable coolant pump & thermostat housing', de: 'Schaltbare Wasserpumpe & Thermostatgehäuse', ru: 'Управляемая помпа и корпус термостата' },
                  cost: '€450–€740',
                  risk: { en: 'Stuck sleeve causing rapid motorway overheating', de: 'Klemmende Regelhülse führt zu Überhitzung', ru: 'Заклинивание шторки и перегрев на трассе' },
                  damage: '€1,800–€3,200'
                }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Strong Fleet Demand', 'High Diesel Resale'], de: ['Gefragter Reisekombi', 'Sehr wertstabil'], ru: ['Высокий спрос', 'Отличная ликвидность'] } }
        }
      },
      {
        id: '1.5-e-hybrid-204',
        engineRef: 'vag-1.5-tsi-phev-204',
        defaultGearboxId: 'dq400e-6dsg',
        gearboxes: [{ id: 'dq400e-6dsg', isDefault: true }],
        buyerFitGroup: 'phev-ehybrid',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'hybrid',
        hp: 204,
        drivetrain: 'FWD',
        engineBadge: '1.5 e-Hybrid • 204 HP PHEV',
        engineSubLabel: {
          en: '1.5L TSI evo2 + E-Motor PHEV (05/2024–Present) • 6-DSG • FWD',
          de: '1.5L TSI evo2 + E-Motor PHEV (05/2024–Heute) • 6-DSG • FWD',
          ru: '1.5L TSI evo2 + эл. мотор PHEV (05/2024–н.в.) • 6-DSG • FWD'
        },
        originalMsrp: { en: '€46,900 New', de: '46.900 € Neu', ru: '€46 900 новый' },
        estUsedPrice: '€35,800',
        perkLabel: { en: '95–110 km EV Range • 50 kW DC Fast Charge • Multi-Link Rear', de: '95–110 km E-Reichweite • 50-kW-DC-Laden • Mehrlenker-HA', ru: '95–110 км на токе • Быстрая зарядка 50 кВт • Многорычажка' },
        remarkablePositives: {
          en: [
            'Wet DQ400e 6-DSG and 2024+ MIB4 screen',
            '204 HP hybrid hits 100 in 7.9s',
            'Multi-link rear and 1,700 kg PHEV towing',
            'Silent EV commuting and lit 2024+ sliders',
            '95–110 km EV range, 50 kW DC charge',
            '1.6–3.4 L/100km charged and PHEV tax breaks'
          ],
          de: [
            'Nasses DQ400e-6-DSG und stabileres MIB4 ab 2024',
            '204 PS Hybrid sprintet in 7,9 s auf 100',
            'Mehrlenker-Hinterachse und 1.700 kg Anhängelast',
            'Flüsterleises E-Pendeln und beleuchtete Slider 2024+',
            '95–110 km E-Reichweite und 50-kW-DC-Schnellladen',
            '1,6–3,4 L/100km geladen plus PHEV-Steuervorteil'
          ],
          ru: [
            'Мокрый DQ400e 6-DSG и стабильная MIB4 2024+',
            'Гибрид 204 л.с. разгоняется за 7,9 с',
            'Задняя многорычажка и прицеп 1 700 кг',
            'Бесшумный ход на токе и подсветка климата',
            '95–110 км на токе и быстрая зарядка 50 кВт',
            '1,6–3,4 л/100 км с зарядкой и льготы PHEV'
          ]
        },
        notableNegatives: {
          en: [
            'Complex HV cooling valves and charger modules',
            'Extra 240 kg battery blunts turn-in agility',
            'Boot shrinks from 620 L to 470 L',
            'Regen braking corrodes rear discs early',
            '€46,900 MSRP and 60k km DSG service',
            'Fuel use climbs sharply if never plugged'
          ],
          de: [
            'Komplexe HV-Kühlventile und Lademodule außerhalb Garantie',
            'Rund 240 kg Akku-Mehrgewicht dämpfen die Agilität',
            'Kofferraum schrumpft von 620 auf 470 Liter',
            'Rekuperation lässt hintere Bremsscheiben früh rosten',
            '46.900 € Neupreis und 60-Tkm-DSG-Ölwechsel',
            'Ohne Nachladen steigt der Benzinverbrauch deutlich'
          ],
          ru: [
            'Сложные клапаны HV и модуль зарядки 50 кВт',
            'Лишние 240 кг батареи притупляют остроту руля',
            'Багажник уменьшен с 620 до 470 литров',
            'Рекуперация приводит к коррозии задних дисков',
            'Цена €46 900 и масло DSG каждые 60 тыс.',
            'Без регулярной зарядки расход заметно растёт'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5 e-Hybrid PHEV (204 HP)', de: '1.5 e-Hybrid Plug-in-Hybrid (204 PS)', ru: '1.5 e-Hybrid PHEV (204 л.с.)' },
          gearbox: '@dsg6Wet',
          clutchDmf: '@dualClutchWet',
          suspensionWear: '@suspMultiLink',
          bootVolume: '470 L / 1,450 L',
          towingBraked: '1,700 kg',
          sprint0100: '7.9 s',
          topSpeed: '220 km/h',
          realWorldFuel: '1.6–3.4 L/100km (Chg)',
          tankRange: '40 L + 25.8 kWh (~95–110 km EV)',
          euroNorm: 'Euro 6e (PHEV)',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Wet 6-DSG Hybrid Unit', 'Service Oil 60k km'], de: ['Nasses Hybrid-6-DSG', 'Ölwechsel 60 Tkm'], ru: ['Мокрый 6-DSG гибрид', 'ТО масла 60 тыс. км'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Galvanized MQB Evo', 'Multi-Link Rear Axle'], de: ['Verzinkter MQB Evo', 'Mehrlenker-HA'], ru: ['Оцинкованный MQB Evo', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['2024+ MIB4 12.9"', 'HV + 50 kW DC Bus'], de: ['2024+ MIB4 12,9"', 'HV- & 50-kW-Technik'], ru: ['MIB4 12,9" с 2024', 'Сложная HV-сеть'] } },
          rideNoiseComfort: { score: 8.5, badges: { en: ['Silent EV Commuting', 'Multi-Link Rear'], de: ['Flüsterleise im E-Modus', 'Mehrlenkerachse'], ru: ['Бесшумный режим EV', 'Многорычажка сзади'] } },
          interiorQualityFeatures: { score: 8.5, badges: { en: ['2024+ Lit Sliders', 'Copper Bucket Seats'], de: ['2024+ Beleuchtete Slider', 'Kupfer-Sportsitze'], ru: ['Подсветка климата 2024+', 'Ковши Cupra'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.5m Turning Circle', 'Narrow 1.80m Width'], de: ['10,5m Wendekreis', 'Schlanke 1,80m Breite'], ru: ['Разворот 10,5м', 'Ширина 1,80м'] } },
          safetyProtection: { score: 9.1, badges: { en: ['5★ Euro NCAP (2020)', '2024+ Matrix LED Opt.'], de: ['5★ Euro NCAP (2020)', '2024+ Matrix-LED opt.'], ru: ['5★ Euro NCAP (2020)', 'Матричные фары 2024+'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Generous Rear Kneeroom', '3× ISOFIX Points'], de: ['Viel Kniefreiheit hinten', '3× ISOFIX'], ru: ['Хороший запас в коленях', '3× ISOFIX'] } },
          interiorBootSpace: { score: 7.7, badges: { en: ['470L / 1,450L Boot', 'Battery Raised Floor'], de: ['470L / 1.450L Kofferraum', 'Erhöhter Ladeboden'], ru: ['Багажник 470 / 1450л', 'Без подполья'] } },
          payloadTowing: { score: 8.0, badges: { en: ['1,700 kg PHEV Towing', '515 kg Payload'], de: ['1.700 kg PHEV-Zuglast', '515 kg Zuladung'], ru: ['Прицеп 1 700 кг', 'Нагрузка 515 кг'] } },
          accelerationOvertaking: { score: 7.7, badges: { en: ['7.9s 0–100 km/h', '220 km/h Top'], de: ['7,9s 0–100 km/h', '220 km/h Spitze'], ru: ['7,9с до 100 км/ч', 'Макс. 220 км/ч'] } },
          handlingAgility: { score: 7.6, badges: { en: ['Multi-Link Composure', '+240 kg Battery Mass'], de: ['Mehrlenker-Stabilität', '+240 kg Akkugewicht'], ru: ['Стабильность сзади', '+240 кг батареи'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['Regen + 4× Discs', '~34.8m Stopping'], de: ['Rekup. + 4× Scheiben', '~34,8m Bremsweg'], ru: ['Рекуп. + 4× диски', 'Торможение ~34,8м'] } },
          efficiencyFuel: { score: 9.6, badges: { en: ['1.6–3.4 L/100km (Chg)', '95–110 km EV Range'], de: ['1,6–3,4 L/100km (gel.)', '95–110 km E-Reichweite'], ru: ['1,6–3,4 л/100 км (зар.)', '95–110 км на токе'] } },
          taxInsuranceNorm: { score: 9.1, badges: { en: ['PHEV Tax Breaks', 'Euro 6e Low CO2'], de: ['PHEV-Steuervorteil', 'Niedrige Kfz-Steuer'], ru: ['Льготы PHEV', 'Минимальный налог'] } },
          maintenanceRepairCosts: {
            score: 7.5,
            badges: { en: ['60k km DSG Oil', 'HV Thermal Complexity'], de: ['60 Tkm DSG-Öl', 'Komplexe HV-Technik'], ru: ['Масло DSG 60 тыс.', 'Сложный контур HV'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' },
                  action: { en: 'DQ400e hybrid wet-DSG fluid & filter service', de: 'DQ400e Hybrid-DSG-Öl & Filter wechseln', ru: 'Замена масла и фильтра в гибридной DSG DQ400e' },
                  cost: '€340–€480'
                },
                {
                  when: { en: '180,000–210,000 km', de: '180.000–210.000 km', ru: '180–210 тыс. км' },
                  action: { en: 'Timing belt kit & HV/engine coolant flush', de: 'Zahnriemensatz & HV-/Motorkühlmittel prüfen', ru: 'Замена ремня ГРМ и проверка охлаждения HV' },
                  cost: '€740–€1,080'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: { en: 'HV battery coolant valve / 50 kW DC charger module', de: 'HV-Batterie-Kühlventil / 50-kW-DC-Lademodul', ru: 'Клапан охлаждения HV / модуль зарядки 50 кВт' },
                  cost: '€700–€1,600',
                  risk: { en: 'HV isolation fault disabling EV drive or fast charge', de: 'HV-Isolationsfehler blockiert E-Betrieb', ru: 'Ошибка изоляции отключает электротягу' },
                  damage: '€2,800+'
                },
                {
                  when: { en: '60,000–110,000 km', de: '60.000–110.000 km', ru: '60–110 тыс. км' },
                  action: { en: 'Rear brake discs corroded from regen braking', de: 'Hintere Bremsscheiben durch Rekuperation verrostet', ru: 'Коррозия задних дисков из-за рекуперации' },
                  cost: '€320–€480',
                  risk: { en: 'Failed safety inspection', de: 'HU-Durchfall wegen Tragbild', ru: 'Провал техосмотра по тормозам' },
                  damage: '€600+'
                }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['High 100 km EV Demand', 'Strong Fleet Appeal'], de: ['Hohe Nachfrage (100 km EV)', 'Starker Flotten-Hit'], ru: ['Спрос на 100 км EV', 'Ликвидный гибрид'] } }
        }
      },
      {
        id: '1.4-e-hybrid-204',
        engineRef: 'vag-1.4-tsi-phev-204',
        defaultGearboxId: 'dq400e-6dsg',
        gearboxes: [{ id: 'dq400e-6dsg', isDefault: true }],
        buyerFitGroup: 'phev-ehybrid',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'hybrid',
        hp: 204,
        drivetrain: 'FWD',
        engineBadge: '1.4 e-Hybrid • 204 HP PHEV',
        engineSubLabel: {
          en: '1.4L TSI + E-Motor Pre-FL PHEV (03/2021–04/2024) • 6-DSG • FWD',
          de: '1.4L TSI + E-Motor Vor-FL PHEV (03/2021–04/2024) • 6-DSG • FWD',
          ru: '1.4L TSI + эл. мотор Дорест PHEV (03/2021–04/2024) • 6-DSG • FWD'
        },
        originalMsrp: { en: '€43,400 New', de: '43.400 € Neu', ru: '€43 400 новый' },
        estUsedPrice: '€23,900',
        perkLabel: { en: 'Affordable Used PHEV • 45–55 km EV • Multi-Link Rear', de: 'Günstiger Gebraucht-PHEV • 45–55 km EV • Mehrlenker-HA', ru: 'Доступный гибрид • 45–55 км на токе • Многорычажка' },
        remarkablePositives: {
          en: [
            'Tough wet DQ400e 6-DSG and multi-link rear',
            '204 HP / 350 Nm hits 100 in 7.7s',
            '1,500 kg towing and 3× ISOFIX mounts',
            'Whisper-quiet 45–55 km daily EV commutes',
            'Attractive €23,900 used PHEV entry price',
            '2.5–4.5 L/100km charged with low PHEV tax'
          ],
          de: [
            'Robustes Nass-6-DSG DQ400e und Mehrlenker-Hinterachse',
            '204 PS / 350 Nm sprinten in 7,7 s',
            '1.500 kg Anhängelast und 3× ISOFIX im Fond',
            '45–55 km flüsterleise elektrisch zur Arbeit pendeln',
            'Attraktiver Gebrauchtpreis ab 23.900 € für 204 PS',
            '2,5–4,5 L/100km geladen plus niedrige PHEV-Steuer'
          ],
          ru: [
            'Надёжный мокрый DQ400e и задняя многорычажка',
            '204 л.с. и 350 Н·м, разгон 7,7 с',
            'Прицеп 1 500 кг и 3 крепления ISOFIX',
            'Тихие поездки 45–55 км на электротяге',
            'Выгодная цена €23 900 на вторичке за 204 л.с.',
            '2,5–4,5 л/100 км с зарядкой и низкий налог'
          ]
        },
        notableNegatives: {
          en: [
            'Pre-facelift MIB3 freezes on 2021–2022 cars',
            'Extra battery weight softens cornering sharpness',
            'Boot shrinks to 470 L, no spare well',
            'Unlit pre-facelift climate touch sliders at night',
            'No DC fast charge, 3.6 kW AC takes 3.5h',
            'Smaller 12.8 kWh pack and 60k DSG oil'
          ],
          de: [
            'Vor-Facelift-MIB3-Aussetzer bei 2021–2022er Modellen',
            'Akku-Mehrgewicht nimmt etwas Schärfe in Kurven',
            'Kofferraum auf 470 L verkleinert ohne Unterbodenfach',
            'Unbeleuchtete Klima-Touchslider bei Nacht im Vor-Facelift',
            'Kein DC-Schnellladen, 3,6 kW AC dauert 3,5 Std.',
            'Kleinerer 12,8-kWh-Akku plus 60-Tkm-DSG-Ölwechsel'
          ],
          ru: [
            'Подвисания ранней MIB3 на авто 2021–2022 гг.',
            'Лишний вес батареи снижает азарт в поворотах',
            'Багажник урезан до 470 л без подполья',
            'Неподсвеченные ползунки климата ночью в доресте',
            'Нет быстрой зарядки, 3,6 кВт AC за 3,5 часа',
            'Батарея 12,8 кВт·ч и ТО DSG каждые 60 тыс.'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4 e-Hybrid PHEV (204 HP)', de: '1.4 e-Hybrid Plug-in-Hybrid (204 PS)', ru: '1.4 e-Hybrid PHEV (204 л.с.)' },
          gearbox: '@dsg6Wet',
          clutchDmf: '@dualClutchWet',
          suspensionWear: '@suspMultiLink',
          bootVolume: '470 L / 1,450 L',
          towingBraked: '1,500 kg',
          sprint0100: '7.7 s',
          topSpeed: '220 km/h',
          realWorldFuel: '2.5–4.5 L/100km (Chg)',
          tankRange: '40 L + 12.8 kWh (~45–55 km EV)',
          euroNorm: 'Euro 6d (PHEV)',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          transmissionDriveline: { score: 8.0, badges: { en: ['Wet 6-DSG Hybrid Unit', 'Service Oil 60k km'], de: ['Nasses Hybrid-6-DSG', 'Ölwechsel 60 Tkm'], ru: ['Мокрый 6-DSG гибрид', 'ТО масла 60 тыс. км'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Galvanized MQB Evo', 'Multi-Link Rear Axle'], de: ['Verzinkter MQB Evo', 'Mehrlenker-HA'], ru: ['Оцинкованный MQB Evo', 'Многорычажка'] } },
          electronicsReliability: { score: 7.0, badges: { en: ['HV Cooling Valves', 'Update Pre-FL MIB3'], de: ['HV-Kühlventile prüfen', 'Vor-FL MIB3 updaten'], ru: ['Клапаны HV-батареи', 'Прошивка MIB3'] } },
          rideNoiseComfort: { score: 8.3, badges: { en: ['Silent EV Cruising', 'Multi-Link Rear'], de: ['Flüsterleise im E-Modus', 'Mehrlenkerachse'], ru: ['Бесшумный режим EV', 'Многорычажка сзади'] } },
          interiorQualityFeatures: { score: 8.2, badges: { en: ['Copper Sport Cabin', 'Touch Climate UI'], de: ['Kupfer-Sportcockpit', 'Touch-Klima'], ru: ['Спорт-салон с медью', 'Сенсорный климат'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.5m Turning Circle', 'Narrow 1.80m Width'], de: ['10,5m Wendekreis', 'Schlanke 1,80m Breite'], ru: ['Разворот 10,5м', 'Ширина 1,80м'] } },
          safetyProtection: { score: 9.0, badges: { en: ['5★ Euro NCAP (2020)', '92% Adult · 7 Airbags'], de: ['5★ Euro NCAP (2020)', '92% Schutz · 7 Airbags'], ru: ['5★ Euro NCAP (2020)', '92% защита · 7 подуш.'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Generous Rear Kneeroom', '3× ISOFIX Points'], de: ['Viel Kniefreiheit hinten', '3× ISOFIX'], ru: ['Хороший запас в коленях', '3× ISOFIX'] } },
          interiorBootSpace: { score: 7.7, badges: { en: ['470L / 1,450L Boot', 'Battery Raised Floor'], de: ['470L / 1.450L Kofferraum', 'Erhöhter Ladeboden'], ru: ['Багажник 470 / 1450л', 'Без подполья'] } },
          payloadTowing: { score: 7.6, badges: { en: ['1,500 kg Towing', '480 kg Payload'], de: ['1.500 kg Zuglast', '480 kg Zuladung'], ru: ['Прицеп 1 500 кг', 'Нагрузка 480 кг'] } },
          accelerationOvertaking: { score: 7.9, badges: { en: ['7.7s 0–100 km/h', '220 km/h Top'], de: ['7,7s 0–100 km/h', '220 km/h Spitze'], ru: ['7,7с до 100 км/ч', 'Макс. 220 км/ч'] } },
          handlingAgility: { score: 7.5, badges: { en: ['Multi-Link Composure', '+200 kg Battery Mass'], de: ['Mehrlenker-Stabilität', '+200 kg Akkugewicht'], ru: ['Стабильность сзади', '+200 кг батареи'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['Regen + 4× Discs', 'Watch Rear Rust'], de: ['Rekup. + 4× Scheiben', 'Rost hinten prüfen'], ru: ['Рекуп. + 4× диски', 'Риск ржавчины'] } },
          efficiencyFuel: { score: 9.6, badges: { en: ['2.5–4.5 L/100km (Chg)', '45–55 km EV Range'], de: ['2,5–4,5 L/100km (gel.)', '45–55 km E-Reichweite'], ru: ['2,5–4,5 л/100 км (зар.)', '45–55 км на токе'] } },
          taxInsuranceNorm: { score: 9.0, badges: { en: ['PHEV Tax Breaks', 'Euro 6d Low CO2'], de: ['PHEV-Steuervorteil', 'Sehr niedrige Steuer'], ru: ['Льготы PHEV', 'Минимальный налог'] } },
          maintenanceRepairCosts: {
            score: 6.9,
            badges: { en: ['60k km DSG Oil', 'Complex HV Cooling'], de: ['60 Tkm DSG-Öl', 'Komplexe HV-Kühlung'], ru: ['Масло DSG 60 тыс.', 'Сложный контур HV'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' },
                  action: { en: 'DQ400e hybrid wet-DSG fluid & filter service', de: 'DQ400e Hybrid-DSG-Öl & Filter wechseln', ru: 'Замена масла и фильтра в гибридной DSG DQ400e' },
                  cost: '€340–€480'
                },
                {
                  when: { en: '180,000–210,000 km', de: '180.000–210.000 km', ru: '180–210 тыс. км' },
                  action: { en: 'Timing belt kit & HV/engine coolant flush', de: 'Zahnriemensatz & HV-/Motorkühlmittel prüfen', ru: 'Замена ремня ГРМ и проверка охлаждения HV' },
                  cost: '€720–€1,050'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–140,000 km', de: '80.000–140.000 km', ru: '80–140 тыс. км' },
                  action: { en: 'High-voltage battery coolant valve / onboard charger', de: 'HV-Batterie-Kühlventil / Onboard-Lader', ru: 'Клапан охлаждения HV или бортовое ЗУ' },
                  cost: '€650–€1,450',
                  risk: { en: 'HV isolation fault disabling EV drive', de: 'HV-Isolationsfehler blockiert E-Betrieb', ru: 'Ошибка изоляции отключает электротягу' },
                  damage: '€2,400+'
                },
                {
                  when: { en: '60,000–110,000 km', de: '60.000–110.000 km', ru: '60–110 тыс. км' },
                  action: { en: 'Rear brake discs corroded from regen braking', de: 'Hintere Bremsscheiben durch Rekuperation verrostet', ru: 'Коррозия задних дисков из-за рекуперации' },
                  cost: '€320–€480',
                  risk: { en: 'Failed safety inspection', de: 'HU-Durchfall wegen Tragbild', ru: 'Провал техосмотра по тормозам' },
                  damage: '€600+'
                }
              ]
            }
          },
          depreciationResale: { score: 9.1, badges: { en: ['Value Used PHEV', 'Wallbox-Buyer Niche'], de: ['Preiswerter PHEV', 'Für Wallbox-Nutzer'], ru: ['Доступный PHEV', 'Для тех, кто с розеткой'] } }
        }
      },
      {
        id: '2.0-tsi-190',
        engineRef: 'vag-2.0-tsi-evo4-190',
        defaultGearboxId: 'dq381-7dsg-fwd',
        gearboxes: [{ id: 'dq381-7dsg-fwd', isDefault: true }],
        buyerFitGroup: 'tsi-20-fwd',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 190,
        drivetrain: 'FWD',
        engineBadge: '2.0 TSI • 190 HP',
        engineSubLabel: {
          en: '2.0L EA888 evo4 Turbo (10/2022–04/2024) • 7-DSG • FWD',
          de: '2.0L EA888 evo4 Turbo (10/2022–04/2024) • 7-DSG • FWD',
          ru: '2.0L EA888 evo4 Турбо (10/2022–04/2024) • 7-DSG • FWD'
        },
        originalMsrp: { en: '€42,600 New', de: '42.600 € Neu', ru: '€42 600 новый' },
        estUsedPrice: '€27,400',
        perkLabel: { en: '7.5 s Sprint • Wet 7-DSG • Multi-Link Rear • 620 L Boot', de: '7,5 s Sprint • Nass-7-DSG • Mehrlenker-HA • 620 L', ru: '7,5 с до 100 • Мокрый 7-DSG • Многорычажка • 620 л' },
        remarkablePositives: {
          en: [
            'Tough wet DQ381 7-DSG, no 48V/HV complexity',
            '7.5s 0–100 and 229 km/h with 320 Nm',
            'Full 620 L boot and 1,600 kg towing',
            'Multi-link rear suspension improves ride comfort',
            'Strong 190 HP punch without VZ insurance',
            'High private demand keeps resale strong'
          ],
          de: [
            'Robustes Nass-DSG DQ381 ohne 48V-/HV-Technik',
            '7,5 s auf 100 und 229 km/h mit 320 Nm',
            'Volle 620 L Kofferraum und 1.600 kg Zuglast',
            'Serienmäßige Mehrlenker-Hinterachse steigert den Komfort',
            'Starker 190-PS-Antritt ohne teure VZ-Tarife',
            'Hohe Privatnachfrage hält den Wiederverkauf stabil'
          ],
          ru: [
            'Крепкий мокрый DSG DQ381 без систем 48V/HV',
            '7,5 с до 100 и 229 км/ч при 320 Н·м',
            'Полные 620 л багажника и прицеп 1 600 кг',
            'Многорычажная задняя подвеска повышает комфорт',
            'Бодрая динамика 190 л.с. без тарифов VZ',
            'Высокий спрос на 2.0 TSI держит цену'
          ]
        },
        notableNegatives: {
          en: [
            'EA888 plastic water-pump housing seepage risk',
            'PCV oil separator and intake carbon past 130k',
            'FWD traction struggles in wet hard launches',
            'Pre-facelift touch climate sliders lack night light',
            '6.9–7.9 L/100km petrol burn on ~50 L tank',
            'Higher 2.0L tax and 60–80k DSG fluid'
          ],
          de: [
            'EA888-Kunststoff-Wasserpumpe neigt zum Leck',
            'Kurbelgehäuseentlüftung und Einlass-Verkokung ab 130 Tkm',
            'Frontantrieb verliert bei Nässe etwas Traktion',
            'Vor-Facelift-Touchslider für Klima bleiben nachts dunkel',
            '6,9–7,9 L/100km Verbrauch bei 50-Liter-Tank',
            'Höhere 2.0L-Steuer & Versicherung plus DSG-Ölwechsel'
          ],
          ru: [
            'Риск течи пластиковой помпы и термостата EA888',
            'Маслоотделитель ВКГ и нагар после 130 тыс. км',
            'Передний привод буксует на мокром старте',
            'Дорестовые ползунки климата не светятся ночью',
            'Расход 6,9–7,9 л/100 км при баке 50 л',
            'Выше налог за 2.0 л и ТО DSG раз в 60–80 тыс.'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0 TSI evo4 (190 HP)', de: '2.0 TSI evo4 (190 PS)', ru: '2.0 TSI evo4 (190 л.с.)' },
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          suspensionWear: '@suspMultiLink',
          towingBraked: '1,600 kg',
          sprint0100: '7.5 s',
          topSpeed: '229 km/h',
          realWorldFuel: '6.9–7.9 L/100km',
          tankRange: '50 L (~675 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Wet-Clutch DQ381 DSG', 'Smooth & Durable'], de: ['Nass-DSG DQ381', 'Standfest & Sanft'], ru: ['Мокрый DQ381 DSG', 'Плавный и крепкий'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Galvanized MQB Evo', 'Multi-Link Rear Axle'], de: ['Verzinkter MQB Evo', 'Mehrlenker-HA'], ru: ['Оцинкованный MQB Evo', 'Многорычажка'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Updated MIB3 Software', 'No 48V/HV Complexity'], de: ['Neuere MIB3-Software', 'Ohne 48V-/HV-Technik'], ru: ['Обновлённая MIB3', 'Без 48V и HV'] } },
          rideNoiseComfort: { score: 8.2, badges: { en: ['Multi-Link Rear Ride', 'Quiet Petrol Cruiser'], de: ['Mehrlenker-Komfort', 'Ruhiger Benziner'], ru: ['Комфорт многорычажки', 'Тихий бензин'] } },
          interiorQualityFeatures: { score: 8.3, badges: { en: ['Copper Sport Cabin', 'Touch Climate UI'], de: ['Kupfer-Sportcockpit', 'Touch-Klima'], ru: ['Спорт-салон с медью', 'Сенсорный климат'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.5m Turning Circle', 'Narrow 1.80m Width'], de: ['10,5m Wendekreis', 'Schlanke 1,80m Breite'], ru: ['Разворот 10,5м', 'Ширина 1,80м'] } },
          safetyProtection: { score: 9.0, badges: { en: ['5★ Euro NCAP (2020)', '92% Adult · 7 Airbags'], de: ['5★ Euro NCAP (2020)', '92% Schutz · 7 Airbags'], ru: ['5★ Euro NCAP (2020)', '92% защита · 7 подуш.'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Generous Rear Kneeroom', '3× ISOFIX Points'], de: ['Viel Kniefreiheit hinten', '3× ISOFIX'], ru: ['Хороший запас в коленях', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.2, badges: { en: ['620L / 1,600L Boot', 'Low 630mm Sill'], de: ['620L / 1.600L Kofferraum', '630mm Ladekante'], ru: ['Багажник 620 / 1600л', 'Порог 630 мм'] } },
          payloadTowing: { score: 7.8, badges: { en: ['1,600 kg Towing', '515 kg Payload'], de: ['1.600 kg Zuglast', '515 kg Zuladung'], ru: ['Прицеп 1 600 кг', 'Нагрузка 515 кг'] } },
          accelerationOvertaking: { score: 8.1, badges: { en: ['7.5s 0–100 km/h', '229 km/h Top'], de: ['7,5s 0–100 km/h', '229 km/h Spitze'], ru: ['7,5с до 100 км/ч', 'Макс. 229 км/ч'] } },
          handlingAgility: { score: 8.2, badges: { en: ['Multi-Link + Prog. Steer', 'Agile Balance'], de: ['Mehrlenker + Prog.-Lenk.', 'Agiles Handling'], ru: ['Многорычажка + руль', 'Азартный баланс'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.6m', 'Strong Pedal Bite'], de: ['4× Scheiben · ~34,6m', 'Gute Dosierung'], ru: ['4× диски · ~34,6м', 'Уверенный тормоз'] } },
          efficiencyFuel: { score: 6.2, badges: { en: ['6.9–7.9 L/100km', '675 km Tank Range'], de: ['6,9–7,9 L/100km', '675 km Reichweite'], ru: ['6,9–7,9 л/100 км', 'Запас 675 км'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 6d Petrol', '2.0L Tax & Insurance'], de: ['Euro 6d Benziner', '2.0L-Steuerklasse'], ru: ['Euro 6d Бензин', 'Налог 2.0 л'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['60–80k DSG Oil', 'EA888 Pump Risk'], de: ['60–80 Tkm DSG-Öl', 'EA888-Pumpenrisiko'], ru: ['Масло DSG 60–80 тыс.', 'Помпа EA888'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' },
                  action: { en: 'DQ381 wet-clutch DSG oil & filter change', de: 'DQ381 DSG-Getriebeöl & Filter wechseln', ru: 'Замена масла и фильтра в DSG DQ381' },
                  cost: '€320–€450'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' },
                  action: { en: 'Iridium spark plugs & brake fluid flush', de: 'Zündkerzen & Bremsflüssigkeit wechseln', ru: 'Замена свечей и тормозной жидкости' },
                  cost: '€240–€340'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' },
                  action: { en: 'EA888 plastic water-pump & thermostat housing', de: 'EA888 Kunststoff-Wasserpumpe & Thermostatgehäuse', ru: 'Пластиковая помпа и корпус термостата EA888' },
                  cost: '€650–€980',
                  risk: { en: 'Persistent coolant leak & overheating', de: 'Schleichender Kühlmittelverlust & Überhitzung', ru: 'Утечка антифриза и перегрев' },
                  damage: '€2,200–€3,600'
                },
                {
                  when: { en: '130,000–180,000 km', de: '130.000–180.000 km', ru: '130–180 тыс. км' },
                  action: { en: 'PCV oil separator & intake carbon clean', de: 'Kurbelgehäuseentlüftung & Einlassreinigung', ru: 'Маслоотделитель ВКГ и чистка впуска' },
                  cost: '€480–€780',
                  risk: { en: 'Oil weeping & rough idle', de: 'Ölschwitzen & unruhiger Leerlauf', ru: 'Течи масла и неровный холостой ход' },
                  damage: '€1,200+'
                }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Sought-After 2.0 TSI', 'Strong Private Resale'], de: ['Gefragter 2.0 TSI', 'Wertstabil'], ru: ['Спрос на 2.0 TSI', 'Высокая ликвидность'] } }
        }
      },
      {
        id: '2.0-tsi-204-4drive',
        engineRef: 'vag-2.0-tsi-evo4-204',
        defaultGearboxId: 'dq381-7dsg-awd',
        gearboxes: [{ id: 'dq381-7dsg-awd', isDefault: true }],
        buyerFitGroup: 'tsi-20-4drive',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 204,
        drivetrain: 'AWD',
        engineBadge: '2.0 TSI 4Drive • 204 HP',
        engineSubLabel: {
          en: '2.0L EA888 evo4 Turbo (06/2024–Present) • 7-DSG • 4Drive AWD',
          de: '2.0L EA888 evo4 Turbo (06/2024–Heute) • 7-DSG • 4Drive Allrad',
          ru: '2.0L EA888 evo4 Турбо (06/2024–н.в.) • 7-DSG • 4Drive Полный привод'
        },
        originalMsrp: { en: '€46,200 New', de: '46.200 € Neu', ru: '€46 200 новый' },
        estUsedPrice: '€35,400',
        perkLabel: { en: '6.7 s Sprint • 4Drive AWD • Multi-Link Rear • 2024+ Facelift', de: '6,7 s Sprint • 4Drive Allrad • Mehrlenker-HA • Facelift', ru: '6,7 с до 100 • 4Drive 4x4 • Многорычажка • Рестайлинг' },
        remarkablePositives: {
          en: [
            'Wet DQ381 7-DSG and updated 2024+ MIB4',
            '6.7s 0–100 km/h with Haldex 4Drive grip',
            'Full 620 L boot and 1,700 kg towing',
            'Multi-link rear and 2024+ lit climate sliders',
            'Near-VZ pace below full VZ insurance tier',
            'Rare AWD Sportstourer holds strong resale'
          ],
          de: [
            'Nasses DQ381-7-DSG und stabiles MIB4 ab 2024',
            '6,7 s auf 100 dank Haldex-4Drive-Allradgrip',
            'Volle 620 L Kofferraum und 1.700 kg Zuglast',
            'Mehrlenker-Hinterachse und beleuchtete Slider ab 2024',
            'Fast VZ-Tempo unterhalb teurer VZ-Versicherungsstufen',
            'Gesuchter Allrad-Sportkombi mit starkem Wiederverkauf'
          ],
          ru: [
            'Мокрый DQ381 7-DSG и обновлённая MIB4 2024+',
            '6,7 с до 100 км/ч с полным приводом 4Drive',
            'Полные 620 л багажника и прицеп 1 700 кг',
            'Многорычажка и подсвеченные ползунки 2024+',
            'Динамика близкая к VZ при меньшей страховке',
            'Редкий полноприводный универсал высоко ценится'
          ]
        },
        notableNegatives: {
          en: [
            'EA888 water-pump seepage and intake carbon risk',
            'AWD weight limits 229 km/h top speed',
            'Sloping tailgate reduces tall boxy cargo clearance',
            'Firm -15 mm suspension and 18–19" tyre roar',
            '7.5–8.5 L/100km petrol thirst (~685 km range)',
            '€46,200 MSRP plus DSG and Haldex oil services'
          ],
          de: [
            'EA888-Wasserpumpenleck und Einlass-Verkokung möglich',
            'Allrad-Mehrgewicht begrenzt Spitze auf 229 km/h',
            'Schräge Heckklappe schränkt hohe Sperrgut-Ladung ein',
            'Straffes -15-mm-Sportfahrwerk und 18–19"-Abrollgeräusch',
            '7,5–8,5 L/100km Verbrauch (~685 km Reichweite)',
            '46.200 € Neupreis plus DSG- und Haldex-Ölservice'
          ],
          ru: [
            'Риск течи помпы EA888 и нагара на впуске',
            'Масса полного привода ограничивает макс. 229 км/ч',
            'Покатая крышка багажника режет высоту проёма',
            'Жёсткое шасси -15 мм и шум 18–19" шин',
            'Расход 7,5–8,5 л/100 км (~685 км на баке)',
            'Цена €46 200 плюс двойное ТО DSG и Haldex'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0 TSI evo4 4Drive (204 HP)', de: '2.0 TSI evo4 4Drive (204 PS)', ru: '2.0 TSI evo4 4Drive (204 л.с.)' },
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          driveline: '@awdHaldex',
          suspensionWear: '@suspMultiLink',
          towingBraked: '1,700 kg',
          sprint0100: '6.7 s',
          topSpeed: '229 km/h',
          realWorldFuel: '7.5–8.5 L/100km',
          tankRange: '55 L (~685 km)',
          euroNorm: 'Euro 6e',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          transmissionDriveline: { score: 8.2, badges: { en: ['Wet DQ381 + 4Drive AWD', 'Service Haldex Oil'], de: ['Nass-DSG + 4Drive Allrad', 'Haldex-Öl beachten'], ru: ['Мокрый DSG + 4Drive', 'ТО муфты Haldex'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Galvanized MQB Evo', 'Multi-Link Rear Axle'], de: ['Verzinkter MQB Evo', 'Mehrlenker-HA'], ru: ['Оцинкованный MQB Evo', 'Многорычажка'] } },
          electronicsReliability: { score: 7.8, badges: { en: ['2024+ MIB4 12.9"', 'AWD + Travel Assist'], de: ['2024+ MIB4 12,9"', 'Allrad + Assistenz'], ru: ['MIB4 12,9" с 2024', '4x4 + Ассистенты'] } },
          rideNoiseComfort: { score: 8.2, badges: { en: ['Multi-Link Rear Ride', 'Quiet Petrol Cruiser'], de: ['Mehrlenker-Komfort', 'Ruhiger Benziner'], ru: ['Комфорт многорычажки', 'Тихий бензин'] } },
          interiorQualityFeatures: { score: 8.5, badges: { en: ['2024+ Lit Sliders', 'Copper Bucket Seats'], de: ['2024+ Beleuchtete Slider', 'Kupfer-Sportsitze'], ru: ['Подсветка климата 2024+', 'Ковши Cupra'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.5m Turning Circle', 'Narrow 1.80m Width'], de: ['10,5m Wendekreis', 'Schlanke 1,80m Breite'], ru: ['Разворот 10,5м', 'Ширина 1,80м'] } },
          safetyProtection: { score: 9.1, badges: { en: ['5★ Euro NCAP (2020)', '4Drive All-Weather Grip'], de: ['5★ Euro NCAP (2020)', 'Allrad-Traktion'], ru: ['5★ Euro NCAP (2020)', 'Полный привод 4Drive'] } },
          passengerSpaceErgonomics: { score: 8.8, badges: { en: ['Generous Rear Kneeroom', '3× ISOFIX Points'], de: ['Viel Kniefreiheit hinten', '3× ISOFIX'], ru: ['Хороший запас в коленях', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.2, badges: { en: ['620L / 1,600L Boot', 'Low 630mm Sill'], de: ['620L / 1.600L Kofferraum', '630mm Ladekante'], ru: ['Багажник 620 / 1600л', 'Порог 630 мм'] } },
          payloadTowing: { score: 8.0, badges: { en: ['1,700 kg Towing', '515 kg Payload'], de: ['1.700 kg Zuglast', '515 kg Zuladung'], ru: ['Прицеп 1 700 кг', 'Нагрузка 515 кг'] } },
          accelerationOvertaking: { score: 8.6, badges: { en: ['6.7s 0–100 km/h', '229 km/h Top'], de: ['6,7s 0–100 km/h', '229 km/h Spitze'], ru: ['6,7с до 100 км/ч', 'Макс. 229 км/ч'] } },
          handlingAgility: { score: 8.4, badges: { en: ['4Drive + Multi-Link', 'Planted Wet Traction'], de: ['4Drive + Mehrlenker', 'Sicher bei Nässe'], ru: ['4Drive + Многорычажка', 'Зацеп в дождь'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.4m', 'Strong Pedal Bite'], de: ['4× Scheiben · ~34,4m', 'Gute Dosierung'], ru: ['4× диски · ~34,4м', 'Уверенный тормоз'] } },
          efficiencyFuel: { score: 5.6, badges: { en: ['7.5–8.5 L/100km', 'AWD Petrol Thirst'], de: ['7,5–8,5 L/100km', 'Allrad-Aufschlag'], ru: ['7,5–8,5 л/100 км', 'Расход 4x4'] } },
          taxInsuranceNorm: { score: 6.4, badges: { en: ['2.0L Petrol Tax', 'Higher Power Class'], de: ['2.0L-Benziner-Steuer', 'Höhere Klasse'], ru: ['Налог 2.0 л 204 л.с.', 'Выше страховка'] } },
          maintenanceRepairCosts: {
            score: 7.2,
            badges: { en: ['DSG + Haldex Fluids', 'EA888 Pump Risk'], de: ['DSG- & Haldex-Service', 'EA888-Pumpenrisiko'], ru: ['ТО DSG + Haldex', 'Помпа EA888'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' },
                  action: { en: 'DQ381 DSG oil + Haldex 4Drive coupling fluid & screen clean', de: 'DQ381 DSG-Öl + Haldex-Ölwechsel mit Siebreinigung', ru: 'Замена масла DSG DQ381 и Haldex с чисткой сетки' },
                  cost: '€420–€580'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' },
                  action: { en: 'Iridium spark plugs & brake fluid flush', de: 'Zündkerzen & Bremsflüssigkeit wechseln', ru: 'Замена свечей и тормозной жидкости' },
                  cost: '€240–€340'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' },
                  action: { en: 'EA888 plastic water-pump & thermostat housing', de: 'EA888 Kunststoff-Wasserpumpe & Thermostatgehäuse', ru: 'Пластиковая помпа и корпус термостата EA888' },
                  cost: '€650–€980',
                  risk: { en: 'Persistent coolant leak & overheating', de: 'Schleichender Kühlmittelverlust & Überhitzung', ru: 'Утечка антифриза и перегрев' },
                  damage: '€2,200–€3,600'
                },
                {
                  when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' },
                  action: { en: 'Haldex 4Drive charge pump replacement (if neglected)', de: 'Haldex-Vorladepumpe erneuern (bei Wartungsstau)', ru: 'Замена насоса муфты Haldex (при редком ТО)' },
                  cost: '€480–€780',
                  risk: { en: 'Loss of rear-wheel drive traction', de: 'Ausfall der Hinterachs-Zuschaltung', ru: 'Отключение заднего привода' },
                  damage: '€1,500+'
                }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Rare Non-VZ 4Drive', 'Alpine Market Appeal'], de: ['Seltener Nicht-VZ-Allrad', 'Stabile Preise'], ru: ['Редкий 4Drive без VZ', 'Стабильный спрос'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Fiord Blue', code: 'F4 / L5M5', hex: '#6b8ba4', glow: 'rgba(107, 139, 164, 0.22)', isDefault: true },
    { name: 'Glacial White Metallic', code: '2Y / S9R', hex: '#eceef0', glow: 'rgba(236, 238, 240, 0.16)' },
    { name: 'Midnight Black Metallic', code: '0E / C9X', hex: '#16181d', glow: 'rgba(60, 70, 85, 0.18)' },
    { name: 'Magnetic Tech Grey Metallic', code: 'S7 / L7H', hex: '#52575c', glow: 'rgba(82, 87, 92, 0.2)' },
    { name: 'Graphene Grey', code: 'R6 / L7A', hex: '#889098', glow: 'rgba(136, 144, 152, 0.18)' },
    { name: 'Taiga Grey', code: 'D9 / L1U', hex: '#8e9082', glow: 'rgba(142, 144, 130, 0.18)' },
    { name: 'Century Bronze Matte', code: 'B8 / L9M', hex: '#6d5e51', glow: 'rgba(109, 94, 81, 0.2)' },
    { name: 'Enceladus Grey Matte', code: 'E5 / L7M', hex: '#464b50', glow: 'rgba(70, 75, 80, 0.2)' }
  ],
  engineDates: {
    '1.5-etsi-150': '09/2022–Present',
    '2.0-tdi-150': '11/2022–Present',
    '1.5-e-hybrid-204': '05/2024–Present',
    '1.4-e-hybrid-204': '03/2021–04/2024',
    '2.0-tsi-190': '10/2022–04/2024',
    '2.0-tsi-204-4drive': '06/2024–Present'
  },
  inDepth: {
    defaultEngineId: '1.5-etsi-150',
    defaultGroupKey: 'etsi-150',
    verdict: {
      en: 'The **Cupra Leon Sportstourer (KL)** brings genuine **sport-wagon attitude** to the practical MQB Evo family estate formula, pairing a **620 L boot** with copper-stitched bucket seats, progressive steering, and a lowered **-15 mm chassis**. In everyday **1.5 eTSI (150 HP)** trim, it delivers sharp styling and 48V mild-hybrid economy without VZ insurance or fuel bills.\n\nBuyers looking for effortless all-weather pace should look at the **2024+ Facelift 2.0 TSI 204 4Drive** (`6.7 s`) or the **1.5 e-Hybrid (204 HP)** with **95–110 km EV range** and **50 kW DC charging**. Avoid unpatched **2020–2022 MIB3** infotainment software and verify **DQ200/DQ381 DSG** health on higher-mileage examples.',
      de: 'Der **Cupra Leon Sportstourer (KL)** bringt echte **Sportkombi-Dynamik** ins praktische MQB-Evo-Format: **620 Liter Kofferraum** treffen auf serienmäßige Schalensitze, Progressivlenkung und ein **-15-mm-Sportfahrwerk**. Als **1.5 eTSI (150 PS)** bietet er markanten Auftritt und 48V-Sparsamkeit ohne teure VZ-Unterhaltskosten.\n\nWer mehr Reserven sucht, greift zum **2024+ Facelift 2.0 TSI 204 4Drive** (`6,7 s`) oder zum neuen **1.5 e-Hybrid (204 PS)** mit **95–110 km E-Reichweite** und **50-kW-DC-Laden**. Frühe **2020–2022er MIB3-Systeme** sollten per Update stabilisiert sein; bei höheren Laufleistungen lohnt der Blick auf **DSG-Kupplung** bzw. Ölwechsel.',
      ru: '**Cupra Leon Sportstourer (KL)** сочетает **характер спорт-универсала** с полноценной семейной практичностью платформы MQB Evo: багажник **620 л**, спортивные ковши с медной прострочкой, острый руль и шасси **-15 мм**. Базовый **1.5 eTSI (150 л.с.)** дарит яркий облик и экономичность 48V без дорогих счетов старших версий VZ.\n\nДля быстрой и всепогодной езды отлично подойдёт рестайлинговый **2.0 TSI 204 4Drive** (`6,7 с`) или **1.5 e-Hybrid (204 л.с.)** с ходом **95–110 км** на токе и зарядкой **50 кВт**. На ранних машинах **2020–2022 гг.** проверяйте обновления **MIB3** и плавность работы коробок **DSG**.'
    },
    engineCosts: {
      '1.5-etsi-150': { group: 'etsi-150', avgFuelL100: 6.2, fuelPrice: 1.74, tax: 118, ins: 660, service: 340 },
      '2.0-tdi-150': { group: 'tdi-evo', avgFuelL100: 5.4, fuelPrice: 1.66, tax: 268, ins: 710, service: 400 },
      '1.5-e-hybrid-204': { group: 'phev-ehybrid', avgFuelL100: 2.5, fuelPrice: 1.74, tax: 40, ins: 720, service: 410 },
      '1.4-e-hybrid-204': { group: 'phev-ehybrid', avgFuelL100: 3.5, fuelPrice: 1.74, tax: 40, ins: 690, service: 390 },
      '2.0-tsi-190': { group: 'tsi-20-fwd', avgFuelL100: 7.4, fuelPrice: 1.74, tax: 185, ins: 750, service: 410 },
      '2.0-tsi-204-4drive': { group: 'tsi-20-4drive', avgFuelL100: 8.0, fuelPrice: 1.74, tax: 210, ins: 810, service: 460 }
    },
    groups: {
      'etsi-150': {
        stats: {
          en: [
            { source: 'Euro NCAP (2020)', value: '★★★★★ (92%)', note: 'Top adult occupant safety with center airbag standard.' },
            { source: 'ADAC EcoTest', value: '6.2 L/100km Mixed', note: '48V eTSI coasting keeps fuel bills close to diesel.' },
            { source: 'Owner Survey', value: 'High Styling Appeal', note: 'Praised for bucket seats, handling, and 620 L practicality.' }
          ],
          de: [
            { source: 'Euro NCAP (2020)', value: '★★★★★ (92 %)', note: 'Hoher Insassenschutz mit serienmäßigem Mittenairbag.' },
            { source: 'ADAC EcoTest', value: '6,2 L/100km Mix', note: '48V-eTSI-Segeln hält den Verbrauch erfreulich niedrig.' },
            { source: 'Käufer-Feedback', value: 'Sportliche Optik', note: 'Gelobt für Schalensitze, Handling und 620 L Kofferraum.' }
          ],
          ru: [
            { source: 'Euro NCAP (2020)', value: '★★★★★ (92%)', note: 'Высокая защита взрослых с центральной подушкой в базе.' },
            { source: 'ADAC EcoTest', value: '6,2 л/100 км', note: 'Мягкий гибрид 48V экономно расходует топливо.' },
            { source: 'Отзывы владельцев', value: 'Яркий характер', note: 'Хвалят за ковши, управляемость и багажник 620 л.' }
          ]
        },
        extendedChecks: {
          en: [
            'Test gentle uphill 2nd-gear creeping for dry DQ200 clutch smoothness.',
            'Verify MIB3/MIB4 infotainment stability and absence of SOS/Travel Assist errors.',
            'Inspect 18–19" alloy rims for kerb damage and check rear brake disc rust.'
          ],
          de: [
            'Anfahren bergauf im 2. Gang auf ruckfreie DQ200-Kupplung prüfen.',
            'Infotainment-Stabilität und Fehlerfreiheit von SOS / Travel Assist testen.',
            '18–19"-Felgen auf Bordsteinschäden und hintere Bremsscheiben auf Rost prüfen.'
          ],
          ru: [
            'Проверьте старт в горку на 2-й передаче без рывков сухого сцепления DQ200.',
            'Убедитесь в стабильности экрана и отсутствии ошибок SOS / Travel Assist.',
            'Осмотрите диски 18–19" на бордюрные царапины и задние тормоза на коррозию.'
          ]
        },
        savingsNote: {
          en: '1.5 eTSI saves €350–€650/year on tax, insurance, and fuel over 2.0 TSI models while keeping identical Cupra looks.',
          de: 'Der 1.5 eTSI spart jährlich 350–650 € bei Steuer, Versicherung & Sprit gegenüber dem 2.0 TSI bei gleicher Optik.',
          ru: '1.5 eTSI экономит €350–650 в год на налогах, страховке и топливе по сравнению с 2.0 TSI.'
        },
        market: {
          supplyDemand: {
            en: 'Best-selling non-VZ variant across Germany and Western Europe.',
            de: 'Meistverkaufte Nicht-VZ-Motorisierung in Deutschland und Westeuropa.',
            ru: 'Самая популярная базовая версия без шильдика VZ в Европе.'
          },
          sweetSpot: {
            en: '2023–2024 1.5 eTSI Edge/Design (<45,000 km, €25,500–€29,500).',
            de: '2023–2024 1.5 eTSI Edge/Design (<45 Tkm, 25.500–29.500 €).',
            ru: '2023–2024 1.5 eTSI Edge/Design (до 45 тыс. км, €25 500–29 500).'
          },
          outlook3to5yr: {
            en: 'Strong retention (~€17,500–€20,500 in 3–5 yrs) thanks to Cupra brand desirability.',
            de: 'Hohe Wertstabilität (ca. 17.500–20.500 € in 3–5 Jahren) durch starkes Cupra-Image.',
            ru: 'Высокая остаточная стоимость (€17 500–20 500 через 3–5 лет) за счёт имиджа Cupra.'
          }
        },
        watchoutExtra: {
          en: ['Inspect thermostat housing for pink coolant seepage.', 'Prefer 2023+ builds or 2024+ facelift for cleaner infotainment software.'],
          de: ['Thermostatgehäuse auf Kühlmittelspuren prüfen.', 'Für stabileres Infotainment Baujahre ab 2023 oder das Facelift 2024+ bevorzugen.'],
          ru: ['Осмотрите корпус термостата на следы антифриза.', 'Выбирайте машины от 2023 года или рестайлинг 2024+ со стабильным ПО.']
        }
      },
      'tdi-evo': {
        stats: {
          en: [
            { source: 'Autobahn Range', value: '900+ km / Tank', note: '5.0–5.8 L/100km mixed consumption with 50 L tank.' },
            { source: 'Drivetrain', value: 'Wet DQ381 DSG', note: 'Stronger wet-clutch box than 1.5 eTSI\'s dry DQ200.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Breakdowns', note: 'Proven EA288 evo diesel with 210,000 km timing belt.' }
          ],
          de: [
            { source: 'Reichweite', value: '900+ km / Tank', note: '5,0–5,8 L/100km Praxisverbrauch bei 50-Liter-Tank.' },
            { source: 'Getriebe', value: 'Nasses DQ381-DSG', note: 'Standfesteres Nass-DSG als das trockene DQ200 im eTSI.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'Ausgereifter EA288 evo mit 210.000-km-Zahnriemen.' }
          ],
          ru: [
            { source: 'Запас хода', value: '900+ км на баке', note: 'Расход 5,0–5,8 л/100 км при баке 50 литров.' },
            { source: 'Трансмиссия', value: 'Мокрый DSG DQ381', note: 'Заметно выносливее сухого робота 1.5 eTSI.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие отказы', note: 'Проверенный дизель EA288 evo с ремнём на 210 тыс. км.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check for any AdBlue countdown or NOx sensor fault codes.',
            'Verify 60,000–80,000 km wet DQ381 DSG oil changes.',
            'Inspect switchable water pump area for dried pink coolant crust.'
          ],
          de: [
            'Fehlerspeicher auf AdBlue- oder NOx-Meldungen prüfen.',
            'DQ381-DSG-Ölwechsel (alle 60–80 Tkm) kontrollieren.',
            'Umgebung der Wasserpumpe auf rosa Kühlmittelreste absuchen.'
          ],
          ru: [
            'Проверьте отсутствие ошибок по системе AdBlue и датчикам NOx.',
            'Уточните замену масла в мокрой DSG DQ381 каждые 60–80 тыс. км.',
            'Осмотрите помпу охлаждения на следы розового антифриза.'
          ]
        },
        savingsNote: {
          en: 'Saves €700–€1,100/year in fuel over 2.0 TSI models for drivers covering 20,000+ km annually.',
          de: 'Spart bei über 20.000 km/Jahr rund 700–1.100 € Spritkosten gegenüber dem 2.0 TSI.',
          ru: 'Экономит €700–1 100 в год на топливе при пробегах от 20 тыс. км в год.'
        },
        market: {
          supplyDemand: {
            en: 'Popular ex-company sport wagon choice across Central Europe.',
            de: 'Gefragter Firmenwagen-Sportkombi in Mitteleuropa.',
            ru: 'Популярный корпоративный спорт-универсал в Европе.'
          },
          sweetSpot: {
            en: '2023–2024 2.0 TDI 150 DSG (<75,000 km, €26,500–€30,500).',
            de: '2023–2024 2.0 TDI 150 DSG (<75 Tkm, 26.500–30.500 €).',
            ru: '2023–2024 2.0 TDI 150 DSG (до 75 тыс. км, €26 500–30 500).'
          },
          outlook3to5yr: {
            en: 'Strong retention (~€18,000–€21,500 in 3–5 yrs) driven by diesel tourer demand.',
            de: 'Hohe Wertstabilität (ca. 18.000–21.500 € in 3–5 Jahren) durch Langstrecken-Nachfrage.',
            ru: 'Высокая ликвидность (€18 000–21 500 через 3–5 лет) среди любителей трассовых авто.'
          }
        },
        watchoutExtra: {
          en: ['Prefer 15–20k km oil intervals over 30k km fleet gaps.', 'Check rear brake discs for surface corrosion.'],
          de: ['Kurze 15–20-Tkm-Ölwechsel bevorzugen.', 'Hintere Bremsscheiben auf Rost prüfen.'],
          ru: ['Предпочитайте замену масла раз в 15–20 тыс. км.', 'Осмотрите задние диски на коррозию.']
        }
      },
      'phev-ehybrid': {
        stats: {
          en: [
            { source: 'EV Capability', value: '45–110 km Range', note: '45–55 km (1.4 pre-FL) or 95–110 km + 50 kW DC (1.5 FL).' },
            { source: 'Rear Chassis', value: 'Multi-Link Std.', note: 'All e-Hybrid models receive independent multi-link rear suspension.' },
            { source: 'Warranty Check', value: '8-Yr HV Battery', note: 'Factory HV battery coverage runs 8 years / 160,000 km.' }
          ],
          de: [
            { source: 'E-Reichweite', value: '45–110 km real', note: '45–55 km (1.4 Vor-FL) oder 95–110 km + 50-kW-DC (1.5 FL).' },
            { source: 'Hinterachse', value: 'Mehrlenker Serie', note: 'Alle e-Hybrid-Versionen erhalten die feinfühlige Mehrlenkerachse.' },
            { source: 'Garantie-Check', value: '8 Jahre HV-Akku', note: 'Werksgarantie auf die Batterie gilt 8 Jahre / 160.000 km.' }
          ],
          ru: [
            { source: 'Запас на токе', value: '45–110 км', note: '45–55 км (1.4 дорест) или 95–110 км + DC 50 кВт (1.5 рест).' },
            { source: 'Задняя ось', value: 'Многорычажка', note: 'Все гибриды e-Hybrid оснащаются независимой многорычажкой.' },
            { source: 'Гарантия', value: '8 лет на батарею', note: 'Заводская гарантия на HV-батарею — 8 лет / 160 тыс. км.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify State-of-Health (SoH) of the HV battery and test AC/DC charging.',
            'Confirm stamped 60,000 km DQ400e hybrid DSG fluid changes.',
            'Inspect rear brake discs for corrosion from regenerative braking.'
          ],
          de: [
            'Batterie-SoH prüfen und AC-/DC-Ladeanschluss testen.',
            '60.000-km-Ölwechsel für das DQ400e-Getriebe kontrollieren.',
            'Hintere Bremsscheiben auf Rost durch Rekuperation prüfen.'
          ],
          ru: [
            'Проверьте остаточную ёмкость (SoH) батареи и работу зарядного порта.',
            'Убедитесь в замене масла в гибридной DSG DQ400e каждые 60 тыс. км.',
            'Осмотрите задние диски на коррозию от рекуперации.'
          ]
        },
        savingsNote: {
          en: 'Cuts daily commuting fuel bills by up to 70% when charged nightly at home.',
          de: 'Senkt tägliche Pendelkosten um bis zu 70 % beim Laden zu Hause.',
          ru: 'Снижает затраты на топливо до 70% при регулярной ночной зарядке дома.'
        },
        market: {
          supplyDemand: {
            en: '2021–2023 1.4 e-Hybrids offer steep used discounts; 2024+ 1.5 e-Hybrids command strong fleet demand.',
            de: '2021–2023er 1.4 e-Hybrid bieten hohe Gebraucht-Rabatte; neue 1.5 e-Hybrid (ab 2024) sind sehr gefragt.',
            ru: 'Дорестайлинговые 1.4 e-Hybrid очень выгодны на вторичке, а новые 1.5 e-Hybrid (2024+) держат цену.'
          },
          sweetSpot: {
            en: '2022–2023 1.4 e-Hybrid (<65,000 km, €22,500–€25,500) or 2024+ 1.5 e-Hybrid (€34,000–€38,000).',
            de: '2022–2023 1.4 e-Hybrid (<65 Tkm, 22.500–25.500 €) oder 2024+ 1.5 e-Hybrid (34.000–38.000 €).',
            ru: '2022–2023 1.4 e-Hybrid (до 65 тыс. км, €22 500–25 500) или 2024+ 1.5 e-Hybrid (€34 000–38 000).'
          },
          outlook3to5yr: {
            en: '1.5 e-Hybrid holds value well (~€22,000–€25,500) thanks to 100 km EV range.',
            de: 'Der 1.5 e-Hybrid bleibt dank 100 km E-Reichweite wertstabil (ca. 22.000–25.500 €).',
            ru: '1.5 e-Hybrid хорошо держит цену (€22 000–25 500) за счёт запаса хода 100 км.'
          }
        },
        watchoutExtra: {
          en: ['Ensure annual engine oil changes were done even on low-mileage EV-commuted cars.', 'Check for HV coolant valve warning history.'],
          de: ['Jährliche Ölwechsel auch bei viel E-Betrieb prüfen.', 'Fehlerspeicher auf HV-Kühlventil-Meldungen checken.'],
          ru: ['Проверьте ежегодную замену масла ДВС даже при редком запуске мотора.', 'Убедитесь в отсутствии ошибок по клапанам охлаждения HV.']
        }
      },
      'tsi-20-fwd': {
        stats: {
          en: [
            { source: 'Performance', value: '7.5s 0–100 km/h', note: 'Brisk 190 HP pace with multi-link rear suspension standard.' },
            { source: 'Drivetrain', value: 'Wet DQ381 DSG', note: 'Much tougher transmission than the 1.5 eTSI dry DQ200.' },
            { source: 'Practicality', value: 'Full 620 L Boot', note: 'No hybrid battery intruding on underfloor luggage space.' }
          ],
          de: [
            { source: 'Fahrleistungen', value: '7,5s 0–100 km/h', note: 'Flotte 190 PS mit serienmäßiger Mehrlenker-Hinterachse.' },
            { source: 'Getriebe', value: 'Nasses DQ381-DSG', note: 'Deutlich robuster als das trockene DQ200 im 1.5 eTSI.' },
            { source: 'Praxisnutzen', value: 'Volle 620 L', note: 'Kein Hybrid-Akku schränkt das Unterbodenfach ein.' }
          ],
          ru: [
            { source: 'Динамика', value: '7,5с до 100 км/ч', note: 'Бодрые 190 л.с. с многорычажной задней подвеской в базе.' },
            { source: 'Трансмиссия', value: 'Мокрый DSG DQ381', note: 'Намного выносливее сухого робота DQ200 в 1.5 eTSI.' },
            { source: 'Практичность', value: 'Полные 620 л', note: 'Нет батареи, уменьшающей багажник.' }
          ]
        },
        extendedChecks: {
          en: [
            'Inspect under the EA888 intake manifold for pink coolant crust.',
            'Verify 10,000–15,000 km oil changes and 60–80k km DSG service.',
            'Check front tyre wear from 320 Nm FWD launches.'
          ],
          de: [
            'Unter der EA888-Ansaugbrücke auf rosa Kühlmittelreste achten.',
            'Kurze Ölwechsel und DQ381-DSG-Service im Heft prüfen.',
            'Vorderreifen-Profil auf Traktions-Verschleiß kontrollieren.'
          ],
          ru: [
            'Осмотрите зону под впуском EA888 на следы антифриза.',
            'Проверьте частую замену масла и ТО мокрой DSG DQ381.',
            'Оцените износ передних шин от тяги 320 Н·м.'
          ]
        },
        savingsNote: {
          en: 'Avoids AWD fluid maintenance and VZ insurance tiers while delivering 7.5 s real-world pace.',
          de: 'Spart Allrad-Wartung und hohe VZ-Versicherungsklassen bei flotten 7,5 s auf 100 km/h.',
          ru: 'Экономит на ТО полного привода и дорогой страховке VZ при отличной динамике 7,5 с.'
        },
        market: {
          supplyDemand: {
            en: 'Sought-after sweet spot for drivers wanting 2.0 TSI + wet DSG without VZ costs.',
            de: 'Gesuchter Geheimtipp für Fahrer, die 2.0 TSI + Nass-DSG ohne VZ-Kosten suchen.',
            ru: 'Удачный выбор для тех, кто хочет 2.0 TSI и мокрый DSG без переплаты за VZ.'
          },
          sweetSpot: {
            en: '2023–2024 2.0 TSI 190 DSG (<50,000 km, €26,500–€30,500).',
            de: '2023–2024 2.0 TSI 190 DSG (<50 Tkm, 26.500–30.500 €).',
            ru: '2023–2024 2.0 TSI 190 DSG (до 50 тыс. км, €26 500–30 500).'
          },
          outlook3to5yr: {
            en: 'Strong retention (~€18,500–€21,500 in 3–5 yrs) as clean 2.0L petrols stay in demand.',
            de: 'Wertstabil (ca. 18.500–21.500 € in 3–5 Jahren) durch gefragte 2.0-TSI-Technik.',
            ru: 'Хорошая ликвидность (€18 500–21 500 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: ['Listen for quiet timing-chain tensioning on cold start.', 'Test DCC adaptive dampers if fitted.'],
          de: ['Kaltstart auf ruhigen Steuerketten-Lauf prüfen.', 'Falls verbaut, DCC-Dämpfer testen.'],
          ru: ['Послушайте цепь ГРМ на холодном старте.', 'Проверьте работу DCC при наличии.']
        }
      },
      'tsi-20-4drive': {
        stats: {
          en: [
            { source: 'Performance', value: '6.7s 0–100 km/h', note: 'Haldex 4Drive traction launches cleanly in any weather.' },
            { source: '2024+ Facelift', value: 'MIB4 12.9" Std.', note: 'Updated shark-nose styling, lit climate sliders, and faster UI.' },
            { source: 'Practicality', value: '620 L + 1,700 kg', note: 'Full Sportstourer boot and strong braked towing.' }
          ],
          de: [
            { source: 'Fahrleistungen', value: '6,7s 0–100 km/h', note: 'Haldex-4Drive-Traktion sorgt bei jedem Wetter für Vortrieb.' },
            { source: 'Facelift 2024+', value: 'MIB4 12,9" Serie', note: 'Neue Shark-Nose-Optik, beleuchtete Slider und schnelles Menü.' },
            { source: 'Praxisnutzen', value: '620 L + 1.700 kg', note: 'Voller Kofferraum und hohe Anhängelast.' }
          ],
          ru: [
            { source: 'Динамика', value: '6,7с до 100 км/ч', note: 'Полный привод 4Drive даёт уверенный старт в любую погоду.' },
            { source: 'Рестайлинг 2024+', value: 'MIB4 12,9" в базе', note: 'Новый дизайн, подсветка климата и быстрый интерфейс.' },
            { source: 'Практичность', value: '620 л + 1 700 кг', note: 'Полный багажник и прицеп до 1 700 кг.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify stamped 60,000 km DQ381 DSG and Haldex 4Drive fluid changes.',
            'Inspect under the EA888 intake manifold for coolant seepage.',
            'Test tight full-lock turns for smooth Haldex engagement.'
          ],
          de: [
            '60.000-km-Service für DQ381-DSG und Haldex-4Drive belegen lassen.',
            'EA888-Thermostatgehäuse auf Kühlmittelspuren prüfen.',
            'Enge Kreisfahrt auf ruhigen Allrad-Lauf testen.'
          ],
          ru: [
            'Проверьте чеки по ТО DSG DQ381 и муфты Haldex 4Drive каждые 60 тыс. км.',
            'Осмотрите термостат/помпу EA888 на следы антифриза.',
            'Протестируйте разворот с вывернутым рулём без толчков задней оси.'
          ]
        },
        savingsNote: {
          en: 'Delivers 6.7 s AWD pace at noticeably lower purchase, tax, and brake costs than the 333 HP VZ Extreme.',
          de: 'Bietet 6,7 s Allrad-Sprint zu deutlich geringeren Kauf-, Steuer- und Bremskosten als der 333-PS-VZ.',
          ru: 'Разгон 6,7 с и полный привод обходятся заметно дешевле в покупке и налогах, чем 333-сильный VZ.'
        },
        market: {
          supplyDemand: {
            en: 'New 2024+ facelift addition filling the gap between 1.5 eTSI and 333 HP VZ.',
            de: 'Gefragter Facelift-Neuzugang (ab 2024) zwischen 1.5 eTSI und 333-PS-VZ.',
            ru: 'Свежая рестайлинговая версия 2024+ между 1.5 eTSI и флагманом VZ.'
          },
          sweetSpot: {
            en: '2024–2025 2.0 TSI 204 4Drive Dynamic/Edge (<30,000 km, €34,000–€37,500).',
            de: '2024–2025 2.0 TSI 204 4Drive Dynamic/Edge (<30 Tkm, 34.000–37.500 €).',
            ru: '2024–2025 2.0 TSI 204 4Drive Dynamic/Edge (до 30 тыс. км, €34 000–37 500).'
          },
          outlook3to5yr: {
            en: 'Strong niche retention (~€23,000–€26,500 in 3–5 yrs) in alpine and Northern EU markets.',
            de: 'Hohe Preisstabilität (ca. 23.000–26.500 € in 3–5 Jahren) in Berg- und Winterregionen.',
            ru: 'Высокая ликвидность (€23 000–26 500 через 3–5 лет) в странах со снежной зимой.'
          }
        },
        watchoutExtra: {
          en: ['Ensure Haldex pump gauze filter is cleaned at fluid changes.', 'Check 18–19" wheels for pothole bends.'],
          de: ['Beim Haldex-Service das Pumpensieb reinigen lassen.', '18–19"-Felgen auf Schlaglochschäden prüfen.'],
          ru: ['Чистите сетку насоса Haldex при замене масла.', 'Проверьте диски 18–19" на ровность.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim & Package Tiers', de: 'EU / DE Ausstattung & Pakete', ru: 'Европейские комплектации и пакеты' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2024+ Facelift Upgrades', de: 'Facelift-Upgrades ab 2024', ru: 'Обновления рестайлинга 2024+' },
      faceliftKicker: { en: '2024+ Facelift', de: 'Facelift 2024+', ru: 'Рестайлинг 2024+' },
      trims: [
        {
          id: 'base-leon',
          tierClass: 'tier-2',
          tier: { en: 'Base', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Cupra Leon', de: 'Cupra Leon', ru: 'Cupra Leon' },
          delta: { en: '-€1,500 – €2,400', de: '-1.500 – 2.400 €', ru: '-€1 500 – €2 400' },
          isSweetSpot: false,
          summary: { en: 'Generous base spec: 18" alloys, Cupra sport seats, 3-zone Climatronic, Digital Cockpit & LED headlights.', de: 'Starke Basis: 18"-Alus, Cupra-Sportsitze, 3-Zonen-Climatronic, Digital Cockpit & LED-Scheinwerfer.', ru: 'Богатая база: диски 18", ковши Cupra, 3-зонный климат, цифровая приборка и LED-фары.' },
          highlights: { en: ['18" Cupra Alloys', '3-Zone Climate', 'Sport Bucket Seats'], de: ['18"-Cupra-Felgen', '3-Zonen-Climatronic', 'Cupra-Sportsitze'], ru: ['Диски 18" Cupra', '3-зонный климат', 'Ковши Cupra'] }
        },
        {
          id: 'edge-design',
          tierClass: 'tier-5',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Edge / Design', de: 'Edge / Design', ru: 'Edge / Design' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Used-market sweet spot: KESSY keyless, rear camera, ambient lighting, heated seats & dark tinted rear glass.', de: 'Preis-Leistungs-Sieger: KESSY Keyless, Rückfahrkamera, Ambientelicht, Sitzheizung & abgedunkelte Scheiben.', ru: 'Оптимальный выбор: бесключевой доступ, камера, контурная подсветка, подогрев сидений и тонировка.' },
          highlights: { en: ['KESSY & Camera', 'Heated Seats', 'Ambient Lighting'], de: ['KESSY & Kamera', 'Sitzheizung', 'Ambientelicht'], ru: ['KESSY и камера', 'Подогрев кресел', 'Подсветка салона'] }
        },
        {
          id: 'dynamic-drive',
          tierClass: 'tier-7',
          tier: { en: 'Tech & Chassis', de: 'Technik & Fahrwerk', ru: 'Технологии и шасси' },
          name: { en: 'Dynamic / Drive', de: 'Dynamic / Drive', ru: 'Dynamic / Drive' },
          delta: { en: '+€1,200 – €2,000', de: '+1.200 – 2.000 €', ru: '+€1 200 – €2 000' },
          isSweetSpot: false,
          summary: { en: 'Adds DCC adaptive chassis control, Travel Assist 2.5, Matrix LED headlights & Sennheiser/Beats audio.', de: 'Ergänzt adaptives DCC-Fahrwerk, Travel Assist 2.5, Matrix-LED-Scheinwerfer & Premium-Sound.', ru: 'Добавляет адаптивную подвеску DCC, Travel Assist 2.5, матричные фары и премиум-аудио.' },
          highlights: { en: ['DCC Adaptive Chassis', 'Matrix LED', 'Travel Assist 2.5'], de: ['DCC-Adaptivfahrwerk', 'Matrix-LED', 'Travel Assist 2.5'], ru: ['Подвеска DCC', 'Матричные фары', 'Travel Assist 2.5'] }
        },
        {
          id: 'black-edition',
          tierClass: 'tier-8',
          tier: { en: 'Design Edition', de: 'Design-Edition', ru: 'Дизайн-пакет' },
          name: { en: 'Black Edition', de: 'Black Edition', ru: 'Black Edition' },
          delta: { en: '+€1,600 – €2,600', de: '+1.600 – 2.600 €', ru: '+€1 600 – €2 600' },
          isSweetSpot: false,
          summary: { en: '19" black-machined alloys, side skirts, roof spoiler & Dinamica microfibre bucket seats.', de: '19"-Alufelgen in Schwarz, Seitenschweller, Dachspoiler & Dinamica-Mikrofaser-Sportsitze.', ru: 'Диски 19", боковые юбки, спойлер и ковши из микрофибры Dinamica.' },
          highlights: { en: ['19" Black Alloys', 'Aero Body Kit', 'Dinamica Bucket Seats'], de: ['19"-Schwarz-Felgen', 'Aero-Optikpaket', 'Dinamica-Sitze'], ru: ['Диски 19"', 'Спорт-обвес', 'Сиденья Dinamica'] }
        }
      ],
      matrix: [
        { feature: { en: '3-Zone Climatronic & Digital Cockpit', de: '3-Zonen-Climatronic & Digital Cockpit', ru: '3-зонный климат и цифровая приборка' }, vals: ['std', 'std', 'std', 'std'] },
        { feature: { en: '18–19" Cupra Alloy Wheels', de: '18–19"-Cupra-Alufelgen', ru: 'Литые диски 18–19" Cupra' }, vals: ['std', 'std', 'std', 'std'] },
        { feature: { en: 'KESSY Keyless + Rear Camera', de: 'KESSY Schlüssellos + Kamera', ru: 'Бесключевой доступ + камера' }, vals: ['opt', 'std', 'std', 'std'] },
        { feature: { en: 'Heated Front Seats & Wheel', de: 'Sitz- & Lenkradheizung vorn', ru: 'Подогрев кресел и руля' }, vals: ['opt', 'std', 'std', 'std'] },
        { feature: { en: 'Ambient Wrap-Around Lighting', de: 'Umlaufendes Ambientelicht', ru: 'Контурная LED-подсветка' }, vals: ['opt', 'std', 'std', 'std'] },
        { feature: { en: 'Matrix LED Headlights', de: 'Matrix-LED-Scheinwerfer', ru: 'Матричные LED-фары' }, vals: ['no', 'opt', 'std', 'opt'] },
        { feature: { en: 'DCC Adaptive Dampers', de: 'Adaptives Fahrwerk DCC', ru: 'Адаптивная подвеска DCC' }, vals: ['no', 'opt', 'std', 'opt'] },
        { feature: { en: 'Premium Audio (Beats / Sennheiser)', de: 'Premium-Audio (Beats / Sennheiser)', ru: 'Премиум-аудио (Beats / Sennheiser)' }, vals: ['no', 'opt', 'std', 'opt'] }
      ],
      interiorNotes: {
        en: [
          'Standard Cupra bucket seats with copper contrast stitching and wrap-around ambient LED strip across the dash and doors.',
          '2024+ facelift replaces pre-FL materials with recycled Dinamica microfibre options and a larger 12.9" MIB4 central screen.'
        ],
        de: [
          'Serienmäßige Cupra-Sportsitze mit Kupfer-Nähten und umlaufender Ambientebeleuchtung in Cockpit und Türen.',
          'Ab Facelift 2024 mit nachhaltigen Dinamica-Mikrofaser-Bezügen und größerem 12,9"-MIB4-Display.'
        ],
        ru: [
          'Базовые ковши Cupra с медной строчкой и круговая подсветка по всей передней панели и дверям.',
          'С рестайлинга 2024 года доступны обивка из микрофибры Dinamica и большой экран 12,9" MIB4.'
        ]
      },
      cabinByPowertrain: {
        petrol: {
          en: '1.5 eTSI and 2.0 TSI run quietly at cruise; 18–19" tyres transmit slightly firmer road texture than an Octavia.',
          de: '1.5 eTSI und 2.0 TSI laufen auf Strecke angenehm ruhig; 18–19"-Reifen rollen etwas straffer ab als im Octavia.',
          ru: '1.5 eTSI и 2.0 TSI тихо ведут себя на трассе, но шины 18–19" передают больше рельефа, чем в Octavia.'
        },
        diesel: {
          en: '2.0 TDI settles into a muted motorway hum while the wet DQ381 DSG keeps cruising revs low.',
          de: 'Der 2.0 TDI hält sich bei Reisetempo akustisch zurück; das nasse DQ381-DSG senkt die Drehzahl.',
          ru: '2.0 TDI ненавязчив на трассе, а мокрый DSG DQ381 держит низкие обороты.'
        },
        hybrid: {
          en: 'Silent electric town driving with multi-link rear composure, though the raised boot floor cuts capacity to 470 L.',
          de: 'Lautloses E-Fahren in der Stadt mit komfortabler Mehrlenkerachse; der Akku reduziert den Kofferraum auf 470 L.',
          ru: 'Бесшумная езда по городу с мягкостью многорычажки, но багажник уменьшен до 470 л.'
        }
      },
      faceliftUpgrades: {
        en: [
          '2024+ Facelift brought the aggressive shark-nose front, hood-mounted copper badge, 3-triangle Matrix LED headlights, and illuminated rear Cupra logo.',
          'New 12.9" MIB4 infotainment system with illuminated climate touch sliders and optional 390 W Sennheiser sound system.',
          'Introduced the 25.8 kWh 1.5 e-Hybrid (95–110 km EV + 50 kW DC fast charging) and the 204 HP 2.0 TSI 4Drive AWD model.'
        ],
        de: [
          'Facelift 2024+ brachte die markante Shark-Nose-Front, Dreiecks-Matrix-LED-Scheinwerfer und das beleuchtete Cupra-Logo im Heck-Leuchtband.',
          'Neues 12,9"-MIB4-Infotainment mit beleuchteten Klima-Slidern und optionalem 390-W-Sennheiser-Soundsystem.',
          'Neu im Programm: 1.5 e-Hybrid (25,8 kWh, 95–110 km EV & 50-kW-DC) sowie der 204 PS 2.0 TSI 4Drive Allrad.'
        ],
        ru: [
          'Рестайлинг 2024+ принёс «акулий нос», эмблему на капоте, фары с тремя треугольниками и подсвеченный логотип Cupra сзади.',
          'Новая мультимедиа MIB4 12,9" с подсветкой ползунков климата и опциональная акустика Sennheiser 390 Вт.',
          'Появились гибрид 1.5 e-Hybrid (25,8 кВт·ч, 95–110 км на токе, DC 50 кВт) и полноприводный 2.0 TSI 204 4Drive.'
        ]
      }
    }
  }
});
