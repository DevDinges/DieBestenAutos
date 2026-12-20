// AutoDuel Vehicle Data — skoda-superb-3y
registerAutoDuelVehicle({
  roster: {
    id: 'skoda-superb-3y',
    number: '19',
    carType: 'sedan',
    gridOrder: 19,
    gridLabel: 'Škoda Superb IV (3Y)',
    yearMake: '2023-2026 ŠKODA',
    shortTitle: 'SUPERB IV (3Y)',
    fullName: '2023-2026 Škoda Superb IV Combi (3Y)',
    rarityClass: 'rarity-legendary',
    rarityLabel: { en: 'FLAGSHIP', de: 'FLAGGSCHIFF', ru: 'ФЛАГМАН' },
    drivetrain: 'FWD',
    image: 'assets/skoda-superb-3y.webp',
    defaultEngineId: '2.0-tsi-204',
    productionSite: {
      country: 'SK',
      en: 'Slovakia (Bratislava)',
      de: 'Slowakei (Bratislava)',
      ru: 'Словакия (Братислава)'
    },

    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecMod',
      rideTuning: { en: 'Plush Multi-Link (DCC Pro Opt.)', de: 'Souveräne Mehrlenker-HA (DCC Pro opt.)', ru: 'Плавная многорычажка (DCC Pro опц.)' },
      highwayNoise: { en: '~66.5 dB · Executive Quiet', de: '~66,5 dB · Oberklasse-Ruhe', ru: '~66,5 дБ · Тишина бизнес-класса' },
      cabinMaterials: { en: 'Suedia / Leather · Design Selections', de: 'Suedia / Leder · Design Selections', ru: 'Suedia / Кожа · Design Selections' },
      controls: '@physButtons',
      turningCircle: '11.1 m',
      visibility: { en: 'Clear Front · 4.90m Flagship Length', de: 'Gute Frontsicht · 4,90m Länge', ru: 'Хороший обзор вперёд · Длина 4,90м' },
      euroNcap: '★★★★★ (2024)',
      safetyTech: { en: '✓ ESP · ✓ 10 Airbags · ✓ Travel Assist', de: '✓ ESP · ✓ 10 Airbags · ✓ Travel Assist', ru: '✓ ESP · ✓ 10 подушек · ✓ Travel Assist' },
      rearRoom: { en: 'Chauffeur-Grade Legroom', de: 'Chauffeur-Beinfreiheit im Fond', ru: 'Лидерский простор для ног сзади' },
      isofixEntry: { en: '✓ 3× ISOFIX (Incl. Front) · Wide Doors', de: '✓ 3× ISOFIX (inkl. Beifahrer) · Große Türen', ru: '✓ 3× ISOFIX (вкл. переднее) · Широкие двери' },
      bootVolume: '690 L / 1,920 L',
      seatUtility: { en: '60/40 Split + Boot Levers & Ski Hatch', de: '60/40 + Fernentriegelung & Durchlade', ru: '60/40 + рычаги в багажнике и лючок' },
      payloadRoof: '580 kg · 100 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: { en: 'Executive Stability & Composure', de: 'Souverän, ruhig & spurtreu', ru: 'Уверенная, плавная и собранная' },
      tractionDiff: { en: 'FWD · XDS+ Electronic Diff', de: 'FWD · XDS+ Quersperre', ru: 'FWD · Электронная XDS+' },
      braking1000: '~34.8 m',
      brakeSetup: '@discs4',
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'VW DQ400e evo 6-Speed Hybrid Wet DSG', de: 'VW DQ400e evo 6-Gang-Hybrid-Nass-DSG', ru: 'VW DQ400e evo 6-ст. Гибридный мокрый DSG' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse + K0 Decoupler', de: '6 Vorwärts + Rückwärts + K0-Kupplung', ru: '6 вперёд + задняя + муфта K0' } },
            { k: 'fluidService', v: { en: 'DSG Fluid (~60,000 km)', de: 'DSG-Öl (~60.000 km)', ru: 'Масло DSG (~60 тыс. км)' } }
          ],
          note: { en: 'Dedicated PHEV wet-clutch gearbox integrating the 85 kW electric drive motor.', de: 'Spezielles PHEV-Nasskupplungsgetriebe mit integriertem 85-kW-E-Motor.', ru: 'Специальная мокрая гибридная коробка со встроенным электромотором 85 кВт.' }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: {
        rustProtection: '@rustGalvanized12y',
        suspensionWear: '@suspMultiLink'
      },
      electronicsReliability: {
        starterAlternator: '@starterStandard12v',
        electronicsRisk: {
          specs: [
            { k: 'elecArch', v: { en: 'MQB Evo2 High-Speed Ethernet Bus', de: 'MQB-Evo2-Ethernet-Bordnetz', ru: 'Шина MQB Evo2 Ethernet' } },
            { k: 'powerSteering', v: { en: 'Electromechanical Progressive Rack (EPS)', de: 'Elektromechanische Progressivlenkung', ru: 'Прогрессивный электроусилитель (EPS)' } },
            { k: 'highRiskModules', v: { en: '13" MIB4 Screen, Smart Dials, DCC Pro Valves & HV Charger', de: '13"-MIB4-Display, Smart Dials, DCC-Pro-Ventile & HV-Lader', ru: 'Экран 13" MIB4, Smart Dials, клапаны DCC Pro и ЗУ HV' } }
          ],
          note: { en: 'MIB4 hardware is noticeably faster and more stable than early 2020 Octavia MIB3 units, though complex ADAS and DCC Pro sensors require calibration after repairs.', de: 'Die MIB4-Hardware arbeitet deutlich schneller und stabiler als frühe MIB3-Systeme; komplexe Assistenz- und DCC-Pro-Sensorik bleibt aber wartungsintensiv.', ru: 'Система MIB4 заметно быстрее и стабильнее ранней MIB3, но сложные датчики ADAS и DCC Pro требуют аккуратного сервиса.' }
        }
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            { k: 'damperSetup', v: { en: '4-Link Independent Rear (DCC Pro Dual-Valve Opt.)', de: 'Mehrlenker-Hinterachse (DCC Pro Zweiventil opt.)', ru: 'Независимая многорычажка (опц. DCC Pro)' } },
            { k: 'seatSupport', v: { en: 'Ergo AGR Ventilation & 10-Cell Massage Opt.', de: 'Ergo-AGR-Sitze mit Belüftung & Massage opt.', ru: 'Кресла Ergo AGR с вентиляцией и массажем (опц.)' } }
          ],
          note: { en: 'Long 2,841 mm wheelbase and optional two-valve DCC Pro dampers deliver near-air-suspension motorway composure.', de: 'Langer 2.841-mm-Radstand und optionale Zweiventil-DCC-Pro-Dämpfer bieten fast Luftfederungs-Komfort.', ru: 'Длинная база 2 841 мм и двухклапанные амортизаторы DCC Pro дают плавность уровня бизнес-седанов.' }
        },
        highwayNoise: {
          specs: [
            { k: 'cabinNoise130', v: { en: '~66.5 dB(A) at 130 km/h', de: '~66,5 dB(A) bei 130 km/h', ru: '~66,5 дБ(А) при 130 км/ч' } },
            { k: 'acousticGlass', v: { en: 'Acoustic Side Glazing Optional (Selection / L&K)', de: 'Akustikverglasung seitlich optional (Selection / L&K)', ru: 'Акустические боковые стёкла (опция Selection / L&K)' } }
          ],
          note: { en: 'Whisper-quiet autobahn cruiser; acoustic side glass virtually eliminates wind rush.', de: 'Flüsterleiser Langstrecken-Gleiter; mit Akustikverglasung kaum Windgeräusche.', ru: 'Тихий крейсер для автобана; с двойными стёклами шум ветра почти не слышен.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Suedia / Cognac Leather · Ambient Lighting', de: 'Suedia / Cognac-Leder · Ambientebeleuchtung', ru: 'Suedia / Кожа · Контурная подсветка' } },
            { k: 'buildFit', v: { en: 'Flush Column Stalk Shifter · Deep Console Storage', de: 'Lenkstock-Wählhebel · Riesige Mittelkonsole', ru: 'Селектор на руле · Глубокий бокс консоли' } }
          ],
          note: { en: 'Moving the DSG selector to the steering column freed up a huge center console with dual cooled wireless chargers.', de: 'Durch den Lenkstock-Wählhebel entsteht eine riesige Mittelkonsole mit gekühlter Ladeschale.', ru: 'Перенос селектора DSG на рулевую колонку освободил огромную консоль с охлаждаемой зарядкой.' }
        },
        controls: {
          specs: [
            { k: 'climateUi', v: { en: '3 Physical Smart Dials (OLED) + 13" MIB4 Screen', de: '3 Physische Smart Dials (OLED) + 13"-MIB4-Screen', ru: '3 физические шайбы Smart Dials + экран 13" MIB4' } }
          ],
          note: { en: 'Brings back tactile physical rotary knobs for temperature, heated/cooled seats, volume, and drive modes.', de: 'Endlich wieder echte Drehregler mit integriertem OLED-Display für Klima, Sitzheizung, Lautstärke & Fahrmodi.', ru: 'Возвращение удобных физических шайб с экранчиками для климата, обогрева, громкости и режимов.' }
        }
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '11.1 m' },
            { k: 'bodyDimensions', v: '4,902 × 1,849 mm' }
          ],
          note: { en: 'At 4.90 m long, tight European multi-storey garages require care; Area View 360° camera helps.', de: 'Mit 4,90 m Länge in engen Parkhäusern spürbar groß — 360°-Area-View-Kamera sehr empfehlenswert.', ru: 'Длина 4,90 м требует внимания на тесных парковках — камеры 360° очень выручают.' }
        },
        visibility: {
          specs: [
            { k: 'sightlines', v: { en: 'Clear Forward View · Long Estate Overhang', de: 'Gute Sicht vorn · Langes Kombi-Heck', ru: 'Хороший обзор вперёд · Длинная корма' } },
            { k: 'parkingAids', v: { en: 'Front & Rear Sensors + Rear Camera Std.', de: 'Einparkhilfe v./h. & Rückfahrkamera Serie', ru: 'Парктроники по кругу и камера в базе' } }
          ],
          note: { en: 'Standard rear camera and sensors take the stress out of parallel parking a nearly five-meter wagon.', de: 'Serienmäßige Rückfahrkamera und Sensoren erleichtern das Rangieren des knapp fünf Meter langen Kombis.', ru: 'Базовая камера и парктроники упрощают парковку пятиметрового универсала.' }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2024)' },
            { k: 'ncapBreakdown', v: '93% Adult · 87% Child' },
            { k: 'airbagsCount', v: { en: 'Up to 10 Airbags (Incl. Center & Rear Side)', de: 'Bis zu 10 Airbags (inkl. Mitte & Fond)', ru: 'До 10 подушек (вкл. центр и задние боковые)' } }
          ],
          note: { en: 'Top-tier 2024 Euro NCAP score (93% adult protection) with center and rear-side airbags.', de: 'Spitzenwertung im Euro NCAP 2024 (93 % Insassenschutz) mit bis zu 10 Airbags.', ru: 'Лидерский рейтинг Euro NCAP 2024 (93% защита взрослых) и до 10 подушек.' }
        },
        safetyTech: {
          specs: [
            { k: 'activeAssists', v: { en: '✓ Front Assist · ✓ Turn Assist · ✓ Exit Warning', de: '✓ Front Assist · ✓ Abbiegeassistent · ✓ Ausstiegswarner', ru: '✓ Front Assist · ✓ Контроль поворота и выхода' } },
            { k: 'driverAssists', v: { en: 'Travel Assist 2.5 & 2nd-Gen Matrix LED', de: 'Travel Assist 2.5 & Matrix-LED Gen. 2', ru: 'Travel Assist 2.5 и фары Matrix LED 2-го пок.' } }
          ],
          note: { en: '2nd-gen Matrix LED headlights feature 36 individual segments for razor-sharp night driving.', de: 'Matrix-LED der 2. Generation mit 36 Lichtsegmenten sorgt für herausragende Nachtsicht.', ru: 'Матричные фары 2-го поколения (36 сегментов) великолепно освещают ночную дорогу.' }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,841 mm' },
            { k: 'rearLegHead', v: { en: 'Executive Kneeroom · Tall Combi Headroom', de: 'Oberklasse-Beinfreiheit · Viel Kopffreiheit', ru: 'Огромный запас для ног · Высокий потолок' } }
          ],
          note: { en: 'Unrivaled rear legroom in the non-luxury segment; tall adults can cross their legs behind tall drivers.', de: 'Konkurrenzlose Beinfreiheit im Fond — selbst hinter großgewachsenen Fahrern bleibt üppig Luft.', ru: 'Абсолютный рекордсмен по простору сзади — можно закинуть ногу на ногу.' }
        },
        isofixEntry: {
          specs: [
            { k: 'isofixAccess', v: { en: '✓ 2× Rear ISOFIX + 1× Front Passenger ISOFIX', de: '✓ 2× ISOFIX hinten + 1× Beifahrersitz', ru: '✓ 2× ISOFIX сзади + 1× спереди' } }
          ],
          note: { en: 'Long rear doors and generous seat pitch handle bulky rear-facing child seats effortlessly.', de: 'Lange Fondtüren und riesiger Sitzabstand nehmen selbst große Reboarder mühelos auf.', ru: 'Длинные двери и огромный проём позволяют легко ставить любые детские кресла.' }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [
            { k: 'bootUpDown', v: '690 L / 1,920 L' },
            { k: 'loadSill', v: { en: '620 mm Low Sill · Electric Roller Cover Opt.', de: '620 mm Ladekante · E-Rollo optional', ru: 'Низкий порог 620 мм · Электрошторка (опц.)' } }
          ],
          note: { en: 'Cavernous 690 L seats-up bay (510 L on iV PHEV) dwarfs most mid-size luxury SUVs.', de: 'Riesige 690 Liter Normalvolumen (510 L beim iV PHEV) schlagen selbst große Oberklasse-SUVs.', ru: 'Исполинский багажник 690 л (510 л у гибрида iV) больше, чем у многих крупных кроссоверов.' }
        },
        seatUtility: {
          specs: [
            { k: 'foldingMech', v: { en: '60/40 Split + Boot Release Levers & Ski Hatch', de: '60/40 + Fernentriegelung & Durchlade', ru: '60/40 + рычаги в багажнике и лючок' } }
          ],
          note: { en: 'Clever cargo dividers, bag hooks, and flat folding backrests handle long furniture or skis cleanly.', de: 'Clevere Cargo-Elemente, Taschenhaken und ebene Ladefläche schlucken Sperrgut problemlos.', ru: 'Удобные фиксаторы груза, крючки и ровный пол при складывании спинок.' }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '580 kg' },
            { k: 'roofLoad', v: '100 kg' }
          ],
          note: { en: 'High 580 kg payload and 100 kg roof load support heavy family touring and roof tents.', de: '580 kg Zuladung und starke 100 kg Dachlast tragen problemlos auch Dachzelte.', ru: 'Запас 580 кг и целых 100 кг на крышу подходят даже для автопалаток.' }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [
            { k: 'kerbWeight', v: '1,575–1,860 kg' },
            { k: 'handlingChar', v: { en: 'Planted High-Speed Cruiser · Comfort Bias', de: 'Satter Geradeauslauf · Komfortfokus', ru: 'Монументальная устойчивость · Комфорт' } }
          ],
          note: { en: 'Built for effortless 160+ km/h autobahn cruising rather than tight B-road apex carving.', de: 'Gebaut für souveränes Reisetempo statt enger Kurvenhatz; extrem spurtreu.', ru: 'Создан для быстрой и спокойной езды по автобанам, а не резких поворотов.' }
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
        superbChauffeurSpace: {
          en: 'You want maximum cabin & boot room: 690 L luggage space and executive rear legroom beat luxury wagons costing €20k more.',
          de: 'Du willst maximalen Raumkomfort: 690 L Kofferraum und Chauffeur-Beinfreiheit schlagen teurere Premium-Kombis.',
          ru: 'Тебе нужен максимум простора: Багажник 690 л и королевский задний ряд превосходят более дорогие универсалы.'
        },
        superbLongParking: {
          en: 'You park daily in tight old-town garages: At 4.90 m long and 1.85 m wide, it needs space in narrow city bays.',
          de: 'Du parkst oft in engen Altstadt-Parkhäusern: 4,90 m Länge und 1,85 m Breite brauchen Platz.',
          ru: 'Ты часто паркуешься в тесных дворах: Длина 4,90 м и ширина 1,85 м требуют привычки.'
        },
        superbPhevCommute: {
          en: 'You can charge at home or work: The 25.7 kWh battery delivers 85–100 km real EV range plus 50 kW DC fast charging.',
          de: 'Du kannst zu Hause oder im Büro laden: Der 25,7-kWh-Akku schafft real 85–100 km elektrisch plus 50-kW-DC-Laden.',
          ru: 'У тебя есть зарядка дома или на работе: Батарея 25,7 кВт·ч даёт реальные 85–100 км на токе и быструю зарядку 50 кВт.'
        },
        superbPhevSmallerBoot: {
          en: 'You need the full 690 L under-floor boot: The iV hybrid battery reduces luggage volume to 510 L and adds ~240 kg.',
          de: 'Du brauchst die vollen 690 Liter: Der iV-Akku verkleinert den Kofferraum auf 510 L und bringt rund 240 kg Mehrgewicht.',
          ru: 'Тебе нужны все 690 литров багажника: Батарея iV уменьшает объём до 510 л и добавляет ~240 кг веса.'
        },
        superbNoChargePhev: {
          en: 'You never plug in to charge: Without regular charging, the heavier iV PHEV burns more fuel than the 2.0 TDI.',
          de: 'Du lädst nie an der Steckdose: Ohne regelmäßiges Laden verbraucht der schwere iV mehr als der 2.0 TDI.',
          ru: 'Ты не планируешь заряжать авто: Без розетки тяжёлый гибрид iV теряет выгоду перед 2.0 TDI.'
        },
        superbTdiAutobahn: {
          en: 'You cover 25,000+ km/year on motorways: 2.0 TDI efficiency, 1,100+ km tank range, and 2,000–2,200 kg towing are unbeatable.',
          de: 'Du fährst über 25.000 km/Jahr Autobahn: Effizienz, über 1.100 km Reichweite und 2.000–2.200 kg Zuglast sind top.',
          ru: 'Ты проезжаешь 25+ тыс. км в год по трассе: Запас хода 1 100+ км и прицеп до 2 200 кг вне конкуренции.'
        },
        superbMhevBudget: {
          en: 'You want the lowest entry price into Superb IV luxury: 1.5 TSI mHEV keeps upfront cost, tax, and insurance down.',
          de: 'Du suchst den günstigsten Einstieg in die Superb-Klasse: Der 1.5 TSI mHEV hält Kaufpreis und Fixkosten niedrig.',
          ru: 'Ты ищешь самый доступный вход в флагманский класс: 1.5 TSI mHEV экономит при покупке и на налогах.'
        },
        superbMhevLoaded: {
          en: 'You haul heavy trailers or cruise at 180+ km/h: 150 HP in a 1.6-ton flagship works harder on steep motorway grades.',
          de: 'Du ziehst schwere Anhänger oder fährst oft 180+ km/h: 150 PS im großen Kombi haben am Berg weniger Reserve.',
          ru: 'Ты часто ездишь с прицепом или очень быстро по автобану: 150 л.с. в большом кузове без запаса на подъёмах.'
        },
        superbPower265: {
          en: 'You want effortless flagship pace & AWD grip: 265 HP 2.0 TSI 4x4 hits 100 km/h in 5.7 s with 2,200 kg towing.',
          de: 'Du willst souveräne Oberklasse-Power & Allrad: 265 PS sprinten in 5,7 s auf 100 km/h bei 2.200 kg Zuglast.',
          ru: 'Тебе нужна флагманская динамика и полный привод: 265 л.с. разгоняют универсал за 5,7 с и тянут 2 200 кг.'
        },
        superbFuelThirst: {
          en: 'You prioritize minimum fuel bills: The 204–265 HP 2.0 TSI petrols drink 7–9.3 L/100km and cost more to insure.',
          de: 'Du achtest streng auf niedrige Spritkosten: Die 2.0-TSI-Benziner brauchen 7–9,3 L/100km und kosten mehr Unterhalt.',
          ru: 'Ты экономишь на топливе: Бензиновые 2.0 TSI расходуют 7–9,3 л/100 км и дороже в страховке.'
        },
        superbDryDsgTraffic: {
          en: 'You crawl daily in steep stop-and-go hills: Dry-clutch DQ200 7-DSG wears faster in heavy creeping traffic than wet-clutch boxes.',
          de: 'Du stehst täglich im Stop-and-Go am Berg: Das trockene DQ200-7-DSG verschleißt im Stau schneller als das Nass-DSG.',
          ru: 'Ты ежедневно стоишь в пробках на подъёмах: Сухое сцепление DQ200 7-DSG изнашивается быстрее мокрого.'
        }
      }
    },
    buyerFitGroups: {
      'phev-iv': {
        summary: {
          en: 'Game-changing 25.7 kWh plug-in hybrid flagship: 85–100 km real EV range, 50 kW DC fast charging, and 510 L Combi boot.',
          de: 'Starker Langstrecken-Plug-in-Hybrid: 25,7-kWh-Akku für 85–100 km E-Reichweite, 50-kW-DC-Laden und 510 L Kofferraum.',
          ru: 'Продвинутый гибрид с батареей 25,7 кВт·ч: 85–100 км реального электрохода, быстрая зарядка 50 кВт и 510 л багажника.'
        },
        ideal: ['superbChauffeurSpace', 'superbPhevCommute', 'globalPetrolCityZones'],
        skip: ['superbPhevSmallerBoot', 'superbNoChargePhev', 'superbLongParking']
      },
      'tsi-mhev': {
        summary: {
          en: 'Accessible mild-hybrid petrol entry offering full 690 L Combi space, Smart Dials, and 48V coasting efficiency.',
          de: 'Preiswerter Mildhybrid-Einstieg mit vollen 690 L Kofferraum, Smart Dials und 48V-Segelfunktion.',
          ru: 'Доступная бензиновая база с мягким гибридом 48V, полным багажником 690 л и шайбами Smart Dials.'
        },
        ideal: ['superbChauffeurSpace', 'superbMhevBudget', 'globalPetrolCityZones'],
        skip: ['superbMhevLoaded', 'superbLongParking', 'superbDryDsgTraffic']
      },
      'tsi-204': {
        summary: {
          en: 'Refined, fast 204 HP 2.0 TSI petrol tourer with wet 7-DSG, 690 L boot, and zero diesel emissions complexity.',
          de: 'Kultivierter, flotter 204-PS-Benziner mit nassem 7-DSG, 690 L Kofferraum und ohne AdBlue-/DPF-Technik.',
          ru: 'Тихий и быстрый бензиновый турер 204 л.с. с мокрым 7-DSG, багажником 690 л и без сложностей дизеля.'
        },
        ideal: ['superbChauffeurSpace', 'globalPetrolCityZones', 'superbTdiAutobahn'],
        skip: ['superbFuelThirst', 'superbLongParking', 'superbNoChargePhev']
      },
      'tsi-265-4x4': {
        summary: {
          en: 'Stealthy 265 HP AWD flagship wagon: 5.7 s sprint, Haldex all-wheel grip, 2,200 kg towing, and executive comfort.',
          de: 'Souveräner 265-PS-Allrad-Kombi: 5,7 s auf 100 km/h, Haldex-Traktion, 2.200 kg Anhängelast und Oberklasse-Komfort.',
          ru: 'Мощный полноприводный флагман (265 л.с.): 5,7 с до сотни, Haldex 4x4, прицеп 2 200 кг и бизнес-комфорт.'
        },
        ideal: ['superbChauffeurSpace', 'superbPower265', 'globalPetrolCityZones'],
        skip: ['superbFuelThirst', 'superbLongParking', 'superbMhevBudget']
      },
      'tdi-evo': {
        summary: {
          en: 'Traditional 150 HP autobahn marathon runner: 690 L boot, 1,200+ km tank range, and tough wet 7-DSG.',
          de: 'Klassischer 150-PS-Autobahn-Marathonläufer: 690 L Kofferraum, über 1.200 km Reichweite und robustes Nass-DSG.',
          ru: 'Классический дизель 150 л.с. для дальних трасс: багажник 690 л, запас хода 1 200+ км и мокрый DSG.'
        },
        ideal: ['superbChauffeurSpace', 'superbTdiAutobahn', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'superbLongParking', 'superbMhevLoaded']
      },
      'tdi-193-4x4': {
        summary: {
          en: 'Ultimate all-weather towing & autobahn flagship combining 400 Nm diesel range with Haldex 4x4 and 2,200 kg tow rating.',
          de: 'Ultimativer Allwetter- und Zugfahrzeug-Kombi mit 400 Nm Dieselkraft, Haldex-Allrad und 2.200 kg Anhängelast.',
          ru: 'Идеальный тягач для любой погоды: дизель 400 Н·м, полный привод Haldex 4x4 и прицеп до 2 200 кг.'
        },
        ideal: ['superbChauffeurSpace', 'superbTdiAutobahn', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'superbLongParking', 'superbMhevBudget']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized MQB Evo Flagship — Check Rear Brakes & DCC Pro Dampers',
          strengths: ['12-year anti-perforation warranty, full underbody aero shielding, and standard multi-link rear suspension.'],
          watchouts: ['Heavy curb weight wears front tyres faster; optional DCC Pro dual-valve dampers are costly to replace out of warranty.'],
          beforeYouBuy: ['Inspect tyre wear patterns across both axles and check for any damper misting on DCC Pro cars.']
        },
        de: {
          headline: 'Verzinktes MQB-Evo-Flaggschiff — Bremsen & DCC-Pro-Dämpfer prüfen',
          strengths: ['12 Jahre Durchrostungsgarantie, vollflächiger Unterbodenschutz und serienmäßige Mehrlenker-Hinterachse.'],
          watchouts: ['Hohes Fahrzeuggewicht belastet Vorderreifen; optionale DCC-Pro-Dämpfer sind außerhalb der Garantie teuer.'],
          beforeYouBuy: ['Reifenverschleiß rundum kontrollieren und bei DCC Pro auf trockene Stoßdämpfer achten.']
        },
        ru: {
          headline: 'Оцинкованный флагман MQB Evo — проверьте шины и стойки DCC Pro',
          strengths: ['12-летняя гарантия от коррозии, сплошная защита днища и многорычажка в базе.'],
          watchouts: ['Большая масса быстрее изнашивает передние шины; замена двухклапанных стоек DCC Pro недёшева.'],
          beforeYouBuy: ['Проверьте равномерность износа шин и сухость амортизаторов (особенно с DCC Pro).']
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Fast 13" MIB4 + Physical Smart Dials — Verify Software & ADAS Calibration',
          strengths: ['New MIB4 infotainment and tactile Smart Dials eliminate the lag and frustration of earlier VAG touch sliders.'],
          watchouts: ['Complex Travel Assist radar/camera suite and optional DCC Pro valves require clean calibration and updates.'],
          beforeYouBuy: ['Test all three Smart Dials press/rotate functions, 13" screen smoothness, and ADAS lane/cruise operation.']
        },
        de: {
          headline: 'Schnelles 13"-MIB4 & Smart Dials — Software & Assistenz testen',
          strengths: ['Neues MIB4-System und physische Smart Dials beseitigen die Bedien-Schwächen früherer Touch-Generationen.'],
          watchouts: ['Umfangreiche Travel-Assist-Sensorik und DCC Pro reagieren empfindlich auf unkalibrierte Scheiben- oder Stoßstangen-Reparaturen.'],
          beforeYouBuy: ['Alle drei Smart Dials (Dreh- und Druckfunktion), MIB4-Display und Travel Assist auf der Probefahrt testen.']
        },
        ru: {
          headline: 'Быстрая MIB4 13" и шайбы Smart Dials — проверьте софт и ассистенты',
          strengths: ['Новая система MIB4 и физические шайбы Smart Dials избавили салон от лагов прежних сенсорных систем.'],
          watchouts: ['Сложные датчики Travel Assist и клапаны DCC Pro чувствительны к некачественному кузовному ремонту.'],
          beforeYouBuy: ['Проверьте нажатие и вращение всех трёх шайб Smart Dials, отклик экрана 13" и работу Travel Assist.']
        }
      },
      interiorQualityFeatures: {
        en: {
          headline: 'Executive Cabin Benchmark — Smart Dials & Column Shifter Shine',
          strengths: ['Physical Smart Dials, huge steering-column-freed center console, and optional AGR massage/ventilation seats.'],
          watchouts: ['Gloss-black trim inserts show fingerprints; verify heated/ventilated seat fans run quietly.'],
          beforeYouBuy: ['Inspect Smart Dial OLED screens for crisp display and test wireless cooled phone charging pad.']
        },
        de: {
          headline: 'Oberklasse-Innenraum — Smart Dials & riesige Mittelkonsole überzeugen',
          strengths: ['Physische Smart Dials, enorme Ablage dank Lenkstock-Hebel und optionale AGR-Sitze mit Massage & Belüftung.'],
          watchouts: ['Klavierlack-Einlagen sind kratz- und fingerabdruckempfindlich; Sitzbelüftungs-Lüfter auf Geräusche prüfen.'],
          beforeYouBuy: ['OLED-Anzeigen der Smart Dials sowie die gekühlte induktive Ladeschale testen.']
        },
        ru: {
          headline: 'Эталонный салон — шайбы Smart Dials и огромная консоль',
          strengths: ['Удобные шайбы Smart Dials, гигантский бокс благодаря селектору на руле и опциональные кресла AGR с вентиляцией.'],
          watchouts: ['Глянцевые вставки собирают отпечатки; проверьте тихую работу вентиляторов обдува сидений.'],
          beforeYouBuy: ['Убедитесь в чёткости мини-экранов в шайбах Smart Dials и работе беспроводной зарядки.']
        }
      }
    },
    dossierGroups: {
      'standard-chassis': ['buildQualityRust', 'electronicsReliability', 'interiorQualityFeatures']
    },

    sharedGearboxes: {
      'dq400e-6dsg': {
        category: 'automatic',
        label: { en: '6-Speed Hybrid DSG', de: '6-Gang-Hybrid-DSG', ru: '6-ст. Гибридный DSG' },
        shortLabel: { en: '6-DSG', de: '6-DSG', ru: '6-DSG' },
        subLabel: { en: 'DQ400e evo · Hybrid Wet Dual-Clutch', de: 'DQ400e evo · Hybrid-Nass-DSG', ru: 'DQ400e evo · Гибридный мокрый DSG' },
        specOverrides: { gearbox: '@dsg6Wet', clutchDmf: '@dualClutchWet', driveline: 'FWD · Open Diff' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ400e evo 6-Speed Wet DSG + 85 kW E-Motor', de: 'VW DQ400e evo 6-Gang-Nass-DSG + 85-kW-E-Motor', ru: 'VW DQ400e evo 6-ст. Мокрый DSG + эл. мотор 85 кВт' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse + K0 Decoupler', de: '6 Vorwärts + Rückwärts + K0-Kupplung', ru: '6 вперёд + задняя + муфта K0' } },
                { k: 'fluidService', v: { en: 'DQ400e DSG Fluid (~60,000 km)', de: 'DQ400e DSG-Öl (~60.000 km)', ru: 'Масло DSG DQ400e (~60 тыс. км)' } }
              ],
              note: { en: 'Updated PHEV wet-clutch box paired with the 1.5 TSI evo2 for seamless EV/petrol handoffs.', de: 'Weiterentwickeltes PHEV-Nass-DSG für nahtlose Übergänge zwischen E-Antrieb und 1.5 TSI evo2.', ru: 'Обновлённый мокрый гибридный робот для незаметного перехода между электротягой и 1.5 TSI evo2.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Wet 6-DSG Hybrid Unit', 'Service Oil 60k km'], de: ['Nasses Hybrid-6-DSG', 'Ölwechsel 60 Tkm'], ru: ['Мокрый 6-DSG гибрид', 'ТО масла 60 тыс. км'] } }
        },
        dossier: {
          en: {
            headline: 'DQ400e evo 6-Speed Hybrid DSG — Smooth EV Integration, 60k Oil Service',
            strengths: ['Wet multi-plate clutches handle 350–400 Nm combined torque smoothly with silent EV launches.'],
            watchouts: ['Complex K0 decoupler clutch and mechatronic unit require strict 60,000 km fluid maintenance.'],
            beforeYouBuy: ['Test EV-to-petrol kickdown transition and verify 60,000 km DSG oil changes on higher-mileage cars.']
          },
          de: {
            headline: 'DQ400e evo 6-Gang-Hybrid-DSG — Harmonie aus E-Antrieb & Benziner',
            strengths: ['Nasse Kupplungen meistern 350–400 Nm Systemdrehmoment geschmeidig und lautlos beim Anfahren.'],
            watchouts: ['K0-Trennkupplung und Mechatronik verlangen konsequente 60.000-km-Ölwechsel.'],
            beforeYouBuy: ['Übergang vom E-Modus zum Benziner unter Last testen und 60-Tkm-DSG-Service prüfen.']
          },
          ru: {
            headline: 'Гибридный DQ400e evo 6-DSG — плавный переход, ТО раз в 60 тыс. км',
            strengths: ['Мокрое сцепление спокойно держит 350–400 Н·м и обеспечивает плавный старт на электротяге.'],
            watchouts: ['Сложная муфта K0 и мехатроник требуют строгой замены масла каждые 60 тыс. км.'],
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
      },
      'dq200-7dsg-mhev': {
        category: 'automatic',
        label: { en: '7-Speed Dry DSG (mHEV)', de: '7-Gang-Trocken-DSG (mHEV)', ru: '7-ст. Сухой DSG (mHEV)' },
        shortLabel: { en: '7-DSG', de: '7-DSG', ru: '7-DSG' },
        subLabel: { en: 'DQ200 · Dry Dual-Clutch 48V', de: 'DQ200 · Trocken-DSG 48V', ru: 'DQ200 · Сухой робот 48V' },
        specOverrides: { gearbox: '@dsg7Dry', clutchDmf: '@dualClutchDry', driveline: 'FWD · Open Diff' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ200 7-Speed Dry DSG + 48V Coasting', de: 'VW DQ200 7-Gang-Trocken-DSG + 48V-Segeln', ru: 'VW DQ200 7-ст. Сухой DSG + 48V накат' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (250 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 250 Nm)', ru: '7 вперёд + задняя (до 250 Н·м)' } },
                { k: 'fluidService', v: { en: 'Dry Clutches · Gear/Mechatronic Oil Check (~80,000 km)', de: 'Trockenkupplung · Ölstand prüfen (~80.000 km)', ru: 'Сухие сцепления · Проверка масел (~80 тыс. км)' } }
              ],
              note: { en: 'Efficient dry-clutch 7-DSG tuned for 48V coasting; works harder in a 1.6-ton flagship than in a Golf.', de: 'Sparsames Trocken-DSG mit 48V-Segeln; im 1,6-Tonnen-Superb bei Stau stärker gefordert.', ru: 'Экономичный сухой робот с накатом 48V; в крупном универсале требует бережного старта в пробках.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 7.3, badges: { en: ['Dry DQ200 + 48V mHEV', 'Watch City Clutch Wear'], de: ['Trocken-DSG + 48V mHEV', 'Stau-Verschleiß beachten'], ru: ['Сухой DQ200 + 48V', 'Беречь в пробках'] } }
        },
        dossier: {
          en: {
            headline: 'DQ200 7-DSG mHEV — Smooth Highway Shifts, Dry Clutch Works Harder in Heavy Estate',
            strengths: ['Fast gear changes and 48V engine-off coasting maximize motorway fuel savings.'],
            watchouts: ['Dry dual-clutch pack faces higher thermal load in a 1,575 kg wagon during steep stop-and-go traffic.'],
            beforeYouBuy: ['Test gentle uphill creeping in 2nd gear for clutch judder and verify smooth 48V coasting restarts.']
          },
          de: {
            headline: 'DQ200 7-DSG mHEV — Sparsam auf Strecke, Trockenkupplung im Stau schonen',
            strengths: ['Schnelle Schaltvorgänge und 48V-Segelfunktion senken den Praxisverbrauch spürbar.'],
            watchouts: ['Im 1.575 kg schweren Kombi wird die Trockenkupplung bei viel Berg-Stop-and-Go stärker belastet.'],
            beforeYouBuy: ['Anfahren bergauf im 2. Gang auf Ruckeln prüfen und sauberes Wiederanlassen beim Segeln testen.']
          },
          ru: {
            headline: 'DQ200 7-DSG mHEV — экономичен на трассе, аккуратнее в заторах',
            strengths: ['Быстрые переключения и накат 48V отлично экономят топливо на шоссе.'],
            watchouts: ['В тяжёлом 1,6-тонном универсале сухое сцепление быстрее греется в глухих пробках на подъёме.'],
            beforeYouBuy: ['Проверьте плавный старт в горку на 2-й передаче без вибраций и мягкий запуск от 48V.']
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
              note: { en: 'Tough wet-clutch 7-DSG built for high torque and relaxed low-rpm autobahn cruising.', de: 'Standfestes Nass-DSG für hohes Drehmoment und niedrige Autobahndrehzahlen.', ru: 'Надёжный мокрый 7-DSG под высокий крутящий момент и спокойную езду по автобану.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Wet-Clutch DQ381 DSG', 'Smooth & Durable'], de: ['Nass-DSG DQ381', 'Standfest & Sanft'], ru: ['Мокрый DQ381 DSG', 'Плавный и крепкий'] } }
        },
        dossier: {
          en: {
            headline: 'Tough Wet-Clutch DQ381 7-DSG — Halve the 120,000 km Oil Interval',
            strengths: ['Wet multi-plate clutches handle 320–360 Nm cleanly without dry-clutch shudder or overheating.'],
            watchouts: ['Change oil every 60,000–80,000 km rather than waiting 120,000 km to protect mechatronic sensors.'],
            beforeYouBuy: ['Check smooth D/R engagement when warm and ask for transmission fluid service records.']
          },
          de: {
            headline: 'Robustes Nass-DSG DQ381 — Ölwechsel alle 60–80 Tkm ratsam',
            strengths: ['Nasse Lamellenkupplungen verarbeiten 320–360 Nm souverän ohne Trockenkupplungs-Ruckeln.'],
            watchouts: ['Ein Ölwechsel alle 60–80 Tkm schützt die Mechatronik deutlich besser als das 120-Tkm-Intervall.'],
            beforeYouBuy: ['Warmgefahrenes Einlegen von D und R sowie vorhandene DSG-Service-Nachweise prüfen.']
          },
          ru: {
            headline: 'Выносливый мокрый DQ381 7-DSG — меняйте масло каждые 60–80 тыс. км',
            strengths: ['Мокрое сцепление легко переваривает 320–360 Н·м без перегревов и рывков.'],
            watchouts: ['Лучше менять масло каждые 60–80 тыс. км, не дожидаясь заводских 120 тыс. км.'],
            beforeYouBuy: ['Проверьте мягкость включения D и R на горячую и историю замены масла в коробке.']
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
                { k: 'architecture', v: { en: 'VW DQ381-7A 7-Speed Wet DSG + Haldex 4x4', de: 'VW DQ381-7A 7-Gang-Nass-DSG + Haldex-Allrad', ru: 'VW DQ381-7A 7-ст. Мокрый DSG + Haldex 4x4' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (420 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 420 Nm)', ru: '7 вперёд + задняя (до 420 Н·м)' } },
                { k: 'fluidService', v: { en: 'DSG Oil + Haldex Coupling Fluid (~60,000 km)', de: 'DSG-Öl + Haldex-Öl (~60.000 km)', ru: 'Масло DSG + масло муфты Haldex (~60 тыс. км)' } }
              ],
              note: { en: 'Pairs the wet-clutch DQ381 with Haldex 4x4 for 400 Nm launches and 2,200 kg towing.', de: 'Kombiniert das nasse DQ381 mit Haldex-Allrad für 400-Nm-Starts und 2.200 kg Anhängelast.', ru: 'Сочетает мокрый DQ381 с полным приводом Haldex для уверенных стартов 400 Н·м и прицепа 2 200 кг.' }
            },
            driveline: '@awdHaldex'
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.2, badges: { en: ['Wet DQ381 + Haldex 4x4', '2,200 kg Tow Rating'], de: ['Nass-DSG + Haldex 4x4', '2.200 kg Zuglast'], ru: ['Мокрый DSG + Haldex 4x4', 'Прицеп 2 200 кг'] } }
        },
        dossier: {
          en: {
            headline: 'DQ381 7-DSG + Haldex 4x4 — Service Both Fluids Every 60,000 km',
            strengths: ['Effortless wet-road and alpine grip with 400 Nm torque and 2,200 kg braked towing.'],
            watchouts: ['Haldex pump gauze screen clogs if fluid is neglected; adds weight and fuel burn over FWD.'],
            beforeYouBuy: ['Confirm both DSG and Haldex AWD fluid changes are documented and test tight full-lock turns.']
          },
          de: {
            headline: 'DQ381-DSG + Haldex-Allrad — Beide Öle alle 60.000 km wechseln',
            strengths: ['Souveräne Traktion bei Nässe und Schnee sowie starke 2.200 kg Anhängelast.'],
            watchouts: ['Ohne Haldex-Ölservice verstopft das Pumpensieb; etwas Mehrverbrauch durch Allradtechnik.'],
            beforeYouBuy: ['Nachweise für DSG- und Haldex-Ölwechsel prüfen und enge Kurven auf Verspannungen testen.']
          },
          ru: {
            headline: 'DQ381 DSG + Haldex 4x4 — обслуживайте оба узла каждые 60 тыс. км',
            strengths: ['Уверенный зацеп в любую погоду, тяга 400 Н·м и буксировка прицепа до 2 200 кг.'],
            watchouts: ['Сетка насоса Haldex забивается при экономии на замене масла.'],
            beforeYouBuy: ['Проверьте чеки по ТО DSG и Haldex и отсутствие толчков в крутом повороте.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' },
              action: { en: 'DQ381 DSG oil + Haldex AWD coupling fluid & screen clean', de: 'DQ381 DSG-Öl + Haldex-Ölwechsel mit Siebreinigung', ru: 'Замена масла DSG DQ381 и Haldex с чисткой сетки' },
              cost: '€420–€580'
            }
          ],
          critical: []
        }
      }
    },

    engines: [
      {
        id: '1.5-tsi-iv-204',
        engineRef: 'vag-1.5-tsi-phev-204',
        defaultGearboxId: 'dq400e-6dsg',
        gearboxes: [{ id: 'dq400e-6dsg', isDefault: true }],
        buyerFitGroup: 'phev-iv',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'hybrid',
        hp: 204,
        drivetrain: 'FWD',
        engineBadge: '1.5 TSI iV • 204 HP PHEV',
        engineSubLabel: {
          en: '1.5L TSI evo2 + 85 kW E-Motor PHEV (11/2023–Present) • 6-DSG • FWD',
          de: '1.5L TSI evo2 + 85 kW E-Motor PHEV (11/2023–Heute) • 6-DSG • FWD',
          ru: '1.5L TSI evo2 + эл. мотор 85 кВт PHEV (11/2023–н.в.) • 6-DSG • FWD'
        },
        originalMsrp: { en: '€51,400 New', de: '51.400 € Neu', ru: '€51 400 новый' },
        estUsedPrice: '€40,800',
        perkLabel: { en: '85–100 km EV Range • 50 kW DC Fast Charge • Wet 6-DSG', de: '85–100 km E-Reichweite • 50-kW-DC-Laden • Nass-6-DSG', ru: '85–100 км на токе • Быстрая зарядка 50 кВт • Мокрый 6-DSG' },
        remarkablePositives: {
          en: [
            'Fast MIB4 & tough wet-clutch DQ400e 6-DSG',
            'Smooth 204 HP hybrid pull (8.1 s)',
            'Chauffeur rear legroom & 1,800 kg PHEV towing',
            'Silent 85–100 km EV range & Smart Dials',
            '50 kW DC fast charge & PHEV tax breaks'
          ],
          de: [
            'Schnelles MIB4 & robustes Nass-6-DSG DQ400e',
            'Kultivierter 204-PS-Hybrid-Antritt (8,1 s)',
            'Chauffeur-Beinfreiheit & 1.800 kg PHEV-Anhängelast',
            'Leise 85–100 km E-Reichweite & Smart Dials',
            '50-kW-DC-Laden & niedrige PHEV-Steuer'
          ],
          ru: [
            'Быстрая MIB4 и крепкий мокрый DQ400e 6-DSG',
            'Плавный гибридный разгон 204 л.с. (8,1 с)',
            'Рекордный задний ряд и прицеп 1 800 кг',
            'Тихие 85–100 км на токе и шайбы Smart Dials',
            'Зарядка DC 50 кВт и льготный налог PHEV'
          ]
        },
        notableNegatives: {
          en: [
            'HV coolant valves & charger pricey out of warranty',
            'Extra ~240 kg battery mass dulls agility',
            'Boot shrinks from 690 L to 510 L',
            '4.90 m length & 11.1 m turning circle',
            '60k km DSG oil service & regen disc rust'
          ],
          de: [
            'HV-Kühlventile & Lader außerhalb der Garantie teuer',
            'Rund 240 kg Akku-Mehrgewicht dämpfen Agilität',
            'Kofferraum schrumpft von 690 auf 510 Liter',
            '4,90 m Fahrzeuglänge & 11,1 m Wendekreis',
            '60-Tkm-DSG-Ölservice & Rost an hinteren Scheiben'
          ],
          ru: [
            'Клапаны HV и зарядник дороги после гарантии',
            'Лишние ~240 кг батареи снижают манёвренность',
            'Багажник урезан с 690 до 510 л',
            'Длина 4,90 м и разворот 11,1 м',
            'ТО DSG раз в 60 тыс. км и ржавчина задних дисков'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5 TSI iV PHEV (204 HP)', de: '1.5 TSI iV Plug-in-Hybrid (204 PS)', ru: '1.5 TSI iV PHEV (204 л.с.)' },
          gearbox: '@dsg6Wet',
          clutchDmf: '@dualClutchWet',
          bootVolume: '510 L / 1,770 L',
          towingBraked: '1,800 kg',
          sprint0100: '8.1 s',
          topSpeed: '220 km/h',
          realWorldFuel: '1.6–3.4 L/100km (Chg)',
          tankRange: '45 L + 25.7 kWh (~85–100 km EV)',
          euroNorm: 'Euro 6e (PHEV)',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Wet 6-DSG Hybrid Unit', 'Service Oil 60k km'], de: ['Nasses Hybrid-6-DSG', 'Ölwechsel 60 Tkm'], ru: ['Мокрый 6-DSG гибрид', 'ТО масла 60 тыс. км'] } },
          buildQualityRust: { score: 8.4, badges: { en: ['Galvanized MQB Evo', 'Multi-Link Rear Std.'], de: ['Verzinkter MQB Evo', 'Mehrlenker-HA Serie'], ru: ['Оцинкованный MQB Evo', 'Многорычажка в базе'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Fast MIB4 + Smart Dials', 'HV + 50 kW DC Bus'], de: ['Schnelles MIB4 + Dials', 'HV- & 50-kW-Technik'], ru: ['Быстрая MIB4 + Dials', 'Сложная HV-сеть'] } },
          rideNoiseComfort: { score: 8.9, badges: { en: ['Silent EV Commuting', '~66.5 dB Executive'], de: ['Flüsterleise im E-Modus', '~66,5 dB Oberklasse'], ru: ['Бесшумный режим EV', '~66,5 дБ Бизнес-класс'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Physical Smart Dials', '13" MIB4 Screen'], de: ['Physische Smart Dials', '13"-MIB4-Display'], ru: ['Шайбы Smart Dials', 'Экран 13" MIB4'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['4.90m Flagship Length', '11.1m Turning Circle'], de: ['4,90m Flaggschiff-Länge', '11,1m Wendekreis'], ru: ['Длина 4,90м', 'Разворот 11,1м'] } },
          safetyProtection: { score: 9.3, badges: { en: ['5★ Euro NCAP (2024)', '93% Adult · 10 Airbags'], de: ['5★ Euro NCAP (2024)', '93% Schutz · 10 Airbags'], ru: ['5★ Euro NCAP (2024)', '93% защита · 10 подуш.'] } },
          passengerSpaceErgonomics: { score: 9.7, badges: { en: ['Chauffeur Rear Legroom', '3× ISOFIX Points'], de: ['Chauffeur-Beinfreiheit', '3× ISOFIX'], ru: ['Рекорд места сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['510L / 1,770L Boot', 'Battery Raised Floor'], de: ['510L / 1.770L Kofferraum', 'Erhöhter Ladeboden'], ru: ['Багажник 510 / 1770л', 'Без подполья'] } },
          payloadTowing: { score: 8.9, badges: { en: ['1,800 kg PHEV Towing', '100 kg Roof Load'], de: ['1.800 kg PHEV-Zuglast', '100 kg Dachlast'], ru: ['Прицеп 1 800 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 7.6, badges: { en: ['8.1s 0–100 km/h', '220 km/h Top'], de: ['8,1s 0–100 km/h', '220 km/h Spitze'], ru: ['8,1с до 100 км/ч', 'Макс. 220 км/ч'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Planted Cruise Bias', '+240 kg Battery Mass'], de: ['Ruhiger Geradeauslauf', '+240 kg Akkugewicht'], ru: ['Плавный крейсер', '+240 кг батареи'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['Regen + 4× Discs', '~34.8m Stopping'], de: ['Rekup. + 4× Scheiben', '~34,8m Bremsweg'], ru: ['Рекуп. + 4× диски', 'Торможение ~34,8м'] } },
          efficiencyFuel: { score: 9.6, badges: { en: ['1.6–3.4 L/100km (Chg)', '85–100 km EV Range'], de: ['1,6–3,4 L/100km (gel.)', '85–100 km E-Reichweite'], ru: ['1,6–3,4 л/100 км (зар.)', '85–100 км на токе'] } },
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
                  risk: { en: 'HV isolation fault disabling EV drive or fast charge', de: 'HV-Isolationsfehler blockiert E-Betrieb oder Schnellladen', ru: 'Ошибка изоляции отключает электротягу или зарядку' },
                  damage: '€2,800+'
                },
                {
                  when: { en: '60,000–110,000 km', de: '60.000–110.000 km', ru: '60–110 тыс. км' },
                  action: { en: 'Rear brake discs corroded from regen braking', de: 'Hintere Bremsscheiben durch Rekuperation verrostet', ru: 'Коррозия задних дисков из-за рекуперации' },
                  cost: '€340–€520',
                  risk: { en: 'Failed safety inspection', de: 'HU-Durchfall wegen Tragbild', ru: 'Провал техосмотра по тормозам' },
                  damage: '€650+'
                }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['High 100 km EV Demand', 'Strong Fleet Appeal'], de: ['Hohe Nachfrage (100 km EV)', 'Starker Flotten-Hit'], ru: ['Спрос на 100 км EV', 'Ликвидный гибрид'] } }
        }
      },
      {
        id: '1.5-tsi-iv-272',
        defaultGearboxId: 'dq400e-6dsg',
        gearboxes: [{ id: 'dq400e-6dsg', isDefault: true }],
        buyerFitGroup: 'phev-iv',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'hybrid',
        hp: 272,
        drivetrain: 'FWD',
        engineBadge: '1.5 TSI iV • 272 HP PHEV',
        engineSubLabel: {
          en: '1.5L TSI evo2 + E-Motor High-Output PHEV (02/2026–Present) • 6-DSG • FWD',
          de: '1.5L TSI evo2 + E-Motor High-Output PHEV (02/2026–Heute) • 6-DSG • FWD',
          ru: '1.5L TSI evo2 + эл. мотор High-Output PHEV (02/2026–н.в.) • 6-DSG • FWD'
        },
        originalMsrp: { en: '€55,900 New', de: '55.900 € Neu', ru: '€55 900 новый' },
        estUsedPrice: '€47,500',
        perkLabel: { en: '272 HP / 400 Nm Flagship PHEV • 7.1 s Sprint • 2,000 kg Tow', de: '272 PS / 400 Nm Top-PHEV • 7,1 s Sprint • 2.000 kg Zuglast', ru: '272 л.с. / 400 Н·м Топ-PHEV • 7,1 с • Прицеп 2 000 кг' },
        remarkablePositives: {
          en: [
            '8-yr HV battery warranty & wet DQ400e 6-DSG',
            'Flagship 272 HP / 400 Nm (7.1 s)',
            'Uprated 2,000 kg towing & chauffeur rear room',
            '85–95 km EV commute & 340 mm front brakes',
            '50 kW DC charge & low PHEV road tax'
          ],
          de: [
            '8 Jahre Akku-Garantie & robustes Nass-6-DSG DQ400e',
            'Top-PHEV mit 272 PS / 400 Nm (7,1 s)',
            'Starke 2.000 kg Anhängelast & riesiger Fond',
            '85–95 km E-Pendeln & 340-mm-Bremse vorn',
            '50-kW-DC-Laden & niedrige PHEV-Steuer'
          ],
          ru: [
            'Гарантия 8 лет на АКБ и мокрый DQ400e 6-DSG',
            'Флагманские 272 л.с. / 400 Н·м (7,1 с)',
            'Прицеп до 2 000 кг и простор бизнес-класса',
            '85–95 км на токе и диски 340 мм спереди',
            'Быстрая зарядка 50 кВт и льготный налог PHEV'
          ]
        },
        notableNegatives: {
          en: [
            '400 Nm stresses K0 clutch & HV cooling',
            'FWD-only 400 Nm spins wheels in the wet',
            'Boot drops from 690 L to 510 L',
            'Extra ~240 kg mass & 11.1 m turning circle',
            'Steep €47,500 entry price & front tyre wear'
          ],
          de: [
            '400 Nm belasten K0-Kupplung & HV-Kühlung stärker',
            '400 Nm rein vorn zerren bei Nässe',
            'Kofferraum schrumpft von 690 auf 510 Liter',
            'Rund 240 kg Mehrgewicht & 11,1 m Wendekreis',
            'Hoher Einstiegspreis (47.500 €) & Vorderreifen-Verschleiß'
          ],
          ru: [
            '400 Н·м сильнее нагружают муфту K0 и охлаждение HV',
            '400 Н·м на передней оси буксуют на мокром',
            'Багажник урезан с 690 до 510 л',
            'Лишние ~240 кг массы и разворот 11,1 м',
            'Высокая цена (€47 500) и износ передних шин'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5 TSI iV High-Output (272 HP)', de: '1.5 TSI iV High-Output (272 PS)', ru: '1.5 TSI iV High-Output (272 л.с.)' },
          forcedInduction: '@hybridEMotor',
          injection: '@direct',
          gearbox: '@dsg6Wet',
          clutchDmf: '@dualClutchWet',
          bootVolume: '510 L / 1,770 L',
          towingBraked: '2,000 kg',
          sprint0100: '7.1 s',
          topSpeed: '225 km/h',
          peakTorque: '400 Nm Combined',
          passingPunch: { en: 'Very Strong · 400 Nm E-Boost', de: 'Sehr kräftig · 400 Nm E-Boost', ru: 'Мощный электроподхват 400 Н·м' },
          realWorldFuel: '1.8–3.8 L/100km (Chg)',
          tankRange: '45 L + 25.7 kWh (~85–95 km EV)',
          euroNorm: 'Euro 6e (PHEV)',
          taxInsurance: '@tierLow',
          timingDrive: '@belt',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.8,
            badges: { en: ['272 HP High-Load PHEV', '8-Yr HV Battery Warranty'], de: ['272-PS-Top-PHEV', '8 J. Akku-Garantie'], ru: ['Топ-PHEV 272 л.с.', 'Гарантия 8 лет на АКБ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.5 TSI evo2 + High-Output E-Motor (272 HP)', de: '1.5 TSI evo2 + E-Motor (272 PS)', ru: '1.5 TSI evo2 + эл. мотор (272 л.с.)' } },
                  { k: 'engineCode', v: 'DUCB + High-Output E-Motor' },
                  { k: 'displacement', v: '1,498 cc · I4 Turbo + PHEV' },
                  { k: 'output', v: { en: '200 kW (272 HP) Combined', de: '200 kW (272 PS) Systemleistung', ru: '200 кВт (272 л.с.) суммарно' } }
                ],
                note: { en: '2026 uprated PHEV calibration unlocking 272 HP and 400 Nm combined output alongside 340 mm front brakes.', de: '2026 eingeführte Leistungsstufe mit 272 PS, 400 Nm Systemdrehmoment und größerer 340-mm-Bremse.', ru: 'Мощная версия 2026 года на 272 л.с. и 400 Н·м с увеличенными передними тормозами.' }
              },
              forcedInduction: '@hybridEMotor',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: '272 HP Flagship PHEV — Rapid 400 Nm Pace, Strict DSG & HV Care',
                strengths: ['Delivers 2.0 TSI-level acceleration with 85–95 km electric commuting and 2,000 kg towing.'],
                watchouts: ['400 Nm pushes the DQ400e wet DSG and front tyres harder than the 204 HP version.'],
                beforeYouBuy: [
                  'Confirm battery State-of-Health (SoH) and test full-throttle hybrid boost stability.',
                  'Inspect front tyre tread wear and verify annual engine oil services.',
                  'Check factory warranty coverage on 2026+ examples.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil service (moisture purge) & front tyre rotation', cost: '€220–€310', ifIgnored: 'Water-in-oil emulsion', damageCost: '€750+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'DQ400e DSG fluid (60k km), spark plugs & brake fluid', cost: '€480–€680', ifIgnored: 'K0 clutch & mechatronic wear', damageCost: '€1,800+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'HV coolant valves, rear discs & thermostat check', cost: '€680–€1,200', ifIgnored: 'HV thermal fault', damageCost: '€2,200–€3,400' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: '12V auxiliary battery, multi-link bushes & dampers', cost: '€640–€1,150', ifIgnored: 'Bordnetz / suspension play', damageCost: '€1,500+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + HV/engine coolant flush', cost: '€750–€1,100', ifIgnored: 'Timing belt failure', damageCost: '€3,500–€5,200' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Onboard charger / HV battery module health check', cost: '€1,200–€2,400', ifIgnored: 'Loss of charging capability', damageCost: '€3,500+' }
                ]
              },
              de: {
                headline: '272-PS-Top-PHEV — Starke 400 Nm, DSG & HV konsequent warten',
                strengths: ['Verbindet 2.0-TSI-Fahrleistungen mit 85–95 km E-Reichweite und 2.000 kg Zuglast.'],
                watchouts: ['400 Nm belasten das DQ400e-Getriebe und die Vorderreifen spürbar stärker als beim 204-PS-iV.'],
                beforeYouBuy: [
                  'Batterie-SoH prüfen und Übergang unter Volllast testen.',
                  'Vorderreifen-Verschleiß sowie jährliche Ölwechsel kontrollieren.',
                  'Restgarantie und Softwarestand bei jungen 2026+-Modellen prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & Räderwechsel', cost: '220–310 €', ifIgnored: 'Kondenswasser im Öl', damageCost: '750 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'DQ400e-DSG-Öl (60 Tkm) & Zündkerzen', cost: '480–680 €', ifIgnored: 'K0-Kupplungsverschleiß', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'HV-Kühlventile, hintere Scheiben & Thermostat', cost: '680–1.200 €', ifIgnored: 'HV-Kühlfehler', damageCost: '2.200–3.400 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: '12V-Batterie, Mehrlenker-Lager & Dämpfer', cost: '640–1.150 €', ifIgnored: 'Fahrwerksspiel', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemensatz & Kühlmittelspülung', cost: '750–1.100 €', ifIgnored: 'Zahnriemenriss', damageCost: '3.500–5.200 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Bordlader- & HV-Akku-Diagnose', cost: '1.200–2.400 €', ifIgnored: 'Lade-Ausfall', damageCost: '3.500 €+' }
                ]
              },
              ru: {
                headline: 'Топ-гибрид 272 л.с. — тяга 400 Н·м, строгий уход за DSG и HV',
                strengths: ['Сочетает динамику уровня 2.0 TSI с ходом 85–95 км на токе и прицепом 2 000 кг.'],
                watchouts: ['400 Н·м нагружают мокрую DSG DQ400e и передние шины сильнее версии на 204 л.с.'],
                beforeYouBuy: [
                  'Проверьте остаточную ёмкость батареи (SoH) и плавность работы при полном газе.',
                  'Оцените износ передних шин и историю ежегодной замены масла ДВС.',
                  'Уточните статус заводской гарантии на машинах 2026+ года.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла и ротация шин', cost: '€220–310', ifIgnored: 'Конденсат в масле', damageCost: '€750+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло DQ400e DSG (60 тыс.) и свечи', cost: '€480–680', ifIgnored: 'Износ сцепления K0', damageCost: '€1 800+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Клапаны HV, задние диски и термостат', cost: '€680–1 200', ifIgnored: 'Сбой охлаждения HV', damageCost: '€2 200–3 400' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'АКБ 12В, сайлентблоки и амортизаторы', cost: '€640–1 150', ifIgnored: 'Люфт подвески', damageCost: '€1 500+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ и антифриз', cost: '€750–1 100', ifIgnored: 'Обрыв ремня ГРМ', damageCost: '€3 500–5 200' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Диагностика бортового ЗУ и батареи', cost: '€1 200–2 400', ifIgnored: 'Отказ зарядки', damageCost: '€3 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Wet 6-DSG Hybrid Unit', '400 Nm High Load'], de: ['Nasses Hybrid-6-DSG', '400 Nm Last'], ru: ['Мокрый 6-DSG гибрид', 'Нагрузка 400 Н·м'] } },
          buildQualityRust: { score: 8.4, badges: { en: ['Galvanized MQB Evo', 'Multi-Link Rear Std.'], de: ['Verzinkter MQB Evo', 'Mehrlenker-HA Serie'], ru: ['Оцинкованный MQB Evo', 'Многорычажка в базе'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Fast MIB4 + Smart Dials', 'HV + 50 kW DC Bus'], de: ['Schnelles MIB4 + Dials', 'HV- & 50-kW-Technik'], ru: ['Быстрая MIB4 + Dials', 'Сложная HV-сеть'] } },
          rideNoiseComfort: { score: 8.9, badges: { en: ['Silent EV Commuting', '~66.5 dB Executive'], de: ['Flüsterleise im E-Modus', '~66,5 dB Oberklasse'], ru: ['Бесшумный режим EV', '~66,5 дБ Бизнес-класс'] } },
          interiorQualityFeatures: { score: 8.9, badges: { en: ['Physical Smart Dials', 'High-Spec Trims'], de: ['Physische Smart Dials', 'Meist Top-Ausstattung'], ru: ['Шайбы Smart Dials', 'Богатые версии'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['4.90m Flagship Length', '11.1m Turning Circle'], de: ['4,90m Flaggschiff-Länge', '11,1m Wendekreis'], ru: ['Длина 4,90м', 'Разворот 11,1м'] } },
          safetyProtection: { score: 9.3, badges: { en: ['5★ Euro NCAP (2024)', '93% Adult · 10 Airbags'], de: ['5★ Euro NCAP (2024)', '93% Schutz · 10 Airbags'], ru: ['5★ Euro NCAP (2024)', '93% защита · 10 подуш.'] } },
          passengerSpaceErgonomics: { score: 9.7, badges: { en: ['Chauffeur Rear Legroom', '3× ISOFIX Points'], de: ['Chauffeur-Beinfreiheit', '3× ISOFIX'], ru: ['Рекорд места сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['510L / 1,770L Boot', 'Battery Raised Floor'], de: ['510L / 1.770L Kofferraum', 'Erhöhter Ladeboden'], ru: ['Багажник 510 / 1770л', 'Без подполья'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg PHEV Towing', '100 kg Roof Load'], de: ['2.000 kg PHEV-Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 8.3, badges: { en: ['7.1s 0–100 km/h', '225 km/h Top'], de: ['7,1s 0–100 km/h', '225 km/h Spitze'], ru: ['7,1с до 100 км/ч', 'Макс. 225 км/ч'] } },
          midRangeTorquePassing: { score: 9.5, badges: { en: ['400 Nm Instant E-Boost', 'Rapid Passing'], de: ['400 Nm E-Boost', 'Starker Durchzug'], ru: ['400 Н·м Электроподхват', 'Мощный обгон'] } },
          handlingAgility: { score: 7.3, badges: { en: ['400 Nm FWD Wheelspin', '+240 kg Battery Mass'], de: ['400 Nm an Vorderachse', '+240 kg Akkugewicht'], ru: ['400 Н·м на передней оси', '+240 кг батареи'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['Larger 340mm Front Discs', 'Regen + 4× Discs'], de: ['Größere 340-mm-Scheiben', 'Rekup. + 4× Scheiben'], ru: ['Диски 340 мм спереди', 'Рекуп. + 4× диски'] } },
          efficiencyFuel: { score: 9.6, badges: { en: ['1.8–3.8 L/100km (Chg)', '85–95 km EV Range'], de: ['1,8–3,8 L/100km (gel.)', '85–95 km E-Reichweite'], ru: ['1,8–3,8 л/100 км (зар.)', '85–95 км на токе'] } },
          taxInsuranceNorm: { score: 8.8, badges: { en: ['PHEV Tax Breaks', 'Higher HP Insurance'], de: ['PHEV-Steuervorteil', 'Höhere PS-Klasse'], ru: ['Льготы PHEV', 'Выше страховка'] } },
          maintenanceRepairCosts: {
            score: 7.0,
            badges: { en: ['60k km DSG Oil', 'HV + Front Tyre Wear'], de: ['60 Tkm DSG-Öl', 'HV & Reifenverschleiß'], ru: ['Масло DSG 60 тыс.', 'HV и износ шин'] },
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
                  cost: '€750–€1,100'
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
                  cost: '€340–€520',
                  risk: { en: 'Failed safety inspection', de: 'HU-Durchfall wegen Tragbild', ru: 'Провал техосмотра по тормозам' },
                  damage: '€650+'
                }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Rare Flagship PHEV', 'High Initial Cost'], de: ['Seltener Top-PHEV', 'Hoher Neupreis'], ru: ['Редкий топ-гибрид', 'Высокая цена'] } }
        }
      },
      {
        id: '1.5-tsi-mhev-150',
        engineRef: 'vag-1.5-tsi-evo-150',
        defaultGearboxId: 'dq200-7dsg-mhev',
        gearboxes: [{ id: 'dq200-7dsg-mhev', isDefault: true }],
        buyerFitGroup: 'tsi-mhev',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '1.5 TSI mHEV • 150 HP',
        engineSubLabel: {
          en: '1.5L EA211 evo2 Mild-Hybrid (11/2023–Present) • 7-DSG • FWD',
          de: '1.5L EA211 evo2 Mildhybrid (11/2023–Heute) • 7-DSG • FWD',
          ru: '1.5L EA211 evo2 Мягкий гибрид (11/2023–н.в.) • 7-DSG • FWD'
        },
        originalMsrp: { en: '€41,500 New', de: '41.500 € Neu', ru: '€41 500 новый' },
        estUsedPrice: '€32,900',
        perkLabel: { en: 'Lowest Superb IV Entry Price • Full 690 L Boot • 48V Coasting', de: 'Günstigster Superb-Einstieg • Volle 690 L • 48V-Segeln', ru: 'Самый доступный вход • Полные 690 л • Накат 48V' },
        remarkablePositives: {
          en: [
            'No AdBlue, DPF, or heavy PHEV battery',
            'Lightest front axle for composed motorway tracking',
            'Full 690 L / 1,920 L boot & 1,600 kg towing',
            '66.5 dB quiet cabin & physical Smart Dials',
            'Lowest Superb entry (€32,900) & 1,060 km range'
          ],
          de: [
            'Ohne AdBlue, DPF oder schweren PHEV-Akku',
            'Leichteste Vorderachse für ruhigen Geradeauslauf',
            'Volle 690 L / 1.920 L Kofferraum & 1.600 kg Zuglast',
            '66,5 dB leise Kabine & physische Smart Dials',
            'Günstigster Einstieg (32.900 €) & 1.060 km Reichweite'
          ],
          ru: [
            'Без AdBlue, сажевого DPF и тяжёлой батареи PHEV',
            'Лёгкий передок для ровного хода по трассе',
            'Полный багажник 690 / 1 920 л и прицеп 1 600 кг',
            'Тихий салон 66,5 дБ и физические Smart Dials',
            'Минимальная цена (€32 900) и запас 1 060 км'
          ]
        },
        notableNegatives: {
          en: [
            'Dry-clutch DQ200 wears faster in city hills',
            '48V starter-generator & plastic pump add risk',
            'Modest 9.3 s sprint for a 1.6-ton flagship',
            '4.90 m length & 11.1 m turning circle',
            '5.8–6.6 L/100km petrol trails 2.0 TDI'
          ],
          de: [
            'Trockenes DQ200 verschleißt am Berg im Stau schneller',
            '48V-Startergenerator & Kunststoffpumpe erhöhen Risiko',
            'Gemächliche 9,3 s im 1,6-Tonnen-Flaggschiff',
            '4,90 m Fahrzeuglänge & 11,1 m Wendekreis',
            '5,8–6,6 L/100km Verbrauch höher als beim 2.0 TDI'
          ],
          ru: [
            'Сухой DQ200 быстрее изнашивается в горных пробках',
            'Узел 48V и пластиковая помпа повышают риск ремонта',
            'Скромный разгон 9,3 с для 1,6-тонного флагмана',
            'Длина 4,90 м и разворот 11,1 м',
            'Расход 5,8–6,6 л/100 км выше дизеля 2.0 TDI'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5 TSI mHEV (150 HP)', de: '1.5 TSI mHEV (150 PS)', ru: '1.5 TSI mHEV (150 л.с.)' },
          gearbox: '@dsg7Dry',
          clutchDmf: '@dualClutchDry',
          towingBraked: '1,600 kg',
          sprint0100: '9.3 s',
          topSpeed: '222 km/h',
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '66 L (~1,060 km)',
          euroNorm: 'Euro 6e',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 7.3, badges: { en: ['Dry DQ200 + 48V mHEV', 'Watch City Clutch Wear'], de: ['Trocken-DSG + 48V mHEV', 'Stau-Verschleiß beachten'], ru: ['Сухой DQ200 + 48V', 'Беречь в пробках'] } },
          buildQualityRust: { score: 8.4, badges: { en: ['Galvanized MQB Evo', 'Multi-Link Rear Std.'], de: ['Verzinkter MQB Evo', 'Mehrlenker-HA Serie'], ru: ['Оцинкованный MQB Evo', 'Многорычажка в базе'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Fast MIB4 + Smart Dials', '48V Mild-Hybrid Bus'], de: ['Schnelles MIB4 + Dials', '48V-Mildhybrid-Netz'], ru: ['Быстрая MIB4 + Dials', 'Бортсеть 48V'] } },
          rideNoiseComfort: { score: 8.8, badges: { en: ['Quiet Petrol Cruiser', '~66.5 dB Executive'], de: ['Ruhiger Benziner', '~66,5 dB Oberklasse'], ru: ['Тихий бензин', '~66,5 дБ Бизнес-класс'] } },
          interiorQualityFeatures: { score: 8.7, badges: { en: ['Physical Smart Dials', '13" MIB4 Screen'], de: ['Physische Smart Dials', '13"-MIB4-Display'], ru: ['Шайбы Smart Dials', 'Экран 13" MIB4'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['4.90m Flagship Length', '11.1m Turning Circle'], de: ['4,90m Flaggschiff-Länge', '11,1m Wendekreis'], ru: ['Длина 4,90м', 'Разворот 11,1м'] } },
          safetyProtection: { score: 9.3, badges: { en: ['5★ Euro NCAP (2024)', '93% Adult · 10 Airbags'], de: ['5★ Euro NCAP (2024)', '93% Schutz · 10 Airbags'], ru: ['5★ Euro NCAP (2024)', '93% защита · 10 подуш.'] } },
          passengerSpaceErgonomics: { score: 9.7, badges: { en: ['Chauffeur Rear Legroom', '3× ISOFIX Points'], de: ['Chauffeur-Beinfreiheit', '3× ISOFIX'], ru: ['Рекорд места сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['690L / 1,920L Boot', '620mm Low Sill'], de: ['690L / 1.920L Kofferraum', '620mm Ladekante'], ru: ['Багажник 690 / 1920л', 'Порог 620 мм'] } },
          payloadTowing: { score: 8.5, badges: { en: ['1,600 kg Towing', '100 kg Roof Load'], de: ['1.600 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 1 600 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 6.8, badges: { en: ['9.3s 0–100 km/h', '222 km/h Top'], de: ['9,3s 0–100 km/h', '222 km/h Spitze'], ru: ['9,3с до 100 км/ч', 'Макс. 222 км/ч'] } },
          handlingAgility: { score: 7.5, badges: { en: ['Lightest Front Axle', 'Planted Cruise Bias'], de: ['Leichteste Vorderachse', 'Satter Geradeauslauf'], ru: ['Лёгкий передок', 'Плавный крейсер'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.8m', 'Lighter Kerb Weight'], de: ['4× Scheiben · ~34,8m', 'Geringeres Gewicht'], ru: ['4× диски · ~34,8м', 'Меньше масса'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '1,060 km Tank Range'], de: ['5,8–6,6 L/100km', '1.060 km Reichweite'], ru: ['5,8–6,6 л/100 км', 'Запас 1 060 км'] } },
          taxInsuranceNorm: { score: 8.1, badges: { en: ['Euro 6e Petrol', 'Lowest Superb Tax'], de: ['Euro 6e Benziner', 'Günstigste Superb-Steuer'], ru: ['Euro 6e Бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.7,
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
                  when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' },
                  action: { en: 'DQ200 dry dual-clutch pack & flywheel replacement', de: 'DQ200-Trockenkupplung & ZMS erneuern', ru: 'Замена сухого сцепления и маховика DQ200' },
                  cost: '€1,250–€1,750',
                  risk: { en: 'Launch judder or odd/even gear loss', de: 'Anfahrruckeln oder Gang-Ausfall', ru: 'Рывки при старте или потеря передач' },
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
          depreciationResale: { score: 9.6, badges: { en: ['Accessible Entry Price', 'Strong Private Appeal'], de: ['Attraktiver Einstieg', 'Gefragter Benziner'], ru: ['Доступный вход', 'Спрос у частников'] } }
        }
      },
      {
        id: '2.0-tsi-204',
        engineRef: 'vag-2.0-tsi-evo4-204',
        defaultGearboxId: 'dq381-7dsg-fwd',
        gearboxes: [{ id: 'dq381-7dsg-fwd', isDefault: true }],
        buyerFitGroup: 'tsi-204',
        dossierGroup: 'standard-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 204,
        drivetrain: 'FWD',
        engineBadge: '2.0 TSI • 204 HP',
        engineSubLabel: {
          en: '2.0L EA888 evo4 Turbo (07/2024–Present) • 7-DSG • FWD',
          de: '2.0L EA888 evo4 Turbo (07/2024–Heute) • 7-DSG • FWD',
          ru: '2.0L EA888 evo4 Турбо (07/2024–н.в.) • 7-DSG • FWD'
        },
        originalMsrp: { en: '€46,800 New', de: '46.800 € Neu', ru: '€46 800 новый' },
        estUsedPrice: '€37,400',
        perkLabel: { en: '7.4 s Sprint • Tough Wet 7-DSG • Full 690 L Boot', de: '7,4 s Sprint • Robustes Nass-7-DSG • Volle 690 L', ru: '7,4 с до 100 • Мокрый 7-DSG • Полные 690 л' },
        remarkablePositives: {
          en: [
            'Tough wet DQ381 7-DSG; no AdBlue or 48V',
            'Brisk 7.4 s sprint & 245 km/h pace',
            'Full 690 L / 1,920 L boot & 2,000 kg towing',
            'Quiet 66.5 dB cabin & physical Smart Dials',
            '66 L tank yields ~890 km motorway range'
          ],
          de: [
            'Robustes Nass-DSG DQ381; ohne AdBlue oder 48V',
            'Flotte 7,4 s Sprintzeit & 245 km/h Spitze',
            'Volle 690 L / 1.920 L Kofferraum & 2.000 kg Zuglast',
            'Ruhige 66,5 dB Kabine & physische Smart Dials',
            '66-L-Tank ermöglicht ~890 km Autobahn-Reichweite'
          ],
          ru: [
            'Крепкий мокрый DQ381 7-DSG без AdBlue и 48V',
            'Бодрый разгон 7,4 с и 245 км/ч максималки',
            'Полный багажник 690 / 1 920 л и прицеп 2 000 кг',
            'Тихий салон 66,5 дБ и шайбы Smart Dials',
            'Бак 66 л даёт ~890 км запаса на трассе'
          ]
        },
        notableNegatives: {
          en: [
            'EA888 plastic water pump prone to seepage',
            'FWD-only struggles for grip on slick launches',
            '4.90 m length & 11.1 m turning circle',
            '6.9–7.9 L/100km mixed petrol thirst',
            'Higher tax, insurance & 60k km DSG oil'
          ],
          de: [
            'EA888-Kunststoff-Wasserpumpe neigt zu Kühlmittelverlust',
            'Frontantrieb ringt auf nassem Asphalt um Traktion',
            '4,90 m Fahrzeuglänge & 11,1 m Wendekreis',
            '6,9–7,9 L/100km Praxisverbrauch beim Benziner',
            'Höhere Steuer & Versicherung plus 60-Tkm-DSG-Öl'
          ],
          ru: [
            'Пластиковая помпа EA888 склонна к подтеканию',
            'Передний привод буксует при резком старте в дождь',
            'Длина 4,90 м и разворот 11,1 м',
            'Расход 6,9–7,9 л/100 км в смешанном цикле',
            'Выше налог и ТО DSG каждые 60 тыс. км'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0 TSI evo4 (204 HP)', de: '2.0 TSI evo4 (204 PS)', ru: '2.0 TSI evo4 (204 л.с.)' },
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '2,000 kg',
          sprint0100: '7.4 s',
          topSpeed: '245 km/h',
          realWorldFuel: '6.9–7.9 L/100km',
          tankRange: '66 L (~890 km)',
          euroNorm: 'Euro 6e',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Wet-Clutch DQ381 DSG', 'Smooth & Durable'], de: ['Nass-DSG DQ381', 'Standfest & Sanft'], ru: ['Мокрый DQ381 DSG', 'Плавный и крепкий'] } },
          buildQualityRust: { score: 8.4, badges: { en: ['Galvanized MQB Evo', 'Multi-Link Rear Std.'], de: ['Verzinkter MQB Evo', 'Mehrlenker-HA Serie'], ru: ['Оцинкованный MQB Evo', 'Многорычажка в базе'] } },
          electronicsReliability: { score: 7.8, badges: { en: ['Fast MIB4 + Smart Dials', 'No 48V/HV Complexity'], de: ['Schnelles MIB4 + Dials', 'Ohne 48V-/HV-Technik'], ru: ['Быстрая MIB4 + Dials', 'Без 48V и HV'] } },
          rideNoiseComfort: { score: 8.8, badges: { en: ['Quiet Petrol Cruiser', '~66.5 dB Executive'], de: ['Ruhiger Benziner', '~66,5 dB Oberklasse'], ru: ['Тихий бензин', '~66,5 дБ Бизнес-класс'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Physical Smart Dials', '13" MIB4 Screen'], de: ['Physische Smart Dials', '13"-MIB4-Display'], ru: ['Шайбы Smart Dials', 'Экран 13" MIB4'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['4.90m Flagship Length', '11.1m Turning Circle'], de: ['4,90m Flaggschiff-Länge', '11,1m Wendekreis'], ru: ['Длина 4,90м', 'Разворот 11,1м'] } },
          safetyProtection: { score: 9.3, badges: { en: ['5★ Euro NCAP (2024)', '93% Adult · 10 Airbags'], de: ['5★ Euro NCAP (2024)', '93% Schutz · 10 Airbags'], ru: ['5★ Euro NCAP (2024)', '93% защита · 10 подуш.'] } },
          passengerSpaceErgonomics: { score: 9.7, badges: { en: ['Chauffeur Rear Legroom', '3× ISOFIX Points'], de: ['Chauffeur-Beinfreiheit', '3× ISOFIX'], ru: ['Рекорд места сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['690L / 1,920L Boot', '620mm Low Sill'], de: ['690L / 1.920L Kofferraum', '620mm Ladekante'], ru: ['Багажник 690 / 1920л', 'Порог 620 мм'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Towing', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 8.3, badges: { en: ['7.4s 0–100 km/h', '245 km/h Top'], de: ['7,4s 0–100 km/h', '245 km/h Spitze'], ru: ['7,4с до 100 км/ч', 'Макс. 245 км/ч'] } },
          handlingAgility: { score: 7.5, badges: { en: ['Planted Cruise Bias', 'Neutral FWD Balance'], de: ['Ruhiger Geradeauslauf', 'Sicheres Fahrverhalten'], ru: ['Плавный крейсер', 'Понятный баланс'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.6m', 'Strong Pedal Bite'], de: ['4× Scheiben · ~34,6m', 'Gute Dosierung'], ru: ['4× диски · ~34,6м', 'Уверенный тормоз'] } },
          efficiencyFuel: { score: 6.2, badges: { en: ['6.9–7.9 L/100km', '890 km Tank Range'], de: ['6,9–7,9 L/100km', '890 km Reichweite'], ru: ['6,9–7,9 л/100 км', 'Запас 890 км'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 6e Petrol', '2.0L Tax & Insurance'], de: ['Euro 6e Benziner', '2.0L-Steuerklasse'], ru: ['Euro 6e Бензин', 'Налог 2.0 л'] } },
          maintenanceRepairCosts: {
            score: 7.7,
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
          depreciationResale: { score: 9.6, badges: { en: ['Clean Non-PHEV Petrol', 'Steady Private Demand'], de: ['Reiner Benziner', 'Stabile Nachfrage'], ru: ['Чистый бензин', 'Стабильный спрос'] } }
        }
      },
      {
        id: '2.0-tsi-265-4x4',
        defaultGearboxId: 'dq381-7dsg-awd',
        gearboxes: [{ id: 'dq381-7dsg-awd', isDefault: true }],
        buyerFitGroup: 'tsi-265-4x4',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 265,
        drivetrain: 'AWD',
        engineBadge: '2.0 TSI 4x4 • 265 HP',
        engineSubLabel: {
          en: '2.0L EA888 evo4 Turbo (04/2024–Present) • 7-DSG • 4x4 AWD',
          de: '2.0L EA888 evo4 Turbo (04/2024–Heute) • 7-DSG • 4x4 Allrad',
          ru: '2.0L EA888 evo4 Турбо (04/2024–н.в.) • 7-DSG • 4x4 Полный привод'
        },
        originalMsrp: { en: '€54,600 New', de: '54.600 € Neu', ru: '€54 600 новый' },
        estUsedPrice: '€44,200',
        perkLabel: { en: '5.7 s Rocket • 400 Nm • Haldex 4x4 • 2,200 kg Tow', de: '5,7 s Sprint • 400 Nm • Haldex 4x4 • 2.200 kg Zuglast', ru: '5,7 с до 100 • 400 Н·м • Haldex 4x4 • Прицеп 2 200 кг' },
        remarkablePositives: {
          en: [
            'EA888 evo4 chain & tough wet DQ381 7-DSG',
            'Blistering 5.7 s sprint & Haldex 4x4 grip',
            'Full 690 L boot & 2,200 kg braked towing',
            '5-star Euro NCAP & 340 mm front brakes',
            'Rare 265 HP sleeper holds enthusiast demand'
          ],
          de: [
            'EA888-evo4-Steuerkette & robustes Nass-DSG DQ381',
            'Starke 5,7 s Sprintzeit & Haldex-4x4-Traktion',
            'Volle 690 L Kofferraum & 2.200 kg Anhängelast',
            '5-Sterne Euro NCAP & 340-mm-Bremsscheiben vorn',
            'Seltener 265-PS-Sleeper mit Liebhaber-Nachfrage'
          ],
          ru: [
            'Цепь EA888 evo4 и крепкий мокрый DQ381 7-DSG',
            'Взрывные 5,7 с до 100 км/ч и зацеп Haldex 4x4',
            'Полные 690 л багажника и прицеп 2 200 кг',
            '5 звёзд Euro NCAP и диски 340 мм спереди',
            'Редкий мощный универсал с высоким спросом'
          ]
        },
        notableNegatives: {
          en: [
            'EA888 thermostat housing leaks past 80k km',
            'Comfort suspension still leans in tight bends',
            '4.90 m length & 11.1 m turning circle',
            'Thirsty 8.1–9.3 L/100km & high 265 HP tax',
            'Dual 60k km DSG + Haldex oil & tyre bills'
          ],
          de: [
            'EA888-Thermostatgehäuse schwitzt ab 80 Tkm gern',
            'Komfortfahrwerk neigt sich in engen Kurven spürbar',
            '4,90 m Fahrzeuglänge & 11,1 m Wendekreis',
            'Durstige 8,1–9,3 L/100km & hohe 265-PS-Steuer',
            'Doppelter 60-Tkm-DSG-/Haldex-Service & Reifenverschleiß'
          ],
          ru: [
            'Корпус термостата EA888 течёт после 80 тыс. км',
            'Комфортная подвеска кренится в резких поворотах',
            'Длина 4,90 м и разворот 11,1 м',
            'Высокий расход 8,1–9,3 л/100 км и налог за 265 л.с.',
            'Двойное ТО DSG + Haldex (60 тыс. км) и износ шин'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0 TSI evo4 4x4 (265 HP)', de: '2.0 TSI evo4 4x4 (265 PS)', ru: '2.0 TSI evo4 4x4 (265 л.с.)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          driveline: '@awdHaldex',
          towingBraked: '2,200 kg',
          sprint0100: '5.7 s',
          topSpeed: '250 km/h',
          peakTorque: '400 Nm @ 1,650 rpm',
          passingPunch: { en: 'Explosive · Instant 4x4 Surge', de: 'Explosiv · Müheloser Allrad-Schub', ru: 'Ураганный подхват · Полный привод' },
          realWorldFuel: '8.1–9.3 L/100km',
          tankRange: '66 L (~760 km)',
          euroNorm: 'Euro 6e',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.0,
            badges: { en: ['EA888 evo4 Chain Drive', 'Watch Thermostat Housing'], de: ['EA888 evo4 Steuerkette', 'Thermostatgehäuse prüfen'], ru: ['EA888 evo4 Цепь ГРМ', 'Проверить термостат'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TSI evo4 (265) I4 Turbo 4x4', de: '2.0 TSI evo4 (265) R4 Turbo 4x4', ru: '2.0 TSI evo4 (265) R4 Турбо 4x4' } },
                  { k: 'engineCode', v: 'DNPB' },
                  { k: 'displacement', v: '1,984 cc · I4 Turbo' },
                  { k: 'output', v: { en: '195 kW (265 HP)', de: '195 kW (265 PS)', ru: '195 кВт (265 л.с.)' } }
                ],
                note: { en: 'Top-output 265 HP / 400 Nm EA888 evo4 shared across VW Group performance flagships.', de: 'Kräftige 265-PS-/400-Nm-Ausbaustufe des EA888 evo4 mit robuster Steuerkette.', ru: 'Флагманская версия EA888 evo4 на 265 л.с. и 400 Н·м с крепкой цепью ГРМ.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: '265 HP Flagship EA888 evo4 — Strong Internals, Strict Cooling & AWD Service',
                strengths: ['4th-gen EA888 chain and 350 bar injection handle 265 HP effortlessly without early oil-consumption woes.'],
                watchouts: ['Plastic water-pump/thermostat housing seepage past 80k km; Haldex pump screen and DSG fluid need 60k km care.'],
                beforeYouBuy: [
                  'Inspect under the intake manifold for pink coolant crust.',
                  'Verify 10,000–12,000 km oil changes plus stamped DSG and Haldex 4x4 services.',
                  'Test tight full-lock U-turns for smooth Haldex AWD engagement.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Short oil service (10–12k km) & tyre check', cost: '€230–€320', ifIgnored: 'Chain tensioner wear', damageCost: '€950+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'DSG + Haldex oil service & spark plugs', cost: '€540–€740', ifIgnored: 'Haldex pump failure & misfires', damageCost: '€1,650+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Thermostat / water-pump housing & brake discs', cost: '€850–€1,350', ifIgnored: 'Coolant loss & overheating', damageCost: '€2,400–€3,800' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'PCV oil separator, multi-link bushes & dampers', cost: '€640–€1,050', ifIgnored: 'Oil leaks & uneven tyre wear', damageCost: '€1,500+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Intake valve walnut blast & chain stretch check', cost: '€780–€1,400', ifIgnored: 'Rough idle & chain rattle', damageCost: '€2,500–€4,000' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & turbocharger inspection', cost: '€1,250–€2,050', ifIgnored: 'Chain skip or boost loss', damageCost: '€3,600–€5,600' }
                ]
              },
              de: {
                headline: '265-PS-Topmodell EA888 evo4 — Solide Basis, Kühlung & Allrad pflegen',
                strengths: ['Moderne 4. Generation verkraftet 265 PS souverän ohne das alte Ölverbrauchs-Problem.'],
                watchouts: ['Thermostatgehäuse neigt ab 80 Tkm zum Schwitzen; DSG und Haldex verlangen 60-Tkm-Ölwechsel.'],
                beforeYouBuy: [
                  'Unter der Ansaugbrücke auf rosa Kühlmittelspuren prüfen.',
                  'Kurze Ölwechsel (10–12 Tkm) sowie DSG- und Haldex-Service belegen lassen.',
                  'Enge Kreisfahrt auf ruhigen Allrad-Lauf testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Kurzer Ölservice (10–12 Tkm)', cost: '230–320 €', ifIgnored: 'Kettenspanner-Verschleiß', damageCost: '950 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'DSG- + Haldex-Ölwechsel & Zündkerzen', cost: '540–740 €', ifIgnored: 'Haldex-Ausfall', damageCost: '1.650 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Thermostatgehäuse & Bremsscheiben', cost: '850–1.350 €', ifIgnored: 'Überhitzung', damageCost: '2.400–3.800 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Kurbelgehäuseentlüftung & Lager', cost: '640–1.050 €', ifIgnored: 'Ölschwitzen', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Einlassventile reinigen & Kette prüfen', cost: '780–1.400 €', ifIgnored: 'Leistungsverlust', damageCost: '2.500–4.000 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz & Turbolader prüfen', cost: '1.250–2.050 €', ifIgnored: 'Steuerzeiten-Sprung', damageCost: '3.600–5.600 €' }
                ]
              },
              ru: {
                headline: 'Флагман 265 л.с. EA888 evo4 — крепкий блок, следите за помпой и 4x4',
                strengths: ['Четвёртое поколение EA888 спокойно держит 265 л.с. без проблем с масложором.'],
                watchouts: ['Пластиковый корпус термостата/помпы подтекает к 80 тыс. км; DSG и Haldex нужно ТО каждые 60 тыс. км.'],
                beforeYouBuy: [
                  'Осмотрите зону под впуском на следы розового антифриза.',
                  'Проверьте замену масла раз в 10–12 тыс. км и чеки по ТО DSG и Haldex.',
                  'Протестируйте разворот с вывернутым рулём без вибраций полного привода.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Частая замена масла (10–12 тыс. км)', cost: '€230–320', ifIgnored: 'Износ натяжителя цепи', damageCost: '€950+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло DSG + Haldex и свечи зажигания', cost: '€540–740', ifIgnored: 'Отказ насоса Haldex', damageCost: '€1 650+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Корпус термостата / помпы и тормозные диски', cost: '€850–1 350', ifIgnored: 'Перегрев мотора', damageCost: '€2 400–3 800' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Маслоотделитель ВКГ и сайлентблоки', cost: '€640–1 050', ifIgnored: 'Течи масла', damageCost: '€1 500+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Чистка впуска и проверка цепи ГРМ', cost: '€780–1 400', ifIgnored: 'Потеря тяги', damageCost: '€2 500–4 000' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Замена цепи ГРМ и ревизия турбины', cost: '€1 250–2 050', ifIgnored: 'Перескок цепи', damageCost: '€3 600–5 600' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['Wet DQ381 + Haldex 4x4', '2,200 kg Tow Rating'], de: ['Nass-DSG + Haldex 4x4', '2.200 kg Zuglast'], ru: ['Мокрый DSG + Haldex 4x4', 'Прицеп 2 200 кг'] } },
          buildQualityRust: { score: 8.4, badges: { en: ['Galvanized MQB Evo', 'Multi-Link Rear Std.'], de: ['Verzinkter MQB Evo', 'Mehrlenker-HA Serie'], ru: ['Оцинкованный MQB Evo', 'Многорычажка в базе'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Fast MIB4 + Smart Dials', 'AWD + Travel Assist'], de: ['Schnelles MIB4 + Dials', 'Allrad + Assistenz'], ru: ['Быстрая MIB4 + Dials', '4x4 + Ассистенты'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['Quiet Autobahn Flyer', 'Often DCC Pro Fitted'], de: ['Leiser Schnellläufer', 'Oft mit DCC Pro'], ru: ['Тихий экспресс', 'Часто с DCC Pro'] } },
          interiorQualityFeatures: { score: 9.0, badges: { en: ['Physical Smart Dials', 'Top-Spec Trims Only'], de: ['Physische Smart Dials', 'Meist Sportline / L&K'], ru: ['Шайбы Smart Dials', 'Богатые комплектации'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['4.90m Flagship Length', '11.1m Turning Circle'], de: ['4,90m Flaggschiff-Länge', '11,1m Wendekreis'], ru: ['Длина 4,90м', 'Разворот 11,1м'] } },
          safetyProtection: { score: 9.4, badges: { en: ['5★ Euro NCAP (2024)', 'AWD All-Weather Grip'], de: ['5★ Euro NCAP (2024)', 'Allrad-Sicherheit'], ru: ['5★ Euro NCAP (2024)', 'Безопасность 4x4'] } },
          passengerSpaceErgonomics: { score: 9.7, badges: { en: ['Chauffeur Rear Legroom', '3× ISOFIX Points'], de: ['Chauffeur-Beinfreiheit', '3× ISOFIX'], ru: ['Рекорд места сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['690L / 1,920L Boot', '620mm Low Sill'], de: ['690L / 1.920L Kofferraum', '620mm Ladekante'], ru: ['Багажник 690 / 1920л', 'Порог 620 мм'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,200 kg Towing', '100 kg Roof Load'], de: ['2.200 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 200 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 9.5, badges: { en: ['5.7s 0–100 km/h', '250 km/h Top'], de: ['5,7s 0–100 km/h', '250 km/h Spitze'], ru: ['5,7с до 100 км/ч', 'Макс. 250 км/ч'] } },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm @ 1,650 rpm', 'Instant 4x4 Surge'], de: ['400 Nm ab 1.650 U/min', 'Explosiver Schub'], ru: ['400 Н·м с 1 650 об.', 'Мгновенный обгон'] } },
          handlingAgility: { score: 8.1, badges: { en: ['Haldex 4x4 Traction', 'Multi-Link Composure'], de: ['Haldex-Allrad-Traktion', 'Mehrlenker-Stabilität'], ru: ['Полный привод Haldex', 'Стабильность в дуге'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['340mm Front Discs', '~34.2m Stopping'], de: ['340-mm-Scheiben vorn', '~34,2m Bremsweg'], ru: ['Диски 340 мм спереди', 'Торможение ~34,2м'] } },
          efficiencyFuel: { score: 4.9, badges: { en: ['8.1–9.3 L/100km', 'AWD Petrol Thirst'], de: ['8,1–9,3 L/100km', 'Allrad-Durst'], ru: ['8,1–9,3 л/100 км', 'Расход 4x4'] } },
          taxInsuranceNorm: { score: 5.8, badges: { en: ['265 HP Insurance Tier', 'Higher CO2 Tax'], de: ['265-PS-Klasse', 'Höhere CO2-Steuer'], ru: ['Высокая страховка', 'Налог 265 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.7,
            badges: { en: ['DSG + Haldex Fluids', 'EA888 Pump & Tyres'], de: ['DSG- & Haldex-Service', 'Pumpe & Reifen'], ru: ['ТО DSG + Haldex', 'Помпа и шины'] },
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
          depreciationResale: { score: 9.6, badges: { en: ['Scarce 265 HP Sleeper', 'Enthusiast Demand'], de: ['Seltener 265-PS-Sleeper', 'Liebhaber-Nachfrage'], ru: ['Редкий мощный сарай', 'Спрос у ценителей'] } }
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
          en: '2.0L EA288 evo Turbo-Diesel (11/2023–Present) • 7-DSG • FWD',
          de: '2.0L EA288 evo Turbodiesel (11/2023–Heute) • 7-DSG • FWD',
          ru: '2.0L EA288 evo Турбодизель (11/2023–н.в.) • 7-DSG • FWD'
        },
        originalMsrp: { en: '€45,600 New', de: '45.600 € Neu', ru: '€45 600 новый' },
        estUsedPrice: '€36,500',
        perkLabel: { en: '1,200+ km Tank Range • Full 690 L Boot • Wet 7-DSG', de: '1.200+ km Reichweite • Volle 690 L • Nass-7-DSG', ru: 'Запас 1 200+ км • Полные 690 л • Мокрый 7-DSG' },
        remarkablePositives: {
          en: [
            'Tough wet DQ381 7-DSG & 210k km belt',
            'Effortless 360 Nm cruising & 222 km/h top',
            'Full 690 L boot & 2,000 kg braked towing',
            'Multi-link comfort & physical Smart Dials',
            '66 L tank yields 1,220 km range (5.0–5.8 L)'
          ],
          de: [
            'Robustes Nass-DSG DQ381 & 210-Tkm-Zahnriemen',
            'Souveräne 360 Nm Reisedrehmoment & 222 km/h Spitze',
            'Volle 690 L Kofferraum & 2.000 kg Anhängelast',
            'Mehrlenker-Komfort & physische Smart Dials',
            '66-L-Tank schafft 1.220 km Reichweite (5,0–5,8 L)'
          ],
          ru: [
            'Крепкий мокрый DQ381 7-DSG и ремень на 210 тыс. км',
            'Уверенная тяга 360 Н·м и 222 км/ч на трассе',
            'Полный багажник 690 л и прицеп 2 000 кг',
            'Комфорт многорычажки и физические Smart Dials',
            'Бак 66 л даёт 1 220 км хода (5,0–5,8 л/100 км)'
          ]
        },
        notableNegatives: {
          en: [
            'Twin-Dosing AdBlue & switchable pump risks',
            'Modest 9.3 s sprint when loaded uphill',
            '4.90 m length & 11.1 m turning circle',
            'Higher diesel tax than petrol or PHEV',
            '60k km DSG oil service & DPF short-trip dislike'
          ],
          de: [
            'Twin-Dosing-AdBlue & schaltbare Wasserpumpe als Risiko',
            'Gemächliche 9,3 s Beschleunigung voll beladen am Berg',
            '4,90 m Fahrzeuglänge & 11,1 m Wendekreis',
            'Höhere Diesel-Steuer als bei Benziner oder PHEV',
            '60-Tkm-DSG-Ölservice & DPF-Kurzstrecken-Schwäche'
          ],
          ru: [
            'Риски датчиков AdBlue и управляемой помпы',
            'Скромный разгон 9,3 с в гору с полной загрузкой',
            'Длина 4,90 м и разворот 11,1 м',
            'Дизельный налог выше бензина и гибрида',
            'ТО DSG каждые 60 тыс. км и нелюбовь DPF к городу'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0 TDI evo (150 HP)', de: '2.0 TDI evo (150 PS)', ru: '2.0 TDI evo (150 л.с.)' },
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '2,000 kg',
          sprint0100: '9.3 s',
          topSpeed: '222 km/h',
          realWorldFuel: '5.0–5.8 L/100km',
          tankRange: '66 L (~1,220 km)',
          euroNorm: 'Euro 6e (Twin-Dosing)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Wet-Clutch DQ381 DSG', 'Smooth & Durable'], de: ['Nass-DSG DQ381', 'Standfest & Sanft'], ru: ['Мокрый DQ381 DSG', 'Плавный и крепкий'] } },
          buildQualityRust: { score: 8.4, badges: { en: ['Galvanized MQB Evo', 'Multi-Link Rear Std.'], de: ['Verzinkter MQB Evo', 'Mehrlenker-HA Serie'], ru: ['Оцинкованный MQB Evo', 'Многорычажка в базе'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Fast MIB4 + Smart Dials', 'AdBlue SCR Sensors'], de: ['Schnelles MIB4 + Dials', 'AdBlue-SCR-Sensorik'], ru: ['Быстрая MIB4 + Dials', 'Датчики AdBlue'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['Quiet at 130 km/h', 'Multi-Link Comfort'], de: ['Ruhig bei 130 km/h', 'Mehrlenker-Komfort'], ru: ['Тихий на 130 км/ч', 'Комфорт многорычажки'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Physical Smart Dials', '13" MIB4 Screen'], de: ['Physische Smart Dials', '13"-MIB4-Display'], ru: ['Шайбы Smart Dials', 'Экран 13" MIB4'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['4.90m Flagship Length', '11.1m Turning Circle'], de: ['4,90m Flaggschiff-Länge', '11,1m Wendekreis'], ru: ['Длина 4,90м', 'Разворот 11,1м'] } },
          safetyProtection: { score: 9.3, badges: { en: ['5★ Euro NCAP (2024)', '93% Adult · 10 Airbags'], de: ['5★ Euro NCAP (2024)', '93% Schutz · 10 Airbags'], ru: ['5★ Euro NCAP (2024)', '93% защита · 10 подуш.'] } },
          passengerSpaceErgonomics: { score: 9.7, badges: { en: ['Chauffeur Rear Legroom', '3× ISOFIX Points'], de: ['Chauffeur-Beinfreiheit', '3× ISOFIX'], ru: ['Рекорд места сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['690L / 1,920L Boot', '620mm Low Sill'], de: ['690L / 1.920L Kofferraum', '620mm Ladekante'], ru: ['Багажник 690 / 1920л', 'Порог 620 мм'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Towing', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 6.8, badges: { en: ['9.3s 0–100 km/h', '222 km/h Top'], de: ['9,3s 0–100 km/h', '222 km/h Spitze'], ru: ['9,3с до 100 км/ч', 'Макс. 222 км/ч'] } },
          handlingAgility: { score: 7.4, badges: { en: ['Planted Cruise Bias', 'Neutral FWD Balance'], de: ['Ruhiger Geradeauslauf', 'Sicheres Fahrverhalten'], ru: ['Плавный крейсер', 'Понятный баланс'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.8m', 'Strong Pedal Feel'], de: ['4× Scheiben · ~34,8m', 'Gute Dosierung'], ru: ['4× диски · ~34,8м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 8.2, badges: { en: ['5.0–5.8 L/100km', '1,220 km Tank Range'], de: ['5,0–5,8 L/100km', '1.220 km Reichweite'], ru: ['5,0–5,8 л/100 км', 'Запас 1 220 км'] } },
          taxInsuranceNorm: { score: 6.9, badges: { en: ['Euro 6e Twin-Dosing', 'Moderate Diesel Tax'], de: ['Euro 6e Twin-Dosing', 'Mittlere Dieselsteuer'], ru: ['Euro 6e Twin-Dosing', 'Умеренный налог'] } },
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
          depreciationResale: { score: 9.6, badges: { en: ['Top Fleet Tourer', 'Strongest Diesel Resale'], de: ['Beliebtester Firmenkombi', 'Sehr hoher Restwert'], ru: ['Лидер корпоративного спроса', 'Отличная ликвидность'] } }
        }
      },
      {
        id: '2.0-tdi-193-4x4',
        defaultGearboxId: 'dq381-7dsg-awd',
        gearboxes: [{ id: 'dq381-7dsg-awd', isDefault: true }],
        buyerFitGroup: 'tdi-193-4x4',
        dossierGroup: 'standard-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 193,
        drivetrain: 'AWD',
        engineBadge: '2.0 TDI 4x4 • 193 HP',
        engineSubLabel: {
          en: '2.0L EA288 evo Turbo-Diesel (11/2023–Present) • 7-DSG • 4x4 AWD',
          de: '2.0L EA288 evo Turbodiesel (11/2023–Heute) • 7-DSG • 4x4 Allrad',
          ru: '2.0L EA288 evo Турбодизель (11/2023–н.в.) • 7-DSG • 4x4 Полный привод'
        },
        originalMsrp: { en: '€52,900 New', de: '52.900 € Neu', ru: '€52 900 новый' },
        estUsedPrice: '€42,800',
        perkLabel: { en: '400 Nm + Haldex 4x4 • 2,200 kg Tow • 1,000+ km Range', de: '400 Nm + Haldex 4x4 • 2.200 kg Zuglast • 1.000+ km Reichweite', ru: '400 Н·м + Haldex 4x4 • Прицеп 2 200 кг • Запас 1 000+ км' },
        remarkablePositives: {
          en: [
            'Single-turbo 2.0L avoids BiTDI complexity',
            'Strong 400 Nm + Haldex 4x4 (7.6 s)',
            'Full 690 L boot & 2,200 kg towing capacity',
            '5-star Euro NCAP & physical Smart Dials',
            '1,050 km tank range (5.9–6.7 L) despite AWD'
          ],
          de: [
            'Single-Turbo-2.0L vermeidet komplexe BiTDI-Technik',
            'Kräftige 400 Nm + Haldex-4x4-Traktion (7,6 s)',
            'Volle 690 L Kofferraum & 2.200 kg Anhängelast',
            '5-Sterne Euro NCAP & physische Smart Dials',
            '1.050 km Tankreichweite (5,9–6,7 L) trotz Allrad'
          ],
          ru: [
            'Одна турбина 2.0 л без сложностей старого BiTDI',
            'Мощные 400 Н·м и полный привод Haldex (7,6 с)',
            'Полные 690 л багажника и прицеп 2 200 кг',
            '5 звёзд Euro NCAP и шайбы Smart Dials',
            'Запас хода 1 050 км (5,9–6,7 л) даже с 4x4'
          ]
        },
        notableNegatives: {
          en: [
            'AdBlue sensors & water pump fail past 90k km',
            'Heavy nose prioritizes stability over agility',
            '4.90 m length & 11.1 m turning circle',
            'High diesel tax & €42,800 used entry',
            'Requires 60k km DSG + Haldex fluid upkeep'
          ],
          de: [
            'AdBlue-Sensoren & Wasserpumpe ab 90 Tkm anfälliger',
            'Schwere Front setzt Stabilität vor Kurvenagilität',
            '4,90 m Fahrzeuglänge & 11,1 m Wendekreis',
            'Hohe Dieselsteuer & 42.800 € Einstiegspreis',
            'Verlangt 60-Tkm-Ölservice für DSG & Haldex'
          ],
          ru: [
            'Датчики AdBlue и помпа сбоят после 90 тыс. км',
            'Тяжёлый передок настроен на стабильность, не азарт',
            'Длина 4,90 м и разворот 11,1 м',
            'Высокий дизельный налог и цена от €42 800',
            'Требует ТО масла DSG + Haldex раз в 60 тыс. км'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0 TDI evo 4x4 (193 HP)', de: '2.0 TDI evo 4x4 (193 PS)', ru: '2.0 TDI evo 4x4 (193 л.с.)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          driveline: '@awdHaldex',
          towingBraked: '2,200 kg',
          sprint0100: '7.6 s',
          topSpeed: '230 km/h',
          peakTorque: '400 Nm @ 1,750 rpm',
          passingPunch: { en: 'Very Strong · 400 Nm 4x4 Pull', de: 'Sehr kräftig · 400 Nm Allrad-Schub', ru: 'Мощная тяга 400 Н·м с 4x4' },
          realWorldFuel: '5.9–6.7 L/100km',
          tankRange: '66 L (~1,050 km)',
          euroNorm: 'Euro 6e (Twin-Dosing)',
          taxInsurance: '@tierModHigh',
          timingDrive: '@belt',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['EA288 evo 193 Belt', 'Watch AdBlue & Water Pump'], de: ['EA288 evo 193 Zahnriemen', 'AdBlue & Pumpe prüfen'], ru: ['EA288 evo 193 Ремень', 'AdBlue и помпа'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TDI evo (193) I4 Turbo-Diesel 4x4', de: '2.0 TDI evo (193) R4 Turbodiesel 4x4', ru: '2.0 TDI evo (193) R4 Турбодизель 4x4' } },
                  { k: 'engineCode', v: 'DTUA' },
                  { k: 'displacement', v: '1,968 cc · I4 Turbo-Diesel' },
                  { k: 'output', v: { en: '142 kW (193 HP)', de: '142 kW (193 PS)', ru: '142 кВт (193 л.с.)' } }
                ],
                note: { en: 'High-output single-turbo EA288 evo diesel delivering 400 Nm with 210,000 km timing belt.', de: 'Kräftiger Single-Turbo-EA288-evo-Diesel mit 400 Nm und 210.000-km-Zahnriemen.', ru: 'Мощный дизель EA288 evo с одной турбиной на 400 Н·м и ремнём ГРМ на 210 тыс. км.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: '400 Nm EA288 evo 193 4x4 — Marathon Tow Rig, Watch AdBlue & Haldex',
                strengths: ['Single-turbo 193 HP architecture avoids earlier 240 HP BiTDI complexity while delivering 400 Nm and 2,200 kg towing.'],
                watchouts: ['Twin-dosing AdBlue injectors/NOx sensors and switchable water pump need checking past 90k–120k km.', 'Haldex pump gauze screen clogs if oil is never refreshed every 60,000 km.'],
                beforeYouBuy: [
                  'Confirm zero AdBlue warnings and inspect around the water pump for pink coolant crust.',
                  'Verify stamped 60,000 km DSG and Haldex 4x4 fluid services.',
                  'Check towing hitch wiring and rear suspension bushes if used for heavy caravans.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Oil service (15–20k km max) + AdBlue top-up', cost: '€220–€310', ifIgnored: 'Oil dilution from DPF regens', damageCost: '€750+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'DSG + Haldex oil service & fuel filter', cost: '€480–€680', ifIgnored: 'Haldex pump & mechatronic wear', damageCost: '€1,650+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'NOx / AdBlue injector & switchable water pump check', cost: '€520–€920', ifIgnored: 'AdBlue lockout or overheat', damageCost: '€1,900–€3,200' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Multi-link bushes, rear discs & glow plugs', cost: '€640–€1,050', ifIgnored: 'Uneven tyre wear & MOT fail', damageCost: '€1,400+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + water pump & tensioner', cost: '€740–€1,080', ifIgnored: 'Timing belt failure', damageCost: '€3,500–€5,200' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF ash clean, EGR cooler & dual-mass flywheel', cost: '€1,150–€2,050', ifIgnored: 'Limp mode or driveline chatter', damageCost: '€2,900–€4,400' }
                ]
              },
              de: {
                headline: '400 Nm EA288 evo 193 4x4 — Zugpferd für Langstrecken, AdBlue & Haldex prüfen',
                strengths: ['Single-Turbo-Konzept spart die BiTDI-Komplexität des Vorgängers bei starken 400 Nm und 2.200 kg Zuglast.'],
                watchouts: ['AdBlue-Sensorik und schaltbare Wasserpumpe ab 90–120 Tkm beachten; Haldex braucht 60-Tkm-Ölwechsel.'],
                beforeYouBuy: [
                  'Auf AdBlue-Meldungen und rosa Kühlmittelspuren rund um die Wasserpumpe achten.',
                  'Nachweise für DSG- und Haldex-Allrad-Ölservice (alle 60 Tkm) prüfen.',
                  'Bei Anhängerkupplung Hinterachslager auf Verschleiß kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölservice (max. 15–20 Tkm) & AdBlue', cost: '220–310 €', ifIgnored: 'Ölverdünnung', damageCost: '750 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'DSG- + Haldex-Ölwechsel & Kraftstofffilter', cost: '480–680 €', ifIgnored: 'Haldex- & Mechatronik-Verschleiß', damageCost: '1.650 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'AdBlue-Ventil / NOx & Wasserpumpe prüfen', cost: '520–920 €', ifIgnored: 'AdBlue-Sperre oder Überhitzung', damageCost: '1.900–3.200 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Mehrlenker-Lager, hintere Bremsen & Glühkerzen', cost: '640–1.050 €', ifIgnored: 'Reifenverschleiß', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemensatz + Wasserpumpe erneuern', cost: '740–1.080 €', ifIgnored: 'Zahnriemenriss', damageCost: '3.500–5.200 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Reinigung, AGR-Kühler & ZMS', cost: '1.150–2.050 €', ifIgnored: 'Notlauf', damageCost: '2.900–4.400 €' }
                ]
              },
              ru: {
                headline: 'Дизель 193 л.с. 4x4 — мощный тягач для трассы, следите за AdBlue и Haldex',
                strengths: ['Одна турбина избавляет от сложностей прежнего BiTDI, сохраняя тягу 400 Н·м и прицеп 2 200 кг.'],
                watchouts: ['Датчики AdBlue и помпа требуют внимания после 90–120 тыс. км; муфта Haldex любит замену масла раз в 60 тыс. км.'],
                beforeYouBuy: [
                  'Проверьте отсутствие ошибок AdBlue и следов розового антифриза на помпе.',
                  'Уточните регулярность замены масла в DSG и Haldex (раз в 60 тыс. км).',
                  'При наличии фаркопа осмотрите сайлентблоки задней подвески.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла (15–20 тыс. км) и долив AdBlue', cost: '€220–310', ifIgnored: 'Разжижение масла', damageCost: '€750+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло DSG + Haldex и топливный фильтр', cost: '€480–680', ifIgnored: 'Износ Haldex и мехатроника', damageCost: '€1 650+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Проверка AdBlue / NOx и помпы охлаждения', cost: '€520–920', ifIgnored: 'Блокировка запуска или перегрев', damageCost: '€1 900–3 200' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Сайлентблоки, задние диски и свечи накала', cost: '€640–1 050', ifIgnored: 'Износ шин', damageCost: '€1 400+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ и помпа', cost: '€740–1 080', ifIgnored: 'Обрыв ремня ГРМ', damageCost: '€3 500–5 200' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Промывка DPF, охладитель EGR и маховик', cost: '€1 150–2 050', ifIgnored: 'Аварийный режим', damageCost: '€2 900–4 400' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['Wet DQ381 + Haldex 4x4', '2,200 kg Tow Rating'], de: ['Nass-DSG + Haldex 4x4', '2.200 kg Zuglast'], ru: ['Мокрый DSG + Haldex 4x4', 'Прицеп 2 200 кг'] } },
          buildQualityRust: { score: 8.4, badges: { en: ['Galvanized MQB Evo', 'Multi-Link Rear Std.'], de: ['Verzinkter MQB Evo', 'Mehrlenker-HA Serie'], ru: ['Оцинкованный MQB Evo', 'Многорычажка в базе'] } },
          electronicsReliability: { score: 7.6, badges: { en: ['Fast MIB4 + Smart Dials', 'AWD + AdBlue Sensors'], de: ['Schnelles MIB4 + Dials', 'Allrad + AdBlue'], ru: ['Быстрая MIB4 + Dials', '4x4 + AdBlue'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['Quiet Autobahn Flyer', 'Often DCC Pro Fitted'], de: ['Leiser Langstrecken-Gleiter', 'Oft mit DCC Pro'], ru: ['Тихий на трассе', 'Часто с DCC Pro'] } },
          interiorQualityFeatures: { score: 8.9, badges: { en: ['Physical Smart Dials', 'High-Spec Trims'], de: ['Physische Smart Dials', 'Meist Selection / L&K'], ru: ['Шайбы Smart Dials', 'Богатые версии'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['4.90m Flagship Length', '11.1m Turning Circle'], de: ['4,90m Flaggschiff-Länge', '11,1m Wendekreis'], ru: ['Длина 4,90м', 'Разворот 11,1м'] } },
          safetyProtection: { score: 9.4, badges: { en: ['5★ Euro NCAP (2024)', 'AWD All-Weather Grip'], de: ['5★ Euro NCAP (2024)', 'Allrad-Sicherheit'], ru: ['5★ Euro NCAP (2024)', 'Безопасность 4x4'] } },
          passengerSpaceErgonomics: { score: 9.7, badges: { en: ['Chauffeur Rear Legroom', '3× ISOFIX Points'], de: ['Chauffeur-Beinfreiheit', '3× ISOFIX'], ru: ['Рекорд места сзади', '3× ISOFIX'] } },
          interiorBootSpace: { score: 9.8, badges: { en: ['690L / 1,920L Boot', '620mm Low Sill'], de: ['690L / 1.920L Kofferraum', '620mm Ladekante'], ru: ['Багажник 690 / 1920л', 'Порог 620 мм'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,200 kg Towing', '100 kg Roof Load'], de: ['2.200 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 200 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 8.0, badges: { en: ['7.6s 0–100 km/h', '230 km/h Top'], de: ['7,6s 0–100 km/h', '230 km/h Spitze'], ru: ['7,6с до 100 км/ч', 'Макс. 230 км/ч'] } },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm @ 1,750 rpm', 'Effortless Tow Pull'], de: ['400 Nm ab 1.750 U/min', 'Starker Zug-Durchzug'], ru: ['400 Н·м с 1 750 об.', 'Мощный обгон'] } },
          handlingAgility: { score: 7.9, badges: { en: ['Haldex 4x4 Traction', 'Multi-Link Composure'], de: ['Haldex-Allrad-Traktion', 'Mehrlenker-Stabilität'], ru: ['Полный привод Haldex', 'Стабильность в дуге'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.6m', 'Confident Stopping'], de: ['4× Scheiben · ~34,6m', 'Sichere Verzögerung'], ru: ['4× диски · ~34,6м', 'Уверенный тормоз'] } },
          efficiencyFuel: { score: 7.3, badges: { en: ['5.9–6.7 L/100km', '1,050 km Tank Range'], de: ['5,9–6,7 L/100km', '1.050 km Reichweite'], ru: ['5,9–6,7 л/100 км', 'Запас 1 050 км'] } },
          taxInsuranceNorm: { score: 6.4, badges: { en: ['Euro 6e Twin-Dosing', 'Higher Diesel Tax'], de: ['Euro 6e Twin-Dosing', 'Höhere Dieselsteuer'], ru: ['Euro 6e Twin-Dosing', 'Высокий налог'] } },
          maintenanceRepairCosts: {
            score: 7.2,
            badges: { en: ['DSG + Haldex Fluids', 'AdBlue & Belt Upkeep'], de: ['DSG- & Haldex-Service', 'AdBlue & Zahnriemen'], ru: ['ТО DSG + Haldex', 'AdBlue и ремень'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' },
                  action: { en: 'DQ381 DSG oil + Haldex AWD coupling fluid & screen clean', de: 'DQ381 DSG-Öl + Haldex-Ölwechsel mit Siebreinigung', ru: 'Замена масла DSG DQ381 и Haldex с чисткой сетки' },
                  cost: '€420–€580'
                },
                {
                  when: { en: '210,000 km', de: '210.000 km', ru: '210 000 км' },
                  action: { en: 'Timing belt kit, tensioners & water pump replacement', de: 'Zahnriemensatz mit Spannrollen & Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ, роликов и помпы' },
                  cost: '€740–€1,080'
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
                  when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' },
                  action: { en: 'Haldex AWD charge pump replacement (if neglected)', de: 'Haldex-Vorladepumpe erneuern (bei Wartungsstau)', ru: 'Замена насоса муфты Haldex (при редком ТО)' },
                  cost: '€480–€780',
                  risk: { en: 'Loss of rear-wheel drive traction', de: 'Ausfall der Hinterachs-Zuschaltung', ru: 'Отключение заднего привода' },
                  damage: '€1,500+'
                }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['High Alpine/Tow Demand', 'Strong Resale Value'], de: ['Gefragtes Zugfahrzeug', 'Hoher Restwert'], ru: ['Спрос в горных регионах', 'Отличная ликвидность'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Ice Tea Yellow Metallic', code: '4K / Y1Z', hex: '#cfc3a3', glow: 'rgba(207, 195, 163, 0.22)', isDefault: true },
    { name: 'Purity White Solid', code: '9P / Y9H', hex: '#f0f2f4', glow: 'rgba(240, 242, 244, 0.16)' },
    { name: 'Pebble Silver Metallic', code: '9E / A7W', hex: '#b6bcc2', glow: 'rgba(182, 188, 194, 0.16)' },
    { name: 'Graphite Grey Metallic', code: '5X / F7C', hex: '#545a60', glow: 'rgba(84, 90, 96, 0.2)' },
    { name: 'Ebony Black Metallic', code: '0F / C9X', hex: '#16181d', glow: 'rgba(60, 70, 85, 0.18)' },
    { name: 'Cobalt Blue Metallic', code: '8F / F5W', hex: '#1c4f8c', glow: 'rgba(28, 79, 140, 0.22)' },
    { name: 'Carmine Red Metallic', code: '7H / F3P', hex: '#9c1c26', glow: 'rgba(156, 28, 38, 0.22)' },
    { name: 'Energy Blue Solid', code: 'K4 / V5F', hex: '#254275', glow: 'rgba(37, 66, 117, 0.2)' }
  ],
  engineDates: {
    '1.5-tsi-iv-204': '11/2023–Present',
    '1.5-tsi-iv-272': '02/2026–Present',
    '1.5-tsi-mhev-150': '11/2023–Present',
    '2.0-tsi-204': '07/2024–Present',
    '2.0-tsi-265-4x4': '04/2024–Present',
    '2.0-tdi-150': '11/2023–Present',
    '2.0-tdi-193-4x4': '11/2023–Present'
  },
  inDepth: {
    defaultEngineId: '2.0-tsi-204',
    defaultGroupKey: 'phev-iv',
    verdict: {
      en: 'The **Škoda Superb IV Combi (3Y)** is the undisputed **value-and-space flagship** of Europe\'s non-luxury estate market, pairing a cavernous **690 L boot** and chauffeur-grade rear legroom with physical **Smart Dials** and a crisp **13-inch MIB4** screen. Its **1.5 TSI iV (204 HP)** plug-in hybrid sets a new benchmark with a **25.7 kWh battery** good for **85–100 km of electric commuting** and **50 kW DC fast charging**.\n\nBuyers who cannot plug in at home should opt for the **2.0 TDI (150 HP or 193 HP 4x4)** for effortless **1,200+ km** autobahn range, or the **2.0 TSI 265 4x4** for **5.7 s** grand-touring pace. Choose **Selection** or **Laurin & Klement** with **DCC Pro** adaptive dampers for near-executive luxury at mainstream running costs.',
      de: 'Der **Škoda Superb IV Combi (3Y)** ist das unangefochtene **Raum- und Preis-Leistungs-Flaggschiff** unter den großen Kombis: **690 Liter Kofferraum**, Chauffeur-Beinfreiheit und endlich wieder physische **Smart Dials** neben dem schnellen **13-Zoll-MIB4-Display**. Der **1.5 TSI iV (204 PS)** setzt mit **25,7-kWh-Akku**, **85–100 km E-Reichweite** und **50-kW-DC-Laden** Maßstäbe.\n\nWer ohne Wallbox unterwegs ist, greift zum **2.0 TDI (150 PS oder 193 PS 4x4)** für über **1.200 km** Autobahnreichweite — oder zum **2.0 TSI 265 4x4** mit **5,7 s** Sprintvermögen. Als **Selection** oder **Laurin & Klement** mit **DCC Pro** bietet der Superb IV Oberklasse-Komfort zum vernünftigen Kurs.',
      ru: '**Škoda Superb IV Combi (3Y)** — бесспорный **флагман по простору и соотношению цены и оснащения** среди европейских универсалов: гигантский багажник **690 л**, королевский задний ряд, удобные физические шайбы **Smart Dials** и быстрый экран **13" MIB4**. Гибрид **1.5 TSI iV (204 л.с.)** с батареей **25,7 кВт·ч** проезжает **85–100 км** на токе и поддерживает быструю зарядку **50 кВт**.\n\nТем, кто не планирует заряжаться от розетки, подойдут дальнобойные дизели **2.0 TDI (150 или 193 л.с. 4x4)** с запасом хода свыше **1 200 км**, либо быстрый **2.0 TSI 265 4x4** (5,7 с до сотни). Версии **Selection** и **Laurin & Klement** с адаптивным шасси **DCC Pro** дарят комфорт бизнес-класса.'
    },
    engineCosts: {
      '1.5-tsi-iv-204': { group: 'phev-iv', avgFuelL100: 2.5, fuelPrice: 1.74, tax: 40, ins: 720, service: 410 },
      '1.5-tsi-iv-272': { group: 'phev-iv', avgFuelL100: 2.8, fuelPrice: 1.74, tax: 44, ins: 790, service: 430 },
      '1.5-tsi-mhev-150': { group: 'tsi-mhev', avgFuelL100: 6.2, fuelPrice: 1.74, tax: 118, ins: 640, service: 330 },
      '2.0-tsi-204': { group: 'tsi-204', avgFuelL100: 7.4, fuelPrice: 1.74, tax: 195, ins: 750, service: 410 },
      '2.0-tsi-265-4x4': { group: 'tsi-265-4x4', avgFuelL100: 8.7, fuelPrice: 1.74, tax: 235, ins: 860, service: 480 },
      '2.0-tdi-150': { group: 'tdi-evo', avgFuelL100: 5.4, fuelPrice: 1.66, tax: 268, ins: 700, service: 390 },
      '2.0-tdi-193-4x4': { group: 'tdi-193-4x4', avgFuelL100: 6.3, fuelPrice: 1.66, tax: 295, ins: 790, service: 460 }
    },
    groups: {
      'phev-iv': {
        stats: {
          en: [
            { source: 'ADAC EcoTest', value: '85–100 km EV', note: '25.7 kWh battery + 50 kW DC fast charging covers daily commutes.' },
            { source: 'Euro NCAP (2024)', value: '★★★★★ (93%)', note: 'Top-tier crash protection with up to 10 airbags.' },
            { source: 'Warranty Check', value: '8-Yr HV Battery', note: 'Factory HV battery coverage runs 8 years / 160,000 km.' }
          ],
          de: [
            { source: 'ADAC EcoTest', value: '85–100 km E-Modus', note: '25,7-kWh-Akku + 50-kW-DC-Schnellladen deckt Pendelstrecken ab.' },
            { source: 'Euro NCAP (2024)', value: '★★★★★ (93 %)', note: 'Spitzen-Insassenschutz mit bis zu 10 Airbags.' },
            { source: 'Garantie-Check', value: '8 Jahre HV-Akku', note: 'Werksgarantie auf den Hochvoltakku gilt 8 Jahre / 160.000 km.' }
          ],
          ru: [
            { source: 'ADAC EcoTest', value: '85–100 км на токе', note: 'Батарея 25,7 кВт·ч и быстрая зарядка 50 кВт для города.' },
            { source: 'Euro NCAP (2024)', value: '★★★★★ (93%)', note: 'Максимальная безопасность и до 10 подушек.' },
            { source: 'Гарантия', value: '8 лет на батарею', note: 'Заводская гарантия на высоковольтную АКБ — 8 лет / 160 тыс. км.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify State-of-Health (SoH) of the 25.7 kWh battery and test 50 kW DC fast charging.',
            'Confirm annual engine oil changes even on low-mileage EV-commuted examples.',
            'Inspect rear brake discs for surface corrosion from regenerative braking.'
          ],
          de: [
            'Akku-SoH auslesen und 50-kW-DC- sowie 11-kW-AC-Laden testen.',
            'Jährliche Motorölwechsel auch bei geringer Verbrenner-Nutzung belegen lassen.',
            'Hintere Bremsscheiben auf Rost durch Rekuperation prüfen.'
          ],
          ru: [
            'Проверьте остаточную ёмкость (SoH) батареи 25,7 кВт·ч и зарядку DC 50 кВт.',
            'Убедитесь в ежегодной замене масла в ДВС при частой езде на электротяге.',
            'Осмотрите задние диски на коррозию от рекуперации.'
          ]
        },
        savingsNote: {
          en: 'Cuts daily commuting fuel costs by 70%+ when charged overnight at home.',
          de: 'Senkt tägliche Pendelkosten um über 70 % beim Laden zu Hause.',
          ru: 'Снижает траты на топливо более чем на 70% при ночной зарядке дома.'
        },
        market: {
          supplyDemand: {
            en: 'High fleet and company-car demand across EU makes Selection iV 204 widely available.',
            de: 'Hohe Dienstwagen-Nachfrage sorgt für breites Angebot als Selection iV 204.',
            ru: 'Высокий корпоративный спрос обеспечивает хороший выбор версий Selection iV 204.'
          },
          sweetSpot: {
            en: '2024–2025 Selection 1.5 TSI iV 204 with <45,000 km (€38,500–€42,500).',
            de: '2024–2025 Selection 1.5 TSI iV 204 unter 45 Tkm (38.500–42.500 €).',
            ru: '2024–2025 Selection 1.5 TSI iV 204 до 45 тыс. км (€38 500–42 500).'
          },
          outlook3to5yr: {
            en: 'Strong retention (~€24,500–€28,500 in 3–5 yrs) thanks to 100 km EV capability.',
            de: 'Hohe Wertstabilität (ca. 24.500–28.500 € in 3–5 Jahren) dank 100 km E-Reichweite.',
            ru: 'Высокая ликвидность (€24 500–28 500 через 3–5 лет) благодаря большому запасу на токе.'
          }
        },
        watchoutExtra: {
          en: ['Test all three Smart Dials OLED screens and wireless cooled phone tray.', 'Check 60,000 km DQ400e wet-DSG fluid service compliance.'],
          de: ['Alle drei Smart Dials und die gekühlte Ladeschale testen.', '60.000-km-Ölwechsel für das DQ400e-Getriebe einhalten.'],
          ru: ['Проверьте все три шайбы Smart Dials и охлаждаемую зарядку.', 'Соблюдайте замену масла в DQ400e каждые 60 тыс. км.']
        }
      },
      'tsi-mhev': {
        stats: {
          en: [
            { source: 'Value Index', value: 'Best €/Space Ratio', note: 'Full 690 L flagship boot at the lowest Superb IV entry price.' },
            { source: 'ADAC EcoTest', value: '6.2 L/100km Mixed', note: '48V coasting keeps consumption modest for a 4.90 m wagon.' },
            { source: 'Euro NCAP (2024)', value: '★★★★★ (93%)', note: 'Full 10-airbag and active safety suite included.' }
          ],
          de: [
            { source: 'Preis-Leistung', value: 'Bestes Raum-Budget', note: 'Volle 690 L Kofferraum zum günstigsten Superb-IV-Tarif.' },
            { source: 'ADAC EcoTest', value: '6,2 L/100km Mix', note: '48V-Segeln hält den Verbrauch im Rahmen.' },
            { source: 'Euro NCAP (2024)', value: '★★★★★ (93 %)', note: 'Komplettes Sicherheitspaket mit bis zu 10 Airbags.' }
          ],
          ru: [
            { source: 'Цена / объём', value: 'Лучшая выгода', note: 'Огромный багажник 690 л по минимальной цене Superb IV.' },
            { source: 'ADAC EcoTest', value: '6,2 л/100 км', note: 'Накат 48V сдерживает расход в крупном кузове.' },
            { source: 'Euro NCAP (2024)', value: '★★★★★ (93%)', note: 'Полный пакет безопасности и до 10 подушек.' }
          ]
        },
        extendedChecks: {
          en: [
            'Test gentle uphill 2nd-gear creeping for dry DQ200 clutch smoothness.',
            'Verify 48V coasting engine-off/on transitions happen seamlessly.',
            'Confirm motorway overtaking pace meets your expectations when loaded.'
          ],
          de: [
            'Anfahren bergauf im 2. Gang auf ruckfreie DQ200-Kupplung prüfen.',
            '48V-Segelfunktion und Wiederanlassen ohne Ruck testen.',
            'Autobahn-Durchzug mit voller Beladung selbst ausprobieren.'
          ],
          ru: [
            'Проверьте старт в горку на 2-й передаче без рывков сухого сцепления DQ200.',
            'Протестируйте плавность запуска мотора из режима наката 48V.',
            'Оцените динамику при полной загрузке на трассе.'
          ]
        },
        savingsNote: {
          en: 'Saves €4,000–€10,000 upfront over TDI/PHEV models while keeping tax and insurance low.',
          de: 'Spart 4.000–10.000 € beim Kaufpreis gegenüber TDI/PHEV bei niedrigen Fixkosten.',
          ru: 'Экономит €4 000–10 000 при покупке по сравнению с дизелем и гибридом.'
        },
        market: {
          supplyDemand: {
            en: 'Popular private-buyer entry spec in Essence and Selection trims.',
            de: 'Beliebter Privatkunden-Einstieg als Essence oder Selection.',
            ru: 'Популярная базовая версия среди частных покупателей.'
          },
          sweetSpot: {
            en: '2024–2025 Selection 1.5 TSI mHEV with <40,000 km (€31,000–€35,000).',
            de: '2024–2025 Selection 1.5 TSI mHEV unter 40 Tkm (31.000–35.000 €).',
            ru: '2024–2025 Selection 1.5 TSI mHEV до 40 тыс. км (€31 000–35 000).'
          },
          outlook3to5yr: {
            en: 'Strong retention (~€20,000–€23,500 in 3–5 yrs) as an affordable family estate.',
            de: 'Gute Wertstabilität (ca. 20.000–23.500 € in 3–5 Jahren) als günstiger Familienkombi.',
            ru: 'Высокая ликвидность (€20 000–23 500 через 3–5 лет) за счёт доступной цены.'
          }
        },
        watchoutExtra: {
          en: ['Inspect thermostat housing for pink coolant seepage.', 'Avoid towing heavy caravans regularly with dry-clutch DQ200.'],
          de: ['Thermostatgehäuse auf Kühlmittelspuren prüfen.', 'Schwere Wohnwagen-Fahrten mit dem trockenen DQ200 möglichst meiden.'],
          ru: ['Осмотрите корпус термостата на следы антифриза.', 'Не перегружайте сухой DQ200 тяжёлыми прицепами.']
        }
      },
      'tsi-204': {
        stats: {
          en: [
            { source: 'Performance', value: '7.4s 0–100 km/h', note: 'Brisk 245 km/h autobahn pace without AWD fuel penalty.' },
            { source: 'Drivetrain', value: 'Wet DQ381 DSG', note: 'Tougher wet-clutch transmission than the 1.5 TSI mHEV.' },
            { source: 'Practicality', value: '690 L + 2,000 kg', note: 'Full boot capacity and strong braked towing.' }
          ],
          de: [
            { source: 'Fahrleistungen', value: '7,4s 0–100 km/h', note: 'Flotte 245 km/h Spitze ohne Allrad-Mehrverbrauch.' },
            { source: 'Getriebe', value: 'Nasses DQ381-DSG', note: 'Deutlich robusteres Nass-DSG als im 1.5 TSI mHEV.' },
            { source: 'Praxisnutzen', value: '690 L + 2.000 kg', note: 'Voller Kofferraum und hohe Anhängelast.' }
          ],
          ru: [
            { source: 'Динамика', value: '7,4с до 100 км/ч', note: 'Быстрая езда до 245 км/ч без переплаты за полный привод.' },
            { source: 'Трансмиссия', value: 'Мокрый DSG DQ381', note: 'Заметно выносливее сухого робота в 1.5 TSI.' },
            { source: 'Практичность', value: '690 л + 2 000 кг', note: 'Максимальный багажник и высокая тяга прицепа.' }
          ]
        },
        extendedChecks: {
          en: [
            'Inspect under the EA888 intake manifold for pink coolant crust.',
            'Verify 10,000–15,000 km oil changes and 60–80k km DSG service.',
            'Check front tyre tread wear from 320 Nm FWD launches.'
          ],
          de: [
            'Unter der EA888-Ansaugbrücke auf rosa Kühlmittelreste achten.',
            'Kurze Ölwechsel und DQ381-DSG-Service im Heft prüfen.',
            'Vorderreifen-Profil bei 320 Nm Frontantrieb kontrollieren.'
          ],
          ru: [
            'Осмотрите зону под впуском EA888 на следы антифриза.',
            'Проверьте частую замену масла и ТО мокрой DSG DQ381.',
            'Оцените износ передних шин от тяги 320 Н·м.'
          ]
        },
        savingsNote: {
          en: 'Avoids AWD fluid maintenance and saves ~1.3 L/100km over the 265 HP 4x4.',
          de: 'Spart Haldex-Wartung und rund 1,3 L/100km gegenüber dem 265-PS-Allrad.',
          ru: 'Экономит на ТО полного привода и расходует на ~1,3 л меньше версии 265 л.с. 4x4.'
        },
        market: {
          supplyDemand: {
            en: 'Balanced non-diesel private alternative introduced mid-2024.',
            de: 'Ausgewogene Benzin-Alternative ohne Diesel-Risiko (ab Mitte 2024).',
            ru: 'Сбалансированная бензиновая альтернатива дизелю (с середины 2024 года).'
          },
          sweetSpot: {
            en: '2024–2025 Selection/L&K 2.0 TSI 204 (<35,000 km, €36,000–€40,500).',
            de: '2024–2025 Selection/L&K 2.0 TSI 204 (<35 Tkm, 36.000–40.500 €).',
            ru: '2024–2025 Selection/L&K 2.0 TSI 204 (до 35 тыс. км, €36 000–40 500).'
          },
          outlook3to5yr: {
            en: 'Healthy retention (~€23,000–€26,500 in 3–5 yrs) as clean 2.0L petrols stay sought-after.',
            de: 'Stabile Werte (ca. 23.000–26.500 € in 3–5 Jahren) durch gefragte 2.0-TSI-Technik.',
            ru: 'Стабильная цена (€23 000–26 500 через 3–5 лет) благодаря спросу на 2.0 TSI.'
          }
        },
        watchoutExtra: {
          en: ['Listen for quiet timing-chain tensioning on cold start.', 'Test DCC Pro adaptive damper modes if fitted.'],
          de: ['Kaltstart auf ruhigen Steuerketten-Lauf prüfen.', 'Falls verbaut, DCC-Pro-Modi testen.'],
          ru: ['Послушайте цепь ГРМ на холодном старте.', 'Проверьте режимы DCC Pro при наличии.']
        }
      },
      'tsi-265-4x4': {
        stats: {
          en: [
            { source: 'Performance', value: '5.7s 0–100 km/h', note: 'Supercar-baiting pace in a 690 L executive estate.' },
            { source: 'Traction', value: 'Haldex 4x4 AWD', note: 'Puts all 400 Nm down cleanly in wet or alpine conditions.' },
            { source: 'Towing', value: '2,200 kg Braked', note: 'Top-tier towing capability alongside 2.0 TDI 4x4.' }
          ],
          de: [
            { source: 'Fahrleistungen', value: '5,7s 0–100 km/h', note: 'Sportwagen-Niveau im 690-Liter-Kombi.' },
            { source: 'Traktion', value: 'Haldex-Allrad 4x4', note: 'Bringt 400 Nm bei Nässe und Schnee souverän auf die Straße.' },
            { source: 'Anhängelast', value: '2.200 kg gebremst', note: 'Maximale Zugkraft im Superb-Programm.' }
          ],
          ru: [
            { source: 'Динамика', value: '5,7с до 100 км/ч', note: 'Ураганное ускорение в огромном 690-литровом универсале.' },
            { source: 'Зацеп', value: 'Полный привод Haldex', note: 'Уверенно реализует все 400 Н·м в дождь и снег.' },
            { source: 'Буксировка', value: '2 200 кг прицеп', note: 'Максимальный показатель наравне с 2.0 TDI 4x4.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify stamped 60,000 km DSG and Haldex 4x4 fluid changes.',
            'Inspect under the intake manifold for EA888 water-pump seepage.',
            'Check 18–19" wheels and brakes for hard motorway driving wear.'
          ],
          de: [
            '60.000-km-Service für DQ381-DSG und Haldex-Allrad belegen lassen.',
            'EA888-Thermostatgehäuse auf Kühlmittelspuren prüfen.',
            '18–19"-Felgen und Bremsscheiben auf Verschleiß kontrollieren.'
          ],
          ru: [
            'Проверьте чеки по ТО DSG DQ381 и муфты Haldex каждые 60 тыс. км.',
            'Осмотрите термостат/помпу EA888 на следы антифриза.',
            'Проверьте диски 18–19" и тормоза на износ от быстрой езды.'
          ]
        },
        savingsNote: {
          en: 'Expect ~€1,100–€1,500 higher annual fuel & upkeep than 2.0 TDI 150, traded for 5.7 s flagship performance.',
          de: 'Rund 1.100–1.500 € höhere Jahreskosten als beim 2.0 TDI 150 — dafür 5,7 s Sprint und Allrad.',
          ru: 'Годовые расходы на €1 100–1 500 выше, чем у 2.0 TDI 150, но взамен — 5,7 с до сотни и 4x4.'
        },
        market: {
          supplyDemand: {
            en: 'Rare sleeper flagship mostly ordered in Sportline or Laurin & Klement.',
            de: 'Seltener Top-Benziner, meist als Sportline oder Laurin & Klement bestellt.',
            ru: 'Редкий мощный флагман, обычно в версиях Sportline или Laurin & Klement.'
          },
          sweetSpot: {
            en: '2024–2025 Sportline/L&K 2.0 TSI 265 4x4 (<30,000 km, €42,500–€47,500).',
            de: '2024–2025 Sportline/L&K 2.0 TSI 265 4x4 (<30 Tkm, 42.500–47.500 €).',
            ru: '2024–2025 Sportline/L&K 2.0 TSI 265 4x4 (до 30 тыс. км, €42 500–47 500).'
          },
          outlook3to5yr: {
            en: 'Strong enthusiast demand (~€28,000–€32,000 in 3–5 yrs) as high-HP non-hybrid wagons vanish.',
            de: 'Gefragt bei Kennern (ca. 28.000–32.000 € in 3–5 Jahren), da starke Benziner seltener werden.',
            ru: 'Стабильный спрос у ценителей (€28 000–32 000 через 3–5 лет) на фоне ухода чистых ДВС.'
          }
        },
        watchoutExtra: {
          en: ['Test full-lock U-turns for smooth Haldex engagement.', 'Verify DCC Pro adaptive dampers show no oil misting.'],
          de: ['Enge Kreisfahrt auf ruhigen Allrad-Lauf prüfen.', 'DCC-Pro-Dämpfer auf Dichtheit kontrollieren.'],
          ru: ['Проверьте разворот с вывернутым рулём на работу Haldex.', 'Убедитесь в сухости стоек DCC Pro.']
        }
      },
      'tdi-evo': {
        stats: {
          en: [
            { source: 'Autobahn Range', value: '1,200+ km / Tank', note: '66 L tank + 5.4 L/100km mixed consumption.' },
            { source: 'ADAC Pannenstatistik', value: 'Top Reliability', note: 'Proven EA288 evo diesel with 210,000 km belt interval.' },
            { source: 'Fleet Favorite', value: 'High Resale', note: 'Europe\'s go-to long-distance company estate.' }
          ],
          de: [
            { source: 'Reichweite', value: '1.200+ km / Tank', note: '66-Liter-Tank + ca. 5,4 L/100km Praxisverbrauch.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'Ausgereifter EA288 evo mit 210.000-km-Zahnriemen.' },
            { source: 'Flotten-Liebling', value: 'Hoher Restwert', note: 'Europas gefragtester Langstrecken-Dienstwagen.' }
          ],
          ru: [
            { source: 'Запас хода', value: '1 200+ км на баке', note: 'Бак 66 л и реальный расход около 5,4 л/100 км.' },
            { source: 'ADAC Pannenstatistik', value: 'Высокая надёжность', note: 'Проверенный EA288 evo с ремнём на 210 тыс. км.' },
            { source: 'Хит автопарков', value: 'Отличная ликвидность', note: 'Главный дальнобойный универсал Европы.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check for any AdBlue countdown warnings or NOx sensor fault codes.',
            'Verify 60,000–80,000 km wet DQ381 DSG oil changes.',
            'Inspect switchable water pump area for pink coolant residue.'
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
          en: 'Saves €800–€1,300/year in fuel over petrol models at 25,000+ km/year.',
          de: 'Spart bei über 25.000 km/Jahr rund 800–1.300 € Spritkosten gegenüber Benzinern.',
          ru: 'Экономит €800–1 300 в год на топливе при пробегах от 25 тыс. км.'
        },
        market: {
          supplyDemand: {
            en: 'Broadest used supply across Europe as company leases rotate.',
            de: 'Größtes Angebot am Gebrauchtwagenmarkt durch Leasingrückläufer.',
            ru: 'Самый широкий выбор на вторичном рынке Европы.'
          },
          sweetSpot: {
            en: '2024–2025 Selection 2.0 TDI 150 DSG (<50,000 km, €34,500–€38,500).',
            de: '2024–2025 Selection 2.0 TDI 150 DSG (<50 Tkm, 34.500–38.500 €).',
            ru: '2024–2025 Selection 2.0 TDI 150 DSG (до 50 тыс. км, €34 500–38 500).'
          },
          outlook3to5yr: {
            en: 'Top-tier diesel retention (~€23,000–€26,500 in 3–5 yrs).',
            de: 'Sehr hohe Wertstabilität (ca. 23.000–26.500 € in 3–5 Jahren).',
            ru: 'Высокая остаточная стоимость (€23 000–26 500 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: ['Prefer 15–20k km oil intervals over 30k km fleet gaps.', 'Check rear brake discs for rust lipping on motorway cruisers.'],
          de: ['Kurze 15–20-Tkm-Ölwechsel bevorzugen.', 'Hintere Bremsscheiben auf Rostansatz prüfen.'],
          ru: ['Предпочитайте замену масла раз в 15–20 тыс. км.', 'Осмотрите задние диски на коррозию.']
        }
      },
      'tdi-193-4x4': {
        stats: {
          en: [
            { source: 'Towing & Torque', value: '400 Nm · 2,200 kg', note: 'Ultimate caravan and boat tow vehicle with 1,000+ km range.' },
            { source: 'Traction', value: 'Haldex 4x4 AWD', note: 'Effortless alpine snow and wet-road grip.' },
            { source: 'Architecture', value: 'Single-Turbo EA288', note: 'Simpler than the old 240 HP BiTDI while matching its poise.' }
          ],
          de: [
            { source: 'Zugkraft', value: '400 Nm · 2.200 kg', note: 'Perfektes Zugfahrzeug für Wohnwagen mit über 1.000 km Reichweite.' },
            { source: 'Traktion', value: 'Haldex-Allrad 4x4', note: 'Souveräner Grip auf Schnee und nasser Fahrbahn.' },
            { source: 'Aufbau', value: 'Single-Turbo EA288', note: 'Weniger komplex als der frühere 240-PS-BiTDI.' }
          ],
          ru: [
            { source: 'Тяга и прицеп', value: '400 Н·м · 2 200 кг', note: 'Идеальный тягач с запасом хода свыше 1 000 км.' },
            { source: 'Зацеп', value: 'Полный привод Haldex', note: 'Уверенная езда по снегу и мокрой дороге.' },
            { source: 'Конструкция', value: 'Одна турбина EA288', note: 'Проще и надёжнее прежнего битурбо на 240 л.с.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify both DQ381 DSG and Haldex 4x4 fluid changes every 60,000 km.',
            'Check for AdBlue / NOx fault history and inspect water-pump area.',
            'Inspect rear suspension bushes and tow-bar electrics if fitted.'
          ],
          de: [
            '60.000-km-Ölservice für DSG und Haldex im Heft prüfen.',
            'AdBlue-/NOx-Historie und Wasserpumpe auf Dichtheit checken.',
            'Bei Anhängerkupplung Hinterachslager und Steckdose testen.'
          ],
          ru: [
            'Проверьте замену масла в DSG и муфте Haldex каждые 60 тыс. км.',
            'Убедитесь в отсутствии ошибок AdBlue и течи помпы.',
            'При наличии фаркопа проверьте задние сайлентблоки и розетку.'
          ]
        },
        savingsNote: {
          en: 'Uses ~2.4 L/100km less fuel than the 265 HP 4x4 petrol while matching its 400 Nm pull and 2,200 kg tow rating.',
          de: 'Verbraucht rund 2,4 L/100km weniger als der 265-PS-Benziner bei identischen 400 Nm und 2.200 kg Zuglast.',
          ru: 'Расходует на ~2,4 л меньше бензинового 265 л.с. 4x4 при тех же 400 Н·м и прицепе 2 200 кг.'
        },
        market: {
          supplyDemand: {
            en: 'Sought-after alpine & towing spec in Selection, Sportline, and L&K.',
            de: 'Sehr gefragter Allrad-Kombi als Selection, Sportline oder L&K.',
            ru: 'Востребованная полноприводная версия в комплектациях Selection, Sportline и L&K.'
          },
          sweetSpot: {
            en: '2024–2025 Selection/L&K 2.0 TDI 193 4x4 (<45,000 km, €40,500–€45,000).',
            de: '2024–2025 Selection/L&K 2.0 TDI 193 4x4 (<45 Tkm, 40.500–45.000 €).',
            ru: '2024–2025 Selection/L&K 2.0 TDI 193 4x4 (до 45 тыс. км, €40 500–45 000).'
          },
          outlook3to5yr: {
            en: 'Top-tier retention (~€27,000–€31,000 in 3–5 yrs) in DACH and Nordic regions.',
            de: 'Hervorragende Preisstabilität (ca. 27.000–31.000 € in 3–5 Jahren) in DACH-Regionen.',
            ru: 'Отличная ликвидность (€27 000–31 000 через 3–5 лет) в странах со снежной зимой.'
          }
        },
        watchoutExtra: {
          en: ['Ensure Haldex pump gauze filter is cleaned at fluid changes.', 'Check front/rear tyre tread depth parity for AWD health.'],
          de: ['Beim Haldex-Ölwechsel Pumpensieb reinigen lassen.', 'Gleichmäßige Profiltiefe vorn/hinten für das Allradsystem prüfen.'],
          ru: ['Чистите сетку насоса Haldex при каждой замене масла.', 'Следите за одинаковым износом шин по осям.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: 'Gen IV Launch & 2026 Updates', de: 'Gen.-IV-Neuheiten & 2026er Update', ru: 'Новшества 4-го поколения и 2026 года' },
      faceliftKicker: { en: 'Superb IV (3Y)', de: 'Superb IV (3Y)', ru: 'Superb IV (3Y)' },
      trims: [
        {
          id: 'essence',
          tierClass: 'tier-2',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Essence', de: 'Essence', ru: 'Essence' },
          delta: { en: '-€2,800 – €4,000', de: '-2.800 – 4.000 €', ru: '-€2 800 – €4 000' },
          isSweetSpot: false,
          summary: { en: 'Fleet entry: 10" MIB4 screen, Smart Dials, Digital Cockpit, 3-zone climate & 17" alloys.', de: 'Flotten-Einstieg: 10"-MIB4-Screen, Smart Dials, Digital Cockpit, 3-Zonen-Klima & 17"-Alus.', ru: 'База: экран 10" MIB4, шайбы Smart Dials, цифровая приборка, 3-зонный климат и диски 17".' },
          highlights: { en: ['Smart Dials', '3-Zone Climate', '690 L Combi Boot'], de: ['Smart Dials', '3-Zonen-Klima', '690 L Kofferraum'], ru: ['Шайбы Smart Dials', '3-зонный климат', 'Багажник 690 л'] }
        },
        {
          id: 'selection',
          tierClass: 'tier-5',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Selection', de: 'Selection', ru: 'Selection' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Used-market sweet spot: 13" screen, Design Selection interiors (Loft/Lounge/Suite), KESSY, heated seats & rear camera.', de: 'Preis-Leistungs-Sieger: 13"-Screen, Design Selections (Loft/Lounge/Suite), KESSY, Sitzheizung & Kamera.', ru: 'Оптимальный выбор: экран 13", отделка Design Selection, бесключевой доступ, подогрев и камера.' },
          highlights: { en: ['13" MIB4 Screen', 'Design Selections', 'KESSY & Camera'], de: ['13"-MIB4-Display', 'Design Selections', 'KESSY & Kamera'], ru: ['Экран 13" MIB4', 'Отделка Loft/Lounge', 'KESSY и камера'] }
        },
        {
          id: 'sportline',
          tierClass: 'tier-7',
          tier: { en: 'Sport Trim', de: 'Sport-Optik', ru: 'Спорт-пакет' },
          name: { en: 'Sportline', de: 'Sportline', ru: 'Sportline' },
          delta: { en: '+€2,000 – €3,200', de: '+2.000 – 3.200 €', ru: '+€2 000 – €3 200' },
          isSweetSpot: false,
          summary: { en: 'Gloss-black grille & trim, 18–19" wheels, Matrix LED, sport seats, and -15 mm sport chassis.', de: 'Schwarz-glänzende Akzente, 18–19"-Räder, Matrix-LED, Sportsitze & -15-mm-Sportfahrwerk.', ru: 'Чёрный декор, диски 18–19", матричные фары, спорт-кресла и заниженное на 15 мм шасси.' },
          highlights: { en: ['Matrix LED Std.', 'Sport Bolster Seats', 'Black Exterior Pack'], de: ['Matrix-LED Serie', 'Sportsitze', 'Black-Optikpaket'], ru: ['Матричные фары', 'Спорт-сиденья', 'Чёрный стайлинг'] }
        },
        {
          id: 'laurin-klement',
          tierClass: 'tier-9',
          tier: { en: 'Flagship', de: 'Topmodell', ru: 'Флагман' },
          name: { en: 'Laurin & Klement', de: 'Laurin & Klement', ru: 'Laurin & Klement' },
          delta: { en: '+€3,500 – €5,200', de: '+3.500 – 5.200 €', ru: '+€3 500 – €5 200' },
          isSweetSpot: false,
          summary: { en: 'Executive flagship: DCC Pro dual-valve dampers, ventilated/massage Ergo leather seats, Canton 14-speaker audio & acoustic glass.', de: 'Luxus-Topmodell: Zweiventil-DCC-Pro, belüftete Massagesitze, Canton-Sound (14 Lautspr.) & Akustikglas.', ru: 'Люкс-флагман: подвеска DCC Pro, кожа с обдувом и массажем, звук Canton (14 дин.) и двойные стёкла.' },
          highlights: { en: ['DCC Pro Dampers', 'Canton 14-Spk Audio', 'Ventilated Massage Seats'], de: ['DCC-Pro-Fahrwerk', 'Canton-Soundsystem', 'Sitzbelüftung & Massage'], ru: ['Подвеска DCC Pro', 'Аудио Canton', 'Вентиляция и массаж'] }
        }
      ],
      matrix: [
        { feature: { en: '3 Physical Smart Dials + Digital Cockpit', de: '3 Physische Smart Dials + Digital Cockpit', ru: '3 шайбы Smart Dials + цифровая приборка' }, vals: ['std', 'std', 'std', 'std'] },
        { feature: { en: '3-Zone Climatronic', de: '3-Zonen-Climatronic', ru: '3-зонный климат-контроль' }, vals: ['std', 'std', 'std', 'std'] },
        { feature: { en: '13" MIB4 Infotainment Screen', de: '13"-MIB4-Infotainment', ru: 'Экран 13" MIB4' }, vals: ['opt', 'std', 'std', 'std'] },
        { feature: { en: 'KESSY Keyless + Rear Camera', de: 'KESSY Schlüssellos + Kamera', ru: 'Бесключевой доступ + камера' }, vals: ['opt', 'std', 'std', 'std'] },
        { feature: { en: '2nd-Gen Matrix LED Headlights', de: 'Matrix-LED Gen. 2', ru: 'Матричные фары 2-го пок.' }, vals: ['no', 'opt', 'std', 'std'] },
        { feature: { en: 'DCC Pro Dual-Valve Dampers', de: 'DCC Pro Zweiventil-Dämpfer', ru: 'Двухклапанная подвеска DCC Pro' }, vals: ['no', 'opt', 'opt', 'std'] },
        { feature: { en: 'Canton 14-Speaker Sound System', de: 'Canton-Soundsystem (14 Lautspr.)', ru: 'Аудиосистема Canton (14 дин.)' }, vals: ['no', 'opt', 'opt', 'std'] },
        { feature: { en: 'Ventilated & Massage AGR Seats', de: 'AGR-Sitze mit Belüftung & Massage', ru: 'Кресла AGR с обдувом и массажем' }, vals: ['no', 'opt', 'no', 'std'] }
      ],
      interiorNotes: {
        en: [
          'Three knurled Smart Dials with built-in 32 mm OLED screens handle climate, heated/ventilated seats, volume, and drive modes.',
          'Steering-column DSG selector creates a huge uncluttered center console with cooled 15 W wireless charging and Simply Clever storage.'
        ],
        de: [
          'Drei griffige Smart Dials mit 32-mm-OLED-Displays steuern Klima, Sitzheizung/-belüftung, Lautstärke und Fahrmodi.',
          'Der Lenkstock-Wählhebel schafft eine riesige Mittelkonsole samt gekühlter 15-W-Ladeschale und Simply-Clever-Ablagen.'
        ],
        ru: [
          'Три металлические шайбы Smart Dials со встроенными экранчиками управляют климатом, обогревом/обдувом и громкостью.',
          'Перенос селектора DSG на руль освободил гигантскую консоль с охлаждаемой беспроводной зарядкой 15 Вт.'
        ]
      },
      cabinByPowertrain: {
        hybrid: {
          en: 'Glides silently in EV mode up to 140 km/h; raised boot floor drops luggage bay from 690 L to 510 L.',
          de: 'Gleitet bis 140 km/h lautlos elektrisch; der Akku reduziert das Kofferraumvolumen von 690 auf 510 L.',
          ru: 'Бесшумно едет на токе до 140 км/ч; батарея уменьшает багажник с 690 до 510 л.'
        },
        petrol: {
          en: '1.5 mHEV and 2.0 TSI offer whisper-quiet idle and full 690 L boot; 265 HP 4x4 adds effortless autobahn reserve.',
          de: '1.5 mHEV und 2.0 TSI laufen flüsterleise mit vollen 690 L; der 265 PS 4x4 bietet enorme Autobahn-Reserve.',
          ru: '1.5 mHEV и 2.0 TSI радуют тишиной и полным багажником 690 л; версия 265 л.с. 4x4 дарит запас тяги.'
        },
        diesel: {
          en: 'Strong acoustic insulation keeps the 2.0 TDI muted at 130 km/h while delivering 1,000–1,200+ km between fuel stops.',
          de: 'Sehr gute Dämmung hält den 2.0 TDI bei 130 km/h dezent im Hintergrund — über 1.000–1.200 km Reichweite.',
          ru: 'Отличная шумоизоляция скрывает 2.0 TDI на 130 км/ч при запасе хода 1 000–1 200+ км.'
        }
      },
      faceliftUpgrades: {
        en: [
          '4th-gen Superb (3Y) grew to 4,902 mm and 690 L Combi boot, adding physical Smart Dials, column shifter, and 13" MIB4 display.',
          '2nd-gen Matrix LED headlights (36 segments) and two-valve DCC Pro adaptive dampers elevate night visibility and ride comfort.',
          '2026 lineup added the 272 HP / 400 Nm 1.5 TSI iV PHEV alongside the 204 HP iV (both with 25.7 kWh battery & 50 kW DC charging).'
        ],
        de: [
          'Der Superb IV (3Y) wuchs auf 4,902 m und 690 L Kofferraum, brachte physische Smart Dials, Lenkstock-Hebel und 13"-MIB4.',
          'Matrix-LED Gen. 2 (36 Segmente) und Zweiventil-DCC-Pro heben Nachtsicht und Federungskomfort auf Oberklasse-Niveau.',
          '2026 ergänzte der 272-PS-/400-Nm-PHEV das Programm neben dem 204-PS-iV (beide mit 25,7-kWh-Akku & 50-kW-DC).'
        ],
        ru: [
          'Четвёртое поколение Superb (3Y) выросло до 4,902 м (690 л багажника) и получило шайбы Smart Dials и экран 13" MIB4.',
          'Фары Matrix LED 2-го поколения (36 сегментов) и двухклапанное шасси DCC Pro вывели комфорт на уровень бизнес-класса.',
          'В 2026 году к гибриду iV 204 л.с. добавилась мощная версия 272 л.с. / 400 Н·м (обе с АКБ 25,7 кВт·ч и зарядкой 50 кВт).'
        ]
      }
    }
  }
});
