// AutoDuel Vehicle Data — skoda-octavia-nx
registerAutoDuelVehicle({
  roster: {
    id: 'skoda-octavia-nx',
    number: '18',
    carType: 'sedan',
    gridOrder: 18,
    gridLabel: 'Škoda Octavia IV (NX)',
    yearMake: '2020-2026 ŠKODA',
    shortTitle: 'OCTAVIA IV (NX)',
    fullName: '2020-2026 Škoda Octavia IV Combi (NX)',
    rarityClass: 'rarity-legendary',
    rarityLabel: { en: 'SPACE KING', de: 'RAUMWUNDER', ru: 'КОРОЛЬ ПРОСТОРА' },
    drivetrain: 'FWD',
    image: 'assets/skoda-octavia-nx.webp',
    defaultEngineId: '2.0-tdi-150',
    productionSite: {
      country: 'CZ',
      en: 'Czechia (Mladá Boleslav)',
      de: 'Tschechien (Mladá Boleslav)',
      ru: 'Чехия (Млада-Болеслав)'
    },

    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspTorsion',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecMod',
      rideTuning: { en: 'Supple Long-Wheelbase Comfort', de: 'Komfortables Langstrecken-Fahrwerk', ru: 'Мягкая настройка для трассы' },
      highwayNoise: { en: '~67.5 dB · Quiet Cruiser', de: '~67,5 dB · Ruhiger Gleiter', ru: '~67,5 дБ · Тихий круизер' },
      cabinMaterials: { en: 'Soft-Touch Dash · Fabric / Suedia', de: 'Soft-Touch-Cockpit · Stoff / Suedia', ru: 'Мягкий пластик · Ткань / Suedia' },
      controls: { en: '10–13" Touch + Shortcut Keys', de: '10–13" Touch + Direktwahltasten', ru: '10–13" экран + быстрые клавиши' },
      turningCircle: '10.4 m',
      visibility: { en: 'Clear Front · Long Combi Tail', de: 'Gute Frontsicht · Langes Heck', ru: 'Хороший обзор вперёд · Длинная корма' },
      euroNcap: '★★★★★ (2022)',
      safetyTech: { en: '✓ ESP · ✓ 7 Airbags · ✓ Travel Assist', de: '✓ ESP · ✓ 7 Airbags · ✓ Travel Assist', ru: '✓ ESP · ✓ 7 подушек · ✓ Travel Assist' },
      rearRoom: { en: 'Executive-Class Legroom', de: 'Oberklasse-Beinfreiheit im Fond', ru: 'Королевский запас места сзади' },
      isofixEntry: { en: '✓ 3× ISOFIX (Incl. Front) · Wide Doors', de: '✓ 3× ISOFIX (inkl. Beifahrer) · Große Türen', ru: '✓ 3× ISOFIX (вкл. переднее) · Широкие двери' },
      bootVolume: '640 L / 1,700 L',
      seatUtility: { en: '60/40 Split + Ski Pass-Through', de: '60/40 Umklappbar + Durchlade', ru: 'Спинка 60/40 + лючок для лыж' },
      payloadRoof: '545 kg · 75 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: { en: 'Composed & Predictable', de: 'Sicher & Spurtreu', ru: 'Спокойное и предсказуемое' },
      tractionDiff: { en: 'FWD · XDS+ Electronic Diff', de: 'FWD · XDS+ Quersperre', ru: 'FWD · Электронная XDS+' },
      braking1000: '~35.2 m',
      brakeSetup: '@discs4',
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'VW DQ381-7F 7-Speed Wet Dual-Clutch', de: 'VW DQ381-7F 7-Gang-Nass-DSG', ru: 'VW DQ381-7F 7-ст. Мокрый DSG' } },
            { k: 'gearsStages', v: { en: '7 Forward + Reverse (420 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 420 Nm)', ru: '7 вперёд + задняя (до 420 Н·м)' } },
            { k: 'fluidService', v: { en: 'DSG Oil & Filter (~120,000 km Official / 60–80k Recommended)', de: 'DSG-Öl & Filter (~120.000 km Werk / 60–80 Tkm empfohlen)', ru: 'Масло и фильтр DSG (~120 тыс. км завод / реком. 60–80 тыс.)' } }
          ],
          note: { en: 'Durable wet-clutch DQ381 handles high diesel torque cleanly when serviced on time.', de: 'Standfestes Nass-DSG (DQ381) für hohes Drehmoment bei pünktlichem Ölservice.', ru: 'Выносливый мокрый робот DQ381 уверенно держит высокий крутящий момент.' }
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
            { k: 'powerSteering', v: { en: 'Electromechanical Rack (EPS)', de: 'Elektromechanische Lenkung (EPS)', ru: 'Электроусилитель руля (EPS)' } },
            { k: 'highRiskModules', v: { en: 'Pre-FL MIB3 Infotainment, SOS eCall Module & Capacitive Steering Sensors', de: 'Vor-FL MIB3-Infotainment, SOS-eCall-Modul & Lenkrad-Sensoren', ru: 'Дорест MIB3 мультимедиа, модуль SOS eCall и датчики руля' } }
          ],
          note: { en: '2020–2022 MIB3 software glitches and Travel Assist steering-wheel sensor warnings are mostly fixed via dealer updates or wheel replacement.', de: 'Frühe MIB3-Hänger und Travel-Assist-Meldungen (2020–2022) sind per Software-Update oder Lenkradtausch meist behoben.', ru: 'Сбои ранней MIB3 и ошибки Travel Assist (2020–2022) обычно решаются прошивкой или заменой руля.' }
        }
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            { k: 'damperSetup', v: { en: 'MQB Evo Comfort Springs (Torsion <150 kW / Multi-Link 4x4 & iV)', de: 'MQB-Evo-Komfortfahrwerk (Verbundlenker / Mehrlenker bei 4x4 & iV)', ru: 'Комфортная подвеска MQB Evo (балка / многорычажка у 4x4 и iV)' } },
            { k: 'seatSupport', v: { en: 'Ergo AGR Massage Seats Optional · Long Thigh Support', de: 'Optionale AGR-Ergo-Sitze · Lange Beinauflage', ru: 'Опция Ergo-кресел AGR с массажем · Отличная поддержка' } }
          ],
          note: { en: 'Plush long-wheelbase motorway composure; 17" wheels absorb rough tarmac noticeably better than 19" rims.', de: 'Souveräner Langstreckenkomfort durch langen Radstand; 17-Zöller federn deutlich geschmeidiger als 19-Zoll.', ru: 'Плавный ход на трассе за счёт длинной базы; диски 17" заметно мягче 19".' }
        },
        highwayNoise: {
          specs: [
            { k: 'cabinNoise130', v: { en: '~67.5 dB(A) at 130 km/h', de: '~67,5 dB(A) bei 130 km/h', ru: '~67,5 дБ(А) при 130 км/ч' } },
            { k: 'acousticGlass', v: { en: 'Acoustic Front Side Glass Optional (Style / L&K)', de: 'Akustikverglasung vorn optional (Style / L&K)', ru: 'Акустические передние стёкла (опция Style / L&K)' } }
          ],
          note: { en: 'Low wind and engine noise on the motorway; acoustic front side windows further hush crosswinds.', de: 'Niedriges Wind- und Motorengeräusch auf der Autobahn; Akustikglas vorn senkt Pegel weiter.', ru: 'Тихий салон на скорости 130 км/ч; опциональные двойные стёкла ещё сильнее снижают шум ветра.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Fabric/Suedia Dash Pad · Soft Upper Doors', de: 'Stoff-/Suedia-Dekorleiste · Weiche Türbrüstungen', ru: 'Ткань/Suedia на панели · Мягкие карты дверей' } },
            { k: 'buildFit', v: { en: 'Tight Panel Fit · Simply Clever Storage', de: 'Saubere Spaltmaße · Simply-Clever-Ablagen', ru: 'Аккуратная сборка · Ниши Simply Clever' } }
          ],
          note: { en: 'Upgraded soft materials and clever umbrella/bin touches; hard plastics sit only in lower door pockets.', de: 'Wertige Materialien und clevere Details; Hartplastik findet sich nur in unteren Ablagen.', ru: 'Приятные материалы отделки и фирменные мелочи вроде зонта в двери.' }
        },
        controls: {
          specs: [
            { k: 'climateUi', v: { en: '10" / 13" Central Screen + Touch Climate Bar', de: '10" / 13" Zentraldisplay + Touch-Klimaleiste', ru: '10" / 13" экран + сенсорная панель климата' } }
          ],
          note: { en: 'Climate temperature sits on touchscreen sliders rather than physical dials; 2024+ facelift adds 13" screen and illuminated sliders.', de: 'Klima-Regelung über Touch-Slider statt Drehregler; ab Facelift 2024 mit 13"-Screen und beleuchteten Slidern.', ru: 'Климат управляется с экрана; рестайлинг 2024+ получил экран 13" и подсветку ползунков.' }
        }
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '10.4 m' },
            { k: 'bodyDimensions', v: '4,689 × 1,829 mm' }
          ],
          note: { en: 'Tight 10.4 m turning circle belies the nearly 4.7 m estate length.', de: 'Handlicher 10,4-m-Wendekreis trotz fast 4,70 m Kombilänge.', ru: 'Малый радиус разворота (10,4 м) для почти 4,7-метрового универсала.' }
        },
        visibility: {
          specs: [
            { k: 'sightlines', v: { en: 'Large Side Glass · Long Rear Overhang', de: 'Große Seitenscheiben · Langes Kombi-Heck', ru: 'Большие боковые окна · Длинный свес' } },
            { k: 'parkingAids', v: { en: 'Rear Sensors Standard · 360° Area View Opt.', de: 'Parksensoren hinten Serie · 360°-Kamera opt.', ru: 'Задний парктроник в базе · Камеры 360° опция' } }
          ],
          note: { en: 'Rear parking camera is worth prioritizing because of the long Combi tailgate.', de: 'Rückfahrkamera empfiehlt sich wegen des langen Kombi-Hecks besonders in engen Parklücken.', ru: 'Камера заднего вида очень полезна на парковке из-за длинной кормы.' }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2022)' },
            { k: 'ncapBreakdown', v: '89% Adult · 84% Child' },
            { k: 'airbagsCount', v: { en: '7 Airbags (Incl. Central Front Airbag)', de: '7 Airbags (inkl. Zentralairbag vorn)', ru: '7 подушек (вкл. центральную)' } }
          ],
          note: { en: 'Updated 2022 Euro NCAP 5-star rating includes center airbag between front occupants.', de: 'Aktualisierte 5-Sterne-Wertung (2022) inklusive Mittenairbag zwischen den Vordersitzen.', ru: 'Обновлённые 5 звёзд Euro NCAP (2022) с центральной подушкой между передними креслами.' }
        },
        safetyTech: {
          specs: [
            { k: 'activeAssists', v: { en: '✓ Front Assist AEB · ✓ Lane Assist · ✓ Crew Protect', de: '✓ Front Assist · ✓ Spurhalteassistent · ✓ Insassenschutz', ru: '✓ Front Assist AEB · ✓ Удержание в полосе' } },
            { k: 'driverAssists', v: { en: 'Travel Assist 2.5 & Matrix LED Optional', de: 'Travel Assist 2.5 & Matrix-LED optional', ru: 'Travel Assist 2.5 и матричные фары (опция)' } }
          ],
          note: { en: 'Strong standard active safety suite; Matrix LED headlights offer class-leading night visibility.', de: 'Umfangreiche Serien-Assistenz; Matrix-LED-Scheinwerfer bieten überragende Nachtsicht.', ru: 'Богатый базовый набор систем; матричный свет отлично освещает загородные трассы.' }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,686 mm' },
            { k: 'rearLegHead', v: { en: 'Limousine-Like Kneeroom · Tall Combi Roof', de: 'Riesige Kniefreiheit · Hohes Kombi-Dach', ru: 'Огромный запас для ног · Высокий потолок' } }
          ],
          note: { en: 'Beats many mid-size D-segment wagons for rear knee clearance even behind tall drivers.', de: 'Übertrifft bei der Beinfreiheit im Fond selbst viele Mittelklasse-Kombis.', ru: 'По простору сзади превосходит многие универсалы классом выше.' }
        },
        isofixEntry: {
          specs: [
            { k: 'isofixAccess', v: { en: '✓ 2× Rear ISOFIX + 1× Front Passenger ISOFIX', de: '✓ 2× ISOFIX hinten + 1× Beifahrersitz', ru: '✓ 2× ISOFIX сзади + 1× на переднем кресле' } }
          ],
          note: { en: 'Wide rear door apertures and front-passenger ISOFIX make family child-seat duty effortless.', de: 'Große Türausschnitte und Beifahrer-ISOFIX machen den Familienalltag besonders leicht.', ru: 'Широкие проёмы и крепление ISOFIX спереди идеальны для семьи.' }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [
            { k: 'bootUpDown', v: '640 L / 1,700 L' },
            { k: 'loadSill', v: { en: '610 mm Low Flat Sill · Electric Tailgate Opt.', de: '610 mm niedrige Ladekante · E-Heckklappe opt.', ru: 'Низкий порог 610 мм · Электропривод (опция)' } }
          ],
          note: { en: '640 L seats-up capacity swallows bulky strollers, luggage, and dog crates with room to spare.', de: '640 Liter Normalvolumen schlucken Kinderwagen, Urlaubsgepäck oder Hundebox mühelos.', ru: '640 л под шторкой легко вмещают коляску, чемоданы и крупный груз.' }
        },
        seatUtility: {
          specs: [
            { k: 'foldingMech', v: { en: '60/40 Split + Boot Release Levers & Ski Hatch', de: '60/40 + Fernentriegelung & Durchlade', ru: '60/40 + рычаги в багажнике и лючок' } }
          ],
          note: { en: 'Double-sided boot mat, bag hooks, and optional variable floor create a flat load bay.', de: 'Wendematte, Taschenhaken und variabler Ladeboden schaffen eine ebene Ladefläche.', ru: 'Двусторонний коврик, крючки и двойной пол делают погрузку максимально удобной.' }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '545 kg' },
            { k: 'roofLoad', v: '75 kg' }
          ],
          note: { en: 'Generous payload and 75 kg roof load cover four adults plus holiday roof-box gear.', de: 'Hohe Zuladung und 75 kg Dachlast bieten reichlich Reserve für Familienurlaub mit Dachbox.', ru: 'Большая грузоподъёмность и 75 кг на крышу для семейных путешествий.' }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [
            { k: 'kerbWeight', v: '1,425–1,560 kg' },
            { k: 'handlingChar', v: { en: 'Stable, Light Steering · Comfort Bias', de: 'Ruhige Straßenlage · Komfortbetonte Lenkung', ru: 'Стабильный курс · Комфортная настройка' } }
          ],
          note: { en: 'Composed and predictable at autobahn speeds; prioritizes stability over hot-hatch sharpness.', de: 'Sehr spurtreu auf der Autobahn; klar auf Sicherheit und Komfort statt Sportlichkeit ausgelegt.', ru: 'Уверенно стоит на высокой скорости, делая ставку на стабильность и комфорт.' }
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
        octaviaGiantSpace: {
          en: 'You need maximum family & cargo space: A 640 L Combi boot and executive rear legroom beat rivals a full class above.',
          de: 'Du brauchst maximalen Platz für Familie & Gepäck: 640 L Kofferraum und riesige Beinfreiheit schlagen größere Klassen.',
          ru: 'Тебе нужен максимум пространства: Багажник 640 л и запас места сзади превосходят модели классом выше.'
        },
        octaviaTouchClimate: {
          en: 'You insist on physical climate dials: Heating and fan controls live inside the central touchscreen rather than rotary knobs.',
          de: 'Du bestehst auf physischen Drehreglern: Temperatur und Gebläse werden per Touch-Leiste und Bildschirm bedient.',
          ru: 'Тебе принципиальны обычные крутилки климата: Управление температурой здесь сенсорное.'
        },
        octaviaTdiTourer: {
          en: 'You haul heavy loads on motorways: 360 Nm diesel torque, 1,000+ km range, and 1,600–2,000 kg towing make long trips effortless.',
          de: 'Du fährst oft beladen auf der Autobahn: 360 Nm Durchzug, über 1.000 km Reichweite und bis zu 2.000 kg Anhängelast.',
          ru: 'Ты часто ездишь по трассе с грузом: Тяга 360 Н·м, запас хода свыше 1 000 км и прицеп до 2 000 кг.'
        },
        octaviaMildHybridCity: {
          en: 'You want smooth automatic city driving: 48V mild-hybrid coasting and quick petrol warm-up suit mixed suburban routes.',
          de: 'Du fährst gemischt in Stadt und Umland: 48V-Mildhybrid-Segeln und schneller Warmlauf passen ideal zum Alltag.',
          ru: 'Ты ездишь в смешанном ритме город/пригород: Мягкий гибрид 48V и быстрый прогрев удобны каждый день.'
        },
        octaviaDryDsgTraffic: {
          en: 'You crawl daily in heavy stop-and-go hills: Dry-clutch 7-DSG wears faster in creeping traffic than the wet-clutch 2.0 TDI box.',
          de: 'Du stehst täglich im Stop-and-Go am Berg: Das trockene 7-DSG verschleißt im Kriechverkehr schneller als das nasse DSG.',
          ru: 'Ты ежедневно стоишь в глухих пробках на подъёмах: Сухое сцепление 7-DSG изнашивается быстрее мокрого.'
        },
        octaviaSmallEngineLoaded: {
          en: 'You regularly tow or drive fully loaded at 150+ km/h: The 110–115 HP petrol units run out of breath when overtaking uphill.',
          de: 'Du fährst oft voll beladen oder schnell Autobahn: Den 110–115-PS-Benzinern fehlt am Berg die souveräne Reserve.',
          ru: 'Ты часто ездишь с полной загрузкой по трассе: Младшим моторам 110–115 л.с. не хватает запаса на затяжных обгонах.'
        },
        octaviaPhevHomeCharge: {
          en: 'You can charge overnight at home or work: 45–55 km real EV range covers daily commutes without burning fuel.',
          de: 'Du kannst zu Hause oder im Büro laden: 45–55 km reale E-Reichweite decken den Arbeitsweg rein elektrisch ab.',
          ru: 'У тебя есть розетка дома или на работе: Реальные 45–55 км на электротяге покрывают ежедневные поездки.'
        },
        octaviaPhevSmallerBoot: {
          en: 'You need the full 640 L under-floor boot: The iV hybrid battery raises the load floor to 490 L and omits spare-wheel space.',
          de: 'Du brauchst die vollen 640 Liter Kofferraum: Die iV-Batterie verkleinert das Volumen auf 490 L ohne Reserveradmulde.',
          ru: 'Тебе важен максимальный багажник 640 л: Батарея iV уменьшает объём до 490 л и лишает подполья.'
        },
        octaviaAwdAllWeather: {
          en: 'You live in alpine snow or tow a 1,700+ kg caravan: Haldex AWD and multi-link rear suspension add real all-weather grip.',
          de: 'Du fährst oft im Schnee oder ziehst schwere Anhänger: Haldex-Allrad und Mehrlenker-Hinterachse bieten maximalen Grip.',
          ru: 'Ты живёшь в снежном регионе или таскаешь прицеп: Полный привод Haldex и многорычажка дают уверенный зацеп.'
        },
        octaviaAwdFuelPenalty: {
          en: 'You prioritize minimum fuel bills: AWD hardware and 190 HP petrol thirst add ~2.0–2.5 L/100km over the 2.0 TDI.',
          de: 'Du achtest streng auf niedrige Spritkosten: Allrad und 190-PS-Benziner verbrauchen rund 2,0–2,5 L/100km mehr als der TDI.',
          ru: 'Ты ищешь минимальный расход: Полный привод и 190-сильный бензин расходуют на 2–2,5 л больше дизеля.'
        }
      }
    },
    buyerFitGroups: {
      'tdi-evo': {
        summary: {
          en: 'The benchmark European long-distance family estate: huge 640 L boot, 1,000+ km range, and rugged wet-clutch DSG.',
          de: 'Der Maßstab unter den Langstrecken-Kombis: 640 L Kofferraum, über 1.000 km Reichweite und robustes Nass-DSG.',
          ru: 'Эталонный семейный универсал для трассы: багажник 640 л, запас хода свыше 1 000 км и выносливая мокрая DSG.'
        },
        ideal: ['octaviaGiantSpace', 'octaviaTdiTourer', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'octaviaTouchClimate', 'octaviaAwdFuelPenalty']
      },
      'tsi-150': {
        summary: {
          en: 'Balanced all-rounder blending 640 L practicality with smooth 150 HP turbo-petrol refinement and low road tax.',
          de: 'Ausgewogener Allrounder mit 640 L Kofferraum, kultiviertem 150-PS-Turbobenziner und moderaten Fixkosten.',
          ru: 'Сбалансированный универсал: 640 л багажника, тихий турбомотор 150 л.с. и умеренные налоги.'
        },
        ideal: ['octaviaGiantSpace', 'octaviaMildHybridCity', 'globalPetrolCityZones'],
        skip: ['octaviaDryDsgTraffic', 'octaviaTouchClimate', 'octaviaSmallEngineLoaded']
      },
      'tsi-small': {
        summary: {
          en: 'Budget-friendly entry into Octavia IV space, ideal for calm city and regional commuting on light loads.',
          de: 'Preiswerter Einstieg in den riesigen Octavia-IV-Kombi für ruhige Stadt- und Überlandfahrten.',
          ru: 'Доступный вход в просторный кузов Octavia IV для спокойной езды по городу и пригороду.'
        },
        ideal: ['octaviaGiantSpace', 'globalPetrolCityZones', 'octaviaMildHybridCity'],
        skip: ['octaviaSmallEngineLoaded', 'octaviaDryDsgTraffic', 'octaviaTouchClimate']
      },
      'phev-iv': {
        summary: {
          en: 'Plug-in hybrid family tourer with 204 HP punch and silent electric commuting if plugged in daily.',
          de: 'Plug-in-Hybrid-Kombi mit 204 PS Systemleistung und leisem E-Pendeln bei täglichem Laden.',
          ru: 'Подзаряжаемый гибрид на 204 л.с. для тихих поездок по городу при наличии розетки.'
        },
        ideal: ['octaviaPhevHomeCharge', 'globalPetrolCityZones', 'octaviaMildHybridCity'],
        skip: ['octaviaPhevSmallerBoot', 'octaviaTouchClimate', 'octaviaSmallEngineLoaded']
      },
      'tsi-4x4': {
        summary: {
          en: 'Fast, all-weather grand tourer combining EA888 190 HP punch, Haldex AWD, and multi-link rear composure.',
          de: 'Souveräner Allwetter-Kombi mit kräftigem EA888-Benziner, Haldex-Allrad und Mehrlenker-Hinterachse.',
          ru: 'Быстрый всепогодный универсал с мотором EA888 (190 л.с.), полным приводом Haldex и многорычажкой.'
        },
        ideal: ['octaviaGiantSpace', 'octaviaAwdAllWeather', 'globalPetrolCityZones'],
        skip: ['octaviaAwdFuelPenalty', 'octaviaTouchClimate', 'octaviaPhevSmallerBoot']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized MQB Evo Shell — Watch Rear Brakes & Early Trim Rattles',
          strengths: ['12-year anti-perforation warranty and full underbody aero shielding keep corrosion minimal.'],
          watchouts: ['Rear brake discs corrode early on gentle city cars; check lower front wishbone bushes above 110,000 km.'],
          beforeYouBuy: ['Inspect rear brake disc faces for rust lipping and listen for clunks over speed bumps.']
        },
        de: {
          headline: 'Verzinkte MQB-Evo-Karosserie — Hintere Bremsen & Poltern prüfen',
          strengths: ['12 Jahre Durchrostungsgarantie und vollflächige Unterbodenverkleidung schützen zuverlässig vor Rost.'],
          watchouts: ['Hintere Bremsscheiben setzen bei wenig Last früh Flugrost an; Querlenkerlager ab 110 Tkm prüfen.'],
          beforeYouBuy: ['Tragbild der hinteren Bremsscheiben ansehen und bei Bodenwellen auf Fahrwerkspoltern achten.']
        },
        ru: {
          headline: 'Оцинкованный кузов MQB Evo — проверьте задние тормоза',
          strengths: ['12-летняя гарантия от коррозии и сплошная защита днища отлично берегут металл.'],
          watchouts: ['Задние тормозные диски быстро ржавеют при спокойной езде; проверьте сайлентблоки после 110 тыс. км.'],
          beforeYouBuy: ['Осмотрите зеркало задних дисков на коррозию и послушайте подвеску на лежачих полицейских.']
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Feature-Rich MQB Evo — Verify Infotainment & Travel Assist Updates',
          strengths: ['2024+ facelift MIB4 hardware and updated 2022+ software resolved early screen freezes.'],
          watchouts: ['2020–2021 MIB3 units suffered reboots, SOS eCall module faults, and capacitive steering-wheel sensor warnings.'],
          beforeYouBuy: ['Test infotainment responsiveness, wireless CarPlay/Android Auto, and ensure no SOS or Travel Assist warnings appear.']
        },
        de: {
          headline: 'Vernetzte MQB-Evo-Elektronik — Software-Stand & Lenkrad prüfen',
          strengths: ['Ab Facelift 2024 mit schnellerer MIB4-Hardware; neuere Softwarestände (ab 2022) laufen stabil.'],
          watchouts: ['Frühe 2020–2021er MIB3-Systeme zeigten Abstürze, SOS-Notruf-Fehler und Travel-Assist-Fehlalarme vom Lenkrad.'],
          beforeYouBuy: ['Infotainment, Rückfahrkamera und Assistenzsysteme auf der Probefahrt ohne Fehlermeldung testen.']
        },
        ru: {
          headline: 'Сложная электроника MQB Evo — проверьте прошивку MIB3 и руль',
          strengths: ['Рестайлинг 2024+ получил быструю систему MIB4, а обновления с 2022 года убрали большинство сбоев.'],
          watchouts: ['Ранние машины 2020–2021 гг. склонны к зависаниям MIB3, ошибкам модуля SOS и датчика рук на руле.'],
          beforeYouBuy: ['Проверьте скорость работы экрана, камеру и отсутствие ошибок SOS или Travel Assist на ходу.']
        }
      },
      interiorQualityFeatures: {
        en: {
          headline: 'Spacious Practical Cabin — Touchscreen Climate Takes Adjustment',
          strengths: ['Soft-touch dash materials, clever storage bins, and optional Ergo AGR massage seats feel a class above.'],
          watchouts: ['Pre-facelift climate touch slider is unlit at night; piano-black console trim scratches easily.'],
          beforeYouBuy: ['Check interior trim for piano-black scuffs and verify all USB-C ports and ambient lighting work.']
        },
        de: {
          headline: 'Hochwertiger Innenraum — Touch-Klima erfordert Eingewöhnung',
          strengths: ['Weiche Materialien, Simply-Clever-Details und optionale AGR-Sitze bieten Oberklasse-Flair.'],
          watchouts: ['Vor-Facelift-Touchslider sind nachts unbeleuchtet; Klavierlack-Mittelkonsole verkratzt leicht.'],
          beforeYouBuy: ['Mittelkonsole auf Kratzer prüfen und USB-C-Anschlüsse sowie Sitzheizung testen.']
        },
        ru: {
          headline: 'Продуманный салон — сенсорный климат требует привычки',
          strengths: ['Мягкая отделка, ниши Simply Clever и опциональные кресла AGR создают ощущение класса выше.'],
          watchouts: ['На дорестайлинге ползунки климата без подсветки; глянец на консоли легко царапается.'],
          beforeYouBuy: ['Осмотрите консоль на царапины и проверьте работу всех разъёмов USB-C и обогревов.']
        }
      },
      handlingAgility: {
        en: {
          headline: 'Multi-Link Rear + Haldex AWD — Planted All-Weather Traction',
          strengths: ['Independent multi-link rear axle and Haldex AWD add wet-road grip and rear-end composure over bumps.'],
          watchouts: ['Haldex pump gauze screen clogs if oil is never changed every 40,000–60,000 km.'],
          beforeYouBuy: ['Test tight full-lock U-turns for rear driveline binding and check Haldex service receipts.']
        },
        de: {
          headline: 'Mehrlenker-Hinterachse & Haldex-Allrad — Sicher bei jedem Wetter',
          strengths: ['Mehrlenkerachse und Haldex-System verbessern Traktion bei Nässe sowie den Federungskomfort hinten.'],
          watchouts: ['Haldex-Pumpensieb verstopft ohne regelmäßigen Ölwechsel alle 40.000–60.000 km.'],
          beforeYouBuy: ['Enge Kreisfahrt bei vollem Lenkeinschlag auf Verspannungen prüfen und Haldex-Service belegen lassen.']
        },
        ru: {
          headline: 'Многорычажка и полный привод Haldex — уверенность в любую погоду',
          strengths: ['Независимая задняя подвеска и муфта Haldex заметно улучшают зацеп и плавность хода.'],
          watchouts: ['Сетка насоса Haldex забивается без замены масла каждые 40–60 тыс. км.'],
          beforeYouBuy: ['Проверьте разворот с вывернутым рулём без рывков и наличие чеков по обслуживанию Haldex.']
        }
      }
    },
    dossierGroups: {
      'standard-chassis': ['buildQualityRust', 'electronicsReliability', 'interiorQualityFeatures'],
      'awd-chassis': ['buildQualityRust', 'electronicsReliability', 'interiorQualityFeatures', 'handlingAgility']
    },

    sharedGearboxes: {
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
                { k: 'fluidService', v: { en: 'DSG Oil & Filter (~120,000 km Factory / 60–80k Ideal)', de: 'DSG-Öl & Filter (~120.000 km Werk / 60–80 Tkm empfohlen)', ru: 'Масло и фильтр DSG (~120 тыс. км / реком. 60–80 тыс.)' } }
              ],
              note: { en: 'Strong wet-clutch DSG with broad 7th gear for quiet 130 km/h motorway cruising.', de: 'Standfestes Nass-DSG mit langem 7. Gang für niedrige Autobahndrehzahlen.', ru: 'Надёжный мокрый DSG с длинной 7-й передачей для тихой езды по трассе.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Wet-Clutch DQ381 DSG', 'Smooth & Durable'], de: ['Nass-DSG DQ381', 'Standfest & Sanft'], ru: ['Мокрый DQ381 DSG', 'Плавный и крепкий'] } }
        },
        dossier: {
          en: {
            headline: 'Tough Wet-Clutch DQ381 7-DSG — Halve the 120,000 km Oil Interval',
            strengths: ['Wet multi-plate clutches handle 360 Nm diesel torque cleanly without dry-clutch overheating.'],
            watchouts: ['VW specifies 120,000 km fluid intervals, but 60,000–80,000 km oil changes protect mechatronic pressure sensors.'],
            beforeYouBuy: ['Check smooth creeping from standstill in D and R and inspect for mechatronic fault history.']
          },
          de: {
            headline: 'Robustes Nass-DSG DQ381 — Ölwechsel alle 60–80 Tkm ratsam',
            strengths: ['Nasse Lamellenkupplungen verkraften 360 Nm souverän ohne Trockenkupplungs-Verschleiß.'],
            watchouts: ['Werksvorgabe 120.000 km ist lang — ein Ölwechsel bei 60–80 Tkm schützt die Mechatronik-Sensoren.'],
            beforeYouBuy: ['Sanftes Anrollen in D und R warmgefahren prüfen und nach Getriebe-Ölwechseln fragen.']
          },
          ru: {
            headline: 'Выносливый мокрый DSG DQ381 — меняйте масло каждые 60–80 тыс. км',
            strengths: ['Мокрое сцепление спокойно переваривает 360 Н·м и не перегревается в пробках.'],
            watchouts: ['Заводской регламент 120 тыс. км великоват — замена масла каждые 60–80 тыс. км бережёт мехатроник.'],
            beforeYouBuy: ['Проверьте плавность трогания в D и R на прогретой коробке и историю замены масла.']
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
        label: { en: '7-Speed Wet DSG (4x4)', de: '7-Gang-Nass-DSG (4x4)', ru: '7-ст. Мокрый DSG (4x4)' },
        shortLabel: { en: '7-DSG 4x4', de: '7-DSG 4x4', ru: '7-DSG 4x4' },
        subLabel: { en: 'DQ381-7A · Wet Dual-Clutch AWD', de: 'DQ381-7A · Nass-DSG Allrad', ru: 'DQ381-7A · Мокрый робот 4x4' },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet', driveline: '@awdHaldex' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ381-7A 7-Speed Wet DSG + Haldex AWD', de: 'VW DQ381-7A 7-Gang-Nass-DSG + Haldex-Allrad', ru: 'VW DQ381-7A 7-ст. Мокрый DSG + Haldex 4x4' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (420 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 420 Nm)', ru: '7 вперёд + задняя (до 420 Н·м)' } },
                { k: 'fluidService', v: { en: 'DSG Oil + Haldex Coupling Fluid (~60,000 km)', de: 'DSG-Öl + Haldex-Öl (~60.000 km)', ru: 'Масло DSG + масло муфты Haldex (~60 тыс. км)' } }
              ],
              note: { en: 'Pairs the tough wet-clutch DQ381 with automatic Haldex all-wheel drive and 2,000 kg towing.', de: 'Kombiniert das robuste Nass-DSG mit Haldex-Allrad für volle Traktion und bis zu 2.000 kg Anhängelast.', ru: 'Сочетает надёжный мокрый DSG с полным приводом Haldex и высокой тягой прицепа.' }
            },
            driveline: '@awdHaldex'
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Wet DQ381 + Haldex 4x4', 'Service Haldex Oil'], de: ['Nass-DSG + Haldex 4x4', 'Haldex-Öl beachten'], ru: ['Мокрый DSG + Haldex 4x4', 'ТО муфты Haldex'] } }
        },
        dossier: {
          en: {
            headline: 'DQ381 7-DSG + Haldex 4x4 — Service Both Fluids Regularly',
            strengths: ['Effortless wet-road and winter traction with up to 2,000 kg braked towing capacity.'],
            watchouts: ['Haldex coupling pump screen clogs without 50,000–60,000 km oil changes; extra rear-axle weight hurts economy.'],
            beforeYouBuy: ['Verify stamped Haldex coupling fluid service alongside DSG oil changes and test tight turns.']
          },
          de: {
            headline: 'DQ381-DSG + Haldex-Allrad — Beide Öle regelmäßig wechseln',
            strengths: ['Souveräne Traktion bei Nässe und Schnee sowie bis zu 2.000 kg Anhängelast.'],
            watchouts: ['Ohne Haldex-Ölwechsel alle 50–60 Tkm verstopft das Pumpensieb; höherer Verbrauch durch Allradtechnik.'],
            beforeYouBuy: ['Nachweise für Haldex- und DSG-Ölservice prüfen und enge Kurven auf Verspannungen testen.']
          },
          ru: {
            headline: 'DQ381 DSG + Haldex 4x4 — обслуживайте и коробку, и муфту',
            strengths: ['Отличный зацеп на снегу и мокром асфальте, плюс допуск на прицеп до 2 000 кг.'],
            watchouts: ['Без замены масла в Haldex каждые 50–60 тыс. км забивается сетка насоса.'],
            beforeYouBuy: ['Проверьте чеки на замену масла в DSG и Haldex и отсутствие толчков в поворотах.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km', de: '60.000 km', ru: '60 тыс. км' },
              action: { en: 'DQ381 DSG oil + Haldex AWD coupling fluid & screen clean', de: 'DQ381 DSG-Öl + Haldex-Ölwechsel mit Siebreinigung', ru: 'Замена масла DSG DQ381 и Haldex с чисткой сетки' },
              cost: '€420–€580'
            }
          ],
          critical: []
        }
      },
      'dq200-7dsg-etec': {
        category: 'automatic',
        label: { en: '7-Speed Dry DSG (e-TEC)', de: '7-Gang-Trocken-DSG (e-TEC)', ru: '7-ст. Сухой DSG (e-TEC)' },
        shortLabel: { en: '7-DSG', de: '7-DSG', ru: '7-DSG' },
        subLabel: { en: 'DQ200 · Dry Dual-Clutch 48V', de: 'DQ200 · Trocken-DSG 48V', ru: 'DQ200 · Сухой робот 48V' },
        specOverrides: { gearbox: '@dsg7Dry', clutchDmf: '@dualClutchDry', driveline: 'FWD · Open Diff' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ200 7-Speed Dry Dual-Clutch + 48V Coasting', de: 'VW DQ200 7-Gang-Trocken-DSG + 48V-Segeln', ru: 'VW DQ200 7-ст. Сухой DSG + 48V накат' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (250 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 250 Nm)', ru: '7 вперёд + задняя (до 250 Н·м)' } },
                { k: 'fluidService', v: { en: 'Dry Clutches · Separate Gear/Mechatronic Oils (~80,000 km Check)', de: 'Trockenkupplung · Getriebe-/Mechatroniköl (~80.000 km prüfen)', ru: 'Сухие сцепления · Раздельные масла (~80 тыс. км проверка)' } }
              ],
              note: { en: 'Crisp, efficient shifts with 48V engine-off coasting; dry clutches wear faster in heavy hill traffic.', de: 'Effiziente Schaltvorgänge mit 48V-Segelfunktion; Trockenkupplung altert im Stau schneller.', ru: 'Быстрые переключения и экономичный накат 48V; сухие сцепления быстрее устают в пробках.' }
            },
            clutchDmf: {
              specs: [
                { k: 'clutchType', v: { en: 'Dry Dual-Clutch Pack (LuK)', de: 'Trockene Doppelkupplung (LuK)', ru: 'Сухое двойное сцепление (LuK)' } },
                { k: 'lifespan', v: { en: '~120,000–170,000 km Mixed Use', de: '~120.000–170.000 km Mischbetrieb', ru: '~120–170 тыс. км в смешанном цикле' } }
              ],
              note: { en: 'Much improved over early 2010s DQ200s, though clutch pack replacement runs €1,200–€1,700.', de: 'Deutlich standfester als frühe DQ200, Kupplungstausch kostet dennoch ca. 1.200–1.700 €.', ru: 'Надёжнее ранних DQ200, но замена сцепления обходится в €1 200–1 700.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 7.4, badges: { en: ['Dry DQ200 + 48V e-TEC', 'Check Clutch Shudder'], de: ['Trocken-DSG + 48V e-TEC', 'Auf Anfahrruckeln achten'], ru: ['Сухой DQ200 + 48V', 'Проверить рывки на старте'] } }
        },
        dossier: {
          en: {
            headline: 'Efficient DQ200 7-DSG e-TEC — Great on Open Roads, Watch City Wear',
            strengths: ['Lightning-fast shifts and 48V mild-hybrid coasting cut real-world fuel use below the manual.'],
            watchouts: ['Dry dual-clutch packs wear faster in creeping hill traffic; mechatronic accumulator leaks can occur past 120,000 km.'],
            beforeYouBuy: ['Test gentle uphill creeping in 2nd gear for any clutch shudder and listen for metallic rattle over cobbles.']
          },
          de: {
            headline: 'Sparsames DQ200 7-DSG e-TEC — Top über Land, Stadtverkehr beachten',
            strengths: ['Schnelle Gangwechsel und 48V-Segelfunktion senken den Praxisverbrauch unter den Handschalter.'],
            watchouts: ['Trockenkupplungen verschleißen bei viel Stau am Berg schneller; Mechatronik-Druckspeicher ab 120 Tkm beobachten.'],
            beforeYouBuy: ['Sanftes Anrollen bergauf im 2. Gang auf Ruckeln prüfen und auf Rasseln über Kopfsteinpflaster achten.']
          },
          ru: {
            headline: 'Экономичный DQ200 7-DSG e-TEC — идеален на трассе, берегите в пробках',
            strengths: ['Быстрые переключения и накат 48V делают расход ниже, чем на механике.'],
            watchouts: ['В глухих пробках сухие сцепления изнашиваются быстрее; после 120 тыс. км возможна усталость мехатроника.'],
            beforeYouBuy: ['Проверьте плавный старт в горку без вибраций на 2-й передаче и отсутствие стуков на брусчатке.']
          }
        },
        repairGuideExtra: {
          routine: [],
          critical: [
            {
              when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' },
              action: { en: 'DQ200 dry dual-clutch pack & flywheel replacement', de: 'DQ200 Trockenkupplungssatz & ZMS erneuern', ru: 'Замена сухого сцепления и маховика DQ200' },
              cost: '€1,200–€1,700',
              risk: { en: 'Severe launch judder or loss of odd/even gears', de: 'Starkes Anfahrruckeln oder Ausfall einer Ganggruppe', ru: 'Сильные рывки при старте или пропадание передач' },
              damage: '€2,200+'
            }
          ]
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
                { k: 'architecture', v: { en: 'VW DQ400e 6-Speed Wet DSG + Integrated 85 kW E-Motor', de: 'VW DQ400e 6-Gang-Nass-DSG + integrierter 85-kW-E-Motor', ru: 'VW DQ400e 6-ст. Мокрый DSG + эл. мотор 85 кВт' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse + K0 Decoupler Clutch', de: '6 Vorwärts + Rückwärts + K0-Trennkupplung', ru: '6 вперёд + задняя + сцепление K0' } },
                { k: 'fluidService', v: { en: 'DQ400e DSG Fluid (~60,000 km)', de: 'DQ400e DSG-Öl (~60.000 km)', ru: 'Масло DSG DQ400e (~60 тыс. км)' } }
              ],
              note: { en: 'Dedicated PHEV wet-clutch gearbox housing the electric traction motor and decoupler clutch.', de: 'Spezielles PHEV-Nasskupplungsgetriebe mit integriertem E-Motor und Trennkupplung.', ru: 'Специальный мокрый гибридный робот со встроенным электромотором.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.0, badges: { en: ['Wet 6-DSG Hybrid Unit', 'Service Oil 60k km'], de: ['Nasses Hybrid-6-DSG', 'Ölwechsel 60 Tkm'], ru: ['Мокрый 6-DSG гибрид', 'ТО масла 60 тыс. км'] } }
        },
        dossier: {
          en: {
            headline: 'DQ400e 6-Speed Hybrid DSG — Smooth EV Integration, Strict 60k Oil Service',
            strengths: ['Seamless handoff between electric drive and petrol turbo under full throttle.'],
            watchouts: ['Complex K0 decoupler clutch and mechatronic unit make out-of-warranty repairs pricey.'],
            beforeYouBuy: ['Test EV-to-petrol kickdown transition and confirm 60,000 km DSG oil changes are stamped.']
          },
          de: {
            headline: 'DQ400e 6-Gang-Hybrid-DSG — Harmonie aus E-Antrieb & Verbrenner',
            strengths: ['Geschmeidiger Übergang zwischen reinem E-Fahren und Turbo-Boost beim Kickdown.'],
            watchouts: ['Komplexe K0-Trennkupplung und Mechatronik sind außerhalb der Garantie teuer.'],
            beforeYouBuy: ['Übergang vom E-Modus zum Benziner unter Last testen und 60.000-km-DSG-Service prüfen.']
          },
          ru: {
            headline: 'Гибридный DQ400e 6-DSG — плавный переход, строгий регламент 60 тыс. км',
            strengths: ['Незаметное подключение бензинового мотора к электротяге даже при резком ускорении.'],
            watchouts: ['Сложная муфта K0 и мехатроник дороги в ремонте после окончания гарантии.'],
            beforeYouBuy: ['Проверьте плавность подключения ДВС при кикдауне и отметки о замене масла раз в 60 тыс. км.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km', de: '60.000 km', ru: '60 тыс. км' },
              action: { en: 'DQ400e hybrid wet-DSG fluid & filter service', de: 'DQ400e Hybrid-DSG-Öl & Filter wechseln', ru: 'Замена масла и фильтра в гибридной DSG DQ400e' },
              cost: '€340–€480'
            }
          ],
          critical: []
        }
      },
      'mq350-6mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'MQ350-6F · 6-Speed Manual + DMF', de: 'MQ350-6F · 6-Gang-Schaltgetriebe + ZMS', ru: 'MQ350-6F · 6-ст. Механика + ДММ' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf', driveline: 'FWD · Open Diff' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW MQ350-6F Heavy-Duty 6-Speed Manual', de: 'VW MQ350-6F 6-Gang-Schaltgetriebe', ru: 'VW MQ350-6F Усиленная 6-ст. МКПП' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (350+ Nm Rated)', de: '6 Vorwärts + Rückwärts (350+ Nm)', ru: '6 вперёд + задняя (350+ Н·м)' } },
                { k: 'fluidService', v: { en: 'G 052 171 Gear Oil (~120,000 km)', de: 'Getriebeöl G 052 171 (~120.000 km)', ru: 'Масло МКПП G 052 171 (~120 тыс. км)' } }
              ],
              note: { en: 'Heavy-duty manual box built for high diesel torque with very low internal failure rates.', de: 'Kräftiges Schaltgetriebe für hohes Diesel-Drehmoment mit minimaler Defektquote.', ru: 'Усиленная механика под высокий крутящий момент дизеля с огромным ресурсом.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.6, badges: { en: ['Heavy-Duty MQ350 6-MT', 'Zero Mechatronic Risk'], de: ['Robustes MQ350 6-Gang', 'Kein Mechatronik-Risiko'], ru: ['Усиленная 6-МКПП MQ350', 'Без риска мехатроника'] } }
        },
        dossier: {
          en: {
            headline: 'Heavy-Duty MQ350 6-Speed Manual — Longest-Life Choice for 300,000+ km',
            strengths: ['Avoids dual-clutch mechatronic costs entirely while delivering crisp, mechanical shifts.'],
            watchouts: ['Dual-mass flywheel rattles at idle once past 170,000–210,000 km.'],
            beforeYouBuy: ['Listen for DMF chatter at idle with the clutch pedal released vs. depressed.']
          },
          de: {
            headline: 'Robustes MQ350 6-Gang — Langläufer ohne Mechatronik-Risiko',
            strengths: ['Vermeidet teure DSG-Mechatronik-Schäden komplett und bietet exakte Schaltwege.'],
            watchouts: ['Zweimassenschwungrad kann ab 170.000–210.000 km im Leerlauf klappern.'],
            beforeYouBuy: ['Leerlauf-Geräusche bei getretener und losgelassener Kupplung auf ZMS-Klappern prüfen.']
          },
          ru: {
            headline: 'Усиленная 6-МКПП MQ350 — выбор для пробегов за 300 тыс. км',
            strengths: ['Полностью исключает дорогие поломки робота и радует чёткими переключениями.'],
            watchouts: ['Двухмассовый маховик со временем изнашивается после 170–210 тыс. км.'],
            beforeYouBuy: ['Сравните звук на холостых с выжатым и отпущенным сцеплением на предмет стука ДММ.']
          }
        },
        repairGuideExtra: { routine: [], critical: [] }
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
              note: { en: 'Modern low-friction MQ281 manual engineered for low CO2 and light, accurate throws.', de: 'Reibungsarmes MQ281-Schaltgetriebe mit präzisem Schaltgefühl und hoher Effizienz.', ru: 'Современная 6-ст. механика MQ281 с низким трением и лёгким включением передач.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.5, badges: { en: ['Modern MQ281 6-MT', 'Low-Friction & Durable'], de: ['Modernes MQ281 6-Gang', 'Reibungsarm & Robust'], ru: ['Новая 6-МКПП MQ281', 'Надёжная и чёткая'] } }
        },
        dossier: {
          en: {
            headline: 'Modern MQ281 6-Speed Manual — Crisp Action & Low Running Costs',
            strengths: ['Light clutch effort, low internal drag, and zero dual-clutch maintenance bills.'],
            watchouts: ['Dual-mass flywheel wear after 160,000+ km of heavy city use.'],
            beforeYouBuy: ['Check smooth engagement across all 6 gears and clean clutch take-up without judder.']
          },
          de: {
            headline: 'Modernes MQ281 6-Gang — Leichtgängig & Sparsam',
            strengths: ['Geringe Bedienkräfte, hohe Effizienz und keine DSG-Wartungskosten.'],
            watchouts: ['ZMS-Verschleiß bei hoher Laufleistung (>160 Tkm) mit viel Stadtverkehr.'],
            beforeYouBuy: ['Alle 6 Gänge sauber durchschalten und ruckfreies Anfahren testen.']
          },
          ru: {
            headline: 'Современная 6-МКПП MQ281 — лёгкость и экономия на ТО',
            strengths: ['Мягкое сцепление, низкие потери и отсутствие расходов на обслуживание робота.'],
            watchouts: ['При пробегах за 160 тыс. км в городе возможен износ двухмассового маховика.'],
            beforeYouBuy: ['Проверьте чёткость включения всех 6 передач и плавность трогания.']
          }
        },
        repairGuideExtra: { routine: [], critical: [] }
      },
      'mq200-6mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'MQ200-6F · Single-Clutch Manual', de: 'MQ200-6F · Schaltgetriebe', ru: 'MQ200-6F · Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@singleClutch', driveline: 'FWD · Open Diff' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW MQ200-6F 6-Speed Synchronized Manual', de: 'VW MQ200-6F 6-Gang-Schaltgetriebe', ru: 'VW MQ200-6F 6-ст. синхрон. МКПП' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (200 Nm Rated)', de: '6 Vorwärts + Rückwärts (bis 200 Nm)', ru: '6 вперёд + задняя (до 200 Н·м)' } },
                { k: 'fluidService', v: { en: 'G 052 512 Gear Oil (~120,000 km)', de: 'Getriebeöl G 052 512 (~120.000 km)', ru: 'Масло G 052 512 (~120 тыс. км)' } }
              ],
              note: { en: 'Light single-clutch 6-speed box with cheap clutch replacement and proven longevity.', de: 'Leichtes 6-Gang-Getriebe ohne teures ZMS mit sehr günstigen Kupplungskosten.', ru: 'Лёгкая 6-ст. механика без дорогого ДММ и с доступной заменой сцепления.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.5, badges: { en: ['Simple MQ200 6-MT', 'Low Clutch Cost'], de: ['Simples MQ200 6-Gang', 'Günstige Kupplung'], ru: ['Простая 6-МКПП MQ200', 'Дешёвое сцепление'] } }
        },
        dossier: {
          en: {
            headline: 'Simple MQ200 6-Speed Manual — Lowest Transmission Upkeep in Lineup',
            strengths: ['Proven mechanical durability with inexpensive single-clutch replacement.'],
            watchouts: ['2nd-gear synchro can feel slightly notchy when dead cold.'],
            beforeYouBuy: ['Test cold 1st-to-2nd shift smoothness and listen for release-bearing noise.']
          },
          de: {
            headline: 'Schlichtes MQ200 6-Gang — Günstigste Getriebewartung',
            strengths: ['Sehr lange Lebensdauer und preiswerter Kupplungstausch ohne ZMS.'],
            watchouts: ['Der 2. Gang schaltet bei eiskaltem Öl mitunter minimal straffer.'],
            beforeYouBuy: ['Kalten Wechsel vom 1. in den 2. Gang testen und auf Ausrücklager-Geräusche achten.']
          },
          ru: {
            headline: 'Простая 6-МКПП MQ200 — минимальные траты на трансмиссию',
            strengths: ['Проверенная конструкция с недорогой заменой обычного сцепления.'],
            watchouts: ['На сильном морозе 2-я передача поначалу включается чуть туже.'],
            beforeYouBuy: ['Проверьте плавность переключения 1–2 на холодную и тишину выжимного подшипника.']
          }
        },
        repairGuideExtra: { routine: [], critical: [] }
      }
    },

    engines: [
      {
        id: '2.0-tdi-150',
        engineRef: 'vag-2.0-tdi-evo-150',
        defaultGearboxId: 'dq381-7dsg-fwd',
        gearboxes: [
          { id: 'dq381-7dsg-fwd', isDefault: true },
          {
            id: 'mq350-6mt',
            estUsedPrice: '€21,400',
            specOverrides: {
              sprint0100: '8.7 s',
              topSpeed: '225 km/h',
              realWorldFuel: '4.6–5.4 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.1, badges: { en: ['8.7s 0–100 km/h', '225 km/h Top'], de: ['8,7s 0–100 km/h', '225 km/h Spitze'], ru: ['8,7с до 100 км/ч', 'Макс. 225 км/ч'] } },
              efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '900+ km Tank Range'], de: ['4,6–5,4 L/100km', '900+ km Reichweite'], ru: ['4,6–5,4 л/100 км', 'Запас 900+ км'] } }
            }
          },
          {
            id: 'dq381-7dsg-awd',
            estUsedPrice: '€25,600',
            specOverrides: {
              sprint0100: '8.5 s',
              topSpeed: '220 km/h',
              realWorldFuel: '5.5–6.3 L/100km',
              towingBraked: '2,000 kg',
              suspensionWear: '@suspMultiLink'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.3, badges: { en: ['8.5s 0–100 km/h', 'AWD Launch Grip'], de: ['8,5s 0–100 km/h', 'Allrad-Traktion'], ru: ['8,5с до 100 км/ч', 'Полный привод'] } },
              efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km', 'AWD Penalty'], de: ['5,5–6,3 L/100km', 'Allrad-Aufschlag'], ru: ['5,5–6,3 л/100 км', 'Доплата за 4x4'] } }
            }
          }
        ],
        buyerFitGroup: 'tdi-evo',
        dossierGroup: 'standard-chassis',
        isDefault: true,
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '2.0 TDI • 150 HP',
        engineSubLabel: {
          en: '2.0L EA288 evo Turbo-Diesel (03/2020–Present) • 7-DSG / 6-MT • FWD / 4x4',
          de: '2.0L EA288 evo Turbodiesel (03/2020–Heute) • 7-DSG / 6-Gang • FWD / 4x4',
          ru: '2.0L EA288 evo Турбодизель (03/2020–н.в.) • 7-DSG / 6-МКПП • FWD / 4x4'
        },
        originalMsrp: { en: '€39,900 New', de: '39.900 € Neu', ru: '€39 900 новый' },
        estUsedPrice: '€22,800',
        perkLabel: { en: '360 Nm Tourer • 1,000+ km Range • Wet 7-DSG', de: '360 Nm Gleiter • 1.000+ km Reichweite • Nass-DSG', ru: '360 Н·м для трассы • Запас 1 000+ км • Мокрый DSG' },
        remarkablePositives: {
          en: [
            'Tough wet-clutch DQ381 7-DSG & 210k km belt',
            'Effortless 360 Nm torque & 8.6 s sprint',
            'Class-leading 640 L / 1,700 L Combi boot',
            'Quiet 67.5 dB cabin & 5-star Euro NCAP',
            '4.9–5.7 L/100km & strong fleet resale value'
          ],
          de: [
            'Robustes Nass-DSG DQ381 & 210-Tkm-Zahnriemen',
            'Souveräne 360 Nm Schubkraft & 8,6 s Sprint',
            'Riesiger 640 L / 1.700 L Kombi-Kofferraum',
            'Ruhige 67,5 dB Kabine & 5-Sterne Euro NCAP',
            '4,9–5,7 L/100km & hoher Flotten-Restwert'
          ],
          ru: [
            'Крепкий мокрый DQ381 7-DSG и ремень на 210 тыс. км',
            'Уверенная тяга 360 Н·м и разгон 8,6 с',
            'Огромный багажник 640 / 1 700 л',
            'Тихий салон 67,5 дБ и 5 звёзд Euro NCAP',
            'Расход 4,9–5,7 л/100 км и высокая ликвидность'
          ]
        },
        notableNegatives: {
          en: [
            'Twin-Dosing AdBlue & NOx sensors fail past 100k km',
            'Switchable coolant pump sleeve can stick & overheat',
            'Comfort-biased chassis dulls cornering agility',
            'Touchscreen climate sliders & early MIB3 glitches',
            'Higher diesel tax & 60k km DSG oil service'
          ],
          de: [
            'Twin-Dosing-AdBlue & NOx-Sensoren ab 100 Tkm anfällig',
            'Schaltbare Wasserpumpe kann klemmen & überhitzen',
            'Komfortbetontes Fahrwerk dämpft die Kurvenagilität',
            'Touch-Klimaslider & frühe MIB3-Software-Hänger',
            'Höhere Dieselsteuer & 60-Tkm-DSG-Ölservice'
          ],
          ru: [
            'Датчики AdBlue Twin-Dosing и NOx сбоят после 100 тыс. км',
            'Шторка управляемой помпы клинит до перегрева',
            'Комфортное шасси снижает азарт в поворотах',
            'Сенсорные ползунки климата и сбои ранней MIB3',
            'Выше дизельный налог и ТО DSG каждые 60 тыс. км'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0 TDI evo (150 HP)', de: '2.0 TDI evo (150 PS)', ru: '2.0 TDI evo (150 л.с.)' },
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '1,600 kg',
          sprint0100: '8.6 s',
          topSpeed: '224 km/h',
          realWorldFuel: '4.9–5.7 L/100km',
          tankRange: '45 L (~850 km)',
          euroNorm: 'Euro 6d (Twin-Dosing)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Wet-Clutch DQ381 DSG', 'Smooth & Durable'], de: ['Nass-DSG DQ381', 'Standfest & Sanft'], ru: ['Мокрый DQ381 DSG', 'Плавный и крепкий'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Galvanized MQB Evo', 'Check Rear Discs'], de: ['Verzinkter MQB Evo', 'Bremse hinten prüfen'], ru: ['Оцинкованный MQB Evo', 'Задние диски'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['Rich Tech Suite', 'Update Pre-FL MIB3'], de: ['Viele Assistenten', 'Vor-FL MIB3 updaten'], ru: ['Много ассистентов', 'Прошивка MIB3'] } },
          rideNoiseComfort: { score: 8.4, badges: { en: ['~67.5 dB Quiet Cruise', 'Supple Long Wheelbase'], de: ['~67,5 dB Leiser Gleiter', 'Langer Radstand'], ru: ['~67,5 дБ Тихий ход', 'Длинная база'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['Quality Cabin Trim', 'Touch Climate UI'], de: ['Wertige Materialien', 'Touch-Klima'], ru: ['Качественный салон', 'Сенсорный климат'] } },
          visibilityManeuverability: { score: 7.8, badges: { en: ['10.4m Turning Circle', 'Long 4.69m Tail'], de: ['10,4m Wendekreis', '4,69m Kombilänge'], ru: ['Разворот 10,4м', 'Длина 4,69м'] } },
          safetyProtection: { score: 8.9, badges: { en: ['5★ Euro NCAP (2022)', '7 Airbags + Center'], de: ['5★ Euro NCAP (2022)', '7 Airbags + Mitte'], ru: ['5★ Euro NCAP (2022)', '7 подушек + центр'] } },
          passengerSpaceErgonomics: { score: 9.2, badges: { en: ['Class-Best Rear Room', '3× ISOFIX Points'], de: ['Bestwert Beinfreiheit', '3× ISOFIX'], ru: ['Лидер по месту сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.5, badges: { en: ['640L / 1,700L Boot', 'Low 610mm Sill'], de: ['640L / 1.700L Kofferraum', '610mm Ladekante'], ru: ['Багажник 640 / 1700л', 'Порог 610 мм'] } },
          payloadTowing: { score: 8.0, badges: { en: ['1,600 kg (2,000 AWD)', '545 kg Payload'], de: ['1.600 kg (2.000 4x4)', '545 kg Zuladung'], ru: ['1 600 кг (2 000 4x4)', 'Нагрузка 545 кг'] } },
          accelerationOvertaking: { score: 7.3, badges: { en: ['8.6s 0–100 km/h', '224 km/h Top'], de: ['8,6s 0–100 km/h', '224 km/h Spitze'], ru: ['8,6с до 100 км/ч', 'Макс. 224 км/ч'] } },
          handlingAgility: { score: 7.4, badges: { en: ['Neutral & Composed', 'Comfort Bias'], de: ['Sicher & Spurtreu', 'Komfort-Abstimmung'], ru: ['Надёжное шасси', 'Комфортный уклон'] } },
          brakingPerformance: { score: 8.2, badges: { en: ['4× Discs · ~35.2m', 'Strong Pedal Feel'], de: ['4× Scheiben · ~35,2m', 'Gute Dosierung'], ru: ['4× диски · ~35,2м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km', '850+ km Range'], de: ['4,9–5,7 L/100km', '850+ km Reichweite'], ru: ['4,9–5,7 л/100 км', 'Запас 850+ км'] } },
          taxInsuranceNorm: { score: 6.9, badges: { en: ['Euro 6d Twin-Dosing', 'Moderate Diesel Tax'], de: ['Euro 6d Twin-Dosing', 'Mittlere Dieselsteuer'], ru: ['Euro 6d Twin-Dosing', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['210k km Belt Interval', 'DSG & AdBlue Upkeep'], de: ['210 Tkm Zahnriemen', 'DSG- & AdBlue-Pflege'], ru: ['Ремень 210 тыс. км', 'Уход за DSG и AdBlue'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' },
                  action: { en: 'Wet DQ381 DSG oil & filter change (plus Haldex oil on 4x4)', de: 'DQ381 Nass-DSG-Öl & Filter wechseln (bei 4x4 inkl. Haldex)', ru: 'Замена масла и фильтра DSG DQ381 (и Haldex на 4x4)' },
                  cost: '€320–€520'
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
          depreciationResale: { score: 9.6, badges: { en: ['High EU Fleet Demand', 'Strong Resale Value'], de: ['Sehr gefragter Kombi', 'Hoher Restwert'], ru: ['Высокий спрос в ЕС', 'Отличная ликвидность'] } }
        }
      },
      {
        id: '2.0-tdi-115',
        defaultGearboxId: 'mq281-6mt',
        gearboxes: [
          { id: 'mq281-6mt', isDefault: true },
          {
            id: 'dq381-7dsg-fwd',
            estUsedPrice: '€21,200',
            specOverrides: {
              sprint0100: '10.4 s',
              topSpeed: '205 km/h',
              realWorldFuel: '4.7–5.5 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.9, badges: { en: ['10.4s 0–100 km/h', '205 km/h Top'], de: ['10,4s 0–100 km/h', '205 km/h Spitze'], ru: ['10,4с до 100 км/ч', 'Макс. 205 км/ч'] } },
              efficiencyFuel: { score: 8.5, badges: { en: ['4.7–5.5 L/100km', '900+ km Tank Range'], de: ['4,7–5,5 L/100km', '900+ km Reichweite'], ru: ['4,7–5,5 л/100 км', 'Запас 900+ км'] } }
            }
          }
        ],
        buyerFitGroup: 'tdi-evo',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 115,
        drivetrain: 'FWD',
        engineBadge: '2.0 TDI • 115 HP',
        engineSubLabel: {
          en: '2.0L EA288 evo Turbo-Diesel (03/2020–Present) • 6-MT / 7-DSG • FWD',
          de: '2.0L EA288 evo Turbodiesel (03/2020–Heute) • 6-Gang / 7-DSG • FWD',
          ru: '2.0L EA288 evo Турбодизель (03/2020–н.в.) • 6-МКПП / 7-DSG • FWD'
        },
        originalMsrp: { en: '€34,500 New', de: '34.500 € Neu', ru: '€34 500 новый' },
        estUsedPrice: '€19,500',
        perkLabel: { en: '4.8 L/100km Fuel Sipper • 2.0L Detuned Longevity', de: '4,8 L/100km Sparmeister • Gedrosselter 2.0L', ru: 'Расход 4,8 л/100 км • Дефорсированный 2.0L' },
        remarkablePositives: {
          en: [
            'Detuned 2.0L EA288 evo runs low thermal stress',
            'Steady 300 Nm mid-range pull & crisp 6-MT',
            'Huge 640 L boot & 1,500 kg braked towing',
            'Tight 10.4 m turning circle & 5-star safety',
            'Lineup-best 4.4–5.2 L/100km & ~940 km range'
          ],
          de: [
            'Gedrosselter 2.0L EA288 evo läuft sehr materialschonend',
            'Solide 300 Nm Durchzugskraft & exakte 6-Gang-Schaltung',
            '640 L Kofferraum & 1.500 kg gebremste Anhängelast',
            'Handlicher 10,4-m-Wendekreis & 5-Sterne-Sicherheit',
            'Bestwert 4,4–5,2 L/100km & ~940 km Reichweite'
          ],
          ru: [
            'Дефорсированный 2.0L EA288 evo работает с запасом',
            'Ровная тяга 300 Н·м и чёткая 6-МКПП',
            'Багажник 640 л и прицеп до 1 500 кг',
            'Малый разворот 10,4 м и 5 звёзд безопасности',
            'Лучший расход 4,4–5,2 л/100 км и запас ~940 км'
          ]
        },
        notableNegatives: {
          en: [
            'AdBlue sensors & DPF dislike short urban hops',
            'Modest 10.3 s sprint when fully loaded',
            'Long 4.69 m Combi tail needs rear camera',
            'Touchscreen climate sliders replace physical dials',
            '210k km timing belt & coolant pump upkeep'
          ],
          de: [
            'AdBlue-Sensorik & DPF mögen keine Kurzstrecken',
            'Gemächliche 10,3 s Beschleunigung unter voller Beladung',
            'Langes 4,69-m-Heck verlangt nach Rückfahrkamera',
            'Touch-Klimaslider ersetzen klassische Drehregler',
            '210-Tkm-Zahnriemen & Wasserpumpe als Kostenpunkt'
          ],
          ru: [
            'Датчики AdBlue и DPF не любят короткие поездки',
            'Скромный разгон 10,3 с при полной загрузке',
            'Длинная корма 4,69 м требует камеры сзади',
            'Сенсорные ползунки климата вместо крутилок',
            'Расходы на ремень ГРМ (210 тыс. км) и помпу'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0 TDI evo (115 HP)', de: '2.0 TDI evo (115 PS)', ru: '2.0 TDI evo (115 л.с.)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '10.3 s',
          topSpeed: '206 km/h',
          peakTorque: '300 Nm @ 1,600 rpm',
          passingPunch: { en: 'Steady · Good Mid-Range Pull', de: 'Gleichmäßig · Solider Durchzug', ru: 'Ровная тяга на средних оборотах' },
          realWorldFuel: '4.4–5.2 L/100km',
          tankRange: '45 L (~940 km)',
          euroNorm: 'Euro 6d (Twin-Dosing)',
          taxInsurance: '@tierLowMod',
          timingDrive: '@belt',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.4,
            badges: { en: ['Detuned 2.0L EA288 evo', 'Low Thermal Stress'], de: ['Gedrosselter 2.0L EA288', 'Geringe Belastung'], ru: ['Дефорсированный 2.0L', 'Низкая нагрузка'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TDI evo (115) I4 Turbo-Diesel', de: '2.0 TDI evo (115) Reihenvierzylinder Turbodiesel', ru: '2.0 TDI evo (115) R4 Турбодизель' } },
                  { k: 'engineCode', v: 'DSUD / DTRD' },
                  { k: 'displacement', v: '1,968 cc · I4 Turbo-Diesel' },
                  { k: 'output', v: { en: '85 kW (115 HP)', de: '85 kW (115 PS)', ru: '85 кВт (115 л.с.)' } }
                ],
                note: { en: 'Replaces the older 1.6 TDI with a detuned 2.0L block running lower boost and cooler EGTs.', de: 'Ersetzt den alten 1.6 TDI durch einen langlebigen, gedrosselten 2.0L-Block.', ru: 'Заменил прежний 1.6 TDI: полноценный 2.0-литровый блок работает с большим запасом прочности.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Understressed 2.0L Fleet Diesel — Built for Ultra-Low Fuel Bills',
                strengths: ['Full 2.0L architecture at 115 HP puts minimal stress on turbo, clutch, and internals.'],
                watchouts: ['Twin-dosing AdBlue sensors and DPF still dislike short 5 km urban hops.'],
                beforeYouBuy: [
                  'Check for ex-fleet high-mileage history and verify timing belt or AdBlue sensor receipts.',
                  'Inspect coolant reservoir and water-pump area for pink seepage.',
                  'Test cold idle smoothness and clean acceleration without hesitation.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Oil service (15–20k km max) & AdBlue top-up', cost: '€200–€270', ifIgnored: 'Oil dilution from short-trip regens', damageCost: '€650+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Fuel filter, brake fluid & intake check', cost: '€240–€340', ifIgnored: 'Fuel-pump wear & rough cold idle', damageCost: '€1,100+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'AdBlue injector / NOx sensor & water pump check', cost: '€460–€820', ifIgnored: 'AdBlue lockout or coolant loss', damageCost: '€1,700–€2,900' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Wishbone bushes, rear discs & glow plugs', cost: '€540–€880', ifIgnored: 'Uneven tyre wear & MOT fail', damageCost: '€1,200+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + water pump replacement', cost: '€700–€1,000', ifIgnored: 'Timing belt failure', damageCost: '€3,400–€5,000' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF ash clean & clutch / flywheel kit', cost: '€1,050–€1,850', ifIgnored: 'DPF limp mode or clutch slip', damageCost: '€2,600–€4,000' }
                ]
              },
              de: {
                headline: 'Schonend gedrosselter 2.0 TDI — Gebaut für maximale Laufleistung',
                strengths: ['Voller 2.0-Liter-Block mit nur 115 PS schont Lader, Kupplung und Lager spürbar.'],
                watchouts: ['AdBlue-Dosierventile und DPF mögen weiterhin keine reinen 5-km-Kurzstrecken.'],
                beforeYouBuy: [
                  'Bei ehemaligen Flottenwagen Laufleistung und Wartungsnachweise lückenlos prüfen.',
                  'Rund um Wasserpumpe und Ausgleichsbehälter nach Kühlmittelspuren suchen.',
                  'Gleichmäßigen Kaltstart und saubere Gasannahme testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölservice (max. 15–20 Tkm) & AdBlue prüfen', cost: '200–270 €', ifIgnored: 'Ölverdünnung', damageCost: '650 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Kraftstofffilter & Bremsflüssigkeit', cost: '240–340 €', ifIgnored: 'Hochdruckpumpen-Verschleiß', damageCost: '1.100 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'AdBlue-Ventil / NOx-Sensor & Wasserpumpe prüfen', cost: '460–820 €', ifIgnored: 'AdBlue-Sperre oder Überhitzung', damageCost: '1.700–2.900 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Querlenkerlager, hintere Bremsen & Glühkerzen', cost: '540–880 €', ifIgnored: 'HU-Mangel', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemensatz + Wasserpumpe wechseln', cost: '700–1.000 €', ifIgnored: 'Zahnriemenriss', damageCost: '3.400–5.000 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Reinigung & Kupplung/ZMS', cost: '1.050–1.850 €', ifIgnored: 'Notlauf oder Kupplungsrutschen', damageCost: '2.600–4.000 €' }
                ]
              },
              ru: {
                headline: 'Ресурсный дизель 2.0 TDI (115 л.с.) — минимальный расход топлива',
                strengths: ['Крупный двухлитровый мотор на 115 л.с. работает в щадящем режиме без перегрузок.'],
                watchouts: ['Короткие городские поездки по 5 км по-прежнему вредны для сажевого фильтра и AdBlue.'],
                beforeYouBuy: [
                  'Проверьте сервисную историю на предмет пробега в корпоративном парке.',
                  'Осмотрите зону помпы и бачка антифриза на следы подтёков.',
                  'Оцените ровность работы на холодную и разгон без провалов.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла (15–20 тыс. км) и долив AdBlue', cost: '€200–270', ifIgnored: 'Разжижение масла', damageCost: '€650+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Топливный фильтр и тормозная жидкость', cost: '€240–340', ifIgnored: 'Износ ТНВД', damageCost: '€1 100+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Проверка AdBlue / NOx и помпы охлаждения', cost: '€460–820', ifIgnored: 'Блокировка AdBlue или перегрев', damageCost: '€1 700–2 900' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Сайлентблоки, задние тормоза и свечи накала', cost: '€540–880', ifIgnored: 'Провал техосмотра', damageCost: '€1 200+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Замена ремня ГРМ и помпы', cost: '€700–1 000', ifIgnored: 'Обрыв ремня ГРМ', damageCost: '€3 400–5 000' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Промывка DPF и замена сцепления с маховиком', cost: '€1 050–1 850', ifIgnored: 'Аварийный режим или пробуксовка', damageCost: '€2 600–4 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.5, badges: { en: ['Modern MQ281 6-MT', 'Low-Friction & Durable'], de: ['Modernes MQ281 6-Gang', 'Reibungsarm & Robust'], ru: ['Новая 6-МКПП MQ281', 'Надёжная и чёткая'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Galvanized MQB Evo', 'Check Rear Discs'], de: ['Verzinkter MQB Evo', 'Bremse hinten prüfen'], ru: ['Оцинкованный MQB Evo', 'Задние диски'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Simpler Fleet Spec', 'Update Pre-FL MIB3'], de: ['Schlichtere Ausstattung', 'Vor-FL MIB3 updaten'], ru: ['Проще комплектация', 'Прошивка MIB3'] } },
          rideNoiseComfort: { score: 8.3, badges: { en: ['~68.0 dB Quiet Cruise', 'Supple Long Wheelbase'], de: ['~68,0 dB Leiser Gleiter', 'Langer Radstand'], ru: ['~68,0 дБ Тихий ход', 'Длинная база'] } },
          interiorQualityFeatures: { score: 7.9, badges: { en: ['Quality Cabin Trim', 'Touch Climate UI'], de: ['Wertige Materialien', 'Touch-Klima'], ru: ['Качественный салон', 'Сенсорный климат'] } },
          visibilityManeuverability: { score: 7.8, badges: { en: ['10.4m Turning Circle', 'Long 4.69m Tail'], de: ['10,4m Wendekreis', '4,69m Kombilänge'], ru: ['Разворот 10,4м', 'Длина 4,69м'] } },
          safetyProtection: { score: 8.9, badges: { en: ['5★ Euro NCAP (2022)', '7 Airbags + Center'], de: ['5★ Euro NCAP (2022)', '7 Airbags + Mitte'], ru: ['5★ Euro NCAP (2022)', '7 подушек + центр'] } },
          passengerSpaceErgonomics: { score: 9.2, badges: { en: ['Class-Best Rear Room', '3× ISOFIX Points'], de: ['Bestwert Beinfreiheit', '3× ISOFIX'], ru: ['Лидер по месту сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.5, badges: { en: ['640L / 1,700L Boot', 'Low 610mm Sill'], de: ['640L / 1.700L Kofferraum', '610mm Ladekante'], ru: ['Багажник 640 / 1700л', 'Порог 610 мм'] } },
          payloadTowing: { score: 7.8, badges: { en: ['1,500 kg Towing', '545 kg Payload'], de: ['1.500 kg Zuglast', '545 kg Zuladung'], ru: ['Прицеп 1 500 кг', 'Нагрузка 545 кг'] } },
          accelerationOvertaking: { score: 6.0, badges: { en: ['10.3s 0–100 km/h', '206 km/h Top'], de: ['10,3s 0–100 km/h', '206 km/h Spitze'], ru: ['10,3с до 100 км/ч', 'Макс. 206 км/ч'] } },
          midRangeTorquePassing: { score: 7.6, badges: { en: ['300 Nm @ 1,600 rpm', 'Calm Highway Pull'], de: ['300 Nm ab 1.600 U/min', 'Solider Durchzug'], ru: ['300 Н·м с 1 600 об.', 'Спокойный обгон'] } },
          handlingAgility: { score: 7.4, badges: { en: ['Neutral & Composed', 'Lighter Nose'], de: ['Sicher & Spurtreu', 'Leichte Vorderachse'], ru: ['Надёжное шасси', 'Лёгкий передок'] } },
          brakingPerformance: { score: 8.2, badges: { en: ['4× Discs · ~35.4m', 'Easy Modulation'], de: ['4× Scheiben · ~35,4m', 'Sauber dosierbar'], ru: ['4× диски · ~35,4м', 'Плавное замедление'] } },
          efficiencyFuel: { score: 8.8, badges: { en: ['4.4–5.2 L/100km', '940 km Tank Range'], de: ['4,4–5,2 L/100km', '940 km Reichweite'], ru: ['4,4–5,2 л/100 км', 'Запас 940 км'] } },
          taxInsuranceNorm: { score: 7.2, badges: { en: ['Euro 6d Twin-Dosing', 'Lower Insurance Tier'], de: ['Euro 6d Twin-Dosing', 'Günstige Einstufung'], ru: ['Euro 6d Twin-Dosing', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 8.1,
            badges: { en: ['210k km Belt Interval', 'No DSG Oil Cost (MT)'], de: ['210 Tkm Zahnriemen', 'Kein DSG-Öl (MT)'], ru: ['Ремень 210 тыс. км', 'Экономия на МКПП'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '120,000 km', de: '120.000 km', ru: '120 000 км' },
                  action: { en: 'Manual transmission gear oil refresh', de: 'Schaltgetriebeöl wechseln', ru: 'Замена масла в МКПП' },
                  cost: '€150–€220'
                },
                {
                  when: { en: '210,000 km', de: '210.000 km', ru: '210 000 км' },
                  action: { en: 'Timing belt kit, tensioners & water pump replacement', de: 'Zahnriemensatz mit Spannrollen & Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ, роликов и помпы' },
                  cost: '€700–€1,000'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: { en: 'Twin-Dosing AdBlue injector / NOx sensor replacement', de: 'Twin-Dosing-AdBlue-Dosierventil / NOx-Sensor erneuern', ru: 'Замена форсунки AdBlue или датчика NOx' },
                  cost: '€460–€820',
                  risk: { en: 'AdBlue countdown preventing restart', de: 'AdBlue-Sperre verhindert Motorstart', ru: 'Блокировка запуска двигателя AdBlue' },
                  damage: '€1,500+'
                },
                {
                  when: { en: '110,000–155,000 km', de: '110.000–155.000 km', ru: '110–155 тыс. км' },
                  action: { en: 'Switchable coolant pump & thermostat housing', de: 'Schaltbare Wasserpumpe & Thermostatgehäuse', ru: 'Управляемая помпа и корпус термостата' },
                  cost: '€450–€740',
                  risk: { en: 'Coolant sleeve failure causing overheating', de: 'Überhitzung durch klemmende Regelhülse', ru: 'Перегрев из-за заклинивания шторки помпы' },
                  damage: '€1,800–€3,200'
                }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Steady Fleet Resale', 'Budget Entry Appeal'], de: ['Stabile Nachfrage', 'Günstiger Einstieg'], ru: ['Стабильный спрос', 'Доступный вход'] } }
        }
      },
      {
        id: '1.5-tsi-150',
        engineRef: 'vag-1.5-tsi-evo-150',
        defaultGearboxId: 'dq200-7dsg-etec',
        gearboxes: [
          { id: 'dq200-7dsg-etec', isDefault: true },
          {
            id: 'mq281-6mt',
            estUsedPrice: '€20,200',
            specOverrides: {
              sprint0100: '8.5 s',
              topSpeed: '226 km/h',
              realWorldFuel: '5.8–6.6 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.3, badges: { en: ['8.5s 0–100 km/h', '226 km/h Top'], de: ['8,5s 0–100 km/h', '226 km/h Spitze'], ru: ['8,5с до 100 км/ч', 'Макс. 226 км/ч'] } },
              efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', 'No 48V Coasting'], de: ['5,8–6,6 L/100km', 'Ohne 48V-Segeln'], ru: ['5,8–6,6 л/100 км', 'Без 48V наката'] } }
            }
          }
        ],
        buyerFitGroup: 'tsi-150',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '1.5 TSI • 150 HP',
        engineSubLabel: {
          en: '1.5L EA211 evo/evo2 Turbo (03/2020–Present) • 7-DSG e-TEC / 6-MT • FWD',
          de: '1.5L EA211 evo/evo2 Turbo (03/2020–Heute) • 7-DSG e-TEC / 6-Gang • FWD',
          ru: '1.5L EA211 evo/evo2 Турбо (03/2020–н.в.) • 7-DSG e-TEC / 6-МКПП • FWD'
        },
        originalMsrp: { en: '€36,800 New', de: '36.800 € Neu', ru: '€36 800 новый' },
        estUsedPrice: '€21,900',
        perkLabel: { en: '48V Mild-Hybrid Coasting • Refined & Quick', de: '48V-Mildhybrid Segeln • Laufruhig & Flink', ru: 'Мягкий гибрид 48V • Тихий и быстрый' },
        remarkablePositives: {
          en: [
            'No AdBlue or diesel DPF; fast winter warm-up',
            'Refined 150 HP punch & 8.6 s 0–100 km/h',
            '640 L / 1,700 L boot & 3× ISOFIX points',
            'Whisper-quiet petrol cabin & 5-star Euro NCAP',
            '48V coasting trims city fuel & low petrol tax'
          ],
          de: [
            'Ohne AdBlue oder DPF; schneller Warmlauf im Winter',
            'Kultivierte 150 PS & 8,6 s auf 100 km/h',
            '640 L / 1.700 L Kofferraum & 3× ISOFIX-Punkte',
            'Sehr ruhige Benziner-Kabine & 5-Sterne Euro NCAP',
            '48V-Segeln spart Stadtsprit & niedrige Steuer'
          ],
          ru: [
            'Без AdBlue и сажевого DPF; быстрый прогрев зимой',
            'Бодрые 150 л.с. и 8,6 с до 100 км/ч',
            'Багажник 640 / 1 700 л и 3× ISOFIX',
            'Очень тихий салон и 5 звёзд Euro NCAP',
            'Накат 48V снижает расход и налог невелик'
          ]
        },
        notableNegatives: {
          en: [
            'Dry-clutch DQ200 wears faster in steep stop-and-go',
            '48V starter-generator & plastic pump add repair risk',
            'Light front end lacks AWD traction in wet',
            'Touchscreen climate sliders & early MIB3 bugs',
            '5.6–6.4 L/100km trails diesel on long runs'
          ],
          de: [
            'Trockenes DQ200 verschleißt am Berg im Stau schneller',
            '48V-Startergenerator & Kunststoffpumpe erhöhen Reparaturrisiko',
            'Leichter Vorderwagen ohne Allrad-Traktion bei Nässe',
            'Touch-Klimaslider & frühe MIB3-Software-Bugs',
            '5,6–6,4 L/100km auf Langstrecke höher als Diesel'
          ],
          ru: [
            'Сухой DQ200 быстрее изнашивается в пробках на подъёмах',
            'Узел 48V и пластиковая помпа повышают риск ремонта',
            'Лёгкий передок буксует без 4x4 на мокрой дороге',
            'Сенсорные ползунки климата и баги ранней MIB3',
            'Расход 5,6–6,4 л/100 км выше дизеля на трассе'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5 TSI e-TEC (150 HP)', de: '1.5 TSI e-TEC (150 PS)', ru: '1.5 TSI e-TEC (150 л.с.)' },
          gearbox: '@dsg7Dry',
          clutchDmf: '@dualClutchDry',
          towingBraked: '1,500 kg',
          sprint0100: '8.6 s',
          topSpeed: '225 km/h',
          realWorldFuel: '5.6–6.4 L/100km',
          tankRange: '45 L (~750 km)',
          euroNorm: 'Euro 6d / 6e',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 7.4, badges: { en: ['Dry DQ200 + 48V e-TEC', 'Check Clutch Shudder'], de: ['Trocken-DSG + 48V e-TEC', 'Auf Anfahrruckeln achten'], ru: ['Сухой DQ200 + 48V', 'Проверить рывки на старте'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Galvanized MQB Evo', 'Check Rear Discs'], de: ['Verzinkter MQB Evo', 'Bremse hinten prüfen'], ru: ['Оцинкованный MQB Evo', 'Задние диски'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['48V Mild-Hybrid Bus', 'Update Pre-FL MIB3'], de: ['48V-Mildhybrid-Netz', 'Vor-FL MIB3 updaten'], ru: ['Бортсеть 48V', 'Прошивка MIB3'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['Very Quiet Petrol', 'Supple Long Wheelbase'], de: ['Sehr leiser Benziner', 'Langer Radstand'], ru: ['Очень тихий бензин', 'Длинная база'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['Quality Cabin Trim', 'Touch Climate UI'], de: ['Wertige Materialien', 'Touch-Klima'], ru: ['Качественный салон', 'Сенсорный климат'] } },
          visibilityManeuverability: { score: 7.8, badges: { en: ['10.4m Turning Circle', 'Long 4.69m Tail'], de: ['10,4m Wendekreis', '4,69m Kombilänge'], ru: ['Разворот 10,4м', 'Длина 4,69м'] } },
          safetyProtection: { score: 8.9, badges: { en: ['5★ Euro NCAP (2022)', '7 Airbags + Center'], de: ['5★ Euro NCAP (2022)', '7 Airbags + Mitte'], ru: ['5★ Euro NCAP (2022)', '7 подушек + центр'] } },
          passengerSpaceErgonomics: { score: 9.2, badges: { en: ['Class-Best Rear Room', '3× ISOFIX Points'], de: ['Bestwert Beinfreiheit', '3× ISOFIX'], ru: ['Лидер по месту сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.5, badges: { en: ['640L / 1,700L Boot', 'Low 610mm Sill'], de: ['640L / 1.700L Kofferraum', '610mm Ladekante'], ru: ['Багажник 640 / 1700л', 'Порог 610 мм'] } },
          payloadTowing: { score: 7.8, badges: { en: ['1,500 kg Towing', '545 kg Payload'], de: ['1.500 kg Zuglast', '545 kg Zuladung'], ru: ['Прицеп 1 500 кг', 'Нагрузка 545 кг'] } },
          accelerationOvertaking: { score: 7.3, badges: { en: ['8.6s 0–100 km/h', '225 km/h Top'], de: ['8,6s 0–100 km/h', '225 km/h Spitze'], ru: ['8,6с до 100 км/ч', 'Макс. 225 км/ч'] } },
          handlingAgility: { score: 7.6, badges: { en: ['Lighter Front End', 'Composed Balance'], de: ['Leichte Vorderachse', 'Sicheres Fahrverhalten'], ru: ['Лёгкий передок', 'Понятный баланс'] } },
          brakingPerformance: { score: 8.2, badges: { en: ['4× Discs · ~35.0m', 'Clean Pedal Bite'], de: ['4× Scheiben · ~35,0m', 'Gute Dosierung'], ru: ['4× диски · ~35,0м', 'Уверенный тормоз'] } },
          efficiencyFuel: { score: 7.6, badges: { en: ['5.6–6.4 L/100km', '48V Coasting'], de: ['5,6–6,4 L/100km', '48V-Segelfunktion'], ru: ['5,6–6,4 л/100 км', 'Накат 48V'] } },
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
          depreciationResale: { score: 9.6, badges: { en: ['Top Private Petrol Pick', 'Fast Resale'], de: ['Beliebtester Benziner', 'Schneller Wiederverkauf'], ru: ['Хит среди бензинов', 'Быстрая продажа'] } }
        }
      },
      {
        id: '1.5-tsi-115',
        defaultGearboxId: 'mq281-6mt',
        gearboxes: [
          { id: 'mq281-6mt', isDefault: true },
          {
            id: 'dq200-7dsg-etec',
            estUsedPrice: '€26,400',
            specOverrides: {
              sprint0100: '10.7 s',
              topSpeed: '203 km/h',
              realWorldFuel: '5.4–6.2 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.7, badges: { en: ['10.7s 0–100 km/h', '203 km/h Top'], de: ['10,7s 0–100 km/h', '203 km/h Spitze'], ru: ['10,7с до 100 км/ч', 'Макс. 203 км/ч'] } },
              efficiencyFuel: { score: 7.8, badges: { en: ['5.4–6.2 L/100km', '48V Coasting'], de: ['5,4–6,2 L/100km', '48V-Segelfunktion'], ru: ['5,4–6,2 л/100 км', 'Накат 48V'] } }
            }
          }
        ],
        buyerFitGroup: 'tsi-small',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 115,
        drivetrain: 'FWD',
        engineBadge: '1.5 TSI • 115 HP',
        engineSubLabel: {
          en: '1.5L EA211 evo2 Facelift Base (04/2024–Present) • 6-MT / 7-DSG • FWD',
          de: '1.5L EA211 evo2 Facelift-Basis (04/2024–Heute) • 6-Gang / 7-DSG • FWD',
          ru: '1.5L EA211 evo2 Рестайлинг База (04/2024–н.в.) • 6-МКПП / 7-DSG • FWD'
        },
        originalMsrp: { en: '€32,900 New', de: '32.900 € Neu', ru: '€32 900 новый' },
        estUsedPrice: '€24,500',
        perkLabel: { en: 'Facelift 4-Cyl Base • Replaces 1.0 TSI', de: 'Facelift-Vierzylinder • Ersetzt 1.0 TSI', ru: '4-цилиндровая база рестайлинга' },
        remarkablePositives: {
          en: [
            'Understressed 4-cyl 1.5L replaces 3-cyl 1.0 TSI',
            'Smooth 220 Nm pull & low-friction MQ281 6-MT',
            '640 L / 1,700 L boot & limousine rear legroom',
            '2024+ MIB4 13" screen & lit climate sliders',
            'Euro 6e compliance & low petrol tax/upkeep'
          ],
          de: [
            'Entspannter 1.5L-Vierzylinder ersetzt 3-Zyl. 1.0 TSI',
            'Ruhige 220 Nm & reibungsarmes MQ281 6-Gang-Getriebe',
            '640 L / 1.700 L Kofferraum & riesiger Fond',
            '2024+ MIB4 13"-Screen & beleuchtete Klimaslider',
            'Euro 6e & günstige Steuer & Versicherung'
          ],
          ru: [
            'Спокойная четвёрка 1.5 л вместо 3-цилиндрового 1.0 TSI',
            'Ровная тяга 220 Н·м и лёгкая 6-МКПП MQ281',
            'Багажник 640 / 1 700 л и огромный задний ряд',
            'Экран 13" MIB4 (2024+) и подсветка ползунков',
            'Стандарт Euro 6e и низкие налог с обслуживанием'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic thermostat housing still prone to seepage',
            'Modest 10.6 s sprint & 1,300 kg tow limit',
            'Long 4.69 m tail requires rear parking camera',
            'Touchscreen sliders still replace physical climate dials',
            '2024+ facelift models carry higher used prices'
          ],
          de: [
            'Kunststoff-Thermostatgehäuse neigt weiter zum Schwitzen',
            'Gemächliche 10,6 s Sprintzeit & 1.300 kg Anhängelast',
            'Langes 4,69-m-Heck braucht Rückfahrkamera',
            'Touch-Slider ersetzen weiterhin echte Drehregler',
            'Junge 2024+-Facelifts noch mit höherem Einstiegspreis'
          ],
          ru: [
            'Пластиковый корпус термостата склонен к течам',
            'Скромный разгон 10,6 с и прицеп до 1 300 кг',
            'Длинная корма 4,69 м требует камеры сзади',
            'Сенсорные ползунки всё ещё заменяют крутилки',
            'Свежие рестайлинги 2024+ стоят дороже на вторичке'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5 TSI evo2 (115 HP)', de: '1.5 TSI evo2 (115 PS)', ru: '1.5 TSI evo2 (115 л.с.)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,300 kg',
          sprint0100: '10.6 s',
          topSpeed: '203 km/h',
          peakTorque: '220 Nm @ 1,500 rpm',
          passingPunch: { en: 'Smooth · Needs Downshifts Loaded', de: 'Ruhig · Beladen Herunterschalten', ru: 'Ровная · С грузом нужна пониженная' },
          realWorldFuel: '5.6–6.4 L/100km',
          tankRange: '45 L (~750 km)',
          euroNorm: 'Euro 6e',
          taxInsurance: '@tierLow',
          timingDrive: '@belt',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.3,
            badges: { en: ['Detuned 4-Cyl EA211 evo2', 'Belt Drive'], de: ['Gedrosselter 4-Zyl. evo2', 'Zahnriemen'], ru: ['Дефорсир. 4-цил. evo2', 'Ремень ГРМ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.5 TSI evo2 (115) I4 Turbo', de: '1.5 TSI evo2 (115) Reihenvierzylinder Turbo', ru: '1.5 TSI evo2 (115) R4 Турбо' } },
                  { k: 'engineCode', v: 'DXDE' },
                  { k: 'displacement', v: '1,498 cc · I4 Turbo' },
                  { k: 'output', v: { en: '85 kW (115 HP)', de: '85 kW (115 PS)', ru: '85 кВт (115 л.с.)' } }
                ],
                note: { en: '2024+ facelift base engine: larger 1.5L four-cylinder detuned to 115 HP for smoother idle and Euro 6e compliance.', de: 'Facelift-Basismotor ab 2024: laufruhiger 1,5-Liter-Vierzylinder mit Euro 6e.', ru: 'Базовый мотор рестайлинга 2024+: тихий 4-цилиндровый 1.5L на 115 л.с. под Euro 6e.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Understressed 1.5 TSI evo2 Base — Smoother Upgrade Over Old 1.0 TSI',
                strengths: ['Four-cylinder balance and low boost pressure promise strong long-term mechanical durability.'],
                watchouts: ['Direct injection still benefits from 15,000 km oil changes to keep piston rings and intake valves clean.'],
                beforeYouBuy: [
                  'Verify factory warranty coverage on 2024+ examples and check recall/software campaign completion.',
                  'Inspect around the thermostat housing for coolant residue.',
                  'Test motorway acceleration to confirm 115 HP meets your overtaking expectations.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual 15,000 km oil service & cabin filter', cost: '€180–€240', ifIgnored: 'Intake varnish buildup', damageCost: '€500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs & brake fluid service', cost: '€210–€310', ifIgnored: 'Misfires under load', damageCost: '€650–€1,100' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Thermostat / water-pump housing & coolant flush', cost: '€460–€750', ifIgnored: 'Coolant seepage or overheat', damageCost: '€1,700–€2,900' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Clutch / flywheel or DSG check & front bushes', cost: '€650–€1,250', ifIgnored: 'Clutch slip or tyre wear', damageCost: '€1,400+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + tensioner & dampers', cost: '€620–€940', ifIgnored: 'Timing belt failure', damageCost: '€3,100–€4,600' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Intake valve clean & turbo actuator check', cost: '€650–€1,200', ifIgnored: 'Rough idle & power drop', damageCost: '€1,900–€3,200' }
                ]
              },
              de: {
                headline: 'Entspannter 1.5 TSI evo2 — Laufruhiger Ersatz für den 1.0 TSI',
                strengths: ['Vierzylinder-Laufruhe und geringer Ladedruck sprechen für hohe Langzeit-Haltbarkeit.'],
                watchouts: ['Direkteinspritzer profitiert von kurzen 15.000-km-Ölwechseln gegen Verkokung.'],
                beforeYouBuy: [
                  'Bei 2024+-Fahrzeugen Restgarantie und offene Software-Updates prüfen.',
                  'Thermostatgehäuse auf Kühlmittelspuren kontrollieren.',
                  'Autobahn-Durchzug bei voller Beladung selbst testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (15 Tkm) & Filter', cost: '180–240 €', ifIgnored: 'Ölkohleablagerung', damageCost: '500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '210–310 €', ifIgnored: 'Zündaussetzer', damageCost: '650–1.100 €' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Thermostat / Wasserpumpe & Kühlmittel', cost: '460–750 €', ifIgnored: 'Kühlmittelverlust', damageCost: '1.700–2.900 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Kupplung / ZMS & Querlenkerlager', cost: '650–1.250 €', ifIgnored: 'Kupplungsrutschen', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemensatz + Spanner', cost: '620–940 €', ifIgnored: 'Zahnriemenriss', damageCost: '3.100–4.600 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Einlassventile reinigen & Turbo prüfen', cost: '650–1.200 €', ifIgnored: 'Leistungsverlust', damageCost: '1.900–3.200 €' }
                ]
              },
              ru: {
                headline: 'Дефорсированный 1.5 TSI evo2 — тихая 4-цилиндровая база',
                strengths: ['Плавность четырёх цилиндров и умеренный наддув сулят долгий ресурс.'],
                watchouts: ['Прямой впрыск любит замену масла каждые 15 тыс. км для защиты колец и клапанов.'],
                beforeYouBuy: [
                  'Проверьте остаток заводской гарантии на машинах 2024+ года и наличие обновлений ПО.',
                  'Осмотрите корпус термостата на следы антифриза.',
                  'Оцените динамику разгона на трассе, чтобы убедиться, что 115 л.с. вам достаточно.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла (15 тыс. км) и фильтров', cost: '€180–240', ifIgnored: 'Нагар на клапанах', damageCost: '€500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи зажигания и тормозная жидкость', cost: '€210–310', ifIgnored: 'Пропуски зажигания', damageCost: '€650–1 100' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Корпус термостата / помпы и антифриз', cost: '€460–750', ifIgnored: 'Утечка антифриза', damageCost: '€1 700–2 900' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Сцепление / маховик и сайлентблоки', cost: '€650–1 250', ifIgnored: 'Пробуксовка сцепления', damageCost: '€1 400+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Замена комплекта ремня ГРМ', cost: '€620–940', ifIgnored: 'Обрыв ремня ГРМ', damageCost: '€3 100–4 600' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Чистка впуска и проверка актуатора турбины', cost: '€650–1 200', ifIgnored: 'Падение мощности', damageCost: '€1 900–3 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.5, badges: { en: ['Modern MQ281 6-MT', 'Low-Friction & Durable'], de: ['Modernes MQ281 6-Gang', 'Reibungsarm & Robust'], ru: ['Новая 6-МКПП MQ281', 'Надёжная и чёткая'] } },
          buildQualityRust: { score: 8.4, badges: { en: ['Facelift MQB Evo', '12yr Anti-Rust'], de: ['Facelift MQB Evo', '12 J. Rostgarantie'], ru: ['Рестайлинг MQB Evo', 'Гарантия 12 лет'] } },
          electronicsReliability: { score: 8.0, badges: { en: ['Updated MIB4 Screen', 'Smoother Software'], de: ['Neues MIB4-System', 'Stabile Software'], ru: ['Новая MIB4', 'Стабильное ПО'] } },
          rideNoiseComfort: { score: 8.5, badges: { en: ['4-Cyl Smoothness', 'Supple Ride'], de: ['4-Zyl.-Laufruhe', 'Komfortabel'], ru: ['Плавная четвёрка', 'Мягкий ход'] } },
          interiorQualityFeatures: { score: 8.2, badges: { en: ['2024+ 13" Display Opt.', 'Lit Climate Sliders'], de: ['2024+ 13"-Screen opt.', 'Beleuchtete Slider'], ru: ['Экран 13" с 2024 г.', 'Подсветка климата'] } },
          visibilityManeuverability: { score: 7.8, badges: { en: ['10.4m Turning Circle', 'Long 4.69m Tail'], de: ['10,4m Wendekreis', '4,69m Kombilänge'], ru: ['Разворот 10,4м', 'Длина 4,69м'] } },
          safetyProtection: { score: 9.0, badges: { en: ['5★ Euro NCAP (2022)', 'Updated 2024 Assists'], de: ['5★ Euro NCAP (2022)', '2024er Assistenten'], ru: ['5★ Euro NCAP (2022)', 'Ассистенты 2024'] } },
          passengerSpaceErgonomics: { score: 9.2, badges: { en: ['Class-Best Rear Room', '3× ISOFIX Points'], de: ['Bestwert Beinfreiheit', '3× ISOFIX'], ru: ['Лидер по месту сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.5, badges: { en: ['640L / 1,700L Boot', 'Low 610mm Sill'], de: ['640L / 1.700L Kofferraum', '610mm Ladekante'], ru: ['Багажник 640 / 1700л', 'Порог 610 мм'] } },
          payloadTowing: { score: 7.3, badges: { en: ['1,300 kg Towing', '545 kg Payload'], de: ['1.300 kg Zuglast', '545 kg Zuladung'], ru: ['Прицеп 1 300 кг', 'Нагрузка 545 кг'] } },
          accelerationOvertaking: { score: 5.8, badges: { en: ['10.6s 0–100 km/h', '203 km/h Top'], de: ['10,6s 0–100 km/h', '203 km/h Spitze'], ru: ['10,6с до 100 км/ч', 'Макс. 203 км/ч'] } },
          midRangeTorquePassing: { score: 6.2, badges: { en: ['220 Nm @ 1,500 rpm', 'Modest Overtaking'], de: ['220 Nm ab 1.500 U/min', 'Gemächlicher Durchzug'], ru: ['220 Н·м с 1 500 об.', 'Спокойный обгон'] } },
          handlingAgility: { score: 7.6, badges: { en: ['Lighter Front End', 'Composed Balance'], de: ['Leichte Vorderachse', 'Sicheres Fahrverhalten'], ru: ['Лёгкий передок', 'Понятный баланс'] } },
          brakingPerformance: { score: 8.2, badges: { en: ['4× Discs · ~35.4m', 'Easy Modulation'], de: ['4× Scheiben · ~35,4m', 'Gut dosierbar'], ru: ['4× диски · ~35,4м', 'Плавный тормоз'] } },
          efficiencyFuel: { score: 7.6, badges: { en: ['5.6–6.4 L/100km', '750 km Range'], de: ['5,6–6,4 L/100km', '750 km Reichweite'], ru: ['5,6–6,4 л/100 км', 'Запас 750 км'] } },
          taxInsuranceNorm: { score: 8.2, badges: { en: ['Euro 6e Petrol', 'Low Tax & Insurance'], de: ['Euro 6e Benziner', 'Günstige Einstufung'], ru: ['Euro 6e Бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 8.4,
            badges: { en: ['Simple 6-MT Upkeep', '210k km Belt Interval'], de: ['Günstiger 6-Gang', '210 Tkm Zahnriemen'], ru: ['Простая 6-МКПП', 'Ремень 210 тыс. км'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' },
                  action: { en: 'Iridium spark plugs & brake fluid flush', de: 'Zündkerzen & Bremsflüssigkeit wechseln', ru: 'Замена свечей и тормозной жидкости' },
                  cost: '€210–€310'
                },
                {
                  when: { en: '180,000–210,000 km', de: '180.000–210.000 km', ru: '180–210 тыс. км' },
                  action: { en: 'Timing belt kit & tensioner replacement', de: 'Zahnriemensatz mit Spannrollen erneuern', ru: 'Замена комплекта ремня ГРМ и роликов' },
                  cost: '€620–€940'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: { en: 'Plastic thermostat / water-pump housing', de: 'Thermostat- und Wasserpumpen-Gehäuse', ru: 'Корпус термостата и помпы' },
                  cost: '€460–€750',
                  risk: { en: 'Coolant seepage causing overheating', de: 'Kühlmittelverlust bis Überhitzung', ru: 'Утечка антифриза и перегрев' },
                  damage: '€1,700–€2,900'
                },
                {
                  when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' },
                  action: { en: 'DQ200 dry dual-clutch pack (optional DSG)', de: 'DQ200-Trockenkupplung (falls DSG gewählt)', ru: 'Сухое сцепление DQ200 (для версии DSG)' },
                  cost: '€1,200–€1,700',
                  risk: { en: 'Launch judder or odd/even gear loss', de: 'Anfahrruckeln oder Gangausfall', ru: 'Рывки на старте или потеря передач' },
                  damage: '€2,200+'
                }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Fresh Facelift Spec', 'Strong Private Demand'], de: ['Aktuelles Facelift', 'Gute Nachfrage'], ru: ['Свежий рестайлинг', 'Высокий спрос'] } }
        }
      },
      {
        id: '1.0-tsi-110',
        defaultGearboxId: 'mq200-6mt',
        gearboxes: [
          { id: 'mq200-6mt', isDefault: true },
          {
            id: 'dq200-7dsg-etec',
            estUsedPrice: '€18,800',
            specOverrides: {
              sprint0100: '10.6 s',
              topSpeed: '202 km/h',
              realWorldFuel: '5.3–6.1 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.8, badges: { en: ['10.6s 0–100 km/h', '48V Launch Assist'], de: ['10,6s 0–100 km/h', '48V-Anfahrhilfe'], ru: ['10,6с до 100 км/ч', 'Помощь 48V'] } },
              efficiencyFuel: { score: 7.9, badges: { en: ['5.3–6.1 L/100km', '48V Coasting'], de: ['5,3–6,1 L/100km', '48V-Segelfunktion'], ru: ['5,3–6,1 л/100 км', 'Накат 48V'] } }
            }
          }
        ],
        buyerFitGroup: 'tsi-small',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 110,
        drivetrain: 'FWD',
        engineBadge: '1.0 TSI • 110 HP',
        engineSubLabel: {
          en: '1.0L EA211 evo 3-Cyl Turbo (07/2020–03/2024) • 6-MT / 7-DSG • FWD',
          de: '1.0L EA211 evo Dreizylinder-Turbo (07/2020–03/2024) • 6-Gang / 7-DSG • FWD',
          ru: '1.0L EA211 evo 3-цил. Турбо (07/2020–03/2024) • 6-МКПП / 7-DSG • FWD'
        },
        originalMsrp: { en: '€28,900 New', de: '28.900 € Neu', ru: '€28 900 новый' },
        estUsedPrice: '€17,200',
        perkLabel: { en: 'Lowest Entry Price • 5.9 L/100km • No DMF (MT)', de: 'Günstigster Einstieg • 5,9 L/100km • Kein ZMS', ru: 'Самый доступный вход • 5,9 л/100 км • Без ДММ' },
        remarkablePositives: {
          en: [
            'Simple MQ200 6-MT with no dual-mass flywheel',
            'Light nose feels nimble around tight city streets',
            'Full 640 L / 1,700 L boot & 3× ISOFIX',
            'Tight 10.4 m turning circle & 5-star safety',
            'Cheapest entry price (€17,200) & 5.5–6.3 L/100km'
          ],
          de: [
            'Einfaches MQ200 6-Gang-Getriebe ohne ZMS-Verschleißteil',
            'Leichte Vorderachse wirkt im Stadtverkehr angenehm agil',
            'Voller 640 L / 1.700 L Kofferraum & 3× ISOFIX',
            'Handlicher 10,4-m-Wendekreis & 5-Sterne-Sicherheit',
            'Günstigster Einstieg (17.200 €) & 5,5–6,3 L/100km'
          ],
          ru: [
            'Простая 6-МКПП MQ200 без двухмассового маховика',
            'Лёгкий передок делает авто юрким в городе',
            'Полный багажник 640 / 1 700 л и 3× ISOFIX',
            'Малый разворот 10,4 м и 5 звёзд безопасности',
            'Минимальная цена (€17 200) и 5,5–6,3 л/100 км'
          ]
        },
        notableNegatives: {
          en: [
            'Early 2020–2021 MIB3 infotainment & eCall glitches',
            '3-cylinder thrum & sluggish 10.9 s loaded sprint',
            '1,300 kg towing limit trails 2.0 TDI models',
            'Touch climate sliders & coarser 3-cyl idle',
            'Smaller 1.0L works harder on fast motorways'
          ],
          de: [
            'Frühe 2020–2021er MIB3- & eCall-Software-Probleme',
            'Dreizylinder-Brummen & zähe 10,9 s unter Vollast',
            '1.300 kg Anhängelast klar unter den 2.0-TDI-Werten',
            'Touch-Klimaslider & rauerer Dreizylinder-Leerlauf',
            'Kleiner 1.0L-Motor dreht auf der Autobahn höher'
          ],
          ru: [
            'Сбои ранней мультимедиа MIB3 и модуля eCall (2020–2021)',
            'Звук 3 цилиндров и вялый разгон 10,9 с с грузом',
            'Прицеп лишь 1 300 кг против версий 2.0 TDI',
            'Сенсорный климат и вибрации 3-цилиндрового холостого хода',
            'Маленький мотор 1.0 л сильнее нагружен на трассе'
          ]
        },
        specOverrides: {
          engineName: { en: '1.0 TSI evo (110 HP)', de: '1.0 TSI evo (110 PS)', ru: '1.0 TSI evo (110 л.с.)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,300 kg',
          sprint0100: '10.9 s',
          topSpeed: '201 km/h',
          peakTorque: '200 Nm @ 2,000 rpm',
          passingPunch: { en: 'Light · Needs Downshifts Loaded', de: 'Leichtfüßig · Beladen Schalten', ru: 'Лёгкий · С грузом крутить' },
          realWorldFuel: '5.5–6.3 L/100km',
          tankRange: '45 L (~760 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@belt',
          serviceWear: '@tierVeryLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['Proven 1.0L EA211 Belt', 'Simple 3-Cyl Layout'], de: ['Bewährter 1.0L Zahnriemen', 'Simpler Dreizylinder'], ru: ['Проверенный 1.0L Ремень', 'Простой 3-цил. блок'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.0 TSI evo (110) I3 Turbo', de: '1.0 TSI evo (110) Dreizylinder-Turbo', ru: '1.0 TSI evo (110) R3 Турбо' } },
                  { k: 'engineCode', v: 'DLAA' },
                  { k: 'displacement', v: '999 cc · I3 Turbo' },
                  { k: 'output', v: { en: '81 kW (110 HP)', de: '81 kW (110 PS)', ru: '81 кВт (110 л.с.)' } }
                ],
                note: { en: 'Surprisingly durable 999 cc belt-driven triple; avoids complex cylinder deactivation hardware.', de: 'Überraschend robuster 1.0L-Zahnriemen-Dreizylinder ohne komplexe Zylinderabschaltung.', ru: 'Удивительно живучий литровый турбомотор с ремнём ГРМ и без отключения цилиндров.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Frugal 1.0 TSI Triple — Tougher Than Its Displacement Suggests',
                strengths: ['Toothed timing belt and lack of cylinder deactivation keep maintenance simpler than 1.5 TSI.'],
                watchouts: ['Small engine works harder in a 1.4-ton estate; keep oil fresh at 12,000–15,000 km.'],
                beforeYouBuy: [
                  'Listen for smooth 3-cylinder idle without excessive engine-mount vibration.',
                  'Check for coolant seepage around the thermostat housing.',
                  'Test motorway overtaking with passengers to ensure 110 HP feels adequate.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Oil & filter change (12–15k km) + air filter', cost: '€160–€220', ifIgnored: 'Turbo oil coking', damageCost: '€700+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: '3× iridium spark plugs & brake fluid', cost: '€180–€260', ifIgnored: 'Misfires under boost', damageCost: '€550–€950' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Thermostat housing / water pump & engine mounts', cost: '€420–€720', ifIgnored: 'Coolant loss or cabin vibration', damageCost: '€1,600–€2,600' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Single-clutch kit (MT) or DQ200 clutch (DSG)', cost: '€550–€1,450', ifIgnored: 'Clutch slip', damageCost: '€1,600+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + tensioner & rear dampers', cost: '€580–€880', ifIgnored: 'Timing belt failure', damageCost: '€2,800–€4,200' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Turbocharger wastegate & intake carbon clean', cost: '€650–€1,150', ifIgnored: 'Boost loss', damageCost: '€1,800–€2,900' }
                ]
              },
              de: {
                headline: 'Sparsamer 1.0 TSI — Robuster als der kleine Hubraum vermuten lässt',
                strengths: ['Zahnriemen und Verzicht auf Zylinderabschaltung machen ihn wartungsfreundlicher als gedacht.'],
                watchouts: ['Kleiner Hubraum muss im Kombi mehr arbeiten — Ölwechsel alle 12–15 Tkm einhalten.'],
                beforeYouBuy: [
                  'Leerlauf auf normale Dreizylinder-Ruhe ohne ausgeprägte Motorlager-Vibration prüfen.',
                  'Thermostatgehäuse auf Kühlmittelspuren kontrollieren.',
                  'Überholvorgang auf der Landstraße testen, ob 110 PS genügen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel (12–15 Tkm) & Luftfilter', cost: '160–220 €', ifIgnored: 'Verkokung am Turbolader', damageCost: '700 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: '3× Zündkerzen & Bremsflüssigkeit', cost: '180–260 €', ifIgnored: 'Zündaussetzer', damageCost: '550–950 €' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Thermostat / Wasserpumpe & Motorlager', cost: '420–720 €', ifIgnored: 'Kühlmittelverlust oder Brummen', damageCost: '1.600–2.600 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Kupplung (MT) oder DQ200-Kupplung (DSG)', cost: '550–1.450 €', ifIgnored: 'Durchrutschende Kupplung', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemensatz + Spanner', cost: '580–880 €', ifIgnored: 'Zahnriemenriss', damageCost: '2.800–4.200 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Turbolader-Gestänge & Einlassreinigung', cost: '650–1.150 €', ifIgnored: 'Ladedruckverlust', damageCost: '1.800–2.900 €' }
                ]
              },
              ru: {
                headline: 'Экономичный 1.0 TSI — крепче, чем кажется по объёму',
                strengths: ['Ремень ГРМ и отсутствие отключения цилиндров делают его проще в обслуживании.'],
                watchouts: ['Литр трудится в крупном универсале — меняйте масло каждые 12–15 тыс. км.'],
                beforeYouBuy: [
                  'Проверьте отсутствие лишней вибрации от опор двигателя на холостых.',
                  'Осмотрите корпус термостата на следы антифриза.',
                  'Оцените динамику с пассажирами: хватит ли 110 л.с. для ваших маршрутов.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла (12–15 тыс. км) и фильтров', cost: '€160–220', ifIgnored: 'Коксование турбины', damageCost: '€700+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: '3 свечи зажигания и тормозная жидкость', cost: '€180–260', ifIgnored: 'Пропуски зажигания', damageCost: '€550–950' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Термостат / помпа и подушки двигателя', cost: '€420–720', ifIgnored: 'Утечка антифриза или вибрации', damageCost: '€1 600–2 600' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Сцепление (МКПП) или блок сцеплений DQ200', cost: '€550–1 450', ifIgnored: 'Пробуксовка сцепления', damageCost: '€1 600+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Замена комплекта ремня ГРМ', cost: '€580–880', ifIgnored: 'Обрыв ремня ГРМ', damageCost: '€2 800–4 200' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Ревизия турбины и чистка впуска', cost: '€650–1 150', ifIgnored: 'Потеря тяги', damageCost: '€1 800–2 900' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.5, badges: { en: ['Simple MQ200 6-MT', 'Low Clutch Cost'], de: ['Simples MQ200 6-Gang', 'Günstige Kupplung'], ru: ['Простая 6-МКПП MQ200', 'Дешёвое сцепление'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Galvanized MQB Evo', 'Check Rear Discs'], de: ['Verzinkter MQB Evo', 'Bremse hinten prüfen'], ru: ['Оцинкованный MQB Evo', 'Задние диски'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Fewer Sensors', 'Update Pre-FL MIB3'], de: ['Weniger Extras', 'Vor-FL MIB3 updaten'], ru: ['Проще оснащение', 'Прошивка MIB3'] } },
          rideNoiseComfort: { score: 8.1, badges: { en: ['3-Cyl Thrum Under Load', 'Supple Ride'], de: ['3-Zyl.-Klang unter Last', 'Komfortabel'], ru: ['Звук 3 цил. под газом', 'Мягкий ход'] } },
          interiorQualityFeatures: { score: 7.7, badges: { en: ['Practical Base Trim', 'Touch Climate UI'], de: ['Solide Basis-Optik', 'Touch-Klima'], ru: ['Практичная база', 'Сенсорный климат'] } },
          visibilityManeuverability: { score: 7.8, badges: { en: ['10.4m Turning Circle', 'Long 4.69m Tail'], de: ['10,4m Wendekreis', '4,69m Kombilänge'], ru: ['Разворот 10,4м', 'Длина 4,69м'] } },
          safetyProtection: { score: 8.9, badges: { en: ['5★ Euro NCAP (2022)', '7 Airbags + Center'], de: ['5★ Euro NCAP (2022)', '7 Airbags + Mitte'], ru: ['5★ Euro NCAP (2022)', '7 подушек + центр'] } },
          passengerSpaceErgonomics: { score: 9.2, badges: { en: ['Class-Best Rear Room', '3× ISOFIX Points'], de: ['Bestwert Beinfreiheit', '3× ISOFIX'], ru: ['Лидер по месту сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.5, badges: { en: ['640L / 1,700L Boot', 'Low 610mm Sill'], de: ['640L / 1.700L Kofferraum', '610mm Ladekante'], ru: ['Багажник 640 / 1700л', 'Порог 610 мм'] } },
          payloadTowing: { score: 7.3, badges: { en: ['1,300 kg Towing', '545 kg Payload'], de: ['1.300 kg Zuglast', '545 kg Zuladung'], ru: ['Прицеп 1 300 кг', 'Нагрузка 545 кг'] } },
          accelerationOvertaking: { score: 5.5, badges: { en: ['10.9s 0–100 km/h', '201 km/h Top'], de: ['10,9s 0–100 km/h', '201 km/h Spitze'], ru: ['10,9с до 100 км/ч', 'Макс. 201 км/ч'] } },
          midRangeTorquePassing: { score: 5.9, badges: { en: ['200 Nm @ 2,000 rpm', 'Needs Downshifts'], de: ['200 Nm ab 2.000 U/min', 'Braucht Drehzahl'], ru: ['200 Н·м с 2 000 об.', 'Нужно крутить'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Lightest Front Axle', 'Agile Turn-In'], de: ['Leichteste Vorderachse', 'Handliches Einlenken'], ru: ['Самый лёгкий нос', 'Лёгкий вход в поворот'] } },
          brakingPerformance: { score: 8.2, badges: { en: ['4× Discs · ~35.4m', 'Light Kerb Weight'], de: ['4× Scheiben · ~35,4m', 'Geringes Gewicht'], ru: ['4× диски · ~35,4м', 'Малый вес'] } },
          efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km', '760 km Range'], de: ['5,5–6,3 L/100km', '760 km Reichweite'], ru: ['5,5–6,3 л/100 км', 'Запас 760 км'] } },
          taxInsuranceNorm: { score: 8.6, badges: { en: ['Euro 6d · 999 cc', 'Lowest Tax & Ins.'], de: ['Euro 6d · 999 ccm', 'Günstigste Klasse'], ru: ['Euro 6d · 999 см³', 'Минимальный налог'] } },
          maintenanceRepairCosts: {
            score: 8.7,
            badges: { en: ['Single Clutch (No DMF)', '3 Plugs · Low Cost'], de: ['Kein ZMS (MT)', '3 Kerzen · Günstig'], ru: ['Без ДММ (МКПП)', '3 свечи · Дешево'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' },
                  action: { en: '3× iridium spark plugs & brake fluid flush', de: '3× Zündkerzen & Bremsflüssigkeit wechseln', ru: 'Замена 3 свечей и тормозной жидкости' },
                  cost: '€180–€260'
                },
                {
                  when: { en: '180,000–210,000 km', de: '180.000–210.000 km', ru: '180–210 тыс. км' },
                  action: { en: 'Timing belt kit & tensioner replacement', de: 'Zahnriemensatz mit Spannrollen erneuern', ru: 'Замена комплекта ремня ГРМ и роликов' },
                  cost: '€580–€880'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–135,000 km', de: '90.000–135.000 km', ru: '90–135 тыс. км' },
                  action: { en: 'Thermostat housing / water pump seepage', de: 'Thermostatgehäuse / Wasserpumpe abdichten', ru: 'Замена корпуса термостата / помпы' },
                  cost: '€420–€680',
                  risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust & Überhitzung', ru: 'Утечка антифриза и перегрев' },
                  damage: '€1,600–€2,600'
                },
                {
                  when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' },
                  action: { en: 'DQ200 dry clutch pack (optional DSG only)', de: 'DQ200-Trockenkupplung (nur bei e-TEC DSG)', ru: 'Сухое сцепление DQ200 (только у DSG)' },
                  cost: '€1,200–€1,650',
                  risk: { en: 'Launch judder or gear loss', de: 'Anfahrruckeln oder Gangausfall', ru: 'Рывки на старте или потеря передач' },
                  damage: '€2,100+'
                }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Affordable Used Buy', 'Steady Demand'], de: ['Preiswerter Gebrauchter', 'Solide Nachfrage'], ru: ['Доступная цена', 'Стабильный спрос'] } }
        }
      },
      {
        id: '1.4-tsi-iv-204',
        engineRef: 'vag-1.4-tsi-phev-204',
        defaultGearboxId: 'dq400e-6dsg',
        gearboxes: [{ id: 'dq400e-6dsg', isDefault: true }],
        buyerFitGroup: 'phev-iv',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'hybrid',
        hp: 204,
        drivetrain: 'FWD',
        engineBadge: '1.4 TSI iV • 204 HP PHEV',
        engineSubLabel: {
          en: '1.4L TSI + 85 kW E-Motor PHEV (09/2020–03/2024) • 6-DSG • FWD',
          de: '1.4L TSI + 85 kW E-Motor PHEV (09/2020–03/2024) • 6-DSG • FWD',
          ru: '1.4L TSI + эл. мотор 85 кВт PHEV (09/2020–03/2024) • 6-DSG • FWD'
        },
        originalMsrp: { en: '€41,800 New', de: '41.800 € Neu', ru: '€41 800 новый' },
        estUsedPrice: '€21,800',
        perkLabel: { en: '204 HP Plug-In • ~45 km Real EV Range • Wet 6-DSG', de: '204 PS Plug-In • ~45 km E-Reichweite • Nass-6-DSG', ru: '204 л.с. Plug-In • ~45 км на токе • Мокрый 6-DSG' },
        remarkablePositives: {
          en: [
            'Durable wet-clutch DQ400e 6-DSG hybrid gearbox',
            'Crisp 204 HP / 350 Nm punch (7.8 s)',
            'Multi-link rear axle & 1,500 kg towing rating',
            'Whisper-quiet 45–55 km daily EV commuting',
            '2.5–4.5 L/100km charged & PHEV tax breaks'
          ],
          de: [
            'Robustes Nass-6-DSG DQ400e im Hybrid-Antriebsstrang',
            'Kräftige 204 PS / 350 Nm Systemleistung (7,8 s)',
            'Mehrlenker-Hinterachse & 1.500 kg Anhängelast',
            'Flüsterleise 45–55 km rein elektrisch pendeln',
            '2,5–4,5 L/100km geladen & PHEV-Steuervorteile'
          ],
          ru: [
            'Выносливый мокрый робот DQ400e 6-DSG',
            'Бодрый разгон 204 л.с. / 350 Н·м (7,8 с)',
            'Многорычажка сзади и прицеп до 1 500 кг',
            'Тихие 45–55 км на электротяге по городу',
            '2,5–4,5 л/100 км с зарядкой и льготы PHEV'
          ]
        },
        notableNegatives: {
          en: [
            'HV coolant valves & charger pricey out of warranty',
            'Extra ~200 kg battery mass dulls cornering agility',
            'Boot shrinks from 640 L to 490 L',
            'Rear brake discs rust from light regen use',
            '60k km DSG oil service & steeper drop uncharged'
          ],
          de: [
            'HV-Kühlventile & Onboard-Lader außerhalb der Garantie teuer',
            'Rund 200 kg Akku-Mehrgewicht mindern Kurvenagilität',
            'Kofferraum schrumpft von 640 auf 490 L',
            'Hintere Bremsscheiben rosten durch häufiges Rekuperieren',
            '60-Tkm-DSG-Ölservice & hoher Verbrauch ohne Laden'
          ],
          ru: [
            'Клапаны HV и зарядник дороги без гарантии',
            'Лишние ~200 кг батареи снижают юркость в поворотах',
            'Багажник урезан с 640 до 490 л',
            'Задние тормозные диски ржавеют из-за рекуперации',
            'ТО DSG раз в 60 тыс. км и провал без розетки'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4 TSI iV PHEV (204 HP)', de: '1.4 TSI iV Plug-in-Hybrid (204 PS)', ru: '1.4 TSI iV PHEV (204 л.с.)' },
          gearbox: '@dsg6Wet',
          clutchDmf: '@dualClutchWet',
          suspensionWear: '@suspMultiLink',
          bootVolume: '490 L / 1,555 L',
          towingBraked: '1,500 kg',
          sprint0100: '7.8 s',
          topSpeed: '220 km/h',
          realWorldFuel: '2.5–4.5 L/100km (Chg)',
          tankRange: '40 L + 13 kWh (~45–55 km EV)',
          euroNorm: 'Euro 6d (PHEV)',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          transmissionDriveline: { score: 8.0, badges: { en: ['Wet 6-DSG Hybrid Unit', 'Service Oil 60k km'], de: ['Nasses Hybrid-6-DSG', 'Ölwechsel 60 Tkm'], ru: ['Мокрый 6-DSG гибрид', 'ТО масла 60 тыс. км'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Galvanized MQB Evo', 'Multi-Link Rear Axle'], de: ['Verzinkter MQB Evo', 'Mehrlenker-HA'], ru: ['Оцинкованный MQB Evo', 'Многорычажка'] } },
          electronicsReliability: { score: 7.0, badges: { en: ['HV Cooling Valves', 'Update Pre-FL MIB3'], de: ['HV-Kühlventile prüfen', 'Vor-FL MIB3 updaten'], ru: ['Клапаны HV-батареи', 'Прошивка MIB3'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['Silent EV Cruising', 'Multi-Link Rear'], de: ['Flüsterleise im E-Modus', 'Mehrlenkerachse'], ru: ['Бесшумный режим EV', 'Многорычажка сзади'] } },
          interiorQualityFeatures: { score: 8.1, badges: { en: ['Digital Cockpit Std.', 'Touch Climate UI'], de: ['Digital Cockpit Serie', 'Touch-Klima'], ru: ['Цифровая приборка', 'Сенсорный климат'] } },
          visibilityManeuverability: { score: 7.8, badges: { en: ['10.4m Turning Circle', 'Long 4.69m Tail'], de: ['10,4m Wendekreis', '4,69m Kombilänge'], ru: ['Разворот 10,4м', 'Длина 4,69м'] } },
          safetyProtection: { score: 8.9, badges: { en: ['5★ Euro NCAP (2022)', '7 Airbags + Center'], de: ['5★ Euro NCAP (2022)', '7 Airbags + Mitte'], ru: ['5★ Euro NCAP (2022)', '7 подушек + центр'] } },
          passengerSpaceErgonomics: { score: 9.2, badges: { en: ['Class-Best Rear Room', '3× ISOFIX Points'], de: ['Bestwert Beinfreiheit', '3× ISOFIX'], ru: ['Лидер по месту сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490L / 1,555L Boot', 'No Underfloor Well'], de: ['490L / 1.555L Kofferraum', 'Kleineres Unterfach'], ru: ['Багажник 490 / 1555л', 'Без подполья'] } },
          payloadTowing: { score: 7.8, badges: { en: ['1,500 kg Towing', '485 kg Payload'], de: ['1.500 kg Zuglast', '485 kg Zuladung'], ru: ['Прицеп 1 500 кг', 'Нагрузка 485 кг'] } },
          accelerationOvertaking: { score: 7.8, badges: { en: ['7.8s 0–100 km/h', '220 km/h Top'], de: ['7,8s 0–100 km/h', '220 km/h Spitze'], ru: ['7,8с до 100 км/ч', 'Макс. 220 км/ч'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Multi-Link Composure', '+200 kg Battery Mass'], de: ['Mehrlenker-Stabilität', '+200 kg Akkugewicht'], ru: ['Стабильность сзади', '+200 кг массы'] } },
          brakingPerformance: { score: 8.2, badges: { en: ['Regen + 4× Discs', 'Watch Rear Rust'], de: ['Rekup. + 4× Scheiben', 'Rost hinten prüfen'], ru: ['Рекуп. + 4× диски', 'Риск ржавчины'] } },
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
                  action: { en: 'High-voltage battery coolant valve / charger module', de: 'HV-Batterie-Kühlventil / Onboard-Lader', ru: 'Клапан охлаждения HV или бортовое ЗУ' },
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
          depreciationResale: { score: 9.6, badges: { en: ['Niche Home-Charger Buy', 'Steeper Fleet Drop'], de: ['Für Wallbox-Besitzer', 'Stärkerer Wertverlust'], ru: ['Для тех, кто с розеткой', 'Ниже спрос без зарядки'] } }
        }
      },
      {
        id: '2.0-tsi-190-4x4',
        engineRef: 'vag-2.0-tsi-evo4-190',
        defaultGearboxId: 'dq381-7dsg-awd',
        gearboxes: [{ id: 'dq381-7dsg-awd', isDefault: true }],
        buyerFitGroup: 'tsi-4x4',
        dossierGroup: 'awd-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 190,
        drivetrain: 'AWD',
        engineBadge: '2.0 TSI 4x4 • 190 HP',
        engineSubLabel: {
          en: '2.0L EA888 evo4 Turbo (09/2020–Present) • 7-DSG • 4x4 AWD',
          de: '2.0L EA888 evo4 Turbo (09/2020–Heute) • 7-DSG • 4x4 Allrad',
          ru: '2.0L EA888 evo4 Турбо (09/2020–н.в.) • 7-DSG • 4x4 Полный привод'
        },
        originalMsrp: { en: '€43,900 New', de: '43.900 € Neu', ru: '€43 900 новый' },
        estUsedPrice: '€26,500',
        perkLabel: { en: '6.9 s Sprint • Haldex 4x4 • Multi-Link Rear', de: '6,9 s Sprint • Haldex-Allrad • Mehrlenker-HA', ru: '6,9 с до 100 • Полный привод Haldex • Многорычажка' },
        remarkablePositives: {
          en: [
            'Robust wet DQ381 7-DSG handles 320 Nm cleanly',
            'Rapid 6.9 s sprint & Haldex 4x4 grip',
            'Full 640 L boot & 1,700 kg braked towing',
            'Plush multi-link rear ride & 5-star safety',
            'Scarce 4x4 petrol holds strong Alpine resale'
          ],
          de: [
            'Standfestes Nass-DSG DQ381 verkraftet 320 Nm souverän',
            'Flotte 6,9 s auf 100 km/h & Haldex-4x4-Traktion',
            'Volle 640 L Kofferraum & 1.700 kg Anhängelast',
            'Souveräne Mehrlenker-Hinterachse & 5-Sterne-Sicherheit',
            'Seltener Allrad-Benziner mit stabilem Restwert'
          ],
          ru: [
            'Крепкий мокрый DQ381 7-DSG уверенно держит 320 Н·м',
            'Быстрый разгон 6,9 с и зацеп Haldex 4x4',
            'Полный багажник 640 л и прицеп 1 700 кг',
            'Плавная многорычажка сзади и 5 звёзд безопасности',
            'Редкий бензин 4x4 держит отличную цену'
          ]
        },
        notableNegatives: {
          en: [
            'EA888 plastic water pump & thermostat prone to leaks',
            'Comfort suspension still leans in hard corners',
            'Touch climate sliders & early MIB3 software bugs',
            'Thirsty 7.3–8.3 L/100km mixed petrol consumption',
            'Dual 60k km DSG + Haldex oil service bills'
          ],
          de: [
            'EA888-Kunststoff-Wasserpumpe & Thermostat neigen zu Lecks',
            'Komfortfahrwerk neigt sich bei flotter Kurvenfahrt spürbar',
            'Touch-Klimaslider & frühe MIB3-Software-Bugs',
            'Hoher Praxisverbrauch von 7,3–8,3 L/100km Super',
            'Doppelte 60-Tkm-Ölwechsel für DSG & Haldex'
          ],
          ru: [
            'Пластиковая помпа и термостат EA888 склонны к течам',
            'Комфортная подвеска кренится в резких поворотах',
            'Сенсорные ползунки климата и баги ранней MIB3',
            'Высокий реальный расход 7,3–8,3 л/100 км',
            'Двойные затраты на масло DSG и Haldex (60 тыс. км)'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0 TSI evo4 4x4 (190 HP)', de: '2.0 TSI evo4 4x4 (190 PS)', ru: '2.0 TSI evo4 4x4 (190 л.с.)' },
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          suspensionWear: '@suspMultiLink',
          towingBraked: '1,700 kg',
          sprint0100: '6.9 s',
          topSpeed: '232 km/h',
          realWorldFuel: '7.3–8.3 L/100km',
          tankRange: '55 L (~700 km)',
          euroNorm: 'Euro 6d / 6e',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Wet DQ381 + Haldex 4x4', 'Service Haldex Oil'], de: ['Nass-DSG + Haldex 4x4', 'Haldex-Öl beachten'], ru: ['Мокрый DSG + Haldex 4x4', 'ТО муфты Haldex'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Galvanized MQB Evo', 'Multi-Link Rear Axle'], de: ['Verzinkter MQB Evo', 'Mehrlenker-HA'], ru: ['Оцинкованный MQB Evo', 'Многорычажка'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['AWD + Travel Assist', 'Update Pre-FL MIB3'], de: ['Allrad + Assistenz', 'Vor-FL MIB3 updaten'], ru: ['4x4 + Ассистенты', 'Прошивка MIB3'] } },
          rideNoiseComfort: { score: 8.5, badges: { en: ['Multi-Link Rear Ride', 'Quiet Petrol Cruiser'], de: ['Mehrlenker-Komfort', 'Ruhiger Benziner'], ru: ['Комфорт многорычажки', 'Тихий бензин'] } },
          interiorQualityFeatures: { score: 8.2, badges: { en: ['High-Spec 4x4 Trims', 'Touch Climate UI'], de: ['Meist Top-Ausstattung', 'Touch-Klima'], ru: ['Богатые версии 4x4', 'Сенсорный климат'] } },
          visibilityManeuverability: { score: 7.8, badges: { en: ['10.4m Turning Circle', 'Long 4.69m Tail'], de: ['10,4m Wendekreis', '4,69m Kombilänge'], ru: ['Разворот 10,4м', 'Длина 4,69м'] } },
          safetyProtection: { score: 9.0, badges: { en: ['5★ Euro NCAP (2022)', 'AWD All-Weather Grip'], de: ['5★ Euro NCAP (2022)', 'Allrad-Sicherheit'], ru: ['5★ Euro NCAP (2022)', 'Безопасность 4x4'] } },
          passengerSpaceErgonomics: { score: 9.2, badges: { en: ['Class-Best Rear Room', '3× ISOFIX Points'], de: ['Bestwert Beinfreiheit', '3× ISOFIX'], ru: ['Лидер по месту сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.5, badges: { en: ['640L / 1,700L Boot', 'Low 610mm Sill'], de: ['640L / 1.700L Kofferraum', '610mm Ladekante'], ru: ['Багажник 640 / 1700л', 'Порог 610 мм'] } },
          payloadTowing: { score: 8.2, badges: { en: ['1,700 kg Towing', '545 kg Payload'], de: ['1.700 kg Zuglast', '545 kg Zuladung'], ru: ['Прицеп 1 700 кг', 'Нагрузка 545 кг'] } },
          accelerationOvertaking: { score: 8.5, badges: { en: ['6.9s 0–100 km/h', '232 km/h Top'], de: ['6,9s 0–100 km/h', '232 km/h Spitze'], ru: ['6,9с до 100 км/ч', 'Макс. 232 км/ч'] } },
          handlingAgility: { score: 8.0, badges: { en: ['Haldex 4x4 + Multi-Link', 'Planted Wet Grip'], de: ['Haldex 4x4 + Mehrlenker', 'Sicher bei Nässe'], ru: ['Haldex 4x4 + Многорыч.', 'Зацеп в дождь'] } },
          brakingPerformance: { score: 8.2, badges: { en: ['Larger 4× Discs', '~34.8m Stopping'], de: ['Größere 4× Scheiben', '~34,8m Bremsweg'], ru: ['Крупные 4× диски', 'Торможение ~34,8м'] } },
          efficiencyFuel: { score: 5.8, badges: { en: ['7.3–8.3 L/100km', 'AWD Petrol Thirst'], de: ['7,3–8,3 L/100km', 'Allrad-Zuschlag'], ru: ['7,3–8,3 л/100 км', 'Расход 4x4'] } },
          taxInsuranceNorm: { score: 6.4, badges: { en: ['2.0L Petrol Tax', 'Higher Power Class'], de: ['2.0L-Benziner-Steuer', 'Höhere Klasse'], ru: ['Налог 2.0 л 190 л.с.', 'Выше страховка'] } },
          maintenanceRepairCosts: {
            score: 7.2,
            badges: { en: ['DSG + Haldex Fluids', 'EA888 Pump Risk'], de: ['DSG- & Haldex-Service', 'EA888-Pumpenrisiko'], ru: ['ТО DSG + Haldex', 'Помпа EA888'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' },
                  action: { en: 'DQ381 DSG oil + Haldex AWD coupling fluid & screen clean', de: 'DQ381 DSG-Öl + Haldex-Ölwechsel mit Siebreinigung', ru: 'Замена масла DSG DQ381 и Haldex с чисткой сетки' },
                  cost: '€420–€580'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' },
                  action: { en: 'Iridium spark plugs & brake fluid flush', de: 'Zündkerzen & Bremsflüssigkeit wechseln', ru: 'Замена свечей зажигания и тормозной жидкости' },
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
                  action: { en: 'Haldex AWD charge pump replacement (if neglected)', de: 'Haldex-Vorladepumpe erneuern (bei Wartungsstau)', ru: 'Замена насоса муфты Haldex (при редком ТО)' },
                  cost: '€480–€780',
                  risk: { en: 'Loss of rear-wheel drive traction', de: 'Ausfall der Hinterachs-Zuschaltung', ru: 'Отключение заднего привода' },
                  damage: '€1,500+'
                }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Scarce 4x4 Demand', 'Alpine Market Appeal'], de: ['Gefragter Allrad-Kombi', 'Stabile Preise'], ru: ['Редкий полный привод', 'Стабильный спрос'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Graphite Grey Metallic', code: '5X / F7C', hex: '#545a60', glow: 'rgba(84, 90, 96, 0.2)', isDefault: true },
    { name: 'Moon White Metallic', code: '2Y / S9R', hex: '#eceef0', glow: 'rgba(236, 238, 240, 0.16)' },
    { name: 'Brilliant Silver Metallic', code: '8E / A7W', hex: '#b8bec5', glow: 'rgba(184, 190, 197, 0.16)' },
    { name: 'Black Magic Pearl', code: '1Z / C9Z', hex: '#181a1f', glow: 'rgba(65, 75, 90, 0.18)' },
    { name: 'Race Blue Metallic', code: '8X / F5W', hex: '#1d5ca8', glow: 'rgba(29, 92, 168, 0.22)' },
    { name: 'Lava Blue Metallic', code: '0F / W5Q', hex: '#285266', glow: 'rgba(40, 82, 102, 0.2)' },
    { name: 'Velvet Red Metallic', code: 'K1 / F3P', hex: '#9e1c26', glow: 'rgba(158, 28, 38, 0.22)' },
    { name: 'Phoenix Orange Metallic', code: '2X / A3W', hex: '#c85224', glow: 'rgba(200, 82, 36, 0.22)' },
    { name: 'Energy Blue Solid', code: 'K4 / V5F', hex: '#254275', glow: 'rgba(37, 66, 117, 0.2)' }
  ],
  engineDates: {
    '2.0-tdi-150': '03/2020–Present',
    '2.0-tdi-115': '03/2020–Present',
    '1.5-tsi-150': '03/2020–Present',
    '1.5-tsi-115': '04/2024–Present',
    '1.0-tsi-110': '07/2020–03/2024',
    '1.4-tsi-iv-204': '09/2020–03/2024',
    '2.0-tsi-190-4x4': '09/2020–Present'
  },
  inDepth: {
    defaultEngineId: '2.0-tdi-150',
    defaultGroupKey: 'tdi-evo',
    verdict: {
      en: 'The **Škoda Octavia IV Combi (NX)** is Europe\'s undisputed **space and practicality champion** in the compact-estate segment, offering a cavernous **640 L boot** and rear legroom that rivals cars a full class above. Its **2.0 TDI (150 HP) with 7-speed wet DSG** remains the sweet spot for motorway commuters, pairing effortless **360 Nm** pull with **~5.3 L/100km** mixed economy.\n\nBuyers should note that **climate controls moved into the touchscreen** across all trims, and **2020–2021 pre-facelift cars** suffered early MIB3 software and Travel Assist glitches. Look for a **2022+ or 2024+ Facelift Selection/Style** example with documented software updates and **60,000–80,000 km DSG oil changes** for decades of stress-free family duty.',
      de: 'Der **Škoda Octavia IV Combi (NX)** ist der unangefochtene **Raum- und Alltagskönig** der Kompaktklasse: **640 Liter Kofferraum** und eine Beinfreiheit im Fond auf Mittelklasse-Niveau setzen Maßstäbe. Als **2.0 TDI (150 PS) mit nassem 7-Gang-DSG** kombiniert er souveräne **360 Nm** Durchzug mit rund **5,3 L/100km** Praxisverbrauch.\n\nAbstriche verlangt die **Touch-Klimabedienung** ohne klassische Drehregler; zudem zeigten frühe **2020–2021er Modelle** teils MIB3-Softwarehänger. Ein gepflegter **Style / Selection ab 2022 oder Facelift 2024+** mit aktuellem Softwarestand und frischem **DSG-Ölservice** ist ein nahezu perfekter Familien- und Langstreckenkombi.',
      ru: '**Škoda Octavia IV Combi (NX)** — бесспорный **король практичности и простора** в гольф-классе: огромный багажник на **640 литров** и запас места сзади спорят с автомобилями классом выше. Версия **2.0 TDI (150 л.с.) с мокрым 7-ст. DSG** остаётся лучшим выбором для трассы благодаря тяге **360 Н·м** и расходу около **5,3 л/100 км**.\n\nСтоит учитывать **сенсорное управление климатом** без привычных крутилок, а также сбои ранней мультимедиа **MIB3 на машинах 2020–2021 годов**. Выбирайте ухоженный **Style или Selection от 2022 года (либо рестайлинг 2024+)** со свежей прошивкой и историей замены масла в DSG.'
    },
    engineCosts: {
      '2.0-tdi-150': { group: 'tdi-evo', avgFuelL100: 5.3, fuelPrice: 1.66, tax: 265, ins: 680, service: 390 },
      '2.0-tdi-115': { group: 'tdi-evo', avgFuelL100: 4.8, fuelPrice: 1.66, tax: 255, ins: 610, service: 350 },
      '1.5-tsi-150': { group: 'tsi-150', avgFuelL100: 6.0, fuelPrice: 1.74, tax: 115, ins: 620, service: 320 },
      '1.5-tsi-115': { group: 'tsi-small', avgFuelL100: 6.0, fuelPrice: 1.74, tax: 110, ins: 570, service: 290 },
      '1.0-tsi-110': { group: 'tsi-small', avgFuelL100: 5.9, fuelPrice: 1.74, tax: 78, ins: 520, service: 270 },
      '1.4-tsi-iv-204': { group: 'phev-iv', avgFuelL100: 3.5, fuelPrice: 1.74, tax: 40, ins: 660, service: 380 },
      '2.0-tsi-190-4x4': { group: 'tsi-4x4', avgFuelL100: 7.8, fuelPrice: 1.74, tax: 195, ins: 760, service: 440 }
    },
    groups: {
      'tdi-evo': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Low Chassis Wear', note: 'Clean suspension & rust results in 2–5 yr inspections.' },
            { source: 'ADAC Pannenstatistik', value: 'Top Reliability', note: 'EA288 evo diesel mechanicals rarely cause roadside breakdowns.' },
            { source: 'Fleet & Owner Survey', value: '94.2% Satisfaction', note: 'Praised for 1,000 km range and class-leading 640 L Combi space.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Wenig Fahrwerksmängel', note: 'Saubere Achs- und Korrosionswerte bei 2–5 Jahre alten Wagen.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'Ausgereifte EA288-evo-Technik sorgt für wenige Liegenbleiber.' },
            { source: 'Flotten-Feedback', value: '94,2 % Zufriedenheit', note: 'Gelobt für 1.000 km Reichweite und 640 L Kofferraum.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Минимум дефектов', note: 'Отличные результаты по кузову и подвеске в возрасте 2–5 лет.' },
            { source: 'ADAC Pannenstatistik', value: 'Высокая надёжность', note: 'Механика EA288 evo крайне редко подводит в дальней дороге.' },
            { source: 'Опрос владельцев', value: '94,2% довольных', note: 'Хвалят за запас хода 1 000 км и багажник 640 л.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify no AdBlue countdown or NOx sensor fault codes exist in diagnostic history.',
            'Confirm wet DQ381 DSG fluid was changed at 60,000–80,000 km intervals (plus Haldex oil on 4x4).',
            'Test infotainment screen speed and verify no SOS eCall or Travel Assist warnings appear.'
          ],
          de: [
            'Fehlerspeicher auf AdBlue-Restreichweiten- oder NOx-Sensor-Meldungen prüfen.',
            'Nachweise über DQ381-DSG-Ölwechsel (alle 60–80 Tkm, bei 4x4 inkl. Haldex) kontrollieren.',
            'Infotainment-Reaktion testen und prüfen, ob keine SOS- oder Travel-Assist-Warnung erscheint.'
          ],
          ru: [
            'Проверьте историю ошибок на сбои системы AdBlue и датчиков NOx.',
            'Уточните замену масла в мокрой DSG DQ381 каждые 60–80 тыс. км (и в Haldex на 4x4).',
            'Проверьте скорость работы экрана и отсутствие ошибок SOS или Travel Assist.'
          ]
        },
        savingsNote: {
          en: '2.0 TDI evo saves €900–€1,400/year in fuel over petrol rivals for drivers covering 20,000+ km annually.',
          de: 'Der 2.0 TDI evo spart bei über 20.000 km Jahresfahrleistung rund 900–1.400 € Spritkosten pro Jahr.',
          ru: 'Дизель 2.0 TDI evo экономит €900–1 400 в год на топливе при пробегах от 20 тыс. км в год.'
        },
        market: {
          supplyDemand: {
            en: 'Huge EU fleet and private supply makes well-maintained Style/Selection 2.0 TDIs easy to find.',
            de: 'Großes EU-Angebot an Leasingrückläufern macht gepflegte 2.0-TDI-Kombis leicht verfügbar.',
            ru: 'Огромный выбор на рынке ЕС упрощает поиск ухоженного универсала 2.0 TDI.'
          },
          sweetSpot: {
            en: '2022–2024 Style/Selection 2.0 TDI 150 DSG with <90,000 km (€21,500–€25,500).',
            de: 'Baujahr 2022–2024 Style/Selection 2.0 TDI 150 DSG unter 90 Tkm (21.500–25.500 €).',
            ru: '2022–2024 г.в. Style/Selection 2.0 TDI 150 DSG с пробегом до 90 тыс. км (€21 500–25 500).'
          },
          outlook3to5yr: {
            en: 'Strong residual retention (~€14,500–€17,500 in 3–5 yrs) driven by unmatched estate practicality.',
            de: 'Hohe Wertstabilität (ca. 14.500–17.500 € in 3–5 Jahren) dank enormer Kombi-Nachfrage.',
            ru: 'Высокая остаточная стоимость (€14 500–17 500 через 3–5 лет) благодаря культовому статусу.'
          }
        },
        watchoutExtra: {
          en: ['Inspect rear brake discs for surface corrosion on light-duty fleet cars.', 'Check switchable water pump area for dried pink coolant crust.'],
          de: ['Hintere Bremsscheiben auf Rostbildung durch leichte Nutzung prüfen.', 'Umgebung der schaltbaren Wasserpumpe auf rosa Kühlmittelreste absuchen.'],
          ru: ['Осмотрите задние тормозные диски на коррозию от спокойной езды.', 'Проверьте корпус помпы на следы подтёков розового антифриза.']
        }
      },
      'tsi-150': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Low Defect Rate', note: 'Strong chassis and brake pass rates in early inspections.' },
            { source: 'ADAC EcoTest', value: '5.8–6.2 L/100km', note: '48V e-TEC coasting delivers near-diesel highway efficiency.' },
            { source: 'Owner Survey', value: '93.8% Satisfaction', note: 'Praised for quiet 4-cylinder refinement and low tax.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Niedrige Mängelquote', note: 'Sehr gute Fahrwerks- und Bremswerte in den ersten Hauptuntersuchungen.' },
            { source: 'ADAC EcoTest', value: '5,8–6,2 L/100km', note: '48V-Segelfunktion senkt den Verbrauch spürbar.' },
            { source: 'Käufer-Feedback', value: '93,8 % Zufriedenheit', note: 'Gelobt für ruhigen Vierzylinderlauf und niedrige Steuer.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Низкий % поломок', note: 'Отличные оценки по подвеске и тормозам на первых осмотрах.' },
            { source: 'ADAC EcoTest', value: '5,8–6,2 л/100 км', note: 'Система наката 48V экономит топливо на трассе и в городе.' },
            { source: 'Опрос владельцев', value: '93,8% довольных', note: 'Ценят за тихую работу четвёрки и скромный налог.' }
          ]
        },
        extendedChecks: {
          en: [
            'Test cold start and gentle 2nd-gear creeping to rule out DQ200 dry-clutch shudder.',
            'Verify 48V e-TEC engine-off coasting transitions smoothly without warning lights.',
            'Inspect plastic thermostat housing for pink coolant seepage.'
          ],
          de: [
            'Kaltlauf und sanftes Anfahren im 2. Gang auf DQ200-Kupplungsruckeln prüfen.',
            '48V-e-TEC-Segelbetrieb ohne Fehlermeldungen auf der Probefahrt testen.',
            'Kunststoff-Thermostatgehäuse auf rosa Kühlmittelspuren kontrollieren.'
          ],
          ru: [
            'Проверьте плавность трогания на 2-й передаче без вибраций сухого сцепления DQ200.',
            'Протестируйте переход в режим наката 48V без ошибок на приборке.',
            'Осмотрите пластиковый корпус термостата на следы антифриза.'
          ]
        },
        savingsNote: {
          en: 'Avoids DPF, AdBlue, and higher diesel road tax while keeping mixed fuel economy around 6.0 L/100km.',
          de: 'Spart DPF-, AdBlue- und höhere Dieselsteuerkosten bei rund 6,0 L/100km Praxisverbrauch.',
          ru: 'Избавляет от затрат на DPF, AdBlue и дизельный налог при расходе около 6,0 л/100 км.'
        },
        market: {
          supplyDemand: {
            en: 'Very popular private-buyer spec across Europe; clean 1.5 TSI models sell quickly.',
            de: 'Gefragteste Motorisierung bei Privatkäufern; gepflegte 1.5 TSI sind schnell vergriffen.',
            ru: 'Самый востребованный бензин среди частников; ухоженные экземпляры уходят быстро.'
          },
          sweetSpot: {
            en: '2022–2024 1.5 TSI 150 Style/Selection with <70,000 km (€20,500–€24,500).',
            de: 'Baujahr 2022–2024 1.5 TSI 150 Style/Selection unter 70 Tkm (20.500–24.500 €).',
            ru: '2022–2024 г.в. 1.5 TSI 150 Style/Selection до 70 тыс. км (€20 500–24 500).'
          },
          outlook3to5yr: {
            en: 'Strong private resale (~€14,000–€17,000 in 3–5 yrs) as buyers shift away from diesel.',
            de: 'Sehr wertstabil (ca. 14.000–17.000 € in 3–5 Jahren) durch hohe Benziner-Nachfrage.',
            ru: 'Высокая ликвидность (€14 000–17 000 через 3–5 лет) на фоне роста спроса на бензин.'
          }
        },
        watchoutExtra: {
          en: ['Ensure 2020–2021 ECU updates were applied to cure cold hesitation.', 'Check 48V belt starter-generator pulleys for chirp on cold start.'],
          de: ['Bei 2020–2021er Wagen Software-Update gegen Kaltstartruckeln prüfen.', '48V-Riemenspanner beim Kaltstart auf Quietschgeräusche achten.'],
          ru: ['На машинах 2020–2021 гг. проверьте наличие прошивки от рывков на холодную.', 'Послушайте ремень 48V стартер-генератора на холодном пуске.']
        }
      },
      'tsi-small': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Very Low Faults', note: 'Light front axle reduces suspension bush wear.' },
            { source: 'ADAC Pannenstatistik', value: 'Reliable Entry Unit', note: 'Simple belt-driven petrols avoid diesel emissions callouts.' },
            { source: 'Value Index', value: 'Top €/Space Ratio', note: 'Lowest cost per liter of boot space in the segment.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Sehr geringe Mängel', note: 'Leichte Vorderachse schont Querlenker und Dämpfer.' },
            { source: 'ADAC Pannenstatistik', value: 'Solide Einstiegsmotoren', note: 'Unkomplizierte Benzin-Technik ohne AdBlue-Risiko.' },
            { source: 'Preis-Leistung', value: 'Bestes Raum-Budget', note: 'Günstigster Preis pro Liter Kofferraum im Segment.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Минимум поломок', note: 'Лёгкий передок бережёт сайлентблоки и амортизаторы.' },
            { source: 'ADAC Pannenstatistik', value: 'Надёжная база', note: 'Простая бензиновая конструкция без проблем с AdBlue.' },
            { source: 'Цена / объём', value: 'Лидер по выгоде', note: 'Лучшая стоимость за литр багажника в классе.' }
          ]
        },
        extendedChecks: {
          en: [
            'Test motorway acceleration with passengers to confirm 110–115 HP suits your routes.',
            'Check 6-speed manual clutch bite and cold 1st-to-2nd shift smoothness.',
            'Verify MIB3/MIB4 infotainment stability and standard rear parking sensor function.'
          ],
          de: [
            'Autobahn-Durchzug mit Beladung testen, ob 110–115 PS ausreichen.',
            '6-Gang-Kupplung und kalten Wechsel in den 2. Gang prüfen.',
            'Infotainment-Stabilität und Einparkhilfe testen.'
          ],
          ru: [
            'Проверьте разгон на трассе с пассажирами — хватает ли вам 110–115 л.с.',
            'Оцените чёткость сцепления 6-МКПП и включение 2-й передачи на холодную.',
            'Проверьте стабильность мультимедиа и работу задних парктроников.'
          ]
        },
        savingsNote: {
          en: 'Lowest purchase price, road tax, and insurance tier in the Octavia IV range.',
          de: 'Niedrigster Kaufpreis sowie günstigste Steuer- und Versicherungsklasse im Octavia IV.',
          ru: 'Минимальная цена покупки, налог и страховка во всей линейке Octavia IV.'
        },
        market: {
          supplyDemand: {
            en: 'Common in Ambition/Essence trims; great value for urban families.',
            de: 'Häufig als Ambition/Essence verfügbar; ideal für preisbewusste Familien.',
            ru: 'Часто встречается в версиях Ambition/Essence — отличный вариант для семьи.'
          },
          sweetSpot: {
            en: '2021–2023 Ambition 1.0 TSI 110 6-MT (<65,000 km, €16,500–€18,800).',
            de: '2021–2023 Ambition 1.0 TSI 110 6-Gang (<65 Tkm, 16.500–18.800 €).',
            ru: '2021–2023 Ambition 1.0 TSI 110 6-МКПП (до 65 тыс. км, €16 500–18 800).'
          },
          outlook3to5yr: {
            en: 'Predictable depreciation (~€11,000–€13,500 in 3–5 yrs) backed by budget family demand.',
            de: 'Planbarer Wertverlust (ca. 11.000–13.500 € in 3–5 Jahren) dank breiter Zielgruppe.',
            ru: 'Плавная потеря цены (€11 000–13 500 через 3–5 лет) за счёт доступности.'
          }
        },
        watchoutExtra: {
          en: ['Inspect thermostat housing for minor coolant weeping.', 'Check rear brake discs for rust if driven mostly in town.'],
          de: ['Thermostatgehäuse auf leichten Kühlmittelverlust prüfen.', 'Hintere Bremsscheiben bei viel Stadtverkehr auf Rost ansehen.'],
          ru: ['Проверьте корпус термостата на подтёки антифриза.', 'Осмотрите задние диски на ржавчину при городской езде.']
        }
      },
      'phev-iv': {
        stats: {
          en: [
            { source: 'ADAC EcoTest', value: '45–55 km Real EV', note: 'Covers typical European daily commutes silently on electricity.' },
            { source: 'Owner Feedback', value: 'Smooth & Punchy', note: '204 HP combined output feels brisk in town and on A-roads.' },
            { source: 'Warranty Check', value: '8-Yr HV Battery', note: 'Factory high-voltage battery warranty runs 8 yrs / 160,000 km.' }
          ],
          de: [
            { source: 'ADAC EcoTest', value: '45–55 km E-Reichweite', note: 'Deckt den typischen Pendelweg leise rein elektrisch ab.' },
            { source: 'Käufer-Feedback', value: 'Kräftig & Sanft', note: '204 PS Systemleistung sorgen für flotten Antritt.' },
            { source: 'Garantie-Check', value: '8 Jahre HV-Akku', note: 'Werksgarantie auf die Batterie gilt 8 Jahre / 160.000 km.' }
          ],
          ru: [
            { source: 'ADAC EcoTest', value: '45–55 км на токе', note: 'Покрывает ежедневные поездки на работу без запуска ДВС.' },
            { source: 'Отзывы владельцев', value: 'Бодрый и плавный', note: '204 л.с. дают уверенную динамику в городе и за городом.' },
            { source: 'Гарантия', value: '8 лет на батарею', note: 'Заводская гарантия на HV-батарею — 8 лет / 160 тыс. км.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify State-of-Health (SoH) of the 13 kWh HV battery and confirm 8-year warranty eligibility.',
            'Check stamped 60,000 km DQ400e hybrid DSG fluid changes.',
            'Inspect rear brake discs for corrosion caused by light friction braking.'
          ],
          de: [
            'Batteriezustand (SoH) des 13-kWh-Akkus auslesen und Garantie-Status prüfen.',
            'Lückenlose 60.000-km-Ölwechsel für das DQ400e-Getriebe kontrollieren.',
            'Hintere Bremsscheiben auf Rost durch häufiges Rekuperieren prüfen.'
          ],
          ru: [
            'Проверьте остаточную ёмкость (SoH) батареи 13 кВт·ч и статус гарантии.',
            'Убедитесь в замене масла в гибридной DSG DQ400e каждые 60 тыс. км.',
            'Осмотрите задние тормозные диски на коррозию от рекуперации.'
          ]
        },
        savingsNote: {
          en: 'Cuts daily commuting fuel bills by up to 70% if charged nightly on a home tariff.',
          de: 'Senkt Pendelkosten um bis zu 70 %, wenn nachts günstig zu Hause geladen wird.',
          ru: 'Снижает траты на топливо до 70% при регулярной ночной зарядке дома.'
        },
        market: {
          supplyDemand: {
            en: 'Ex-company PHEVs offer high spec at attractive prices for buyers with home charging.',
            de: 'Ehemalige Dienstwagen bieten Top-Ausstattung zum attraktiven Preis für Wallbox-Nutzer.',
            ru: 'Бывшие корпоративные гибриды предлагают богатую комплектацию по выгодной цене.'
          },
          sweetSpot: {
            en: '2021–2023 Style iV 204 with <80,000 km and clean SoH (€20,500–€23,500).',
            de: '2021–2023 Style iV 204 unter 80 Tkm mit gutem Akku-SoH (20.500–23.500 €).',
            ru: '2021–2023 Style iV 204 до 80 тыс. км с живой батареей (€20 500–23 500).'
          },
          outlook3to5yr: {
            en: 'Moderate depreciation (~€12,500–€15,000 in 3–5 yrs) tied to HV battery warranty age.',
            de: 'Mittlerer Wertverlust (ca. 12.500–15.000 € in 3–5 Jahren), abhängig vom Akku-Alter.',
            ru: 'Умеренная потеря цены (€12 500–15 000 через 3–5 лет) по мере старения батареи.'
          }
        },
        watchoutExtra: {
          en: ['Test AC Type-2 charging port lock and onboard charger.', 'Check for high-voltage coolant valve warning history.'],
          de: ['Typ-2-Ladeanschluss-Verriegelung und Bordlader testen.', 'Fehlerspeicher auf HV-Kühlventil-Meldungen prüfen.'],
          ru: ['Проверьте блокировку зарядного порта Type-2 и бортовое ЗУ.', 'Убедитесь в отсутствии ошибок по клапанам охлаждения HV.']
        }
      },
      'tsi-4x4': {
        stats: {
          en: [
            { source: 'Winter & Alpine Test', value: 'Strong Haldex Grip', note: 'Multi-link rear axle and AWD handle snow and wet hills effortlessly.' },
            { source: 'Performance', value: '6.9s 0–100 km/h', note: '2.0 TSI EA888 evo4 delivers near-hot-hatch pace in a family wagon.' },
            { source: 'Owner Survey', value: 'High Satisfaction', note: 'Favored by drivers wanting quiet petrol power without RS stiffness.' }
          ],
          de: [
            { source: 'Winter- & Alpentest', value: 'Starker Haldex-Grip', note: 'Mehrlenkerachse und Allrad meistern Schnee und Steigungen souverän.' },
            { source: 'Fahrleistungen', value: '6,9s 0–100 km/h', note: '2.0 TSI EA888 evo4 liefert souveräne Kraftreserven.' },
            { source: 'Käufer-Feedback', value: 'Hohe Zufriedenheit', note: 'Geschätzt von Fahrern, die Leistung ohne RS-Härte suchen.' }
          ],
          ru: [
            { source: 'Зимний тест', value: 'Уверенный Haldex', note: 'Многорычажка и полный привод легко берут снег и скользкие подъёмы.' },
            { source: 'Динамика', value: '6,9с до 100 км/ч', note: '2.0 TSI EA888 evo4 даёт запас тяги, близкий к спорт-версиям.' },
            { source: 'Отзывы владельцев', value: 'Высокая оценка', note: 'Выбор тех, кому нужна быстрая машина без жёсткости RS.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify both DQ381 DSG and Haldex 4x4 coupling oil changes every 60,000 km.',
            'Inspect under the intake manifold for EA888 thermostat/water-pump coolant seepage.',
            'Test tight full-lock low-speed turns for smooth rear-axle engagement without shudder.'
          ],
          de: [
            'Sowohl DQ381-DSG- als auch Haldex-Allrad-Ölservice alle 60.000 km belegen lassen.',
            'Unter der Ansaugbrücke auf Kühlmittelspuren am EA888-Thermostatgehäuse achten.',
            'Enge Kurven bei vollem Lenkeinschlag auf ruckfreien Allrad-Lauf testen.'
          ],
          ru: [
            'Проверьте чеки на замену масла как в DSG DQ381, так и в муфте Haldex каждые 60 тыс. км.',
            'Осмотрите зону под впуском на следы течи термостата/помпы EA888.',
            'Протестируйте разворот с вывернутым рулём без вибраций задней оси.'
          ]
        },
        savingsNote: {
          en: 'Expect ~€650–€950 higher annual fuel & AWD upkeep than the 2.0 TDI 150, offset by quieter refinement and 6.9 s pace.',
          de: 'Rund 650–950 € höhere Jahreskosten für Sprit & Allrad-Service als beim 2.0 TDI 150, belohnt mit 6,9 s Sprint und Laufruhe.',
          ru: 'Расходы на топливо и ТО 4x4 выше примерно на €650–950 в год по сравнению с 2.0 TDI, но вы получаете 6,9 с до 100 и тишину.'
        },
        market: {
          supplyDemand: {
            en: 'Lower supply than diesel variants, especially in Style, Scout, or Sportline 4x4 trims.',
            de: 'Seltener am Markt als Diesel-Modelle, besonders als Style, Scout oder Sportline 4x4.',
            ru: 'Реже встречается на вторичке, особенно в версиях Style, Scout или Sportline 4x4.'
          },
          sweetSpot: {
            en: '2021–2024 Style/Sportline 2.0 TSI 190 4x4 with <75,000 km (€25,000–€29,500).',
            de: '2021–2024 Style/Sportline 2.0 TSI 190 4x4 unter 75 Tkm (25.000–29.500 €).',
            ru: '2021–2024 Style/Sportline 2.0 TSI 190 4x4 до 75 тыс. км (€25 000–29 500).'
          },
          outlook3to5yr: {
            en: 'Strong niche retention (~€17,500–€21,000 in 3–5 yrs) in alpine and Northern EU markets.',
            de: 'Hohe Preisstabilität (ca. 17.500–21.000 € in 3–5 Jahren) besonders in Bergregionen.',
            ru: 'Высокая ликвидность (€17 500–21 000 через 3–5 лет) в странах со снежными зимами.'
          }
        },
        watchoutExtra: {
          en: ['Check 18–19" alloy inner rims for pothole bends.', 'Confirm Haldex pump gauze filter was cleaned at oil change.'],
          de: ['18–19"-Felgen auf Bordstein- oder Schlaglochschäden prüfen.', 'Sicherstellen, dass beim Haldex-Service das Pumpensieb gereinigt wurde.'],
          ru: ['Проверьте диски 18–19" на ровность.', 'Уточните, чистилась ли сетка насоса Haldex при замене масла.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2024+ Facelift Upgrades', de: 'Facelift-Upgrades ab 2024', ru: 'Обновления рестайлинга 2024+' },
      faceliftKicker: { en: '2024+ Facelift', de: 'Facelift 2024+', ru: 'Рестайлинг 2024+' },
      trims: [
        {
          id: 'active-essence',
          tierClass: 'tier-2',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Active / Essence', de: 'Active / Essence', ru: 'Active / Essence' },
          delta: { en: '-€2,200 – €3,200', de: '-2.200 – 3.200 €', ru: '-€2 200 – €3 200' },
          isSweetSpot: false,
          summary: { en: 'Fleet-oriented base trim: LED headlights, 16" steel/alloy wheels, manual AC (Essence FL adds Digital Cockpit).', de: 'Flotten-Einstieg: LED-Scheinwerfer, 16"-Räder, manuelle Klima (Essence FL mit Digital Cockpit).', ru: 'Базовая версия: LED-фары, 16" диски, кондиционер (в Essence FL — цифровая приборка).' },
          highlights: { en: ['LED Headlights', 'Front Assist AEB', '640 L Combi Boot'], de: ['LED-Scheinwerfer', 'Front Assist', '640 L Kofferraum'], ru: ['LED-фары', 'Front Assist AEB', 'Багажник 640 л'] }
        },
        {
          id: 'ambition',
          tierClass: 'tier-3',
          tier: { en: 'Mid-Low', de: 'Mitte', ru: 'Средняя' },
          name: { en: 'Ambition', de: 'Ambition', ru: 'Ambition' },
          delta: { en: '-€1,000 – €1,600', de: '-1.000 – 1.600 €', ru: '-€1 000 – €1 600' },
          isSweetSpot: false,
          summary: { en: 'Adds 16–17" alloys, dual-zone Climatronic, cruise control, and rear parking sensors.', de: 'Ergänzt 16–17"-Alus, 2-Zonen-Climatronic, Tempomat und Parksensoren hinten.', ru: 'Добавляет литые диски 16–17", 2-зонный климат, круиз и задние парктроники.' },
          highlights: { en: ['Dual-Zone Climate', 'Rear Park Sensors', '16–17" Alloys'], de: ['2-Zonen-Climatronic', 'Parksensoren hinten', '16–17"-Alufelgen'], ru: ['2-зонный климат', 'Задний парктроник', 'Диски 16–17"'] }
        },
        {
          id: 'style-selection',
          tierClass: 'tier-5',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Style / Selection', de: 'Style / Selection', ru: 'Style / Selection' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Used-market sweet spot: Digital Cockpit, KESSY keyless, heated seats, ambient lighting & Matrix LED often fitted.', de: 'Preis-Leistungs-Sieger: Digital Cockpit, KESSY, Sitzheizung, Ambientelicht & oft Matrix-LED.', ru: 'Оптимальный выбор: цифровая приборка, бесключевой доступ, подогрев и частый матричный свет.' },
          highlights: { en: ['Digital Cockpit', 'KESSY Keyless', 'Heated Seats & Camera'], de: ['Digital Cockpit', 'KESSY Keyless', 'Sitzheizung & Kamera'], ru: ['Цифровая приборка', 'Бесключевой доступ', 'Подогрев и камера'] }
        },
        {
          id: 'sportline',
          tierClass: 'tier-7',
          tier: { en: 'Sport Trim', de: 'Sport-Optik', ru: 'Спорт-пакет' },
          name: { en: 'Sportline', de: 'Sportline', ru: 'Sportline' },
          delta: { en: '+€1,200 – €2,000', de: '+1.200 – 2.000 €', ru: '+€1 200 – €2 000' },
          isSweetSpot: false,
          summary: { en: 'Gloss-black exterior trim, 18" wheels, sport bolster seats, and -15 mm sport suspension without full RS running costs.', de: 'Schwarz-glänzende Akzente, 18"-Räder, Sportsitze und -15-mm-Sportfahrwerk ohne RS-Unterhaltskosten.', ru: 'Чёрный декор, диски 18", спорт-кресла и заниженная на 15 мм подвеска без затрат на RS.' },
          highlights: { en: ['Sport Seats', '18" Wheels', 'Black Exterior Pack'], de: ['Sportsitze', '18"-Alufelgen', 'Black-Optikpaket'], ru: ['Спорт-сиденья', 'Диски 18"', 'Чёрный стайлинг'] }
        },
        {
          id: 'scout',
          tierClass: 'tier-8',
          tier: { en: 'All-Road', de: 'Allroad', ru: 'Кросс-версия' },
          name: { en: 'Scout', de: 'Scout', ru: 'Scout' },
          delta: { en: '+€1,800 – €2,800', de: '+1.800 – 2.800 €', ru: '+€1 800 – €2 800' },
          isSweetSpot: false,
          summary: { en: 'Rough-road cladding, +15 mm raised ground clearance, underbody skid plates, and ThermoFlux cabin trim.', de: 'Robust-Beplankung, +15 mm Bodenfreiheit, Unterfahrschutz und ThermoFlux-Sitzbezüge.', ru: 'Защитный обвес, клиренс +15 мм, защита днища и износостойкая обивка ThermoFlux.' },
          highlights: { en: ['+15 mm Clearance', 'Body Cladding', 'Rough-Road Pack'], de: ['+15 mm Bodenfreiheit', 'Schutzbeplankung', 'Schlechtwegepaket'], ru: ['Клиренс +15 мм', 'Защитный обвес', 'Пакет плохих дорог'] }
        },
        {
          id: 'laurin-klement',
          tierClass: 'tier-9',
          tier: { en: 'Flagship', de: 'Topmodell', ru: 'Флагман' },
          name: { en: 'Laurin & Klement', de: 'Laurin & Klement', ru: 'Laurin & Klement' },
          delta: { en: '+€2,600 – €4,200', de: '+2.600 – 4.200 €', ru: '+€2 600 – €4 200' },
          isSweetSpot: false,
          summary: { en: 'Luxury flagship: Matrix LED, leather/massage Ergo seats, Canton sound, acoustic glass & adaptive DCC dampers.', de: 'Luxus-Topmodell: Matrix-LED, Leder-/Massagesitze, Canton-Sound, Akustikglas & DCC-Fahrwerk.', ru: 'Флагман: матричные фары, кожа с массажем, звук Canton, двойные стёкла и адаптивное шасси DCC.' },
          highlights: { en: ['Matrix LED', 'Canton Audio', 'DCC Adaptive Dampers'], de: ['Matrix-LED', 'Canton-Soundsystem', 'DCC-Adaptivfahrwerk'], ru: ['Матричные фары', 'Аудио Canton', 'Подвеска DCC'] }
        }
      ],
      matrix: [
        { feature: { en: 'Dual-Zone Climate Control', de: '2-Zonen-Climatronic', ru: '2-зонный климат-контроль' }, vals: ['no', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Digital Cockpit (10.25")', de: 'Digital Cockpit (10,25")', ru: 'Цифровая приборка (10,25")' }, vals: ['opt', 'opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Heated Front Seats', de: 'Sitzheizung vorn', ru: 'Подогрев передних кресел' }, vals: ['opt', 'opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'KESSY Keyless Entry', de: 'KESSY Schlüssellos', ru: 'Бесключевой доступ KESSY' }, vals: ['no', 'opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Rear-View Camera', de: 'Rückfahrkamera', ru: 'Камера заднего вида' }, vals: ['no', 'opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Matrix LED Headlights', de: 'Matrix-LED-Scheinwerfer', ru: 'Матричные LED-фары' }, vals: ['no', 'opt', 'opt', 'opt', 'opt', 'std'] },
        { feature: { en: 'Adaptive Cruise / Travel Assist', de: 'ACC / Travel Assist', ru: 'Адаптивный круиз / Travel Assist' }, vals: ['no', 'opt', 'opt', 'opt', 'opt', 'std'] },
        { feature: { en: 'DCC Adaptive Chassis', de: 'Adaptives Fahrwerk DCC', ru: 'Адаптивная подвеска DCC' }, vals: ['no', 'no', 'opt', 'opt', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: [
          'Two-spoke steering wheel (three-spoke on Sportline) with physical knurled scroll wheels for volume and cluster menus.',
          'Simply Clever touches include door-mounted umbrella, ice scraper in fuel flap, and jumbo center armrest storage.'
        ],
        de: [
          'Zweispeichen-Lenkrad (Dreispeichen bei Sportline) mit wertigen Rändelrädern für Lautstärke und Tacho-Menüs.',
          'Simply-Clever-Details wie Regenschirm in der Tür, Eiskratzer im Tankdeckel und riesige Mittelarmlehne.'
        ],
        ru: [
          'Двухспицевый руль (трёхспицевый в Sportline) с удобными металлическими барабанчиками громкости и меню.',
          'Фирменные решения Simply Clever: зонт в двери, скребок в лючке бензобака и вместительный бокс-подлокотник.'
        ]
      },
      cabinByPowertrain: {
        diesel: {
          en: 'Well-damped 2.0 TDI evo settles into a quiet hum at 130 km/h; wet DQ381 DSG shifts smoothly with minimal vibration.',
          de: 'Gut gedämmter 2.0 TDI evo schnurrt bei 130 km/h leise; das nasse DQ381-DSG schaltet geschmeidig.',
          ru: 'Хорошая шумоизоляция скрывает 2.0 TDI evo на 130 км/ч, а мокрый DSG DQ381 работает плавно.'
        },
        petrol: {
          en: '1.5 TSI and 2.0 TSI offer whisper-quiet idle and vibration-free town manners; 1.0 TSI adds a mild 3-cylinder thrum under load.',
          de: '1.5 TSI und 2.0 TSI laufen im Leerlauf flüsterleise; der 1.0 TSI knurrt unter Last leicht dreizylindertypisch.',
          ru: '1.5 TSI и 2.0 TSI практически бесшумны на холостых; 1.0 TSI слегка слышен при активном разгоне.'
        },
        hybrid: {
          en: '1.4 TSI iV glides silently through city streets in EV mode, though the raised boot floor removes the underfloor spare-wheel well.',
          de: 'Der 1.4 TSI iV gleitet im E-Modus lautlos durch die Stadt, verliert durch den Akku jedoch das tiefe Unterbodenfach.',
          ru: '1.4 TSI iV бесшумно едет по городу на электротяге, но батарея съедает глубокое подполье багажника.'
        }
      },
      faceliftUpgrades: {
        en: [
          '2024+ Facelift introduced sharper downturned Matrix LED headlights, revised octagonal grille, and updated rear bumper/taillights.',
          'New optional 13-inch MIB4 infotainment screen with faster processor, illuminated climate touch sliders, and 45 W USB-C ports.',
          '1.0 TSI 110 HP dropped in favor of the smoother 4-cylinder 1.5 TSI 115 HP Euro 6e base engine.'
        ],
        de: [
          'Facelift 2024+ brachte schärfere Matrix-LED-Scheinwerfer mit markanter Lichtsignatur, neuen Kühlergrill und überarbeitete Rückleuchten.',
          'Optionales 13-Zoll-MIB4-Display mit schnellerer Hardware, beleuchteten Klima-Touchslidern und 45-W-USB-C-Anschlüssen.',
          'Der 1.0 TSI (110 PS) entfiel zugunsten des laufruhigeren Vierzylinders 1.5 TSI (115 PS, Euro 6e).'
        ],
        ru: [
          'Рестайлинг 2024+ принёс острые фары Matrix LED с «клыками» ДХО, обновлённую решётку радиатора и новые задние фонари.',
          'Появился экран MIB4 диагональю до 13 дюймов с быстрым процессором, подсветкой ползунков климата и USB-C на 45 Вт.',
          'Трёхцилиндровый 1.0 TSI заменён на более плавный 4-цилиндровый 1.5 TSI (115 л.с., Euro 6e).'
        ]
      }
    }
  }
});
