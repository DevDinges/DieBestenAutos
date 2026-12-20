// AutoDuel Enthusiast Vehicle Definition — 2017-2024 Hyundai i30 N (PD)
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'hyundai-i30-n-pd',
    number: '06',
    carType: 'hot-hatch',
    gridOrder: 6,
    gridLabel: 'Hyundai i30 N',
    yearMake: '2017-2024 HYUNDAI',
    shortTitle: 'i30 N (PD)',
    fullName: '2017-2024 Hyundai i30 N (PD)',
    rarityClass: 'rarity-epic',
    drivetrain: 'FWD',
    image: 'assets/hyundai-i30-n-pd.webp',
    defaultEngineId: '2.0-tgdi-280',
    productionSite: {
      country: 'CZ',
      en: 'Czechia (Nošovice)',
      de: 'Tschechien (Nošovice)',
      ru: 'Чехия (Ношовице)'
    },
    sharedSpecs: {
      engineName: '2.0L Theta II T-GDI (G4KH)',
      forcedInduction: '@turboPetrol',
      injection: '@injDirect',
      clutchDmf: '@clutchDmf',
      driveline: 'FWD · e-LSD (N Corner Carving)',
      timingDrive: '@chain',
      realWorldFuel: '8.8–9.8 L/100km',
      kerbWeight: '1,429 kg',
      powerToWeight: '5.10 kg/HP',
      sprint0100: '5.9 s',
      quarterMile: '14.1 s @ 167 km/h',
      sprint100200: '14.2 s',
      topSpeed: '250 km/h',
      peakTorque: '392 Nm',
      redlineRpm: '6,750 rpm · Turbo',
      gearbox: '6-Speed N Manual / 8-DCT',
      shiftFeel: { en: 'Crisp Short-Throw + Rev-Match', de: 'Knackig + Zwischengas', ru: 'Чёткий ход + автоперегазовка' },
      exhaustNote: { en: 'Valved Exhaust w/ Pops & Bangs', de: 'Klappenauspuff mit Schubknallen', ru: 'Выхлоп с заслонками и прострелами' },
      chassisFeel: { en: 'Nürburgring-Tuned Playful Balance', de: 'Agiles Nordschleifen-Sportfahrwerk', ru: 'Азартный баланс Нюрбургринга' },
      steeringRack: { en: 'Rack-Mounted R-MDPS Electric', de: 'Direkte R-MDPS-Lenkung', ru: 'Острая рейка R-MDPS' },
      braking1000: '~34.0 m',
      brakeSetup: { en: '360 mm Single-Piston Floating (FL)', de: '360 mm Sportbremse (FL)', ru: '360 мм усиленные (FL)' },
      tractionDiff: { en: 'Electronically Controlled e-LSD', de: 'Elektronische Differenzialsperre e-LSD', ru: 'Блокировка e-LSD' },
      trackCooling: { en: 'Upgraded FL Intercooler & Brake Ducts', de: 'Größerer LLK & Bremsbelüftung', ru: 'Увеличенный интеркулер и обдув' },
      driverAidsOff: { en: 'Full ESC Off Available', de: 'ESP komplett abschaltbar', ru: 'Полное отключение ESC' },
      cabinMaterials: { en: 'N Light Buckets (Opt.) / Alcantara', de: 'N-Schalensitze (opt.) / Alcantara', ru: 'Ковши N (опц.) / Алькантара' },
      bespokeHardware: { en: 'Forged 19" · Rear Strut Brace', de: 'Schmiede-19" · Domstrebe hinten', ru: 'Ковка 19" · Задняя распорка' },
      stage1Gain: '330 HP · 460 Nm',
      maxStageHp: '480+ HP (Stage 4)',
      internalsLimit: '~470 Nm Stock Clutch / ~520 Nm Rods',
      aftermarketSupport: { en: 'Large EU & Korean N Aftermarket', de: 'Starkes EU- & Korea-Teileangebot', ru: 'Широкий рынок тюнинга N' },
      knownWeakPoints: { en: 'HPFP fuel pump & 5/6 synchros (pre-FL)', de: 'HPFP-Pumpe & 5./6. Gang (Vorfacelift)', ru: 'ТНВД и синхронизаторы 5/6 (дорест.)' },
      trackConsumables: { en: '19" UHP Tyres · Racing Pads', de: '19"-Sportreifen · Sportbeläge', ru: 'Шины 19" UHP · Спорт-колодки' },
      partsCostTier: { en: 'Moderate Enthusiast Tier', de: 'Moderates Sport-Kostenniveau', ru: 'Умеренный спорт-уровень' },
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demFast',
      rideTuning: { en: 'Firm Adaptive ECS Dampers', de: 'Straffes adaptives Sportfahrwerk', ru: 'Жёсткие адаптивные амортизаторы ECS' },
      bootVolume: '381 L / 1,287 L'
    },
    engines: [
      {
        id: '2.0-tgdi-280',
        isDefault: true,
        fuelType: 'petrol',
        hp: 280,
        fullName: '2021-2024 Hyundai i30 N Performance FL 2.0 T-GDI',
        engineBadge: '2.0L T-GDI Perf. FL • 280 HP',
        engineSubLabel: {
          en: 'G4KH FL Upgraded Turbo • 6-MT / 8-DCT • 392 Nm',
          de: 'G4KH FL Größerer Turbo • 6-Gang / 8-DCT • 392 Nm',
          ru: 'G4KH FL Усиленная турбина • 6-МКПП / 8-DCT • 392 Н·м'
        },
        originalMsrp: { en: '€38,400', de: '38.400 €', ru: '€38,400' },
        estUsedPrice: '€31,500',
        rarityLabel: { en: 'Hot-Hatch Icon', de: 'Hot-Hatch-Ikone', ru: 'Икона хот-хэтчей' },
        perkLabel: { en: 'e-LSD · Forged 19" · Wet 8-DCT Opt.', de: 'e-LSD · Schmiede-19" · 8-DCT opt.', ru: 'e-LSD · Ковка 19" · 8-DCT опц.' },
        remarkablePositives: {
          en: [
            'Sharp turn-in with playful lift-off balance',
            'Dramatic factory valved exhaust soundtrack',
            'Forged 19" wheels cut 14.4 kg unsprung weight',
            'Optional wet 8-DCT launches cleanly in 5.4 s',
            'Strong collector demand after 2024 EU discontinuation'
          ],
          de: [
            'Präzises Einlenken und lebendiges Lastwechsel-Heck',
            'Emotionaler Serien-Klappenauspuff',
            'Schmiede-19" sparen 14,4 kg ungefederte Masse',
            'Optionales nasses 8-DCT sprintet in 5,4 s',
            'Hohe Nachfrage nach EU-Einstellung 2024'
          ],
          ru: [
            'Острый вход в поворот и живой баланс под сброс газа',
            'Яркий звук штатного выхлопа с заслонками',
            'Кованые диски 19" легче на 14,4 кг',
            'Опциональный мокрый 8-DCT едет 5,4 с до 100',
            'Высокий спрос после ухода с рынка ЕС в 2024 г.'
          ]
        },
        notableNegatives: {
          en: [
            'Firm ECS damping even in softest Normal mode',
            'High-pressure fuel pump (HPFP) needs upgrade for Stage 2+',
            'Stock floating front calipers fade under long circuit stints',
            'High 98 RON fuel and 19" tyre consumption',
            'Smaller 50 L tank limits range during spirited drives'
          ],
          de: [
            'Straffes Sportfahrwerk selbst im Normal-Modus',
            'Hochdruckpumpe (HPFP) ab Stage 2+ zwingend aufrüsten',
            'Serien-Schwimmsattel überhitzt bei langen Stints',
            'Hoher Verbrauch (Super Plus) & 19"-Reifenverschleiß',
            'Kleiner 50-L-Tank bei sportlicher Fahrweise'
          ],
          ru: [
            'Жёсткая подвеска даже в самом мягком режиме',
            'ТНВД требует замены при тюнинге Stage 2+',
            'Плавающие суппорты сдаются на длинных трек-сессиях',
            'Высокий расход АИ-98 и шин 19"',
            'Небольшой бак 50 л при активной езде'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 280,
            nm: 392,
            sprint0100: '5.9 s',
            sprint100200: '14.2 s',
            quarterMile: '14.1 s @ 167 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory FL G4KH calibration, forged 19", e-LSD, 360 mm brakes', de: 'Serien-Abstimmung FL, Schmiede-19", e-LSD, 360-mm-Bremse', ru: 'Заводская прошивка FL, ковка 19", e-LSD, тормоза 360 мм' },
            notes: { en: 'Ready for backroads & light circuit use out of the box.', de: 'Ab Werk bereit für Landstraße und gelegentliche Runden.', ru: 'Готов к серпантинам и любительским трек-дням.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 330,
            nm: 460,
            sprint0100: '5.4 s',
            sprint100200: '11.9 s',
            quarterMile: '13.5 s @ 176 km/h',
            estCost: '€750–€1,050',
            riskTier: 'safe',
            mods: { en: 'ECU remap (98+ RON fuel)', de: 'ECU-Softwareoptimierung (98+ Oktan)', ru: 'Прошивка ЭБУ (АИ-98/100)' },
            notes: { en: 'Best Euro-per-HP upgrade on stock hardware; uprated Sonata HPFP advised.', de: 'Bestes Preis-Leistungs-Plus; verstärkte HPFP empfehlenswert.', ru: 'Лучшая прибавка по цене; желательно усилить ТНВД.' }
          },
          {
            id: 'stage1Plus',
            label: { en: 'Stage 1+', de: 'Stage 1+', ru: 'Stage 1+' },
            hp: 350,
            nm: 485,
            sprint0100: '5.2 s',
            sprint100200: '11.0 s',
            quarterMile: '13.2 s @ 180 km/h',
            estCost: '€1,800–€2,600',
            riskTier: 'safe',
            mods: { en: 'ECU map + uprated intercooler + cold air intake + HPFP', de: 'Map + größerer LLK + Ansaugung + HPFP', ru: 'Прошивка + интеркулер + впуск + ТНВД' },
            notes: { en: 'Eliminates summer heat soak and factory fuel-cut weakness.', de: 'Eliminiert Hitze-Leistungsverlust und HPFP-Schwäche.', ru: 'Убирает перегрев наддува и провалы по топливу.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 375,
            nm: 510,
            sprint0100: '5.0 s',
            sprint100200: '10.1 s',
            quarterMile: '12.9 s @ 186 km/h',
            estCost: '€3,400–€4,600',
            riskTier: 'moderate',
            mods: { en: 'Intercooler + high-flow downpipe + flex pipe + intake + HPFP + Stage 2 map', de: 'LLK + Sport-Downpipe + Flexpipe + Ansaugung + HPFP + Map', ru: 'Интеркулер + даунпайп + флекспайп + впуск + ТНВД + Stage 2' },
            notes: { en: 'Sweet spot for street/circuit pace; uprated clutch advised on manual cars.', de: 'Perfekter Kompromiss; beim Schalter stärkere Kupplung ratsam.', ru: 'Оптимум для города и трека; на МКПП усильте сцепление.' }
          },
          {
            id: 'stage2Plus',
            label: { en: 'Stage 2+', de: 'Stage 2+', ru: 'Stage 2+' },
            hp: 400,
            nm: 530,
            sprint0100: '4.9 s',
            sprint100200: '9.4 s',
            quarterMile: '12.7 s @ 190 km/h',
            estCost: '€5,200–€6,800',
            riskTier: 'moderate',
            mods: { en: 'Stage 2 hardware + hybrid turbo + upgraded injectors + sport clutch', de: 'Stage 2 + Upgrade-Turbo + Injektoren + Sportkupplung', ru: 'Stage 2 + гибридная турбина + форсунки + спорт-сцепление' },
            notes: { en: 'Hits stock rod safety ceiling — keep torque flat to preserve internals.', de: 'Erreicht das Limit der Serienpleuel — Drehmoment sauber begrenzen.', ru: 'Предел стоковых шатунов — важно ограничить полку момента.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 440,
            nm: 550,
            sprint0100: '4.7 s',
            sprint100200: '8.4 s',
            quarterMile: '12.3 s @ 198 km/h',
            estCost: '€9,500–€12,500',
            riskTier: 'high',
            mods: { en: 'Big turbo kit + forged pistons/rods + uprated fuel system + oil cooler', de: 'Großer Turbo + Schmiedekolben/Pleuel + Kraftstoffsystem + Ölkühler', ru: 'Большая турбина + ковка + топливная + маслокулер' },
            notes: { en: 'Serious circuit build requiring forged internals and dedicated cooling.', de: 'Echter Umbau mit Schmiedemotor und Zusatzkühlung.', ru: 'Серьёзный проект с кованым мотором и охлаждением.' }
          },
          {
            id: 'stage4',
            label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' },
            hp: 480,
            nm: 580,
            sprint0100: '4.5 s',
            sprint100200: '7.6 s',
            quarterMile: '11.9 s @ 206 km/h',
            estCost: '€15,000–€20,000',
            riskTier: 'extreme',
            mods: { en: 'Fully built G4KH + GTX/G25 big turbo + standalone fueling + coilovers & BBK', de: 'Vollaufbau G4KH + G25-Turbo + Zusatz-Einspritzung + Gewinde & BBK', ru: 'Полный билд G4KH + турбина G25 + спорт-подвеска и тормоза' },
            notes: { en: 'FWD traction-limited monster for rolling highway runs and time attack.', de: 'Vorderradantrieb am Traktionslimit für Time-Attack und Autobahn.', ru: 'Предел зацепа переднего привода для ролл-заездов.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 7.9, badges: { en: ['5.9s MT / 5.4s DCT', '14.1s 1/4 Mile'], de: ['5,9s MT / 5,4s DCT', '14,1s 1/4 Meile'], ru: ['5,9с MT / 5,4с DCT', '14,1с квотер'] } },
          throttlePowerband: { score: 8.2, badges: { en: ['392 Nm Plateau'], de: ['392 Nm Plateau'], ru: ['Полка 392 Н·м'] } },
          gearboxEngagement: { score: 8.5, badges: { en: ['6-MT / Wet 8-DCT'], de: ['6-MT / Nasses 8-DCT'], ru: ['6-МКПП / 8-DCT'] } },
          exhaustSoundCharacter: { score: 9.2, badges: { en: ['Iconic Pops & Bangs'], de: ['Kult-Klappenauspuff'], ru: ['Яркие прострелы'] } },
          corneringBalanceGrip: { score: 8.9, badges: { en: ['e-LSD Bite'], de: ['e-LSD Traktion'], ru: ['Зацеп e-LSD'] } },
          steeringFeedback: { score: 8.4, badges: { en: ['Sharp R-MDPS'], de: ['Direkte Lenkung'], ru: ['Острый руль'] } },
          brakingTrackFade: { score: 8.1, badges: { en: ['360mm FL Discs'], de: ['360mm FL-Bremse'], ru: ['Диски 360 мм FL'] } },
          trackHardwareCooling: { score: 8.0, badges: { en: ['Bigger FL Cooler'], de: ['Größerer FL-LLK'], ru: ['Интеркулер FL'] } },
          rawnessAnalogFeel: { score: 8.6, badges: { en: ['Playful Lift-Off'], de: ['Lebendiges Heck'], ru: ['Живой баланс'] } },
          drivingPositionCockpit: { score: 8.5, badges: { en: ['N Light Buckets'], de: ['N-Schalensitze'], ru: ['Ковши N'] } },
          presenceSpecialness: { score: 8.7, badges: { en: ['Performance Blue'], de: ['Performance Blue'], ru: ['Performance Blue'] } },
          powerGainsPotential: { score: 8.4, badges: { en: ['+50 HP Stage 1'], de: ['+50 PS Stage 1'], ru: ['+50 л.с. Stage 1'] } },
          internalsHeadroom: { score: 7.7, badges: { en: ['~400 HP Stock Rods'], de: ['~400 PS Serie'], ru: ['~400 л.с. сток'] } },
          aftermarketEcosystem: { score: 8.2, badges: { en: ['Strong EU Support'], de: ['Großer EU-Markt'], ru: ['Большой выбор'] } },
          enthusiastReliability: {
            score: 7.8,
            badges: { en: ['Sturdy / Watch HPFP'], de: ['Robust / HPFP'], ru: ['Крепкий / ТНВД'] },
            dossier: {
              en: {
                headline: 'Robust Nürburgring-Proven 2.0T — Upgrade HPFP Early for Tuning',
                strengths: ['Sturdy chain-driven G4KH core handles spirited driving cleanly.'],
                watchouts: ['HPFP fuel pump is the #1 weak spot under tuned load.'],
                beforeYouBuy: ['Test cold start and full-throttle pull for fuel cuts', 'Inspect 5th/6th gear synchros on early 2017–2019 cars', 'Check red caliper clearcoat for circuit heat'],
                trackAndTuningNotes: ['Upgrade to DOT 4 Racing fluid and endurance pads before your first circuit session', 'Fit an uprated Sonata/N HPFP before flashing Stage 1+ or Stage 2 maps']
              },
              de: {
                headline: 'Nordschleifen-erprobter 2.0T — HPFP vor Tuning aufrüsten',
                strengths: ['Robuster Ketten-G4KH-Block für sportliche Belastung.'],
                watchouts: ['Hochdruckpumpe (HPFP) ist der häufigste Schwachpunkt beim Tuning.'],
                beforeYouBuy: ['Kaltstart und Vollgas auf Kraftstoff-Aussetzer prüfen', 'Bei 2017–2019er-Modellen 5./6. Gang warm testen', 'Rote Bremssättel auf Hitzeschäden prüfen'],
                trackAndTuningNotes: ['Vor dem ersten Einsatz auf der Rennstrecke auf DOT 4 Racing und Sportbeläge wechseln', 'Vor Stage 1+ / Stage 2 eine verstärkte HPFP verbauen']
              },
              ru: {
                headline: 'Выносливый 2.0T — усильте ТНВД перед прошивкой',
                strengths: ['Крепкий цепной блок G4KH уверенно держит нагрузку.'],
                watchouts: ['ТНВД (HPFP) — главное слабое место при тюнинге.'],
                beforeYouBuy: ['Проверить холодный пуск и разгон в пол на провалы', 'На ранних 2017–2019 гг. проверить 5/6 передачи', 'Осмотреть лак на красных суппортах'],
                trackAndTuningNotes: ['Перед выездом на трек залить жидкость DOT 4 Racing и поставить спорт-колодки', 'Перед прошивкой Stage 1+ / 2 установить усиленный ТНВД']
              }
            }
          },
          consumablesPartsCost: {
            score: 7.4,
            badges: { en: ['19" UHP Tyres'], de: ['19"-Sportreifen'], ru: ['Шины 19" UHP'] },
            repairGuide: {
              routine: [{ action: { en: '10k oil & DOT 4 Racing brake fluid', de: '10-Tkm-Öl & DOT-4-Bremsflüssigkeit', ru: 'Масло 10к и жидкость DOT 4 Racing' }, when: { en: '10,000 km / 1 yr', de: '10.000 km / 1 Jahr', ru: '10 000 км / 1 год' }, cost: '€240–€380' }],
              critical: [{ action: { en: 'High-pressure fuel pump (HPFP) upgrade', de: 'Hochdruckpumpe (HPFP) ersetzen', ru: 'Замена/апгрейд ТНВД (HPFP)' }, when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, cost: '€580–€980', risk: { en: 'Fuel cut under high boost', de: 'Aussetzer unter Last', ru: 'Провалы под наддувом' }, damage: '€2,000+' }]
            }
          },
          collectorResaleValue: { score: 9.0, badges: { en: ['EU Discontinued'], de: ['EU-Ende 2024'], ru: ['Снят в ЕС 2024'] } },
          weekendDailyUsability: { score: 8.1, badges: { en: ['5-Door Hatch'], de: ['5-Türer Alltag'], ru: ['5-дверный хэтч'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  paints: [
    { name: 'Performance Blue', code: 'XFB', hex: '#78b7d9', glow: 'rgba(120, 183, 217, 0.28)', isDefault: true },
    { name: 'Polar White', code: 'PYW', hex: '#f2f3f0', glow: 'rgba(242, 243, 240, 0.18)' },
    { name: 'Phantom Black Pearl', code: 'PAE', hex: '#15171c', glow: 'rgba(55, 65, 81, 0.22)' },
    { name: 'Shadow Grey', code: 'T2G', hex: '#6e757a', glow: 'rgba(110, 117, 122, 0.22)' },
    { name: 'Dark Knight Grey', code: 'YG7', hex: '#464b50', glow: 'rgba(70, 75, 80, 0.22)' },
    { name: 'Engine Red', code: 'JHR', hex: '#b51f29', glow: 'rgba(181, 31, 41, 0.22)' },
    { name: 'Sunset Red', code: 'WR6', hex: '#9e252e', glow: 'rgba(158, 37, 46, 0.22)' }
  ],
  inDepth: {
    defaultEngineId: '2.0-tgdi-280',
    defaultGroupKey: 'main',
    groups: {
      main: {
        verdict: {
          en: 'One of Europe’s most rewarding modern hot hatches — raw character, dramatic exhaust, forged 19" wheels, and genuine Nürburgring durability.',
          de: 'Einer der emotionalsten modernen Hot Hatches Europas — direkter Charakter, markanter Klappenauspuff, Schmiede-19" und hohe Standfestigkeit.',
          ru: 'Один из самых эмоциональных хот-хэтчей Европы — живой характер, громкий выхлоп, ковка 19" и выносливость на треке.'
        },
        stats: [{ source: 'N Community Data', value: 'Solid', note: 'Stout G4KH block; watch HPFP under tuned load.', tone: 'great' }],
        extendedChecks: {
          en: ['Check cold start & HPFP pressure', 'Verify unmodified ECU & 10k oil history', 'Inspect red caliper clearcoat & front splitter'],
          de: ['Kaltstart & HPFP-Druck prüfen', 'Serien-Software & 10-Tkm-Ölwechsel checken', 'Rote Bremssättel & Frontsplitter kontrollieren'],
          ru: ['Проверить холодный пуск и ТНВД', 'Сверить отсутствие чипа и масло раз в 10к', 'Осмотреть красные суппорты и сплиттер']
        }
      }
    },
    engineCosts: {
      '2.0-tgdi-280': { group: 'main', avgFuelL100: 9.3, fuelPrice: 1.86, tax: 218, ins: 1180, service: 520 }
    },
    trimsData: { trims: [], matrix: [] },
    marketData: {
      supplyDemand: { en: 'Strong German demand after 2024 EU end of production.', de: 'Sehr starke Nachfrage nach dem EU-Produktionsende 2024.', ru: 'Высокий спрос после снятия с продаж в ЕС в 2024 г.' },
      sweetSpot: { en: 'Unmodified 2021–2023 Performance FL in Performance Blue.', de: 'Unverbastelter 2021–2023 Performance FL in Performance Blue.', ru: 'Стоковый 2021–2023 Performance FL в цвете Performance Blue.' },
      outlook3to5yr: { en: 'Very resilient collector value floor.', de: 'Sehr stabiler Liebhaber-Restwert.', ru: 'Очень высокая остаточная стоимость.' }
    }
  }
});
