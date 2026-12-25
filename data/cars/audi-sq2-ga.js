// AutoDuel Vehicle Data — audi-sq2-ga
registerAutoDuelVehicle({
  roster: {
    id: 'audi-sq2-ga',
    number: '61',
    carType: 'suv',
    gridOrder: 61,
    gridLabel: 'Audi SQ2 (GA)',
    yearMake: '2018–2026 AUDI',
    shortTitle: 'AUDI SQ2 (GA)',
    fullName: '2018–2026 Audi SQ2 (GA)',
    rarityClass: 'rarity-epic',
    rarityLabel: { en: 'PERFORMANCE COMPACT SUV', de: 'PERFORMANCE-KOMPAKT-SUV', ru: 'ЗАРЯЖЕННЫЙ КОМПАКТ-SUV' },
    drivetrain: 'AWD',
    image: 'assets/audi-sq2-ga.webp',
    imageFacing: 'right',
    defaultEngineId: 'sq2-20-tfsi-300',
    productionSite: {
      country: 'DE',
      en: 'Germany (Ingolstadt)',
      de: 'Deutschland (Ingolstadt)',
      ru: 'Германия (Ингольштадт)'
    },

    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspSport',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: { en: 'Lowered S Sport (-20 mm)', de: 'S-Sportfahrwerk (-20 mm)', ru: 'Спортподвеска S (-20 мм)' },
      highwayNoise: { en: '~70 dB · Subtle Exhaust Note', de: '~70 dB · Dezenter S-Klang', ru: '~70 дБ · Приятный баритон S' },
      cabinMaterials: { en: 'S Sport Seats · Brushed Alu Trim', de: 'S-Sportsitze · Alu-Dekor', ru: 'Спорт-сиденья S · Алюминий' },
      controls: '@physButtons',
      turningCircle: '11.1 m',
      visibility: { en: 'High Seating · Wide C-Pillar', de: 'Hohe Sitzposition · Breite C-Säule', ru: 'Высокая посадка · Широкая C-стойка' },
      euroNcap: '★★★★★ (2016)',
      safetyTech: { en: '✓ ESP · ✓ 6 Airbags · ✓ Pre Sense Front', de: '✓ ESP · ✓ 6 Airbags · ✓ Pre Sense Front', ru: '✓ ESP · ✓ 6 подушек · ✓ Pre Sense Front' },
      rearRoom: { en: 'Adequate · Narrower than Q3', de: 'Ausreichend · Kompakter als Q3', ru: 'Умеренный · Теснее, чем Q3' },
      isofixEntry: { en: '✓ 2× ISOFIX · Raised Entry', de: '✓ 2× ISOFIX · Bequemer Einstieg', ru: '✓ 2× ISOFIX · Высокая посадка' },
      bootVolume: '355 L / 1,000 L',
      seatUtility: { en: '60/40 Split-Fold Rear Bench', de: '60/40 geteilt umklappbare Bank', ru: 'Спинка складывается 60/40' },
      payloadRoof: '510 kg · 60 kg Roof',
      driveline: '@awdHaldex',
      chassisFeel: { en: 'Sharp quattro · -20 mm S Stance', de: 'Scharfer quattro · -20 mm S-Tieferlegung', ru: 'Острый quattro · клиренс -20 мм' },
      tractionDiff: { en: 'AWD quattro · Haldex Gen5', de: 'Allrad quattro · Haldex Gen5', ru: 'Полный quattro · Haldex Gen5' },
      braking1000: '~34.0 m',
      brakeSetup: '@discsPerf',
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demNiche'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'gearboxModel', v: { en: 'Audi/VW DQ381 7-Speed Wet Dual-Clutch', de: 'Audi/VW DQ381 7-Gang Nass-DKG', ru: '7-ст. мокрый робот Audi/VW DQ381' } },
            { k: 'gearsStages', v: { en: '7 Forward + Reverse (Launch Control)', de: '7 Vorwärts + Rückwärts (Launch Control)', ru: '7 вперёд + задняя (Launch Control)' } },
            { k: 'fluidService', v: { en: 'DSG Oil & Filter (~60,000–120,000 km)', de: 'DSG-Öl & Filter (~60.000–120.000 km)', ru: 'Масло и фильтр DSG (~60–120 тыс. км)' } }
          ],
          note: { en: 'Fast wet-clutch 7-speed S tronic built to handle 400 Nm and repeated launches.', de: 'Schnelles, ölgekühltes 7-Gang-S tronic für 400 Nm und Launch Control.', ru: 'Быстрый мокрый робот S tronic, рассчитанный на 400 Н·м и ланч-старты.' }
        },
        clutchDmf: '@clutchDmf',
        driveline: {
          specs: [
            { k: 'driveLayout', v: { en: 'quattro AWD (Haldex Gen5)', de: 'quattro-Allrad (Haldex Gen5)', ru: 'Полный привод quattro (Haldex Gen5)' } },
            { k: 'diffAxles', v: { en: 'Electro-Hydraulic Rear Coupling · 4× Shafts', de: 'Elektrohydraulische Lamellenkupplung · 4× Wellen', ru: 'Электрогидравлическая муфта · 4 привода' } }
          ],
          note: { en: 'Shifts torque instantaneously to the rear axle for fierce wet-weather launches.', de: 'Leitet Kraft blitzschnell nach hinten für maximale Traktion bei Nässe.', ru: 'Мгновенно перебрасывает тягу назад для ураганного старта на мокром покрытии.' }
        }
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspSportHotHatch' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'S Sport Suspension (-20 mm) · Multi-Link Rear', de: 'S-Sportfahrwerk (-20 mm) · Mehrlenker-HA', ru: 'Спортподвеска S (-20 мм) · Многорычажка' } }],
          note: { en: 'Taut, controlled body roll with firm vertical damping over sharp city bumps.', de: 'Kaum Seitenneigung und präzise Kontrolle, auf kurzen Stößen spürbar straff.', ru: 'Минимум кренов и точный контроль, но на острых стыках подвеска жёсткая.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~70 dB(A) at 130 km/h', de: '~70 dB(A) bei 130 km/h', ru: '~70 дБ(А) при 130 км/ч' } }],
          note: { en: 'Slightly firmer 19" tyre roar and sporty exhaust hum at motorway speed.', de: 'Etwas mehr Abrollgeräusch der 19-Zöller und dezenter S-Auspuffton.', ru: 'Чуть больше шума от шин 19" и благородный гул спорт-выхлопа.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'S Sport Seats · Red/Contrast Accents · Brushed Alu', de: 'S-Sportsitze · Kontrastnähte · Alu-Dekor', ru: 'Спорт-сиденья S · Алюминий · Контрастные швы' } }],
          note: { en: 'Crisp sporty cockpit with physical climate dials and tight Audi assembly.', de: 'Sportliches Cockpit mit echten Klima-Reglern und exakter Audi-Passung.', ru: 'Спортивный кокпит с физическими крутилками климата и точной сборкой.' }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: { specs: [{ k: 'turningDiam', v: '11.1 m' }, { k: 'bodyDimensions', v: '4,216 × 1,802 mm' }], note: { en: 'Tiny footprint makes 300 PS feel razor-sharp in tight towns and mountain hairpins.', de: 'Kompaktes Format macht 300 PS auf Passstraßen und in Städten extrem handlich.', ru: 'Компактные габариты делают 300 л.с. очень юркими в городе и на серпантинах.' } },
        visibility: { specs: [{ k: 'sightlines', v: { en: 'Raised View Ahead · Thick C-Pillar Blade', de: 'Gute Sicht vorn · Breite C-Säulen-Blende', ru: 'Хороший обзор вперёд · Широкая накладка C-стойки' } }], note: { en: 'Wide black C-pillar blade creates a rear blind spot — reverse camera strongly recommended.', de: 'Schwarze C-Säulen-Blende erzeugt toten Winkel — Rückfahrkamera sehr sinnvoll.', ru: 'Чёрная накладка C-стойки закрывает обзор назад — камера крайне желательна.' } }
      },
      safetyProtection: {
        euroNcap: { specs: [{ k: 'ncapOverall', v: '★★★★★ (2016)' }, { k: 'airbagsCount', v: { en: '6 Airbags', de: '6 Airbags', ru: '6 подушек' } }], note: { en: '5-star crash structure reinforced by quattro stability and 340 mm S brakes.', de: '5-Sterne-Karosserie ergänzt durch quattro-Traktion und 340-mm-S-Bremse.', ru: 'Кузов 5 звёзд, дополненный полным приводом quattro и тормозами S 340 мм.' } },
        safetyTech: { specs: [{ k: 'activeAssists', v: { en: '✓ ESP Sport · ✓ Audi pre sense front (AEB)', de: '✓ ESP Sport · ✓ Audi pre sense front', ru: '✓ ESP Sport · ✓ Audi pre sense front' } }], note: { en: 'High active safety reserves in wet, alpine, and high-speed autobahn emergencies.', de: 'Hohe aktive Sicherheitsreserven bei Nässe, Schnee und hohem Autobahntempo.', ru: 'Большой запас активной безопасности в дождь, снег и на высоких скоростях.' } }
      },
      passengerSpaceErgonomics: {
        rearRoom: { specs: [{ k: 'wheelbase', v: '2,594 mm' }], note: { en: 'Comfortable front S sport seats; rear suits children or shorter adult trips.', de: 'Bequeme S-Sportsitze vorn; Fond für Kinder und kürzere Fahrten geeignet.', ru: 'Отличные передние кресла S; второй ряд подходит для детей и недолгих поездок.' } },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Slightly Lowered SUV Entry', de: '✓ 2× ISOFIX · Leicht tieferer SUV-Einstieg', ru: '✓ 2× ISOFIX · Чуть заниженная посадка' } }], note: { en: 'More accessible than a Golf R hatch while keeping a sporty low posture.', de: 'Bequemere Einstiegshöhe als beim Golf R trotz sportlicher Sitzposition.', ru: 'Посадка удобнее, чем в Golf R, при сохранении спортивного ощущения.' } }
      },
      interiorBootSpace: {
        bootVolume: { specs: [{ k: 'bootUpDown', v: '355 L / 1,000 L' }], note: { en: 'quattro hardware trims depth vs. FWD Q2 (405 L); still practical for weekend luggage.', de: 'quattro verkleinert das Volumen auf 355 L; für Wochenendgepäck gut nutzbar.', ru: 'quattro уменьшает объём до 355 л — на выходные места хватает.' } },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: '60/40 Split-Fold Rear Bench', de: '60/40 geteilt umklappbare Bank', ru: 'Складывание спинки 60/40' } }], note: { en: 'Folding seats unlock 1,000 L for tyres or larger weekend gear.', de: 'Umgeklappt entstehen 1.000 L für größeres Gepäck oder Sportgeräte.', ru: 'При сложенной спинке доступно 1 000 л для крупного багажа.' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '510 kg' }, { k: 'roofLoad', v: '60 kg' }], note: { en: 'Full 4-person luggage payload and roof-box support.', de: 'Gute Zuladungsreserve und 60 kg Dachlast für Dachboxen.', ru: 'Хорошая грузоподъёмность и поддержка бокса на крыше.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '1,510 kg' }], note: { en: 'Low center of gravity for an SUV; neutral, confidence-inspiring quattro grip.', de: 'Niedriger Schwerpunkt für ein SUV; sehr sichere, präzise quattro-Balance.', ru: 'Низкий центр тяжести для кроссовера и уверенный нейтральный баланс quattro.' } },
        tractionDiff: '@tractionAwd'
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: '@brakeSetupPerf' },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        sq2RocketPocket: {
          en: 'You want Golf R / S3 speed in a compact SUV: 300 PS, quattro launch grip, and 4.9 s 0–100 km/h fit inside a 4.22 m shell.',
          de: 'Du willst S3-/Golf-R-Speed im Kompakt-SUV: 300 PS, quattro-Traktion und 4,9 s auf 100 im handlichen 4,22-m-Format.',
          ru: 'Тебе нужна скорость S3/Golf R в формате компактного кроссовера: 300 л.с., quattro и 4,9 с до 100 в длине 4,22 м.'
        },
        sq2RobustHardware: {
          en: 'You want proven performance hardware: EA888 Gen3 DNUE + wet-clutch DQ381 DSG handle spirited driving and tuning headroom well.',
          de: 'Du willst bewährte Sporttechnik: EA888 Gen3 (DNUE) und Nass-DQ381 verkraften sportliche Fahrweise und Tuning souverän.',
          ru: 'Тебе нужно крепкое железо: EA888 Gen3 (DNUE) и мокрая DQ381 легко держат активную езду и тюнинг.'
        },
        sq2AllSeason: {
          en: 'You drive hard year-round: Raised entry, quad exhaust presence, and Haldex quattro shine in rain, snow, and mountain passes.',
          de: 'Du fährst ganzjährig sportlich: Erhöhter Einstieg, 4-Rohr-Optik und Haldex-quattro glänzen bei Nässe, Schnee und Passstraßen.',
          ru: 'Ты ездишь быстро круглый год: Высокая посадка, 4 патрубка и Haldex quattro раскрываются в дождь, снег и на серпантинах.'
        },
        sq2FirmComfort: {
          en: 'You want a plush luxury SUV: Lowered -20 mm S suspension and 19" rims feel busy over cracked city roads.',
          de: 'Du suchst ein weiches Komfort-SUV: -20 mm S-Sportfahrwerk und 19-Zöller wirken auf schlechten Straßen straff.',
          ru: 'Тебе нужен мягкий комфортный кроссовер: Подвеска S (-20 мм) и диски 19" жёстко отрабатывают разбитый асфальт.'
        },
        sq2RunningBills: {
          en: 'You want economy-car bills: 98 RON fuel, 9.0–10.2 L/100km, 340 mm brakes, and Haldex/DSG fluid services cost real money.',
          de: 'Du suchst niedrige Unterhaltskosten: Super Plus, 9,0–10,2 L/100km, 340-mm-Bremsen und Allrad-/DSG-Services kosten spürbar mehr.',
          ru: 'Ты ищешь бюджетное содержание: Бензин АИ-98, 9,0–10,2 л/100 км, тормоза 340 мм и масла Haldex/DSG требуют бюджета.'
        },
        sq2NoTowing: {
          en: 'You need to haul a trailer: The SQ2 has 0 kg approved towing capacity due to S exhaust and diffuser packaging.',
          de: 'Du musst einen Anhänger ziehen: Der SQ2 hat bauartbedingt 0 kg Anhängelast.',
          ru: 'Тебе нужно буксировать прицеп: У SQ2 допуск буксировки составляет 0 кг.'
        },
        sq2CompactBoot: {
          en: 'You need family-SUV space: 355 L boot and tight rear legroom are far smaller than an SQ5 or Cupra Ateca.',
          de: 'Du brauchst echtes Familien-Volumen: 355 L Kofferraum und knapper Fond sind deutlich kleiner als beim Cupra Ateca.',
          ru: 'Тебе нужен просторный семейный SUV: Багажник 355 л и задний ряд заметно теснее, чем у Cupra Ateca.'
        }
      }
    },
    buyerFitGroups: {
      'sq2-300': {
        summary: {
          en: 'A razor-sharp 300 PS pocket-rocket SUV with Golf R hardware, relentless quattro launch grip, and compact urban ease.',
          de: 'Ein messerscharfes 300-PS-Taschenraketen-SUV mit S3-/Golf-R-Technik, brutaler quattro-Traktion und City-Format.',
          ru: 'Острый 300-сильный карманный суперкроссовер с железом Golf R, молниеносным quattro и компактным кузовом.'
        },
        ideal: ['sq2RocketPocket', 'sq2RobustHardware', 'sq2AllSeason'],
        skip: ['sq2FirmComfort', 'sq2RunningBills', 'sq2NoTowing', 'sq2CompactBoot']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized MQB Performance Shell — Check S Brake Wear & Underbody',
          strengths: ['Zinc-galvanized MQB shell resists rust strongly across European winters.', 'Rigid S sport chassis holds alignment cleanly under hard use.'],
          watchouts: ['Check 340 mm front discs/pads for lip wear and inspect tyres evenly across all four corners.'],
          beforeYouBuy: ['Inspect sills, rear subframe, and front brake disc lips.', 'Check all four tyres match in brand, age, and tread depth for Haldex health.']
        },
        de: {
          headline: 'Verzinkte MQB-Sportkarosserie — S-Bremsen & Reifen prüfen',
          strengths: ['Vollverzinkte MQB-Basis bietet sehr guten Korrosionsschutz.', 'Steifes S-Fahrwerk hält Spur und Lager auch bei sportlicher Fahrt sauber.'],
          watchouts: ['340-mm-Bremsscheiben vorn und gleichmäßige Profiltiefen an allen vier Rädern prüfen.'],
          beforeYouBuy: ['Schweller, Hinterachsträger und Bremsscheibenkanten prüfen.', 'Sicherstellen, dass alle vier Reifen identisches Fabrikat und Profiltiefe haben.']
        },
        ru: {
          headline: 'Оцинкованный кузов MQB — проверьте тормоза S и шины',
          strengths: ['Оцинкованный кузов MQB отлично защищён от коррозии.', 'Жёсткое шасси S стабильно держит геометрию под нагрузкой.'],
          watchouts: ['Оцените выработку передних дисков 340 мм и равномерность износа всех четырёх шин.'],
          beforeYouBuy: ['Осмотрите пороги, задний подрамник и кромки тормозных дисков.', 'Убедитесь, что все 4 шины одной марки и близкого износа (важно для Haldex).']
        }
      },
      interiorQualityFeatures: {
        en: {
          headline: 'Focused S Cockpit — Bolstered Seats & Physical Climate Dials',
          strengths: ['Supportive S sport seats and flat-bottom wheel elevate every drive.', 'Physical climate dials remain far easier to use than modern touch sliders.'],
          watchouts: ['Door cards still use harder plastics inherited from the standard Q2.'],
          beforeYouBuy: ['Test Virtual Cockpit display, Bang & Olufsen audio (if fitted), and seat bolsters for wear.']
        },
        de: {
          headline: 'Fokussiertes S-Cockpit — Sportsitze & echte Klima-Regler',
          strengths: ['Haltstarke S-Sportsitze und Sportlenkrad erhöhen das Fahrerlebnis.', 'Physische Drehregler bleiben klarer als moderne Touch-Leisten.'],
          watchouts: ['Türverkleidungen stammen konstruktiv vom normalen Q2 mit Hartplastik.'],
          beforeYouBuy: ['Virtual Cockpit, optionales Bang & Olufsen und Sitzwangen auf Abnutzung prüfen.']
        },
        ru: {
          headline: 'Собранный кокпит S — цепкие кресла и физические крутилки',
          strengths: ['Отличная боковая поддержка сидений S и спортивный руль.', 'Физический климат намного удобнее современных сенсоров.'],
          watchouts: ['Дверные карты унаследованы от обычного Q2 с жёстким пластиком.'],
          beforeYouBuy: ['Проверьте дисплей Virtual Cockpit, аудио Bang & Olufsen и состояние боковин кресел.']
        }
      }
    },
    dossierGroups: {
      'sq2-chassis': ['buildQualityRust', 'interiorQualityFeatures']
    },

    sharedGearboxes: {
      'dq381-7dsg': {
        category: 'automatic',
        label: { en: '7-Speed S tronic (Wet)', de: '7-Gang S tronic (Nass)', ru: '7-ст. S tronic (Мокрая)' },
        shortLabel: { en: '7-DSG', de: '7-S tronic', ru: '7-DSG' },
        subLabel: { en: 'DQ381 · Wet Dual-Clutch', de: 'DQ381 · Nass-DKG', ru: 'DQ381 · Мокрый робот' },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [{ k: 'gearboxModel', v: { en: 'Audi/VW DQ381 7-Speed Wet Dual-Clutch', de: 'Audi/VW DQ381 7-Gang Nass-DKG', ru: '7-ст. мокрый робот Audi/VW DQ381' } }],
              note: { en: 'Fast wet-clutch 7-speed S tronic built to handle 400 Nm and repeated launches.', de: 'Schnelles, ölgekühltes 7-Gang-S tronic für 400 Nm und Launch Control.', ru: 'Быстрый мокрый робот S tronic, рассчитанный на 400 Н·м и ланч-старты.' }
            },
            clutchDmf: '@clutchDmf'
          }
        }
      }
    },

    engines: [
      {
        id: 'sq2-20-tfsi-300',
        engineRef: 'vag-2.0-tsi-300-dnue',
        isDefault: true,
        defaultGearboxId: 'dq381-7dsg',
        gearboxes: [{ id: 'dq381-7dsg', isDefault: true }],
        buyerFitGroup: 'sq2-300',
        dossierGroup: 'sq2-chassis',
        fuelType: 'petrol',
        hp: 300,
        drivetrain: 'AWD',
        engineBadge: '2.0L TFSI • 300 HP',
        engineSubLabel: {
          en: '2.0L EA888 Gen3 DNUE (12/2018–2026) • DQ381 • quattro',
          de: '2.0L EA888 Gen3 DNUE (12/2018–2026) • DQ381 • quattro',
          ru: '2.0L EA888 Gen3 DNUE (12/2018–2026) • DQ381 • quattro'
        },
        originalMsrp: { en: '€46,900 New', de: '46.900 € Neu', ru: '€46 900 новый' },
        estUsedPrice: '€31,500',
        perkLabel: { en: 'S3 / Golf R Powertrain • 4.9s quattro', de: 'S3-/Golf-R-Technik • 4,9s quattro', ru: 'Техника S3 / Golf R • 4,9с quattro' },
        remarkablePositives: {
          en: [
            'Blistering 4.9 s 0–100 km/h with quattro grip',
            'Reinforced EA888 Gen3 IS38 block handles tuning well',
            'Robust wet-clutch DQ381 7-speed S tronic gearbox',
            'Lowered -20 mm S stance with quad exhaust pipes',
            'Compact 4.22 m length feels fierce on mountain passes'
          ],
          de: [
            'Brutale 4,9 s auf 100 km/h mit quattro-Traktion',
            'Verstärkter EA888 Gen3 IS38 verträgt Tuning sehr gut',
            'Robustes Nass-DSG DQ381 mit Launch Control',
            'Sportliche -20-mm-Tieferlegung & 4-Rohr-Optik',
            'Extrem handlich auf Passstraßen dank 4,22 m Länge'
          ],
          ru: [
            'Ураганный разгон 4,9 с до 100 с полным приводом quattro',
            'Усиленный блок EA888 Gen3 IS38 с запасом под тюнинг',
            'Выносливая мокрая 7-ст. DSG DQ381 с Launch Control',
            'Заниженная на 20 мм осадка и 4 патрубка выхлопа',
            'Очень юркий на серпантинах благодаря длине 4,22 м'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic water pump / thermostat housing leaks coolant',
            'Firm -20 mm suspension jars over broken city tarmac',
            '9.0–10.2 L/100km thirst on required 98 RON fuel',
            '0 kg approved towing capacity on SQ2 models',
            'Compact 355 L boot limits family holiday cargo'
          ],
          de: [
            'Kunststoff-Wasserpumpe / Thermostat neigt zu Lecks',
            'Straffes -20-mm-Fahrwerk poltert auf schlechten Straßen',
            '9,0–10,2 L/100km Verbrauch mit empfohlenem Super Plus',
            '0 kg zulässige Anhängelast beim SQ2',
            'Knapper 355-L-Kofferraum für Familienurlaub'
          ],
          ru: [
            'Пластиковый корпус помпы / термостата даёт течи',
            'Жёсткая подвеска -20 мм на разбитых дорогах',
            'Расход 9,0–10,2 л/100 км бензина АИ-98',
            'Допуск буксировки прицепа 0 кг',
            'Компактный багажник 355 л ограничивает дальний багаж'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TFSI EA888 Gen3 (DNUE)', de: '2.0L TFSI EA888 Gen3 (DNUE)', ru: '2.0L TFSI EA888 Gen3 (DNUE)' },
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '0 kg',
          sprint0100: '4.9 s',
          topSpeed: '250 km/h',
          realWorldFuel: '9.0–10.2 L/100km',
          tankRange: '55 L (~570 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust DQ381 Wet DSG', 'Haldex Gen5 AWD'], de: ['Robustes DQ381 Nass-DSG', 'Haldex Gen5 Allrad'], ru: ['Крепкая DQ381', 'Haldex Gen5 AWD'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['Galvanized MQB', 'Rigid S Chassis'], de: ['Verzinkter MQB', 'Steifes S-Chassis'], ru: ['Оцинкованный MQB', 'Жёсткое шасси S'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Solid CAN-Bus', 'Haldex Pump Watch'], de: ['Solides Bordnetz', 'Haldex-Pumpe'], ru: ['Надёжная шина', 'Насос Haldex'] } },
          rideNoiseComfort: { score: 6.4, badges: { en: ['Firm -20 mm S Ride', 'Sporty ~70 dB'], de: ['Straffes S-Fahrwerk', 'Sportliche ~70 dB'], ru: ['Жёсткая подвеска S', 'Спорт-тон ~70 дБ'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['S Sport Seats', 'Physical Controls'], de: ['S-Sportsitze', 'Echte Tasten'], ru: ['Спорт-кресла S', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.2, badges: { en: ['4.22 m Compact', 'Wide Black Blade'], de: ['Kompakte 4,22 m', 'Schwarze C-Blade'], ru: ['Компактные 4,22 м', 'Чёрная C-стойка'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'quattro + S Brakes'], de: ['5★ Euro NCAP', 'quattro + S-Bremse'], ru: ['5★ Euro NCAP', 'quattro + S-тормоза'] } },
          passengerSpaceErgonomics: { score: 6.7, badges: { en: ['Raised S Entry', 'Moderate Rear Room'], de: ['Bequemer S-Einstieg', 'Mäßiger Fondplatz'], ru: ['Удобный вход S', 'Средний задний ряд'] } },
          interiorBootSpace: { score: 5.8, badges: { en: ['355 L quattro Boot', '1,000 L Folded'], de: ['355 L Kofferraum', '1.000 L geklappt'], ru: ['Багажник 355 л', '1 000 л слож.'] } },
          payloadTowing: { score: 3.6, badges: { en: ['510 kg Payload', '✕ 0 kg Towing'], de: ['510 kg Zuladung', '✕ 0 kg Anhängelast'], ru: ['Нагрузка 510 кг', '✕ Прицеп 0 кг'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['4.9s 0–100 km/h', '250 km/h Vmax'], de: ['4,9s 0–100 km/h', '250 km/h Vmax'], ru: ['4,9с до 100', '250 км/ч'] } },
          handlingAgility: { score: 8.6, badges: { en: ['quattro Precision', '-20 mm S Stance'], de: ['quattro-Präzision', '-20 mm Tieferlegung'], ru: ['Точность quattro', 'Занижение -20 мм'] } },
          brakingPerformance: { score: 9.4, badges: { en: ['340 mm S Brakes', '~34.0m Stop'], de: ['340-mm-S-Bremse', '~34,0m Bremsweg'], ru: ['Тормоза S 340 мм', '~34,0м стоп'] } },
          efficiencyFuel: { score: 4.0, badges: { en: ['9.0–10.2 L/100km', '98 RON Preferred'], de: ['9,0–10,2 L/100km', 'Super Plus'], ru: ['9,0–10,2 л/100 км', 'АИ-98'] } },
          taxInsuranceNorm: { score: 5.2, badges: { en: ['Euro 6d Clean', 'S-Model Insurance'], de: ['Euro 6d Sauber', 'S-Versicherung'], ru: ['Euro 6d', 'Страховка S'] } },
          maintenanceRepairCosts: {
            score: 7.0,
            badges: { en: ['AWD + DSG Fluids', '19" UHP Tyres'], de: ['Haldex + DSG Öl', '19"-Sportreifen'], ru: ['Масла AWD/DSG', 'Шины 19" UHP'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: { en: 'Haldex Gen5 AWD fluid & pump screen cleaning', de: 'Haldex-Ölwechsel & Siebreinigung', ru: 'Замена масла Haldex и чистка сетки' },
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
                  when: { en: '60,000–110,000 km', de: '60.000–110.000 km', ru: '60–110 тыс. км' },
                  action: { en: 'EA888 plastic water pump / thermostat module', de: 'EA888 Wasserpumpe / Thermostatgehäuse', ru: 'Пластиковый модуль помпы / термостата EA888' },
                  cost: '€680–€1,050',
                  risk: { en: 'Coolant seepage and overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев' },
                  damage: '€2,200–€3,800'
                }
              ]
            }
          },
          depreciationResale: { score: 9.3, badges: { en: ['Strong S Retention', 'Enthusiast Demand'], de: ['Starker S-Werterhalt', 'Liebhaber-Nachfrage'], ru: ['Сильная ликвидность S', 'Спрос энтузиастов'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Apfelgrün Metallic', code: 'LY6P', hex: '#76a924', glow: 'rgba(118, 169, 36, 0.24)', isDefault: true },
    { name: 'Daytonagrau Perleffekt', code: 'LZ7S', hex: '#484d52', glow: 'rgba(72, 77, 82, 0.20)' },
    { name: 'Pfeilgrau Perleffekt', code: 'LZ7W', hex: '#b8bcc0', glow: 'rgba(184, 188, 192, 0.18)' },
    { name: 'Gletscherweiß Metallic', code: 'LS9R', hex: '#eaedf0', glow: 'rgba(234, 237, 240, 0.16)' },
    { name: 'Mythosschwarz Metallic', code: 'LY9T', hex: '#181a1e', glow: 'rgba(65, 72, 82, 0.18)' },
    { name: 'Navarrablau Metallic', code: 'LX5H', hex: '#1c3f6e', glow: 'rgba(28, 63, 110, 0.22)' },
    { name: 'Tangorot Metallic', code: 'LY3U', hex: '#a81e24', glow: 'rgba(168, 30, 36, 0.22)' },
    { name: 'Turboblau', code: 'LV5C', hex: '#1a6bb3', glow: 'rgba(26, 107, 179, 0.22)' }
  ],
  engineDates: {
    'sq2-20-tfsi-300': '12/2018–2026'
  },
  inDepth: {
    defaultEngineId: 'sq2-20-tfsi-300',
    defaultGroupKey: 'sq2-300',
    verdict: {
      en: 'The Audi SQ2 (GA) packs **Audi S3 / Golf R hardware** into a compact 4.22 m crossover shell, delivering **4.9 s 0–100 km/h launches** with relentless quattro grip and a **robust wet-clutch DQ381 DSG**. Paired with Optikpaket Schwarz and bold OEM colors like Apfelgrün Metallic, it turns heads without sacrificing everyday Audi usability.\n\nBuyers should budget for **98 RON fuel (9.0–10.2 L/100km)**, firm -20 mm ride damping, **zero towing capacity**, and the **EA888 plastic thermostat housing**. Find an unmodified facelift car with documented Haldex and DQ381 fluid services for one of the sharpest pocket-rocket SUVs on the German market.',
      de: 'Der Audi SQ2 (GA) verpackt **Audi S3 / Golf R Technik** in ein kompaktes 4,22-m-SUV und liefert **4,9 s auf 100 km/h**, brutale quattro-Traktion sowie das **robuste Nass-DSG DQ381**. Mit Optikpaket Schwarz und OEM-Farben wie Apfelgrün Metallic verbindet er auffällige Optik mit kompakter Alltagstauglichkeit.\n\nEinplanen sollte man **Super Plus (9,0–10,2 L/100km)**, das straffe -20-mm-Sportfahrwerk, **0 kg Anhängelast** und das **EA888-Thermostatgehäuse**. Ein unverbasteltes Facelift-Exemplar mit belegten Haldex- und DQ381-Ölwechseln ist eines der stärksten Kompakt-Performance-SUVs auf dem Markt.',
      ru: 'Audi SQ2 (GA) объединяет **железо Audi S3 / Golf R** с компактным кузовом 4,22 м, выдавая **4,9 с до 100 км/ч**, мощный старт quattro и **выносливую мокрую DQ381**. В пакете Optikpaket Schwarz и цвете Apfelgrün Metallic он выделяется на дороге и остаётся удобным каждый день.\n\nУчитывайте расход **9,0–10,2 л/100 км (АИ-98)**, плотную подвеску -20 мм, **0 кг буксировки** и **пластиковый термостат EA888**. Ухоженный стоковый рестайлинг с историей обслуживания Haldex и DQ381 — один из самых ярких компактных спорт-кроссоверов.'
    },
    engineCosts: {
      'sq2-20-tfsi-300': { group: 'sq2-300', avgFuelL100: 9.6, fuelPrice: 1.89, tax: 265, ins: 1120, service: 590 }
    },
    groups: {
      'sq2-300': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Low Defect Rate', note: 'Solid structural quality; watch brake disc lips.' },
            { source: 'ADAC Pannenstatistik', value: 'Strong Record', note: 'EA888 Gen3 DNUE is mature when oil stays fresh.' },
            { source: 'Owner Survey', value: '93.8% Rating', note: 'Huge praise for launch grip and compact agility.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Niedrige Mängelquote', note: 'Starke Substanz; vordere Bremsscheiben prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr solide', note: 'Ausgereifter EA888 Gen3 DNUE bei kurzen Ölintervallen.' },
            { source: 'Käufer-Feedback', value: '93,8 % Zufriedenheit', note: 'Großes Lob für Traktion und kompakte Agilität.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Низкий % поломок', note: 'Крепкий кузов; следите за износом передних дисков.' },
            { source: 'ADAC Pannenstatistik', value: 'Надёжен', note: 'Доработанный EA888 Gen3 DNUE при частой замене масла.' },
            { source: 'Опрос владельцев', value: '93,8% оценка', note: 'Восторг от старта quattro и юркости.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect thermostat housing for dried pink coolant crust.', 'Verify matching tyre tread depth across all 4 corners.', 'Confirm Haldex & DQ381 fluid invoices and check for remap flags.'],
          de: ['Thermostatgehäuse auf rosa Kühlmittelreste prüfen.', 'Gleiche Profiltiefe an allen vier Reifen prüfen.', 'Haldex-/DQ381-Ölwechsel und Serienstand (kein Tuning) prüfen.'],
          ru: ['Осмотрите термостат на розовые следы антифриза.', 'Сверьте одинаковый износ всех 4 шин.', 'Проверьте историю Haldex/DQ381 и отсутствие следов прошивки.']
        },
        savingsNote: { en: 'Stock unmodified cars with 10k km oil changes retain maximum reliability and collector resale value.', de: 'Unverbastelte Exemplare mit 10-Tkm-Ölwechseln bleiben maximal standfest und wertstabil.', ru: 'Стоковые экземпляры с заменой масла раз в 10 тыс. км максимально надёжны и ликвидны.' },
        market: {
          supplyDemand: { en: 'Niche performance supply; facelift Optikpaket Schwarz examples sell quickly.', de: 'Überschaubares Angebot; Facelift-Modelle mit Optikpaket Schwarz sind schnell vergriffen.', ru: 'Редкий нишевый спрос; рестайлинг с чёрным пакетом уходит быстро.' },
          sweetSpot: { en: '2021+ facelift SQ2 with Optikpaket Schwarz, Matrix LED & B&O <55,000 km (€30,000–€36,000).', de: 'Facelift ab 2021 mit Optikpaket Schwarz, Matrix-LED & B&O unter 55 Tkm (30.000–36.000 €).', ru: 'Рестайл 2021+ с чёрным пакетом, Matrix LED и B&O до 55 тыс. км (€30 000–36 000).' },
          outlook3to5yr: { en: 'Firm enthusiast floor (~€23,000–€27,000 in 3–5 yrs).', de: 'Sehr stabiler Liebhaber-Restwert (~23.000–27.000 € in 3–5 Jahren).', ru: 'Сильный остаточный ценник (€23 000–27 000 через 3–5 лет).' }
        },
        watchoutExtra: {
          en: ['Listen for front top-mount knocks over sharp bumps.', 'Check 19" diamond-cut alloy rims for kerb rash.'],
          de: ['Auf Poltern an den Domlagern bei kurzen Schlägen achten.', '19-Zoll-Glanzgedrehte Felgen auf Bordsteinschäden prüfen.'],
          ru: ['Прислушайтесь к передним опорным подшипникам на кочках.', 'Осмотрите 19" диски на бордюрную болезнь.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Packages', de: 'EU / DE Ausstattungspakete', ru: 'Европейские пакеты SQ2' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2021 Facelift Upgrades', de: 'Facelift-Upgrades ab 2021', ru: 'Обновления рестайлинга 2021' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'sq2-serie',
          tierClass: 'tier-5',
          tier: { en: 'Base S', de: 'SQ2 Serie', ru: 'Базовый S' },
          name: { en: 'SQ2 Serie', de: 'SQ2 Serie', ru: 'SQ2 Serie' },
          delta: { en: '-€1,500 – €2,500', de: '-1.500 – 2.500 €', ru: '-€1 500 – €2 500' },
          isSweetSpot: false,
          summary: { en: '300 PS quattro, S sport suspension, S alu mirrors, quad exhaust & 18" S wheels.', de: '300 PS quattro, S-Sportfahrwerk, Alu-Spiegel, 4-Rohr-Anlage & 18"-S-Räder.', ru: '300 л.с. quattro, подвеска S, алюминиевые зеркала, 4 патрубка и диски 18".' },
          highlights: { en: ['S Sport Suspension', 'Quad Exhaust', 'LED Headlights'], de: ['S-Sportfahrwerk', '4-Rohr-Anlage', 'LED-Scheinwerfer'], ru: ['Спортподвеска S', '4 патрубка', 'LED-фары'] }
        },
        {
          id: 'sq2-schwarz',
          tierClass: 'tier-7',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Optikpaket Schwarz', de: 'Optikpaket Schwarz', ru: 'Optikpaket Schwarz' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Sweet spot: gloss-black grille, black C-pillar blade, black mirrors, 19" Audi Sport wheels & red calipers.', de: 'Sweet Spot: schwarzer Grill, schwarze Blade, schwarze Spiegel, 19"-Audi-Sport-Räder & rote Sättel.', ru: 'Оптимум: чёрная решётка, чёрная C-стойка, чёрные зеркала, 19" Audi Sport и красные суппорты.' },
          highlights: { en: ['Black Styling Pack', '19" Audi Sport Wheels', 'Red S Calipers'], de: ['Optikpaket Schwarz', '19"-Audi-Sport-Räder', 'Rote Bremssättel'], ru: ['Чёрный пакет', '19" Audi Sport', 'Красные суппорты'] }
        },
        {
          id: 'sq2-vorsprung',
          tierClass: 'tier-10',
          tier: { en: 'Flagship', de: 'Vollausstattung', ru: 'Максимальная' },
          name: { en: 'Vollausstattung / B&O', de: 'Vollausstattung / B&O', ru: 'Полная / B&O' },
          delta: { en: '+€2,500 – €4,200', de: '+2.500 – 4.200 €', ru: '+€2 500 – €4 200' },
          isSweetSpot: false,
          summary: { en: 'Matrix LED, Bang & Olufsen audio, panoramic roof, Nappa leather & adaptive cruise.', de: 'Matrix-LED, Bang & Olufsen, Panoramadach, Leder & Adaptiver Fahrassistent.', ru: 'Matrix LED, аудио B&O, панорама, кожа и адаптивный круиз.' },
          highlights: { en: ['Matrix LED', 'Bang & Olufsen Audio', 'Panoramic Roof'], de: ['Matrix-LED', 'Bang & Olufsen', 'Panoramadach'], ru: ['Matrix LED', 'Аудио B&O', 'Панорамная крыша'] }
        }
      ],
      matrix: [
        { feature: { en: '300 PS quattro & DQ381', de: '300 PS quattro & DQ381', ru: '300 л.с. quattro и DQ381' }, vals: ['std', 'std', 'std'] },
        { feature: { en: 'Black Styling Package', de: 'Optikpaket Schwarz', ru: 'Чёрный пакет отделки' }, vals: ['no', 'std', 'std'] },
        { feature: { en: '19" Audi Sport Wheels', de: '19"-Audi-Sport-Felgen', ru: 'Диски 19" Audi Sport' }, vals: ['opt', 'std', 'std'] },
        { feature: { en: 'Red S Brake Calipers', de: 'Rote S-Bremssättel', ru: 'Красные суппорты S' }, vals: ['opt', 'std', 'std'] },
        { feature: { en: 'Matrix LED Headlights', de: 'Matrix-LED-Scheinwerfer', ru: 'Матричные LED-фары' }, vals: ['opt', 'opt', 'std'] },
        { feature: { en: 'Bang & Olufsen Sound', de: 'Bang & Olufsen Sound', ru: 'Аудио Bang & Olufsen' }, vals: ['no', 'opt', 'std'] },
        { feature: { en: 'Panoramic Glass Roof', de: 'Panorama-Glasdach', ru: 'Панорамная крыша' }, vals: ['no', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: ['Facelift SQ2 pairs bolstered Dinamica/leather sport seats with Virtual Cockpit Plus.', 'Physical climate dials keep everyday control effortless even at high pace.'],
        de: ['Das SQ2-Facelift kombiniert Dinamica-/Leder-Sportsitze mit Virtual Cockpit Plus.', 'Echte Klima-Drehregler bleiben auch bei sportlicher Fahrt blind bedienbar.'],
        ru: ['Рестайлинг SQ2 сочетает спорт-сиденья Dinamica/кожа и Virtual Cockpit Plus.', 'Физические регуляторы климата удобны даже на высокой скорости.']
      },
      cabinByPowertrain: {
        default: {
          en: 'Lowered S cockpit with subtle exhaust note, flat-bottom wheel, and red/grey S contrast stitching.',
          de: 'Sportliches S-Cockpit mit dezentem Klang, unten abgeflachtem Lenkrad und Kontrastnähten.',
          ru: 'Спортивный кокпит S с благородным звуком, усечённым рулём и контрастной строчкой.'
        }
      },
      faceliftUpgrades: {
        en: ['Updated octagonal S grille & triple hood-edge slits (2021+)', 'Standard LED & optional Matrix LED headlights', 'Euro 6d-ISC-FCM calibration & upgraded Virtual Cockpit', 'Optikpaket Schwarz paired with Apfelgrün Metallic'],
        de: ['Überarbeiteter Singleframe-Grill & drei Schlitze an der Haube (ab 2021)', 'Serien-LED & optional Matrix-LED', 'Euro-6d-ISC-FCM & aufgewertetes Virtual Cockpit', 'Optikpaket Schwarz passend zu Apfelgrün Metallic'],
        ru: ['Обновлённая решётка и три прорези у капота (2021+)', 'LED в базе и опциональные Matrix LED', 'Стандарт Euro 6d-ISC-FCM и обновлённый Virtual Cockpit', 'Пакет Optikpaket Schwarz в паре с Apfelgrün Metallic']
      }
    }
  }
});
