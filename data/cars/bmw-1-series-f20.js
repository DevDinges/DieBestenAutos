// AutoDuel Vehicle Data — bmw-1-series-f20 (Slot #43)
registerAutoDuelVehicle({
  roster: {
    id: 'bmw-1-series-f20',
    number: '43',
    carType: 'hatchback',
    gridOrder: 43,
    gridLabel: 'BMW 1 Series (F20)',
    yearMake: '2011-2019 BMW',
    shortTitle: '1 SERIES (F20)',
    fullName: '2011-2019 BMW 1 Series (F20)',
    rarityClass: 'rarity-dependable',
    rarityLabel: { en: 'RWD COMPACT', de: 'HECKANTRIEB-KOMPAKT', ru: 'ЗАДНЕПРИВОДНЫЙ ХЭТЧ' },
    drivetrain: 'RWD',
    image: 'assets/bmw-1-series-f20.webp',
    defaultEngineId: '118i-b38-136',
    productionSite: {
      country: 'DE',
      en: 'Germany (Regensburg / Leipzig)',
      de: 'Deutschland (Regensburg / Leipzig)',
      ru: 'Германия (Регенсбург / Лейпциг)'
    },

    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: {
        en: 'Sporty-Balanced (Firmer on M Sport / Runflats)',
        de: 'Sportlich-Ausgewogen (Straffer mit M Sport / Runflat)',
        ru: 'Спортивно-сбалансированная (жёстче на Runflat)'
      },
      highwayNoise: {
        en: '~68 dB · Quiet Premium Compact',
        de: '~68 dB · Ruhiger Premium-Kompaktwagen',
        ru: '~68 дБ · Тихий премиум-хэтч'
      },
      cabinMaterials: {
        en: 'Soft-Touch Dash · Driver-Oriented Cockpit',
        de: 'Weiches Cockpit · Fahrerorientierte Verarbeitung',
        ru: 'Мягкая панель · Кокпит для водителя'
      },
      controls: '@physButtons',
      turningCircle: '10.9 m',
      visibility: {
        en: 'Long Hood · Thick C-Pillars',
        de: 'Lange Haube · Breite C-Säulen',
        ru: 'Длинный капот · Широкие стойки C'
      },
      euroNcap: '★★★★★ (2012)',
      safetyTech: {
        en: '✓ DSC · ✓ 6 Airbags · ✓ Driving Assistant (Opt.)',
        de: '✓ DSC · ✓ 6 Airbags · ✓ Driving Assistant (Opt.)',
        ru: '✓ DSC · ✓ 6 подушек · ✓ Driving Assistant (Опц.)'
      },
      rearRoom: {
        en: 'Tight Rear Legroom · High Tunnel',
        de: 'Knapper Fondplatz · Hoher Kardantunnel',
        ru: 'Тесный задний ряд · Высокий тоннель'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Narrower Rear Door Cut',
        de: '✓ 2× ISOFIX · Etwas engerer Einstieg',
        ru: '✓ 2× ISOFIX · Узковатый проём сзади'
      },
      bootVolume: '360 L / 1,200 L',
      seatUtility: {
        en: '60/40 Split-Fold (40/20/40 Opt.)',
        de: '60/40 umklappbar (40/20/40 opt.)',
        ru: 'Спинка 60/40 (40/20/40 опц.)'
      },
      payloadRoof: '510 kg · 75 kg Roof',
      driveline: 'RWD · Open Diff',
      chassisFeel: {
        en: '50:50 Rear-Drive Balance · Agile',
        de: '50:50-Heckantrieb-Balance · Agil',
        ru: 'Баланс 50:50 · Азартное шасси'
      },
      tractionDiff: {
        en: 'RWD · Electronic DSC Stability',
        de: 'Heckantrieb · Elektronische DSC-Stabilität',
        ru: 'Задний привод · Электронная DSC'
      },
      braking1000: '~34.8 m',
      brakeSetup: '@discs4',
      gearbox: '@manual6',
      clutchDmf: '@clutchDmf',
      valueRetention: '@retHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Getrag GS6 6-Speed Manual', de: 'Getrag GS6 6-Gang-Schaltgetriebe', ru: '6-ст. МКПП Getrag GS6' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
            { k: 'fluidService', v: { en: 'MTF-LT-3 (~1.5 L · ~100,000 km)', de: 'MTF-LT-3 (~1,5 L · ~100.000 km)', ru: 'MTF-LT-3 (~1,5 л · ~100 тыс. км)' } }
          ],
          note: {
            en: 'Crisp, mechanical rear-drive shift feel with very low long-term maintenance costs.',
            de: 'Knackiges, mechanisches Heckantrieb-Schaltgefühl mit sehr geringen Folgekosten.',
            ru: 'Чёткая механика с минимальными затратами на обслуживание.'
          }
        },
        clutchDmf: '@clutchDmf',
        driveline: {
          specs: [
            { k: 'driveLayout', v: { en: 'Longitudinal Rear-Wheel Drive (50:50)', de: 'Längsmotor-Heckantrieb (50:50)', ru: 'Продольный задний привод (50:50)' } },
            { k: 'diffAxles', v: { en: 'Open Rear Diff · 2× Half-Shafts', de: 'Offenes Heckdifferenzial · 2× Antriebswellen', ru: 'Открытый редуктор · 2 полуоси' } }
          ],
          note: {
            en: 'The last rear-wheel-drive compact hatchback in its class — zero torque steer and classic 50:50 poise.',
            de: 'Der letzte Kompaktwagen seiner Klasse mit Heckantrieb — null Antriebseinflüsse in der Lenkung und 50:50-Balance.',
            ru: 'Последний заднеприводный хэтчбек в классе — идеальная развесовка 50:50 без силовых подруливаний.'
          }
        }
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspMultiLink' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'MacPherson Front / 5-Link Rear (Opt. Adaptive)', de: 'MacPherson vorn / 5-Lenker-HA (Opt. adaptiv)', ru: 'McPherson спереди / 5-рычажная сзади' } }],
          note: { en: 'Non-runflat tyres transform urban comfort noticeably compared with factory runflats.', de: 'Umrüstung auf Non-Runflat-Reifen verbessert den Stadtkomfort spürbar.', ru: 'Обычные шины вместо Runflat заметно улучшают плавность хода в городе.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~68 dB(A) at 130 km/h', de: '~68 dB(A) bei 130 km/h', ru: '~68 дБ(А) при 130 км/ч' } }],
          note: { en: 'Calm, planted autobahn cruiser for a compact hatchback.', de: 'Ruhiger, souveräner Autobahn-Gleiter für einen Kompaktwagen.', ru: 'Тихий и устойчивый автомобиль на трассе для своего класса.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Soft-Touch Upper Dash · Quality Switchgear', de: 'Soft-Touch-Armaturenbrett · Hochwertige Schalter', ru: 'Мягкая панель · Качественные кнопки' } }],
          note: { en: 'Driver-angled cockpit with rotary iDrive controller — far more intuitive than later touch-only layouts.', de: 'Fahrerorientiertes Cockpit mit iDrive-Drehdrücksteller — deutlich intuitiver als reine Touchmenüs.', ru: 'Удобная посадка с шайбой iDrive — намного практичнее сенсорных экранов.' }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: { specs: [{ k: 'turningDiam', v: '10.9 m' }, { k: 'bodyDimensions', v: '4,329 × 1,765 mm' }], note: { en: 'Surprisingly tight turning radius thanks to rear-wheel drive packaging.', de: 'Angenehm kleiner Wendekreis dank Heckantrieb-Bauweise.', ru: 'Удобный радиус разворота благодаря заднему приводу.' } },
        visibility: { specs: [{ k: 'sightlines', v: { en: 'Long Bonnet · Wide C-Pillars', de: 'Lange Haube · Breite C-Säulen', ru: 'Длинный капот · Широкие стойки C' } }], note: { en: 'Rear parking sensors (PDC) are strongly recommended for tight city spaces.', de: 'Parksensoren hinten (PDC) sind für enge Parklücken sehr empfehlenswert.', ru: 'Задний парктроник PDC очень желателен для городской парковки.' } }
      },
      safetyProtection: {
        euroNcap: { specs: [{ k: 'ncapOverall', v: '★★★★★ (2012)' }, { k: 'airbagsCount', v: { en: '6 Airbags', de: '6 Airbags', ru: '6 подушек' } }], note: { en: 'Strong passenger safety cell with balanced weight distribution.', de: 'Stabile Fahrgastzelle mit ausgewogener Gewichtsverteilung.', ru: 'Прочная силовая структура кузова.' } },
        safetyTech: { specs: [{ k: 'activeAssists', v: { en: '✓ DSC · ✓ Optional Driving Assistant', de: '✓ DSC · ✓ Optional Driving Assistant', ru: '✓ DSC · ✓ Опц. Driving Assistant' } }], note: { en: 'Check windshield camera calibration after glass replacement on cars with Driving Assistant.', de: 'Bei Driving Assistant nach Scheibentausch Kamerakalibrierung prüfen.', ru: 'При наличии ассистентов проверьте калибровку камеры после замены стекла.' } }
      },
      passengerSpaceErgonomics: {
        rearRoom: { specs: [{ k: 'wheelbase', v: '2,690 mm' }], note: { en: 'Comfortable front seats; rear knee room is tighter than FWD rivals like Golf VII.', de: 'Top-Sitzposition vorn; im Fond deutlich knapper als Fronttriebler wie Golf VII.', ru: 'Отличные передние кресла, но сзади теснее, чем в Golf VII.' } },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Compact Rear Doors', de: '✓ 2× ISOFIX · Kompakter Fond-Einstieg', ru: '✓ 2× ISOFIX · Небольшой проём' } }], note: { en: 'Usable for two child seats, though bulky rear-facing seats push front passengers forward.', de: 'Für zwei Kindersitze nutzbar; Reboarder schränken die Beinfreiheit vorn ein.', ru: 'Подойдёт для двух кресел, но крупные люльки сдвигают передние кресла.' } }
      },
      interiorBootSpace: {
        bootVolume: { specs: [{ k: 'bootUpDown', v: '360 L / 1,200 L' }], note: { en: 'Slightly smaller than class-leading FWD hatchbacks due to rear-drive hardware.', de: 'Durch den Heckantrieb etwas kleiner als bei Frontantrieb-Konkurrenten.', ru: 'Немного меньше конкурентов из-за компоновки заднего привода.' } },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: '60/40 Split-Fold (40/20/40 Opt.)', de: '60/40 umklappbar (40/20/40 opt.)', ru: 'Спинка 60/40 (40/20/40 опц.)' } }], note: { en: 'Optional 40/20/40 through-loading system makes ski trips much easier.', de: 'Optionales 40/20/40-Durchladesystem lohnt sich für Ski- oder Langgut.', ru: 'Опциональная спинка 40/20/40 удобна для перевозки лыж.' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '510 kg' }, { k: 'roofLoad', v: '75 kg' }], note: { en: 'Solid roof-box and payload allowance for a compact hatchback.', de: 'Gute Zuladung und 75 kg Dachlast für Urlaubs- oder Fahrradträger.', ru: 'Хороший запас по нагрузке и 75 кг на крышу.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '1,375 kg' }], note: { en: 'Signature 50:50 rear-drive balance sets the compact handling benchmark.', de: 'Typische 50:50-Heckantrieb-Balance setzt den Maßstab in der Kompaktklasse.', ru: 'Фирменная развесовка 50:50 — эталон управляемости в классе.' } },
        tractionDiff: {
          specs: [{ k: 'tractionSys', v: { en: 'RWD · Open Diff + DSC Stability', de: 'Heckantrieb · Offenes Diff + DSC', ru: 'Задний привод · Свободный дифф. + DSC' } }],
          note: { en: 'Quality winter tyres are essential for confident snow and ice traction.', de: 'Gute Winterreifen sind bei Schnee und Glätte unverzichtbar.', ru: 'Качественная зимняя резина обязательна для уверенного движения по снегу.' }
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
        f20RwdDriver: {
          en: 'You love classic rear-wheel-drive dynamics: The F20 is the last compact hatch with 50:50 balance and zero torque steer.',
          de: 'Du liebst klassischen Heckantrieb: Der F20 ist der letzte Kompaktwagen mit 50:50-Balance ohne Lenkeinflüsse.',
          ru: 'Ты ценишь классический задний привод: F20 — последний компакт с балансом 50:50.'
        },
        f20TightRear: {
          en: 'You regularly carry tall adults in the back: Rear knee room and the tall driveshaft tunnel trail FWD rivals.',
          de: 'Du nimmst oft große Erwachsene hinten mit: Kniefreiheit und hoher Kardantunnel sind knapper als beim Golf.',
          ru: 'Ты часто возишь высоких пассажиров сзади: запас для ног и тоннель теснее, чем у Golf.'
        },
        f20N13Watch: {
          en: 'You want zero timing-chain or coolant headaches: Pre-LCI N13 petrol cars need strict service documentation.',
          de: 'Du willst null Risiko bei Steuerkette oder Kühlmittel: Frühe N13-Benziner brauchen lückenlose Pflegebelege.',
          ru: 'Ты хочешь минимум рисков по цепи и охлаждению: ранним бензиновым N13 нужна полная история.'
        },
        f20ModularWin: {
          en: 'You want modern Euro 6 reliability: LCI B38/B48 petrols and B37/B47 diesels cured most early-generation flaws.',
          de: 'Du willst moderne Euro-6-Substanz: Die LCI-Motoren B38/B48 und B37/B47 beseitigen fast alle frühen Schwachstellen.',
          ru: 'Тебе нужна современная надёжность Euro 6: моторы LCI (B38/B48/B37/B47) решили ранние проблемы.'
        },
        f20CommuterDiesel: {
          en: 'You rack up 20,000+ highway km per year: F20 diesels pair 4.5–5.5 L/100km economy with effortless torque.',
          de: 'Du fährst 20.000+ km Langstrecke im Jahr: Die Diesel kombinieren 4,5–5,5 L/100km mit souveränem Durchzug.',
          ru: 'Ты много ездишь по трассе (20 000+ км/год): дизели дают 4,5–5,5 л/100 км и отличную тягу.'
        },
        f20ShortTripDiesel: {
          en: 'You only drive short city hops: DPF and EGR cooler soot buildup make petrol engines much smarter here.',
          de: 'Du fährst fast nur Kurzstrecke: DPF- und AGR-Verkokung sprechen klar für die Benziner.',
          ru: 'Ты ездишь только на короткие дистанции: из-за DPF и EGR в городе лучше выбрать бензин.'
        },
        f20Zf8Auto: {
          en: 'You want one of the best automatics in class: The optional ZF 8HP torque converter shifts faster and smoother than most rivals.',
          de: 'Du schätzt eine erstklassige Automatik: Die optionale ZF-8HP-Wandlerautomatik schaltet geschmeidiger und schneller als fast alle Rivalen.',
          ru: 'Ты ценишь отличный автомат: опциональный ZF 8HP переключается быстрее и мягче большинства конкурентов.'
        },
        f20PremiumParts: {
          en: 'You expect economy-car repair bills: BMW parts, run-flat tyres, and insurance cost noticeably more than a Golf or Focus.',
          de: 'Du erwartest günstige Werkstattpreise: BMW-Teile, Runflat-Reifen und Versicherung liegen klar über Golf-Niveau.',
          ru: 'Ты ждёшь бюджетного обслуживания: запчасти BMW, шины Run-Flat и страховка заметно дороже Golf.'
        },
        f20WinterRwd: {
          en: 'You drive on unplowed snowy hills often: Rear-wheel drive needs good winter tyres and steady throttle in deep snow.',
          de: 'Du fährst oft bei Schnee und Glätte bergauf: Der Heckantrieb verlangt gute Winterreifen und gefühlvollen Gasfuß.',
          ru: 'Ты часто ездишь по заснеженным подъёмам: задний привод требует хорошей зимней резины и аккуратного газа.'
        }
      }
    },
    buyerFitGroups: {
      'petrol-n13': {
        summary: {
          en: 'Affordable entry into a rear-wheel-drive compact, provided oil changes and timing-chain checks are clean.',
          de: 'Günstiger Einstieg in den Heckantrieb-Kompaktwagen — saubere Ölwechsel-Historie und Kettencheck sind Pflicht.',
          ru: 'Доступный вход в заднеприводный компакт при условии чистой истории ТО и живой цепи.'
        },
        ideal: ['f20RwdDriver', 'f20Zf8Auto', 'globalPetrolCityZones'],
        skip: ['f20TightRear', 'f20N13Watch', 'f20PremiumParts']
      },
      'petrol-b38': {
        summary: {
          en: 'The smartest everyday F20 petrol: punchy low-end torque, Euro 6 compliance, and far stronger LCI reliability.',
          de: 'Der vernünftigste Alltags-Benziner im F20: spritziger Durchzug, Euro 6 und deutlich ausgereiftere LCI-Technik.',
          ru: 'Самый разумный бензиновый F20 на каждый день: бодрая тяга, Euro 6 и зрелая конструкция LCI.'
        },
        ideal: ['f20RwdDriver', 'f20ModularWin', 'globalPetrolCityZones'],
        skip: ['f20TightRear', 'f20PremiumParts', 'f20WinterRwd']
      },
      'petrol-b48': {
        summary: {
          en: 'Enthusiast-grade everyday power with robust B48 internals and effortless ZF 8HP pairing.',
          de: 'Sportliche Souveränität für den Alltag dank robustem B48-Block und geschmeidiger ZF-8HP-Automatik.',
          ru: 'Мощный и надёжный вариант на каждый день с крепким мотором B48 и отличным ZF 8HP.'
        },
        ideal: ['f20RwdDriver', 'f20ModularWin', 'globalPetrolCityZones'],
        skip: ['f20TightRear', 'f20PremiumParts', 'f20WinterRwd']
      },
      'diesel-n47': {
        summary: {
          en: 'Strong used-market value and 1,000+ km tank range, as long as the rear timing chain is verified.',
          de: 'Starkes Preis-Leistungs-Verhältnis mit 1.000+ km Reichweite, sofern die hintere Steuerkette belegt ist.',
          ru: 'Выгодный вариант с запасом хода 1 000+ км при подтверждённом состоянии задней цепи ГРМ.'
        },
        ideal: ['f20RwdDriver', 'f20CommuterDiesel', 'f20Zf8Auto'],
        skip: ['f20TightRear', 'f20ShortTripDiesel', 'f20PremiumParts']
      },
      'diesel-b47': {
        summary: {
          en: 'The definitive long-distance F20: frugal Euro 6 diesels with modernized timing hardware and huge torque.',
          de: 'Der ideale Langstrecken-F20: sparsame Euro-6-Diesel mit überarbeiteter Kettentechnik und starkem Durchzug.',
          ru: 'Лучший F20 для трассы: экономичные дизели Euro 6 с обновлённым приводом ГРМ и мощной тягой.'
        },
        ideal: ['f20RwdDriver', 'f20ModularWin', 'f20CommuterDiesel'],
        skip: ['f20TightRear', 'f20ShortTripDiesel', 'f20PremiumParts']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid Galvanized F20 Shell — Check Rear Brake Lines & Runflat Tyres',
          strengths: ['Good rust protection on outer body panels and aluminum front suspension arms.', 'Tight interior assembly holds up well past 150,000 km with minimal rattles.'],
          watchouts: ['Inspect rear subframe mounts and brake lines on winter-salted vehicles.', 'Front thrust-arm bushings and rear shock bump stops wear out faster on M Sport / runflat cars.'],
          beforeYouBuy: ['Check rear subframe and wheel-arch liners for heavy winter-salt corrosion.']
        },
        de: {
          headline: 'Solide verzinkte F20-Karosserie — Bremsleitungen & Runflats prüfen',
          strengths: ['Guter Rostschutz an Außenblechen sowie Aluminium-Fahrwerksteile vorn.', 'Hochwertige Innenraum-Verarbeitung bleibt auch über 150.000 km klapperfrei.'],
          watchouts: ['Hinterachsträger und Bremsleitungen bei Winterfahrzeugen genau ansehen.', 'Zugstrebenlager vorn und Zusatzdämpfer hinten verschleißen auf Runflats schneller.'],
          beforeYouBuy: ['Hinterachse und Radläufe auf einer Hebebühne oder mit Taschenlampe auf Streusalz prüfen.']
        },
        ru: {
          headline: 'Крепкий оцинкованный кузов F20 — проверьте тормозные трубки',
          strengths: ['Хорошая стойкость к коррозии и алюминиевые элементы передней подвески.', 'Качественная сборка салона держится без сверчков даже после 150 000 км.'],
          watchouts: ['Осмотрите задний подрамник и тормозные трубки на машинах из зимних регионов.', 'Сайлентблоки продольных рычагов быстрее изнашиваются на шинах Runflat.'],
          beforeYouBuy: ['Проверьте задний подрамник и арки на следы зимних реагентов.']
        }
      }
    },
    dossierGroups: {
      'f20-chassis': ['buildQualityRust']
    },

    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'Getrag GS6 · 6-Speed Manual', de: 'Getrag GS6 · 6-Gang-Schaltgetriebe', ru: 'Getrag GS6 · 6-ст. Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      },
      '8-at': {
        category: 'automatic',
        label: { en: 'ZF 8HP Steptronic', de: 'ZF 8HP Steptronic', ru: 'ZF 8HP Steptronic' },
        shortLabel: { en: '8-AT', de: '8-AT', ru: '8-АКПП' },
        subLabel: { en: 'ZF 8HP · 8-Speed Torque Converter', de: 'ZF 8HP · 8-Stufen-Wandlerautomatik', ru: 'ZF 8HP · 8-ст. Гидроавтомат' },
        specOverrides: {
          gearbox: { en: 'ZF 8HP 8-Speed Auto', de: 'ZF 8HP 8-Stufen-Automatik', ru: 'ZF 8HP 8-ст. Автомат' },
          clutchDmf: '@torqueConv'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'ZF 8HP45 / 8HP50 Torque Converter', de: 'ZF 8HP45 / 8HP50 Wandlerautomatik', ru: 'Гидроавтомат ZF 8HP45 / 8HP50' } },
                { k: 'gearsStages', v: { en: '8 Forward + Reverse', de: '8 Vorwärts + Rückwärts', ru: '8 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'ZF Lifeguard 8 (~80,000–100,000 km)', de: 'ZF Lifeguard 8 (~80.000–100.000 km)', ru: 'ZF Lifeguard 8 (~80–100 тыс. км)' } }
              ],
              note: {
                en: 'Widely considered the class benchmark automatic — lightning shifts, low revs, and huge durability with fluid changes.',
                de: 'Gilt als Maßstab bei Wandlerautomaten — extrem schnelle, sanfte Schaltvorgänge und hohe Haltbarkeit bei Ölwechsel.',
                ru: 'Эталонный гидроавтомат класса — быстрые и плавные переключения, огромный ресурс при замене масла.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.9, badges: { en: ['ZF 8HP Benchmark', 'Quick & Smooth'], de: ['ZF 8HP Maßstab', 'Schnell & sanft'], ru: ['Эталон ZF 8HP', 'Быстрая и плавная'] } }
        },
        dossier: {
          en: {
            headline: 'Benchmark ZF 8HP Automatic — Refresh Fluid & Pan Every 80–100k km',
            strengths: ['Fast, crisp shifts in Sport mode and whisper-smooth cruising in Comfort.'],
            watchouts: ['Hard 1–2 cold shifts usually indicate neglected transmission fluid past 120,000 km.'],
            beforeYouBuy: ['Test gentle cold shifts between 1st, 2nd, and 3rd gear plus Reverse engagement.']
          },
          de: {
            headline: 'Maßstab ZF 8HP — Ölwanne & Fluid alle 80–100 Tkm wechseln',
            strengths: ['Extrem schnelle Schaltwechsel im Sport-Modus und samtweiches Gleiten im Alltag.'],
            watchouts: ['Harte 1–2-Schaltstöße im kalten Zustand deuten auf altes Getriebeöl hin.'],
            beforeYouBuy: ['Kalte Schaltvorgänge zwischen 1., 2. und 3. Gang sowie Rückwärtsgang testen.']
          },
          ru: {
            headline: 'Эталонный автомат ZF 8HP — меняйте масло с поддоном раз в 80–100 тыс. км',
            strengths: ['Молниеносные переключения в Sport и плавная езда в Comfort.'],
            watchouts: ['Жёсткие толчки 1–2 на холодную говорят о старом масле.'],
            beforeYouBuy: ['Проверьте плавность переключений 1–2–3 и включение задней передачи.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' },
              action: { en: 'ZF 8HP fluid & integrated filter pan replacement', de: 'ZF-8HP-Ölwechsel inkl. Ölwanne mit Filter', ru: 'Замена масла ZF 8HP с поддоном-фильтром' },
              cost: '€480–€680'
            }
          ],
          critical: []
        }
      }
    },

    engines: [
      // 1. 116i (N13 136 HP)
      {
        id: '116i-n13-136',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '8-at',
            estUsedPrice: '€8,900',
            specOverrides: { sprint0100: '8.7 s', topSpeed: '210 km/h', realWorldFuel: '6.6–7.4 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.2, badges: { en: ['8.7s 0–100 km/h', '210 km/h Vmax'], de: ['8,7s 0–100 km/h', '210 km/h Vmax'], ru: ['8,7с до 100 км/ч', '210 км/ч'] } },
              efficiencyFuel: { score: 6.6, badges: { en: ['6.6–7.4 L/100km', '740 km Range'], de: ['6,6–7,4 L/100km', '740 km Reichweite'], ru: ['6,6–7,4 л/100 км', 'Запас 740 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-n13',
        dossierGroup: 'f20-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 136,
        drivetrain: 'RWD',
        engineBadge: '116i (1.6T N13) • 136 HP',
        engineSubLabel: {
          en: 'N13B16 Turbo-Petrol (09/2011–02/2015) • 6-MT / ZF 8-AT',
          de: 'N13B16 Turbobenziner (09/2011–02/2015) • 6-Gang / ZF 8-AT',
          ru: 'N13B16 Турбобензин (09/2011–02/2015) • 6-МКПП / ZF 8-AT'
        },
        originalMsrp: { en: '€24,800 New', de: '24.800 € Neu', ru: '€24 800 новый' },
        estUsedPrice: '€8,200',
        perkLabel: { en: 'Lowest Entry Price • RWD Balance', de: 'Günstigster Einstieg • Heckantrieb', ru: 'Доступный вход • Задний привод' },
        remarkablePositives: {
          en: [
            'Most affordable entry into a rear-wheel-drive F20',
            'Lively 220 Nm torque from just 1,350 rpm',
            'Sharp 50:50 rear-drive handling and steering balance',
            'Optional ZF 8HP transforms urban smoothness',
            'Clean Euro 5 petrol access in most city zones'
          ],
          de: [
            'Günstigster Einstieg in einen F20 mit Heckantrieb',
            'Muntere 220 Nm Drehmoment schon ab 1.350 U/min',
            'Agiles 50:50-Fahrverhalten mit präzisem Einlenken',
            'Optionale ZF-8HP-Automatik fährt traumhaft sanft',
            'Einfache Umweltzonen-Zulassung als Benziner'
          ],
          ru: [
            'Самый доступный вход в заднеприводный F20',
            'Бодрые 220 Н·м уже с 1 350 об/мин',
            'Азартный баланс 50:50 и точный руль',
            'Опциональный ZF 8HP идеален для города',
            'Простой допуск в городские экозоны'
          ]
        },
        notableNegatives: {
          en: [
            'N13 timing chain & coolant pipe leaks need checks',
            'Higher oil consumption on neglected early builds',
            'Tight rear legroom and high center driveshaft tunnel',
            'Firm ride over sharp potholes on factory runflats',
            'Modest 360 L boot trails FWD compact competitors'
          ],
          de: [
            'N13-Steuerkette und Kühlwasserleitungen genau prüfen',
            'Erhöhter Ölverbrauch bei vernachlässigten Frühmodellen',
            'Knapper Fondplatz durch hohen Kardantunnel',
            'Straffes Abrollen mit serienmäßigen Runflat-Reifen',
            'Kleinerer 360-L-Kofferraum als bei Fronttrieblern'
          ],
          ru: [
            'Цепь ГРМ и патрубки охлаждения N13 требуют проверки',
            'Риск расхода масла на ранних запущенных машинах',
            'Тесный задний ряд с высоким тоннелем',
            'Жёсткая езда по ямам на заводском Runflat',
            'Багажник 360 л меньше переднеприводных rivals'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L I4 Turbo (N13B16)', de: '1.6L Reihenvierzylinder Turbo (N13)', ru: '1.6L R4 Турбо (N13B16)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '1,200 kg',
          sprint0100: '8.5 s',
          topSpeed: '210 km/h',
          peakTorque: '220 Nm @ 1,350 rpm',
          passingPunch: { en: 'Peppy · Low-End Turbo Boost', de: 'Spritzig · Früher Turbo-Schub', ru: 'Бодрая · Ранняя полка тяги' },
          realWorldFuel: '6.4–7.2 L/100km',
          tankRange: '52 L (~760 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 5.5,
            badges: { en: ['Check N13 Chain', 'Inspect Coolant'], de: ['N13-Kette prüfen', 'Kühlwasser checken'], ru: ['Проверь цепь N13', 'Проверь ОЖ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L Inline-4 Turbo (N13B16)', de: '1.6L Reihenvierzylinder Turbo (N13B16)', ru: '1.6L R4 турбо (N13B16)' } },
                  { k: 'engineCode', v: 'N13B16' },
                  { k: 'displacement', v: '1,598 cc' },
                  { k: 'output', v: { en: '100 kW (136 HP)', de: '100 kW (136 PS)', ru: '100 кВт (136 л.с.)' } }
                ],
                note: { en: 'Prince-derived direct-injection turbo — smooth daily pace, but sensitive to oil intervals and cooling hoses.', de: 'Direkteinspritzender Turbo — munter im Alltag, aber sensibel bei Ölintervallen und Kühlschläuchen.', ru: 'Турбомотор с прямым впрыском — бодрый, но требовательный к маслу и охлаждению.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Punchy Entry Turbo — Timing Chain & Coolant Leaks Decide Reliability',
                strengths: ['Early 220 Nm torque feels effortless in daily traffic.', 'Readily available independent BMW specialist parts and knowledge.'],
                watchouts: ['Stretched timing chain, brittle plastic coolant return pipe, and valve-stem seal oil burn.', 'High-pressure fuel pump and thermostat housings age noticeably past 100,000 km.'],
                beforeYouBuy: [
                  'Start completely cold and listen for metallic timing chain rattle for 5–10 seconds.',
                  'Inspect the front of the block and coolant tank for dried white coolant residue.',
                  'Confirm 10–12k km oil changes and smooth idle with no blue exhaust smoke.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: 'Short 10–12k km oil intervals', cost: '€180–€250', ifIgnored: 'Faster chain tensioner wear', damageCost: '€1,400+' },
                  { tier: 'yellow', km: '50,000–90,000 km / 3–6 yrs', action: 'Spark plugs, coils & coolant cap check', cost: '€240–€380', ifIgnored: 'Misfires under boost', damageCost: '€750+' },
                  { tier: 'orange', km: '90,000–125,000 km / 6–8 yrs', action: 'Thermostat housing & turbo coolant line', cost: '€380–€650', ifIgnored: 'Sudden coolant loss', damageCost: '€1,800+' },
                  { tier: 'red', km: '115,000–155,000 km / 7–10 yrs', action: 'Preventive timing chain kit if noisy', cost: '€1,200–€1,850', ifIgnored: 'Chain jump damages valves', damageCost: '€3,800–€5,200' },
                  { tier: 'orange', km: '140,000–185,000 km / 9–12 yrs', action: 'Valve cover gasket & intake carbon clean', cost: '€420–€720', ifIgnored: 'Oil leaks & rough idle', damageCost: '€1,200+' },
                  { tier: 'red', km: '180,000–230,000+ km / 11–15 yrs', action: 'Valve stem seals & turbo wastegate check', cost: '€1,100–€1,900', ifIgnored: 'Heavy oil burning & cat damage', damageCost: '€2,800+' }
                ]
              },
              de: {
                headline: 'Spritziger Einstiegs-Turbo — Steuerkette & Kühlwasser entscheiden',
                strengths: ['Frühe 220 Nm sorgen für angenehmen Durchzug im Alltag.', 'Breite Ersatzteilversorgung und viele freie BMW-Spezialisten.'],
                watchouts: ['Gelängte Steuerkette, spröde Kühlwasser-Rücklaufleitungen und Ventilschaftdichtungen.', 'Thermostatgehäuse und Hochdruckpumpe altern spürbar ab 100.000 km.'],
                beforeYouBuy: [
                  'Absolut kalt starten und 5–10 Sekunden auf metallisches Kettenrasseln achten.',
                  'Ausgleichsbehälter und Motorblock auf weiße Kühlmittel-Rückstände prüfen.',
                  'Kurze 10–12 Tkm-Ölwechsel und blaufreies Abgas nach Leerlauf prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: 'Öl alle 10–12 Tkm wechseln', cost: '180–250 €', ifIgnored: 'Schnellerer Kettenspanner-Verschleiß', damageCost: '1.400 €+' },
                  { tier: 'yellow', km: '50.000–90.000 km / 3–6 J.', action: 'Zündkerzen, Spulen & Kühlmitteldeckel', cost: '240–380 €', ifIgnored: 'Zündaussetzer unter Last', damageCost: '750 €+' },
                  { tier: 'orange', km: '90.000–125.000 km / 6–8 J.', action: 'Thermostat & Turbo-Kühlmittelleitung', cost: '380–650 €', ifIgnored: 'Plötzlicher Kühlmittelverlust', damageCost: '1.800 €+' },
                  { tier: 'red', km: '115.000–155.000 km / 7–10 J.', action: 'Steuerkettensatz bei Geräuschen', cost: '1.200–1.850 €', ifIgnored: 'Kettenübersprung / Motorschaden', damageCost: '3.800–5.200 €' },
                  { tier: 'orange', km: '140.000–185.000 km / 9–12 J.', action: 'Ventildeckeldichtung & Einlassreinigung', cost: '420–720 €', ifIgnored: 'Ölverlust & unrunder Lauf', damageCost: '1.200 €+' },
                  { tier: 'red', km: '180.000–230.000+ km / 11–15 J.', action: 'Ventilschaftdichtungen & Turbo-Wastegate', cost: '1.100–1.900 €', ifIgnored: 'Hoher Ölverbrauch & Kat-Schaden', damageCost: '2.800 €+' }
                ]
              },
              ru: {
                headline: 'Бодрый базовый турбо — всё решают цепь ГРМ и система охлаждения',
                strengths: ['Ранние 220 Н·м дают лёгкий разгон в городе.', 'Много запчастей и профильных сервисов.'],
                watchouts: ['Растяжение цепи, хрупкие трубки охлаждения и маслосъёмные колпачки.', 'Корпус термостата и ТНВД требуют внимания после 100 тыс. км.'],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и послушайте треск цепи первые 5–10 секунд.',
                  'Осмотрите бачок и блок на следы высохшего антифриза.',
                  'Уточните интервал замены масла (10–12 тыс. км) и отсутствие синего дыма.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Замена масла каждые 10–12 тыс. км', cost: '€180–250', ifIgnored: 'Износ натяжителя цепи', damageCost: '€1 400+' },
                  { tier: 'yellow', km: '50–90 тыс. км / 3–6 лет', action: 'Свечи, катушки и крышка бачка ОЖ', cost: '€240–380', ifIgnored: 'Пропуски под нагрузкой', damageCost: '€750+' },
                  { tier: 'orange', km: '90–125 тыс. км / 6–8 лет', action: 'Термостат и трубка охлаждения турбины', cost: '€380–650', ifIgnored: 'Резкая утечка антифриза', damageCost: '€1 800+' },
                  { tier: 'red', km: '115–155 тыс. км / 7–10 лет', action: 'Комплект цепи ГРМ при шуме', cost: '€1 200–1 850', ifIgnored: 'Перескок цепи', damageCost: '€3 800–5 200' },
                  { tier: 'orange', km: '140–185 тыс. км / 9–12 лет', action: 'Прокладка крышки и чистка впуска', cost: '€420–720', ifIgnored: 'Течи масла и нагар', damageCost: '€1 200+' },
                  { tier: 'red', km: '180–230+ тыс. км / 11–15 лет', action: 'Колпачки и вестгейт турбины', cost: '€1 100–1 900', ifIgnored: 'Жор масла и катализатор', damageCost: '€2 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['Crisp GS6 6-MT', 'ZF 8HP Opt.'], de: ['Knackige 6-Gang', 'ZF 8HP opt.'], ru: ['Чёткая 6-МКПП', 'Опц. ZF 8HP'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['Galvanized Shell', 'Tight Fit'], de: ['Verzinkter Aufbau', 'Solide Bauweise'], ru: ['Оцинкованный кузов', 'Крепкая сборка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['iDrive Solid', 'Low Fault Rate'], de: ['iDrive solide', 'Wenig Störungen'], ru: ['Надёжный iDrive', 'Мало сбоев'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Quiet ~68 dB', 'Firm on Runflat'], de: ['Ruhig ~68 dB', 'Straff auf Runflat'], ru: ['Тихий ~68 дБ', 'Жёстко на Runflat'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['Driver Cockpit', 'Rotary iDrive'], de: ['Fahrer-Cockpit', 'iDrive-Regler'], ru: ['Кокпит водителя', 'Шайба iDrive'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['10.9m Turning', 'PDC Advisable'], de: ['10,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 10,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.6, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Row', 'High Tunnel'], de: ['Knapper Fond', 'Hoher Tunnel'], ru: ['Тесно сзади', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['360L Boot', '60/40 Split'], de: ['360L Kofferraum', '60/40 klappbar'], ru: ['Багажник 360 л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.9, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 7.2, badges: { en: ['8.5s 0–100 km/h', '210 km/h Vmax'], de: ['8,5s 0–100 km/h', '210 km/h Vmax'], ru: ['8,5с до 100 км/ч', '210 км/ч'] } },
          midRangeTorquePassing: { score: 6.2, badges: { en: ['220 Nm @ 1,350', 'Early Boost'], de: ['220 Nm ab 1.350', 'Früher Schub'], ru: ['220 Н·м с 1 350', 'Ранний наддув'] } },
          handlingAgility: { score: 8.7, badges: { en: ['50:50 RWD', 'Agile Turn-In'], de: ['50:50 Heckantrieb', 'Agiles Einlenken'], ru: ['Задний 50:50', 'Острый вход'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.8m', 'Firm Pedal'], de: ['4× Scheiben · ~34,8m', 'Präzises Pedal'], ru: ['4× диски · ~34,8м', 'Точная педаль'] } },
          efficiencyFuel: { score: 6.8, badges: { en: ['6.4–7.2 L/100km', '760 km Range'], de: ['6,4–7,2 L/100km', '760 km Reichweite'], ru: ['6,4–7,2 л/100 км', 'Запас 760 км'] } },
          taxInsuranceNorm: { score: 7.1, badges: { en: ['Euro 5 Petrol', 'Low Tax Tier'], de: ['Euro 5 Benziner', 'Günstige Steuer'], ru: ['Euro 5 Бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 6.4,
            badges: { en: ['Watch N13 Chain', 'BMW Part Prices'], de: ['N13-Kette prüfen', 'BMW-Teilepreise'], ru: ['Проверь цепь N13', 'Цены BMW'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, coils & coolant check', de: 'Zündkerzen, Spulen & Kühlmittel prüfen', ru: 'Свечи, катушки и антифриз' }, cost: '€240–€380' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 тыс. км / 6 лет' }, action: { en: 'Thermostat housing & coolant pipes', de: 'Thermostatgehäuse & Kühlschläuche', ru: 'Термостат и патрубки ОЖ' }, cost: '€380–€650' }
              ],
              critical: [
                { when: { en: '115,000–155,000 km', de: '115.000–155.000 km', ru: '115–155 тыс. км' }, action: { en: 'N13 timing chain & tensioner kit', de: 'N13-Steuerkettensatz & Spanner', ru: 'Замена цепи ГРМ N13' }, cost: '€1,200–€1,850', risk: { en: 'Chain skip damages valves', de: 'Kettenübersprung / Motorschaden', ru: 'Перескок цепи и клапаны' }, damage: '€3,800–€5,200' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'Valve stem seals oil-burn repair', de: 'Ventilschaftdichtungen erneuern', ru: 'Замена маслосъёмных колпачков' }, cost: '€1,100–€1,800', risk: { en: 'Severe oil loss & cat failure', de: 'Ölverbrauch & Kat-Schaden', ru: 'Жор масла и выход катализатора' }, damage: '€2,600+' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Strong Demand', 'Easy Resale'], de: ['Starke Nachfrage', 'Guter Verkauf'], ru: ['Хороший спрос', 'Ликвидный'] } }
        }
      },

      // 2. 118i (B38 136 HP) — DEFAULT
      {
        id: '118i-b38-136',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '8-at',
            estUsedPrice: '€13,900',
            specOverrides: { sprint0100: '8.7 s', topSpeed: '210 km/h', realWorldFuel: '6.1–6.9 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.2, badges: { en: ['8.7s 0–100 km/h', '210 km/h Vmax'], de: ['8,7s 0–100 km/h', '210 km/h Vmax'], ru: ['8,7с до 100 км/ч', '210 км/ч'] } },
              efficiencyFuel: { score: 7.1, badges: { en: ['6.1–6.9 L/100km', '800 km Range'], de: ['6,1–6,9 L/100km', '800 km Reichweite'], ru: ['6,1–6,9 л/100 км', 'Запас 800 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-b38',
        dossierGroup: 'f20-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 136,
        drivetrain: 'RWD',
        engineBadge: '118i (1.5T B38) • 136 HP',
        engineSubLabel: {
          en: 'B38B15 Turbo-Petrol (03/2015–06/2019) • 6-MT / ZF 8-AT',
          de: 'B38B15 Turbobenziner (03/2015–06/2019) • 6-Gang / ZF 8-AT',
          ru: 'B38B15 Турбобензин (03/2015–06/2019) • 6-МКПП / ZF 8-AT'
        },
        originalMsrp: { en: '€26,950 New', de: '26.950 € Neu', ru: '€26 950 новый' },
        estUsedPrice: '€12,900',
        perkLabel: { en: 'LCI Sweet Spot • Modern Euro 6', de: 'LCI-Sweet-Spot • Euro-6-Technik', ru: 'Золотой стандарт LCI • Euro 6' },
        remarkablePositives: {
          en: [
            'LCI B38 block vastly more reliable than early N13',
            'Crisp 50:50 rear-drive agility with zero torque steer',
            'Clean Euro 6 compliance and low annual tax',
            'Punchy 220 Nm torque feels eager in city driving',
            'Optional ZF 8HP delivers near-seamless shifts'
          ],
          de: [
            'LCI-B38-Motor deutlich solider als der frühe N13',
            'Agiles 50:50-Heckantrieb-Handling ohne Lenkeinflüsse',
            'Saubere Euro-6-Norm und günstige Jahressteuer',
            'Kräftige 220 Nm wirken im Stadtverkehr sehr munter',
            'Optionale ZF-8HP-Automatik schaltet nahezu ruckfrei'
          ],
          ru: [
            'Мотор B38 (LCI) намного надёжнее раннего N13',
            'Эталонная управляемость 50:50 на заднем приводе',
            'Чистый Euro 6 и невысокий годовой налог',
            'Тяговитые 220 Н·м бодры в городском потоке',
            'Опциональный ZF 8HP переключается незаметно'
          ]
        },
        notableNegatives: {
          en: [
            'Three-cylinder thrum noticeable on cold idle',
            'Tight rear legroom and high center floor tunnel',
            'Smaller 360 L boot than FWD compact rivals',
            'Check plastic oil filter housing for coolant leaks',
            'Stiff urban ride when fitted with runflat tyres'
          ],
          de: [
            'Dreizylinder-Klang im kalten Leerlauf leicht hörbar',
            'Knappe Beinfreiheit hinten durch hohen Tunnel',
            'Mit 360 L kleinerer Kofferraum als beim Golf',
            'Kunststoff-Ölfiltergehäuse auf Lecks prüfen',
            'Mit Runflat-Reifen spürbar straff in der Stadt'
          ],
          ru: [
            'Лёгкий звук 3 цилиндров на холодном запуске',
            'Тесный задний ряд из-за высокого тоннеля',
            'Багажник 360 л скромнее переднеприводных rivals',
            'Пластиковый корпус маслофильтра требует осмотра',
            'Жёсткость на городских стыках с шинами Runflat'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5L I3 Turbo (B38B15)', de: '1.5L Dreizylinder Turbo (B38)', ru: '1.5L R3 Турбо (B38B15)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '1,300 kg',
          sprint0100: '8.5 s',
          topSpeed: '210 km/h',
          peakTorque: '220 Nm @ 1,250 rpm',
          passingPunch: { en: 'Lively · Broad Low-End Pull', de: 'Lebhaft · Früher Durchzug', ru: 'Живая · Тяга с низов' },
          realWorldFuel: '5.9–6.7 L/100km',
          tankRange: '52 L (~825 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['Modular B38 Block', 'Check Oil Housing'], de: ['Modularer B38', 'Ölfiltergehäuse'], ru: ['Блок B38', 'Корпус фильтра'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.5L Inline-3 Turbo (B38B15)', de: '1.5L Dreizylinder Turbo (B38B15)', ru: '1.5L R3 турбо (B38B15)' } },
                  { k: 'engineCode', v: 'B38B15' },
                  { k: 'displacement', v: '1,499 cc' },
                  { k: 'output', v: { en: '100 kW (136 HP)', de: '100 kW (136 PS)', ru: '100 кВт (136 л.с.)' } }
                ],
                note: { en: 'Closed-deck modular three-cylinder — major durability leap over the earlier N13 engine.', de: 'Geschlossener modularer Dreizylinder — großer Haltbarkeitssprung gegenüber dem N13.', ru: 'Модульный 3-цилиндровый блок с закрытой рубашкой — большой шаг вперёд по ресурсу.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Modern Modular B38 — Smartest Daily Petrol in the F20 Lineup',
                strengths: ['Closed-deck block and rear timing chain show far fewer issues than N13.', 'Strong 220 Nm low-end torque from just 1,250 rpm feels punchier than spec sheet suggests.'],
                watchouts: ['Plastic oil filter housing / heat exchanger can crack past 80–120k km, mixing oil or leaking coolant.', 'Motor mounts wear slightly faster than 4-cylinder models due to 3-cylinder vibration.'],
                beforeYouBuy: [
                  'Inspect the oil filter housing area for pink/blue coolant crust or oil seepage.',
                  'Check engine mount vibration at warm idle in gear (especially ZF 8HP cars).',
                  'Verify smooth cold start and stamped annual/15k km oil-change history.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–55,000 km / 1–3 yrs', action: '12–15k km oil changes', cost: '€180–€250', ifIgnored: 'Faster direct-injection deposit buildup', damageCost: '€600+' },
                  { tier: 'yellow', km: '55,000–95,000 km / 3–6 yrs', action: 'Spark plugs, air filter & coolant check', cost: '€220–€340', ifIgnored: 'Rough idle & ignition coil stress', damageCost: '€650+' },
                  { tier: 'orange', km: '85,000–130,000 km / 5–9 yrs', action: 'Oil filter housing / cooler gasket check', cost: '€480–€780', ifIgnored: 'Sudden coolant loss or oil mixing', damageCost: '€1,800+' },
                  { tier: 'orange', km: '120,000–165,000 km / 7–11 yrs', action: 'Engine mounts & water pump inspection', cost: '€420–€680', ifIgnored: 'Cabin vibration & overheating risk', damageCost: '€1,400+' },
                  { tier: 'orange', km: '160,000–210,000 km / 10–13 yrs', action: 'Intake valve cleaning & turbo lines', cost: '€450–€750', ifIgnored: 'Power loss & misfires', damageCost: '€1,200+' },
                  { tier: 'red', km: '210,000–260,000+ km / 12–16 yrs', action: 'Timing chain & clutch/DMF inspection', cost: '€1,300–€2,100', ifIgnored: 'Chain wear or driveline slip', damageCost: '€3,500+' }
                ]
              },
              de: {
                headline: 'Moderner B38-Dreizylinder — Der vernünftigste Benziner im F20',
                strengths: ['Geschlossener Block und robuste Steuerkette deutlich haltbarer als der alte N13.', 'Kräftige 220 Nm schon ab 1.250 U/min machen ihn im Alltag überraschend spritzig.'],
                watchouts: ['Kunststoff-Ölfiltergehäuse wird ab 80–120 Tkm gelegentlich undicht.', 'Motorlager altern durch die Dreizylinder-Charakteristik etwas schneller.'],
                beforeYouBuy: [
                  'Rund ums Ölfiltergehäuse auf Kühlmittelkruste oder Ölfeuchte prüfen.',
                  'Im warmen Leerlauf (besonders mit Automatik auf D) auf Vibrationen achten.',
                  'Lückenlose Ölwechsel alle 12–15 Tkm kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–55.000 km / 1–3 J.', action: 'Ölwechsel alle 12–15 Tkm', cost: '180–250 €', ifIgnored: 'Stärkere Verkokung', damageCost: '600 €+' },
                  { tier: 'yellow', km: '55.000–95.000 km / 3–6 J.', action: 'Zündkerzen, Luftfilter & Kühlmittel', cost: '220–340 €', ifIgnored: 'Aussetzer & Spulenverschleiß', damageCost: '650 €+' },
                  { tier: 'orange', km: '85.000–130.000 km / 5–9 J.', action: 'Ölfiltergehäuse & Dichtungen prüfen', cost: '480–780 €', ifIgnored: 'Kühlmittelverlust / Öl-Wasser-Mix', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '120.000–165.000 km / 7–11 J.', action: 'Motorlager & Wasserpumpe', cost: '420–680 €', ifIgnored: 'Vibrationen & Überhitzung', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '160.000–210.000 km / 10–13 J.', action: 'Einlassventile reinigen & Turboleitungen', cost: '450–750 €', ifIgnored: 'Leistungsverlust & Aussetzer', damageCost: '1.200 €+' },
                  { tier: 'red', km: '210.000–260.000+ km / 12–16 J.', action: 'Steuerkette & Kupplung/ZMS prüfen', cost: '1.300–2.100 €', ifIgnored: 'Kettenverschleiß', damageCost: '3.500 €+' }
                ]
              },
              ru: {
                headline: 'Современный B38 — самый разумный бензиновый мотор в F20',
                strengths: ['Закрытый блок и обновлённая цепь ГРМ намного надёжнее N13.', 'Уверенные 220 Н·м уже с 1 250 об/мин делают езду по городу лёгкой.'],
                watchouts: ['Пластиковый корпус маслофильтра может дать течь антифриза к 80–120 тыс. км.', 'Опоры двигателя изнашиваются чуть быстрее из-за вибраций 3 цилиндров.'],
                beforeYouBuy: [
                  'Осмотрите корпус масляного фильтра на следы антифриза и масла.',
                  'Проверьте отсутствие сильной вибрации на холостом ходу в положении D.',
                  'Убедитесь в замене масла раз в 12–15 тыс. км.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–55 тыс. км / 1–3 г.', action: 'Замена масла каждые 12–15 тыс. км', cost: '€180–250', ifIgnored: 'Ускоренный нагар', damageCost: '€600+' },
                  { tier: 'yellow', km: '55–95 тыс. км / 3–6 лет', action: 'Свечи, фильтр и проверка ОЖ', cost: '€220–340', ifIgnored: 'Пропуски зажигания', damageCost: '€650+' },
                  { tier: 'orange', km: '85–130 тыс. км / 5–9 лет', action: 'Корпус маслофильтра / теплообменник', cost: '€480–780', ifIgnored: 'Утечка ОЖ / эмульсия', damageCost: '€1 800+' },
                  { tier: 'orange', km: '120–165 тыс. км / 7–11 лет', action: 'Опоры мотора и помпа', cost: '€420–680', ifIgnored: 'Вибрации и перегрев', damageCost: '€1 400+' },
                  { tier: 'orange', km: '160–210 тыс. км / 10–13 лет', action: 'Чистка впускных клапанов', cost: '€450–750', ifIgnored: 'Потеря мощности', damageCost: '€1 200+' },
                  { tier: 'red', km: '210–260+ тыс. км / 12–16 лет', action: 'Ревизия цепи ГРМ и сцепления', cost: '€1 300–2 100', ifIgnored: 'Износ цепи', damageCost: '€3 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['Crisp GS6 6-MT', 'ZF 8HP Opt.'], de: ['Knackige 6-Gang', 'ZF 8HP opt.'], ru: ['Чёткая 6-МКПП', 'Опц. ZF 8HP'] } },
          buildQualityRust: { score: 8.1, badges: { en: ['LCI Galvanized', 'Tight Trim'], de: ['LCI Verzinkt', 'Top-Qualität'], ru: ['LCI Оцинковка', 'Крепкий салон'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['NBT Evo iDrive', 'Low Fault Rate'], de: ['NBT Evo iDrive', 'Sehr stabil'], ru: ['NBT Evo iDrive', 'Стабильная сеть'] } },
          rideNoiseComfort: { score: 7.5, badges: { en: ['Quiet ~68 dB', '3-Cyl Idle Note'], de: ['Ruhig ~68 dB', '3-Zyl. im Stand'], ru: ['Тихий ~68 дБ', 'Звук 3-цил.'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['LCI Trim Upgrade', 'Rotary iDrive'], de: ['LCI-Aufwertung', 'iDrive-Regler'], ru: ['Обновлённый LCI', 'Шайба iDrive'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['10.9m Turning', 'PDC Advisable'], de: ['10,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 10,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP', 'LED Lights Opt.'], de: ['5★ Euro NCAP', 'LED-Licht opt.'], ru: ['5★ Euro NCAP', 'Опц. LED-фары'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Row', 'High Tunnel'], de: ['Knapper Fond', 'Hoher Tunnel'], ru: ['Тесно сзади', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['360L Boot', '60/40 Split'], de: ['360L Kofferraum', '60/40 klappbar'], ru: ['Багажник 360 л', 'Спинка 60/40'] } },
          payloadTowing: { score: 7.1, badges: { en: ['1,300 kg Braked', '75 kg Roof'], de: ['1.300 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 300 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 7.2, badges: { en: ['8.5s 0–100 km/h', '210 km/h Vmax'], de: ['8,5s 0–100 km/h', '210 km/h Vmax'], ru: ['8,5с до 100 км/ч', '210 км/ч'] } },
          midRangeTorquePassing: { score: 6.2, badges: { en: ['220 Nm @ 1,250', 'Low-End Pull'], de: ['220 Nm ab 1.250', 'Früher Zug'], ru: ['220 Н·м с 1 250', 'Тяга с низов'] } },
          handlingAgility: { score: 8.8, badges: { en: ['50:50 RWD', 'Light Nose'], de: ['50:50 Heckantrieb', 'Leichte Front'], ru: ['Задний 50:50', 'Лёгкий нос'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.8m', 'Firm Pedal'], de: ['4× Scheiben · ~34,8m', 'Präzises Pedal'], ru: ['4× диски · ~34,8м', 'Точная педаль'] } },
          efficiencyFuel: { score: 7.3, badges: { en: ['5.9–6.7 L/100km', '825 km Range'], de: ['5,9–6,7 L/100km', '825 km Reichweite'], ru: ['5,9–6,7 л/100 км', 'Запас 825 км'] } },
          taxInsuranceNorm: { score: 7.6, badges: { en: ['Euro 6 Petrol', 'Low Tax Tier'], de: ['Euro 6 Benziner', 'Günstige Steuer'], ru: ['Euro 6 Бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Solid B38 Base', 'BMW Parts Tier'], de: ['Solider B38', 'BMW-Teileniveau'], ru: ['Крепкий B38', 'Цены BMW'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, coolant check & belt inspect', de: 'Zündkerzen, Kühlmittel & Riemen prüfen', ru: 'Свечи, антифриз и ремень' }, cost: '€220–€340' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Engine mounts & drive belt refresh', de: 'Motorlager & Keilrippenriemen', ru: 'Опоры мотора и приводной ремень' }, cost: '€380–€620' }
              ],
              critical: [
                { when: { en: '85,000–130,000 km', de: '85.000–130.000 km', ru: '85–130 тыс. км' }, action: { en: 'Plastic oil filter housing / cooler', de: 'Kunststoff-Ölfiltergehäuse / Kühler', ru: 'Корпус маслофильтра / теплообменник' }, cost: '€480–€780', risk: { en: 'Coolant leak / oil-water mix', de: 'Kühlmittelverlust / Öl-Wasser-Mix', ru: 'Утечка ОЖ или эмульсия' }, damage: '€1,800–€2,600' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'Water pump & thermostat module', de: 'Wasserpumpe & Wärmemanagement-Modul', ru: 'Помпа и термостатный модуль' }, cost: '€450–€720', risk: { en: 'Overheating under load', de: 'Überhitzung unter Last', ru: 'Перегрев под нагрузкой' }, damage: '€1,600+' }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: { en: ['High LCI Demand', 'Strong Resale'], de: ['Hohe Nachfrage', 'Guter Werterhalt'], ru: ['Высокий спрос', 'Ликвидный'] } }
        }
      },

      // 3. 120i (B48 184 HP)
      {
        id: '120i-b48-184',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '8-at',
            estUsedPrice: '€17,500',
            specOverrides: { sprint0100: '7.1 s', topSpeed: '225 km/h', realWorldFuel: '6.6–7.4 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.3, badges: { en: ['7.1s 0–100 km/h', '225 km/h Vmax'], de: ['7,1s 0–100 km/h', '225 km/h Vmax'], ru: ['7,1с до 100 км/ч', '225 км/ч'] } },
              efficiencyFuel: { score: 6.6, badges: { en: ['6.6–7.4 L/100km', '740 km Range'], de: ['6,6–7,4 L/100km', '740 km Reichweite'], ru: ['6,6–7,4 л/100 км', 'Запас 740 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-b48',
        dossierGroup: 'f20-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 184,
        drivetrain: 'RWD',
        engineBadge: '120i (2.0T B48) • 184 HP',
        engineSubLabel: {
          en: 'B48B20 Turbo-Petrol (07/2016–06/2019) • 6-MT / ZF 8-AT',
          de: 'B48B20 Turbobenziner (07/2016–06/2019) • 6-Gang / ZF 8-AT',
          ru: 'B48B20 Турбобензин (07/2016–06/2019) • 6-МКПП / ZF 8-AT'
        },
        originalMsrp: { en: '€30,900 New', de: '30.900 € Neu', ru: '€30 900 новый' },
        estUsedPrice: '€16,500',
        perkLabel: { en: 'Warm-Hatch Punch • Robust B48', de: 'Souveräner Durchzug • Starker B48', ru: 'Резвый B48 • Задний привод' },
        remarkablePositives: {
          en: [
            'Robust B48 modular 2.0T with strong reliability record',
            'Brisk 7.1s sprint pairs perfectly with 50:50 RWD',
            'Smoother 4-cylinder refinement than 118i B38',
            'Clean Euro 6 / 6d-TEMP emissions for city access',
            'Strong used demand holds resale value firmly'
          ],
          de: [
            'Robuster B48-2.0T mit sehr gutem Langzeitrang',
            'Flotte 7,1 s passen perfekt zur 50:50-Heckbalance',
            'Deutlich laufruhigerer Vierzylinder als der B38',
            'Sauberes Euro 6 / 6d-TEMP für alle Umweltzonen',
            'Starke Nachfrage sichert stabilen Restwert'
          ],
          ru: [
            'Крепкий модульный 2.0T B48 с отличной репутацией',
            'Быстрый разгон 7,1 с отлично сочетается с RWD',
            'Заметно тише и мягче 3-цилиндрового B38',
            'Чистый Euro 6 для любых городских зон',
            'Высокий спрос хорошо держит остаточную цену'
          ]
        },
        notableNegatives: {
          en: [
            'Noticeably pricier used than comparable 118i cars',
            'Plastic oil filter housing & water pump age issues',
            'Tight rear bench legroom and prominent floor tunnel',
            '360 L boot trails FWD compact hatchback peers',
            'Higher insurance class than 136 HP base models'
          ],
          de: [
            'Gebraucht spürbar teurer als vergleichbare 118i',
            'Kunststoff-Ölfiltergehäuse und Wasserpumpe prüfen',
            'Knapper Fondplatz und hoher Kardantunnel',
            '360-L-Kofferraum kleiner als bei Fronttrieblern',
            'Höhere Versicherungsklasse als beim 118i'
          ],
          ru: [
            'Заметно дороже на вторичке, чем 118i',
            'Корпус маслофильтра и помпа требуют контроля',
            'Тесный второй ряд и высокий тоннель',
            'Багажник 360 л меньше переднеприводных rivals',
            'Страховка дороже базовых версий'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo (B48B20)', de: '2.0L Reihenvierzylinder Turbo (B48)', ru: '2.0L R4 Турбо (B48B20)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '1,300 kg',
          sprint0100: '7.1 s',
          topSpeed: '225 km/h',
          peakTorque: '270 Nm @ 1,350 rpm',
          passingPunch: { en: 'Strong · Effortless Autobahn Pull', de: 'Kräftig · Souveräner Durchzug', ru: 'Уверенная · Лёгкий обгон' },
          realWorldFuel: '6.5–7.3 L/100km',
          tankRange: '52 L (~750 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['Robust B48 Block', 'Check Cooling'], de: ['Robuster B48', 'Kühlung prüfen'], ru: ['Крепкий B48', 'Проверь ОЖ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo (B48B20)', de: '2.0L Reihenvierzylinder Turbo (B48B20)', ru: '2.0L R4 турбо (B48B20)' } },
                  { k: 'engineCode', v: 'B48B20' },
                  { k: 'displacement', v: '1,998 cc' },
                  { k: 'output', v: { en: '135 kW (184 HP)', de: '135 kW (184 PS)', ru: '135 кВт (184 л.с.)' } }
                ],
                note: { en: 'Closed-deck B48 four-cylinder sharing architecture with the B58 — smooth, quick, and durable.', de: 'Geschlossener B48-Vierzylinder mit B58-Architektur — laufruhig, stark und haltbar.', ru: 'Блок B48 с закрытой рубашкой на базе архитектуры B58 — тихий, бодрый и ресурсный.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Robust B48 2.0T — The Best All-Round Petrol F20',
                strengths: ['Closed-deck block handles everyday stress effortlessly with strong tuning reserve.', 'Silky refinement and effortless 270 Nm midrange pull.'],
                watchouts: ['Plastic oil filter housing, coolant expansion vent hose, and water pump bracket can leak past 90,000 km.', 'Verify no aggressive aftermarket tune if prioritizing longevity.'],
                beforeYouBuy: [
                  'Check coolant level and look around the oil filter housing for dried residue.',
                  'Inspect the thin coolant vent hose running across the engine bay for brittleness.',
                  'Confirm clean stock software history and 12–15k km oil changes.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12–15k km oil changes', cost: '€190–€260', ifIgnored: 'Faster deposit buildup', damageCost: '€700+' },
                  { tier: 'yellow', km: '60,000–100,000 km / 3–6 yrs', action: 'Spark plugs & brittle vent hose check', cost: '€240–€380', ifIgnored: 'Coolant leak / misfire', damageCost: '€850+' },
                  { tier: 'orange', km: '90,000–135,000 km / 5–9 yrs', action: 'Oil filter housing & heat exchanger', cost: '€520–€820', ifIgnored: 'Oil-coolant mixing / leak', damageCost: '€2,000+' },
                  { tier: 'orange', km: '125,000–170,000 km / 7–11 yrs', action: 'Water pump & thermostat bracket', cost: '€480–€780', ifIgnored: 'Overheating risk', damageCost: '€1,600+' },
                  { tier: 'orange', km: '165,000–215,000 km / 10–13 yrs', action: 'Intake valve clean & turbo lines', cost: '€480–€800', ifIgnored: 'Power loss / misfires', damageCost: '€1,400+' },
                  { tier: 'red', km: '215,000–270,000+ km / 13–16 yrs', action: 'Timing chain & ZF/clutch inspection', cost: '€1,400–€2,200', ifIgnored: 'Chain stretch / slip', damageCost: '€3,800+' }
                ]
              },
              de: {
                headline: 'Robuster B48-2.0T — Der beste Allround-Benziner im F20',
                strengths: ['Geschlossener Block bietet enorme Standfestigkeit und viel Laufkultur.', '270 Nm sorgen für mühelose Überholmanöver auf Landstraße und Autobahn.'],
                watchouts: ['Ölfiltergehäuse, Entlüftungs-Kühlschlauch und Wasserpumpe ab 90.000 km prüfen.', 'Auf unverbastelten Serienzustand achten.'],
                beforeYouBuy: [
                  'Kühlmittelstand und Bereich um das Ölfiltergehäuse auf Rückstände prüfen.',
                  'Dünne Kunststoff-Entlüftungsleitung quer im Motorraum auf Sprödigkeit kontrollieren.',
                  'Ölwechsel alle 12–15 Tkm und saubere Software-Historie verifizieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12–15 Tkm', cost: '190–260 €', ifIgnored: 'Stärkere Verkokung', damageCost: '700 €+' },
                  { tier: 'yellow', km: '60.000–100.000 km / 3–6 J.', action: 'Zündkerzen & Entlüftungsleitung', cost: '240–380 €', ifIgnored: 'Kühlmittelverlust / Aussetzer', damageCost: '850 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 5–9 J.', action: 'Ölfiltergehäuse & Wärmetauscher', cost: '520–820 €', ifIgnored: 'Öl-Wasser-Vermischung', damageCost: '2.000 €+' },
                  { tier: 'orange', km: '125.000–170.000 km / 7–11 J.', action: 'Wasserpumpe & Thermostatmodul', cost: '480–780 €', ifIgnored: 'Überhitzungsrisiko', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '165.000–215.000 km / 10–13 J.', action: 'Einlassventile reinigen', cost: '480–800 €', ifIgnored: 'Leistungsverlust', damageCost: '1.400 €+' },
                  { tier: 'red', km: '215.000–270.000+ km / 13–16 J.', action: 'Steuerkette & Getriebe prüfen', cost: '1.400–2.200 €', ifIgnored: 'Kettenverschleiß', damageCost: '3.800 €+' }
                ]
              },
              ru: {
                headline: 'Крепкий B48 2.0T — лучший универсальный бензиновый F20',
                strengths: ['Закрытый блок держит нагрузки с огромным запасом и работает очень мягко.', '270 Н·м дают лёгкие обгоны на любой скорости.'],
                watchouts: ['Корпус маслофильтра, тонкая трубка ОЖ и помпа требуют осмотра после 90 тыс. км.', 'Лучше искать экземпляр без агрессивного чип-тюнинга.'],
                beforeYouBuy: [
                  'Проверьте уровень ОЖ и отсутствие подтёков у корпуса маслофильтра.',
                  'Осмотрите тонкий пластиковый шланг вентиляции ОЖ на хрупкость.',
                  'Подтвердите историю замен масла каждые 12–15 тыс. км.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло каждые 12–15 тыс. км', cost: '€190–260', ifIgnored: 'Ускоренный нагар', damageCost: '€700+' },
                  { tier: 'yellow', km: '60–100 тыс. км / 3–6 лет', action: 'Свечи и шланг вентиляции ОЖ', cost: '€240–380', ifIgnored: 'Утечка антифриза', damageCost: '€850+' },
                  { tier: 'orange', km: '90–135 тыс. км / 5–9 лет', action: 'Корпус маслофильтра / теплообменник', cost: '€520–820', ifIgnored: 'Эмульсия / течь', damageCost: '€2 000+' },
                  { tier: 'orange', km: '125–170 тыс. км / 7–11 лет', action: 'Помпа и термостат', cost: '€480–780', ifIgnored: 'Перегрев мотора', damageCost: '€1 600+' },
                  { tier: 'orange', km: '165–215 тыс. км / 10–13 лет', action: 'Чистка впускных клапанов', cost: '€480–800', ifIgnored: 'Потеря тяги', damageCost: '€1 400+' },
                  { tier: 'red', km: '215–270+ тыс. км / 13–16 лет', action: 'Проверка цепи ГРМ и КПП', cost: '€1 400–2 200', ifIgnored: 'Растяжение цепи', damageCost: '€3 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Crisp GS6 6-MT', 'ZF 8HP Opt.'], de: ['Knackige 6-Gang', 'ZF 8HP opt.'], ru: ['Чёткая 6-МКПП', 'Опц. ZF 8HP'] } },
          buildQualityRust: { score: 8.1, badges: { en: ['LCI Galvanized', 'Tight Trim'], de: ['LCI Verzinkt', 'Top-Qualität'], ru: ['LCI Оцинковка', 'Крепкий салон'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['NBT Evo iDrive', 'Low Fault Rate'], de: ['NBT Evo iDrive', 'Sehr stabil'], ru: ['NBT Evo iDrive', 'Стабильная сеть'] } },
          rideNoiseComfort: { score: 7.7, badges: { en: ['Quiet ~68 dB', 'Smooth 4-Cyl'], de: ['Ruhig ~68 dB', 'Laufruhiger R4'], ru: ['Тихий ~68 дБ', 'Мягкий R4'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['LCI Trim Upgrade', 'Rotary iDrive'], de: ['LCI-Aufwertung', 'iDrive-Regler'], ru: ['Обновлённый LCI', 'Шайба iDrive'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['10.9m Turning', 'PDC Advisable'], de: ['10,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 10,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP', 'LED Lights Opt.'], de: ['5★ Euro NCAP', 'LED-Licht opt.'], ru: ['5★ Euro NCAP', 'Опц. LED-фары'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Row', 'High Tunnel'], de: ['Knapper Fond', 'Hoher Tunnel'], ru: ['Тесно сзади', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['360L Boot', '60/40 Split'], de: ['360L Kofferraum', '60/40 klappbar'], ru: ['Багажник 360 л', 'Спинка 60/40'] } },
          payloadTowing: { score: 7.1, badges: { en: ['1,300 kg Braked', '75 kg Roof'], de: ['1.300 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 300 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 8.3, badges: { en: ['7.1s 0–100 km/h', '225 km/h Vmax'], de: ['7,1s 0–100 km/h', '225 km/h Vmax'], ru: ['7,1с до 100 км/ч', '225 км/ч'] } },
          midRangeTorquePassing: { score: 7.1, badges: { en: ['270 Nm @ 1,350', 'Broad Torque'], de: ['270 Nm ab 1.350', 'Satter Zug'], ru: ['270 Н·м с 1 350', 'Широкая полка'] } },
          handlingAgility: { score: 8.9, badges: { en: ['50:50 RWD', 'Sharp Turn-In'], de: ['50:50 Heckantrieb', 'Agiles Einlenken'], ru: ['Задний 50:50', 'Острый вход'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.5m', 'Strong Bite'], de: ['4× Scheiben · ~34,5m', 'Starker Biss'], ru: ['4× диски · ~34,5м', 'Мощный тормоз'] } },
          efficiencyFuel: { score: 6.7, badges: { en: ['6.5–7.3 L/100km', '750 km Range'], de: ['6,5–7,3 L/100km', '750 km Reichweite'], ru: ['6,5–7,3 л/100 км', 'Запас 750 км'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 6 Petrol', '184 HP Class'], de: ['Euro 6 Benziner', '184-PS-Klasse'], ru: ['Euro 6 Бензин', 'Класс 184 л.с.'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Durable B48 Base', 'BMW Parts Tier'], de: ['Robuster B48', 'BMW-Teileniveau'], ru: ['Крепкий B48', 'Цены BMW'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs & coolant vent hose check', de: 'Zündkerzen & Kühlmittel-Entlüftungsleitung', ru: 'Свечи и шланг вентиляции ОЖ' }, cost: '€240–€380' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Drive belt, tensioner & brake fluid', de: 'Keilrippenriemen, Spanner & Bremsflüssigkeit', ru: 'Ремень, натяжитель и тормозная' }, cost: '€290–€460' }
              ],
              critical: [
                { when: { en: '90,000–135,000 km', de: '90.000–135.000 km', ru: '90–135 тыс. км' }, action: { en: 'Oil filter housing & heat exchanger', de: 'Ölfiltergehäuse & Wärmetauscher', ru: 'Корпус маслофильтра / теплообменник' }, cost: '€520–€820', risk: { en: 'Coolant leak / oil-water mix', de: 'Kühlmittelverlust / Öl-Wasser-Mix', ru: 'Утечка ОЖ или эмульсия' }, damage: '€2,000–€2,900' },
                { when: { en: '125,000–170,000 km', de: '125.000–170.000 km', ru: '125–170 тыс. км' }, action: { en: 'Water pump & thermostat module', de: 'Wasserpumpe & Thermostatmodul', ru: 'Помпа и термостатный модуль' }, cost: '€480–€780', risk: { en: 'Overheating under boost', de: 'Überhitzung unter Last', ru: 'Перегрев под нагрузкой' }, damage: '€1,600+' }
              ]
            }
          },
          depreciationResale: { score: 9.1, badges: { en: ['Strong Demand', 'High Resale'], de: ['Hohe Nachfrage', 'Starker Restwert'], ru: ['Высокий спрос', 'Ликвидный'] } }
        }
      },

      // 4. 125i (B48 224 HP)
      {
        id: '125i-b48-224',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '8-at',
            estUsedPrice: '€20,200',
            specOverrides: { sprint0100: '6.1 s', topSpeed: '243 km/h', realWorldFuel: '6.8–7.7 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.9, badges: { en: ['6.1s 0–100 km/h', '243 km/h Vmax'], de: ['6,1s 0–100 km/h', '243 km/h Vmax'], ru: ['6,1с до 100 км/ч', '243 км/ч'] } },
              efficiencyFuel: { score: 6.4, badges: { en: ['6.8–7.7 L/100km', '715 km Range'], de: ['6,8–7,7 L/100km', '715 km Reichweite'], ru: ['6,8–7,7 л/100 км', 'Запас 715 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-b48',
        dossierGroup: 'f20-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 224,
        drivetrain: 'RWD',
        engineBadge: '125i (2.0T B48) • 224 HP',
        engineSubLabel: {
          en: 'B48B20 Turbo-Petrol (07/2016–06/2019) • 6-MT / ZF 8-AT',
          de: 'B48B20 Turbobenziner (07/2016–06/2019) • 6-Gang / ZF 8-AT',
          ru: 'B48B20 Турбобензин (07/2016–06/2019) • 6-МКПП / ZF 8-AT'
        },
        originalMsrp: { en: '€34,900 New', de: '34.900 € Neu', ru: '€34 900 новый' },
        estUsedPrice: '€19,200',
        perkLabel: { en: 'Baby Hot-Hatch Pace • 310 Nm', de: 'Fast-GTI-Tempo • 310 Nm', ru: 'Динамика хот-хэтча • 310 Н·м' },
        remarkablePositives: {
          en: [
            'Hot-hatch 6.1s pace with sleeper Advantage/M Sport look',
            'Robust B48 2.0T with strong tuning and longevity headroom',
            '310 Nm midrange paired with 50:50 rear-drive poise',
            'Clean Euro 6 emissions without M140i running costs',
            'Rare spec keeps resale value remarkably firm'
          ],
          de: [
            'GTI-Tempo (6,1 s) in dezenter F20-Optik',
            'Robuster B48-2.0T mit viel Reserve und Standfestigkeit',
            '310 Nm Durchzug kombiniert mit 50:50-Heckantrieb',
            'Sauberes Euro 6 ohne die laufenden M140i-Kosten',
            'Seltene Motorisierung mit starkem Werterhalt'
          ],
          ru: [
            'Разгон 6,1 с на уровне хот-хэтчей в строгом кузове',
            'Крепкий B48 2.0T с отличным запасом надёжности',
            '310 Н·м в сочетании с развесовкой 50:50',
            'Чистый Euro 6 без затрат уровня M140i',
            'Редкая версия отлично сохраняет цену'
          ]
        },
        notableNegatives: {
          en: [
            'Close in used price to higher-profile M135i models',
            'Same plastic oil filter housing & cooling hose checks',
            'Limited rear passenger space and 360 L boot',
            'Higher insurance & brake wear than 118i/120i',
            'Open rear diff can spin the inside tyre in wet corners'
          ],
          de: [
            'Preislich oft schon nah am stärkeren M135i',
            'Ölfiltergehäuse und Entlüftungsleitung prüfen',
            'Knapper Fondplatz und kleiner 360-L-Kofferraum',
            'Höhere Versicherungs- und Verschleißkosten',
            'Offenes Differenzial verliert bei Nässe Traktion'
          ],
          ru: [
            'По цене на вторичке уже близко к M135i',
            'Те же проверки корпуса фильтра и трубок ОЖ',
            'Тесно сзади и багажник 360 л',
            'Выше цена страховки и расходников',
            'Свободный дифференциал буксует в мокрых поворотах'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo (B48B20)', de: '2.0L Reihenvierzylinder Turbo (B48)', ru: '2.0L R4 Турбо (B48B20)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '1,300 kg',
          sprint0100: '6.1 s',
          topSpeed: '243 km/h',
          peakTorque: '310 Nm @ 1,400 rpm',
          passingPunch: { en: 'Rapid · 310 Nm Hot-Hatch Pull', de: 'Sehr flink · 310 Nm Durchzug', ru: 'Быстрая · 310 Н·м' },
          realWorldFuel: '6.7–7.5 L/100km',
          tankRange: '52 L (~730 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.0,
            badges: { en: ['Robust B48 High', 'Check Cooling'], de: ['Starker B48', 'Kühlung prüfen'], ru: ['Крепкий B48', 'Проверь ОЖ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo (B48B20)', de: '2.0L Reihenvierzylinder Turbo (B48B20)', ru: '2.0L R4 турбо (B48B20)' } },
                  { k: 'engineCode', v: 'B48B20' },
                  { k: 'displacement', v: '1,998 cc' },
                  { k: 'output', v: { en: '165 kW (224 HP)', de: '165 kW (224 PS)', ru: '165 кВт (224 л.с.)' } }
                ],
                note: { en: 'Higher-output B48 tune delivers near-hot-hatch speed in a lighter 4-cylinder package.', de: 'Stärkere B48-Ausbaustufe liefert fast Hot-Hatch-Tempo bei leichter Vorderachse.', ru: 'Старшая версия B48 дарит динамику хот-хэтча при лёгком передке.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Sleeper 224 HP B48 — Hot-Hatch Pace Without Six-Cylinder Costs',
                strengths: ['Closed-deck B48 block handles 224 HP effortlessly and loves frequent oil changes.', 'Lighter nose than 6-cylinder M135i/M140i makes turn-in super crisp.'],
                watchouts: ['Plastic oil filter housing, coolant vent line, and water pump bracket age after 90,000 km.', 'Inspect for prior ECU tunes, worn rear tyres, and stressed brakes.'],
                beforeYouBuy: [
                  'Inspect oil filter housing and coolant vent hose for seepage or crust.',
                  'Check rear tyre inner-edge wear and brake disc thickness.',
                  'Verify stock software calibration and stamped 12–15k km oil changes.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–55,000 km / 1–3 yrs', action: '12–15k km oil changes & brake fluid', cost: '€200–€280', ifIgnored: 'Faster deposit & brake wear', damageCost: '€750+' },
                  { tier: 'yellow', km: '55,000–95,000 km / 3–6 yrs', action: 'Spark plugs & coolant vent hose check', cost: '€260–€400', ifIgnored: 'Misfires or coolant leak', damageCost: '€900+' },
                  { tier: 'orange', km: '90,000–135,000 km / 5–9 yrs', action: 'Oil filter housing & heat exchanger', cost: '€520–€820', ifIgnored: 'Oil-coolant mixing / leak', damageCost: '€2,100+' },
                  { tier: 'orange', km: '125,000–170,000 km / 7–11 yrs', action: 'Water pump & thermostat module', cost: '€480–€780', ifIgnored: 'Overheating risk', damageCost: '€1,700+' },
                  { tier: 'orange', km: '165,000–215,000 km / 10–13 yrs', action: 'Intake valve clean & turbo wastegate', cost: '€520–€860', ifIgnored: 'Power loss / limp mode', damageCost: '€1,500+' },
                  { tier: 'red', km: '215,000–270,000+ km / 13–16 yrs', action: 'Timing chain & ZF/clutch inspection', cost: '€1,450–€2,250', ifIgnored: 'Chain stretch / slip', damageCost: '€4,000+' }
                ]
              },
              de: {
                headline: 'Unauffälliger 224-PS-B48 — Hot-Hatch-Tempo ohne Sechszylinder-Kosten',
                strengths: ['Geschlossener B48 verkraftet 224 PS mühelos bei pünktlichen Ölwechseln.', 'Leichtere Vorderachse als M135i/M140i sorgt für sehr agiles Einlenken.'],
                watchouts: ['Ölfiltergehäuse, Entlüftungsleitung und Wasserpumpe ab 90.000 km prüfen.', 'Auf frühere Software-Tunings und beanspruchte Bremsen achten.'],
                beforeYouBuy: [
                  'Ölfiltergehäuse und dünne Kühlmittel-Entlüftungsleitung auf Rückstände prüfen.',
                  'Hinterreifen-Innenflanken und Bremsscheibenstärke kontrollieren.',
                  'Serienzustand der Software und 12–15 Tkm-Ölwechsel verlangen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–55.000 km / 1–3 J.', action: 'Öl alle 12–15 Tkm & Bremsflüssigkeit', cost: '200–280 €', ifIgnored: 'Stärkere Verkokung', damageCost: '750 €+' },
                  { tier: 'yellow', km: '55.000–95.000 km / 3–6 J.', action: 'Zündkerzen & Entlüftungsleitung', cost: '260–400 €', ifIgnored: 'Aussetzer / Leck', damageCost: '900 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 5–9 J.', action: 'Ölfiltergehäuse & Wärmetauscher', cost: '520–820 €', ifIgnored: 'Öl-Wasser-Mix', damageCost: '2.100 €+' },
                  { tier: 'orange', km: '125.000–170.000 km / 7–11 J.', action: 'Wasserpumpe & Thermostatmodul', cost: '480–780 €', ifIgnored: 'Überhitzung', damageCost: '1.700 €+' },
                  { tier: 'orange', km: '165.000–215.000 km / 10–13 J.', action: 'Einlassventile reinigen', cost: '520–860 €', ifIgnored: 'Leistungsverlust', damageCost: '1.500 €+' },
                  { tier: 'red', km: '215.000–270.000+ km / 13–16 J.', action: 'Steuerkette & Kupplung/ZMS prüfen', cost: '1.450–2.250 €', ifIgnored: 'Kettenverschleiß', damageCost: '4.000 €+' }
                ]
              },
              ru: {
                headline: 'Скрытый спорткар B48 (224 л.с.) — динамика без затрат 6 цилиндров',
                strengths: ['Закрытый блок B48 легко держит 224 л.с. при частой замене масла.', 'Более лёгкий нос по сравнению с M135i/M140i делает вход в поворот острее.'],
                watchouts: ['Корпус маслофильтра, трубка ОЖ и помпа требуют внимания после 90 тыс. км.', 'Проверьте отсутствие следов чип-тюнинга и износ задних шин.'],
                beforeYouBuy: [
                  'Осмотрите корпус маслофильтра и тонкий шланг ОЖ на течи.',
                  'Проверьте равномерность износа задних шин и остаток тормозов.',
                  'Подтвердите стоковую прошивку и замену масла каждые 12–15 тыс. км.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–55 тыс. км / 1–3 г.', action: 'Масло 12–15 тыс. км и тормозная', cost: '€200–280', ifIgnored: 'Ускоренный нагар', damageCost: '€750+' },
                  { tier: 'yellow', km: '55–95 тыс. км / 3–6 лет', action: 'Свечи и шланг вентиляции ОЖ', cost: '€260–400', ifIgnored: 'Пропуски / течь ОЖ', damageCost: '€900+' },
                  { tier: 'orange', km: '90–135 тыс. км / 5–9 лет', action: 'Корпус маслофильтра / теплообменник', cost: '€520–820', ifIgnored: 'Эмульсия / течь', damageCost: '€2 100+' },
                  { tier: 'orange', km: '125–170 тыс. км / 7–11 лет', action: 'Помпа и термостат', cost: '€480–780', ifIgnored: 'Перегрев', damageCost: '€1 700+' },
                  { tier: 'orange', km: '165–215 тыс. км / 10–13 лет', action: 'Чистка впускных клапанов', cost: '€520–860', ifIgnored: 'Потеря мощности', damageCost: '€1 500+' },
                  { tier: 'red', km: '215–270+ тыс. км / 13–16 лет', action: 'Проверка цепи ГРМ и КПП', cost: '€1 450–2 250', ifIgnored: 'Износ цепи', damageCost: '€4 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.4, badges: { en: ['Crisp GS6 6-MT', 'ZF 8HP Opt.'], de: ['Knackige 6-Gang', 'ZF 8HP opt.'], ru: ['Чёткая 6-МКПП', 'Опц. ZF 8HP'] } },
          buildQualityRust: { score: 8.1, badges: { en: ['LCI Galvanized', 'Tight Trim'], de: ['LCI Verzinkt', 'Top-Qualität'], ru: ['LCI Оцинковка', 'Крепкий салон'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['NBT Evo iDrive', 'Low Fault Rate'], de: ['NBT Evo iDrive', 'Sehr stabil'], ru: ['NBT Evo iDrive', 'Стабильная сеть'] } },
          rideNoiseComfort: { score: 7.6, badges: { en: ['Quiet ~68 dB', 'Firm M Sport'], de: ['Ruhig ~68 dB', 'Straffes Fahrwerk'], ru: ['Тихий ~68 дБ', 'Упругая подвеска'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['LCI Trim Upgrade', 'Rotary iDrive'], de: ['LCI-Aufwertung', 'iDrive-Regler'], ru: ['Обновлённый LCI', 'Шайба iDrive'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['10.9m Turning', 'PDC Advisable'], de: ['10,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 10,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP', 'LED Lights Opt.'], de: ['5★ Euro NCAP', 'LED-Licht opt.'], ru: ['5★ Euro NCAP', 'Опц. LED-фары'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Row', 'High Tunnel'], de: ['Knapper Fond', 'Hoher Tunnel'], ru: ['Тесно сзади', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['360L Boot', '60/40 Split'], de: ['360L Kofferraum', '60/40 klappbar'], ru: ['Багажник 360 л', 'Спинка 60/40'] } },
          payloadTowing: { score: 7.1, badges: { en: ['1,300 kg Braked', '75 kg Roof'], de: ['1.300 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 300 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 9.2, badges: { en: ['6.1s 0–100 km/h', '243 km/h Vmax'], de: ['6,1s 0–100 km/h', '243 km/h Vmax'], ru: ['6,1с до 100 км/ч', '243 км/ч'] } },
          midRangeTorquePassing: { score: 7.7, badges: { en: ['310 Nm @ 1,400', 'Hot-Hatch Pull'], de: ['310 Nm ab 1.400', 'Starker Durchzug'], ru: ['310 Н·м с 1 400', 'Резвая тяга'] } },
          handlingAgility: { score: 9.0, badges: { en: ['50:50 RWD', 'Light Nose'], de: ['50:50 Heckantrieb', 'Leichte Front'], ru: ['Задний 50:50', 'Лёгкий нос'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['Large 4× Discs', '~34.2m 100–0'], de: ['Große Scheiben', '~34,2m 100–0'], ru: ['Крупные диски', '~34,2м 100–0'] } },
          efficiencyFuel: { score: 6.5, badges: { en: ['6.7–7.5 L/100km', '730 km Range'], de: ['6,7–7,5 L/100km', '730 km Reichweite'], ru: ['6,7–7,5 л/100 км', 'Запас 730 км'] } },
          taxInsuranceNorm: { score: 6.3, badges: { en: ['Euro 6 Petrol', '224 HP Class'], de: ['Euro 6 Benziner', '224-PS-Klasse'], ru: ['Euro 6 Бензин', 'Класс 224 л.с.'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Durable B48 Base', 'BMW Parts Tier'], de: ['Robuster B48', 'BMW-Teileniveau'], ru: ['Крепкий B48', 'Цены BMW'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs & coolant vent hose check', de: 'Zündkerzen & Entlüftungsleitung', ru: 'Свечи и шланг вентиляции ОЖ' }, cost: '€260–€400' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Drive belt, tensioner & brake fluid', de: 'Keilrippenriemen & Bremsflüssigkeit', ru: 'Ремень и тормозная жидкость' }, cost: '€310–€480' }
              ],
              critical: [
                { when: { en: '90,000–135,000 km', de: '90.000–135.000 km', ru: '90–135 тыс. км' }, action: { en: 'Oil filter housing & heat exchanger', de: 'Ölfiltergehäuse & Wärmetauscher', ru: 'Корпус маслофильтра / теплообменник' }, cost: '€520–€820', risk: { en: 'Coolant leak / oil-water mix', de: 'Kühlmittelverlust / Öl-Wasser-Mix', ru: 'Утечка ОЖ или эмульсия' }, damage: '€2,100–€3,000' },
                { when: { en: '125,000–170,000 km', de: '125.000–170.000 km', ru: '125–170 тыс. км' }, action: { en: 'Water pump & thermostat module', de: 'Wasserpumpe & Thermostatmodul', ru: 'Помпа и термостатный модуль' }, cost: '€480–€780', risk: { en: 'Overheating under boost', de: 'Überhitzung unter Last', ru: 'Перегрев под нагрузкой' }, damage: '€1,700+' }
              ]
            }
          },
          depreciationResale: { score: 9.1, badges: { en: ['Rare Enthusiast', 'Very Firm Value'], de: ['Seltene Version', 'Sehr wertstabil'], ru: ['Редкая версия', 'Отличная цена'] } }
        }
      },

      // 5. 116d (B37 116 HP)
      {
        id: '116d-b37-116',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '8-at',
            estUsedPrice: '€12,900',
            specOverrides: { sprint0100: '10.3 s', topSpeed: '200 km/h', realWorldFuel: '4.6–5.4 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.0, badges: { en: ['10.3s 0–100 km/h', '200 km/h Vmax'], de: ['10,3s 0–100 km/h', '200 km/h Vmax'], ru: ['10,3с до 100 км/ч', '200 км/ч'] } },
              efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '1,040 km Range'], de: ['4,6–5,4 L/100km', '1.040 km Reichweite'], ru: ['4,6–5,4 л/100 км', 'Запас 1 040 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-b47',
        dossierGroup: 'f20-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 116,
        drivetrain: 'RWD',
        engineBadge: '116d (1.5L B37) • 116 HP',
        engineSubLabel: {
          en: 'B37D15 Turbo-Diesel (03/2015–06/2019) • 6-MT / ZF 8-AT',
          de: 'B37D15 Turbodiesel (03/2015–06/2019) • 6-Gang / ZF 8-AT',
          ru: 'B37D15 Турбодизель (03/2015–06/2019) • 6-МКПП / ZF 8-AT'
        },
        originalMsrp: { en: '€26,400 New', de: '26.400 € Neu', ru: '€26 400 новый' },
        estUsedPrice: '€12,000',
        perkLabel: { en: 'Ultra-Frugal Commuter • 1,080 km', de: 'Spar-König • 1.080 km Reichweite', ru: 'Рекорд экономии • 1 080 км' },
        remarkablePositives: {
          en: [
            'Real-world 4.4–5.2 L/100km gives 1,080 km per tank',
            'Euro 6 diesel with modernized modular B37 block',
            'Low tax and insurance make commuting affordable',
            '50:50 rear-drive poise beats dull eco hatchbacks',
            'Optional ZF 8HP delivers effortless traffic cruising'
          ],
          de: [
            'Sehr sparsame 4,4–5,2 L/100km (1.080 km pro Tank)',
            'Euro-6-Diesel mit überarbeitetem B37-Block',
            'Niedrige Steuer & Versicherung für Pendler',
            '50:50-Heckantrieb fährt viel agiler als Spar-Rivalen',
            'Optionale ZF-8HP-Automatik ideal im Stau'
          ],
          ru: [
            'Реальные 4,4–5,2 л/100 км и запас 1 080 км',
            'Дизель Euro 6 с обновлённым блоком B37',
            'Низкий налог и страховка для поездок на работу',
            'Задний привод 50:50 гораздо живее эко-хэтчей',
            'Опциональный ZF 8HP удобен в пробках'
          ]
        },
        notableNegatives: {
          en: [
            'Modest 10.3s sprint feels slow when fully loaded',
            'Three-cylinder diesel vibration audible at idle',
            'Verify EGR cooler recall completion before purchase',
            'Short city trips rapidly clog DPF and intake',
            'Tight rear legroom and smaller 360 L boot'
          ],
          de: [
            '10,3 s Sprint wirken voll beladen eher gemütlich',
            'Dreizylinder-Diesel im Leerlauf deutlich hörbar',
            'Erledigten AGR-Kühler-Rückruf vor Kauf prüfen',
            'Viel Kurzstrecke verkokt DPF und Ansaugbrücke',
            'Knapper Fondplatz und 360-L-Kofferraum'
          ],
          ru: [
            'Разгон 10,3 с нетороплив с полной загрузкой',
            'Вибрации 3-цилиндрового дизеля на холостых',
            'Проверьте замену охладителя EGR по отзыву',
            'Короткие поездки забивают DPF и впуск',
            'Тесно сзади и багажник 360 л'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5L I3 Turbo-Diesel (B37D15)', de: '1.5L Dreizylinder Turbodiesel (B37)', ru: '1.5L R3 Турбодизель (B37D15)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,200 kg',
          sprint0100: '10.3 s',
          topSpeed: '200 km/h',
          peakTorque: '270 Nm @ 1,750 rpm',
          passingPunch: { en: 'Steady · Frugal 270 Nm Cruise', de: 'Solide · Sparsame 270 Nm', ru: 'Ровная · Экономные 270 Н·м' },
          realWorldFuel: '4.4–5.2 L/100km',
          tankRange: '52 L (~1,080 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.5,
            badges: { en: ['Modular B37', 'Check EGR Recall'], de: ['B37-Block', 'AGR-Rückruf prüfen'], ru: ['Блок B37', 'Проверь EGR'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.5L Inline-3 Turbo-Diesel (B37D15)', de: '1.5L Dreizylinder Turbodiesel (B37D15)', ru: '1.5L R3 турбодизель (B37D15)' } },
                  { k: 'engineCode', v: 'B37D15' },
                  { k: 'displacement', v: '1,496 cc' },
                  { k: 'output', v: { en: '85 kW (116 HP)', de: '85 kW (116 PS)', ru: '85 кВт (116 л.с.)' } }
                ],
                note: { en: 'Ultra-efficient 3-cylinder companion to the B47 — durable core when driven on longer routes.', de: 'Sehr sparsamer Dreizylinder-Bruder des B47 — langlebig bei regelmäßigem Langstreckenbetrieb.', ru: 'Очень экономичный 3-цилиндровый дизель на базе B47 — надёжен на трассе.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Ultra-Frugal 1.5L B37 — Lowest Fuel Cost in the F20 Range',
                strengths: ['Minimal fuel consumption (~4.8 L/100km mixed) yields 1,000+ km tank range.', 'Modular B37 chain architecture improves greatly over early N47 diesels.'],
                watchouts: ['Confirm BMW EGR cooler recall completion to avoid coolant leaks.', 'Engine mounts and crank pulley damper age slightly faster due to 3-cyl torque pulses.'],
                beforeYouBuy: [
                  'Verify stamped proof of the BMW EGR cooler safety recall.',
                  'Check exhaust tailpipe cleanliness (no heavy soot) confirming healthy DPF.',
                  'Inspect cold idle vibration and crank pulley condition.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12–15k km oil changes & fuel filter', cost: '€180–€250', ifIgnored: 'Faster turbo & chain wear', damageCost: '€1,500+' },
                  { tier: 'yellow', km: '60,000–110,000 km / 3–6 yrs', action: 'Glow plugs & brake fluid service', cost: '€210–€320', ifIgnored: 'Rough cold starts', damageCost: '€650+' },
                  { tier: 'orange', km: '105,000–150,000 km / 6–9 yrs', action: 'EGR cooler check & intake cleaning', cost: '€380–€680', ifIgnored: 'Soot buildup & limp mode', damageCost: '€1,500+' },
                  { tier: 'orange', km: '140,000–185,000 km / 8–12 yrs', action: 'Crank pulley damper & engine mounts', cost: '€450–€740', ifIgnored: 'Thrown belt / vibration', damageCost: '€1,300+' },
                  { tier: 'orange', km: '185,000–235,000 km / 10–14 yrs', action: 'DPF ash cleaning & boost sensors', cost: '€580–€980', ifIgnored: 'Backpressure wears turbo', damageCost: '€2,200+' },
                  { tier: 'red', km: '230,000–290,000+ km / 13–16 yrs', action: 'Timing chain & injector check', cost: '€1,400–€2,100', ifIgnored: 'Chain/fuel system fault', damageCost: '€3,800+' }
                ]
              },
              de: {
                headline: 'Sparsamer 1.5L-B37 — Niedrigste Spritkosten im gesamten F20',
                strengths: ['Praxisverbrauch um 4,8 L/100km ermöglicht über 1.000 km Tankreichweite.', 'Überarbeitete B37-Architektur deutlich robuster als frühe N47-Diesel.'],
                watchouts: ['BMW-Rückruf für den AGR-Kühler schriftlich prüfen.', 'Motorlager und Schwingungsdämpfer verschleißen durch 3-Zylinder-Pulsation etwas schneller.'],
                beforeYouBuy: [
                  'Nachweis über den getauschten AGR-Kühler kontrollieren.',
                  'Auspuffendrohr auf blankes Metall ohne Ruß prüfen (DPF).',
                  'Kaltlauf-Vibrationen und Schwingungsdämpfer begutachten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12–15 Tkm & Kraftstofffilter', cost: '180–250 €', ifIgnored: 'Früherer Turbo-/Kettenverschleiß', damageCost: '1.500 €+' },
                  { tier: 'yellow', km: '60.000–110.000 km / 3–6 J.', action: 'Glühkerzen & Bremsflüssigkeit', cost: '210–320 €', ifIgnored: 'Schlechter Kaltstart', damageCost: '650 €+' },
                  { tier: 'orange', km: '105.000–150.000 km / 6–9 J.', action: 'AGR-Kühler & Ansaugung reinigen', cost: '380–680 €', ifIgnored: 'Verkokung & Notlauf', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '140.000–185.000 km / 8–12 J.', action: 'Schwingungsdämpfer & Motorlager', cost: '450–740 €', ifIgnored: 'Riemenriss / Vibration', damageCost: '1.300 €+' },
                  { tier: 'orange', km: '185.000–235.000 km / 10–14 J.', action: 'DPF-Reinigung & Sensoren', cost: '580–980 €', ifIgnored: 'Gegendruck schadet Turbo', damageCost: '2.200 €+' },
                  { tier: 'red', km: '230.000–290.000+ km / 13–16 J.', action: 'Steuerkette & Injektoren prüfen', cost: '1.400–2.100 €', ifIgnored: 'Ketten-/Einspritzschaden', damageCost: '3.800 €+' }
                ]
              },
              ru: {
                headline: 'Сверхэкономичный 1.5L B37 — минимум затрат на топливо в F20',
                strengths: ['Реальный расход около 4,8 л/100 км даёт более 1 000 км на баке.', 'Модульная архитектура B37 надёжнее ранних N47.'],
                watchouts: ['Проверьте выполнение отзыва BMW по охладителю EGR.', 'Опоры мотора и демпфер коленвала быстрее стареют от 3-цилиндровых пульсаций.'],
                beforeYouBuy: [
                  'Проверьте документы по замене охладителя EGR.',
                  'Осмотрите выхлопную трубу — без сажи значит DPF жив.',
                  'Оцените вибрацию на холодном пуске и состояние шкива.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 12–15 тыс. км и фильтр', cost: '€180–250', ifIgnored: 'Износ турбины', damageCost: '€1 500+' },
                  { tier: 'yellow', km: '60–110 тыс. км / 3–6 лет', action: 'Свечи накала и тормозная жидкость', cost: '€210–320', ifIgnored: 'Трудный холодный пуск', damageCost: '€650+' },
                  { tier: 'orange', km: '105–150 тыс. км / 6–9 лет', action: 'Охладитель EGR и чистка впуска', cost: '€380–680', ifIgnored: 'Нагар и авар. режим', damageCost: '€1 500+' },
                  { tier: 'orange', km: '140–185 тыс. км / 8–12 лет', action: 'Демпфер коленвала и опоры', cost: '€450–740', ifIgnored: 'Обрыв ремня', damageCost: '€1 300+' },
                  { tier: 'orange', km: '185–235 тыс. км / 10–14 лет', action: 'Чистка DPF и датчики', cost: '€580–980', ifIgnored: 'Износ турбины', damageCost: '€2 200+' },
                  { tier: 'red', km: '230–290+ тыс. км / 13–16 лет', action: 'Проверка цепи и форсунок', cost: '€1 400–2 100', ifIgnored: 'Серьёзная поломка', damageCost: '€3 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['Crisp GS6 6-MT', 'ZF 8HP Opt.'], de: ['Knackige 6-Gang', 'ZF 8HP opt.'], ru: ['Чёткая 6-МКПП', 'Опц. ZF 8HP'] } },
          buildQualityRust: { score: 8.1, badges: { en: ['LCI Galvanized', 'Tight Trim'], de: ['LCI Verzinkt', 'Top-Qualität'], ru: ['LCI Оцинковка', 'Крепкий салон'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['NBT Evo iDrive', 'Low Fault Rate'], de: ['NBT Evo iDrive', 'Sehr stabil'], ru: ['NBT Evo iDrive', 'Стабильная сеть'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Quiet Cruise', '3-Cyl Diesel Note'], de: ['Ruhige Reise', '3-Zyl.-Nageln'], ru: ['Тихая трасса', 'Звук 3-цил.'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['LCI Trim Upgrade', 'Rotary iDrive'], de: ['LCI-Aufwertung', 'iDrive-Regler'], ru: ['Обновлённый LCI', 'Шайба iDrive'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['10.9m Turning', 'PDC Advisable'], de: ['10,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 10,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP', 'LED Lights Opt.'], de: ['5★ Euro NCAP', 'LED-Licht opt.'], ru: ['5★ Euro NCAP', 'Опц. LED-фары'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Row', 'High Tunnel'], de: ['Knapper Fond', 'Hoher Tunnel'], ru: ['Тесно сзади', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['360L Boot', '60/40 Split'], de: ['360L Kofferraum', '60/40 klappbar'], ru: ['Багажник 360 л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.9, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 5.9, badges: { en: ['10.3s 0–100 km/h', '200 km/h Vmax'], de: ['10,3s 0–100 km/h', '200 km/h Vmax'], ru: ['10,3с до 100 км/ч', '200 км/ч'] } },
          midRangeTorquePassing: { score: 7.1, badges: { en: ['270 Nm @ 1,750', 'Frugal Cruise'], de: ['270 Nm ab 1.750', 'Sparsamer Zug'], ru: ['270 Н·м с 1 750', 'Экономная тяга'] } },
          handlingAgility: { score: 8.7, badges: { en: ['50:50 RWD', 'Light Nose'], de: ['50:50 Heckantrieb', 'Leichte Front'], ru: ['Задний 50:50', 'Лёгкий нос'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~35.0m', 'Linear Pedal'], de: ['4× Scheiben · ~35,0m', 'Gute Dosierung'], ru: ['4× диски · ~35,0м', 'Ровная педаль'] } },
          efficiencyFuel: { score: 8.8, badges: { en: ['4.4–5.2 L/100km', '1,080 km Range'], de: ['4,4–5,2 L/100km', '1.080 km Reichweite'], ru: ['4,4–5,2 л/100 км', 'Запас 1 080 км'] } },
          taxInsuranceNorm: { score: 7.8, badges: { en: ['Euro 6 Diesel', 'Low Tax Class'], de: ['Euro 6 Diesel', 'Günstige Steuer'], ru: ['Euro 6 Дизель', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Low Fuel Bills', 'Independent Spec.'], de: ['Minimal-Verbrauch', 'Freie Spezis'], ru: ['Низкий расход', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Fuel filter, glow plugs & coolant check', de: 'Kraftstofffilter, Glühkerzen & Kühlmittel', ru: 'Топливный фильтр, свечи и ОЖ' }, cost: '€210–€340' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & engine mounts', de: 'Schwingungsdämpfer & Motorlager', ru: 'Демпфер коленвала и опоры' }, cost: '€450–€740' }
              ],
              critical: [
                { when: { en: '105,000–150,000 km', de: '105.000–150.000 km', ru: '105–150 тыс. км' }, action: { en: 'EGR cooler recall / leak check', de: 'AGR-Kühler-Rückruf / Dichtheit', ru: 'Охладитель EGR (отзыв BMW)' }, cost: '€380–€680', risk: { en: 'Coolant leak into intake', de: 'Kühlmittel im Ansaugtrakt', ru: 'Утечка ОЖ во впуск' }, damage: '€1,900–€2,900' },
                { when: { en: '185,000–235,000 km', de: '185.000–235.000 km', ru: '185–235 тыс. км' }, action: { en: 'DPF ash cleaning & boost sensors', de: 'DPF-Reinigung & Ladedrucksensoren', ru: 'Чистка DPF и датчики наддува' }, cost: '€580–€980', risk: { en: 'Exhaust backpressure damages turbo', de: 'Gegendruck schädigt Turbo', ru: 'Противодавление убивает турбину' }, damage: '€2,200+' }
              ]
            }
          },
          depreciationResale: { score: 8.7, badges: { en: ['Strong Demand', 'Commuter Hit'], de: ['Starke Nachfrage', 'Pendler-Favorit'], ru: ['Хороший спрос', 'Хит для трассы'] } }
        }
      },

      // 6. 118d (N47 143 HP) — SHARED ENGINE REF
      {
        id: '118d-n47-143',
        engineRef: 'bmw-2.0-n47-143',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '8-at',
            estUsedPrice: '€9,800',
            specOverrides: { sprint0100: '8.6 s', topSpeed: '212 km/h', realWorldFuel: '4.9–5.7 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.2, badges: { en: ['8.6s 0–100 km/h', '212 km/h Vmax'], de: ['8,6s 0–100 km/h', '212 km/h Vmax'], ru: ['8,6с до 100 км/ч', '212 км/ч'] } },
              efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km', '980 km Range'], de: ['4,9–5,7 L/100km', '980 km Reichweite'], ru: ['4,9–5,7 л/100 км', 'Запас 980 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-n47',
        dossierGroup: 'f20-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 143,
        drivetrain: 'RWD',
        engineBadge: '118d (2.0L N47) • 143 HP',
        engineSubLabel: {
          en: 'N47D20 Turbo-Diesel (09/2011–02/2015) • 6-MT / ZF 8-AT',
          de: 'N47D20 Turbodiesel (09/2011–02/2015) • 6-Gang / ZF 8-AT',
          ru: 'N47D20 Турбодизель (09/2011–02/2015) • 6-МКПП / ZF 8-AT'
        },
        originalMsrp: { en: '€27,800 New', de: '27.800 € Neu', ru: '€27 800 новый' },
        estUsedPrice: '€9,100',
        perkLabel: { en: 'Fleet Value • 320 Nm • 1,000 km', de: 'Flotten-Tipp • 320 Nm • 1.000 km', ru: 'Выгодный дизель • 320 Н·м' },
        remarkablePositives: {
          en: [
            'Strong 320 Nm torque feels effortless in a light F20',
            'Low purchase price into a German RWD hatchback',
            'Real-world 4.7–5.5 L/100km gives 1,020 km range',
            'Broad used supply with great independent parts access',
            'ZF 8HP makes highway commuting remarkably calm'
          ],
          de: [
            'Starke 320 Nm wirken im leichten F20 sehr souverän',
            'Günstiger Einstieg in einen kompakten Hecktriebler',
            'Sparsame 4,7–5,5 L/100km für 1.020 km Reichweite',
            'Großes Angebot und günstige freie BMW-Werkstätten',
            'ZF 8HP macht Pendelfahrten extrem entspannt'
          ],
          ru: [
            'Уверенные 320 Н·м отлично едут в лёгком F20',
            'Доступная цена за заднеприводный хэтчбек',
            'Реальные 4,7–5,5 л/100 км и запас 1 020 км',
            'Огромный выбор запчастей и профильных СТО',
            'ZF 8HP делает трассу очень комфортной'
          ]
        },
        notableNegatives: {
          en: [
            'Rear-mounted N47 timing chain replacement is pricey',
            'Euro 5 diesel faces some inner-city restrictions',
            'DPF and EGR suffer quickly on short urban commutes',
            'Tight rear legroom and high center floor tunnel',
            'Firm ride over sharp bumps with runflat tyres'
          ],
          de: [
            'Hintere N47-Steuerkette im Wechselkosten-Risiko',
            'Euro-5-Diesel in einzelnen Umweltzonen eingeschränkt',
            'DPF und AGR leiden stark unter Kurzstrecke',
            'Knapper Fondplatz durch hohen Kardantunnel',
            'Straffes Abrollen mit Runflat-Reifen'
          ],
          ru: [
            'Дорогая замена задней цепи ГРМ N47',
            'Euro 5 ограничен в некоторых центрах городов',
            'DPF и EGR быстро забиваются в городе',
            'Тесный задний ряд и высокий тоннель',
            'Жёсткая езда на шинах Runflat'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel (N47D20)', de: '2.0L Reihenvierzylinder Turbodiesel (N47)', ru: '2.0L R4 Турбодизель (N47D20)' },
          towingBraked: '1,200 kg',
          sprint0100: '8.9 s',
          topSpeed: '212 km/h',
          realWorldFuel: '4.7–5.5 L/100km',
          tankRange: '52 L (~1,020 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.2, badges: { en: ['Crisp GS6 6-MT', 'ZF 8HP Opt.'], de: ['Knackige 6-Gang', 'ZF 8HP opt.'], ru: ['Чёткая 6-МКПП', 'Опц. ZF 8HP'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['Galvanized Shell', 'Tight Fit'], de: ['Verzinkter Aufbau', 'Solide Bauweise'], ru: ['Оцинкованный кузов', 'Крепкая сборка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['iDrive Solid', 'Low Fault Rate'], de: ['iDrive solide', 'Wenig Störungen'], ru: ['Надёжный iDrive', 'Мало сбоев'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Quiet ~68 dB', 'Diesel Cold Note'], de: ['Ruhig ~68 dB', 'Kalt etwas rau'], ru: ['Тихий ~68 дБ', 'Громче холодный'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['Driver Cockpit', 'Rotary iDrive'], de: ['Fahrer-Cockpit', 'iDrive-Regler'], ru: ['Кокпит водителя', 'Шайба iDrive'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['10.9m Turning', 'PDC Advisable'], de: ['10,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 10,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.6, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Row', 'High Tunnel'], de: ['Knapper Fond', 'Hoher Tunnel'], ru: ['Тесно сзади', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['360L Boot', '60/40 Split'], de: ['360L Kofferraum', '60/40 klappbar'], ru: ['Багажник 360 л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.9, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 7.0, badges: { en: ['8.9s 0–100 km/h', '212 km/h Vmax'], de: ['8,9s 0–100 km/h', '212 km/h Vmax'], ru: ['8,9с до 100 км/ч', '212 км/ч'] } },
          handlingAgility: { score: 8.7, badges: { en: ['50:50 RWD', 'Agile Turn-In'], de: ['50:50 Heckantrieb', 'Agiles Einlenken'], ru: ['Задний 50:50', 'Острый вход'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.8m', 'Firm Pedal'], de: ['4× Scheiben · ~34,8m', 'Präzises Pedal'], ru: ['4× диски · ~34,8м', 'Точная педаль'] } },
          efficiencyFuel: { score: 8.5, badges: { en: ['4.7–5.5 L/100km', '1,020 km Range'], de: ['4,7–5,5 L/100km', '1.020 km Reichweite'], ru: ['4,7–5,5 л/100 км', 'Запас 1 020 км'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 5 Diesel', '143 HP Class'], de: ['Euro 5 Diesel', '143-PS-Klasse'], ru: ['Euro 5 Дизель', 'Класс 143 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.6,
            badges: { en: ['Chain Cost Risk', 'Broad Parts'], de: ['Ketten-Risiko', 'Viele Teile'], ru: ['Риск цепи', 'Много запчастей'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Diesel fuel filter, breather & coolant', de: 'Kraftstofffilter, Entlüftung & Kühlmittel', ru: 'Топливный фильтр, сапун и ОЖ' }, cost: '€210–€340' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & belt', de: 'Schwingungsdämpfer & Riemen', ru: 'Демпфер коленвала и ремень' }, cost: '€420–€680' }
              ],
              critical: [
                { when: { en: '140,000–185,000 km', de: '140.000–185.000 km', ru: '140–185 тыс. км' }, action: { en: 'N47 rear timing chain kit', de: 'N47-Steuerkettensatz hinten', ru: 'Замена задней цепи ГРМ N47' }, cost: '€1,500–€2,400', risk: { en: 'Chain snap wrecks engine', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи' }, damage: '€4,500–€6,500' },
                { when: { en: '160,000–220,000 km', de: '160.000–220.000 km', ru: '160–220 тыс. км' }, action: { en: 'DPF ash cleaning & EGR cooler', de: 'DPF-Reinigung & AGR-Kühler', ru: 'Чистка DPF и охладитель EGR' }, cost: '€480–€950', risk: { en: 'Backpressure ruins turbo', de: 'Gegendruck schädigt Turbo', ru: 'Противодавление убивает турбину' }, damage: '€1,800–€2,800' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Strong Demand', 'Easy Resale'], de: ['Starke Nachfrage', 'Guter Verkauf'], ru: ['Высокий спрос', 'Ликвидный'] } }
        }
      },

      // 7. 118d (B47 150 HP) — 320 Nm distinct from F10 518d's 360 Nm
      {
        id: '118d-b47-150',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '8-at',
            estUsedPrice: '€14,500',
            specOverrides: { sprint0100: '8.1 s', topSpeed: '212 km/h', realWorldFuel: '4.6–5.4 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.6, badges: { en: ['8.1s 0–100 km/h', '212 km/h Vmax'], de: ['8,1s 0–100 km/h', '212 km/h Vmax'], ru: ['8,1с до 100 км/ч', '212 км/ч'] } },
              efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '1,040 km Range'], de: ['4,6–5,4 L/100km', '1.040 km Reichweite'], ru: ['4,6–5,4 л/100 км', 'Запас 1 040 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-b47',
        dossierGroup: 'f20-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'RWD',
        engineBadge: '118d (2.0L B47) • 150 HP',
        engineSubLabel: {
          en: 'B47D20 Turbo-Diesel (03/2015–06/2019) • 6-MT / ZF 8-AT',
          de: 'B47D20 Turbodiesel (03/2015–06/2019) • 6-Gang / ZF 8-AT',
          ru: 'B47D20 Турбодизель (03/2015–06/2019) • 6-МКПП / ZF 8-AT'
        },
        originalMsrp: { en: '€28,900 New', de: '28.900 € Neu', ru: '€28 900 новый' },
        estUsedPrice: '€13,600',
        perkLabel: { en: 'Euro 6 Commuter Star • 1,060 km', de: 'Euro-6-Pendlerstar • 1.060 km', ru: 'Хит для трассы • 1 060 км' },
        remarkablePositives: {
          en: [
            'Updated B47 block largely cures N47 chain anxiety',
            'Clean Euro 6 compliance for European city zones',
            'Real-world 4.5–5.3 L/100km yields 1,060 km per tank',
            'Brisk 320 Nm midrange with smooth ZF 8HP option',
            'Very strong German demand keeps resale values firm'
          ],
          de: [
            'Neuer B47-Block entschärft das N47-Kettenrisiko',
            'Saubere Euro-6-Norm für alle Umweltzonen',
            'Sparsame 4,5–5,3 L/100km für 1.060 km Reichweite',
            'Kräftige 320 Nm und optionale ZF-8HP-Automatik',
            'Starke Nachfrage sorgt für hohen Werterhalt'
          ],
          ru: [
            'Новый блок B47 решил страх перед цепью N47',
            'Чистый Euro 6 для европейских экозон',
            'Экономичные 4,5–5,3 л/100 км (1 060 км на баке)',
            'Тяговитые 320 Н·м и отличный автомат ZF 8HP',
            'Высокий спрос отлично держит цену'
          ]
        },
        notableNegatives: {
          en: [
            'Verify BMW EGR cooler safety recall completion',
            'Intake manifold soot builds up on city-only cars',
            '120d costs little more for noticeably sharper punch',
            'Tight rear legroom and high center floor tunnel',
            'Firm ride over sharp bumps on factory runflats'
          ],
          de: [
            'Erledigten AGR-Kühler-Rückruf schriftlich prüfen',
            'Ansaugbrücke verkokt bei viel Kurzstrecke',
            '120d bietet für wenig Aufpreis spürbar mehr Kraft',
            'Knapper Fondplatz durch hohen Kardantunnel',
            'Straffes Abrollen mit Runflat-Reifen'
          ],
          ru: [
            'Проверьте замену охладителя EGR по отзыву',
            'Впускной коллектор зарастает нагаром в городе',
            '120d заметно бодрее при малой разнице в цене',
            'Тесно сзади и высокий тоннель',
            'Жёсткая езда на шинах Runflat'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel (B47D20)', de: '2.0L Reihenvierzylinder Turbodiesel (B47)', ru: '2.0L R4 Турбодизель (B47D20)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,200 kg',
          sprint0100: '8.3 s',
          topSpeed: '212 km/h',
          peakTorque: '320 Nm @ 1,500 rpm',
          passingPunch: { en: 'Strong · 320 Nm Euro 6 Pull', de: 'Kräftig · 320 Nm Euro-6-Zug', ru: 'Уверенная · 320 Н·м' },
          realWorldFuel: '4.5–5.3 L/100km',
          tankRange: '52 L (~1,060 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['Updated B47 Block', 'Check EGR Recall'], de: ['Neuer B47-Block', 'AGR-Rückruf prüfen'], ru: ['Новый блок B47', 'Проверь EGR'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo-Diesel (B47D20)', de: '2.0L Reihenvierzylinder Turbodiesel (B47)', ru: '2.0L R4 турбодизель (B47D20)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } }
                ],
                note: { en: 'Modernized Euro 6 118d — quieter, cleaner, and far tougher than early N47 models.', de: 'Moderner Euro-6-118d — leiser, sauberer und deutlich robuster als der frühe N47.', ru: 'Современный Euro 6 118d — тише, чище и крепче раннего N47.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Modern 150 HP B47 — The Commuter Sweet Spot of the F20 LCI',
                strengths: ['Redesigned B47 modular block largely resolves early N47 timing chain anxiety.', 'Strong 320 Nm from 1,500 rpm paired with 1,050+ km real highway tank range.'],
                watchouts: ['Verify BMW EGR cooler safety recall invoice is complete.', 'City-only usage accelerates intake manifold swirl-flap soot buildup.'],
                beforeYouBuy: [
                  'Verify stamped proof of the BMW EGR cooler recall replacement.',
                  'Inspect the exhaust tip for clean metal (no black soot) confirming a healthy DPF.',
                  'Check smooth cold idle and 12–15k km oil-change intervals.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12–15k km oil changes & fuel filter', cost: '€190–€270', ifIgnored: 'Earlier turbo & chain wear', damageCost: '€1,600+' },
                  { tier: 'yellow', km: '60,000–110,000 km / 3–6 yrs', action: 'Gearbox fluid & glow plugs', cost: '€240–€580', ifIgnored: 'Harsh shifts / cold start', damageCost: '€1,500+' },
                  { tier: 'orange', km: '110,000–155,000 km / 6–9 yrs', action: 'EGR cooler check & intake clean', cost: '€400–€740', ifIgnored: 'Soot buildup & limp mode', damageCost: '€1,600+' },
                  { tier: 'orange', km: '150,000–195,000 km / 8–12 yrs', action: 'Crank pulley damper & belt', cost: '€460–€740', ifIgnored: 'Thrown serpentine belt', damageCost: '€1,300+' },
                  { tier: 'orange', km: '190,000–240,000 km / 10–14 yrs', action: 'DPF ash cleaning & boost sensors', cost: '€620–€1,100', ifIgnored: 'Backpressure wears turbo', damageCost: '€2,300+' },
                  { tier: 'red', km: '235,000–295,000+ km / 13–16 yrs', action: 'Timing chain & injector check', cost: '€1,500–€2,300', ifIgnored: 'Chain/fuel fault', damageCost: '€4,200+' }
                ]
              },
              de: {
                headline: 'Moderner 150-PS-B47 — Der Pendler-Sweet-Spot im F20 LCI',
                strengths: ['Neuer B47-Block entschärft das bekannte N47-Steuerkettenrisiko deutlich.', 'Kräftige 320 Nm ab 1.500 U/min bei über 1.050 km Praxisreichweite.'],
                watchouts: ['Erledigten BMW-Rückruf für den AGR-Kühler schriftlich prüfen.', 'Kurzstrecke verkokt die Ansaugbrücke ab ca. 130.000 km.'],
                beforeYouBuy: [
                  'Nachweis über getauschten AGR-Kühler (BMW-Rückruf) kontrollieren.',
                  'Auspuffendrohr auf blankes Metall ohne Ruß prüfen (DPF).',
                  'Ruhigen Kaltlauf und 12–15 Tkm-Ölwechsel verlangen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12–15 Tkm & Kraftstofffilter', cost: '190–270 €', ifIgnored: 'Früherer Turbo-/Kettenverschleiß', damageCost: '1.600 €+' },
                  { tier: 'yellow', km: '60.000–110.000 km / 3–6 J.', action: 'Getriebeöl & Glühkerzen', cost: '240–580 €', ifIgnored: 'Schaltstöße / Startprobleme', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '110.000–155.000 km / 6–9 J.', action: 'AGR-Kühler & Ansaugung reinigen', cost: '400–740 €', ifIgnored: 'Verkokung & Notlauf', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '150.000–195.000 km / 8–12 J.', action: 'Schwingungsdämpfer & Riemen', cost: '460–740 €', ifIgnored: 'Riemenriss', damageCost: '1.300 €+' },
                  { tier: 'orange', km: '190.000–240.000 km / 10–14 J.', action: 'DPF-Reinigung & Sensoren', cost: '620–1.100 €', ifIgnored: 'Gegendruck schadet Turbo', damageCost: '2.300 €+' },
                  { tier: 'red', km: '235.000–295.000+ km / 13–16 J.', action: 'Steuerkette & Injektoren prüfen', cost: '1.500–2.300 €', ifIgnored: 'Ketten-/Einspritzschaden', damageCost: '4.200 €+' }
                ]
              },
              ru: {
                headline: 'Современный B47 (150 л.с.) — лучший выбор для трассы в F20 LCI',
                strengths: ['Новый блок B47 практически снял проблему задней цепи N47.', '320 Н·м уже с 1 500 об/мин и более 1 050 км на одном баке.'],
                watchouts: ['Обязательно проверьте выполнение отзыва BMW по охладителю EGR.', 'Короткие городские поездки забивают впускной коллектор сажей.'],
                beforeYouBuy: [
                  'Убедитесь по чекам, что охладитель EGR заменён по отзыву.',
                  'Осмотрите выхлопную трубу — без сажи значит DPF в порядке.',
                  'Проверьте ровный холодный пуск и историю замен масла (12–15 тыс. км).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 12–15 тыс. км и фильтр', cost: '€190–270', ifIgnored: 'Ускоренный износ турбины', damageCost: '€1 600+' },
                  { tier: 'yellow', km: '60–110 тыс. км / 3–6 лет', action: 'Масло КПП и свечи накала', cost: '€240–580', ifIgnored: 'Толчки / плохой пуск', damageCost: '€1 500+' },
                  { tier: 'orange', km: '110–155 тыс. км / 6–9 лет', action: 'Охладитель EGR и чистка впуска', cost: '€400–740', ifIgnored: 'Нагар и авар. режим', damageCost: '€1 600+' },
                  { tier: 'orange', km: '150–195 тыс. км / 8–12 лет', action: 'Демпфер коленвала и ремень', cost: '€460–740', ifIgnored: 'Обрыв ремня', damageCost: '€1 300+' },
                  { tier: 'orange', km: '190–240 тыс. км / 10–14 лет', action: 'Чистка DPF и датчики', cost: '€620–1 100', ifIgnored: 'Износ турбины', damageCost: '€2 300+' },
                  { tier: 'red', km: '235–295+ тыс. км / 13–16 лет', action: 'Проверка цепи и форсунок', cost: '€1 500–2 300', ifIgnored: 'Серьёзная поломка', damageCost: '€4 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['Crisp GS6 6-MT', 'ZF 8HP Opt.'], de: ['Knackige 6-Gang', 'ZF 8HP opt.'], ru: ['Чёткая 6-МКПП', 'Опц. ZF 8HP'] } },
          buildQualityRust: { score: 8.1, badges: { en: ['LCI Galvanized', 'Tight Trim'], de: ['LCI Verzinkt', 'Top-Qualität'], ru: ['LCI Оцинковка', 'Крепкий салон'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['NBT Evo iDrive', 'Low Fault Rate'], de: ['NBT Evo iDrive', 'Sehr stabil'], ru: ['NBT Evo iDrive', 'Стабильная сеть'] } },
          rideNoiseComfort: { score: 7.6, badges: { en: ['Quiet ~68 dB', 'Refined B47'], de: ['Ruhig ~68 dB', 'Leiser B47'], ru: ['Тихий ~68 дБ', 'Тихий B47'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['LCI Trim Upgrade', 'Rotary iDrive'], de: ['LCI-Aufwertung', 'iDrive-Regler'], ru: ['Обновлённый LCI', 'Шайба iDrive'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['10.9m Turning', 'PDC Advisable'], de: ['10,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 10,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP', 'LED Lights Opt.'], de: ['5★ Euro NCAP', 'LED-Licht opt.'], ru: ['5★ Euro NCAP', 'Опц. LED-фары'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Row', 'High Tunnel'], de: ['Knapper Fond', 'Hoher Tunnel'], ru: ['Тесно сзади', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['360L Boot', '60/40 Split'], de: ['360L Kofferraum', '60/40 klappbar'], ru: ['Багажник 360 л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.9, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 7.4, badges: { en: ['8.3s 0–100 km/h', '212 km/h Vmax'], de: ['8,3s 0–100 km/h', '212 km/h Vmax'], ru: ['8,3с до 100 км/ч', '212 км/ч'] } },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm @ 1,500', 'Strong Pull'], de: ['320 Nm ab 1.500', 'Starker Zug'], ru: ['320 Н·м с 1 500', 'Сильная тяга'] } },
          handlingAgility: { score: 8.8, badges: { en: ['50:50 RWD', 'Balanced'], de: ['50:50 Heckantrieb', 'Ausgewogen'], ru: ['Задний 50:50', 'Сбалансированный'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.8m', 'Firm Pedal'], de: ['4× Scheiben · ~34,8m', 'Präzises Pedal'], ru: ['4× диски · ~34,8м', 'Точная педаль'] } },
          efficiencyFuel: { score: 8.7, badges: { en: ['4.5–5.3 L/100km', '1,060 km Range'], de: ['4,5–5,3 L/100km', '1.060 km Reichweite'], ru: ['4,5–5,3 л/100 км', 'Запас 1 060 км'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Euro 6 Diesel', '150 HP Class'], de: ['Euro 6 Diesel', '150-PS-Klasse'], ru: ['Euro 6 Дизель', 'Класс 150 л.с.'] } },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: { en: ['Modern B47 Base', 'Independent Spec.'], de: ['Moderner B47', 'Freie Spezis'], ru: ['Надёжный B47', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Fuel filter, glow plugs & coolant check', de: 'Kraftstofffilter, Glühkerzen & Kühlmittel', ru: 'Топливный фильтр, свечи и ОЖ' }, cost: '€220–€360' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & intake clean', de: 'Schwingungsdämpfer & Ansaugung', ru: 'Демпфер коленвала и чистка впуска' }, cost: '€520–€820' }
              ],
              critical: [
                { when: { en: '110,000–155,000 km', de: '110.000–155.000 km', ru: '110–155 тыс. км' }, action: { en: 'EGR cooler recall / leak check', de: 'AGR-Kühler-Rückruf / Dichtheit', ru: 'Охладитель EGR (отзыв BMW)' }, cost: '€400–€740', risk: { en: 'Coolant leak into intake', de: 'Kühlmittel im Ansaugtrakt', ru: 'Утечка ОЖ во впуск' }, damage: '€2,100–€3,400' },
                { when: { en: '185,000–240,000 km', de: '185.000–240.000 km', ru: '185–240 тыс. км' }, action: { en: 'DPF ash cleaning & boost sensors', de: 'DPF-Reinigung & Sensoren', ru: 'Чистка DPF и датчики' }, cost: '€620–€1,100', risk: { en: 'Backpressure wears turbo', de: 'Gegendruck schädigt Turbo', ru: 'Износ турбины' }, damage: '€2,300+' }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: { en: ['High Demand', 'Firm Value'], de: ['Hohe Nachfrage', 'Wertstabil'], ru: ['Высокий спрос', 'Ликвидный'] } }
        }
      },

      // 8. 120d (N47 184 HP) — SHARED ENGINE REF
      {
        id: '120d-n47-184',
        engineRef: 'bmw-2.0-n47-184',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '8-at',
            estUsedPrice: '€10,900',
            specOverrides: { sprint0100: '7.3 s', topSpeed: '228 km/h', realWorldFuel: '5.1–5.9 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.2, badges: { en: ['7.3s 0–100 km/h', '228 km/h Vmax'], de: ['7,3s 0–100 km/h', '228 km/h Vmax'], ru: ['7,3с до 100 км/ч', '228 км/ч'] } },
              efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km', '945 km Range'], de: ['5,1–5,9 L/100km', '945 km Reichweite'], ru: ['5,1–5,9 л/100 км', 'Запас 945 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-n47',
        dossierGroup: 'f20-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 184,
        drivetrain: 'RWD',
        engineBadge: '120d (2.0L N47) • 184 HP',
        engineSubLabel: {
          en: 'N47D20C Turbo-Diesel (09/2011–02/2015) • 6-MT / ZF 8-AT',
          de: 'N47D20C Turbodiesel (09/2011–02/2015) • 6-Gang / ZF 8-AT',
          ru: 'N47D20C Турбодизель (09/2011–02/2015) • 6-МКПП / ZF 8-AT'
        },
        originalMsrp: { en: '€30,450 New', de: '30.450 € Neu', ru: '€30 450 новый' },
        estUsedPrice: '€10,200',
        perkLabel: { en: '380 Nm Rocket • Low Used Price', de: '380-Nm-Sprinter • Günstig gebraucht', ru: 'Тяга 380 Н·м • Выгодная цена' },
        remarkablePositives: {
          en: [
            'Huge 380 Nm torque makes overtaking effortless',
            'Real-world 4.9–5.7 L/100km yields 980 km range',
            '7.2s sprint feels like a warm diesel hot hatch',
            '50:50 rear-drive handling sets compact class benchmark',
            'Broad used choice with strong independent service scene'
          ],
          de: [
            'Starke 380 Nm machen Überholen zum Kinderspiel',
            'Sparsame 4,9–5,7 L/100km für 980 km Reichweite',
            '7,2 s Sprint auf Warm-Hatch-Niveau',
            '50:50-Heckantrieb setzt den Maßstab im Segment',
            'Große Auswahl und viele freie BMW-Spezialisten'
          ],
          ru: [
            'Мощные 380 Н·м делают любой обгон лёгким',
            'Реальные 4,9–5,7 л/100 км и запас 980 км',
            'Разгон 7,2 с на уровне тёплых хэтчбеков',
            'Задний привод 50:50 — эталон в классе',
            'Большой выбор машин и доступный сервис'
          ]
        },
        notableNegatives: {
          en: [
            'Rear-mounted N47 timing chain costs €1,500–€2,400',
            'Euro 5 diesel faces some inner-city restrictions',
            'DPF and EGR clog quickly on short city trips',
            'Tight rear legroom and high center floor tunnel',
            'Coarser 4-cylinder diesel clatter when cold'
          ],
          de: [
            'Hintere N47-Steuerkette kostet 1.500–2.400 €',
            'Euro-5-Diesel in einzelnen Umweltzonen eingeschränkt',
            'DPF und AGR leiden stark unter Kurzstrecke',
            'Knapper Fondplatz durch hohen Kardantunnel',
            'Kaltes Vierzylinder-Nageln deutlich hörbar'
          ],
          ru: [
            'Дорогая замена задней цепи ГРМ N47',
            'Euro 5 ограничен в ряде центров городов',
            'DPF и EGR быстро забиваются в городе',
            'Тесный задний ряд и высокий тоннель',
            'Шумный дизельный звук на холодную'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel (N47D20C)', de: '2.0L Reihenvierzylinder Turbodiesel (N47C)', ru: '2.0L R4 Турбодизель (N47D20C)' },
          towingBraked: '1,200 kg',
          sprint0100: '7.2 s',
          topSpeed: '228 km/h',
          realWorldFuel: '4.9–5.7 L/100km',
          tankRange: '52 L (~980 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Crisp GS6 6-MT', 'ZF 8HP Opt.'], de: ['Knackige 6-Gang', 'ZF 8HP opt.'], ru: ['Чёткая 6-МКПП', 'Опц. ZF 8HP'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['Galvanized Shell', 'Tight Fit'], de: ['Verzinkter Aufbau', 'Solide Bauweise'], ru: ['Оцинкованный кузов', 'Крепкая сборка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['iDrive Solid', 'Low Fault Rate'], de: ['iDrive solide', 'Wenig Störungen'], ru: ['Надёжный iDrive', 'Мало сбоев'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Quiet ~68 dB', 'Diesel Cold Note'], de: ['Ruhig ~68 dB', 'Kalt etwas rau'], ru: ['Тихий ~68 дБ', 'Громче холодный'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['Driver Cockpit', 'Rotary iDrive'], de: ['Fahrer-Cockpit', 'iDrive-Regler'], ru: ['Кокпит водителя', 'Шайба iDrive'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['10.9m Turning', 'PDC Advisable'], de: ['10,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 10,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.6, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Row', 'High Tunnel'], de: ['Knapper Fond', 'Hoher Tunnel'], ru: ['Тесно сзади', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['360L Boot', '60/40 Split'], de: ['360L Kofferraum', '60/40 klappbar'], ru: ['Багажник 360 л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.9, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 8.3, badges: { en: ['7.2s 0–100 km/h', '228 km/h Vmax'], de: ['7,2s 0–100 km/h', '228 km/h Vmax'], ru: ['7,2с до 100 км/ч', '228 км/ч'] } },
          handlingAgility: { score: 8.8, badges: { en: ['50:50 RWD', 'Agile Turn-In'], de: ['50:50 Heckantrieb', 'Agiles Einlenken'], ru: ['Задний 50:50', 'Острый вход'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.6m', 'Firm Pedal'], de: ['4× Scheiben · ~34,6m', 'Präzises Pedal'], ru: ['4× диски · ~34,6м', 'Точная педаль'] } },
          efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km', '980 km Range'], de: ['4,9–5,7 L/100km', '980 km Reichweite'], ru: ['4,9–5,7 л/100 км', 'Запас 980 км'] } },
          taxInsuranceNorm: { score: 6.5, badges: { en: ['Euro 5 Diesel', '184 HP Class'], de: ['Euro 5 Diesel', '184-PS-Klasse'], ru: ['Euro 5 Дизель', 'Класс 184 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.7,
            badges: { en: ['Chain Cost Risk', 'Broad Parts'], de: ['Ketten-Risiko', 'Viele Teile'], ru: ['Риск цепи', 'Много запчастей'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Diesel fuel filter, breather & coolant', de: 'Kraftstofffilter, Entlüftung & Kühlmittel', ru: 'Топливный фильтр, сапун и ОЖ' }, cost: '€220–€360' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & belt', de: 'Schwingungsdämpfer & Riemen', ru: 'Демпфер коленвала и ремень' }, cost: '€440–€700' }
              ],
              critical: [
                { when: { en: '150,000–190,000 km', de: '150.000–190.000 km', ru: '150–190 тыс. км' }, action: { en: 'N47 rear timing chain kit', de: 'N47-Steuerkettensatz hinten', ru: 'Замена задней цепи ГРМ N47' }, cost: '€1,500–€2,400', risk: { en: 'Chain snap wrecks engine', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи' }, damage: '€4,500–€6,500' },
                { when: { en: '170,000–220,000 km', de: '170.000–220.000 km', ru: '170–220 тыс. км' }, action: { en: 'DPF ash cleaning & EGR cooler', de: 'DPF-Reinigung & AGR-Kühler', ru: 'Чистка DPF и охладитель EGR' }, cost: '€500–€960', risk: { en: 'Backpressure ruins turbo', de: 'Gegendruck schädigt Turbo', ru: 'Противодавление убивает турбину' }, damage: '€1,900–€2,900' }
              ]
            }
          },
          depreciationResale: { score: 8.3, badges: { en: ['Strong Demand', 'Easy Resale'], de: ['Starke Nachfrage', 'Guter Verkauf'], ru: ['Высокий спрос', 'Ликвидный'] } }
        }
      },

      // 9. 120d (B47 190 HP) — SHARED ENGINE REF
      {
        id: '120d-b47-190',
        engineRef: 'bmw-2.0-b47-190',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '8-at',
            estUsedPrice: '€16,900',
            specOverrides: { sprint0100: '7.0 s', topSpeed: '228 km/h', realWorldFuel: '4.8–5.6 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.4, badges: { en: ['7.0s 0–100 km/h', '228 km/h Vmax'], de: ['7,0s 0–100 km/h', '228 km/h Vmax'], ru: ['7,0с до 100 км/ч', '228 км/ч'] } },
              efficiencyFuel: { score: 8.4, badges: { en: ['4.8–5.6 L/100km', '1,000 km Range'], de: ['4,8–5,6 L/100km', '1.000 km Reichweite'], ru: ['4,8–5,6 л/100 км', 'Запас 1 000 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-b47',
        dossierGroup: 'f20-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 190,
        drivetrain: 'RWD',
        engineBadge: '120d (2.0L B47) • 190 HP',
        engineSubLabel: {
          en: 'B47D20 Turbo-Diesel (03/2015–06/2019) • 6-MT / ZF 8-AT',
          de: 'B47D20 Turbodiesel (03/2015–06/2019) • 6-Gang / ZF 8-AT',
          ru: 'B47D20 Турбодизель (03/2015–06/2019) • 6-МКПП / ZF 8-AT'
        },
        originalMsrp: { en: '€31,800 New', de: '31.800 € Neu', ru: '€31 800 новый' },
        estUsedPrice: '€15,900',
        perkLabel: { en: 'LCI Autobahn King • 400 Nm', de: 'LCI-Autobahnkönig • 400 Nm', ru: 'Король трассы LCI • 400 Н·м' },
        remarkablePositives: {
          en: [
            'Updated B47 engine largely removes N47 chain fear',
            'Effortless 400 Nm pull with 7.0s (ZF 8HP) sprint',
            'Real-world 4.7–5.5 L/100km yields 1,020 km range',
            'Clean Euro 6 compliance for European city zones',
            'Highest diesel resale demand in the F20 lineup'
          ],
          de: [
            'Neuer B47 entschärft das alte N47-Kettenrisiko',
            'Souveräne 400 Nm mit 7,0 s (ZF 8HP) Sprint',
            'Sparsame 4,7–5,5 L/100km für 1.020 km Reichweite',
            'Sauberes Euro 6 für alle Umweltzonen',
            'Stärkste Diesel-Nachfrage im gesamten F20'
          ],
          ru: [
            'Новый B47 практически снял проблему цепи N47',
            'Мощные 400 Н·м и 7,0 с (с ZF 8HP) до 100 км/ч',
            'Экономичные 4,7–5,5 л/100 км (1 020 км на баке)',
            'Чистый Euro 6 для европейских экозон',
            'Максимальный спрос среди дизельных F20'
          ]
        },
        notableNegatives: {
          en: [
            'Verify BMW EGR cooler safety recall completion',
            'Intake manifold soot builds up on city-only cars',
            'Higher purchase price than comparable 118d LCI',
            'Tight rear legroom and high center floor tunnel',
            'Coarser sound than 6-cylinder M135i/M140i'
          ],
          de: [
            'Erledigten AGR-Kühler-Rückruf schriftlich prüfen',
            'Ansaugbrücke verkokt bei viel Kurzstrecke',
            'Teurer als vergleichbare 118d-LCI-Modelle',
            'Knapper Fondplatz durch hohen Kardantunnel',
            'Rauerer Klang als beim Sechszylinder'
          ],
          ru: [
            'Проверьте выполнение отзыва по охладителю EGR',
            'Впускной коллектор зарастает нагаром в городе',
            'Дороже сопоставимого 118d LCI',
            'Тесно сзади и высокий тоннель',
            'Проигрывает по звуку 6-цилиндровым M135i/M140i'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel (B47D20)', de: '2.0L Reihenvierzylinder Turbodiesel (B47)', ru: '2.0L R4 Турбодизель (B47D20)' },
          towingBraked: '1,200 kg',
          sprint0100: '7.1 s',
          topSpeed: '228 km/h',
          realWorldFuel: '4.7–5.5 L/100km',
          tankRange: '52 L (~1,020 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Crisp GS6 6-MT', 'ZF 8HP Opt.'], de: ['Knackige 6-Gang', 'ZF 8HP opt.'], ru: ['Чёткая 6-МКПП', 'Опц. ZF 8HP'] } },
          buildQualityRust: { score: 8.1, badges: { en: ['LCI Galvanized', 'Tight Trim'], de: ['LCI Verzinkt', 'Top-Qualität'], ru: ['LCI Оцинковка', 'Крепкий салон'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['NBT Evo iDrive', 'Low Fault Rate'], de: ['NBT Evo iDrive', 'Sehr stabil'], ru: ['NBT Evo iDrive', 'Стабильная сеть'] } },
          rideNoiseComfort: { score: 7.6, badges: { en: ['Quiet ~68 dB', 'Refined B47'], de: ['Ruhig ~68 dB', 'Leiser B47'], ru: ['Тихий ~68 дБ', 'Тихий B47'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['LCI Trim Upgrade', 'Rotary iDrive'], de: ['LCI-Aufwertung', 'iDrive-Regler'], ru: ['Обновлённый LCI', 'Шайба iDrive'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['10.9m Turning', 'PDC Advisable'], de: ['10,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 10,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP', 'LED Lights Opt.'], de: ['5★ Euro NCAP', 'LED-Licht opt.'], ru: ['5★ Euro NCAP', 'Опц. LED-фары'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Row', 'High Tunnel'], de: ['Knapper Fond', 'Hoher Tunnel'], ru: ['Тесно сзади', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['360L Boot', '60/40 Split'], de: ['360L Kofferraum', '60/40 klappbar'], ru: ['Багажник 360 л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.9, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 8.3, badges: { en: ['7.1s 0–100 km/h', '228 km/h Vmax'], de: ['7,1s 0–100 km/h', '228 km/h Vmax'], ru: ['7,1с до 100 км/ч', '228 км/ч'] } },
          handlingAgility: { score: 8.9, badges: { en: ['50:50 RWD', 'Balanced'], de: ['50:50 Heckantrieb', 'Ausgewogen'], ru: ['Задний 50:50', 'Сбалансированный'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['4× Discs · ~34.5m', 'Firm Pedal'], de: ['4× Scheiben · ~34,5m', 'Präzises Pedal'], ru: ['4× диски · ~34,5м', 'Точная педаль'] } },
          efficiencyFuel: { score: 8.5, badges: { en: ['4.7–5.5 L/100km', '1,020 km Range'], de: ['4,7–5,5 L/100km', '1.020 km Reichweite'], ru: ['4,7–5,5 л/100 км', 'Запас 1 020 км'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 6 Diesel', '190 HP Class'], de: ['Euro 6 Diesel', '190-PS-Klasse'], ru: ['Euro 6 Дизель', 'Класс 190 л.с.'] } },
          maintenanceRepairCosts: {
            score: 7.5,
            badges: { en: ['Modern B47 Base', 'Independent Spec.'], de: ['Moderner B47', 'Freie Spezis'], ru: ['Надёжный B47', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Fuel filter, glow plugs & coolant check', de: 'Kraftstofffilter, Glühkerzen & Kühlmittel', ru: 'Топливный фильтр, свечи и ОЖ' }, cost: '€240–€380' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & intake clean', de: 'Schwingungsdämpfer & Ansaugung', ru: 'Демпфер коленвала и чистка впуска' }, cost: '€540–€860' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'EGR cooler recall / leak check', de: 'AGR-Kühler-Rückruf / Dichtheit', ru: 'Охладитель EGR (отзыв BMW)' }, cost: '€400–€780', risk: { en: 'Coolant leak into intake', de: 'Kühlmittel im Ansaugtrakt', ru: 'Утечка ОЖ во впуск' }, damage: '€2,200–€3,600' },
                { when: { en: '185,000–245,000 km', de: '185.000–245.000 km', ru: '185–245 тыс. км' }, action: { en: 'DPF ash cleaning & boost sensors', de: 'DPF-Reinigung & Sensoren', ru: 'Чистка DPF и датчики' }, cost: '€650–€1,150', risk: { en: 'Backpressure wears turbo', de: 'Gegendruck schädigt Turbo', ru: 'Износ турбины' }, damage: '€2,400+' }
              ]
            }
          },
          depreciationResale: { score: 8.9, badges: { en: ['Top Diesel Demand', 'Very Firm Value'], de: ['Top-Nachfrage', 'Sehr wertstabil'], ru: ['Топ спроса', 'Отличная цена'] } }
        }
      },

      // 10. 125d (B47 BiTurbo 224 HP) — ZF 8HP only
      {
        id: '125d-b47-224',
        defaultGearboxId: '8-at',
        gearboxes: [{ id: '8-at', isDefault: true }],
        buyerFitGroup: 'diesel-b47',
        dossierGroup: 'f20-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 224,
        drivetrain: 'RWD',
        engineBadge: '125d (2.0L BiTurbo B47) • 224 HP',
        engineSubLabel: {
          en: 'B47D20 BiTurbo Diesel (03/2015–06/2019) • ZF 8-AT',
          de: 'B47D20 Biturbo-Diesel (03/2015–06/2019) • ZF 8-AT',
          ru: 'B47D20 Битурбо-дизель (03/2015–06/2019) • ZF 8-AT'
        },
        originalMsrp: { en: '€37,200 New', de: '37.200 € Neu', ru: '€37 200 новый' },
        estUsedPrice: '€18,800',
        perkLabel: { en: '450 Nm Hot-Diesel • ZF 8HP Std.', de: '450-Nm-Powerdiesel • ZF 8HP Serie', ru: '450 Н·м · Стандарт ZF 8HP' },
        remarkablePositives: {
          en: [
            'Colossal 450 Nm torque rockets from 0–100 in 6.3s',
            'Still achieves 5.2–6.0 L/100km on fast autobahn trips',
            'Standard ZF 8HP pairs effortlessly with twin-turbo pull',
            'Clean Euro 6 diesel with rare collector appeal',
            '50:50 rear-drive agility with upgraded brakes'
          ],
          de: [
            'Brutale 450 Nm sprinten in 6,3 s auf 100 km/h',
            'Schafft auf der Autobahn dennoch 5,2–6,0 L/100km',
            'Serienmäßige ZF 8HP harmoniert perfekt mit Biturbo',
            'Sauberes Euro 6 mit echtem Seltenheitswert',
            '50:50-Heckantrieb mit stärkerer Bremsanlage'
          ],
          ru: [
            'Колоссальные 450 Н·м разгоняют до 100 за 6,3 с',
            'Реальные 5,2–6,0 л/100 км даже на быстрой трассе',
            'Стандартный ZF 8HP идеально дружит с битурбо',
            'Чистый Euro 6 и редкий статус на рынке',
            'Азартное шасси 50:50 с усиленными тормозами'
          ]
        },
        notableNegatives: {
          en: [
            'Two-stage BiTurbo complexity raises repair bills',
            'Verify BMW EGR cooler recall completion before purchase',
            'Higher insurance & tax class than 118d / 120d',
            'Tight rear legroom and smaller 360 L boot',
            'Hard to find unmodified low-mileage examples'
          ],
          de: [
            'Zweistufiger Biturbo erhöht mögliche Reparaturkosten',
            'AGR-Kühler-Rückruf unbedingt schriftlich prüfen',
            'Höhere Steuer- und Versicherungsklasse',
            'Knapper Fondplatz und 360-L-Kofferraum',
            'Unverbastelte Exemplare mit wenig km sind rar'
          ],
          ru: [
            'Сложный битурбо повышает стоимость ремонта',
            'Проверьте выполнение отзыва по охладителю EGR',
            'Налог и страховка выше, чем у 118d / 120d',
            'Тесно сзади и багажник 360 л',
            'Живые нечипованные экземпляры встречаются редко'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 BiTurbo Diesel (B47D20)', de: '2.0L Reihenvierzylinder Biturbo-Diesel (B47)', ru: '2.0L R4 Битурбо-дизель (B47D20)' },
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          towingBraked: '1,200 kg',
          sprint0100: '6.3 s',
          topSpeed: '240 km/h',
          peakTorque: '450 Nm @ 1,500 rpm',
          passingPunch: { en: 'Explosive · 450 Nm Mid-Range', de: 'Gewaltig · 450 Nm Durchzug', ru: 'Ураганная · 450 Н·м' },
          realWorldFuel: '5.2–6.0 L/100km',
          tankRange: '52 L (~930 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.3,
            badges: { en: ['B47 BiTurbo', 'Check EGR & Turbos'], de: ['B47 Biturbo', 'AGR & Lader prüfen'], ru: ['B47 Битурбо', 'Проверь EGR и турбины'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 BiTurbo Diesel (B47D20)', de: '2.0L R4 Biturbo-Diesel (B47D20)', ru: '2.0L R4 битурбо-дизель (B47D20)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '165 kW (224 HP)', de: '165 kW (224 PS)', ru: '165 кВт (224 л.с.)' } }
                ],
                note: { en: 'Two-stage sequential twin-turbo delivers 450 Nm — strong B47 block, but higher boost plumbing complexity.', de: 'Zweistufiger Biturbo mit 450 Nm — starker B47-Block, aber komplexere Ladedruck-Peripherie.', ru: 'Двухступенчатый битурбо на 450 Н·м — крепкий блок, но сложная система наддува.' }
              },
              forcedInduction: {
                specs: [{ k: 'forcedInduction', v: { en: 'Two-Stage Sequential BiTurbo', de: 'Zweistufiger Biturbo', ru: 'Двухступенчатый битурбо' } }],
                note: { en: 'Small high-pressure turbo eliminates lag while the larger stage sustains pull past 4,000 rpm.', de: 'Kleiner Lader killt das Turboloch, großer Lader zieht souverän bis über 4.000 U/min.', ru: 'Малая турбина убирает яму, большая тянет до 4 000+ об/мин.' }
              },
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Hot-Diesel 450 Nm B47 — Huge Punch, Check BiTurbo & EGR Recall',
                strengths: ['Sequential twin-turbo builds instant 450 Nm torque paired with standard ZF 8HP.', 'B47 core block is far tougher than older N47 twin-turbo diesels.'],
                watchouts: ['Vacuum lines, boost changeover actuators, and EGR cooler need inspection past 120,000 km.', 'Often tuned heavily — confirm stock software and clean DPF health.'],
                beforeYouBuy: [
                  'Verify stamped BMW EGR cooler safety recall completion.',
                  'Test full-throttle pull from 1,500–4,200 rpm for smooth turbo changeover with no hesitation.',
                  'Check exhaust tip cleanliness (no soot) and ask about oil-change intervals.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–55,000 km / 1–3 yrs', action: '10–12k km oil changes & fuel filter', cost: '€200–€290', ifIgnored: 'Faster high-pressure turbo wear', damageCost: '€2,200+' },
                  { tier: 'yellow', km: '55,000–100,000 km / 3–6 yrs', action: 'ZF 8HP pan/fluid service & glow plugs', cost: '€540–€760', ifIgnored: 'Harsh shifts / cold start', damageCost: '€1,900+' },
                  { tier: 'orange', km: '100,000–145,000 km / 6–9 yrs', action: 'EGR cooler, vacuum hoses & intake clean', cost: '€480–€860', ifIgnored: 'Boost fault & limp mode', damageCost: '€1,800+' },
                  { tier: 'orange', km: '145,000–190,000 km / 8–12 yrs', action: 'Crank pulley damper & belt', cost: '€480–€760', ifIgnored: 'Thrown serpentine belt', damageCost: '€1,400+' },
                  { tier: 'red', km: '185,000–235,000 km / 10–14 yrs', action: 'BiTurbo actuators & DPF ash cleaning', cost: '€1,100–€1,900', ifIgnored: 'Twin-turbo failure & backpressure', damageCost: '€3,400+' },
                  { tier: 'red', km: '230,000–285,000+ km / 13–16 yrs', action: 'Timing chain & injector inspection', cost: '€1,600–€2,400', ifIgnored: 'Chain/fuel failure', damageCost: '€4,600+' }
                ]
              },
              de: {
                headline: 'Power-Diesel mit 450 Nm — Biturbo-Peripherie & AGR prüfen',
                strengths: ['Zweistufiger Biturbo baut sofort 450 Nm auf — serienmäßig mit ZF 8HP.', 'B47-Grundblock deutlich robuster als ältere N47-Biturbos.'],
                watchouts: ['Unterdruckschläuche, Umschaltklappen und AGR-Kühler ab 120.000 km prüfen.', 'Oft leistungsgesteigert — Serienzustand und intakten DPF kontrollieren.'],
                beforeYouBuy: [
                  'BMW-Rückruf für AGR-Kühler schriftlich bestätigen lassen.',
                  'Durchzug von 1.500–4.200 U/min auf ruckfreien Lader-Übergang testen.',
                  'Auspuffendrohr auf Rußfreiheit und kurze Ölwechsel prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–55.000 km / 1–3 J.', action: 'Öl alle 10–12 Tkm & Kraftstofffilter', cost: '200–290 €', ifIgnored: 'Schneller Turbo-Verschleiß', damageCost: '2.200 €+' },
                  { tier: 'yellow', km: '55.000–100.000 km / 3–6 J.', action: 'ZF-8HP-Ölwanne & Glühkerzen', cost: '540–760 €', ifIgnored: 'Schaltstöße', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '100.000–145.000 km / 6–9 J.', action: 'AGR-Kühler, Unterdruck & Ansaugung', cost: '480–860 €', ifIgnored: 'Ladedruckfehler & Notlauf', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '145.000–190.000 km / 8–12 J.', action: 'Schwingungsdämpfer & Riemen', cost: '480–760 €', ifIgnored: 'Riemenriss', damageCost: '1.400 €+' },
                  { tier: 'red', km: '185.000–235.000 km / 10–14 J.', action: 'Biturbo-Steller & DPF-Reinigung', cost: '1.100–1.900 €', ifIgnored: 'Turboladerschaden', damageCost: '3.400 €+' },
                  { tier: 'red', km: '230.000–285.000+ km / 13–16 J.', action: 'Steuerkette & Injektoren prüfen', cost: '1.600–2.400 €', ifIgnored: 'Ketten-/Einspritzschaden', damageCost: '4.600 €+' }
                ]
              },
              ru: {
                headline: 'Мощный дизель 450 Н·м — проверьте битурбо и отзыв EGR',
                strengths: ['Двухступенчатый битурбо выдаёт 450 Н·м в паре со стандартным ZF 8HP.', 'Блок B47 заметно крепче старого N47 BiTurbo.'],
                watchouts: ['Вакуумные шланги, актуаторы и охладитель EGR требуют внимания после 120 тыс. км.', 'Часто встречаются чипованные машины — ищите сток и живой DPF.'],
                beforeYouBuy: [
                  'Проверьте замену охладителя EGR по отзыву BMW.',
                  'Разгонитесь с 1 500 до 4 200 об/мин без провалов при переключении турбин.',
                  'Осмотрите чистоту выхлопной трубы и историю частых замен масла.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–55 тыс. км / 1–3 г.', action: 'Масло 10–12 тыс. км и фильтр', cost: '€200–290', ifIgnored: 'Износ турбин', damageCost: '€2 200+' },
                  { tier: 'yellow', km: '55–100 тыс. км / 3–6 лет', action: 'Масло с поддоном ZF 8HP', cost: '€540–760', ifIgnored: 'Толчки АКПП', damageCost: '€1 900+' },
                  { tier: 'orange', km: '100–145 тыс. км / 6–9 лет', action: 'EGR, вакуум и чистка впуска', cost: '€480–860', ifIgnored: 'Ошибки наддува', damageCost: '€1 800+' },
                  { tier: 'orange', km: '145–190 тыс. км / 8–12 лет', action: 'Демпфер коленвала и ремень', cost: '€480–760', ifIgnored: 'Обрыв ремня', damageCost: '€1 400+' },
                  { tier: 'red', km: '185–235 тыс. км / 10–14 лет', action: 'Актуаторы битурбо и чистка DPF', cost: '€1 100–1 900', ifIgnored: 'Отказ турбин', damageCost: '€3 400+' },
                  { tier: 'red', km: '230–285+ тыс. км / 13–16 лет', action: 'Проверка цепи и форсунок', cost: '€1 600–2 400', ifIgnored: 'Серьёзная поломка', damageCost: '€4 600+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.9, badges: { en: ['ZF 8HP Standard', '50:50 RWD'], de: ['ZF 8HP Serie', '50:50 Heckantrieb'], ru: ['ZF 8HP стандарт', 'Задний 50:50'] } },
          buildQualityRust: { score: 8.1, badges: { en: ['LCI Galvanized', 'Tight Trim'], de: ['LCI Verzinkt', 'Top-Qualität'], ru: ['LCI Оцинковка', 'Крепкий салон'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['NBT Evo iDrive', 'Low Fault Rate'], de: ['NBT Evo iDrive', 'Sehr stabil'], ru: ['NBT Evo iDrive', 'Стабильная сеть'] } },
          rideNoiseComfort: { score: 7.6, badges: { en: ['Quiet ~68 dB', 'Firm M Sport'], de: ['Ruhig ~68 dB', 'Straffes Fahrwerk'], ru: ['Тихий ~68 дБ', 'Упругая подвеска'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['LCI Trim Upgrade', 'Rotary iDrive'], de: ['LCI-Aufwertung', 'iDrive-Regler'], ru: ['Обновлённый LCI', 'Шайба iDrive'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['10.9m Turning', 'PDC Advisable'], de: ['10,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 10,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP', 'LED Lights Opt.'], de: ['5★ Euro NCAP', 'LED-Licht opt.'], ru: ['5★ Euro NCAP', 'Опц. LED-фары'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Row', 'High Tunnel'], de: ['Knapper Fond', 'Hoher Tunnel'], ru: ['Тесно сзади', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['360L Boot', '60/40 Split'], de: ['360L Kofferraum', '60/40 klappbar'], ru: ['Багажник 360 л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.9, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 9.0, badges: { en: ['6.3s 0–100 km/h', '240 km/h Vmax'], de: ['6,3s 0–100 km/h', '240 km/h Vmax'], ru: ['6,3с до 100 км/ч', '240 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['450 Nm @ 1,500', 'Explosive Pull'], de: ['450 Nm ab 1.500', 'Gewaltiger Zug'], ru: ['450 Н·м с 1 500', 'Ураганная тяга'] } },
          handlingAgility: { score: 8.9, badges: { en: ['50:50 RWD', 'Balanced'], de: ['50:50 Heckantrieb', 'Ausgewogen'], ru: ['Задний 50:50', 'Сбалансированный'] } },
          brakingPerformance: { score: 8.5, badges: { en: ['Large 4× Discs', '~34.2m 100–0'], de: ['Große Scheiben', '~34,2m 100–0'], ru: ['Крупные диски', '~34,2м 100–0'] } },
          efficiencyFuel: { score: 8.0, badges: { en: ['5.2–6.0 L/100km', '930 km Range'], de: ['5,2–6,0 L/100km', '930 km Reichweite'], ru: ['5,2–6,0 л/100 км', 'Запас 930 км'] } },
          taxInsuranceNorm: { score: 6.2, badges: { en: ['Euro 6 Diesel', '224 HP Class'], de: ['Euro 6 Diesel', '224-PS-Klasse'], ru: ['Euro 6 Дизель', 'Класс 224 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.9,
            badges: { en: ['BiTurbo Costs', 'Independent Spec.'], de: ['Biturbo-Kosten', 'Freie Spezis'], ru: ['Цены битурбо', 'Профильные СТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Fuel filter, glow plugs & ZF check', de: 'Kraftstofffilter, Glühkerzen & ZF-Check', ru: 'Топливный фильтр, свечи и ZF' }, cost: '€260–€420' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & vacuum lines', de: 'Schwingungsdämpfer & Unterdruckschläuche', ru: 'Демпфер коленвала и вакуум' }, cost: '€580–€920' }
              ],
              critical: [
                { when: { en: '100,000–145,000 km', de: '100.000–145.000 km', ru: '100–145 тыс. км' }, action: { en: 'EGR cooler recall & intake cleaning', de: 'AGR-Kühler-Rückruf & Ansaugung', ru: 'Охладитель EGR и чистка впуска' }, cost: '€480–€860', risk: { en: 'Coolant leak into intake', de: 'Kühlmittel im Ansaugtrakt', ru: 'Утечка ОЖ во впуск' }, damage: '€2,400–€3,800' },
                { when: { en: '185,000–235,000 km', de: '185.000–235.000 km', ru: '185–235 тыс. км' }, action: { en: 'BiTurbo actuators & DPF cleaning', de: 'Biturbo-Steller & DPF-Reinigung', ru: 'Актуаторы битурбо и чистка DPF' }, cost: '€1,100–€1,900', risk: { en: 'Twin-turbo failure', de: 'Turboladerschaden', ru: 'Отказ турбин' }, damage: '€3,400+' }
              ]
            }
          },
          depreciationResale: { score: 8.9, badges: { en: ['Rare Power Diesel', 'Very Firm Value'], de: ['Seltener Diesel', 'Sehr wertstabil'], ru: ['Редкий дизель', 'Отличная цена'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Alpinweiß III', code: '300', hex: '#f2f3f0', glow: 'rgba(242, 243, 240, 0.18)', isDefault: true },
    { name: 'Mineralweiß Metallic', code: 'A96', hex: '#e6e8e6', glow: 'rgba(230, 232, 230, 0.16)' },
    { name: 'Saphirschwarz Metallic', code: '475', hex: '#14171c', glow: 'rgba(65, 76, 92, 0.18)' },
    { name: 'Mineralgrau Metallic', code: 'B39', hex: '#4b5055', glow: 'rgba(75, 80, 85, 0.18)' },
    { name: 'Glaciersilber Metallic', code: 'A83', hex: '#bfc5cb', glow: 'rgba(191, 197, 203, 0.16)' },
    { name: 'Mediterranblau Metallic', code: 'C10', hex: '#1b355c', glow: 'rgba(27, 53, 92, 0.2)' },
    { name: 'Estorilblau II Metallic', code: 'B45', hex: '#005b9e', glow: 'rgba(0, 91, 158, 0.22)' },
    { name: 'Sunset Orange Metallic', code: 'C1X', hex: '#c84b20', glow: 'rgba(200, 75, 32, 0.22)' },
    { name: 'Melbourne Rot Metallic', code: 'A75', hex: '#8f1b22', glow: 'rgba(143, 27, 34, 0.2)' }
  ],
  engineDates: {
    '116i-n13-136': '09/2011–02/2015',
    '118i-b38-136': '03/2015–06/2019',
    '120i-b48-184': '07/2016–06/2019',
    '125i-b48-224': '07/2016–06/2019',
    '116d-b37-116': '03/2015–06/2019',
    '118d-n47-143': '09/2011–02/2015',
    '118d-b47-150': '03/2015–06/2019',
    '120d-n47-184': '09/2011–02/2015',
    '120d-b47-190': '03/2015–06/2019',
    '125d-b47-224': '03/2015–06/2019'
  },
  inDepth: {
    defaultEngineId: '118i-b38-136',
    defaultGroupKey: 'petrol-b38',
    verdict: {
      en: 'The **last rear-wheel-drive compact hatchback** in its class gives the BMW 1 Series (F20) a driving character no front-drive rival can replicate. With **50:50 weight balance**, sharp steering, and the **benchmark ZF 8HP automatic**, even a modest 118i or 118d feels genuinely engaging on winding roads.\n\nPracticality is its clear trade-off: **rear legroom is tight**, the driveshaft tunnel steals middle-seat space, and the **360 L boot** trails rivals like the VW Golf VII. For maximum peace of mind, target **2015–2019 LCI facelift cars** powered by the modular **B38/B48 petrol** or **B37/B47 diesel** engines — and always verify the EGR cooler recall on diesels.',
      de: 'Der **letzte Kompaktwagen seiner Klasse mit Heckantrieb** verleiht dem BMW 1er (F20) eine Fahrdynamik, an die kein Fronttriebler herankommt. Dank **50:50-Gewichtsverteilung**, direkter Lenkung und der **herausragenden ZF-8HP-Automatik** machen selbst ein 118i oder 118d auf der Landstraße richtig Freude.\n\nDer Preis dafür ist der Platz: **Im Fond geht es knapp zu**, der Kardantunnel stört in der Mitte und der **360-L-Kofferraum** bleibt kleiner als beim VW Golf VII. Für die beste Langzeitsubstanz lohnen sich **LCI-Facelift-Modelle (2015–2019)** mit den modularen **B38/B48-Benzinern** oder **B37/B47-Dieseln** — bei letzteren unbedingt den erledigten AGR-Kühler-Rückruf prüfen.',
      ru: '**Последний заднеприводный хэтчбек** в своём классе дарит BMW 1 Series (F20) управляемость, недоступную переднеприводным конкурентам. Благодаря **развесовке 50:50**, острому рулю и **эталонному автомату ZF 8HP** даже базовые 118i и 118d едут по-настоящему азартно.\n\nПлата за драйв — практичность: **сзади тесновато**, высокий тоннель мешает по центру, а **багажник на 360 л** уступает VW Golf VII. Для максимальной надёжности выбирайте **рестайлинг LCI (2015–2019)** с модульными моторами **B38/B48** или дизелями **B37/B47** (у последних обязательно проверьте отзыв по охладителю EGR).'
    },
    engineCosts: {
      '116i-n13-136': { group: 'petrol-n13', avgFuelL100: 6.8, fuelPrice: 1.78, tax: 102, ins: 640, service: 340 },
      '118i-b38-136': { group: 'petrol-b38', avgFuelL100: 6.3, fuelPrice: 1.78, tax: 86, ins: 620, service: 310 },
      '120i-b48-184': { group: 'petrol-b48', avgFuelL100: 6.9, fuelPrice: 1.78, tax: 132, ins: 710, service: 340 },
      '125i-b48-224': { group: 'petrol-b48', avgFuelL100: 7.1, fuelPrice: 1.78, tax: 148, ins: 790, service: 360 },
      '116d-b37-116': { group: 'diesel-b47', avgFuelL100: 4.8, fuelPrice: 1.66, tax: 172, ins: 620, service: 320 },
      '118d-n47-143': { group: 'diesel-n47', avgFuelL100: 5.1, fuelPrice: 1.66, tax: 218, ins: 680, service: 380 },
      '118d-b47-150': { group: 'diesel-b47', avgFuelL100: 4.9, fuelPrice: 1.66, tax: 204, ins: 670, service: 340 },
      '120d-n47-184': { group: 'diesel-n47', avgFuelL100: 5.3, fuelPrice: 1.66, tax: 228, ins: 740, service: 390 },
      '120d-b47-190': { group: 'diesel-b47', avgFuelL100: 5.1, fuelPrice: 1.66, tax: 212, ins: 730, service: 350 },
      '125d-b47-224': { group: 'diesel-b47', avgFuelL100: 5.6, fuelPrice: 1.66, tax: 242, ins: 840, service: 410 }
    },
    groups: {
      'petrol-n13': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Average Chassis', note: 'Solid body & brakes; oil leaks & engine wear appear on older cars.' },
            { source: 'ADAC Pannenstatistik', value: 'Watch Ignition/Chain', note: 'Early N13 cars show more coil, coolant & chain faults than LCI.' },
            { source: 'Owner Survey', value: '82% Reliability', note: 'Rewarding to drive, but requires proactive oil-change care.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Fahrwerk', note: 'Gute Bremsen & Karosserie; ältere N13 zeigen öfter Ölfeuchte.' },
            { source: 'ADAC Pannenstatistik', value: 'Kette & Zündung', note: 'Frühe N13 fallen häufiger bei Spulen, Kühlwasser & Kette auf.' },
            { source: 'Käufer-Feedback', value: '82 % Zuverlässigkeit', note: 'Macht viel Fahrspaß, braucht aber konsequente Ölwechsel.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкое шасси', note: 'Хорошие тормоза и кузов; на ранних N13 бывают течи масла.' },
            { source: 'ADAC Pannenstatistik', value: 'Цепь и катушки', note: 'Ранние N13 чаще требуют внимания по ОЖ и цепи, чем LCI.' },
            { source: 'Опрос владельцев', value: '82% надёжность', note: 'Приятный в езде, но требует частой замены масла.' }
          ]
        },
        extendedChecks: {
          en: ['Cold-start engine and listen for timing chain rattle for 5–10 seconds.', 'Inspect thermostat housing and coolant expansion tank for dried residue.', 'Check service book for oil changes every 10–12,000 km.'],
          de: ['Kaltstart 5–10 Sekunden auf Steuerkettenrasseln abhören.', 'Thermostatgehäuse und Ausgleichsbehälter auf Kühlmittelspuren prüfen.', 'Scheckheft auf Ölwechsel alle 10–12.000 km kontrollieren.'],
          ru: ['Послушайте холодный запуск 5–10 секунд на предмет шума цепи.', 'Осмотрите термостат и бачок ОЖ на следы подтёков.', 'Проверьте сервисную историю на замены масла раз в 10–12 тыс. км.']
        },
        savingsNote: {
          en: 'Lower used purchase price leaves budget headroom for preventive chain and cooling maintenance.',
          de: 'Der günstigere Kaufpreis lässt Puffer für vorsorgliche Ketten- und Kühlwasserpflege.',
          ru: 'Низкая цена покупки оставляет запас бюджета на профилактику цепи и охлаждения.'
        },
        market: {
          supplyDemand: { en: 'Broad German supply of pre-LCI 116i/118i cars.', de: 'Großes Angebot an Vor-Facelift-116i/118i in Deutschland.', ru: 'Большой выбор дорестайлинговых 116i/118i.' },
          sweetSpot: { en: '2013–2015 example with documented chain work (€7,800–€9,500).', de: 'Baujahr 2013–2015 mit belegtem Kettentausch (7.800–9.500 €).', ru: '2013–2015 г.в. с подтверждённой заменой цепи (€7 800–9 500).' },
          outlook3to5yr: { en: 'Flat value floor (~€6,000–€7,400) for clean rear-drive examples.', de: 'Stabile Preisuntergrenze (ca. 6.000–7.400 €) für gepflegte Hecktriebler.', ru: 'Устойчивый порог цены (€6 000–7 400) для живых машин.' }
        },
        watchoutExtra: {
          en: ['Test blue smoke from tailpipe after 2 minutes of warm idle (valve stem seals).', 'Check rear subframe mounts and brake lines on winter-driven cars.'],
          de: ['Nach 2 Minuten warmem Leerlauf auf blauen Rauch achten (Schaftdichtungen).', 'Hinterachsträger und Bremsleitungen bei Winterautos prüfen.'],
          ru: ['Проверьте отсутствие синего дыма после 2 минут работы на холостых.', 'Осмотрите задний подрамник и тормозные трубки.']
        }
      },
      'petrol-b38': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Above Average', note: 'LCI F20 scores cleanly on suspension, lights & emissions.' },
            { source: 'ADAC Pannenstatistik', value: 'Strong Improvement', note: 'Far fewer powertrain callouts than pre-LCI N13 petrols.' },
            { source: 'Owner Survey', value: '90% Reliability', note: 'Praises punchy city torque, Euro 6 peace of mind & ZF 8HP.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Über Durchschnitt', note: 'LCI-F20 überzeugt bei Fahrwerk, Licht & Abgasuntersuchung.' },
            { source: 'ADAC Pannenstatistik', value: 'Deutlich besser', note: 'Viel weniger Motorpannen als bei den frühen N13-Modellen.' },
            { source: 'Käufer-Feedback', value: '90 % Zuverlässigkeit', note: 'Lob für munteren Antritt, Euro 6 & ZF-8HP-Automatik.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Рестайлинг LCI отлично проходит проверки подвески и света.' },
            { source: 'ADAC Pannenstatistik', value: 'Большой прогресс', note: 'Намного меньше поломок двигателя по сравнению с N13.' },
            { source: 'Опрос владельцев', value: '90% надёжность', note: 'Хвалят бодрую тягу, Euro 6 и автомат ZF 8HP.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect plastic oil filter housing for dried coolant crust or oil weeping.', 'Check engine mounts for heavy cabin vibration at warm idle in gear.', 'Verify LED headlights and iDrive screen brightness on Advantage/M Sport trims.'],
          de: ['Kunststoff-Ölfiltergehäuse auf Kühlmittelkruste oder Ölfeuchte prüfen.', 'Motorlager im warmen Leerlauf (Stufe D) auf Vibrationen testen.', 'LED-Scheinwerfer und iDrive-Display auf Pixelfehler/Ausfall prüfen.'],
          ru: ['Осмотрите пластиковый корпус маслофильтра на следы антифриза.', 'Проверьте вибрацию опор двигателя в положении D.', 'Проверьте яркость LED-фар и экрана iDrive.']
        },
        savingsNote: {
          en: 'Lower tax, clean Euro 6 petrol access, and avoided DPF bills make 118i B38 ideal under 15,000 km/yr.',
          de: 'Niedrige Steuer, Euro 6 und fehlende DPF-Kosten machen den 118i B38 ideal bis 15.000 km/Jahr.',
          ru: 'Низкий налог, Euro 6 и отсутствие DPF делают 118i B38 лучшим выбором до 15 000 км/год.'
        },
        market: {
          supplyDemand: { en: 'Very strong German demand for 2016–2019 Advantage & M Sport 118i.', de: 'Sehr starke Nachfrage nach 2016–2019er 118i Advantage & M Sport.', ru: 'Очень высокий спрос на 118i 2016–2019 гг.' },
          sweetSpot: { en: '2017–2019 118i Advantage with LED lights & PDC (€11,800–€14,500).', de: '2017–2019er 118i Advantage mit LED & PDC (11.800–14.500 €).', ru: '2017–2019 118i Advantage с LED и PDC (€11 800–14 500).' },
          outlook3to5yr: { en: 'Gradual depreciation (~€9,200–€11,200) supported by last-RWD status.', de: 'Ruhiger Wertverlauf (ca. 9.200–11.200 €) dank letztem Heckantrieb.', ru: 'Плавное снижение цены (€9 200–11 200) благодаря заднему приводу.' }
        },
        watchoutExtra: {
          en: ['Swap factory runflat tyres for regular tyres if ride feels overly harsh.', 'Check front thrust-arm bushings for knocking over speed bumps.'],
          de: ['Bei hartem Abrollen auf normale Non-Runflat-Reifen umrüsten.', 'Vordere Zugstrebenlager über Bodenwellen auf Poltern prüfen.'],
          ru: ['При жёсткой езде замена шин Runflat на обычные заметно повышает комфорт.', 'Проверьте сайлентблоки передних рычагов на лежачих полицейских.']
        }
      },
      'petrol-b48': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Above Average', note: 'Later 2016–2019 builds show clean mechanical inspection scores.' },
            { source: 'ADAC Pannenstatistik', value: 'Rare Breakdowns', note: 'Modular B48 architecture earns high durability praise.' },
            { source: 'Owner Survey', value: '93% Reliability', note: 'Praised as the ideal blend of pace, efficiency, and RWD agility.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Über Durchschnitt', note: 'Späte Baujahre 2016–2019 glänzen bei der Hauptuntersuchung.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr selten Pannen', note: 'Modulare B48-Technik gilt als sehr langlebig und standfest.' },
            { source: 'Käufer-Feedback', value: '93 % Zuverlässigkeit', note: 'Gelobt für perfekte Mischung aus Tempo, Effizienz & Heckantrieb.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Свежие машины 2016–2019 гг. отлично проходят техосмотр.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие отказы', note: 'Модульный B48 заслужил отличную репутацию по ресурсу.' },
            { source: 'Опрос владельцев', value: '93% надёжность', note: 'Лучший баланс динамики, расхода и заднего привода.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect oil filter housing and thin upper coolant vent hose for leaks.', 'Check rear tyres and brake discs for signs of hard driving or tuning.', 'Confirm ZF 8HP shifts crisply both cold and warm.'],
          de: ['Ölfiltergehäuse und dünne Kühlmittel-Entlüftungsleitung auf Lecks prüfen.', 'Hinterreifen und Bremsen auf Hinweise auf harte Fahrweise kontrollieren.', 'ZF-8HP-Automatik kalt und warm auf weiche Schaltung testen.'],
          ru: ['Проверьте корпус маслофильтра и тонкий шланг вентиляции ОЖ.', 'Осмотрите задние шины и тормоза на следы агрессивной езды.', 'Проверьте работу ZF 8HP на холодную и горячую.']
        },
        savingsNote: {
          en: '120i/125i B48 deliver hot-hatch performance without the fuel, tyre, and insurance bills of six-cylinder models.',
          de: '120i/125i B48 bieten starkes Tempo ohne Sprit-, Reifen- und Versicherungskosten eines Sechszylinders.',
          ru: '120i/125i B48 дают отличную динамику без расходов на содержание 6-цилиндровых версий.'
        },
        market: {
          supplyDemand: { en: 'Scarce, sought-after enthusiast compacts holding high prices.', de: 'Knappe, gesuchte Varianten mit sehr stabilem Preisniveau.', ru: 'Редкие и востребованные версии с высокой ценой.' },
          sweetSpot: { en: '2017–2019 120i M Sport or Advantage with ZF 8HP (€16,000–€18,800).', de: '2017–2019er 120i mit ZF 8HP (16.000–18.800 €).', ru: '2017–2019 120i с ZF 8HP (€16 000–18 800).' },
          outlook3to5yr: { en: 'Very firm resale (~€13,000–€16,200) as clean RWD petrols disappear.', de: 'Sehr wertstabil (ca. 13.000–16.200 €), da reine Hecktriebler selten werden.', ru: 'Отличное сохранение цены (€13 000–16 200).' }
        },
        watchoutExtra: {
          en: ['Avoid examples with undocumented Stage 1/2 software remaps.', 'Inspect water pump bracket for slow coolant weeping.'],
          de: ['Fahrzeuge mit unbelegten Tuning-Files lieber meiden.', 'Wasserpumpen-Bereich auf langsamen Kühlmittelverlust prüfen.'],
          ru: ['Избегайте машин с непонятным чип-тюнингом.', 'Проверьте область помпы на подтёки антифриза.']
        }
      },
      'diesel-n47': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Mileage Hero', note: 'High-km fleet cars age well in suspension and cabin trim.' },
            { source: 'ADAC Pannenstatistik', value: 'Check Chain/DPF', note: 'Rear N47 timing chain & short-trip DPF clogging dominate complaints.' },
            { source: 'Owner Survey', value: '84% Reliability', note: 'Owners love 1,000 km range once chain service is completed.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Dauerläufer-Basis', note: 'Langstreckenfahrzeuge halten bei Fahrwerk & Innenraum sehr gut durch.' },
            { source: 'ADAC Pannenstatistik', value: 'Kette & DPF prüfen', note: 'N47-Steuerkette und Kurzstrecken-DPF sind Hauptthemen.' },
            { source: 'Käufer-Feedback', value: '84 % Zuverlässigkeit', note: 'Hohe Zufriedenheit mit 1.000 km Reichweite nach Kettenwechsel.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкий ходовой ресурс', note: 'Трассовые экземпляры отлично держатся по подвеске и салону.' },
            { source: 'ADAC Pannenstatistik', value: 'Цепь и DPF', note: 'Главные жалобы — задняя цепь N47 и городской DPF.' },
            { source: 'Опрос владельцев', value: '84% надёжность', note: 'Очень любят запас хода 1 000 км после замены цепи.' }
          ]
        },
        extendedChecks: {
          en: ['Listen cold near the firewall for metallic timing chain scraping.', 'Ask for invoices proving updated N47 chain kit or 12–15k km oil changes.', 'Inspect exhaust tip for black soot indicating DPF issues.'],
          de: ['Kaltstart hinten am Block auf metallisches Ketten-Schaben abhören.', 'Rechnungen für Steuerkettenwechsel oder 15.000-km-Ölwechsel verlangen.', 'Endrohr auf schwarzen Ruß prüfen (DPF-Zustand).'],
          ru: ['Послушайте холодный мотор у моторного щита на шум цепи.', 'Спросите чеки на замену цепи или частые замены масла (12–15 тыс. км).', 'Проверьте чистоту выхлопной трубы (DPF).']
        },
        savingsNote: {
          en: '118d/120d N47 return ~5.0 L/100km on highways, paying back their lower used price rapidly for commuters.',
          de: '118d/120d N47 fahren auf Langstrecke mit rund 5,0 L/100km extrem günstig.',
          ru: '118d/120d N47 расходуют ~5,0 л/100 км на трассе и быстро окупают покупку.'
        },
        market: {
          supplyDemand: { en: 'Massive German used supply across all mileage bands.', de: 'Sehr großes Gebrauchtwagen-Angebot in Deutschland.', ru: 'Огромный выбор на рынке Германии.' },
          sweetSpot: { en: '2013–2015 118d/120d with documented chain work (€8,900–€11,200).', de: '2013–2015er 118d/120d mit belegtem Kettentausch (8.900–11.200 €).', ru: '2013–2015 118d/120d с заменённой цепью (€8 900–11 200).' },
          outlook3to5yr: { en: 'Gradual floor (~€6,800–€8,600) dictated by Euro 5 city rules.', de: 'Solide Untergrenze (ca. 6.800–8.600 €), abhängig von Euro-5-Regeln.', ru: 'Умеренный спад (€6 800–8 600) из-за норм Euro 5.' }
        },
        watchoutExtra: {
          en: ['Check dual-mass flywheel vibration on manual cars past 160,000 km.', 'Inspect crank pulley damper rubber for cracks on cold idle.'],
          de: ['Bei Handschaltern ab 160.000 km auf ZMS-Vibrationen achten.', 'Schwingungsdämpfer auf Risse im Gummi prüfen.'],
          ru: ['На механике после 160 тыс. км проверьте вибрации двухмассового маховика.', 'Осмотрите демпферный шкив коленвала на трещины.']
        }
      },
      'diesel-b47': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Strong Reliability', note: 'LCI diesels rank cleanly among compact German commuters.' },
            { source: 'ADAC Pannenstatistik', value: 'Few Callouts (Check EGR)', note: 'B47 chain fixes solved N47 issues; EGR cooler recall is main check.' },
            { source: 'Owner Survey', value: '91% Reliability', note: 'High praise for 1,000+ km range, torque & ZF 8HP pairing.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Hohe Zuverlässigkeit', note: 'LCI-Diesel überzeugen bei Langstrecken-Prüfungen.' },
            { source: 'ADAC Pannenstatistik', value: 'Wenige Pannen (AGR)', note: 'B47 entschärfte die Kette; AGR-Kühler-Rückruf bleibt wichtig.' },
            { source: 'Käufer-Feedback', value: '91 % Zuverlässigkeit', note: 'Großes Lob für 1.000+ km Reichweite, Durchzug & ZF 8HP.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Высокая надёжность', note: 'Дизели LCI отлично показывают себя на больших пробегах.' },
            { source: 'ADAC Pannenstatistik', value: 'Мало поломок (EGR)', note: 'Цепь B47 стала намного крепче; главный пункт — отзыв EGR.' },
            { source: 'Опрос владельцев', value: '91% надёжность', note: 'Хвалят запас 1 000+ км, тягу и автомат ZF 8HP.' }
          ]
        },
        extendedChecks: {
          en: ['Verify stamped completion of the BMW EGR cooler safety recall.', 'Inspect exhaust tailpipe for soot indicating healthy DPF regeneration.', 'Test ZF 8HP cold shifting and check for oil/coolant seepage.'],
          de: ['Nachweis über den getauschten AGR-Kühler (BMW-Rückruf) verlangen.', 'Endrohr auf blankes Metall (ohne Ruß) prüfen.', 'ZF-8HP-Kaltlauf und Dichtheit rund um den Motor kontrollieren.'],
          ru: ['Проверьте документальное подтверждение замены охладителя EGR.', 'Осмотрите выхлопную трубу на отсутствие чёрной сажи.', 'Проверьте работу ZF 8HP на холодную.']
        },
        savingsNote: {
          en: '4.5–5.5 L/100km Euro 6 diesels deliver the lowest cost per km for drivers exceeding 18,000–20,000 km annually.',
          de: 'Mit 4,5–5,5 L/100km und Euro 6 ideal für Vielfahrer ab 18.000–20.000 km pro Jahr.',
          ru: 'Расход 4,5–5,5 л/100 км и Euro 6 идеальны при пробегах от 18 000–20 000 км в год.'
        },
        market: {
          supplyDemand: { en: 'Very liquid German market for 118d/120d LCI Advantage & M Sport.', de: 'Sehr liquider deutscher Markt für 118d/120d LCI Advantage & M Sport.', ru: 'Очень ликвидный рынок 118d/120d LCI.' },
          sweetSpot: { en: '2016–2019 118d/120d Advantage with EGR recall done (€13,000–€16,500).', de: '2016–2019er 118d/120d Advantage mit erledigtem AGR-Rückruf (13.000–16.500 €).', ru: '2016–2019 118d/120d с выполненным отзывом EGR (€13 000–16 500).' },
          outlook3to5yr: { en: 'Strong floor (~€9,800–€12,800) backed by Euro 6 & high highway demand.', de: 'Hoher Restwert (ca. 9.800–12.800 €) dank Euro 6 und Langstrecken-Nachfrage.', ru: 'Хороший остаток цены (€9 800–12 800) благодаря Euro 6.' }
        },
        watchoutExtra: {
          en: ['Inspect intake manifold for soot buildup on cars above 130,000 km.', 'Budget for crank pulley damper replacement around 150,000–180,000 km.'],
          de: ['Ansaugbrücke ab 130.000 km auf Verkokung prüfen.', 'Schwingungsdämpfer zwischen 150.000 und 180.000 km einplanen.'],
          ru: ['Проверьте впускной коллектор на нагар после 130 тыс. км.', 'Планируйте замену демпферного шкива к 150–180 тыс. км.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: 'Mid-Cycle Facelift Upgrades (LCI · 2015)', de: 'Facelift-Upgrades (LCI · 2015)', ru: 'Обновления рестайлинга (LCI · 2015)' },
      faceliftKicker: { en: 'LCI Facelift', de: 'LCI-Facelift', ru: 'LCI Рестайлинг' },
      trims: [
        {
          id: 'basis',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'База' },
          name: 'Basis',
          delta: { en: 'Baseline', de: 'Basispreis', ru: 'Базовая цена' },
          isSweetSpot: false,
          summary: {
            en: 'Bare-bones fleet entry missing key comfort aids like cruise control and rear PDC.',
            de: 'Schlichte Flotten-Basis oft ohne Tempomat, Parksensoren hinten oder Lederlenkrad.',
            ru: 'Скромная базовая версия часто без круиза и заднего парктроника.'
          },
          highlights: {
            en: ['Manual AC & basic radio/iDrive', '16-inch steel/alloy wheels', 'Halogen headlights standard'],
            de: ['Manuelle Klimaanlage & Radio', '16-Zoll-Räder (oft Stahl)', 'Halogen-Scheinwerfer Serie'],
            ru: ['Ручной кондиционер и базовое радио', 'Диски 16 дюймов', 'Галогенные фары']
          }
        },
        {
          id: 'advantage',
          tierClass: 'tier-3',
          tier: { en: 'Value Pick', de: 'Preis-Leistung', ru: 'Оптимум' },
          name: 'Advantage',
          delta: { en: '+€900–€1,400', de: '+900–1.400 €', ru: '+€900–1 400' },
          isSweetSpot: true,
          summary: {
            en: 'The smartest used buy — adds everyday essentials without M Sport stiffness or inflated prices.',
            de: 'Die beste Alltagswahl — bringt alle wichtigen Extras ohne straffes M-Fahrwerk oder hohen Aufpreis.',
            ru: 'Самая разумная покупка — все нужные опции без переплаты и жёсткости M Sport.'
          },
          highlights: {
            en: ['Rear PDC & cruise control', 'Multifunction leather wheel', 'Fog lights & storage package'],
            de: ['PDC hinten & Tempomat', 'Multifunktions-Lederlenkrad', 'Nebelscheinwerfer & Ablagenpaket'],
            ru: ['Задний парктроник и круиз-контроль', 'Кожаный мультируль', 'Противотуманки и пакет хранения']
          }
        },
        {
          id: 'sport-line',
          tierClass: 'tier-5',
          tier: { en: 'Dynamic', de: 'Sportlich', ru: 'Динамичная' },
          name: 'Sport Line',
          delta: { en: '+€1,600–€2,400', de: '+1.600–2.400 €', ru: '+€1 600–2 400' },
          isSweetSpot: false,
          summary: {
            en: 'Upgraded sport seats with adjustable side bolsters and gloss-black exterior trim.',
            de: 'Bringt die sehr guten Sportsitze mit Seitenwangen-Verstellung und Hochglanz-Akzente.',
            ru: 'Отличные спортивные кресла с поддержкой и чёрный глянцевый декор.'
          },
          highlights: {
            en: ['BMW Sport seats with red stitching', '17-inch alloy wheels', 'Gloss-black bumper & grille trim'],
            de: ['BMW Sportsitze mit roten Nähten', '17-Zoll-Leichtmetallräder', 'Hochglanz-Schwarz-Akzente außen'],
            ru: ['Спортивные сиденья с красной строчкой', '17-дюймовые диски', 'Чёрный глянцевый декор']
          }
        },
        {
          id: 'urban-line',
          tierClass: 'tier-5',
          tier: { en: 'Style', de: 'Stilvoll', ru: 'Стильная' },
          name: 'Urban Line',
          delta: { en: '+€1,500–€2,300', de: '+1.500–2.300 €', ru: '+€1 500–2 300' },
          isSweetSpot: false,
          summary: {
            en: 'Comfort-focused trim with brighter satin-silver exterior accents and ambient cabin lighting.',
            de: 'Komfortbetonte Linie mit mattsilbernen Exterieur-Akzenten und schicker Innenraum-Optik.',
            ru: 'Комфортная линия со светлыми акцентами и уютным интерьером.'
          },
          highlights: {
            en: ['Satin-silver kidney slats & bumper trim', 'Ambient interior lighting package', 'Part-leather / cloth comfort seats'],
            de: ['Mattsilberne Nierenstreben & Spangen', 'Ambiente-Lichtpaket im Innenraum', 'Stoff-/Leder-Komfortsitze'],
            ru: ['Серебристые акценты решётки', 'Подсветка салона Ambient', 'Комбинированные кресла']
          }
        },
        {
          id: 'm-sport',
          tierClass: 'tier-8',
          tier: { en: 'Top Spec', de: 'Top-Linie', ru: 'Топ-версия' },
          name: 'M Sport',
          delta: { en: '+€2,800–€4,200', de: '+2.800–4.200 €', ru: '+€2 800–4 200' },
          isSweetSpot: false,
          summary: {
            en: 'Full M aero kit, Alcantara sport seats, and firmer suspension — highest resale demand.',
            de: 'Volles M-Aeropaket, Alcantara-Sportsitze und strafferes Fahrwerk — am gefragtesten auf dem Markt.',
            ru: 'Аэропакет M, кресла из алькантары и жёсткая подвеска — максимум ликвидности.'
          },
          highlights: {
            en: ['M aerodynamics bumpers & Shadowline', 'Alcantara/cloth sport seats & M wheel', '18-inch M wheels & stiffer suspension'],
            de: ['M-Aerodynamikpaket & Shadowline', 'Alcantara-Sportsitze & M-Lenkrad', '18-Zoll-M-Räder & straffes Fahrwerk'],
            ru: ['Аэродинамический пакет M и Shadowline', 'Спортивные кресла алькантара', 'Диски 18" M и спортподвеска']
          }
        }
      ],
      matrix: [
        { feature: { en: 'Rear PDC Parking Sensors', de: 'PDC Parksensoren hinten', ru: 'Задний парктроник PDC' }, vals: ['opt', 'std', 'opt', 'opt', 'std'] },
        { feature: { en: 'Cruise Control', de: 'Tempomat (Geschwindigkeitsregelung)', ru: 'Круиз-контроль' }, vals: ['opt', 'std', 'opt', 'opt', 'std'] },
        { feature: { en: 'LED Headlights (LCI)', de: 'LED-Scheinwerfer (LCI)', ru: 'LED-фары (LCI)' }, vals: ['opt', 'opt', 'opt', 'opt', 'opt'] },
        { feature: { en: 'BMW Sport Seats', de: 'BMW Sportsitze', ru: 'Спортивные сиденья' }, vals: ['opt', 'opt', 'std', 'opt', 'std'] },
        { feature: { en: 'Ambient Light Package', de: 'Lichtpaket / Ambiente', ru: 'Подсветка салона' }, vals: ['opt', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'M Aerodynamics Package', de: 'M-Aerodynamikpaket', ru: 'Аэропакет M' }, vals: ['no', 'no', 'no', 'no', 'std'] },
        { feature: { en: 'Shadowline Gloss Window Trim', de: 'Hochglanz Shadowline', ru: 'Глянцевая окантовка' }, vals: ['no', 'opt', 'opt', 'no', 'std'] }
      ],
      interiorNotes: {
        en: [
          'Standard front seats feel flat on long trips; BMW Sport seats (standard on Sport Line & M Sport) add adjustable thigh support and far better bolstering.',
          'Prioritize cars with Navigation Professional or LCI iDrive screens — base radio displays look dated today.'
        ],
        de: [
          'Die Seriensitze bieten wenig Seitenhalt; die BMW-Sportsitze (Serie bei Sport Line & M Sport) mit ausziehbarer Schenkelauflage lohnen sich enorm.',
          'Exemplare mit Navigation Professional oder LCI-iDrive wirken deutlich moderner als das kleine Basisradio.'
        ],
        ru: [
          'Базовые кресла плоские; спортивные сиденья BMW (в Sport Line и M Sport) намного удобнее в дальних поездках.',
          'Ищите машины с Navigation Professional или обновлённым iDrive LCI — базовый экран выглядит устаревшим.'
        ]
      },
      cabinByPowertrain: {
        default: {
          en: 'LCI (2015+) introduces gloss-black climate bezels, higher-grade chrome switchgear, and updated NBT / NBT Evo iDrive screens.',
          de: 'Ab dem Facelift (2015+) gibt es eine edlere Hochglanz-Mittelkonsole, Chrom-Akzente und das schnellere NBT / NBT-Evo-iDrive.',
          ru: 'После рестайлинга (2015+) появились глянцевая консоль, хромированные кнопки и быстрая мультимедиа NBT / NBT Evo.'
        }
      },
      faceliftUpgrades: {
        en: [
          'Completely redesigned front fascia with slimmer headlights and wider L-shaped LED taillights.',
          'Replaced early N13/N47 units with modular Euro 6 B38/B48 petrol and B37/B47 diesel engines.',
          'Upgraded interior trim quality, faster iDrive infotainment, and optional full LED headlights.'
        ],
        de: [
          'Komplett überarbeitete Front mit schmaleren Scheinwerfern und breiten L-förmigen LED-Rückleuchten.',
          'Wechsel von frühen N13/N47-Motoren auf modulare Euro-6-Aggregate (B38/B48 & B37/B47).',
          'Aufgewerteter Innenraum, schnelleres iDrive-System und optionale Voll-LED-Scheinwerfer.'
        ],
        ru: [
          'Полностью новая передняя часть и широкие L-образные LED-фонари сзади.',
          'Замена ранних N13/N47 на модульные моторы Euro 6 (B38/B48 и B37/B47).',
          'Улучшенная отделка салона, быстрый iDrive и опциональные LED-фары.'
        ]
      }
    }
  }
});
