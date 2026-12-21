// AutoDuel Vehicle Data — bmw-5-series-f10
registerAutoDuelVehicle({
  roster: {
    id: 'bmw-5-series-f10',
    number: '37',
    carType: 'sedan',
    gridOrder: 37,
    gridLabel: 'BMW 5 Series (F10)',
    yearMake: '2010-2017 BMW',
    shortTitle: '5 SERIES (F10)',
    fullName: '2010-2017 BMW 5 Series (F10)',
    rarityClass: 'rarity-dependable',
    rarityLabel: { en: 'EXECUTIVE CRUISER', de: 'OBERKLASSE-LIMOUSINE', ru: 'БИЗНЕС-СЕДАН' },
    drivetrain: 'RWD',
    image: 'assets/bmw-5-series-f10.webp',
    defaultEngineId: '520d-b47-190',
    productionSite: {
      country: 'DE',
      en: 'Germany (Dingolfing)',
      de: 'Deutschland (Dingolfing)',
      ru: 'Германия (Дингольфинг)'
    },

    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecMod',
      rideTuning: {
        en: 'Plush Executive (Firmer on M Sport / Runflats)',
        de: 'Souveräner Komfort (Straffer mit M Sport / Runflat)',
        ru: 'Комфортная бизнес-настройка (жёстче на Runflat)'
      },
      highwayNoise: {
        en: '~65 dB · Whisper-Quiet Cabin',
        de: '~65 dB · Sehr ruhiger Innenraum',
        ru: '~65 дБ · Очень тихий салон'
      },
      cabinMaterials: {
        en: 'Soft-Touch Dash · Driver-Oriented Cockpit',
        de: 'Weiches Cockpit · Hochwertige Verarbeitung',
        ru: 'Мягкая отделка · Кокпит бизнес-класса'
      },
      controls: '@physButtons',
      turningCircle: '11.9 m',
      visibility: {
        en: 'Clear Front · Long Hood & Wide C-Pillar',
        de: 'Klare Front · Lange Haube & breite C-Säule',
        ru: 'Хороший обзор вперёд · Длинный капот'
      },
      euroNcap: '★★★★★ (2010)',
      safetyTech: {
        en: '✓ DSC/DTC · ✓ 6 Airbags · ✓ ISOFIX',
        de: '✓ DSC/DTC · ✓ 6 Airbags · ✓ ISOFIX',
        ru: '✓ DSC/DTC · ✓ 6 подушек · ✓ ISOFIX'
      },
      rearRoom: {
        en: 'Spacious Adult Legroom · Raised Tunnel',
        de: 'Großzügige Beinfreiheit · Kardantunnel',
        ru: 'Просторный второй ряд · Высокий тоннель'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Wide Executive Doors',
        de: '✓ 2× ISOFIX · Großer Fond-Einstieg',
        ru: '✓ 2× ISOFIX · Удобный вход назад'
      },
      bootVolume: '520 L',
      seatUtility: {
        en: 'Fixed Rear Bench (60/40 Fold Optional)',
        de: 'Feste Rückbank (60/40 optional)',
        ru: 'Фиксированная спинка (60/40 опция)'
      },
      payloadRoof: '580 kg · 100 kg Roof',
      gearbox: { en: '8-Speed Torque Auto', de: '8-Gang Wandler-Automatik', ru: '8-ст. Автомат' },
      clutchDmf: '@torqueConv',
      driveline: 'RWD · Open Diff',
      chassisFeel: {
        en: '50:50 Balanced · Composed Executive',
        de: '50:50-Balance · Souveräne Oberklasse',
        ru: 'Баланс 50:50 · Собранный седан'
      },
      tractionDiff: {
        en: 'RWD · Open Diff + DSC (xDrive Opt.)',
        de: 'Heckantrieb · Offenes Diff + DSC (xDrive opt.)',
        ru: 'Задний привод · Свобод. дифф. + DSC'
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
            { k: 'architecture', v: { en: 'ZF 8HP45 / 8HP70 8-Speed Torque Converter', de: 'ZF 8HP45 / 8HP70 8-Stufen-Wandlerautomatik', ru: '8-ст. гидроавтомат ZF 8HP45 / 8HP70' } },
            { k: 'gearsStages', v: { en: '8 Forward + Reverse', de: '8 Vorwärts + Rückwärts', ru: '8 вперёд + задняя' } },
            { k: 'fluidService', v: { en: 'ZF LifeguardFluid 8 + Pan (~80,000–100,000 km)', de: 'ZF LifeguardFluid 8 + Ölwanne (~80.000–100.000 km)', ru: 'ZF LifeguardFluid 8 + поддон (~80–100 тыс. км)' } }
          ],
          note: {
            en: 'Industry-benchmark automatic gearbox: lightning quick, whisper smooth, and extremely durable when fluid is refreshed every 80–100k km.',
            de: 'Maßstab unter den Automatikgetrieben: blitzschnell, samtweich und extrem langlebig bei Ölwechsel alle 80–100 Tkm.',
            ru: 'Эталонный гидроавтомат: молниеносный, плавный и очень живучий при замене масла раз в 80–100 тыс. км.'
          }
        },
        clutchDmf: '@clutchTorqueConv',
        driveline: {
          specs: [
            { k: 'driveLayout', v: { en: 'Rear-Wheel Drive (Longitudinal Engine)', de: 'Hinterradantrieb (Längsmotor)', ru: 'Задний привод (продольный мотор)' } },
            { k: 'diffAxles', v: { en: 'Open Rear Differential · 2× Half-Shafts', de: 'Offenes Hinterachs-Differenzial · 2× Wellen', ru: 'Свободный задний редуктор · 2 привода' } }
          ],
          note: {
            en: 'Composed 50:50 rear-drive layout; inspect propshaft guibo flex disc and rear diff seals on high-mileage cars.',
            de: 'Souveräner Heckantrieb (50:50); Hardyscheibe und Hinterachs-Dichtringe auf Schwitzen prüfen.',
            ru: 'Сбалансированный задний привод 50:50; проверьте муфту кардана и сальники редуктора.'
          }
        }
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspMultiLink' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'Double-Wishbone Front / Integral-Link Rear', de: 'Doppelquerlenker vorn / Integral-Hinterachse', ru: 'Двухрычажка спереди / многорычажка сзади' } }],
          note: { en: 'One of the quietest, smoothest-riding executive sedans of its generation, especially on non-Runflat tyres.', de: 'Eine der ruhigsten und komfortabelsten Oberklasse-Limousinen ihrer Zeit, besonders ohne Runflat.', ru: 'Один из самых тихих и плавных бизнес-седанов своего времени, особенно без Runflat.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~65 dB(A) at 130 km/h', de: '~65 dB(A) bei 130 km/h', ru: '~65 дБ(А) при 130 км/ч' } }],
          note: { en: 'Thick acoustic glazing and low 8th-gear rpm turn 160–180 km/h Autobahn trips into hushed cruising.', de: 'Gute Dämmung und niedrige Drehzahlen im 8. Gang machen 160–180 km/h flüsterleise.', ru: 'Толстое остекление и длинная 8-я передача обеспечивают тишину на 160–180 км/ч.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Soft-Touch Dash · Wood/Alu Inlays', de: 'Soft-Touch-Cockpit · Holz-/Alu-Dekor', ru: 'Мягкая панель · Декор дерево/алюминий' } }],
          note: { en: 'Timeless BMW executive cockpit built to age gracefully; LCI NBT iDrive feels far crisper than pre-2013 CIC.', de: 'Zeitloses BMW-Cockpit mit hoher Langzeitqualität; das LCI-NBT-System wirkt spürbar moderner als CIC.', ru: 'Добротный салон, красиво стареющий с годами; рестайлинговая NBT заметно быстрее CIC.' }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: { specs: [{ k: 'turningDiam', v: '11.9 m' }, { k: 'bodyDimensions', v: '4,907 × 1,860 mm' }], note: { en: 'Long executive wheelbase rewards cars equipped with optional front/rear PDC or surround cameras.', de: 'Der lange Radstand macht PDC vorn/hinten oder Surround-View im Alltag sehr empfehlenswert.', ru: 'Длинная база делает парктроники и камеры кругового обзора крайне полезными.' } },
        visibility: { specs: [{ k: 'sightlines', v: { en: 'Clear Front · Long Nose & Wide C-Pillars', de: 'Gute Frontsicht · Lange Haube & breite C-Säulen', ru: 'Хороший обзор вперёд · Широкие стойки' } }], note: { en: 'Low beltline offers pleasant forward visibility; reversing camera helps in narrow garages.', de: 'Gute Sicht nach vorn; eine Rückfahrkamera erleichtert enge Parklücken deutlich.', ru: 'Приятный обзор вперёд; камера заднего вида сильно помогает при парковке.' } }
      },
      safetyProtection: {
        euroNcap: { specs: [{ k: 'ncapOverall', v: '★★★★★ (2010)' }, { k: 'airbagsCount', v: { en: '6 Airbags', de: '6 Airbags', ru: '6 подушек' } }], note: { en: 'Stiff executive body structure with optional adaptive cruise, lane warning, and Head-Up Display.', de: 'Sehr steife Sicherheitszelle mit optionalem Abstandstempomat, Spurassistent und Head-Up-Display.', ru: 'Жёсткая силовая клетка с опциями адаптивного круиза и проекционного дисплея.' } },
        safetyTech: { specs: [{ k: 'activeAssists', v: { en: '✓ DSC/DTC · Optional Driving Assistant', de: '✓ DSC/DTC · Optional Driving Assistant', ru: '✓ DSC/DTC · Опция Driving Assistant' } }], note: { en: 'Check radar/camera sensor calibration after windshield or bumper repairs.', de: 'Nach Scheiben- oder Stoßfängertausch Sensor-Kalibrierung prüfen.', ru: 'После ремонта стекла или бампера проверяйте калибровку датчиков.' } }
      },
      passengerSpaceErgonomics: {
        rearRoom: { specs: [{ k: 'wheelbase', v: '2,968 mm' }], note: { en: 'Generous adult knee and headroom for two rear passengers; raised center tunnel limits the middle seat.', de: 'Viel Knie- und Kopffreiheit für zwei Erwachsene im Fond; der hohe Kardantunnel engt den Mittelsitz ein.', ru: 'Много места для двоих взрослых сзади; высокий тоннель мешает третьему пассажиру.' } },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Wide Rear Doors', de: '✓ 2× ISOFIX · Große Fondtüren', ru: '✓ 2× ISOFIX · Широкие двери' } }], note: { en: 'Large executive door apertures simplify child seat loading.', de: 'Große hintere Türausschnitte erleichtern den Einbau von Kindersitzen.', ru: 'Широкие задние двери упрощают установку детских кресел.' } }
      },
      interiorBootSpace: {
        bootVolume: { specs: [{ k: 'bootUpDown', v: '520 L' }], note: { en: 'Deep 520 L sedan luggage bay (375 L on ActiveHybrid 5); folding rear seats were optional.', de: 'Tiefer 520-L-Kofferraum (375 L beim ActiveHybrid 5); umklappbare Rückbank war optional.', ru: 'Глубокий багажник 520 л (375 л у ActiveHybrid 5); складная спинка шла за доплату.' } },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: 'Fixed Bench (60/40 Split-Fold Optional)', de: 'Feste Bank (60/40 optional)', ru: 'Глухая спинка (60/40 опция)' } }], note: { en: 'Confirm the through-loading option if you haul skis or bulky cargo.', de: 'Beim Kauf prüfen, ob das Durchladesystem verbaut ist.', ru: 'При покупке уточните наличие лючка для длинномеров.' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '580 kg' }, { k: 'roofLoad', v: '100 kg' }], note: { en: 'Generous executive payload and 100 kg roof load for ski boxes and family trips.', de: 'Hohe Zuladung und 100 kg Dachlast bieten viel Reserve für Familienreisen.', ru: 'Солидная грузоподъёмность и 100 кг на крышу для автобокса.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '1,690–1,970 kg' }], note: { en: 'Poised, stable executive balance with strong high-speed composure.', de: 'Souveräne, ausgeglichene Straßenlage mit hoher Spurtreue bei Autobahntempo.', ru: 'Выверенный баланс и безупречная устойчивость на высокой скорости.' } },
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
        f10Comfort: { en: 'You want quiet executive cruising: Whisper-calm cabin, plush seats, and poised Autobahn stability.', de: 'Du suchst ruhiges Oberklasse-Reisen: Sehr leiser Innenraum, top Sitze und ruhiger Geradeauslauf.', ru: 'Тебе нужен тихий бизнес-класс: Спокойный салон, удобные кресла и стабильность на трассе.' },
        f10PetrolZone: { en: 'You drive mostly in cities with diesel limits: Smooth petrol compliance for European low-emission zones.', de: 'Du fährst viel in Umweltzonen: Benziner fährt ohne Fahrverbots-Sorgen in jede Innenstadt.', ru: 'Ты ездишь по городам с экозонами: Бензин без ограничений для центра города.' },
        f10LowTax: { en: 'You want lower annual displacement tax: 2.0L engine keeps fixed taxes well below 3.0L siblings.', de: 'Du willst niedrigere Kfz-Steuer: Der 2,0L bleibt bei den Fixkosten klar unter den 3,0L-Modellen.', ru: 'Ты хочешь меньший налог: Мотор 2.0L заметно дешевле по фиксированным платежам.' },
        f10I6Purist: { en: 'You love pure naturally aspirated feel: Linear throttle and classic straight-six soundtrack.', de: 'Du liebst reine Saugmotor-Kultur: Direkte Gasannahme und echter Reihensechszylinder-Klang.', ru: 'Ты ценишь чистый атмосферник: Линейный отклик и классический звук рядной шестёрки.' },
        f10I6Turbo: { en: 'You want effortless 3.0T executive pace: Smooth 400 Nm reserve without sacrificing daily civility.', de: 'Du willst souveräne 3.0T-Kraft: Druckvolle 400 Nm ohne Einbußen beim Alltagskomfort.', ru: 'Тебе нужна лёгкая тяга 3.0T: Мощные 400 Н·м без потери комфорта на каждый день.' },
        f10Autobahn: { en: 'You cover fast Autobahn miles regularly: Rock-solid 200+ km/h composure and effortless overtaking.', de: 'Du fährst oft schnell Autobahn: Felsfeste Ruhe bei 200+ km/h und mühelose Überholmanöver.', ru: 'Ты часто ездишь быстро по трассе: Идеальная стабильность на 200+ км/ч и лёгкие обгоны.' },
        f10LongRange: { en: 'You commute 20,000+ km yearly: Massive 1,050–1,320 km range per tank minimizes fuel stops.', de: 'Du fährst über 20.000 km im Jahr: 1.050–1.320 km Reichweite sparen häufige Tankstopps.', ru: 'Ты проезжаешь 20 000+ км в год: Запас 1 050–1 320 км сводит заправки к минимуму.' },
        f10B47Safe: { en: 'You want modern diesel durability: Updated B47 largely cures the timing-chain fears of early N47s.', de: 'Du willst moderne Diesel-Haltbarkeit: Der neue B47 entschärft die N47-Kettenangst spürbar.', ru: 'Ты хочешь надёжный дизель: Новый B47 снял главные опасения по цепи раннего N47.' },
        f10Towing: { en: 'You tow heavy trailers or caravans: Strong 2,000 kg braked rating with composed rear-drive balance.', de: 'Du ziehst schwere Anhänger oder Wohnwagen: Stabile 2.000 kg gebremste Anhängelast ab Werk.', ru: 'Ты буксируешь тяжёлый прицеп: Солидные 2 000 кг с тормозами и устойчивое шасси.' },
        f10V8Effortless: { en: 'You crave silent V8 flagship thrust: Immense 600–650 Nm wave feels unstoppable at any speed.', de: 'Du willst lautlose V8-Souveränität: Gigantische 600–650 Nm ziehen bei jedem Tempo mühelos an.', ru: 'Ты хочешь тихую мощь V8: Огромные 600–650 Н·м ускоряют с любой скорости.' },
        f10ReserveOk: { en: 'You budget a real workshop reserve: Regular €2k–€5k preventive care unlocks flagship thrills.', de: 'Du planst echte Rücklagen ein: Mit Budget für Pflege liefert er Oberklasse-Spitzenleistung.', ru: 'У тебя есть резерв на сервис: Грамотное обслуживание раскрывает флагманский характер.' },
        f10HybridCity: { en: 'You mix urban stops with fast highways: Electric assist smooths city traffic while N55 cruises.', de: 'Du fährst Stadt und Autobahn gemischt: E-Boost glättet den Stau, der N55 dominiert die Strecke.', ru: 'Ты сочетаешь город и трассу: Электромотор помогает в пробках, N55 тянет на трассе.' },
        f10M550dGrip: { en: 'You demand year-round rocket traction: Standard xDrive puts all 740 Nm down cleanly in winter.', de: 'Du willst ganzjährige Traktion: Serienmäßiges xDrive bringt 740 Nm auch im Winter sauber auf.', ru: 'Тебе нужен зацеп круглый год: Полный привод xDrive реализует 740 Н·м даже зимой.' },
        f10N20Chain: { en: 'You skip pre-purchase chain checks: Early N20 guides can fail without warning before 150k km.', de: 'Du verzichtest auf Ketten-Checks: Frühe N20-Schienen können vor 150 Tkm teuer versagen.', ru: 'Ты не готов проверять цепь: На раннем N20 башмаки цепи могут подвести до 150 тыс. км.' },
        f10I6Sound: { en: 'You expect classic BMW 6-cylinder sound: 4-cylinder models feel much less special under load.', de: 'Du erwartest klassischen BMW-R6-Klang: Vierzylinder wirken unter Last spürbar nüchterner.', ru: 'Ты ждёшь звук рядной шестёрки BMW: 4 цилиндра звучат куда скромнее под нагрузкой.' },
        f10LongBody: { en: 'You park daily in cramped city alleys: The 4.90 m length and 11.9 m turn need patience.', de: 'Du parkst ständig in engen Parkhäusern: 4,90 m Länge und 11,9 m Wendekreis fordern Platz.', ru: 'Ты часто паркуешься в тесных дворах: Длина 4,90 м и разворот 11,9 м требуют места.' },
        f10PiezoBudget: { en: 'You want cheap fuel-system upkeep: Six N53 piezo injectors and HPFP can hit €3,600 at once.', de: 'Du willst günstige Wartung: Sechs N53-Injektoren plus HDP kosten schnell 3.600 €.', ru: 'Ты хочешь дешёвый ремонт: 6 пьезофорсунок N53 и ТНВД обходятся до €3 600.' },
        f10HighTax: { en: 'You minimize annual fixed taxes: 3.0L–4.4L displacement pushes taxes and insurance sharply higher.', de: 'Du willst minimale Fixkosten: 3,0L–4,4L Hubraum treiben Steuer und Versicherung deutlich hoch.', ru: 'Ты экономишь на ежегодных расходах: Объём 3.0–4.4L резко поднимает налог и страховку.' },
        f10ChargePipe: { en: 'You ignore preventive small upgrades: Brittle N55 plastic charge pipe splits even at stock boost.', de: 'Du ignorierst kleine Vorsorge: Die Plastik-Chargepipe reißt selbst bei serienmäßigem Druck.', ru: 'Ты не делаешь профилактику: Пластиковый чарджпайп N55 трескается даже в стоке.' },
        f10V8Risk: { en: 'You fear €4k+ surprise repair bills: Hot-V heat soak accelerates valve-seal and injector wear.', de: 'Du scheust teure Überraschungen: Hot-V-Hitze lässt Dichtungen und Injektoren früh altern.', ru: 'Ты боишься внезапных чеков €4 000+: Жара в развале V8 ускоряет износ сальников и форсунок.' },
        f10FuelThirst: { en: 'You dislike frequent petrol stops: 11–13 L/100km burns through the 70 L tank very quickly.', de: 'Du hasst häufiges Tanken: 11–13 L/100km leeren den 70-L-Tank spürbar schnell.', ru: 'Ты не любишь частые заправки: Расход 11–13 л/100 км быстро пустит 70-л бак.' },
        f10HybridBoot: { en: 'You need maximum holiday luggage space: Hybrid battery cuts boot volume down to only 375 L.', de: 'Du brauchst vollen Kofferraum: Der Hybrid-Akku schrumpft das Volumen auf nur 375 L.', ru: 'Тебе нужен большой багажник: Батарея гибрида съедает объём до 375 л.' },
        f10HybridBattery: { en: 'You want zero battery-aging worry: Replacing a worn HV pack can easily exceed €5,000.', de: 'Du willst kein Akku-Risiko: Ein defekter Hochvoltakku kostet schnell über 5.000 €.', ru: 'Ты не хочешь рисков с ВВБ: Замена высоковольтной батареи может стоить более €5 000.' },
        f10N47Chain: { en: 'You hate rear timing-chain gambles: Unchecked N47 chain replacement costs €1,550–€2,450.', de: 'Du willst kein Ketten-Risiko: Ein N47-Kettenwechsel hinten kostet 1.550–2.450 €.', ru: 'Ты не готов к замене задней цепи: Ремонт N47 обходится в €1 550–2 450.' },
        f10N57Chain: { en: 'You refuse preventative diesel care: Rear N57 chain and HPFP require strict oil intervals.', de: 'Du sparst an kurzen Ölwechseln: Hintere N57-Kette und HDP verlangen strikte Pflege.', ru: 'Ты экономишь на масле: Задняя цепь N57 и ТНВД требуют строгого регламента.' },
        f10M550dRisk: { en: 'You seek low-stress ownership: Triple turbos and xDrive transfer case punish deferred maintenance.', de: 'Du suchst sorgenfreien Alltag: Drei Lader und xDrive verzeihen keinen Wartungsstau.', ru: 'Ты ищешь простоту владения: Три турбины и xDrive не прощают экономии на ТО.' }
      }
    },
    buyerFitGroups: {
      'petrol-i4-turbo': { summary: { en: 'Balanced turbo-four executive sedan with lighter steering feel and manageable tax.', de: 'Ausgewogener Vierzylinder-Turbo mit handlicher Front und fairer Steuer.', ru: 'Сбалансированный турбо-4 бизнес-седан с лёгким управлением и умеренным налогом.' }, ideal: ['f10Comfort', 'f10PetrolZone', 'f10LowTax'], skip: ['f10N20Chain', 'f10I6Sound', 'f10LongBody'] },
      'petrol-i6-na': { summary: { en: 'Pure naturally aspirated straight-six luxury cruiser for smooth, lag-free purists.', de: 'Reiner Saug-Reihensechszylinder für Genießer ohne Turboloch.', ru: 'Чистый атмосферный R6 для ценителей плавности без турбоямы.' }, ideal: ['f10Comfort', 'f10I6Purist', 'f10PetrolZone'], skip: ['f10PiezoBudget', 'f10HighTax', 'f10LongBody'] },
      'petrol-i6-turbo': { summary: { en: 'Fast, refined 3.0T inline-6 flagship balancing daily usability with 5.7s pace.', de: 'Schneller, kultivierter 3.0T-R6 als perfekter Alltags-Express.', ru: 'Быстрый и плавный 3.0T R6 на каждый день с динамикой 5,7 с.' }, ideal: ['f10Comfort', 'f10I6Turbo', 'f10Autobahn'], skip: ['f10HighTax', 'f10ChargePipe', 'f10LongBody'] },
      'petrol-v8': { summary: { en: 'Velvet twin-turbo V8 executive rocket requiring a serious workshop reserve.', de: 'Samtige Biturbo-V8-Rakete mit entsprechend hoher Werkstatt-Rücklage.', ru: 'Бархатная битурбо-V8 ракета, требующая крупного резерва на сервис.' }, ideal: ['f10V8Effortless', 'f10Autobahn', 'f10ReserveOk'], skip: ['f10V8Risk', 'f10HighTax', 'f10FuelThirst'] },
      'hybrid-i6': { summary: { en: 'Rare 340 HP N55 hybrid cruiser trading boot space and towing for smooth E-boost.', de: 'Seltener 340-PS-Hybrid mit kleinem Kofferraum, aber starkem E-Schub.', ru: 'Редкий гибрид 340 л.с., меняющий багажник и фаркоп на электротягу.' }, ideal: ['f10Comfort', 'f10I6Turbo', 'f10HybridCity'], skip: ['f10HybridBoot', 'f10HybridBattery', 'f10LongBody'] },
      'diesel-i4-n47': { summary: { en: 'Economical high-volume diesel cruiser; timing chain history is the decisive check.', de: 'Sparsamer Vielfahrer-Diesel; die belegte Steuerkette entscheidet beim Kauf.', ru: 'Экономичный дизельный круизёр; история цепи ГРМ решает всё.' }, ideal: ['f10LongRange', 'f10Comfort', 'f10Towing'], skip: ['f10N47Chain', 'globalDieselShortTripRisk', 'f10LongBody'] },
      'diesel-i4-b47': { summary: { en: 'The modern Euro 6 F10 sweet spot with low fuel bills and improved chain durability.', de: 'Der moderne Euro-6-Sweet-Spot mit Top-Verbrauch und robusterer Kette.', ru: 'Современный эталон Euro 6 с низким расходом и крепкой цепью.' }, ideal: ['f10LongRange', 'f10B47Safe', 'f10Comfort'], skip: ['f10I6Sound', 'globalDieselShortTripRisk', 'f10LongBody'] },
      'diesel-i6-n57': { summary: { en: 'Silky 3.0L straight-six Autobahn express combining huge torque with 1,000+ km legs.', de: 'Seidiger 3.0L-R6-Autobahn-Express mit riesigem Durchzug und Reichweite.', ru: 'Бархатный 3.0L R6 для автобанов с огромной тягой и запасом хода.' }, ideal: ['f10Autobahn', 'f10LongRange', 'f10Towing'], skip: ['f10HighTax', 'f10N57Chain', 'globalDieselShortTripRisk'] },
      'diesel-m550d': { summary: { en: 'Ferocious 740 Nm tri-turbo AWD flagship demanding strict maintenance and zero tunes.', de: 'Brachialer 740-Nm-Tri-Turbo mit Allrad — nur penibel gewartet kaufen.', ru: 'Зверский три-турбо 740 Н·м с полным приводом — требует идеального ухода.' }, ideal: ['f10Autobahn', 'f10M550dGrip', 'f10ReserveOk'], skip: ['f10M550dRisk', 'f10HighTax', 'globalDieselShortTripRisk'] }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid Galvanized Shell & Alu Doors — Watch Front Thrust-Arm Bushes',
          strengths: ['Galvanized steel shell with aluminum hood, fenders, and doors resists corrosion strongly.'],
          watchouts: ['Front thrust-arm bushings and rear differential seals show wear past 120–150k km.'],
          beforeYouBuy: ['Check underbody covers for ZF pan seepage and test over sharp bumps for front-end knocks.']
        },
        de: {
          headline: 'Solide verzinkte Karosserie & Alu-Türen — Zugstrebenlager prüfen',
          strengths: ['Verzinkter Aufbau mit Alu-Haube, Kotflügeln und Türen schützt sehr gut vor Rost.'],
          watchouts: ['Vordere Zugstrebenlager und Differenzial-Simmeringe verschleißen ab 120–150 Tkm.'],
          beforeYouBuy: ['Unterboden auf Schwitzen an der ZF-Ölwanne prüfen und auf Poltern an der Vorderachse achten.']
        },
        ru: {
          headline: 'Крепкий оцинкованный кузов — проверьте сайлентблоки растяжек',
          strengths: ['Оцинковка с алюминиевыми капотом, крыльями и дверями отлично держится от коррозии.'],
          watchouts: ['Передние сайлентблоки растяжек и сальники редуктора требуют внимания к 120–150 тыс. км.'],
          beforeYouBuy: ['Осмотрите днище на предмет запотевания поддона ZF и послушайте передок на кочках.']
        }
      }
    },
    dossierGroups: {
      'f10-chassis': ['buildQualityRust']
    },

    sharedGearboxes: {
      '8-at': {
        category: 'automatic',
        label: { en: '8-Speed Steptronic', de: '8-Gang-Steptronic', ru: '8-ст. Steptronic' },
        shortLabel: { en: '8-AT', de: '8-AT', ru: '8-АКПП' },
        subLabel: { en: 'ZF 8HP · 8-Speed Torque Converter', de: 'ZF 8HP · 8-Stufen-Wandlerautomatik', ru: 'ZF 8HP · 8-ст. Гидроавтомат' },
        specOverrides: { gearbox: { en: '8-Speed Torque Auto', de: '8-Gang Wandler-Automatik', ru: '8-ст. Автомат' }, clutchDmf: '@torqueConv' },
        subStatDeltas: {
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Benchmark', 'Service @ 80–100k'], de: ['ZF-8HP-Maßstab', 'Öl alle 80–100 Tkm'], ru: ['Эталон ZF 8HP', 'Масло 80–100 тыс.'] } }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'ZF 8HP45 / 8HP70 8-Speed Torque Converter', de: 'ZF 8HP45 / 8HP70 8-Stufen-Wandlerautomatik', ru: '8-ст. гидроавтомат ZF 8HP45 / 8HP70' } },
                { k: 'gearsStages', v: { en: '8 Forward + Reverse', de: '8 Vorwärts + Rückwärts', ru: '8 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'ZF LifeguardFluid 8 + Pan (~80,000–100,000 km)', de: 'ZF LifeguardFluid 8 + Ölwanne (~80.000–100.000 km)', ru: 'ZF LifeguardFluid 8 + поддон (~80–100 тыс. км)' } }
              ],
              note: { en: 'Widely regarded as the finest automatic gearbox of its decade; refresh oil and integrated filter pan every 80–100k km.', de: 'Gilt als bestes Automatikgetriebe seiner Ära; Öl samt Filterwanne alle 80–100 Tkm wechseln.', ru: 'Считается лучшим автоматом своего десятилетия; меняйте масло с поддоном раз в 80–100 тыс. км.' }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Benchmark ZF 8HP Automatic — Refresh Fluid & Filter Pan Every 80–100k km',
            strengths: ['Lightning-fast, silky shifts elevate every engine in the F10 range.'],
            watchouts: ['Delayed 1–2 shifts or harsh downshifts indicate overdue fluid change.'],
            beforeYouBuy: ['Test gentle throttle shifts between 1st–4th gear cold and warm.']
          },
          de: {
            headline: 'Maßstab ZF 8HP Automatik — Ölwanne alle 80–100 Tkm wechseln',
            strengths: ['Blitzschnelle, samtweiche Schaltvorgänge passen perfekt zu jedem F10-Motor.'],
            watchouts: ['Ruppiges Runterschalten oder Verzögerung weisen auf altes Getriebeöl hin.'],
            beforeYouBuy: ['Schaltvorgänge zwischen Gang 1 und 4 kalt und warm sanft testen.']
          },
          ru: {
            headline: 'Эталонный автомат ZF 8HP — меняйте масло с поддоном каждые 80–100 тыс. км',
            strengths: ['Молниеносные и плавные переключения раскрывают любой мотор F10.'],
            watchouts: ['Толчки при торможении или задержки говорят о старом масле ATF.'],
            beforeYouBuy: ['Плавно проверьте переключения с 1-й по 4-ю передачу на холодную и горячую.']
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' }, action: { en: 'ZF 8HP transmission fluid & integrated filter pan', de: 'ZF-8HP-Getriebeöl & Filterwanne wechseln', ru: 'Замена масла и поддона-фильтра ZF 8HP' }, cost: '€550–€780' }
          ],
          critical: []
        }
      },
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'ZF GS6 · 6-Speed Manual', de: 'ZF GS6 · 6-Gang-Schaltgetriebe', ru: 'ZF GS6 · 6-ст. Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'ZF / Getrag GS6 6-Speed Manual', de: 'ZF / Getrag GS6 6-Gang-Schaltgetriebe', ru: '6-ст. МКПП ZF / Getrag GS6' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'MTF LT-3 (~1.5 L · ~100,000 km)', de: 'MTF LT-3 (~1,5 L · ~100.000 km)', ru: 'Масло MTF LT-3 (~1,5 л · ~100 тыс. км)' } }
              ],
              note: { en: 'Durable manual gearbox, though rarer on executive F10s where most buyers prefer the ZF 8HP.', de: 'Sehr robustes Schaltgetriebe, im Oberklasse-F10 jedoch deutlich seltener als die ZF 8HP.', ru: 'Крепкая механика, но на бизнес-седане F10 встречается заметно реже автомата ZF 8HP.' }
            }
          }
        }
      }
    },

    engines: [
      {
        id: '520i-n20-184',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€13,400',
            specOverrides: { sprint0100: '7.9 s', topSpeed: '226 km/h', realWorldFuel: '7.2–8.2 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Durable GS6 6-MT', 'ZF 8HP Recommended'], de: ['Robuste GS6 6-Gang', 'ZF 8HP empfohlen'], ru: ['Крепкая 6-МКПП', 'Лучше с ZF 8HP'] } },
              accelerationOvertaking: { score: 8.1, badges: { en: ['7.9 s 0–100 km/h', '226 km/h Vmax'], de: ['7,9 s 0–100 km/h', '226 km/h Vmax'], ru: ['7,9 s до 100', '226 км/ч'] } },
              efficiencyFuel: { score: 5.9, badges: { en: ['7.2–8.2 L/100km', '~885 km Range'], de: ['7,2–8,2 L/100km', '~885 km Reichweite'], ru: ['7,2–8,2 л/100 км', 'Запас ~885 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i4-turbo',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 184,
        drivetrain: 'RWD',
        engineBadge: '520i (2.0T N20) • 184 HP',
        engineSubLabel: { en: 'N20B20 TwinPower I4 (09/2011–02/2017) • ZF 8-AT / 6-MT • 270 Nm', de: 'N20B20 TwinPower R4 (09/2011–02/2017) • ZF 8-AT / 6-Gang • 270 Nm', ru: 'N20B20 TwinPower R4 (09/2011–02/2017) • ZF 8-АКПП / 6-МКПП' },
        originalMsrp: { en: '€40,900 New', de: '40.900 € Neu', ru: '€40 900 новый' },
        estUsedPrice: '€14,200',
        perkLabel: { en: 'Balanced Entry Turbo • ZF 8HP', de: 'Ausgewogener Einstieg • ZF 8HP', ru: 'Сбалансированная база • ZF 8HP' },
        remarkablePositives: {
          en: ['Crisp ZF 8HP automatic pairs smoothly with 270 Nm', 'Lighter nose sharpens front-end turn-in in town', 'Refined executive cabin with quiet 130 km/h cruise', '520 L boot plus generous adult rear legroom', 'Euro 6 petrol compliance with modest annual tax'],
          de: ['Geschmeidige ZF 8HP harmoniert perfekt mit 270 Nm', 'Leichtere Front verbessert das Einlenken in der Stadt', 'Leises Oberklasse-Cockpit auch bei 130 km/h', '520 L Kofferraum und großzügiger Fond', 'Euro-6-Benziner mit moderater Jahressteuer'],
          ru: ['Плавный автомат ZF 8HP идеально дружит с 270 Н·м', 'Лёгкий передок делает вход в повороты точнее', 'Тихий бизнес-салон даже на 130 км/ч', 'Багажник 520 л и просторный задний ряд', 'Бензиновый Euro 6 с умеренным налогом']
        },
        notableNegatives: {
          en: ['Pre-2015 N20 timing chain guides can wear early', 'Lacks classic BMW straight-six sound and silkiness', 'Large 4.90 m length demands PDC in tight garages', 'Firm ride if optioned with large Runflat wheels', 'Real-world fuel rises quickly under fast cruising'],
          de: ['N20-Kettenschienen vor 2015 können früh verschleißen', 'Ohne typischen BMW-Sechszylinder-Klang', '4,90 m Länge erfordert PDC in engen Parkhäusern', 'Mit großen Runflat-Rädern spürbar straffer', 'Verbrauch steigt bei zügiger Autobahnfahrt rasch'],
          ru: ['До 2015 года башмаки цепи N20 рано изнашиваются', 'Нет фирменного голоса и бархата R6', 'Длина 4,90 м требует парктроников в городе', 'С большими шинами Runflat ход заметно жёстче', 'Расход быстро растёт при быстрой езде']
        },
        specOverrides: {
          engineName: { en: '520i (2.0T N20)', de: '520i (2.0T N20)', ru: '520i (2.0T N20)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '2,000 kg',
          sprint0100: '7.9 s',
          topSpeed: '227 km/h',
          peakTorque: '270 Nm @ 1,250 rpm',
          passingPunch: { en: 'Smooth · 270 Nm Turbo', de: 'Geschmeidig · 270 Nm Turbo', ru: 'Ровная · 270 Н·м турбо' },
          realWorldFuel: '7.4–8.4 L/100km',
          tankRange: '70 L (~885 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 6.4,
            badges: { en: ['270 Nm Turbo I4', 'Check Chain (Pre-15)'], de: ['270 Nm Turbo-R4', 'Kette prüfen (<15)'], ru: ['270 Н·м турбо-R4', 'Проверь цепь (<15)'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 TwinPower Turbo (N20B20)', de: '2.0L Reihenvierzylinder TwinPower Turbo (N20)', ru: '2.0L R4 TwinPower Turbo (N20B20)' } },
                  { k: 'displacement', v: '1,997 cc' },
                  { k: 'output', v: { en: '135 kW (184 HP)', de: '135 kW (184 PS)', ru: '135 кВт (184 л.с.)' } }
                ],
                note: { en: 'Lively entry petrol F10; prioritize post-2015 builds or documented timing chain update.', de: 'Flotter Einstiegs-Benziner; Baujahre ab 2015 oder belegter Kettentausch bevorzugt.', ru: 'Бодрый базовый бензин; ищите 2015+ или заменённую цепь ГРМ.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Punchy 2.0L TwinPower Turbo — Verify Updated Timing Chain & Guides',
                strengths: ['Broad plateau of low-end torque gives effortless executive pace with 4-cylinder fuel bills.', 'Lighter front nose than 6-cylinder models improves urban turn-in and agility.'],
                watchouts: ['Pre-2015 N20 timing chain guides and oil pump drive chain can wear prematurely if neglected.', 'Oil filter housing gasket and plastic coolant lines harden with heat cycles.'],
                beforeYouBuy: ['Start dead cold and listen near the front valve cover for high-pitched chain whine on light revs.', 'Confirm invoices for updated timing chain/guides on 2011–2014 builds or 10–12k km oil changes.', 'Inspect the oil filter housing area for oil seepage toward the serpentine belt.'],
                highMileage: [
                  { tier: 'yellow', km: '0–55,000 km / 1–3 yrs', action: 'Strict 10–12k km oil changes & annual checks', cost: '€200–€290', ifIgnored: 'Faster chain guide fatigue', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '55,000–100,000 km / 3–6 yrs', action: 'Spark plugs, coils & ZF 8HP oil/pan (if AT)', cost: '€680–€1,020', ifIgnored: 'Boost misfires & rough shifts', damageCost: '€1,900+' },
                  { tier: 'red', km: '100,000–145,000 km / 6–9 yrs', action: 'Preventive timing & oil pump chain kit (pre-2015)', cost: '€1,550–€2,350', ifIgnored: 'Snapped chain / oil starvation', damageCost: '€5,000–€7,000' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–11 yrs', action: 'Valve cover gasket, OFHG & thermostat', cost: '€580–€920', ifIgnored: 'Oil dripping onto exhaust/belt', damageCost: '€2,200+' },
                  { tier: 'orange', km: '165,000–215,000 km / 10–13 yrs', action: 'Electric water pump & turbo oil feed lines', cost: '€680–€1,080', ifIgnored: 'Overheating or turbo wear', damageCost: '€2,600+' },
                  { tier: 'red', km: '210,000–255,000+ km / 12–15 yrs', action: 'HPFP, injectors & intake walnut blast', cost: '€1,150–€1,950', ifIgnored: 'Lean misfires & carbon choke', damageCost: '€3,400+' }
                ]
              },
              de: {
                headline: 'Durchzugsstarker 2.0L TwinPower Turbo — Steuerkette & Schienen prüfen',
                strengths: ['Breites Drehmomentplateau sorgt für souveränen Vortrieb bei Vierzylinder-Verbrauch.', 'Leichtere Vorderachse als bei Sechszylindern verbessert Einlenkverhalten und Handlichkeit.'],
                watchouts: ['Vor 2015 können N20-Steuerkettenschienen und Ölpumpenkette vorzeitig verschleißen.', 'Ölfiltergehäuse-Dichtung und Kunststoff-Kühlmittelleitungen altern thermisch.'],
                beforeYouBuy: ['Motor kalt starten und vorn am Ventildeckel auf helles Kettenjaulen bei leichtem Gas achten.', 'Rechnungen für aktualisierte Steuerkette (2011–2014) oder 10–12 Tkm-Ölwechsel verlangen.', 'Ölfiltergehäuse auf Schwitzen Richtung Keilrippenriemen kontrollieren.'],
                highMileage: [
                  { tier: 'yellow', km: '0–55.000 km / 1–3 J.', action: 'Strikte 10–12 Tkm-Ölwechsel & Check', cost: '200–290 €', ifIgnored: 'Früher Schienenverschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '55.000–100.000 km / 3–6 J.', action: 'Kerzen, Spulen & ZF-8HP-Ölwanne', cost: '680–1.020 €', ifIgnored: 'Aussetzer & Schaltstöße', damageCost: '1.900 €+' },
                  { tier: 'red', km: '100.000–145.000 km / 6–9 J.', action: 'Steuer- & Ölpumpenkette (vor 2015)', cost: '1.550–2.350 €', ifIgnored: 'Kettenriss / Ölmangel', damageCost: '5.000–7.000 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–11 J.', action: 'Ventildeckel, OFHG & Thermostat', cost: '580–920 €', ifIgnored: 'Öl auf Krümmer/Riemen', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '165.000–215.000 km / 10–13 J.', action: 'Elektrische Wasserpumpe & Turboleitungen', cost: '680–1.080 €', ifIgnored: 'Überhitzung / Laderschaden', damageCost: '2.600 €+' },
                  { tier: 'red', km: '210.000–255.000+ km / 12–15 J.', action: 'HDP, Injektoren & Walnussstrahlen', cost: '1.150–1.950 €', ifIgnored: 'Zündaussetzer & Verkokung', damageCost: '3.400 €+' }
                ]
              },
              ru: {
                headline: 'Тяговитый 2.0L TwinPower Turbo — проверьте цепь ГРМ и натяжители',
                strengths: ['Широкая полка момента даёт лёгкий разгон при умеренном расходе 4 цилиндров.', 'Более лёгкий передок улучшает управляемость по сравнению с R6.'],
                watchouts: ['На машинах до 2015 года цепь ГРМ и цепь маслонасоса склонны к раннему износу.', 'Прокладка стакана фильтра и пластиковые патрубки охлаждения стареют от жары.'],
                beforeYouBuy: ['Запустите холодный мотор и послушайте у крышки, нет ли тонкого воя цепи при прогазовке.', 'Запросите чеки на обновлённую цепь (2011–2014) или масло раз в 10–12 тыс. км.', 'Осмотрите стакан масляного фильтра на наличие течи в сторону ремня.'],
                highMileage: [
                  { tier: 'yellow', km: '0–55 тыс. км / 1–3 г.', action: 'Масло каждые 10–12 тыс. км', cost: '€200–290', ifIgnored: 'Износ башмаков цепи', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '55–100 тыс. км / 3–6 лет', action: 'Свечи, катушки и масло ZF 8HP', cost: '€680–1 020', ifIgnored: 'Пропуски и толчки АКПП', damageCost: '€1 900+' },
                  { tier: 'red', km: '100–145 тыс. км / 6–9 лет', action: 'Комплект цепей ГРМ и маслонасоса (до 2015)', cost: '€1 550–2 350', ifIgnored: 'Обрыв цепи / масл. голодание', damageCost: '€5 000–7 000' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–11 лет', action: 'Крышка ГБЦ, OFHG и термостат', cost: '€580–920', ifIgnored: 'Течь масла на ремень', damageCost: '€2 200+' },
                  { tier: 'orange', km: '165–215 тыс. км / 10–13 лет', action: 'Электропомпа и трубки турбины', cost: '€680–1 080', ifIgnored: 'Перегрев / износ турбины', damageCost: '€2 600+' },
                  { tier: 'red', km: '210–255+ тыс. км / 12–15 лет', action: 'ТНВД, форсунки и чистка впуска орехом', cost: '€1 150–1 950', ifIgnored: 'Пропуски и нагар', damageCost: '€3 400+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 7.8, badges: { en: ['7.9 s 0–100 km/h', '227 km/h Vmax'], de: ['7,9 s 0–100 km/h', '227 km/h Vmax'], ru: ['7,9 s до 100', '227 км/ч'] } },
          midRangeTorquePassing: { score: 7.1, badges: { en: ['270 Nm', '270 Nm Turbo'], de: ['270 Nm', '270 Nm Turbo'], ru: ['270 Н·м', '270 Н·м турбо'] } },
          handlingAgility: { score: 7.8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 5.7, badges: { en: ['7.4–8.4 L/100km', '~885 km Range'], de: ['7,4–8,4 L/100km', '~885 km Reichweite'], ru: ['7,4–8,4 л/100 км', 'Запас ~885 км'] } },
          taxInsuranceNorm: { score: 6.4, badges: { en: ['Euro 6', '184 HP Class'], de: ['Euro 6', '184 PS-Klasse'], ru: ['Euro 6', 'Класс 184 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.9,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, coils & brake fluid', de: 'Zündkerzen, Spulen & Bremsflüssigkeit', ru: 'Свечи, катушки и тормозная жидкость' }, cost: '€340–€540' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Valve cover & oil filter housing gaskets', de: 'Ventildeckel- & OFHG-Dichtung', ru: 'Прокладки крышки и стакана фильтра' }, cost: '€560–€880' }
              ],
              critical: [
                { when: { en: '100,000–145,000 km', de: '100.000–145.000 km', ru: '100–145 тыс. км' }, action: { en: 'N20 timing & oil pump chain kit', de: 'N20 Steuer- & Ölpumpenkettensatz', ru: 'Цепи ГРМ и маслонасоса N20' }, cost: '€1,550–€2,350', risk: { en: 'Chain guide failure / oil starvation', de: 'Schienenbruch / Ölmangel', ru: 'Разрушение башмаков / масляное голодание' }, damage: '€5,000–€7,000' },
                { when: { en: '150,000–200,000 km', de: '150.000–200.000 km', ru: '150–200 тыс. км' }, action: { en: 'Electric water pump & thermostat', de: 'Elektrische Wasserpumpe & Thermostat', ru: 'Электропомпа и термостат' }, cost: '€620–€960', risk: { en: 'Sudden overheating on motorway', de: 'Überhitzung auf der Autobahn', ru: 'Внезапный перегрев на трассе' }, damage: '€2,600–€4,000' }
              ]
            }
          },
          depreciationResale: { score: 8.3, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '523i-n53-204',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€12,100',
            specOverrides: { sprint0100: '7.9 s', topSpeed: '238 km/h', realWorldFuel: '8.1–9.1 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Durable GS6 6-MT', 'ZF 8HP Recommended'], de: ['Robuste GS6 6-Gang', 'ZF 8HP empfohlen'], ru: ['Крепкая 6-МКПП', 'Лучше с ZF 8HP'] } },
              accelerationOvertaking: { score: 8.1, badges: { en: ['7.9 s 0–100 km/h', '238 km/h Vmax'], de: ['7,9 s 0–100 km/h', '238 km/h Vmax'], ru: ['7,9 s до 100', '238 км/ч'] } },
              efficiencyFuel: { score: 5, badges: { en: ['8.1–9.1 L/100km', '~795 km Range'], de: ['8,1–9,1 L/100km', '~795 km Reichweite'], ru: ['8,1–9,1 л/100 км', 'Запас ~795 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i6-na',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 204,
        drivetrain: 'RWD',
        engineBadge: '523i (3.0L N53) • 204 HP',
        engineSubLabel: { en: 'N53B30 Naturally Aspirated I6 (03/2010–08/2011) • ZF 8-AT / 6-MT • 270 Nm', de: 'N53B30 Sauger R6 (03/2010–08/2011) • ZF 8-AT / 6-Gang • 270 Nm', ru: 'N53B30 Атмосферный R6 (03/2010–08/2011) • ZF 8-АКПП / 6-МКПП' },
        originalMsrp: { en: '€41,900 New', de: '41.900 € Neu', ru: '€41 900 новый' },
        estUsedPrice: '€12,900',
        perkLabel: { en: 'Classic NA 3.0L I6 • Smooth Cruiser', de: 'Klassischer Saug-R6 • Sanfter Gleiter', ru: 'Атмосферный 3.0L R6 • Плавный ход' },
        remarkablePositives: {
          en: ['Effortless straight-six smoothness with zero turbo lag', 'Under-stressed 204 HP tune lasts well when serviced', 'Whisper-quiet executive cabin at Autobahn speeds', '520 L boot and plush long-wheelbase stability', 'Fairly priced pre-LCI entry into 6-cylinder F10s'],
          de: ['Seidiger Reihensechszylinder ganz ohne Turboloch', 'Entspannte 204-PS-Auslegung schont den Grundblock', 'Flüsterleiser Innenraum bei Reisetempo', '520 L Kofferraum und ruhiger Geradeauslauf', 'Günstiger Vor-LCI-Einstieg in den 6-Zylinder-F10'],
          ru: ['Бархатный R6 без малейшей турбоямы', 'Спокойные 204 л.с. берегут базовый блок', 'Очень тихий салон на трассе', 'Багажник 520 л и отличная курсовая устойчивость', 'Доступный вход в 6-цилиндровый F10']
        },
        notableNegatives: {
          en: ['Six piezo injectors and HPFP cost €2,400–€3,600', 'NOx sensor and storage catalyst fail frequently', 'High 3.0L displacement tax vs. later 2.0T 520i', 'Long 4.90 m executive footprint in city parking', 'Modest mid-range thrust compared to turbo diesels'],
          de: ['Sechs Piezo-Injektoren + HDP kosten 2.400–3.600 €', 'NOx-Sensor und Speicherkat fallen häufig aus', 'Höhere 3,0L-Steuer als beim späteren 2.0T 520i', 'Große 4,90-m-Außenmaße beim Einparken', 'Weniger Durchzug als die starken Turbodiesel'],
          ru: ['6 пьезофорсунок + ТНВД стоят €2 400–3 600', 'Частые отказы датчика и катализатора NOx', 'Выше налог за 3.0L, чем у 2.0T 520i', 'Крупные габариты 4,90 м при парковке', 'Скромнее тяга в середине, чем у дизелей']
        },
        specOverrides: {
          engineName: { en: '523i (3.0L N53)', de: '523i (3.0L N53)', ru: '523i (3.0L N53)' },
          forcedInduction: '@na',
          injection: '@direct',
          towingBraked: '2,000 kg',
          sprint0100: '8.2 s',
          topSpeed: '234 km/h',
          peakTorque: '270 Nm @ 2,400 rpm',
          passingPunch: { en: 'Linear · Smooth 3.0L I6', de: 'Linear · Sanfter 3.0L-R6', ru: 'Ровная · Плавный R6' },
          realWorldFuel: '8.3–9.3 L/100km',
          tankRange: '70 L (~795 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 5.5,
            badges: { en: ['6× Piezo Risk', 'Silky NA I6'], de: ['6× Piezo-Risiko', 'Seidiger Saug-R6'], ru: ['Риск 6 форсунок', 'Бархатный R6'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Lean-Burn DI (N53B30U0)', de: '3.0L R6 Schichtlade-DI (N53B30U0)', ru: '3.0L R6 прямой впрыск (N53B30U0)' } },
                  { k: 'displacement', v: '2,996 cc' },
                  { k: 'output', v: { en: '150 kW (204 HP)', de: '150 kW (204 PS)', ru: '150 кВт (204 л.с.)' } }
                ],
                note: { en: 'Classic naturally aspirated 3.0L straight-six; verify Index-11 piezo injectors and NOx sensor.', de: 'Klassischer 3.0L-Saug-R6; Index-11-Injektoren und NOx-Sensor belegen lassen.', ru: 'Классический атмосферный 3.0L R6; проверьте форсунки Index 11 и NOx.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Silky Naturally Aspirated 3.0L I6 — Verify Index-11 Injectors & NOx Sensor',
                strengths: ['Smooth, linear straight-six response with zero turbo lag and refined motorway acoustics.', 'Impressive cruising economy for a full-size naturally aspirated 6-cylinder executive sedan.'],
                watchouts: ['Six lean-burn piezo injectors, HPFP, and NOx sensor are expensive when overdue.', 'Electric water pump can fail abruptly around 120–150k km.'],
                beforeYouBuy: ['Cold-start after overnight sit and confirm rock-steady idle with zero misfire shimmer.', 'Check invoices for Index-11 piezo injectors, HPFP, and NOx sensor replacement.', 'Inspect the oil filter housing gasket above the serpentine belt for weeping.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12,000 km oil changes & 98 RON fuel', cost: '€210–€290', ifIgnored: 'Injector deposits & rough idle', damageCost: '€1,500+' },
                  { tier: 'orange', km: '60,000–110,000 km / 4–7 yrs', action: 'Spark plugs, coils & NOx sensor', cost: '€560–€920', ifIgnored: 'Misfires damage catalyst', damageCost: '€2,100+' },
                  { tier: 'red', km: '100,000–150,000 km / 6–10 yrs', action: '6× Piezo injectors (Index-11) & HPFP', cost: '€2,400–€3,600', ifIgnored: 'Fuel washes cylinder walls', damageCost: '€4,500+' },
                  { tier: 'red', km: '120,000–155,000 km / 7–11 yrs', action: 'Electric water pump & thermostat', cost: '€600–€920', ifIgnored: 'Sudden overheating', damageCost: '€2,600+' },
                  { tier: 'orange', km: '150,000–200,000 km / 10–14 yrs', action: 'Valve cover & oil filter housing gaskets', cost: '€520–€820', ifIgnored: 'Oil damages drive belt', damageCost: '€1,600+' },
                  { tier: 'orange', km: '200,000–250,000+ km / 12–16 yrs', action: 'NOx catalyst & ZF 8HP fluid service', cost: '€1,450–€2,300', ifIgnored: 'Emissions failure / harsh shifts', damageCost: '€2,800+' }
                ]
              },
              de: {
                headline: 'Seidiger 3.0L-Saug-R6 — Index-11-Injektoren & NOx-Sensor prüfen',
                strengths: ['Lineares, vibrationsfreies Sechszylinder-Ansprechen ganz ohne Turboloch.', 'Überraschend sparsam bei gleichmäßiger Autobahnfahrt für eine Oberklasse-Limousine.'],
                watchouts: ['Sechs Schichtlade-Piezo-Injektoren, HDP und NOx-Sensor sind im Verschleißfall teuer.', 'Elektrische Wasserpumpe fällt um 120–150 Tkm oft ohne Vorwarnung aus.'],
                beforeYouBuy: ['Absolut kalten Motor starten — er muss sofort ruhig und ohne Ruckeln laufen.', 'Rechnungen für Index-11-Injektoren, HDP und NOx-Sensor kontrollieren.', 'Ölfiltergehäuse über dem Keilrippenriemen auf Ölverlust prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12 Tkm & Super Plus', cost: '210–290 €', ifIgnored: 'Injektor-Verkokung', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '60.000–110.000 km / 4–7 J.', action: 'Kerzen, Spulen & NOx-Sensor', cost: '560–920 €', ifIgnored: 'Aussetzer schädigen Kat', damageCost: '2.100 €+' },
                  { tier: 'red', km: '100.000–150.000 km / 6–10 J.', action: '6× Piezo-Injektoren (Index 11) & HDP', cost: '2.400–3.600 €', ifIgnored: 'Ölverdünnung & Motorschaden', damageCost: '4.500 €+' },
                  { tier: 'red', km: '120.000–155.000 km / 7–11 J.', action: 'Elektrische Wasserpumpe & Thermostat', cost: '600–920 €', ifIgnored: 'Plötzliche Überhitzung', damageCost: '2.600 €+' },
                  { tier: 'orange', km: '150.000–200.000 km / 10–14 J.', action: 'Ventildeckel- & Ölfiltergehäusedichtung', cost: '520–820 €', ifIgnored: 'Öl zerstört Riemen', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '200.000–250.000+ km / 12–16 J.', action: 'NOx-Kat & ZF-8HP-Ölwechsel', cost: '1.450–2.300 €', ifIgnored: 'AU nicht bestanden / Schaltstöße', damageCost: '2.800 €+' }
                ]
              },
              ru: {
                headline: 'Бархатный атмосферный 3.0L R6 — проверьте форсунки Index 11 и NOx',
                strengths: ['Линейный и тихий отклик рядной шестёрки без малейшей турбоямы.', 'Умеренный расход на трассе для крупного бизнес-седана.'],
                watchouts: ['Шесть пьезофорсунок, ТНВД и NOx-датчик дороги при замене.', 'Электропомпа способна отказать внезапно к 120–150 тыс. км.'],
                beforeYouBuy: ['Запустите полностью холодный мотор и оцените ровность холостого хода.', 'Проверьте чеки на форсунки Index 11, ТНВД и NOx-сенсор.', 'Осмотрите стакан масляного фильтра над ремнём на подтёки.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло каждые 12 тыс. км и АИ-98', cost: '€210–290', ifIgnored: 'Нагар на форсунках', damageCost: '€1 500+' },
                  { tier: 'orange', km: '60–110 тыс. км / 4–7 лет', action: 'Свечи, катушки и NOx-сенсор', cost: '€560–920', ifIgnored: 'Вредит катализатору', damageCost: '€2 100+' },
                  { tier: 'red', km: '100–150 тыс. км / 6–10 лет', action: '6 пьезофорсунок Index 11 и ТНВД', cost: '€2 400–3 600', ifIgnored: 'Бензин в масле и задиры', damageCost: '€4 500+' },
                  { tier: 'red', km: '120–155 тыс. км / 7–11 лет', action: 'Электропомпа и термостат', cost: '€600–920', ifIgnored: 'Внезапный перегрев', damageCost: '€2 600+' },
                  { tier: 'orange', km: '150–200 тыс. км / 10–14 лет', action: 'Прокладки крышки и стакана фильтра', cost: '€520–820', ifIgnored: 'Масло портит ремень', damageCost: '€1 600+' },
                  { tier: 'orange', km: '200–250+ тыс. км / 12–16 лет', action: 'NOx-катализатор и масло ZF 8HP', cost: '€1 450–2 300', ifIgnored: 'Ошибки экологии / толчки', damageCost: '€2 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 6.9, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.9, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 7.7, badges: { en: ['8.2 s 0–100 km/h', '234 km/h Vmax'], de: ['8,2 s 0–100 km/h', '234 km/h Vmax'], ru: ['8,2 s до 100', '234 км/ч'] } },
          midRangeTorquePassing: { score: 6.8, badges: { en: ['270 Nm', 'Smooth 3.0L I6'], de: ['270 Nm', 'Sanfter 3.0L-R6'], ru: ['270 Н·м', 'Плавный R6'] } },
          handlingAgility: { score: 7.8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 4.8, badges: { en: ['8.3–9.3 L/100km', '~795 km Range'], de: ['8,3–9,3 L/100km', '~795 km Reichweite'], ru: ['8,3–9,3 л/100 км', 'Запас ~795 км'] } },
          taxInsuranceNorm: { score: 5.2, badges: { en: ['Euro 5', '204 HP Class'], de: ['Euro 5', '204 PS-Klasse'], ru: ['Euro 5', 'Класс 204 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.1,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, coils & NOx check', de: 'Zündkerzen, Spulen & NOx-Check', ru: 'Свечи, катушки и проверка NOx' }, cost: '€380–€620' },
                { when: { en: '110,000 km / 6 yrs', de: '110.000 km / 6 Jahre', ru: '110 тыс. км / 6 лет' }, action: { en: 'Valve cover & OFHG gaskets', de: 'Ventildeckel- & OFHG-Dichtung', ru: 'Прокладки крышки и стакана фильтра' }, cost: '€520–€820' }
              ],
              critical: [
                { when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' }, action: { en: '6× Piezo injectors (Index-11) & HPFP', de: '6× Piezo-Injektoren (Index 11) & HDP', ru: '6 пьезофорсунок Index 11 и ТНВД' }, cost: '€2,400–€3,600', risk: { en: 'Fuel wash / catalytic failure', de: 'Ölverdünnung / Kat-Schaden', ru: 'Задиры / смерть катализатора' }, damage: '€4,500–€6,200' },
                { when: { en: '120,000–155,000 km', de: '120.000–155.000 km', ru: '120–155 тыс. км' }, action: { en: 'Electric water pump & thermostat', de: 'Elektrische Wasserpumpe & Thermostat', ru: 'Электропомпа и термостат' }, cost: '€600–€920', risk: { en: 'Sudden overheating', de: 'Überhitzung', ru: 'Перегрев ГБЦ' }, damage: '€2,600–€3,800' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '528i-n53-258',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€13,600',
            specOverrides: { sprint0100: '6.6 s', topSpeed: '250 km/h', realWorldFuel: '8.2–9.2 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Durable GS6 6-MT', 'ZF 8HP Recommended'], de: ['Robuste GS6 6-Gang', 'ZF 8HP empfohlen'], ru: ['Крепкая 6-МКПП', 'Лучше с ZF 8HP'] } },
              accelerationOvertaking: { score: 9, badges: { en: ['6.6 s 0–100 km/h', '250 km/h Vmax'], de: ['6,6 s 0–100 km/h', '250 km/h Vmax'], ru: ['6,6 s до 100', '250 км/ч'] } },
              efficiencyFuel: { score: 4.9, badges: { en: ['8.2–9.2 L/100km', '~785 km Range'], de: ['8,2–9,2 L/100km', '~785 km Reichweite'], ru: ['8,2–9,2 л/100 км', 'Запас ~785 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i6-na',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 258,
        drivetrain: 'RWD',
        engineBadge: '528i (3.0L N53) • 258 HP',
        engineSubLabel: { en: 'N53B30 Naturally Aspirated I6 (03/2010–08/2011) • ZF 8-AT / 6-MT • 310 Nm', de: 'N53B30 Sauger R6 (03/2010–08/2011) • ZF 8-AT / 6-Gang • 310 Nm', ru: 'N53B30 Атмосферный R6 (03/2010–08/2011) • ZF 8-АКПП / 6-МКПП' },
        originalMsrp: { en: '€45,400 New', de: '45.400 € Neu', ru: '€45 400 новый' },
        estUsedPrice: '€14,400',
        perkLabel: { en: '258 HP Pure I6 • 6.7s Sprint', de: '258 PS reiner R6 • 6,7 s Sprint', ru: 'Чистый R6 258 л.с. • 6,7 с' },
        remarkablePositives: {
          en: ['Crisp 6.7s sprint and 250 km/h with no turbo lag', 'Glorious naturally aspirated straight-six soundtrack', 'Silky ZF 8HP automatic suits executive character', '520 L boot and quiet 200 km/h Autobahn manners', 'Strong enthusiast demand keeps used values steady'],
          de: ['Flotte 6,7 s und 250 km/h ohne Turboloch', 'Herrlicher Klang des frei saugenden Sechszylinders', 'ZF-8HP-Automatik passt perfekt zur Limousine', '520 L Kofferraum und ruhiges Reisetempo', 'Hohe Kenner-Nachfrage hält Preise stabil'],
          ru: ['Бодрые 6,7 с и 250 км/ч без турбоямы', 'Великолепный звук атмосферной шестёрки', 'ZF 8HP отлично раскрывает характер седана', 'Багажник 520 л и стабильность на автобане', 'Спрос ценителей держит цену стабильной']
        },
        notableNegatives: {
          en: ['Six piezo injectors and HPFP cost €2,400–€3,600', 'NOx sensor and catalyst faults trigger limp modes', 'Electric water pump fails near 120–150k km', 'Pre-LCI models miss newer NBT iDrive navigation', 'High 3.0L tax and 8.4–9.4 L/100km petrol thirst'],
          de: ['Sechs Piezo-Injektoren + HDP kosten 2.400–3.600 €', 'NOx-Sensor-Fehler kosten Nerven und Geld', 'Elektrische Wasserpumpe stirbt um 120–150 Tkm', 'Vor-LCI ohne neueres NBT-iDrive-System', 'Hohe 3,0L-Steuer und 8,4–9,4 L/100km Verbrauch'],
          ru: ['6 пьезофорсунок + ТНВД стоят €2 400–3 600', 'Ошибки NOx-датчика требуют регулярных затрат', 'Электропомпа отказывает к 120–150 тыс. км', 'Дорестайлинг без новой мультимедиа NBT', 'Высокий налог за 3.0L и расход 8,4–9,4 л']
        },
        specOverrides: {
          engineName: { en: '528i (3.0L N53)', de: '528i (3.0L N53)', ru: '528i (3.0L N53)' },
          forcedInduction: '@na',
          injection: '@direct',
          towingBraked: '2,000 kg',
          sprint0100: '6.7 s',
          topSpeed: '250 km/h',
          peakTorque: '310 Nm @ 2,600 rpm',
          passingPunch: { en: 'Crisp · Free-Revving 3.0L I6', de: 'Drehfreudig · 3.0L-R6', ru: 'Азартная · Крутильный R6' },
          realWorldFuel: '8.4–9.4 L/100km',
          tankRange: '70 L (~785 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 5.5,
            badges: { en: ['6× Piezo Risk', '258 HP NA Sweet Spot'], de: ['6× Piezo-Risiko', 'Starker Saug-R6'], ru: ['Риск 6 форсунок', 'Сильный атмо-R6'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Lean-Burn DI (N53B30O0)', de: '3.0L R6 Schichtlade-DI (N53B30O0)', ru: '3.0L R6 прямой впрыск (N53B30O0)' } },
                  { k: 'displacement', v: '2,996 cc' },
                  { k: 'output', v: { en: '190 kW (258 HP)', de: '190 kW (258 PS)', ru: '190 кВт (258 л.с.)' } }
                ],
                note: { en: 'Beloved naturally aspirated 258 HP I6 — verify Index-11 injectors and recent HPFP.', de: 'Beliebter 258-PS-Saug-R6 — Index-11-Injektoren und HDP prüfen.', ru: 'Любимый атмосферник 258 л.с. — проверьте форсунки Index 11 и ТНВД.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Silky Naturally Aspirated 3.0L I6 — Verify Index-11 Injectors & NOx Sensor',
                strengths: ['Smooth, linear straight-six response with zero turbo lag and refined motorway acoustics.', 'Impressive cruising economy for a full-size naturally aspirated 6-cylinder executive sedan.'],
                watchouts: ['Six lean-burn piezo injectors, HPFP, and NOx sensor are expensive when overdue.', 'Electric water pump can fail abruptly around 120–150k km.'],
                beforeYouBuy: ['Cold-start after overnight sit and confirm rock-steady idle with zero misfire shimmer.', 'Check invoices for Index-11 piezo injectors, HPFP, and NOx sensor replacement.', 'Inspect the oil filter housing gasket above the serpentine belt for weeping.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12,000 km oil changes & 98 RON fuel', cost: '€210–€290', ifIgnored: 'Injector deposits & rough idle', damageCost: '€1,500+' },
                  { tier: 'orange', km: '60,000–110,000 km / 4–7 yrs', action: 'Spark plugs, coils & NOx sensor', cost: '€560–€920', ifIgnored: 'Misfires damage catalyst', damageCost: '€2,100+' },
                  { tier: 'red', km: '100,000–150,000 km / 6–10 yrs', action: '6× Piezo injectors (Index-11) & HPFP', cost: '€2,400–€3,600', ifIgnored: 'Fuel washes cylinder walls', damageCost: '€4,500+' },
                  { tier: 'red', km: '120,000–155,000 km / 7–11 yrs', action: 'Electric water pump & thermostat', cost: '€600–€920', ifIgnored: 'Sudden overheating', damageCost: '€2,600+' },
                  { tier: 'orange', km: '150,000–200,000 km / 10–14 yrs', action: 'Valve cover & oil filter housing gaskets', cost: '€520–€820', ifIgnored: 'Oil damages drive belt', damageCost: '€1,600+' },
                  { tier: 'orange', km: '200,000–250,000+ km / 12–16 yrs', action: 'NOx catalyst & ZF 8HP fluid service', cost: '€1,450–€2,300', ifIgnored: 'Emissions failure / harsh shifts', damageCost: '€2,800+' }
                ]
              },
              de: {
                headline: 'Seidiger 3.0L-Saug-R6 — Index-11-Injektoren & NOx-Sensor prüfen',
                strengths: ['Lineares, vibrationsfreies Sechszylinder-Ansprechen ganz ohne Turboloch.', 'Überraschend sparsam bei gleichmäßiger Autobahnfahrt für eine Oberklasse-Limousine.'],
                watchouts: ['Sechs Schichtlade-Piezo-Injektoren, HDP und NOx-Sensor sind im Verschleißfall teuer.', 'Elektrische Wasserpumpe fällt um 120–150 Tkm oft ohne Vorwarnung aus.'],
                beforeYouBuy: ['Absolut kalten Motor starten — er muss sofort ruhig und ohne Ruckeln laufen.', 'Rechnungen für Index-11-Injektoren, HDP und NOx-Sensor kontrollieren.', 'Ölfiltergehäuse über dem Keilrippenriemen auf Ölverlust prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12 Tkm & Super Plus', cost: '210–290 €', ifIgnored: 'Injektor-Verkokung', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '60.000–110.000 km / 4–7 J.', action: 'Kerzen, Spulen & NOx-Sensor', cost: '560–920 €', ifIgnored: 'Aussetzer schädigen Kat', damageCost: '2.100 €+' },
                  { tier: 'red', km: '100.000–150.000 km / 6–10 J.', action: '6× Piezo-Injektoren (Index 11) & HDP', cost: '2.400–3.600 €', ifIgnored: 'Ölverdünnung & Motorschaden', damageCost: '4.500 €+' },
                  { tier: 'red', km: '120.000–155.000 km / 7–11 J.', action: 'Elektrische Wasserpumpe & Thermostat', cost: '600–920 €', ifIgnored: 'Plötzliche Überhitzung', damageCost: '2.600 €+' },
                  { tier: 'orange', km: '150.000–200.000 km / 10–14 J.', action: 'Ventildeckel- & Ölfiltergehäusedichtung', cost: '520–820 €', ifIgnored: 'Öl zerstört Riemen', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '200.000–250.000+ km / 12–16 J.', action: 'NOx-Kat & ZF-8HP-Ölwechsel', cost: '1.450–2.300 €', ifIgnored: 'AU nicht bestanden / Schaltstöße', damageCost: '2.800 €+' }
                ]
              },
              ru: {
                headline: 'Бархатный атмосферный 3.0L R6 — проверьте форсунки Index 11 и NOx',
                strengths: ['Линейный и тихий отклик рядной шестёрки без малейшей турбоямы.', 'Умеренный расход на трассе для крупного бизнес-седана.'],
                watchouts: ['Шесть пьезофорсунок, ТНВД и NOx-датчик дороги при замене.', 'Электропомпа способна отказать внезапно к 120–150 тыс. км.'],
                beforeYouBuy: ['Запустите полностью холодный мотор и оцените ровность холостого хода.', 'Проверьте чеки на форсунки Index 11, ТНВД и NOx-сенсор.', 'Осмотрите стакан масляного фильтра над ремнём на подтёки.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло каждые 12 тыс. км и АИ-98', cost: '€210–290', ifIgnored: 'Нагар на форсунках', damageCost: '€1 500+' },
                  { tier: 'orange', km: '60–110 тыс. км / 4–7 лет', action: 'Свечи, катушки и NOx-сенсор', cost: '€560–920', ifIgnored: 'Вредит катализатору', damageCost: '€2 100+' },
                  { tier: 'red', km: '100–150 тыс. км / 6–10 лет', action: '6 пьезофорсунок Index 11 и ТНВД', cost: '€2 400–3 600', ifIgnored: 'Бензин в масле и задиры', damageCost: '€4 500+' },
                  { tier: 'red', km: '120–155 тыс. км / 7–11 лет', action: 'Электропомпа и термостат', cost: '€600–920', ifIgnored: 'Внезапный перегрев', damageCost: '€2 600+' },
                  { tier: 'orange', km: '150–200 тыс. км / 10–14 лет', action: 'Прокладки крышки и стакана фильтра', cost: '€520–820', ifIgnored: 'Масло портит ремень', damageCost: '€1 600+' },
                  { tier: 'orange', km: '200–250+ тыс. км / 12–16 лет', action: 'NOx-катализатор и масло ZF 8HP', cost: '€1 450–2 300', ifIgnored: 'Ошибки экологии / толчки', damageCost: '€2 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 6.9, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.9, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 8.9, badges: { en: ['6.7 s 0–100 km/h', '250 km/h Vmax'], de: ['6,7 s 0–100 km/h', '250 km/h Vmax'], ru: ['6,7 s до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 7.4, badges: { en: ['310 Nm', 'Free-Revving 3.0L I6'], de: ['310 Nm', '3.0L-R6'], ru: ['310 Н·м', 'Крутильный R6'] } },
          handlingAgility: { score: 7.8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 4.7, badges: { en: ['8.4–9.4 L/100km', '~785 km Range'], de: ['8,4–9,4 L/100km', '~785 km Reichweite'], ru: ['8,4–9,4 л/100 км', 'Запас ~785 км'] } },
          taxInsuranceNorm: { score: 5, badges: { en: ['Euro 5', '258 HP Class'], de: ['Euro 5', '258 PS-Klasse'], ru: ['Euro 5', 'Класс 258 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.1,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, coils & NOx check', de: 'Zündkerzen, Spulen & NOx-Check', ru: 'Свечи, катушки и проверка NOx' }, cost: '€380–€620' },
                { when: { en: '110,000 km / 6 yrs', de: '110.000 km / 6 Jahre', ru: '110 тыс. км / 6 лет' }, action: { en: 'Valve cover & OFHG gaskets', de: 'Ventildeckel- & OFHG-Dichtung', ru: 'Прокладки крышки и стакана фильтра' }, cost: '€520–€820' }
              ],
              critical: [
                { when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' }, action: { en: '6× Piezo injectors (Index-11) & HPFP', de: '6× Piezo-Injektoren (Index 11) & HDP', ru: '6 пьезофорсунок Index 11 и ТНВД' }, cost: '€2,400–€3,600', risk: { en: 'Fuel wash / catalytic failure', de: 'Ölverdünnung / Kat-Schaden', ru: 'Задиры / смерть катализатора' }, damage: '€4,500–€6,200' },
                { when: { en: '120,000–155,000 km', de: '120.000–155.000 km', ru: '120–155 тыс. км' }, action: { en: 'Electric water pump & thermostat', de: 'Elektrische Wasserpumpe & Thermostat', ru: 'Электропомпа и термостат' }, cost: '€600–€920', risk: { en: 'Sudden overheating', de: 'Überhitzung', ru: 'Перегрев ГБЦ' }, damage: '€2,600–€3,800' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '528i-n20-245',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€15,000',
            specOverrides: { sprint0100: '6.2 s', topSpeed: '250 km/h', realWorldFuel: '7.3–8.3 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Durable GS6 6-MT', 'ZF 8HP Recommended'], de: ['Robuste GS6 6-Gang', 'ZF 8HP empfohlen'], ru: ['Крепкая 6-МКПП', 'Лучше с ZF 8HP'] } },
              accelerationOvertaking: { score: 9.3, badges: { en: ['6.2 s 0–100 km/h', '250 km/h Vmax'], de: ['6,2 s 0–100 km/h', '250 km/h Vmax'], ru: ['6,2 s до 100', '250 км/ч'] } },
              efficiencyFuel: { score: 5.8, badges: { en: ['7.3–8.3 L/100km', '~875 km Range'], de: ['7,3–8,3 L/100km', '~875 km Reichweite'], ru: ['7,3–8,3 л/100 км', 'Запас ~875 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i4-turbo',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 245,
        drivetrain: 'RWD',
        engineBadge: '528i (2.0T N20) • 245 HP',
        engineSubLabel: { en: 'N20B20 TwinPower I4 (09/2011–02/2017) • ZF 8-AT / 6-MT • 350 Nm', de: 'N20B20 TwinPower R4 (09/2011–02/2017) • ZF 8-AT / 6-Gang • 350 Nm', ru: 'N20B20 TwinPower R4 (09/2011–02/2017) • ZF 8-АКПП / 6-МКПП' },
        originalMsrp: { en: '€45,900 New', de: '45.900 € Neu', ru: '€45 900 новый' },
        estUsedPrice: '€15,800',
        perkLabel: { en: '6.2s Pace • 350 Nm • Light Nose', de: '6,2 s Sprint • 350 Nm • Agile Front', ru: '6,2 с • 350 Н·м • Лёгкий нос' },
        remarkablePositives: {
          en: ['Punchy 6.2s 0–100 km/h and effortless 250 km/h Vmax', '350 Nm from 1,250 rpm crushes older NA mid-range', 'Noticeably lower tax than 3.0L 6-cylinder siblings', 'Spacious executive cabin with 520 L luggage bay', 'ZF 8HP shifts imperceptibly in Comfort mode'],
          de: ['Starke 6,2 s Sprint und abgeregelte 250 km/h', '350 Nm ab 1.250/min übertreffen alte Sauger klar', 'Merklich geringere Steuer als 3,0L-Sechszylinder', 'Großzügiger Innenraum mit 520 L Kofferraum', 'ZF 8HP schaltet im Komfortmodus unmerklich'],
          ru: ['Быстрые 6,2 с до 100 и 250 км/ч', '350 Н·м с 1 250 об/мин увереннее старых атмо', 'Заметно ниже налог, чем у 3.0L R6', 'Просторный салон и багажник 520 л', 'ZF 8HP переключается незаметно в Comfort']
        },
        notableNegatives: {
          en: ['Pre-2015 N20 timing & oil-pump chain failure risk', 'Four-cylinder note sounds uninspired in a 5 Series', 'Long body needs parking sensors in tight Europe', 'Oil filter housing gasket leaks near belt path', 'Real-world fuel climbs above 9 L on fast Autobahns'],
          de: ['Steuer- & Ölpumpenketten-Risiko vor Baujahr 2015', 'Vierzylinder-Klang wirkt im 5er wenig edel', '4,90 m Länge erfordert Sensoren in engen Städten', 'OFHG-Dichtung schwitzt Richtung Keilrippenriemen', 'Auf schnellen Etappen schnell über 9 L/100km'],
          ru: ['Риск цепи ГРМ и маслонасоса до 2015 года', 'Звук 4 цилиндров скромноват для «пятёрки»', 'Длина 4,90 м требует парктроников', 'Прокладка OFHG сопливит рядом с ремнём', 'На высокой скорости расход выше 9 л/100 км']
        },
        specOverrides: {
          engineName: { en: '528i (2.0T N20)', de: '528i (2.0T N20)', ru: '528i (2.0T N20)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '2,000 kg',
          sprint0100: '6.2 s',
          topSpeed: '250 km/h',
          peakTorque: '350 Nm @ 1,250 rpm',
          passingPunch: { en: 'Strong · 350 Nm Low-End Surge', de: 'Kräftig · 350 Nm ab 1.250/min', ru: 'Мощная · 350 Н·м с низов' },
          realWorldFuel: '7.5–8.5 L/100km',
          tankRange: '70 L (~875 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 6.3,
            badges: { en: ['350 Nm 2.0T', 'Check Chain (Pre-15)'], de: ['350 Nm 2.0T', 'Kette prüfen (<15)'], ru: ['350 Н·м 2.0T', 'Проверь цепь (<15)'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 TwinPower Turbo (N20B20O0)', de: '2.0L Reihenvierzylinder TwinPower Turbo (N20)', ru: '2.0L R4 TwinPower Turbo (N20B20O0)' } },
                  { k: 'displacement', v: '1,997 cc' },
                  { k: 'output', v: { en: '180 kW (245 HP)', de: '180 kW (245 PS)', ru: '180 кВт (245 л.с.)' } }
                ],
                note: { en: 'Rapid 6.2s turbo-four; prioritize post-2015 builds or documented timing chain replacement.', de: 'Schneller 6,2-s-Turbobenziner; ab 2015 oder mit neuer Steuerkette kaufen.', ru: 'Быстрый турбо-4 (6,2 с); лучше брать 2015+ или с новой цепью ГРМ.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Punchy 2.0L TwinPower Turbo — Verify Updated Timing Chain & Guides',
                strengths: ['Broad plateau of low-end torque gives effortless executive pace with 4-cylinder fuel bills.', 'Lighter front nose than 6-cylinder models improves urban turn-in and agility.'],
                watchouts: ['Pre-2015 N20 timing chain guides and oil pump drive chain can wear prematurely if neglected.', 'Oil filter housing gasket and plastic coolant lines harden with heat cycles.'],
                beforeYouBuy: ['Start dead cold and listen near the front valve cover for high-pitched chain whine on light revs.', 'Confirm invoices for updated timing chain/guides on 2011–2014 builds or 10–12k km oil changes.', 'Inspect the oil filter housing area for oil seepage toward the serpentine belt.'],
                highMileage: [
                  { tier: 'yellow', km: '0–55,000 km / 1–3 yrs', action: 'Strict 10–12k km oil changes & annual checks', cost: '€200–€290', ifIgnored: 'Faster chain guide fatigue', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '55,000–100,000 km / 3–6 yrs', action: 'Spark plugs, coils & ZF 8HP oil/pan (if AT)', cost: '€680–€1,020', ifIgnored: 'Boost misfires & rough shifts', damageCost: '€1,900+' },
                  { tier: 'red', km: '100,000–145,000 km / 6–9 yrs', action: 'Preventive timing & oil pump chain kit (pre-2015)', cost: '€1,550–€2,350', ifIgnored: 'Snapped chain / oil starvation', damageCost: '€5,000–€7,000' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–11 yrs', action: 'Valve cover gasket, OFHG & thermostat', cost: '€580–€920', ifIgnored: 'Oil dripping onto exhaust/belt', damageCost: '€2,200+' },
                  { tier: 'orange', km: '165,000–215,000 km / 10–13 yrs', action: 'Electric water pump & turbo oil feed lines', cost: '€680–€1,080', ifIgnored: 'Overheating or turbo wear', damageCost: '€2,600+' },
                  { tier: 'red', km: '210,000–255,000+ km / 12–15 yrs', action: 'HPFP, injectors & intake walnut blast', cost: '€1,150–€1,950', ifIgnored: 'Lean misfires & carbon choke', damageCost: '€3,400+' }
                ]
              },
              de: {
                headline: 'Durchzugsstarker 2.0L TwinPower Turbo — Steuerkette & Schienen prüfen',
                strengths: ['Breites Drehmomentplateau sorgt für souveränen Vortrieb bei Vierzylinder-Verbrauch.', 'Leichtere Vorderachse als bei Sechszylindern verbessert Einlenkverhalten und Handlichkeit.'],
                watchouts: ['Vor 2015 können N20-Steuerkettenschienen und Ölpumpenkette vorzeitig verschleißen.', 'Ölfiltergehäuse-Dichtung und Kunststoff-Kühlmittelleitungen altern thermisch.'],
                beforeYouBuy: ['Motor kalt starten und vorn am Ventildeckel auf helles Kettenjaulen bei leichtem Gas achten.', 'Rechnungen für aktualisierte Steuerkette (2011–2014) oder 10–12 Tkm-Ölwechsel verlangen.', 'Ölfiltergehäuse auf Schwitzen Richtung Keilrippenriemen kontrollieren.'],
                highMileage: [
                  { tier: 'yellow', km: '0–55.000 km / 1–3 J.', action: 'Strikte 10–12 Tkm-Ölwechsel & Check', cost: '200–290 €', ifIgnored: 'Früher Schienenverschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '55.000–100.000 km / 3–6 J.', action: 'Kerzen, Spulen & ZF-8HP-Ölwanne', cost: '680–1.020 €', ifIgnored: 'Aussetzer & Schaltstöße', damageCost: '1.900 €+' },
                  { tier: 'red', km: '100.000–145.000 km / 6–9 J.', action: 'Steuer- & Ölpumpenkette (vor 2015)', cost: '1.550–2.350 €', ifIgnored: 'Kettenriss / Ölmangel', damageCost: '5.000–7.000 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–11 J.', action: 'Ventildeckel, OFHG & Thermostat', cost: '580–920 €', ifIgnored: 'Öl auf Krümmer/Riemen', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '165.000–215.000 km / 10–13 J.', action: 'Elektrische Wasserpumpe & Turboleitungen', cost: '680–1.080 €', ifIgnored: 'Überhitzung / Laderschaden', damageCost: '2.600 €+' },
                  { tier: 'red', km: '210.000–255.000+ km / 12–15 J.', action: 'HDP, Injektoren & Walnussstrahlen', cost: '1.150–1.950 €', ifIgnored: 'Zündaussetzer & Verkokung', damageCost: '3.400 €+' }
                ]
              },
              ru: {
                headline: 'Тяговитый 2.0L TwinPower Turbo — проверьте цепь ГРМ и натяжители',
                strengths: ['Широкая полка момента даёт лёгкий разгон при умеренном расходе 4 цилиндров.', 'Более лёгкий передок улучшает управляемость по сравнению с R6.'],
                watchouts: ['На машинах до 2015 года цепь ГРМ и цепь маслонасоса склонны к раннему износу.', 'Прокладка стакана фильтра и пластиковые патрубки охлаждения стареют от жары.'],
                beforeYouBuy: ['Запустите холодный мотор и послушайте у крышки, нет ли тонкого воя цепи при прогазовке.', 'Запросите чеки на обновлённую цепь (2011–2014) или масло раз в 10–12 тыс. км.', 'Осмотрите стакан масляного фильтра на наличие течи в сторону ремня.'],
                highMileage: [
                  { tier: 'yellow', km: '0–55 тыс. км / 1–3 г.', action: 'Масло каждые 10–12 тыс. км', cost: '€200–290', ifIgnored: 'Износ башмаков цепи', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '55–100 тыс. км / 3–6 лет', action: 'Свечи, катушки и масло ZF 8HP', cost: '€680–1 020', ifIgnored: 'Пропуски и толчки АКПП', damageCost: '€1 900+' },
                  { tier: 'red', km: '100–145 тыс. км / 6–9 лет', action: 'Комплект цепей ГРМ и маслонасоса (до 2015)', cost: '€1 550–2 350', ifIgnored: 'Обрыв цепи / масл. голодание', damageCost: '€5 000–7 000' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–11 лет', action: 'Крышка ГБЦ, OFHG и термостат', cost: '€580–920', ifIgnored: 'Течь масла на ремень', damageCost: '€2 200+' },
                  { tier: 'orange', km: '165–215 тыс. км / 10–13 лет', action: 'Электропомпа и трубки турбины', cost: '€680–1 080', ifIgnored: 'Перегрев / износ турбины', damageCost: '€2 600+' },
                  { tier: 'red', km: '210–255+ тыс. км / 12–15 лет', action: 'ТНВД, форсунки и чистка впуска орехом', cost: '€1 150–1 950', ifIgnored: 'Пропуски и нагар', damageCost: '€3 400+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 9.2, badges: { en: ['6.2 s 0–100 km/h', '250 km/h Vmax'], de: ['6,2 s 0–100 km/h', '250 km/h Vmax'], ru: ['6,2 s до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 8.4, badges: { en: ['350 Nm', '350 Nm Low-End Surge'], de: ['350 Nm', '350 Nm ab 1.250/min'], ru: ['350 Н·м', '350 Н·м с низов'] } },
          handlingAgility: { score: 7.8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 5.6, badges: { en: ['7.5–8.5 L/100km', '~875 km Range'], de: ['7,5–8,5 L/100km', '~875 km Reichweite'], ru: ['7,5–8,5 л/100 км', 'Запас ~875 км'] } },
          taxInsuranceNorm: { score: 6, badges: { en: ['Euro 6', '245 HP Class'], de: ['Euro 6', '245 PS-Klasse'], ru: ['Euro 6', 'Класс 245 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.9,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, coils & brake fluid', de: 'Zündkerzen, Spulen & Bremsflüssigkeit', ru: 'Свечи, катушки и тормозная жидкость' }, cost: '€340–€540' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Valve cover & oil filter housing gaskets', de: 'Ventildeckel- & OFHG-Dichtung', ru: 'Прокладки крышки и стакана фильтра' }, cost: '€560–€880' }
              ],
              critical: [
                { when: { en: '100,000–145,000 km', de: '100.000–145.000 km', ru: '100–145 тыс. км' }, action: { en: 'N20 timing & oil pump chain kit', de: 'N20 Steuer- & Ölpumpenkettensatz', ru: 'Цепи ГРМ и маслонасоса N20' }, cost: '€1,550–€2,350', risk: { en: 'Chain guide failure / oil starvation', de: 'Schienenbruch / Ölmangel', ru: 'Разрушение башмаков / масляное голодание' }, damage: '€5,000–€7,000' },
                { when: { en: '150,000–200,000 km', de: '150.000–200.000 km', ru: '150–200 тыс. км' }, action: { en: 'Electric water pump & thermostat', de: 'Elektrische Wasserpumpe & Thermostat', ru: 'Электропомпа и термостат' }, cost: '€620–€960', risk: { en: 'Sudden overheating on motorway', de: 'Überhitzung auf der Autobahn', ru: 'Внезапный перегрев на трассе' }, damage: '€2,600–€4,000' }
              ]
            }
          },
          depreciationResale: { score: 8.3, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '530i-n53-272',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€15,600',
            specOverrides: { sprint0100: '6.5 s', topSpeed: '250 km/h', realWorldFuel: '8.3–9.3 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Durable GS6 6-MT', 'ZF 8HP Recommended'], de: ['Robuste GS6 6-Gang', 'ZF 8HP empfohlen'], ru: ['Крепкая 6-МКПП', 'Лучше с ZF 8HP'] } },
              accelerationOvertaking: { score: 9.1, badges: { en: ['6.5 s 0–100 km/h', '250 km/h Vmax'], de: ['6,5 s 0–100 km/h', '250 km/h Vmax'], ru: ['6,5 s до 100', '250 км/ч'] } },
              efficiencyFuel: { score: 4.8, badges: { en: ['8.3–9.3 L/100km', '~775 km Range'], de: ['8,3–9,3 L/100km', '~775 km Reichweite'], ru: ['8,3–9,3 л/100 км', 'Запас ~775 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i6-na',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 272,
        drivetrain: 'RWD',
        engineBadge: '530i (3.0L N53) • 272 HP',
        engineSubLabel: { en: 'N53B30 Naturally Aspirated I6 (09/2011–06/2013) • ZF 8-AT / 6-MT • 310 Nm', de: 'N53B30 Sauger R6 (09/2011–06/2013) • ZF 8-AT / 6-Gang • 310 Nm', ru: 'N53B30 Атмосферный R6 (09/2011–06/2013) • ZF 8-АКПП / 6-МКПП' },
        originalMsrp: { en: '€48,600 New', de: '48.600 € Neu', ru: '€48 600 новый' },
        estUsedPrice: '€16,400',
        perkLabel: { en: 'Final NA 5 Series • Collector Appeal', de: 'Letzter Saug-5er • Sammler-Potenzial', ru: 'Последний атмо-5er • Ценность' },
        remarkablePositives: {
          en: ['Final naturally aspirated 5 Series inline-6 ever built', 'Crisp 6.5s sprint with pure high-rev throttle response', 'Classic ZF 8HP pairs beautifully with 272 HP', 'Plush, whisper-quiet executive cabin with 520 L boot', 'Strong collector interest supports future resale value'],
          de: ['Letzter jemals gebauter 5er-Saug-Sechszylinder', 'Scharfe 6,5 s mit purer Saugmotor-Direktheit', 'ZF 8HP harmoniert hervorragend mit 272 PS', 'Sehr leise Oberklasse-Kabine mit 520 L Kofferraum', 'Hohe Nachfrage sichert starken Werterhalt'],
          ru: ['Последний атмосферный R6 в истории 5-й серии', '6,5 с до 100 км/ч с чистым откликом на газ', 'Автомат ZF 8HP отлично раскрывает 272 л.с.', 'Тихий бизнес-салон и багажник 520 л', 'Интерес коллекционеров держит цену']
        },
        notableNegatives: {
          en: ['Six piezo injectors and HPFP cost €2,400–€3,600', 'NOx sensor and catalyst faults require regular fixes', 'Electric water pump fails unexpectedly near 120–150k', 'Rare EU supply makes clean examples hard to find', 'High 3.0L road tax and premium insurance tier'],
          de: ['Sechs Piezo-Injektoren + HDP kosten 2.400–3.600 €', 'NOx-Sensor-Defekte sind typische Schwachstelle', 'Elektrische Wasserpumpe fällt um 120–150 Tkm aus', 'Sehr seltenes Angebot an gepflegten Exemplaren', 'Hohe 3,0L-Steuer und gehobene Versicherung'],
          ru: ['6 пьезофорсунок + ТНВД стоят €2 400–3 600', 'Регулярные сбои NOx-сенсора и катализатора', 'Электропомпа выходит из строя к 120–150 тыс.', 'Редкий на рынке, трудно найти живой', 'Высокий налог за 3.0L и страховка']
        },
        specOverrides: {
          engineName: { en: '530i (3.0L N53)', de: '530i (3.0L N53)', ru: '530i (3.0L N53)' },
          forcedInduction: '@na',
          injection: '@direct',
          towingBraked: '2,000 kg',
          sprint0100: '6.5 s',
          topSpeed: '250 km/h',
          peakTorque: '310 Nm @ 2,600 rpm',
          passingPunch: { en: 'Sharp · Final NA 3.0L I6', de: 'Bissig · Letzter Saug-R6', ru: 'Резвая · Финальный атмо-R6' },
          realWorldFuel: '8.5–9.5 L/100km',
          tankRange: '70 L (~775 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 5.5,
            badges: { en: ['6× Piezo Risk', 'Last NA 5 Series'], de: ['6× Piezo-Risiko', 'Letzter Saug-5er'], ru: ['Риск 6 форсунок', 'Последний атмо-5er'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Lean-Burn DI (N53B30O0)', de: '3.0L R6 Schichtlade-DI (N53B30O0)', ru: '3.0L R6 прямой впрыск (N53B30O0)' } },
                  { k: 'displacement', v: '2,996 cc' },
                  { k: 'output', v: { en: '200 kW (272 HP)', de: '200 kW (272 PS)', ru: '200 кВт (272 л.с.)' } }
                ],
                note: { en: 'The final naturally aspirated 5 Series straight-six — rare, charismatic, check Index-11 injectors.', de: 'Der letzte Saug-R6 im 5er — selten, charakterstark, Index-11-Injektoren prüfen.', ru: 'Последний атмосферный R6 в 5-й серии — редкий и харизматичный.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Silky Naturally Aspirated 3.0L I6 — Verify Index-11 Injectors & NOx Sensor',
                strengths: ['Smooth, linear straight-six response with zero turbo lag and refined motorway acoustics.', 'Impressive cruising economy for a full-size naturally aspirated 6-cylinder executive sedan.'],
                watchouts: ['Six lean-burn piezo injectors, HPFP, and NOx sensor are expensive when overdue.', 'Electric water pump can fail abruptly around 120–150k km.'],
                beforeYouBuy: ['Cold-start after overnight sit and confirm rock-steady idle with zero misfire shimmer.', 'Check invoices for Index-11 piezo injectors, HPFP, and NOx sensor replacement.', 'Inspect the oil filter housing gasket above the serpentine belt for weeping.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12,000 km oil changes & 98 RON fuel', cost: '€210–€290', ifIgnored: 'Injector deposits & rough idle', damageCost: '€1,500+' },
                  { tier: 'orange', km: '60,000–110,000 km / 4–7 yrs', action: 'Spark plugs, coils & NOx sensor', cost: '€560–€920', ifIgnored: 'Misfires damage catalyst', damageCost: '€2,100+' },
                  { tier: 'red', km: '100,000–150,000 km / 6–10 yrs', action: '6× Piezo injectors (Index-11) & HPFP', cost: '€2,400–€3,600', ifIgnored: 'Fuel washes cylinder walls', damageCost: '€4,500+' },
                  { tier: 'red', km: '120,000–155,000 km / 7–11 yrs', action: 'Electric water pump & thermostat', cost: '€600–€920', ifIgnored: 'Sudden overheating', damageCost: '€2,600+' },
                  { tier: 'orange', km: '150,000–200,000 km / 10–14 yrs', action: 'Valve cover & oil filter housing gaskets', cost: '€520–€820', ifIgnored: 'Oil damages drive belt', damageCost: '€1,600+' },
                  { tier: 'orange', km: '200,000–250,000+ km / 12–16 yrs', action: 'NOx catalyst & ZF 8HP fluid service', cost: '€1,450–€2,300', ifIgnored: 'Emissions failure / harsh shifts', damageCost: '€2,800+' }
                ]
              },
              de: {
                headline: 'Seidiger 3.0L-Saug-R6 — Index-11-Injektoren & NOx-Sensor prüfen',
                strengths: ['Lineares, vibrationsfreies Sechszylinder-Ansprechen ganz ohne Turboloch.', 'Überraschend sparsam bei gleichmäßiger Autobahnfahrt für eine Oberklasse-Limousine.'],
                watchouts: ['Sechs Schichtlade-Piezo-Injektoren, HDP und NOx-Sensor sind im Verschleißfall teuer.', 'Elektrische Wasserpumpe fällt um 120–150 Tkm oft ohne Vorwarnung aus.'],
                beforeYouBuy: ['Absolut kalten Motor starten — er muss sofort ruhig und ohne Ruckeln laufen.', 'Rechnungen für Index-11-Injektoren, HDP und NOx-Sensor kontrollieren.', 'Ölfiltergehäuse über dem Keilrippenriemen auf Ölverlust prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12 Tkm & Super Plus', cost: '210–290 €', ifIgnored: 'Injektor-Verkokung', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '60.000–110.000 km / 4–7 J.', action: 'Kerzen, Spulen & NOx-Sensor', cost: '560–920 €', ifIgnored: 'Aussetzer schädigen Kat', damageCost: '2.100 €+' },
                  { tier: 'red', km: '100.000–150.000 km / 6–10 J.', action: '6× Piezo-Injektoren (Index 11) & HDP', cost: '2.400–3.600 €', ifIgnored: 'Ölverdünnung & Motorschaden', damageCost: '4.500 €+' },
                  { tier: 'red', km: '120.000–155.000 km / 7–11 J.', action: 'Elektrische Wasserpumpe & Thermostat', cost: '600–920 €', ifIgnored: 'Plötzliche Überhitzung', damageCost: '2.600 €+' },
                  { tier: 'orange', km: '150.000–200.000 km / 10–14 J.', action: 'Ventildeckel- & Ölfiltergehäusedichtung', cost: '520–820 €', ifIgnored: 'Öl zerstört Riemen', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '200.000–250.000+ km / 12–16 J.', action: 'NOx-Kat & ZF-8HP-Ölwechsel', cost: '1.450–2.300 €', ifIgnored: 'AU nicht bestanden / Schaltstöße', damageCost: '2.800 €+' }
                ]
              },
              ru: {
                headline: 'Бархатный атмосферный 3.0L R6 — проверьте форсунки Index 11 и NOx',
                strengths: ['Линейный и тихий отклик рядной шестёрки без малейшей турбоямы.', 'Умеренный расход на трассе для крупного бизнес-седана.'],
                watchouts: ['Шесть пьезофорсунок, ТНВД и NOx-датчик дороги при замене.', 'Электропомпа способна отказать внезапно к 120–150 тыс. км.'],
                beforeYouBuy: ['Запустите полностью холодный мотор и оцените ровность холостого хода.', 'Проверьте чеки на форсунки Index 11, ТНВД и NOx-сенсор.', 'Осмотрите стакан масляного фильтра над ремнём на подтёки.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло каждые 12 тыс. км и АИ-98', cost: '€210–290', ifIgnored: 'Нагар на форсунках', damageCost: '€1 500+' },
                  { tier: 'orange', km: '60–110 тыс. км / 4–7 лет', action: 'Свечи, катушки и NOx-сенсор', cost: '€560–920', ifIgnored: 'Вредит катализатору', damageCost: '€2 100+' },
                  { tier: 'red', km: '100–150 тыс. км / 6–10 лет', action: '6 пьезофорсунок Index 11 и ТНВД', cost: '€2 400–3 600', ifIgnored: 'Бензин в масле и задиры', damageCost: '€4 500+' },
                  { tier: 'red', km: '120–155 тыс. км / 7–11 лет', action: 'Электропомпа и термостат', cost: '€600–920', ifIgnored: 'Внезапный перегрев', damageCost: '€2 600+' },
                  { tier: 'orange', km: '150–200 тыс. км / 10–14 лет', action: 'Прокладки крышки и стакана фильтра', cost: '€520–820', ifIgnored: 'Масло портит ремень', damageCost: '€1 600+' },
                  { tier: 'orange', km: '200–250+ тыс. км / 12–16 лет', action: 'NOx-катализатор и масло ZF 8HP', cost: '€1 450–2 300', ifIgnored: 'Ошибки экологии / толчки', damageCost: '€2 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 6.9, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.9, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 8.9, badges: { en: ['6.5 s 0–100 km/h', '250 km/h Vmax'], de: ['6,5 s 0–100 km/h', '250 km/h Vmax'], ru: ['6,5 s до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 7.4, badges: { en: ['310 Nm', 'Final NA 3.0L I6'], de: ['310 Nm', 'Letzter Saug-R6'], ru: ['310 Н·м', 'Финальный атмо-R6'] } },
          handlingAgility: { score: 7.8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 4.6, badges: { en: ['8.5–9.5 L/100km', '~775 km Range'], de: ['8,5–9,5 L/100km', '~775 km Reichweite'], ru: ['8,5–9,5 л/100 км', 'Запас ~775 км'] } },
          taxInsuranceNorm: { score: 4.8, badges: { en: ['Euro 5', '272 HP Class'], de: ['Euro 5', '272 PS-Klasse'], ru: ['Euro 5', 'Класс 272 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.1,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, coils & NOx check', de: 'Zündkerzen, Spulen & NOx-Check', ru: 'Свечи, катушки и проверка NOx' }, cost: '€380–€620' },
                { when: { en: '110,000 km / 6 yrs', de: '110.000 km / 6 Jahre', ru: '110 тыс. км / 6 лет' }, action: { en: 'Valve cover & OFHG gaskets', de: 'Ventildeckel- & OFHG-Dichtung', ru: 'Прокладки крышки и стакана фильтра' }, cost: '€520–€820' }
              ],
              critical: [
                { when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' }, action: { en: '6× Piezo injectors (Index-11) & HPFP', de: '6× Piezo-Injektoren (Index 11) & HDP', ru: '6 пьезофорсунок Index 11 и ТНВД' }, cost: '€2,400–€3,600', risk: { en: 'Fuel wash / catalytic failure', de: 'Ölverdünnung / Kat-Schaden', ru: 'Задиры / смерть катализатора' }, damage: '€4,500–€6,200' },
                { when: { en: '120,000–155,000 km', de: '120.000–155.000 km', ru: '120–155 тыс. км' }, action: { en: 'Electric water pump & thermostat', de: 'Elektrische Wasserpumpe & Thermostat', ru: 'Электропомпа и термостат' }, cost: '€600–€920', risk: { en: 'Sudden overheating', de: 'Überhitzung', ru: 'Перегрев ГБЦ' }, damage: '€2,600–€3,800' }
              ]
            }
          },
          depreciationResale: { score: 8.3, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '535i-n55-306',
        engineRef: 'bmw-3.0-n55-306',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€17,900',
            specOverrides: { sprint0100: '5.8 s', topSpeed: '250 km/h', realWorldFuel: '8.6–9.7 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Durable GS6 6-MT', 'ZF 8HP Recommended'], de: ['Robuste GS6 6-Gang', 'ZF 8HP empfohlen'], ru: ['Крепкая 6-МКПП', 'Лучше с ZF 8HP'] } },
              accelerationOvertaking: { score: 9.6, badges: { en: ['5.8 s 0–100 km/h', '250 km/h Vmax'], de: ['5,8 s 0–100 km/h', '250 km/h Vmax'], ru: ['5,8 s до 100', '250 км/ч'] } },
              efficiencyFuel: { score: 4.4, badges: { en: ['8.6–9.7 L/100km', '~745 km Range'], de: ['8,6–9,7 L/100km', '~745 km Reichweite'], ru: ['8,6–9,7 л/100 км', 'Запас ~745 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i6-turbo',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 306,
        drivetrain: 'RWD',
        engineBadge: '535i (3.0T N55) • 306 HP',
        engineSubLabel: { en: 'N55B30 Twin-Scroll I6 (03/2010–02/2017) • ZF 8-AT / 6-MT • 400 Nm', de: 'N55B30 Twin-Scroll R6 (03/2010–02/2017) • ZF 8-AT / 6-Gang • 400 Nm', ru: 'N55B30 Twin-Scroll R6 (03/2010–02/2017) • ZF 8-АКПП / 6-МКПП' },
        originalMsrp: { en: '€52,100 New', de: '52.100 € Neu', ru: '€52 100 новый' },
        estUsedPrice: '€18,500',
        perkLabel: { en: '5.7s Sweet-Spot I6 • Solenoid Inj.', de: '5,7 s Top-R6 • Magnet-Injektoren', ru: 'Топ-R6 5,7 с • Надёжнее N54' },
        remarkablePositives: {
          en: ['Effortless 5.7s sprint with 400 Nm from 1,200 rpm', 'Reliable solenoid injectors beat N53/N54 piezos', 'ZF 8HP automatic elevates comfort and responsiveness', 'Quiet flagship cabin with generous rear legroom', 'High enthusiast demand keeps clean F10 535i valuable'],
          de: ['Souveräne 5,7 s und 400 Nm ab 1.200/min', 'Robuste Magnet-Injektoren schlagen alte Piezos', 'ZF 8HP vereint Komfort mit blitzschnellen Wechseln', 'Sehr ruhiges Cockpit mit großzügigem Fondplatz', 'Starke Nachfrage stützt den Wiederverkaufswert'],
          ru: ['Лёгкие 5,7 с и 400 Н·м уже с 1 200 об/мин', 'Соленоидные форсунки надёжнее пьезо N53/N54', 'ZF 8HP сочетает комфорт и скорость реакций', 'Тихий салон и отличный запас места сзади', 'Высокий спрос хорошо держит цену']
        },
        notableNegatives: {
          en: ['Plastic charge pipe splits even at stock boost levels', 'OFHG oil leak risks serpentine belt ingestion', 'Electric water pump fails abruptly near 120–145k km', 'High 3.0L tax, insurance, and ~9.4 L/100km thirst', 'Clean low-mileage LCI examples command steep prices'],
          de: ['Plastik-Chargepipe reißt selbst bei Seriendruck', 'OFHG-Leck gefährdet den Keilrippenriemen', 'Elektrische Wasserpumpe stirbt um 120–145 Tkm', 'Hohe Kosten für Steuer, Versicherung & Verbrauch', 'Saubere LCI-535i sind am Markt sehr teuer'],
          ru: ['Пластиковый чарджпайп лопается даже в стоке', 'Течь стакана фильтра опасна для ремня', 'Электропомпа способна отказать к 120–145 тыс.', 'Высокие налог, страховка и расход ~9,4 л', 'Живые рестайлинговые 535i стоят дорого']
        },
        specOverrides: {
          engineName: { en: '535i (3.0T N55)', de: '535i (3.0T N55)', ru: '535i (3.0T N55)' },
          towingBraked: '2,000 kg',
          sprint0100: '5.7 s',
          topSpeed: '250 km/h',
          realWorldFuel: '8.8–9.9 L/100km',
          tankRange: '70 L (~745 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.9, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 9.5, badges: { en: ['5.7 s 0–100 km/h', '250 km/h Vmax'], de: ['5,7 s 0–100 km/h', '250 km/h Vmax'], ru: ['5,7 s до 100', '250 км/ч'] } },
          handlingAgility: { score: 8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 4.2, badges: { en: ['8.8–9.9 L/100km', '~745 km Range'], de: ['8,8–9,9 L/100km', '~745 km Reichweite'], ru: ['8,8–9,9 л/100 км', 'Запас ~745 км'] } },
          taxInsuranceNorm: { score: 4.4, badges: { en: ['Euro 6', '306 HP Class'], de: ['Euro 6', '306 PS-Klasse'], ru: ['Euro 6', 'Класс 306 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.7,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Spark plugs & ignition coils', de: 'Zündkerzen & Zündspulen', ru: 'Свечи и катушки зажигания' }, cost: '€380–€590' },
                { when: { en: 'Preventive Upgrade', de: 'Vorsorgliches Upgrade', ru: 'Превентивный апгрейд' }, action: { en: 'Aluminum charge pipe & OFHG gasket', de: 'Alu-Chargepipe & OFHG-Dichtung', ru: 'Алюминиевый чарджпайп и OFHG' }, cost: '€480–€820' }
              ],
              critical: [
                { when: { en: '100,000–145,000 km', de: '100.000–145.000 km', ru: '100–145 тыс. км' }, action: { en: 'Electric water pump & thermostat', de: 'Elektrische Wasserpumpe & Thermostat', ru: 'Электропомпа и термостат' }, cost: '€640–€960', risk: { en: 'Sudden overheating on motorway', de: 'Überhitzung auf Autobahn', ru: 'Перегрев на трассе' }, damage: '€2,600–€4,000' },
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'OFHG gasket before belt slips', de: 'OFHG-Dichtung vor Riemenschaden', ru: 'Прокладка OFHG до обрыва ремня' }, cost: '€340–€560', risk: { en: 'Belt sucked through front seal', de: 'Riemen in Kurbelwellendichtring gezogen', ru: 'Ремень затянет в мотор' }, damage: '€4,500–€6,500' }
              ]
            }
          },
          depreciationResale: { score: 8.3, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '550i-n63-407',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true }
        ],
        buyerFitGroup: 'petrol-v8',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 407,
        drivetrain: 'RWD',
        engineBadge: '550i (4.4L V8 N63) • 407 HP',
        engineSubLabel: { en: 'N63B44 Hot-V Twin-Turbo V8 (03/2010–06/2013) • ZF 8-AT • 600 Nm', de: 'N63B44 Hot-V Biturbo-V8 (03/2010–06/2013) • ZF 8-AT • 600 Nm', ru: 'N63B44 Hot-V Biturbo V8 (03/2010–06/2013) • ZF 8-АКПП' },
        originalMsrp: { en: '€71,900 New', de: '71.900 € Neu', ru: '€71 900 новый' },
        estUsedPrice: '€18,900',
        perkLabel: { en: '407 HP V8 • 5.0s • Reserve Needed', de: '407 PS V8 • 5,0 s • Rücklage nötig', ru: '407 л.с. V8 • 5,0 с • Нужен резерв' },
        remarkablePositives: {
          en: ['Effortless 5.0s sprint with velvet 600 Nm V8 surge', 'Ultra-quiet flagship cruiser even above 220 km/h', 'Generously equipped standard executive specification', 'Smooth ZF 8HP70 handles colossal torque effortlessly', 'Huge bargain performance-per-euro on purchase price'],
          de: ['Mühelose 5,0 s mit samtiger 600-Nm-V8-Welle', 'Flüsterleiser Autobahn-Gleiter auch über 220 km/h', 'Ab Werk bereits sehr reichhaltig ausgestattet', 'Starke ZF 8HP70 verarbeitet das Drehmoment souverän', 'Extrem viel Leistung pro Euro beim Kaufpreis'],
          ru: ['Лёгкие 5,0 с и бархатная тяга 600 Н·м V8', 'Невероятная тишина даже выше 220 км/ч', 'Богатая заводская комплектация', 'Крепкая ZF 8HP70 легко держит 600 Н·м', 'Максимум динамики за свои деньги при покупке']
        },
        notableNegatives: {
          en: ['High risk of €3k–€6k+ valve seal & injector repairs', 'Extreme hot-V underhood heat bakes hoses & seals', '11.4–13.4 L/100km thirst gives short 565 km range', 'Steep annual V8 tax, insurance, and brake costs', 'Harder resale unless every invoice is documented'],
          de: ['Hohes Risiko für 3.000–6.000 €+ Reparaturen', 'Hohe Hitze im V zerstört Schläuche & Dichtungen', '11,4–13,4 L/100km sorgen für knappe Reichweite', 'Sehr teure Steuer, Versicherung und Bremsen', 'Schwerer Wiederverkauf ohne lückenlose Belege'],
          ru: ['Высокий риск ремонтов на €3 000–6 000+', 'Жара в развале сушит патрубки и сальники', 'Расход 11,4–13,4 л ограничивает запас хода', 'Очень дорогие налог, страховка и тормоза', 'Сложная перепродажа без полной истории']
        },
        specOverrides: {
          engineName: { en: '550i (4.4L V8 N63)', de: '550i (4.4L V8 N63)', ru: '550i (4.4L V8 N63)' },
          forcedInduction: '@twinTurbo',
          injection: '@direct',
          towingBraked: '2,000 kg',
          sprint0100: '5.0 s',
          topSpeed: '250 km/h',
          peakTorque: '600 Nm @ 1,750 rpm',
          passingPunch: { en: 'Violent · 600 Nm V8 Wave', de: 'Brachial · 600 Nm V8-Welle', ru: 'Ураганная · 600 Н·м V8' },
          realWorldFuel: '11.4–13.4 L/100km',
          tankRange: '70 L (~565 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 3.4,
            badges: { en: ['Hot-V Heat Risk', 'Valve Seal Watch'], de: ['Hot-V-Hitzerisiko', 'Ölverbrauch prüfen'], ru: ['Риск перегрева V8', 'Маслосъёмные колпачки'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '4.4L V8 Hot-V Twin-Turbo (N63B44O0)', de: '4.4L V8 Hot-V Biturbo (N63B44O0)', ru: '4.4L V8 Hot-V битурбо (N63B44O0)' } },
                  { k: 'displacement', v: '4,395 cc' },
                  { k: 'output', v: { en: '300 kW (407 HP)', de: '300 kW (407 PS)', ru: '300 кВт (407 л.с.)' } }
                ],
                note: { en: 'Stupendous 600 Nm performance, but early N63 is notorious for expensive valve-stem, injector, and chain repairs.', de: 'Überragende 600 Nm, aber der frühe N63 ist für teure Schaftdichtungs-, Injektor- und Kettenschäden bekannt.', ru: 'Феноменальные 600 Н·м, но ранний N63 славится очень дорогим ремонтом.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Effortless Hot-V Twin-Turbo V8 — Budget Heavily for Heat-Soak Repairs',
                strengths: ['Huge effortless V8 torque delivers silent Autobahn supremacy at any speed.', 'Classic luxury flagship feel paired smoothly with the ZF 8HP70 transmission.'],
                watchouts: ['Hot-V turbo layout bakes valve stem seals, oil return lines, coolant hoses, and injectors.', 'Early 407 HP N63 demands careful oil consumption checks and documented BMW campaign updates.'],
                beforeYouBuy: ['Inspect exhaust after idling 5 minutes and revving — blue smoke signals worn valve stem seals.', 'Confirm invoices for injectors, timing chains, turbo coolant lines, and oil-consumption checks.', 'Budget a dedicated €4,000–€6,000 workshop reserve before buying any high-mileage V8.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Frequent 7.5–10k km oil changes & AGM battery', cost: '€320–€520', ifIgnored: 'Baked oil & chain stretch', damageCost: '€3,500+' },
                  { tier: 'orange', km: '45,000–85,000 km / 3–6 yrs', action: 'Spark plugs, coils & turbo coolant lines', cost: '€1,100–€1,850', ifIgnored: 'Coolant leak in hot-V valley', damageCost: '€3,800+' },
                  { tier: 'red', km: '80,000–125,000 km / 5–9 yrs', action: 'Valve stem seals & PCV breather hoses', cost: '€2,800–€4,600', ifIgnored: 'Heavy oil burning & cat failure', damageCost: '€6,000+' },
                  { tier: 'red', km: '105,000–155,000 km / 7–11 yrs', action: '8× Injectors, HPFPs & timing chains', cost: '€3,800–€6,200', ifIgnored: 'Hydrolock or skipped timing', damageCost: '€9,500+' },
                  { tier: 'orange', km: '140,000–190,000 km / 9–13 yrs', action: 'Turbo oil return lines & ZF 8HP70 pan', cost: '€1,650–€2,650', ifIgnored: 'Oil leaks & rough shifts', damageCost: '€4,200+' },
                  { tier: 'red', km: '185,000–240,000+ km / 12–15 yrs', action: 'Engine mounts, alternators & bore scope check', cost: '€2,400–€4,500', ifIgnored: 'Cylinder scoring / total rebuild', damageCost: '€12,000+' }
                ]
              },
              de: {
                headline: 'Müheloser Hot-V-Biturbo-V8 — Große Rücklage für Hitzeschäden einplanen',
                strengths: ['Enormes V8-Drehmoment sorgt für lautlose Autobahn-Souveränität bei jedem Tempo.', 'Echtes Oberklasse-Gefühl in perfekter Harmonie mit der ZF-8HP70-Automatik.'],
                watchouts: ['Innenliegende Turbolader (Hot-V) belasten Ventilschaftdichtungen, Schläuche und Injektoren extrem.', 'Ölverbrauch und erledigte BMW-Rückrufe/Maßnahmen müssen lückenlos belegt sein.'],
                beforeYouBuy: ['5 Minuten im Leerlauf laufen lassen, dann kurz Gas geben — blauer Rauch zeigt Ventilschaftdichtungen.', 'Rechnungen für Injektoren, Steuerketten, Turbokühlleitungen und Ölverbrauch prüfen.', 'Vor dem Kauf zwingend 4.000–6.000 € Werkstatt-Rücklage einplanen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Öl alle 7,5–10 Tkm & AGM-Batterie', cost: '320–520 €', ifIgnored: 'Ölalterung & Kettenlängung', damageCost: '3.500 €+' },
                  { tier: 'orange', km: '45.000–85.000 km / 3–6 J.', action: 'Kerzen, Spulen & Turbokühlleitungen', cost: '1.100–1.850 €', ifIgnored: 'Kühlverlust im heißen V', damageCost: '3.800 €+' },
                  { tier: 'red', km: '80.000–125.000 km / 5–9 J.', action: 'Ventilschaftdichtungen & KGE-Schläuche', cost: '2.800–4.600 €', ifIgnored: 'Hoher Ölverbrauch & Kat-Tod', damageCost: '6.000 €+' },
                  { tier: 'red', km: '105.000–155.000 km / 7–11 J.', action: '8× Injektoren, HDPs & Steuerketten', cost: '3.800–6.200 €', ifIgnored: 'Wasserschlag / Kettensprung', damageCost: '9.500 €+' },
                  { tier: 'orange', km: '140.000–190.000 km / 9–13 J.', action: 'Turborücklaufleitungen & ZF-8HP70-Service', cost: '1.650–2.650 €', ifIgnored: 'Ölverlust & Schaltstöße', damageCost: '4.200 €+' },
                  { tier: 'red', km: '185.000–240.000+ km / 12–15 J.', action: 'Motorlager, Generator & Endoskopie', cost: '2.400–4.500 €', ifIgnored: 'Zylinderriefen / Totalschaden', damageCost: '12.000 €+' }
                ]
              },
              ru: {
                headline: 'Могучий Biturbo V8 с турбинами в развале — заложите крупный резерв',
                strengths: ['Огромный момент V8 дарит абсолютную лёгкость на любых автобанных скоростях.', 'Настоящий флагманский комфорт в паре с автоматом ZF 8HP70.'],
                watchouts: ['Жара в развале блока ускоренно разрушает маслосъёмные колпачки, патрубки и форсунки.', 'Крайне важна история замен и проверка реального расхода масла.'],
                beforeYouBuy: ['После 5 минут холостого хода дайте газ — сизый дым выдаст изношенные колпачки.', 'Требуйте чеки на форсунки, цепи, охлаждение турбин и сервисные кампании BMW.', 'Держите резерв €4 000–6 000 на обслуживание любого возрастного V8.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло каждые 7,5–10 тыс. км и АКБ AGM', cost: '€320–520', ifIgnored: 'Угар масла и износ цепей', damageCost: '€3 500+' },
                  { tier: 'orange', km: '45–85 тыс. км / 3–6 лет', action: 'Свечи, катушки и патрубки турбин', cost: '€1 100–1 850', ifIgnored: 'Течь ОЖ в развале V8', damageCost: '€3 800+' },
                  { tier: 'red', km: '80–125 тыс. км / 5–9 лет', action: 'Маслосъёмные колпачки и трубки КВКГ', cost: '€2 800–4 600', ifIgnored: 'Сильный жор масла / катализаторы', damageCost: '€6 000+' },
                  { tier: 'red', km: '105–155 тыс. км / 7–11 лет', action: '8 форсунок, ТНВД и цепи ГРМ', cost: '€3 800–6 200', ifIgnored: 'Гидроудар или перескок цепи', damageCost: '€9 500+' },
                  { tier: 'orange', km: '140–190 тыс. км / 9–13 лет', action: 'Маслосливы турбин и ТО ZF 8HP70', cost: '€1 650–2 650', ifIgnored: 'Течи масла и толчки АКПП', damageCost: '€4 200+' },
                  { tier: 'red', km: '185–240+ тыс. км / 12–15 лет', action: 'Опоры, генератор и эндоскопия цилиндров', cost: '€2 400–4 500', ifIgnored: 'Задиры / капремонт V8', damageCost: '€12 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.7, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 6.5, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 9, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['5.0 s 0–100 km/h', '250 km/h Vmax'], de: ['5,0 s 0–100 km/h', '250 km/h Vmax'], ru: ['5,0 s до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['600 Nm', '600 Nm V8 Wave'], de: ['600 Nm', '600 Nm V8-Welle'], ru: ['600 Н·м', '600 Н·м V8'] } },
          handlingAgility: { score: 8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 2.5, badges: { en: ['11.4–13.4 L/100km', '~565 km Range'], de: ['11,4–13,4 L/100km', '~565 km Reichweite'], ru: ['11,4–13,4 л/100 км', 'Запас ~565 км'] } },
          taxInsuranceNorm: { score: 2.8, badges: { en: ['Euro 5', '407 HP Class'], de: ['Euro 5', '407 PS-Klasse'], ru: ['Euro 5', 'Класс 407 л.с.'] } },
          maintenanceRepairCosts: {
            score: 4.0,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '45,000–60,000 km', de: '45.000–60.000 km', ru: '45–60 тыс. км' }, action: { en: '8× Spark plugs, coils & AGM battery', de: '8× Zündkerzen, Spulen & AGM-Batterie', ru: '8 свечей, катушек и АКБ AGM' }, cost: '€820–€1,250' },
                { when: { en: '70,000–100,000 km', de: '70.000–100.000 km', ru: '70–100 тыс. км' }, action: { en: 'Turbo coolant lines & PCV breather hoses', de: 'Turbokühlleitungen & KGE-Schläuche', ru: 'Патрубки охлаждения турбин и КВКГ' }, cost: '€980–€1,650' }
              ],
              critical: [
                { when: { en: '80,000–125,000 km', de: '80.000–125.000 km', ru: '80–125 тыс. км' }, action: { en: 'Valve stem seals overhaul', de: 'Ventilschaftdichtungen erneuern', ru: 'Замена маслосъёмных колпачков' }, cost: '€2,800–€4,600', risk: { en: 'Heavy oil burning & cat destruction', de: 'Hoher Ölverbrauch & Kat-Schaden', ru: 'Жор масла и гибель катализаторов' }, damage: '€6,000–€9,000' },
                { when: { en: '105,000–155,000 km', de: '105.000–155.000 km', ru: '105–155 тыс. км' }, action: { en: '8× Injectors, HPFPs & timing chains', de: '8× Injektoren, HDPs & Steuerketten', ru: '8 форсунок, ТНВД и цепи ГРМ' }, cost: '€3,800–€6,200', risk: { en: 'Hydrolock or skipped timing', de: 'Wasserschlag / Kettensprung', ru: 'Гидроудар или перескок цепи' }, damage: '€9,500–€14,000' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '550i-n63tu-450',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true }
        ],
        buyerFitGroup: 'petrol-v8',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 450,
        drivetrain: 'RWD',
        engineBadge: '550i (4.4L V8 N63TU) • 450 HP',
        engineSubLabel: { en: 'N63B44TU Hot-V Twin-Turbo V8 (07/2013–02/2017) • ZF 8-AT • 650 Nm', de: 'N63B44TU Hot-V Biturbo-V8 (07/2013–02/2017) • ZF 8-AT • 650 Nm', ru: 'N63B44TU Hot-V Biturbo V8 (07/2013–02/2017) • ZF 8-АКПП' },
        originalMsrp: { en: '€76,200 New', de: '76.200 € Neu', ru: '€76 200 новый' },
        estUsedPrice: '€24,900',
        perkLabel: { en: '450 HP LCI V8 • 4.6s Rocket', de: '450 PS LCI-V8 • 4,6 s Express', ru: '450 л.с. рест V8 • 4,6 с' },
        remarkablePositives: {
          en: ['Blistering 4.6s 0–100 km/h rivals older M5 legends', 'Improved N63TU fixes several early 407 HP flaws', 'Euro 6 status plus sharper LCI LED & NBT cockpit', 'Silent, velvet highway cruise with 650 Nm reserve', 'Robust ZF 8HP70 transmission shifts seamlessly'],
          de: ['Rasante 4,6 s auf 100 km/h auf altem M5-Niveau', 'Überarbeiteter N63TU löst einige frühe Schwächen', 'Euro 6 sowie modernes LCI-LED- & NBT-Cockpit', 'Lautloses Reisetempo mit gigantischen 650 Nm', 'ZF 8HP70 schaltet auch unter Volllast souverän'],
          ru: ['Ураганные 4,6 с до 100 км/ч на уровне старых M5', 'N63TU исправил часть проблем раннего V8', 'Euro 6, рестайлинговые LED-фары и NBT', 'Тихий ход по трассе с огромным запасом 650 Н·м', 'ZF 8HP70 держит нагрузку без нареканий']
        },
        notableNegatives: {
          en: ['Hot-V turbo heat still taxes seals and hoses hard', 'Heavy 10.9–12.8 L/100km everyday petrol thirst', 'Premium V8 brake, tyre, tax, and insurance bills', 'Used specialists recommend strict €4k+ reserve', 'Large turning circle in cramped underground lots'],
          de: ['Hot-V-Hitze setzt Dichtungen und Schläuchen zu', 'Hoher Verbrauch von real 10,9–12,8 L/100km', 'Sehr hohe Kosten für Steuer, Versicherung & Bremsen', 'Profis raten weiter zu über 4.000 € Rücklage', 'Großer Wendekreis in engen Tiefgaragen'],
          ru: ['Жара в развале всё так же нагружает сальники', 'Реальный расход 10,9–12,8 л/100 км', 'Очень дорогие налог, страховка и расходники', 'Специалисты советуют резерв от €4 000', 'Большой радиус разворота на парковках']
        },
        specOverrides: {
          engineName: { en: '550i (4.4L V8 N63TU)', de: '550i (4.4L V8 N63TU)', ru: '550i (4.4L V8 N63TU)' },
          forcedInduction: '@twinTurbo',
          injection: '@direct',
          towingBraked: '2,000 kg',
          sprint0100: '4.6 s',
          topSpeed: '250 km/h',
          peakTorque: '650 Nm @ 2,000 rpm',
          passingPunch: { en: 'Savage · 650 Nm V8 Thrust', de: 'Brachial · 650 Nm V8-Schub', ru: 'Зверская · 650 Н·м V8' },
          realWorldFuel: '10.9–12.8 L/100km',
          tankRange: '70 L (~590 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 4.3,
            badges: { en: ['Improved N63TU', 'Still High Upkeep'], de: ['Verbesserter N63TU', 'Hohe Wartung'], ru: ['Улучшенный N63TU', 'Дорогое ТО'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '4.4L V8 Hot-V Twin-Turbo (N63B44TU)', de: '4.4L V8 Hot-V Biturbo (N63B44TU)', ru: '4.4L V8 Hot-V битурбо (N63B44TU)' } },
                  { k: 'displacement', v: '4,395 cc' },
                  { k: 'output', v: { en: '330 kW (450 HP)', de: '330 kW (450 PS)', ru: '330 кВт (450 л.с.)' } }
                ],
                note: { en: 'LCI Valvetronic update improves reliability and efficiency over early 407 HP N63, yet V8 upkeep remains steep.', de: 'LCI-Valvetronic verbessert Haltbarkeit und Verbrauch, die Unterhaltskosten bleiben aber Oberklasse-V8.', ru: 'Обновление Valvetronic сделало N63TU лучше раннего, но содержание по-прежнему дорогое.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Effortless Hot-V Twin-Turbo V8 — Budget Heavily for Heat-Soak Repairs',
                strengths: ['Huge effortless V8 torque delivers silent Autobahn supremacy at any speed.', 'Classic luxury flagship feel paired smoothly with the ZF 8HP70 transmission.'],
                watchouts: ['Hot-V turbo layout bakes valve stem seals, oil return lines, coolant hoses, and injectors.', 'Early 407 HP N63 demands careful oil consumption checks and documented BMW campaign updates.'],
                beforeYouBuy: ['Inspect exhaust after idling 5 minutes and revving — blue smoke signals worn valve stem seals.', 'Confirm invoices for injectors, timing chains, turbo coolant lines, and oil-consumption checks.', 'Budget a dedicated €4,000–€6,000 workshop reserve before buying any high-mileage V8.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Frequent 7.5–10k km oil changes & AGM battery', cost: '€320–€520', ifIgnored: 'Baked oil & chain stretch', damageCost: '€3,500+' },
                  { tier: 'orange', km: '45,000–85,000 km / 3–6 yrs', action: 'Spark plugs, coils & turbo coolant lines', cost: '€1,100–€1,850', ifIgnored: 'Coolant leak in hot-V valley', damageCost: '€3,800+' },
                  { tier: 'red', km: '80,000–125,000 km / 5–9 yrs', action: 'Valve stem seals & PCV breather hoses', cost: '€2,800–€4,600', ifIgnored: 'Heavy oil burning & cat failure', damageCost: '€6,000+' },
                  { tier: 'red', km: '105,000–155,000 km / 7–11 yrs', action: '8× Injectors, HPFPs & timing chains', cost: '€3,800–€6,200', ifIgnored: 'Hydrolock or skipped timing', damageCost: '€9,500+' },
                  { tier: 'orange', km: '140,000–190,000 km / 9–13 yrs', action: 'Turbo oil return lines & ZF 8HP70 pan', cost: '€1,650–€2,650', ifIgnored: 'Oil leaks & rough shifts', damageCost: '€4,200+' },
                  { tier: 'red', km: '185,000–240,000+ km / 12–15 yrs', action: 'Engine mounts, alternators & bore scope check', cost: '€2,400–€4,500', ifIgnored: 'Cylinder scoring / total rebuild', damageCost: '€12,000+' }
                ]
              },
              de: {
                headline: 'Müheloser Hot-V-Biturbo-V8 — Große Rücklage für Hitzeschäden einplanen',
                strengths: ['Enormes V8-Drehmoment sorgt für lautlose Autobahn-Souveränität bei jedem Tempo.', 'Echtes Oberklasse-Gefühl in perfekter Harmonie mit der ZF-8HP70-Automatik.'],
                watchouts: ['Innenliegende Turbolader (Hot-V) belasten Ventilschaftdichtungen, Schläuche und Injektoren extrem.', 'Ölverbrauch und erledigte BMW-Rückrufe/Maßnahmen müssen lückenlos belegt sein.'],
                beforeYouBuy: ['5 Minuten im Leerlauf laufen lassen, dann kurz Gas geben — blauer Rauch zeigt Ventilschaftdichtungen.', 'Rechnungen für Injektoren, Steuerketten, Turbokühlleitungen und Ölverbrauch prüfen.', 'Vor dem Kauf zwingend 4.000–6.000 € Werkstatt-Rücklage einplanen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Öl alle 7,5–10 Tkm & AGM-Batterie', cost: '320–520 €', ifIgnored: 'Ölalterung & Kettenlängung', damageCost: '3.500 €+' },
                  { tier: 'orange', km: '45.000–85.000 km / 3–6 J.', action: 'Kerzen, Spulen & Turbokühlleitungen', cost: '1.100–1.850 €', ifIgnored: 'Kühlverlust im heißen V', damageCost: '3.800 €+' },
                  { tier: 'red', km: '80.000–125.000 km / 5–9 J.', action: 'Ventilschaftdichtungen & KGE-Schläuche', cost: '2.800–4.600 €', ifIgnored: 'Hoher Ölverbrauch & Kat-Tod', damageCost: '6.000 €+' },
                  { tier: 'red', km: '105.000–155.000 km / 7–11 J.', action: '8× Injektoren, HDPs & Steuerketten', cost: '3.800–6.200 €', ifIgnored: 'Wasserschlag / Kettensprung', damageCost: '9.500 €+' },
                  { tier: 'orange', km: '140.000–190.000 km / 9–13 J.', action: 'Turborücklaufleitungen & ZF-8HP70-Service', cost: '1.650–2.650 €', ifIgnored: 'Ölverlust & Schaltstöße', damageCost: '4.200 €+' },
                  { tier: 'red', km: '185.000–240.000+ km / 12–15 J.', action: 'Motorlager, Generator & Endoskopie', cost: '2.400–4.500 €', ifIgnored: 'Zylinderriefen / Totalschaden', damageCost: '12.000 €+' }
                ]
              },
              ru: {
                headline: 'Могучий Biturbo V8 с турбинами в развале — заложите крупный резерв',
                strengths: ['Огромный момент V8 дарит абсолютную лёгкость на любых автобанных скоростях.', 'Настоящий флагманский комфорт в паре с автоматом ZF 8HP70.'],
                watchouts: ['Жара в развале блока ускоренно разрушает маслосъёмные колпачки, патрубки и форсунки.', 'Крайне важна история замен и проверка реального расхода масла.'],
                beforeYouBuy: ['После 5 минут холостого хода дайте газ — сизый дым выдаст изношенные колпачки.', 'Требуйте чеки на форсунки, цепи, охлаждение турбин и сервисные кампании BMW.', 'Держите резерв €4 000–6 000 на обслуживание любого возрастного V8.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло каждые 7,5–10 тыс. км и АКБ AGM', cost: '€320–520', ifIgnored: 'Угар масла и износ цепей', damageCost: '€3 500+' },
                  { tier: 'orange', km: '45–85 тыс. км / 3–6 лет', action: 'Свечи, катушки и патрубки турбин', cost: '€1 100–1 850', ifIgnored: 'Течь ОЖ в развале V8', damageCost: '€3 800+' },
                  { tier: 'red', km: '80–125 тыс. км / 5–9 лет', action: 'Маслосъёмные колпачки и трубки КВКГ', cost: '€2 800–4 600', ifIgnored: 'Сильный жор масла / катализаторы', damageCost: '€6 000+' },
                  { tier: 'red', km: '105–155 тыс. км / 7–11 лет', action: '8 форсунок, ТНВД и цепи ГРМ', cost: '€3 800–6 200', ifIgnored: 'Гидроудар или перескок цепи', damageCost: '€9 500+' },
                  { tier: 'orange', km: '140–190 тыс. км / 9–13 лет', action: 'Маслосливы турбин и ТО ZF 8HP70', cost: '€1 650–2 650', ifIgnored: 'Течи масла и толчки АКПП', damageCost: '€4 200+' },
                  { tier: 'red', km: '185–240+ тыс. км / 12–15 лет', action: 'Опоры, генератор и эндоскопия цилиндров', cost: '€2 400–4 500', ifIgnored: 'Задиры / капремонт V8', damageCost: '€12 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.7, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 6.8, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 9, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['4.6 s 0–100 km/h', '250 km/h Vmax'], de: ['4,6 s 0–100 km/h', '250 km/h Vmax'], ru: ['4,6 s до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['650 Nm', '650 Nm V8 Thrust'], de: ['650 Nm', '650 Nm V8-Schub'], ru: ['650 Н·м', '650 Н·м V8'] } },
          handlingAgility: { score: 8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 2.5, badges: { en: ['10.9–12.8 L/100km', '~590 km Range'], de: ['10,9–12,8 L/100km', '~590 km Reichweite'], ru: ['10,9–12,8 л/100 км', 'Запас ~590 км'] } },
          taxInsuranceNorm: { score: 3, badges: { en: ['Euro 6', '450 HP Class'], de: ['Euro 6', '450 PS-Klasse'], ru: ['Euro 6', 'Класс 450 л.с.'] } },
          maintenanceRepairCosts: {
            score: 4.9,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '45,000–60,000 km', de: '45.000–60.000 km', ru: '45–60 тыс. км' }, action: { en: '8× Spark plugs, coils & AGM battery', de: '8× Zündkerzen, Spulen & AGM-Batterie', ru: '8 свечей, катушек и АКБ AGM' }, cost: '€820–€1,250' },
                { when: { en: '70,000–100,000 km', de: '70.000–100.000 km', ru: '70–100 тыс. км' }, action: { en: 'Turbo coolant lines & PCV breather hoses', de: 'Turbokühlleitungen & KGE-Schläuche', ru: 'Патрубки охлаждения турбин и КВКГ' }, cost: '€980–€1,650' }
              ],
              critical: [
                { when: { en: '80,000–125,000 km', de: '80.000–125.000 km', ru: '80–125 тыс. км' }, action: { en: 'Valve stem seals overhaul', de: 'Ventilschaftdichtungen erneuern', ru: 'Замена маслосъёмных колпачков' }, cost: '€2,800–€4,600', risk: { en: 'Heavy oil burning & cat destruction', de: 'Hoher Ölverbrauch & Kat-Schaden', ru: 'Жор масла и гибель катализаторов' }, damage: '€6,000–€9,000' },
                { when: { en: '105,000–155,000 km', de: '105.000–155.000 km', ru: '105–155 тыс. км' }, action: { en: '8× Injectors, HPFPs & timing chains', de: '8× Injektoren, HDPs & Steuerketten', ru: '8 форсунок, ТНВД и цепи ГРМ' }, cost: '€3,800–€6,200', risk: { en: 'Hydrolock or skipped timing', de: 'Wasserschlag / Kettensprung', ru: 'Гидроудар или перескок цепи' }, damage: '€9,500–€14,000' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: 'activehybrid-5-340',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true }
        ],
        buyerFitGroup: 'hybrid-i6',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'hybrid',
        hp: 340,
        drivetrain: 'RWD',
        engineBadge: 'ActiveHybrid 5 (3.0T N55) • 340 HP',
        engineSubLabel: { en: 'N55B30 + 40 kW E-Motor (11/2011–02/2016) • ZF 8-AT • 450 Nm', de: 'N55B30 + 40 kW E-Motor (11/2011–02/2016) • ZF 8-AT • 450 Nm', ru: 'N55B30 + эл. мотор 40 кВт (11/2011–02/2016) • ZF 8-АКПП' },
        originalMsrp: { en: '€64,300 New', de: '64.300 € Neu', ru: '€64 300 новый' },
        estUsedPrice: '€18,900',
        perkLabel: { en: '340 HP N55 Hybrid • Instant E-Boost', de: '340 PS N55-Hybrid • Sofort-Boost', ru: 'Гибрид 340 л.с. • Мгновенный отклик' },
        remarkablePositives: {
          en: ['Seamless 340 HP punch with instant electric torque', 'Lower city fuel consumption than non-hybrid 535i', 'Quiet gliding and smooth stop-start transitions', 'Generously optioned flagship interior specification', 'Unique collectible rarity among F10 sedans'],
          de: ['Geschmeidige 340 PS mit direktem E-Drehmoment', 'Sparsamer im Stadtverkehr als ein reiner 535i', 'Sehr leises Segeln und sanfte Start-Stopp-Übergänge', 'Sehr umfangreiche Serienausstattung ab Werk', 'Seltener Exot unter den F10-Limousinen'],
          ru: ['Плавные 340 л.с. с мгновенным электроподхватом', 'Экономичнее в городе, чем обычный 535i', 'Тихое движение накатом и плавный старт-стоп', 'Богатая комплектация салона с завода', 'Редкий и необычный представитель F10']
        },
        notableNegatives: {
          en: ['HV battery shrinks boot volume from 520 L to 375 L', 'High-voltage battery replacement can exceed €5,000', 'Zero braked towing rating due to hybrid layout', 'Specialist hybrid cooling valves add extra upkeep', 'Narrow buyer pool slows private resale demand'],
          de: ['HV-Akku verkleinert Kofferraum auf nur 375 L', 'Tausch der Hochvoltbatterie kostet oft >5.000 €', 'Keine Anhängelast durch das Hybridsystem', 'Spezielle Hybrid-Kühlventile verteuern Wartung', 'Kleiner Käuferkreis bremst den Wiederverkauf'],
          ru: ['Батарея урезает багажник с 520 до 375 л', 'Замена высоковольтной АКБ дороже €5 000', 'Запрещена буксировка прицепа (0 кг)', 'Сложная система охлаждения гибрида', 'Узкий круг покупателей на вторичке']
        },
        specOverrides: {
          engineName: { en: 'ActiveHybrid 5 (3.0T N55)', de: 'ActiveHybrid 5 (3.0T N55)', ru: 'ActiveHybrid 5 (3.0T N55)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '0 kg',
          sprint0100: '5.9 s',
          topSpeed: '250 km/h',
          peakTorque: '450 Nm @ 1,200 rpm',
          passingPunch: { en: 'Instant · E-Boost + N55 Pull', de: 'Sofort · E-Boost + N55-Schub', ru: 'Мгновенная · E-Boost + N55' },
          realWorldFuel: '7.6–8.8 L/100km',
          tankRange: '67 L (~815 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh',
          bootVolume: '375 L',
          seatUtility: { en: 'Fixed Rear Bench (HV Battery)', de: 'Feste Rückbank (HV-Akku)', ru: 'Глухая спинка (ВВБ)' }
        },
        subStats: {
          powertrainDurability: {
            score: 5.2,
            badges: { en: ['340 HP N55 Hybrid', 'Check HV Battery'], de: ['340 PS N55-Hybrid', 'HV-Akku prüfen'], ru: ['Гибрид 340 л.с.', 'Проверь ВВБ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L I6 Twin-Scroll + 40 kW Hybrid (N55B30)', de: '3.0L R6 Twin-Scroll + 40 kW Hybrid (N55)', ru: '3.0L R6 Twin-Scroll + гибрид 40 кВт' } },
                  { k: 'displacement', v: '2,979 cc' },
                  { k: 'output', v: { en: '250 kW (340 HP)', de: '250 kW (340 PS)', ru: '250 кВт (340 л.с.)' } }
                ],
                note: { en: 'Niche executive hybrid uniting 306 HP N55 with electric torque fill; check HV battery health and reduced 375 L boot.', de: 'Seltener Oberklasse-Hybrid mit N55-Sechszylinder; HV-Akku-Zustand und 375-L-Kofferraum beachten.', ru: 'Редкий гибрид на базе N55; проверьте состояние ВВБ и учтите багажник 375 л.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Rare N55 Hybrid Flagship — Great Power, Watch HV Battery & Reduced Boot',
                strengths: ['Combines the smooth 306 HP N55 inline-6 with instant electric fill for 340 HP total output.', 'Very relaxed highway cruiser with refined 8-speed hybrid automatic.'],
                watchouts: ['High-voltage battery pack is expensive to replace if degraded on older examples.', 'Hybrid cooling valves, electric AC compressor, and reduced 375 L boot limit practicality.'],
                beforeYouBuy: ['Have a BMW specialist check high-voltage battery cell health and cooling valve history.', 'Confirm the aluminum charge pipe and OFHG gasket have been inspected.', 'Test seamless electric-to-petrol handoff in stop-and-go city traffic.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '10k km oil changes & aluminum charge pipe', cost: '€320–€480', ifIgnored: 'Split boost pipe → limp mode', damageCost: '€600+' },
                  { tier: 'orange', km: '60,000–105,000 km / 3–6 yrs', action: 'OFHG gasket, spark plugs & coils', cost: '€540–€850', ifIgnored: 'Belt ingested into oil pan', damageCost: '€4,500+' },
                  { tier: 'red', km: '100,000–145,000 km / 6–9 yrs', action: 'Electric water pump & hybrid cooling valves', cost: '€780–€1,250', ifIgnored: 'Overheating / HV fault', damageCost: '€3,000+' },
                  { tier: 'orange', km: '135,000–180,000 km / 8–12 yrs', action: 'Valve cover gasket & intake walnut blast', cost: '€780–€1,250', ifIgnored: 'Oil leaks & misfires', damageCost: '€1,900+' },
                  { tier: 'red', km: '165,000–220,000 km / 10–14 yrs', action: 'High-voltage battery pack health / modules', cost: '€2,800–€5,500', ifIgnored: 'Loss of hybrid drive / tow-in', damageCost: '€6,500+' },
                  { tier: 'orange', km: '195,000–250,000+ km / 12–15 yrs', action: 'Hybrid ZF 8HP fluid & E-AC compressor', cost: '€1,100–€1,900', ifIgnored: 'No battery cooling / harsh shifts', damageCost: '€3,500+' }
                ]
              },
              de: {
                headline: 'Seltener N55-Hybrid — Starke Leistung, HV-Akku & kleinerer Kofferraum',
                strengths: ['Kombiniert den kultivierten 306-PS-N55 mit sofortigem E-Schub auf 340 PS Systemleistung.', 'Sehr souveräner Langstrecken-Gleiter mit sanfter 8-Stufen-Hybridautomatik.'],
                watchouts: ['Hochvoltbatterie ist bei Alterung und Defekt ein sehr teurer Kostenpunkt.', 'Hybrid-Kühlventile, elektrischer Klimakompressor und nur 375 L Kofferraum.'],
                beforeYouBuy: ['Zellzustand der Hochvoltbatterie und Kühlventile beim BMW-Spezialisten auslesen lassen.', 'Prüfen, ob Alu-Chargepipe und OFHG-Dichtung schon erneuert wurden.', 'Ruckfreies Zusammenspiel von E-Antrieb und Benziner im Stadtverkehr testen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 10 Tkm & Alu-Chargepipe', cost: '320–480 €', ifIgnored: 'Notlauf durch Ladeluftrohr', damageCost: '600 €+' },
                  { tier: 'orange', km: '60.000–105.000 km / 3–6 J.', action: 'OFHG-Dichtung, Kerzen & Spulen', cost: '540–850 €', ifIgnored: 'Riemen im Ölkreislauf', damageCost: '4.500 €+' },
                  { tier: 'red', km: '100.000–145.000 km / 6–9 J.', action: 'Wasserpumpe & Hybrid-Kühlventile', cost: '780–1.250 €', ifIgnored: 'Überhitzung / HV-Störung', damageCost: '3.000 €+' },
                  { tier: 'orange', km: '135.000–180.000 km / 8–12 J.', action: 'Ventildeckel & Walnussstrahlen', cost: '780–1.250 €', ifIgnored: 'Ölverlust & Aussetzer', damageCost: '1.900 €+' },
                  { tier: 'red', km: '165.000–220.000 km / 10–14 J.', action: 'Hochvoltbatterie / Zellmodule prüfen', cost: '2.800–5.500 €', ifIgnored: 'Ausfall Hybridantrieb', damageCost: '6.500 €+' },
                  { tier: 'orange', km: '195.000–250.000+ km / 12–15 J.', action: 'Hybrid-ZF-Öl & E-Klimakompressor', cost: '1.100–1.900 €', ifIgnored: 'Keine Akkukühlung / Stöße', damageCost: '3.500 €+' }
                ]
              },
              ru: {
                headline: 'Редкий гибрид на базе N55 — мощь 340 л.с., но проверьте батарею',
                strengths: ['Сочетает тяговитый N55 (306 л.с.) с мгновенной помощью электромотора (340 л.с.).', 'Очень плавный и тихий крейсер с 8-ступенчатым гибридным автоматом.'],
                watchouts: ['Замена высоковольтной батареи на возрастных авто обходится очень дорого.', 'Уязвимы клапаны охлаждения гибрида, а багажник урезан до 375 л.'],
                beforeYouBuy: ['Проверьте состояние ячеек высоковольтной батареи и контура охлаждения у спецов BMW.', 'Уточните замену пластикового чарджпайпа и прокладки OFHG.', 'Оцените плавность перехода между электротягой и бензином в пробке.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 10 тыс. км и алюм. чарджпайп', cost: '€320–480', ifIgnored: 'Аварийный режим наддува', damageCost: '€600+' },
                  { tier: 'orange', km: '60–105 тыс. км / 3–6 лет', action: 'Прокладка OFHG, свечи и катушки', cost: '€540–850', ifIgnored: 'Ремень затянет в мотор', damageCost: '€4 500+' },
                  { tier: 'red', km: '100–145 тыс. км / 6–9 лет', action: 'Электропомпа и клапаны охлаждения HV', cost: '€780–1 250', ifIgnored: 'Перегрев / ошибка гибрида', damageCost: '€3 000+' },
                  { tier: 'orange', km: '135–180 тыс. км / 8–12 лет', action: 'Крышка ГБЦ и чистка впуска орехом', cost: '€780–1 250', ifIgnored: 'Течи масла и пропуски', damageCost: '€1 900+' },
                  { tier: 'red', km: '165–220 тыс. км / 10–14 лет', action: 'Ревизия / модули высоковольтной АКБ', cost: '€2 800–5 500', ifIgnored: 'Отказ гибридной установки', damageCost: '€6 500+' },
                  { tier: 'orange', km: '195–250+ тыс. км / 12–15 лет', action: 'Масло АКПП и эл. компрессор кондиционера', cost: '€1 100–1 900', ifIgnored: 'Перегрев АКБ / толчки', damageCost: '€3 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 5.9, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.8, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 4.8, badges: { en: ['375L Hybrid Boot', 'No Fold Seats'], de: ['375L Kofferraum', 'Ohne Klappbank'], ru: ['Багажник 375 л', 'Без складывания'] } },
          payloadTowing: { score: 4.5, badges: { en: ['0 kg Towing', '75 kg Roof Load'], de: ['0 kg Zuglast', '75 kg Dachlast'], ru: ['0 кг прицеп', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 9.3, badges: { en: ['5.9 s 0–100 km/h', '250 km/h Vmax'], de: ['5,9 s 0–100 km/h', '250 km/h Vmax'], ru: ['5,9 s до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['450 Nm', 'E-Boost + N55 Pull'], de: ['450 Nm', 'E-Boost + N55-Schub'], ru: ['450 Н·м', 'E-Boost + N55'] } },
          handlingAgility: { score: 8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 5.4, badges: { en: ['7.6–8.8 L/100km', '~815 km Range'], de: ['7,6–8,8 L/100km', '~815 km Reichweite'], ru: ['7,6–8,8 л/100 км', 'Запас ~815 км'] } },
          taxInsuranceNorm: { score: 4.8, badges: { en: ['Euro 5', '340 HP Class'], de: ['Euro 5', '340 PS-Klasse'], ru: ['Euro 5', 'Класс 340 л.с.'] } },
          maintenanceRepairCosts: {
            score: 5.4,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, coils & HV coolant check', de: 'Zündkerzen, Spulen & HV-Kühlmittel', ru: 'Свечи, катушки и охлаждение HV' }, cost: '€420–€680' },
                { when: { en: 'Preventive Upgrade', de: 'Vorsorgliches Upgrade', ru: 'Превентивный апгрейд' }, action: { en: 'Aluminum charge pipe & OFHG gasket', de: 'Alu-Chargepipe & OFHG-Dichtung', ru: 'Алюминиевый чарджпайп и OFHG' }, cost: '€480–€820' }
              ],
              critical: [
                { when: { en: '100,000–145,000 km', de: '100.000–145.000 km', ru: '100–145 тыс. км' }, action: { en: 'Hybrid cooling valves & electric water pump', de: 'Hybrid-Kühlventile & Wasserpumpe', ru: 'Клапаны охлаждения HV и электропомпа' }, cost: '€780–€1,250', risk: { en: 'Hybrid system shutdown / overheat', de: 'Überhitzung / HV-Ausfall', ru: 'Перегрев / отказ гибрида' }, damage: '€3,000–€4,800' },
                { when: { en: '160,000–220,000 km', de: '160.000–220.000 km', ru: '160–220 тыс. км' }, action: { en: 'High-voltage battery pack / modules', de: 'Hochvoltbatterie / Zellmodule', ru: 'Высоковольтная батарея / модули' }, cost: '€2,800–€5,500', risk: { en: 'No hybrid propulsion', de: 'Ausfall Hybridantrieb', ru: 'Потеря гибридного привода' }, damage: '€6,500–€9,000' }
              ]
            }
          },
          depreciationResale: { score: 8.1, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '518d-n47-143',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€11,000',
            specOverrides: { sprint0100: '9.6 s', topSpeed: '214 km/h', realWorldFuel: '4.9–5.7 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Durable GS6 6-MT', 'ZF 8HP Recommended'], de: ['Robuste GS6 6-Gang', 'ZF 8HP empfohlen'], ru: ['Крепкая 6-МКПП', 'Лучше с ZF 8HP'] } },
              accelerationOvertaking: { score: 6.9, badges: { en: ['9.6 s 0–100 km/h', '214 km/h Vmax'], de: ['9,6 s 0–100 km/h', '214 km/h Vmax'], ru: ['9,6 s до 100', '214 км/ч'] } },
              efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km', '~1,270 km Range'], de: ['4,9–5,7 L/100km', '~1.270 km Reichweite'], ru: ['4,9–5,7 л/100 км', 'Запас ~1 270 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-i4-n47',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 143,
        drivetrain: 'RWD',
        engineBadge: '518d (2.0L N47) • 143 HP',
        engineSubLabel: { en: 'N47D20 Turbo-Diesel (07/2013–06/2014) • ZF 8-AT / 6-MT • 360 Nm', de: 'N47D20 Turbodiesel (07/2013–06/2014) • ZF 8-AT / 6-Gang • 360 Nm', ru: 'N47D20 Турбодизель (07/2013–06/2014) • ZF 8-АКПП / 6-МКПП' },
        originalMsrp: { en: '€40,300 New', de: '40.300 € Neu', ru: '€40 300 новый' },
        estUsedPrice: '€11,800',
        perkLabel: { en: 'Ultra-Frugal Entry • 1,270 km', de: 'Sparsamer Einstieg • 1.270 km', ru: 'Экономичная база • 1 270 км' },
        remarkablePositives: {
          en: ['Exceptional 5.1–5.9 L/100km gives 1,270 km range', '360 Nm feels surprisingly adequate at cruising pace', 'LCI exterior updates and improved NBT infotainment', 'Full 5 Series comfort, safety, and 520 L boot', 'Low purchase price into a facelift executive sedan'],
          de: ['Stark sparsame 5,1–5,9 L/100km (1.270 km Tank)', '360 Nm reichen für entspanntes Reisetempo locker', 'LCI-Optik und moderneres NBT-Infotainment', 'Voller 5er-Komfort und 520 L Kofferraum', 'Günstiger Einstieg in einen Facelift-5er'],
          ru: ['Отличные 5,1–5,9 л/100 км и запас 1 270 км', '360 Н·м хватает для спокойной трассы', 'Обновлённый вид LCI и мультимедиа NBT', 'Полный комфорт 5-й серии и багажник 520 л', 'Недорогой вход в рестайлинговый F10']
        },
        notableNegatives: {
          en: ['Rear N47 timing chain replacement is expensive', 'Only Euro 5 before the 2014 B47 update arrived', 'Modest 9.6s sprint feels unhurried when loaded', 'Four-cylinder diesel clatter noticeable on cold start', 'DPF and EGR suffer badly on short city commutes'],
          de: ['Hintere N47-Steuerkette ist im Tausch teuer', 'Nur Euro 5 vor dem B47-Update ab 2014', '9,6 s Sprint wirken voll beladen eher gemütlich', 'Kaltstart-Nageln des Vierzylinders hörbar', 'DPF und AGR leiden stark unter Kurzstrecke'],
          ru: ['Дорогая замена задней цепи ГРМ N47', 'Только Euro 5 до обновления на B47', '9,6 с до 100 км/ч неторопливы с нагрузкой', 'Шумноватый 4-цилиндровый дизель на холодную', 'DPF и EGR быстро забиваются в городе']
        },
        specOverrides: {
          engineName: { en: '518d (2.0L N47)', de: '518d (2.0L N47)', ru: '518d (2.0L N47)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '2,000 kg',
          sprint0100: '9.6 s',
          topSpeed: '212 km/h',
          peakTorque: '360 Nm @ 1,750 rpm',
          passingPunch: { en: 'Steady · 360 Nm Cruise', de: 'Solide · 360 Nm Reise', ru: 'Ровная · 360 Н·м' },
          realWorldFuel: '5.1–5.9 L/100km',
          tankRange: '70 L (~1,270 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 6.1,
            badges: { en: ['Check Rear Chain', '1,270 km Range'], de: ['Hintere Kette prüfen', '1.270 km Reichweite'], ru: ['Проверь цепь ГРМ', 'Запас 1 270 км'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo-Diesel (N47D20)', de: '2.0L Reihenvierzylinder Turbodiesel (N47)', ru: '2.0L R4 турбодизель (N47D20)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '105 kW (143 HP)', de: '105 kW (143 PS)', ru: '105 кВт (143 л.с.)' } }
                ],
                note: { en: 'Short-run pre-B47 entry diesel — frugal 1,270 km range, inspect rear timing chain.', de: 'Kurz gebauter Einstiegs-Diesel vor dem B47 — sehr sparsam, Kette prüfen.', ru: 'Ранний базовый дизель до B47 — очень экономичный, проверьте цепь.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Efficient N47 Diesel — Firewall Timing Chain Is the Key Inspection Item',
                strengths: ['Strong diesel torque delivers effortless highway cruising with ~5.5–6.2 L/100km.', 'Huge European parts supply and economical independent specialist maintenance.'],
                watchouts: ['Rear-mounted N47 timing chain sits against the firewall and requires gearbox/engine removal.', 'BiTurbo 525d adds extra vacuum actuators and higher turbo complexity.'],
                beforeYouBuy: ['Listen cold near the rear of the block for rhythmic metallic chain scraping.', 'Verify invoices for updated timing chain guides or strict 12–15k km oil changes.', 'Check exhaust tip for soot confirming healthy particulate filter.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12–15k km oil changes & fuel filter', cost: '€185–€260', ifIgnored: 'Faster chain guide wear', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '60,000–110,000 km / 3–6 yrs', action: 'ZF 8HP pan/fluid & glow plugs', cost: '€580–€820', ifIgnored: 'Harsh shifts & cold-start issues', damageCost: '€1,800+' },
                  { tier: 'orange', km: '110,000–150,000 km / 6–9 yrs', action: 'EGR cooler check & intake cleaning', cost: '€340–€620', ifIgnored: 'Soot buildup & limp mode', damageCost: '€1,200+' },
                  { tier: 'red', km: '145,000–190,000 km / 8–12 yrs', action: 'Preventive N47 rear timing chain kit', cost: '€1,550–€2,450', ifIgnored: 'Snapped chain wrecks valves', damageCost: '€4,500–€6,500' },
                  { tier: 'orange', km: '185,000–225,000 km / 10–14 yrs', action: 'DPF ash cleaning & crank pulley damper', cost: '€780–€1,280', ifIgnored: 'Backpressure & thrown belt', damageCost: '€2,400+' },
                  { tier: 'red', km: '220,000–265,000+ km / 12–16 yrs', action: 'Turbo cartridge & HPFP inspection', cost: '€1,050–€1,950', ifIgnored: 'Metal filings in fuel rail', damageCost: '€3,600+' }
                ]
              },
              de: {
                headline: 'Sparsamer N47-Diesel — Hintere Steuerkette entscheidet über den Kauf',
                strengths: ['Kräftiges Diesel-Drehmoment für entspannte Langstrecken um 5,5–6,2 L/100km.', 'Riesiges Ersatzteilangebot und günstige freie BMW-Werkstätten.'],
                watchouts: ['Spritzwandseitige N47-Steuerkette erfordert beim Tausch den Ausbau von Getriebe oder Motor.', 'Im BiTurbo-525d erhöhen zusätzliche Unterdruckdosen und der zweite Lader die Komplexität.'],
                beforeYouBuy: ['Kaltstart hinten am Block auf metallisches Schaben der Kette abhören.', 'Rechnungen für Steuerkettenwechsel oder kurze 12–15 Tkm-Ölwechsel verlangen.', 'Endrohr auf Rußfreiheit prüfen (intakter DPF).'],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12–15 Tkm & Kraftstofffilter', cost: '185–260 €', ifIgnored: 'Schneller Kettenverschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '60.000–110.000 km / 3–6 J.', action: 'ZF-8HP-Ölwanne & Glühkerzen', cost: '580–820 €', ifIgnored: 'Schaltstöße & Startprobleme', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '110.000–150.000 km / 6–9 J.', action: 'AGR-Kühler & Ansaugung reinigen', cost: '340–620 €', ifIgnored: 'Verkokung & Notlauf', damageCost: '1.200 €+' },
                  { tier: 'red', km: '145.000–190.000 km / 8–12 J.', action: 'N47-Steuerkettensatz hinten', cost: '1.550–2.450 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '4.500–6.500 €' },
                  { tier: 'orange', km: '185.000–225.000 km / 10–14 J.', action: 'DPF-Reinigung & Schwingungsdämpfer', cost: '780–1.280 €', ifIgnored: 'Gegendruck / Riemenriss', damageCost: '2.400 €+' },
                  { tier: 'red', km: '220.000–265.000+ km / 12–16 J.', action: 'Turbo & Hochdruckpumpe prüfen', cost: '1.050–1.950 €', ifIgnored: 'Späne im System', damageCost: '3.600 €+' }
                ]
              },
              ru: {
                headline: 'Экономичный дизель N47 — всё решает состояние задней цепи ГРМ',
                strengths: ['Хорошая тяга для трассы при расходе около 5,5–6,2 л/100 км.', 'Огромный рынок запчастей и доступное обслуживание в профильных сервисах.'],
                watchouts: ['Задняя цепь ГРМ у моторного щита требует снятия КПП или мотора при замене.', 'В 525d BiTurbo добавляются вакуумные актуаторы и вторая турбина.'],
                beforeYouBuy: ['На холодную послушайте заднюю часть мотора на предмет шелеста цепи.', 'Спросите чеки на замену цепи или частые замены масла (12–15 тыс. км).', 'Проверьте чистоту выхлопной трубы (DPF).'],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 12–15 тыс. км и фильтр', cost: '€185–260', ifIgnored: 'Износ цепи ГРМ', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '60–110 тыс. км / 3–6 лет', action: 'Масло ZF 8HP и свечи накала', cost: '€580–820', ifIgnored: 'Толчки АКПП / плохой пуск', damageCost: '€1 800+' },
                  { tier: 'orange', km: '110–150 тыс. км / 6–9 лет', action: 'Охладитель EGR и чистка впуска', cost: '€340–620', ifIgnored: 'Нагар / аварийный режим', damageCost: '€1 200+' },
                  { tier: 'red', km: '145–190 тыс. км / 8–12 лет', action: 'Замена задних цепей ГРМ N47', cost: '€1 550–2 450', ifIgnored: 'Обрыв цепи', damageCost: '€4 500–6 500' },
                  { tier: 'orange', km: '185–225 тыс. км / 10–14 лет', action: 'Чистка DPF и демпфер коленвала', cost: '€780–1 280', ifIgnored: 'Перегрев / обрыв ремня', damageCost: '€2 400+' },
                  { tier: 'red', km: '220–265+ тыс. км / 12–16 лет', action: 'Ревизия турбины и ТНВД', cost: '€1 050–1 950', ifIgnored: 'Стружка в топливной', damageCost: '€3 600+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 6.5, badges: { en: ['9.6 s 0–100 km/h', '212 km/h Vmax'], de: ['9,6 s 0–100 km/h', '212 km/h Vmax'], ru: ['9,6 s до 100', '212 км/ч'] } },
          midRangeTorquePassing: { score: 8.6, badges: { en: ['360 Nm', '360 Nm Cruise'], de: ['360 Nm', '360 Nm Reise'], ru: ['360 Н·м', '360 Н·м'] } },
          handlingAgility: { score: 7.8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km', '~1,270 km Range'], de: ['5,1–5,9 L/100km', '~1.270 km Reichweite'], ru: ['5,1–5,9 л/100 км', 'Запас ~1 270 км'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 5', '143 HP Class'], de: ['Euro 5', '143 PS-Klasse'], ru: ['Euro 5', 'Класс 143 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Fuel filter, crankcase breather & coolant', de: 'Kraftstofffilter, Entlüftung & Kühlmittel', ru: 'Топливный фильтр, сапун и антифриз' }, cost: '€220–€360' },
                { when: { en: '110,000 km / 6 yrs', de: '110.000 km / 6 Jahre', ru: '110 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & serpentine belt', de: 'Schwingungsdämpfer & Riemen', ru: 'Демпфер коленвала и ремень' }, cost: '€450–€720' }
              ],
              critical: [
                { when: { en: '145,000–190,000 km', de: '145.000–190.000 km', ru: '145–190 тыс. км' }, action: { en: 'N47 rear timing chain kit', de: 'N47 Steuerkettensatz hinten', ru: 'Замена задней цепи ГРМ N47' }, cost: '€1,550–€2,450', risk: { en: 'Chain snap destroys valves', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи и клапаны' }, damage: '€4,500–€6,500' },
                { when: { en: '165,000–225,000 km', de: '165.000–225.000 km', ru: '165–225 тыс. км' }, action: { en: 'DPF cleaning & EGR cooler', de: 'DPF-Reinigung & AGR-Kühler', ru: 'Чистка DPF и охладитель EGR' }, cost: '€520–€980', risk: { en: 'Backpressure wears turbo', de: 'Gegendruck schädigt Turbo', ru: 'Противодавление убивает турбину' }, damage: '€1,900–€2,900' }
              ]
            }
          },
          depreciationResale: { score: 8.1, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '518d-b47-150',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€13,100',
            specOverrides: { sprint0100: '9.5 s', topSpeed: '216 km/h', realWorldFuel: '4.7–5.5 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Durable GS6 6-MT', 'ZF 8HP Recommended'], de: ['Robuste GS6 6-Gang', 'ZF 8HP empfohlen'], ru: ['Крепкая 6-МКПП', 'Лучше с ZF 8HP'] } },
              accelerationOvertaking: { score: 7, badges: { en: ['9.5 s 0–100 km/h', '216 km/h Vmax'], de: ['9,5 s 0–100 km/h', '216 km/h Vmax'], ru: ['9,5 s до 100', '216 км/ч'] } },
              efficiencyFuel: { score: 8.5, badges: { en: ['4.7–5.5 L/100km', '~1,320 km Range'], de: ['4,7–5,5 L/100km', '~1.320 km Reichweite'], ru: ['4,7–5,5 л/100 км', 'Запас ~1 320 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-i4-b47',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'RWD',
        engineBadge: '518d (2.0L B47) • 150 HP',
        engineSubLabel: { en: 'B47D20 Turbo-Diesel (07/2014–02/2017) • ZF 8-AT / 6-MT • 360 Nm', de: 'B47D20 Turbodiesel (07/2014–02/2017) • ZF 8-AT / 6-Gang • 360 Nm', ru: 'B47D20 Турбодизель (07/2014–02/2017) • ZF 8-АКПП / 6-МКПП' },
        originalMsrp: { en: '€40,900 New', de: '40.900 € Neu', ru: '€40 900 новый' },
        estUsedPrice: '€13,900',
        perkLabel: { en: 'Euro 6 B47 • Lowest Fuel Bills', de: 'Euro-6-B47 • Minimal-Verbrauch', ru: 'Euro 6 B47 • Минимальный расход' },
        remarkablePositives: {
          en: ['Updated B47 block removes N47 chain anxiety', 'Class-leading 4.9–5.7 L/100km (1,320 km tank!)', 'Clean Euro 6 compliance for European low-emission zones', 'Slick ZF 8HP automatic maximizes highway comfort', 'Lowest operating cost way into a late-model F10'],
          de: ['Neuer B47 entschärft das alte Kettenproblem', 'Sensationelle 4,9–5,7 L/100km (1.320 km Tank)', 'Euro 6 für unbeschwerte Fahrten in Umweltzonen', 'ZF 8HP macht Langstrecken extrem entspannt', 'Günstigste Art, einen späten F10 zu fahren'],
          ru: ['Обновлённый B47 снял страх перед цепью N47', 'Отличные 4,9–5,7 л/100 км (1 320 км на баке)', 'Чистый Euro 6 для европейских экозон', 'ZF 8HP делает дальние поездки лёгкими', 'Самый бюджетный способ владеть свежим F10']
        },
        notableNegatives: {
          en: ['Verify BMW EGR cooler safety recall completion', '9.4s sprint feels modest during uphill overtakes', '520d costs little more for noticeably sharper punch', 'City-only usage clogs DPF and intake manifold', 'Basic trims often lack luxury leather or LED lights'],
          de: ['Erledigten AGR-Kühler-Rückruf prüfen', '9,4 s Sprint wirken am Berg eher zurückhaltend', '520d bietet für wenig Aufpreis spürbar mehr Kraft', 'Kurzstrecke setzt DPF und Ansaugbrücke zu', 'Basismodelle oft ohne Leder oder LED-Licht'],
          ru: ['Проверьте замену охладителя EGR по отзыву', 'Разгон 9,4 с скромноват на затяжных обгонах', '520d заметно бодрее при малой разнице в цене', 'Короткие поездки забивают DPF и впуск', 'Простые версии часто без кожи и LED']
        },
        specOverrides: {
          engineName: { en: '518d (2.0L B47)', de: '518d (2.0L B47)', ru: '518d (2.0L B47)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '2,000 kg',
          sprint0100: '9.4 s',
          topSpeed: '214 km/h',
          peakTorque: '360 Nm @ 1,750 rpm',
          passingPunch: { en: 'Smooth · Euro 6 Cruiser', de: 'Ruhig · Euro-6-Gleiter', ru: 'Ровная · Euro 6' },
          realWorldFuel: '4.9–5.7 L/100km',
          tankRange: '70 L (~1,320 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['Updated B47 Block', '1,320 km Range'], de: ['Neuer B47-Block', '1.320 km Reichweite'], ru: ['Новый блок B47', 'Запас 1 320 км'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo-Diesel (B47D20A)', de: '2.0L Reihenvierzylinder Turbodiesel (B47)', ru: '2.0L R4 турбодизель (B47D20A)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } }
                ],
                note: { en: 'Modernized Euro 6 entry diesel — dramatically quieter and more durable than early N47.', de: 'Moderner Euro-6-Einstiegsdiesel — deutlich leiser und solider als der frühe N47.', ru: 'Современный Euro 6 дизель — тише и надёжнее раннего N47.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'The F10 LCI Sweet Spot — Quieter, Cleaner & Far Tougher Than Early N47',
                strengths: ['Redesigned B47 modular block largely resolves the dreaded N47 timing chain anxiety.', 'Smooth Euro 6 compliance with effortless 1,250+ km highway tank range.'],
                watchouts: ['Check BMW EGR cooler safety recall completion to prevent coolant leaks or intake soot.', 'Intake manifold swirl-flap buildup appears on city-only diesels past 130,000 km.'],
                beforeYouBuy: ['Verify the BMW EGR cooler recall invoice is stamped complete.', 'Inspect the exhaust tip for clean metal (no black soot) confirming healthy DPF.', 'Test smooth cold-to-warm shifts on the ZF 8HP automatic.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12–15k km oil changes & fuel filter', cost: '€195–€280', ifIgnored: 'Earlier turbo & chain wear', damageCost: '€1,600+' },
                  { tier: 'yellow', km: '60,000–110,000 km / 3–6 yrs', action: 'ZF 8HP oil/pan service & brake fluid', cost: '€580–€820', ifIgnored: 'Harsh shifts / valve wear', damageCost: '€2,200+' },
                  { tier: 'orange', km: '110,000–155,000 km / 6–9 yrs', action: 'EGR cooler check & intake cleaning', cost: '€420–€780', ifIgnored: 'Soot buildup & limp mode', damageCost: '€1,600+' },
                  { tier: 'orange', km: '150,000–195,000 km / 8–12 yrs', action: 'Crank pulley damper & glow plugs', cost: '€480–€760', ifIgnored: 'Thrown serpentine belt', damageCost: '€1,300+' },
                  { tier: 'orange', km: '190,000–240,000 km / 10–14 yrs', action: 'DPF ash cleaning & NOx/boost sensors', cost: '€650–€1,150', ifIgnored: 'Exhaust backpressure wears turbo', damageCost: '€2,400+' },
                  { tier: 'red', km: '235,000–300,000+ km / 13–16 yrs', action: 'Timing chain & injector flow inspection', cost: '€1,550–€2,350', ifIgnored: 'Chain skip / fuel failure', damageCost: '€4,500+' }
                ]
              },
              de: {
                headline: 'Der F10-LCI-Sweet-Spot — Leiser, sauberer & haltbarer als der frühe N47',
                strengths: ['Neu konstruierter B47-Block entschärft das bekannte N47-Steuerkettenrisiko deutlich.', 'Euro-6-Norm kombiniert mit mühelosen 1.250+ km Reichweite auf der Autobahn.'],
                watchouts: ['Erledigten BMW-Rückruf für den AGR-Kühler unbedingt schriftlich prüfen.', 'Ansaugbrücke verkokt bei viel Kurzstrecke ab ca. 130.000 km.'],
                beforeYouBuy: ['Nachweis über den getauschten AGR-Kühler (BMW-Rückruf) kontrollieren.', 'Auspuffendrohr auf blankes Metall (ohne Ruß) für intakten DPF prüfen.', 'Sanfte Schaltvorgänge der ZF-8HP-Automatik kalt und warm testen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12–15 Tkm & Kraftstofffilter', cost: '195–280 €', ifIgnored: 'Früherer Turbo-/Kettenverschleiß', damageCost: '1.600 €+' },
                  { tier: 'yellow', km: '60.000–110.000 km / 3–6 J.', action: 'ZF-8HP-Ölwanne & Bremsflüssigkeit', cost: '580–820 €', ifIgnored: 'Schaltstöße / Verschleiß', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '110.000–155.000 km / 6–9 J.', action: 'AGR-Kühler-Check & Ansaugung reinigen', cost: '420–780 €', ifIgnored: 'Verkokung & Notlauf', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '150.000–195.000 km / 8–12 J.', action: 'Schwingungsdämpfer & Glühkerzen', cost: '480–760 €', ifIgnored: 'Riemenriss', damageCost: '1.300 €+' },
                  { tier: 'orange', km: '190.000–240.000 km / 10–14 J.', action: 'DPF-Reinigung & Ladedrucksensoren', cost: '650–1.150 €', ifIgnored: 'Gegendruck schadet Turbo', damageCost: '2.400 €+' },
                  { tier: 'red', km: '235.000–300.000+ km / 13–16 J.', action: 'Steuerkette & Injektor-Prüfung', cost: '1.550–2.350 €', ifIgnored: 'Ketten-/Einspritzschaden', damageCost: '4.500 €+' }
                ]
              },
              ru: {
                headline: 'Лучший выбор среди F10 LCI — тише, чище и крепче раннего N47',
                strengths: ['Новый блок B47 в значительной степени решил проблему задней цепи N47.', 'Экологичный Euro 6 и реальные 1 250+ км запаса хода на одном баке.'],
                watchouts: ['Обязательно проверьте выполнение отзывной кампании BMW по охладителю EGR.', 'Впускной коллектор зарастает сажей на городских авто к 130 тыс. км.'],
                beforeYouBuy: ['Убедитесь по документам, что охладитель EGR заменён по отзыву BMW.', 'Осмотрите выхлопную трубу — отсутствие сажи говорит о живом DPF.', 'Проверьте мягкость переключений ZF 8HP на холодную и горячую.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 12–15 тыс. км и топливный фильтр', cost: '€195–280', ifIgnored: 'Ускоренный износ турбины', damageCost: '€1 600+' },
                  { tier: 'yellow', km: '60–110 тыс. км / 3–6 лет', action: 'Масло с поддоном ZF 8HP и тормозная', cost: '€580–820', ifIgnored: 'Толчки и износ АКПП', damageCost: '€2 200+' },
                  { tier: 'orange', km: '110–155 тыс. км / 6–9 лет', action: 'Охладитель EGR и чистка впуска', cost: '€420–780', ifIgnored: 'Нагар и аварийный режим', damageCost: '€1 600+' },
                  { tier: 'orange', km: '150–195 тыс. км / 8–12 лет', action: 'Демпфер коленвала и свечи накала', cost: '€480–760', ifIgnored: 'Обрыв приводного ремня', damageCost: '€1 300+' },
                  { tier: 'orange', km: '190–240 тыс. км / 10–14 лет', action: 'Чистка DPF и датчики наддува', cost: '€650–1 150', ifIgnored: 'Износ турбины от давления', damageCost: '€2 400+' },
                  { tier: 'red', km: '235–300+ тыс. км / 13–16 лет', action: 'Проверка цепи ГРМ и форсунок', cost: '€1 550–2 350', ifIgnored: 'Обрыв цепи / топливная', damageCost: '€4 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 6.7, badges: { en: ['9.4 s 0–100 km/h', '214 km/h Vmax'], de: ['9,4 s 0–100 km/h', '214 km/h Vmax'], ru: ['9,4 s до 100', '214 км/ч'] } },
          midRangeTorquePassing: { score: 8.6, badges: { en: ['360 Nm', 'Euro 6 Cruiser'], de: ['360 Nm', 'Euro-6-Gleiter'], ru: ['360 Н·м', 'Euro 6'] } },
          handlingAgility: { score: 7.8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km', '~1,320 km Range'], de: ['4,9–5,7 L/100km', '~1.320 km Reichweite'], ru: ['4,9–5,7 л/100 км', 'Запас ~1 320 км'] } },
          taxInsuranceNorm: { score: 7.1, badges: { en: ['Euro 6', '150 HP Class'], de: ['Euro 6', '150 PS-Klasse'], ru: ['Euro 6', 'Класс 150 л.с.'] } },
          maintenanceRepairCosts: {
            score: 7.5,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Fuel filter, glow plugs & coolant check', de: 'Kraftstofffilter, Glühkerzen & Kühlmittel', ru: 'Топливный фильтр, свечи и антифриз' }, cost: '€240–€380' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & intake soot cleaning', de: 'Schwingungsdämpfer & Ansaugung reinigen', ru: 'Демпфер коленвала и чистка впуска' }, cost: '€540–€860' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'EGR cooler recall / leak check', de: 'AGR-Kühler-Rückruf / Dichtheit', ru: 'Охладитель EGR (отзыв BMW)' }, cost: '€380–€780', risk: { en: 'Coolant leak into intake', de: 'Kühlmittel im Ansaugtrakt', ru: 'Утечка ОЖ во впуск' }, damage: '€2,200–€3,800' },
                { when: { en: '185,000–245,000 km', de: '185.000–245.000 km', ru: '185–245 тыс. км' }, action: { en: 'DPF ash cleaning & boost sensor refresh', de: 'DPF-Reinigung & Ladedrucksensoren', ru: 'Чистка DPF и датчики наддува' }, cost: '€650–€1,150', risk: { en: 'Exhaust backpressure damages turbo', de: 'Gegendruck schädigt Turbo', ru: 'Противодавление убивает турбину' }, damage: '€2,400–€3,600' }
              ]
            }
          },
          depreciationResale: { score: 8.3, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '520d-n47-184',
        engineRef: 'bmw-2.0-n47-184',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€11,800',
            specOverrides: { sprint0100: '8.1 s', topSpeed: '227 km/h', realWorldFuel: '5.1–5.9 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Durable GS6 6-MT', 'ZF 8HP Recommended'], de: ['Robuste GS6 6-Gang', 'ZF 8HP empfohlen'], ru: ['Крепкая 6-МКПП', 'Лучше с ZF 8HP'] } },
              accelerationOvertaking: { score: 8, badges: { en: ['8.1 s 0–100 km/h', '227 km/h Vmax'], de: ['8,1 s 0–100 km/h', '227 km/h Vmax'], ru: ['8,1 s до 100', '227 км/ч'] } },
              efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km', '~1,225 km Range'], de: ['5,1–5,9 L/100km', '~1.225 km Reichweite'], ru: ['5,1–5,9 л/100 км', 'Запас ~1 225 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-i4-n47',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 184,
        drivetrain: 'RWD',
        engineBadge: '520d (2.0L N47) • 184 HP',
        engineSubLabel: { en: 'N47D20C Turbo-Diesel (03/2010–06/2014) • ZF 8-AT / 6-MT • 400 Nm', de: 'N47D20C Turbodiesel (03/2010–06/2014) • ZF 8-AT / 6-Gang • 400 Nm', ru: 'N47D20C Турбодизель (03/2010–06/2014) • ZF 8-АКПП / 6-МКПП' },
        originalMsrp: { en: '€43,200 New', de: '43.200 € Neu', ru: '€43 200 новый' },
        estUsedPrice: '€12,600',
        perkLabel: { en: 'High-Volume Fleet Hit • 1,225 km', de: 'Flotten-Bestseller • 1.225 km', ru: 'Хит рынка • 1 225 км на баке' },
        remarkablePositives: {
          en: ['Enormous German supply with endless trim options', 'Strong 380 Nm torque with 1,225 km real tank range', 'ZF 8HP transforms highway cruising refinement', '2,000 kg braked towing rating for heavy trailers', 'Low purchase price for full executive presence'],
          de: ['Riesiges deutsches Angebot mit allen Extras', 'Kräftige 380 Nm bei 1.225 km Reichweite', 'ZF 8HP hebt den Langstreckenkomfort deutlich', 'Souveräne 2.000 kg gebremste Anhängelast', 'Viel Oberklasse-Limousine für überschaubares Geld'],
          ru: ['Огромный выбор на рынке в любых комплектациях', 'Уверенные 380 Н·м и 1 225 км запаса хода', 'ZF 8HP делает трассу максимально комфортной', 'Буксировка прицепа до 2 000 кг', 'Максимум бизнес-класса за разумные деньги']
        },
        notableNegatives: {
          en: ['Rear-mounted N47 timing chain costs €1,550–€2,450', 'Euro 5 diesel faces some inner-city restrictions', 'Coarser four-cylinder noise than silky 6-cyl diesels', 'Short city commutes clog DPF and EGR cooler fast', 'Watch worn front wishbone bushes & Runflat harshness'],
          de: ['Hintere N47-Steuerkette kostet 1.550–2.450 €', 'Euro-5-Diesel in einzelnen Umweltzonen eingeschränkt', 'Rauerer Klang als die seidigen Sechszylinder', 'Kurzstrecke setzt DPF und AGR rasch zu', 'Querlenkerlager und Runflat-Härte prüfen'],
          ru: ['Дорогая замена задней цепи ГРМ N47', 'Euro 5 имеет ограничения в ряде городов', 'Грубее по звуку, чем 6-цилиндровые дизели', 'Городские пробки быстро забивают DPF и EGR', 'Проверьте сайлентблоки рычагов и жёсткость Runflat']
        },
        specOverrides: {
          engineName: { en: '520d (2.0L N47)', de: '520d (2.0L N47)', ru: '520d (2.0L N47)' },
          towingBraked: '2,000 kg',
          sprint0100: '8.1 s',
          topSpeed: '225 km/h',
          realWorldFuel: '5.3–6.1 L/100km',
          tankRange: '70 L (~1,225 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 7.6, badges: { en: ['8.1 s 0–100 km/h', '225 km/h Vmax'], de: ['8,1 s 0–100 km/h', '225 km/h Vmax'], ru: ['8,1 s до 100', '225 км/ч'] } },
          handlingAgility: { score: 7.8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 7.9, badges: { en: ['5.3–6.1 L/100km', '~1,225 km Range'], de: ['5,3–6,1 L/100km', '~1.225 km Reichweite'], ru: ['5,3–6,1 л/100 км', 'Запас ~1 225 км'] } },
          taxInsuranceNorm: { score: 6.4, badges: { en: ['Euro 5', '184 HP Class'], de: ['Euro 5', '184 PS-Klasse'], ru: ['Euro 5', 'Класс 184 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Fuel filter, crankcase breather & coolant', de: 'Kraftstofffilter, Entlüftung & Kühlmittel', ru: 'Топливный фильтр, сапун и антифриз' }, cost: '€220–€360' },
                { when: { en: '110,000 km / 6 yrs', de: '110.000 km / 6 Jahre', ru: '110 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & serpentine belt', de: 'Schwingungsdämpfer & Riemen', ru: 'Демпфер коленвала и ремень' }, cost: '€450–€720' }
              ],
              critical: [
                { when: { en: '145,000–190,000 km', de: '145.000–190.000 km', ru: '145–190 тыс. км' }, action: { en: 'N47 rear timing chain kit', de: 'N47 Steuerkettensatz hinten', ru: 'Замена задней цепи ГРМ N47' }, cost: '€1,550–€2,450', risk: { en: 'Chain snap destroys valves', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи и клапаны' }, damage: '€4,500–€6,500' },
                { when: { en: '165,000–225,000 km', de: '165.000–225.000 km', ru: '165–225 тыс. км' }, action: { en: 'DPF cleaning & EGR cooler', de: 'DPF-Reinigung & AGR-Kühler', ru: 'Чистка DPF и охладитель EGR' }, cost: '€520–€980', risk: { en: 'Backpressure wears turbo', de: 'Gegendruck schädigt Turbo', ru: 'Противодавление убивает турбину' }, damage: '€1,900–€2,900' }
              ]
            }
          },
          depreciationResale: { score: 8.1, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '520d-b47-190',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€15,200',
            specOverrides: { sprint0100: '7.9 s', topSpeed: '236 km/h', realWorldFuel: '4.9–5.7 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Durable GS6 6-MT', 'ZF 8HP Recommended'], de: ['Robuste GS6 6-Gang', 'ZF 8HP empfohlen'], ru: ['Крепкая 6-МКПП', 'Лучше с ZF 8HP'] } },
              accelerationOvertaking: { score: 8.1, badges: { en: ['7.9 s 0–100 km/h', '236 km/h Vmax'], de: ['7,9 s 0–100 km/h', '236 km/h Vmax'], ru: ['7,9 s до 100', '236 км/ч'] } },
              efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km', '~1,270 km Range'], de: ['4,9–5,7 L/100km', '~1.270 km Reichweite'], ru: ['4,9–5,7 л/100 км', 'Запас ~1 270 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-i4-b47',
        dossierGroup: 'f10-chassis',
        isDefault: true,
        fuelType: 'diesel',
        hp: 190,
        drivetrain: 'RWD',
        engineBadge: '520d (2.0L B47) • 190 HP',
        engineSubLabel: { en: 'B47D20 Turbo-Diesel (07/2014–02/2017) • ZF 8-AT / 6-MT • 400 Nm', de: 'B47D20 Turbodiesel (07/2014–02/2017) • ZF 8-AT / 6-Gang • 400 Nm', ru: 'B47D20 Турбодизель (07/2014–02/2017) • ZF 8-АКПП / 6-МКПП' },
        originalMsrp: { en: '€44,600 New', de: '44.600 € Neu', ru: '€44 600 новый' },
        estUsedPrice: '€16,200',
        perkLabel: { en: 'LCI Sweet Spot • 400 Nm • Euro 6', de: 'LCI-Sweet-Spot • 400 Nm • Euro 6', ru: 'Золотой стандарт LCI • 400 Н·м' },
        remarkablePositives: {
          en: ['Updated B47 engine largely cures N47 chain anxiety', 'Effortless 7.7s sprint and 400 Nm Autobahn pull', 'Real 5.1–5.9 L/100km yields 1,270+ km per tank', 'Slick ZF 8HP and clean Euro 6 urban compliance', 'Strongest German resale demand in the entire F10 lineup'],
          de: ['Neuer B47 behebt die alte N47-Kettenangst weitgehend', 'Flotte 7,7 s Sprint und starke 400 Nm Durchzug', 'Sparsame 5,1–5,9 L/100km (1.270+ km Tank)', 'Geschmeidige ZF 8HP und sauberes Euro 6', 'Stärkste Nachfrage und bester Werterhalt im F10'],
          ru: ['Мотор B47 практически снял проблему цепи N47', 'Бодрые 7,7 с и мощная тяга 400 Н·м', 'Экономичные 5,1–5,9 л/100 км (1 270+ км)', 'Плавная ZF 8HP и чистый Euro 6', 'Самый высокий спрос и ликвидность в серии']
        },
        notableNegatives: {
          en: ['Confirm BMW EGR cooler safety recall completion', 'Still sounds like a 4-cylinder next to silky 530d', 'Large 4.90 m length needs cameras in narrow towns', 'Short urban trips foul DPF and intake swirl flaps', 'Well-optioned Luxury/M Sport cars hold firm prices'],
          de: ['BMW-Rückruf für AGR-Kühler schriftlich prüfen', 'Klingt neben dem seidigen 530d nach Vierzylinder', '4,90 m Länge erfordert Sensoren/Kamera im Zentrum', 'Viel Kurzstrecke verkokt DPF und Ansaugbrücke', 'Gut ausgestattete LCI kosten spürbar mehr'],
          ru: ['Проверьте выполнение отзыва по охладителю EGR', 'Проигрывает по звуку 6-цилиндровому 530d', 'Длина 4,90 м требует камер и парктроников', 'Короткие поездки забивают DPF и впуск', 'Богатые комплектации стоят ощутимо дороже']
        },
        specOverrides: {
          engineName: { en: '520d (2.0L B47)', de: '520d (2.0L B47)', ru: '520d (2.0L B47)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '2,000 kg',
          sprint0100: '7.7 s',
          topSpeed: '233 km/h',
          peakTorque: '400 Nm @ 1,750 rpm',
          passingPunch: { en: 'Effortless · 400 Nm Sweet Spot', de: 'Souverän · 400 Nm Sweet-Spot', ru: 'Уверенная · 400 Н·м' },
          realWorldFuel: '5.1–5.9 L/100km',
          tankRange: '70 L (~1,270 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.9,
            badges: { en: ['B47 LCI Benchmark', '400 Nm · Euro 6'], de: ['B47-LCI-Maßstab', '400 Nm · Euro 6'], ru: ['Эталон LCI B47', '400 Н·м · Euro 6'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo-Diesel (B47D20A)', de: '2.0L Reihenvierzylinder Turbodiesel (B47)', ru: '2.0L R4 турбодизель (B47D20A)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '140 kW (190 HP)', de: '140 kW (190 PS)', ru: '140 кВт (190 л.с.)' } }
                ],
                note: { en: 'The definitive F10 daily driver — 400 Nm, Euro 6, ZF 8HP, and dramatically improved chain reliability.', de: 'Der perfekte Alltags-F10 — 400 Nm, Euro 6, ZF 8HP und deutlich verbesserte Kettentechnik.', ru: 'Идеальный F10 на каждый день — 400 Н·м, Euro 6, ZF 8HP и крепкий блок.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'The F10 LCI Sweet Spot — Quieter, Cleaner & Far Tougher Than Early N47',
                strengths: ['Redesigned B47 modular block largely resolves the dreaded N47 timing chain anxiety.', 'Smooth Euro 6 compliance with effortless 1,250+ km highway tank range.'],
                watchouts: ['Check BMW EGR cooler safety recall completion to prevent coolant leaks or intake soot.', 'Intake manifold swirl-flap buildup appears on city-only diesels past 130,000 km.'],
                beforeYouBuy: ['Verify the BMW EGR cooler recall invoice is stamped complete.', 'Inspect the exhaust tip for clean metal (no black soot) confirming healthy DPF.', 'Test smooth cold-to-warm shifts on the ZF 8HP automatic.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12–15k km oil changes & fuel filter', cost: '€195–€280', ifIgnored: 'Earlier turbo & chain wear', damageCost: '€1,600+' },
                  { tier: 'yellow', km: '60,000–110,000 km / 3–6 yrs', action: 'ZF 8HP oil/pan service & brake fluid', cost: '€580–€820', ifIgnored: 'Harsh shifts / valve wear', damageCost: '€2,200+' },
                  { tier: 'orange', km: '110,000–155,000 km / 6–9 yrs', action: 'EGR cooler check & intake cleaning', cost: '€420–€780', ifIgnored: 'Soot buildup & limp mode', damageCost: '€1,600+' },
                  { tier: 'orange', km: '150,000–195,000 km / 8–12 yrs', action: 'Crank pulley damper & glow plugs', cost: '€480–€760', ifIgnored: 'Thrown serpentine belt', damageCost: '€1,300+' },
                  { tier: 'orange', km: '190,000–240,000 km / 10–14 yrs', action: 'DPF ash cleaning & NOx/boost sensors', cost: '€650–€1,150', ifIgnored: 'Exhaust backpressure wears turbo', damageCost: '€2,400+' },
                  { tier: 'red', km: '235,000–300,000+ km / 13–16 yrs', action: 'Timing chain & injector flow inspection', cost: '€1,550–€2,350', ifIgnored: 'Chain skip / fuel failure', damageCost: '€4,500+' }
                ]
              },
              de: {
                headline: 'Der F10-LCI-Sweet-Spot — Leiser, sauberer & haltbarer als der frühe N47',
                strengths: ['Neu konstruierter B47-Block entschärft das bekannte N47-Steuerkettenrisiko deutlich.', 'Euro-6-Norm kombiniert mit mühelosen 1.250+ km Reichweite auf der Autobahn.'],
                watchouts: ['Erledigten BMW-Rückruf für den AGR-Kühler unbedingt schriftlich prüfen.', 'Ansaugbrücke verkokt bei viel Kurzstrecke ab ca. 130.000 km.'],
                beforeYouBuy: ['Nachweis über den getauschten AGR-Kühler (BMW-Rückruf) kontrollieren.', 'Auspuffendrohr auf blankes Metall (ohne Ruß) für intakten DPF prüfen.', 'Sanfte Schaltvorgänge der ZF-8HP-Automatik kalt und warm testen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12–15 Tkm & Kraftstofffilter', cost: '195–280 €', ifIgnored: 'Früherer Turbo-/Kettenverschleiß', damageCost: '1.600 €+' },
                  { tier: 'yellow', km: '60.000–110.000 km / 3–6 J.', action: 'ZF-8HP-Ölwanne & Bremsflüssigkeit', cost: '580–820 €', ifIgnored: 'Schaltstöße / Verschleiß', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '110.000–155.000 km / 6–9 J.', action: 'AGR-Kühler-Check & Ansaugung reinigen', cost: '420–780 €', ifIgnored: 'Verkokung & Notlauf', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '150.000–195.000 km / 8–12 J.', action: 'Schwingungsdämpfer & Glühkerzen', cost: '480–760 €', ifIgnored: 'Riemenriss', damageCost: '1.300 €+' },
                  { tier: 'orange', km: '190.000–240.000 km / 10–14 J.', action: 'DPF-Reinigung & Ladedrucksensoren', cost: '650–1.150 €', ifIgnored: 'Gegendruck schadet Turbo', damageCost: '2.400 €+' },
                  { tier: 'red', km: '235.000–300.000+ km / 13–16 J.', action: 'Steuerkette & Injektor-Prüfung', cost: '1.550–2.350 €', ifIgnored: 'Ketten-/Einspritzschaden', damageCost: '4.500 €+' }
                ]
              },
              ru: {
                headline: 'Лучший выбор среди F10 LCI — тише, чище и крепче раннего N47',
                strengths: ['Новый блок B47 в значительной степени решил проблему задней цепи N47.', 'Экологичный Euro 6 и реальные 1 250+ км запаса хода на одном баке.'],
                watchouts: ['Обязательно проверьте выполнение отзывной кампании BMW по охладителю EGR.', 'Впускной коллектор зарастает сажей на городских авто к 130 тыс. км.'],
                beforeYouBuy: ['Убедитесь по документам, что охладитель EGR заменён по отзыву BMW.', 'Осмотрите выхлопную трубу — отсутствие сажи говорит о живом DPF.', 'Проверьте мягкость переключений ZF 8HP на холодную и горячую.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 12–15 тыс. км и топливный фильтр', cost: '€195–280', ifIgnored: 'Ускоренный износ турбины', damageCost: '€1 600+' },
                  { tier: 'yellow', km: '60–110 тыс. км / 3–6 лет', action: 'Масло с поддоном ZF 8HP и тормозная', cost: '€580–820', ifIgnored: 'Толчки и износ АКПП', damageCost: '€2 200+' },
                  { tier: 'orange', km: '110–155 тыс. км / 6–9 лет', action: 'Охладитель EGR и чистка впуска', cost: '€420–780', ifIgnored: 'Нагар и аварийный режим', damageCost: '€1 600+' },
                  { tier: 'orange', km: '150–195 тыс. км / 8–12 лет', action: 'Демпфер коленвала и свечи накала', cost: '€480–760', ifIgnored: 'Обрыв приводного ремня', damageCost: '€1 300+' },
                  { tier: 'orange', km: '190–240 тыс. км / 10–14 лет', action: 'Чистка DPF и датчики наддува', cost: '€650–1 150', ifIgnored: 'Износ турбины от давления', damageCost: '€2 400+' },
                  { tier: 'red', km: '235–300+ тыс. км / 13–16 лет', action: 'Проверка цепи ГРМ и форсунок', cost: '€1 550–2 350', ifIgnored: 'Обрыв цепи / топливная', damageCost: '€4 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 8.0, badges: { en: ['7.7 s 0–100 km/h', '233 km/h Vmax'], de: ['7,7 s 0–100 km/h', '233 km/h Vmax'], ru: ['7,7 s до 100', '233 км/ч'] } },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm', '400 Nm Sweet Spot'], de: ['400 Nm', '400 Nm Sweet-Spot'], ru: ['400 Н·м', '400 Н·м'] } },
          handlingAgility: { score: 7.8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km', '~1,270 km Range'], de: ['5,1–5,9 L/100km', '~1.270 km Reichweite'], ru: ['5,1–5,9 л/100 км', 'Запас ~1 270 км'] } },
          taxInsuranceNorm: { score: 6.7, badges: { en: ['Euro 6', '190 HP Class'], de: ['Euro 6', '190 PS-Klasse'], ru: ['Euro 6', 'Класс 190 л.с.'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Fuel filter, glow plugs & coolant check', de: 'Kraftstofffilter, Glühkerzen & Kühlmittel', ru: 'Топливный фильтр, свечи и антифриз' }, cost: '€240–€380' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & intake soot cleaning', de: 'Schwingungsdämpfer & Ansaugung reinigen', ru: 'Демпфер коленвала и чистка впуска' }, cost: '€540–€860' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'EGR cooler recall / leak check', de: 'AGR-Kühler-Rückruf / Dichtheit', ru: 'Охладитель EGR (отзыв BMW)' }, cost: '€380–€780', risk: { en: 'Coolant leak into intake', de: 'Kühlmittel im Ansaugtrakt', ru: 'Утечка ОЖ во впуск' }, damage: '€2,200–€3,800' },
                { when: { en: '185,000–245,000 km', de: '185.000–245.000 km', ru: '185–245 тыс. км' }, action: { en: 'DPF ash cleaning & boost sensor refresh', de: 'DPF-Reinigung & Ladedrucksensoren', ru: 'Чистка DPF и датчики наддува' }, cost: '€650–€1,150', risk: { en: 'Exhaust backpressure damages turbo', de: 'Gegendruck schädigt Turbo', ru: 'Противодавление убивает турбину' }, damage: '€2,400–€3,600' }
              ]
            }
          },
          depreciationResale: { score: 8.4, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '525d-n57-204',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€13,300',
            specOverrides: { sprint0100: '7.2 s', topSpeed: '236 km/h', realWorldFuel: '5.7–6.7 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Durable GS6 6-MT', 'ZF 8HP Recommended'], de: ['Robuste GS6 6-Gang', 'ZF 8HP empfohlen'], ru: ['Крепкая 6-МКПП', 'Лучше с ZF 8HP'] } },
              accelerationOvertaking: { score: 8.6, badges: { en: ['7.2 s 0–100 km/h', '236 km/h Vmax'], de: ['7,2 s 0–100 km/h', '236 km/h Vmax'], ru: ['7,2 s до 100', '236 км/ч'] } },
              efficiencyFuel: { score: 7.4, badges: { en: ['5.7–6.7 L/100km', '~1,090 km Range'], de: ['5,7–6,7 L/100km', '~1.090 km Reichweite'], ru: ['5,7–6,7 л/100 км', 'Запас ~1 090 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-i6-n57',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 204,
        drivetrain: 'RWD',
        engineBadge: '525d (3.0L N57) • 204 HP',
        engineSubLabel: { en: 'N57D30U0 I6 Turbo-Diesel (03/2010–08/2011) • ZF 8-AT / 6-MT • 450 Nm', de: 'N57D30U0 R6-Turbodiesel (03/2010–08/2011) • ZF 8-AT / 6-Gang • 450 Nm', ru: 'N57D30U0 R6 турбодизель (03/2010–08/2011) • ZF 8-АКПП / 6-МКПП' },
        originalMsrp: { en: '€46,800 New', de: '46.800 € Neu', ru: '€46 800 новый' },
        estUsedPrice: '€14,100',
        perkLabel: { en: 'Relaxed 3.0L I6 • Hidden Gem', de: 'Entspannter 3.0L-R6 • Geheimtipp', ru: 'Спокойный 3.0L R6 • Скрытый хит' },
        remarkablePositives: {
          en: ['Silky 3.0L inline-6 smoothness for four-cylinder cash', 'Under-stressed 204 HP tune spares turbo and bearings', 'Strong 450 Nm torque delivers effortless 7.2s sprint', '1,090 km range and quiet flagship highway poise', '2,000 kg braked towing with zero uphill strain'],
          de: ['Seidige R6-Laufkultur zum Vierzylinder-Preis', 'Entspannte Abstimmung schont Lader und Lager', 'Kräftige 450 Nm sorgen für souveräne 7,2 s', '1.090 km Reichweite und hohe Laufruhe', '2.000 kg Anhängelast ohne jede Anstrengung'],
          ru: ['Бархат рядной шестёрки по цене 4 цилиндров', 'Щадящая прошивка бережёт турбину и вкладыши', 'Уверенные 450 Н·м и 7,2 с до 100 км/ч', 'Запас 1 090 км и образцовая тишина', 'Буксировка прицепа 2 000 кг без напряга']
        },
        notableNegatives: {
          en: ['3.0L diesel annual road tax is steep in Germany', 'Rear N57 timing chain replacement runs €1,850–€2,750', 'EGR cooler recall and HPFP wear must be verified', 'Early 2010–2011 builds only carry Euro 5 rating', 'Slightly heavier nose than 2.0L 520d in tight bends'],
          de: ['Hohe 3,0L-Diesel-Kfz-Steuer in Deutschland', 'Hintere N57-Kette kostet 1.850–2.750 € Wechsel', 'AGR-Rückruf und Hochdruckpumpe prüfen', 'Frühe Baujahre 2010–2011 nur mit Euro 5', 'Etwas schwerere Front als beim 2.0L 520d'],
          ru: ['Высокий ежегодный налог за 3.0L дизель', 'Замена задней цепи N57 стоит €1 850–2 750', 'Проверьте отзыв EGR и состояние ТНВД', 'Ранние 2010–2011 гг. имеют только Euro 5', 'Передок тяжелее, чем у 4-цилиндрового 520d']
        },
        specOverrides: {
          engineName: { en: '525d (3.0L N57)', de: '525d (3.0L N57)', ru: '525d (3.0L N57)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '2,000 kg',
          sprint0100: '7.2 s',
          topSpeed: '236 km/h',
          peakTorque: '450 Nm @ 1,750 rpm',
          passingPunch: { en: 'Silky · 450 Nm I6 Surge', de: 'Seidig · 450 Nm R6-Zug', ru: 'Бархатная · 450 Н·м R6' },
          realWorldFuel: '5.9–6.9 L/100km',
          tankRange: '70 L (~1,090 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.5,
            badges: { en: ['Detuned 3.0L N57', '450 Nm · Smooth I6'], de: ['Gedrosselter N57', '450 Nm · Seidiger R6'], ru: ['Щадящий N57', '450 Н·м · Тихий R6'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Turbo-Diesel (N57D30U0)', de: '3.0L R6 Turbodiesel (N57D30U0)', ru: '3.0L R6 турбодизель (N57D30U0)' } },
                  { k: 'displacement', v: '2,993 cc' },
                  { k: 'output', v: { en: '150 kW (204 HP)', de: '150 kW (204 PS)', ru: '150 кВт (204 л.с.)' } }
                ],
                note: { en: 'Hidden gem of early F10s: relaxed 204 HP straight-six N57 with 450 Nm and less thermal stress than 530d.', de: 'Geheimtipp der frühen F10: entspannter 204-PS-R6 mit 450 Nm und weniger Thermolast.', ru: 'Скрытый хит ранних F10: спокойный R6 на 204 л.с. и 450 Н·м.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Iconic 3.0L Inline-6 Autobahn Express — Respect Oil Intervals & EGR Recall',
                strengths: ['Silky straight-six refinement with massive torque and 1,000+ km motorway legs.', 'Ideal pairing with BMW’s ZF 8HP70 8-speed automatic for effortless long trips.'],
                watchouts: ['Rear timing chain, main bearings, and high-pressure pump need strict 10–15k km oil changes.', 'Verify EGR cooler safety recall and inspect crank pulley damper on high-mileage cars.'],
                beforeYouBuy: ['Listen dead cold for any chain rattle at the firewall side of the engine block.', 'Confirm stamped 10–15k km oil history, fuel filter records, and EGR cooler recall.', 'Inspect underbody for ZF pan seepage or differential seal weeping.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '10–15k km oil changes & fuel filter', cost: '€240–€340', ifIgnored: 'Bearing & chain wear', damageCost: '€2,600+' },
                  { tier: 'yellow', km: '60,000–120,000 km / 3–6 yrs', action: 'ZF 8HP fluid/pan & glow plug module', cost: '€580–€880', ifIgnored: 'Rough shifts / cold-start fault', damageCost: '€2,200+' },
                  { tier: 'orange', km: '120,000–170,000 km / 6–9 yrs', action: 'EGR cooler check & crank pulley damper', cost: '€480–€820', ifIgnored: 'Coolant leak / thrown belt', damageCost: '€1,900+' },
                  { tier: 'red', km: '170,000–215,000 km / 8–12 yrs', action: 'Preventive N57 rear timing chain kit', cost: '€1,850–€2,750', ifIgnored: 'Chain snap wrecks I6 block', damageCost: '€5,800–€8,500' },
                  { tier: 'orange', km: '205,000–245,000 km / 10–14 yrs', action: 'DPF ash cleaning & turbo seal check', cost: '€780–€1,450', ifIgnored: 'Backpressure wears turbo', damageCost: '€2,400+' },
                  { tier: 'red', km: '245,000–300,000+ km / 12–16 yrs', action: 'HPFP & injector flow inspection', cost: '€1,200–€2,400', ifIgnored: 'Metal filings ruin fuel rail', damageCost: '€4,800–€6,800' }
                ]
              },
              de: {
                headline: 'Legendärer 3.0L-R6-Diesel — Ölwechsel, Kette & AGR-Rückruf beachten',
                strengths: ['Seidige Sechszylinder-Laufkultur mit wuchtigem Durchzug und 1.000+ km Reichweite.', 'Traumpaarung mit der ZF-8HP70-Automatik für entspannte Langstrecken.'],
                watchouts: ['Hintere Steuerkette, Hauptlager und Hochdruckpumpe verlangen 10–15 Tkm-Ölwechsel.', 'AGR-Kühler-Rückruf und Schwingungsdämpfer an der Kurbelwelle prüfen.'],
                beforeYouBuy: ['Kaltstart hinten am Block auf Kettengeräusche abhören.', 'Belege für 10–15 Tkm-Ölwechsel, Kraftstofffilter und AGR-Rückruf einsehen.', 'Unterboden auf Schwitzen an der ZF-Ölwanne und am Differenzial prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 10–15 Tkm & Filter', cost: '240–340 €', ifIgnored: 'Lager-/Kettenverschleiß', damageCost: '2.600 €+' },
                  { tier: 'yellow', km: '60.000–120.000 km / 3–6 J.', action: 'ZF-8HP-Ölwanne & Glühsteuergerät', cost: '580–880 €', ifIgnored: 'Schaltstöße / Startfehler', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '120.000–170.000 km / 6–9 J.', action: 'AGR-Kühler & Schwingungsdämpfer', cost: '480–820 €', ifIgnored: 'Leckage / Riemenriss', damageCost: '1.900 €+' },
                  { tier: 'red', km: '170.000–215.000 km / 8–12 J.', action: 'N57-Steuerkettensatz hinten', cost: '1.850–2.750 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '5.800–8.500 €' },
                  { tier: 'orange', km: '205.000–245.000 km / 10–14 J.', action: 'DPF-Reinigung & Turbo-Check', cost: '780–1.450 €', ifIgnored: 'Hitzeschaden am Lader', damageCost: '2.400 €+' },
                  { tier: 'red', km: '245.000–300.000+ km / 12–16 J.', action: 'Hochdruckpumpe & Injektor-Test', cost: '1.200–2.400 €', ifIgnored: 'Späne im System', damageCost: '4.800–6.800 €' }
                ]
              },
              ru: {
                headline: 'Знаменитый 3.0L R6 дизель — следите за маслом, цепью и EGR',
                strengths: ['Бархатный ход рядной шестёрки с мощной тягой и запасом хода 1 000+ км.', 'Идеальное сочетание с 8-ступенчатым автоматом ZF 8HP70.'],
                watchouts: ['Задняя цепь, коренные вкладыши и ТНВД требуют замены масла раз в 10–15 тыс. км.', 'Проверьте отзыв BMW по охладителю EGR и демпфер коленвала.'],
                beforeYouBuy: ['На холодную послушайте заднюю часть мотора на предмет шелеста цепи.', 'Сверьте историю замен масла (10–15 тыс. км), фильтров и отзыва по EGR.', 'Осмотрите поддон АКПП ZF и редуктор на предмет течей.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 10–15 тыс. км и фильтр', cost: '€240–340', ifIgnored: 'Износ цепи и вкладышей', damageCost: '€2 600+' },
                  { tier: 'yellow', km: '60–120 тыс. км / 3–6 лет', action: 'Масло ZF 8HP и блок свечей накала', cost: '€580–880', ifIgnored: 'Толчки АКПП / плохой пуск', damageCost: '€2 200+' },
                  { tier: 'orange', km: '120–170 тыс. км / 6–9 лет', action: 'Охладитель EGR и демпфер коленвала', cost: '€480–820', ifIgnored: 'Утечка ОЖ / обрыв ремня', damageCost: '€1 900+' },
                  { tier: 'red', km: '170–215 тыс. км / 8–12 лет', action: 'Замена задних цепей ГРМ N57', cost: '€1 850–2 750', ifIgnored: 'Обрыв цепи', damageCost: '€5 800–8 500' },
                  { tier: 'orange', km: '205–245 тыс. км / 10–14 лет', action: 'Чистка DPF и проверка турбины', cost: '€780–1 450', ifIgnored: 'Износ турбины', damageCost: '€2 400+' },
                  { tier: 'red', km: '245–300+ тыс. км / 12–16 лет', action: 'Диагностика ТНВД и форсунок', cost: '€1 200–2 400', ifIgnored: 'Стружка в топливной', damageCost: '€4 800–6 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 9, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 8.4, badges: { en: ['7.2 s 0–100 km/h', '236 km/h Vmax'], de: ['7,2 s 0–100 km/h', '236 km/h Vmax'], ru: ['7,2 s до 100', '236 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['450 Nm', '450 Nm I6 Surge'], de: ['450 Nm', '450 Nm R6-Zug'], ru: ['450 Н·м', '450 Н·м R6'] } },
          handlingAgility: { score: 7.8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 7.2, badges: { en: ['5.9–6.9 L/100km', '~1,090 km Range'], de: ['5,9–6,9 L/100km', '~1.090 km Reichweite'], ru: ['5,9–6,9 л/100 км', 'Запас ~1 090 км'] } },
          taxInsuranceNorm: { score: 4.5, badges: { en: ['Euro 5', '204 HP Class'], de: ['Euro 5', '204 PS-Klasse'], ru: ['Euro 5', 'Класс 204 л.с.'] } },
          maintenanceRepairCosts: {
            score: 7.0,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Fuel filter, glow plugs & module', de: 'Kraftstofffilter, Glühkerzen & Steuergerät', ru: 'Топливный фильтр, свечи и блок накала' }, cost: '€320–€520' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & intake cleaning', de: 'Schwingungsdämpfer & Ansaugung', ru: 'Демпфер коленвала и чистка впуска' }, cost: '€600–€950' }
              ],
              critical: [
                { when: { en: '170,000–215,000 km', de: '170.000–215.000 km', ru: '170–215 тыс. км' }, action: { en: 'N57 rear timing chain kit', de: 'N57 Steuerkettensatz hinten', ru: 'Замена задней цепи ГРМ N57' }, cost: '€1,850–€2,750', risk: { en: 'Chain snap ruins I6 engine', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи и гибель мотора' }, damage: '€5,800–€8,500' },
                { when: { en: '190,000–250,000 km', de: '190.000–250.000 km', ru: '190–250 тыс. км' }, action: { en: 'HPFP & EGR cooler replacement', de: 'Hochdruckpumpe & AGR-Kühler', ru: 'ТНВД и охладитель EGR' }, cost: '€1,200–€2,400', risk: { en: 'Metal shavings ruin 6 injectors', de: 'Späne zerstören alle 6 Injektoren', ru: 'Стружка убивает все 6 форсунок' }, damage: '€4,800–€6,800' }
              ]
            }
          },
          depreciationResale: { score: 8.1, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '525d-n47-218',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€13,800',
            specOverrides: { sprint0100: '7.0 s', topSpeed: '243 km/h', realWorldFuel: '5.3–6.2 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Durable GS6 6-MT', 'ZF 8HP Recommended'], de: ['Robuste GS6 6-Gang', 'ZF 8HP empfohlen'], ru: ['Крепкая 6-МКПП', 'Лучше с ZF 8HP'] } },
              accelerationOvertaking: { score: 8.8, badges: { en: ['7.0 s 0–100 km/h', '243 km/h Vmax'], de: ['7,0 s 0–100 km/h', '243 km/h Vmax'], ru: ['7,0 s до 100', '243 км/ч'] } },
              efficiencyFuel: { score: 7.9, badges: { en: ['5.3–6.2 L/100km', '~1,185 km Range'], de: ['5,3–6,2 L/100km', '~1.185 km Reichweite'], ru: ['5,3–6,2 л/100 км', 'Запас ~1 185 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-i4-n47',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 218,
        drivetrain: 'RWD',
        engineBadge: '525d (2.0L BiTurbo N47) • 218 HP',
        engineSubLabel: { en: 'N47D20D BiTurbo I4 (09/2011–02/2017) • ZF 8-AT / 6-MT • 450 Nm', de: 'N47D20D Biturbo-R4 (09/2011–02/2017) • ZF 8-AT / 6-Gang • 450 Nm', ru: 'N47D20D битурбо R4 (09/2011–02/2017) • ZF 8-АКПП / 6-МКПП' },
        originalMsrp: { en: '€47,200 New', de: '47.200 € Neu', ru: '€47 200 новый' },
        estUsedPrice: '€14,600',
        perkLabel: { en: '450 Nm BiTurbo • 2.0L Tax', de: '450 Nm Biturbo • 2,0L-Steuer', ru: '450 Н·м битурбо • Налог 2.0L' },
        remarkablePositives: {
          en: ['Punchy 6.9s sprint and 243 km/h from just 2.0L', 'Saves noticeably on annual tax vs. 3.0L 530d', 'Instant sequential twin-turbo response from 1,500 rpm', 'Real 5.5–6.4 L/100km yields 1,185 km tank range', 'Lighter front end than 6-cylinder diesel rivals'],
          de: ['Flotte 6,9 s und 243 km/h aus nur 2,0 Litern', 'Spart spürbar Kfz-Steuer gegenüber dem 530d', 'Sofortiger Biturbo-Druck schon ab 1.500/min', '5,5–6,4 L/100km sichern 1.185 km Reichweite', 'Leichtere Front als bei den R6-Diesel-Brüdern'],
          ru: ['Быстрые 6,9 с и 243 км/ч всего с 2.0L', 'Заметно дешевле по налогу, чем 530d', 'Моментальный отклик двух турбин с 1 500 об/мин', 'Расход 5,5–6,4 л/100 км и запас 1 185 км', 'Лёгкий передок по сравнению с R6 дизелями']
        },
        notableNegatives: {
          en: ['Higher stress on rear N47 chain & twin-turbo seals', 'Complex vacuum actuator & boost-hose plumbing', 'Lacks the smooth straight-six note of the 525d/530d N57', 'Never replaced by B47 in the F10 generation', 'EGR cooler and DPF hate short city commutes'],
          de: ['Höhere Last auf hinterer Kette und Biturbo-Ladern', 'Komplexe Unterdruckdosen und Ladeluftschläuche', 'Ohne samtigen R6-Klang des alten 525d/530d', 'Wurde im F10 nie auf B47 umgestellt', 'AGR-Kühler und DPF mögen keine Kurzstrecken'],
          ru: ['Выше нагрузка на цепь N47 и две турбины', 'Сложная вакуумная система управления наддувом', 'Нет бархатного звука рядной шестёрки N57', 'В поколении F10 так и не получил блок B47', 'EGR и DPF страдают от коротких поездок']
        },
        specOverrides: {
          engineName: { en: '525d (2.0L BiTurbo N47)', de: '525d (2.0L BiTurbo N47)', ru: '525d (2.0L BiTurbo N47)' },
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          towingBraked: '2,000 kg',
          sprint0100: '6.9 s',
          topSpeed: '243 km/h',
          peakTorque: '450 Nm @ 1,500 rpm',
          passingPunch: { en: 'Instant · 450 Nm BiTurbo', de: 'Sofort · 450 Nm Biturbo', ru: 'Мгновенная · 450 Н·м битурбо' },
          realWorldFuel: '5.5–6.4 L/100km',
          tankRange: '70 L (~1,185 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 5.8,
            badges: { en: ['BiTurbo N47 Check', '450 Nm · 2.0L Tax'], de: ['Biturbo-N47 prüfen', '450 Nm · 2.0L-Steuer'], ru: ['Проверь битурбо N47', '450 Н·м · 2.0L налог'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Sequential BiTurbo (N47D20D)', de: '2.0L R4 Stufen-Biturbo Diesel (N47D20D)', ru: '2.0L R4 последовательный битурбо (N47D20D)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '160 kW (218 HP)', de: '160 kW (218 PS)', ru: '160 кВт (218 л.с.)' } }
                ],
                note: { en: 'Fast 6.9s 2.0L diesel with 450 Nm — heavier upkeep than 520d due to twin turbos and N47 chain layout.', de: 'Schneller 2.0L-Diesel mit 450 Nm — teurer im Unterhalt als 520d wegen Biturbo und Kette.', ru: 'Быстрый 2.0L дизель на 450 Н·м — сложнее и дороже 520d из-за двух турбин и цепи.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Efficient N47 Diesel — Firewall Timing Chain Is the Key Inspection Item',
                strengths: ['Strong diesel torque delivers effortless highway cruising with ~5.5–6.2 L/100km.', 'Huge European parts supply and economical independent specialist maintenance.'],
                watchouts: ['Rear-mounted N47 timing chain sits against the firewall and requires gearbox/engine removal.', 'BiTurbo 525d adds extra vacuum actuators and higher turbo complexity.'],
                beforeYouBuy: ['Listen cold near the rear of the block for rhythmic metallic chain scraping.', 'Verify invoices for updated timing chain guides or strict 12–15k km oil changes.', 'Check exhaust tip for soot confirming healthy particulate filter.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12–15k km oil changes & fuel filter', cost: '€185–€260', ifIgnored: 'Faster chain guide wear', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '60,000–110,000 km / 3–6 yrs', action: 'ZF 8HP pan/fluid & glow plugs', cost: '€580–€820', ifIgnored: 'Harsh shifts & cold-start issues', damageCost: '€1,800+' },
                  { tier: 'orange', km: '110,000–150,000 km / 6–9 yrs', action: 'EGR cooler check & intake cleaning', cost: '€340–€620', ifIgnored: 'Soot buildup & limp mode', damageCost: '€1,200+' },
                  { tier: 'red', km: '145,000–190,000 km / 8–12 yrs', action: 'Preventive N47 rear timing chain kit', cost: '€1,550–€2,450', ifIgnored: 'Snapped chain wrecks valves', damageCost: '€4,500–€6,500' },
                  { tier: 'orange', km: '185,000–225,000 km / 10–14 yrs', action: 'DPF ash cleaning & crank pulley damper', cost: '€780–€1,280', ifIgnored: 'Backpressure & thrown belt', damageCost: '€2,400+' },
                  { tier: 'red', km: '220,000–265,000+ km / 12–16 yrs', action: 'Turbo cartridge & HPFP inspection', cost: '€1,050–€1,950', ifIgnored: 'Metal filings in fuel rail', damageCost: '€3,600+' }
                ]
              },
              de: {
                headline: 'Sparsamer N47-Diesel — Hintere Steuerkette entscheidet über den Kauf',
                strengths: ['Kräftiges Diesel-Drehmoment für entspannte Langstrecken um 5,5–6,2 L/100km.', 'Riesiges Ersatzteilangebot und günstige freie BMW-Werkstätten.'],
                watchouts: ['Spritzwandseitige N47-Steuerkette erfordert beim Tausch den Ausbau von Getriebe oder Motor.', 'Im BiTurbo-525d erhöhen zusätzliche Unterdruckdosen und der zweite Lader die Komplexität.'],
                beforeYouBuy: ['Kaltstart hinten am Block auf metallisches Schaben der Kette abhören.', 'Rechnungen für Steuerkettenwechsel oder kurze 12–15 Tkm-Ölwechsel verlangen.', 'Endrohr auf Rußfreiheit prüfen (intakter DPF).'],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12–15 Tkm & Kraftstofffilter', cost: '185–260 €', ifIgnored: 'Schneller Kettenverschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '60.000–110.000 km / 3–6 J.', action: 'ZF-8HP-Ölwanne & Glühkerzen', cost: '580–820 €', ifIgnored: 'Schaltstöße & Startprobleme', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '110.000–150.000 km / 6–9 J.', action: 'AGR-Kühler & Ansaugung reinigen', cost: '340–620 €', ifIgnored: 'Verkokung & Notlauf', damageCost: '1.200 €+' },
                  { tier: 'red', km: '145.000–190.000 km / 8–12 J.', action: 'N47-Steuerkettensatz hinten', cost: '1.550–2.450 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '4.500–6.500 €' },
                  { tier: 'orange', km: '185.000–225.000 km / 10–14 J.', action: 'DPF-Reinigung & Schwingungsdämpfer', cost: '780–1.280 €', ifIgnored: 'Gegendruck / Riemenriss', damageCost: '2.400 €+' },
                  { tier: 'red', km: '220.000–265.000+ km / 12–16 J.', action: 'Turbo & Hochdruckpumpe prüfen', cost: '1.050–1.950 €', ifIgnored: 'Späne im System', damageCost: '3.600 €+' }
                ]
              },
              ru: {
                headline: 'Экономичный дизель N47 — всё решает состояние задней цепи ГРМ',
                strengths: ['Хорошая тяга для трассы при расходе около 5,5–6,2 л/100 км.', 'Огромный рынок запчастей и доступное обслуживание в профильных сервисах.'],
                watchouts: ['Задняя цепь ГРМ у моторного щита требует снятия КПП или мотора при замене.', 'В 525d BiTurbo добавляются вакуумные актуаторы и вторая турбина.'],
                beforeYouBuy: ['На холодную послушайте заднюю часть мотора на предмет шелеста цепи.', 'Спросите чеки на замену цепи или частые замены масла (12–15 тыс. км).', 'Проверьте чистоту выхлопной трубы (DPF).'],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 12–15 тыс. км и фильтр', cost: '€185–260', ifIgnored: 'Износ цепи ГРМ', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '60–110 тыс. км / 3–6 лет', action: 'Масло ZF 8HP и свечи накала', cost: '€580–820', ifIgnored: 'Толчки АКПП / плохой пуск', damageCost: '€1 800+' },
                  { tier: 'orange', km: '110–150 тыс. км / 6–9 лет', action: 'Охладитель EGR и чистка впуска', cost: '€340–620', ifIgnored: 'Нагар / аварийный режим', damageCost: '€1 200+' },
                  { tier: 'red', km: '145–190 тыс. км / 8–12 лет', action: 'Замена задних цепей ГРМ N47', cost: '€1 550–2 450', ifIgnored: 'Обрыв цепи', damageCost: '€4 500–6 500' },
                  { tier: 'orange', km: '185–225 тыс. км / 10–14 лет', action: 'Чистка DPF и демпфер коленвала', cost: '€780–1 280', ifIgnored: 'Перегрев / обрыв ремня', damageCost: '€2 400+' },
                  { tier: 'red', km: '220–265+ тыс. км / 12–16 лет', action: 'Ревизия турбины и ТНВД', cost: '€1 050–1 950', ifIgnored: 'Стружка в топливной', damageCost: '€3 600+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 8.6, badges: { en: ['6.9 s 0–100 km/h', '243 km/h Vmax'], de: ['6,9 s 0–100 km/h', '243 km/h Vmax'], ru: ['6,9 s до 100', '243 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['450 Nm', '450 Nm BiTurbo'], de: ['450 Nm', '450 Nm Biturbo'], ru: ['450 Н·м', '450 Н·м битурбо'] } },
          handlingAgility: { score: 7.8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 7.6, badges: { en: ['5.5–6.4 L/100km', '~1,185 km Range'], de: ['5,5–6,4 L/100km', '~1.185 km Reichweite'], ru: ['5,5–6,4 л/100 км', 'Запас ~1 185 км'] } },
          taxInsuranceNorm: { score: 6.2, badges: { en: ['Euro 6', '218 HP Class'], de: ['Euro 6', '218 PS-Klasse'], ru: ['Euro 6', 'Класс 218 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.2,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Fuel filter, crankcase breather & coolant', de: 'Kraftstofffilter, Entlüftung & Kühlmittel', ru: 'Топливный фильтр, сапун и антифриз' }, cost: '€220–€360' },
                { when: { en: '110,000 km / 6 yrs', de: '110.000 km / 6 Jahre', ru: '110 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & serpentine belt', de: 'Schwingungsdämpfer & Riemen', ru: 'Демпфер коленвала и ремень' }, cost: '€450–€720' }
              ],
              critical: [
                { when: { en: '145,000–190,000 km', de: '145.000–190.000 km', ru: '145–190 тыс. км' }, action: { en: 'N47 rear timing chain kit', de: 'N47 Steuerkettensatz hinten', ru: 'Замена задней цепи ГРМ N47' }, cost: '€1,550–€2,450', risk: { en: 'Chain snap destroys valves', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи и клапаны' }, damage: '€4,500–€6,500' },
                { when: { en: '165,000–225,000 km', de: '165.000–225.000 km', ru: '165–225 тыс. км' }, action: { en: 'DPF cleaning & EGR cooler', de: 'DPF-Reinigung & AGR-Kühler', ru: 'Чистка DPF и охладитель EGR' }, cost: '€520–€980', risk: { en: 'Backpressure wears turbo', de: 'Gegendruck schädigt Turbo', ru: 'Противодавление убивает турбину' }, damage: '€1,900–€2,900' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '530d-n57-245',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€14,400',
            specOverrides: { sprint0100: '6.3 s', topSpeed: '250 km/h', realWorldFuel: '5.9–6.9 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Durable GS6 6-MT', 'ZF 8HP Recommended'], de: ['Robuste GS6 6-Gang', 'ZF 8HP empfohlen'], ru: ['Крепкая 6-МКПП', 'Лучше с ZF 8HP'] } },
              accelerationOvertaking: { score: 9.3, badges: { en: ['6.3 s 0–100 km/h', '250 km/h Vmax'], de: ['6,3 s 0–100 km/h', '250 km/h Vmax'], ru: ['6,3 s до 100', '250 км/ч'] } },
              efficiencyFuel: { score: 7.2, badges: { en: ['5.9–6.9 L/100km', '~1,060 km Range'], de: ['5,9–6,9 L/100km', '~1.060 km Reichweite'], ru: ['5,9–6,9 л/100 км', 'Запас ~1 060 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-i6-n57',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 245,
        drivetrain: 'RWD',
        engineBadge: '530d (3.0L N57) • 245 HP',
        engineSubLabel: { en: 'N57D30O0 I6 Turbo-Diesel (03/2010–08/2011) • ZF 8-AT / 6-MT • 540 Nm', de: 'N57D30O0 R6-Turbodiesel (03/2010–08/2011) • ZF 8-AT / 6-Gang • 540 Nm', ru: 'N57D30O0 R6 турбодизель (03/2010–08/2011) • ZF 8-АКПП / 6-МКПП' },
        originalMsrp: { en: '€49,300 New', de: '49.300 € Neu', ru: '€49 300 новый' },
        estUsedPrice: '€15,200',
        perkLabel: { en: '540 Nm Autobahn Icon • 6.3s', de: '540 Nm Autobahn-Ikone • 6,3 s', ru: 'Икона автобана 540 Н·м • 6,3 с' },
        remarkablePositives: {
          en: ['Effortless 540 Nm straight-six thrust hits 250 km/h', 'Frugal 6.1–7.1 L/100km yields 1,060 km range', 'Whisper-quiet cruising at 160–200 km/h all day', '2,000 kg braked towing with zero gradient strain', 'Strong enthusiast and export resale demand'],
          de: ['Wuchtige 540 Nm beschleunigen souverän auf 250', 'Sparsame 6,1–7,1 L/100km (1.060 km Reichweite)', 'Flüsterleises Reisetempo bei 160–200 km/h', '2.000 kg Zuglast auch auf Passstraßen mühelos', 'Sehr hohe Nachfrage und stabiler Restwert'],
          ru: ['Мощные 540 Н·м легко разгоняют до 250 км/ч', 'Реальные 6,1–7,1 л/100 км и запас 1 060 км', 'Тишина и покой на скорости 160–200 км/ч', 'Буксировка 2 000 кг без малейшего напряга', 'Отличная ликвидность и спрос на рынке']
        },
        notableNegatives: {
          en: ['Rear N57 timing chain replacement costs €1,850–€2,750', 'Steep 3.0L diesel annual tax and insurance costs', 'Early 2010–2011 models carry Euro 5 status only', 'HPFP and EGR cooler require preventive inspection', 'Noticeably heavier nose than 4-cyl models'],
          de: ['Hintere N57-Steuerkette kostet 1.850–2.750 €', 'Hohe Kfz-Steuer und Versicherung für 3,0L-Diesel', 'Baujahre 2010–2011 nur mit Euro-5-Norm', 'Hochdruckpumpe und AGR-Kühler prüfen lassen', 'Schwerere Vorderachse als bei 4-Zylindern'],
          ru: ['Замена задней цепи N57 стоит €1 850–2 750', 'Высокие налог и страховка за 3.0L дизель', 'Ранние 2010–2011 гг. только Euro 5', 'ТНВД и охладитель EGR требуют контроля', 'Тяжелее передок, чем у 4-цилиндровых версий']
        },
        specOverrides: {
          engineName: { en: '530d (3.0L N57)', de: '530d (3.0L N57)', ru: '530d (3.0L N57)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '2,000 kg',
          sprint0100: '6.3 s',
          topSpeed: '250 km/h',
          peakTorque: '540 Nm @ 1,750 rpm',
          passingPunch: { en: 'Mighty · 540 Nm Autobahn Wave', de: 'Wuchtig · 540 Nm Autobahn-Schub', ru: 'Мощнейшая · 540 Н·м' },
          realWorldFuel: '6.1–7.1 L/100km',
          tankRange: '70 L (~1,060 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['Iconic 540 Nm I6', 'Rear Chain Check'], de: ['Legendärer 540-Nm-R6', 'Hintere Kette prüfen'], ru: ['Легендарный R6 540 Н·м', 'Проверь цепь ГРМ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Turbo-Diesel (N57D30O0)', de: '3.0L R6 Turbodiesel (N57D30O0)', ru: '3.0L R6 турбодизель (N57D30O0)' } },
                  { k: 'displacement', v: '2,993 cc' },
                  { k: 'output', v: { en: '180 kW (245 HP)', de: '180 kW (245 PS)', ru: '180 кВт (245 л.с.)' } }
                ],
                note: { en: 'The classic Autobahn benchmark: silky 245 HP straight-six with 540 Nm and effortless ZF 8HP poise.', de: 'Der klassische Autobahn-Maßstab: seidiger 245-PS-R6 mit 540 Nm und ZF 8HP.', ru: 'Классика автобанов: 245 л.с., 540 Н·м и плавная ZF 8HP.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Iconic 3.0L Inline-6 Autobahn Express — Respect Oil Intervals & EGR Recall',
                strengths: ['Silky straight-six refinement with massive torque and 1,000+ km motorway legs.', 'Ideal pairing with BMW’s ZF 8HP70 8-speed automatic for effortless long trips.'],
                watchouts: ['Rear timing chain, main bearings, and high-pressure pump need strict 10–15k km oil changes.', 'Verify EGR cooler safety recall and inspect crank pulley damper on high-mileage cars.'],
                beforeYouBuy: ['Listen dead cold for any chain rattle at the firewall side of the engine block.', 'Confirm stamped 10–15k km oil history, fuel filter records, and EGR cooler recall.', 'Inspect underbody for ZF pan seepage or differential seal weeping.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '10–15k km oil changes & fuel filter', cost: '€240–€340', ifIgnored: 'Bearing & chain wear', damageCost: '€2,600+' },
                  { tier: 'yellow', km: '60,000–120,000 km / 3–6 yrs', action: 'ZF 8HP fluid/pan & glow plug module', cost: '€580–€880', ifIgnored: 'Rough shifts / cold-start fault', damageCost: '€2,200+' },
                  { tier: 'orange', km: '120,000–170,000 km / 6–9 yrs', action: 'EGR cooler check & crank pulley damper', cost: '€480–€820', ifIgnored: 'Coolant leak / thrown belt', damageCost: '€1,900+' },
                  { tier: 'red', km: '170,000–215,000 km / 8–12 yrs', action: 'Preventive N57 rear timing chain kit', cost: '€1,850–€2,750', ifIgnored: 'Chain snap wrecks I6 block', damageCost: '€5,800–€8,500' },
                  { tier: 'orange', km: '205,000–245,000 km / 10–14 yrs', action: 'DPF ash cleaning & turbo seal check', cost: '€780–€1,450', ifIgnored: 'Backpressure wears turbo', damageCost: '€2,400+' },
                  { tier: 'red', km: '245,000–300,000+ km / 12–16 yrs', action: 'HPFP & injector flow inspection', cost: '€1,200–€2,400', ifIgnored: 'Metal filings ruin fuel rail', damageCost: '€4,800–€6,800' }
                ]
              },
              de: {
                headline: 'Legendärer 3.0L-R6-Diesel — Ölwechsel, Kette & AGR-Rückruf beachten',
                strengths: ['Seidige Sechszylinder-Laufkultur mit wuchtigem Durchzug und 1.000+ km Reichweite.', 'Traumpaarung mit der ZF-8HP70-Automatik für entspannte Langstrecken.'],
                watchouts: ['Hintere Steuerkette, Hauptlager und Hochdruckpumpe verlangen 10–15 Tkm-Ölwechsel.', 'AGR-Kühler-Rückruf und Schwingungsdämpfer an der Kurbelwelle prüfen.'],
                beforeYouBuy: ['Kaltstart hinten am Block auf Kettengeräusche abhören.', 'Belege für 10–15 Tkm-Ölwechsel, Kraftstofffilter und AGR-Rückruf einsehen.', 'Unterboden auf Schwitzen an der ZF-Ölwanne und am Differenzial prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 10–15 Tkm & Filter', cost: '240–340 €', ifIgnored: 'Lager-/Kettenverschleiß', damageCost: '2.600 €+' },
                  { tier: 'yellow', km: '60.000–120.000 km / 3–6 J.', action: 'ZF-8HP-Ölwanne & Glühsteuergerät', cost: '580–880 €', ifIgnored: 'Schaltstöße / Startfehler', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '120.000–170.000 km / 6–9 J.', action: 'AGR-Kühler & Schwingungsdämpfer', cost: '480–820 €', ifIgnored: 'Leckage / Riemenriss', damageCost: '1.900 €+' },
                  { tier: 'red', km: '170.000–215.000 km / 8–12 J.', action: 'N57-Steuerkettensatz hinten', cost: '1.850–2.750 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '5.800–8.500 €' },
                  { tier: 'orange', km: '205.000–245.000 km / 10–14 J.', action: 'DPF-Reinigung & Turbo-Check', cost: '780–1.450 €', ifIgnored: 'Hitzeschaden am Lader', damageCost: '2.400 €+' },
                  { tier: 'red', km: '245.000–300.000+ km / 12–16 J.', action: 'Hochdruckpumpe & Injektor-Test', cost: '1.200–2.400 €', ifIgnored: 'Späne im System', damageCost: '4.800–6.800 €' }
                ]
              },
              ru: {
                headline: 'Знаменитый 3.0L R6 дизель — следите за маслом, цепью и EGR',
                strengths: ['Бархатный ход рядной шестёрки с мощной тягой и запасом хода 1 000+ км.', 'Идеальное сочетание с 8-ступенчатым автоматом ZF 8HP70.'],
                watchouts: ['Задняя цепь, коренные вкладыши и ТНВД требуют замены масла раз в 10–15 тыс. км.', 'Проверьте отзыв BMW по охладителю EGR и демпфер коленвала.'],
                beforeYouBuy: ['На холодную послушайте заднюю часть мотора на предмет шелеста цепи.', 'Сверьте историю замен масла (10–15 тыс. км), фильтров и отзыва по EGR.', 'Осмотрите поддон АКПП ZF и редуктор на предмет течей.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 10–15 тыс. км и фильтр', cost: '€240–340', ifIgnored: 'Износ цепи и вкладышей', damageCost: '€2 600+' },
                  { tier: 'yellow', km: '60–120 тыс. км / 3–6 лет', action: 'Масло ZF 8HP и блок свечей накала', cost: '€580–880', ifIgnored: 'Толчки АКПП / плохой пуск', damageCost: '€2 200+' },
                  { tier: 'orange', km: '120–170 тыс. км / 6–9 лет', action: 'Охладитель EGR и демпфер коленвала', cost: '€480–820', ifIgnored: 'Утечка ОЖ / обрыв ремня', damageCost: '€1 900+' },
                  { tier: 'red', km: '170–215 тыс. км / 8–12 лет', action: 'Замена задних цепей ГРМ N57', cost: '€1 850–2 750', ifIgnored: 'Обрыв цепи', damageCost: '€5 800–8 500' },
                  { tier: 'orange', km: '205–245 тыс. км / 10–14 лет', action: 'Чистка DPF и проверка турбины', cost: '€780–1 450', ifIgnored: 'Износ турбины', damageCost: '€2 400+' },
                  { tier: 'red', km: '245–300+ тыс. км / 12–16 лет', action: 'Диагностика ТНВД и форсунок', cost: '€1 200–2 400', ifIgnored: 'Стружка в топливной', damageCost: '€4 800–6 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 9, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 9.1, badges: { en: ['6.3 s 0–100 km/h', '250 km/h Vmax'], de: ['6,3 s 0–100 km/h', '250 km/h Vmax'], ru: ['6,3 s до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['540 Nm', '540 Nm Autobahn Wave'], de: ['540 Nm', '540 Nm Autobahn-Schub'], ru: ['540 Н·м', '540 Н·м'] } },
          handlingAgility: { score: 7.8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 7, badges: { en: ['6.1–7.1 L/100km', '~1,060 km Range'], de: ['6,1–7,1 L/100km', '~1.060 km Reichweite'], ru: ['6,1–7,1 л/100 км', 'Запас ~1 060 км'] } },
          taxInsuranceNorm: { score: 4.3, badges: { en: ['Euro 5', '245 HP Class'], de: ['Euro 5', '245 PS-Klasse'], ru: ['Euro 5', 'Класс 245 л.с.'] } },
          maintenanceRepairCosts: {
            score: 7.0,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Fuel filter, glow plugs & module', de: 'Kraftstofffilter, Glühkerzen & Steuergerät', ru: 'Топливный фильтр, свечи и блок накала' }, cost: '€320–€520' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & intake cleaning', de: 'Schwingungsdämpfer & Ansaugung', ru: 'Демпфер коленвала и чистка впуска' }, cost: '€600–€950' }
              ],
              critical: [
                { when: { en: '170,000–215,000 km', de: '170.000–215.000 km', ru: '170–215 тыс. км' }, action: { en: 'N57 rear timing chain kit', de: 'N57 Steuerkettensatz hinten', ru: 'Замена задней цепи ГРМ N57' }, cost: '€1,850–€2,750', risk: { en: 'Chain snap ruins I6 engine', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи и гибель мотора' }, damage: '€5,800–€8,500' },
                { when: { en: '190,000–250,000 km', de: '190.000–250.000 km', ru: '190–250 тыс. км' }, action: { en: 'HPFP & EGR cooler replacement', de: 'Hochdruckpumpe & AGR-Kühler', ru: 'ТНВД и охладитель EGR' }, cost: '€1,200–€2,400', risk: { en: 'Metal shavings ruin 6 injectors', de: 'Späne zerstören alle 6 Injektoren', ru: 'Стружка убивает все 6 форсунок' }, damage: '€4,800–€6,800' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '530d-n57-258',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true }
        ],
        buyerFitGroup: 'diesel-i6-n57',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 258,
        drivetrain: 'RWD',
        engineBadge: '530d (3.0L N57) • 258 HP',
        engineSubLabel: { en: 'N57D30O1 I6 Turbo-Diesel (09/2011–02/2017) • ZF 8-AT • 560 Nm', de: 'N57D30O1 R6-Turbodiesel (09/2011–02/2017) • ZF 8-AT • 560 Nm', ru: 'N57D30O1 R6 турбодизель (09/2011–02/2017) • ZF 8-АКПП' },
        originalMsrp: { en: '€52,300 New', de: '52.300 € Neu', ru: '€52 300 новый' },
        estUsedPrice: '€18,400',
        perkLabel: { en: 'Ultimate F10 • 560 Nm • Euro 6', de: 'Bester F10 • 560 Nm • Euro 6', ru: 'Идеальный F10 • 560 Н·м' },
        remarkablePositives: {
          en: ['Blistering 5.8s sprint paired with 1,090 km legs', 'Silky 560 Nm from 1,500 rpm with Euro 6 compliance', 'ZF 8HP70 automatic delivers perfection in all modes', 'Class-leading executive cabin noise and highway poise', 'Blue-chip German resale value among F10 diesels'],
          de: ['Rasante 5,8 s kombiniert mit 1.090 km Reichweite', 'Seidige 560 Nm ab 1.500/min mit Euro-6-Norm', 'ZF 8HP70 schaltet in jedem Modus absolut perfekt', 'Top-Geräuschkomfort und ruhiger Autobahn-Lauf', 'Spitzen-Werterhalt unter allen F10-Dieseln'],
          ru: ['Быстрые 5,8 с и 1 090 км на одном баке', 'Бархатные 560 Н·м с 1 500 об/мин и Euro 6', 'ZF 8HP70 безупречна во всех режимах', 'Эталонная шумоизоляция и стабильность на трассе', 'Лучшая ликвидность среди дизельных F10']
        },
        notableNegatives: {
          en: ['Rear N57 timing chain replacement costs €1,850–€2,750', 'High 3.0L diesel annual tax and insurance bracket', 'Clean low-mileage LCI examples command strong cash', 'Verify EGR cooler safety recall and AdBlue pump', 'Short city trips clog DPF and intake swirl flaps'],
          de: ['Hintere N57-Steuerkette kostet 1.850–2.750 €', 'Hohe 3,0L-Steuer und teure Versicherungsklasse', 'Gepflegte LCI-530d erzielen sehr stabile Preise', 'AGR-Kühler-Rückruf und AdBlue-System prüfen', 'Kurzstrecke setzt DPF und Ansaugung rasch zu'],
          ru: ['Замена задней цепи N57 стоит €1 850–2 750', 'Высокие налог и страховка за 3.0L дизель', 'Ухоженные рестайлинговые 530d стоят дорого', 'Проверьте отзыв EGR и систему AdBlue', 'Короткие поездки забивают DPF и впуск']
        },
        specOverrides: {
          engineName: { en: '530d (3.0L N57)', de: '530d (3.0L N57)', ru: '530d (3.0L N57)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '2,000 kg',
          sprint0100: '5.8 s',
          topSpeed: '250 km/h',
          peakTorque: '560 Nm @ 1,500 rpm',
          passingPunch: { en: 'Effortless · 560 Nm Surge', de: 'Souverän · 560 Nm Schub', ru: 'Ураганная · 560 Н·м' },
          realWorldFuel: '5.9–6.9 L/100km',
          tankRange: '70 L (~1,090 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['Peak 530d • 560 Nm', 'Rear Chain Check'], de: ['Top-530d • 560 Nm', 'Hintere Kette prüfen'], ru: ['Лучший 530d • 560 Н·м', 'Проверь цепь ГРМ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Turbo-Diesel (N57D30O1)', de: '3.0L R6 Turbodiesel (N57D30O1)', ru: '3.0L R6 турбодизель (N57D30O1)' } },
                  { k: 'displacement', v: '2,993 cc' },
                  { k: 'output', v: { en: '190 kW (258 HP)', de: '190 kW (258 PS)', ru: '190 кВт (258 л.с.)' } }
                ],
                note: { en: 'Widely considered the ultimate all-round F10: 5.8s sprint, 560 Nm, Euro 6 (BluePerformance), and 1,090 km range.', de: 'Für viele der beste F10 überhaupt: 5,8 s, 560 Nm, Euro 6 (BluePerformance) und 1.090 km Tank.', ru: 'Для многих идеальный F10: 5,8 с, 560 Н·м, Euro 6 и 1 090 км на баке.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Iconic 3.0L Inline-6 Autobahn Express — Respect Oil Intervals & EGR Recall',
                strengths: ['Silky straight-six refinement with massive torque and 1,000+ km motorway legs.', 'Ideal pairing with BMW’s ZF 8HP70 8-speed automatic for effortless long trips.'],
                watchouts: ['Rear timing chain, main bearings, and high-pressure pump need strict 10–15k km oil changes.', 'Verify EGR cooler safety recall and inspect crank pulley damper on high-mileage cars.'],
                beforeYouBuy: ['Listen dead cold for any chain rattle at the firewall side of the engine block.', 'Confirm stamped 10–15k km oil history, fuel filter records, and EGR cooler recall.', 'Inspect underbody for ZF pan seepage or differential seal weeping.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '10–15k km oil changes & fuel filter', cost: '€240–€340', ifIgnored: 'Bearing & chain wear', damageCost: '€2,600+' },
                  { tier: 'yellow', km: '60,000–120,000 km / 3–6 yrs', action: 'ZF 8HP fluid/pan & glow plug module', cost: '€580–€880', ifIgnored: 'Rough shifts / cold-start fault', damageCost: '€2,200+' },
                  { tier: 'orange', km: '120,000–170,000 km / 6–9 yrs', action: 'EGR cooler check & crank pulley damper', cost: '€480–€820', ifIgnored: 'Coolant leak / thrown belt', damageCost: '€1,900+' },
                  { tier: 'red', km: '170,000–215,000 km / 8–12 yrs', action: 'Preventive N57 rear timing chain kit', cost: '€1,850–€2,750', ifIgnored: 'Chain snap wrecks I6 block', damageCost: '€5,800–€8,500' },
                  { tier: 'orange', km: '205,000–245,000 km / 10–14 yrs', action: 'DPF ash cleaning & turbo seal check', cost: '€780–€1,450', ifIgnored: 'Backpressure wears turbo', damageCost: '€2,400+' },
                  { tier: 'red', km: '245,000–300,000+ km / 12–16 yrs', action: 'HPFP & injector flow inspection', cost: '€1,200–€2,400', ifIgnored: 'Metal filings ruin fuel rail', damageCost: '€4,800–€6,800' }
                ]
              },
              de: {
                headline: 'Legendärer 3.0L-R6-Diesel — Ölwechsel, Kette & AGR-Rückruf beachten',
                strengths: ['Seidige Sechszylinder-Laufkultur mit wuchtigem Durchzug und 1.000+ km Reichweite.', 'Traumpaarung mit der ZF-8HP70-Automatik für entspannte Langstrecken.'],
                watchouts: ['Hintere Steuerkette, Hauptlager und Hochdruckpumpe verlangen 10–15 Tkm-Ölwechsel.', 'AGR-Kühler-Rückruf und Schwingungsdämpfer an der Kurbelwelle prüfen.'],
                beforeYouBuy: ['Kaltstart hinten am Block auf Kettengeräusche abhören.', 'Belege für 10–15 Tkm-Ölwechsel, Kraftstofffilter und AGR-Rückruf einsehen.', 'Unterboden auf Schwitzen an der ZF-Ölwanne und am Differenzial prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 10–15 Tkm & Filter', cost: '240–340 €', ifIgnored: 'Lager-/Kettenverschleiß', damageCost: '2.600 €+' },
                  { tier: 'yellow', km: '60.000–120.000 km / 3–6 J.', action: 'ZF-8HP-Ölwanne & Glühsteuergerät', cost: '580–880 €', ifIgnored: 'Schaltstöße / Startfehler', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '120.000–170.000 km / 6–9 J.', action: 'AGR-Kühler & Schwingungsdämpfer', cost: '480–820 €', ifIgnored: 'Leckage / Riemenriss', damageCost: '1.900 €+' },
                  { tier: 'red', km: '170.000–215.000 km / 8–12 J.', action: 'N57-Steuerkettensatz hinten', cost: '1.850–2.750 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '5.800–8.500 €' },
                  { tier: 'orange', km: '205.000–245.000 km / 10–14 J.', action: 'DPF-Reinigung & Turbo-Check', cost: '780–1.450 €', ifIgnored: 'Hitzeschaden am Lader', damageCost: '2.400 €+' },
                  { tier: 'red', km: '245.000–300.000+ km / 12–16 J.', action: 'Hochdruckpumpe & Injektor-Test', cost: '1.200–2.400 €', ifIgnored: 'Späne im System', damageCost: '4.800–6.800 €' }
                ]
              },
              ru: {
                headline: 'Знаменитый 3.0L R6 дизель — следите за маслом, цепью и EGR',
                strengths: ['Бархатный ход рядной шестёрки с мощной тягой и запасом хода 1 000+ км.', 'Идеальное сочетание с 8-ступенчатым автоматом ZF 8HP70.'],
                watchouts: ['Задняя цепь, коренные вкладыши и ТНВД требуют замены масла раз в 10–15 тыс. км.', 'Проверьте отзыв BMW по охладителю EGR и демпфер коленвала.'],
                beforeYouBuy: ['На холодную послушайте заднюю часть мотора на предмет шелеста цепи.', 'Сверьте историю замен масла (10–15 тыс. км), фильтров и отзыва по EGR.', 'Осмотрите поддон АКПП ZF и редуктор на предмет течей.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 10–15 тыс. км и фильтр', cost: '€240–340', ifIgnored: 'Износ цепи и вкладышей', damageCost: '€2 600+' },
                  { tier: 'yellow', km: '60–120 тыс. км / 3–6 лет', action: 'Масло ZF 8HP и блок свечей накала', cost: '€580–880', ifIgnored: 'Толчки АКПП / плохой пуск', damageCost: '€2 200+' },
                  { tier: 'orange', km: '120–170 тыс. км / 6–9 лет', action: 'Охладитель EGR и демпфер коленвала', cost: '€480–820', ifIgnored: 'Утечка ОЖ / обрыв ремня', damageCost: '€1 900+' },
                  { tier: 'red', km: '170–215 тыс. км / 8–12 лет', action: 'Замена задних цепей ГРМ N57', cost: '€1 850–2 750', ifIgnored: 'Обрыв цепи', damageCost: '€5 800–8 500' },
                  { tier: 'orange', km: '205–245 тыс. км / 10–14 лет', action: 'Чистка DPF и проверка турбины', cost: '€780–1 450', ifIgnored: 'Износ турбины', damageCost: '€2 400+' },
                  { tier: 'red', km: '245–300+ тыс. км / 12–16 лет', action: 'Диагностика ТНВД и форсунок', cost: '€1 200–2 400', ifIgnored: 'Стружка в топливной', damageCost: '€4 800–6 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 9, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 9.4, badges: { en: ['5.8 s 0–100 km/h', '250 km/h Vmax'], de: ['5,8 s 0–100 km/h', '250 km/h Vmax'], ru: ['5,8 s до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['560 Nm', '560 Nm Surge'], de: ['560 Nm', '560 Nm Schub'], ru: ['560 Н·м', '560 Н·м'] } },
          handlingAgility: { score: 7.8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 7.2, badges: { en: ['5.9–6.9 L/100km', '~1,090 km Range'], de: ['5,9–6,9 L/100km', '~1.090 km Reichweite'], ru: ['5,9–6,9 л/100 км', 'Запас ~1 090 км'] } },
          taxInsuranceNorm: { score: 4.5, badges: { en: ['Euro 6', '258 HP Class'], de: ['Euro 6', '258 PS-Klasse'], ru: ['Euro 6', 'Класс 258 л.с.'] } },
          maintenanceRepairCosts: {
            score: 7.0,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Fuel filter, glow plugs & module', de: 'Kraftstofffilter, Glühkerzen & Steuergerät', ru: 'Топливный фильтр, свечи и блок накала' }, cost: '€320–€520' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & intake cleaning', de: 'Schwingungsdämpfer & Ansaugung', ru: 'Демпфер коленвала и чистка впуска' }, cost: '€600–€950' }
              ],
              critical: [
                { when: { en: '170,000–215,000 km', de: '170.000–215.000 km', ru: '170–215 тыс. км' }, action: { en: 'N57 rear timing chain kit', de: 'N57 Steuerkettensatz hinten', ru: 'Замена задней цепи ГРМ N57' }, cost: '€1,850–€2,750', risk: { en: 'Chain snap ruins I6 engine', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи и гибель мотора' }, damage: '€5,800–€8,500' },
                { when: { en: '190,000–250,000 km', de: '190.000–250.000 km', ru: '190–250 тыс. км' }, action: { en: 'HPFP & EGR cooler replacement', de: 'Hochdruckpumpe & AGR-Kühler', ru: 'ТНВД и охладитель EGR' }, cost: '€1,200–€2,400', risk: { en: 'Metal shavings ruin 6 injectors', de: 'Späne zerstören alle 6 Injektoren', ru: 'Стружка убивает все 6 форсунок' }, damage: '€4,800–€6,800' }
              ]
            }
          },
          depreciationResale: { score: 8.3, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '535d-n57-300',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true }
        ],
        buyerFitGroup: 'diesel-i6-n57',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 300,
        drivetrain: 'RWD',
        engineBadge: '535d (3.0L BiTurbo N57) • 300 HP',
        engineSubLabel: { en: 'N57D30T0 BiTurbo I6 (09/2010–08/2011) • ZF 8-AT • 600 Nm', de: 'N57D30T0 Biturbo-R6 (09/2010–08/2011) • ZF 8-AT • 600 Nm', ru: 'N57D30T0 битурбо R6 (09/2010–08/2011) • ZF 8-АКПП' },
        originalMsrp: { en: '€55,800 New', de: '55.800 € Neu', ru: '€55 800 новый' },
        estUsedPrice: '€16,400',
        perkLabel: { en: '600 Nm BiTurbo • 5.7s Express', de: '600 Nm Biturbo • 5,7 s Express', ru: 'Битурбо 600 Н·м • 5,7 с' },
        remarkablePositives: {
          en: ['Effortless 600 Nm BiTurbo wave flattens any hill', '5.7s 0–100 km/h with ~6.9 L/100km consumption', 'Smooth ZF 8HP70 keeps turbo handoff imperceptible', '1,015 km tank range and hushed 200 km/h poise', 'Strong collector interest in clean stock examples'],
          de: ['Brachiale 600 Nm Biturbo-Kraft an jeder Steigung', '5,7 s Sprint bei nur ~6,9 L/100km Verbrauch', 'ZF 8HP70 macht den Laderübergang unsichtbar', '1.015 km Reichweite und souveräne Laufruhe', 'Gute Nachfrage nach unverbastelten Fahrzeugen'],
          ru: ['Огромные 600 Н·м битурбо на любом подъёме', '5,7 с до 100 при расходе ~6,9 л/100 км', 'ZF 8HP70 сглаживает переход между турбинами', 'Запас 1 015 км и тишина на 200 км/ч', 'Стабильный спрос на ухоженные стоковые авто']
        },
        notableNegatives: {
          en: ['BiTurbo plumbing and rear N57 chain cost more', 'Early Euro 5 status only (2010–2011 builds)', 'Steep 3.0L tax, insurance, and brake/tyre wear', 'Beware heavily remapped or neglected fleet cars', 'HPFP and EGR cooler require careful verification'],
          de: ['Biturbo-Technik und N57-Kette sind kostenintensiv', 'Nur Euro-5-Einstufung bei Baujahr 2010–2011', 'Hohe Steuer, Versicherung und Reifenverschleiß', 'Vorsicht vor gechipten oder verheizten Exemplaren', 'Hochdruckpumpe und AGR-Kühler genau prüfen'],
          ru: ['Битурбо и задняя цепь N57 дороги в ремонте', 'Только Euro 5 (выпуск 2010–2011)', 'Высокие налог, страховка и износ шин/тормозов', 'Остерегайтесь авто после агрессивного чипа', 'ТНВД и охладитель EGR требуют проверки']
        },
        specOverrides: {
          engineName: { en: '535d (3.0L BiTurbo N57)', de: '535d (3.0L BiTurbo N57)', ru: '535d (3.0L BiTurbo N57)' },
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          towingBraked: '2,000 kg',
          sprint0100: '5.7 s',
          topSpeed: '250 km/h',
          peakTorque: '600 Nm @ 1,500 rpm',
          passingPunch: { en: 'Explosive · 600 Nm BiTurbo', de: 'Brutal · 600 Nm Biturbo', ru: 'Взрывная · 600 Н·м битурбо' },
          realWorldFuel: '6.4–7.4 L/100km',
          tankRange: '70 L (~1,015 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7,
            badges: { en: ['600 Nm BiTurbo I6', 'Check Chain & Turbos'], de: ['600 Nm Biturbo-R6', 'Kette & Lader prüfen'], ru: ['600 Н·м битурбо R6', 'Проверь цепь и турбины'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Sequential BiTurbo (N57D30T0)', de: '3.0L R6 Stufen-Biturbo Diesel (N57D30T0)', ru: '3.0L R6 последовательный битурбо (N57D30T0)' } },
                  { k: 'displacement', v: '2,993 cc' },
                  { k: 'output', v: { en: '220 kW (300 HP)', de: '220 kW (300 PS)', ru: '220 кВт (300 л.с.)' } }
                ],
                note: { en: 'Effortless 300 HP BiTurbo diesel — nearly M-car mid-range thrust with 1,000+ km cruising range.', de: 'Müheloser 300-PS-Biturbo-Diesel — enormer Durchzug mit über 1.000 km Reichweite.', ru: 'Могучий битурбо-дизель 300 л.с. с запасом хода свыше 1 000 км.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Iconic 3.0L Inline-6 Autobahn Express — Respect Oil Intervals & EGR Recall',
                strengths: ['Silky straight-six refinement with massive torque and 1,000+ km motorway legs.', 'Ideal pairing with BMW’s ZF 8HP70 8-speed automatic for effortless long trips.'],
                watchouts: ['Rear timing chain, main bearings, and high-pressure pump need strict 10–15k km oil changes.', 'Verify EGR cooler safety recall and inspect crank pulley damper on high-mileage cars.'],
                beforeYouBuy: ['Listen dead cold for any chain rattle at the firewall side of the engine block.', 'Confirm stamped 10–15k km oil history, fuel filter records, and EGR cooler recall.', 'Inspect underbody for ZF pan seepage or differential seal weeping.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '10–15k km oil changes & fuel filter', cost: '€240–€340', ifIgnored: 'Bearing & chain wear', damageCost: '€2,600+' },
                  { tier: 'yellow', km: '60,000–120,000 km / 3–6 yrs', action: 'ZF 8HP fluid/pan & glow plug module', cost: '€580–€880', ifIgnored: 'Rough shifts / cold-start fault', damageCost: '€2,200+' },
                  { tier: 'orange', km: '120,000–170,000 km / 6–9 yrs', action: 'EGR cooler check & crank pulley damper', cost: '€480–€820', ifIgnored: 'Coolant leak / thrown belt', damageCost: '€1,900+' },
                  { tier: 'red', km: '170,000–215,000 km / 8–12 yrs', action: 'Preventive N57 rear timing chain kit', cost: '€1,850–€2,750', ifIgnored: 'Chain snap wrecks I6 block', damageCost: '€5,800–€8,500' },
                  { tier: 'orange', km: '205,000–245,000 km / 10–14 yrs', action: 'DPF ash cleaning & turbo seal check', cost: '€780–€1,450', ifIgnored: 'Backpressure wears turbo', damageCost: '€2,400+' },
                  { tier: 'red', km: '245,000–300,000+ km / 12–16 yrs', action: 'HPFP & injector flow inspection', cost: '€1,200–€2,400', ifIgnored: 'Metal filings ruin fuel rail', damageCost: '€4,800–€6,800' }
                ]
              },
              de: {
                headline: 'Legendärer 3.0L-R6-Diesel — Ölwechsel, Kette & AGR-Rückruf beachten',
                strengths: ['Seidige Sechszylinder-Laufkultur mit wuchtigem Durchzug und 1.000+ km Reichweite.', 'Traumpaarung mit der ZF-8HP70-Automatik für entspannte Langstrecken.'],
                watchouts: ['Hintere Steuerkette, Hauptlager und Hochdruckpumpe verlangen 10–15 Tkm-Ölwechsel.', 'AGR-Kühler-Rückruf und Schwingungsdämpfer an der Kurbelwelle prüfen.'],
                beforeYouBuy: ['Kaltstart hinten am Block auf Kettengeräusche abhören.', 'Belege für 10–15 Tkm-Ölwechsel, Kraftstofffilter und AGR-Rückruf einsehen.', 'Unterboden auf Schwitzen an der ZF-Ölwanne und am Differenzial prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 10–15 Tkm & Filter', cost: '240–340 €', ifIgnored: 'Lager-/Kettenverschleiß', damageCost: '2.600 €+' },
                  { tier: 'yellow', km: '60.000–120.000 km / 3–6 J.', action: 'ZF-8HP-Ölwanne & Glühsteuergerät', cost: '580–880 €', ifIgnored: 'Schaltstöße / Startfehler', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '120.000–170.000 km / 6–9 J.', action: 'AGR-Kühler & Schwingungsdämpfer', cost: '480–820 €', ifIgnored: 'Leckage / Riemenriss', damageCost: '1.900 €+' },
                  { tier: 'red', km: '170.000–215.000 km / 8–12 J.', action: 'N57-Steuerkettensatz hinten', cost: '1.850–2.750 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '5.800–8.500 €' },
                  { tier: 'orange', km: '205.000–245.000 km / 10–14 J.', action: 'DPF-Reinigung & Turbo-Check', cost: '780–1.450 €', ifIgnored: 'Hitzeschaden am Lader', damageCost: '2.400 €+' },
                  { tier: 'red', km: '245.000–300.000+ km / 12–16 J.', action: 'Hochdruckpumpe & Injektor-Test', cost: '1.200–2.400 €', ifIgnored: 'Späne im System', damageCost: '4.800–6.800 €' }
                ]
              },
              ru: {
                headline: 'Знаменитый 3.0L R6 дизель — следите за маслом, цепью и EGR',
                strengths: ['Бархатный ход рядной шестёрки с мощной тягой и запасом хода 1 000+ км.', 'Идеальное сочетание с 8-ступенчатым автоматом ZF 8HP70.'],
                watchouts: ['Задняя цепь, коренные вкладыши и ТНВД требуют замены масла раз в 10–15 тыс. км.', 'Проверьте отзыв BMW по охладителю EGR и демпфер коленвала.'],
                beforeYouBuy: ['На холодную послушайте заднюю часть мотора на предмет шелеста цепи.', 'Сверьте историю замен масла (10–15 тыс. км), фильтров и отзыва по EGR.', 'Осмотрите поддон АКПП ZF и редуктор на предмет течей.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 10–15 тыс. км и фильтр', cost: '€240–340', ifIgnored: 'Износ цепи и вкладышей', damageCost: '€2 600+' },
                  { tier: 'yellow', km: '60–120 тыс. км / 3–6 лет', action: 'Масло ZF 8HP и блок свечей накала', cost: '€580–880', ifIgnored: 'Толчки АКПП / плохой пуск', damageCost: '€2 200+' },
                  { tier: 'orange', km: '120–170 тыс. км / 6–9 лет', action: 'Охладитель EGR и демпфер коленвала', cost: '€480–820', ifIgnored: 'Утечка ОЖ / обрыв ремня', damageCost: '€1 900+' },
                  { tier: 'red', km: '170–215 тыс. км / 8–12 лет', action: 'Замена задних цепей ГРМ N57', cost: '€1 850–2 750', ifIgnored: 'Обрыв цепи', damageCost: '€5 800–8 500' },
                  { tier: 'orange', km: '205–245 тыс. км / 10–14 лет', action: 'Чистка DPF и проверка турбины', cost: '€780–1 450', ifIgnored: 'Износ турбины', damageCost: '€2 400+' },
                  { tier: 'red', km: '245–300+ тыс. км / 12–16 лет', action: 'Диагностика ТНВД и форсунок', cost: '€1 200–2 400', ifIgnored: 'Стружка в топливной', damageCost: '€4 800–6 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 7, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.9, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 9.5, badges: { en: ['5.7 s 0–100 km/h', '250 km/h Vmax'], de: ['5,7 s 0–100 km/h', '250 km/h Vmax'], ru: ['5,7 s до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['600 Nm', '600 Nm BiTurbo'], de: ['600 Nm', '600 Nm Biturbo'], ru: ['600 Н·м', '600 Н·м битурбо'] } },
          handlingAgility: { score: 8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 6.7, badges: { en: ['6.4–7.4 L/100km', '~1,015 km Range'], de: ['6,4–7,4 L/100km', '~1.015 km Reichweite'], ru: ['6,4–7,4 л/100 км', 'Запас ~1 015 км'] } },
          taxInsuranceNorm: { score: 3.9, badges: { en: ['Euro 5', '300 HP Class'], de: ['Euro 5', '300 PS-Klasse'], ru: ['Euro 5', 'Класс 300 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Fuel filter, glow plugs & module', de: 'Kraftstofffilter, Glühkerzen & Steuergerät', ru: 'Топливный фильтр, свечи и блок накала' }, cost: '€320–€520' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & intake cleaning', de: 'Schwingungsdämpfer & Ansaugung', ru: 'Демпфер коленвала и чистка впуска' }, cost: '€600–€950' }
              ],
              critical: [
                { when: { en: '170,000–215,000 km', de: '170.000–215.000 km', ru: '170–215 тыс. км' }, action: { en: 'N57 rear timing chain kit', de: 'N57 Steuerkettensatz hinten', ru: 'Замена задней цепи ГРМ N57' }, cost: '€1,850–€2,750', risk: { en: 'Chain snap ruins I6 engine', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи и гибель мотора' }, damage: '€5,800–€8,500' },
                { when: { en: '190,000–250,000 km', de: '190.000–250.000 km', ru: '190–250 тыс. км' }, action: { en: 'HPFP & EGR cooler replacement', de: 'Hochdruckpumpe & AGR-Kühler', ru: 'ТНВД и охладитель EGR' }, cost: '€1,200–€2,400', risk: { en: 'Metal shavings ruin 6 injectors', de: 'Späne zerstören alle 6 Injektoren', ru: 'Стружка убивает все 6 форсунок' }, damage: '€4,800–€6,800' }
              ]
            }
          },
          depreciationResale: { score: 8.1, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: '535d-n57-313',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true }
        ],
        buyerFitGroup: 'diesel-i6-n57',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 313,
        drivetrain: 'RWD',
        engineBadge: '535d (3.0L BiTurbo N57) • 313 HP',
        engineSubLabel: { en: 'N57D30T1 BiTurbo I6 (09/2011–02/2017) • ZF 8-AT • 630 Nm', de: 'N57D30T1 Biturbo-R6 (09/2011–02/2017) • ZF 8-AT • 630 Nm', ru: 'N57D30T1 битурбо R6 (09/2011–02/2017) • ZF 8-АКПП' },
        originalMsrp: { en: '€57,900 New', de: '57.900 € Neu', ru: '€57 900 новый' },
        estUsedPrice: '€20,400',
        perkLabel: { en: '313 HP BiTurbo • 5.3s • Euro 6', de: '313 PS Biturbo • 5,3 s • Euro 6', ru: '313 л.с. битурбо • 5,3 с • Euro 6' },
        remarkablePositives: {
          en: ['Supercar-era 5.3s sprint with 630 Nm diesel thrust', 'Euro 6 compliance with 1,030 km motorway range', 'ZF 8HP70 handles colossal torque effortlessly', 'Hushed executive cabin at unrestricted speeds', 'High enthusiast demand preserves strong used value'],
          de: ['Rasante 5,3 s Sprint mit 630 Nm Diesel-Wucht', 'Euro 6 kombiniert mit 1.030 km Reichweite', 'ZF 8HP70 beherrscht 630 Nm souverän', 'Sehr ruhiges Cockpit auch über 220 km/h', 'Enorme Nachfrage sichert starken Werterhalt'],
          ru: ['Быстрейшие 5,3 с и 630 Н·м дизельной тяги', 'Чистый Euro 6 и 1 030 км запаса хода', 'ZF 8HP70 легко переваривает 630 Н·м', 'Тихий салон даже на 220+ км/ч', 'Высокий спрос хорошо держит цену']
        },
        notableNegatives: {
          en: ['High-output BiTurbo stresses bearings & rear chain', 'Steep annual 3.0L diesel tax and insurance bracket', 'Many used examples have been tuned — inspect closely', 'Bigger brakes and tyres raise annual consumables', 'EGR cooler recall and AdBlue hardware need checks'],
          de: ['Hohe Leistung belastet Lager und hintere Kette', 'Hohe 3,0L-Steuer und teure Versicherung', 'Viele Gebrauchte wurden gechipt — genau prüfen', 'Große Bremsen und Reifen kosten spürbar mehr', 'AGR-Rückruf und AdBlue-Technik prüfen'],
          ru: ['Высокая форсировка нагружает вкладыши и цепь', 'Дорогие налог и страховка за 3.0L дизель', 'Много машин после чипа — проверяйте тщательно', 'Крупные тормоза и шины дороже в замене', 'Проверьте отзыв EGR и систему AdBlue']
        },
        specOverrides: {
          engineName: { en: '535d (3.0L BiTurbo N57)', de: '535d (3.0L BiTurbo N57)', ru: '535d (3.0L BiTurbo N57)' },
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          towingBraked: '2,000 kg',
          sprint0100: '5.3 s',
          topSpeed: '250 km/h',
          peakTorque: '630 Nm @ 1,500 rpm',
          passingPunch: { en: 'Savage · 630 Nm BiTurbo', de: 'Brachial · 630 Nm Biturbo', ru: 'Ураганная · 630 Н·м битурбо' },
          realWorldFuel: '6.3–7.3 L/100km',
          tankRange: '70 L (~1,030 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.9,
            badges: { en: ['630 Nm BiTurbo • E6', 'Check Chain & Turbos'], de: ['630 Nm Biturbo • E6', 'Kette & Lader prüfen'], ru: ['630 Н·м битурбо • E6', 'Проверь цепь и турбины'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Sequential BiTurbo (N57D30T1)', de: '3.0L R6 Stufen-Biturbo Diesel (N57D30T1)', ru: '3.0L R6 последовательный битурбо (N57D30T1)' } },
                  { k: 'displacement', v: '2,993 cc' },
                  { k: 'output', v: { en: '230 kW (313 HP)', de: '230 kW (313 PS)', ru: '230 кВт (313 л.с.)' } }
                ],
                note: { en: 'Legendary 313 HP Autobahn missile — 5.3s sprint, 630 Nm, Euro 6, and real 1,030 km legs.', de: 'Legendäre 313-PS-Autobahn-Rakete — 5,3 s, 630 Nm, Euro 6 und 1.030 km Tank.', ru: 'Легендарный снаряд на 313 л.с. — 5,3 с, 630 Н·м, Euro 6 и 1 030 км.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Iconic 3.0L Inline-6 Autobahn Express — Respect Oil Intervals & EGR Recall',
                strengths: ['Silky straight-six refinement with massive torque and 1,000+ km motorway legs.', 'Ideal pairing with BMW’s ZF 8HP70 8-speed automatic for effortless long trips.'],
                watchouts: ['Rear timing chain, main bearings, and high-pressure pump need strict 10–15k km oil changes.', 'Verify EGR cooler safety recall and inspect crank pulley damper on high-mileage cars.'],
                beforeYouBuy: ['Listen dead cold for any chain rattle at the firewall side of the engine block.', 'Confirm stamped 10–15k km oil history, fuel filter records, and EGR cooler recall.', 'Inspect underbody for ZF pan seepage or differential seal weeping.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '10–15k km oil changes & fuel filter', cost: '€240–€340', ifIgnored: 'Bearing & chain wear', damageCost: '€2,600+' },
                  { tier: 'yellow', km: '60,000–120,000 km / 3–6 yrs', action: 'ZF 8HP fluid/pan & glow plug module', cost: '€580–€880', ifIgnored: 'Rough shifts / cold-start fault', damageCost: '€2,200+' },
                  { tier: 'orange', km: '120,000–170,000 km / 6–9 yrs', action: 'EGR cooler check & crank pulley damper', cost: '€480–€820', ifIgnored: 'Coolant leak / thrown belt', damageCost: '€1,900+' },
                  { tier: 'red', km: '170,000–215,000 km / 8–12 yrs', action: 'Preventive N57 rear timing chain kit', cost: '€1,850–€2,750', ifIgnored: 'Chain snap wrecks I6 block', damageCost: '€5,800–€8,500' },
                  { tier: 'orange', km: '205,000–245,000 km / 10–14 yrs', action: 'DPF ash cleaning & turbo seal check', cost: '€780–€1,450', ifIgnored: 'Backpressure wears turbo', damageCost: '€2,400+' },
                  { tier: 'red', km: '245,000–300,000+ km / 12–16 yrs', action: 'HPFP & injector flow inspection', cost: '€1,200–€2,400', ifIgnored: 'Metal filings ruin fuel rail', damageCost: '€4,800–€6,800' }
                ]
              },
              de: {
                headline: 'Legendärer 3.0L-R6-Diesel — Ölwechsel, Kette & AGR-Rückruf beachten',
                strengths: ['Seidige Sechszylinder-Laufkultur mit wuchtigem Durchzug und 1.000+ km Reichweite.', 'Traumpaarung mit der ZF-8HP70-Automatik für entspannte Langstrecken.'],
                watchouts: ['Hintere Steuerkette, Hauptlager und Hochdruckpumpe verlangen 10–15 Tkm-Ölwechsel.', 'AGR-Kühler-Rückruf und Schwingungsdämpfer an der Kurbelwelle prüfen.'],
                beforeYouBuy: ['Kaltstart hinten am Block auf Kettengeräusche abhören.', 'Belege für 10–15 Tkm-Ölwechsel, Kraftstofffilter und AGR-Rückruf einsehen.', 'Unterboden auf Schwitzen an der ZF-Ölwanne und am Differenzial prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 10–15 Tkm & Filter', cost: '240–340 €', ifIgnored: 'Lager-/Kettenverschleiß', damageCost: '2.600 €+' },
                  { tier: 'yellow', km: '60.000–120.000 km / 3–6 J.', action: 'ZF-8HP-Ölwanne & Glühsteuergerät', cost: '580–880 €', ifIgnored: 'Schaltstöße / Startfehler', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '120.000–170.000 km / 6–9 J.', action: 'AGR-Kühler & Schwingungsdämpfer', cost: '480–820 €', ifIgnored: 'Leckage / Riemenriss', damageCost: '1.900 €+' },
                  { tier: 'red', km: '170.000–215.000 km / 8–12 J.', action: 'N57-Steuerkettensatz hinten', cost: '1.850–2.750 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '5.800–8.500 €' },
                  { tier: 'orange', km: '205.000–245.000 km / 10–14 J.', action: 'DPF-Reinigung & Turbo-Check', cost: '780–1.450 €', ifIgnored: 'Hitzeschaden am Lader', damageCost: '2.400 €+' },
                  { tier: 'red', km: '245.000–300.000+ km / 12–16 J.', action: 'Hochdruckpumpe & Injektor-Test', cost: '1.200–2.400 €', ifIgnored: 'Späne im System', damageCost: '4.800–6.800 €' }
                ]
              },
              ru: {
                headline: 'Знаменитый 3.0L R6 дизель — следите за маслом, цепью и EGR',
                strengths: ['Бархатный ход рядной шестёрки с мощной тягой и запасом хода 1 000+ км.', 'Идеальное сочетание с 8-ступенчатым автоматом ZF 8HP70.'],
                watchouts: ['Задняя цепь, коренные вкладыши и ТНВД требуют замены масла раз в 10–15 тыс. км.', 'Проверьте отзыв BMW по охладителю EGR и демпфер коленвала.'],
                beforeYouBuy: ['На холодную послушайте заднюю часть мотора на предмет шелеста цепи.', 'Сверьте историю замен масла (10–15 тыс. км), фильтров и отзыва по EGR.', 'Осмотрите поддон АКПП ZF и редуктор на предмет течей.'],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 10–15 тыс. км и фильтр', cost: '€240–340', ifIgnored: 'Износ цепи и вкладышей', damageCost: '€2 600+' },
                  { tier: 'yellow', km: '60–120 тыс. км / 3–6 лет', action: 'Масло ZF 8HP и блок свечей накала', cost: '€580–880', ifIgnored: 'Толчки АКПП / плохой пуск', damageCost: '€2 200+' },
                  { tier: 'orange', km: '120–170 тыс. км / 6–9 лет', action: 'Охладитель EGR и демпфер коленвала', cost: '€480–820', ifIgnored: 'Утечка ОЖ / обрыв ремня', damageCost: '€1 900+' },
                  { tier: 'red', km: '170–215 тыс. км / 8–12 лет', action: 'Замена задних цепей ГРМ N57', cost: '€1 850–2 750', ifIgnored: 'Обрыв цепи', damageCost: '€5 800–8 500' },
                  { tier: 'orange', km: '205–245 тыс. км / 10–14 лет', action: 'Чистка DPF и проверка турбины', cost: '€780–1 450', ifIgnored: 'Износ турбины', damageCost: '€2 400+' },
                  { tier: 'red', km: '245–300+ тыс. км / 12–16 лет', action: 'Диагностика ТНВД и форсунок', cost: '€1 200–2 400', ifIgnored: 'Стружка в топливной', damageCost: '€4 800–6 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['ZF 8HP Steptronic', '50:50 RWD'], de: ['ZF 8HP Steptronic', '50:50 Heckantrieb'], ru: ['ZF 8HP Steptronic', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.9, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 9.7, badges: { en: ['5.3 s 0–100 km/h', '250 km/h Vmax'], de: ['5,3 s 0–100 km/h', '250 km/h Vmax'], ru: ['5,3 s до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['630 Nm', '630 Nm BiTurbo'], de: ['630 Nm', '630 Nm Biturbo'], ru: ['630 Н·м', '630 Н·м битурбо'] } },
          handlingAgility: { score: 8, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 6.8, badges: { en: ['6.3–7.3 L/100km', '~1,030 km Range'], de: ['6,3–7,3 L/100km', '~1.030 km Reichweite'], ru: ['6,3–7,3 л/100 км', 'Запас ~1 030 км'] } },
          taxInsuranceNorm: { score: 3.8, badges: { en: ['Euro 6', '313 HP Class'], de: ['Euro 6', '313 PS-Klasse'], ru: ['Euro 6', 'Класс 313 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.7,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Fuel filter, glow plugs & module', de: 'Kraftstofffilter, Glühkerzen & Steuergerät', ru: 'Топливный фильтр, свечи и блок накала' }, cost: '€320–€520' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & intake cleaning', de: 'Schwingungsdämpfer & Ansaugung', ru: 'Демпфер коленвала и чистка впуска' }, cost: '€600–€950' }
              ],
              critical: [
                { when: { en: '170,000–215,000 km', de: '170.000–215.000 km', ru: '170–215 тыс. км' }, action: { en: 'N57 rear timing chain kit', de: 'N57 Steuerkettensatz hinten', ru: 'Замена задней цепи ГРМ N57' }, cost: '€1,850–€2,750', risk: { en: 'Chain snap ruins I6 engine', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи и гибель мотора' }, damage: '€5,800–€8,500' },
                { when: { en: '190,000–250,000 km', de: '190.000–250.000 km', ru: '190–250 тыс. км' }, action: { en: 'HPFP & EGR cooler replacement', de: 'Hochdruckpumpe & AGR-Kühler', ru: 'ТНВД и охладитель EGR' }, cost: '€1,200–€2,400', risk: { en: 'Metal shavings ruin 6 injectors', de: 'Späne zerstören alle 6 Injektoren', ru: 'Стружка убивает все 6 форсунок' }, damage: '€4,800–€6,800' }
              ]
            }
          },
          depreciationResale: { score: 8.3, badges: { en: ['Executive Demand', 'German Classic'], de: ['Gute Nachfrage', 'Klassiker'], ru: ['Спрос бизнеса', 'Классика BMW'] } }
        }
      },
      {
        id: 'm550d-n57s-381',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true }
        ],
        buyerFitGroup: 'diesel-m550d',
        dossierGroup: 'f10-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 381,
        drivetrain: 'AWD',
        engineBadge: 'M550d xDrive (3.0L Tri-Turbo) • 381 HP',
        engineSubLabel: { en: 'N57S Tri-Turbo I6 · xDrive (03/2012–02/2017) • ZF 8-AT', de: 'N57S Tri-Turbo-R6 · xDrive (03/2012–02/2017) • ZF 8-AT', ru: 'N57S три-турбо R6 · xDrive (03/2012–02/2017) • ZF 8-АКПП' },
        originalMsrp: { en: '€80,800 New', de: '80.800 € Neu', ru: '€80 800 новый' },
        estUsedPrice: '€25,900',
        perkLabel: { en: 'Tri-Turbo • 740 Nm • 4.7s AWD', de: 'Tri-Turbo • 740 Nm • 4,7 s Allrad', ru: 'Три-турбо • 740 Н·м • 4,7 с' },
        remarkablePositives: {
          en: ['4.7s 0–100 km/h with all-weather xDrive traction', 'Staggering 740 Nm tri-turbo thrust beats V8 rivals', '865 km tank range despite super-saloon performance', 'M-tuned chassis, big brakes, and signature trim', 'Collector M Performance status keeps resale firm'],
          de: ['4,7 s Sprint dank serienmäßiger xDrive-Traktion', 'Gigantische 740 Nm schlagen viele V8-Rivalen', '865 km Reichweite trotz Supersportler-Tempo', 'M-Abstimmung, große Bremsen und edle Details', 'Seltener M-Performance-Status stützt Preise'],
          ru: ['4,7 с до 100 км/ч с полным приводом xDrive', 'Колоссальные 740 Н·м обходят многих V8', '865 км на баке при динамике спортседана', 'Шасси M, мощные тормоза и особый декор', 'Редкий статус M Performance держит цену']
        },
        notableNegatives: {
          en: ['Triple turbos, chain & bearings carry high risk', 'xDrive transfer case hates mismatched tyre tread', 'Very steep tax, insurance, and brake/tyre costs', 'Firm M Performance suspension over rough cities', 'Demand zero-tune history & 7.5–10k oil records'],
          de: ['Drei Turbos, Kette & Lager bergen hohes Risiko', 'xDrive-VTG reagiert empfindlich auf Reifenprofil', 'Sehr teure Steuer, Versicherung und Bremsen', 'Straffes M-Fahrwerk auf schlechten Stadtstraßen', 'Nur ungetunt mit 7,5–10 Tkm-Ölwechseln kaufen'],
          ru: ['Три турбины, цепь и вкладыши — высокий риск', 'Раздатка xDrive капризна к разным шинам', 'Очень дорогие налог, страховка и тормоза', 'Жёстковатая подвеска M на плохих дорогах', 'Брать только без чипа с маслом 7,5–10 тыс.']
        },
        specOverrides: {
          engineName: { en: 'M550d xDrive (3.0L Tri-Turbo)', de: 'M550d xDrive (3.0L Tri-Turbo)', ru: 'M550d xDrive (3.0L Tri-Turbo)' },
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          towingBraked: '2,000 kg',
          sprint0100: '4.7 s',
          topSpeed: '250 km/h',
          peakTorque: '740 Nm @ 2,000 rpm',
          passingPunch: { en: 'Nuclear · 740 Nm Tri-Turbo', de: 'Brachial · 740 Nm Tri-Turbo', ru: 'Ядерная · 740 Н·м три-турбо' },
          realWorldFuel: '7.4–8.8 L/100km',
          tankRange: '70 L (~865 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh',
          driveline: 'AWD (xDrive) · Permanent',
          tractionDiff: { en: 'AWD xDrive · DSC/DTC', de: 'Allrad xDrive · DSC/DTC', ru: 'Полный привод xDrive · DSC' }
        },
        subStats: {
          powertrainDurability: {
            score: 5.1,
            badges: { en: ['Tri-Turbo 740 Nm', 'Strict 10k Oil Req.'], de: ['Tri-Turbo 740 Nm', '10-Tkm-Öl Pflicht'], ru: ['Три-турбо 740 Н·м', 'Масло 10 тыс. км'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Tri-Turbo Diesel (N57D30S1)', de: '3.0L R6 Tri-Turbo Diesel (N57D30S1)', ru: '3.0L R6 три-турбо дизель (N57D30S1)' } },
                  { k: 'displacement', v: '2,993 cc' },
                  { k: 'output', v: { en: '280 kW (381 HP)', de: '280 kW (381 PS)', ru: '280 кВт (381 л.с.)' } }
                ],
                note: { en: 'BMW’s iconic 381 HP tri-turbo M Performance flagship — ferocious 4.7s all-weather speed, demanding upkeep.', de: 'BMWs legendärer 381-PS-Tri-Turbo — brachiale 4,7 s mit Allrad, hoher Wartungsbedarf.', ru: 'Легендарный три-турбо M Performance (381 л.с.) — 4,7 с с xDrive и дорогое ТО.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Tri-Turbo 740 Nm M-Performance Diesel — Super-Saloon Thrust, Major Upkeep',
                strengths: ['Three sequential turbos and standard xDrive deliver 4.7s 0–100 km/h with diesel economy.', 'Staggering 740 Nm mid-range thrust unmatched by nearly any executive sedan of its era.'],
                watchouts: ['High-output N57S places extreme stress on main bearings, timing chains, and triple turbos.', 'xDrive transfer case and front driveshafts add substantial running costs on abused cars.'],
                beforeYouBuy: ['Check oil analysis/history — demand strict 7.5–10k km oil intervals and zero tuning history.', 'Verify smooth xDrive full-lock turns with no transfer-case judder or tyre mismatch.', 'Inspect triple-turbo oil/boost pipes and confirm EGR cooler recall completion.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '7.5–10k km oil changes & matched star tyres', cost: '€290–€420', ifIgnored: 'Bearing & transfer-case wear', damageCost: '€3,500+' },
                  { tier: 'orange', km: '55,000–100,000 km / 3–6 yrs', action: 'ZF 8HP70 pan + xDrive transfer-case fluid', cost: '€820–€1,250', ifIgnored: 'Transfer-case judder', damageCost: '€3,200+' },
                  { tier: 'orange', km: '95,000–140,000 km / 5–8 yrs', action: 'Crank damper, EGR cooler & boost hoses', cost: '€750–€1,280', ifIgnored: 'Limp mode / thrown belt', damageCost: '€2,800+' },
                  { tier: 'red', km: '130,000–175,000 km / 7–10 yrs', action: 'Preventive timing chain & main bearing check', cost: '€2,400–€3,800', ifIgnored: 'Spun bearing / chain snap', damageCost: '€9,000–€13,000' },
                  { tier: 'red', km: '165,000–215,000 km / 9–13 yrs', action: 'Tri-turbo overhaul & actuator valves', cost: '€2,600–€4,500', ifIgnored: 'Oil smoke / loss of boost', damageCost: '€5,500+' },
                  { tier: 'red', km: '205,000–255,000+ km / 11–15 yrs', action: 'HPFP, 6× injectors & DPF refresh', cost: '€2,200–€3,900', ifIgnored: 'Fuel rail metal debris', damageCost: '€7,000+' }
                ]
              },
              de: {
                headline: 'Tri-Turbo-Diesel mit 740 Nm — Brutaler Schub, hohe Wartungsansprüche',
                strengths: ['Drei sequenzielle Lader und serienmäßiges xDrive katapultieren den F10 in 4,7 s auf 100 km/h.', 'Unfassbare 740 Nm Durchzug bei vergleichsweise moderatem Langstreckenverbrauch.'],
                watchouts: ['Hohe Literleistung belastet Hauptlager, Steuerketten und die drei Turbolader stark.', 'xDrive-Verteilergetriebe und vordere Antriebswellen erfordern penible Pflege.'],
                beforeYouBuy: ['Unbedingt ungetunte Historie mit kurzen 7,5–10 Tkm-Ölwechseln verlangen.', 'Bei vollem Lenkeinschlag auf Ruckeln vom xDrive-Verteilergetriebe achten.', 'Alle drei Turbolader auf Ölnebel sowie erledigten AGR-Kühler-Rückruf prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Öl alle 7,5–10 Tkm & Stern-Reifen', cost: '290–420 €', ifIgnored: 'Lager-/VTG-Verschleiß', damageCost: '3.500 €+' },
                  { tier: 'orange', km: '55.000–100.000 km / 3–6 J.', action: 'ZF-8HP70-Ölwanne & VTG-Ölwechsel', cost: '820–1.250 €', ifIgnored: 'Ruckelndes Verteilergetriebe', damageCost: '3.200 €+' },
                  { tier: 'orange', km: '95.000–140.000 km / 5–8 J.', action: 'Schwingungsdämpfer, AGR & Ladedruckrohre', cost: '750–1.280 €', ifIgnored: 'Notlauf / Riemenriss', damageCost: '2.800 €+' },
                  { tier: 'red', km: '130.000–175.000 km / 7–10 J.', action: 'Steuerkette & Hauptlager prüfen', cost: '2.400–3.800 €', ifIgnored: 'Lager-/Kettenschaden', damageCost: '9.000–13.000 €' },
                  { tier: 'red', km: '165.000–215.000 km / 9–13 J.', action: 'Tri-Turbo-Revision & Druckwandler', cost: '2.600–4.500 €', ifIgnored: 'Ölrauch / Leistungsverlust', damageCost: '5.500 €+' },
                  { tier: 'red', km: '205.000–255.000+ km / 11–15 J.', action: 'HDP, 6× Injektoren & DPF-Service', cost: '2.200–3.900 €', ifIgnored: 'Späne im System', damageCost: '7.000 €+' }
                ]
              },
              ru: {
                headline: 'Дизель Tri-Turbo 740 Н·м — сумасшедшая тяга, дорогое содержание',
                strengths: ['Три турбины и полный привод xDrive дают 4,7 с до 100 км/ч при умеренном расходе.', 'Колоссальные 740 Н·м обеспечивают феноменальный обгон на любой скорости.'],
                watchouts: ['Высокая форсировка нагружает коренные вкладыши, цепи ГРМ и блок из трёх турбин.', 'Раздатка xDrive и передние приводы требуют идеальных шин и свежего масла.'],
                beforeYouBuy: ['Ищите стоковый экземпляр без чип-тюнинга с заменой масла раз в 7,5–10 тыс. км.', 'Проверьте плавность полного выворота руля без рывков раздатки xDrive.', 'Осмотрите магистрали всех трёх турбин и проверьте отзыв по охладителю EGR.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло 7,5–10 тыс. км и шины со звездой', cost: '€290–420', ifIgnored: 'Износ вкладышей / раздатки', damageCost: '€3 500+' },
                  { tier: 'orange', km: '55–100 тыс. км / 3–6 лет', action: 'Масло ZF 8HP70 и раздатки xDrive', cost: '€820–1 250', ifIgnored: 'Рывки раздатки', damageCost: '€3 200+' },
                  { tier: 'orange', km: '95–140 тыс. км / 5–8 лет', action: 'Демпфер, EGR и патрубки наддува', cost: '€750–1 280', ifIgnored: 'Аварийный режим / ремень', damageCost: '€2 800+' },
                  { tier: 'red', km: '130–175 тыс. км / 7–10 лет', action: 'Ревизия цепи ГРМ и вкладышей', cost: '€2 400–3 800', ifIgnored: 'Проворот / обрыв цепи', damageCost: '€9 000–13 000' },
                  { tier: 'red', km: '165–215 тыс. км / 9–13 лет', action: 'Ревизия три-турбо и клапанов', cost: '€2 600–4 500', ifIgnored: 'Дым / потеря наддува', damageCost: '€5 500+' },
                  { tier: 'red', km: '205–255+ тыс. км / 11–15 лет', action: 'ТНВД, 6 форсунок и DPF', cost: '€2 200–3 900', ifIgnored: 'Стружка в топливной', damageCost: '€7 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['ZF 8HP Steptronic', 'xDrive AWD'], de: ['ZF 8HP Steptronic', 'xDrive Allrad'], ru: ['ZF 8HP Steptronic', 'Полный xDrive'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized Shell', 'Alu Front Doors'], de: ['Verzinkter Aufbau', 'Alu-Türen vorn'], ru: ['Оцинкованный кузов', 'Алюминиевый передок'] } },
          electronicsReliability: { score: 6.7, badges: { en: ['NBT Beats CIC', 'Check Battery'], de: ['NBT top', 'Batterie prüfen'], ru: ['NBT лучше CIC', 'Проверь АКБ'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['Whisper Quiet 65 dB', 'Air Springs Opt.'], de: ['Sehr leise ~65 dB', 'Luftfeder optional'], ru: ['Тишина ~65 дБ', 'Опция пневмы'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Cabin', 'iDrive Physical'], de: ['Oberklasse-Cockpit', 'Echte Tasten'], ru: ['Бизнес-интерьер', 'Удобный iDrive'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning', 'PDC Recommended'], de: ['11,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Strong Crash Cell'], de: ['5★ Euro NCAP', 'Top-Crashzelle'], ru: ['5★ Euro NCAP', 'Крепкий кузов'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Spacious Rear', 'Comfort Seats Opt.'], de: ['Viel Fondplatz', 'Komfortsitze opt.'], ru: ['Просторный ряд', 'Комфорт-кресла'] } },
          interiorBootSpace: { score: 8, badges: { en: ['520L Sedan Boot', '60/40 Opt. Fold'], de: ['520L Kofferraum', 'Klappbank opt.'], ru: ['Багажник 520 л', 'Спинка опция'] } },
          payloadTowing: { score: 9.3, badges: { en: ['2,000 kg Braked', '100 kg Roof Load'], de: ['2.000 kg Zuglast', '100 kg Dachlast'], ru: ['Прицеп 2 000 кг', 'Крыша 100 кг'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['4.7 s 0–100 km/h', '250 km/h Vmax'], de: ['4,7 s 0–100 km/h', '250 km/h Vmax'], ru: ['4,7 s до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['740 Nm', '740 Nm Tri-Turbo'], de: ['740 Nm', '740 Nm Tri-Turbo'], ru: ['740 Н·м', '740 Н·м три-турбо'] } },
          handlingAgility: { score: 8.2, badges: { en: ['50:50 Balance', 'Composed Chassis'], de: ['50:50-Balance', 'Souveränes Fahrwerk'], ru: ['Баланс 50:50', 'Собранное шасси'] } },
          brakingPerformance: { score: 8.4, badges: { en: ['4× Large Discs', '~35.0m 100–0'], de: ['4× Große Scheiben', '~35,0m 100–0'], ru: ['Крупные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 5.5, badges: { en: ['7.4–8.8 L/100km', '~865 km Range'], de: ['7,4–8,8 L/100km', '~865 km Reichweite'], ru: ['7,4–8,8 л/100 км', 'Запас ~865 км'] } },
          taxInsuranceNorm: { score: 2.9, badges: { en: ['Euro 6', '381 HP Class'], de: ['Euro 6', '381 PS-Klasse'], ru: ['Euro 6', 'Класс 381 л.с.'] } },
          maintenanceRepairCosts: {
            score: 5.4,
            badges: { en: ['Premium Parts', 'Independent Spec.'], de: ['Premium-Teile', 'Freie BMW-Spezis'], ru: ['Премиум-запчасти', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '55,000–80,000 km', de: '55.000–80.000 km', ru: '55–80 тыс. км' }, action: { en: 'xDrive transfer-case oil & fuel filter', de: 'xDrive-VTG-Öl & Kraftstofffilter', ru: 'Масло раздатки xDrive и фильтр' }, cost: '€380–€590' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Crank damper & boost pipe seals', de: 'Schwingungsdämpfer & Ladedruckrohre', ru: 'Демпфер и уплотнения наддува' }, cost: '€680–€1,100' }
              ],
              critical: [
                { when: { en: '130,000–175,000 km', de: '130.000–175.000 km', ru: '130–175 тыс. км' }, action: { en: 'Timing chain & main bearing check', de: 'Steuerkette & Hauptlager prüfen', ru: 'Цепь ГРМ и проверка вкладышей' }, cost: '€2,400–€3,800', risk: { en: 'Spun bearing / chain snap', de: 'Lagerschaden / Kettenriss', ru: 'Проворот вкладышей / цепь' }, damage: '€9,000–€13,000' },
                { when: { en: '165,000–215,000 km', de: '165.000–215.000 km', ru: '165–215 тыс. км' }, action: { en: 'Tri-turbo overhaul & actuator valves', de: 'Tri-Turbo-Revision & Druckwandler', ru: 'Ревизия три-турбо и клапанов' }, cost: '€2,600–€4,500', risk: { en: 'Turbo seizure & oil smoke', de: 'Laderschaden / Ölrauch', ru: 'Клин турбины и дым' }, damage: '€5,500–€8,000' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Executive Demand', 'AWD Winter Appeal'], de: ['Gute Nachfrage', 'Allrad-Bonus'], ru: ['Спрос бизнеса', 'Бонус xDrive'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Saphirschwarz Metallic', code: '475', hex: '#14171c', glow: 'rgba(65, 76, 92, 0.22)', isDefault: true },
    { name: 'Alpinweiß', code: '300', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.16)' },
    { name: 'Mineralweiß Metallic', code: 'A96', hex: '#e8eaed', glow: 'rgba(232, 234, 237, 0.16)' },
    { name: 'Glaciersilber Metallic', code: 'A83', hex: '#c0c7ce', glow: 'rgba(192, 199, 206, 0.16)' },
    { name: 'Spacegrau Metallic', code: 'A52', hex: '#6c7278', glow: 'rgba(108, 114, 120, 0.18)' },
    { name: 'Sophistograu Brillanteffekt', code: 'B90', hex: '#393e46', glow: 'rgba(57, 62, 70, 0.20)' },
    { name: 'Imperialblau Brillanteffekt', code: 'A89', hex: '#1b2c4e', glow: 'rgba(27, 44, 78, 0.22)' },
    { name: 'Mediterranblau Metallic', code: 'C10', hex: '#1e3a5f', glow: 'rgba(30, 58, 95, 0.22)' },
    { name: 'Jatoba Metallic', code: 'B65', hex: '#4a3d35', glow: 'rgba(74, 61, 53, 0.20)' },
    { name: 'Cashmeresilber Metallic', code: 'A72', hex: '#aba396', glow: 'rgba(171, 163, 150, 0.16)' }
  ],
  engineDates: {
    '520i-n20-184': '09/2011–02/2017',
    '523i-n53-204': '03/2010–08/2011',
    '528i-n53-258': '03/2010–08/2011',
    '528i-n20-245': '09/2011–02/2017',
    '530i-n53-272': '09/2011–06/2013',
    '535i-n55-306': '03/2010–02/2017',
    '550i-n63-407': '03/2010–06/2013',
    '550i-n63tu-450': '07/2013–02/2017',
    'activehybrid-5-340': '11/2011–02/2016',
    '518d-n47-143': '07/2013–06/2014',
    '518d-b47-150': '07/2014–02/2017',
    '520d-n47-184': '03/2010–06/2014',
    '520d-b47-190': '07/2014–02/2017',
    '525d-n57-204': '03/2010–08/2011',
    '525d-n47-218': '09/2011–02/2017',
    '530d-n57-245': '03/2010–08/2011',
    '530d-n57-258': '09/2011–02/2017',
    '535d-n57-300': '09/2010–08/2011',
    '535d-n57-313': '09/2011–02/2017',
    'm550d-n57s-381': '03/2012–02/2017'
  },
  inDepth: {
    defaultEngineId: '520d-b47-190',
    defaultGroupKey: 'diesel-i4-b47',
    verdict: {
      en: 'The **BMW 5 Series (F10)** remains one of the most complete executive sedans of its era, blending **whisper-quiet Autobahn composure** with classic rear-drive 50:50 balance and a timeless, driver-focused cabin. Paired with the benchmark **ZF 8-speed Steptronic**, even modest four-cylinder versions feel refined and effortless on long journeys.\n\nSmart buying comes down to choosing the right engine generation: the **post-2014 Euro 6 B47 520d** and **Euro 6 N57 530d** are the standout all-rounders, while early **N47/N20 timing chains**, **N53 piezo injectors**, and **N63 V8 hot-V heat wear** demand documented service proof. Pick a clean **LCI Luxury Line or M Sport** with full oil-change history for a deeply satisfying daily cruiser.',
      de: 'Der **BMW 5er (F10)** gehört weiterhin zu den stimmigsten Oberklasse-Limousinen seiner Zeit und vereint **flüsterleisen Autobahnkomfort** mit klassischer 50:50-Heckantriebsbalance und einem zeitlosen Cockpit. In Verbindung mit der herausragenden **ZF-8-Gang-Steptronic** wirken selbst die Vierzylinder souverän und langstreckentauglich.\n\nBeim Kauf entscheidet die richtige Motorengeneration: Der **Euro-6-B47-520d ab 2014** und der **Euro-6-N57-530d** sind die klaren Allround-Sieger, während frühe **N47-/N20-Steuerketten**, **N53-Piezo-Injektoren** und **N63-V8-Hitzeschäden** lückenlose Belege verlangen. Ein gepflegter **LCI in Luxury Line oder M Sport** liefert enorm viel Oberklasse für das Geld.',
      ru: '**BMW 5 серии (F10)** остаётся одним из самых сбалансированных бизнес-седанов своей эпохи, сочетая **тишину на автобане** с классической развесовкой 50:50 и добротным салоном. В паре с эталонным автоматом **ZF 8HP Steptronic** даже 4-цилиндровые версии едут плавно и уверенно.\n\nГлавный секрет покупки — выбор правильного мотора: **520d B47 (с 2014 г.)** и **530d N57 Euro 6** стали лучшими универсальными вариантами, тогда как ранние цепи **N47/N20**, пьезофорсунки **N53** и горячий развал **V8 N63** требуют прозрачной истории. Ухоженный **рестайлинговый LCI Luxury Line или M Sport** дарит максимум комфорта за свои деньги.'
    },
    engineCosts: {
      '520i-n20-184': { group: 'petrol-i4-turbo', avgFuelL100: 7.9, fuelPrice: 1.78, tax: 136, ins: 780, service: 360 },
      '523i-n53-204': { group: 'petrol-i6-na', avgFuelL100: 8.8, fuelPrice: 1.78, tax: 214, ins: 810, service: 440 },
      '528i-n53-258': { group: 'petrol-i6-na', avgFuelL100: 8.9, fuelPrice: 1.78, tax: 224, ins: 860, service: 450 },
      '528i-n20-245': { group: 'petrol-i4-turbo', avgFuelL100: 8, fuelPrice: 1.78, tax: 148, ins: 860, service: 380 },
      '530i-n53-272': { group: 'petrol-i6-na', avgFuelL100: 9, fuelPrice: 1.78, tax: 230, ins: 900, service: 460 },
      '535i-n55-306': { group: 'petrol-i6-turbo', avgFuelL100: 9.4, fuelPrice: 1.78, tax: 248, ins: 980, service: 480 },
      '550i-n63-407': { group: 'petrol-v8', avgFuelL100: 12.4, fuelPrice: 1.78, tax: 386, ins: 1320, service: 760 },
      '550i-n63tu-450': { group: 'petrol-v8', avgFuelL100: 11.8, fuelPrice: 1.78, tax: 344, ins: 1420, service: 740 },
      'activehybrid-5-340': { group: 'hybrid-i6', avgFuelL100: 8.2, fuelPrice: 1.78, tax: 218, ins: 1020, service: 540 },
      '518d-n47-143': { group: 'diesel-i4-n47', avgFuelL100: 5.5, fuelPrice: 1.62, tax: 210, ins: 720, service: 360 },
      '518d-b47-150': { group: 'diesel-i4-b47', avgFuelL100: 5.3, fuelPrice: 1.62, tax: 204, ins: 730, service: 350 },
      '520d-n47-184': { group: 'diesel-i4-n47', avgFuelL100: 5.7, fuelPrice: 1.62, tax: 228, ins: 780, service: 380 },
      '520d-b47-190': { group: 'diesel-i4-b47', avgFuelL100: 5.5, fuelPrice: 1.62, tax: 214, ins: 810, service: 360 },
      '525d-n57-204': { group: 'diesel-i6-n57', avgFuelL100: 6.4, fuelPrice: 1.62, tax: 344, ins: 860, service: 440 },
      '525d-n47-218': { group: 'diesel-i4-n47', avgFuelL100: 5.9, fuelPrice: 1.62, tax: 238, ins: 860, service: 440 },
      '530d-n57-245': { group: 'diesel-i6-n57', avgFuelL100: 6.6, fuelPrice: 1.62, tax: 356, ins: 940, service: 460 },
      '530d-n57-258': { group: 'diesel-i6-n57', avgFuelL100: 6.4, fuelPrice: 1.62, tax: 344, ins: 980, service: 470 },
      '535d-n57-300': { group: 'diesel-i6-n57', avgFuelL100: 6.9, fuelPrice: 1.62, tax: 368, ins: 1080, service: 520 },
      '535d-n57-313': { group: 'diesel-i6-n57', avgFuelL100: 6.8, fuelPrice: 1.62, tax: 360, ins: 1120, service: 540 },
      'm550d-n57s-381': { group: 'diesel-m550d', avgFuelL100: 8.1, fuelPrice: 1.62, tax: 392, ins: 1460, service: 760 }
    },
    groups: {
      'petrol-i4-turbo': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Avg–Good', note: 'Solid galvanized body; monitor front thrust-arm bushings.' },
            { source: 'ADAC Pannenstatistik', value: 'Watch Pre-15 Chain', note: 'Verify documented preventive maintenance before buying.' },
            { source: 'Owner Survey', value: '90.5% Satisfied', note: 'Praised for quiet cabin poise and long-distance comfort.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Mittel–Gut', note: 'Solide Karosserie; Zugstrebenlager vorn beobachten.' },
            { source: 'ADAC Pannenstatistik', value: 'Kette vor 2015 prüfen', note: 'Belegte Wartungshistorie vor dem Kauf prüfen.' },
            { source: 'Käufer-Feedback', value: '90,5 % zufrieden', note: 'Gelobt für Ruhe und souveränen Langstreckenkomfort.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Средний–хороший', note: 'Крепкий кузов; следите за сайлентблоками передних рычагов.' },
            { source: 'ADAC Pannenstatistik', value: 'Цепь до 2015 г.', note: 'Проверяйте подтверждённую историю обслуживания.' },
            { source: 'Опрос владельцев', value: '90,5% довольны', note: 'Ценят за тишину в салоне и комфорт на трассе.' }
          ]
        },
        extendedChecks: {
          en: ['Cold-start N20 engine and listen closely for high-pitched chain whine.', 'Check oil filter housing gasket and plastic coolant hose connections.', 'Verify smooth ZF 8HP shifts between 1st–3rd gears when warm.'],
          de: ['Kalten N20 starten und auf helles Kettenjaulen hören.', 'OFHG-Dichtung und Kühlmittelschläuche prüfen.', 'ZF-8HP-Schaltvorgänge warm zwischen Gang 1 und 3 testen.'],
          ru: ['Запустите холодный N20 и послушайте вой цепи.', 'Проверьте прокладку OFHG и патрубки ОЖ.', 'Проверьте плавность ZF 8HP с 1-й по 3-ю на горячую.']
        },
        savingsNote: { en: 'Lower 2.0L displacement tax and modest fuel bills versus 6-cylinder siblings.', de: 'Geringere 2,0L-Steuer und niedrigerer Verbrauch als Sechszylinder.', ru: 'Ниже налог за 2.0L и расход по сравнению с R6.' },
        market: {
          supplyDemand: { en: 'Broad EU choice of post-2011 520i and 528i sedans.', de: 'Breites Angebot an 520i und 528i ab 2011.', ru: 'Широкий выбор 520i и 528i с 2011 года.' },
          sweetSpot: { en: '2015–2016 LCI Luxury Line under 115,000 km (€15,500–€19,500).', de: 'LCI 2015–2016 Luxury Line unter 115 Tkm (15.500–19.500 €).', ru: 'LCI 2015–2016 Luxury Line до 115 тыс. км (€15 500–19 500).' },
          outlook3to5yr: { en: 'Steady softening (~€11,000–€14,000 in 3–5 yrs) with reliable Euro 6 demand.', de: 'Ruhiger Verlauf (~11.000–14.000 € in 3–5 J.) dank Euro 6.', ru: 'Плавное снижение (~€11 000–14 000 за 3–5 лет).' }
        },
        watchoutExtra: {
          en: ['Inspect front thrust-arm bushings for cracking or knocking over bumps.', 'Test all electronic parking sensors and iDrive controller responsiveness.'],
          de: ['Zugstrebenlager vorn auf Spiel und Poltern prüfen.', 'Parksensoren und iDrive-Drehregler komplett testen.'],
          ru: ['Проверьте сайлентблоки передних растяжек на стук.', 'Проверьте парктроники и отклик контроллера iDrive.']
        }
      },
      'petrol-i6-na': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Good Shell', note: 'Solid galvanized body; monitor front thrust-arm bushings.' },
            { source: 'ADAC Pannenstatistik', value: 'NOx / Injector Alerts', note: 'Verify documented preventive maintenance before buying.' },
            { source: 'Owner Survey', value: '91.8% Enthusiasts', note: 'Praised for quiet cabin poise and long-distance comfort.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solider Aufbau', note: 'Solide Karosserie; Zugstrebenlager vorn beobachten.' },
            { source: 'ADAC Pannenstatistik', value: 'NOx- / Injektor-Risiko', note: 'Belegte Wartungshistorie vor dem Kauf prüfen.' },
            { source: 'Käufer-Feedback', value: '91,8 % Fans', note: 'Gelobt für Ruhe und souveränen Langstreckenkomfort.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкий кузов', note: 'Крепкий кузов; следите за сайлентблоками передних рычагов.' },
            { source: 'ADAC Pannenstatistik', value: 'Ошибки NOx / форсунок', note: 'Проверяйте подтверждённую историю обслуживания.' },
            { source: 'Опрос владельцев', value: '91,8% энтузиастов', note: 'Ценят за тишину в салоне и комфорт на трассе.' }
          ]
        },
        extendedChecks: {
          en: ['Confirm documented Index-11 piezo injectors and recent HPFP receipts.', 'Start stone cold and verify zero idle shake or misfire codes.', 'Ask about electric water pump replacement history around 120–150k km.'],
          de: ['Belege für Index-11-Injektoren und HDP einfordern.', 'Kaltstart auf absolut runden Leerlauf testen.', 'Tausch der elektrischen Wasserpumpe prüfen.'],
          ru: ['Спросите чеки на форсунки Index 11 и ТНВД.', 'Запустите холодный мотор — проверьте ровность холостых.', 'Уточните историю замены электропомпы.']
        },
        savingsNote: { en: 'No turbocharger or particulate filter complexity — reserve cash for piezo injectors.', de: 'Kein Turbolader oder DPF — Rücklage für Piezo-Injektoren planen.', ru: 'Нет турбины и DPF — держите резерв на форсунки.' },
        market: {
          supplyDemand: { en: 'Scarce pre-LCI and early LCI supply; clean examples sell quickly.', de: 'Knappes Angebot — gepflegte Exemplare sind rasch weg.', ru: 'Небольшой выбор — живые авто уходят быстро.' },
          sweetSpot: { en: '2010–2012 528i/530i with documented Index-11 injectors (€14,500–€18,500).', de: '528i/530i (2010–2012) mit belegten Index-11 (14.500–18.500 €).', ru: '528i/530i (2010–2012) с Index 11 (€14 500–18 500).' },
          outlook3to5yr: { en: 'Collector support stabilizes clean NA sixes (~€12,500–€16,500 in 3–5 yrs).', de: 'Sammlernachfrage stützt Preise (~12.500–16.500 € in 3–5 J.).', ru: 'Спрос ценителей держит цену (~€12 500–16 500).' }
        },
        watchoutExtra: {
          en: ['Inspect valve cover gasket above exhaust manifold for burnt oil odor.', 'Verify smooth rear air-spring leveling on cars with adaptive suspension.'],
          de: ['Ventildeckeldichtung auf Brandgeruch prüfen.', 'Hinterachs-Luftfederung (falls verbaut) auf Dichtheit prüfen.'],
          ru: ['Проверьте клапанную крышку на запах горелого масла.', 'Проверьте уровень задней пневмы (если есть).']
        }
      },
      'petrol-i6-turbo': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Good Chassis', note: 'Solid galvanized body; monitor front thrust-arm bushings.' },
            { source: 'ADAC Pannenstatistik', value: 'Water Pump / Pipe', note: 'Verify documented preventive maintenance before buying.' },
            { source: 'Owner Survey', value: '92.4% Satisfied', note: 'Praised for quiet cabin poise and long-distance comfort.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Fahrwerk', note: 'Solide Karosserie; Zugstrebenlager vorn beobachten.' },
            { source: 'ADAC Pannenstatistik', value: 'Wasserpumpe / Pipe', note: 'Belegte Wartungshistorie vor dem Kauf prüfen.' },
            { source: 'Käufer-Feedback', value: '92,4 % zufrieden', note: 'Gelobt für Ruhe und souveränen Langstreckenkomfort.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкое шасси', note: 'Крепкий кузов; следите за сайлентблоками передних рычагов.' },
            { source: 'ADAC Pannenstatistik', value: 'Помпа / чарджпайп', note: 'Проверяйте подтверждённую историю обслуживания.' },
            { source: 'Опрос владельцев', value: '92,4% довольны', note: 'Ценят за тишину в салоне и комфорт на трассе.' }
          ]
        },
        extendedChecks: {
          en: ['Check whether an aluminum charge pipe has replaced the brittle plastic unit.', 'Inspect serpentine belt near OFHG for oil mist or fraying.', 'Review electric water pump and ZF 8HP fluid service invoices.'],
          de: ['Prüfen, ob bereits eine Alu-Chargepipe verbaut ist.', 'Keilrippenriemen nahe OFHG auf Ölnebel prüfen.', 'Rechnungen für Wasserpumpe und ZF-8HP-Öl prüfen.'],
          ru: ['Проверьте, стоит ли алюминиевый чарджпайп.', 'Осмотрите ремень у стакана фильтра на масло.', 'Сверьте чеки на электропомпу и масло ZF 8HP.']
        },
        savingsNote: { en: 'Solenoid injectors eliminate costly N53/N54 piezo replacement bills.', de: 'Magnet-Injektoren sparen teure Piezo-Injektor-Rechnungen.', ru: 'Соленоидные форсунки дешевле пьезо N53/N54.' },
        market: {
          supplyDemand: { en: 'Moderate EU supply; well-optioned LCI 535i sedans are prized.', de: 'Mäßiges Angebot — gute LCI-535i sind sehr gesucht.', ru: 'Средний выбор — богатые рест 535i ценятся высоко.' },
          sweetSpot: { en: '2014–2016 LCI 535i with NBT and full service history (€19,500–€24,500).', de: 'LCI-535i (2014–2016) mit NBT & Scheckheft (19.500–24.500 €).', ru: 'LCI 535i (2014–2016) с NBT и историей (€19 500–24 500).' },
          outlook3to5yr: { en: 'Strong retention (~€15,500–€20,500 in 3–5 yrs) as classic BMW 3.0T.', de: 'Hoher Werterhalt (~15.500–20.500 € in 3–5 J.).', ru: 'Отличная сохранность цены (~€15 500–20 500).' }
        },
        watchoutExtra: {
          en: ['Check intake valves for carbon buildup symptoms under heavy boost.', 'Verify zero differential seepage and even tyre wear across all corners.'],
          de: ['Auf Ruckeln unter Volllast (Verkokung) achten.', 'Differenzial auf Dichtheit und Reifenbild prüfen.'],
          ru: ['Проверьте на рывки под нагрузкой (нагар впуска).', 'Осмотрите редуктор и равномерность износа шин.']
        }
      },
      'petrol-v8': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Check Leaks', note: 'Solid galvanized body; monitor front thrust-arm bushings.' },
            { source: 'ADAC Pannenstatistik', value: 'High Repair Bills', note: 'Verify documented preventive maintenance before buying.' },
            { source: 'Owner Survey', value: 'Thrilling Yet Costly', note: 'Praised for quiet cabin poise and long-distance comfort.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Leckagen prüfen', note: 'Solide Karosserie; Zugstrebenlager vorn beobachten.' },
            { source: 'ADAC Pannenstatistik', value: 'Hohe Reparaturkosten', note: 'Belegte Wartungshistorie vor dem Kauf prüfen.' },
            { source: 'Käufer-Feedback', value: 'Stark, aber teuer', note: 'Gelobt für Ruhe und souveränen Langstreckenkomfort.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Проверь течи', note: 'Крепкий кузов; следите за сайлентблоками передних рычагов.' },
            { source: 'ADAC Pannenstatistik', value: 'Дорогой ремонт', note: 'Проверяйте подтверждённую историю обслуживания.' },
            { source: 'Опрос владельцев', value: 'Мощно, но дорого', note: 'Ценят за тишину в салоне и комфорт на трассе.' }
          ]
        },
        extendedChecks: {
          en: ['Idle warm for 5 minutes then rev sharply — reject any blue oil smoke.', 'Demand complete receipts for injectors, coolant lines, and valve seals.', 'Inspect the entire hot-V valley for dried pink/white coolant residue.'],
          de: ['5 Min. warm im Leerlauf, dann Gas — kein blauer Rauch.', 'Belege für Injektoren, Schläuche und Schaftdichtungen.', 'Heißes V auf eingetrocknete Kühlmittelspuren prüfen.'],
          ru: ['5 минут на холостых, затем газ — без синего дыма.', 'Требуйте чеки на форсунки, патрубки и колпачки.', 'Осмотрите развал V8 на следы антифриза.']
        },
        savingsNote: { en: 'Low purchase price offsets steep V8 upkeep only if you buy thoroughly serviced examples.', de: 'Günstiger Kaufpreis lohnt sich nur bei penibel gewarteten Exemplaren.', ru: 'Низкая цена покупки оправдана лишь при живой истории.' },
        market: {
          supplyDemand: { en: 'Small niche pool; heavily documented N63TU LCI cars are far safer.', de: 'Kleiner Nischenmarkt — belegte N63TU-LCI sind sicherer.', ru: 'Узкий рынок — обслуженный N63TU гораздо безопаснее.' },
          sweetSpot: { en: '2014–2016 550i N63TU with documented service campaigns (€24,000–€29,500).', de: '550i N63TU (2014–2016) mit belegten Maßnahmen (24.000–29.500 €).', ru: '550i N63TU (2014–2016) с историей (€24 000–29 500).' },
          outlook3to5yr: { en: 'High upkeep limits buyer pool (~€16,000–€22,000 in 3–5 yrs).', de: 'Hohe Kosten bremsen Preise (~16.000–22.000 € in 3–5 J.).', ru: 'Высокое ТО сдерживает цены (~€16 000–22 000).' }
        },
        watchoutExtra: {
          en: ['Test battery health — N63 parasitic drain eats weak AGM batteries fast.', 'Listen for front air/adaptive suspension clunks on sharp potholes.'],
          de: ['AGM-Batteriezustand prüfen (hoher Ruhestrom).', 'Vorderachslager und adaptive Dämpfer testen.'],
          ru: ['Проверьте АКБ AGM — высокий ток утечки.', 'Проверьте передние рычаги и адаптивные амортизаторы.']
        }
      },
      'hybrid-i6': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Rare Specialist', note: 'Solid galvanized body; monitor front thrust-arm bushings.' },
            { source: 'ADAC Pannenstatistik', value: 'HV Diagnostics', note: 'Verify documented preventive maintenance before buying.' },
            { source: 'Owner Survey', value: 'Unique Cruiser', note: 'Praised for quiet cabin poise and long-distance comfort.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Exot / Spezialist', note: 'Solide Karosserie; Zugstrebenlager vorn beobachten.' },
            { source: 'ADAC Pannenstatistik', value: 'HV-Diagnose Pflicht', note: 'Belegte Wartungshistorie vor dem Kauf prüfen.' },
            { source: 'Käufer-Feedback', value: 'Einzigartiger Gleiter', note: 'Gelobt für Ruhe und souveränen Langstreckenkomfort.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Редкий гибрид', note: 'Крепкий кузов; следите за сайлентблоками передних рычагов.' },
            { source: 'ADAC Pannenstatistik', value: 'Диагностика ВВБ', note: 'Проверяйте подтверждённую историю обслуживания.' },
            { source: 'Опрос владельцев', value: 'Особый характер', note: 'Ценят за тишину в салоне и комфорт на трассе.' }
          ]
        },
        extendedChecks: {
          en: ['Pull full BMW high-voltage battery cell-balance report before purchase.', 'Verify electric AC compressor and hybrid cooling valves operate quietly.', 'Confirm smooth electric-to-petrol restarts in stop-and-go city traffic.'],
          de: ['Vollständigen HV-Zellzustand bei BMW auslesen lassen.', 'E-Klimakompressor und Hybrid-Ventile prüfen.', 'Sanfte Übergänge zwischen E-Motor und N55 testen.'],
          ru: ['Считайте отчёт о состоянии ячеек ВВБ в BMW.', 'Проверьте эл. компрессор и клапаны охлаждения.', 'Проверьте плавность переходов E-мотор/N55.']
        },
        savingsNote: { en: 'Lower urban fuel burn than pure 535i, though HV repair risk offsets fuel savings.', de: 'Sparsamer im Stadtverkehr als 535i, aber HV-Risiko bleibt.', ru: 'Ниже расход в городе, но риск ВВБ перекрывает экономию.' },
        market: {
          supplyDemand: { en: 'Very rare across Germany and EU — expect patient searching.', de: 'Sehr seltenes Angebot in ganz Europa.', ru: 'Очень редкий автомобиль на европейском рынке.' },
          sweetSpot: { en: 'Documented 2013–2015 example with fresh HV battery check (€17,500–€21,500).', de: 'Gepflegter 2013–2015 mit aktuellem HV-Check (17.500–21.500 €).', ru: '2013–2015 с проверенной ВВБ (€17 500–21 500).' },
          outlook3to5yr: { en: 'Slow, niche resale (~€12,500–€16,500 in 3–5 yrs) tied closely to HV health.', de: 'Nischenmarkt (~12.500–16.500 € in 3–5 J.).', ru: 'Нишевый спрос (~€12 500–16 500 за 3–5 лет).' }
        },
        watchoutExtra: {
          en: ['Check plastic charge pipe and OFHG gasket as on any N55 engine.', 'Verify the compact 375 L boot fits your regular luggage or stroller.'],
          de: ['Plastik-Chargepipe und OFHG-Dichtung wie beim N55 prüfen.', 'Prüfen, ob der kleine 375-L-Kofferraum im Alltag reicht.'],
          ru: ['Проверьте чарджпайп и OFHG как на любом N55.', 'Проверьте, хватит ли багажника 375 л.']
        }
      },
      'diesel-i4-n47': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Good Chassis', note: 'Solid galvanized body; monitor front thrust-arm bushings.' },
            { source: 'ADAC Pannenstatistik', value: 'Chain #1 Check', note: 'Verify documented preventive maintenance before buying.' },
            { source: 'Owner Survey', value: '90.8% Satisfied', note: 'Praised for quiet cabin poise and long-distance comfort.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Fahrwerk', note: 'Solide Karosserie; Zugstrebenlager vorn beobachten.' },
            { source: 'ADAC Pannenstatistik', value: 'Kette wichtigster Punkt', note: 'Belegte Wartungshistorie vor dem Kauf prüfen.' },
            { source: 'Käufer-Feedback', value: '90,8 % zufrieden', note: 'Gelobt für Ruhe und souveränen Langstreckenkomfort.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкое шасси', note: 'Крепкий кузов; следите за сайлентблоками передних рычагов.' },
            { source: 'ADAC Pannenstatistik', value: 'Цепь — главная проверка', note: 'Проверяйте подтверждённую историю обслуживания.' },
            { source: 'Опрос владельцев', value: '90,8% довольны', note: 'Ценят за тишину в салоне и комфорт на трассе.' }
          ]
        },
        extendedChecks: {
          en: ['Listen dead cold at the firewall side for metallic timing chain scraping.', 'Request receipts proving updated timing chain guides or 12–15k oil changes.', 'Inspect tailpipe for soot indicating cracked or gutted particulate filter.'],
          de: ['Kalten Motor hinten auf metallisches Kettenschaben prüfen.', 'Belege für Kettenwechsel oder 15-Tkm-Öl prüfen.', 'Endrohr auf Rußfreiheit (intakter DPF) kontrollieren.'],
          ru: ['Послушайте заднюю цепь на холодном моторе.', 'Спросите чеки на цепь или масло раз в 15 тыс.', 'Проверьте чистоту выхлопной трубы (DPF).']
        },
        savingsNote: { en: 'Low fuel consumption and huge independent parts market keep daily driving cheap.', de: 'Niedriger Verbrauch und riesiger Teilemarkt halten Kosten klein.', ru: 'Низкий расход и дешёвые запчасти.' },
        market: {
          supplyDemand: { en: 'Enormous German fleet pool — be picky about history and condition.', de: 'Riesiges Flottenangebot — auf lückenlose Pflege achten.', ru: 'Огромный выбор — выбирайте только с чистой историей.' },
          sweetSpot: { en: '2012–2014 520d with ZF 8HP and documented chain service (€12,500–€15,800).', de: '520d (2012–2014) mit ZF 8HP & belegter Kette (12.500–15.800 €).', ru: '520d (2012–2014) с ZF 8HP и новой цепью (€12 500–15 800).' },
          outlook3to5yr: { en: 'Mature pricing (~€8,500–€11,500 in 3–5 yrs) with strong export floor.', de: 'Ausgereifte Preise (~8.500–11.500 € in 3–5 J.).', ru: 'Стабильные цены (~€8 500–11 500 за 3–5 лет).' }
        },
        watchoutExtra: {
          en: ['Check crank pulley harmonic balancer for rubber cracks on cold idle.', 'Verify smooth warm shifting of the ZF 8HP automatic gearbox.'],
          de: ['Schwingungsdämpfer an der Kurbelwelle auf Risse prüfen.', 'Sanfte Schaltvorgänge der ZF 8HP warm testen.'],
          ru: ['Осмотрите демпфер коленвала на трещины.', 'Проверьте мягкость переключений ZF 8HP.']
        }
      },
      'diesel-i4-b47': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Very Good', note: 'Solid galvanized body; monitor front thrust-arm bushings.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Callout Rate', note: 'Verify documented preventive maintenance before buying.' },
            { source: 'Owner Survey', value: '93.6% Recommended', note: 'Praised for quiet cabin poise and long-distance comfort.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Sehr gut', note: 'Solide Karosserie; Zugstrebenlager vorn beobachten.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'Belegte Wartungshistorie vor dem Kauf prüfen.' },
            { source: 'Käufer-Feedback', value: '93,6 % Empfehlung', note: 'Gelobt für Ruhe und souveränen Langstreckenkomfort.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Очень хороший', note: 'Крепкий кузов; следите за сайлентблоками передних рычагов.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие поломки', note: 'Проверяйте подтверждённую историю обслуживания.' },
            { source: 'Опрос владельцев', value: '93,6% рекомендуют', note: 'Ценят за тишину в салоне и комфорт на трассе.' }
          ]
        },
        extendedChecks: {
          en: ['Verify BMW EGR cooler safety recall invoice is stamped complete.', 'Inspect exhaust tip for spotless metal confirming healthy Euro 6 DPF.', 'Confirm ZF 8HP automatic oil pan service if mileage exceeds 90,000 km.'],
          de: ['BMW-Rückruf für AGR-Kühler schriftlich belegen lassen.', 'Blankes Auspuffendrohr auf intakten DPF prüfen.', 'ZF-8HP-Ölservice ab ca. 90.000 km kontrollieren.'],
          ru: ['Проверьте штамп отзыва BMW по охладителю EGR.', 'Проверьте чистоту выхлопной трубы (DPF).', 'Уточните замену масла ZF 8HP после 90 тыс. км.']
        },
        savingsNote: { en: 'Euro 6 B47 combines N47-beating reliability with 5.1–5.9 L/100km economy.', de: 'B47 vereint top Haltbarkeit mit minimalem Dieselverbrauch.', ru: 'B47 сочетает надёжность и расход 5,1–5,9 л/100 км.' },
        market: {
          supplyDemand: { en: 'Very healthy German LCI supply — easy to find Luxury or M Sport trim.', de: 'Sehr gutes LCI-Angebot in Luxury Line und M Sport.', ru: 'Отличный выбор LCI в Luxury Line и M Sport.' },
          sweetSpot: { en: '2015–2016 520d Luxury Line ZF 8HP under 130,000 km (€15,500–€19,500).', de: '520d LCI (2015–2016) Luxury Line <130 Tkm (15.500–19.500 €).', ru: '520d LCI (2015–2016) до 130 тыс. км (€15 500–19 500).' },
          outlook3to5yr: { en: 'Strongest value retention in the F10 range (~€11,500–€15,000 in 3–5 yrs).', de: 'Stärkster Werterhalt im F10 (~11.500–15.000 € in 3–5 J.).', ru: 'Лучший остаток цены в серии (~€11 500–15 000).' }
        },
        watchoutExtra: {
          en: ['Inspect intake manifold swirl flaps on cars used heavily in city traffic.', 'Test Adaptive LED headlights and iDrive NBT navigation functionality.'],
          de: ['Ansaugbrücke bei Kurzstrecken-Autos auf Verkokung prüfen.', 'Adaptive LED-Scheinwerfer und NBT-Navi prüfen.'],
          ru: ['Проверьте впускной коллектор на сажу.', 'Проверьте фары Adaptive LED и навигацию NBT.']
        }
      },
      'diesel-i6-n57': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Very Good', note: 'Solid galvanized body; monitor front thrust-arm bushings.' },
            { source: 'ADAC Pannenstatistik', value: 'Strong Cruiser', note: 'Verify documented preventive maintenance before buying.' },
            { source: 'Owner Survey', value: '94.1% Flagship Pick', note: 'Praised for quiet cabin poise and long-distance comfort.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Sehr gut', note: 'Solide Karosserie; Zugstrebenlager vorn beobachten.' },
            { source: 'ADAC Pannenstatistik', value: 'Zuverlässiger Langläufer', note: 'Belegte Wartungshistorie vor dem Kauf prüfen.' },
            { source: 'Käufer-Feedback', value: '94,1 % Top-Wahl', note: 'Gelobt für Ruhe und souveränen Langstreckenkomfort.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Очень хороший', note: 'Крепкий кузов; следите за сайлентблоками передних рычагов.' },
            { source: 'ADAC Pannenstatistik', value: 'Надёжный трассовик', note: 'Проверяйте подтверждённую историю обслуживания.' },
            { source: 'Опрос владельцев', value: '94,1% лучший выбор', note: 'Ценят за тишину в салоне и комфорт на трассе.' }
          ]
        },
        extendedChecks: {
          en: ['Listen dead cold for any rear timing chain rattle near the firewall.', 'Verify EGR cooler recall completion and 10–15k km oil-change history.', 'Inspect ZF 8HP70 pan, rear diff seals, and front thrust-arm bushings.'],
          de: ['Kaltstart hinten am Block auf Kettengeräusche hören.', 'AGR-Rückruf und 10–15 Tkm-Ölwechsel belegen lassen.', 'ZF-Ölwanne, Differenzial und Zugstreben prüfen.'],
          ru: ['На холодную послушайте заднюю цепь ГРМ.', 'Проверьте отзыв EGR и масло раз в 10–15 тыс.', 'Осмотрите поддон АКПП, редуктор и рычаги.']
        },
        savingsNote: { en: 'Unmatched blend of 540–630 Nm thrust and ~6.4 L/100km long-distance economy.', de: 'Unübertroffene Kombination aus 540–630 Nm und ~6,4 L/100km.', ru: 'Лучшее сочетание 540–630 Н·м и расхода ~6,4 л.' },
        market: {
          supplyDemand: { en: 'Healthy supply, though clean unmodified LCI 530d/535d sell quickly.', de: 'Gutes Angebot — originale LCI-530d/535d sind schnell weg.', ru: 'Выбор есть, но стоковые 530d/535d уходят быстро.' },
          sweetSpot: { en: '2014–2016 530d (258 HP) Euro 6 under 145,000 km (€18,500–€23,500).', de: '530d Euro 6 (2014–2016) unter 145 Tkm (18.500–23.500 €).', ru: '530d Euro 6 (2014–2016) до 145 тыс. км (€18 500–23 500).' },
          outlook3to5yr: { en: 'Blue-chip depreciation (~€13,500–€18,500 in 3–5 yrs) backed by I6 demand.', de: 'Sehr stabiler Restwert (~13.500–18.500 € in 3–5 J.).', ru: 'Высочайшая ликвидность (~€13 500–18 500).' }
        },
        watchoutExtra: {
          en: ['Inspect AdBlue dosing tank/sensor on Euro 6 BluePerformance cars.', 'Check for mismatched tyre wear or remapped ECU history on 535d.'],
          de: ['AdBlue-System bei Euro-6-Modellen auf Fehler prüfen.', 'Auf Tuning-Spuren und gleichmäßige Reifen achten.'],
          ru: ['Проверьте систему AdBlue на версиях Euro 6.', 'Проверьте отсутствие чипа и равномерность шин.']
        }
      },
      'diesel-m550d': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Check Drivetrain', note: 'Solid galvanized body; monitor front thrust-arm bushings.' },
            { source: 'ADAC Pannenstatistik', value: 'High Complexity', note: 'Verify documented preventive maintenance before buying.' },
            { source: 'Owner Survey', value: 'Brutal Performer', note: 'Praised for quiet cabin poise and long-distance comfort.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Antrieb prüfen', note: 'Solide Karosserie; Zugstrebenlager vorn beobachten.' },
            { source: 'ADAC Pannenstatistik', value: 'Hohe Komplexität', note: 'Belegte Wartungshistorie vor dem Kauf prüfen.' },
            { source: 'Käufer-Feedback', value: 'Brutaler Express', note: 'Gelobt für Ruhe und souveränen Langstreckenkomfort.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Проверь привод', note: 'Крепкий кузов; следите за сайлентблоками передних рычагов.' },
            { source: 'ADAC Pannenstatistik', value: 'Сложная техника', note: 'Проверяйте подтверждённую историю обслуживания.' },
            { source: 'Опрос владельцев', value: 'Ураганный дизель', note: 'Ценят за тишину в салоне и комфорт на трассе.' }
          ]
        },
        extendedChecks: {
          en: ['Demand un-tuned stock ECU and strict 7.5–10k km oil-change documentation.', 'Test tight full-lock parking turns for any xDrive transfer-case judder.', 'Inspect all three turbochargers and boost hoses for oil mist or leaks.'],
          de: ['Unbedingt ungetunt mit 7,5–10 Tkm-Ölwechseln kaufen.', 'Bei vollem Lenkeinschlag auf VTG-Ruckeln achten.', 'Alle drei Turbolader und Rohre auf Ölnebel prüfen.'],
          ru: ['Требуйте сток без чипа и масло раз в 7,5–10 тыс.', 'Проверьте полный выворот руля без рывков раздатки.', 'Осмотрите все три турбины и патрубки.']
        },
        savingsNote: { en: 'Cheaper to fuel than a V8 M5, but maintenance costs rival true M cars.', de: 'Sparsamer als der M5, aber Wartung auf M-Niveau.', ru: 'Экономичнее M5, но ремонт сопоставим с M-серией.' },
        market: {
          supplyDemand: { en: 'Rare collector pool; most cheap examples carry heavy mileage.', de: 'Sehr seltener Markt — günstige Autos haben oft hohe Laufleistung.', ru: 'Редкий рынок — дешёвые экземпляры сильно изношены.' },
          sweetSpot: { en: '2014–2016 stock M550d xDrive under 130,000 km (€27,000–€34,000).', de: 'Originaler M550d (2014–2016) <130 Tkm (27.000–34.000 €).', ru: 'Стоковый M550d (2014–2016) до 130 тыс. км (€27 000–34 000).' },
          outlook3to5yr: { en: 'Strong M Performance floor (~€20,000–€26,000 in 3–5 yrs) for stock cars.', de: 'Starker Werterhalt (~20.000–26.000 € in 3–5 J.) für Originale.', ru: 'Крепкая цена (~€20 000–26 000) на стоковые авто.' }
        },
        watchoutExtra: {
          en: ['Verify matched BMW star-marked tyres to protect the xDrive transfer case.', 'Listen cold for rear timing chain rattle and inspect front driveshaft boots.'],
          de: ['Stern-markierte Reifen mit gleichem Profil prüfen.', 'Kette kalt abhören und vordere Antriebswellen prüfen.'],
          ru: ['Проверьте шины со звездой BMW для защиты xDrive.', 'Послушайте цепь и осмотрите передние приводы.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2013 LCI Facelift Upgrades', de: 'LCI-Facelift-Upgrades (07/2013)', ru: 'Обновления рестайлинга LCI (07/2013)' },
      faceliftKicker: { en: 'LCI 2013', de: 'LCI 2013', ru: 'LCI 2013' },
      trims: [
        {
          id: 'basis',
          tierClass: 'tier-2',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Basis', de: 'Basis', ru: 'Basis' },
          delta: { en: '-€1,500 – €2,200', de: '-1.500 – 2.200 €', ru: '-€1 500 – €2 200' },
          isSweetSpot: false,
          summary: { en: '17" alloys, dual-zone climate, cloth seats, Business iDrive.', de: '17"-Alufelgen, Klimaautomatik, Stoffsitze, Business-iDrive.', ru: 'Диски 17", климат-контроль, ткань, базовый iDrive.' },
          highlights: { en: ['6 Airbags & DSC', '17" Alloy Wheels', 'Dual-Zone Climate'], de: ['6 Airbags & DSC', '17"-Alufelgen', 'Klimaautomatik'], ru: ['6 подушек и DSC', 'Диски 17"', 'Климат-контроль'] }
        },
        {
          id: 'modern-line',
          tierClass: 'tier-4',
          tier: { en: 'Design', de: 'Designlinie', ru: 'Дизайн' },
          name: { en: 'Modern Line', de: 'Modern Line', ru: 'Modern Line' },
          delta: { en: '-€400 – €800', de: '-400 – 800 €', ru: '-€400 – €800' },
          isSweetSpot: false,
          summary: { en: 'Satin-aluminum kidney slats, light interior wood/leather theme, 18" wheels.', de: 'Satinierte Alu-Nieren, helles Interieur-Konzept, 18"-Felgen.', ru: 'Матовый алюминий решётки, светлый салон, диски 18".' },
          highlights: { en: ['Satin-Alu Trim', '18" Turbine Wheels', 'Ambient Lighting'], de: ['Satin-Alu-Exterieur', '18"-Turbinenräder', 'Ambientelicht'], ru: ['Декор Satin-Alu', 'Диски 18"', 'Подсветка салона'] }
        },
        {
          id: 'luxury-line',
          tierClass: 'tier-6',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Luxury Line', de: 'Luxury Line', ru: 'Luxury Line' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Classic chrome exterior slats, 18" multi-spoke 454 wheels, Dakota leather & ambient lighting.', de: 'Edle Chrom-Akzente, 18"-Vielspeiche 454, Dakota-Leder & Ambientelicht.', ru: 'Классический хром, диски 18" 454, кожа Dakota и атмосферная подсветка.' },
          highlights: { en: ['Chrome Exterior Pack', '18" Style 454 Wheels', 'Dakota Leather'], de: ['Chrom-Exterieurpaket', '18" Vielspeiche 454', 'Dakota-Leder'], ru: ['Хром-пакет', 'Диски 18" 454', 'Кожа Dakota'] }
        },
        {
          id: 'm-sport',
          tierClass: 'tier-9',
          tier: { en: 'Sport Flagship', de: 'Sport-Topmodell', ru: 'Спорт-флагман' },
          name: { en: 'M Sportpaket', de: 'M Sportpaket', ru: 'M Sportpaket' },
          delta: { en: '+€2,000 – €3,500', de: '+2.000 – 3.500 €', ru: '+€2 000 – €3 500' },
          isSweetSpot: false,
          summary: { en: 'M aero bumpers, Shadow Line, sport suspension, 18–19" M wheels & sport seats.', de: 'M-Aerodynamikpaket, Shadow Line, Sportfahrwerk, 18–19"-M-Räder & Sportsitze.', ru: 'М-обвес, Shadow Line, спортподвеска, диски M и спорткресла.' },
          highlights: { en: ['M Aero Body Kit', 'M Sport Suspension', 'M Sport Steering Wheel'], de: ['M-Aerodynamikpaket', 'M-Sportfahrwerk', 'M-Lederlenkrad'], ru: ['М-обвес кузова', 'М-подвеска', 'М-руль'] }
        }
      ],
      matrix: [
        { feature: { en: 'Dual-Zone Climate', de: '2-Zonen-Klimaautomatik', ru: '2-зонный климат' }, vals: ['std', 'std', 'std', 'std'] },
        { feature: { en: '18" Alloy Wheels', de: '18"-Alufelgen', ru: 'Диски 18"' }, vals: ['opt', 'std', 'std', 'std'] },
        { feature: { en: 'Dakota Leather Trim', de: 'Dakota-Lederausstattung', ru: 'Кожа Dakota' }, vals: ['opt', 'opt', 'std', 'opt'] },
        { feature: { en: 'Ambient Interior Light', de: 'Ambientebeleuchtung', ru: 'Атмосферная подсветка' }, vals: ['no', 'std', 'std', 'std'] },
        { feature: { en: 'Adaptive LED Headlights', de: 'Adaptive LED-Scheinwerfer', ru: 'Фары Adaptive LED' }, vals: ['no', 'opt', 'opt', 'opt'] },
        { feature: { en: 'M Aero & Sport Seats', de: 'M-Aerodynamik & Sportsitze', ru: 'М-обвес и спорткресла' }, vals: ['no', 'no', 'no', 'std'] }
      ],
      interiorNotes: {
        en: ['Physical iDrive shortcut buttons, clear analog/digital dials, and optional multi-contour Comfort seats set the class benchmark.'],
        de: ['Echte iDrive-Direkttasten, klare Instrumente und optionale Komfortsitze setzen bis heute Maßstäbe in der Klasse.'],
        ru: ['Физические кнопки iDrive, читаемые приборы и опциональные комфортные сиденья задают эталон класса.']
      },
      cabinByPowertrain: {
        diesel: {
          en: 'Six-cylinder 530d/535d units whisper at idle; four-cylinder B47 LCI is far quieter than early N47 cars.',
          de: 'Die Sechszylinder 530d/535d laufen flüsterleise; der LCI-B47 ist deutlich ruhiger als frühe N47.',
          ru: 'Шестёрки 530d/535d шепчут на холостых; B47 заметно тише раннего N47.'
        },
        petrol: {
          en: 'Near-silent idle across all petrol models, with effortless straight-six sound on 523i–535i.',
          de: 'Kaum hörbarer Leerlauf bei allen Benzinern, dazu samtiger Sechszylinder-Klang in 523i–535i.',
          ru: 'Едва слышный холостой ход у всех бензинов и бархатный тембр R6 на 523i–535i.'
        }
      },
      faceliftUpgrades: {
        en: ['07/2013 LCI refresh introduced refined bumpers, L-shaped LED taillights, optional Adaptive LED headlights, faster NBT iDrive Touch, mirror turn signals, and Euro 6 B47 diesels from 07/2014.'],
        de: ['Das LCI-Facelift (07/2013) brachte schärfere Schürzen, L-förmige LED-Rückleuchten, optionale Adaptive LED-Scheinwerfer, schnelleres NBT-iDrive-Touch, Spiegelblinker und ab 07/2014 die Euro-6-B47-Diesel.'],
        ru: ['Рестайлинг LCI (07/2013) привнёс обновлённые бамперы, L-образные LED-фонари, опцию Adaptive LED, быструю мультимедиа NBT Touch, поворотники в зеркалах и дизели Euro 6 B47 с 07/2014.']
      }
    }
  }
});
