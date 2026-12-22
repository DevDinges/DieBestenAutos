// AutoDuel Vehicle Data — seat-leon-5f
registerAutoDuelVehicle({
  roster: {
    id: 'seat-leon-5f',
    number: '25',
    carType: 'hatchback',
    gridOrder: 25,
    gridLabel: 'SEAT Leon (5F)',
    yearMake: '2012-2020 SEAT',
    shortTitle: 'LEON (5F)',
    fullName: '2012-2020 SEAT Leon III (5F)',
    rarityClass: 'rarity-dependable',
    rarityLabel: { en: 'SHARP MQB VALUE', de: 'SPORTLICHER MQB-TIPP', ru: 'ВЫГОДНЫЙ MQB-ХЭТЧ' },
    drivetrain: 'FWD',
    image: 'assets/seat-leon-5f.webp',
    defaultEngineId: '1.4-tsi-150',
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
      electronicsRisk: '@elecLowMod',
      rideTuning: { en: 'Taut & Balanced MQB Chassis', de: 'Straff-ausgewogenes MQB-Fahrwerk', ru: 'Упругое и собранное шасси MQB' },
      highwayNoise: { en: '~68.0 dB · Crisp Cruiser', de: '~68,0 dB · Angenehm ruhig', ru: '~68,0 дБ · Умеренно тихий' },
      cabinMaterials: { en: 'Soft-Touch Upper Dash · Driver-Angled', de: 'Soft-Touch-Armatur · Fahrerorientiert', ru: 'Мягкий верх панели · Развёрнут к водителю' },
      controls: '@physButtons',
      turningCircle: '10.2 m',
      visibility: { en: 'Clean Front · Angled C-Pillars', de: 'Gute Frontsicht · Schräge C-Säulen', ru: 'Хороший обзор вперёд · Скошенные стойки C' },
      euroNcap: '★★★★★ (2012)',
      safetyTech: { en: '✓ ESP · ✓ 7 Airbags · ✓ Multi-Collision Brake', de: '✓ ESP · ✓ 7 Airbags · ✓ Multikollisionsbremse', ru: '✓ ESP · ✓ 7 подушек · ✓ Тормоз при ДТП' },
      rearRoom: { en: 'Good Adult Legroom · Raised Center Tunnel', de: 'Guter Fond-Knieraum · Hoher Mitteltunnel', ru: 'Удобно сзади · Высокий центральный тоннель' },
      isofixEntry: { en: '✓ 2× ISOFIX · Wide Rear Doors', de: '✓ 2× ISOFIX · Weiter Türausschnitt', ru: '✓ 2× ISOFIX · Широкий дверной проём' },
      bootVolume: '380 L / 1,210 L',
      seatUtility: { en: '60/40 Split-Fold (Small Step)', de: '60/40 klappbar (leichte Stufe)', ru: 'Спинка 60/40 (небольшая ступенька)' },
      payloadRoof: '510 kg · 75 kg Roof',
      driveline: 'FWD · XDS Brake-Vectoring',
      chassisFeel: { en: 'Agile Front End · Sharp Turn-In', de: 'Agiles Einlenken · Präzise Lenkung', ru: 'Острый отклик руля · Лёгкий передок' },
      tractionDiff: 'FWD · XDS Electronic',
      braking1000: '~35.1 m',
      brakeSetup: '@discs4',
      valueRetention: '@retHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'VW MQ200 / MQ250 / MQ350 Synchronized Manual', de: 'VW MQ200 / MQ250 / MQ350 Schaltgetriebe', ru: 'МКПП VW MQ200 / MQ250 / MQ350' } },
            { k: 'gearsStages', v: { en: '5 or 6 Forward + Reverse', de: '5 oder 6 Vorwärts + Rückwärts', ru: '5 или 6 вперёд + задняя' } },
            { k: 'fluidService', v: { en: 'G 052 512 / 75W Gear Oil (~100,000–120,000 km)', de: 'G 052 512 / 75W Getriebeöl (~100.000–120.000 km)', ru: 'Масло G 052 512 / 75W (~100–120 тыс. км)' } }
          ],
          note: {
            en: 'Crisp, light VW Group manual shifting; high-torque diesels and 190+ HP variants use reinforced MQ350 / wet-clutch hardware.',
            de: 'Präzise, leichtgängige VW-Konzern-Schaltung; starke Diesel und 190-PS-Versionen nutzen robuste MQ350- oder Nasskupplungstechnik.',
            ru: 'Чёткая и лёгкая механика концерна VAG; мощные дизели и версии от 190 л.с. оснащаются усиленным MQ350 или мокрым DSG.'
          }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspTorsionBeam' },
      electronicsReliability: {
        starterAlternator: '@starterStandard12v',
        electronicsRisk: {
          specs: [
            { k: 'elecArch', v: { en: 'MIB1 (2012–15) / MIB2 8" Touch + Full Link (2016+)', de: 'MIB1 (2012–15) / MIB2 8"-Touch + Full Link (ab 2016)', ru: 'MIB1 (2012–15) / MIB2 8" + Full Link (с 2016)' } },
            { k: 'powerSteering', v: { en: 'Rack-Mounted Electric Assist (EPS)', de: 'Elektromechanische Servolenkung (EPS)', ru: 'Электроусилитель руля (EPS)' } },
            { k: 'highRiskModules', v: { en: 'Touchscreen Digitizer · Door Lock Latches · Electric Handbrake (2017+)', de: 'Touchscreen-Digitizer · Türschloss-Stellmotoren · Elektr. Parkbremse (ab 2017)', ru: 'Сенсор экрана · Замки дверей · Электроручник (с 2017)' } }
          ],
          note: {
            en: '2016+ MIB2 infotainment with physical shortcut knobs and Full Link CarPlay/Android Auto is much snappier; inspect all touchscreen corners for dead zones.',
            de: 'MIB2 ab 2016 mit Full Link (CarPlay/Android Auto) reagiert deutlich flotter; auf den 2017er Facelifts ersetzt zudem die E-Parkbremse den Handbremshebel.',
            ru: 'С 2016 года система MIB2 с Full Link (CarPlay/Android Auto) стала заметно быстрее; проверьте отклик сенсора во всех углах экрана.'
          }
        }
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            { k: 'damperSetup', v: { en: 'MacPherson Front / Torsion Beam (<180 HP) · Multi-Link (≥180 HP)', de: 'McPherson vorn / Verbundlenker (<180 PS) · Mehrlenker (≥180 PS)', ru: 'McPherson спереди / балка (<180 л.с.) · Многорычажка (≥180 л.с.)' } },
            { k: 'seatSupport', v: { en: 'Well-Bolstered Xcellence & FR Sport Seats · Upright Seating', de: 'Gut geformte Xcellence- & FR-Sportsitze · Klare Sitzposition', ru: 'Удобные кресла Xcellence и FR с боковой поддержкой' } }
          ],
          note: {
            en: 'Tuned slightly tauter and lighter than a Golf VII; Xcellence prioritizes daily suppleness while FR trims stiffen springs and add 17–18" alloys.',
            de: 'Etwas straffer und agiler abgestimmt als ein Golf VII; Xcellence fährt spürbar sanfter als die härteren FR-Sportfedern.',
            ru: 'Настроен чуть плотнее и острее, чем Golf VII; Xcellence ориентирован на комфорт, а FR — на плотную управляемость.'
          }
        },
        highwayNoise: {
          specs: [
            { k: 'cabinNoise130', v: { en: '~68.0 dB(A) at 130 km/h (Audible Road Roar on 18")', de: '~68,0 dB(A) bei 130 km/h (auf 18" etwas lauter)', ru: '~68,0 дБ(А) при 130 км/ч (чуть громче шины на 18")' } },
            { k: 'acousticGlass', v: { en: 'Standard Glass · Less Firewall Insulation than Golf VII', de: 'Standard-Verglasung · Weniger Dämmung als Golf VII', ru: 'Обычное остекление · Чуть меньше шумоизоляции, чем в Golf VII' } }
          ],
          note: {
            en: 'Quiet enough for regular motorway travel on 16–17" tyres, though wind and tyre roar sit ~0.5 dB above VW Golf VII.',
            de: 'Auf 16–17"-Rädern angenehm reisetauglich; Abroll- und Windgeräusche liegen allerdings knapp 0,5 dB über dem Golf VII.',
            ru: 'Комфортен для трассы на дисках 16–17", хотя по шумоизоляции арок и ветра чуть уступает VW Golf VII.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Soft-Touch Upper Dash · Hard Lower Door Cards (Pre-FL Matte, FL Gloss)', de: 'Soft-Touch-Armatur oben · Hartplastik unten', ru: 'Мягкий верх торпедо · Жёсткий низ дверей' } },
            { k: 'buildFit', v: { en: 'Crisp Driver-Angled Center Console · Durable Seats', de: 'Fahrerorientierte Mittelkonsole · Strapazierfähige Bezüge', ru: 'Развёрнутая к водителю консоль · Износостойкая обивка' } }
          ],
          note: {
            en: 'Clean minimalist ergonomics with genuine climate knobs; lower door pockets lack Golf VII felt lining and pre-2017 plastics feel simpler.',
            de: 'Klare Ergonomie mit echten Klima-Drehreglern; untere Türfächer ohne Filzauskleidung wie beim Golf VII.',
            ru: 'Понятная эргономика с физическими крутилками климата; карманы дверей без ворса, а нижний пластик проще, чем в Golf VII.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '10.2 m' },
            { k: 'bodyDimensions', v: '4,282 × 1,816 mm' }
          ],
          note: {
            en: 'Sharp 10.2 m turning circle and light steering make urban U-turns and tight city parking bays effortless.',
            de: 'Handlicher 10,2-m-Wendekreis und direkte Lenkung machen enge Innenstadt-Parklücken zum Kinderspiel.',
            ru: 'Короткий радиус разворота (10,2 м) и лёгкий руль упрощают манёвры на тесных парковках.'
          }
        },
        visibility: {
          specs: [
            { k: 'sightlines', v: { en: 'Crisp Forward View · Tapered C-Pillars Restrict Over-Shoulder View', de: 'Gute Sicht nach vorn · Schräge C-Säulen kosten Schulterblick', ru: 'Хороший обзор вперёд · Широкая стойка C скрадывает обзор назад' } },
            { k: 'parkingAids', v: { en: 'Rear PDC Standard Style+ · Front/Rear PDC + Camera Opt.', de: 'PDC hinten ab Style · Kamera & PDC vorn optional', ru: 'Задний парктроник с Style · Передний и камера опция' } }
          ],
          note: {
            en: 'Clean A-pillars aid corner placement, while the wedge-shaped rear quarter rewards cars fitted with rear parking sensors or camera.',
            de: 'Schlanke A-Säulen geben klare Kurvensicht; hinten lohnen sich Parksensoren oder eine Rückfahrkamera.',
            ru: 'Тонкие передние стойки удобны в поворотах, а для парковки задом полезны парктроники или камера.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2012)' },
            { k: 'ncapBreakdown', v: { en: '94% Adult · 92% Child · 70% Pedestrian', de: '94 % Erwachsene · 92 % Kinder · 70 % Fußgänger', ru: '94% Взрослые · 92% Дети · 70% Пешеходы' } },
            { k: 'airbagsCount', v: { en: '7 Airbags (incl. Driver Knee Airbag)', de: '7 Airbags (inkl. Fahrer-Knieairbag)', ru: '7 подушек (вкл. коленную водителя)' } }
          ],
          note: {
            en: 'Strong 5-star MQB safety cell with Multi-Collision Brake and 92% child protection score.',
            de: 'Starke 5-Sterne-MQB-Sicherheitszelle mit Multikollisionsbremse und 92 % Kindersicherheit.',
            ru: 'Крепкий 5-звёздочный кузов MQB с системой предотвращения вторичных столкновений и 92% защиты детей.'
          }
        },
        safetyTech: {
          specs: [
            { k: 'activeAssists', v: { en: '✓ ESP · ✓ Multi-Collision Brake · ✓ Front Assist AEB (2017+)', de: '✓ ESP · ✓ Multikollisionsbremse · ✓ Front Assist (ab 2017)', ru: '✓ ESP · ✓ Тормоз при ДТП · ✓ Front Assist (с 2017)' } }
          ],
          note: {
            en: '2017+ Facelift introduced Front Assist city emergency braking, traffic-jam assist, and sharp Full LED headlights.',
            de: 'Ab dem Facelift 2017 waren Front Assist Notbremsassistent, Stauassistent und stärkere Voll-LED-Scheinwerfer verfügbar.',
            ru: 'С рестайлингом 2017 года появились автоторможение Front Assist, ассистент пробок и яркие фары Full LED.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,636 mm' },
            { k: 'rearLegHead', v: { en: 'Comfortable for Adults up to ~1.85 m', de: 'Bequem für Erwachsene bis ca. 1,85 m', ru: 'Комфортно для взрослых до ~1,85 м' } }
          ],
          note: {
            en: 'Solid MQB rear knee room for two adults; high center exhaust tunnel limits the middle perch for longer trips.',
            de: 'Ordentlicher Knieraum für zwei Erwachsene hinten; der hohe Mitteltunnel stört nur bei voller Fünfer-Besetzung.',
            ru: 'Достаточно места для ног двоих взрослых сзади; высокий тоннель мешает лишь третьему пассажиру по центру.'
          }
        },
        isofixEntry: {
          specs: [
            { k: 'isofixAccess', v: { en: '✓ 2× Outer ISOFIX · Good Rear Door Aperture', de: '✓ 2× ISOFIX außen · Praktischer Türeinstieg', ru: '✓ 2× ISOFIX по краям · Удобный проём' } }
          ],
          note: {
            en: 'Outer ISOFIX anchors sit under tidy plastic caps, making rear child seats quick to click in.',
            de: 'Gut erreichbare ISOFIX-Bügel mit sauberen Abdeckkappen erleichtern den Kindersitzeinbau.',
            ru: 'Крепления ISOFIX под аккуратными заглушками облегчают установку детских кресел.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [
            { k: 'bootUpDown', v: '380 L / 1,210 L' },
            { k: 'loadSill', v: { en: '~700 mm Lip · Deep Fixed Floor', de: '~700 mm Ladekante · Tiefer Ladeboden', ru: 'Порог ~700 мм · Глубокий багажник' } }
          ],
          note: {
            en: 'Matches VW Golf VII with a useful 380 L square bay, though loading sill height sits slightly higher and folded seats leave a small step.',
            de: 'Mit 380 L so groß wie der Golf VII, jedoch mit etwas höherer Ladekante und kleiner Stufe bei umgeklappter Bank.',
            ru: 'Объём 380 л на уровне Golf VII, но погрузочная высота чуть выше и при сложении остаётся небольшая ступенька.'
          }
        },
        seatUtility: {
          specs: [
            { k: 'foldingMech', v: { en: '60/40 Split-Fold · Ski Pass-Through Opt.', de: '60/40 umklappbar · Durchladefunktion optional', ru: 'Спинка 60/40 · Опц. лючок для лыж' } }
          ],
          note: {
            en: 'Practical 60/40 folding backrest clears 1,210 L total volume (CNG TGI models trim boot to 275 L due to underfloor tanks).',
            de: 'Praktische 60/40-Rückbank schafft bis zu 1.210 L Stauraum (CNG-TGI schrumpft durch Gastanks auf 275 L).',
            ru: 'Складная спинка 60/40 открывает до 1 210 л (в газовых версиях TGI багажник уменьшен до 275 л).'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '~510 kg' },
            { k: 'roofLoad', v: '75 kg' }
          ],
          note: {
            en: 'Competent ~510 kg payload and 1,100–1,600 kg braked trailer ratings across petrol and diesel trims.',
            de: 'Solide ~510 kg Zuladung sowie 1.100–1.600 kg Anhängelast je nach Motorisierung.',
            ru: 'Хорошая грузоподъёмность ~510 кг и допуск на прицеп 1 100–1 600 кг.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [
            { k: 'kerbWeight', v: '1,188–1,395 kg' },
            { k: 'handlingChar', v: { en: 'Taut, Agile MQB Tuning · Electronic XDS', de: 'Agiles MQB-Fahrwerk · Elektronische Sperre XDS', ru: 'Азартная настройка MQB · Имитация XDS' } },
            { k: 'tyreSizes', v: '195/65 R15 · 205/55 R16 · 225/45 R17 · 225/40 R18' }
          ],
          note: {
            en: 'Lighter kerb weight and sharper turn-in calibration give the Leon 5F noticeably livelier front-end bite than a standard Golf VII.',
            de: 'Dank geringerem Leergewicht und strafferer Vorderachse lenkt der Leon 5F spürbar agiler ein als ein Standard-Golf VII.',
            ru: 'За счёт меньшего веса и более острой настройки руля Leon 5F охотнее заныривает в повороты, чем базовый Golf VII.'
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
        leonMqbSportyValue: {
          en: 'You want Golf VII engineering for less: Identical MQB engines and 380 L boot with sharper looks and lower used pricing.',
          de: 'Du willst Golf-VII-Technik günstiger: Gleiche MQB-Motoren und 380-L-Kofferraum im schnittigeren Kleid zum faireren Preis.',
          ru: 'Ты хочешь технику Golf VII дешевле: те же моторы MQB и багажник 380 л в более ярком кузове.'
        },
        leonTsiMidSweetSpot: {
          en: 'You want the all-round sweet spot: 1.4 TSI (125/150 HP) or 1.5 TSI EVO blends punch, reliability, and low MPG.',
          de: 'Du suchst den besten Allrounder: 1.4 TSI (125/150 PS) oder 1.5 TSI EVO verbinden Tempo, Haltbarkeit und Sparverbrauch.',
          ru: 'Ты ищешь оптимальный баланс: 1.4 TSI (125/150) или 1.5 TSI EVO сочетают динамику, ресурс и скромный расход.'
        },
        leonDryDsgCheck: {
          en: 'You pick a stop-and-go city automatic blindly: Warm-test the DQ200 7-speed dry DSG on all ≤250 Nm engines before buying.',
          de: 'Du kaufst einen Stadt-Automaten ungetestet: Das trockene 7-Gang-DSG (DQ200 bis 250 Nm) warm auf Anfahrruckeln prüfen.',
          ru: 'Ты берёшь автомат для пробок без проверки: сухой 7-DSG (DQ200 до 250 Н·м) нужно тщательно тестировать на прогретой машине.'
        },
        leonSmallLoad: {
          en: 'You cruise 4-up at 150+ km/h often: Entry 86–115 HP engines run out of motorway overtaking punch once loaded.',
          de: 'Du fährst oft vollbeladen über 150 km/h: Den Basis-TSI mit 86–115 PS fehlen bei Last spürbar Überholreserven.',
          ru: 'Ты часто ездишь с полной загрузкой быстрее 150 км/ч: младшим 86–115 л.с. заметно не хватает запаса на обгонах.'
        },
        leonWaterPumpWatch: {
          en: 'You skip underbonnet cooling checks: EA211/EA888 thermostat housings and TDI switchable water pumps commonly seep at 90–145k km.',
          de: 'Du übersiehst die Kühlung beim Kauf: Wasserpumpen-/Thermostatmodule schwitzen bei 90–145 Tkm typischerweise.',
          ru: 'Ты не проверяешь систему охлаждения: корпуса помп на бензиновых и дизельных моторах часто подтекают к 90–145 тыс. км.'
        },
        leonTorsionFirm: {
          en: 'You prioritize pillow-soft rear damping: Sub-180 HP Leons fit a torsion-beam rear axle and lower door plastics than Golf VII.',
          de: 'Du willst maximalen Abrollkomfort: Unter 180 PS nutzt der Leon eine Verbundlenkerachse und schlichtere Türverkleidungen als der Golf.',
          ru: 'Ты ждёшь мягкой подвески уровня Golf: до 180 л.с. у Leon сзади балка и более простой пластик дверей.'
        },
        leonFrSharpHandling: {
          en: 'You love crisp B-road handling: 180–190 HP petrols & 184 HP diesel unlock multi-link rear suspension and bigger 312mm FR brakes.',
          de: 'Du liebst knackiges Kurvenverhalten: 180–190-PS-TSI und 184-PS-TDI bringen echte Mehrlenkerachse und 312-mm-Bremsen mit.',
          ru: 'Ты ценишь острую управляемость: версии 180–190 л.с. (и 184 TDI) получают многорычажку сзади и тормоза 312 мм.'
        },
        leonCngStations: {
          en: 'You have reliable local CNG stations: Bivalent TGI slashes per-km fuel bills below diesel levels.',
          de: 'Du hast CNG-Zapfsäulen am Arbeitsweg: TGI drückt die Kraftstoffkosten unter das Niveau eines Diesels.',
          ru: 'У тебя рядом есть метановые АГНКС: газовый TGI обходится на километр дешевле дизеля.'
        },
        leonCngBoot: {
          en: 'You haul bulky strollers or luggage: Underfloor CNG tanks cut Leon TGI boot space down to 275 L.',
          de: 'Du brauchst den vollen Kofferraum: Gastanks schrumpfen das Kofferraumvolumen im TGI auf 275 L.',
          ru: 'Тебе нужен большой багажник: подпольные баллоны CNG урезают отсек до 275 литров.'
        },
        leonFullLedValue: {
          en: 'You want modern tech & crisp styling: 2017+ facelift Xcellence and FR trims deliver Full LED lamps, CarPlay, and great ergonomics.',
          de: 'Du suchst moderne Technik & scharfes Design: Facelift-Modelle ab 2017 glänzen mit Voll-LED, CarPlay und klarer Bedienung.',
          ru: 'Тебе важен современный свет и мультимедиа: рестайлинг 2017+ радует фарами Full LED, CarPlay и понятной эргономикой.'
        },
        leonFrFirmCosts: {
          en: 'You prefer soft ride & base-spec upkeep: FR sport suspension, 18" tyres, and higher insurance cost more than Style trims.',
          de: 'Du willst maximalen Komfort & Basiskosten: FR-Sportfahrwerk, 18"-Reifen und höhere Versicherung kosten spürbar mehr als beim Style.',
          ru: 'Тебе нужен мягкий ход и минимум трат: подвеска FR, шины 18" и страховка обходятся дороже комплектации Style.'
        }
      }
    },

    buyerFitGroups: {
      'tsi-small': {
        summary: {
          en: 'Light, frugal belt-driven EA211 petrol Leon 5F — sharper to steer and cheaper to buy than an equivalent Golf VII.',
          de: 'Leichter, sparsamer Zahnriemen-Leon (EA211) — agiler zu lenken und spürbar günstiger als ein vergleichbarer Golf VII.',
          ru: 'Лёгкий и экономичный ременной Leon 5F — острее рулится и заметно выгоднее на вторичке, чем Golf VII.'
        },
        ideal: ['leonMqbSportyValue', 'leonFullLedValue', 'globalPetrolCityZones'],
        skip: ['leonSmallLoad', 'leonDryDsgCheck', 'leonWaterPumpWatch']
      },
      'tsi-mid': {
        summary: {
          en: 'The definitive used SEAT Leon III: punchy belt-driven 1.4 TSI with smooth 6-speed shifting and strong real-world economy.',
          de: 'Der beste Gebraucht-Leon III: kräftiger Zahnriemen-1.4-TSI mit sauberem 6-Gang-Getriebe und niedrigem Alltagskonsum.',
          ru: 'Золотая середина линейки Leon III: тяговитый ременной 1.4 TSI с чёткой 6-МКПП и скромным расходом.'
        },
        ideal: ['leonTsiMidSweetSpot', 'leonMqbSportyValue', 'leonFullLedValue', 'globalPetrolCityZones'],
        skip: ['leonDryDsgCheck', 'leonWaterPumpWatch', 'leonTorsionFirm']
      },
      'tsi-evo': {
        summary: {
          en: 'Late-facelift 2018–2020 Miller-cycle 1.5 TSI EVO pairing modern cabin tech and clean Euro 6d-TEMP emissions with crisp punch.',
          de: 'Spätes 2018–2020er Facelift mit modernem 1.5 TSI EVO, sauberem Euro 6d-TEMP und aktueller Ausstattung.',
          ru: 'Свежий рестайлинг 2018–2020 с мотором 1.5 TSI EVO, нормами Euro 6d-TEMP и современным оснащением.'
        },
        ideal: ['leonTsiMidSweetSpot', 'leonFullLedValue', 'leonMqbSportyValue', 'globalPetrolCityZones'],
        skip: ['leonDryDsgCheck', 'leonWaterPumpWatch', 'leonTorsionFirm']
      },
      'tgi-cng': {
        summary: {
          en: 'Bivalent CNG + petrol commuter offering rock-bottom per-km costs where natural-gas refueling is convenient.',
          de: 'Bivalenter Erdgas-Leon (CNG + Benzin) für Minimal-Spritkosten bei vorhandener Tank-Infrastruktur.',
          ru: 'Бивалентный метановый Leon (CNG + бензин) для минимальных расходов на топливо при наличии АГНКС.'
        },
        ideal: ['leonCngStations', 'leonMqbSportyValue', 'globalPetrolCityZones'],
        skip: ['leonCngBoot', 'leonDryDsgCheck', 'leonWaterPumpWatch']
      },
      'tsi-fr': {
        summary: {
          en: 'Warm-hatch 180–190 HP petrol Leon unlocking multi-link rear suspension and 312mm FR brakes without Cupra running costs.',
          de: 'Dynamischer 180–190-PS-Leon mit echter Mehrlenker-Hinterachse und 312-mm-Bremse ohne hohe Cupra-Unterhaltskosten.',
          ru: 'Бодрый тёплый хэтч 180–190 л.с. с задней многорычажкой и тормозами 312 мм без переплаты за содержание Cupra.'
        },
        ideal: ['leonFrSharpHandling', 'leonFullLedValue', 'leonMqbSportyValue', 'globalPetrolCityZones'],
        skip: ['leonWaterPumpWatch', 'leonDryDsgCheck', 'leonFrFirmCosts']
      },
      'tdi-16': {
        summary: {
          en: 'Ultra-frugal 1.6 TDI EA288 built for long motorway commutes and 1,000+ km tank range at accessible prices.',
          de: 'Sehr sparsamer 1.6 TDI (EA288) Langstrecken-Pendler mit über 1.000 km Reichweite zum fairen Gebrauchtpreis.',
          ru: 'Экономичный 1.6 TDI EA288 для частых трассовых поездок и запаса хода 1 000+ км за разумные деньги.'
        },
        ideal: ['globalDieselLongRange', 'leonMqbSportyValue', 'leonFullLedValue'],
        skip: ['globalDieselShortTripRisk', 'leonDryDsgCheck', 'leonWaterPumpWatch']
      },
      'tdi-20': {
        summary: {
          en: 'Autobahn workhorse pairing 340 Nm 2.0 TDI durability with heavy-duty MQ350 manual or wet-clutch 6-/7-DSG.',
          de: 'Autobahn-Dauerläufer mit durchzugsstarkem 340-Nm-2.0-TDI samt robustem MQ350-Schalt- oder Nass-DSG-Getriebe.',
          ru: 'Надёжный трассовый 2.0 TDI (340 Н·м) с усиленной 6-МКПП MQ350 или долговечным мокрым 6-/7-DSG.'
        },
        ideal: ['globalDieselLongRange', 'leonMqbSportyValue', 'leonFullLedValue'],
        skip: ['globalDieselShortTripRisk', 'leonWaterPumpWatch', 'leonTorsionFirm']
      },
      'tdi-fr': {
        summary: {
          en: 'Golf GTD rival in sharper clothes: 380 Nm 184 HP 2.0 TDI with multi-link rear axle, wet 6-DSG option, and 312mm FR brakes.',
          de: 'Golf-GTD-Technik im schärferen Look: 380 Nm starker 184-PS-TDI samt Mehrlenkerachse, Nass-6-DSG und 312-mm-Bremse.',
          ru: 'Альтернатива VW Golf GTD: 184-сильный дизель (380 Н·м) с многорычажкой, мокрым 6-DSG и тормозами 312 мм.'
        },
        ideal: ['leonFrSharpHandling', 'globalDieselLongRange', 'leonMqbSportyValue', 'leonFullLedValue'],
        skip: ['globalDieselShortTripRisk', 'leonWaterPumpWatch', 'leonFrFirmCosts']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized MQB Shell — Check Rear Beam/Subframe & Door Seals',
          strengths: [
            'Hot-dip galvanized MQB body panels resist structural rust just as well as VW Golf VII.',
            'Lower kerb weight and clean underbody aero shields protect fuel and brake lines.'
          ],
          watchouts: [
            'Surface rust can form on rear axle beams/subframes and stone-chipped sill lips in winter-salt regions.',
            'Early cars can develop door-card rattles and minor footwell moisture if speaker seals dry out.'
          ],
          beforeYouBuy: [
            'Inspect rear axle beam, sill seams, and boot-floor spare-wheel well for rust or moisture.',
            'Check rear door seals after heavy rain and verify even panel gaps around the tailgate.'
          ]
        },
        de: {
          headline: 'Verzinkte MQB-Karosserie — Hinterachse & Türdichtungen prüfen',
          strengths: [
            'Vollverzinkte MQB-Karosserie bietet genauso guten Korrosionsschutz wie der VW Golf VII.',
            'Unterbodenverkleidungen schützen Brems- und Kraftstoffleitungen wirksam vor Streusalz.'
          ],
          watchouts: [
            'Flugrost an Hinterachskörper/Achsträger und Steinschlag an Schwellerkanten bei Winterfahrzeugen.',
            'Bei frühen Jahrgängen können Lautsprecherdichtungen in den Türen schwitzen und Türverkleidungen knarzen.'
          ],
          beforeYouBuy: [
            'Hinterachse, Schwellerkanten und Reserveradmulde mit Taschenlampe auf Rost oder Feuchtigkeit prüfen.',
            'Fußräume nach Regen auf Trockenheit und Heckklappen-Spaltmaße kontrollieren.'
          ]
        },
        ru: {
          headline: 'Оцинкованный кузов MQB — осмотрите заднюю балку и уплотнители',
          strengths: [
            'Горячая оцинковка кузова MQB защищает от сквозной коррозии на уровне VW Golf VII.',
            'Пластиковые щитки днища хорошо закрывают магистрали от зимних реагентов.'
          ],
          watchouts: [
            'На зимних авто появляется налёт ржавчины на задней балке/подрамнике и сколы на кромках порогов.',
            'На ранних машинах встречаются сверчки дверных карт и влага у уплотнителей динамиков.'
          ],
          beforeYouBuy: [
            'Осмотрите заднюю балку/подрамник, кромки порогов и нишу запаски на ржавчину и влагу.',
            'Проверьте ковры после дождя на сухость и ровность зазоров крышки багажника.'
          ]
        }
      },
      buildQualityRustFr: {
        en: {
          headline: 'Galvanized MQB Shell + Multi-Link Rear — Inspect Subframe & Bushes',
          strengths: [
            '180–190 HP and 184 TDI Leon models gain the stiffer independent multi-link rear axle.',
            'Hot-dip galvanized MQB shell holds up cleanly against structural body rust.'
          ],
          watchouts: [
            'Extra rear multi-link bushes and camber bolts add alignment upkeep past 120,000 km.',
            '18" low-profile wheels transmit sharp impacts to front strut top mounts and wishbone bushes.'
          ],
          beforeYouBuy: [
            'Check rear multi-link control arms for surface rust or seized alignment cam bolts.',
            'Listen over speed bumps for front strut-mount knocks and inspect inner tyre shoulder wear.'
          ]
        },
        de: {
          headline: 'Verzinkte MQB-Zelle + Mehrlenkerachse — Achslager & Domlager prüfen',
          strengths: [
            'Ab 180 PS (und beim 184-PS-TDI) ist die präzisere Mehrlenker-Hinterachse an Bord.',
            'Vollverzinkte Karosserie schützt dauerhaft vor Durchrostung.'
          ],
          watchouts: [
            'Zusätzliche Mehrlenker-Buchsen und Exzenterschrauben erfordern ab 120 Tkm Achs-Pflege.',
            'Große 18"-Räder belasten Domlager und vordere Querlenkerbuchsen auf schlechten Straßen stärker.'
          ],
          beforeYouBuy: [
            'Hinteren Mehrlenker-Achsträger auf Rost und feste Spureinstellschrauben begutachten.',
            'Auf Bodenwellen auf Poltern der Domlager und gleichmäßiges Reifenprofil achten.'
          ]
        },
        ru: {
          headline: 'Оцинкованный MQB + многорычажка — проверьте задний подрамник',
          strengths: [
            'Версии 180–190 л.с. и 2.0 TDI 184 получают независимую заднюю многорычажную подвеску.',
            'Оцинкованный кузов MQB отлично сопротивляется коррозии.'
          ],
          watchouts: [
            'Развальные болты и сайлентблоки многорычажки требуют ревизии после 120 тыс. км.',
            'Низкопрофильные 18" шины быстрее нагружают передние опоры стоек и сайлентблоки.'
          ],
          beforeYouBuy: [
            'Осмотрите задний подрамник многорычажки на коррозию и закисшие развальные болты.',
            'Прокатитесь по неровностям, послушав опоры стоек и проверив износ кромок шин.'
          ]
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Clean MQB Electrics — Test MIB Touchscreen, Door Locks & LEDs',
          strengths: [
            'Shared VW Group MQB sensors and modules keep diagnostics fast and parts affordable everywhere.',
            '2016+ MIB2 infotainment and 2017+ electric handbrake improved daily convenience markedly.'
          ],
          watchouts: [
            'MIB1/MIB2 touchscreens can develop dead touch strips or phantom inputs with age.',
            'Door-lock actuators, heated mirror elements, and early rear LED clusters occasionally fail.'
          ],
          beforeYouBuy: [
            'Tap across all corners of the touchscreen, toggle Full Link/Bluetooth, and test every window switch.',
            'Check all Full LED headlamp/taillight segments and verify the 2017+ electric handbrake releases cleanly.'
          ]
        },
        de: {
          headline: 'Solide MQB-Elektrik — Touchscreen, Türschlösser & LED-Licht testen',
          strengths: [
            'VW-Konzern-Baukasten sichert schnelle Diagnose und bezahlbare Ersatzmodule in jeder freien Werkstatt.',
            'MIB2 (ab 2016) samt Full Link und 2017er E-Parkbremse steigern die Alltagstauglichkeit deutlich.'
          ],
          watchouts: [
            'MIB1/MIB2-Displays entwickeln vereinzelt tote Touch-Zonen oder Ghost-Touches.',
            'Türschloss-Mikroschalter, Spiegelheizungen und einzelne Rückleuchten-LEDs altern nach 7–10 Jahren.'
          ],
          beforeYouBuy: [
            'Alle Display-Ecken, Full Link/Bluetooth und sämtliche Fensterheber sowie Zentralverriegelung testen.',
            'Voll-LED-Scheinwerfer, Rückleuchten und die elektronische Parkbremse (ab 2017) durchprüfen.'
          ]
        },
        ru: {
          headline: 'Надёжная электрика MQB — проверьте экран MIB, замки и LED-оптику',
          strengths: [
            'Унифицированные модули VAG MQB легко диагностируются и недорого ремонтируются.',
            'Мультимедиа MIB2 (с 2016) с Full Link и электроручник (с 2017) заметно удобнее ранних авто.'
          ],
          watchouts: [
            'Экраны MIB1/MIB2 иногда страдают от мёртвых зон сенсора или ложных нажатий.',
            'К 7–10 годам могут отказывать актуаторы дверных замков и сегменты LED-фонарей.'
          ],
          beforeYouBuy: [
            'Нажмите во все углы тачскрина, проверьте Bluetooth/CarPlay, центральный замок и все стеклоподъёмники.',
            'Осмотрите все диоды фар Full LED / фонарей и срабатывание электроручника на авто 2017+.'
          ]
        }
      }
    },

    dossierGroups: {
      'mqb-standard': ['buildQualityRust', 'electronicsReliability'],
      'tdi-ea288': ['buildQualityRust', 'electronicsReliability'],
      'mqb-fr-multilink': ['buildQualityRustFr', 'electronicsReliability']
    },

    sharedGearboxes: {
      'mq200-5mt': {
        category: 'manual',
        label: { en: '5-Speed Manual', de: '5-Gang-Schaltgetriebe', ru: '5-ст. Механика' },
        shortLabel: { en: '5-MT', de: '5-Gang', ru: '5-МКПП' },
        subLabel: { en: 'MQ200-5F · 5-Speed Single-Clutch Manual', de: 'MQ200-5F · 5-Gang-Schaltgetriebe', ru: 'MQ200-5F · 5-ст. Механика' },
        specOverrides: { gearbox: '@manual5', clutchDmf: '@singleClutch' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW MQ200-5F 5-Speed Synchronized Manual', de: 'VW MQ200-5F 5-Gang-Schaltgetriebe', ru: 'VW MQ200-5F 5-ст. синхрон. МКПП' } },
                { k: 'gearsStages', v: { en: '5 Forward + Reverse (200 Nm Rated)', de: '5 Vorwärts + Rückwärts (bis 200 Nm)', ru: '5 вперёд + задняя (до 200 Н·м)' } },
                { k: 'fluidService', v: { en: 'G 052 512 Gear Oil (~100,000–120,000 km)', de: 'G 052 512 Getriebeöl (~100.000–120.000 km)', ru: 'Масло G 052 512 (~100–120 тыс. км)' } }
              ],
              note: { en: 'Light single-clutch 5-speed manual with cheap clutch maintenance and zero DMF cost.', de: 'Leichtes 5-Gang-Getriebe ohne ZMS mit sehr niedrigen Kupplungskosten.', ru: 'Лёгкая 5-ст. механика без ДММ с дешёвой заменой сцепления.' }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Simple MQ200 5-Speed — Cheap Clutch, Busy Above 120 km/h',
            strengths: ['Single-mass clutch cuts replacement cost cleanly vs DMF gearboxes.'],
            watchouts: ['2nd gear notchiness when cold and higher motorway RPMs without a 6th ratio.'],
            beforeYouBuy: ['Test cold 1st-to-2nd shift and listen for input-shaft bearing hum.']
          },
          de: {
            headline: 'Einfaches MQ200 5-Gang — Günstige Kupplung, höheres Autobahndrehen',
            strengths: ['Kupplung ohne Zweimassenschwungrad hält Tauschkosten sehr niedrig.'],
            watchouts: ['2. Gang kalt mitunter hakelig; ohne 6. Gang höhere Drehzahl über 120 km/h.'],
            beforeYouBuy: ['Kalten Schaltwechsel 1–2 und Laufgeräusch der Eingangswelle prüfen.']
          },
          ru: {
            headline: 'Простая 5-МКПП MQ200 — дешёвое сцепление, выше обороты на трассе',
            strengths: ['Одномассовый маховик удешевляет замену сцепления вдвое.'],
            watchouts: ['На холодную 2-я передача включается туже; на трассе не хватает 6-й передачи.'],
            beforeYouBuy: ['Проверьте включение 2-й передачи на холодную и отсутствие гула подшипников.']
          }
        },
        repairGuideExtra: { routine: [], critical: [] }
      },
      'mq200-6mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'MQ200-6F · 6-Speed Single-Clutch Manual', de: 'MQ200-6F · 6-Gang-Schaltgetriebe', ru: 'MQ200-6F · 6-ст. Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@singleClutch' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW MQ200-6F 6-Speed Synchronized Manual', de: 'VW MQ200-6F 6-Gang-Schaltgetriebe', ru: 'VW MQ200-6F 6-ст. синхрон. МКПП' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (200 Nm Rated)', de: '6 Vorwärts + Rückwärts (bis 200 Nm)', ru: '6 вперёд + задняя (до 200 Н·м)' } },
                { k: 'fluidService', v: { en: 'G 052 512 Gear Oil (~100,000–120,000 km)', de: 'G 052 512 Getriebeöl (~100.000–120.000 km)', ru: 'Масло G 052 512 (~100–120 тыс. км)' } }
              ],
              note: { en: 'Crisp 6-speed manual with a tall overdrive 6th gear and inexpensive single-mass clutch.', de: 'Präzises 6-Gang-Getriebe mit langem 6. Gang und günstiger Einmassen-Kupplung.', ru: 'Чёткая 6-МКПП с длинной 6-й передачей и простым одномассовым сцеплением.' }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Crisp MQ200 6-Speed — Quiet Highway Cruising + Low Upkeep',
            strengths: ['Long 6th ratio cuts cabin noise and fuel burn on motorways without DMF cost.'],
            watchouts: ['Release bearing noise above 160,000 km on heavy city cars.'],
            beforeYouBuy: ['Run through all 6 gears smoothly and verify clean clutch bite.']
          },
          de: {
            headline: 'Präzises MQ200 6-Gang — Leises Reisen & geringe Folgekosten',
            strengths: ['Langer 6. Gang senkt Autobahngeräusche und Verbrauch ohne teures ZMS.'],
            watchouts: ['Ausrücklager kann bei viel Stadtverkehr ab 160.000 km surren.'],
            beforeYouBuy: ['Alle 6 Gänge geschmeidig durchschalten und Kupplungspunkt testen.']
          },
          ru: {
            headline: 'Чёткая 6-МКПП MQ200 — тихо на трассе и дёшево в ремонте',
            strengths: ['Длинная 6-я передача экономит топливо без дорогого двухмассового маховика.'],
            watchouts: ['После 160 тыс. км в городе может зашуметь выжимной подшипник.'],
            beforeYouBuy: ['Проверьте плавность переключения всех 6 передач и работу сцепления.']
          }
        },
        repairGuideExtra: { routine: [], critical: [] }
      },
      'mq250-5mt': {
        category: 'manual',
        label: { en: '5-Speed Manual', de: '5-Gang-Schaltgetriebe', ru: '5-ст. Механика' },
        shortLabel: { en: '5-MT', de: '5-Gang', ru: '5-МКПП' },
        subLabel: { en: 'MQ250-5F · 5-Speed Manual + DMF', de: 'MQ250-5F · 5-Gang-Schaltgetriebe + ZMS', ru: 'MQ250-5F · 5-ст. Механика + ДММ' },
        specOverrides: { gearbox: '@manual5', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW MQ250-5F 5-Speed Synchronized Manual', de: 'VW MQ250-5F 5-Gang-Schaltgetriebe', ru: 'VW MQ250-5F 5-ст. синхрон. МКПП' } },
                { k: 'gearsStages', v: { en: '5 Forward + Reverse (250 Nm Rated)', de: '5 Vorwärts + Rückwärts (bis 250 Nm)', ru: '5 вперёд + задняя (до 250 Н·м)' } },
                { k: 'fluidService', v: { en: 'G 052 512 Gear Oil (~100,000–120,000 km)', de: 'G 052 512 Getriebeöl (~100.000–120.000 km)', ru: 'Масло G 052 512 (~100–120 тыс. км)' } }
              ],
              note: { en: 'Durable 250 Nm gearbox standard on 1.6 TDI models; check dual-mass flywheel chatter.', de: 'Solides 250-Nm-Getriebe der 1.6-TDI-Modelle; ZMS-Laufkultur bei Laufleistung prüfen.', ru: 'Крепкая 5-МКПП до 250 Н·м на 1.6 TDI; на пробеге проверяйте состояние ДММ.' }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Tough MQ250 5-Speed — Watch TDI Dual-Mass Flywheel',
            strengths: ['250 Nm rated gearset rarely suffers internal bearing faults.'],
            watchouts: ['Dual-mass flywheel rattle at idle above 170,000 km on high-mileage diesels.'],
            beforeYouBuy: ['Depress and release clutch at warm idle to listen for DMF clatter.']
          },
          de: {
            headline: 'Robustes MQ250 5-Gang — ZMS auf TDI-Laufleistung prüfen',
            strengths: ['250-Nm-Radsatz ohne bekannte Lagerschäden.'],
            watchouts: ['Zweimassenschwungrad klappert ab ca. 170.000 km gern im Leerlauf.'],
            beforeYouBuy: ['Im warmen Leerlauf Kupplung treten und loslassen — auf ZMS-Rasseln achten.']
          },
          ru: {
            headline: 'Надёжная 5-МКПП MQ250 — следите за ДММ на дизелях',
            strengths: ['Выносливый редуктор на 250 Н·м без типичных поломок подшипников.'],
            watchouts: ['К 170+ тыс. км на дизеле изнашивается двухмассовый маховик (ДММ).'],
            beforeYouBuy: ['На прогретых холостых выжмите и отпустите сцепление, оценив шум маховика.']
          }
        },
        repairGuideExtra: { routine: [], critical: [] }
      },
      'mq250-6mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'MQ250-6F · 6-Speed Manual + DMF', de: 'MQ250-6F · 6-Gang-Schaltgetriebe + ZMS', ru: 'MQ250-6F · 6-ст. Механика + ДММ' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW MQ250-6F 6-Speed Synchronized Manual', de: 'VW MQ250-6F 6-Gang-Schaltgetriebe', ru: 'VW MQ250-6F 6-ст. синхрон. МКПП' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (250 Nm Rated)', de: '6 Vorwärts + Rückwärts (bis 250 Nm)', ru: '6 вперёд + задняя (до 250 Н·м)' } },
                { k: 'fluidService', v: { en: 'G 052 512 Gear Oil (~100,000–120,000 km)', de: 'G 052 512 Getriebeöl (~100.000–120.000 km)', ru: 'Масло G 052 512 (~100–120 тыс. км)' } }
              ],
              note: { en: 'Sweet-spot Leon manual gearbox pairing crisp mechanical shift feel with 250 Nm capacity.', de: 'Ausgewogenes Leon-Schaltgetriebe mit sauberer Schaltgasse und 250 Nm Reserve.', ru: 'Удачная 6-МКПП для Leon с чётким ходом рычага и запасом до 250 Н·м.' }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Sweet-Spot MQ250 6-Speed — Durable & Driver-Friendly',
            strengths: ['Crisp shift gate, 250 Nm headroom, and tall 6th cruise ratio.'],
            watchouts: ['Clutch & DMF wear around 160,000–210,000 km is normal service upkeep.'],
            beforeYouBuy: ['Accelerate firmly in 4th/5th from low revs to confirm zero clutch slip.']
          },
          de: {
            headline: 'Bewährtes MQ250 6-Gang — Haltbar & Präzise',
            strengths: ['Knackige Schaltwege, 250 Nm Reserve und ruhiger 6. Gang.'],
            watchouts: ['Kupplung und ZMS zwischen 160.000 und 210.000 km als normaler Verschleißpunkt.'],
            beforeYouBuy: ['Im 4./5. Gang aus niedriger Drehzahl voll beschleunigen (Rutschtest).']
          },
          ru: {
            headline: 'Удачная 6-МКПП MQ250 — надёжная и комфортная',
            strengths: ['Чёткие переключения, запас 250 Н·м и спокойная 6-я передача.'],
            watchouts: ['Комплект сцепления и ДММ служит обычно 160–210 тыс. км.'],
            beforeYouBuy: ['Проверьте разгон на 4–5-й передаче в натяг на отсутствие пробуксовки.']
          }
        },
        repairGuideExtra: { routine: [], critical: [] }
      },
      'mq350-6mt': {
        category: 'manual',
        label: { en: '6-Speed Heavy-Duty Manual', de: '6-Gang-Schaltgetriebe (MQ350)', ru: '6-ст. Механика (MQ350)' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'MQ350-6F · 6-Speed Heavy-Duty Manual + DMF', de: 'MQ350-6F · 6-Gang-Schaltgetriebe + ZMS', ru: 'MQ350-6F · Усиленная 6-ст. МКПП + ДММ' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW MQ350-6F 6-Speed Heavy-Duty Manual', de: 'VW MQ350-6F 6-Gang-Schaltgetriebe', ru: 'VW MQ350-6F Усиленная 6-ст. МКПП' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (380 Nm Capable)', de: '6 Vorwärts + Rückwärts (bis 380 Nm)', ru: '6 вперёд + задняя (до 380 Н·м)' } },
                { k: 'fluidService', v: { en: 'G 052 171 Gear Oil (~100,000–120,000 km)', de: 'G 052 171 Getriebeöl (~100.000–120.000 km)', ru: 'Масло G 052 171 (~100–120 тыс. км)' } }
              ],
              note: { en: 'Overbuilt heavy-duty 6-speed gearbox engineered for 340–380 Nm 2.0 TDI torque.', de: 'Massives 6-Gang-Schaltgetriebe für 340–380 Nm Drehmoment beim 2.0 TDI.', ru: 'Усиленная механика, рассчитанная на 340–380 Н·м момента 2.0 TDI.' }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Overbuilt MQ350 6-Speed — Built For High-Torque 2.0 TDI',
            strengths: ['Strong shafts and synchros handle 380 Nm effortlessly without early wear.'],
            watchouts: ['DMF wear surfaces as idle chatter or pedal pulse past 180,000 km.'],
            beforeYouBuy: ['Test cold 1st/2nd shifts and check smooth clutch bite without pedal vibration.']
          },
          de: {
            headline: 'Massives MQ350 6-Gang — Gemacht für 2.0 TDI Drehmoment',
            strengths: ['Kräftige Wellen und Synchronringe verkraften bis zu 380 Nm mühelos.'],
            watchouts: ['ZMS kündigt Verschleiß über 180.000 km durch Leerlauf-Rasseln an.'],
            beforeYouBuy: ['Kalte Schaltbarkeit 1–2 und vibrationsfreien Kupplungspunkt prüfen.']
          },
          ru: {
            headline: 'Усиленная 6-МКПП MQ350 — уверенно держит момент 2.0 TDI',
            strengths: ['Мощные валы и синхронизаторы легко переваривают 380 Н·м без раннего износа.'],
            watchouts: ['К 180+ тыс. км возможен износ ДММ (стук на холостых и вибрация педали).'],
            beforeYouBuy: ['Проверьте лёгкость 1–2-й передач на холодную и отсутствие стуков маховика.']
          }
        },
        repairGuideExtra: { routine: [], critical: [] }
      },
      'dq200-7dsg': {
        category: 'automatic',
        label: { en: '7-Speed Dry DSG', de: '7-Gang-DSG (Trocken)', ru: '7-ст. DSG (Сухой)' },
        shortLabel: { en: '7-DSG', de: '7-DSG', ru: '7-DSG' },
        subLabel: { en: 'DQ200 (0CW) · 7-Speed Dry Dual-Clutch', de: 'DQ200 (0CW) · 7-Gang-Trocken-DSG', ru: 'DQ200 (0CW) · 7-ст. Сухой DSG' },
        specOverrides: { gearbox: '@dsg7Dry', clutchDmf: '@dualClutchDry' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ200 (0CW) 7-Speed Dry Dual-Clutch', de: 'VW DQ200 (0CW) 7-Gang-Trocken-DSG', ru: 'VW DQ200 (0CW) 7-ст. сухой робот DSG' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (250 Nm Limit)', de: '7 Vorwärts + Rückwärts (250-Nm-Limit)', ru: '7 вперёд + задняя (лимит 250 Н·м)' } },
                { k: 'fluidService', v: { en: '1.9 L Gear Oil + 1.0 L Mechatronics Fluid', de: '1,9 L Schaltöl + 1,0 L Mechatronik-Hydrauliköl', ru: '1,9 л в КПП + 1,0 л в мехатронике' } }
              ],
              note: { en: 'Snappy, fuel-saving dry dual-clutch capped at 250 Nm; watch clutch pack and mechatronics pressure past 120k km.', de: 'Flinkes, sparsames Trocken-DSG mit 250-Nm-Grenze; Kupplungspaket & Mechatronik über 120 Tkm genau testen.', ru: 'Быстрый экономичный сухой робот до 250 Н·м; к 120+ тыс. км проверяйте сцепление и мехатроник.' }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Snappy Dry 7-DSG — Great When Smooth, Costly If Worn in Jams',
            strengths: ['Instant upshifts and fuel consumption matching or beating the manual.'],
            watchouts: ['Dry K1/K2 clutch judder in 1st–2nd stop-and-go traffic around 120–170k km.', 'Mechatronics hydraulic accumulator can lose pressure on older high-mile cars.'],
            beforeYouBuy: ['Warm-test slow uphill creep and 1–2–3 shifts in tight city traffic for judder.']
          },
          de: {
            headline: 'Flinkes Trocken-7-DSG — Sparsam, aber warm im Stau auf Rupfen testen',
            strengths: ['Blitzschnelle Schaltvorgänge und sehr niedriger Verbrauch.'],
            watchouts: ['Trockenkupplung ruckelt im Stop-and-go teils zwischen 120–170 Tkm in Gang 1–2.', 'Mechatronik-Druckspeicher altert bei hohen Stadt-Laufleistungen.'],
            beforeYouBuy: ['Warmgefahrenes Kriechen am Berg und Gangwechsel 1–2 genau auf Rupfen prüfen.']
          },
          ru: {
            headline: 'Быстрый сухой 7-DSG — экономичен, но требует теста в пробках',
            strengths: ['Мгновенные переключения и расход топлива на уровне механики.'],
            watchouts: ['Сухое сцепление к 120–170 тыс. км в пробках может дёргаться на 1–2-й передачах.', 'Гидроаккумулятор мехатроника теряет давление на больших пробегах.'],
            beforeYouBuy: ['На прогретом авто проверьте плавность трогания в горку и переход с 1-й на 2-ю.']
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '60,000 km (Preventive)', de: '60.000 km (Vorsorglich)', ru: '60 000 км (профилактика)' }, action: { en: 'Gearbox & mechatronics oil inspection/refresh', de: 'Getriebeöl & Mechatronik-Hydrauliköl prüfen', ru: 'Проверка и освежение масла КПП и мехатроника' }, cost: '€160–€240' }
          ],
          critical: [
            { when: { en: '120,000–175,000 km', de: '120.000–175.000 km', ru: '120–175 тыс. км' }, action: { en: 'DQ200 dry dual-clutch pack replacement', de: 'DQ200 Trocken-Doppelkupplung erneuern', ru: 'Замена сухого сцепления DQ200' }, cost: '€1,150–€1,650', risk: { en: 'Severe shudder or loss of odd/even gears', de: 'Starkes Anfahrruckeln oder Gangausfall', ru: 'Сильные рывки или пропадание чётных/нечётных передач' }, damage: '€1,800–€2,600' }
          ]
        }
      },
      'dq250-6dsg': {
        category: 'automatic',
        label: { en: '6-Speed Wet DSG', de: '6-Gang-DSG (Nass)', ru: '6-ст. DSG (Мокрый)' },
        shortLabel: { en: '6-DSG', de: '6-DSG', ru: '6-DSG' },
        subLabel: { en: 'DQ250 (0D9) · 6-Speed Wet Dual-Clutch', de: 'DQ250 (0D9) · 6-Gang-Nass-DSG', ru: 'DQ250 (0D9) · 6-ст. Мокрый DSG' },
        specOverrides: { gearbox: '@dsg6Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ250 (0D9) 6-Speed Wet Dual-Clutch', de: 'VW DQ250 (0D9) 6-Gang-Nass-DSG', ru: 'VW DQ250 (0D9) 6-ст. мокрый DSG' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (380 Nm Capable)', de: '6 Vorwärts + Rückwärts (bis 380 Nm)', ru: '6 вперёд + задняя (до 380 Н·м)' } },
                { k: 'fluidService', v: { en: 'Wet DSG Oil + Filter Every 60,000 km', de: 'Nass-DSG-Öl + Filter alle 60.000 km Pflicht', ru: 'Масло и фильтр DSG каждые 60 000 км' } }
              ],
              note: { en: 'Durable oil-bath 6-speed DSG engineered for high-torque 2.0 TDI models; 60,000 km oil changes are mandatory.', de: 'Robustes 6-Gang-Nass-DSG für hohe 2.0-TDI-Drehmomente; 60.000-km-Ölwechsel unbedingt einhalten.', ru: 'Надёжный 6-ст. мокрый робот для тяговитых 2.0 TDI; строго требует замены масла раз в 60 тыс. км.' }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Durable Wet 6-DSG — Strict 60,000 km Fluid & Filter Service',
            strengths: ['Oil-cooled clutches cope with 380 Nm and urban jams far better than dry DQ200.'],
            watchouts: ['Clunky downshifts or slow Reverse engagement if 60,000 km oil changes were skipped.'],
            beforeYouBuy: ['Verify stamped 60,000 km wet-DSG oil & filter invoices.']
          },
          de: {
            headline: 'Robustes Nass-6-DSG — 60.000-km-Ölwechsel Pflicht',
            strengths: ['Ölgekühlte Kupplungen vertragen 380 Nm und Stau deutlich besser als das Trocken-DSG.'],
            watchouts: ['Ruppiges Herunterschalten oder verzögertes Einlegen von R bei überzogenem Ölservice.'],
            beforeYouBuy: ['Nachweise für alle 60.000-km-DSG-Ölwechsel inkl. Filter prüfen.']
          },
          ru: {
            headline: 'Крепкий мокрый 6-DSG — строгая замена масла каждые 60 тыс. км',
            strengths: ['Мокрые фрикционы легко переносят 380 Н·м и городские пробки.'],
            watchouts: ['Рывки и задержки при включении задней при пропуске ТО масла каждые 60 тыс. км.'],
            beforeYouBuy: ['Проверьте документы о замене масла и фильтра в DSG каждые 60 000 км.']
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Wet 6-DSG fluid & external cartridge filter service', de: '6-Gang-Nass-DSG Öl- & Filterwechsel', ru: 'Замена масла и фильтра мокрого 6-DSG' }, cost: '€260–€380' }
          ],
          critical: []
        }
      },
      'dq381-7dsg': {
        category: 'automatic',
        label: { en: '7-Speed Wet DSG', de: '7-Gang-DSG (Nass)', ru: '7-ст. DSG (Мокрый)' },
        shortLabel: { en: '7-DSG', de: '7-DSG', ru: '7-DSG' },
        subLabel: { en: 'DQ381 (0GC) · 7-Speed Wet Dual-Clutch', de: 'DQ381 (0GC) · 7-Gang-Nass-DSG', ru: 'DQ381 (0GC) · 7-ст. Мокрый DSG' },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ381 (0GC) 7-Speed Wet Dual-Clutch', de: 'VW DQ381 (0GC) 7-Gang-Nass-DSG', ru: 'VW DQ381 (0GC) 7-ст. мокрый DSG' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (420 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 420 Nm)', ru: '7 вперёд + задняя (до 420 Н·м)' } },
                { k: 'fluidService', v: { en: 'Wet DSG Fluid + Filter Service (~60,000–80,000 km)', de: 'Nass-DSG-Öl + Filter alle ~60.000–80.000 km empfohlen', ru: 'Масло и фильтр DSG (каждые 60–80 тыс. км)' } }
              ],
              note: { en: 'Late-facelift wet 7-speed DSG uniting 420 Nm strength with a tall, economical 7th gear.', de: 'Spätes Nass-7-DSG mit 420 Nm Reserve und sparsamem langem 7. Autobahngang.', ru: 'Современный мокрый 7-DSG позднего рестайлинга с запасом 420 Н·м и экономичной 7-й передачей.' }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Modern Wet 7-DSG — Smooth, Strong & Tall Highway 7th',
            strengths: ['Wet-clutch reliability paired with refined shifts and lower motorway revs.'],
            watchouts: ['Change fluid every 60,000–80,000 km instead of waiting for 120,000 km.'],
            beforeYouBuy: ['Verify clean launch creep and timely DSG oil service records.']
          },
          de: {
            headline: 'Modernes Nass-7-DSG — Laufruhig, Stark & Langer 7. Gang',
            strengths: ['Robuste Nasskupplungen mit weichem Schalten und niedriger Autobahndrehzahl.'],
            watchouts: ['Ölwechsel alle 60.000–80.000 km schützt die Mechatronik besser als 120.000 km.'],
            beforeYouBuy: ['Sanftes Anfahren und dokumentierten DSG-Ölservice kontrollieren.']
          },
          ru: {
            headline: 'Современный мокрый 7-DSG — плавность, ресурс и 7-я для трассы',
            strengths: ['Долговечные мокрые фрикционы и сниженные обороты на трассе.'],
            watchouts: ['Меняйте масло каждые 60–80 тыс. км, не дожидаясь редких 120 тыс. км.'],
            beforeYouBuy: ['Проверьте плавность трогания и отметки о замене масла DSG.']
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Wet 7-DSG fluid & filter service', de: '7-Gang-Nass-DSG Öl- & Filterwechsel', ru: 'Замена масла и фильтра мокрого 7-DSG' }, cost: '€280–€420' }
          ],
          critical: []
        }
      }
    },

    engines: [
      {
        id: '1.2-tsi-86',
        engineRef: 'vag-1.2-tsi-86',
        defaultGearboxId: 'mq200-5mt',
        gearboxes: [
          { id: 'mq200-5mt', isDefault: true }
        ],
        buyerFitGroup: 'tsi-small',
        dossierGroup: 'mqb-standard',
        isDefault: false,
        fuelType: 'petrol',
        hp: 86,
        drivetrain: 'FWD',
        engineBadge: '1.2 TSI (86) • 86 HP',
        engineSubLabel: { en: 'CJZB (11/2012–08/2018) • 5-MT • 160 Nm', de: 'CJZB (11/2012–08/2018) • 5-Gang • 160 Nm', ru: 'CJZB (11/2012–08/2018) • 5-МКПП • 160 Н·м' },
        originalMsrp: { en: '€15,390 New', de: '15.390 € Neu', ru: '€15 390 новый' },
        estUsedPrice: '€6,900',
        perkLabel: { en: 'Lowest €6,900 Used Entry • EA211 Belt', de: 'Günstigster 6.900-€-Einstieg • EA211-Riemen', ru: 'Доступный вход от €6 900 • Ремень EA211' },
        remarkablePositives: {
          en: ['Belt-driven EA211 four-cylinder (no chain)', 'Light kerb weight & crisp MQB steering', '380 L boot & 510 kg daily payload', 'Logical physical climate dials & driver dash', 'Low tax, insurance & €6,900 entry price'],
          de: ['EA211-Reihenvierzylinder mit Zahnriemen', 'Geringes Gewicht & agiles MQB-Einlenken', '380 L Kofferraum & 510 kg Zuladung', 'Logische Drehregler & fahrerorientiertes Cockpit', 'Sehr niedrige Steuer & 6.900-€-Einstieg'],
          ru: ['Ременной 4-цил. EA211 без проблем с цепью', 'Лёгкий вес и чёткий руль MQB', 'Багажник 380 л и нагрузка 510 кг', 'Удобные физические крутилки климата', 'Минимальный налог и цена от €6 900']
        },
        notableNegatives: {
          en: ['Check 2013–14 cam-phaser bolts & water pump', 'Unfussed 11.8 s sprint & 5-MT highway revs', 'Torsion-beam axle & base trim drum/basic fit', '1,100 kg braked towing limit for trailers', '5.3–6.1 L/100km trails newer 1.0 TSI'],
          de: ['2013–14er Nockenwellen-Schrauben & Pumpe prüfen', 'Gemächliche 11,8 s & 5-Gang auf Autobahn', 'Verbundlenkerachse & teils schlichte Reference-Basis', 'Anhängelast auf 1.100 kg begrenzt', '5,3–6,1 L/100km etwas höher als 1.0 TSI'],
          ru: ['Проверьте фазорегулятор 2013–14 и помпу', 'Спокойные 11,8 с и 5-МКПП на трассе', 'Задняя балка и скромная база Reference', 'Прицеп ограничен 1 100 кг с тормозами', 'Расход 5,3–6,1 л/100 км выше 1.0 TSI']
        },
        specOverrides: {
          engineName: { en: '1.2 TSI (86) I4 Turbo', de: '1.2 TSI (86) Reihenvierzylinder Turbo', ru: '1.2 TSI (86) R4 Турбо' },
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,100 kg',
          sprint0100: '11.8 s',
          topSpeed: '178 km/h',
          realWorldFuel: '5.3–6.1 L/100km',
          tankRange: '50 L (~875 km)',
          euroNorm: 'Euro 5/6',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          transmissionDriveline: { score: 8.0, badges: {
            en: ['5-MT • No DMF', 'Simple Clutch'],
            de: ['5-Gang ohne ZMS', 'Einfache Kupplung'],
            ru: ['5-МКПП без ДММ', 'Простое сцепление']
          } },
          buildQualityRust: { score: 8.0, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.8, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.5, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 7.6, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 7.8, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 6.7, badges: {
            en: ['1,100 kg Braked', '510 kg Payload'],
            de: ['1,100 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,100 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 4.7, badges: {
            en: ['11.8 s 0–100 km/h', '178 km/h Top'],
            de: ['11,8 s 0–100 km/h', '178 km/h Spitze'],
            ru: ['11,8 s 0–100 км/ч', 'Макс. 178 км/ч']
          } },
          handlingAgility: { score: 7.1, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 7.9, badges: {
            en: ['5.3–6.1 L/100km', '50 L (~875 km)'],
            de: ['5,3–6,1 L/100km', '50 L (~875 km)'],
            ru: ['5,3–6,1 л/100 км', '50 L (~875 km)']
          } },
          taxInsuranceNorm: { score: 8.8, badges: {
            en: ['Euro 5/6', 'Low Petrol Tax'],
            de: ['Euro 5/6', 'Sehr niedrige Steuer'],
            ru: ['Euro 5/6', 'Минимальный налог']
          } },
          maintenanceRepairCosts: {
            score: 8.0,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & intake air filter service', de: 'Zündkerzen & Luftfilter-Service', ru: 'Свечи зажигания и воздушный фильтр' }, cost: '€170–€280' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA211 timing belt kit, idlers & coolant flush', de: 'EA211 Zahnriemen-Satz inkl. Rollen & Kühlmittel', ru: 'Замена ремня ГРМ EA211, роликов и антифриза' }, cost: '€620–€950' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & serpentine drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Thermostat / water-pump housing replacement', de: 'Wasserpumpen-/Thermostatmodul erneuern', ru: 'Замена модуля помпы и термостата' }, cost: '€480–€780', risk: { en: 'Coolant leak and engine overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев двигателя' }, damage: '€1,800–€3,200' },
                { when: { en: '110,000–165,000 km', de: '110.000–165.000 km', ru: '110–165 тыс. км' }, action: { en: 'Turbo wastegate linkage & intake valve clean', de: 'Turbolader-Gestänge & Einlassventile reinigen', ru: 'Актуатор вестгейта и чистка впускных клапанов' }, cost: '€420–€880', risk: { en: 'Boost limp mode or cold-start misfires', de: 'Ladedruck-Notlauf oder Kaltlauf-Aussetzer', ru: 'Аварийный режим наддува или троение' }, damage: '€1,400–€2,600' },
                { when: { en: '140,000–195,000 km', de: '140.000–195.000 km', ru: '140–195 тыс. км' }, action: { en: 'Front wishbone rear bushes & strut top-mount bearings', de: 'Querlenkerbuchsen vorn & Domlager erneuern', ru: 'Замена сайлентблоков рычагов и опор стоек' }, cost: '€320–€550', risk: { en: 'Front axle clunks & uneven tyre shoulder wear', de: 'Poltern vorn & einseitiger Reifenverschleiß', ru: 'Стуки спереди и неравномерный износ шин' }, damage: '€900–€1,400' }
              ]
            }
          },
          depreciationResale: { score: 8.7, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.2-tsi-105',
        engineRef: 'vag-1.2-tsi-105',
        defaultGearboxId: 'mq200-6mt',
        gearboxes: [
          { id: 'mq200-6mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€8,900',
            specOverrides: {
              sprint0100: '10.0 s',
              topSpeed: '191 km/h',
              realWorldFuel: '5.3–6.1 L/100km'
            },
            subStatDeltas: {
              transmissionDriveline: { score: 6.5, badges: {
                en: ['Dry 7-DSG (Check Creep)'],
                de: ['Flinkes Trocken-7-DSG'],
                ru: ['Сухой 7-DSG (проверьте)']
              } },
              accelerationOvertaking: { score: 6.1, badges: {
                en: ['10.0s 0–100 km/h'],
                de: ['10,0s 0–100 km/h'],
                ru: ['10,0с 0–100 км/ч']
              } },
              efficiencyFuel: { score: 7.9, badges: {
                en: ['5.3–6.1 L/100km', '50L Tank Range'],
                de: ['5,3–6,1 L/100km', '50L Reichweite'],
                ru: ['5,3–6,1 л/100 км', 'Бак 50 л']
              } }
            }
          }
        ],
        buyerFitGroup: 'tsi-small',
        dossierGroup: 'mqb-standard',
        isDefault: false,
        fuelType: 'petrol',
        hp: 105,
        drivetrain: 'FWD',
        engineBadge: '1.2 TSI (105) • 105 HP',
        engineSubLabel: { en: 'CJZA (11/2012–04/2014) • 6-MT • 175 Nm', de: 'CJZA (11/2012–04/2014) • 6-Gang • 175 Nm', ru: 'CJZA (11/2012–04/2014) • 6-МКПП • 175 Н·м' },
        originalMsrp: { en: '€18,190 New', de: '18.190 € Neu', ru: '€18 190 новый' },
        estUsedPrice: '€7,900',
        perkLabel: { en: '6-Speed Highway Gear • Early Euro 5 Value', de: 'Langer 6. Gang • Günstiger Früh-Leon', ru: '6-ступ. коробка • Выгодный дорестайл' },
        remarkablePositives: {
          en: ['Smooth 4-cylinder EA211 belt engine', 'Light ~1,210 kg weight feels nimble on B-roads', '380 L / 1,210 L boot & 1,300 kg braked tow', '6-speed manual drops highway revs cleanly', '€7,900 Style trims pack climate & LED options'],
          de: ['Laufruhiger EA211-Vierzylinder mit Zahnriemen', 'Leichte ~1.210 kg sorgen für agiles Handling', '380 L Kofferraum & 1.300 kg Anhängelast', '6-Gang-Getriebe senkt Autobahndrehzahl', 'Ab 7.900 € als Style oft mit Klima & LED'],
          ru: ['Тихий 4-цил. ременной мотор EA211', 'Малая масса ~1 210 кг радует в поворотах', 'Багажник 380 л и прицеп 1 300 кг', '6-я передача снижает обороты на трассе', 'Цена ~€7 900 за Style с климатом']
        },
        notableNegatives: {
          en: ['Early 2012–14 cam-phaser & water-pump watchouts', 'Modest 175 Nm slows loaded motorway overtakes', 'Torsion-beam rear axle firms over sharp joints', 'Pre-facelift cabin plastics feel plainer than Golf', 'DQ200 dry 7-DSG wears faster in city traffic'],
          de: ['Frühe 2012–14er Nockenwellen- & Pumpen-Check nötig', '175 Nm fordern vollbeladen beim Überholen', 'Verbundlenkerachse poltert auf harten Querfugen', 'Vor-Facelift-Plastik schlichter als im Golf', 'Trocken-7-DSG (DQ200) im Stau sensibel'],
          ru: ['На 2012–14 гг. проверить фазорегулятор и помпу', '175 Н·м не хватает на трассе при загрузке', 'Задняя балка жестковата на стыках асфальта', 'Пластик дорестайла проще, чем в Golf VII', 'Сухой 7-DSG DQ200 не любит частые пробки']
        },
        specOverrides: {
          engineName: { en: '1.2 TSI (105) I4 Turbo', de: '1.2 TSI (105) Reihenvierzylinder Turbo', ru: '1.2 TSI (105) R4 Турбо' },
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,300 kg',
          sprint0100: '10.1 s',
          topSpeed: '191 km/h',
          realWorldFuel: '5.4–6.2 L/100km',
          tankRange: '50 L (~860 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          transmissionDriveline: { score: 7.9, badges: {
            en: ['6-MT • No DMF', 'Light Clutch'],
            de: ['6-Gang ohne ZMS', 'Leichte Kupplung'],
            ru: ['6-МКПП без ДММ', 'Лёгкое сцепление']
          } },
          buildQualityRust: { score: 8.0, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.8, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.5, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 7.6, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 7.8, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.1, badges: {
            en: ['1,300 kg Braked', '510 kg Payload'],
            de: ['1,300 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,300 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 6.0, badges: {
            en: ['10.1 s 0–100 km/h', '191 km/h Top'],
            de: ['10,1 s 0–100 km/h', '191 km/h Spitze'],
            ru: ['10,1 s 0–100 км/ч', 'Макс. 191 км/ч']
          } },
          handlingAgility: { score: 7.3, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 7.8, badges: {
            en: ['5.4–6.2 L/100km', '50 L (~860 km)'],
            de: ['5,4–6,2 L/100km', '50 L (~860 km)'],
            ru: ['5,4–6,2 л/100 км', '50 L (~860 km)']
          } },
          taxInsuranceNorm: { score: 8.6, badges: {
            en: ['Euro 5', 'Low Petrol Tax'],
            de: ['Euro 5', 'Niedrige Steuer'],
            ru: ['Euro 5', 'Низкий налог']
          } },
          maintenanceRepairCosts: {
            score: 8.0,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & intake air filter service', de: 'Zündkerzen & Luftfilter-Service', ru: 'Свечи зажигания и воздушный фильтр' }, cost: '€170–€280' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA211 timing belt kit, idlers & coolant flush', de: 'EA211 Zahnriemen-Satz inkl. Rollen & Kühlmittel', ru: 'Замена ремня ГРМ EA211, роликов и антифриза' }, cost: '€620–€950' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & serpentine drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Thermostat / water-pump housing replacement', de: 'Wasserpumpen-/Thermostatmodul erneuern', ru: 'Замена модуля помпы и термостата' }, cost: '€480–€780', risk: { en: 'Coolant leak and engine overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев двигателя' }, damage: '€1,800–€3,200' },
                { when: { en: '110,000–165,000 km', de: '110.000–165.000 km', ru: '110–165 тыс. км' }, action: { en: 'Turbo wastegate linkage & intake valve clean', de: 'Turbolader-Gestänge & Einlassventile reinigen', ru: 'Актуатор вестгейта и чистка впускных клапанов' }, cost: '€420–€880', risk: { en: 'Boost limp mode or cold-start misfires', de: 'Ladedruck-Notlauf oder Kaltlauf-Aussetzer', ru: 'Аварийный режим наддува или троение' }, damage: '€1,400–€2,600' },
                { when: { en: '140,000–195,000 km', de: '140.000–195.000 km', ru: '140–195 тыс. км' }, action: { en: 'Front wishbone rear bushes & strut top-mount bearings', de: 'Querlenkerbuchsen vorn & Domlager erneuern', ru: 'Замена сайлентблоков рычагов и опор стоек' }, cost: '€320–€550', risk: { en: 'Front axle clunks & uneven tyre shoulder wear', de: 'Poltern vorn & einseitiger Reifenverschleiß', ru: 'Стуки спереди и неравномерный износ шин' }, damage: '€900–€1,400' }
              ]
            }
          },
          depreciationResale: { score: 8.7, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.2-tsi-110',
        engineRef: 'vag-1.2-tsi-110',
        defaultGearboxId: 'mq200-6mt',
        gearboxes: [
          { id: 'mq200-6mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€10,200',
            specOverrides: {
              sprint0100: '9.9 s',
              topSpeed: '194 km/h',
              realWorldFuel: '5.3–6.1 L/100km'
            },
            subStatDeltas: {
              transmissionDriveline: { score: 6.5, badges: {
                en: ['Dry 7-DSG (Check Creep)'],
                de: ['Flinkes Trocken-7-DSG'],
                ru: ['Сухой 7-DSG (проверьте)']
              } },
              accelerationOvertaking: { score: 6.2, badges: {
                en: ['9.9s 0–100 km/h'],
                de: ['9,9s 0–100 km/h'],
                ru: ['9,9с 0–100 км/ч']
              } },
              efficiencyFuel: { score: 7.9, badges: {
                en: ['5.3–6.1 L/100km', '50L Tank Range'],
                de: ['5,3–6,1 L/100km', '50L Reichweite'],
                ru: ['5,3–6,1 л/100 км', 'Бак 50 л']
              } }
            }
          }
        ],
        buyerFitGroup: 'tsi-small',
        dossierGroup: 'mqb-standard',
        isDefault: false,
        fuelType: 'petrol',
        hp: 110,
        drivetrain: 'FWD',
        engineBadge: '1.2 TSI (110) • 110 HP',
        engineSubLabel: { en: 'CYVB (04/2014–08/2018) • 6-MT • 175 Nm', de: 'CYVB (04/2014–08/2018) • 6-Gang • 175 Nm', ru: 'CYVB (04/2014–08/2018) • 6-МКПП • 175 Н·м' },
        originalMsrp: { en: '€19,390 New', de: '19.390 € Neu', ru: '€19 390 новый' },
        estUsedPrice: '€9,200',
        perkLabel: { en: 'Revised Euro 6 Four-Cyl • Facelift Available', de: 'Überarbeiteter Euro-6-Vierzylinder', ru: 'Доработанный Euro 6 • Бывает рестайлинг' },
        remarkablePositives: {
          en: ['Revised Euro 6 EA211 belt engine fixes 2013 glitches', '9.9 s 0–100 & crisp 6-speed everyday gearing', '380 L / 1,210 L boot & 1,300 kg braked tow', 'Available in 2017 facelift with larger 8" screen', '5.3–6.1 L/100km economy & low upkeep costs'],
          de: ['Überarbeiteter Euro-6-EA211 ohne frühe Kinderkrankheiten', '9,9 s auf 100 & passend abgestuftes 6-Gang-Getriebe', '380 L Kofferraum & 1.300 kg Anhängelast', 'Ab 2017 auch als Facelift mit größerem 8"-Display', '5,3–6,1 L/100km & günstige Unterhaltskosten'],
          ru: ['Доработанный EA211 Euro 6 без ранних недочётов', '9,9 с до 100 км/ч и удачная 6-ступ. коробка', 'Багажник 380 л и прицеп 1 300 кг', 'С 2017 года доступен в рестайлинге с экраном 8"', 'Расход 5,3–6,1 л/100 км и дешёвое ТО']
        },
        notableNegatives: {
          en: ['Thermostat/water-pump housing still seeps past 100k km', 'Less low-end shove loaded than 200 Nm 1.0 TSI', 'Torsion-beam axle transmits sharp urban bumps', 'DQ200 dry 7-DSG demands smooth stop-start test', 'Harder lower door plastics on pre-2017 cars'],
          de: ['Thermostat-/Pumpenmodul ab 100 Tkm oft undicht', 'Vollbeladen schwächer als der 200-Nm-1.0-TSI', 'Verbundlenkerachse gibt harte Querfugen weiter', 'Trocken-7-DSG (DQ200) warm genau probefahren', 'Untere Türverkleidungen vor 2017 aus Hartplastik'],
          ru: ['Модуль помпы/термостата подтекает к 100+ тыс. км', 'Под нагрузкой уступает 200-Н·м 1.0 TSI', 'Задняя балка жестче проходит острые стыки', 'Сухой 7-DSG DQ200 нужно проверять в пробках', 'Жёсткий нижний пластик дверей до 2017 г.']
        },
        specOverrides: {
          engineName: { en: '1.2 TSI (110) I4 Turbo', de: '1.2 TSI (110) Reihenvierzylinder Turbo', ru: '1.2 TSI (110) R4 Турбо' },
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,300 kg',
          sprint0100: '9.9 s',
          topSpeed: '194 km/h',
          realWorldFuel: '5.3–6.1 L/100km',
          tankRange: '50 L (~875 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          transmissionDriveline: { score: 7.9, badges: {
            en: ['6-MT • No DMF', 'Light Clutch'],
            de: ['6-Gang ohne ZMS', 'Leichte Kupplung'],
            ru: ['6-МКПП без ДММ', 'Лёгкое сцепление']
          } },
          buildQualityRust: { score: 8.0, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.8, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.5, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 7.6, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 7.8, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.1, badges: {
            en: ['1,300 kg Braked', '510 kg Payload'],
            de: ['1,300 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,300 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 6.1, badges: {
            en: ['9.9 s 0–100 km/h', '194 km/h Top'],
            de: ['9,9 s 0–100 km/h', '194 km/h Spitze'],
            ru: ['9,9 s 0–100 км/ч', 'Макс. 194 км/ч']
          } },
          handlingAgility: { score: 7.3, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 7.9, badges: {
            en: ['5.3–6.1 L/100km', '50 L (~875 km)'],
            de: ['5,3–6,1 L/100km', '50 L (~875 km)'],
            ru: ['5,3–6,1 л/100 км', '50 L (~875 km)']
          } },
          taxInsuranceNorm: { score: 8.6, badges: {
            en: ['Euro 6', 'Low Petrol Tax'],
            de: ['Euro 6', 'Günstige Euro-6-Steuer'],
            ru: ['Euro 6', 'Низкий налог Euro 6']
          } },
          maintenanceRepairCosts: {
            score: 8.1,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & intake air filter service', de: 'Zündkerzen & Luftfilter-Service', ru: 'Свечи зажигания и воздушный фильтр' }, cost: '€170–€280' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA211 timing belt kit, idlers & coolant flush', de: 'EA211 Zahnriemen-Satz inkl. Rollen & Kühlmittel', ru: 'Замена ремня ГРМ EA211, роликов и антифриза' }, cost: '€620–€950' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & serpentine drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Thermostat / water-pump housing replacement', de: 'Wasserpumpen-/Thermostatmodul erneuern', ru: 'Замена модуля помпы и термостата' }, cost: '€480–€780', risk: { en: 'Coolant leak and engine overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев двигателя' }, damage: '€1,800–€3,200' },
                { when: { en: '110,000–165,000 km', de: '110.000–165.000 km', ru: '110–165 тыс. км' }, action: { en: 'Turbo wastegate linkage & intake valve clean', de: 'Turbolader-Gestänge & Einlassventile reinigen', ru: 'Актуатор вестгейта и чистка впускных клапанов' }, cost: '€420–€880', risk: { en: 'Boost limp mode or cold-start misfires', de: 'Ladedruck-Notlauf oder Kaltlauf-Aussetzer', ru: 'Аварийный режим наддува или троение' }, damage: '€1,400–€2,600' },
                { when: { en: '140,000–195,000 km', de: '140.000–195.000 km', ru: '140–195 тыс. км' }, action: { en: 'Front wishbone rear bushes & strut top-mount bearings', de: 'Querlenkerbuchsen vorn & Domlager erneuern', ru: 'Замена сайлентблоков рычагов и опор стоек' }, cost: '€320–€550', risk: { en: 'Front axle clunks & uneven tyre shoulder wear', de: 'Poltern vorn & einseitiger Reifenverschleiß', ru: 'Стуки спереди и неравномерный износ шин' }, damage: '€900–€1,400' }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.0-tsi-115',
        engineRef: 'vag-1.0-tsi-115',
        defaultGearboxId: 'mq200-6mt',
        gearboxes: [
          { id: 'mq200-6mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€11,500',
            specOverrides: {
              sprint0100: '9.8 s',
              topSpeed: '196 km/h',
              realWorldFuel: '5.1–5.9 L/100km'
            },
            subStatDeltas: {
              transmissionDriveline: { score: 6.5, badges: {
                en: ['Dry 7-DSG (Check Creep)'],
                de: ['Flinkes Trocken-7-DSG'],
                ru: ['Сухой 7-DSG (проверьте)']
              } },
              accelerationOvertaking: { score: 6.3, badges: {
                en: ['9.8s 0–100 km/h'],
                de: ['9,8s 0–100 km/h'],
                ru: ['9,8с 0–100 км/ч']
              } },
              efficiencyFuel: { score: 8.1, badges: {
                en: ['5.1–5.9 L/100km', '50L Tank Range'],
                de: ['5,1–5,9 L/100km', '50L Reichweite'],
                ru: ['5,1–5,9 л/100 км', 'Бак 50 л']
              } }
            }
          }
        ],
        buyerFitGroup: 'tsi-small',
        dossierGroup: 'mqb-standard',
        isDefault: false,
        fuelType: 'petrol',
        hp: 115,
        drivetrain: 'FWD',
        engineBadge: '1.0 TSI (115) • 115 HP',
        engineSubLabel: { en: 'CHZD / DKRF (05/2015–04/2020) • 6-MT • 200 Nm', de: 'CHZD / DKRF (05/2015–04/2020) • 6-Gang • 200 Nm', ru: 'CHZD / DKRF (05/2015–04/2020) • 6-МКПП • 200 Н·м' },
        originalMsrp: { en: '€20,190 New', de: '20.190 € Neu', ru: '€20 190 новый' },
        estUsedPrice: '€10,600',
        perkLabel: { en: '200 Nm Punch • Strong Facelift Value vs Golf', de: 'Kräftige 200 Nm • Günstiger als der Golf', ru: '200 Н·м тяги • Выгоднее Golf VII' },
        remarkablePositives: {
          en: ['Proven belt-driven EA211 1.0 TSI with 200 Nm', 'Perky 9.6 s 0–100 & lighter front nose turn-in', '380 L / 1,210 L boot & 1,300 kg braked tow', '2017+ facelift adds CarPlay & electronic handbrake', '5.0–5.8 L/100km economy & low Euro 6 tax'],
          de: ['Bewährter Zahnriemen-1.0-TSI mit 200 Nm Durchzug', 'Flinke 9,6 s & leichte Vorderachse in Kurven', '380 L Kofferraum & 1.300 kg Anhängelast', 'Facelift ab 2017 mit CarPlay & elektr. Parkbremse', 'Sparsame 5,0–5,8 L/100km & niedrige Steuer'],
          ru: ['Надёжный ременной 1.0 TSI с тягой 200 Н·м', 'Бодрые 9,6 с и лёгкий передок в поворотах', 'Багажник 380 л и прицеп 1 300 кг', 'В рестайлинге 2017+ есть CarPlay и электроручник', 'Расход 5,0–5,8 л/100 км и низкий налог']
        },
        notableNegatives: {
          en: ['Three-cylinder thrum felt at cold idle & hard revs', 'Water-pump housing & turbo actuator can age', 'Torsion-beam rear axle rides firmer than Golf', 'DQ200 dry 7-DSG dislikes heavy stop-and-go', 'Overtakes above 120 km/h require downshifting'],
          de: ['Dreizylinder-Klang beim Kaltstart & Ausdrehen hörbar', 'Wasserpumpenmodul & Lader-Gestänge altern ab 100 Tkm', 'Verbundlenkerachse straffer abgestimmt als beim Golf', 'Trocken-7-DSG (DQ200) im Stau genau prüfen', 'Über 120 km/h zum Überholen fleißig schalten'],
          ru: ['Трёхцилиндровый звук слышен на холодную', 'Модуль помпы и тяга турбины стареют к 100+ тыс.', 'Задняя балка жёстче, чем у Golf VII', 'Сухой 7-DSG DQ200 проверять в городских пробках', 'На скоростях выше 120 км/ч нужно переключаться вниз']
        },
        specOverrides: {
          engineName: { en: '1.0 TSI (115) I3 Turbo', de: '1.0 TSI (115) Dreizylinder-Turbo', ru: '1.0 TSI (115) R3 Турбо' },
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,300 kg',
          sprint0100: '9.6 s',
          topSpeed: '196 km/h',
          realWorldFuel: '5.0–5.8 L/100km',
          tankRange: '50 L (~925 km)',
          euroNorm: 'Euro 6 / 6d-TEMP',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          transmissionDriveline: { score: 7.9, badges: {
            en: ['6-MT • No DMF', 'Crisp Everyday Shift'],
            de: ['6-Gang ohne ZMS', 'Saubere Schaltung'],
            ru: ['6-МКПП без ДММ', 'Чёткий выбор передач']
          } },
          buildQualityRust: { score: 8.0, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.8, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.6, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 7.8, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 8.0, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.1, badges: {
            en: ['1,300 kg Braked', '510 kg Payload'],
            de: ['1,300 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,300 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 6.4, badges: {
            en: ['9.6 s 0–100 km/h', '196 km/h Top'],
            de: ['9,6 s 0–100 km/h', '196 km/h Spitze'],
            ru: ['9,6 s 0–100 км/ч', 'Макс. 196 км/ч']
          } },
          handlingAgility: { score: 7.4, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 8.2, badges: {
            en: ['5.0–5.8 L/100km', '50 L (~925 km)'],
            de: ['5,0–5,8 L/100km', '50 L (~925 km)'],
            ru: ['5,0–5,8 л/100 км', '50 L (~925 km)']
          } },
          taxInsuranceNorm: { score: 8.8, badges: {
            en: ['Euro 6d-TEMP', 'Low Petrol Tax'],
            de: ['Euro 6d-TEMP', 'Günstige Steuer'],
            ru: ['Euro 6d-TEMP', 'Низкий налог']
          } },
          maintenanceRepairCosts: {
            score: 8.1,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & intake air filter service', de: 'Zündkerzen & Luftfilter-Service', ru: 'Свечи зажигания и воздушный фильтр' }, cost: '€170–€280' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA211 timing belt kit, idlers & coolant flush', de: 'EA211 Zahnriemen-Satz inkl. Rollen & Kühlmittel', ru: 'Замена ремня ГРМ EA211, роликов и антифриза' }, cost: '€620–€950' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & serpentine drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Thermostat / water-pump housing replacement', de: 'Wasserpumpen-/Thermostatmodul erneuern', ru: 'Замена модуля помпы и термостата' }, cost: '€480–€780', risk: { en: 'Coolant leak and engine overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев двигателя' }, damage: '€1,800–€3,200' },
                { when: { en: '110,000–165,000 km', de: '110.000–165.000 km', ru: '110–165 тыс. км' }, action: { en: 'Turbo wastegate linkage & intake valve clean', de: 'Turbolader-Gestänge & Einlassventile reinigen', ru: 'Актуатор вестгейта и чистка впускных клапанов' }, cost: '€420–€880', risk: { en: 'Boost limp mode or cold-start misfires', de: 'Ladedruck-Notlauf oder Kaltlauf-Aussetzer', ru: 'Аварийный режим наддува или троение' }, damage: '€1,400–€2,600' },
                { when: { en: '140,000–195,000 km', de: '140.000–195.000 km', ru: '140–195 тыс. км' }, action: { en: 'Front wishbone rear bushes & strut top-mount bearings', de: 'Querlenkerbuchsen vorn & Domlager erneuern', ru: 'Замена сайлентблоков рычагов и опор стоек' }, cost: '€320–€550', risk: { en: 'Front axle clunks & uneven tyre shoulder wear', de: 'Poltern vorn & einseitiger Reifenverschleiß', ru: 'Стуки спереди и неравномерный износ шин' }, damage: '€900–€1,400' }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.4-tgi-110',
        engineRef: 'vag-1.4-tgi-110',
        defaultGearboxId: 'mq200-6mt',
        gearboxes: [
          { id: 'mq200-6mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€9,600',
            specOverrides: {
              sprint0100: '10.9 s',
              topSpeed: '194 km/h',
              realWorldFuel: '4.1 kg CNG'
            },
            subStatDeltas: {
              transmissionDriveline: { score: 6.5, badges: {
                en: ['Dry 7-DSG (Check Creep)'],
                de: ['Flinkes Trocken-7-DSG'],
                ru: ['Сухой 7-DSG (проверьте)']
              } },
              accelerationOvertaking: { score: 5.8, badges: {
                en: ['10.9s 0–100 km/h'],
                de: ['10,9s 0–100 km/h'],
                ru: ['10,9с 0–100 км/ч']
              } },
              efficiencyFuel: { score: 8.8, badges: {
                en: ['4.1 kg CNG (~350 km)', '15 kg CNG + 50 L'],
                de: ['4,1 kg CNG (~350 km)', '15 kg CNG + 50 L'],
                ru: ['4,1 кг метана (~350 км)', '15 кг метана + 50 л']
              } }
            }
          }
        ],
        buyerFitGroup: 'tgi-cng',
        dossierGroup: 'mqb-standard',
        isDefault: false,
        fuelType: 'petrol',
        hp: 110,
        drivetrain: 'FWD',
        engineBadge: '1.4 TGI CNG • 110 HP',
        engineSubLabel: { en: 'CPWA (03/2014–08/2018) • 6-MT • 200 Nm', de: 'CPWA (03/2014–08/2018) • 6-Gang • 200 Nm', ru: 'CPWA (03/2014–08/2018) • 6-МКПП • 200 Н·м' },
        originalMsrp: { en: '€22,190 New', de: '22.190 € Neu', ru: '€22 190 новый' },
        estUsedPrice: '€8,800',
        perkLabel: { en: 'Full 50 L Petrol Tank + CNG • Ultra-Low Costs', de: '50 L Benzin-Reserve + CNG • Extrem sparsam', ru: 'Бак 50 л + метан CNG • Копеечный пробег' },
        remarkablePositives: {
          en: ['Reinforced EA211 valvetrain built specifically for CNG', 'Smooth 200 Nm torque & bivalent 1,250 km combined range', 'Keeps full 50 L petrol tank alongside 15 kg CNG', 'Quiet ~68 dB cabin & strong 5★ Euro NCAP shell', 'Diesel-beating €5–6/100km CNG fuel bill & low tax'],
          de: ['Verstärkter EA211-Kopf ab Werk für Erdgas (CNG)', 'Ruhige 200 Nm & bis zu 1.250 km Gesamt-Reichweite', 'Voller 50-Liter-Benzintank zusätzlich zu 15 kg CNG', 'Ruhige ~68-dB-Kabine & 5★ Euro NCAP', 'Minimaler CNG-Verbrauch (~4,0 kg/100km) & kaum Steuer'],
          ru: ['Усиленная ГБЦ EA211 заводской версии под метан', 'Ровные 200 Н·м и общий запас хода до 1 250 км', 'Полноценный бак 50 л бензина плюс 15 кг CNG', 'Тихий салон ~68 дБ и 5★ Euro NCAP', 'Минимальные траты на топливо и низкий налог']
        },
        notableNegatives: {
          en: ['CNG pressure regulator & tank inspections add upkeep', 'Gentle 10.9 s sprint with ~125 kg extra tank weight', 'Underfloor tanks shrink boot down to 275 L', 'Heavier rear end thumps over sharp bumps', 'Low demand where public CNG pumps are scarce'],
          de: ['Gas-Druckregler & regelmäßige GAP-Tankprüfungen nötig', 'Gemächliche 10,9 s durch ~125 kg Tank-Mehrgewicht', 'Unterflur-Tanks kürzen Kofferraum auf 275 L', 'Mehrgewicht hinten lässt Querfugen trockener wirken', 'Geringere Nachfrage abseits dichter CNG-Netze'],
          ru: ['Газовый редуктор и проверка баллонов усложняют ТО', 'Спокойные 10,9 с из-за массы баллонов (+125 кг)', 'Баллоны под полом урезают багажник до 275 л', 'Тяжелее корма на стыках и лежачих полицейских', 'Сложнее продать в регионах без метановых АГНКС']
        },
        specOverrides: {
          engineName: { en: '1.4 TGI CNG I4 Turbo', de: '1.4 TGI CNG Reihenvierzylinder Turbo', ru: '1.4 TGI CNG R4 Турбо' },
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,400 kg',
          sprint0100: '10.9 s',
          topSpeed: '194 km/h',
          realWorldFuel: '4.0 kg CNG',
          tankRange: '15 kg CNG + 50 L (~1,250 km)',
          euroNorm: 'Euro 6 (CNG)',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierLowMod',
          bootVolume: '275 L / 1,105 L',
          seatUtility: { en: '60/40 Split · Fixed Lower Floor (CNG)', de: '60/40 klappbar · Erhöhter Boden (CNG)', ru: 'Спинка 60/40 · Высокий пол (CNG)' },
          payloadRoof: '460 kg · 75 kg Roof'
        },
        subStats: {
          transmissionDriveline: { score: 7.9, badges: {
            en: ['6-MT • 200 Nm CNG', 'Optional Dry 7-DSG'],
            de: ['6-Gang · CNG', 'Optional 7-DSG'],
            ru: ['6-МКПП · Метан', 'Опц. 7-DSG']
          } },
          buildQualityRust: { score: 8.0, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.8, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.5, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 7.6, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 7.8, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 5.4, badges: {
            en: ['275L Smaller Boot', 'Underfloor CNG Tanks'],
            de: ['275L kleinerer Kofferraum', 'Unterflur-Gastanks'],
            ru: ['Багажник 275л', 'Баллоны под полом']
          } },
          payloadTowing: { score: 7.0, badges: {
            en: ['1,400 kg Braked', '510 kg Payload'],
            de: ['1,400 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,400 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 5.5, badges: {
            en: ['10.9 s 0–100 km/h', '194 km/h Top'],
            de: ['10,9 s 0–100 km/h', '194 km/h Spitze'],
            ru: ['10,9 s 0–100 км/ч', 'Макс. 194 км/ч']
          } },
          handlingAgility: { score: 7.1, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 9.4, badges: {
            en: ['4.0 kg CNG', '15 kg + 50 L'],
            de: ['4,0 kg CNG', '15 kg + 50 L'],
            ru: ['4,0 kg CNG', '15 kg + 50 L']
          } },
          taxInsuranceNorm: { score: 9.1, badges: {
            en: ['Euro 6 CNG', 'Ultra-Low Tax'],
            de: ['Euro 6 CNG', 'Minimal-Steuer'],
            ru: ['Euro 6 CNG', 'Минимальный налог']
          } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'CNG-grade spark plugs & air filter service', de: 'CNG-Zündkerzen & Luftfilter erneuern', ru: 'Свечи зажигания под CNG и воздушный фильтр' }, cost: '€180–€290' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA211 timing belt kit, tensioners & coolant', de: 'EA211 Zahnriemen-Satz inkl. Rollen & Kühlmittel', ru: 'Замена комплекта ГРМ EA211 и антифриза' }, cost: '€640–€980' },
                { when: { en: 'Every 2 Years / 60,000 km', de: 'Alle 2 Jahre / 60.000 km', ru: 'Раз в 2 года / 60 000 км' }, action: { en: 'CNG tank corrosion & high-pressure valve inspection', de: 'CNG-Gastank- & Druckregler-Prüfung (GAP)', ru: 'Осмотр баллонов CNG и клапанов высокого давления' }, cost: '€110–€220' }
              ],
              critical: [
                { when: { en: '90,000–145,000 km', de: '90.000–145.000 km', ru: '90–145 тыс. км' }, action: { en: 'CNG pressure regulator & gas injector rail service', de: 'CNG-Druckregler & Gas-Einblasventile überholen', ru: 'Ревизия редуктора CNG и газовых форсунок' }, cost: '€550–€980', risk: { en: 'Car drops out of gas mode onto petrol only', de: 'Umschaltstörung — läuft nur noch auf Benzin', ru: 'Отключение газового режима, езда только на бензине' }, damage: '€1,400–€2,300' },
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Thermostat / water-pump housing replacement', de: 'Wasserpumpen-/Thermostatmodul erneuern', ru: 'Замена модуля помпы и термостата' }, cost: '€480–€780', risk: { en: 'Coolant leak and engine overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев двигателя' }, damage: '€1,800–€3,200' },
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Rear coil springs & bump stops under extra tank weight', de: 'Hinterachsfedern & Puffer (höheres Tankgewicht)', ru: 'Замена задних пружин из-за массы баллонов' }, cost: '€320–€520', risk: { en: 'Sagging rear stance & bottoming over speed bumps', de: 'Hängendes Heck & Durchschlagen bei Bodenwellen', ru: 'Проседание кормы и пробои на лежачих полицейских' }, damage: '€750–€1,100' }
              ]
            }
          },
          depreciationResale: { score: 8.5, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.4-tsi-125',
        engineRef: 'vag-1.4-tsi-125',
        defaultGearboxId: 'mq250-6mt',
        gearboxes: [
          { id: 'mq250-6mt', isDefault: true }
        ],
        buyerFitGroup: 'tsi-mid',
        dossierGroup: 'mqb-standard',
        isDefault: false,
        fuelType: 'petrol',
        hp: 125,
        drivetrain: 'FWD',
        engineBadge: '1.4 TSI (122/125) • 125 HP',
        engineSubLabel: { en: 'CMBA / CXSA / CZCA (11/2012–08/2018) • 6-MT • 200 Nm', de: 'CMBA / CXSA / CZCA (11/2012–08/2018) • 6-Gang • 200 Nm', ru: 'CMBA / CXSA / CZCA (11/2012–08/2018) • 6-МКПП • 200 Н·м' },
        originalMsrp: { en: '€21,390 New', de: '21.390 € Neu', ru: '€21 390 новый' },
        estUsedPrice: '€9,800',
        perkLabel: { en: 'Simpler Non-ACT EA211 • Manual Sweet Spot', de: 'Ohne Zylinderabschaltung • Haltbarer Handschalter', ru: 'Простой EA211 без ACT • Надёжная механика' },
        remarkablePositives: {
          en: ['Proven belt-driven EA211 without ACT complexity', 'Crisp 9.1 s 0–100 & smooth 200 Nm from 1,400 rpm', '380 L / 1,210 L boot & 1,400 kg braked tow', 'Manual-only MQ250 avoids dry DQ200 DSG wear', '5.3–6.1 L/100km & lower price than Golf VII'],
          de: ['Robuster EA211 ohne ACT-Zylinderabschaltung', 'Flotte 9,1 s auf 100 & ruhige 200 Nm ab 1.400/min', '380 L Kofferraum & 1.400 kg Anhängelast', 'Reiner 6-Gang-Handschalter ohne Trocken-DSG-Risiko', '5,3–6,1 L/100km & günstiger als ein Golf VII'],
          ru: ['Простой ременной EA211 без системы отключения ACT', 'Бодрые 9,1 с до 100 и тяга 200 Н·м с 1 400 об/мин', 'Багажник 380 л и прицеп 1 400 кг', 'Только 6-МКПП — без риска сухого 7-DSG', 'Расход 5,3–6,1 л/100 км и выгоднее Golf VII']
        },
        notableNegatives: {
          en: ['Plastic water-pump/thermostat housing seepage common', 'Sub-180 HP Leon uses torsion-beam rear axle', 'No factory automatic/DSG pairing on 125 HP trim', 'Early pre-2017 halogen headlights are dim (seek LED)', 'Firm FR suspension lowers ride comfort on bad roads'],
          de: ['Kunststoff-Wasserpumpenmodul wird gern undicht', 'Unter 180 PS beim Leon nur Verbundlenker-Hinterachse', 'Bei 125 PS kein DSG verfügbar — nur Handschalter', 'Vor-2017-Halogenlicht schwach (auf Voll-LED achten)', 'Straffes FR-Fahrwerk poltert auf schlechtem Asphalt'],
          ru: ['Подтекание пластиковой помпы и термостата', 'У Leon до 180 л.с. сзади простая балка', 'Для 125 л.с. нет автомата DSG — только 6-МКПП', 'Базовый галоген слаб (ищите фары Full LED)', 'Жёсткая подвеска FR трясёт на разбитых дорогах']
        },
        specOverrides: {
          engineName: { en: '1.4 TSI (122/125) I4 Turbo', de: '1.4 TSI (122/125) Reihenvierzylinder Turbo', ru: '1.4 TSI (122/125) R4 Турбо' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,400 kg',
          sprint0100: '9.1 s',
          topSpeed: '203 km/h',
          realWorldFuel: '5.3–6.1 L/100km',
          tankRange: '50 L (~875 km)',
          euroNorm: 'Euro 5/6',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: {
            en: ['Durable 6-MT Only', 'No Dry-DSG Risk'],
            de: ['Nur 6-Gang-Handschalter', 'Ohne DSG-Risiko'],
            ru: ['Только 6-МКПП', 'Без риска сухого DSG']
          } },
          buildQualityRust: { score: 8.0, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.8, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.6, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 7.7, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 7.9, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.3, badges: {
            en: ['1,400 kg Braked', '510 kg Payload'],
            de: ['1,400 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,400 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 6.7, badges: {
            en: ['9.1 s 0–100 km/h', '203 km/h Top'],
            de: ['9,1 s 0–100 km/h', '203 km/h Spitze'],
            ru: ['9,1 s 0–100 км/ч', 'Макс. 203 км/ч']
          } },
          handlingAgility: { score: 7.5, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 7.9, badges: {
            en: ['5.3–6.1 L/100km', '50 L (~875 km)'],
            de: ['5,3–6,1 L/100km', '50 L (~875 km)'],
            ru: ['5,3–6,1 л/100 км', '50 L (~875 km)']
          } },
          taxInsuranceNorm: { score: 8.6, badges: {
            en: ['Euro 5/6', 'Low Petrol Tax'],
            de: ['Euro 5/6', 'Günstige Steuer'],
            ru: ['Euro 5/6', 'Низкий налог']
          } },
          maintenanceRepairCosts: {
            score: 8.0,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & intake air filter service', de: 'Zündkerzen & Luftfilter-Service', ru: 'Свечи зажигания и воздушный фильтр' }, cost: '€170–€280' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA211 timing belt kit, idlers & coolant flush', de: 'EA211 Zahnriemen-Satz inkl. Rollen & Kühlmittel', ru: 'Замена ремня ГРМ EA211, роликов и антифриза' }, cost: '€620–€950' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & serpentine drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Thermostat / water-pump housing replacement', de: 'Wasserpumpen-/Thermostatmodul erneuern', ru: 'Замена модуля помпы и термостата' }, cost: '€480–€780', risk: { en: 'Coolant leak and engine overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев двигателя' }, damage: '€1,800–€3,200' },
                { when: { en: '110,000–165,000 km', de: '110.000–165.000 km', ru: '110–165 тыс. км' }, action: { en: 'Turbo wastegate linkage & intake valve clean', de: 'Turbolader-Gestänge & Einlassventile reinigen', ru: 'Актуатор вестгейта и чистка впускных клапанов' }, cost: '€420–€880', risk: { en: 'Boost limp mode or cold-start misfires', de: 'Ladedruck-Notlauf oder Kaltlauf-Aussetzer', ru: 'Аварийный режим наддува или троение' }, damage: '€1,400–€2,600' },
                { when: { en: '140,000–195,000 km', de: '140.000–195.000 km', ru: '140–195 тыс. км' }, action: { en: 'Front wishbone rear bushes & strut top-mount bearings', de: 'Querlenkerbuchsen vorn & Domlager erneuern', ru: 'Замена сайлентблоков рычагов и опор стоек' }, cost: '€320–€550', risk: { en: 'Front axle clunks & uneven tyre shoulder wear', de: 'Poltern vorn & einseitiger Reifenverschleiß', ru: 'Стуки спереди и неравномерный износ шин' }, damage: '€900–€1,400' }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.4-tsi-140',
        engineRef: 'vag-1.4-tsi-140',
        defaultGearboxId: 'mq250-6mt',
        gearboxes: [
          { id: 'mq250-6mt', isDefault: true }
        ],
        buyerFitGroup: 'tsi-mid',
        dossierGroup: 'mqb-standard',
        isDefault: false,
        fuelType: 'petrol',
        hp: 140,
        drivetrain: 'FWD',
        engineBadge: '1.4 TSI (140) • 140 HP',
        engineSubLabel: { en: 'CHPA (11/2012–04/2014) • 6-MT • 250 Nm', de: 'CHPA (11/2012–04/2014) • 6-Gang • 250 Nm', ru: 'CHPA (11/2012–04/2014) • 6-МКПП • 250 Н·м' },
        originalMsrp: { en: '€22,190 New', de: '22.190 € Neu', ru: '€22 190 новый' },
        estUsedPrice: '€8,900',
        perkLabel: { en: 'Full 250 Nm Early Punch • Manual-Only', de: 'Volle 250 Nm früh • Reiner Handschalter', ru: 'Полноценные 250 Н·м • Только механика' },
        remarkablePositives: {
          en: ['Replaces bad twincharger 1.4 with clean EA211 belt', 'Punchy 250 Nm & brisk 8.2 s 0–100 sprint', '380 L / 1,210 L boot & 1,500 kg braked tow', 'Manual-only MQ250 keeps maintenance straightforward', '5.5–6.3 L/100km economy at an €8,900 used price'],
          de: ['Löst alte Kompressor-1.4 mit sauberem Zahnriemen ab', 'Kräftige 250 Nm & flotte 8,2 s auf 100 km/h', '380 L Kofferraum & 1.500 kg Anhängelast', 'Reines 6-Gang-Getriebe ohne DSG-Folgekosten', '5,5–6,3 L/100km Praxiswert ab rund 8.900 €'],
          ru: ['Сменил проблемный Twincharger на ременной EA211', 'Бодрые 250 Н·м и резвые 8,2 с до 100 км/ч', 'Багажник 380 л и прицеп 1 500 кг', 'Только 6-МКПП без лишних рисков по коробке', 'Расход 5,5–6,3 л/100 км и цена ~€8 900']
        },
        notableNegatives: {
          en: ['Early 2012–14 CHPA needs cam-phaser & pump checks', 'No automatic option paired to 140 HP Leon', 'Light torsion-beam rear feels firmer on FR trims', 'Early Euro 5 rating & pre-facelift 5.8" screen', 'Direct-injection carbon buildup after 120k km'],
          de: ['Frühe 2012–14er CHPA brauchen Phasensteller-/Pumpen-Check', 'Beim Leon 140 PS ohne DSG-Automatik-Option', 'Verbundlenker-Hinterachse auf FR-Federn straff', 'Nur Euro 5 & kleiner 5,8"-Bildschirm ab Werk', 'Verkokung an Einlassventilen ab ca. 120 Tkm'],
          ru: ['Ранние CHPA 2012–14 требуют проверки помпы и фаз', 'Для 140 л.с. не предлагался автомат DSG', 'Сзади простая балка (жёстче на версии FR)', 'Стандарт Euro 5 и ранний экран 5,8 дюйма', 'Нагар на впускных клапанах после 120 тыс. км']
        },
        specOverrides: {
          engineName: { en: '1.4 TSI (140) I4 Turbo', de: '1.4 TSI (140) Reihenvierzylinder Turbo', ru: '1.4 TSI (140) R4 Турбо' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '8.2 s',
          topSpeed: '211 km/h',
          realWorldFuel: '5.5–6.3 L/100km',
          tankRange: '50 L (~850 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.2, badges: {
            en: ['Durable 6-MT Only', '250 Nm Rated'],
            de: ['Nur 6-Gang-Handschalter', 'Bis 250 Nm fest'],
            ru: ['Только 6-МКПП', 'Запас 250 Н·м']
          } },
          buildQualityRust: { score: 7.9, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.7, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.5, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 7.6, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 7.8, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.5, badges: {
            en: ['1,500 kg Braked', '510 kg Payload'],
            de: ['1,500 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,500 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 7.4, badges: {
            en: ['8.2 s 0–100 km/h', '211 km/h Top'],
            de: ['8,2 s 0–100 km/h', '211 km/h Spitze'],
            ru: ['8,2 s 0–100 км/ч', 'Макс. 211 км/ч']
          } },
          handlingAgility: { score: 7.6, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 7.7, badges: {
            en: ['5.5–6.3 L/100km', '50 L (~850 km)'],
            de: ['5,5–6,3 L/100km', '50 L (~850 km)'],
            ru: ['5,5–6,3 л/100 км', '50 L (~850 km)']
          } },
          taxInsuranceNorm: { score: 8.3, badges: {
            en: ['Euro 5', 'Low-Mod Tax'],
            de: ['Euro 5', 'Niedrig-mittlere Steuer'],
            ru: ['Euro 5', 'Умеренный налог']
          } },
          maintenanceRepairCosts: {
            score: 7.8,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & intake air filter service', de: 'Zündkerzen & Luftfilter-Service', ru: 'Свечи зажигания и воздушный фильтр' }, cost: '€170–€280' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA211 timing belt kit, idlers & coolant flush', de: 'EA211 Zahnriemen-Satz inkl. Rollen & Kühlmittel', ru: 'Замена ремня ГРМ EA211, роликов и антифриза' }, cost: '€620–€950' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & serpentine drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Thermostat / water-pump housing replacement', de: 'Wasserpumpen-/Thermostatmodul erneuern', ru: 'Замена модуля помпы и термостата' }, cost: '€480–€780', risk: { en: 'Coolant leak and engine overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев двигателя' }, damage: '€1,800–€3,200' },
                { when: { en: '110,000–165,000 km', de: '110.000–165.000 km', ru: '110–165 тыс. км' }, action: { en: 'Turbo wastegate linkage & intake valve clean', de: 'Turbolader-Gestänge & Einlassventile reinigen', ru: 'Актуатор вестгейта и чистка впускных клапанов' }, cost: '€420–€880', risk: { en: 'Boost limp mode or cold-start misfires', de: 'Ladedruck-Notlauf oder Kaltlauf-Aussetzer', ru: 'Аварийный режим наддува или троение' }, damage: '€1,400–€2,600' },
                { when: { en: '140,000–195,000 km', de: '140.000–195.000 km', ru: '140–195 тыс. км' }, action: { en: 'Front wishbone rear bushes & strut top-mount bearings', de: 'Querlenkerbuchsen vorn & Domlager erneuern', ru: 'Замена сайлентблоков рычагов и опор стоек' }, cost: '€320–€550', risk: { en: 'Front axle clunks & uneven tyre shoulder wear', de: 'Poltern vorn & einseitiger Reifenverschleiß', ru: 'Стуки спереди и неравномерный износ шин' }, damage: '€900–€1,400' }
              ]
            }
          },
          depreciationResale: { score: 8.5, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.4-tsi-150',
        engineRef: 'vag-1.4-tsi-150-cod',
        defaultGearboxId: 'mq250-6mt',
        gearboxes: [
          { id: 'mq250-6mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€13,200',
            specOverrides: {
              sprint0100: '8.0 s',
              topSpeed: '215 km/h',
              realWorldFuel: '5.3–6.1 L/100km'
            },
            subStatDeltas: {
              transmissionDriveline: { score: 6.5, badges: {
                en: ['Dry 7-DSG (Check Creep)'],
                de: ['Flinkes Trocken-7-DSG'],
                ru: ['Сухой 7-DSG (проверьте)']
              } },
              accelerationOvertaking: { score: 7.8, badges: {
                en: ['8.0s 0–100 km/h'],
                de: ['8,0s 0–100 km/h'],
                ru: ['8,0с 0–100 км/ч']
              } },
              efficiencyFuel: { score: 7.9, badges: {
                en: ['5.3–6.1 L/100km', '50L Tank Range'],
                de: ['5,3–6,1 L/100km', '50L Reichweite'],
                ru: ['5,3–6,1 л/100 км', 'Бак 50 л']
              } }
            }
          }
        ],
        buyerFitGroup: 'tsi-mid',
        dossierGroup: 'mqb-standard',
        isDefault: true,
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '1.4 TSI ACT (150) • 150 HP',
        engineSubLabel: { en: 'CZDA / CZEA (04/2014–08/2018) • 6-MT • 250 Nm', de: 'CZDA / CZEA (04/2014–08/2018) • 6-Gang • 250 Nm', ru: 'CZDA / CZEA (04/2014–08/2018) • 6-МКПП • 250 Н·м' },
        originalMsrp: { en: '€23,490 New', de: '23.490 € Neu', ru: '€23 490 новый' },
        estUsedPrice: '€12,200',
        perkLabel: { en: 'Lineup Sweet Spot • 8.0 s Sprint & 250 Nm', de: 'Preis-Leistungs-Tipp • 8,0 s & 250 Nm', ru: 'Оптимальный выбор • 8,0 с и 250 Н·м' },
        remarkablePositives: {
          en: ['Proven belt-driven EA211 without 1.5 kangarooing', 'Light ~1,240 kg weight hits 100 km/h in 8.0 s', '380 L / 1,210 L boot & 1,500 kg braked tow', 'Available as 2017+ facelift with Full LED & CarPlay', '5.3–6.1 L/100km efficiency & fast EU resale'],
          de: ['Robuster EA211 ohne 1.5-TSI-Ruckelprobleme', 'Nur ~1.240 kg Gewicht — flotte 8,0 s auf 100', '380 L Kofferraum & 1.500 kg Anhängelast', 'Ab 2017 als Facelift mit Voll-LED & CarPlay', 'Sparsame 5,3–6,1 L/100km & hohe Nachfrage'],
          ru: ['Проверенный ременной EA211 без рывков 1.5 TSI', 'Малый вес (~1 240 кг) даёт быстрый разгон 8,0 с', 'Багажник 380 л и прицеп 1 500 кг', 'Доступен в рестайлинге 2017+ с Full LED и CarPlay', 'Расход 5,3–6,1 л/100 км и высокая ликвидность']
        },
        notableNegatives: {
          en: ['Water pump seepage & turbo wastegate rod rattle', 'DQ200 dry 7-DSG needs clean uphill-creep test', 'Torsion-beam rear axle firms up FR ride quality', 'ACT cylinder deactivation vibrates faintly at cruise', '€12k–€14k facelift FR units overlap 1.5 TSI prices'],
          de: ['Wasserpumpenmodul & Lader-Gestänge prüfen', 'Trocken-7-DSG (DQ200) am Berg warm testen', 'Verbundlenker-Hinterachse auf FR-Federn straffer', '2-Zylinder-ACT teils durch leichtes Brummen spürbar', 'Gute 2017+ FR kosten fast so viel wie 1.5 TSI'],
          ru: ['Течь модуля помпы и дребезг актуатора турбины', 'Сухой 7-DSG DQ200 требует теста на подъёмах', 'Задняя балка жестковата в версии FR', 'Режим 2 цилиндров ACT слегка ощутим на круизе', 'Рестайлинг FR почти догнал по цене 1.5 TSI']
        },
        specOverrides: {
          engineName: { en: '1.4 TSI ACT (150) I4 Turbo', de: '1.4 TSI ACT (150) Reihenvierzylinder Turbo', ru: '1.4 TSI ACT (150) R4 Турбо' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '8.0 s',
          topSpeed: '215 km/h',
          realWorldFuel: '5.3–6.1 L/100km',
          tankRange: '50 L (~875 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: {
            en: ['Crisp 6-MT • No DMF Risk', 'Optional Dry 7-DSG'],
            de: ['6-Gang Serie', 'Optional Trocken-7-DSG'],
            ru: ['6-МКПП в базе', 'Опц. сухой 7-DSG']
          } },
          buildQualityRust: { score: 8.0, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.8, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.7, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 7.9, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 8.0, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.5, badges: {
            en: ['1,500 kg Braked', '510 kg Payload'],
            de: ['1,500 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,500 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 7.6, badges: {
            en: ['8.0 s 0–100 km/h', '215 km/h Top'],
            de: ['8,0 s 0–100 km/h', '215 km/h Spitze'],
            ru: ['8,0 s 0–100 км/ч', 'Макс. 215 км/ч']
          } },
          handlingAgility: { score: 7.7, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 7.9, badges: {
            en: ['5.3–6.1 L/100km', '50 L (~875 km)'],
            de: ['5,3–6,1 L/100km', '50 L (~875 km)'],
            ru: ['5,3–6,1 л/100 км', '50 L (~875 km)']
          } },
          taxInsuranceNorm: { score: 8.4, badges: {
            en: ['Euro 6', 'Low-Mod Tax'],
            de: ['Euro 6', 'Niedrig-mittlere Steuer'],
            ru: ['Euro 6', 'Умеренный налог']
          } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & intake air filter service', de: 'Zündkerzen & Luftfilter-Service', ru: 'Свечи зажигания и воздушный фильтр' }, cost: '€170–€280' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA211 timing belt kit, idlers & coolant flush', de: 'EA211 Zahnriemen-Satz inkl. Rollen & Kühlmittel', ru: 'Замена ремня ГРМ EA211, роликов и антифриза' }, cost: '€620–€950' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & serpentine drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Thermostat / water-pump housing replacement', de: 'Wasserpumpen-/Thermostatmodul erneuern', ru: 'Замена модуля помпы и термостата' }, cost: '€480–€780', risk: { en: 'Coolant leak and engine overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев двигателя' }, damage: '€1,800–€3,200' },
                { when: { en: '110,000–165,000 km', de: '110.000–165.000 km', ru: '110–165 тыс. км' }, action: { en: 'Turbo wastegate linkage & intake valve clean', de: 'Turbolader-Gestänge & Einlassventile reinigen', ru: 'Актуатор вестгейта и чистка впускных клапанов' }, cost: '€420–€880', risk: { en: 'Boost limp mode or cold-start misfires', de: 'Ladedruck-Notlauf oder Kaltlauf-Aussetzer', ru: 'Аварийный режим наддува или троение' }, damage: '€1,400–€2,600' },
                { when: { en: '140,000–195,000 km', de: '140.000–195.000 km', ru: '140–195 тыс. км' }, action: { en: 'Front wishbone rear bushes & strut top-mount bearings', de: 'Querlenkerbuchsen vorn & Domlager erneuern', ru: 'Замена сайлентблоков рычагов и опор стоек' }, cost: '€320–€550', risk: { en: 'Front axle clunks & uneven tyre shoulder wear', de: 'Poltern vorn & einseitiger Reifenverschleiß', ru: 'Стуки спереди и неравномерный износ шин' }, damage: '€900–€1,400' }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.5-tgi-130',
        engineRef: 'vag-1.5-tgi-130',
        defaultGearboxId: 'mq250-6mt',
        gearboxes: [
          { id: 'mq250-6mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€13,900',
            specOverrides: {
              sprint0100: '9.9 s',
              topSpeed: '206 km/h',
              realWorldFuel: '4.0 kg CNG'
            },
            subStatDeltas: {
              transmissionDriveline: { score: 6.5, badges: {
                en: ['Dry 7-DSG (Check Creep)'],
                de: ['Flinkes Trocken-7-DSG'],
                ru: ['Сухой 7-DSG (проверьте)']
              } },
              accelerationOvertaking: { score: 6.2, badges: {
                en: ['9.9s 0–100 km/h'],
                de: ['9,9s 0–100 km/h'],
                ru: ['9,9с 0–100 км/ч']
              } },
              efficiencyFuel: { score: 8.9, badges: {
                en: ['4.0 kg CNG (~430 km)', '17.3 kg CNG + 9 L'],
                de: ['4,0 kg CNG (~430 km)', '17,3 kg CNG + 9 L'],
                ru: ['4,0 кг метана (~430 км)', '17,3 кг метана + 9 л']
              } }
            }
          }
        ],
        buyerFitGroup: 'tgi-cng',
        dossierGroup: 'mqb-standard',
        isDefault: false,
        fuelType: 'petrol',
        hp: 130,
        drivetrain: 'FWD',
        engineBadge: '1.5 TGI CNG • 130 HP',
        engineSubLabel: { en: 'DHFA (01/2019–04/2020) • 6-MT / 7-DSG • 200 Nm', de: 'DHFA (01/2019–04/2020) • 6-Gang / 7-DSG • 200 Nm', ru: 'DHFA (01/2019–04/2020) • 6-МКПП / 7-DSG • 200 Н·м' },
        originalMsrp: { en: '€26,490 New', de: '26.490 € Neu', ru: '€26 490 новый' },
        estUsedPrice: '€12,800',
        perkLabel: { en: '430 km CNG Range • Tiny 9 L Petrol Backup', de: '430 km CNG-Reichweite • Nur 9 L Benzin-Reserve', ru: '430 км на метане • Резерв всего 9 л' },
        remarkablePositives: {
          en: ['Updated Miller-cycle EA211 evo CNG powerplant', '130 HP & 200 Nm drops 0–100 to 9.8–9.9 s', '2019–20 facelift cabin with CarPlay & Full LED', 'Larger 17.3 kg tanks stretch CNG leg to ~430 km', 'Lowest Euro 6d-TEMP fuel cost & tax'],
          de: ['Moderner EA211-evo-CNG-Motor (Miller-Zyklus)', '130 PS & 200 Nm verkürzen Sprint auf 9,8 s', '2019–20er Facelift mit CarPlay & Voll-LED', 'Größere 17,3-kg-Tanks für ca. 430 km Gasbetrieb', 'Sauberstes Euro 6d-TEMP & minimale Spritkosten'],
          ru: ['Обновлённый метановый EA211 evo (цикл Миллера)', '130 л.с. и 200 Н·м разгоняют до 100 км/ч за 9,8 с', 'Рестайлинг 2019–20 с CarPlay и Full LED', 'Увеличенный запас 17,3 кг газа (~430 км хода)', 'Чистый Euro 6d-TEMP и копеечная стоимость км']
        },
        notableNegatives: {
          en: ['High-pressure regulator & GAP tank check costs', 'Tiny 9 L emergency petrol tank forces CNG reliance', 'CNG tanks trim boot to 275 L & limit towing', 'Optional DQ200 dry 7-DSG dislikes heavy jams', 'Narrow resale buyer pool if CNG network shrinks'],
          de: ['Gas-Druckregler & GAP-Tankprüfung einplanen', 'Mini-9-L-Benzintank erfordert gutes CNG-Netz', 'Tanks kürzen Kofferraum auf 275 L', 'Optionales Trocken-7-DSG im Stau anfälliger', 'Schmaler Käuferkreis bei dünnem Tanknetz'],
          ru: ['Дорогостоящий редуктор CNG и освидетельствование', 'Резервный бак бензина всего 9 л (~130 км)', 'Баллоны урезают багажник до 275 л', 'Опциональный сухой 7-DSG боится частых пробок', 'Узкий круг покупателей на вторичном рынке']
        },
        specOverrides: {
          engineName: { en: '1.5 TGI CNG I4 Turbo', de: '1.5 TGI CNG Reihenvierzylinder Turbo', ru: '1.5 TGI CNG R4 Турбо' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,400 kg',
          sprint0100: '9.8 s',
          topSpeed: '206 km/h',
          realWorldFuel: '3.9 kg CNG',
          tankRange: '17.3 kg CNG + 9 L (~550 km)',
          euroNorm: 'Euro 6d-TEMP (CNG)',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierLowMod',
          bootVolume: '275 L / 1,105 L',
          seatUtility: { en: '60/40 Split · Fixed Lower Floor (CNG)', de: '60/40 klappbar · Erhöhter Boden (CNG)', ru: 'Спинка 60/40 · Высокий пол (CNG)' },
          payloadRoof: '460 kg · 75 kg Roof'
        },
        subStats: {
          transmissionDriveline: { score: 8.0, badges: {
            en: ['6-MT Standard', 'Optional Dry 7-DSG'],
            de: ['6-Gang Serie', 'Optional 7-DSG'],
            ru: ['6-МКПП в базе', 'Опц. сухой 7-DSG']
          } },
          buildQualityRust: { score: 8.0, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.8, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.6, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 7.9, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 8.0, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 5.4, badges: {
            en: ['275L Smaller Boot', 'Tiny 9L Petrol Backup'],
            de: ['275L kleiner Kofferraum', 'Nur 9L Benzin-Notreserve'],
            ru: ['Багажник 275л', 'Резерв 9 л бензина']
          } },
          payloadTowing: { score: 7.0, badges: {
            en: ['1,400 kg Braked', '510 kg Payload'],
            de: ['1,400 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,400 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 6.3, badges: {
            en: ['9.8 s 0–100 km/h', '206 km/h Top'],
            de: ['9,8 s 0–100 km/h', '206 km/h Spitze'],
            ru: ['9,8 s 0–100 км/ч', 'Макс. 206 км/ч']
          } },
          handlingAgility: { score: 7.2, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 9.5, badges: {
            en: ['3.9 kg CNG', '17.3 kg + 9 L'],
            de: ['3,9 kg CNG', '17.3 kg + 9 L'],
            ru: ['3,9 kg CNG', '17.3 kg + 9 L']
          } },
          taxInsuranceNorm: { score: 9.1, badges: {
            en: ['Euro 6d-TEMP', 'Ultra-Low Tax'],
            de: ['Euro 6d-TEMP', 'Minimal-Steuer'],
            ru: ['Euro 6d-TEMP', 'Минимальный налог']
          } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'CNG-grade spark plugs & air filter service', de: 'CNG-Zündkerzen & Luftfilter erneuern', ru: 'Свечи зажигания под CNG и воздушный фильтр' }, cost: '€180–€290' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA211 timing belt kit, tensioners & coolant', de: 'EA211 Zahnriemen-Satz inkl. Rollen & Kühlmittel', ru: 'Замена комплекта ГРМ EA211 и антифриза' }, cost: '€640–€980' },
                { when: { en: 'Every 2 Years / 60,000 km', de: 'Alle 2 Jahre / 60.000 km', ru: 'Раз в 2 года / 60 000 км' }, action: { en: 'CNG tank corrosion & high-pressure valve inspection', de: 'CNG-Gastank- & Druckregler-Prüfung (GAP)', ru: 'Осмотр баллонов CNG и клапанов высокого давления' }, cost: '€110–€220' }
              ],
              critical: [
                { when: { en: '90,000–145,000 km', de: '90.000–145.000 km', ru: '90–145 тыс. км' }, action: { en: 'CNG pressure regulator & gas injector rail service', de: 'CNG-Druckregler & Gas-Einblasventile überholen', ru: 'Ревизия редуктора CNG и газовых форсунок' }, cost: '€550–€980', risk: { en: 'Car drops out of gas mode onto petrol only', de: 'Umschaltstörung — läuft nur noch auf Benzin', ru: 'Отключение газового режима, езда только на бензине' }, damage: '€1,400–€2,300' },
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Thermostat / water-pump housing replacement', de: 'Wasserpumpen-/Thermostatmodul erneuern', ru: 'Замена модуля помпы и термостата' }, cost: '€480–€780', risk: { en: 'Coolant leak and engine overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев двигателя' }, damage: '€1,800–€3,200' },
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Rear coil springs & bump stops under extra tank weight', de: 'Hinterachsfedern & Puffer (höheres Tankgewicht)', ru: 'Замена задних пружин из-за массы баллонов' }, cost: '€320–€520', risk: { en: 'Sagging rear stance & bottoming over speed bumps', de: 'Hängendes Heck & Durchschlagen bei Bodenwellen', ru: 'Проседание кормы и пробои на лежачих полицейских' }, damage: '€750–€1,100' }
              ]
            }
          },
          depreciationResale: { score: 8.9, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.5-tsi-130',
        engineRef: 'vag-1.5-tsi-130',
        defaultGearboxId: 'mq250-6mt',
        gearboxes: [
          { id: 'mq250-6mt', isDefault: true }
        ],
        buyerFitGroup: 'tsi-evo',
        dossierGroup: 'mqb-standard',
        isDefault: false,
        fuelType: 'petrol',
        hp: 130,
        drivetrain: 'FWD',
        engineBadge: '1.5 TSI EVO (130) • 130 HP',
        engineSubLabel: { en: 'DACA (09/2018–04/2020) • 6-MT • 200 Nm', de: 'DACA (09/2018–04/2020) • 6-Gang • 200 Nm', ru: 'DACA (09/2018–04/2020) • 6-МКПП • 200 Н·м' },
        originalMsrp: { en: '€23,190 New', de: '23.190 € Neu', ru: '€23 190 новый' },
        estUsedPrice: '€12,800',
        perkLabel: { en: 'Miller-Cycle Efficiency • Latest 2018–20 Facelift', de: 'Miller-Zyklus-Sparsamkeit • Modernes Facelift', ru: 'Экономичный цикл Миллера • Свежий рестайлинг' },
        remarkablePositives: {
          en: ['Modern Miller-cycle 1.5 TSI belt drive + OPF', 'Smooth 200 Nm from 1,400 rpm & 9.4 s sprint', '380 L / 1,210 L boot & 1,400 kg braked tow', 'Late 2018–20 cabin with 8" touchscreen & LEDs', '5.1–5.9 L/100km economy & Euro 6d-TEMP norm'],
          de: ['Moderner Miller-Zyklus-1.5-TSI mit Zahnriemen & OPF', 'Ruhige 200 Nm ab 1.400/min & 9,4 s auf 100', '380 L Kofferraum & 1.400 kg Anhängelast', 'Späte 2018–20er Kabine mit 8"-Screen & Voll-LED', 'Sparsame 5,1–5,9 L/100km & Euro 6d-TEMP'],
          ru: ['Современный 1.5 TSI цикла Миллера с ремнём и OPF', 'Ровные 200 Н·м с 1 400 об/мин и разгон 9,4 с', 'Багажник 380 л и прицеп 1 400 кг', 'Свежий рестайлинг 2018–20 с экраном 8" и Full LED', 'Расход 5,1–5,9 л/100 км и Euro 6d-TEMP']
        },
        notableNegatives: {
          en: ['Early 2018 units need ECU fix for cold hesitation', 'Manual-only MQ250 pairing (no DSG on 130 HP)', 'Torsion-beam rear axle less plush than Golf 130', 'ACT & eco-coasting transitions feel noticeable', 'Used prices near 150 HP FR Leon examples'],
          de: ['Frühe 2018er brauchen Software-Update gegen Ruckeln', 'Bei 130 PS im Leon ohne DSG lieferbar', 'Im Leon Verbundlenker- statt Golf-Mehrlenkerachse', 'ACT-Abschaltung & Segeln spürbar abgestimmt', 'Preislich dicht am stärkeren 150-PS-Modell'],
          ru: ['Машины 2018 г. требуют прошивку от холодных рывков', 'Для 130 л.с. в Leon нет версии с DSG', 'Сзади простая балка (в отличие от Golf VII)', 'Переходы ACT ощущаются на малой нагрузке', 'По цене почти не дешевле версии 150 л.с.']
        },
        specOverrides: {
          engineName: { en: '1.5 TSI EVO (130) I4 Turbo', de: '1.5 TSI EVO (130) Reihenvierzylinder Turbo', ru: '1.5 TSI EVO (130) R4 Турбо' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,400 kg',
          sprint0100: '9.4 s',
          topSpeed: '206 km/h',
          realWorldFuel: '5.1–5.9 L/100km',
          tankRange: '50 L (~910 km)',
          euroNorm: 'Euro 6d-TEMP (OPF)',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.2, badges: {
            en: ['6-MT Only', 'Durable Belt Unit'],
            de: ['Nur 6-Gang-Handschalter', 'Ohne DSG-Risiko'],
            ru: ['Только 6-МКПП', 'Надёжная коробка']
          } },
          buildQualityRust: { score: 8.2, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.9, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.6, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 8.0, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 8.1, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.3, badges: {
            en: ['1,400 kg Braked', '510 kg Payload'],
            de: ['1,400 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,400 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 6.6, badges: {
            en: ['9.4 s 0–100 km/h', '206 km/h Top'],
            de: ['9,4 s 0–100 km/h', '206 km/h Spitze'],
            ru: ['9,4 s 0–100 км/ч', 'Макс. 206 км/ч']
          } },
          handlingAgility: { score: 7.5, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 8.1, badges: {
            en: ['5.1–5.9 L/100km', '50 L (~910 km)'],
            de: ['5,1–5,9 L/100km', '50 L (~910 km)'],
            ru: ['5,1–5,9 л/100 км', '50 L (~910 km)']
          } },
          taxInsuranceNorm: { score: 8.6, badges: {
            en: ['Euro 6d-TEMP', 'Low-Mod Tax'],
            de: ['Euro 6d-TEMP', 'Niedrig-mittlere Steuer'],
            ru: ['Euro 6d-TEMP', 'Умеренный налог']
          } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & intake air filter service', de: 'Zündkerzen & Luftfilter-Service', ru: 'Свечи зажигания и воздушный фильтр' }, cost: '€170–€280' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA211 timing belt kit, idlers & coolant flush', de: 'EA211 Zahnriemen-Satz inkl. Rollen & Kühlmittel', ru: 'Замена ремня ГРМ EA211, роликов и антифриза' }, cost: '€620–€950' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & serpentine drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Thermostat / water-pump housing replacement', de: 'Wasserpumpen-/Thermostatmodul erneuern', ru: 'Замена модуля помпы и термостата' }, cost: '€480–€780', risk: { en: 'Coolant leak and engine overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев двигателя' }, damage: '€1,800–€3,200' },
                { when: { en: '110,000–165,000 km', de: '110.000–165.000 km', ru: '110–165 тыс. км' }, action: { en: 'Turbo wastegate linkage & intake valve clean', de: 'Turbolader-Gestänge & Einlassventile reinigen', ru: 'Актуатор вестгейта и чистка впускных клапанов' }, cost: '€420–€880', risk: { en: 'Boost limp mode or cold-start misfires', de: 'Ladedruck-Notlauf oder Kaltlauf-Aussetzer', ru: 'Аварийный режим наддува или троение' }, damage: '€1,400–€2,600' },
                { when: { en: '140,000–195,000 km', de: '140.000–195.000 km', ru: '140–195 тыс. км' }, action: { en: 'Front wishbone rear bushes & strut top-mount bearings', de: 'Querlenkerbuchsen vorn & Domlager erneuern', ru: 'Замена сайлентблоков рычагов и опор стоек' }, cost: '€320–€550', risk: { en: 'Front axle clunks & uneven tyre shoulder wear', de: 'Poltern vorn & einseitiger Reifenverschleiß', ru: 'Стуки спереди и неравномерный износ шин' }, damage: '€900–€1,400' }
              ]
            }
          },
          depreciationResale: { score: 9.1, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.5-tsi-150',
        engineRef: 'vag-1.5-tsi-150-cod',
        defaultGearboxId: 'mq250-6mt',
        gearboxes: [
          { id: 'mq250-6mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€15,400',
            specOverrides: {
              sprint0100: '8.2 s',
              topSpeed: '215 km/h',
              realWorldFuel: '5.4–6.2 L/100km'
            },
            subStatDeltas: {
              transmissionDriveline: { score: 6.5, badges: {
                en: ['Dry 7-DSG (Check Creep)'],
                de: ['Flinkes Trocken-7-DSG'],
                ru: ['Сухой 7-DSG (проверьте)']
              } },
              accelerationOvertaking: { score: 7.6, badges: {
                en: ['8.2s 0–100 km/h'],
                de: ['8,2s 0–100 km/h'],
                ru: ['8,2с 0–100 км/ч']
              } },
              efficiencyFuel: { score: 7.8, badges: {
                en: ['5.4–6.2 L/100km', '50L Tank Range'],
                de: ['5,4–6,2 L/100km', '50L Reichweite'],
                ru: ['5,4–6,2 л/100 км', 'Бак 50 л']
              } }
            }
          }
        ],
        buyerFitGroup: 'tsi-evo',
        dossierGroup: 'mqb-standard',
        isDefault: false,
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '1.5 TSI EVO (150) • 150 HP',
        engineSubLabel: { en: 'DADA / DPCA (09/2018–04/2020) • 6-MT / 7-DSG • 250 Nm', de: 'DADA / DPCA (09/2018–04/2020) • 6-Gang / 7-DSG • 250 Nm', ru: 'DADA / DPCA (09/2018–04/2020) • 6-МКПП / 7-DSG • 250 Н·м' },
        originalMsrp: { en: '€24,790 New', de: '24.790 € Neu', ru: '€24 790 новый' },
        estUsedPrice: '€14,500',
        perkLabel: { en: 'Final Facelift Flagship • Euro 6d-TEMP + Digital Cockpit', de: 'Spätes Facelift-Spitzenmodell • Digital Cockpit', ru: 'Поздний рестайлинг • Виртуальная приборка' },
        remarkablePositives: {
          en: ['Late-run EA211 evo belt drive + clean Euro 6d-TEMP', 'Punchy 250 Nm hits 100 km/h in 8.2 s', '380 L / 1,210 L boot & 1,500 kg braked tow', '2018–20 models offer Digital Cockpit & Front Assist', '5.4–6.2 L/100km mixed fuel & top used retention'],
          de: ['Später EA211 evo mit Zahnriemen & Euro 6d-TEMP', 'Kräftige 250 Nm & flotte 8,2 s auf 100 km/h', '380 L Kofferraum & 1.500 kg Anhängelast', 'Späte 2018–20er oft mit Digital Cockpit & Front Assist', '5,4–6,2 L/100km & top Wertstabilität'],
          ru: ['Поздний ременной EA211 evo и чистый Euro 6d-TEMP', 'Уверенные 250 Н·м и разгон 8,2 с до 100 км/ч', 'Багажник 380 л и прицеп 1 500 кг', 'На авто 2018–20 бывают цифровая приборка и Front Assist', 'Расход 5,4–6,2 л/100 км и отличная ликвидность']
        },
        notableNegatives: {
          en: ['Test early DADA cold start for ECU hesitation fix', 'DQ200 dry 7-DSG clutches age fast in city jams', 'Torsion-beam rear axle (Golf 150 uses multi-link)', 'Firm FR suspension & 18" wheels over potholes', '€14.5k+ used ask nears newer Leon KL'],
          de: ['Frühe DADA kalt auf Software-Update prüfen', 'Trocken-7-DSG (DQ200) im Stadtstau empfindlicher', 'Nur Verbundlenkerachse hinten (Golf 150: Mehrlenker)', 'Straffes FR-Fahrwerk auf 18"-Rädern etwas hart', 'Mit 14.500 €+ nah am Nachfolger Leon KL'],
          ru: ['Ранние DADA проверьте на холодную (прошивка)', 'Сухой 7-DSG DQ200 не любит городские пробки', 'Сзади простая балка (у Golf 150 — многорычажка)', 'Жёсткая подвеска FR на 18-х колёсах на ямах', 'Цены €14 500+ уже близки к следующему Leon KL']
        },
        specOverrides: {
          engineName: { en: '1.5 TSI EVO (150) I4 Turbo', de: '1.5 TSI EVO (150) Reihenvierzylinder Turbo', ru: '1.5 TSI EVO (150) R4 Турбо' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '8.2 s',
          topSpeed: '215 km/h',
          realWorldFuel: '5.4–6.2 L/100km',
          tankRange: '50 L (~860 km)',
          euroNorm: 'Euro 6d-TEMP (OPF)',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: {
            en: ['6-MT Standard', 'Optional Dry 7-DSG'],
            de: ['6-Gang Serie', 'Optional Trocken-7-DSG'],
            ru: ['6-МКПП в базе', 'Опц. сухой 7-DSG']
          } },
          buildQualityRust: { score: 8.2, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.9, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.7, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 8.1, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 8.1, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.5, badges: {
            en: ['1,500 kg Braked', '510 kg Payload'],
            de: ['1,500 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,500 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 7.4, badges: {
            en: ['8.2 s 0–100 km/h', '215 km/h Top'],
            de: ['8,2 s 0–100 km/h', '215 km/h Spitze'],
            ru: ['8,2 s 0–100 км/ч', 'Макс. 215 км/ч']
          } },
          handlingAgility: { score: 7.7, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 7.8, badges: {
            en: ['5.4–6.2 L/100km', '50 L (~860 km)'],
            de: ['5,4–6,2 L/100km', '50 L (~860 km)'],
            ru: ['5,4–6,2 л/100 км', '50 L (~860 km)']
          } },
          taxInsuranceNorm: { score: 8.4, badges: {
            en: ['Euro 6d-TEMP', 'Low-Mod Tax'],
            de: ['Euro 6d-TEMP', 'Niedrig-mittlere Steuer'],
            ru: ['Euro 6d-TEMP', 'Умеренный налог']
          } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & intake air filter service', de: 'Zündkerzen & Luftfilter-Service', ru: 'Свечи зажигания и воздушный фильтр' }, cost: '€170–€280' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA211 timing belt kit, idlers & coolant flush', de: 'EA211 Zahnriemen-Satz inkl. Rollen & Kühlmittel', ru: 'Замена ремня ГРМ EA211, роликов и антифриза' }, cost: '€620–€950' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & serpentine drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Thermostat / water-pump housing replacement', de: 'Wasserpumpen-/Thermostatmodul erneuern', ru: 'Замена модуля помпы и термостата' }, cost: '€480–€780', risk: { en: 'Coolant leak and engine overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев двигателя' }, damage: '€1,800–€3,200' },
                { when: { en: '110,000–165,000 km', de: '110.000–165.000 km', ru: '110–165 тыс. км' }, action: { en: 'Turbo wastegate linkage & intake valve clean', de: 'Turbolader-Gestänge & Einlassventile reinigen', ru: 'Актуатор вестгейта и чистка впускных клапанов' }, cost: '€420–€880', risk: { en: 'Boost limp mode or cold-start misfires', de: 'Ladedruck-Notlauf oder Kaltlauf-Aussetzer', ru: 'Аварийный режим наддува или троение' }, damage: '€1,400–€2,600' },
                { when: { en: '140,000–195,000 km', de: '140.000–195.000 km', ru: '140–195 тыс. км' }, action: { en: 'Front wishbone rear bushes & strut top-mount bearings', de: 'Querlenkerbuchsen vorn & Domlager erneuern', ru: 'Замена сайлентблоков рычагов и опор стоек' }, cost: '€320–€550', risk: { en: 'Front axle clunks & uneven tyre shoulder wear', de: 'Poltern vorn & einseitiger Reifenverschleiß', ru: 'Стуки спереди и неравномерный износ шин' }, damage: '€900–€1,400' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.8-tsi-180',
        engineRef: 'vag-1.8-tsi-180',
        defaultGearboxId: 'mq250-6mt',
        gearboxes: [
          { id: 'mq250-6mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€13,400',
            specOverrides: {
              sprint0100: '7.5 s',
              topSpeed: '224 km/h',
              realWorldFuel: '6.6–7.4 L/100km'
            },
            subStatDeltas: {
              transmissionDriveline: { score: 6.5, badges: {
                en: ['Dry 7-DSG (250 Nm Limit)'],
                de: ['Trocken-7-DSG am Limit'],
                ru: ['Сухой 7-DSG (предел 250 Н·м)']
              } },
              accelerationOvertaking: { score: 8.1, badges: {
                en: ['7.5s 0–100 km/h'],
                de: ['7,5s 0–100 km/h'],
                ru: ['7,5с 0–100 км/ч']
              } },
              efficiencyFuel: { score: 6.6, badges: {
                en: ['6.6–7.4 L/100km', '50L Tank Range'],
                de: ['6,6–7,4 L/100km', '50L Reichweite'],
                ru: ['6,6–7,4 л/100 км', 'Бак 50 л']
              } }
            }
          }
        ],
        buyerFitGroup: 'tsi-fr',
        dossierGroup: 'mqb-fr-multilink',
        isDefault: false,
        fuelType: 'petrol',
        hp: 180,
        drivetrain: 'FWD',
        engineBadge: '1.8 TSI FR • 180 HP',
        engineSubLabel: { en: 'CJSA (03/2013–08/2018) • 6-MT / 7-DSG • 250 Nm', de: 'CJSA (03/2013–08/2018) • 6-Gang / 7-DSG • 250 Nm', ru: 'CJSA (03/2013–08/2018) • 6-МКПП / 7-DSG • 250 Н·м' },
        originalMsrp: { en: '€26,790 New', de: '26.790 € Neu', ru: '€26 790 новый' },
        estUsedPrice: '€12,400',
        perkLabel: { en: 'Unlocks Multi-Link Rear + 312mm FR Brakes', de: 'Ab 180 PS mit Mehrlenkerachse & 312-mm-Bremse', ru: 'Многорычажка сзади и тормоза 312 мм FR' },
        remarkablePositives: {
          en: ['EA888 Gen3 solves Gen2 chain & oil burn flaws', 'Lively 7.5 s 0–100 & dual port/direct injection', 'Upgrades rear axle to independent multi-link', 'FR sport seats, LEDs & larger 312mm front discs', 'Cheaper warm hatch to buy & insure than Cupra'],
          de: ['EA888 Gen3 löst frühere Öl- & Kettenprobleme', 'Sportliche 7,5 s auf 100 & Dual-Einspritzung', 'Erhält echte Mehrlenker-Hinterachse (ab 180 PS)', 'FR-Sportsitze, Voll-LED & große 312-mm-Bremse', 'Deutlich günstiger als ein Cupra'],
          ru: ['EA888 Gen3 избавлен от масложора и проблем цепи', 'Динамичные 7,5 с до 100 и комбинированный впрыск', 'Независимая многорычажная задняя подвеска', 'Кресла FR, Full LED и передние диски 312 мм', 'Дешевле в покупке и содержании, чем Cupra']
        },
        notableNegatives: {
          en: ['Thermostat/water-pump leaks past 90k km', 'FWD dry DQ200 7-DSG capped at 250 Nm limit', 'Finer-tuned FR springs ride firmly on city potholes', 'Torque-limited to 250 Nm; wheels spin in the wet', '6.6–7.6 L/100km thirst climbs fast in town'],
          de: ['Kunststoff-Wasserpumpe wird ab ca. 90 Tkm undicht', 'Front-DSG ist das trockene DQ200 am 250-Nm-Limit', 'Strafferes FR-Sportfahrwerk im Stadtverkehr härter', 'Bei Nässe kämpft die Vorderachse um Traktion', '6,6–7,6 L/100km Verbrauch steigt im Stau deutlich'],
          ru: ['Пластиковая помпа и термостат текут к 90+ тыс. км', 'На 1.8 TSI ставился сухой DQ200 на пределе 250 Н·м', 'Жёсткая подвеска FR трясёт на разбитом асфальте', 'На мокром покрытии передок буксует на старте', 'Расход 6,6–7,6 л/100 км заметно растёт в городе']
        },
        specOverrides: {
          engineName: { en: '1.8 TSI (180) EA888 Gen3', de: '1.8 TSI (180) Reihenvierzylinder Turbo', ru: '1.8 TSI (180) R4 Турбо' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '7.5 s',
          topSpeed: '224 km/h',
          realWorldFuel: '6.6–7.5 L/100km',
          tankRange: '50 L (~710 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod',
          suspensionWear: '@suspMultiLink',
          rideTuning: { en: 'FR Sport Chassis · Multi-Link Rear', de: 'FR-Sportfahrwerk · Mehrlenker-HA', ru: 'Спорт-шасси FR · Многорычажка' },
          braking1000: '~34.2 m'
        },
        subStats: {
          transmissionDriveline: { score: 8.0, badges: {
            en: ['Tough 6-MT (No Wet DSG)', 'Dry 7-DSG @ 250 Nm Limit'],
            de: ['Robuste 6-Gang Serie', '7-DSG am 250-Nm-Limit'],
            ru: ['Крепкая 6-МКПП в базе', '7-DSG на пределе 250 Н·м']
          } },
          buildQualityRust: { score: 8.0, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.8, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.8, badges: {
            en: ['Multi-Link Control', 'Firm FR Springs'],
            de: ['Mehrlenker-Komfort', 'Straffe FR-Federn'],
            ru: ['Многорычажка сзади', 'Упругая подвеска FR']
          } },
          interiorQualityFeatures: { score: 8.0, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 8.0, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.5, badges: {
            en: ['1,500 kg Braked', '510 kg Payload'],
            de: ['1,500 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,500 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 8.0, badges: {
            en: ['7.5 s 0–100 km/h', '224 km/h Top'],
            de: ['7,5 s 0–100 km/h', '224 km/h Spitze'],
            ru: ['7,5 s 0–100 км/ч', 'Макс. 224 км/ч']
          } },
          handlingAgility: { score: 8.2, badges: {
            en: ['Multi-Link Rear Axle', 'Sharp FR Turn-In'],
            de: ['Mehrlenker-Hinterachse', 'Agiles FR-Fahrwerk'],
            ru: ['Многорычажка сзади', 'Острое шасси FR']
          } },
          brakingPerformance: { score: 8.9, badges: {
            en: ['312mm FR Discs · ~34.2m', 'Strong Bite'],
            de: ['312-mm-FR-Bremse · ~34,2m', 'Zupackend'],
            ru: ['Диски 312 мм FR · ~34,2м', 'Цепкие тормоза']
          } },
          efficiencyFuel: { score: 6.6, badges: {
            en: ['6.6–7.5 L/100km', '50 L (~710 km)'],
            de: ['6,6–7,5 L/100km', '50 L (~710 km)'],
            ru: ['6,6–7,5 л/100 км', '50 L (~710 km)']
          } },
          taxInsuranceNorm: { score: 7.5, badges: {
            en: ['Euro 6', 'Moderate Tax'],
            de: ['Euro 6', 'Mittlere Steuer'],
            ru: ['Euro 6', 'Средний налог']
          } },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: {
              en: ['Updated Chain • Watch Pump', 'Check Water Housing'],
              de: ['Kette fest • Pumpe prüfen', 'Thermostat beobachten'],
              ru: ['Цепь крепка • Проверить помпу', 'Следить за термостатом']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Wet/dry DSG fluid inspection & spark plugs', de: 'DSG-Ölservice (Nass-DSG) & Zündkerzen erneuern', ru: 'Замена свечей и масла мокрого DSG (DQ381)' }, cost: '€240–€420' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 000 км / 6 лет' }, action: { en: 'PCV oil separator & camshaft adjuster magnet check', de: 'Ölabscheider (KGE) & Nockenwellen-Steller prüfen', ru: 'Проверка маслоотделителя ВКГ и магнитов фаз' }, cost: '€170–€290' }
              ],
              critical: [
                { when: { en: '85,000–140,000 km', de: '85.000–140.000 km', ru: '85–140 тыс. км' }, action: { en: 'EA888 Gen3/3B thermostat & water-pump housing replacement', de: 'EA888 Gen3/3B Thermostat-/Wasserpumpengehäuse erneuern', ru: 'Замена модуля термостата и помпы EA888 Gen3/3B' }, cost: '€650–€1,050', risk: { en: 'Persistent coolant loss & engine overheating', de: 'Schleichender Kühlmittelverlust bis Überhitzung', ru: 'Утечка антифриза вплоть до перегрева двигателя' }, damage: '€1,800–€3,200' },
                { when: { en: '150,000–200,000 km', de: '150.000–200.000 km', ru: '150–200 тыс. км' }, action: { en: 'Timing chain elongation check & upper chain/tensioner kit', de: 'Steuerkettenlängung prüfen & Kettensatz erneuern', ru: 'Контроль растяжения и замена комплекта цепи ГРМ' }, cost: '€850–€1,450', risk: { en: 'Chain skip leading to valve-to-piston contact', de: 'Kettensprung verursacht kapitalen Motorschaden', ru: 'Перескок цепи с повреждением клапанов' }, damage: '€2,800–€4,800' }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '2.0-tsi-190',
        engineRef: 'vag-2.0-tsi-190-gen3b',
        defaultGearboxId: 'dq381-7dsg',
        gearboxes: [
          { id: 'dq381-7dsg', isDefault: true }
        ],
        buyerFitGroup: 'tsi-fr',
        dossierGroup: 'mqb-fr-multilink',
        isDefault: false,
        fuelType: 'petrol',
        hp: 190,
        drivetrain: 'FWD',
        engineBadge: '2.0 TSI FR • 190 HP',
        engineSubLabel: { en: 'DKZA (09/2018–04/2020) • Wet 7-DSG • 320 Nm', de: 'DKZA (09/2018–04/2020) • Nasses 7-DSG • 320 Nm', ru: 'DKZA (09/2018–04/2020) • Мокрый 7-DSG • 320 Н·м' },
        originalMsrp: { en: '€30,490 New', de: '30.490 € Neu', ru: '€30 490 новый' },
        estUsedPrice: '€16,900',
        perkLabel: { en: 'Upgrades to Tough Wet 7-DSG + Multi-Link + 320 Nm', de: 'Wechselt auf nasses 7-DSG + Mehrlenkerachse', ru: 'Мокрый 7-DSG DQ381 + многорычажка + 320 Н·м' },
        remarkablePositives: {
          en: ['Mature EA888 Gen3B with tough wet 7-DSG (DQ381)', '320 Nm torque hits 100 km/h in 7.2 s cleanly', 'Multi-link rear axle & 1,500 kg braked tow', 'Late 2018–20 FR spec with Digital Cockpit', 'Low 6.6–7.4 L/100km highway fuel & high resale'],
          de: ['Ausgereifter Gen3B samt robustem nassem 7-DSG (DQ381)', 'Kräftige 320 Nm schaffen 7,2 s auf 100 km/h', 'Mehrlenker-Hinterachse & 1.500 kg Anhängelast', 'Späte 2018–20 FR-Ausstattung mit Digital Cockpit', 'Sparsame 6,6–7,4 L/100km auf Reise & wertstabil'],
          ru: ['Зрелый Gen3B с крепким мокрым 7-DSG (DQ381)', 'Мощные 320 Н·м — 7,2 с до 100 км/ч без пауз', 'Многорычажная задняя ось и прицеп 1 500 кг', 'Свежая комплектация FR с цифровой приборкой', 'Скромные 6,6–7,4 л/100 км на трассе и высокий спрос']
        },
        notableNegatives: {
          en: ['Plastic water pump leaks & 60k km DSG oil needed', 'No manual option; OPF exhaust mutes engine note', 'Same 380 L compact boot & tight center rear seat', 'Firm FR springs on 18" wheels over rough roads', '€16.9k+ pricing edges close to Cupra 290/300'],
          de: ['Kunststoff-Wasserpumpe & 60-Tkm-DSG-Service Pflicht', 'Nur mit DSG; OPF dämpft sportlichen Auspuffklang', 'Kompakter 380-L-Kofferraum & enger Fond-Mittelplatz', 'Straffes FR-Fahrwerk auf 18"-Rädern recht fest', 'Mit 16.900 €+ schon nah am Cupra 290/300'],
          ru: ['Пластиковая помпа и замена масла в DSG раз в 60 тыс.', 'Только робот DSG; фильтр OPF приглушает звук', 'Стандартный багажник 380 л и тесный центр сзади', 'Жёсткая подвеска FR на 18-х дисках по ямам', 'Цена €16 900+ уже близка к Cupra 290/300']
        },
        specOverrides: {
          engineName: { en: '2.0 TSI (190) EA888 Gen3B', de: '2.0 TSI (190) Reihenvierzylinder Turbo', ru: '2.0 TSI (190) R4 Турбо' },
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '1,500 kg',
          sprint0100: '7.2 s',
          topSpeed: '228 km/h',
          realWorldFuel: '6.6–7.4 L/100km',
          tankRange: '50 L (~715 km)',
          euroNorm: 'Euro 6d-TEMP (OPF)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod',
          suspensionWear: '@suspMultiLink',
          rideTuning: { en: 'FR Sport Chassis · Multi-Link Rear', de: 'FR-Sportfahrwerk · Mehrlenker-HA', ru: 'Спорт-шасси FR · Многорычажка' },
          braking1000: '~34.2 m'
        },
        subStats: {
          transmissionDriveline: { score: 8.4, badges: {
            en: ['Wet 7-DSG (DQ381)', '420 Nm Capacity'],
            de: ['Nasses 7-DSG (DQ381)', '420 Nm Reserven'],
            ru: ['Мокрый 7-DSG (DQ381)', 'Запас 420 Н·м']
          } },
          buildQualityRust: { score: 8.2, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.9, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.9, badges: {
            en: ['Multi-Link Control', 'Tall 7th Cruise Gear'],
            de: ['Mehrlenker-Komfort', 'Langer 7. Autobahngang'],
            ru: ['Многорычажка сзади', 'Тихая 7-я на трассе']
          } },
          interiorQualityFeatures: { score: 8.2, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 8.1, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.5, badges: {
            en: ['1,500 kg Braked', '510 kg Payload'],
            de: ['1,500 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,500 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 8.3, badges: {
            en: ['7.2 s 0–100 km/h', '228 km/h Top'],
            de: ['7,2 s 0–100 km/h', '228 km/h Spitze'],
            ru: ['7,2 s 0–100 км/ч', 'Макс. 228 км/ч']
          } },
          handlingAgility: { score: 8.3, badges: {
            en: ['Multi-Link Rear Axle', '320 Nm FR Grip'],
            de: ['Mehrlenker-Hinterachse', 'Agiles FR-Fahrwerk'],
            ru: ['Многорычажка сзади', 'Цепкое шасси FR']
          } },
          brakingPerformance: { score: 8.9, badges: {
            en: ['312mm FR Discs · ~34.2m', 'Fade Resistant'],
            de: ['312-mm-FR-Bremse · ~34,2m', 'Standfest'],
            ru: ['Диски 312 мм FR · ~34,2м', 'Высокая стойкость']
          } },
          efficiencyFuel: { score: 6.6, badges: {
            en: ['6.6–7.4 L/100km', '50 L (~715 km)'],
            de: ['6,6–7,4 L/100km', '50 L (~715 km)'],
            ru: ['6,6–7,4 л/100 км', '50 L (~715 km)']
          } },
          taxInsuranceNorm: { score: 7.4, badges: {
            en: ['Euro 6d-TEMP', 'Moderate Tax'],
            de: ['Euro 6d-TEMP', 'Mittlere Steuer'],
            ru: ['Euro 6d-TEMP', 'Средний налог']
          } },
          maintenanceRepairCosts: {
            score: 7.5,
            badges: {
              en: ['Wet DSG 60k Oil Service', 'Watch Water Pump'],
              de: ['60-Tkm-DSG-Ölservice', 'Wasserpumpe prüfen'],
              ru: ['Масло 7-DSG каждые 60к', 'Следить за помпой']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Wet/dry DSG fluid inspection & spark plugs', de: 'DSG-Ölservice (Nass-DSG) & Zündkerzen erneuern', ru: 'Замена свечей и масла мокрого DSG (DQ381)' }, cost: '€240–€420' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 000 км / 6 лет' }, action: { en: 'PCV oil separator & camshaft adjuster magnet check', de: 'Ölabscheider (KGE) & Nockenwellen-Steller prüfen', ru: 'Проверка маслоотделителя ВКГ и магнитов фаз' }, cost: '€170–€290' }
              ],
              critical: [
                { when: { en: '85,000–140,000 km', de: '85.000–140.000 km', ru: '85–140 тыс. км' }, action: { en: 'EA888 Gen3/3B thermostat & water-pump housing replacement', de: 'EA888 Gen3/3B Thermostat-/Wasserpumpengehäuse erneuern', ru: 'Замена модуля термостата и помпы EA888 Gen3/3B' }, cost: '€650–€1,050', risk: { en: 'Persistent coolant loss & engine overheating', de: 'Schleichender Kühlmittelverlust bis Überhitzung', ru: 'Утечка антифриза вплоть до перегрева двигателя' }, damage: '€1,800–€3,200' },
                { when: { en: '150,000–200,000 km', de: '150.000–200.000 km', ru: '150–200 тыс. км' }, action: { en: 'Timing chain elongation check & upper chain/tensioner kit', de: 'Steuerkettenlängung prüfen & Kettensatz erneuern', ru: 'Контроль растяжения и замена комплекта цепи ГРМ' }, cost: '€850–€1,450', risk: { en: 'Chain skip leading to valve-to-piston contact', de: 'Kettensprung verursacht kapitalen Motorschaden', ru: 'Перескок цепи с повреждением клапанов' }, damage: '€2,800–€4,800' }
              ]
            }
          },
          depreciationResale: { score: 9.1, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.6-tdi-90',
        engineRef: 'vag-1.6-tdi-90',
        defaultGearboxId: 'mq250-5mt',
        gearboxes: [
          { id: 'mq250-5mt', isDefault: true }
        ],
        buyerFitGroup: 'tdi-16',
        dossierGroup: 'tdi-ea288',
        isDefault: false,
        fuelType: 'diesel',
        hp: 90,
        drivetrain: 'FWD',
        engineBadge: '1.6 TDI (90) • 90 HP',
        engineSubLabel: { en: 'CLHB / CRKA (11/2012–11/2016) • 5-MT • 230 Nm', de: 'CLHB / CRKA (11/2012–11/2016) • 5-Gang • 230 Nm', ru: 'CLHB / CRKA (11/2012–11/2016) • 5-МКПП • 230 Н·м' },
        originalMsrp: { en: '€19,690 New', de: '19.690 € Neu', ru: '€19 690 новый' },
        estUsedPrice: '€6,800',
        perkLabel: { en: '1,100+ km Highway Range • Fleet Entry', de: '1.100+ km Reichweite • Sparsamer Dauerläufer', ru: 'Запас хода 1 100+ км • Простой дизель' },
        remarkablePositives: {
          en: ['Durable EA288 belt diesel built for high mileage', 'Effortless 230 Nm low-end pull in daily traffic', '380 L / 1,210 L boot & 1,400 kg braked tow', 'Light kerb weight & composed MQB highway stability', '4.2–4.8 L/100km & €6,800 budget entry'],
          de: ['Langlebiger EA288-Zahnriemen-TDI für Langstrecke', 'Durchzugsstarke 230 Nm bereits ab 1.400/min', '380 L Kofferraum & 1.400 kg Anhängelast', 'Sparsame Laufruhe auf ruhigen Überlandfahrten', '4,2–4,8 L/100km & ab 6.800 € sehr bezahlbar'],
          ru: ['Ресурсный ременной дизель EA288 для больших пробегов', 'Уверенная тяга 230 Н·м с 1 400 об/мин', 'Багажник 380 л и прицеп 1 400 кг', 'Собранное поведение MQB на трассе', 'Расход 4,2–4,8 л/100 км и цена от €6 800']
        },
        notableNegatives: {
          en: ['DPF, EGR & switchable water pump hate short trips', 'Modest 11.7 s sprint & short 5-speed gearing', 'Torsion-beam axle & sparse base Reference trims', 'Cold diesel clatter & high-mileage ex-fleet history', 'Higher diesel road tax & Euro 5 urban zone bans'],
          de: ['DPF, AGR & Schalt-Wasserpumpe hassen Kurzstrecke', 'Gemächliche 11,7 s & nur 5-Gang-Getriebe', 'Verbundlenkerachse & oft magere Reference-Basis', 'Kaltes Diesel-Nageln & viele Ex-Flottenwagen', 'Höhere Diesel-Steuer & Euro-5-Fahrverbote'],
          ru: ['DPF, EGR и управляемая помпа не любят город', 'Неспешные 11,7 с и 5-ступ. механика на трассе', 'Задняя балка и бедные базовые комплектации', 'Дизельный шум утром и много машин из автопарков', 'Выше налог и ограничения Euro 5 в городах']
        },
        specOverrides: {
          engineName: { en: '1.6 TDI (90) I4 Turbo-Diesel', de: '1.6 TDI (90) Reihenvierzylinder Turbodiesel', ru: '1.6 TDI (90) R4 Турбодизель' },
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,400 kg',
          sprint0100: '11.7 s',
          topSpeed: '182 km/h',
          realWorldFuel: '4.2–4.8 L/100km',
          tankRange: '50 L (~1,110 km)',
          euroNorm: 'Euro 5/6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.0, badges: {
            en: ['Tough 5-MT + DMF', 'Check Flywheel Rattle'],
            de: ['Robustes 5-Gang + ZMS', 'ZMS prüfen'],
            ru: ['Крепкая 5-МКПП + ДММ', 'Слушать маховик']
          } },
          buildQualityRust: { score: 8.0, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.8, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.4, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 7.4, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 7.8, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.3, badges: {
            en: ['1,400 kg Braked', '510 kg Payload'],
            de: ['1,400 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,400 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 4.9, badges: {
            en: ['11.7 s 0–100 km/h', '182 km/h Top'],
            de: ['11,7 s 0–100 km/h', '182 km/h Spitze'],
            ru: ['11,7 s 0–100 км/ч', 'Макс. 182 км/ч']
          } },
          handlingAgility: { score: 7.1, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 9.1, badges: {
            en: ['4.2–4.8 L/100km', '50 L (~1,110 km)'],
            de: ['4,2–4,8 L/100km', '50 L (~1,110 km)'],
            ru: ['4,2–4,8 л/100 км', '50 L (~1,110 km)']
          } },
          taxInsuranceNorm: { score: 7.4, badges: {
            en: ['Euro 5/6', 'Higher Diesel Tax'],
            de: ['Euro 5/6', 'Höhere Diesel-Steuer'],
            ru: ['Euro 5/6', 'Дизельный налог']
          } },
          maintenanceRepairCosts: {
            score: 7.3,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Diesel fuel filter & glow-plug health check', de: 'Kraftstofffilter & Glühkerzen-Check', ru: 'Топливный фильтр и проверка свечей накала' }, cost: '€170–€290' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA288 timing belt kit, tensioners & water pump', de: 'EA288 Zahnriemen-Satz inkl. Spannrollen & Wasserpumpe', ru: 'Замена комплекта ремня ГРМ EA288 и помпы' }, cost: '€650–€980' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & auxiliary drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '95,000–150,000 km', de: '95.000–150.000 km', ru: '95–150 тыс. км' }, action: { en: 'Switchable coolant pump housing & thermostat seal', de: 'Schaltbare Wasserpumpe / Thermostatmodul ersetzen', ru: 'Замена управляемой помпы и термостата' }, cost: '€520–€820', risk: { en: 'Stuck pump shroud causes sudden overheating', de: 'Klemmende Regelhülse führt zu Überhitzung', ru: 'Заклинивание шторки помпы ведёт к перегреву' }, damage: '€1,800–€3,200' },
                { when: { en: '130,000–195,000 km', de: '130.000–195.000 km', ru: '130–195 тыс. км' }, action: { en: 'DPF ash clean / EGR cooler & differential pressure sensor', de: 'DPF-Reinigung / AGR-Kühler & Differenzdrucksensor', ru: 'Чистка DPF / теплообменника EGR и датчик давления' }, cost: '€440–€920', risk: { en: 'Limp mode, clogged DPF or internal EGR coolant leak', de: 'Notlauf, verstopfter DPF oder Kühlmittelverlust im AGR', ru: 'Аварийный режим, засор DPF или течь в EGR' }, damage: '€1,400–€2,600' },
                { when: { en: '160,000–215,000 km', de: '160.000–215.000 km', ru: '160–215 тыс. км' }, action: { en: 'Dual-mass flywheel (DMF) & clutch release bearing', de: 'Zweimassenschwungrad (ZMS) & Kupplungssatz', ru: 'Двухмассовый маховик (ДММ) и сцепление' }, cost: '€950–€1,550', risk: { en: 'Metallic idle rattle & driveline vibration', de: 'Metallisches Leerlaufklackern & Vibrationen', ru: 'Стук на холостых и вибрация при трогании' }, damage: '€1,800–€2,600' }
              ]
            }
          },
          depreciationResale: { score: 8.3, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.6-tdi-105',
        engineRef: 'vag-1.6-tdi-105',
        defaultGearboxId: 'mq250-5mt',
        gearboxes: [
          { id: 'mq250-5mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€8,900',
            specOverrides: {
              sprint0100: '10.7 s',
              topSpeed: '192 km/h',
              realWorldFuel: '4.3–5.0 L/100km'
            },
            subStatDeltas: {
              transmissionDriveline: { score: 6.5, badges: {
                en: ['Dry 7-DSG (Check Creep)'],
                de: ['Flinkes Trocken-7-DSG'],
                ru: ['Сухой 7-DSG (проверьте)']
              } },
              accelerationOvertaking: { score: 5.8, badges: {
                en: ['10.7s 0–100 km/h'],
                de: ['10,7s 0–100 km/h'],
                ru: ['10,7с 0–100 км/ч']
              } },
              efficiencyFuel: { score: 8.9, badges: {
                en: ['4.3–5.0 L/100km', '50L Tank Range'],
                de: ['4,3–5,0 L/100km', '50L Reichweite'],
                ru: ['4,3–5,0 л/100 км', 'Бак 50 л']
              } }
            }
          }
        ],
        buyerFitGroup: 'tdi-16',
        dossierGroup: 'tdi-ea288',
        isDefault: false,
        fuelType: 'diesel',
        hp: 105,
        drivetrain: 'FWD',
        engineBadge: '1.6 TDI (105) • 105 HP',
        engineSubLabel: { en: 'CLHA (11/2012–05/2015) • 5-MT / 7-DSG • 250 Nm', de: 'CLHA (11/2012–05/2015) • 5-Gang / 7-DSG • 250 Nm', ru: 'CLHA (11/2012–05/2015) • 5-МКПП / 7-DSG • 250 Н·м' },
        originalMsrp: { en: '€21,390 New', de: '21.390 € Neu', ru: '€21 390 новый' },
        estUsedPrice: '€7,900',
        perkLabel: { en: '250 Nm Diesel Torque • Early Value Commuter', de: '250 Nm Drehmoment • Günstiger Pendler', ru: 'Тяга 250 Н·м • Бюджетный трассовый вариант' },
        remarkablePositives: {
          en: ['Proven EA288 belt diesel with 210,000 km belt', 'Full 250 Nm torque pulls cleanly uphill', '380 L / 1,210 L boot & 1,500 kg braked tow', 'Light MQB body & comfortable front seats', '4.2–4.9 L/100km (~1,100 km tank) & €7,900 buy-in'],
          de: ['Bewährter EA288-TDI mit 210.000-km-Zahnriemen', 'Volle 250 Nm Drehmoment für Steigungen', '380 L Kofferraum & 1.500 kg Anhängelast', 'Leichtes MQB-Chassis & bequeme Vordersitze', 'Sparsame 4,2–4,9 L/100km (~1.100 km Reichweite)'],
          ru: ['Ресурсный дизель EA288 с ремнём на 210 тыс. км', 'Полноценные 250 Н·м уверенно тянут в гору', 'Багажник 380 л и прицеп 1 500 кг', 'Лёгкий кузов MQB и удобные передние кресла', 'Расход 4,2–4,9 л/100 км и цена около €7 900']
        },
        notableNegatives: {
          en: ['CLHA water pump & EGR cooler hate city commuting', 'Manual stays 5-speed (or dry DQ200 7-DSG)', 'Torsion-beam rear axle & older MIB1 screens', '10.7 s sprint & cold diesel clatter at idle', 'Euro 5 emissions restrict some EU low-emission zones'],
          de: ['CLHA Wasserpumpe & AGR leiden im Kurzstreckenbetrieb', 'Handschalter nur als 5-Gang (oder Trocken-7-DSG)', 'Verbundlenkerachse & ältere MIB1-Infotainment-Screens', 'Gemächliche 10,7 s & kaltes Diesel-Nageln', 'Euro-5-Abgasnorm in manchen Umweltzonen eingeschränkt'],
          ru: ['Помпа и охладитель EGR не любят короткие поездки', 'Механика лишь 5-ступенчатая (или сухой 7-DSG)', 'Задняя балка и устаревшая мультимедиа MIB1', 'Разгон 10,7 с и жёсткая работа дизеля утром', 'Нормы Euro 5 ограничивают въезд в эко-зоны ЕС']
        },
        specOverrides: {
          engineName: { en: '1.6 TDI (105) I4 Turbo-Diesel', de: '1.6 TDI (105) Reihenvierzylinder Turbodiesel', ru: '1.6 TDI (105) R4 Турбодизель' },
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '10.7 s',
          topSpeed: '192 km/h',
          realWorldFuel: '4.2–4.9 L/100km',
          tankRange: '50 L (~1,095 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 7.9, badges: {
            en: ['5-MT + DMF Standard', 'Optional Dry 7-DSG'],
            de: ['5-Gang + ZMS Serie', 'Optional Trocken-7-DSG'],
            ru: ['5-МКПП + ДММ в базе', 'Опц. сухой 7-DSG']
          } },
          buildQualityRust: { score: 8.0, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.8, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.5, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 7.5, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 7.8, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.5, badges: {
            en: ['1,500 kg Braked', '510 kg Payload'],
            de: ['1,500 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,500 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 5.6, badges: {
            en: ['10.7 s 0–100 km/h', '192 km/h Top'],
            de: ['10,7 s 0–100 km/h', '192 km/h Spitze'],
            ru: ['10,7 s 0–100 км/ч', 'Макс. 192 км/ч']
          } },
          handlingAgility: { score: 7.2, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 9.0, badges: {
            en: ['4.2–4.9 L/100km', '50 L (~1,095 km)'],
            de: ['4,2–4,9 L/100km', '50 L (~1,095 km)'],
            ru: ['4,2–4,9 л/100 км', '50 L (~1,095 km)']
          } },
          taxInsuranceNorm: { score: 7.2, badges: {
            en: ['Euro 5', 'Euro 5 Diesel Tax'],
            de: ['Euro 5', 'Euro-5-Steuer'],
            ru: ['Euro 5', 'Налог Euro 5']
          } },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Diesel fuel filter & glow-plug health check', de: 'Kraftstofffilter & Glühkerzen-Check', ru: 'Топливный фильтр и проверка свечей накала' }, cost: '€170–€290' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA288 timing belt kit, tensioners & water pump', de: 'EA288 Zahnriemen-Satz inkl. Spannrollen & Wasserpumpe', ru: 'Замена комплекта ремня ГРМ EA288 и помпы' }, cost: '€650–€980' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & auxiliary drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '95,000–150,000 km', de: '95.000–150.000 km', ru: '95–150 тыс. км' }, action: { en: 'Switchable coolant pump housing & thermostat seal', de: 'Schaltbare Wasserpumpe / Thermostatmodul ersetzen', ru: 'Замена управляемой помпы и термостата' }, cost: '€520–€820', risk: { en: 'Stuck pump shroud causes sudden overheating', de: 'Klemmende Regelhülse führt zu Überhitzung', ru: 'Заклинивание шторки помпы ведёт к перегреву' }, damage: '€1,800–€3,200' },
                { when: { en: '130,000–195,000 km', de: '130.000–195.000 km', ru: '130–195 тыс. км' }, action: { en: 'DPF ash clean / EGR cooler & differential pressure sensor', de: 'DPF-Reinigung / AGR-Kühler & Differenzdrucksensor', ru: 'Чистка DPF / теплообменника EGR и датчик давления' }, cost: '€440–€920', risk: { en: 'Limp mode, clogged DPF or internal EGR coolant leak', de: 'Notlauf, verstopfter DPF oder Kühlmittelverlust im AGR', ru: 'Аварийный режим, засор DPF или течь в EGR' }, damage: '€1,400–€2,600' },
                { when: { en: '160,000–215,000 km', de: '160.000–215.000 km', ru: '160–215 тыс. км' }, action: { en: 'Dual-mass flywheel (DMF) & clutch release bearing', de: 'Zweimassenschwungrad (ZMS) & Kupplungssatz', ru: 'Двухмассовый маховик (ДММ) и сцепление' }, cost: '€950–€1,550', risk: { en: 'Metallic idle rattle & driveline vibration', de: 'Metallisches Leerlaufklackern & Vibrationen', ru: 'Стук на холостых и вибрация при трогании' }, damage: '€1,800–€2,600' }
              ]
            }
          },
          depreciationResale: { score: 8.4, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.6-tdi-110',
        engineRef: 'vag-1.6-tdi-110',
        defaultGearboxId: 'mq250-5mt',
        gearboxes: [
          { id: 'mq250-5mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€10,100',
            specOverrides: {
              sprint0100: '10.5 s',
              topSpeed: '194 km/h',
              realWorldFuel: '4.2–4.9 L/100km'
            },
            subStatDeltas: {
              transmissionDriveline: { score: 6.5, badges: {
                en: ['Dry 7-DSG (Check Creep)'],
                de: ['Flinkes Trocken-7-DSG'],
                ru: ['Сухой 7-DSG (проверьте)']
              } },
              accelerationOvertaking: { score: 5.9, badges: {
                en: ['10.5s 0–100 km/h'],
                de: ['10,5s 0–100 km/h'],
                ru: ['10,5с 0–100 км/ч']
              } },
              efficiencyFuel: { score: 9.0, badges: {
                en: ['4.2–4.9 L/100km', '50L Tank Range'],
                de: ['4,2–4,9 L/100km', '50L Reichweite'],
                ru: ['4,2–4,9 л/100 км', 'Бак 50 л']
              } }
            }
          }
        ],
        buyerFitGroup: 'tdi-16',
        dossierGroup: 'tdi-ea288',
        isDefault: false,
        fuelType: 'diesel',
        hp: 110,
        drivetrain: 'FWD',
        engineBadge: '1.6 TDI (110) • 110 HP',
        engineSubLabel: { en: 'CRKB / CXXB (09/2013–11/2016) • 5-MT / 6-MT Eco / 7-DSG • 250 Nm', de: 'CRKB / CXXB (09/2013–11/2016) • 5-/6-Gang / 7-DSG • 250 Nm', ru: 'CRKB / CXXB (09/2013–11/2016) • 5-/6-МКПП / 7-DSG • 250 Н·м' },
        originalMsrp: { en: '€22,190 New', de: '22.190 € Neu', ru: '€22 190 новый' },
        estUsedPrice: '€9,100',
        perkLabel: { en: 'Euro 6 Without AdBlue • 1,100+ km Tank', de: 'Euro 6 ohne AdBlue • 1.100+ km Reichweite', ru: 'Euro 6 без AdBlue • Запас хода 1 100+ км' },
        remarkablePositives: {
          en: ['Euro 6 EA288 diesel avoids AdBlue hardware', 'Effortless 250 Nm low-end torque on long trips', '380 L / 1,210 L boot & 1,500 kg braked tow', 'Ecomotive trims add tall 6-speed cruise ratio', '4.1–4.8 L/100km consumption & strong range'],
          de: ['Euro-6-EA288-Diesel kommt ohne AdBlue-Anlage aus', 'Kräftige 250 Nm ab niedrigen Drehzahlen', '380 L Kofferraum & 1.500 kg Anhängelast', 'Ecomotive-Versionen mit langem 6-Gang-Getriebe', 'Extrem sparsame 4,1–4,8 L/100km'],
          ru: ['Дизель EA288 стандарта Euro 6 без системы AdBlue', 'Тяговитые 250 Н·м с низов на трассе', 'Багажник 380 л и прицеп 1 500 кг', 'Версия Ecomotive получила 6-ступенчатую КПП', 'Рекордно низкий расход 4,1–4,8 л/100 км']
        },
        notableNegatives: {
          en: ['Water pump sleeve, EGR cooler & DPF dislike short hops', 'Standard trims stick to 5-MT or dry 7-DSG', 'Torsion-beam axle & pre-facelift cabin plastics', 'High-mileage fleet units need injector checks', 'Higher diesel road tax vs 1.2/1.4 TSI'],
          de: ['Wasserpumpe, AGR & DPF vertragen keine Kurzstrecken', 'Normale Linien oft nur 5-Gang oder Trocken-7-DSG', 'Verbundlenkerachse & schlichtere Vor-FL-Kabine', 'Viele Vielfahrer-Wagen: Injektoren prüfen', 'Höhere Diesel-Steuer als beim Benziner'],
          ru: ['Помпа, EGR и DPF быстро засоряются в городе', 'Обычные версии шли с 5-МКПП или сухим 7-DSG', 'Задняя балка и дорестайлинговый интерьер', 'Большой процент авто с крупными пробегами', 'Транспортный налог выше, чем у 1.2/1.4 TSI']
        },
        specOverrides: {
          engineName: { en: '1.6 TDI (110) I4 Turbo-Diesel', de: '1.6 TDI (110) Reihenvierzylinder Turbodiesel', ru: '1.6 TDI (110) R4 Турбодизель' },
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '10.5 s',
          topSpeed: '194 km/h',
          realWorldFuel: '4.1–4.8 L/100km',
          tankRange: '50 L (~1,120 km)',
          euroNorm: 'Euro 6 (No AdBlue)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.0, badges: {
            en: ['5-MT (+ 6-MT Eco) + DMF', 'Optional Dry 7-DSG'],
            de: ['5-Gang / 6-Gang Eco + ZMS', 'Optional 7-DSG'],
            ru: ['5-/6-МКПП + ДММ', 'Опц. сухой 7-DSG']
          } },
          buildQualityRust: { score: 8.0, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.8, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.5, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 7.6, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 7.9, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.5, badges: {
            en: ['1,500 kg Braked', '510 kg Payload'],
            de: ['1,500 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,500 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 5.8, badges: {
            en: ['10.5 s 0–100 km/h', '194 km/h Top'],
            de: ['10,5 s 0–100 km/h', '194 km/h Spitze'],
            ru: ['10,5 s 0–100 км/ч', 'Макс. 194 км/ч']
          } },
          handlingAgility: { score: 7.2, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 9.2, badges: {
            en: ['4.1–4.8 L/100km', '50 L (~1,120 km)'],
            de: ['4,1–4,8 L/100km', '50 L (~1,120 km)'],
            ru: ['4,1–4,8 л/100 км', '50 L (~1,120 km)']
          } },
          taxInsuranceNorm: { score: 7.4, badges: {
            en: ['Euro 6 No AdBlue', 'Euro 6 No AdBlue'],
            de: ['Euro 6 No AdBlue', 'Euro 6 ohne AdBlue'],
            ru: ['Euro 6 No AdBlue', 'Euro 6 без AdBlue']
          } },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Diesel fuel filter & glow-plug health check', de: 'Kraftstofffilter & Glühkerzen-Check', ru: 'Топливный фильтр и проверка свечей накала' }, cost: '€170–€290' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA288 timing belt kit, tensioners & water pump', de: 'EA288 Zahnriemen-Satz inkl. Spannrollen & Wasserpumpe', ru: 'Замена комплекта ремня ГРМ EA288 и помпы' }, cost: '€650–€980' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & auxiliary drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '95,000–150,000 km', de: '95.000–150.000 km', ru: '95–150 тыс. км' }, action: { en: 'Switchable coolant pump housing & thermostat seal', de: 'Schaltbare Wasserpumpe / Thermostatmodul ersetzen', ru: 'Замена управляемой помпы и термостата' }, cost: '€520–€820', risk: { en: 'Stuck pump shroud causes sudden overheating', de: 'Klemmende Regelhülse führt zu Überhitzung', ru: 'Заклинивание шторки помпы ведёт к перегреву' }, damage: '€1,800–€3,200' },
                { when: { en: '130,000–195,000 km', de: '130.000–195.000 km', ru: '130–195 тыс. км' }, action: { en: 'DPF ash clean / EGR cooler & differential pressure sensor', de: 'DPF-Reinigung / AGR-Kühler & Differenzdrucksensor', ru: 'Чистка DPF / теплообменника EGR и датчик давления' }, cost: '€440–€920', risk: { en: 'Limp mode, clogged DPF or internal EGR coolant leak', de: 'Notlauf, verstopfter DPF oder Kühlmittelverlust im AGR', ru: 'Аварийный режим, засор DPF или течь в EGR' }, damage: '€1,400–€2,600' },
                { when: { en: '160,000–215,000 km', de: '160.000–215.000 km', ru: '160–215 тыс. км' }, action: { en: 'Dual-mass flywheel (DMF) & clutch release bearing', de: 'Zweimassenschwungrad (ZMS) & Kupplungssatz', ru: 'Двухмассовый маховик (ДММ) и сцепление' }, cost: '€950–€1,550', risk: { en: 'Metallic idle rattle & driveline vibration', de: 'Metallisches Leerlaufklackern & Vibrationen', ru: 'Стук на холостых и вибрация при трогании' }, damage: '€1,800–€2,600' }
              ]
            }
          },
          depreciationResale: { score: 8.6, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '1.6-tdi-115',
        engineRef: 'vag-1.6-tdi-115',
        defaultGearboxId: 'mq250-5mt',
        gearboxes: [
          { id: 'mq250-5mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€12,200',
            specOverrides: {
              sprint0100: '9.8 s',
              topSpeed: '197 km/h',
              realWorldFuel: '4.3–5.0 L/100km'
            },
            subStatDeltas: {
              transmissionDriveline: { score: 6.5, badges: {
                en: ['Dry 7-DSG (Check Creep)'],
                de: ['Flinkes Trocken-7-DSG'],
                ru: ['Сухой 7-DSG (проверьте)']
              } },
              accelerationOvertaking: { score: 6.3, badges: {
                en: ['9.8s 0–100 km/h'],
                de: ['9,8s 0–100 km/h'],
                ru: ['9,8с 0–100 км/ч']
              } },
              efficiencyFuel: { score: 8.9, badges: {
                en: ['4.3–5.0 L/100km', '50L Tank Range'],
                de: ['4,3–5,0 L/100km', '50L Reichweite'],
                ru: ['4,3–5,0 л/100 км', 'Бак 50 л']
              } }
            }
          }
        ],
        buyerFitGroup: 'tdi-16',
        dossierGroup: 'tdi-ea288',
        isDefault: false,
        fuelType: 'diesel',
        hp: 115,
        drivetrain: 'FWD',
        engineBadge: '1.6 TDI (115) • 115 HP',
        engineSubLabel: { en: 'DDYA / DGTE (11/2016–04/2020) • 5-MT / 7-DSG • 250 Nm', de: 'DDYA / DGTE (11/2016–04/2020) • 5-Gang / 7-DSG • 250 Nm', ru: 'DDYA / DGTE (11/2016–04/2020) • 5-МКПП / 7-DSG • 250 Н·м' },
        originalMsrp: { en: '€23,690 New', de: '23.690 € Neu', ru: '€23 690 новый' },
        estUsedPrice: '€11,200',
        perkLabel: { en: '2017+ Facelift Small Diesel • Euro 6d-TEMP (DGTE)', de: 'Facelift-Spar-Diesel • Sauberes Euro 6d-TEMP', ru: 'Рестайлинг 2017+ • Чистый дизель Euro 6d-TEMP' },
        remarkablePositives: {
          en: ['Refined late EA288 1.6 TDI (DGTE adds clean SCR)', 'Quicker 9.8 s sprint & effortless 250 Nm torque', '380 L / 1,210 L boot & 1,500 kg braked tow', '2017+ facelift interior with 8" screen & LEDs', '4.2–4.9 L/100km & top 1.6 diesel resale value'],
          de: ['Ausgereifter EA288 (DGTE mit sauberem AdBlue-SCR)', 'Flottere 9,8 s & kräftige 250 Nm Durchzug', '380 L Kofferraum & 1.500 kg Anhängelast', 'Facelift-Kabine ab 2017 mit 8"-Screen & Voll-LED', '4,2–4,9 L/100km & wertstabilster 1.6 TDI'],
          ru: ['Доработанный EA288 (поздний DGTE с AdBlue SCR)', 'Ускорение 9,8 с и тяговитые 250 Н·м с низов', 'Багажник 380 л и прицеп 1 500 кг', 'Рестайлинговый салон 2017+ с экраном 8" и Full LED', 'Расход 4,2–4,9 л/100 км и лучшая ликвидность 1.6 TDI']
        },
        notableNegatives: {
          en: ['2018+ DGTE AdBlue tank/injector adds complexity', 'Manual remains 5-MT (or dry DQ200 7-DSG)', 'Torsion-beam rear axle rides firmer than Golf', 'DPF & water pump still punish short-trip usage', 'Nearer 2.0 TDI 150 prices on late examples'],
          de: ['AdBlue-System ab DGTE (2018+) als zusätzlicher Punkt', 'Handschalter bleibt 5-Gang (oder Trocken-7-DSG)', 'Verbundlenkerachse straffer abgestimmt', 'DPF & Wasserpumpe meiden reine Kurzstrecke', 'Späte 115er preislich nah am stärkeren 2.0 TDI'],
          ru: ['Система AdBlue на DGTE (2018+) усложняет обслуживание', 'Механика осталась 5-ступенчатой (или сухой 7-DSG)', 'Задняя балка жёстче на неровностях', 'DPF и помпа не любят исключительно городской цикл', 'Свежие экземпляры близки по цене к 2.0 TDI 150']
        },
        specOverrides: {
          engineName: { en: '1.6 TDI (115) I4 Turbo-Diesel', de: '1.6 TDI (115) Reihenvierzylinder Turbodiesel', ru: '1.6 TDI (115) R4 Турбодизель' },
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '9.8 s',
          topSpeed: '197 km/h',
          realWorldFuel: '4.2–4.9 L/100km',
          tankRange: '50 L (~1,095 km)',
          euroNorm: 'Euro 6 / 6d-TEMP',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.0, badges: {
            en: ['5-MT + DMF Standard', 'Optional Dry 7-DSG'],
            de: ['5-Gang + ZMS Serie', 'Optional Trocken-7-DSG'],
            ru: ['5-МКПП + ДММ в базе', 'Опц. сухой 7-DSG']
          } },
          buildQualityRust: { score: 8.2, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.9, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.6, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 8.0, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 8.1, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.5, badges: {
            en: ['1,500 kg Braked', '510 kg Payload'],
            de: ['1,500 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,500 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 6.2, badges: {
            en: ['9.8 s 0–100 km/h', '197 km/h Top'],
            de: ['9,8 s 0–100 km/h', '197 km/h Spitze'],
            ru: ['9,8 s 0–100 км/ч', 'Макс. 197 км/ч']
          } },
          handlingAgility: { score: 7.2, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 9.0, badges: {
            en: ['4.2–4.9 L/100km', '50 L (~1,095 km)'],
            de: ['4,2–4,9 L/100km', '50 L (~1,095 km)'],
            ru: ['4,2–4,9 л/100 км', '50 L (~1,095 km)']
          } },
          taxInsuranceNorm: { score: 7.7, badges: {
            en: ['Euro 6d-TEMP', 'Clean Diesel Bracket'],
            de: ['Euro 6d-TEMP', 'Sauberer Euro-6d-Diesel'],
            ru: ['Euro 6d-TEMP', 'Чистый дизель Euro 6d']
          } },
          maintenanceRepairCosts: {
            score: 7.5,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Diesel fuel filter & glow-plug health check', de: 'Kraftstofffilter & Glühkerzen-Check', ru: 'Топливный фильтр и проверка свечей накала' }, cost: '€170–€290' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA288 timing belt kit, tensioners & water pump', de: 'EA288 Zahnriemen-Satz inkl. Spannrollen & Wasserpumpe', ru: 'Замена комплекта ремня ГРМ EA288 и помпы' }, cost: '€650–€980' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & auxiliary drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '95,000–150,000 km', de: '95.000–150.000 km', ru: '95–150 тыс. км' }, action: { en: 'Switchable coolant pump housing & thermostat seal', de: 'Schaltbare Wasserpumpe / Thermostatmodul ersetzen', ru: 'Замена управляемой помпы и термостата' }, cost: '€520–€820', risk: { en: 'Stuck pump shroud causes sudden overheating', de: 'Klemmende Regelhülse führt zu Überhitzung', ru: 'Заклинивание шторки помпы ведёт к перегреву' }, damage: '€1,800–€3,200' },
                { when: { en: '130,000–195,000 km', de: '130.000–195.000 km', ru: '130–195 тыс. км' }, action: { en: 'DPF ash clean / EGR cooler & differential pressure sensor', de: 'DPF-Reinigung / AGR-Kühler & Differenzdrucksensor', ru: 'Чистка DPF / теплообменника EGR и датчик давления' }, cost: '€440–€920', risk: { en: 'Limp mode, clogged DPF or internal EGR coolant leak', de: 'Notlauf, verstopfter DPF oder Kühlmittelverlust im AGR', ru: 'Аварийный режим, засор DPF или течь в EGR' }, damage: '€1,400–€2,600' },
                { when: { en: '160,000–215,000 km', de: '160.000–215.000 km', ru: '160–215 тыс. км' }, action: { en: 'Dual-mass flywheel (DMF) & clutch release bearing', de: 'Zweimassenschwungrad (ZMS) & Kupplungssatz', ru: 'Двухмассовый маховик (ДММ) и сцепление' }, cost: '€950–€1,550', risk: { en: 'Metallic idle rattle & driveline vibration', de: 'Metallisches Leerlaufklackern & Vibrationen', ru: 'Стук на холостых и вибрация при трогании' }, damage: '€1,800–€2,600' }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '2.0-tdi-150',
        engineRef: 'vag-2.0-tdi-150',
        defaultGearboxId: 'mq350-6mt',
        gearboxes: [
          { id: 'mq350-6mt', isDefault: true },
          {
            id: 'dq250-6dsg',
            estUsedPrice: '€12,800',
            specOverrides: {
              sprint0100: '8.4 s',
              topSpeed: '215 km/h',
              realWorldFuel: '5.0–5.8 L/100km'
            },
            subStatDeltas: {
              transmissionDriveline: { score: 8.1, badges: {
                en: ['Wet 6-DSG (60k Service)'],
                de: ['Nasses 6-DSG (60 Tkm Öl)'],
                ru: ['Мокрый 6-DSG (масло 60к)']
              } },
              accelerationOvertaking: { score: 7.6, badges: {
                en: ['8.4s 0–100 km/h'],
                de: ['8,4s 0–100 km/h'],
                ru: ['8,4с 0–100 км/ч']
              } },
              efficiencyFuel: { score: 8.2, badges: {
                en: ['5.0–5.8 L/100km', '50L Tank Range'],
                de: ['5,0–5,8 L/100km', '50L Reichweite'],
                ru: ['5,0–5,8 л/100 км', 'Бак 50 л']
              } }
            }
          },
          {
            id: 'dq381-7dsg',
            estUsedPrice: '€15,200',
            specOverrides: {
              sprint0100: '8.4 s',
              topSpeed: '215 km/h',
              realWorldFuel: '4.8–5.6 L/100km'
            },
            subStatDeltas: {
              transmissionDriveline: { score: 8.4, badges: {
                en: ['Wet 7-DSG (DQ381)'],
                de: ['Modernes Nass-7-DSG'],
                ru: ['Мокрый 7-DSG (DQ381)']
              } },
              accelerationOvertaking: { score: 7.6, badges: {
                en: ['8.4s 0–100 km/h'],
                de: ['8,4s 0–100 km/h'],
                ru: ['8,4с 0–100 км/ч']
              } },
              efficiencyFuel: { score: 8.4, badges: {
                en: ['4.8–5.6 L/100km', '50L Tank Range'],
                de: ['4,8–5,6 L/100km', '50L Reichweite'],
                ru: ['4,8–5,6 л/100 км', 'Бак 50 л']
              } }
            }
          }
        ],
        buyerFitGroup: 'tdi-20',
        dossierGroup: 'tdi-ea288',
        isDefault: false,
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '2.0 TDI (150) • 150 HP',
        engineSubLabel: { en: 'CKFC / CRMB / DFFA (11/2012–04/2020) • 6-MT / Wet 6-/7-DSG • 340 Nm', de: 'CKFC / CRMB / DFFA (11/2012–04/2020) • 6-Gang / Nass-DSG • 340 Nm', ru: 'CKFC / CRMB / DFFA (11/2012–04/2020) • 6-МКПП / Мокрый DSG • 340 Н·м' },
        originalMsrp: { en: '€25,490 New', de: '25.490 € Neu', ru: '€25 490 новый' },
        estUsedPrice: '€11,800',
        perkLabel: { en: 'Flagship Commuter Diesel • Heavy-Duty MQ350 / Wet DSG', de: 'Langstrecken-Klassiker • Kräftige 340 Nm + Nass-DSG', ru: 'Трассовый бестселлер • 340 Н·м и мокрый DSG' },
        remarkablePositives: {
          en: ['Tough EA288 2.0 TDI regularly clears 250k+ km', '340 Nm punch hits 100 km/h in 8.4 s effortlessly', 'Upgrades gearbox to MQ350 6-MT or wet 6/7-DSG', 'Available across FR, Xcellence & Style with 1,600 kg tow', '4.7–5.5 L/100km & strong long-haul value hold'],
          de: ['Langlebiger EA288 2.0 TDI schafft oft über 250 Tkm', 'Souveräne 340 Nm & flotte 8,4 s auf 100 km/h', 'Starkes MQ350 6-Gang oder nasses 6-/7-DSG ab Werk', 'Mit FR, Xcellence & Style plus 1.600 kg Anhängelast', '4,7–5,5 L/100km & hohe Langstrecken-Wertstabilität'],
          ru: ['Надёжный 2.0 TDI EA288 спокойно ходит 250+ тыс. км', 'Солидные 340 Н·м и уверенные 8,4 с до 100 км/ч', 'Усиленная 6-МКПП MQ350 или мокрый 6/7-DSG', 'Богатый выбор FR / Xcellence и прицеп 1 600 кг', 'Расход 4,7–5,5 л/100 км и отличный спрос на вторичке']
        },
        notableNegatives: {
          en: ['Water pump, DMF & wet DSG 60k km oil need checking', 'Leon 150 still keeps torsion-beam rear (unlike Golf)', 'Higher diesel road tax; 2018+ DFFA adds AdBlue', 'Diesel thrum louder under cold acceleration than Golf', 'Heavy-mileage fleet listings demand service proof'],
          de: ['Wasserpumpe, ZMS & 60-Tkm-DSG-Ölwechsel beachten', 'Anders als Golf VII im Leon 150 mit Verbundlenkerachse', 'Höhere Diesel-Steuer; späte DFFA mit AdBlue-System', 'Kalt etwas kerniger gedämmt als ein VW Golf VII', 'Viele Vielfahrer-Autos — Wartungshistorie exakt prüfen'],
          ru: ['Следите за помпой, маховиком ДММ и ТО мокрого DSG', 'В отличие от Golf VII у 150 л.с. сзади балка', 'Выше налог; с 2018 г. появилась система AdBlue', 'Шумоизоляция мотора чуть проще, чем в Golf VII', 'Много машин с трассовым пробегом — нужна история']
        },
        specOverrides: {
          engineName: { en: '2.0 TDI (150) I4 Turbo-Diesel', de: '2.0 TDI (150) Reihenvierzylinder Turbodiesel', ru: '2.0 TDI (150) R4 Турбодизель' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,600 kg',
          sprint0100: '8.4 s',
          topSpeed: '215 km/h',
          realWorldFuel: '4.7–5.5 L/100km',
          tankRange: '50 L (~980 km)',
          euroNorm: 'Euro 5 / 6 / 6d-TEMP',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.4, badges: {
            en: ['Overbuilt MQ350 6-MT', 'Optional Wet 6-/7-DSG'],
            de: ['Starkes MQ350 6-Gang', 'Optional Nass-DSG'],
            ru: ['Усиленная MQ350 6-МКПП', 'Опц. мокрый DSG']
          } },
          buildQualityRust: { score: 8.2, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.9, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.7, badges: {
            en: ['Supple Torsion-Beam', '~68 dB Cruiser'],
            de: ['Ausgewogenes Fahrwerk', 'Ruhig ~68 dB'],
            ru: ['Собранное шасси', 'Тихо ~68 дБ']
          } },
          interiorQualityFeatures: { score: 8.0, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 8.1, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.8, badges: {
            en: ['1,600 kg Braked', '510 kg Payload'],
            de: ['1,600 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,600 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 7.4, badges: {
            en: ['8.4 s 0–100 km/h', '215 km/h Top'],
            de: ['8,4 s 0–100 km/h', '215 km/h Spitze'],
            ru: ['8,4 s 0–100 км/ч', 'Макс. 215 км/ч']
          } },
          handlingAgility: { score: 7.5, badges: {
            en: ['Lighter Nose • XDS', 'Sharp MQB Turn-In'],
            de: ['Agiles Einlenken • XDS', 'Sichere Straßenlage'],
            ru: ['Лёгкий передок • XDS', 'Точный руль MQB']
          } },
          brakingPerformance: { score: 8.3, badges: {
            en: ['4× Discs · ~35m', 'Multi-Collision Brake'],
            de: ['4× Scheiben · ~35m', 'Multikollisionsbremse'],
            ru: ['4× диски · ~35м', 'Тормоз при ДТП']
          } },
          efficiencyFuel: { score: 8.5, badges: {
            en: ['4.7–5.5 L/100km', '50 L (~980 km)'],
            de: ['4,7–5,5 L/100km', '50 L (~980 km)'],
            ru: ['4,7–5,5 л/100 км', '50 L (~980 km)']
          } },
          taxInsuranceNorm: { score: 7.2, badges: {
            en: ['Euro 6 / 6d-TEMP', 'Moderate Diesel Tax'],
            de: ['Euro 6 / 6d-TEMP', 'Diesel-Steuer'],
            ru: ['Euro 6 / 6d-TEMP', 'Дизельный налог']
          } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: {
              en: ['Wide MQB Parts Supply', '210k km Timing Belt'],
              de: ['Günstige MQB-Teilelage', '210 Tkm Zahnriemen'],
              ru: ['Доступные детали MQB', 'Ремень на 210 тыс.']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Diesel fuel filter & glow-plug health check', de: 'Kraftstofffilter & Glühkerzen-Check', ru: 'Топливный фильтр и проверка свечей накала' }, cost: '€170–€290' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA288 timing belt kit, tensioners & water pump', de: 'EA288 Zahnriemen-Satz inkl. Spannrollen & Wasserpumpe', ru: 'Замена комплекта ремня ГРМ EA288 и помпы' }, cost: '€650–€980' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & auxiliary drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '95,000–150,000 km', de: '95.000–150.000 km', ru: '95–150 тыс. км' }, action: { en: 'Switchable coolant pump housing & thermostat seal', de: 'Schaltbare Wasserpumpe / Thermostatmodul ersetzen', ru: 'Замена управляемой помпы и термостата' }, cost: '€520–€820', risk: { en: 'Stuck pump shroud causes sudden overheating', de: 'Klemmende Regelhülse führt zu Überhitzung', ru: 'Заклинивание шторки помпы ведёт к перегреву' }, damage: '€1,800–€3,200' },
                { when: { en: '130,000–195,000 km', de: '130.000–195.000 km', ru: '130–195 тыс. км' }, action: { en: 'DPF ash clean / EGR cooler & differential pressure sensor', de: 'DPF-Reinigung / AGR-Kühler & Differenzdrucksensor', ru: 'Чистка DPF / теплообменника EGR и датчик давления' }, cost: '€440–€920', risk: { en: 'Limp mode, clogged DPF or internal EGR coolant leak', de: 'Notlauf, verstopfter DPF oder Kühlmittelverlust im AGR', ru: 'Аварийный режим, засор DPF или течь в EGR' }, damage: '€1,400–€2,600' },
                { when: { en: '160,000–215,000 km', de: '160.000–215.000 km', ru: '160–215 тыс. км' }, action: { en: 'Dual-mass flywheel (DMF) & clutch release bearing', de: 'Zweimassenschwungrad (ZMS) & Kupplungssatz', ru: 'Двухмассовый маховик (ДММ) и сцепление' }, cost: '€950–€1,550', risk: { en: 'Metallic idle rattle & driveline vibration', de: 'Metallisches Leerlaufklackern & Vibrationen', ru: 'Стук на холостых и вибрация при трогании' }, damage: '€1,800–€2,600' }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      },
      {
        id: '2.0-tdi-184',
        engineRef: 'vag-2.0-tdi-184',
        defaultGearboxId: 'mq350-6mt',
        gearboxes: [
          { id: 'mq350-6mt', isDefault: true },
          {
            id: 'dq250-6dsg',
            estUsedPrice: '€13,900',
            specOverrides: {
              sprint0100: '7.5 s',
              topSpeed: '226 km/h',
              realWorldFuel: '5.3–6.1 L/100km'
            },
            subStatDeltas: {
              transmissionDriveline: { score: 8.1, badges: {
                en: ['Wet 6-DSG (60k Service)'],
                de: ['Nasses 6-DSG (60 Tkm Öl)'],
                ru: ['Мокрый 6-DSG (масло 60к)']
              } },
              accelerationOvertaking: { score: 8.1, badges: {
                en: ['7.5s 0–100 km/h'],
                de: ['7,5s 0–100 km/h'],
                ru: ['7,5с 0–100 км/ч']
              } },
              efficiencyFuel: { score: 7.9, badges: {
                en: ['5.3–6.1 L/100km', '50L Tank Range'],
                de: ['5,3–6,1 L/100km', '50L Reichweite'],
                ru: ['5,3–6,1 л/100 км', 'Бак 50 л']
              } }
            }
          }
        ],
        buyerFitGroup: 'tdi-fr',
        dossierGroup: 'mqb-fr-multilink',
        isDefault: false,
        fuelType: 'diesel',
        hp: 184,
        drivetrain: 'FWD',
        engineBadge: '2.0 TDI FR (184) • 184 HP',
        engineSubLabel: { en: 'CUPA / CUNA / DJGA (06/2013–08/2018) • 6-MT / Wet 6-DSG • 380 Nm', de: 'CUPA / CUNA / DJGA (06/2013–08/2018) • 6-Gang / Nass-6-DSG • 380 Nm', ru: 'CUPA / CUNA / DJGA (06/2013–08/2018) • 6-МКПП / Мокрый 6-DSG • 380 Н·м' },
        originalMsrp: { en: '€28,690 New', de: '28.690 € Neu', ru: '€28 690 новый' },
        estUsedPrice: '€12,900',
        perkLabel: { en: '380 Nm GTD-Spec Engine • Multi-Link + 312mm FR', de: 'GTD-Technik (380 Nm) • Mehrlenker & 312-mm-Bremse', ru: 'Мотор от Golf GTD (380 Н·м) • Многорычажка FR' },
        remarkablePositives: {
          en: ['Shares Golf GTD 184 HP EA288 heart & wet 6-DSG', 'Huge 380 Nm torque rockets 0–100 in 7.5 s', 'Includes multi-link rear axle & 312mm FR brakes', 'FR Xcellence/Sport cabin at much less than GTD cost', '5.1–5.9 L/100km highway burn & 900+ km range'],
          de: ['Teilt GTD-Motor (184 PS) samt nassem 6-Gang-DSG', 'Brachiale 380 Nm & flotte 7,5 s auf 100 km/h', 'Serienmäßig mit Mehrlenkerachse & 312-mm-Bremse', 'Sport-Technik deutlich günstiger als ein Golf GTD', '5,1–5,9 L/100km & über 900 km Reichweite'],
          ru: ['Тот же 184-сильный дизель, что у Golf GTD, и мокрый 6-DSG', 'Мощнейшие 380 Н·м разгоняют до 100 за 7,5 с', 'Задняя многорычажка и тормоза 312 мм FR в базе', 'Хот-дизель заметно дешевле VW Golf GTD', 'Расход 5,1–5,9 л/100 км и запас хода 900+ км']
        },
        notableNegatives: {
          en: ['Higher-output CUNA can consume oil past 140k km', 'Mandatory 60k DSG oil + DMF, EGR & DPF upkeep', 'Firm FR dampers ride harshly on 18" alloys', 'Wet road wheelspin off the line with 380 Nm FWD', 'Euro 5/6 without AdBlue drops access in strict cities'],
          de: ['Späte CUNA verbrauchen ab ca. 140 Tkm teils mehr Öl', '60-Tkm-DSG-Öl, ZMS, AGR & DPF im Budget halten', 'Straffes FR-Fahrwerk auf 18"-Rädern recht hart', '380 Nm zerren bei Nässe spürbar an der Vorderachse', 'Euro 5/6 ohne AdBlue in strengen Zonen benachteiligt'],
          ru: ['Версии CUNA после 140 тыс. км могут подъедать масло', 'Учитывайте ТО мокрого DSG (60к), ДММ, EGR и DPF', 'Жёсткая подвеска FR на 18-х дисках на кочках', '380 Н·м на переднем приводе буксуют в дождь', 'Ранние версии без AdBlue теряют допуск в эко-зоны']
        },
        specOverrides: {
          engineName: { en: '2.0 TDI (184) EA288 FR', de: '2.0 TDI (184) Reihenvierzylinder Turbodiesel', ru: '2.0 TDI (184) R4 Турбодизель' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,600 kg',
          sprint0100: '7.5 s',
          topSpeed: '228 km/h',
          realWorldFuel: '5.1–5.9 L/100km',
          tankRange: '50 L (~910 km)',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod',
          suspensionWear: '@suspMultiLink',
          rideTuning: { en: 'FR Sport Chassis · Multi-Link Rear', de: 'FR-Sportfahrwerk · Mehrlenker-HA', ru: 'Спорт-шасси FR · Многорычажка' },
          braking1000: '~34.2 m'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: {
            en: ['MQ350 6-MT (380 Nm)', 'Optional Wet 6-DSG'],
            de: ['MQ350 6-Gang (380 Nm)', 'Optional Nass-6-DSG'],
            ru: ['Усиленная MQ350 6-МКПП', 'Опц. мокрый 6-DSG']
          } },
          buildQualityRust: { score: 8.1, badges: {
            en: ['Galvanized MQB', '12-Yr Rust Warranty'],
            de: ['Verzinkter MQB', '12 J. Rostgarantie'],
            ru: ['Оцинкованный MQB', 'Гарантия 12 лет']
          } },
          electronicsReliability: { score: 7.9, badges: {
            en: ['Mature MQB Bus', 'Check Easy Connect'],
            de: ['Ausgereifte Elektronik', 'Touchscreen prüfen'],
            ru: ['Надёжная электрика', 'Проверить экран']
          } },
          rideNoiseComfort: { score: 7.7, badges: {
            en: ['Multi-Link Control', 'Firm FR Springs'],
            de: ['Mehrlenker-Komfort', 'Straffe FR-Federn'],
            ru: ['Многорычажка сзади', 'Упругая подвеска FR']
          } },
          interiorQualityFeatures: { score: 8.0, badges: {
            en: ['Soft-Touch Top Dash', 'Driver-Focused Console'],
            de: ['Soft-Touch-Armatur', 'Fahrer-Cockpit'],
            ru: ['Мягкий верх панели', 'Развёрнута к водителю']
          } },
          visibilityManeuverability: { score: 7.9, badges: {
            en: ['10.2m Tight Circle', '4.28m Compact'],
            de: ['10,2m Wendekreis', '4,28m Kompakt'],
            ru: ['Разворот 10,2м', 'Длина 4,28м']
          } },
          safetyProtection: { score: 8.0, badges: {
            en: ['5★ Euro NCAP', 'Full LED Option'],
            de: ['5★ Euro NCAP', 'Voll-LED verfügbar'],
            ru: ['5★ Euro NCAP', 'Опц. Full LED фары']
          } },
          passengerSpaceErgonomics: { score: 7.4, badges: {
            en: ['Good Front/Rear Fit', '2× ISOFIX'],
            de: ['Guter Platz im Fond', '2× ISOFIX'],
            ru: ['Просторный салон', '2× ISOFIX']
          } },
          interiorBootSpace: { score: 6.4, badges: {
            en: ['380L Square Boot', '60/40 Split Fold'],
            de: ['380L Kofferraum', '60/40 umklappbar'],
            ru: ['Багажник 380л', 'Спинка 60/40']
          } },
          payloadTowing: { score: 7.8, badges: {
            en: ['1,600 kg Braked', '510 kg Payload'],
            de: ['1,600 kg Zuglast', '510 kg Zuladung'],
            ru: ['Прицеп 1,600 кг', 'Нагрузка 510 кг']
          } },
          accelerationOvertaking: { score: 8.1, badges: {
            en: ['7.5 s 0–100 km/h', '228 km/h Top'],
            de: ['7,5 s 0–100 km/h', '228 km/h Spitze'],
            ru: ['7,5 s 0–100 км/ч', 'Макс. 228 км/ч']
          } },
          handlingAgility: { score: 8.2, badges: {
            en: ['Multi-Link Rear Axle', 'Sharp FR Turn-In'],
            de: ['Mehrlenker-Hinterachse', 'Agiles FR-Fahrwerk'],
            ru: ['Многорычажка сзади', 'Острое шасси FR']
          } },
          brakingPerformance: { score: 8.9, badges: {
            en: ['312mm FR Discs · ~34.2m', 'Strong Bite'],
            de: ['312-mm-FR-Bremse · ~34,2m', 'Zupackend'],
            ru: ['Диски 312 мм FR · ~34,2м', 'Цепкие тормоза']
          } },
          efficiencyFuel: { score: 8.1, badges: {
            en: ['5.1–5.9 L/100km', '50 L (~910 km)'],
            de: ['5,1–5,9 L/100km', '50 L (~910 km)'],
            ru: ['5,1–5,9 л/100 км', '50 L (~910 km)']
          } },
          taxInsuranceNorm: { score: 7.0, badges: {
            en: ['Euro 5 / 6', 'Higher Diesel Tax'],
            de: ['Euro 5 / 6', 'Höhere Diesel-Steuer'],
            ru: ['Euro 5 / 6', 'Дизельный налог']
          } },
          maintenanceRepairCosts: {
            score: 7.8,
            badges: {
              en: ['Watch Oil Use (CUNA)', 'Wet DSG 60k Oil'],
              de: ['Ölverbrauch (CUNA) prüfen', '60-Tkm-DSG-Ölservice'],
              ru: ['Следить за маслом (CUNA)', 'Масло 6-DSG раз в 60к']
            },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Diesel fuel filter & glow-plug health check', de: 'Kraftstofffilter & Glühkerzen-Check', ru: 'Топливный фильтр и проверка свечей накала' }, cost: '€170–€290' },
                { when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' }, action: { en: 'Replace EA288 timing belt kit, tensioners & water pump', de: 'EA288 Zahnriemen-Satz inkl. Spannrollen & Wasserpumpe', ru: 'Замена комплекта ремня ГРМ EA288 и помпы' }, cost: '€650–€980' },
                { when: { en: '100,000–120,000 km', de: '100.000–120.000 km', ru: '100–120 тыс. км' }, action: { en: 'Manual gearbox oil & auxiliary drive belt refresh', de: 'Schaltgetriebeöl & Keilrippenriemen erneuern', ru: 'Замена масла МКПП и приводного ремня' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '95,000–150,000 km', de: '95.000–150.000 km', ru: '95–150 тыс. км' }, action: { en: 'Switchable coolant pump housing & thermostat seal', de: 'Schaltbare Wasserpumpe / Thermostatmodul ersetzen', ru: 'Замена управляемой помпы и термостата' }, cost: '€520–€820', risk: { en: 'Stuck pump shroud causes sudden overheating', de: 'Klemmende Regelhülse führt zu Überhitzung', ru: 'Заклинивание шторки помпы ведёт к перегреву' }, damage: '€1,800–€3,200' },
                { when: { en: '130,000–195,000 km', de: '130.000–195.000 km', ru: '130–195 тыс. км' }, action: { en: 'DPF ash clean / EGR cooler & differential pressure sensor', de: 'DPF-Reinigung / AGR-Kühler & Differenzdrucksensor', ru: 'Чистка DPF / теплообменника EGR и датчик давления' }, cost: '€440–€920', risk: { en: 'Limp mode, clogged DPF or internal EGR coolant leak', de: 'Notlauf, verstopfter DPF oder Kühlmittelverlust im AGR', ru: 'Аварийный режим, засор DPF или течь в EGR' }, damage: '€1,400–€2,600' },
                { when: { en: '160,000–215,000 km', de: '160.000–215.000 km', ru: '160–215 тыс. км' }, action: { en: 'Dual-mass flywheel (DMF) & clutch release bearing', de: 'Zweimassenschwungrad (ZMS) & Kupplungssatz', ru: 'Двухмассовый маховик (ДММ) и сцепление' }, cost: '€950–€1,550', risk: { en: 'Metallic idle rattle & driveline vibration', de: 'Metallisches Leerlaufklackern & Vibrationen', ru: 'Стук на холостых и вибрация при трогании' }, damage: '€1,800–€2,600' }
              ]
            }
          },
          depreciationResale: { score: 8.7, badges: {
            en: ['Strong EU Demand', 'Good Value Hold'],
            de: ['Gefragter Gebraucht-Tipp', 'Solider Restwert'],
            ru: ['Высокий спрос', 'Хорошая ликвидность']
          } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Nevada White Metallic', code: '2Y / LS9R', hex: '#f1f3f6', glow: 'rgba(241, 243, 246, 0.16)', isDefault: true },
    { name: 'Candy White', code: 'B4 / LB9A', hex: '#f7f8fa', glow: 'rgba(247, 248, 250, 0.16)' },
    { name: 'Urban Silver Metallic', code: 'L5 / LP7W', hex: '#b7bfc8', glow: 'rgba(183, 191, 200, 0.16)' },
    { name: 'Magnetic Grey Metallic', code: 'S7 / LS7H', hex: '#5f6770', glow: 'rgba(95, 103, 112, 0.18)' },
    { name: 'Midnight Black Metallic', code: '0E / LC9X', hex: '#181b20', glow: 'rgba(70, 82, 98, 0.18)' },
    { name: 'Desire Red Metallic', code: 'E1 / LW3X', hex: '#a81924', glow: 'rgba(168, 25, 36, 0.24)' },
    { name: 'Emocion Red', code: '9M / LS3H', hex: '#c82027', glow: 'rgba(200, 32, 39, 0.24)' },
    { name: 'Mystery Blue Metallic', code: 'G8 / LW5Z', hex: '#234a78', glow: 'rgba(35, 74, 120, 0.22)' },
    { name: 'Boheme Purple Metallic', code: 'E4 / LW4Y', hex: '#432d4a', glow: 'rgba(67, 45, 74, 0.22)' }
  ],
  engineDates: {
    '1.2-tsi-86': '11/2012–08/2018',
    '1.2-tsi-105': '11/2012–04/2014',
    '1.2-tsi-110': '04/2014–08/2018',
    '1.0-tsi-115': '05/2015–04/2020',
    '1.4-tgi-110': '03/2014–08/2018',
    '1.4-tsi-125': '11/2012–08/2018',
    '1.4-tsi-140': '11/2012–04/2014',
    '1.4-tsi-150': '04/2014–08/2018',
    '1.5-tgi-130': '01/2019–04/2020',
    '1.5-tsi-130': '09/2018–04/2020',
    '1.5-tsi-150': '09/2018–04/2020',
    '1.8-tsi-180': '03/2013–08/2018',
    '2.0-tsi-190': '09/2018–04/2020',
    '1.6-tdi-90': '11/2012–11/2016',
    '1.6-tdi-105': '11/2012–05/2015',
    '1.6-tdi-110': '09/2013–11/2016',
    '1.6-tdi-115': '11/2016–04/2020',
    '2.0-tdi-150': '11/2012–04/2020',
    '2.0-tdi-184': '06/2013–08/2018'
  },
  inDepth: {
    defaultEngineId: '1.4-tsi-150',
    defaultGroupKey: 'tsi-mid',
    verdict: {
      en: 'The **2012–2020 SEAT Leon III (5F)** takes the exact VW Golf VII MQB chassis, belt-driven EA211 petrols, and EA288 diesels and wraps them in **sharper Spanish styling, livelier turn-in, and consistently lower used prices**. The **2017 facelift** brought sleeker angular Full LED headlamps, a cleaner 8-inch touchscreen with CarPlay/Android Auto, an electronic parking brake, and refined Xcellence and FR trims.\n\nTrim-for-trim, cabin plastics lower down the doors feel simpler than a Golf VII, and all sub-180 HP versions stick with a torsion-beam rear axle. Seek out a well-kept **1.4 TSI ACT (150 HP)** or **1.5 TSI EVO (150 HP)** manual in **FR** or **Xcellence** trim—or the **2.0 TDI (150/184 HP)** for high motorway mileage.',
      de: 'Der **SEAT Leon III (5F, 2012–2020)** übernimmt genau dieselben Golf-VII-MQB-Plattformen, EA211-Zahnriemen-Benziner und EA288-Diesel – verpackt in **schnittigeres Design, ein spürbar agileres Einlenken und durchweg niedrigere Gebrauchtpreise**. Das **Facelift 2017** verbesserte zudem das Voll-LED-Licht, brachte den schnelleren 8-Zoll-Touchscreen samt Full Link, die elektrische Parkbremse sowie die Linien **Xcellence** und das geliftete **FR**-Paket.\n\nUnten an den Türverkleidungen wirkt der Kunststoff schlichter als beim Golf VII, und unter 180 PS bleibt es hinten bei der strafferen Verbundlenkerachse. Wer zum **1.4 TSI ACT (150 PS)**, **1.5 TSI EVO (150 PS)** als Handschalter oder auf Langstrecke zum **2.0 TDI (150/184 PS)** greift, bekommt eines der besten Preis-Leistungs-Pakete der Kompaktklasse.',
      ru: '**SEAT Leon III (5F, 2012–2020)** объединяет проверенную платформу MQB, ременные бензиновые моторы EA211 и дизели EA288 от VW Golf VII с **более ярким дизайном, острой управляемостью и заметно более выгодной ценой на вторичке**. **Рестайлинг 2017 года** улучшил фирменные фары Full LED, принёс 8-дюймовый экран с CarPlay/Android Auto, электроручник и богатую линейку **Xcellence**.\n\nПо шумоизоляции и мягкости нижнего пластика дверей Leon чуть проще Golf VII, а версии до 180 л.с. обходятся задней балкой вместо многорычажки. Оптимальным выбором остаются **1.4 TSI (150 л.с.)** или **1.5 TSI EVO (150 л.с.)** на механике в исполнении **FR** или **Xcellence**, а для больших пробегов — **2.0 TDI (150/184 л.с.)**.'
    },
    engineCosts: {
      '1.2-tsi-86': { group: 'tsi-small', avgFuelL100: 5.7, fuelPrice: 1.76, tax: 92, ins: 470, service: 260 },
      '1.2-tsi-105': { group: 'tsi-small', avgFuelL100: 5.8, fuelPrice: 1.76, tax: 92, ins: 490, service: 260 },
      '1.2-tsi-110': { group: 'tsi-small', avgFuelL100: 5.7, fuelPrice: 1.76, tax: 92, ins: 490, service: 260 },
      '1.0-tsi-115': { group: 'tsi-small', avgFuelL100: 5.4, fuelPrice: 1.76, tax: 86, ins: 490, service: 260 },
      '1.4-tgi-110': { group: 'tgi-cng', avgFuelL100: 4.0, fuelPrice: 1.48, tax: 72, ins: 510, service: 280 },
      '1.4-tsi-125': { group: 'tsi-mid', avgFuelL100: 5.7, fuelPrice: 1.76, tax: 96, ins: 540, service: 270 },
      '1.4-tsi-140': { group: 'tsi-mid', avgFuelL100: 5.9, fuelPrice: 1.76, tax: 102, ins: 560, service: 270 },
      '1.4-tsi-150': { group: 'tsi-mid', avgFuelL100: 5.7, fuelPrice: 1.76, tax: 96, ins: 590, service: 270 },
      '1.5-tgi-130': { group: 'tgi-cng', avgFuelL100: 3.9, fuelPrice: 1.48, tax: 78, ins: 540, service: 280 },
      '1.5-tsi-130': { group: 'tsi-evo', avgFuelL100: 5.5, fuelPrice: 1.76, tax: 96, ins: 550, service: 270 },
      '1.5-tsi-150': { group: 'tsi-evo', avgFuelL100: 5.8, fuelPrice: 1.76, tax: 102, ins: 610, service: 270 },
      '1.8-tsi-180': { group: 'tsi-fr', avgFuelL100: 7.0, fuelPrice: 1.76, tax: 158, ins: 670, service: 350 },
      '2.0-tsi-190': { group: 'tsi-fr', avgFuelL100: 7.0, fuelPrice: 1.76, tax: 168, ins: 700, service: 380 },
      '1.6-tdi-90': { group: 'tdi-16', avgFuelL100: 4.5, fuelPrice: 1.68, tax: 205, ins: 490, service: 330 },
      '1.6-tdi-105': { group: 'tdi-16', avgFuelL100: 4.6, fuelPrice: 1.68, tax: 205, ins: 500, service: 330 },
      '1.6-tdi-110': { group: 'tdi-16', avgFuelL100: 4.5, fuelPrice: 1.68, tax: 205, ins: 500, service: 330 },
      '1.6-tdi-115': { group: 'tdi-16', avgFuelL100: 4.6, fuelPrice: 1.68, tax: 210, ins: 520, service: 330 },
      '2.0-tdi-150': { group: 'tdi-20', avgFuelL100: 5.1, fuelPrice: 1.68, tax: 225, ins: 620, service: 350 },
      '2.0-tdi-184': { group: 'tdi-fr', avgFuelL100: 5.5, fuelPrice: 1.68, tax: 235, ins: 680, service: 380 }
    },
    groups: {
      'tsi-small': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Mid-Table', note: 'Belt-driven EA211 petrols avoid chain stretch; watch front suspension bushes.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Breakdowns', note: 'Same reliable EA211 hardware as VW Golf VII.' },
            { source: 'Owner Survey', value: '91.5% Reliability', note: 'Praised for nimble steering, Full LED lighting & value.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Mittelfeld', note: 'EA211-Zahnriemenmotoren unauffällig; Querlenker & Bremsscheiben prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Wenig Pannen', note: 'Bewährte Golf-VII-Großserientechnik ohne Steuerketten-Risiko.' },
            { source: 'Käufer-Feedback', value: '91,5 % Zuverlässigkeit', note: 'Gelobt für agiles Handling, Voll-LED-Licht & faires Preisniveau.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Уверенный середняк', note: 'Ременные EA211 надёжны; осматривайте передние рычаги и тормоза.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие поломки', note: 'Те же проверенные агрегаты EA211, что на VW Golf VII.' },
            { source: 'Опрос владельцев', value: '91,5% надёжность', note: 'Ценят за острую рулёжку, фары Full LED и выгодную цену.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect coolant level around the EA211 water pump housing and test every corner of the MIB touchscreen.', 'If buying a DQ200 dry 7-DSG, verify smooth uphill creep without shudder.'],
          de: ['Kühlmittelstand um das EA211-Wasserpumpengehäuse sowie alle Ecken des Touchscreens testen.', 'Beim trockenen 7-Gang-DSG (DQ200) warmes Anfahren am Berg auf Ruckeln prüfen.'],
          ru: ['Проверьте уровень антифриза у помпы EA211 и работу тачскрина во всех углах.', 'На сухом 7-DSG (DQ200) обязательно проверьте плавность трогания в горку.']
        },
        savingsNote: {
          en: 'Expect €1,500–€2,800 lower used asking prices than a comparable VW Golf VII with identical mechanics.',
          de: 'Rund 1.500–2.800 € günstiger im Gebrauchtkauf als ein technisch identischer VW Golf VII.',
          ru: 'На вторичке обычно на €1 500–2 800 дешевле технически идентичного VW Golf VII.'
        },
        market: {
          supplyDemand: { en: 'Strong supply in Style and Connect trims; clean 2017+ 1.0 TSI models sell fastest.', de: 'Großes Angebot als Style & Connect; gepflegte 2017+ 1.0 TSI finden rasch Käufer.', ru: 'Большой выбор версий Style и Connect; ухоженные рестайлинги 1.0 TSI уходят быстрее всего.' },
          sweetSpot: { en: '2017–2019 1.0 TSI 115 Style / Xcellence manual (€9,800–€12,200).', de: '2017–2019 1.0 TSI 115 Style / Xcellence Handschalter (9.800–12.200 €).', ru: '2017–2019 1.0 TSI 115 Style / Xcellence МКПП (€9 800–12 200).' },
          outlook3to5yr: { en: 'Steady demand as an affordable German-engineered compact.', de: 'Stabile Nachfrage als bezahlbarer Kompaktwagen mit Großserientechnik.', ru: 'Стабильный спрос как на доступный и проверенный европейский хэтчбек.' }
        },
        watchoutExtra: {
          en: ['Skip dim pre-facelift halogen lamps—look for factory Full LED headlights.'],
          de: ['Schwache Halogenlichter meiden — nach Möglichkeit ab Werk mit Voll-LED suchen.'],
          ru: ['Лучше избегать базового галогена — ищите машины с заводской оптикой Full LED.']
        }
      },
      'tsi-mid': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Above-Average Score', note: '1.4 TSI EA211 manual variants age cleanly with minimal powertrain issues.' },
            { source: 'ADAC Pannenstatistik', value: 'Dependable Record', note: 'Belt drive cured early pre-2012 chain problems permanently.' },
            { source: 'Owner Survey', value: '92.4% Reliability', note: 'Rated the cleanest petrol sweet spot across Leon 5F owners.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Überdurchschnittlich', note: '1.4 TSI EA211 als Handschalter glänzt mit sehr wenigen Antriebsmängeln.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'Zahnriemen-EA211 löst alte Steuerketten-Probleme dauerhaft.' },
            { source: 'Käufer-Feedback', value: '92,4 % Zuverlässigkeit', note: 'Für viele Leon-5F-Fahrer der rundeste Benzinmotor der Baureihe.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Версии 1.4 TSI EA211 на механике крайне редко беспокоят по мотору.' },
            { source: 'ADAC Pannenstatistik', value: 'Высокая надёжность', note: 'Ременной EA211 окончательно решил прошлые проблемы цепей ГРМ.' },
            { source: 'Опрос владельцев', value: '92,4% надёжность', note: 'Признан самым сбалансированным бензиновым мотором Leon 5F.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect under-manifold coolant pipes for pink residue, verify Full LED headlights work evenly, and check 6-speed shift smoothness.', 'If DSG is fitted on 150 HP ACT, confirm clean warm stop-start creep.'],
          de: ['Kühlmittelleitungen am Thermostat auf rosa Krusten prüfen, Voll-LEDs testen und 6-Gang-Schaltwege abgleichen.', 'Bei 150 PS DSG unbedingt warmes Anfahrverhalten testen.'],
          ru: ['Осмотрите патрубки помпы на розовый налёт, проверьте все секции Full LED и 6-МКПП.', 'Для 150 л.с. с 7-DSG обязательна проверка плавности трогания в пробках.']
        },
        savingsNote: {
          en: 'Blends ~8.0 s hot-hatch pace with ~5.7 L/100km petrol economy and modest insurance groups.',
          de: 'Verbindet flotte ~8,0 s auf 100 mit rund 5,7 L/100km Praxisverbrauch und fairer Einstufung.',
          ru: 'Сочетает динамику около 8,0 с до 100 с реальным расходом ~5,7 л/100 км и умеренной страховкой.'
        },
        market: {
          supplyDemand: { en: 'High private-buyer demand—clean 1.4 TSI 125/150 FR & Xcellence manuals sell within days.', de: 'Sehr hohe Privatnachfrage — gepflegte 1.4 TSI 125/150 FR & Xcellence Handschalter sind schnell vergriffen.', ru: 'Отличный спрос — ухоженные 1.4 TSI (125/150) FR и Xcellence на механике продаются очень быстро.' },
          sweetSpot: { en: '2016–2018 1.4 TSI ACT 150 FR / Xcellence 6-MT (€11,500–€14,200).', de: '2016–2018 1.4 TSI ACT 150 FR / Xcellence 6-Gang (11.500–14.200 €).', ru: '2016–2018 1.4 TSI ACT 150 FR / Xcellence 6-МКПП (€11 500–14 200).' },
          outlook3to5yr: { en: 'Strong residual retention thanks to avoided 1.5 kangarooing & durable belt architecture.', de: 'Sehr wertstabil dank robuster Zahnriemen-Technik ohne frühe 1.5-TSI-Softwaremacke.', ru: 'Отличная сохранность стоимости благодаря удачной конструкции без детских болезней.' }
        },
        watchoutExtra: {
          en: ['Verify early 2013–14 140 HP units had cam-phaser/pump checks updated.'],
          de: ['Bei frühen 2013–14er 140-PS-Modellen Wasserpumpe und Nockenwellenversteller prüfen.'],
          ru: ['На ранних версиях 140 л.с. (2013–14) проверьте помпу и фазорегулятор.']
        }
      },
      'tsi-evo': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Clean Late Facelift', note: 'Youngest 2018–20 Leon 5F units pass first inspections cleanly.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Breakdowns', note: 'Post-update DACA/DADA/DPCA units prove reliable.' },
            { source: 'Owner Survey', value: '91.8% Reliability', note: 'Appreciated for Digital Cockpit, Full Link & Miller-cycle efficiency.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Saubere Spätläufer', note: 'Junge 2018–20er Facelift-Fahrzeuge schneiden bei HU sehr ordentlich ab.' },
            { source: 'ADAC Pannenstatistik', value: 'Wenig Pannen', note: 'Nach Software-Update unauffällige Miller-Zyklus-Motoren.' },
            { source: 'Käufer-Feedback', value: '91,8 % Zuverlässigkeit', note: 'Gelobt für Digital Cockpit, Full Link und niedrigen Reiseverbrauch.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Свежий рестайлинг', note: 'Поздние машины 2018–2020 гг. проходят первые техосмотры без замечаний.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие отказы', note: 'После обновления ПО моторы цикла Миллера показывают высокую надёжность.' },
            { source: 'Опрос владельцев', value: '91,8% надёжность', note: 'Хвалят за цифровую приборку, CarPlay и экономичность на трассе.' }
          ]
        },
        extendedChecks: {
          en: ['Cold-start test a 2018–19 1.5 TSI in 1st/2nd gear to confirm the ECU kangarooing update was installed.', 'Check OPF petrol filter readiness & Digital Cockpit pixel health.'],
          de: ['2018–19er 1.5 TSI kalt im 1./2. Gang auf aktualisierte Motorsoftware ohne Ruckeln testen.', 'OPF-Status & Digital Cockpit kurz prüfen.'],
          ru: ['Прокатитесь на холодном 1.5 TSI на 1–2-й передаче, убедившись в отсутствии рывков.', 'Проверьте работу экрана Digital Cockpit и отсутствие ошибок по OPF.']
        },
        savingsNote: {
          en: 'Euro 6d-TEMP compliance & Miller-cycle economy give peace of mind in strict urban emission zones.',
          de: 'Euro 6d-TEMP und Miller-Zyklus-Effizienz bieten langfristige Planungssicherheit in Städten.',
          ru: 'Нормы Euro 6d-TEMP и цикл Миллера дают уверенность в городских эко-зонах на годы вперёд.'
        },
        market: {
          supplyDemand: { en: 'Low mileage & 2019–20 Black Edition / Xcellence / FR specs remain heavily sought after.', de: 'Späte 2019–20er Sondermodelle (FR/Xcellence/Black Edition) sind sehr stark nachgefragt.', ru: 'Поздние машины 2019–20 гг. в топ-версиях FR и Xcellence пользуются высоким спросом.' },
          sweetSpot: { en: '2019–2020 1.5 TSI EVO 150 FR / Xcellence manual (€13,900–€16,500).', de: '2019–2020 1.5 TSI EVO 150 FR / Xcellence 6-Gang (13.900–16.500 €).', ru: '2019–2020 1.5 TSI EVO 150 FR / Xcellence МКПП (€13 900–16 500).' },
          outlook3to5yr: { en: 'Retains value strongly as buyers prefer late 5F physical knobs over early Mk4 KL touch sliders.', de: 'Sehr wertstabil, da viele Käufer die echten Klimaregler des 5F dem reinen Touch-Nachfolger vorziehen.', ru: 'Отлично держит цену, так как многие предпочитают физические кнопки Leon 5F сенсорам преемника.' }
        },
        watchoutExtra: {
          en: ['Remember 1.5 TSI Leon 130 & 150 keep torsion-beam rear axles vs VW Golf VII multi-link.'],
          de: ['Beachten: Auch der 1.5 TSI 130/150 nutzt beim Leon hinten eine Verbundlenkerachse.'],
          ru: ['Учитывайте, что даже на 1.5 TSI (130/150) сзади у Leon стоит балка.']
        }
      },
      'tgi-cng': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Watch CNG Tanks & Brakes', note: 'Mechanicals mirror TSI reliability; rear coil springs & brake discs rust slightly faster.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Breakdowns', note: 'Reinforced CNG engines run cleanly on natural gas.' },
            { source: 'Owner Survey', value: '89.8% Reliability', note: 'Owners love sub-€6/100km fuel bills; 2019+ 9 L petrol tank splits opinion.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Tanks & Federn prüfen', note: 'Grundmotor solide; Hinterachsfedern und Gasdruckregler stehen unter besonderer HU-Aufsicht.' },
            { source: 'ADAC Pannenstatistik', value: 'Wenig Pannen', note: 'Ab Werk gasfeste TGI-Motoren laufen sauber und ruhig.' },
            { source: 'Käufer-Feedback', value: '89,8 % Zuverlässigkeit', note: 'Minimal-Spritkosten unter 6 €/100 km gelobt; ab 2019 nur 9-L-Benzintank.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Осмотр ГБО и пружин', note: 'Базовый мотор крепок; на ТО пристально смотрят газовые баллоны и задние пружины.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие сбои', note: 'Заводские газовые моторы TGI отличаются тихой и чистой работой.' },
            { source: 'Опрос владельцев', value: '89,8% надёжность', note: 'Радуют минимальные затраты на метан, но с 2019 г. бензобак стал 9 л.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect stamped CNG tank inspection dates, switch seamlessly between gas & petrol during the test drive, and check boot depth.', 'Verify public CNG refueling near daily routes.'],
          de: ['Gültige Gasprüfung (GAP) belegen lassen, bei Probefahrt Umschaltung CNG/Benzin testen und Kofferraumhöhe prüfen.', 'CNG-Tankstellennetz im Alltag sicherstellen.'],
          ru: ['Проверьте актуальность освидетельствования баллонов CNG и переключение газ/бензин на ходу.', 'Убедитесь в наличии метановых АГНКС рядом с вашими маршрутами.']
        },
        savingsNote: {
          en: 'Fuel expenses drop ~35–45% below petrol equivalents on regular CNG commutes.',
          de: 'Kraftstoffkosten sinken im Gasbetrieb um rund 35–45 % gegenüber einem reinen Benziner.',
          ru: 'Затраты на топливо ниже на 35–45% по сравнению с обычным бензиновым мотором.'
        },
        market: {
          supplyDemand: { en: 'Niche supply (popular in Germany, Italy, Austria & Spain fleet sales).', de: 'Nischenangebot aus Deutschland, Italien & Österreich.', ru: 'Нишевое предложение, популярное в Германии, Италии и Австрии.' },
          sweetSpot: { en: '2016–2018 1.4 TGI Style (keeps full 50 L petrol tank alongside 15 kg CNG, €8,500–€10,600).', de: '2016–2018 1.4 TGI Style (mit vollem 50-L-Benzintank neben 15 kg CNG, 8.500–10.600 €).', ru: '2016–2018 1.4 TGI Style (с баком 50 л + 15 кг газа, €8 500–10 600).' },
          outlook3to5yr: { en: 'Resale depends heavily on regional CNG pump availability.', de: 'Restwert hängt stark vom lokalen Erdgas-Tankstellennetz ab.', ru: 'Ликвидность напрямую зависит от числа метановых заправок в регионе.' }
        },
        watchoutExtra: {
          en: ['Remember 2019–20 1.5 TGI reduces petrol backup capacity to 9 L vs 50 L on earlier 1.4 TGI.'],
          de: ['Wichtig: Der 2019–20er 1.5 TGI bietet nur noch 9 L Benzin-Reserve statt 50 L beim 1.4 TGI.'],
          ru: ['Помните: у 1.5 TGI (2019–20) бензобак уменьшен до 9 л против 50 л у 1.4 TGI.']
        }
      },
      'tsi-fr': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Warm Hatch', note: 'Multi-link rear axle & bigger brakes keep handling crisp; inspect water pump.' },
            { source: 'ADAC Pannenstatistik', value: 'Dependable EA888', note: 'Gen3/3B fixed old oil-burn nightmares cleanly.' },
            { source: 'Owner Survey', value: '91.6% Reliability', note: '2.0 TSI 190 DQ381 rated the strongest fast daily Leon.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solider Sport-Kompakt', note: 'Mehrlenker-HA & 312-mm-Bremse überzeugen; Wasserpumpe & Achslager im Blick.' },
            { source: 'ADAC Pannenstatistik', value: 'Standfester Gen3', note: 'EA888 Gen3/3B behebt den alten Ölverbrauch komplett.' },
            { source: 'Käufer-Feedback', value: '91,6 % Zuverlässigkeit', note: 'Besonders der 2.0 TSI 190 mit nassem 7-DSG gilt als idealer Allrounder.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкий хот-хэтч', note: 'Многорычажка и тормоза 312 мм держат нагрузку; проверьте помпу.' },
            { source: 'ADAC Pannenstatistik', value: 'Надёжный Gen3', note: 'Моторы EA888 Gen3/3B избавлены от старых проблем с расходом масла.' },
            { source: 'Опрос владельцев', value: '91,6% надёжность', note: '2.0 TSI 190 с мокрым 7-DSG считают лучшим быстрым Leon на каждый день.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect EA888 plastic water pump / thermostat housing, test cold chain quietness, and check rear multi-link alignment bolts.', 'On 1.8 TSI automatics, remember VW fitted the dry DQ200 7-DSG instead of wet DQ381.'],
          de: ['EA888-Thermostatmodul auf Kühlwasser prüfen, Kaltstart-Kette hören und Hinterachs-Spurschrauben ansehen.', 'Wichtig: 1.8 TSI DSG nutzt das trockene DQ200, erst der 2.0 TSI 190 hat nasses 7-DSG.'],
          ru: ['Осмотрите модуль помпы EA888, послушайте цепь на холодную и проверьте развальные болты сзади.', 'У 1.8 TSI ставился сухой DQ200; крепкий мокрый 7-DSG появился только на 2.0 TSI 190.']
        },
        savingsNote: {
          en: 'Avoids Cupra insurance tiers and harsh mechanical diff costs while unlocking multi-link FR poise.',
          de: 'Spart teure Cupra-Versicherung sowie Sperrdiff-Wartung bei voller Mehrlenker-Fahrdynamik.',
          ru: 'Обходится заметно дешевле Cupra по страховке и расходам, сохраняя азартную многорычажку FR.'
        },
        market: {
          supplyDemand: { en: 'Desirable warm-hatch alternative to Golf GT/GTI; 2.0 TSI 190 models command strong money.', de: 'Beliebte Alternative unterhalb des Cupra; besonders späte 2.0 TSI 190 (DQ381) erzielen Toppreise.', ru: 'Популярная альтернатива хот-хэтчам; свежие 2.0 TSI 190 на DQ381 держат высокую цену.' },
          sweetSpot: { en: '2019–2020 2.0 TSI 190 FR (DQ381 wet 7-DSG, €15,900–€18,400) or 2016–18 1.8 TSI 6-MT (€11,800–€13,900).', de: '2019–2020 2.0 TSI 190 FR (nasses 7-DSG, 15.900–18.400 €) oder 1.8 TSI 6-Gang (11.800–13.900 €).', ru: '2019–2020 2.0 TSI 190 FR (мокрый 7-DSG, €15 900–18 400) или 1.8 TSI МКПП (€11 800–13 900).' },
          outlook3to5yr: { en: 'Strong enthusiast demand keeps clean, unmodified FR examples resilient.', de: 'Unverbastelte, gepflegte FR-Modelle bleiben langfristig begehrt.', ru: 'Немодифицированные FR с чистой историей отлично сохраняют спрос и стоимость.' }
        },
        watchoutExtra: {
          en: ['Inspect carefully for chiptuned ECUs and worn front tyres on punchy 180–190 HP FWD examples.'],
          de: ['Auf unverbastelte Software (kein Tuning) und gleichmäßigen Vorderreifen-Verschleiß achten.'],
          ru: ['Проверяйте историю на отсутствие чип-тюнинга и равномерный износ передних шин.']
        }
      },
      'tdi-16': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'High-Mileage Stamina', note: 'Tough EA288 diesel core; fleet cars need injector & DPF checks.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Breakdowns', note: 'Reliable when driven on steady regional/motorway distances.' },
            { source: 'Owner Survey', value: '90.6% Reliability', note: 'Praised for 1,000+ km tank range and low used entry price.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Langstrecken-Läufer', note: 'Solide EA288-Basis; bei Ex-Flotten Injektoren & DPF-Asche prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Wenig Pannen', note: 'Zuverlässig bei artgerechter Überland- und Autobahn-Nutzung.' },
            { source: 'Käufer-Feedback', value: '90,6 % Zuverlässigkeit', note: 'Geschätzt für über 1.000 km Reichweite & günstigen Kaufpreis.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Трассовый ресурс', note: 'Крепкий мотор EA288; на больших пробегах проверьте форсунки и DPF.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие поломки', note: 'Надёжен при регулярной загородной эксплуатации без постоянных пробок.' },
            { source: 'Опрос владельцев', value: '90,6% надёжность', note: 'Ценят за запас хода 1 000+ км и доступную цену на вторичке.' }
          ]
        },
        extendedChecks: {
          en: ['Check DPF soot load, listen for injector clatter under light throttle, and inspect the switchable coolant pump housing.', 'Verify manual 5-MT flywheel or DQ200 7-DSG smoothness warm.'],
          de: ['DPF-Aschewert auslesen lassen, Injektoren bei Teillast abhören und Wasserpumpen-Gehäuse prüfen.', 'ZMS oder optionales Trocken-7-DSG warm testen.'],
          ru: ['Проверьте заполнение сажевого фильтра DPF, работу форсунок под малой тягой и помпу.', 'Оцените состояние маховика на 5-МКПП или сухого 7-DSG на горячую.']
        },
        savingsNote: {
          en: '4.4 L/100km mixed diesel burn pays back higher diesel tax from ~20,000 km/year.',
          de: '4,4 L/100km Schnittverbrauch rechnen sich gegen die Diesel-Steuer ab ca. 20.000 km pro Jahr.',
          ru: 'Расход ~4,4 л/100 км окупает более высокий налог при пробеге от 20 тыс. км в год.'
        },
        market: {
          supplyDemand: { en: 'Abundant ex-fleet availability keeps prices sharp; favor private Euro 6 units.', de: 'Großes Ex-Flottenangebot hält Preise niedrig; gepflegte Euro-6-Privatwagen bevorzugen.', ru: 'Много бывших корпоративных авто — выбирайте частные Euro 6 с прозрачным сервисом.' },
          sweetSpot: { en: '2017–2019 1.6 TDI 115 Style / Xcellence manual (<130,000 km, €9,800–€12,200).', de: '2017–2019 1.6 TDI 115 Style / Xcellence 5-Gang (<130 Tkm, 9.800–12.200 €).', ru: '2017–2019 1.6 TDI 115 Style / Xcellence МКПП (<130 тыс. км, €9 800–12 200).' },
          outlook3to5yr: { en: 'Euro 6 / 6d-TEMP units hold value cleanly; early Euro 5 units trade strictly on budget.', de: 'Euro 6 / 6d-TEMP bleibt stabil; frühe Euro-5-Diesel spüren Umweltzonen-Abschläge.', ru: 'Версии Euro 6 / 6d-TEMP стабильно востребованы; ранний Euro 5 продаётся со скидкой.' }
        },
        watchoutExtra: {
          en: ['Remember 210,000 km / 10-year EA288 timing belt & water-pump replacement falls due on 2013–16 cars.'],
          de: ['Bei 2013–16er Modellen steht altersbedingt bald der Zahnriemen- & Pumpenwechsel an.'],
          ru: ['На машинах 2013–16 гг. пора заложить в бюджет замену ремня ГРМ и помпы.']
        }
      },
      'tdi-20': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'High-Mileage Favorite', note: 'EA288 2.0 TDI handles 250,000+ km cleanly with regular oil & belt service.' },
            { source: 'ADAC Pannenstatistik', value: 'Strong Record', note: 'Overbuilt MQ350 manual and wet 6/7-DSG cope well with 340 Nm.' },
            { source: 'Owner Survey', value: '92.6% Reliability', note: 'Top motorway mile-eater for long European commutes.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Vielfahrer-Liebling', note: 'EA288 2.0 TDI meistert 250.000+ km mit planmäßigem Riemen- und Ölservice.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr stark', note: 'Massives MQ350-Schalt- und nasses 6-/7-DSG verkraften 340 Nm problemlos.' },
            { source: 'Käufer-Feedback', value: '92,6 % Zuverlässigkeit', note: 'Einer der beliebtesten Langstrecken-Kompaktwagen Europas.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Лидер по пробегам', note: '2.0 TDI EA288 спокойно проходит 250+ тыс. км при своевременном ТО и замене ГРМ.' },
            { source: 'ADAC Pannenstatistik', value: 'Высокий рейтинг', note: 'Усиленная МКПП MQ350 и мокрые 6/7-DSG отлично держат 340 Н·м.' },
            { source: 'Опрос владельцев', value: '92,6% надёжность', note: 'Лучший выбор в линейке для регулярных дальних поездок по трассе.' }
          ]
        },
        extendedChecks: {
          en: ['Verify 60,000 km wet-DSG fluid invoices, check switchable water pump & EGR cooler, and listen for idle DMF chatter.', 'Check AdBlue injector/tank codes on 2018–20 Euro 6d-TEMP cars.'],
          de: ['60.000-km-DSG-Ölwechsel belegen lassen, Schalt-Wasserpumpe/AGR prüfen und auf ZMS-Geräusche achten.', 'Bei 2018–20er Euro-6d-Modellen AdBlue-System testen.'],
          ru: ['Проверьте чеки на замену масла в мокром DSG (раз в 60к), помпу, EGR и маховик.', 'На машинах 2018–20 гг. проверьте исправность системы AdBlue.']
        },
        savingsNote: {
          en: '340 Nm overtaking reserve paired with ~5.1 L/100km consumption — cheaper to buy than Golf VII TDI.',
          de: '340 Nm Durchzug bei ca. 5,1 L/100km Verbrauch — deutlich günstiger als ein VW Golf 2.0 TDI.',
          ru: 'Запас тяги 340 Н·м при расходе ~5,1 л/100 км и экономия €2 000+ по сравнению с Golf VII TDI.'
        },
        market: {
          supplyDemand: { en: 'Strong demand for clean Xcellence & FR 2.0 TDI 150 examples.', de: 'Sehr gefragte Kombination als FR & Xcellence mit sauberem Scheckheft.', ru: 'Стабильно высокий спрос на ухоженные FR и Xcellence с 2.0 TDI 150.' },
          sweetSpot: { en: '2017–2019 2.0 TDI 150 FR / Xcellence (6-MT or wet DQ381 7-DSG, €11,900–€14,900).', de: '2017–2019 2.0 TDI 150 FR / Xcellence (6-Gang oder DQ381 7-DSG, 11.900–14.900 €).', ru: '2017–2019 2.0 TDI 150 FR / Xcellence (6-МКПП или DQ381 7-DSG, €11 900–14 900).' },
          outlook3to5yr: { en: 'Retains value solidly among high-mileage Euro 6 commuters.', de: 'Bleibt als Euro-6-Langstreckenfahrzeug preisstabil.', ru: 'Хорошо держит цену среди экономичных трассовых авто Euro 6.' }
        },
        watchoutExtra: {
          en: ['Inspect front tyres and wishbone bushes closely on high-mileage motorway FR cars.'],
          de: ['Auf viel auf Autobahn bewegten FR-Modellen Vorderreifen und Querlenker genau prüfen.'],
          ru: ['На трассовых FR осмотрите состояние передних шин и сайлентблоков рычагов.']
        }
      },
      'tdi-fr': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Fast Cruiser — Check Bushes', note: 'Shares Golf GTD drivetrain; watch rear multi-link bushes & 312mm discs.' },
            { source: 'ADAC Pannenstatistik', value: 'Solid Powertrain', note: 'Wet 6-DSG & MQ350 handle 380 Nm reliably; watch CUNA oil use.' },
            { source: 'Owner Survey', value: '90.9% Reliability', note: 'Loved for 380 Nm torque at nearly half the running fuel cost of petrol warm hatches.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Sport-Diesel mit Reserven', note: 'Teilt GTD-Antrieb; Mehrlenker-Lager, 312-mm-Bremsen & CUNA-Ölstand prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Standfestes Getriebe', note: 'Nass-6-DSG & MQ350 vertragen 380 Nm dauerhaft.' },
            { source: 'Käufer-Feedback', value: '90,9 % Zuverlässigkeit', note: 'Geschätzt für GTD-Fahrleistungen zum halben Benziner-Verbrauch.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Быстрый дизель — проверьте подвеску', note: 'Агрегаты от Golf GTD; осматривайте заднюю многорычажку, тормоза 312 мм и расход масла CUNA.' },
            { source: 'ADAC Pannenstatistik', value: 'Выносливая КПП', note: 'Мокрый 6-DSG и MQ350 спокойно переваривают 380 Н·м.' },
            { source: 'Опрос владельцев', value: '90,9% надёжность', note: 'Ценят за динамику уровня Golf GTD при расходе 5–6 л/100 км.' }
          ]
        },
        extendedChecks: {
          en: ['Ask owners specifically about 1,000 km oil top-ups on CUNA 184 units, check 60,000 km wet-DSG service stamps, and test DPF health.', 'Confirm rear multi-link alignment bolts spin freely.'],
          de: ['Bei CUNA-184ern gezielt nach Ölverbrauch fragen, 60.000-km-DSG-Ölservice belegen lassen und DPF prüfen.', 'Exzenterschrauben der Mehrlenkerachse kontrollieren.'],
          ru: ['Уточните расход масла на моторах CUNA (184 л.с.), проверьте ТО мокрого DSG (60к) и состояние DPF.', 'Проверьте, не закисли ли развальные болты задней многорычажки.']
        },
        savingsNote: {
          en: 'Delivers identical 380 Nm Golf GTD performance while saving €2,500–€4,000 upfront on used markets.',
          de: 'Bietet exakte Golf-GTD-380-Nm-Fahrleistungen bei rund 2.500–4.000 € Ersparnis im Gebrauchtwagenkauf.',
          ru: 'Дарит динамику Golf GTD (380 Н·м), но на вторичке обходится на €2 500–4 000 дешевле.'
        },
        market: {
          supplyDemand: { en: 'Cult warm diesel in FR trim—clean, unmapped examples get snapped up rapidly.', de: 'Beliebter Sport-Diesel als FR — originale, ungetunte Exemplare sind gesucht.', ru: 'Популярный спорт-дизель FR — живые машины без чип-тюнинга быстро находят покупателя.' },
          sweetSpot: { en: '2016–2018 2.0 TDI 184 FR (wet DQ250 6-DSG or MQ350 6-MT, €11,900–€14,500).', de: '2016–2018 2.0 TDI 184 FR (nasses 6-DSG oder 6-Gang, 11.900–14.500 €).', ru: '2016–2018 2.0 TDI 184 FR (мокрый 6-DSG или 6-МКПП, €11 900–14 500).' },
          outlook3to5yr: { en: 'Unique niche appeal sustains firm prices despite older Euro 6 (no AdBlue) emission status.', de: 'Starke Nischen-Nachfrage stabilisiert Preise trotz frühem Euro 6 ohne AdBlue.', ru: 'Устойчивый интерес к хот-дизелю удерживает цену даже без системы AdBlue.' }
        },
        watchoutExtra: {
          en: ['Walk away from heavily smoked/remapped Stage 1 units with worn DPF or slipping wet DSG clutches.'],
          de: ['Finger weg von stark gechipten oder rußenden Fahrzeugen mit verschlissenem DPF/ZMS.'],
          ru: ['Откажитесь от машин с агрессивным чип-тюнингом, дымящим выхлопом или вырезанным DPF.']
        }
      }
    },

    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2017–2020 Facelift Upgrades (Full LED, MIB2 8" & Xcellence)', de: 'Facelift-Upgrades 2017–2020 (Voll-LED, 8"-MIB2 & Xcellence)', ru: 'Рестайлинг 2017–2020 (Full LED, MIB2 8" и Xcellence)' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'reference',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Reference', de: 'Reference', ru: 'Reference' },
          delta: { en: '-€1,500 – €2,200', de: '-1.500 – 2.200 €', ru: '-€1 500 – €2 200' },
          isSweetSpot: false,
          summary: {
            en: 'Fleet entry spec with manual AC, 15" steel wheels, halogen lamps, and small 5" monochrome/touch audio.',
            de: 'Schlichte Basis mit manueller Klima, 15"-Stahlrädern, Halogenlicht und kleinem 5"-Radio.',
            ru: 'Базовая версия: кондиционер, штамповки 15", галогенные фары и простой 5" экран.'
          },
          highlights: {
            en: ['Manual AC', '7 Airbags + ESP', '15" Steel Wheels'],
            de: ['Manuelle Klima', '7 Airbags + ESP', '15"-Stahlfelgen'],
            ru: ['Кондиционер', '7 подушек + ESP', 'Штамповки 15"']
          }
        },
        {
          id: 'style',
          tierClass: 'tier-3',
          tier: { en: 'Core Trim', de: 'Mitte', ru: 'Средняя' },
          name: { en: 'Style', de: 'Style', ru: 'Style' },
          delta: { en: '-€600 – €1,100', de: '-600 – 1.100 €', ru: '-€600 – €1 100' },
          isSweetSpot: false,
          summary: {
            en: 'Solid everyday spec adding dual-zone Climatronic, cruise control, leather wheel, 16" alloys & rear PDC.',
            de: 'Solider Alltagsmix mit 2-Zonen-Climatronic, Tempomat, Lederlenkrad, 16"-Alus & PDC hinten.',
            ru: 'Удачный базовый уровень: 2-зонный климат, круиз-контроль, кожаный руль, диски 16" и парктроник.'
          },
          highlights: {
            en: ['2-Zone Climatronic', '16" Alloy Wheels', 'Cruise + Rear PDC'],
            de: ['2-Zonen-Climatronic', '16"-Alufelgen', 'Tempomat + PDC hinten'],
            ru: ['2-зонный климат', 'Литые диски 16"', 'Круиз + парктроник']
          }
        },
        {
          id: 'connect',
          tierClass: 'tier-4',
          tier: { en: 'Value Pack', de: 'Sondermodell', ru: 'Спецсерия' },
          name: { en: 'Connect / Style Edition', de: 'Connect / Style Edition', ru: 'Connect / Style Edition' },
          delta: { en: '-€200 – €500', de: '-200 – 500 €', ru: '-€200 – €500' },
          isSweetSpot: false,
          summary: {
            en: 'Popular 2015–2018 special bundle packing Full Link CarPlay/Android Auto, heated seats & Full LED options.',
            de: 'Beliebte Aktionsmodelle ab 2015 mit Full Link (CarPlay/Android Auto), Sitzheizung & oft Voll-LED.',
            ru: 'Выгодные спецверсии с Full Link (CarPlay/Android Auto), подогревом сидений и частыми Full LED.'
          },
          highlights: {
            en: ['Full Link CarPlay', 'Heated Seats Bundle', 'Often Paired w/ Full LED'],
            de: ['Full Link (CarPlay)', 'Sitzheizung im Paket', 'Oft mit Voll-LED'],
            ru: ['Full Link CarPlay', 'Подогрев сидений', 'Часто с Full LED']
          }
        },
        {
          id: 'xcellence',
          tierClass: 'tier-6',
          tier: { en: 'Comfort Flagship', de: 'Komfort-Linie', ru: 'Комфорт-топ' },
          name: { en: 'Xcellence', de: 'Xcellence', ru: 'Xcellence' },
          delta: { en: '€0 – +€400', de: '0 – +400 €', ru: '€0 – +€400' },
          isSweetSpot: false,
          summary: {
            en: '2017+ comfort top line with chrome diamond grille, Kessy keyless, Alcantara/leatherette & softer suspension.',
            de: 'Ab 2017 die edle Komfort-Linie mit Chrom-Diamantgrill, Kessy Keyless, Teilleder & sanfterem Fahrwerk.',
            ru: 'Комфортный топ с 2017 г.: хромированная решётка, бесключевой Kessy, комбинированный салон и мягкая подвеска.'
          },
          highlights: {
            en: ['Chrome Grille + Kessy', 'Full LED + Comfort Tuning', 'Alcantara / Ambient Trim'],
            de: ['Chrom-Grill + Kessy', 'Voll-LED + Komfort-Federung', 'Alcantara & Ambientelicht'],
            ru: ['Хром-решётка и Kessy', 'Full LED + мягкое шасси', 'Алькантара и подсветка']
          }
        },
        {
          id: 'fr',
          tierClass: 'tier-8',
          tier: { en: 'Sweet Spot', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'FR (Formula Racing)', de: 'FR (Formula Racing)', ru: 'FR (Formula Racing)' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: {
            en: 'Strongest EU supply and resale: Full LED headlamps, SEAT Drive Profile, bolstered sport seats & 17–18" alloys.',
            de: 'Größtes Angebot & bester Werterhalt: Voll-LED-Licht, SEAT Drive Profile, Sportsitze & 17–18"-Alus.',
            ru: 'Лучший выбор по ликвидности: фары Full LED, режимы Drive Profile, спорт-кресла и диски 17–18".'
          },
          highlights: {
            en: ['Full LED + Sport Seats', 'Drive Profile Modes', '17–18" FR Alloys'],
            de: ['Voll-LED + Sportsitze', 'SEAT Drive Profile', '17–18"-FR-Alus'],
            ru: ['Full LED + спорт-сиденья', 'Выбор режимов Drive', 'Диски FR 17–18"']
          }
        }
      ],
      matrix: [
        { feature: { en: '2-Zone Climatronic', de: '2-Zonen-Climatronic', ru: '2-зонный климат' }, vals: ['no', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Alloy Wheels (16–18")', de: 'Alufelgen (16–18")', ru: 'Литые диски (16–18")' }, vals: ['no', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Rear / 360 Park Sensors', de: 'Einparkhilfe (PDC)', ru: 'Парктроники' }, vals: ['opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Full Link (CarPlay / AA)', de: 'Full Link (CarPlay / AA)', ru: 'Full Link (CarPlay / AA)' }, vals: ['no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Full LED Headlights', de: 'Voll-LED-Scheinwerfer', ru: 'Фары Full LED' }, vals: ['no', 'opt', 'opt', 'std', 'std'] },
        { feature: { en: 'Kessy Keyless Entry', de: 'Kessy Keyless Access', ru: 'Бесключевой доступ Kessy' }, vals: ['no', 'no', 'opt', 'std', 'opt'] },
        { feature: { en: 'SEAT Drive Profile + Sport Seats', de: 'Drive Profile & Sportsitze', ru: 'Drive Profile и спорт-кресла' }, vals: ['no', 'no', 'no', 'no', 'std'] },
        { feature: { en: 'Digital Cockpit (2018+)', de: 'Digital Cockpit (ab 2018)', ru: 'Цифровая приборка (с 2018)' }, vals: ['no', 'no', 'no', 'opt', 'opt'] }
      ],
      interiorNotes: {
        en: ['Driver-angled center console keeps rotary climate dials within easy reach; Xcellence adds soft chrome accents and Alcantara bolsters while FR brings red contrast stitching.'],
        de: ['Fahrerorientierte Mittelkonsole mit griffigen Klimadrehreglern; Xcellence setzt auf Chrom und Komfort, während FR rote Kontrastnähte und stärker konturierte Sportsitze mitbringt.'],
        ru: ['Развёрнутая к водителю консоль сохраняет физические крутилки климата; Xcellence радует хромом и мягкостью хода, а FR выделяется красной прострочкой и цепкими креслами.']
      },
      cabinByPowertrain: {
        petrol: { en: 'Light and eager EA211 petrols keep the cabin calm in town; 180/190 HP units add subtle exhaust tone and multi-link rear composure.', de: 'Leichte EA211-Benziner bleiben im Stadtverkehr angenehm ruhig; 180/190 PS ergänzen die ruhigere Mehrlenker-Hinterachse.', ru: 'Лёгкие бензиновые моторы EA211 тихи в городе; версии 180/190 л.с. добавляют плавность задней многорычажки.' },
        diesel: { en: 'Smooth ~68 dB motorway gait once warm; cold TDI idle clatter enters the firewall slightly more than in a VW Golf VII.', de: 'Auf der Autobahn angenehm ruhige ~68 dB; im kalten Leerlauf dringt der TDI etwas deutlicher in die Kabine als beim Golf VII.', ru: 'Уверенная трассовая шумоизоляция (~68 дБ), однако на холодном пуске дизель слышнее, чем в VW Golf VII.' }
      },
      faceliftUpgrades: {
        en: ['The 2017 Facelift sharpened Full LED headlamp/taillight optics, upgraded to an 8" MIB2 touchscreen with wireless charging, replaced the manual handbrake lever with an electronic brake + auto-hold, and introduced Xcellence alongside updated FR bumpers.'],
        de: ['Das Facelift 2017 brachte hellere Voll-LED-Scheinwerfer, den größeren 8"-MIB2-Touchscreen samt induktiver Ladeschale, eine elektrische Parkbremse mit Auto-Hold sowie die edle Linie Xcellence und überarbeitete FR-Schürzen.'],
        ru: ['Рестайлинг 2017 года обновил оптику Full LED, добавил 8-дюймовый экран MIB2 и беспроводную зарядку, заменил рычаг ручника на электронный с Auto-Hold и представил комфортную версию Xcellence наряду с обновлённым FR.']
      }
    }
  }
});
