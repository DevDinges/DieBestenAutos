// AutoDuel Vehicle Data — renault-megane-bfb
registerAutoDuelVehicle({
  roster: {
    id: 'renault-megane-bfb',
    number: '24',
    carType: 'hatchback',
    gridOrder: 24,
    gridLabel: 'Renault Mégane (BFB)',
    yearMake: '2016-2024 RENAULT',
    shortTitle: 'MÉGANE (BFB)',
    fullName: '2016-2024 Renault Mégane IV',
    rarityClass: 'rarity-dependable',
    rarityLabel: { en: 'STYLISH COMPACT', de: 'DESIGN-KOMPAKT', ru: 'СТИЛЬНЫЙ ХЭТЧ' },
    drivetrain: 'FWD',
    image: 'assets/renault-megane-bfb.webp',
    defaultEngineId: '1.6-sce-115',
    productionSite: {
      country: 'ES',
      en: 'Spain (Palencia)',
      de: 'Spanien (Palencia)',
      ru: 'Испания (Паленсия)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspTorsion',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: { en: 'Plush French Comfort Chassis', de: 'Komfortables Franzosen-Fahrwerk', ru: 'Мягкая комфортная подвеска' },
      highwayNoise: { en: '~68.5 dB · Refined 2020+ Cabin', de: '~68,5 dB · Ruhig ab Facelift 2020', ru: '~68,5 дБ · Тихий салон (рест. 2020+)' },
      cabinMaterials: { en: 'Soft-Touch Dash · Easy Link 2020+', de: 'Soft-Touch-Cockpit · Easy Link ab 2020', ru: 'Мягкий пластик · Easy Link с 2020' },
      controls: { en: '2020+ Climate Dials · Portrait Screen', de: 'Ab 2020 Klima-Regler · Hochkant-Screen', ru: 'С 2020 крутилки климата · Вертикальный экран' },
      turningCircle: '11.2 m',
      visibility: { en: 'Low Roofline · Thick C-Pillars', de: 'Flache Dachlinie · Breite C-Säulen', ru: 'Низкая крыша · Широкие стойки сзади' },
      euroNcap: '★★★★★ (2015)',
      safetyTech: { en: '✓ ESP · ✓ 6 Airbags · ✓ Lane/Sign', de: '✓ ESP · ✓ 6 Airbags · ✓ Spur/Verkehr', ru: '✓ ESP · ✓ 6 подушек · ✓ Полоса/Знаки' },
      rearRoom: { en: 'Cozy Rear Knee Room · Firm Center', de: 'Knapper Fond-Knieraum · Straffe Mitte', ru: 'Умеренный запас сзади · Жёсткий центр' },
      isofixEntry: { en: '✓ 2× ISOFIX · Sloped Rear Door', de: '✓ 2× ISOFIX · Schräge Fondtür', ru: '✓ 2× ISOFIX · Покатый дверной проём' },
      bootVolume: '384 L / 1,247 L',
      seatUtility: { en: '60/40 Split-Fold (Small Step)', de: '60/40 umklappbar (kleine Stufe)', ru: 'Складывание 60/40 (ступенька пола)' },
      payloadRoof: '510 kg · 80 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: { en: 'Supple & Composed Everyday Bias', de: 'Ruhig & Komfortbetont im Alltag', ru: 'Спокойный и собранный характер' },
      tractionDiff: { en: 'FWD · ESC Stability', de: 'FWD · ESC-Stabilitätskontrolle', ru: 'FWD · Стабилизация ESC' },
      braking1000: '~35.4 m',
      brakeSetup: '@discs4'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Renault TL4 / ND4 6-Speed Manual', de: 'Renault TL4 / ND4 6-Gang-Schaltgetriebe', ru: '6-ст. МКПП Renault TL4 / ND4' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse (Cable Linkage)', de: '6 Vorwärtsgänge + Rückwärts (Seilzug)', ru: '6 вперёд + задняя (тросовый привод)' } },
            { k: 'fluidService', v: { en: '75W GL-4+ Gear Oil (~100,000–120,000 km)', de: '75W GL-4+ Getriebeöl (~100.000–120.000 km)', ru: 'Масло 75W GL-4+ (~100–120 тыс. км)' } }
          ],
          note: {
            en: 'Light, easy-going Renault 6-speed manual with slightly long shift throws; durable synchronizers once gear oil is refreshed.',
            de: 'Leichtgängiges Renault-6-Gang-Getriebe mit etwas längeren Schaltwegen; haltbare Synchronringe bei frischem Öl.',
            ru: 'Лёгкая в городе французская 6-МКПП с чуть длинными ходами рычага; синхронизаторы надёжны при обновлении масла.'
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
            { k: 'elecArch', v: { en: 'R-Link 2 (2016–19) / Easy Link (2020+)', de: 'R-Link 2 (2016–19) / Easy Link (ab 2020)', ru: 'R-Link 2 (2016–19) / Easy Link (с 2020)' } },
            { k: 'powerSteering', v: { en: 'Column-Mounted Electric Assist (EPS)', de: 'Elektrische Servolenkung (EPS)', ru: 'Электроусилитель руля (ЭУР)' } },
            { k: 'highRiskModules', v: { en: 'Keyless Door Sensors · R-Link 2 Screen · LED DRLs', de: 'Keyless-Türsensoren · R-Link 2 · LED-Tagfahrlicht', ru: 'Датчики ручек Keyless · R-Link 2 · ДХО' } }
          ],
          note: {
            en: '2020+ Easy Link fixed early R-Link 2 lags and introduced cleaner smartphone support; check keyless door handles and LED C-shape signatures.',
            de: 'Ab 2020 löste Easy Link die trägen R-Link-2-Systeme ab; Keyless-Türsensoren und LED-Tagfahrlicht-Leisten genau prüfen.',
            ru: 'С 2020 года система Easy Link решила зависания старой R-Link 2; проверьте датчики бесключевого доступа и полоски ДХО.'
          }
        }
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            { k: 'damperSetup', v: { en: 'MacPherson Front / Torsion-Beam Rear (GT: 4Control)', de: 'McPherson vorn / Verbundlenker hinten (GT: 4Control)', ru: 'McPherson спереди / балка сзади (GT: 4Control)' } },
            { k: 'seatSupport', v: { en: 'Plush French Cushioning · Massage Driver Seat Opt.', de: 'Weiche Langstrecken-Sitze · Massage-Funktion opt.', ru: 'Мягкие французские кресла · Опц. массаж водителя' } }
          ],
          note: {
            en: 'Soaks up broken urban tarmac gracefully on 16–17" wheels, though sharp bridge joints thump slightly over the torsion-beam rear.',
            de: 'Schluckt schlechte Stadtstraßen auf 16–17-Zoll-Reifen sehr weich; nur harte Querfugen meldet die Verbundlenkerachse etwas trockener.',
            ru: 'На дисках 16–17" отлично сглаживает неровности, хотя острые стыки ощущаются чуть заметнее из-за задней балки.'
          }
        },
        highwayNoise: {
          specs: [
            { k: 'cabinNoise130', v: { en: '~68.5 dB(A) at 130 km/h (2020+ Acoustic Glass Opt.)', de: '~68,5 dB(A) bei 130 km/h (ab 2020 gedämmt)', ru: '~68,5 дБ(А) при 130 км/ч (тише с 2020+)' } },
            { k: 'acousticGlass', v: { en: 'Thicker Windscreen & Improved Door Seals (Phase 2)', de: 'Akustik-Frontscheibe & verbesserte Türdichtungen (Phase 2)', ru: 'Акустическое стекло и усиленные уплотнители (2020+)' } }
          ],
          note: {
            en: 'Quiet, relaxed motorway cruiser; Bose and 2020+ facelift models feel noticeably calmer around A-pillars and wheel wells.',
            de: 'Angenehm leiser Autobahngleiter; besonders Bose- und Facelift-Modelle (ab 2020) dämmen Wind- und Abrollgeräusche sauber ab.',
            ru: 'Тихий трассовый хэтчбек; особенно хорошо отсечены шумы в версиях Bose и после рестайлинга 2020 года.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Soft-Touch Upper Dash · Multi-Sense Ambient LEDs', de: 'Soft-Touch-Armaturenbrett · Multi-Sense-Ambiente', ru: 'Мягкая панель · Контурная подсветка Multi-Sense' } },
            { k: 'buildFit', v: { en: 'Stylish Cockpit · Minor Center Console Creaks', de: 'Schickes Cockpit · Mittelkonsole teils mit Knarzen', ru: 'Эффектный салон · Возможен скрип консоли' } }
          ],
          note: {
            en: 'Visual flair stands out in the C-segment; 2020 facelift added physical rotary dials inside climate controls and crisp 9.3" Easy Link.',
            de: 'Optisch deutlich eigenständiger als ein Golf; das 2020er Facelift ergänzte praktische Drehregler für die Klimaautomatik.',
            ru: 'Яркий интерьер с подсветкой Multi-Sense; рестайлинг 2020 года вернул удобные крутилки климата и улучшил экран 9,3".'
          }
        },
        controls: {
          specs: [
            { k: 'climateUi', v: { en: '2016–19 Touch Sliders vs 2020+ Physical Climate Dials', de: '2016–19 Touch-Menü vs. ab 2020 echte Klima-Drehregler', ru: '2016–19 сенсорное меню / с 2020 физические крутилки' } }
          ],
          note: {
            en: 'Pre-2020 R-Link 2 models hide fan speed inside touchscreen menus; post-2020 Phase 2 cars add quick rotary temperature knobs.',
            de: 'Vor 2020 versteckt R-Link 2 Teile der Lüftungssteuerung im Bildschirm; ab 2020 erleichtern Drehregler die blinde Bedienung.',
            ru: 'На ранних R-Link 2 управление обдувом спрятано в меню; с 2020 года добавили удобные шайбы с экранчиками.'
          }
        }
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '11.2 m (GT 4Control: 10.4 m)' },
            { k: 'bodyDimensions', v: '4,359 × 1,814 mm' }
          ],
          note: {
            en: 'Wide 1.81 m stance and 11.2 m turning circle feel noticeably broader than a Golf VII in tight garages unless fitted with GT 4Control.',
            de: 'Breite 1,81 m Karosserie und 11,2 m Wendekreis verlangen im Parkhaus etwas Platz — nur der GT lenkt mit 4Control handlicher ein.',
            ru: 'Ширина 1,81 м и разворот 11,2 м делают авто крупнее Golf в тесных дворах (кроме версий GT с подруливающей осью 4Control).'
          }
        },
        visibility: {
          specs: [
            { k: 'sightlines', v: { en: 'Low Sloped Rear Glass · Thick C-Pillars', de: 'Flache Heckscheibe · Breite C-Säulen', ru: 'Узкое заднее стекло · Широкие задние стойки' } },
            { k: 'parkingAids', v: { en: 'Rear Sensors Std. (Zen+) · Reversing Camera (Intens+)', de: 'Parksensoren ab Zen · Rückfahrkamera ab Intens', ru: 'Парктроники с Zen · Камера заднего вида с Intens' } }
          ],
          note: {
            en: 'Sleek coupe-like rear window and tall door shoulders restrict rear 3/4 sightlines; reversing camera is strongly worthwhile.',
            de: 'Schnittige Heckscheibe und hohe Schulterlinie kosten Sicht nach hinten — Rückfahrkamera oder 360°-Sensoren lohnen sich sehr.',
            ru: 'Эффектный силуэт с узким задним стеклом ограничивает обзорность назад — крайне желательна камера заднего вида.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2015)' },
            { k: 'ncapBreakdown', v: '88% Adult · 87% Child' },
            { k: 'airbagsCount', v: { en: '6 Airbags + Visio System', de: '6 Airbags + Visio-Kamera', ru: '6 подушек + камера Visio' } }
          ],
          note: {
            en: '5-star crash cell; 2020+ Phase 2 upgraded radar/camera fusion for pedestrian AEB, Blind-Spot Warning, and Level-2 Motorway Assist.',
            de: 'Starke 5-Sterne-Struktur; das 2020er Facelift verbesserte Notbrems-Radarsensorik sowie optionalen Autobahn- und Stauassistenten.',
            ru: 'Отличная силовая клетка (5 звёзд Euro NCAP); в 2020 году добавили радар автоторможения с пешеходами и автопилот 2 уровня.'
          }
        },
        safetyTech: {
          specs: [
            { k: 'activeAssists', v: { en: '✓ ESP · ✓ Lane Departure · ✓ Traffic Sign Rec.', de: '✓ ESP · ✓ Spurhaltewarner · ✓ Verkehrszeichenerkennung', ru: '✓ ESP · ✓ Контроль полосы · ✓ Чтение знаков' } },
            { k: 'driverAssists', v: { en: 'AEB + Adaptive Cruise + Pop-Up HUD (Intens+)', de: 'Notbremsassistent + ACC + Head-up-Display (Intens+)', ru: 'AEB + адаптивный круиз + проекция HUD (Intens+)' } }
          ],
          note: {
            en: 'Ensure front bumper radar module and windshield camera work without false obstacle warnings after stone chips.',
            de: 'Frontradar-Sensor im Emblem/Stoßfänger nach Parkremplern oder Steinschlägen auf fehlerfreie Funktion testen.',
            ru: 'После мелких притёртостей бампера проверяйте корректность работы переднего радара без ложных ошибок.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,669 mm' },
            { k: 'rearLegHead', v: { en: 'Tighter Knee Room Than Golf/Octavia · Low Roof', de: 'Weniger Knieraum als im Golf · Niedrigere Dachlinie', ru: 'Теснее в коленях, чем в Golf · Низковатый потолок' } }
          ],
          note: {
            en: 'Despite a long 2,669 mm wheelbase, thick front seatbacks and a swept roof make rear legroom noticeably tighter than a Golf VII or Octavia.',
            de: 'Trotz 2.669 mm Radstand kosten wuchtige Vordersitzlehnen und die abfallende Dachlinie etwas Bein- und Kopffreiheit im Fond.',
            ru: 'Несмотря на базу 2 669 мм, массивные спинки спереди и покатая крыша оставляют меньше места сзади, чем в Golf VII.'
          }
        },
        isofixEntry: {
          specs: [
            { k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Narrower Upper Door Cutout', de: '✓ 2× ISOFIX · Schmalerer oberer Türausschnitt', ru: '✓ 2× ISOFIX · Зауженный верх проёма двери' } }
          ],
          note: {
            en: 'Standard ISOFIX anchors fit compact child seats fine, though tall parents must duck slightly past the sloped rear door frame.',
            de: 'ISOFIX-Bügel sind gut erreichbar, durch die abfallende hintere Türöffnung muss man bei großen Reboardern aber etwas mehr einfädeln.',
            ru: 'Крепления ISOFIX удобны, но из-за покатой верхней кромки двери заносить крупные детские кресла чуть менее удобно.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [
            { k: 'bootUpDown', v: '384 L / 1,247 L' },
            { k: 'loadSill', v: { en: 'Deep Rectangular Bay · Higher Bumper Lip', de: 'Tiefer Kofferraum · Etwas höhere Ladekante', ru: 'Глубокий багажник · Высокий порог погрузки' } }
          ],
          note: {
            en: 'Deep 384 L standard bay beats a Golf VII on paper, though a high load lip and slight step when folded reduce bulky-item ease.',
            de: 'Tiefe 384 L Normalvolumen schlagen den Golf auf dem Papier; nur hohe Ladekante und Stufe beim Umklappen stören leicht.',
            ru: 'Глубокий багажник на 384 л больше, чем у Golf VII, но высокий порог погрузки и ступенька при сложении чуть мешают.'
          }
        },
        seatUtility: {
          specs: [
            { k: 'foldingMech', v: { en: '60/40 Split Fold (Not Completely Flat)', de: '60/40 umklappbare Lehnen (leichte Stufe)', ru: 'Складывание спинки 60/40 (с небольшой ступенькой)' } }
          ],
          note: {
            en: '60/40 backrests fold cleanly, leaving a ~7 cm step unless fitted with a double boot floor; E-Tech PHEV shrinks boot to 261 L.',
            de: 'Lehnen klappen leicht schräg um; beim E-Tech PHEV schrumpft der Kofferraum durch den Akku auf 261 Liter.',
            ru: 'Спинки складываются с небольшой ступенькой; в плагин-гибриде E-Tech батарея уменьшает объём до 261 л.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '510 kg (PHEV: 450 kg)' },
            { k: 'roofLoad', v: '80 kg' }
          ],
          note: {
            en: 'Strong 510 kg payload and 80 kg roof rating; high-torque TCe/dCi models tow up to 1,650–1,700 kg (PHEV drops to 750 kg).',
            de: 'Kräftige 510 kg Zuladung und 80 kg Dachlast; starke TCe/dCi ziehen bis 1.700 kg (E-Tech PHEV nur 750 kg).',
            ru: 'Хорошая грузоподъёмность 510 кг и 80 кг на крышу; турбо-версии тянут прицеп до 1 700 кг (гибрид PHEV — 750 кг).'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [
            { k: 'kerbWeight', v: '1,280–1,603 kg' },
            { k: 'handlingChar', v: { en: 'Supple Neutral Grip · GT Adds 4Control Rear Steer', de: 'Sicheres Fahrverhalten · GT mit 4Control-Allradlenkung', ru: 'Уверенный баланс · GT с подруливающей осью 4Control' } },
            { k: 'tyreSizes', v: '205/55 R16 · 205/50 R17 · 225/40 R18 (GT)' }
          ],
          note: {
            en: 'Standard models favour calm comfort over sportiness; GT versions add Renault Sport dampers and 4Control rear-axle steering for razor-sharp turn-in.',
            de: 'Normale Versionen fahren betont komfortabel; die GT-Modelle bieten dank Renault-Sport-Abstimmung und 4Control-Allradlenkung enorme Kurvenagilität.',
            ru: 'Обычные версии настроены на комфорт, а версии GT с подвеской Renault Sport и подруливающей задней осью 4Control невероятно точны.'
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
        meganeStyleComfort: {
          en: 'You value sleek French style & plush ride comfort: Distinctive C-shaped LEDs, soft seats, and refined damping feel upscale at used-hatch prices.',
          de: 'Du liebst französisches Design & hohen Fahrkomfort: Markante LED-Optik, bequeme Sitze und sanfte Federung wirken teurer als ein Golf.',
          ru: 'Ты ценишь яркий дизайн и мягкость хода: Эффектная оптика, удобные кресла и плавная подвеска ощущаются дороже цены авто.'
        },
        meganeRearSpaceNote: {
          en: 'You routinely seat tall adults in the back: Rear knee room and rear visibility feel tighter than a VW Golf VII or Škoda Octavia.',
          de: 'Du fährst oft mit großen Erwachsenen hinten: Fond-Knieraum und Sicht nach hinten fallen knapper aus als bei Golf VII oder Octavia.',
          ru: 'Сзади часто ездят высокие пассажиры: Запас для коленей и обзорность сзади уступают VW Golf VII и Škoda Octavia.'
        },
        meganeElectronicsNote: {
          en: 'You hate touchscreen quirks on early models: Pre-2020 R-Link 2 infotainment hides fan speed in menus; look for 2020+ Easy Link if possible.',
          de: 'Dich nerven verschachtelte Touch-Menüs: Vor 2020 steuert R-Link 2 die Lüftung per Bildschirm; ab 2020 bietet Easy Link echte Drehregler.',
          ru: 'Ты не любишь сенсорное управление: До 2020 года климат спрятан в R-Link 2; после рестайлинга Easy Link получил крутилки.'
        },
        megane12TceWarning: {
          en: 'You want trouble-free, low-risk petrol ownership: Early 1.2 TCe units suffer notorious oil consumption, cylinder wear, and timing-chain failure.',
          de: 'Du willst einen sorgenfreien, risikoarmen Benziner: Der frühe 1.2 TCe neigt massiv zu Ölverbrauch, Steuerketten- und Kolbenschäden.',
          ru: 'Ты ищешь беспроблемный бензиновый мотор: Ранний 1.2 TCe печально известен масложором, растяжением цепи и риском задиров.'
        },
        megane13TceSweetSpot: {
          en: 'You want a lively, modern everyday petrol: The 1.3 TCe (co-developed with Mercedes) pairs crisp low-rev pull with strong reliability.',
          de: 'Du suchst den modernen Benzin-Allrounder: Der mit Mercedes entwickelte 1.3 TCe kombiniert kräftigen Antritt mit solider Zuverlässigkeit.',
          ru: 'Тебе нужен современный и надёжный бензин: Турбомотор 1.3 TCe (разработки с Mercedes) сочетает отличную тягу и высокий ресурс.'
        },
        meganeGt4Control: {
          en: 'You crave agile cornering without raw hardcore stiffness: GT 4Control four-wheel steering carves roundabouts and tight garages effortlessly.',
          de: 'Du willst extreme Kurvenagilität ohne harte Kompromisse: Die GT-Allradlenkung 4Control zirkelt spielerisch durch enge Kehren und Parkhäuser.',
          ru: 'Тебе нужна азартная управляемость без жёсткости спорткара: Подруливающая ось 4Control в версиях GT творит чудеса в поворотах и парковке.'
        },
        meganePhevBootNote: {
          en: 'You need full family luggage space or towing: E-Tech PHEV battery cuts boot space to 261 L and caps braked towing at 750 kg.',
          de: 'Du brauchst großen Kofferraum oder hohe Zuglast: Der E-Tech-Akku schrumpft das Ladevolumen auf 261 L und begrenzt die Anhängelast auf 750 kg.',
          ru: 'Нужен вместительный багажник или тяжёлый прицеп: Батарея гибрида E-Tech урезает багажник до 261 л и прицеп до 750 кг.'
        },
        meganePhevCommuter: {
          en: 'You can charge at home for daily <40 km commutes: E-Tech Plug-In glides silently in EV mode and sips 2.4–4.6 L/100km when charged.',
          de: 'Du kannst zu Hause für <40 km Pendelstrecken laden: Der E-Tech PHEV fährt elektrisch flüsterleise und extrem sparsam.',
          ru: 'Есть розетка для ежедневных поездок до 40 км: E-Tech PHEV бесшумно едет на электротяге с расходом 2,4–4,6 л/100 км.'
        },
        meganeDieselRange: {
          en: 'You cover big motorway mileage cheaply: Proven K9K 1.5 dCi / Blue dCi diesels deliver 1,000+ km tank range and effortless cruising.',
          de: 'Du spulst viele Autobahnkilometer günstig ab: Die sparsamen 1.5 dCi / Blue dCi schaffen über 1.000 km pro Tankfüllung.',
          ru: 'Ты много ездишь по трассе: Экономичные дизели 1.5 dCi / Blue dCi обеспечивают свыше 1 000 км на одном баке.'
        },
        meganeNaSlowPass: {
          en: 'You overtake often on motorways: The 114 HP 1.6 SCe naturally aspirated petrol needs high revs and patience when loaded.',
          de: 'Du überholst oft auf der Autobahn: Der 114-PS-1.6-SCe-Sauger braucht beladen hohe Drehzahl und Geduld.',
          ru: 'Ты часто обгоняешь на трассе: атмосферному 1.6 SCe (114 л.с.) под нагрузкой не хватает тяги.'
        },
        meganeLowResale: {
          en: 'You hate fast depreciation: French compact hatches lose value faster than comparable VW Golf or Audi A3 rivals.',
          de: 'Du legst Wert auf maximalen Werterhalt: Französische Kompaktwagen verlieren spürbar schneller an Wert als Golf oder A3.',
          ru: 'Ты хочешь минимум потери цены: французские хэтчбеки дешевеют быстрее VW Golf и Audi A3.'
        },
        meganeGtRunningCosts: {
          en: 'You want economy-hatch service bills: GT brakes, 18" tyres, 4Control alignment, and EDC fluid service cost noticeably more.',
          de: 'Du suchst günstige Standard-Unterhaltskosten: GT-Bremsen, 18"-Reifen und EDC-Service kosten spürbar mehr.',
          ru: 'Ты хочешь бюджетного ТО: тормоза GT, шины 18" и обслуживание робота EDC заметно дороже обычных версий.'
        },
        meganeValueBuy: {
          en: 'You want modern looks for less money: Used Mégane IV prices undercut comparable Golf VII builds significantly.',
          de: 'Du willst viel Ausstattung fürs Geld: Gebrauchte Mégane IV kosten deutlich weniger als vergleichbare Golf VII.',
          ru: 'Ты хочешь максимум опций за свои деньги: Mégane IV заметно дешевле схожих по году Golf VII.'
        }
      }
    },
    buyerFitGroups: {
      'na-petrol': {
        summary: {
          en: 'Ultra-simple port-injected 1.6 SCe chain petrol built for short urban errands — slow on motorways, yet vastly safer long-term than the 1.2 TCe.',
          de: 'Schlichter 1.6 SCe Ketten-Saugbenziner für Stadt und Kurzstrecke — auf der Autobahn gemütlich, aber unvergleichlich robuster als der 1.2 TCe.',
          ru: 'Простой цепной атмосферник 1.6 SCe для города и коротких поездок — неторопливый на трассе, но в разы надёжнее проблемного 1.2 TCe.'
        },
        ideal: ['meganeStyleComfort', 'globalSimpleNoTurbo', 'globalPetrolCityZones'],
        skip: ['meganeNaSlowPass', 'meganeRearSpaceNote', 'meganeElectronicsNote']
      },
      'tce-12-warn': {
        summary: {
          en: 'Avoid unless a verified warranty replacement block is documented — early 1.2 TCe engines face severe oil-consumption and piston/ring risks.',
          de: 'Nur mit belegtem Austauschmotor kaufen — frühe 1.2 TCe leiden häufig an massivem Ölverbrauch, Kettenproblemen und Motorschäden.',
          ru: 'Покупать крайне осторожно и только с историей замены/ремонта — ранние 1.2 TCe склонны к жору масла, растяжению цепи и поломкам.'
        },
        ideal: ['meganeStyleComfort', 'meganeValueBuy', 'globalPetrolCityZones'],
        skip: ['megane12TceWarning', 'meganeRearSpaceNote', 'meganeElectronicsNote']
      },
      'tce-13': {
        summary: {
          en: 'The sweet spot of the Mégane IV lineup — especially post-2020 Phase 2 facelift models pairing the refined 1.3 TCe with Easy Link rotary climate dials.',
          de: 'Der klare Favorit der Baureihe — besonders als 2020+ Facelift mit dem laufruhigen 1.3 TCe und Easy Link samt echten Klima-Drehreglern.',
          ru: 'Оптимальный выбор в линейке Mégane IV — особенно рестайлинг 2020+ с тяговитым 1.3 TCe и мультимедиа Easy Link с физическими крутилками.'
        },
        ideal: ['meganeStyleComfort', 'megane13TceSweetSpot', 'globalPetrolCityZones'],
        skip: ['meganeRearSpaceNote', 'meganeElectronicsNote', 'meganeLowResale']
      },
      'gt-4control': {
        summary: {
          en: 'Warm-hatch blend with standard 4Control four-wheel steering, sport bucket seats, and wet dual-clutch automatics — sharper than regular compacts without full R.S. running costs.',
          de: 'Sportliches GT-Modell mit Allradlenkung 4Control, Sportsitzen und nasser Automatik — spürbar dynamischer als Standard-Kompakte ohne volle R.S.-Kosten.',
          ru: 'Подогретые версии GT с подруливающей задней осью 4Control, спортивными креслами и мокрыми роботами — азартнее обычных версий без расходов уровня R.S.'
        },
        ideal: ['meganeStyleComfort', 'meganeGt4Control', 'globalPetrolCityZones'],
        skip: ['meganeRearSpaceNote', 'meganeElectronicsNote', 'meganeGtRunningCosts']
      },
      'phev': {
        summary: {
          en: 'Clever clutchless dog-box plug-in hybrid suited to home-charging urban commuters, trading boot volume and towing limit for near-silent EV runs.',
          de: 'Raffinierter Plug-in-Hybrid für Pendler mit Wallbox, der Kofferraum und Anhängelast gegen leisen E-Alltag tauscht.',
          ru: 'Необычный плагин-гибрид с бессцепной КПП для владельцев домашней розетки; плата за электротягу — урезанный багажник 261 л и прицеп 750 кг.'
        },
        ideal: ['meganeStyleComfort', 'meganePhevCommuter', 'globalPetrolCityZones'],
        skip: ['meganePhevBootNote', 'meganeRearSpaceNote', 'meganeElectronicsNote']
      },
      'diesel': {
        summary: {
          en: 'High-mileage European diesel workhorses delivering 1,000+ km tank range; pre-2018 1.5 dCi 110 avoids AdBlue, while 2018+ Blue dCi adds Euro 6d clean compliance.',
          de: 'Sparsame Langstrecken-Diesel mit über 1.000 km Reichweite; der frühe 1.5 dCi 110 spart AdBlue, der neuere Blue dCi punktet mit sauberem Euro 6d.',
          ru: 'Выносливые трассовые дизели с запасом хода 1 000+ км; ранний 1.5 dCi 110 обходится без AdBlue, а рестайлинговый Blue dCi даёт чистый Euro 6d.'
        },
        ideal: ['meganeStyleComfort', 'meganeDieselRange', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'meganeRearSpaceNote', 'meganeElectronicsNote']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Clean Galvanized Bodywork — Check Door Seals, Front Drop Links & Tailgate Alignment',
          strengths: [
            'Good zinc-galvanized steel panels plus plastic front wings resist outer-body rust very well.',
            'Simple torsion-beam rear axle (on non-GT trims) keeps rear bush and alignment upkeep minimal.'
          ],
          watchouts: [
            'Front anti-roll bar drop links and strut top bearings wear early (around 50,000–80,000 km) on rough roads.',
            'Early 2016–2017 builds suffered slightly uneven tailgate gaps rubbing paint off the rear bumper edge.'
          ],
          beforeYouBuy: [
            'Check the rear bumper top lip directly beneath the closed tailgate corners for rubbed-through paint.',
            'Drive slowly over sharp speed bumps and uneven cobbles to listen for clunking front sway-bar drop links.',
            'Inspect rear door lower seals for crisp fit and check underbody heat shields for winter road damage.'
          ]
        },
        de: {
          headline: 'Guter Rostschutz & Kunststoff-Kotflügel — Koppelstangen & Heckklappenspalt prüfen',
          strengths: [
            'Verzinkte Karosserie und rostfreie Kunststoff-Kotflügel vorn schützen zuverlässig vor Oberflächenrost.',
            'Robuste Verbundlenker-Hinterachse (bei Standardmodellen) verursacht deutlich weniger Buchsenkosten als komplexe Mehrlenker.'
          ],
          watchouts: [
            'Vordere Koppelstangen und Domlager poltern auf schlechten Straßen oft schon zwischen 50.000 und 80.000 km.',
            'Frühe 2016–2017er Baujahre zeigen teils enge Heckklappen-Spaltmaße mit Lackschrammen an der Stoßfängerkante.'
          ],
          beforeYouBuy: [
            'Oberkante der hinteren Stoßstange unter den Ecken der Heckklappe auf Scheuerspuren im Lack kontrollieren.',
            'Langsam über Querfugen fahren und auf Poltern von vorderen Koppelstangen oder Domlagern achten.',
            'Türdichtungen und Unterboden-Hitzeschutzbleche auf sauberen Sitz und Steinschlagschäden prüfen.'
          ]
        },
        ru: {
          headline: 'Стойкий к коррозии кузов — проверьте передние стойки стаба и зазоры багажника',
          strengths: [
            'Хорошая оцинковка кузова и передние пластиковые крылья надёжно защищают от ржавчины.',
            'Простая задняя балка (на стандартных версиях) редко требует дорогостоящего ремонта.'
          ],
          watchouts: [
            'Передние стойки стабилизатора и опорные подшипники стоек нередко стучат уже к 50–80 тыс. км.',
            'На ранних машинах 2016–2017 годов крышка багажника иногда натирает краску на верхнем крае заднего бампера.'
          ],
          beforeYouBuy: [
            'Осмотрите верхнюю кромку заднего бампера под углами крышки багажника на предмет натёртостей до грунта.',
            'Проедьте по мелким неровностям и убедитесь в отсутствии стуков стоек стабилизатора и опор.',
            'Проверьте плотность нижних уплотнителей дверей и целостность тепловых экранов под днищем.'
          ]
        }
      },
      electronicsReliability: {
        en: {
          headline: '2020+ Easy Link Greatly Improved Stability — Watch Keyless Handles & LED DRLs',
          strengths: [
            '2020+ Phase 2 Easy Link infotainment boots fast and runs wired/wireless Apple CarPlay & Android Auto reliably.',
            'Charging systems, electric parking brakes, and window regulators prove generally dependable.'
          ],
          watchouts: [
            'Early 2016–2019 R-Link 2 screens can freeze, drop Bluetooth, or hide fan controls behind sluggish touch menus.',
            'Capacitive keyless door handle sensors often fail in wet/cold weather, and pre-FL LED DRL eyebrows can dim/yellow.'
          ],
          beforeYouBuy: [
            'Lock and unlock every door handle sensor individually using the keycard — faulty keyless handles are common.',
            'Inspect both front C-shaped LED daytime running light strips for uniform pure-white brightness without yellow tint.',
            'Test infotainment screen speed, rear camera feed, USB ports, and Multi-Sense ambient lighting thoroughly.'
          ]
        },
        de: {
          headline: 'Easy Link ab 2020 deutlich stabiler — Keyless-Türgriffe & LED-Tagfahrlicht prüfen',
          strengths: [
            'Das ab 2020 verbaute Easy-Link-System reagiert flüssig und unterstützt Apple CarPlay / Android Auto stabil.',
            'Lichtmaschine, elektrische Parkbremse und Fensterheber arbeiten meist unauffällig.'
          ],
          watchouts: [
            'Frühe R-Link-2-Systeme (2016–2019) neigen teils zu träger Reaktion, Bluetooth-Abbrüchen und verschachtelter Klimabedienung.',
            'Keyless-Sensoren in den Türgriffen fallen bei Nässe/Frost öfter aus; frühe LED-Tagfahrlicht-Bögen vergilben gelegentlich.'
          ],
          beforeYouBuy: [
            'Mit der Keycard jeden Türgriff einzeln auf sauberes Ent- und Verriegeln per Sensor testen.',
            'Beide vorderen C-förmigen LED-Tagfahrlichter auf gleichmäßig reinweißes Licht ohne Gelbstich prüfen.',
            'Infotainment-Reaktion, Rückfahrkamera, USB-Buchsen sowie Ambientebeleuchtung komplett durchprobieren.'
          ]
        },
        ru: {
          headline: 'Easy Link 2020+ заметно надёжнее — проверьте датчики Keyless и свет ДХО',
          strengths: [
            'Обновлённая с 2020 года мультимедиа Easy Link работает быстро и стабильно держит CarPlay / Android Auto.',
            'Генератор, электроручник и стеклоподъёмники обычно служат без серьёзных нареканий.'
          ],
          watchouts: [
            'Ранние блоки R-Link 2 (2016–2019) склонны к зависаниям, сбоям Bluetooth и неудобному сенсорному климату.',
            'Сенсоры бесключевого доступа в дверных ручках часто глючат в сырость, а ранние С-образные ДХО могут желтеть.'
          ],
          beforeYouBuy: [
            'С ключ-картой в кармане по очереди проверьте работу сенсора бесключевого доступа на каждой двери.',
            'Сравните яркость и оттенок обеих передних полосок LED ДХО — они должны светить одинаково белым без желтизны.',
            'Проверьте скорость отклика экрана, чёткость камеры заднего вида, USB-порты и смену режимов Multi-Sense.'
          ]
        }
      },
      rideNoiseComfort: {
        en: {
          headline: 'Comfy French Suspension & Quiet Cruising (Firm Only on GT 18" Setup)',
          strengths: [
            'Standard models absorb rough city tarmac and long motorway miles noticeably softer than stiffer German rivals.',
            'Optional ergo-comfort massage driver seat and 2020+ acoustic glazing boost long-distance relaxation.'
          ],
          watchouts: [
            'Torsion-beam rear axle produces a subtle hollow thump over sharp consecutive transverse ridges.',
            'GT 18" alloys and firmer Renault Sport dampers trade plushness for body control on broken tarmac.'
          ],
          beforeYouBuy: [
            'Drive over patched tarmac at 50–70 km/h to verify damper quietness and test driver seat lumbar/massage functions.',
            'Listen along A-pillars at 120+ km/h for mirror wind whistle on early pre-2018 cars.'
          ]
        },
        de: {
          headline: 'Sehr sanftes Alltagsfahrwerk & ruhiger Reisekomfort (nur GT straffer)',
          strengths: [
            'Standard-Modelle bügeln geflickten Asphalt spürbar geschmeidiger weg als härter abgestimmte Konkurrenten.',
            'Sehr bequeme Sitze (teils mit Massage) und gute Geräuschdämmung ab Facelift 2020.'
          ],
          watchouts: [
            'Die Verbundlenker-Hinterachse meldet kurze, scharfe Querfugen etwas trockener als eine Mehrlenkerachse.',
            'GT-Modelle rollen mit Sportabstimmung und 18-Zoll-Felgen spürbar härter über Schlaglöcher ab.'
          ],
          beforeYouBuy: [
            'Über geflickte Straßen fahren, um ruhige Dämpfer und volle Sitz-/Massagefunktion zu prüfen.',
            'Bei 120+ km/h auf Windgeräusche an den A-Säulen und Außenspiegeln achten.'
          ]
        },
        ru: {
          headline: 'Мягкая комфортная подвеска и тишина на трассе (кроме жёсткой версии GT)',
          strengths: [
            'Обычные версии заметно мягче и комфортнее на разбитом асфальте, чем жёсткие немецкие конкуренты.',
            'Удобные кресла (опционально с массажем) и достойная шумоизоляция после рестайлинга 2020 года.'
          ],
          watchouts: [
            'Задняя полузависимая балка чуть жёстче передаёт острые поперечные стыки и лежачие полицейские.',
            'Версии GT на 18-дюймовых дисках со спортивной подвеской заметно плотнее отрабатывают ямы.'
          ],
          beforeYouBuy: [
            'Проедьте по неровной дороге на 50–70 км/ч, оценив тишину подвески и работу поясничного упора / массажа кресла.',
            'На скорости 120+ км/ч прислушайтесь к шуму ветра в районе передних стоек и зеркал.'
          ]
        }
      },
      interiorQualityFeatures: {
        en: {
          headline: 'Eye-Catching Multi-Sense Cockpit — Seek 2020+ Rotary Climate Dials',
          strengths: [
            'Upper soft-touch plastics, configurable digital cluster, and Multi-Sense ambient lighting feel upscale for the price.',
            '2020 Phase 2 facelift replaced clumsy climate sliders with tactile rotary dials featuring inset screens.'
          ],
          watchouts: [
            'Lower door bins, center console side flanks, and piano-black trim scratch and creak easily over time.',
            'Base Life/Zen trims come with tiny horizontal 4.2–7" screens and plain plastic steering wheels.'
          ],
          beforeYouBuy: [
            'Press gently against the center console sides while driving to check for annoying plastic creaks.',
            'Verify whether your budget reaches a 2020+ Easy Link car with tactile temperature dials and native CarPlay.'
          ]
        },
        de: {
          headline: 'Modernes Multi-Sense-Cockpit — Ab 2020 mit echten Klima-Drehreglern',
          strengths: [
            'Weiche Oberflächen oben, Digitaltacho (ab Intens) und Multi-Sense-Ambiente wirken modern und wertig.',
            'Das 2020er Facelift brachte griffige Drehregler mit integrierten Displays für die Klimaautomatik.'
          ],
          watchouts: [
            'Hartplastik an der unteren Mittelkonsole und Klavierlack-Blenden neigen zu Kratzern und leisem Knarzen.',
            'Basismodelle (Life/Zen) tragen kleine Querdipslays und ein schlichteres Cockpit ohne Ambientelicht.'
          ],
          beforeYouBuy: [
            'Mittelkonsole im Kniebereich leicht abtasten und auf störende Knarzgeräusche beim Fahren achten.',
            'Prüfen, ob bereits Easy Link (ab 2020) mit Smartphone-Integration und Klima-Drehreglern verbaut ist.'
          ]
        },
        ru: {
          headline: 'Яркий салон с подсветкой Multi-Sense — с 2020 года удобные крутилки климата',
          strengths: [
            'Мягкий верх панели, цифровая приборка и фоновая подсветка выглядят эффектно и дороже цены авто.',
            'В рестайлинге 2020 года климат-контроль получил удобные физические шайбы со встроенными экранами.'
          ],
          watchouts: [
            'Жёсткий пластик по бокам центральной консоли и глянцевые вставки со временем склонны к скрипам и царапинам.',
            'Базовые комплектации Life и Zen заметно беднее по отделке и оснащены маленьким горизонтальным экраном.'
          ],
          beforeYouBuy: [
            'Слегка надавите коленом на боковины центральной консоли в движении — убедитесь в отсутствии сильных скрипов.',
            'Если важна удобная эргономика, ищите машины с системой Easy Link 2020+ (с крутилками климата).'
          ]
        }
      },
      visibilityManeuverability: {
        en: {
          headline: 'Wide 1.81 m Stance & Tight Rear Sightlines (4Control GT Transforms Urban Agility)',
          strengths: [
            'Wide wing mirrors and standard parking sensors from Zen upward ease parallel parking.',
            'GT models equip 4Control four-wheel steering, shrinking the turning circle from 11.2 m down to a nimble 10.4 m.'
          ],
          watchouts: [
            'Wide C-pillars and small swept rear window severely restrict over-shoulder visibility.',
            'Standard 11.2 m turning circle is noticeably wider than a Golf VII or Kia Cee’d.'
          ],
          beforeYouBuy: [
            'Reverse into a tight bay during the test drive to confirm you’re comfortable with rear pillar blind spots (look for a camera).',
            'Test all front/rear parking sensors and folding mirrors cleanly on lock.'
          ]
        },
        de: {
          headline: 'Breite Karosserie & schmale Heckscheibe — GT-Allradlenkung hilft enorm',
          strengths: [
            'Große Außenspiegel und Parksensoren ab Zen erleichtern das Einparken spürbar.',
            'GT-Versionen drücken den Wendekreis dank 4Control-Hinterachslenkung von sperrigen 11,2 m auf handliche 10,4 m.'
          ],
          watchouts: [
            'Breite C-Säulen und die flache Heckscheibe schränken den Schulterblick stark ein.',
            'Mit 11,2 m Wendekreis und 1,81 m Breite braucht der Standard-Mégane im Parkhaus mehr Rangierplatz.'
          ],
          beforeYouBuy: [
            'Auf der Probefahrt rückwärts einparken — ohne Rückfahrkamera fällt die Übersicht durch die schmale Heckscheibe schwer.',
            'Parksensoren vorn/hinten sowie elektrische Spiegel-Klappmechanik vollständig testen.'
          ]
        },
        ru: {
          headline: 'Широкий кузов и узкое заднее стекло — в версии GT выручает подруливание 4Control',
          strengths: [
            'Крупные зеркала и парктроники (начиная с Zen) помогают ориентироваться в городе.',
            'Версии GT с полноуправляемым шасси 4Control сокращают диаметр разворота с 11,2 до манёвренных 10,4 м.'
          ],
          watchouts: [
            'Широкие задние стойки и низкое стекло сильно ограничивают обзор при перестроении и движении назад.',
            'Без системы 4Control радиус разворота 11,2 м великоват для тесных городских парковок.'
          ],
          beforeYouBuy: [
            'Припаркуйтесь задним ходом на тест-драйве — без камеры заднего вида обзор сильно затруднён.',
            'Проверьте корректную работу всех датчиков парковки и механизма электроскладывания зеркал.'
          ]
        }
      },
      safetyProtection: {
        en: {
          headline: '5-Star Euro NCAP Safety & Modern 2020+ ADAS Driver Assists',
          strengths: [
            'Strong 2015 Euro NCAP 5-star shell with 6 airbags, ESP, lane departure warning, and traffic-sign reading.',
            '2020 Phase 2 added sharper pedestrian-detecting AEB and Level-2 Highway & Traffic Jam Assist options.'
          ],
          watchouts: [
            'Base pre-2018 Life trims occasionally omitted city AEB emergency braking.',
            'Front bumper radar sensors are vulnerable to low-speed parking nudges behind the lower grille.'
          ],
          beforeYouBuy: [
            'Check instrument cluster for zero active radar, ESC, or airbag fault messages during cold startup.',
            'Verify smooth cruise-control / speed-limiter buttons and optional adaptive cruise distance hold.'
          ]
        },
        de: {
          headline: '5 Sterne Euro NCAP & moderne Fahrassistenten ab Facelift 2020',
          strengths: [
            'Sichere 5-Sterne-Karosserie mit 6 Airbags, ESP, Spur- und Verkehrszeichenwarner.',
            'Ab 2020 verbesserte Notbremsfunktion mit Fußgängererkennung sowie optionaler Autobahn-/Stauassistent.'
          ],
          watchouts: [
            'Frühe Basis-Ausstattungen (Life vor 2018) verzichteten teils auf den City-Notbremsassistenten.',
            'Der Frontradar im unteren Stoßfänger reagiert empfindlich auf Parkrempler.'
          ],
          beforeYouBuy: [
            'Kombiinstrument nach Start auf fehlerfreie Aktivierung von Radar, ESP und Airbags prüfen.',
            'Tempomat / Abstandsradar und Spurwarner kurz auf der Landstraße auf Funktion testen.'
          ]
        },
        ru: {
          headline: '5 звёзд Euro NCAP и расширенные ассистенты после рестайлинга 2020 года',
          strengths: [
            'Высокая пассивная безопасность (5 звёзд Euro NCAP), 6 подушек, ESP, контроль полосы и знаков.',
            'С 2020 года появились улучшенный радар автоторможения с распознаванием пешеходов и адаптивный круиз с удержанием.'
          ],
          watchouts: [
            'Ранние базовые версии Life до 2018 года часто поставлялись без системы экстренного торможения AEB.',
            'Передний радар в бампере уязвим даже при лёгких касаниях на парковке.'
          ],
          beforeYouBuy: [
            'Убедитесь в отсутствии ошибок по переднему радару, ESP и подушкам безопасности после запуска мотора.',
            'Проверьте работу круиз-контроля / адаптивного круиза и камеры чтения разметки на трассе.'
          ]
        }
      },
      passengerSpaceErgonomics: {
        en: {
          headline: 'Supportive Front Cockpit — Rear Legroom Trails Golf VII & Civic',
          strengths: [
            'Generous front cabin width and supportive sculpted seats make long driver stints easy.',
            'Standard twin rear ISOFIX mounts work well for forward-facing child seats.'
          ],
          watchouts: [
            'Thick front seatbacks eat into rear knee room for 1.80 m+ passengers sitting behind tall drivers.',
            'Sloped rear roof trim feels snugger overhead than boxier hatchbacks like Golf VII or Kia Cee’d.'
          ],
          beforeYouBuy: [
            'Adjust the front driver seat to your exact posture and climb into the rear seat behind yourself to verify legroom.',
            'Test rear-facing child-seat clearance if you have bulky infant carriers.'
          ]
        },
        de: {
          headline: 'Sehr bequemer Arbeitsplatz vorn — Fondplatz knapper als im Golf VII',
          strengths: [
            'Breiter Innenraum vorn und toll konturierte Sitze sorgen für entspannte Langstrecken.',
            'Zwei gut erreichbare ISOFIX-Plätze hinten für reguläre Kindersitze.'
          ],
          watchouts: [
            'Dicke Vordersitzlehnen kosten im Fond spürbar Knieraum hinter großen Fahrern.',
            'Abfallende Dachlinie lässt hinten weniger Luft über dem Kopf als bei Golf VII oder Cee’d.'
          ],
          beforeYouBuy: [
            'Fahrersitz passend einstellen und direkt dahinter den eigenen Knieraum im Fond testen.',
            'Bei großen Reboard-Kindersitzen Einbauwinkel und Türöffnung vorab ausprobieren.'
          ]
        },
        ru: {
          headline: 'Удобное место водителя — но сзади теснее, чем в Golf VII и Civic',
          strengths: [
            'Просторный передний ряд и удачный профиль кресел снижают усталость в дальних поездках.',
            'Два стандартных крепления ISOFIX сзади подходят для большинства детских кресел.'
          ],
          watchouts: [
            'Массивные передние кресла отнимают заметный запас пространства для коленей пассажиров второго ряда.',
            'Покатая крыша уменьшает запас над головой сзади по сравнению с более квадратным Golf VII.'
          ],
          beforeYouBuy: [
            'Настройте водительское кресло под свой рост и сядьте «сам за собой», чтобы оценить запас для ног.',
            'При использовании крупного детского кресла против хода проверьте, хватает ли места впереди.'
          ]
        }
      },
      interiorBootSpace: {
        en: {
          headline: 'Deep 384 L Hatch Boot (Shrinks to 261 L in E-Tech Plug-In Hybrid)',
          strengths: [
            '384 L everyday luggage space holds two large suitcases easily on standard petrol and diesel versions.',
            '60/40 split rear seats expand capacity to 1,247 L for weekend DIY hauls.'
          ],
          watchouts: [
            'High bumper sill requires lifting heavy crates noticeably higher than in low-lip wagons.',
            'E-Tech PHEV packs its 9.8 kWh HV battery under the floor, cutting boot space sharply to 261 L.'
          ],
          beforeYouBuy: [
            'Check beneath the boot carpet for the spare wheel, Bose subwoofer, or PHEV charging-cable compartment.',
            'Confirm both 60/40 backrest latches release cleanly and the luggage cover strings remain intact.'
          ]
        },
        de: {
          headline: 'Tiefe 384 L Kofferraum (beim E-Tech PHEV auf 261 L geschrumpft)',
          strengths: [
            '384 Liter Normvolumen schlucken im Alltag bei Benzinern und Dieseln mühelos zwei große Koffer.',
            'Mit umgeklappter 60/40-Lehne wachsen die Reserven auf bis zu 1.247 Liter.'
          ],
          watchouts: [
            'Hohe Ladekante verlangt kräftigeres Anheben schwerer Wasserkisten und Kinderwagen.',
            'Im E-Tech PHEV reduziert der Hochvoltakku das Kofferraumvolumen deutlich auf nur 261 Liter.'
          ],
          beforeYouBuy: [
            'Unter dem Ladeboden nach Notrad, Reparaturset, Bose-Subwoofer oder Ladekabeltasche schauen.',
            'Beide 60/40-Lehnenentriegelungen sowie Haltebänder der Hutablage auf Defekte prüfen.'
          ]
        },
        ru: {
          headline: 'Глубокий багажник 384 л (в гибриде E-Tech уменьшен до 261 л)',
          strengths: [
            'Базовый объём 384 л в бензиновых и дизельных версиях легко вмещает два крупных чемодана.',
            'Спинка 60/40 увеличивает объём до 1 247 л для перевозки длинномеров.'
          ],
          watchouts: [
            'Высокий бортик заднего бампера затрудняет погрузку тяжёлых колясок и чемоданов.',
            'В гибриде E-Tech PHEV тяговая батарея под полом сокращает багажник до скромных 261 л.'
          ],
          beforeYouBuy: [
            'Поднимите фальшпол, чтобы проверить комплектацию (запаска, ремкомплект, сабвуфер Bose или отсек для кабеля).',
            'Проверьте защёлки складывания спинки 60/40 и целостность креплений задней полки.'
          ]
        }
      },
      payloadTowing: {
        en: {
          headline: '510 kg Payload & Up to 1,700 kg Braked Towing (PHEV Drops to 750 kg)',
          strengths: [
            'Strong 510 kg payload and 80 kg roof rating easily carry holiday luggage boxes and bikes.',
            'TCe 140/160, 1.6 dCi, and GT models pull up to 1,650–1,700 kg braked — class-leading for a hatchback.'
          ],
          watchouts: [
            'E-Tech PHEV drops approved braked towing to just 750 kg and payload to 450 kg.',
            'Entry 1.6 SCe naturally aspirated petrol is limited to 1,200 kg braked.'
          ],
          beforeYouBuy: [
            'Verify exact braked towing limit on the registration card if a detachable towbar is fitted.',
            'Check rear torsion-beam springs for sagging or cracked coils on ex-towing vehicles.'
          ]
        },
        de: {
          headline: '510 kg Zuladung & bis zu 1.700 kg Anhängelast (PHEV nur 750 kg)',
          strengths: [
            'Kräftige 510 kg Zuladung und 80 kg Dachlast tragen Dachboxen und Urlaubsgepäck souverän.',
            'TCe 140/160, 1.6 dCi und GT ziehen bis zu 1.650–1.700 kg — Spitzenwert für einen Kompaktwagen.'
          ],
          watchouts: [
            'Beim E-Tech PHEV sinkt die gebremste Anhängelast drastisch auf 750 kg (Zuladung 450 kg).',
            'Der Einstiegs-Sauger 1.6 SCe darf maximal 1.200 kg an den Haken nehmen.'
          ],
          beforeYouBuy: [
            'Bei montierter Anhängerkupplung exakte Zuglast im Schein prüfen und auf Kupplungs- bzw. EDC-Verhalten unter Last achten.',
            'Hintere Federn bei ehemaligen Zugfahrzeugen auf Bruch oder Ermüdung kontrollieren.'
          ]
        },
        ru: {
          headline: 'Грузоподъёмность 510 кг и прицеп до 1 700 кг (гибрид E-Tech — 750 кг)',
          strengths: [
            'Запас 510 кг полезной нагрузки и 80 кг на крышу уверенно выдерживают автобокс и семейный багаж.',
            'Версии TCe 140/160, 1.6 dCi и GT тянут до 1 650–1 700 кг — один из лучших показателей в C-классе.'
          ],
          watchouts: [
            'Плагин-гибрид E-Tech ограничен всего 750 кг для прицепа и 450 кг полезной нагрузки.',
            'Базовый атмосферник 1.6 SCe допускает буксировку до 1 200 кг.'
          ],
          beforeYouBuy: [
            'Если установлен фаркоп, сверьте допустимую массу прицепа в СТС/ПТС и проверьте сцепление или EDC в горку.',
            'Осмотрите задние пружины на отсутствие просадки и сломанных витков.'
          ]
        }
      },
      handlingAgility: {
        en: {
          headline: 'Safe Understeer Balance on Standard Cars — GT 4Control Steers Like It’s on Rails',
          strengths: [
            'Predictable, safe front-drive chassis with light city steering in Comfort/Neutral modes.',
            'GT versions equip active 4Control rear-wheel steering, darting cleanly into corners with uncanny agility.'
          ],
          watchouts: [
            'Standard models exhibit noticeable body roll and light, detached steering feel compared to a Focus or Golf.',
            'GT 4Control rear steering actuators and tie-rod ends cost noticeably more to service past 120,000 km.'
          ],
          beforeYouBuy: [
            'On GT models, turn slowly in a tight parking lot to ensure rear wheels pivot smoothly with zero clunks or warning lights.',
            'Test straight-line steering tracking at 100 km/h and inspect front wishbone ball-joint play.'
          ]
        },
        de: {
          headline: 'Sichere Serien-Abstimmung — GT mit 4Control-Allradlenkung fährt extrem agil',
          strengths: [
            'Gutmütiges, sicheres Frontantriebs-Fahrverhalten mit leichter City-Lenkung im Komfort-Modus.',
            'Die GT-Version lenkt die Hinterräder per 4Control aktiv mit und glänzt durch faszinierende Einlenk-Agilität.'
          ],
          watchouts: [
            'Normale Modelle neigen sich in flotten Kurven stärker und lenken gefühlsärmer als ein Golf oder Focus.',
            'Spurstangen und Aktuator der 4Control-Hinterachslenkung beim GT verursachen ab 120 Tkm Zusatzkosten.'
          ],
          beforeYouBuy: [
            'Beim GT im Parkhaus bei Schrittgeschwindigkeit testen, ob die Hinterräder geräuschlos und ohne Warnmeldung mitlenken.',
            'Geradeauslauf bei 100 km/h prüfen und vordere Traggelenke sowie Koppelstangen abhören.'
          ]
        },
        ru: {
          headline: 'Спокойное шасси в стандарте — а версия GT с 4Control заходит в повороты как по рельсам',
          strengths: [
            'Понятная и безопасная управляемость на обычных версиях с лёгким городским рулём.',
            'Модели GT с подруливающей задней осью 4Control невероятно цепко и быстро ввинчиваются в любой поворот.'
          ],
          watchouts: [
            'Стандартные хэтчбеки сильнее кренятся и дают меньше обратной связи на руле, чем Ford Focus или Golf.',
            'Актуатор и тяги задней подруливающей оси 4Control на GT после 120 тыс. км требуют недешёвого обслуживания.'
          ],
          beforeYouBuy: [
            'На GT медленно покрутите руль на парковке, проверяя плавный поворот задних колёс без стуков и ошибок.',
            'Проверьте курсовую устойчивость по прямой на 100 км/ч и отсутствие люфтов в передних рычагах.'
          ]
        }
      },
      brakingPerformance: {
        en: {
          headline: 'Strong 4-Wheel Discs (~35.4 m) — GT Upgrades Front Rotors to 320 mm',
          strengths: [
            'Confident ~35.4 m 100–0 stopping distances on standard models (34.6 m on GT 320 mm fronts).',
            'Electric parking brake integrates hill-hold smoothly in traffic.'
          ],
          watchouts: [
            'Electronic parking-brake motor housings on rear calipers can seize or crack from winter salt after 6+ years.',
            'E-Tech PHEV regenerative braking leaves rear brake discs prone to surface rust unless exercised weekly.'
          ],
          beforeYouBuy: [
            'Apply and release the electric parking brake several times while listening for smooth, symmetrical caliper motor whine.',
            'Inspect rear brake disc surfaces for deep rust grooves from light use.'
          ]
        },
        de: {
          headline: 'Kräftige 4× Scheibenbremsen (~35,4 m) — GT mit 320-mm-Anlage vorn',
          strengths: [
            'Kurze Bremswege (~35,4 m Serie, ~34,6 m beim GT mit 320-mm-Scheiben vorn).',
            'Elektrische Parkbremse arbeitet im Stadtverkehr sauber mit Auto-Hold-Funktion.'
          ],
          watchouts: [
            'Stellmotoren der elektrischen Parkbremse an den hinteren Sätteln können nach 6+ Wintern schwergängig werden.',
            'Beim E-Tech PHEV setzen hintere Bremsscheiben durch häufiges Rekuperieren gern Rostringe an.'
          ],
          beforeYouBuy: [
            'Elektrische Parkbremse mehrfach anziehen und lösen — beide Motoren müssen gleichmäßig und ohne Quietschen arbeiten.',
            'Hintere Bremsscheiben auf ein sauberes Tragbild ohne verrostete Ränder prüfen.'
          ]
        },
        ru: {
          headline: 'Эффективные дисковые тормоза (~35,4 м) — у GT усиленные диски 320 мм',
          strengths: [
            'Уверенное замедление со 100 км/ч (~35,4 м в базе и ~34,6 м на GT с передними дисками 320 мм).',
            'Электроручник удобно работает в паре с системой удержания на подъёме.'
          ],
          watchouts: [
            'Моторчики электроручника на задних суппортах со временем закисают от влаги и зимних реагентов.',
            'На гибриде E-Tech из-за частой рекуперации задние диски быстрее покрываются коррозией.'
          ],
          beforeYouBuy: [
            'Несколько раз включите и снимите электроручник — привод обоих задних суппортов должен работать тихо и синхронно.',
            'Осмотрите рабочие поверхности задних дисков на отсутствие глубоких ржавых борозд.'
          ]
        }
      }
    },
    dossierGroups: {
      'bfb-chassis': [
        'buildQualityRust', 'electronicsReliability', 'rideNoiseComfort',
        'interiorQualityFeatures', 'visibilityManeuverability', 'safetyProtection',
        'passengerSpaceErgonomics', 'interiorBootSpace', 'payloadTowing',
        'handlingAgility', 'brakingPerformance'
      ]
    },

    sharedGearboxes: {
      '5-mt': {
        category: 'manual',
        label: { en: '5-Speed Manual', de: '5-Gang-Schaltgetriebe', ru: '5-ст. Механика' },
        shortLabel: { en: '5-MT', de: '5-Gang', ru: '5-МКПП' },
        subLabel: { en: 'Renault JR5 · 5-Speed Manual', de: 'Renault JR5 · 5-Gang-Schaltgetriebe', ru: 'Renault JR5 · 5-ст. МКПП' },
        specOverrides: { gearbox: '@manual5', clutchDmf: '@singleClutch' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Renault JR5 5-Speed Manual', de: 'Renault JR5 5-Gang-Schaltgetriebe', ru: '5-ст. МКПП Renault JR5' } },
                { k: 'gearsStages', v: { en: '5 Forward + Reverse (Single-Mass)', de: '5 Vorwärtsgänge + Rückwärts (EMS)', ru: '5 вперёд + задняя (без ДММ)' } },
                { k: 'fluidService', v: { en: '75W-80 GL-4+ Gear Oil (~100,000 km)', de: '75W-80 GL-4+ Getriebeöl (~100.000 km)', ru: 'Масло 75W-80 GL-4+ (~100 тыс. км)' } }
              ],
              note: {
                en: 'Simple 5-speed manual paired exclusively with the 1.6 SCe naturally aspirated petrol; lacks a 6th cruising gear so highway revs sit high.',
                de: 'Schlichtes 5-Gang-Getriebe ausschließlich für den 1.6 SCe Saugmotor; ohne 6. Gang auf der Autobahn hörbar hochtourig.',
                ru: 'Простая 5-ступенчатая механика только для атмосферника 1.6 SCe; без 6-й передачи обороты на трассе повышены.'
              }
            }
          }
        }
      },
      '6-mt-sc': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'Renault TL4 · 6-Speed Manual', de: 'Renault TL4 · 6-Gang-Schaltgetriebe', ru: 'Renault TL4 · 6-ст. МКПП' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@singleClutch' }
      },
      '6-mt-dmf': {
        category: 'manual',
        label: { en: '6-Speed Manual (DMF)', de: '6-Gang-Schaltgetriebe (ZMS)', ru: '6-ст. Механика (ДММ)' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'Renault TL4 / ND4 · 6-Speed Manual + DMF', de: 'Renault TL4 / ND4 · 6-Gang + ZMS', ru: 'Renault TL4 / ND4 · 6-ст. МКПП + ДММ' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Renault TL4 / ND4 High-Torque 6-Speed Manual', de: 'Renault TL4 / ND4 6-Gang-Schaltgetriebe (Diesel)', ru: 'Усиленная 6-ст. МКПП Renault TL4 / ND4' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (Dual-Mass Flywheel)', de: '6 Vorwärtsgänge + Rückwärts (ZMS)', ru: '6 вперёд + задняя (с ДММ)' } },
                { k: 'fluidService', v: { en: '75W GL-4+ Gear Oil (~100,000–120,000 km)', de: '75W GL-4+ Getriebeöl (~100.000–120.000 km)', ru: 'Масло 75W GL-4+ (~100–120 тыс. км)' } }
              ],
              note: {
                en: 'Proven diesel manual pairing with Dual-Mass Flywheel; concentric hydraulic slave cylinder inside bellhousing means replacing it whenever the clutch comes out.',
                de: 'Bewährte Diesel-Schaltbox mit Zweimassenschwungrad; Zentralausrücker beim Kupplungstausch stets miterneuern.',
                ru: 'Проверенная дизельная механика с ДММ; при замене сцепления обязательно меняйте внутренний выжимной подшипник-цилиндр.'
              }
            },
            clutchDmf: '@clutchDmf'
          }
        }
      },
      '6-edc-dry': {
        category: 'automatic',
        label: { en: '6-Speed Dry EDC Auto', de: '6-Gang Trocken-EDC Automatik', ru: '6-ст. Сухой робот EDC' },
        shortLabel: { en: '6-EDC', de: '6-EDC', ru: '6-EDC' },
        subLabel: { en: 'Getrag DC4 · 6-Speed Dry EDC', de: 'Getrag DC4 · 6-Gang Trocken-EDC', ru: 'Getrag DC4 · 6-ст. Сухой EDC' },
        specOverrides: {
          gearbox: { en: '6-Speed Dry EDC (Automatic)', de: '6-Gang Trocken-EDC (Automatik)', ru: '6-ст. Сухой EDC (Автомат)' },
          clutchDmf: '@dualClutchDry'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Getrag 6DCT250 (DC4) 6-Speed Dry Dual-Clutch', de: 'Getrag 6DCT250 (DC4) 6-Gang Trocken-DKG', ru: '6-ст. сухой робот Getrag 6DCT250 (DC4)' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (Electromechanical)', de: '6 Vorwärtsgänge + Rückwärts (Elektromechanisch)', ru: '6 вперёд + задняя (электроприводы)' } },
                { k: 'fluidService', v: { en: 'Gear Oil (~80,000–100,000 km) + Dry Clutches', de: 'Getriebeöl (~80–100 Tkm) + Trockenkupplung', ru: 'Масло редуктора (~80–100 тыс. км) + сухое сцепл.' } }
              ],
              note: {
                en: 'Dry dual-clutch automatic paired with pre-2018 1.5 dCi 110; smooth on highways, but urban stop-and-go wears twin clutches and TCM computer.',
                de: 'Trocken-Doppelkuppler beim frühen 1.5 dCi 110; harmonisch auf Langstrecken, im Stadtstau aber empfindlich bei Kupplung und Getriebesteuergerät.',
                ru: 'Сухой робот раннего 1.5 dCi 110; экономичен на трассе, но в пробках изнашивает двойное сцепление и электронный блок TCM.'
              }
            },
            clutchDmf: {
              specs: [
                { k: 'clutchType', v: { en: 'Dry Dual-Clutch Pack (No Oil Bath)', de: 'Trockenes Doppelkupplungspaket', ru: 'Сухое двойное сцепление' } },
                { k: 'lifespan', v: { en: '120,000–170,000 km (Traffic-Dependent)', de: '120.000–170.000 km (Stauabhängig)', ru: '120–170 тыс. км (зависит от пробок)' } }
              ],
              note: {
                en: 'Replacing the dry clutch kit plus forks or DC4 control module easily runs €1,300–€2,100.',
                de: 'Kupplungssatz inklusive Gabeln oder Getriebesteuergerät kostet ca. 1.300–2.100 €.',
                ru: 'Замена сухого комплекта сцепления с вилками или блоком TCM обходится в €1 300–2 100.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 6.6,
            badges: {
              en: ['6-Speed Dry EDC (DC4)', 'Check Urban Creep & TCM'],
              de: ['6-Gang Trocken-EDC', 'Stau-Ruckeln & TCM prüfen'],
              ru: ['Сухой 6-EDC (DC4)', 'Проверить рывки и блок TCM']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Early Dry 6-Speed EDC — Smooth at Cruise, Vulnerable in Urban Stop-and-Go',
            strengths: [
              'Quick-shifting convenience paired efficiently with the frugal 1.5 dCi 110 diesel.',
              'Avoids hydraulic pump leaks by using electromechanical shift forks.'
            ],
            watchouts: [
              'City creeping heats the dry clutch pack and wears clutch forks/TCM module over 110,000–160,000 km.',
              'Replacement dry dual-clutch pack and TCM control unit cost €1,300–€2,100.'
            ],
            beforeYouBuy: [
              'Warm the gearbox fully for 15 minutes, then test slow incline creep for judder or clutch slip.',
              'Confirm crisp reverse engagement and clean shifts across all odd (1-3-5) and even (2-4-6) gears.'
            ]
          },
          de: {
            headline: 'Trockenes 6-Gang-EDC — Sparsam über Land, im Stau aber verschleißfreudiger',
            strengths: [
              'Schnelle Gangwechsel und harmonische Abstimmung auf den sparsamen 1.5 dCi 110.',
              'Verzichtet auf Hochdruck-Hydraulik im Kupplungsaktuator.'
            ],
            watchouts: [
              'Zäher Stadtverkehr belastet Trockenkupplung, Schaltgabeln und Getriebesteuergerät ab 110.000 km stark.',
              'Reparaturen am Kupplungssatz oder TCM-Steuergerät kosten schnell 1.300–2.100 €.'
            ],
            beforeYouBuy: [
              'Getriebe richtig warmfahren und beim langsamen Anfahren bergauf genau auf Rupfen achten.',
              'Rückwärtsgang sowie alle geraden und ungeraden Gänge ohne Verzögerung oder Fehlerlampe testen.'
            ]
          },
          ru: {
            headline: 'Сухой 6-EDC (DC4) — хорош на трассе, но уязвим в городских пробках',
            strengths: [
              'Экономичная настройка в паре с тяговитым дизелем 1.5 dCi 110.',
              'Электромеханический привод без утечек гидрожидкости.'
            ],
            watchouts: [
              'Пробки ускоряют износ сухого блока сцеплений, вилок и платы управления TCM к 110–160 тыс. км.',
              'Восстановление сцепления или замена блока TCM стоит порядка €1 300–2 100.'
            ],
            beforeYouBuy: [
              'Прогрейте авто 15 минут и проверьте плавность трогания в горку без рывков и вибраций.',
              'Убедитесь в чётком включении заднего хода и отсутствии провалов на нечётных и чётных передачах.'
            ]
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' },
              action: { en: 'Refresh DC4 gearcase oil & run clutch touchpoint calibration', de: 'DC4-Getriebeöl wechseln & Kupplungspunkte anlernen', ru: 'Замена масла редуктора DC4 и адаптация сцеплений' },
              cost: '€170–€260'
            }
          ],
          critical: [
            {
              when: { en: '115,000–170,000 km', de: '115.000–170.000 km', ru: '115–170 тыс. км' },
              action: { en: 'Dry dual-clutch pack, shift forks & TCM module repair', de: 'Trockenkupplungssatz, Schaltgabeln / TCM-Steuergerät', ru: 'Замена сухого сцепления, вилок или блока TCM' },
              cost: '€1,300–€2,100',
              risk: { en: 'Loss of odd/even gears or severe launch shudder', de: 'Ausfall einer Ganggruppe oder starkes Anfahrrupfen', ru: 'Пропажа ряда передач или сильные рывки' },
              damage: '€2,200–€3,100'
            }
          ]
        }
      },
      '6-edc-wet': {
        category: 'automatic',
        label: { en: '6-Speed Wet EDC Auto', de: '6-Gang Nass-EDC Automatik', ru: '6-ст. Мокрый робот EDC' },
        shortLabel: { en: '6-EDC Wet', de: '6-EDC Nass', ru: '6-EDC Мокр.' },
        subLabel: { en: 'Getrag DW6 · 6-Speed Wet EDC', de: 'Getrag DW6 · 6-Gang Nass-EDC', ru: 'Getrag DW6 · 6-ст. Мокрый EDC' },
        specOverrides: {
          gearbox: { en: '6-Speed Wet EDC (Automatic)', de: '6-Gang Nass-EDC (Automatik)', ru: '6-ст. Мокрый EDC (Автомат)' },
          clutchDmf: '@dualClutchWet'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Getrag 6DCT450 (DW6) 6-Speed Wet Dual-Clutch', de: 'Getrag 6DCT450 (DW6) 6-Gang Nass-DKG', ru: '6-ст. мокрый робот Getrag 6DCT450 (DW6)' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (Oil-Cooled Clutches)', de: '6 Vorwärtsgänge + Rückwärts (Ölbadkupplung)', ru: '6 вперёд + задняя (масляная ванна)' } },
                { k: 'fluidService', v: { en: 'Wet DCT Fluid + Filter (~60,000 km Strict)', de: 'Nass-DKG-Öl + Filter (strikt alle 60.000 km)', ru: 'Масло и фильтр DCT (строго каждые 60 тыс. км)' } }
              ],
              note: {
                en: 'Heavy-duty wet-clutch dual-clutch fitted to the 380 Nm GT dCi 165; handles high diesel torque cleanly as long as oil & filter are refreshed every 60,000 km.',
                de: 'Kräftiges Nasskupplungs-DKG für den 380-Nm-GT-dCi-165; hält hohes Drehmoment bei strikten 60.000-km-Ölwechseln gut aus.',
                ru: 'Усиленный мокрый робот для тяговитого GT dCi 165 (380 Н·м); надёжно переваривает момент при замене масла раз в 60 тыс. км.'
              }
            },
            clutchDmf: '@dualClutchWet'
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.8,
            badges: {
              en: ['Heavy-Duty Wet 6-EDC', '60k km Oil Service Strict'],
              de: ['Starkes Nass-6-EDC', '60-Tkm-Ölwechsel Pflicht'],
              ru: ['Мокрый 6-EDC (450 Н·м)', 'Масло строго раз в 60 т. км']
            }
          }
        },
        dossier: {
          en: {
            headline: 'High-Torque Wet 6-Speed EDC (GT dCi) — Strictly Verify 60,000 km Oil History',
            strengths: [
              'Oil-cooled twin clutches handle 380 Nm twin-turbo diesel torque far better than dry EDC boxes.',
              'Paddle-shift responsiveness pairs cleanly with the GT’s 4Control sport chassis.'
            ],
            watchouts: [
              'Neglected oil beyond 60,000 km clogs mechatronic solenoids and wears damper plastic retainers.',
              'Fluid + external filter service adds €320–€460 every 60,000 km.'
            ],
            beforeYouBuy: [
              'Demand invoices showing DW6 wet-clutch oil and filter changes every 60,000 km.',
              'Test full-throttle kickdown and gentle low-speed crawl once hot for instant, thump-free engagement.'
            ]
          },
          de: {
            headline: 'Kräftiges Nass-6-EDC (GT dCi) — Lückenloser 60.000-km-Ölservice entscheidend',
            strengths: [
              'Ölgekühlte Doppelkupplung verkraftet das 380-Nm-Biturbo-Drehmoment im Alltag problemlos.',
              'Schnelle Schaltwippen passen hervorragend zum sportlichen 4Control-GT-Fahrwerk.'
            ],
            watchouts: [
              'Versäumte 60.000-km-Ölwechsel setzen Mechatronik-Ventile und Dämpferfedern zu.',
              'Regelmäßiger Nass-EDC-Ölservice samt Filter kostet alle 60.000 km ca. 320–460 €.'
            ],
            beforeYouBuy: [
              'Belege für regelmäßige 60.000-km-Öl- und Filterwechsel zwingend kontrollieren.',
              'Warm sowohl sanftes Rangieren als auch Kickdown ohne Schaltschläge testen.'
            ]
          },
          ru: {
            headline: 'Усиленный мокрый 6-EDC (GT dCi) — строго проверяйте замену масла раз в 60 тыс. км',
            strengths: [
              'Сцепление в масляной ванне спокойно держит 380 Н·м битурбо-дизеля без перегрева в пробках.',
              'Быстрые отклики на подрулевые лепестки отлично дополняют шасси GT.'
            ],
            watchouts: [
              'Экономия на замене масла (регламент 60 тыс. км) быстро забивает соленоиды мехатроника и изнашивает демпфер.',
              'Обслуживание с фильтром обходится в €320–460 каждые 60 тыс. км.'
            ],
            beforeYouBuy: [
              'Требуйте заказ-наряды на замену масла и внешнего фильтра 6-EDC каждые 60 тыс. км.',
              'На прогретой машине проверьте плавность маневрирования в парковке и резкий кикдаун.'
            ]
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: 'Every 60,000 km', de: 'Alle 60.000 km', ru: 'Каждые 60 000 км' },
              action: { en: 'Wet DW6 dual-clutch fluid & external filter service', de: 'Nass-EDC-Öl & Außenfilter wechseln', ru: 'Замена масла и внешнего фильтра мокрого 6-EDC' },
              cost: '€320–€460'
            }
          ],
          critical: [
            {
              when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' },
              action: { en: 'DW6 mechatronic solenoid / clutch damper overhaul', de: 'DW6-Mechatronikventile / Kupplungsdämpfer überholen', ru: 'Ревизия мехатроника DW6 и демпфера сцепления' },
              cost: '€1,100–€1,850',
              risk: { en: 'Harsh shifts, pressure loss, or limp mode', de: 'Harte Schaltstöße, Druckverlust oder Notlauf', ru: 'Жёсткие пинки, потеря давления или авар. режим' },
              damage: '€2,400–€3,500'
            }
          ]
        }
      },
      '7-edc': {
        category: 'automatic',
        label: { en: '7-Speed Wet EDC Auto', de: '7-Gang Nass-EDC Automatik', ru: '7-ст. Мокрый робот EDC' },
        shortLabel: { en: '7-EDC', de: '7-EDC', ru: '7-EDC' },
        subLabel: { en: 'Getrag 7DCT300 · 7-Speed Wet EDC', de: 'Getrag 7DCT300 · 7-Gang Nass-EDC', ru: 'Getrag 7DCT300 · 7-ст. Мокрый EDC' },
        specOverrides: {
          gearbox: { en: '7-Speed Wet EDC (Automatic)', de: '7-Gang Nass-EDC (Automatik)', ru: '7-ст. Мокрый EDC (Автомат)' },
          clutchDmf: '@dualClutchWet'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Getrag 7DCT300 7-Speed Wet Dual-Clutch', de: 'Getrag 7DCT300 7-Gang Nass-DKG', ru: '7-ст. мокрый робот Getrag 7DCT300' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (Dual-Pump Hydraulic)', de: '7 Vorwärtsgänge + Rückwärts (Ölbadkupplung)', ru: '7 вперёд + задняя (мокрое сцепление)' } },
                { k: 'fluidService', v: { en: 'Pentosin FFL-7A Wet DCT Oil (~60–80,000 km)', de: 'Pentosin FFL-7A Nass-DKG-Öl (~60–80.000 km)', ru: 'Масло FFL-7A (~60–80 тыс. км)' } }
              ],
              note: {
                en: 'Modern wet-clutch 7-speed unit shared with Mercedes & BMW compacts; check early 2016–2018 units for clutch whine or software shift calibration.',
                de: 'Modernes 7-Gang-Nasskupplungsgetriebe (auch bei Mercedes/BMW im Einsatz); bei frühen 2016–2018ern auf Pfeifgeräusche und Software-Stand achten.',
                ru: 'Современный 7-ступенчатый мокрый робот (также ставился на Mercedes и BMW); на ранних 2016–2018 гг. проверяйте прошивку и подвывание.'
              }
            },
            clutchDmf: '@dualClutchWet'
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.7,
            badges: {
              en: ['7-Speed Wet EDC (7DCT300)', '60–80k km Oil Service'],
              de: ['7-Gang Nass-EDC (7DCT300)', 'Ölservice alle 60–80 Tkm'],
              ru: ['Мокрый 7-EDC (7DCT300)', 'Замена масла 60–80 т. км']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Snappy 7-Speed Wet EDC — Far Better Than Dry Clutches, Needs 60–80k Fluid Care',
            strengths: [
              'Oil-cooled wet twin clutches resist overheating in city traffic far better than dry dual-clutch units.',
              'Crisp 7-speed gear spacing keeps motorway cruising quiet and gives 1.3 TCe / Blue dCi brisk overtaking.'
            ],
            watchouts: [
              'Early 2016–2018 GT 205 boxes suffered audible clutch-pack whine ("whoop") until revised clutches and firmware arrived.',
              'Renault marks fluid "long-life", yet independent specialists strongly advise fresh oil every 60,000–80,000 km.'
            ],
            beforeYouBuy: [
              'Accelerate gently from standstill and shift 1st–2nd–3rd with windows down to rule out a brief clutch "whoop" noise.',
              'Verify smooth launch-control or brisk upshifts on GT models without harsh downshift clunks.'
            ]
          },
          de: {
            headline: 'Flinkes 7-Gang Nass-EDC — Viel robuster als Trockenkuppler bei 60–80 Tkm Ölpflege',
            strengths: [
              'Ölgekühlte Kupplungen vertragen Stop-and-Go deutlich besser als trockene Doppelkupplungsgetriebe.',
              'Sieben eng gestufte Gänge halten Drehzahl und Verbrauch auf der Autobahn niedrig.'
            ],
            watchouts: [
              'Frühe 2016–2018er Modelle (besonders GT 205) zeigten teils ein kurzes Pfeifgeräusch beim Einkuppeln vor Software-/Kupplungsupdate.',
              'Trotz Werksangabe raten Getriebespezialisten zwingend zum Ölwechsel alle 60.000–80.000 km.'
            ],
            beforeYouBuy: [
              'Bei geöffnetem Fenster sanft durch die Gänge 1–2–3 beschleunigen und auf kurzes Kupplungs-Pfeifen achten.',
              'Warmgefahren zügige Gangwechsel und weiches Herunterschalten an der Ampel testen.'
            ]
          },
          ru: {
            headline: 'Быстрый мокрый 7-EDC — надёжнее сухих роботов, требует замены масла раз в 60–80 тыс. км',
            strengths: [
              'Масляное охлаждение сцеплений уверенно защищает от перегрева в городских пробках.',
              'Семь передач обеспечивают экономичный ход на трассе и быстрый разгон.'
            ],
            watchouts: [
              'На ранних машинах 2016–2018 гг. (особенно GT 205) встречалось подвывание при смыкании сцепления до обновления ПО и пакета.',
              'Вопреки «пожизненному» регламенту масло нужно менять каждые 60–80 тыс. км.'
            ],
            beforeYouBuy: [
              'С открытым окном плавно разгонитесь с 1-й по 3-ю передачу — не должно быть короткого «ухающего» свиста.',
              'Проверьте мягкость переключений вниз при торможении перед светофором.'
            ]
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' },
              action: { en: 'Getrag 7DCT300 wet-clutch oil change & software check', de: 'Getrag 7DCT300 Getriebeöl-Wechsel & Software-Check', ru: 'Замена масла 7DCT300 и проверка прошивки' },
              cost: '€260–€390'
            }
          ],
          critical: [
            {
              when: { en: '130,000–190,000 km', de: '130.000–190.000 km', ru: '130–190 тыс. км' },
              action: { en: '7DCT300 wet clutch pack or electrohydraulic actuator repair', de: '7DCT300-Kupplungspaket oder Mechatronik-Aktuator erneuern', ru: 'Замена блока мокрых сцеплений или гидроблока 7DCT300' },
              cost: '€1,200–€2,100',
              risk: { en: 'Clutch slip, limp mode, or overheating fault', de: 'Kupplungsschlupf, Notlauf oder Überhitzungsmeldung', ru: 'Пробуксовка, аварийный режим или перегрев' },
              damage: '€2,400–€3,500'
            }
          ]
        }
      },
      'etech-multimode': {
        category: 'automatic',
        label: { en: 'E-Tech Multimode Auto', de: 'E-Tech Multimode-Automatik', ru: 'Мультимодальная E-Tech' },
        shortLabel: { en: 'E-Tech', de: 'E-Tech', ru: 'E-Tech' },
        subLabel: { en: 'Renault DB35 · Clutchless Dog-Box Auto', de: 'Renault DB35 · Klauen-Hybridgetriebe', ru: 'Renault DB35 · Бессцепная E-Tech' },
        specOverrides: {
          gearbox: { en: 'Clutchless Multimode Hybrid (Auto)', de: 'Kupplungsloses Multimode-Getriebe (Auto)', ru: 'Бессцепная гибридная КПП E-Tech' },
          clutchDmf: '@noClutch'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Renault DB35 Clutchless Dog-Clutch Hybrid Box', de: 'Renault DB35 kupplungsloses Klauen-Hybridgetriebe', ru: 'Бессцепная кулачковая КПП Renault DB35' } },
                { k: 'gearsStages', v: { en: '4 ICE + 2 EV Ratios (Synchronized by HSG)', de: '4 Verbrenner- + 2 E-Gänge (ohne Kupplung)', ru: '4 ДВС + 2 электроступени (без синхронизаторов)' } },
                { k: 'fluidService', v: { en: 'ATF / Hybrid Gear Oil (~80,000 km Check)', de: 'Hybridgetriebeöl-Prüfung (~80.000 km)', ru: 'Контроль масла редуктора (~80 тыс. км)' } }
              ],
              note: {
                en: 'Ingenious F1-inspired gearbox with zero friction clutch or synchronizers; early 2020–2021 cars suffered software hesitation and input-shaft O-ring oil leaks.',
                de: 'Innovatives Klauengetriebe komplett ohne Reibungskupplung; frühe 2020–2021er zeigten teils Software-Ruckeln und O-Ring-Undichtigkeiten.',
                ru: 'Оригинальная кулачковая трансмиссия без сцепления; на ранних машинах 2020–2021 гг. встречались рывки ПО и течь уплотнителей вала.'
              }
            },
            clutchDmf: '@clutchNone'
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.1,
            badges: {
              en: ['Zero Friction Clutch', 'Check Firmware & Shaft Seals'],
              de: ['Ohne Reibungskupplung', 'Software & Dichtring prüfen'],
              ru: ['Без сцепления и ДММ', 'Проверить ПО и сальники']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Unique Clutchless E-Tech Dog-Box — Smooth EV Launches, Check Firmware & Seal Updates',
            strengths: [
              'Completely eliminates wear-prone friction clutches and Dual-Mass Flywheels.',
              'Always pulls away silently on the electric motor in town.'
            ],
            watchouts: [
              'Early 2020–2021 units can suffer O-ring shaft oil leaks into the electric motor or delayed downshift rev surges.',
              'High-voltage hybrid actuator repairs outside warranty require specialist diagnostics.'
            ],
            beforeYouBuy: [
              'Ask for dealership recall/update proof covering E-Tech gearbox software and input-shaft seal inspections.',
              'Test steep motorway overtakes at 80–110 km/h to verify smooth engine blending without awkward rev hang.'
            ]
          },
          de: {
            headline: 'Kupplungsloses E-Tech-Klauengetriebe — Software-Updates & Dichtheit prüfen',
            strengths: [
              'Komplett frei von Reibungskupplungen und Zweimassenschwungrädern.',
              'Startet im Stadtverkehr stets flüsterleise über den Haupt-Elektromotor.'
            ],
            watchouts: [
              'Frühe 2020–2021er Exemplare litten vereinzelt an Getriebe-Wellendichtring-Lecks oder spürbaren Drehzahlsprüngen beim Einkuppeln.',
              'Komplexe Hybrid-Aktuatorik erfordert außerhalb der Garantie geschulte Fachwerkstätten.'
            ],
            beforeYouBuy: [
              'Nachweise über alle aktuellen Renault-Software-Updates und Getriebe-Dichtheitsprüfungen erfragen.',
              'Bei 80–110 km/h kräftig beschleunigen, um harmonisches Zusammenspiel von E-Motor und Benziner zu testen.'
            ]
          },
          ru: {
            headline: 'Бессцепная КПП E-Tech — проверьте обновление ПО и герметичность сальников',
            strengths: [
              'Полностью лишена изнашивающегося сцепления и двухмассового маховика.',
              'Всегда мягко трогается на электротяге, переключая ступени без разрыва потока в городе.'
            ],
            watchouts: [
              'На ранних машинах 2020–2021 гг. бывали течи сальника вала в электромотор и задержки при резких переключениях.',
              'Сложная гибридная механика вне гарантии требует профильного сервиса.'
            ],
            beforeYouBuy: [
              'Запросите отметки дилера о проведённых обновлениях ПО КПП и проверке сальников вала.',
              'На скорости 80–110 км/ч нажмите газ для обгона и оцените плавность подключения бензинового мотора.'
            ]
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' },
              action: { en: 'Inspect dog-box actuator oil & check E-Tech shaft seal dryness', de: 'Hybridgetriebeöl prüfen & Wellendichtring auf Trockenheit checken', ru: 'Проверка масла гибридной КПП и сухости сальника вала' },
              cost: '€190–€310'
            }
          ],
          critical: [
            {
              when: { en: '90,000–160,000 km', de: '90.000–160.000 km', ru: '90–160 тыс. км' },
              action: { en: 'Input-shaft O-ring seal / HSG actuator repair', de: 'Eingangswellen-Dichtring / HSG-Aktuator instandsetzen', ru: 'Замена сальника входного вала или актуатора HSG' },
              cost: '€750–€1,650',
              risk: { en: 'Oil ingress contaminating hybrid electric motor', de: 'Öleintritt beschädigt E-Antriebsmodul', ru: 'Попадание масла выводит из строя электромотор' },
              damage: '€2,800–€4,500'
            }
          ]
        }
      }
    },

    engines: [
      {
        id: '1.6-sce-115',
        defaultGearboxId: '5-mt',
        gearboxes: [{ id: '5-mt', isDefault: true }],
        buyerFitGroup: 'na-petrol',
        dossierGroup: 'bfb-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 115,
        drivetrain: 'FWD',
        fullName: '2017 Renault Mégane IV 1.6 SCe 115',
        engineBadge: '1.6L SCe • 115 HP',
        engineSubLabel: {
          en: '1.6L Port-Injected Chain (01/2016–08/2018) • 5-MT • 156 Nm',
          de: '1.6L Ketten-Saugmotor (01/2016–08/2018) • 5-Gang • 156 Nm',
          ru: '1.6L цепной атмосферник (01/2016–08/2018) • 5-МКПП • 156 Н·м'
        },
        rarityLabel: { en: 'NO-TURBO PEACE', de: 'ROBUSTER SAUGER', ru: 'НАДЁЖНЫЙ БАЗОВЫЙ' },
        originalMsrp: { en: '€17,490 New', de: '17.490 € Neu', ru: '€17 490 новый' },
        estUsedPrice: '€8,200',
        perkLabel: { en: 'Nissan-Based Chain 1.6 • Zero Turbo or Intake Carbon • Low Upkeep', de: 'Robuster Nissan-Kettenmotor • Kein Turbo/Verkokung • Sehr günstig', ru: 'Надёжный мотор H4M (HR16DE) • Без турбины и нагара • Дешёвое ТО' },
        remarkablePositives: {
          en: [
            'Bulletproof port-injected 1.6L chain engine (no turbo)',
            'Simple 5-speed manual without dual-mass flywheel',
            '384 L boot and plush city suspension',
            'Soft-touch cabin and crisp 5-star Euro NCAP shell',
            'Cheapest routine service bills in the range'
          ],
          de: [
            'Unverwüstlicher 1.6L Ketten-Saugmotor mit Saugrohreinspritzung',
            'Schlichte 5-Gang-Box ohne teures Zweimassenschwungrad',
            '384-L-Kofferraum und sanfte Stadt-Federung',
            'Weiches Cockpit und starke 5-Sterne-Sicherheit',
            'Günstigste Wartungskosten im gesamten Mégane-Programm'
          ],
          ru: [
            'Неубиваемый цепной атмосферник H4M без турбины',
            'Простая 5-МКПП без дорогого двухмассового маховика',
            'Багажник 384 л и мягкая городская подвеска',
            'Приятный салон и 5 звёзд безопасности Euro NCAP',
            'Самые низкие расходы на обслуживание в линейке'
          ]
        },
        notableNegatives: {
          en: [
            '11.8 s sprint and 156 Nm need high revs',
            '5-speed manual drones past 120 km/h on highways',
            'Sold mostly in entry Life / Zen trim specs',
            'Tighter rear knee space than a Golf VII',
            '6.6–7.4 L/100km thirstier than 1.3 TCe'
          ],
          de: [
            '11,8 s Sprint und 156 Nm verlangen viel Drehzahl',
            'Fehlender 6. Gang sorgt ab 120 km/h für Drehzahllärm',
            'Meist nur in den schlichten Linien Life / Zen verkauft',
            'Knapperer Fond-Knieraum als im VW Golf VII',
            'Mit 6,6–7,4 L/100km durstiger als der 1.3 TCe'
          ],
          ru: [
            'Разгон 11,8 с и 156 Н·м требуют высоких оборотов',
            'Без 6-й передачи мотор шумит на трассе свыше 120 км/ч',
            'Обычно встречается только в простых версиях Life и Zen',
            'На заднем ряду теснее в ногах, чем в VW Golf VII',
            'Расход 6,6–7,4 л/100 км выше, чем у 1.3 TCe'
          ]
        },
        pillarScores: {
          performanceDynamics: 5.9,
          reliabilityQuality: 8.3,
          runningCostsTco: 8.2,
          comfortCabin: 7.6,
          spacePracticality: 6.8
        },
        specOverrides: {
          engineName: { en: '1.6L I4 SCe Petrol (Chain)', de: '1.6L Reihenvierzylinder SCe (Kette)', ru: '1.6L R4 SCe Бензин (Цепь)' },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          sprint0100: '11.8 s',
          topSpeed: '187 km/h',
          peakTorque: '156 Nm @ 4,000 rpm',
          passingPunch: { en: 'Linear · Revs High To Pass', de: 'Linear · Braucht hohe Drehzahl', ru: 'Линейная · Нужны обороты' },
          realWorldFuel: '6.6–7.4 L/100km',
          tankRange: '47 L (~670 km)',
          euroNorm: 'Euro 6 (Petrol)',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierVeryLow',
          valueRetention: '@retHigh',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 8.7,
            badges: { en: ['Proven Nissan-Derived Chain', 'Port Injection · Zero Turbo'], de: ['Bewährter Ketten-Sauger', 'Saugrohreinspritzung · Ohne Turbo'], ru: ['Цепной мотор H4M', 'Распред. впрыск без турбины'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L H4M (HR16DE) I4 SCe', de: '1.6L H4M (HR16DE) Reihenvierzylinder SCe', ru: '1.6L H4M (HR16DE) R4 SCe' } },
                  { k: 'engineCode', v: 'H4M · 1,598 cc' },
                  { k: 'displacement', v: '1,598 cc · I4 Port-Injected' },
                  { k: 'output', v: { en: '84 kW (115 HP)', de: '84 kW (115 PS)', ru: '84 кВт (115 л.с.)' } }
                ],
                note: {
                  en: 'Alliance Nissan HR16DE unit built in massive numbers; zero turbo or direct-injection carbon headaches, unlike the flawed 1.2 TCe.',
                  de: 'Bewährter Nissan-Allianzmotor ohne Turbo oder Direkteinspritz-Verkokung — das krasse Gegenteil zum anfälligen 1.2 TCe.',
                  ru: 'Проверенный миллионным тиражом мотор альянса (HR16DE) без турбины и проблемного прямого впрыска, в отличие от 1.2 TCe.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Ultra-Dependable Nissan-Derived 1.6 SCe — Ideal Stress-Free City Hatch',
                strengths: [
                  'Dual-injector port fueling washes intake valves clean and shrugs off cold short errands effortlessly.',
                  'Timing chain and simple non-turbo hardware comfortably surpass 250,000+ km with annual oil changes.'
                ],
                watchouts: [
                  'Valve clearances are non-hydraulic buckets; check if audible tapping appears past 120,000 km.',
                  'Minor thermostat housing seepage and noisy starter motor brushes crop up on higher-mileage city cars.'
                ],
                beforeYouBuy: [
                  'Listen to a stone-cold start for steady idle without prolonged tapping from mechanical tappets.',
                  'Check around the plastic thermostat housing on the gearbox side for dried coolant crust.',
                  'Run up to 110 km/h on a test drive to confirm you can live with higher 5-speed motorway revs.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km • 1–3 yrs', action: 'Annual oil change (12,000–15,000 km max) & filters', cost: '€150–€220', ifIgnored: 'Accelerated ring varnish on short hops', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '50,000–100,000 km • 4–7 yrs', action: 'Iridium spark plugs (manifold off), brake fluid & drive belt', cost: '€250–€380', ifIgnored: 'Misfires and cracked accessory belt', damageCost: '€900–€1,500' },
                  { tier: 'orange', km: '100,000–145,000 km • 7–9 yrs', action: 'Check valve clearances, throttle clean & 5-MT gear oil', cost: '€320–€520', ifIgnored: 'Noisy valvetrain or burnt exhaust valves', damageCost: '€1,400–€2,200' },
                  { tier: 'orange', km: '145,000–190,000 km • 9–12 yrs', action: 'Clutch kit + slave cylinder & thermostat housing', cost: '€640–€1,020', ifIgnored: 'Slave cylinder leak or coolant overheat', damageCost: '€1,400–€2,100' },
                  { tier: 'orange', km: '190,000–230,000 km • 12–14 yrs', action: 'Water pump, radiator hoses & front wishbones / links', cost: '€480–€780', ifIgnored: 'Coolant seepage or knocking front axle', damageCost: '€1,200–€1,900' },
                  { tier: 'yellow', km: '230,000–250,000+ km • 14–16+ yrs', action: 'Alternator brushes, engine mounts & timing chain check', cost: '€460–€750', ifIgnored: 'Charging failure or cabin vibration', damageCost: '€1,100–€1,700' }
                ]
              },
              de: {
                headline: 'Unkomplizierter 1.6 SCe Saugmotor — Sorgenfreier Stadt- und Pendler-Benziner',
                strengths: [
                  'Saugrohreinspritzung hält Einlassventile sauber und verträgt Kurzstrecken sowie Winter problemlos.',
                  'Ohne Turbo und Direkteinspritzung erreicht der Kettenmotor leicht über 250.000 km.'
                ],
                watchouts: [
                  'Mechanische Tassenstößel ohne Hydrostößel können jenseits von 120.000 km leichtes Tickern entwickeln.',
                  'Kunststoff-Thermostatgehäuse und Anlasser zählen zu den wenigen Alterungs-Schwachpunkten.'
                ],
                beforeYouBuy: [
                  'Kaltstart genau anhören: Gleichmäßiger Lauf ohne lautes Tickern oder metallisches Rasseln.',
                  'Kunststoff-Thermostatgehäuse an der Getriebeseite auf rosa/weiße Kühlmittelkrusten kontrollieren.',
                  'Kurz bis 110–120 km/h fahren, ob einem das Geräuschniveau des 5-Gang-Getriebes zusagt.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km • 1–3 J.', action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Filter', cost: '150–220 €', ifIgnored: 'Verklebte Kolbenringe auf Kurzstrecke', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km • 4–7 J.', action: 'Iridium-Zündkerzen (Brücke ab) & Keilriemen erneuern', cost: '250–380 €', ifIgnored: 'Zündaussetzer oder gerissener Rippenriemen', damageCost: '900–1.500 €' },
                  { tier: 'orange', km: '100.000–145.000 km • 7–9 J.', action: 'Ventilspiel prüfen, Drosselklappe reinigen & 5-MT-Öl', cost: '320–520 €', ifIgnored: 'Lauter Ventiltrieb oder verbrannte Ventile', damageCost: '1.400–2.200 €' },
                  { tier: 'orange', km: '145.000–190.000 km • 9–12 J.', action: 'Kupplung inkl. Zentralausrücker & Thermostatgehäuse', cost: '640–1.020 €', ifIgnored: 'Ausfall des Ausrückers oder Kühlmittelverlust', damageCost: '1.400–2.100 €' },
                  { tier: 'orange', km: '190.000–230.000 km • 12–14 J.', action: 'Wasserpumpe, Kühlschläuche & Koppelstangen/Querlenker', cost: '480–780 €', ifIgnored: 'Überhitzung oder Poltern an der Vorderachse', damageCost: '1.200–1.900 €' },
                  { tier: 'yellow', km: '230.000–250.000+ km • 14–16+ J.', action: 'Lichtmaschine, Motorlager & Steuerkette prüfen', cost: '460–750 €', ifIgnored: 'Ladeausfall oder starke Vibrationen', damageCost: '1.100–1.700 €' }
                ]
              },
              ru: {
                headline: 'Проверенный цепной 1.6 SCe без турбины — беспроблемный вариант для города',
                strengths: [
                  'Распределённый впрыск омывает клапаны и спокойно переносит короткие городские поездки зимой.',
                  'Отсутствие турбины и прямого впрыска позволяет пройти 250 000+ км без дорогих поломок.'
                ],
                watchouts: [
                  'Клапаны без гидрокомпенсаторов могут требовать проверки зазоров после 120–150 тыс. км.',
                  'Пластиковый корпус термостата и щётки стартера со временем требуют профилактики.'
                ],
                beforeYouBuy: [
                  'Послушайте холодный запуск на отсутствие постороннего цокота клапанов и звона цепи.',
                  'Осмотрите корпус термостата со стороны коробки передач на следы подтёков антифриза.',
                  'Разгонитесь до 110–120 км/ч и оцените, комфортен ли шум мотора на 5-й передаче.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км • 1–3 г.', action: 'Ежегодная замена масла (до 15 тыс. км) и фильтров', cost: '€150–€220', ifIgnored: 'Залегание колец на коротких поездках', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '50–100 тыс. км • 4–7 лет', action: 'Иридиевые свечи (со снятием коллектора) и ремень', cost: '€250–€380', ifIgnored: 'Пропуски зажигания или обрыв ремня', damageCost: '€900–€1 500' },
                  { tier: 'orange', km: '100–145 тыс. км • 7–9 лет', action: 'Контроль зазоров клапанов и замена масла 5-МКПП', cost: '€320–€520', ifIgnored: 'Стук клапанов или прогар выпуска', damageCost: '€1 400–€2 200' },
                  { tier: 'orange', km: '145–190 тыс. км • 9–12 лет', action: 'Сцепление с выжимным и корпус термостата', cost: '€640–€1 020', ifIgnored: 'Течь выжимного или перегрев мотора', damageCost: '€1 400–€2 100' },
                  { tier: 'orange', km: '190–230 тыс. км • 12–14 лет', action: 'Помпа, патрубки и передние рычаги / стойки стаба', cost: '€480–€780', ifIgnored: 'Утечка антифриза и стуки спереди', damageCost: '€1 200–€1 900' },
                  { tier: 'yellow', km: '230–250+ тыс. км • 14–16+ лет', action: 'Генератор, подушки мотора и проверка цепи ГРМ', cost: '€460–€750', ifIgnored: 'Потеря зарядки или вибрации', damageCost: '€1 100–€1 700' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.5, badges: { en: ['Simple 5-MT • No DMF', 'No 6th Cruise Gear'], de: ['Schlichte 5-Gang · Ohne ZMS', 'Kein langer 6. Gang'], ru: ['Простая 5-МКПП без ДММ', 'Нет 6-й передачи'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Shell', 'Watch Front Drop Links'], de: ['Verzinkter Aufbau', 'Koppelstangen prüfen'], ru: ['Оцинкованный кузов', 'Смотреть стойки стаба'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Pre-2020 R-Link 2 Base', 'Check Keyless Handles'], de: ['Frühes R-Link 2 / Basis', 'Keyless-Griffe prüfen'], ru: ['Базовая электрика', 'Проверить ручки Keyless'] } },
          rideNoiseComfort: { score: 7.6, badges: { en: ['Plush 16" Ride Comfort', 'Busy 5-MT Highway Revs'], de: ['Sehr weiche 16"-Federung', 'Höhere Autobahn-Drehzahl'], ru: ['Мягкий ход на 16"', 'Шумнее на трассе (5-МКПП)'] } },
          interiorQualityFeatures: { score: 7.4, badges: { en: ['Usually Life / Zen Spec', 'Touch Climate Before 2020'], de: ['Meist Life / Zen Basis', 'Klima-Menü vor 2020'], ru: ['Часто база Life / Zen', 'Климат в экране'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.2 m Turn Circle', 'Thick C-Pillars'], de: ['11,2 m Wendekreis', 'Breite C-Säulen'], ru: ['Разворот 11,2 м', 'Широкие задние стойки'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP (2015)', '6 Airbags + ESP'], de: ['5★ Euro NCAP (2015)', '6 Airbags + ESP'], ru: ['5★ Euro NCAP (2015)', '6 подушек + ESP'] } },
          passengerSpaceErgonomics: { score: 6.9, badges: { en: ['2,669 mm Wheelbase', 'Cozy Rear Knee Room'], de: ['2.669 mm Radstand', 'Knapperer Fond-Knieraum'], ru: ['База 2 669 мм', 'Умеренный запас сзади'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['384–1,247 L Boot', 'Higher Rear Bumper Lip'], de: ['384–1.247 L Kofferraum', 'Höhere Ladekante'], ru: ['Багажник 384–1 247 л', 'Высокий порог погрузки'] } },
          payloadTowing: { score: 7.0, badges: { en: ['510 kg Payload', '1,200 kg Braked'], de: ['510 kg Zuladung', '1.200 kg Zuglast'], ru: ['Нагрузка 510 кг', 'Прицеп 1 200 кг'] } },
          accelerationOvertaking: { score: 4.8, badges: { en: ['11.8 s 0–100 km/h', '187 km/h Top Speed'], de: ['11,8 s 0–100 km/h', '187 km/h Spitze'], ru: ['11,8 с 0–100 км/ч', '187 км/ч макс.'] } },
          midRangeTorquePassing: { score: 4.6, badges: { en: ['156 Nm @ 4,000', 'Drop Gears To Overtake'], de: ['156 Nm @ 4.000', 'Runterschalten nötig'], ru: ['156 Н·м @ 4 000', 'Крутить для обгона'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Light Nose Weight', 'Safe Comfort Balance'], de: ['Leichte Vorderachse', 'Sichere Komfort-Balance'], ru: ['Лёгкий передок', 'Спокойный баланс'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m 100–0', '4× Disc Brakes'], de: ['~35,4 m 100–0', '4× Scheibenbremsen'], ru: ['~35,4 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 6.6, badges: { en: ['6.6–7.4 L/100km', '47 L (~670 km)'], de: ['6,6–7,4 L/100km', '47 L (~670 km)'], ru: ['6,6–7,4 л/100 км', 'Бак 47 л (~670 км)'] } },
          taxInsuranceNorm: { score: 8.4, badges: { en: ['Euro 6 Petrol', 'Low Tax & Insurance'], de: ['Euro 6 Benziner', 'Günstige Steuer & Schutz'], ru: ['Euro 6 Бензин', 'Низкий налог и страховка'] } },
          maintenanceRepairCosts: {
            score: 8.9,
            badges: { en: ['Zero Turbo / DI / DMF', 'Ultra-Low Parts Cost'], de: ['Kein Turbo / DI / ZMS', 'Spottbillige Teile'], ru: ['Без турбины, DI и ДММ', 'Дешёвые запчасти'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 60,000 km', de: 'Alle 60.000 km', ru: 'Каждые 60 000 км' }, action: { en: 'Iridium spark plugs (intake plenum removal) & coolant flush', de: 'Iridium-Zündkerzen (Ansaugbrücke ab) & Kühlmittel', ru: 'Иридиевые свечи (со снятием коллектора) и антифриз' }, cost: '€220–€340' },
                { when: { en: 'Every 100,000–120,000 km', de: 'Alle 100.000–120.000 km', ru: 'Каждые 100–120 тыс. км' }, action: { en: 'Mechanical valve clearance check & 5-MT gear oil refresh', de: 'Ventilspiel prüfen & 5-Gang-Getriebeöl wechseln', ru: 'Проверка зазоров клапанов и масла 5-МКПП' }, cost: '€240–€390' }
              ],
              critical: [
                { when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' }, action: { en: 'Plastic thermostat housing & coolant outlet pipe swap', de: 'Kunststoff-Thermostatgehäuse erneuern', ru: 'Замена пластикового корпуса термостата' }, cost: '€180–€320', risk: { en: 'Slow coolant leak causing engine overheat', de: 'Schleichender Kühlmittelverlust mit Überhitzung', ru: 'Утечка антифриза и перегрев мотора' }, damage: '€1,300–€2,100' },
                { when: { en: '60,000–110,000 km', de: '60.000–110.000 km', ru: '60–110 тыс. км' }, action: { en: 'Front sway-bar drop links & keyless door handle sensors', de: 'Koppelstangen vorn & Keyless-Türsensoren tauschen', ru: 'Стойки переднего стабилизатора и датчики Keyless' }, cost: '€180–€380', risk: { en: 'Front suspension knocking or dead keyless entry', de: 'Poltern an der Vorderachse oder defektes Keyless', ru: 'Стуки спереди и отказ бесключевого доступа' }, damage: '€500–€850' }
              ]
            }
          },
          depreciationResale: { score: 8.4, badges: { en: ['Sought Simple Petrol', 'Steady Value Retention'], de: ['Gefragter Sauger-Tipp', 'Stabiler Restwert'], ru: ['Спрос на простой мотор', 'Хорошо держит цену'] } }
        }
      },
      {
        id: '1.2-tce-130',
        defaultGearboxId: '6-mt-sc',
        gearboxes: [
          { id: '6-mt-sc', isDefault: true },
          {
            id: '7-edc',
            estUsedPrice: '€8,500',
            specOverrides: {
              sprint0100: '10.3 s',
              topSpeed: '198 km/h',
              realWorldFuel: '6.6–7.4 L/100km',
              tankRange: '47 L (~670 km)'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.9, badges: { en: ['10.3 s 0–100 km/h', '198 km/h Top'], de: ['10,3 s 0–100 km/h', '198 km/h Spitze'], ru: ['10,3 с 0–100 км/ч', '198 км/ч макс.'] } },
              efficiencyFuel: { score: 6.6, badges: { en: ['6.6–7.4 L/100km', '47 L (~670 km)'], de: ['6,6–7,4 L/100km', '47 L (~670 km)'], ru: ['6,6–7,4 л/100 км', 'Бак 47 л (~670 км)'] } }
            }
          }
        ],
        buyerFitGroup: 'tce-12-warn',
        dossierGroup: 'bfb-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 130,
        drivetrain: 'FWD',
        fullName: '2017 Renault Mégane IV 1.2 TCe 130',
        engineBadge: '1.2L TCe • 130 HP',
        engineSubLabel: {
          en: '1.2L Turbo Chain (01/2016–08/2018) • 6-MT • 205 Nm',
          de: '1.2L Ketten-Turbo (01/2016–08/2018) • 6-Gang • 205 Nm',
          ru: '1.2L цепной турбо (01/2016–08/2018) • 6-МКПП • 205 Н·м'
        },
        rarityLabel: { en: 'BUYER WARNING', de: 'RISIKO-WARNUNG', ru: 'ВЫСОКИЙ РИСК' },
        originalMsrp: { en: '€20,490 New', de: '20.490 € Neu', ru: '€20 490 новый' },
        estUsedPrice: '€7,900',
        perkLabel: { en: '⚠️ Notorious Oil Consumption & Timing-Chain Risk • Choose 1.3 TCe Instead', de: '⚠️ Bekannt für Ölverbrauch & Kettenrisse • Besser 1.3 TCe wählen', ru: '⚠️ Массовый масложор и риск капремонта • Лучше брать 1.3 TCe' },
        remarkablePositives: {
          en: [
            'Smooth 205 Nm mid-range punch when healthy',
            'Tempting low used purchase price on classifieds',
            '384 L hatch boot and comfortable suspension',
            'Often sold in loaded Intens and Bose trims',
            '1,700 kg rated towing cap and Euro 6 petrol'
          ],
          de: [
            'Im Neuzustand angenehm ruhige 205 Nm Durchzugskraft',
            'Verlockend niedriger Gebrauchtwagen-Kaufpreis',
            '384-L-Kofferraum und bequemes Fahrwerk',
            'Oft gut ausgestattet als Intens oder Bose Edition',
            '1.700 kg Anhängelast und saubere Euro-6-Plakette'
          ],
          ru: [
            'Мягкая тяга 205 Н·м на исправном двигателе',
            'Низкая заманчивая цена на вторичном рынке',
            'Багажник 384 л и мягкая комфортная подвеска',
            'Часто в богатых комплектациях Intens и Bose',
            'Буксировка до 1 700 кг и эконорма Euro 6'
          ]
        },
        notableNegatives: {
          en: [
            'Severe piston-ring oil burn & cylinder scoring risk',
            'Timing chain stretches and skips before 100k km',
            'Exhaust valves crack from lean oil-fouled combustion',
            'Early 7-EDC units suffer clutch whine & jerks',
            'Weak used resale as informed buyers avoid H5Ft'
          ],
          de: [
            'Massiver Ölverbrauch & drohende Kolben-/Zylinderschäden',
            'Steuerkette längt und überspringt oft unter 100 Tkm',
            'Auslassventile brennen durch verkokte Verbrennung durch',
            'Frühes 7-EDC teils mit Pfeifen und Schaltstößen',
            'Schwieriger Wiederverkauf wegen schlechtem Motorruf'
          ],
          ru: [
            'Тяжёлый масложор и задиры цилиндров уже к 60–100 т. км',
            'Растяжение и перескок цепи ГРМ на малых пробегах',
            'Прогар выпускных клапанов от нагара и угара масла',
            'Ранний робот 7-EDC склонен к подвыванию и рывкам',
            'Низкая ликвидность из-за дурной славы 1.2 TCe'
          ]
        },
        pillarScores: {
          performanceDynamics: 6.6,
          reliabilityQuality: 5.8,
          runningCostsTco: 5.6,
          comfortCabin: 7.7,
          spacePracticality: 7.0
        },
        specOverrides: {
          engineName: { en: '1.2L I4 TCe Turbo (H5Ft Risk)', de: '1.2L Reihenvierzylinder TCe (H5Ft-Risiko)', ru: '1.2L R4 TCe Турбо (Риск H5Ft)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,700 kg',
          sprint0100: '10.6 s',
          topSpeed: '197 km/h',
          peakTorque: '205 Nm @ 2,000 rpm',
          passingPunch: { en: 'Smooth Boost · Severe Engine Risk', de: 'Ordentlicher Schub · Hohes Motorrisiko', ru: 'Ровная тяга · Высокий риск мотора' },
          realWorldFuel: '6.3–7.1 L/100km',
          tankRange: '47 L (~700 km)',
          euroNorm: 'Euro 6 (Petrol)',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh',
          valueRetention: '@retModLow',
          resaleDemand: '@demNiche'
        },
        subStats: {
          powertrainDurability: {
            score: 3.4,
            badges: { en: ['Severe H5Ft Oil-Burn Risk', 'Chain & Valve Failures'], de: ['Massives H5Ft-Ölfresser-Risiko', 'Ketten- & Motorschäden'], ru: ['Критический риск масла H5Ft', 'Обрыв цепи и прогар клапанов'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.2L H5Ft TCe 130 I4 Turbo', de: '1.2L H5Ft TCe 130 Reihenvierzylinder Turbo', ru: '1.2L H5Ft TCe 130 R4 Турбо' } },
                  { k: 'engineCode', v: 'H5Ft · 1,197 cc' },
                  { k: 'displacement', v: '1,197 cc · I4 Direct-Injected Turbo' },
                  { k: 'output', v: { en: '97 kW (130 HP)', de: '97 kW (130 PS)', ru: '97 кВт (130 л.с.)' } }
                ],
                note: {
                  en: 'Infamous Renault-Nissan 1.2 DIG-T / TCe unit subject to Europe-wide class-action lawsuits for excessive oil consumption, timing-chain stretch, and total engine failures.',
                  de: 'Berüchtigter 1.2-TCe-Problem-Motor mit europaweiten Sammelklagen wegen extremem Ölverbrauch, Kettenlängung und häufigen Motorschäden vor 100.000 km.',
                  ru: 'Печально известный мотор 1.2 TCe (H5Ft), ставший поводом для коллективных исков в Европе из-за катастрофического угара масла и капремонтов.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: '⚠️ High-Risk 1.2 TCe Engine — Subject to Oil-Burn, Chain & Piston Failures',
                strengths: [
                  'Quiet and refined when new or right after a full manufacturer short-block replacement.',
                  'Lower asking prices tempt bargain hunters — though repair bills quickly erase any savings.'
                ],
                watchouts: [
                  'Low oil-pressure design causes poor ring lubrication, leading to severe oil burning (>1 L / 1,000 km), cylinder scoring, and burnt exhaust valves.',
                  'Timing chains routinely rattle and stretch between 60,000 and 110,000 km, risking catastrophic piston-valve contact.'
                ],
                beforeYouBuy: [
                  'Unless paperwork proves a brand-new factory replacement engine and revised firmware, walk away and buy a 1.3 TCe.',
                  'Pull spark plugs or inspect the exhaust pipe tip — thick oily black soot and blue smoke on throttle snap signal ring wear.',
                  'Listen stone-cold for metallic chain rattle and ask the seller point-blank how much oil it drinks between services.'
                ],
                highMileage: [
                  { tier: 'orange', km: '0–45,000 km • 1–3 yrs', action: '8,000–10,000 km oil changes & compression/oil-burn log', cost: '€170–€250', ifIgnored: 'Early piston-ring sticking & low oil starvation', damageCost: '€3,500–€6,000' },
                  { tier: 'red', km: '45,000–90,000 km • 3–6 yrs', action: 'Timing chain + tensioner inspection & intake walnut blast', cost: '€950–€1,750', ifIgnored: 'Chain jump or burnt exhaust valve', damageCost: '€3,800–€6,200' },
                  { tier: 'red', km: '90,000–130,000 km • 6–8 yrs', action: 'Borescope cylinder walls & oil-consumption overhaul', cost: '€2,200–€4,500', ifIgnored: 'Scored cylinder bores & broken piston lands', damageCost: '€4,500–€6,500' },
                  { tier: 'orange', km: '130,000–170,000 km • 8–11 yrs', action: 'Turbocharger cartridge, injectors & thermostat housing', cost: '€950–€1,650', ifIgnored: 'Boost seal failure or coolant overheat', damageCost: '€2,400–€3,800' },
                  { tier: 'orange', km: '170,000–210,000 km • 11–14 yrs', action: 'Clutch kit (or 7-EDC wet pack) & dual-mass/mount check', cost: '€750–€1,850', ifIgnored: 'Driveline slip or transmission limp mode', damageCost: '€2,000+' },
                  { tier: 'red', km: '210,000–250,000+ km • 14–16 yrs', action: 'Full engine rebuild / replacement block evaluation', cost: '€3,200–€5,500', ifIgnored: 'Complete loss of cylinder compression', damageCost: '€5,000+' }
                ]
              },
              de: {
                headline: '⚠️ Kritischer 1.2 TCe Risiko-Motor — Massiver Ölverbrauch & Motortotalschäden',
                strengths: [
                  'Läuft im Neuzustand oder direkt nach einem belegten Werksmotor-Tausch kultiviert und leise.',
                  'Günstige Gebrauchtwagenpreise locken Schnäppchenjäger — ein Motorschaden frisst den Vorteil aber sofort auf.'
                ],
                watchouts: [
                  'Konstruktionsbedingter Öldruck-/Kolbenring-Mangel sorgt oft für >1 L Ölverbrauch pro 1.000 km, Zylinderriefen und verbrannte Ventile.',
                  'Steuerketten längen und rasseln häufig zwischen 60.000 und 110.000 km bis zum Motorschaden.'
                ],
                beforeYouBuy: [
                  'Ohne belegten Werks-Austauschmotor samt Software-Update lieber stehen lassen und zum 1.3 TCe greifen.',
                  'Auspuffendrohr auf ölig-dicken Ruß prüfen und beim Gasstoß kalt wie warm auf blauen Ölqualm achten.',
                  'Unbedingt beim Kaltstart auf Steuerketten-Rasseln hören und lückenlose 10-Tkm-Ölbelege prüfen.'
                ],
                highMileage: [
                  { tier: 'orange', km: '0–45.000 km • 1–3 J.', action: 'Ölwechsel alle 8–10 Tkm & Ölverbrauch streng messen', cost: '170–250 €', ifIgnored: 'Verkokte Kolbenringe & Ölmangelschaden', damageCost: '3.500–6.000 €' },
                  { tier: 'red', km: '45.000–90.000 km • 3–6 J.', action: 'Steuerkettensatz erneuern & Einlassventile strahlen', cost: '950–1.750 €', ifIgnored: 'Kettenübersprung oder verbrannte Ventile', damageCost: '3.800–6.200 €' },
                  { tier: 'red', km: '90.000–130.000 km • 6–8 J.', action: 'Zylinder-Endoskopie & Kolbenring-/Block-Revision', cost: '2.200–4.500 €', ifIgnored: 'Tiefe Zylinderriefen & Kolbenstegbruch', damageCost: '4.500–6.500 €' },
                  { tier: 'orange', km: '130.000–170.000 km • 8–11 J.', action: 'Turbolader, Injektoren & Thermostatgehäuse', cost: '950–1.650 €', ifIgnored: 'Lader-Ölverlust oder Überhitzung', damageCost: '2.400–3.800 €' },
                  { tier: 'orange', km: '170.000–210.000 km • 11–14 J.', action: 'Kupplung (bzw. 7-EDC-Kupplung) & Motorlager', cost: '750–1.850 €', ifIgnored: 'Kupplungsschlupf oder Getriebenotlauf', damageCost: '2.000 €+' },
                  { tier: 'red', km: '210.000–250.000+ km • 14–16 J.', action: 'Komplett-Überholung oder Austauschmotor prüfen', cost: '3.200–5.500 €', ifIgnored: 'Kompressionsverlust / Totalschaden', damageCost: '5.000 €+' }
                ]
              },
              ru: {
                headline: '⚠️ Опасный мотор 1.2 TCe — риск масложора, растяжения цепи и капремонта',
                strengths: [
                  'Тихо и бодро едет, пока поршневая свежая или если мотор недавно заменён по гарантии.',
                  'Соблазнительно низкий ценник на вторичке легко перекрывается счётом за капитальный ремонт.'
                ],
                watchouts: [
                  'Неудачная система смазки провоцирует залегание колец, угар масла свыше 1 л на 1 000 км, задиры и прогар клапанов.',
                  'Цепь ГРМ нередко растягивается и перескакивает уже на пробегах 60–110 тыс. км.'
                ],
                beforeYouBuy: [
                  'Без чеков о полной замене шорт-блока и обновлении прошивки разумнее сразу выбрать 1.3 TCe.',
                  'Осмотрите выхлопную трубу на масляный налёт и проверьте выхлоп на сизый дым при перегазовке.',
                  'Обязательно слушайте холодный старт на лязг цепи и измерьте компрессию перед сделкой.'
                ],
                highMileage: [
                  { tier: 'orange', km: '0–45 тыс. км • 1–3 г.', action: 'Замена масла каждые 8–10 тыс. км и контроль уровня', cost: '€170–€250', ifIgnored: 'Быстрая закоксовка колец и масляное голодание', damageCost: '€3 500–€6 000' },
                  { tier: 'red', km: '45–90 тыс. км • 3–6 лет', action: 'Замена комплекта цепи ГРМ и чистка клапанов', cost: '€950–€1 750', ifIgnored: 'Перескок цепи или прогар выпускных клапанов', damageCost: '€3 800–€6 200' },
                  { tier: 'red', km: '90–130 тыс. км • 6–8 лет', action: 'Эндоскопия стенок и капремонт поршневой группы', cost: '€2 200–€4 500', ifIgnored: 'Разрушение перегородок поршней и задиры', damageCost: '€4 500–€6 500' },
                  { tier: 'orange', km: '130–170 тыс. км • 8–11 лет', action: 'Ревизия турбины, форсунок и термостата', cost: '€950–€1 650', ifIgnored: 'Течь масла турбины и перегрев', damageCost: '€2 400–€3 800' },
                  { tier: 'orange', km: '170–210 тыс. км • 11–14 лет', action: 'Сцепление (или блок 7-EDC) и подушки двигателя', cost: '€750–€1 850', ifIgnored: 'Пробуксовка и аварийный режим КПП', damageCost: '€2 000+' },
                  { tier: 'red', km: '210–250+ тыс. км • 14–16 лет', action: 'Оценка ресурса и замена/гильзовка блока цилиндров', cost: '€3 200–€5 500', ifIgnored: 'Полная потеря компрессии', damageCost: '€5 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['Solid 6-MT (Avoid Early EDC)', 'Check Clutch Bite'], de: ['Solide 6-Gang (Früh-EDC meiden)', 'Kupplung testen'], ru: ['Крепкая 6-МКПП', 'Осторожно с ранним EDC'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Pre-FL 2016–18 Build', 'Watch Rear Tailgate Gap'], de: ['Vor-FL 2016–18 Baujahr', 'Heckklappen-Spalt prüfen'], ru: ['Сборка 2016–2018 гг.', 'Осмотр зазора багажника'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Early R-Link 2 Bugs', 'Check Keyless Handles'], de: ['Frühes R-Link 2', 'Keyless-Griffe testen'], ru: ['Ранний R-Link 2', 'Проверить ручки Keyless'] } },
          rideNoiseComfort: { score: 7.8, badges: { en: ['Plush everyday ride', 'Quiet When Healthy'], de: ['Weiche Abstimmung', 'Ruhig wenn intakt'], ru: ['Мягкая подвеска', 'Тихий на ходу'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Often Intens / Bose Kit', 'Touch Climate UI'], de: ['Oft Intens / Bose', 'Touch-Klima vor 2020'], ru: ['Часто Intens / Bose', 'Сенсорный климат'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.2 m Turn Circle', 'Camera Helps Back'], de: ['11,2 m Wendekreis', 'Kamera sehr hilfreich'], ru: ['Разворот 11,2 м', 'Желательна камера'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP', '6 Airbags + Visio'], de: ['5★ Euro NCAP', '6 Airbags + Visio'], ru: ['5★ Euro NCAP', '6 подушек + Visio'] } },
          passengerSpaceErgonomics: { score: 6.9, badges: { en: ['2,669 mm Wheelbase', 'Tight Rear Knee Space'], de: ['2.669 mm Radstand', 'Knapper Fondraum'], ru: ['База 2 669 мм', 'Умеренно сзади'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['384–1,247 L Boot', 'High Bumper Lip'], de: ['384–1.247 L Kofferraum', 'Hohe Ladekante'], ru: ['Багажник 384–1 247 л', 'Высокий порог'] } },
          payloadTowing: { score: 8.0, badges: { en: ['510 kg Payload', '1,700 kg Braked'], de: ['510 kg Zuladung', '1.700 kg Zuglast'], ru: ['Нагрузка 510 кг', 'Прицеп 1 700 кг'] } },
          accelerationOvertaking: { score: 5.7, badges: { en: ['10.6 s 0–100 km/h', '197 km/h Top Speed'], de: ['10,6 s 0–100 km/h', '197 km/h Spitze'], ru: ['10,6 с 0–100 км/ч', '197 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.0, badges: { en: ['205 Nm @ 2,000', 'Smooth Turbo Pull'], de: ['205 Nm @ 2.000', 'Ordentliche Mitte'], ru: ['205 Н·м @ 2 000', 'Хорошая середина'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Light Front Weight', 'Comfort Chassis'], de: ['Leichte Front', 'Komfort-Abstimmung'], ru: ['Лёгкий передок', 'Комфортное шасси'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m 100–0', '4× Disc Brakes'], de: ['~35,4 m 100–0', '4× Scheibenbremsen'], ru: ['~35,4 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 6.9, badges: { en: ['6.3–7.1 L/100km', '47 L (~700 km)'], de: ['6,3–7,1 L/100km', '47 L (~700 km)'], ru: ['6,3–7,1 л/100 км', 'Бак 47 л (~700 км)'] } },
          taxInsuranceNorm: { score: 8.5, badges: { en: ['Euro 6 Petrol', 'Low 1.2L Tax'], de: ['Euro 6 Benziner', 'Kleine 1.2-Steuer'], ru: ['Euro 6 Бензин', 'Малый налог 1.2'] } },
          maintenanceRepairCosts: {
            score: 4.0,
            badges: { en: ['⚠️ €3.5k–€6k Engine Risk', 'Avoid Without New Block'], de: ['⚠️ 3.500–6.000 € Risiko', 'Nur mit Tauschmotor'], ru: ['⚠️ Риск €3 500–6 000', 'Дорогой риск ГРМ/ЦПГ'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 8,000–10,000 km', de: 'Alle 8.000–10.000 km', ru: 'Каждые 8–10 тыс. км' }, action: { en: 'Fresh 5W-40 ACEA A3/B4 oil & intake check to slow ring fouling', de: 'Kurzer 5W-40-Ölwechsel zur Kolbenring-Schonung', ru: 'Частая замена 5W-40 для защиты колец' }, cost: '€160–€240' },
                { when: { en: 'Every 45,000–60,000 km', de: 'Alle 45.000–60.000 km', ru: 'Каждые 45–60 тыс. км' }, action: { en: 'Spark plugs & direct-injection valve walnut cleaning', de: 'Zündkerzen & Einlassventile mit Walnussgranulat reinigen', ru: 'Замена свечей и чистка впускных клапанов' }, cost: '€340–€580' }
              ],
              critical: [
                { when: { en: '60,000–110,000 km', de: '60.000–110.000 km', ru: '60–110 тыс. км' }, action: { en: 'Timing chain kit, tensioner & oil-consumption piston overhaul', de: 'Steuerkettensatz & Kolbenring-/Zylinder-Überholung', ru: 'Замена цепи ГРМ и ремонт поршневой (масложор)' }, cost: '€1,200–€3,800', risk: { en: 'Catastrophic chain skip or scored engine block', de: 'Kettenübersprung oder kapitaler Motorschaden', ru: 'Перескок цепи или задиры блока цилиндров' }, damage: '€4,200–€6,500' },
                { when: { en: '80,000–140,000 km', de: '80.000–140.000 km', ru: '80–140 тыс. км' }, action: { en: 'Exhaust valve burn / thermostat & 7-EDC clutch inspection', de: 'Auslassventile / Thermostat & 7-EDC prüfen', ru: 'Прогар клапанов / термостат и проверка 7-EDC' }, cost: '€850–€2,100', risk: { en: 'Cylinder misfire, loss of compression, or EDC limp mode', de: 'Zündaussetzer, Kompressionsverlust oder Getriebenotlauf', ru: 'Потеря компрессии или авар. режим КПП' }, damage: '€2,400–€4,000' }
              ]
            }
          },
          depreciationResale: { score: 5.2, badges: { en: ['Buyer Skepticism', 'Steeper Price Drop'], de: ['Schwieriger Verkauf', 'Hoher Wertverlust'], ru: ['Низкий спрос на б/у', 'Быстрая потеря цены'] } }
        }
      },
      {
        id: '1.3-tce-115',
        defaultGearboxId: '6-mt-sc',
        gearboxes: [{ id: '6-mt-sc', isDefault: true }],
        buyerFitGroup: 'tce-13',
        dossierGroup: 'bfb-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 115,
        drivetrain: 'FWD',
        fullName: '2019 Renault Mégane IV 1.3 TCe 115',
        engineBadge: '1.3L TCe • 115 HP',
        engineSubLabel: {
          en: '1.3L Turbo Chain (09/2018–06/2023) • 6-MT • 220 Nm',
          de: '1.3L Ketten-Turbo (09/2018–06/2023) • 6-Gang • 220 Nm',
          ru: '1.3L цепной турбо (09/2018–06/2023) • 6-МКПП • 220 Н·м'
        },
        rarityLabel: { en: 'UPGRADED ENTRY', de: 'SOLIDER EINSTIEG', ru: 'НАДЁЖНАЯ БАЗА' },
        originalMsrp: { en: '€21,490 New', de: '21.490 € Neu', ru: '€21 490 новый' },
        estUsedPrice: '€11,200',
        perkLabel: { en: 'Huge Upgrade Over 1.2 TCe • Bore-Spray Cylinders • 220 Nm @ 1,500', de: 'Deutlich besser als 1.2 TCe • Laufruhiger 4-Zyl. • 220 Nm ab 1.500/min', ru: 'Намного надёжнее 1.2 TCe • Напыление цилиндров • 220 Н·м с 1 500' },
        remarkablePositives: {
          en: [
            'Modern Renault-Mercedes 1.3L fixed 1.2 TCe flaws',
            'Strong 220 Nm torque from just 1,500 rpm',
            '384 L boot and calm 6-speed motorway cruise',
            'Euro 6d-Temp / Euro 6d urban clean compliance',
            '5.8–6.6 L/100km economy & 8-year resale strength'
          ],
          de: [
            'Moderner 1.3-Liter (mit Mercedes) löst 1.2-TCe-Mängel',
            'Kräftige 220 Nm bereits ab 1.500/min im Alltag',
            '384-L-Kofferraum und ruhiges 6-Gang-Reisetempo',
            'Saubere Euro-6d-Temp- / Euro-6d-Einstufung',
            '5,8–6,6 L/100km Verbrauch & starker Werterhalt'
          ],
          ru: [
            'Новый мотор 1.3 TCe (с Mercedes) избавился от бед 1.2',
            'Уверенная тяга 220 Н·м уже с 1 500 об/мин',
            'Багажник 384 л и тихая 6-я передача на трассе',
            'Чистые эконормы Euro 6d-Temp / Euro 6d',
            'Расход 5,8–6,6 л/100 км и высокая ликвидность'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic thermostat housing can seep past 70k km',
            '11.3 s 0–100 feels modest vs 140/160 HP tunes',
            '6-MT only — no 7-EDC auto option on 115 HP',
            'Usually fitted in Life / Zen trims without Easy Link 9.3"',
            'Direct injection benefits from regular 12k oil changes'
          ],
          de: [
            'Kunststoff-Thermostatgehäuse neigt ab 70 Tkm zum Schwitzen',
            'Mit 11,3 s auf 100 km/h spürbar zahmer als 140/160 PS',
            'Nur als 6-Gang-Schalter erhältlich (ohne 7-EDC)',
            'Oft als Life / Zen ohne großes 9,3"-Easy-Link-Display',
            'Direkteinspritzung mag kurze 12.000-km-Ölwechsel'
          ],
          ru: [
            'Пластиковый корпус термостата иногда течёт после 70 т. км',
            'Разгон 11,3 с заметно спокойнее версий 140/160 л.с.',
            'Только 6-МКПП — робот 7-EDC для 115 л.с. не ставился',
            'Часто в простых версиях без большого экрана 9,3"',
            'Прямой впрыск любит частую замену масла раз в 10–12 т. км'
          ]
        },
        pillarScores: {
          performanceDynamics: 6.5,
          reliabilityQuality: 8.1,
          runningCostsTco: 8.2,
          comfortCabin: 7.7,
          spacePracticality: 6.9
        },
        specOverrides: {
          engineName: { en: '1.3L I4 TCe 115 Turbo', de: '1.3L Reihenvierzylinder TCe 115 Turbo', ru: '1.3L R4 TCe 115 Турбо' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,400 kg',
          sprint0100: '11.3 s',
          topSpeed: '190 km/h',
          peakTorque: '220 Nm @ 1,500 rpm',
          passingPunch: { en: 'Punchy Low-End · Smooth 4-Cyl', de: 'Stark untenrum · Laufruhig', ru: 'Бодрый низ · Ровная работа' },
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '47 L (~760 km)',
          euroNorm: 'Euro 6d (Petrol + GPF)',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierLow',
          valueRetention: '@retHigh',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: { en: ['Renault-Mercedes 1.3 H5Ht', 'Watch Thermostat Housing'], de: ['Renault-Mercedes 1.3 H5Ht', 'Thermostatgehäuse prüfen'], ru: ['Надёжный 1.3 H5Ht', 'Контроль термостата'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.3L H5Ht (M282) TCe 115 I4 Turbo', de: '1.3L H5Ht (M282) TCe 115 Reihenvierzylinder', ru: '1.3L H5Ht (M282) TCe 115 R4 Турбо' } },
                  { k: 'engineCode', v: 'H5Ht · 1,332 cc' },
                  { k: 'displacement', v: '1,332 cc · I4 Direct-Injected Turbo + GPF' },
                  { k: 'output', v: { en: '85 kW (115 HP)', de: '85 kW (115 PS)', ru: '85 кВт (115 л.с.)' } }
                ],
                note: {
                  en: 'Co-developed with Daimler (Mercedes A-Class M282) featuring plasma cylinder coating and delta head; completely cures the older 1.2 TCe defects.',
                  de: 'Gemeinsam mit Mercedes-Benz (M282) entwickelt: Plasmabeschichtete Laufbahnen und komplett überarbeiteter Block beheben die 1.2-TCe-Schwächen.',
                  ru: 'Совместная разработка с Mercedes (M282) с плазменным напылением цилиндров и треугольной ГБЦ — полностью исправила промахи 1.2 TCe.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Modern 1.3 TCe (Co-Developed With Mercedes) — Understressed & Dependable',
                strengths: [
                  'Plasma-coated cylinder bores, robust timing chain, and smooth 4-cylinder balance avoid 1.2 TCe oil-burn issues.',
                  'Detuned 115 HP calibration runs lower boost stress than 140/160 HP siblings.'
                ],
                watchouts: [
                  'Plastic thermostat/water-outlet housing seam can weep coolant from ~60,000–100,000 km.',
                  'Short pure-city trips can delay petrol particulate filter (GPF) burn-offs and dilute oil slightly.'
                ],
                beforeYouBuy: [
                  'Check the pink/yellow coolant reservoir and inspect the plastic thermostat housing on the right side of the head for dried crust.',
                  'Verify oil-change intervals around 12,000–15,000 km rather than stretched 30,000 km LongLife runs.',
                  'Listen at cold idle for clean chain tensioner operation and smooth low-rev pull from 1,500 rpm.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km • 1–3 yrs', action: '12,000–15,000 km RN17 low-ash oil & filter service', cost: '€170–€240', ifIgnored: 'Accelerated oil dilution & GPF load', damageCost: '€1,300+' },
                  { tier: 'yellow', km: '45,000–90,000 km • 3–6 yrs', action: 'Iridium spark plugs, brake fluid & thermostat housing check', cost: '€240–€370', ifIgnored: 'Misfires or slow thermostat seepage', damageCost: '€950–€1,700' },
                  { tier: 'orange', km: '90,000–135,000 km • 6–9 yrs', action: 'Replace plastic thermostat housing & clean intake valves', cost: '€480–€820', ifIgnored: 'Split coolant seam causing cylinder-head overheat', damageCost: '€1,800–€3,000' },
                  { tier: 'orange', km: '135,000–180,000 km • 9–12 yrs', action: 'Clutch kit + concentric slave & water pump / belt', cost: '€720–€1,180', ifIgnored: 'Hydraulic clutch leak or worn friction plate', damageCost: '€1,500–€2,300' },
                  { tier: 'orange', km: '180,000–220,000 km • 12–14 yrs', action: 'Timing chain tensioner inspection & front wishbones', cost: '€640–€1,080', ifIgnored: 'Loose timing chain rattle on cold starts', damageCost: '€2,100–€3,400' },
                  { tier: 'red', km: '220,000–250,000+ km • 14–16+ yrs', action: 'Turbocharger core inspection & HPFP / injector service', cost: '€780–€1,420', ifIgnored: 'Boost loss or high-mileage fuel pump failure', damageCost: '€2,200–€3,600' }
                ]
              },
              de: {
                headline: 'Moderner 1.3 TCe (mit Mercedes) — Entspannte 115-PS-Stufe mit hoher Haltbarkeit',
                strengths: [
                  'Plasmabeschichtete Zylinder und robuste Steuerkette vermeiden die Ölprobleme des alten 1.2 TCe vollständig.',
                  'Niedrigere Leistungsausbeute von 115 PS belastet Turbolader und Kühlung im Alltag kaum.'
                ],
                watchouts: [
                  'Kunststoff-Thermostatgehäuse neigt zwischen 60.000 und 100.000 km gelegentlich zu feinem Kühlmittelverlust.',
                  'Reine Kurzstrecken belasten den Otto-Partikelfilter (OPF) und fördern leichte Ölverdünnung.'
                ],
                beforeYouBuy: [
                  'Kühlmittelstand sowie das Kunststoff-Thermostatgehäuse seitlich am Zylinderkopf auf trockene Rückstände prüfen.',
                  'Ölwechselintervalle möglichst um 12.000–15.000 km statt ausgereizter 30.000 km bevorzugen.',
                  'Beim Kaltstart auf sauberen Leerlauf und ruckfreien Durchzug ab 1.500/min achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km • 1–3 J.', action: 'RN17-Ölwechsel alle 12–15 Tkm & Filter', cost: '170–240 €', ifIgnored: 'Ölverdünnung & OPF-Belastung', damageCost: '1.300 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km • 3–6 J.', action: 'Zündkerzen, Bremsflüssigkeit & Thermostat-Check', cost: '240–370 €', ifIgnored: 'Aussetzer oder schleichender Wasserverlust', damageCost: '950–1.700 €' },
                  { tier: 'orange', km: '90.000–135.000 km • 6–9 J.', action: 'Thermostatgehäuse ersetzen & Einlassventile reinigen', cost: '480–820 €', ifIgnored: 'Gehäuse-Riss und Überhitzung', damageCost: '1.800–3.000 €' },
                  { tier: 'orange', km: '135.000–180.000 km • 9–12 J.', action: 'Kupplung inkl. Zentralausrücker & Wasserpumpe', cost: '720–1.180 €', ifIgnored: 'Hydraulik-Leck oder Kupplungsschlupf', damageCost: '1.500–2.300 €' },
                  { tier: 'orange', km: '180.000–220.000 km • 12–14 J.', action: 'Kettenspanner prüfen & vordere Querlenker', cost: '640–1.080 €', ifIgnored: 'Kaltstart-Rasseln oder Poltern', damageCost: '2.100–3.400 €' },
                  { tier: 'red', km: '220.000–250.000+ km • 14–16+ J.', action: 'Turbolader & Hochdruckpumpe prüfen', cost: '780–1.420 €', ifIgnored: 'Ladedruckverlust oder Pumpenschaden', damageCost: '2.200–3.600 €' }
                ]
              },
              ru: {
                headline: 'Удачный 1.3 TCe (разработки с Mercedes) — надёжный турбомотор без болезней 1.2',
                strengths: [
                  'Плазменное напыление стенок цилиндров и крепкая цепь ГРМ полностью исключили проблемы старого 1.2 TCe.',
                  'Спокойная отдача 115 л.с. не перегружает турбину и систему охлаждения.'
                ],
                watchouts: [
                  'Пластиковый корпус термостата нередко подтекает по шву после 60–100 тыс. км.',
                  'Частые короткие поездки затрудняют самоочистку бензинового фильтра GPF и разжижают масло.'
                ],
                beforeYouBuy: [
                  'Осмотрите уровень антифриза и пластиковый термостат сбоку ГБЦ на предмет сухих розовых подтёков.',
                  'Отдавайте предпочтение машинам со сменой масла раз в 10–15 тыс. км вместо редких интервалов 30 тыс. км.',
                  'Послушайте чистый холодный пуск и проверьте ровную тягу уже с 1 500 об/мин.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км • 1–3 г.', action: 'Замена масла RN17 каждые 12–15 тыс. км', cost: '€170–€240', ifIgnored: 'Разжижение масла и нагрузка на GPF', damageCost: '€1 300+' },
                  { tier: 'yellow', km: '45–90 тыс. км • 3–6 лет', action: 'Иридиевые свечи, тормозная жидкость и осмотр помпы', cost: '€240–€370', ifIgnored: 'Пропуски зажигания или утечка антифриза', damageCost: '€950–€1 700' },
                  { tier: 'orange', km: '90–135 тыс. км • 6–9 лет', action: 'Замена корпуса термостата и чистка впуска', cost: '€480–€820', ifIgnored: 'Растрескивание корпуса и перегрев ГБЦ', damageCost: '€1 800–€3 000' },
                  { tier: 'orange', km: '135–180 тыс. км • 9–12 лет', action: 'Сцепление с выжимным, помпа и ремень', cost: '€720–€1 180', ifIgnored: 'Течь выжимного или пробуксовка', damageCost: '€1 500–€2 300' },
                  { tier: 'orange', km: '180–220 тыс. км • 12–14 лет', action: 'Проверка цепи ГРМ и передних рычагов', cost: '€640–€1 080', ifIgnored: 'Шум цепи на холодную', damageCost: '€2 100–€3 400' },
                  { tier: 'red', km: '220–250+ тыс. км • 14–16+ лет', action: 'Ревизия турбины и топливного насоса ТНВД', cost: '€780–€1 420', ifIgnored: 'Потеря наддува или отказ ТНВД', damageCost: '€2 200–€3 600' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.4, badges: { en: ['6-MT Only (Single-Mass)', 'Crisp Everyday Clutch'], de: ['Nur 6-Gang (Ohne ZMS)', 'Leichte Kupplung'], ru: ['Только 6-МКПП без ДММ', 'Лёгкое сцепление'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['2018+ Refined Build', 'Check Front Drop Links'], de: ['Gute 2018+ Fertigung', 'Koppelstangen prüfen'], ru: ['Сборка 2018+ гг.', 'Смотреть стойки стаба'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Easy Link Era Ready', 'Check Keyless Handles'], de: ['Solide 2018+ Elektrik', 'Keyless-Griffe prüfen'], ru: ['Обновлённая электрика', 'Проверить ручки Keyless'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['Plush everyday ride', 'Quiet 4-Cyl Cruise'], de: ['Sehr weiche Federung', 'Laufruhiger 4-Zylinder'], ru: ['Мягкая подвеска', 'Тихий 4-цил. мотор'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Usually Zen / Intens', 'Soft-Touch Dash'], de: ['Meist Zen / Intens', 'Soft-Touch-Cockpit'], ru: ['Часто Zen / Intens', 'Мягкая панель'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.2 m Turn Circle', 'Thick C-Pillars'], de: ['11,2 m Wendekreis', 'Breite C-Säulen'], ru: ['Разворот 11,2 м', 'Широкие задние стойки'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'AEB + Lane/Sign Tech'], de: ['5★ Euro NCAP', 'Notbrems + Spurwarner'], ru: ['5★ Euro NCAP', 'AEB и контроль полосы'] } },
          passengerSpaceErgonomics: { score: 6.9, badges: { en: ['2,669 mm Wheelbase', 'Cozy Rear Knee Room'], de: ['2.669 mm Radstand', 'Knapperer Fondraum'], ru: ['База 2 669 мм', 'Умеренно сзади'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['384–1,247 L Boot', 'High Bumper Lip'], de: ['384–1.247 L Kofferraum', 'Hohe Ladekante'], ru: ['Багажник 384–1 247 л', 'Высокий порог'] } },
          payloadTowing: { score: 7.4, badges: { en: ['510 kg Payload', '1,400 kg Braked'], de: ['510 kg Zuladung', '1.400 kg Zuglast'], ru: ['Нагрузка 510 кг', 'Прицеп 1 400 кг'] } },
          accelerationOvertaking: { score: 5.2, badges: { en: ['11.3 s 0–100 km/h', '190 km/h Top Speed'], de: ['11,3 s 0–100 km/h', '190 km/h Spitze'], ru: ['11,3 с 0–100 км/ч', '190 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.2, badges: { en: ['220 Nm @ 1,500', 'Strong City Pull'], de: ['220 Nm @ 1.500', 'Kräftig in der Stadt'], ru: ['220 Н·м @ 1 500', 'Бодрый низ'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Light Nose Weight', 'Supple Body Control'], de: ['Leichte Front', 'Ruhige Abstimmung'], ru: ['Лёгкий передок', 'Спокойный баланс'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m 100–0', '4× Disc Brakes'], de: ['~35,4 m 100–0', '4× Scheibenbremsen'], ru: ['~35,4 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '47 L (~760 km)'], de: ['5,8–6,6 L/100km', '47 L (~760 km)'], ru: ['5,8–6,6 л/100 км', 'Бак 47 л (~760 км)'] } },
          taxInsuranceNorm: { score: 8.7, badges: { en: ['Euro 6d Clean', 'Low 1.3L Tax & Ins.'], de: ['Sauberes Euro 6d', 'Günstige 1.3-Steuer'], ru: ['Чистый Euro 6d', 'Низкий налог 1.3'] } },
          maintenanceRepairCosts: {
            score: 8.3,
            badges: { en: ['No Timing Belt Bill', 'Affordable Thermostat Fix'], de: ['Kein Zahnriemen-Wechsel', 'Faire Teilepreise'], ru: ['Цепь без регламента', 'Доступный сервис'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 12,000–15,000 km', de: 'Alle 12.000–15.000 km', ru: 'Каждые 12–15 тыс. км' }, action: { en: 'RN17 5W-30 low-ash synthetic oil change (vital for GPF)', de: 'RN17-5W-30-Ölwechsel (wichtig für Kette & OPF)', ru: 'Замена масла RN17 5W-30 для защиты цепи и GPF' }, cost: '€170–€240' },
                { when: { en: 'Every 60,000 km', de: 'Alle 60.000 km', ru: 'Каждые 60 000 км' }, action: { en: 'Iridium spark plugs & coolant concentration check', de: 'Iridium-Zündkerzen & Kühlmittel-Check', ru: 'Замена иридиевых свечей и проверка антифриза' }, cost: '€190–€290' }
              ],
              critical: [
                { when: { en: '65,000–120,000 km', de: '65.000–120.000 km', ru: '65–120 тыс. км' }, action: { en: 'Plastic thermostat / coolant outlet housing replacement', de: 'Kunststoff-Thermostatgehäuse ersetzen', ru: 'Замена пластикового корпуса термостата' }, cost: '€240–€420', risk: { en: 'Seam leak leading to low coolant overheat', de: 'Kühlmittelverlust durch Haarriss bis Überhitzung', ru: 'Утечка антифриза по шву и перегрев ГБЦ' }, damage: '€1,600–€2,600' },
                { when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' }, action: { en: 'Direct-injection intake clean & front drop links', de: 'Einlassventile reinigen & Koppelstangen vorn', ru: 'Чистка впускных клапанов и передние стойки стаба' }, cost: '€320–€580', risk: { en: 'Cold hesitation or front suspension knocking', de: 'Ruckeln beim Kaltstart oder Vorderachs-Poltern', ru: 'Троение на холодную или стук спереди' }, damage: '€900–€1,400' }
              ]
            }
          },
          depreciationResale: { score: 8.6, badges: { en: ['Modern Euro 6d Demand', '140 HP Slightly Preferred'], de: ['Gefragtes 1.3-Modell', '140 PS etwas beliebter'], ru: ['Спрос на 1.3 TCe', 'Уступает спросом 140 л.с.'] } }
        }
      },
      {
        id: '1.3-tce-140',
        defaultGearboxId: '6-mt-sc',
        gearboxes: [
          { id: '6-mt-sc', isDefault: true },
          {
            id: '7-edc',
            estUsedPrice: '€14,100',
            specOverrides: {
              sprint0100: '9.2 s',
              topSpeed: '205 km/h',
              peakTorque: '260 Nm @ 1,750 rpm',
              realWorldFuel: '6.2–7.0 L/100km',
              tankRange: '47 L (~710 km)'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.7, badges: { en: ['9.2 s 0–100 km/h', '205 km/h Top'], de: ['9,2 s 0–100 km/h', '205 km/h Spitze'], ru: ['9,2 с 0–100 км/ч', '205 км/ч макс.'] } },
              midRangeTorquePassing: { score: 6.9, badges: { en: ['260 Nm @ 1,750 (EDC)', 'Effortless Merges'], de: ['260 Nm @ 1.750 (EDC)', 'Souveräner Durchzug'], ru: ['260 Н·м @ 1 750 (EDC)', 'Быстрые обгоны'] } },
              efficiencyFuel: { score: 7.0, badges: { en: ['6.2–7.0 L/100km', '47 L (~710 km)'], de: ['6,2–7,0 L/100km', '47 L (~710 km)'], ru: ['6,2–7,0 л/100 км', 'Бак 47 л (~710 км)'] } }
            }
          }
        ],
        buyerFitGroup: 'tce-13',
        dossierGroup: 'bfb-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 140,
        drivetrain: 'FWD',
        fullName: '2020 Renault Mégane IV 1.3 TCe 140',
        engineBadge: '1.3L TCe • 140 HP',
        engineSubLabel: {
          en: '1.3L Turbo Chain (09/2018–08/2024) • 6-MT • 240 Nm',
          de: '1.3L Ketten-Turbo (09/2018–08/2024) • 6-Gang • 240 Nm',
          ru: '1.3L цепной турбо (09/2018–08/2024) • 6-МКПП • 240 Н·м'
        },
        rarityLabel: { en: 'LINEUP SWEET SPOT', de: 'ALLROUND-FAVORIT', ru: 'ЛУЧШИЙ ВЫБОР' },
        originalMsrp: { en: '€24,490 New', de: '24.490 € Neu', ru: '€24 490 новый' },
        estUsedPrice: '€12,900',
        perkLabel: { en: 'Renault-Mercedes 1.3 • 240–260 Nm • 2020+ Easy Link Facelift', de: 'Mit Mercedes entwickelt • 240–260 Nm • Ab 2020 mit Easy Link', ru: 'Разработка с Mercedes • 240–260 Н·м • Рестайлинг Easy Link' },
        remarkablePositives: {
          en: [
            'Refined Renault-Mercedes 1.3L cured 1.2 TCe flaws',
            'Effortless 240–260 Nm torque & 9.2–9.5 s sprint',
            '384 L boot and 1,700 kg braked towing cap',
            '2020+ facelift adds Easy Link & rotary climate dials',
            'Strong resale demand & 6.0–6.8 L/100km economy'
          ],
          de: [
            'Kultivierter 1.3-Liter (mit Mercedes) ohne 1.2-Mängel',
            'Kräftige 240–260 Nm & flotte 9,2–9,5 s auf 100',
            '384-L-Kofferraum und starke 1.700 kg Anhängelast',
            'Facelift 2020+ mit Easy Link & Klima-Drehreglern',
            'Hohe Marktnachfrage & sparsame 6,0–6,8 L/100km'
          ],
          ru: [
            'Проверенный 1.3 TCe (с Mercedes) без болезней 1.2',
            'Бодрая тяга 240–260 Н·м и 9,2–9,5 с до 100 км/ч',
            'Багажник 384 л и буксировка прицепа до 1 700 кг',
            'Рестайлинг 2020+ с Easy Link и крутилками климата',
            'Отличная ликвидность и расход 6,0–6,8 л/100 км'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic thermostat housing can weep coolant past 70k km',
            'Optional 7-EDC wet box wants 60–80k km oil changes',
            'Tighter rear knee room than a Golf VII',
            'Sleek C-pillars & small rear window reduce visibility',
            '47 L tank limits highway range around 735 km'
          ],
          de: [
            'Kunststoff-Thermostatgehäuse schwitzt teils ab 70 Tkm',
            'Optionales 7-EDC braucht Ölwechsel alle 60–80 Tkm',
            'Knapperer Fond-Knieraum als im VW Golf VII',
            'Breite C-Säulen erschweren Sicht nach schräg hinten',
            'Kleiner 47-L-Tank begrenzt Reichweite auf ~735 km'
          ],
          ru: [
            'Пластиковый корпус термостата может сопливить к 70 т. км',
            'Опциональный мокрый 7-EDC любит смену масла раз в 60–80 т. км',
            'Сзади меньше места для коленей, чем в VW Golf VII',
            'Широкие стойки сзади ограничивают обзорность',
            'Бак 47 л даёт умеренный запас хода около 735 км'
          ]
        },
        pillarScores: {
          performanceDynamics: 7.0,
          reliabilityQuality: 8.1,
          runningCostsTco: 8.2,
          comfortCabin: 7.8,
          spacePracticality: 7.0
        },
        specOverrides: {
          engineName: { en: '1.3L I4 TCe 140 Turbo', de: '1.3L Reihenvierzylinder TCe 140 Turbo', ru: '1.3L R4 TCe 140 Турбо' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,700 kg',
          sprint0100: '9.5 s',
          topSpeed: '205 km/h',
          peakTorque: '240 Nm @ 1,600 rpm',
          passingPunch: { en: 'Effortless · 260 Nm w/ 7-EDC', de: 'Souverän · 260 Nm mit 7-EDC', ru: 'Уверенная · 260 Н·м с 7-EDC' },
          realWorldFuel: '6.0–6.8 L/100km',
          tankRange: '47 L (~735 km)',
          euroNorm: 'Euro 6d (Petrol + GPF)',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierLow',
          valueRetention: '@retHigh',
          resaleDemand: '@demFast'
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: { en: ['Renault-Mercedes 1.3 H5Ht', 'Watch Thermostat Housing'], de: ['Renault-Mercedes 1.3 H5Ht', 'Thermostatgehäuse prüfen'], ru: ['Надёжный 1.3 H5Ht', 'Контроль термостата'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.3L H5Ht (M282) TCe 140 I4 Turbo', de: '1.3L H5Ht (M282) TCe 140 Reihenvierzylinder', ru: '1.3L H5Ht (M282) TCe 140 R4 Турбо' } },
                  { k: 'engineCode', v: 'H5Ht · 1,332 cc' },
                  { k: 'displacement', v: '1,332 cc · I4 Direct-Injected Turbo + GPF' },
                  { k: 'output', v: { en: '103 kW (140 HP)', de: '103 kW (140 PS)', ru: '103 кВт (140 л.с.)' } }
                ],
                note: {
                  en: 'Best-selling modern Mégane IV petrol: linear 240–260 Nm pull, quiet refinement, and proven durability well past 200,000 km once thermostat housing is monitored.',
                  de: 'Meistempfohlener moderner Mégane-Benziner: kräftige 240–260 Nm, hohe Laufkultur und langlebige Technik weit über 200.000 km.',
                  ru: 'Главный хит современного Mégane IV: 240–260 Н·м тяги, тихая работа и уверенный ресурс свыше 200 тыс. км при контроле термостата.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Benchmark 1.3 TCe 140 — Best Everyday Powertrain Balance in Mégane IV',
                strengths: [
                  'Cured 1.2 TCe cylinder/ring defects with plasma-sprayed bores, variable oil pump, and delta cylinder head.',
                  '240 Nm (6-MT) or 260 Nm (7-EDC) delivers effortless overtaking at modest fuel use.'
                ],
                watchouts: [
                  'Two-piece plastic thermostat housing can seep coolant from ~65,000–120,000 km.',
                  'Optional 7-EDC wet gearbox benefits from fresh oil every 60,000–80,000 km despite "sealed for life" marketing.'
                ],
                beforeYouBuy: [
                  'Inspect the plastic thermostat housing on the gearbox side of the engine for pink/white coolant residue.',
                  'Confirm 12,000–15,000 km oil-change history and test cold idle for smooth 4-cylinder steadiness.',
                  'If buying the 7-EDC auto, accelerate gently with windows down to rule out any brief 1–2–3 clutch whistle.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km • 1–3 yrs', action: '12,000–15,000 km RN17 low-ash oil & filter service', cost: '€170–€240', ifIgnored: 'Oil dilution & GPF load on short hops', damageCost: '€1,300+' },
                  { tier: 'yellow', km: '45,000–90,000 km • 3–6 yrs', action: 'Iridium spark plugs, brake fluid & optional 7-EDC oil', cost: '€260–€420', ifIgnored: 'Misfires or sluggish EDC shifts', damageCost: '€1,100–€1,900' },
                  { tier: 'orange', km: '90,000–135,000 km • 6–9 yrs', action: 'Replace plastic thermostat housing & clean intake valves', cost: '€480–€820', ifIgnored: 'Split coolant seam overheating cylinder head', damageCost: '€1,800–€3,000' },
                  { tier: 'orange', km: '135,000–180,000 km • 9–12 yrs', action: 'Clutch + slave cylinder (or 7-EDC wet pack) & water pump', cost: '€750–€1,650', ifIgnored: 'Clutch leak or wet-clutch slip', damageCost: '€2,000–€3,200' },
                  { tier: 'orange', km: '180,000–220,000 km • 12–14 yrs', action: 'Timing chain tensioner check & front suspension links', cost: '€640–€1,080', ifIgnored: 'Cold timing-chain rattle or knocking joints', damageCost: '€2,100–€3,400' },
                  { tier: 'red', km: '220,000–250,000+ km • 14–16+ yrs', action: 'Turbocharger core inspection & HPFP / injector service', cost: '€780–€1,420', ifIgnored: 'Boost loss or fuel-pump failure', damageCost: '€2,200–€3,600' }
                ]
              },
              de: {
                headline: 'Allround-Tipp 1.3 TCe 140 — Souverän, sparsam und technisch ausgereift',
                strengths: [
                  'Behebt die 1.2-TCe-Schäden dank Plasmabeschichtung, variabler Ölpumpe und neuer Zylinderkopf-Architektur.',
                  '240 Nm (6-Gang) bzw. 260 Nm (7-EDC) ermöglichen entspannte Autobahn-Überholmanöver.'
                ],
                watchouts: [
                  'Das zweiteilige Kunststoff-Thermostatgehäuse verliert zwischen 65.000 und 120.000 km gelegentlich Kühlmittel.',
                  'Das optionale 7-EDC mag trotz Lifetime-Angabe alle 60.000–80.000 km frisches Nasskupplungs-Öl.'
                ],
                beforeYouBuy: [
                  'Kunststoff-Thermostatgehäuse seitlich am Motor auf trockene rosa/weiße Kühlmittelspuren kontrollieren.',
                  'Auf regelmäßige 12.000–15.000-km-Ölwechsel und ruhigen Kaltlauf ohne Kettengeräusche achten.',
                  'Bei 7-EDC mit offenem Fenster sanft durch die Gänge 1–2–3 fahren und auf Kupplungspfeifen lauschen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km • 1–3 J.', action: 'RN17-Ölwechsel alle 12–15 Tkm & Filter', cost: '170–240 €', ifIgnored: 'Ölverdünnung & OPF-Belastung', damageCost: '1.300 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km • 3–6 J.', action: 'Zündkerzen, Bremsflüssigkeit & ggf. 7-EDC-Öl', cost: '260–420 €', ifIgnored: 'Zündaussetzer oder ruppiges EDC', damageCost: '1.100–1.900 €' },
                  { tier: 'orange', km: '90.000–135.000 km • 6–9 J.', action: 'Thermostatgehäuse erneuern & Einlassventile reinigen', cost: '480–820 €', ifIgnored: 'Gehäuse-Riss und Überhitzung', damageCost: '1.800–3.000 €' },
                  { tier: 'orange', km: '135.000–180.000 km • 9–12 J.', action: 'Kupplung + Ausrücker (bzw. 7-EDC) & Wasserpumpe', cost: '750–1.650 €', ifIgnored: 'Hydraulikleck oder Kupplungsschlupf', damageCost: '2.000–3.200 €' },
                  { tier: 'orange', km: '180.000–220.000 km • 12–14 J.', action: 'Kettenspanner prüfen & Vorderachs-Lager', cost: '640–1.080 €', ifIgnored: 'Kaltstart-Rasseln oder Poltern', damageCost: '2.100–3.400 €' },
                  { tier: 'red', km: '220.000–250.000+ km • 14–16+ J.', action: 'Turbolader & Hochdruckpumpe überprüfen', cost: '780–1.420 €', ifIgnored: 'Ladedruckverlust oder Pumpenschaden', damageCost: '2.200–3.600 €' }
                ]
              },
              ru: {
                headline: 'Оптимальный 1.3 TCe 140 — лучший баланс динамики, ресурса и расхода',
                strengths: [
                  'Плазменное напыление и цепь ГРМ полностью исключили проблемы прежнего 1.2 TCe.',
                  'Момент 240 Н·м (6-МКПП) или 260 Н·м (7-EDC) дарит уверенные обгоны на любой скорости.'
                ],
                watchouts: [
                  'Пластиковый корпус термостата нередко подтекает по шву к 65–120 тыс. км.',
                  'Робот 7-EDC рекомендуется обслуживать (замена масла) каждые 60–80 тыс. км.'
                ],
                beforeYouBuy: [
                  'Осмотрите корпус термостата сбоку мотора на предмет сухих розовых подтёков антифриза.',
                  'Ищите экземпляры со сменой масла раз в 10–15 тыс. км и ровным холодным пуском.',
                  'На версиях 7-EDC откройте окно при плавном разгоне 1–2–3, проверяя отсутствие короткого свиста сцеплений.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км • 1–3 г.', action: 'Замена масла RN17 каждые 12–15 тыс. км', cost: '€170–€240', ifIgnored: 'Разжижение масла и нагрузка на GPF', damageCost: '€1 300+' },
                  { tier: 'yellow', km: '45–90 тыс. км • 3–6 лет', action: 'Иридиевые свечи, тормозуха и масло 7-EDC', cost: '€260–€420', ifIgnored: 'Пропуски зажигания или толчки КПП', damageCost: '€1 100–€1 900' },
                  { tier: 'orange', km: '90–135 тыс. км • 6–9 лет', action: 'Замена термостата и чистка впускных клапанов', cost: '€480–€820', ifIgnored: 'Течь корпуса и перегрев мотора', damageCost: '€1 800–€3 000' },
                  { tier: 'orange', km: '135–180 тыс. км • 9–12 лет', action: 'Сцепление (или блок 7-EDC) и помпа', cost: '€750–€1 650', ifIgnored: 'Утечка выжимного или пробуксовка', damageCost: '€2 000–€3 200' },
                  { tier: 'orange', km: '180–220 тыс. км • 12–14 лет', action: 'Контроль цепи ГРМ и передних рычагов', cost: '€640–€1 080', ifIgnored: 'Стук цепи или износ шаровых', damageCost: '€2 100–€3 400' },
                  { tier: 'red', km: '220–250+ тыс. км • 14–16+ лет', action: 'Ревизия турбины и топливного насоса', cost: '€780–€1 420', ifIgnored: 'Потеря наддува или отказ ТНВД', damageCost: '€2 200–€3 600' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.4, badges: { en: ['Smooth 6-MT Standard', 'Optional 7-Wet EDC'], de: ['Solides 6-Gang-Getriebe', 'Optional mit 7-EDC'], ru: ['Крепкая 6-МКПП в базе', 'Бывает с мокрым 7-EDC'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Watch Front Drop Links'], de: ['Verzinkter Aufbau', 'Koppelstangen prüfen'], ru: ['Оцинкованный кузов', 'Смотреть стойки стаба'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Easy Link Era Ready', 'Check Keyless Handles'], de: ['Easy Link ab 2020 top', 'Keyless-Griffe prüfen'], ru: ['Easy Link с 2020+', 'Проверить ручки Keyless'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['Plush everyday ride', 'Quiet 2020+ Cabin'], de: ['Weiche Abstimmung', 'Ruhiger ab 2020'], ru: ['Мягкая подвеска', 'Тихий рест. 2020+'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['Often Intens / Bose Spec', '2020+ Climate Dials'], de: ['Meist Intens / Bose', 'Ab 2020 Drehregler'], ru: ['Часто Intens / Bose', 'С 2020 крутилки климата'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.2 m Turn Circle', 'Thick C-Pillars'], de: ['11,2 m Wendekreis', 'Breite C-Säulen'], ru: ['Разворот 11,2 м', 'Широкие задние стойки'] } },
          safetyProtection: { score: 8.3, badges: { en: ['5★ Euro NCAP', '2020+ Motorway Assist'], de: ['5★ Euro NCAP', 'Ab 2020 Stauassistent'], ru: ['5★ Euro NCAP', 'С 2020 автопилот 2 ур.'] } },
          passengerSpaceErgonomics: { score: 6.9, badges: { en: ['2,669 mm Wheelbase', 'Cozy Rear Knee Space'], de: ['2.669 mm Radstand', 'Knapperer Fondraum'], ru: ['База 2 669 мм', 'Умеренно сзади'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['384–1,247 L Boot', 'High Bumper Lip'], de: ['384–1.247 L Kofferraum', 'Hohe Ladekante'], ru: ['Багажник 384–1 247 л', 'Высокий порог'] } },
          payloadTowing: { score: 8.0, badges: { en: ['510 kg Payload', '1,700 kg Braked'], de: ['510 kg Zuladung', '1.700 kg Zuglast'], ru: ['Нагрузка 510 кг', 'Прицеп 1 700 кг'] } },
          accelerationOvertaking: { score: 6.5, badges: { en: ['9.5 s 0–100 km/h', '205 km/h Top Speed'], de: ['9,5 s 0–100 km/h', '205 km/h Spitze'], ru: ['9,5 с 0–100 км/ч', '205 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.6, badges: { en: ['240 Nm @ 1,600', 'Crisp Highway Punch'], de: ['240 Nm @ 1.600', 'Starke Überholreserve'], ru: ['240 Н·м @ 1 600', 'Уверенный обгон'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Light Front Weight', 'Comfort-Biased Chassis'], de: ['Leichte Vorderachse', 'Komfort-Fahrwerk'], ru: ['Лёгкий передок', 'Комфортное шасси'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m 100–0', '4× Disc Brakes'], de: ['~35,4 m 100–0', '4× Scheibenbremsen'], ru: ['~35,4 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.8 L/100km', '47 L (~735 km)'], de: ['6,0–6,8 L/100km', '47 L (~735 km)'], ru: ['6,0–6,8 л/100 км', 'Бак 47 л (~735 км)'] } },
          taxInsuranceNorm: { score: 8.5, badges: { en: ['Euro 6d Clean', 'Fair 140 HP Cover'], de: ['Sauberes Euro 6d', 'Faire 140-PS-Klasse'], ru: ['Чистый Euro 6d', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 8.3,
            badges: { en: ['Chain Timing · Wide Parts', 'Watch Thermostat Seam'], de: ['Steuerkette · Günstige Teile', 'Thermostat im Blick'], ru: ['Цепь без регламента', 'Следить за термостатом'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 12,000–15,000 km', de: 'Alle 12.000–15.000 km', ru: 'Каждые 12–15 тыс. км' }, action: { en: 'RN17 5W-30 low-ash synthetic oil change (protects chain & GPF)', de: 'RN17-5W-30-Ölwechsel für Kette & OPF', ru: 'Замена масла RN17 5W-30 для цепи и GPF' }, cost: '€170–€240' },
                { when: { en: 'Every 60,000 km', de: 'Alle 60.000 km', ru: 'Каждые 60 000 км' }, action: { en: 'Iridium spark plugs & coolant flush check', de: 'Iridium-Zündkerzen & Kühlmittel-Prüfung', ru: 'Замена иридиевых свечей и контроль антифриза' }, cost: '€190–€290' }
              ],
              critical: [
                { when: { en: '65,000–120,000 km', de: '65.000–120.000 km', ru: '65–120 тыс. км' }, action: { en: 'Plastic thermostat / coolant outlet housing replacement', de: 'Kunststoff-Thermostatgehäuse erneuern', ru: 'Замена пластикового корпуса термостата' }, cost: '€240–€420', risk: { en: 'Coolant seepage leading to head-gasket overheat', de: 'Kühlmittelverlust bis zur Zylinderkopf-Überhitzung', ru: 'Утечка антифриза и перегрев ГБЦ' }, damage: '€1,600–€2,600' },
                { when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' }, action: { en: 'Direct-injection intake clean & front drop links', de: 'Einlassventile reinigen & Koppelstangen vorn', ru: 'Чистка впускных клапанов и передние стойки стаба' }, cost: '€320–€580', risk: { en: 'Rough cold idle or front suspension knocking', de: 'Kaltlauf-Ruckeln oder Vorderachs-Poltern', ru: 'Троение на холодную или стук спереди' }, damage: '€900–€1,400' }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: { en: ['Top Petrol Liquidity', 'Fast Used Seller'], de: ['Gefragtester Benziner', 'Sehr wertstabil'], ru: ['Хит на вторичке', 'Отличная ликвидность'] } }
        }
      },
      {
        id: '1.3-tce-160',
        defaultGearboxId: '6-mt-sc',
        gearboxes: [
          { id: '6-mt-sc', isDefault: true },
          {
            id: '7-edc',
            estUsedPrice: '€15,400',
            specOverrides: {
              sprint0100: '8.7 s',
              topSpeed: '210 km/h',
              peakTorque: '270 Nm @ 1,800 rpm',
              realWorldFuel: '6.3–7.1 L/100km',
              tankRange: '47 L (~700 km)'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.1, badges: { en: ['8.7 s 0–100 km/h', '210 km/h Top'], de: ['8,7 s 0–100 km/h', '210 km/h Spitze'], ru: ['8,7 с 0–100 км/ч', '210 км/ч макс.'] } },
              midRangeTorquePassing: { score: 7.1, badges: { en: ['270 Nm @ 1,800 (EDC)', 'Strong Top-Gear Pull'], de: ['270 Nm @ 1.800 (EDC)', 'Starker Durchzug'], ru: ['270 Н·м @ 1 800 (EDC)', 'Мощный подхват'] } },
              efficiencyFuel: { score: 6.9, badges: { en: ['6.3–7.1 L/100km', '47 L (~700 km)'], de: ['6,3–7,1 L/100km', '47 L (~700 km)'], ru: ['6,3–7,1 л/100 км', 'Бак 47 л (~700 км)'] } }
            }
          }
        ],
        buyerFitGroup: 'tce-13',
        dossierGroup: 'bfb-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 160,
        drivetrain: 'FWD',
        fullName: '2020 Renault Mégane IV 1.3 TCe 160',
        engineBadge: '1.3L TCe • 160 HP',
        engineSubLabel: {
          en: '1.3L High-Output Turbo Chain (09/2018–06/2023) • 6-MT • 260 Nm',
          de: '1.3L Top-Turbo Kette (09/2018–06/2023) • 6-Gang • 260 Nm',
          ru: '1.3L форсир. турбо (09/2018–06/2023) • 6-МКПП • 260 Н·м'
        },
        rarityLabel: { en: 'BRISK CRUISER', de: 'FLOTTER KOMPAKT', ru: 'БЫСТРЫЙ ХЭТЧ' },
        originalMsrp: { en: '€26,990 New', de: '26.990 € Neu', ru: '€26 990 новый' },
        estUsedPrice: '€14,200',
        perkLabel: { en: '8.7–9.0 s Sprint • 260–270 Nm • Usually Intens / R.S. Line Trim', de: '8,7–9,0 s Sprint • 260–270 Nm • Oft Intens / R.S. Line', ru: 'Разгон 8,7–9,0 с • 260–270 Н·м • Часто Intens / R.S. Line' },
        remarkablePositives: {
          en: [
            'Brisk 8.7–9.0 s sprint & 210–212 km/h cruise',
            'Muscular 260–270 Nm pull on 1.3L tax footprint',
            '384 L hatch boot and 1,700 kg braked tow cap',
            'Typically well-equipped in Intens or R.S. Line',
            '6.1–6.9 L/100km petrol economy & high resale'
          ],
          de: [
            'Flotte 8,7–9,0 s Sprint & 210–212 km/h Spitze',
            'Starke 260–270 Nm bei kleiner 1.3L-Steuer',
            '384-L-Kofferraum und 1.700 kg Anhängelast',
            'Fast immer als reiches Intens- oder R.S.-Line-Modell',
            '6,1–6,9 L/100km Verbrauch & stabiler Restwert'
          ],
          ru: [
            'Живой разгон 8,7–9,0 с и до 212 км/ч на трассе',
            'Мощные 260–270 Н·м при скромном объёме 1.3 л',
            'Багажник 384 л и прицеп до 1 700 кг',
            'Обычно в богатых версиях Intens или R.S. Line',
            'Расход 6,1–6,9 л/100 км и высокая ликвидность'
          ]
        },
        notableNegatives: {
          en: [
            'Higher boost loads thermostat & cooling slightly harder',
            'No 4Control rear-axle steering (exclusive to GT)',
            'Lacks raw exhaust drama of GT 205 / R.S. models',
            'R.S. Line 18" alloys ride firmer on city potholes',
            'Pricier used market entry than 1.3 TCe 140'
          ],
          de: [
            'Höherer Ladedruck belastet Thermostat & Kühlung etwas mehr',
            'Ohne GT-4Control-Allradlenkung in engen Kurven träger',
            'Klingt dezenter als der sportliche GT 205 / R.S.',
            'Optionale 18"-R.S.-Line-Felgen rollen spürbar straffer',
            'Gebraucht spürbar teurer als gleich junge TCe 140'
          ],
          ru: [
            'Выше наддув — строже контроль термостата и масла',
            'Нет подруливающей задней оси 4Control, как у GT',
            'Звучит спокойно без спортивного акцента GT 205',
            'Диски 18" на R.S. Line жёстче передают мелкие ямы',
            'Стоит заметно дороже популярной версии на 140 л.с.'
          ]
        },
        pillarScores: {
          performanceDynamics: 7.2,
          reliabilityQuality: 8.1,
          runningCostsTco: 8.1,
          comfortCabin: 7.8,
          spacePracticality: 7.0
        },
        specOverrides: {
          engineName: { en: '1.3L I4 TCe 160 Turbo', de: '1.3L Reihenvierzylinder TCe 160 Turbo', ru: '1.3L R4 TCe 160 Турбо' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,700 kg',
          sprint0100: '9.0 s',
          topSpeed: '212 km/h',
          peakTorque: '260 Nm @ 1,600 rpm',
          passingPunch: { en: 'Strong Surge · 270 Nm w/ 7-EDC', de: 'Kräftiger Schub · 270 Nm mit 7-EDC', ru: 'Мощная тяга · 270 Н·м с 7-EDC' },
          realWorldFuel: '6.1–6.9 L/100km',
          tankRange: '47 L (~725 km)',
          euroNorm: 'Euro 6d (Petrol + GPF)',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierLow',
          valueRetention: '@retHigh',
          resaleDemand: '@demFast'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['Top 1.3 H5Ht Output', 'Short 10–12k Oil Best'], de: ['1.3 H5Ht Ausbaustufe', '10–12 Tkm Ölwechsel ideal'], ru: ['Старший 1.3 H5Ht (160)', 'Масло раз в 10–12 т. км'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.3L H5Ht (M282) TCe 160 I4 Turbo', de: '1.3L H5Ht (M282) TCe 160 Reihenvierzylinder', ru: '1.3L H5Ht (M282) TCe 160 R4 Турбо' } },
                  { k: 'engineCode', v: 'H5Ht · 1,332 cc' },
                  { k: 'displacement', v: '1,332 cc · I4 Direct-Injected Turbo + GPF' },
                  { k: 'output', v: { en: '116–117 kW (158–160 HP)', de: '116–117 kW (158–160 PS)', ru: '116–117 кВт (158–160 л.с.)' } }
                ],
                note: {
                  en: 'High-output version of the shared Renault-Mercedes 1.3 turbo (replaced GT 205 in late 2018); genuinely swift on motorways while keeping modest 1.3L running costs.',
                  de: 'Stärkste Stufe des 1.3-Liter-Gemeinschaftsmotors (ab Ende 2018 Nachfolger für normale Top-Trims); schnell auf der Autobahn bei kleinem Unterhalt.',
                  ru: 'Самая мощная гражданская версия мотора 1.3 (заменила 1.6 GT в конце 2018 года); отличная динамика на трассе при умеренном расходе.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Swift 160 HP 1.3 TCe — Punchy Autobahn Pace With Proven H5Ht Architecture',
                strengths: [
                  'Out-pulls many older 1.6–2.0L petrols while retaining low 1.3L displacement tax and fuel consumption.',
                  'Shares sturdy plasma-coated bores and delta cylinder head with the 140 HP sweet spot.'
                ],
                watchouts: [
                  'Higher boost demands stricter 10,000–12,000 km oil changes and healthy thermostat cooling.',
                  'Plastic thermostat housing seepage remains the #1 cooling-system item to inspect.'
                ],
                beforeYouBuy: [
                  'Check thermostat housing seam and coolant reservoir level thoroughly.',
                  'Inspect service history for annual oil changes under 15,000 km and healthy spark plugs.',
                  'Test 7-EDC smooth engagement or 6-MT clutch bite under full 3rd-gear acceleration.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km • 1–3 yrs', action: '10,000–12,000 km RN17 low-ash oil & filter service', cost: '€170–€240', ifIgnored: 'Thermal oil breakdown & GPF load', damageCost: '€1,400+' },
                  { tier: 'yellow', km: '45,000–90,000 km • 3–6 yrs', action: 'Iridium spark plugs, brake fluid & optional 7-EDC oil', cost: '€260–€420', ifIgnored: 'Boost misfires or jerky EDC shifts', damageCost: '€1,100–€1,950' },
                  { tier: 'orange', km: '90,000–135,000 km • 6–9 yrs', action: 'Replace plastic thermostat housing & clean intake valves', cost: '€480–€820', ifIgnored: 'Split coolant housing overheating cylinder head', damageCost: '€1,900–€3,100' },
                  { tier: 'orange', km: '135,000–180,000 km • 9–12 yrs', action: 'Clutch + slave (or 7-EDC wet pack) & water pump', cost: '€780–€1,700', ifIgnored: 'Hydraulic clutch slip or wet-pack wear', damageCost: '€2,100–€3,300' },
                  { tier: 'orange', km: '180,000–220,000 km • 12–14 yrs', action: 'Timing chain tensioner check & front wishbones', cost: '€640–€1,080', ifIgnored: 'Cold chain rattle or steering play', damageCost: '€2,200–€3,500' },
                  { tier: 'red', km: '220,000–250,000+ km • 14–16+ yrs', action: 'Turbocharger core inspection & HPFP / injector service', cost: '€820–€1,480', ifIgnored: 'Boost loss or high-mileage fuel pump failure', damageCost: '€2,400–€3,800' }
                ]
              },
              de: {
                headline: 'Spritziger 160-PS-1.3-TCe — Schneller Reise-Kompakt mit solider Basis',
                strengths: [
                  'Zieht stärker durch als ältere 1.6–2.0-Liter-Sauger bei deutlich kleinerem Steuer- und Verbrauchsprofil.',
                  'Plasmabeschichtung und Steuerkette teilen sich die robuste Basis mit der 140-PS-Empfehlung.'
                ],
                watchouts: [
                  'Höhere Spitzenleistung profitiert spürbar von kurzen 10.000–12.000-km-Ölwechseln.',
                  'Kunststoff-Thermostatgehäuse bleibt wichtigster Prüfpunkt beim Kühlsystem.'
                ],
                beforeYouBuy: [
                  'Thermostatgehäuse und Kühlmittelstand exakt auf feinen Verlust oder Krusten prüfen.',
                  'Jährliche Ölwechsel (unter 15 Tkm) und sauber ansprechendes Gas ohne Ruckeln kontrollieren.',
                  'Im 3. Gang ab 2.000/min unter Volllast die 7-EDC-Schaltübergänge oder Kupplung testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km • 1–3 J.', action: 'RN17-Ölwechsel alle 10–12 Tkm & Filter', cost: '170–240 €', ifIgnored: 'Ölalterung & OPF-Belastung', damageCost: '1.400 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km • 3–6 J.', action: 'Zündkerzen, Bremsflüssigkeit & ggf. 7-EDC-Öl', cost: '260–420 €', ifIgnored: 'Aussetzer unter Ladedruck', damageCost: '1.100–1.950 €' },
                  { tier: 'orange', km: '90.000–135.000 km • 6–9 J.', action: 'Thermostatgehäuse ersetzen & Einlassventile reinigen', cost: '480–820 €', ifIgnored: 'Kühlmittelverlust bis Überhitzung', damageCost: '1.900–3.100 €' },
                  { tier: 'orange', km: '135.000–180.000 km • 9–12 J.', action: 'Kupplung (bzw. 7-EDC-Paket) & Wasserpumpe', cost: '780–1.700 €', ifIgnored: 'Kupplungsschlupf oder Notlauf', damageCost: '2.100–3.300 €' },
                  { tier: 'orange', km: '180.000–220.000 km • 12–14 J.', action: 'Kettenspanner prüfen & Vorderachse überholen', cost: '640–1.080 €', ifIgnored: 'Kaltstart-Rasseln oder Spiel', damageCost: '2.200–3.500 €' },
                  { tier: 'red', km: '220.000–250.000+ km • 14–16+ J.', action: 'Turbolader & Hochdruckpumpe prüfen', cost: '820–1.480 €', ifIgnored: 'Ladedruckverlust oder Pumpendefekt', damageCost: '2.400–3.800 €' }
                ]
              },
              ru: {
                headline: 'Динамичный 1.3 TCe 160 — быстрый разгон на трассе при скромном налоге',
                strengths: [
                  'По тяге уверенно обходит старые атмосферники 1.8–2.0 л, оставаясь экономичным и недорогим по налогу.',
                  'Разделяет надёжную конструкцию блока с напылением и цепью ГРМ с версией 140 л.с.'
                ],
                watchouts: [
                  'Повышенная форсировка требует более частой замены масла каждые 10–12 тыс. км.',
                  'Пластиковый корпус термостата остаётся главным слабым местом системы охлаждения.'
                ],
                beforeYouBuy: [
                  'Проверьте корпус термостата сбоку головки блока и уровень антифриза на горячую и холодную.',
                  'Убедитесь в наличии регулярного сервиса с заменой масла не реже 15 тыс. км.',
                  'На 3-й передаче проверьте ровный разгон под полным газом без провалов и толчков 7-EDC.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км • 1–3 г.', action: 'Масло RN17 каждые 10–12 тыс. км', cost: '€170–€240', ifIgnored: 'Перегрев масла и нагрузка на GPF', damageCost: '€1 400+' },
                  { tier: 'yellow', km: '45–90 тыс. км • 3–6 лет', action: 'Иридиевые свечи, тормозуха и масло 7-EDC', cost: '€260–€420', ifIgnored: 'Пропуски под наддувом или пинки КПП', damageCost: '€1 100–€1 950' },
                  { tier: 'orange', km: '90–135 тыс. км • 6–9 лет', action: 'Замена термостата и чистка впуска', cost: '€480–€820', ifIgnored: 'Трещина корпуса и перегрев ГБЦ', damageCost: '€1 900–€3 100' },
                  { tier: 'orange', km: '135–180 тыс. км • 9–12 лет', action: 'Сцепление (или блок 7-EDC) и помпа', cost: '€780–€1 700', ifIgnored: 'Пробуксовка или аварийный режим', damageCost: '€2 100–€3 300' },
                  { tier: 'orange', km: '180–220 тыс. км • 12–14 лет', action: 'Проверка цепи ГРМ и передней подвески', cost: '€640–€1 080', ifIgnored: 'Шум цепи на холодную', damageCost: '€2 200–€3 500' },
                  { tier: 'red', km: '220–250+ тыс. км • 14–16+ лет', action: 'Ревизия турбины и топливного насоса', cost: '€820–€1 480', ifIgnored: 'Потеря наддува или поломка ТНВД', damageCost: '€2 400–€3 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.4, badges: { en: ['Crisp 6-MT Standard', 'Snappy 7-EDC Option'], de: ['Solides 6-Gang-Getriebe', 'Flinkes 7-EDC optional'], ru: ['6-МКПП в базе', 'Быстрый 7-EDC опция'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Watch Front Drop Links'], de: ['Verzinkter Aufbau', 'Koppelstangen prüfen'], ru: ['Оцинкованный кузов', 'Смотреть стойки стаба'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Easy Link Era Ready', 'Check Keyless Handles'], de: ['Easy Link ab 2020 top', 'Keyless-Griffe prüfen'], ru: ['Easy Link с 2020+', 'Проверить ручки Keyless'] } },
          rideNoiseComfort: { score: 7.8, badges: { en: ['Composed Ride', '18" R.S. Line Firmer'], de: ['Souveränes Reisen', '18"-R.S.-Line straffer'], ru: ['Тихая трасса', 'На 18" R.S. Line жёстче'] } },
          interiorQualityFeatures: { score: 7.9, badges: { en: ['Intens / R.S. Line Spec', '2020+ Easy Link Tech'], de: ['Oft Intens / R.S. Line', 'Easy Link & Drehregler'], ru: ['Часто Intens / R.S. Line', 'Easy Link и крутилки'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.2 m Turn Circle', 'Camera Usually Fitted'], de: ['11,2 m Wendekreis', 'Meist mit Kamera'], ru: ['Разворот 11,2 м', 'Обычно с камерой'] } },
          safetyProtection: { score: 8.3, badges: { en: ['5★ Euro NCAP', 'Full ADAS Suite Opt.'], de: ['5★ Euro NCAP', 'Volle Assistenten opt.'], ru: ['5★ Euro NCAP', 'Полный пакет ассистентов'] } },
          passengerSpaceErgonomics: { score: 6.9, badges: { en: ['2,669 mm Wheelbase', 'Cozy Rear Knee Room'], de: ['2.669 mm Radstand', 'Knapperer Fondraum'], ru: ['База 2 669 мм', 'Умеренно сзади'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['384–1,247 L Boot', 'High Bumper Lip'], de: ['384–1.247 L Kofferraum', 'Hohe Ladekante'], ru: ['Багажник 384–1 247 л', 'Высокий порог'] } },
          payloadTowing: { score: 8.0, badges: { en: ['510 kg Payload', '1,700 kg Braked'], de: ['510 kg Zuladung', '1.700 kg Zuglast'], ru: ['Нагрузка 510 кг', 'Прицеп 1 700 кг'] } },
          accelerationOvertaking: { score: 6.9, badges: { en: ['9.0 s 0–100 km/h', '212 km/h Top Speed'], de: ['9,0 s 0–100 km/h', '212 km/h Spitze'], ru: ['9,0 с 0–100 км/ч', '212 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.9, badges: { en: ['260 Nm @ 1,600', 'Rapid Motorway Pull'], de: ['260 Nm @ 1.600', 'Starker Antritt'], ru: ['260 Н·м @ 1 600', 'Отличный подхват'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Predictable Front Drive', 'No 4Control Rear Steer'], de: ['Sicherer Fronttriebler', 'Ohne GT-4Control'], ru: ['Стабильный передок', 'Без 4Control'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m 100–0', '4× Disc Brakes'], de: ['~35,4 m 100–0', '4× Scheibenbremsen'], ru: ['~35,4 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 7.1, badges: { en: ['6.1–6.9 L/100km', '47 L (~725 km)'], de: ['6,1–6,9 L/100km', '47 L (~725 km)'], ru: ['6,1–6,9 л/100 км', 'Бак 47 л (~725 км)'] } },
          taxInsuranceNorm: { score: 8.3, badges: { en: ['Euro 6d Clean', 'Low 1.3L Displacement Tax'], de: ['Sauberes Euro 6d', 'Günstige 1.3-Steuer'], ru: ['Чистый Euro 6d', 'Выгодный налог 1.3'] } },
          maintenanceRepairCosts: {
            score: 8.3,
            badges: { en: ['Chain Timing · Wide Parts', 'Watch Thermostat Seam'], de: ['Steuerkette · Günstige Teile', 'Thermostat im Blick'], ru: ['Цепь без регламента', 'Следить за термостатом'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 10,000–12,000 km', de: 'Alle 10.000–12.000 km', ru: 'Каждые 10–12 тыс. км' }, action: { en: 'RN17 5W-30 low-ash synthetic oil change (protects turbo & GPF)', de: 'RN17-5W-30-Ölwechsel für Turbo & OPF', ru: 'Замена масла RN17 5W-30 для турбины и GPF' }, cost: '€170–€240' },
                { when: { en: 'Every 60,000 km', de: 'Alle 60.000 km', ru: 'Каждые 60 000 км' }, action: { en: 'Iridium spark plugs & coolant concentration check', de: 'Iridium-Zündkerzen & Kühlmittel prüfen', ru: 'Иридиевые свечи и проверка антифриза' }, cost: '€190–€290' }
              ],
              critical: [
                { when: { en: '65,000–120,000 km', de: '65.000–120.000 km', ru: '65–120 тыс. км' }, action: { en: 'Plastic thermostat / coolant outlet housing replacement', de: 'Kunststoff-Thermostatgehäuse erneuern', ru: 'Замена пластикового корпуса термостата' }, cost: '€240–€420', risk: { en: 'Coolant seepage causing head-gasket overheat', de: 'Kühlmittelverlust bis zur Überhitzung', ru: 'Утечка антифриза и перегрев ГБЦ' }, damage: '€1,700–€2,700' },
                { when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' }, action: { en: 'Direct-injection intake clean & front drop links', de: 'Einlassventile reinigen & Koppelstangen vorn', ru: 'Чистка впускных клапанов и передние стойки стаба' }, cost: '€320–€580', risk: { en: 'Rough cold idle or front axle knocking', de: 'Kaltlauf-Ruckeln oder Poltern vorn', ru: 'Троение на холодную или стук спереди' }, damage: '€900–€1,400' }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: { en: ['Sought-After Top 1.3', 'Strong Resale Liquidity'], de: ['Begehrtes 160-PS-Modell', 'Sehr wertstabil'], ru: ['Ликвидный топ-1.3', 'Хорошо держит цену'] } }
        }
      },
      {
        id: '1.6-tce-205-gt',
        defaultGearboxId: '7-edc',
        gearboxes: [{ id: '7-edc', isDefault: true }],
        buyerFitGroup: 'gt-4control',
        dossierGroup: 'bfb-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 205,
        drivetrain: 'FWD',
        fullName: '2017 Renault Mégane IV GT 205 (4Control)',
        engineBadge: '1.6L TCe GT • 205 HP',
        engineSubLabel: {
          en: '1.6L Warm-Hatch Chain Turbo + 4Control (01/2016–08/2018) • 7-EDC • 280 Nm',
          de: '1.6L Ketten-Turbo + Allradlenkung 4Control (01/2016–08/2018) • 7-EDC • 280 Nm',
          ru: '1.6L цепной турбо + 4Control (01/2016–08/2018) • 7-EDC • 280 Н·м'
        },
        rarityLabel: { en: '4CONTROL WARM HATCH', de: '4CONTROL-SPORTLER', ru: 'ПОДОГРЕТЫЙ GT' },
        originalMsrp: { en: '€30,490 New', de: '30.490 € Neu', ru: '€30 490 новый' },
        estUsedPrice: '€15,600',
        perkLabel: { en: '4Control 4-Wheel Steering • 7.1 s Launch Control • Alcantara Bucket Seats', de: '4Control-Allradlenkung • 7,1 s Launch Control • Alcantara-Sportsitze', ru: 'Подруливание 4Control • Launch Control 7,1 с • Ковши Alcantara' },
        remarkablePositives: {
          en: [
            '4Control 4-wheel steering makes corners effortless',
            'Brisk 7.1 s sprint, 230 km/h top, and 320 mm brakes',
            'Supportive Alcantara sport seats & paddle shifters',
            'Sturdy M5Mt 1.6L turbo without 1.2 TCe flaws',
            'Future-classic appeal keeps resale strong'
          ],
          de: [
            '4Control-Allradlenkung sorgt für enorme Kurvenagilität',
            'Flotte 7,1 s auf 100, 230 km/h & große 320-mm-Bremsen',
            'Tolle Alcantara-Sportsitze und feste Schaltwippen',
            'Robuster 1.6-M5Mt-Turbo ohne 1.2-TCe-Krankheiten',
            'Hoher Werterhalt durch begehrten GT-Status'
          ],
          ru: [
            'Подруливающая ось 4Control дарит потрясающую вёрткость',
            'Разгон 7,1 с, макс. 230 км/ч и передние тормоза 320 мм',
            'Отличные спортивные ковши Alcantara и лепестки',
            'Крепкий цепной турбо 1.6 M5Mt без проблем 1.2 TCe',
            'Коллекционный статус GT отлично держит цену'
          ]
        },
        notableNegatives: {
          en: [
            'Early 7-EDC wet box prone to 1–2–3 clutch whine',
            'Firm Renault Sport ride & 18" tyres on rough tarmac',
            '7.2–8.2 L/100km thirstier in brisk driving',
            '4Control rear tie-rods & actuator pricey past 120k km',
            'Pre-2020 R-Link 2 infotainment & Euro 6b status'
          ],
          de: [
            'Frühes 7-EDC neigt teils zu Pfeifen beim Einkuppeln',
            'Straffes Sportfahrwerk mit 18"-Rädern auf Schlaglöchern',
            'Mit 7,2–8,2 L/100km spürbar durstiger bei flotter Fahrt',
            '4Control-Spurstangen & Aktuator ab 120 Tkm teurer',
            'Altes R-Link 2 ohne physische Klima-Drehregler'
          ],
          ru: [
            'Ранние 7-EDC склонны к подвыванию сцеплений (1–2–3)',
            'Жёсткая подвеска Renault Sport и шины 18" на ямах',
            'Расход 7,2–8,2 л/100 км ощутимо растёт при активной езде',
            'Тяги и актуатор 4Control дороги в ремонте к 120 т. км',
            'Старая мультимедиа R-Link 2 без крутилок климата'
          ]
        },
        pillarScores: {
          performanceDynamics: 8.0,
          reliabilityQuality: 7.7,
          runningCostsTco: 7.1,
          comfortCabin: 7.8,
          spacePracticality: 7.0
        },
        specOverrides: {
          engineName: { en: '1.6L I4 TCe 205 GT (M5Mt)', de: '1.6L Reihenvierzylinder TCe 205 GT', ru: '1.6L R4 TCe 205 GT (M5Mt)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: { en: '7-Speed Wet EDC (Automatic)', de: '7-Gang Nass-EDC (Automatik)', ru: '7-ст. Мокрый EDC (Автомат)' },
          clutchDmf: '@dualClutchWet',
          suspensionWear: '@suspSport',
          rideTuning: { en: 'Renault Sport Tuned · 4Control', de: 'Renault-Sport-Abstimmung · 4Control', ru: 'Настройка Renault Sport · 4Control' },
          turningCircle: '10.4 m (4Control)',
          chassisFeel: { en: '4Control 4-Wheel Steering Agility', de: '4Control-Allradlenkung · Messerscharf', ru: 'Подруливание 4Control · Острая рулёжка' },
          braking1000: '~34.6 m',
          towingBraked: '1,650 kg',
          sprint0100: '7.1 s',
          topSpeed: '230 km/h',
          peakTorque: '280 Nm @ 2,400 rpm',
          passingPunch: { en: 'Punchy · Multi-Change Downshift', de: 'Kraftvoll · Schneller Kickdown', ru: 'Резвая · Мгновенный кикдаун' },
          realWorldFuel: '7.2–8.2 L/100km',
          tankRange: '50 L (~650 km)',
          euroNorm: 'Euro 6b (Petrol)',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh',
          valueRetention: '@retHigh',
          resaleDemand: '@demFast'
        },
        subStats: {
          powertrainDurability: {
            score: 7.9,
            badges: { en: ['Proven M5Mt 1.6 Chain Turbo', 'Watch Early 7-EDC & Boost Pipes'], de: ['Bewährter M5Mt 1.6 Turbo', 'Frühes 7-EDC & Ladedruck prüfen'], ru: ['Крепкий 1.6 M5Mt (Clio RS)', 'Проверить 7-EDC и патрубки'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L M5Mt (MR16DDT) TCe 205 I4 Turbo', de: '1.6L M5Mt (MR16DDT) TCe 205 Reihenvierzylinder', ru: '1.6L M5Mt (MR16DDT) TCe 205 R4 Турбо' } },
                  { k: 'engineCode', v: 'M5Mt · 1,618 cc' },
                  { k: 'displacement', v: '1,618 cc · I4 Direct-Injected Turbo' },
                  { k: 'output', v: { en: '151 kW (205 HP)', de: '151 kW (205 PS)', ru: '151 кВт (205 л.с.)' } }
                ],
                note: {
                  en: 'Shared with the Clio IV RS and Nissan Juke/Pulsar DIG-T 190: robust timing-chain 1.6L block, paired exclusively with the 7-EDC dual-clutch gearbox.',
                  de: 'Bekannt aus dem Clio IV RS: langlebiger 1.6-Liter-Kettenmotor mit 205 PS, ausschließlich gekoppelt mit dem 7-Gang-Nass-EDC.',
                  ru: 'Проверенный по Clio IV RS цепной турбомотор 1.6 мощностью 205 л.с., работавший только в паре с роботом 7-EDC.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Robust M5Mt 205 HP Turbo — Mechanically Sound, Check Early 7-EDC & 4Control',
                strengths: [
                  'Clio RS-derived 1.6 turbo block handles tuning and spirited driving well without 1.2 TCe cylinder flaws.',
                  'Timing chain and forged internals hold up well past 200,000 km with 10,000 km oil changes.'
                ],
                watchouts: [
                  'Early 2016–2017 GT 205 7-EDC boxes can emit a brief clutch "whoop" noise on 1–2–3 upshifts or overheat on track.',
                  'Charge pipe seals, diverter valve, and high-pressure fuel pump can wear past 110,000 km.'
                ],
                beforeYouBuy: [
                  'Test brisk 1st–2nd–3rd upshifts with windows down for any brief clutch-pack whine ("whoop") and verify prior 7-EDC oil service.',
                  'Turn the wheel lock-to-lock slowly in a quiet car park so you can watch the rear wheels steer cleanly without clunks.',
                  'Inspect service records for 10,000 km oil changes and check for undisclosed remap/tuning.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km • 1–3 yrs', action: '10,000 km full-synthetic oil & sport spark plug check', cost: '€190–€270', ifIgnored: 'Thermal oil breakdown under boost', damageCost: '€1,500+' },
                  { tier: 'yellow', km: '45,000–90,000 km • 3–6 yrs', action: '7-EDC wet fluid service (60k km), spark plugs & 320mm brakes', cost: '€380–€650', ifIgnored: 'EDC shift harshness or warped front discs', damageCost: '€1,400–€2,600' },
                  { tier: 'orange', km: '90,000–135,000 km • 6–9 yrs', action: '4Control rear tie-rods, intake clean & diverter valve', cost: '€580–€980', ifIgnored: 'Rear toe play or boost drop', damageCost: '€1,500–€2,400' },
                  { tier: 'orange', km: '135,000–180,000 km • 9–12 yrs', action: '7DCT300 wet clutch pack / thermostat & Renault Sport dampers', cost: '€1,400–€2,400', ifIgnored: 'Clutch slip or tired damping', damageCost: '€2,600–€3,800' },
                  { tier: 'orange', km: '180,000–220,000 km • 12–14 yrs', action: 'Timing chain tensioner check & boost/coolant hoses', cost: '€750–€1,250', ifIgnored: 'Chain rattle or hose rupture', damageCost: '€2,400–€3,800' },
                  { tier: 'red', km: '220,000–250,000+ km • 14–16+ yrs', action: 'Turbocharger overhaul & high-pressure fuel pump', cost: '€980–€1,750', ifIgnored: 'Boost seal failure or lean misfire', damageCost: '€2,800–€4,500' }
                ]
              },
              de: {
                headline: 'Solider M5Mt 205-PS-Turbo — Mechanisch kernig, 7-EDC & 4Control prüfen',
                strengths: [
                  'Vom Clio RS abgeleiteter 1.6-Liter-Block bleibt völlig frei von den 1.2-TCe-Motorschäden.',
                  'Steuerkette und robuste Basis vertragen bei 10.000-km-Ölservice problemlos über 200.000 km.'
                ],
                watchouts: [
                  'Frühe 2016–2017er 7-EDC-Getriebe zeigen teils kurzes Einkuppel-Pfeifen bei Gang 1–2–3.',
                  'Ladedruckschläuche, Schubumluftventil und 4Control-Hinterachslenker kosten im Alter etwas mehr.'
                ],
                beforeYouBuy: [
                  'Mit offenem Fenster beim Beschleunigen durch Gang 1–2–3 auf kurzes Kupplungs-Pfeifen achten und 7-EDC-Ölbelege prüfen.',
                  'Im Stand und bei Schritttempo einlenken — hintere 4Control-Lenkung muss geräuschlos und ohne Warnleuchte arbeiten.',
                  'Saubere 10.000-km-Ölhistorie prüfen und verbastelte Chiptuning-Wagen meiden.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km • 1–3 J.', action: '10.000-km-Vollsynthetik-Ölservice & Zündkerzen prüfen', cost: '190–270 €', ifIgnored: 'Ölalterung unter Ladedruck', damageCost: '1.500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km • 3–6 J.', action: '7-EDC-Ölwechsel (60 Tkm), Kerzen & 320-mm-Bremse', cost: '380–650 €', ifIgnored: 'Ruppige Schaltvorgänge oder Rubbeln', damageCost: '1.400–2.600 €' },
                  { tier: 'orange', km: '90.000–135.000 km • 6–9 J.', action: '4Control-Spurstangen, Einlassventile & Schubumluftventil', cost: '580–980 €', ifIgnored: 'Spiel an Hinterachse oder Druckverlust', damageCost: '1.500–2.400 €' },
                  { tier: 'orange', km: '135.000–180.000 km • 9–12 J.', action: '7DCT300-Kupplungspaket & Renault-Sport-Dämpfer', cost: '1.400–2.400 €', ifIgnored: 'Kupplungsschlupf oder weiches Fahrwerk', damageCost: '2.600–3.800 €' },
                  { tier: 'orange', km: '180.000–220.000 km • 12–14 J.', action: 'Steuerkette prüfen & Ladeluft-/Kühlschläuche', cost: '750–1.250 €', ifIgnored: 'Kettenrasseln oder Schlauchplatzung', damageCost: '2.400–3.800 €' },
                  { tier: 'red', km: '220.000–250.000+ km • 14–16+ J.', action: 'Turbolader-Revision & Hochdruckpumpe prüfen', cost: '980–1.750 €', ifIgnored: 'Ladedruckverlust oder Magerlauf', damageCost: '2.800–4.500 €' }
                ]
              },
              ru: {
                headline: 'Крепкий турбо 1.6 M5Mt (205 л.с.) — следите за ранним 7-EDC и осью 4Control',
                strengths: [
                  'Блок от Clio RS лишён проблем 1.2 TCe и отлично держит высокие нагрузки.',
                  'Цепь ГРМ и поршневая служат свыше 200 тыс. км при замене масла каждые 10 тыс. км.'
                ],
                watchouts: [
                  'На ранних 7-EDC 2016–2017 гг. встречается короткий свист сцеплений при переключении 1–2–3.',
                  'Пластиковые патрубки наддува, байпас и задние тяги 4Control требуют внимания на пробеге.'
                ],
                beforeYouBuy: [
                  'При открытом окне проверьте разгон на 1–2–3 передачах на отсутствие свиста сцеплений и уточните сервис масла 7-EDC.',
                  'На малой скорости проверьте плавный поворот задних колёс 4Control без стуков и ошибок.',
                  'Требуйте историю замены масла раз в 10 тыс. км и избегайте агрессивного чип-тюнинга.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км • 1–3 г.', action: 'Синтетика строго каждые 10 тыс. км и свечи', cost: '€190–€270', ifIgnored: 'Перегрев масла под наддувом', damageCost: '€1 500+' },
                  { tier: 'yellow', km: '45–90 тыс. км • 3–6 лет', action: 'Масло 7-EDC (60 тыс. км), свечи и тормоза 320 мм', cost: '€380–€650', ifIgnored: 'Рывки робота или биение дисков', damageCost: '€1 400–€2 600' },
                  { tier: 'orange', km: '90–135 тыс. км • 6–9 лет', action: 'Тяги 4Control, чистка впуска и клапан байпаса', cost: '€580–€980', ifIgnored: 'Люфт сзади или потеря наддува', damageCost: '€1 500–€2 400' },
                  { tier: 'orange', km: '135–180 тыс. км • 9–12 лет', action: 'Пакет сцеплений 7DCT300 и стойки Renault Sport', cost: '€1 400–€2 400', ifIgnored: 'Пробуксовка сцеплений', damageCost: '€2 600–€3 800' },
                  { tier: 'orange', km: '180–220 тыс. км • 12–14 лет', action: 'Ревизия цепи ГРМ и патрубков наддува/охлаждения', cost: '€750–€1 250', ifIgnored: 'Шум цепи или разрыв шланга', damageCost: '€2 400–€3 800' },
                  { tier: 'red', km: '220–250+ тыс. км • 14–16+ лет', action: 'Ремонт турбины и проверка ТНВД', cost: '€980–€1 750', ifIgnored: 'Течь масла турбины или бедная смесь', damageCost: '€2 800–€4 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['7-Speed Wet EDC', 'Launch Control + Paddles'], de: ['7-Gang Nass-EDC', 'Launch Control + Wippen'], ru: ['Мокрый 7-EDC', 'Launch Control и лепестки'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Pre-FL 2016–18 Build', 'Watch 4Control Tie-Rods'], de: ['Vor-FL 2016–18 Baujahr', '4Control-Lenker prüfen'], ru: ['Сборка 2016–2018 гг.', 'Смотреть тяги 4Control'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['4Control + R-Link 2', 'Check Keyless Handles'], de: ['4Control + R-Link 2', 'Keyless-Griffe prüfen'], ru: ['4Control + R-Link 2', 'Проверить ручки Keyless'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Firm Sport Suspension', '18" Tyres Audible'], de: ['Straffes Sportfahrwerk', '18"-Reifen hörbarer'], ru: ['Плотная спортподвеска', 'Шумнее на шинах 18"'] } },
          interiorQualityFeatures: { score: 8.1, badges: { en: ['Alcantara Sport Buckets', 'Multi-Sense + Bose Opt.'], de: ['Alcantara-Sportsitze', 'Multi-Sense + Bose opt.'], ru: ['Ковши Alcantara', 'Multi-Sense и опц. Bose'] } },
          visibilityManeuverability: { score: 7.9, badges: { en: ['10.4 m Turn (4Control)', 'Thick Rear Pillars'], de: ['10,4 m Wendekreis (4Ctrl)', 'Breite C-Säulen'], ru: ['Разворот 10,4 м (4Ctrl)', 'Широкие стойки сзади'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP', 'Pop-Up HUD + 320mm Brakes'], de: ['5★ Euro NCAP', 'HUD + 320-mm-Bremse'], ru: ['5★ Euro NCAP', 'Проекция + тормоза 320мм'] } },
          passengerSpaceErgonomics: { score: 6.9, badges: { en: ['Thick Sport Seatbacks', 'Snug Rear Knee Room'], de: ['Dicke Sportsitzlehnen', 'Knapperer Fondraum'], ru: ['Толстые спинки ковшей', 'Теснее сзади'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['384–1,247 L Boot', 'High Bumper Lip'], de: ['384–1.247 L Kofferraum', 'Hohe Ladekante'], ru: ['Багажник 384–1 247 л', 'Высокий порог'] } },
          payloadTowing: { score: 7.9, badges: { en: ['510 kg Payload', '1,650 kg Braked'], de: ['510 kg Zuladung', '1.650 kg Zuglast'], ru: ['Нагрузка 510 кг', 'Прицеп 1 650 кг'] } },
          accelerationOvertaking: { score: 8.3, badges: { en: ['7.1 s 0–100 km/h', '230 km/h Top Speed'], de: ['7,1 s 0–100 km/h', '230 km/h Spitze'], ru: ['7,1 с 0–100 км/ч', '230 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.9, badges: { en: ['280 Nm @ 2,400', 'Rapid Downshift Surge'], de: ['280 Nm @ 2.400', 'Schneller Kickdown'], ru: ['280 Н·м @ 2 400', 'Быстрый кикдаун'] } },
          handlingAgility: { score: 8.7, badges: { en: ['4Control Rear Steering', 'Razor-Sharp Turn-In'], de: ['4Control-Allradlenkung', 'Extrem agiles Einlenken'], ru: ['Подруливание 4Control', 'Острейший вход в поворот'] } },
          brakingPerformance: { score: 8.6, badges: { en: ['~34.6 m 100–0', '320mm Front Discs'], de: ['~34,6 m 100–0', '320-mm-Scheiben vorn'], ru: ['~34,6 м 100–0', 'Диски 320 мм спереди'] } },
          efficiencyFuel: { score: 5.9, badges: { en: ['7.2–8.2 L/100km', '50 L (~650 km)'], de: ['7,2–8,2 L/100km', '50 L (~650 km)'], ru: ['7,2–8,2 л/100 км', 'Бак 50 л (~650 км)'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 6b · 205 HP', 'Higher GT Insurance'], de: ['Euro 6b · 205 PS', 'Höhere GT-Einstufung'], ru: ['Euro 6b · 205 л.с.', 'Выше налог и страховка'] } },
          maintenanceRepairCosts: {
            score: 7.0,
            badges: { en: ['18" Tyres & 320mm Pads', '7-EDC & 4Control Upkeep'], de: ['18"-Reifen & 320er-Bremse', '7-EDC & 4Control Pflege'], ru: ['Шины 18" и тормоза 320мм', 'Уход за 7-EDC и 4Control'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 60,000 km', de: 'Alle 60.000 km', ru: 'Каждые 60 000 км' }, action: { en: '7DCT300 wet dual-clutch fluid service & iridium spark plugs', de: '7DCT300-Getriebeölservice & Iridium-Zündkerzen', ru: 'Замена масла 7DCT300 и иридиевых свечей' }, cost: '€340–€490' },
                { when: { en: 'Every 10,000 km / 1 yr', de: 'Alle 10.000 km / 1 J.', ru: 'Каждые 10 тыс. км / 1 год' }, action: { en: 'Full-synthetic RN0710 oil change & boost pipe clamp inspection', de: 'Vollsynthetik-Ölwechsel & Ladedruckschlauch-Check', ru: 'Синтетика RN0710 и проверка патрубков наддува' }, cost: '€190–€270' }
              ],
              critical: [
                { when: { en: '90,000–145,000 km', de: '90.000–145.000 km', ru: '90–145 тыс. км' }, action: { en: '4Control rear steering tie-rods / actuator alignment check', de: '4Control-Hinterachsspurstangen & Aktuator prüfen', ru: 'Тяги и калибровка задней оси 4Control' }, cost: '€480–€1,150', risk: { en: 'Rear axle knock, uneven tyre wear, or 4Control fault', de: 'Poltern hinten, Reifenverschleiß oder 4Control-Fehler', ru: 'Стук сзади, износ шин или ошибка 4Control' }, damage: '€1,600–€2,600' },
                { when: { en: '110,000–170,000 km', de: '110.000–170.000 km', ru: '110–170 тыс. км' }, action: { en: 'Early 7-EDC clutch pack / software calibration update', de: 'Frühes 7-EDC-Kupplungspaket / Software-Update', ru: 'Обновление ПО или замена сцеплений 7-EDC' }, cost: '€1,200–€2,100', risk: { en: 'Clutch-pack whine, slip, or limp mode', de: 'Kupplungspfeifen, Rutschen oder Getriebenotlauf', ru: 'Свист сцеплений, пробуксовка или авар. режим' }, damage: '€2,400–€3,500' }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: { en: ['Sought-After 4Control GT', 'Strong Future-Classic Hold'], de: ['Sehr gesuchter GT', 'Starker Werterhalt'], ru: ['Редкий драйв-хэтч GT', 'Отлично держит цену'] } }
        }
      },
      {
        id: '1.6-etech-phev-160',
        defaultGearboxId: 'etech-multimode',
        gearboxes: [{ id: 'etech-multimode', isDefault: true }],
        buyerFitGroup: 'phev',
        dossierGroup: 'bfb-chassis',
        isDefault: false,
        fuelType: 'hybrid',
        hp: 160,
        drivetrain: 'FWD',
        fullName: '2021 Renault Mégane IV 1.6 E-Tech PHEV 160',
        engineBadge: '1.6L E-Tech PHEV • 160 HP',
        engineSubLabel: {
          en: '1.6L Hybrid + 9.8 kWh Plug-In (06/2020–08/2024) • E-Tech • 250 Nm',
          de: '1.6L Vollhybrid + 9,8 kWh Plug-in (06/2020–08/2024) • E-Tech • 250 Nm',
          ru: '1.6L Гибрид + 9,8 кВт·ч PHEV (06/2020–08/2024) • E-Tech • 250 Н·м'
        },
        rarityLabel: { en: 'EV-FIRST PLUG-IN', de: 'PLUG-IN-HYBRID', ru: 'ПЛАГИН-ГИБРИД' },
        originalMsrp: { en: '€35,990 New', de: '35.990 € Neu', ru: '€35 990 новый' },
        estUsedPrice: '€16,800',
        perkLabel: { en: '45–50 km EV Commutes • Clutchless Dog-Box • 261 L Reduced Boot', de: '45–50 km E-Reichweite • Ohne Kupplung • 261 L kleiner Kofferraum', ru: '45–50 км на токе • КПП без сцепления • Багажник 261 л' },
        remarkablePositives: {
          en: [
            'Silent 45–50 km EV commutes when charged daily',
            'Simple port-injected 1.6L NA petrol without turbo',
            '2020+ facelift cabin with Easy Link & dials',
            'Smooth regen braking saves pads past 100k km',
            'Very low CO2 tax and clean Euro 6d status'
          ],
          de: [
            'Flüsterleise 45–50 km E-Pendeln bei täglichem Laden',
            'Simpler 1.6L Saugmotor ohne Turbo und ohne ZMS',
            'Modernes 2020+ Easy-Link-Cockpit mit Drehreglern',
            'Rekuperation schont vordere Bremsbeläge sehr lange',
            'Minimale Steuer dank niedrigem CO2 & Euro 6d'
          ],
          ru: [
            'Тихие поездки до 45–50 км чисто на электротяге',
            'Простой атмосферный 1.6L без турбины и ДММ',
            'Современный салон 2020+ с Easy Link и крутилками',
            'Рекуперация продлевает ресурс тормозных колодок',
            'Минимальный налог и чистый класс Euro 6d'
          ]
        },
        notableNegatives: {
          en: [
            'HV battery cuts boot sharply from 384 L to 261 L',
            'Braked towing drops steeply from 1,700 kg to 750 kg',
            'Early 2020–21 E-Tech shaft seal & software quirks',
            'Extra ~230 kg weight slows motorway passes (183 km/h)',
            'Rear brake discs rust from light regen use'
          ],
          de: [
            'Hochvoltakku reduziert Kofferraum stark auf 261 Liter',
            'Gebremste Anhängelast sinkt deutlich auf nur 750 kg',
            'Frühe 2020–21er E-Tech teils mit Dichtring-/Software-Tücken',
            '~230 kg Mehrgewicht bremst ab 130 km/h (183 km/h Spitze)',
            'Hintere Bremsscheiben rosten durch sanfte Rekuperation'
          ],
          ru: [
            'Тяговая батарея урезала багажник с 384 до 261 л',
            'Масса буксируемого прицепа урезана до 750 кг',
            'Ранние E-Tech 2020–21 склонны к сбоям ПО и сальникам',
            'Лишние ~230 кг ограничивают динамику на трассе (183 км/ч)',
            'Задние тормозные диски ржавеют из-за рекуперации'
          ]
        },
        pillarScores: {
          performanceDynamics: 6.9,
          reliabilityQuality: 7.4,
          runningCostsTco: 8.0,
          comfortCabin: 7.9,
          spacePracticality: 6.0
        },
        specOverrides: {
          engineName: { en: '1.6L I4 + Dual E-Motor PHEV', de: '1.6L Saugmotor + Dual-E-Motor PHEV', ru: '1.6L + 2 электромотора PHEV' },
          forcedInduction: '@hybridEMotor',
          injection: '@port',
          gearbox: { en: 'Clutchless Multimode Hybrid (Auto)', de: 'Kupplungsloses Multimode-Getriebe (Auto)', ru: 'Бессцепная гибридная КПП E-Tech' },
          clutchDmf: '@noClutch',
          bootVolume: '261 L / 1,124 L',
          payloadRoof: '450 kg · 80 kg Roof',
          towingBraked: '750 kg',
          braking1000: '~35.8 m',
          brakeSetup: '@discsRegen',
          sprint0100: '9.4 s',
          topSpeed: '183 km/h',
          peakTorque: '250 Nm Combined',
          passingPunch: { en: 'Instant EV Launch · Fades >130', de: 'Direkter E-Antritt · Oben zäher', ru: 'Мгновенный электростарт' },
          realWorldFuel: '2.4–4.6 L/100km (Chg)',
          tankRange: '39 L + 9.8 kWh (~45–50 km EV)',
          euroNorm: 'Euro 6d (PHEV)',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@chain',
          serviceWear: '@tierMod',
          valueRetention: '@retMod',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 7.5,
            badges: { en: ['Simple H4M + E-Tech Motors', 'Check Shaft Seal & Firmware'], de: ['Solider 1.6L + E-Motoren', 'Wellendichtring & Updates prüfen'], ru: ['Простой 1.6 + электромоторы', 'Проверить сальники и ПО'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L H4M + 49 kW & 25 kW E-Motors (9.8 kWh)', de: '1.6L H4M + 49 kW & 25 kW E-Motoren (9,8 kWh)', ru: '1.6L H4M + электромоторы 49 и 25 кВт (9,8 кВт·ч)' } },
                  { k: 'engineCode', v: 'H4M (632) + DB35 E-Tech' },
                  { k: 'displacement', v: '1,598 cc · I4 NA + Plug-In Hybrid' },
                  { k: 'output', v: { en: '116 kW (158–160 HP Combined)', de: '116 kW (158–160 PS System)', ru: '116 кВт (158–160 л.с. суммарно)' } },
                  { k: 'hybridBattery', v: { en: '9.8 kWh Li-Ion (~45–50 km WLTP EV)', de: '9,8 kWh Lithium-Ionen (~45–50 km WLTP)', ru: '9,8 кВт·ч литий-ион (~45–50 км EV)' } }
                ],
                note: {
                  en: 'Combines the proven port-injected 1.6 NA petrol with two electric motors and a clutchless dog-box; watch early 2020–21 O-ring oil leaks and HV battery cooling.',
                  de: 'Kombiniert den robusten 1.6L-Saugmotor mit zwei E-Motoren ohne Kupplung; frühe 2020–21er auf Getriebedichtring und Software-Stand prüfen.',
                  ru: 'Сочетает простой атмосферный 1.6 с двумя электромоторами без сцепления; ранние машины 2020–21 гг. проверяйте на сальник вала и ПО.'
                }
              },
              forcedInduction: '@hybridEMotor',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Smart Plug-In E-Tech — Low-Stress 1.6 Petrol, Verify Dog-Box Seal & HV Health',
                strengths: [
                  'Combustion half uses the rock-solid port-injected 1.6L chain engine without turbo, DPF, or direct-injection carbon.',
                  'Zero friction clutch, starter motor, or serpentine belt — HSG electric motor handles all starts seamlessly.'
                ],
                watchouts: [
                  'Early 2020–2021 dog-box O-ring seals can leak oil into the electric drive unit, triggering costly hybrid warnings.',
                  'Once the 9.8 kWh battery depletes on long trips, highway fuel use climbs to ~6.2–7.0 L/100km and noise rises.'
                ],
                beforeYouBuy: [
                  'Request Renault dealer records confirming E-Tech gearbox software updates and input-shaft O-ring seal inspection.',
                  'Check full Type-2 AC charging operation and read dashboard pure-EV predicted range at 100% charge.',
                  'Drive past 90 km/h with depleted battery to confirm smooth, glitch-free petrol-electric transitions.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km • 1–3 yrs', action: 'Annual oil service (even on mostly EV miles) & software check', cost: '€180–€260', ifIgnored: 'Moisture condensation in under-used engine oil', damageCost: '€1,300+' },
                  { tier: 'yellow', km: '45,000–90,000 km • 3–6 yrs', action: 'Iridium spark plugs, brake fluid & HV coolant level check', cost: '€260–€420', ifIgnored: 'Engine misfires or HV inverter heat warning', damageCost: '€1,400–€2,600' },
                  { tier: 'orange', km: '90,000–135,000 km • 6–9 yrs', action: 'Dog-box actuator oil, shaft seal check & rear brake disc clean', cost: '€380–€690', ifIgnored: 'Oil ingress into EV motor or corroded rear discs', damageCost: '€2,400–€4,200' },
                  { tier: 'orange', km: '135,000–180,000 km • 9–12 yrs', action: 'HV battery cooling pump / valve & rear suspension bushes', cost: '€650–€1,250', ifIgnored: 'HV isolation fault disabling EV driving', damageCost: '€2,200–€3,600' },
                  { tier: 'red', km: '180,000–220,000 km • 12–14 yrs', action: 'Onboard AC charger & HV battery capacity health test', cost: '€850–€1,900', ifIgnored: 'No AC charging or short EV-only range', damageCost: '€3,000–€5,500' },
                  { tier: 'orange', km: '220,000–250,000+ km • 14–16+ yrs', action: '1.6 ICE valve-clearance check & engine mounts', cost: '€540–€920', ifIgnored: 'Rough petrol engagement vibration', damageCost: '€1,500–€2,400' }
                ]
              },
              de: {
                headline: 'Cleverer E-Tech Plug-in — Simpler 1.6-Benziner, Getriebedichtring & Akku prüfen',
                strengths: [
                  'Verbrennerseite nutzt den bewährten 1.6L Ketten-Saugmotor komplett ohne Turbo und Direkteinspritzung.',
                  'Ohne Reibungskupplung, Anlasser oder Keilriemen arbeitet der Stadtbetrieb nahezu verschleißfrei.'
                ],
                watchouts: [
                  'Frühe 2020–2021er Modelle hatten teils Undichtigkeiten am Getriebewellendichtring zum E-Motor.',
                  'Mit leerem 9,8-kWh-Akku steigt der Autobahnverbrauch auf ca. 6,2–7,0 L/100km bei höheren Motordrehzahlen.'
                ],
                beforeYouBuy: [
                  'Renault-Werkstatthistorie auf Software-Updates und geprüften Getriebe-Wellendichtring kontrollieren.',
                  'Ladeanschluss per Typ-2-Kabel testen und E-Restreichweite bei voller Batterie ablesen.',
                  'Auch mit entladenem Akku über 90 km/h fahren, um ruckfreie Übergänge des Klauengetriebes zu prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km • 1–3 J.', action: 'Jährlicher Ölwechsel (auch bei viel E-Anteil) & Updates', cost: '180–260 €', ifIgnored: 'Kondenswasser im selten warmen Motoröl', damageCost: '1.300 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km • 3–6 J.', action: 'Iridium-Zündkerzen, Bremsflüssigkeit & HV-Kühlmittel', cost: '260–420 €', ifIgnored: 'Zündaussetzer oder HV-Temperaturfehler', damageCost: '1.400–2.600 €' },
                  { tier: 'orange', km: '90.000–135.000 km • 6–9 J.', action: 'Hybridgetriebeöl, Wellendichtring & hintere Bremsen', cost: '380–690 €', ifIgnored: 'Öleintritt in E-Motor oder verrostete Scheiben', damageCost: '2.400–4.200 €' },
                  { tier: 'orange', km: '135.000–180.000 km • 9–12 J.', action: 'HV-Kühlpumpe / -Ventil & Hinterachs-Buchsen', cost: '650–1.250 €', ifIgnored: 'HV-Isolationsfehler blockiert E-Fahrt', damageCost: '2.200–3.600 €' },
                  { tier: 'red', km: '180.000–220.000 km • 12–14 J.', action: 'Onboard-Ladegerät & HV-Batteriezustand prüfen', cost: '850–1.900 €', ifIgnored: 'Ladeabbruch oder stark gesunkene E-Reichweite', damageCost: '3.000–5.500 €' },
                  { tier: 'orange', km: '220.000–250.000+ km • 14–16+ J.', action: 'Ventilspiel-Check am 1.6L & Motorlager', cost: '540–920 €', ifIgnored: 'Ruppiges Zuschalten des Benziners', damageCost: '1.500–2.400 €' }
                ]
              },
              ru: {
                headline: 'Сложный E-Tech Plug-In — надёжный ДВС 1.6, но проверьте сальник КПП и батарею',
                strengths: [
                  'Бензиновая часть — проверенный атмосферник 1.6 без турбины, DPF и прямого впрыска.',
                  'Нет сцепления, стартера и приводных ремней — городские старты полностью бесшумны.'
                ],
                watchouts: [
                  'На ранних авто 2020–2021 гг. встречалась течь сальника КПП в полость электромотора.',
                  'С разряженной батареей 9,8 кВт·ч на трассе расход вырастает до 6,2–7,0 л/100 км и слышен мотор.'
                ],
                beforeYouBuy: [
                  'Запросите историю дилерских обновлений ПО и проверки герметичности сальников гибридной КПП.',
                  'Проверьте зарядку от кабеля Type-2 и посмотрите прогноз запаса хода на полном заряде.',
                  'Проедьте быстрее 90 км/ч с пустой батареей, оценивая плавность подключений ДВС.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км • 1–3 г.', action: 'Ежегодная смена масла ДВС и обновление прошивок', cost: '€180–€260', ifIgnored: 'Конденсат в редко прогреваемом масле', damageCost: '€1 300+' },
                  { tier: 'yellow', km: '45–90 тыс. км • 3–6 лет', action: 'Иридиевые свечи, тормозуха и уровень ОЖ контура HV', cost: '€260–€420', ifIgnored: 'Пропуски ДВС или перегрев инвертора', damageCost: '€1 400–€2 600' },
                  { tier: 'orange', km: '90–135 тыс. км • 6–9 лет', action: 'Масло гибридной КПП, проверка сальника и задних тормозов', cost: '€380–€690', ifIgnored: 'Масло в электромоторе или ржавые диски', damageCost: '€2 400–€4 200' },
                  { tier: 'orange', km: '135–180 тыс. км • 9–12 лет', action: 'Клапан/насос охлаждения HV и задние сайлентблоки', cost: '€650–€1 250', ifIgnored: 'Ошибка изоляции блокирует электротягу', damageCost: '€2 200–€3 600' },
                  { tier: 'red', km: '180–220 тыс. км • 12–14 лет', action: 'Проверка бортового ЗУ и остатка ёмкости батареи HV', cost: '€850–€1 900', ifIgnored: 'Отказ зарядки от сети или малый запас EV', damageCost: '€3 000–€5 500' },
                  { tier: 'orange', km: '220–250+ тыс. км • 14–16+ лет', action: 'Зазоры клапанов ДВС 1.6 и опоры силового агрегата', cost: '€540–€920', ifIgnored: 'Грубое включение бензинового двигателя', damageCost: '€1 500–€2 400' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.1, badges: { en: ['Clutchless E-Tech Dog-Box', 'Check Firmware & Seals'], de: ['Kupplungsloses E-Tech', 'Software & Dichtring prüfen'], ru: ['Бессцепная КПП E-Tech', 'Проверить ПО и сальник'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['2020+ Facelift Build', 'Check Front Drop Links'], de: ['Facelift-Baujahr 2020+', 'Koppelstangen prüfen'], ru: ['Сборка 2020+ гг.', 'Смотреть стойки стаба'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['HV Modules + Easy Link', 'Check Onboard Charger'], de: ['HV-Technik + Easy Link', 'Onboard-Lader prüfen'], ru: ['Модули HV + Easy Link', 'Проверить зарядник'] } },
          rideNoiseComfort: { score: 8.3, badges: { en: ['Silent EV City Cruising', 'Heavier Rear Torsion Ride'], de: ['Flüsterleise im E-Betrieb', 'Schwereres Heck spürbar'], ru: ['Бесшумный режим EV', 'Чуть тяжелее сзади'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['2020+ Easy Link & Dials', 'EV Cluster Gauges'], de: ['Easy Link & Drehregler', 'Spezielle E-Tacho-Anzeige'], ru: ['Easy Link и крутилки', 'Гибридная приборка'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.2 m Turn Circle', 'Standard Rear Camera Opt.'], de: ['11,2 m Wendekreis', 'Kamera sehr hilfreich'], ru: ['Разворот 11,2 м', 'Желательна камера'] } },
          safetyProtection: { score: 8.3, badges: { en: ['5★ Euro NCAP', '2020+ Motorway Assist'], de: ['5★ Euro NCAP', 'Ab 2020 Stauassistent'], ru: ['5★ Euro NCAP', 'С 2020 автопилот 2 ур.'] } },
          passengerSpaceErgonomics: { score: 6.9, badges: { en: ['2,669 mm Wheelbase', 'Cozy Rear Knee Room'], de: ['2.669 mm Radstand', 'Knapperer Fondraum'], ru: ['База 2 669 мм', 'Умеренно сзади'] } },
          interiorBootSpace: { score: 5.3, badges: { en: ['261–1,124 L Reduced Boot', 'Battery Under Floor'], de: ['261–1.124 L Kofferraum', 'Akku unterm Ladeboden'], ru: ['Багажник 261–1 124 л', 'Батарея под полом'] } },
          payloadTowing: { score: 5.5, badges: { en: ['450 kg Payload', '750 kg Braked Cap'], de: ['450 kg Zuladung', '750 kg Anhängelast'], ru: ['Нагрузка 450 кг', 'Прицеп до 750 кг'] } },
          accelerationOvertaking: { score: 6.3, badges: { en: ['9.4 s 0–100 km/h', '183 km/h Top Speed'], de: ['9,4 s 0–100 km/h', '183 km/h Spitze'], ru: ['9,4 с 0–100 км/ч', '183 км/ч макс.'] } },
          midRangeTorquePassing: { score: 7.0, badges: { en: ['250 Nm Combined', 'Instant Electric Assist'], de: ['250 Nm Systemschub', 'Sofortiger E-Boost'], ru: ['250 Н·м суммарно', 'Мгновенный электроподхват'] } },
          handlingAgility: { score: 6.9, badges: { en: ['+230 kg Battery Mass', 'Safe Everyday Balance'], de: ['+230 kg Akku-Gewicht', 'Gutmütiges Fahrverhalten'], ru: ['+230 кг массы батареи', 'Спокойное шасси'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['Regen + 4× Discs (~35.8 m)', 'Check Rear Rust Rings'], de: ['Rekup. + 4× Scheiben', 'Rost hinten prüfen'], ru: ['Рекуп. + 4× диски', 'Следить за ржавчиной'] } },
          efficiencyFuel: { score: 9.6, badges: { en: ['2.4–4.6 L/100km (Chg)', '45–50 km EV Range'], de: ['2,4–4,6 L/100km (gel.)', '45–50 km E-Reichweite'], ru: ['2,4–4,6 л/100 км (зар.)', '45–50 км на токе'] } },
          taxInsuranceNorm: { score: 9.0, badges: { en: ['PHEV Tax Breaks', 'Euro 6d Zero-Zone Safe'], de: ['PHEV-Steuervorteil', 'Euro 6d Umweltzonen-frei'], ru: ['Льготы PHEV', 'Чистый Euro 6d'] } },
          maintenanceRepairCosts: {
            score: 7.1,
            badges: { en: ['Zero Clutch or Turbo', 'Complex HV & Dog-Box'], de: ['Ohne Kupplung & Turbo', 'Komplexe HV-Technik'], ru: ['Без сцепления и турбины', 'Сложная HV-часть'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 15,000 km / 1 yr', de: 'Alle 15.000 km / 1 J.', ru: 'Каждые 15 тыс. км / 1 год' }, action: { en: 'Annual engine oil change & HV cooling circuit check', de: 'Jährlicher Motorölwechsel & HV-Kühlmittelprüfung', ru: 'Ежегодная замена масла ДВС и проверка охлаждения HV' }, cost: '€180–€260' },
                { when: { en: 'Every 60,000–80,000 km', de: 'Alle 60.000–80.000 km', ru: 'Каждые 60–80 тыс. км' }, action: { en: 'Iridium spark plugs & dog-box hybrid oil inspection', de: 'Iridium-Zündkerzen & Hybridgetriebeöl-Prüfung', ru: 'Иридиевые свечи и контроль масла КПП E-Tech' }, cost: '€240–€370' }
              ],
              critical: [
                { when: { en: '80,000–150,000 km', de: '80.000–150.000 km', ru: '80–150 тыс. км' }, action: { en: 'E-Tech gearbox input-shaft O-ring seal / actuator check', de: 'E-Tech-Getriebewellendichtring & Aktuator prüfen', ru: 'Замена сальника входного вала КПП E-Tech / актуатора' }, cost: '€750–€1,650', risk: { en: 'Gear oil leaking into HV electric drive motor', de: 'Getriebeöl dringt in den elektrischen Antriebsmotor ein', ru: 'Утечка масла в тяговый электромотор' }, damage: '€2,800–€4,500' },
                { when: { en: '120,000–190,000 km', de: '120.000–190.000 km', ru: '120–190 тыс. км' }, action: { en: 'HV battery cooling valve / onboard AC charger module', de: 'HV-Kühlventil / Onboard-Ladegerät erneuern', ru: 'Клапан охлаждения HV или бортовое ЗУ' }, cost: '€750–€1,750', risk: { en: 'Charging lockout or hybrid drive fault', de: 'Ladeausfall oder Störung des Hybridantriebs', ru: 'Отказ зарядки от розетки или ошибка гибрида' }, damage: '€2,400–€3,900' }
              ]
            }
          },
          depreciationResale: { score: 7.2, badges: { en: ['Niche Urban PHEV Appeal', 'Boot Size Limits Families'], de: ['Für Wallbox-Pendler stark', 'Kleiner Kofferraum bremst'], ru: ['Спрос у жителей с розеткой', 'Багажник сдерживает спрос'] } }
        }
      },
      {
        id: '1.5-dci-110',
        defaultGearboxId: '6-mt-dmf',
        gearboxes: [
          { id: '6-mt-dmf', isDefault: true },
          {
            id: '6-edc-dry',
            estUsedPrice: '€10,300',
            specOverrides: {
              sprint0100: '11.2 s',
              topSpeed: '188 km/h',
              peakTorque: '250 Nm @ 1,750 rpm',
              realWorldFuel: '4.7–5.5 L/100km',
              tankRange: '47 L (~920 km)'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.2, badges: { en: ['11.2 s 0–100 km/h', '188 km/h Top'], de: ['11,2 s 0–100 km/h', '188 km/h Spitze'], ru: ['11,2 с 0–100 км/ч', '188 км/ч макс.'] } },
              midRangeTorquePassing: { score: 6.7, badges: { en: ['250 Nm @ 1,750 (EDC)', 'Steady Town Torque'], de: ['250 Nm @ 1.750 (EDC)', 'Ruhiger Durchzug'], ru: ['250 Н·м @ 1 750 (EDC)', 'Ровная тяга'] } },
              efficiencyFuel: { score: 8.5, badges: { en: ['4.7–5.5 L/100km', '47 L (~920 km)'], de: ['4,7–5,5 L/100km', '47 L (~920 km)'], ru: ['4,7–5,5 л/100 км', 'Бак 47 л (~920 км)'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel',
        dossierGroup: 'bfb-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 110,
        drivetrain: 'FWD',
        fullName: '2017 Renault Mégane IV 1.5 dCi 110',
        engineBadge: '1.5L dCi • 110 HP',
        engineSubLabel: {
          en: '1.5L Belt Diesel Euro 6 No AdBlue (01/2016–08/2018) • 6-MT • 260 Nm',
          de: '1.5L Zahnriemen-Diesel ohne AdBlue (01/2016–08/2018) • 6-Gang • 260 Nm',
          ru: '1.5L ременной дизель без AdBlue (01/2016–08/2018) • 6-МКПП • 260 Н·м'
        },
        rarityLabel: { en: 'NO-ADBLUE FRUGAL', de: 'SPAR-DIESEL OHNE ADBLUE', ru: 'ЭКОНОМ БЕЗ ADBLUE' },
        originalMsrp: { en: '€22,490 New', de: '22.490 € Neu', ru: '€22 490 новый' },
        estUsedPrice: '€9,600',
        perkLabel: { en: '4.4–5.2 L/100km • Euro 6 Without AdBlue • Legendary K9K Longevity', de: '4,4–5,2 L/100km • Euro 6 ohne AdBlue • Bewährter K9K-Dauerläufer', ru: '4,4–5,2 л/100 км • Euro 6 без AdBlue • Легендарный K9K' },
        remarkablePositives: {
          en: [
            'Mature late-gen K9K diesel — Euro 6 with zero AdBlue',
            'Ultra-frugal 4.4–5.2 L/100km (~980 km real range)',
            '260 Nm torque & relaxed 6-MT highway cruising',
            '384 L boot and plush French motorway suspension',
            'Wide, inexpensive European parts availability'
          ],
          de: [
            'Ausgereifter K9K-Diesel — Euro 6 komplett ohne AdBlue',
            'Extrem sparsame 4,4–5,2 L/100km (~980 km Reichweite)',
            '260 Nm Durchzug & ruhiges 6-Gang-Autobahntempo',
            '384-L-Kofferraum und sehr komfortables Fahrwerk',
            'Günstige, überall verfügbare K9K-Ersatzteile'
          ],
          ru: [
            'Доведённый до идеала дизель K9K — Euro 6 без AdBlue',
            'Минимальный расход 4,4–5,2 л/100 км (~980 км запас)',
            'Уверенные 260 Н·м и спокойная 6-я передача на трассе',
            'Багажник 384 л и мягкая подвеска для дальних поездок',
            'Огромный выбор недорогих запчастей по всей Европе'
          ]
        },
        notableNegatives: {
          en: [
            'Scheduled timing belt kit due every 6 yrs / 150k km',
            'Optional 6-speed dry EDC wears clutches in city traffic',
            '11.3 s 0–100 feels leisurely past 130 km/h',
            'Short city commutes clog DPF and EGR valve',
            'Euro 6b sticker faces bans in strictest diesel cities'
          ],
          de: [
            'Zahnriemenwechsel alle 6 Jahre / 150.000 km fällig',
            'Optionales 6-Gang Trocken-EDC nicht für Dauerstau',
            '11,3 s Sprint wirken über 130 km/h recht gemütlich',
            'Kurzstrecken belasten Partikelfilter und AGR-Ventil',
            'Euro 6b in strengsten Innenstädten teils eingeschränkt'
          ],
          ru: [
            'Плановая замена ремня ГРМ раз в 6 лет или 150 т. км',
            'Опциональный сухой робот 6-EDC уязвим в пробках',
            'Разгон 11,3 с скромен на обгонах за 130 км/ч',
            'Короткие поездки вредят сажевому фильтру и EGR',
            'Стандарт Euro 6b имеет ограничения в строгих экозонах'
          ]
        },
        pillarScores: {
          performanceDynamics: 6.6,
          reliabilityQuality: 8.1,
          runningCostsTco: 7.9,
          comfortCabin: 7.6,
          spacePracticality: 6.9
        },
        specOverrides: {
          engineName: { en: '1.5L I4 dCi 110 Diesel (Belt)', de: '1.5L Reihenvierzylinder dCi 110 (Zahnriemen)', ru: '1.5L R4 dCi 110 Дизель (Ремень)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,350 kg',
          sprint0100: '11.3 s',
          topSpeed: '188 km/h',
          peakTorque: '260 Nm @ 1,750 rpm',
          passingPunch: { en: 'Frugal 260 Nm · Steady Pull', de: 'Sparsame 260 Nm · Gleichmäßig', ru: 'Экономная тяга 260 Н·м' },
          realWorldFuel: '4.4–5.2 L/100km',
          tankRange: '47 L (~980 km)',
          euroNorm: 'Euro 6b (No AdBlue)',
          taxInsurance: '@tierLowMod',
          timingDrive: '@belt',
          serviceWear: '@tierLowMod',
          valueRetention: '@retMod',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 8.4,
            badges: { en: ['Mature K9K (No AdBlue)', '6-Yr Timing Belt Interval'], de: ['Ausgereifter K9K ohne AdBlue', 'Zahnriemen alle 6 J. / 150 Tkm'], ru: ['Надёжный K9K без AdBlue', 'Ремень раз в 6 лет / 150 т. км'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.5L K9K dCi 110 I4 Diesel', de: '1.5L K9K dCi 110 Reihenvierzylinder Diesel', ru: '1.5L K9K dCi 110 R4 Дизель' } },
                  { k: 'engineCode', v: 'K9K (Gen 6) · 1,461 cc' },
                  { k: 'displacement', v: '1,461 cc · I4 Common-Rail (Belt)' },
                  { k: 'output', v: { en: '81 kW (110 HP)', de: '81 kW (110 PS)', ru: '81 кВт (110 л.с.)' } }
                ],
                note: {
                  en: 'Final non-AdBlue generation of Renault’s famous K9K diesel (Continental/Siemens injectors cured earlier 2000s pump issues); hugely durable past 300,000 km when timing belt and oil stay fresh.',
                  de: 'Ausgereifte späte K9K-Generation noch komplett ohne AdBlue-System — schafft mit pünktlichem Zahnriemen- und Ölservice leicht über 300.000 km.',
                  ru: 'Отточенная версия знаменитого дизеля K9K ещё без капризной системы AdBlue — при вовремя заменённом ремне и масле ходит свыше 300 тыс. км.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Legendary K9K 1.5 dCi Without AdBlue — Cheap To Run & Proven Beyond 300k km',
                strengths: [
                  'Reputation-rebuilt late K9K avoids early-2000s Delphi pump wear and runs Euro 6 without AdBlue SCR pumps.',
                  'Single-cam 8-valve simplicity and modest 110 HP output return real-world 4.4–5.2 L/100km for years.'
                ],
                watchouts: [
                  'Rubber timing belt + water pump must be replaced strictly on time (6 years or 150,000 km).',
                  'Split plastic turbo boost hose clips and EGR soot buildup crop up on aging fleet cars.'
                ],
                beforeYouBuy: [
                  'Verify documented timing belt & water-pump replacement if the car is 6+ years old or nearing 150,000 km.',
                  'Check turbo intercooler rubber pipes for greasy oil splits and confirm smooth cold start without excessive smoke.',
                  'Prefer the 6-speed manual over the dry 6-EDC automatic if you commute in heavy city stop-and-go.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km • 1–3 yrs', action: '15,000 km ACEA C4 oil & fuel-filter water drain', cost: '€170–€250', ifIgnored: 'Moisture damages injectors and HPFP', damageCost: '€1,600+' },
                  { tier: 'yellow', km: '50,000–100,000 km • 4–6 yrs', action: 'Diesel fuel filter, glow plugs & boost hose inspection', cost: '€230–€370', ifIgnored: 'Failed glow plugs stall DPF burn-off', damageCost: '€950–€1,650' },
                  { tier: 'red', km: '100,000–150,000 km • 6–8 yrs', action: 'Timing belt kit + water pump + tensioner & coolant flush', cost: '€550–€880', ifIgnored: 'Timing belt snap destroys cylinder head', damageCost: '€2,600–€4,200' },
                  { tier: 'orange', km: '150,000–195,000 km • 9–12 yrs', action: 'Clutch + DMF (or dry 6-EDC pack) & EGR / DPF clean', cost: '€900–€1,850', ifIgnored: 'Concentric slave leak or blocked DPF', damageCost: '€1,900–€3,000' },
                  { tier: 'orange', km: '195,000–230,000 km • 12–14 yrs', action: 'Injector seals, boost pressure sensor & front drop links', cost: '€480–€820', ifIgnored: 'Black-death injector soot or boost fault', damageCost: '€1,400–€2,200' },
                  { tier: 'orange', km: '230,000–250,000+ km • 14–16+ yrs', action: '2nd timing belt cycle check, turbo core & engine mounts', cost: '€750–€1,350', ifIgnored: 'Belt aging failure or worn turbo oil seals', damageCost: '€2,600–€4,000' }
                ]
              },
              de: {
                headline: 'Bewährter 1.5 dCi (K9K) ohne AdBlue — Sparsam & extrem langlebig',
                strengths: [
                  'Späte K9K-Ausbaustufe ohne frühere Pumpen-Schwächen und komplett ohne anfällige AdBlue-Technik.',
                  'Schlichte 8-Ventil-Technik liefert jahrelang verlässliche 4,4–5,2 L/100km.'
                ],
                watchouts: [
                  'Zahnriemen inklusive Wasserpumpe ist strikt alle 6 Jahre bzw. 150.000 km fällig.',
                  'Alternde Ladeluftschläuche und AGR-Verkokung treten bei reinen Kurzstrecken-Flotten auf.'
                ],
                beforeYouBuy: [
                  'Bei Fahrzeugen ab 6 Jahren oder über 130.000 km zwingend Rechnung für Zahnriemen- und Wasserpumpenwechsel verlangen.',
                  'Ladeluftschläuche auf Ölnebel prüfen und Kaltstart ohne Rauchentwicklung abwarten.',
                  'Für Stadtverkehr den robusten 6-Gang-Schalter dem trockenen 6-EDC vorziehen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km • 1–3 J.', action: 'ACEA-C4-Ölwechsel max. 15 Tkm & Dieselfilter entwässern', cost: '170–250 €', ifIgnored: 'Wasser schädigt Injektoren & Pumpe', damageCost: '1.600 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km • 4–6 J.', action: 'Dieselfilter, Glühkerzen & Ladeluftschläuche prüfen', cost: '230–370 €', ifIgnored: 'DPF-Regeneration bricht ab', damageCost: '950–1.650 €' },
                  { tier: 'red', km: '100.000–150.000 km • 6–8 J.', action: 'Zahnriemen-Satz inkl. Wasserpumpe & Kühlmittel', cost: '550–880 €', ifIgnored: 'Zahnriemenriss / kapitaler Motorschaden', damageCost: '2.600–4.200 €' },
                  { tier: 'orange', km: '150.000–195.000 km • 9–12 J.', action: 'Kupplung + ZMS (bzw. 6-EDC) & AGR/DPF reinigen', cost: '900–1.850 €', ifIgnored: 'Ausrücker-Leck oder verstopfter DPF', damageCost: '1.900–3.000 €' },
                  { tier: 'orange', km: '195.000–230.000 km • 12–14 J.', action: 'Injektor-Dichtungen, Drucksensor & Koppelstangen', cost: '480–820 €', ifIgnored: 'Verkokung oder Ladedruck-Notlauf', damageCost: '1.400–2.200 €' },
                  { tier: 'orange', km: '230.000–250.000+ km • 14–16+ J.', action: '2. Zahnriemen-Intervall prüfen & Turbolader-Check', cost: '750–1.350 €', ifIgnored: 'Riemenalterung oder Lader-Ölverlust', damageCost: '2.600–4.000 €' }
                ]
              },
              ru: {
                headline: 'Знаменитый 1.5 dCi (K9K) без AdBlue — экономичный марафонец с ресурсом 300+ тыс. км',
                strengths: [
                  'Позднее поколение K9K избавлено от старых проблем топливной системы и обходится без впрыска AdBlue.',
                  'Простая 8-клапанная конструкция стабильно даёт расход 4,4–5,2 л/100 км годами.'
                ],
                watchouts: [
                  'Ремень ГРМ с помпой требует строгой замены каждые 6 лет или 150 тыс. км.',
                  'На возрастных экземплярах трескаются патрубки наддува и закоксовывается клапан EGR.'
                ],
                beforeYouBuy: [
                  'Если машине более 6 лет или около 130–150 тыс. км, требуйте чеки о недавней замене ремня ГРМ и помпы.',
                  'Осмотрите патрубки интеркулера на следы масла и проверьте уверенный холодный запуск без дыма.',
                  'При частой езде в пробках выбирайте 6-МКПП вместо сухого робота 6-EDC.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км • 1–3 г.', action: 'Масло ACEA C4 каждые 15 тыс. км и слив воды', cost: '€170–€250', ifIgnored: 'Вода губит ТНВД и форсунки', damageCost: '€1 600+' },
                  { tier: 'yellow', km: '50–100 тыс. км • 4–6 лет', action: 'Топливный фильтр, свечи накала и патрубки', cost: '€230–€370', ifIgnored: 'Срыв прожига сажевого фильтра', damageCost: '€950–€1 650' },
                  { tier: 'red', km: '100–150 тыс. км • 6–8 лет', action: 'Комплект ремня ГРМ с помпой и замена антифриза', cost: '€550–€880', ifIgnored: 'Обрыв ремня и встреча клапанов', damageCost: '€2 600–€4 200' },
                  { tier: 'orange', km: '150–195 тыс. км • 9–12 лет', action: 'Сцепление + ДММ (или блок 6-EDC) и чистка EGR/DPF', cost: '€900–€1 850', ifIgnored: 'Течь выжимного или забитый DPF', damageCost: '€1 900–€3 000' },
                  { tier: 'orange', km: '195–230 тыс. км • 12–14 лет', action: 'Шайбы форсунок, датчик наддува и стойки стаба', cost: '€480–€820', ifIgnored: 'Прогар шайб или ошибка наддува', damageCost: '€1 400–€2 200' },
                  { tier: 'orange', km: '230–250+ тыс. км • 14–16+ лет', action: 'Повторная замена ГРМ, ревизия турбины и опор', cost: '€750–€1 350', ifIgnored: 'Старение ремня или износ турбины', damageCost: '€2 600–€4 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['6-MT + DMF Standard', 'Avoid Dry 6-EDC In City'], de: ['6-Gang + ZMS Serie', 'Trocken-EDC nur Überland'], ru: ['6-МКПП + ДММ в базе', '6-EDC не для пробок'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Pre-FL 2016–18 Build', 'Watch Front Drop Links'], de: ['Vor-FL 2016–18 Baujahr', 'Koppelstangen prüfen'], ru: ['Сборка 2016–2018 гг.', 'Смотреть стойки стаба'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Pre-2020 R-Link 2 Base', 'Check Keyless Handles'], de: ['Frühes R-Link 2', 'Keyless-Griffe prüfen'], ru: ['Ранний R-Link 2', 'Проверить ручки Keyless'] } },
          rideNoiseComfort: { score: 7.8, badges: { en: ['Plush Highway Ride', 'Mild Diesel Knock Cold'], de: ['Sehr weiche Federung', 'Kalt als Diesel hörbar'], ru: ['Мягкий ход по трассе', 'Холодный рокот дизеля'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Often Zen / Intens Fleet', 'Touch Climate UI'], de: ['Oft Zen / Intens Flotte', 'Touch-Klima vor 2020'], ru: ['Часто Zen / Intens', 'Климат в меню экрана'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.2 m Turn Circle', 'Thick Rear Pillars'], de: ['11,2 m Wendekreis', 'Breite C-Säulen'], ru: ['Разворот 11,2 м', 'Широкие стойки сзади'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP', '6 Airbags + Visio'], de: ['5★ Euro NCAP', '6 Airbags + Visio'], ru: ['5★ Euro NCAP', '6 подушек + Visio'] } },
          passengerSpaceErgonomics: { score: 6.9, badges: { en: ['2,669 mm Wheelbase', 'Cozy Rear Knee Room'], de: ['2.669 mm Radstand', 'Knapperer Fondraum'], ru: ['База 2 669 мм', 'Умеренно сзади'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['384–1,247 L Boot', 'High Bumper Lip'], de: ['384–1.247 L Kofferraum', 'Hohe Ladekante'], ru: ['Багажник 384–1 247 л', 'Высокий порог'] } },
          payloadTowing: { score: 7.3, badges: { en: ['510 kg Payload', '1,350 kg Braked'], de: ['510 kg Zuladung', '1.350 kg Zuglast'], ru: ['Нагрузка 510 кг', 'Прицеп 1 350 кг'] } },
          accelerationOvertaking: { score: 5.2, badges: { en: ['11.3 s 0–100 km/h', '188 km/h Top Speed'], de: ['11,3 s 0–100 km/h', '188 km/h Spitze'], ru: ['11,3 с 0–100 км/ч', '188 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.9, badges: { en: ['260 Nm @ 1,750', 'Calm Motorway Torque'], de: ['260 Nm @ 1.750', 'Entspannter Durchzug'], ru: ['260 Н·м @ 1 750', 'Ровная тяга на трассе'] } },
          handlingAgility: { score: 7.0, badges: { en: ['Comfortable Balance', 'Modest Tyre Grip'], de: ['Komfort-Abstimmung', 'Gutmütige Balance'], ru: ['Спокойное шасси', 'Мягкие реакции'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m 100–0', '4× Disc Brakes'], de: ['~35,4 m 100–0', '4× Scheibenbremsen'], ru: ['~35,4 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 8.8, badges: { en: ['4.4–5.2 L/100km', '47 L (~980 km)'], de: ['4,4–5,2 L/100km', '47 L (~980 km)'], ru: ['4,4–5,2 л/100 км', 'Бак 47 л (~980 км)'] } },
          taxInsuranceNorm: { score: 7.5, badges: { en: ['Euro 6b (No AdBlue)', 'Check City Diesel Rules'], de: ['Euro 6b (ohne AdBlue)', 'Städte-Regeln prüfen'], ru: ['Euro 6b без AdBlue', 'Уточнить экозоны'] } },
          maintenanceRepairCosts: {
            score: 8.0,
            badges: { en: ['Zero AdBlue Hardware', '6-Yr Timing Belt Kit'], de: ['Ohne AdBlue-Technik', '6-J. Zahnriemen-Satz'], ru: ['Нет трат на AdBlue', 'Ремень раз в 6 лет'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 6 yrs / 150,000 km', de: 'Alle 6 J. / 150.000 km', ru: 'Каждые 6 лет / 150 т. км' }, action: { en: 'Replace timing belt kit, water pump, tensioner & coolant', de: 'Zahnriemen-Satz inkl. Wasserpumpe & Spannrolle erneuern', ru: 'Замена ремня ГРМ, ролика, помпы и антифриза' }, cost: '€550–€880' },
                { when: { en: 'Every 40,000–60,000 km', de: 'Alle 40.000–60.000 km', ru: 'Каждые 40–60 тыс. км' }, action: { en: 'Diesel fuel filter, glow plugs & air-intake hose check', de: 'Dieselfilter, Glühkerzen & Ladeluftschläuche prüfen', ru: 'Топливный фильтр, свечи накала и патрубки' }, cost: '€170–€290' }
              ],
              critical: [
                { when: { en: '140,000–195,000 km', de: '140.000–195.000 km', ru: '140–195 тыс. км' }, action: { en: 'Clutch kit, concentric slave cylinder & dual-mass flywheel', de: 'Kupplung, Zentralausrücker & Zweimassenschwungrad', ru: 'Комплект сцепления, выжимной и ДММ' }, cost: '€850–€1,450', risk: { en: 'Hydraulic pedal drop or DMF rattle', de: 'Durchfallendes Kupplungspedal oder ZMS-Schlagen', ru: 'Провал педали сцепления или стук маховика' }, damage: '€1,650–€2,400' },
                { when: { en: '120,000–185,000 km', de: '120.000–185.000 km', ru: '120–185 тыс. км' }, action: { en: 'EGR cooler / DPF ash clean & turbo boost hose swap', de: 'AGR-Ventil / DPF reinigen & Ladeluftschlauch ersetzen', ru: 'Чистка EGR / DPF и замена патрубков наддува' }, cost: '€380–€740', risk: { en: 'Limp mode or split boost hose power loss', de: 'Notlauf oder Leistungsverlust durch Schlauchplatzung', ru: 'Аварийный режим или потеря тяги' }, damage: '€1,400–€2,300' }
              ]
            }
          },
          depreciationResale: { score: 7.0, badges: { en: ['Budget Diesel Value', 'Blue dCi Newer Rival'], de: ['Preiswerter Dauerläufer', 'Blue dCi moderner'], ru: ['Выгодный б/у дизель', 'Свежий Blue dCi дороже'] } }
        }
      },
      {
        id: '1.5-blue-dci-115',
        defaultGearboxId: '6-mt-dmf',
        gearboxes: [
          { id: '6-mt-dmf', isDefault: true },
          {
            id: '7-edc',
            estUsedPrice: '€13,800',
            specOverrides: {
              sprint0100: '10.6 s',
              topSpeed: '192 km/h',
              peakTorque: '270 Nm @ 1,750 rpm',
              realWorldFuel: '4.6–5.4 L/100km',
              tankRange: '45 L (~900 km)'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.7, badges: { en: ['10.6 s 0–100 km/h', '192 km/h Top'], de: ['10,6 s 0–100 km/h', '192 km/h Spitze'], ru: ['10,6 с 0–100 км/ч', '192 км/ч макс.'] } },
              midRangeTorquePassing: { score: 7.1, badges: { en: ['270 Nm @ 1,750 (EDC)', 'Smoother Wet Box'], de: ['270 Nm @ 1.750 (EDC)', 'Sanftes Nass-EDC'], ru: ['270 Н·м @ 1 750 (EDC)', 'Надёжный мокрый робот'] } },
              efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '45 L (~900 km)'], de: ['4,6–5,4 L/100km', '45 L (~900 km)'], ru: ['4,6–5,4 л/100 км', 'Бак 45 л (~900 км)'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel',
        dossierGroup: 'bfb-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 115,
        drivetrain: 'FWD',
        fullName: '2020 Renault Mégane IV 1.5 Blue dCi 115',
        engineBadge: '1.5L Blue dCi • 115 HP',
        engineSubLabel: {
          en: '1.5L Belt Diesel Euro 6d AdBlue (09/2018–08/2024) • 6-MT • 260 Nm',
          de: '1.5L Zahnriemen-Diesel Euro 6d (09/2018–08/2024) • 6-Gang • 260 Nm',
          ru: '1.5L ременной дизель Euro 6d (09/2018–08/2024) • 6-МКПП • 260 Н·м'
        },
        rarityLabel: { en: 'CLEAN EURO 6D DIESEL', de: 'EURO-6D-LANGSTRECKLER', ru: 'СВЕЖИЙ EURO 6D ДИЗЕЛЬ' },
        originalMsrp: { en: '€25,490 New', de: '25.490 € Neu', ru: '€25 490 новый' },
        estUsedPrice: '€12,600',
        perkLabel: { en: '4.3–5.1 L/100km • Upgrades Automatic to Wet 7-EDC • Euro 6d Clean', de: '4,3–5,1 L/100km • Nass-7-EDC statt Trockenbox • Euro 6d sauber', ru: '4,3–5,1 л/100 км • Мокрый робот 7-EDC • Чистый Euro 6d' },
        remarkablePositives: {
          en: [
            'Clean Euro 6d status passes all EU city diesel zones',
            'Upgrades auto option from dry 6-EDC to wet 7-EDC',
            'Ultra-low 4.3–5.1 L/100km mixed fuel economy',
            '2020+ facelift Easy Link & quiet highway refinement',
            'Strong 1,500 kg braked towing & 8-year resale appeal'
          ],
          de: [
            'Sauberes Euro 6d ohne Umweltzonen-Sorgen',
            'Besseres Nass-7-EDC ersetzt das frühe Trocken-6-EDC',
            'Extrem sparsame 4,3–5,1 L/100km im Alltag',
            '2020+ Easy-Link-Cockpit und ruhiges Reisetempo',
            'Starke 1.500 kg Zuglast & sehr wertstabil'
          ],
          ru: [
            'Чистый стандарт Euro 6d для въезда в любые города ЕС',
            'Мокрый робот 7-EDC заменил проблемный сухой 6-EDC',
            'Минимальный расход 4,3–5,1 л/100 км на трассе',
            'Салон 2020+ с Easy Link и тихой шумоизоляцией',
            'Буксировка до 1 500 кг и высокий остаточный спрос'
          ]
        },
        notableNegatives: {
          en: [
            'AdBlue injector & tank pump crystallization risk',
            'Scheduled timing belt kit every 6 yrs / 150k km',
            '45 L fuel tank shrinks slightly for AdBlue tank room',
            '11.1 s (6-MT) sprint trails 1.3 TCe 140/160',
            'Short urban errands clog DPF and SCR lines'
          ],
          de: [
            'AdBlue-Einspritzdüse & Förderpumpe können kristallisieren',
            'Zahnriemen-Wechsel alle 6 Jahre / 150.000 km Pflicht',
            'Etwas kleinerer 45-L-Tank wegen AdBlue-Behälter',
            'Mit 11,1 s Sprint zahmer als 1.3 TCe 140/160',
            'Kurzstrecken belasten DPF und AdBlue-System stark'
          ],
          ru: [
            'Риск кристаллизации мочевины в насосе и форсунке AdBlue',
            'Замена ремня ГРМ с помпой каждые 6 лет или 150 т. км',
            'Топливный бак уменьшен до 45 л из-за бака AdBlue',
            'Динамика 11,1 с спокойнее бензиновых 1.3 TCe 140/160',
            'Короткие поездки вредят сажевому фильтру и SCR'
          ]
        },
        pillarScores: {
          performanceDynamics: 6.6,
          reliabilityQuality: 8.0,
          runningCostsTco: 8.3,
          comfortCabin: 7.8,
          spacePracticality: 6.9
        },
        specOverrides: {
          engineName: { en: '1.5L I4 Blue dCi 115 (Belt)', de: '1.5L Reihenvierzylinder Blue dCi 115', ru: '1.5L R4 Blue dCi 115 (Ремень)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '11.1 s',
          topSpeed: '190 km/h',
          peakTorque: '260 Nm @ 1,750 rpm',
          passingPunch: { en: '260–270 Nm · Calm Cruise', de: '260–270 Nm · Entspannt', ru: '260–270 Н·м · Спокойно' },
          realWorldFuel: '4.3–5.1 L/100km',
          tankRange: '45 L (~955 km)',
          euroNorm: 'Euro 6d (AdBlue SCR)',
          taxInsurance: '@tierLowMod',
          timingDrive: '@belt',
          serviceWear: '@tierLowMod',
          valueRetention: '@retHigh',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 8.0,
            badges: { en: ['Updated K9K Gen 8', 'Watch AdBlue & Timing Belt'], de: ['K9K Gen 8 mit AdBlue', 'AdBlue & Zahnriemen prüfen'], ru: ['Обновлённый K9K (Euro 6d)', 'Следить за AdBlue и ГРМ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.5L K9K (Gen 8) Blue dCi 115 I4', de: '1.5L K9K (Gen 8) Blue dCi 115 Diesel', ru: '1.5L K9K (Gen 8) Blue dCi 115 Дизель' } },
                  { k: 'engineCode', v: 'K9K (872) · 1,461 cc' },
                  { k: 'displacement', v: '1,461 cc · I4 Common-Rail + AdBlue SCR' },
                  { k: 'output', v: { en: '85 kW (115 HP)', de: '85 kW (115 PS)', ru: '85 кВт (115 л.с.)' } }
                ],
                note: {
                  en: 'Revised K9K with water-to-air intercooler and AdBlue SCR exhaust treatment; durable engine core, though AdBlue injector/pump crystallization is an added service cost.',
                  de: 'Überarbeiteter K9K mit wassergekühltem Ladeluftkühler und AdBlue-SCR; robuster Grundmotor, aber AdBlue-Düse und -Pumpe erhöhen das Wartungsrisiko leicht.',
                  ru: 'Модернизированный K9K с жидкостным интеркулером и AdBlue SCR; моторный блок крепок, но форсунка и насос мочевины требуют внимания.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Clean Euro 6d Blue dCi 115 — Durable K9K Core, Budget for Belt & AdBlue Care',
                strengths: [
                  'Upgrades automatic pairings to the smoother, far more reliable wet 7-EDC gearbox with 270 Nm.',
                  'Proven K9K mechanical block runs effortlessly past 250,000+ km on motorway commutes.'
                ],
                watchouts: [
                  'AdBlue urea crystallization can clog the dosing injector or integrated tank pump/heater (€650–€1,400).',
                  'Timing belt kit (6 yrs / 150,000 km) and water-to-air intercooler seepage remain key maintenance items.'
                ],
                beforeYouBuy: [
                  'Check dashboard startup messages carefully — zero "Check Anti-Pollution" or AdBlue countdown alerts allowed.',
                  'Inspect under the engine bay for white crusty AdBlue residue near the exhaust injector flange.',
                  'Confirm timely timing-belt replacement if approaching 6 years or 150,000 km.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km • 1–3 yrs', action: '15,000 km ACEA C4/RN17 oil & anti-crystallization AdBlue care', cost: '€180–€260', ifIgnored: 'Urea salt crusts clog dosing injector', damageCost: '€900+' },
                  { tier: 'yellow', km: '50,000–100,000 km • 4–6 yrs', action: 'Fuel filter, glow plugs & optional 7-EDC wet fluid', cost: '€270–€440', ifIgnored: 'Stalled DPF burn or jerky EDC shifts', damageCost: '€1,100–€1,900' },
                  { tier: 'red', km: '100,000–150,000 km • 6–8 yrs', action: 'Timing belt kit + water pump + tensioner & coolant flush', cost: '€580–€920', ifIgnored: 'Timing belt snap ruins cylinder head', damageCost: '€2,600–€4,200' },
                  { tier: 'orange', km: '150,000–195,000 km • 9–12 yrs', action: 'AdBlue injector/pump service, clutch + DMF (or 7-EDC) & DPF wash', cost: '€1,100–€2,100', ifIgnored: 'No-start countdown or clutch/EDC slip', damageCost: '€2,400–€3,600' },
                  { tier: 'orange', km: '195,000–230,000 km • 12–14 yrs', action: 'EGR cooler clean, injector seals & water-charge cooler check', cost: '€520–€880', ifIgnored: 'Coolant loss or EGR limp mode', damageCost: '€1,600–€2,500' },
                  { tier: 'orange', km: '230,000–250,000+ km • 14–16+ yrs', action: '2nd timing belt check, turbo core & engine mounts', cost: '€780–€1,380', ifIgnored: 'Belt aging failure or boost loss', damageCost: '€2,600–€4,000' }
                ]
              },
              de: {
                headline: 'Sauberer Euro-6d-Blue dCi 115 — Starker Langstreckler mit AdBlue- & Zahnriemen-Check',
                strengths: [
                  'Kombiniert die Automatikversion endlich mit dem deutlich haltbareren Nass-7-EDC (270 Nm).',
                  'Bewährter K9K-Rumpfmotor meistert bei Langstrecken mühelos über 250.000 km.'
                ],
                watchouts: [
                  'AdBlue-Kristallbildung kann Dosierdüse oder Tank-Pumpenmodul blockieren (650–1.400 €).',
                  'Zahnriemen alle 6 Jahre / 150.000 km sowie wassergekühlter Ladeluftkühler sind Pflicht-Prüfpunkte.'
                ],
                beforeYouBuy: [
                  'Bei Zündung-Ein exakt prüfen, dass keine "Abgassystem prüfen"- oder AdBlue-Restkilometer-Warnung erscheint.',
                  'Unterboden im Bereich des AdBlue-Injektors auf weiße Harnstoff-Krusten kontrollieren.',
                  'Ab 6 Jahren bzw. 130.000 km einen belegten Zahnriemen- und Wasserpumpenwechsel nachweisen lassen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km • 1–3 J.', action: 'RN17-Ölwechsel max. 15 Tkm & AdBlue-Kristallschutz', cost: '180–260 €', ifIgnored: 'Harnstoff-Krusten verstopfen Düse', damageCost: '900 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km • 4–6 J.', action: 'Dieselfilter, Glühkerzen & ggf. 7-EDC-Getriebeöl', cost: '270–440 €', ifIgnored: 'DPF-Abbruch oder ruppiges 7-EDC', damageCost: '1.100–1.900 €' },
                  { tier: 'red', km: '100.000–150.000 km • 6–8 J.', action: 'Zahnriemen-Satz inkl. Wasserpumpe & Kühlmittel', cost: '580–920 €', ifIgnored: 'Zahnriemenriss / Motorschaden', damageCost: '2.600–4.200 €' },
                  { tier: 'orange', km: '150.000–195.000 km • 9–12 J.', action: 'AdBlue-Modul, Kupplung + ZMS (bzw. 7-EDC) & DPF', cost: '1.100–2.100 €', ifIgnored: 'Startblockade oder Kupplungsschlupf', damageCost: '2.400–3.600 €' },
                  { tier: 'orange', km: '195.000–230.000 km • 12–14 J.', action: 'AGR-Kühler reinigen & Injektor-Dichtungen', cost: '520–880 €', ifIgnored: 'Kühlmittelverlust oder AGR-Notlauf', damageCost: '1.600–2.500 €' },
                  { tier: 'orange', km: '230.000–250.000+ km • 14–16+ J.', action: '2. Zahnriemen prüfen & Turbolader-Rumpfgruppe', cost: '780–1.380 €', ifIgnored: 'Riemenriss oder Ladedruckverlust', damageCost: '2.600–4.000 €' }
                ]
              },
              ru: {
                headline: 'Свежий 1.5 Blue dCi 115 (Euro 6d) — крепкий мотор, следите за AdBlue и ГРМ',
                strengths: [
                  'Версии с автоматом наконец получили выносливый мокрый робот 7-EDC (270 Н·м).',
                  'Проверенный блок K9K легко служит свыше 250 тыс. км при трассовых пробегах.'
                ],
                watchouts: [
                  'Кристаллизация мочевины выводит из строя форсунку или погружной насос AdBlue (€650–1 400).',
                  'Ремень ГРМ с помпой требует плановой замены раз в 6 лет или 150 тыс. км.'
                ],
                beforeYouBuy: [
                  'Убедитесь, что на приборной панели нет ошибок экологии или обратного отсчёта километров по AdBlue.',
                  'Осмотрите форсунку AdBlue на выхлопной трубе на отсутствие белых солевых наростов.',
                  'На машинах 6+ лет или с пробегом 130–150 тыс. км проверьте документы о замене ремня ГРМ.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км • 1–3 г.', action: 'Масло RN17 каждые 15 тыс. км и присадка в AdBlue', cost: '€180–€260', ifIgnored: 'Кристаллы забивают форсунку SCR', damageCost: '€900+' },
                  { tier: 'yellow', km: '50–100 тыс. км • 4–6 лет', action: 'Фильтр, свечи накала и масло мокрого 7-EDC', cost: '€270–€440', ifIgnored: 'Сбой прожига DPF или пинки робота', damageCost: '€1 100–€1 900' },
                  { tier: 'red', km: '100–150 тыс. км • 6–8 лет', action: 'Комплект ремня ГРМ с помпой и заменой антифриза', cost: '€580–€920', ifIgnored: 'Обрыв ремня и поломка ГБЦ', damageCost: '€2 600–€4 200' },
                  { tier: 'orange', km: '150–195 тыс. км • 9–12 лет', action: 'Узел AdBlue, сцепление + ДММ (или 7-EDC) и DPF', cost: '€1 100–€2 100', ifIgnored: 'Блокировка запуска или пробуксовка', damageCost: '€2 400–€3 600' },
                  { tier: 'orange', km: '195–230 тыс. км • 12–14 лет', action: 'Чистка EGR, шайбы форсунок и охладитель наддува', cost: '€520–€880', ifIgnored: 'Утечка антифриза или авар. режим', damageCost: '€1 600–€2 500' },
                  { tier: 'orange', km: '230–250+ тыс. км • 14–16+ лет', action: 'Контроль второго цикла ГРМ и ревизия турбины', cost: '€780–€1 380', ifIgnored: 'Старение ремня или отказ турбины', damageCost: '€2 600–€4 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['6-MT + DMF Standard', 'Upgraded 7-Wet EDC Opt.'], de: ['6-Gang + ZMS Serie', 'Nass-7-EDC optional'], ru: ['6-МКПП + ДММ в базе', 'Мокрый 7-EDC опция'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['2018–2024 Build', 'Watch Front Drop Links'], de: ['Baujahr 2018–2024', 'Koppelstangen prüfen'], ru: ['Сборка 2018–2024 гг.', 'Смотреть стойки стаба'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Easy Link + SCR Sensors', 'Check AdBlue Fault History'], de: ['Easy Link + SCR-Sensorik', 'AdBlue-Status prüfen'], ru: ['Easy Link + датчики SCR', 'Проверить статус AdBlue'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['Quieter 2020+ Facelift', 'Plush Highway Ride'], de: ['Leises 2020+ Facelift', 'Weicher Reisekomfort'], ru: ['Тихий рестайлинг 2020+', 'Мягкий ход по трассе'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['Often Intens / Techno', '2020+ Climate Dials'], de: ['Oft Intens / Techno', 'Ab 2020 Drehregler'], ru: ['Часто Intens / Techno', 'С 2020 крутилки климата'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.2 m Turn Circle', 'Thick Rear Pillars'], de: ['11,2 m Wendekreis', 'Breite C-Säulen'], ru: ['Разворот 11,2 м', 'Широкие стойки сзади'] } },
          safetyProtection: { score: 8.3, badges: { en: ['5★ Euro NCAP', '2020+ Pedestrian AEB'], de: ['5★ Euro NCAP', 'Notbrems mit Fußgänger'], ru: ['5★ Euro NCAP', 'С 2020 AEB с пешеходами'] } },
          passengerSpaceErgonomics: { score: 6.9, badges: { en: ['2,669 mm Wheelbase', 'Cozy Rear Knee Room'], de: ['2.669 mm Radstand', 'Knapperer Fondraum'], ru: ['База 2 669 мм', 'Умеренно сзади'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['384–1,247 L Boot', 'High Bumper Lip'], de: ['384–1.247 L Kofferraum', 'Hohe Ladekante'], ru: ['Багажник 384–1 247 л', 'Высокий порог'] } },
          payloadTowing: { score: 7.6, badges: { en: ['510 kg Payload', '1,500 kg Braked'], de: ['510 kg Zuladung', '1.500 kg Zuglast'], ru: ['Нагрузка 510 кг', 'Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 5.3, badges: { en: ['11.1 s 0–100 km/h', '190 km/h Top Speed'], de: ['11,1 s 0–100 km/h', '190 km/h Spitze'], ru: ['11,1 с 0–100 км/ч', '190 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.9, badges: { en: ['260 Nm @ 1,750', '270 Nm w/ 7-EDC'], de: ['260 Nm @ 1.750', '270 Nm mit 7-EDC'], ru: ['260 Н·м @ 1 750', '270 Н·м с 7-EDC'] } },
          handlingAgility: { score: 7.0, badges: { en: ['Safe Comfort Chassis', 'Light City Steering'], de: ['Sichere Abstimmung', 'Leichte Lenkung'], ru: ['Спокойное шасси', 'Лёгкий руль'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m 100–0', '4× Disc Brakes'], de: ['~35,4 m 100–0', '4× Scheibenbremsen'], ru: ['~35,4 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 8.9, badges: { en: ['4.3–5.1 L/100km', '45 L (~955 km)'], de: ['4,3–5,1 L/100km', '45 L (~955 km)'], ru: ['4,3–5,1 л/100 км', 'Бак 45 л (~955 км)'] } },
          taxInsuranceNorm: { score: 8.1, badges: { en: ['Euro 6d Clean Diesel', 'Zero Urban Bans'], de: ['Sauberes Euro 6d', 'Frei für Umweltzonen'], ru: ['Чистый Euro 6d', 'Без запретов в городах'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['6-Yr Timing Belt Kit', 'Watch AdBlue SCR Pump'], de: ['6-J. Zahnriemen-Satz', 'AdBlue-Pumpe im Blick'], ru: ['Ремень раз в 6 лет', 'Следить за AdBlue'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 6 yrs / 150,000 km', de: 'Alle 6 J. / 150.000 km', ru: 'Каждые 6 лет / 150 т. км' }, action: { en: 'Replace timing belt kit, water pump, tensioner & coolant', de: 'Zahnriemen-Satz inkl. Wasserpumpe & Spannrolle erneuern', ru: 'Замена ремня ГРМ, ролика, помпы и антифриза' }, cost: '€580–€920' },
                { when: { en: 'Every 40,000–60,000 km', de: 'Alle 40.000–60.000 km', ru: 'Каждые 40–60 тыс. км' }, action: { en: 'Fuel filter, glow plugs & AdBlue anti-crystal treatment', de: 'Dieselfilter, Glühkerzen & AdBlue-Schutzprüfung', ru: 'Топливный фильтр, свечи накала и уход за AdBlue' }, cost: '€180–€310' }
              ],
              critical: [
                { when: { en: '90,000–160,000 km', de: '90.000–160.000 km', ru: '90–160 тыс. км' }, action: { en: 'AdBlue dosing injector / tank pump module replacement', de: 'AdBlue-Dosierdüse / Tank-Pumpenmodul ersetzen', ru: 'Замена форсунки или насосного модуля AdBlue' }, cost: '€650–€1,400', risk: { en: 'Engine no-start countdown after AdBlue fault', de: 'Startblockade nach Abgas-/AdBlue-Fehlermeldung', ru: 'Запрет запуска двигателя по ошибке SCR' }, damage: '€1,600+' },
                { when: { en: '140,000–195,000 km', de: '140.000–195.000 km', ru: '140–195 тыс. км' }, action: { en: 'Clutch + DMF (6-MT) or wet 7-EDC clutch & DPF clean', de: 'Kupplung + ZMS (6-Gang) bzw. 7-EDC & DPF reinigen', ru: 'Сцепление + ДММ (или 7-EDC) и чистка DPF' }, cost: '€950–€1,950', risk: { en: 'Pedal drop, EDC slip, or DPF backpressure', de: 'Pedalausfall, EDC-Schlupf oder voller DPF', ru: 'Провал педали, износ EDC или забитый DPF' }, damage: '€2,100–€3,200' }
              ]
            }
          },
          depreciationResale: { score: 8.5, badges: { en: ['Sought Euro 6d Diesel', 'Strong Fleet & Private Hold'], de: ['Gefragter Euro-6d-Diesel', 'Starker Werterhalt'], ru: ['Востребованный Euro 6d', 'Отличная ликвидность'] } }
        }
      },
      {
        id: '1.6-dci-130',
        defaultGearboxId: '6-mt-dmf',
        gearboxes: [{ id: '6-mt-dmf', isDefault: true }],
        buyerFitGroup: 'diesel',
        dossierGroup: 'bfb-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 130,
        drivetrain: 'FWD',
        fullName: '2017 Renault Mégane IV 1.6 dCi 130',
        engineBadge: '1.6L dCi • 130 HP',
        engineSubLabel: {
          en: '1.6L Chain Diesel Euro 6 No AdBlue (01/2016–08/2018) • 6-MT • 320 Nm',
          de: '1.6L Ketten-Diesel ohne AdBlue (01/2016–08/2018) • 6-Gang • 320 Nm',
          ru: '1.6L цепной дизель без AdBlue (01/2016–08/2018) • 6-МКПП • 320 Н·м'
        },
        rarityLabel: { en: 'TORQUE CRUISER', de: 'DURCHZUGS-DIESEL', ru: 'ТЯГОВИТЫЙ ДИЗЕЛЬ' },
        originalMsrp: { en: '€24,990 New', de: '24.990 € Neu', ru: '€24 990 новый' },
        estUsedPrice: '€10,800',
        perkLabel: { en: '320 Nm @ 1,750 • Timing Chain & No AdBlue • 1,650 kg Towing', de: '320 Nm ab 1.750/min • Steuerkette ohne AdBlue • 1.650 kg Zuglast', ru: '320 Н·м с 1 750 • Цепь без AdBlue • Прицеп 1 650 кг' },
        remarkablePositives: {
          en: [
            'Muscular 320 Nm single-turbo chain diesel (no AdBlue)',
            'Brisk 10.0 s sprint and relaxed 198 km/h autobahn',
            '384 L boot and strong 1,650 kg braked tow rating',
            'Usually found in loaded Intens or Bose trim specs',
            '4.8–5.6 L/100km economy & ~900 km highway range'
          ],
          de: [
            'Kräftiger 320-Nm-Ketten-Diesel komplett ohne AdBlue',
            'Flotte 10,0 s Sprint & souveräne 198 km/h Autobahn',
            '384-L-Kofferraum und starke 1.650 kg Anhängelast',
            'Meist reich ausgestattet als Intens oder Bose Edition',
            'Sparsame 4,8–5,6 L/100km (~900 km Reichweite)'
          ],
          ru: [
            'Тяговитый цепной дизель 320 Н·м (без системы AdBlue)',
            'Бодрые 10,0 с до 100 км/ч и уверенные 198 км/ч',
            'Багажник 384 л и буксировка прицепа до 1 650 кг',
            'Часто в богатых комплектациях Intens или Bose',
            'Расход 4,8–5,6 л/100 км и запас хода около 900 км'
          ]
        },
        notableNegatives: {
          en: [
            'EGR cooler leaks coolant & timing cover sweats oil',
            'Pre-2018 Euro 6b diesel status faces urban zone bans',
            '320 Nm wears DMF and clutch past 150,000 km',
            'Only offered with 6-MT (no automatic option)',
            'Pre-2020 R-Link 2 infotainment hides climate sliders'
          ],
          de: [
            'AGR-Kühler leckt gelegentlich; Stirndeckel schwitzt Öl',
            'Euro 6b in strengsten Innenstädten teils eingeschränkt',
            '320 Nm fordern Kupplung & ZMS ab ca. 150.000 km',
            'Nur als 6-Gang-Schalter erhältlich (keine Automatik)',
            'Altes R-Link 2 ohne physische Klima-Drehregler'
          ],
          ru: [
            'Охладитель EGR может подтекать, крышка ГРМ потеет',
            'Стандарт Euro 6b ограничивает въезд в строгие экозоны',
            'Момент 320 Н·м нагружает сцепление и ДММ к 150 т. км',
            'Шёл только с 6-МКПП — версии с автоматом не было',
            'Дорестайлинговая R-Link 2 без физических крутилок'
          ]
        },
        pillarScores: {
          performanceDynamics: 7.2,
          reliabilityQuality: 7.8,
          runningCostsTco: 7.6,
          comfortCabin: 7.7,
          spacePracticality: 7.0
        },
        specOverrides: {
          engineName: { en: '1.6L I4 dCi 130 Diesel (Chain)', de: '1.6L Reihenvierzylinder dCi 130 (Kette)', ru: '1.6L R4 dCi 130 Дизель (Цепь)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,650 kg',
          sprint0100: '10.0 s',
          topSpeed: '198 km/h',
          peakTorque: '320 Nm @ 1,750 rpm',
          passingPunch: { en: '320 Nm Surge · Strong Cruiser', de: '320 Nm Schub · Souverän', ru: 'Мощная тяга 320 Н·м' },
          realWorldFuel: '4.8–5.6 L/100km',
          tankRange: '47 L (~900 km)',
          euroNorm: 'Euro 6b (No AdBlue)',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod',
          valueRetention: '@retMod',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 7.9,
            badges: { en: ['Chain R9M (Single-Turbo)', 'Watch EGR Cooler & Seal'], de: ['Ketten-R9M (Single-Turbo)', 'AGR-Kühler & Stirndeckel prüfen'], ru: ['Цепной R9M (1 турбина)', 'Следить за EGR и крышкой'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L R9M dCi 130 I4 Diesel', de: '1.6L R9M dCi 130 Reihenvierzylinder Diesel', ru: '1.6L R9M dCi 130 R4 Дизель' } },
                  { k: 'engineCode', v: 'R9M · 1,598 cc' },
                  { k: 'displacement', v: '1,598 cc · I4 Common-Rail (Chain)' },
                  { k: 'output', v: { en: '96 kW (130 HP)', de: '96 kW (130 PS)', ru: '96 кВт (130 л.с.)' } }
                ],
                note: {
                  en: 'Chain-driven Alliance diesel (shared with Mercedes C 180/200 d & Nissan Qashqai); far more reliable in single-turbo 130 HP tune than the high-strung twin-turbo 165 HP.',
                  de: 'Robuster Ketten-Diesel (auch bei Mercedes/Nissan verbaut); als Single-Turbo mit 130 PS deutlich haltbarer als der thermisch belastete Biturbo mit 165 PS.',
                  ru: 'Цепной дизель альянса (ставился и на Mercedes/Nissan); в версии с одной турбиной (130 л.с.) заметно выносливее перегруженного битурбо 165 л.с.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Punchy Single-Turbo 1.6 dCi 130 — Far Tougher Than Twin-Turbo GT, Watch EGR Cooler',
                strengths: [
                  'Timing chain eliminates scheduled belt swaps and single VGT turbo handles 320 Nm calmly without AdBlue.',
                  'Avoids the twin-turbo head-cracking thermal load seen on stressed 165 HP versions.'
                ],
                watchouts: [
                  'Low-pressure EGR cooler and timing-chain front cover sealant can seep coolant or oil past 100,000 km.',
                  'Clutch, concentric slave cylinder, and dual-mass flywheel carry a hefty €1,000–€1,550 bill past 150,000 km.'
                ],
                beforeYouBuy: [
                  'Inspect coolant tank level carefully and ask whether coolant ever needs topping up (hidden EGR cooler leak clue).',
                  'Look down the front-left timing chain cover seam for greasy oil mist and listen for cold chain rattle.',
                  'Depress clutch at warm idle to check for DMF chatter and pull firmly in 4th gear for turbo boost health.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km • 1–3 yrs', action: '15,000 km ACEA C4 oil & fuel-filter water drain', cost: '€180–€260', ifIgnored: 'Accelerated timing-chain & turbo bearing wear', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '50,000–100,000 km • 4–6 yrs', action: 'Diesel fuel filter, glow plugs & serpentine belt kit', cost: '€250–€390', ifIgnored: 'Failed glow plugs stall active DPF burn-off', damageCost: '€1,000–€1,800' },
                  { tier: 'orange', km: '100,000–145,000 km • 6–9 yrs', action: 'EGR cooler / valve inspection & timing cover reseal', cost: '€580–€1,050', ifIgnored: 'Slow coolant loss or oil drip onto belt', damageCost: '€1,800–€3,000' },
                  { tier: 'orange', km: '145,000–190,000 km • 9–12 yrs', action: 'Clutch + slave + dual-mass flywheel & DPF wash', cost: '€1,050–€1,650', ifIgnored: 'Pedal drop, DMF knock, or DPF clog', damageCost: '€2,100–€3,300' },
                  { tier: 'red', km: '190,000–230,000 km • 12–14 yrs', action: 'Timing chain kit + tensioner & water pump', cost: '€1,050–€1,750', ifIgnored: 'Stretched chain clatter or jump', damageCost: '€2,800–€4,400' },
                  { tier: 'orange', km: '230,000–250,000+ km • 14–16+ yrs', action: 'Injectors bench-test & VGT turbocharger overhaul', cost: '€900–€1,650', ifIgnored: 'Over-fueling injector or worn turbo seals', damageCost: '€2,800–€4,500' }
                ]
              },
              de: {
                headline: 'Kräftiger 1.6 dCi 130 (Single-Turbo) — Haltbarer als GT 165, AGR-Kühler prüfen',
                strengths: [
                  'Steuerkette spart Zahnriemenwechsel; einzelner VTG-Lader liefert entspannte 320 Nm ohne AdBlue.',
                  'Deutlich geringere thermische Belastung als beim heikleren Biturbo-165-PS-Bruder.'
                ],
                watchouts: [
                  'AGR-Kühler (schleichender Wasserverlust) und Stirndeckel-Dichtmasse neigen ab 100.000 km zu Undichtigkeiten.',
                  'Kupplung inklusive Zentralausrücker und ZMS kosten ab 150.000 km ca. 1.000–1.550 €.'
                ],
                beforeYouBuy: [
                  'Kühlmittelstand genau prüfen und fragen, ob regelmäßig Wasser nachgefüllt wird (AGR-Kühler-Hinweis).',
                  'Stirndeckel auf ölfeuchte Nähte kontrollieren und Kaltstart auf kurzes Steuerketten-Rasseln abhören.',
                  'Im warmen Leerlauf Kupplung treten, um das ZMS auf Klappern zu testen, und im 4. Gang sauber durchziehen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km • 1–3 J.', action: 'ACEA-C4-Ölwechsel max. 15 Tkm & Filter entwässern', cost: '180–260 €', ifIgnored: 'Erhöhter Ketten- und Laderverschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km • 4–6 J.', action: 'Dieselfilter, Glühkerzen & Keilrippenriemen', cost: '250–390 €', ifIgnored: 'DPF-Regeneration bricht ab', damageCost: '1.000–1.800 €' },
                  { tier: 'orange', km: '100.000–145.000 km • 6–9 J.', action: 'AGR-Kühler prüfen & Stirndeckel neu abdichten', cost: '580–1.050 €', ifIgnored: 'Kühlwasserverlust oder verölter Riemen', damageCost: '1.800–3.000 €' },
                  { tier: 'orange', km: '145.000–190.000 km • 9–12 J.', action: 'Kupplung + ZMS + Ausrücker & DPF reinigen', cost: '1.050–1.650 €', ifIgnored: 'Pedalausfall oder ZMS-Schlagen', damageCost: '2.100–3.300 €' },
                  { tier: 'red', km: '190.000–230.000 km • 12–14 J.', action: 'Steuerketten-Satz inkl. Spanner & Wasserpumpe', cost: '1.050–1.750 €', ifIgnored: 'Kettenlängung / Motorschaden', damageCost: '2.800–4.400 €' },
                  { tier: 'orange', km: '230.000–250.000+ km • 14–16+ J.', action: 'Injektoren & VTG-Turbolader überholen', cost: '900–1.650 €', ifIgnored: 'Kolbenschaden oder Lader-Defekt', damageCost: '2.800–4.500 €' }
                ]
              },
              ru: {
                headline: 'Тяговитый 1.6 dCi 130 (1 турбина) — выносливее битурбо GT, следите за EGR',
                strengths: [
                  'Цепь ГРМ избавляет от регулярной замены ремня, а одна турбина спокойно выдаёт 320 Н·м без AdBlue.',
                  'Не испытывает экстремальных тепловых нагрузок, характерных для битурбо-версии на 165 л.с.'
                ],
                watchouts: [
                  'Охладитель EGR (скрытая утечка антифриза) и герметик передней крышки цепи к 100 тыс. км теряют герметичность.',
                  'Сцепление с выжимным и ДММ под 320 Н·м требуют €1 000–1 550 после 150 тыс. км.'
                ],
                beforeYouBuy: [
                  'Внимательно проверьте уровень антифриза на отсутствие доливов (признак течи теплообменника EGR).',
                  'Осмотрите шов крышки цепи ГРМ на подтёки масла и послушайте холодный запуск на звон цепи.',
                  'Проверьте ДММ нажатием сцепления на горячую и тягу на 4-й передаче без провалов.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км • 1–3 г.', action: 'Масло ACEA C4 каждые 15 тыс. км и слив воды', cost: '€180–€260', ifIgnored: 'Ускоренный износ цепи и турбины', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '50–100 тыс. км • 4–6 лет', action: 'Фильтр, свечи накала и приводной ремень', cost: '€250–€390', ifIgnored: 'Сбой прожига сажевого фильтра', damageCost: '€1 000–€1 800' },
                  { tier: 'orange', km: '100–145 тыс. км • 6–9 лет', action: 'Ревизия охладителя EGR и переклейка крышки цепи', cost: '€580–€1 050', ifIgnored: 'Уход антифриза или масло на ремне', damageCost: '€1 800–€3 000' },
                  { tier: 'orange', km: '145–190 тыс. км • 9–12 лет', action: 'Сцепление + ДММ + выжимной и промывка DPF', cost: '€1 050–€1 650', ifIgnored: 'Провал педали или стук маховика', damageCost: '€2 100–€3 300' },
                  { tier: 'red', km: '190–230 тыс. км • 12–14 лет', action: 'Замена цепи ГРМ с натяжителем и помпой', cost: '€1 050–€1 750', ifIgnored: 'Растяжение или перескок цепи', damageCost: '€2 800–€4 400' },
                  { tier: 'orange', km: '230–250+ тыс. км • 14–16+ лет', action: 'Стенд форсунок и ремонт турбокомпрессора', cost: '€900–€1 650', ifIgnored: 'Прогар поршня или течь турбины', damageCost: '€2 800–€4 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['6-MT + DMF Only', '320 Nm Torque Load'], de: ['Nur 6-Gang + ZMS', '320 Nm Belastung'], ru: ['Только 6-МКПП + ДММ', 'Нагрузка 320 Н·м'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Pre-FL 2016–18 Build', 'Watch Front Drop Links'], de: ['Vor-FL 2016–18 Baujahr', 'Koppelstangen prüfen'], ru: ['Сборка 2016–2018 гг.', 'Смотреть стойки стаба'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Pre-2020 R-Link 2 Base', 'Check Keyless Handles'], de: ['Frühes R-Link 2', 'Keyless-Griffe prüfen'], ru: ['Ранний R-Link 2', 'Проверить ручки Keyless'] } },
          rideNoiseComfort: { score: 7.8, badges: { en: ['Calm Autobahn Cruiser', 'Plush Suspension Bias'], de: ['Ruhiger Autobahn-Gleiter', 'Komfort-Abstimmung'], ru: ['Спокойный на трассе', 'Мягкая подвеска'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Often Intens / Bose Kit', 'Touch Climate UI'], de: ['Oft Intens / Bose', 'Touch-Klima vor 2020'], ru: ['Часто Intens / Bose', 'Сенсорный климат'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.2 m Turn Circle', 'Thick C-Pillars'], de: ['11,2 m Wendekreis', 'Breite C-Säulen'], ru: ['Разворот 11,2 м', 'Широкие стойки сзади'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP', '6 Airbags + Visio'], de: ['5★ Euro NCAP', '6 Airbags + Visio'], ru: ['5★ Euro NCAP', '6 подушек + Visio'] } },
          passengerSpaceErgonomics: { score: 6.9, badges: { en: ['2,669 mm Wheelbase', 'Cozy Rear Knee Room'], de: ['2.669 mm Radstand', 'Knapperer Fondraum'], ru: ['База 2 669 мм', 'Умеренно сзади'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['384–1,247 L Boot', 'High Bumper Lip'], de: ['384–1.247 L Kofferraum', 'Hohe Ladekante'], ru: ['Багажник 384–1 247 л', 'Высокий порог'] } },
          payloadTowing: { score: 7.9, badges: { en: ['510 kg Payload', '1,650 kg Braked'], de: ['510 kg Zuladung', '1.650 kg Zuglast'], ru: ['Нагрузка 510 кг', 'Прицеп 1 650 кг'] } },
          accelerationOvertaking: { score: 6.1, badges: { en: ['10.0 s 0–100 km/h', '198 km/h Top Speed'], de: ['10,0 s 0–100 km/h', '198 km/h Spitze'], ru: ['10,0 с 0–100 км/ч', '198 км/ч макс.'] } },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm @ 1,750', 'Effortless Passing'], de: ['320 Nm @ 1.750', 'Souveräner Durchzug'], ru: ['320 Н·м @ 1 750', 'Уверенный обгон'] } },
          handlingAgility: { score: 7.0, badges: { en: ['Heavier Diesel Front', 'Safe Comfort Balance'], de: ['Schwerere Front', 'Gutmütige Abstimmung'], ru: ['Тяжелее передок', 'Спокойное шасси'] } },
          brakingPerformance: { score: 8.1, badges: { en: ['~35.4 m 100–0', '4× Disc Brakes'], de: ['~35,4 m 100–0', '4× Scheibenbremsen'], ru: ['~35,4 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 8.4, badges: { en: ['4.8–5.6 L/100km', '47 L (~900 km)'], de: ['4,8–5,6 L/100km', '47 L (~900 km)'], ru: ['4,8–5,6 л/100 км', 'Бак 47 л (~900 км)'] } },
          taxInsuranceNorm: { score: 7.1, badges: { en: ['Euro 6b (No AdBlue)', 'Check City Diesel Rules'], de: ['Euro 6b (ohne AdBlue)', 'Städte-Regeln prüfen'], ru: ['Euro 6b без AdBlue', 'Уточнить экозоны'] } },
          maintenanceRepairCosts: {
            score: 7.5,
            badges: { en: ['Chain Timing · No AdBlue', 'Watch EGR Cooler & DMF'], de: ['Steuerkette · Kein AdBlue', 'AGR-Kühler & ZMS prüfen'], ru: ['Цепь ГРМ без AdBlue', 'Риск EGR и ДММ'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 30,000–45,000 km', de: 'Alle 30.000–45.000 km', ru: 'Каждые 30–45 тыс. км' }, action: { en: 'Diesel fuel filter & glow-plug inspection', de: 'Kraftstofffilter & Glühkerzen prüfen', ru: 'Топливный фильтр и свечи накала' }, cost: '€110–€190' },
                { when: { en: 'Every 80,000–100,000 km', de: 'Alle 80.000–100.000 km', ru: 'Каждые 80–100 тыс. км' }, action: { en: 'Serpentine belt kit, gear oil & DPF pressure check', de: 'Keilrippenriemen-Satz, Getriebeöl & DPF prüfen', ru: 'Приводной ремень с роликами, масло КПП и DPF' }, cost: '€290–€460' }
              ],
              critical: [
                { when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' }, action: { en: 'Low-pressure EGR cooler replacement & chain cover reseal', de: 'AGR-Kühler erneuern & Stirndeckel abdichten', ru: 'Замена охладителя EGR и переклейка крышки цепи' }, cost: '€580–€1,050', risk: { en: 'Hidden coolant loss causing cylinder-head overheat', de: 'Schleichender Wasserverlust bis zur Überhitzung', ru: 'Скрытая утечка антифриза и перегрев ГБЦ' }, damage: '€2,000–€3,200' },
                { when: { en: '145,000–195,000 km', de: '145.000–195.000 km', ru: '145–195 тыс. км' }, action: { en: 'Clutch kit, concentric slave cylinder & dual-mass flywheel', de: 'Kupplung, Zentralausrücker & Zweimassenschwungrad', ru: 'Комплект сцепления, выжимной и ДММ' }, cost: '€1,000–€1,550', risk: { en: 'Hydraulic pedal drop or DMF chatter', de: 'Durchfallendes Pedal oder ZMS-Schlagen', ru: 'Провал педали или стук маховика' }, damage: '€1,900–€2,800' }
              ]
            }
          },
          depreciationResale: { score: 7.0, badges: { en: ['Strong Towing Appeal', 'Euro 6b Limits Upside'], de: ['Beliebter Zugwagen', 'Euro 6b dämpft Preis'], ru: ['Любят за тягу 320 Н·м', 'Euro 6b сдерживает рост'] } }
        }
      },
      {
        id: '1.6-dci-165-gt',
        defaultGearboxId: '6-edc-wet',
        gearboxes: [{ id: '6-edc-wet', isDefault: true }],
        buyerFitGroup: 'gt-4control',
        dossierGroup: 'bfb-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 165,
        drivetrain: 'FWD',
        fullName: '2017 Renault Mégane IV GT dCi 165 (4Control)',
        engineBadge: '1.6L dCi Twin-Turbo GT • 165 HP',
        engineSubLabel: {
          en: '1.6L Twin-Turbo Chain + 4Control (09/2016–08/2018) • 6-EDC Wet • 380 Nm',
          de: '1.6L Biturbo-Diesel + 4Control (09/2016–08/2018) • 6-EDC Nass • 380 Nm',
          ru: '1.6L Битурбо дизель + 4Control (09/2016–08/2018) • Мокрый 6-EDC • 380 Н·м'
        },
        rarityLabel: { en: 'TWIN-TURBO GT DIESEL', de: 'BITURBO-GT-DIESEL', ru: 'БИТУРБО-ДИЗЕЛЬ GT' },
        originalMsrp: { en: '€32,190 New', de: '32.190 € Neu', ru: '€32 190 новый' },
        estUsedPrice: '€14,800',
        perkLabel: { en: '380 Nm Twin-Turbo • 4Control Steering • Tough Wet 6-EDC Auto', de: '380 Nm Biturbo • 4Control-Allradlenkung • Starkes Nass-6-EDC', ru: 'Битурбо 380 Н·м • Подруливание 4Control • Мокрый 6-EDC' },
        remarkablePositives: {
          en: [
            'Huge 380 Nm twin-turbo surge & 8.8 s sprint',
            '4Control 4-wheel steering & 320 mm front brakes',
            'Heavy-duty wet 6-EDC handles diesel torque calmly',
            'Supportive Alcantara sport seats & paddle shifts',
            'Frugal 5.3–6.1 L/100km on brisk motorway commutes'
          ],
          de: [
            'Gewaltiger 380-Nm-Biturbo-Schub & flotte 8,8 s',
            '4Control-Allradlenkung & große 320-mm-Bremsen',
            'Robustes Nass-6-EDC verdaut 380 Nm souverän',
            'Tolle Alcantara-Sportsitze und feste Schaltwippen',
            'Sparsame 5,3–6,1 L/100km bei schnellen Etappen'
          ],
          ru: [
            'Мощная битурбо-тяга 380 Н·м и разгон 8,8 с',
            'Ось 4Control и усиленные тормоза 320 мм спереди',
            'Выносливый мокрый робот 6-EDC (DW6) под высокий момент',
            'Спортивные ковши Alcantara и лепестки переключения',
            'Экономичный расход 5,3–6,1 л/100 км на трассе'
          ]
        },
        notableNegatives: {
          en: [
            'Twin-turbo heat stresses EGR cooler & engine block',
            'Wet 6-EDC demands strict €350+ oil change every 60k km',
            '4Control rear tie-rods & 18" tyres add upkeep cost',
            'Firm Renault Sport damping over broken city roads',
            'Pre-2018 Euro 6b diesel faces strict urban zone bans'
          ],
          de: [
            'Hohe Biturbo-Hitze belastet AGR-Kühler & Motorblock',
            'Nass-6-EDC braucht strikt alle 60 Tkm teuren Ölservice',
            '4Control-Spurstangen & 18"-Reifen erhöhen Wartungspreis',
            'Straffes Sportfahrwerk auf schlechten Stadtstraßen',
            'Euro 6b unterliegt teils strengeren Innenstadt-Verboten'
          ],
          ru: [
            'Высокая термонагрузка битурбо на EGR и блок цилиндров',
            'Мокрый 6-EDC требует строгого ТО каждые 60 тыс. км',
            'Тяги 4Control и резина 18" увеличивают чек сервиса',
            'Жёсткая подвеска Renault Sport на разбитых дорогах',
            'Эконорма Euro 6b ограничивает въезд в экозоны ЕС'
          ]
        },
        pillarScores: {
          performanceDynamics: 8.2,
          reliabilityQuality: 7.4,
          runningCostsTco: 7.1,
          comfortCabin: 7.8,
          spacePracticality: 7.0
        },
        specOverrides: {
          engineName: { en: '1.6L I4 Twin-Turbo dCi 165 GT', de: '1.6L Reihenvierzylinder Biturbo dCi 165 GT', ru: '1.6L R4 Битурбо dCi 165 GT' },
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          gearbox: { en: '6-Speed Wet EDC (Automatic)', de: '6-Gang Nass-EDC (Automatik)', ru: '6-ст. Мокрый EDC (Автомат)' },
          clutchDmf: '@dualClutchWet',
          suspensionWear: '@suspSport',
          rideTuning: { en: 'Renault Sport Tuned · 4Control', de: 'Renault-Sport-Abstimmung · 4Control', ru: 'Настройка Renault Sport · 4Control' },
          turningCircle: '10.4 m (4Control)',
          chassisFeel: { en: '4Control 4-Wheel Steering Agility', de: '4Control-Allradlenkung · Messerscharf', ru: 'Подруливание 4Control · Острая рулёжка' },
          braking1000: '~34.6 m',
          towingBraked: '1,650 kg',
          sprint0100: '8.8 s',
          topSpeed: '214 km/h',
          peakTorque: '380 Nm @ 1,750 rpm',
          passingPunch: { en: 'Effortless 380 Nm Wave', de: 'Gewaltige 380-Nm-Welle', ru: 'Мощная тяга 380 Н·м' },
          realWorldFuel: '5.3–6.1 L/100km',
          tankRange: '50 L (~875 km)',
          euroNorm: 'Euro 6b (No AdBlue)',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh',
          valueRetention: '@retMod',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 7.2,
            badges: { en: ['High-Output Twin-Turbo R9M', 'Watch Coolant & EGR Heat'], de: ['Hochbelasteter Biturbo-R9M', 'Kühlung & AGR-Hitze prüfen'], ru: ['Нагруженный битурбо R9M', 'Риск перегрева и EGR'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L R9M Twin-Turbo dCi 165 I4', de: '1.6L R9M Biturbo-Diesel 165 PS', ru: '1.6L R9M Битурбо-дизель 165 л.с.' } },
                  { k: 'engineCode', v: 'R9M (452) · 1,598 cc' },
                  { k: 'displacement', v: '1,598 cc · I4 Sequential Twin-Turbo' },
                  { k: 'output', v: { en: '120 kW (163–165 HP)', de: '120 kW (163–165 PS)', ru: '120 кВт (163–165 л.с.)' } }
                ],
                note: {
                  en: 'Sequential twin-turbo version of the 1.6 R9M running higher boost and heat than the 130 HP model; inspect coolant history carefully to rule out EGR cooler leaks or block hairline cracks.',
                  de: 'Sequenzieller Biturbo auf R9M-Basis mit deutlich höherer thermischer Last als beim 130-PS-Modell; Kühlsystem und AGR-Kühler sorgfältig prüfen.',
                  ru: 'Сложный битурбо-вариант дизеля R9M с высокой термонагрузкой; тщательно проверяйте охлаждение и теплообменник EGR.'
                }
              },
              forcedInduction: {
                specs: [
                  { k: 'boostType', v: { en: 'Sequential Twin-Turbo (Low + High Pressure)', de: 'Sequenzieller Biturbo (Nieder- & Hochdruck)', ru: 'Последовательный битурбонаддув' } },
                  { k: 'boostCooling', v: { en: 'High-Load Intercooler & Dual Actuator', de: 'Hochlast-Ladeluftkühler & Doppel-Aktuator', ru: 'Усиленный интеркулер и 2 актуатора' } }
                ],
                note: {
                  en: 'Two turbos eliminate lag at 1,500 rpm for 380 Nm surge, while doubling boost-control hoses and thermal stress.',
                  de: 'Zwei Turbolader verhindern Turboloch ab 1.500/min für 380 Nm Schub, verdoppeln aber Schlauch- und Hitzebelastung.',
                  ru: 'Две турбины убирают турбояму и выдают 380 Н·м уже с низов, но удваивают тепловую нагрузку и число патрубков.'
                }
              },
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Punchy Twin-Turbo GT Diesel — Heavy-Duty 6-EDC Wet Box, Watch Coolant & Heat',
                strengths: [
                  'Effortless 380 Nm twin-turbo surge plus rugged DW6 wet dual-clutch handles motorway sprints with low fuel burn.',
                  'Avoids AdBlue SCR pumps while pairing seamlessly with 4Control rear-axle steering.'
                ],
                watchouts: [
                  'Stressed twin-turbo thermal load causes EGR cooler seepage and occasional block coolant-jacket hairline cracks if overheated.',
                  'Neglecting DW6 60,000 km gearbox oil & external filter changes damages mechatronic solenoids.'
                ],
                beforeYouBuy: [
                  'Inspect coolant reservoir level, pressure-test cooling system if possible, and verify zero prior overheating warnings.',
                  'Demand DW6 wet-clutch oil and external filter invoices spaced every 60,000 km.',
                  'Test cold-to-warm idle and full-throttle pull up to 4,200 rpm for seamless low-to-high turbo transition.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km • 1–3 yrs', action: '10,000–12,000 km ACEA C4 oil & coolant level check', cost: '€190–€270', ifIgnored: 'High-heat oil coking in twin-turbo feeds', damageCost: '€2,200+' },
                  { tier: 'yellow', km: '45,000–90,000 km • 3–6 yrs', action: 'DW6 wet 6-EDC oil + filter (60k km), fuel filter & 320mm brakes', cost: '€420–€680', ifIgnored: 'EDC solenoid wear or warped front rotors', damageCost: '€1,800–€3,000' },
                  { tier: 'red', km: '90,000–140,000 km • 6–9 yrs', action: 'EGR cooler / pressure-test cooling, 4Control rods & chain cover seal', cost: '€750–€1,450', ifIgnored: 'Hidden coolant drop cracking head/block', damageCost: '€3,500–€5,800' },
                  { tier: 'orange', km: '140,000–185,000 km • 9–12 yrs', action: 'DW6 clutch/mechatronic service & DPF ash cleaning', cost: '€1,100–€1,950', ifIgnored: 'Shift harshness or blocked DPF overheating turbos', damageCost: '€2,800–€4,200' },
                  { tier: 'red', km: '185,000–225,000 km • 12–14 yrs', action: 'Timing chain kit + water pump & twin-turbo actuators', cost: '€1,250–€2,100', ifIgnored: 'Chain jump or boost-switchover limp mode', damageCost: '€3,200–€4,800' },
                  { tier: 'red', km: '225,000–250,000+ km • 14–16+ yrs', action: 'Twin-turbo cartridges overhaul & injector bench-test', cost: '€1,400–€2,500', ifIgnored: 'Oil-seal turbo runaway or piston damage', damageCost: '€3,800–€5,500' }
                ]
              },
              de: {
                headline: 'Kräftiger Biturbo-GT-Diesel — Starkes Nass-6-EDC, aber Hitze & Kühlsystem prüfen',
                strengths: [
                  '380 Nm Biturbo-Schub ohne Turboloch kombiniert mit dem haltbaren DW6-Nass-Doppelkuppler.',
                  'Kommt ohne AdBlue-System aus und bietet volle GT-4Control-Agilität bei sparsamem Verbrauch.'
                ],
                watchouts: [
                  'Hohe Biturbo-Abgastemperaturen belasten AGR-Kühler und Motorblock stärker als beim 130-PS-Single-Turbo.',
                  'Ohne strikte 60.000-km-Ölwechsel samt Außenfilter leiden die Mechatronik-Ventile des 6-EDC.'
                ],
                beforeYouBuy: [
                  'Kühlmittelstand und Ausgleichsbehälter auf Druckspuren prüfen — häufiges Nachfüllen ist ein ernstes Warnsignal.',
                  'Lückenlose 60.000-km-Belege für das Nass-6-EDC (Öl + Filter) zwingend vorlegen lassen.',
                  'Bei 4Control-Schritttempo auf geräuschloses Mitlenken der Hinterräder und nahtlosen Lader-Übergang achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km • 1–3 J.', action: 'ACEA-C4-Ölwechsel alle 10–12 Tkm & Kühlmittel prüfen', cost: '190–270 €', ifIgnored: 'Ölkohle an den heißen Biturbo-Lagern', damageCost: '2.200 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km • 3–6 J.', action: 'DW6-Nass-6-EDC-Öl + Filter (60 Tkm) & 320-mm-Bremse', cost: '420–680 €', ifIgnored: 'Mechatronik-Verschleiß oder rubbelnde Scheiben', damageCost: '1.800–3.000 €' },
                  { tier: 'red', km: '90.000–140.000 km • 6–9 J.', action: 'AGR-Kühler, Kühlsystem-Abdrücken & 4Control-Spurstangen', cost: '750–1.450 €', ifIgnored: 'Unbemerkter Wasserverlust bis Block-/Kopfschaden', damageCost: '3.500–5.800 €' },
                  { tier: 'orange', km: '140.000–185.000 km • 9–12 J.', action: '6-EDC-Dämpfer/Mechatronik & DPF-Reinigung', cost: '1.100–1.950 €', ifIgnored: 'Schaltstöße oder überhitzte Lader', damageCost: '2.800–4.200 €' },
                  { tier: 'red', km: '185.000–225.000 km • 12–14 J.', action: 'Steuerkette, Wasserpumpe & Biturbo-Aktuatoren', cost: '1.250–2.100 €', ifIgnored: 'Kettenübersprung oder Ladedruck-Notlauf', damageCost: '3.200–4.800 €' },
                  { tier: 'red', km: '225.000–250.000+ km • 14–16+ J.', action: 'Beide Turbolader & Injektoren überholen', cost: '1.400–2.500 €', ifIgnored: 'Laderschaden oder Motorschaden', damageCost: '3.800–5.500 €' }
                ]
              },
              ru: {
                headline: 'Мощный битурбо GT dCi 165 — крепкий мокрый 6-EDC, но проверьте охлаждение и EGR',
                strengths: [
                  'Момент 380 Н·м без турбоямы и усиленный мокрый робот DW6 уверенно тянут в любом диапазоне.',
                  'Сочетает экономичность дизеля и азарт подруливающей задней оси 4Control без системы AdBlue.'
                ],
                watchouts: [
                  'Высокая температура битурбо нагружает теплообменник EGR и блок цилиндров сильнее 130-сильного мотора.',
                  'Пропуск регламента замены масла 6-EDC раз в 60 тыс. км быстро выводит из строя мехатроник.'
                ],
                beforeYouBuy: [
                  'Проверьте уровень антифриза и опрессуйте систему охлаждения — скрытый уход ОЖ опасен трещиной блока.',
                  'Требуйте заказ-наряды на смену масла и внешнего фильтра 6-EDC каждые 60 тыс. км.',
                  'Оцените бесшумный поворот задних колёс 4Control и ровную тягу битурбо вплоть до 4 200 об/мин.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км • 1–3 г.', action: 'Масло ACEA C4 каждые 10–12 тыс. км и контроль ОЖ', cost: '€190–€270', ifIgnored: 'Кокс в масляных трубках битурбо', damageCost: '€2 200+' },
                  { tier: 'yellow', km: '45–90 тыс. км • 3–6 лет', action: 'Масло + фильтр 6-EDC (60 тыс. км) и тормоза 320 мм', cost: '€420–€680', ifIgnored: 'Износ соленоидов КПП или дисков', damageCost: '€1 800–€3 000' },
                  { tier: 'red', km: '90–140 тыс. км • 6–9 лет', action: 'Охладитель EGR, опрессовка системы ОЖ и тяги 4Control', cost: '€750–€1 450', ifIgnored: 'Уход антифриза и перегрев блока', damageCost: '€3 500–€5 800' },
                  { tier: 'orange', km: '140–185 тыс. км • 9–12 лет', action: 'Ревизия демпфера / мехатроника 6-EDC и мойка DPF', cost: '€1 100–€1 950', ifIgnored: 'Пинки КПП и перегрев турбин', damageCost: '€2 800–€4 200' },
                  { tier: 'red', km: '185–225 тыс. км • 12–14 лет', action: 'Комплект цепи ГРМ, помпа и актуаторы наддува', cost: '€1 250–€2 100', ifIgnored: 'Перескок цепи или аварийный режим', damageCost: '€3 200–€4 800' },
                  { tier: 'red', km: '225–250+ тыс. км • 14–16+ лет', action: 'Капремонт двух турбин и стенд форсунок', cost: '€1 400–€2 500', ifIgnored: 'Масляное голодание или поломка ЦПГ', damageCost: '€3 800–€5 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.8, badges: { en: ['6-Speed Wet EDC (DW6)', '60k km Oil Service Strict'], de: ['6-Gang Nass-EDC (DW6)', '60-Tkm-Ölwechsel Pflicht'], ru: ['Мокрый 6-EDC (DW6)', 'Масло строго раз в 60 т. км'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Pre-FL 2016–18 Build', 'Watch 4Control Tie-Rods'], de: ['Vor-FL 2016–18 Baujahr', '4Control-Lenker prüfen'], ru: ['Сборка 2016–2018 гг.', 'Смотреть тяги 4Control'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['4Control + R-Link 2', 'Check Keyless Handles'], de: ['4Control + R-Link 2', 'Keyless-Griffe prüfen'], ru: ['4Control + R-Link 2', 'Проверить ручки Keyless'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Firm Sport Suspension', '18" Tyres Audible'], de: ['Straffes Sportfahrwerk', '18"-Reifen hörbarer'], ru: ['Плотная спортподвеска', 'Шумнее на шинах 18"'] } },
          interiorQualityFeatures: { score: 8.1, badges: { en: ['Alcantara Sport Buckets', 'Multi-Sense + Bose Opt.'], de: ['Alcantara-Sportsitze', 'Multi-Sense + Bose opt.'], ru: ['Ковши Alcantara', 'Multi-Sense и опц. Bose'] } },
          visibilityManeuverability: { score: 7.9, badges: { en: ['10.4 m Turn (4Control)', 'Thick Rear Pillars'], de: ['10,4 m Wendekreis (4Ctrl)', 'Breite C-Säulen'], ru: ['Разворот 10,4 м (4Ctrl)', 'Широкие стойки сзади'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP', 'Pop-Up HUD + 320mm Brakes'], de: ['5★ Euro NCAP', 'HUD + 320-mm-Bremse'], ru: ['5★ Euro NCAP', 'Проекция + тормоза 320мм'] } },
          passengerSpaceErgonomics: { score: 6.9, badges: { en: ['Thick Sport Seatbacks', 'Snug Rear Knee Room'], de: ['Dicke Sportsitzlehnen', 'Knapperer Fondraum'], ru: ['Толстые спинки ковшей', 'Теснее сзади'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['384–1,247 L Boot', 'High Bumper Lip'], de: ['384–1.247 L Kofferraum', 'Hohe Ladekante'], ru: ['Багажник 384–1 247 л', 'Высокий порог'] } },
          payloadTowing: { score: 7.9, badges: { en: ['510 kg Payload', '1,650 kg Braked'], de: ['510 kg Zuladung', '1.650 kg Zuglast'], ru: ['Нагрузка 510 кг', 'Прицеп 1 650 кг'] } },
          accelerationOvertaking: { score: 7.0, badges: { en: ['8.8 s 0–100 km/h', '214 km/h Top Speed'], de: ['8,8 s 0–100 km/h', '214 km/h Spitze'], ru: ['8,8 с 0–100 км/ч', '214 км/ч макс.'] } },
          midRangeTorquePassing: { score: 8.9, badges: { en: ['380 Nm @ 1,750', 'Relentless Mid-Range'], de: ['380 Nm @ 1.750', 'Bärenstarker Durchzug'], ru: ['380 Н·м @ 1 750', 'Локомотивная тяга'] } },
          handlingAgility: { score: 8.4, badges: { en: ['4Control Rear Steering', 'Heavy Diesel Nose'], de: ['4Control-Allradlenkung', 'Schwerere Diesel-Front'], ru: ['Подруливание 4Control', 'Тяжелее передок'] } },
          brakingPerformance: { score: 8.6, badges: { en: ['~34.6 m 100–0', '320mm Front Discs'], de: ['~34,6 m 100–0', '320-mm-Scheiben vorn'], ru: ['~34,6 м 100–0', 'Диски 320 мм спереди'] } },
          efficiencyFuel: { score: 7.9, badges: { en: ['5.3–6.1 L/100km', '50 L (~875 km)'], de: ['5,3–6,1 L/100km', '50 L (~875 km)'], ru: ['5,3–6,1 л/100 км', 'Бак 50 л (~875 км)'] } },
          taxInsuranceNorm: { score: 6.7, badges: { en: ['Euro 6b · GT Insurance', 'Check City Diesel Rules'], de: ['Euro 6b · GT-Tarifklasse', 'Städte-Regeln prüfen'], ru: ['Euro 6b · Страховка GT', 'Уточнить экозоны'] } },
          maintenanceRepairCosts: {
            score: 6.7,
            badges: { en: ['Twin-Turbo & 4Control', '60k km Wet 6-EDC Oil'], de: ['Biturbo & 4Control', '60-Tkm-EDC-Ölservice'], ru: ['Битурбо и 4Control', 'ТО 6-EDC раз в 60 т. км'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 60,000 km', de: 'Alle 60.000 km', ru: 'Каждые 60 000 км' }, action: { en: 'DW6 wet 6-EDC fluid & external cartridge filter service', de: 'DW6 Nass-6-EDC-Öl & Außenfilter wechseln', ru: 'Замена масла и внешнего фильтра мокрого 6-EDC' }, cost: '€320–€460' },
                { when: { en: 'Every 10,000–12,000 km', de: 'Alle 10.000–12.000 km', ru: 'Каждые 10–12 тыс. км' }, action: { en: 'ACEA C4 5W-30 oil service & coolant expansion tank check', de: 'ACEA-C4-Ölwechsel & Kühlmittelstand-Kontrolle', ru: 'Масло ACEA C4 5W-30 и контроль уровня антифриза' }, cost: '€190–€270' }
              ],
              critical: [
                { when: { en: '90,000–145,000 km', de: '90.000–145.000 km', ru: '90–145 тыс. км' }, action: { en: 'EGR cooler / cooling-circuit check & 4Control rear tie-rods', de: 'AGR-Kühler prüfen & 4Control-Hinterachsspurstangen', ru: 'Охладитель EGR и задние тяги 4Control' }, cost: '€680–€1,450', risk: { en: 'Hidden coolant loss cracking block or rear toe play', de: 'Unbemerkter Wasserverlust bis Motorschaden', ru: 'Скрытая утечка ОЖ с риском трещины блока' }, damage: '€3,500–€5,800' },
                { when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' }, action: { en: 'DW6 mechatronic / clutch damper & twin-turbo actuators', de: 'DW6-Mechatronik / Kupplungsdämpfer & Biturbo-Aktuatoren', ru: 'Ревизия мехатроника 6-EDC и актуаторов битурбо' }, cost: '€1,150–€2,100', risk: { en: 'Harsh shifts, limp mode, or boost failure', de: 'Schaltstöße, Notlauf oder Ladedruck-Ausfall', ru: 'Пинки КПП, авар. режим или отказ наддува' }, damage: '€2,800–€4,500' }
              ]
            }
          },
          depreciationResale: { score: 7.2, badges: { en: ['Rare Fast Diesel GT', 'Complex Spec Tempers Price'], de: ['Seltener GT-Biturbo', 'Technikrisiko dämpft Preis'], ru: ['Редкий быстрый дизель GT', 'Сложность сдерживает цену'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Cosmos Blue', code: 'RPR', hex: '#1d4477', glow: 'rgba(29, 68, 119, 0.24)', isDefault: true },
    { name: 'Iron Blue Metallic', code: 'RQH', hex: '#285e9e', glow: 'rgba(40, 94, 158, 0.24)' },
    { name: 'Glacier White', code: '369', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.16)' },
    { name: 'Pearl White Metallic', code: 'QNC', hex: '#e9ecef', glow: 'rgba(233, 236, 239, 0.16)' },
    { name: 'Highland Grey Metallic', code: 'KQA', hex: '#b6bcc4', glow: 'rgba(182, 188, 196, 0.16)' },
    { name: 'Titanium Grey Metallic', code: 'KPN', hex: '#5c626a', glow: 'rgba(92, 98, 106, 0.18)' },
    { name: 'Diamond Black Metallic', code: 'GNE', hex: '#13161a', glow: 'rgba(65, 76, 92, 0.18)' },
    { name: 'Flame Red Metallic', code: 'NNP', hex: '#b81d28', glow: 'rgba(184, 29, 40, 0.24)' },
    { name: 'Solar Copper Metallic', code: 'EPY', hex: '#b55b2b', glow: 'rgba(181, 91, 43, 0.22)' }
  ],
  engineDates: {
    '1.6-sce-115': '01/2016–08/2018',
    '1.2-tce-130': '01/2016–08/2018',
    '1.3-tce-115': '09/2018–06/2023',
    '1.3-tce-140': '09/2018–08/2024',
    '1.3-tce-160': '09/2018–06/2023',
    '1.6-tce-205-gt': '01/2016–08/2018',
    '1.6-etech-phev-160': '06/2020–08/2024',
    '1.5-dci-110': '01/2016–08/2018',
    '1.5-blue-dci-115': '09/2018–08/2024',
    '1.6-dci-130': '01/2016–08/2018',
    '1.6-dci-165-gt': '09/2016–08/2018'
  },
  inDepth: {
    defaultEngineId: '1.6-sce-115',
    defaultGroupKey: 'tce-13',
    verdict: {
      en: 'One of the **best-looking and most comfortable compact hatchbacks** of its era, pairing signature C-shaped LED lighting and plush suspension with strong value on the used market. The **2020 Phase 2 facelift** fixed the early cabin’s biggest gripe by replacing clumsy R-Link 2 touch menus with responsive **Easy Link** software and tactile rotary climate dials.\n\nWhile rear legroom trails a VW Golf VII and thick C-pillars make a reversing camera worthwhile, the powertrain choice determines ownership happiness. Strictly avoid the trouble-prone **1.2 TCe 130** and choose the Mercedes co-developed **1.3 TCe 140** (petrol sweet spot), the **1.5 dCi / Blue dCi** for long motorway commutes, or a **GT 4Control** for razor-sharp cornering agility.',
      de: 'Einer der **schicksten und komfortabelsten Kompaktwagen** seiner Generation, der markante C-förmige LED-Leuchten und weiches Fahrwerk zu fairen Gebrauchtwagenpreisen bietet. Besonders das **Facelift 2020 (Phase 2)** löste die größte Alltagsschwäche der frühen Jahrgänge: Statt träger R-Link-2-Touchmenüs arbeiten nun schnelles **Easy Link** und echte Drehregler für die Klimaautomatik.\n\nAuch wenn der Fondknieraum hinter dem VW Golf VII zurückbleibt und eine Rückfahrkamera Pflicht ist, entscheidet vor allem der Motor über sorgenfreie Jahre. Meide unbedingt den fehleranfälligen **1.2 TCe 130** und greife zum mit Mercedes entwickelten **1.3 TCe 140** (Allround-Tipp), zum sparsamen **1.5 dCi / Blue dCi** oder zum **GT 4Control** mit Allradlenkung.',
      ru: 'Один из самых **стильных и комфортных хэтчбеков** своего поколения, предлагающий эффектную C-образную оптику, мягкую подвеску и отличную цену на вторичном рынке. **Рестайлинг 2020 года (Phase 2)** устранил главный недостаток ранних версий: вместо задумчивой R-Link 2 появились быстрая мультимедиа **Easy Link** и физические крутилки климата.\n\nСзади здесь теснее, чем в VW Golf VII, а узкое заднее стекло требует камеры, однако главную роль играет выбор двигателя. Избегайте проблемного **1.2 TCe 130** и выбирайте **1.3 TCe 140** (оптимум на каждый день), экономичный **1.5 dCi / Blue dCi** для трассы или **GT с подруливающей осью 4Control**.'
    },
    engineCosts: {
      '1.6-sce-115': { group: 'na-petrol', avgFuelL100: 7.0, fuelPrice: 1.72, tax: 120, ins: 550, service: 215 },
      '1.2-tce-130': { group: 'tce-12-warn', avgFuelL100: 6.7, fuelPrice: 1.72, tax: 98, ins: 580, service: 420 },
      '1.3-tce-115': { group: 'tce-13', avgFuelL100: 6.2, fuelPrice: 1.72, tax: 108, ins: 560, service: 245 },
      '1.3-tce-140': { group: 'tce-13', avgFuelL100: 6.4, fuelPrice: 1.72, tax: 112, ins: 590, service: 255 },
      '1.3-tce-160': { group: 'tce-13', avgFuelL100: 6.5, fuelPrice: 1.72, tax: 118, ins: 630, service: 265 },
      '1.6-tce-205-gt': { group: 'gt-4control', avgFuelL100: 7.7, fuelPrice: 1.75, tax: 155, ins: 790, service: 390 },
      '1.6-etech-phev-160': { group: 'phev', avgFuelL100: 3.5, fuelPrice: 1.72, tax: 42, ins: 640, service: 295 },
      '1.5-dci-110': { group: 'diesel', avgFuelL100: 4.8, fuelPrice: 1.66, tax: 188, ins: 600, service: 280 },
      '1.5-blue-dci-115': { group: 'diesel', avgFuelL100: 4.7, fuelPrice: 1.66, tax: 192, ins: 615, service: 300 },
      '1.6-dci-130': { group: 'diesel', avgFuelL100: 5.2, fuelPrice: 1.66, tax: 225, ins: 650, service: 315 },
      '1.6-dci-165-gt': { group: 'gt-4control', avgFuelL100: 5.7, fuelPrice: 1.66, tax: 245, ins: 795, service: 410 }
    },
    groups: {
      'na-petrol': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Mid-Tier Chassis', note: 'Solid engine reliability; front drop links & rear pads need routine checks.' },
            { source: 'ADAC Pannenstatistik', value: 'Very Dependable', note: 'Nissan-derived H4M 1.6 chain petrol avoids turbo & direct-injection faults.' },
            { source: 'Owner Survey', value: '93.5% Reliability', note: 'Praised for low upkeep bills, modest highway pep notwithstanding.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Mittelfeld', note: 'Motor unauffällig; Koppelstangen vorn & Bremsen hinten prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'Schlichter H4M-1.6-Sauger vermeidet Turbo- und Direkteinspritz-Schäden.' },
            { source: 'Käufer-Feedback', value: '93,5 % Zufriedenheit', note: 'Günstige Wartung wird gelobt, 5-Gang-Autobahntempo eher gemütlich.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Средний уровень', note: 'Надёжный ДВС; износ в основном по стойкам стабилизатора.' },
            { source: 'ADAC Pannenstatistik', value: 'Очень надёжен', note: 'Простой атмосферник H4M лишён рисков турбины и прямого впрыска.' },
            { source: 'Опрос владельцев', value: '93,5% надёжности', note: 'Ценят дешёвый сервис, хоть 5-МКПП шумновата на трассе.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check front wishbone lower ball joints and anti-roll bar links for play on rough streets.',
            'Inspect rear door speaker seals for dampness inside the door pocket after heavy rain.',
            'Confirm 5-speed gear linkage moves cleanly into 1st and reverse without baulking.'
          ],
          de: [
            'Vordere Traggelenke und Koppelstangen auf Spiel und Poltern über Kopfsteinpflaster prüfen.',
            'Nach starkem Regen Ablagen der Türen auf Feuchtigkeit (Lautsprecherdichtung) checken.',
            'Schaltbarkeit von 1. und Rückwärtsgang am 5-Gang-Getriebe ohne Hakeln testen.'
          ],
          ru: [
            'Проверьте передние шаровые опоры и стойки стабилизатора на стуки при проезде неровностей.',
            'Осмотрите низы дверных карт на следы влаги после дождя (уплотнение динамиков).',
            'Убедитесь в чётком включении 1-й и задней передач на 5-ступенчатой КПП.'
          ]
        },
        savingsNote: {
          en: 'No turbocharger, direct-injection pump, or dual-mass flywheel makes the 1.6 SCe the cheapest Mégane IV to maintain long-term.',
          de: 'Ohne Turbolader, Hochdruckpumpe und ZMS bleibt der 1.6 SCe dauerhaft der günstigste Mégane im Unterhalt.',
          ru: 'Отсутствие турбины, ТНВД и двухмассового маховика делает 1.6 SCe самым дешёвым Mégane IV в обслуживании.'
        },
        market: {
          supplyDemand: {
            en: 'Rarer than turbo models; budget city buyers actively seek them over risky 1.2 TCe listings.',
            de: 'Seltener als Turbo-Versionen; vorsichtige Käufer ziehen ihn dem riskanten 1.2 TCe klar vor.',
            ru: 'Встречается реже турбоверсий, но знающие покупатели предпочитают его рискованному 1.2 TCe.'
          },
          sweetSpot: {
            en: '2017–2018 Zen 1.6 SCe 115 under 90,000 km with rear parking sensors (€7,800–€9,400).',
            de: '2017–2018 Zen 1.6 SCe 115 unter 90.000 km mit Parksensoren hinten (7.800–9.400 €).',
            ru: '2017–2018 Zen 1.6 SCe 115 до 90 тыс. км с задними парктрониками (€7 800–9 400).'
          },
          outlook3to5yr: {
            en: 'Solid floor (~€5,500–€7,000 in 3–5 yrs) as simple non-turbo hatchbacks stay sought after.',
            de: 'Guter Werterhalt (ca. 5.500–7.000 € in 3–5 Jahren) dank Nachfrage nach Saugbenzinern.',
            ru: 'Уверенный остаток цены (€5 500–7 000 через 3–5 лет) за счёт простоты конструкции.'
          }
        },
        watchoutExtra: {
          en: [
            'Replacing spark plugs requires lifting the intake plenum — budget €60–€90 extra labor every 60,000 km.',
            'Verify 12V battery state; weak batteries trigger phantom R-Link 2 warnings.'
          ],
          de: [
            'Für den Zündkerzenwechsel muss die Ansaugbrücke ab — alle 60 Tkm ca. 60–90 € Zusatzarbeit einplanen.',
            'Schwache 12V-Batterien lösen beim Mégane IV gern falsche R-Link-Fehlermeldungen aus.'
          ],
          ru: [
            'Замена свечей требует снятия впускного коллектора — учитывайте чуть более дорогую работу раз в 60 тыс. км.',
            'Подсевший АКБ 12В часто вызывает ложные ошибки электроники на приборке.'
          ]
        }
      },
      'tce-12-warn': {
        stats: {
          en: [
            { source: 'TÜV / Consumer Alerts', value: 'High Engine Defect Rate', note: 'Subject of European consumer investigations over 1.2 H5Ft oil consumption.' },
            { source: 'ADAC Pannenstatistik', value: 'Below Average', note: 'Chain stretch, misfires, and severe oil burn hit early 2016–2018 models.' },
            { source: 'Owner Survey', value: '68.4% Satisfaction', note: 'Many early owners report costly €3.5k–€6k engine rebuilds past 70k km.' }
          ],
          de: [
            { source: 'Verbraucherschutz', value: 'Erhöhte Motorschadenquote', note: 'Bekanntes 1.2-H5Ft-Ölverbrauchsproblem führte europaweit zu Klagen.' },
            { source: 'ADAC Pannenstatistik', value: 'Unterdurchschnittlich', note: 'Kettenlängung, Zündaussetzer und Ölverbrauch drücken die Bilanz.' },
            { source: 'Käufer-Feedback', value: '68,4 % Zufriedenheit', note: 'Viele Berichte über teure 3.500–6.000 € Motorschäden ab 70.000 km.' }
          ],
          ru: [
            { source: 'Потребнадзор / Иски', value: 'Высокий риск брака ДВС', note: 'Мотор 1.2 TCe стал фигурантом коллективных исков в ЕС из-за масложора.' },
            { source: 'ADAC Pannenstatistik', value: 'Ниже среднего', note: 'Растяжение цепи, пропуски и задиры портят статистику 2016–2018 гг.' },
            { source: 'Опрос владельцев', value: '68,4% довольных', note: 'Владельцы часто сталкиваются с ремонтом на €3 500–6 000 после 70 т. км.' }
          ]
        },
        extendedChecks: {
          en: [
            'Demand official Renault invoice proving a new replacement short-block if still considering a 1.2 TCe.',
            'Inspect air-filter box and PCV breather hose for heavy oil blow-by residue.',
            'Run a cold cylinder compression & leak-down check before money changes hands.'
          ],
          de: [
            'Falls überhaupt ein 1.2 TCe erwogen wird: offizielle Renault-Rechnung für einen Tauschmotor verlangen.',
            'Luftfilterkasten und Kurbelgehäuse-Entlüftung auf starke Ölrückstände prüfen.',
            'Vor Kauf unbedingt eine Kompressions- und Druckverlustprüfung in der Werkstatt machen lassen.'
          ],
          ru: [
            'При рассмотрении 1.2 TCe требуйте официальный заказ-наряд о замене шорт-блока у дилера.',
            'Проверьте корпус воздушного фильтра и патрубок ВКГ на наличие густого масляного налёта.',
            'Обязательно сделайте замер компрессии и эндоскопию цилиндров на холодную.'
          ]
        },
        savingsNote: {
          en: 'Lower sticker prices on 1.2 TCe cars reflect buyer fear; spending €1,500–€3,000 more upfront for a 1.3 TCe saves far more in engine risk.',
          de: 'Günstige Preise beim 1.2 TCe täuschen: Ein 1.3 TCe für 1.500–3.000 € Aufpreis spart langfristig Tausende Euro Risiko.',
          ru: 'Низкая цена 1.2 TCe обманчива: доплата €1 500–3 000 за 1.3 TCe полностью окупается спокойствием и надёжностью.'
        },
        market: {
          supplyDemand: {
            en: 'Plenty of unsold 2016–2018 1.2 TCe hatchbacks sit longer on classifieds at discounted prices.',
            de: 'Viele 2016–2018er 1.2 TCe stehen länger zu auffällig niedrigen Preisen im Netz.',
            ru: 'На рынке много дешёвых 1.2 TCe 2016–2018 годов, которые продаются с трудом и долго висят.'
          },
          sweetSpot: {
            en: 'Skip if original engine; only buy documented post-2019 factory replacement block examples (<€8,000).',
            de: 'Originalmotor meiden; höchstens gepflegte Exemplare mit belegtem Werkstauschmotor (<8.000 €).',
            ru: 'С родным мотором лучше не брать; допустим лишь вариант с заменённым у дилера блоком (<€8 000).'
          },
          outlook3to5yr: {
            en: 'Steeper depreciation (~€4,000–€5,400 in 3–5 yrs) as 1.2 TCe stigma spreads among private buyers.',
            de: 'Starker Wertverlust (ca. 4.000–5.400 € in 3–5 Jahren) durch zunehmende Käuferskepsis.',
            ru: 'Быстрая потеря цены (€4 000–5 400 через 3–5 лет) из-за плохой репутации мотора.'
          }
        },
        watchoutExtra: {
          en: [
            'Check coolant reservoir for oil slicks and watch warm exhaust tailpipe under sustained 3,000 rpm.',
            'Verify whether the optional 7-EDC dual-clutch had clutch updates performed.'
          ],
          de: [
            'Kühlmittelbehälter auf Ölfilme prüfen und Auspuff bei warmen 3.000/min auf blauen Dunst beobachten.',
            'Bei 7-EDC prüfen, ob Kupplungs- oder Software-Nachbesserungen durchgeführt wurden.'
          ],
          ru: [
            'Проверьте бачок антифриза на плёнку масла и отсутствие сизого дыма под нагрузкой.',
            'На версиях 7-EDC проверьте историю замены сцеплений и обновлений ПО.'
          ]
        }
      },
      'tce-13': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Mid-Upper Tier', note: '2018–2024 1.3 TCe cars score cleanly; inspect front drop links & rear pads.' },
            { source: 'ADAC Pannenstatistik', value: 'High Reliability', note: 'Mercedes co-developed H5Ht 1.3L cured 1.2 TCe chain & oil issues.' },
            { source: 'Owner Survey', value: '94.3% Satisfaction', note: 'Top marks for quiet refinement, 2020+ dials, and lively low-end pull.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Mittelfeld+', note: 'Junge 1.3-TCe-Jahrgänge unauffällig; Koppelstangen & hintere Bremsen prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'Der mit Mercedes entwickelte H5Ht-Motor behebt 1.2-TCe-Mängel vollständig.' },
            { source: 'Käufer-Feedback', value: '94,3 % Zufriedenheit', note: 'Viel Lob für Durchzug, Laufruhe und Easy-Link-Drehregler ab 2020.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Свежие 1.3 TCe без нареканий по мотору; следите за стойками стаба.' },
            { source: 'ADAC Pannenstatistik', value: 'Высокая надёжность', note: 'Совместный с Mercedes мотор H5Ht избавлен от болезней 1.2 TCe.' },
            { source: 'Опрос владельцев', value: '94,3% довольных', note: 'Хвалят тягу с низов, тишину и обновлённую эргономику 2020+.' }
          ]
        },
        extendedChecks: {
          en: [
            'Inspect under the air intake duct for dried coolant around the thermostat bleed screw and housing seam.',
            'Verify Easy Link / R-Link 2 screen navigation speed and Apple CarPlay / Android Auto cable link.',
            'Check rear axle rubber mounts and front strut top mounts over speed humps.'
          ],
          de: [
            'Unter dem Ansaugrohr Entlüftungsschraube und Thermostatnaht auf Kühlmittelspuren inspizieren.',
            'Easy Link / R-Link 2 mit eigenem Smartphone auf flüssiges CarPlay / Android Auto prüfen.',
            'Vordere Domlager und Hinterachsbuchsen bei langsamer Überfahrt von Bremsschwellen abhören.'
          ],
          ru: [
            'Загляните под воздушный патрубок к корпусу термостата и спускному клапану на следы антифриза.',
            'Проверьте работу Apple CarPlay / Android Auto на мультимедиа со своим кабелем.',
            'На лежачих полицейских послушайте опоры передних стоек и задние сайлентблоки.'
          ]
        },
        savingsNote: {
          en: 'Chain timing drive and modest 1.3L consumables keep long-term ownership bills substantially lower than trouble-prone 1.2 TCe or twin-turbo diesels.',
          de: 'Steuerkette und günstige 1.3-Liter-Teile halten die Langzeitkosten klar niedriger als bei 1.2 TCe oder komplexen Dieseln.',
          ru: 'Цепной привод ГРМ и доступные расходники 1.3 TCe делают содержание заметно выгоднее капризного 1.2 TCe или битурбо-дизеля.'
        },
        market: {
          supplyDemand: {
            en: 'High buyer demand for 2019–2023 1.3 TCe 140/160 models, especially 2020+ Phase 2 facelifts.',
            de: 'Sehr hohe Nachfrage nach 2019–2023er 1.3 TCe 140/160 — besonders ab Facelift 2020.',
            ru: 'Высокий спрос на 1.3 TCe 140/160 2019–2023 годов, особенно в рестайлинге 2020+.'
          },
          sweetSpot: {
            en: '2020–2022 Phase 2 Intens / Techno 1.3 TCe 140 6-MT under 75,000 km (€12,500–€15,400).',
            de: '2020–2022 Phase 2 Intens / Techno 1.3 TCe 140 6-Gang unter 75.000 km (12.500–15.400 €).',
            ru: 'Рестайлинг 2020–2022 Intens / Techno 1.3 TCe 140 6-МКПП до 75 тыс. км (€12 500–15 400).'
          },
          outlook3to5yr: {
            en: 'Strong retention (~€9,200–€11,500 in 3–5 yrs) as clean Euro 6d petrol hatches hold value well.',
            de: 'Starker Restwert (ca. 9.200–11.500 € in 3–5 Jahren) durch hohe Nachfrage nach jungen Euro-6d-Benzinern.',
            ru: 'Отличная сохранность цены (€9 200–11 500 через 3–5 лет) среди свежих бензиновых хэтчей.'
          }
        },
        watchoutExtra: {
          en: [
            'Verify whether thermostat housing was already upgraded under warranty on 2018–2020 builds.',
            'Check 12V start-stop EFB battery health on short-trip city examples.'
          ],
          de: [
            'Bei 2018–2020ern prüfen, ob das Thermostatgehäuse bereits auf Garantie getauscht wurde.',
            'Start-Stopp-Batterie (EFB) bei reinen Stadtwagen testen.'
          ],
          ru: [
            'На машинах 2018–2020 гг. уточните, менялся ли корпус термостата по гарантии.',
            'Проверьте состояние аккумулятора EFB на машинах с частыми короткими поездками.'
          ]
        }
      },
      'gt-4control': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Sporty Wear Items', note: '4Control tie-rods, 18" tyres, and 320mm brakes wear faster under spirited use.' },
            { source: 'ADAC / Specialist Record', value: 'Sound Hardware', note: 'M5Mt 205 petrol outperforms twin-turbo dCi 165 on long-term heat durability.' },
            { source: 'Owner Survey', value: '92.4% Enthusiast Score', note: 'Owners rave about 4Control agility and Alcantara bucket seats.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Sportlicher Verschleiß', note: '4Control-Spurstangen, 18"-Reifen und 320-mm-Bremsen verschleißen zügiger.' },
            { source: 'Werkstatt-Bilanz', value: 'Kernige GT-Technik', note: 'M5Mt-205-Benziner ist thermisch stabiler als der Biturbo-Diesel 165.' },
            { source: 'Käufer-Feedback', value: '92,4 % Fahrspaß-Quote', note: '4Control-Allradlenkung und Alcantara-Sportsitze begeistern täglich.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Спортивный износ', note: 'Тяги 4Control, шины 18" и тормоза 320 мм изнашиваются быстрее стандарта.' },
            { source: 'Сервисный рейтинг', value: 'Бодрое железо', note: 'Бензиновый 1.6 M5Mt надёжнее по термонагрузке, чем битурбо-дизель 165.' },
            { source: 'Опрос владельцев', value: '92,4% восторга', note: 'Владельцы в восторге от рулёжки 4Control и кресел Alcantara.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check 4Control rear steering actuator boot on a lift for torn rubber or corrosion.',
            'Verify front 320mm brake disc thickness and check uneven inside-shoulder tyre wear from aggressive toe.',
            'Inspect Alcantara seat side bolsters and shift-paddle finish for hard-driven wear.'
          ],
          de: [
            'Auf der Bühne Manschette und Stecker des hinteren 4Control-Lenkaktuators auf Korrosion prüfen.',
            '320-mm-Bremsscheiben vorn auf Verschleißmaß und Reifen innen auf einseitigen Abrieb checken.',
            'Alcantara-Sitzwangen und Schaltwippen auf übermäßige Abnutzung kontrollieren.'
          ],
          ru: [
            'На подъёмнике осмотрите пыльник и разъём заднего актуатора 4Control на влагу и коррозию.',
            'Замерьте износ передних дисков 320 мм и осмотрите внутреннюю часть шин на следы сход-развала.',
            'Оцените боковины ковшей Alcantara и лепестки на предмет следов трекового износа.'
          ]
        },
        savingsNote: {
          en: '18" performance tyres, 320mm brakes, mandatory EDC wet-clutch oil changes, and 4Control parts add roughly €350–€650/yr over a regular 1.3 TCe.',
          de: '18"-Reifen, 320er-Bremse, EDC-Ölservice und 4Control-Teile kosten im Schnitt ca. 350–650 €/Jahr mehr als ein regulärer 1.3 TCe.',
          ru: 'Резина 18", тормоза 320 мм, масло в роботе EDC и узлы 4Control добавляют около €350–650 в год к содержанию обычного 1.3 TCe.'
        },
        market: {
          supplyDemand: {
            en: 'Scarce warm-hatch GT models (especially Iron Blue TCe 205) attract dedicated enthusiast buyers quickly.',
            de: 'Seltene GT-Modelle (besonders Iron-Blue TCe 205) werden von Liebhabern schnell aufgekauft.',
            ru: 'Редкие версии GT (особенно TCe 205 в фирменном синем) пользуются стабильным спросом энтузиастов.'
          },
          sweetSpot: {
            en: '2017–2018 Mégane GT 205 (with updated 7-EDC clutch/software) under 100,000 km (€14,800–€17,500).',
            de: '2017–2018 Mégane GT 205 (mit überarbeitetem 7-EDC) unter 100.000 km (14.800–17.500 €).',
            ru: '2017–2018 Mégane GT 205 (с обновлённой прошивкой/сцеплением 7-EDC) до 100 т. км (€14 800–17 500).'
          },
          outlook3to5yr: {
            en: 'TCe 205 holds strong collector value (~€11,500–€13,800 in 3–5 yrs); diesel dCi 165 softens faster.',
            de: 'TCe 205 bleibt sehr wertstabil (ca. 11.500–13.800 € in 3–5 Jahren); dCi 165 gibt stärker nach.',
            ru: 'Бензиновый TCe 205 отлично держит цену (€11 500–13 800 через 3–5 лет); дизель dCi 165 дешевеет быстрее.'
          }
        },
        watchoutExtra: {
          en: [
            'Check for aftermarket pop-and-bang ECU remaps that overheat the 7-EDC clutch and turbo.',
            'Inspect Iron Blue or Cosmos Blue paint on wide GT bumpers for stone chips and prior track-day wear.'
          ],
          de: [
            'Unverbastelte Serien-Software bevorzugen — Chiptuning überlastet das 7-EDC-Getriebe schnell.',
            'Frontschürze und Schweller auf Steinschlag und frühere Sporteinsätze prüfen.'
          ],
          ru: [
            'Избегайте машин с агрессивным чип-тюнингом — коробка 7-EDC не любит превышения штатного момента.',
            'Осмотрите передний бампер и пороги на следы активной езды или ремонта.'
          ]
        }
      },
      'phev': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Clean 2020+ Age', note: 'Young 2020–2024 PHEVs pass easily; inspect rear brake rust & tyres.' },
            { source: 'ADAC / Dealer Record', value: 'Check Seal & Updates', note: 'Early 2020–21 E-Tech gearbox software & shaft seal recalls fixed most quirks.' },
            { source: 'Owner Survey', value: '90.2% Commuter Score', note: 'Loved for silent EV runs; criticized for 261 L boot & motorway noise.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Junge Baujahre 2020+', note: 'Unauffällige Achsen; hintere Bremsscheiben auf Rost prüfen.' },
            { source: 'Werkstatt-Historie', value: 'Updates entscheidend', note: 'Frühe 2020–21er E-Tech erhielten wichtige Dichtring- und Getriebe-Updates.' },
            { source: 'Käufer-Feedback', value: '90,2 % Pendler-Quote', note: 'Elektrisches Gleiten begeistert; kleiner 261-L-Kofferraum schränkt ein.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Свежие 2020+ гг.', note: 'Отличные показатели по шасси; следите за ржавчиной задних дисков.' },
            { source: 'Сервисная статистика', value: 'Важны отзывы ПО', note: 'Ранние E-Tech 2020–21 требовали замены сальника вала и прошивки КПП.' },
            { source: 'Опрос владельцев', value: '90,2% довольных', note: 'Хвалят тишину на токе, критикуют маленький багажник 261 л.' }
          ]
        },
        extendedChecks: {
          en: [
            'Inspect Mode 2 domestic and Mode 3 public charging cables under the tiny boot floor.',
            'Check HV battery cooling fan noise and A/C compressor operation (cools both cabin & HV battery).',
            'Verify remaining manufacturer 8-year / 160,000 km HV battery warranty transferability.'
          ],
          de: [
            'Ladekabel (Schuko & Typ 2) im kleinen Staufach prüfen — Ersatz kostet 300–500 €.',
            'Klimaanlage auf volle Kühlung testen (kühlt Innenraum und HV-Batterie gemeinsam).',
            'Restlaufzeit der 8-Jahre- / 160.000-km-Hochvoltakku-Garantie über Wartungsnachweise sichern.'
          ],
          ru: [
            'Проверьте наличие штатных зарядных кабелей (бытовой и Type-2) в подполье.',
            'Проверьте мощность кондиционера — он охлаждает не только салон, но и тяговую батарею.',
            'Сверьте сохранность заводской гарантии на высоковольтную батарею (8 лет / 160 тыс. км).'
          ]
        },
        savingsNote: {
          en: 'Home off-peak charging drops daily <40 km commuting fuel cost dramatically, though rare out-of-warranty E-Tech actuator repairs are costly.',
          de: 'Günstiges Laden zu Hause senkt die Spritkosten auf Pendelstrecken massiv; außerhalb der Garantie drohen aber teurere E-Tech-Reparaturen.',
          ru: 'Домашняя зарядка делает короткие поездки до 40 км копеечными, но сложный ремонт гибридной КПП без гарантии дорог.'
        },
        market: {
          supplyDemand: {
            en: 'Ex-lease 2021–2023 E-Tech PHEVs offer sharp depreciation discounts against list price.',
            de: 'Viele Leasing-Rückläufer (2021–2023) bieten hohe Preisnachlässe gegenüber dem hohen Neupreis.',
            ru: 'Много лизинговых машин 2021–2023 гг. с заметной скидкой от высокой цены новой.'
          },
          sweetSpot: {
            en: '2022–2024 Intens / Techno E-Tech PHEV (post-seal fix) under 60,000 km (€15,500–€18,500).',
            de: '2022–2024 Intens / Techno E-Tech PHEV (nach Dichtring-Update) unter 60 Tkm (15.500–18.500 €).',
            ru: '2022–2024 Intens / Techno E-Tech PHEV (после доработки сальника) до 60 т. км (€15 500–18 500).'
          },
          outlook3to5yr: {
            en: 'Moderate retention (~€10,200–€12,800 in 3–5 yrs) as small 261 L boot limits family demand.',
            de: 'Durchschnittlicher Restwert (ca. 10.200–12.800 € in 3–5 Jahren) wegen kleinem Kofferraum.',
            ru: 'Средняя остаточная стоимость (€10 200–12 800 через 3–5 лет) из-за малого багажника.'
          }
        },
        watchoutExtra: {
          en: [
            'Avoid 2020–2021 E-Tech examples missing documented dealership gearbox updates.',
            'Test regenerative "B" braking mode for smooth deceleration without jerks.'
          ],
          de: [
            'Frühe 2020–2021er ohne belegte Renault-Getriebeupdates besser meiden.',
            'Rekuperationsstufe "B" auf gleichmäßige Verzögerung ohne Ruckeln testen.'
          ],
          ru: [
            'Остерегайтесь ранних E-Tech 2020–2021 годов без документального подтверждения доработок.',
            'Проверьте работу режима усиленной рекуперации «B» на плавность замедления.'
          ]
        }
      },
      'diesel': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Proven High-Miler', note: 'Engines age well; check front drop links, exhaust mounts, and brakes.' },
            { source: 'ADAC Pannenstatistik', value: 'Above Average (K9K)', note: '1.5 dCi / Blue dCi ranks reliably; watch AdBlue hardware on 2018+.' },
            { source: 'Owner Survey', value: '93.7% Satisfaction', note: 'Owners praise real 4.3–5.2 L/100km economy & 1,000 km range.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Bewährter Vielfahrer', note: 'Robuste Motoren; Koppelstangen, Auspuffhalter & Bremsen prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Überdurchschnittlich (K9K)', note: '1.5 dCi sehr zuverlässig; ab 2018 auf AdBlue-Störungen achten.' },
            { source: 'Käufer-Feedback', value: '93,7 % Zufriedenheit', note: 'Realverbrauch um 4,5 L/100km begeistert Pendler.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Надёжный марафонец', note: 'Двигатели держатся отлично; осмотрите стойки стаба и тормоза.' },
            { source: 'ADAC Pannenstatistik', value: 'Выше среднего (K9K)', note: '1.5 dCi крайне живуч; на машинах с 2018+ проверяйте AdBlue.' },
            { source: 'Опрос владельцев', value: '93,7% довольных', note: 'Владельцы ценят реальный расход 4,3–5,2 л/100 км.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check underbody plastic shields for diesel or AdBlue leaks near the rear fuel/SCR tank.',
            'Verify smooth high-gear motorway pull without turbo actuator hesitation or black exhaust haze.',
            'Inspect diesel fuel-filter priming bulb and fuel lines for hairline cracks or air bubbles.'
          ],
          de: [
            'Unterboden-Verkleidung im Bereich Kraftstoff-/AdBlue-Tank auf feuchte Spuren oder Kristalle prüfen.',
            'Im 5./6. Gang sauber beschleunigen — Ruckler weisen oft auf AGR-Ventil oder Ladedrucksensor hin.',
            'Handballenpumpe und Kraftstoffleitungen im Motorraum auf Luftblasen oder Porosität checken.'
          ],
          ru: [
            'Осмотрите защиту днища у топливного и AdBlue-бака на предмет подтёков и белого налёта.',
            'На 5–6-й передаче проверьте ровную тягу без провалов и копоти в зеркале.',
            'Осмотрите грушу подкачки и топливные шланги под капотом на отсутствие пузырьков воздуха.'
          ]
        },
        savingsNote: {
          en: 'Pre-2018 1.5 dCi 110 avoids AdBlue costs while delivering ~980 km range; 2018+ Blue dCi adds Euro 6d clean compliance and better wet 7-EDC.',
          de: 'Der frühe 1.5 dCi 110 spart AdBlue-Risiken bei ~980 km Reichweite; der neuere Blue dCi liefert dafür Euro 6d und das bessere 7-EDC.',
          ru: 'Ранний 1.5 dCi 110 избавляет от затрат на AdBlue, а рестайлинговый Blue dCi даёт чистый Euro 6d и надёжный мокрый 7-EDC.'
        },
        market: {
          supplyDemand: {
            en: 'Abundant ex-fleet diesel supply keeps prices keen; clean 2020+ Blue dCi 115 hatches sell fast.',
            de: 'Großes Ex-Flotten-Angebot drückt Preise; gepflegte 2020+ Blue dCi 115 sind schnell verkauft.',
            ru: 'Большой выбор бывших корпоративных дизелей; ухоженные рестайлинги Blue dCi 115 уходят быстро.'
          },
          sweetSpot: {
            en: '2019–2022 Intens / Business 1.5 Blue dCi 115 (6-MT or wet 7-EDC) under 120,000 km (€11,500–€14,000).',
            de: '2019–2022 Intens / Business 1.5 Blue dCi 115 (6-Gang oder 7-EDC) unter 120 Tkm (11.500–14.000 €).',
            ru: '2019–2022 Intens / Business 1.5 Blue dCi 115 (6-МКПП или 7-EDC) до 120 тыс. км (€11 500–14 000).'
          },
          outlook3to5yr: {
            en: 'Euro 6d Blue dCi retains value cleanly (~€7,800–€9,800 in 3–5 yrs); Euro 6b softens faster.',
            de: 'Euro 6d Blue dCi bleibt stabil (ca. 7.800–9.800 € in 3–5 Jahren); Euro 6b fällt stärker.',
            ru: 'Euro 6d Blue dCi хорошо держит цену (€7 800–9 800 через 3–5 лет); ранние Euro 6b теряют быстрее.'
          }
        },
        watchoutExtra: {
          en: [
            'Check timing-belt invoice on 1.5 dCi / Blue dCi models reaching 6 years or 150,000 km.',
            'Avoid dry 6-EDC automatics on pre-2018 1.5 dCi 110 if driving mainly in city traffic.'
          ],
          de: [
            'Zahnriemen-Nachweis bei 1.5 dCi / Blue dCi ab 6 Jahren bzw. 150.000 km unbedingt prüfen.',
            'Trockenes 6-EDC beim frühen 1.5 dCi 110 bei viel Stadtverkehr besser meiden.'
          ],
          ru: [
            'Обязательно проверяйте заказ-наряд на замену ремня ГРМ у 1.5 dCi старше 6 лет или 150 т. км.',
            'При городской эксплуатации избегайте раннего сухого 6-EDC на 1.5 dCi 110.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2020 Phase 2 Facelift & 2016–2024 Updates', de: '2020 Phase-2-Facelift & Modellpflege (2016–2024)', ru: 'Рестайлинг 2020 (Phase 2) и обновления (2016–2024)' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'life',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Life', de: 'Life', ru: 'Life' },
          delta: { en: '-€1,600 – €2,400', de: '-1.600 – 2.400 €', ru: '-€1 600 – €2 400' },
          isSweetSpot: false,
          summary: {
            en: 'Plain entry trim with 16" steel wheels, manual AC, 4.2" radio, and halogen headlamps (pre-FL).',
            de: 'Schlichte Basis mit 16"-Stahlrädern, manueller Klima, kleinem Radio und Halogenlicht (Vor-FL).',
            ru: 'Базовая версия на штамповках 16", с кондиционером, простым радио и галогеном.'
          },
          highlights: {
            en: ['Manual AC', '16" Steel Wheels', 'Cruise Control + ESP'],
            de: ['Manuelle Klima', '16"-Stahlräder', 'Tempomat + ESP'],
            ru: ['Кондиционер', 'Штамповки 16"', 'Круиз + ESP']
          }
        },
        {
          id: 'zen',
          tierClass: 'tier-2',
          tier: { en: 'Entry+', de: 'Einstieg+', ru: 'Начальная+' },
          name: { en: 'Zen', de: 'Zen', ru: 'Zen' },
          delta: { en: '-€900 – €1,500', de: '-900 – 1.500 €', ru: '-€900 – €1 500' },
          isSweetSpot: false,
          summary: {
            en: 'Solid fleet/value trim adding 7" touchscreen, dual-zone climate, keycard, and rear parking sensors.',
            de: 'Solide Mitte mit 7"-Touchscreen, 2-Zonen-Klimaautomatik, Keycard und Parksensoren hinten.',
            ru: 'Популярная средняя база: экран 7", 2-зонный климат, ключ-карта и задний парктроник.'
          },
          highlights: {
            en: ['Dual-Zone Climate', '7" Screen + CarPlay (2017+)', 'Rear Park Sensors'],
            de: ['2-Zonen-Klimaautomatik', '7"-Screen + CarPlay (17+)', 'Parksensoren hinten'],
            ru: ['2-зонный климат', 'Экран 7" + CarPlay (17+)', 'Задний парктроник']
          }
        },
        {
          id: 'intens',
          tierClass: 'tier-5',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Intens / Techno', de: 'Intens / Techno', ru: 'Intens / Techno' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: {
            en: 'Best all-round value: Pure Vision LED headlights, portrait 8.7–9.3" screen, camera, Multi-Sense & alloys.',
            de: 'Preis-Leistungs-Tipp: Pure-Vision-LED-Licht, Hochkant-Display (8,7–9,3"), Kamera, Multi-Sense & Alus.',
            ru: 'Оптимальный выбор: фары Pure Vision LED, вертикальный экран 8,7–9,3", камера, Multi-Sense и литьё.'
          },
          highlights: {
            en: ['Pure Vision LEDs', 'Portrait 8.7–9.3" Nav + Cam', 'Multi-Sense Ambient'],
            de: ['Pure-Vision-LEDs', 'Hochkant-Navi + Kamera', 'Multi-Sense-Ambiente'],
            ru: ['Фары Pure Vision LED', 'Экран 8,7–9,3" + камера', 'Подсветка Multi-Sense']
          }
        },
        {
          id: 'bose',
          tierClass: 'tier-6',
          tier: { en: 'Comfort+', de: 'Komfort+', ru: 'Комфорт+' },
          name: { en: 'Bose Edition', de: 'Bose Edition', ru: 'Bose Edition' },
          delta: { en: '+€500 – €1,100', de: '+500 – 1.100 €', ru: '+€500 – €1 100' },
          isSweetSpot: false,
          summary: {
            en: 'Adds 10-speaker Bose audio with boot subwoofer, massage driver seat, heated seats, and 17" alloys.',
            de: 'Ergänzt Bose-10-Lautsprecher-Sound inkl. Subwoofer, Fahrersitz-Massage, Sitzheizung & 17"-Alus.',
            ru: 'Добавляет 10 динамиков Bose с сабвуфером, массаж кресла водителя, подогревы и диски 17".'
          },
          highlights: {
            en: ['Bose 10-Speaker Audio', 'Massage Driver Seat', 'Heated Seats + 17"'],
            de: ['Bose-Soundsystem', 'Massage-Fahrersitz', 'Sitzheizung + 17"-Alus'],
            ru: ['Акустика Bose 10 дин.', 'Массаж кресла водителя', 'Подогревы + 17"']
          }
        },
        {
          id: 'rs-line',
          tierClass: 'tier-8',
          tier: { en: 'Sport Trim', de: 'Sport-Optik', ru: 'Спорт-обвес' },
          name: { en: 'GT-Line / R.S. Line', de: 'GT-Line / R.S. Line', ru: 'GT-Line / R.S. Line' },
          delta: { en: '+€900 – €1,700', de: '+900 – 1.700 €', ru: '+€900 – €1 700' },
          isSweetSpot: false,
          summary: {
            en: 'Sporty F1-blade bumpers, honeycomb grille, bolstering sport seats, and 17–18" alloys on regular engines.',
            de: 'Sportliche F1-Schürzen, Wabengrill, stark konturierte Sportsitze & 17–18"-Felgen für reguläre Motoren.',
            ru: 'Спортивный обвес с лезвием F1, решётка соты, спортивные кресла и диски 17–18" со стандартными ДВС.'
          },
          highlights: {
            en: ['F1-Blade Sport Bumpers', 'Bolstered Sport Seats', '17"–18" Diamond Alloys'],
            de: ['F1-Sportstoßfänger', 'Ausgeformte Sportsitze', '17"–18"-Alufelgen'],
            ru: ['Бамперы с лезвием F1', 'Спортивные кресла', 'Диски 17"–18"']
          }
        },
        {
          id: 'gt',
          tierClass: 'tier-9',
          tier: { en: 'GT Flagship', de: 'GT-Topmodell', ru: 'Флагман GT' },
          name: { en: 'GT (4Control)', de: 'GT (4Control)', ru: 'GT (4Control)' },
          delta: { en: '+€2,000 – €3,500', de: '+2.000 – 3.500 €', ru: '+€2 000 – €3 500' },
          isSweetSpot: false,
          summary: {
            en: 'Warm-hatch spec: 4Control 4-wheel steering, Renault Sport dampers, 320mm brakes, paddles & Alcantara.',
            de: 'Sport-Topmodell mit 4Control-Allradlenkung, Sportabstimmung, 320-mm-Bremse, Schaltwippen & Alcantara.',
            ru: 'Подогретый GT: подруливание 4Control, подвеска Renault Sport, тормоза 320 мм, лепестки и Alcantara.'
          },
          highlights: {
            en: ['4Control 4-Wheel Steer', '320mm Brakes + Paddles', 'Alcantara Bucket Seats'],
            de: ['4Control-Allradlenkung', '320-mm-Bremse + Wippen', 'Alcantara-Sportsitze'],
            ru: ['Подруливание 4Control', 'Тормоза 320 мм + лепестки', 'Ковши Alcantara']
          }
        }
      ],
      matrix: [
        { feature: { en: 'Dual-Zone Climate Control', de: '2-Zonen-Klimaautomatik', ru: '2-зонный климат-контроль' }, vals: ['no', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Hands-Free Keycard & Rear Sensors', de: 'Hands-Free-Keycard & PDC hinten', ru: 'Свободные руки и парктроник' }, vals: ['no', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Pure Vision LED Headlights', de: 'Pure-Vision-LED-Scheinwerfer', ru: 'LED-фары Pure Vision' }, vals: ['no', 'no', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Portrait 8.7–9.3" Nav + Camera', de: 'Hochkant-Navi (8,7–9,3") + Kamera', ru: 'Вертикальный экран 8,7–9,3" + камера' }, vals: ['no', 'no', 'std', 'std', 'opt', 'opt'] },
        { feature: { en: 'Multi-Sense Ambient & Digital Cluster', de: 'Multi-Sense-Ambiente & Digitaltacho', ru: 'Подсветка Multi-Sense и цифр. приборка' }, vals: ['no', 'no', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Bose Audio & Massage Driver Seat', de: 'Bose-Sound & Massage-Fahrersitz', ru: 'Музыка Bose и массаж кресла' }, vals: ['no', 'no', 'no', 'std', 'opt', 'opt'] },
        { feature: { en: 'Sport Bumpers & Bucket Seats', de: 'Sportschürzen & Sportsitze', ru: 'Спорт-обвес и ковшеобразные кресла' }, vals: ['no', 'no', 'no', 'no', 'std', 'std'] },
        { feature: { en: '4Control 4-Wheel Steering & Paddles', de: '4Control-Allradlenkung & Schaltwippen', ru: 'Подруливание 4Control и лепестки' }, vals: ['no', 'no', 'no', 'no', 'no', 'std'] }
      ],
      interiorNotes: {
        en: [
          'The 2020 Phase 2 facelift transformed daily usability by upgrading sluggish R-Link 2 to snappy 9.3" Easy Link and adding tactile rotary climate dials.',
          'Intens, Techno, and Bose trims strike the sweet spot — skip bare Life models missing Pure Vision LEDs and reversing camera.'
        ],
        de: [
          'Das 2020er Phase-2-Facelift wertete den Alltag stark auf: Statt trägem R-Link 2 arbeiten nun schnelles 9,3"-Easy Link und echte Klima-Drehregler.',
          'Intens, Techno und Bose treffen den Sweetspot — magere Life-Modelle ohne LED-Licht und Kamera lohnen den geringen Abschlag selten.'
        ],
        ru: [
          'Рестайлинг Phase 2 в 2020 году кардинально улучшил эргономику: быстрая 9,3" Easy Link и физические крутилки климата вместо старой R-Link 2.',
          'Оптимальны версии Intens, Techno и Bose — пустые базовые Life без светодиодных фар и камеры брать не стоит.'
        ]
      },
      cabinByPowertrain: {
        petrol: {
          en: '1.3 TCe and 1.6 SCe idle smoothly and quietly; GT 205 adds synthetic Multi-Sense cabin exhaust sound in Sport mode.',
          de: '1.3 TCe und 1.6 SCe laufen im Alltag ruhig und vibrationsarm; der GT 205 ergänzt im Sport-Modus kernigen Multi-Sense-Klang.',
          ru: 'Моторы 1.3 TCe и 1.6 SCe работают тихо и ровно; в версии GT 205 режим Sport добавляет синтезированный звук в динамики.'
        },
        hybrid: {
          en: 'Glides silently in city EV mode up to 50 km; depleted battery causes noticeable high-rev drone under hard motorway acceleration.',
          de: 'Im Stadt-E-Betrieb bis zu 50 km flüsterleise; bei leerem Akku dreht der 1.6er unter Last auf der Autobahn hörbar hoch.',
          ru: 'До 50 км едет в полной тишине на токе; при разряженной батарее на трассе ощутим ровный гул раскрученного 1.6.'
        },
        diesel: {
          en: 'Well-damped 1.5 dCi / Blue dCi engine note at motorway cruise; cold mornings reveal audible diesel clatter at idle.',
          de: 'Auf der Autobahn angenehm leiser 1.5 dCi / Blue dCi; im kalten Leerlauf bleibt das typische Diesel-Nageln hörbar.',
          ru: 'На трассе 1.5 dCi / Blue dCi хорошо заглушен, но на холодном запуске дизельный звук отчётливо слышен.'
        }
      },
      faceliftUpgrades: {
        en: [
          '2020 Phase 2 Facelift Exterior: Full Pure Vision LED headlamps even on lower trims, revised chrome-accented front bumper, sweeping sequential rear LED indicators, and illuminated door handles.',
          '2020 Cabin & Tech Overhaul: Fast 9.3" Easy Link portrait screen (native Apple CarPlay / Android Auto), 10.2" full-digital driver display, physical rotary climate dials, and frameless auto-dimming mirror.',
          '2020–2024 Powertrains & ADAS: Replaced GT-Line with R.S. Line styling, launched 1.6 E-Tech PHEV (160 HP), streamlined lineup around 1.3 TCe & 1.5 Blue dCi, and added Level-2 Motorway & Traffic Jam Assist.'
        ],
        de: [
          '2020 Phase-2-Facelift Optik: Voll-LED-Pure-Vision-Scheinwerfer bereits ab niedrigeren Linien, verfeinerte Frontschürze mit Chrom-Spangen, dynamische LED-Heckblinker und beleuchtete Türgriffe.',
          '2020 Cockpit & Bedienung: Schnelles 9,3"-Easy-Link-Display (CarPlay / Android Auto), volldigitales 10,2"-Kombiinstrument, echte Klima-Drehregler und rahmenloser Innenspiegel.',
          '2020–2024 Antriebe & Assistenz: R.S. Line ersetzt GT-Line, Start des 1.6 E-Tech PHEV (160 PS), Fokus auf 1.3 TCe & 1.5 Blue dCi sowie Level-2-Autobahn-/Stauassistent.'
        ],
        ru: [
          'Рестайлинг 2020 (Phase 2) внешне: Полностью диодные фары Pure Vision, обновлённый бампер с хромированными вставками, «бегущие» задние поворотники и подсветка дверных ручек.',
          'Салон и мультимедиа 2020+: Быстрый экран 9,3" Easy Link с Apple CarPlay / Android Auto, цифровая приборка 10,2", физические крутилки климата и безрамочное зеркало.',
          'Моторы и ассистенты 2020–2024: R.S. Line сменила GT-Line, вышел плагин-гибрид 1.6 E-Tech (160 л.с.), линейка сузилась до надёжных 1.3 TCe и 1.5 Blue dCi с автопилотом 2 уровня.'
        ]
      }
    }
  }
});
