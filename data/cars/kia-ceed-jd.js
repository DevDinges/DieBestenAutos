// AutoDuel Vehicle Data — kia-ceed-jd
registerAutoDuelVehicle({
  roster: {
    id: 'kia-ceed-jd',
    number: '23',
    carType: 'hatchback',
    gridOrder: 23,
    gridLabel: 'Kia Cee’d (JD)',
    yearMake: '2012-2018 KIA',
    shortTitle: 'CEE’D (JD)',
    fullName: '2012-2018 Kia Cee’d (JD)',
    rarityClass: 'rarity-dependable',
    rarityLabel: { en: 'VALUE ALL-ROUNDER', de: 'PREIS-LEISTUNGS-TIPP', ru: 'ПРАКТИЧНЫЙ ХЭТЧ' },
    drivetrain: 'FWD',
    image: 'assets/kia-ceed-jd.webp',
    defaultEngineId: '1.6-gdi',
    productionSite: {
      country: 'SK',
      en: 'Slovakia (Žilina)',
      de: 'Slowakei (Žilina)',
      ru: 'Словакия (Жилина)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLow',
      rideTuning: { en: 'Balanced Euro-Tuned Chassis', de: 'Ausgewogenes Euro-Fahrwerk', ru: 'Сбалансированное евро-шасси' },
      highwayNoise: { en: '~69.0 dB · Quieter 2015+ Facelift', de: '~69,0 dB · Ruhiger ab Facelift 2015', ru: '~69,0 дБ · Тише с рест. 2015' },
      cabinMaterials: { en: 'Soft-Touch Dash · Physical Dials', de: 'Soft-Touch-Cockpit · Echte Regler', ru: 'Мягкая панель · Физические кнопки' },
      controls: '@physButtons',
      turningCircle: '10.3 m',
      visibility: { en: 'Clear Front · Thick C-Pillars', de: 'Gute Frontsicht · Breite C-Säulen', ru: 'Хороший обзор вперёд · Широкие стойки' },
      euroNcap: '★★★★★ (2012)',
      safetyTech: { en: '✓ ESP · ✓ 6 Airbags · ✓ VSM', de: '✓ ESP · ✓ 6 Airbags · ✓ VSM', ru: '✓ ESP · ✓ 6 подушек · ✓ VSM' },
      rearRoom: { en: 'Good Adult Legroom · Flat Floor', de: 'Gute Beinfreiheit · Ebener Boden', ru: 'Просторный 2-й ряд · Ровный пол' },
      isofixEntry: { en: '✓ 2× ISOFIX · Wide Rear Doors', de: '✓ 2× ISOFIX · Große Türöffnung', ru: '✓ 2× ISOFIX · Широкие двери' },
      bootVolume: '380 L / 1,318 L',
      seatUtility: { en: '60/40 Split-Fold · Underfloor Tray', de: '60/40 umklappbar · Staufachboden', ru: 'Спинка 60/40 · Подпольный органайзер' },
      payloadRoof: '500 kg · 80 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: { en: 'Composed · 3-Mode FlexSteer', de: 'Sicher · 3-Stufen-FlexSteer', ru: 'Уверенная · 3 режима FlexSteer' },
      tractionDiff: { en: 'FWD · ESC / VSM Stability', de: 'FWD · ESC / VSM Stabilität', ru: 'FWD · Стабилизация ESC / VSM' },
      braking1000: '~35.6 m',
      brakeSetup: '@discs4'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Hyundai-Kia M6CF1 6-Speed Manual', de: 'Hyundai-Kia M6CF1 6-Gang-Schaltgetriebe', ru: '6-ст. МКПП Hyundai-Kia M6CF1' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse (Single-Mass)', de: '6 Vorwärtsgänge + Rückwärts (EMS)', ru: '6 вперёд + задняя (одномасс. мах.)' } },
            { k: 'fluidService', v: { en: '75W-85 GL-4 Gear Oil (~100,000–120,000 km)', de: '75W-85 GL-4 Getriebeöl (~100.000–120.000 km)', ru: 'Масло 75W-85 GL-4 (~100–120 тыс. км)' } }
          ],
          note: {
            en: 'Light, easy-shifting 6-speed manual with a simple single-mass flywheel on petrols and 1.4 CRDi; watch clutch hydraulics on high-mileage city cars.',
            de: 'Leichtgängiges 6-Gang-Schaltgetriebe mit schlichtem Einmassenschwungrad bei Benzinern und 1.4 CRDi; Kupplungszylinder bei Stadtwagen prüfen.',
            ru: 'Лёгкая и чёткая 6-ст. механика с простым одномассовым маховиком на бензинах и 1.4 CRDi; на больших пробегах следите за приводом сцепления.'
          }
        },
        clutchDmf: '@clutchSingle',
        driveline: '@driveFwd'
      },
      buildQualityRust: {
        rustProtection: '@rustGalvanized12y',
        suspensionWear: '@suspMultiLink'
      },
      electronicsReliability: {
        starterAlternator: '@starterStandard12v',
        electronicsRisk: '@elecSimpleEps'
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            { k: 'damperSetup', v: { en: 'MacPherson Front / Multi-Link Rear (Revised 2015+)', de: 'McPherson vorn / Mehrlenker hinten (ab 2015 verfeinert)', ru: 'McPherson спереди / многорычажка сзади (рест. 2015+)' } },
            { k: 'seatSupport', v: { en: 'Supportive Seats · Heated Wheel Option', de: 'Langstreckensitze · Lenkradheizung opt.', ru: 'Удобные кресла · Опц. подогрев руля' } }
          ],
          note: {
            en: 'Independent multi-link rear suspension and 2015 facelift damper tuning deliver composed everyday comfort compared to torsion-beam rivals.',
            de: 'Die Mehrlenker-Hinterachse und die ab 2015 verfeinerte Dämpfung bieten für die Kompaktklasse hohen Abrollkomfort.',
            ru: 'Независимая задняя многорычажка и обновлённые амортизаторы 2015+ обеспечивают плавный ход лучше конкурентов на балке.'
          }
        },
        highwayNoise: {
          specs: [
            { k: 'cabinNoise130', v: { en: '~69.0 dB(A) at 130 km/h (2015+ Quieter)', de: '~69,0 dB(A) bei 130 km/h (ab 2015 leiser)', ru: '~69,0 дБ(А) при 130 км/ч (тише с 2015+)' } },
            { k: 'acousticGlass', v: { en: 'Extra Bulkhead & Floor Damping (2015+ Facelift)', de: 'Zusätzliche Spritzwand- & Bodendämmung (ab 2015)', ru: 'Доп. шумоизоляция щита и пола (рест. 2015+)' } }
          ],
          note: {
            en: '2015 facelift added sound-deadening foam to the bulkhead, pillars, and cabin floor, cutting diesel and tyre roar noticeably.',
            de: 'Das 2015er Facelift dämmte Spritzwand, Säulen und Boden nach und senkte Abroll- und Motorgeräusche spürbar.',
            ru: 'В рестайлинге 2015 года усилили шумоизоляцию моторного щита, стоек и пола, заметно снизив шум шин и мотора.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Soft-Touch Upper Dash · Gloss Trim (2015+)', de: 'Soft-Touch-Armaturenbrett · Glanzakzente (2015+)', ru: 'Мягкий верх панели · Глянец и хром (2015+)' } },
            { k: 'buildFit', v: { en: 'Tight European Assembly (Žilina Plant)', de: 'Saubere EU-Fertigung (Werk Žilina)', ru: 'Аккуратная европейская сборка (Жилина)' } }
          ],
          note: {
            en: 'Built in Slovakia for Europe with generous standard kit, heated seats/wheel on mid trims, and driver-angled physical switchgear.',
            de: 'Im europäischen Werk Žilina mit solider Verarbeitung, viel Ausstattung und zum Fahrer geneigtem Cockpit gefertigt.',
            ru: 'Выпускался в Словакии с приличным уровнем сборки, богатым оснащением и развёрнутой к водителю консолью.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '10.3 m' },
            { k: 'bodyDimensions', v: '4,310 × 1,780 mm' }
          ],
          note: {
            en: 'Tight 10.3 m turning circle and compact length make tight city streets and parallel bays effortless.',
            de: 'Knapper 10,3-m-Wendekreis und kompakte 4,31 m Länge erleichtern enges Einparken in der Stadt.',
            ru: 'Компактная длина 4,31 м и малый радиус разворота 10,3 м делают парковку в тесном городе лёгкой.'
          }
        },
        visibility: {
          specs: [
            { k: 'sightlines', v: { en: 'Clear Front Quarter Glass · Thick C-Pillars', de: 'Zusatz-Dreiecksfenster vorn · Breite C-Säulen', ru: 'Удобные треугольники спереди · Широкие стойки' } },
            { k: 'parkingAids', v: { en: 'Rear Sensors & Hidden Flip-Emblem Camera (Mid+)', de: 'Parksensoren & Kamera-Option (Vision+)', ru: 'Задний парктроник и камера в средних версиях' } }
          ],
          note: {
            en: 'Rising rear shoulder line and thick C-pillars restrict over-shoulder views; seek Vision, Spirit, or Platinum trims with camera.',
            de: 'Ansteigende Fensterlinie und breite C-Säulen schränken die Sicht nach schräg hinten ein — Parksensoren oder Kamera sind empfehlenswert.',
            ru: 'Высокая подоконная линия и широкие задние стойки сужают обзор назад — желательна камера или парктроники.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2012)' },
            { k: 'ncapBreakdown', v: '89% Adult · 88% Child' },
            { k: 'airbagsCount', v: { en: '6 Airbags + ESS Brake Signal', de: '6 Airbags + Notbrems-Warnblinken', ru: '6 подушек + аварийка при экстренном торможении' } }
          ],
          note: {
            en: 'Strong 2012 Euro NCAP crash protection; 2015 facelift introduced Blind Spot Detection, Rear Cross-Traffic Alert, and Speed Limit Info.',
            de: 'Starker Euro-NCAP-Aufprallschutz; ab Facelift 2015 optional Totwinkelwarner, Querverkehrswarner und Verkehrszeichenerkennung.',
            ru: 'Крепкий кузов (5 звёзд Euro NCAP); в рестайлинге 2015+ появились контроль слепых зон, поперечного трафика и знаков.'
          }
        },
        safetyTech: {
          specs: [
            { k: 'activeAssists', v: { en: '✓ ESP · ✓ VSM · ✓ Hill-Start Assist', de: '✓ ESP · ✓ VSM · ✓ Berganfahrhilfe', ru: '✓ ESP · ✓ VSM · ✓ Помощь на подъёме' } },
            { k: 'driverAssists', v: { en: 'Optional Lane Departure, BSD & Rear Cross-Traffic', de: 'Optional Spurhalte-, Totwinkel- & Querverkehrswarner', ru: 'Опц. контроль полосы, слепых зон и RCTA' } }
          ],
          note: {
            en: 'Standard Vehicle Stability Management coordinates steering torque with ESC on slippery corners.',
            de: 'Serienmäßiges VSM unterstützt den Fahrer durch sanfte Lenkimpulse in kritischen Kurvensituationen.',
            ru: 'Система VSM помогает стабилизировать траекторию, координируя работу ESC и электроусилителя руля.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,650 mm' },
            { k: 'rearLegHead', v: { en: 'Adult-Friendly Rear · Low Center Tunnel', de: 'Guter Knieraum · Flacher Mitteltunnel', ru: 'Достаточно места сзади · Почти ровный пол' } }
          ],
          note: {
            en: 'Long 2,650 mm wheelbase and low floor tunnel let three passengers or bulky child seats ride comfortably.',
            de: 'Dank 2.650 mm Radstand und flachem Mitteltunnel sitzen Erwachsene hinten angenehm bequem.',
            ru: 'Колёсная база 2 650 мм и низкий тоннель позволяют взрослым пассажирам комфортно разместиться сзади.'
          }
        },
        isofixEntry: {
          specs: [
            { k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Wide Rear Door Opening', de: '✓ 2× ISOFIX · weiter Einstiegswinkel', ru: '✓ 2× ISOFIX · Широкий проём задних дверей' } }
          ],
          note: {
            en: 'Straight roofline and wide-opening rear doors ease child-seat loading without bumping heads.',
            de: 'Gerade Dachlinie und weit öffnende Fondtüren machen das Einsetzen von Kindersitzen angenehm leicht.',
            ru: 'Ровная линия крыши и широкий проём дверей упрощают установку крупных детских кресел.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [
            { k: 'bootUpDown', v: '380 L / 1,318 L' },
            { k: 'loadSill', v: { en: 'Tidy Square Bay · Dual-Floor Tray (Mid+)', de: 'Rechteckiger Raum · Gepäckraumboden-Fach', ru: 'Ровный проём · Органайзер под полом' } }
          ],
          note: {
            en: 'Matches a Golf VII for cargo capacity (380 L up, 1,318 L folded) with handy underfloor organizer cubbies on Vision+ trims.',
            de: 'Liegt mit 380–1.318 Litern exakt auf Golf-VII-Niveau und bietet ab Vision praktische Staufächer unter dem Ladeboden.',
            ru: 'По объёму (380–1 318 л) не уступает Golf VII, а под фальшполом есть удобные ниши для мелочей.'
          }
        },
        seatUtility: {
          specs: [
            { k: 'foldingMech', v: { en: '60/40 Split Fold-Flat Rear Bench (Flip Cushions)', de: '60/40 Klappbank mit vorklappbarer Sitzfläche', ru: 'Складывание 60/40 (откидные подушки в ровный пол)' } }
          ],
          note: {
            en: 'Flipping the rear seat bases forward lets the 60/40 backrests drop nearly dead flat.',
            de: 'Durch Vorklappen der Sitzkissen entsteht eine nahezu ebene Ladefläche bis an die Vordersitze.',
            ru: 'Откидные нижние подушки позволяют сложить спинки 60/40 практически в ровный пол.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '500 kg' },
            { k: 'roofLoad', v: '80 kg' }
          ],
          note: {
            en: 'Stout 500 kg payload and 80 kg roof rating handle holiday luggage boxes cleanly.',
            de: 'Solide 500 kg Zuladung und 80 kg Dachlast tragen Dachboxen und Urlaubsgepäck souverän.',
            ru: 'Запас полезной нагрузки 500 кг и 80 кг на крышу уверенно выдерживают автобокс и багаж семьи.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [
            { k: 'kerbWeight', v: '1,258–1,415 kg' },
            { k: 'handlingChar', v: { en: 'Stable Multi-Link Balance · 3-Mode FlexSteer', de: 'Stabile Mehrlenker-Balance · 3-Stufen-FlexSteer', ru: 'Стабильная многорычажка · 3 режима FlexSteer' } },
            { k: 'tyreSizes', v: '195/65 R15 · 205/55 R16 · 225/45 R17' }
          ],
          note: {
            en: 'Predictable, planted cornering courtesy of standard multi-link rear suspension; steering feel is light and artificial in Sport mode.',
            de: 'Sicheres, ruhiges Kurvenverhalten dank serienmäßiger Mehrlenker-Hinterachse; Lenkung bleibt trotz FlexSteer eher gefühlsarm.',
            ru: 'Многорычажка сзади обеспечивает надёжную устойчивость, хотя руль остаётся лёгким и малоинформативным даже в Sport.'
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
        ceedValueKit: {
          en: 'You want maximum equipment per euro: Even mid-spec Vision and Spirit models often pack heated seats, heated steering wheel, dual-zone climate, and camera.',
          de: 'Du willst viel Ausstattung fürs Geld: Schon Vision und Spirit bieten oft Sitzheizung, Lenkradheizung, Klimaautomatik und Rückfahrkamera.',
          ru: 'Ты хочешь максимум опций за разумную цену: В версиях Vision и Spirit часто есть подогрев руля/сидений, климат и камера.'
        },
        ceedMultiLink: {
          en: 'You value rear-suspension poise and cabin space: Standard multi-link rear axle and a flat rear floor feel more composed than budget torsion-beam rivals.',
          de: 'Du schätzt Fahrkomfort und Fondplatz: Serienmäßige Mehrlenker-Hinterachse und ebener Boden fahren ruhiger als starre Verbundlenker-Konkurrenten.',
          ru: 'Тебе важен комфорт подвески и простор сзади: Независимая многорычажка и ровный пол заметно комфортнее простых балок.'
        },
        ceedSteeringNote: {
          en: 'You want keen hot-hatch steering feedback: FlexSteer only alters steering weight, leaving less road feel than a Ford Focus or Mazda 3.',
          de: 'Du suchst sportliche Lenkrückmeldung: FlexSteer ändert nur die Lenkkraft und wirkt künstlicher als bei Focus oder Mazda 3.',
          ru: 'Ты ищешь острую спортивную рулёжку: Система FlexSteer меняет лишь усилие на руле и уступает Focus или Mazda 3.'
        },
        ceedThreeCylNote: {
          en: 'You rack up high motorway mileage: Downsized 1.0L 3-cylinder turbos work harder above 130 km/h and dislike stretched 30k km oil intervals.',
          de: 'Du fährst meist schnelles Autobahntempo: Der kleine 1.0-Dreizylinder wirkt über 130 km/h angestrengter und braucht kurze Ölwechsel.',
          ru: 'Ты много ездишь по трассе: Малообъёмный 3-цилиндровый 1.0 T-GDI шумнее на скорости за 130 км/ч и критичен к свежему маслу.'
        },
        ceedTurboPunch: {
          en: 'You like brisk low-rev city response: 172 Nm from 1,500 rpm gives effortless urban pickup without constantly shifting down.',
          de: 'Du magst flotten Schub aus dem Drehzahlkeller: 172 Nm ab 1.500/min sorgen für mühelosen Stadt-Durchzug.',
          ru: 'Тебе нравится бодрый подхват с низов: 172 Н·м уже с 1 500 об/мин делают городскую езду лёгкой и отзывчивой.'
        },
        ceedNaPeace: {
          en: 'You expect effortless low-rpm turbo pull: Naturally aspirated 1.4/1.6 petrols need higher revs and a downshift for brisk overtakes.',
          de: 'Du erwartest Turbo-Schub ab 1.500/min: Die Saugbenziner verlangen beim Überholen nach Drehzahl und Zurückschalten.',
          ru: 'Ты привык к турботяге с малых оборотов: Атмосферным версиям 1.4/1.6 на обгонах нужно крутить мотор и понижать передачу.'
        },
        ceedVisibilityNote: {
          en: 'You rely on huge rear glass without cameras: Thick C-pillars create blind spots when reversing if you buy a base Attract without sensors.',
          de: 'Du parkst ohne Kamera oder Piepser: Breite C-Säulen schränken die Sicht nach hinten stark ein — auf Parkhilfe achten.',
          ru: 'Ты паркуешься без камеры и датчиков: Широкие задние стойки ухудшают обзор, поэтому лучше брать комплектацию с парктрониками.'
        },
        ceedHighwayTorque: {
          en: 'You tow trailers or cruise fast motorways: 280 Nm diesel pull and 1,500 kg braked towing capacity handle heavy loads effortlessly.',
          de: 'Du ziehst Anhänger oder fährst viel Langstrecke: Bis zu 280 Nm und 1.500 kg Anhängelast machen den Ceed zum sparsamen Dauerläufer.',
          ru: 'Ты таскаешь прицеп или много ездишь по трассе: Тяга до 280 Н·м и буксировка 1 500 кг идеально подходят для дальних поездок.'
        }
      }
    },
    buyerFitGroups: {
      'na-petrol': {
        summary: {
          en: 'Honest, well-equipped everyday hatchbacks with simple chain-driven petrol reliability — check catalytic converter health on high-mileage GDI cars.',
          de: 'Ehrliche, gut ausgestattete Alltags-Kompakte mit solider Ketten-Technik — bei höheren GDI-Laufleistungen den Katalysator prüfen.',
          ru: 'Честный и богато оснащённый хэтчбек с простыми цепными моторами — при пробеге важно проверять катализатор на 1.6 GDI.'
        },
        ideal: ['ceedValueKit', 'ceedMultiLink', 'globalSimpleNoTurbo', 'globalPetrolCityZones'],
        skip: ['ceedNaPeace', 'ceedSteeringNote', 'ceedVisibilityNote']
      },
      'turbo-petrol': {
        summary: {
          en: 'Crisper low-rpm punch and Euro 6 city compliance in 2015+ facelift trim, best suited to regular 10,000–12,000 km oil changes and mixed commuting.',
          de: 'Lebhafter Niedrigdrehzahl-Schub ab Facelift 2015 mit sauberem Euro-6-Status — ideal für Stadt und Landstraße bei kurzem Ölintervall.',
          ru: 'Отзывчивый 3-цилиндровый турбомотор рестайлинга 2015+ с Euro 6 — хорош в городе и пригороде при замене масла раз в 10–12 тыс. км.'
        },
        ideal: ['ceedValueKit', 'ceedTurboPunch', 'ceedMultiLink', 'globalPetrolCityZones'],
        skip: ['ceedThreeCylNote', 'ceedSteeringNote', 'ceedVisibilityNote']
      },
      'diesel': {
        summary: {
          en: 'Durable chain-driven U2 diesels built for long European commutes and high mileage — skip short city errands that choke the DPF.',
          de: 'Langlebige Ketten-Diesel der U2-Familie für hohe Jahreslaufleistungen und Autobahn — Kurzstrecken belasten DPF und AGR.',
          ru: 'Выносливые цепные дизели серии U2 для трассы и больших пробегов — не подходят для коротких городских поездок из-за DPF.'
        },
        ideal: ['ceedValueKit', 'ceedHighwayTorque', 'globalDieselLongRange', 'ceedMultiLink'],
        skip: ['globalDieselShortTripRisk', 'ceedSteeringNote', 'ceedVisibilityNote']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid Galvanized Shell — Check Tailgate Seams & Seized Rear Camber Bolts',
          strengths: [
            'Good factory galvanizing keeps main sills and outer wheel arches cleaner than many 2010s rivals.',
            'Independent multi-link rear axle gives great ride poise and parts remain inexpensive.'
          ],
          watchouts: [
            'Early pre-facelift tailgates can bubble around the Kia badge, licence-plate lamp housing, or inner lip.',
            'Rear multi-link eccentric alignment bolts frequently seize solid in winter-salt climates, complicating wheel alignments.'
          ],
          beforeYouBuy: [
            'Inspect the lower tailgate seam, emblem edge, and licence-plate lights closely for paint bubbling.',
            'Check rear tyre inner edges for uneven saw-tooth wear indicating seized rear camber/toe bolts or worn trailing-arm bushes.',
            'Test handbrake hold on an incline — rear caliper levers and cables stick on neglected cars.'
          ]
        },
        de: {
          headline: 'Solider Verzinkungs-Schutz — Heckklappe & festgegammelte Hinterachs-Schrauben prüfen',
          strengths: [
            'Verzinkte Karosserie zeigt an Schwellern und Radläufen deutlich weniger Rost als ältere Vorgänger.',
            'Einzelrad-Mehrlenkerachse fährt sehr souverän; Ersatzbuchsen und Koppelstangen sind preiswert.'
          ],
          watchouts: [
            'Bei frühen Baujahren blüht gelegentlich Rost um die Kennzeichenleuchten, das Kia-Emblem oder die innere Heckklappenfalz.',
            'Exzenterschrauben zur Spureinstellung an der Mehrlenker-Hinterachse rosten im Winterdienst oft fest.'
          ],
          beforeYouBuy: [
            'Heckklappen-Unterkante, Griffleiste und Kennzeichenleuchten gründlich auf Lackblasen prüfen.',
            'Hinterreifen auf ungleichmäßigen Sägezahn-Abrieb kontrollieren (Hinweis auf festgegammelte Achsvermessung).',
            'Handbremse am Hang testen — klemmende Bremssattelhebel hinten sind beim JD ein bekannter TÜV-Punkt.'
          ]
        },
        ru: {
          headline: 'Хорошая оцинковка — осмотрите кромку багажника и закисшие болты сзади',
          strengths: [
            'Кузов надёжно защищён от сквозной коррозии по порогам и основным силовым элементам.',
            'Задняя многорычажная подвеска обеспечивает плавный ход, а сайлентблоки стоят недорого.'
          ],
          watchouts: [
            'На ранних машинах встречаются очаги коррозии у плафона подсветки номера, эмблемы и нижней кромки крышки багажника.',
            'Развальные болты задней многорычажки часто намертво прикипают в регионах с зимними реагентами.'
          ],
          beforeYouBuy: [
            'Осмотрите кромку крышки багажника, зону эмблемы и подсветку номера на предмет вздутия краски.',
            'Проверьте внутренние дорожки задних шин на пилообразный износ и узнайте, крутятся ли развальные болты.',
            'Обязательно проверьте стояночный тормоз на уклоне — задние суппорты и тросы ручника склонны к закисанию.'
          ]
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Clean, Simple Architecture — Watch Steering Flex Coupler & Pre-FL LED DRLs',
          strengths: [
            'Traditional physical HVAC controls and conservative CAN-bus avoid the infotainment freezes of newer touchscreen rivals.',
            'Alternators, window regulators, and central locking prove dependable well past 150,000 km.'
          ],
          watchouts: [
            'The tiny rubber star-shaped flex coupler inside the electric power steering motor deteriorates, causing a click when turning.',
            'Pre-facelift LED daytime running light strips frequently flicker or dim due to internal driver board failure (expensive whole-headlamp fix unless repaired).'
          ],
          beforeYouBuy: [
            'Turn the steering wheel briskly left and right while parked and listen for a dull clunk or play in the steering column.',
            'Switch between side lights and full headlights to verify both front LED daytime running strips shine steadily without flickering.',
            'Test heated steering wheel, heated seats, folding mirrors, and parking sensors thoroughly.'
          ]
        },
        de: {
          headline: 'Robuste Bordelektrik — Lenksäulen-Gummi & frühe LED-Tagfahrlichter prüfen',
          strengths: [
            'Klassische Drehregler und überschaubare Steuergeräte ersparen nervige Touchscreen-Abstürze.',
            'Lichtmaschine, Fensterheber und Zentralverriegelung arbeiten auch jenseits von 150.000 km unauffällig.'
          ],
          watchouts: [
            'Die kleine Gummi-Sternkupplung in der elektrischen Servolenkung härtet aus und verursacht spürbares Klacken im Stand.',
            'Bei Vor-Facelift-Scheinwerfern flackern oder erlöschen die LED-Tagfahrlichtstreifen öfter durch defekte Platinen.'
          ],
          beforeYouBuy: [
            'Lenkrad im Stand kurz zügig hin und her bewegen und auf leichtes Spiel oder Klacken in der Lenksäule achten.',
            'Beide vorderen LED-Tagfahrlichtstreifen im Stand- und Abblendlichtbetrieb auf Flackern oder schwache Helligkeit prüfen.',
            'Sitz- und Lenkradheizung, anklappbare Spiegel sowie Einparkhilfe komplett durchtesten.'
          ]
        },
        ru: {
          headline: 'Простая и надёжная электрика — проверьте муфту ЭУР и диодные ДХО',
          strengths: [
            'Физические кнопки климата и простая шина избавляют от глюков сенсорных панелей современных авто.',
            'Генератор, стеклоподъёмники и центральный замок спокойно служат свыше 150 тыс. км.'
          ],
          watchouts: [
            'Резиновая эластичная муфта в электроусилителе руля со временем изнашивается, вызывая стук и люфт при вращении на месте.',
            'На дорестайлинговых фарах нередко моргают или тускнеют реснички светодиодных ДХО из-за платы драйвера.'
          ],
          beforeYouBuy: [
            'На стоящей машине резко покачайте руль влево-вправо — стук в колонке говорит об износе дешёвой муфты ЭУР.',
            'Проверьте работу обеих полосок LED ДХО в режиме габаритов и ближнего света на отсутствие мерцания.',
            'Проверьте подогрев руля, сидений, складывание зеркал и работу камеры/парктроников.'
          ]
        }
      },
      rideNoiseComfort: {
        en: {
          headline: '2015 Facelift Boosted Cabin Quietness & Multi-Link Ride Refinement',
          strengths: [
            'Independent multi-link rear axle smooths out broken city tarmac calmly.',
            '2015+ facelift added thicker floor/pillar sound deadening and softer damper valving.'
          ],
          watchouts: [
            'Optional 17-inch alloys on Spirit/GT-Line trims add sharper thumps over expansion joints.',
            'Pre-facelift cars transmit noticeable tyre roar on coarse asphalt above 120 km/h.'
          ],
          beforeYouBuy: [
            'Drive over cobbled or patched streets to ensure rear dampers and anti-roll bar links are quiet.',
            'Check tyre sidewall profile: 16-inch tyres deliver noticeably quieter, softer ride comfort than 17-inch rims.'
          ]
        },
        de: {
          headline: 'Facelift 2015 verbesserte Dämmung & Abrollkomfort der Mehrlenker-Achse',
          strengths: [
            'Einzelrad-Mehrlenkerachse hinten schluckt Schlaglöcher und Querfugen sauber weg.',
            'Ab 2015 sorgt zusätzliche Dämmung in Spritzwand und Boden für spürbar ruhigeres Reisetempo.'
          ],
          watchouts: [
            'Optionale 17-Zoll-Räder auf Spirit oder GT-Line rollen über harte Kanten spürbar straffer ab.',
            'Vor-Facelift-Modelle lassen auf rauem Asphalt ab 120 km/h mehr Abrollgeräusche durch.'
          ],
          beforeYouBuy: [
            'Auf Kopfsteinpflaster oder Flicken auf Poltern von Stoßdämpfern und Koppelstangen achten.',
            'Für maximalen Komfort und geringere Reifenkosten auf 16-Zoll-Bereifung (205/55 R16) achten.'
          ]
        },
        ru: {
          headline: 'Тихий салон после рестайлинга 2015+ и комфортная многорычажка',
          strengths: [
            'Задняя многорычажная подвеска уверенно отрабатывает неровности разбитого асфальта.',
            'Обновлённая шумоизоляция щита и пола с 2015 года заметно снизила гул от дороги.'
          ],
          watchouts: [
            'Низкопрофильные колёса 17" в старших версиях жёстче передают стыки и мелкие ямы.',
            'Дорестайлинговые машины до 2015 года заметнее шумят шинами на шершавом асфальте свыше 120 км/ч.'
          ],
          beforeYouBuy: [
            'Проедьте по неровностям и убедитесь в отсутствии стуков стоек стабилизатора и задних амортизаторов.',
            'Шины 205/55 R16 обеспечивают лучший баланс комфорта, тишины и цены резины по сравнению с 17".'
          ]
        }
      },
      interiorQualityFeatures: {
        en: {
          headline: 'Ergonomic Physical-Button Cabin With Generous Mid-Trim Equipment',
          strengths: [
            'Clear analog gauges, driver-angled console, and dedicated dials for climate and audio.',
            'Soft-touch dashboard upper pad and available heated steering wheel beat older hard-plastic rivals.'
          ],
          watchouts: [
            'Early steering-wheel faux-leather rims and gear-knob chrome trim peel on sun-baked cars.',
            'Gloss black piano trim introduced on 2015+ Spirit/GT-Line models scratches easily.'
          ],
          beforeYouBuy: [
            'Inspect steering-wheel rim stitching, door-pull coatings, and driver bolster foam for heavy wear.',
            'Verify whether 7-inch navigation unit is the 2016+ Android Auto / Apple CarPlay generation if smartphone mirroring matters.'
          ]
        },
        de: {
          headline: 'Übersichtliches Tasten-Cockpit mit starker Serienausstattung ab Mittel-Trim',
          strengths: [
            'Klare Rundinstrumente, zum Fahrer geneigte Konsole und echte Drehregler für Klima & Radio.',
            'Soft-Touch-Armaturenbrett und häufige Lenkradheizung heben das Wertgefühl im Segment.'
          ],
          watchouts: [
            'Frühe Kunstleder-Lenkradkränze und Schaltknauf-Dekor nutzen sich bei viel Sonne sichtbar ab.',
            'Klavierlack-Blenden ab Facelift 2015 (Spirit/GT-Line) ziehen feine Mikrokratzer an.'
          ],
          beforeYouBuy: [
            'Lenkradkranz, Schaltknauf und äußere Sitzwangen auf Abrieb oder Risse prüfen.',
            'Falls Smartphone-Spiegelung wichtig ist, auf das ab 2016 verbaute 7-Zoll-Navi mit CarPlay/Android Auto achten.'
          ]
        },
        ru: {
          headline: 'Удобная эргономика с физическими кнопками и богатым оснащением',
          strengths: [
            'Понятная приборка, развёрнутая к водителю консоль и отдельные крутилки климата и звука.',
            'Мягкий верх панели и частый подогрев руля выделяют модель среди конкурентов 2012–2018 годов.'
          ],
          watchouts: [
            'Кожзам на руле и накладка ручки КПП на ранних выпусках склонны к затиранию и облезанию.',
            'Глянцевый чёрный пластик на консолях Spirit/GT-Line 2015+ легко собирает мелкие царапины.'
          ],
          beforeYouBuy: [
            'Осмотрите обод руля, ручку КПП и левый валик водительского кресла на соответствие заявленному пробегу.',
            'Если важны Apple CarPlay и Android Auto, ищите 7-дюймовую мультимедиа 2016–2018 годов.'
          ]
        }
      },
      visibilityManeuverability: {
        en: {
          headline: 'Agile 10.3 m Urban Turning Circle — Rear Camera Helps Past Thick C-Pillars',
          strengths: [
            'Compact 4.31 m length and 10.3 m turning circle make tight European street parking easy.',
            'Front A-pillar quarter windows and tall door mirrors aid tight junction visibility.'
          ],
          watchouts: [
            'Rising window line and wide C-pillars create blind spots when reversing out of angled bays.',
            'Entry Attract and Edition 7 trims often came without rear parking sensors.'
          ],
          beforeYouBuy: [
            'Check rear camera image clarity (flip-out emblem cameras on hatchbacks can suffer moisture haze over time).',
            'Test all rear ultrasonic sensors by walking behind the bumper in reverse gear.'
          ]
        },
        de: {
          headline: 'Wendiger 10,3-m-Stadtflitzer — Kamera gleicht breite C-Säulen aus',
          strengths: [
            'Kompakte 4,31 m Länge und 10,3 m Wendekreis machen enge Innenstadtlücken kinderleicht.',
            'Dreiecksfenster an den A-Säulen verbessern die Übersicht beim Abbiegen.'
          ],
          watchouts: [
            'Ansteigende Schulterlinie und breite C-Säulen verdecken beim Rückwärtsausparken kleine Hindernisse.',
            'Basismodelle (Attract / Edition 7) wurden häufig ohne Einparkhilfe ausgeliefert.'
          ],
          beforeYouBuy: [
            'Rückfahrkamera auf klares Bild ohne Feuchtigkeitsschleier testen.',
            'Im Rückwärtsgang alle Parksensoren hinten auf gleichmäßige Erkennung prüfen.'
          ]
        },
        ru: {
          headline: 'Манёвренный в городе (разворот 10,3 м) — камера компенсирует стойки',
          strengths: [
            'Длина 4,31 м и малый диаметр разворота 10,3 м позволяют легко парковаться в тесных дворах.',
            'Треугольные окошки у передних стоек и крупные зеркала улучшают обзор на перекрёстках.'
          ],
          watchouts: [
            'Восходящая подоконная линия и широкие задние стойки ухудшают обзор при движении задним ходом.',
            'Базовые комплектации Attract и Edition 7 часто не имеют даже заднего парктроника.'
          ],
          beforeYouBuy: [
            'Проверьте чистоту картинки с камеры заднего вида (от влаги и грязи со временем мутнеет линза).',
            'При включении задней передачи проверьте отклик всех задних датчиков парковки.'
          ]
        }
      },
      safetyProtection: {
        en: {
          headline: '5-Star Euro NCAP Crash Structure & 2015+ Blind-Spot Tech Options',
          strengths: [
            'Scored 5 stars (89% adult / 88% child) with 6 airbags, ESC, and Vehicle Stability Management standard.',
            '2015+ facelift added optional Lane Departure, Blind-Spot Detection, and Rear Cross-Traffic Alert.'
          ],
          watchouts: [
            'Autonomous Emergency Braking (AEB) was not fitted across standard JD trims — check rival Golf VII if AEB is mandatory.',
            'After windscreen replacement, verify optional lane camera alignment.'
          ],
          beforeYouBuy: [
            'Confirm zero airbag or stability warning lights remain lit past ignition self-check.',
            'If fitted with blind-spot radar or lane-assist camera, test both systems on a dual carriageway.'
          ]
        },
        de: {
          headline: '5 Sterne Euro NCAP & ab 2015 optionale Totwinkel- und Spurwarner',
          strengths: [
            'Starke 5-Sterne-Wertung (89 % Erwachsene / 88 % Kinder) mit 6 Airbags, ESP und VSM ab Werk.',
            'Ab Facelift 2015 waren Totwinkelwarner, Querverkehrswarner und Spurhaltewarner erhältlich.'
          ],
          watchouts: [
            'Ein City-Notbremsassistent fehlte beim Ceed JD im Gegensatz zum VW Golf VII meist im Programm.',
            'Nach Frontscheiben-Tausch auf korrekte Kalibrierung einer vorhandenen Spurkamera achten.'
          ],
          beforeYouBuy: [
            'Nach Zündung-Ein prüfen, ob Airbag-, ABS- und ESP-Kontrollleuchten sauber erlöschen.',
            'Bei verbautem Totwinkel- oder Spurwarner beide Systeme auf einer Probefahrt kurz aktiv testen.'
          ]
        },
        ru: {
          headline: '5 звёзд Euro NCAP и опциональные ассистенты слепых зон с 2015 года',
          strengths: [
            'Крепкий кузов (89% защита взрослых / 88% детей), 6 подушек, ESP и VSM уже в базе.',
            'После рестайлинга 2015 года появились контроль слепых зон, поперечного трафика и полосы.'
          ],
          watchouts: [
            'В отличие от Golf VII, система автоматического торможения AEB на поколении JD обычно не ставилась.',
            'При замене лобового стекла проверяйте калибровку камеры ассистентов (если установлена).'
          ],
          beforeYouBuy: [
            'Убедитесь, что при запуске все лампы подушек безопасности, ABS и ESP загораются и штатно гаснут.',
            'Если есть датчики слепых зон или удержания полосы, проверьте их индикацию в движении.'
          ]
        }
      },
      passengerSpaceErgonomics: {
        en: {
          headline: 'Adult-Friendly Rear Bench & Low Tunnel From 2,650 mm Wheelbase',
          strengths: [
            '2,650 mm wheelbase and low rear floor tunnel give good knee and foot room for taller passengers.',
            'Wide rear doors and clearly marked ISOFIX anchors simplify bulky child-seat installation.'
          ],
          watchouts: [
            'Center rear seat cushion is firmer than the two outer sculpted positions.',
            'Optional panoramic glass roof trims roughly 25 mm of rear headroom for 1.90 m+ adults.'
          ],
          beforeYouBuy: [
            'Set the driver seat to your posture and test rear knee clearance behind yourself.',
            'If eyeing a car with the panoramic sunroof, check drain channels for dampness and smooth blind operation.'
          ]
        },
        de: {
          headline: 'Erwachsenengerechter Fond & flacher Mitteltunnel dank 2.650 mm Radstand',
          strengths: [
            '2.650 mm Radstand und niedriger Mitteltunnel bieten im Fond viel Bein- und Fußfreiheit.',
            'Weite hintere Türen und gut zugängliche ISOFIX-Bügel erleichtern Kindersitz-Montage.'
          ],
          watchouts: [
            'Der mittlere Fondplatz ist straffer gepolstert als die beiden äußeren Sitze.',
            'Das optionale Panorama-Glasdach kostet Großgewachsenen (ab 1,90 m) etwas Kopffreiheit.'
          ],
          beforeYouBuy: [
            'Fahrersitz auf eigene Größe einstellen und dahinter Platznehmen testen.',
            'Bei Fahrzeugen mit Panoramadach Abläufe auf Trockenheit und Rollo auf ruckfreien Lauf prüfen.'
          ]
        },
        ru: {
          headline: 'Просторный второй ряд и почти ровный пол при базе 2 650 мм',
          strengths: [
            'Колёсная база 2 650 мм и низкий тоннель дают хороший запас для коленей и ступней сзади.',
            'Широкие задние двери и открытые проушины ISOFIX удобны для установки детских кресел.'
          ],
          watchouts: [
            'Средняя часть дивана жёстче боковых посадочных мест на дальних маршрутах.',
            'Опциональная панорамная крыша немного занижает потолок сзади для пассажиров ростом 190+ см.'
          ],
          beforeYouBuy: [
            'Настройте водительское кресло под себя и проверьте запас места для коленей на заднем ряду.',
            'В версиях с панорамной крышей проверьте работу шторки и отсутствие следов протечек.'
          ]
        }
      },
      interiorBootSpace: {
        en: {
          headline: 'Competitive 380–1,318 L Hatch Boot With Tidy Underfloor Storage',
          strengths: [
            '380 L standard bay matches a VW Golf VII directly and expands to 1,318 L with folded seats.',
            'Vision and higher trims add divided underfloor organizer trays and side luggage hooks.'
          ],
          watchouts: [
            'High rear bumper lip requires lifting heavy crates higher than in a station wagon.',
            'Flipping rear seat bases forward reduces front-seat slide travel slightly when loaded full.'
          ],
          beforeYouBuy: [
            'Lift the boot floor to verify whether a temporary spare wheel or inflator kit is present.',
            'Test both 60/40 backrest release latches and check gas tailgate struts hold firmly in cold weather.'
          ]
        },
        de: {
          headline: '380–1.318 L Kofferraum auf Golf-Niveau mit praktischem Staufachboden',
          strengths: [
            'Mit 380 L (umgeklappt 1.318 L) exakt auf Klassenniveau von VW Golf VII und Opel Astra.',
            'Ab Vision mit praktischen Trennfächern unter dem Ladeboden sowie Gepäckhaken.'
          ],
          watchouts: [
            'Die höhere Ladekante der Schrägheck-Karosserie erfordert bei schweren Kisten mehr Hub.',
            'Bei vorgeklappten Sitzkissen verlieren ganz große Fahrer vorn minimal Verstellweg.'
          ],
          beforeYouBuy: [
            'Unter dem Ladeboden prüfen, ob Notrad oder Kompressor-Pannenset vollständig vorhanden sind.',
            'Beide 60/40-Lehnenentriegelungen sowie Haltekraft der Heckklappendämpfer testen.'
          ]
        },
        ru: {
          headline: 'Багажник 380–1 318 л уровня Golf VII с удобным подпольем',
          strengths: [
            'Объём 380 л (1 318 л при сложении) полностью сопоставим с VW Golf VII и одноклассниками.',
            'Начиная с Vision под полом установлен удобный пластиковый органайзер с отсеками.'
          ],
          watchouts: [
            'Погрузочная высота выше, чем у универсала, что ощутимо при загрузке тяжёлых вещей.',
            'При откидывании нижних подушек сидений назад-вперёд немного сокращается запас хода передних кресел.'
          ],
          beforeYouBuy: [
            'Поднимите пол багажника и проверьте наличие докатки или ремкомплекта с домкратом.',
            'Проверьте работу замков складывания спинок 60/40 и газовых упоров крышки багажника.'
          ]
        }
      },
      payloadTowing: {
        en: {
          headline: 'Strong 500 kg Payload & Up to 1,500 kg Braked Towing (1.6 CRDi)',
          strengths: [
            '500 kg payload and 80 kg roof load accommodate five occupants or holiday roof boxes well.',
            '1.6 CRDi models tow up to 1,500 kg braked — impressive for a C-segment hatchback.'
          ],
          watchouts: [
            'Naturally aspirated 1.4 CVVT and 1.0 T-GDI drop to 1,200 kg braked towing capacity.',
            '6-AT and 6-DCT transmissions reduce rated towing slightly versus manual counterparts.'
          ],
          beforeYouBuy: [
            'If fitted with a towbar, check registration papers for exact braked limit (1,200–1,500 kg by engine) and clutch bite.',
            'Inspect rear coil springs for bottoming or cracked lower coils on heavily loaded ex-trade cars.'
          ]
        },
        de: {
          headline: '500 kg Zuladung & bis zu 1.500 kg Anhängelast beim 1.6 CRDi',
          strengths: [
            '500 kg Zuladung und 80 kg Dachlast bieten solide Reserven für Urlaubsgepäck und Dachbox.',
            'Die 1.6 CRDi-Diesel ziehen gebremst bis zu 1.500 kg — stark für die Kompaktklasse.'
          ],
          watchouts: [
            '1.4 CVVT und 1.0 T-GDI sind auf 1.200 kg gebremste Anhängelast begrenzt.',
            'Die 6-AT- und 6-DCT-Automatikvarianten liegen bei der Anhängelast leicht unter dem Schalter.'
          ],
          beforeYouBuy: [
            'Bei montierter Anhängerkupplung eingetragene Zuglast im Fahrzeugschein sowie Kupplungs-Schleifpunkt prüfen.',
            'Hintere Schraubenfedern bei viel beladenen Exemplaren auf Bruch oder Durchhängen ansehen.'
          ]
        },
        ru: {
          headline: 'Нагрузка 500 кг и буксировка до 1 500 кг на версиях 1.6 CRDi',
          strengths: [
            'Грузоподъёмность 500 кг и 80 кг на крышу уверенно подходят для семейных поездок и бокса.',
            'Дизели 1.6 CRDi допускают прицеп до 1 500 кг с тормозами — отличный показатель для C-класса.'
          ],
          watchouts: [
            'Младшие бензиновые моторы 1.4 CVVT и 1.0 T-GDI ограничены прицепом до 1 200 кг.',
            'Коробки 6-АКПП и 6-DCT снижают допустимую массу буксировки по сравнению с механикой.'
          ],
          beforeYouBuy: [
            'При наличии фаркопа сверьте допустимую массу прицепа в документах и проверьте сцепление под нагрузкой.',
            'Осмотрите задние пружины на просадку или обломанные нижние витки, если авто возило тяжёлые грузы.'
          ]
        }
      },
      handlingAgility: {
        en: {
          headline: 'Stable Multi-Link Cornering Composure — FlexSteer Tuned More for Comfort Than Sport',
          strengths: [
            'Multi-link rear axle tracks cleanly over mid-corner bumps without rear-end hop.',
            'Safe, predictable understeer balance inspires wet-weather confidence.'
          ],
          watchouts: [
            'Electric FlexSteer changes steering assistance effort (Comfort/Normal/Sport) without sharpening rack feedback.',
            'Heavier 1.6 CRDi diesel versions push the nose wider in tight hairpins than light petrol models.'
          ],
          beforeYouBuy: [
            'Test straight-line tracking at 100 km/h on a flat road; pulling indicates alignment drift or seized rear camber bolts.',
            'Listen for sharp knocks from front strut top mounts or sway-bar drop links on full lock.'
          ]
        },
        de: {
          headline: 'Sicheres Mehrlenker-Fahrverhalten — Lenkung komfortbetont abgestimmt',
          strengths: [
            'Mehrlenker-Hinterachse hält in unebenen Kurven sauber die Spur ohne Versetzen.',
            'Gutmütige, berechenbare Abstimmung gibt auch bei Nässe und Schnee hohe Fahrsicherheit.'
          ],
          watchouts: [
            'FlexSteer verändert per Knopfdruck nur die Lenkkraft, liefert aber weniger Rückmeldung als ein Focus.',
            'Schwerere 1.6-CRDi-Diesel schieben in engen Kehren etwas früher über die Vorderräder als leichte Benziner.'
          ],
          beforeYouBuy: [
            'Geradeauslauf bei 100 km/h prüfen — Ziehen nach einer Seite deutet auf verstellte Spur oder feste Hinterachs-Bolzen hin.',
            'Bei vollem Lenkeinschlag über kleine Kanten auf Klopfen von Domlagern oder Koppelstangen achten.'
          ]
        },
        ru: {
          headline: 'Надёжная устойчивость многорычажки — руль настроен больше на комфорт',
          strengths: [
            'Независимая задняя подвеска уверенно держит дугу даже на неровном повороте.',
            'Предсказуемый характер с лёгкой недостаточной поворачиваемостью безопасен в дождь и зимой.'
          ],
          watchouts: [
            'Система FlexSteer меняет лишь тяжесть руля в трёх режимах, уступая по информативности Focus или Mazda 3.',
            'Более тяжёлые дизели 1.6 CRDi чуть охотнее сносит наружу в крутых поворотах, чем лёгкие бензиновые версии.'
          ],
          beforeYouBuy: [
            'Проверьте увод руля по прямой на 100 км/ч — неровный ход указывает на сбитый сход-развал.',
            'При вывернутых колёсах на кочках прислушайтесь к опорам стоек и стойкам стабилизатора.'
          ]
        }
      },
      brakingPerformance: {
        en: {
          headline: 'Confident 4-Wheel Discs (~35.6 m) — Inspect Rear Calipers & Handbrake Cables',
          strengths: [
            'Standard 4-wheel disc brakes (ventilated fronts) stop cleanly in ~35.6 m from 100 km/h.',
            'Progressive pedal modulation suits everyday traffic and emergency stops alike.'
          ],
          watchouts: [
            'Rear brake calipers and handbrake actuator arms tend to corrode and drag on low-mileage city cars.',
            'Disc lips and rusted rear backing plates frequently trigger MOT / TÜV advisories around 8+ years.'
          ],
          beforeYouBuy: [
            'Touch rear wheel hubs cautiously after a 10-minute drive to spot a dragging rear caliper via excessive heat.',
            'Check rear brake discs for heavy rust banding (unused pad contact area) and crisp handbrake lever release.'
          ]
        },
        de: {
          headline: 'Solide 4× Scheibenbremsen (~35,6 m) — Hintere Bremssättel & Handbremse prüfen',
          strengths: [
            'Serienmäßige Scheibenbremsen rundum verzögern zuverlässig in ~35,6 m aus 100 km/h.',
            'Angenehme Pedaldosierbarkeit im Stadt- und Autobahnverkehr.'
          ],
          watchouts: [
            'Hintere Bremssättel und Handbremshebel neigen bei wenig genutzten Stadtwagen zum Festgehen.',
            'Rostige Bremsscheiben-Ränder hinten führen nach 6–8 Jahren oft zu TÜV-Hinweisen.'
          ],
          beforeYouBuy: [
            'Nach der Probefahrt kurz auf ungewöhnliche Hitze oder Schleifgeräusche an den Hinterrädern achten.',
            'Tragbild der hinteren Bremsscheiben auf Rostringe und sauberes Lösen der Handbremse kontrollieren.'
          ]
        },
        ru: {
          headline: 'Уверенные дисковые тормоза (~35,6 м) — следите за задними суппортами',
          strengths: [
            'Дисковые тормоза на всех колёсах уверенно останавливают авто со 100 км/ч за ~35,6 м.',
            'Информативная и предсказуемая педаль удобна в плотном трафике.'
          ],
          watchouts: [
            'Механизм ручника в задних суппортах склонен к закисанию и подклиниванию на машинах с малым пробегом.',
            'На задних дисках нередко появляется глубокая ржавая кайма из-за недогруза задней оси.'
          ],
          beforeYouBuy: [
            'После тестовой поездки проверьте, не перегреваются ли задние диски от подклинивающего суппорта.',
            'Осмотрите рабочую поверхность задних дисков на отсутствие ржавых полос и проверьте лёгкость возврата ручника.'
          ]
        }
      }
    },
    dossierGroups: {
      'jd-chassis': [
        'buildQualityRust', 'electronicsReliability', 'rideNoiseComfort',
        'interiorQualityFeatures', 'visibilityManeuverability', 'safetyProtection',
        'passengerSpaceErgonomics', 'interiorBootSpace', 'payloadTowing',
        'handlingAgility', 'brakingPerformance'
      ]
    },

    sharedGearboxes: {
      '6-mt-sc': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'Hyundai-Kia M6CF1 · 6-Speed Manual', de: 'Hyundai-Kia M6CF1 · 6-Gang-Schaltgetriebe', ru: 'Hyundai-Kia M6CF1 · 6-ст. МКПП' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@singleClutch' }
      },
      '6-mt-dmf': {
        category: 'manual',
        label: { en: '6-Speed Manual (DMF)', de: '6-Gang-Schaltgetriebe (ZMS)', ru: '6-ст. Механика (ДММ)' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'Hyundai-Kia M6CF3-1 · 6-Speed Manual + DMF', de: 'Hyundai-Kia M6CF3-1 · 6-Gang + ZMS', ru: 'Hyundai-Kia M6CF3-1 · 6-ст. МКПП + ДММ' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Hyundai-Kia M6CF3-1 High-Torque 6-Speed Manual', de: 'Hyundai-Kia M6CF3-1 6-Gang-Schaltgetriebe (Diesel)', ru: 'Усиленная 6-ст. МКПП Hyundai-Kia M6CF3-1' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (Dual-Mass Flywheel)', de: '6 Vorwärtsgänge + Rückwärts (ZMS)', ru: '6 вперёд + задняя (с ДММ)' } },
                { k: 'fluidService', v: { en: '75W-85 GL-4 Gear Oil (~100,000–120,000 km)', de: '75W-85 GL-4 Getriebeöl (~100.000–120.000 km)', ru: 'Масло 75W-85 GL-4 (~100–120 тыс. км)' } }
              ],
              note: {
                en: 'Stronger 300+ Nm rated manual gearbox paired with a Dual-Mass Flywheel to damp 1.6 CRDi diesel pulses.',
                de: 'Kräftigere 6-Gang-Box für die 1.6-CRDi-Diesel mit Zweimassenschwungrad zur Schwingungsdämpfung.',
                ru: 'Усиленная 6-ст. механика под высокий момент 1.6 CRDi в паре с двухмассовым маховиком.'
              }
            },
            clutchDmf: '@clutchDmf'
          }
        }
      },
      '6-dct': {
        category: 'automatic',
        label: { en: '6-Speed Dry DCT Auto', de: '6-Gang Trocken-DKG Automatik', ru: '6-ст. Робот DCT (Автомат)' },
        shortLabel: { en: '6-DCT', de: '6-DKG', ru: '6-DCT' },
        subLabel: { en: 'Hyundai-Kia D6GF1 · 6-Speed Dry DCT', de: 'Hyundai-Kia D6GF1 · 6-Gang Trocken-DKG', ru: 'Hyundai-Kia D6GF1 · 6-ст. Сухой DCT' },
        specOverrides: {
          gearbox: { en: '6-Speed Dry DCT (Automatic)', de: '6-Gang Trocken-DKG (Automatik)', ru: '6-ст. Сухой робот DCT (Автомат)' },
          clutchDmf: '@dualClutchDry'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Hyundai-Kia D6GF1 6-Speed Dry Dual-Clutch', de: 'Hyundai-Kia D6GF1 6-Gang Trocken-Doppelkupplungsgetriebe', ru: '6-ст. сухой робот Hyundai-Kia D6GF1' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (Electromechanical Actuators)', de: '6 Vorwärtsgänge + Rückwärts (Elektromechanisch)', ru: '6 вперёд + задняя (электроприводы)' } },
                { k: 'fluidService', v: { en: 'Gear Oil 75W (~90,000 km) + Dry Twin-Clutch Pack', de: '75W Getriebeöl (~90.000 km) + Trockenkupplung', ru: 'Масло 75W (~90 тыс. км) + сухое сцепление' } }
              ],
              note: {
                en: 'Early dry dual-clutch pairing exclusively on pre-facelift/early 1.6 GDI models; smoother on open roads than in creeping traffic.',
                de: 'Frühes Trocken-Doppelkupplungsgetriebe exklusiv für den 1.6 GDI; schaltet auf Landstraßen sauber, mag aber keinen Stau.',
                ru: 'Ранний сухой робот для мотора 1.6 GDI: экономичен на трассе, но в плотных пробках быстрее изнашивает сцепление.'
              }
            },
            clutchDmf: {
              specs: [
                { k: 'clutchType', v: { en: 'Dry Dual-Clutch Pack (Electromechanical)', de: 'Trockenes Doppelkupplungspaket', ru: 'Сухое двойное сцепление' } },
                { k: 'lifespan', v: { en: '120,000–170,000 km (Traffic-Dependent)', de: '120.000–170.000 km (Stauabhängig)', ru: '120–170 тыс. км (зависит от пробок)' } }
              ],
              note: {
                en: 'Creeping uphill without firm brake hold accelerates twin-clutch wear; replacement kit is a €1,100–€1,700 job.',
                de: 'Häufiges Kriechen im Stau oder am Berg verkürzt die Kupplungslebensdauer (Tausch ca. 1.100–1.700 €).',
                ru: 'Частое ползание в пробках ускоряет износ двойного сцепления (замена узла обходится в €1 100–1 700).'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 6.7,
            badges: {
              en: ['6-Speed Dry DCT', 'Check Hill Creep & Shifts'],
              de: ['6-Gang Trocken-DKG', 'Auf Stau-Ruckeln prüfen'],
              ru: ['Сухой 6-ст. DCT', 'Проверить рывки в пробках']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Early 6-Speed Dry DCT — Test Warm Urban Creep & Odd/Even Shifts Thoroughly',
            strengths: [
              'Avoids hydraulic mechatronic oil leaks by using electromechanical clutch actuators.',
              'Relaxed automatic convenience for suburban routes while keeping highway revs low.'
            ],
            watchouts: [
              'Stop-and-go city traffic heats and glazes the dry dual-clutch pack over 100,000–150,000 km.',
              'Noticeably slower 0–100 km/h response (+0.9 s) and +0.4 L/100km thirstier than the 6-speed manual.'
            ],
            beforeYouBuy: [
              'Test slow creeping up a slight incline once fully warm — judder or hesitation points to worn twin clutches.',
              'Shift manually in Sport mode through all odd (1-3-5) and even (2-4-6) gears to verify crisp actuator engagement.'
            ]
          },
          de: {
            headline: 'Frühes 6-Gang Trocken-DKG — Warmes Anfahren & Gangwechsel genau testen',
            strengths: [
              'Elektromechanische Aktuatoren ohne komplexe Hochdruck-Mechatronik-Hydraulik.',
              'Entspannter Automatikkomfort auf Pendler- und Überlandstrecken.'
            ],
            watchouts: [
              'Häufiger Stop-and-Go-Stadtverkehr verschleißt das trockene Kupplungspaket ab 100.000–150.000 km schneller.',
              'Im Vergleich zum 6-Gang-Schalter rund 0,9 s langsamer auf 100 km/h und ca. 0,4 L/100km durstiger.'
            ],
            beforeYouBuy: [
              'Warmgefahren leicht bergauf anfahren und kriechen — Rupfen deutet auf ein verschlissenes Kupplungspaket hin.',
              'Im manuellen Modus sauber alle ungeraden (1-3-5) und geraden Gänge (2-4-6) durchschalten.'
            ]
          },
          ru: {
            headline: 'Ранний сухой робот 6-DCT — проверяйте старт в горку и все передачи на горячую',
            strengths: [
              'Электромеханические актуаторы избавляют от гидравлических утечек мехатроника.',
              'Удобство двухпедальной езды на спокойных пригородных маршрутах.'
            ],
            watchouts: [
              'Плотные городские пробки ускоряют износ сухого блока сцеплений после 100–150 тыс. км.',
              'Уступает 6-ст. механике около 0,9 с в разгоне до 100 км/ч и расходует на ~0,4 л/100 км больше.'
            ],
            beforeYouBuy: [
              'На полностью прогретой машине троньтесь в лёгкий подъём — вибрация и рывки выдают изношенное сцепление.',
              'В ручном режиме проверьте чёткость включения всех нечётных (1-3-5) и чётных (2-4-6) передач.'
            ]
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' },
              action: { en: 'Change D6GF1 gearcase oil (75W GL-4) & run clutch adaptation', de: 'D6GF1-Getriebeöl (75W GL-4) wechseln & Kupplung anlernen', ru: 'Замена масла редуктора D6GF1 (75W) и адаптация сцеплений' },
              cost: '€170–€260'
            }
          ],
          critical: [
            {
              when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' },
              action: { en: 'Replace dry dual-clutch pack, release forks & flywheel', de: 'Trocken-Doppelkupplungssatz & Ausrücklager ersetzen', ru: 'Замена комплекта сухого двойного сцепления' },
              cost: '€1,100–€1,700',
              risk: { en: 'Severe launch judder or loss of odd/even gears', de: 'Starkes Anfahrruckeln oder Ausfall einer Ganggruppe', ru: 'Сильные рывки при старте или пропажа ряда передач' },
              damage: '€1,900–€2,800'
            }
          ]
        }
      },
      '6-at': {
        category: 'automatic',
        label: { en: '6-Speed Torque Auto', de: '6-Stufen-Wandlerautomatik', ru: '6-ст. Гидроавтомат' },
        shortLabel: { en: '6-AT', de: '6-AT', ru: '6-АКПП' },
        subLabel: { en: 'Hyundai-Kia A6MF1 · 6-Speed Torque Auto', de: 'Hyundai-Kia A6MF1 · 6-Stufen-Wandler', ru: 'Hyundai-Kia A6MF1 · 6-ст. Гидроавтомат' },
        specOverrides: { gearbox: '@auto6', clutchDmf: '@torqueConv' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Hyundai-Kia A6MF1 6-Speed Torque Converter', de: 'Hyundai-Kia A6MF1 6-Stufen-Wandlerautomatik', ru: '6-ст. гидроавтомат Hyundai-Kia A6MF1' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (Lock-Up Clutch)', de: '6 Vorwärtsgänge + Rückwärts (Wandlerbrücke)', ru: '6 вперёд + задняя (блокировка ГТ)' } },
                { k: 'fluidService', v: { en: 'SP-IV ATF (~7.3 L · Advised @ 60–80,000 km)', de: 'SP-IV ATF (~7,3 L · Empfohlen alle 60–80.000 km)', ru: 'SP-IV ATF (~7.3 л · рек. раз в 60–80 тыс. км)' } }
              ],
              note: {
                en: 'Classic Hyundai-Kia 6-speed hydraulic torque-converter automatic: far tougher in stop-and-go city traffic than dry dual-clutch boxes.',
                de: 'Bewährte Hyundai-Kia 6-Stufen-Wandlerautomatik: deutlich robuster im Stadtstau als trockene Doppelkupplungsgetriebe.',
                ru: 'Классический 6-ступенчатый гидроавтомат: намного выносливее в городских пробках, чем сухие роботы.'
              }
            },
            clutchDmf: '@clutchTorqueConv'
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 8.3,
            badges: {
              en: ['Tough 6-Speed Torque Auto', 'Smooth In City Traffic'],
              de: ['Robuste 6-Stufen-Wandlerbox', 'Sehr sanft im Stadtstau'],
              ru: ['Крепкий 6-АКПП гидротрансф.', 'Плавный ход в пробках']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Durable A6MF1 6-Speed Torque Auto — Just Refresh SP-IV ATF Every 60–80,000 km',
            strengths: [
              'Zero dry clutches to glaze in urban traffic; smoothly launches on hills and commutes.',
              'Routinely passes 250,000+ km when SP-IV automatic fluid is changed every 60,000–80,000 km.'
            ],
            watchouts: [
              'Older converter design consumes roughly 0.7–0.8 L/100km more diesel and slows 0–100 sprint by ~0.8 s.',
              'Neglected fluid beyond 120,000 km causes harsh 2–3 shifts or solenoid sticking.'
            ],
            beforeYouBuy: [
              'Check P-R-N-D shifts hot and cold for clean engagement without a hard bang.',
              'Look for service invoices proving at least one SP-IV ATF fluid exchange on cars over 90,000 km.'
            ]
          },
          de: {
            headline: 'Haltbare 6-Stufen-Wandlerautomatik — SP-IV ATF alle 60–80.000 km wechseln',
            strengths: [
              'Keine trockenen Kupplungen — ideal für häufigen Stau, Stadtverkehr und sanftes Anfahren.',
              'Erreicht bei Ölwechseln alle 60.000–80.000 km mühelos Laufleistungen über 250.000 km.'
            ],
            watchouts: [
              'Der klassische Wandler kostet rund 0,8 s Sprintzeit und verbraucht ca. 0,7–0,8 L/100km mehr Diesel.',
              'Nie gewechseltes Getriebeöl führt jenseits von 120.000 km zu harten Schaltstößen.'
            ],
            beforeYouBuy: [
              'Schaltvorgänge zwischen P, R und D kalt wie warm auf weiches Einlegen ohne Schlag testen.',
              'Ab 90.000 km nach einem belegten SP-IV-Getriebeölwechsel in den Rechnungen fragen.'
            ]
          },
          ru: {
            headline: 'Надёжный 6-ст. гидроавтомат A6MF1 — меняйте SP-IV ATF каждые 60–80 тыс. км',
            strengths: [
              'Отсутствие сухих сцеплений делает его идеальным для пробок и плотного городского трафика.',
              'При регулярном обновлении масла SP-IV без труда служит свыше 250 тыс. км.'
            ],
            watchouts: [
              'Классический гидротрансформатор добавляет ~0,7–0,8 л/100 км расхода и +0,8 с к разгону до 100 км/ч.',
              'Старое масло к 120+ тыс. км провоцирует толчки при переключениях и загрязнение соленоидов.'
            ],
            beforeYouBuy: [
              'Проверьте мягкость включения R и D на холодную и прогретую без жёстких пинков.',
              'Для машин с пробегом 90+ тыс. км ищите подтверждение хотя бы одной замены ATF SP-IV.'
            ]
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' },
              action: { en: 'SP-IV ATF transmission fluid drain & refill', de: 'Automatikgetriebeöl-Wechsel (SP-IV ATF)', ru: 'Замена масла АКПП (SP-IV ATF)' },
              cost: '€240–€360'
            }
          ],
          critical: []
        }
      },
      '7-dct': {
        category: 'automatic',
        label: { en: '7-Speed Dry DCT Auto', de: '7-Gang Trocken-DKG Automatik', ru: '7-ст. Робот DCT (Автомат)' },
        shortLabel: { en: '7-DCT', de: '7-DKG', ru: '7-DCT' },
        subLabel: { en: 'Hyundai-Kia D7UF1 · 7-Speed Dry DCT', de: 'Hyundai-Kia D7UF1 · 7-Gang Trocken-DKG', ru: 'Hyundai-Kia D7UF1 · 7-ст. Сухой DCT' },
        specOverrides: {
          gearbox: { en: '7-Speed Dry DCT (Automatic)', de: '7-Gang Trocken-DKG (Automatik)', ru: '7-ст. Сухой робот DCT (Автомат)' },
          clutchDmf: '@dualClutchDry'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Hyundai-Kia D7UF1 7-Speed Dry Dual-Clutch', de: 'Hyundai-Kia D7UF1 7-Gang Trocken-DKG', ru: '7-ст. сухой робот Hyundai-Kia D7UF1' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (2015+ Facelift)', de: '7 Vorwärtsgänge + Rückwärts (ab 2015)', ru: '7 вперёд + задняя (рест. 2015+)' } },
                { k: 'fluidService', v: { en: 'Gear Oil 70W (~90,000 km) + Dry Twin-Clutch', de: '70W Getriebeöl (~90.000 km) + Trockenkupplung', ru: 'Масло 70W (~90 тыс. км) + сухое сцепление' } }
              ],
              note: {
                en: 'Introduced on the 2015 facelift 1.6 CRDi 136 (bringing +20 Nm to 300 Nm); brisk and efficient on highways, but dry clutches wear in heavy traffic.',
                de: 'Zum Facelift 2015 für den 1.6 CRDi 136 eingeführt (mit 300 Nm); sparsam auf Langstrecke, aber stauanfällig durch Trockenkupplung.',
                ru: 'Появился в рестайлинге 2015 года на 1.6 CRDi 136 (подняв момент до 300 Н·м); экономичен на трассе, но в пробках изнашивает сцепление.'
              }
            },
            clutchDmf: {
              specs: [
                { k: 'clutchType', v: { en: 'Dry Dual-Clutch Pack (Electromechanical)', de: 'Trockenes Doppelkupplungspaket', ru: 'Сухое двойное сцепление' } },
                { k: 'lifespan', v: { en: '120,000–180,000 km (Traffic-Dependent)', de: '120.000–180.000 km (Stauabhängig)', ru: '120–180 тыс. км (зависит от пробок)' } }
              ],
              note: {
                en: 'More refined than the older 6-DCT, yet still wears clutches faster in dense city stop-and-go than a wet-clutch DSG or torque converter.',
                de: 'Harmonischer als das frühe 6-DKG, verschleißt im zähen Stadtstau aber schneller als Nass-DSG oder Wandler.',
                ru: 'Настроен лучше раннего 6-DCT, но в затяжных пробках сцепление всё равно изнашивается быстрее мокрых коробок и классических автоматов.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 6.9,
            badges: {
              en: ['7-Speed Dry DCT (300 Nm)', 'Check Warm Shudder'],
              de: ['7-Gang Trocken-DKG (300 Nm)', 'Warm auf Rupfen testen'],
              ru: ['Сухой 7-DCT (300 Н·м)', 'Проверить вибрации на старте']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Refined 2015+ 7-Speed Dry DCT — Great Highway Ratios, Test Warm Traffic Creep',
            strengths: [
              'Seventh gear keeps motorway rpm lower and bumps 1.6 CRDi peak torque to a muscular 300 Nm.',
              'Crisp shifts on open roads with much better efficiency than the older 6-AT converter.'
            ],
            watchouts: [
              'Dry twin-clutch pack and dual-mass flywheel still face €1,200–€1,850 wear replacement around 130,000–180,000 km.',
              'Heavy stop-and-go creeping causes 1st-to-2nd shudder when clutches overheat or wear unevenly.'
            ],
            beforeYouBuy: [
              'Drive for 15 minutes until warm, then crawl slowly in traffic to check for 1st–2nd gear judder.',
              'Inspect service history for clutch-actuator touchpoint recalibrations or prior twin-clutch replacement.'
            ]
          },
          de: {
            headline: 'Verfeinertes 7-Gang Trocken-DKG ab 2015 — Stark auf Autobahn, Stau-Test Pflicht',
            strengths: [
              'Langer 7. Gang senkt Autobahndrehzahlen und hebt das 1.6-CRDi-Drehmoment auf satte 300 Nm.',
              'Schaltet zügiger und rund 0,6 L/100km sparsamer als die ältere 6-Stufen-Wandlerautomatik.'
            ],
            watchouts: [
              'Trockenkupplung und Zweimassenschwungrad verursachen bei 130.000–180.000 km 1.200–1.850 € Wartungsbedarf.',
              'Häufiges Stau-Kriechen führt bei abgenutzten Belägen zu spürbarem Rupfen zwischen 1. und 2. Gang.'
            ],
            beforeYouBuy: [
              'Getriebe richtig warmfahren und im Stop-and-Go auf Ruckeln beim Anfahren oder vom 1. in den 2. Gang achten.',
              'In Unterlagen prüfen, ob bereits ein neuer Kupplungssatz oder Software-Updates dokumentiert sind.'
            ]
          },
          ru: {
            headline: 'Обновлённый сухой 7-DCT 2015+ — быстрый на трассе, но требует проверки в пробках',
            strengths: [
              'Седьмая передача экономит топливо на трассе и поднимает крутящий момент 1.6 CRDi до 300 Н·м.',
              'Переключает быстрее и заметно экономичнее старого 6-ступенчатого гидроавтомата.'
            ],
            watchouts: [
              'Комплект сухого двойного сцепления и ДММ к 130–180 тыс. км требуют замены за €1 200–1 850.',
              'Перегрев и износ в плотных пробках вызывают подёргивание при переходе с 1-й на 2-ю передачу.'
            ],
            beforeYouBuy: [
              'Хорошо прогрейте коробку и потолкайтесь на малом газу, проверяя отсутствие вибраций при переходе 1–2.',
              'Уточните в заказ-нарядах наличие адаптации актуаторов или замены комплекта сцепления.'
            ]
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' },
              action: { en: 'D7UF1 gear oil change (70W GL-4) & clutch kiss-point calibration', de: 'D7UF1-Getriebeöl (70W) wechseln & Schleifpunkt kalibrieren', ru: 'Замена масла редуктора D7UF1 (70W) и адаптация сцеплений' },
              cost: '€180–€280'
            }
          ],
          critical: [
            {
              when: { en: '130,000–180,000 km', de: '130.000–180.000 km', ru: '130–180 тыс. км' },
              action: { en: 'Dry dual-clutch pack & actuator / flywheel replacement', de: 'Trocken-Doppelkupplungssatz & ZMS erneuern', ru: 'Замена комплекта сухого сцепления и маховика' },
              cost: '€1,200–€1,850',
              risk: { en: 'Slipping gears, limp mode, or severe launch judder', de: 'Rutschen unter Last, Notlauf oder starkes Anfahrruckeln', ru: 'Пробуксовка, аварийный режим и сильные рывки' },
              damage: '€2,100–€3,000'
            }
          ]
        }
      }
    },

    engines: [
      {
        id: '1.4-cvvt',
        defaultGearboxId: '6-mt-sc',
        gearboxes: [{ id: '6-mt-sc', isDefault: true }],
        buyerFitGroup: 'na-petrol',
        dossierGroup: 'jd-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 100,
        drivetrain: 'FWD',
        fullName: '2015 Kia Cee’d 1.4 CVVT',
        engineBadge: '1.4L CVVT • 100 HP',
        engineSubLabel: {
          en: '1.4L Port-Injected Chain (06/2012–05/2018) • 6-MT • 137 Nm',
          de: '1.4L Ketten-Saugmotor (06/2012–05/2018) • 6-Gang • 137 Nm',
          ru: '1.4L цепной атмосферник (06/2012–05/2018) • 6-МКПП • 137 Н·м'
        },
        rarityLabel: { en: 'BULLETPROOF ENTRY', de: 'ROBUSTER EINSTIEG', ru: 'НАДЁЖНЫЙ БАЗОВЫЙ' },
        originalMsrp: { en: '€14,990 New', de: '14.990 € Neu', ru: '€14 990 новый' },
        estUsedPrice: '€6,900',
        perkLabel: { en: 'Port Injection • Zero Intake Carbon • Low Tax', de: 'Saugrohreinspritzung • Keine Verkokung • Günstig', ru: 'Распред. впрыск • Без нагара • Дешевый в ТО' },
        remarkablePositives: {
          en: [
            'Simple port-injected 1.4L chain engine without turbo',
            'Crisp light-action 6-MT with simple single-mass clutch',
            '380 L hatch boot and flat-floor rear bench',
            'Multi-link rear axle and calm city ride',
            'Lowest purchase price, tax, and service bills'
          ],
          de: [
            'Simpler Ketten-Saugmotor mit Saugrohreinspritzung ohne Turbo',
            'Leichtgängiges 6-Gang-Getriebe ohne teures Zweimassenschwungrad',
            '380-L-Kofferraum und ebener Fond-Boden',
            'Serienmäßige Mehrlenker-Hinterachse und ruhige Stadt-Abstimmung',
            'Niedrigster Kaufpreis sowie günstige Steuer & Versicherung'
          ],
          ru: [
            'Простой цепной атмосферник с распределённым впрыском',
            'Лёгкая 6-МКПП с простым одномассовым маховиком',
            'Багажник 380 л и почти ровный пол сзади',
            'Независимая задняя многорычажка и плавный ход',
            'Минимальная цена покупки, налог и дешёвое ТО'
          ]
        },
        notableNegatives: {
          en: [
            '12.8 s sprint and 137 Nm feel flat uphill',
            'Check close-coupled catalyst ceramic past 120k km',
            'Entry trims often miss camera and cruise control',
            '4,000+ rpm motorway drone above 130 km/h',
            '1,200 kg braked limit restricts heavier caravans'
          ],
          de: [
            '12,8 s Sprint und 137 Nm wirken bergauf zäh',
            'Krümmer-Katalysator ab 120.000 km per Kamera prüfen',
            'Einstiegsversionen oft ohne Kamera und Tempomat',
            'Hohes Drehzahlniveau über 130 km/h auf der Autobahn',
            'Nur 1.200 kg gebremste Anhängelast für leichte Anhänger'
          ],
          ru: [
            'Разгон 12,8 с и 137 Н·м слабы на затяжных подъёмах',
            'После 120 тыс. км важно контролировать катализатор',
            'В базовых комплектациях часто нет камеры и круиза',
            'Высокие обороты и шум мотора на трассе за 130 км/ч',
            'Буксировка ограничена 1 200 кг для прицепа'
          ]
        },
        pillarScores: {
          performanceDynamics: 5.5,
          reliabilityQuality: 8.3,
          runningCostsTco: 8.2,
          comfortCabin: 7.5,
          spacePracticality: 7.0
        },
        specOverrides: {
          engineName: { en: '1.4L I4 CVVT Petrol (Chain)', de: '1.4L Reihenvierzylinder CVVT (Kette)', ru: '1.4L R4 CVVT Бензин (Цепь)' },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          sprint0100: '12.8 s',
          topSpeed: '182 km/h',
          peakTorque: '137 Nm @ 4,200 rpm',
          passingPunch: { en: 'Calm · Needs Lower Gears', de: 'Gemächlich · Braucht Drehzahl', ru: 'Спокойная · Нужны обороты' },
          realWorldFuel: '6.3–7.1 L/100km',
          tankRange: '53 L (~790 km)',
          euroNorm: 'Euro 5 / Euro 6',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@chain',
          serviceWear: '@tierVeryLow',
          valueRetention: '@retHigh',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 8.5,
            badges: { en: ['Port-Injected Chain 1.4', 'Check Cat Past 120k km'], de: ['Ketten-Sauger mit Saugrohr', 'Kat ab 120 Tkm prüfen'], ru: ['Цепной ДВС · Распр. впрыск', 'Катализатор после 120 т. км'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L Gamma / Kappa CVVT I4', de: '1.4L Gamma / Kappa CVVT Reihenvierzylinder', ru: '1.4L Gamma / Kappa CVVT R4' } },
                  { k: 'engineCode', v: 'G4FA / G4LC · 1,396 / 1,368 cc' },
                  { k: 'displacement', v: '1,396 cc (2012–15) · 1,368 cc (2015–18)' },
                  { k: 'output', v: { en: '73–74 kW (100 HP)', de: '73–74 kW (100 PS)', ru: '73–74 кВт (100 л.с.)' } }
                ],
                note: {
                  en: 'Port fuel injection washes intake valves clean and avoids turbo or DPF costs; inspect close-coupled catalytic converter past 120,000 km.',
                  de: 'Saugrohreinspritzung hält Einlassventile sauber und verzichtet auf Turbo oder DPF; Krümmer-Kat ab 120.000 km prüfen.',
                  ru: 'Распределённый впрыск омывает клапаны и лишён турбины или DPF; после 120 тыс. км контролируйте соты катализатора.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Ultra-Simple Port-Injected 1.4L Chain Petrol — Ideal Low-Cost Urban Hatch',
                strengths: [
                  'Indirect port injection keeps intake valves clean and handles short city errands without carbon buildup.',
                  'No turbocharger, no dual-mass flywheel, and a proven timing chain routinely reach 250,000+ km.'
                ],
                watchouts: [
                  'Close-coupled exhaust catalyst honeycomb can break down past 120,000–150,000 km if run with tired spark plugs.',
                  'Pre-2015 G4FA engines lack hydraulic lifters; mechanical tappets need periodic clearance checks if noisy.'
                ],
                beforeYouBuy: [
                  'Listen to a stone-cold idle for ticking lifters or metallic chain slap from the timing cover.',
                  'Have a mechanic glance inside the exhaust catalyst with a borescope if mileage exceeds 110,000 km.',
                  'Confirm clutch pedal bites cleanly halfway up and 6-speed gearbox drops smoothly into reverse and second.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km • 1–3 yrs', action: 'Annual oil change (12,000 km max) & air filter check', cost: '€140–€210', ifIgnored: 'Accelerated piston-ring varnish on short trips', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '50,000–100,000 km • 4–7 yrs', action: 'Replace spark plugs, brake fluid & serpentine drive belt', cost: '€210–€340', ifIgnored: 'Misfires overheat the close-coupled catalytic converter', damageCost: '€950–€1,600' },
                  { tier: 'red', km: '100,000–140,000 km • 7–9 yrs', action: 'Borescope/replace aging catalytic converter & clean throttle', cost: '€420–€780', ifIgnored: 'Crumbling ceramic dust scores cylinder walls', damageCost: '€2,400–€3,800' },
                  { tier: 'orange', km: '140,000–180,000 km • 9–11 yrs', action: 'Manual clutch kit, check valve clearances (G4FA) & chain tensioner', cost: '€580–€920', ifIgnored: 'Slipping clutch or noisy stretched timing chain', damageCost: '€1,400–€2,200' },
                  { tier: 'orange', km: '180,000–220,000 km • 11–13 yrs', action: 'Water pump, thermostat housing & rear multi-link bushes', cost: '€420–€720', ifIgnored: 'Coolant seepage or seized rear camber bolts', damageCost: '€1,100–€1,800' },
                  { tier: 'yellow', km: '220,000–250,000+ km • 14–16 yrs', action: 'Renew coolant hoses, shock absorbers & steering coupler', cost: '€420–€690', ifIgnored: 'Brittle hoses split on longer highway trips', damageCost: '€950–€1,500' }
                ]
              },
              de: {
                headline: 'Schlichter 1.4L Saugmotor mit Saugrohreinspritzung — Ideal für Stadt & Kurzstrecke',
                strengths: [
                  'Saugrohreinspritzung spült Einlassventile sauber und steckt Kurzstrecken sowie Winter klaglos weg.',
                  'Ohne Turbolader und ZMS erreicht der Kettenmotor bei frischem Öl problemlos 250.000+ km.'
                ],
                watchouts: [
                  'Der krümmernahe Katalysator kann bei alten Zündkerzen ab 120.000 km bröckeln und den Motor schädigen.',
                  'Beim frühen G4FA (bis 2015) muss bei Tickern gelegentlich das mechanische Ventilspiel geprüft werden.'
                ],
                beforeYouBuy: [
                  'Kaltstart genau anhören: Gleichmäßiger Leerlauf ohne metallisches Kettengeräusch ist Pflicht.',
                  'Ab 110.000 km in einer Werkstatt kurz mit der Endoskopkamera den Katalysator prüfen lassen.',
                  'Kupplungsweg sowie weiches Einlegen des 2. und Rückwärtsgangs auf der Probefahrt testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km • 1–3 J.', action: 'Jährlicher Ölwechsel (max. 12 Tkm) & Luftfilter prüfen', cost: '140–210 €', ifIgnored: 'Ölkohle an Kolbenringen bei Kurzstrecke', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km • 4–7 J.', action: 'Zündkerzen, Bremsflüssigkeit & Keilriemen erneuern', cost: '210–340 €', ifIgnored: 'Zündaussetzer überhitzen den Katalysator', damageCost: '950–1.600 €' },
                  { tier: 'red', km: '100.000–140.000 km • 7–9 J.', action: 'Katalysator prüfen / tauschen & Drosselklappe reinigen', cost: '420–780 €', ifIgnored: 'Keramikstaub verursacht tiefe Zylinderriefen', damageCost: '2.400–3.800 €' },
                  { tier: 'orange', km: '140.000–180.000 km • 9–11 J.', action: 'Kupplungssatz, Ventilspiel-Check (G4FA) & Kettenspanner', cost: '580–920 €', ifIgnored: 'Rutschende Kupplung oder gelängte Steuerkette', damageCost: '1.400–2.200 €' },
                  { tier: 'orange', km: '180.000–220.000 km • 11–13 J.', action: 'Wasserpumpe, Thermostatgehäuse & Hinterachs-Buchsen', cost: '420–720 €', ifIgnored: 'Kühlmittelverlust oder festsitzende Spureinstellung', damageCost: '1.100–1.800 €' },
                  { tier: 'yellow', km: '220.000–250.000+ km • 14–16 J.', action: 'Alternde Schläuche, Stoßdämpfer & Lenkkupplung tauschen', cost: '420–690 €', ifIgnored: 'Poröse Schläuche reißen auf langen Touren', damageCost: '950–1.500 €' }
                ]
              },
              ru: {
                headline: 'Простой цепной атмосферник 1.4L без нагара — лучший выбор для города',
                strengths: [
                  'Распределённый впрыск омывает клапаны и спокойно переносит короткие городские поездки и зиму.',
                  'Отсутствие турбины и ДММ позволяет мотору при регулярном ТО без труда пройти 250 000+ км.'
                ],
                watchouts: [
                  'Соты катколлектора могут начать разрушаться после 120–150 тыс. км при изношенных свечах.',
                  'Дорестайлинговый мотор G4FA без гидрокомпенсаторов требует контроля тепловых зазоров клапанов.'
                ],
                beforeYouBuy: [
                  'Послушайте холодный пуск — работа должна быть ровной, без стука клапанов и лязга цепи.',
                  'При пробеге свыше 110 тыс. км сделайте эндоскопию катализатора для исключения разрушения сот.',
                  'Проверьте лёгкость включения 2-й и задней передач, а также рабочий ход сцепления.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км • 1–3 г.', action: 'Ежегодная замена масла (до 12 тыс. км) и фильтров', cost: '€140–€210', ifIgnored: 'Закоксовка колец на коротких поездках', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '50–100 тыс. км • 4–7 лет', action: 'Свечи зажигания, тормозная жидкость и приводной ремень', cost: '€210–€340', ifIgnored: 'Пропуски перегревают катализатор', damageCost: '€950–€1 600' },
                  { tier: 'red', km: '100–140 тыс. км • 7–9 лет', action: 'Проверка/замена катализатора и чистка дросселя', cost: '€420–€780', ifIgnored: 'Керамическая пыль вызывает задиры цилиндров', damageCost: '€2 400–€3 800' },
                  { tier: 'orange', km: '140–180 тыс. км • 9–11 лет', action: 'Сцепление, замер зазоров клапанов и проверка цепи', cost: '€580–€920', ifIgnored: 'Пробуксовка сцепления или растяжение цепи', damageCost: '€1 400–€2 200' },
                  { tier: 'orange', km: '180–220 тыс. км • 11–13 лет', action: 'Помпа, корпус термостата и сайлентблоки сзади', cost: '€420–€720', ifIgnored: 'Течь антифриза или проблемы сход-развала', damageCost: '€1 100–€1 800' },
                  { tier: 'yellow', km: '220–250+ тыс. км • 14–16 лет', action: 'Патрубки охлаждения, амортизаторы и муфта ЭУР', cost: '€420–€690', ifIgnored: 'Разрыв старых шлангов на трассе', damageCost: '€950–€1 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.4, badges: { en: ['Simple 6-MT • No DMF', 'Cheap Clutch Kit'], de: ['Schlichte 6-Gang · Ohne ZMS', 'Günstige Kupplung'], ru: ['Простая 6-МКПП · Без ДММ', 'Дешёвое сцепление'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Bodywork', 'Check Tailgate & Rear Bolts'], de: ['Verzinkte Karosserie', 'Heckklappe & Achsbolzen prüfen'], ru: ['Оцинкованный кузов', 'Осмотр багажника и болтов'] } },
          electronicsReliability: { score: 8.3, badges: { en: ['Minimalist Electronics', 'Check Steering Coupler'], de: ['Schlichte Bordelektrik', 'Lenkkupplung prüfen'], ru: ['Простая электрика', 'Проверить муфту руля'] } },
          rideNoiseComfort: { score: 7.3, badges: { en: ['Multi-Link Ride Poise', 'Busy Motorway Revs'], de: ['Mehrlenker-Komfort', 'Hohe Autobahndrehzahl'], ru: ['Комфорт многорычажки', 'Высокие обороты на трассе'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Physical Button Layout', 'Often Entry Trim Spec'], de: ['Echte Tasten & Regler', 'Oft Basis-Ausstattung'], ru: ['Физические кнопки', 'Часто скромная комплектация'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.3 m Turn Circle', 'Thick Rear Pillars'], de: ['10,3 m Wendekreis', 'Breite C-Säulen'], ru: ['Разворот 10,3 м', 'Широкие задние стойки'] } },
          safetyProtection: { score: 7.9, badges: { en: ['5★ Euro NCAP (2012)', '6 Airbags + ESC + VSM'], de: ['5★ Euro NCAP (2012)', '6 Airbags + ESP + VSM'], ru: ['5★ Euro NCAP (2012)', '6 подушек + ESP + VSM'] } },
          passengerSpaceErgonomics: { score: 7.5, badges: { en: ['2,650 mm Wheelbase', 'Low Center Tunnel'], de: ['2.650 mm Radstand', 'Flacher Mitteltunnel'], ru: ['База 2 650 мм', 'Низкий тоннель'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['380–1,318 L Boot', 'Underfloor Organizer'], de: ['380–1.318 L Kofferraum', 'Staufachboden'], ru: ['Багажник 380–1 318 л', 'Органайзер в подполье'] } },
          payloadTowing: { score: 6.9, badges: { en: ['500 kg Payload', '1,200 kg Braked'], de: ['500 kg Zuladung', '1.200 kg Zuglast'], ru: ['Нагрузка 500 кг', 'Прицеп 1 200 кг'] } },
          accelerationOvertaking: { score: 4.2, badges: { en: ['12.8 s 0–100 km/h', '182 km/h Top Speed'], de: ['12,8 s 0–100 km/h', '182 km/h Spitze'], ru: ['12,8 с 0–100 км/ч', '182 км/ч макс.'] } },
          midRangeTorquePassing: { score: 4.1, badges: { en: ['137 Nm @ 4,200', 'Drop 2 Gears To Pass'], de: ['137 Nm @ 4.200', 'Runterschalten nötig'], ru: ['137 Н·м @ 4 200', 'Крутить для обгона'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Lightest Nose Weight', 'Comfort-Biased Steering'], de: ['Leichteste Vorderachse', 'Komfortable Lenkung'], ru: ['Лёгкий передок', 'Комфортный руль'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['~35.6 m 100–0', '4× Disc Brakes'], de: ['~35,6 m 100–0', '4× Scheibenbremsen'], ru: ['~35,6 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 6.9, badges: { en: ['6.3–7.1 L/100km', '53 L (~790 km)'], de: ['6,3–7,1 L/100km', '53 L (~790 km)'], ru: ['6,3–7,1 л/100 км', 'Бак 53 л (~790 км)'] } },
          taxInsuranceNorm: { score: 8.7, badges: { en: ['Euro 5 / Euro 6', 'Lowest Tax & Ins.'], de: ['Euro 5 / Euro 6', 'Günstigste Steuerklasse'], ru: ['Euro 5 / Euro 6', 'Минимальный налог'] } },
          maintenanceRepairCosts: {
            score: 8.8,
            badges: { en: ['Zero Turbo / DPF / DMF', 'Ultra-Cheap Routine Parts'], de: ['Kein Turbo / DPF / ZMS', 'Spottbillige Verschleißteile'], ru: ['Без турбины, DPF и ДММ', 'Копеечные расходники'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 60,000 km', de: 'Alle 60.000 km', ru: 'Каждые 60 000 км' }, action: { en: 'Replace nickel/iridium spark plugs & brake fluid', de: 'Zündkerzen & Bremsflüssigkeit erneuern', ru: 'Замена свечей зажигания и тормозной жидкости' }, cost: '€130–€210' },
                { when: { en: 'Every 100,000–120,000 km', de: 'Alle 100.000–120.000 km', ru: 'Каждые 100–120 тыс. км' }, action: { en: 'Manual gearbox oil & mechanical valve clearance check (G4FA)', de: 'Schaltgetriebeöl & Ventilspiel prüfen (G4FA)', ru: 'Замена масла МКПП и проверка зазоров клапанов' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Close-coupled catalytic converter borescope / replacement', de: 'Krümmer-Katalysator endoskopieren / ersetzen', ru: 'Эндоскопия / замена катколлектора' }, cost: '€450–€820', risk: { en: 'Crumbled ceramic dust drawn back into cylinders', de: 'Keramikstaub gelangt in die Zylinder und verursacht Fresser', ru: 'Керамическая пыль вызывает задиры в цилиндрах' }, damage: '€2,400–€3,800' },
                { when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' }, action: { en: 'Rear multi-link eccentric alignment bolts & rear caliper service', de: 'Hinterachs-Exzenterschrauben & hintere Bremssättel gangbar machen', ru: 'Замена закисших задних развальных болтов и ревизия суппортов' }, cost: '€240–€460', risk: { en: 'Uneven tyre shoulder wear or dragging rear brake', de: 'Schiefer Reifenabrieb oder heißlaufende Bremse hinten', ru: 'Износ шин или подклинивание задних тормозов' }, damage: '€650–€1,100' }
              ]
            }
          },
          depreciationResale: { score: 8.4, badges: { en: ['Strong Budget Demand', 'Low Price Erosion'], de: ['Gefragter Einstieg', 'Sehr wertstabil'], ru: ['Стабильный спрос', 'Медленно теряет цену'] } }
        }
      },
      {
        id: '1.0-tgdi-100',
        defaultGearboxId: '6-mt-sc',
        gearboxes: [{ id: '6-mt-sc', isDefault: true }],
        buyerFitGroup: 'turbo-petrol',
        dossierGroup: 'jd-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 100,
        drivetrain: 'FWD',
        fullName: '2016 Kia Cee’d 1.0 T-GDI (100)',
        engineBadge: '1.0L T-GDI • 100 HP',
        engineSubLabel: {
          en: '1.0L Turbo 3-Cyl Facelift (09/2015–05/2018) • 6-MT • 172 Nm',
          de: '1.0L Turbo-Dreizylinder Facelift (09/2015–05/2018) • 6-Gang • 172 Nm',
          ru: '1.0L Турбо 3-цил. рестайлинг (09/2015–05/2018) • 6-МКПП • 172 Н·м'
        },
        rarityLabel: { en: 'URBAN TURBO', de: 'STADT-TURBO', ru: 'ГОРОДСКОЙ ТУРБО' },
        originalMsrp: { en: '€17,490 New', de: '17.490 € Neu', ru: '€17 490 новый' },
        estUsedPrice: '€8,200',
        perkLabel: { en: '2015+ Facelift • 172 Nm Low-End Pull • Euro 6 Petrol', de: 'Ab Facelift 2015 • 172 Nm Schub untenrum • Euro 6', ru: 'Рестайлинг 2015+ • Тяга 172 Н·м с низов • Euro 6' },
        remarkablePositives: {
          en: [
            '172 Nm turbo pull from 1,500 rpm beats 1.4 NA',
            '2015+ facelift cabin, insulation, and modern spec',
            '380 L hatch boot and flat-floor rear space',
            'Independent multi-link rear axle composure',
            '5.8–6.6 L/100km fuel economy and tiny 1.0L tax'
          ],
          de: [
            '172 Nm Turbo-Schub ab 1.500/min schlägt den 1.4 Sauger',
            'Ruhigeres Facelift-Cockpit (2015+) mit moderner Dämmung',
            '380-L-Kofferraum und viel Beinfreiheit hinten',
            'Stabile Mehrlenker-Hinterachse im Alltag',
            '5,8–6,6 L/100km Verbrauch und winzige 1.0L Steuer'
          ],
          ru: [
            'Тяга 172 Н·м с 1 500 об/мин заметно бодрее 1.4',
            'Улучшенная шумоизоляция и оснащение рестайлинга 2015+',
            'Багажник 380 л и удобный задний диван',
            'Многорычажная задняя подвеска для уверенного хода',
            'Расход 5,8–6,6 л/100 км и минимальный налог 1.0 л'
          ]
        },
        notableNegatives: {
          en: [
            'Top-end power flattens hard past 4,500 rpm (12.7 s)',
            '3-cylinder vibration and turbo wastegate wear past 120k km',
            'Direct injection builds intake carbon on short hops',
            'Needs strict 10k km oil changes vs 15k–20k intervals',
            '1,200 kg towing cap and less highway reserve'
          ],
          de: [
            'Ab 4.500/min zäher Durchzug (12,7 s auf 100 km/h)',
            'Dreizylinder-Brummen und Lader-Gestänge ab 120 Tkm prüfen',
            'Direkteinspritzung neigt bei Kurzstrecke zu Verkokung',
            'Braucht strenge 10.000-km-Ölwechsel für Lader-Schutz',
            'Auf 1.200 kg Anhängelast und 185 km/h begrenzt'
          ],
          ru: [
            'После 4 500 об/мин тяга заметно скисает (12,7 с до 100)',
            'Вибрации 3 цилиндров и люфт актуатора турбины к 120 т. км',
            'Прямой впрыск склонен к нагару на клапанах',
            'Требует строгого интервала замены масла 8–10 тыс. км',
            'Прицеп ограничен 1 200 кг, слабый запас на трассе'
          ]
        },
        pillarScores: {
          performanceDynamics: 6.0,
          reliabilityQuality: 7.8,
          runningCostsTco: 7.9,
          comfortCabin: 7.7,
          spacePracticality: 7.0
        },
        specOverrides: {
          engineName: { en: '1.0L I3 T-GDI Turbo Petrol', de: '1.0L Dreizylinder T-GDI Turbobenziner', ru: '1.0L R3 T-GDI Турбобензин' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          sprint0100: '12.7 s',
          topSpeed: '185 km/h',
          peakTorque: '172 Nm @ 1,500–4,000 rpm',
          passingPunch: { en: 'Perky Low-End · Fades High', de: 'Spritzig untenrum · Oben zäher', ru: 'Бодрый низ · Скисает наверху' },
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '53 L (~855 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@chain',
          serviceWear: '@tierLow',
          valueRetention: '@retMod',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 7.5,
            badges: { en: ['1.0L Kappa 3-Cyl Turbo', 'Strict 10k km Oil Care'], de: ['1.0L Kappa-Dreizylinder', '10-Tkm-Ölwechsel Pflicht'], ru: ['Турбо 3-цил. G3LC', 'Замена масла раз в 10 т. км'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.0L Kappa II T-GDI Inline-3 Turbo', de: '1.0L Kappa II T-GDI Dreizylinder-Turbo', ru: '1.0L Kappa II T-GDI 3-цил. турбо' } },
                  { k: 'engineCode', v: 'G3LC · 998 cc' },
                  { k: 'displacement', v: '998 cc · I3 Turbo' },
                  { k: 'output', v: { en: '74 kW (100 HP)', de: '74 kW (100 PS)', ru: '74 кВт (100 л.с.)' } }
                ],
                note: {
                  en: 'Detuned version of the 120 HP Kappa 3-cylinder turbo introduced with the 2015 facelift; chain-driven with integrated exhaust manifold.',
                  de: 'Gedrosselte Variante des 120-PS-Dreizylinders ab Facelift 2015 mit Steuerkette und integriertem Abgaskrümmer.',
                  ru: 'Дефорсированная версия 3-цилиндрового турбомотора 2015+ с цепью ГРМ и интегрированным выпускным коллектором.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Punchy 2015+ 3-Cylinder Turbo — Reliable When Oil Is Changed Every 10,000 km',
                strengths: [
                  'Low-inertia turbo spools quickly from 1,500 rpm, feeling far livelier in town than the 1.4 CVVT.',
                  'Timing chain and integrated water-cooled exhaust manifold warm up rapidly on winter commutes.'
                ],
                watchouts: [
                  'Turbocharger wastegate linkage rattle, high-pressure injector deposits, and timing-chain stretch appear when oil intervals are stretched.',
                  'Small 3-cylinder unit runs hot under sustained motorway load and uses more fuel above 130 km/h than advertised.'
                ],
                beforeYouBuy: [
                  'Rev lightly from idle and let off the throttle to listen for metallic turbo wastegate actuator rattle.',
                  'Demand oil-change receipts spaced no wider than 10,000–12,000 km — skip 30,000 km neglected lease returns.',
                  'Check warm idle smoothness and steady boost build between 1,800 and 3,500 rpm in 3rd gear.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km • 1–3 yrs', action: 'Strict 10,000 km full-synthetic oil & oil-filter service', cost: '€160–€230', ifIgnored: 'Thermal coking of turbo oil feed & rings', damageCost: '€1,500+' },
                  { tier: 'yellow', km: '45,000–90,000 km • 3–6 yrs', action: 'Replace iridium spark plugs, air filter & coolant check', cost: '€230–€360', ifIgnored: 'Misfires damage direct injectors and catalyst', damageCost: '€1,100–€1,800' },
                  { tier: 'orange', km: '90,000–135,000 km • 6–9 yrs', action: 'Intake valve carbon clean & turbo wastegate/boost hose check', cost: '€380–€650', ifIgnored: 'Rough cold idle & boost pressure warning', damageCost: '€1,200–€2,000' },
                  { tier: 'orange', km: '135,000–175,000 km • 9–11 yrs', action: 'Manual clutch kit, water pump & serpentine drive belt', cost: '€640–€1,020', ifIgnored: 'Clutch slip or coolant pump leak', damageCost: '€1,500–€2,400' },
                  { tier: 'red', km: '175,000–215,000 km • 11–13 yrs', action: 'Timing chain + tensioner inspection & turbo cartridge overhaul', cost: '€850–€1,550', ifIgnored: 'Turbo oil seal failure or chain jump', damageCost: '€2,600–€4,000' },
                  { tier: 'orange', km: '215,000–250,000+ km • 13–15+ yrs', action: 'Engine mounts, high-pressure pump & cooling hoses', cost: '€520–€880', ifIgnored: 'Harsh 3-cyl cabin vibration & coolant loss', damageCost: '€1,400–€2,100' }
                ]
              },
              de: {
                headline: 'Spritziger 2015+ Dreizylinder-Turbo — 10.000-km-Ölwechsel sind Pflicht',
                strengths: [
                  'Kleiner Turbolader zieht ab 1.500/min spürbar kräftiger als der 1.4-Sauger durch die Stadt.',
                  'Steuerkette und wassergekühlter Abgaskrümmer sorgen im Winter für schnelles Warmwerden.'
                ],
                watchouts: [
                  'Überzogene Ölwechsel fördern Turbolader-Lagerspiel, klappernde Wastegate-Gestänge und Kettenlängung.',
                  'Unter Dauer-Volllast auf der Autobahn steigen Temperaturbelastung und Realverbrauch deutlich an.'
                ],
                beforeYouBuy: [
                  'Im Stand kurz bis 3.000/min drehen und beim Abtouren auf metallisches Turbolader-Gestängerasseln achten.',
                  'Lückenlose 10.000–12.000-km-Ölwechsel verlangen und gewerblich gestreckte 30-Tkm-Wartung meiden.',
                  'Im 3. Gang ab 1.800/min sauber ohne Ruckler bis 4.000/min durchbeschleunigen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km • 1–3 J.', action: 'Strikter 10.000-km-Ölwechsel (Vollsynthetik)', cost: '160–230 €', ifIgnored: 'Ölkohle an Lader-Leitung & Kolbenringen', damageCost: '1.500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km • 3–6 J.', action: 'Iridium-Zündkerzen, Luftfilter & Kühlmittel prüfen', cost: '230–360 €', ifIgnored: 'Aussetzer belasten Injektoren und Kat', damageCost: '1.100–1.800 €' },
                  { tier: 'orange', km: '90.000–135.000 km • 6–9 J.', action: 'Einlassventile reinigen & Wastegate/Schläuche prüfen', cost: '380–650 €', ifIgnored: 'Unrunder Kaltlauf & Ladedruck-Fehler', damageCost: '1.200–2.000 €' },
                  { tier: 'orange', km: '135.000–175.000 km • 9–11 J.', action: 'Kupplung, Wasserpumpe & Keilrippenriemen erneuern', cost: '640–1.020 €', ifIgnored: 'Kupplungsschlupf oder Kühlmittelverlust', damageCost: '1.500–2.400 €' },
                  { tier: 'red', km: '175.000–215.000 km • 11–13 J.', action: 'Steuerkette + Spanner prüfen & Turbolader-Rumpfgruppe', cost: '850–1.550 €', ifIgnored: 'Turboladerschaden oder Steuerketten-Übersprung', damageCost: '2.600–4.000 €' },
                  { tier: 'orange', km: '215.000–250.000+ km • 13–15+ J.', action: 'Motorlager, Hochdruckpumpe & Kühlschläuche erneuern', cost: '520–880 €', ifIgnored: 'Starke 3-Zyl.-Vibrationen oder Schlauchplatzung', damageCost: '1.400–2.100 €' }
                ]
              },
              ru: {
                headline: 'Бодрый турбо-мотор 1.0 T-GDI (2015+) — обязательна замена масла раз в 10 тыс. км',
                strengths: [
                  'Компактная турбина подхватывает уже с 1 500 об/мин — в городе ощущается гораздо живее 1.4 CVVT.',
                  'Цепь ГРМ и охлаждаемый выпускной коллектор быстро прогревают салон зимой.'
                ],
                watchouts: [
                  'Редкая замена масла быстро выводит из строя втулки турбины, актуатор вестгейта и натяжитель цепи.',
                  'На высоких скоростях трассы маленький 3-цилиндровый мотор работает с повышенным расходом.'
                ],
                beforeYouBuy: [
                  'При сбросе газа после лёгкой прогазовки прислушайтесь к металлическому дребезгу тяги вестгейта.',
                  'Выбирайте экземпляры со сменой масла не реже 10–12 тыс. км вместо затянутых дилерских интервалов.',
                  'На 3-й передаче проверьте ровный разгон с 1 800 до 3 800 об/мин без провалов и подёргиваний.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км • 1–3 г.', action: 'Строгая замена масла каждые 10 тыс. км', cost: '€160–€230', ifIgnored: 'Коксование подачи масла турбины и колец', damageCost: '€1 500+' },
                  { tier: 'yellow', km: '45–90 тыс. км • 3–6 лет', action: 'Свечи иридий, воздушный фильтр и антифриз', cost: '€230–€360', ifIgnored: 'Пропуски вредят форсункам и катализатору', damageCost: '€1 100–€1 800' },
                  { tier: 'orange', km: '90–135 тыс. км • 6–9 лет', action: 'Чистка впускных клапанов и ревизия вестгейта', cost: '€380–€650', ifIgnored: 'Неровный холодный запуск и недодув', damageCost: '€1 200–€2 000' },
                  { tier: 'orange', km: '135–175 тыс. км • 9–11 лет', action: 'Сцепление, помпа и приводной ремень', cost: '€640–€1 020', ifIgnored: 'Пробуксовка сцепления или утечка антифриза', damageCost: '€1 500–€2 400' },
                  { tier: 'red', km: '175–215 тыс. км • 11–13 лет', action: 'Контроль цепи ГРМ и ремонт/замена турбины', cost: '€850–€1 550', ifIgnored: 'Течь масла турбины или перескок цепи', damageCost: '€2 600–€4 000' },
                  { tier: 'orange', km: '215–250+ тыс. км • 13–15+ лет', action: 'Подушки мотора, ТНВД и патрубки охлаждения', cost: '€520–€880', ifIgnored: 'Сильная вибрация и перегрев двигателя', damageCost: '€1 400–€2 100' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Crisp 6-Speed Manual', 'Single-Mass Clutch'], de: ['Leichtes 6-Gang-Getriebe', 'Ohne ZMS'], ru: ['Чёткая 6-МКПП', 'Одномассовый маховик'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['2015+ Facelift Build', 'Check Rear Camber Bolts'], de: ['Facelift-Baujahr 2015+', 'Achsbolzen hinten prüfen'], ru: ['Кузов рестайлинга 2015+', 'Проверить задние болты'] } },
          electronicsReliability: { score: 8.0, badges: { en: ['Euro 6 Sensors', 'Facelift LED Upgrades'], de: ['Euro-6-Sensorik', 'Verbesserte Facelift-LEDs'], ru: ['Датчики Euro 6', 'Улучшенные фары 2015+'] } },
          rideNoiseComfort: { score: 7.5, badges: { en: ['Quieter 2015+ Damping', '3-Cyl Idle Thrum'], de: ['Bessere Dämmung 2015+', 'Leichter 3-Zyl.-Klang'], ru: ['Тише после 2015+', 'Звук 3 цилиндров на х/х'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['2015+ Trim Spec', 'Physical Controls'], de: ['Moderne Facelift-Optik', 'Echte Drehregler'], ru: ['Оснащение рестайлинга', 'Физические кнопки'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.3 m Turn Circle', 'Thick C-Pillars'], de: ['10,3 m Wendekreis', 'Breite C-Säulen'], ru: ['Разворот 10,3 м', 'Широкие задние стойки'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Optional BSD / RCTA'], de: ['5★ Euro NCAP', 'Optional Totwinkelwarner'], ru: ['5★ Euro NCAP', 'Опц. слепые зоны'] } },
          passengerSpaceErgonomics: { score: 7.5, badges: { en: ['2,650 mm Wheelbase', 'Adult Rear Space'], de: ['2.650 mm Radstand', 'Guter Fondplatz'], ru: ['База 2 650 мм', 'Просторный 2-й ряд'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['380–1,318 L Boot', 'Flat-Fold Rear Bench'], de: ['380–1.318 L Kofferraum', 'Ebene Ladefläche'], ru: ['Багажник 380–1 318 л', 'Ровный пол'] } },
          payloadTowing: { score: 6.9, badges: { en: ['500 kg Payload', '1,200 kg Braked'], de: ['500 kg Zuladung', '1.200 kg Zuglast'], ru: ['Нагрузка 500 кг', 'Прицеп 1 200 кг'] } },
          accelerationOvertaking: { score: 4.3, badges: { en: ['12.7 s 0–100 km/h', '185 km/h Top Speed'], de: ['12,7 s 0–100 km/h', '185 km/h Spitze'], ru: ['12,7 с 0–100 км/ч', '185 км/ч макс.'] } },
          midRangeTorquePassing: { score: 5.5, badges: { en: ['172 Nm @ 1,500', 'Crisp City Torque'], de: ['172 Nm @ 1.500', 'Flott in der Stadt'], ru: ['172 Н·м @ 1 500', 'Бодрый городской подхват'] } },
          handlingAgility: { score: 7.4, badges: { en: ['Light Front End', 'Multi-Link Balance'], de: ['Leichte Vorderachse', 'Mehrlenker-Stabilität'], ru: ['Лёгкий передок', 'Многорычажка сзади'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['~35.6 m 100–0', '4× Disc Brakes'], de: ['~35,6 m 100–0', '4× Scheibenbremsen'], ru: ['~35,6 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '53 L (~855 km)'], de: ['5,8–6,6 L/100km', '53 L (~855 km)'], ru: ['5,8–6,6 л/100 км', 'Бак 53 л (~855 км)'] } },
          taxInsuranceNorm: { score: 9.1, badges: { en: ['Euro 6 Petrol', 'Tiny 998 cc Tax'], de: ['Euro 6 Benziner', 'Winzige 998-ccm-Steuer'], ru: ['Euro 6 Бензин', 'Минимальный налог 1.0'] } },
          maintenanceRepairCosts: {
            score: 8.0,
            badges: { en: ['Small 1.0L Consumables', 'Turbo & DI Care Needed'], de: ['Günstige 1.0L-Teile', 'Kurzer Ölservice nötig'], ru: ['Недорогие расходники', 'Нужен уход за турбо/GDI'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 10,000 km / 1 yr', de: 'Alle 10.000 km / 1 J.', ru: 'Каждые 10 тыс. км / 1 год' }, action: { en: 'Full-synthetic oil change to protect small turbo bearings', de: 'Vollsynthetik-Ölwechsel zum Schutz des Turboladers', ru: 'Замена синтетического масла для защиты турбины' }, cost: '€160–€230' },
                { when: { en: 'Every 45,000–60,000 km', de: 'Alle 45.000–60.000 km', ru: 'Каждые 45–60 тыс. км' }, action: { en: 'Iridium spark plugs & air filter replacement', de: 'Iridium-Zündkerzen & Luftfilter erneuern', ru: 'Замена иридиевых свечей и воздушного фильтра' }, cost: '€160–€250' }
              ],
              critical: [
                { when: { en: '90,000–145,000 km', de: '90.000–145.000 km', ru: '90–145 тыс. км' }, action: { en: 'GDI intake valve clean & turbo wastegate actuator repair', de: 'Einlassventile reinigen & Turbolader-Gestänge prüfen', ru: 'Чистка впускных клапанов и ревизия вестгейта' }, cost: '€380–€720', risk: { en: 'Cold misfires or underboost limp mode', de: 'Kaltlauf-Aussetzer oder Ladedruck-Notlauf', ru: 'Пропуски на холодную или недодув' }, damage: '€1,400–€2,400' },
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Steering column flex coupler & rear alignment bolt service', de: 'Lenkkupplung & Hinterachs-Exzenterschrauben erneuern', ru: 'Замена муфты ЭУР и задних развальных болтов' }, cost: '€260–€480', risk: { en: 'Steering click & uneven rear tyre shoulder wear', de: 'Lenkspiel-Klacken & schiefer Reifenabrieb hinten', ru: 'Стук в руле и неравномерный износ задних шин' }, damage: '€650–€1,000' }
              ]
            }
          },
          depreciationResale: { score: 7.2, badges: { en: ['Popular Facelift Model', '100 HP Niche Below 120'], de: ['Beliebtes Facelift', '100 PS seltener als 120 PS'], ru: ['Свежий рестайлинг', 'Уступает спросом 120 л.с.'] } }
        }
      },
      {
        id: '1.0-tgdi-120',
        defaultGearboxId: '6-mt-sc',
        gearboxes: [{ id: '6-mt-sc', isDefault: true }],
        buyerFitGroup: 'turbo-petrol',
        dossierGroup: 'jd-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 120,
        drivetrain: 'FWD',
        fullName: '2016 Kia Cee’d 1.0 T-GDI (120)',
        engineBadge: '1.0L T-GDI • 120 HP',
        engineSubLabel: {
          en: '1.0L Turbo 3-Cyl Facelift (09/2015–05/2018) • 6-MT • 172 Nm',
          de: '1.0L Turbo-Dreizylinder Facelift (09/2015–05/2018) • 6-Gang • 172 Nm',
          ru: '1.0L Турбо 3-цил. рестайлинг (09/2015–05/2018) • 6-МКПП • 172 Н·м'
        },
        rarityLabel: { en: 'FACELIFT TURBO', de: 'FACELIFT-TURBO', ru: 'РЕСТАЙЛИНГ ТУРБО' },
        originalMsrp: { en: '€19,990 New', de: '19.990 € Neu', ru: '€19 990 новый' },
        estUsedPrice: '€9,400',
        perkLabel: { en: '2015+ Spirit / GT-Line Spec • Crisp 172 Nm • Euro 6', de: 'Oft Spirit / GT-Line • Lebhafte 172 Nm • Euro 6', ru: 'Часто Spirit / GT-Line • Бодрые 172 Н·м • Euro 6' },
        remarkablePositives: {
          en: [
            'Strong 172 Nm punch and brisk 11.1 s sprint',
            'Usually found in loaded Spirit or GT-Line trim',
            '380 L hatch boot and generous rear legroom',
            'Light front nose pairs well with multi-link rear',
            '6.0–6.8 L/100km consumption and low 1.0L tax'
          ],
          de: [
            'Kräftiger 172 Nm Durchzug und flotte 11,1 s auf 100',
            'Häufig gut ausgestattet als Spirit oder GT-Line',
            '380-L-Kofferraum und viel Knieraum hinten',
            'Leichtfüßige Vorderachse mit Mehrlenker-Hinterachse',
            '6,0–6,8 L/100km Verbrauch und günstige 1.0L Steuer'
          ],
          ru: [
            'Бодрая тяга 172 Н·м и уверенный разгон 11,1 с',
            'Обычно богатое оснащение Spirit или GT-Line',
            'Багажник 380 л и просторный второй ряд',
            'Лёгкий передок с задней многорычажкой',
            'Расход 6,0–6,8 л/100 км и малый налог за 1.0 л'
          ]
        },
        notableNegatives: {
          en: [
            'Needs strict 10k km oil care to protect turbo',
            'Direct injection builds intake valve carbon over time',
            'Top-end 120 HP pulls softer above 130 km/h',
            'GT-Line 17" rims stiffen ride over poor tarmac',
            'Pricier used buy than 1.6 GDI equivalents'
          ],
          de: [
            'Verlangt strenge 10.000-km-Ölwechsel zum Laderschutz',
            'Direkteinspritzung neigt ab 100 Tkm zu Verkokung',
            'Über 130 km/h lässt der Durchzug merklich nach',
            'GT-Line 17-Zoll-Felgen rollen auf Kanten straffer ab',
            'Gebraucht spürbar teurer als vergleichbare 1.6 GDI'
          ],
          ru: [
            'Требует строгого интервала замены масла в 10 тыс. км',
            'Нагар на впускных клапанах прямого впрыска к 100 т. км',
            'После 130 км/ч динамика обгонов заметно стихает',
            'Диски 17" на GT-Line жёстче на ямах и стыках',
            'Стоит дороже на вторичке, чем атмосферный 1.6 GDI'
          ]
        },
        pillarScores: {
          performanceDynamics: 6.3,
          reliabilityQuality: 7.8,
          runningCostsTco: 7.8,
          comfortCabin: 7.7,
          spacePracticality: 7.0
        },
        specOverrides: {
          engineName: { en: '1.0L I3 T-GDI 120 Turbo', de: '1.0L Dreizylinder T-GDI 120 Turbo', ru: '1.0L R3 T-GDI 120 Турбо' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          sprint0100: '11.1 s',
          topSpeed: '190 km/h',
          peakTorque: '172 Nm @ 1,500–4,000 rpm',
          passingPunch: { en: 'Eager Mid-Range · Smooth 6-MT', de: 'Lebhafte Mitte · Sauberes 6-Gang', ru: 'Живая середина · Чёткая 6-МКПП' },
          realWorldFuel: '6.0–6.8 L/100km',
          tankRange: '53 L (~830 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@chain',
          serviceWear: '@tierLow',
          valueRetention: '@retMod',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['1.0L 120 HP High Output', '10k km Oil Interval Key'], de: ['1.0L 120 PS Ausbaustufe', '10-Tkm-Ölwechsel Pflicht'], ru: ['1.0L 120 л.с. турбо', 'Масло строго раз в 10 т. км'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.0L Kappa II T-GDI 120 Inline-3 Turbo', de: '1.0L Kappa II T-GDI 120 Dreizylinder-Turbo', ru: '1.0L Kappa II T-GDI 120 3-цил. турбо' } },
                  { k: 'engineCode', v: 'G3LC · 998 cc' },
                  { k: 'displacement', v: '998 cc · I3 Turbo' },
                  { k: 'output', v: { en: '88 kW (120 HP)', de: '88 kW (120 PS)', ru: '88 кВт (120 л.с.)' } }
                ],
                note: {
                  en: 'Higher-boost 120 HP tune of the facelift 1.0 T-GDI (paired exclusively with 6-MT); strong low-end response, sensitive to overdue oil.',
                  de: 'Kräftigere 120-PS-Variante des Facelift-1.0-T-GDI (nur mit 6-Gang); spritzig im Alltag, aber sensibel bei überzogenem Ölservice.',
                  ru: 'Старшая 120-сильная версия 1.0 T-GDI (только с 6-МКПП); живой подхват в городе, но требовательна к частому ТО.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Lively 120 HP 3-Cylinder Turbo — Prioritise Short Oil History & Healthy Boost',
                strengths: [
                  'Full 120 HP top-end makes motorway merges far cleaner than the 100 HP 1.0 or 1.4 CVVT.',
                  '2015+ facelift exclusive means newer chassis age, better cabin insulation, and Euro 6 compliance.'
                ],
                watchouts: [
                  'Higher boost than the 100 HP variant puts extra thermal load on oil, turbo wastegate, and spark plugs.',
                  'Direct injection collects intake valve carbon on pure city commuters over 100,000 km.'
                ],
                beforeYouBuy: [
                  'Check maintenance stamps for 10,000–12,000 km oil changes and fresh iridium spark plugs.',
                  'Listen for turbo wastegate rattle on lift-off and inspect coolant level for hidden seepage.',
                  'Pull cleanly in 4th gear from 50 km/h to confirm steady boost without misfire stutter.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km • 1–3 yrs', action: 'Strict 10,000 km full-synthetic oil & oil-filter service', cost: '€160–€230', ifIgnored: 'Thermal coking of turbo oil feed & rings', damageCost: '€1,500+' },
                  { tier: 'yellow', km: '45,000–90,000 km • 3–6 yrs', action: 'Replace iridium spark plugs, air filter & brake fluid', cost: '€230–€360', ifIgnored: 'Misfires under boost harm catalyst and injectors', damageCost: '€1,100–€1,800' },
                  { tier: 'orange', km: '90,000–135,000 km • 6–9 yrs', action: 'Intake valve carbon clean & turbo wastegate/hose check', cost: '€380–€680', ifIgnored: 'Rough cold idle & boost limp mode', damageCost: '€1,200–€2,100' },
                  { tier: 'orange', km: '135,000–175,000 km • 9–11 yrs', action: 'Manual clutch kit, water pump & drive belt replacement', cost: '€640–€1,020', ifIgnored: 'Clutch slip or coolant pump failure', damageCost: '€1,500–€2,400' },
                  { tier: 'red', km: '175,000–215,000 km • 11–13 yrs', action: 'Timing chain tensioner check & turbo cartridge overhaul', cost: '€880–€1,600', ifIgnored: 'Turbo oil seal leak or chain stretch', damageCost: '€2,600–€4,200' },
                  { tier: 'orange', km: '215,000–250,000+ km • 13–15+ yrs', action: 'Engine mounts, HPFP & cooling radiator hoses', cost: '€540–€900', ifIgnored: 'Cabin vibration & brittle hose rupture', damageCost: '€1,400–€2,200' }
                ]
              },
              de: {
                headline: 'Lebhafter 120-PS-Dreizylinder ab Facelift 2015 — Kurze Ölintervalle entscheidend',
                strengths: [
                  '120 PS sorgen beim Einfädeln und Überholen für spürbar mehr Reserve als 100-PS-Basisbenziner.',
                  'Ausschließlich im gepflegteren 2015+-Facelift mit besserer Dämmung und sauberem Euro 6 erhältlich.'
                ],
                watchouts: [
                  'Höherer Ladedruck belastet Motoröl, Zündkerzen und Turbolader-Gestänge stärker als beim 100-PS-Bruder.',
                  'Direkteinspritzung lagert bei reinem Stadtverkehr über 100.000 km Ölkohle an den Einlassventilen ab.'
                ],
                beforeYouBuy: [
                  'Wartungshistorie auf kurze 10.000–12.000-km-Ölwechsel und frische Iridium-Kerzen prüfen.',
                  'Beim Abtouren auf Rasseln am Turbolader-Gestänge sowie auf sauberen Kühlmittelstand achten.',
                  'Im 4. Gang ab 50 km/h durchbeschleunigen — Ruckler weisen oft auf Zündkerzen oder Spulen hin.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km • 1–3 J.', action: 'Strikter 10.000-km-Ölwechsel (Vollsynthetik)', cost: '160–230 €', ifIgnored: 'Ölkohle an Turbolager & Kolbenringen', damageCost: '1.500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km • 3–6 J.', action: 'Iridium-Zündkerzen, Luftfilter & Bremsflüssigkeit', cost: '230–360 €', ifIgnored: 'Aussetzer unter Last schädigen Kat & Injektoren', damageCost: '1.100–1.800 €' },
                  { tier: 'orange', km: '90.000–135.000 km • 6–9 J.', action: 'Einlassventile reinigen & Wastegate-Gestänge prüfen', cost: '380–680 €', ifIgnored: 'Rauer Kaltlauf & Ladedruck-Notlauf', damageCost: '1.200–2.100 €' },
                  { tier: 'orange', km: '135.000–175.000 km • 9–11 J.', action: 'Kupplung, Wasserpumpe & Keilrippenriemen', cost: '640–1.020 €', ifIgnored: 'Kupplungsschlupf oder Überhitzung', damageCost: '1.500–2.400 €' },
                  { tier: 'red', km: '175.000–215.000 km • 11–13 J.', action: 'Steuerketten-Check & Turbolader-Revision', cost: '880–1.600 €', ifIgnored: 'Turboladerschaden oder Kettenlängung', damageCost: '2.600–4.200 €' },
                  { tier: 'orange', km: '215.000–250.000+ km • 13–15+ J.', action: 'Motorlager, Hochdruckpumpe & Kühlschläuche', cost: '540–900 €', ifIgnored: 'Starke Vibrationen & poröse Schläuche', damageCost: '1.400–2.200 €' }
                ]
              },
              ru: {
                headline: 'Резвый 120-сильный турбо-мотор 2015+ — важна частая замена масла',
                strengths: [
                  '120 л.с. заметно увереннее на обгонах и выездах на трассу, чем младшие 100-сильные версии.',
                  'Выпускался только после рестайлинга 2015+ с лучшей шумоизоляцией и экологическим классом Euro 6.'
                ],
                watchouts: [
                  'Повышенное давление наддува требовательнее к свежести масла, свечей и ресурсу актуатора турбины.',
                  'При исключительно городской эксплуатации к 100 тыс. км накапливается нагар на впуске.'
                ],
                beforeYouBuy: [
                  'Проверьте чеки на смену масла каждые 10–12 тыс. км и регулярную замену иридиевых свечей.',
                  'Прислушайтесь к звону тяги турбины на сбросе газа и оцените чистоту антифриза в бачке.',
                  'Плавно разгонитесь на 4-й передаче с 50 км/ч — подёргивания выдают свечи, катушки или нагар.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км • 1–3 г.', action: 'Синтетика строго каждые 10 тыс. км', cost: '€160–€230', ifIgnored: 'Кокс в трубках турбины и на кольцах', damageCost: '€1 500+' },
                  { tier: 'yellow', km: '45–90 тыс. км • 3–6 лет', action: 'Иридиевые свечи, фильтр и тормозная жидкость', cost: '€230–€360', ifIgnored: 'Пропуски вредят форсункам и катализатору', damageCost: '€1 100–€1 800' },
                  { tier: 'orange', km: '90–135 тыс. км • 6–9 лет', action: 'Чистка впуска и проверка актуатора турбины', cost: '€380–€680', ifIgnored: 'Троение на холодную и аварийный режим', damageCost: '€1 200–€2 100' },
                  { tier: 'orange', km: '135–175 тыс. км • 9–11 лет', action: 'Сцепление, помпа и приводной ремень', cost: '€640–€1 020', ifIgnored: 'Пробуксовка сцепления или перегрев', damageCost: '€1 500–€2 400' },
                  { tier: 'red', km: '175–215 тыс. км • 11–13 лет', action: 'Ревизия цепи ГРМ и картриджа турбины', cost: '€880–€1 600', ifIgnored: 'Поломка турбины или растяжение цепи', damageCost: '€2 600–€4 200' },
                  { tier: 'orange', km: '215–250+ тыс. км • 13–15+ лет', action: 'Подушки мотора, ТНВД и патрубки охлаждения', cost: '€540–€900', ifIgnored: 'Сильные вибрации и разрыв шлангов', damageCost: '€1 400–€2 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['6-MT Only (Single-Mass)', 'Crisp Everyday Shifts'], de: ['Nur 6-Gang (Ohne ZMS)', 'Leichte Schaltbarkeit'], ru: ['Только 6-МКПП (без ДММ)', 'Чёткие ходы рычага'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['2015+ Facelift Build', 'Check Rear Camber Bolts'], de: ['Facelift-Baujahr 2015+', 'Achsbolzen hinten prüfen'], ru: ['Кузов рестайлинга 2015+', 'Проверить задние болты'] } },
          electronicsReliability: { score: 8.0, badges: { en: ['Euro 6 Electronics', '2016+ CarPlay Option'], de: ['Euro-6-Elektronik', 'Ab 2016 CarPlay-Option'], ru: ['Электроника Euro 6', 'Опц. CarPlay с 2016+'] } },
          rideNoiseComfort: { score: 7.5, badges: { en: ['Quieter 2015+ Damping', 'Watch Firm 17" Rims'], de: ['Leises Facelift 2015+', '17"-Räder etwas straffer'], ru: ['Тихий рестайлинг 2015+', 'Жёстче на дисках 17"'] } },
          interiorQualityFeatures: { score: 7.7, badges: { en: ['Often Spirit / GT-Line', 'Heated Wheel & Camera'], de: ['Meist Spirit / GT-Line', 'Lenkradheizung & Kamera'], ru: ['Часто Spirit / GT-Line', 'Подогрев руля и камера'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.3 m Turn Circle', 'Usually Fitted w/ Camera'], de: ['10,3 m Wendekreis', 'Meist mit Rückfahrkamera'], ru: ['Разворот 10,3 м', 'Обычно с камерой'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Optional BSD / RCTA'], de: ['5★ Euro NCAP', 'Optional Totwinkelwarner'], ru: ['5★ Euro NCAP', 'Опц. слепые зоны'] } },
          passengerSpaceErgonomics: { score: 7.5, badges: { en: ['2,650 mm Wheelbase', 'Adult Rear Space'], de: ['2.650 mm Radstand', 'Guter Fondplatz'], ru: ['База 2 650 мм', 'Просторный 2-й ряд'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['380–1,318 L Boot', 'Dual-Floor Storage'], de: ['380–1.318 L Kofferraum', 'Gepäckfachboden'], ru: ['Багажник 380–1 318 л', 'Органайзер в полу'] } },
          payloadTowing: { score: 6.9, badges: { en: ['500 kg Payload', '1,200 kg Braked'], de: ['500 kg Zuladung', '1.200 kg Zuglast'], ru: ['Нагрузка 500 кг', 'Прицеп 1 200 кг'] } },
          accelerationOvertaking: { score: 5.3, badges: { en: ['11.1 s 0–100 km/h', '190 km/h Top Speed'], de: ['11,1 s 0–100 km/h', '190 km/h Spitze'], ru: ['11,1 с 0–100 км/ч', '190 км/ч макс.'] } },
          midRangeTorquePassing: { score: 5.5, badges: { en: ['172 Nm @ 1,500', 'Quick Town Response'], de: ['172 Nm @ 1.500', 'Wacher Stadt-Antritt'], ru: ['172 Н·м @ 1 500', 'Быстрый отклик с низов'] } },
          handlingAgility: { score: 7.4, badges: { en: ['Light Front Weight', 'Plant-Footed Multi-Link'], de: ['Leichte Vorderachse', 'Sichere Mehrlenker-HA'], ru: ['Лёгкий передок', 'Многорычажка сзади'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['~35.6 m 100–0', '4× Disc Brakes'], de: ['~35,6 m 100–0', '4× Scheibenbremsen'], ru: ['~35,6 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.8 L/100km', '53 L (~830 km)'], de: ['6,0–6,8 L/100km', '53 L (~830 km)'], ru: ['6,0–6,8 л/100 км', 'Бак 53 л (~830 км)'] } },
          taxInsuranceNorm: { score: 8.9, badges: { en: ['Euro 6 Petrol', 'Low 1.0L Tax & Ins.'], de: ['Euro 6 Benziner', 'Kleine 1.0-Steuer'], ru: ['Euro 6 Бензин', 'Низкий налог 1.0'] } },
          maintenanceRepairCosts: {
            score: 8.0,
            badges: { en: ['Small 1.0L Wear Parts', '10k Oil Keeps Costs Low'], de: ['Günstige Verschleißteile', '10-Tkm-Service schützt'], ru: ['Доступные запчасти', 'Частое масло бережёт узел'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 10,000 km / 1 yr', de: 'Alle 10.000 km / 1 J.', ru: 'Каждые 10 тыс. км / 1 год' }, action: { en: 'Full-synthetic oil change to protect 120 HP turbo', de: 'Vollsynthetik-Ölwechsel für den 120-PS-Turbolader', ru: 'Замена синтетического масла для турбины 120 л.с.' }, cost: '€160–€230' },
                { when: { en: 'Every 45,000–60,000 km', de: 'Alle 45.000–60.000 km', ru: 'Каждые 45–60 тыс. км' }, action: { en: 'Iridium spark plugs & air filter replacement', de: 'Iridium-Zündkerzen & Luftfilter erneuern', ru: 'Замена иридиевых свечей и воздушного фильтра' }, cost: '€160–€250' }
              ],
              critical: [
                { when: { en: '90,000–145,000 km', de: '90.000–145.000 km', ru: '90–145 тыс. км' }, action: { en: 'GDI intake valve clean & turbo wastegate repair', de: 'Einlassventile reinigen & Lader-Gestänge instandsetzen', ru: 'Чистка впускных клапанов и ревизия вестгейта' }, cost: '€380–€720', risk: { en: 'Misfires under boost or wastegate rattle', de: 'Aussetzer unter Last oder Gestänge-Klappern', ru: 'Пропуски под наддувом или звон тяги' }, damage: '€1,400–€2,500' },
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Steering column flex coupler & rear alignment bolts', de: 'Lenksäulengummi & hintere Exzenterschrauben', ru: 'Муфта ЭУР и задние развальные болты' }, cost: '€260–€480', risk: { en: 'Steering knock & inner rear tyre wear', de: 'Lenkklacken & schiefer Hinterreifenabrieb', ru: 'Стук в руле и износ задних шин' }, damage: '€650–€1,000' }
              ]
            }
          },
          depreciationResale: { score: 7.2, badges: { en: ['Sought-After 120 HP', 'Clean Facelift Resale'], de: ['Gefragte 120-PS-Stufe', 'Solider Facelift-Wert'], ru: ['Популярная 120 л.с.', 'Хорошая ликвидность'] } }
        }
      },
      {
        id: '1.6-gdi',
        engineRef: 'hmg-1.6-gdi-135',
        defaultGearboxId: '6-mt-sc',
        gearboxes: [
          { id: '6-mt-sc', isDefault: true },
          {
            id: '6-dct',
            estUsedPrice: '€9,600',
            specOverrides: {
              sprint0100: '10.8 s',
              topSpeed: '195 km/h',
              realWorldFuel: '6.8–7.6 L/100km',
              tankRange: '53 L (~735 km)',
              towingBraked: '1,300 kg'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.6, badges: { en: ['10.8 s 0–100 km/h', '195 km/h Top'], de: ['10,8 s 0–100 km/h', '195 km/h Spitze'], ru: ['10,8 с 0–100 км/ч', '195 км/ч макс.'] } },
              payloadTowing: { score: 7.1, badges: { en: ['500 kg Payload', '1,300 kg Braked (DCT)'], de: ['500 kg Zuladung', '1.300 kg Zuglast (DKG)'], ru: ['Нагрузка 500 кг', 'Прицеп 1 300 кг (DCT)'] } },
              efficiencyFuel: { score: 6.4, badges: { en: ['6.8–7.6 L/100km', '53 L (~735 km)'], de: ['6,8–7,6 L/100km', '53 L (~735 km)'], ru: ['6,8–7,6 л/100 км', 'Бак 53 л (~735 км)'] } }
            }
          }
        ],
        buyerFitGroup: 'na-petrol',
        dossierGroup: 'jd-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 135,
        drivetrain: 'FWD',
        fullName: '2015 Kia Cee’d 1.6 GDI',
        engineBadge: '1.6L GDI • 135 HP',
        engineSubLabel: {
          en: '1.6L Direct-Injection Chain (06/2012–05/2018) • 6-MT • 165 Nm',
          de: '1.6L GDI Ketten-Saugmotor (06/2012–05/2018) • 6-Gang • 165 Nm',
          ru: '1.6L GDI цепной атмосферник (06/2012–05/2018) • 6-МКПП • 165 Н·м'
        },
        rarityLabel: { en: 'PETROL SWEET SPOT', de: 'BENZIN-EMPFEHLUNG', ru: 'ОПТИМАЛЬНЫЙ БЕНЗИН' },
        originalMsrp: { en: '€18,890 New', de: '18.890 € Neu', ru: '€18 890 новый' },
        estUsedPrice: '€8,800',
        perkLabel: { en: 'No Turbo / DPF • 9.9 s Sprint • Strong Spirit/Platinum Kit', de: 'Ohne Turbo/DPF • 9,9 s Sprint • Starke Ausstattung', ru: 'Без турбо и DPF • 9,9 с до 100 • Богатые опции' },
        remarkablePositives: {
          en: [
            'Simple chain-driven 1.6L without turbo or DPF',
            'Lightest 9.9 s 0–100 pace with crisp 6-MT',
            '380 L hatch boot and 1,400 kg towing cap',
            'Balanced multi-link chassis and Spirit equipment',
            'Strong resale demand and predictable upkeep bills'
          ],
          de: [
            'Robuster 1.6L Ketten-Sauger ohne Turbo oder DPF',
            'Flotte 9,9 s auf 100 km/h mit knackiger 6-Gang-Box',
            '380-L-Kofferraum und solide 1.400 kg Anhängelast',
            'Ausgewogene Mehrlenker-Achse und gute Ausstattung',
            'Hohe Nachfrage als langlebiger Gebraucht-Benziner'
          ],
          ru: [
            'Надёжный цепной 1.6L без турбины и DPF',
            'Живой разгон 9,9 с до 100 км/ч с чёткой 6-МКПП',
            'Багажник 380 л и прицеп до 1 400 кг',
            'Сбалансированная многорычажка и богатое оснащение',
            'Высокий спрос на вторичке и понятный сервис'
          ]
        },
        notableNegatives: {
          en: [
            'Inspect close-coupled catalyst ceramic past 120k km',
            'Optional 6-speed dry DCT wears in heavy traffic',
            '165 Nm needs downshifts on motorway climbs',
            'Direct injection collects intake carbon over time',
            '6.4–7.2 L/100km thirstier than 1.6 CRDi diesels'
          ],
          de: [
            'Krümmer-Katalysator ab 120.000 km per Kamera prüfen',
            'Optionales 6-Gang Trocken-DKG nicht für Dauerstau',
            '165 Nm brauchen am Berg spürbar Drehzahl',
            'Einlassventile können über 100 Tkm leicht verkoken',
            'Mit 6,4–7,2 L/100km durstiger als die CRDi-Diesel'
          ],
          ru: [
            'После 120 тыс. км обязателен осмотр катализатора',
            'Опциональный сухой робот 6-DCT боится плотных пробок',
            '165 Н·м требуют понижения передачи на подъёмах',
            'Прямой впрыск со временем даёт нагар на клапанах',
            'Расход 6,4–7,2 л/100 км выше дизельных 1.6 CRDi'
          ]
        },
        pillarScores: {
          performanceDynamics: 6.3,
          reliabilityQuality: 8.1,
          runningCostsTco: 8.0,
          comfortCabin: 7.7,
          spacePracticality: 7.1
        },
        specOverrides: {
          engineName: { en: '1.6L I4 GDI Petrol (Chain)', de: '1.6L Reihenvierzylinder GDI (Kette)', ru: '1.6L R4 GDI Бензин (Цепь)' },
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,400 kg',
          sprint0100: '9.9 s',
          topSpeed: '195 km/h',
          realWorldFuel: '6.4–7.2 L/100km',
          tankRange: '53 L (~780 km)',
          euroNorm: 'Euro 5 / Euro 6',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLow',
          valueRetention: '@retHigh',
          resaleDemand: '@demFast'
        },
        subStats: {
          transmissionDriveline: { score: 8.4, badges: { en: ['Crisp 6-MT (No DMF)', 'Optional 6-DCT Exists'], de: ['Leichtes 6-Gang-Getriebe', 'Optional mit 6-DKG'], ru: ['Чёткая 6-МКПП без ДММ', 'Бывает с роботом 6-DCT'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Shell', 'Check Tailgate & Rear Bolts'], de: ['Verzinkte Karosserie', 'Heckklappe & Achsbolzen prüfen'], ru: ['Оцинкованный кузов', 'Осмотр багажника и болтов'] } },
          electronicsReliability: { score: 8.3, badges: { en: ['Proven Electronics', 'Check Steering Coupler'], de: ['Zuverlässige Elektrik', 'Lenkkupplung testen'], ru: ['Надёжная электрика', 'Проверить муфту руля'] } },
          rideNoiseComfort: { score: 7.5, badges: { en: ['Refined Multi-Link Ride', 'Quieter 2015+ Cabin'], de: ['Ruhiger Mehrlenker-Komfort', 'Leiseres Facelift 2015+'], ru: ['Мягкая многорычажка', 'Тихий рестайлинг 2015+'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Often Vision / Spirit Kit', 'Physical Dials & Heated Wheel'], de: ['Oft Vision / Spirit', 'Echte Regler & Lenkradheizung'], ru: ['Часто Vision / Spirit', 'Кнопки и подогрев руля'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.3 m Turn Circle', 'Thick C-Pillars'], de: ['10,3 m Wendekreis', 'Breite C-Säulen'], ru: ['Разворот 10,3 м', 'Широкие стойки сзади'] } },
          safetyProtection: { score: 7.9, badges: { en: ['5★ Euro NCAP', '6 Airbags + ESC + VSM'], de: ['5★ Euro NCAP', '6 Airbags + ESP + VSM'], ru: ['5★ Euro NCAP', '6 подушек + ESP + VSM'] } },
          passengerSpaceErgonomics: { score: 7.5, badges: { en: ['2,650 mm Wheelbase', 'Low Center Tunnel'], de: ['2.650 mm Radstand', 'Flacher Mitteltunnel'], ru: ['База 2 650 мм', 'Ровный пол сзади'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['380–1,318 L Boot', 'Organizer Floor Tray'], de: ['380–1.318 L Kofferraum', 'Staufachboden'], ru: ['Багажник 380–1 318 л', 'Ниши под полом'] } },
          payloadTowing: { score: 7.3, badges: { en: ['500 kg Payload', '1,400 kg Braked (6-MT)'], de: ['500 kg Zuladung', '1.400 kg Zuglast (6-MT)'], ru: ['Нагрузка 500 кг', 'Прицеп 1 400 кг (6-МКПП)'] } },
          accelerationOvertaking: { score: 6.1, badges: { en: ['9.9 s 0–100 km/h', '195 km/h Top Speed'], de: ['9,9 s 0–100 km/h', '195 km/h Spitze'], ru: ['9,9 с 0–100 км/ч', '195 км/ч макс.'] } },
          handlingAgility: { score: 7.5, badges: { en: ['Balanced Petrol Weight', 'Multi-Link Stability'], de: ['Ausgewogene Balance', 'Stabile Mehrlenker-HA'], ru: ['Лёгкий сбаланс. передок', 'Многорычажка сзади'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['~35.6 m 100–0', '4× Disc Brakes'], de: ['~35,6 m 100–0', '4× Scheibenbremsen'], ru: ['~35,6 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 6.8, badges: { en: ['6.4–7.2 L/100km', '53 L (~780 km)'], de: ['6,4–7,2 L/100km', '53 L (~780 km)'], ru: ['6,4–7,2 л/100 км', 'Бак 53 л (~780 км)'] } },
          taxInsuranceNorm: { score: 8.3, badges: { en: ['Euro 5 / Euro 6', 'Fair 1.6L Insurance'], de: ['Euro 5 / Euro 6', 'Faire 1.6L-Einstufung'], ru: ['Euro 5 / Euro 6', 'Умеренный налог 1.6'] } },
          maintenanceRepairCosts: {
            score: 8.3,
            badges: { en: ['No Turbo / DPF / DMF', 'Inexpensive Service Parts'], de: ['Kein Turbo / DPF / ZMS', 'Günstige Wartungskosten'], ru: ['Нет турбины, DPF и ДММ', 'Недорогие запчасти'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 60,000 km', de: 'Alle 60.000 km', ru: 'Каждые 60 000 км' }, action: { en: 'Replace iridium spark plugs & inspect 6-MT oil', de: 'Iridium-Zündkerzen wechseln & Getriebeöl prüfen', ru: 'Замена иридиевых свечей и проверка масла МКПП' }, cost: '€150–€230' },
                { when: { en: 'Every 90,000–120,000 km', de: 'Alle 90.000–120.000 km', ru: 'Каждые 90–120 тыс. км' }, action: { en: 'Coolant flush, serpentine belt & brake fluid change', de: 'Kühlmittel, Keilrippenriemen & Bremsflüssigkeit', ru: 'Замена антифриза, приводного ремня и тормозной жидкости' }, cost: '€210–€330' }
              ],
              critical: [
                { when: { en: '110,000–170,000 km', de: '110.000–170.000 km', ru: '110–170 тыс. км' }, action: { en: 'Close-coupled catalytic converter inspection / swap', de: 'Krümmer-Katalysator endoskopieren / tauschen', ru: 'Эндоскопия / замена катализатора' }, cost: '€480–€850', risk: { en: 'Crumbling ceramic dust causes severe cylinder scoring', de: 'Zerfallende Keramik zerkratzt die Zylinderwände', ru: 'Пыль керамики вызывает задиры в цилиндрах' }, damage: '€2,600–€4,200' },
                { when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' }, action: { en: 'GDI intake valve clean & rear multi-link alignment bolts', de: 'GDI-Einlassventile reinigen & Hinterachs-Bolzen lösen', ru: 'Чистка впускных клапанов GDI и ревизия задних болтов' }, cost: '€340–€580', risk: { en: 'Cold misfires and uneven rear tyre wear', de: 'Kaltlauf-Ruckeln und einseitiger Reifenverschleiß', ru: 'Троение на холодную и износ задних шин' }, damage: '€850–€1,400' }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: { en: ['Top Petrol Demand', 'Strong Value Retention'], de: ['Gefragter Benziner', 'Hoher Restwert'], ru: ['Высокий спрос на б/у', 'Отличная ликвидность'] } }
        }
      },
      {
        id: '1.4-crdi',
        defaultGearboxId: '6-mt-sc',
        gearboxes: [{ id: '6-mt-sc', isDefault: true }],
        buyerFitGroup: 'diesel',
        dossierGroup: 'jd-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 90,
        drivetrain: 'FWD',
        fullName: '2015 Kia Cee’d 1.4 CRDi',
        engineBadge: '1.4L CRDi • 90 HP',
        engineSubLabel: {
          en: '1.4L Chain Diesel (06/2012–05/2018) • 6-MT • 240 Nm',
          de: '1.4L Ketten-Diesel (06/2012–05/2018) • 6-Gang • 240 Nm',
          ru: '1.4L цепной дизель (06/2012–05/2018) • 6-МКПП • 240 Н·м'
        },
        rarityLabel: { en: 'FRUGAL COMMUTER', de: 'SPAR-DIESEL', ru: 'ЭКОНОМНЫЙ ДИЗЕЛЬ' },
        originalMsrp: { en: '€17,890 New', de: '17.890 € Neu', ru: '€17 890 новый' },
        estUsedPrice: '€7,400',
        perkLabel: { en: '4.5–5.3 L/100km • No Dual-Mass Flywheel • 1,080 km Range', de: '4,5–5,3 L/100km • Ohne ZMS • 1.080 km Reichweite', ru: '4,5–5,3 л/100 км • Без ДММ • Запас 1 080 км' },
        remarkablePositives: {
          en: [
            'Ultra-frugal 4.5–5.3 L/100km & ~1,080 km range',
            'Simple single-mass clutch avoids costly DMF swaps',
            'Durable chain-driven U2 diesel block & 240 Nm',
            '380 L boot and multi-link rear comfort',
            'Cheap annual diesel tax vs larger 2.0L diesels'
          ],
          de: [
            'Extrem sparsame 4,5–5,3 L/100km & ~1.080 km Reichweite',
            'Schlichtes Einmassenschwungrad ohne teures ZMS',
            'Solider U2-Ketten-Diesel mit guten 240 Nm',
            '380-L-Kofferraum und komfortable Mehrlenker-Achse',
            'Günstigere 1.4-L-Steuer als bei 2.0-L-Dieseln'
          ],
          ru: [
            'Скромнейший расход 4,5–5,3 л/100 км и запас 1 080 км',
            'Одномассовый маховик избавляет от дорогой замены ДММ',
            'Надёжный цепной дизель серии U2 и 240 Н·м тяги',
            'Багажник 380 л и мягкая задняя многорычажка',
            'Более низкий налог, чем у дизелей 1.6 и 2.0 л'
          ]
        },
        notableNegatives: {
          en: [
            'Slow 12.8 s 0–100 and 173 km/h top speed',
            'DPF and EGR hate short low-speed urban trips',
            'Audible diesel clatter and single-mass vibration',
            'Often sold in basic fleet trims without nav/camera',
            '1.6 CRDi 110/136 feels much stronger on motorways'
          ],
          de: [
            'Gemächliche 12,8 s auf 100 und 173 km/h Spitze',
            'DPF und AGR mögen keine reinen Kurzstrecken',
            'Hörbares Nageln und mehr Vibration ohne ZMS',
            'Oft in schlichter Basis- oder Flotten-Ausstattung',
            '1.6 CRDi fährt auf der Autobahn spürbar souveräner'
          ],
          ru: [
            'Неспешный разгон 12,8 с и максималка 173 км/ч',
            'DPF и клапан EGR страдают от коротких поездок',
            'Заметнее дизельный шум и вибрации без ДММ',
            'Часто попадаются в бедных базовых комплектациях',
            'На трассе заметно уступает 1.6 CRDi 110/136 л.с.'
          ]
        },
        pillarScores: {
          performanceDynamics: 6.1,
          reliabilityQuality: 8.1,
          runningCostsTco: 7.9,
          comfortCabin: 7.5,
          spacePracticality: 7.1
        },
        specOverrides: {
          engineName: { en: '1.4L I4 CRDi Diesel (Chain)', de: '1.4L Reihenvierzylinder Diesel (Kette)', ru: '1.4L R4 CRDi Дизель (Цепь)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,300 kg',
          sprint0100: '12.8 s',
          topSpeed: '173 km/h',
          peakTorque: '240 Nm @ 1,500–2,500 rpm',
          passingPunch: { en: '240 Nm Low Down · Short Breath', de: '240 Nm unten · Oben zäh', ru: '240 Н·м внизу · Слабый верх' },
          realWorldFuel: '4.5–5.3 L/100km',
          tankRange: '53 L (~1,080 km)',
          euroNorm: 'Euro 5 / Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod',
          valueRetention: '@retMod',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['Tough U2 Chain Diesel', 'No Dual-Mass Flywheel'], de: ['Robuster U2-Kettendiesel', 'Ohne ZMS'], ru: ['Крепкий цепной U2', 'Без двухмасс. маховика'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L U2 CRDi Inline-4 Diesel', de: '1.4L U2 CRDi Reihenvierzylinder Diesel', ru: '1.4L U2 CRDi R4 Дизель' } },
                  { k: 'engineCode', v: 'D4FC (U2) · 1,396 cc' },
                  { k: 'displacement', v: '1,396 cc · I4 Common-Rail' },
                  { k: 'output', v: { en: '66 kW (90 HP)', de: '66 kW (90 PS)', ru: '66 кВт (90 л.с.)' } }
                ],
                note: {
                  en: 'Proven chain-driven U2 diesel with single-mass flywheel; built for economical steady cruising rather than hard acceleration.',
                  de: 'Bewährter Ketten-Diesel mit Einmassenschwungrad; ausgelegt auf sparsames Pendeln statt hohe Autobahngeschwindigkeiten.',
                  ru: 'Простой и надёжный цепной дизель U2 с одномассовым маховиком; создан для экономичной езды, а не гонок.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Frugal 1.4 CRDi Without Dual-Mass Flywheel — Keep DPF & EGR Moving',
                strengths: [
                  'Single-mass flywheel eliminates €800–€1,200 DMF replacements common on larger diesels.',
                  'Timing chain and sturdy iron-block U2 bottom end comfortably exceed 300,000 km with clean oil.'
                ],
                watchouts: [
                  'Short urban hops clog the DPF soot filter and carbon up the EGR valve quickly.',
                  'Check glow plugs and fuel-filter water trap before winter — weak glow plugs block DPF regeneration.'
                ],
                beforeYouBuy: [
                  'Start from cold and confirm immediate clean firing with zero white/blue exhaust smoke or rough stumble.',
                  'Check oil dipstick level isn’t rising above Full (a sign of failed, repeated DPF regenerations diluting oil).',
                  'Inspect turbo intercooler hoses for oily splits and verify clean acceleration up to 3,500 rpm.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km • 1–3 yrs', action: '12,000–15,000 km oil service & fuel-filter water drain', cost: '€170–€250', ifIgnored: 'Water harms high-pressure diesel pump', damageCost: '€1,600+' },
                  { tier: 'yellow', km: '50,000–100,000 km • 4–7 yrs', action: 'Diesel fuel filter, glow plugs & EGR passage inspection', cost: '€240–€390', ifIgnored: 'Failed glow plugs prevent active DPF soot burn-off', damageCost: '€900–€1,600' },
                  { tier: 'orange', km: '100,000–145,000 km • 7–9 yrs', action: 'EGR cooler/valve clean & manual gearbox oil change', cost: '€340–€590', ifIgnored: 'Stuck EGR causes black smoke and limp mode', damageCost: '€1,100–€1,800' },
                  { tier: 'orange', km: '145,000–190,000 km • 9–12 yrs', action: 'Single-mass clutch kit, DPF ash wash & injector seals', cost: '€680–€1,150', ifIgnored: 'Blocked DPF strains turbocharger bearings', damageCost: '€1,800–€2,900' },
                  { tier: 'orange', km: '190,000–230,000 km • 12–14 yrs', action: 'Timing chain + tensioner inspection & alternator pulley', cost: '€580–€980', ifIgnored: 'Noisy chain slap or snapped belt', damageCost: '€2,200–€3,500' },
                  { tier: 'red', km: '230,000–250,000+ km • 14–16+ yrs', action: 'Injectors bench-test & VGT turbocharger reconditioning', cost: '€850–€1,500', ifIgnored: 'Over-fueling injector melts piston or ruins turbo', damageCost: '€2,800–€4,500' }
                ]
              },
              de: {
                headline: 'Sparsamer 1.4 CRDi ohne ZMS — Langstrecken schützen DPF und AGR',
                strengths: [
                  'Einmassenschwungrad spart den typischen 800–1.200 € Zweimassenschwungrad-Wechsel größerer Diesel.',
                  'Robuster U2-Graugussblock mit Steuerkette schafft bei sauberem Öl locker 300.000+ km.'
                ],
                watchouts: [
                  'Häufiger Stadtbetrieb verstopft Partikelfilter (DPF) und verkokt das AGR-Ventil spürbar schneller.',
                  'Defekte Glühkerzen verhindern die DPF-Regeneration und sorgen für steigenden Ölstand.'
                ],
                beforeYouBuy: [
                  'Kaltstart testen: Sofortiges Anspringen ohne weißen/blauen Rauch und ohne unruhiges Sägen.',
                  'Ölpeilstab auf Diesel-Verdünnung (Stand deutlich über Max-Markierung) prüfen.',
                  'Ladeluftschläuche auf Ölnebel oder Risse sowie gleichmäßigen Durchzug bis 3.500/min checken.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km • 1–3 J.', action: 'Ölwechsel max. 15 Tkm & Kraftstofffilter entwässern', cost: '170–250 €', ifIgnored: 'Wasser schädigt Hochdruckpumpe & Injektoren', damageCost: '1.600 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km • 4–7 J.', action: 'Dieselfilter, Glühkerzen & AGR-Trakt prüfen', cost: '240–390 €', ifIgnored: 'Defekte Glühkerzen stoppen DPF-Regeneration', damageCost: '900–1.600 €' },
                  { tier: 'orange', km: '100.000–145.000 km • 7–9 J.', action: 'AGR-Ventil reinigen & Schaltgetriebeöl wechseln', cost: '340–590 €', ifIgnored: 'Klemmendes AGR führt zu Ruß und Notlauf', damageCost: '1.100–1.800 €' },
                  { tier: 'orange', km: '145.000–190.000 km • 9–12 J.', action: 'Kupplung (ohne ZMS), DPF-Reinigung & Injektor-Dichtungen', cost: '680–1.150 €', ifIgnored: 'Voller DPF überlastet den Turbolader', damageCost: '1.800–2.900 €' },
                  { tier: 'orange', km: '190.000–230.000 km • 12–14 J.', action: 'Steuerkette prüfen & Generator-Freilauf ersetzen', cost: '580–980 €', ifIgnored: 'Klappernde Kette oder gerissener Riemen', damageCost: '2.200–3.500 €' },
                  { tier: 'red', km: '230.000–250.000+ km • 14–16+ J.', action: 'Injektoren prüfen & Turbolader-Lagerung überholen', cost: '850–1.500 €', ifIgnored: 'Tropfender Injektor verursacht Motorschaden', damageCost: '2.800–4.500 €' }
                ]
              },
              ru: {
                headline: 'Сверхэкономичный 1.4 CRDi без ДММ — берегите DPF и EGR трассой',
                strengths: [
                  'Одномассовый маховик избавляет от дорогостоящей замены ДММ (€800–1 200) на пробеге.',
                  'Чугунный блок серии U2 и цепь ГРМ легко проходят 300 000+ км при своевременной смене масла.'
                ],
                watchouts: [
                  'Короткие городские поездки быстро забивают сажевый фильтр (DPF) и клапан EGR.',
                  'Неисправные свечи накала срывают прожиг сажевого фильтра и вызывают разжижение масла соляркой.'
                ],
                beforeYouBuy: [
                  'На холодную мотор должен заводиться с пол-оборота без дыма и троения.',
                  'Проверьте щуп: уровень масла выше отметки Max предупреждает о попадании топлива при частых прожигах DPF.',
                  'Осмотрите патрубки интеркулера на следы масла и проверьте ровную тягу до 3 500 об/мин.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км • 1–3 г.', action: 'Масло каждые 12–15 тыс. км и слив воды из фильтра', cost: '€170–€250', ifIgnored: 'Вода убивает ТНВД и форсунки', damageCost: '€1 600+' },
                  { tier: 'yellow', km: '50–100 тыс. км • 4–7 лет', action: 'Топливный фильтр, свечи накала и чистка EGR', cost: '€240–€390', ifIgnored: 'Неработающие свечи блокируют прожиг DPF', damageCost: '€900–€1 600' },
                  { tier: 'orange', km: '100–145 тыс. км • 7–9 лет', action: 'Промывка узла EGR и замена масла 6-МКПП', cost: '€340–€590', ifIgnored: 'Заклинивший EGR переводит мотор в аварию', damageCost: '€1 100–€1 800' },
                  { tier: 'orange', km: '145–190 тыс. км • 9–12 лет', action: 'Сцепление, промывка DPF и шайбы форсунок', cost: '€680–€1 150', ifIgnored: 'Забитый DPF перегревает турбину', damageCost: '€1 800–€2 900' },
                  { tier: 'orange', km: '190–230 тыс. км • 12–14 лет', action: 'Контроль цепи ГРМ и обгонной муфты генератора', cost: '€580–€980', ifIgnored: 'Шум цепи или обрыв ремня', damageCost: '€2 200–€3 500' },
                  { tier: 'red', km: '230–250+ тыс. км • 14–16+ лет', action: 'Стенд форсунок и ревизия турбокомпрессора', cost: '€850–€1 500', ifIgnored: 'Льющая форсунка прожигает поршень', damageCost: '€2 800–€4 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['6-MT · Single-Mass Clutch', 'No Expensive DMF Bill'], de: ['6-Gang · Ohne ZMS', 'Kein ZMS-Verschleiß'], ru: ['6-МКПП · Без ДММ', 'Нет трат на маховик'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Shell', 'Watch Rear Alignment Bolts'], de: ['Verzinkter Aufbau', 'Hinterachs-Bolzen prüfen'], ru: ['Оцинкованный кузов', 'Смотреть болты сзади'] } },
          electronicsReliability: { score: 8.0, badges: { en: ['DPF/EGR Sensors', 'Check Steering Coupler'], de: ['DPF-/AGR-Sensoren', 'Lenkkupplung prüfen'], ru: ['Датчики DPF/EGR', 'Проверить муфту ЭУР'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Multi-Link Ride Poise', 'Diesel Idle Clatter'], de: ['Guter Abrollkomfort', 'Hörbares Diesel-Nageln'], ru: ['Комфортная подвеска', 'Заметный рокот дизеля'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Physical Controls', 'Often Entry Fleet Spec'], de: ['Echte Tasten', 'Oft Basis-Ausstattung'], ru: ['Удобные кнопки', 'Часто простая отделка'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.3 m Turn Circle', 'Thick C-Pillars'], de: ['10,3 m Wendekreis', 'Breite C-Säulen'], ru: ['Разворот 10,3 м', 'Широкие задние стойки'] } },
          safetyProtection: { score: 7.9, badges: { en: ['5★ Euro NCAP', '6 Airbags + ESC + VSM'], de: ['5★ Euro NCAP', '6 Airbags + ESP + VSM'], ru: ['5★ Euro NCAP', '6 подушек + ESP + VSM'] } },
          passengerSpaceErgonomics: { score: 7.5, badges: { en: ['2,650 mm Wheelbase', 'Adult Rear Room'], de: ['2.650 mm Radstand', 'Guter Fondplatz'], ru: ['База 2 650 мм', 'Просторный 2-й ряд'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['380–1,318 L Boot', 'Flat-Fold Rear Bench'], de: ['380–1.318 L Kofferraum', 'Ebene Ladefläche'], ru: ['Багажник 380–1 318 л', 'Ровный пол'] } },
          payloadTowing: { score: 7.1, badges: { en: ['500 kg Payload', '1,300 kg Braked'], de: ['500 kg Zuladung', '1.300 kg Zuglast'], ru: ['Нагрузка 500 кг', 'Прицеп 1 300 кг'] } },
          accelerationOvertaking: { score: 4.0, badges: { en: ['12.8 s 0–100 km/h', '173 km/h Top Speed'], de: ['12,8 s 0–100 km/h', '173 km/h Spitze'], ru: ['12,8 с 0–100 км/ч', '173 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.6, badges: { en: ['240 Nm @ 1,500', 'Torquey In Town'], de: ['240 Nm @ 1.500', 'Zugstark untenrum'], ru: ['240 Н·м @ 1 500', 'Уверенная тяга в городе'] } },
          handlingAgility: { score: 7.0, badges: { en: ['Safe Multi-Link Balance', 'Modest Tyre Grip'], de: ['Sichere Abstimmung', 'Schmalere Eco-Reifen'], ru: ['Стабильное шасси', 'Узкие эко-шины'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['~35.6 m 100–0', '4× Disc Brakes'], de: ['~35,6 m 100–0', '4× Scheibenbremsen'], ru: ['~35,6 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 8.7, badges: { en: ['4.5–5.3 L/100km', '53 L (~1,080 km)'], de: ['4,5–5,3 L/100km', '53 L (~1.080 km)'], ru: ['4,5–5,3 л/100 км', 'Бак 53 л (~1 080 км)'] } },
          taxInsuranceNorm: { score: 8.0, badges: { en: ['Euro 5 / Euro 6', 'Lowest Diesel Tax'], de: ['Euro 5 / Euro 6', 'Niedrigste Diesel-Steuer'], ru: ['Euro 5 / Euro 6', 'Малый дизель-налог'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['No DMF Replacement', 'Watch DPF & EGR Service'], de: ['Kein ZMS-Tausch', 'DPF & AGR im Blick'], ru: ['Нет трат на ДММ', 'Следить за DPF и EGR'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 30,000–45,000 km', de: 'Alle 30.000–45.000 km', ru: 'Каждые 30–45 тыс. км' }, action: { en: 'Replace diesel fuel filter & drain moisture trap', de: 'Kraftstofffilter wechseln & entwässern', ru: 'Замена топливного фильтра и слив воды' }, cost: '€90–€150' },
                { when: { en: 'Every 80,000–100,000 km', de: 'Alle 80.000–100.000 km', ru: 'Каждые 80–100 тыс. км' }, action: { en: 'Glow plugs, manual gear oil & EGR valve cleaning', de: 'Glühkerzen, Schaltgetriebeöl & AGR-Reinigung', ru: 'Свечи накала, масло 6-МКПП и чистка EGR' }, cost: '€260–€420' }
              ],
              critical: [
                { when: { en: '130,000–190,000 km', de: '130.000–190.000 km', ru: '130–190 тыс. км' }, action: { en: 'DPF ash cleaning & differential pressure sensor', de: 'Partikelfilter reinigen & Differenzdrucksensor', ru: 'Промывка сажевого фильтра и датчик давления' }, cost: '€380–€680', risk: { en: 'Clogged DPF triggers oil dilution and turbo overheat', de: 'Verstopfter DPF verursacht Ölverdünnung und Laderschaden', ru: 'Забитый DPF перегревает турбину и разжижает масло' }, damage: '€1,600–€2,600' },
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Steering column flex coupler & rear caliper overhaul', de: 'Lenkkupplung & hintere Bremssättel instandsetzen', ru: 'Замена муфты ЭУР и переборка задних суппортов' }, cost: '€240–€440', risk: { en: 'Steering knock and dragging rear brakes', de: 'Lenkspiel-Klacken und schleifende Handbremse', ru: 'Стук руля и закисание задних тормозов' }, damage: '€650–€1,100' }
              ]
            }
          },
          depreciationResale: { score: 7.0, badges: { en: ['Modest Used Demand', 'Overshadowed by 1.6 CRDi'], de: ['Solide Nachfrage', '1.6 CRDi gefragter'], ru: ['Спокойный спрос', 'Уступает спросом 1.6 CRDi'] } }
        }
      },
      {
        id: '1.6-crdi-110',
        defaultGearboxId: '6-mt-dmf',
        gearboxes: [{ id: '6-mt-dmf', isDefault: true }],
        buyerFitGroup: 'diesel',
        dossierGroup: 'jd-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 110,
        drivetrain: 'FWD',
        fullName: '2015 Kia Cee’d 1.6 CRDi (110)',
        engineBadge: '1.6L CRDi • 110 HP',
        engineSubLabel: {
          en: '1.6L Chain Diesel (06/2012–05/2018) • 6-MT • 280 Nm',
          de: '1.6L Ketten-Diesel (06/2012–05/2018) • 6-Gang • 280 Nm',
          ru: '1.6L цепной дизель (06/2012–05/2018) • 6-МКПП • 280 Н·м'
        },
        rarityLabel: { en: 'DIESEL ALL-ROUNDER', de: 'DIESEL-ALLROUNDER', ru: 'ТЯГОВИТЫЙ ДИЗЕЛЬ' },
        originalMsrp: { en: '€19,590 New', de: '19.590 € Neu', ru: '€19 590 новый' },
        estUsedPrice: '€8,100',
        perkLabel: { en: '4.6–5.4 L/100km • 280 Nm Surge • 1,500 kg Towing', de: '4,6–5,4 L/100km • 280 Nm Schub • 1.500 kg Zuglast', ru: '4,6–5,4 л/100 км • Тяга 280 Н·м • Прицеп 1 500 кг' },
        remarkablePositives: {
          en: [
            'Durable chain-driven U2 1.6 CRDi engine block',
            'Muscular 280 Nm mid-range torque for highway hills',
            '380 L boot and 1,500 kg braked towing cap',
            'Calm multi-link rear ride over motorway joints',
            '4.6–5.4 L/100km economy (~1,060 km range)'
          ],
          de: [
            'Langlebiger U2-1.6-CRDi-Kettenmotor mit guter Bilanz',
            'Souveräne 280 Nm Drehmoment für Autobahn-Steigungen',
            '380-L-Kofferraum und starke 1.500 kg Anhängelast',
            'Ruhige Mehrlenker-Hinterachse auf langen Etappen',
            '4,6–5,4 L/100km Verbrauch (~1.060 km Reichweite)'
          ],
          ru: [
            'Выносливый цепной дизель U2 1.6 CRDi',
            'Мощная тяга 280 Н·м для лёгких обгонов на трассе',
            'Багажник 380 л и буксировка до 1 500 кг',
            'Плавная задняя многорычажка на дальних маршрутах',
            'Расход 4,6–5,4 л/100 км и запас до 1 060 км'
          ]
        },
        notableNegatives: {
          en: [
            'Short city commutes clog DPF and EGR cooler',
            'Dual-mass flywheel wears past 160,000 km',
            'Earlier pre-FL Euro 5 examples face urban diesel bans',
            'Heavier diesel nose dulls tight cornering agility',
            '110 HP trails 136 HP version above 140 km/h'
          ],
          de: [
            'Kurzstrecken setzen DPF und AGR-Kühler zu',
            'Zweimassenschwungrad ab ca. 160.000 km fällig',
            'Frühe Euro-5-Versionen teils von Umweltzonen betroffen',
            'Schwererer Diesel-Vorderwagen in engen Kurven träger',
            'Ab 140 km/h etwas zäher als der 136-PS-Bruder'
          ],
          ru: [
            'Короткие поездки быстро засоряют DPF и клапан EGR',
            'Двухмассовый маховик обычно служит 160–200 тыс. км',
            'Дорестайлинговые версии с Euro 5 имеют эко-ограничения',
            'Тяжёлый дизель сильнее нагружает передние шины',
            'После 140 км/ч заметно уступает версии на 136 л.с.'
          ]
        },
        pillarScores: {
          performanceDynamics: 6.8,
          reliabilityQuality: 8.1,
          runningCostsTco: 7.9,
          comfortCabin: 7.6,
          spacePracticality: 7.1
        },
        specOverrides: {
          engineName: { en: '1.6L I4 CRDi 110 Diesel (Chain)', de: '1.6L Reihenvierzylinder CRDi 110 (Kette)', ru: '1.6L R4 CRDi 110 Дизель (Цепь)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '10.6 s',
          topSpeed: '188 km/h',
          peakTorque: '280 Nm @ 1,500–2,500 rpm',
          passingPunch: { en: 'Strong Mid-Range · Relaxed Cruise', de: 'Kräftiger Durchzug · Entspannt', ru: 'Мощная середина · Легко на трассе' },
          realWorldFuel: '4.6–5.4 L/100km',
          tankRange: '53 L (~1,060 km)',
          euroNorm: 'Euro 5 / Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod',
          valueRetention: '@retMod',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 8.3,
            badges: { en: ['Proven U2 1.6 Chain Diesel', 'Balanced Stress Output'], de: ['Bewährter U2 1.6 Ketten-Diesel', 'Wenig mechanischer Stress'], ru: ['Проверенный цепной 1.6 U2', 'Оптимальная нагрузка'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L U2 CRDi 110 Inline-4 Diesel', de: '1.6L U2 CRDi 110 Reihenvierzylinder Diesel', ru: '1.6L U2 CRDi 110 R4 Дизель' } },
                  { k: 'engineCode', v: 'D4FB (U2) · 1,582 cc' },
                  { k: 'displacement', v: '1,582 cc · I4 Common-Rail' },
                  { k: 'output', v: { en: '81 kW (110 HP)', de: '81 kW (110 PS)', ru: '81 кВт (110 л.с.)' } }
                ],
                note: {
                  en: 'Moderately stressed 110 HP tune of Kia’s proven 1.6 U2 chain diesel; 2015+ facelift raised torque from 260 to 280 Nm and added Euro 6 without AdBlue.',
                  de: 'Entspannt abgestimmter 110-PS-U2-Diesel mit Steuerkette; ab Facelift 2015 auf 280 Nm erstarkt und Euro 6 ohne AdBlue.',
                  ru: 'Сбалансированный цепной дизель U2 мощностью 110 л.с.; в рестайлинге 2015+ момент вырос до 280 Н·м и появился Euro 6 без AdBlue.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Understressed 110 HP 1.6 CRDi — Long-Life Motorway Cruiser Without AdBlue',
                strengths: [
                  'Lower thermal stress than 136 HP variants helps turbo, head gasket, and injectors reach 300,000+ km comfortably.',
                  'Zero AdBlue SCR pump/injector headaches even on 2015–2018 Euro 6 versions.'
                ],
                watchouts: [
                  'EGR valve soot and DPF ash build up on short low-speed commutes.',
                  'Clutch and dual-mass flywheel eventually wear past 160,000–200,000 km.'
                ],
                beforeYouBuy: [
                  'Listen at idle with clutch pedal in and out for dual-mass flywheel rattle.',
                  'Check for oily soot around EGR valve, turbocharger intake pipe, and copper injector washers.',
                  'Verify motorway cruising stability and clean pulling power from 1,600 rpm in 4th gear without limp-mode warnings.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km • 1–3 yrs', action: '15,000 km ACEA C3 low-ash oil & fuel filter water drain', cost: '€180–€260', ifIgnored: 'Water or soot degrades injectors early', damageCost: '€1,600+' },
                  { tier: 'yellow', km: '50,000–100,000 km • 4–7 yrs', action: 'Diesel fuel filter, glow plugs & serpentine belt check', cost: '€240–€390', ifIgnored: 'Failed glow plugs stall active DPF regeneration', damageCost: '€950–€1,700' },
                  { tier: 'orange', km: '100,000–145,000 km • 7–9 yrs', action: 'EGR cooler/valve clean & injector copper seal check', cost: '€360–€620', ifIgnored: 'Coked EGR or blow-by turns oil into sludge', damageCost: '€1,400–€2,300' },
                  { tier: 'orange', km: '145,000–190,000 km • 9–12 yrs', action: 'Clutch + dual-mass flywheel & DPF ash wash', cost: '€950–€1,550', ifIgnored: 'DMF rattle or turbo backpressure overload', damageCost: '€2,100–€3,200' },
                  { tier: 'orange', km: '190,000–230,000 km • 12–14 yrs', action: 'Timing chain tensioner check & alternator pulley', cost: '€620–€1,050', ifIgnored: 'Chain rattle or shredded auxiliary belt', damageCost: '€2,400–€3,800' },
                  { tier: 'red', km: '230,000–250,000+ km • 14–16+ yrs', action: 'Bosch/Delphi injector test & VGT turbo reconditioning', cost: '€900–€1,650', ifIgnored: 'Over-fueling injector or worn turbo seals', damageCost: '€2,900–€4,600' }
                ]
              },
              de: {
                headline: 'Unaufgeregter 110-PS-1.6-CRDi — Sehr langlebiger Dauerläufer ohne AdBlue',
                strengths: [
                  'Geringere thermische Belastung als beim 136-PS-Modell schont Turbolader und Injektoren bis über 300.000 km.',
                  'Selbst die 2015–2018er Euro-6-Modelle kommen komplett ohne anfällige AdBlue-Pumpe aus.'
                ],
                watchouts: [
                  'Kurzstrecken lassen AGR-Ventil verkoken und füllen den Partikelfilter frühzeitig.',
                  'Kupplung inklusive Zweimassenschwungrad wird zwischen 160.000 und 200.000 km fällig.'
                ],
                beforeYouBuy: [
                  'Im warmen Leerlauf Kupplung treten und wieder loslassen — Klappern deutet auf ZMS-Verschleiß.',
                  'Bereich um Injektoren und Ladeluftrohre auf öligen Ruß oder Verkokung kontrollieren.',
                  'Im 4. Gang ab 1.600/min zügig hochbeschleunigen, um volle VTG-Turboregelung ohne Notlauf zu prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km • 1–3 J.', action: 'ACEA-C3-Ölwechsel max. 15 Tkm & Dieselfilter entwässern', cost: '180–260 €', ifIgnored: 'Wasser oder Ruß schädigen Injektoren', damageCost: '1.600 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km • 4–7 J.', action: 'Kraftstofffilter, Glühkerzen & Keilrippenriemen', cost: '240–390 €', ifIgnored: 'Defekte Glühkerzen verhindern DPF-Freibrennen', damageCost: '950–1.700 €' },
                  { tier: 'orange', km: '100.000–145.000 km • 7–9 J.', action: 'AGR-Ventil reinigen & Injektor-Kupferdichtungen prüfen', cost: '360–620 €', ifIgnored: 'Verklebtes AGR oder Ölschlamm durch Blow-By', damageCost: '1.400–2.300 €' },
                  { tier: 'orange', km: '145.000–190.000 km • 9–12 J.', action: 'Kupplung + ZMS erneuern & DPF professionell reinigen', cost: '950–1.550 €', ifIgnored: 'ZMS-Schlagen oder Turbolader-Überlast', damageCost: '2.100–3.200 €' },
                  { tier: 'orange', km: '190.000–230.000 km • 12–14 J.', action: 'Steuerkettenspanner prüfen & Freilauf-Riemenscheibe', cost: '620–1.050 €', ifIgnored: 'Kettenrasseln oder gerissener Rippenriemen', damageCost: '2.400–3.800 €' },
                  { tier: 'red', km: '230.000–250.000+ km • 14–16+ J.', action: 'Injektor-Prüfstand & Turbolader-Überholung', cost: '900–1.650 €', ifIgnored: 'Nachtropfende Injektoren gefährden Kolben', damageCost: '2.900–4.600 €' }
                ]
              },
              ru: {
                headline: 'Сбалансированный 1.6 CRDi 110 — надёжный трассовый дизель без AdBlue',
                strengths: [
                  'Более щадящая степень форсировки бережёт турбину и топливную аппаратуру свыше 300 000 км.',
                  'Даже версии Euro 6 (2015–2018) обходятся без капризной системы впрыска мочевины AdBlue.'
                ],
                watchouts: [
                  'Городская эксплуатация закоксовывает клапан EGR и ускоряет заполнение сажевого фильтра DPF.',
                  'Двухмассовый маховик со сцеплением обычно требуют замены к 160–200 тыс. км.'
                ],
                beforeYouBuy: [
                  'На прогретом моторе выжмите и отпустите сцепление — стук и вибрация выдают износ ДММ.',
                  'Осмотрите колодцы форсунок и патрубки наддува на предмет прорыва газов и масляного налёта.',
                  'Проверьте разгон на 4-й передаче с 1 600 об/мин без падения в аварийный режим по наддуву.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км • 1–3 г.', action: 'Масло ACEA C3 раз в 12–15 тыс. км и слив воды', cost: '€180–€260', ifIgnored: 'Вода и сажа портят ТНВД и форсунки', damageCost: '€1 600+' },
                  { tier: 'yellow', km: '50–100 тыс. км • 4–7 лет', action: 'Топливный фильтр, свечи накала и приводной ремень', cost: '€240–€390', ifIgnored: 'Сбой прожига DPF и завоздушивание', damageCost: '€950–€1 700' },
                  { tier: 'orange', km: '100–145 тыс. км • 7–9 лет', action: 'Чистка EGR и ревизия медных шайб форсунок', cost: '€360–€620', ifIgnored: 'Закоксованное масло от прорыва газов', damageCost: '€1 400–€2 300' },
                  { tier: 'orange', km: '145–190 тыс. км • 9–12 лет', action: 'Сцепление + ДММ и промывка сажевого фильтра', cost: '€950–€1 550', ifIgnored: 'Разрушение маховика или перегрев турбины', damageCost: '€2 100–€3 200' },
                  { tier: 'orange', km: '190–230 тыс. км • 12–14 лет', action: 'Ревизия цепи ГРМ и обгонной муфты генератора', cost: '€620–€1 050', ifIgnored: 'Растяжение цепи или обрыв ремня', damageCost: '€2 400–€3 800' },
                  { tier: 'red', km: '230–250+ тыс. км • 14–16+ лет', action: 'Проверка форсунок на стенде и ремонт турбины', cost: '€900–€1 650', ifIgnored: 'Прогар поршня или течь масла турбины', damageCost: '€2 900–€4 600' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['6-MT + Dual-Mass Flywheel', 'Smooth Shift Linkage'], de: ['6-Gang + ZMS', 'Saubere Schaltung'], ru: ['6-МКПП + ДММ', 'Чёткое включение'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Shell', 'Check Rear Camber Bolts'], de: ['Verzinkter Aufbau', 'Achsbolzen prüfen'], ru: ['Оцинкованный кузов', 'Осмотр задних болтов'] } },
          electronicsReliability: { score: 8.0, badges: { en: ['DPF/EGR Sensors', 'Check Steering Coupler'], de: ['DPF-/AGR-Sensoren', 'Lenkkupplung prüfen'], ru: ['Датчики DPF/EGR', 'Проверить муфту ЭУР'] } },
          rideNoiseComfort: { score: 7.3, badges: { en: ['Relaxed 6th-Gear Cruise', 'Multi-Link Stability'], de: ['Ruhiger 6.-Gang-Lauf', 'Mehrlenker-Komfort'], ru: ['Спокойная 6-я передача', 'Комфорт многорычажки'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Often Edition 7 / Vision', 'Physical Switchgear'], de: ['Oft Edition 7 / Vision', 'Klare Tasten'], ru: ['Часто Edition 7 / Vision', 'Физические кнопки'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.3 m Turn Circle', 'Thick C-Pillars'], de: ['10,3 m Wendekreis', 'Breite C-Säulen'], ru: ['Разворот 10,3 м', 'Широкие стойки'] } },
          safetyProtection: { score: 7.9, badges: { en: ['5★ Euro NCAP', '6 Airbags + ESC + VSM'], de: ['5★ Euro NCAP', '6 Airbags + ESP + VSM'], ru: ['5★ Euro NCAP', '6 подушек + ESP + VSM'] } },
          passengerSpaceErgonomics: { score: 7.5, badges: { en: ['2,650 mm Wheelbase', 'Adult Rear Space'], de: ['2.650 mm Radstand', 'Guter Fondplatz'], ru: ['База 2 650 мм', 'Просторный 2-й ряд'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['380–1,318 L Boot', 'Flat-Fold Rear Bench'], de: ['380–1.318 L Kofferraum', 'Ebene Ladefläche'], ru: ['Багажник 380–1 318 л', 'Ровный пол'] } },
          payloadTowing: { score: 7.5, badges: { en: ['500 kg Payload', '1,500 kg Braked'], de: ['500 kg Zuladung', '1.500 kg Zuglast'], ru: ['Нагрузка 500 кг', 'Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 5.6, badges: { en: ['10.6 s 0–100 km/h', '188 km/h Top Speed'], de: ['10,6 s 0–100 km/h', '188 km/h Spitze'], ru: ['10,6 с 0–100 км/ч', '188 км/ч макс.'] } },
          midRangeTorquePassing: { score: 7.2, badges: { en: ['280 Nm @ 1,500', 'Effortless Overtaking'], de: ['280 Nm @ 1.500', 'Souveräner Durchzug'], ru: ['280 Н·м @ 1 500', 'Уверенный обгон'] } },
          handlingAgility: { score: 7.1, badges: { en: ['Multi-Link Stability', 'Heavier Diesel Nose'], de: ['Stabile Mehrlenker-HA', 'Schwerere Front'], ru: ['Многорычажка сзади', 'Тяжелее передок'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['~35.6 m 100–0', '4× Disc Brakes'], de: ['~35,6 m 100–0', '4× Scheibenbremsen'], ru: ['~35,6 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '53 L (~1,060 km)'], de: ['4,6–5,4 L/100km', '53 L (~1.060 km)'], ru: ['4,6–5,4 л/100 км', 'Бак 53 л (~1 060 км)'] } },
          taxInsuranceNorm: { score: 7.7, badges: { en: ['Euro 5 / Euro 6', 'Fair 1.6 Diesel Tax'], de: ['Euro 5 / Euro 6', 'Faire 1.6-Diesel-Steuer'], ru: ['Euro 5 / Euro 6', 'Умеренный налог 1.6'] } },
          maintenanceRepairCosts: {
            score: 8.0,
            badges: { en: ['Zero AdBlue Complexity', 'Check DMF & DPF Health'], de: ['Ohne AdBlue-System', 'ZMS & DPF beachten'], ru: ['Без сложного AdBlue', 'Контроль ДММ и DPF'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 30,000–45,000 km', de: 'Alle 30.000–45.000 km', ru: 'Каждые 30–45 тыс. км' }, action: { en: 'Replace diesel fuel filter & drain moisture trap', de: 'Kraftstofffilter tauschen & entwässern', ru: 'Замена топливного фильтра и слив конденсата' }, cost: '€95–€155' },
                { when: { en: 'Every 80,000–100,000 km', de: 'Alle 80.000–100.000 km', ru: 'Каждые 80–100 тыс. км' }, action: { en: 'Glow plugs, manual gear oil & EGR valve clean', de: 'Glühkerzen, Schaltgetriebeöl & AGR-Reinigung', ru: 'Свечи накала, масло 6-МКПП и чистка EGR' }, cost: '€270–€440' }
              ],
              critical: [
                { when: { en: '150,000–200,000 km', de: '150.000–200.000 km', ru: '150–200 тыс. км' }, action: { en: 'Clutch kit & dual-mass flywheel replacement', de: 'Kupplungssatz & Zweimassenschwungrad ersetzen', ru: 'Замена комплекта сцепления и ДММ' }, cost: '€850–€1,350', risk: { en: 'Rattling idle, slipping clutch, or starter ring wear', de: 'Klappern im Leerlauf oder Kupplungsrutschen', ru: 'Стук на холостых и пробуксовка сцепления' }, damage: '€1,600–€2,400' },
                { when: { en: '130,000–190,000 km', de: '130.000–190.000 km', ru: '130–190 тыс. км' }, action: { en: 'DPF ash cleaning & injector copper seal refresh', de: 'DPF reinigen & Injektor-Kupferdichtungen erneuern', ru: 'Промывка DPF и замена медных шайб форсунок' }, cost: '€420–€740', risk: { en: 'Oil sludge buildup or high turbo exhaust pressure', de: 'Ölschlamm durch Blow-By oder Lader-Schaden', ru: 'Загрязнение масла или перегрев турбины' }, damage: '€1,800–€3,000' }
              ]
            }
          },
          depreciationResale: { score: 7.0, badges: { en: ['Steady Diesel Demand', 'Prefer 2015+ Euro 6'], de: ['Stabile Nachfrage', 'Euro-6-Facelift bevorzugen'], ru: ['Стабильный спрос', 'Euro 6 ценится выше'] } }
        }
      },
      {
        id: '1.6-crdi-128',
        defaultGearboxId: '6-mt-dmf',
        gearboxes: [
          { id: '6-mt-dmf', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€8,900',
            specOverrides: {
              sprint0100: '11.7 s',
              topSpeed: '188 km/h',
              realWorldFuel: '5.7–6.5 L/100km',
              tankRange: '53 L (~870 km)',
              towingBraked: '1,300 kg'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 4.9, badges: { en: ['11.7 s 0–100 km/h', '188 km/h Top'], de: ['11,7 s 0–100 km/h', '188 km/h Spitze'], ru: ['11,7 с 0–100 км/ч', '188 км/ч макс.'] } },
              payloadTowing: { score: 7.1, badges: { en: ['500 kg Payload', '1,300 kg Braked (AT)'], de: ['500 kg Zuladung', '1.300 kg Zuglast (AT)'], ru: ['Нагрузка 500 кг', 'Прицеп 1 300 кг (АКПП)'] } },
              efficiencyFuel: { score: 7.5, badges: { en: ['5.7–6.5 L/100km', '53 L (~870 km)'], de: ['5,7–6,5 L/100km', '53 L (~870 km)'], ru: ['5,7–6,5 л/100 км', 'Бак 53 л (~870 км)'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel',
        dossierGroup: 'jd-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 128,
        drivetrain: 'FWD',
        fullName: '2014 Kia Cee’d 1.6 CRDi (128)',
        engineBadge: '1.6L CRDi • 128 HP',
        engineSubLabel: {
          en: '1.6L Pre-FL Chain Diesel (06/2012–08/2015) • 6-MT • 260 Nm',
          de: '1.6L Vor-FL Ketten-Diesel (06/2012–08/2015) • 6-Gang • 260 Nm',
          ru: '1.6L дизель до рестайлинга (06/2012–08/2015) • 6-МКПП • 260 Н·м'
        },
        rarityLabel: { en: 'TORQUE-AUTO OPTION', de: 'WANDLER-DIESEL', ru: 'НАДЁЖНАЯ АКПП' },
        originalMsrp: { en: '€20,890 New', de: '20.890 € Neu', ru: '€20 890 новый' },
        estUsedPrice: '€8,200',
        perkLabel: { en: 'Optional 6-Speed Torque Auto • Chain U2 Diesel • 1,500 kg Tow', de: 'Robuste 6-Stufen-Wandleroption • U2-Kettenmotor • 1.500 kg', ru: 'Есть классический 6-АКПП • Цепной дизель U2 • 1 500 кг' },
        remarkablePositives: {
          en: [
            'Available with tough 6-speed torque converter auto',
            'Proven chain-driven 1.6 CRDi and 260 Nm pull',
            '380 L hatch boot and 1,500 kg braked tow (6-MT)',
            'Often packed with Spirit heated leather & nav',
            '4.9–5.7 L/100km highway efficiency (6-MT)'
          ],
          de: [
            'Optional mit extrem robuster 6-Stufen-Wandlerautomatik',
            'Solider Ketten-Diesel (U2) mit 260 Nm Schub',
            '380-L-Kofferraum und 1.500 kg Zuglast (Schalter)',
            'Häufig als gut ausgestattetes Spirit-Topmodell',
            'Sparsame 4,9–5,7 L/100km über Land (6-Gang)'
          ],
          ru: [
            'Доступен с крепким 6-ступенчатым гидроавтоматом',
            'Проверенный цепной дизель U2 с тягой 260 Н·м',
            'Багажник 380 л и буксировка 1 500 кг (6-МКПП)',
            'Часто в богатых версиях Spirit с климатом и камерой',
            'Экономичный трассовый расход 4,9–5,7 л/100 км'
          ]
        },
        notableNegatives: {
          en: [
            'Euro 5 only — watch urban low-emission diesel bans',
            '6-AT version drinks ~0.8 L/100km more and sprints 11.7 s',
            'Older 2012–2015 builds face higher rust & DRL risks',
            'Higher noise levels than the 2015+ facelift cabin',
            'Replaced in 2015 by punchier 136 HP Euro 6 engine'
          ],
          de: [
            'Nur Euro 5 — mögliche Fahrverbote in Diesel-Umweltzonen',
            '6-AT verbraucht ~0,8 L/100km mehr und braucht 11,7 s',
            'Ältere 2012–2015er öfter mit DRL-Flackern und Heckrost',
            'Etwas lauter als das ab 2015 nachgedämmte Facelift',
            '2015 vom stärkeren 136-PS-Euro-6-Motor abgelöst'
          ],
          ru: [
            'Только Euro 5 — ограничения в европейских экозонах',
            'Версия 6-АКПП расходует на ~0,8 л больше и медленнее',
            'Дорестайлинг 2012–2015 чаще имеет проблемы ДХО и сколы',
            'Шумнее на ходу, чем обновлённая модель 2015+ года',
            'Заменена в 2015 году более тяговитым 136-сильным мотором'
          ]
        },
        pillarScores: {
          performanceDynamics: 6.7,
          reliabilityQuality: 8.0,
          runningCostsTco: 7.6,
          comfortCabin: 7.6,
          spacePracticality: 7.1
        },
        specOverrides: {
          engineName: { en: '1.6L I4 CRDi 128 Diesel (Chain)', de: '1.6L Reihenvierzylinder CRDi 128 (Kette)', ru: '1.6L R4 CRDi 128 Дизель (Цепь)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '10.9 s',
          topSpeed: '197 km/h',
          peakTorque: '260 Nm @ 1,900–2,750 rpm',
          passingPunch: { en: 'Steady Boost · Smooth 6-AT Option', de: 'Gleichmäßiger Druck · Sanfte 6-AT', ru: 'Ровная тяга · Плавный 6-АКПП' },
          realWorldFuel: '4.9–5.7 L/100km',
          tankRange: '53 L (~1,000 km)',
          euroNorm: 'Euro 5 (Diesel)',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod',
          valueRetention: '@retMod',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: { en: ['Pre-FL U2 1.6 Chain Diesel', 'Euro 5 Simplicity'], de: ['Vor-FL U2 Ketten-Diesel', 'Robuste Euro-5-Technik'], ru: ['Цепной дизель U2 (2012–15)', 'Простой Euro 5'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L U2 CRDi 128 Inline-4 Diesel', de: '1.6L U2 CRDi 128 Reihenvierzylinder Diesel', ru: '1.6L U2 CRDi 128 R4 Дизель' } },
                  { k: 'engineCode', v: 'D4FB (U2) · 1,582 cc' },
                  { k: 'displacement', v: '1,582 cc · I4 Common-Rail' },
                  { k: 'output', v: { en: '94 kW (128 HP)', de: '94 kW (128 PS)', ru: '94 кВт (128 л.с.)' } }
                ],
                note: {
                  en: 'Pre-facelift flagship 128 HP diesel (Euro 5) — unique in the JD range for offering the durable A6MF1 6-speed torque converter automatic.',
                  de: 'Vor-Facelift-Topdiesel (128 PS, Euro 5) — einzige Motorisierung im Ceed JD mit der robusten 6-Stufen-Wandlerautomatik.',
                  ru: 'Старший дизель до рестайлинга (128 л.с., Euro 5) — единственная версия Ceed JD с классическим 6-ст. гидроавтоматом.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Proven Euro 5 128 HP Diesel — Only JD Version With True Torque-Converter Auto',
                strengths: [
                  'Pairs the long-lived U2 chain diesel with either a 6-MT or rock-solid A6MF1 6-speed torque-converter automatic.',
                  'Free from newer Euro 6 NOx sensor and AdBlue headaches while delivering crisp 197 km/h motorway pace (6-MT).'
                ],
                watchouts: [
                  'Older 2012–2015 mileage means DPF ash load, injector copper seals, and EGR soot are overdue on neglected examples.',
                  'Euro 5 diesel status restricts city-center entry in strict European low-emission zones.'
                ],
                beforeYouBuy: [
                  'Confirm Euro 5 emissions sticker compatibility with your daily city/commute zone before buying.',
                  'Inspect around injector bases for black tar ("black death") and check cold start for instant firing without heavy smoke.',
                  'Test 6-AT shifts or 6-MT clutch/DMF feel until fully up to operating temperature.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km • 1–3 yrs', action: '15,000 km ACEA C3 oil & fuel-filter water drain', cost: '€180–€260', ifIgnored: 'Moisture damages HPFP and injectors', damageCost: '€1,600+' },
                  { tier: 'yellow', km: '50,000–100,000 km • 4–7 yrs', action: 'Fuel filter, glow plugs & optional 6-AT SP-IV ATF change', cost: '€260–€420', ifIgnored: 'Shuddering auto shifts or stalled DPF regen', damageCost: '€1,100–€1,800' },
                  { tier: 'orange', km: '100,000–145,000 km • 7–9 yrs', action: 'EGR cooler/valve clean & injector copper washers', cost: '€380–€650', ifIgnored: 'Blow-by oil sludge and EGR limp mode', damageCost: '€1,400–€2,300' },
                  { tier: 'orange', km: '145,000–190,000 km • 9–12 yrs', action: 'Clutch + DMF (or 6-AT ATF service) & DPF ash wash', cost: '€750–€1,550', ifIgnored: 'DMF rattle or blocked DPF overheating turbo', damageCost: '€2,100–€3,300' },
                  { tier: 'orange', km: '190,000–230,000 km • 12–14 yrs', action: 'Timing chain + tensioner inspection & alternator pulley', cost: '€640–€1,080', ifIgnored: 'Loose chain rattle or snapped belt', damageCost: '€2,400–€3,800' },
                  { tier: 'red', km: '230,000–250,000+ km • 14–16+ yrs', action: 'Injectors overhaul & VGT turbocharger cartridge service', cost: '€950–€1,700', ifIgnored: 'Piston damage or turbo failure', damageCost: '€3,000–€4,600' }
                ]
              },
              de: {
                headline: 'Bewährter Euro-5-Diesel (128 PS) — Einziger JD mit klassischer Wandlerautomatik',
                strengths: [
                  'Kombiniert den haltbaren U2-Kettenmotor wahlweise mit 6-Gang-Schalter oder robuster 6-Stufen-Wandlerautomatik.',
                  'Verzichtet auf AdBlue und Euro-6-NOx-Sensoren und erreicht geschaltet flotte 197 km/h.'
                ],
                watchouts: [
                  'Bei älteren 2012–2015er Laufleistungen stehen DPF-Reinigung, AGR und Injektor-Kupferdichtungen öfter an.',
                  'Euro-5-Einstufung schränkt die Zufahrt in strengen Diesel-Umweltzonen ein.'
                ],
                beforeYouBuy: [
                  'Vorab prüfen, ob Euro 5 im eigenen Wohn- und Pendelgebiet langfristig uneingeschränkt fahren darf.',
                  'Injektorschächte auf schwarze Verkokung und Kaltstart auf sauberes Anspringen ohne Qualm prüfen.',
                  'Je nach Getriebe warm auf weiche 6-AT-Schaltvorgänge oder ruhiges ZMS achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km • 1–3 J.', action: 'ACEA-C3-Ölwechsel max. 15 Tkm & Dieselfilter entwässern', cost: '180–260 €', ifIgnored: 'Wasser schädigt Hochdruckpumpe & Injektoren', damageCost: '1.600 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km • 4–7 J.', action: 'Dieselfilter, Glühkerzen & ggf. 6-AT-Öl (SP-IV)', cost: '260–420 €', ifIgnored: 'Harte Schaltstöße oder DPF-Abbruch', damageCost: '1.100–1.800 €' },
                  { tier: 'orange', km: '100.000–145.000 km • 7–9 J.', action: 'AGR reinigen & Injektor-Kupferdichtungen ersetzen', cost: '380–650 €', ifIgnored: 'Ölschlamm oder AGR-Notlauf', damageCost: '1.400–2.300 €' },
                  { tier: 'orange', km: '145.000–190.000 km • 9–12 J.', action: 'Kupplung + ZMS (bzw. 6-AT-Öl) & DPF reinigen', cost: '750–1.550 €', ifIgnored: 'ZMS-Schlagen oder voller DPF', damageCost: '2.100–3.300 €' },
                  { tier: 'orange', km: '190.000–230.000 km • 12–14 J.', action: 'Steuerkette prüfen & Generator-Freilauf ersetzen', cost: '640–1.080 €', ifIgnored: 'Kettenlängung oder Riemenriss', damageCost: '2.400–3.800 €' },
                  { tier: 'red', km: '230.000–250.000+ km • 14–16+ J.', action: 'Injektoren prüfen & VTG-Turbolader überholen', cost: '950–1.700 €', ifIgnored: 'Kolben- oder Laderschaden', damageCost: '3.000–4.600 €' }
                ]
              },
              ru: {
                headline: 'Проверенный 1.6 CRDi 128 (Euro 5) — единственная версия с гидроавтоматом',
                strengths: [
                  'Сочетает крепкий цепной дизель U2 с надёжной 6-МКПП или классическим 6-ступенчатым автоматом A6MF1.',
                  'Нет датчиков NOx и системы AdBlue; на механике уверенно набирает 197 км/ч.'
                ],
                watchouts: [
                  'Возраст машин 2012–2015 годов означает риск забитого DPF, сажи в EGR и прогара шайб форсунок.',
                  'Экологический класс Euro 5 ограничивает въезд в жёсткие европейские экозоны.'
                ],
                beforeYouBuy: [
                  'Уточните требования по экологическому классу Euro 5 в вашем регионе поездок.',
                  'Проверьте колодцы форсунок на чёрный нагар и запуск на холодную без белого или синего дыма.',
                  'На прогретом авто проверьте плавность 6-АКПП или отсутствие стука ДММ на 6-МКПП.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км • 1–3 г.', action: 'Масло ACEA C3 раз в 15 тыс. км и слив воды', cost: '€180–€260', ifIgnored: 'Вода повреждает ТНВД и форсунки', damageCost: '€1 600+' },
                  { tier: 'yellow', km: '50–100 тыс. км • 4–7 лет', action: 'Фильтр, свечи накала и масло 6-АКПП (SP-IV)', cost: '€260–€420', ifIgnored: 'Толчки автомата или сбой прожига DPF', damageCost: '€1 100–€1 800' },
                  { tier: 'orange', km: '100–145 тыс. км • 7–9 лет', action: 'Чистка EGR и медные шайбы форсунок', cost: '€380–€650', ifIgnored: 'Масляный шлам и аварийный режим', damageCost: '€1 400–€2 300' },
                  { tier: 'orange', km: '145–190 тыс. км • 9–12 лет', action: 'Сцепление + ДММ (или масло АКПП) и мойка DPF', cost: '€750–€1 550', ifIgnored: 'Стук ДММ или перегрев турбины от DPF', damageCost: '€2 100–€3 300' },
                  { tier: 'orange', km: '190–230 тыс. км • 12–14 лет', action: 'Контроль цепи ГРМ и муфты генератора', cost: '€640–€1 080', ifIgnored: 'Растяжение цепи или обрыв ремня', damageCost: '€2 400–€3 800' },
                  { tier: 'red', km: '230–250+ тыс. км • 14–16+ лет', action: 'Ревизия форсунок и ремонт турбокомпрессора', cost: '€950–€1 700', ifIgnored: 'Прогар поршня или отказ турбины', damageCost: '€3 000–€4 600' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['6-MT + DMF Standard', 'Tough 6-AT Option'], de: ['6-Gang + ZMS Serie', 'Robuste 6-AT optional'], ru: ['6-МКПП + ДММ в базе', 'Крепкий 6-АКПП опция'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Pre-FL Tailgate Check', 'Check Rear Camber Bolts'], de: ['Vor-FL Heckklappe prüfen', 'Hinterachs-Bolzen prüfen'], ru: ['Осмотр багажника 2012–15', 'Смотреть болты сзади'] } },
          electronicsReliability: { score: 7.9, badges: { en: ['Pre-FL DRL Watch-Out', 'Check Steering Coupler'], de: ['Vor-FL LED-Tagfahrlicht', 'Lenkkupplung prüfen'], ru: ['Риск ДХО до 2015', 'Проверить муфту ЭУР'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Pre-FL Road Noise', 'Multi-Link Ride Poise'], de: ['Vor-FL etwas lauter', 'Mehrlenker-Komfort'], ru: ['Дорестайлинг шумнее', 'Комфорт многорычажки'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Often High Vision/Spirit', 'Pre-FL Trim Wear Check'], de: ['Oft Vision/Spirit-Trims', 'Lenkrad-Abrieb prüfen'], ru: ['Часто Vision/Spirit', 'Проверка износа руля'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.3 m Turn Circle', 'Thick C-Pillars'], de: ['10,3 m Wendekreis', 'Breite C-Säulen'], ru: ['Разворот 10,3 м', 'Широкие стойки'] } },
          safetyProtection: { score: 7.9, badges: { en: ['5★ Euro NCAP (2012)', '6 Airbags + ESC + VSM'], de: ['5★ Euro NCAP (2012)', '6 Airbags + ESP + VSM'], ru: ['5★ Euro NCAP (2012)', '6 подушек + ESP + VSM'] } },
          passengerSpaceErgonomics: { score: 7.5, badges: { en: ['2,650 mm Wheelbase', 'Adult Rear Space'], de: ['2.650 mm Radstand', 'Guter Fondplatz'], ru: ['База 2 650 мм', 'Просторный 2-й ряд'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['380–1,318 L Boot', 'Underfloor Organizer'], de: ['380–1.318 L Kofferraum', 'Staufachboden'], ru: ['Багажник 380–1 318 л', 'Органайзер в полу'] } },
          payloadTowing: { score: 7.5, badges: { en: ['500 kg Payload', '1,500 kg Braked (6-MT)'], de: ['500 kg Zuladung', '1.500 kg Zuglast (6-MT)'], ru: ['Нагрузка 500 кг', 'Прицеп 1 500 кг (6-МКПП)'] } },
          accelerationOvertaking: { score: 5.5, badges: { en: ['10.9 s 0–100 km/h', '197 km/h Top Speed'], de: ['10,9 s 0–100 km/h', '197 km/h Spitze'], ru: ['10,9 с 0–100 км/ч', '197 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.9, badges: { en: ['260 Nm @ 1,900', 'Smooth Highway Pull'], de: ['260 Nm @ 1.900', 'Solider Durchzug'], ru: ['260 Н·м @ 1 900', 'Уверенный ход на трассе'] } },
          handlingAgility: { score: 7.1, badges: { en: ['Multi-Link Composure', 'Heavier Diesel Front'], de: ['Mehrlenker-Stabilität', 'Schwerere Diesel-Front'], ru: ['Стабильная многорычажка', 'Тяжелее передок'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['~35.6 m 100–0', '4× Disc Brakes'], de: ['~35,6 m 100–0', '4× Scheibenbremsen'], ru: ['~35,6 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km', '53 L (~1,000 km)'], de: ['4,9–5,7 L/100km', '53 L (~1.000 km)'], ru: ['4,9–5,7 л/100 км', 'Бак 53 л (~1 000 км)'] } },
          taxInsuranceNorm: { score: 6.5, badges: { en: ['Euro 5 Diesel Bans', 'Higher Road Tax'], de: ['Euro-5-Zonen beachten', 'Höhere Diesel-Steuer'], ru: ['Эко-ограничения Euro 5', 'Повышенный налог'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['Durable U2 Hardware', 'Watch Older DPF & DMF'], de: ['Solider U2-Diesel', 'Älteren DPF & ZMS prüfen'], ru: ['Крепкий мотор U2', 'Проверка DPF и ДММ'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 30,000–45,000 km', de: 'Alle 30.000–45.000 km', ru: 'Каждые 30–45 тыс. км' }, action: { en: 'Replace diesel fuel filter & drain moisture trap', de: 'Kraftstofffilter tauschen & entwässern', ru: 'Замена топливного фильтра и слив конденсата' }, cost: '€95–€155' },
                { when: { en: 'Every 80,000–100,000 km', de: 'Alle 80.000–100.000 km', ru: 'Каждые 80–100 тыс. км' }, action: { en: 'Glow plugs, transmission oil & EGR valve cleaning', de: 'Glühkerzen, Getriebeöl & AGR-Reinigung', ru: 'Свечи накала, масло КПП и чистка EGR' }, cost: '€270–€450' }
              ],
              critical: [
                { when: { en: '150,000–200,000 km', de: '150.000–200.000 km', ru: '150–200 тыс. км' }, action: { en: 'Manual clutch kit & dual-mass flywheel replacement', de: 'Kupplungssatz & Zweimassenschwungrad ersetzen', ru: 'Замена сцепления и двухмассового маховика' }, cost: '€850–€1,350', risk: { en: 'Idle chatter or clutch slip under load', de: 'Leerlauf-Rasseln oder rutschende Kupplung', ru: 'Стук на холостых или пробуксовка под нагрузкой' }, damage: '€1,600–€2,400' },
                { when: { en: '130,000–190,000 km', de: '130.000–190.000 km', ru: '130–190 тыс. км' }, action: { en: 'DPF ash cleaning & copper injector washer seal job', de: 'DPF reinigen & Injektor-Kupferdichtungen tauschen', ru: 'Промывка DPF и замена медных шайб форсунок' }, cost: '€430–€760', risk: { en: 'Oil sludge or exhaust backpressure turbo failure', de: 'Ölschlamm oder Turboladerschaden durch Stau', ru: 'Закоксовка масла или перегрев турбины' }, damage: '€1,800–€3,100' }
              ]
            }
          },
          depreciationResale: { score: 6.9, badges: { en: ['Euro 5 Price Softness', '6-AT Retains Niche Appeal'], de: ['Euro-5-Abschlag', '6-AT bleibt gefragt'], ru: ['Дисконт из-за Euro 5', 'Спрос на классик-АКПП'] } }
        }
      },
      {
        id: '1.6-crdi-136',
        defaultGearboxId: '6-mt-dmf',
        gearboxes: [
          { id: '6-mt-dmf', isDefault: true },
          {
            id: '7-dct',
            estUsedPrice: '€10,600',
            specOverrides: {
              sprint0100: '10.6 s',
              topSpeed: '200 km/h',
              peakTorque: '300 Nm @ 1,750–2,500 rpm',
              realWorldFuel: '5.1–5.9 L/100km',
              tankRange: '53 L (~965 km)'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.8, badges: { en: ['10.6 s 0–100 km/h', '200 km/h Top'], de: ['10,6 s 0–100 km/h', '200 km/h Spitze'], ru: ['10,6 с 0–100 км/ч', '200 км/ч макс.'] } },
              midRangeTorquePassing: { score: 7.6, badges: { en: ['300 Nm @ 1,750 (DCT)', 'Crisp Mid-Range'], de: ['300 Nm @ 1.750 (DKG)', 'Starker Durchzug'], ru: ['300 Н·м @ 1 750 (DCT)', 'Мощная середина'] } },
              efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km', '53 L (~965 km)'], de: ['5,1–5,9 L/100km', '53 L (~965 km)'], ru: ['5,1–5,9 л/100 км', 'Бак 53 л (~965 км)'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel',
        dossierGroup: 'jd-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 136,
        drivetrain: 'FWD',
        fullName: '2016 Kia Cee’d 1.6 CRDi (136)',
        engineBadge: '1.6L CRDi • 136 HP',
        engineSubLabel: {
          en: '1.6L Facelift Chain Diesel (09/2015–05/2018) • 6-MT • 280 Nm',
          de: '1.6L Facelift Ketten-Diesel (09/2015–05/2018) • 6-Gang • 280 Nm',
          ru: '1.6L дизель рестайлинг (09/2015–05/2018) • 6-МКПП • 280 Н·м'
        },
        rarityLabel: { en: 'DIESEL SWEET SPOT', de: 'DIESEL-EMPFEHLUNG', ru: 'ЛУЧШИЙ ДИЗЕЛЬ' },
        originalMsrp: { en: '€21,890 New', de: '21.890 € Neu', ru: '€21 890 новый' },
        estUsedPrice: '€9,700',
        perkLabel: { en: '2015+ Facelift • Euro 6 No AdBlue • 4.7–5.5 L/100km', de: 'Ab Facelift 2015 • Euro 6 ohne AdBlue • 4,7–5,5 L/100km', ru: 'Рестайлинг 2015+ • Euro 6 без AdBlue • 4,7–5,5 л/100 км' },
        remarkablePositives: {
          en: [
            'Strong 136 HP & 280–300 Nm with Euro 6 (no AdBlue)',
            'Refined 2015+ facelift sound insulation & trim',
            '380 L hatch boot and 1,500 kg braked towing',
            '9.8 s sprint (6-MT) and 197–200 km/h top speed',
            '4.7–5.5 L/100km economy (~1,040 km range)'
          ],
          de: [
            'Starke 136 PS & 280–300 Nm mit Euro 6 ohne AdBlue',
            'Leisere Facelift-Dämmung (2015+) & tolle Ausstattung',
            '380-L-Kofferraum und 1.500 kg gebremste Zuglast',
            'Flotte 9,8 s Sprint (6-Gang) und 197–200 km/h Spitze',
            'Sparsame 4,7–5,5 L/100km (~1.040 km Reichweite)'
          ],
          ru: [
            'Сильные 136 л.с. и 280–300 Н·м с Euro 6 без AdBlue',
            'Тихий салон рестайлинга 2015+ и богатое оснащение',
            'Багажник 380 л и буксировка прицепа до 1 500 кг',
            'Бодрые 9,8 с до 100 (6-МКПП) и макс. 197–200 км/ч',
            'Расход 4,7–5,5 л/100 км (запас хода ~1 040 км)'
          ]
        },
        notableNegatives: {
          en: [
            'Optional 7-speed dry DCT wears clutches in city traffic',
            'DPF & EGR still require regular motorway runs',
            'Dual-mass flywheel wear adds cost past 160k km',
            'Heavier front axle feels less nimble than 1.6 GDI',
            'Highest used price among standard JD diesels'
          ],
          de: [
            'Optionales 7-Gang Trocken-DKG nicht für Dauerstau',
            'DPF & AGR brauchen regelmäßige Autobahn-Etappen',
            'Zweimassenschwungrad wird ab ca. 160 Tkm teurer',
            'Schwererer Vorderwagen weniger agil als 1.6 GDI',
            'Höchstes Preisniveau unter den JD-Dieselmodellen'
          ],
          ru: [
            'Опциональный сухой 7-DCT быстрее устаёт в пробках',
            'DPF и EGR всё так же нуждаются в регулярной трассе',
            'Двухмассовый маховик со временем требует вложений',
            'Тяжёлый передок чуть менее вёрткий, чем у 1.6 GDI',
            'Самый высокий ценник среди дизельных версий JD'
          ]
        },
        pillarScores: {
          performanceDynamics: 7.0,
          reliabilityQuality: 8.1,
          runningCostsTco: 8.1,
          comfortCabin: 7.7,
          spacePracticality: 7.1
        },
        specOverrides: {
          engineName: { en: '1.6L I4 CRDi 136 Diesel (Chain)', de: '1.6L Reihenvierzylinder CRDi 136 (Kette)', ru: '1.6L R4 CRDi 136 Дизель (Цепь)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '9.8 s',
          topSpeed: '197 km/h',
          peakTorque: '280 Nm @ 1,500–3,000 rpm',
          passingPunch: { en: 'Effortless · 300 Nm w/ 7-DCT', de: 'Souverän · 300 Nm mit 7-DKG', ru: 'Уверенная · 300 Н·м с 7-DCT' },
          realWorldFuel: '4.7–5.5 L/100km',
          tankRange: '53 L (~1,040 km)',
          euroNorm: 'Euro 6 (No AdBlue)',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod',
          valueRetention: '@retHigh',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: { en: ['Facelift U2 1.6 Chain Diesel', 'Euro 6 (No AdBlue)'], de: ['Facelift U2-Kettendiesel', 'Euro 6 ohne AdBlue'], ru: ['Цепной дизель U2 (2015+)', 'Euro 6 без AdBlue'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L U2 CRDi 136 Inline-4 Diesel', de: '1.6L U2 CRDi 136 Reihenvierzylinder Diesel', ru: '1.6L U2 CRDi 136 R4 Дизель' } },
                  { k: 'engineCode', v: 'D4FB (U2) · 1,582 cc' },
                  { k: 'displacement', v: '1,582 cc · I4 Common-Rail (VGT)' },
                  { k: 'output', v: { en: '100 kW (136 HP)', de: '100 kW (136 PS)', ru: '100 кВт (136 л.с.)' } }
                ],
                note: {
                  en: 'Upgraded 2015+ facelift flagship diesel (Euro 6 without AdBlue) delivering 280 Nm with 6-MT or 300 Nm with the 7-DCT automatic.',
                  de: 'Überarbeiteter Facelift-Topdiesel ab 2015 (Euro 6 ohne AdBlue): 280 Nm als 6-Gang-Schalter bzw. 300 Nm mit dem 7-Gang-DKG.',
                  ru: 'Обновлённый топовый дизель 2015+ (Euro 6 без AdBlue): 280 Н·м на 6-МКПП или 300 Н·м с роботом 7-DCT.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Punchy 136 HP Euro 6 Facelift Diesel — No AdBlue & Strong Highway Pace',
                strengths: [
                  'Meets Euro 6 without an AdBlue SCR pump, injector, or heated DEF tank to fail.',
                  'Strong 280–300 Nm torque and 6th/7th highway ratios return ~4.7–5.5 L/100km effortlessly.'
                ],
                watchouts: [
                  'DPF soot trap and high/low-pressure EGR valves still suffer on short city hops.',
                  '7-speed dry DCT dual-clutch pack adds €1,200–€1,850 wear risk in dense urban commuting.'
                ],
                beforeYouBuy: [
                  'Verify motorway usage history and test warm 7-DCT creep or 6-MT dual-mass flywheel smoothness at idle.',
                  'Check exhaust tailpipe tip for clean light grey metal — heavy black soot signals a cracked DPF.',
                  'Inspect injector wells and turbo intake piping for dry seals free of oily tar buildup.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km • 1–3 yrs', action: '15,000 km ACEA C3 oil & fuel-filter water drain', cost: '€180–€260', ifIgnored: 'Water harms HPFP and piezo injectors', damageCost: '€1,700+' },
                  { tier: 'yellow', km: '50,000–100,000 km • 4–7 yrs', action: 'Fuel filter, glow plugs & optional 7-DCT gear oil', cost: '€260–€420', ifIgnored: 'Stalled DPF regen or rough DCT shifts', damageCost: '€1,100–€1,850' },
                  { tier: 'orange', km: '100,000–145,000 km • 7–9 yrs', action: 'EGR cooler/valve clean & injector copper seal check', cost: '€380–€650', ifIgnored: 'Oil dilution sludge and EGR limp mode', damageCost: '€1,400–€2,400' },
                  { tier: 'orange', km: '145,000–190,000 km • 9–12 yrs', action: 'Clutch + DMF (or 7-DCT twin-clutch) & DPF wash', cost: '€1,050–€1,850', ifIgnored: 'Launch shudder or turbo overload', damageCost: '€2,200–€3,400' },
                  { tier: 'orange', km: '190,000–230,000 km • 12–14 yrs', action: 'Timing chain + tensioner inspection & alternator pulley', cost: '€640–€1,080', ifIgnored: 'Loose chain rattle or snapped belt', damageCost: '€2,400–€3,800' },
                  { tier: 'red', km: '230,000–250,000+ km • 14–16+ yrs', action: 'Injectors bench-test & VGT turbocharger overhaul', cost: '€950–€1,700', ifIgnored: 'Over-fueling injector or worn turbo seals', damageCost: '€3,000–€4,600' }
                ]
              },
              de: {
                headline: 'Kräftiger Euro-6-Facelift-Diesel (136 PS) ohne AdBlue — Top-Langstreckler',
                strengths: [
                  'Erfüllt Euro 6 ganz ohne anfällige AdBlue-Pumpe, Harnstoff-Einspritzdüse oder Tankheizung.',
                  'Souveräne 280–300 Nm Durchzug und sparsame 4,7–5,5 L/100km auf langen Autobahnetappen.'
                ],
                watchouts: [
                  'Kurzstrecken belasten Partikelfilter und AGR-Kühler dennoch spürbar.',
                  'Das optionale 7-Gang Trocken-DKG verlangt im Stadtverkehr ca. 1.200–1.850 € Rücklage für Kupplungen.'
                ],
                beforeYouBuy: [
                  'Bei Stadtfahrten auf warmes 7-DKG-Anfahrruckeln bzw. ruhiges ZMS beim 6-Gang-Schalter achten.',
                  'Auspuffendrohr innen prüfen — dicker schwarzer Ruß deutet auf einen defekten Partikelfilter hin.',
                  'Injektor-Umfeld und Ladedruckschläuche auf trockenen, verkokungsfreien Zustand kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km • 1–3 J.', action: 'ACEA-C3-Ölwechsel max. 15 Tkm & Dieselfilter entwässern', cost: '180–260 €', ifIgnored: 'Wasser schädigt Hochdruckpumpe & Injektoren', damageCost: '1.700 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km • 4–7 J.', action: 'Dieselfilter, Glühkerzen & ggf. 7-DKG-Getriebeöl', cost: '260–420 €', ifIgnored: 'DPF-Abbruch oder ruppige Schaltvorgänge', damageCost: '1.100–1.850 €' },
                  { tier: 'orange', km: '100.000–145.000 km • 7–9 J.', action: 'AGR reinigen & Injektor-Kupferdichtungen prüfen', cost: '380–650 €', ifIgnored: 'Ölschlamm und AGR-Notlauf', damageCost: '1.400–2.400 €' },
                  { tier: 'orange', km: '145.000–190.000 km • 9–12 J.', action: 'Kupplung + ZMS (bzw. 7-DKG-Satz) & DPF reinigen', cost: '1.050–1.850 €', ifIgnored: 'Anfahrrupfen oder Turbolader-Schaden', damageCost: '2.200–3.400 €' },
                  { tier: 'orange', km: '190.000–230.000 km • 12–14 J.', action: 'Steuerkette prüfen & Generator-Freilauf ersetzen', cost: '640–1.080 €', ifIgnored: 'Kettenrasseln oder Riemenriss', damageCost: '2.400–3.800 €' },
                  { tier: 'red', km: '230.000–250.000+ km • 14–16+ J.', action: 'Injektoren prüfen & VTG-Turbolader überholen', cost: '950–1.700 €', ifIgnored: 'Kolben- oder Laderschaden', damageCost: '3.000–4.600 €' }
                ]
              },
              ru: {
                headline: 'Тяговитый рестайлинговый 1.6 CRDi 136 (Euro 6 без AdBlue) — оптимум для трассы',
                strengths: [
                  'Соответствует нормам Euro 6 без сложного и дорогого в ремонте впрыска мочевины AdBlue.',
                  'Запас тяги 280–300 Н·м и экономия 4,7–5,5 л/100 км идеально подходят для дальних маршрутов.'
                ],
                watchouts: [
                  'Сажевый фильтр и клапан EGR по-прежнему не любят коротких поездок без прогрева.',
                  'Опциональный сухой робот 7-DCT в частых пробках требует замены сцепления к 130–180 тыс. км.'
                ],
                beforeYouBuy: [
                  'На хорошо прогретой машине проверьте плавность старта робота 7-DCT в пробке или отсутствие стука ДММ на МКПП.',
                  'Загляните внутрь выхлопной трубы: толстый слой чёрной сажи выдаёт треснувший сажевый фильтр.',
                  'Осмотрите колодцы форсунок и патрубки наддува на чистоту без масляного нагара.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км • 1–3 г.', action: 'Масло ACEA C3 каждые 15 тыс. км и слив воды', cost: '€180–€260', ifIgnored: 'Вода губит ТНВД и форсунки', damageCost: '€1 700+' },
                  { tier: 'yellow', km: '50–100 тыс. км • 4–7 лет', action: 'Фильтр, свечи накала и масло редуктора 7-DCT', cost: '€260–€420', ifIgnored: 'Срыв прожига DPF или рывки КПП', damageCost: '€1 100–€1 850' },
                  { tier: 'orange', km: '100–145 тыс. км • 7–9 лет', action: 'Чистка EGR и проверка медных шайб форсунок', cost: '€380–€650', ifIgnored: 'Шлам в масле и аварийный режим', damageCost: '€1 400–€2 400' },
                  { tier: 'orange', km: '145–190 тыс. км • 9–12 лет', action: 'Сцепление + ДММ (или сцепление 7-DCT) и мойка DPF', cost: '€1 050–€1 850', ifIgnored: 'Вибрации на старте или отказ турбины', damageCost: '€2 200–€3 400' },
                  { tier: 'orange', km: '190–230 тыс. км • 12–14 лет', action: 'Проверка цепи ГРМ и муфты генератора', cost: '€640–€1 080', ifIgnored: 'Шум цепи или обрыв приводного ремня', damageCost: '€2 400–€3 800' },
                  { tier: 'red', km: '230–250+ тыс. км • 14–16+ лет', action: 'Стенд форсунок и ревизия турбокомпрессора', cost: '€950–€1 700', ifIgnored: 'Прогар поршня или течь турбины', damageCost: '€3 000–€4 600' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['6-MT + DMF Standard', '7-DCT Gives 300 Nm'], de: ['6-Gang + ZMS Serie', '7-DKG bringt 300 Nm'], ru: ['6-МКПП + ДММ в базе', 'С 7-DCT уже 300 Н·м'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['2015+ Facelift Build', 'Check Rear Camber Bolts'], de: ['Facelift-Baujahr 2015+', 'Achsbolzen hinten prüfen'], ru: ['Кузов рестайлинга 2015+', 'Смотреть задние болты'] } },
          electronicsReliability: { score: 8.0, badges: { en: ['Euro 6 Sensors (No SCR)', '2016+ CarPlay Option'], de: ['Euro 6 ohne SCR/AdBlue', 'Ab 2016 CarPlay-Option'], ru: ['Euro 6 без SCR/AdBlue', 'Опц. CarPlay с 2016+'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['2015+ Quieter Cabin', 'Watch Firm 17" Rims'], de: ['Leises Facelift 2015+', '17"-Räder etwas straffer'], ru: ['Тихий рестайлинг 2015+', 'Жёстче на дисках 17"'] } },
          interiorQualityFeatures: { score: 7.7, badges: { en: ['Often Spirit / GT-Line', 'Heated Wheel & Camera'], de: ['Meist Spirit / GT-Line', 'Lenkradheizung & Kamera'], ru: ['Часто Spirit / GT-Line', 'Подогрев руля и камера'] } },
          visibilityManeuverability: { score: 7.7, badges: { en: ['10.3 m Turn Circle', 'Usually Camera-Fitted'], de: ['10,3 m Wendekreis', 'Meist mit Kamera'], ru: ['Разворот 10,3 м', 'Обычно с камерой'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'Optional BSD / RCTA'], de: ['5★ Euro NCAP', 'Optional Totwinkelwarner'], ru: ['5★ Euro NCAP', 'Опц. слепые зоны'] } },
          passengerSpaceErgonomics: { score: 7.5, badges: { en: ['2,650 mm Wheelbase', 'Adult Rear Space'], de: ['2.650 mm Radstand', 'Guter Fondplatz'], ru: ['База 2 650 мм', 'Просторный 2-й ряд'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['380–1,318 L Boot', 'Organizer Floor Tray'], de: ['380–1.318 L Kofferraum', 'Staufachboden'], ru: ['Багажник 380–1 318 л', 'Органайзер в полу'] } },
          payloadTowing: { score: 7.5, badges: { en: ['500 kg Payload', '1,500 kg Braked'], de: ['500 kg Zuladung', '1.500 kg Zuglast'], ru: ['Нагрузка 500 кг', 'Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 6.2, badges: { en: ['9.8 s 0–100 km/h', '197 km/h Top Speed'], de: ['9,8 s 0–100 km/h', '197 km/h Spitze'], ru: ['9,8 с 0–100 км/ч', '197 км/ч макс.'] } },
          midRangeTorquePassing: { score: 7.2, badges: { en: ['280 Nm @ 1,500', 'Strong Motorway Pull'], de: ['280 Nm @ 1.500', 'Kräftiger Durchzug'], ru: ['280 Н·м @ 1 500', 'Отличная тяга'] } },
          handlingAgility: { score: 7.1, badges: { en: ['Multi-Link Stability', 'Heavier Diesel Front'], de: ['Mehrlenker-Stabilität', 'Schwerere Diesel-Front'], ru: ['Стабильная многорычажка', 'Тяжелее передок'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['~35.6 m 100–0', '4× Disc Brakes'], de: ['~35,6 m 100–0', '4× Scheibenbremsen'], ru: ['~35,6 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 8.5, badges: { en: ['4.7–5.5 L/100km', '53 L (~1,040 km)'], de: ['4,7–5,5 L/100km', '53 L (~1.040 km)'], ru: ['4,7–5,5 л/100 км', 'Бак 53 л (~1 040 км)'] } },
          taxInsuranceNorm: { score: 7.6, badges: { en: ['Euro 6 (No AdBlue)', 'City Zone Friendly'], de: ['Euro 6 (ohne AdBlue)', 'Umweltzonen-tauglich'], ru: ['Euro 6 без AdBlue', 'Свободный въезд в города'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['Zero AdBlue Hardware', 'Watch DMF / 7-DCT'], de: ['Ohne AdBlue-Technik', 'ZMS / 7-DKG im Blick'], ru: ['Без затрат на AdBlue', 'Контроль ДММ / 7-DCT'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 30,000–45,000 km', de: 'Alle 30.000–45.000 km', ru: 'Каждые 30–45 тыс. км' }, action: { en: 'Replace diesel fuel filter & drain moisture trap', de: 'Kraftstofffilter tauschen & entwässern', ru: 'Замена топливного фильтра и слив конденсата' }, cost: '€95–€155' },
                { when: { en: 'Every 80,000–100,000 km', de: 'Alle 80.000–100.000 km', ru: 'Каждые 80–100 тыс. км' }, action: { en: 'Glow plugs, transmission oil & EGR valve clean', de: 'Glühkerzen, Getriebeöl & AGR-Reinigung', ru: 'Свечи накала, масло КПП и чистка EGR' }, cost: '€270–€440' }
              ],
              critical: [
                { when: { en: '145,000–195,000 km', de: '145.000–195.000 km', ru: '145–195 тыс. км' }, action: { en: 'Clutch + DMF (6-MT) or dry twin-clutch pack (7-DCT)', de: 'Kupplung + ZMS (6-Gang) bzw. Trocken-DKG-Satz (7-DKG)', ru: 'Сцепление + ДММ (6-МКПП) или блок сцеплений 7-DCT' }, cost: '€900–€1,850', risk: { en: 'Launch shudder or clutch slip under peak torque', de: 'Anfahrrupfen oder Rutschen unter vollem Drehmoment', ru: 'Вибрация на старте или пробуксовка под нагрузкой' }, damage: '€1,900–€2,900' },
                { when: { en: '130,000–190,000 km', de: '130.000–190.000 km', ru: '130–190 тыс. км' }, action: { en: 'DPF ash cleaning & copper injector washer replacement', de: 'Partikelfilter reinigen & Injektor-Kupferdichtungen', ru: 'Промывка сажевого фильтра и замена шайб форсунок' }, cost: '€430–€760', risk: { en: 'Oil dilution sludge or turbocharger overheat', de: 'Ölschlamm oder Laderschaden durch Abgasstau', ru: 'Разжижение масла или перегрев турбины' }, damage: '€1,800–€3,100' }
              ]
            }
          },
          depreciationResale: { score: 8.3, badges: { en: ['Top Diesel Demand', 'Strong Euro 6 Retention'], de: ['Meistgesuchter Diesel', 'Starker Euro-6-Restwert'], ru: ['Самый ликвидный дизель', 'Хорошо держит цену'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Casa White', code: 'WD', hex: '#f4f6f8', glow: 'rgba(244, 246, 248, 0.16)', isDefault: true },
    { name: 'Deluxe White Pearl', code: 'HW2', hex: '#eaedf0', glow: 'rgba(234, 237, 240, 0.16)' },
    { name: 'Sirius Silver Metallic', code: 'AA3', hex: '#bcc3ca', glow: 'rgba(188, 195, 202, 0.16)' },
    { name: 'Dark Gun Metal', code: 'E5B', hex: '#50565e', glow: 'rgba(80, 86, 94, 0.18)' },
    { name: 'Black Pearl', code: '1K', hex: '#14171c', glow: 'rgba(65, 76, 92, 0.18)' },
    { name: 'Track Red', code: 'FRD', hex: '#b51d29', glow: 'rgba(181, 29, 41, 0.24)' },
    { name: 'Infra Red Metallic', code: 'AA9', hex: '#8f1d2c', glow: 'rgba(143, 29, 44, 0.22)' },
    { name: 'Planet Blue Metallic', code: 'D7U', hex: '#1f4e79', glow: 'rgba(31, 78, 121, 0.22)' },
    { name: 'Sand Track Metallic', code: 'D5U', hex: '#6c6258', glow: 'rgba(108, 98, 88, 0.18)' }
  ],
  engineDates: {
    '1.4-cvvt': '06/2012–05/2018',
    '1.0-tgdi-100': '09/2015–05/2018',
    '1.0-tgdi-120': '09/2015–05/2018',
    '1.6-gdi': '06/2012–05/2018',
    '1.4-crdi': '06/2012–05/2018',
    '1.6-crdi-110': '06/2012–05/2018',
    '1.6-crdi-128': '06/2012–08/2015',
    '1.6-crdi-136': '09/2015–05/2018'
  },
  inDepth: {
    defaultEngineId: '1.6-gdi',
    defaultGroupKey: 'na-petrol',
    verdict: {
      en: 'An underrated **C-segment all-rounder** that delivers **independent multi-link rear suspension**, intuitive physical switchgear, and generous heated-seat/heated-wheel equipment for less money than a comparable VW Golf VII. The **2015 facelift** sharpened the exterior, quieted cabin insulation noticeably, and brought Euro 6 diesels without AdBlue.\n\nWhile steering feel trails the sharpest rivals and thick C-pillars make a rear camera worthwhile, mechanical reliability is genuinely strong across the board. Choose the **1.6 GDI (135 HP) 6-MT** (with a quick catalyst borescope check past 120,000 km) for hassle-free city/mixed driving, or the **1.6 CRDi (136 HP) 6-MT** for effortless motorway range.',
      de: 'Ein oft unterschätzter **Kompaktklasse-Allrounder**, der mit **serienmäßiger Mehrlenker-Hinterachse**, echter Tasten-Ergonomie und starker Ausstattung (oft inkl. Lenkrad- und Sitzheizung) preislich klar unter einem VW Golf VII liegt. Das **2015er Facelift** brachte schärfere Optik, spürbar bessere Geräuschdämmung sowie saubere Euro-6-Diesel ohne AdBlue.\n\nWährend die Lenkung weniger Sportlichkeit vermittelt als bei Focus oder Mazda 3 und breite C-Säulen eine Rückfahrkamera empfehlen, überzeugt die solide Technik im Alltag. Für Stadt und Mischbetrieb ist der **1.6 GDI (135 PS) 6-Gang** (mit kurzem Kat-Check ab 120 Tkm) erste Wahl, für Vielfahrer der **1.6 CRDi (136 PS) 6-Gang**.',
      ru: 'Недооценённый **хэтчбек C-класса**, предлагающий **независимую заднюю многорычажку**, удобные физические кнопки и богатое тёплое оснащение (подогрев руля и сидений) заметно дешевле VW Golf VII. **Рестайлинг 2015 года** улучшил шумоизоляцию, освежил внешность и принёс дизели Euro 6 без системы AdBlue.\n\nРуль здесь менее азартный, чем у Focus или Mazda 3, а широкие стойки требуют камеры заднего вида, однако по надёжности модель очень крепка. Для города и смешанного режима оптимален **1.6 GDI (135 л.с.) на 6-МКПП** (с проверкой катализатора после 120 тыс. км), а для трассы — **1.6 CRDi (136 л.с.)**.'
    },
    engineCosts: {
      '1.4-cvvt': { group: 'na-petrol', avgFuelL100: 6.7, fuelPrice: 1.72, tax: 105, ins: 520, service: 210 },
      '1.0-tgdi-100': { group: 'turbo-petrol', avgFuelL100: 6.2, fuelPrice: 1.72, tax: 78, ins: 530, service: 235 },
      '1.0-tgdi-120': { group: 'turbo-petrol', avgFuelL100: 6.4, fuelPrice: 1.72, tax: 82, ins: 560, service: 245 },
      '1.6-gdi': { group: 'na-petrol', avgFuelL100: 6.8, fuelPrice: 1.72, tax: 130, ins: 580, service: 230 },
      '1.4-crdi': { group: 'diesel', avgFuelL100: 4.9, fuelPrice: 1.66, tax: 195, ins: 580, service: 265 },
      '1.6-crdi-110': { group: 'diesel', avgFuelL100: 5.0, fuelPrice: 1.66, tax: 215, ins: 610, service: 280 },
      '1.6-crdi-128': { group: 'diesel', avgFuelL100: 5.3, fuelPrice: 1.66, tax: 235, ins: 640, service: 295 },
      '1.6-crdi-136': { group: 'diesel', avgFuelL100: 5.1, fuelPrice: 1.66, tax: 215, ins: 630, service: 290 }
    },
    groups: {
      'na-petrol': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Mid-Upper Tier', note: 'Low engine defect rate; rear brakes and axle bushes age with mileage.' },
            { source: 'ADAC Pannenstatistik', value: 'Dependable', note: 'Chain-driven 1.4/1.6 petrols rarely suffer roadside breakdowns.' },
            { source: 'Owner Survey', value: '93.8% Satisfaction', note: 'Owners praise equipment value, cabin space, and predictable running bills.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Mittelfeld+', note: 'Stabile Motoren; ab 7+ Jahren hintere Bremsen & Achsbuchsen prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'Ketten-Saugbenziner bleiben im Alltag äußerst selten liegen.' },
            { source: 'Käufer-Feedback', value: '93,8 % Zufriedenheit', note: 'Gelobt werden Ausstattung fürs Geld, Platzangebot und günstige Wartung.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Надёжные моторы; с возрастом проверяйте задние тормоза и сайлентблоки.' },
            { source: 'ADAC Pannenstatistik', value: 'Надёжный', note: 'Цепные атмосферники крайне редко подводят в дороге.' },
            { source: 'Опрос владельцев', value: '93,8% довольных', note: 'Хвалят богатое оснащение за свои деньги, простор и недорогой сервис.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check front brake discs and ABS tone rings for rust scale on low-mileage city cars.',
            'Verify smooth electric power steering assist through all three FlexSteer modes.',
            'Ask whether the optional 6-DCT clutch actuator adaptation was ever required (if automatic).'
          ],
          de: [
            'Bremsscheiben und ABS-Ringe bei wenig gefahrenen Stadtwagen auf Rostansatz prüfen.',
            'Alle drei FlexSteer-Lenkmodi (Comfort/Normal/Sport) auf ruckfreie Unterstützung testen.',
            'Beim seltenen 6-DKG prüfen, ob bereits Kupplungs-Anlernvorgänge nötig waren.'
          ],
          ru: [
            'На городских машинах с малым пробегом осмотрите тормозные диски и кольца ABS на ржавчину.',
            'Проверьте работу всех трёх режимов FlexSteer (Comfort / Normal / Sport) без рывков.',
            'Для редких версий 6-DCT узнайте историю адаптации или замены блока сцеплений.'
          ]
        },
        savingsNote: {
          en: 'No turbocharger, DPF, or dual-mass flywheel keeps annual servicing roughly €150–€350 cheaper than equivalent turbo-diesel hatchbacks.',
          de: 'Ohne Turbolader, DPF und ZMS bleiben die jährlichen Servicekosten spürbar niedriger als bei gleich alten Turbo-Dieseln.',
          ru: 'Отсутствие турбины, DPF и двухмассового маховика заметно снижает расходы на содержание на фоне турбодизелей.'
        },
        market: {
          supplyDemand: {
            en: 'Clean petrol 1.6 GDI Spirit/Vision hatchbacks sell rapidly to private family buyers.',
            de: 'Gepflegte 1.6 GDI Benziner (Vision / Spirit) sind bei Privatkäufern sehr begehrt.',
            ru: 'Ухоженные бензиновые 1.6 GDI в средних и богатых комплектациях быстро находят покупателя.'
          },
          sweetSpot: {
            en: '2015–2018 Facelift Spirit 1.6 GDI 6-MT under 100,000 km (€8,500–€10,600).',
            de: '2015–2018 Facelift Spirit 1.6 GDI 6-Gang unter 100.000 km (8.500–10.600 €).',
            ru: 'Рестайлинг 2015–2018 Spirit 1.6 GDI 6-МКПП с пробегом до 100 тыс. км (€8 500–10 600).'
          },
          outlook3to5yr: {
            en: 'Steady value (~€5,800–€7,400 in 3–5 yrs) backed by demand for simple non-turbo petrols.',
            de: 'Stabiler Restwert (ca. 5.800–7.400 € in 3–5 Jahren) dank Nachfrage nach Saugbenzinern.',
            ru: 'Устойчивая цена (€5 800–7 400 через 3–5 лет) благодаря спросу на простые атмосферники.'
          }
        },
        watchoutExtra: {
          en: [
            'Check rear wiper spindle and tailgate microswitch button for winter water ingress.',
            'Verify whether original 7-year factory warranty service stamps are uninterrupted.'
          ],
          de: [
            'Heckwischerwelle und Heckklappen-Taster auf Feuchtigkeit und Korrosion prüfen.',
            'Lückenlose Serviceheft-Einträge (7-Jahre-Garantiehistorie) stärken das Vertrauen.'
          ],
          ru: [
            'Проверьте работу кнопки открытия багажника и ось заднего дворника после мойки.',
            'Полная сервисная книжка (7-летняя гарантийная история) подтверждает уход.'
          ]
        }
      },
      'turbo-petrol': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Good Facelift Age', note: '2015–2018 cars pass chassis inspections cleanly; check rear calipers.' },
            { source: 'ADAC Pannenstatistik', value: 'Mid-Pack Turbo', note: 'Oil-interval discipline strongly decides turbo and actuator longevity.' },
            { source: 'Owner Survey', value: '91.5% Satisfaction', note: 'Liked for town punch and trim kit; mixed feedback on motorway economy.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Gutes Facelift-Niveau', note: 'Junge 2015–2018er meist unauffällig; hintere Bremssättel prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Solides Mittelfeld', note: 'Kurze Ölwechsel entscheiden klar über Turbo- und Aktuator-Haltbarkeit.' },
            { source: 'Käufer-Feedback', value: '91,5 % Zufriedenheit', note: 'Stadt-Spritzigkeit und Ausstattung top; Autobahntempo kostet Sprit.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Хороший уровень 2015+', note: 'Свежие рестайлинги проходят техосмотр уверенно; следите за суппортами.' },
            { source: 'ADAC Pannenstatistik', value: 'Средний рейтинг', note: 'Ресурс турбины напрямую зависит от частоты замены масла.' },
            { source: 'Опрос владельцев', value: '91,5% довольных', note: 'Хвалят городскую тягу и опции, но отмечают рост расхода на трассе.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check turbo oil feed and return lines underneath for dampness or baked oil crust.',
            'Confirm cooling fan cycles cleanly in stationary traffic after a brisk test run.',
            'Test A/C condenser cooling at idle (stone chips on lower grille can pierce early condensers).'
          ],
          de: [
            'Ölleitungen am Turbolader von unten auf Schwitzen oder verkokte Krusten prüfen.',
            'Nach flotter Fahrt im Stand prüfen, ob der Kühlerlüfter sauber anläuft und regelt.',
            'Klimaanlage im Stand auf volle Kühlleistung testen (Steinschlag am Kondensator häufig).'
          ],
          ru: [
            'Осмотрите трубки подачи и слива масла турбины снизу на предмет запотевания.',
            'После активной поездки проверьте корректное срабатывание вентилятора радиатора.',
            'Оцените эффективность кондиционера на холостых (конденсор уязвим для камней).'
          ]
        },
        savingsNote: {
          en: 'Ultra-low road tax and insurance on 998 cc help offset shorter 10,000 km synthetic oil intervals.',
          de: 'Winzige 998-ccm-Steuer und günstige Versicherung gleichen kürzere 10.000-km-Ölwechsel gut aus.',
          ru: 'Минимальный налог за 998 куб. см компенсирует более частую замену качественного синтетического масла.'
        },
        market: {
          supplyDemand: {
            en: 'Common on 2016–2018 German/EU facelift stock, often heavily equipped in GT-Line or Edition 7.',
            de: 'Häufig als 2016–2018er Facelift im Angebot, oft gut ausgestattet als GT-Line oder Spirit.',
            ru: 'Много рестайлинговых машин 2016–2018 годов из ЕС, нередко в богатой версии GT-Line.'
          },
          sweetSpot: {
            en: '2016–2018 1.0 T-GDI 120 HP Spirit or GT-Line with documented annual oil changes (€9,000–€11,200).',
            de: '2016–2018 1.0 T-GDI 120 PS Spirit oder GT-Line mit belegtem Jahres-Ölservice (9.000–11.200 €).',
            ru: '2016–2018 1.0 T-GDI 120 л.с. Spirit или GT-Line с историей ежегодного ТО (€9 000–11 200).'
          },
          outlook3to5yr: {
            en: 'Moderate depreciation (~€6,000–€7,600 in 3–5 yrs) — clean 120 HP versions hold stronger appeal than 100 HP.',
            de: 'Normaler Wertverlust (ca. 6.000–7.600 € in 3–5 Jahren) — 120 PS bleiben gefragter als 100 PS.',
            ru: 'Умеренное падение цены (€6 000–7 600 через 3–5 лет) — версия 120 л.с. ликвиднее 100-сильной.'
          }
        },
        watchoutExtra: {
          en: [
            'Verify boost solenoid valves and intercooler hoses show no whistling under full throttle.',
            'Inspect clutch bite point carefully if the car lived mainly in dense city traffic.'
          ],
          de: [
            'Ladedruckregelventil und Ladeluftschläuche unter Volllast auf Pfeifgeräusche prüfen.',
            'Bei reinen Stadtfahrzeugen Schleifpunkt und Druckpunkt der Kupplung genau testen.'
          ],
          ru: [
            'При полном газе прислушайтесь к патрубкам интеркулера на отсутствие свиста подсоса/утечки.',
            'На городских машинах внимательно проверьте остаточный ход сцепления.'
          ]
        }
      },
      'diesel': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Long-Haul Record', note: 'High-mileage fleet cars need brake, bush, and exhaust-leak checks.' },
            { source: 'ADAC Pannenstatistik', value: 'Above Average', note: 'U2 chain diesels prove tougher than many rival belt diesels.' },
            { source: 'Owner Survey', value: '93.1% Satisfaction', note: 'Praised for 1,000+ km tank range and no AdBlue hardware.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solide Langstrecken-Werte', note: 'Bei hohen Kilometerständen Achsbuchsen, Bremsen und Auspuff prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Überdurchschnittlich', note: 'U2-Ketten-Diesel halten besser durch als viele Zahnriemen-Rivalen.' },
            { source: 'Käufer-Feedback', value: '93,1 % Zufriedenheit', note: 'Über 1.000 km Reichweite ohne AdBlue werden im Alltag sehr geschätzt.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкий трассовый боец', note: 'На больших пробегах проверяйте сайлентблоки, тормоза и выхлоп.' },
            { source: 'ADAC Pannenstatistik', value: 'Выше среднего', note: 'Цепные дизели U2 надёжнее многих ременных конкурентов.' },
            { source: 'Опрос владельцев', value: '93,1% довольных', note: 'Ценят запас хода свыше 1 000 км и отсутствие системы AdBlue.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check oil cooler / filter housing seal for slow oil drips onto the front subframe.',
            'Inspect intercooler bottom corners for stone-chip oil mist indicating small boost leaks.',
            'Verify glow-plug relay and AGM/EFB battery health before winter cold starts.'
          ],
          de: [
            'Ölkühler- / Filtergehäusedichtung auf leichten Ölverlust am Vorderachsträger kontrollieren.',
            'Untere Ecken des Ladeluftkühlers auf Ölnebel durch Steinschläge prüfen.',
            'Glühkerzen-Relais und Zustand der Start-Stopp-Batterie vor dem Winter checken.'
          ],
          ru: [
            'Осмотрите корпус масляного фильтра и теплообменника на следы течи масла на подрамник.',
            'Проверьте нижние углы интеркулера на масляное запотевание от камней.',
            'Проверьте исправность блока розжига свечей накала и ресурс усиленного аккумулятора.'
          ]
        },
        savingsNote: {
          en: '1,000+ km fuel range and zero AdBlue SCR maintenance make the 1.6 CRDi 136 one of the lowest-risk Euro 6 commuters.',
          de: 'Über 1.000 km Reichweite ohne AdBlue-System machen den 1.6 CRDi 136 zum risikoarmen Langstrecken-Sparer.',
          ru: 'Запас хода свыше 1 000 км и отсутствие системы AdBlue делают 1.6 CRDi 136 одним из самых выгодных дизелей для трассы.'
        },
        market: {
          supplyDemand: {
            en: 'Wide selection on the European market; clean Euro 6 136 HP facelift cars move noticeably faster than Euro 5.',
            de: 'Großes Angebot auf dem Gebrauchtwagenmarkt; saubere Euro-6-Modelle (136 PS) verkaufen sich klar besser als Euro 5.',
            ru: 'Широкий выбор на рынке; ухоженные рестайлинги Euro 6 (136 л.с.) намного востребованнее старых Euro 5.'
          },
          sweetSpot: {
            en: '2016–2018 Facelift 1.6 CRDi 136 HP 6-MT Spirit / Vision under 130,000 km (€8,800–€11,000).',
            de: '2016–2018 Facelift 1.6 CRDi 136 PS 6-Gang Spirit / Vision unter 130.000 km (8.800–11.000 €).',
            ru: 'Рестайлинг 2016–2018 1.6 CRDi 136 л.с. 6-МКПП Spirit / Vision до 130 тыс. км (€8 800–11 000).'
          },
          outlook3to5yr: {
            en: 'Euro 6 136 HP holds steady (~€5,800–€7,400 in 3–5 yrs); older Euro 5 128 HP softens faster.',
            de: 'Euro-6-136-PS bleibt stabil (ca. 5.800–7.400 € in 3–5 Jahren); ältere Euro 5 geben stärker nach.',
            ru: 'Euro 6 (136 л.с.) уверенно держит цену (€5 800–7 400 через 3–5 лет); ранние Euro 5 дешевеют быстрее.'
          }
        },
        watchoutExtra: {
          en: [
            'Inspect clutch slave cylinder and pedal return smoothness on high-mileage manual cars.',
            'Check fuel return hoses and primer pump for air-bubble cold-start hesitation.'
          ],
          de: [
            'Kupplungsnehmerzylinder und Rückstellkraft des Pedals bei hohen Laufleistungen testen.',
            'Kraftstoff-Rücklaufleitungen auf Porosität und verzögerten Kaltstart kontrollieren.'
          ],
          ru: [
            'На больших пробегах проверьте рабочий цилиндр сцепления и лёгкость возврата педали.',
            'Осмотрите обратку топлива на герметичность, чтобы не было долгой прокрутки на холодную.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2015 Facelift & Annual Updates (2012–2018)', de: '2015 Facelift & Modellpflege (2012–2018)', ru: 'Рестайлинг 2015 и обновления (2012–2018)' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'attract',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Attract', de: 'Attract', ru: 'Attract' },
          delta: { en: '-€1,200 – €1,800', de: '-1.200 – 1.800 €', ru: '-€1 200 – €1 800' },
          isSweetSpot: false,
          summary: {
            en: 'Plain fleet/budget spec with steel wheels, manual AC, and no rear parking aids.',
            de: 'Schlichte Basis mit Stahlfelgen, manueller Klima und ohne Einparkhilfe.',
            ru: 'Базовая версия на стальных дисках, с кондиционером и без парктроников.'
          },
          highlights: {
            en: ['Manual AC', '15" Steel Wheels', '6 Airbags + ESC'],
            de: ['Manuelle Klima', '15"-Stahlräder', '6 Airbags + ESP'],
            ru: ['Кондиционер', 'Штамповки 15"', '6 подушек + ESP']
          }
        },
        {
          id: 'edition-7',
          tierClass: 'tier-2',
          tier: { en: 'Entry+', de: 'Einstieg+', ru: 'Начальная+' },
          name: { en: 'Edition 7', de: 'Edition 7', ru: 'Edition 7' },
          delta: { en: '-€700 – €1,200', de: '-700 – 1.200 €', ru: '-€700 – €1 200' },
          isSweetSpot: false,
          summary: {
            en: 'Popular German volume trim adding Bluetooth, heated mirrors, LED DRLs, and often sensors.',
            de: 'Beliebter Volumen-Einstieg mit Bluetooth, beheizten Spiegeln, LED-Tagfahrlicht und oft PDC.',
            ru: 'Популярная версия с Bluetooth, подогревом зеркал, ДХО и часто парктрониками.'
          },
          highlights: {
            en: ['Bluetooth + USB', 'LED DRLs', 'Cruise Control (Often)'],
            de: ['Bluetooth + USB', 'LED-Tagfahrlicht', 'Tempomat (meist)'],
            ru: ['Bluetooth + USB', 'Светодиодные ДХО', 'Круиз-контроль']
          }
        },
        {
          id: 'vision',
          tierClass: 'tier-4',
          tier: { en: 'Mid', de: 'Mitte', ru: 'Средняя' },
          name: { en: 'Vision', de: 'Vision', ru: 'Vision' },
          delta: { en: '-€300 – €600', de: '-300 – 600 €', ru: '-€300 – €600' },
          isSweetSpot: false,
          summary: {
            en: 'Strong everyday mid-spec with 16" alloys, heated seats, heated steering wheel, and rear sensors.',
            de: 'Starke Mitte mit 16"-Alus, Sitz- & Lenkradheizung, Einparkhilfe hinten und Ladeboden-Fach.',
            ru: 'Отличная середина: литые диски 16", подогрев кресел и руля, задние датчики.'
          },
          highlights: {
            en: ['Heated Seats & Wheel', '16" Alloy Wheels', 'Rear Park Sensors'],
            de: ['Sitz- & Lenkradheizung', '16"-Alufelgen', 'Parksensoren hinten'],
            ru: ['Подогрев сидений/руля', 'Литые диски 16"', 'Парктроник сзади']
          }
        },
        {
          id: 'spirit',
          tierClass: 'tier-6',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Spirit', de: 'Spirit', ru: 'Spirit' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: {
            en: 'Best all-round value: dual-zone climate, 7" nav + camera, keyless, xenon/cornering lamps, and 17" alloys.',
            de: 'Preis-Leistungs-Tipp: 2-Zonen-Klimaautomatik, 7"-Navi + Kamera, Keyless, Abbiegelicht & 17"-Alus.',
            ru: 'Лучший баланс: 2-зонный климат, 7" навигация + камера, бесключевой доступ и диски 17".'
          },
          highlights: {
            en: ['Dual-Zone Climate', '7" Nav + Rear Camera', 'Keyless + Folding Mirrors'],
            de: ['2-Zonen-Klimaautomatik', '7"-Navi + Kamera', 'Keyless + Klappspiegel'],
            ru: ['2-зонный климат', 'Экран 7" + камера', 'Бесключевой доступ']
          }
        },
        {
          id: 'gt-line',
          tierClass: 'tier-7',
          tier: { en: 'Sport Trim', de: 'Sport-Optik', ru: 'Спорт-обвес' },
          name: { en: 'GT-Line', de: 'GT-Line', ru: 'GT-Line' },
          delta: { en: '+€600 – €1,200', de: '+600 – 1.200 €', ru: '+€600 – €1 200' },
          isSweetSpot: false,
          summary: {
            en: '2015+ sporty styling pack (4-dot LED fogs, twin rear exhaust tips, flat-bottom wheel) on regular engines.',
            de: 'Sportpaket ab 2015 (4-LED-Eiswürfel, Doppelauspuff, Sportlenkrad) für reguläre Motoren.',
            ru: 'Спортивный пакет с 2015 г. (ДХО «кубики льда», двойной выхлоп, скошенный руль) с обычными моторами.'
          },
          highlights: {
            en: ['4-Dot Ice-Cube LEDs', 'GT-Line Body Kit + 17"', 'Sport Steering Wheel'],
            de: ['Eiswürfel-LED-Nebel', 'GT-Line-Optik + 17"', 'Sportlenkrad'],
            ru: ['LED-кубики в бампере', 'Обвес GT-Line + 17"', 'Спортивный руль']
          }
        },
        {
          id: 'platinum',
          tierClass: 'tier-9',
          tier: { en: 'Flagship', de: 'Topmodell', ru: 'Флагман' },
          name: { en: 'Platinum Edition', de: 'Platinum Edition', ru: 'Platinum Edition' },
          delta: { en: '+€1,200 – €2,000', de: '+1.200 – 2.000 €', ru: '+€1 200 – €2 000' },
          isSweetSpot: false,
          summary: {
            en: 'Loaded top spec adding partial/full leather, xenon headlights, Supervision cluster, and driver assists.',
            de: 'Vollausstattung mit (Teil-)Leder, Xenon-Licht, Supervision-Tacho und Assistenten (Totwinkel/Spur).',
            ru: 'Максимум опций: комбинированная/полная кожа, ксенон, приборка Supervision и ассистенты.'
          },
          highlights: {
            en: ['Xenon Headlights', 'Leather + Supervision TFT', 'BSD / Lane / Park Assist'],
            de: ['Xenon-Scheinwerfer', 'Leder + Supervision-Display', 'Totwinkel-/Spurwarner'],
            ru: ['Ксеноновые фары', 'Кожа + TFT-приборка', 'Контроль слепых зон']
          }
        }
      ],
      matrix: [
        { feature: { en: 'Air Conditioning / Dual-Zone', de: 'Klima / 2-Zonen-Automatik', ru: 'Кондиционер / 2-зон. климат' }, vals: ['std', 'std', 'opt', 'std', 'std', 'std'] },
        { feature: { en: '16"–17" Alloy Wheels', de: '16"–17"-Alufelgen', ru: 'Литые диски 16"–17"' }, vals: ['no', 'opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Heated Seats & Steering Wheel', de: 'Sitz- & Lenkradheizung', ru: 'Подогрев сидений и руля' }, vals: ['no', 'opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Rear Parking Sensors', de: 'Parksensoren hinten', ru: 'Задний парктроник' }, vals: ['no', 'opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: '7" Navigation & Rear Camera', de: '7"-Navi & Rückfahrkamera', ru: 'Экран 7" и камера' }, vals: ['no', 'no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Keyless Entry & Power-Fold Mirrors', de: 'Keyless & Klappspiegel', ru: 'Бесключевой доступ и зеркала' }, vals: ['no', 'no', 'no', 'std', 'std', 'std'] },
        { feature: { en: 'Xenon Lights & Blind-Spot Tech', de: 'Xenon & Totwinkelwarner', ru: 'Ксенон и слепые зоны' }, vals: ['no', 'no', 'no', 'opt', 'opt', 'std'] },
        { feature: { en: 'Leather Seats & Supervision TFT', de: 'Ledersitze & Supervision-Tacho', ru: 'Кожа и приборка Supervision' }, vals: ['no', 'no', 'no', 'opt', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: [
          'Spirit and Platinum Edition trims deliver strong everyday value, bundling heated steering wheel, heated seats, dual-zone climate, and camera at budget hatchback prices.',
          'Look for 2016–2018 7-inch navigation models if native Apple CarPlay and Android Auto mirroring matter to you.'
        ],
        de: [
          'Spirit und Platinum Edition bieten herausragendes Preis-Leistungs-Verhältnis mit Lenkrad-/Sitzheizung, Klimaautomatik und Kamera.',
          'Modelle ab Baujahr 2016 mit dem aktualisierten 7-Zoll-Navi unterstützen direkt Apple CarPlay und Android Auto.'
        ],
        ru: [
          'Версии Spirit и Platinum Edition выделяются соотношением цены и оснащения: подогревы руля и кресел, 2-зонный климат и камера.',
          'На машинах 2016–2018 годов с 7-дюймовой навигацией появилась штатная поддержка Apple CarPlay и Android Auto.'
        ]
      },
      cabinByPowertrain: {
        petrol: {
          en: '1.4 CVVT and 1.6 GDI idle near-silently at city stops; 1.0 T-GDI adds a mild 3-cylinder thrum under acceleration.',
          de: '1.4 CVVT und 1.6 GDI laufen im Stadtverkehr sehr ruhig; der 1.0 T-GDI knurrt beim Beschleunigen typisch dreizylindrig.',
          ru: 'Атмосферники 1.4 и 1.6 GDI почти не слышны на холостых; 1.0 T-GDI при разгоне издаёт характерный трёхцилиндровый рокот.'
        },
        diesel: {
          en: 'Cold-start diesel clatter settles cleanly at motorway cruise, especially inside the better-insulated 2015+ facelift cabin.',
          de: 'Im Kaltlauf hörbares Diesel-Nageln tritt bei Autobahntempo — vor allem ab dem gedämmten 2015er Facelift — angenehm zurück.',
          ru: 'Холодный дизельный рокот быстро утихает на трассе, особенно в более тихом рестайлинге 2015+.'
        }
      },
      faceliftUpgrades: {
        en: [
          '2015 Facelift (Mid-Cycle): Sharper angular bumpers with chrome fog bezels, revised chrome tiger-nose grille, LED tail lights, extra bulkhead/floor acoustic insulation, and Torque Vectoring.',
          '2015 Powertrain Overhaul: Introduced the 1.0 T-GDI 3-cylinder (100/120 HP), boosted 1.6 CRDi to 136 HP (Euro 6 without AdBlue) + 7-DCT option, and launched GT-Line trim.',
          '2016–2018 Update: Upgraded 7" touchscreen navigation gained Apple CarPlay / Android Auto, Blind-Spot Detection, Rear Cross-Traffic Alert, and Speed Limit Info.'
        ],
        de: [
          '2015 Facelift: Markantere Stoßfänger mit Chrom-Nebelrahmen, überarbeiteter Grill, LED-Rückleuchten, verbesserte Spritzwand-/Bodendämmung und Torque Vectoring.',
          '2015 Motoren-Update: Neuer 1.0 T-GDI Dreizylinder (100/120 PS), erstarkter 1.6 CRDi mit 136 PS (Euro 6 ohne AdBlue) + 7-Gang-DKG sowie neue Linie GT-Line.',
          '2016–2018 Pflege: Aktualisiertes 7-Zoll-Navi erhielt Apple CarPlay / Android Auto sowie optional Totwinkel-, Querverkehrs- und Verkehrszeichenassistenten.'
        ],
        ru: [
          'Рестайлинг 2015: Новые бамперы с хромированной окантовкой противотуманок, обновлённая решётка, LED-фонари, усиленная шумоизоляция щита/пола и Torque Vectoring.',
          'Обновление моторов 2015: Появились турбо-тройка 1.0 T-GDI (100/120 л.с.), 1.6 CRDi на 136 л.с. (Euro 6 без AdBlue) с роботом 7-DCT и комплектация GT-Line.',
          'Модернизация 2016–2018: Мультимедиа 7" получила Apple CarPlay / Android Auto, а список опций пополнили контроль слепых зон, RCTA и чтение знаков.'
        ]
      }
    }
  }
});
