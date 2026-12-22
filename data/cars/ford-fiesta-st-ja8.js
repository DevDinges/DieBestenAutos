// AutoDuel Everyday Vehicle Data — ford-fiesta-st-ja8
registerAutoDuelVehicle({
  roster: {
    id: 'ford-fiesta-st-ja8',
    number: '51',
    carType: 'hot-hatch',
    gridOrder: 51,
    gridLabel: 'Ford Fiesta ST (JA8)',
    yearMake: '2013-2017 FORD',
    shortTitle: 'FIESTA ST (JA8)',
    fullName: '2013-2017 Ford Fiesta ST (JA8)',
    rarityClass: 'rarity-rare',
    rarityLabel: { en: 'HOT HATCH', de: 'KOMPAKTSPORTLER', ru: 'ХОТ-ХЭТЧ' },
    drivetrain: 'FWD',
    image: 'assets/ford-fiesta-st-ja8.webp',
    defaultEngineId: '1.6-ecoboost-st',
    productionSite: {
      country: 'DE',
      en: 'Germany (Cologne)',
      de: 'Deutschland (Köln)',
      ru: 'Германия (Кёльн)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspSport',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLow',
      rideTuning: { en: 'Firm ST-Tuned Chassis (15 mm Lower)', de: 'Straffes ST-Sportfahrwerk (-15 mm)', ru: 'Жёсткое шасси ST (-15 мм)' },
      highwayNoise: { en: '~73 dB · Sport Exhaust & Symposer', de: '~73 dB · Kerniger Sportklang', ru: '~73 дБ · Спортивный выхлоп' },
      cabinMaterials: { en: 'Recaro Sport Seats · ST Leather Wheel', de: 'Recaro-Sportsitze · ST-Lederlenkrad', ru: 'Сиденья Recaro · Руль ST' },
      controls: '@physButtons',
      turningCircle: '11.2 m',
      visibility: { en: 'Good Forward · Thick 3-Door Pillars', de: 'Gute Frontsicht · Breite 3-Türer-Säule', ru: 'Хороший обзор вперёд · Широкие стойки' },
      euroNcap: '★★★★★ (2012)',
      safetyTech: { en: '✓ 3-Mode ESP · ✓ 7 Airbags', de: '✓ 3-Stufen-ESP · ✓ 7 Airbags', ru: '✓ 3-режимная ESP · ✓ 7 подушек' },
      rearRoom: { en: '3-Door Only · Tight Adult Rear', de: 'Nur 3-Türer · Knapper Fond', ru: 'Только 3-дверка · Тесно сзади' },
      isofixEntry: { en: '✓ 2× ISOFIX · Folding Front Doors', de: '✓ 2× ISOFIX · Klappbare Vordersitze', ru: '✓ 2× ISOFIX · Откидные кресла' },
      bootVolume: '290 L / 974 L',
      seatUtility: { en: '60/40 Split-Fold Rear Bench', de: '60/40 umklappbare Rückbank', ru: 'Спинка складывается 60/40' },
      payloadRoof: '410 kg · 0 kg Roof',
      driveline: 'FWD · eTVC Torque Vectoring',
      chassisFeel: { en: 'Benchmark Hot-Hatch Turn-In & Poise', de: 'Referenz für Agilität & Einlenkverhalten', ru: 'Эталон азарта и входа в поворот' },
      tractionDiff: { en: 'FWD · Brake-Based Torque Vectoring', de: 'FWD · Elektronisches Torque Vectoring', ru: 'FWD · Электронная векторизация тяги' },
      braking1000: '~34.5 m',
      brakeSetup: '@discs4',
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demNiche'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Getrag/Ford IB6 (B6) 6-Speed Manual', de: 'Getrag/Ford IB6 (B6) 6-Gang-Schalter', ru: 'Getrag/Ford IB6 (B6) 6-ст. МКПП' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse (Short Ratio)', de: '6 Vorwärts + Rückwärts (kurz übersetzt)', ru: '6 вперёд + задняя (короткий ряд)' } },
            { k: 'fluidService', v: { en: '75W FE Gear Oil (~80,000 km)', de: '75W FE Getriebeöl (~80.000 km)', ru: 'Масло 75W FE (~80 000 км)' } }
          ],
          note: { en: 'Crisp, mechanical shift feel; clutch slave cylinder inside the bellhousing is a known wear item.', de: 'Knackige, präzise Schaltgasse; der innenliegende Kupplungsnehmerzylinder ist ein bekannter Verschleißpunkt.', ru: 'Чёткий механический ход; выжимной цилиндр сцепления — известное слабое место.' }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspSport' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: { specs: [{ k: 'damperSetup', v: { en: 'ST-Tuned Dampers · Stiffer Torsion Beam (-15 mm)', de: 'ST-Sportdämpfer · Steifere Verbundlenkerachse (-15 mm)', ru: 'Амортизаторы ST · Усиленная балка (-15 мм)' } }], note: { en: 'Firm and unapologetically sporty on rough city streets; rewards smooth B-roads brilliantly.', de: 'Straff und deutlich sportlicher auf schlechten Straßen; brilliert auf kurvigen Landstraßen.', ru: 'Жёсткая на плохом асфальте, но потрясающе собрана на извилистых дорогах.' } },
        highwayNoise: { specs: [{ k: 'cabinNoise130', v: { en: '~73 dB(A) at 130 km/h', de: '~73 dB(A) bei 130 km/h', ru: '~73 дБ(А) при 130 км/ч' } }], note: { en: 'Acoustic sound symposer pipes intake growl into the cabin; tyre roar rises on 17" wheels.', de: 'Sound-Symposer leitet Ansauggeräusch in den Innenraum; Abrollgeräusch auf 17-Zöllern hörbar.', ru: 'Симпозер добавляет спортивный рык в салон; заметный шум от 17-дюймовых шин.' } }
      },
      interiorQualityFeatures: {
        cabinMaterials: { specs: [{ k: 'dashTrim', v: { en: 'Recaro Bolstered Buckets · ST Trim', de: 'Recaro-Sportsitze · ST-Interieur', ru: 'Спортивные кресла Recaro · Отделка ST' } }], note: { en: 'Recaro front seats are widely praised; check side bolsters for wear from daily entry/exit.', de: 'Recaro-Sitze bieten starken Seitenhalt; Einstiegswangen auf Verschleiß prüfen.', ru: 'Отличная боковая поддержка Recaro; проверяйте износ боковин при посадке.' } },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: { specs: [{ k: 'turningDiam', v: '11.2 m' }, { k: 'bodyDimensions', v: '3,975 × 1,709 mm' }], note: { en: 'Wider steering lock than standard Fiesta due to 17" wheels and ST knuckles.', de: 'Größerer Wendekreis als Basis-Fiesta durch 17"-Räder und ST-Achsschenkel.', ru: 'Радиус разворота больше обычной Fiesta из-за 17" колёс и поворотных кулаков ST.' } },
        visibility: { specs: [{ k: 'sightlines', v: { en: 'Good Forward View · Wide 3-Door B/C-Pillars', de: 'Gute Frontsicht · Breite 3-Türer-Säulen', ru: 'Хороший обзор вперёд · Широкие стойки' } }], note: { en: 'Compact glass area makes optional rear parking sensors worthwhile.', de: 'Die knappe Heckscheibe macht Parksensoren hinten sinnvoll.', ru: 'Узкое заднее стекло делает парктроники полезной опцией.' } }
      },
      safetyProtection: {
        euroNcap: { specs: [{ k: 'ncapOverall', v: '★★★★★ (2012)' }, { k: 'airbagsCount', v: { en: '7 Airbags (incl. Driver Knee)', de: '7 Airbags (inkl. Knieairbag)', ru: '7 подушек (вкл. коленную)' } }], note: { en: 'Full five-star Fiesta safety cell paired with 3-mode ESC.', de: '5-Sterne-Sicherheitszelle kombiniert mit 3-stufigem ESC.', ru: '5-звёздочная клетка безопасности и 3-режимная система стабилизации.' } },
        safetyTech: { specs: [{ k: 'activeAssists', v: { en: '✓ 3-Stage ESC (Normal / Sport / Off)', de: '✓ 3-Stufen-ESP (Normal / Sport / Aus)', ru: '✓ 3-режимная ESP (Normal / Sport / Off)' } }], note: { en: 'Sport mode raises intervention threshold cleanly for spirited driving.', de: 'Der Sportmodus erlaubt spürbar mehr Spielraum auf abgesperrter Strecke.', ru: 'Режим Sport аккуратно отодвигает порог вмешательства электроники.' } }
      },
      passengerSpaceErgonomics: {
        rearRoom: { specs: [{ k: 'wheelbase', v: '2,489 mm' }], note: { en: '3-door body and thick Recaro seatbacks limit rear knee room.', de: '3-Türer-Karosserie und dicke Recaro-Lehnen schränken den Fond spürbar ein.', ru: '3-дверный кузов и толстые спинки Recaro ограничивают место сзади.' } },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · 3-Door Flip Entry', de: '✓ 2× ISOFIX · Klappsitz-Zugang', ru: '✓ 2× ISOFIX · Откидной доступ' } }], note: { en: 'Manageable occasionally, inconvenient for daily child-seat duty.', de: 'Für gelegentliche Fahrten okay, im täglichen Kindersitz-Alltag umständlich.', ru: 'Подходит изредка, но неудобно для ежедневного детского кресла.' } }
      },
      interiorBootSpace: {
        bootVolume: { specs: [{ k: 'bootUpDown', v: '290 L / 974 L' }], note: { en: 'Matches standard Fiesta hatch practicality despite hot-hatch hardware.', de: 'Gleiches Kofferraumvolumen wie der normale Fiesta trotz Sporttechnik.', ru: 'Объём багажника не пострадал от спортивной начинки.' } },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: '60/40 Split-Fold Rear Bench', de: '60/40 umklappbare Rückbank', ru: 'Складывание 60/40' } }], note: { en: 'Folds down cleanly for a set of track tyres or weekend bags.', de: 'Reicht problemlos umgeklappt für Wochenendgepäck oder einen Satz Räder.', ru: 'Удобно складывается для комплекта колёс или дорожных сумок.' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '410 kg' }, { k: 'roofLoad', v: '0 kg' }], note: { en: 'Not homologated for roof loads or trailer towing.', de: 'Keine Dachlast- oder Anhänger-Freigabe ab Werk.', ru: 'Без допуска на крышу и буксировку прицепа.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '1,163 kg' }], note: { en: 'Widely celebrated as one of the purest, most playful FWD hot hatches ever built.', de: 'Gilt als einer der ehrlichsten und agilsten Frontantriebs-Sportler überhaupt.', ru: 'Считается одним из самых честных и азартных переднеприводных хот-хэтчей.' } },
        tractionDiff: { specs: [{ k: 'tractionSys', v: { en: 'FWD · Enhanced Torque Vectoring Control', de: 'FWD · Elektronische Differenzial-Nachbildung', ru: 'FWD · Электронная векторизация тяги' } }], note: { en: 'Tucks the nose cleanly into tight corners without a heavy mechanical LSD.', de: 'Zieht die Front spürbar agil in enge Kurven auch ohne mechanische Sperre.', ru: 'Уверенно вкручивает передок в повороты без механической блокировки.' } }
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: { specs: [{ k: 'discHardware', v: { en: '4× Discs (278 mm Front / 253 mm Rear)', de: '4× Scheiben (278 mm vorn / 253 mm hinten)', ru: '4× диски (278 мм перед / 253 мм зад)' } }], note: { en: 'Strong street bite; upgrade pads and DOT 4 fluid before heavy track lapping.', de: 'Starker Alltagsbiss; für Rennstrecken-Einsatz Sportbeläge und DOT 4 empfehlen.', ru: 'Хороший запас на дороге; для трека лучше поставить спорт-колодки и DOT 4.' } } },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        stPureChassis: {
          en: 'You crave analog driving thrills: Playful lift-off balance, quick steering, and Recaro seats beat far pricier rivals.',
          de: 'Du suchst puristischen Fahrspaß: Agiles Heck, direkte Lenkung und Recaro-Sitze schlagen weit teurere Gegner.',
          ru: 'Ты ценишь чистый драйв: Живая задняя ось, острый руль и кресла Recaro дарят массу эмоций.'
        },
        stDryBelt: {
          en: 'You prefer a dry timing belt over wet-belt risk: The 1.6L EcoBoost avoids the 1.0L wet-belt maintenance trap.',
          de: 'Du willst keinen Ölbad-Riemen: Der 1.6L EcoBoost nutzt einen klassischen trockenen Zahnriemen.',
          ru: 'Тебе важен сухой ремень ГРМ: В 1.6L EcoBoost нет проблем мокрого ремня, как на 1.0L.'
        },
        stStrongValue: {
          en: 'You care about strong resale value: Clean, unmodified JA8 Fiesta ST models command a cult collector floor.',
          de: 'Dir ist Werterhalt wichtig: Unverbastelte JA8 Fiesta ST sind extrem gefragt und preisstabil.',
          ru: 'Тебе важна ликвидность: Стоковые Fiesta ST JA8 пользуются культовым спросом и держат цену.'
        },
        stFirmRide: {
          en: 'You prioritize soft commuter comfort: Stiff ST dampers and 17" wheels feel harsh over broken city pavement.',
          de: 'Du willst weichen Alltagskomfort: Straffes ST-Fahrwerk und 17-Zöller sind auf schlechten Straßen hart.',
          ru: 'Ты ценишь мягкость хода: Жёсткая подвеска ST и 17" колёса ощущаются сурово на ямах.'
        },
        st3DoorOnly: {
          en: 'You need family-friendly rear access: Strictly a 3-door hatchback with tight rear seats and 0 kg towing/roof load.',
          de: 'Du brauchst echten Familien-Nutzen: Nur als 3-Türer mit engem Fond und ohne Anhänge-/Dachlast.',
          ru: 'Тебе нужна семейная практичность: Только 3-дверка с тесным вторым рядом и без прицепа.'
        },
        stTunedCaution: {
          en: 'You dislike checking modification history: Many examples were heavily tuned — demand clean coolant recall and oil proof.',
          de: 'Du willst keine Historie prüfen: Viele Exemplare wurden getunt — Kühlmittel-Rückruf und Pflege genau belegen lassen.',
          ru: 'Ты не хочешь проверять историю тюнинга: Многие машины прошиты — важно подтвердить отзывы и ТО.'
        }
      }
    },
    buyerFitGroups: {
      'fiesta-st': {
        summary: {
          en: 'Modern classic B-segment hot hatch with dry-belt 1.6L turbo punch, Recaro seats, and benchmark agility.',
          de: 'Moderner Klassiker unter den Kompaktsportlern mit trockenem 1.6L Turbo, Recaro-Sitzen und Top-Agilität.',
          ru: 'Современная классика хот-хэтчей: 1.6L турбо на сухом ремне, кресла Recaro и эталонное шасси.'
        },
        ideal: ['stPureChassis', 'stDryBelt', 'stStrongValue'],
        skip: ['stFirmRide', 'st3DoorOnly', 'stTunedCaution']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid Galvanized Shell — Check Lower Recaro Bolsters & Coolant Recall',
          strengths: ['Galvanized Cologne-built body holds up well against corrosion.'],
          watchouts: ['Inspect HVAC blend-door actuator clicking behind the dash and front wheel bearings.', 'Check front bumper lower splitter and stone chips on spirited examples.'],
          beforeYouBuy: ['Listen behind the dashboard with ignition on for clicking blend-door gears.', 'Check Recaro driver seat side bolster for worn fabric or flattened foam.']
        },
        de: {
          headline: 'Solide verzinkte Basis — Recaro-Wangen & Kühlmittel-Rückruf prüfen',
          strengths: ['In Köln gebaute verzinkte Karosserie zeigt gute Rostbeständigkeit.'],
          watchouts: ['Knackender Stellmotor der Klimaklappe hinter dem Armaturenbrett ist ein bekannter Mangel.', 'Frontsplitter und Motorhaube auf Steinschläge sowie Radlager vorn prüfen.'],
          beforeYouBuy: ['Bei Zündung ein auf regelmäßiges Klackern hinter dem Cockpit achten.', 'Einstiegswange des Fahrer-Recaro-Sitzes auf Abrieb prüfen.']
        },
        ru: {
          headline: 'Крепкий оцинкованный кузов — проверьте боковины Recaro и отзывы',
          strengths: ['Кузов кёльнской сборки хорошо сопротивляется коррозии.'],
          watchouts: ['Щёлкающий актуатор заслонки климата — типичная мелочь модели.', 'Проверьте передние ступичные подшипники и сплиттер бампера.'],
          beforeYouBuy: ['Включите зажигание и прислушайтесь к щелчкам за панелью климата.', 'Осмотрите боковину водительского кресла Recaro на износ.']
        }
      }
    },
    dossierGroups: {
      'st-chassis': ['buildQualityRust']
    },

    sharedGearboxes: {
      '6-mt-b6': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'Ford IB6 (B6) · Short-Ratio Manual', de: 'Ford IB6 (B6) · Kurz übersetzt', ru: 'Ford IB6 (B6) · Короткий ряд' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      }
    },

    engines: [
      {
        id: '1.6-ecoboost-st',
        isDefault: true,
        defaultGearboxId: '6-mt-b6',
        gearboxes: [{ id: '6-mt-b6', isDefault: true }],
        buyerFitGroup: 'fiesta-st',
        dossierGroup: 'st-chassis',
        fuelType: 'petrol',
        hp: 182,
        drivetrain: 'FWD',
        engineBadge: '1.6L EcoBoost ST • 182 HP',
        engineSubLabel: { en: '1.6L 4-Cyl Turbo (03/2013–06/2017) • 6-MT • 240 Nm', de: '1.6L 4-Zyl. Turbo (03/2013–06/2017) • 6-Gang • 240 Nm', ru: '1.6L 4-цил. Турбо (03/2013–06/2017) • 6-МКПП • 240 Н·м' },
        originalMsrp: { en: '€20,640 New', de: '20.640 € Neu', ru: '€20 640 новый' },
        estUsedPrice: '€13,200',
        perkLabel: { en: '200 HP Overboost • Dry Belt • Recaro', de: '200 PS Overboost • Trockenriemen • Recaro', ru: '200 л.с. овербуст • Сухой ремень' },
        remarkablePositives: {
          en: [
            'Benchmark hot-hatch handling with playful lift-off balance',
            'Punchy 6.9s sprint with 290 Nm transient overboost',
            'Dry timing belt avoids 1.0L EcoBoost wet-belt risk',
            'Deep factory Recaro seats hold tightly in corners',
            'Strong resale floor and massive Mountune/EU scene'
          ],
          de: [
            'Referenz-Handling mit agil-verspieltem Einlenkverhalten',
            'Spritzige 6,9 s dank 290 Nm Overboost im leichten 3-Türer',
            'Klassischer trockener Zahnriemen ohne Ölbad-Risiko',
            'Tief sitzende Recaro-Sportsitze ab Werk inklusive',
            'Hoher Werterhalt und riesige Tuning-/Fan-Szene'
          ],
          ru: [
            'Эталонная управляемость и азартный вход в поворот',
            'Резвый разгон 6,9 с с овербустом 290 Н·м',
            'Классический сухой ремень ГРМ без масляного риска',
            'Заводские глубокие кресла Recaro в базе',
            'Отличная ликвидность и развитый рынок тюнинга'
          ]
        },
        notableNegatives: {
          en: [
            'Firm ST suspension rides harsh over rough urban roads',
            '3-door only with tight rear seat and zero tow/roof rating',
            'Coolant level recall must be verified on 2013–2014 cars',
            'Clutch slave cylinder & blend-door actuator wear out',
            'Many used examples have been heavily remapped or tracked'
          ],
          de: [
            'Straffes ST-Fahrwerk reagiert hart auf schlechten Straßen',
            'Nur 3-Türer mit engem Fond und ohne Anhänge-/Dachlast',
            'Kühlmittel-Rückruf bei frühen 2013–2014ern prüfen',
            'Kupplungsnehmerzylinder & Klimaklappen-Stellmotor anfällig',
            'Viele Gebrauchtwagen sind getunt oder stark bewegt'
          ],
          ru: [
            'Жёсткая подвеска ST трясёт на разбитом асфальте',
            'Только 3-дверка с тесным рядом и без прицепа',
            'Важно проверить отзыв по системе охлаждения (2013–2014)',
            'Слабые места: выжимной цилиндр и заслонка климата',
            'Много прошитых машин и авто после трек-дней'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L EcoBoost ST (JTJA / JTJB)', de: '1.6L EcoBoost ST (JTJA / JTJB)', ru: '1.6L EcoBoost ST (JTJA / JTJB)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '0 kg',
          sprint0100: '6.9 s',
          topSpeed: '223 km/h',
          peakTorque: '240 Nm (290 Nm OB) @ 1,600 rpm',
          passingPunch: { en: 'Explosive Overboost Surge', de: 'Brachialer Overboost-Antritt', ru: 'Взрывной подхват овербуста' },
          realWorldFuel: '7.0–8.0 L/100km',
          tankRange: '42 L · ~560 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['Dry Timing Belt', 'Check Coolant Recall'], de: ['Trockener Riemen', 'Kühlmittel-Rückruf'], ru: ['Сухой ремень', 'Отзыв охлаждения'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L EcoBoost ST I4 Turbo', de: '1.6L EcoBoost ST R4 Turbo', ru: '1.6L EcoBoost ST R4 Турбо' } },
                  { k: 'engineCode', v: 'JTJA / JTJB' },
                  { k: 'displacement', v: '1,596 cc' },
                  { k: 'cylinders', v: '4 / 16V' },
                  { k: 'output', v: '134 kW / 182 PS (200 PS OB)' },
                  { k: 'fuelTiming', v: { en: 'Petrol · Dry Timing Belt', de: 'Benzin · Trockener Zahnriemen', ru: 'Бензин · Сухой ремень ГРМ' } }
                ],
                note: { en: 'Proven Sigma-based 1.6L turbo with dry timing belt. Verify Ford coolant-level sensor recall (2013–2014) and avoid cheap tunes.', de: 'Robuster 1.6L Turbo auf Sigma-Basis mit trockenem Zahnriemen. Ford-Rückruf zur Kühlmittelstand-Überwachung (2013–2014) prüfen.', ru: 'Надёжный турбомотор 1.6L на сухом ремне ГРМ. Важно проверить отзыв Ford по датчику охлаждающей жидкости (2013–2014).' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Robust Dry-Belt 1.6L EcoBoost — Verify Coolant Recall & Stock Tune',
                strengths: ['Dry timing belt avoids the costly wet-belt issues of smaller 1.0L engines.', 'Handles spirited driving and reputable Stage 1/Mountune kits reliably.'],
                watchouts: ['Early 2013–2014 cars needed a Ford coolant-level sensor recall to prevent head cracking.', 'Clutch slave cylinder and rear motor mount (RMM) wear quickly under hard launches.'],
                beforeYouBuy: ['Confirm Ford coolant-level sensor recall completion and clean expansion tank.', 'Check clutch pedal feel and engagement consistency for slave-cylinder leaks.', 'Verify whether the ECU is factory stock or has documented Mountune/specialist history.'],
                highMileage: [
                  { tier: 'yellow', km: '45,000 km', action: 'Iridium spark plugs & 5W-20 / 5W-30 full-synthetic oil', cost: '€210–€310', ifIgnored: 'Misfires under high boost', damageCost: '€550–€1,200' },
                  { tier: 'yellow', km: '75,000 km', action: 'Rear motor mount (RMM) & coolant hoses check', cost: '€160–€290', ifIgnored: 'Wheel hop & coolant seepage', damageCost: '€650–€1,900' },
                  { tier: 'orange', km: '100,000 km', action: 'Blend-door actuator & front wheel bearings check', cost: '€240–€460', ifIgnored: 'HVAC clicking & bearing hum', damageCost: '€650–€1,100' },
                  { tier: 'orange', km: '125,000 km', action: 'Dry timing belt kit, tensioner & water pump (8–10 yrs)', cost: '€650–€920', ifIgnored: 'Snapped belt destroys engine', damageCost: '€3,400–€5,200' },
                  { tier: 'red', km: '160,000 km', action: 'Clutch, DMF & internal slave cylinder overhaul', cost: '€1,100–€1,650', ifIgnored: 'Soft pedal & loss of shifting', damageCost: '€1,800–€2,600' },
                  { tier: 'red', km: '200,000 km', action: 'Intake valve walnut blast & turbo wastegate check', cost: '€680–€1,150', ifIgnored: 'Carbon misfires & boost fault', damageCost: '€1,900–€3,200' }
                ]
              },
              de: {
                headline: 'Robuster 1.6L EcoBoost — Rückruf & Serienzustand genau prüfen',
                strengths: ['Trockener Zahnriemen ohne die teuren Ölbad-Probleme der 1.0L-Motoren.', 'Verträgt zügige Fahrweise und seriöse Mountune-/Stage-1-Umbauten gut.'],
                watchouts: ['Frühe 2013–2014er brauchten den Ford-Rückruf zur Kühlmittelstand-Überwachung.', 'Innenliegender Kupplungsnehmerzylinder und Drehmomentstütze verschleißen gern.'],
                beforeYouBuy: ['Ford-Kühlmittel-Rückruf und dichten Ausgleichsbehälter bestätigen lassen.', 'Kupplungspedal auf gleichmäßigen Druckpunkt und Lecks prüfen.', 'Nachfragen, ob die Software serienmäßig oder sauber dokumentiert ist.'],
                highMileage: [
                  { tier: 'yellow', km: '45.000 km', action: 'Iridium-Kerzen & kurzes Vollsynthetik-Ölintervall', cost: '€210–€310', ifIgnored: 'Zündaussetzer unter Ladedruck', damageCost: '€550–€1.200' },
                  { tier: 'yellow', km: '75.000 km', action: 'Drehmomentstütze (RMM) & Kühlschläuche prüfen', cost: '€160–€290', ifIgnored: 'Wheel-Hop & Kühlwasserverlust', damageCost: '€650–€1.900' },
                  { tier: 'orange', km: '100.000 km', action: 'Klimaklappen-Stellmotor & Radlager vorn prüfen', cost: '€240–€460', ifIgnored: 'Klackern & Radlagergeräusche', damageCost: '€650–€1.100' },
                  { tier: 'orange', km: '125.000 km', action: 'Trockener Zahnriemen, Spannrolle & Wasserpumpe', cost: '€650–€920', ifIgnored: 'Riemenriss zerstört Motor', damageCost: '€3.400–€5.200' },
                  { tier: 'red', km: '160.000 km', action: 'Kupplung, ZMS & innenliegender Nehmerzylinder', cost: '€1.100–€1.650', ifIgnored: 'Weiches Pedal & Schaltverlust', damageCost: '€1.800–€2.600' },
                  { tier: 'red', km: '200.000 km', action: 'Einlassventil-Reinigung & Turbo-Wastegate', cost: '€680–€1.150', ifIgnored: 'Verkokung & Ladedruckfehler', damageCost: '€1.900–€3.200' }
                ]
              },
              ru: {
                headline: 'Надёжный 1.6L EcoBoost — проверьте отзыв охлаждения и сток',
                strengths: ['Сухой ремень ГРМ избавляет от проблем мокрого ремня 1.0L.', 'Хорошо держит активную езду и грамотный Stage 1 / Mountune.'],
                watchouts: ['Ранние авто 2013–2014 гг. подпадали под отзыв по датчику антифриза.', 'Выжимной цилиндр и задняя опора двигателя (RMM) требуют внимания.'],
                beforeYouBuy: ['Проверьте выполнение отзыва по системе охлаждения и бачок антифриза.', 'Оцените чёткость педали сцепления на утечки цилиндра.', 'Уточните, заводская ли прошивка или есть документы на тюнинг.'],
                highMileage: [
                  { tier: 'yellow', km: '45 000 км', action: 'Иридиевые свечи и сокращённое ТО по маслу', cost: '€210–€310', ifIgnored: 'Пропуски под наддувом', damageCost: '€550–€1 200' },
                  { tier: 'yellow', km: '75 000 км', action: 'Задняя опора (RMM) и патрубки охлаждения', cost: '€160–€290', ifIgnored: 'Вибрации и утечки антифриза', damageCost: '€650–€1 900' },
                  { tier: 'orange', km: '100 000 км', action: 'Актуатор климата и передние ступицы', cost: '€240–€460', ifIgnored: 'Щелчки и гул подшипников', damageCost: '€650–€1 100' },
                  { tier: 'orange', km: '125 000 км', action: 'Комплект сухого ремня ГРМ и помпа', cost: '€650–€920', ifIgnored: 'Обрыв ремня и капремонт', damageCost: '€3 400–€5 200' },
                  { tier: 'red', km: '160 000 км', action: 'Сцепление, ДММ и выжимной цилиндр', cost: '€1 100–€1 650', ifIgnored: 'Провал педали сцепления', damageCost: '€1 800–€2 600' },
                  { tier: 'red', km: '200 000 км', action: 'Чистка впускных клапанов и вестгейт турбины', cost: '€680–€1 150', ifIgnored: 'Нагар и ошибки наддува', damageCost: '€1 900–€3 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.9, badges: { en: ['Crisp 6-MT B6', 'Check Slave Cyl.'], de: ['Knackige 6-Gang', 'Nehmerzylinder'], ru: ['Чёткая 6-МКПП', 'Выжимной цил.'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Galvanized Shell', 'Recaro Bolsters'], de: ['Verzinkte Basis', 'Recaro-Wangen'], ru: ['Оцинкованный кузов', 'Боковины Recaro'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Solid Bus', 'HVAC Actuator'], de: ['Stabiles Bordnetz', 'Klappenmotor'], ru: ['Надёжная сеть', 'Актуатор климата'] } },
          rideNoiseComfort: { score: 5.0, badges: { en: ['Firm ST Ride', 'Sport Symposer'], de: ['Straff & hart', 'Sound-Symposer'], ru: ['Жёсткий ход', 'Симпозер'] } },
          interiorQualityFeatures: { score: 7.2, badges: { en: ['Recaro Buckets', 'ST Wheel'], de: ['Recaro-Sitze', 'ST-Lenkrad'], ru: ['Кресла Recaro', 'Руль ST'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.2 m Circle', '3-Door Glass'], de: ['11,2 m Wendekreis', '3-Türer-Sicht'], ru: ['Разворот 11,2 м', '3-дверка'] } },
          safetyProtection: { score: 7.7, badges: { en: ['5★ Euro NCAP', '3-Stage ESP'], de: ['5★ Euro NCAP', '3-Stufen-ESP'], ru: ['5★ Euro NCAP', '3-режим. ESP'] } },
          passengerSpaceErgonomics: { score: 5.2, badges: { en: ['3-Door Only', 'Tight Rear Knee'], de: ['Nur 3-Türer', 'Knapper Fond'], ru: ['Только 3-дверка', 'Тесный ряд'] } },
          interiorBootSpace: { score: 5.3, badges: { en: ['290 L Boot', '974 L Folded'], de: ['290 L Kofferraum', '974 L geklappt'], ru: ['Багажник 290 л', '974 л слож.'] } },
          payloadTowing: { score: 2.3, badges: { en: ['410 kg Payload', '0 kg Towing'], de: ['410 kg Zuladung', '0 kg Anhängelast'], ru: ['410 кг нагр.', 'Без прицепа'] } },
          accelerationOvertaking: { score: 8.4, badges: { en: ['6.9s 0–100', '223 km/h Top'], de: ['6,9s 0–100', '223 km/h Spitze'], ru: ['6,9с до 100', '223 км/ч'] } },
          midRangeTorquePassing: { score: 6.6, badges: { en: ['240 Nm (290 OB)', 'Instant Punch'], de: ['240 Nm (290 OB)', 'Sofortiger Schub'], ru: ['240 Н·м (290 OB)', 'Мгновенная тяга'] } },
          handlingAgility: { score: 9.4, badges: { en: ['Benchmark FWD', '1,163 kg Light'], de: ['Referenz-Agilität', '1.163 kg leicht'], ru: ['Эталон FWD', 'Вес 1 163 кг'] } },
          brakingPerformance: { score: 8.7, badges: { en: ['~34.5 m Stop', '4× Discs'], de: ['~34,5 m Bremsweg', '4× Scheibe'], ru: ['~34,5 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 6.1, badges: { en: ['7.0–8.0 L/100km', '42 L · ~560 km'], de: ['7,0–8,0 L/100km', '42 L · ~560 km'], ru: ['7,0–8,0 л/100 км', '42 л · ~560 км'] } },
          taxInsuranceNorm: { score: 6.6, badges: { en: ['Euro 5/6 · 1.6L', 'Hot-Hatch Ins.'], de: ['Euro 5/6 · 1.6L', 'Sport-Einstufung'], ru: ['Euro 5/6 · 1.6L', 'Спорт-страховка'] } },
          maintenanceRepairCosts: {
            score: 7.2,
            badges: { en: ['€650–920 Belt', 'Affordable ST'], de: ['650–920 € Riemen', 'Fairer Sportler'], ru: ['Ремень €650–920', 'Доступный ST'] },
            repairGuide: {
              routine: [
                { when: { en: '125,000–160,000 km / 8–10 yrs', de: '125.000–160.000 km / 8–10 Jahre', ru: '125–160 тыс. км / 8–10 лет' }, action: { en: 'Dry timing belt kit, tensioner & water pump', de: 'Trockener Zahnriemen, Spannrolle & Wasserpumpe', ru: 'Комплект сухого ремня ГРМ, ролик и помпа' }, cost: '€650–€920' },
                { when: { en: '45,000 km / 3 yrs', de: '45.000 km / 3 Jahre', ru: '45 000 км / 3 года' }, action: { en: 'Iridium spark plugs & DOT 4 brake fluid', de: 'Iridium-Zündkerzen & DOT-4-Bremsflüssigkeit', ru: 'Иридиевые свечи и тормозная жидкость DOT 4' }, cost: '€210–€320' }
              ],
              critical: [
                { when: { en: '2013–2014 builds', de: 'Baujahr 2013–2014', ru: 'Выпуск 2013–2014' }, action: { en: 'Coolant-level sensor recall & expansion tank cracking', de: 'Kühlmittelstand-Rückruf & rissiger Ausgleichsbehälter', ru: 'Отзыв по датчику антифриза и трещины бачка' }, cost: '€180–€380', risk: { en: 'Overheating cracks cylinder head', de: 'Überhitzung reißt Zylinderkopf', ru: 'Перегрев и трещина ГБЦ' }, damage: '€3,400–€5,200' },
                { when: { en: '90,000–160,000 km', de: '90.000–160.000 km', ru: '90–160 тыс. км' }, action: { en: 'Clutch slave cylinder leak inside IB6 bellhousing', de: 'Leckender Kupplungsnehmerzylinder im Getriebe', ru: 'Течь выжимного цилиндра сцепления внутри КПП' }, cost: '€850–€1,450', risk: { en: 'Complete loss of gear engagement', de: 'Totalausfall der Kupplung', ru: 'Полная потеря выжима сцепления' }, damage: '€1,500–€2,200' }
              ]
            }
          },
          depreciationResale: { score: 9.3, badges: { en: ['Cult Classic', 'Strong Floor'], de: ['Kult-Status', 'Sehr wertstabil'], ru: ['Культовый статус', 'Отличный спрос'] } }
        }
      },
      {
        id: '1.6-ecoboost-st200',
        defaultGearboxId: '6-mt-b6',
        gearboxes: [{ id: '6-mt-b6', isDefault: true }],
        buyerFitGroup: 'fiesta-st',
        dossierGroup: 'st-chassis',
        fuelType: 'petrol',
        hp: 200,
        drivetrain: 'FWD',
        engineBadge: '1.6L EcoBoost ST200 • 200 HP',
        engineSubLabel: { en: '1.6L 4-Cyl Turbo (06/2016–06/2017) • 6-MT • 290 Nm', de: '1.6L 4-Zyl. Turbo (06/2016–06/2017) • 6-Gang • 290 Nm', ru: '1.6L 4-цил. Турбо (06/2016–06/2017) • 6-МКПП • 290 Н·м' },
        originalMsrp: { en: '€24,640 New', de: '24.640 € Neu', ru: '€24 640 новый' },
        estUsedPrice: '€16,800',
        perkLabel: { en: 'Limited Run • Short Final Drive • Storm Grey', de: 'Sondermodell • Kurze Achse • Storm Grey', ru: 'Лимитка • Короткая пара • Storm Grey' },
        remarkablePositives: {
          en: [
            'Factory 200 HP / 215 HP overboost & 320 Nm surge',
            'Shorter 4.06:1 final drive boosts in-gear punch sharply',
            'Refined damper & steering calibration for late run-out',
            'Exclusive Storm Grey paint & partial-leather Recaros',
            'Limited production drives collector-grade resale value'
          ],
          de: [
            'Ab Werk 200 PS (215 PS Overboost) und 320 Nm',
            'Kürzere 4,06:1-Achsübersetzung für bissigeren Durchzug',
            'Nachgeschärfte Dämpfer- und Lenkungsabstimmung',
            'Exklusives Storm Grey & Teil-Leder-Recaros mit Silbernaht',
            'Limitierte Auflage sorgt für herausragenden Werterhalt'
          ],
          ru: [
            'Заводские 200 л.с. (215 овербуст) и 320 Н·м',
            'Короткая главная пара 4.06:1 для яркого ускорения',
            'Доработанные амортизаторы и рейка финальной серии',
            'Эксклюзивный цвет Storm Grey и кресла Recaro',
            'Ограниченный тираж держит коллекционную цену'
          ]
        },
        notableNegatives: {
          en: [
            'Noticeable €3,000–€4,000 used premium over regular ST',
            'Shorter gearing raises motorway revs slightly at 130 km/h',
            'Firm ST200 suspension rides uncompromising on rough roads',
            '3-door only with tight rear seat and zero tow/roof rating',
            'Rare Storm Grey paint requires careful bodyshop matching'
          ],
          de: [
            'Spürbarer Aufpreis von 3.000–4.000 € zum normalen ST',
            'Kürzere Übersetzung hebt Autobahndrehzahl leicht an',
            'Straffes Fahrwerk auf schlechten Stadtstraßen kompromisslos',
            'Nur 3-Türer mit engem Fond und ohne Anhänge-/Dachlast',
            'Seltener Storm-Grey-Lack ist bei Nachlackierung anspruchsvoll'
          ],
          ru: [
            'Заметная переплата €3 000–4 000 к обычному ST',
            'Короткая пара повышает обороты на трассе',
            'Жёсткая подвеска на плохом асфальте',
            'Только 3-дверка с тесным рядом и без прицепа',
            'Редкий цвет Storm Grey сложнее подбирать при ремонте'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L EcoBoost ST200 (JTJC)', de: '1.6L EcoBoost ST200 (JTJC)', ru: '1.6L EcoBoost ST200 (JTJC)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '0 kg',
          sprint0100: '6.7 s',
          topSpeed: '230 km/h',
          peakTorque: '290 Nm (320 Nm OB) @ 1,600 rpm',
          passingPunch: { en: 'Relentless Short-Gearing Punch', de: 'Bissiger Durchzug dank kurzer Achse', ru: 'Злой подхват короткой пары' },
          realWorldFuel: '7.2–8.2 L/100km',
          tankRange: '42 L · ~545 km',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.5,
            badges: { en: ['Dry Timing Belt', 'Euro 6 Late Spec'], de: ['Trockener Riemen', 'Späte Euro-6-Serie'], ru: ['Сухой ремень', 'Финал Euro 6'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L EcoBoost ST200 I4 Turbo', de: '1.6L EcoBoost ST200 R4 Turbo', ru: '1.6L EcoBoost ST200 R4 Турбо' } },
                  { k: 'engineCode', v: 'JTJC' },
                  { k: 'displacement', v: '1,596 cc' },
                  { k: 'cylinders', v: '4 / 16V' },
                  { k: 'output', v: '147 kW / 200 PS (215 PS OB)' },
                  { k: 'fuelTiming', v: { en: 'Petrol · Dry Timing Belt', de: 'Benzin · Trockener Zahnriemen', ru: 'Бензин · Сухой ремень ГРМ' } }
                ],
                note: { en: 'Final-year run-out edition featuring factory-revised cooling, shorter 4.06:1 final drive, and 200 HP / 215 HP overboost.', de: 'Letztes Modelljahr mit verbesserter Kühlung, kürzerer 4,06:1-Achsübersetzung und 200 PS (215 PS Overboost).', ru: 'Финальная спецверсия с доработанным охлаждением, короткой парой 4.06:1 и 200 л.с. (215 в овербусте).' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Collector ST200 — Factory Upgraded Run-Out 1.6L EcoBoost',
                strengths: ['Later Euro 6 production benefits from revised cooling hoses and final suspension tweaks.', 'Dry timing belt keeps maintenance straightforward.'],
                watchouts: ['Clutch slave cylinder and rear motor mount wear remain the same as regular ST.', 'Higher collector pricing makes verifying stock unmolested status essential.'],
                beforeYouBuy: ['Confirm original Storm Grey paint code and ST200 build authenticity.', 'Check clutch pedal feel for slave-cylinder seepage.', 'Inspect dry timing belt age — even low-mileage cars hit the 8–10 year mark.'],
                highMileage: [
                  { tier: 'yellow', km: '45,000 km', action: 'Iridium spark plugs & full-synthetic oil service', cost: '€210–€310', ifIgnored: 'Misfires under high boost', damageCost: '€550–€1,200' },
                  { tier: 'yellow', km: '75,000 km', action: 'Rear motor mount (RMM) & coolant hoses check', cost: '€160–€290', ifIgnored: 'Wheel hop & seepage', damageCost: '€650–€1,900' },
                  { tier: 'orange', km: '100,000 km', action: 'Blend-door actuator & wheel bearings check', cost: '€240–€460', ifIgnored: 'HVAC clicking & hum', damageCost: '€650–€1,100' },
                  { tier: 'orange', km: '125,000 km', action: 'Dry timing belt kit, tensioner & water pump (8–10 yrs)', cost: '€650–€920', ifIgnored: 'Snapped belt destroys engine', damageCost: '€3,400–€5,200' },
                  { tier: 'red', km: '160,000 km', action: 'Clutch, DMF & internal slave cylinder overhaul', cost: '€1,100–€1,650', ifIgnored: 'Loss of shifting', damageCost: '€1,800–€2,600' },
                  { tier: 'red', km: '200,000 km', action: 'Intake valve walnut blast & turbo wastegate check', cost: '€680–€1,150', ifIgnored: 'Carbon misfires & boost fault', damageCost: '€1,900–€3,200' }
                ]
              },
              de: {
                headline: 'Sammler-ST200 — werkseitig veredelter 1.6L EcoBoost',
                strengths: ['Spätes Euro-6-Baujahr profitiert von überarbeiteten Leitungen und Dämpfern.', 'Trockener Zahnriemen sorgt für kalkulierbare Wartung.'],
                watchouts: ['Kupplungsnehmerzylinder und Drehmomentstütze identisch zum normalen ST.', 'Beim Sammlerpreis unbedingt auf unverbastelten Originalzustand achten.'],
                beforeYouBuy: ['Originalen Storm-Grey-Lack und ST200-Echtheit bestätigen.', 'Kupplungspedal auf gleichmäßigen Druckpunkt prüfen.', 'Alter des Zahnriemens prüfen — auch Wenigfahrer erreichen 8–10 Jahre.'],
                highMileage: [
                  { tier: 'yellow', km: '45.000 km', action: 'Iridium-Kerzen & Vollsynthetik-Ölservice', cost: '€210–€310', ifIgnored: 'Zündaussetzer unter Ladedruck', damageCost: '€550–€1.200' },
                  { tier: 'yellow', km: '75.000 km', action: 'Drehmomentstütze (RMM) & Kühlschläuche prüfen', cost: '€160–€290', ifIgnored: 'Wheel-Hop & Verlust', damageCost: '€650–€1.900' },
                  { tier: 'orange', km: '100.000 km', action: 'Klimaklappen-Stellmotor & Radlager vorn prüfen', cost: '€240–€460', ifIgnored: 'Klackern & Radlager-Brummen', damageCost: '€650–€1.100' },
                  { tier: 'orange', km: '125.000 km', action: 'Trockener Zahnriemen, Spannrolle & Wasserpumpe', cost: '€650–€920', ifIgnored: 'Riemenriss zerstört Motor', damageCost: '€3.400–€5.200' },
                  { tier: 'red', km: '160.000 km', action: 'Kupplung, ZMS & innenliegender Nehmerzylinder', cost: '€1.100–€1.650', ifIgnored: 'Schaltverlust', damageCost: '€1.800–€2.600' },
                  { tier: 'red', km: '200.000 km', action: 'Einlassventil-Reinigung & Turbo-Wastegate', cost: '€680–€1.150', ifIgnored: 'Verkokung & Ladedruckfehler', damageCost: '€1.900–€3.200' }
                ]
              },
              ru: {
                headline: 'Коллекционный ST200 — заводская финальная серия 1.6L EcoBoost',
                strengths: ['Поздний выпуск Euro 6 получил улучшенные магистрали и настройку шасси.', 'Сухой ремень ГРМ сохраняет простое обслуживание.'],
                watchouts: ['Выжимной цилиндр и опора двигателя требуют того же контроля.', 'Из-за высокой цены критичен стоковый вид и чистая история.'],
                beforeYouBuy: ['Проверьте заводской код Storm Grey и оригинальность ST200.', 'Оцените педаль сцепления на утечку цилиндра.', 'Проверьте возраст ремня ГРМ — даже малые пробеги подходят к 8–10 годам.'],
                highMileage: [
                  { tier: 'yellow', km: '45 000 км', action: 'Иридиевые свечи и синтетическое масло', cost: '€210–€310', ifIgnored: 'Пропуски под наддувом', damageCost: '€550–€1 200' },
                  { tier: 'yellow', km: '75 000 км', action: 'Задняя опора (RMM) и патрубки охлаждения', cost: '€160–€290', ifIgnored: 'Вибрации и утечки', damageCost: '€650–€1 900' },
                  { tier: 'orange', km: '100 000 км', action: 'Актуатор климата и ступицы', cost: '€240–€460', ifIgnored: 'Щелчки и гул', damageCost: '€650–€1 100' },
                  { tier: 'orange', km: '125 000 км', action: 'Комплект сухого ремня ГРМ и помпа', cost: '€650–€920', ifIgnored: 'Обрыв ремня', damageCost: '€3 400–€5 200' },
                  { tier: 'red', km: '160 000 км', action: 'Сцепление, ДММ и выжимной цилиндр', cost: '€1 100–€1 650', ifIgnored: 'Провал педали', damageCost: '€1 800–€2 600' },
                  { tier: 'red', km: '200 000 км', action: 'Чистка впускных клапанов и вестгейт', cost: '€680–€1 150', ifIgnored: 'Нагар и ошибки', damageCost: '€1 900–€3 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['Short 4.06:1', '6-MT B6'], de: ['Kurze 4,06:1', '6-Gang B6'], ru: ['Пара 4.06:1', '6-МКПП B6'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Storm Grey Paint'], de: ['Verzinkte Basis', 'Storm Grey Lack'], ru: ['Оцинкованный кузов', 'Storm Grey'] } },
          electronicsReliability: { score: 7.6, badges: { en: ['Late Euro 6 Bus', 'HVAC Actuator'], de: ['Spätes Bordnetz', 'Klappenmotor'], ru: ['Свежая сеть', 'Актуатор климата'] } },
          rideNoiseComfort: { score: 4.8, badges: { en: ['Stiffer ST200', 'Shorter Ratios'], de: ['Straffer ST200', 'Höhere Drehzahl'], ru: ['Жёстче ST200', 'Выше обороты'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Silver-Stitch Recaro', 'ST200 Plaque'], de: ['Recaro Silbernaht', 'ST200-Plakette'], ru: ['Recaro спецсерия', 'Шильд ST200'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['11.2 m Circle', '3-Door Glass'], de: ['11,2 m Wendekreis', '3-Türer-Sicht'], ru: ['Разворот 11,2 м', '3-дверка'] } },
          safetyProtection: { score: 7.7, badges: { en: ['5★ Euro NCAP', '3-Stage ESP'], de: ['5★ Euro NCAP', '3-Stufen-ESP'], ru: ['5★ Euro NCAP', '3-режим. ESP'] } },
          passengerSpaceErgonomics: { score: 5.2, badges: { en: ['3-Door Only', 'Tight Rear Knee'], de: ['Nur 3-Türer', 'Knapper Fond'], ru: ['Только 3-дверка', 'Тесный ряд'] } },
          interiorBootSpace: { score: 5.3, badges: { en: ['290 L Boot', '974 L Folded'], de: ['290 L Kofferraum', '974 L geklappt'], ru: ['Багажник 290 л', '974 л слож.'] } },
          payloadTowing: { score: 2.3, badges: { en: ['410 kg Payload', '0 kg Towing'], de: ['410 kg Zuladung', '0 kg Anhängelast'], ru: ['410 кг нагр.', 'Без прицепа'] } },
          accelerationOvertaking: { score: 8.6, badges: { en: ['6.7s 0–100', '230 km/h Top'], de: ['6,7s 0–100', '230 km/h Spitze'], ru: ['6,7с до 100', '230 км/ч'] } },
          midRangeTorquePassing: { score: 7.4, badges: { en: ['290 Nm (320 OB)', '4.06:1 Punch'], de: ['290 Nm (320 OB)', '4,06:1 Schub'], ru: ['290 Н·м (320 OB)', 'Пара 4.06:1'] } },
          handlingAgility: { score: 9.6, badges: { en: ['ST200 Dampers', 'Sharpest FWD'], de: ['ST200-Dämpfer', 'Schärfster FWD'], ru: ['Стойки ST200', 'Острейший FWD'] } },
          brakingPerformance: { score: 8.7, badges: { en: ['~34.2 m Stop', '4× Discs'], de: ['~34,2 m Bremsweg', '4× Scheibe'], ru: ['~34,2 м стоп', '4× Диски'] } },
          efficiencyFuel: { score: 5.9, badges: { en: ['7.2–8.2 L/100km', '42 L · ~545 km'], de: ['7,2–8,2 L/100km', '42 L · ~545 km'], ru: ['7,2–8,2 л/100 км', '42 л · ~545 км'] } },
          taxInsuranceNorm: { score: 6.5, badges: { en: ['Euro 6 · 1.6L', 'Hot-Hatch Ins.'], de: ['Euro 6 · 1.6L', 'Sport-Einstufung'], ru: ['Euro 6 · 1.6L', 'Спорт-страховка'] } },
          maintenanceRepairCosts: {
            score: 7.3,
            badges: { en: ['€650–920 Belt', 'Rare Trim Parts'], de: ['650–920 € Riemen', 'Seltene Teile'], ru: ['Ремень €650–920', 'Редкие детали'] },
            repairGuide: {
              routine: [
                { when: { en: '125,000–160,000 km / 8–10 yrs', de: '125.000–160.000 km / 8–10 Jahre', ru: '125–160 тыс. км / 8–10 лет' }, action: { en: 'Dry timing belt kit, tensioner & water pump', de: 'Trockener Zahnriemen, Spannrolle & Wasserpumpe', ru: 'Комплект сухого ремня ГРМ, ролик и помпа' }, cost: '€650–€920' }
              ],
              critical: [
                { when: { en: '90,000–160,000 km', de: '90.000–160.000 km', ru: '90–160 тыс. км' }, action: { en: 'Clutch slave cylinder leak inside IB6 bellhousing', de: 'Leckender Kupplungsnehmerzylinder im Getriebe', ru: 'Течь выжимного цилиндра сцепления' }, cost: '€850–€1,450', risk: { en: 'Complete loss of gear engagement', de: 'Totalausfall der Kupplung', ru: 'Полная потеря выжима сцепления' }, damage: '€1,500–€2,200' }
              ]
            }
          },
          depreciationResale: { score: 9.3, badges: { en: ['Limited Run', 'Collector Floor'], de: ['Limitiert', 'Sammler-Wert'], ru: ['Лимитированный', 'Рост ценности'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Spirit Blue', code: 'OEM-SB', hex: '#0d56a6', glow: 'rgba(13, 86, 166, 0.24)', isDefault: true },
    { name: 'Frozen White', code: 'OEM-FW', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.16)' },
    { name: 'Race Red', code: 'OEM-RR', hex: '#c01c28', glow: 'rgba(192, 28, 40, 0.22)' },
    { name: 'Molten Orange Metallic', code: 'OEM-MO', hex: '#d44c1c', glow: 'rgba(212, 76, 28, 0.24)' },
    { name: 'Panther Black Metallic', code: 'OEM-PB', hex: '#191c22', glow: 'rgba(55, 65, 81, 0.20)' },
    { name: 'Storm Grey (ST200)', code: 'OEM-SG', hex: '#6c757d', glow: 'rgba(108, 117, 125, 0.22)' }
  ],
  engineDates: {
    '1.6-ecoboost-st': '03/2013–06/2017',
    '1.6-ecoboost-st200': '06/2016–06/2017'
  },
  inDepth: {
    defaultEngineId: '1.6-ecoboost-st',
    defaultGroupKey: 'fiesta-st',
    verdict: {
      en: 'The **Ford Fiesta ST (JA8)** is widely regarded as the **defining B-segment hot hatch** of the 2010s. Built in Cologne with a stiffened chassis, quick steering, and Recaro seats, it delivers more steering feel and cornering playfulness than far pricier rivals — while using a **dry-belt 1.6L EcoBoost** free of wet-belt risks.\n\nIts compromises are honest: a **firm ride**, strictly **3-door access**, and zero towing or roof-load ratings. Always verify the **2013–2014 coolant-level sensor recall**, listen for a clicking HVAC blend-door actuator, and insist on clean unmodified history. Collectors looking for the ultimate factory spec should hunt down the **limited ST200** in Storm Grey.',
      de: 'Der **Ford Fiesta ST (JA8)** gilt als der **prägende Kompaktsportler** der 2010er-Jahre. In Köln abgestimmt mit straffem Fahrwerk, direkter Lenkung und Recaro-Sitzen liefert er mehr Fahrspaß als weit teurere Konkurrenten — angetrieben vom robusten **1.6L EcoBoost mit trockenem Zahnriemen**.\n\nDie Kompromisse sind ehrlich: ein **hartes Sportfahrwerk**, nur **3 Türen** sowie keine Anhänge- oder Dachlast. Prüfe beim Kauf zwingend den **Kühlmittel-Rückruf (2013–2014)**, den Klimaklappen-Stellmotor und eine möglichst originale Historie. Sammler greifen zum **limitierten ST200** in Storm Grey mit kürzerer Achsübersetzung.',
      ru: '**Ford Fiesta ST (JA8)** заслуженно считается **эталонным хот-хэтчем B-класса** 2010-х годов. Собранный в Кёльне с жёстким шасси, острым рулём и креслами Recaro, он дарит больше эмоций, чем куда более дорогие соперники, а **1.6L EcoBoost с сухим ремнём ГРМ** избавлен от проблем мокрого ремня.\n\nКомпромиссы честные: **жёсткая подвеска**, только **3 двери** и отсутствие допуска на прицеп. При покупке обязательно проверьте **отзыв по охлаждению (2013–2014)**, заслонку климата и отсутствие кустарного тюнинга. Коллекционерам стоит искать **лимитированный ST200** в цвете Storm Grey.'
    },
    engineCosts: {
      '1.6-ecoboost-st': { group: 'fiesta-st', avgFuelL100: 7.5, fuelPrice: 1.82, tax: 122, ins: 840, service: 380 },
      '1.6-ecoboost-st200': { group: 'fiesta-st', avgFuelL100: 7.7, fuelPrice: 1.82, tax: 128, ins: 890, service: 410 }
    },
    groups: {
      'fiesta-st': {
        stats: {
          en: [
            { source: 'Driver Acclaim', value: 'Hot-Hatch Icon', note: 'Multiple European Performance Car of the Year wins.' },
            { source: 'Engine Health', value: 'Dry Belt 1.6L', note: 'No wet-belt trap; check 2013–2014 coolant recall.' },
            { source: 'Used Market', value: 'Strong Floor', note: 'Clean stock ST and ST200 cars hold cult value.' }
          ],
          de: [
            { source: 'Fachpresse', value: 'Hot-Hatch-Ikone', note: 'Mehrfacher Testsieger für puristischen Fahrspaß.' },
            { source: 'Motor-Technik', value: 'Trockener Riemen', note: 'Kein Ölbad-Risiko; Rückruf 2013–2014 prüfen.' },
            { source: 'Gebrauchtmarkt', value: 'Hoher Werterhalt', note: 'Originale ST und ST200 extrem preisstabil.' }
          ],
          ru: [
            { source: 'Пресса', value: 'Икона класса', note: 'Многократный победитель тестов на драйв.' },
            { source: 'Техника', value: 'Сухой ремень 1.6', note: 'Без риска мокрого ремня; проверить отзыв.' },
            { source: 'Рынок', value: 'Высокий спрос', note: 'Стоковые ST и ST200 отлично держат цену.' }
          ]
        },
        extendedChecks: {
          en: ['Verify Ford coolant-level sensor recall on 2013–2014 builds.', 'Listen behind dashboard for clicking HVAC blend-door actuator.', 'Inspect Recaro driver seat side bolster and check for prior remap/exhaust mods.'],
          de: ['Kühlmittelstand-Rückruf bei Baujahren 2013–2014 prüfen.', 'Auf Klackern des Klimaklappen-Stellmotors hinter dem Cockpit achten.', 'Recaro-Einstiegswangen und Spuren früherer Umbauten genau prüfen.'],
          ru: ['Проверьте отзыв по датчику охлаждающей жидкости (2013–2014).', 'Прислушайтесь к щелчкам актуатора заслонки климата.', 'Осмотрите боковины Recaro и проверьте следы тюнинга.']
        },
        savingsNote: {
          en: 'Low kerb weight keeps tyres, brakes, and fuel surprisingly affordable compared with heavier 2.0L hot hatches.',
          de: 'Das geringe Gewicht hält Reifen-, Bremsen- und Spritkosten deutlich niedriger als bei 2.0L-Kompaktsportlern.',
          ru: 'Малый вес заметно экономит на шинах, тормозах и топливе по сравнению с тяжёлыми 2.0L хот-хэтчами.'
        },
        market: {
          supplyDemand: { en: 'Moderate supply; unmodified examples sell rapidly to enthusiasts.', de: 'Überschaubares Angebot; originale Exemplare sind unter Kennern rasch vergriffen.', ru: 'Умеренный выбор; стоковые экземпляры быстро выкупают энтузиасты.' },
          sweetSpot: { en: '2015–2017 ST with Leder-Sport-Paket & full history (€13,000–€15,500).', de: '2015–2017er ST mit Leder-Sport-Paket und Historie (13.000–15.500 €).', ru: '2015–2017 ST с пакетом Recaro и историей (€13 000–15 500).' },
          outlook3to5yr: { en: 'Classic floor firmly set (€11,500–€14,500 ST; €15,500–€19,000 ST200).', de: 'Starker Klassiker-Boden (11.500–14.500 € ST; 15.500–19.000 € ST200).', ru: 'Сформировавшийся коллекционный уровень (€11 500–14 500 ST; €15 500–19 000 ST200).' }
        },
        watchoutExtra: {
          en: ['Check wheel arches, sill trims, and clutch pedal consistency for track-day wear.', 'Verify dry timing belt age on every car approaching 8–10 years old.'],
          de: ['Radläufe, Schweller und Kupplungspedal auf Rennstrecken-Verschleiß prüfen.', 'Bei 8–10 Jahren Alter den Zahnriemenwechsel verbindlich prüfen.'],
          ru: ['Проверьте пороги, арки и сцепление на следы трек-дней.', 'У машин 8–10 лет проверяйте дату замены ремня ГРМ.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: 'Key ST / ST200 Distinctions', de: 'ST / ST200 Unterschiede', ru: 'Отличия ST и ST200' },
      trims: [
        { id: 'st-base', tierClass: 'tier-6', tier: { en: 'Core Hot Hatch', de: 'Basis-ST', ru: 'Базовый ST' }, name: 'Fiesta ST', delta: 'Base', isSweetSpot: false, summary: { en: 'All core ST hardware: 182 HP, 6-MT, cloth Recaros & 17" Rado Grey alloys.', de: 'Volle ST-Technik: 182 PS, 6-Gang, Stoff-Recaros & 17"-Rado-Grey-Alus.', ru: 'Вся техника ST: 182 л.с., 6-МКПП, тканевые Recaro и диски 17".' }, highlights: { en: ['182 HP / 290 Nm OB', 'Cloth Recaro seats', '17" Rado Grey alloys'], de: ['182 PS / 290 Nm OB', 'Stoff-Recaro-Sitze', '17"-Rado-Grey-Felgen'], ru: ['182 л.с. / 290 Н·м OB', 'Тканевые Recaro', 'Диски 17" Rado Grey'] } },
        { id: 'st-leather', tierClass: 'tier-8', tier: { en: 'Best Buy Trim', de: 'Bester Kauf-Tipp', ru: 'Оптимальный' }, name: 'ST Leder-Sport-Paket', delta: '+€1,100', isSweetSpot: true, summary: { en: 'Heated part-leather Recaros, Sony/SYNC audio, keyless start & red calipers.', de: 'Beheizbare Teil-Leder-Recaros, Sony/SYNC, Keyless & rote Bremssättel.', ru: 'Комби-кожа Recaro с подогревом, Sony/SYNC, бесключевой запуск.' }, highlights: { en: ['Heated part-leather Recaros', 'Red brake calipers & illuminated sills', 'Keyless start / Sony audio'], de: ['Beheizte Teil-Leder-Recaros', 'Rote Sättel & Einstiegsleisten', 'Keyless & Sony-Audio'], ru: ['Подогрев Recaro', 'Красные суппорты', 'Keyless и Sony-аудио'] } },
        { id: 'st200', tierClass: 'tier-10', tier: { en: 'Collector Edition', de: 'Sammlermodell', ru: 'Коллекционная' }, name: 'Fiesta ST200', delta: '+€3,600', isSweetSpot: false, summary: { en: 'Limited run-out with 200 HP, 4.06:1 short ratio, revised dampers & Storm Grey.', de: 'Limitiertes Sondermodell mit 200 PS, kurzer Achse, neuen Dämpfern & Storm Grey.', ru: 'Лимитка: 200 л.с., короткая пара, новые стойки и цвет Storm Grey.' }, highlights: { en: ['200 HP / 320 Nm OB', 'Shorter 4.06:1 final drive', 'Exclusive Storm Grey & matte alloys'], de: ['200 PS / 320 Nm OB', 'Kurze 4,06:1-Achse', 'Storm Grey & matte Felgen'], ru: ['200 л.с. / 320 Н·м OB', 'Короткая пара 4.06:1', 'Цвет Storm Grey'] } }
      ],
      matrix: [
        { feature: { en: 'Recaro Sport Seats', de: 'Recaro-Sportsitze', ru: 'Спортивные кресла Recaro' }, vals: ['std', 'std', 'std'] },
        { feature: { en: 'Heated Part-Leather Seats', de: 'Teil-Leder mit Sitzheizung', ru: 'Комби-кожа и подогрев' }, vals: ['no', 'std', 'std'] },
        { feature: { en: 'Red Brake Calipers', de: 'Rote Bremssättel', ru: 'Красные суппорты' }, vals: ['opt', 'std', 'std'] },
        { feature: { en: 'Auto Climate Control', de: 'Klimaautomatik', ru: 'Климат-контроль' }, vals: ['opt', 'std', 'std'] },
        { feature: { en: 'Shorter 4.06:1 Final Drive', de: 'Kurze 4,06:1-Achse', ru: 'Короткая пара 4.06:1' }, vals: ['no', 'no', 'std'] },
        { feature: { en: 'Exclusive Storm Grey Paint', de: 'Exklusivlack Storm Grey', ru: 'Эксклюзив Storm Grey' }, vals: ['no', 'no', 'std'] }
      ],
      interiorNotes: {
        en: ['Heated Recaro part-leather seats transform winter comfort in Germany.', 'Sound symposer tube feeds authentic induction noise without aftermarket drones.', 'Quickclear heated windscreen and Sony audio are popular optional upgrades.'],
        de: ['Beheizbare Teil-Leder-Recaros machen den ST spürbar alltagstauglicher im Winter.', 'Sound-Symposer liefert sportliches Ansauggeräusch ohne Dröhnen.', 'Beheizbare Frontscheibe und Sony-Audio sind beliebte Zusatzoptionen.'],
        ru: ['Подогрев кресел Recaro заметно повышает комфорт зимой.', 'Симпозер даёт приятный спортивный звук без гула выхлопа.', 'Обогрев лобового стекла и музыка Sony — частые полезные опции.']
      },
      cabinByPowertrain: {
        default: {
          en: 'Tightly bolstered Recaro cockpit built for fast B-roads with straightforward physical buttons.',
          de: 'Sportliches Recaro-Cockpit für schnelle Landstraßen mit klaren physischen Tasten.',
          ru: 'Спортивный кокпит с креслами Recaro и понятными физическими кнопками.'
        }
      },
      faceliftUpgrades: {
        en: ['Built exclusively on the 2013+ JA8 facelift body with black honeycomb ST grille.', 'Later 2015–2017 builds upgraded emissions to Euro 6 and revised damper compliance.', 'Final-year ST200 (2016–2017) added +10% power, +20% torque & shorter 4.06:1 gearing.'],
        de: ['Ausschließlich als 2013er-Facelift-3-Türer mit schwarzem Wabengrill gebaut.', 'Ab 2015/2016 Euro-6-Norm und feinfühligere Dämpfer-Abstimmung.', 'Finales Sondermodell ST200 (2016–2017) mit 200 PS & kurzer 4,06:1-Achse.'],
        ru: ['Выпускался только на рестайлинговом 3-дверном кузове 2013+ с решёткой соты.', 'Поздние машины 2015–2017 получили Euro 6 и мягче настроенные стойки.', 'Финальный ST200 (2016–2017) добавил 200 л.с. и короткую пару 4.06:1.']
      }
    }
  }
});
