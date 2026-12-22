// AutoDuel Enthusiast Vehicle Data — Opel Zafira B OPC (Slot #12)
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'opel-zafira-b-opc',
    number: '12',
    carType: 'mpv',
    gridOrder: 12,
    gridLabel: 'Opel Zafira OPC (B)',
    yearMake: '2005-2010 OPEL',
    shortTitle: 'ZAFIRA OPC (B)',
    fullName: '2005-2010 Opel Zafira B OPC',
    rarityClass: 'rarity-epic',
    drivetrain: 'FWD',
    image: 'assets/opel-zafira-b-opc.webp',
    defaultEngineId: '2.0-turbo-opc-240',
    productionSite: {
      country: 'DE',
      en: 'Germany (Bochum / Rüsselsheim OPC)',
      de: 'Deutschland (Bochum / Rüsselsheim OPC)',
      ru: 'Германия (Бохум / Рюссельсхайм OPC)'
    },
    sharedSpecs: {
      engineName: '2.0L Turbo OPC (Z20LEH)',
      forcedInduction: '@turboPetrol',
      injection: '@port',
      clutchDmf: '@clutchDmf',
      driveline: 'FWD · Open Diff',
      timingDrive: '@belt',
      realWorldFuel: '10.2–11.8 L/100km',
      kerbWeight: '1,665 kg',
      powerToWeight: '6.94 kg/HP',
      sprint0100: '7.8 s',
      quarterMile: '15.4 s @ 149 km/h',
      sprint100200: '18.9 s',
      topSpeed: '231 km/h',
      peakTorque: '320 Nm',
      redlineRpm: '6,800 rpm · Turbo',
      gearbox: '6-Speed Manual (M32)',
      shiftFeel: { en: 'Longish Throw · Watch 5th/6th Bearings', de: 'Längere Wege · 5./6. Lager prüfen', ru: 'Длинноватый ход · Следить за M32' },
      exhaustNote: { en: 'Deep Twin-Exit OPC Exhaust', de: 'Sonorer Doppel-OPC-Auspuff', ru: 'Басистый двойной выхлоп OPC' },
      chassisFeel: { en: 'Firm IDSPlus2 MPV Chassis (-15 mm)', de: 'Straffes IDSPlus2-Fahrwerk (-15 mm)', ru: 'Плотная подвеска IDSPlus2 (-15 мм)' },
      steeringRack: { en: 'Electro-Hydraulic EHPS (Direct Sport)', de: 'Elektrohydraulische Sportlenkung (EHPS)', ru: 'ЭГУР EHPS с хорошей обратной связью' },
      braking1000: '~35.8 m',
      brakeSetup: { en: '321 mm Ventilated Front (Blue OPC)', de: '321 mm innenbelüftet vorn (OPC-Blau)', ru: '321 мм вент. спереди (синие OPC)' },
      tractionDiff: { en: 'Open Diff (Upgrade to Quaife/Wavetrac)', de: 'Offenes Diff (Quaife/Wavetrac ideal)', ru: 'Свободный дифф. (совет: Quaife LSD)' },
      trackCooling: { en: 'Small Side-Mount Intercooler · Upgrade FMIC', de: 'Kleiner Serien-LLK · FMIC empfohlen', ru: 'Штатный кулер мал · Нужен FMIC' },
      driverAidsOff: { en: 'Sport ESP Mode / Full Off Switch', de: 'Sport-ESP / Komplett abschaltbar', ru: 'Режим Sport ESP / полное отключение' },
      cabinMaterials: { en: 'Recaro Sport Seats + Flex7 7-Seat', de: 'Recaro-Sportsitze + Flex7 7-Sitzer', ru: 'Кресла Recaro + 7 мест Flex7' },
      bespokeHardware: { en: 'Ardenblau Aero · Dual Trapezoid Exhaust', de: 'OPC-Aero · Trapez-Doppelauspuff', ru: 'Обвес OPC · Двойные трапеции выхлопа' },
      stage1Gain: '275 HP · 400 Nm',
      maxStageHp: '420+ HP (Stage 4 Built)',
      internalsLimit: '~460 Nm Rods / ~320 HP Stock K04',
      aftermarketSupport: { en: 'Huge EDS / Klasen / Vmax OPC Scene', de: 'Große EDS-/Klasen-/Vmax-OPC-Szene', ru: 'Богатая база EDS / Klasen / Vmax OPC' },
      knownWeakPoints: { en: 'M32 bearings, valve stem seals & K04 manifold', de: 'M32-Lager, Schaftdichtungen & K04-Krümmer', ru: 'Подшипники M32, колпачки и коллектор K04' },
      trackConsumables: { en: '18–19" UHP Tyres · 321 mm Pads', de: '18–19"-UHP-Reifen · 321-mm-Beläge', ru: 'Шины 18–19" UHP · Колодки 321 мм' },
      partsCostTier: { en: 'Moderate-High OPC Tier', de: 'Mittel–Hohes OPC-Kostenniveau', ru: 'Средне-высокий уровень OPC' },
      valueRetention: '@retHigh',
      resaleDemand: '@demNiche',
      rideTuning: { en: 'IDSPlus2 Adaptive Electronic Dampers', de: 'IDSPlus2 Adaptivdämpfer', ru: 'Адаптивные амортизаторы IDSPlus2' },
      bootVolume: '645 L / 1,820 L'
    },
    engines: [
      {
        id: '2.0-turbo-opc-240',
        isDefault: true,
        fuelType: 'petrol',
        hp: 240,
        fullName: '2009 Opel Zafira B OPC 2.0 Turbo',
        engineBadge: '2.0L Turbo OPC • 240 HP',
        engineSubLabel: {
          en: '2.0T Port Injection (Z20LEH) • 6-MT • 320 Nm',
          de: '2.0T Saugrohreinspritzer (Z20LEH) • 6-Gang • 320 Nm',
          ru: '2.0T Распред. впрыск (Z20LEH) • 6-МКПП • 320 Н·м'
        },
        originalMsrp: { en: '€32,950', de: '32.950 €', ru: '€32 950' },
        estUsedPrice: '€8,900',
        rarityLabel: { en: 'Cult Performance MPV', de: 'Kult-Power-Van', ru: 'Культовый спорт-вэн' },
        perkLabel: { en: 'Forged Mahle Pistons · K04 Turbo · 7 Seats', de: 'Mahle-Schmiedekolben · K04 · 7 Sitze', ru: 'Кованые поршни Mahle · K04 · 7 мест' },
        remarkablePositives: {
          en: [
            'Factory forged Mahle pistons and oil cooling jets built in',
            'Easy 275–300 HP gains via EDS/Klasen Stage 1–2 tuning',
            'Unmatched sleeper shock value with full 7-seat Flex7 cabin',
            'Iconic Ardenblau look with Recaro seats & blue OPC calipers',
            'Huge European Opel tuner ecosystem and spare availability'
          ],
          de: [
            'Ab Werk geschmiedete Mahle-Kolben und Spritzölkühlung',
            'Leichte 275–300 PS per EDS-/Klasen-Stage 1–2',
            'Unschlagbarer Sleeper-Faktor mit vollen 7 Flex7-Sitzen',
            'Ikonische Ardenblau-Optik mit Recaros & blauen Sätteln',
            'Riesige deutsche OPC-Tuning-Szene und Teileversorgung'
          ],
          ru: [
            'Заводская ковка Mahle и маслофорсунки охлаждения поршней',
            'Простой рост до 275–300 л.с. на Stage 1–2 от EDS/Klasen',
            'Уникальный эффект неожиданности в 7-местном кузове Flex7',
            'Культовый Ardenblau, ковши Recaro и синие суппорты OPC',
            'Огромное европейское сообщество тюнинга OPC'
          ]
        },
        notableNegatives: {
          en: [
            'Heavy 1,665 kg kerb weight and high center of gravity',
            'No factory front LSD causes wheelspin & torque steer',
            'Weak M32 gearbox bearings suffer under tuned torque',
            'Valve stem seals and K04 turbo manifolds crack with age',
            'High fuel consumption (10.2–11.8 L/100km of 98 RON)'
          ],
          de: [
            'Hohes Gewicht (1.665 kg) und hoher Schwerpunkt auf der Rennstrecke',
            'Ohne Sperrdifferenzial starkes Zerren im Lenkrad',
            'Schwache M32-Getriebelager leiden stark unter Tuning-Drehmoment',
            'Ventilschaftdichtungen & K04-Krümmer altern spürbar',
            'Hoher Verbrauch: 10,2–11,8 L/100km Super Plus'
          ],
          ru: [
            'Большая масса 1 665 кг и высокий центр тяжести',
            'Отсутствие блокировки вызывает пробуксовку и рывки руля',
            'Подшипники КПП M32 страдают от повышенного момента',
            'Возрастные течи колпачков и трещины коллектора K04',
            'Высокий расход 10,2–11,8 л/100 км бензина АИ-98'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 240,
            nm: 320,
            sprint0100: '7.8 s',
            sprint100200: '18.9 s',
            quarterMile: '15.4 s @ 149 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory Z20LEH ECU & K04-049 hardware', de: 'Serien-Software & K04-049-Hardware', ru: 'Заводская прошивка и железо K04-049' },
            notes: { en: 'OEM forged-piston baseline.', de: 'Robuste Serien-Schmiedekolben-Basis.', ru: 'Заводской эталон на кованых поршнях.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 275,
            nm: 400,
            sprint0100: '7.0 s',
            sprint100200: '15.2 s',
            quarterMile: '14.6 s @ 158 km/h',
            estCost: '€550–€850',
            riskTier: 'safe',
            mods: { en: 'EDS / Klasen / Vmax ECU remap (98+ RON)', de: 'EDS / Klasen / Vmax Kennfeld (98+ ROZ)', ru: 'Прошивка ЭБУ EDS / Klasen / Vmax (АИ-98)' },
            notes: { en: 'Sweet spot on stock hardware; watch clutch and M32 torque.', de: 'Bestes Preis-Leistungs-Plus; Kupplung & M32 im Blick behalten.', ru: 'Оптимальная прибавка на стоковом железе.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 300,
            nm: 440,
            sprint0100: '6.5 s',
            sprint100200: '13.4 s',
            quarterMile: '14.1 s @ 164 km/h',
            estCost: '€1,800–€2,600',
            riskTier: 'moderate',
            mods: { en: '3" downpipe/sport cat, FMIC, intake & remap', de: '3"-Downpipe/Sportkat, FMIC, Ansaugung & Abstimmung', ru: 'Даунпайп 3", фронтальный кулер, впуск и чип' },
            notes: { en: 'Solves heat soak; essential for sustained autobahn pulls.', de: 'Behebt Ladeluft-Hitze auf schnellen Autobahnetappen.', ru: 'Убирает перегрев наддува при частых разгонах.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 340,
            nm: 480,
            sprint0100: '6.0 s',
            sprint100200: '11.5 s',
            quarterMile: '13.6 s @ 171 km/h',
            estCost: '€4,200–€6,200',
            riskTier: 'high',
            mods: { en: 'Hybrid K04/K16 turbo, 630 cc injectors, Sachs clutch & LSD', de: 'Upgrade-K04/K16, 630er-Düsen, Sachs-Kupplung & Sperre', ru: 'Гибрид K04/K16, форсунки 630cc, сцепление Sachs и LSD' },
            notes: { en: 'Helical LSD transforms traction out of tight corners.', de: 'Differenzialsperre macht den 340-PS-Van erst richtig fahrbar.', ru: 'Блокировка кардинально улучшает зацеп.' }
          },
          {
            id: 'stage4',
            label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' },
            hp: 420,
            nm: 540,
            sprint0100: '5.5 s',
            sprint100200: '9.4 s',
            quarterMile: '12.9 s @ 182 km/h',
            estCost: '€9,000–€13,500',
            riskTier: 'extreme',
            mods: { en: 'Forged H-beam rods, Garrett GTX2867R / G25-550 & uprated M32', de: 'H-Schaft-Pleuel, Garrett GTX2867R / G25-550 & verstärktes M32', ru: 'Кованые шатуны, Garrett GTX2867R / G25-550 и усиленная M32' },
            notes: { en: 'Supercar-scaring 7-seater; mandatory reinforced M32 bearings & LSD.', de: 'Supersportwagen-Schreck als 7-Sitzer; verstärktes M32 & Sperre Pflicht.', ru: 'Безумный 7-местный слипер; обязательна усиленная КПП и LSD.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 6.4, badges: { en: ['7.8s 0–100', '15.4s 1/4 Mile'], de: ['7,8s 0–100', '15,4s 1/4 Meile'], ru: ['7,8с 0–100', '15,4с квотер'] } },
          throttlePowerband: { score: 7.4, badges: { en: ['320 Nm Broad Band'], de: ['320 Nm breit'], ru: ['Широкий момент'] } },
          gearboxEngagement: { score: 6.1, badges: { en: ['Watch M32 Bearings'], de: ['M32-Lager prüfen'], ru: ['Риск подшипн. M32'] } },
          exhaustSoundCharacter: { score: 7.3, badges: { en: ['Deep Dual Exhaust'], de: ['Sonorer Doppelklang'], ru: ['Басистый выхлоп'] } },
          corneringBalanceGrip: { score: 6.5, badges: { en: ['IDSPlus2 Composed'], de: ['IDSPlus2 stabil'], ru: ['Устойчивый IDS+'] } },
          steeringFeedback: { score: 6.8, badges: { en: ['EHPS Feedback'], de: ['Gute EHPS-Rückmeldung'], ru: ['Живой ЭГУР'] } },
          brakingTrackFade: { score: 7.2, badges: { en: ['321 mm Blue OPC'], de: ['321 mm OPC-Blau'], ru: ['321 мм синие OPC'] } },
          trackHardwareCooling: { score: 6.0, badges: { en: ['Upgrade FMIC'], de: ['FMIC empfohlen'], ru: ['Нужен FMIC'] } },
          rawnessAnalogFeel: { score: 7.6, badges: { en: ['Boost & Torque Steer'], de: ['Analoges Turbo-Gefühl'], ru: ['Честный турбо-характер'] } },
          drivingPositionCockpit: { score: 7.5, badges: { en: ['Recaro + High View'], de: ['Recaros + Übersicht'], ru: ['Recaro + обзор'] } },
          presenceSpecialness: { score: 8.8, badges: { en: ['Iconic Ardenblau'], de: ['Ikonisches Ardenblau'], ru: ['Культовый Ardenblau'] } },
          powerGainsPotential: { score: 8.6, badges: { en: ['+35–60 HP Easy'], de: ['+35–60 PS einfach'], ru: ['+35–60 л.с. легко'] } },
          internalsHeadroom: { score: 8.2, badges: { en: ['Forged Mahle Pistons'], de: ['Mahle-Schmiedekolben'], ru: ['Ковка Mahle'] } },
          aftermarketEcosystem: { score: 8.4, badges: { en: ['EDS / Klasen / Vmax'], de: ['EDS / Klasen / Vmax'], ru: ['EDS / Klasen / Vmax'] } },
          enthusiastReliability: {
            score: 6.6,
            badges: { en: ['Watch M32 & Seals'], de: ['M32 & Schaftd.'], ru: ['M32 и колпачки'] },
            dossier: {
              en: {
                headline: 'Forged Z20LEH Loves Boost — Protect M32 Bearings, Valve Seals & Cooling',
                strengths: ['Factory forged Mahle pistons and oil cooling jets handle Stage 1–2 comfortably.'],
                watchouts: ['Original M32 bearings and stock side-mount intercooler limit sustained high-torque lapping.'],
                beforeYouBuy: ['Warm idle test for blue valve-seal smoke', 'Check M32 5th/6th gear for whine or lever jump', 'Inspect IDSPlus2 shocks for oil mist'],
                trackAndTuningNotes: ['Fit a front-mount intercooler and 3" downpipe before repeated high-speed autobahn or track pulls.']
              },
              de: {
                headline: 'Geschmiedeter Z20LEH — M32-Lager, Schaftdichtungen & LLK schützen',
                strengths: ['Mahle-Schmiedekolben und Spritzölkühlung verkraften Stage 1–2 souverän.'],
                watchouts: ['Serien-M32-Lager und der kleine Serien-Ladeluftkühler sind die ersten Schwachstellen.'],
                beforeYouBuy: ['Warmer Leerlauf-Test auf Blaurauch', 'M32 im 5./6. Gang auf Heulen prüfen', 'IDSPlus2-Dämpfer auf Undichtigkeit kontrollieren'],
                trackAndTuningNotes: ['Vor dauerhaften Vollgas-Stints auf der Rennstrecke größeren Front-Ladeluftkühler und 3"-Downpipe verbauen.']
              },
              ru: {
                headline: 'Кованый Z20LEH любит наддув — берегите M32, колпачки и охлаждение',
                strengths: ['Кованые поршни Mahle и маслофорсунки спокойно держат Stage 1–2.'],
                watchouts: ['Слабые подшипники M32 и маленький штатный кулер ограничивают длинную нагрузку.'],
                beforeYouBuy: ['Тест прогретого холостого хода на сизый дым', 'Проверка 5–6 передач M32 на вой', 'Осмотр стоек IDSPlus2 на течи'],
                trackAndTuningNotes: ['Перед активной ездой на трассе или треке ставьте фронтальный интеркулер и даунпайп 3".']
              }
            }
          },
          consumablesPartsCost: {
            score: 5.8,
            badges: { en: ['IDS+ & 19" Tyres'], de: ['IDS+ & 19"-Reifen'], ru: ['IDS+ и шины 19"'] },
            repairGuide: {
              routine: [
                { action: { en: 'Timing belt kit + water pump', de: 'Zahnriemen-Set inkl. Wasserpumpe', ru: 'Комплект ремня ГРМ и помпа' }, when: { en: '90,000–120,000 km / 6–8 yrs', de: '90.000–120.000 km / 6–8 Jahre', ru: '90–120 тыс. км / 6–8 лет' }, cost: '€520–€740' }
              ],
              critical: [
                { action: { en: 'M32 bearing rebuild (reinforced bearings)', de: 'M32-Lagerüberholung (verstärkt)', ru: 'Переборка подшипников КПП M32' }, when: { en: '110,000–175,000 km', de: '110.000–175.000 km', ru: '110–175 тыс. км' }, cost: '€1,000–€1,600', risk: { en: 'Seized gearbox', de: 'Getriebeschaden', ru: 'Заклинивание КПП' }, damage: '€2,400–€3,000' }
              ]
            }
          },
          collectorResaleValue: { score: 8.3, badges: { en: ['Rising Modern Classic'], de: ['Gesuchter Youngtimer'], ru: ['Растущая классика'] } },
          weekendDailyUsability: { score: 9.2, badges: { en: ['Full 7-Seat Flex7'], de: ['Volle 7 Flex7-Sitze'], ru: ['Полные 7 мест Flex7'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  paints: [
    { name: 'Ardenblau Mineraleffekt', code: '291 / 12U', hex: '#0d7ec2', glow: 'rgba(13, 126, 194, 0.24)', isDefault: true },
    { name: 'Saphirschwarz Metallic', code: '20R / GBG', hex: '#181a1f', glow: 'rgba(55, 65, 81, 0.18)' },
    { name: 'Starsilber III Metallic', code: '157 / GAN', hex: '#c8ced4', glow: 'rgba(200, 206, 212, 0.16)' },
    { name: 'Magmarot (Powerrot)', code: '547 / G0C', hex: '#b8252c', glow: 'rgba(184, 37, 44, 0.2)' }
  ],
  inDepth: {
    defaultEngineId: '2.0-turbo-opc-240',
    defaultGroupKey: 'main',
    groups: {
      main: {
        verdict: {
          en: 'The ultimate sleeper 7-seater: forged-piston Z20LEH turbo power paired with iconic Ardenblau presence and massive Flex7 utility.',
          de: 'Der ultimative Sleeper-7-Sitzer: geschmiedete Z20LEH-Power in ikonischem Ardenblau mit vollem Flex7-Nutzwert.',
          ru: 'Главный 7-местный слипер: кованый турбомотор Z20LEH в культовом Ardenblau и полноценный простор Flex7.'
        },
        stats: [{ source: 'OPC Scene', value: 'Forged Z20LEH', note: 'Strong internals with wide Stage 1–4 aftermarket support.', tone: 'great' }],
        extendedChecks: {
          en: ['Check M32 5th/6th gear bearings, warm-idle blue smoke, and IDSPlus2 dampers'],
          de: ['M32-Lager im 5./6. Gang, Blaurauch im Leerlauf und IDSPlus2-Dämpfer prüfen'],
          ru: ['Проверить подшипники M32 на 5–6 передаче, дым на холостых и стойки IDSPlus2']
        }
      }
    },
    engineCosts: {
      '2.0-turbo-opc-240': { group: 'main', avgFuelL100: 11.0, fuelPrice: 1.92, tax: 185, ins: 860, service: 520 }
    },
    trimsData: { trims: [], matrix: [] },
    marketData: {
      supplyDemand: { en: 'Scarce unmodified Ardenblau supply with strong cult demand.', de: 'Knappes Angebot in Ardenblau bei hoher Liebhaber-Nachfrage.', ru: 'Редкий сток в Ardenblau при стабильном культовом спросе.' },
      sweetSpot: { en: '2008–2010 facelift with 19" Y-spoke alloys and sorted M32 gearbox.', de: 'Facelift 2008–2010 mit 19"-Y-Speiche und gemachtem M32-Getriebe.', ru: 'Рестайлинг 2008–2010 на 19" Y-дисках и с живой МКПП M32.' },
      outlook3to5yr: { en: 'Strong modern-classic floor around €8,000–€13,000+.', de: 'Stabiler Youngtimer-Wert um 8.000–13.000 €+.', ru: 'Стабильный уровень молодой классики €8 000–13 000+.' }
    }
  }
});
