// AutoDuel Enthusiast Vehicle Data — ford-focus-st-dyb
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'ford-focus-st-dyb',
    number: '10',
    carType: 'hot-hatch',
    gridOrder: 10,
    gridLabel: 'Ford Focus ST (DYB)',
    yearMake: '2012-2018 FORD',
    shortTitle: 'FOCUS ST (DYB)',
    fullName: '2012-2018 Ford Focus ST (DYB)',
    rarityClass: 'rarity-rare',
    drivetrain: 'FWD',
    image: 'assets/ford-focus-st-dyb.webp',
    defaultEngineId: '2.0-ecoboost-st',
    productionSite: {
      country: 'DE',
      en: 'Germany (Saarlouis)',
      de: 'Deutschland (Saarlouis)',
      ru: 'Германия (Зарлуи)'
    },
    sharedSpecs: {
      engineName: '2.0L EcoBoost Turbo',
      forcedInduction: '@turbo',
      injection: '@direct',
      clutchDmf: '@clutchDmf',
      driveline: 'FWD · Electronic Torque Vectoring (eTV)',
      timingDrive: '@chain',
      realWorldFuel: '8.4–9.8 L/100km',
      kerbWeight: '1,437 kg',
      powerToWeight: '5.75 kg/HP',
      sprint0100: '6.5 s',
      quarterMile: '14.5 s @ 159 km/h',
      sprint100200: '18.2 s',
      topSpeed: '248 km/h',
      peakTorque: '340 Nm (360 Nm Overboost)',
      redlineRpm: '6,500 rpm · K03 Turbo',
      gearbox: '6-Speed Manual (MMT6)',
      shiftFeel: { en: 'Mechanical Throw · Upgradeable RMM', de: 'Knackige Gasse · Motorlager-Upgrade lohnt', ru: 'Чёткая кулиса · Полезна опора мотора' },
      exhaustNote: { en: 'Center Twin-Exit · Sound Symposer', de: 'Mittiger Doppel-Auspuff · Symposer', ru: 'Центральный выхлоп · Симпозер' },
      chassisFeel: { en: 'Lively Lift-Off Rear · Playful FWD', de: 'Agiles Heck · Lebendiger Fronttriebler', ru: 'Игривый зад · Живой хот-хэтч' },
      steeringRack: { en: '1.8 Turns Variable-Ratio EPAS', de: '1,8 Umdrehungen · Sehr direkte Lenkung', ru: '1.8 оборота · Очень острая рейка' },
      braking1000: '~34.8 m',
      brakeSetup: { en: '320 / 335 mm Front · 271 mm Rear', de: '320 / 335 mm vorn · 271 mm hinten', ru: '320 / 335 мм спереди · 271 мм сзади' },
      tractionDiff: { en: 'Open Diff + eTV (Quaife Opt.)', de: 'Offenes Diff + eTV (Quaife opt.)', ru: 'Открытый дифф + eTV (Quaife опц.)' },
      trackCooling: { en: 'Small Stock FMIC · Needs Intercooler', de: 'Kleiner Serien-LLK · Upgrade empfohlen', ru: 'Малый сток-кулер · Нужен апгрейд' },
      driverAidsOff: { en: 'Sport Mode + Full ESC Off', de: 'Sport-Modus + ESP komplett aus', ru: 'Режим Sport + полное отключение ESC' },
      cabinMaterials: { en: 'Recaro Sport Seats · ST Gauge Pod', de: 'Recaro-Sportsitze · Zusatzinstrumente', ru: 'Кресла Recaro · Приборы ST' },
      bespokeHardware: { en: 'Variable Rack · Center-Exit Exhaust', de: 'Variable Lenkung · Mittiger Auspuff', ru: 'Переменная рейка · Центральный выхлоп' },
      stage1Gain: '280 HP · 440 Nm',
      maxStageHp: '450 HP (Big Turbo)',
      internalsLimit: '~350 HP / 490 Nm Stock Block',
      aftermarketSupport: { en: 'Huge Mountune / Cobb / Dreamscience Scene', de: 'Große Mountune- / Tuning-Szene', ru: 'Большой рынок Mountune / Cobb / Dreamscience' },
      knownWeakPoints: { en: 'LSPI Ringlands · Stock FMIC Heat Soak', de: 'LSPI-Kolben · Kleiner Ladeluftkühler', ru: 'LSPI поршней · Перегрев сток-кулера' },
      trackConsumables: { en: '235/40 R18 · Pads · RMM', de: '235/40 R18 · Beläge · Motorlager', ru: '235/40 R18 · Колодки · Опора мотора' },
      partsCostTier: { en: 'Affordable FWD Hot-Hatch Tier', de: 'Günstiges Kompaktsportler-Niveau', ru: 'Доступный уровень хот-хэтча' },
      valueRetention: '@retHigh',
      resaleDemand: '@demSteady',
      rideTuning: { en: 'Firm Passive ST Dampers', de: 'Straffe passive ST-Dämpfer', ru: 'Жёсткие пассивные стойки ST' },
      bootVolume: '316 L / 1,101 L'
    },
    engines: [
      {
        id: '2.0-ecoboost-st',
        isDefault: true,
        fuelType: 'petrol',
        hp: 250,
        fullName: '2015 Ford Focus ST 2.0 EcoBoost',
        engineBadge: '2.0L EcoBoost • 250 HP',
        engineSubLabel: {
          en: '2.0T Direct Injection • 6-MT • 340 Nm (360 Nm OB)',
          de: '2.0T Direkteinspritzer • 6-Gang-Schaltgetriebe • 340 Nm',
          ru: '2.0T Прямой впрыск • 6-ст. МКПП • 340 Н·м'
        },
        originalMsrp: { en: '€29,400', de: '29.400 €', ru: '€29,400' },
        estUsedPrice: '€14,500',
        rarityLabel: { en: 'Value B-Road Weapon', de: 'Preis-Leistungs-Tipp', ru: 'Хит по драйву' },
        perkLabel: { en: 'Sharp Steering · Strong Stage 1–3 Ecosystem', de: 'Direkte Lenkung · Starke Tuning-Szene', ru: 'Острый руль · Большой рынок тюнинга' },
        remarkablePositives: {
          en: [
            'Super quick 1.8-turn variable steering and lively tail',
            'Huge Mountune / Cobb / Dreamscience aftermarket catalog',
            'Strong mid-range torque surge from the K03 turbo',
            'Practical 5-door hatch with supportive Recaro seats',
            'Significantly cheaper entry price than Golf GTI / R'
          ],
          de: [
            'Sehr direkte variable Lenkung und agiles Heck',
            'Riesige Auswahl bei Mountune, Cobb & Dreamscience',
            'Satter Durchzug in der Mitte durch K03-Turbolader',
            'Praktischer 5-Türer mit haltstarken Recaro-Sitzen',
            'Deutlich günstiger in der Anschaffung als Golf GTI'
          ],
          ru: [
            'Очень острая рейка (1.8 оборота) и живой зад',
            'Огромный выбор тюнинга Mountune / Cobb / Dreamscience',
            'Мощная середина благодаря турбине K03',
            'Практичный 5-дверный кузов и кресла Recaro',
            'Заметно доступнее на входе, чем Golf GTI'
          ]
        },
        notableNegatives: {
          en: [
            'Open diff causes strong torque steer over bumpy exits',
            'Tiny factory intercooler heat-soaks fast on track',
            'LSPI piston risk if lugged under 2,500 rpm or poorly oiled',
            'K03 turbo runs out of breath past 5,800 rpm',
            'Modest 316 L boot and firm daily suspension'
          ],
          de: [
            'Ohne mechanische Sperre spürbares Lenkzerren beim Gasgeben',
            'Kleiner Serien-Ladeluftkühler bricht bei Hitze schnell ein',
            'LSPI-Kolbenrisiko bei untertourigem Vollgas und altem Öl',
            'Serien-K03-Turbo verliert über 5.800 U/min an Luft',
            'Knapper 316-L-Kofferraum und straffes Alltagsfahrwerk'
          ],
          ru: [
            'Открытый дифф вызывает сильное подруливание на выходе',
            'Штатный интеркулер быстро греется на треке',
            'Риск LSPI при езде внатяг и редкой замене масла',
            'Турбина K03 сдувается после 5 800 об/мин',
            'Скромный багажник 316 л и жёсткая подвеска'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 250,
            nm: 340,
            sprint0100: '6.5 s',
            sprint100200: '18.2 s',
            quarterMile: '14.5 s @ 159 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory ECU calibration & K03 hardware', de: 'Serien-Software & K03-Hardware', ru: 'Заводская прошивка и железо K03' },
            notes: { en: 'Overboost hits 360 Nm briefly in gears 3–5.', de: 'Overboost liefert kurzzeitig 360 Nm.', ru: 'Кратковременный овербуст до 360 Н·м.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 280,
            nm: 440,
            sprint0100: '6.1 s',
            sprint100200: '15.4 s',
            quarterMile: '14.0 s @ 165 km/h',
            estCost: '€550–€850',
            riskTier: 'safe',
            mods: { en: 'ECU remap (98+ RON) + panel filter (e.g. Mountune MP275)', de: 'ECU-Optimierung (98+ Oktan) + Sportluftfilter', ru: 'Прошивка ЭБУ (АИ-98) + фильтр в штат' },
            notes: { en: 'Huge mid-range torque jump; rear motor mount recommended.', de: 'Spürbarer Drehmoment-Zuwachs; Motorlager empfohlen.', ru: 'Сильная прибавка момента; желательна опора мотора.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 300,
            nm: 465,
            sprint0100: '5.8 s',
            sprint100200: '13.8 s',
            quarterMile: '13.7 s @ 171 km/h',
            estCost: '€1,600–€2,400',
            riskTier: 'safe',
            mods: { en: 'Upgraded FMIC intercooler, RMM & Stage 2 map', de: 'Großer Ladeluftkühler, Motorlager & Stage-2-Map', ru: 'Увеличенный интеркулер, опора мотора и прошивка' },
            notes: { en: 'Eliminates summer heat soak — best all-round street build.', de: 'Behebt Hitzeprobleme — bester Allround-Aufbau.', ru: 'Убирает перегрев в жару — лучший вариант для города.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 315,
            nm: 490,
            sprint0100: '5.6 s',
            sprint100200: '12.9 s',
            quarterMile: '13.4 s @ 174 km/h',
            estCost: '€2,800–€4,200',
            riskTier: 'moderate',
            mods: { en: 'FMIC, high-flow downpipe, intake, cat-back & custom tune', de: 'LLK, Downpipe, Ansaugung, Auspuff & Abstimmung', ru: 'Интеркулер, даунпайп, впуск, выхлоп и настройка' },
            notes: { en: 'Maxes out stock K03 turbo; add Quaife LSD for real traction.', de: 'Reizt Serien-K03 aus; Quaife-Sperre für Traktion nötig.', ru: 'Предел сток-турбины K03; нужен самоблок Quaife.' }
          },
          {
            id: 'stage4',
            label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' },
            hp: 450,
            nm: 540,
            sprint0100: '4.9 s',
            sprint100200: '9.4 s',
            quarterMile: '12.4 s @ 190 km/h',
            estCost: '€8,500–€14,000',
            riskTier: 'high',
            mods: { en: 'Forged pistons/rods, GTX2867R / G25-550 big turbo, aux fuel & LSD', de: 'Schmiedekolben/-pleuel, Big-Turbo, Zusatzeinspritzung & Sperre', ru: 'Ковка, большая турбина, доп. форсунки и самоблок' },
            notes: { en: 'Transforms ST into a highway missile; requires full fueling + LSD.', de: 'Macht den ST extrem schnell; braucht Kraftstoffsystem & Sperre.', ru: 'Очень быстрый проект на трассе; требует доп. топливо и LSD.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 6.7, badges: { en: ['6.5s 0–100', '14.5s 1/4 Mile'], de: ['6,5s 0–100', '14,5s 1/4 Meile'], ru: ['6.5с 0–100', '14.5с квотер'] } },
          throttlePowerband: { score: 7.4, badges: { en: ['340–360 Nm Surge'], de: ['340–360 Nm Druck'], ru: ['340–360 Н·м'] } },
          gearboxEngagement: { score: 7.8, badges: { en: ['Sturdy MMT6'], de: ['Robuste MMT6'], ru: ['Крепкая MMT6'] } },
          exhaustSoundCharacter: { score: 6.8, badges: { en: ['Symposer Note'], de: ['Symposer-Klang'], ru: ['Звук симпозера'] } },
          corneringBalanceGrip: { score: 8.2, badges: { en: ['Lively Rear'], de: ['Agiles Heck'], ru: ['Живой зад'] } },
          steeringFeedback: { score: 8.3, badges: { en: ['1.8-Turn Rack'], de: ['1,8 Umdr. Lenkung'], ru: ['1.8 оборота руля'] } },
          brakingTrackFade: { score: 7.2, badges: { en: ['320/335 mm Front'], de: ['320/335 mm vorn'], ru: ['320/335 мм'] } },
          trackHardwareCooling: { score: 6.1, badges: { en: ['Needs FMIC'], de: ['LLK empfohlen'], ru: ['Нужен интеркулер'] } },
          rawnessAnalogFeel: { score: 7.8, badges: { en: ['Playful FWD'], de: ['Lebendiges Handling'], ru: ['Живой характер'] } },
          drivingPositionCockpit: { score: 8.0, badges: { en: ['Recaro Seats'], de: ['Recaro-Sitze'], ru: ['Кресла Recaro'] } },
          presenceSpecialness: { score: 7.8, badges: { en: ['Center Exhaust'], de: ['Mittiger Auspuff'], ru: ['Центр. выхлоп'] } },
          powerGainsPotential: { score: 8.4, badges: { en: ['+50 HP Stage 2'], de: ['+50 PS Stage 2'], ru: ['+50 л.с. Stage 2'] } },
          internalsHeadroom: { score: 6.8, badges: { en: ['~350 HP Stock'], de: ['~350 PS Serie'], ru: ['~350 л.с. сток'] } },
          aftermarketEcosystem: { score: 8.7, badges: { en: ['Mountune / Cobb'], de: ['Große Szene'], ru: ['Большой рынок'] } },
          enthusiastReliability: {
            score: 7.3,
            badges: { en: ['Watch LSPI'], de: ['LSPI beachten'], ru: ['Контроль LSPI'] },
            dossier: {
              en: {
                headline: 'Fun, tunable 2.0 EcoBoost that rewards clean oil and proper warm-up',
                strengths: ['Timing chain durability and strong MMT6 manual gearbox', 'Easy Stage 1–3 upgrades with proven Mountune / Cobb maps'],
                watchouts: ['Stock ringlands dislike low-rpm full-throttle lugging (LSPI)', 'Factory intercooler heat-soaks after 1–2 hard pulls'],
                beforeYouBuy: ['Inspect cold start, boost hoses, and coolant tank', 'Verify LSPI-safe oil invoices every 10k–15k km', 'Check 2nd/3rd synchros and torque-mount play'],
                trackAndTuningNotes: ['Upgrade FMIC intercooler and rear motor mount before adding boost', 'Install DOT 4 Racing fluid and track pads before circuit days']
              },
              de: {
                headline: 'Agiler, tuningfreundlicher 2.0 EcoBoost mit klarer Öl-Disziplin',
                strengths: ['Robuste Steuerkette und standfestes MMT6-Schaltgetriebe', 'Breite Auswahl an bewährten Stage-1–3-Paketen'],
                watchouts: ['Untertouriges Vollgas (LSPI) belastet die Serien-Kolbenstege', 'Kleiner Serien-Ladeluftkühler baut bei Hitze schnell ab'],
                beforeYouBuy: ['Kaltstart, Ladeluftschläuche und Kühlmittel prüfen', 'Ölwechsel-Belege alle 10–15 Tkm (LSPI-frei) checken', '2./3. Gang-Synchronringe und Drehmomentstütze testen'],
                trackAndTuningNotes: ['Vor jeder Leistungssteigerung Ladeluftkühler und Drehmomentstütze aufrüsten', 'Vor Rennstrecken-Einsätzen Sportbeläge und DOT 4 Racing verwenden']
              },
              ru: {
                headline: 'Азартный 2.0 EcoBoost, любящий чистое масло и правильный прогрев',
                strengths: ['Надёжная цепь ГРМ и крепкая механика MMT6', 'Огромный выбор проверенных решений Stage 1–3'],
                watchouts: ['Разгон внатяг на низких оборотах грозит LSPI для поршней', 'Штатный интеркулер теряет эффективность в жару'],
                beforeYouBuy: ['Проверить холодный пуск, пайпы и бачок антифриза', 'Изучить историю замены масла раз в 10–15 тыс. км', 'Оценить синхронизаторы 2/3 передач и нижнюю опору'],
                trackAndTuningNotes: ['Сначала интеркулер и опора двигателя, затем чип-тюнинг', 'Перед треком залить DOT 4 Racing и поставить спорт-колодки']
              }
            }
          },
          consumablesPartsCost: {
            score: 7.8,
            badges: { en: ['Affordable 18"'], de: ['Günstige 18"-Teile'], ru: ['Доступные 18"'] },
            repairGuide: {
              routine: [{ action: { en: 'Iridium spark plugs & DOT 4 flush', de: 'Iridium-Zündkerzen & Bremsflüssigkeit', ru: 'Свечи и тормозная жидкость' }, when: { en: '30,000–45,000 km', de: '30.000–45.000 km', ru: '30–45 тыс. км' }, cost: '€210–€320' }],
              critical: [{ action: { en: 'Rear motor mount & boost hose check', de: 'Drehmomentstütze & Ladeluftschläuche', ru: 'Нижняя опора и пайпы наддува' }, when: { en: '80,000+ km', de: 'ab 80.000 km', ru: 'от 80 000 км' }, cost: '€260–€520', risk: { en: 'Wheel hop & boost leak', de: 'Stempeln & Druckverlust', ru: 'Удары и потеря наддува' }, damage: '€900–€1,500' }]
            }
          },
          collectorResaleValue: { score: 7.6, badges: { en: ['Solid Floor'], de: ['Stabiler Wert'], ru: ['Держит цену'] } },
          weekendDailyUsability: { score: 7.9, badges: { en: ['5-Door Practical'], de: ['Alltagstauglich'], ru: ['Удобный 5-дв.'] } }
        }
      },
      {
        id: '2.0-tdci-st',
        fuelType: 'diesel',
        hp: 185,
        fullName: '2016 Ford Focus ST 2.0 TDCi',
        engineBadge: '2.0L TDCi • 185 HP',
        engineSubLabel: {
          en: '2.0L Turbo Diesel • 6-MT / PowerShift • 400 Nm',
          de: '2.0L Turbodiesel • 6-Gang / PowerShift • 400 Nm',
          ru: '2.0L Турбодизель • 6-МКПП / PowerShift • 400 Н·м'
        },
        originalMsrp: { en: '€30,400', de: '30.400 €', ru: '€30,400' },
        estUsedPrice: '€13,900',
        rarityLabel: { en: 'Torque-Rich Cruiser', de: 'Spar-Sportdiesel', ru: 'Тяговитый дизель' },
        perkLabel: { en: '400 Nm Pull · ~5.7 L/100km Economy', de: '400 Nm Durchzug · ~5,7 L/100km', ru: '400 Н·м · ~5,7 л/100 км' },
        remarkablePositives: {
          en: [
            '400 Nm low-end torque makes autobahn passing effortless',
            'Low real-world 5.3–6.1 L/100km fuel economy',
            'Full ST chassis, quick steering, and Recaro seats',
            'Durable DW10-derived iron block with clean Euro 6 rating',
            'Available with 6-speed wet PowerShift dual-clutch'
          ],
          de: [
            '400 Nm Drehmoment für souveräne Autobahn-Überholmanöver',
            'Sehr sparsame 5,3–6,1 L/100km im Alltag',
            'Volles ST-Fahrwerk, direkte Lenkung und Recaro-Sitze',
            'Standfester 2.0-TDCi-Block mit Euro-6-Einstufung',
            'Optional mit schnellem 6-Gang-Nass-PowerShift'
          ],
          ru: [
            '400 Н·м тяги для лёгких обгонов на трассе',
            'Низкий расход 5,3–6,1 л/100 км',
            'Полноценное шасси ST, острая рейка и Recaro',
            'Крепкий блок 2.0 TDCi со стандартом Euro 6',
            'Доступен с быстрым мокрым PowerShift'
          ]
        },
        notableNegatives: {
          en: [
            'Modest 4,000 rpm redline and plain diesel exhaust sound',
            'DPF and clutch/DMF limit safe tuning above ~230 HP',
            'Heavier nose dulls ultimate apex eagerness slightly',
            'PowerShift requires strict 60,000 km oil & filter changes',
            'Firm ST ride compromises relaxed motorway cruising'
          ],
          de: [
            'Begrenzte Drehfreude und sachlicher Diesel-Klang',
            'DPF und Kupplung/ZMS begrenzen Tuning auf ca. 230 PS',
            'Schwerere Front nimmt minimal Schärfe beim Einlenken',
            'PowerShift verlangt strikte 60.000-km-Ölwechsel',
            'Straffes Fahrwerk dämpft den Langstreckenkomfort'
          ],
          ru: [
            'Скромная отсечка и обычный дизельный звук',
            'DPF и сцепление/ДММ ограничивают тюнинг ~230 л.с.',
            'Более тяжёлый нос чуть снижает резкость входа',
            'PowerShift требует замены масла каждые 60 тыс. км',
            'Жёсткая подвеска снижает комфорт на трассе'
          ]
        },
        specOverrides: {
          engineName: '2.0L TDCi Turbo Diesel',
          injection: '@commonRail',
          timingDrive: '@belt',
          realWorldFuel: '5.3–6.1 L/100km',
          kerbWeight: '1,464 kg',
          powerToWeight: '7.91 kg/HP',
          sprint0100: '8.1 s',
          quarterMile: '15.8 s @ 143 km/h',
          sprint100200: '26.5 s',
          topSpeed: '217 km/h',
          peakTorque: '400 Nm @ 2,000 rpm',
          redlineRpm: '4,500 rpm · Diesel Turbo',
          stage1Gain: '220 HP · 460 Nm',
          maxStageHp: '235 HP (Stage 2)',
          internalsLimit: '~470 Nm Clutch / DPF Limit',
          knownWeakPoints: { en: 'DPF Soot · PowerShift Service', de: 'DPF-Beladung · PowerShift-Service', ru: 'Зола DPF · ТО PowerShift' }
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 185,
            nm: 400,
            sprint0100: '8.1 s',
            sprint100200: '26.5 s',
            quarterMile: '15.8 s @ 143 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory Euro 6 diesel calibration', de: 'Serien-Software Euro 6', ru: 'Заводская прошивка Euro 6' },
            notes: { en: 'PowerShift trims 0–100 km/h to 7.7 s.', de: 'Mit PowerShift 7,7 s auf 100 km/h.', ru: 'С PowerShift 7.7 с до 100 км/ч.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 220,
            nm: 460,
            sprint0100: '7.3 s',
            sprint100200: '21.8 s',
            quarterMile: '15.1 s @ 150 km/h',
            estCost: '€500–€800',
            riskTier: 'safe',
            mods: { en: 'ECU remap keeping factory DPF & emissions', de: 'ECU-Optimierung mit Serien-DPF', ru: 'Прошивка ЭБУ с сохранением DPF' },
            notes: { en: 'Noticeably stronger mid-range with stock economy.', de: 'Kräftigerer Durchzug bei gleichem Verbrauch.', ru: 'Бодрее середина без роста расхода.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 235,
            nm: 485,
            sprint0100: '7.0 s',
            sprint100200: '19.8 s',
            quarterMile: '14.8 s @ 154 km/h',
            estCost: '€1,400–€2,100',
            riskTier: 'moderate',
            mods: { en: 'Upgraded FMIC intercooler & high-torque clutch/tune', de: 'Großer Ladeluftkühler & verstärkte Kupplung', ru: 'Увеличенный интеркулер и усиленное сцепление' },
            notes: { en: 'Best sensible ceiling before DPF/turbo become bottlenecks.', de: 'Sinnvolles Limit für Serien-DPF und Turbolader.', ru: 'Разумный предел для штатного DPF и турбины.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 5.4, badges: { en: ['8.1s 0–100', '15.8s 1/4 Mile'], de: ['8,1s 0–100', '15,8s 1/4 Meile'], ru: ['8.1с 0–100', '15.8с квотер'] } },
          throttlePowerband: { score: 6.9, badges: { en: ['400 Nm @ 2,000'], de: ['400 Nm @ 2.000'], ru: ['400 Н·м @ 2 000'] } },
          gearboxEngagement: { score: 7.4, badges: { en: ['MMT6 / 6-DCT'], de: ['MMT6 / PowerShift'], ru: ['MMT6 / PowerShift'] } },
          exhaustSoundCharacter: { score: 4.5, badges: { en: ['Diesel Tone'], de: ['Diesel-Klang'], ru: ['Дизельный фон'] } },
          corneringBalanceGrip: { score: 7.8, badges: { en: ['ST Chassis'], de: ['ST-Fahrwerk'], ru: ['Шасси ST'] } },
          steeringFeedback: { score: 8.0, badges: { en: ['Quick EPAS'], de: ['Direkte Lenkung'], ru: ['Острый руль'] } },
          brakingTrackFade: { score: 7.1, badges: { en: ['320/335 mm Front'], de: ['320/335 mm vorn'], ru: ['320/335 мм'] } },
          trackHardwareCooling: { score: 5.8, badges: { en: ['Highway Setup'], de: ['Autobahn-Fokus'], ru: ['Фокус на трассу'] } },
          rawnessAnalogFeel: { score: 6.2, badges: { en: ['Diesel Cruiser'], de: ['Sport-Cruiser'], ru: ['Спорт-круизер'] } },
          drivingPositionCockpit: { score: 8.0, badges: { en: ['Recaro Seats'], de: ['Recaro-Sitze'], ru: ['Кресла Recaro'] } },
          presenceSpecialness: { score: 7.6, badges: { en: ['Full ST Look'], de: ['Volle ST-Optik'], ru: ['Полный облик ST'] } },
          powerGainsPotential: { score: 6.2, badges: { en: ['+35 HP Stage 1'], de: ['+35 PS Stage 1'], ru: ['+35 л.с. Stage 1'] } },
          internalsHeadroom: { score: 6.4, badges: { en: ['~470 Nm Limit'], de: ['~470 Nm Limit'], ru: ['~470 Н·м предел'] } },
          aftermarketEcosystem: { score: 6.8, badges: { en: ['Solid EU Tunes'], de: ['Gute EU-Software'], ru: ['Проверенные чипы'] } },
          enthusiastReliability: {
            score: 8.0,
            badges: { en: ['Tough 2.0 TDCi'], de: ['Robuster TDCi'], ru: ['Крепкий TDCi'] },
            dossier: {
              en: {
                headline: 'High-mileage diesel ST built for fast, economical autobahn duty',
                strengths: ['Sturdy iron-block 2.0 TDCi passes 250k+ km easily', '400 Nm punch with ~5.7 L/100km consumption'],
                watchouts: ['DPF dislikes short urban trips', 'PowerShift automatic demands 60k km fluid service proof'],
                beforeYouBuy: ['Check timing belt age (10 yrs / 200k km)', 'Demand PowerShift oil invoices on DCT models', 'Inspect injector seals and DPF soot health'],
                trackAndTuningNotes: ['Keep Stage 1 torque conservative to protect the dual-mass flywheel', 'Not built for long hot-weather circuit stints']
              },
              de: {
                headline: 'Langstreckenfester ST Diesel für schnelle und sparsame Autobahnfahrten',
                strengths: ['Standfester 2.0-TDCi-Block schafft locker 250.000+ km', '400 Nm Durchzug bei rund 5,7 L/100km'],
                watchouts: ['DPF leidet unter reiner Kurzstrecke', 'PowerShift verlangt belegte 60.000-km-Ölwechsel'],
                beforeYouBuy: ['Zahnriemen-Alter prüfen (10 Jahre / 200 Tkm)', 'PowerShift-Ölrechnungen prüfen', 'Injektoren und DPF-Beladung kontrollieren'],
                trackAndTuningNotes: ['Drehmoment bei Stage 1 moderat halten, um das ZMS zu schonen', 'Eher für schnelle Landstraßen als lange Trackdays gedacht']
              },
              ru: {
                headline: 'Выносливый дизельный ST для быстрых и экономичных перегонов',
                strengths: ['Чугунный блок 2.0 TDCi легко проходит 250+ тыс. км', '400 Н·м тяги при ~5,7 л/100 км'],
                watchouts: ['DPF страдает от коротких поездок', 'PowerShift требует замены масла строго раз в 60 тыс. км'],
                beforeYouBuy: ['Проверить возраст ремня ГРМ (10 лет / 200 тыс. км)', 'Изучить чеки ТО PowerShift на автомате', 'Осмотреть форсунки и уровень золы в DPF'],
                trackAndTuningNotes: ['Не завышать момент на Stage 1 ради ресурса маховика', 'Больше подходит для трассы, чем для долгих трек-сессий']
              }
            }
          },
          consumablesPartsCost: {
            score: 8.2,
            badges: { en: ['5.7 L Economy'], de: ['5,7 L Verbrauch'], ru: ['5,7 л расход'] },
            repairGuide: {
              routine: [{ action: { en: 'Timing belt kit + water pump', de: 'Zahnriemensatz + Wasserpumpe', ru: 'Комплект ремня ГРМ и помпа' }, when: { en: '200,000 km / 10 yrs', de: '200.000 km / 10 Jahre', ru: '200 000 км / 10 лет' }, cost: '€650–€950' }],
              critical: [{ action: { en: 'DPF / PowerShift service check', de: 'DPF / PowerShift prüfen', ru: 'Проверка DPF / PowerShift' }, when: { en: '120,000+ km', de: 'ab 120.000 km', ru: 'от 120 000 км' }, cost: '€480–€1,250', risk: { en: 'Limp mode or DCT judder', de: 'Notlauf oder Ruckeln', ru: 'Аварийный режим или рывки' }, damage: '€2,100–€3,500' }]
            }
          },
          collectorResaleValue: { score: 7.4, badges: { en: ['Niche Appeal'], de: ['Nischen-Tipp'], ru: ['Своя ниша'] } },
          weekendDailyUsability: { score: 8.4, badges: { en: ['1,050 km Range'], de: ['1.050 km Reichweite'], ru: ['1 050 км запас'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  paints: [
    { name: 'Tangerine Scream Metallic', code: 'H8', hex: '#d98a1c', glow: 'rgba(217, 138, 28, 0.28)', isDefault: true },
    { name: 'Frozen White', code: '7V', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.18)' },
    { name: 'Panther Black Metallic', code: 'G1', hex: '#181a1f', glow: 'rgba(56, 64, 78, 0.18)' },
    { name: 'Performance Blue Metallic', code: '6D', hex: '#1754a4', glow: 'rgba(23, 84, 164, 0.24)' },
    { name: 'Stealth Grey', code: 'G3', hex: '#6c757d', glow: 'rgba(108, 117, 125, 0.20)' },
    { name: 'Race Red', code: 'PQ', hex: '#c81d25', glow: 'rgba(200, 29, 37, 0.22)' }
  ],
  inDepth: {
    defaultEngineId: '2.0-ecoboost-st',
    defaultGroupKey: 'petrol-turbo',
    groups: {
      'petrol-turbo': {
        verdict: {
          en: 'One of the most rewarding budget hot hatches of the 2010s. Quick steering, a lively lift-off rear axle, and a huge Stage 1–3 ecosystem deliver big smiles well below Golf GTI prices.',
          de: 'Einer der spaßigsten Preis-Leistungs-Sportler der 2010er. Direkte Lenkung, lebendiges Heck und große Tuning-Szene deutlich unter Golf-GTI-Preis.',
          ru: 'Один из самых азартных доступных хот-хэтчей 2010-х. Острая рейка, живой зад и огромный выбор тюнинга заметно дешевле Golf GTI.'
        },
        stats: [
          { source: 'Tuning Scene', value: '300 HP Easy', note: 'FMIC + Stage 2 unlocks effortless punch.', tone: 'great' },
          { source: 'Chassis', value: 'Playful FWD', note: 'Add Quaife LSD to tame torque steer.', tone: 'good' },
          { source: 'Risk', value: 'LSPI / Heat', note: 'Clean oil and upgraded intercooler are key.', tone: 'warn' }
        ],
        extendedChecks: {
          en: ['Inspect boost hoses & rear engine mount', 'Verify LSPI-safe oil history', 'Test 2nd/3rd gear synchros under load'],
          de: ['Ladeluftschläuche & Motorlager prüfen', 'LSPI-gerechte Ölwechsel prüfen', 'Synchronringe 2./3. Gang unter Last testen'],
          ru: ['Проверить пайпы и нижнюю опору мотора', 'Проверить историю масла против LSPI', 'Оценить синхронизаторы 2/3 передач']
        }
      },
      'diesel-turbo': {
        verdict: {
          en: 'A rare, genuinely fun high-mileage diesel hatch: 400 Nm torque, Recaro seats, and ST steering at ~5.7 L/100km. Skip short-trip cars and verify 60,000 km PowerShift services.',
          de: 'Seltener Sportdiesel mit 400 Nm, Recaro-Sitzen und ST-Lenkung bei ~5,7 L/100km. Kurzstrecken meiden und PowerShift-Belege prüfen.',
          ru: 'Редкий азартный дизель с 400 Н·м, креслами Recaro и расходом ~5,7 л/100 км. Избегайте коротких поездок и проверяйте ТО PowerShift.'
        },
        stats: [
          { source: 'Torque', value: '400 Nm Stock', note: 'Effortless autobahn overtaking.', tone: 'great' },
          { source: 'Economy', value: '5.7 L/100km', note: 'Over 1,000 km per tank on cruise.', tone: 'great' },
          { source: 'Watch-Out', value: 'PowerShift / DPF', note: 'Manual gearbox avoids DCT risk.', tone: 'warn' }
        ],
        extendedChecks: {
          en: ['Demand 60,000 km PowerShift fluid invoices', 'Check timing belt age (10 yrs / 200k km)', 'Verify clean DPF regeneration health'],
          de: ['60.000-km-PowerShift-Rechnungen verlangen', 'Zahnriemen-Alter prüfen (10 J. / 200 Tkm)', 'DPF-Regeneration kontrollieren'],
          ru: ['Требовать чеки ТО PowerShift раз в 60 тыс. км', 'Проверить возраст ремня ГРМ', 'Оценить состояние сажевого фильтра']
        }
      }
    },
    engineCosts: {
      '2.0-ecoboost-st': { group: 'petrol-turbo', avgFuelL100: 9.1, fuelPrice: 1.82, tax: 214, ins: 980, service: 520 },
      '2.0-tdci-st': { group: 'diesel-turbo', avgFuelL100: 5.7, fuelPrice: 1.68, tax: 266, ins: 920, service: 490 }
    },
    trimsData: { trims: [], matrix: [] },
    marketData: {
      supplyDemand: { en: 'Steady enthusiast demand for clean, unmodified facelift ST builds.', de: 'Stabile Nachfrage nach unverbastelten Facelift-ST-Modellen.', ru: 'Стабильный спрос на стоковые рестайлинговые ST.' },
      sweetSpot: { en: '2015–2018 Facelift 2.0 EcoBoost ST with Leder-Sport-Paket & <110k km.', de: '2015–2018 Facelift 2.0 EcoBoost mit Leder-Sport-Paket & unter 110 Tkm.', ru: '2015–2018 рестайлинг 2.0 EcoBoost, пакет Leder-Sport и до 110 тыс. км.' },
      outlook3to5yr: { en: 'Strong floor around €11k–€13.5k as manual hot hatches disappear.', de: 'Stabiler Restwert um 11.000–13.500 €.', ru: 'Хорошая остаточная цена около €11–13.5 тыс.' }
    }
  }
});
