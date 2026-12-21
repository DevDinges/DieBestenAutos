// AutoDuel Vehicle Data — Audi A6 (C7 / 4G) (2011–2018)
// Exhaustive European lineup (17 engines, no S6/RS6). Hero visual: Facelift Avant Business Trim (Florettsilber).
registerAutoDuelVehicle({
  roster: {
    id: 'audi-a6-c7',
    number: '40',
    carType: 'sedan',
    gridOrder: 40,
    gridLabel: 'Audi A6 (C7)',
    yearMake: '2011-2018 AUDI',
    shortTitle: 'Audi A6 (C7)',
    fullName: '2011-2018 Audi A6 (C7 / 4G)',
    rarityClass: 'rarity-epic',
    rarityLabel: { en: 'EXECUTIVE CRUISER', de: 'OBERKLASSE-KOMBI', ru: 'БИЗНЕС-КЛАСС' },
    drivetrain: 'FWD',
    image: 'assets/audi-a6-c7.webp',
    defaultEngineId: '2.0-tdi-190',
    productionSite: {
      country: 'DE',
      en: 'Germany (Neckarsulm)',
      de: 'Deutschland (Neckarsulm)',
      ru: 'Германия (Неккарзульм)'
    },

    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecMod',
      rideTuning: {
        en: 'Supple 5-Link Aluminum / Opt. Air Suspension',
        de: 'Souveränes 5-Lenker-Alufahrwerk / Opt. Luftfederung',
        ru: 'Плавная 5-рычажная подвеска / опц. пневма'
      },
      highwayNoise: {
        en: '~65 dB · Quiet Executive Cabin',
        de: '~65 dB · Sehr leise Business-Kabine',
        ru: '~65 дБ · Очень тихий бизнес-салон'
      },
      cabinMaterials: {
        en: 'Soft-Touch Dash · Aluminum / Wood Inlays',
        de: 'Soft-Touch-Cockpit · Alu- oder Holzeinlagen',
        ru: 'Мягкий пластик · Вставки алюминия / дерева'
      },
      controls: {
        en: 'MMI Rotary Dial · Physical Climate Knobs',
        de: 'MMI-Drehdrücksteller · Echte Klimaregler',
        ru: 'Шайба MMI · Физические регуляторы климата'
      },
      turningCircle: '11.9 m',
      visibility: {
        en: 'Clear Front · Wide Avant D-Pillars',
        de: 'Gute Frontsicht · Breite Avant-D-Säulen',
        ru: 'Хороший обзор вперёд · Широкие стойки Avant'
      },
      euroNcap: '★★★★★ (2011)',
      safetyTech: {
        en: '✓ ESP · ✓ 6 Airbags · Opt. Pre Sense / Night Vision',
        de: '✓ ESP · ✓ 6 Airbags · Opt. Pre Sense / Nachtsicht',
        ru: '✓ ESP · ✓ 6 подушек · Опц. Pre Sense / ночное видение'
      },
      rearRoom: {
        en: 'Generous Executive Rear Legroom',
        de: 'Großzügige Beinfreiheit im Fond',
        ru: 'Просторный задний ряд для взрослых'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Wide Rear Door Opening',
        de: '✓ 2× ISOFIX · Weiter Einstieg hinten',
        ru: '✓ 2× ISOFIX · Широкий задний проём'
      },
      bootVolume: '565 L / 1,680 L',
      seatUtility: {
        en: '40/20/40 Split-Fold · Flat Avant Bay',
        de: '40/20/40 teilbar · Ebener Avant-Laderaum',
        ru: 'Спинка 40/20/40 · Ровный пол Avant'
      },
      payloadRoof: '590 kg · 100 kg Roof',
      gearbox: '@dsg7Wet',
      clutchDmf: '@dualClutchWet',
      driveline: 'FWD · Open Diff',
      chassisFeel: {
        en: 'Planted High-Speed Autobahn Cruiser',
        de: 'Souveräner Autobahn-Gleiter mit ruhiger Lenkung',
        ru: 'Уверенный лайнер для высоких скоростей'
      },
      tractionDiff: {
        en: 'FWD · Electronic Traction Control',
        de: 'FWD · Elektronische Traktionskontrolle',
        ru: 'FWD · Электронная антипробуксовка'
      },
      braking1000: '~34.8 m',
      brakeSetup: '@discs4',
      valueRetention: '@retHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Audi 0B1/0B2 6-Speed Longitudinal Manual', de: 'Audi 0B1/0B2 6-Gang-Längs-Schaltgetriebe', ru: 'Audi 0B1/0B2 6-ст. продольная МКПП' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
            { k: 'fluidService', v: { en: '75W Gear Oil (~100,000–120,000 km)', de: '75W Getriebeöl (~100.000–120.000 km)', ru: 'Масло 75W (~100–120 тыс. км)' } }
          ],
          note: { en: 'Sturdy manual box for high-mileage buyers avoiding automatic overhaul risks.', de: 'Solides Schaltgetriebe für Vielfahrer ohne Automatik-Risiko.', ru: 'Крепкая механика для тех, кто избегает затрат на автомат.' }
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
        electronicsRisk: '@elecSimpleEps'
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: '5-Link Aluminum Front / Trapezoidal Rear (Opt. Air)', de: '5-Lenker-Alu vorn / Trapezlenker hinten (Opt. Luft)', ru: '5-рычажная алюмин. спереди / трапеция сзади' } }],
          note: { en: 'Aluminum-intensive C7 shell delivers composed ride; inspect optional air struts after 140k km.', de: 'Aluminium-Karosserie sorgt für ruhiges Abrollen; optionale Luftfederbälge ab 140 Tkm prüfen.', ru: 'Алюминиевый кузов обеспечивает плавность; пневмобаллоны проверяйте после 140 тыс. км.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~65 dB(A) at 130 km/h', de: '~65 dB(A) bei 130 km/h', ru: '~65 дБ(А) при 130 км/ч' } }],
          note: { en: 'Quiet double-glazed option turns long autobahn journeys into calm executive travel.', de: 'Optionales Akustikglas macht lange Autobahnetappen ausgesprochen leise.', ru: 'Опциональные двойные стёкла делают дальние поездки по трассе очень тихими.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Soft-Touch Dash · Real Aluminum / Open-Pore Wood', de: 'Soft-Touch-Cockpit · Echtes Aluminium / Holz', ru: 'Мягкий пластик · Алюминий и настоящее дерево' } }],
          note: { en: 'One of the best-built interiors in the 2011–2018 executive segment.', de: 'Einer der hochwertigsten Innenräume der oberen Mittelklasse 2011–2018.', ru: 'Один из самых качественно собранных салонов бизнес-класса 2011–2018.' }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [{ k: 'turningDiam', v: '11.9 m' }, { k: 'bodyDimensions', v: '4,943 × 1,874 mm (Avant)' }],
          note: { en: 'Long nearly 5-meter footprint benefits greatly from front/rear sensors and camera.', de: 'Fast 5 Meter Länge machen Einparkhilfe vorn/hinten und Kamera sehr sinnvoll.', ru: 'Почти 5-метровая длина делает парктроники и камеру почти обязательными.' }
        },
        visibility: {
          specs: [{ k: 'sightlines', v: { en: 'Clear Front · Wide Avant Rear Pillars', de: 'Gute Sicht vorn · Breite D-Säulen im Avant', ru: 'Хороший обзор вперёд · Широкие стойки D' } }],
          note: { en: 'Reversing camera compensates cleanly for the long estate roofline.', de: 'Rückfahrkamera gleicht die langen hinteren Dachsäulen souverän aus.', ru: 'Камера заднего вида компенсирует массивную корму универсала.' }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [{ k: 'ncapOverall', v: '★★★★★ (2011)' }, { k: 'airbagsCount', v: { en: '6–8 Airbags', de: '6–8 Airbags', ru: '6–8 подушек' } }],
          note: { en: 'Aluminum-steel hybrid body scored strong adult occupant protection.', de: 'Alu-Stahl-Hybridkarosserie bietet starken Insassenschutz.', ru: 'Комбинированный сталь-алюминий кузов обеспечивает высокую безопасность.' }
        },
        safetyTech: {
          specs: [{ k: 'activeAssists', v: { en: '✓ ESP · Opt. ACC, Side Assist, Pre Sense Plus', de: '✓ ESP · Opt. ACC, Side Assist, Pre Sense Plus', ru: '✓ ESP · Опц. адаптивный круиз, слепые зоны, Pre Sense' } }],
          note: { en: 'Check windshield radar/camera calibration and bumper ACC sensor alignment.', de: 'Nach Steinschlag/Scheibentausch Radar- und Kamera-Kalibrierung prüfen.', ru: 'Проверьте калибровку радаров ACC и камеры после замены лобового стекла.' }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [{ k: 'wheelbase', v: '2,912 mm' }],
          note: { en: 'Long 2.91m wheelbase gives two rear adults executive-class knee room; tall centre tunnel.', de: '2,91 m Radstand bieten Oberklasse-Beinfreiheit hinten; hoher Mitteltunnel.', ru: 'Колёсная база 2,91 м даёт бизнес-простор сзади, но мешает высокий тоннель.' }
        },
        isofixEntry: {
          specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Wide Rear Doors', de: '✓ 2× ISOFIX · Weite Fondtüren', ru: '✓ 2× ISOFIX · Широкие двери' } }],
          note: { en: 'Tall door apertures simplify fitting bulky rear-facing child seats.', de: 'Große Türausschnitte erleichtern das Einsetzen großer Kindersitze.', ru: 'Широкие дверные проёмы упрощают установку детских кресел.' }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '565 L / 1,680 L (Avant) · 530 L (Sedan)' }],
          note: { en: 'Square flat Avant cargo bay with low sill; sedan offers 530 L trunk.', de: 'Gerader Avant-Kofferraum mit flacher Ladekante; Limousine bietet 530 L.', ru: 'Ровный багажник Avant с низким порогом; седан вмещает 530 л.' }
        },
        seatUtility: {
          specs: [{ k: 'foldingMech', v: { en: '40/20/40 Split-Fold · Remote Release', de: '40/20/40 umklappbar · Fernentriegelung', ru: 'Спинка 40/20/40 · Рычаги в багажнике' } }],
          note: { en: 'Ski pass-through and power tailgate (standard on many Business Avants) add daily utility.', de: 'Durchlade und elektrische Heckklappe erleichtern den Familienalltag.', ru: 'Люк для длинномеров и электропривод крышки удобны каждый день.' }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [{ k: 'maxPayload', v: '590 kg' }, { k: 'roofLoad', v: '100 kg' }],
          note: { en: 'Generous 100 kg roof load handles heavy ski boxes and bikes easily.', de: 'Starke 100 kg Dachlast tragen große Dachboxen problemlos.', ru: 'Запас 100 кг на крыше легко выдерживает большой бокс.' }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [{ k: 'kerbWeight', v: '1,690–1,950 kg' }],
          note: { en: 'Aluminum doors, fenders, and hood trim nose weight compared to steel rivals.', de: 'Alu-Haube, Kotflügel und Türen senken spürbar das Gewicht.', ru: 'Алюминиевые капот, крылья и двери снижают массу по сравнению с конкурентами.' }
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
        c7ExecutiveComfort: {
          en: 'You want true executive refinement: Quiet cabin, rich MMI interior, and effortless 160 km/h cruising make long days disappear.',
          de: 'Du suchst echte Oberklasse-Ruhe: Leises Cockpit, edle Materialien und entspanntes Reisetempo schlucken Kilometer mühelos.',
          ru: 'Ты ценишь настоящий бизнес-комфорт: Тихий салон и уверенный ход на высокой скорости не утомляют в дальней дороге.'
        },
        c7AvantUtility: {
          en: 'You need serious family cargo space: The 565–1,680 L Avant boot swallows strollers, luggage, and ski gear cleanly.',
          de: 'Du brauchst viel Kofferraum: 565–1.680 L im Avant schlucken Kinderwagen, Urlaubsgepäck und Ski problemlos.',
          ru: 'Тебе нужен большой багажник: 565–1 680 л в универсале Avant без труда вмещают всё семейное снаряжение.'
        },
        c7PetrolSmooth: {
          en: 'You avoid diesel DPF/AdBlue upkeep: Lower annual mileage or urban zones favor quiet petrol refinement.',
          de: 'Du willst keinen Diesel-Stress: Bei unter 15 Tkm/Jahr und Kurzstrecken überzeugt der ruhige Benziner.',
          ru: 'Ты избегаешь дизельного DPF/AdBlue: Для города и малых пробегов тихий бензин спокойнее.'
        },
        c7TdiAutobahn: {
          en: 'You cover 20,000+ km per year: Low-rev diesel torque delivers 950–1,150 km range between fuel stops.',
          de: 'Du fährst 20.000+ km im Jahr: Kräftiger Durchzug sorgt für 950–1.150 km Reichweite pro Tank.',
          ru: 'Ты проезжаешь 20 000+ км в год: Высокая тяга и запас хода 950–1 150 км созданы для трассы.'
        },
        c7QuattroGrip: {
          en: 'You want all-weather traction: Permanent Torsen quattro plants V6 torque reliably in rain and Alpine snow.',
          de: 'Du willst Traktion bei jedem Wetter: Permanentes Torsen-quattro bringt die Kraft souverän auf Nässe und Schnee.',
          ru: 'Тебе нужен полный привод: Постоянный Torsen quattro уверенно реализует тягу в дождь и снег.'
        },
        c7BitdiThrust: {
          en: 'You crave V8-like diesel pull: Twin-turbo 650 Nm BiTDI pairs sports-car overtaking with ZF 8HP durability.',
          de: 'Du willst V8-Durchzug im Kombi: 650 Nm Biturbo und robuste ZF-8HP-Automatik liefern brachiale Elastizität.',
          ru: 'Тебе нужна ураганная тяга: Битурбо 650 Н·м и надёжный автомат ZF 8HP дарят динамику спорткара.'
        },
        c7BigFootprint: {
          en: 'You park in tight city garages: At nearly 5 meters long, the C7 feels noticeably bulky in narrow European spaces.',
          de: 'Du parkst in engen Innenstadt-Garagen: Fast 5 Meter Länge wirken in schmalen Parklücken spürbar sperrig.',
          ru: 'Ты часто паркуешься в тесных дворах: Почти 5 метров длины требуют просторных мест.'
        },
        c7PremiumRepairBills: {
          en: 'You expect compact-car repair quotes: Aluminum suspension arms, V6 chains, and S tronic mechatronics carry executive bills.',
          de: 'Du kalkulierst Kleinwagen-Werkstattpreise: Alu-Querlenker, V6-Ketten und S-tronic kosten Oberklasse-Budget.',
          ru: 'Ты ждёшь цен на ТО как у компакта: Многорычажка, цепи V6 и S tronic требуют бизнес-бюджета.'
        },
        c7NoShortTrips: {
          en: 'You drive mostly short 5 km errands: Diesel EGR, DPF, and dual-mass flywheel hate constant cold city runs.',
          de: 'Du fährst meist nur 5 km Kurzstrecke: AGR, DPF und ZMS leiden massiv unter ständigem Kaltbetrieb.',
          ru: 'Ты ездишь короткими поездками по 5 км: EGR, DPF и маховик быстро устают в холодном городе.'
        },
        c7MultitronicWatch: {
          en: 'You want worry-free urban automatics: Pre-facelift FWD multitronic CVT units demand strict fluid care and gentle launches.',
          de: 'Du willst maximale Automatik-Sorglosigkeit: Vorfacelift-multitronic verlangt penible Ölwechsel und sanftes Anfahren.',
          ru: 'Ты боишься вариаторов: Дорестайлинговый multitronic требует частой замены масла и бережного старта.'
        },
        c7HighTaxFuel: {
          en: 'You prioritize lowest fuel and insurance bills: Big-displacement V6/BiTDI versions drink more and sit in higher cost bands.',
          de: 'Du suchst niedrigste Fixkosten: Starke V6- und Biturbo-Modelle verbrauchen mehr und kosten höhere Steuer & Versicherung.',
          ru: 'Ты считаешь каждый евро налога: Мощные V6 и BiTDI дороже в топливе, налоге и страховке.'
        }
      }
    },
    buyerFitGroups: {
      'c7-petrol': {
        summary: {
          en: 'Refined, quiet executive petrol cruiser ideal for moderate annual mileage and urban low-emission zones.',
          de: 'Kultivierter, leiser Business-Benziner für moderate Jahreskilometer und entspanntes Stadtfahren.',
          ru: 'Тихий и культурный бизнес-бензин для умеренных пробегов и городского режима.'
        },
        ideal: ['c7ExecutiveComfort', 'c7AvantUtility', 'c7PetrolSmooth'],
        skip: ['c7BigFootprint', 'c7PremiumRepairBills', 'c7MultitronicWatch']
      },
      'c7-diesel-4': {
        summary: {
          en: 'Germany’s quintessential long-distance business Avant balancing low fuel spend, big range, and premium comfort.',
          de: 'Der typische deutsche Langstrecken-Avant: niedriger Verbrauch, riesige Reichweite und ruhiger Komfort.',
          ru: 'Эталонный дальнобойный универсал для Европы: низкий расход, огромный запас хода и тихий салон.'
        },
        ideal: ['c7TdiAutobahn', 'c7ExecutiveComfort', 'c7AvantUtility'],
        skip: ['c7NoShortTrips', 'c7BigFootprint', 'c7PremiumRepairBills']
      },
      'c7-v6-diesel': {
        summary: {
          en: 'Silky 3.0 V6 TDI authority with effortless autobahn passing; budget carefully for timing chain and S tronic upkeep.',
          de: 'Souveräner 3.0 V6 TDI mit mühelosem Durchzug; Budget für Steuerkette und S-tronic einplanen.',
          ru: 'Благородная тяга 3.0 V6 TDI для быстрой трассы; закладывайте бюджет на цепи и S tronic.'
        },
        ideal: ['c7TdiAutobahn', 'c7QuattroGrip', 'c7ExecutiveComfort'],
        skip: ['c7NoShortTrips', 'c7PremiumRepairBills', 'c7HighTaxFuel']
      },
      'c7-bitdi': {
        summary: {
          en: 'Flagship twin-turbo diesel rocket pairing 650 Nm punch with the bulletproof ZF 8HP torque converter.',
          de: 'Souveränes Biturbo-Flaggschiff mit 650 Nm Schub und extrem robuster ZF-8HP-Wandlerautomatik.',
          ru: 'Флагманский битурбо-дизель: 650 Н·м тяги и сверхнадёжный классический автомат ZF 8HP.'
        },
        ideal: ['c7BitdiThrust', 'c7QuattroGrip', 'c7ExecutiveComfort'],
        skip: ['c7NoShortTrips', 'c7PremiumRepairBills', 'c7HighTaxFuel']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Aluminum-Steel Hybrid Body Resists Rust — Check Control Arms',
          strengths: ['Aluminum hood, fenders, doors, and tailgate eliminate outer-panel rust concerns.', 'Galvanized steel floorpan holds up remarkably well across salted winters.'],
          watchouts: ['Heavy front 5-link aluminum control-arm bushes wear noticeably after 120,000–160,000 km.', 'Panoramic sunroof drains (if fitted) and Avant rear washer hose require periodic checks.'],
          beforeYouBuy: ['Drive over speed bumps at low speed listening for front suspension knocks.', 'Inspect all aluminum door edges and rear tailgate frame for galvanic bubbling.', 'Test electric tailgate struts and folding mirror motors twice.']
        },
        de: {
          headline: 'Alu-Stahl-Karosserie rostarm — Querlenkerbuchsen prüfen',
          strengths: ['Alu-Haube, Kotflügel, Türen und Heckklappe verhindern klassischen Außenrost.', 'Verzinkte Bodenplatte trotzt auch harten Salzwintern souverän.'],
          watchouts: ['Aufwendige 5-Lenker-Alu-Vorderachse verschleißt oft ab 120.000–160.000 km.', 'Panoramadach-Abläufe (falls vorhanden) regelmäßig auf Dichtigkeit prüfen.'],
          beforeYouBuy: ['Langsam über Bodenwellen fahren und auf Poltern an der Vorderachse achten.', 'Tür- und Heckklappenkanten auf Lackblasen prüfen.', 'Elektrische Heckklappe und Außenspiegel-Anklappung mehrfach testen.']
        },
        ru: {
          headline: 'Кузов сталь-алюминий не гниёт — проверьте рычаги',
          strengths: ['Алюминиевые капот, крылья, двери и крышка багажника не боятся ржавчины.', 'Оцинкованный силовой каркас хорошо переносит зимние реагенты.'],
          watchouts: ['Сайлентблоки 5-рычажной передней подвески часто требуют замены к 120–160 тыс. км.', 'Дренажи панорамной крыши и шланг омывателя заднего стекла требуют контроля.'],
          beforeYouBuy: ['Проедьте неровности на малой скорости и послушайте стуки в передней подвеске.', 'Осмотрите кромки алюминиевых дверей и крышки багажника.', 'Дважды проверьте работу электропривода багажника и зеркал.']
        }
      }
    },
    dossierGroups: {
      'c7-chassis': ['buildQualityRust']
    },

    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: '0B1/0B2 · Longitudinal Manual', de: '0B1/0B2 · Längs-Schaltgetriebe', ru: '0B1/0B2 · Продольная МКПП' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        subStatDeltas: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Durable 6-MT'], de: ['Robuste 6-Gang'], ru: ['Надёжная 6-МКПП'] } }
        }
      },
      'multitronic': {
        category: 'automatic',
        label: { en: 'multitronic CVT', de: 'multitronic CVT-Automatik', ru: 'Вариатор multitronic' },
        shortLabel: { en: 'CVT', de: 'multitronic', ru: 'CVT' },
        subLabel: { en: '0AW · Steel-Chain CVT', de: '0AW · Ketten-CVT', ru: '0AW · Цепной вариатор' },
        specOverrides: { gearbox: '@cvt', clutchDmf: '@noClutch' },
        subStatDeltas: {
          transmissionDriveline: { score: 5.4, badges: { en: ['Strict 60k CVT Oil'], de: ['CVT-Öl alle 60 Tkm'], ru: ['Масло CVT каждые 60к'] } }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Audi 0AW multitronic Chain CVT', de: 'Audi 0AW multitronic Ketten-CVT', ru: 'Audi 0AW multitronic цепной вариатор' } },
                { k: 'gearsStages', v: { en: 'Stepless (8 Simulated)', de: 'Stufenlos (8 simuliert)', ru: 'Бесступенчатый (8 вирт.)' } },
                { k: 'fluidService', v: { en: 'CVT Fluid Every 60,000 km', de: 'CVT-Öl alle 60.000 km', ru: 'Жидкость CVT каждые 60 000 км' } }
              ],
              note: { en: 'Smooth in gentle cruising but sensitive to skipped oil changes and heavy towing.', de: 'Sehr sanft im Alltag, aber empfindlich bei verpasstem Ölwechsel und Anhängerbetrieb.', ru: 'Очень плавный в городе, но чувствителен к пропускам замены масла и буксировке.' }
            }
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'multitronic CVT fluid change', de: 'multitronic CVT-Ölwechsel', ru: 'Замена масла вариатора multitronic' }, cost: '€320–€450' }
          ],
          critical: [
            { when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' }, action: { en: 'Input shaft / TCU overhaul', de: 'Eingangswelle / Steuergerät überholen', ru: 'Ремонт входного вала / ЭБУ' }, cost: '€1,600–€2,600', risk: { en: 'Slipping start or limp mode', de: 'Anfahrruckeln oder Notlauf', ru: 'Рывки при старте или аварийный режим' }, damage: '€3,500+' }
          ]
        }
      },
      '7-stronic-fwd': {
        category: 'automatic',
        label: { en: '7-Speed S tronic', de: '7-Gang S tronic', ru: '7-ст. S tronic' },
        shortLabel: { en: '7-S tronic', de: '7-S tronic', ru: '7-S tronic' },
        subLabel: { en: 'DL382 (0CK) · Wet Dual-Clutch', de: 'DL382 (0CK) · Nass-DKG', ru: 'DL382 (0CK) · Мокрый робот' },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet' },
        subStatDeltas: {
          transmissionDriveline: { score: 7.5, badges: { en: ['Crisp DL382 DSG'], de: ['Schnelles DL382'], ru: ['Быстрый DL382'] } }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Audi DL382 (0CK) 7-Speed Wet Dual-Clutch', de: 'Audi DL382 (0CK) 7-Gang Nass-DKG', ru: 'Audi DL382 (0CK) 7-ст. мокрый робот' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse', de: '7 Vorwärts + Rückwärts', ru: '7 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'ATF Every 60,000 km', de: 'ATF-Wechsel alle 60.000 km', ru: 'Замена ATF каждые 60 000 км' } }
              ],
              note: { en: 'Much improved facelift FWD automatic replacing multitronic; keep 60k ATF service strict.', de: 'Stark verbesserter Nachfolger der multitronic; 60.000-km-Ölwechsel strikt einhalten.', ru: 'Удачная замена multitronic на рестайлинге; меняйте масло каждые 60 тыс. км.' }
            }
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'DL382 S tronic fluid & filter service', de: 'DL382 S-tronic-Ölwechsel inkl. Filter', ru: 'Замена масла и фильтра DL382 S tronic' }, cost: '€380–€520' }
          ],
          critical: []
        }
      },
      '7-stronic-awd': {
        category: 'automatic',
        label: { en: '7-Speed S tronic quattro', de: '7-Gang S tronic quattro', ru: '7-ст. S tronic quattro' },
        shortLabel: { en: '7-S tronic', de: '7-S tronic', ru: '7-S tronic' },
        subLabel: { en: 'DL501 (0B5) · Wet Dual-Clutch', de: 'DL501 (0B5) · Nass-DKG', ru: 'DL501 (0B5) · Мокрый робот' },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet' },
        subStatDeltas: {
          transmissionDriveline: { score: 6.8, badges: { en: ['Fast DL501 · Check Mechatronic'], de: ['Flottes DL501 · Mechatronik'], ru: ['Быстрый DL501 · Мехатроник'] } }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Audi DL501 (0B5) 7-Speed Wet Dual-Clutch', de: 'Audi DL501 (0B5) 7-Gang Nass-DKG', ru: 'Audi DL501 (0B5) 7-ст. мокрый робот' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse', de: '7 Vorwärts + Rückwärts', ru: '7 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'Dual-Circuit Fluid Every 60,000 km', de: 'ATF-Wechsel alle 60.000 km', ru: 'Замена масла каждые 60 000 км' } }
              ],
              note: { en: 'Razor-sharp shifts when healthy; watch early 2011–2013 mechatronic PCB/solenoid wear.', de: 'Sehr schnelle Schaltzeiten; bei 2011–2013er Modellen Mechatronik und Ventile prüfen.', ru: 'Молниеносные переключения; на ранних 2011–2013 гг. проверяйте мехатроник.' }
            }
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'DL501 S tronic ATF & external filter', de: 'DL501 S-tronic-Öl & Außenfilter', ru: 'Замена масла и фильтра DL501 S tronic' }, cost: '€420–€580' }
          ],
          critical: [
            { when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' }, action: { en: 'Mechatronic repair kit / pressure solenoids', de: 'Mechatronik-Reparatursatz / Druckventile', ru: 'Ремкомплект мехатроника / соленоиды' }, cost: '€1,100–€1,900', risk: { en: 'Harsh 2–1 downshifts or gear warning', de: 'Ruppiges 2–1-Runterschalten oder Warnung', ru: 'Толчки 2–1 или ошибка коробки' }, damage: '€3,000–€4,500' }
          ]
        }
      },
      '8-tiptronic': {
        category: 'automatic',
        label: { en: '8-Speed tiptronic', de: '8-Stufen tiptronic', ru: '8-ст. tiptronic' },
        shortLabel: { en: '8-AT', de: '8-tiptronic', ru: '8-АКПП' },
        subLabel: { en: 'ZF 8HP55 (0BK) · Torque Converter', de: 'ZF 8HP55 (0BK) · Wandlerautomatik', ru: 'ZF 8HP55 (0BK) · Гидроавтомат' },
        specOverrides: {
          gearbox: { en: '8-Speed Torque Auto', de: '8-Gang Wandler-Automatik', ru: '8-ст. Автомат' },
          clutchDmf: '@torqueConv'
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.8, badges: { en: ['Bulletproof ZF 8HP'], de: ['Robuste ZF 8HP'], ru: ['Эталонная ZF 8HP'] } }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'ZF 8HP55 (0BK) 8-Speed Torque Converter', de: 'ZF 8HP55 (0BK) 8-Gang-Wandlerautomatik', ru: 'ZF 8HP55 (0BK) 8-ст. гидроавтомат' } },
                { k: 'gearsStages', v: { en: '8 Forward + Reverse', de: '8 Vorwärts + Rückwärts', ru: '8 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'ZF LifeguardFluid Every 80,000–100,000 km', de: 'ZF-Ölwechsel alle 80.000–100.000 km', ru: 'Замена масла ZF каждые 80–100 тыс. км' } }
              ],
              note: { en: 'Benchmark heavy-duty automatic in the C7 lineup with effortless 650 Nm tolerance.', de: 'Haltbarstes Automatikgetriebe im C7 – verkraftet 650 Nm dauerhaft souverän.', ru: 'Самая надёжная коробка на A6 C7, спокойно переваривающая 650 Н·м.' }
            }
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' }, action: { en: 'ZF 8HP oil pan filter & fluid change', de: 'ZF-8HP-Getriebeölwechsel inkl. Wanne', ru: 'Замена масла и поддона-фильтра ZF 8HP' }, cost: '€520–€680' }
          ],
          critical: []
        }
      }
    },

    engines: [
      {
        id: '2.0-tfsi-180',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: 'multitronic',
            estUsedPrice: '€13,900',
            specOverrides: { sprint0100: '8.3 s', topSpeed: '226 km/h', realWorldFuel: '7.6–8.6 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.4, badges: { en: ['8.3s 0–100 km/h'], de: ['8,3s 0–100 km/h'], ru: ['8,3с до 100 км/ч'] } },
              efficiencyFuel: { score: 5.5, badges: { en: ['7.6–8.6 L/100km'], de: ['7,6–8,6 L/100km'], ru: ['7,6–8,6 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'c7-petrol',
        dossierGroup: 'c7-chassis',
        fuelType: 'petrol',
        hp: 180,
        drivetrain: 'FWD',
        engineBadge: '2.0 TFSI • 180 HP',
        engineSubLabel: {
          en: '2.0L Turbo (03/2011–09/2014) • 6-MT / multitronic',
          de: '2.0L Turbo (03/2011–09/2014) • 6-Gang / multitronic',
          ru: '2.0L Турбо (03/2011–09/2014) • 6-МКПП / multitronic'
        },
        originalMsrp: { en: '€41,100 New', de: '41.100 € Neu', ru: '€41 100 новый' },
        estUsedPrice: '€13,200',
        perkLabel: { en: 'Affordable Entry Petrol • Check Oil Consumption', de: 'Günstiger Einstiegs-Benziner • Ölverbrauch prüfen', ru: 'Доступный бензин • Проверяйте масложор' },
        remarkablePositives: {
          en: [
            'Smooth, quiet EA888 petrol refinement around town',
            'Brisk 8.1s sprint and 232 km/h top speed',
            'Generous 565–1,680 L Avant luggage capacity',
            'High-grade MMI interior and calm highway ride',
            'Low entry price on the German used market'
          ],
          de: [
            'Ruhige, kultivierte Benziner-Laufkultur im Alltag',
            'Flotte 8,1 s auf 100 km/h und 232 km/h Spitze',
            'Großer 565–1.680-L-Kofferraum im Avant',
            'Hochwertiges Cockpit und leiser Autobahnkomfort',
            'Günstiger Einstiegspreis am Gebrauchtwagenmarkt'
          ],
          ru: [
            'Тихая и ровная работа бензинового мотора в городе',
            'Бодрый разгон 8,1 с и максималка 232 км/ч',
            'Большой багажник 565–1 680 л в универсале Avant',
            'Качественный салон MMI и мягкий ход на трассе',
            'Доступная цена входа на вторичном рынке'
          ]
        },
        notableNegatives: {
          en: [
            'Early EA888 oil consumption from piston rings',
            'Timing chain tensioner wear risks costly damage',
            'Optional multitronic CVT requires strict oil service',
            'Nearly 5m length hampers tight urban parking',
            'Thirsty 7.4–8.4 L/100km in everyday petrol use'
          ],
          de: [
            'Früher EA888 neigt zu erhöhtem Ölverbrauch',
            'Steuerkettenspanner kann teure Schäden auslösen',
            'multitronic-CVT verlangt strikte Ölwechsel',
            'Fast 5 m Länge erschweren enge Parklücken',
            'Hoher Realverbrauch von 7,4–8,4 L/100km'
          ],
          ru: [
            'Ранний EA888 склонен к повышенному масложору',
            'Износ натяжителя цепи грозит дорогим ремонтом',
            'Вариатор multitronic требует строгих замен масла',
            'Почти 5 м длины неудобны на тесных парковках',
            'Заметный реальный расход 7,4–8,4 л/100 км'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TFSI I4 Turbo (EA888 Gen 2)', de: '2.0L TFSI Reihenvierzylinder Turbo', ru: '2.0L TFSI R4 Турбо' },
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '1,500 kg',
          sprint0100: '8.1 s',
          topSpeed: '232 km/h',
          peakTorque: '320 Nm @ 1,500–3,900 rpm',
          passingPunch: { en: 'Strong Early Turbo Pull', de: 'Kräftiger früher Turbo-Schub', ru: 'Уверенная тяга с низов' },
          realWorldFuel: '7.4–8.4 L/100km',
          tankRange: '65 L (~820 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 5.2,
            badges: { en: ['Check Oil Burn History'], de: ['Ölverbrauch prüfen'], ru: ['Проверьте масложор'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L TFSI I4 Turbo (EA888 Gen 2)', de: '2.0L TFSI Reihenvierzylinder Turbo', ru: '2.0L TFSI R4 Турбо' } },
                  { k: 'engineCode', v: 'CDNB · 1,984 cc' },
                  { k: 'output', v: { en: '132 kW (180 HP)', de: '132 kW (180 PS)', ru: '132 кВт (180 л.с.)' } }
                ],
                note: { en: 'Smooth early direct-injected turbo; verify piston/ring recall or oil-consumption repair.', de: 'Ruhiger Turbo-Benziner; nachweisbare Ölverbrauchs-Instandsetzung ist Gold wert.', ru: 'Тихий турбомотор; документальное устранение масложора крайне важно.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Smooth Entry Turbo — Screen Oil Burn & Chain Tensioner',
                strengths: ['Broad 320 Nm plateau from 1,500 rpm moves the aluminum C7 effortlessly.', 'Lower purchase price leaves room for preventive maintenance.'],
                watchouts: ['Pre-facelift EA888 Gen 2 rings can drink 1 L per 1,000–2,000 km if unmodified.', 'Plastic water pump thermostat housings weep coolant with age.'],
                beforeYouBuy: [
                  'Ask for oil-consumption receipts or check the tailpipe for thick dry black soot.',
                  'Start dead cold and listen for metallic timing-chain rattle in the first 3 seconds.',
                  'Verify multitronic (if fitted) creeps smoothly with zero shudder.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: 'Short 15,000 km oil changes & spark plugs', cost: '€240–€340', ifIgnored: 'Accelerated ring coking', damageCost: '€1,500+' },
                  { tier: 'yellow', km: '50,000–90,000 km / 3–6 yrs', action: 'PCV oil separator & ignition coils', cost: '€280–€420', ifIgnored: 'Rough idle & rear main seal leak', damageCost: '€900–€1,400' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Water pump housing & coolant flush', cost: '€480–€720', ifIgnored: 'Sudden coolant loss & overheating', damageCost: '€2,000+' },
                  { tier: 'orange', km: '130,000–170,000 km / 8–11 yrs', action: 'Updated timing chain & tensioner kit', cost: '€1,100–€1,600', ifIgnored: 'Chain jump & bent valves', damageCost: '€4,000–€6,000' },
                  { tier: 'red', km: '170,000–210,000 km / 10–13 yrs', action: 'Piston ring overhaul if oil burn exceeds 0.5 L/1,000 km', cost: '€2,800–€4,200', ifIgnored: 'Catalyst failure & cylinder scoring', damageCost: '€5,000+' },
                  { tier: 'red', km: '210,000–250,000+ km / 12–16 yrs', action: 'Turbo wastegate & intake valve walnut blast', cost: '€950–€1,600', ifIgnored: 'Underboost & poor emissions', damageCost: '€2,200+' }
                ]
              },
              de: {
                headline: 'Günstiger Einstiegs-Turbo — Ölverbrauch & Kette prüfen',
                strengths: ['320 Nm ab 1.500 U/min ziehen den Aluminium-C7 sehr souverän.', 'Niedriger Einstiegspreis lässt Spielraum für Vorsorge.'],
                watchouts: ['Unmodifizierte Gen-2-Kolbenringe können 1 L Öl auf 1.000–2.000 km verbrauchen.', 'Kunststoff-Wasserpumpe wird im Alter gerne undicht.'],
                beforeYouBuy: [
                  'Nach Ölverbrauchs-Rechnungen fragen und Endrohre auf starken Rußbelag prüfen.',
                  'Motor absolut kalt starten und 3 Sekunden auf metallisches Kettenrasseln achten.',
                  'Bei multitronic weiches Anfahren ohne Ruckeln warm testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: 'Feste 15.000-km-Ölwechsel & Zündkerzen', cost: '240–340 €', ifIgnored: 'Verkokung der Kolbenringe', damageCost: '1.500 €+' },
                  { tier: 'yellow', km: '50.000–90.000 km / 3–6 J.', action: 'Kurbelgehäuse-Entlüftung (PCV) & Zündspulen', cost: '280–420 €', ifIgnored: 'Unrunder Lauf & Kurbelwellen-Simmerring', damageCost: '900–1.400 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Wasserpumpe inkl. Gehäuse & Kühlmittel', cost: '480–720 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '2.000 €+' },
                  { tier: 'orange', km: '130.000–170.000 km / 8–11 J.', action: 'Überarbeitete Steuerkette & Spanner', cost: '1.100–1.600 €', ifIgnored: 'Kettenübersprung & Motorschaden', damageCost: '4.000–6.000 €' },
                  { tier: 'red', km: '170.000–210.000 km / 10–13 J.', action: 'Kolbenring-Überholung bei starkem Ölverbrauch', cost: '2.800–4.200 €', ifIgnored: 'Kat-Schaden & Riefenbildung', damageCost: '5.000 €+' },
                  { tier: 'red', km: '210.000–250.000+ km / 12–16 J.', action: 'Turbolader-Wastegate & Einlass-Reinigung', cost: '950–1.600 €', ifIgnored: 'Ladedruckverlust & AU-Ausfall', damageCost: '2.200 €+' }
                ]
              },
              ru: {
                headline: 'Доступный турбобензин — проверьте масложор и цепь',
                strengths: ['Ровные 320 Н·м уже с 1 500 об/мин уверенно везут алюминиевый кузов.', 'Низкая цена оставляет запас на профилактику.'],
                watchouts: ['Кольца раннего EA888 Gen 2 могут расходовать до 1 л масла на 1–2 тыс. км.', 'Пластиковый корпус помпы с возрастом даёт течь.'],
                beforeYouBuy: [
                  'Спросите чеки по устранению масложора и осмотрите нагар в выхлопных трубах.',
                  'Запустите холодный мотор и послушайте, нет ли треска цепи первые 3 секунды.',
                  'Если стоит multitronic, проверьте плавный старт без толчков.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Замена масла каждые 15 тыс. км и свечи', cost: '€240–340', ifIgnored: 'Закоксовка колец', damageCost: '€1 500+' },
                  { tier: 'yellow', km: '50–90 тыс. км / 3–6 лет', action: 'Клапан PCV и катушки зажигания', cost: '€280–420', ifIgnored: 'Течь заднего сальника коленвала', damageCost: '€900–1 400' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Корпус помпы и замена антифриза', cost: '€480–720', ifIgnored: 'Утечка антифриза и перегрев', damageCost: '€2 000+' },
                  { tier: 'orange', km: '130–170 тыс. км / 8–11 лет', action: 'Комплект цепи ГРМ и нового натяжителя', cost: '€1 100–1 600', ifIgnored: 'Перескок цепи и загиб клапанов', damageCost: '€4 000–6 000' },
                  { tier: 'red', km: '170–210 тыс. км / 10–13 лет', action: 'Замена поршневой при высоком расходе масла', cost: '€2 800–4 200', ifIgnored: 'Гибель катализатора и задиры', damageCost: '€5 000+' },
                  { tier: 'red', km: '210–250+ тыс. км / 12–16 лет', action: 'Вестгейт турбины и чистка впуска', cost: '€950–1 600', ifIgnored: 'Недодув и ошибки экологии', damageCost: '€2 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Durable 6-MT'], de: ['Robuste 6-Gang'], ru: ['Надёжная 6-МКПП'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MMI 3G+'], de: ['Ausgereiftes MMI'], ru: ['Надёжный MMI 3G+'] } },
          rideNoiseComfort: { score: 8.3, badges: { en: ['~65 dB Cabin'], de: ['~65 dB leise'], ru: ['Тихий ~65 дБ'] } },
          interiorQualityFeatures: { score: 8.5, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 7.9, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 8.3, badges: { en: ['1,500 kg Braked'], de: ['1.500 kg Zuglast'], ru: ['Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 7.7, badges: { en: ['8.1s 0–100 km/h'], de: ['8,1s 0–100 km/h'], ru: ['8,1с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm Early Pull'], de: ['320 Nm ab 1.500'], ru: ['320 Н·м с низов'] } },
          handlingAgility: { score: 7.4, badges: { en: ['Light Alu Nose'], de: ['Leichte Alu-Front'], ru: ['Лёгкий нос'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['~34.8m 100–0'], de: ['~34,8m 100–0'], ru: ['~34,8м 100–0'] } },
          efficiencyFuel: { score: 5.7, badges: { en: ['7.4–8.4 L/100km'], de: ['7,4–8,4 L/100km'], ru: ['7,4–8,4 л/100 км'] } },
          taxInsuranceNorm: { score: 6.4, badges: { en: ['Euro 5 · Moderate Tax'], de: ['Euro 5 · Mittlere Steuer'], ru: ['Euro 5 · Средний налог'] } },
          maintenanceRepairCosts: {
            score: 6.3,
            badges: { en: ['Budget Chain & Oil'], de: ['Kette & Öl beachten'], ru: ['Следите за цепью'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & brake fluid service', de: 'Zündkerzen & Bremsflüssigkeit', ru: 'Свечи зажигания и тормозная жидкость' }, cost: '€240–€340' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' }, action: { en: 'Coolant flush & accessory belt check', de: 'Kühlmittel & Keilrippenriemen prüfen', ru: 'Антифриз и приводной ремень' }, cost: '€210–€320' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Timing chain & tensioner replacement', de: 'Steuerkette & Spanner erneuern', ru: 'Замена цепи ГРМ и натяжителя' }, cost: '€1,100–€1,600', risk: { en: 'Timing jump destroying valves', de: 'Kettenübersprung mit Motorschaden', ru: 'Перескок цепи и загиб клапанов' }, damage: '€4,000–€6,000' },
                { when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' }, action: { en: 'Water pump & thermostat housing', de: 'Wasserpumpe & Thermostatgehäuse', ru: 'Помпа и корпус термостата' }, cost: '€480–€720', risk: { en: 'Sudden coolant loss', de: 'Plötzlicher Kühlmittelverlust', ru: 'Внезапная утечка антифриза' }, damage: '€2,000+' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Slower Than TDI'], de: ['Ruhiger als TDI'], ru: ['Спокойнее дизеля'] } }
        }
      },
      {
        id: '1.8-tfsi-190',
        defaultGearboxId: '7-stronic-fwd',
        gearboxes: [
          {
            id: '6-mt',
            estUsedPrice: '€16,800',
            specOverrides: { sprint0100: '7.9 s', topSpeed: '233 km/h', realWorldFuel: '6.9–7.8 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.7, badges: { en: ['7.9s 0–100 km/h'], de: ['7,9s 0–100 km/h'], ru: ['7,9с до 100 км/ч'] } },
              efficiencyFuel: { score: 6.3, badges: { en: ['6.9–7.8 L/100km'], de: ['6,9–7,8 L/100km'], ru: ['6,9–7,8 л/100 км'] } }
            }
          },
          { id: '7-stronic-fwd', isDefault: true }
        ],
        buyerFitGroup: 'c7-petrol',
        dossierGroup: 'c7-chassis',
        fuelType: 'petrol',
        hp: 190,
        drivetrain: 'FWD',
        engineBadge: '1.8 TFSI ultra • 190 HP',
        engineSubLabel: {
          en: '1.8L Turbo Euro 6 (09/2014–05/2018) • 6-MT / 7-S tronic',
          de: '1.8L Turbo Euro 6 (09/2014–05/2018) • 6-Gang / 7-S tronic',
          ru: '1.8L Турбо Euro 6 (09/2014–05/2018) • 6-МКПП / 7-S tronic'
        },
        originalMsrp: { en: '€43,100 New', de: '43.100 € Neu', ru: '€43 100 новый' },
        estUsedPrice: '€17,600',
        perkLabel: { en: 'Best C7 Petrol • Dual-Injection Euro 6', de: 'Bester C7-Benziner • Dual-Einspritzung Euro 6', ru: 'Лучший бензин C7 • Комбин. впрыск Euro 6' },
        remarkablePositives: {
          en: [
            'Revised EA888 Gen 3 fixes early oil burn',
            'Crisp 7.9s acceleration with smooth 7-S tronic',
            'Euro 6 petrol with clean city-zone access',
            'Quiet 65 dB cabin and refined business ride',
            'Lower fuel use than older 2.0 TFSI and 2.8 FSI'
          ],
          de: [
            'Überarbeiteter Gen-3-Motor ohne Ölproblem',
            'Flotte 7,9 s mit geschmeidiger 7-S tronic',
            'Euro-6-Benziner mit freier Innenstadt-Einfahrt',
            'Leise 65-dB-Kabine und souveräner Komfort',
            'Sparsamer als alte 2.0 TFSI und 2.8 FSI'
          ],
          ru: [
            'Доработанный Gen 3 решил проблему масложора',
            'Бодрый разгон 7,9 с с плавным 7-S tronic',
            'Бензин Euro 6 без ограничений в городах',
            'Тихий салон 65 дБ и плавный ход бизнес-класса',
            'Экономичнее старых 2.0 TFSI и 2.8 FSI'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic thermostat/water pump leaks with mileage',
            'DL382 S tronic needs strict 60k fluid service',
            'FWD struggles slightly putting power down in wet',
            'Front 5-link aluminum arms wear over potholes',
            'Higher used prices than pre-facelift petrols'
          ],
          de: [
            'Kunststoff-Wasserpumpe wird im Alter undicht',
            'DL382 S tronic braucht striktes 60-Tkm-Öl',
            'Frontantrieb hat bei Nässe leichte Traktionsgrenzen',
            'Alu-Vorderachse reagiert auf Schlaglöcher',
            'Teurer gebraucht als Vorfacelift-Benziner'
          ],
          ru: [
            'Пластиковый термостат и помпа текут к пробегу',
            'DL382 S tronic требует масла каждые 60 тыс. км',
            'Передний привод теряет зацеп на мокрой дороге',
            'Алюминиевая подвеска не любит глубокие ямы',
            'Дороже на вторичке дорестайлинговых бензинов'
          ]
        },
        specOverrides: {
          engineName: { en: '1.8L TFSI I4 Turbo (EA888 Gen 3)', de: '1.8L TFSI Reihenvierzylinder Turbo', ru: '1.8L TFSI R4 Турбо' },
          forcedInduction: '@turbo',
          injection: '@dualInj',
          towingBraked: '1,600 kg',
          sprint0100: '7.9 s',
          topSpeed: '233 km/h',
          peakTorque: '320 Nm @ 1,400–4,100 rpm',
          passingPunch: { en: 'Linear & Refined Ultra Pull', de: 'Souveräner, linearer Durchzug', ru: 'Ровная и уверенная тяга' },
          realWorldFuel: '6.7–7.6 L/100km',
          tankRange: '65 L (~910 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['Dual-Inj Gen 3 Block'], de: ['Standfester Gen-3'], ru: ['Надёжный Gen 3'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.8L TFSI I4 Turbo (EA888 Gen 3)', de: '1.8L TFSI Reihenvierzylinder Turbo', ru: '1.8L TFSI R4 Турбо' } },
                  { k: 'engineCode', v: 'CYGA · 1,798 cc' },
                  { k: 'output', v: { en: '140 kW (190 HP)', de: '140 kW (190 PS)', ru: '140 кВт (190 л.с.)' } }
                ],
                note: { en: 'Dual port+direct injection dramatically reduces intake valve carbon buildup.', de: 'Doppelte Einspritzung verhindert weitgehend Verkokung der Einlassventile.', ru: 'Комбинированный впрыск защищает впускные клапаны от нагара.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'The Sweet-Spot Facelift Petrol — Clean & Dependable',
                strengths: ['Dual injection keeps intake valves clean and solves early ring oil-burn issues.', 'Facelift ultra pairing delivers realistic ~7.2 L/100km economy.'],
                watchouts: ['Integrated plastic thermostat module commonly weeps coolant after 100k km.', 'Stick to 60,000 km DL382 S tronic oil changes.'],
                beforeYouBuy: [
                  'Inspect under-hood coolant reservoir level and pink residue around the thermostat.',
                  'Verify DL382 S tronic fluid change stamp around 60,000 and 120,000 km.',
                  'Check full cold start for smooth, quiet idle.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '15,000 km oil changes & cabin filter', cost: '€240–€340', ifIgnored: 'Sludge buildup under long-life intervals', damageCost: '€900+' },
                  { tier: 'yellow', km: '50,000–90,000 km / 3–6 yrs', action: 'Spark plugs & DL382 ATF change', cost: '€480–€680', ifIgnored: 'Misfires & harsh shifts', damageCost: '€1,500+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Thermostat housing & water pump module', cost: '€580–€820', ifIgnored: 'Coolant loss & overheating', damageCost: '€2,200+' },
                  { tier: 'orange', km: '130,000–170,000 km / 8–11 yrs', action: 'Front aluminum control-arm bushes', cost: '€650–€980', ifIgnored: 'Tyre inner-edge wear', damageCost: '€1,200+' },
                  { tier: 'orange', km: '170,000–210,000 km / 10–13 yrs', action: 'Timing chain stretch check & drive belt', cost: '€320–€1,200', ifIgnored: 'Out-of-phase cam warning', damageCost: '€3,500+' },
                  { tier: 'red', km: '210,000–250,000+ km / 12–16 yrs', action: 'Turbo actuator & DMF inspection', cost: '€900–€1,500', ifIgnored: 'Boost faults & rattle', damageCost: '€2,400+' }
                ]
              },
              de: {
                headline: 'Bester Facelift-Benziner — sauber, ruhig und standfest',
                strengths: ['Dual-Einspritzung beugt Verkokung vor und behebt das alte Ölproblem.', 'Realistischer Verbrauch um 7,2 L/100km mit 7-Gang S tronic.'],
                watchouts: ['Thermostat-Gehäuse aus Kunststoff wird nach 100 Tkm oft undicht.', 'DL382-Ölwechsel alle 60.000 km strikt einhalten.'],
                beforeYouBuy: [
                  'Kühlmittelstand und rosa Ablagerungen rund um das Thermostat prüfen.',
                  'S-tronic-Ölwechsel bei 60.000 und 120.000 km im Scheckheft prüfen.',
                  'Kaltstart auf ruhigen Leerlauf testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '15.000-km-Ölwechsel & Filter', cost: '240–340 €', ifIgnored: 'Ablagerungen durch Longlife', damageCost: '900 €+' },
                  { tier: 'yellow', km: '50.000–90.000 km / 3–6 J.', action: 'Zündkerzen & DL382-ATF-Service', cost: '480–680 €', ifIgnored: 'Ruckeln & Zündaussetzer', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Thermostat- & Wasserpumpen-Modul', cost: '580–820 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '130.000–170.000 km / 8–11 J.', action: 'Vordere Alu-Querlenkerbuchsen', cost: '650–980 €', ifIgnored: 'Einseitiger Reifenverschleiß', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '170.000–210.000 km / 10–13 J.', action: 'Steuerketten-Check & Keilrippenriemen', cost: '320–1.200 €', ifIgnored: 'Steuerzeiten-Fehler', damageCost: '3.500 €+' },
                  { tier: 'red', km: '210.000–250.000+ km / 12–16 J.', action: 'Ladedrucksteller & ZMS prüfen', cost: '900–1.500 €', ifIgnored: 'Leistungsverlust & Rasseln', damageCost: '2.400 €+' }
                ]
              },
              ru: {
                headline: 'Лучший бензин рестайлинга — чистый и надёжный',
                strengths: ['Комбинированный впрыск защищает клапаны и убрал старый масложор.', 'Реальный расход около 7,2 л/100 км в паре с S tronic.'],
                watchouts: ['Пластиковый термостат часто течёт после 100 тыс. км.', 'Меняйте масло в DL382 каждые 60 000 км.'],
                beforeYouBuy: [
                  'Проверьте уровень антифриза и розовые следы около термостата.',
                  'Сверьте отметки о замене масла S tronic на 60 и 120 тыс. км.',
                  'Оцените ровный холодный запуск.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло каждые 15 тыс. км и фильтры', cost: '€240–340', ifIgnored: 'Отложения при Longlife', damageCost: '€900+' },
                  { tier: 'yellow', km: '50–90 тыс. км / 3–6 лет', action: 'Свечи и масло DL382 ATF', cost: '€480–680', ifIgnored: 'Рывки и пропуски', damageCost: '€1 500+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Модуль термостата и помпы', cost: '€580–820', ifIgnored: 'Утечка и перегрев', damageCost: '€2 200+' },
                  { tier: 'orange', km: '130–170 тыс. км / 8–11 лет', action: 'Сайлентблоки передних рычагов', cost: '€650–980', ifIgnored: 'Износ резины', damageCost: '€1 200+' },
                  { tier: 'orange', km: '170–210 тыс. км / 10–13 лет', action: 'Проверка цепи ГРМ и ремня', cost: '€320–1 200', ifIgnored: 'Ошибка фаз ГРМ', damageCost: '€3 500+' },
                  { tier: 'red', km: '210–250+ тыс. км / 12–16 лет', action: 'Актуатор турбины и проверка ДММ', cost: '€900–1 500', ifIgnored: 'Ошибки наддува и стуки', damageCost: '€2 400+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.5, badges: { en: ['Crisp DL382 DSG'], de: ['Schnelles DL382'], ru: ['Быстрый DL382'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Updated Facelift MMI'], de: ['Facelift-MMI MIB'], ru: ['Обновлённый MMI'] } },
          rideNoiseComfort: { score: 8.4, badges: { en: ['~65 dB Cabin'], de: ['~65 dB leise'], ru: ['Тихий ~65 дБ'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 8.6, badges: { en: ['1,600 kg Braked'], de: ['1.600 kg Zuglast'], ru: ['Прицеп 1 600 кг'] } },
          accelerationOvertaking: { score: 7.9, badges: { en: ['7.9s 0–100 km/h'], de: ['7,9s 0–100 km/h'], ru: ['7,9с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm Wide Band'], de: ['320 Nm breites Band'], ru: ['320 Н·м ровный пол'] } },
          handlingAgility: { score: 7.5, badges: { en: ['Light Alu Nose'], de: ['Leichte Alu-Front'], ru: ['Лёгкий нос'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['~34.8m 100–0'], de: ['~34,8m 100–0'], ru: ['~34,8м 100–0'] } },
          efficiencyFuel: { score: 6.4, badges: { en: ['6.7–7.6 L/100km'], de: ['6,7–7,6 L/100km'], ru: ['6,7–7,6 л/100 км'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 6 · Low Tax'], de: ['Euro 6 · Günstige Steuer'], ru: ['Euro 6 · Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.3,
            badges: { en: ['Clean Gen-3 Upkeep'], de: ['Faire Gen-3-Wartung'], ru: ['Умеренное ТО Gen 3'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'DL382 ATF & spark plugs', de: 'DL382-ATF & Zündkerzen', ru: 'Масло DL382 и свечи' }, cost: '€480–€680' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' }, action: { en: 'Coolant & brake fluid refresh', de: 'Kühlmittel & Bremsflüssigkeit', ru: 'Антифриз и тормозная жидкость' }, cost: '€210–€310' }
              ],
              critical: [
                { when: { en: '100,000–145,000 km', de: '100.000–145.000 km', ru: '100–145 тыс. км' }, action: { en: 'Thermostat / water pump module', de: 'Thermostat- / Wasserpumpenmodul', ru: 'Модуль термостата и помпы' }, cost: '€580–€820', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust & Überhitzung', ru: 'Утечка антифриза и перегрев' }, damage: '€2,200+' },
                { when: { en: '130,000–180,000 km', de: '130.000–180.000 km', ru: '130–180 тыс. км' }, action: { en: 'Front 5-link aluminum control arms', de: 'Vordere 5-Lenker-Alu-Querlenker', ru: 'Передние алюминиевые рычаги' }, cost: '€650–€980', risk: { en: 'Wandering steering & tyre wear', de: 'Schwammige Lenkung & Reifenverschleiß', ru: 'Увод руля и износ шин' }, damage: '€1,300+' }
              ]
            }
          },
          depreciationResale: { score: 8.6, badges: { en: ['Strong Petrol Demand'], de: ['Hohe Benziner-Nachfrage'], ru: ['Спрос на бензин'] } }
        }
      },
      {
        id: '2.8-fsi-204',
        defaultGearboxId: '7-stronic-awd',
        gearboxes: [
          {
            id: '6-mt',
            estUsedPrice: '€13,400',
            specOverrides: { sprint0100: '7.7 s', topSpeed: '240 km/h', realWorldFuel: '8.4–9.4 L/100km', driveline: 'FWD · Open Diff', tractionDiff: { en: 'FWD · Electronic Traction Control', de: 'FWD · Elektronische Traktionskontrolle', ru: 'FWD · Электронная антипробуксовка' } },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.9, badges: { en: ['7.7s 0–100 km/h'], de: ['7,7s 0–100 km/h'], ru: ['7,7с до 100 км/ч'] } },
              efficiencyFuel: { score: 4.7, badges: { en: ['8.4–9.4 L/100km'], de: ['8,4–9,4 L/100km'], ru: ['8,4–9,4 л/100 км'] } }
            }
          },
          {
            id: 'multitronic',
            estUsedPrice: '€13,800',
            specOverrides: { sprint0100: '7.7 s', topSpeed: '238 km/h', realWorldFuel: '8.2–9.2 L/100km', driveline: 'FWD · Open Diff', tractionDiff: { en: 'FWD · Electronic Traction Control', de: 'FWD · Elektronische Traktionskontrolle', ru: 'FWD · Электронная антипробуксовка' } },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.9, badges: { en: ['7.7s 0–100 km/h'], de: ['7,7s 0–100 km/h'], ru: ['7,7с до 100 км/ч'] } },
              efficiencyFuel: { score: 4.9, badges: { en: ['8.2–9.2 L/100km'], de: ['8,2–9,2 L/100km'], ru: ['8,2–9,2 л/100 км'] } }
            }
          },
          { id: '7-stronic-awd', isDefault: true }
        ],
        buyerFitGroup: 'c7-petrol',
        dossierGroup: 'c7-chassis',
        fuelType: 'petrol',
        hp: 204,
        drivetrain: 'AWD',
        engineBadge: '2.8 FSI V6 quattro • 204 HP',
        engineSubLabel: {
          en: '2.8L V6 (03/2011–09/2014) • 6-MT / CVT / 7-S tronic',
          de: '2.8L V6 Sauger (03/2011–09/2014) • 6-Gang / CVT / 7-S tronic',
          ru: '2.8L V6 Атмо (03/2011–09/2014) • 6-МКПП / CVT / 7-S tronic'
        },
        originalMsrp: { en: '€48,900 New', de: '48.900 € Neu', ru: '€48 900 новый' },
        estUsedPrice: '€14,500',
        perkLabel: { en: 'Silky Naturally Aspirated V6 • No Turbo', de: 'Seidiger V6-Sauger • Ohne Turbolader', ru: 'Шелковистый V6 без турбины' },
        remarkablePositives: {
          en: [
            'Creamy naturally aspirated V6 with zero turbo lag',
            'Crisp 8.1s sprint and 236 km/h top speed',
            'Spacious 565–1,680 L Avant executive estate',
            'Exceptionally calm, vibration-free highway cabin',
            'Permanent Torsen quattro grip in all weather'
          ],
          de: [
            'Seidiger V6-Sauger ohne Turboloch',
            'Flotte 8,1 s und 236 km/h Höchstgeschwindigkeit',
            'Geräumiger 565–1.680-L-Avant-Kofferraum',
            'Äußerst ruhiger, vibrationsfreier Innenraum',
            'Permanentes Torsen-quattro bei jedem Wetter'
          ],
          ru: [
            'Шелковистый атмосферный V6 без турбоямы',
            'Бодрые 8,1 с и максималка 236 км/ч',
            'Просторный багажник 565–1 680 л в Avant',
            'Тихий салон без вибраций на трассе',
            'Постоянный полный привод Torsen quattro'
          ]
        },
        notableNegatives: {
          en: [
            'Rear-mounted V6 timing chains cost heavily if noisy',
            'Thirsty 8.9–10.1 L/100km in everyday petrol use',
            'Modest 280 Nm torque needs higher revs to pass',
            'Early DL501 S tronic mechatronic wear risk',
            'Higher tax & insurance for 2.8L displacement'
          ],
          de: [
            'Heckseitige V6-Steuerketten sind im Defektfall teuer',
            'Hoher Verbrauch von 8,9–10,1 L/100km',
            '280 Nm erfordern beim Überholen höhere Drehzahl',
            'Frühe DL501-Mechatronik als Verschleißpunkt',
            'Höhere Steuer & Versicherung für 2,8 Liter Hubraum'
          ],
          ru: [
            'Задние цепи ГРМ V6 дороги при замене',
            'Высокий расход бензина 8,9–10,1 л/100 км',
            '280 Н·м требуют высоких оборотов на обгоне',
            'Мехатроник ранней DL501 требует проверки',
            'Выше налог и страховка за объём 2,8 л'
          ]
        },
        specOverrides: {
          engineName: { en: '2.8L FSI V6 Naturally Aspirated', de: '2.8L FSI V6 Sauger', ru: '2.8L FSI V6 Атмосферный' },
          forcedInduction: '@na',
          injection: '@direct',
          driveline: 'AWD · Torsen quattro',
          tractionDiff: { en: 'AWD · Torsen Centre Diff', de: 'Allrad · Torsen-Mittendifferenzial', ru: 'AWD · Межосевой Torsen' },
          towingBraked: '1,900 kg',
          sprint0100: '8.1 s',
          topSpeed: '236 km/h',
          peakTorque: '280 Nm @ 3,000–5,000 rpm',
          passingPunch: { en: 'Linear V6 · Likes Revs', de: 'Linearer V6 · Mag Drehzahl', ru: 'Ровный V6 · Любит обороты' },
          realWorldFuel: '8.9–10.1 L/100km',
          tankRange: '65 L (~680 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.4,
            badges: { en: ['No Turbo · Check Chains'], de: ['Sauger · Kette prüfen'], ru: ['Без турбины · Цепи'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.8L FSI V6 Naturally Aspirated', de: '2.8L FSI V6 Sauger', ru: '2.8L FSI V6 Атмосферный' } },
                  { k: 'engineCode', v: 'CHVA · 2,773 cc' },
                  { k: 'output', v: { en: '150 kW (204 HP)', de: '150 kW (204 PS)', ru: '150 кВт (204 л.с.)' } }
                ],
                note: { en: 'Unstressed naturally aspirated V6 with smooth note; rear timing chains and intake carbon matter.', de: 'Ruhiger V6-Sauger ohne Lader; hintere Steuerketten und Verkokung beachten.', ru: 'Спокойный атмосферный V6; следите за цепями со стороны коробки и нагаром.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Velvet Naturally Aspirated V6 — Watch Chains & Carbon',
                strengths: ['No turbocharger, wastegate, or intercooler leaks to worry about.', 'Classic linear V6 throttle response suits relaxed cruising.'],
                watchouts: ['Rear-facing timing chain tensioners rattle briefly at cold start when worn.', 'Direct injection causes intake valve carbon buildup over 120k km.'],
                beforeYouBuy: [
                  'Listen carefully at cold start for 2–3 seconds of upper rear chain rattle.',
                  'Check smoothness of DL501 2–1 downshifts once fully warmed.',
                  'Inspect oil filter housing seam for weeping oil.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: 'Clean 15,000 km oil changes', cost: '€280–€380', ifIgnored: 'Chain tensioner varnish', damageCost: '€1,500+' },
                  { tier: 'yellow', km: '50,000–90,000 km / 3–6 yrs', action: 'Spark plugs & DL501 ATF service', cost: '€540–€740', ifIgnored: 'Misfires & harsh shifts', damageCost: '€1,800+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Intake valve carbon clean & PCV', cost: '€620–€900', ifIgnored: 'Rough idle & power loss', damageCost: '€1,500+' },
                  { tier: 'orange', km: '130,000–170,000 km / 8–11 yrs', action: 'Oil filter housing & coolant pipe seals', cost: '€480–€780', ifIgnored: 'Oil/coolant leaks', damageCost: '€1,400+' },
                  { tier: 'red', km: '170,000–210,000 km / 10–13 yrs', action: 'DL501 mechatronic pressure solenoids', cost: '€1,100–€1,900', ifIgnored: 'Harsh shifting & fault codes', damageCost: '€3,500+' },
                  { tier: 'red', km: '210,000–250,000+ km / 12–16 yrs', action: 'Rear timing chain kit (engine-out)', cost: '€2,400–€3,800', ifIgnored: 'Chain skip & valve damage', damageCost: '€6,000+' }
                ]
              },
              de: {
                headline: 'Samtiger V6-Sauger — Steuerketten & Verkokung prüfen',
                strengths: ['Kein Turbolader, kein Ladeluftsystem und kein Ladedruck-Ärger.', 'Feine, lineare Gasannahme passt perfekt zum entspannten A6.'],
                watchouts: ['Hintere Steuerkettenspanner rasseln im Verschleiß beim Kaltstart kurz.', 'Direkteinspritzung führt ab 120 Tkm oft zu Verkokung.'],
                beforeYouBuy: [
                  'Beim Kaltstart 2–3 Sekunden auf Rasseln an der Rückseite des Motors hören.',
                  'Warmgefahrene DL501-Schaltung von Gang 2 auf 1 prüfen.',
                  'Ölfiltergehäuse auf Ölverlust kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '15.000-km-Ölwechsel', cost: '280–380 €', ifIgnored: 'Verkokung der Spanner', damageCost: '1.500 €+' },
                  { tier: 'yellow', km: '50.000–90.000 km / 3–6 J.', action: 'Zündkerzen & DL501-Ölwechsel', cost: '540–740 €', ifIgnored: 'Ruckeln & Aussetzer', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Einlass-Strahlen & PCV-Ventil', cost: '620–900 €', ifIgnored: 'Unrunder Leerlauf', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '130.000–170.000 km / 8–11 J.', action: 'Ölfiltergehäuse & Kühlwasser-Dichtungen', cost: '480–780 €', ifIgnored: 'Öl-/Wasserverlust', damageCost: '1.400 €+' },
                  { tier: 'red', km: '170.000–210.000 km / 10–13 J.', action: 'DL501-Mechatronik überholen', cost: '1.100–1.900 €', ifIgnored: 'Schaltschläge / Notlauf', damageCost: '3.500 €+' },
                  { tier: 'red', km: '210.000–250.000+ km / 12–16 J.', action: 'Steuerketten-Satz (Motorausbau)', cost: '2.400–3.800 €', ifIgnored: 'Kettenübersprung', damageCost: '6.000 €+' }
                ]
              },
              ru: {
                headline: 'Атмосферный V6 — следите за цепями и нагаром',
                strengths: ['Нет турбины, вестгейта и интеркулера.', 'Линейный отклик классического V6 идеально подходит бизнес-седану.'],
                watchouts: ['Изношенные задние натяжители цепи трещат на холодном старте.', 'К 120 тыс. км скапливается нагар на впускных клапанах.'],
                beforeYouBuy: [
                  'Послушайте первые 2–3 секунды холодного старта на треск цепей сзади мотора.',
                  'Проверьте плавность переключения DL501 с 2 на 1 передачу.',
                  'Осмотрите корпус масляного фильтра на течи.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Замена масла каждые 15 тыс. км', cost: '€280–380', ifIgnored: 'Износ натяжителей', damageCost: '€1 500+' },
                  { tier: 'yellow', km: '50–90 тыс. км / 3–6 лет', action: 'Свечи и масло DL501 ATF', cost: '€540–740', ifIgnored: 'Толчки и пропуски', damageCost: '€1 800+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка впуска и клапан PCV', cost: '€620–900', ifIgnored: 'Неровный холостой ход', damageCost: '€1 500+' },
                  { tier: 'orange', km: '130–170 тыс. км / 8–11 лет', action: 'Уплотнения маслофильтра и охлаждения', cost: '€480–780', ifIgnored: 'Течи масла/антифриза', damageCost: '€1 400+' },
                  { tier: 'red', km: '170–210 тыс. км / 10–13 лет', action: 'Ремонт мехатроника DL501', cost: '€1 100–1 900', ifIgnored: 'Аварийный режим коробки', damageCost: '€3 500+' },
                  { tier: 'red', km: '210–250+ тыс. км / 12–16 лет', action: 'Замена задних цепей ГРМ', cost: '€2 400–3 800', ifIgnored: 'Перескок цепи', damageCost: '€6 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.8, badges: { en: ['Fast DL501 · Check Mechatronic'], de: ['Flottes DL501 · Mechatronik'], ru: ['Быстрый DL501 · Мехатроник'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MMI 3G+'], de: ['Ausgereiftes MMI'], ru: ['Надёжный MMI 3G+'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['Silky V6 · ~64 dB'], de: ['Ruhiger V6 · ~64 dB'], ru: ['Тихий V6 · ~64 дБ'] } },
          interiorQualityFeatures: { score: 8.5, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 9.2, badges: { en: ['1,900 kg Braked'], de: ['1.900 kg Zuglast'], ru: ['Прицеп 1 900 кг'] } },
          accelerationOvertaking: { score: 7.8, badges: { en: ['8.1s 0–100 km/h'], de: ['8,1s 0–100 km/h'], ru: ['8,1с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 6.9, badges: { en: ['280 Nm · Likes Revs'], de: ['280 Nm · Drehzahl'], ru: ['280 Н·м · Обороты'] } },
          handlingAgility: { score: 7.6, badges: { en: ['Torsen quattro Grip'], de: ['Torsen-quattro-Grip'], ru: ['Зацеп Torsen quattro'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['~34.8m 100–0'], de: ['~34,8m 100–0'], ru: ['~34,8м 100–0'] } },
          efficiencyFuel: { score: 4.1, badges: { en: ['8.9–10.1 L/100km'], de: ['8,9–10,1 L/100km'], ru: ['8,9–10,1 л/100 км'] } },
          taxInsuranceNorm: { score: 5.4, badges: { en: ['Euro 5 · Higher Tax'], de: ['Euro 5 · Höhere Steuer'], ru: ['Euro 5 · Высокий налог'] } },
          maintenanceRepairCosts: {
            score: 6.1,
            badges: { en: ['V6 Service Pricing'], de: ['V6-Wartungskosten'], ru: ['Бюджет V6'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: '6 spark plugs & DL501 fluid', de: '6 Zündkerzen & DL501-Öl', ru: '6 свечей и масло DL501' }, cost: '€540–€740' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' }, action: { en: 'Coolant & rear diff oil check', de: 'Kühlmittel & Diff-Öl prüfen', ru: 'Антифриз и масло редуктора' }, cost: '€240–€360' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Intake valve carbon walnut blast', de: 'Einlassventile reinigen (Walnuss)', ru: 'Чистка впускных клапанов' }, cost: '€620–€900', risk: { en: 'Misfires & sluggish pull', de: 'Zündaussetzer & Leistungsverlust', ru: 'Пропуски и потеря тяги' }, damage: '€1,500+' },
                { when: { en: '180,000–240,000 km', de: '180.000–240.000 km', ru: '180–240 тыс. км' }, action: { en: 'Rear timing chain kit', de: 'Hinterer Steuerkettensatz', ru: 'Комплект задних цепей ГРМ' }, cost: '€2,400–€3,800', risk: { en: 'Chain skip destroying valves', de: 'Kettenübersprung & Motorschaden', ru: 'Перескок цепи' }, damage: '€6,000+' }
              ]
            }
          },
          depreciationResale: { score: 8.1, badges: { en: ['Niche V6 Demand'], de: ['Nische für V6-Fans'], ru: ['Ниша для любителей V6'] } }
        }
      },
      {
        id: '2.0-tfsi-252',
        defaultGearboxId: '7-stronic-awd',
        gearboxes: [
          {
            id: '7-stronic-fwd',
            estUsedPrice: '€18,400',
            specOverrides: { sprint0100: '6.7 s', topSpeed: '250 km/h', realWorldFuel: '7.4–8.4 L/100km', driveline: 'FWD · Open Diff', tractionDiff: { en: 'FWD · Electronic Traction Control', de: 'FWD · Elektronische Traktionskontrolle', ru: 'FWD · Электронная антипробуксовка' } },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.6, badges: { en: ['6.7s 0–100 km/h'], de: ['6,7s 0–100 km/h'], ru: ['6,7с до 100 км/ч'] } },
              efficiencyFuel: { score: 5.7, badges: { en: ['7.4–8.4 L/100km'], de: ['7,4–8,4 L/100km'], ru: ['7,4–8,4 л/100 км'] } }
            }
          },
          { id: '7-stronic-awd', isDefault: true }
        ],
        buyerFitGroup: 'c7-petrol',
        dossierGroup: 'c7-chassis',
        fuelType: 'petrol',
        hp: 252,
        drivetrain: 'AWD',
        engineBadge: '2.0 TFSI quattro • 252 HP',
        engineSubLabel: {
          en: '2.0L Turbo Euro 6 (09/2014–05/2018) • 7-S tronic',
          de: '2.0L Turbo Euro 6 (09/2014–05/2018) • 7-S tronic',
          ru: '2.0L Турбо Euro 6 (09/2014–05/2018) • 7-S tronic'
        },
        originalMsrp: { en: '€51,800 New', de: '51.800 € Neu', ru: '€51 800 новый' },
        estUsedPrice: '€20,200',
        perkLabel: { en: 'Quick 5.8s quattro • Light 4-Cyl Nose', de: 'Flotte 5,8 s quattro • Leichte Front', ru: 'Быстрые 5,8 с quattro • Лёгкий нос' },
        remarkablePositives: {
          en: [
            'Robust Gen 3 EA888 with strong 370 Nm punch',
            'Brisk 5.8s sprint with permanent quattro traction',
            'Lighter front end turns in sharper than V6 models',
            'Quiet 65 dB cabin and 565–1,680 L Avant bay',
            'Strong used demand among Euro 6 petrol buyers'
          ],
          de: [
            'Standfester Gen-3-EA888 mit kräftigen 370 Nm',
            'Starke 5,8 s auf 100 km/h dank quattro',
            'Leichtere Front lenkt agiler ein als die V6',
            'Leise 65 dB und 565–1.680 L Avant-Kofferraum',
            'Hohe Nachfrage bei Euro-6-Benziner-Käufern'
          ],
          ru: [
            'Крепкий Gen 3 EA888 с тягой 370 Н·м',
            'Быстрые 5,8 с до 100 км/ч с полным приводом',
            'Лёгкая морда рулится острее, чем версии V6',
            'Тихие 65 дБ и багажник 565–1 680 л в Avant',
            'Высокий спрос среди искателей бензина Euro 6'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic thermostat housing leaks after 100k km',
            'DL501 S tronic demands strict 60k fluid service',
            'Real-world consumption reaches 8.2–9.4 L/100km',
            'High resale value keeps clean examples expensive',
            'Firm steering/chassis on optional 20-inch S line wheels'
          ],
          de: [
            'Kunststoff-Thermostat wird nach 100 Tkm undicht',
            'DL501 S tronic braucht striktes 60-Tkm-Öl',
            'Realverbrauch liegt bei 8,2–9,4 L/100km',
            'Hoher Restwert macht gute Wagen teuer',
            'Straffes Abrollen auf optionalen 20-Zoll-Rädern'
          ],
          ru: [
            'Пластиковый термостат течёт после 100 тыс. км',
            'DL501 S tronic требует масла каждые 60 тыс. км',
            'Реальный расход достигает 8,2–9,4 л/100 км',
            'Высокие цены на ухоженные экземпляры',
            'Жёсткий ход на опциональных 20-дюймовых дисках'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TFSI I4 Turbo (EA888 Gen 3)', de: '2.0L TFSI Reihenvierzylinder Turbo', ru: '2.0L TFSI R4 Турбо' },
          forcedInduction: '@turbo',
          injection: '@dualInj',
          driveline: 'AWD · Torsen quattro',
          tractionDiff: { en: 'AWD · Torsen Centre Diff', de: 'Allrad · Torsen-Mittendifferenzial', ru: 'AWD · Межосевой Torsen' },
          towingBraked: '1,900 kg',
          sprint0100: '5.8 s',
          topSpeed: '250 km/h',
          peakTorque: '370 Nm @ 1,600–4,500 rpm',
          passingPunch: { en: 'Effortless · 370 Nm Surge', de: 'Müheloser 370-Nm-Schub', ru: 'Уверенный рывок 370 Н·м' },
          realWorldFuel: '8.2–9.4 L/100km',
          tankRange: '73 L (~830 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.5,
            badges: { en: ['Strong Gen-3 252 HP'], de: ['Standfester 252-PS-Gen-3'], ru: ['Крепкий 252 л.с. Gen 3'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L TFSI I4 Turbo (EA888 Gen 3)', de: '2.0L TFSI Reihenvierzylinder Turbo', ru: '2.0L TFSI R4 Турбо' } },
                  { k: 'engineCode', v: 'CYPA / CYNB · 1,984 cc' },
                  { k: 'output', v: { en: '185 kW (252 HP)', de: '185 kW (252 PS)', ru: '185 кВт (252 л.с.)' } }
                ],
                note: { en: 'Robust Gen 3 unit offering near-3.0T pace with much lighter nose weight.', de: 'Starker Gen-3-Motor mit fast V6-Fahrleistungen bei deutlich leichterer Front.', ru: 'Надёжный Gen 3, дающий динамику почти на уровне V6 с лёгким передом.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Fastest 4-Cylinder C7 — Lighter & Simpler Than V6',
                strengths: ['Dual injection and updated rings banish early EA888 oil-burn fears.', '5.8s 0–100 km/h with Torsen quattro makes it an underrated sleeper.'],
                watchouts: ['Thermostat/water pump module leaks around 100k km.', 'DL501 S tronic requires verified 60k fluid services.'],
                beforeYouBuy: [
                  'Check pink coolant residue around the front thermostat housing.',
                  'Test DL501 shifts under light throttle in D and brisk pull in S.',
                  'Confirm unmodified ECU software if seeking long-term reliability.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '15,000 km oil changes', cost: '€250–€350', ifIgnored: 'Accelerated turbo heat wear', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '50,000–90,000 km / 3–6 yrs', action: 'Spark plugs & DL501 ATF service', cost: '€540–€740', ifIgnored: 'Harsh shifts & misfires', damageCost: '€1,800+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Thermostat & water pump module', cost: '€580–€820', ifIgnored: 'Overheating risk', damageCost: '€2,200+' },
                  { tier: 'orange', km: '130,000–170,000 km / 8–11 yrs', action: 'Front aluminum arms & brake discs', cost: '€780–€1,150', ifIgnored: 'Uneven wear & vibration', damageCost: '€1,500+' },
                  { tier: 'red', km: '170,000–210,000 km / 10–13 yrs', action: 'DL501 mechatronic kit check', cost: '€1,100–€1,900', ifIgnored: 'Gearbox fault warning', damageCost: '€3,500+' },
                  { tier: 'red', km: '210,000–250,000+ km / 12–16 yrs', action: 'Timing chain & turbo wastegate check', cost: '€950–€1,700', ifIgnored: 'Boost loss / cam codes', damageCost: '€3,200+' }
                ]
              },
              de: {
                headline: 'Schnellster Vierzylinder-C7 — agiler als viele V6',
                strengths: ['Dual-Einspritzung und neue Ringe lösen das frühe Ölproblem.', '5,8 s mit Torsen-quattro machen ihn zum souveränen Understatement-Kombi.'],
                watchouts: ['Thermostat-Modul wird oft ab 100 Tkm undicht.', 'DL501 braucht verlässliche 60.000-km-Ölwechsel.'],
                beforeYouBuy: [
                  'Rosa Kühlmittelspuren am vorderen Thermostatgehäuse prüfen.',
                  'DL501-Schaltwechsel ruhig in D und zügig in S testen.',
                  'Auf serienmäßige Software achten, wenn lange Haltbarkeit zählt.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '15.000-km-Ölwechsel', cost: '250–350 €', ifIgnored: 'Höherer Turbo-Verschleiß', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '50.000–90.000 km / 3–6 J.', action: 'Zündkerzen & DL501-Ölservice', cost: '540–740 €', ifIgnored: 'Ruckeln & Zündaussetzer', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Thermostat- & Wasserpumpenmodul', cost: '580–820 €', ifIgnored: 'Überhitzungsrisiko', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '130.000–170.000 km / 8–11 J.', action: 'Alu-Querlenker & Bremsscheiben', cost: '780–1.150 €', ifIgnored: 'Vibrationen & Reifenverschleiß', damageCost: '1.500 €+' },
                  { tier: 'red', km: '170.000–210.000 km / 10–13 J.', action: 'DL501-Mechatronik prüfen', cost: '1.100–1.900 €', ifIgnored: 'Getriebe-Warnmeldung', damageCost: '3.500 €+' },
                  { tier: 'red', km: '210.000–250.000+ km / 12–16 J.', action: 'Steuerkette & Wastegate prüfen', cost: '950–1.700 €', ifIgnored: 'Ladedruckverlust', damageCost: '3.200 €+' }
                ]
              },
              ru: {
                headline: 'Самый быстрый 4-цилиндровый C7 — легче и проще V6',
                strengths: ['Двойной впрыск и новые кольца убрали проблему масложора.', '5,8 с с Torsen quattro — отличный скрытый спорт-универсал.'],
                watchouts: ['Термостат и помпа часто текут к 100 тыс. км.', 'DL501 требует регулярной замены масла каждые 60 тыс. км.'],
                beforeYouBuy: [
                  'Проверьте розовые следы антифриза у термостата.',
                  'Протестируйте переключения DL501 в D и в режиме S.',
                  'Предпочитайте заводскую прошивку без чип-тюнинга.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Замена масла каждые 15 тыс. км', cost: '€250–350', ifIgnored: 'Ускоренный износ турбины', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '50–90 тыс. км / 3–6 лет', action: 'Свечи и масло DL501 ATF', cost: '€540–740', ifIgnored: 'Толчки и пропуски', damageCost: '€1 800+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Модуль термостата и помпы', cost: '€580–820', ifIgnored: 'Риск перегрева', damageCost: '€2 200+' },
                  { tier: 'orange', km: '130–170 тыс. км / 8–11 лет', action: 'Передние рычаги и тормоза', cost: '€780–1 150', ifIgnored: 'Биение и износ шин', damageCost: '€1 500+' },
                  { tier: 'red', km: '170–210 тыс. км / 10–13 лет', action: 'Ревизия мехатроника DL501', cost: '€1 100–1 900', ifIgnored: 'Ошибки коробки', damageCost: '€3 500+' },
                  { tier: 'red', km: '210–250+ тыс. км / 12–16 лет', action: 'Цепь ГРМ и вестгейт турбины', cost: '€950–1 700', ifIgnored: 'Потеря наддува', damageCost: '€3 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.8, badges: { en: ['Fast DL501 · Check Mechatronic'], de: ['Flottes DL501 · Mechatronik'], ru: ['Быстрый DL501 · Мехатроник'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Updated Facelift MMI'], de: ['Facelift-MMI MIB'], ru: ['Обновлённый MMI'] } },
          rideNoiseComfort: { score: 8.4, badges: { en: ['~65 dB Cabin'], de: ['~65 dB leise'], ru: ['Тихий ~65 дБ'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 9.2, badges: { en: ['1,900 kg Braked'], de: ['1.900 kg Zuglast'], ru: ['Прицеп 1 900 кг'] } },
          accelerationOvertaking: { score: 9.4, badges: { en: ['5.8s 0–100 km/h'], de: ['5,8s 0–100 km/h'], ru: ['5,8с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 8.7, badges: { en: ['370 Nm Surge'], de: ['370 Nm Schub'], ru: ['370 Н·м рывок'] } },
          handlingAgility: { score: 7.9, badges: { en: ['Sharpest Non-S6 C7'], de: ['Agilster Serien-C7'], ru: ['Самый живой C7'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['~34.5m 100–0'], de: ['~34,5m 100–0'], ru: ['~34,5м 100–0'] } },
          efficiencyFuel: { score: 4.8, badges: { en: ['8.2–9.4 L/100km'], de: ['8,2–9,4 L/100km'], ru: ['8,2–9,4 л/100 км'] } },
          taxInsuranceNorm: { score: 6.5, badges: { en: ['Euro 6 · Moderate Tax'], de: ['Euro 6 · Mittlere Steuer'], ru: ['Euro 6 · Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.0,
            badges: { en: ['Lower Than V6 Bills'], de: ['Günstiger als V6'], ru: ['Дешевле V6'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & DL501 fluid service', de: 'Zündkerzen & DL501-Ölservice', ru: 'Свечи и масло DL501' }, cost: '€540–€740' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' }, action: { en: 'Coolant & brake fluid refresh', de: 'Kühlmittel & Bremsflüssigkeit', ru: 'Антифриз и тормозная жидкость' }, cost: '€210–€310' }
              ],
              critical: [
                { when: { en: '100,000–145,000 km', de: '100.000–145.000 km', ru: '100–145 тыс. км' }, action: { en: 'Thermostat & water pump module', de: 'Thermostat- & Wasserpumpenmodul', ru: 'Модуль термостата и помпы' }, cost: '€580–€820', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust & Überhitzung', ru: 'Утечка антифриза и перегрев' }, damage: '€2,200+' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'DL501 mechatronic kit', de: 'DL501-Mechatronik-Reparatursatz', ru: 'Ремкомплект мехатроника DL501' }, cost: '€1,100–€1,900', risk: { en: 'Harsh shifting & fault codes', de: 'Schaltschläge & Fehlercodes', ru: 'Толчки и аварийный режим' }, damage: '€3,500+' }
              ]
            }
          },
          depreciationResale: { score: 8.5, badges: { en: ['High Enthusiast Demand'], de: ['Stark nachgefragt'], ru: ['Высокий спрос'] } }
        }
      },
      {
        id: '3.0-tfsi-310',
        defaultGearboxId: '7-stronic-awd',
        gearboxes: [{ id: '7-stronic-awd', isDefault: true }],
        buyerFitGroup: 'c7-petrol',
        dossierGroup: 'c7-chassis',
        fuelType: 'petrol',
        hp: 310,
        drivetrain: 'AWD',
        engineBadge: '3.0 TFSI V6 quattro • 310 HP',
        engineSubLabel: {
          en: '3.0L V6 Supercharged (03/2011–09/2014) • 7-S tronic',
          de: '3.0L V6 Kompressor (03/2011–09/2014) • 7-S tronic',
          ru: '3.0L V6 Компрессор (03/2011–09/2014) • 7-S tronic'
        },
        originalMsrp: { en: '€56,900 New', de: '56.900 € Neu', ru: '€56 900 новый' },
        estUsedPrice: '€17,800',
        perkLabel: { en: 'Instant Supercharged V6 • 5.5s Sprint', de: 'Spontaner V6-Kompressor • 5,5 s Sprint', ru: 'Мгновенный V6 компрессор • 5,5 с' },
        remarkablePositives: {
          en: [
            'Instant supercharged V6 response with 440 Nm',
            'Blistering 5.5s sprint with Torsen quattro',
            'Silky 6-cylinder soundtrack and calm 64 dB cabin',
            'Practical 565–1,680 L Avant business estate',
            'Cult favorite tuning-friendly executive sleeper'
          ],
          de: [
            'Spontaner V6-Kompressor mit satten 440 Nm',
            'Schnelle 5,5 s auf 100 km/h mit quattro',
            'Feiner Sechszylinder-Klang und ruhige 64 dB',
            'Großer 565–1.680-L-Avant-Kofferraum',
            'Beliebter Understatement-Sechszylinder'
          ],
          ru: [
            'Мгновенный отклик компрессора V6 и 440 Н·м',
            'Быстрые 5,5 с до 100 км/ч с Torsen quattro',
            'Благородный звук V6 и тихий салон 64 дБ',
            'Практичный универсал 565–1 680 л Avant',
            'Культовый мотор с большим запасом тюнинга'
          ]
        },
        notableNegatives: {
          en: [
            'PCV, thermostat & supercharger coolant leaks',
            'Timing chain tensioner rattle on cold starts',
            'Heavy 10.2–11.8 L/100km in everyday petrol use',
            'DL501 S tronic mechatronic wear on early cars',
            'High tax, insurance, and brake/tyre bills'
          ],
          de: [
            'PCV, Thermostat & Ladeluftkühler werden undicht',
            'Steuerkettenspanner rasseln teils beim Kaltstart',
            'Hoher Realverbrauch von 10,2–11,8 L/100km',
            'DL501-Mechatronik bei frühen Jahrgängen',
            'Hohe Steuer, Versicherung & Verschleißkosten'
          ],
          ru: [
            'Течи PCV, термостата и интеркулеров компрессора',
            'Треск натяжителей цепей на холодном запуске',
            'Высокий расход бензина 10,2–11,8 л/100 км',
            'Износ мехатроника DL501 на ранних годах',
            'Высокие налоги, страховка и расходники'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L TFSI V6 Supercharged (EA837)', de: '3.0L TFSI V6 Kompressor', ru: '3.0L TFSI V6 Компрессор' },
          forcedInduction: '@supercharger',
          injection: '@direct',
          driveline: 'AWD · Torsen quattro',
          tractionDiff: { en: 'AWD · Torsen Centre Diff', de: 'Allrad · Torsen-Mittendifferenzial', ru: 'AWD · Межосевой Torsen' },
          towingBraked: '2,100 kg',
          sprint0100: '5.5 s',
          topSpeed: '250 km/h',
          peakTorque: '440 Nm @ 2,900–4,500 rpm',
          passingPunch: { en: 'Instant Supercharger Surge', de: 'Sofortiger Kompressor-Schub', ru: 'Мгновенный рывок компрессора' },
          realWorldFuel: '10.2–11.8 L/100km',
          tankRange: '75 L (~680 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.3,
            badges: { en: ['Strong Block · Watch PCV'], de: ['Solider Block · PCV prüfen'], ru: ['Крепкий блок · PCV'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L TFSI V6 Supercharged (EA837)', de: '3.0L TFSI V6 Kompressor', ru: '3.0L TFSI V6 Компрессор' } },
                  { k: 'engineCode', v: 'CGWB / CGWD · 2,995 cc' },
                  { k: 'output', v: { en: '220–228 kW (300–310 HP)', de: '220–228 kW (300–310 PS)', ru: '220–228 кВт (300–310 л.с.)' } }
                ],
                note: { en: 'Early 2011–2012 cars rated 300 HP; updated 310 HP through 2014. Built tough if PCV/cooling refreshed.', de: '2011–2012 mit 300 PS, danach 310 PS. Sehr kräftig bei gepflegter Kühlung.', ru: '2011–2012 гг. — 300 л.с., далее 310 л.с. Крепкий мотор при уходе за охлаждением.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Thrilling Supercharged V6 — Refresh Under-Blower Cooling',
                strengths: ['Stout cast-aluminum V6 block handles high torque cleanly.', 'Instant lag-free supercharger response puts early turbo rivals to shame.'],
                watchouts: ['PCV breather, water pump, and thermostat under the blower fail together around 120k km.', 'Timing chain tensioners can rattle briefly on cold starts.'],
                beforeYouBuy: [
                  'Listen dead cold for >3 seconds of upper chain rattle behind the engine.',
                  'Check service receipts for PCV, thermostat, and supercharger intercooler core service.',
                  'Confirm DL501 shifts cleanly between 1st, 2nd, and Reverse when hot.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '10–15k km oil changes & spark plugs', cost: '€320–€450', ifIgnored: 'Tensioner wear', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '50,000–90,000 km / 3–6 yrs', action: 'DL501 ATF & external filter', cost: '€420–€580', ifIgnored: 'Solenoid wear', damageCost: '€1,900+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'PCV, thermostat & water pump bundle', cost: '€1,200–€1,800', ifIgnored: 'Internal coolant leak & misfires', damageCost: '€3,000+' },
                  { tier: 'orange', km: '130,000–170,000 km / 8–11 yrs', action: 'Carbon clean & supercharger belt/oil', cost: '€780–€1,150', ifIgnored: 'Loss of power & belt snap', damageCost: '€2,000+' },
                  { tier: 'red', km: '170,000–210,000 km / 10–13 yrs', action: 'DL501 mechatronic kit & catalysts check', cost: '€1,400–€2,600', ifIgnored: 'Catalyst melt or limp mode', damageCost: '€4,500+' },
                  { tier: 'red', km: '210,000–250,000+ km / 12–16 yrs', action: 'Rear timing chain kit (engine-out)', cost: '€2,600–€4,200', ifIgnored: 'Chain jump & engine failure', damageCost: '€7,000+' }
                ]
              },
              de: {
                headline: 'Faszination V6-Kompressor — PCV & Kühlung im Blick',
                strengths: ['Sehr stabiler V6-Block verkraftet hohes Drehmoment souverän.', 'Sofortiges Ansprechen ohne Turboloch begeistert im Alltag.'],
                watchouts: ['PCV, Wasserpumpe und Thermostat unter dem Kompressor altern gemeinsam ab 120 Tkm.', 'Steuerkettenspanner rasseln im Alter teils kurz beim Kaltstart.'],
                beforeYouBuy: [
                  'Kaltstart abhören: länger als 3 Sek. Rasseln deutet auf Spanner hin.',
                  'Nach Belegen für PCV, Thermostat und Ladeluftkühler-Wartung fragen.',
                  'Warmgefahrene DL501-Schaltung zwischen 1, 2 und R testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '10–15-Tkm-Ölwechsel & Kerzen', cost: '320–450 €', ifIgnored: 'Spanner-Verschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '50.000–90.000 km / 3–6 J.', action: 'DL501-Ölwechsel inkl. Außenfilter', cost: '420–580 €', ifIgnored: 'Ventil-Verschleiß', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'PCV, Thermostat & Wasserpumpe im Paket', cost: '1.200–1.800 €', ifIgnored: 'Kühlmittel im Motoröl', damageCost: '3.000 €+' },
                  { tier: 'orange', km: '130.000–170.000 km / 8–11 J.', action: 'Einlass-Reinigung & Kompressor-Riemen', cost: '780–1.150 €', ifIgnored: 'Leistungsverlust / Riemenriss', damageCost: '2.000 €+' },
                  { tier: 'red', km: '170.000–210.000 km / 10–13 J.', action: 'DL501-Mechatronik & Katalysatoren prüfen', cost: '1.400–2.600 €', ifIgnored: 'Kat-Schaden / Notlauf', damageCost: '4.500 €+' },
                  { tier: 'red', km: '210.000–250.000+ km / 12–16 J.', action: 'Steuerkettensatz (Motorausbau)', cost: '2.600–4.200 €', ifIgnored: 'Kettenübersprung', damageCost: '7.000 €+' }
                ]
              },
              ru: {
                headline: 'Яркий компрессорный V6 — обновите охлаждение и PCV',
                strengths: ['Очень прочный блок V6 спокойно держит высокий момент.', 'Мгновенная тяга компрессора без малейшей турбоямы.'],
                watchouts: ['PCV, помпа и термостат под компрессором обычно просят замены к 120 тыс. км.', 'Натяжители цепей могут трещать на холодном старте.'],
                beforeYouBuy: [
                  'Послушайте холодный запуск: треск дольше 3 секунд — признак износа натяжителей.',
                  'Спросите чеки по PCV, термостату и охлаждению компрессора.',
                  'Проверьте мягкость DL501 между 1, 2 и R на горячую.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 10–15 тыс. км и свечи', cost: '€320–450', ifIgnored: 'Износ натяжителей', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '50–90 тыс. км / 3–6 лет', action: 'Масло и фильтр DL501 ATF', cost: '€420–580', ifIgnored: 'Износ соленоидов', damageCost: '€1 900+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Пакет PCV, термостат и помпа', cost: '€1 200–1 800', ifIgnored: 'Антифриз в масле / пропуски', damageCost: '€3 000+' },
                  { tier: 'orange', km: '130–170 тыс. км / 8–11 лет', action: 'Чистка впуска и ремень компрессора', cost: '€780–1 150', ifIgnored: 'Потеря мощности / обрыв', damageCost: '€2 000+' },
                  { tier: 'red', km: '170–210 тыс. км / 10–13 лет', action: 'Мехатроник DL501 и катализаторы', cost: '€1 400–2 600', ifIgnored: 'Оплавление катов / авария', damageCost: '€4 500+' },
                  { tier: 'red', km: '210–250+ тыс. км / 12–16 лет', action: 'Замена задних цепей ГРМ', cost: '€2 600–4 200', ifIgnored: 'Перескок цепи', damageCost: '€7 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.8, badges: { en: ['Fast DL501 · Check Mechatronic'], de: ['Flottes DL501 · Mechatronik'], ru: ['Быстрый DL501 · Мехатроник'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MMI 3G+'], de: ['Ausgereiftes MMI'], ru: ['Надёжный MMI 3G+'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['Smooth V6 · ~64 dB'], de: ['Feiner V6 · ~64 dB'], ru: ['Тихий V6 · ~64 дБ'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 9.4, badges: { en: ['2,100 kg Braked'], de: ['2.100 kg Zuglast'], ru: ['Прицеп 2 100 кг'] } },
          accelerationOvertaking: { score: 9.6, badges: { en: ['5.5s 0–100 km/h'], de: ['5,5s 0–100 km/h'], ru: ['5,5с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 9.6, badges: { en: ['440 Nm Supercharged'], de: ['440 Nm Kompressor'], ru: ['440 Н·м компрессор'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Torsen quattro Grip'], de: ['Torsen-quattro-Grip'], ru: ['Зацеп Torsen quattro'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['Large V6 Discs'], de: ['Große V6-Bremse'], ru: ['Усиленные тормоза'] } },
          efficiencyFuel: { score: 2.6, badges: { en: ['10.2–11.8 L/100km'], de: ['10,2–11,8 L/100km'], ru: ['10,2–11,8 л/100 км'] } },
          taxInsuranceNorm: { score: 4.8, badges: { en: ['Euro 5 · High Cost'], de: ['Euro 5 · Teuer'], ru: ['Euro 5 · Высокий налог'] } },
          maintenanceRepairCosts: {
            score: 5.7,
            badges: { en: ['Budget Blower Care'], de: ['Kompressor-Budget'], ru: ['Бюджет V6 компрессор'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: '6 spark plugs & DL501 ATF', de: '6 Zündkerzen & DL501-Öl', ru: '6 свечей и масло DL501' }, cost: '€580–€780' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' }, action: { en: 'Supercharger belt & coolant flush', de: 'Kompressorriemen & Kühlmittel', ru: 'Ремень компрессора и антифриз' }, cost: '€340–€480' }
              ],
              critical: [
                { when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' }, action: { en: 'PCV, thermostat & water pump under blower', de: 'PCV, Thermostat & Pumpe unter Kompressor', ru: 'PCV, термостат и помпа' }, cost: '€1,200–€1,800', risk: { en: 'Coolant leak into oil / misfires', de: 'Kühlmittel im Öl / Aussetzer', ru: 'Антифриз в масле / пропуски' }, damage: '€3,000+' },
                { when: { en: '180,000–240,000 km', de: '180.000–240.000 km', ru: '180–240 тыс. км' }, action: { en: 'Timing chain & tensioners (engine-out)', de: 'Steuerkette & Spanner (Motorausbau)', ru: 'Цепи ГРМ и натяжители' }, cost: '€2,600–€4,200', risk: { en: 'Chain skip & bent valves', de: 'Kettenübersprung', ru: 'Перескок цепи' }, damage: '€7,000+' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Cult V6 Sleeper'], de: ['Beliebter Klassiker'], ru: ['Спрос энтузиастов'] } }
        }
      },
      {
        id: '3.0-tfsi-333',
        defaultGearboxId: '7-stronic-awd',
        gearboxes: [{ id: '7-stronic-awd', isDefault: true }],
        buyerFitGroup: 'c7-petrol',
        dossierGroup: 'c7-chassis',
        fuelType: 'petrol',
        hp: 333,
        drivetrain: 'AWD',
        engineBadge: '3.0 TFSI V6 quattro • 333 HP',
        engineSubLabel: {
          en: '3.0L V6 Supercharged Euro 6 (09/2014–05/2018) • 7-S tronic',
          de: '3.0L V6 Kompressor Euro 6 (09/2014–05/2018) • 7-S tronic',
          ru: '3.0L V6 Компрессор Euro 6 (09/2014–05/2018) • 7-S tronic'
        },
        originalMsrp: { en: '€60,200 New', de: '60.200 € Neu', ru: '€60 200 новый' },
        estUsedPrice: '€24,500',
        perkLabel: { en: 'Peak Non-S6 C7 • Dual-Inj CREC V6', de: 'Top-Benziner ohne S6 • CREC-Kompressor', ru: 'Топ-бензин до S6 • CREC компрессор' },
        remarkablePositives: {
          en: [
            'Superb 5.1s sprint near S6 pace with V6 charm',
            'Updated CREC adds dual injection to cut carbon',
            'Magnetic clutch decouples blower for gentler cruising',
            'Euro 6 petrol compliance with refined 64 dB cabin',
            'Strong collector appeal and firm residual values'
          ],
          de: [
            'Starke 5,1 s auf 100 km/h fast auf S6-Niveau',
            'CREC-Update mit Dual-Einspritzung gegen Verkokung',
            'Magnetkupplung schont den Verbrauch beim Gleiten',
            'Euro-6-Benziner mit ruhigen 64 dB im Innenraum',
            'Hohe Beliebtheit und stabiler Restwert'
          ],
          ru: [
            'Впечатляющие 5,1 с почти на уровне S6',
            'Обновлённый CREC с двойным впрыском против нагара',
            'Электромуфта отключает компрессор на круизе',
            'Бензин Euro 6 и тихий салон 64 дБ',
            'Высокий интерес на вторичке и крепкая цена'
          ]
        },
        notableNegatives: {
          en: [
            'High 9.6–11.2 L/100km in everyday fuel spend',
            'Blower magnetic clutch & water pump wear items',
            'High purchase price for clean low-km examples',
            'DL501 S tronic requires strict 60k fluid service',
            'Expensive tyres, brakes, tax & insurance'
          ],
          de: [
            'Hoher Realverbrauch von 9,6–11,2 L/100km',
            'Magnetkupplung & Wasserpumpe als Verschleißteil',
            'Hohe Marktpreise für gepflegte Exemplare',
            'DL501 verlangt strikte 60.000-km-Ölwechsel',
            'Teure Reifen, Bremsen, Steuer & Versicherung'
          ],
          ru: [
            'Высокий реальный расход 9,6–11,2 л/100 км',
            'Муфта компрессора и помпа требуют контроля',
            'Высокие цены на ухоженные машины',
            'DL501 требует строгого ТО каждые 60 тыс. км',
            'Дорогие шины, тормоза, налог и страховка'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L TFSI V6 Supercharged (CREC)', de: '3.0L TFSI V6 Kompressor (CREC)', ru: '3.0L TFSI V6 Компрессор (CREC)' },
          forcedInduction: '@supercharger',
          injection: '@dualInj',
          driveline: 'AWD · Torsen quattro',
          tractionDiff: { en: 'AWD · Torsen Centre Diff', de: 'Allrad · Torsen-Mittendifferenzial', ru: 'AWD · Межосевой Torsen' },
          towingBraked: '2,100 kg',
          sprint0100: '5.1 s',
          topSpeed: '250 km/h',
          peakTorque: '440 Nm @ 2,900–5,300 rpm',
          passingPunch: { en: 'Fierce Instant V6 Pull', de: 'Satter Sofort-Schub bis 250', ru: 'Мгновенная тяга до 250' },
          realWorldFuel: '9.6–11.2 L/100km',
          tankRange: '75 L (~720 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.2,
            badges: { en: ['Dual-Inj CREC V6'], de: ['Verbesserter CREC-V6'], ru: ['Доработанный CREC V6'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L TFSI V6 Supercharged (CREC)', de: '3.0L TFSI V6 Kompressor (CREC)', ru: '3.0L TFSI V6 Компрессор (CREC)' } },
                  { k: 'engineCode', v: 'CREC · 2,995 cc' },
                  { k: 'output', v: { en: '245 kW (333 HP)', de: '245 kW (333 PS)', ru: '245 кВт (333 л.с.)' } }
                ],
                note: { en: 'Final evolution of Audi’s supercharged V6 with dual injection and improved PCV/cooling.', de: 'Letzte Ausbaustufe des Kompressor-V6 mit Dual-Einspritzung und besserer Haltbarkeit.', ru: 'Финальная эволюция компрессорного V6 с двойным впрыском и улучшенным ресурсом.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Peak C7 Petrol — Improved CREC With S6-Like Pace',
                strengths: ['Dual injection keeps intake valves clean over high mileage.', 'Euro 6 and 5.1s punch without V8 cylinder-on-demand complexity.'],
                watchouts: ['Check supercharger magnetic clutch engagement and water pump weeping.', 'Stick strictly to 10–15k km oil changes to avoid ring coking.'],
                beforeYouBuy: [
                  'Feel for any chirp or shudder as the supercharger magnetic clutch engages under load.',
                  'Inspect oil consumption history and coolant level under the hood.',
                  'Verify DL501 fluid service stamps every 60,000 km.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '10–15k km oil changes & plugs', cost: '€320–€450', ifIgnored: 'Ring varnish buildup', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '50,000–90,000 km / 3–6 yrs', action: 'DL501 ATF & external filter', cost: '€420–€580', ifIgnored: 'Harsh shifts', damageCost: '€1,900+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Water pump, thermostat & belt check', cost: '€780–€1,250', ifIgnored: 'Coolant leak & overheating', damageCost: '€2,600+' },
                  { tier: 'orange', km: '130,000–170,000 km / 8–11 yrs', action: 'Supercharger clutch & front control arms', cost: '€1,100–€1,650', ifIgnored: 'Boost cut / tyre wear', damageCost: '€2,400+' },
                  { tier: 'red', km: '170,000–210,000 km / 10–13 yrs', action: 'DL501 mechatronic kit check', cost: '€1,200–€1,900', ifIgnored: 'Gearbox fault warning', damageCost: '€3,500+' },
                  { tier: 'red', km: '210,000–250,000+ km / 12–16 yrs', action: 'Rear timing chain & catalyst check', cost: '€2,400–€4,000', ifIgnored: 'Chain skip / emissions failure', damageCost: '€6,500+' }
                ]
              },
              de: {
                headline: 'Top-Benziner im C7 — verbesserter CREC mit S6-Tempo',
                strengths: ['Dual-Einspritzung schützt Ventile vor Verkokung.', 'Euro 6 und 5,1 s ohne V8-Zylinderabschaltungs-Komplexität.'],
                watchouts: ['Magnetkupplung des Kompressors und Wasserpumpe im Blick behalten.', 'Feste 10–15-Tkm-Ölwechsel beugen Ölkohle an den Ringen vor.'],
                beforeYouBuy: [
                  'Auf Zwitschern oder Ruckeln beim Zuschalten der Kompressor-Magnetkupplung achten.',
                  'Ölverbrauchs-Historie und Kühlmittelstand prüfen.',
                  'DL501-Ölwechsel alle 60.000 km im Scheckheft bestätigen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '10–15-Tkm-Ölwechsel & Kerzen', cost: '320–450 €', ifIgnored: 'Verkokung der Kolbenringe', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '50.000–90.000 km / 3–6 J.', action: 'DL501-Ölservice inkl. Filter', cost: '420–580 €', ifIgnored: 'Ruppige Schaltvorgänge', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Wasserpumpe, Thermostat & Riemen', cost: '780–1.250 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '2.600 €+' },
                  { tier: 'orange', km: '130.000–170.000 km / 8–11 J.', action: 'Kompressor-Kupplung & Querlenker', cost: '1.100–1.650 €', ifIgnored: 'Leistungsverlust / Reifenverschleiß', damageCost: '2.400 €+' },
                  { tier: 'red', km: '170.000–210.000 km / 10–13 J.', action: 'DL501-Mechatronik prüfen', cost: '1.200–1.900 €', ifIgnored: 'Getriebefehler', damageCost: '3.500 €+' },
                  { tier: 'red', km: '210.000–250.000+ km / 12–16 J.', action: 'Steuerketten & Katalysatoren prüfen', cost: '2.400–4.000 €', ifIgnored: 'Kettenübersprung', damageCost: '6.500 €+' }
                ]
              },
              ru: {
                headline: 'Пиковый бензин C7 — обновлённый CREC с динамикой S6',
                strengths: ['Двойной впрыск защищает впуск от нагара.', 'Euro 6 и 5,1 с без сложностей V8.'],
                watchouts: ['Следите за электромуфтой компрессора и помпой.', 'Короткие интервалы масла 10–15 тыс. км защищают кольца.'],
                beforeYouBuy: [
                  'Обратите внимание на щелчки или толчки при включении муфты компрессора.',
                  'Уточните расход масла и проверьте уровень антифриза.',
                  'Сверьте замену масла DL501 каждые 60 тыс. км.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 10–15 тыс. км и свечи', cost: '€320–450', ifIgnored: 'Закоксовка колец', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '50–90 тыс. км / 3–6 лет', action: 'Масло и фильтр DL501 ATF', cost: '€420–580', ifIgnored: 'Толчки при переключении', damageCost: '€1 900+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Помпа, термостат и ремень', cost: '€780–1 250', ifIgnored: 'Утечка и перегрев', damageCost: '€2 600+' },
                  { tier: 'orange', km: '130–170 тыс. км / 8–11 лет', action: 'Муфта компрессора и рычаги', cost: '€1 100–1 650', ifIgnored: 'Потеря тяги / износ шин', damageCost: '€2 400+' },
                  { tier: 'red', km: '170–210 тыс. км / 10–13 лет', action: 'Проверка мехатроника DL501', cost: '€1 200–1 900', ifIgnored: 'Ошибка коробки', damageCost: '€3 500+' },
                  { tier: 'red', km: '210–250+ тыс. км / 12–16 лет', action: 'Цепи ГРМ и катализаторы', cost: '€2 400–4 000', ifIgnored: 'Перескок цепи', damageCost: '€6 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.8, badges: { en: ['Fast DL501 · Check Mechatronic'], de: ['Flottes DL501 · Mechatronik'], ru: ['Быстрый DL501 · Мехатроник'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Updated Facelift MMI'], de: ['Facelift-MMI MIB'], ru: ['Обновлённый MMI'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['Smooth V6 · ~64 dB'], de: ['Feiner V6 · ~64 dB'], ru: ['Тихий V6 · ~64 дБ'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 9.4, badges: { en: ['2,100 kg Braked'], de: ['2.100 kg Zuglast'], ru: ['Прицеп 2 100 кг'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['5.1s 0–100 km/h'], de: ['5,1s 0–100 km/h'], ru: ['5,1с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 9.6, badges: { en: ['440 Nm Supercharged'], de: ['440 Nm Kompressor'], ru: ['440 Н·м компрессор'] } },
          handlingAgility: { score: 7.8, badges: { en: ['Torsen quattro Grip'], de: ['Torsen-quattro-Grip'], ru: ['Зацеп Torsen quattro'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['Large V6 Discs'], de: ['Große V6-Bremse'], ru: ['Усиленные тормоза'] } },
          efficiencyFuel: { score: 3.2, badges: { en: ['9.6–11.2 L/100km'], de: ['9,6–11,2 L/100km'], ru: ['9,6–11,2 л/100 км'] } },
          taxInsuranceNorm: { score: 5.2, badges: { en: ['Euro 6 · High Cost'], de: ['Euro 6 · Teuer'], ru: ['Euro 6 · Высокий налог'] } },
          maintenanceRepairCosts: {
            score: 6.1,
            badges: { en: ['CREC Flagship Budget'], de: ['CREC-Wartungsbudget'], ru: ['Бюджет CREC'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: '6 spark plugs & DL501 ATF', de: '6 Zündkerzen & DL501-Öl', ru: '6 свечей и масло DL501' }, cost: '€580–€780' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' }, action: { en: 'Supercharger belt & coolant flush', de: 'Kompressorriemen & Kühlmittel', ru: 'Ремень компрессора и антифриз' }, cost: '€340–€480' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Water pump, thermostat & blower clutch', de: 'Wasserpumpe, Thermostat & Kupplung', ru: 'Помпа, термостат и муфта' }, cost: '€1,100–€1,650', risk: { en: 'Coolant loss or boost cut', de: 'Kühlmittelverlust oder Leistungsverlust', ru: 'Утечка антифриза / потеря тяги' }, damage: '€2,800+' },
                { when: { en: '180,000–240,000 km', de: '180.000–240.000 km', ru: '180–240 тыс. км' }, action: { en: 'Rear timing chain check/kit', de: 'Steuerkette & Spanner', ru: 'Комплект задних цепей ГРМ' }, cost: '€2,400–€4,000', risk: { en: 'Chain skip & valve damage', de: 'Kettenübersprung', ru: 'Перескок цепи' }, damage: '€6,500+' }
              ]
            }
          },
          depreciationResale: { score: 8.5, badges: { en: ['Strong Collector Value'], de: ['Hoher Werterhalt'], ru: ['Крепкая ликвидность'] } }
        }
      },
      {
        id: '2.0-tdi-136',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: 'c7-diesel-4',
        dossierGroup: 'c7-chassis',
        fuelType: 'diesel',
        hp: 136,
        drivetrain: 'FWD',
        engineBadge: '2.0 TDI • 136 HP',
        engineSubLabel: {
          en: '2.0L Turbo-Diesel (01/2012–09/2014) • 6-MT',
          de: '2.0L Turbodiesel (01/2012–09/2014) • 6-Gang',
          ru: '2.0L Турбодизель (01/2012–09/2014) • 6-МКПП'
        },
        originalMsrp: { en: '€41,900 New', de: '41.900 € Neu', ru: '€41 900 новый' },
        estUsedPrice: '€12,800',
        perkLabel: { en: 'Fleet Efficiency Base • Manual Durability', de: 'Flotten-Sparversion • Robuste 6-Gang', ru: 'Экономичная база • Простая 6-МКПП' },
        remarkablePositives: {
          en: [
            'Low 5.4–6.2 L/100km in everyday diesel use',
            'Durable 6-speed manual avoids CVT/DSG repair bills',
            'Generous 565–1,680 L Avant executive estate',
            'Calm 65 dB cabin and supple long-trip ride',
            'Lowest entry price into a C7 TDI Avant'
          ],
          de: [
            'Niedriger Verbrauch von 5,4–6,2 L/100km',
            'Robuste 6-Gang-Schaltung ohne Automatik-Risiko',
            'Großer 565–1.680-L-Avant-Kofferraum',
            'Ruhige 65 dB und komfortables Langstreckenfahrwerk',
            'Günstigster Einstieg in den C7 TDI'
          ],
          ru: [
            'Низкий реальный расход 5,4–6,2 л/100 км',
            'Надёжная 6-МКПП без затрат на вариатор/робот',
            'Вместительный универсал 565–1 680 л Avant',
            'Тихий салон 65 дБ и мягкий ход по трассе',
            'Самый доступный вход в дизельный A6 C7'
          ]
        },
        notableNegatives: {
          en: [
            'Modest 10.3s sprint feels strained fully loaded',
            'Euro 5 diesel faces older city-zone limits',
            'EGR valve/cooler and DPF dislike short city runs',
            'Timing belt kit due every 210,000 km',
            'Many ex-fleet cars carry very high mileage'
          ],
          de: [
            'Träge 10,3 s wirken voll beladen angestrengt',
            'Euro-5-Diesel mit älterer Umweltzonen-Einstufung',
            'AGR und DPF mögen keine kurzen Stadtfahrten',
            'Zahnriemen-Wechsel bei 210.000 km fällig',
            'Viele Flottenwagen haben sehr hohe Laufleistung'
          ],
          ru: [
            'Скромные 10,3 с с полной загрузкой на трассе',
            'Дизель Euro 5 с ограничениями в старых зонах',
            'EGR и сажевый фильтр не любят короткие поездки',
            'Замена ремня ГРМ по регламенту на 210 тыс. км',
            'Много корпоративных машин с огромным пробегом'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TDI I4 Turbo-Diesel (EA189)', de: '2.0L TDI Reihenvierzylinder Diesel', ru: '2.0L TDI R4 Турбодизель' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,600 kg',
          sprint0100: '10.3 s',
          topSpeed: '209 km/h',
          peakTorque: '350 Nm @ 1,750–2,500 rpm',
          passingPunch: { en: 'Steady Low-End Diesel Pull', de: 'Ruhiger Diesel-Durchzug', ru: 'Ровная дизельная тяга' },
          realWorldFuel: '5.4–6.2 L/100km',
          tankRange: '65 L (~1,120 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['Proven EA189 Belt'], de: ['Bewährter EA189'], ru: ['Проверенный EA189'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L TDI I4 Turbo-Diesel (EA189)', de: '2.0L TDI Reihenvierzylinder Diesel', ru: '2.0L TDI R4 Турбодизель' } },
                  { k: 'engineCode', v: 'CGLE · 1,968 cc' },
                  { k: 'output', v: { en: '100 kW (136 HP)', de: '100 kW (136 PS)', ru: '100 кВт (136 л.с.)' } }
                ],
                note: { en: 'Detuned fleet-spec EA189 diesel prioritizing economy and long-term simplicity.', de: 'Gedrosselter Flotten-EA189 mit Fokus auf Sparsamkeit und Robustheit.', ru: 'Дефорсированный EA189 для корпоративных парков с отличным ресурсом.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Unstressed Fleet Diesel — Proven High-Mileage Runner',
                strengths: ['Detuned 136 HP spec runs cool and easily exceeds 300,000 km with highway care.', 'Pairs with the sturdy 6-speed manual gearbox only.'],
                watchouts: ['EGR cooler soot buildup and DPF regeneration issues on short trips.', 'Verify timing belt & water pump replacement around 210,000 km.'],
                beforeYouBuy: [
                  'Check documented timing belt & water pump sticker/receipt.',
                  'Inspect oil filler cap and coolant tank for emulsified residue.',
                  'Test clutch bite point and listen for dual-mass flywheel rattle at idle.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '15,000 km oil & fuel filter service', cost: '€240–€340', ifIgnored: 'Injector wear', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '50,000–100,000 km / 3–6 yrs', action: 'Brake fluid & gearbox oil check', cost: '€180–€260', ifIgnored: 'Stiff shifting', damageCost: '€600+' },
                  { tier: 'orange', km: '100,000–150,000 km / 6–9 yrs', action: 'EGR cooler / valve clean or replace', cost: '€580–€920', ifIgnored: 'Limp mode & soot buildup', damageCost: '€1,500+' },
                  { tier: 'orange', km: '150,000–190,000 km / 9–12 yrs', action: 'Clutch kit & dual-mass flywheel', cost: '€950–€1,400', ifIgnored: 'Heavy chatter / breakdown', damageCost: '€1,800+' },
                  { tier: 'red', km: '190,000–220,000 km / 10–14 yrs', action: 'Timing belt, tensioners & water pump kit', cost: '€680–€980', ifIgnored: 'Belt snap destroys engine', damageCost: '€4,000+' },
                  { tier: 'red', km: '220,000–250,000+ km / 12–16 yrs', action: 'DPF ash cleaning & injector seals', cost: '€550–€950', ifIgnored: 'High backpressure / turbo wear', damageCost: '€2,200+' }
                ]
              },
              de: {
                headline: 'Entspannter Flotten-Diesel — robuster Dauerläufer',
                strengths: ['Gedrosselte 136-PS-Auslegung erreicht auf Langstrecke problemlos 300.000+ km.', 'Ausschließlich mit haltbarem 6-Gang-Schaltgetriebe kombiniert.'],
                watchouts: ['AGR-Kühler und DPF verrußen bei häufiger Kurzstrecke.', 'Zahnriemen- und Wasserpumpen-Wechsel bei 210.000 km prüfen.'],
                beforeYouBuy: [
                  'Nachweis oder Aufkleber zum Zahnriemen-Wechsel prüfen.',
                  'Kühlmittelbehälter auf Verfärbung und Motor auf Ölfeuchte prüfen.',
                  'Im Leerlauf auf Rasseln des Zweimassenschwungrads achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '15.000-km-Ölwechsel & Dieselfilter', cost: '240–340 €', ifIgnored: 'Injektor-Verschleiß', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km / 3–6 J.', action: 'Bremsflüssigkeit & Getriebeöl prüfen', cost: '180–260 €', ifIgnored: 'Schwergängige Schaltung', damageCost: '600 €+' },
                  { tier: 'orange', km: '100.000–150.000 km / 6–9 J.', action: 'AGR-Ventil / -Kühler ersetzen', cost: '580–920 €', ifIgnored: 'Notlauf & Verrußung', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '150.000–190.000 km / 9–12 J.', action: 'Kupplungssatz & Zweimassenschwungrad', cost: '950–1.400 €', ifIgnored: 'Starkes Ruckeln / Ausfall', damageCost: '1.800 €+' },
                  { tier: 'red', km: '190.000–220.000 km / 10–14 J.', action: 'Zahnriemen inkl. Wasserpumpe erneuern', cost: '680–980 €', ifIgnored: 'Riemenriss / Motorschaden', damageCost: '4.000 €+' },
                  { tier: 'red', km: '220.000–250.000+ km / 12–16 J.', action: 'DPF-Reinigung & Injektor-Dichtungen', cost: '550–950 €', ifIgnored: 'Staudruck / Turboschaden', damageCost: '2.200 €+' }
                ]
              },
              ru: {
                headline: 'Спокойный дизель EA189 — большой ресурс на трассе',
                strengths: ['Дефорсированные 136 л.с. спокойно проходят 300 000+ км.', 'Идёт только с прочной 6-ступенчатой механикой.'],
                watchouts: ['EGR и сажевый фильтр не любят короткие городские поездки.', 'Проверьте замену ремня ГРМ и помпы к 210 тыс. км.'],
                beforeYouBuy: [
                  'Проверьте чеки или наклейку о замене ремня ГРМ.',
                  'Осмотрите расширительный бачок антифриза и блок на подтёки.',
                  'Послушайте двухмассовый маховик на холостом ходу.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 15 тыс. км и топливный фильтр', cost: '€240–340', ifIgnored: 'Износ форсунок', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '50–100 тыс. км / 3–6 лет', action: 'Тормозная жидкость и масло МКПП', cost: '€180–260', ifIgnored: 'Тугое переключение', damageCost: '€600+' },
                  { tier: 'orange', km: '100–150 тыс. км / 6–9 лет', action: 'Клапан и охладитель EGR', cost: '€580–920', ifIgnored: 'Аварийный режим', damageCost: '€1 500+' },
                  { tier: 'orange', km: '150–190 тыс. км / 9–12 лет', action: 'Сцепление и двухмассовый маховик', cost: '€950–1 400', ifIgnored: 'Стуки и поломка', damageCost: '€1 800+' },
                  { tier: 'red', km: '190–220 тыс. км / 10–14 лет', action: 'Комплект ремня ГРМ и помпы', cost: '€680–980', ifIgnored: 'Обрыв ремня и клапаны', damageCost: '€4 000+' },
                  { tier: 'red', km: '220–250+ тыс. км / 12–16 лет', action: 'Мойка сажевого фильтра и шайбы форсунок', cost: '€550–950', ifIgnored: 'Противодавление / турбина', damageCost: '€2 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Durable 6-MT'], de: ['Robuste 6-Gang'], ru: ['Надёжная 6-МКПП'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MMI 3G+'], de: ['Ausgereiftes MMI'], ru: ['Надёжный MMI 3G+'] } },
          rideNoiseComfort: { score: 8.2, badges: { en: ['~65 dB Cabin'], de: ['~65 dB leise'], ru: ['Тихий ~65 дБ'] } },
          interiorQualityFeatures: { score: 8.4, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 7.9, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 8.6, badges: { en: ['1,600 kg Braked'], de: ['1.600 kg Zuglast'], ru: ['Прицеп 1 600 кг'] } },
          accelerationOvertaking: { score: 6.0, badges: { en: ['10.3s 0–100 km/h'], de: ['10,3s 0–100 km/h'], ru: ['10,3с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 8.4, badges: { en: ['350 Nm Low-End'], de: ['350 Nm ab 1.750'], ru: ['350 Н·м с низов'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Light Alu Nose'], de: ['Leichte Alu-Front'], ru: ['Лёгкий нос'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['~35.0m 100–0'], de: ['~35,0m 100–0'], ru: ['~35,0м 100–0'] } },
          efficiencyFuel: { score: 7.8, badges: { en: ['5.4–6.2 L/100km'], de: ['5,4–6,2 L/100km'], ru: ['5,4–6,2 л/100 км'] } },
          taxInsuranceNorm: { score: 6.4, badges: { en: ['Euro 5 · Fleet Base'], de: ['Euro 5 · Flotte'], ru: ['Euro 5 · База'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Lowest TDI Bills'], de: ['Günstigster TDI'], ru: ['Самый дешёвый TDI'] },
            repairGuide: {
              routine: [
                { when: { en: '210,000 km', de: '210.000 km', ru: '210 000 км' }, action: { en: 'Timing belt kit & water pump replacement', de: 'Zahnriemen-Satz inkl. Wasserpumpe', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€680–€980' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Fuel filter & brake fluid service', de: 'Dieselfilter & Bremsflüssigkeit', ru: 'Топливный фильтр и тормозная жидкость' }, cost: '€190–€280' }
              ],
              critical: [
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'EGR valve & cooler unit', de: 'AGR-Ventil & AGR-Kühler', ru: 'Клапан и охладитель EGR' }, cost: '€580–€920', risk: { en: 'Limp mode & soot clogging', de: 'Notlauf & Verrußung', ru: 'Аварийный режим и сажа' }, damage: '€1,500+' },
                { when: { en: '160,000–210,000 km', de: '160.000–210.000 km', ru: '160–210 тыс. км' }, action: { en: 'Clutch kit & dual-mass flywheel', de: 'Kupplung & Zweimassenschwungrad', ru: 'Сцепление и ДММ' }, cost: '€950–€1,400', risk: { en: 'Chatter or transmission damage', de: 'Rasseln oder Getriebeschaden', ru: 'Стуки или поломка КПП' }, damage: '€1,900+' }
              ]
            }
          },
          depreciationResale: { score: 8.1, badges: { en: ['Steady Budget TDI'], de: ['Solider Spar-TDI'], ru: ['Стабильный спрос'] } }
        }
      },
      {
        id: '2.0-tdi-150',
        defaultGearboxId: '7-stronic-fwd',
        gearboxes: [
          {
            id: '6-mt',
            estUsedPrice: '€15,600',
            specOverrides: { sprint0100: '9.5 s', topSpeed: '214 km/h', realWorldFuel: '5.1–5.9 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.4, badges: { en: ['9.5s 0–100 km/h'], de: ['9,5s 0–100 km/h'], ru: ['9,5с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km'], de: ['5,1–5,9 L/100km'], ru: ['5,1–5,9 л/100 км'] } }
            }
          },
          { id: '7-stronic-fwd', isDefault: true }
        ],
        buyerFitGroup: 'c7-diesel-4',
        dossierGroup: 'c7-chassis',
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '2.0 TDI ultra • 150 HP',
        engineSubLabel: {
          en: '2.0L Turbo-Diesel Euro 6 (09/2014–05/2018) • 6-MT / 7-S tronic',
          de: '2.0L Turbodiesel Euro 6 (09/2014–05/2018) • 6-Gang / 7-S tronic',
          ru: '2.0L Турбодизель Euro 6 (09/2014–05/2018) • 6-МКПП / 7-S tronic'
        },
        originalMsrp: { en: '€43,600 New', de: '43.600 € Neu', ru: '€43 600 новый' },
        estUsedPrice: '€16,400',
        perkLabel: { en: 'Euro 6 Efficiency King • 5.0–5.8 L/100km', de: 'Euro-6-Sparkönig • 5,0–5,8 L/100km', ru: 'Экономичный Euro 6 • 5,0–5,8 л/100 км' },
        remarkablePositives: {
          en: [
            'Superb 5.0–5.8 L/100km in everyday fuel economy',
            'Euro 6 ultra diesel with AdBlue city-zone access',
            'Smooth facelift DL382 7-speed S tronic gearbox',
            'Quiet 65 dB cabin and 565–1,680 L Avant bay',
            'Strong German resale demand and easy sourcing'
          ],
          de: [
            'Hervorragende 5,0–5,8 L/100km Realverbrauch',
            'Euro-6-ultra-Diesel mit freier Innenstadt-Zufahrt',
            'Geschmeidige Facelift-DL382 7-Gang S tronic',
            'Leise 65 dB und großer 565–1.680-L-Kofferraum',
            'Starke Nachfrage und breite Auswahl gebraucht'
          ],
          ru: [
            'Отличный реальный расход 5,0–5,8 л/100 км',
            'Дизель Euro 6 ultra с допуском в города',
            'Плавный рестайлинговый робот DL382 S tronic',
            'Тихие 65 дБ и багажник 565–1 680 л в Avant',
            'Высокий спрос и большой выбор на вторичке'
          ]
        },
        notableNegatives: {
          en: [
            'Modest 9.6s sprint feels calm rather than brisk',
            'AdBlue NOx sensor/injector faults with age',
            'Timing belt kit due every 210,000 km',
            'DL382 requires strict 60,000 km ATF service',
            'EGR/DPF dislike repeated short cold trips'
          ],
          de: [
            'Gemütliche 9,6 s wirken voll beladen zurückhaltend',
            'AdBlue-NOx-Sensoren altern über die Jahre',
            'Zahnriemen-Wechsel bei 210.000 km einplanen',
            'DL382 braucht strikte 60.000-km-Ölwechsel',
            'AGR/DPF mögen keine ständigen Kurzstrecken'
          ],
          ru: [
            'Спокойные 9,6 с без большого запаса на обгоне',
            'Датчики NOx и форсунка AdBlue требуют внимания',
            'Замена ремня ГРМ каждые 210 тыс. км',
            'DL382 требует масла строго каждые 60 тыс. км',
            'EGR и DPF страдают от коротких поездок'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TDI I4 Turbo-Diesel (EA288)', de: '2.0L TDI Reihenvierzylinder Diesel', ru: '2.0L TDI R4 Турбодизель' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,600 kg',
          sprint0100: '9.6 s',
          topSpeed: '214 km/h',
          peakTorque: '350 Nm @ 1,500–3,000 rpm',
          passingPunch: { en: 'Smooth · Economy-Tuned', de: 'Ruhig · Auf Effizienz getrimmt', ru: 'Ровная · Экономная настройка' },
          realWorldFuel: '5.0–5.8 L/100km',
          tankRange: '73 L (~1,350 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@belt',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['Refined EA288 Belt'], de: ['Solider EA288-Diesel'], ru: ['Надёжный EA288'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L TDI I4 Turbo-Diesel (EA288)', de: '2.0L TDI Reihenvierzylinder Diesel', ru: '2.0L TDI R4 Турбодизель' } },
                  { k: 'engineCode', v: 'CSUD / DDCA · 1,968 cc' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } }
                ],
                note: { en: 'Smooth facelift EA288 diesel tuned for extreme highway range (~1,350 km on 73 L tank).', de: 'Kultivierter Facelift-EA288 für enorme Reichweite (~1.350 km mit 73-L-Tank).', ru: 'Экономичный EA288 рестайлинга с запасом хода около 1 350 км на баке 73 л.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Ultra-Efficient Facelift TDI — Budget NOx & Belt Service',
                strengths: ['Real-world 5.4 L/100km average delivers unbeatable cost per kilometer.', 'Euro 6 compliance and refined DL382 automatic.'],
                watchouts: ['AdBlue NOx sensor errors appear on older high-mileage units.', 'Switchable electric water pump shrouds can stick over 120k km.'],
                beforeYouBuy: [
                  'Check dashboard for AdBlue/NOx warnings and ask about water-pump replacement.',
                  'Verify DL382 S tronic 60,000 km fluid service stamps.',
                  'Inspect rear boot edges and aluminum front control arms.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '15,000 km oil & fuel filter service', cost: '€240–€340', ifIgnored: 'Injector wear', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '50,000–100,000 km / 3–6 yrs', action: 'DL382 ATF & filter change', cost: '€380–€520', ifIgnored: 'Harsh shifts', damageCost: '€1,800+' },
                  { tier: 'orange', km: '100,000–150,000 km / 6–9 yrs', action: 'AdBlue NOx sensor / heater check', cost: '€420–€780', ifIgnored: 'Start-inhibit countdown', damageCost: '€1,200+' },
                  { tier: 'orange', km: '150,000–190,000 km / 9–12 yrs', action: 'EGR valve & front alu control arms', cost: '€750–€1,250', ifIgnored: 'Limp mode / tyre wear', damageCost: '€1,600+' },
                  { tier: 'red', km: '190,000–220,000 km / 10–14 yrs', action: 'Timing belt & switchable water pump kit', cost: '€720–€1,050', ifIgnored: 'Belt snap / overheating', damageCost: '€4,200+' },
                  { tier: 'red', km: '220,000–250,000+ km / 12–16 yrs', action: 'DPF ash cleaning & DMF inspection', cost: '€780–€1,450', ifIgnored: 'Turbo backpressure', damageCost: '€2,400+' }
                ]
              },
              de: {
                headline: 'Reichweiten-König Euro 6 — NOx-Sensor & Zahnriemen im Blick',
                strengths: ['Reale 5,4 L/100km senken die Kilometerkosten enorm.', 'Euro 6 mit moderner, ruhiger DL382-Doppelkupplung.'],
                watchouts: ['NOx-Sensoren des AdBlue-Systems fallen im Alter gelegentlich aus.', 'Schaltbare Wasserpumpe klemmt teils ab 120 Tkm.'],
                beforeYouBuy: [
                  'Auf AdBlue-/NOx-Meldungen achten und nach Wasserpumpen-Tausch fragen.',
                  'DL382-Ölwechsel alle 60.000 km im Serviceheft prüfen.',
                  'Vorderachse auf Poltern über Bodenwellen testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '15.000-km-Ölwechsel & Dieselfilter', cost: '240–340 €', ifIgnored: 'Injektor-Verschleiß', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km / 3–6 J.', action: 'DL382-Ölwechsel inkl. Filter', cost: '380–520 €', ifIgnored: 'Ruppige Schaltung', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '100.000–150.000 km / 6–9 J.', action: 'AdBlue-NOx-Sensor / Heizung prüfen', cost: '420–780 €', ifIgnored: 'Start-Countdown / Notlauf', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '150.000–190.000 km / 9–12 J.', action: 'AGR-Ventil & Alu-Querlenker', cost: '750–1.250 €', ifIgnored: 'Notlauf / Reifenverschleiß', damageCost: '1.600 €+' },
                  { tier: 'red', km: '190.000–220.000 km / 10–14 J.', action: 'Zahnriemen inkl. schaltbarer Wasserpumpe', cost: '720–1.050 €', ifIgnored: 'Riemenriss / Überhitzung', damageCost: '4.200 €+' },
                  { tier: 'red', km: '220.000–250.000+ km / 12–16 J.', action: 'DPF-Reinigung & ZMS prüfen', cost: '780–1.450 €', ifIgnored: 'Staudruck / Turboschaden', damageCost: '2.400 €+' }
                ]
              },
              ru: {
                headline: 'Рекордсмен по расходу Euro 6 — следите за AdBlue и ремнём',
                strengths: ['Реальные 5,4 л/100 км дают минимальную цену километра.', 'Экология Euro 6 и плавная коробка DL382.'],
                watchouts: ['Датчики NOx в системе AdBlue иногда выходят из строя.', 'Управляемая помпа иногда клинит после 120 тыс. км.'],
                beforeYouBuy: [
                  'Проверьте отсутствие ошибок AdBlue/NOx и спросите про помпу.',
                  'Сверьте замену масла DL382 каждые 60 тыс. км.',
                  'Послушайте переднюю подвеску на лежачих полицейских.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 15 тыс. км и топливный фильтр', cost: '€240–340', ifIgnored: 'Износ форсунок', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '50–100 тыс. км / 3–6 лет', action: 'Масло и фильтр DL382 ATF', cost: '€380–520', ifIgnored: 'Толчки при переключении', damageCost: '€1 800+' },
                  { tier: 'orange', km: '100–150 тыс. км / 6–9 лет', action: 'Датчик NOx / подогрев AdBlue', cost: '€420–780', ifIgnored: 'Обратный отсчёт до блокировки', damageCost: '€1 200+' },
                  { tier: 'orange', km: '150–190 тыс. км / 9–12 лет', action: 'Клапан EGR и передние рычаги', cost: '€750–1 250', ifIgnored: 'Аварийный режим / износ шин', damageCost: '€1 600+' },
                  { tier: 'red', km: '190–220 тыс. км / 10–14 лет', action: 'Ремень ГРМ и управляемая помпа', cost: '€720–1 050', ifIgnored: 'Обрыв ремня / перегрев', damageCost: '€4 200+' },
                  { tier: 'red', km: '220–250+ тыс. км / 12–16 лет', action: 'Мойка DPF и проверка маховика', cost: '€780–1 450', ifIgnored: 'Износ турбины', damageCost: '€2 400+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.5, badges: { en: ['Crisp DL382 DSG'], de: ['Schnelles DL382'], ru: ['Быстрый DL382'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Updated Facelift MMI'], de: ['Facelift-MMI MIB'], ru: ['Обновлённый MMI'] } },
          rideNoiseComfort: { score: 8.4, badges: { en: ['~65 dB Cabin'], de: ['~65 dB leise'], ru: ['Тихий ~65 дБ'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 8.6, badges: { en: ['1,600 kg Braked'], de: ['1.600 kg Zuglast'], ru: ['Прицеп 1 600 кг'] } },
          accelerationOvertaking: { score: 6.6, badges: { en: ['9.6s 0–100 km/h'], de: ['9,6s 0–100 km/h'], ru: ['9,6с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 8.4, badges: { en: ['350 Nm Low-End'], de: ['350 Nm ab 1.500'], ru: ['350 Н·м с низов'] } },
          handlingAgility: { score: 7.4, badges: { en: ['Light Alu Nose'], de: ['Leichte Alu-Front'], ru: ['Лёгкий нос'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['~34.8m 100–0'], de: ['~34,8m 100–0'], ru: ['~34,8м 100–0'] } },
          efficiencyFuel: { score: 8.2, badges: { en: ['5.0–5.8 L/100km'], de: ['5,0–5,8 L/100km'], ru: ['5,0–5,8 л/100 км'] } },
          taxInsuranceNorm: { score: 6.9, badges: { en: ['Euro 6 · Ultra Tax'], de: ['Euro 6 · Günstige Steuer'], ru: ['Euro 6 · Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Low Running Costs'], de: ['Günstiger Unterhalt'], ru: ['Выгодное ТО'] },
            repairGuide: {
              routine: [
                { when: { en: '210,000 km', de: '210.000 km', ru: '210 000 км' }, action: { en: 'Timing belt & switchable water pump kit', de: 'Zahnriemen-Satz & Wasserpumpe', ru: 'Ремень ГРМ и помпа' }, cost: '€720–€1,050' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'DL382 ATF & fuel filter service', de: 'DL382-Öl & Dieselfilter', ru: 'Масло DL382 и топливный фильтр' }, cost: '€460–€620' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'AdBlue NOx sensor or injector', de: 'AdBlue-NOx-Sensor / Dosierventil', ru: 'Датчик NOx / форсунка AdBlue' }, cost: '€420–€780', risk: { en: 'No-start countdown warning', de: 'Start-Verbot nach Countdown', ru: 'Блокировка запуска' }, damage: '€1,200+' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'EGR valve & cooler assembly', de: 'AGR-Ventil & Kühler', ru: 'Клапан и охладитель EGR' }, cost: '€620–€960', risk: { en: 'Limp mode & DPF clogging', de: 'Notlauf & DPF-Verstopfung', ru: 'Аварийный режим и засор DPF' }, damage: '€1,600+' }
              ]
            }
          },
          depreciationResale: { score: 8.4, badges: { en: ['High Fleet Demand'], de: ['Sehr gefragt'], ru: ['Высокий спрос'] } }
        }
      },
      {
        id: '2.0-tdi-177',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: 'multitronic',
            estUsedPrice: '€14,200',
            specOverrides: { sprint0100: '8.2 s', topSpeed: '222 km/h', realWorldFuel: '5.8–6.6 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.5, badges: { en: ['8.2s 0–100 km/h'], de: ['8,2s 0–100 km/h'], ru: ['8,2с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km'], de: ['5,8–6,6 L/100km'], ru: ['5,8–6,6 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'c7-diesel-4',
        dossierGroup: 'c7-chassis',
        fuelType: 'diesel',
        hp: 177,
        drivetrain: 'FWD',
        engineBadge: '2.0 TDI • 177 HP',
        engineSubLabel: {
          en: '2.0L Turbo-Diesel (03/2011–09/2014) • 6-MT / multitronic',
          de: '2.0L Turbodiesel (03/2011–09/2014) • 6-Gang / multitronic',
          ru: '2.0L Турбодизель (03/2011–09/2014) • 6-МКПП / multitronic'
        },
        originalMsrp: { en: '€43,900 New', de: '43.900 € Neu', ru: '€43 900 новый' },
        estUsedPrice: '€13,900',
        perkLabel: { en: 'Pre-FL Volume Diesel • 380 Nm Pull', de: 'Vorfacelift-Volumen-TDI • 380 Nm', ru: 'Массовый дорест. TDI • 380 Н·м' },
        remarkablePositives: {
          en: [
            'Punchy 380 Nm torque moves Avant cleanly',
            'Low 5.6–6.4 L/100km in everyday fuel spend',
            'Proven EA189 block with sturdy 6-speed manual',
            'Spacious 565–1,680 L Avant executive cabin',
            'Strong value among pre-facelift German diesels'
          ],
          de: [
            'Kräftige 380 Nm ziehen den Avant souverän',
            'Sparsame 5,6–6,4 L/100km Realverbrauch',
            'Bewährter EA189 mit solider 6-Gang-Schaltung',
            'Großer 565–1.680-L-Avant-Kofferraum',
            'Sehr faires Preis-Leistungs-Verhältnis gebraucht'
          ],
          ru: [
            'Уверенные 380 Н·м легко везут большой Avant',
            'Экономные 5,6–6,4 л/100 км в реальной жизни',
            'Проверенный EA189 в паре с крепкой 6-МКПП',
            'Просторный универсал 565–1 680 л Avant',
            'Отличная цена среди дорестайлинговых дизелей'
          ]
        },
        notableNegatives: {
          en: [
            'multitronic CVT demands strict 60k oil changes',
            'Euro 5 diesel lacks AdBlue Euro 6 access',
            'EGR valve/cooler and DPF hate short trips',
            'Timing belt replacement required at 210,000 km',
            'Slightly coarser cold-start clatter than EA288'
          ],
          de: [
            'multitronic-CVT verlangt strikte 60-Tkm-Ölwechsel',
            'Euro-5-Diesel ohne Euro-6-Innenstadt-Status',
            'AGR und DPF mögen keine ständigen Kurzstrecken',
            'Zahnriemen-Wechsel bei 210.000 km fällig',
            'Kaltstart etwas rauer als beim Facelift-EA288'
          ],
          ru: [
            'Вариатор multitronic требует масла каждые 60к',
            'Дизель Euro 5 без допуска Euro 6 в центры',
            'EGR и DPF страдают от коротких поездок',
            'Замена ремня ГРМ каждые 210 тыс. км',
            'Чуть громче на холодную, чем новый EA288'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TDI I4 Turbo-Diesel (EA189)', de: '2.0L TDI Reihenvierzylinder Diesel', ru: '2.0L TDI R4 Турбодизель' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,600 kg',
          sprint0100: '8.7 s',
          topSpeed: '228 km/h',
          peakTorque: '380 Nm @ 1,750–2,500 rpm',
          passingPunch: { en: 'Strong 380 Nm Mid-Range', de: 'Kräftiger 380-Nm-Durchzug', ru: 'Сочная тяга 380 Н·м' },
          realWorldFuel: '5.6–6.4 L/100km',
          tankRange: '65 L (~1,080 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.5,
            badges: { en: ['Proven EA189 177 HP'], de: ['Bewährter EA189 177 PS'], ru: ['Проверенный EA189 177 л.с.'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L TDI I4 Turbo-Diesel (EA189)', de: '2.0L TDI Reihenvierzylinder Diesel', ru: '2.0L TDI R4 Турбодизель' } },
                  { k: 'engineCode', v: 'CGLC · 1,968 cc' },
                  { k: 'output', v: { en: '130 kW (177 HP)', de: '130 kW (177 PS)', ru: '130 кВт (177 л.с.)' } }
                ],
                note: { en: 'Most popular pre-facelift A6 C7 diesel balancing 380 Nm punch and low running costs.', de: 'Beliebtester Vorfacelift-TDI im C7 mit starkem Durchzug und fairen Kosten.', ru: 'Самый популярный дорестайлинговый дизель A6 C7 с отличным балансом тяги и цены.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Workhorse Pre-FL TDI — Manual Box Is the Safest Bet',
                strengths: ['380 Nm mid-range torque handles German autobahn cruising effortlessly.', 'Durable EA189 block without AdBlue NOx sensor complexity.'],
                watchouts: ['Choose the 6-speed manual over neglected multitronic CVT units.', 'EGR cooler and 210k km timing belt are the main budget items.'],
                beforeYouBuy: [
                  'Confirm timing belt & water pump replacement history if over 170,000 km.',
                  'If fitted with multitronic, verify 60,000 km fluid change invoices.',
                  'Listen at idle for dual-mass flywheel knock with clutch depressed vs released.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '15,000 km oil & fuel filter service', cost: '€240–€340', ifIgnored: 'Injector wear', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '50,000–100,000 km / 3–6 yrs', action: 'Brake fluid & gearbox/CVT oil', cost: '€220–€420', ifIgnored: 'Shifting wear', damageCost: '€1,600+' },
                  { tier: 'orange', km: '100,000–150,000 km / 6–9 yrs', action: 'EGR cooler & valve assembly', cost: '€580–€920', ifIgnored: 'Limp mode / soot buildup', damageCost: '€1,500+' },
                  { tier: 'orange', km: '150,000–190,000 km / 9–12 yrs', action: 'DMF & clutch kit / front arms', cost: '€950–€1,450', ifIgnored: 'Driveline vibration', damageCost: '€2,000+' },
                  { tier: 'red', km: '190,000–220,000 km / 10–14 yrs', action: 'Timing belt & water pump kit', cost: '€680–€980', ifIgnored: 'Belt snap destroys engine', damageCost: '€4,000+' },
                  { tier: 'red', km: '220,000–250,000+ km / 12–16 yrs', action: 'DPF ash cleaning & turbo check', cost: '€620–€1,250', ifIgnored: 'Boost loss / backpressure', damageCost: '€2,400+' }
                ]
              },
              de: {
                headline: 'Dauerläufer-TDI — als 6-Gang-Schalter besonders sicher',
                strengths: ['380 Nm sorgen für souveränes Autobahntempo ohne Hektik.', 'Kein AdBlue-System und damit keine NOx-Sensor-Fehler.'],
                watchouts: ['6-Gang-Handschalter ist langfristig entspannter als alte multitronic.', 'AGR-Kühler und Zahnriemen bei 210 Tkm sind die Hauptposten.'],
                beforeYouBuy: [
                  'Über 170 Tkm zwingend nach Zahnriemen- und Wasserpumpen-Beleg fragen.',
                  'Bei multitronic alle 60.000-km-Ölwechsel belegen lassen.',
                  'Im Leerlauf mit getretener/gelöster Kupplung auf ZMS-Klappern hören.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '15.000-km-Ölwechsel & Dieselfilter', cost: '240–340 €', ifIgnored: 'Injektor-Verschleiß', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km / 3–6 J.', action: 'Bremsflüssigkeit & Getriebe-/CVT-Öl', cost: '220–420 €', ifIgnored: 'Getriebeverschleiß', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '100.000–150.000 km / 6–9 J.', action: 'AGR-Ventil & Kühler ersetzen', cost: '580–920 €', ifIgnored: 'Notlauf / Verrußung', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '150.000–190.000 km / 9–12 J.', action: 'Kupplung, ZMS / Alu-Querlenker', cost: '950–1.450 €', ifIgnored: 'Vibrationen / Reifenverschleiß', damageCost: '2.000 €+' },
                  { tier: 'red', km: '190.000–220.000 km / 10–14 J.', action: 'Zahnriemen-Satz & Wasserpumpe', cost: '680–980 €', ifIgnored: 'Riemenriss / Motorschaden', damageCost: '4.000 €+' },
                  { tier: 'red', km: '220.000–250.000+ km / 12–16 J.', action: 'DPF-Reinigung & Turbo-Check', cost: '620–1.250 €', ifIgnored: 'Leistungsverlust', damageCost: '2.400 €+' }
                ]
              },
              ru: {
                headline: 'Проверенный дорест. TDI — механика надёжнее вариатора',
                strengths: ['380 Н·м уверенно тянут универсал на любой трассе.', 'Нет системы AdBlue и проблемных датчиков NOx.'],
                watchouts: ['6-ступенчатая механика спокойнее вариатора multitronic.', 'Главные плановые траты — EGR и ремень ГРМ на 210 тыс. км.'],
                beforeYouBuy: [
                  'При пробеге свыше 170 тыс. км проверьте замену ремня ГРМ и помпы.',
                  'На multitronic требуйте подтверждение замены масла каждые 60 тыс. км.',
                  'Проверьте двухмассовый маховик на холостом ходу.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 15 тыс. км и топливный фильтр', cost: '€240–340', ifIgnored: 'Износ форсунок', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '50–100 тыс. км / 3–6 лет', action: 'Тормозная жидкость и масло КПП', cost: '€220–420', ifIgnored: 'Износ трансмиссии', damageCost: '€1 600+' },
                  { tier: 'orange', km: '100–150 тыс. км / 6–9 лет', action: 'Клапан и охладитель EGR', cost: '€580–920', ifIgnored: 'Аварийный режим', damageCost: '€1 500+' },
                  { tier: 'orange', km: '150–190 тыс. км / 9–12 лет', action: 'Сцепление, ДММ и рычаги', cost: '€950–1 450', ifIgnored: 'Вибрации и износ шин', damageCost: '€2 000+' },
                  { tier: 'red', km: '190–220 тыс. км / 10–14 лет', action: 'Ремень ГРМ и помпа', cost: '€680–980', ifIgnored: 'Обрыв ремня', damageCost: '€4 000+' },
                  { tier: 'red', km: '220–250+ тыс. км / 12–16 лет', action: 'Чистка DPF и диагностика турбины', cost: '€620–1 250', ifIgnored: 'Потеря тяги', damageCost: '€2 400+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Durable 6-MT'], de: ['Robuste 6-Gang'], ru: ['Надёжная 6-МКПП'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MMI 3G+'], de: ['Ausgereiftes MMI'], ru: ['Надёжный MMI 3G+'] } },
          rideNoiseComfort: { score: 8.3, badges: { en: ['~65 dB Cabin'], de: ['~65 dB leise'], ru: ['Тихий ~65 дБ'] } },
          interiorQualityFeatures: { score: 8.5, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 7.9, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 8.6, badges: { en: ['1,600 kg Braked'], de: ['1.600 kg Zuglast'], ru: ['Прицеп 1 600 кг'] } },
          accelerationOvertaking: { score: 7.3, badges: { en: ['8.7s 0–100 km/h'], de: ['8,7s 0–100 km/h'], ru: ['8,7с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 8.9, badges: { en: ['380 Nm Mid-Range'], de: ['380 Nm Durchzug'], ru: ['380 Н·м тяга'] } },
          handlingAgility: { score: 7.4, badges: { en: ['Light Alu Nose'], de: ['Leichte Alu-Front'], ru: ['Лёгкий нос'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['~34.8m 100–0'], de: ['~34,8m 100–0'], ru: ['~34,8м 100–0'] } },
          efficiencyFuel: { score: 7.6, badges: { en: ['5.6–6.4 L/100km'], de: ['5,6–6,4 L/100km'], ru: ['5,6–6,4 л/100 км'] } },
          taxInsuranceNorm: { score: 6.4, badges: { en: ['Euro 5 · Moderate Tax'], de: ['Euro 5 · Mittlere Steuer'], ru: ['Euro 5 · Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['No AdBlue Complexity'], de: ['Ohne AdBlue-Technik'], ru: ['Без системы AdBlue'] },
            repairGuide: {
              routine: [
                { when: { en: '210,000 km', de: '210.000 km', ru: '210 000 км' }, action: { en: 'Timing belt kit & water pump', de: 'Zahnriemen-Satz & Wasserpumpe', ru: 'Ремень ГРМ и помпа' }, cost: '€680–€980' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Fuel filter & brake fluid', de: 'Dieselfilter & Bremsflüssigkeit', ru: 'Топливный фильтр и тормозная жидкость' }, cost: '€190–€280' }
              ],
              critical: [
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'EGR valve & cooler unit', de: 'AGR-Ventil & Kühler', ru: 'Клапан и охладитель EGR' }, cost: '€580–€920', risk: { en: 'Limp mode & soot clogging', de: 'Notlauf & Verrußung', ru: 'Аварийный режим и сажа' }, damage: '€1,500+' },
                { when: { en: '160,000–210,000 km', de: '160.000–210.000 km', ru: '160–210 тыс. км' }, action: { en: 'Clutch kit & dual-mass flywheel', de: 'Kupplung & Zweimassenschwungrad', ru: 'Сцепление и ДММ' }, cost: '€950–€1,400', risk: { en: 'Vibration & stranded failure', de: 'Vibrationen & Ausfall', ru: 'Вибрация и поломка' }, damage: '€1,900+' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Popular Pre-FL TDI'], de: ['Beliebter Vorfacelift-TDI'], ru: ['Популярный TDI'] } }
        }
      },
      {
        id: '2.0-tdi-190',
        isDefault: true,
        defaultGearboxId: '7-stronic-fwd',
        gearboxes: [
          {
            id: '6-mt',
            estUsedPrice: '€17,200',
            specOverrides: { sprint0100: '8.4 s', topSpeed: '232 km/h', realWorldFuel: '5.3–6.1 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.3, badges: { en: ['8.4s 0–100 km/h'], de: ['8,4s 0–100 km/h'], ru: ['8,4с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.9, badges: { en: ['5.3–6.1 L/100km'], de: ['5,3–6,1 L/100km'], ru: ['5,3–6,1 л/100 км'] } }
            }
          },
          { id: '7-stronic-fwd', isDefault: true },
          {
            id: '7-stronic-awd',
            estUsedPrice: '€19,400',
            specOverrides: { sprint0100: '7.7 s', topSpeed: '230 km/h', realWorldFuel: '5.8–6.6 L/100km', driveline: 'AWD · Torsen quattro', tractionDiff: { en: 'AWD · Torsen Centre Diff', de: 'Allrad · Torsen-Mittendifferenzial', ru: 'AWD · Межосевой Torsen' }, towingBraked: '2,000 kg' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.9, badges: { en: ['7.7s 0–100 km/h'], de: ['7,7s 0–100 km/h'], ru: ['7,7с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km'], de: ['5,8–6,6 L/100km'], ru: ['5,8–6,6 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'c7-diesel-4',
        dossierGroup: 'c7-chassis',
        fuelType: 'diesel',
        hp: 190,
        drivetrain: 'FWD',
        engineBadge: '2.0 TDI ultra • 190 HP',
        engineSubLabel: {
          en: '2.0L Turbo-Diesel Euro 6 (09/2014–05/2018) • 6-MT / 7-S tronic',
          de: '2.0L Turbodiesel Euro 6 (09/2014–05/2018) • 6-Gang / 7-S tronic',
          ru: '2.0L Турбодизель Euro 6 (09/2014–05/2018) • 6-МКПП / 7-S tronic'
        },
        originalMsrp: { en: '€46,400 New', de: '46.400 € Neu', ru: '€46 400 новый' },
        estUsedPrice: '€18,200',
        perkLabel: { en: '#1 Facelift Sweet Spot • 400 Nm & Euro 6', de: 'Top-Empfehlung Facelift • 400 Nm Euro 6', ru: 'Хит рестайлинга • 400 Н·м Euro 6' },
        remarkablePositives: {
          en: [
            'Strong 400 Nm torque with low 5.2–6.0 L/100km use',
            'Euro 6 ultra diesel with optional quattro traction',
            'Smooth facelift DL382 7-speed S tronic gearbox',
            'Spacious 565–1,680 L Avant and quiet 65 dB cabin',
            'Strongest resale liquidity in the C7 lineup'
          ],
          de: [
            'Souveräne 400 Nm bei sparsamen 5,2–6,0 L/100km',
            'Euro-6-ultra-Diesel optional auch mit quattro',
            'Geschmeidige DL382 7-Gang S tronic im Facelift',
            'Großer 565–1.680-L-Avant mit ruhigen 65 dB',
            'Höchste Wertstabilität und Nachfrage im C7'
          ],
          ru: [
            'Тяговитые 400 Н·м при расходе 5,2–6,0 л/100 км',
            'Дизель Euro 6 ultra, опционально с quattro',
            'Плавная коробка DL382 7-ст. S tronic',
            'Багажник 565–1 680 л и тихие 65 дБ',
            'Лучшая ликвидность среди всех A6 C7'
          ]
        },
        notableNegatives: {
          en: [
            'AdBlue NOx sensors and injector wear with age',
            'Timing belt & switchable pump due at 210k km',
            'DL382/DL501 demand strict 60k ATF service',
            'Front 5-link aluminum arms wear over potholes',
            'Strong demand keeps clean Business specs pricey'
          ],
          de: [
            'AdBlue-NOx-Sensoren altern über die Jahre',
            'Zahnriemen & Wasserpumpe bei 210.000 km fällig',
            'DL382/DL501 brauchen striktes 60-Tkm-Öl',
            'Alu-Vorderachse verschleißt auf schlechten Straßen',
            'Hohe Nachfrage hält gute Business-Modelle teuer'
          ],
          ru: [
            'Датчики NOx и форсунка AdBlue требуют контроля',
            'Ремень ГРМ и помпа меняются на 210 тыс. км',
            'DL382/DL501 требуют масла каждые 60 тыс. км',
            'Рычаги передней подвески не любят ямы',
            'Высокие цены на ухоженные Business-версии'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TDI I4 Turbo-Diesel (EA288)', de: '2.0L TDI Reihenvierzylinder Diesel', ru: '2.0L TDI R4 Турбодизель' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,800 kg',
          sprint0100: '8.2 s',
          topSpeed: '232 km/h',
          peakTorque: '400 Nm @ 1,750–3,000 rpm',
          passingPunch: { en: 'Effortless 400 Nm Executive Pull', de: 'Satter 400-Nm-Autobahnschub', ru: 'Мощная трассовая тяга 400 Н·м' },
          realWorldFuel: '5.2–6.0 L/100km',
          tankRange: '73 L (~1,300 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@belt',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.8,
            badges: { en: ['Sweet-Spot EA288 190'], de: ['Top-EA288 190 PS'], ru: ['Эталонный EA288 190'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L TDI I4 Turbo-Diesel (EA288)', de: '2.0L TDI Reihenvierzylinder Diesel', ru: '2.0L TDI R4 Турбодизель' } },
                  { k: 'engineCode', v: 'CNHA / DDDA · 1,968 cc' },
                  { k: 'output', v: { en: '140 kW (190 HP)', de: '140 kW (190 PS)', ru: '140 кВт (190 л.с.)' } }
                ],
                note: { en: 'Germany’s #1 A6 C7 Avant facelift engine: 400 Nm, Euro 6, ultra economy, and simpler 4-cylinder servicing than V6.', de: 'Deutschlands beliebtester A6-C7-Motor: 400 Nm, Euro 6, sparsam und günstiger als V6.', ru: 'Самый популярный мотор рестайлинга A6 C7: 400 Н·м, Euro 6 и проще в обслуживании V6.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'The Benchmark A6 C7 — 400 Nm Efficiency Without V6 Bills',
                strengths: ['Delivers near-3.0 TDI 204 HP pace with ~1.0 L/100km lower consumption and simpler servicing.', 'Pairs smoothly with facelift DL382 7-speed S tronic or optional quattro.'],
                watchouts: ['Watch AdBlue NOx sensor warnings and switchable electric water pump shrouds.', 'Keep 60,000 km S tronic fluid intervals and 210,000 km timing belt kit strict.'],
                beforeYouBuy: [
                  'Verify documented DL382/DL501 S tronic oil change stamps every 60,000 km.',
                  'Check dashboard history for AdBlue/NOx warnings and coolant level.',
                  'Take a warm highway test drive listening for front wheel bearings or control-arm knocks.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '15,000 km oil & fuel filter service', cost: '€240–€340', ifIgnored: 'Injector wear', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '50,000–100,000 km / 3–6 yrs', action: 'DL382 ATF & filter change', cost: '€380–€520', ifIgnored: 'Harsh shifts', damageCost: '€1,800+' },
                  { tier: 'orange', km: '100,000–150,000 km / 6–9 yrs', action: 'AdBlue NOx sensor / heater check', cost: '€420–€780', ifIgnored: 'No-start countdown', damageCost: '€1,200+' },
                  { tier: 'orange', km: '150,000–190,000 km / 9–12 yrs', action: 'EGR valve & front alu control arms', cost: '€750–€1,250', ifIgnored: 'Limp mode / tyre wear', damageCost: '€1,600+' },
                  { tier: 'red', km: '190,000–220,000 km / 10–14 yrs', action: 'Timing belt & switchable water pump kit', cost: '€720–€1,050', ifIgnored: 'Belt snap / overheating', damageCost: '€4,200+' },
                  { tier: 'red', km: '220,000–250,000+ km / 12–16 yrs', action: 'DPF ash cleaning & DMF/turbo check', cost: '€820–€1,550', ifIgnored: 'High backpressure / turbo wear', damageCost: '€2,600+' }
                ]
              },
              de: {
                headline: 'Die goldene Mitte im C7 — 400 Nm ohne V6-Folgekosten',
                strengths: ['Fast auf Niveau des alten 3.0 TDI 204 PS bei rund 1 L/100km geringerem Verbrauch.', 'Hervorragend abgestimmt mit DL382 7-Gang S tronic oder optionalem quattro.'],
                watchouts: ['AdBlue-NOx-Sensoren und schaltbare Wasserpumpe als bekannte Punkte.', '60.000-km-Getriebeöl und 210.000-km-Zahnriemen konsequent einhalten.'],
                beforeYouBuy: [
                  'S-tronic-Ölwechsel alle 60.000 km lückenlos im Scheckheft prüfen.',
                  'Auf AdBlue-/NOx-Warnungen und sauberen Kühlmittelstand achten.',
                  'Auf der Probefahrt nach Radlagergeräuschen und Poltern an der Vorderachse hören.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '15.000-km-Ölwechsel & Dieselfilter', cost: '240–340 €', ifIgnored: 'Injektor-Verschleiß', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km / 3–6 J.', action: 'DL382-Ölwechsel inkl. Filter', cost: '380–520 €', ifIgnored: 'Ruppige Schaltung', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '100.000–150.000 km / 6–9 J.', action: 'AdBlue-NOx-Sensor / Heizung prüfen', cost: '420–780 €', ifIgnored: 'Start-Countdown / Notlauf', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '150.000–190.000 km / 9–12 J.', action: 'AGR-Ventil & Alu-Querlenker', cost: '750–1.250 €', ifIgnored: 'Notlauf / Reifenverschleiß', damageCost: '1.600 €+' },
                  { tier: 'red', km: '190.000–220.000 km / 10–14 J.', action: 'Zahnriemen inkl. schaltbarer Wasserpumpe', cost: '720–1.050 €', ifIgnored: 'Riemenriss / Überhitzung', damageCost: '4.200 €+' },
                  { tier: 'red', km: '220.000–250.000+ km / 12–16 J.', action: 'DPF-Reinigung & ZMS/Turbo prüfen', cost: '820–1.550 €', ifIgnored: 'Staudruck / Turboschaden', damageCost: '2.600 €+' }
                ]
              },
              ru: {
                headline: 'Золотая середина A6 C7 — 400 Н·м без расходов V6',
                strengths: ['По динамике близок к 3.0 TDI 204 л.с., но экономичнее и дешевле в ремонте.', 'Отлично сочетается с обновлённым DL382 S tronic и опцией quattro.'],
                watchouts: ['Датчики NOx в AdBlue и управляемая помпа — главные нюансы.', 'Соблюдайте интервалы: 60 тыс. км масло КПП и 210 тыс. км ремень ГРМ.'],
                beforeYouBuy: [
                  'Проверьте отметки о замене масла S tronic каждые 60 тыс. км.',
                  'Убедитесь в отсутствии ошибок AdBlue/NOx и нормальном уровне антифриза.',
                  'Послушайте ступичные подшипники и передние рычаги на ходу.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 15 тыс. км и топливный фильтр', cost: '€240–340', ifIgnored: 'Износ форсунок', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '50–100 тыс. км / 3–6 лет', action: 'Масло и фильтр DL382 ATF', cost: '€380–520', ifIgnored: 'Толчки при переключении', damageCost: '€1 800+' },
                  { tier: 'orange', km: '100–150 тыс. км / 6–9 лет', action: 'Датчик NOx / подогрев AdBlue', cost: '€420–780', ifIgnored: 'Блокировка запуска', damageCost: '€1 200+' },
                  { tier: 'orange', km: '150–190 тыс. км / 9–12 лет', action: 'Клапан EGR и передние рычаги', cost: '€750–1 250', ifIgnored: 'Аварийный режим / износ шин', damageCost: '€1 600+' },
                  { tier: 'red', km: '190–220 тыс. км / 10–14 лет', action: 'Ремень ГРМ и управляемая помпа', cost: '€720–1 050', ifIgnored: 'Обрыв ремня / перегрев', damageCost: '€4 200+' },
                  { tier: 'red', km: '220–250+ тыс. км / 12–16 лет', action: 'Мойка DPF и проверка маховика', cost: '€820–1 550', ifIgnored: 'Износ турбины', damageCost: '€2 600+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.5, badges: { en: ['Crisp DL382 DSG'], de: ['Schnelles DL382'], ru: ['Быстрый DL382'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Updated Facelift MMI'], de: ['Facelift-MMI MIB'], ru: ['Обновлённый MMI'] } },
          rideNoiseComfort: { score: 8.5, badges: { en: ['~65 dB Cabin'], de: ['~65 dB leise'], ru: ['Тихий ~65 дБ'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 8.9, badges: { en: ['1,800 kg Braked'], de: ['1.800 kg Zuglast'], ru: ['Прицеп 1 800 кг'] } },
          accelerationOvertaking: { score: 7.6, badges: { en: ['8.2s 0–100 km/h'], de: ['8,2s 0–100 km/h'], ru: ['8,2с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm Ultra Pull'], de: ['400 Nm Durchzug'], ru: ['400 Н·м тяга'] } },
          handlingAgility: { score: 7.5, badges: { en: ['Balanced Alu Front'], de: ['Ausgewogene Front'], ru: ['Собранное шасси'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['~34.7m 100–0'], de: ['~34,7m 100–0'], ru: ['~34,7м 100–0'] } },
          efficiencyFuel: { score: 8.0, badges: { en: ['5.2–6.0 L/100km'], de: ['5,2–6,0 L/100km'], ru: ['5,2–6,0 л/100 км'] } },
          taxInsuranceNorm: { score: 6.9, badges: { en: ['Euro 6 · Sweet Spot'], de: ['Euro 6 · Fair'], ru: ['Euro 6 · Оптимум'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Smarter Than V6'], de: ['Günstiger als V6'], ru: ['Выгоднее V6'] },
            repairGuide: {
              routine: [
                { when: { en: '210,000 km', de: '210.000 km', ru: '210 000 км' }, action: { en: 'Timing belt & switchable water pump kit', de: 'Zahnriemen-Satz & Wasserpumpe', ru: 'Ремень ГРМ и помпа' }, cost: '€720–€1,050' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'DL382 ATF & fuel filter service', de: 'DL382-Öl & Dieselfilter', ru: 'Масло DL382 и топливный фильтр' }, cost: '€460–€620' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'AdBlue NOx sensor or injector', de: 'AdBlue-NOx-Sensor / Dosierventil', ru: 'Датчик NOx / форсунка AdBlue' }, cost: '€420–€780', risk: { en: 'No-start countdown warning', de: 'Start-Verbot nach Countdown', ru: 'Блокировка запуска' }, damage: '€1,200+' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'EGR valve & cooler assembly', de: 'AGR-Ventil & Kühler', ru: 'Клапан и охладитель EGR' }, cost: '€620–€960', risk: { en: 'Limp mode & DPF clogging', de: 'Notlauf & DPF-Verstopfung', ru: 'Аварийный режим и засор DPF' }, damage: '€1,600+' }
              ]
            }
          },
          depreciationResale: { score: 8.5, badges: { en: ['Top C7 Liquidity'], de: ['Höchste Nachfrage'], ru: ['Лучшая ликвидность'] } }
        }
      },
      {
        id: '3.0-tdi-204',
        defaultGearboxId: '7-stronic-awd',
        gearboxes: [
          {
            id: '6-mt',
            estUsedPrice: '€14,400',
            specOverrides: { sprint0100: '7.6 s', topSpeed: '240 km/h', realWorldFuel: '6.1–6.9 L/100km', driveline: 'FWD · Open Diff', tractionDiff: { en: 'FWD · Electronic Traction Control', de: 'FWD · Elektronische Traktionskontrolle', ru: 'FWD · Электронная антипробуксовка' } },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.0, badges: { en: ['7.6s 0–100 km/h'], de: ['7,6s 0–100 km/h'], ru: ['7,6с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.1, badges: { en: ['6.1–6.9 L/100km'], de: ['6,1–6,9 L/100km'], ru: ['6,1–6,9 л/100 км'] } }
            }
          },
          {
            id: 'multitronic',
            estUsedPrice: '€14,800',
            specOverrides: { sprint0100: '7.2 s', topSpeed: '238 km/h', realWorldFuel: '6.2–7.0 L/100km', driveline: 'FWD · Open Diff', tractionDiff: { en: 'FWD · Electronic Traction Control', de: 'FWD · Elektronische Traktionskontrolle', ru: 'FWD · Электронная антипробуксовка' } },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.3, badges: { en: ['7.2s 0–100 km/h'], de: ['7,2s 0–100 km/h'], ru: ['7,2с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.0, badges: { en: ['6.2–7.0 L/100km'], de: ['6,2–7,0 L/100km'], ru: ['6,2–7,0 л/100 км'] } }
            }
          },
          { id: '7-stronic-awd', isDefault: true }
        ],
        buyerFitGroup: 'c7-v6-diesel',
        dossierGroup: 'c7-chassis',
        fuelType: 'diesel',
        hp: 204,
        drivetrain: 'AWD',
        engineBadge: '3.0 TDI V6 quattro • 204 HP',
        engineSubLabel: {
          en: '3.0L V6 Diesel (03/2011–09/2014) • 6-MT / CVT / 7-S tronic',
          de: '3.0L V6 Diesel (03/2011–09/2014) • 6-Gang / CVT / 7-S tronic',
          ru: '3.0L V6 Дизель (03/2011–09/2014) • 6-МКПП / CVT / 7-S tronic'
        },
        originalMsrp: { en: '€51,200 New', de: '51.200 € Neu', ru: '€51 200 новый' },
        estUsedPrice: '€15,800',
        perkLabel: { en: 'Entry V6 TDI Refinement • 450 Nm', de: 'Einstiegs-V6-TDI • 450 Nm Laufkultur', ru: 'Младший V6 TDI • 450 Н·м' },
        remarkablePositives: {
          en: [
            'Silky V6 diesel refinement vs 4-cyl clatter',
            'Effortless 7.0s sprint and 450 Nm quattro pull',
            'Respectable 6.4–7.4 L/100km highway economy',
            'Strong 2,000 kg braked towing capability',
            'Spacious 565–1,680 L Avant executive cabin'
          ],
          de: [
            'Seidige V6-Laufkultur statt Vierzylinder-Klang',
            'Starke 7,0 s und 450 Nm mit quattro-Grip',
            'Solide 6,4–7,4 L/100km auf der Autobahn',
            'Hohe 2.000 kg Anhängelast für Wohnwagen',
            'Großzügiger 565–1.680-L-Avant-Kofferraum'
          ],
          ru: [
            'Благородный ход V6 вместо тарахтения R4',
            'Бодрые 7,0 с и 450 Н·м с полным приводом',
            'Умеренные 6,4–7,4 л/100 км по трассе',
            'Буксировка прицепа до 2 000 кг',
            'Просторный салон и 565–1 680 л в Avant'
          ]
        },
        notableNegatives: {
          en: [
            'Rear-mounted V6 timing chains cost heavily',
            'Coolant valve & oil leaks inside the V-valley',
            'Early DL501 S tronic mechatronic wear risk',
            'Higher 3.0L tax & insurance than 2.0 TDI',
            'Euro 5 diesel lacks newer Euro 6 city status'
          ],
          de: [
            'Hintere V6-Steuerketten sind im Wechsel teuer',
            'Öl- und Kühlwasserlecks im V-Motor-Tal',
            'DL501-Mechatronik bei frühen Jahrgängen',
            'Höhere Steuer & Versicherung als beim 2.0 TDI',
            'Euro-5-Diesel ohne Euro-6-Zufahrtsstatus'
          ],
          ru: [
            'Задние цепи ГРМ V6 дороги в замене',
            'Течи масла и антифриза в развале блока V6',
            'Риск ремонта мехатроника DL501',
            'Налог и страховка выше, чем у 2.0 TDI',
            'Дизель Euro 5 без статуса Euro 6'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L TDI V6 Turbo-Diesel (EA897)', de: '3.0L TDI V6 Turbodiesel', ru: '3.0L TDI V6 Турбодизель' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          driveline: 'AWD · Torsen quattro',
          tractionDiff: { en: 'AWD · Torsen Centre Diff', de: 'Allrad · Torsen-Mittendifferenzial', ru: 'AWD · Межосевой Torsen' },
          towingBraked: '2,000 kg',
          sprint0100: '7.0 s',
          topSpeed: '240 km/h',
          peakTorque: '450 Nm @ 1,250–3,500 rpm',
          passingPunch: { en: 'Creamy V6 Mid-Range Authority', de: 'Souveräner V6-Durchzug ab 1.250', ru: 'Мощный подхват V6 с 1 250' },
          realWorldFuel: '6.4–7.4 L/100km',
          tankRange: '75 L (~1,080 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.7,
            badges: { en: ['Detuned V6 · Watch Chain'], de: ['V6-Einstieg · Kette prüfen'], ru: ['Младший V6 · Цепи'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L TDI V6 Turbo-Diesel (EA897)', de: '3.0L TDI V6 Turbodiesel', ru: '3.0L TDI V6 Турбодизель' } },
                  { k: 'engineCode', v: 'CLAB / CLAA · 2,967 cc' },
                  { k: 'output', v: { en: '150 kW (204 HP)', de: '150 kW (204 PS)', ru: '150 кВт (204 л.с.)' } }
                ],
                note: { en: 'Detuned 3.0 V6 TDI giving six-cylinder smoothness; shares rear chain & V-valley seal upkeep.', de: 'Gedrosselter 3.0 V6 mit feiner Laufkultur; Ketten und V-Tal-Dichtungen beachten.', ru: 'Дефорсированный 3.0 V6 ради плавности хода; цепи и развал блока требуют бюджета.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Smooth Entry V6 TDI — Screen Cold Chain Rattle & V-Valley',
                strengths: ['Refined 6-cylinder soundtrack transforms long autobahn trips.', 'Torsen quattro handles wet/winter roads and 2,000 kg trailers cleanly.'],
                watchouts: ['Cold-start timing chain rattle indicates stretched rear tensioners.', 'Oil cooler and coolant bypass seals in the V-valley weep after 150k km.'],
                beforeYouBuy: [
                  'Listen dead cold for metallic rattle behind the engine for >3 seconds.',
                  'Shine a flashlight into the V-valley for oil or pink coolant puddles.',
                  'Verify DL501 fluid service stamps every 60,000 km.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '15,000 km oil & fuel filter service', cost: '€300–€420', ifIgnored: 'Tensioner wear', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '50,000–90,000 km / 3–6 yrs', action: 'DL501 ATF & external filter', cost: '€420–€580', ifIgnored: 'Solenoid wear', damageCost: '€1,900+' },
                  { tier: 'orange', km: '90,000–140,000 km / 6–9 yrs', action: 'EGR cooler & injector copper seals', cost: '€650–€1,050', ifIgnored: 'Blow-by / limp mode', damageCost: '€1,800+' },
                  { tier: 'orange', km: '140,000–185,000 km / 9–12 yrs', action: 'V-valley oil cooler & coolant seals', cost: '€950–€1,550', ifIgnored: 'Severe oil/coolant leak', damageCost: '€2,600+' },
                  { tier: 'red', km: '185,000–220,000 km / 10–14 yrs', action: 'DL501 mechatronic kit check', cost: '€1,100–€1,900', ifIgnored: 'Harsh shifting / limp mode', damageCost: '€3,500+' },
                  { tier: 'red', km: '220,000–250,000+ km / 12–16 yrs', action: 'Rear timing chain kit (engine-out)', cost: '€2,800–€4,500', ifIgnored: 'Chain jump destroys engine', damageCost: '€7,500+' }
                ]
              },
              de: {
                headline: 'Ruhiger V6-TDI — Kaltstart-Kette & V-Tal prüfen',
                strengths: ['Feine Sechszylinder-Kultur macht jede Autobahnfahrt deutlich entspannter.', 'Torsen-quattro zieht 2.000 kg sicher bei jedem Wetter.'],
                watchouts: ['Kaltstart-Rasseln deutet auf verschlissene hintere Kettenspanner hin.', 'Ölkühler- und Kühlwasser-Dichtungen im V-Tal altern ab 150 Tkm.'],
                beforeYouBuy: [
                  'Absolut kalt starten und >3 Sekunden Rasseln an der Rückwand abhören.',
                  'Mit Taschenlampe ins V-Tal leuchten (Öl oder rosa Kühlmittel).',
                  'DL501-Ölwechsel alle 60.000 km im Serviceheft prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '15.000-km-Ölwechsel & Dieselfilter', cost: '300–420 €', ifIgnored: 'Spanner-Verschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '50.000–90.000 km / 3–6 J.', action: 'DL501-Ölwechsel inkl. Filter', cost: '420–580 €', ifIgnored: 'Ventil-Verschleiß', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '90.000–140.000 km / 6–9 J.', action: 'AGR-Kühler & Injektor-Dichtungen', cost: '650–1.050 €', ifIgnored: 'Notlauf / Undichtigkeit', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '140.000–185.000 km / 9–12 J.', action: 'Ölkühler & Dichtungen im V-Tal', cost: '950–1.550 €', ifIgnored: 'Starker Öl-/Wasserverlust', damageCost: '2.600 €+' },
                  { tier: 'red', km: '185.000–220.000 km / 10–14 J.', action: 'DL501-Mechatronik prüfen', cost: '1.100–1.900 €', ifIgnored: 'Schaltschläge / Notlauf', damageCost: '3.500 €+' },
                  { tier: 'red', km: '220.000–250.000+ km / 12–16 J.', action: 'Steuerkettensatz (Motorausbau)', cost: '2.800–4.500 €', ifIgnored: 'Kettenübersprung', damageCost: '7.500 €+' }
                ]
              },
              ru: {
                headline: 'Младший V6 TDI — проверьте цепи и развал блока',
                strengths: ['Шестицилиндровая плавность выводит комфорт трассы на уровень выше.', 'Torsen quattro уверенно тянет прицеп 2 000 кг.'],
                watchouts: ['Треск на холодную сигнализирует об износе задних натяжителей цепей.', 'К 150 тыс. км текут уплотнения теплообменника в развале V6.'],
                beforeYouBuy: [
                  'Послушайте холодный запуск: треск сзади мотора дольше 3 секунд — риск.',
                  'Посветите фонариком в развал блока на следы масла и антифриза.',
                  'Проверьте замену масла DL501 каждые 60 тыс. км.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 15 тыс. км и топливный фильтр', cost: '€300–420', ifIgnored: 'Износ натяжителей', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '50–90 тыс. км / 3–6 лет', action: 'Масло и фильтр DL501 ATF', cost: '€420–580', ifIgnored: 'Износ соленоидов', damageCost: '€1 900+' },
                  { tier: 'orange', km: '90–140 тыс. км / 6–9 лет', action: 'Охладитель EGR и шайбы форсунок', cost: '€650–1 050', ifIgnored: 'Аварийный режим', damageCost: '€1 800+' },
                  { tier: 'orange', km: '140–185 тыс. км / 9–12 лет', action: 'Прокладки теплообменника в развале', cost: '€950–1 550', ifIgnored: 'Сильная течь масла/ОЖ', damageCost: '€2 600+' },
                  { tier: 'red', km: '185–220 тыс. км / 10–14 лет', action: 'Проверка мехатроника DL501', cost: '€1 100–1 900', ifIgnored: 'Толчки / ошибка КПП', damageCost: '€3 500+' },
                  { tier: 'red', km: '220–250+ тыс. км / 12–16 лет', action: 'Замена задних цепей ГРМ', cost: '€2 800–4 500', ifIgnored: 'Перескок цепи', damageCost: '€7 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.8, badges: { en: ['Fast DL501 · Check Mechatronic'], de: ['Flottes DL501 · Mechatronik'], ru: ['Быстрый DL501 · Мехатроник'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MMI 3G+'], de: ['Ausgereiftes MMI'], ru: ['Надёжный MMI 3G+'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['Silky V6 · ~64 dB'], de: ['Feiner V6 · ~64 dB'], ru: ['Тихий V6 · ~64 дБ'] } },
          interiorQualityFeatures: { score: 8.5, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 9.4, badges: { en: ['2,000 kg Braked'], de: ['2.000 kg Zuglast'], ru: ['Прицеп 2 000 кг'] } },
          accelerationOvertaking: { score: 8.5, badges: { en: ['7.0s 0–100 km/h'], de: ['7,0s 0–100 km/h'], ru: ['7,0с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['450 Nm V6 Pull'], de: ['450 Nm V6-Schub'], ru: ['450 Н·м V6'] } },
          handlingAgility: { score: 7.5, badges: { en: ['Torsen quattro Grip'], de: ['Torsen-quattro-Grip'], ru: ['Зацеп Torsen quattro'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['~34.6m 100–0'], de: ['~34,6m 100–0'], ru: ['~34,6м 100–0'] } },
          efficiencyFuel: { score: 6.7, badges: { en: ['6.4–7.4 L/100km'], de: ['6,4–7,4 L/100km'], ru: ['6,4–7,4 л/100 км'] } },
          taxInsuranceNorm: { score: 5.7, badges: { en: ['Euro 5 · 3.0L Tax'], de: ['Euro 5 · 3.0L Steuer'], ru: ['Euro 5 · Налог 3.0 л'] } },
          maintenanceRepairCosts: {
            score: 6.3,
            badges: { en: ['V6 Chain & Seals'], de: ['V6-Wartungsbudget'], ru: ['Бюджет цепей V6'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'DL501 ATF & fuel filter service', de: 'DL501-Öl & Dieselfilter', ru: 'Масло DL501 и топливный фильтр' }, cost: '€520–€680' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 000 км / 6 лет' }, action: { en: 'Coolant & rear differential oil', de: 'Kühlmittel & Hinterachs-Diff-Öl', ru: 'Антифриз и масло редуктора' }, cost: '€240–€360' }
              ],
              critical: [
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'V-valley oil cooler & coolant seals', de: 'Ölkühler & Dichtungen im V-Tal', ru: 'Теплообменник в развале V6' }, cost: '€950–€1,550', risk: { en: 'Severe oil/coolant leak', de: 'Starker Öl-/Wasserverlust', ru: 'Сильная течь' }, damage: '€2,600+' },
                { when: { en: '200,000–250,000 km', de: '200.000–250.000 km', ru: '200–250 тыс. км' }, action: { en: 'Rear timing chain kit (engine-out)', de: 'Hinterer Steuerkettensatz', ru: 'Задние цепи ГРМ' }, cost: '€2,800–€4,500', risk: { en: 'Chain jump destroys engine', de: 'Kettenübersprung', ru: 'Перескок цепи' }, damage: '€7,500+' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Steady V6 Demand'], de: ['Stabile V6-Nachfrage'], ru: ['Стабильный спрос V6'] } }
        }
      },
      {
        id: '3.0-tdi-218',
        defaultGearboxId: '7-stronic-awd',
        gearboxes: [
          {
            id: '7-stronic-fwd',
            estUsedPrice: '€17,800',
            specOverrides: { sprint0100: '7.1 s', topSpeed: '244 km/h', realWorldFuel: '5.5–6.3 L/100km', driveline: 'FWD · Open Diff', tractionDiff: { en: 'FWD · Electronic Traction Control', de: 'FWD · Elektronische Traktionskontrolle', ru: 'FWD · Электронная антипробуксовка' } },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.3, badges: { en: ['7.1s 0–100 km/h'], de: ['7,1s 0–100 km/h'], ru: ['7,1с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km'], de: ['5,5–6,3 L/100km'], ru: ['5,5–6,3 л/100 км'] } }
            }
          },
          { id: '7-stronic-awd', isDefault: true }
        ],
        buyerFitGroup: 'c7-v6-diesel',
        dossierGroup: 'c7-chassis',
        fuelType: 'diesel',
        hp: 218,
        drivetrain: 'AWD',
        engineBadge: '3.0 TDI V6 quattro • 218 HP',
        engineSubLabel: {
          en: '3.0L V6 Diesel Euro 6 (09/2014–05/2018) • 7-S tronic',
          de: '3.0L V6 Diesel Euro 6 (09/2014–05/2018) • 7-S tronic',
          ru: '3.0L V6 Дизель Euro 6 (09/2014–05/2018) • 7-S tronic'
        },
        originalMsrp: { en: '€54,400 New', de: '54.400 € Neu', ru: '€54 400 новый' },
        estUsedPrice: '€19,800',
        perkLabel: { en: 'Sweet-Spot V6 TDI • 500 Nm Euro 6', de: 'V6-TDI-Empfehlung • 500 Nm Euro 6', ru: 'Оптимальный V6 TDI • 500 Н·м Euro 6' },
        remarkablePositives: {
          en: [
            'Silky 500 Nm V6 pull with crisp 6.6s sprint',
            'Euro 6 compliance with low 5.9–6.9 L/100km use',
            'Effortless 2,000 kg towing with quattro grip',
            'Whisper-quiet 64 dB cabin on long autobahn runs',
            'Balanced sweet spot between 2.0 TDI and 272 V6'
          ],
          de: [
            'Souveräne 500 Nm und flotte 6,6 s Sprint',
            'Euro 6 bei sparsamen 5,9–6,9 L/100km',
            'Starke 2.000 kg Zuglast dank Torsen-quattro',
            'Flüsterleise 64 dB auf langen Autobahnetappen',
            'Goldene Mitte zwischen 2.0 TDI und 272-PS-V6'
          ],
          ru: [
            'Благородные 500 Н·м и разгон 6,6 с',
            'Euro 6 и умеренный расход 5,9–6,9 л/100 км',
            'Уверенная буксировка 2 000 кг с quattro',
            'Очень тихий салон 64 дБ на трассе',
            'Идеальный баланс между 2.0 TDI и 272 л.с.'
          ]
        },
        notableNegatives: {
          en: [
            'Early EA897evo camshaft rattle/coolant leaks',
            'V-valley oil/coolant valve repairs are pricey',
            'AdBlue NOx sensor errors on high-km examples',
            'DL501 requires strict 60,000 km fluid care',
            'Higher 3.0L tax & insurance than 2.0 TDI'
          ],
          de: [
            'Frühe EA897evo: Nockenwellen- & Kühlwasserlecks',
            'Dichtungsarbeiten im V-Tal sind arbeitsintensiv',
            'AdBlue-NOx-Sensoren altern bei hoher Laufleistung',
            'DL501 braucht strikte 60.000-km-Ölwechsel',
            'Höhere Steuer & Versicherung als beim 2.0 TDI'
          ],
          ru: [
            'Ранние EA897evo: шум распредвалов и течи ОЖ',
            'Ремонт уплотнений в развале V6 недешёв',
            'Датчики NOx в системе AdBlue с возрастом',
            'DL501 требует замены масла каждые 60 тыс. км',
            'Выше налог и страховка за 3,0 литра'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L TDI V6 Turbo-Diesel (EA897evo)', de: '3.0L TDI V6 Turbodiesel (EA897evo)', ru: '3.0L TDI V6 Турбодизель (EA897evo)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          driveline: 'AWD · Torsen quattro',
          tractionDiff: { en: 'AWD · Torsen Centre Diff', de: 'Allrad · Torsen-Mittendifferenzial', ru: 'AWD · Межосевой Torsen' },
          towingBraked: '2,000 kg',
          sprint0100: '6.6 s',
          topSpeed: '244 km/h',
          peakTorque: '500 Nm @ 1,250–3,000 rpm',
          passingPunch: { en: 'Effortless 500 Nm V6 Wave', de: 'Satter 500-Nm-V6-Durchzug', ru: 'Мощная волна тяги 500 Н·м' },
          realWorldFuel: '5.9–6.9 L/100km',
          tankRange: '73 L (~1,140 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.9,
            badges: { en: ['Smooth V6 · Watch V-Valley'], de: ['Feiner V6 · V-Tal prüfen'], ru: ['Тихий V6 · Развал блока'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L TDI V6 Turbo-Diesel (EA897evo)', de: '3.0L TDI V6 Turbodiesel (EA897evo)', ru: '3.0L TDI V6 Турбодизель (EA897evo)' } },
                  { k: 'engineCode', v: 'CTCC / CRTE · 2,967 cc' },
                  { k: 'output', v: { en: '160 kW (218 HP)', de: '160 kW (218 PS)', ru: '160 кВт (218 л.с.)' } }
                ],
                note: { en: 'Facelift Euro 6 V6 TDI offering 500 Nm ease; inspect coolant regulator valve inside V-valley.', de: 'Facelift-Euro-6-V6 mit 500 Nm; Kühlmittelventil im V-Tal bei Besichtigung prüfen.', ru: 'Рестайлинговый Euro 6 V6 на 500 Н·м; проверяйте клапан ОЖ в развале блока.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Balanced Facelift V6 TDI — 500 Nm & Euro 6 Economy',
                strengths: ['Refined 6-cylinder pace with realistic ~6.4 L/100km highway consumption.', 'Huge 1,100+ km touring range and 2,000 kg towing ease.'],
                watchouts: ['Early 2014–2016 EA897evo units can suffer coolant valve leaks in the V-valley and cam rattle.', 'Verify AdBlue NOx sensor history and DL501 oil changes.'],
                beforeYouBuy: [
                  'Listen dead cold for ticking/rattling from upper cylinder heads.',
                  'Check coolant reservoir and shine a light into the V-valley for pink crust.',
                  'Verify documented 60,000 km S tronic fluid changes.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '15,000 km oil & fuel filter service', cost: '€300–€420', ifIgnored: 'Cam/chain wear', damageCost: '€2,000+' },
                  { tier: 'yellow', km: '50,000–90,000 km / 3–6 yrs', action: 'DL501 ATF & external filter', cost: '€420–€580', ifIgnored: 'Solenoid wear', damageCost: '€1,900+' },
                  { tier: 'orange', km: '90,000–140,000 km / 6–9 yrs', action: 'V-valley coolant valve & oil cooler seals', cost: '€1,050–€1,650', ifIgnored: 'Coolant loss & oil mixing', damageCost: '€3,000+' },
                  { tier: 'orange', km: '140,000–185,000 km / 9–12 yrs', action: 'AdBlue NOx sensor & EGR clean', cost: '€580–€1,100', ifIgnored: 'Limp mode / start lock', damageCost: '€1,600+' },
                  { tier: 'red', km: '185,000–220,000 km / 10–14 yrs', action: 'DL501 mechatronic kit check', cost: '€1,100–€1,900', ifIgnored: 'Gearbox fault warning', damageCost: '€3,500+' },
                  { tier: 'red', km: '220,000–250,000+ km / 12–16 yrs', action: 'Timing chain kit & camshaft check', cost: '€2,800–€4,500', ifIgnored: 'Chain jump / severe wear', damageCost: '€7,500+' }
                ]
              },
              de: {
                headline: 'Ausgewogener Facelift-V6 — 500 Nm & Euro-6-Effizienz',
                strengths: ['Feiner Sechszylinder mit realen ~6,4 L/100km auf der Autobahn.', 'Über 1.100 km Reichweite und souveräne 2.000 kg Zuglast.'],
                watchouts: ['Frühe 2014–2016er EA897evo zeigen teils Lecks im V-Tal und Nockenwellen-Geräusche.', 'AdBlue-NOx-Sensoren und DL501-Ölwechsel beachten.'],
                beforeYouBuy: [
                  'Kaltstart genau auf Tickern oder Rasseln im Bereich der Zylinderköpfe prüfen.',
                  'Im V-Tal nach rosa Kühlmittel-Krusten suchen.',
                  '60.000-km-S-tronic-Ölwechsel im Serviceheft kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '15.000-km-Ölwechsel & Dieselfilter', cost: '300–420 €', ifIgnored: 'Nockenwellen-Verschleiß', damageCost: '2.000 €+' },
                  { tier: 'yellow', km: '50.000–90.000 km / 3–6 J.', action: 'DL501-Ölservice inkl. Filter', cost: '420–580 €', ifIgnored: 'Ventil-Verschleiß', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '90.000–140.000 km / 6–9 J.', action: 'V-Tal Kühlmittelventil & Ölkühler-Dichtungen', cost: '1.050–1.650 €', ifIgnored: 'Wasser-/Ölverlust', damageCost: '3.000 €+' },
                  { tier: 'orange', km: '140.000–185.000 km / 9–12 J.', action: 'AdBlue-NOx-Sensor & AGR-Service', cost: '580–1.100 €', ifIgnored: 'Notlauf / Start-Sperre', damageCost: '1.600 €+' },
                  { tier: 'red', km: '185.000–220.000 km / 10–14 J.', action: 'DL501-Mechatronik prüfen', cost: '1.100–1.900 €', ifIgnored: 'Getriebefehler', damageCost: '3.500 €+' },
                  { tier: 'red', km: '220.000–250.000+ km / 12–16 J.', action: 'Steuerkettensatz & Nockenwellen', cost: '2.800–4.500 €', ifIgnored: 'Kettenübersprung', damageCost: '7.500 €+' }
                ]
              },
              ru: {
                headline: 'Сбалансированный рест. V6 — 500 Н·м и Euro 6',
                strengths: ['Плавный V6 с реальным расходом ~6,4 л/100 км на трассе.', 'Запас хода 1 100+ км и прицеп до 2 000 кг.'],
                watchouts: ['Ранние EA897evo 2014–2016 гг. требуют проверки развала блока и распредвалов.', 'Следите за датчиками NOx AdBlue и маслом DL501.'],
                beforeYouBuy: [
                  'Послушайте холодный запуск на цокот и стук в головках блока.',
                  'Посветите в развал блока на следы розового антифриза.',
                  'Проверьте замену масла DL501 каждые 60 тыс. км.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 15 тыс. км и топливный фильтр', cost: '€300–420', ifIgnored: 'Износ распредвалов', damageCost: '€2 000+' },
                  { tier: 'yellow', km: '50–90 тыс. км / 3–6 лет', action: 'Масло и фильтр DL501 ATF', cost: '€420–580', ifIgnored: 'Износ соленоидов', damageCost: '€1 900+' },
                  { tier: 'orange', km: '90–140 тыс. км / 6–9 лет', action: 'Клапан ОЖ и прокладки в развале', cost: '€1 050–1 650', ifIgnored: 'Утечка ОЖ и масла', damageCost: '€3 000+' },
                  { tier: 'orange', km: '140–185 тыс. км / 9–12 лет', action: 'Датчик NOx AdBlue и EGR', cost: '€580–1 100', ifIgnored: 'Блокировка запуска', damageCost: '€1 600+' },
                  { tier: 'red', km: '185–220 тыс. км / 10–14 лет', action: 'Проверка мехатроника DL501', cost: '€1 100–1 900', ifIgnored: 'Ошибка коробки', damageCost: '€3 500+' },
                  { tier: 'red', km: '220–250+ тыс. км / 12–16 лет', action: 'Замена цепей ГРМ и ревизия валов', cost: '€2 800–4 500', ifIgnored: 'Перескок цепи', damageCost: '€7 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.8, badges: { en: ['Fast DL501 · Check Mechatronic'], de: ['Flottes DL501 · Mechatronik'], ru: ['Быстрый DL501 · Мехатроник'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Updated Facelift MMI'], de: ['Facelift-MMI MIB'], ru: ['Обновлённый MMI'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['Silky V6 · ~64 dB'], de: ['Feiner V6 · ~64 dB'], ru: ['Тихий V6 · ~64 дБ'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 9.4, badges: { en: ['2,000 kg Braked'], de: ['2.000 kg Zuglast'], ru: ['Прицеп 2 000 кг'] } },
          accelerationOvertaking: { score: 8.9, badges: { en: ['6.6s 0–100 km/h'], de: ['6,6s 0–100 km/h'], ru: ['6,6с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['500 Nm V6 Wave'], de: ['500 Nm V6-Schub'], ru: ['500 Н·м V6'] } },
          handlingAgility: { score: 7.6, badges: { en: ['Torsen quattro Grip'], de: ['Torsen-quattro-Grip'], ru: ['Зацеп Torsen quattro'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['~34.6m 100–0'], de: ['~34,6m 100–0'], ru: ['~34,6м 100–0'] } },
          efficiencyFuel: { score: 7.2, badges: { en: ['5.9–6.9 L/100km'], de: ['5,9–6,9 L/100km'], ru: ['5,9–6,9 л/100 км'] } },
          taxInsuranceNorm: { score: 6.1, badges: { en: ['Euro 6 · 3.0L Tax'], de: ['Euro 6 · 3.0L Steuer'], ru: ['Euro 6 · Налог 3.0 л'] } },
          maintenanceRepairCosts: {
            score: 6.4,
            badges: { en: ['V6 Service Budget'], de: ['V6-Wartungsbudget'], ru: ['Бюджет V6'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'DL501 ATF & fuel filter service', de: 'DL501-Öl & Dieselfilter', ru: 'Масло DL501 и топливный фильтр' }, cost: '€520–€680' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 000 км / 6 лет' }, action: { en: 'Coolant & rear diff oil refresh', de: 'Kühlmittel & Diff-Öl wechseln', ru: 'Антифриз и масло редуктора' }, cost: '€260–€380' }
              ],
              critical: [
                { when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' }, action: { en: 'V-valley coolant valve & oil cooler seals', de: 'V-Tal Kühlmittelventil & Ölkühler', ru: 'Клапан ОЖ и прокладки развала' }, cost: '€1,050–€1,650', risk: { en: 'Coolant loss & oil mixing', de: 'Wasser-/Ölverlust', ru: 'Утечка ОЖ и масла' }, damage: '€3,000+' },
                { when: { en: '190,000–240,000 km', de: '190.000–240.000 km', ru: '190–240 тыс. км' }, action: { en: 'Rear timing chain kit', de: 'Hinterer Steuerkettensatz', ru: 'Комплект задних цепей ГРМ' }, cost: '€2,800–€4,500', risk: { en: 'Chain jump & engine damage', de: 'Kettenübersprung', ru: 'Перескок цепи' }, damage: '€7,500+' }
              ]
            }
          },
          depreciationResale: { score: 8.4, badges: { en: ['Strong V6 Demand'], de: ['Hohe V6-Nachfrage'], ru: ['Высокий спрос V6'] } }
        }
      },
      {
        id: '3.0-tdi-245',
        defaultGearboxId: '7-stronic-awd',
        gearboxes: [{ id: '7-stronic-awd', isDefault: true }],
        buyerFitGroup: 'c7-v6-diesel',
        dossierGroup: 'c7-chassis',
        fuelType: 'diesel',
        hp: 245,
        drivetrain: 'AWD',
        engineBadge: '3.0 TDI V6 quattro • 245 HP',
        engineSubLabel: {
          en: '3.0L V6 Diesel (03/2011–09/2014) • 7-S tronic',
          de: '3.0L V6 Diesel (03/2011–09/2014) • 7-S tronic',
          ru: '3.0L V6 Дизель (03/2011–09/2014) • 7-S tronic'
        },
        originalMsrp: { en: '€54,100 New', de: '54.100 € Neu', ru: '€54 100 новый' },
        estUsedPrice: '€16,900',
        perkLabel: { en: 'Classic 500 Nm V6 quattro • 6.1s Sprint', de: 'Klassischer 500-Nm-V6 • 6,1 s Sprint', ru: 'Классический V6 500 Н·м • 6,1 с' },
        remarkablePositives: {
          en: [
            'Strong 500 Nm V6 pull and brisk 6.1s sprint',
            'Permanent Torsen quattro with 2,000 kg towing',
            'Reasonable 6.6–7.6 L/100km autobahn fuel use',
            'Quiet 64 dB cabin and 565–1,680 L Avant bay',
            'Proven EA897 without later EA897evo cam issues'
          ],
          de: [
            'Kräftige 500 Nm und flotte 6,1 s auf 100 km/h',
            'Torsen-quattro mit souveränen 2.000 kg Zuglast',
            'Faire 6,6–7,6 L/100km auf langen Autobahnetappen',
            'Ruhige 64 dB und großer 565–1.680-L-Kofferraum',
            'Bewährter EA897 ohne spätere Nockenwellen-Probleme'
          ],
          ru: [
            'Мощные 500 Н·м и бодрый разгон 6,1 с',
            'Постоянный Torsen quattro и прицеп 2 000 кг',
            'Умеренный расход 6,6–7,6 л/100 км на трассе',
            'Тихий салон 64 дБ и универсал 565–1 680 л',
            'Проверенный EA897 без проблем раннего evo'
          ]
        },
        notableNegatives: {
          en: [
            'Rear V6 timing chains cost €2.8k–€4.5k if worn',
            'Early DL501 mechatronic PCB/solenoid wear',
            'V-valley oil cooler & injector seal leaks',
            'Euro 5 diesel lacks newer Euro 6 city access',
            'Higher tax, insurance, and brake/tyre costs'
          ],
          de: [
            'Hintere V6-Steuerketten kosten 2.800–4.500 €',
            'Frühe DL501-Mechatronik als Verschleißpunkt',
            'Ölkühler- & Injektor-Dichtungen im V-Tal',
            'Euro-5-Diesel ohne Euro-6-Zufahrtsstatus',
            'Höhere Steuer, Versicherung & Verschleißkosten'
          ],
          ru: [
            'Замена задних цепей V6 стоит €2 800–4 500',
            'Износ мехатроника раннего DL501',
            'Течи теплообменника и шайб форсунок в V-развале',
            'Дизель Euro 5 без допуска Euro 6',
            'Выше налоги, страховка и расходники'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L TDI V6 Turbo-Diesel (EA897)', de: '3.0L TDI V6 Turbodiesel', ru: '3.0L TDI V6 Турбодизель' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          driveline: 'AWD · Torsen quattro',
          tractionDiff: { en: 'AWD · Torsen Centre Diff', de: 'Allrad · Torsen-Mittendifferenzial', ru: 'AWD · Межосевой Torsen' },
          towingBraked: '2,000 kg',
          sprint0100: '6.1 s',
          topSpeed: '250 km/h',
          peakTorque: '500 Nm @ 1,400–3,250 rpm',
          passingPunch: { en: 'Authoritative 500 Nm V6 Push', de: 'Souveräner 500-Nm-V6-Schub', ru: 'Мощный подхват 500 Н·м' },
          realWorldFuel: '6.6–7.6 L/100km',
          tankRange: '75 L (~1,050 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.9,
            badges: { en: ['Proven 245 HP V6'], de: ['Bewährter 245-PS-V6'], ru: ['Проверенный 245 л.с.'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L TDI V6 Turbo-Diesel (EA897)', de: '3.0L TDI V6 Turbodiesel', ru: '3.0L TDI V6 Турбодизель' } },
                  { k: 'engineCode', v: 'CDUC / CKVB · 2,967 cc' },
                  { k: 'output', v: { en: '180 kW (245 HP)', de: '180 kW (245 PS)', ru: '180 кВт (245 л.с.)' } }
                ],
                note: { en: 'Classic pre-facelift 245 HP V6 TDI: robust bottom end and strong mid-range pull; budget for V-valley seals and chains.', de: 'Klassischer 245-PS-V6-TDI: kräftiger Block, V-Tal-Dichtungen und Ketten beachten.', ru: 'Классический 245-сильный V6 TDI: крепкий низ, но следите за развалом блока и цепями.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Classic 245 HP V6 quattro — Strong Block, Budget Chains',
                strengths: ['6.1s sprint and 250 km/h vmax make it a genuine Autobahn express.', 'Robust pre-evo V6 valvetrain avoids early EA897evo camshaft wear.'],
                watchouts: ['Screen cold starts for rear timing chain rattle and inspect V-valley for oil/coolant.', 'Early DL501 mechatronic units need clean 60,000 km fluid history.'],
                beforeYouBuy: [
                  'Listen dead cold for >3 seconds of upper rear chain rattle.',
                  'Inspect V-valley with a flashlight for oil or dried pink coolant.',
                  'Check DL501 2–1 downshifts smoothly once fully warmed up.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '15,000 km oil & fuel filter service', cost: '€300–€420', ifIgnored: 'Tensioner wear', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '50,000–90,000 km / 3–6 yrs', action: 'DL501 ATF & external filter', cost: '€420–€580', ifIgnored: 'Solenoid wear', damageCost: '€1,900+' },
                  { tier: 'orange', km: '90,000–140,000 km / 6–9 yrs', action: 'EGR cooler & injector copper seals', cost: '€650–€1,050', ifIgnored: 'Blow-by / limp mode', damageCost: '€1,800+' },
                  { tier: 'orange', km: '140,000–185,000 km / 9–12 yrs', action: 'V-valley oil cooler & coolant seals', cost: '€950–€1,550', ifIgnored: 'Oil/coolant leak', damageCost: '€2,600+' },
                  { tier: 'red', km: '185,000–220,000 km / 10–14 yrs', action: 'DL501 mechatronic kit check', cost: '€1,100–€1,900', ifIgnored: 'Harsh shifting / limp mode', damageCost: '€3,500+' },
                  { tier: 'red', km: '220,000–250,000+ km / 12–16 yrs', action: 'Rear timing chain kit (engine-out)', cost: '€2,800–€4,500', ifIgnored: 'Chain jump destroys engine', damageCost: '€7,500+' }
                ]
              },
              de: {
                headline: 'Klassiker 245 PS V6 quattro — starker Block, Ketten prüfen',
                strengths: ['6,1 s und 250 km/h Spitze machen ihn zum souveränen Reisewagen.', 'Robuster Ventiltrieb ohne die Nockenwellen-Probleme früher evo-V6.'],
                watchouts: ['Kaltstart-Rasseln und Öl/Kühlwasser im V-Tal bei jedem Fahrzeug prüfen.', 'Frühe DL501-Mechatronik braucht gepflegte 60.000-km-Ölwechsel.'],
                beforeYouBuy: [
                  'Absolut kalt starten und >3 Sek. Rasseln an der Rückwand abhören.',
                  'Mit Taschenlampe ins V-Tal nach Öl- oder Kühlmittelresten leuchten.',
                  'Warmgefahrene DL501-Schaltung von 2 auf 1 testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '15.000-km-Ölwechsel & Dieselfilter', cost: '300–420 €', ifIgnored: 'Spanner-Verschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '50.000–90.000 km / 3–6 J.', action: 'DL501-Ölwechsel inkl. Filter', cost: '420–580 €', ifIgnored: 'Ventil-Verschleiß', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '90.000–140.000 km / 6–9 J.', action: 'AGR-Kühler & Injektor-Dichtungen', cost: '650–1.050 €', ifIgnored: 'Notlauf / Undichtigkeit', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '140.000–185.000 km / 9–12 J.', action: 'Ölkühler & Dichtungen im V-Tal', cost: '950–1.550 €', ifIgnored: 'Starker Öl-/Wasserverlust', damageCost: '2.600 €+' },
                  { tier: 'red', km: '185.000–220.000 km / 10–14 J.', action: 'DL501-Mechatronik prüfen', cost: '1.100–1.900 €', ifIgnored: 'Schaltschläge / Notlauf', damageCost: '3.500 €+' },
                  { tier: 'red', km: '220.000–250.000+ km / 12–16 J.', action: 'Steuerkettensatz (Motorausbau)', cost: '2.800–4.500 €', ifIgnored: 'Kettenübersprung', damageCost: '7.500 €+' }
                ]
              },
              ru: {
                headline: 'Классический 245 л.с. V6 quattro — крепкий блок, цепи',
                strengths: ['6,1 с и 250 км/ч делают его отличным авто для дальних трасс.', 'Надёжный газораспределительный механизм без болячек раннего evo.'],
                watchouts: ['Проверяйте холодный треск цепей и течи в развале V6.', 'Мехатроник DL501 требует истории замен масла каждые 60 тыс. км.'],
                beforeYouBuy: [
                  'Послушайте холодный запуск на треск цепей дольше 3 секунд.',
                  'Посветите в развал блока на следы масла и антифриза.',
                  'Проверьте плавность DL501 при переключении с 2 на 1 передачу.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 15 тыс. км и топливный фильтр', cost: '€300–420', ifIgnored: 'Износ натяжителей', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '50–90 тыс. км / 3–6 лет', action: 'Масло и фильтр DL501 ATF', cost: '€420–580', ifIgnored: 'Износ соленоидов', damageCost: '€1 900+' },
                  { tier: 'orange', km: '90–140 тыс. км / 6–9 лет', action: 'Охладитель EGR и шайбы форсунок', cost: '€650–1 050', ifIgnored: 'Аварийный режим', damageCost: '€1 800+' },
                  { tier: 'orange', km: '140–185 тыс. км / 9–12 лет', action: 'Прокладки теплообменника в развале', cost: '€950–1 550', ifIgnored: 'Течь масла и ОЖ', damageCost: '€2 600+' },
                  { tier: 'red', km: '185–220 тыс. км / 10–14 лет', action: 'Проверка мехатроника DL501', cost: '€1 100–1 900', ifIgnored: 'Толчки / ошибка КПП', damageCost: '€3 500+' },
                  { tier: 'red', km: '220–250+ тыс. км / 12–16 лет', action: 'Замена задних цепей ГРМ', cost: '€2 800–4 500', ifIgnored: 'Перескок цепи', damageCost: '€7 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.8, badges: { en: ['Fast DL501 · Check Mechatronic'], de: ['Flottes DL501 · Mechatronik'], ru: ['Быстрый DL501 · Мехатроник'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MMI 3G+'], de: ['Ausgereiftes MMI'], ru: ['Надёжный MMI 3G+'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['Silky V6 · ~64 dB'], de: ['Feiner V6 · ~64 dB'], ru: ['Тихий V6 · ~64 дБ'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 9.4, badges: { en: ['2,000 kg Braked'], de: ['2.000 kg Zuglast'], ru: ['Прицеп 2 000 кг'] } },
          accelerationOvertaking: { score: 9.3, badges: { en: ['6.1s 0–100 km/h'], de: ['6,1s 0–100 km/h'], ru: ['6,1с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['500 Nm V6 Push'], de: ['500 Nm V6-Schub'], ru: ['500 Н·м V6'] } },
          handlingAgility: { score: 7.6, badges: { en: ['Torsen quattro Grip'], de: ['Torsen-quattro-Grip'], ru: ['Зацеп Torsen quattro'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['Large V6 Discs'], de: ['Große V6-Bremse'], ru: ['Усиленные тормоза'] } },
          efficiencyFuel: { score: 6.5, badges: { en: ['6.6–7.6 L/100km'], de: ['6,6–7,6 L/100km'], ru: ['6,6–7,6 л/100 км'] } },
          taxInsuranceNorm: { score: 5.7, badges: { en: ['Euro 5 · 3.0L Tax'], de: ['Euro 5 · 3.0L Steuer'], ru: ['Euro 5 · Налог 3.0 л'] } },
          maintenanceRepairCosts: {
            score: 6.4,
            badges: { en: ['V6 Chain & Seals'], de: ['V6-Wartungsbudget'], ru: ['Бюджет цепей V6'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'DL501 ATF & fuel filter service', de: 'DL501-Öl & Dieselfilter', ru: 'Масло DL501 и топливный фильтр' }, cost: '€520–€680' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 000 км / 6 лет' }, action: { en: 'Coolant & rear differential oil', de: 'Kühlmittel & Diff-Öl wechseln', ru: 'Антифриз и масло редуктора' }, cost: '€260–€380' }
              ],
              critical: [
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'V-valley oil cooler & coolant seals', de: 'Ölkühler & Dichtungen im V-Tal', ru: 'Теплообменник в развале V6' }, cost: '€950–€1,550', risk: { en: 'Severe oil/coolant leak', de: 'Starker Öl-/Wasserverlust', ru: 'Сильная течь' }, damage: '€2,600+' },
                { when: { en: '200,000–250,000 km', de: '200.000–250.000 km', ru: '200–250 тыс. км' }, action: { en: 'Rear timing chain kit (engine-out)', de: 'Hinterer Steuerkettensatz', ru: 'Задние цепи ГРМ' }, cost: '€2,800–€4,500', risk: { en: 'Chain jump destroys engine', de: 'Kettenübersprung', ru: 'Перескок цепи' }, damage: '€7,500+' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Strong V6 Demand'], de: ['Hohe V6-Nachfrage'], ru: ['Высокий спрос V6'] } }
        }
      },
      {
        id: '3.0-tdi-272',
        defaultGearboxId: '7-stronic-awd',
        gearboxes: [{ id: '7-stronic-awd', isDefault: true }],
        buyerFitGroup: 'c7-v6-diesel',
        dossierGroup: 'c7-chassis',
        fuelType: 'diesel',
        hp: 272,
        drivetrain: 'AWD',
        engineBadge: '3.0 TDI V6 quattro • 272 HP',
        engineSubLabel: {
          en: '3.0L V6 Diesel Euro 6 (09/2014–05/2018) • 7-S tronic',
          de: '3.0L V6 Diesel Euro 6 (09/2014–05/2018) • 7-S tronic',
          ru: '3.0L V6 Дизель Euro 6 (09/2014–05/2018) • 7-S tronic'
        },
        originalMsrp: { en: '€58,900 New', de: '58.900 € Neu', ru: '€58 900 новый' },
        estUsedPrice: '€22,400',
        perkLabel: { en: 'Iconic V6 quattro • 580 Nm & 5.5s', de: 'Beliebter 272-PS-V6 • 580 Nm & 5,5 s', ru: 'Культовый 272 л.с. V6 • 580 Н·м' },
        remarkablePositives: {
          en: [
            'Blistering 5.5s sprint with 580 Nm V6 wave',
            'Euro 6 compliance with 6.3–7.3 L/100km use',
            'Strong 2,000 kg towing and Torsen quattro grip',
            'Whisper-quiet 64 dB cabin and 565–1,680 L Avant',
            'High German demand keeps clean examples liquid'
          ],
          de: [
            'Starke 5,5 s auf 100 km/h dank 580 Nm V6',
            'Euro 6 bei fairen 6,3–7,3 L/100km Realverbrauch',
            '2.000 kg Zuglast und souveränes Torsen-quattro',
            'Flüsterleise 64 dB und großer Avant-Kofferraum',
            'Sehr hohe Nachfrage auf dem Gebrauchtwagenmarkt'
          ],
          ru: [
            'Быстрые 5,5 с до 100 км/ч и 580 Н·м V6',
            'Euro 6 при умеренных 6,3–7,3 л/100 км',
            'Прицеп 2 000 кг и полный привод Torsen quattro',
            'Тихий салон 64 дБ и универсал Avant',
            'Высокий спрос и отличная ликвидность'
          ]
        },
        notableNegatives: {
          en: [
            'V-valley coolant valve & oil cooler leaks',
            'Early EA897evo camshaft wear if oil neglected',
            'DL501 mechatronic works near torque limit',
            'AdBlue NOx sensor faults on high-km cars',
            'Expensive tyres, brakes, tax & insurance'
          ],
          de: [
            'Kühlmittelventil & Ölkühler im V-Tal undicht',
            'Frühe EA897evo: Nockenwellen-Verschleiß prüfen',
            'DL501 arbeitet nah an der Drehmomentgrenze',
            'AdBlue-NOx-Sensoren altern mit der Laufleistung',
            'Teure Reifen, Bremsen, Steuer & Versicherung'
          ],
          ru: [
            'Течи клапана ОЖ и теплообменника в развале',
            'Ранние EA897evo: следите за распредвалами',
            'DL501 работает близко к лимиту момента',
            'Возрастные ошибки датчиков NOx AdBlue',
            'Дорогие шины, тормоза, налог и страховка'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L TDI V6 Turbo-Diesel (EA897evo)', de: '3.0L TDI V6 Turbodiesel (EA897evo)', ru: '3.0L TDI V6 Турбодизель (EA897evo)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          driveline: 'AWD · Torsen quattro',
          tractionDiff: { en: 'AWD · Torsen Centre Diff', de: 'Allrad · Torsen-Mittendifferenzial', ru: 'AWD · Межосевой Torsen' },
          towingBraked: '2,000 kg',
          sprint0100: '5.5 s',
          topSpeed: '250 km/h',
          peakTorque: '580 Nm @ 1,500–3,000 rpm',
          passingPunch: { en: 'Massive 580 Nm Autobahn Thrust', de: 'Brachialer 580-Nm-Autobahnschub', ru: 'Огромная тяга 580 Н·м' },
          realWorldFuel: '6.3–7.3 L/100km',
          tankRange: '73 L (~1,070 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.7,
            badges: { en: ['272 HP V6 · Service Key'], de: ['272-PS-V6 · Pflege nötig'], ru: ['272 л.с. V6 · Уход важен'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L TDI V6 Turbo-Diesel (EA897evo)', de: '3.0L TDI V6 Turbodiesel (EA897evo)', ru: '3.0L TDI V6 Турбодизель (EA897evo)' } },
                  { k: 'engineCode', v: 'CRTD · 2,967 cc' },
                  { k: 'output', v: { en: '200 kW (272 HP)', de: '200 kW (272 PS)', ru: '200 кВт (272 л.с.)' } }
                ],
                note: { en: 'Single-turbo flagship V6 TDI delivering 5.5s pace with Euro 6. Strict 15k oil intervals protect cams and chains.', de: 'Stärkster Single-Turbo-V6 mit 5,5 s und Euro 6. Feste 15-Tkm-Ölwechsel schützen Nockenwellen.', ru: 'Старший однотурбинный V6 (5,5 с, Euro 6). Замена масла раз в 15 тыс. км критична.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Iconic 272 HP V6 quattro — Reward Careful Maintenance',
                strengths: ['580 Nm torque and 5.5s sprint deliver effortless high-speed passing.', 'Euro 6 compliance with 1,000+ km touring range.'],
                watchouts: ['Early 2014–2016 CRTD engines had camshaft/chain rattle and V-valley coolant leaks.', 'DL501 works close to its rated 580 Nm limit — avoid tuned examples.'],
                beforeYouBuy: [
                  'Start dead cold and listen for upper-head ticking or rear chain rattle.',
                  'Check service records for V-valley coolant valve repair and 15k oil intervals.',
                  'Confirm DL501 shifts crisply without shudder at full torque.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '15,000 km oil & fuel filter service', cost: '€310–€430', ifIgnored: 'Cam/chain wear', damageCost: '€2,200+' },
                  { tier: 'yellow', km: '50,000–90,000 km / 3–6 yrs', action: 'DL501 ATF & external filter', cost: '€420–€580', ifIgnored: 'Clutch/solenoid wear', damageCost: '€2,200+' },
                  { tier: 'orange', km: '90,000–140,000 km / 6–9 yrs', action: 'V-valley coolant valve & oil cooler seals', cost: '€1,050–€1,650', ifIgnored: 'Coolant/oil leak', damageCost: '€3,000+' },
                  { tier: 'orange', km: '140,000–185,000 km / 9–12 yrs', action: 'AdBlue NOx sensor & EGR clean', cost: '€580–€1,100', ifIgnored: 'No-start countdown', damageCost: '€1,600+' },
                  { tier: 'red', km: '185,000–220,000 km / 10–14 yrs', action: 'DL501 mechatronic kit check', cost: '€1,200–€2,000', ifIgnored: 'Gearbox fault warning', damageCost: '€3,800+' },
                  { tier: 'red', km: '220,000–250,000+ km / 12–16 yrs', action: 'Rear timing chain & camshaft inspection', cost: '€2,800–€4,500', ifIgnored: 'Chain jump / severe damage', damageCost: '€7,500+' }
                ]
              },
              de: {
                headline: 'Der Traum-V6 (272 PS) — Pflege entscheidet über alles',
                strengths: ['580 Nm und 5,5 s liefern souveräne Überholreserven bei jedem Tempo.', 'Euro 6 mit über 1.000 km Reichweite pro Tankfüllung.'],
                watchouts: ['Frühe 2014–2016er CRTD neigen teils zu Nockenwellen-Geräuschen und Lecks im V-Tal.', 'DL501 arbeitet nah an der Drehmomentgrenze – ungetunte Wagen bevorzugen.'],
                beforeYouBuy: [
                  'Absolut kalt starten und genau auf Tickern oder Kettenrasseln achten.',
                  'Nach Belegen für V-Tal-Dichtungen und 15.000-km-Ölwechsel fragen.',
                  'DL501 unter voller Last auf saubere, ruckfreie Schaltwechsel testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '15.000-km-Ölwechsel & Dieselfilter', cost: '310–430 €', ifIgnored: 'Nockenwellen-Verschleiß', damageCost: '2.200 €+' },
                  { tier: 'yellow', km: '50.000–90.000 km / 3–6 J.', action: 'DL501-Ölservice inkl. Filter', cost: '420–580 €', ifIgnored: 'Kupplungs-/Ventilverschleiß', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '90.000–140.000 km / 6–9 J.', action: 'V-Tal Kühlmittelventil & Ölkühler', cost: '1.050–1.650 €', ifIgnored: 'Wasser-/Ölverlust', damageCost: '3.000 €+' },
                  { tier: 'orange', km: '140.000–185.000 km / 9–12 J.', action: 'AdBlue-NOx-Sensor & AGR-Service', cost: '580–1.100 €', ifIgnored: 'Start-Sperre / Notlauf', damageCost: '1.600 €+' },
                  { tier: 'red', km: '185.000–220.000 km / 10–14 J.', action: 'DL501-Mechatronik überholen', cost: '1.200–2.000 €', ifIgnored: 'Getriebefehler', damageCost: '3.800 €+' },
                  { tier: 'red', km: '220.000–250.000+ km / 12–16 J.', action: 'Steuerkettensatz & Nockenwellen', cost: '2.800–4.500 €', ifIgnored: 'Kettenübersprung', damageCost: '7.500 €+' }
                ]
              },
              ru: {
                headline: 'Культовый 272 л.с. V6 quattro — важна история ТО',
                strengths: ['580 Н·м и 5,5 с дают лёгкость при любых обгонах.', 'Euro 6 и свыше 1 000 км запаса хода на баке.'],
                watchouts: ['Ранние CRTD 2014–2016 гг. требуют внимания к распредвалам и развалу V6.', 'DL501 близка к лимиту 580 Н·м — избегайте чипованных экземпляров.'],
                beforeYouBuy: [
                  'Запустите холодный мотор и послушайте головки блока и цепи.',
                  'Спросите чеки по клапану ОЖ в развале и интервалам масла.',
                  'Проверьте DL501 под полным газом без рывков.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 15 тыс. км и топливный фильтр', cost: '€310–430', ifIgnored: 'Износ распредвалов', damageCost: '€2 200+' },
                  { tier: 'yellow', km: '50–90 тыс. км / 3–6 лет', action: 'Масло и фильтр DL501 ATF', cost: '€420–580', ifIgnored: 'Износ сцепления/клапанов', damageCost: '€2 200+' },
                  { tier: 'orange', km: '90–140 тыс. км / 6–9 лет', action: 'Клапан ОЖ и прокладки развала', cost: '€1 050–1 650', ifIgnored: 'Утечка ОЖ и масла', damageCost: '€3 000+' },
                  { tier: 'orange', km: '140–185 тыс. км / 9–12 лет', action: 'Датчик NOx AdBlue и EGR', cost: '€580–1 100', ifIgnored: 'Блокировка запуска', damageCost: '€1 600+' },
                  { tier: 'red', km: '185–220 тыс. км / 10–14 лет', action: 'Мехатроник DL501', cost: '€1 200–2 000', ifIgnored: 'Ошибка коробки', damageCost: '€3 800+' },
                  { tier: 'red', km: '220–250+ тыс. км / 12–16 лет', action: 'Цепи ГРМ и ревизия валов', cost: '€2 800–4 500', ifIgnored: 'Перескок цепи', damageCost: '€7 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.8, badges: { en: ['Fast DL501 · Check Mechatronic'], de: ['Flottes DL501 · Mechatronik'], ru: ['Быстрый DL501 · Мехатроник'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Updated Facelift MMI'], de: ['Facelift-MMI MIB'], ru: ['Обновлённый MMI'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['Silky V6 · ~64 dB'], de: ['Feiner V6 · ~64 dB'], ru: ['Тихий V6 · ~64 дБ'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 9.4, badges: { en: ['2,000 kg Braked'], de: ['2.000 kg Zuglast'], ru: ['Прицеп 2 000 кг'] } },
          accelerationOvertaking: { score: 9.6, badges: { en: ['5.5s 0–100 km/h'], de: ['5,5s 0–100 km/h'], ru: ['5,5с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['580 Nm V6 Thrust'], de: ['580 Nm V6-Schub'], ru: ['580 Н·м V6'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Torsen quattro Grip'], de: ['Torsen-quattro-Grip'], ru: ['Зацеп Torsen quattro'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['Large V6 Discs'], de: ['Große V6-Bremse'], ru: ['Усиленные тормоза'] } },
          efficiencyFuel: { score: 6.8, badges: { en: ['6.3–7.3 L/100km'], de: ['6,3–7,3 L/100km'], ru: ['6,3–7,3 л/100 км'] } },
          taxInsuranceNorm: { score: 5.9, badges: { en: ['Euro 6 · 3.0L Tax'], de: ['Euro 6 · 3.0L Steuer'], ru: ['Euro 6 · Налог 3.0 л'] } },
          maintenanceRepairCosts: {
            score: 5.8,
            badges: { en: ['Executive V6 Budget'], de: ['Hohes V6-Budget'], ru: ['Высокий бюджет V6'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'DL501 ATF & fuel filter service', de: 'DL501-Öl & Dieselfilter', ru: 'Масло DL501 и топливный фильтр' }, cost: '€520–€680' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 000 км / 6 лет' }, action: { en: 'Coolant & rear diff oil refresh', de: 'Kühlmittel & Diff-Öl wechseln', ru: 'Антифриз и масло редуктора' }, cost: '€260–€380' }
              ],
              critical: [
                { when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' }, action: { en: 'V-valley coolant valve & oil cooler seals', de: 'V-Tal Kühlmittelventil & Ölkühler', ru: 'Клапан ОЖ и прокладки развала' }, cost: '€1,050–€1,650', risk: { en: 'Coolant loss & oil mixing', de: 'Wasser-/Ölverlust', ru: 'Утечка ОЖ и масла' }, damage: '€3,000+' },
                { when: { en: '190,000–240,000 km', de: '190.000–240.000 km', ru: '190–240 тыс. км' }, action: { en: 'Rear timing chain kit', de: 'Hinterer Steuerkettensatz', ru: 'Комплект задних цепей ГРМ' }, cost: '€2,800–€4,500', risk: { en: 'Chain jump & engine damage', de: 'Kettenübersprung', ru: 'Перескок цепи' }, damage: '€7,500+' }
              ]
            }
          },
          depreciationResale: { score: 8.4, badges: { en: ['High Demand V6'], de: ['Stark nachgefragt'], ru: ['Высокий спрос'] } }
        }
      },
      {
        id: '3.0-tdi-313',
        defaultGearboxId: '8-tiptronic',
        gearboxes: [{ id: '8-tiptronic', isDefault: true }],
        buyerFitGroup: 'c7-bitdi',
        dossierGroup: 'c7-chassis',
        fuelType: 'diesel',
        hp: 313,
        drivetrain: 'AWD',
        engineBadge: '3.0 TDI BiTDI quattro • 313 HP',
        engineSubLabel: {
          en: '3.0L V6 Twin-Turbo (11/2011–09/2014) • 8-tiptronic',
          de: '3.0L V6 Biturbo (11/2011–09/2014) • 8-tiptronic',
          ru: '3.0L V6 Битурбо (11/2011–09/2014) • 8-tiptronic'
        },
        originalMsrp: { en: '€60,100 New', de: '60.100 € Neu', ru: '€60 100 новый' },
        estUsedPrice: '€19,900',
        perkLabel: { en: 'ZF 8HP + 650 Nm Twin-Turbo • 5.1s', de: 'ZF 8HP + 650 Nm Biturbo • 5,1 s', ru: 'ZF 8HP + 650 Н·м битурбо • 5,1 с' },
        remarkablePositives: {
          en: [
            'Bulletproof ZF 8HP55 handles 650 Nm effortlessly',
            'Savage 5.1s sprint with twin-turbo immediacy',
            'Strong 2,100 kg towing and Torsen quattro grip',
            'Deep V8-style sound actuator and quiet 64 dB cabin',
            'Strong enthusiast value below facelift BiTDI prices'
          ],
          de: [
            'Extrem robuste ZF 8HP55 verträgt 650 Nm mühelos',
            'Brachiale 5,1 s dank verzögerungsfreiem Biturbo',
            '2.100 kg Zuglast und permanentes Torsen-quattro',
            'Sonorer Klang und sehr ruhige 64-dB-Kabine',
            'Starkes Preis-Leistungs-Verhältnis unter Facelift-BiTDI'
          ],
          ru: [
            'Сверхнадёжная ZF 8HP55 спокойно держит 650 Н·м',
            'Ураганные 5,1 с с мгновенным битурбо-подхватом',
            'Буксировка 2 100 кг и Torsen quattro',
            'Басовитый звук и тихий салон 64 дБ',
            'Выгоднее рестайлингового BiTDI на вторичке'
          ]
        },
        notableNegatives: {
          en: [
            'High-cost twin-turbo & rear V6 timing chains',
            'V-valley oil cooler & injector seal leaks',
            'Euro 5 diesel lacks newer Euro 6 city status',
            'Heavier 7.2–8.4 L/100km in everyday diesel use',
            'Expensive tyres, brakes, tax & insurance'
          ],
          de: [
            'Teurer Biturbo & hintere V6-Steuerketten',
            'Ölkühler- & Injektor-Dichtungen im V-Tal',
            'Euro-5-Diesel ohne Euro-6-Innenstadt-Status',
            'Höherer Verbrauch von 7,2–8,4 L/100km',
            'Teure Reifen, Bremsen, Steuer & Versicherung'
          ],
          ru: [
            'Дорогой ремонт двух турбин и задних цепей V6',
            'Течи теплообменника и форсунок в развале',
            'Дизель Euro 5 без допуска Euro 6',
            'Расход выше обычных TDI: 7,2–8,4 л/100 км',
            'Дорогие шины, тормоза, налог и страховка'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L BiTDI V6 Twin-Turbo (CGQB)', de: '3.0L BiTDI V6 Biturbo (CGQB)', ru: '3.0L BiTDI V6 Битурбо (CGQB)' },
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          driveline: 'AWD · Torsen quattro',
          tractionDiff: { en: 'AWD · Torsen Centre Diff', de: 'Allrad · Torsen-Mittendifferenzial', ru: 'AWD · Межосевой Torsen' },
          towingBraked: '2,100 kg',
          sprint0100: '5.1 s',
          topSpeed: '250 km/h',
          peakTorque: '650 Nm @ 1,450–2,800 rpm',
          passingPunch: { en: 'Brutal 650 Nm Twin-Turbo Wave', de: 'Brachiale 650-Nm-Biturbo-Welle', ru: 'Ураганная тяга 650 Н·м' },
          realWorldFuel: '7.2–8.4 L/100km',
          tankRange: '75 L (~960 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.0,
            badges: { en: ['BiTDI + ZF 8HP'], de: ['BiTDI + ZF 8HP'], ru: ['BiTDI + ZF 8HP'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L BiTDI V6 Twin-Turbo (CGQB)', de: '3.0L BiTDI V6 Biturbo (CGQB)', ru: '3.0L BiTDI V6 Битурбо (CGQB)' } },
                  { k: 'engineCode', v: 'CGQB · 2,967 cc' },
                  { k: 'output', v: { en: '230 kW (313 HP)', de: '230 kW (313 PS)', ru: '230 кВт (313 л.с.)' } }
                ],
                note: { en: 'Upgraded pistons/block with sequential twin turbos and ZF 8HP55 — zero S tronic mechatronic risk.', de: 'Verstärkter Block mit Register-Biturbo und ZF 8HP55 – kein S-tronic-Risiko.', ru: 'Усиленный блок, битурбо и ZF 8HP55 — полностью без рисков робота S tronic.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Original BiTDI Legend — Bulletproof ZF 8HP Meets 650 Nm',
                strengths: ['Replaces DL501 with the remarkably durable ZF 8HP55 torque converter.', 'Reinforced CGQB block delivers 5.1s pace with modest ~7.8 L/100km cruise use.'],
                watchouts: ['Twin-turbo assembly and rear timing chains are high-ticket items at 200k+ km.', 'Refresh ZF 8HP fluid every 80–100k km even though Audi labels it lifetime.'],
                beforeYouBuy: [
                  'Listen dead cold for >3 seconds of rear chain rattle.',
                  'Check for ZF 8HP transmission fluid change receipts around 80k–120k km.',
                  'Inspect V-valley seals and ask for proof of un-modified factory software.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '12–15k km oil & fuel filter service', cost: '€330–€450', ifIgnored: 'Twin-turbo bearing wear', damageCost: '€2,500+' },
                  { tier: 'yellow', km: '50,000–100,000 km / 3–6 yrs', action: 'ZF 8HP fluid pan & filter change', cost: '€520–€680', ifIgnored: 'Valve body wear', damageCost: '€2,400+' },
                  { tier: 'orange', km: '100,000–150,000 km / 6–9 yrs', action: 'EGR cooler & injector seals', cost: '€720–€1,150', ifIgnored: 'Blow-by / limp mode', damageCost: '€2,000+' },
                  { tier: 'orange', km: '150,000–190,000 km / 9–12 yrs', action: 'V-valley oil cooler & coolant seals', cost: '€1,050–€1,650', ifIgnored: 'Oil/coolant leak', damageCost: '€2,800+' },
                  { tier: 'red', km: '190,000–225,000 km / 10–14 yrs', action: 'Twin-turbo actuator / core inspection', cost: '€1,600–€2,900', ifIgnored: 'Boost loss / smoke', damageCost: '€4,500+' },
                  { tier: 'red', km: '225,000–250,000+ km / 12–16 yrs', action: 'Rear timing chain kit (engine-out)', cost: '€3,000–€4,800', ifIgnored: 'Chain jump destroys engine', damageCost: '€8,000+' }
                ]
              },
              de: {
                headline: 'Die erste BiTDI-Legende — ZF 8HP trifft 650 Nm',
                strengths: ['Ersetzt die DL501 durch die extrem haltbare ZF-8HP55-Wandlerautomatik.', 'Verstärkter Block liefert 5,1 s bei fairen ~7,8 L/100km Reisetempo.'],
                watchouts: ['Biturbo-Einheit und hintere Steuerketten sind ab 200 Tkm kostenintensiv.', 'ZF-8HP-Öl trotz „Lifetime“-Angabe alle 80–100 Tkm wechseln.'],
                beforeYouBuy: [
                  'Absolut kalt starten und >3 Sek. Kettenrasseln an der Rückwand abhören.',
                  'Nach ZF-8HP-Getriebeölwechsel zwischen 80 und 120 Tkm fragen.',
                  'V-Tal auf Dichtigkeit prüfen und ungetunte Serienfahrzeuge bevorzugen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '12–15-Tkm-Ölwechsel & Dieselfilter', cost: '330–450 €', ifIgnored: 'Biturbo-Verschleiß', damageCost: '2.500 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km / 3–6 J.', action: 'ZF-8HP-Ölwechsel inkl. Wanne', cost: '520–680 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '100.000–150.000 km / 6–9 J.', action: 'AGR-Kühler & Injektor-Dichtungen', cost: '720–1.150 €', ifIgnored: 'Notlauf / Undichtigkeit', damageCost: '2.000 €+' },
                  { tier: 'orange', km: '150.000–190.000 km / 9–12 J.', action: 'Ölkühler & Dichtungen im V-Tal', cost: '1.050–1.650 €', ifIgnored: 'Starker Öl-/Wasserverlust', damageCost: '2.800 €+' },
                  { tier: 'red', km: '190.000–225.000 km / 10–14 J.', action: 'Biturbo-Steller / Rumpfgruppen prüfen', cost: '1.600–2.900 €', ifIgnored: 'Ladedruckverlust / Rauch', damageCost: '4.500 €+' },
                  { tier: 'red', km: '225.000–250.000+ km / 12–16 J.', action: 'Steuerkettensatz (Motorausbau)', cost: '3.000–4.800 €', ifIgnored: 'Kettenübersprung', damageCost: '8.000 €+' }
                ]
              },
              ru: {
                headline: 'Первый BiTDI — вечная ZF 8HP и 650 Н·м тяги',
                strengths: ['Вместо DL501 стоит сверхнадёжный гидроавтомат ZF 8HP55.', 'Усиленный блок CGQB разгоняет универсал за 5,1 с при ~7,8 л/100 км.'],
                watchouts: ['Битурбо-блок и задние цепи к 200+ тыс. км требуют солидного бюджета.', 'Меняйте масло ZF 8HP каждые 80–100 тыс. км.'],
                beforeYouBuy: [
                  'Послушайте холодный запуск на треск задних цепей дольше 3 секунд.',
                  'Спросите чеки о замене масла в коробке ZF 8HP.',
                  'Осмотрите развал блока и предпочитайте заводскую прошивку.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 12–15 тыс. км и фильтр', cost: '€330–450', ifIgnored: 'Износ подшипников турбин', damageCost: '€2 500+' },
                  { tier: 'yellow', km: '50–100 тыс. км / 3–6 лет', action: 'Масло и поддон-фильтр ZF 8HP', cost: '€520–680', ifIgnored: 'Износ гидроблока', damageCost: '€2 400+' },
                  { tier: 'orange', km: '100–150 тыс. км / 6–9 лет', action: 'Охладитель EGR и шайбы форсунок', cost: '€720–1 150', ifIgnored: 'Аварийный режим', damageCost: '€2 000+' },
                  { tier: 'orange', km: '150–190 тыс. км / 9–12 лет', action: 'Прокладки теплообменника V6', cost: '€1 050–1 650', ifIgnored: 'Течь масла и ОЖ', damageCost: '€2 800+' },
                  { tier: 'red', km: '190–225 тыс. км / 10–14 лет', action: 'Актуаторы / картриджи битурбо', cost: '€1 600–2 900', ifIgnored: 'Потеря наддува', damageCost: '€4 500+' },
                  { tier: 'red', km: '225–250+ тыс. км / 12–16 лет', action: 'Замена задних цепей ГРМ', cost: '€3 000–4 800', ifIgnored: 'Перескок цепи', damageCost: '€8 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['Bulletproof ZF 8HP'], de: ['Robuste ZF 8HP'], ru: ['Эталонная ZF 8HP'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MMI 3G+'], de: ['Ausgereiftes MMI'], ru: ['Надёжный MMI 3G+'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['Deep V6 · ~64 dB'], de: ['Sonorer V6 · ~64 dB'], ru: ['Тихий V6 · ~64 дБ'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 9.4, badges: { en: ['2,100 kg Braked'], de: ['2.100 kg Zuglast'], ru: ['Прицеп 2 100 кг'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['5.1s 0–100 km/h'], de: ['5,1s 0–100 km/h'], ru: ['5,1с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['650 Nm BiTDI Wave'], de: ['650 Nm Biturbo'], ru: ['650 Н·м битурбо'] } },
          handlingAgility: { score: 7.8, badges: { en: ['Torsen quattro Grip'], de: ['Torsen-quattro-Grip'], ru: ['Зацеп Torsen quattro'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['BiTDI 356mm Discs'], de: ['356-mm-Sportbremse'], ru: ['Тормоза 356 мм'] } },
          efficiencyFuel: { score: 5.8, badges: { en: ['7.2–8.4 L/100km'], de: ['7,2–8,4 L/100km'], ru: ['7,2–8,4 л/100 км'] } },
          taxInsuranceNorm: { score: 5.1, badges: { en: ['Euro 5 · High Cost'], de: ['Euro 5 · Teuer'], ru: ['Euro 5 · Высокий налог'] } },
          maintenanceRepairCosts: {
            score: 6.4,
            badges: { en: ['Flagship BiTDI Care'], de: ['BiTDI-Budget nötig'], ru: ['Бюджет BiTDI'] },
            repairGuide: {
              routine: [
                { when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' }, action: { en: 'ZF 8HP oil pan filter & fluid change', de: 'ZF-8HP-Getriebeölwechsel inkl. Wanne', ru: 'Масло и поддон ZF 8HP' }, cost: '€520–€680' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Fuel filter & rear diff oil check', de: 'Dieselfilter & Diff-Öl prüfen', ru: 'Топливный фильтр и редуктор' }, cost: '€240–€360' }
              ],
              critical: [
                { when: { en: '150,000–200,000 km', de: '150.000–200.000 km', ru: '150–200 тыс. км' }, action: { en: 'V-valley oil cooler & coolant seals', de: 'Ölkühler & Dichtungen im V-Tal', ru: 'Теплообменник в развале' }, cost: '€1,050–€1,650', risk: { en: 'Oil/coolant leak', de: 'Öl-/Wasserverlust', ru: 'Течь масла/ОЖ' }, damage: '€2,800+' },
                { when: { en: '200,000–250,000 km', de: '200.000–250.000 km', ru: '200–250 тыс. км' }, action: { en: 'Rear timing chain kit (engine-out)', de: 'Hinterer Steuerkettensatz', ru: 'Задние цепи ГРМ' }, cost: '€3,000–€4,800', risk: { en: 'Chain jump destroys engine', de: 'Kettenübersprung', ru: 'Перескок цепи' }, damage: '€8,000+' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Cult BiTDI Demand'], de: ['Sehr gesucht'], ru: ['Культовый спрос'] } }
        }
      },
      {
        id: '3.0-tdi-320',
        defaultGearboxId: '8-tiptronic',
        gearboxes: [{ id: '8-tiptronic', isDefault: true }],
        buyerFitGroup: 'c7-bitdi',
        dossierGroup: 'c7-chassis',
        fuelType: 'diesel',
        hp: 320,
        drivetrain: 'AWD',
        engineBadge: '3.0 TDI BiTDI quattro • 320 HP',
        engineSubLabel: {
          en: '3.0L V6 Twin-Turbo Euro 6 (09/2014–05/2018) • 8-tiptronic',
          de: '3.0L V6 Biturbo Euro 6 (09/2014–05/2018) • 8-tiptronic',
          ru: '3.0L V6 Битурбо Euro 6 (09/2014–05/2018) • 8-tiptronic'
        },
        originalMsrp: { en: '€62,900 New', de: '62.900 € Neu', ru: '€62 900 новый' },
        estUsedPrice: '€26,400',
        perkLabel: { en: 'Peak Daily C7 • Euro 6 BiTDI + ZF 8HP', de: 'Bester Top-C7 • Euro 6 BiTDI + ZF 8HP', ru: 'Лучший топ-C7 • Euro 6 BiTDI + ZF 8HP' },
        remarkablePositives: {
          en: [
            'Bulletproof ZF 8HP55 handles 650 Nm effortlessly',
            'Blistering 5.0s sprint with Euro 6 compliance',
            'Strong 2,100 kg towing and Torsen quattro grip',
            'Reasonable 6.9–8.0 L/100km in everyday economy',
            'Blue-chip resale value across Germany & Europe'
          ],
          de: [
            'Extrem robuste ZF 8HP55 mit 650 Nm souverän',
            'Brachiale 5,0 s auf 100 km/h und Euro 6',
            '2.100 kg Zuglast und permanentes Torsen-quattro',
            'Faire 6,9–8,0 L/100km bei dieser Leistung',
            'Top-Restwert und riesige Fan-Nachfrage'
          ],
          ru: [
            'Вечный автомат ZF 8HP55 спокойно держит 650 Н·м',
            'Ураганные 5,0 с до 100 км/ч и Euro 6',
            'Буксировка 2 100 кг и Torsen quattro',
            'Отличные 6,9–8,0 л/100 км для такой мощности',
            'Очень крепкая цена и высокий спрос в Европе'
          ]
        },
        notableNegatives: {
          en: [
            'High entry prices for clean low-km examples',
            'AdBlue NOx sensor & injector upkeep with age',
            'Expensive twin-turbo & rear V6 timing chains',
            'V-valley oil/coolant valve repairs add cost',
            'Higher tax, insurance, tyres & 356mm brakes'
          ],
          de: [
            'Hohe Gebrauchtwagenpreise für gute Exemplare',
            'AdBlue-NOx-Sensoren altern über die Jahre',
            'Teurer Biturbo & hintere V6-Steuerketten',
            'Dichtungsarbeiten im V-Tal sind kostspielig',
            'Teure Steuer, Versicherung & 356-mm-Bremsen'
          ],
          ru: [
            'Высокие цены на ухоженные экземпляры',
            'Датчики NOx в AdBlue с возрастом',
            'Дорогой ремонт двух турбин и задних цепей',
            'Трудоёмкий ремонт уплотнений в развале V6',
            'Дорогие налоги, страховка и тормоза 356 мм'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L BiTDI V6 Twin-Turbo (CVUA)', de: '3.0L BiTDI V6 Biturbo (CVUA)', ru: '3.0L BiTDI V6 Битурбо (CVUA)' },
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          driveline: 'AWD · Torsen quattro',
          tractionDiff: { en: 'AWD · Torsen Centre Diff', de: 'Allrad · Torsen-Mittendifferenzial', ru: 'AWD · Межосевой Torsen' },
          towingBraked: '2,100 kg',
          sprint0100: '5.0 s',
          topSpeed: '250 km/h',
          peakTorque: '650 Nm @ 1,400–2,800 rpm',
          passingPunch: { en: 'Relentless 650 Nm Twin-Turbo', de: 'Unerbittlicher 650-Nm-Biturbo', ru: 'Безудержная тяга 650 Н·м' },
          realWorldFuel: '6.9–8.0 L/100km',
          tankRange: '73 L (~980 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.2,
            badges: { en: ['Euro 6 BiTDI + ZF 8HP'], de: ['Euro-6-BiTDI + 8HP'], ru: ['Euro 6 BiTDI + 8HP'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L BiTDI V6 Twin-Turbo (CVUA)', de: '3.0L BiTDI V6 Biturbo (CVUA)', ru: '3.0L BiTDI V6 Битурбо (CVUA)' } },
                  { k: 'engineCode', v: 'CVUA · 2,967 cc' },
                  { k: 'output', v: { en: '235 kW (320 HP)', de: '235 kW (320 PS)', ru: '235 кВт (320 л.с.)' } }
                ],
                note: { en: 'Facelift Euro 6 BiTDI combining 5.0s pace, 650 Nm pull, and the bulletproof ZF 8HP torque converter.', de: 'Facelift-Euro-6-BiTDI mit 5,0 s, 650 Nm und extrem haltbarer ZF-8HP-Automatik.', ru: 'Рестайлинговый Euro 6 BiTDI: 5,0 с, 650 Н·м и сверхнадёжная коробка ZF 8HP.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'The Ultimate Executive Estate — Euro 6 BiTDI & ZF 8HP',
                strengths: ['Arguably the finest non-S/RS engine-gearbox pairing Audi built in the 2010s.', 'Zero DL501 mechatronic anxiety thanks to the heavy-duty ZF 8HP55.'],
                watchouts: ['Budget for AdBlue NOx sensors, V-valley coolant seals, and regular 8HP oil changes.', 'Avoid heavily remapped cars that cook twin turbos and DPFs early.'],
                beforeYouBuy: [
                  'Listen dead cold for rear chain rattle and inspect V-valley for pink crust.',
                  'Verify ZF 8HP transmission fluid change history around 80k–120k km.',
                  'Confirm factory stock exhaust/ECU and clean AdBlue readiness.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '12–15k km oil & fuel filter service', cost: '€330–€450', ifIgnored: 'Twin-turbo bearing wear', damageCost: '€2,500+' },
                  { tier: 'yellow', km: '50,000–100,000 km / 3–6 yrs', action: 'ZF 8HP fluid pan & filter change', cost: '€520–€680', ifIgnored: 'Valve body wear', damageCost: '€2,400+' },
                  { tier: 'orange', km: '100,000–150,000 km / 6–9 yrs', action: 'V-valley coolant valve & AdBlue NOx sensor', cost: '€1,100–€1,750', ifIgnored: 'Coolant loss / start lock', damageCost: '€3,000+' },
                  { tier: 'orange', km: '150,000–190,000 km / 9–12 yrs', action: 'Front alu arms & 356mm brake discs', cost: '€1,150–€1,750', ifIgnored: 'Tyre wear & vibration', damageCost: '€2,200+' },
                  { tier: 'red', km: '190,000–225,000 km / 10–14 yrs', action: 'Twin-turbo actuators & EGR cooler', cost: '€1,650–€2,950', ifIgnored: 'Boost loss / smoke', damageCost: '€4,600+' },
                  { tier: 'red', km: '225,000–250,000+ km / 12–16 yrs', action: 'Rear timing chain kit (engine-out)', cost: '€3,000–€4,800', ifIgnored: 'Chain jump destroys engine', damageCost: '€8,000+' }
                ]
              },
              de: {
                headline: 'Der beste Serien-C7 — Euro-6-BiTDI mit ZF 8HP',
                strengths: ['Eines der stärksten Motor-Getriebe-Pakete der gesamten Audi-C7-Ära.', 'Kein DL501-Mechatronik-Risiko dank extrem robuster ZF 8HP55.'],
                watchouts: ['AdBlue-NOx-Sensoren, V-Tal-Dichtungen und ZF-Ölwechsel einplanen.', 'Finger weg von stark getunten Fahrzeugen (Lader & DPF leiden).'],
                beforeYouBuy: [
                  'Kaltstart auf Kettenrasseln abhören und V-Tal auf Kühlmittelspuren prüfen.',
                  'Nach ZF-8HP-Getriebeölwechsel zwischen 80 und 120 Tkm fragen.',
                  'Serienmäßige Software und fehlerfreies AdBlue-System prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '12–15-Tkm-Ölwechsel & Dieselfilter', cost: '330–450 €', ifIgnored: 'Biturbo-Verschleiß', damageCost: '2.500 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km / 3–6 J.', action: 'ZF-8HP-Ölwechsel inkl. Wanne', cost: '520–680 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '100.000–150.000 km / 6–9 J.', action: 'V-Tal Kühlmittelventil & NOx-Sensor', cost: '1.100–1.750 €', ifIgnored: 'Wasserverlust / Start-Sperre', damageCost: '3.000 €+' },
                  { tier: 'orange', km: '150.000–190.000 km / 9–12 J.', action: 'Alu-Querlenker & 356-mm-Bremsen', cost: '1.150–1.750 €', ifIgnored: 'Vibrationen / Reifenverschleiß', damageCost: '2.200 €+' },
                  { tier: 'red', km: '190.000–225.000 km / 10–14 J.', action: 'Biturbo-Steller & AGR-Kühler', cost: '1.650–2.950 €', ifIgnored: 'Ladedruckverlust / Rauch', damageCost: '4.600 €+' },
                  { tier: 'red', km: '225.000–250.000+ km / 12–16 J.', action: 'Steuerkettensatz (Motorausbau)', cost: '3.000–4.800 €', ifIgnored: 'Kettenübersprung', damageCost: '8.000 €+' }
                ]
              },
              ru: {
                headline: 'Эталонный A6 C7 — Euro 6 BiTDI и автомат ZF 8HP',
                strengths: ['Одна из лучших связок мотор-коробка во всей линейке Audi 2010-х.', 'Полностью без рисков робота DL501 благодаря ZF 8HP55.'],
                watchouts: ['Закладывайте бюджет на датчики NOx, развал V6 и масло ZF 8HP.', 'Избегайте агрессивного чип-тюнинга (страдают турбины и DPF).'],
                beforeYouBuy: [
                  'Послушайте холодный запуск на цепи и проверьте развал на следы ОЖ.',
                  'Спросите чеки о замене масла в коробке ZF 8HP.',
                  'Проверьте заводскую прошивку и отсутствие ошибок AdBlue.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 12–15 тыс. км и фильтр', cost: '€330–450', ifIgnored: 'Износ турбин', damageCost: '€2 500+' },
                  { tier: 'yellow', km: '50–100 тыс. км / 3–6 лет', action: 'Масло и поддон-фильтр ZF 8HP', cost: '€520–680', ifIgnored: 'Износ гидроблока', damageCost: '€2 400+' },
                  { tier: 'orange', km: '100–150 тыс. км / 6–9 лет', action: 'Клапан ОЖ в развале и NOx-датчик', cost: '€1 100–1 750', ifIgnored: 'Утечка / блокировка запуска', damageCost: '€3 000+' },
                  { tier: 'orange', km: '150–190 тыс. км / 9–12 лет', action: 'Рычаги и тормоза 356 мм', cost: '€1 150–1 750', ifIgnored: 'Биение и износ шин', damageCost: '€2 200+' },
                  { tier: 'red', km: '190–225 тыс. км / 10–14 лет', action: 'Актуаторы битурбо и охладитель EGR', cost: '€1 650–2 950', ifIgnored: 'Потеря тяги / дым', damageCost: '€4 600+' },
                  { tier: 'red', km: '225–250+ тыс. км / 12–16 лет', action: 'Замена задних цепей ГРМ', cost: '€3 000–4 800', ifIgnored: 'Перескок цепи', damageCost: '€8 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['Bulletproof ZF 8HP'], de: ['Robuste ZF 8HP'], ru: ['Эталонная ZF 8HP'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Updated Facelift MMI'], de: ['Facelift-MMI MIB'], ru: ['Обновлённый MMI'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['Deep V6 · ~64 dB'], de: ['Sonorer V6 · ~64 dB'], ru: ['Тихий V6 · ~64 дБ'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Executive Finish'], de: ['Oberklasse-Finish'], ru: ['Отделка премиум'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 9.4, badges: { en: ['2,100 kg Braked'], de: ['2.100 kg Zuglast'], ru: ['Прицеп 2 100 кг'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['5.0s 0–100 km/h'], de: ['5,0s 0–100 km/h'], ru: ['5,0с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['650 Nm BiTDI Wave'], de: ['650 Nm Biturbo'], ru: ['650 Н·м битурбо'] } },
          handlingAgility: { score: 7.8, badges: { en: ['Torsen quattro Grip'], de: ['Torsen-quattro-Grip'], ru: ['Зацеп Torsen quattro'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['BiTDI 356mm Discs'], de: ['356-mm-Sportbremse'], ru: ['Тормоза 356 мм'] } },
          efficiencyFuel: { score: 6.1, badges: { en: ['6.9–8.0 L/100km'], de: ['6,9–8,0 L/100km'], ru: ['6,9–8,0 л/100 км'] } },
          taxInsuranceNorm: { score: 5.3, badges: { en: ['Euro 6 · High Cost'], de: ['Euro 6 · Teuer'], ru: ['Euro 6 · Высокий налог'] } },
          maintenanceRepairCosts: {
            score: 6.5,
            badges: { en: ['Flagship BiTDI Care'], de: ['BiTDI-Budget nötig'], ru: ['Бюджет BiTDI'] },
            repairGuide: {
              routine: [
                { when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' }, action: { en: 'ZF 8HP oil pan filter & fluid change', de: 'ZF-8HP-Getriebeölwechsel inkl. Wanne', ru: 'Масло и поддон ZF 8HP' }, cost: '€520–€680' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Fuel filter & rear diff oil check', de: 'Dieselfilter & Diff-Öl prüfen', ru: 'Топливный фильтр и редуктор' }, cost: '€240–€360' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'V-valley coolant valve & AdBlue NOx sensor', de: 'V-Tal Kühlmittelventil & NOx-Sensor', ru: 'Клапан ОЖ и датчик NOx' }, cost: '€1,100–€1,750', risk: { en: 'Coolant loss / start lock', de: 'Wasserverlust / Start-Sperre', ru: 'Утечка / блокировка запуска' }, damage: '€3,000+' },
                { when: { en: '200,000–250,000 km', de: '200.000–250.000 km', ru: '200–250 тыс. км' }, action: { en: 'Rear timing chain kit (engine-out)', de: 'Hinterer Steuerkettensatz', ru: 'Задние цепи ГРМ' }, cost: '€3,000–€4,800', risk: { en: 'Chain jump destroys engine', de: 'Kettenübersprung', ru: 'Перескок цепи' }, damage: '€8,000+' }
              ]
            }
          },
          depreciationResale: { score: 8.6, badges: { en: ['Blue-Chip C7 Value'], de: ['Top-Wertstabilität'], ru: ['Лучшая ликвидность'] } }
        }
      },
      {
        id: '3.0-tdi-326',
        defaultGearboxId: '8-tiptronic',
        gearboxes: [{ id: '8-tiptronic', isDefault: true }],
        buyerFitGroup: 'c7-bitdi',
        dossierGroup: 'c7-chassis',
        fuelType: 'diesel',
        hp: 326,
        drivetrain: 'AWD',
        engineBadge: '3.0 TDI competition • 326 HP',
        engineSubLabel: {
          en: '3.0L V6 Twin-Turbo Euro 6 (09/2014–05/2018) • 8-tiptronic',
          de: '3.0L V6 Biturbo Euro 6 (09/2014–05/2018) • 8-tiptronic',
          ru: '3.0L V6 Битурбо Euro 6 (09/2014–05/2018) • 8-tiptronic'
        },
        originalMsrp: { en: '€69,500 New', de: '69.500 € Neu', ru: '€69 500 новый' },
        estUsedPrice: '€29,800',
        perkLabel: { en: 'Limited competition Edition • 346 HP Overboost', de: 'Sondermodell competition • 346 PS Boost', ru: 'Лимитка competition • 346 л.с. буст' },
        remarkablePositives: {
          en: [
            'Limited edition with 346 HP overboost & 4.9s sprint',
            'Bulletproof ZF 8HP55 + standard sport differential',
            'Exclusive S-sport seats, red calipers & black optics',
            'Euro 6 compliance with 2,100 kg towing rating',
            'Strongest collector residual value of any non-S6 C7'
          ],
          de: [
            'Sondermodell mit 346 PS Overboost & 4,9 s Sprint',
            'ZF 8HP55 plus serienmäßiges Sportdifferenzial',
            'S-Sportsitze, rote Sättel & Optikpaket Schwarz',
            'Euro 6 und souveräne 2.100 kg Anhängelast',
            'Höchster Sammler-Werterhalt aller Serien-C7'
          ],
          ru: [
            'Лимитка с бустом 346 л.с. и разгоном 4,9 с',
            'Вечная ZF 8HP55 и спортдифференциал в базе',
            'Сиденья S-sport, красные суппорты и чёрный пакет',
            'Euro 6 и буксировка прицепа до 2 100 кг',
            'Максимальная коллекционная цена до S6'
          ]
        },
        notableNegatives: {
          en: [
            'Steepest used prices in the standard C7 range',
            'Firm lowered sport suspension on 20-inch wheels',
            'AdBlue NOx sensor & V-valley seal maintenance',
            'Expensive twin-turbo & rear V6 timing chains',
            'Highest tax, insurance & 356mm brake upkeep'
          ],
          de: [
            'Höchste Marktpreise aller Serien-A6-C7',
            'Straffes Sportfahrwerk auf 20-Zoll-Rädern',
            'AdBlue-NOx-Sensoren & V-Tal-Dichtungen',
            'Teurer Biturbo & hintere V6-Steuerketten',
            'Teuerste Steuer, Versicherung & 356-mm-Bremse'
          ],
          ru: [
            'Самые высокие цены среди обычных A6 C7',
            'Жёсткая спортподвеска на 20-дюймовых колёсах',
            'Обслуживание NOx-датчиков и развала блока',
            'Дорогой ремонт битурбо и задних цепей',
            'Максимальный налог, страховка и тормоза'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L BiTDI V6 Twin-Turbo (CVUB)', de: '3.0L BiTDI V6 Biturbo (CVUB)', ru: '3.0L BiTDI V6 Битурбо (CVUB)' },
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          driveline: 'AWD · Torsen + Sport Diff',
          tractionDiff: { en: 'AWD · Torsen + Active Sport Diff', de: 'Allrad · Torsen + Sportdifferenzial', ru: 'AWD · Torsen + Спортдифференциал' },
          towingBraked: '2,100 kg',
          sprint0100: '4.9 s',
          topSpeed: '250 km/h',
          peakTorque: '650 Nm @ 1,400–2,800 rpm',
          passingPunch: { en: '346 HP Overboost Rocket', de: '346-PS-Overboost-Schub', ru: '346 л.с. овербуст' },
          realWorldFuel: '7.1–8.2 L/100km',
          tankRange: '73 L (~950 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.2,
            badges: { en: ['competition + ZF 8HP'], de: ['competition + ZF 8HP'], ru: ['competition + ZF 8HP'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L BiTDI V6 Twin-Turbo (CVUB)', de: '3.0L BiTDI V6 Biturbo (CVUB)', ru: '3.0L BiTDI V6 Битурбо (CVUB)' } },
                  { k: 'engineCode', v: 'CVUB · 2,967 cc' },
                  { k: 'output', v: { en: '240 kW (326 HP · 346 Overboost)', de: '240 kW (326 PS · 346 Overboost)', ru: '240 кВт (326 л.с. · 346 буст)' } }
                ],
                note: { en: '25 Jahre TDI anniversary edition combining BiTDI CVUB (346 HP overboost), ZF 8HP, and active sport differential.', de: 'Jubiläumsmodell „25 Jahre TDI“ mit 346 PS Overboost, ZF 8HP und Sportdifferenzial.', ru: 'Юбилейная версия 25 Jahre TDI: буст 346 л.с., ZF 8HP и активный спортдифференциал.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Collector competition Edition — 346 HP Overboost & Sport Diff',
                strengths: ['4.9s 0–100 km/h with active rear sport differential and bulletproof ZF 8HP55.', 'Exclusive factory spec holds resale value far better than standard trims.'],
                watchouts: ['Lowered sport suspension and 20-inch wheels ride firmer than Business trim.', 'Same high-ticket BiTDI V-valley, NOx sensor, and rear chain upkeep as 320 HP.'],
                beforeYouBuy: [
                  'Confirm genuine competition VIN/equipment (S-sport seats, red calipers, sport diff).',
                  'Verify ZF 8HP fluid service and sport-differential oil change history.',
                  'Check 20-inch rims and lowered suspension arms for curb/pothole wear.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '12–15k km oil & fuel filter service', cost: '€330–€450', ifIgnored: 'Twin-turbo bearing wear', damageCost: '€2,500+' },
                  { tier: 'yellow', km: '50,000–100,000 km / 3–6 yrs', action: 'ZF 8HP fluid pan & sport-diff service', cost: '€640–€820', ifIgnored: 'Clutch/diff wear', damageCost: '€2,800+' },
                  { tier: 'orange', km: '100,000–150,000 km / 6–9 yrs', action: 'V-valley coolant valve & AdBlue NOx sensor', cost: '€1,100–€1,750', ifIgnored: 'Coolant loss / start lock', damageCost: '€3,000+' },
                  { tier: 'orange', km: '150,000–190,000 km / 9–12 yrs', action: 'Front alu arms & 356mm brake discs', cost: '€1,150–€1,750', ifIgnored: 'Tyre wear & vibration', damageCost: '€2,200+' },
                  { tier: 'red', km: '190,000–225,000 km / 10–14 yrs', action: 'Twin-turbo actuators & EGR cooler', cost: '€1,650–€2,950', ifIgnored: 'Boost loss / smoke', damageCost: '€4,600+' },
                  { tier: 'red', km: '225,000–250,000+ km / 12–16 yrs', action: 'Rear timing chain kit (engine-out)', cost: '€3,000–€4,800', ifIgnored: 'Chain jump destroys engine', damageCost: '€8,000+' }
                ]
              },
              de: {
                headline: 'Sammlerstück competition — 346 PS Overboost & Sportdiff',
                strengths: ['4,9 s auf 100 km/h mit aktivem Sportdifferenzial und robuster ZF 8HP55.', 'Exklusive Werksausstattung sichert überdurchschnittlichen Werterhalt.'],
                watchouts: ['Tiefergelegtes Sportfahrwerk auf 20-Zoll-Rädern ist spürbar straffer als Business.', 'Identische BiTDI-Wartungskosten (V-Tal, NOx, Ketten) wie beim 320 PS.'],
                beforeYouBuy: [
                  'Echtheit der competition-Ausstattung prüfen (S-Sportsitze, rote Sättel, Sportdiff).',
                  'ZF-8HP-Ölwechsel und Sportdifferenzial-Service im Scheckheft prüfen.',
                  '20-Zoll-Felgen und Querlenker auf Schlagloch-Schäden kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: '12–15-Tkm-Ölwechsel & Dieselfilter', cost: '330–450 €', ifIgnored: 'Biturbo-Verschleiß', damageCost: '2.500 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km / 3–6 J.', action: 'ZF-8HP- & Sportdifferenzial-Service', cost: '640–820 €', ifIgnored: 'Diff-/Getriebeverschleiß', damageCost: '2.800 €+' },
                  { tier: 'orange', km: '100.000–150.000 km / 6–9 J.', action: 'V-Tal Kühlmittelventil & NOx-Sensor', cost: '1.100–1.750 €', ifIgnored: 'Wasserverlust / Start-Sperre', damageCost: '3.000 €+' },
                  { tier: 'orange', km: '150.000–190.000 km / 9–12 J.', action: 'Alu-Querlenker & 356-mm-Bremsen', cost: '1.150–1.750 €', ifIgnored: 'Vibrationen / Reifenverschleiß', damageCost: '2.200 €+' },
                  { tier: 'red', km: '190.000–225.000 km / 10–14 J.', action: 'Biturbo-Steller & AGR-Kühler', cost: '1.650–2.950 €', ifIgnored: 'Ladedruckverlust / Rauch', damageCost: '4.600 €+' },
                  { tier: 'red', km: '225.000–250.000+ km / 12–16 J.', action: 'Steuerkettensatz (Motorausbau)', cost: '3.000–4.800 €', ifIgnored: 'Kettenübersprung', damageCost: '8.000 €+' }
                ]
              },
              ru: {
                headline: 'Коллекционный competition — 346 л.с. и спортдифференциал',
                strengths: ['4,9 с до 100 км/ч, активный задний спортдифф и вечная ZF 8HP55.', 'Редкая заводская версия держит цену лучше всех обычных C7.'],
                watchouts: ['Заниженная спортподвеска на 20" дисках жёстче комплектации Business.', 'Затраты на NOx, развал блока и цепи аналогичны 320 л.с.'],
                beforeYouBuy: [
                  'Проверьте подлинность версии competition (сиденья S-sport, красные суппорты, спортдифф).',
                  'Уточните замену масла в ZF 8HP и заднем спортдифференциале.',
                  'Осмотрите 20-дюймовые диски и передние рычаги.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 12–15 тыс. км и фильтр', cost: '€330–450', ifIgnored: 'Износ турбин', damageCost: '€2 500+' },
                  { tier: 'yellow', km: '50–100 тыс. км / 3–6 лет', action: 'Масло ZF 8HP и спортдифференциала', cost: '€640–820', ifIgnored: 'Износ дифференциала/КПП', damageCost: '€2 800+' },
                  { tier: 'orange', km: '100–150 тыс. км / 6–9 лет', action: 'Клапан ОЖ в развале и NOx-датчик', cost: '€1 100–1 750', ifIgnored: 'Утечка / блокировка запуска', damageCost: '€3 000+' },
                  { tier: 'orange', km: '150–190 тыс. км / 9–12 лет', action: 'Рычаги и тормоза 356 мм', cost: '€1 150–1 750', ifIgnored: 'Биение и износ шин', damageCost: '€2 200+' },
                  { tier: 'red', km: '190–225 тыс. км / 10–14 лет', action: 'Актуаторы битурбо и охладитель EGR', cost: '€1 650–2 950', ifIgnored: 'Потеря тяги / дым', damageCost: '€4 600+' },
                  { tier: 'red', km: '225–250+ тыс. км / 12–16 лет', action: 'Замена задних цепей ГРМ', cost: '€3 000–4 800', ifIgnored: 'Перескок цепи', damageCost: '€8 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['Bulletproof ZF 8HP'], de: ['Robuste ZF 8HP'], ru: ['Эталонная ZF 8HP'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Alu-Steel Hybrid'], de: ['Alu-Stahl-Hybrid'], ru: ['Кузов сталь-алюминий'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Updated Facelift MMI'], de: ['Facelift-MMI MIB'], ru: ['Обновлённый MMI'] } },
          rideNoiseComfort: { score: 8.2, badges: { en: ['Firm Sport Setup'], de: ['Straffes Sportfahrwerk'], ru: ['Собранный спортход'] } },
          interiorQualityFeatures: { score: 8.9, badges: { en: ['S-Sport Cabin'], de: ['S-Sport-Interieur'], ru: ['Салон S-sport'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.9m Turning'], de: ['11,9m Wendekreis'], ru: ['Разворот 11,9м'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 8.3, badges: { en: ['2.91m Wheelbase'], de: ['2,91m Radstand'], ru: ['База 2,91 м'] } },
          interiorBootSpace: { score: 8.9, badges: { en: ['565/1,680L Avant'], de: ['565/1.680L Avant'], ru: ['565/1 680 л Avant'] } },
          payloadTowing: { score: 9.4, badges: { en: ['2,100 kg Braked'], de: ['2.100 kg Zuglast'], ru: ['Прицеп 2 100 кг'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['4.9s 0–100 km/h'], de: ['4,9s 0–100 km/h'], ru: ['4,9с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['346 HP Overboost'], de: ['346 PS Overboost'], ru: ['346 л.с. буст'] } },
          handlingAgility: { score: 8.3, badges: { en: ['Active Sport Diff'], de: ['Aktives Sportdiff'], ru: ['Активный спортдифф'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['356mm Red Calipers'], de: ['356-mm-Sportbremse'], ru: ['Тормоза 356 мм'] } },
          efficiencyFuel: { score: 6.0, badges: { en: ['7.1–8.2 L/100km'], de: ['7,1–8,2 L/100km'], ru: ['7,1–8,2 л/100 км'] } },
          taxInsuranceNorm: { score: 5.0, badges: { en: ['Euro 6 · Top Bracket'], de: ['Euro 6 · Teuerste Stufe'], ru: ['Euro 6 · Топ-налог'] } },
          maintenanceRepairCosts: {
            score: 6.5,
            badges: { en: ['competition Upkeep'], de: ['Hohes Pflegebudget'], ru: ['Бюджет competition'] },
            repairGuide: {
              routine: [
                { when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' }, action: { en: 'ZF 8HP fluid pan & active sport-diff oil', de: 'ZF-8HP- & Sportdifferenzial-Ölservice', ru: 'Масло ZF 8HP и спортдифференциала' }, cost: '€640–€820' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Fuel filter & brake fluid service', de: 'Dieselfilter & Bremsflüssigkeit', ru: 'Топливный фильтр и тормозная жидкость' }, cost: '€240–€350' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'V-valley coolant valve & AdBlue NOx sensor', de: 'V-Tal Kühlmittelventil & NOx-Sensor', ru: 'Клапан ОЖ и датчик NOx' }, cost: '€1,100–€1,750', risk: { en: 'Coolant loss / start lock', de: 'Wasserverlust / Start-Sperre', ru: 'Утечка / блокировка запуска' }, damage: '€3,000+' },
                { when: { en: '200,000–250,000 km', de: '200.000–250.000 km', ru: '200–250 тыс. км' }, action: { en: 'Rear timing chain kit (engine-out)', de: 'Hinterer Steuerkettensatz', ru: 'Задние цепи ГРМ' }, cost: '€3,000–€4,800', risk: { en: 'Chain jump destroys engine', de: 'Kettenübersprung', ru: 'Перескок цепи' }, damage: '€8,000+' }
              ]
            }
          },
          depreciationResale: { score: 8.6, badges: { en: ['Collector C7 Peak'], de: ['Sammler-Wertstabilität'], ru: ['Коллекционный спрос'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Florettsilber Metallic', code: 'L5 / LZ7G', hex: '#c8ccd0', glow: 'rgba(200, 204, 208, 0.2)', isDefault: true },
    { name: 'Gletscherweiß Metallic', code: '2Y / LS9R', hex: '#e9ecef', glow: 'rgba(233, 236, 239, 0.18)' },
    { name: 'Ibisweiß', code: 'T9 / LY9C', hex: '#f4f6f9', glow: 'rgba(244, 246, 249, 0.16)' },
    { name: 'Mythosschwarz Metallic', code: '0E / LY9T', hex: '#14171d', glow: 'rgba(65, 76, 92, 0.18)' },
    { name: 'Daytonagrau Perleffekt', code: '6Y / LZ7S', hex: '#555b62', glow: 'rgba(85, 91, 98, 0.2)' },
    { name: 'Tornadograu Metallic', code: 'Q2 / LX7R', hex: '#868d94', glow: 'rgba(134, 141, 148, 0.18)' },
    { name: 'Mondscheinblau Metallic', code: 'W1 / LX5R', hex: '#1a2f4a', glow: 'rgba(26, 47, 74, 0.22)' },
    { name: 'Oolonggrau Metallic', code: '4N / LX7S', hex: '#464a4f', glow: 'rgba(70, 74, 79, 0.18)' },
    { name: 'Matadorrot Metallic', code: 'T7 / LY3S', hex: '#8b232a', glow: 'rgba(139, 35, 42, 0.22)' }
  ],
  engineDates: {
    '2.0-tfsi-180': '03/2011–09/2014',
    '1.8-tfsi-190': '09/2014–05/2018',
    '2.8-fsi-204': '03/2011–09/2014',
    '2.0-tfsi-252': '09/2014–05/2018',
    '3.0-tfsi-310': '03/2011–09/2014',
    '3.0-tfsi-333': '09/2014–05/2018',
    '2.0-tdi-136': '01/2012–09/2014',
    '2.0-tdi-150': '09/2014–05/2018',
    '2.0-tdi-177': '03/2011–09/2014',
    '2.0-tdi-190': '09/2014–05/2018',
    '3.0-tdi-204': '03/2011–09/2014',
    '3.0-tdi-218': '09/2014–05/2018',
    '3.0-tdi-245': '03/2011–09/2014',
    '3.0-tdi-272': '09/2014–05/2018',
    '3.0-tdi-313': '11/2011–09/2014',
    '3.0-tdi-320': '09/2014–05/2018',
    '3.0-tdi-326': '09/2014–05/2018'
  },
  inDepth: {
    defaultEngineId: '2.0-tdi-190',
    defaultGroupKey: 'c7-diesel-4',
    verdict: {
      en: 'The **Audi A6 (C7 / 4G)** remains one of the most refined executive estates and sedans of its era, combining an **aluminum-steel hybrid body**, class-leading cabin craftsmanship, and whisper-quiet highway poise. The **2014–2018 facelift** transformed the lineup with cleaner Euro 6 powertrains, crisper Matrix/LED lighting, and the vastly improved **DL382 7-speed S tronic** replacing the earlier multitronic CVT.\n\nFor most European buyers, the **2.0 TDI ultra (190 HP) Business Avant** hits the absolute sweet spot of real-world economy, Euro 6 usability, and 400 Nm pace. Drivers seeking V6 authority should budget carefully for **rear timing chains, V-valley coolant seals, and DL501 mechatronics** — or step directly up to the **BiTDI paired with the bulletproof ZF 8HP55**. On petrol power, the **1.8 TFSI (190 HP)** and **3.0 TFSI CREC (333 HP)** stand out as the cleanest long-term picks.',
      de: 'Der **Audi A6 (C7 / 4G)** zählt bis heute zu den souveränsten Vertretern der oberen Mittelklasse. Seine **Alu-Stahl-Hybridkarosserie**, herausragende Innenraumqualität und flüsterleise Autobahn-Laufkultur setzen selbst Jahre nach Produktionsende Maßstäbe. Das **Facelift (2014–2018)** brachte den entscheidenden Sprung: saubere Euro-6-Motoren, moderne LED-/Matrix-Scheinwerfer und die deutlich zuverlässigere **DL382 7-Gang S tronic** statt der frühen multitronic.\n\nFür die meisten Käufer ist der **2.0 TDI ultra (190 PS) Business Avant** der klare Preis-Leistungs-Sieger mit starkem Durchzug und geringen Unterhaltskosten. Wer einen V6 sucht, sollte gezielt auf **hintere Steuerketten, Dichtungen im V-Tal und DL501-Mechatronik** achten – oder direkt zum **BiTDI mit robuster ZF-8HP-Wandlerautomatik** greifen. Bei den Benzinern überzeugen vor allem der **1.8 TFSI (190 PS)** und der **3.0 TFSI CREC (333 PS)**.',
      ru: '**Audi A6 (C7 / 4G)** остаётся одним из самых сбалансированных автомобилей бизнес-класса своего времени: **гибридный стале-алюминиевый кузов**, эталонное качество отделки и очень тихий ход на трассе. **Рестайлинг (2014–2018)** вывел модель на новый уровень благодаря моторам Euro 6, современной LED/Matrix-оптике и надёжной коробке **DL382 7-ст. S tronic**, заменившей вариатор multitronic.\n\nДля большинства покупателей **2.0 TDI ultra (190 л.с.) Business Avant** — золотая середина по расходу, тяге 400 Н·м и бюджету обслуживания. При выборе V6 обязательно закладывайте бюджет на **задние цепи ГРМ, уплотнения развала блока и мехатроник DL501** — либо берите **BiTDI с неубиваемым автоматом ZF 8HP55**. Среди бензиновых моторов наиболее удачны **1.8 TFSI (190 л.с.)** и **3.0 TFSI CREC (333 л.с.)**.'
    },
    engineCosts: {
      '2.0-tfsi-180': { group: 'c7-petrol', avgFuelL100: 7.9, fuelPrice: 1.72, tax: 185, ins: 680, service: 440 },
      '1.8-tfsi-190': { group: 'c7-petrol', avgFuelL100: 7.2, fuelPrice: 1.72, tax: 165, ins: 690, service: 420 },
      '2.8-fsi-204': { group: 'c7-petrol', avgFuelL100: 9.5, fuelPrice: 1.72, tax: 270, ins: 760, service: 520 },
      '2.0-tfsi-252': { group: 'c7-petrol', avgFuelL100: 8.8, fuelPrice: 1.72, tax: 210, ins: 780, service: 490 },
      '3.0-tfsi-310': { group: 'c7-petrol', avgFuelL100: 11.0, fuelPrice: 1.72, tax: 340, ins: 920, service: 640 },
      '3.0-tfsi-333': { group: 'c7-petrol', avgFuelL100: 10.4, fuelPrice: 1.72, tax: 320, ins: 940, service: 620 },
      '2.0-tdi-136': { group: 'c7-diesel-4', avgFuelL100: 5.8, fuelPrice: 1.62, tax: 268, ins: 650, service: 390 },
      '2.0-tdi-150': { group: 'c7-diesel-4', avgFuelL100: 5.4, fuelPrice: 1.62, tax: 256, ins: 660, service: 410 },
      '2.0-tdi-177': { group: 'c7-diesel-4', avgFuelL100: 6.0, fuelPrice: 1.62, tax: 278, ins: 690, service: 410 },
      '2.0-tdi-190': { group: 'c7-diesel-4', avgFuelL100: 5.6, fuelPrice: 1.62, tax: 262, ins: 710, service: 430 },
      '3.0-tdi-204': { group: 'c7-v6-diesel', avgFuelL100: 6.9, fuelPrice: 1.62, tax: 410, ins: 810, service: 560 },
      '3.0-tdi-218': { group: 'c7-v6-diesel', avgFuelL100: 6.4, fuelPrice: 1.62, tax: 386, ins: 820, service: 560 },
      '3.0-tdi-245': { group: 'c7-v6-diesel', avgFuelL100: 7.1, fuelPrice: 1.62, tax: 425, ins: 850, service: 580 },
      '3.0-tdi-272': { group: 'c7-v6-diesel', avgFuelL100: 6.8, fuelPrice: 1.62, tax: 404, ins: 880, service: 610 },
      '3.0-tdi-313': { group: 'c7-bitdi', avgFuelL100: 7.8, fuelPrice: 1.62, tax: 468, ins: 980, service: 690 },
      '3.0-tdi-320': { group: 'c7-bitdi', avgFuelL100: 7.5, fuelPrice: 1.62, tax: 446, ins: 1020, service: 690 },
      '3.0-tdi-326': { group: 'c7-bitdi', avgFuelL100: 7.7, fuelPrice: 1.62, tax: 458, ins: 1080, service: 720 }
    },
    groups: {
      'c7-petrol': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Above Average', note: 'Clean body & rust results; front multi-link arms are the top inspection item.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Breakdowns', note: 'Facelift Gen 3 TFSI and CREC show strong roadside reliability.' },
            { source: 'Owner Survey', value: 'Strong Cabin Rating', note: 'Praised for quietness, build quality, and long-distance comfort.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Über Durchschnitt', note: 'Kaum Rost dank Alu-Karosserie; vordere Querlenker als Hauptprüfpunkt.' },
            { source: 'ADAC Pannenstatistik', value: 'Wenig Pannen', note: 'Besonders Facelift-Gen-3-TFSI und CREC fallen sehr zuverlässig auf.' },
            { source: 'Käufer-Feedback', value: 'Top-Innenraumwertung', note: 'Hohe Zufriedenheit bei Geräuschkomfort und Verarbeitungsqualität.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Нет коррозии кузова; главный пункт осмотра — передние рычаги.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие отказы', note: 'Рестайлинговые Gen 3 TFSI и CREC очень надёжны в дороге.' },
            { source: 'Опрос владельцев', value: 'Эталонный салон', note: 'Высокие оценки за тишину и качество отделки.' }
          ]
        },
        extendedChecks: {
          en: [
            'Prioritize facelift 1.8 TFSI (190 HP), 2.0 TFSI (252 HP), or 3.0 TFSI (333 HP) to avoid early EA888 oil burn.',
            'Inspect plastic thermostat housing and water pump for dried pink coolant crust.',
            'Verify DL382/DL501 S tronic fluid change history every 60,000 km.'
          ],
          de: [
            'Facelift-Motoren (1.8 TFSI 190, 2.0 TFSI 252, 3.0 TFSI 333) bevorzugen – weniger Ölverbrauchs-Risiko.',
            'Thermostatgehäuse und Wasserpumpe auf rosa Kühlmittel-Rückstände prüfen.',
            'DL382-/DL501-Ölwechsel alle 60.000 km im Serviceheft belegen lassen.'
          ],
          ru: [
            'Выбирайте рестайлинг (1.8 TFSI 190, 2.0 TFSI 252, 3.0 TFSI 333) без раннего масложора.',
            'Осмотрите термостат и помпу на следы розового антифриза.',
            'Проверьте замену масла DL382/DL501 каждые 60 000 км.'
          ]
        },
        savingsNote: {
          en: 'Choosing the facelift 1.8 TFSI ultra avoids DPF, AdBlue, and heavy V6 timing-chain bills.',
          de: 'Der Facelift 1.8 TFSI ultra spart DPF-, AdBlue- und teure V6-Steuerkettenkosten.',
          ru: 'Рестайлинговый 1.8 TFSI избавляет от DPF, AdBlue и дорогих цепей V6.'
        },
        market: {
          supplyDemand: {
            en: 'Smaller petrol supply than diesels; clean Euro 6 facelift Avants sell rapidly.',
            de: 'Kleineres Angebot als bei Dieseln; gepflegte Euro-6-Facelift-Avants sind schnell weg.',
            ru: 'Бензиновых версий меньше дизелей; ухоженные Euro 6 уходят быстро.'
          },
          sweetSpot: {
            en: '2015–2018 1.8 TFSI ultra Business Avant with <120,000 km (€16,500–€19,500).',
            de: '2015–2018 1.8 TFSI ultra Business Avant unter 120 Tkm (16.500–19.500 €).',
            ru: '2015–2018 1.8 TFSI ultra Business Avant до 120 тыс. км (€16 500–19 500).'
          },
          outlook3to5yr: {
            en: 'Strong residual stability for Euro 6 petrols (€12,500–€15,500 in 3–5 yrs).',
            de: 'Stabiler Werterhalt bei Euro-6-Benzinern (ca. 12.500–15.500 € in 3–5 Jahren).',
            ru: 'Хорошая сохранность цены у бензина Euro 6 (€12 500–15 500 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Listen for brief metallic timing-chain rattle during the first 3 seconds of a cold start.',
            'Test optional adaptive air suspension ride-height recovery across all Drive Select modes.'
          ],
          de: [
            'Beim Kaltstart in den ersten 3 Sekunden genau auf metallisches Kettenrasseln achten.',
            'Optionale Luftfederung in allen Drive-Select-Modi auf dichtes Hochpumpen testen.'
          ],
          ru: [
            'Послушайте первые 3 секунды холодного запуска на треск цепи ГРМ.',
            'Проверьте работу опциональной пневмоподвески во всех режимах Drive Select.'
          ]
        }
      },
      'c7-diesel-4': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'High Mileage Leader', note: 'Common 200k+ km German commuters; front control arms & brakes lead wear items.' },
            { source: 'ADAC Pannenstatistik', value: 'Strong Reliability', note: '2.0 TDI ultra (190 HP) ranks among the dependable executive fleet diesels.' },
            { source: 'Fuel Economy', value: '5.2–6.0 L/100km', note: 'Up to 1,300 km real-world touring range on the facelift 73 L tank.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Vielfahrer-Champion', note: 'Viele 200.000-km-Langstreckenwagen; Alu-Querlenker & Bremsen Hauptverschleiß.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'Der 2.0 TDI ultra (190 PS) gilt als solider Firmenwagen-Dauerläufer.' },
            { source: 'Praxisverbrauch', value: '5,2–6,0 L/100km', note: 'Bis zu 1.300 km reale Reichweite mit dem 73-Liter-Facelift-Tank.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Лидер пробегов', note: 'Часто встречаются с пробегом 200+ тыс. км; основной износ — рычаги и тормоза.' },
            { source: 'ADAC Pannenstatistik', value: 'Высокая надёжность', note: '2.0 TDI ultra (190 л.с.) зарекомендовал себя как выносливый корпоративный авто.' },
            { source: 'Реальный расход', value: '5,2–6,0 л/100 км', note: 'До 1 300 км запаса хода на рестайлинговом баке 73 л.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify timing belt & water pump kit receipt if approaching or exceeding 180,000–210,000 km.',
            'Check DL382 S tronic 60,000 km oil change stamps (or multitronic history on pre-FL cars).',
            'Inspect dashboard and scan history for AdBlue NOx sensor warnings on facelift Euro 6 models.'
          ],
          de: [
            'Ab 180.000–210.000 km zwingend nach Beleg für Zahnriemen & Wasserpumpe fragen.',
            'DL382-Ölwechsel alle 60.000 km (oder multitronic beim Vorfacelift) im Scheckheft prüfen.',
            'Bei Euro-6-Modellen auf AdBlue-/NOx-Sensor-Meldungen achten.'
          ],
          ru: [
            'При пробеге 180–210 тыс. км проверьте документы о замене ремня ГРМ и помпы.',
            'Сверьте замену масла DL382 (или multitronic на дорестайле) каждые 60 тыс. км.',
            'На Euro 6 убедитесь в отсутствии ошибок по системе AdBlue/NOx.'
          ]
        },
        savingsNote: {
          en: 'Lower 4-cylinder tax, cheaper front brakes, and ~1.2 L/100km less diesel save €800–€1,200/yr vs 3.0 V6 TDI.',
          de: 'Günstigere Steuer, kleinere Bremsen und ~1,2 L/100km Minderverbrauch sparen 800–1.200 € pro Jahr zum V6.',
          ru: 'Меньший налог, тормоза и экономия ~1,2 л/100 км сберегают €800–1 200 в год против V6.'
        },
        market: {
          supplyDemand: {
            en: 'Broadest supply in Germany; ex-company Business Avants in Florettsilber/Black/Grey dominate listings.',
            de: 'Größtes Angebot Deutschlands; Business-Avants in Silber, Schwarz und Grau dominieren den Markt.',
            ru: 'Самый широкий выбор в Европе; доминируют универсалы Business в серебристом, чёрном и сером.'
          },
          sweetSpot: {
            en: '2016–2018 2.0 TDI ultra (190 HP) Business Avant with DL382, <140k km (€16,800–€20,500).',
            de: '2016–2018 2.0 TDI ultra (190 PS) Business Avant mit DL382, unter 140 Tkm (16.800–20.500 €).',
            ru: '2016–2018 2.0 TDI ultra (190 л.с.) Business Avant, до 140 тыс. км (€16 800–20 500).'
          },
          outlook3to5yr: {
            en: 'Predictable executive depreciation (€11,800–€14,500 in 3–5 yrs) backed by steady family demand.',
            de: 'Ruhiger, planbarer Wertverlauf (ca. 11.800–14.500 € in 3–5 Jahren) dank stabiler Nachfrage.',
            ru: 'Предсказуемое снижение цены (€11 800–14 500 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Check switchable water pump history on EA288 engines for intermittent overheating.',
            'Inspect rear LED tailgate lamps for moisture condensation after car washes.'
          ],
          de: [
            'Bei EA288-Motoren nach Problemen mit der schaltbaren Wasserpumpe fragen.',
            'Hintere LED-Heckleuchten nach Regen/Wäsche auf Feuchtigkeit prüfen.'
          ],
          ru: [
            'На EA288 уточните состояние управляемой водяной помпы.',
            'Проверьте задние LED-фонари на запотевание после мойки.'
          ]
        }
      },
      'c7-v6-diesel': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Chassis', note: 'High-mileage highway veterans; heavy V6 nose wears upper control-arm bushes faster.' },
            { source: 'ADAC Pannenstatistik', value: 'Moderate', note: 'Main unscheduled issues are coolant valves, NOx sensors, and DL501 mechatronics.' },
            { source: 'Towing Score', value: '2,000 kg Braked', note: 'Effortless caravan & horsebox authority with Torsen quattro stability.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Chassis', note: 'Schwerer V6 belastet vordere Querlenkerbuchsen etwas stärker.' },
            { source: 'ADAC Pannenstatistik', value: 'Mittel', note: 'Hauptthemen sind Kühlmittelventile, NOx-Sensoren und DL501-Mechatronik.' },
            { source: 'Zugwagen-Wertung', value: '2.000 kg Zuglast', note: 'Souveräner Wohnwagen- und Anhängerzieher dank Torsen-quattro.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкое шасси', note: 'Тяжёлый V6 быстрее изнашивает верхние рычаги передней подвески.' },
            { source: 'ADAC Pannenstatistik', value: 'Средняя', note: 'Основные поломки: клапан ОЖ в развале, NOx-датчики и мехатроник DL501.' },
            { source: 'Буксировка', value: '2 000 кг прицеп', note: 'Уверенный тягач благодаря Torsen quattro.' }
          ]
        },
        extendedChecks: {
          en: [
            'Always require a dead-cold start to check upper rear timing chain tensioner noise (>3 sec = walk away or deduct €3.5k).',
            'Shine a flashlight into the V-valley between cylinder banks for oil or pink coolant crust.',
            'Test DL501 S tronic smoothly from 2nd to 1st and Reverse-to-Drive when fully hot.'
          ],
          de: [
            'Immer absolut kalt starten: >3 Sek. Rasseln an der Rückwand = 3.500 € Ketten-Reserve.',
            'Ins V-Tal zwischen den Zylinderbänken nach Öl oder rosa Kühlmittel-Kruste leuchten.',
            'DL501 warmgefahren auf ruckfreies Runterschalten (2–1) und Wechsel R–D prüfen.'
          ],
          ru: [
            'Обязательно слушайте холодный старт: треск цепей >3 сек требует заложить €3 500.',
            'Посветите в развал блока V6 на следы масла и розового антифриза.',
            'На горячую проверьте мягкость DL501 при переключениях 2–1 и R–D.'
          ]
        },
        savingsNote: {
          en: 'Choosing a clean 218 HP V6 TDI delivers 90% of the 272 HP refinement with lower insurance and softer DL501 torque load.',
          de: 'Der 218-PS-V6 bietet 90 % der Laufkultur des 272 PS bei günstigerer Versicherung und geringerer DL501-Last.',
          ru: 'Версия 218 л.с. даёт почти ту же плавность V6, но бережнее относится к коробке DL501.'
        },
        market: {
          supplyDemand: {
            en: 'Very high enthusiast and autobahn-buyer demand for clean Euro 6 218/272 HP quattros.',
            de: 'Sehr starke Nachfrage nach gepflegten Euro-6-Modellen mit 218 oder 272 PS und quattro.',
            ru: 'Очень высокий спрос на ухоженные полноприводные V6 Euro 6 (218 и 272 л.с.).'
          },
          sweetSpot: {
            en: '2016–2018 3.0 TDI quattro (218 or 272 HP) with documented V-valley/DL501 service (€19,500–€24,500).',
            de: '2016–2018 3.0 TDI quattro (218/272 PS) mit belegtem V-Tal-/DL501-Service (19.500–24.500 €).',
            ru: '2016–2018 3.0 TDI quattro (218/272 л.с.) с обслуженной коробкой (€19 500–24 500).'
          },
          outlook3to5yr: {
            en: 'Strong collector-executive retention (€14,200–€17,800 in 3–5 yrs) as 6-cylinder diesels vanish.',
            de: 'Guter Werterhalt (ca. 14.200–17.800 € in 3–5 Jahren), da Sechszylinder-Diesel seltener werden.',
            ru: 'Крепкий остаток цены (€14 200–17 800 через 3–5 лет) на фоне исчезновения V6.'
          }
        },
        watchoutExtra: {
          en: [
            'Check injector copper-seal seating (diesel fumes inside cabin when idling at traffic lights).',
            'Inspect air suspension compressor noises if optional Adaptive Air Suspension is equipped.'
          ],
          de: [
            'Auf Dieselgeruch im Innenraum an der Ampel achten (undichte Injektor-Kupferdichtungen).',
            'Bei Luftfederung auf häufiges, lautes Nachlaufen des Kompressors achten.'
          ],
          ru: [
            'Проверьте запах дизеля в салоне на светофоре (прогар медных шайб форсунок).',
            'При наличии пневмы прислушайтесь к частоте работы компрессора.'
          ]
        }
      },
      'c7-bitdi': {
        stats: {
          en: [
            { source: 'Gearbox Rating', value: 'ZF 8HP Benchmark', note: 'Torque-converter 8-speed completely eliminates S tronic mechatronic anxiety.' },
            { source: 'Performance', value: '4.9–5.1s 0–100', note: 'Supercar-like in-gear overtaking punch from 650 Nm sequential twin turbos.' },
            { source: 'Resale Trend', value: 'Blue-Chip C7', note: 'Rare competition editions actively appreciate against inflation.' }
          ],
          de: [
            { source: 'Getriebe-Wertung', value: 'ZF-8HP-Referenz', note: 'Die 8-Stufen-Wandlerautomatik eliminiert das S-tronic-Mechatronik-Risiko komplett.' },
            { source: 'Fahrleistungen', value: '4,9–5,1 s auf 100', note: 'Brachiale Elastizität dank 650 Nm Register-Biturbo.' },
            { source: 'Wertentwicklung', value: 'Top-Restwert', note: 'Saubere competition-Modelle bleiben außergewöhnlich preisstabil.' }
          ],
          ru: [
            { source: 'Коробка передач', value: 'Эталон ZF 8HP', note: 'Классический 8-ст. гидроавтомат полностью исключает проблемы робота S tronic.' },
            { source: 'Динамика', value: '4,9–5,1 с до 100', note: 'Ураганные обгоны благодаря 650 Н·м битурбо.' },
            { source: 'Ликвидность', value: 'Лидер C7', note: 'Версии competition удерживают максимальную цену на вторичке.' }
          ]
        },
        extendedChecks: {
          en: [
            'Confirm unmodified factory ECU/DPF hardware — remapped BiTDIs cook twin-turbo actuators prematurely.',
            'Verify ZF 8HP transmission fluid & pan-filter replacement invoices around 80k–120k km.',
            'Check dead-cold timing chain quietness and V-valley coolant/oil seal dryness.'
          ],
          de: [
            'Unverbastelten Serienzustand prüfen – starke Chiptunings verschleißen Biturbo und DPF vorzeitig.',
            'Rechnung über ZF-8HP-Getriebeölwechsel (inkl. Ölwanne) prüfen.',
            'Kaltstart-Steuerkette abhören und V-Tal auf Dichtigkeit prüfen.'
          ],
          ru: [
            'Ищите заводской сток — чип-тюнинг ускоряет износ двух турбин и DPF.',
            'Проверьте чек о замене масла и поддона-фильтра ZF 8HP.',
            'Послушайте холодный запуск цепей и осмотрите развал V6.'
          ]
        },
        savingsNote: {
          en: 'The ZF 8HP torque converter saves €1,500–€3,500 in potential S tronic mechatronic repairs compared to single-turbo V6 TDIs.',
          de: 'Die ZF-8HP-Wandlerautomatik spart potenziell 1.500–3.500 € gegenüber DL501-Mechatronik-Schäden.',
          ru: 'Автомат ZF 8HP потенциально экономит €1 500–3 500 на ремонте мехатроника DL501.'
        },
        market: {
          supplyDemand: {
            en: 'Scarce high-spec market; unmodified Euro 6 320/326 HP Avants draw buyers from across Europe.',
            de: 'Rares Angebot; unverbastelte Euro-6-BiTDI (320/326 PS) ziehen Käufer europaweit an.',
            ru: 'Редкое предложение; чистые Euro 6 BiTDI (320/326 л.с.) ищут по всей Европе.'
          },
          sweetSpot: {
            en: '2015–2018 BiTDI 320 HP quattro Avant with ZF 8HP service & ACC (€24,500–€29,000).',
            de: '2015–2018 BiTDI 320 PS Avant mit ZF-Service & ACC (24.500–29.000 €).',
            ru: '2015–2018 BiTDI 320 л.с. Avant с обслуженной ZF 8HP (€24 500–29 000).'
          },
          outlook3to5yr: {
            en: 'Future modern-classic trajectory (€19,500–€24,000 in 3–5 yrs for clean stock examples).',
            de: 'Auf dem Weg zum Youngtimer-Klassiker (ca. 19.500–24.000 € in 3–5 Jahren).',
            ru: 'Потенциал будущей классики (€19 500–24 000 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Inspect rear active sport differential (standard on competition) for axle-seal weeping.',
            'Expect €1,000+ for matching sets of quality 20-inch tyres and 356mm front brakes.'
          ],
          de: [
            'Aktives Sportdifferenzial (Serie bei competition) auf Ölfeuchte an den Simmerringen prüfen.',
            'Für 20-Zoll-Markenreifen und 356-mm-Vorderbremse über 1.000 € einplanen.'
          ],
          ru: [
            'Проверьте сальники заднего активного спортдифференциала на течи.',
            'Закладывайте от €1 000 на комплект шин 20" и тормоза 356 мм.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2014–2018 Facelift Upgrades', de: 'Facelift-Upgrades 2014–2018', ru: 'Обновления рестайлинга 2014–2018' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'basis',
          tierClass: 'tier-2',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Basis', de: 'Basis', ru: 'Basis' },
          delta: { en: '-€1,500 – €2,200', de: '-1.500 – 2.200 €', ru: '-€1 500 – €2 200' },
          isSweetSpot: false,
          summary: { en: 'Standard Xenon, dual-zone climate, MMI Radio, 17" alloys, cloth seats.', de: 'Xenon, Klimaautomatik, MMI Radio, 17"-Alufelgen, Stoffsitze.', ru: 'Ксенон, климат-контроль, MMI Radio, диски 17", ткань.' },
          highlights: { en: ['17" Alloys', 'Bi-Xenon Headlights', 'Dual-Zone Climate'], de: ['17"-Alufelgen', 'Bi-Xenon', 'Klimaautomatik'], ru: ['Диски 17"', 'Би-ксенон', '2-зонный климат'] }
        },
        {
          id: 'business',
          tierClass: 'tier-4',
          tier: { en: 'Sweet Spot', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Business', de: 'Business', ru: 'Business' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Best value: chrome Glanzpaket, roof rails, MMI Navigation, heated seats, parking sensors, 18" alloys.', de: 'Preis-Leistungs-Sieger: Glanzpaket, Dachreling, MMI Navi, Sitzheizung, Einparkhilfe & 18"-Räder.', ru: 'Лучший выбор: хром-пакет, рейлинги, навигация MMI, подогрев, парктроники и диски 18".' },
          highlights: { en: ['MMI Navigation', 'Glanzpaket & 18" Alloys', 'Heated Seats & PDC'], de: ['MMI Navigation', 'Glanzpaket & 18"-Räder', 'Sitzheizung & PDC'], ru: ['Навигация MMI', 'Хром-пакет и 18"', 'Подогрев и парктроники'] }
        },
        {
          id: 's-line',
          tierClass: 'tier-6',
          tier: { en: 'Sport', de: 'Sport', ru: 'Спорт' },
          name: { en: 'S line', de: 'S line', ru: 'S line' },
          delta: { en: '+€1,600 – €2,600', de: '+1.600 – 2.600 €', ru: '+€1 600 – €2 600' },
          isSweetSpot: false,
          summary: { en: 'Aggressive S line bumpers, lowered sport suspension, sport seats, black headliner, 19" alloys.', de: 'S-line-Stoßfänger, tiefergelegtes Sportfahrwerk, Sportsitze, schwarzer Himmel & 19"-Räder.', ru: 'Обвес S line, заниженная спортподвеска, спортсиденья, чёрный потолок и диски 19".' },
          highlights: { en: ['S line Body Kit', 'Sport Suspension', 'Sport Seats & 19"'], de: ['S-line-Exterieur', 'Sportfahrwerk', 'Sportsitze & 19"'], ru: ['Обвес S line', 'Спортподвеска', 'Спортсиденья и 19"'] }
        },
        {
          id: 'design-selection',
          tierClass: 'tier-8',
          tier: { en: 'Luxury', de: 'Luxus', ru: 'Люкс' },
          name: { en: 'design selection', de: 'design selection', ru: 'design selection' },
          delta: { en: '+€2,400 – €3,800', de: '+2.400 – 3.800 €', ru: '+€2 400 – €3 800' },
          isSweetSpot: false,
          summary: { en: 'Valcona leather, open-pore wood inlays, Matrix LED, BOSE/B&O audio, 4-zone climate & ambient lighting.', de: 'Valcona-Leder, offenporiges Holz, Matrix-LED, BOSE/B&O, 4-Zonen-Klima & Ambiente.', ru: 'Кожа Valcona, матовое дерево, Matrix LED, BOSE/B&O, 4-зонный климат и подсветка.' },
          highlights: { en: ['Valcona Leather', 'Open-Pore Wood', 'Matrix LED & 4-Zone'], de: ['Valcona-Leder', 'Echtholz offenporig', 'Matrix-LED & 4-Zonen'], ru: ['Кожа Valcona', 'Матовое дерево', 'Matrix LED и 4 зоны'] }
        },
        {
          id: 'competition',
          tierClass: 'tier-10',
          tier: { en: 'Anniversary', de: 'Sondermodell', ru: 'Лимитка' },
          name: { en: 'competition', de: 'competition', ru: 'competition' },
          delta: { en: '+€4,500 – €7,000', de: '+4.500 – 7.000 €', ru: '+€4 500 – €7 000' },
          isSweetSpot: false,
          summary: { en: 'BiTDI-only 25 Jahre TDI flagship: 346 HP overboost, active sport diff, red calipers, black optics & S-sport seats.', de: 'Exklusiv für BiTDI: 346 PS Overboost, Sportdifferenzial, rote Sättel, Optik Schwarz & S-Sportsitze.', ru: 'Только BiTDI: 346 л.с. овербуст, спортдифференциал, красные суппорты, чёрный пакет и S-сиденья.' },
          highlights: { en: ['346 HP Overboost', 'Active Sport Diff', 'Red Calipers & 20"'], de: ['346 PS Overboost', 'Sportdifferenzial', 'Rote Sättel & 20"'], ru: ['346 л.с. буст', 'Спортдифференциал', 'Красные суппорты 20"'] }
        }
      ],
      matrix: [
        { feature: { en: 'Alloy Wheels', de: 'Leichtmetallräder', ru: 'Литые диски' }, vals: ['std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'LED / Matrix Headlights', de: 'LED- / Matrix-Scheinwerfer', ru: 'LED / Matrix фары' }, vals: ['opt', 'opt', 'opt', 'std', 'std'] },
        { feature: { en: 'MMI Navigation', de: 'MMI Navigation', ru: 'Навигация MMI' }, vals: ['opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Heated Front Seats', de: 'Sitzheizung vorn', ru: 'Подогрев сидений' }, vals: ['opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Parking Sensors (PDC)', de: 'Einparkhilfe (PDC)', ru: 'Парктроники (PDC)' }, vals: ['opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Chrome Glanzpaket', de: 'Glanzpaket Chrom', ru: 'Хром-пакет' }, vals: ['opt', 'std', 'no', 'std', 'no'] },
        { feature: { en: 'Lowered Sport Suspension', de: 'Sportfahrwerk', ru: 'Спортподвеска' }, vals: ['no', 'opt', 'std', 'no', 'std'] },
        { feature: { en: 'Valcona Leather / S-Seats', de: 'Valcona-Leder / S-Sitze', ru: 'Кожа Valcona / S-сиденья' }, vals: ['no', 'opt', 'opt', 'std', 'std'] },
        { feature: { en: 'Active Sport Differential', de: 'Aktives Sportdifferenzial', ru: 'Спортдифференциал' }, vals: ['no', 'no', 'opt', 'opt', 'std'] },
        { feature: { en: '4-Zone Climate Control', de: '4-Zonen-Klimaautomatik', ru: '4-зонный климат' }, vals: ['opt', 'opt', 'opt', 'std', 'opt'] }
      ],
      interiorNotes: {
        en: [
          'Soft-touch layered dashboard, solid aluminum switches, and retractable central MMI screen age far better than touch-heavy rivals.',
          'Look for optional Acoustic Double Glazing and Comfort Seats (with thigh support & massage) on long-distance Avants.'
        ],
        de: [
          'Das geschichtete Cockpit mit echten Alu-Schaltern und ausfahrbarem MMI-Display altert deutlich edler als Touch-Cockpits.',
          'Akustikverglasung und Komfortsitze mit Massagefunktion sind auf der Langstrecke echte Kaufargumente.'
        ],
        ru: [
          'Многоуровневая панель с металлическими кнопками и выезжающим экраном MMI стареет гораздо благороднее сенсорных конкурентов.',
          'Двойное остекление и комфортные сиденья с массажем — лучший выбор для дальних поездок.'
        ]
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Near-silent idle with minimal engine vibration through steering wheel and pedals; 1.8/2.0 TFSI feel brisk and effortless around town.',
          de: 'Flüsterleiser Leerlauf ohne Vibrationen im Lenkrad; 1.8/2.0 TFSI fahren sich im Stadtverkehr besonders geschmeidig.',
          ru: 'Почти бесшумный холостой ход без вибраций; 1.8 и 2.0 TFSI очень мягки в городе.'
        },
        diesel: {
          en: '4-cylinder TDIs emit mild cold-start clatter before settling quietly at 130 km/h; V6 TDI and BiTDI add creamy six-cylinder hush.',
          de: 'Vierzylinder-TDI klingen kalt etwas rauer, auf der Autobahn aber sehr ruhig; V6 TDI und BiTDI gleiten samtweich.',
          ru: 'R4 дизели слышны лишь на холодную, на трассе тихи; V6 TDI и BiTDI дарят бархатный ход.'
        }
      },
      faceliftUpgrades: {
        en: [
          'Redesigned Singleframe grille, sharper bumpers with integrated trapezoidal chrome exhaust tips, and optional Matrix LED headlights.',
          'Full switch to Euro 6 engines (1.8 TFSI 190, 2.0 TDI ultra 150/190, 3.0 TDI 218/272/320) plus new DL382 7-speed S tronic replacing multitronic.',
          'Faster MIB/Nvidia MMI Navigation Plus with LTE connectivity and dynamic rear LED turn signals.'
        ],
        de: [
          'Neuer Singleframe-Grill, geschärfte Schürzen mit trapezförmigen Chrom-Endrohren sowie optionale Matrix-LED-Scheinwerfer.',
          'Komplette Umstellung auf Euro-6-Motoren plus neue DL382 7-Gang S tronic statt der früheren multitronic.',
          'Schnelleres MMI Navigation Plus (MIB/Nvidia) mit LTE und dynamischen LED-Blinkern hinten.'
        ],
        ru: [
          'Обновлённая решётка Singleframe, бамперы с трапециевидными выхлопами и опциональные фары Matrix LED.',
          'Переход на моторы Euro 6 и новая коробка DL382 7-ст. S tronic вместо вариатора multitronic.',
          'Более быстрая мультимедиа MMI Navigation Plus (MIB) с LTE и динамическими поворотниками.'
        ]
      }
    }
  }
});
