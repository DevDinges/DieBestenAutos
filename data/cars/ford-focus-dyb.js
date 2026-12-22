// AutoDuel Everyday Vehicle Data — ford-focus-dyb
registerAutoDuelVehicle({
  roster: {
    id: 'ford-focus-dyb',
    number: '48',
    carType: 'sedan',
    gridOrder: 48,
    gridLabel: 'Ford Focus (DYB)',
    yearMake: '2011-2018 FORD',
    shortTitle: 'FOCUS (DYB)',
    fullName: '2011-2018 Ford Focus Turnier (DYB)',
    rarityClass: 'rarity-common',
    rarityLabel: { en: 'COMPACT ESTATE', de: 'KOMPAKT-KOMBI', ru: 'КОМПАКТНЫЙ УНИВЕРСАЛ' },
    drivetrain: 'FWD',
    image: 'assets/ford-focus-dyb.webp',
    defaultEngineId: '1.5-ecoboost-150',
    productionSite: {
      country: 'DE',
      en: 'Germany (Saarlouis)',
      de: 'Deutschland (Saarlouis)',
      ru: 'Германия (Зарлуи)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: { en: 'Balanced Control-Blade Multi-Link', de: 'Ausgewogenes Mehrlenkerfahrwerk', ru: 'Сбалансированная многорычажная подвеска' },
      highwayNoise: { en: '~69 dB · Calm Estate Cruise', de: '~69 dB · Ruhiger Kombi-Komfort', ru: '~69 дБ · Тихий ход на трассе' },
      cabinMaterials: { en: 'Soft-Touch Dash · Cloth / Part-Leather', de: 'Soft-Touch-Cockpit · Stoff / Teilleder', ru: 'Мягкая панель · Ткань / Комби' },
      controls: '@physButtons',
      turningCircle: '11.0 m',
      visibility: { en: 'Clear Front · Wide C-Pillars', de: 'Gute Frontsicht · Breite C-Säulen', ru: 'Хороший обзор вперёд · Широкие стойки' },
      euroNcap: '★★★★★ (2012)',
      safetyTech: { en: '✓ ESP · ✓ 6 Airbags · ✓ City AEB Opt.', de: '✓ ESP · ✓ 6 Airbags · ✓ City-Notbrems opt.', ru: '✓ ESP · ✓ 6 подушек · ✓ City AEB опц.' },
      rearRoom: { en: 'Average Adult Legroom (Compact)', de: 'Klassentypische Beinfreiheit im Fond', ru: 'Обычный для класса запас места сзади' },
      isofixEntry: { en: '✓ 2× ISOFIX · 5-Door Estate Access', de: '✓ 2× ISOFIX · Praktischer Kombi-Einstieg', ru: '✓ 2× ISOFIX · Удобный вход в универсал' },
      bootVolume: '490 L / 1,516 L',
      seatUtility: { en: '60/40 Split-Fold · Low Load Sill', de: '60/40 umklappbar · Niedrige Ladekante', ru: 'Спинка 60/40 · Низкий порог багажника' },
      payloadRoof: '510 kg · 75 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: { en: 'Agile Turn-In · Composed Multi-Link', de: 'Agiles Einlenken · Sichere Hinterachse', ru: 'Точный вход · Собранная многорычажка' },
      tractionDiff: { en: 'FWD · Electronic Torque Vectoring', de: 'FWD · Elektronisches Torque Vectoring', ru: 'FWD · Электронная векторизация тяги' },
      braking1000: '~36.0 m',
      brakeSetup: '@discs4',
      valueRetention: '@retMod',
      resaleDemand: '@demSteady'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Ford B6 / iB5 / MMT6 Synchronized Manual', de: 'Ford B6 / iB5 / MMT6 Schaltgetriebe', ru: 'Ford B6 / iB5 / MMT6 МКПП' } },
            { k: 'gearsStages', v: { en: '5 or 6 Forward + Reverse', de: '5 oder 6 Vorwärts + Rückwärts', ru: '5 или 6 вперёд + задняя' } },
            { k: 'fluidService', v: { en: '75W FE Gear Oil (~100,000–120,000 km)', de: '75W FE Getriebeöl (~100.000–120.000 km)', ru: 'Масло 75W FE (~100–120 тыс. км)' } }
          ],
          note: { en: 'Proven Ford manual gearboxes with low running costs; avoid neglected dry PowerShift DCT units.', de: 'Bewährte Ford-Schaltgetriebe mit niedrigen Kosten; trockene PowerShift-Automatik lieber meiden.', ru: 'Надёжная механика Ford; сухой робот PowerShift лучше избегать.' }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspMultiLink' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: { specs: [{ k: 'damperSetup', v: { en: 'Control-Blade Multi-Link Rear Axle', de: 'Control-Blade-Mehrlenker-Hinterachse', ru: 'Многорычажка Control Blade сзади' } }], note: { en: 'Strikes one of the best comfort-vs-handling balances in the compact estate class.', de: 'Bietet eine der besten Abstimmungen aus Komfort und Fahrdynamik im Kompakt-Kombi-Segment.', ru: 'Один из лучших балансов комфорта и управляемости в классе.' } },
        highwayNoise: { specs: [{ k: 'cabinNoise130', v: { en: '~69 dB(A) at 130 km/h (2015 FL Thicker Glass)', de: '~69 dB(A) bei 130 km/h (Facelift dickeres Glas)', ru: '~69 дБ(А) при 130 км/ч (рестайлинг тише)' } }], note: { en: 'Facelift 2015+ models improved acoustic windshield and carpet damping noticeably.', de: 'Das Facelift ab 2015 verbesserte Geräuschdämmung und Akustikverglasung spürbar.', ru: 'Рестайлинг с 2015 года заметно улучшил шумоизоляцию.' } }
      },
      interiorQualityFeatures: {
        cabinMaterials: { specs: [{ k: 'dashTrim', v: { en: 'Soft-Touch Upper Dash · SYNC 1/2/3', de: 'Soft-Touch-Armaturenbrett · SYNC 1/2/3', ru: 'Мягкий верх панели · SYNC 1/2/3' } }], note: { en: 'Facelift replaced the busy pre-2015 button grid with a cleaner center stack.', de: 'Das Facelift räumte die überladene Mittelkonsole deutlich auf.', ru: 'Рестайлинг сильно упростил и освежил центральную консоль.' } },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: { specs: [{ k: 'turningDiam', v: '11.0 m' }, { k: 'bodyDimensions', v: '4,556 × 1,823 mm' }], note: { en: 'Agile for a 4.56 m estate thanks to crisp electric steering.', de: 'Für einen 4,56 m langen Kombi angenehm handlich.', ru: 'Манёвренный для 4,56-метрового универсала.' } },
        visibility: { specs: [{ k: 'sightlines', v: { en: 'Good Front View · Wide Estate Rear Pillars', de: 'Gute Sicht vorn · Breite hintere Säulen', ru: 'Хороший обзор вперёд · Широкие стойки' } }], note: { en: 'Rear parking sensors or camera make urban Turnier parking effortless.', de: 'Parksensoren oder Kamera erleichtern das Einparken des Kombis deutlich.', ru: 'Задние парктроники или камера сильно помогают при парковке.' } }
      },
      safetyProtection: {
        euroNcap: { specs: [{ k: 'ncapOverall', v: '★★★★★ (2012)' }, { k: 'airbagsCount', v: { en: '6 Airbags', de: '6 Airbags', ru: '6 подушек' } }], note: { en: 'Strong safety structure with optional Active City Stop.', de: 'Solide Sicherheitszelle mit optionalem City-Notbremsassistenten.', ru: 'Крепкий кузов с опциональным автоторможением.' } },
        safetyTech: { specs: [{ k: 'activeAssists', v: { en: '✓ ESP · ✓ Optional Active City Stop / Blind Spot', de: '✓ ESP · ✓ City-Notbrems & Totwinkel opt.', ru: '✓ ESP · ✓ Опц. City AEB / слепые зоны' } }], note: { en: 'Verify windshield camera calibration after glass replacement.', de: 'Nach Scheibentausch Kamera-Kalibrierung prüfen.', ru: 'После замены стекла проверяйте калибровку камеры.' } }
      },
      passengerSpaceErgonomics: {
        rearRoom: { specs: [{ k: 'wheelbase', v: '2,648 mm' }], note: { en: 'Rear bench is decent for kids; tighter knee room than VW Golf Variant or Škoda Octavia.', de: 'Ausreichend für Kinder; weniger Kniefreiheit als Golf Variant oder Octavia.', ru: 'Нормально для детей; сзади теснее, чем в Golf Variant и Octavia.' } },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Wide Rear Doors', de: '✓ 2× ISOFIX · Gute Türöffnung', ru: '✓ 2× ISOFIX · Удобные двери' } }], note: { en: 'Turnier roofline keeps rear headroom generous.', de: 'Die lange Kombi-Dachlinie sorgt für gute Kopffreiheit im Fond.', ru: 'Длинная крыша универсала даёт хороший запас над головой.' } }
      },
      interiorBootSpace: {
        bootVolume: { specs: [{ k: 'bootUpDown', v: '490 L / 1,516 L' }], note: { en: 'Square, flat estate bay with wide tailgate opening.', de: 'Praktischer, glattflächiger Kofferraum mit breiter Öffnung.', ru: 'Удобный ровный багажник с широким проёмом.' } },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: '60/40 Split-Fold Rear Bench', de: '60/40 umklappbare Rückbank', ru: 'Спинка складывается 60/40' } }], note: { en: 'Low loading sill suits strollers, dogs, and bulky weekend gear.', de: 'Niedrige Ladekante ideal für Kinderwagen, Hund oder Sperrgut.', ru: 'Низкий порог удобен для колясок, собак и крупного груза.' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '510 kg' }, { k: 'roofLoad', v: '75 kg' }], note: { en: 'Solid estate roof-box and holiday luggage reserve.', de: 'Gute Zuladungs- und Dachlastreserven für Familienurlaube.', ru: 'Хороший запас по нагрузке и для автобокса.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '1,340 kg' }], note: { en: 'Benchmark steering precision and poise in the affordable compact estate class.', de: 'Maßstab für Lenkpräzision und Agilität bei bezahlbaren Kompakt-Kombis.', ru: 'Эталонная точность руля среди доступных универсалов.' } },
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
        dybEstateSpace: {
          en: 'You need a nimble family estate: Sharp handling and a practical 490 L / 1,516 L Turnier boot fit daily life cleanly.',
          de: 'Du suchst einen handlichen Familien-Kombi: Agiles Fahrwerk und 490 / 1.516 L Kofferraum passen perfekt in den Alltag.',
          ru: 'Тебе нужен удобный семейный универсал: Точное шасси и багажник 490 / 1 516 л отлично подходят на каждый день.'
        },
        dybWetBeltWarn: {
          en: 'You skip oil-service verification: The 1.0L EcoBoost wet timing belt is unforgiving if wrong oil or long intervals were used.',
          de: 'Du willst nicht auf Ölhistorie achten: Der Ölbad-Zahnriemen im 1.0 EcoBoost verzeiht weder falsches Öl noch Wartungsstau.',
          ru: 'Ты не хочешь следить за историей масла: Ремень в масле на 1.0 EcoBoost не прощает нарушений регламента.'
        },
        dybCoolantCheck: {
          en: 'You ignore cooling-system recalls: EcoBoost 1.5/1.6 engines must have verified coolant-line updates and clean expansion tanks.',
          de: 'Du ignorierst Kühlmittel-Checks: Bei 1.5/1.6 EcoBoost sind aktualisierte Rückrufleitungen Pflicht.',
          ru: 'Ты не проверяешь систему охлаждения: На 1.5/1.6 EcoBoost критично проверить трубку охлаждения.'
        },
        dybSlowNa: {
          en: 'You cruise loaded on motorways often: The non-turbo 1.6 Ti-VCT needs frequent downshifts and high revs on hills.',
          de: 'Du fährst oft vollbeladen Autobahn: Der 1.6 Ti-VCT Sauger braucht an Steigungen viel Drehzahl.',
          ru: 'Ты часто ездишь по трассе с загрузкой: Атмосферному 1.6 Ti-VCT не хватает тяги на обгонах.'
        },
        dybRearSpaceTight: {
          en: 'You carry tall adults in back weekly: Rear knee room trails VW Golf Variant and Škoda Octavia.',
          de: 'Du nimmst oft große Erwachsene im Fond mit: Die Kniefreiheit ist knapper als bei Golf Variant oder Octavia.',
          ru: 'Ты часто возишь высоких пассажиров сзади: В коленях теснее, чем в Golf Variant и Octavia.'
        },
        dybTowReady: {
          en: 'You tow trailers or caravans: 2.0 TDCi torque (up to 1,800 kg braked on 150 HP FL) excels as a highway puller.',
          de: 'Du ziehst Anhänger oder Wohnwagen: Der 2.0 TDCi überzeugt mit bis zu 1.800 kg Anhängelast.',
          ru: 'Ты тянешь прицеп или караван: 2.0 TDCi уверенно тащит до 1 800 кг на рестайлинге.'
        },
        dybSharpHandling: {
          en: 'You enjoy crisp estate handling: Control-Blade multi-link suspension and direct steering out-drive most budget wagons.',
          de: 'Du schätzt agiles Kombi-Handling: Control-Blade-Mehrlenkerachse und direkte Lenkung fahren sich deutlich lebendiger als viele Rivalen.',
          ru: 'Ты ценишь собранную управляемость: многорычажка Control Blade и точный руль заметно азартнее многих конкурентов.'
        },
        dybLowTax10: {
          en: 'You want minimal tax & light fuel bills: Well-kept 1.0 EcoBoost models return ~5.8 L/100km with very low annual road tax.',
          de: 'Du willst niedrige Steuer & geringen Verbrauch: Gepflegte 1.0 EcoBoost erreichen ~5,8 L/100km bei minimaler Kfz-Steuer.',
          ru: 'Ты хочешь минимум налога и скромный расход: ухоженный 1.0 EcoBoost расходует ~5,8 л/100 км при копеечном налоге.'
        },
        dybDryBeltTurbo: {
          en: 'You want turbo pace without wet-belt worry: 1.5/1.6 EcoBoost units pair strong 240 Nm torque with a dry timing belt.',
          de: 'Du willst Turbo-Druck ohne Ölbad-Riemen: Die 1.5/1.6 EcoBoost bieten 240 Nm mit klassischem trockenem Zahnriemen.',
          ru: 'Ты хочешь турботягу без ремня в масле: моторы 1.5/1.6 EcoBoost дают 240 Н·м и сухой ремень ГРМ.'
        },
        dybFrugal1516Tdci: {
          en: 'You value 1,050+ km range & low tax: 1.5/1.6 TDCi commuters sip 4.4–5.4 L/100km while keeping annual diesel tax modest.',
          de: 'Du willst 1.050+ km Reichweite bei kleiner Steuer: 1.5/1.6 TDCi begnügen sich mit 4,4–5,4 L/100km im Alltag.',
          ru: 'Ты ценишь запас хода 1 050+ км: дизели 1.5/1.6 TDCi тратят 4,4–5,4 л/100 км при невысоком налоге.'
        },
        dybDryDctAvoid: {
          en: 'You insist on an automatic gearbox: The optional dry PowerShift (6DCT250) on 1.6 Ti-VCT 125 suffers judder and TCM failures.',
          de: 'Du brauchst unbedingt eine Automatik: Das trockene PowerShift (6DCT250) am 1.6 Ti-VCT 125 neigt zu Ruckeln und TCM-Ausfällen.',
          ru: 'Тебе обязательно нужен автомат: сухой робот PowerShift (6DCT250) на 1.6 Ti-VCT 125 склонен к рывкам и поломкам TCM.'
        },
        dybWetDctService: {
          en: 'You overlook transmission fluid history: Wet PowerShift (6DCT450) TDCi automatics demand strict 60,000 km oil & filter proof.',
          de: 'Du ignorierst Getriebeöl-Belege: Das nasse PowerShift (6DCT450) im Diesel verlangt strikte 60.000-km-Ölwechsel.',
          ru: 'Ты не следишь за ТО коробки: мокрый PowerShift (6DCT450) на дизелях требует замены масла строго раз в 60 тыс. км.'
        },
        dybPreFlDash: {
          en: 'You want modern infotainment & Euro 6: Pre-2015 builds have a cluttered button grid and older Euro 5 emissions status.',
          de: 'Du willst modernes Infotainment & Euro 6: Vor-Facelift-Modelle (bis 2014) tragen die überladene Tastenflut und Euro 5.',
          ru: 'Тебе важна свежая мультимедиа и Euro 6: дорестайлинг (до 2014) перегружен кнопками и имеет класс Euro 5.'
        }
      }
    },
    buyerFitGroups: {
      'tivct-na': {
        summary: { en: 'Simple, low-risk petrol estate best for relaxed city commuting and tight maintenance budgets.', de: 'Simpler, risikoarmer Benziner-Kombi für Stadtverkehr und planbare Werkstattkosten.', ru: 'Простой и надёжный бензиновый универсал для спокойной городской езды.' },
        ideal: ['globalSimpleNoTurbo', 'dybEstateSpace', 'globalPetrolCityZones'],
        skip: ['dybSlowNa', 'dybRearSpaceTight', 'dybDryDctAvoid']
      },
      'ecoboost-10': {
        summary: { en: 'Frugal, lively 3-cylinder compact estate — only buy with airtight 5W-20 oil proof and wet-belt budget.', de: 'Sparsamer, agiler 3-Zylinder-Kombi — nur mit lückenloser 5W-20-Historie und Riemen-Check kaufen.', ru: 'Экономичный 3-цилиндровый универсал — берите только с прозрачной историей масла 5W-20.' },
        ideal: ['dybEstateSpace', 'dybLowTax10', 'globalPetrolCityZones'],
        skip: ['dybWetBeltWarn', 'dybRearSpaceTight', 'dybPreFlDash']
      },
      'ecoboost-15-16': {
        summary: { en: 'Well-balanced turbocharged petrol estate combining dry-belt simplicity, crisp handling, and confident pace.', de: 'Ausgewogener Turbo-Benziner mit trockenem Zahnriemen, agilem Fahrwerk und sattem Durchzug.', ru: 'Сбалансированный турбо-универсал с сухим ремнём ГРМ, отличным шасси и бодрой динамикой.' },
        ideal: ['dybEstateSpace', 'dybDryBeltTurbo', 'dybSharpHandling', 'globalPetrolCityZones'],
        skip: ['dybCoolantCheck', 'dybRearSpaceTight', 'dybPreFlDash']
      },
      'tdci-15-16': {
        summary: { en: 'Ultra-economical diesel estate delivering 1,000+ km range per tank for regular commuters.', de: 'Sehr sparsamer Alltags-Diesel mit über 1.000 km Tankreichweite für Pendler.', ru: 'Очень экономичный дизельный универсал с запасом хода свыше 1 000 км.' },
        ideal: ['globalDieselLongRange', 'dybFrugal1516Tdci', 'dybEstateSpace'],
        skip: ['globalDieselShortTripRisk', 'dybRearSpaceTight', 'dybWetDctService']
      },
      'tdci-20': {
        summary: { en: 'Durable high-mileage motorway estate with effortless torque and strong towing capacity.', de: 'Langstreckenfester Reise-Kombi mit starkem Durchzug und hoher Anhängelast.', ru: 'Выносливый универсал для трассы с отличной тягой и запасом для прицепа.' },
        ideal: ['globalDieselLongRange', 'dybTowReady', 'dybEstateSpace'],
        skip: ['globalDieselShortTripRisk', 'dybRearSpaceTight', 'dybWetDctService']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: { headline: 'Solid Galvanized Shell — Check Lower Wishbone Bushes & Rear Alignment', strengths: ['Galvanized body panels hold up well against European winter salt.'], watchouts: ['Inspect front wishbone rear bushes, rear trailing-arm bushes, and tailgate wiring harness.'], beforeYouBuy: ['Check uneven inner tyre wear on both axles and test tailgate latch operation.'] },
        de: { headline: 'Solide verzinkte Karosserie — Querlenkerbuchsen & Hinterachse prüfen', strengths: ['Verzinkte Bleche zeigen bei normaler Pflege gute Rostvorsorge.'], watchouts: ['Vordere Querlenkerlager, hintere Längslenkerbuchsen und Heckklappen-Kabelbaum prüfen.'], beforeYouBuy: ['Reifen innen auf Sägezahn prüfen und Heckklappenschloss testen.'] },
        ru: { headline: 'Крепкий оцинкованный кузов — проверьте сайлентблоки и сход-развал', strengths: ['Оцинкованные панели хорошо держат зимние реагенты.'], watchouts: ['Осмотрите сайлентблоки рычагов и проводку двери багажника.'], beforeYouBuy: ['Проверьте внутренний износ шин и работу замка пятой двери.'] }
      }
    },
    dossierGroups: { 'dyb-chassis': ['buildQualityRust'] },

    sharedGearboxes: {
      '5-mt-ib5': {
        category: 'manual',
        label: { en: '5-Speed Manual', de: '5-Gang-Schaltgetriebe', ru: '5-ст. Механика' },
        shortLabel: { en: '5-MT', de: '5-Gang', ru: '5-МКПП' },
        subLabel: { en: 'Ford iB5 · Single-Clutch Manual', de: 'Ford iB5 · Schaltgetriebe', ru: 'Ford iB5 · Механика' },
        specOverrides: { gearbox: '@manual5', clutchDmf: '@singleClutch' }
      },
      '6-mt-b6': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'Ford B6 · Manual + DMF', de: 'Ford B6 · Schaltgetriebe + ZMS', ru: 'Ford B6 · Механика + ДММ' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      },
      '6-mt-mmt6': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'Ford MMT6 · Manual + DMF', de: 'Ford MMT6 · Schaltgetriebe + ZMS', ru: 'Ford MMT6 · Механика + ДММ' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      },
      'powershift-6dry': {
        category: 'automatic',
        label: { en: '6-Speed PowerShift (Dry)', de: '6-Gang PowerShift (Trocken)', ru: '6-ст. PowerShift (сухой)' },
        shortLabel: { en: '6-DCT Dry', de: 'PowerShift', ru: 'PowerShift' },
        subLabel: { en: 'Getrag 6DCT250 · Dry Dual-Clutch', de: 'Getrag 6DCT250 · Trocken-DKG', ru: 'Getrag 6DCT250 · Сухой робот' },
        specOverrides: { gearbox: '@dsg7Dry', clutchDmf: '@dualClutchDry' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Getrag 6DCT250 Dry Dual-Clutch', de: 'Getrag 6DCT250 Trocken-Doppelkupplung', ru: 'Getrag 6DCT250 сухой робот' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'Sealed Dry Clutches (High Wear Risk)', de: 'Trockenkupplung (hohes Verschleißrisiko)', ru: 'Сухие сцепления (высокий риск)' } }
              ],
              note: { en: 'Notoriously trouble-prone dry dual-clutch suffering input-seal leaks, judder, and TCM module failures.', de: 'Berüchtigtes Trocken-DKG mit häufigem Kupplungsruckeln, Simmerring-Lecks und TCM-Steuergeräteausfällen.', ru: 'Печально известный сухой робот с рывками, течами сальников и поломками блока TCM.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 3.2, badges: { en: ['Dry 6DCT250', 'High TCM Risk'], de: ['Trocken-6DCT250', 'Hohes TCM-Risiko'], ru: ['Сухой 6DCT250', 'Риск TCM'] } }
        },
        dossier: {
          en: { headline: 'High-Risk Dry PowerShift (6DCT250) — Prefer Manual Gearbox', strengths: ['Fuel-efficient automatic shifts when healthy.'], watchouts: ['Frequent clutch shudder, oil seal leaks, and costly TCM module failures.'], beforeYouBuy: ['Test slow uphill crawl and 1–2 shifts for any shudder or delayed engagement.'] },
          de: { headline: 'Riskantes Trocken-PowerShift (6DCT250) — besser Handschalter wählen', strengths: ['Sparsame Schaltautomatik im Neuzustand.'], watchouts: ['Häufiges Ruckeln beim Anfahren, undichte Simmerringe und teure TCM-Ausfälle.'], beforeYouBuy: ['Langsames Anfahren am Berg und 1–2-Wechsel strikt auf Ruckeln testen.'] },
          ru: { headline: 'Проблемный сухой PowerShift (6DCT250) — лучше выбрать механику', strengths: ['Экономичные переключения в исправном состоянии.'], watchouts: ['Частые рывки, течи сальников и поломки блока TCM.'], beforeYouBuy: ['Проверьте плавность трогания в горку и переключения 1–2.'] }
        },
        repairGuideExtra: {
          routine: [],
          critical: [
            { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'Dry dual-clutch pack, input seals & TCM module', de: 'Trockenkupplungssatz, Dichtringe & TCM-Modul', ru: 'Сухое сцепление, сальники и модуль TCM' }, cost: '€1,600–€2,900', risk: { en: 'Severe judder or loss of drive', de: 'Starkes Ruckeln oder Ausfall der Fahrstufen', ru: 'Сильные рывки или пропажа передач' }, damage: '€2,800–€4,500' }
          ]
        }
      },
      '6-at-6f': {
        category: 'automatic',
        label: { en: '6-Speed Torque Auto', de: '6-Stufen-Wandlerautomatik', ru: '6-ст. Автомат' },
        shortLabel: { en: '6-AT', de: '6-AT', ru: '6-АКПП' },
        subLabel: { en: 'Ford 6F15 / 6F35 · Torque Converter', de: 'Ford 6F15 / 6F35 · Wandlerautomatik', ru: 'Ford 6F15 / 6F35 · Гидроавтомат' },
        specOverrides: { gearbox: '@auto6', clutchDmf: '@torqueConv' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Ford 6F15 / 6F35 Hydraulic Torque Auto', de: 'Ford 6F15 / 6F35 Wandlerautomatik', ru: 'Ford 6F15 / 6F35 гидроавтомат' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'Mercon LV ATF (~60,000 km Drain & Fill)', de: 'Mercon-LV ATF (~60.000 km Wechsel)', ru: 'ATF Mercon LV (~60 тыс. км)' } }
              ],
              note: { en: 'Much smoother and safer long-term choice than the early dry PowerShift DCT; refresh ATF every 60,000 km.', de: 'Deutlich sanftere und haltbarere Wahl als das trockene PowerShift; ATF alle 60.000 km wechseln.', ru: 'Намного надёжнее сухого PowerShift; обновляйте масло каждые 60 тыс. км.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 7.7, badges: { en: ['6-Speed Torque Auto', '60k ATF Refresh'], de: ['Wandlerautomatik', '60k ATF-Service'], ru: ['Гидроавтомат', 'ATF раз в 60к'] } }
        },
        dossier: {
          en: { headline: 'Smooth 6-Speed Torque Converter — Refresh ATF Every 60,000 km', strengths: ['No dry dual-clutch shudder or TCM failures in city traffic.'], watchouts: ['Occasional firm 2–3 shifts if Mercon LV fluid is aged.'], beforeYouBuy: ['Test warm D-to-R engagement and 1–3 shifts smoothly.'] },
          de: { headline: 'Sanfte 6-Stufen-Wandlerautomatik — ATF alle 60.000 km wechseln', strengths: ['Kein Trocken-DKG-Ruckeln im Stau oder Stop-and-Go.'], watchouts: ['Überaltertes Mercon-LV-Öl führt zu ruppigeren 2–3-Wechseln.'], beforeYouBuy: ['Warmgefahrenen Wechsel zwischen D und R sowie 1–3 prüfen.'] },
          ru: { headline: 'Плавный 6-ст. гидроавтомат — меняйте ATF каждые 60 000 км', strengths: ['Нет рывков сухого робота в городских пробках.'], watchouts: ['Старое масло Mercon LV вызывает толчки на 2–3 передачах.'], beforeYouBuy: ['Проверьте плавность D/R и переключений 1–3 на прогретом авто.'] }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Automatic transmission fluid (Mercon LV) change', de: 'Automatikgetriebeöl-Wechsel (Mercon LV)', ru: 'Замена масла АКПП (Mercon LV)' }, cost: '€240–€360' }
          ],
          critical: []
        }
      },
      'powershift-6wet': {
        category: 'automatic',
        label: { en: '6-Speed PowerShift (Wet)', de: '6-Gang PowerShift (Nass)', ru: '6-ст. PowerShift (мокрый)' },
        shortLabel: { en: '6-DCT Wet', de: 'PowerShift', ru: 'PowerShift' },
        subLabel: { en: 'Getrag 6DCT450 · Wet Dual-Clutch + DMF', de: 'Getrag 6DCT450 · Nass-DKG + ZMS', ru: 'Getrag 6DCT450 · Мокрая РКПП + ДММ' },
        specOverrides: { gearbox: '@dsg6Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Getrag 6DCT450 Wet Dual-Clutch', de: 'Getrag 6DCT450 Nass-Doppelkupplung', ru: 'Getrag 6DCT450 мокрый робот' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'Oil & Filter Strictly @ 60,000 km', de: 'Öl & Filter strikt alle 60.000 km', ru: 'Масло и фильтр строго раз в 60 тыс. км' } }
              ],
              note: { en: 'Far stronger than the dry 6DCT250, but skipping 60,000 km fluid changes destroys the clutch damper cage.', de: 'Weit robuster als das trockene 6DCT250, verlangt aber zwingend 60.000-km-Ölwechsel.', ru: 'Гораздо крепче сухого 6DCT250, но строго требует замены масла каждые 60 тыс. км.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 6.4, badges: { en: ['Wet 6-DCT', '60k Oil Service'], de: ['Nass-DKG', '60-Tkm-Ölwechsel'], ru: ['Мокрая 6-DCT', 'ТО раз в 60к'] } }
        },
        dossier: {
          en: { headline: 'Wet PowerShift (6DCT450) — Mandatory 60,000 km Service Proof', strengths: ['Smooth, fast shifts pairing cleanly with TDCi torque.'], watchouts: ['Damper-cage springs and oil seals fail expensively if fluid service is skipped.'], beforeYouBuy: ['Demand invoices for every 60,000 km / 3-year oil & filter change.'] },
          de: { headline: 'Nass-PowerShift (6DCT450) — 60.000-km-Service zwingend belegen', strengths: ['Schnelle, sanfte Gangwechsel mit den starken TDCi-Dieseln.'], watchouts: ['Dämpferfedern und Simmerringe leiden stark bei überzogenen Ölwechseln.'], beforeYouBuy: ['Lückenlose Belege für jeden 60.000-km-Öl- und Filterwechsel fordern.'] },
          ru: { headline: 'Мокрый PowerShift (6DCT450) — обязательны чеки ТО раз в 60 000 км', strengths: ['Быстрые и плавные переключения с дизелями TDCi.'], watchouts: ['Пружины демпфера и сальники быстро умирают без замены масла.'], beforeYouBuy: ['Требуйте документы на каждую замену масла и фильтра раз в 60 тыс. км.'] }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' }, action: { en: 'PowerShift wet dual-clutch oil & filter change', de: 'PowerShift Nass-DKG Öl- und Filterwechsel', ru: 'Замена масла и фильтра PowerShift' }, cost: '€320–€480' }
          ],
          critical: []
        }
      }
    },

    engines: [
      {
        id: '1.6-tivct-85',
        defaultGearboxId: '5-mt-ib5',
        gearboxes: [
          { id: '5-mt-ib5', isDefault: true }
        ],
        buyerFitGroup: 'tivct-na',
        dossierGroup: 'dyb-chassis',
        fuelType: 'petrol',
        hp: 85,
        drivetrain: 'FWD',
        engineBadge: '1.6L Ti-VCT • 85 HP',
        engineSubLabel: { en: '1.6L Naturally Aspirated (03/2011–02/2018) • 5-MT • 141 Nm', de: '1.6L Sauger (03/2011–02/2018) • 5-Gang • 141 Nm', ru: '1.6L Атмосферник (03/2011–02/2018) • 5-МКПП • 141 Н·м' },
        originalMsrp: { en: '€18,650 New', de: '18.650 € Neu', ru: '€18 650 новый' },
        estUsedPrice: '€5,900',
        perkLabel: { en: 'Simplest Petrol • Lowest Entry Price', de: 'Einfachster Benziner • Günstigster Einstieg', ru: 'Самый простой бензин • Доступная цена' },
        remarkablePositives: {
            en: [
              'Simple naturally aspirated engine with no turbo or DMF',
              'Port injection keeps intake valves clean over high mileage',
              'Spacious 490 L Turnier boot expands to 1,516 L flat',
              'Composed multi-link rear suspension and sharp steering',
              'Low tax, insurance, and predictable servicing costs'
            ],
            de: [
              'Simpler Sauger ohne Turbolader oder Zweimassenschwungrad',
              'Saugrohreinspritzung hält Einlassventile dauerhaft sauber',
              'Großer 490-L-Kofferraum (1.516 L geklappt) im Turnier',
              'Komfortable Mehrlenker-Hinterachse und präzise Lenkung',
              'Günstige Steuer & Versicherung sowie einfache Wartung'
            ],
            ru: [
              'Простой атмосферник без турбины и двухмассового маховика',
              'Распределённый впрыск не даёт нагара на клапанах',
              'Вместительный багажник Turnier: 490 / 1 516 л',
              'Комфортная многорычажная подвеска и точный руль',
              'Низкие налоги, страховка и предсказуемое ТО'
            ]
          },
        notableNegatives: {
            en: [
              'Modest 14.9 s sprint struggles when fully loaded',
              'Low-rev torque requires frequent downshifts on highways',
              'Higher 6.4–7.4 L/100km petrol use than newer EcoBoost units',
              '5-speed manual drones slightly above 130 km/h',
              'Thick C-pillars and modest rear knee room'
            ],
            de: [
              'Zähe 14,9 s auf 100 km/h bei voller Beladung',
              'Mäßiger Durchzug erfordert häufiges Zurückschalten',
              'Höherer 6,4–7,4 L/100km-Verbrauch als moderne EcoBoost-Motoren',
              '5-Gang-Getriebe wirkt über 130 km/h recht kurz übersetzt',
              'Breite C-Säulen und klassentypisch knapper Fond'
            ],
            ru: [
              'Медленный разгон 14,9 s при полной загрузке',
              'Скромная тяга на низах требует частых переключений',
              'Выше расход (6,4–7,4 л/100 км), чем у турбомоторов EcoBoost',
              '5-ст. механика держит высокие обороты выше 130 км/ч',
              'Широкие стойки и умеренный запас места сзади'
            ]
          },
        specOverrides: {
          engineName: { en: '1.6L Ti-VCT (XTDA)', de: '1.6L Ti-VCT (XTDA)', ru: '1.6L Ti-VCT (XTDA)' },
          forcedInduction: '@na',
          injection: '@port',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,000 kg',
          sprint0100: '14.9 s',
          topSpeed: '170 km/h',
          peakTorque: '141 Nm @ 4,000 rpm',
          passingPunch: { en: 'Relaxed City Pace Only', de: 'Nur ruhiges Stadttempo', ru: 'Спокойный городской темп' },
          realWorldFuel: '6.4–7.4 L/100km',
          tankRange: '55 L · ~790 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.6,
            badges: { en: ['Simple NA', 'Dry Belt'], de: ['Robuster Sauger', 'Trocken-Riemen'], ru: ['Простой атмо', 'Сухой ремень'] },
            specBreakdown: {
              engineCode: 'XTDA / XTDB (1.6 Ti-VCT 85)',
              displacement: '1,596 cc',
              cylinders: '4 / 16V',
              output: '63 kW / 85 PS',
              fuelTiming: { en: 'Petrol · Timing Belt', de: 'Benzin · Zahnriemen', ru: 'Бензин · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Simple 1.6L Ti-VCT — Low-Risk City Choice with Dry Timing Belt',
                strengths: ['Port injection eliminates intake-valve carbon buildup.', 'No turbocharger or dual-mass flywheel to wear out.'],
                watchouts: ['Timing belt + water pump due at 120,000 km / 8 yrs.', 'Ti-VCT cam phasers can rattle briefly on cold starts.'],
                beforeYouBuy: ['Listen for cold-start cam phaser rattle for 2–3 seconds.', 'Confirm timing belt replacement sticker or invoice.', 'Avoid dry PowerShift DCT on 125 HP unless rebuilt with proof.'],
                highMileage: [
                  { tier: 'yellow', km: '60,000 km', action: 'Spark plugs, coolant check & brake fluid flush', cost: '€180–€260', ifIgnored: 'Rough cold idle', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '90,000 km', action: 'Front lower arm bushes & drop links inspection', cost: '€260–€420', ifIgnored: 'Clunking & tyre wear', damageCost: '€650–€950' },
                  { tier: 'orange', km: '120,000 km', action: 'Timing belt kit + water pump (or at 8–10 yrs)', cost: '€520–€780', ifIgnored: 'Snapped belt bends valves', damageCost: '€2,400–€3,800' },
                  { tier: 'orange', km: '150,000 km', action: 'Clutch kit & iB5 selector shaft seal', cost: '€680–€980', ifIgnored: 'Slipping or gear oil leak', damageCost: '€1,400–€2,100' },
                  { tier: 'red', km: '190,000 km', action: 'Coil pack, catalyst & oxygen sensor check', cost: '€420–€850', ifIgnored: 'Misfires & emissions fail', damageCost: '€1,200–€1,900' },
                  { tier: 'red', km: '230,000 km', action: 'Alternator, thermostat & rear axle bushes', cost: '€550–€920', ifIgnored: 'Overheating or charging loss', damageCost: '€1,400–€2,200' }
                ]
              },
              de: {
                headline: 'Schlichter 1.6L Ti-VCT — robuste Alltags-Technik ohne Turbo',
                strengths: ['Saugrohreinspritzung verhindert Verkokung der Einlassventile.', 'Kein Turbolader und kein Zweimassenschwungrad.'],
                watchouts: ['Zahnriemen mit Wasserpumpe bei 120.000 km / 8 Jahren fällig.', 'Ti-VCT-Versteller können beim Kaltstart kurz rasseln.'],
                beforeYouBuy: ['Beim Kaltstart 2–3 Sekunden auf Rasseln der Versteller achten.', 'Zahnriemen-Aufkleber oder Rechnung kontrollieren.', 'Beim 125-PS-Modell trockenes PowerShift möglichst meiden.'],
                highMileage: [
                  { tier: 'yellow', km: '60.000 km', action: 'Zündkerzen, Kühlmittel & Bremsflüssigkeit', cost: '€180–€260', ifIgnored: 'Unrunder Kaltstart', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '90.000 km', action: 'Querlenkerbuchsen vorn & Koppelstangen prüfen', cost: '€260–€420', ifIgnored: 'Poltern & Reifenabrieb', damageCost: '€650–€950' },
                  { tier: 'orange', km: '120.000 km', action: 'Zahnriemensatz + Wasserpumpe (oder 8–10 Jahre)', cost: '€520–€780', ifIgnored: 'Riemenriss verbiegt Ventile', damageCost: '€2.400–€3.800' },
                  { tier: 'orange', km: '150.000 km', action: 'Kupplung & iB5-Schaltwellendichtring', cost: '€680–€980', ifIgnored: 'Rutschen oder Ölverlust', damageCost: '€1.400–€2.100' },
                  { tier: 'red', km: '190.000 km', action: 'Zündspule, Katalysator & Lambdasonden', cost: '€420–€850', ifIgnored: 'Aussetzer & HU-Mangel', damageCost: '€1.200–€1.900' },
                  { tier: 'red', km: '230.000 km', action: 'Lichtmaschine, Thermostat & Hinterachsbuchsen', cost: '€550–€920', ifIgnored: 'Überhitzung oder Ladeausfall', damageCost: '€1.400–€2.200' }
                ]
              },
              ru: {
                headline: 'Простой 1.6L Ti-VCT — надёжный городской выбор без турбины',
                strengths: ['Распределённый впрыск исключает нагар на клапанах.', 'Нет турбины и двухмассового маховика.'],
                watchouts: ['Ремень ГРМ с помпой менять к 120 тыс. км / 8 годам.', 'Фазорегуляторы Ti-VCT могут потрескивать на холодную.'],
                beforeYouBuy: ['Послушайте первые секунды холодного пуска на треск фазорегуляторов.', 'Проверьте дату и пробег замены ремня ГРМ.', 'На 125 л.с. избегайте сухого PowerShift без доказанного ремонта.'],
                highMileage: [
                  { tier: 'yellow', km: '60 000 км', action: 'Свечи, проверка антифриза и тормозной жидкости', cost: '€180–€260', ifIgnored: 'Неровный холодный пуск', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '90 000 км', action: 'Сайлентблоки рычагов и стойки стабилизатора', cost: '€260–€420', ifIgnored: 'Стуки и износ шин', damageCost: '€650–€950' },
                  { tier: 'orange', km: '120 000 км', action: 'Комплект ремня ГРМ + помпа (или 8–10 лет)', cost: '€520–€780', ifIgnored: 'Обрыв ремня гнёт клапаны', damageCost: '€2 400–€3 800' },
                  { tier: 'orange', km: '150 000 км', action: 'Сцепление и сальник штока МКПП iB5', cost: '€680–€980', ifIgnored: 'Пробуксовка или течь масла', damageCost: '€1 400–€2 100' },
                  { tier: 'red', km: '190 000 км', action: 'Катушка зажигания, катализатор и лямбда-зонды', cost: '€420–€850', ifIgnored: 'Пропуски и ошибка выхлопа', damageCost: '€1 200–€1 900' },
                  { tier: 'red', km: '230 000 км', action: 'Генератор, термостат и сайлентблоки сзади', cost: '€550–€920', ifIgnored: 'Перегрев или нет зарядки', damageCost: '€1 400–€2 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['Simple iB5', '5-Speed Manual'], de: ['Einfache iB5', '5-Gang-Schalter'], ru: ['Простая iB5', '5-ст. МКПП'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Comfort Bias', '~69 dB Cabin'], de: ['Komfortabel', '~69 dB Pegel'], ru: ['Комфортная', '~69 дБ шум'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 6.5, badges: { en: ['510 kg Payload', '1,000 kg Tow'], de: ['510 kg Zuladung', '1.000 kg Anhängelast'], ru: ['510 кг нагр.', '1 000 кг прицеп'] } },
          accelerationOvertaking: { score: 2.6, badges: { en: ['14.9s 0–100', '170 km/h Top'], de: ['14,9s 0–100', '170 km/h Spitze'], ru: ['14,9с до 100', '170 км/ч'] } },
          midRangeTorquePassing: { score: 4.3, badges: { en: ['141 Nm @ 4,000', 'Needs Revs'], de: ['141 Nm @ 4.000', 'Braucht Drehzahl'], ru: ['141 Н·м @ 4 000', 'Нужны обороты'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~36.8 m Stop', '4× Discs'], de: ['~36,8 m Bremsweg', '4× Scheibe'], ru: ['~36,8 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 6.7, badges: { en: ['6.4–7.4 L/100km', '55 L · ~790 km'], de: ['6,4–7,4 L/100km', '55 L · ~790 km'], ru: ['6,4–7,4 л/100 км', '55 л · ~790 км'] } },
          taxInsuranceNorm: { score: 7.9, badges: { en: ['Euro 5/6 · 85 HP', 'Low Tax'], de: ['Euro 5/6 · 85 PS', 'Günstig'], ru: ['Euro 5/6 · 85 л.с.', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 8.4,
            badges: { en: ['No Turbo / DMF', '120k Belt'], de: ['Ohne Turbo/ZMS', '120k Riemen'], ru: ['Без турбо/ДММ', 'Ремень 120к'] },
            repairGuide: {
              routine: [
                { when: { en: '120,000 km / 8 yrs', de: '120.000 km / 8 Jahre', ru: '120 000 км / 8 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€520–€780' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & coolant/brake fluid flush', de: 'Zündkerzen & Brems-/Kühlmittelwechsel', ru: 'Свечи и замена тормозной жидкости/антифриза' }, cost: '€180–€260' }
              ],
              critical: [
                { when: { en: '100,000+ km', de: 'ab 100.000 km', ru: 'от 100 000 км' }, action: { en: 'Ti-VCT phaser rattle on cold start & thermostat leak', de: 'Ti-VCT-Nockenwellenversteller & Thermostat-Leck', ru: 'Треск фазорегулятора Ti-VCT и течь термостата' }, cost: '€380–€780', risk: { en: 'Poor cold timing or coolant loss', de: 'Rauher Kaltstart oder Kühlwasserverlust', ru: 'Неровный пуск или утечка антифриза' }, damage: '€1,400–€2,400' },
                { when: { en: '130,000+ km', de: 'ab 130.000 km', ru: 'от 130 000 км' }, action: { en: 'Front lower arm bushes & rear subframe alignment', de: 'Querlenkerbuchsen vorn & Hinterachs-Vermessung', ru: 'Сайлентблоки передних рычагов и развал сзади' }, cost: '€280–€520', risk: { en: 'Inner tyre scrubbing & unstable braking', de: 'Sägezahn und unruhiges Bremsverhalten', ru: 'Износ шин и увод при торможении' }, damage: '€750–€1,200' }
              ]
            }
          },
          depreciationResale: { score: 6.6, badges: { en: ['Budget Floor', 'Steady Demand'], de: ['Günstige Basis', 'Stabiler Wert'], ru: ['Низкий вход', 'Ровный спрос'] } }
        }
      },
      {
        id: '1.6-tivct-105',
        defaultGearboxId: '5-mt-ib5',
        gearboxes: [
          { id: '5-mt-ib5', isDefault: true }
        ],
        buyerFitGroup: 'tivct-na',
        dossierGroup: 'dyb-chassis',
        fuelType: 'petrol',
        hp: 105,
        drivetrain: 'FWD',
        engineBadge: '1.6L Ti-VCT • 105 HP',
        engineSubLabel: { en: '1.6L Naturally Aspirated (03/2011–02/2018) • 5-MT • 150 Nm', de: '1.6L Sauger (03/2011–02/2018) • 5-Gang • 150 Nm', ru: '1.6L Атмосферник (03/2011–02/2018) • 5-МКПП • 150 Н·м' },
        originalMsrp: { en: '€20,150 New', de: '20.150 € Neu', ru: '€20 150 новый' },
        estUsedPrice: '€6,600',
        perkLabel: { en: 'Reliable NA Choice • Low Upkeep', de: 'Zuverlässiger Sauger • Niedrige Kosten', ru: 'Надёжный атмосферник • Недорогой сервис' },
        remarkablePositives: {
            en: [
              'Simple naturally aspirated engine with no turbo or DMF',
              'Port injection keeps intake valves clean over high mileage',
              'Spacious 490 L Turnier boot expands to 1,516 L flat',
              'Composed multi-link rear suspension and sharp steering',
              'Low tax, insurance, and predictable servicing costs'
            ],
            de: [
              'Simpler Sauger ohne Turbolader oder Zweimassenschwungrad',
              'Saugrohreinspritzung hält Einlassventile dauerhaft sauber',
              'Großer 490-L-Kofferraum (1.516 L geklappt) im Turnier',
              'Komfortable Mehrlenker-Hinterachse und präzise Lenkung',
              'Günstige Steuer & Versicherung sowie einfache Wartung'
            ],
            ru: [
              'Простой атмосферник без турбины и двухмассового маховика',
              'Распределённый впрыск не даёт нагара на клапанах',
              'Вместительный багажник Turnier: 490 / 1 516 л',
              'Комфортная многорычажная подвеска и точный руль',
              'Низкие налоги, страховка и предсказуемое ТО'
            ]
          },
        notableNegatives: {
            en: [
              'Modest 12.5 s sprint struggles when fully loaded',
              'Low-rev torque requires frequent downshifts on highways',
              'Higher 6.5–7.5 L/100km petrol use than newer EcoBoost units',
              '5-speed manual drones slightly above 130 km/h',
              'Thick C-pillars and modest rear knee room'
            ],
            de: [
              'Zähe 12,5 s auf 100 km/h bei voller Beladung',
              'Mäßiger Durchzug erfordert häufiges Zurückschalten',
              'Höherer 6,5–7,5 L/100km-Verbrauch als moderne EcoBoost-Motoren',
              '5-Gang-Getriebe wirkt über 130 km/h recht kurz übersetzt',
              'Breite C-Säulen und klassentypisch knapper Fond'
            ],
            ru: [
              'Медленный разгон 12,5 s при полной загрузке',
              'Скромная тяга на низах требует частых переключений',
              'Выше расход (6,5–7,5 л/100 км), чем у турбомоторов EcoBoost',
              '5-ст. механика держит высокие обороты выше 130 км/ч',
              'Широкие стойки и умеренный запас места сзади'
            ]
          },
        specOverrides: {
          engineName: { en: '1.6L Ti-VCT (IQDA)', de: '1.6L Ti-VCT (IQDA)', ru: '1.6L Ti-VCT (IQDA)' },
          forcedInduction: '@na',
          injection: '@port',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          sprint0100: '12.5 s',
          topSpeed: '187 km/h',
          peakTorque: '150 Nm @ 4,000 rpm',
          passingPunch: { en: 'Downshift Needed for Passing', de: 'Zurückschalten nötig', ru: 'Для обгона нужна пониженная' },
          realWorldFuel: '6.5–7.5 L/100km',
          tankRange: '55 L · ~780 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.6,
            badges: { en: ['Simple NA', 'Dry Belt'], de: ['Robuster Sauger', 'Trocken-Riemen'], ru: ['Простой атмо', 'Сухой ремень'] },
            specBreakdown: {
              engineCode: 'IQDA / IQDB (1.6 Ti-VCT 105)',
              displacement: '1,596 cc',
              cylinders: '4 / 16V',
              output: '77 kW / 105 PS',
              fuelTiming: { en: 'Petrol · Timing Belt', de: 'Benzin · Zahnriemen', ru: 'Бензин · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Simple 1.6L Ti-VCT — Low-Risk City Choice with Dry Timing Belt',
                strengths: ['Port injection eliminates intake-valve carbon buildup.', 'No turbocharger or dual-mass flywheel to wear out.'],
                watchouts: ['Timing belt + water pump due at 120,000 km / 8 yrs.', 'Ti-VCT cam phasers can rattle briefly on cold starts.'],
                beforeYouBuy: ['Listen for cold-start cam phaser rattle for 2–3 seconds.', 'Confirm timing belt replacement sticker or invoice.', 'Avoid dry PowerShift DCT on 125 HP unless rebuilt with proof.'],
                highMileage: [
                  { tier: 'yellow', km: '60,000 km', action: 'Spark plugs, coolant check & brake fluid flush', cost: '€180–€260', ifIgnored: 'Rough cold idle', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '90,000 km', action: 'Front lower arm bushes & drop links inspection', cost: '€260–€420', ifIgnored: 'Clunking & tyre wear', damageCost: '€650–€950' },
                  { tier: 'orange', km: '120,000 km', action: 'Timing belt kit + water pump (or at 8–10 yrs)', cost: '€520–€780', ifIgnored: 'Snapped belt bends valves', damageCost: '€2,400–€3,800' },
                  { tier: 'orange', km: '150,000 km', action: 'Clutch kit & iB5 selector shaft seal', cost: '€680–€980', ifIgnored: 'Slipping or gear oil leak', damageCost: '€1,400–€2,100' },
                  { tier: 'red', km: '190,000 km', action: 'Coil pack, catalyst & oxygen sensor check', cost: '€420–€850', ifIgnored: 'Misfires & emissions fail', damageCost: '€1,200–€1,900' },
                  { tier: 'red', km: '230,000 km', action: 'Alternator, thermostat & rear axle bushes', cost: '€550–€920', ifIgnored: 'Overheating or charging loss', damageCost: '€1,400–€2,200' }
                ]
              },
              de: {
                headline: 'Schlichter 1.6L Ti-VCT — robuste Alltags-Technik ohne Turbo',
                strengths: ['Saugrohreinspritzung verhindert Verkokung der Einlassventile.', 'Kein Turbolader und kein Zweimassenschwungrad.'],
                watchouts: ['Zahnriemen mit Wasserpumpe bei 120.000 km / 8 Jahren fällig.', 'Ti-VCT-Versteller können beim Kaltstart kurz rasseln.'],
                beforeYouBuy: ['Beim Kaltstart 2–3 Sekunden auf Rasseln der Versteller achten.', 'Zahnriemen-Aufkleber oder Rechnung kontrollieren.', 'Beim 125-PS-Modell trockenes PowerShift möglichst meiden.'],
                highMileage: [
                  { tier: 'yellow', km: '60.000 km', action: 'Zündkerzen, Kühlmittel & Bremsflüssigkeit', cost: '€180–€260', ifIgnored: 'Unrunder Kaltstart', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '90.000 km', action: 'Querlenkerbuchsen vorn & Koppelstangen prüfen', cost: '€260–€420', ifIgnored: 'Poltern & Reifenabrieb', damageCost: '€650–€950' },
                  { tier: 'orange', km: '120.000 km', action: 'Zahnriemensatz + Wasserpumpe (oder 8–10 Jahre)', cost: '€520–€780', ifIgnored: 'Riemenriss verbiegt Ventile', damageCost: '€2.400–€3.800' },
                  { tier: 'orange', km: '150.000 km', action: 'Kupplung & iB5-Schaltwellendichtring', cost: '€680–€980', ifIgnored: 'Rutschen oder Ölverlust', damageCost: '€1.400–€2.100' },
                  { tier: 'red', km: '190.000 km', action: 'Zündspule, Katalysator & Lambdasonden', cost: '€420–€850', ifIgnored: 'Aussetzer & HU-Mangel', damageCost: '€1.200–€1.900' },
                  { tier: 'red', km: '230.000 km', action: 'Lichtmaschine, Thermostat & Hinterachsbuchsen', cost: '€550–€920', ifIgnored: 'Überhitzung oder Ladeausfall', damageCost: '€1.400–€2.200' }
                ]
              },
              ru: {
                headline: 'Простой 1.6L Ti-VCT — надёжный городской выбор без турбины',
                strengths: ['Распределённый впрыск исключает нагар на клапанах.', 'Нет турбины и двухмассового маховика.'],
                watchouts: ['Ремень ГРМ с помпой менять к 120 тыс. км / 8 годам.', 'Фазорегуляторы Ti-VCT могут потрескивать на холодную.'],
                beforeYouBuy: ['Послушайте первые секунды холодного пуска на треск фазорегуляторов.', 'Проверьте дату и пробег замены ремня ГРМ.', 'На 125 л.с. избегайте сухого PowerShift без доказанного ремонта.'],
                highMileage: [
                  { tier: 'yellow', km: '60 000 км', action: 'Свечи, проверка антифриза и тормозной жидкости', cost: '€180–€260', ifIgnored: 'Неровный холодный пуск', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '90 000 км', action: 'Сайлентблоки рычагов и стойки стабилизатора', cost: '€260–€420', ifIgnored: 'Стуки и износ шин', damageCost: '€650–€950' },
                  { tier: 'orange', km: '120 000 км', action: 'Комплект ремня ГРМ + помпа (или 8–10 лет)', cost: '€520–€780', ifIgnored: 'Обрыв ремня гнёт клапаны', damageCost: '€2 400–€3 800' },
                  { tier: 'orange', km: '150 000 км', action: 'Сцепление и сальник штока МКПП iB5', cost: '€680–€980', ifIgnored: 'Пробуксовка или течь масла', damageCost: '€1 400–€2 100' },
                  { tier: 'red', km: '190 000 км', action: 'Катушка зажигания, катализатор и лямбда-зонды', cost: '€420–€850', ifIgnored: 'Пропуски и ошибка выхлопа', damageCost: '€1 200–€1 900' },
                  { tier: 'red', km: '230 000 км', action: 'Генератор, термостат и сайлентблоки сзади', cost: '€550–€920', ifIgnored: 'Перегрев или нет зарядки', damageCost: '€1 400–€2 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['Simple iB5', '5-Speed Manual'], de: ['Einfache iB5', '5-Gang-Schalter'], ru: ['Простая iB5', '5-ст. МКПП'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Comfort Bias', '~69 dB Cabin'], de: ['Komfortabel', '~69 dB Pegel'], ru: ['Комфортная', '~69 дБ шум'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 6.9, badges: { en: ['510 kg Payload', '1,200 kg Tow'], de: ['510 kg Zuladung', '1.200 kg Anhängelast'], ru: ['510 кг нагр.', '1 200 кг прицеп'] } },
          accelerationOvertaking: { score: 4.4, badges: { en: ['12.5s 0–100', '187 km/h Top'], de: ['12,5s 0–100', '187 km/h Spitze'], ru: ['12,5с до 100', '187 км/ч'] } },
          midRangeTorquePassing: { score: 4.5, badges: { en: ['150 Nm @ 4,000', 'Needs Revs'], de: ['150 Nm @ 4.000', 'Braucht Drehzahl'], ru: ['150 Н·м @ 4 000', 'Нужны обороты'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~36.5 m Stop', '4× Discs'], de: ['~36,5 m Bremsweg', '4× Scheibe'], ru: ['~36,5 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 6.6, badges: { en: ['6.5–7.5 L/100km', '55 L · ~780 km'], de: ['6,5–7,5 L/100km', '55 L · ~780 km'], ru: ['6,5–7,5 л/100 км', '55 л · ~780 км'] } },
          taxInsuranceNorm: { score: 7.7, badges: { en: ['Euro 5/6 · 105 HP', 'Low Tax'], de: ['Euro 5/6 · 105 PS', 'Günstig'], ru: ['Euro 5/6 · 105 л.с.', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 8.4,
            badges: { en: ['No Turbo / DMF', '120k Belt'], de: ['Ohne Turbo/ZMS', '120k Riemen'], ru: ['Без турбо/ДММ', 'Ремень 120к'] },
            repairGuide: {
              routine: [
                { when: { en: '120,000 km / 8 yrs', de: '120.000 km / 8 Jahre', ru: '120 000 км / 8 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€520–€780' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & coolant/brake fluid flush', de: 'Zündkerzen & Brems-/Kühlmittelwechsel', ru: 'Свечи и замена тормозной жидкости/антифриза' }, cost: '€180–€260' }
              ],
              critical: [
                { when: { en: '100,000+ km', de: 'ab 100.000 km', ru: 'от 100 000 км' }, action: { en: 'Ti-VCT phaser rattle on cold start & thermostat leak', de: 'Ti-VCT-Nockenwellenversteller & Thermostat-Leck', ru: 'Треск фазорегулятора Ti-VCT и течь термостата' }, cost: '€380–€780', risk: { en: 'Poor cold timing or coolant loss', de: 'Rauher Kaltstart oder Kühlwasserverlust', ru: 'Неровный пуск или утечка антифриза' }, damage: '€1,400–€2,400' },
                { when: { en: '130,000+ km', de: 'ab 130.000 km', ru: 'от 130 000 км' }, action: { en: 'Front lower arm bushes & rear subframe alignment', de: 'Querlenkerbuchsen vorn & Hinterachs-Vermessung', ru: 'Сайлентблоки передних рычагов и развал сзади' }, cost: '€280–€520', risk: { en: 'Inner tyre scrubbing & unstable braking', de: 'Sägezahn und unruhiges Bremsverhalten', ru: 'Износ шин и увод при торможении' }, damage: '€750–€1,200' }
              ]
            }
          },
          depreciationResale: { score: 6.6, badges: { en: ['Low-Risk Buy', 'Steady Demand'], de: ['Risikoarm', 'Gefragter Einstieg'], ru: ['Без риска', 'Ровный спрос'] } }
        }
      },
      {
        id: '1.6-tivct-125',
        defaultGearboxId: '5-mt-ib5',
        gearboxes: [
          { id: '5-mt-ib5', isDefault: true },
          {
            id: 'powershift-6dry',
            estUsedPrice: '€6,900',
            specOverrides: { sprint0100: '11.8 s', topSpeed: '193 km/h', realWorldFuel: '6.6–7.6 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 4.4, badges: { en: ['11.8s 0–100'], de: ['11,8s 0–100'], ru: ['11,8с до 100'] } }, efficiencyFuel: { score: 6.5, badges: { en: ['6.6–7.6 L/100km'], de: ['6,6–7,6 L/100km'], ru: ['6,6–7,6 л/100 км'] } } }
          }
        ],
        buyerFitGroup: 'tivct-na',
        dossierGroup: 'dyb-chassis',
        fuelType: 'petrol',
        hp: 125,
        drivetrain: 'FWD',
        engineBadge: '1.6L Ti-VCT • 125 HP',
        engineSubLabel: { en: '1.6L Naturally Aspirated (03/2011–02/2018) • 5-MT / DCT • 159 Nm', de: '1.6L Sauger (03/2011–02/2018) • 5-Gang / DCT • 159 Nm', ru: '1.6L Атмосферник (03/2011–02/2018) • 5-МКПП / DCT • 159 Н·м' },
        originalMsrp: { en: '€21,450 New', de: '21.450 € Neu', ru: '€21 450 новый' },
        estUsedPrice: '€7,200',
        perkLabel: { en: 'Strongest NA Petrol • Avoid Dry DCT', de: 'Stärkster Sauger • Ohne Trocken-DCT wählen', ru: 'Старший атмосферник • Лучше с МКПП' },
        remarkablePositives: {
            en: [
              'Simple naturally aspirated engine with no turbo or DMF',
              'Port injection keeps intake valves clean over high mileage',
              'Spacious 490 L Turnier boot expands to 1,516 L flat',
              'Composed multi-link rear suspension and sharp steering',
              'Low tax, insurance, and predictable servicing costs'
            ],
            de: [
              'Simpler Sauger ohne Turbolader oder Zweimassenschwungrad',
              'Saugrohreinspritzung hält Einlassventile dauerhaft sauber',
              'Großer 490-L-Kofferraum (1.516 L geklappt) im Turnier',
              'Komfortable Mehrlenker-Hinterachse und präzise Lenkung',
              'Günstige Steuer & Versicherung sowie einfache Wartung'
            ],
            ru: [
              'Простой атмосферник без турбины и двухмассового маховика',
              'Распределённый впрыск не даёт нагара на клапанах',
              'Вместительный багажник Turnier: 490 / 1 516 л',
              'Комфортная многорычажная подвеска и точный руль',
              'Низкие налоги, страховка и предсказуемое ТО'
            ]
          },
        notableNegatives: {
            en: [
              'Modest 11.1 s sprint struggles when fully loaded',
              'Low-rev torque requires frequent downshifts on highways',
              'Higher 6.6–7.6 L/100km petrol use than newer EcoBoost units',
              '5-speed manual drones slightly above 130 km/h',
              'Thick C-pillars and modest rear knee room'
            ],
            de: [
              'Zähe 11,1 s auf 100 km/h bei voller Beladung',
              'Mäßiger Durchzug erfordert häufiges Zurückschalten',
              'Höherer 6,6–7,6 L/100km-Verbrauch als moderne EcoBoost-Motoren',
              '5-Gang-Getriebe wirkt über 130 km/h recht kurz übersetzt',
              'Breite C-Säulen und klassentypisch knapper Fond'
            ],
            ru: [
              'Медленный разгон 11,1 s при полной загрузке',
              'Скромная тяга на низах требует частых переключений',
              'Выше расход (6,6–7,6 л/100 км), чем у турбомоторов EcoBoost',
              '5-ст. механика держит высокие обороты выше 130 км/ч',
              'Широкие стойки и умеренный запас места сзади'
            ]
          },
        specOverrides: {
          engineName: { en: '1.6L Ti-VCT (PNDA)', de: '1.6L Ti-VCT (PNDA)', ru: '1.6L Ti-VCT (PNDA)' },
          forcedInduction: '@na',
          injection: '@port',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          sprint0100: '11.1 s',
          topSpeed: '193 km/h',
          peakTorque: '159 Nm @ 4,000 rpm',
          passingPunch: { en: 'Moderate (Needs 3rd/4th Gear)', de: 'Ordentlich bei Drehzahl', ru: 'Нормально на высоких оборотах' },
          realWorldFuel: '6.6–7.6 L/100km',
          tankRange: '55 L · ~770 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.6,
            badges: { en: ['Simple NA', 'Dry Belt'], de: ['Robuster Sauger', 'Trocken-Riemen'], ru: ['Простой атмо', 'Сухой ремень'] },
            specBreakdown: {
              engineCode: 'PNDA / PNDD (1.6 Ti-VCT 125)',
              displacement: '1,596 cc',
              cylinders: '4 / 16V',
              output: '92 kW / 125 PS',
              fuelTiming: { en: 'Petrol · Timing Belt', de: 'Benzin · Zahnriemen', ru: 'Бензин · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Simple 1.6L Ti-VCT — Low-Risk City Choice with Dry Timing Belt',
                strengths: ['Port injection eliminates intake-valve carbon buildup.', 'No turbocharger or dual-mass flywheel to wear out.'],
                watchouts: ['Timing belt + water pump due at 120,000 km / 8 yrs.', 'Ti-VCT cam phasers can rattle briefly on cold starts.'],
                beforeYouBuy: ['Listen for cold-start cam phaser rattle for 2–3 seconds.', 'Confirm timing belt replacement sticker or invoice.', 'Avoid dry PowerShift DCT on 125 HP unless rebuilt with proof.'],
                highMileage: [
                  { tier: 'yellow', km: '60,000 km', action: 'Spark plugs, coolant check & brake fluid flush', cost: '€180–€260', ifIgnored: 'Rough cold idle', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '90,000 km', action: 'Front lower arm bushes & drop links inspection', cost: '€260–€420', ifIgnored: 'Clunking & tyre wear', damageCost: '€650–€950' },
                  { tier: 'orange', km: '120,000 km', action: 'Timing belt kit + water pump (or at 8–10 yrs)', cost: '€520–€780', ifIgnored: 'Snapped belt bends valves', damageCost: '€2,400–€3,800' },
                  { tier: 'orange', km: '150,000 km', action: 'Clutch kit & iB5 selector shaft seal', cost: '€680–€980', ifIgnored: 'Slipping or gear oil leak', damageCost: '€1,400–€2,100' },
                  { tier: 'red', km: '190,000 km', action: 'Coil pack, catalyst & oxygen sensor check', cost: '€420–€850', ifIgnored: 'Misfires & emissions fail', damageCost: '€1,200–€1,900' },
                  { tier: 'red', km: '230,000 km', action: 'Alternator, thermostat & rear axle bushes', cost: '€550–€920', ifIgnored: 'Overheating or charging loss', damageCost: '€1,400–€2,200' }
                ]
              },
              de: {
                headline: 'Schlichter 1.6L Ti-VCT — robuste Alltags-Technik ohne Turbo',
                strengths: ['Saugrohreinspritzung verhindert Verkokung der Einlassventile.', 'Kein Turbolader und kein Zweimassenschwungrad.'],
                watchouts: ['Zahnriemen mit Wasserpumpe bei 120.000 km / 8 Jahren fällig.', 'Ti-VCT-Versteller können beim Kaltstart kurz rasseln.'],
                beforeYouBuy: ['Beim Kaltstart 2–3 Sekunden auf Rasseln der Versteller achten.', 'Zahnriemen-Aufkleber oder Rechnung kontrollieren.', 'Beim 125-PS-Modell trockenes PowerShift möglichst meiden.'],
                highMileage: [
                  { tier: 'yellow', km: '60.000 km', action: 'Zündkerzen, Kühlmittel & Bremsflüssigkeit', cost: '€180–€260', ifIgnored: 'Unrunder Kaltstart', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '90.000 km', action: 'Querlenkerbuchsen vorn & Koppelstangen prüfen', cost: '€260–€420', ifIgnored: 'Poltern & Reifenabrieb', damageCost: '€650–€950' },
                  { tier: 'orange', km: '120.000 km', action: 'Zahnriemensatz + Wasserpumpe (oder 8–10 Jahre)', cost: '€520–€780', ifIgnored: 'Riemenriss verbiegt Ventile', damageCost: '€2.400–€3.800' },
                  { tier: 'orange', km: '150.000 km', action: 'Kupplung & iB5-Schaltwellendichtring', cost: '€680–€980', ifIgnored: 'Rutschen oder Ölverlust', damageCost: '€1.400–€2.100' },
                  { tier: 'red', km: '190.000 km', action: 'Zündspule, Katalysator & Lambdasonden', cost: '€420–€850', ifIgnored: 'Aussetzer & HU-Mangel', damageCost: '€1.200–€1.900' },
                  { tier: 'red', km: '230.000 km', action: 'Lichtmaschine, Thermostat & Hinterachsbuchsen', cost: '€550–€920', ifIgnored: 'Überhitzung oder Ladeausfall', damageCost: '€1.400–€2.200' }
                ]
              },
              ru: {
                headline: 'Простой 1.6L Ti-VCT — надёжный городской выбор без турбины',
                strengths: ['Распределённый впрыск исключает нагар на клапанах.', 'Нет турбины и двухмассового маховика.'],
                watchouts: ['Ремень ГРМ с помпой менять к 120 тыс. км / 8 годам.', 'Фазорегуляторы Ti-VCT могут потрескивать на холодную.'],
                beforeYouBuy: ['Послушайте первые секунды холодного пуска на треск фазорегуляторов.', 'Проверьте дату и пробег замены ремня ГРМ.', 'На 125 л.с. избегайте сухого PowerShift без доказанного ремонта.'],
                highMileage: [
                  { tier: 'yellow', km: '60 000 км', action: 'Свечи, проверка антифриза и тормозной жидкости', cost: '€180–€260', ifIgnored: 'Неровный холодный пуск', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '90 000 км', action: 'Сайлентблоки рычагов и стойки стабилизатора', cost: '€260–€420', ifIgnored: 'Стуки и износ шин', damageCost: '€650–€950' },
                  { tier: 'orange', km: '120 000 км', action: 'Комплект ремня ГРМ + помпа (или 8–10 лет)', cost: '€520–€780', ifIgnored: 'Обрыв ремня гнёт клапаны', damageCost: '€2 400–€3 800' },
                  { tier: 'orange', km: '150 000 км', action: 'Сцепление и сальник штока МКПП iB5', cost: '€680–€980', ifIgnored: 'Пробуксовка или течь масла', damageCost: '€1 400–€2 100' },
                  { tier: 'red', km: '190 000 км', action: 'Катушка зажигания, катализатор и лямбда-зонды', cost: '€420–€850', ifIgnored: 'Пропуски и ошибка выхлопа', damageCost: '€1 200–€1 900' },
                  { tier: 'red', km: '230 000 км', action: 'Генератор, термостат и сайлентблоки сзади', cost: '€550–€920', ifIgnored: 'Перегрев или нет зарядки', damageCost: '€1 400–€2 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['Simple iB5', '5-Speed Manual'], de: ['Einfache iB5', '5-Gang-Schalter'], ru: ['Простая iB5', '5-ст. МКПП'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Comfort Bias', '~69 dB Cabin'], de: ['Komfortabel', '~69 dB Pegel'], ru: ['Комфортная', '~69 дБ шум'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 6.9, badges: { en: ['510 kg Payload', '1,200 kg Tow'], de: ['510 kg Zuladung', '1.200 kg Anhängelast'], ru: ['510 кг нагр.', '1 200 кг прицеп'] } },
          accelerationOvertaking: { score: 5.4, badges: { en: ['11.1s 0–100', '193 km/h Top'], de: ['11,1s 0–100', '193 km/h Spitze'], ru: ['11,1с до 100', '193 км/ч'] } },
          midRangeTorquePassing: { score: 4.6, badges: { en: ['159 Nm @ 4,000', 'Linear Pull'], de: ['159 Nm @ 4.000', 'Linearer Aufbau'], ru: ['159 Н·м @ 4 000', 'Ровная тяга'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~36.3 m Stop', '4× Discs'], de: ['~36,3 m Bremsweg', '4× Scheibe'], ru: ['~36,3 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 6.5, badges: { en: ['6.6–7.6 L/100km', '55 L · ~770 km'], de: ['6,6–7,6 L/100km', '55 L · ~770 km'], ru: ['6,6–7,6 л/100 км', '55 л · ~770 км'] } },
          taxInsuranceNorm: { score: 7.6, badges: { en: ['Euro 5/6 · 125 HP', 'Low Tax'], de: ['Euro 5/6 · 125 PS', 'Günstig'], ru: ['Euro 5/6 · 125 л.с.', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 8.4,
            badges: { en: ['No Turbo / DMF', '120k Belt'], de: ['Ohne Turbo/ZMS', '120k Riemen'], ru: ['Без турбо/ДММ', 'Ремень 120к'] },
            repairGuide: {
              routine: [
                { when: { en: '120,000 km / 8 yrs', de: '120.000 km / 8 Jahre', ru: '120 000 км / 8 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€520–€780' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & coolant/brake fluid flush', de: 'Zündkerzen & Brems-/Kühlmittelwechsel', ru: 'Свечи и замена тормозной жидкости/антифриза' }, cost: '€180–€260' }
              ],
              critical: [
                { when: { en: '100,000+ km', de: 'ab 100.000 km', ru: 'от 100 000 км' }, action: { en: 'Ti-VCT phaser rattle on cold start & thermostat leak', de: 'Ti-VCT-Nockenwellenversteller & Thermostat-Leck', ru: 'Треск фазорегулятора Ti-VCT и течь термостата' }, cost: '€380–€780', risk: { en: 'Poor cold timing or coolant loss', de: 'Rauher Kaltstart oder Kühlwasserverlust', ru: 'Неровный пуск или утечка антифриза' }, damage: '€1,400–€2,400' },
                { when: { en: '130,000+ km', de: 'ab 130.000 km', ru: 'от 130 000 км' }, action: { en: 'Front lower arm bushes & rear subframe alignment', de: 'Querlenkerbuchsen vorn & Hinterachs-Vermessung', ru: 'Сайлентблоки передних рычагов и развал сзади' }, cost: '€280–€520', risk: { en: 'Inner tyre scrubbing & unstable braking', de: 'Sägezahn und unruhiges Bremsverhalten', ru: 'Износ шин и увод при торможении' }, damage: '€750–€1,200' }
              ]
            }
          },
          depreciationResale: { score: 6.7, badges: { en: ['Manual Popular', 'Steady Demand'], de: ['Schalter beliebt', 'Stabiler Wert'], ru: ['МКПП в цене', 'Ровный спрос'] } }
        }
      },
      {
        id: '1.0-ecoboost-100',
        engineRef: 'ford-1.0-ecoboost-100',
        defaultGearboxId: '5-mt-ib5',
        gearboxes: [
          { id: '5-mt-ib5', isDefault: true }
        ],
        buyerFitGroup: 'ecoboost-10',
        dossierGroup: 'dyb-chassis',
        fuelType: 'petrol',
        hp: 100,
        drivetrain: 'FWD',
        engineBadge: '1.0L EcoBoost • 100 HP',
        engineSubLabel: { en: '1.0L 3-Cyl Turbo (03/2012–02/2018) • 5-MT • 170 Nm', de: '1.0L 3-Zyl. Turbo (03/2012–02/2018) • 5-Gang • 170 Nm', ru: '1.0L 3-цил. Турбо (03/2012–02/2018) • 5-МКПП • 170 Н·м' },
        originalMsrp: { en: '€21,100 New', de: '21.100 € Neu', ru: '€21 100 новый' },
        estUsedPrice: '€6,800',
        perkLabel: { en: 'Frugal 3-Cyl Turbo • Watch Wet Belt', de: 'Sparsamer 3-Zylinder • Ölbad-Riemen prüfen', ru: 'Экономичный 3-цил. • Ремень в масле' },
        remarkablePositives: {
            en: [
              'Punchy low-end turbo torque for a 1.0L compact estate',
              'Frugal 5.3–6.3 L/100km everyday fuel consumption',
              'Spacious 490 L Turnier boot expands to 1,516 L flat',
              'Low road tax and affordable Euro 5/6 urban access',
              'Composed multi-link handling and crisp steering feel'
            ],
            de: [
              'Lebendiger Turbo-Durchzug für einen 1,0-Liter-Kombi',
              'Sparsame 5,3–6,3 L/100km im ruhigen Alltagsbetrieb',
              'Großer 490-L-Kofferraum (1.516 L geklappt) im Turnier',
              'Günstige Steuer & Versicherung dank kleinem Hubraum',
              'Sichere Mehrlenker-Hinterachse und präzise Lenkung'
            ],
            ru: [
              'Бодрая тяга с низов для литрового универсала',
              'Экономичный расход 5,3–6,3 л/100 км при спокойной езде',
              'Вместительный багажник Turnier: 490 / 1 516 л',
              'Минимальный налог и доступ в эко-зоны Euro 5/6',
              'Собранная многорычажная подвеска и точный руль'
            ]
          },
        notableNegatives: {
            en: [
              'Oil-bathed wet timing belt carries expensive failure risk',
              'Mandatory strict 5W-20 oil spec raises service discipline',
              'Early 2012–2014 coolant degas hose overheat hazard',
              'Runs out of breath quickly under full estate load',
              'Tight rear knee room for taller adult passengers'
            ],
            de: [
              'Ölbad-Zahnriemen birgt hohes Motorschaden-Risiko',
              'Strikte 5W-20-Ölvorgabe verzeiht keinen Wartungsstau',
              'Frühe 2012–2014er Kühlmittelleitung neigt zu Rissen',
              'Verliert bei voller Urlaubsladung bergauf rasch an Luft',
              'Knappe Kniefreiheit im Fond für große Erwachsene'
            ],
            ru: [
              'Ремень ГРМ в масле грозит дорогим ремонтом мотора',
              'Строгий допуск масла 5W-20 требует дисциплины ТО',
              'Риск трещин трубки охлаждения на авто 2012–2014',
              'Сдувается на подъёмах при полной загрузке универсала',
              'Тесновато в коленях сзади для высоких пассажиров'
            ]
          },
        specOverrides: {
          engineName: { en: '1.0L EcoBoost (M2DA)', de: '1.0L EcoBoost (M2DA)', ru: '1.0L EcoBoost (M2DA)' },
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,000 kg',
          sprint0100: '12.7 s',
          topSpeed: '185 km/h',
          realWorldFuel: '5.3–6.3 L/100km',
          tankRange: '55 L · ~940 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 7.9, badges: { en: ['Simple iB5', '5-Speed Manual'], de: ['Einfache iB5', '5-Gang-Schalter'], ru: ['Простая iB5', '5-ст. МКПП'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.3, badges: { en: ['Comfort Bias', 'Light 3-Cyl Nose'], de: ['Komfortabel', 'Leichte Front'], ru: ['Комфортная', 'Лёгкий нос'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 6.5, badges: { en: ['510 kg Payload', '1,000 kg Tow'], de: ['510 kg Zuladung', '1.000 kg Anhängelast'], ru: ['510 кг нагр.', '1 000 кг прицеп'] } },
          accelerationOvertaking: { score: 4.3, badges: { en: ['12.7s 0–100', '185 km/h Top'], de: ['12,7s 0–100', '185 km/h Spitze'], ru: ['12,7с до 100', '185 км/ч'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~36.4 m Stop', '4× Discs'], de: ['~36,4 m Bremsweg', '4× Scheibe'], ru: ['~36,4 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 7.8, badges: { en: ['5.3–6.3 L/100km', '55 L · ~940 km'], de: ['5,3–6,3 L/100km', '55 L · ~940 km'], ru: ['5,3–6,3 л/100 км', '55 л · ~940 км'] } },
          taxInsuranceNorm: { score: 8.6, badges: { en: ['Euro 5/6 · 1.0L', 'Very Low Tax'], de: ['Euro 5/6 · 1.0L', 'Sehr günstig'], ru: ['Euro 5/6 · 1.0L', 'Минимум налога'] } },
          maintenanceRepairCosts: {
            score: 6.1,
            badges: { en: ['€1.1–1.6k Belt', '5W-20 Spec'], de: ['1.100–1.650 € Riemen', '5W-20 Pflicht'], ru: ['Ремень €1.1–1.6к', 'Допуск 5W-20'] },
            repairGuide: {
              routine: [
                { when: { en: '100,000–120,000 km / 8 yrs', de: '100.000–120.000 km / 8 Jahre', ru: '100–120 тыс. км / 8 лет' }, action: { en: 'Oil-bathed wet timing belt + oil pump belt kit (early!)', de: 'Ölbad-Zahnriemen + Ölpumpenriemen wechseln (vorzeitig)', ru: 'Досрочная замена ремня ГРМ и маслонасоса в масле' }, cost: '€1,100–€1,650' },
                { when: { en: '45,000 km / 3 yrs', de: '45.000 km / 3 Jahre', ru: '45 000 км / 3 года' }, action: { en: 'Iridium spark plugs & strict 5W-20 oil spec check', de: 'Iridium-Zündkerzen & Ölfreigabe WSS-M2C948-B prüfen', ru: 'Иридиевые свечи и контроль допуска масла 5W-20' }, cost: '€190–€280' }
              ],
              critical: [
                { when: { en: '80,000–150,000 km', de: '80.000–150.000 km', ru: '80–150 тыс. км' }, action: { en: 'Wet timing belt shedding clogs oil pickup strainer', de: 'Ölbad-Zahnriemenabrieb verstopft Ölsieb', ru: 'Крошка ремня в масле забивает маслоприёмник' }, cost: '€1,100–€1,650', risk: { en: 'Low oil pressure kills turbo & engine bearings', de: 'Ölmangel zerstört Turbo und Motorlager', ru: 'Масляное голодание убивает турбину и вкладыши' }, damage: '€4,200–€6,500' },
                { when: { en: '2012–2014 builds', de: 'Baujahr 2012–2014', ru: 'Выпуск 2012–2014' }, action: { en: 'Brittle coolant degas hose & expansion tank leak', de: 'Spröde Kühlmittel-Entlüftungsleitung & Behälter', ru: 'Трещины пластиковой трубки и бачка антифриза' }, cost: '€140–€290', risk: { en: 'Rapid overheating warps cylinder head', de: 'Überhitzung beschädigt Zylinderkopf', ru: 'Перегрев ведёт головку блока цилиндров' }, damage: '€3,200–€5,500' }
              ]
            }
          },
          depreciationResale: { score: 6.6, badges: { en: ['Wet-Belt Fear', 'Lower Resale'], de: ['Riemen-Sorge', 'Gedrückter Wert'], ru: ['Страх ремня', 'Ниже ликвидность'] } }
        }
      },
      {
        id: '1.0-ecoboost-125',
        engineRef: 'ford-1.0-ecoboost-125',
        defaultGearboxId: '6-mt-b6',
        gearboxes: [
          { id: '6-mt-b6', isDefault: true },
          {
            id: '6-at-6f',
            estUsedPrice: '€8,200',
            specOverrides: { sprint0100: '12.0 s', topSpeed: '193 km/h', realWorldFuel: '6.1–7.1 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 4.3, badges: { en: ['12.0s 0–100'], de: ['12,0s 0–100'], ru: ['12,0с до 100'] } }, efficiencyFuel: { score: 7.0, badges: { en: ['6.1–7.1 L/100km'], de: ['6,1–7,1 L/100km'], ru: ['6,1–7,1 л/100 км'] } } }
          }
        ],
        buyerFitGroup: 'ecoboost-10',
        dossierGroup: 'dyb-chassis',
        fuelType: 'petrol',
        hp: 125,
        drivetrain: 'FWD',
        engineBadge: '1.0L EcoBoost • 125 HP',
        engineSubLabel: { en: '1.0L 3-Cyl Turbo (03/2012–02/2018) • 6-MT / 6-AT • 170 Nm', de: '1.0L 3-Zyl. Turbo (03/2012–02/2018) • 6-Gang / 6-AT • 170 Nm', ru: '1.0L 3-цил. Турбо (03/2012–02/2018) • 6-МКПП / 6-АКПП • 170 Н·м' },
        originalMsrp: { en: '€22,600 New', de: '22.600 € Neu', ru: '€22 600 новый' },
        estUsedPrice: '€7,600',
        perkLabel: { en: 'Best-Seller 3-Cyl • Watch Wet Belt', de: 'Bestseller 3-Zylinder • Ölbad-Riemen prüfen', ru: 'Хит продаж • Ремень в масле' },
        remarkablePositives: {
            en: [
              'Punchy low-end turbo torque for a 1.0L compact estate',
              'Frugal 5.5–6.5 L/100km everyday fuel consumption',
              'Spacious 490 L Turnier boot expands to 1,516 L flat',
              'Low road tax and affordable Euro 5/6 urban access',
              'Composed multi-link handling and crisp steering feel'
            ],
            de: [
              'Lebendiger Turbo-Durchzug für einen 1,0-Liter-Kombi',
              'Sparsame 5,5–6,5 L/100km im ruhigen Alltagsbetrieb',
              'Großer 490-L-Kofferraum (1.516 L geklappt) im Turnier',
              'Günstige Steuer & Versicherung dank kleinem Hubraum',
              'Sichere Mehrlenker-Hinterachse und präzise Lenkung'
            ],
            ru: [
              'Бодрая тяга с низов для литрового универсала',
              'Экономичный расход 5,5–6,5 л/100 км при спокойной езде',
              'Вместительный багажник Turnier: 490 / 1 516 л',
              'Минимальный налог и доступ в эко-зоны Euro 5/6',
              'Собранная многорычажная подвеска и точный руль'
            ]
          },
        notableNegatives: {
            en: [
              'Oil-bathed wet timing belt carries expensive failure risk',
              'Mandatory strict 5W-20 oil spec raises service discipline',
              'Early 2012–2014 coolant degas hose overheat hazard',
              'Runs out of breath quickly under full estate load',
              'Tight rear knee room for taller adult passengers'
            ],
            de: [
              'Ölbad-Zahnriemen birgt hohes Motorschaden-Risiko',
              'Strikte 5W-20-Ölvorgabe verzeiht keinen Wartungsstau',
              'Frühe 2012–2014er Kühlmittelleitung neigt zu Rissen',
              'Verliert bei voller Urlaubsladung bergauf rasch an Luft',
              'Knappe Kniefreiheit im Fond für große Erwachsene'
            ],
            ru: [
              'Ремень ГРМ в масле грозит дорогим ремонтом мотора',
              'Строгий допуск масла 5W-20 требует дисциплины ТО',
              'Риск трещин трубки охлаждения на авто 2012–2014',
              'Сдувается на подъёмах при полной загрузке универсала',
              'Тесновато в коленях сзади для высоких пассажиров'
            ]
          },
        specOverrides: {
          engineName: { en: '1.0L EcoBoost (M1DA)', de: '1.0L EcoBoost (M1DA)', ru: '1.0L EcoBoost (M1DA)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,200 kg',
          sprint0100: '11.2 s',
          topSpeed: '193 km/h',
          realWorldFuel: '5.5–6.5 L/100km',
          tankRange: '55 L · ~910 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.0, badges: { en: ['6-Speed B6', 'Smooth Gate'], de: ['6-Gang B6', 'Saubere Gasse'], ru: ['6-ст. B6', 'Чёткий ход'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.3, badges: { en: ['Comfort Bias', 'Light 3-Cyl Nose'], de: ['Komfortabel', 'Leichte Front'], ru: ['Комфортная', 'Лёгкий нос'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 6.9, badges: { en: ['510 kg Payload', '1,200 kg Tow'], de: ['510 kg Zuladung', '1.200 kg Anhängelast'], ru: ['510 кг нагр.', '1 200 кг прицеп'] } },
          accelerationOvertaking: { score: 5.3, badges: { en: ['11.2s 0–100', '193 km/h Top'], de: ['11,2s 0–100', '193 km/h Spitze'], ru: ['11,2с до 100', '193 км/ч'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~36.3 m Stop', '4× Discs'], de: ['~36,3 m Bremsweg', '4× Scheibe'], ru: ['~36,3 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 7.6, badges: { en: ['5.5–6.5 L/100km', '55 L · ~910 km'], de: ['5,5–6,5 L/100km', '55 L · ~910 km'], ru: ['5,5–6,5 л/100 км', '55 л · ~910 км'] } },
          taxInsuranceNorm: { score: 8.4, badges: { en: ['Euro 5/6 · 1.0L', 'Very Low Tax'], de: ['Euro 5/6 · 1.0L', 'Sehr günstig'], ru: ['Euro 5/6 · 1.0L', 'Минимум налога'] } },
          maintenanceRepairCosts: {
            score: 6.1,
            badges: { en: ['€1.1–1.6k Belt', '5W-20 Spec'], de: ['1.100–1.650 € Riemen', '5W-20 Pflicht'], ru: ['Ремень €1.1–1.6к', 'Допуск 5W-20'] },
            repairGuide: {
              routine: [
                { when: { en: '100,000–120,000 km / 8 yrs', de: '100.000–120.000 km / 8 Jahre', ru: '100–120 тыс. км / 8 лет' }, action: { en: 'Oil-bathed wet timing belt + oil pump belt kit (early!)', de: 'Ölbad-Zahnriemen + Ölpumpenriemen wechseln (vorzeitig)', ru: 'Досрочная замена ремня ГРМ и маслонасоса в масле' }, cost: '€1,100–€1,650' },
                { when: { en: '45,000 km / 3 yrs', de: '45.000 km / 3 Jahre', ru: '45 000 км / 3 года' }, action: { en: 'Iridium spark plugs & strict 5W-20 oil spec check', de: 'Iridium-Zündkerzen & Ölfreigabe WSS-M2C948-B prüfen', ru: 'Иридиевые свечи и контроль допуска масла 5W-20' }, cost: '€190–€280' }
              ],
              critical: [
                { when: { en: '80,000–150,000 km', de: '80.000–150.000 km', ru: '80–150 тыс. км' }, action: { en: 'Wet timing belt shedding clogs oil pickup strainer', de: 'Ölbad-Zahnriemenabrieb verstopft Ölsieb', ru: 'Крошка ремня в масле забивает маслоприёмник' }, cost: '€1,100–€1,650', risk: { en: 'Low oil pressure kills turbo & engine bearings', de: 'Ölmangel zerstört Turbo und Motorlager', ru: 'Масляное голодание убивает турбину и вкладыши' }, damage: '€4,200–€6,500' },
                { when: { en: '2012–2014 builds', de: 'Baujahr 2012–2014', ru: 'Выпуск 2012–2014' }, action: { en: 'Brittle coolant degas hose & expansion tank leak', de: 'Spröde Kühlmittel-Entlüftungsleitung & Behälter', ru: 'Трещины пластиковой трубки и бачка антифриза' }, cost: '€140–€290', risk: { en: 'Rapid overheating warps cylinder head', de: 'Überhitzung beschädigt Zylinderkopf', ru: 'Перегрев ведёт головку блока цилиндров' }, damage: '€3,200–€5,500' }
              ]
            }
          },
          depreciationResale: { score: 6.7, badges: { en: ['Huge Supply', 'Wet-Belt Discount'], de: ['Großes Angebot', 'Riemen-Abschlag'], ru: ['Много на рынке', 'Дисконт за ремень'] } }
        }
      },
      {
        id: '1.6-ecoboost-150',
        defaultGearboxId: '6-mt-b6',
        gearboxes: [
          { id: '6-mt-b6', isDefault: true }
        ],
        buyerFitGroup: 'ecoboost-15-16',
        dossierGroup: 'dyb-chassis',
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '1.6L EcoBoost • 150 HP',
        engineSubLabel: { en: '1.6L Turbo Direct Inj. (03/2011–10/2014) • 6-MT • 240 Nm', de: '1.6L Turbo Direkteinspr. (03/2011–10/2014) • 6-Gang • 240 Nm', ru: '1.6L Турбо прямой впрыск (03/2011–10/2014) • 6-МКПП • 240 Н·м' },
        originalMsrp: { en: '€24,100 New', de: '24.100 € Neu', ru: '€24 100 новый' },
        estUsedPrice: '€8,200',
        perkLabel: { en: 'Dry Belt 150 HP • Check Coolant Recall', de: '150-PS-Turbo • Kühlmittel-Rückruf prüfen', ru: '150 л.с. турбо • Отзывная по охлаждению' },
        remarkablePositives: {
            en: [
              'Effortless 150 HP turbo pull for family estate duty',
              'Dry timing belt avoids 1.0L wet-belt oil debris risk',
              'Large 490 L Turnier boot expands to 1,516 L flat',
              'Sharp multi-link chassis and well-weighted steering',
              'Clean Euro 5 petrol access and strong value'
            ],
            de: [
              'Souveräner 150-PS-Turbolader für Familien-Kombi-Alltag',
              'Trockener Zahnriemen ohne 1.0L-Ölbad-Risiko',
              'Großer 490-L-Kofferraum (1.516 L geklappt) im Turnier',
              'Agiles Mehrlenker-Fahrwerk und direkte Lenkung',
              'Euro-5-Benziner mit gutem Preis-Leistungs-Verhältnis'
            ],
            ru: [
              'Уверенная тяга 150 л.с. для семейного универсала',
              'Сухой ремень ГРМ без риска крошки в масле',
              'Вместительный багажник Turnier: 490 / 1 516 л',
              'Собранная многорычажная подвеска и точный руль',
              'Бензин Euro 5 и выгодная цена на вторичке'
            ]
          },
        notableNegatives: {
            en: [
              'Verify coolant degas hose / overheating recall status',
              'Direct injection can build intake-valve carbon over 100k',
              'Moderate 6.4–7.4 L/100km petrol thirst on fast motorways',
              'LSPI risk if lugged cold on wrong-spec oil',
              'Rear legroom lags Škoda Octavia and VW Golf Estate'
            ],
            de: [
              'Kühlmittel-Rückrufleitung unbedingt vor Kauf prüfen',
              'Direkteinspritzung neigt ab 100.000 km zu Verkokung',
              'Spürbarer 6,4–7,4 L/100km-Verbrauch bei flottem Autobahntempo',
              'LSPI-Risiko bei untertourigem Vollgas mit falschem Öl',
              'Fond-Beinfreiheit kleiner als bei Octavia und Golf Variant'
            ],
            ru: [
              'Обязательно проверить отзывную по трубке охлаждения',
              'Прямой впрыск даёт нагар на клапанах к 100 тыс. км',
              'Заметный расход 6,4–7,4 л/100 км на высокой скорости',
              'Риск LSPI при езде внатяг на плохом масле',
              'Сзади теснее, чем в Škoda Octavia и VW Golf Variant'
            ]
          },
        specOverrides: {
          engineName: { en: '1.6L EcoBoost (JQDA)', de: '1.6L EcoBoost (JQDA)', ru: '1.6L EcoBoost (JQDA)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '8.8 s',
          topSpeed: '210 km/h',
          peakTorque: '240 Nm (270 Nm OB) @ 1,600 rpm',
          passingPunch: { en: 'Strong All-Round Turbo Pull', de: 'Souveräner Turbo-Durchzug', ru: 'Уверенная турботяга' },
          realWorldFuel: '6.4–7.4 L/100km',
          tankRange: '55 L · ~790 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 6.4,
            badges: { en: ['Dry Timing Belt', 'Coolant Recall'], de: ['Trocken-Riemen', 'Kühlmittel-Check'], ru: ['Сухой ремень', 'Отзывная ОЖ'] },
            specBreakdown: {
              engineCode: 'JQDA / JQDB (1.6 EcoBoost 150)',
              displacement: '1,596 cc',
              cylinders: '4 / 16V',
              output: '110 kW / 150 PS',
              fuelTiming: { en: 'Petrol · Timing Belt', de: 'Benzin · Zahnriemen', ru: 'Бензин · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Strong 1.6L EcoBoost — Check Coolant Degas Hose Recall First',
                strengths: ['Dry timing belt avoids the 1.0L EcoBoost wet-belt risk.', 'Crisp 4-cylinder turbo punch suited to the Turnier estate.'],
                watchouts: ['Factory coolant hose recall failure can rapidly crack the head.', 'Direct injection causes intake-valve carbon over 100,000 km.'],
                beforeYouBuy: ['Verify coolant level sensor and recall hose upgrade under the hood.', 'Test warm acceleration smoothly for misfires or boost hesitation.', 'Confirm timing belt age (140,000 km / 8–10 yrs) and oil intervals.'],
                highMileage: [
                  { tier: 'yellow', km: '45,000 km', action: 'Spark plugs & brake fluid flush (use LSPI-safe oil)', cost: '€200–€300', ifIgnored: 'Misfires under turbo boost', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '80,000 km', action: 'Coolant degas hose / recall check & expansion tank', cost: '€160–€290', ifIgnored: 'Overheat cracks cylinder head', damageCost: '€3,200–€5,200' },
                  { tier: 'orange', km: '110,000 km', action: 'Intake valve carbon cleaning & B6 gear oil change', cost: '€480–€740', ifIgnored: 'Hesitation & rough cold idle', damageCost: '€1,000–€1,500' },
                  { tier: 'orange', km: '140,000 km', action: 'Timing belt kit + water pump (or at 8–10 yrs)', cost: '€680–€980', ifIgnored: 'Snapped belt destroys engine', damageCost: '€3,400–€5,400' },
                  { tier: 'red', km: '170,000 km', action: 'Clutch + dual-mass flywheel replacement', cost: '€1,200–€1,750', ifIgnored: 'Slipping & driveline rattle', damageCost: '€1,900–€2,600' },
                  { tier: 'red', km: '210,000 km', action: 'Turbocharger, thermostat housing & HPFP inspection', cost: '€980–€1,650', ifIgnored: 'Boost loss or fuel starvation', damageCost: '€2,600–€4,200' }
                ]
              },
              de: {
                headline: 'Kräftiger 1.6L EcoBoost — Kühlmittel-Rückruf zwingend prüfen',
                strengths: ['Trockener Zahnriemen ohne Ölbad-Risiko des 1.0 EcoBoost.', 'Souveräner Vierzylinder-Turbolader für den Turnier.'],
                watchouts: ['Defekte Kühlmittel-Rückrufleitung kann zu Zylinderkopfschäden führen.', 'Direkteinspritzung verkokt Einlassventile über 100.000 km.'],
                beforeYouBuy: ['Rückruf-Kühlmittelleitung und Füllstandssensor im Motorraum prüfen.', 'Warmfahren und sauber durchbeschleunigen (Zündaussetzer?).', 'Zahnriemen-Alter (140 Tkm / 8–10 J.) und Ölintervalle checken.'],
                highMileage: [
                  { tier: 'yellow', km: '45.000 km', action: 'Zündkerzen & Bremsflüssigkeit (LSPI-sicheres Öl)', cost: '€200–€300', ifIgnored: 'Zündaussetzer unter Ladedruck', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '80.000 km', action: 'Kühlmittel-Rückrufleitung & Ausgleichsbehälter prüfen', cost: '€160–€290', ifIgnored: 'Überhitzung reißt Zylinderkopf', damageCost: '€3.200–€5.200' },
                  { tier: 'orange', km: '110.000 km', action: 'Einlassventile reinigen & B6-Getriebeöl wechseln', cost: '€480–€740', ifIgnored: 'Ruckeln und unrunder Kaltstart', damageCost: '€1.000–€1.500' },
                  { tier: 'orange', km: '140.000 km', action: 'Zahnriemensatz + Wasserpumpe (oder 8–10 Jahre)', cost: '€680–€980', ifIgnored: 'Riemenriss zerstört den Motor', damageCost: '€3.400–€5.400' },
                  { tier: 'red', km: '170.000 km', action: 'Kupplung + Zweimassenschwungrad erneuern', cost: '€1.200–€1.750', ifIgnored: 'Rutschen und Rasseln', damageCost: '€1.900–€2.600' },
                  { tier: 'red', km: '210.000 km', action: 'Turbolader, Thermostatgehäuse & Hochdruckpumpe', cost: '€980–€1.650', ifIgnored: 'Ladedruck- oder Kraftstoffmangel', damageCost: '€2.600–€4.200' }
                ]
              },
              ru: {
                headline: 'Мощный 1.6L EcoBoost — первым делом проверьте отзыв по охлаждению',
                strengths: ['Сухой ремень ГРМ без рисков мокрого ремня 1.0 EcoBoost.', 'Эластичный 4-цилиндровый турбомотор для универсала.'],
                watchouts: ['Срыв трубки охлаждения (отзывная) грозит перегревом ГБЦ.', 'Прямой впрыск даёт нагар на клапанах к 100 тыс. км.'],
                beforeYouBuy: ['Проверьте обновлённую трубку охлаждения и датчик уровня антифриза.', 'Проведите тест-драйв на отсутствие рывков и пропусков под бустом.', 'Уточните дату замены ремня ГРМ и частоту замены масла.'],
                highMileage: [
                  { tier: 'yellow', km: '45 000 км', action: 'Свечи зажигания и тормозная жидкость (масло от LSPI)', cost: '€200–€300', ifIgnored: 'Пропуски под наддувом', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '80 000 км', action: 'Трубка охлаждения / отзывная и расширительный бачок', cost: '€160–€290', ifIgnored: 'Перегрев и трещина ГБЦ', damageCost: '€3 200–€5 200' },
                  { tier: 'orange', km: '110 000 км', action: 'Чистка впускных клапанов и масло МКПП B6', cost: '€480–€740', ifIgnored: 'Рывки и неровный прогрев', damageCost: '€1 000–€1 500' },
                  { tier: 'orange', km: '140 000 км', action: 'Комплект ремня ГРМ + помпа (или 8–10 лет)', cost: '€680–€980', ifIgnored: 'Обрыв ремня и капремонт', damageCost: '€3 400–€5 400' },
                  { tier: 'red', km: '170 000 км', action: 'Сцепление и двухмассовый маховик', cost: '€1 200–€1 750', ifIgnored: 'Пробуксовка и стук', damageCost: '€1 900–€2 600' },
                  { tier: 'red', km: '210 000 км', action: 'Турбина, корпус термостата и ТНВД', cost: '€980–€1 650', ifIgnored: 'Потеря тяги или давления топлива', damageCost: '€2 600–€4 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['6-Speed B6', 'Smooth Gate'], de: ['6-Gang B6', 'Saubere Gasse'], ru: ['6-ст. B6', 'Чёткий ход'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.3, badges: { en: ['Comfort Bias', '~69 dB Cabin'], de: ['Komfortabel', '~69 dB Pegel'], ru: ['Комфортная', '~69 дБ шум'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 7.5, badges: { en: ['510 kg Payload', '1,500 kg Tow'], de: ['510 kg Zuladung', '1.500 kg Anhängelast'], ru: ['510 кг нагр.', '1 500 кг прицеп'] } },
          accelerationOvertaking: { score: 7.0, badges: { en: ['8.8s 0–100', '210 km/h Top'], de: ['8,8s 0–100', '210 km/h Spitze'], ru: ['8,8с до 100', '210 км/ч'] } },
          midRangeTorquePassing: { score: 6.6, badges: { en: ['240 Nm (270 OB)', 'Effortless Pull'], de: ['240 Nm (270 OB)', 'Starker Durchzug'], ru: ['240 Н·м (270 OB)', 'Отличный обгон'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~35.8 m Stop', '4× Discs'], de: ['~35,8 m Bremsweg', '4× Scheibe'], ru: ['~35,8 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 6.7, badges: { en: ['6.4–7.4 L/100km', '55 L · ~790 km'], de: ['6,4–7,4 L/100km', '55 L · ~790 km'], ru: ['6,4–7,4 л/100 км', '55 л · ~790 км'] } },
          taxInsuranceNorm: { score: 7.2, badges: { en: ['Euro 5 · 150 HP', 'Low-Mod Tax'], de: ['Euro 5 · 150 PS', 'Fair'], ru: ['Euro 5 · 150 л.с.', 'Умеренно'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['140k Belt', 'Recall Check'], de: ['140k Riemen', 'Rückruf prüfen'], ru: ['Ремень 140к', 'Проверка ОЖ'] },
            repairGuide: {
              routine: [
                { when: { en: '140,000 km / 8–10 yrs', de: '140.000 km / 8–10 Jahre', ru: '140 000 км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и водяной помпы' }, cost: '€680–€980' },
                { when: { en: '45,000 km / 3 yrs', de: '45.000 km / 3 Jahre', ru: '45 000 км / 3 года' }, action: { en: 'Spark plugs & brake fluid flush', de: 'Zündkerzen & Bremsflüssigkeitswechsel', ru: 'Свечи зажигания и тормозная жидкость' }, cost: '€200–€300' }
              ],
              critical: [
                { when: { en: 'All EcoBoost 1.6 / early 1.5', de: 'Alle 1.6 / frühe 1.5 EcoBoost', ru: 'Все 1.6 / ранние 1.5 EcoBoost' }, action: { en: 'Coolant recall degas hose & expansion tank level', de: 'Kühlmittel-Rückrufleitung & Behälterstand prüfen', ru: 'Отзывная по трубке охлаждения и бачку антифриза' }, cost: '€160–€320', risk: { en: 'Silent coolant loss cracks head / pistons', de: 'Überhitzung reißt Kopf oder Kolben', ru: 'Перегрев и трещина ГБЦ / поршней' }, damage: '€3,200–€5,400' },
                { when: { en: '100,000+ km', de: 'ab 100.000 km', ru: 'от 100 000 км' }, action: { en: 'LSPI piston check & intake valve carbon build-up', de: 'LSPI-Check & Verkokung der Einlassventile', ru: 'Проверка на LSPI и нагар на впускных клапанах' }, cost: '€480–€740', risk: { en: 'Rough idle, misfires or cracked ringland', de: 'Aussetzer oder Kolbenstegschaden', ru: 'Пропуски или трещина перегородки поршня' }, damage: '€3,500–€5,800' }
              ]
            }
          },
          depreciationResale: { score: 6.7, badges: { en: ['Strong Punch', 'Fair Value'], de: ['Guter Preis', 'Stabil'], ru: ['Выгодный', 'Держит цену'] } }
        }
      },
      {
        id: '1.6-ecoboost-182',
        defaultGearboxId: '6-mt-b6',
        gearboxes: [
          { id: '6-mt-b6', isDefault: true }
        ],
        buyerFitGroup: 'ecoboost-15-16',
        dossierGroup: 'dyb-chassis',
        fuelType: 'petrol',
        hp: 182,
        drivetrain: 'FWD',
        engineBadge: '1.6L EcoBoost • 182 HP',
        engineSubLabel: { en: '1.6L Turbo Direct Inj. (03/2011–10/2014) • 6-MT • 240 Nm', de: '1.6L Turbo Direkteinspr. (03/2011–10/2014) • 6-Gang • 240 Nm', ru: '1.6L Турбо прямой впрыск (03/2011–10/2014) • 6-МКПП • 240 Н·м' },
        originalMsrp: { en: '€25,600 New', de: '25.600 € Neu', ru: '€25 600 новый' },
        estUsedPrice: '€8,900',
        perkLabel: { en: 'Sleeper 182 HP Estate • Check Recall', de: '182-PS-Kombi • Rückruf prüfen', ru: 'Быстрый универсал 182 л.с.' },
        remarkablePositives: {
            en: [
              'Effortless 182 HP turbo pull for family estate duty',
              'Dry timing belt avoids 1.0L wet-belt oil debris risk',
              'Large 490 L Turnier boot expands to 1,516 L flat',
              'Sharp multi-link chassis and well-weighted steering',
              'Clean Euro 5 petrol access and strong value'
            ],
            de: [
              'Souveräner 182-PS-Turbolader für Familien-Kombi-Alltag',
              'Trockener Zahnriemen ohne 1.0L-Ölbad-Risiko',
              'Großer 490-L-Kofferraum (1.516 L geklappt) im Turnier',
              'Agiles Mehrlenker-Fahrwerk und direkte Lenkung',
              'Euro-5-Benziner mit gutem Preis-Leistungs-Verhältnis'
            ],
            ru: [
              'Уверенная тяга 182 л.с. для семейного универсала',
              'Сухой ремень ГРМ без риска крошки в масле',
              'Вместительный багажник Turnier: 490 / 1 516 л',
              'Собранная многорычажная подвеска и точный руль',
              'Бензин Euro 5 и выгодная цена на вторичке'
            ]
          },
        notableNegatives: {
            en: [
              'Verify coolant degas hose / overheating recall status',
              'Direct injection can build intake-valve carbon over 100k',
              'Moderate 6.7–7.7 L/100km petrol thirst on fast motorways',
              'LSPI risk if lugged cold on wrong-spec oil',
              'Rear legroom lags Škoda Octavia and VW Golf Estate'
            ],
            de: [
              'Kühlmittel-Rückrufleitung unbedingt vor Kauf prüfen',
              'Direkteinspritzung neigt ab 100.000 km zu Verkokung',
              'Spürbarer 6,7–7,7 L/100km-Verbrauch bei flottem Autobahntempo',
              'LSPI-Risiko bei untertourigem Vollgas mit falschem Öl',
              'Fond-Beinfreiheit kleiner als bei Octavia und Golf Variant'
            ],
            ru: [
              'Обязательно проверить отзывную по трубке охлаждения',
              'Прямой впрыск даёт нагар на клапанах к 100 тыс. км',
              'Заметный расход 6,7–7,7 л/100 км на высокой скорости',
              'Риск LSPI при езде внатяг на плохом масле',
              'Сзади теснее, чем в Škoda Octavia и VW Golf Variant'
            ]
          },
        specOverrides: {
          engineName: { en: '1.6L EcoBoost (JTDA)', de: '1.6L EcoBoost (JTDA)', ru: '1.6L EcoBoost (JTDA)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '8.1 s',
          topSpeed: '222 km/h',
          peakTorque: '240 Nm (270 Nm OB) @ 1,600 rpm',
          passingPunch: { en: 'Brisk Autobahn Acceleration', de: 'Kräftiger Autobahn-Durchzug', ru: 'Бодрый разгон на трассе' },
          realWorldFuel: '6.7–7.7 L/100km',
          tankRange: '55 L · ~760 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 6.3,
            badges: { en: ['Dry Timing Belt', 'Coolant Recall'], de: ['Trocken-Riemen', 'Kühlmittel-Check'], ru: ['Сухой ремень', 'Отзывная ОЖ'] },
            specBreakdown: {
              engineCode: 'JTDA / JTDB (1.6 EcoBoost 182)',
              displacement: '1,596 cc',
              cylinders: '4 / 16V',
              output: '134 kW / 182 PS',
              fuelTiming: { en: 'Petrol · Timing Belt', de: 'Benzin · Zahnriemen', ru: 'Бензин · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Strong 1.6L EcoBoost — Check Coolant Degas Hose Recall First',
                strengths: ['Dry timing belt avoids the 1.0L EcoBoost wet-belt risk.', 'Crisp 4-cylinder turbo punch suited to the Turnier estate.'],
                watchouts: ['Factory coolant hose recall failure can rapidly crack the head.', 'Direct injection causes intake-valve carbon over 100,000 km.'],
                beforeYouBuy: ['Verify coolant level sensor and recall hose upgrade under the hood.', 'Test warm acceleration smoothly for misfires or boost hesitation.', 'Confirm timing belt age (140,000 km / 8–10 yrs) and oil intervals.'],
                highMileage: [
                  { tier: 'yellow', km: '45,000 km', action: 'Spark plugs & brake fluid flush (use LSPI-safe oil)', cost: '€200–€300', ifIgnored: 'Misfires under turbo boost', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '80,000 km', action: 'Coolant degas hose / recall check & expansion tank', cost: '€160–€290', ifIgnored: 'Overheat cracks cylinder head', damageCost: '€3,200–€5,200' },
                  { tier: 'orange', km: '110,000 km', action: 'Intake valve carbon cleaning & B6 gear oil change', cost: '€480–€740', ifIgnored: 'Hesitation & rough cold idle', damageCost: '€1,000–€1,500' },
                  { tier: 'orange', km: '140,000 km', action: 'Timing belt kit + water pump (or at 8–10 yrs)', cost: '€680–€980', ifIgnored: 'Snapped belt destroys engine', damageCost: '€3,400–€5,400' },
                  { tier: 'red', km: '170,000 km', action: 'Clutch + dual-mass flywheel replacement', cost: '€1,200–€1,750', ifIgnored: 'Slipping & driveline rattle', damageCost: '€1,900–€2,600' },
                  { tier: 'red', km: '210,000 km', action: 'Turbocharger, thermostat housing & HPFP inspection', cost: '€980–€1,650', ifIgnored: 'Boost loss or fuel starvation', damageCost: '€2,600–€4,200' }
                ]
              },
              de: {
                headline: 'Kräftiger 1.6L EcoBoost — Kühlmittel-Rückruf zwingend prüfen',
                strengths: ['Trockener Zahnriemen ohne Ölbad-Risiko des 1.0 EcoBoost.', 'Souveräner Vierzylinder-Turbolader für den Turnier.'],
                watchouts: ['Defekte Kühlmittel-Rückrufleitung kann zu Zylinderkopfschäden führen.', 'Direkteinspritzung verkokt Einlassventile über 100.000 km.'],
                beforeYouBuy: ['Rückruf-Kühlmittelleitung und Füllstandssensor im Motorraum prüfen.', 'Warmfahren und sauber durchbeschleunigen (Zündaussetzer?).', 'Zahnriemen-Alter (140 Tkm / 8–10 J.) und Ölintervalle checken.'],
                highMileage: [
                  { tier: 'yellow', km: '45.000 km', action: 'Zündkerzen & Bremsflüssigkeit (LSPI-sicheres Öl)', cost: '€200–€300', ifIgnored: 'Zündaussetzer unter Ladedruck', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '80.000 km', action: 'Kühlmittel-Rückrufleitung & Ausgleichsbehälter prüfen', cost: '€160–€290', ifIgnored: 'Überhitzung reißt Zylinderkopf', damageCost: '€3.200–€5.200' },
                  { tier: 'orange', km: '110.000 km', action: 'Einlassventile reinigen & B6-Getriebeöl wechseln', cost: '€480–€740', ifIgnored: 'Ruckeln und unrunder Kaltstart', damageCost: '€1.000–€1.500' },
                  { tier: 'orange', km: '140.000 km', action: 'Zahnriemensatz + Wasserpumpe (oder 8–10 Jahre)', cost: '€680–€980', ifIgnored: 'Riemenriss zerstört den Motor', damageCost: '€3.400–€5.400' },
                  { tier: 'red', km: '170.000 km', action: 'Kupplung + Zweimassenschwungrad erneuern', cost: '€1.200–€1.750', ifIgnored: 'Rutschen und Rasseln', damageCost: '€1.900–€2.600' },
                  { tier: 'red', km: '210.000 km', action: 'Turbolader, Thermostatgehäuse & Hochdruckpumpe', cost: '€980–€1.650', ifIgnored: 'Ladedruck- oder Kraftstoffmangel', damageCost: '€2.600–€4.200' }
                ]
              },
              ru: {
                headline: 'Мощный 1.6L EcoBoost — первым делом проверьте отзыв по охлаждению',
                strengths: ['Сухой ремень ГРМ без рисков мокрого ремня 1.0 EcoBoost.', 'Эластичный 4-цилиндровый турбомотор для универсала.'],
                watchouts: ['Срыв трубки охлаждения (отзывная) грозит перегревом ГБЦ.', 'Прямой впрыск даёт нагар на клапанах к 100 тыс. км.'],
                beforeYouBuy: ['Проверьте обновлённую трубку охлаждения и датчик уровня антифриза.', 'Проведите тест-драйв на отсутствие рывков и пропусков под бустом.', 'Уточните дату замены ремня ГРМ и частоту замены масла.'],
                highMileage: [
                  { tier: 'yellow', km: '45 000 км', action: 'Свечи зажигания и тормозная жидкость (масло от LSPI)', cost: '€200–€300', ifIgnored: 'Пропуски под наддувом', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '80 000 км', action: 'Трубка охлаждения / отзывная и расширительный бачок', cost: '€160–€290', ifIgnored: 'Перегрев и трещина ГБЦ', damageCost: '€3 200–€5 200' },
                  { tier: 'orange', km: '110 000 км', action: 'Чистка впускных клапанов и масло МКПП B6', cost: '€480–€740', ifIgnored: 'Рывки и неровный прогрев', damageCost: '€1 000–€1 500' },
                  { tier: 'orange', km: '140 000 км', action: 'Комплект ремня ГРМ + помпа (или 8–10 лет)', cost: '€680–€980', ifIgnored: 'Обрыв ремня и капремонт', damageCost: '€3 400–€5 400' },
                  { tier: 'red', km: '170 000 км', action: 'Сцепление и двухмассовый маховик', cost: '€1 200–€1 750', ifIgnored: 'Пробуксовка и стук', damageCost: '€1 900–€2 600' },
                  { tier: 'red', km: '210 000 км', action: 'Турбина, корпус термостата и ТНВД', cost: '€980–€1 650', ifIgnored: 'Потеря тяги или давления топлива', damageCost: '€2 600–€4 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['6-Speed B6', 'Smooth Gate'], de: ['6-Gang B6', 'Saubere Gasse'], ru: ['6-ст. B6', 'Чёткий ход'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Composed Ride', '~69 dB Cabin'], de: ['Ausgewogen', '~69 dB Pegel'], ru: ['Собранная', '~69 дБ шум'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 7.5, badges: { en: ['510 kg Payload', '1,500 kg Tow'], de: ['510 kg Zuladung', '1.500 kg Anhängelast'], ru: ['510 кг нагр.', '1 500 кг прицеп'] } },
          accelerationOvertaking: { score: 7.6, badges: { en: ['8.1s 0–100', '222 km/h Top'], de: ['8,1s 0–100', '222 km/h Spitze'], ru: ['8,1с до 100', '222 км/ч'] } },
          midRangeTorquePassing: { score: 6.6, badges: { en: ['240 Nm (270 OB)', 'High-Rev Pull'], de: ['240 Nm (270 OB)', 'Drehfreudig'], ru: ['240 Н·м (270 OB)', 'Тянет сверху'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~35.6 m Stop', '4× Discs'], de: ['~35,6 m Bremsweg', '4× Scheibe'], ru: ['~35,6 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 6.4, badges: { en: ['6.7–7.7 L/100km', '55 L · ~760 km'], de: ['6,7–7,7 L/100km', '55 L · ~760 km'], ru: ['6,7–7,7 л/100 км', '55 л · ~760 км'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 5 · 182 HP', 'Moderate Tax'], de: ['Euro 5 · 182 PS', 'Mittel'], ru: ['Euro 5 · 182 л.с.', 'Средний тариф'] } },
          maintenanceRepairCosts: {
            score: 6.7,
            badges: { en: ['140k Belt', 'Recall Check'], de: ['140k Riemen', 'Rückruf prüfen'], ru: ['Ремень 140к', 'Проверка ОЖ'] },
            repairGuide: {
              routine: [
                { when: { en: '140,000 km / 8–10 yrs', de: '140.000 km / 8–10 Jahre', ru: '140 000 км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и водяной помпы' }, cost: '€680–€980' },
                { when: { en: '45,000 km / 3 yrs', de: '45.000 km / 3 Jahre', ru: '45 000 км / 3 года' }, action: { en: 'Spark plugs & brake fluid flush', de: 'Zündkerzen & Bremsflüssigkeitswechsel', ru: 'Свечи зажигания и тормозная жидкость' }, cost: '€200–€300' }
              ],
              critical: [
                { when: { en: 'All EcoBoost 1.6 / early 1.5', de: 'Alle 1.6 / frühe 1.5 EcoBoost', ru: 'Все 1.6 / ранние 1.5 EcoBoost' }, action: { en: 'Coolant recall degas hose & expansion tank level', de: 'Kühlmittel-Rückrufleitung & Behälterstand prüfen', ru: 'Отзывная по трубке охлаждения и бачку антифриза' }, cost: '€160–€320', risk: { en: 'Silent coolant loss cracks head / pistons', de: 'Überhitzung reißt Kopf oder Kolben', ru: 'Перегрев и трещина ГБЦ / поршней' }, damage: '€3,200–€5,400' },
                { when: { en: '100,000+ km', de: 'ab 100.000 km', ru: 'от 100 000 км' }, action: { en: 'LSPI piston check & intake valve carbon build-up', de: 'LSPI-Check & Verkokung der Einlassventile', ru: 'Проверка на LSPI и нагар на впускных клапанах' }, cost: '€480–€740', risk: { en: 'Rough idle, misfires or cracked ringland', de: 'Aussetzer oder Kolbenstegschaden', ru: 'Пропуски или трещина перегородки поршня' }, damage: '€3,500–€5,800' }
              ]
            }
          },
          depreciationResale: { score: 6.7, badges: { en: ['Rare 182 HP', 'Quick Seller'], de: ['Seltene 182 PS', 'Gefragt'], ru: ['Редкие 182 л.с.', 'Хороший спрос'] } }
        }
      },
      {
        id: '1.5-ecoboost-150',
        defaultGearboxId: '6-mt-b6',
        gearboxes: [
          { id: '6-mt-b6', isDefault: true },
          {
            id: '6-at-6f',
            estUsedPrice: '€10,900',
            specOverrides: { sprint0100: '9.4 s', topSpeed: '208 km/h', realWorldFuel: '6.7–7.7 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 5.7, badges: { en: ['9.4s 0–100'], de: ['9,4s 0–100'], ru: ['9,4с до 100'] } }, efficiencyFuel: { score: 6.4, badges: { en: ['6.7–7.7 L/100km'], de: ['6,7–7,7 L/100km'], ru: ['6,7–7,7 л/100 км'] } } }
          }
        ],
        buyerFitGroup: 'ecoboost-15-16',
        dossierGroup: 'dyb-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '1.5L EcoBoost • 150 HP',
        engineSubLabel: { en: '1.5L Turbo Direct Inj. (11/2014–02/2018) • 6-MT / 6-AT • 240 Nm', de: '1.5L Turbo Direkteinspr. (11/2014–02/2018) • 6-Gang / 6-AT • 240 Nm', ru: '1.5L Турбо прямой впрыск (11/2014–02/2018) • 6-МКПП / 6-АКПП • 240 Н·м' },
        originalMsrp: { en: '€25,200 New', de: '25.200 € Neu', ru: '€25 200 новый' },
        estUsedPrice: '€10,200',
        perkLabel: { en: 'Sweet-Spot Facelift • Euro 6 • 6-AT Opt.', de: 'Bester Facelift-Benziner • Euro 6 • 6-AT opt.', ru: 'Оптимальный рестайлинг • Euro 6 • 6-АКПП' },
        remarkablePositives: {
            en: [
              'Effortless 150 HP turbo pull for family estate duty',
              'Updated 1.5L block uses dry timing belt (no wet belt)',
              'Large 490 L Turnier boot expands to 1,516 L flat',
              'Sharp multi-link chassis and well-weighted steering',
              'Euro 6 petrol access with balanced annual upkeep'
            ],
            de: [
              'Souveräner 150-PS-Turbolader für Familien-Kombi-Alltag',
              'Moderner 1.5L mit trockenem Zahnriemen (kein Ölbad)',
              'Großer 490-L-Kofferraum (1.516 L geklappt) im Turnier',
              'Agiles Mehrlenker-Fahrwerk und direkte Lenkung',
              'Euro-6-Benziner mit ausgewogenen Unterhaltskosten'
            ],
            ru: [
              'Уверенная тяга 150 л.с. для семейного универсала',
              'Обновлённый 1.5L с сухим ремнём (без ремня в масле)',
              'Вместительный багажник Turnier: 490 / 1 516 л',
              'Собранная многорычажная подвеска и точный руль',
              'Бензин Euro 6 и понятные расходы'
            ]
          },
        notableNegatives: {
            en: [
              'Verify coolant degas hose / overheating recall status',
              'Direct injection can build intake-valve carbon over 100k',
              'Moderate 6.3–7.3 L/100km petrol thirst on fast motorways',
              'LSPI risk if lugged cold on wrong-spec oil',
              'Rear legroom lags Škoda Octavia and VW Golf Estate'
            ],
            de: [
              'Kühlmittel-Rückrufleitung unbedingt vor Kauf prüfen',
              'Direkteinspritzung neigt ab 100.000 km zu Verkokung',
              'Spürbarer 6,3–7,3 L/100km-Verbrauch bei flottem Autobahntempo',
              'LSPI-Risiko bei untertourigem Vollgas mit falschem Öl',
              'Fond-Beinfreiheit kleiner als bei Octavia und Golf Variant'
            ],
            ru: [
              'Обязательно проверить отзывную по трубке охлаждения',
              'Прямой впрыск даёт нагар на клапанах к 100 тыс. км',
              'Заметный расход 6,3–7,3 л/100 км на высокой скорости',
              'Риск LSPI при езде внатяг на плохом масле',
              'Сзади теснее, чем в Škoda Octavia и VW Golf Variant'
            ]
          },
        specOverrides: {
          engineName: { en: '1.5L EcoBoost (M8DA)', de: '1.5L EcoBoost (M8DA)', ru: '1.5L EcoBoost (M8DA)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '9.1 s',
          topSpeed: '208 km/h',
          peakTorque: '240 Nm @ 1,600 rpm',
          passingPunch: { en: 'Smooth & Effortless Pull', de: 'Souveräner, ruhiger Durchzug', ru: 'Плавная и уверенная тяга' },
          realWorldFuel: '6.3–7.3 L/100km',
          tankRange: '55 L · ~810 km',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.1,
            badges: { en: ['Dry Timing Belt', 'Euro 6 Block'], de: ['Trocken-Riemen', 'Euro-6-Basis'], ru: ['Сухой ремень', 'База Euro 6'] },
            specBreakdown: {
              engineCode: 'M8DA / M8DB (1.5 EcoBoost 150)',
              displacement: '1,498 cc',
              cylinders: '4 / 16V',
              output: '110 kW / 150 PS',
              fuelTiming: { en: 'Petrol · Timing Belt', de: 'Benzin · Zahnriemen', ru: 'Бензин · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Refined 1.5L EcoBoost — Sweet-Spot Petrol Engine for Facelift Turnier',
                strengths: ['Updated Euro 6 block with dry timing belt and strong torque.', 'Optional 6-speed torque-converter auto avoids dry DCT issues.'],
                watchouts: ['Early 2015–2016 builds can suffer coolant loss or head-gasket seepage.', 'Carbon buildup on intake valves past 100,000 km.'],
                beforeYouBuy: ['Inspect coolant tank level cold and check for white exhaust smoke.', 'Check LSPI-safe oil invoices every 15,000 km or 1 year.', 'On automatic cars, verify smooth D/R shifts (60,000 km ATF).'],
                highMileage: [
                  { tier: 'yellow', km: '45,000 km', action: 'Spark plugs & brake fluid flush (use LSPI-safe oil)', cost: '€200–€300', ifIgnored: 'Misfires under turbo boost', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '80,000 km', action: 'Coolant degas hose / recall check & expansion tank', cost: '€160–€290', ifIgnored: 'Overheat cracks cylinder head', damageCost: '€3,200–€5,200' },
                  { tier: 'orange', km: '110,000 km', action: 'Intake valve carbon cleaning & B6 gear oil change', cost: '€480–€740', ifIgnored: 'Hesitation & rough cold idle', damageCost: '€1,000–€1,500' },
                  { tier: 'orange', km: '140,000 km', action: 'Timing belt kit + water pump (or at 8–10 yrs)', cost: '€680–€980', ifIgnored: 'Snapped belt destroys engine', damageCost: '€3,400–€5,400' },
                  { tier: 'red', km: '170,000 km', action: 'Clutch + dual-mass flywheel replacement', cost: '€1,200–€1,750', ifIgnored: 'Slipping & driveline rattle', damageCost: '€1,900–€2,600' },
                  { tier: 'red', km: '210,000 km', action: 'Turbocharger, thermostat housing & HPFP inspection', cost: '€980–€1,650', ifIgnored: 'Boost loss or fuel starvation', damageCost: '€2,600–€4,200' }
                ]
              },
              de: {
                headline: 'Ausgereifter 1.5L EcoBoost — bester Benziner im Facelift-Turnier',
                strengths: ['Überarbeiteter Euro-6-Block mit trockenem Zahnriemen.', 'Optionale 6-Stufen-Wandlerautomatik ohne Trocken-DKG-Probleme.'],
                watchouts: ['Frühe 2015/2016er vereinzelt mit Kühlmittelverlust am Block.', 'Verkokung der Einlassventile oberhalb von 100.000 km.'],
                beforeYouBuy: ['Kühlmittelstand kalt prüfen und auf weißen Rauch beim Start achten.', 'Ölwechsel alle 15.000 km / 1 Jahr (LSPI-Freigabe) belegen lassen.', 'Bei Automatik weiches Schalten zwischen D und R prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '45.000 km', action: 'Zündkerzen & Bremsflüssigkeit (LSPI-sicheres Öl)', cost: '€200–€300', ifIgnored: 'Zündaussetzer unter Ladedruck', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '80.000 km', action: 'Kühlmittel-Rückrufleitung & Ausgleichsbehälter prüfen', cost: '€160–€290', ifIgnored: 'Überhitzung reißt Zylinderkopf', damageCost: '€3.200–€5.200' },
                  { tier: 'orange', km: '110.000 km', action: 'Einlassventile reinigen & B6-Getriebeöl wechseln', cost: '€480–€740', ifIgnored: 'Ruckeln und unrunder Kaltstart', damageCost: '€1.000–€1.500' },
                  { tier: 'orange', km: '140.000 km', action: 'Zahnriemensatz + Wasserpumpe (oder 8–10 Jahre)', cost: '€680–€980', ifIgnored: 'Riemenriss zerstört den Motor', damageCost: '€3.400–€5.400' },
                  { tier: 'red', km: '170.000 km', action: 'Kupplung + Zweimassenschwungrad erneuern', cost: '€1.200–€1.750', ifIgnored: 'Rutschen und Rasseln', damageCost: '€1.900–€2.600' },
                  { tier: 'red', km: '210.000 km', action: 'Turbolader, Thermostatgehäuse & Hochdruckpumpe', cost: '€980–€1.650', ifIgnored: 'Ladedruck- oder Kraftstoffmangel', damageCost: '€2.600–€4.200' }
                ]
              },
              ru: {
                headline: 'Сбалансированный 1.5L EcoBoost — оптимальный бензин в рестайлинге',
                strengths: ['Обновлённый мотор Euro 6 с сухим ремнём ГРМ.', 'Опциональный классический 6-ст. гидроавтомат.'],
                watchouts: ['На ранних авто 2015–2016 встречается уход антифриза.', 'Нагар на впускных клапанах после 100 тыс. км.'],
                beforeYouBuy: ['Проверьте уровень антифриза на холодную и отсутствие белого дыма.', 'Изучите чеки замены масла каждые 15 тыс. км (защита от LSPI).', 'На автомате оцените мягкость переключений D/R.'],
                highMileage: [
                  { tier: 'yellow', km: '45 000 км', action: 'Свечи зажигания и тормозная жидкость (масло от LSPI)', cost: '€200–€300', ifIgnored: 'Пропуски под наддувом', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '80 000 км', action: 'Трубка охлаждения / отзывная и расширительный бачок', cost: '€160–€290', ifIgnored: 'Перегрев и трещина ГБЦ', damageCost: '€3 200–€5 200' },
                  { tier: 'orange', km: '110 000 км', action: 'Чистка впускных клапанов и масло МКПП B6', cost: '€480–€740', ifIgnored: 'Рывки и неровный прогрев', damageCost: '€1 000–€1 500' },
                  { tier: 'orange', km: '140 000 км', action: 'Комплект ремня ГРМ + помпа (или 8–10 лет)', cost: '€680–€980', ifIgnored: 'Обрыв ремня и капремонт', damageCost: '€3 400–€5 400' },
                  { tier: 'red', km: '170 000 км', action: 'Сцепление и двухмассовый маховик', cost: '€1 200–€1 750', ifIgnored: 'Пробуксовка и стук', damageCost: '€1 900–€2 600' },
                  { tier: 'red', km: '210 000 км', action: 'Турбина, корпус термостата и ТНВД', cost: '€980–€1 650', ifIgnored: 'Потеря тяги или давления топлива', damageCost: '€2 600–€4 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['6-Speed B6', 'Torque Auto Opt.'], de: ['6-Gang B6', 'Wandler opt.'], ru: ['6-ст. B6', 'Гидроавтомат опц.'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.5, badges: { en: ['Refined FL Ride', '~68 dB Cabin'], de: ['Feines FL-Fahrwerk', '~68 dB Pegel'], ru: ['Мягче рестайлинг', '~68 дБ шум'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 7.5, badges: { en: ['510 kg Payload', '1,500 kg Tow'], de: ['510 kg Zuladung', '1.500 kg Anhängelast'], ru: ['510 кг нагр.', '1 500 кг прицеп'] } },
          accelerationOvertaking: { score: 6.8, badges: { en: ['9.1s 0–100', '208 km/h Top'], de: ['9,1s 0–100', '208 km/h Spitze'], ru: ['9,1с до 100', '208 км/ч'] } },
          midRangeTorquePassing: { score: 6.6, badges: { en: ['240 Nm @ 1,600', 'Broad Plateau'], de: ['240 Nm @ 1.600', 'Breites Plateau'], ru: ['240 Н·м @ 1 600', 'Ровная полка'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~35.8 m Stop', '4× Discs'], de: ['~35,8 m Bremsweg', '4× Scheibe'], ru: ['~35,8 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 6.8, badges: { en: ['6.3–7.3 L/100km', '55 L · ~810 km'], de: ['6,3–7,3 L/100km', '55 L · ~810 km'], ru: ['6,3–7,3 л/100 км', '55 л · ~810 км'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Euro 6 · 150 HP', 'Balanced Tax'], de: ['Euro 6 · 150 PS', 'Fair'], ru: ['Euro 6 · 150 л.с.', 'Умеренно'] } },
          maintenanceRepairCosts: {
            score: 7.1,
            badges: { en: ['Dry Belt 140k', 'No Wet-Belt Risk'], de: ['Trocken-Riemen', 'Kein Ölbad'], ru: ['Сухой ремень', 'Без риска'] },
            repairGuide: {
              routine: [
                { when: { en: '140,000 km / 8–10 yrs', de: '140.000 km / 8–10 Jahre', ru: '140 000 км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и водяной помпы' }, cost: '€680–€980' },
                { when: { en: '45,000 km / 3 yrs', de: '45.000 km / 3 Jahre', ru: '45 000 км / 3 года' }, action: { en: 'Spark plugs & brake fluid flush', de: 'Zündkerzen & Bremsflüssigkeitswechsel', ru: 'Свечи зажигания и тормозная жидкость' }, cost: '€200–€300' }
              ],
              critical: [
                { when: { en: 'All EcoBoost 1.6 / early 1.5', de: 'Alle 1.6 / frühe 1.5 EcoBoost', ru: 'Все 1.6 / ранние 1.5 EcoBoost' }, action: { en: 'Coolant recall degas hose & expansion tank level', de: 'Kühlmittel-Rückrufleitung & Behälterstand prüfen', ru: 'Отзывная по трубке охлаждения и бачку антифриза' }, cost: '€160–€320', risk: { en: 'Silent coolant loss cracks head / pistons', de: 'Überhitzung reißt Kopf oder Kolben', ru: 'Перегрев и трещина ГБЦ / поршней' }, damage: '€3,200–€5,400' },
                { when: { en: '100,000+ km', de: 'ab 100.000 km', ru: 'от 100 000 км' }, action: { en: 'LSPI piston check & intake valve carbon build-up', de: 'LSPI-Check & Verkokung der Einlassventile', ru: 'Проверка на LSPI и нагар на впускных клапанах' }, cost: '€480–€740', risk: { en: 'Rough idle, misfires or cracked ringland', de: 'Aussetzer oder Kolbenstegschaden', ru: 'Пропуски или трещина перегородки поршня' }, damage: '€3,500–€5,800' }
              ]
            }
          },
          depreciationResale: { score: 6.9, badges: { en: ['Sweet Spot DYB', 'Fast Seller'], de: ['Top-Tipp DYB', 'Sehr gefragt'], ru: ['Лучший DYB', 'Ликвидный'] } }
        }
      },
      {
        id: '1.5-ecoboost-182',
        defaultGearboxId: '6-mt-b6',
        gearboxes: [
          { id: '6-mt-b6', isDefault: true },
          {
            id: '6-at-6f',
            estUsedPrice: '€11,600',
            specOverrides: { sprint0100: '8.9 s', topSpeed: '220 km/h', realWorldFuel: '6.9–7.9 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 6.1, badges: { en: ['8.9s 0–100'], de: ['8,9s 0–100'], ru: ['8,9с до 100'] } }, efficiencyFuel: { score: 6.2, badges: { en: ['6.9–7.9 L/100km'], de: ['6,9–7,9 L/100km'], ru: ['6,9–7,9 л/100 км'] } } }
          }
        ],
        buyerFitGroup: 'ecoboost-15-16',
        dossierGroup: 'dyb-chassis',
        fuelType: 'petrol',
        hp: 182,
        drivetrain: 'FWD',
        engineBadge: '1.5L EcoBoost • 182 HP',
        engineSubLabel: { en: '1.5L Turbo Direct Inj. (11/2014–02/2018) • 6-MT / 6-AT • 240 Nm', de: '1.5L Turbo Direkteinspr. (11/2014–02/2018) • 6-Gang / 6-AT • 240 Nm', ru: '1.5L Турбо прямой впрыск (11/2014–02/2018) • 6-МКПП / 6-АКПП • 240 Н·м' },
        originalMsrp: { en: '€26,900 New', de: '26.900 € Neu', ru: '€26 900 новый' },
        estUsedPrice: '€10,900',
        perkLabel: { en: 'Fastest Non-ST Estate • Euro 6', de: 'Stärkster Standard-Benziner • Euro 6', ru: 'Самый быстрый обычный универсал' },
        remarkablePositives: {
            en: [
              'Effortless 182 HP turbo pull for family estate duty',
              'Updated 1.5L block uses dry timing belt (no wet belt)',
              'Large 490 L Turnier boot expands to 1,516 L flat',
              'Sharp multi-link chassis and well-weighted steering',
              'Euro 6 petrol access with balanced annual upkeep'
            ],
            de: [
              'Souveräner 182-PS-Turbolader für Familien-Kombi-Alltag',
              'Moderner 1.5L mit trockenem Zahnriemen (kein Ölbad)',
              'Großer 490-L-Kofferraum (1.516 L geklappt) im Turnier',
              'Agiles Mehrlenker-Fahrwerk und direkte Lenkung',
              'Euro-6-Benziner mit ausgewogenen Unterhaltskosten'
            ],
            ru: [
              'Уверенная тяга 182 л.с. для семейного универсала',
              'Обновлённый 1.5L с сухим ремнём (без ремня в масле)',
              'Вместительный багажник Turnier: 490 / 1 516 л',
              'Собранная многорычажная подвеска и точный руль',
              'Бензин Euro 6 и понятные расходы'
            ]
          },
        notableNegatives: {
            en: [
              'Verify coolant degas hose / overheating recall status',
              'Direct injection can build intake-valve carbon over 100k',
              'Moderate 6.6–7.6 L/100km petrol thirst on fast motorways',
              'LSPI risk if lugged cold on wrong-spec oil',
              'Rear legroom lags Škoda Octavia and VW Golf Estate'
            ],
            de: [
              'Kühlmittel-Rückrufleitung unbedingt vor Kauf prüfen',
              'Direkteinspritzung neigt ab 100.000 km zu Verkokung',
              'Spürbarer 6,6–7,6 L/100km-Verbrauch bei flottem Autobahntempo',
              'LSPI-Risiko bei untertourigem Vollgas mit falschem Öl',
              'Fond-Beinfreiheit kleiner als bei Octavia und Golf Variant'
            ],
            ru: [
              'Обязательно проверить отзывную по трубке охлаждения',
              'Прямой впрыск даёт нагар на клапанах к 100 тыс. км',
              'Заметный расход 6,6–7,6 л/100 км на высокой скорости',
              'Риск LSPI при езде внатяг на плохом масле',
              'Сзади теснее, чем в Škoda Octavia и VW Golf Variant'
            ]
          },
        specOverrides: {
          engineName: { en: '1.5L EcoBoost (M9DA)', de: '1.5L EcoBoost (M9DA)', ru: '1.5L EcoBoost (M9DA)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '8.3 s',
          topSpeed: '220 km/h',
          peakTorque: '240 Nm @ 1,600 rpm',
          passingPunch: { en: 'Confident High-Speed Passing', de: 'Starkes Überholpotenzial', ru: 'Уверенный обгон на трассе' },
          realWorldFuel: '6.6–7.6 L/100km',
          tankRange: '55 L · ~770 km',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.0,
            badges: { en: ['Dry Timing Belt', 'Euro 6 Block'], de: ['Trocken-Riemen', 'Euro-6-Basis'], ru: ['Сухой ремень', 'База Euro 6'] },
            specBreakdown: {
              engineCode: 'M9DA / M9DB (1.5 EcoBoost 182)',
              displacement: '1,498 cc',
              cylinders: '4 / 16V',
              output: '134 kW / 182 PS',
              fuelTiming: { en: 'Petrol · Timing Belt', de: 'Benzin · Zahnriemen', ru: 'Бензин · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Refined 1.5L EcoBoost — Sweet-Spot Petrol Engine for Facelift Turnier',
                strengths: ['Updated Euro 6 block with dry timing belt and strong torque.', 'Optional 6-speed torque-converter auto avoids dry DCT issues.'],
                watchouts: ['Early 2015–2016 builds can suffer coolant loss or head-gasket seepage.', 'Carbon buildup on intake valves past 100,000 km.'],
                beforeYouBuy: ['Inspect coolant tank level cold and check for white exhaust smoke.', 'Check LSPI-safe oil invoices every 15,000 km or 1 year.', 'On automatic cars, verify smooth D/R shifts (60,000 km ATF).'],
                highMileage: [
                  { tier: 'yellow', km: '45,000 km', action: 'Spark plugs & brake fluid flush (use LSPI-safe oil)', cost: '€200–€300', ifIgnored: 'Misfires under turbo boost', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '80,000 km', action: 'Coolant degas hose / recall check & expansion tank', cost: '€160–€290', ifIgnored: 'Overheat cracks cylinder head', damageCost: '€3,200–€5,200' },
                  { tier: 'orange', km: '110,000 km', action: 'Intake valve carbon cleaning & B6 gear oil change', cost: '€480–€740', ifIgnored: 'Hesitation & rough cold idle', damageCost: '€1,000–€1,500' },
                  { tier: 'orange', km: '140,000 km', action: 'Timing belt kit + water pump (or at 8–10 yrs)', cost: '€680–€980', ifIgnored: 'Snapped belt destroys engine', damageCost: '€3,400–€5,400' },
                  { tier: 'red', km: '170,000 km', action: 'Clutch + dual-mass flywheel replacement', cost: '€1,200–€1,750', ifIgnored: 'Slipping & driveline rattle', damageCost: '€1,900–€2,600' },
                  { tier: 'red', km: '210,000 km', action: 'Turbocharger, thermostat housing & HPFP inspection', cost: '€980–€1,650', ifIgnored: 'Boost loss or fuel starvation', damageCost: '€2,600–€4,200' }
                ]
              },
              de: {
                headline: 'Ausgereifter 1.5L EcoBoost — bester Benziner im Facelift-Turnier',
                strengths: ['Überarbeiteter Euro-6-Block mit trockenem Zahnriemen.', 'Optionale 6-Stufen-Wandlerautomatik ohne Trocken-DKG-Probleme.'],
                watchouts: ['Frühe 2015/2016er vereinzelt mit Kühlmittelverlust am Block.', 'Verkokung der Einlassventile oberhalb von 100.000 km.'],
                beforeYouBuy: ['Kühlmittelstand kalt prüfen und auf weißen Rauch beim Start achten.', 'Ölwechsel alle 15.000 km / 1 Jahr (LSPI-Freigabe) belegen lassen.', 'Bei Automatik weiches Schalten zwischen D und R prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '45.000 km', action: 'Zündkerzen & Bremsflüssigkeit (LSPI-sicheres Öl)', cost: '€200–€300', ifIgnored: 'Zündaussetzer unter Ladedruck', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '80.000 km', action: 'Kühlmittel-Rückrufleitung & Ausgleichsbehälter prüfen', cost: '€160–€290', ifIgnored: 'Überhitzung reißt Zylinderkopf', damageCost: '€3.200–€5.200' },
                  { tier: 'orange', km: '110.000 km', action: 'Einlassventile reinigen & B6-Getriebeöl wechseln', cost: '€480–€740', ifIgnored: 'Ruckeln und unrunder Kaltstart', damageCost: '€1.000–€1.500' },
                  { tier: 'orange', km: '140.000 km', action: 'Zahnriemensatz + Wasserpumpe (oder 8–10 Jahre)', cost: '€680–€980', ifIgnored: 'Riemenriss zerstört den Motor', damageCost: '€3.400–€5.400' },
                  { tier: 'red', km: '170.000 km', action: 'Kupplung + Zweimassenschwungrad erneuern', cost: '€1.200–€1.750', ifIgnored: 'Rutschen und Rasseln', damageCost: '€1.900–€2.600' },
                  { tier: 'red', km: '210.000 km', action: 'Turbolader, Thermostatgehäuse & Hochdruckpumpe', cost: '€980–€1.650', ifIgnored: 'Ladedruck- oder Kraftstoffmangel', damageCost: '€2.600–€4.200' }
                ]
              },
              ru: {
                headline: 'Сбалансированный 1.5L EcoBoost — оптимальный бензин в рестайлинге',
                strengths: ['Обновлённый мотор Euro 6 с сухим ремнём ГРМ.', 'Опциональный классический 6-ст. гидроавтомат.'],
                watchouts: ['На ранних авто 2015–2016 встречается уход антифриза.', 'Нагар на впускных клапанах после 100 тыс. км.'],
                beforeYouBuy: ['Проверьте уровень антифриза на холодную и отсутствие белого дыма.', 'Изучите чеки замены масла каждые 15 тыс. км (защита от LSPI).', 'На автомате оцените мягкость переключений D/R.'],
                highMileage: [
                  { tier: 'yellow', km: '45 000 км', action: 'Свечи зажигания и тормозная жидкость (масло от LSPI)', cost: '€200–€300', ifIgnored: 'Пропуски под наддувом', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '80 000 км', action: 'Трубка охлаждения / отзывная и расширительный бачок', cost: '€160–€290', ifIgnored: 'Перегрев и трещина ГБЦ', damageCost: '€3 200–€5 200' },
                  { tier: 'orange', km: '110 000 км', action: 'Чистка впускных клапанов и масло МКПП B6', cost: '€480–€740', ifIgnored: 'Рывки и неровный прогрев', damageCost: '€1 000–€1 500' },
                  { tier: 'orange', km: '140 000 км', action: 'Комплект ремня ГРМ + помпа (или 8–10 лет)', cost: '€680–€980', ifIgnored: 'Обрыв ремня и капремонт', damageCost: '€3 400–€5 400' },
                  { tier: 'red', km: '170 000 км', action: 'Сцепление и двухмассовый маховик', cost: '€1 200–€1 750', ifIgnored: 'Пробуксовка и стук', damageCost: '€1 900–€2 600' },
                  { tier: 'red', km: '210 000 км', action: 'Турбина, корпус термостата и ТНВД', cost: '€980–€1 650', ifIgnored: 'Потеря тяги или давления топлива', damageCost: '€2 600–€4 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['6-Speed B6', 'Torque Auto Opt.'], de: ['6-Gang B6', 'Wandler opt.'], ru: ['6-ст. B6', 'Гидроавтомат опц.'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Refined FL Ride', '~68 dB Cabin'], de: ['Feines FL-Fahrwerk', '~68 dB Pegel'], ru: ['Мягче рестайлинг', '~68 дБ шум'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 7.5, badges: { en: ['510 kg Payload', '1,500 kg Tow'], de: ['510 kg Zuladung', '1.500 kg Anhängelast'], ru: ['510 кг нагр.', '1 500 кг прицеп'] } },
          accelerationOvertaking: { score: 7.5, badges: { en: ['8.3s 0–100', '220 km/h Top'], de: ['8,3s 0–100', '220 km/h Spitze'], ru: ['8,3с до 100', '220 км/ч'] } },
          midRangeTorquePassing: { score: 6.6, badges: { en: ['240 Nm @ 1,600', 'Eager Top End'], de: ['240 Nm @ 1.600', 'Drehfreudig'], ru: ['240 Н·м @ 1 600', 'Живой верх'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~35.6 m Stop', '4× Discs'], de: ['~35,6 m Bremsweg', '4× Scheibe'], ru: ['~35,6 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 6.5, badges: { en: ['6.6–7.6 L/100km', '55 L · ~770 km'], de: ['6,6–7,6 L/100km', '55 L · ~770 km'], ru: ['6,6–7,6 л/100 км', '55 л · ~770 км'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 6 · 182 HP', 'Moderate Tax'], de: ['Euro 6 · 182 PS', 'Mittel'], ru: ['Euro 6 · 182 л.с.', 'Средний тариф'] } },
          maintenanceRepairCosts: {
            score: 7.1,
            badges: { en: ['Dry Belt 140k', 'No Wet-Belt Risk'], de: ['Trocken-Riemen', 'Kein Ölbad'], ru: ['Сухой ремень', 'Без риска'] },
            repairGuide: {
              routine: [
                { when: { en: '140,000 km / 8–10 yrs', de: '140.000 km / 8–10 Jahre', ru: '140 000 км / 8–10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и водяной помпы' }, cost: '€680–€980' },
                { when: { en: '45,000 km / 3 yrs', de: '45.000 km / 3 Jahre', ru: '45 000 км / 3 года' }, action: { en: 'Spark plugs & brake fluid flush', de: 'Zündkerzen & Bremsflüssigkeitswechsel', ru: 'Свечи зажигания и тормозная жидкость' }, cost: '€200–€300' }
              ],
              critical: [
                { when: { en: 'All EcoBoost 1.6 / early 1.5', de: 'Alle 1.6 / frühe 1.5 EcoBoost', ru: 'Все 1.6 / ранние 1.5 EcoBoost' }, action: { en: 'Coolant recall degas hose & expansion tank level', de: 'Kühlmittel-Rückrufleitung & Behälterstand prüfen', ru: 'Отзывная по трубке охлаждения и бачку антифриза' }, cost: '€160–€320', risk: { en: 'Silent coolant loss cracks head / pistons', de: 'Überhitzung reißt Kopf oder Kolben', ru: 'Перегрев и трещина ГБЦ / поршней' }, damage: '€3,200–€5,400' },
                { when: { en: '100,000+ km', de: 'ab 100.000 km', ru: 'от 100 000 км' }, action: { en: 'LSPI piston check & intake valve carbon build-up', de: 'LSPI-Check & Verkokung der Einlassventile', ru: 'Проверка на LSPI и нагар на впускных клапанах' }, cost: '€480–€740', risk: { en: 'Rough idle, misfires or cracked ringland', de: 'Aussetzer oder Kolbenstegschaden', ru: 'Пропуски или трещина перегородки поршня' }, damage: '€3,500–€5,800' }
              ]
            }
          },
          depreciationResale: { score: 6.9, badges: { en: ['Rare 182 FL', 'High Demand'], de: ['Seltene 182 PS FL', 'Sehr gefragt'], ru: ['Редкий рестайлинг', 'Высокий спрос'] } }
        }
      },
      {
        id: '1.6-tdci-95',
        defaultGearboxId: '6-mt-b6',
        gearboxes: [
          { id: '6-mt-b6', isDefault: true }
        ],
        buyerFitGroup: 'tdci-15-16',
        dossierGroup: 'dyb-chassis',
        fuelType: 'diesel',
        hp: 95,
        drivetrain: 'FWD',
        engineBadge: '1.6L TDCi • 95 HP',
        engineSubLabel: { en: '1.6L Turbo Diesel (03/2011–10/2014) • 6-MT • 230 Nm', de: '1.6L Turbodiesel (03/2011–10/2014) • 6-Gang • 230 Nm', ru: '1.6L Турбодизель (03/2011–10/2014) • 6-МКПП • 230 Н·м' },
        originalMsrp: { en: '€22,650 New', de: '22.650 € Neu', ru: '€22 650 новый' },
        estUsedPrice: '€6,400',
        perkLabel: { en: 'Ultra-Frugal Commuter • ~1,080 km Range', de: 'Spar-Pendler • ca. 1.080 km Reichweite', ru: 'Экономичный дизель • ~1 080 км запас' },
        remarkablePositives: {
            en: [
              'Strong 230 Nm diesel torque handles loaded hills easily',
              'Very frugal 4.5–5.3 L/100km everyday consumption',
              'Huge 490 L / 1,516 L estate boot for holiday mileage',
              'Durable iron/aluminium block with dry timing belt',
              'Relaxed 6-speed cruising and Euro 5 rating'
            ],
            de: [
              'Kräftige 230 Nm Drehmoment für volle Beladung',
              'Sehr sparsame 4,5–5,3 L/100km im echten Alltagsbetrieb',
              'Großer 490-L-Kofferraum (1.516 L geklappt) für Reisen',
              'Robuster TDCi-Motor mit trockenem Zahnriemen',
              'Entspannte 6-Gang-Übersetzung und Euro 5-Norm'
            ],
            ru: [
              'Уверенные 230 Н·м тяги даже с полным багажником',
              'Низкий реальный расход 4,5–5,3 л/100 км',
              'Огромный багажник Turnier: 490 / 1 516 л',
              'Выносливый мотор TDCi с сухим ремнём ГРМ',
              'Комфортная 6-ст. коробка и стандарт Euro 5'
            ]
          },
        notableNegatives: {
            en: [
              'Short city trips clog DPF and EGR valve rapidly',
              'Optional wet PowerShift requires 60k km oil proof',
              'Dual-mass flywheel wear item above 150,000 km',
              'Timing belt kit due every 180–200k km / 10 yrs',
              'Slightly firmer diesel clatter under cold acceleration'
            ],
            de: [
              'Kurzstrecken setzen DPF und AGR-Ventil rasch zu',
              'Optionales PowerShift braucht 60.000-km-Ölbelege',
              'Zweimassenschwungrad als Verschleißteil ab 150 Tkm',
              'Zahnriemensatz alle 180–200 Tkm / 10 Jahre fällig',
              'Hörbares Dieselnageln beim kalten Beschleunigen'
            ],
            ru: [
              'Короткие поездки быстро забивают DPF и клапан EGR',
              'Опциональный PowerShift требует ТО раз в 60 тыс. км',
              'Двухмассовый маховик требует замены к 150+ тыс. км',
              'Ремень ГРМ менять раз в 180–200 тыс. км / 10 лет',
              'Заметный дизельный рокот при холодном разгоне'
            ]
          },
        specOverrides: {
          engineName: { en: '1.6L TDCi (T3DA)', de: '1.6L TDCi (T3DA)', ru: '1.6L TDCi (T3DA)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,200 kg',
          sprint0100: '12.8 s',
          topSpeed: '180 km/h',
          peakTorque: '230 Nm @ 1,500 rpm',
          passingPunch: { en: 'Modest Torque · Best at Cruise', de: 'Ruhig · Stark im Gleiten', ru: 'Ровная тяга на крейсере' },
          realWorldFuel: '4.5–5.3 L/100km',
          tankRange: '53 L · ~1,080 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.6,
            badges: { en: ['8V TDCi Block', '180k Belt'], de: ['8V TDCi-Basis', '180k Riemen'], ru: ['8-кл. TDCi', 'Ремень 180к'] },
            specBreakdown: {
              engineCode: 'T3DA / T3DB (1.6 TDCi 95)',
              displacement: '1,560 cc',
              cylinders: '4 / 8V',
              output: '70 kW / 95 PS',
              fuelTiming: { en: 'Diesel · Timing Belt', de: 'Diesel · Zahnriemen', ru: 'Дизель · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Economical 1.6L TDCi — Proven Commuter Diesel for Long Trips',
                strengths: ['Real-world 4.6–5.4 L/100km consumption delivers ~1,050 km range.', 'Simple, widely serviced 8-valve PSA/Ford diesel design.'],
                watchouts: ['Short urban trips clog DPF and EGR cooler rapidly.', 'Injector copper seals can leak tar if neglected past 150k km.'],
                beforeYouBuy: ['Smell engine bay for diesel fumes around injector seats.', 'Confirm timing belt kit replacement (180,000 km / 10 yrs).', 'Check cold idle smoothness and DPF regeneration history.'],
                highMileage: [
                  { tier: 'yellow', km: '60,000 km', action: 'Fuel filter replacement & EGR intake check', cost: '€150–€240', ifIgnored: 'Injector wear or hesitation', damageCost: '€850–€1,500' },
                  { tier: 'yellow', km: '100,000 km', action: 'Glow plugs & DPF pressure sensor hoses check', cost: '€220–€380', ifIgnored: 'Hard cold start & failed regen', damageCost: '€800–€1,400' },
                  { tier: 'orange', km: '180,000 km', action: 'Timing belt kit + water pump (or at 10 yrs)', cost: '€620–€920', ifIgnored: 'Snapped belt ruins cylinder head', damageCost: '€3,200–€5,200' },
                  { tier: 'orange', km: '170,000 km', action: 'Clutch + dual-mass flywheel replacement', cost: '€1,200–€1,750', ifIgnored: 'Vibration & slipping under torque', damageCost: '€1,950–€2,700' },
                  { tier: 'red', km: '200,000 km', action: 'DPF cleaning / replacement & EGR valve overhaul', cost: '€650–€1,300', ifIgnored: 'Backpressure kills turbocharger', damageCost: '€2,100–€3,400' },
                  { tier: 'red', km: '240,000 km', action: 'Injector copper seals / calibration & turbo check', cost: '€880–€1,650', ifIgnored: 'Black smoke & poor cold start', damageCost: '€2,400–€3,900' }
                ]
              },
              de: {
                headline: 'Sparsamer 1.6L TDCi — bewährter Langstrecken-Diesel',
                strengths: ['Praxisverbrauch von 4,6–5,4 L/100km sorgt für rund 1.050 km Reichweite.', 'Einfacher, weit verbreiteter 8-Ventiler mit günstigen Teilen.'],
                watchouts: ['Reine Kurzstrecke setzt DPF und AGR-Kühler schnell zu.', 'Injektor-Kupferdichtringe können über 150 Tkm undicht werden.'],
                beforeYouBuy: ['Im Motorraum rund um die Injektoren auf Dieselgeruch achten.', 'Zahnriemen-Wechsel (180.000 km / 10 Jahre) belegen lassen.', 'Ruhigen Kaltstart und saubere DPF-Regeneration prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '60.000 km', action: 'Kraftstofffilter wechseln & AGR-Ansaugung prüfen', cost: '€150–€240', ifIgnored: 'Düsenverschleiß oder Ruckeln', damageCost: '€850–€1.500' },
                  { tier: 'yellow', km: '100.000 km', action: 'Glühkerzen & DPF-Sensorleitungen kontrollieren', cost: '€220–€380', ifIgnored: 'Schwerer Kaltstart & Notlauf', damageCost: '€800–€1.400' },
                  { tier: 'orange', km: '180.000 km', action: 'Zahnriemensatz + Wasserpumpe (spätestens 10 Jahre)', cost: '€620–€920', ifIgnored: 'Riemenriss zerstört den Kopf', damageCost: '€3.200–€5.200' },
                  { tier: 'orange', km: '170.000 km', action: 'Kupplung + Zweimassenschwungrad erneuern', cost: '€1.200–€1.750', ifIgnored: 'Vibrationen und Rutschen', damageCost: '€1.950–€2.700' },
                  { tier: 'red', km: '200.000 km', action: 'DPF-Reinigung/-Tausch & AGR-Ventil prüfen', cost: '€650–€1.300', ifIgnored: 'Abgasgegendruck schädigt Turbo', damageCost: '€2.100–€3.400' },
                  { tier: 'red', km: '240.000 km', action: 'Injektor-Kupferdichtringe & Turbo-Prüfung', cost: '€880–€1.650', ifIgnored: 'Schwarzrauch und schlechter Start', damageCost: '€2.400–€3.900' }
                ]
              },
              ru: {
                headline: 'Экономичный 1.6L TDCi — проверенный дизель для трассы',
                strengths: ['Расход 4,6–5,4 л/100 км даёт запас хода около 1 050 км.', 'Простая и распространённая 8-клапанная конструкция.'],
                watchouts: ['Короткие поездки быстро забивают DPF и EGR.', 'Медные шайбы форсунок могут прогорать после 150 тыс. км.'],
                beforeYouBuy: ['Понюхайте под капотом на предмет запаха солярки у форсунок.', 'Проверьте замену ремня ГРМ (180 тыс. км / 10 лет).', 'Оцените ровный холодный пуск и историю прожига DPF.'],
                highMileage: [
                  { tier: 'yellow', km: '60 000 км', action: 'Замена топливного фильтра и осмотр EGR', cost: '€150–€240', ifIgnored: 'Износ форсунок и рывки', damageCost: '€850–€1 500' },
                  { tier: 'yellow', km: '100 000 км', action: 'Свечи накала и трубки датчика давления DPF', cost: '€220–€380', ifIgnored: 'Трудный запуск и сбой прожига', damageCost: '€800–€1 400' },
                  { tier: 'orange', km: '180 000 км', action: 'Комплект ремня ГРМ + помпа (или 10 лет)', cost: '€620–€920', ifIgnored: 'Обрыв ремня и ремонт ГБЦ', damageCost: '€3 200–€5 200' },
                  { tier: 'orange', km: '170 000 км', action: 'Сцепление и двухмассовый маховик', cost: '€1 200–€1 750', ifIgnored: 'Вибрации и пробуксовка', damageCost: '€1 950–€2 700' },
                  { tier: 'red', km: '200 000 км', action: 'Чистка/замена DPF и ревизия клапана EGR', cost: '€650–€1 300', ifIgnored: 'Противодавление убивает турбину', damageCost: '€2 100–€3 400' },
                  { tier: 'red', km: '240 000 км', action: 'Шайбы и проверка форсунок, ревизия турбины', cost: '€880–€1 650', ifIgnored: 'Дымность и трудный пуск', damageCost: '€2 400–€3 900' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['6-Speed B6', 'Long Ratios'], de: ['6-Gang B6', 'Lang übersetzt'], ru: ['6-ст. B6', 'Длинные передачи'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Comfort Bias', 'Mild Diesel Hum'], de: ['Komfortabel', 'Leiser Diesel'], ru: ['Комфортная', 'Тихий дизель'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 6.9, badges: { en: ['510 kg Payload', '1,200 kg Tow'], de: ['510 kg Zuladung', '1.200 kg Anhängelast'], ru: ['510 кг нагр.', '1 200 кг прицеп'] } },
          accelerationOvertaking: { score: 4.1, badges: { en: ['12.8s 0–100', '180 km/h Top'], de: ['12,8s 0–100', '180 km/h Spitze'], ru: ['12,8с до 100', '180 км/ч'] } },
          midRangeTorquePassing: { score: 6.4, badges: { en: ['230 Nm @ 1,500', 'Calm Pull'], de: ['230 Nm @ 1.500', 'Solider Zug'], ru: ['230 Н·м @ 1 500', 'Спокойная тяга'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~36.5 m Stop', '4× Discs'], de: ['~36,5 m Bremsweg', '4× Scheibe'], ru: ['~36,5 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 8.7, badges: { en: ['4.5–5.3 L/100km', '53 L · ~1,080 km'], de: ['4,5–5,3 L/100km', '53 L · ~1.080 km'], ru: ['4,5–5,3 л/100 км', '53 л · ~1 080 км'] } },
          taxInsuranceNorm: { score: 6.3, badges: { en: ['Euro 5 · Diesel', 'Low Fuel Bill'], de: ['Euro 5 · Diesel', 'Wenig Verbrauch'], ru: ['Euro 5 · Дизель', 'Низкий расход'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['180k Belt', 'Simple 8V'], de: ['180k Riemen', 'Simpler 8V'], ru: ['Ремень 180к', 'Простой 8V'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000 km / 10 yrs', de: '180.000 km / 10 Jahre', ru: '180 000 км / 10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€620–€920' },
                { when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' }, action: { en: 'Diesel fuel filter & coolant inspection', de: 'Kraftstofffilter & Kühlmittel prüfen', ru: 'Топливный фильтр и проверка антифриза' }, cost: '€140–€220' }
              ],
              critical: [
                { when: { en: '120,000–200,000 km', de: '120.000–200.000 km', ru: '120–200 тыс. км' }, action: { en: 'DPF differential sensor, soot load & EGR valve', de: 'DPF-Differenzdrucksensor, Beladung & AGR-Ventil', ru: 'Датчик давления DPF, зола и клапан EGR' }, cost: '€450–€1,200', risk: { en: 'Limp mode & turbocharger backpressure', de: 'Notlauf und hoher Abgasgegendruck', ru: 'Аварийный режим и нагрузка на турбину' }, damage: '€2,000–€3,400' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'Dual-mass flywheel wear & injector copper seals', de: 'Zweimassenschwungrad & Injektor-Dichtringe', ru: 'Двухмассовый маховик и шайбы форсунок' }, cost: '€1,200–€1,800', risk: { en: 'Heavy vibration or black carbon around injectors', de: 'Vibrationen oder Verkokung am Kopf', ru: 'Вибрации КПП или закоксовка форсунок' }, damage: '€2,200–€3,600' }
              ]
            }
          },
          depreciationResale: { score: 6.5, badges: { en: ['Euro 5 Limit', 'Cheap Fleet Buy'], de: ['Euro-5-Abschlag', 'Günstig'], ru: ['Euro 5 дисконт', 'Недорогой'] } }
        }
      },
      {
        id: '1.6-tdci-115',
        defaultGearboxId: '6-mt-b6',
        gearboxes: [
          { id: '6-mt-b6', isDefault: true }
        ],
        buyerFitGroup: 'tdci-15-16',
        dossierGroup: 'dyb-chassis',
        fuelType: 'diesel',
        hp: 115,
        drivetrain: 'FWD',
        engineBadge: '1.6L TDCi • 115 HP',
        engineSubLabel: { en: '1.6L Turbo Diesel (03/2011–10/2014) • 6-MT • 270 Nm', de: '1.6L Turbodiesel (03/2011–10/2014) • 6-Gang • 270 Nm', ru: '1.6L Турбодизель (03/2011–10/2014) • 6-МКПП • 270 Н·м' },
        originalMsrp: { en: '€23,950 New', de: '23.950 € Neu', ru: '€23 950 новый' },
        estUsedPrice: '€6,900',
        perkLabel: { en: 'Popular Fleet Diesel • 270 Nm', de: 'Beliebter Flottendiesel • 270 Nm', ru: 'Популярный дизель • 270 Н·м' },
        remarkablePositives: {
            en: [
              'Strong 270 Nm diesel torque handles loaded hills easily',
              'Very frugal 4.6–5.4 L/100km everyday consumption',
              'Huge 490 L / 1,516 L estate boot for holiday mileage',
              'Durable iron/aluminium block with dry timing belt',
              'Relaxed 6-speed cruising and Euro 5 rating'
            ],
            de: [
              'Kräftige 270 Nm Drehmoment für volle Beladung',
              'Sehr sparsame 4,6–5,4 L/100km im echten Alltagsbetrieb',
              'Großer 490-L-Kofferraum (1.516 L geklappt) für Reisen',
              'Robuster TDCi-Motor mit trockenem Zahnriemen',
              'Entspannte 6-Gang-Übersetzung und Euro 5-Norm'
            ],
            ru: [
              'Уверенные 270 Н·м тяги даже с полным багажником',
              'Низкий реальный расход 4,6–5,4 л/100 км',
              'Огромный багажник Turnier: 490 / 1 516 л',
              'Выносливый мотор TDCi с сухим ремнём ГРМ',
              'Комфортная 6-ст. коробка и стандарт Euro 5'
            ]
          },
        notableNegatives: {
            en: [
              'Short city trips clog DPF and EGR valve rapidly',
              'Optional wet PowerShift requires 60k km oil proof',
              'Dual-mass flywheel wear item above 150,000 km',
              'Timing belt kit due every 180–200k km / 10 yrs',
              'Slightly firmer diesel clatter under cold acceleration'
            ],
            de: [
              'Kurzstrecken setzen DPF und AGR-Ventil rasch zu',
              'Optionales PowerShift braucht 60.000-km-Ölbelege',
              'Zweimassenschwungrad als Verschleißteil ab 150 Tkm',
              'Zahnriemensatz alle 180–200 Tkm / 10 Jahre fällig',
              'Hörbares Dieselnageln beim kalten Beschleunigen'
            ],
            ru: [
              'Короткие поездки быстро забивают DPF и клапан EGR',
              'Опциональный PowerShift требует ТО раз в 60 тыс. км',
              'Двухмассовый маховик требует замены к 150+ тыс. км',
              'Ремень ГРМ менять раз в 180–200 тыс. км / 10 лет',
              'Заметный дизельный рокот при холодном разгоне'
            ]
          },
        specOverrides: {
          engineName: { en: '1.6L TDCi (T1DA)', de: '1.6L TDCi (T1DA)', ru: '1.6L TDCi (T1DA)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,200 kg',
          sprint0100: '11.1 s',
          topSpeed: '193 km/h',
          peakTorque: '270 Nm (285 Nm OB) @ 1,750 rpm',
          passingPunch: { en: 'Good Mid-Range Economy Pull', de: 'Guter Spar-Durchzug', ru: 'Хорошая тяга на трассе' },
          realWorldFuel: '4.6–5.4 L/100km',
          tankRange: '53 L · ~1,060 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.6,
            badges: { en: ['8V TDCi Block', '180k Belt'], de: ['8V TDCi-Basis', '180k Riemen'], ru: ['8-кл. TDCi', 'Ремень 180к'] },
            specBreakdown: {
              engineCode: 'T1DA / T1DB (1.6 TDCi 115)',
              displacement: '1,560 cc',
              cylinders: '4 / 8V',
              output: '85 kW / 115 PS',
              fuelTiming: { en: 'Diesel · Timing Belt', de: 'Diesel · Zahnriemen', ru: 'Дизель · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Economical 1.6L TDCi — Proven Commuter Diesel for Long Trips',
                strengths: ['Real-world 4.6–5.4 L/100km consumption delivers ~1,050 km range.', 'Simple, widely serviced 8-valve PSA/Ford diesel design.'],
                watchouts: ['Short urban trips clog DPF and EGR cooler rapidly.', 'Injector copper seals can leak tar if neglected past 150k km.'],
                beforeYouBuy: ['Smell engine bay for diesel fumes around injector seats.', 'Confirm timing belt kit replacement (180,000 km / 10 yrs).', 'Check cold idle smoothness and DPF regeneration history.'],
                highMileage: [
                  { tier: 'yellow', km: '60,000 km', action: 'Fuel filter replacement & EGR intake check', cost: '€150–€240', ifIgnored: 'Injector wear or hesitation', damageCost: '€850–€1,500' },
                  { tier: 'yellow', km: '100,000 km', action: 'Glow plugs & DPF pressure sensor hoses check', cost: '€220–€380', ifIgnored: 'Hard cold start & failed regen', damageCost: '€800–€1,400' },
                  { tier: 'orange', km: '180,000 km', action: 'Timing belt kit + water pump (or at 10 yrs)', cost: '€620–€920', ifIgnored: 'Snapped belt ruins cylinder head', damageCost: '€3,200–€5,200' },
                  { tier: 'orange', km: '170,000 km', action: 'Clutch + dual-mass flywheel replacement', cost: '€1,200–€1,750', ifIgnored: 'Vibration & slipping under torque', damageCost: '€1,950–€2,700' },
                  { tier: 'red', km: '200,000 km', action: 'DPF cleaning / replacement & EGR valve overhaul', cost: '€650–€1,300', ifIgnored: 'Backpressure kills turbocharger', damageCost: '€2,100–€3,400' },
                  { tier: 'red', km: '240,000 km', action: 'Injector copper seals / calibration & turbo check', cost: '€880–€1,650', ifIgnored: 'Black smoke & poor cold start', damageCost: '€2,400–€3,900' }
                ]
              },
              de: {
                headline: 'Sparsamer 1.6L TDCi — bewährter Langstrecken-Diesel',
                strengths: ['Praxisverbrauch von 4,6–5,4 L/100km sorgt für rund 1.050 km Reichweite.', 'Einfacher, weit verbreiteter 8-Ventiler mit günstigen Teilen.'],
                watchouts: ['Reine Kurzstrecke setzt DPF und AGR-Kühler schnell zu.', 'Injektor-Kupferdichtringe können über 150 Tkm undicht werden.'],
                beforeYouBuy: ['Im Motorraum rund um die Injektoren auf Dieselgeruch achten.', 'Zahnriemen-Wechsel (180.000 km / 10 Jahre) belegen lassen.', 'Ruhigen Kaltstart und saubere DPF-Regeneration prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '60.000 km', action: 'Kraftstofffilter wechseln & AGR-Ansaugung prüfen', cost: '€150–€240', ifIgnored: 'Düsenverschleiß oder Ruckeln', damageCost: '€850–€1.500' },
                  { tier: 'yellow', km: '100.000 km', action: 'Glühkerzen & DPF-Sensorleitungen kontrollieren', cost: '€220–€380', ifIgnored: 'Schwerer Kaltstart & Notlauf', damageCost: '€800–€1.400' },
                  { tier: 'orange', km: '180.000 km', action: 'Zahnriemensatz + Wasserpumpe (spätestens 10 Jahre)', cost: '€620–€920', ifIgnored: 'Riemenriss zerstört den Kopf', damageCost: '€3.200–€5.200' },
                  { tier: 'orange', km: '170.000 km', action: 'Kupplung + Zweimassenschwungrad erneuern', cost: '€1.200–€1.750', ifIgnored: 'Vibrationen und Rutschen', damageCost: '€1.950–€2.700' },
                  { tier: 'red', km: '200.000 km', action: 'DPF-Reinigung/-Tausch & AGR-Ventil prüfen', cost: '€650–€1.300', ifIgnored: 'Abgasgegendruck schädigt Turbo', damageCost: '€2.100–€3.400' },
                  { tier: 'red', km: '240.000 km', action: 'Injektor-Kupferdichtringe & Turbo-Prüfung', cost: '€880–€1.650', ifIgnored: 'Schwarzrauch und schlechter Start', damageCost: '€2.400–€3.900' }
                ]
              },
              ru: {
                headline: 'Экономичный 1.6L TDCi — проверенный дизель для трассы',
                strengths: ['Расход 4,6–5,4 л/100 км даёт запас хода около 1 050 км.', 'Простая и распространённая 8-клапанная конструкция.'],
                watchouts: ['Короткие поездки быстро забивают DPF и EGR.', 'Медные шайбы форсунок могут прогорать после 150 тыс. км.'],
                beforeYouBuy: ['Понюхайте под капотом на предмет запаха солярки у форсунок.', 'Проверьте замену ремня ГРМ (180 тыс. км / 10 лет).', 'Оцените ровный холодный пуск и историю прожига DPF.'],
                highMileage: [
                  { tier: 'yellow', km: '60 000 км', action: 'Замена топливного фильтра и осмотр EGR', cost: '€150–€240', ifIgnored: 'Износ форсунок и рывки', damageCost: '€850–€1 500' },
                  { tier: 'yellow', km: '100 000 км', action: 'Свечи накала и трубки датчика давления DPF', cost: '€220–€380', ifIgnored: 'Трудный запуск и сбой прожига', damageCost: '€800–€1 400' },
                  { tier: 'orange', km: '180 000 км', action: 'Комплект ремня ГРМ + помпа (или 10 лет)', cost: '€620–€920', ifIgnored: 'Обрыв ремня и ремонт ГБЦ', damageCost: '€3 200–€5 200' },
                  { tier: 'orange', km: '170 000 км', action: 'Сцепление и двухмассовый маховик', cost: '€1 200–€1 750', ifIgnored: 'Вибрации и пробуксовка', damageCost: '€1 950–€2 700' },
                  { tier: 'red', km: '200 000 км', action: 'Чистка/замена DPF и ревизия клапана EGR', cost: '€650–€1 300', ifIgnored: 'Противодавление убивает турбину', damageCost: '€2 100–€3 400' },
                  { tier: 'red', km: '240 000 км', action: 'Шайбы и проверка форсунок, ревизия турбины', cost: '€880–€1 650', ifIgnored: 'Дымность и трудный пуск', damageCost: '€2 400–€3 900' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['6-Speed B6', 'Long Ratios'], de: ['6-Gang B6', 'Lang übersetzt'], ru: ['6-ст. B6', 'Длинные передачи'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Comfort Bias', 'Mild Diesel Hum'], de: ['Komfortabel', 'Leiser Diesel'], ru: ['Комфортная', 'Тихий дизель'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 6.9, badges: { en: ['510 kg Payload', '1,200 kg Tow'], de: ['510 kg Zuladung', '1.200 kg Anhängelast'], ru: ['510 кг нагр.', '1 200 кг прицеп'] } },
          accelerationOvertaking: { score: 5.4, badges: { en: ['11.1s 0–100', '193 km/h Top'], de: ['11,1s 0–100', '193 km/h Spitze'], ru: ['11,1с до 100', '193 км/ч'] } },
          midRangeTorquePassing: { score: 7.1, badges: { en: ['270 Nm (285 OB)', 'Easy Overtakes'], de: ['270 Nm (285 OB)', 'Gutes Überholen'], ru: ['270 Н·м (285 OB)', 'Лёгкий обгон'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~36.3 m Stop', '4× Discs'], de: ['~36,3 m Bremsweg', '4× Scheibe'], ru: ['~36,3 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '53 L · ~1,060 km'], de: ['4,6–5,4 L/100km', '53 L · ~1.060 km'], ru: ['4,6–5,4 л/100 км', '53 л · ~1 060 км'] } },
          taxInsuranceNorm: { score: 6.2, badges: { en: ['Euro 5 · Diesel', 'Low Fuel Bill'], de: ['Euro 5 · Diesel', 'Wenig Verbrauch'], ru: ['Euro 5 · Дизель', 'Низкий расход'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['180k Belt', 'Simple 8V'], de: ['180k Riemen', 'Simpler 8V'], ru: ['Ремень 180к', 'Простой 8V'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000 km / 10 yrs', de: '180.000 km / 10 Jahre', ru: '180 000 км / 10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€620–€920' },
                { when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' }, action: { en: 'Diesel fuel filter & coolant inspection', de: 'Kraftstofffilter & Kühlmittel prüfen', ru: 'Топливный фильтр и проверка антифриза' }, cost: '€140–€220' }
              ],
              critical: [
                { when: { en: '120,000–200,000 km', de: '120.000–200.000 km', ru: '120–200 тыс. км' }, action: { en: 'DPF differential sensor, soot load & EGR valve', de: 'DPF-Differenzdrucksensor, Beladung & AGR-Ventil', ru: 'Датчик давления DPF, зола и клапан EGR' }, cost: '€450–€1,200', risk: { en: 'Limp mode & turbocharger backpressure', de: 'Notlauf und hoher Abgasgegendruck', ru: 'Аварийный режим и нагрузка на турбину' }, damage: '€2,000–€3,400' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'Dual-mass flywheel wear & injector copper seals', de: 'Zweimassenschwungrad & Injektor-Dichtringe', ru: 'Двухмассовый маховик и шайбы форсунок' }, cost: '€1,200–€1,800', risk: { en: 'Heavy vibration or black carbon around injectors', de: 'Vibrationen oder Verkokung am Kopf', ru: 'Вибрации КПП или закоксовка форсунок' }, damage: '€2,200–€3,600' }
              ]
            }
          },
          depreciationResale: { score: 6.5, badges: { en: ['Wide Supply', 'Value Commuter'], de: ['Großes Angebot', 'Spar-Tipp'], ru: ['Большой выбор', 'Выгодно'] } }
        }
      },
      {
        id: '1.5-tdci-95',
        defaultGearboxId: '6-mt-b6',
        gearboxes: [
          { id: '6-mt-b6', isDefault: true }
        ],
        buyerFitGroup: 'tdci-15-16',
        dossierGroup: 'dyb-chassis',
        fuelType: 'diesel',
        hp: 95,
        drivetrain: 'FWD',
        engineBadge: '1.5L TDCi • 95 HP',
        engineSubLabel: { en: '1.5L Turbo Diesel (11/2014–02/2018) • 6-MT • 250 Nm', de: '1.5L Turbodiesel (11/2014–02/2018) • 6-Gang • 250 Nm', ru: '1.5L Турбодизель (11/2014–02/2018) • 6-МКПП • 250 Н·м' },
        originalMsrp: { en: '€23,400 New', de: '23.400 € Neu', ru: '€23 400 новый' },
        estUsedPrice: '€8,300',
        perkLabel: { en: 'Clean Euro 6 Economy • Low Tax', de: 'Sparsamer Euro-6-Diesel • Niedrige Steuer', ru: 'Экономичный Euro 6 • Низкий налог' },
        remarkablePositives: {
            en: [
              'Strong 250 Nm diesel torque handles loaded hills easily',
              'Very frugal 4.4–5.2 L/100km everyday consumption',
              'Huge 490 L / 1,516 L estate boot for holiday mileage',
              'Durable iron/aluminium block with dry timing belt',
              'Relaxed 6-speed cruising and Euro 6 rating'
            ],
            de: [
              'Kräftige 250 Nm Drehmoment für volle Beladung',
              'Sehr sparsame 4,4–5,2 L/100km im echten Alltagsbetrieb',
              'Großer 490-L-Kofferraum (1.516 L geklappt) für Reisen',
              'Robuster TDCi-Motor mit trockenem Zahnriemen',
              'Entspannte 6-Gang-Übersetzung und Euro 6-Norm'
            ],
            ru: [
              'Уверенные 250 Н·м тяги даже с полным багажником',
              'Низкий реальный расход 4,4–5,2 л/100 км',
              'Огромный багажник Turnier: 490 / 1 516 л',
              'Выносливый мотор TDCi с сухим ремнём ГРМ',
              'Комфортная 6-ст. коробка и стандарт Euro 6'
            ]
          },
        notableNegatives: {
            en: [
              'Short city trips clog DPF and EGR valve rapidly',
              'Optional wet PowerShift requires 60k km oil proof',
              'Dual-mass flywheel wear item above 150,000 km',
              'Timing belt kit due every 180–200k km / 10 yrs',
              'Slightly firmer diesel clatter under cold acceleration'
            ],
            de: [
              'Kurzstrecken setzen DPF und AGR-Ventil rasch zu',
              'Optionales PowerShift braucht 60.000-km-Ölbelege',
              'Zweimassenschwungrad als Verschleißteil ab 150 Tkm',
              'Zahnriemensatz alle 180–200 Tkm / 10 Jahre fällig',
              'Hörbares Dieselnageln beim kalten Beschleunigen'
            ],
            ru: [
              'Короткие поездки быстро забивают DPF и клапан EGR',
              'Опциональный PowerShift требует ТО раз в 60 тыс. км',
              'Двухмассовый маховик требует замены к 150+ тыс. км',
              'Ремень ГРМ менять раз в 180–200 тыс. км / 10 лет',
              'Заметный дизельный рокот при холодном разгоне'
            ]
          },
        specOverrides: {
          engineName: { en: '1.5L TDCi (XXDA)', de: '1.5L TDCi (XXDA)', ru: '1.5L TDCi (XXDA)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,200 kg',
          sprint0100: '12.2 s',
          topSpeed: '180 km/h',
          peakTorque: '250 Nm @ 1,500 rpm',
          passingPunch: { en: 'Steady Cruiser Torque', de: 'Ruhige Gleit-Abstimmung', ru: 'Спокойная крейсерская тяга' },
          realWorldFuel: '4.4–5.2 L/100km',
          tankRange: '53 L · ~1,100 km',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.8,
            badges: { en: ['Euro 6 TDCi', '180k Belt'], de: ['Euro-6-TDCi', '180k Riemen'], ru: ['Euro 6 TDCi', 'Ремень 180к'] },
            specBreakdown: {
              engineCode: 'XXDA / XXDB (1.5 TDCi 95)',
              displacement: '1,499 cc',
              cylinders: '4 / 8V',
              output: '70 kW / 95 PS',
              fuelTiming: { en: 'Diesel · Timing Belt', de: 'Diesel · Zahnriemen', ru: 'Дизель · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Clean 1.5L TDCi (Euro 6) — Frugal Facelift Workhorse',
                strengths: ['Refined 8-valve Euro 6 diesel returns ~4.9 L/100km mixed.', 'Lower annual tax than 2.0L TDCi with great city agility.'],
                watchouts: ['Short-trip DPF loading and EGR valve wear over 120k km.', 'Optional wet PowerShift strictly needs 60,000 km oil changes.'],
                beforeYouBuy: ['Demand documented 60,000 km PowerShift fluid invoices on automatics.', 'Check injector seals and timing belt age (180,000 km / 10 yrs).', 'Listen for dual-mass flywheel knock at engine shutoff.'],
                highMileage: [
                  { tier: 'yellow', km: '60,000 km', action: 'Fuel filter replacement & EGR intake check', cost: '€150–€240', ifIgnored: 'Injector wear or hesitation', damageCost: '€850–€1,500' },
                  { tier: 'yellow', km: '100,000 km', action: 'Glow plugs & DPF pressure sensor hoses check', cost: '€220–€380', ifIgnored: 'Hard cold start & failed regen', damageCost: '€800–€1,400' },
                  { tier: 'orange', km: '180,000 km', action: 'Timing belt kit + water pump (or at 10 yrs)', cost: '€620–€920', ifIgnored: 'Snapped belt ruins cylinder head', damageCost: '€3,200–€5,200' },
                  { tier: 'orange', km: '170,000 km', action: 'Clutch + dual-mass flywheel replacement', cost: '€1,200–€1,750', ifIgnored: 'Vibration & slipping under torque', damageCost: '€1,950–€2,700' },
                  { tier: 'red', km: '200,000 km', action: 'DPF cleaning / replacement & EGR valve overhaul', cost: '€650–€1,300', ifIgnored: 'Backpressure kills turbocharger', damageCost: '€2,100–€3,400' },
                  { tier: 'red', km: '240,000 km', action: 'Injector copper seals / calibration & turbo check', cost: '€880–€1,650', ifIgnored: 'Black smoke & poor cold start', damageCost: '€2,400–€3,900' }
                ]
              },
              de: {
                headline: 'Sauberer 1.5L TDCi (Euro 6) — sparsamer Facelift-Allrounder',
                strengths: ['Kultivierter Euro-6-Diesel mit rund 4,9 L/100km im Alltag.', 'Günstigere Steuer als der 2.0 TDCi und leichtere Front.'],
                watchouts: ['DPF-Beladung bei Kurzstrecke und AGR-Verschleiß ab 120 Tkm.', 'Optionales PowerShift braucht zwingend 60.000-km-Ölwechsel.'],
                beforeYouBuy: ['Bei Automatik lückenlose 60.000-km-PowerShift-Rechnungen verlangen.', 'Injektoren und Zahnriemen-Alter prüfen (180 Tkm / 10 Jahre).', 'Beim Abstellen auf Klappern des ZMS achten.'],
                highMileage: [
                  { tier: 'yellow', km: '60.000 km', action: 'Kraftstofffilter wechseln & AGR-Ansaugung prüfen', cost: '€150–€240', ifIgnored: 'Düsenverschleiß oder Ruckeln', damageCost: '€850–€1.500' },
                  { tier: 'yellow', km: '100.000 km', action: 'Glühkerzen & DPF-Sensorleitungen kontrollieren', cost: '€220–€380', ifIgnored: 'Schwerer Kaltstart & Notlauf', damageCost: '€800–€1.400' },
                  { tier: 'orange', km: '180.000 km', action: 'Zahnriemensatz + Wasserpumpe (spätestens 10 Jahre)', cost: '€620–€920', ifIgnored: 'Riemenriss zerstört den Kopf', damageCost: '€3.200–€5.200' },
                  { tier: 'orange', km: '170.000 km', action: 'Kupplung + Zweimassenschwungrad erneuern', cost: '€1.200–€1.750', ifIgnored: 'Vibrationen und Rutschen', damageCost: '€1.950–€2.700' },
                  { tier: 'red', km: '200.000 km', action: 'DPF-Reinigung/-Tausch & AGR-Ventil prüfen', cost: '€650–€1.300', ifIgnored: 'Abgasgegendruck schädigt Turbo', damageCost: '€2.100–€3.400' },
                  { tier: 'red', km: '240.000 km', action: 'Injektor-Kupferdichtringe & Turbo-Prüfung', cost: '€880–€1.650', ifIgnored: 'Schwarzrauch und schlechter Start', damageCost: '€2.400–€3.900' }
                ]
              },
              ru: {
                headline: 'Экономичный 1.5L TDCi (Euro 6) — удачный дизель рестайлинга',
                strengths: ['Экономичный дизель Euro 6 с расходом ~4,9 л/100 км.', 'Ниже налог, чем у 2.0 TDCi, и легче передняя ось.'],
                watchouts: ['Забивается DPF в городе и изнашивается EGR к 120 тыс. км.', 'Опциональный PowerShift требует замены масла каждые 60 тыс. км.'],
                beforeYouBuy: ['На автомате требуйте чеки ТО PowerShift каждые 60 тыс. км.', 'Осмотрите форсунки и дату замены ремня ГРМ.', 'Прислушайтесь к стуку маховика при глушении.'],
                highMileage: [
                  { tier: 'yellow', km: '60 000 км', action: 'Замена топливного фильтра и осмотр EGR', cost: '€150–€240', ifIgnored: 'Износ форсунок и рывки', damageCost: '€850–€1 500' },
                  { tier: 'yellow', km: '100 000 км', action: 'Свечи накала и трубки датчика давления DPF', cost: '€220–€380', ifIgnored: 'Трудный запуск и сбой прожига', damageCost: '€800–€1 400' },
                  { tier: 'orange', km: '180 000 км', action: 'Комплект ремня ГРМ + помпа (или 10 лет)', cost: '€620–€920', ifIgnored: 'Обрыв ремня и ремонт ГБЦ', damageCost: '€3 200–€5 200' },
                  { tier: 'orange', km: '170 000 км', action: 'Сцепление и двухмассовый маховик', cost: '€1 200–€1 750', ifIgnored: 'Вибрации и пробуксовка', damageCost: '€1 950–€2 700' },
                  { tier: 'red', km: '200 000 км', action: 'Чистка/замена DPF и ревизия клапана EGR', cost: '€650–€1 300', ifIgnored: 'Противодавление убивает турбину', damageCost: '€2 100–€3 400' },
                  { tier: 'red', km: '240 000 км', action: 'Шайбы и проверка форсунок, ревизия турбины', cost: '€880–€1 650', ifIgnored: 'Дымность и трудный пуск', damageCost: '€2 400–€3 900' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['6-Speed B6', 'Long Ratios'], de: ['6-Gang B6', 'Lang übersetzt'], ru: ['6-ст. B6', 'Длинные передачи'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Refined FL Ride', '~68 dB Cabin'], de: ['Feines FL-Fahrwerk', '~68 dB Pegel'], ru: ['Мягче рестайлинг', '~68 дБ шум'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 6.9, badges: { en: ['510 kg Payload', '1,200 kg Tow'], de: ['510 kg Zuladung', '1.200 kg Anhängelast'], ru: ['510 кг нагр.', '1 200 кг прицеп'] } },
          accelerationOvertaking: { score: 4.5, badges: { en: ['12.2s 0–100', '180 km/h Top'], de: ['12,2s 0–100', '180 km/h Spitze'], ru: ['12,2с до 100', '180 км/ч'] } },
          midRangeTorquePassing: { score: 6.7, badges: { en: ['250 Nm @ 1,500', 'Calm Pull'], de: ['250 Nm @ 1.500', 'Solider Zug'], ru: ['250 Н·м @ 1 500', 'Ровная тяга'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~36.2 m Stop', '4× Discs'], de: ['~36,2 m Bremsweg', '4× Scheibe'], ru: ['~36,2 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 8.8, badges: { en: ['4.4–5.2 L/100km', '53 L · ~1,100 km'], de: ['4,4–5,2 L/100km', '53 L · ~1.100 km'], ru: ['4,4–5,2 л/100 км', '53 л · ~1 100 км'] } },
          taxInsuranceNorm: { score: 7.1, badges: { en: ['Euro 6 · 1.5L', 'Low Tax'], de: ['Euro 6 · 1.5L', 'Günstig'], ru: ['Euro 6 · 1.5L', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['180k Belt', 'Simple 8V'], de: ['180k Riemen', 'Simpler 8V'], ru: ['Ремень 180к', 'Простой 8V'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000 km / 10 yrs', de: '180.000 km / 10 Jahre', ru: '180 000 км / 10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€620–€920' },
                { when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' }, action: { en: 'Diesel fuel filter & coolant inspection', de: 'Kraftstofffilter & Kühlmittel prüfen', ru: 'Топливный фильтр и проверка антифриза' }, cost: '€140–€220' }
              ],
              critical: [
                { when: { en: '120,000–200,000 km', de: '120.000–200.000 km', ru: '120–200 тыс. км' }, action: { en: 'DPF differential sensor, soot load & EGR valve', de: 'DPF-Differenzdrucksensor, Beladung & AGR-Ventil', ru: 'Датчик давления DPF, зола и клапан EGR' }, cost: '€450–€1,200', risk: { en: 'Limp mode & turbocharger backpressure', de: 'Notlauf und hoher Abgasgegendruck', ru: 'Аварийный режим и нагрузка на турбину' }, damage: '€2,000–€3,400' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'Dual-mass flywheel wear & injector copper seals', de: 'Zweimassenschwungrad & Injektor-Dichtringe', ru: 'Двухмассовый маховик и шайбы форсунок' }, cost: '€1,200–€1,800', risk: { en: 'Heavy vibration or black carbon around injectors', de: 'Vibrationen oder Verkokung am Kopf', ru: 'Вибрации КПП или закоксовка форсунок' }, damage: '€2,200–€3,600' }
              ]
            }
          },
          depreciationResale: { score: 6.7, badges: { en: ['Euro 6 Bonus', 'Steady Demand'], de: ['Euro-6-Bonus', 'Gefragt'], ru: ['Плюс Euro 6', 'Ровный спрос'] } }
        }
      },
      {
        id: '1.5-tdci-120',
        defaultGearboxId: '6-mt-b6',
        gearboxes: [
          { id: '6-mt-b6', isDefault: true },
          {
            id: 'powershift-6wet',
            estUsedPrice: '€10,300',
            specOverrides: { sprint0100: '10.9 s', topSpeed: '193 km/h', realWorldFuel: '4.9–5.7 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 4.9, badges: { en: ['10.9s 0–100'], de: ['10,9s 0–100'], ru: ['10,9с до 100'] } }, efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km'], de: ['4,9–5,7 L/100km'], ru: ['4,9–5,7 л/100 км'] } } }
          }
        ],
        buyerFitGroup: 'tdci-15-16',
        dossierGroup: 'dyb-chassis',
        fuelType: 'diesel',
        hp: 120,
        drivetrain: 'FWD',
        engineBadge: '1.5L TDCi • 120 HP',
        engineSubLabel: { en: '1.5L Turbo Diesel (11/2014–02/2018) • 6-MT / DCT • 270 Nm', de: '1.5L Turbodiesel (11/2014–02/2018) • 6-Gang / DCT • 270 Nm', ru: '1.5L Турбодизель (11/2014–02/2018) • 6-МКПП / DCT • 270 Н·м' },
        originalMsrp: { en: '€24,900 New', de: '24.900 € Neu', ru: '€24 900 новый' },
        estUsedPrice: '€9,600',
        perkLabel: { en: 'Sweet-Spot Euro 6 Diesel • ~1,060 km Range', de: 'Bester Euro-6-Spardiesel • 270 Nm', ru: 'Лучший экономичный дизель Euro 6' },
        remarkablePositives: {
            en: [
              'Strong 270 Nm diesel torque handles loaded hills easily',
              'Very frugal 4.6–5.4 L/100km everyday consumption',
              'Huge 490 L / 1,516 L estate boot for holiday mileage',
              'Durable iron/aluminium block with dry timing belt',
              'Relaxed 6-speed cruising and Euro 6 rating'
            ],
            de: [
              'Kräftige 270 Nm Drehmoment für volle Beladung',
              'Sehr sparsame 4,6–5,4 L/100km im echten Alltagsbetrieb',
              'Großer 490-L-Kofferraum (1.516 L geklappt) für Reisen',
              'Robuster TDCi-Motor mit trockenem Zahnriemen',
              'Entspannte 6-Gang-Übersetzung und Euro 6-Norm'
            ],
            ru: [
              'Уверенные 270 Н·м тяги даже с полным багажником',
              'Низкий реальный расход 4,6–5,4 л/100 км',
              'Огромный багажник Turnier: 490 / 1 516 л',
              'Выносливый мотор TDCi с сухим ремнём ГРМ',
              'Комфортная 6-ст. коробка и стандарт Euro 6'
            ]
          },
        notableNegatives: {
            en: [
              'Short city trips clog DPF and EGR valve rapidly',
              'Optional wet PowerShift requires 60k km oil proof',
              'Dual-mass flywheel wear item above 150,000 km',
              'Timing belt kit due every 180–200k km / 10 yrs',
              'Slightly firmer diesel clatter under cold acceleration'
            ],
            de: [
              'Kurzstrecken setzen DPF und AGR-Ventil rasch zu',
              'Optionales PowerShift braucht 60.000-km-Ölbelege',
              'Zweimassenschwungrad als Verschleißteil ab 150 Tkm',
              'Zahnriemensatz alle 180–200 Tkm / 10 Jahre fällig',
              'Hörbares Dieselnageln beim kalten Beschleunigen'
            ],
            ru: [
              'Короткие поездки быстро забивают DPF и клапан EGR',
              'Опциональный PowerShift требует ТО раз в 60 тыс. км',
              'Двухмассовый маховик требует замены к 150+ тыс. км',
              'Ремень ГРМ менять раз в 180–200 тыс. км / 10 лет',
              'Заметный дизельный рокот при холодном разгоне'
            ]
          },
        specOverrides: {
          engineName: { en: '1.5L TDCi (XWDA)', de: '1.5L TDCi (XWDA)', ru: '1.5L TDCi (XWDA)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,200 kg',
          sprint0100: '10.7 s',
          topSpeed: '193 km/h',
          peakTorque: '270 Nm @ 1,750 rpm',
          passingPunch: { en: 'Strong Economy Highway Pull', de: 'Guter Autobahn-Durchzug', ru: 'Уверенный обгон при малом расходе' },
          realWorldFuel: '4.6–5.4 L/100km',
          tankRange: '53 L · ~1,060 km',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.8,
            badges: { en: ['Euro 6 TDCi', '180k Belt'], de: ['Euro-6-TDCi', '180k Riemen'], ru: ['Euro 6 TDCi', 'Ремень 180к'] },
            specBreakdown: {
              engineCode: 'XWDA / XWDB (1.5 TDCi 120)',
              displacement: '1,499 cc',
              cylinders: '4 / 8V',
              output: '88 kW / 120 PS',
              fuelTiming: { en: 'Diesel · Timing Belt', de: 'Diesel · Zahnriemen', ru: 'Дизель · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Clean 1.5L TDCi (Euro 6) — Frugal Facelift Workhorse',
                strengths: ['Refined 8-valve Euro 6 diesel returns ~4.9 L/100km mixed.', 'Lower annual tax than 2.0L TDCi with great city agility.'],
                watchouts: ['Short-trip DPF loading and EGR valve wear over 120k km.', 'Optional wet PowerShift strictly needs 60,000 km oil changes.'],
                beforeYouBuy: ['Demand documented 60,000 km PowerShift fluid invoices on automatics.', 'Check injector seals and timing belt age (180,000 km / 10 yrs).', 'Listen for dual-mass flywheel knock at engine shutoff.'],
                highMileage: [
                  { tier: 'yellow', km: '60,000 km', action: 'Fuel filter replacement & EGR intake check', cost: '€150–€240', ifIgnored: 'Injector wear or hesitation', damageCost: '€850–€1,500' },
                  { tier: 'yellow', km: '100,000 km', action: 'Glow plugs & DPF pressure sensor hoses check', cost: '€220–€380', ifIgnored: 'Hard cold start & failed regen', damageCost: '€800–€1,400' },
                  { tier: 'orange', km: '180,000 km', action: 'Timing belt kit + water pump (or at 10 yrs)', cost: '€620–€920', ifIgnored: 'Snapped belt ruins cylinder head', damageCost: '€3,200–€5,200' },
                  { tier: 'orange', km: '170,000 km', action: 'Clutch + dual-mass flywheel replacement', cost: '€1,200–€1,750', ifIgnored: 'Vibration & slipping under torque', damageCost: '€1,950–€2,700' },
                  { tier: 'red', km: '200,000 km', action: 'DPF cleaning / replacement & EGR valve overhaul', cost: '€650–€1,300', ifIgnored: 'Backpressure kills turbocharger', damageCost: '€2,100–€3,400' },
                  { tier: 'red', km: '240,000 km', action: 'Injector copper seals / calibration & turbo check', cost: '€880–€1,650', ifIgnored: 'Black smoke & poor cold start', damageCost: '€2,400–€3,900' }
                ]
              },
              de: {
                headline: 'Sauberer 1.5L TDCi (Euro 6) — sparsamer Facelift-Allrounder',
                strengths: ['Kultivierter Euro-6-Diesel mit rund 4,9 L/100km im Alltag.', 'Günstigere Steuer als der 2.0 TDCi und leichtere Front.'],
                watchouts: ['DPF-Beladung bei Kurzstrecke und AGR-Verschleiß ab 120 Tkm.', 'Optionales PowerShift braucht zwingend 60.000-km-Ölwechsel.'],
                beforeYouBuy: ['Bei Automatik lückenlose 60.000-km-PowerShift-Rechnungen verlangen.', 'Injektoren und Zahnriemen-Alter prüfen (180 Tkm / 10 Jahre).', 'Beim Abstellen auf Klappern des ZMS achten.'],
                highMileage: [
                  { tier: 'yellow', km: '60.000 km', action: 'Kraftstofffilter wechseln & AGR-Ansaugung prüfen', cost: '€150–€240', ifIgnored: 'Düsenverschleiß oder Ruckeln', damageCost: '€850–€1.500' },
                  { tier: 'yellow', km: '100.000 km', action: 'Glühkerzen & DPF-Sensorleitungen kontrollieren', cost: '€220–€380', ifIgnored: 'Schwerer Kaltstart & Notlauf', damageCost: '€800–€1.400' },
                  { tier: 'orange', km: '180.000 km', action: 'Zahnriemensatz + Wasserpumpe (spätestens 10 Jahre)', cost: '€620–€920', ifIgnored: 'Riemenriss zerstört den Kopf', damageCost: '€3.200–€5.200' },
                  { tier: 'orange', km: '170.000 km', action: 'Kupplung + Zweimassenschwungrad erneuern', cost: '€1.200–€1.750', ifIgnored: 'Vibrationen und Rutschen', damageCost: '€1.950–€2.700' },
                  { tier: 'red', km: '200.000 km', action: 'DPF-Reinigung/-Tausch & AGR-Ventil prüfen', cost: '€650–€1.300', ifIgnored: 'Abgasgegendruck schädigt Turbo', damageCost: '€2.100–€3.400' },
                  { tier: 'red', km: '240.000 km', action: 'Injektor-Kupferdichtringe & Turbo-Prüfung', cost: '€880–€1.650', ifIgnored: 'Schwarzrauch und schlechter Start', damageCost: '€2.400–€3.900' }
                ]
              },
              ru: {
                headline: 'Экономичный 1.5L TDCi (Euro 6) — удачный дизель рестайлинга',
                strengths: ['Экономичный дизель Euro 6 с расходом ~4,9 л/100 км.', 'Ниже налог, чем у 2.0 TDCi, и легче передняя ось.'],
                watchouts: ['Забивается DPF в городе и изнашивается EGR к 120 тыс. км.', 'Опциональный PowerShift требует замены масла каждые 60 тыс. км.'],
                beforeYouBuy: ['На автомате требуйте чеки ТО PowerShift каждые 60 тыс. км.', 'Осмотрите форсунки и дату замены ремня ГРМ.', 'Прислушайтесь к стуку маховика при глушении.'],
                highMileage: [
                  { tier: 'yellow', km: '60 000 км', action: 'Замена топливного фильтра и осмотр EGR', cost: '€150–€240', ifIgnored: 'Износ форсунок и рывки', damageCost: '€850–€1 500' },
                  { tier: 'yellow', km: '100 000 км', action: 'Свечи накала и трубки датчика давления DPF', cost: '€220–€380', ifIgnored: 'Трудный запуск и сбой прожига', damageCost: '€800–€1 400' },
                  { tier: 'orange', km: '180 000 км', action: 'Комплект ремня ГРМ + помпа (или 10 лет)', cost: '€620–€920', ifIgnored: 'Обрыв ремня и ремонт ГБЦ', damageCost: '€3 200–€5 200' },
                  { tier: 'orange', km: '170 000 км', action: 'Сцепление и двухмассовый маховик', cost: '€1 200–€1 750', ifIgnored: 'Вибрации и пробуксовка', damageCost: '€1 950–€2 700' },
                  { tier: 'red', km: '200 000 км', action: 'Чистка/замена DPF и ревизия клапана EGR', cost: '€650–€1 300', ifIgnored: 'Противодавление убивает турбину', damageCost: '€2 100–€3 400' },
                  { tier: 'red', km: '240 000 км', action: 'Шайбы и проверка форсунок, ревизия турбины', cost: '€880–€1 650', ifIgnored: 'Дымность и трудный пуск', damageCost: '€2 400–€3 900' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['6-Speed B6', 'Wet DCT Opt.'], de: ['6-Gang B6', 'Nass-DCT opt.'], ru: ['6-ст. B6', 'Мокрый DCT опц.'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Refined FL Ride', '~68 dB Cabin'], de: ['Feines FL-Fahrwerk', '~68 dB Pegel'], ru: ['Мягче рестайлинг', '~68 дБ шум'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 6.9, badges: { en: ['510 kg Payload', '1,200 kg Tow'], de: ['510 kg Zuladung', '1.200 kg Anhängelast'], ru: ['510 кг нагр.', '1 200 кг прицеп'] } },
          accelerationOvertaking: { score: 5.6, badges: { en: ['10.7s 0–100', '193 km/h Top'], de: ['10,7s 0–100', '193 km/h Spitze'], ru: ['10,7с до 100', '193 км/ч'] } },
          midRangeTorquePassing: { score: 7.1, badges: { en: ['270 Nm @ 1,750', 'Easy Overtakes'], de: ['270 Nm @ 1.750', 'Gutes Überholen'], ru: ['270 Н·м @ 1 750', 'Лёгкий обгон'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~36.0 m Stop', '4× Discs'], de: ['~36,0 m Bremsweg', '4× Scheibe'], ru: ['~36,0 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '53 L · ~1,060 km'], de: ['4,6–5,4 L/100km', '53 L · ~1.060 km'], ru: ['4,6–5,4 л/100 км', '53 л · ~1 060 км'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 6 · 1.5L', 'Balanced Tax'], de: ['Euro 6 · 1.5L', 'Fair'], ru: ['Euro 6 · 1.5L', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['180k Belt', 'Simple 8V'], de: ['180k Riemen', 'Simpler 8V'], ru: ['Ремень 180к', 'Простой 8V'] },
            repairGuide: {
              routine: [
                { when: { en: '180,000 km / 10 yrs', de: '180.000 km / 10 Jahre', ru: '180 000 км / 10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€620–€920' },
                { when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' }, action: { en: 'Diesel fuel filter & coolant inspection', de: 'Kraftstofffilter & Kühlmittel prüfen', ru: 'Топливный фильтр и проверка антифриза' }, cost: '€140–€220' }
              ],
              critical: [
                { when: { en: '120,000–200,000 km', de: '120.000–200.000 km', ru: '120–200 тыс. км' }, action: { en: 'DPF differential sensor, soot load & EGR valve', de: 'DPF-Differenzdrucksensor, Beladung & AGR-Ventil', ru: 'Датчик давления DPF, зола и клапан EGR' }, cost: '€450–€1,200', risk: { en: 'Limp mode & turbocharger backpressure', de: 'Notlauf und hoher Abgasgegendruck', ru: 'Аварийный режим и нагрузка на турбину' }, damage: '€2,000–€3,400' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'Dual-mass flywheel wear & injector copper seals', de: 'Zweimassenschwungrad & Injektor-Dichtringe', ru: 'Двухмассовый маховик и шайбы форсунок' }, cost: '€1,200–€1,800', risk: { en: 'Heavy vibration or black carbon around injectors', de: 'Vibrationen oder Verkokung am Kopf', ru: 'Вибрации КПП или закоксовка форсунок' }, damage: '€2,200–€3,600' }
              ]
            }
          },
          depreciationResale: { score: 6.9, badges: { en: ['Fast Seller', 'Top Commuter'], de: ['Sehr gefragt', 'Pendler-Tipp'], ru: ['Ликвидный', 'Хит трассы'] } }
        }
      },
      {
        id: '2.0-tdci-140',
        defaultGearboxId: '6-mt-mmt6',
        gearboxes: [
          { id: '6-mt-mmt6', isDefault: true },
          {
            id: 'powershift-6wet',
            estUsedPrice: '€8,300',
            specOverrides: { sprint0100: '9.3 s', topSpeed: '205 km/h', realWorldFuel: '5.5–6.3 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 5.8, badges: { en: ['9.3s 0–100'], de: ['9,3s 0–100'], ru: ['9,3с до 100'] } }, efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km'], de: ['5,5–6,3 L/100km'], ru: ['5,5–6,3 л/100 км'] } } }
          }
        ],
        buyerFitGroup: 'tdci-20',
        dossierGroup: 'dyb-chassis',
        fuelType: 'diesel',
        hp: 140,
        drivetrain: 'FWD',
        engineBadge: '2.0L TDCi • 140 HP',
        engineSubLabel: { en: '2.0L Turbo Diesel (03/2011–10/2014) • 6-MT / DCT • 320 Nm', de: '2.0L Turbodiesel (03/2011–10/2014) • 6-Gang / DCT • 320 Nm', ru: '2.0L Турбодизель (03/2011–10/2014) • 6-МКПП / DCT • 320 Н·м' },
        originalMsrp: { en: '€25,950 New', de: '25.950 € Neu', ru: '€25 950 новый' },
        estUsedPrice: '€7,800',
        perkLabel: { en: 'Bulletproof 2.0 TDCi • 320 Nm', de: 'Robuster 2.0 TDCi • 320 Nm', ru: 'Надёжный 2.0 TDCi • 320 Н·м' },
        remarkablePositives: {
            en: [
              'Strong 320 Nm diesel torque handles loaded hills easily',
              'Very frugal 5.1–5.9 L/100km everyday consumption',
              'Huge 490 L / 1,516 L estate boot for holiday mileage',
              'Durable iron/aluminium block with dry timing belt',
              'Relaxed 6-speed cruising and Euro 5 rating'
            ],
            de: [
              'Kräftige 320 Nm Drehmoment für volle Beladung',
              'Sehr sparsame 5,1–5,9 L/100km im echten Alltagsbetrieb',
              'Großer 490-L-Kofferraum (1.516 L geklappt) für Reisen',
              'Robuster TDCi-Motor mit trockenem Zahnriemen',
              'Entspannte 6-Gang-Übersetzung und Euro 5-Norm'
            ],
            ru: [
              'Уверенные 320 Н·м тяги даже с полным багажником',
              'Низкий реальный расход 5,1–5,9 л/100 км',
              'Огромный багажник Turnier: 490 / 1 516 л',
              'Выносливый мотор TDCi с сухим ремнём ГРМ',
              'Комфортная 6-ст. коробка и стандарт Euro 5'
            ]
          },
        notableNegatives: {
            en: [
              'Short city trips clog DPF and EGR valve rapidly',
              'Optional wet PowerShift requires 60k km oil proof',
              'Dual-mass flywheel wear item above 150,000 km',
              'Timing belt kit due every 180–200k km / 10 yrs',
              'Slightly firmer diesel clatter under cold acceleration'
            ],
            de: [
              'Kurzstrecken setzen DPF und AGR-Ventil rasch zu',
              'Optionales PowerShift braucht 60.000-km-Ölbelege',
              'Zweimassenschwungrad als Verschleißteil ab 150 Tkm',
              'Zahnriemensatz alle 180–200 Tkm / 10 Jahre fällig',
              'Hörbares Dieselnageln beim kalten Beschleunigen'
            ],
            ru: [
              'Короткие поездки быстро забивают DPF и клапан EGR',
              'Опциональный PowerShift требует ТО раз в 60 тыс. км',
              'Двухмассовый маховик требует замены к 150+ тыс. км',
              'Ремень ГРМ менять раз в 180–200 тыс. км / 10 лет',
              'Заметный дизельный рокот при холодном разгоне'
            ]
          },
        specOverrides: {
          engineName: { en: '2.0L TDCi (UFDB)', de: '2.0L TDCi (UFDB)', ru: '2.0L TDCi (UFDB)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '9.1 s',
          topSpeed: '205 km/h',
          peakTorque: '320 Nm @ 1,750 rpm',
          passingPunch: { en: 'Effortless Autobahn Pull', de: 'Souveräner Autobahn-Zug', ru: 'Уверенный обгон на трассе' },
          realWorldFuel: '5.1–5.9 L/100km',
          tankRange: '60 L · ~1,090 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['Tough 2.0 TDCi', '200k Belt'], de: ['Robuster TDCi', '200k Riemen'], ru: ['Крепкий TDCi', 'Ремень 200к'] },
            specBreakdown: {
              engineCode: 'UFDB (2.0 TDCi 140)',
              displacement: '1,997 cc',
              cylinders: '4 / 16V',
              output: '103 kW / 140 PS',
              fuelTiming: { en: 'Diesel · Timing Belt', de: 'Diesel · Zahnriemen', ru: 'Дизель · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Robust 2.0L TDCi — Best High-Mileage Autobahn Engine in DYB',
                strengths: ['Heavy-duty iron block regularly exceeds 300,000 km.', 'Effortless 320–370 Nm torque with 1,800 kg towing reserve.'],
                watchouts: ['PowerShift wet DCT fails expensively if 60k fluid service is skipped.', 'Dual-mass flywheel and DPF wear past 160,000–200,000 km.'],
                beforeYouBuy: ['Check PowerShift 60,000 km / 3 yr fluid & filter invoices on DCT models.', 'Verify timing belt kit replacement (200,000 km / 10 yrs).', 'Test full-throttle pull in 4th gear for turbo/clutch slip.'],
                highMileage: [
                  { tier: 'yellow', km: '60,000 km', action: 'Fuel filter replacement & EGR intake check', cost: '€150–€240', ifIgnored: 'Injector wear or hesitation', damageCost: '€850–€1,500' },
                  { tier: 'yellow', km: '100,000 km', action: 'Glow plugs & DPF pressure sensor hoses check', cost: '€220–€380', ifIgnored: 'Hard cold start & failed regen', damageCost: '€800–€1,400' },
                  { tier: 'orange', km: '200,000 km', action: 'Timing belt kit + water pump (or at 10 yrs)', cost: '€620–€920', ifIgnored: 'Snapped belt ruins cylinder head', damageCost: '€3,200–€5,200' },
                  { tier: 'orange', km: '170,000 km', action: 'Clutch + dual-mass flywheel replacement', cost: '€1,200–€1,750', ifIgnored: 'Vibration & slipping under torque', damageCost: '€1,950–€2,700' },
                  { tier: 'red', km: '200,000 km', action: 'DPF cleaning / replacement & EGR valve overhaul', cost: '€650–€1,300', ifIgnored: 'Backpressure kills turbocharger', damageCost: '€2,100–€3,400' },
                  { tier: 'red', km: '240,000 km', action: 'Injector copper seals / calibration & turbo check', cost: '€880–€1,650', ifIgnored: 'Black smoke & poor cold start', damageCost: '€2,400–€3,900' }
                ]
              },
              de: {
                headline: 'Robuster 2.0L TDCi — bester Langstrecken-Motor im Focus Turnier',
                strengths: ['Standfester Block erreicht bei Pflege locker über 300.000 km.', 'Souveräne 320–370 Nm Durchzugskraft und hohe Anhängelast.'],
                watchouts: ['PowerShift-DKG wird teuer ohne 60.000-km-Ölwechsel.', 'ZMS und DPF als klassische Kostenpunkte ab 160–200 Tkm.'],
                beforeYouBuy: ['Bei Automatik 60.000-km-PowerShift-Belege strikt kontrollieren.', 'Zahnriemensatz prüfen (200.000 km / 10 Jahre).', 'Im 4. Gang sauber durchbeschleunigen (Kupplung/ZMS?).'],
                highMileage: [
                  { tier: 'yellow', km: '60.000 km', action: 'Kraftstofffilter wechseln & AGR-Ansaugung prüfen', cost: '€150–€240', ifIgnored: 'Düsenverschleiß oder Ruckeln', damageCost: '€850–€1.500' },
                  { tier: 'yellow', km: '100.000 km', action: 'Glühkerzen & DPF-Sensorleitungen kontrollieren', cost: '€220–€380', ifIgnored: 'Schwerer Kaltstart & Notlauf', damageCost: '€800–€1.400' },
                  { tier: 'orange', km: '200.000 km', action: 'Zahnriemensatz + Wasserpumpe (spätestens 10 Jahre)', cost: '€620–€920', ifIgnored: 'Riemenriss zerstört den Kopf', damageCost: '€3.200–€5.200' },
                  { tier: 'orange', km: '170.000 km', action: 'Kupplung + Zweimassenschwungrad erneuern', cost: '€1.200–€1.750', ifIgnored: 'Vibrationen und Rutschen', damageCost: '€1.950–€2.700' },
                  { tier: 'red', km: '200.000 km', action: 'DPF-Reinigung/-Tausch & AGR-Ventil prüfen', cost: '€650–€1.300', ifIgnored: 'Abgasgegendruck schädigt Turbo', damageCost: '€2.100–€3.400' },
                  { tier: 'red', km: '240.000 km', action: 'Injektor-Kupferdichtringe & Turbo-Prüfung', cost: '€880–€1.650', ifIgnored: 'Schwarzrauch und schlechter Start', damageCost: '€2.400–€3.900' }
                ]
              },
              ru: {
                headline: 'Выносливый 2.0L TDCi — лучший дизель Focus Turnier для трассы',
                strengths: ['Чугунный блок спокойно выхаживает свыше 300 тыс. км.', 'Уверенные 320–370 Н·м тяги и высокий лимит прицепа.'],
                watchouts: ['PowerShift дорог в ремонте без замены масла раз в 60 тыс. км.', 'Маховик и DPF требуют внимания после 160–200 тыс. км.'],
                beforeYouBuy: ['На автомате строго проверьте чеки замены масла PowerShift.', 'Уточните замену ремня ГРМ (200 тыс. км / 10 лет).', 'Проверьте разгон на 4-й передаче на пробуксовку сцепления.'],
                highMileage: [
                  { tier: 'yellow', km: '60 000 км', action: 'Замена топливного фильтра и осмотр EGR', cost: '€150–€240', ifIgnored: 'Износ форсунок и рывки', damageCost: '€850–€1 500' },
                  { tier: 'yellow', km: '100 000 км', action: 'Свечи накала и трубки датчика давления DPF', cost: '€220–€380', ifIgnored: 'Трудный запуск и сбой прожига', damageCost: '€800–€1 400' },
                  { tier: 'orange', km: '200 000 км', action: 'Комплект ремня ГРМ + помпа (или 10 лет)', cost: '€620–€920', ifIgnored: 'Обрыв ремня и ремонт ГБЦ', damageCost: '€3 200–€5 200' },
                  { tier: 'orange', km: '170 000 км', action: 'Сцепление и двухмассовый маховик', cost: '€1 200–€1 750', ifIgnored: 'Вибрации и пробуксовка', damageCost: '€1 950–€2 700' },
                  { tier: 'red', km: '200 000 км', action: 'Чистка/замена DPF и ревизия клапана EGR', cost: '€650–€1 300', ifIgnored: 'Противодавление убивает турбину', damageCost: '€2 100–€3 400' },
                  { tier: 'red', km: '240 000 км', action: 'Шайбы и проверка форсунок, ревизия турбины', cost: '€880–€1 650', ifIgnored: 'Дымность и трудный пуск', damageCost: '€2 400–€3 900' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust MMT6', 'Wet DCT Opt.'], de: ['Robuste MMT6', 'Nass-DCT opt.'], ru: ['Крепкая MMT6', 'Мокрый DCT опц.'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.3, badges: { en: ['Planted Highway', '~69 dB Cabin'], de: ['Spurtreu', '~69 dB Pegel'], ru: ['Стабильный', '~69 дБ шум'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 7.5, badges: { en: ['510 kg Payload', '1,500 kg Tow'], de: ['510 kg Zuladung', '1.500 kg Anhängelast'], ru: ['510 кг нагр.', '1 500 кг прицеп'] } },
          accelerationOvertaking: { score: 6.8, badges: { en: ['9.1s 0–100', '205 km/h Top'], de: ['9,1s 0–100', '205 km/h Spitze'], ru: ['9,1с до 100', '205 км/ч'] } },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm @ 1,750', 'Strong Pull'], de: ['320 Nm @ 1.750', 'Satter Druck'], ru: ['320 Н·м @ 1 750', 'Мощная тяга'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~35.8 m Stop', '4× Discs'], de: ['~35,8 m Bremsweg', '4× Scheibe'], ru: ['~35,8 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km', '60 L · ~1,090 km'], de: ['5,1–5,9 L/100km', '60 L · ~1.090 km'], ru: ['5,1–5,9 л/100 км', '60 л · ~1 090 км'] } },
          taxInsuranceNorm: { score: 5.8, badges: { en: ['Euro 5 · 2.0L', 'Higher Tax'], de: ['Euro 5 · 2.0L', 'Höhere Steuer'], ru: ['Euro 5 · 2.0L', 'Выше налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['200k Belt', 'DPF / DMF'], de: ['200k Riemen', 'DPF / ZMS'], ru: ['Ремень 200к', 'DPF / ДММ'] },
            repairGuide: {
              routine: [
                { when: { en: '200,000 km / 10 yrs', de: '200.000 km / 10 Jahre', ru: '200 000 км / 10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€620–€920' },
                { when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' }, action: { en: 'Diesel fuel filter & coolant inspection', de: 'Kraftstofffilter & Kühlmittel prüfen', ru: 'Топливный фильтр и проверка антифриза' }, cost: '€140–€220' }
              ],
              critical: [
                { when: { en: '120,000–200,000 km', de: '120.000–200.000 km', ru: '120–200 тыс. км' }, action: { en: 'DPF differential sensor, soot load & EGR valve', de: 'DPF-Differenzdrucksensor, Beladung & AGR-Ventil', ru: 'Датчик давления DPF, зола и клапан EGR' }, cost: '€450–€1,200', risk: { en: 'Limp mode & turbocharger backpressure', de: 'Notlauf und hoher Abgasgegendruck', ru: 'Аварийный режим и нагрузка на турбину' }, damage: '€2,000–€3,400' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'Dual-mass flywheel wear & injector copper seals', de: 'Zweimassenschwungrad & Injektor-Dichtringe', ru: 'Двухмассовый маховик и шайбы форсунок' }, cost: '€1,200–€1,800', risk: { en: 'Heavy vibration or black carbon around injectors', de: 'Vibrationen oder Verkokung am Kopf', ru: 'Вибрации КПП или закоксовка форсунок' }, damage: '€2,200–€3,600' }
              ]
            }
          },
          depreciationResale: { score: 6.5, badges: { en: ['Euro 5 Limit', 'Tough Workhorse'], de: ['Euro-5-Abschlag', 'Dauerläufer'], ru: ['Euro 5 дисконт', 'Ресурсный'] } }
        }
      },
      {
        id: '2.0-tdci-163',
        defaultGearboxId: '6-mt-mmt6',
        gearboxes: [
          { id: '6-mt-mmt6', isDefault: true },
          {
            id: 'powershift-6wet',
            estUsedPrice: '€8,900',
            specOverrides: { sprint0100: '8.5 s', topSpeed: '216 km/h', realWorldFuel: '5.6–6.4 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 6.3, badges: { en: ['8.5s 0–100'], de: ['8,5s 0–100'], ru: ['8,5с до 100'] } }, efficiencyFuel: { score: 7.6, badges: { en: ['5.6–6.4 L/100km'], de: ['5,6–6,4 L/100km'], ru: ['5,6–6,4 л/100 км'] } } }
          }
        ],
        buyerFitGroup: 'tdci-20',
        dossierGroup: 'dyb-chassis',
        fuelType: 'diesel',
        hp: 163,
        drivetrain: 'FWD',
        engineBadge: '2.0L TDCi • 163 HP',
        engineSubLabel: { en: '2.0L Turbo Diesel (03/2011–10/2014) • 6-MT / DCT • 340 Nm', de: '2.0L Turbodiesel (03/2011–10/2014) • 6-Gang / DCT • 340 Nm', ru: '2.0L Турбодизель (03/2011–10/2014) • 6-МКПП / DCT • 340 Н·м' },
        originalMsrp: { en: '€27,100 New', de: '27.100 € Neu', ru: '€27 100 новый' },
        estUsedPrice: '€8,400',
        perkLabel: { en: 'Fast Pre-FL Diesel • 340 Nm', de: 'Starker Vor-Facelift-Diesel • 340 Nm', ru: 'Быстрый дизель 163 л.с. • 340 Н·м' },
        remarkablePositives: {
            en: [
              'Strong 340 Nm diesel torque handles loaded hills easily',
              'Very frugal 5.2–6.0 L/100km everyday consumption',
              'Huge 490 L / 1,516 L estate boot for holiday mileage',
              'Durable iron/aluminium block with dry timing belt',
              'Relaxed 6-speed cruising and Euro 5 rating'
            ],
            de: [
              'Kräftige 340 Nm Drehmoment für volle Beladung',
              'Sehr sparsame 5,2–6,0 L/100km im echten Alltagsbetrieb',
              'Großer 490-L-Kofferraum (1.516 L geklappt) für Reisen',
              'Robuster TDCi-Motor mit trockenem Zahnriemen',
              'Entspannte 6-Gang-Übersetzung und Euro 5-Norm'
            ],
            ru: [
              'Уверенные 340 Н·м тяги даже с полным багажником',
              'Низкий реальный расход 5,2–6,0 л/100 км',
              'Огромный багажник Turnier: 490 / 1 516 л',
              'Выносливый мотор TDCi с сухим ремнём ГРМ',
              'Комфортная 6-ст. коробка и стандарт Euro 5'
            ]
          },
        notableNegatives: {
            en: [
              'Short city trips clog DPF and EGR valve rapidly',
              'Optional wet PowerShift requires 60k km oil proof',
              'Dual-mass flywheel wear item above 150,000 km',
              'Timing belt kit due every 180–200k km / 10 yrs',
              'Slightly firmer diesel clatter under cold acceleration'
            ],
            de: [
              'Kurzstrecken setzen DPF und AGR-Ventil rasch zu',
              'Optionales PowerShift braucht 60.000-km-Ölbelege',
              'Zweimassenschwungrad als Verschleißteil ab 150 Tkm',
              'Zahnriemensatz alle 180–200 Tkm / 10 Jahre fällig',
              'Hörbares Dieselnageln beim kalten Beschleunigen'
            ],
            ru: [
              'Короткие поездки быстро забивают DPF и клапан EGR',
              'Опциональный PowerShift требует ТО раз в 60 тыс. км',
              'Двухмассовый маховик требует замены к 150+ тыс. км',
              'Ремень ГРМ менять раз в 180–200 тыс. км / 10 лет',
              'Заметный дизельный рокот при холодном разгоне'
            ]
          },
        specOverrides: {
          engineName: { en: '2.0L TDCi (TXDB)', de: '2.0L TDCi (TXDB)', ru: '2.0L TDCi (TXDB)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '8.7 s',
          topSpeed: '216 km/h',
          peakTorque: '340 Nm @ 2,000 rpm',
          passingPunch: { en: 'Strong High-Gear Passing', de: 'Kräftiger Durchzug im 6. Gang', ru: 'Мощный обгон на высших передачах' },
          realWorldFuel: '5.2–6.0 L/100km',
          tankRange: '60 L · ~1,070 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['Tough 2.0 TDCi', '200k Belt'], de: ['Robuster TDCi', '200k Riemen'], ru: ['Крепкий TDCi', 'Ремень 200к'] },
            specBreakdown: {
              engineCode: 'TXDB (2.0 TDCi 163)',
              displacement: '1,997 cc',
              cylinders: '4 / 16V',
              output: '120 kW / 163 PS',
              fuelTiming: { en: 'Diesel · Timing Belt', de: 'Diesel · Zahnriemen', ru: 'Дизель · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Robust 2.0L TDCi — Best High-Mileage Autobahn Engine in DYB',
                strengths: ['Heavy-duty iron block regularly exceeds 300,000 km.', 'Effortless 320–370 Nm torque with 1,800 kg towing reserve.'],
                watchouts: ['PowerShift wet DCT fails expensively if 60k fluid service is skipped.', 'Dual-mass flywheel and DPF wear past 160,000–200,000 km.'],
                beforeYouBuy: ['Check PowerShift 60,000 km / 3 yr fluid & filter invoices on DCT models.', 'Verify timing belt kit replacement (200,000 km / 10 yrs).', 'Test full-throttle pull in 4th gear for turbo/clutch slip.'],
                highMileage: [
                  { tier: 'yellow', km: '60,000 km', action: 'Fuel filter replacement & EGR intake check', cost: '€150–€240', ifIgnored: 'Injector wear or hesitation', damageCost: '€850–€1,500' },
                  { tier: 'yellow', km: '100,000 km', action: 'Glow plugs & DPF pressure sensor hoses check', cost: '€220–€380', ifIgnored: 'Hard cold start & failed regen', damageCost: '€800–€1,400' },
                  { tier: 'orange', km: '200,000 km', action: 'Timing belt kit + water pump (or at 10 yrs)', cost: '€620–€920', ifIgnored: 'Snapped belt ruins cylinder head', damageCost: '€3,200–€5,200' },
                  { tier: 'orange', km: '170,000 km', action: 'Clutch + dual-mass flywheel replacement', cost: '€1,200–€1,750', ifIgnored: 'Vibration & slipping under torque', damageCost: '€1,950–€2,700' },
                  { tier: 'red', km: '200,000 km', action: 'DPF cleaning / replacement & EGR valve overhaul', cost: '€650–€1,300', ifIgnored: 'Backpressure kills turbocharger', damageCost: '€2,100–€3,400' },
                  { tier: 'red', km: '240,000 km', action: 'Injector copper seals / calibration & turbo check', cost: '€880–€1,650', ifIgnored: 'Black smoke & poor cold start', damageCost: '€2,400–€3,900' }
                ]
              },
              de: {
                headline: 'Robuster 2.0L TDCi — bester Langstrecken-Motor im Focus Turnier',
                strengths: ['Standfester Block erreicht bei Pflege locker über 300.000 km.', 'Souveräne 320–370 Nm Durchzugskraft und hohe Anhängelast.'],
                watchouts: ['PowerShift-DKG wird teuer ohne 60.000-km-Ölwechsel.', 'ZMS und DPF als klassische Kostenpunkte ab 160–200 Tkm.'],
                beforeYouBuy: ['Bei Automatik 60.000-km-PowerShift-Belege strikt kontrollieren.', 'Zahnriemensatz prüfen (200.000 km / 10 Jahre).', 'Im 4. Gang sauber durchbeschleunigen (Kupplung/ZMS?).'],
                highMileage: [
                  { tier: 'yellow', km: '60.000 km', action: 'Kraftstofffilter wechseln & AGR-Ansaugung prüfen', cost: '€150–€240', ifIgnored: 'Düsenverschleiß oder Ruckeln', damageCost: '€850–€1.500' },
                  { tier: 'yellow', km: '100.000 km', action: 'Glühkerzen & DPF-Sensorleitungen kontrollieren', cost: '€220–€380', ifIgnored: 'Schwerer Kaltstart & Notlauf', damageCost: '€800–€1.400' },
                  { tier: 'orange', km: '200.000 km', action: 'Zahnriemensatz + Wasserpumpe (spätestens 10 Jahre)', cost: '€620–€920', ifIgnored: 'Riemenriss zerstört den Kopf', damageCost: '€3.200–€5.200' },
                  { tier: 'orange', km: '170.000 km', action: 'Kupplung + Zweimassenschwungrad erneuern', cost: '€1.200–€1.750', ifIgnored: 'Vibrationen und Rutschen', damageCost: '€1.950–€2.700' },
                  { tier: 'red', km: '200.000 km', action: 'DPF-Reinigung/-Tausch & AGR-Ventil prüfen', cost: '€650–€1.300', ifIgnored: 'Abgasgegendruck schädigt Turbo', damageCost: '€2.100–€3.400' },
                  { tier: 'red', km: '240.000 km', action: 'Injektor-Kupferdichtringe & Turbo-Prüfung', cost: '€880–€1.650', ifIgnored: 'Schwarzrauch und schlechter Start', damageCost: '€2.400–€3.900' }
                ]
              },
              ru: {
                headline: 'Выносливый 2.0L TDCi — лучший дизель Focus Turnier для трассы',
                strengths: ['Чугунный блок спокойно выхаживает свыше 300 тыс. км.', 'Уверенные 320–370 Н·м тяги и высокий лимит прицепа.'],
                watchouts: ['PowerShift дорог в ремонте без замены масла раз в 60 тыс. км.', 'Маховик и DPF требуют внимания после 160–200 тыс. км.'],
                beforeYouBuy: ['На автомате строго проверьте чеки замены масла PowerShift.', 'Уточните замену ремня ГРМ (200 тыс. км / 10 лет).', 'Проверьте разгон на 4-й передаче на пробуксовку сцепления.'],
                highMileage: [
                  { tier: 'yellow', km: '60 000 км', action: 'Замена топливного фильтра и осмотр EGR', cost: '€150–€240', ifIgnored: 'Износ форсунок и рывки', damageCost: '€850–€1 500' },
                  { tier: 'yellow', km: '100 000 км', action: 'Свечи накала и трубки датчика давления DPF', cost: '€220–€380', ifIgnored: 'Трудный запуск и сбой прожига', damageCost: '€800–€1 400' },
                  { tier: 'orange', km: '200 000 км', action: 'Комплект ремня ГРМ + помпа (или 10 лет)', cost: '€620–€920', ifIgnored: 'Обрыв ремня и ремонт ГБЦ', damageCost: '€3 200–€5 200' },
                  { tier: 'orange', km: '170 000 км', action: 'Сцепление и двухмассовый маховик', cost: '€1 200–€1 750', ifIgnored: 'Вибрации и пробуксовка', damageCost: '€1 950–€2 700' },
                  { tier: 'red', km: '200 000 км', action: 'Чистка/замена DPF и ревизия клапана EGR', cost: '€650–€1 300', ifIgnored: 'Противодавление убивает турбину', damageCost: '€2 100–€3 400' },
                  { tier: 'red', km: '240 000 км', action: 'Шайбы и проверка форсунок, ревизия турбины', cost: '€880–€1 650', ifIgnored: 'Дымность и трудный пуск', damageCost: '€2 400–€3 900' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust MMT6', 'Wet DCT Opt.'], de: ['Robuste MMT6', 'Nass-DCT opt.'], ru: ['Крепкая MMT6', 'Мокрый DCT опц.'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.3, badges: { en: ['Planted Highway', '~69 dB Cabin'], de: ['Spurtreu', '~69 dB Pegel'], ru: ['Стабильный', '~69 дБ шум'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 7.5, badges: { en: ['510 kg Payload', '1,500 kg Tow'], de: ['510 kg Zuladung', '1.500 kg Anhängelast'], ru: ['510 кг нагр.', '1 500 кг прицеп'] } },
          accelerationOvertaking: { score: 7.1, badges: { en: ['8.7s 0–100', '216 km/h Top'], de: ['8,7s 0–100', '216 km/h Spitze'], ru: ['8,7с до 100', '216 км/ч'] } },
          midRangeTorquePassing: { score: 8.2, badges: { en: ['340 Nm @ 2,000', 'Effortless Pull'], de: ['340 Nm @ 2.000', 'Starker Durchzug'], ru: ['340 Н·м @ 2 000', 'Лёгкий обгон'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~35.6 m Stop', '4× Discs'], de: ['~35,6 m Bremsweg', '4× Scheibe'], ru: ['~35,6 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 8.0, badges: { en: ['5.2–6.0 L/100km', '60 L · ~1,070 km'], de: ['5,2–6,0 L/100km', '60 L · ~1.070 km'], ru: ['5,2–6,0 л/100 км', '60 л · ~1 070 км'] } },
          taxInsuranceNorm: { score: 5.6, badges: { en: ['Euro 5 · 2.0L', 'Higher Tax'], de: ['Euro 5 · 2.0L', 'Höhere Steuer'], ru: ['Euro 5 · 2.0L', 'Выше налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['200k Belt', 'DPF / DMF'], de: ['200k Riemen', 'DPF / ZMS'], ru: ['Ремень 200к', 'DPF / ДММ'] },
            repairGuide: {
              routine: [
                { when: { en: '200,000 km / 10 yrs', de: '200.000 km / 10 Jahre', ru: '200 000 км / 10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€620–€920' },
                { when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' }, action: { en: 'Diesel fuel filter & coolant inspection', de: 'Kraftstofffilter & Kühlmittel prüfen', ru: 'Топливный фильтр и проверка антифриза' }, cost: '€140–€220' }
              ],
              critical: [
                { when: { en: '120,000–200,000 km', de: '120.000–200.000 km', ru: '120–200 тыс. км' }, action: { en: 'DPF differential sensor, soot load & EGR valve', de: 'DPF-Differenzdrucksensor, Beladung & AGR-Ventil', ru: 'Датчик давления DPF, зола и клапан EGR' }, cost: '€450–€1,200', risk: { en: 'Limp mode & turbocharger backpressure', de: 'Notlauf und hoher Abgasgegendruck', ru: 'Аварийный режим и нагрузка на турбину' }, damage: '€2,000–€3,400' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'Dual-mass flywheel wear & injector copper seals', de: 'Zweimassenschwungrad & Injektor-Dichtringe', ru: 'Двухмассовый маховик и шайбы форсунок' }, cost: '€1,200–€1,800', risk: { en: 'Heavy vibration or black carbon around injectors', de: 'Vibrationen oder Verkokung am Kopf', ru: 'Вибрации КПП или закоксовка форсунок' }, damage: '€2,200–€3,600' }
              ]
            }
          },
          depreciationResale: { score: 6.6, badges: { en: ['Strong Punch', 'Tough Workhorse'], de: ['Kräftiger Kombi', 'Dauerläufer'], ru: ['Быстрый', 'Ресурсный'] } }
        }
      },
      {
        id: '2.0-tdci-150',
        defaultGearboxId: '6-mt-mmt6',
        gearboxes: [
          { id: '6-mt-mmt6', isDefault: true },
          {
            id: 'powershift-6wet',
            estUsedPrice: '€11,200',
            specOverrides: { sprint0100: '9.0 s', topSpeed: '208 km/h', realWorldFuel: '5.4–6.2 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 6.0, badges: { en: ['9.0s 0–100'], de: ['9,0s 0–100'], ru: ['9,0с до 100'] } }, efficiencyFuel: { score: 7.8, badges: { en: ['5.4–6.2 L/100km'], de: ['5,4–6,2 L/100km'], ru: ['5,4–6,2 л/100 км'] } } }
          }
        ],
        buyerFitGroup: 'tdci-20',
        dossierGroup: 'dyb-chassis',
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '2.0L TDCi • 150 HP',
        engineSubLabel: { en: '2.0L Turbo Diesel (11/2014–02/2018) • 6-MT / DCT • 370 Nm', de: '2.0L Turbodiesel (11/2014–02/2018) • 6-Gang / DCT • 370 Nm', ru: '2.0L Турбодизель (11/2014–02/2018) • 6-МКПП / DCT • 370 Н·м' },
        originalMsrp: { en: '€27,400 New', de: '27.400 € Neu', ru: '€27 400 новый' },
        estUsedPrice: '€10,600',
        perkLabel: { en: 'Top Autobahn Estate • 370 Nm • Euro 6', de: 'Bester Reise-Diesel • 370 Nm • Euro 6', ru: 'Лучший дизель для трассы • 370 Н·м' },
        remarkablePositives: {
            en: [
              'Strong 370 Nm diesel torque handles loaded hills easily',
              'Very frugal 5.0–5.8 L/100km everyday consumption',
              'Huge 490 L / 1,516 L estate boot for holiday mileage',
              'Durable iron/aluminium block with dry timing belt',
              'Relaxed 6-speed cruising and Euro 6 rating'
            ],
            de: [
              'Kräftige 370 Nm Drehmoment für volle Beladung',
              'Sehr sparsame 5,0–5,8 L/100km im echten Alltagsbetrieb',
              'Großer 490-L-Kofferraum (1.516 L geklappt) für Reisen',
              'Robuster TDCi-Motor mit trockenem Zahnriemen',
              'Entspannte 6-Gang-Übersetzung und Euro 6-Norm'
            ],
            ru: [
              'Уверенные 370 Н·м тяги даже с полным багажником',
              'Низкий реальный расход 5,0–5,8 л/100 км',
              'Огромный багажник Turnier: 490 / 1 516 л',
              'Выносливый мотор TDCi с сухим ремнём ГРМ',
              'Комфортная 6-ст. коробка и стандарт Euro 6'
            ]
          },
        notableNegatives: {
            en: [
              'Short city trips clog DPF and EGR valve rapidly',
              'Optional wet PowerShift requires 60k km oil proof',
              'Dual-mass flywheel wear item above 150,000 km',
              'Timing belt kit due every 180–200k km / 10 yrs',
              'Slightly firmer diesel clatter under cold acceleration'
            ],
            de: [
              'Kurzstrecken setzen DPF und AGR-Ventil rasch zu',
              'Optionales PowerShift braucht 60.000-km-Ölbelege',
              'Zweimassenschwungrad als Verschleißteil ab 150 Tkm',
              'Zahnriemensatz alle 180–200 Tkm / 10 Jahre fällig',
              'Hörbares Dieselnageln beim kalten Beschleunigen'
            ],
            ru: [
              'Короткие поездки быстро забивают DPF и клапан EGR',
              'Опциональный PowerShift требует ТО раз в 60 тыс. км',
              'Двухмассовый маховик требует замены к 150+ тыс. км',
              'Ремень ГРМ менять раз в 180–200 тыс. км / 10 лет',
              'Заметный дизельный рокот при холодном разгоне'
            ]
          },
        specOverrides: {
          engineName: { en: '2.0L TDCi (T7DA)', de: '2.0L TDCi (T7DA)', ru: '2.0L TDCi (T7DA)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,800 kg',
          sprint0100: '8.9 s',
          topSpeed: '208 km/h',
          peakTorque: '370 Nm @ 2,000 rpm',
          passingPunch: { en: 'Huge 370 Nm Towing & Highway Pull', de: 'Souveräne 370 Nm Zugkraft', ru: 'Мощные 370 Н·м для трассы и прицепа' },
          realWorldFuel: '5.0–5.8 L/100km',
          tankRange: '60 L · ~1,110 km',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: { en: ['Euro 6 2.0 TDCi', '200k Belt'], de: ['Euro 6 TDCi', '200k Riemen'], ru: ['Euro 6 TDCi', 'Ремень 200к'] },
            specBreakdown: {
              engineCode: 'T7DA / T7DB (2.0 TDCi 150)',
              displacement: '1,997 cc',
              cylinders: '4 / 16V',
              output: '110 kW / 150 PS',
              fuelTiming: { en: 'Diesel · Timing Belt', de: 'Diesel · Zahnriemen', ru: 'Дизель · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Robust 2.0L TDCi — Best High-Mileage Autobahn Engine in DYB',
                strengths: ['Heavy-duty iron block regularly exceeds 300,000 km.', 'Effortless 320–370 Nm torque with 1,800 kg towing reserve.'],
                watchouts: ['PowerShift wet DCT fails expensively if 60k fluid service is skipped.', 'Dual-mass flywheel and DPF wear past 160,000–200,000 km.'],
                beforeYouBuy: ['Check PowerShift 60,000 km / 3 yr fluid & filter invoices on DCT models.', 'Verify timing belt kit replacement (200,000 km / 10 yrs).', 'Test full-throttle pull in 4th gear for turbo/clutch slip.'],
                highMileage: [
                  { tier: 'yellow', km: '60,000 km', action: 'Fuel filter replacement & EGR intake check', cost: '€150–€240', ifIgnored: 'Injector wear or hesitation', damageCost: '€850–€1,500' },
                  { tier: 'yellow', km: '100,000 km', action: 'Glow plugs & DPF pressure sensor hoses check', cost: '€220–€380', ifIgnored: 'Hard cold start & failed regen', damageCost: '€800–€1,400' },
                  { tier: 'orange', km: '200,000 km', action: 'Timing belt kit + water pump (or at 10 yrs)', cost: '€620–€920', ifIgnored: 'Snapped belt ruins cylinder head', damageCost: '€3,200–€5,200' },
                  { tier: 'orange', km: '170,000 km', action: 'Clutch + dual-mass flywheel replacement', cost: '€1,200–€1,750', ifIgnored: 'Vibration & slipping under torque', damageCost: '€1,950–€2,700' },
                  { tier: 'red', km: '200,000 km', action: 'DPF cleaning / replacement & EGR valve overhaul', cost: '€650–€1,300', ifIgnored: 'Backpressure kills turbocharger', damageCost: '€2,100–€3,400' },
                  { tier: 'red', km: '240,000 km', action: 'Injector copper seals / calibration & turbo check', cost: '€880–€1,650', ifIgnored: 'Black smoke & poor cold start', damageCost: '€2,400–€3,900' }
                ]
              },
              de: {
                headline: 'Robuster 2.0L TDCi — bester Langstrecken-Motor im Focus Turnier',
                strengths: ['Standfester Block erreicht bei Pflege locker über 300.000 km.', 'Souveräne 320–370 Nm Durchzugskraft und hohe Anhängelast.'],
                watchouts: ['PowerShift-DKG wird teuer ohne 60.000-km-Ölwechsel.', 'ZMS und DPF als klassische Kostenpunkte ab 160–200 Tkm.'],
                beforeYouBuy: ['Bei Automatik 60.000-km-PowerShift-Belege strikt kontrollieren.', 'Zahnriemensatz prüfen (200.000 km / 10 Jahre).', 'Im 4. Gang sauber durchbeschleunigen (Kupplung/ZMS?).'],
                highMileage: [
                  { tier: 'yellow', km: '60.000 km', action: 'Kraftstofffilter wechseln & AGR-Ansaugung prüfen', cost: '€150–€240', ifIgnored: 'Düsenverschleiß oder Ruckeln', damageCost: '€850–€1.500' },
                  { tier: 'yellow', km: '100.000 km', action: 'Glühkerzen & DPF-Sensorleitungen kontrollieren', cost: '€220–€380', ifIgnored: 'Schwerer Kaltstart & Notlauf', damageCost: '€800–€1.400' },
                  { tier: 'orange', km: '200.000 km', action: 'Zahnriemensatz + Wasserpumpe (spätestens 10 Jahre)', cost: '€620–€920', ifIgnored: 'Riemenriss zerstört den Kopf', damageCost: '€3.200–€5.200' },
                  { tier: 'orange', km: '170.000 km', action: 'Kupplung + Zweimassenschwungrad erneuern', cost: '€1.200–€1.750', ifIgnored: 'Vibrationen und Rutschen', damageCost: '€1.950–€2.700' },
                  { tier: 'red', km: '200.000 km', action: 'DPF-Reinigung/-Tausch & AGR-Ventil prüfen', cost: '€650–€1.300', ifIgnored: 'Abgasgegendruck schädigt Turbo', damageCost: '€2.100–€3.400' },
                  { tier: 'red', km: '240.000 km', action: 'Injektor-Kupferdichtringe & Turbo-Prüfung', cost: '€880–€1.650', ifIgnored: 'Schwarzrauch und schlechter Start', damageCost: '€2.400–€3.900' }
                ]
              },
              ru: {
                headline: 'Выносливый 2.0L TDCi — лучший дизель Focus Turnier для трассы',
                strengths: ['Чугунный блок спокойно выхаживает свыше 300 тыс. км.', 'Уверенные 320–370 Н·м тяги и высокий лимит прицепа.'],
                watchouts: ['PowerShift дорог в ремонте без замены масла раз в 60 тыс. км.', 'Маховик и DPF требуют внимания после 160–200 тыс. км.'],
                beforeYouBuy: ['На автомате строго проверьте чеки замены масла PowerShift.', 'Уточните замену ремня ГРМ (200 тыс. км / 10 лет).', 'Проверьте разгон на 4-й передаче на пробуксовку сцепления.'],
                highMileage: [
                  { tier: 'yellow', km: '60 000 км', action: 'Замена топливного фильтра и осмотр EGR', cost: '€150–€240', ifIgnored: 'Износ форсунок и рывки', damageCost: '€850–€1 500' },
                  { tier: 'yellow', km: '100 000 км', action: 'Свечи накала и трубки датчика давления DPF', cost: '€220–€380', ifIgnored: 'Трудный запуск и сбой прожига', damageCost: '€800–€1 400' },
                  { tier: 'orange', km: '200 000 км', action: 'Комплект ремня ГРМ + помпа (или 10 лет)', cost: '€620–€920', ifIgnored: 'Обрыв ремня и ремонт ГБЦ', damageCost: '€3 200–€5 200' },
                  { tier: 'orange', km: '170 000 км', action: 'Сцепление и двухмассовый маховик', cost: '€1 200–€1 750', ifIgnored: 'Вибрации и пробуксовка', damageCost: '€1 950–€2 700' },
                  { tier: 'red', km: '200 000 км', action: 'Чистка/замена DPF и ревизия клапана EGR', cost: '€650–€1 300', ifIgnored: 'Противодавление убивает турбину', damageCost: '€2 100–€3 400' },
                  { tier: 'red', km: '240 000 км', action: 'Шайбы и проверка форсунок, ревизия турбины', cost: '€880–€1 650', ifIgnored: 'Дымность и трудный пуск', damageCost: '€2 400–€3 900' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust MMT6', 'Wet DCT Opt.'], de: ['Robuste MMT6', 'Nass-DCT opt.'], ru: ['Крепкая MMT6', 'Мокрый DCT опц.'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Multi-Link Rear'], de: ['Verzinkte Basis', 'Mehrlenker-HA'], ru: ['Оцинкованный кузов', 'Многорычажка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Refined FL Ride', '~68 dB Cabin'], de: ['Feines FL-Fahrwerk', '~68 dB Pegel'], ru: ['Мягче рестайлинг', '~68 дБ шум'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкая панель', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.0 m Circle', 'Rear Camera Opt.'], de: ['11,0 m Wendekreis', 'Kamera opt.'], ru: ['Разворот 11,0 м', 'Камера опц.'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 7.0, badges: { en: ['5-Door Turnier', '2× ISOFIX'], de: ['5-Türer Turnier', '2× ISOFIX'], ru: ['Универсал 5 дв.', '2× ISOFIX'] } },
          interiorBootSpace: { score: 8.0, badges: { en: ['490 L Boot', '1,516 L Folded'], de: ['490 L Kofferraum', '1.516 L geklappt'], ru: ['Багажник 490 л', '1 516 л слож.'] } },
          payloadTowing: { score: 8.1, badges: { en: ['510 kg Payload', '1,800 kg Tow'], de: ['510 kg Zuladung', '1.800 kg Anhängelast'], ru: ['510 кг нагр.', '1 800 кг прицеп'] } },
          accelerationOvertaking: { score: 7.0, badges: { en: ['8.9s 0–100', '208 km/h Top'], de: ['8,9s 0–100', '208 km/h Spitze'], ru: ['8,9с до 100', '208 км/ч'] } },
          midRangeTorquePassing: { score: 8.7, badges: { en: ['370 Nm @ 2,000', 'Strongest Pull'], de: ['370 Nm @ 2.000', 'Bester Durchzug'], ru: ['370 Н·м @ 2 000', 'Максимум тяги'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Control Blade HA', 'Direct EPAS'], de: ['Control-Blade-HA', 'Direkte Lenkung'], ru: ['Control Blade сзади', 'Точный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~35.6 m Stop', '4× Discs'], de: ['~35,6 m Bremsweg', '4× Scheibe'], ru: ['~35,6 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 8.2, badges: { en: ['5.0–5.8 L/100km', '60 L · ~1,110 km'], de: ['5,0–5,8 L/100km', '60 L · ~1.110 km'], ru: ['5,0–5,8 л/100 км', '60 л · ~1 110 км'] } },
          taxInsuranceNorm: { score: 6.1, badges: { en: ['Euro 6 · 2.0L', 'Moderate Tax'], de: ['Euro 6 · 2.0L', 'Höhere Steuer'], ru: ['Euro 6 · 2.0L', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['200k Belt', 'DPF / DMF'], de: ['200k Riemen', 'DPF / ZMS'], ru: ['Ремень 200к', 'DPF / ДММ'] },
            repairGuide: {
              routine: [
                { when: { en: '200,000 km / 10 yrs', de: '200.000 km / 10 Jahre', ru: '200 000 км / 10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€620–€920' },
                { when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' }, action: { en: 'Diesel fuel filter & coolant inspection', de: 'Kraftstofffilter & Kühlmittel prüfen', ru: 'Топливный фильтр и проверка антифриза' }, cost: '€140–€220' }
              ],
              critical: [
                { when: { en: '120,000–200,000 km', de: '120.000–200.000 km', ru: '120–200 тыс. км' }, action: { en: 'DPF differential sensor, soot load & EGR valve', de: 'DPF-Differenzdrucksensor, Beladung & AGR-Ventil', ru: 'Датчик давления DPF, зола и клапан EGR' }, cost: '€450–€1,200', risk: { en: 'Limp mode & turbocharger backpressure', de: 'Notlauf und hoher Abgasgegendruck', ru: 'Аварийный режим и нагрузка на турбину' }, damage: '€2,000–€3,400' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'Dual-mass flywheel wear & injector copper seals', de: 'Zweimassenschwungrad & Injektor-Dichtringe', ru: 'Двухмассовый маховик и шайбы форсунок' }, cost: '€1,200–€1,800', risk: { en: 'Heavy vibration or black carbon around injectors', de: 'Vibrationen oder Verkokung am Kopf', ru: 'Вибрации КПП или закоксовка форсунок' }, damage: '€2,200–€3,600' }
              ]
            }
          },
          depreciationResale: { score: 6.9, badges: { en: ['Top Towing DYB', 'High Demand'], de: ['Bester Zugwagen', 'Sehr gefragt'], ru: ['Лучший тягач', 'Высокий спрос'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Indic-Blau Metallic', code: '6D', hex: '#1d4d8b', glow: 'rgba(29, 77, 139, 0.26)', isDefault: true },
    { name: 'Frozen White', code: '7V', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.18)' },
    { name: 'Panther Black Metallic', code: 'G1', hex: '#181a1f', glow: 'rgba(56, 64, 78, 0.18)' },
    { name: 'Moondust Silver Metallic', code: '6F', hex: '#bfc5cc', glow: 'rgba(191, 197, 204, 0.20)' },
    { name: 'Magnetic Grey Metallic', code: 'J7', hex: '#4a4f55', glow: 'rgba(74, 79, 85, 0.18)' },
    { name: 'Candy Red Metallic', code: 'U6', hex: '#a41623', glow: 'rgba(164, 22, 35, 0.22)' },
    { name: 'Tectonic Silver Metallic', code: 'K7', hex: '#9c9586', glow: 'rgba(156, 149, 134, 0.20)' },
    { name: 'Lunar Sky Metallic', code: 'D9', hex: '#5f564b', glow: 'rgba(95, 86, 75, 0.20)' }
  ],
  engineDates: {
    '1.6-tivct-85': '03/2011–02/2018',
    '1.6-tivct-105': '03/2011–02/2018',
    '1.6-tivct-125': '03/2011–02/2018',
    '1.0-ecoboost-100': '03/2012–02/2018',
    '1.0-ecoboost-125': '03/2012–02/2018',
    '1.6-ecoboost-150': '03/2011–10/2014',
    '1.6-ecoboost-182': '03/2011–10/2014',
    '1.5-ecoboost-150': '11/2014–02/2018',
    '1.5-ecoboost-182': '11/2014–02/2018',
    '1.6-tdci-95': '03/2011–10/2014',
    '1.6-tdci-115': '03/2011–10/2014',
    '1.5-tdci-95': '11/2014–02/2018',
    '1.5-tdci-120': '11/2014–02/2018',
    '2.0-tdci-140': '03/2011–10/2014',
    '2.0-tdci-163': '03/2011–10/2014',
    '2.0-tdci-150': '11/2014–02/2018'
  },
  inDepth: {
    defaultEngineId: '1.5-ecoboost-150',
    defaultGroupKey: 'petrol-turbo',
    verdict: {
      en: 'The 2011–2018 Ford Focus Turnier (DYB) stands out as one of the **sharpest-driving compact estates** of its era, blending multi-link Control Blade handling with a practical **490 L / 1,516 L boot** at prices well below VW Golf Variant or Škoda Octavia rivals. **Facelift 2015+ models** add cleaner SYNC 2/3 cabins, better sound insulation, and refined **Euro 6 engines**.\n\nEngine choice defines ownership risk: the **1.5 EcoBoost (150 HP)** and **1.5/2.0 TDCi** units are strong all-rounders, while the **1.6 Ti-VCT** offers simple low-budget commuting. Treat the **1.0 EcoBoost wet timing belt** and early **dry PowerShift (6DCT250)** carefully unless full maintenance proof is present.',
      de: 'Der Ford Focus Turnier (DYB, 2011–2018) zählt zu den **agilsten Kompakt-Kombis** seiner Generation — mit präziser Mehrlenker-Hinterachse und **490 / 1.516 L Kofferraum** deutlich günstiger als VW Golf Variant oder Škoda Octavia. Ab dem **Facelift 2015** überzeugen das aufgeräumte Cockpit (SYNC 2/3), bessere Dämmung und moderne **Euro-6-Motoren**.\n\nDie Motorwahl entscheidet über das Risiko: **1.5 EcoBoost (150 PS)** und **1.5/2.0 TDCi** sind die besten Allrounder, der **1.6 Ti-VCT** glänzt als robuster Spar-Sauger. Beim **1.0 EcoBoost (Ölbad-Zahnriemen)** sowie dem **trockenen PowerShift (6DCT250)** ist höchste Vorsicht bei der Wartungshistorie geboten.',
      ru: 'Ford Focus Turnier (DYB, 2011–2018) — один из самых **приятных в управлении универсалов** класса с многорычажной подвеской Control Blade и багажником **490 / 1 516 л** по цене заметно ниже VW Golf Variant и Škoda Octavia. **Рестайлинг с 2015 года** принёс тихий салон, SYNC 2/3 и моторы **Euro 6**.\n\nВыбор двигателя критичен: лучшими универсалами стали **1.5 EcoBoost (150 л.с.)** и **1.5/2.0 TDCi**, а **1.6 Ti-VCT** подойдёт тем, кто ищет простоту без турбины. С **1.0 EcoBoost (ремень в масле)** и сухим роботом **PowerShift (6DCT250)** будьте предельно внимательны.'
    },
    engineCosts: {
      '1.6-tivct-85': { group: 'petrol-na', avgFuelL100: 6.9, fuelPrice: 1.78, tax: 112, ins: 540, service: 320 },
      '1.6-tivct-105': { group: 'petrol-na', avgFuelL100: 7.0, fuelPrice: 1.78, tax: 112, ins: 560, service: 320 },
      '1.6-tivct-125': { group: 'petrol-na', avgFuelL100: 7.1, fuelPrice: 1.78, tax: 120, ins: 590, service: 330 },
      '1.0-ecoboost-100': { group: 'petrol-10', avgFuelL100: 5.8, fuelPrice: 1.78, tax: 62, ins: 570, service: 440 },
      '1.0-ecoboost-125': { group: 'petrol-10', avgFuelL100: 6.0, fuelPrice: 1.78, tax: 68, ins: 610, service: 450 },
      '1.6-ecoboost-150': { group: 'petrol-turbo', avgFuelL100: 6.9, fuelPrice: 1.78, tax: 118, ins: 670, service: 420 },
      '1.6-ecoboost-182': { group: 'petrol-turbo', avgFuelL100: 7.2, fuelPrice: 1.78, tax: 122, ins: 730, service: 430 },
      '1.5-ecoboost-150': { group: 'petrol-turbo', avgFuelL100: 6.8, fuelPrice: 1.78, tax: 108, ins: 680, service: 410 },
      '1.5-ecoboost-182': { group: 'petrol-turbo', avgFuelL100: 7.1, fuelPrice: 1.78, tax: 116, ins: 750, service: 420 },
      '1.6-tdci-95': { group: 'diesel-turbo', avgFuelL100: 4.9, fuelPrice: 1.68, tax: 178, ins: 620, service: 410 },
      '1.6-tdci-115': { group: 'diesel-turbo', avgFuelL100: 5.0, fuelPrice: 1.68, tax: 178, ins: 650, service: 410 },
      '1.5-tdci-95': { group: 'diesel-turbo', avgFuelL100: 4.8, fuelPrice: 1.68, tax: 158, ins: 630, service: 400 },
      '1.5-tdci-120': { group: 'diesel-turbo', avgFuelL100: 5.0, fuelPrice: 1.68, tax: 162, ins: 660, service: 410 },
      '2.0-tdci-140': { group: 'diesel-turbo', avgFuelL100: 5.5, fuelPrice: 1.68, tax: 242, ins: 710, service: 460 },
      '2.0-tdci-163': { group: 'diesel-turbo', avgFuelL100: 5.6, fuelPrice: 1.68, tax: 246, ins: 750, service: 460 },
      '2.0-tdci-150': { group: 'diesel-turbo', avgFuelL100: 5.4, fuelPrice: 1.68, tax: 224, ins: 730, service: 450 }
    },
    groups: {
      'petrol-na': {
        stats: {
          en: [
            { source: 'TÜV / ADAC', value: 'Lowest Risk DYB', note: 'No turbo, no wet belt, and no DMF keep surprise bills rare.' },
            { source: 'Economy', value: '6.4–7.5 L/100km', note: 'Higher real thirst than 1.0 EcoBoost offset by lower repair risk.' },
            { source: 'Gearbox Warning', value: 'Prefer 5-MT', note: 'Skip the 125 HP dry PowerShift (6DCT250) automatic.' }
          ],
          de: [
            { source: 'TÜV / ADAC', value: 'Risikoärmster DYB', note: 'Kein Turbo, kein Ölbad-Riemen, kein ZMS.' },
            { source: 'Verbrauch', value: '6,4–7,5 L/100km', note: 'Etwas höher als 1.0 EcoBoost, dafür deutlich robustere Technik.' },
            { source: 'Getriebe-Tipp', value: '5-Gang wählen', note: 'Beim 125-PS-Modell trockenes PowerShift meiden.' }
          ],
          ru: [
            { source: 'TÜV / ADAC', value: 'Минимум рисков', note: 'Без турбины, ремня в масле и двухмассового маховика.' },
            { source: 'Расход', value: '6,4–7,5 л/100 км', note: 'Выше 1.0 EcoBoost, но дешевле в обслуживании.' },
            { source: 'Коробка', value: 'Выбор — 5-МКПП', note: 'Избегайте сухого робота PowerShift на 125 л.с.' }
          ]
        },
        extendedChecks: {
          en: ['Listen for 2–3 second cold-start cam phaser rattle.', 'Verify timing belt replacement age (120,000 km / 8 yrs).', 'Skip dry PowerShift DCT cars unless rebuilt with invoice.'],
          de: ['Beim Kaltstart auf kurzes Rasseln der Nockenwellenversteller achten.', 'Alter des Zahnriemens prüfen (120.000 km / 8 Jahre).', 'Trockenes PowerShift-Getriebe möglichst meiden.'],
          ru: ['Послушайте холодный пуск на треск фазорегуляторов.', 'Проверьте дату замены ремня ГРМ (120 тыс. км / 8 лет).', 'Избегайте сухого робота PowerShift.']
        },
        savingsNote: { en: 'The 1.6 Ti-VCT 105/125 manual trades motorway speed for unmatched simplicity and low 5-year repair totals.', de: 'Der 1.6 Ti-VCT 105/125 Schalter verzichtet auf Sprint-Bestwerte, überzeugt aber mit geringen Reparaturkosten.', ru: '1.6 Ti-VCT на механике прощает экономию на ремонте и служит долго при простом ТО.' },
        market: {
          supplyDemand: { en: 'Modest supply; popular with budget-conscious city and senior drivers.', de: 'Überschaubares Angebot; beliebt bei Preisbewussten und Wenigfahrern.', ru: 'Умеренное предложение; ценится экономными водителями.' },
          sweetSpot: { en: '2013–2016 1.6 Ti-VCT 105/125 Manual in Trend or Titanium (€6,200–€8,200).', de: '2013–2016 1.6 Ti-VCT 105/125 Schalter als Trend/Titanium (6.200–8.200 €).', ru: '2013–2016 1.6 Ti-VCT 105/125 МКПП (€6 200–8 200).' },
          outlook3to5yr: { en: 'Slow depreciation floor (€4,500–€6,000) due to simple non-turbo appeal.', de: 'Sehr langsamer Wertverlust (4.500–6.000 €) dank robuster Saugtechnik.', ru: 'Медленное падение цены (€4 500–6 000).' }
        },
        watchoutExtra: {
          en: ['Inspect thermostat housing for dried pink coolant crust.', 'Check rear suspension alignment and inner tyre wear.'],
          de: ['Thermostatgehäuse auf rosa Kühlmittelkrusten absuchen.', 'Hinterachs-Spur und Reifeninnenseiten prüfen.'],
          ru: ['Осмотрите корпус термостата на следы антифриза.', 'Проверьте износ внутренних кромок задних шин.']
        }
      },
      'petrol-10': {
        stats: {
          en: [
            { source: 'Watch-Out', value: 'Wet Timing Belt', note: 'Oil-bathed belt fails expensively if wrong oil was ever used.' },
            { source: 'Tax / Fuel', value: 'Very Low Costs', note: '€62–€68/yr tax and 5.3–6.5 L/100km when driven smoothly.' },
            { source: 'Recall Check', value: 'Coolant Degas Hose', note: '2012–2014 hoses crack and cause rapid overheating.' }
          ],
          de: [
            { source: 'Hauptrisiko', value: 'Ölbad-Zahnriemen', note: 'Löst sich bei falschem Öl oder Wartungsstau vorzeitig auf.' },
            { source: 'Steuer / Sprit', value: 'Sehr günstig', note: '62–68 € Steuer/Jahr und 5,3–6,5 L/100km im Mix.' },
            { source: 'Rückruf', value: 'Kühlmittelleitung', note: 'Frühe 2012–2014er Leitungen neigen zu Rissen.' }
          ],
          ru: [
            { source: 'Риск', value: 'Ремень в масле', note: 'Разрушается от неподходящего масла и затянутых интервалов.' },
            { source: 'Налог / Расход', value: 'Очень дёшево', note: 'Минимальный налог и расход 5,3–6,5 л/100 км.' },
            { source: 'Отзывная', value: 'Трубка ОЖ', note: 'На 2012–2014 пластиковая трубка может лопнуть.' }
          ]
        },
        extendedChecks: {
          en: ['Verify every oil invoice lists Ford WSS-M2C948-B 5W-20.', 'Ask for proof of wet timing belt replacement + sump strainer cleaning.', 'Inspect coolant degas hose & expansion tank cap for leaks.'],
          de: ['Jede Ölrechnung auf Ford WSS-M2C948-B 5W-20 kontrollieren.', 'Nachweis über Ölbad-Zahnriemenwechsel inkl. Ölsieb-Reinigung verlangen.', 'Kühlmittel-Entlüftungsleitung und Behälter auf Risse prüfen.'],
          ru: ['Проверьте допуск WSS-M2C948-B 5W-20 в каждом чеке ТО.', 'Требуйте чеки на замену ремня в масле и чистку маслоприёмника.', 'Осмотрите трубку и крышку бачка антифриза.']
        },
        savingsNote: { en: 'Only buy a 1.0 EcoBoost if discounted enough to budget €1,100–€1,650 for proactive wet-belt service.', de: 'Einen 1.0 EcoBoost nur kaufen, wenn der Preis 1.100–1.650 € Reserve für den Riemenwechsel zulässt.', ru: 'Покупайте 1.0 EcoBoost только с запасом €1 100–1 650 на замену мокрого ремня.' },
        market: {
          supplyDemand: { en: 'Largest supply on the German market; wet-belt reputation keeps prices competitive.', de: 'Größtes Angebot am Markt; das Riemen-Thema hält die Preise günstig.', ru: 'Самый массовый мотор на рынке; репутация ремня снижает цену.' },
          sweetSpot: { en: '2016–2018 1.0 EcoBoost 125 HP Titanium with completed belt service (€7,500–€9,800).', de: '2016–2018 1.0 EcoBoost 125 PS Titanium mit bereits erneuertem Riemen (7.500–9.800 €).', ru: '2016–2018 1.0 EcoBoost 125 Titanium с заменённым ремнём (€7 500–9 800).' },
          outlook3to5yr: { en: 'Price-sensitive buyers discount high-mileage units without wet-belt proof.', de: 'Ohne Riemen-Nachweis drohen hohe Abschläge beim Wiederverkauf.', ru: 'Без доказанной замены ремня перепродажа идёт с дисконтом.' }
        },
        watchoutExtra: {
          en: ['Never buy if oil light flickered or oil history has >2-year gaps.', 'Check turbo wastegate linkage for rattling on throttle lift-off.'],
          de: ['Sofort meiden bei flackernder Öllampe oder fehlender Ölhistorie.', 'Auf Rasseln des Turbo-Wastegates beim Gaswegnehmen achten.'],
          ru: ['Откажитесь от авто при пропусках ТО или следах масляного голодания.', 'Проверьте люфт актуатора турбины при сбросе газа.']
        }
      },
      'petrol-turbo': {
        stats: {
          en: [
            { source: 'Sweet Spot', value: 'Dry Timing Belt', note: '1.5/1.6 EcoBoost avoid the 1.0L wet-belt oil debris risk.' },
            { source: 'Performance', value: '150–182 HP Punch', note: 'Crisp 240 Nm pull suits the Turnier estate effortlessly.' },
            { source: 'Check First', value: 'Coolant System', note: 'Verify recall hose upgrade and zero coolant loss cold.' }
          ],
          de: [
            { source: 'Vorteil', value: 'Trocken-Zahnriemen', note: '1.5/1.6 EcoBoost ohne Ölbad-Riemenrisiko des 1.0L.' },
            { source: 'Fahrleistung', value: '150–182 PS Druck', note: 'Souveräne 240 Nm passen perfekt zum Turnier-Kombi.' },
            { source: 'Prüfpunkt', value: 'Kühlsystem', note: 'Rückrufleitung und kalten Kühlmittelstand prüfen.' }
          ],
          ru: [
            { source: 'Плюс', value: 'Сухой ремень ГРМ', note: '1.5/1.6 EcoBoost без риска крошки ремня в масле.' },
            { source: 'Динамика', value: '150–182 л.с.', note: '240 Н·м идеально подходят для универсала.' },
            { source: 'Проверка', value: 'Охлаждение', note: 'Проверить отзывную по трубке и уровень антифриза.' }
          ]
        },
        extendedChecks: {
          en: ['Verify coolant recall hose update and clean expansion tank.', 'Check timing belt replacement age (140,000 km / 8–10 yrs).', 'Test warm 3rd-gear pull for misfires, boost leaks, or DMF chatter.'],
          de: ['Kühlmittel-Rückrufleitung und Ausgleichsbehälter prüfen.', 'Zahnriemen-Alter checken (140.000 km / 8–10 Jahre).', 'Im 3. Gang durchbeschleunigen (Aussetzer oder ZMS?).'],
          ru: ['Проверить обновлённую трубку охлаждения и бачок ОЖ.', 'Уточнить замену ремня ГРМ (140 тыс. км / 8–10 лет).', 'Проверить разгон на 3-й передаче без пропусков и рывков.']
        },
        savingsNote: { en: 'The facelift 1.5 EcoBoost (150 HP) delivers the best balance of Euro 6 longevity, dry-belt simplicity, and strong resale.', de: 'Der Facelift 1.5 EcoBoost (150 PS) vereint Euro 6, trockenen Zahnriemen und starke Alltagstauglichkeit am besten.', ru: 'Рестайлинговый 1.5 EcoBoost (150 л.с.) даёт лучший баланс Euro 6, сухого ремня и динамики.' },
        market: {
          supplyDemand: { en: 'Strong demand for clean 150/182 HP Titanium Turnier estates with verified history.', de: 'Hohe Nachfrage nach gepflegten 150/182-PS-Titanium-Kombis.', ru: 'Высокий спрос на ухоженные универсалы 150/182 л.с. Titanium.' },
          sweetSpot: { en: '2015–2018 1.5 EcoBoost 150 Titanium with SYNC 2/3 & <110,000 km (€9,800–€12,500).', de: '2015–2018 1.5 EcoBoost 150 Titanium mit SYNC 2/3 & unter 110 Tkm (9.800–12.500 €).', ru: '2015–2018 1.5 EcoBoost 150 Titanium, SYNC 2/3 и до 110 тыс. км (€9 800–12 500).' },
          outlook3to5yr: { en: 'Healthy floor (€7,200–€9,000) as clean Euro 6 petrol estates remain scarce.', de: 'Stabiler Restwert (7.200–9.000 €) dank knapper Euro-6-Benziner-Kombis.', ru: 'Хороший остаток (€7 200–9 000) благодаря спросу на Euro 6.' }
        },
        watchoutExtra: {
          en: ['Inspect 6-speed torque auto ATF invoices (every 60,000 km) on 1.5 EB automatics.', 'Check for white exhaust smoke on cold start indicating coolant seepage.'],
          de: ['Bei 1.5-EB-Automatik ATF-Wechsel alle 60.000 km prüfen.', 'Auf weißen Qualm beim Kaltstart achten (Kühlwasser-Check).'],
          ru: ['На 1.5 EcoBoost с 6-АКПП проверьте замену ATF раз в 60 тыс. км.', 'Осмотрите выхлоп на белый дым при холодном пуске.']
        }
      },
      'diesel-turbo': {
        stats: {
          en: [
            { source: 'Fuel Economy', value: '4.4–6.0 L/100km', note: '1,050–1,110 km realistic range per tank on motorway cruises.' },
            { source: 'Longevity', value: '250k+ km Ready', note: 'Proven 1.5/1.6/2.0 TDCi blocks thrive on long commutes.' },
            { source: 'Automatic Risk', value: 'PowerShift 60k', note: 'Wet 6DCT450 demands strict 60,000 km oil & filter proof.' }
          ],
          de: [
            { source: 'Verbrauch', value: '4,4–6,0 L/100km', note: '1.050–1.110 km Praxisreichweite auf Langstrecke.' },
            { source: 'Haltbarkeit', value: '250.000+ km', note: 'Bewährte TDCi-Blöcke glänzen bei Autobahnprofil.' },
            { source: 'Automatik-Check', value: 'PowerShift 60k', note: 'Nass-DKG verlangt strikte 60.000-km-Ölwechsel.' }
          ],
          ru: [
            { source: 'Экономичность', value: '4,4–6,0 л/100 км', note: 'Реальный запас хода 1 050–1 110 км на баке.' },
            { source: 'Ресурс', value: '250 000+ км', note: 'Проверенные блоки TDCi отлично живут на трассе.' },
            { source: 'АКПП', value: 'PowerShift 60к', note: 'Мокрый робот строго требует ТО каждые 60 тыс. км.' }
          ]
        },
        extendedChecks: {
          en: ['Demand 60,000 km PowerShift oil + filter invoices on automatic cars.', 'Check timing belt replacement age (180–200k km / 10 yrs).', 'Smell around injector seats for diesel fumes and check DPF health.'],
          de: ['Bei Automatik lückenlose 60.000-km-PowerShift-Belege prüfen.', 'Zahnriemen-Wechsel (180–200 Tkm / 10 Jahre) kontrollieren.', 'Injektorschächte auf Dieselgeruch und DPF-Beladung prüfen.'],
          ru: ['На автомате требуйте чеки ТО PowerShift раз в 60 тыс. км.', 'Проверьте дату замены ремня ГРМ (180–200 тыс. км / 10 лет).', 'Осмотрите форсунки на запах солярки и проверьте DPF.']
        },
        savingsNote: { en: 'Manual 1.5 TDCi (120 HP) and 2.0 TDCi (150 HP) Euro 6 models combine the lowest repair risk with top highway economy.', de: 'Handschalter 1.5 TDCi (120 PS) und 2.0 TDCi (150 PS) Euro 6 sind die sorgenfreiesten Reise-Diesel.', ru: 'МКПП с 1.5 TDCi (120 л.с.) и 2.0 TDCi (150 л.с.) Euro 6 — лучший выбор для трассы.' },
        market: {
          supplyDemand: { en: 'Strong supply across Germany; Euro 6 facelift diesels command a clear premium over Euro 5.', de: 'Sehr breites Angebot; Euro-6-Facelifts sind deutlich gefragter als Euro 5.', ru: 'Огромный выбор; рестайлинг Euro 6 заметно дороже и ликвиднее Euro 5.' },
          sweetSpot: { en: '2016–2018 1.5 TDCi 120 or 2.0 TDCi 150 Manual Titanium (€9,200–€12,200).', de: '2016–2018 1.5 TDCi 120 / 2.0 TDCi 150 Schalter Titanium (9.200–12.200 €).', ru: '2016–2018 1.5 TDCi 120 / 2.0 TDCi 150 МКПП Titanium (€9 200–12 200).' },
          outlook3to5yr: { en: 'Steady value floor (€6,500–€8,500) for clean Euro 6 manual estates.', de: 'Solider Restwert (6.500–8.500 €) für gepflegte Euro-6-Schalter.', ru: 'Уверенный остаток (€6 500–8 500) для Euro 6 на механике.' }
        },
        watchoutExtra: {
          en: ['Avoid low-mileage city-only diesels prone to DPF saturation.', 'Listen for DMF rattling on idle and engine shutoff.'],
          de: ['Kurzstrecken-Diesel mit extrem wenig Kilometern meiden.', 'Auf Klappern des Zweimassenschwungrads beim Abstellen achten.'],
          ru: ['Избегайте городских дизелей с малыми пробегами.', 'Проверьте маховик на стук при глушении двигателя.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2015–2018 Facelift Updates', de: '2015–2018 Facelift-Neuerungen', ru: 'Обновления рестайлинга 2015–2018' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        { id: 'ambiente', tierClass: 'tier-1', tier: { en: 'Entry', de: 'Basis', ru: 'База' }, name: { en: 'Ambiente', de: 'Ambiente', ru: 'Ambiente' }, delta: { en: '-€1,500 – €2,200', de: '-1.500 – 2.200 €', ru: '-€1 500 – €2 200' }, isSweetSpot: false, summary: { en: 'Bare fleet spec with steel wheels, basic audio & no A/C on earliest models.', de: 'Nackte Basis mit Stahlfelgen, einfachem Radio und teils ohne Klima.', ru: 'Пустая база на штамповках с простым радио.' }, highlights: { en: ['Steel Wheels', 'Basic Audio', 'Low Entry Price'], de: ['Stahlfelgen', 'Basis-Audio', 'Günstigster Preis'], ru: ['Штампованные диски', 'Базовое радио', 'Низкая цена'] } },
        { id: 'trend', tierClass: 'tier-3', tier: { en: 'Core', de: 'Alltag', ru: 'Стандарт' }, name: { en: 'Trend / Business', de: 'Trend / Business', ru: 'Trend / Business' }, delta: { en: '-€600 – €1,100', de: '-600 – 1.100 €', ru: '-€600 – €1 100' }, isSweetSpot: false, summary: { en: 'Adds A/C, fog lights, leather steering wheel & common Business nav packs.', de: 'Mit Klimaanlage, Nebelscheinwerfern, Lederlenkrad & oft Business-Navi.', ru: 'Кондиционер, противотуманки, кожаный руль и часто навигация Business.' }, highlights: { en: ['Manual A/C', 'Leather Steering Wheel', 'Business Nav Option'], de: ['Klimaanlage', 'Lederlenkrad', 'Oft Business-Navi'], ru: ['Кондиционер', 'Кожаный руль', 'Часто пакет Business'] } },
        { id: 'titanium', tierClass: 'tier-6', tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' }, name: { en: 'Titanium', de: 'Titanium', ru: 'Titanium' }, delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' }, isSweetSpot: true, summary: { en: 'Chrome grille, silver roof rails, 17" alloys, dual-zone climate & ambient lighting.', de: 'Chromgrill, silberne Dachreling, 17"-Felgen, 2-Zonen-Klima & Ambiente-Licht.', ru: 'Хром-решётка, серебряные рейлинги, диски 17", 2-зонный климат.' }, highlights: { en: ['Chrome Grille & Roof Rails', 'Dual-Zone Climate', 'Keyless Start & Ambient'], de: ['Chromgrill & Dachreling', '2-Zonen-Klimaautomatik', 'Keyless-Start & Ambiente'], ru: ['Хром и рейлинги', '2-зонный климат', 'Запуск с кнопки'] } },
        { id: 'st-line', tierClass: 'tier-8', tier: { en: 'Sport Look', de: 'Sport-Optik', ru: 'Спорт-стиль' }, name: { en: 'ST-Line (Facelift)', de: 'ST-Line (Facelift)', ru: 'ST-Line (рестайлинг)' }, delta: { en: '+€700 – €1,200', de: '+700 – 1.200 €', ru: '+€700 – €1 200' }, isSweetSpot: false, summary: { en: 'Honeycomb grille, body kit, sport suspension & dark Rock Metallic alloys.', de: 'Wabengrill, Sport-Bodykit, strafferes Fahrwerk & dunkle Felgen.', ru: 'Решётка-соты, обвес, спортподвеска и тёмные диски.' }, highlights: { en: ['ST-Line Body Kit', 'Lowered Sport Suspension', 'Dark 17"/18" Alloys'], de: ['ST-Line-Optikpaket', 'Sportfahrwerk (-10 mm)', 'Dunkle 17-/18"-Felgen'], ru: ['Обвес ST-Line', 'Заниженная подвеска', 'Тёмные диски 17"/18"'] } }
      ],
      matrix: [
        { feature: { en: '6 Airbags, ESP & ISOFIX', de: '6 Airbags, ESP & ISOFIX', ru: '6 подушек, ESP и ISOFIX' }, vals: ['std', 'std', 'std', 'std'] },
        { feature: { en: 'Air Conditioning / Dual-Zone Climate', de: 'Klimaanlage / 2-Zonen-Automatik', ru: 'Кондиционер / 2-зонный климат' }, vals: ['opt', 'std', 'std', 'std'] },
        { feature: { en: '17" Alloy Wheels & Chrome Trim', de: '17"-Alufelgen & Chromleisten', ru: 'Диски 17" и хром-декор' }, vals: ['no', 'opt', 'std', 'opt'] },
        { feature: { en: 'Keyless Start & Ambient Lighting', de: 'Keyless-Start & Ambiente-Licht', ru: 'Запуск с кнопки и подсветка' }, vals: ['no', 'no', 'std', 'std'] },
        { feature: { en: 'SYNC 2/3 Touchscreen (Facelift)', de: 'SYNC-2/3-Touchscreen (Facelift)', ru: 'Экран SYNC 2/3 (рестайлинг)' }, vals: ['no', 'opt', 'std', 'std'] },
        { feature: { en: 'Sport Suspension & Body Kit', de: 'Sportfahrwerk & Optikpaket', ru: 'Спортподвеска и обвес' }, vals: ['no', 'no', 'no', 'std'] }
      ],
      interiorNotes: {
        en: ['Facelift models eliminated the cluttered pre-2015 center button grid, introducing cleaner climate controls and optional SYNC 3 with CarPlay/Android Auto.'],
        de: ['Das Facelift ersetzte die überladene Tastenflut vor 2015 durch aufgeräumte Klimaregler und ab Ende 2016 SYNC 3 (CarPlay/Android Auto).'],
        ru: ['Рестайлинг убрал перегруженную россыпь кнопок, добавив удобный блок климата и SYNC 3 (с конца 2016 года).']
      },
      cabinByPowertrain: {
        petrol: { en: 'Smooth, quiet 4-cylinder refinement on 1.5/1.6 EcoBoost; 1.0L adds a characteristic 3-cylinder hum under throttle.', de: 'Ruhige Laufkultur bei 1.5/1.6 EcoBoost; der 1.0L zeigt unter Last typisches 3-Zylinder-Brummen.', ru: 'Тихая работа 1.5/1.6 EcoBoost; 1.0L даёт характерное звучание 3 цилиндров.' },
        diesel: { en: 'Strong acoustic damping on facelift builds keeps 1.5/2.0 TDCi pleasantly muted at 130 km/h cruise.', de: 'Gute Facelift-Dämmung hält 1.5/2.0 TDCi bei 130 km/h angenehm leise.', ru: 'Улучшенная шумоизоляция рестайлинга хорошо гасит звук 1.5/2.0 TDCi на трассе.' }
      },
      faceliftUpgrades: {
        en: ['2015 facelift introduced the Aston-style chrome grille, thicker acoustic glass, updated Euro 6 1.5 EcoBoost & 1.5/2.0 TDCi engines, cleaner interior, and revised suspension bushings.'],
        de: ['Das Facelift 2015 brachte den markanten Trapez-Chromgrill, dickeres Akustikglas, Euro-6-Motoren (1.5 EcoBoost, 1.5/2.0 TDCi), ein aufgeräumtes Cockpit und verfeinerte Fahrwerksbuchsen.'],
        ru: ['Рестайлинг 2015 года принёс новую трапециевидную решётку, утолщённые стёкла, моторы Euro 6 (1.5 EcoBoost, 1.5/2.0 TDCi), обновлённый салон и перенастроенную подвеску.']
      }
    }
  }
});
