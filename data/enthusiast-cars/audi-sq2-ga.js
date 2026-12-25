// AutoDuel Enthusiast Vehicle Data — audi-sq2-ga
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'audi-sq2-ga',
    number: '16',
    carType: 'suv',
    gridOrder: 16,
    gridLabel: 'Audi SQ2 (GA)',
    yearMake: '2018–2026 AUDI',
    shortTitle: 'AUDI SQ2 (GA)',
    fullName: '2018–2026 Audi SQ2 (GA)',
    rarityClass: 'rarity-epic',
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
      engineName: '2.0L TFSI EA888 Gen3 (DNUE)',
      forcedInduction: '@turbo',
      injection: '@dualInj',
      clutchDmf: '@dualClutchWet',
      driveline: 'AWD · Haldex Gen5 quattro',
      timingDrive: '@chain',
      realWorldFuel: '9.0–10.2 L/100km',
      kerbWeight: '1,510 kg',
      powerToWeight: '5.03 kg/HP',
      sprint0100: '4.9 s',
      quarterMile: '13.1 s @ 169 km/h',
      sprint100200: '13.4 s',
      topSpeed: '250 km/h',
      peakTorque: '400 Nm @ 2,000–5,200 rpm',
      redlineRpm: '6,500 rpm · IS38 Turbo',
      gearbox: '7-Speed DQ381 Wet DSG',
      shiftFeel: { en: 'Crisp Paddle Shifts · Launch Control', de: 'Schnelle Paddles · Launch Control', ru: 'Быстрые лепестки · Launch Control' },
      exhaustNote: { en: 'Quad-Tip S Exhaust · OPF Muted', de: '4-Rohr-S-Abgasanlage · OPF-gedämpft', ru: '4 патрубка S · приглушён OPF' },
      chassisFeel: { en: 'Taut quattro · -20 mm S Stance', de: 'Straffer quattro · -20 mm Tieferlegung', ru: 'Плотный quattro · -20 мм' },
      steeringRack: { en: 'Progressive Electric Rack', de: 'Direkte Progressivlenkung', ru: 'Прогрессивная электрорейка' },
      braking1000: '~34.0 m',
      brakeSetup: { en: '340 mm Ventilated Front · Red S Calipers', de: '340 mm innenbelüftet vorn · Rote S-Sättel', ru: '340 мм вент. спереди · Красные суппорты S' },
      tractionDiff: { en: 'Haldex Gen5 AWD · Torque Vectoring', de: 'Haldex Gen5 Allrad · Bremseingriff', ru: 'Haldex Gen5 AWD · Векторизация тормозами' },
      trackCooling: { en: 'OEM Front Intercooler · Upgrade for Track', de: 'Serien-LLK · Upgrade für Trackdays', ru: 'Сток-интеркулер · нужен апгрейд для трека' },
      driverAidsOff: { en: 'ESC Sport Mode (Delayed Cut)', de: 'ESC-Sportmodus (später Eingriff)', ru: 'Режим ESC Sport (позднее вмешательство)' },
      cabinMaterials: { en: 'S Sport Seats · Dinamica/Leather', de: 'S-Sportsitze · Dinamica/Leder', ru: 'Спорт-сиденья S · Dinamica/кожа' },
      bespokeHardware: { en: 'IS38 Turbo · Quad Exhaust · -20 mm S', de: 'IS38-Lader · 4-Rohr · -20 mm S-Fahrwerk', ru: 'Турбина IS38 · 4 патрубка · -20 мм' },
      stage1Gain: '370 HP · 480 Nm',
      maxStageHp: '470+ HP (Stage 3 Hybrid)',
      internalsLimit: '~550 Nm Stock Block & Rods',
      aftermarketSupport: { en: 'Massive MQB / EA888 Ecosystem', de: 'Riesiges MQB-/EA888-Teileangebot', ru: 'Огромный рынок тюнинга MQB / EA888' },
      knownWeakPoints: { en: 'Plastic thermostat housing & Haldex screen', de: 'Thermostatgehäuse & Haldex-Sieb', ru: 'Корпус термостата и сетка Haldex' },
      trackConsumables: { en: '19" UHP Tyres · 340 mm Pads', de: '19"-Sportreifen · 340-mm-Beläge', ru: 'Шины 19" UHP · Колодки 340 мм' },
      partsCostTier: { en: 'Moderate S-Model Tier', de: 'Moderates S-Kostenniveau', ru: 'Умеренный S-уровень' },
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demNiche',
      rideTuning: { en: 'Firm Fixed S Dampers (-20 mm)', de: 'Straffe S-Dämpfer (-20 mm)', ru: 'Жёсткие S-амортизаторы (-20 мм)' },
      bootVolume: '355 L / 1,000 L'
    },
    engines: [
      {
        id: 'sq2-20-tfsi-300',
        isDefault: true,
        fuelType: 'petrol',
        hp: 300,
        fullName: '2021 Audi SQ2 2.0 TFSI quattro',
        engineBadge: '2.0L TFSI • 300 HP',
        engineSubLabel: {
          en: '2.0L EA888 Gen3 IS38 (DNUE) • 7-DSG DQ381 • 400 Nm',
          de: '2.0L EA888 Gen3 IS38 (DNUE) • 7-DSG DQ381 • 400 Nm',
          ru: '2.0L EA888 Gen3 IS38 (DNUE) • 7-DSG DQ381 • 400 Н·м'
        },
        originalMsrp: { en: '€46,900', de: '46.900 €', ru: '€46 900' },
        estUsedPrice: '€31,500',
        rarityLabel: { en: 'Pocket-Rocket SUV', de: 'Taschenraketen-SUV', ru: 'Карманный спорт-SUV' },
        perkLabel: { en: 'IS38 Turbo · Huge Stage 1–3 Ecosystem', de: 'IS38-Lader · Riesiges Tuning-Potenzial', ru: 'Турбина IS38 · Огромный потенциал Stage 1–3' },
        remarkablePositives: {
          en: [
            'Relentless 4.9 s stock launch with quattro grip',
            'Enormous EA888 Gen3 MQB tuning parts market',
            'Stage 1 jumps cleanly to ~370 HP / 480 Nm',
            'Robust wet-clutch DQ381 handles tuned torque well',
            'Tiny 4.22 m footprint shines on mountain passes'
          ],
          de: [
            'Brutale 4,9 s Serie mit quattro-Traktion',
            'Riesiges EA888-Gen3-MQB-Tuning-Angebot',
            'Stage 1 hebt souverän auf ~370 PS / 480 Nm',
            'Robustes Nass-DSG DQ381 verkraftet Tuning gut',
            'Extrem handliches 4,22-m-Format auf Passstraßen'
          ],
          ru: [
            'Яростный старт 4,9 с в стоке с quattro',
            'Огромный рынок тюнинга под платформу MQB / EA888',
            'Stage 1 легко даёт ~370 л.с. / 480 Н·м',
            'Мокрая DQ381 уверенно держит рост момента',
            'Компактные 4,22 м отлично едут по серпантинам'
          ]
        },
        notableNegatives: {
          en: [
            'OPF exhaust sounds noticeably muted vs. pre-OPF S3',
            'Higher center of gravity than Golf R / Audi S3',
            'OEM intercooler heat-soaks under repeated pulls',
            'No mechanical LSD or manual gearbox available',
            'Plastic thermostat housing leaks past 60–110k km'
          ],
          de: [
            'OPF dämpft den Klang spürbar gegenüber älteren S3',
            'Höherer Schwerpunkt als beim Golf R / Audi S3',
            'Serien-Ladeluftkühler erwärmt sich bei Dauerlast',
            'Keine mechanische Sperre oder Handschaltung',
            'Kunststoff-Thermostatgehäuse leckt ab 60–110 Tkm'
          ],
          ru: [
            'Фильтр OPF заметно приглушает звук выхлопа',
            'Центр тяжести выше, чем у Golf R и Audi S3',
            'Сток-интеркулер греется при серии разгонов',
            'Нет механической блокировки и МКПП',
            'Пластиковый термостат течёт после 60–110 тыс. км'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 300,
            nm: 400,
            sprint0100: '4.9 s',
            sprint100200: '13.4 s',
            quarterMile: '13.1 s @ 169 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory DNUE calibration & OEM IS38 hardware', de: 'Serien-Software & Werks-IS38-Hardware', ru: 'Заводская прошивка и железо IS38' },
            notes: { en: 'Factory baseline — strong all-weather traction.', de: 'Serienstand als Referenz mit starker Traktion.', ru: 'Заводской эталон с отличным зацепом.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 370,
            nm: 480,
            sprint0100: '4.2 s',
            sprint100200: '10.6 s',
            quarterMile: '12.3 s @ 180 km/h',
            estCost: '€800–€1,200',
            riskTier: 'safe',
            mods: { en: 'ECU + TCU (DQ381) remap on 98+ RON', de: 'Motor- & DQ381-Software (98+ Oktan)', ru: 'Прошивка ДВС + DQ381 (АИ-98/100)' },
            notes: { en: 'Best Euro-per-HP gain on stock hardware.', de: 'Bestes Preis-Leistungs-Plus auf Serien-Hardware.', ru: 'Лучшая прибавка цены к мощности на стоке.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 410,
            nm: 520,
            sprint0100: '3.9 s',
            sprint100200: '9.4 s',
            quarterMile: '11.9 s @ 186 km/h',
            estCost: '€3,000–€4,500',
            riskTier: 'moderate',
            mods: { en: 'Intercooler, intake, downpipe (200-cell) & ECU/TCU', de: 'LLK, Ansaugung, Downpipe (200-Zeller) & Software', ru: 'Интеркулер, впуск, даунпайп и прошивка' },
            notes: { en: 'Transforms top-end consistency and keeps temps cool.', de: 'Starkes Plus an Durchzug und Temperatur-Reserve.', ru: 'Отличная стабильность тяги и охлаждения.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 470,
            nm: 580,
            sprint0100: '3.5 s',
            sprint100200: '7.8 s',
            quarterMile: '11.2 s @ 199 km/h',
            estCost: '€7,500–€11,000',
            riskTier: 'aggressive',
            mods: { en: 'Hybrid IS38 turbo, HPFP upgrade, intercooler, clutch tune', de: 'Upgrade-Lader, HD-Pumpe, LLK & verstärkte Kupplung', ru: 'Гибридная IS38, ТНВД, интеркулер и сцепление' },
            notes: { en: 'Near stock-block torque ceiling; upgrade DQ381 clutches.', de: 'Nahe am Serienblock-Limit; DQ381-Kupplung verstärken.', ru: 'Близко к пределу блока; желательно усилить DQ381.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 8.6, badges: { en: ['4.9s 0–100', '13.1s 1/4 Mile'], de: ['4,9s 0–100', '13,1s 1/4 Meile'], ru: ['4,9с 0–100', '13,1с квотер'] } },
          throttlePowerband: { score: 7.9, badges: { en: ['400 Nm Flat', 'IS38 Top-End'], de: ['400 Nm Plateau', 'IS38-Durchzug'], ru: ['400 Н·м полка', 'IS38 на верхах'] } },
          gearboxEngagement: { score: 7.8, badges: { en: ['Crisp DQ381', 'Launch Control'], de: ['Schnelle DQ381', 'Launch Control'], ru: ['Быстрая DQ381', 'Launch Control'] } },
          exhaustSoundCharacter: { score: 6.4, badges: { en: ['Quad Tips', 'OPF Muted'], de: ['4-Rohr-Optik', 'OPF-gedämpft'], ru: ['4 патрубка', 'Тише из-за OPF'] } },
          corneringBalanceGrip: { score: 7.7, badges: { en: ['quattro Grip', 'SUV CoG'], de: ['quattro-Grip', 'Höherer Schw.punkt'], ru: ['Зацеп quattro', 'Выше центр масс'] } },
          steeringFeedback: { score: 6.9, badges: { en: ['Quick Prog. Rack', 'Muted EPS'], de: ['Direkte Lenkung', 'Leicht synthetisch'], ru: ['Острая рейка', 'Умеренная связь'] } },
          brakingTrackFade: { score: 7.6, badges: { en: ['340 mm S Brakes', 'Solid Street Bite'], de: ['340-mm-S-Bremse', 'Starker Biss'], ru: ['340 мм S-тормоза', 'Хваткие на дороге'] } },
          trackHardwareCooling: { score: 6.8, badges: { en: ['Haldex Gen5', 'Needs Bigger IC'], de: ['Haldex Gen5', 'LLK für Rennstrecke'], ru: ['Haldex Gen5', 'Нужен кулер'] } },
          rawnessAnalogFeel: { score: 6.5, badges: { en: ['Digital S Feel', 'Fast & Clinical'], de: ['Schnell & Präzise', 'Wenig Purismus'], ru: ['Быстрый и точный', 'Цифровой характер'] } },
          drivingPositionCockpit: { score: 7.6, badges: { en: ['S Sport Seats', 'High Hip Point'], de: ['S-Sportsitze', 'Höhere Position'], ru: ['Кресла S', 'Высокая посадка'] } },
          presenceSpecialness: { score: 7.9, badges: { en: ['Quad Exhaust', 'Apfelgrün Pop'], de: ['4-Rohr-Optik', 'Seltenes S-SUV'], ru: ['4 патрубка', 'Яркий редкий S'] } },
          powerGainsPotential: { score: 9.0, badges: { en: ['+70 HP Stage 1', '470+ HP Stage 3'], de: ['+70 PS Stage 1', '470+ PS Stage 3'], ru: ['+70 л.с. Stage 1', '470+ л.с. Stage 3'] } },
          internalsHeadroom: { score: 8.2, badges: { en: ['Strong DNUE Block', '~550 Nm Safe'], de: ['Starker DNUE-Block', '~550 Nm sicher'], ru: ['Крепкий DNUE', '~550 Н·м запас'] } },
          aftermarketEcosystem: { score: 9.2, badges: { en: ['Huge MQB Market', 'Low €/HP'], de: ['Riesiger MQB-Markt', 'Günstig pro PS'], ru: ['Огромный рынок MQB', 'Выгодно за л.с.'] } },
          enthusiastReliability: {
            score: 7.7,
            badges: { en: ['Solid EA888 Gen3', 'Watch Thermostat'], de: ['Starker EA888 Gen3', 'Thermostat prüfen'], ru: ['Крепкий EA888 Gen3', 'Термостат'] },
            dossier: {
              en: {
                headline: 'Proven S3/Golf R Powertrain Ready for Tuning with Cooling Care',
                strengths: ['Forged EA888 Gen3 internals and DQ381 wet DSG handle Stage 1–2 effortlessly.'],
                watchouts: ['Replace plastic thermostat housing proactively if weeping; clean Haldex screen every 60k km.'],
                beforeYouBuy: ['Check for prior ECU flash counters (TD1 flag)', 'Inspect thermostat housing for dried pink crust', 'Verify Haldex and DQ381 oil change invoices'],
                trackAndTuningNotes: ['Upgrade intercooler and brake fluid (DOT 4 Racing) before repeated laps or Stage 2 builds.']
              },
              de: {
                headline: 'Standfester S3-/Golf-R-Antrieb mit starkem Tuning-Potenzial',
                strengths: ['Verstärkter EA888 Gen3 und DQ381 verkraften Stage 1–2 mühelos.'],
                watchouts: ['Kunststoff-Thermostatgehäuse beobachten; Haldex-Sieb alle 60 Tkm reinigen.'],
                beforeYouBuy: ['Steuergerät auf frühere Software prüfen', 'Thermostatgehäuse auf rosa Kühlmittelreste prüfen', 'Haldex- und DQ381-Ölwechsel belegen lassen'],
                trackAndTuningNotes: ['Vor Trackdays oder Stage 2 größeren Ladeluftkühler und DOT 4 Racing Bremsflüssigkeit einplanen.']
              },
              ru: {
                headline: 'Проверенный агрегат S3/Golf R с большим запасом под тюнинг',
                strengths: ['Усиленный EA888 Gen3 и мокрая DQ381 легко держат Stage 1–2.'],
                watchouts: ['Следите за пластиковым термостатом и чистите сетку Haldex каждые 60 тыс. км.'],
                beforeYouBuy: ['Проверьте счётчик прошивок ЭБУ', 'Осмотрите термостат на следы антифриза', 'Запросите чеки масла Haldex и DQ381'],
                trackAndTuningNotes: ['Перед трек-днями или Stage 2 поставьте увеличенный интеркулер и жидкость DOT 4 Racing.']
              }
            }
          },
          consumablesPartsCost: {
            score: 6.9,
            badges: { en: ['19" UHP Tyres', '340 mm Brakes'], de: ['19"-Sportreifen', '340-mm-Bremse'], ru: ['Шины 19" UHP', 'Тормоза 340 мм'] },
            repairGuide: {
              routine: [
                { action: { en: '10,000 km full-synth oil & spark plugs', de: '10-Tkm-Ölwechsel & Zündkerzen', ru: 'Масло каждые 10 тыс. км и свечи' }, when: { en: '10,000 km / 1 yr', de: '10.000 km / 1 Jahr', ru: '10 000 км / 1 год' }, cost: '€240–€350' },
                { action: { en: 'Haldex Gen5 oil + screen cleaning', de: 'Haldex-Ölwechsel & Siebreinigung', ru: 'Масло Haldex и чистка сетки' }, when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' }, cost: '€180–€280' }
              ],
              critical: [
                { action: { en: 'Thermostat / water pump housing', de: 'Thermostat- / Wasserpumpengehäuse', ru: 'Корпус термостата / помпы' }, when: { en: '60,000–110,000 km', de: '60.000–110.000 km', ru: '60–110 тыс. км' }, cost: '€680–€1,050', risk: { en: 'Coolant loss & overheating', de: 'Kühlmittelverlust & Überhitzung', ru: 'Утечка антифриза и перегрев' }, damage: '€2,200–€3,800' }
              ]
            }
          },
          collectorResaleValue: { score: 8.1, badges: { en: ['Strong S Demand', 'Rare Spec Bonus'], de: ['Hohe S-Nachfrage', 'Farb-Bonus'], ru: ['Высокий спрос S', 'Бонус за цвет'] } },
          weekendDailyUsability: { score: 7.7, badges: { en: ['Easy City SUV', '355 L Boot'], de: ['Alltagstauglich', '355 L Kofferraum'], ru: ['Удобен в городе', 'Багажник 355 л'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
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
  inDepth: {
    defaultEngineId: 'sq2-20-tfsi-300',
    defaultGroupKey: 'sq2-300',
    groups: {
      'sq2-300': {
        verdict: {
          en: 'A fierce MQB pocket-rocket SUV with massive Stage 1–3 headroom and Golf R launch grip.',
          de: 'Ein messerscharfes MQB-Performance-SUV mit riesigem Stage-1–3-Potenzial und Golf-R-Traktion.',
          ru: 'Яростный спорт-кроссовер MQB с огромным потенциалом Stage 1–3 и зацепом Golf R.'
        },
        stats: [{ source: 'MQB Tuning Data', value: '370 HP Stg1', note: 'Safe gain on stock hardware.', tone: 'great' }],
        extendedChecks: {
          en: ['Check TD1 flash counter', 'Inspect thermostat housing', 'Verify Haldex & DQ381 service'],
          de: ['Steuergerät auf Tuning prüfen', 'Thermostatgehäuse prüfen', 'Haldex- & DQ381-Service prüfen'],
          ru: ['Проверить следы прошивки', 'Осмотреть термостат', 'Проверить ТО Haldex и DQ381']
        }
      }
    },
    engineCosts: {
      'sq2-20-tfsi-300': { group: 'sq2-300', avgFuelL100: 9.6, fuelPrice: 1.89, tax: 265, ins: 1120, service: 590 }
    },
    trimsData: { trims: [], matrix: [] },
    marketData: {
      supplyDemand: { en: 'Strong niche demand for clean Optikpaket Schwarz examples.', de: 'Starke Nachfrage nach gepflegten Modellen mit Optikpaket Schwarz.', ru: 'Устойчивый спрос на ухоженные версии с чёрным пакетом.' },
      sweetSpot: { en: 'Unmodified 2021+ facelift with full Haldex/DQ381 history.', de: 'Unverbasteltes Facelift ab 2021 mit Haldex-/DQ381-Historie.', ru: 'Стоковый рестайл 2021+ с историей Haldex/DQ381.' },
      outlook3to5yr: { en: 'Strong enthusiast value floor.', de: 'Stabiler Enthusiasten-Restwert.', ru: 'Высокий остаточный ценник.' }
    }
  }
});
