// AutoDuel Vehicle Data — audi-q2-ga
registerAutoDuelVehicle({
  roster: {
    id: 'audi-q2-ga',
    number: '60',
    carType: 'suv',
    gridOrder: 60,
    gridLabel: 'Audi Q2 (GA)',
    yearMake: '2016–2026 AUDI',
    shortTitle: 'AUDI Q2 (GA)',
    fullName: '2016–2026 Audi Q2 (GA)',
    rarityClass: 'rarity-common',
    rarityLabel: { en: 'COMPACT PREMIUM SUV', de: 'KOMPAKTES PREMIUM-SUV', ru: 'КОМПАКТНЫЙ ПРЕМИУМ-SUV' },
    drivetrain: 'FWD',
    image: 'assets/audi-q2-ga.webp',
    imageFacing: 'right',
    defaultEngineId: '35-tfsi-150',
    productionSite: {
      country: 'DE',
      en: 'Germany (Ingolstadt)',
      de: 'Deutschland (Ingolstadt)',
      ru: 'Германия (Ингольштадт)'
    },

    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspTorsion',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: { en: 'Firm & Composed MQB', de: 'Straff & Souverän (MQB)', ru: 'Упругая и собранная MQB' },
      highwayNoise: { en: '~68 dB · Quiet Cabin', de: '~68 dB · Ruhiger Innenraum', ru: '~68 дБ · Тихий салон' },
      cabinMaterials: { en: 'Solid Fit · Hard Door Trims', de: 'Top-Verarbeitung · Harte Türen', ru: 'Точная сборка · Жёсткие двери' },
      controls: '@physButtons',
      turningCircle: '11.1 m',
      visibility: { en: 'High Seating · Wide C-Pillar', de: 'Hohe Sitzposition · Breite C-Säule', ru: 'Высокая посадка · Широкая C-стойка' },
      euroNcap: '★★★★★ (2016)',
      safetyTech: { en: '✓ ESP · ✓ 6 Airbags · ✓ Pre Sense Front', de: '✓ ESP · ✓ 6 Airbags · ✓ Pre Sense Front', ru: '✓ ESP · ✓ 6 подушек · ✓ Pre Sense Front' },
      rearRoom: { en: 'Adequate · Narrower than Q3', de: 'Ausreichend · Kompakter als Q3', ru: 'Умеренный · Теснее, чем Q3' },
      isofixEntry: { en: '✓ 2× ISOFIX · Raised Entry', de: '✓ 2× ISOFIX · Bequemer Einstieg', ru: '✓ 2× ISOFIX · Высокая посадка' },
      bootVolume: '405 L / 1,050 L',
      seatUtility: { en: '60/40 Split-Fold Rear Bench', de: '60/40 geteilt umklappbare Bank', ru: 'Спинка складывается 60/40' },
      payloadRoof: '515 kg · 60 kg Roof',
      gearbox: '@manual6',
      clutchDmf: '@singleClutch',
      driveline: 'FWD · Open Diff',
      chassisFeel: { en: 'Agile Progressive Steering', de: 'Agil mit Progressivlenkung', ru: 'Юркая с прогрессивной рейкой' },
      tractionDiff: { en: 'FWD · Electronic Traction', de: 'FWD · Traktionskontrolle', ru: 'FWD · Электронная антипробуксовка' },
      braking1000: '~35.5 m',
      brakeSetup: '@discs4',
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'gearboxModel', v: { en: 'Audi/VW MQ200/MQ250 6-Speed Manual', de: 'Audi/VW MQ200/MQ250 6-Gang-Schaltgetriebe', ru: '6-ст. МКПП Audi/VW MQ200/MQ250' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
            { k: 'fluidService', v: { en: '75W Gear Oil (~120,000 km)', de: '75W Getriebeöl (~120.000 km)', ru: 'Масло 75W (~120 000 км)' } }
          ],
          note: { en: 'Clean mechanical shift feel with zero mechatronic failure risk.', de: 'Präzises mechanisches Schaltgefühl ohne Mechatronik-Risiko.', ru: 'Чёткая механика без риска дорогой поломки мехатроника.' }
        },
        clutchDmf: '@clutchSingle',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspTorsionBeam' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'MacPherson Front · Torsion Beam (FWD) / Multi-Link (quattro)', de: 'MacPherson vorn · Verbundlenker (FWD) / Mehrlenker (quattro)', ru: 'McPherson спереди · Балка (FWD) / Многорычажка (quattro)' } }],
          note: { en: 'Crisp body control; S line dampers and 18–19" wheels transmit sharp bumps.', de: 'Straffe, sichere Abstimmung; S-line-Fahrwerk und 18–19 Zoll wirken auf Querfugen hart.', ru: 'Собранная подвеска; пакет S line и диски 18–19" жёстко проходят стыки.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~68 dB(A) at 130 km/h', de: '~68 dB(A) bei 130 km/h', ru: '~68 дБ(А) при 130 км/ч' } }],
          note: { en: 'Well-suppressed engine and wind noise for a compact crossover.', de: 'Gut gedämmte Wind- und Motorgeräusche für ein kompaktes SUV.', ru: 'Хорошая шумоизоляция ветра и мотора для компактного кроссовера.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Soft-Touch Upper Dash · Hard Plastic Rear Doors', de: 'Soft-Touch oben · Hartplastik an Türverkleidungen', ru: 'Мягкий верх панели · Жёсткий пластик дверей' } }],
          note: { en: 'Tight Audi assembly and crisp switchgear; rear door cards feel cheaper than A3 8V.', de: 'Exakte Audi-Verarbeitung und gute Schalter; Türtafeln schlichter als im A3 8V.', ru: 'Отличная подгонка деталей и чёткие кнопки, но дверные карты проще, чем в A3 8V.' }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: { specs: [{ k: 'turningDiam', v: '11.1 m' }, { k: 'bodyDimensions', v: '4,208 × 1,794 mm' }], note: { en: 'Compact 4.21 m length makes urban parking remarkably easy.', de: 'Kompakte 4,21 m Länge erleichtern das Einparken in engen Innenstädten.', ru: 'Компактная длина 4,21 м сильно упрощает городскую парковку.' } },
        visibility: { specs: [{ k: 'sightlines', v: { en: 'Raised View Ahead · Thick C-Pillar Blade', de: 'Gute Übersicht vorn · Breite C-Säulen-Blende', ru: 'Хороший обзор вперёд · Широкая накладка C-стойки' } }], note: { en: 'The signature C-pillar blade creates a rear blind spot — rear sensors or camera are essential.', de: 'Die breite C-Säulen-Blende sorgt für toten Winkel — Parksensoren oder Kamera sind Pflicht.', ru: 'Фирменная накладка C-стойки ограничивает обзор назад — парктроники или камера обязательны.' } }
      },
      safetyProtection: {
        euroNcap: { specs: [{ k: 'ncapOverall', v: '★★★★★ (2016)' }, { k: 'airbagsCount', v: { en: '6 Airbags', de: '6 Airbags', ru: '6 подушек' } }], note: { en: 'Strong 93% adult occupant crash protection score.', de: 'Starke 93 % beim Erwachsenenschutz im Euro NCAP.', ru: 'Высокий результат 93% по защите взрослых пассажиров.' } },
        safetyTech: { specs: [{ k: 'activeAssists', v: { en: '✓ ESP · ✓ Audi pre sense front (AEB)', de: '✓ ESP · ✓ Audi pre sense front (Notbrems)', ru: '✓ ESP · ✓ Audi pre sense front (AEB)' } }], note: { en: 'Verify radar calibration after any front bumper or windscreen repair.', de: 'Nach Frontschaden oder Scheibentausch Sensor-Kalibrierung prüfen.', ru: 'После ремонта бампера или лобового стекла проверяйте калибровку радара.' } }
      },
      passengerSpaceErgonomics: {
        rearRoom: { specs: [{ k: 'wheelbase', v: '2,601 mm' }], note: { en: 'Comfortable up front; rear bench suits children and average-height adults.', de: 'Vorn sehr luftig; Fond passt gut für Kinder und mittelgroße Erwachsene.', ru: 'Спереди просторно; задний ряд оптимален для детей и пассажиров среднего роста.' } },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Elevated SUV Sill', de: '✓ 2× ISOFIX · Erhöhter Einstieg', ru: '✓ 2× ISOFIX · Удобная высокая посадка' } }], note: { en: 'Easy hip-height entry for daily child-seat duty.', de: 'Bequeme Sitzhöhe erleichtert das Anschnallen im Alltag.', ru: 'Удобная высота посадки упрощает ежедневное использование детских кресел.' } }
      },
      interiorBootSpace: {
        bootVolume: { specs: [{ k: 'bootUpDown', v: '405 L / 1,050 L' }], note: { en: 'Useful square 405 L bay (355 L on quattro); flat floor with optional variable deck.', de: 'Praxistaugliche 405 L (355 L beim quattro); ebener Boden mit variablem Ladeboden.', ru: 'Удобный отсек 405 л (355 л у quattro); ровный пол с двойным настилом.' } },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: '60/40 Split-Fold Rear Bench', de: '60/40 geteilt umklappbare Bank', ru: 'Складывание спинки 60/40' } }], note: { en: 'Optional electric tailgate adds everyday convenience.', de: 'Optionale elektrische Heckklappe erhöht den Alltagskomfort.', ru: 'Опциональный электропривод багажника повышает удобство.' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '515 kg' }, { k: 'roofLoad', v: '60 kg' }], note: { en: 'Solid family payload; roof limit of 60 kg covers standard roof boxes.', de: 'Gute Zuladungsreserve; 60 kg Dachlast reichen für übliche Dachboxen.', ru: 'Хорошая грузоподъёмность; 60 кг на крышу хватает для обычного бокса.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '1,325 kg' }], note: { en: 'Standard progressive steering gives sharp, nimble city and B-road turn-in.', de: 'Serienmäßige Progressivlenkung sorgt für handliches, direktes Einlenken.', ru: 'Прогрессивный руль в базе делает кроссовер юрким и точным в поворотах.' } },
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
        q2CompactPremium: {
          en: 'You want Audi badge prestige in a city-sized footprint: 4.21 m length, raised entry, and crisp progressive steering fit tight streets easily.',
          de: 'Du willst Audi-Qualität im kompakten City-Format: 4,21 m Länge, bequemer Einstieg und direkte Progressivlenkung passen perfekt in enge Straßen.',
          ru: 'Тебе нужен премиальный Audi компактного размера: Длина 4,21 м, высокая посадка и острый руль идеальны для тесного города.'
        },
        q2StrongResale: {
          en: 'You care about low depreciation: Compact Audi crossovers enjoy fast German resale liquidity and strong value floors.',
          de: 'Du legst Wert auf geringen Wertverlust: Kompakte Audi-SUVs verkaufen sich schnell und halten ihren Restwert überdurchschnittlich gut.',
          ru: 'Тебе важна ликвидность: Компактные кроссоверы Audi быстро продаются на вторичке и отлично держат цену.'
        },
        q2BalancedAllrounder: {
          en: 'You want the sweet-spot engine: 150 PS turbo petrol pairs brisk everyday pace with modest fuel bills and smooth refinement.',
          de: 'Du suchst den idealen Allrounder: Der 150-PS-Benziner verbindet zügigen Alltagszug mit ruhigem Lauf und moderatem Verbrauch.',
          ru: 'Ты ищешь оптимальный мотор: 150-сильный бензин сочетает бодрую динамику, тихую работу и умеренный расход.'
        },
        q2QuattroGrip: {
          en: 'You want all-weather confidence: quattro AWD plus multi-link rear suspension transforms wet, alpine, and motorway stability.',
          de: 'Du willst Allwetter-Traktion: quattro-Allrad und Mehrlenker-Hinterachse steigern Stabilität bei Nässe, Schnee und Autobahntempo deutlich.',
          ru: 'Тебе нужен полный привод: quattro и задняя многорычажка заметно улучшают устойчивость в дождь, снег и на трассе.'
        },
        q2DryDsgTraffic: {
          en: 'You sit in heavy stop-and-go traffic daily with an automatic: 7-speed dry-clutch DQ200 wears faster than wet-clutch DQ381 units.',
          de: 'Du stehst täglich im Stop-and-Go mit Automatik: Das trockene 7-Gang-DSG (DQ200) verschleißt im Stau schneller als das nasse DQ381.',
          ru: 'Ты каждый день стоишь в пробках на автомате: Сухая 7-DSG (DQ200) изнашивается в заторах быстрее мокрой DQ381.'
        },
        q2RearBlindSpot: {
          en: 'You rely on shoulder checks without cameras: The wide signature C-pillar blade creates a noticeable rear blind spot.',
          de: 'Du schaust ohne Kamera nach hinten: Die breite C-Säulen-Blende erzeugt einen spürbaren toten Winkel beim Spurwechsel und Parken.',
          ru: 'Ты привык парковаться без камеры: Широкая декоративная стойка C создаёт заметную слепую зону сзади.'
        },
        q2FirmRide: {
          en: 'You expect plush SUV softness: Firm MQB suspension (especially on S line or 18–19" wheels) transmits sharp bumps into the cabin.',
          de: 'Du erwartest weichen SUV-Komfort: Das straffe Fahrwerk (besonders bei S line oder 18–19 Zoll) gibt kurze Schläge trocken weiter.',
          ru: 'Ты ждёшь мягкости большого SUV: Плотная подвеска (особенно S line на 18–19") жёстко передаёт острые стыки.'
        },
        q2ModestSpace: {
          en: 'You haul tall adults or bulky strollers weekly: Rear legroom and 405 L boot (355 L quattro) are smaller than a Q3 or Tiguan.',
          de: 'Du transportierst oft große Erwachsene oder Kinderwagen: Fondplatz und 405 L Kofferraum (355 L quattro) sind knapper als im Q3.',
          ru: 'Тебе нужно много места сзади и в багажнике: Второй ряд и отсек 405 л (355 л quattro) теснее, чем у Q3 или Tiguan.'
        },
        q2PricePremium: {
          en: 'You shop strictly by value per liter: A similarly equipped VW T-Roc or SEAT Ateca costs less with comparable mechanicals.',
          de: 'Du kaufst rein nach Preis-Leistung: Ein ähnlich ausgestatteter VW T-Roc oder SEAT Ateca bietet gleiche Technik oft günstiger.',
          ru: 'Ты выбираешь строго по цене: Схожий по технике VW T-Roc или SEAT Ateca обычно обходится дешевле.'
        }
      }
    },
    buyerFitGroups: {
      'small-tfsi': {
        summary: {
          en: 'Nimble, stylish urban premium crossover with low taxes, strong resale, and economical 3-cylinder petrol power.',
          de: 'Handliches Premium-City-SUV mit niedrigen Steuern, starkem Werterhalt und sparsamem Dreizylinder-Benziner.',
          ru: 'Юркий городской премиум-кроссовер с низким налогом, высокой ликвидностью и экономичным турбо-бензином.'
        },
        ideal: ['q2CompactPremium', 'q2StrongResale', 'globalPetrolCityZones'],
        skip: ['q2RearBlindSpot', 'q2DryDsgTraffic', 'q2ModestSpace', 'q2PricePremium']
      },
      'mid-tfsi': {
        summary: {
          en: 'The Q2 sweet spot — smooth 150 PS cylinder-deactivation turbo petrol delivering brisk pace and refined everyday usability.',
          de: 'Der Sweet Spot im Q2 — kultivierter 150-PS-Turbobenziner mit Zylinderabschaltung für zügigen, entspannten Alltag.',
          ru: 'Золотая середина линейки Q2 — ровный 150-сильный турбомотор с отключением цилиндров для города и трассы.'
        },
        ideal: ['q2BalancedAllrounder', 'q2CompactPremium', 'q2StrongResale', 'globalPetrolCityZones'],
        skip: ['q2DryDsgTraffic', 'q2RearBlindSpot', 'q2FirmRide', 'q2ModestSpace']
      },
      'big-tfsi': {
        summary: {
          en: 'Fast, planted quattro cruiser pairing 190 PS EA888 punch with durable wet-clutch DQ381 and multi-link rear suspension.',
          de: 'Souveräner quattro-Tourer mit 190 PS EA888-Durchzug, robustem Nass-DSG (DQ381) und Mehrlenker-Hinterachse.',
          ru: 'Быстрый полноприводный кроссовер с тягой 190 л.с., выносливой мокрой DQ381 и задней многорычажкой.'
        },
        ideal: ['q2QuattroGrip', 'q2CompactPremium', 'q2StrongResale', 'globalPetrolCityZones'],
        skip: ['q2ModestSpace', 'q2RearBlindSpot', 'q2FirmRide', 'q2PricePremium']
      },
      'small-tdi': {
        summary: {
          en: 'Frugal compact highway diesel for steady commuters — keep runs long enough for clean DPF regenerations.',
          de: 'Sparsamer Kompakt-Diesel für Pendler — ideal mit regelmäßigen Autobahnstrecken für saubere DPF-Regeneration.',
          ru: 'Экономичный компактный дизель для частых поездок по трассе и стабильного прогрева DPF.'
        },
        ideal: ['q2CompactPremium', 'q2StrongResale', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'q2DryDsgTraffic', 'q2RearBlindSpot', 'q2ModestSpace']
      },
      'big-tdi': {
        summary: {
          en: 'Long-legged 150 PS EA288 Evo cruiser with effortless torque and durable wet-clutch S tronic on automatic trims.',
          de: 'Langstreckenstarker 150-PS-EA288-Evo mit kräftigem Drehmoment und robustem Nass-DSG (DQ381) bei Automatik.',
          ru: 'Уверенный трассовый 150-сильный EA288 Evo с отличной тягой и надёжной мокрой DSG (DQ381).'
        },
        ideal: ['q2QuattroGrip', 'q2StrongResale', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'q2RearBlindSpot', 'q2FirmRide', 'q2ModestSpace']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized MQB Shell — Check Rear Brake Corrosion & Door Trim Rattles',
          strengths: ['Zinc-galvanized MQB body resists rust very well across European winters.', 'Tight outer panel gaps and durable paint quality.'],
          watchouts: ['Lightly used rear brake discs rust on urban cars; inspect front strut top mounts and lower bushes.'],
          beforeYouBuy: ['Inspect sills, rear subframe, and rear brake disc surfaces.', 'Listen for creaks or knocks over speed bumps.']
        },
        de: {
          headline: 'Verzinkte MQB-Karosserie — Hintere Bremsscheiben & Geräusche prüfen',
          strengths: ['Vollverzinkte MQB-Basis bietet sehr guten Rostschutz im europäischen Winter.', 'Exakte Spaltmaße und robuste Lackqualität.'],
          watchouts: ['Wenig beanspruchte hintere Bremsscheiben rosten im Stadtbetrieb; Domlager und Querlenker prüfen.'],
          beforeYouBuy: ['Schweller, Hinterachsträger und hintere Bremsscheiben prüfen.', 'Auf Poltern oder Knarzen über Bodenwellen achten.']
        },
        ru: {
          headline: 'Оцинкованный кузов MQB — проверьте задние тормозные диски и подвеску',
          strengths: ['Оцинкованный кузов MQB отлично противостоит коррозии зимой.', 'Точные зазоры и стойкое лакокрасочное покрытие.'],
          watchouts: ['На городских машинах ржавеют задние диски; осмотрите опорники и сайлентблоки рычагов.'],
          beforeYouBuy: ['Осмотрите пороги, задний подрамник и состояние задних тормозных дисков.', 'Проедьте по неровностям и прислушайтесь к стукам.']
        }
      },
      interiorQualityFeatures: {
        en: {
          headline: 'Tight Audi Assembly — Watch Hard Plastic Door Cards & MMI Software',
          strengths: ['Ergonomic physical rotary climate dials and crisp MMI controls.', 'Durable seat fabrics and solid dashboard assembly.'],
          watchouts: ['Door cards use harder plastics than the A3 8V.', 'Verify Bluetooth, navigation, and Virtual Cockpit pixels cleanly.'],
          beforeYouBuy: ['Test AC cooling, rotary dials, steering wheel buttons, and MMI screen pop-up/display.']
        },
        de: {
          headline: 'Solide Audi-Verarbeitung — Hartplastik-Türen & MMI prüfen',
          strengths: ['Echte Drehregler für Klima und intuitive MMI-Bedienung.', 'Robust bezogene Sitze und klapperfreies Cockpit.'],
          watchouts: ['Türverkleidungen mit mehr Hartplastik als im A3 8V.', 'Bluetooth, Navi und optionales Virtual Cockpit auf Fehler prüfen.'],
          beforeYouBuy: ['Klimaanlage, Drehregler, Lenkradtasten und MMI-Bildschirm vollständig durchtesten.']
        },
        ru: {
          headline: 'Добротная сборка Audi — проверьте MMI и материалы дверей',
          strengths: ['Удобные физические крутилки климата и понятный интерфейс MMI.', 'Износостойкие ткани и плотно собранная панель.'],
          watchouts: ['На дверных картах больше жёсткого пластика, чем в A3 8V.', 'Проверьте работу Bluetooth, навигации и дисплея.'],
          beforeYouBuy: ['Проверьте климат, все физические кнопки, мультируль и экран MMI.']
        }
      }
    },
    dossierGroups: {
      'standard-chassis': ['buildQualityRust', 'interiorQualityFeatures']
    },

    sharedGearboxes: {
      'mq200-6mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'MQ200 · 6-Speed Manual', de: 'MQ200 · Schaltgetriebe', ru: 'MQ200 · Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@singleClutch' },
        subStatDeltas: {
          transmissionDriveline: { score: 8.2, badges: { en: ['Reliable MQ200 6-MT'], de: ['Robustes MQ200 6-Gang'], ru: ['Надёжная MQ200 6-МКПП'] } }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [{ k: 'gearboxModel', v: { en: 'Audi/VW MQ200 6-Speed Manual', de: 'Audi/VW MQ200 6-Gang-Schaltgetriebe', ru: '6-ст. МКПП Audi/VW MQ200' } }],
              note: { en: 'Simple, lightweight manual gearbox well suited to 1.0 TFSI torque.', de: 'Einfaches, leichtgängiges Schaltgetriebe für den 1.0 TFSI.', ru: 'Простая и лёгкая механика, хорошо подходящая для 1.0 TFSI.' }
            },
            clutchDmf: '@clutchSingle'
          }
        }
      },
      'mq250-6mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'MQ250 · 6-Speed Manual', de: 'MQ250 · Schaltgetriebe', ru: 'MQ250 · Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        subStatDeltas: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Durable MQ250 6-MT'], de: ['Robustes MQ250 6-Gang'], ru: ['Надёжная MQ250 6-МКПП'] } }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [{ k: 'gearboxModel', v: { en: 'Audi/VW MQ250 6-Speed Manual', de: 'Audi/VW MQ250 6-Gang-Schaltgetriebe', ru: '6-ст. МКПП Audi/VW MQ250' } }],
              note: { en: 'Sturdy manual with zero mechatronic or DSG clutch-pack costs.', de: 'Robustes Schaltgetriebe ohne Mechatronik- oder DSG-Risiko.', ru: 'Крепкая механика без риска ремонта мехатроника и пакетов DSG.' }
            },
            clutchDmf: '@clutchDmf'
          }
        }
      },
      'dq200-7dsg': {
        category: 'automatic',
        label: { en: '7-Speed S tronic (Dry)', de: '7-Gang S tronic (Trocken)', ru: '7-ст. S tronic (Сухая)' },
        shortLabel: { en: '7-DSG', de: '7-S tronic', ru: '7-DSG' },
        subLabel: { en: 'DQ200 · Dry Dual-Clutch', de: 'DQ200 · Trocken-DKG', ru: 'DQ200 · Сухой робот' },
        specOverrides: { gearbox: '@dsg7Dry', clutchDmf: '@dualClutchDry' },
        subStatDeltas: {
          transmissionDriveline: { score: 6.1, badges: { en: ['DQ200 Dry S tronic', 'Watch City Wear'], de: ['DQ200 Trocken-DSG', 'Stadt-Verschleiß'], ru: ['DQ200 Сухой робот', 'Износ в пробках'] } }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [{ k: 'gearboxModel', v: { en: 'Audi/VW DQ200 7-Speed Dry Dual-Clutch', de: 'Audi/VW DQ200 7-Gang Trocken-DKG', ru: '7-ст. сухой робот Audi/VW DQ200' } }],
              note: { en: 'Crisp shifts and top fuel economy, but dry clutches wear faster in heavy traffic jams.', de: 'Schnelle Schaltvorgänge und sparsam, jedoch empfindlicher bei häufigem Stop-and-Go.', ru: 'Быстрая и экономичная, но сухие сцепления быстрее изнашиваются в пробках.' }
            },
            clutchDmf: '@clutchDmf'
          }
        },
        dossier: {
          en: {
            headline: 'DQ200 Dry 7-Speed S tronic — Smooth on Highways, Sensitive in Traffic',
            strengths: ['Fast, seamless upshifts and strong fuel economy on open roads.'],
            watchouts: ['2nd-gear shudder and mechatronic pressure faults appear on high-mileage urban cars.'],
            beforeYouBuy: ['Test low-speed creeping and 1→2→3 shifts when fully warm for judder.']
          },
          de: {
            headline: 'DQ200 Trocken-7-Gang S tronic — Stark auf Landstraße, sensibel im Stau',
            strengths: ['Schnelle, sanfte Schaltvorgänge und sehr günstiger Verbrauch.'],
            watchouts: ['Ruckeln im 2. Gang und Mechatronik-Defekte bei viel Stadtverkehr.'],
            beforeYouBuy: ['Warmgefahrenes Anfahren und 1→2→3-Schaltwechsel auf Ruckeln testen.']
          },
          ru: {
            headline: 'Сухая 7-ст. DQ200 S tronic — быстрая на трассе, чувствительная в пробках',
            strengths: ['Мгновенные переключения и минимальный расход топлива.'],
            watchouts: ['Вибрации на 2-й передаче и ошибки мехатроника при городской езде.'],
            beforeYouBuy: ['На прогретой коробке проверьте трогание и переключения 1→2→3 без рывков.']
          }
        },
        repairGuideExtra: {
          routine: [],
          critical: [
            {
              when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
              action: { en: 'Dry dual-clutch pack / mechatronic unit', de: 'Trockenkupplungs-Paket / Mechatronik', ru: 'Пакет сухих сцеплений / мехатроник' },
              cost: '€1,100–€2,000',
              risk: { en: 'Juddering launch or loss of odd/even gears', de: 'Ruckelndes Anfahren oder Ausfall einer Gangreihe', ru: 'Рывки при старте или пропадание ряда передач' },
              damage: '€1,500–€2,600'
            }
          ]
        }
      },
      'dq381-7dsg': {
        category: 'automatic',
        label: { en: '7-Speed S tronic (Wet)', de: '7-Gang S tronic (Nass)', ru: '7-ст. S tronic (Мокрая)' },
        shortLabel: { en: '7-DSG', de: '7-S tronic', ru: '7-DSG' },
        subLabel: { en: 'DQ381 · Wet Dual-Clutch', de: 'DQ381 · Nass-DKG', ru: 'DQ381 · Мокрый робот' },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet' },
        subStatDeltas: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust DQ381 Wet DSG', 'Service Every 120k'], de: ['Robustes DQ381 Nass-DSG', 'Ölwechsel 120 Tkm'], ru: ['Крепкая DQ381', 'Масло раз в 120к'] } }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [{ k: 'gearboxModel', v: { en: 'Audi/VW DQ381 7-Speed Wet Dual-Clutch', de: 'Audi/VW DQ381 7-Gang Nass-DKG', ru: '7-ст. мокрый робот Audi/VW DQ381' } }],
              note: { en: 'Strong, oil-cooled wet dual-clutch unit far tougher than dry DQ200.', de: 'Sehr belastbares, ölgekühltes Nasskupplungs-DSG — deutlich robuster als DQ200.', ru: 'Выносливый маслоохлаждаемый робот, заметно крепче сухой DQ200.' }
            },
            clutchDmf: '@clutchDmf'
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' },
              action: { en: 'DQ381 wet-DSG fluid & filter service', de: 'DQ381 Nass-DSG Ölwechsel inkl. Filter', ru: 'Замена масла и фильтра мокрой DQ381' },
              cost: '€280–€420'
            }
          ],
          critical: []
        }
      }
    },

    engines: [
      {
        id: '30-tfsi-116',
        engineRef: 'vag-1.0-tsi-115',
        fuelType: 'petrol',
        hp: 115,
        defaultGearboxId: 'mq200-6mt',
        gearboxes: [
          { id: 'mq200-6mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€17,400',
            specOverrides: { sprint0100: '10.3 s', topSpeed: '197 km/h', realWorldFuel: '5.5–6.3 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.2, badges: { en: ['10.3s 0–100 km/h', '197 km/h Vmax'], de: ['10,3s 0–100 km/h', '197 km/h Vmax'], ru: ['10,3с до 100', '197 км/ч'] } },
              efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km', 'Good Highway Range'], de: ['5,5–6,3 L/100km', 'Gute Reichweite'], ru: ['5,5–6,3 л/100 км', 'Хороший запас'] } }
            }
          }
        ],
        buyerFitGroup: 'small-tfsi',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        engineBadge: '1.0L TFSI • 116 HP',
        engineSubLabel: {
          en: '1.0L 3-Cyl Turbo (07/2016–09/2020 & 03/2024–2026) • FWD',
          de: '1.0L 3-Zyl. Turbo (07/2016–09/2020 & 03/2024–2026) • FWD',
          ru: '1.0L 3-цил. турбо (07/2016–09/2020 и 03/2024–2026) • FWD'
        },
        originalMsrp: { en: '€24,900 New', de: '24.900 € Neu', ru: '€24 900 новый' },
        estUsedPrice: '€16,200',
        perkLabel: { en: 'Lowest Tax & Fuel • Nimble City Entry', de: 'Niedrigste Steuer • Agiler City-Einstieg', ru: 'Низкий налог • Юркий городской вход' },
        remarkablePositives: {
          en: [
            'Proven belt-driven EA211 1.0 turbo durability',
            'Light front end sharpens city agility',
            'Compact 4.21 m length parks anywhere easily',
            'Quiet cruising cabin with crisp physical controls',
            'Low tax, insurance, and 5.5–6.3 L economy'
          ],
          de: [
            'Bewährter EA211-Zahnriemen-Dreizylinder mit solider Substanz',
            'Leichte Vorderachse macht den Q2 sehr handlich',
            'Kompakte 4,21 m Länge parken mühelos überall',
            'Ruhiger Innenraum mit klaren physischen Tasten',
            'Niedrige Steuer & Versicherung bei 5,5–6,3 L Verbrauch'
          ],
          ru: [
            'Надёжный ременной трёхцилиндровый мотор EA211',
            'Лёгкий передок делает кроссовер очень юрким',
            'Компактная длина 4,21 м удобна для парковки',
            'Тихий салон и понятные физические органы управления',
            'Низкие налог, страховка и расход 5,5–6,3 л'
          ]
        },
        notableNegatives: {
          en: [
            'Modest highway pull when carrying four adults',
            'Dry-clutch DQ200 S tronic wears faster in jams',
            'Tighter rear legroom than Q3 or T-Roc',
            'Firm ride over sharp urban speed bumps',
            'Audi pricing sits above VW T-Roc rivals'
          ],
          de: [
            'Mäßige Autobahn-Reserve bei voller Besetzung',
            'Trockenes DQ200 S tronic verschleißt im Stau schneller',
            'Knappere Beinfreiheit im Fond als im Q3',
            'Straffe Federung auf kurzen Querfugen',
            'Preisniveau über vergleichbaren VW T-Roc'
          ],
          ru: [
            'Скромный запас тяги на трассе с пассажирами',
            'Сухая DQ200 S tronic чувствительна к пробкам',
            'Меньше места в коленях сзади, чем в Q3',
            'Жёсткая отработка острых неровностей в городе',
            'Цена выше соплатформенного VW T-Roc'
          ]
        },
        specOverrides: {
          engineName: { en: '1.0L 3-Cyl TFSI (EA211)', de: '1.0L 3-Zyl. TFSI (EA211)', ru: '1.0L 3-цил. TFSI (EA211)' },
          towingBraked: '1,300 kg',
          sprint0100: '10.1 s',
          topSpeed: '197 km/h',
          realWorldFuel: '5.5–6.3 L/100km',
          tankRange: '50 L (~845 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          transmissionDriveline: { score: 8.2, badges: { en: ['Reliable MQ200 6-MT', 'Low Upkeep'], de: ['Robustes MQ200 6-Gang', 'Günstige Pflege'], ru: ['Надёжная MQ200 6-МКПП', 'Недорогая в уходе'] } },
          buildQualityRust: { score: 8.0, badges: { en: ['Galvanized MQB', 'Check Rear Discs'], de: ['Verzinkter MQB', 'Bremsscheiben hinten'], ru: ['Оцинкованный MQB', 'Диски сзади'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid CAN-Bus', 'Check MMI'], de: ['Solides Bordnetz', 'MMI prüfen'], ru: ['Надёжная шина', 'Проверить MMI'] } },
          rideNoiseComfort: { score: 7.0, badges: { en: ['Firm & Composed', 'Quiet ~68 dB'], de: ['Straff & Ruhig', 'Leise ~68 dB'], ru: ['Упругий ход', 'Тихо ~68 дБ'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Tight Audi Fit', 'Hard Door Cards'], de: ['Top-Passung', 'Harte Türtafeln'], ru: ['Точная сборка', 'Жёсткие двери'] } },
          visibilityManeuverability: { score: 7.2, badges: { en: ['4.21 m Compact', 'Wide C-Pillar'], de: ['Kompakte 4,21 m', 'Breite C-Säule'], ru: ['Компактные 4,21 м', 'Широкая C-стойка'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP', 'Pre Sense Front'], de: ['5★ Euro NCAP', 'Pre Sense Front'], ru: ['5★ Euro NCAP', 'Pre Sense Front'] } },
          passengerSpaceErgonomics: { score: 6.7, badges: { en: ['Easy SUV Entry', 'Moderate Rear Room'], de: ['Bequemer Einstieg', 'Mäßiger Fondplatz'], ru: ['Удобная посадка', 'Средний задний ряд'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['405 L Boot', '1,050 L Folded'], de: ['405 L Kofferraum', '1.050 L geklappt'], ru: ['Багажник 405 л', '1 050 л слож.'] } },
          payloadTowing: { score: 7.0, badges: { en: ['515 kg Payload', '1,300 kg Towing'], de: ['515 kg Zuladung', '1.300 kg Zuglast'], ru: ['Нагрузка 515 кг', 'Прицеп 1 300 кг'] } },
          accelerationOvertaking: { score: 6.0, badges: { en: ['10.1s 0–100 km/h', '197 km/h Vmax'], de: ['10,1s 0–100 km/h', '197 km/h Vmax'], ru: ['10,1с до 100', '197 км/ч'] } },
          handlingAgility: { score: 7.6, badges: { en: ['Agile Front End', 'Prog. Steering'], de: ['Agiles Handling', 'Progressivlenkung'], ru: ['Юркий передок', 'Прогресс. руль'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Clean Pedal'], de: ['4× Scheibe · ~35,5m', 'Gute Dosierung'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km', '~845 km Range'], de: ['5,5–6,3 L/100km', '~845 km Reichweite'], ru: ['5,5–6,3 л/100 км', '~845 км запас'] } },
          taxInsuranceNorm: { score: 8.2, badges: { en: ['Euro 6d Clean', 'Low Tax Tier'], de: ['Euro 6d Sauber', 'Günstige Steuer'], ru: ['Euro 6d', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 8.2,
            badges: { en: ['Low Routine Costs', 'Timing Belt Unit'], de: ['Günstige Wartung', 'Zahnriemen-Motor'], ru: ['Доступное ТО', 'Ремень ГРМ'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' },
                  action: { en: 'Timing belt kit & water pump inspection', de: 'Zahnriemen-Satz & Wasserpumpe prüfen/wechseln', ru: 'Комплект ремня ГРМ и проверка помпы' },
                  cost: '€650–€950'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Spark plugs & brake fluid service', de: 'Zündkerzen & Bremsflüssigkeit', ru: 'Свечи зажигания и тормозная жидкость' },
                  cost: '€220–€320'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: { en: 'Thermostat / water pump housing seepage', de: 'Thermostat- / Wasserpumpengehäuse', ru: 'Подтекание корпуса термостата / помпы' },
                  cost: '€480–€780',
                  risk: { en: 'Slow coolant loss and overheating', de: 'Schleichender Kühlmittelverlust', ru: 'Утечка антифриза и перегрев' },
                  damage: '€1,400–€2,400'
                },
                {
                  when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' },
                  action: { en: 'Turbo wastegate actuator rod corrosion', de: 'Wastegate-Gestänge am Turbolader', ru: 'Закисание актуатора вестгейта турбины' },
                  cost: '€320–€650',
                  risk: { en: 'Limp mode and boost fault codes', de: 'Notlauf und Ladedruckfehler', ru: 'Аварийный режим по наддуву' },
                  damage: '€900–€1,600'
                }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Top SUV Retention', 'Fast Liquidity'], de: ['Top-Werterhalt', 'Sehr gefragt'], ru: ['Топ ликвидность', 'Быстрая продажа'] } }
        }
      },
      {
        id: '30-tfsi-110',
        engineRef: 'vag-1.0-tsi-110',
        fuelType: 'petrol',
        hp: 110,
        defaultGearboxId: 'mq200-6mt',
        gearboxes: [{ id: 'mq200-6mt', isDefault: true }],
        buyerFitGroup: 'small-tfsi',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        engineBadge: '1.0L TFSI • 110 HP',
        engineSubLabel: {
          en: '1.0L 3-Cyl Turbo Facelift (10/2020–02/2024) • 6-MT • FWD',
          de: '1.0L 3-Zyl. Turbo Facelift (10/2020–02/2024) • 6-Gang • FWD',
          ru: '1.0L 3-цил. турбо рестайл (10/2020–02/2024) • 6-МКПП • FWD'
        },
        originalMsrp: { en: '€26,400 New', de: '26.400 € Neu', ru: '€26 400 новый' },
        estUsedPrice: '€19,500',
        perkLabel: { en: 'Facelift LED Optics • Simple 6-MT Entry', de: 'Facelift-Optik • Simpler 6-Gang-Einstieg', ru: 'Рестайлинг • Простая 6-МКПП' },
        remarkablePositives: {
          en: [
            'Facelift updates add standard LED headlights',
            'Simple manual-only pairing avoids DQ200 risks',
            'Clean Euro 6d-ISC-FCM urban access',
            'Easy 4.21 m urban parking footprint',
            'Frugal 5.4–6.2 L/100km mixed consumption'
          ],
          de: [
            'Facelift bringt serienmäßige LED-Scheinwerfer',
            'Reine Handschalter-Kombination umgeht DQ200-Risiko',
            'Saubere Euro-6d-ISC-FCM-Abgasnorm',
            'Handliches 4,21-m-Format für enge Städte',
            'Sparsame 5,4–6,2 L/100km im Alltag'
          ],
          ru: [
            'Рестайлинг добавил светодиодные фары в базе',
            'Только механика — нет рисков сухой DQ200',
            'Чистый экологический класс Euro 6d-ISC-FCM',
            'Удобный городской формат 4,21 м',
            'Экономичный расход 5,4–6,2 л/100 км'
          ]
        },
        notableNegatives: {
          en: [
            '11.2 s sprint feels modest on autobahn ramps',
            'No automatic gearbox offered on 110 PS tune',
            'Compact rear legroom for taller adults',
            'Stiff rear torsion beam over rough tarmac',
            'High used price relative to base power'
          ],
          de: [
            '11,2 s auf 100 wirken auf der Autobahn verhalten',
            'Keine Automatik für die 110-PS-Variante verfügbar',
            'Knapper Fondplatz für größere Erwachsene',
            'Straffe Verbundlenker-Achse auf schlechter Straße',
            'Hoher Gebrauchtpreis für die Basisleistung'
          ],
          ru: [
            'Разгон 11,2 с сдержанный при выходе на трассу',
            'Для версии 110 л.с. нет автомата',
            'Умеренный запас места сзади для высоких',
            'Жёсткая задняя балка на разбитом асфальте',
            'Высокая цена на вторичке для базовой мощности'
          ]
        },
        specOverrides: {
          engineName: { en: '1.0L 3-Cyl TFSI Evo (EA211)', de: '1.0L 3-Zyl. TFSI Evo (EA211)', ru: '1.0L 3-цил. TFSI Evo (EA211)' },
          towingBraked: '1,300 kg',
          sprint0100: '11.2 s',
          topSpeed: '197 km/h',
          realWorldFuel: '5.4–6.2 L/100km',
          tankRange: '50 L (~860 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          transmissionDriveline: { score: 8.2, badges: { en: ['Reliable MQ200 6-MT', 'Zero DSG Risk'], de: ['Robustes MQ200 6-Gang', 'Kein DSG-Risiko'], ru: ['Надёжная MQ200 6-МКПП', 'Без риска DSG'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Younger Facelift', 'Galvanized MQB'], de: ['Jüngeres Facelift', 'Verzinkter MQB'], ru: ['Свежий рестайл', 'Оцинкованный MQB'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid CAN-Bus', 'Check MMI'], de: ['Solides Bordnetz', 'MMI prüfen'], ru: ['Надёжная шина', 'Проверить MMI'] } },
          rideNoiseComfort: { score: 7.0, badges: { en: ['Firm & Composed', 'Quiet ~68 dB'], de: ['Straff & Ruhig', 'Leise ~68 dB'], ru: ['Упругий ход', 'Тихо ~68 дБ'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Updated Trim', 'Physical Controls'], de: ['Aufgewerteter Innenraum', 'Echte Tasten'], ru: ['Свежая отделка', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.2, badges: { en: ['4.21 m Compact', 'Wide C-Pillar'], de: ['Kompakte 4,21 m', 'Breite C-Säule'], ru: ['Компактные 4,21 м', 'Широкая C-стойка'] } },
          safetyProtection: { score: 7.9, badges: { en: ['5★ Euro NCAP', 'LED Standard'], de: ['5★ Euro NCAP', 'LED Serie'], ru: ['5★ Euro NCAP', 'LED в базе'] } },
          passengerSpaceErgonomics: { score: 6.7, badges: { en: ['Easy SUV Entry', 'Moderate Rear Room'], de: ['Bequemer Einstieg', 'Mäßiger Fondplatz'], ru: ['Удобная посадка', 'Средний задний ряд'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['405 L Boot', '1,050 L Folded'], de: ['405 L Kofferraum', '1.050 L geklappt'], ru: ['Багажник 405 л', '1 050 л слож.'] } },
          payloadTowing: { score: 7.0, badges: { en: ['515 kg Payload', '1,300 kg Towing'], de: ['515 kg Zuladung', '1.300 kg Zuglast'], ru: ['Нагрузка 515 кг', 'Прицеп 1 300 кг'] } },
          accelerationOvertaking: { score: 5.3, badges: { en: ['11.2s 0–100 km/h', '197 km/h Vmax'], de: ['11,2s 0–100 km/h', '197 km/h Vmax'], ru: ['11,2с до 100', '197 км/ч'] } },
          handlingAgility: { score: 7.6, badges: { en: ['Agile Front End', 'Prog. Steering'], de: ['Agiles Handling', 'Progressivlenkung'], ru: ['Юркий передок', 'Прогресс. руль'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Clean Pedal'], de: ['4× Scheibe · ~35,5m', 'Gute Dosierung'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 7.8, badges: { en: ['5.4–6.2 L/100km', '~860 km Range'], de: ['5,4–6,2 L/100km', '~860 km Reichweite'], ru: ['5,4–6,2 л/100 км', '~860 км запас'] } },
          taxInsuranceNorm: { score: 8.3, badges: { en: ['Euro 6d Clean', 'Low Tax Tier'], de: ['Euro 6d Sauber', 'Günstige Steuer'], ru: ['Euro 6d', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 8.1,
            badges: { en: ['Low Routine Costs', 'Timing Belt Unit'], de: ['Günstige Wartung', 'Zahnriemen-Motor'], ru: ['Доступное ТО', 'Ремень ГРМ'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' },
                  action: { en: 'Timing belt kit & water pump inspection', de: 'Zahnriemen-Satz & Wasserpumpe prüfen/wechseln', ru: 'Комплект ремня ГРМ и проверка помпы' },
                  cost: '€650–€950'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: { en: 'Thermostat / water pump housing seepage', de: 'Thermostat- / Wasserpumpengehäuse', ru: 'Подтекание корпуса термостата / помпы' },
                  cost: '€480–€780',
                  risk: { en: 'Slow coolant loss and overheating', de: 'Schleichender Kühlmittelverlust', ru: 'Утечка антифриза и перегрев' },
                  damage: '€1,400–€2,400'
                }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Top SUV Retention', 'Fast Liquidity'], de: ['Top-Werterhalt', 'Sehr gefragt'], ru: ['Топ ликвидность', 'Быстрая продажа'] } }
        }
      },
      {
        id: '14-tfsi-150',
        engineRef: 'vag-1.4-tsi-150-cod',
        fuelType: 'petrol',
        hp: 150,
        defaultGearboxId: 'mq250-6mt',
        gearboxes: [
          { id: 'mq250-6mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€16,900',
            specOverrides: { sprint0100: '8.5 s', topSpeed: '212 km/h', realWorldFuel: '6.0–6.8 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.5, badges: { en: ['8.5s 0–100 km/h', '212 km/h Vmax'], de: ['8,5s 0–100 km/h', '212 km/h Vmax'], ru: ['8,5с до 100', '212 км/ч'] } },
              efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.8 L/100km', 'ACT CoD Efficiency'], de: ['6,0–6,8 L/100km', 'Zylinderabschaltung'], ru: ['6,0–6,8 л/100 км', 'Откл. цилиндров'] } }
            }
          }
        ],
        buyerFitGroup: 'mid-tfsi',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        engineBadge: '1.4L TFSI • 150 HP',
        engineSubLabel: {
          en: '1.4L CoD Turbo (07/2016–08/2018) • Pre-OPF • FWD',
          de: '1.4L CoD Turbo (07/2016–08/2018) • Ohne OPF • FWD',
          ru: '1.4L CoD турбо (07/2016–08/2018) • Без OPF • FWD'
        },
        originalMsrp: { en: '€27,900 New', de: '27.900 € Neu', ru: '€27 900 новый' },
        estUsedPrice: '€15,800',
        perkLabel: { en: 'Pre-OPF 150 PS • Lower Used Entry', de: 'Ohne OPF • Günstiger 150-PS-Einstieg', ru: 'Без OPF • Доступные 150 л.с.' },
        remarkablePositives: {
          en: [
            'Strong 8.5s sprint with refined 4-cylinder smoothness',
            'Belt-driven EA211 avoids older chain troubles',
            'Lower used entry price than newer 1.5 TFSI',
            'Agile progressive steering suits winding roads',
            'Clean Euro 6 status with strong resale demand'
          ],
          de: [
            'Flotte 8,5 s auf 100 und ruhiger Vierzylinder-Lauf',
            'Zahnriemen-EA211 vermeidet frühere Kettenprobleme',
            'Günstigerer Gebrauchtwagenpreis als 1.5 TFSI',
            'Handliche Progressivlenkung für kurvige Landstraßen',
            'Saubere Euro-6-Norm und hohe Wiederverkaufsnachfrage'
          ],
          ru: [
            'Бодрый разгон 8,5 с и плавный 4-цилиндровый мотор',
            'Ременной EA211 избавлен от старых проблем с цепью',
            'Доступнее на вторичке, чем более свежий 1.5 TFSI',
            'Острый прогрессивный руль радует на серпантинах',
            'Чистый Euro 6 и высокий спрос при перепродаже'
          ]
        },
        notableNegatives: {
          en: [
            'Dry-clutch DQ200 S tronic dislikes heavy traffic',
            'CoD cylinder shut-off adds slight mechanical complexity',
            'Pre-facelift halogen headlights on base trims',
            'Compact rear seat and 405 L boot limits',
            'Plastic water pump module prone to weeping'
          ],
          de: [
            'Trockenes DQ200 S tronic mag keinen Dauerstau',
            'Zylinderabschaltung (CoD) erhöht die Komplexität',
            'Vor-Facelift-Basismodelle teils noch mit Halogenlicht',
            'Begrenzter Fondplatz und 405 L Kofferraum',
            'Kunststoff-Wasserpumpe neigt im Alter zum Schwitzen'
          ],
          ru: [
            'Сухая DQ200 S tronic не любит глухие пробки',
            'Система отключения цилиндров усложняет ГРМ',
            'Ранние базовые версии встречаются с галогеном',
            'Умеренный второй ряд и багажник 405 л',
            'Пластиковый узел помпы со временем подтекает'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L TFSI CoD (EA211)', de: '1.4L TFSI CoD (EA211)', ru: '1.4L TFSI CoD (EA211)' },
          towingBraked: '1,500 kg',
          sprint0100: '8.5 s',
          topSpeed: '212 km/h',
          realWorldFuel: '6.0–6.8 L/100km',
          tankRange: '50 L (~780 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Durable MQ250 6-MT', 'Zero DSG Risk'], de: ['Robustes MQ250 6-Gang', 'Kein DSG-Risiko'], ru: ['Надёжная MQ250 6-МКПП', 'Без риска DSG'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['Galvanized MQB', 'Check Rear Discs'], de: ['Verzinkter MQB', 'Bremsscheiben hinten'], ru: ['Оцинкованный MQB', 'Диски сзади'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Solid CAN-Bus', 'Check CoD Actuators'], de: ['Solides Bordnetz', 'CoD-Steller prüfen'], ru: ['Надёжная шина', 'Проверить CoD'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Smooth 4-Cyl', 'Quiet ~68 dB'], de: ['Ruhiger 4-Zyl.', 'Leise ~68 dB'], ru: ['Плавная четвёрка', 'Тихо ~68 дБ'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Tight Audi Fit', 'Hard Door Cards'], de: ['Top-Passung', 'Harte Türtafeln'], ru: ['Точная сборка', 'Жёсткие двери'] } },
          visibilityManeuverability: { score: 7.2, badges: { en: ['4.21 m Compact', 'Wide C-Pillar'], de: ['Kompakte 4,21 m', 'Breite C-Säule'], ru: ['Компактные 4,21 м', 'Широкая C-стойка'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP', 'Pre Sense Front'], de: ['5★ Euro NCAP', 'Pre Sense Front'], ru: ['5★ Euro NCAP', 'Pre Sense Front'] } },
          passengerSpaceErgonomics: { score: 6.7, badges: { en: ['Easy SUV Entry', 'Moderate Rear Room'], de: ['Bequemer Einstieg', 'Mäßiger Fondplatz'], ru: ['Удобная посадка', 'Средний задний ряд'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['405 L Boot', '1,050 L Folded'], de: ['405 L Kofferraum', '1.050 L geklappt'], ru: ['Багажник 405 л', '1 050 л слож.'] } },
          payloadTowing: { score: 7.5, badges: { en: ['515 kg Payload', '1,500 kg Towing'], de: ['515 kg Zuladung', '1.500 kg Zuglast'], ru: ['Нагрузка 515 кг', 'Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 7.2, badges: { en: ['8.5s 0–100 km/h', '212 km/h Vmax'], de: ['8,5s 0–100 km/h', '212 km/h Vmax'], ru: ['8,5с до 100', '212 км/ч'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Agile MQB Chassis', 'Prog. Steering'], de: ['Agiles MQB-Chassis', 'Progressivlenkung'], ru: ['Юркое шасси MQB', 'Прогресс. руль'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Clean Pedal'], de: ['4× Scheibe · ~35,5m', 'Gute Dosierung'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.8 L/100km', '~780 km Range'], de: ['6,0–6,8 L/100km', '~780 km Reichweite'], ru: ['6,0–6,8 л/100 км', '~780 км запас'] } },
          taxInsuranceNorm: { score: 7.8, badges: { en: ['Euro 6 Petrol', 'Low-Mod Tax'], de: ['Euro 6 Benziner', 'Niedrige Steuer'], ru: ['Euro 6 бензин', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['Moderate Service', 'Timing Belt Unit'], de: ['Faire Wartung', 'Zahnriemen-Motor'], ru: ['Умеренное ТО', 'Ремень ГРМ'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' },
                  action: { en: 'Timing belt kit & water pump service', de: 'Zahnriemen-Satz & Wasserpumpe', ru: 'Комплект ремня ГРМ и помпа' },
                  cost: '€750–€1,100'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: { en: 'Plastic water pump / thermostat module', de: 'Kunststoff-Wasserpumpe / Thermostat', ru: 'Пластиковый модуль помпы / термостата' },
                  cost: '€520–€850',
                  risk: { en: 'Coolant seepage and overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев' },
                  damage: '€1,500–€2,600'
                }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Top SUV Retention', 'Fast Liquidity'], de: ['Top-Werterhalt', 'Sehr gefragt'], ru: ['Топ ликвидность', 'Быстрая продажа'] } }
        }
      },
      {
        id: '35-tfsi-150',
        isDefault: true,
        engineRef: 'vag-1.5-tsi-evo-150',
        fuelType: 'petrol',
        hp: 150,
        defaultGearboxId: 'mq250-6mt',
        gearboxes: [
          { id: 'mq250-6mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€21,400',
            specOverrides: { sprint0100: '8.6 s', topSpeed: '218 km/h', realWorldFuel: '6.0–6.8 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.5, badges: { en: ['8.6s 0–100 km/h', '218 km/h Vmax'], de: ['8,6s 0–100 km/h', '218 km/h Vmax'], ru: ['8,6с до 100', '218 км/ч'] } },
              efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.8 L/100km', 'Smooth CoD Cruise'], de: ['6,0–6,8 L/100km', 'Effizientes CoD'], ru: ['6,0–6,8 л/100 км', 'Экономичный CoD'] } }
            }
          }
        ],
        buyerFitGroup: 'mid-tfsi',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        engineBadge: '1.5L TFSI • 150 HP',
        engineSubLabel: {
          en: '1.5L Evo CoD Turbo (11/2018–2026) • OPF • FWD',
          de: '1.5L Evo CoD Turbo (11/2018–2026) • OPF • FWD',
          ru: '1.5L Evo CoD турбо (11/2018–2026) • OPF • FWD'
        },
        originalMsrp: { en: '€29,900 New', de: '29.900 € Neu', ru: '€29 900 новый' },
        estUsedPrice: '€20,200',
        perkLabel: { en: 'Lineup Sweet Spot • 150 PS & Low Fuel', de: 'Sweet Spot • 150 PS & sparsam', ru: 'Оптимальный выбор • 150 л.с. и расход' },
        remarkablePositives: {
          en: [
            'Best Q2 balance of 8.6s pace and low fuel use',
            'Clean Euro 6d status with OPF future-proofing',
            'Facelift adds LED lamps and refined driver aids',
            'Agile progressive steering and tight 4.21 m length',
            'Benchmark compact-SUV resale demand in Germany'
          ],
          de: [
            'Bester Q2-Mix aus 8,6 s Sprint und geringem Verbrauch',
            'Zukunftssichere Euro-6d-Norm mit OPF',
            'Facelift mit LED-Licht und besseren Assistenten',
            'Agiles Handling dank Serien-Progressivlenkung',
            'Sehr hohe Nachfrage und bester Werterhalt'
          ],
          ru: [
            'Лучший баланс 8,6 с разгона и умеренного расхода',
            'Актуальный стандарт Euro 6d с фильтром OPF',
            'Рестайлинг добавил LED-оптику и новые ассистенты',
            'Острый прогрессивный руль и длина 4,21 м',
            'Отличная ликвидность и высокий остаточный ценник'
          ]
        },
        notableNegatives: {
          en: [
            'Optional DQ200 dry DSG wears in city jams',
            'Early 2019 manuals showed cold hesitation software',
            'Rear seat and 405 L boot trail Q3 and Tiguan',
            'Thick C-pillar blade limits rear visibility',
            'Noticeable Audi price premium over VW T-Roc'
          ],
          de: [
            'Optionales DQ200 Trocken-DSG verschleißt im Stau',
            'Frühe 2019er-Schalter teils mit Kaltlauf-Ruckeln',
            'Fond und 405 L Kofferraum kleiner als im Q3',
            'Breite C-Säulen-Blende mindert Sicht nach hinten',
            'Spürbarer Audi-Aufpreis gegenüber VW T-Roc'
          ],
          ru: [
            'Опциональная сухая DQ200 не любит пробки',
            'Ранние 2019 МКПП требовали обновления прошивки',
            'Второй ряд и багажник 405 л меньше, чем в Q3',
            'Широкая C-стойка ограничивает обзор назад',
            'Заметная переплата за бренд относительно T-Roc'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5L TFSI Evo CoD (EA211)', de: '1.5L TFSI Evo CoD (EA211)', ru: '1.5L TFSI Evo CoD (EA211)' },
          towingBraked: '1,500 kg',
          sprint0100: '8.6 s',
          topSpeed: '218 km/h',
          realWorldFuel: '6.0–6.8 L/100km',
          tankRange: '50 L (~780 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Durable MQ250 6-MT', 'Zero DSG Risk'], de: ['Robustes MQ250 6-Gang', 'Kein DSG-Risiko'], ru: ['Надёжная MQ250 6-МКПП', 'Без риска DSG'] } },
          buildQualityRust: { score: 8.1, badges: { en: ['Galvanized MQB', 'Tight Panel Gaps'], de: ['Verzinkter MQB', 'Exakte Spaltmaße'], ru: ['Оцинкованный MQB', 'Точная сборка'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid CAN-Bus', 'Check SW Update'], de: ['Solides Bordnetz', 'Update prüfen'], ru: ['Надёжная шина', 'Проверить ПО'] } },
          rideNoiseComfort: { score: 7.3, badges: { en: ['Refined 4-Cyl', 'Quiet ~68 dB'], de: ['Ruhiger 4-Zyl.', 'Leise ~68 dB'], ru: ['Тихий 4-цил.', 'Шум ~68 дБ'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Clean Ergonomics', 'Hard Door Cards'], de: ['Klare Ergonomie', 'Harte Türtafeln'], ru: ['Чёткая эргономика', 'Жёсткие двери'] } },
          visibilityManeuverability: { score: 7.2, badges: { en: ['4.21 m Compact', 'Wide C-Pillar'], de: ['Kompakte 4,21 m', 'Breite C-Säule'], ru: ['Компактные 4,21 м', 'Широкая C-стойка'] } },
          safetyProtection: { score: 7.9, badges: { en: ['5★ Euro NCAP', 'Pre Sense Front'], de: ['5★ Euro NCAP', 'Pre Sense Front'], ru: ['5★ Euro NCAP', 'Pre Sense Front'] } },
          passengerSpaceErgonomics: { score: 6.7, badges: { en: ['Easy SUV Entry', 'Moderate Rear Room'], de: ['Bequemer Einstieg', 'Mäßiger Fondplatz'], ru: ['Удобная посадка', 'Средний задний ряд'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['405 L Boot', '1,050 L Folded'], de: ['405 L Kofferraum', '1.050 L geklappt'], ru: ['Багажник 405 л', '1 050 л слож.'] } },
          payloadTowing: { score: 7.5, badges: { en: ['515 kg Payload', '1,500 kg Towing'], de: ['515 kg Zuladung', '1.500 kg Zuglast'], ru: ['Нагрузка 515 кг', 'Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 7.2, badges: { en: ['8.6s 0–100 km/h', '218 km/h Vmax'], de: ['8,6s 0–100 km/h', '218 km/h Vmax'], ru: ['8,6с до 100', '218 км/ч'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Agile MQB Chassis', 'Prog. Steering'], de: ['Agiles MQB-Chassis', 'Progressivlenkung'], ru: ['Юркое шасси MQB', 'Прогресс. руль'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Clean Pedal'], de: ['4× Scheibe · ~35,5m', 'Gute Dosierung'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.8 L/100km', '~780 km Range'], de: ['6,0–6,8 L/100km', '~780 km Reichweite'], ru: ['6,0–6,8 л/100 км', '~780 км запас'] } },
          taxInsuranceNorm: { score: 7.8, badges: { en: ['Euro 6d Clean', 'Low-Mod Tax'], de: ['Euro 6d Sauber', 'Faire Steuer'], ru: ['Euro 6d', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['Fair Service Tier', 'Timing Belt Unit'], de: ['Faire Wartung', 'Zahnriemen-Motor'], ru: ['Умеренное ТО', 'Ремень ГРМ'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '180,000–210,000 km / 10 yrs', de: '180.000–210.000 km / 10 J.', ru: '180–210 тыс. км / 10 лет' },
                  action: { en: 'Timing belt kit & water pump service', de: 'Zahnriemen-Satz & Wasserpumpe', ru: 'Комплект ремня ГРМ и помпа' },
                  cost: '€750–€1,100'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: { en: 'Thermostat / water pump housing leaks', de: 'Thermostat- / Wasserpumpengehäuse', ru: 'Утечки корпуса термостата / помпы' },
                  cost: '€520–€850',
                  risk: { en: 'Coolant seepage and overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев' },
                  damage: '€1,500–€2,600'
                }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Top SUV Retention', 'Fast Liquidity'], de: ['Top-Werterhalt', 'Sehr gefragt'], ru: ['Топ ликвидность', 'Быстрая продажа'] } }
        }
      },
      {
        id: '40-tfsi-190',
        engineRef: 'vag-2.0-tsi-190-gen3b',
        fuelType: 'petrol',
        hp: 190,
        defaultGearboxId: 'dq381-7dsg',
        gearboxes: [{ id: 'dq381-7dsg', isDefault: true }],
        buyerFitGroup: 'big-tfsi',
        dossierGroup: 'standard-chassis',
        drivetrain: 'AWD',
        engineBadge: '2.0L TFSI • 190 HP',
        engineSubLabel: {
          en: '2.0L EA888 Gen3B (05/2017–2026) • DQ381 • quattro',
          de: '2.0L EA888 Gen3B (05/2017–2026) • DQ381 • quattro',
          ru: '2.0L EA888 Gen3B (05/2017–2026) • DQ381 • quattro'
        },
        originalMsrp: { en: '€35,900 New', de: '35.900 € Neu', ru: '€35 900 новый' },
        estUsedPrice: '€23,900',
        perkLabel: { en: 'quattro + Wet DQ381 • 6.7s Pace', de: 'quattro + Nass-DQ381 • 6,7s', ru: 'quattro + DQ381 • 6,7с' },
        remarkablePositives: {
          en: [
            'Effortless 6.7s sprint with all-weather quattro grip',
            'Robust wet-clutch DQ381 replaces dry DQ200',
            'Upgraded multi-link rear axle sharpens handling',
            '1,800 kg braked towing suits active weekends',
            'Strong used demand among compact-SUV buyers'
          ],
          de: [
            'Souveräne 6,7 s auf 100 mit quattro-Allradtraktion',
            'Robustes Nass-DSG DQ381 statt trockenem DQ200',
            'Mehrlenker-Hinterachse steigert Fahrkomfort & Grip',
            '1.800 kg Anhängelast für Freizeit und Anhänger',
            'Starke Nachfrage auf dem Gebrauchtwagenmarkt'
          ],
          ru: [
            'Уверенный разгон 6,7 с с полным приводом quattro',
            'Выносливая мокрая DQ381 вместо сухой DQ200',
            'Задняя многорычажка улучшает комфорт и устойчивость',
            'Буксировка прицепа до 1 800 кг',
            'Высокий спрос на вторичном рынке'
          ]
        },
        notableNegatives: {
          en: [
            'quattro hardware shrinks boot from 405 L to 355 L',
            '7.3–8.3 L/100km mixed fuel in real traffic',
            'Plastic thermostat housing remains a known watch-out',
            'Haldex and DQ381 require extra periodic fluid changes',
            'Higher purchase and insurance cost than 35 TFSI'
          ],
          de: [
            'quattro verkleinert den Kofferraum auf 355 L',
            '7,3–8,3 L/100km realer Alltagsverbrauch',
            'Kunststoff-Thermostatgehäuse bleibt Schwachpunkt',
            'Zusätzliche Ölwechsel für Haldex und DQ381 nötig',
            'Teurer in Anschaffung und Versicherung als 35 TFSI'
          ],
          ru: [
            'Муфта quattro уменьшает багажник до 355 л',
            'Реальный расход 7,3–8,3 л/100 км в смешанном цикле',
            'Пластиковый корпус термостата остаётся слабым местом',
            'Нужны доп. замены масла в Haldex и DQ381',
            'Дороже в покупке и страховке, чем 35 TFSI'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TFSI EA888 Gen3B', de: '2.0L TFSI EA888 Gen3B', ru: '2.0L TFSI EA888 Gen3B' },
          driveline: '@awdHaldex',
          suspensionWear: '@suspMultiLink',
          bootVolume: '355 L / 1,000 L',
          payloadRoof: '510 kg · 60 kg Roof',
          towingBraked: '1,800 kg',
          tractionDiff: { en: 'AWD quattro · Haldex', de: 'Allrad quattro · Haldex', ru: 'Полный quattro · Haldex' },
          sprint0100: '6.7 s',
          topSpeed: '231 km/h',
          realWorldFuel: '7.3–8.3 L/100km',
          tankRange: '55 L (~705 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust DQ381 Wet DSG', 'quattro Haldex'], de: ['Robustes DQ381 Nass-DSG', 'quattro Haldex'], ru: ['Крепкая DQ381', 'quattro Haldex'] } },
          buildQualityRust: { score: 8.0, badges: { en: ['Galvanized MQB', 'Multi-Link Rear'], de: ['Verzinkter MQB', 'Mehrlenker-HA'], ru: ['Оцинкованный MQB', 'Многорычажка'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Solid CAN-Bus', 'Haldex Pump Check'], de: ['Solides Bordnetz', 'Haldex-Pumpe'], ru: ['Надёжная шина', 'Насос Haldex'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Planted Multi-Link', 'Quiet ~68 dB'], de: ['Sattes Fahrwerk', 'Leise ~68 dB'], ru: ['Собранный ход', 'Тихо ~68 дБ'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Clean Ergonomics', 'Hard Door Cards'], de: ['Klare Ergonomie', 'Harte Türtafeln'], ru: ['Чёткая эргономика', 'Жёсткие двери'] } },
          visibilityManeuverability: { score: 7.2, badges: { en: ['4.21 m Compact', 'Wide C-Pillar'], de: ['Kompakte 4,21 m', 'Breite C-Säule'], ru: ['Компактные 4,21 м', 'Широкая C-стойка'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP', 'AWD Wet Grip'], de: ['5★ Euro NCAP', 'Allrad-Sicherheit'], ru: ['5★ Euro NCAP', 'Полный привод'] } },
          passengerSpaceErgonomics: { score: 6.7, badges: { en: ['Easy SUV Entry', 'Moderate Rear Room'], de: ['Bequemer Einstieg', 'Mäßiger Fondplatz'], ru: ['Удобная посадка', 'Средний задний ряд'] } },
          interiorBootSpace: { score: 5.8, badges: { en: ['355 L quattro Boot', '1,000 L Folded'], de: ['355 L Kofferraum', '1.000 L geklappt'], ru: ['Багажник 355 л', '1 000 л слож.'] } },
          payloadTowing: { score: 8.0, badges: { en: ['510 kg Payload', '1,800 kg Towing'], de: ['510 kg Zuladung', '1.800 kg Zuglast'], ru: ['Нагрузка 510 кг', 'Прицеп 1 800 кг'] } },
          accelerationOvertaking: { score: 8.6, badges: { en: ['6.7s 0–100 km/h', '231 km/h Vmax'], de: ['6,7s 0–100 km/h', '231 km/h Vmax'], ru: ['6,7с до 100', '231 км/ч'] } },
          handlingAgility: { score: 8.2, badges: { en: ['quattro Traction', 'Multi-Link Poise'], de: ['quattro-Traktion', 'Mehrlenker-Balance'], ru: ['Зацеп quattro', 'Многорычажка'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['Larger Front Discs', '~35.5m Stop'], de: ['Größere Scheiben', '~35,5m Bremsweg'], ru: ['Крупные диски', '~35,5м стоп'] } },
          efficiencyFuel: { score: 5.8, badges: { en: ['7.3–8.3 L/100km', '~705 km Range'], de: ['7,3–8,3 L/100km', '~705 km Reichweite'], ru: ['7,3–8,3 л/100 км', '~705 км запас'] } },
          taxInsuranceNorm: { score: 6.9, badges: { en: ['Euro 6d Clean', 'Higher 2.0L Tax'], de: ['Euro 6d Sauber', '2.0L Steuerstufe'], ru: ['Euro 6d', 'Налог за 2.0 л'] } },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: { en: ['AWD + DSG Fluids', 'Watch Thermostat'], de: ['Haldex + DSG Öl', 'Thermostat prüfen'], ru: ['Масла AWD/DSG', 'Термостат'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: { en: 'Haldex AWD fluid & pump screen cleaning', de: 'Haldex-Ölwechsel & Siebreinigung', ru: 'Замена масла Haldex и чистка сетки' },
                  cost: '€180–€280'
                },
                {
                  when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' },
                  action: { en: 'DQ381 wet-DSG fluid & filter service', de: 'DQ381 Nass-DSG Ölwechsel inkl. Filter', ru: 'Замена масла и фильтра DQ381' },
                  cost: '€280–€420'
                }
              ],
              critical: [
                {
                  when: { en: '75,000–130,000 km', de: '75.000–130.000 km', ru: '75–130 тыс. км' },
                  action: { en: 'EA888 plastic water pump / thermostat module', de: 'EA888 Wasserpumpe / Thermostatgehäuse', ru: 'Модуль помпы и термостата EA888' },
                  cost: '€650–€980',
                  risk: { en: 'Coolant leak and sudden overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев' },
                  damage: '€1,800–€3,000'
                }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Top quattro Demand', 'Fast Liquidity'], de: ['Top quattro-Nachfrage', 'Sehr gefragt'], ru: ['Спрос на quattro', 'Быстрая продажа'] } }
        }
      },
      {
        id: '30-tdi-116',
        engineRef: 'vag-1.6-tdi-115',
        fuelType: 'diesel',
        hp: 115,
        defaultGearboxId: 'mq250-6mt',
        gearboxes: [
          { id: 'mq250-6mt', isDefault: true },
          {
            id: 'dq200-7dsg',
            estUsedPrice: '€16,400',
            specOverrides: { sprint0100: '10.5 s', topSpeed: '197 km/h', realWorldFuel: '4.6–5.4 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.0, badges: { en: ['10.5s 0–100 km/h', '197 km/h Vmax'], de: ['10,5s 0–100 km/h', '197 km/h Vmax'], ru: ['10,5с до 100', '197 км/ч'] } },
              efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '1,000 km Range'], de: ['4,6–5,4 L/100km', '1.000 km Reichweite'], ru: ['4,6–5,4 л/100 км', '1 000 км запас'] } }
            }
          }
        ],
        buyerFitGroup: 'small-tdi',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        engineBadge: '1.6L TDI • 116 HP',
        engineSubLabel: {
          en: '1.6L EA288 Diesel (07/2016–09/2020) • FWD',
          de: '1.6L EA288 Diesel (07/2016–09/2020) • FWD',
          ru: '1.6L EA288 дизель (07/2016–09/2020) • FWD'
        },
        originalMsrp: { en: '€26,900 New', de: '26.900 € Neu', ru: '€26 900 новый' },
        estUsedPrice: '€15,300',
        perkLabel: { en: 'Ultra-Frugal Diesel • ~1,000 km Tank', de: 'Spar-Diesel • ~1.000 km Reichweite', ru: 'Экономичный дизель • ~1 000 км' },
        remarkablePositives: {
          en: [
            'Superb 4.6–5.4 L/100km highway economy',
            'Long 210,000 km timing belt replacement interval',
            '~1,000 km practical range on a single 50 L tank',
            'Low purchase price among used Audi Q2 listings',
            'Quiet, composed cruising shell for commuters'
          ],
          de: [
            'Hervorragende 4,6–5,4 L/100km auf der Langstrecke',
            'Langes Zahnriemen-Intervall von 210.000 km',
            'Rund 1.000 km Praxisreichweite mit 50-L-Tank',
            'Günstiger Einstieg unter gebrauchten Audi Q2',
            'Ruhiges Fahrverhalten für tägliche Pendler'
          ],
          ru: [
            'Отличный реальный расход 4,6–5,4 л/100 км на трассе',
            'Большой интервал замены ремня ГРМ (210 тыс. км)',
            'Запас хода около 1 000 км на баке 50 л',
            'Один из самых доступных Audi Q2 на вторичке',
            'Тихий и собранный кроссовер для трассы'
          ]
        },
        notableNegatives: {
          en: [
            'Short city trips clog DPF and EGR valves quickly',
            'Higher annual diesel road tax than 1.0 TFSI',
            'Optional DQ200 dry DSG dislikes urban stop-and-go',
            'Modest 10.3–10.5 s overtaking acceleration',
            'Noticeably louder diesel clatter when cold'
          ],
          de: [
            'Kurzstrecken belasten DPF und AGR-Ventil stark',
            'Höhere Diesel-Kfz-Steuer als beim 1.0 TFSI',
            'Optionales DQ200 Trocken-DSG leidet im Stadtstau',
            'Mäßige 10,3–10,5 s beim Beschleunigen',
            'Spürbar rauerer Kaltlauf als Benziner'
          ],
          ru: [
            'Короткие поездки быстро забивают DPF и EGR',
            'Более высокий налог, чем у 1.0 TFSI',
            'Опциональная сухая DQ200 чувствительна к пробкам',
            'Умеренный разгон 10,3–10,5 с на обгонах',
            'Более шумная работа дизеля на холодную'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L TDI EA288', de: '1.6L TDI EA288', ru: '1.6L TDI EA288' },
          towingBraked: '1,500 kg',
          sprint0100: '10.3 s',
          topSpeed: '197 km/h',
          realWorldFuel: '4.6–5.4 L/100km',
          tankRange: '50 L (~1,000 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Durable MQ250 6-MT', 'Zero DSG Risk'], de: ['Robustes MQ250 6-Gang', 'Kein DSG-Risiko'], ru: ['Надёжная MQ250 6-МКПП', 'Без риска DSG'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['Galvanized MQB', 'Check Rear Discs'], de: ['Verzinkter MQB', 'Bremsscheiben hinten'], ru: ['Оцинкованный MQB', 'Диски сзади'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['Solid CAN-Bus', 'EGR / Sensor Watch'], de: ['Solides Bordnetz', 'AGR / Sensorik'], ru: ['Надёжная шина', 'EGR / датчики'] } },
          rideNoiseComfort: { score: 6.9, badges: { en: ['Firm & Composed', 'Cold Diesel Hum'], de: ['Straff & Ruhig', 'Kalter Diesel-Ton'], ru: ['Упругий ход', 'Дизельный тон'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Tight Audi Fit', 'Hard Door Cards'], de: ['Top-Passung', 'Harte Türtafeln'], ru: ['Точная сборка', 'Жёсткие двери'] } },
          visibilityManeuverability: { score: 7.2, badges: { en: ['4.21 m Compact', 'Wide C-Pillar'], de: ['Kompakte 4,21 m', 'Breite C-Säule'], ru: ['Компактные 4,21 м', 'Широкая C-стойка'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP', 'Pre Sense Front'], de: ['5★ Euro NCAP', 'Pre Sense Front'], ru: ['5★ Euro NCAP', 'Pre Sense Front'] } },
          passengerSpaceErgonomics: { score: 6.7, badges: { en: ['Easy SUV Entry', 'Moderate Rear Room'], de: ['Bequemer Einstieg', 'Mäßiger Fondplatz'], ru: ['Удобная посадка', 'Средний задний ряд'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['405 L Boot', '1,050 L Folded'], de: ['405 L Kofferraum', '1.050 L geklappt'], ru: ['Багажник 405 л', '1 050 л слож.'] } },
          payloadTowing: { score: 7.5, badges: { en: ['515 kg Payload', '1,500 kg Towing'], de: ['515 kg Zuladung', '1.500 kg Zuglast'], ru: ['Нагрузка 515 кг', 'Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 5.9, badges: { en: ['10.3s 0–100 km/h', '197 km/h Vmax'], de: ['10,3s 0–100 km/h', '197 km/h Vmax'], ru: ['10,3с до 100', '197 км/ч'] } },
          handlingAgility: { score: 7.5, badges: { en: ['Agile MQB Chassis', 'Heavier Nose'], de: ['Agiles MQB-Chassis', 'Schwerere Front'], ru: ['Юркое шасси MQB', 'Тяжелее нос'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Clean Pedal'], de: ['4× Scheibe · ~35,5m', 'Gute Dosierung'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '~1,000 km Range'], de: ['4,6–5,4 L/100km', '~1.000 km Reichweite'], ru: ['4,6–5,4 л/100 км', '~1 000 км запас'] } },
          taxInsuranceNorm: { score: 6.9, badges: { en: ['Euro 6 Diesel', 'Higher Tax'], de: ['Euro 6 Diesel', 'Höhere Steuer'], ru: ['Euro 6 дизель', 'Выше налог'] } },
          maintenanceRepairCosts: {
            score: 7.8,
            badges: { en: ['210k Belt Interval', 'DPF/EGR Care'], de: ['210 Tkm Zahnriemen', 'DPF/AGR pflegen'], ru: ['Ремень 210 тыс.', 'Уход за DPF/EGR'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '210,000 km / 10 yrs', de: '210.000 km / 10 J.', ru: '210 000 км / 10 лет' },
                  action: { en: 'Timing belt kit & water pump replacement', de: 'Zahnriemen-Satz & Wasserpumpe', ru: 'Замена комплекта ремня ГРМ и помпы' },
                  cost: '€780–€1,150'
                }
              ],
              critical: [
                {
                  when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' },
                  action: { en: 'EGR cooler / DPF soot saturation', de: 'AGR-Kühler / DPF-Beladung', ru: 'Охладитель EGR / забитый DPF' },
                  cost: '€700–€1,400',
                  risk: { en: 'Check-engine light and limp mode', de: 'Motorkontrollleuchte und Notlauf', ru: 'Ошибки экологии и аварийный режим' },
                  damage: '€1,500–€2,600'
                }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Steady Diesel Floor', 'Fast Liquidity'], de: ['Stabile Nachfrage', 'Sehr gefragt'], ru: ['Стабильный спрос', 'Быстрая продажа'] } }
        }
      },
      {
        id: '35-tdi-150',
        engineRef: 'vag-2.0-tdi-evo-150',
        fuelType: 'diesel',
        hp: 150,
        defaultGearboxId: 'dq381-7dsg',
        gearboxes: [
          {
            id: 'mq250-6mt',
            estUsedPrice: '€20,400',
            specOverrides: { sprint0100: '8.5 s', topSpeed: '216 km/h', realWorldFuel: '4.7–5.5 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.3, badges: { en: ['8.5s 0–100 km/h', '216 km/h Vmax'], de: ['8,5s 0–100 km/h', '216 km/h Vmax'], ru: ['8,5с до 100', '216 км/ч'] } },
              efficiencyFuel: { score: 8.5, badges: { en: ['4.7–5.5 L/100km', '~980 km Range'], de: ['4,7–5,5 L/100km', '~980 km Reichweite'], ru: ['4,7–5,5 л/100 км', '~980 км запас'] } }
            }
          },
          { id: 'dq381-7dsg', isDefault: true }
        ],
        buyerFitGroup: 'big-tdi',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD / AWD',
        engineBadge: '2.0L TDI • 150 HP',
        engineSubLabel: {
          en: '2.0L EA288 Evo Diesel (07/2016–2026) • DQ381 • FWD/AWD',
          de: '2.0L EA288 Evo Diesel (07/2016–2026) • DQ381 • FWD/AWD',
          ru: '2.0L EA288 Evo дизель (07/2016–2026) • DQ381 • FWD/AWD'
        },
        originalMsrp: { en: '€32,900 New', de: '32.900 € Neu', ru: '€32 900 новый' },
        estUsedPrice: '€21,800',
        perkLabel: { en: 'Autobahn Cruiser • 150 PS & DQ381', de: 'Langstrecken-Ass • 150 PS & DQ381', ru: 'Король трассы • 150 л.с. и DQ381' },
        remarkablePositives: {
          en: [
            'Effortless motorway torque with 4.9–5.7 L economy',
            'Robust wet-clutch DQ381 automatic on S tronic trims',
            'Optional quattro AWD with 1,800 kg towing capacity',
            'Long 210,000 km timing belt replacement interval',
            'Clean Euro 6d Twin-Dosing AdBlue emissions'
          ],
          de: [
            'Souveräner Autobahn-Durchzug bei 4,9–5,7 L Verbrauch',
            'Robustes Nass-DSG DQ381 bei S-tronic-Versionen',
            'Optionaler quattro-Allrad mit 1.800 kg Anhängelast',
            'Langes Zahnriemen-Intervall von 210.000 km',
            'Saubere Euro-6d-Abgasreinigung mit AdBlue'
          ],
          ru: [
            'Мощная трассовая тяга при расходе 4,9–5,7 л',
            'Надёжная мокрая DQ381 на версиях S tronic',
            'Опциональный quattro и буксировка до 1 800 кг',
            'Большой интервал замены ремня ГРМ (210 тыс. км)',
            'Чистый выхлоп Euro 6d с системой AdBlue'
          ]
        },
        notableNegatives: {
          en: [
            'Poor match for short daily urban commuting',
            'AdBlue NOx sensors and heaters add repair risk',
            'Higher annual diesel tax than 35 TFSI petrol',
            'DQ381 and Haldex require periodic fluid changes',
            'quattro trims cut boot volume down to 355 L'
          ],
          de: [
            'Ungeeignet für überwiegende Kurzstreckenfahrten',
            'AdBlue-NOx-Sensoren und -Heizung als Risikopunkt',
            'Höhere Kfz-Steuer als beim 35 TFSI Benziner',
            'DQ381 und Haldex brauchen regelmäßige Ölwechsel',
            'quattro reduziert den Kofferraum auf 355 L'
          ],
          ru: [
            'Плохой выбор для коротких городских поездок',
            'Датчики NOx и подогрев AdBlue требуют внимания',
            'Более высокий налог, чем у бензинового 35 TFSI',
            'DQ381 и Haldex нуждаются в плановой замене масла',
            'С quattro багажник уменьшается до 355 л'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TDI Evo (EA288)', de: '2.0L TDI Evo (EA288)', ru: '2.0L TDI Evo (EA288)' },
          towingBraked: '1,700 kg',
          sprint0100: '8.4 s',
          topSpeed: '216 km/h',
          realWorldFuel: '4.9–5.7 L/100km',
          tankRange: '50 L (~940 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust DQ381 Wet DSG', 'Strong Torque Match'], de: ['Robustes DQ381 Nass-DSG', 'Top zum Diesel'], ru: ['Крепкая DQ381', 'Идеально для дизеля'] } },
          buildQualityRust: { score: 8.0, badges: { en: ['Galvanized MQB', 'Check Rear Discs'], de: ['Verzinkter MQB', 'Bremsscheiben hinten'], ru: ['Оцинкованный MQB', 'Диски сзади'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['Solid CAN-Bus', 'AdBlue NOx Watch'], de: ['Solides Bordnetz', 'AdBlue-NOx prüfen'], ru: ['Надёжная шина', 'Датчики AdBlue'] } },
          rideNoiseComfort: { score: 7.3, badges: { en: ['Calm Highway Cruise', 'Low Revs @ 130'], de: ['Ruhiger Tourer', 'Tiefe Drehzahl'], ru: ['Комфорт на трассе', 'Низкие обороты'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Tight Audi Fit', 'Hard Door Cards'], de: ['Top-Passung', 'Harte Türtafeln'], ru: ['Точная сборка', 'Жёсткие двери'] } },
          visibilityManeuverability: { score: 7.2, badges: { en: ['4.21 m Compact', 'Wide C-Pillar'], de: ['Kompakte 4,21 m', 'Breite C-Säule'], ru: ['Компактные 4,21 м', 'Широкая C-стойка'] } },
          safetyProtection: { score: 7.9, badges: { en: ['5★ Euro NCAP', 'Pre Sense Front'], de: ['5★ Euro NCAP', 'Pre Sense Front'], ru: ['5★ Euro NCAP', 'Pre Sense Front'] } },
          passengerSpaceErgonomics: { score: 6.7, badges: { en: ['Easy SUV Entry', 'Moderate Rear Room'], de: ['Bequemer Einstieg', 'Mäßiger Fondplatz'], ru: ['Удобная посадка', 'Средний задний ряд'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['405 L Boot', '1,050 L Folded'], de: ['405 L Kofferraum', '1.050 L geklappt'], ru: ['Багажник 405 л', '1 050 л слож.'] } },
          payloadTowing: { score: 7.9, badges: { en: ['515 kg Payload', '1,700 kg Towing'], de: ['515 kg Zuladung', '1.700 kg Zuglast'], ru: ['Нагрузка 515 кг', 'Прицеп 1 700 кг'] } },
          accelerationOvertaking: { score: 7.4, badges: { en: ['8.4s 0–100 km/h', '216 km/h Vmax'], de: ['8,4s 0–100 km/h', '216 km/h Vmax'], ru: ['8,4с до 100', '216 км/ч'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Planted Highway Feel', 'Prog. Steering'], de: ['Satter Geradeauslauf', 'Progressivlenkung'], ru: ['Уверенный курс', 'Прогресс. руль'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Clean Pedal'], de: ['4× Scheibe · ~35,5m', 'Gute Dosierung'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km', '~940 km Range'], de: ['4,9–5,7 L/100km', '~940 km Reichweite'], ru: ['4,9–5,7 л/100 км', '~940 км запас'] } },
          taxInsuranceNorm: { score: 6.9, badges: { en: ['Euro 6d Clean', 'Diesel Tax Tier'], de: ['Euro 6d Sauber', 'Diesel-Steuer'], ru: ['Euro 6d', 'Дизель-налог'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['210k Belt Interval', 'AdBlue / DQ381'], de: ['210 Tkm Zahnriemen', 'AdBlue / DQ381'], ru: ['Ремень 210 тыс.', 'AdBlue / DQ381'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '210,000 km / 10 yrs', de: '210.000 km / 10 J.', ru: '210 000 км / 10 лет' },
                  action: { en: 'Timing belt kit & water pump replacement', de: 'Zahnriemen-Satz & Wasserpumpe', ru: 'Замена комплекта ремня ГРМ и помпы' },
                  cost: '€780–€1,150'
                },
                {
                  when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' },
                  action: { en: 'DQ381 wet-DSG fluid & filter service', de: 'DQ381 Nass-DSG Ölwechsel inkl. Filter', ru: 'Замена масла и фильтра DQ381' },
                  cost: '€280–€420'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'AdBlue NOx sensor or injector crystallization', de: 'AdBlue NOx-Sensor / Einspritzdüse', ru: 'Датчик NOx / кристаллизация форсунки AdBlue' },
                  cost: '€480–€950',
                  risk: { en: 'AdBlue countdown warning preventing start', de: 'Startsperre nach Restreichweiten-Warnung', ru: 'Блокировка запуска по остатку AdBlue' },
                  damage: '€1,100–€2,000'
                }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Top Diesel Retention', 'Fast Liquidity'], de: ['Top-Werterhalt', 'Sehr gefragt'], ru: ['Топ ликвидность', 'Быстрая продажа'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Pfeilgrau Perleffekt', code: 'LZ7W', hex: '#b8bcc0', glow: 'rgba(184, 188, 192, 0.18)', isDefault: true },
    { name: 'Gletscherweiß Metallic', code: 'LS9R', hex: '#eaedf0', glow: 'rgba(234, 237, 240, 0.16)' },
    { name: 'Ibisweiß', code: 'LY9C', hex: '#f4f6f8', glow: 'rgba(244, 246, 248, 0.16)' },
    { name: 'Mythosschwarz Metallic', code: 'LY9T', hex: '#181a1e', glow: 'rgba(65, 72, 82, 0.18)' },
    { name: 'Florettsilber Metallic', code: 'LZ7G', hex: '#b3b9c0', glow: 'rgba(179, 185, 192, 0.16)' },
    { name: 'Manhattangrau Metallic', code: 'LX7L', hex: '#4c5156', glow: 'rgba(76, 81, 86, 0.18)' },
    { name: 'Navarrablau Metallic', code: 'LX5H', hex: '#1c3f6e', glow: 'rgba(28, 63, 110, 0.20)' },
    { name: 'Tangorot Metallic', code: 'LY3U', hex: '#a81e24', glow: 'rgba(168, 30, 36, 0.20)' },
    { name: 'Apfelgrün Metallic', code: 'LY6P', hex: '#76a924', glow: 'rgba(118, 169, 36, 0.22)' }
  ],
  engineDates: {
    '30-tfsi-116': '07/2016–09/2020 & 03/2024–2026',
    '30-tfsi-110': '10/2020–02/2024',
    '14-tfsi-150': '07/2016–08/2018',
    '35-tfsi-150': '11/2018–2026',
    '40-tfsi-190': '05/2017–2026',
    '30-tdi-116': '07/2016–09/2020',
    '35-tdi-150': '07/2016–2026'
  },
  inDepth: {
    defaultEngineId: '35-tfsi-150',
    defaultGroupKey: 'mid-tfsi',
    verdict: {
      en: 'The Audi Q2 (GA) is a **city-friendly premium crossover** built on the proven MQB platform, combining **sharp progressive steering**, tight Audi assembly, and **remarkably strong German resale value**. At 4.21 m long it parks effortlessly while offering an easy, elevated seating position.\n\nChoose the **35 TFSI (150 PS)** for the best everyday balance, or the **40 TFSI quattro / 35 TDI** if you want the tougher **wet-clutch DQ381** and multi-link rear axle. Factor in its firm ride, **wide C-pillar blind spot** (rear camera recommended), and higher pricing than a VW T-Roc.',
      de: 'Der Audi Q2 (GA) ist ein **handliches Premium-SUV für Stadt und Pendler** auf bewährter MQB-Basis und punktet mit **direkter Progressivlenkung**, solider Verarbeitung sowie **sehr starkem Werterhalt**. Mit kompakten 4,21 m Länge parkt er mühelos und bietet einen bequemen, erhöhten Einstieg.\n\nDie beste Empfehlung ist der **35 TFSI (150 PS)** im Alltag oder der **40 TFSI quattro / 35 TDI**, wenn du das robustere **Nass-DSG DQ381** und die Mehrlenkerachse möchtest. Plane die straffe Abstimmung, den **toten Winkel der breiten C-Säule** (Kamera sinnvoll) und den Aufpreis gegenüber dem VW T-Roc ein.',
      ru: 'Audi Q2 (GA) — **компактный городской премиум-кроссовер** на проверенной платформе MQB с **острым прогрессивным рулём**, точной сборкой и **отличной ликвидностью**. Длина 4,21 м упрощает парковку, а высокая посадка делает посадку удобной.\n\nОптимальный выбор на каждый день — **35 TFSI (150 л.с.)**, а для трассы и зимы лучше **40 TFSI quattro / 35 TDI** с выносливой **мокрой DSG DQ381** и задней многорычажкой. Учитывайте плотную подвеску, **слепую зону широкой C-стойки** (нужна камера) и переплату относительно VW T-Roc.'
    },
    engineCosts: {
      '30-tfsi-116': { group: 'small-tfsi', avgFuelL100: 5.9, fuelPrice: 1.75, tax: 78, ins: 610, service: 330 },
      '30-tfsi-110': { group: 'small-tfsi', avgFuelL100: 5.8, fuelPrice: 1.75, tax: 78, ins: 620, service: 330 },
      '14-tfsi-150': { group: 'mid-tfsi', avgFuelL100: 6.4, fuelPrice: 1.75, tax: 98, ins: 680, service: 360 },
      '35-tfsi-150': { group: 'mid-tfsi', avgFuelL100: 6.4, fuelPrice: 1.75, tax: 112, ins: 690, service: 360 },
      '40-tfsi-190': { group: 'big-tfsi', avgFuelL100: 7.8, fuelPrice: 1.78, tax: 185, ins: 810, service: 440 },
      '30-tdi-116': { group: 'small-tdi', avgFuelL100: 5.0, fuelPrice: 1.65, tax: 215, ins: 690, service: 370 },
      '35-tdi-150': { group: 'big-tdi', avgFuelL100: 5.3, fuelPrice: 1.65, tax: 268, ins: 740, service: 410 }
    },
    groups: {
      'small-tfsi': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Low Defect Rate', note: 'Clean axles and lighting in 3–7 yr inspections.' },
            { source: 'ADAC Pannenstatistik', value: 'Very Reliable', note: 'EA211 1.0 TFSI suffers few roadside breakdowns.' },
            { source: 'Owner Survey', value: '91.8% Rating', note: 'Praised for city agility and low fuel costs.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Niedrige Mängelquote', note: 'Starke Ergebnisse bei Fahrwerk und Licht im 3–7-Jahres-Check.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'EA211 1.0 TFSI zeigt kaum Liegenbleiber.' },
            { source: 'Käufer-Feedback', value: '91,8 % Zufriedenheit', note: 'Gelobt für Handlichkeit und niedrigen Verbrauch.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Низкий % поломок', note: 'Хорошие результаты по подвеске и свету (3–7 лет).' },
            { source: 'ADAC Pannenstatistik', value: 'Очень надёжен', note: 'Мотор EA211 1.0 TFSI редко подводит в дороге.' },
            { source: 'Опрос владельцев', value: '91,8% оценка', note: 'Хвалят за манёвренность и экономичность.' }
          ]
        },
        extendedChecks: {
          en: ['Test cold-start idle and clutch engagement smoothness.', 'Check optional DQ200 S tronic for 2nd-gear judder.', 'Verify rear camera/parking sensors work cleanly.'],
          de: ['Kaltstart-Leerlauf und Kupplungs-Schleifpunkt prüfen.', 'Optionales DQ200 S tronic auf Ruckeln im 2. Gang testen.', 'Rückfahrkamera und Parksensoren testen.'],
          ru: ['Проверьте холодный пуск и мягкость сцепления.', 'Оцените DQ200 на отсутствие рывков на 2-й передаче.', 'Проверьте работу камеры и парктроников.']
        },
        savingsNote: { en: 'Stick with the 6-speed manual on 1.0 TFSI trims to avoid DQ200 clutch/mechatronic risk.', de: 'Beim 1.0 TFSI spart der 6-Gang-Schalter das DQ200-Risiko im Stadtstau.', ru: 'На 1.0 TFSI механика избавляет от риска ремонта сухой DQ200.' },
        market: {
          supplyDemand: { en: 'High German supply, especially ex-lease cars in grey, white, and black.', de: 'Sehr breites Angebot in Deutschland, viele gepflegte Leasingrückläufer.', ru: 'Широкий выбор на рынке Германии, много лизинговых машин.' },
          sweetSpot: { en: '2021+ facelift advanced trim with 6-MT, LED, and camera (€18,500–€21,500).', de: 'Facelift ab 2021 als advanced mit 6-Gang, LED und Kamera (18.500–21.500 €).', ru: 'Рестайл 2021+ в версии advanced с МКПП, LED и камерой (€18 500–21 500).' },
          outlook3to5yr: { en: 'Strong floor (~€13,500–€15,800 in 3–5 yrs) backed by compact-SUV demand.', de: 'Sehr stabiler Restwert (~13.500–15.800 € in 3–5 Jahren).', ru: 'Крепкий остаточный ценник (€13 500–15 800 через 3–5 лет).' }
        },
        watchoutExtra: {
          en: ['Inspect coolant tank level for slow water pump seepage.', 'Check rear brake disc faces for urban corrosion.'],
          de: ['Kühlmittelstand auf schleichenden Verlust an der Pumpe prüfen.', 'Hintere Bremsscheiben auf Stadt-Rostbefall prüfen.'],
          ru: ['Проверьте уровень антифриза (утечки помпы).', 'Осмотрите задние тормозные диски на ржавчину.']
        }
      },
      'mid-tfsi': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Above Average', note: 'Solid suspension and emissions scores across early audits.' },
            { source: 'ADAC Pannenstatistik', value: 'Strong Record', note: 'EA211 Evo engines hold up well when serviced annually.' },
            { source: 'Owner Survey', value: '92.4% Rating', note: 'Most popular Q2 engine for balanced everyday power.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Überdurchschnittlich', note: 'Starke Fahrwerks- und Abgaswerte bei den ersten HUs.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr solide', note: 'EA211 Evo bleibt bei jährlichem Service unauffällig.' },
            { source: 'Käufer-Feedback', value: '92,4 % Zufriedenheit', note: 'Beliebteste Q2-Motorisierung für Alltag und Reise.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Хорошие оценки подвески и экологии.' },
            { source: 'ADAC Pannenstatistik', value: 'Надёжен', note: 'EA211 Evo хорошо служит при ежегодном ТО.' },
            { source: 'Опрос владельцев', value: '92,4% оценка', note: 'Самый популярный мотор Q2 по балансу сил.' }
          ]
        },
        extendedChecks: {
          en: ['Ask for software-update proof on 2019 manual 1.5 TFSI cars.', 'Inspect coolant reservoir for thermostat housing seepage.', 'Test warm DQ200 shifts if automatic.'],
          de: ['Bei 2019er-Schaltern 1.5 TFSI nach Software-Update fragen.', 'Ausgleichsbehälter auf Kühlmittelverlust prüfen.', 'Bei Automatik DQ200 warm auf Ruckeln testen.'],
          ru: ['Уточните наличие обновления ПО на 1.5 TFSI МКПП 2019 г.', 'Осмотрите расширительный бачок на утечки.', 'Прогрейте и проверьте DQ200 на рывки.']
        },
        savingsNote: { en: 'Best all-round value: 150 PS CoD delivers brisk pace without 2.0L tax or fuel bills.', de: 'Bester Kompromiss: 150 PS mit CoD ohne 2.0L-Steuer und Mehrverbrauch.', ru: 'Лучший баланс: 150 л.с. с CoD без налогов и расхода 2.0 л.' },
        market: {
          supplyDemand: { en: 'Largest share of German Q2 listings; clean advanced/S line cars sell fast.', de: 'Größtes Angebot im Q2-Segment; gepflegte advanced/S line sind schnell weg.', ru: 'Самый массовый мотор Q2; ухоженные advanced/S line уходят быстро.' },
          sweetSpot: { en: '2021–2023 facelift advanced 35 TFSI <60,000 km (€20,500–€24,500).', de: 'Facelift 2021–2023 advanced 35 TFSI unter 60 Tkm (20.500–24.500 €).', ru: 'Рестайл 2021–2023 advanced 35 TFSI до 60 тыс. км (€20 500–24 500).' },
          outlook3to5yr: { en: 'Excellent retention (~€15,000–€17,500 in 3–5 yrs).', de: 'Sehr hoher Werterhalt (~15.000–17.500 € in 3–5 Jahren).', ru: 'Высокий остаток цены (€15 000–17 500 через 3–5 лет).' }
        },
        watchoutExtra: {
          en: ['Check service book for brake-fluid and spark-plug intervals.', 'Verify CoD transition feels seamless at 60–90 km/h cruise.'],
          de: ['Bremsflüssigkeit und Zündkerzen-Intervalle im Scheckheft prüfen.', 'Übergang der Zylinderabschaltung bei 60–90 km/h prüfen.'],
          ru: ['Проверьте замену свечей и тормозной жидкости.', 'Оцените плавность работы CoD при спокойных 60–90 км/ч.']
        }
      },
      'big-tfsi': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Low Defect Rate', note: 'Multi-link rear axle holds alignment well.' },
            { source: 'ADAC Pannenstatistik', value: 'Strong Record', note: 'EA888 Gen3B and DQ381 prove solid with fluid changes.' },
            { source: 'Owner Survey', value: '93.1% Rating', note: 'Favorite for winter grip and highway punch.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Niedrige Mängelquote', note: 'Mehrlenker-Hinterachse hält Spur und Lager gut.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr solide', note: 'EA888 Gen3B und DQ381 sind bei Pflege standfest.' },
            { source: 'Käufer-Feedback', value: '93,1 % Zufriedenheit', note: 'Geschätzt für Wintertraktion und Durchzug.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Низкий % поломок', note: 'Многорычажка хорошо держит углы и ресурс.' },
            { source: 'ADAC Pannenstatistik', value: 'Надёжен', note: 'EA888 Gen3B и DQ381 крепкие при смене масел.' },
            { source: 'Опрос владельцев', value: '93,1% оценка', note: 'Любят за зимний зацеп и динамику на трассе.' }
          ]
        },
        extendedChecks: {
          en: ['Check Haldex AWD oil change invoices every 3 yrs / 60k km.', 'Inspect thermostat housing for dried pink coolant residue.', 'Test full-lock turns for Haldex binding.'],
          de: ['Haldex-Ölwechsel alle 3 Jahre / 60 Tkm belegen lassen.', 'Thermostatgehäuse auf rosa Kühlmittelreste prüfen.', 'Enge Kurvenfahrt auf Verspannungen im Allrad testen.'],
          ru: ['Запросите чеки замены масла Haldex раз в 3 года / 60 тыс. км.', 'Осмотрите термостат на розовые следы антифриза.', 'Проверьте выворот руля на отсутствие закусывания муфты.']
        },
        savingsNote: { en: 'Costs more to fuel and tax, but DQ381 avoids DQ200 dry-clutch bills.', de: 'Höherer Verbrauch & Steuer, dafür kein DQ200-Kupplungsrisiko.', ru: 'Выше расход и налог, но мокрая DQ381 экономит на сцеплениях.' },
        market: {
          supplyDemand: { en: 'Scarcer than FWD trims; quattro models command strong premiums.', de: 'Seltener als Fronttriebler; quattro erzielt hohe Preise.', ru: 'Реже переднего привода; quattro держит высокую цену.' },
          sweetSpot: { en: '2021+ facelift 40 TFSI quattro <65,000 km (€23,500–€27,500).', de: 'Facelift ab 2021 40 TFSI quattro unter 65 Tkm (23.500–27.500 €).', ru: 'Рестайл 2021+ 40 TFSI quattro до 65 тыс. км (€23 500–27 500).' },
          outlook3to5yr: { en: 'Very strong floor (~€17,000–€19,500 in 3–5 yrs).', de: 'Sehr wertstabil (~17.000–19.500 € in 3–5 Jahren).', ru: 'Высокая остаточная цена (€17 000–19 500 через 3–5 лет).' }
        },
        watchoutExtra: {
          en: ['Verify matching tyre wear depths across all four wheels.', 'Confirm DQ381 fluid schedule is respected.'],
          de: ['Gleichmäßige Profiltiefe aller vier Reifen für quattro prüfen.', 'DQ381-Ölwechselintervall im Serviceheft kontrollieren.'],
          ru: ['Проверьте одинаковый износ всех 4 шин для quattro.', 'Сверьте регламент замены масла в DQ381.']
        }
      },
      'small-tdi': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Low Defect Rate', note: 'Solid commuter durability on highway-driven cars.' },
            { source: 'ADAC Pannenstatistik', value: 'Reliable', note: 'EA288 1.6 TDI avoids major mechanical failures.' },
            { source: 'Owner Survey', value: '89.7% Rating', note: 'Loved for low fuel bills, less for urban hops.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Niedrige Mängelquote', note: 'Gute Substanz bei Langstrecken-Fahrzeugen.' },
            { source: 'ADAC Pannenstatistik', value: 'Zuverlässig', note: 'EA288 1.6 TDI kennt kaum kapitalen Motorschaden.' },
            { source: 'Käufer-Feedback', value: '89,7 % Zufriedenheit', note: 'Beliebt bei Pendlern, weniger für Kurzstrecke.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Низкий % поломок', note: 'Хороший ресурс на трассовых машинах.' },
            { source: 'ADAC Pannenstatistik', value: 'Надёжен', note: 'EA288 1.6 TDI редко требует капитального ремонта.' },
            { source: 'Опрос владельцев', value: '89,7% оценка', note: 'Ценят за экономичность на дальних маршрутах.' }
          ]
        },
        extendedChecks: {
          en: ['Check DPF regeneration history and average trip length.', 'Listen for dual-mass flywheel rattle at cold idle.', 'Inspect injectors for black soot deposits.'],
          de: ['DPF-Beladung und bisheriges Fahrprofil erfragen.', 'Zweimassenschwungrad im kalten Leerlauf abhören.', 'Injektorschächte auf Verrußung prüfen.'],
          ru: ['Проверьте состояние DPF и стиль поездок прошлого владельца.', 'Послушайте ДММ на холодном холостом ходу.', 'Осмотрите колодцы форсунок на нагар.']
        },
        savingsNote: { en: 'Best ROI only if you exceed ~18,000 km/yr on open roads.', de: 'Lohnt sich erst ab ca. 18.000 km Jahresfahrleistung auf Strecke.', ru: 'Выгоден при пробеге от ~18 000 км/год по трассе.' },
        market: {
          supplyDemand: { en: 'Steady supply of ex-fleet cars with higher motorway mileage.', de: 'Solides Angebot an Ex-Flottenfahrzeugen mit Langstrecken-km.', ru: 'Стабильный выбор бывших корпоративных машин с трассовым пробегом.' },
          sweetSpot: { en: '2018–2020 30 TDI 6-MT with documented highway use (€14,500–€17,000).', de: '2018–2020 30 TDI 6-Gang mit belegter Langstrecke (14.500–17.000 €).', ru: '2018–2020 30 TDI 6-МКПП с трассовым пробегом (€14 500–17 000).' },
          outlook3to5yr: { en: 'Gradual softening (~€10,500–€12,800 in 3–5 yrs).', de: 'Ruhiger Wertverlust (~10.500–12.800 € in 3–5 Jahren).', ru: 'Плавное снижение цены (€10 500–12 800 через 3–5 лет).' }
        },
        watchoutExtra: {
          en: ['Inspect water pump area for pink coolant residue.', 'Check fuel filter replacement timestamps.'],
          de: ['Wasserpumpenbereich auf Kühlmittelspuren prüfen.', 'Kraftstofffilter-Wechselintervalle kontrollieren.'],
          ru: ['Осмотрите зону помпы на следы антифриза.', 'Проверьте историю замены топливного фильтра.']
        }
      },
      'big-tdi': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Low Defect Rate', note: 'High-mileage highway examples age cleanly.' },
            { source: 'ADAC Pannenstatistik', value: 'Strong Record', note: 'EA288 Evo plus DQ381 handles big distances easily.' },
            { source: 'Owner Survey', value: '91.6% Rating', note: 'Top choice for long-distance German commuters.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Niedrige Mängelquote', note: 'Langstreckenfahrzeuge altern sehr souverän.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr solide', note: 'EA288 Evo und DQ381 meistern hohe km-Leistungen.' },
            { source: 'Käufer-Feedback', value: '91,6 % Zufriedenheit', note: 'Top-Wahl für deutsche Vielfahrer.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Низкий % поломок', note: 'Трассовые экземпляры отлично переносят большие пробеги.' },
            { source: 'ADAC Pannenstatistik', value: 'Надёжен', note: 'EA288 Evo и DQ381 уверенно держат дальняк.' },
            { source: 'Опрос владельцев', value: '91,6% оценка', note: 'Лучший выбор для регулярных дальних поездок.' }
          ]
        },
        extendedChecks: {
          en: ['Verify no active AdBlue or NOx warning messages.', 'Check DQ381 oil change history on automatic trims.', 'Confirm DPF exhaust tailpipe tips stay clean.'],
          de: ['Keine aktiven AdBlue- oder NOx-Warnmeldungen prüfen.', 'DQ381-Ölwechsel im Serviceheft kontrollieren.', 'Endrohre auf saubere DPF-Wirkung prüfen.'],
          ru: ['Убедитесь в отсутствии ошибок AdBlue и NOx.', 'Проверьте замену масла в DQ381.', 'Осмотрите выхлопную трубу на отсутствие сажи.']
        },
        savingsNote: { en: 'Wet-clutch DQ381 and 210k km timing belt cut long-term drivetrain surprises.', de: 'Nasses DQ381 und 210-Tkm-Zahnriemen halten Überraschungen gering.', ru: 'Мокрая DQ381 и ремень на 210 тыс. км снижают риск неожиданностей.' },
        market: {
          supplyDemand: { en: 'Good supply; well-optioned facelift cars hold strong demand.', de: 'Gutes Angebot; gut ausgestattete Facelifts bleiben gefragt.', ru: 'Хороший выбор; богатые рестайлы стабильно востребованы.' },
          sweetSpot: { en: '2021+ facelift 35 TDI DQ381 <75,000 km (€21,500–€25,500).', de: 'Facelift ab 2021 35 TDI DQ381 unter 75 Tkm (21.500–25.500 €).', ru: 'Рестайл 2021+ 35 TDI DQ381 до 75 тыс. км (€21 500–25 500).' },
          outlook3to5yr: { en: 'Solid retention (~€15,000–€17,500 in 3–5 yrs) among commuters.', de: 'Solider Werterhalt (~15.000–17.500 € in 3–5 Jahren).', ru: 'Уверенный остаток цены (€15 000–17 500 через 3–5 лет).' }
        },
        watchoutExtra: {
          en: ['Check Haldex oil service if equipped with quattro.', 'Confirm AdBlue tank fills smoothly with no sensor fault.'],
          de: ['Bei quattro Haldex-Ölwechsel belegen lassen.', 'AdBlue-System auf fehlfreie Sensorik prüfen.'],
          ru: ['На quattro проверьте сервис масла Haldex.', 'Убедитесь в исправности датчиков AdBlue.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2020 Facelift Upgrades', de: 'Facelift-Upgrades ab 2020', ru: 'Обновления рестайлинга 2020' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'basis',
          tierClass: 'tier-2',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Basis', de: 'Basis', ru: 'Basis' },
          delta: { en: '-€1,500 – €2,200', de: '-1.500 – 2.200 €', ru: '-€1 500 – €2 200' },
          isSweetSpot: false,
          summary: { en: 'Black plastic cladding, steel/16" wheels, essential Audi pre sense & LED (facelift).', de: 'Schwarze Anbauteile, 16-Zoll-Räder, pre sense front & LED (ab Facelift).', ru: 'Чёрный обвес, диски 16", pre sense front и LED (рестайлинг).' },
          highlights: { en: ['Pre Sense Front', 'Progressive Steering', 'LED Headlights (2020+)'], de: ['Pre Sense Front', 'Progressivlenkung', 'LED-Scheinwerfer (ab 2020)'], ru: ['Pre Sense Front', 'Прогресс. руль', 'LED-фары (2020+)'] }
        },
        {
          id: 'advanced',
          tierClass: 'tier-5',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'advanced', de: 'advanced', ru: 'advanced' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Sweet spot: satin silver bumper/sill inlays, Manhattan Grey blade, 17–18" alloys & comfort suspension.', de: 'Sweet Spot: silberne Akzente, manhattangraue Blade, 17–18"-Alus & Komfortfahrwerk.', ru: 'Оптимум: серебристые акценты, серая стойка C, диски 17–18" и комфортная подвеска.' },
          highlights: { en: ['Satin Silver Trim', 'Manhattan Grey Blade', 'Comfort Suspension'], de: ['Silber-Kontrastakzente', 'Blade Manhattangrau', 'Komfortables Fahrwerk'], ru: ['Серебристая отделка', 'Серая накладка C-стойки', 'Комфортная подвеска'] }
        },
        {
          id: 's-line',
          tierClass: 'tier-7',
          tier: { en: 'Sporty', de: 'Sportlich', ru: 'Спортивная' },
          name: { en: 'S line', de: 'S line', ru: 'S line' },
          delta: { en: '+€1,600 – €2,600', de: '+1.600 – 2.600 €', ru: '+€1 600 – €2 600' },
          isSweetSpot: false,
          summary: { en: 'Body-colored bumpers, sport seats, firmer S line suspension & 18–19" wheels.', de: 'Lackierte Stoßfänger, Sportsitze, straffes Sportfahrwerk & 18–19"-Räder.', ru: 'Окрашенные бамперы, спорт-сиденья, спортподвеска и диски 18–19".' },
          highlights: { en: ['Sport Seats', 'Body-Colored Bumpers', 'Sport Suspension'], de: ['Sportsitze', 'Voll-Lackierung', 'Sportfahrwerk'], ru: ['Спорт-сиденья', 'Окрашенный обвес', 'Спортподвеска'] }
        },
        {
          id: 'edition-one',
          tierClass: 'tier-9',
          tier: { en: 'Special Edition', de: 'Sondermodell', ru: 'Спецверсия' },
          name: { en: 'edition one', de: 'edition one', ru: 'edition one' },
          delta: { en: '+€2,800 – €4,000', de: '+2.800 – 4.000 €', ru: '+€2 800 – €4 000' },
          isSweetSpot: false,
          summary: { en: 'Launch facelift flagship with Optikpaket Schwarz, Matrix LED & 19" Audi Sport wheels.', de: 'Facelift-Sondermodell mit Optikpaket Schwarz, Matrix-LED & 19"-Audi-Sport-Felgen.', ru: 'Лимитированная серия с чёрным пакетом, Matrix LED и 19" дисками Audi Sport.' },
          highlights: { en: ['Matrix LED', 'Black Styling Pack', '19" Audi Sport Wheels'], de: ['Matrix-LED', 'Optikpaket Schwarz', '19"-Audi-Sport-Felgen'], ru: ['Matrix LED', 'Чёрный пакет', 'Диски 19" Audi Sport'] }
        }
      ],
      matrix: [
        { feature: { en: 'LED Headlights', de: 'LED-Scheinwerfer', ru: 'LED-фары' }, vals: ['opt', 'std', 'std', 'std'] },
        { feature: { en: 'Matrix LED Optics', de: 'Matrix-LED-Scheinwerfer', ru: 'Матричные LED-фары' }, vals: ['no', 'opt', 'opt', 'std'] },
        { feature: { en: 'Contrasting C-Pillar Blade', de: 'Kontrast-Blade C-Säule', ru: 'Контрастная C-стойка' }, vals: ['opt', 'std', 'std', 'std'] },
        { feature: { en: 'Sport Seats', de: 'Sportsitze vorn', ru: 'Спортивные сиденья' }, vals: ['no', 'opt', 'std', 'std'] },
        { feature: { en: '18–19" Alloy Wheels', de: '18–19" Leichtmetallräder', ru: 'Литые диски 18–19"' }, vals: ['no', 'opt', 'std', 'std'] },
        { feature: { en: 'Black Styling Package', de: 'Optikpaket Schwarz', ru: 'Чёрный пакет отделки' }, vals: ['no', 'opt', 'opt', 'std'] },
        { feature: { en: 'Comfort Suspension', de: 'Komfort-Fahrwerk', ru: 'Комфортная подвеска' }, vals: ['std', 'std', 'no', 'no'] }
      ],
      interiorNotes: {
        en: ['Facelift models replace the older pop-up rotary MMI with sharper connected infotainment and optional Virtual Cockpit.', 'Lower door cards use harder plastics than the A3, but upper dash materials and switch damping feel genuinely Audi.'],
        de: ['Ab dem Facelift gibt es aufgewertete Infotainment-Optionen und optionales Virtual Cockpit.', 'Die Türtafeln nutzen mehr Hartplastik als im A3, Cockpit-Oberseite und Schalter wirken aber klar Audi-typisch.'],
        ru: ['Рестайлинг получил обновлённую мультимедиа и опциональную приборку Virtual Cockpit.', 'Нижний пластик дверей проще, чем в A3, но верх панели и кнопки выполнены на уровне Audi.']
      },
      cabinByPowertrain: {
        default: {
          en: 'Elevated SUV seating position with crisp physical climate dials and flat-bottom steering wheel option.',
          de: 'Erhöhte SUV-Sitzposition mit echten Klima-Drehreglern und optionalem unten abgeflachten Lenkrad.',
          ru: 'Высокая посадка SUV с физическими крутилками климата и опциональным спортивным рулём.'
        },
        'big-tfsi': {
          en: 'quattro trims add multi-link rear refinement and slightly raise the boot floor (-50 L).',
          de: 'quattro-Modelle bringen die ruhigere Mehrlenker-Hinterachse und einen um 50 L flacheren Kofferraum.',
          ru: 'Версии quattro добавляют тихую многорычажку и чуть уменьшают багажник (-50 л).'
        }
      },
      faceliftUpgrades: {
        en: ['New octagonal Singleframe grille & polygonal bumper intakes (2020+)', 'Standard LED headlights & optional Matrix LED', 'Added Pfeilgrau Perleffekt & Apfelgrün Metallic OEM paints', 'Expanded driver-assistance suite (Adaptive Cruise Assist)'],
        de: ['Neuer achteckiger Singleframe-Grill & polygonale Schürzen (ab 2020)', 'Serienmäßige LED-Scheinwerfer & optional Matrix-LED', 'Neue Lacke wie Pfeilgrau Perleffekt & Apfelgrün Metallic', 'Erweiterte Assistenten inkl. Adaptivem Fahrassistent'],
        ru: ['Новый восьмиугольный гриль Singleframe и бамперы (2020+)', 'Светодиодные фары в базе и опция Matrix LED', 'Новые OEM-цвета Pfeilgrau Perleffekt и Apfelgrün Metallic', 'Расширенные ассистенты водителя']
      }
    }
  }
});
