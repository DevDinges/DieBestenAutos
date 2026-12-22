// AutoDuel Enthusiast Vehicle File — Abarth 595 (312) 2012–2024
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'abarth-595-312',
    number: '13',
    carType: 'hot-hatch',
    gridOrder: 13,
    gridLabel: 'Abarth 595 (312)',
    yearMake: '2012-2024 ABARTH',
    shortTitle: '595 (312)',
    fullName: '2012-2024 Abarth 595 (312)',
    rarityClass: 'rarity-epic',
    drivetrain: 'FWD',
    image: 'assets/abarth-595-312.webp',
    defaultEngineId: '1.4-tjet-180',
    productionSite: {
      country: 'PL',
      en: 'Poland (Tychy)',
      de: 'Polen (Tychy)',
      ru: 'Польша (Тыхы)'
    },
    sharedSpecs: {
      engineName: '1.4L T-Jet (312A3000)',
      forcedInduction: '@turboPetrol',
      injection: '@port',
      clutchDmf: '@clutchDmf',
      driveline: 'FWD · Open / TTC (Opt. D.A.M. LSD)',
      timingDrive: '@belt',
      realWorldFuel: '7.2–8.0 L/100km',
      kerbWeight: '1,110 kg',
      powerToWeight: '6.17 kg/HP',
      sprint0100: '6.7 s',
      quarterMile: '14.8 s @ 154 km/h',
      sprint100200: '20.4 s',
      topSpeed: '225 km/h',
      peakTorque: '250 Nm',
      redlineRpm: '6,500 rpm · Turbo',
      gearbox: '5-Speed Manual (C510)',
      shiftFeel: { en: 'Chunky Mechanical 5-MT', de: 'Mechanische 5-Gang-Gasse', ru: 'Чёткая механическая 5-МКПП' },
      exhaustNote: { en: 'Quad Record Monza Valved', de: '4-Rohr Record Monza Klappe', ru: '4-трубный Record Monza с заслонкой' },
      chassisFeel: { en: 'Darty Short-Wheelbase B-Road Toy', de: 'Giftiges Kurven-Spielzeug', ru: 'Азартная короткобазная игрушка' },
      steeringRack: { en: 'Electric Sport-Weighted Rack', de: 'Elektrische Sport-Lenkung', ru: 'Электроусилитель с режимом Sport' },
      braking1000: '~33.8 m',
      brakeSetup: { en: '305 mm 4-Piston Brembo', de: '305 mm 4-Kolben Brembo', ru: '305 мм 4-поршневые Brembo' },
      tractionDiff: { en: 'TTC Electronic (Opt. D.A.M. LSD)', de: 'TTC (Opt. mech. D.A.M.-Sperre)', ru: 'TTC (опц. самоблок D.A.M.)' },
      trackCooling: { en: 'Dual Side Intercoolers (FMIC Rec.)', de: 'Dual-Seitenkühler (FMIC empfl.)', ru: 'Боковые интеркулеры (рек. FMIC)' },
      driverAidsOff: { en: 'Partial ESC (Full Off Mod Common)', de: 'ESP reduziert (Mod üblich)', ru: 'Частичное отключение ESP' },
      cabinMaterials: { en: 'Sabelt Carbon / Alcantara Buckets', de: 'Sabelt Carbon-/Alcantara-Schalen', ru: 'Ковши Sabelt карбон / алькантара' },
      bespokeHardware: { en: 'Brembo, Koni FSD & Monza Exhaust', de: 'Brembo, Koni FSD & Record Monza', ru: 'Brembo, Koni FSD и выхлоп Monza' },
      stage1Gain: '205 HP · 310 Nm',
      maxStageHp: '320+ HP (TD04 / GT2560R)',
      internalsLimit: '~280 HP / 350 Nm Stock Block',
      aftermarketSupport: { en: 'Massive EU & IT Tuning Scene', de: 'Riesiger EU-/IT-Teilemarkt', ru: 'Огромный европейский рынок тюнинга' },
      knownWeakPoints: { en: 'Heat soak, timing belt & Monza valve', de: 'Hitze, Zahnriemen & Monza-Klappe', ru: 'Нагрев, ремень ГРМ и клапан Monza' },
      trackConsumables: { en: '17" UHP Tyres · 305 mm Brembo Pads', de: '17"-Sportreifen · 305 mm Beläge', ru: 'Шины 17" UHP · Колодки Brembo 305 мм' },
      partsCostTier: { en: 'Low–Moderate Enthusiast Tier', de: 'Günstig–Mittel (Sport-Niveau)', ru: 'Доступный спорт-уровень' },
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demFast',
      rideTuning: { en: 'Firm Koni FSD Sport Dampers', de: 'Straffe Koni-FSD-Sportdämpfer', ru: 'Жёсткие Koni FSD' },
      bootVolume: '185 L / 550 L'
    },
    engines: [
      {
        id: '1.4-tjet-180',
        isDefault: true,
        fuelType: 'petrol',
        hp: 180,
        fullName: '2019 Abarth 595 Competizione 1.4 T-Jet',
        engineBadge: '1.4 T-Jet • 180 HP',
        engineSubLabel: {
          en: '1.4L Garrett GT1446 • 5-MT • 250 Nm',
          de: '1.4L Garrett GT1446 • 5-Gang • 250 Nm',
          ru: '1.4L Garrett GT1446 • 5-МКПП • 250 Н·м'
        },
        originalMsrp: { en: '€27,900', de: '27.900 €', ru: '€27,900' },
        estUsedPrice: '€19,500',
        rarityLabel: { en: 'Pocket Rocket Icon', de: 'Taschenraketen-Ikone', ru: 'Икона карманных ракет' },
        perkLabel: { en: 'Garrett GT1446 · Brembo & Record Monza', de: 'Garrett GT1446 · Brembo & Monza', ru: 'Garrett GT1446 · Brembo и Monza' },
        remarkablePositives: {
          en: [
            'Huge character from Record Monza exhaust and punchy 1.4 T-Jet',
            'Featherweight 1,110 kg chassis darts instantly through hairpins',
            'Massive tuning scene: easy 205 HP Stage 1 up to 300+ HP TD04',
            'Strong 4-piston Brembo brakes and optional Sabelt buckets',
            'Blue-chip future-classic resale after ICE production ended'
          ],
          de: [
            'Unvergleichlicher Charakter durch Record Monza und 1.4 T-Jet',
            'Nur 1.110 kg leicht — extrem wendig in engen Kurven',
            'Riesige Tuning-Szene: leicht 205 PS Stage 1 bis 300+ PS TD04',
            'Starke 4-Kolben-Brembo und optionale Sabelt-Schalen',
            'Top Sammler-Werterhalt nach Ende des Verbrenner-Abarth'
          ],
          ru: [
            'Неповторимая харизма выхлопа Record Monza и 1.4 T-Jet',
            'Лёгкий кузов 1 110 кг мгновенно заныривает в повороты',
            'Огромный тюнинг-рынок: легко 205 л.с. Stage 1 и 300+ TD04',
            'Мощные 4-поршневые Brembo и ковши Sabelt',
            'Коллекционная ликвидность после конца бензиновой серии'
          ]
        },
        notableNegatives: {
          en: [
            'Stock side-mount intercoolers heat soak on repeated laps',
            'Non-switchable ESC limits hard track-day slip angles',
            'High seating position and short 5th gear tire on motorways',
            'Unforgiving Koni ride over rough city tarmac',
            'Tiny 185 L boot limits weekend and track-wheel practicality'
          ],
          de: [
            'Serien-Seitenkühler verlieren bei langen Runden schnell Leistung',
            'ESP nicht voll abschaltbar im sportlichen Grenzbereich',
            'Hohe Sitzposition und kurzer 5. Gang ermüden auf der Autobahn',
            'Hartes Koni-Fahrwerk auf schlechten Straßen sehr straff',
            'Kleiner 185-L-Kofferraum schränkt Alltagsnutzen ein'
          ],
          ru: [
            'Штатные боковые интеркулеры быстро греются на треке',
            'ESC нельзя полностью выключить в стандарте',
            'Высокая посадка и короткая 5-я передача на трассе',
            'Жёсткая подвеска Koni на разбитых дорогах',
            'Маленький багажник 185 л для трек-дней'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 180,
            nm: 250,
            sprint0100: '6.7 s',
            sprint100200: '20.4 s',
            quarterMile: '14.8 s @ 154 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory Garrett GT1446 & Record Monza', de: 'Serien-Garrett GT1446 & Record Monza', ru: 'Заводской Garrett GT1446 и Record Monza' },
            notes: { en: 'Factory Competizione baseline.', de: 'Competizione-Serienzustand.', ru: 'Заводской эталон Competizione.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 205,
            nm: 310,
            sprint0100: '6.2 s',
            sprint100200: '16.8 s',
            quarterMile: '14.2 s @ 161 km/h',
            estCost: '€550–€850',
            riskTier: 'safe',
            mods: { en: 'ECU remap (98+ RON) + BMC panel filter', de: 'ECU-Software (98+ Oktan) + Sportfilter', ru: 'Прошивка ЭБУ (АИ-98/100) + фильтр' },
            notes: { en: 'Best Euro-per-HP gain on stock Garrett hardware.', de: 'Bestes Preis-Leistungs-Plus auf Serien-Hardware.', ru: 'Лучшая прибавка на штатном железе.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 225,
            nm: 340,
            sprint0100: '5.8 s',
            sprint100200: '14.6 s',
            quarterMile: '13.8 s @ 167 km/h',
            estCost: '€2,100–€3,200',
            riskTier: 'moderate',
            mods: { en: 'Front-mount intercooler, 200-cell downpipe, 390 cc injectors & map', de: 'Front-Ladeluftkühler, 200-Zeller-Downpipe, Düsen & Software', ru: 'Фронтальный кулер, даунпайп 200 яч., форсунки и софт' },
            notes: { en: 'Fixes heat soak completely; stock clutch nears its limit.', de: 'Behebt Hitzeprobleme komplett; Kupplung nah am Limit.', ru: 'Полностью решает перегрев; сцепление близко к пределу.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 265,
            nm: 370,
            sprint0100: '5.4 s',
            sprint100200: '11.9 s',
            quarterMile: '13.1 s @ 177 km/h',
            estCost: '€5,200–€7,500',
            riskTier: 'high',
            mods: { en: 'TD04HL hybrid turbo, forged clutch, FMIC, intake & exhaust', de: 'TD04HL-Upgrade-Lader, Sportkupplung, FMIC & Abgasanlage', ru: 'Турбина TD04HL, усиленное сцепление, FMIC и выхлоп' },
            notes: { en: 'Transforms the 595 into a genuine giant-killer; LSD strongly advised.', de: 'Macht den 595 zum echten Favoritenschreck; Sperre dringend empfohlen.', ru: 'Превращает 595 в убийцу спорткаров; желателен LSD.' }
          },
          {
            id: 'stage4',
            label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' },
            hp: 320,
            nm: 410,
            sprint0100: '5.1 s',
            sprint100200: '9.8 s',
            quarterMile: '12.5 s @ 188 km/h',
            estCost: '€9,500–€14,500',
            riskTier: 'extreme',
            mods: { en: 'Forged pistons/rods, GT2560R/TD04-19T, oil cooler & Bacci LSD', de: 'Schmiedekolben/-pleuel, großer Turbo, Ölkühler & Sperre', ru: 'Кованая поршневая, большой турбо, маслокулер и LSD' },
            notes: { en: 'Full built-engine pocket weapon; traction-limited below 100 km/h.', de: 'Voll aufgebautes Einzelstück; unter 100 km/h klar traktionslimitiert.', ru: 'Полностью собранный боевой мотор; предел зацепа до 100 км/ч.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 7.4, badges: { en: ['6.7s 0–100', '14.8s 1/4 Mile'], de: ['6,7s 0–100', '14,8s 1/4 Meile'], ru: ['6.7с 0–100', '14.8с квотер'] } },
          throttlePowerband: { score: 7.7, badges: { en: ['Garrett Top-End', 'Playful Boost'], de: ['Garrett-Druck', 'Lebhafter Turbo'], ru: ['Тяга Garrett', 'Живой наддув'] } },
          gearboxEngagement: { score: 7.5, badges: { en: ['Tough C510 5-MT', 'Missing 6th Gear'], de: ['Robuste C510', 'Kein 6. Gang'], ru: ['Крепкая C510', 'Нет 6-й передачи'] } },
          exhaustSoundCharacter: { score: 9.0, badges: { en: ['Record Monza', 'Big Overrun Drama'], de: ['Record Monza', 'Kult-Sound'], ru: ['Record Monza', 'Огонь по звуку'] } },
          corneringBalanceGrip: { score: 8.1, badges: { en: ['1,110 kg Darty', 'Short Wheelbase'], de: ['1.110 kg leicht', 'Kurzer Radstand'], ru: ['1 110 кг вес', 'Короткая база'] } },
          steeringFeedback: { score: 7.3, badges: { en: ['Quick City Rack', 'Light Elec. Feel'], de: ['Direkte Lenkung', 'Elektro-Gefühl'], ru: ['Острый руль', 'Электроусилитель'] } },
          brakingTrackFade: { score: 8.6, badges: { en: ['305 mm Brembo', 'Light Car Stops'], de: ['305 mm Brembo', 'Starke Verzög.'], ru: ['305 мм Brembo', 'Лёгкий вес'] } },
          trackHardwareCooling: { score: 6.8, badges: { en: ['FMIC Upgrade Rec.', 'Opt. D.A.M. LSD'], de: ['FMIC empfohlen', 'Opt. D.A.M.-Sperre'], ru: ['Нужен FMIC', 'Опц. LSD'] } },
          rawnessAnalogFeel: { score: 8.8, badges: { en: ['Unfiltered Drama', 'Short-Base Thrill'], de: ['Ungefiltert pur', 'Hoher Spaßfaktor'], ru: ['Живой характер', 'Чистый драйв'] } },
          drivingPositionCockpit: { score: 7.2, badges: { en: ['Sabelt Buckets', 'High Seat Mount'], de: ['Sabelt-Schalen', 'Hohe Position'], ru: ['Ковши Sabelt', 'Высокая посадка'] } },
          presenceSpecialness: { score: 9.2, badges: { en: ['Scorpion Icon', 'Collector Appeal'], de: ['Skorpion-Ikone', 'Sammler-Status'], ru: ['Икона Abarth', 'Харизма'] } },
          powerGainsPotential: { score: 8.5, badges: { en: ['+25 HP Stage 1', '320+ HP Ceiling'], de: ['+25 PS Stage 1', '320+ PS Limit'], ru: ['+25 л.с. Stage 1', 'До 320+ л.с.'] } },
          internalsHeadroom: { score: 8.1, badges: { en: ['Strong Iron Block', '350 Nm Stock Limit'], de: ['Grauguss-Block', '350 Nm Limit'], ru: ['Чугунный блок', 'Лимит 350 Н·м'] } },
          aftermarketEcosystem: { score: 9.0, badges: { en: ['Huge EU/IT Market', 'Easy Bolt-Ons'], de: ['Riesiger Markt', 'Günstige Teile'], ru: ['Огромный рынок', 'Много китов'] } },
          enthusiastReliability: {
            score: 8.2,
            badges: { en: ['Iron-Block T-Jet', 'Port Injection'], de: ['Grauguss T-Jet', 'Saugrohr-Einsp.'], ru: ['Чугунный T-Jet', 'Распред. впрыск'] },
            dossier: {
              en: {
                headline: 'Iron-block 1.4 T-Jet loves hard driving once intercooling and belt intervals are covered',
                strengths: ['No direct-injection carbon buildup; iron block takes 265–300+ HP reliably.'],
                watchouts: ['Timing belt every 5 years and heat soak from stock side intercoolers.'],
                beforeYouBuy: ['Verify timing belt invoice under 5 years', 'Inspect Brembo rotor lip and Record Monza exhaust valve', 'Check for clean, documented Stage 1/2 software'],
                trackAndTuningNotes: ['Fit a front-mount intercooler (FMIC) before repeated circuit sessions', 'Add DOT 4 Racing brake fluid and camber bolts to transform turn-in']
              },
              de: {
                headline: 'Grauguss-1.4-T-Jet liebt sportliche Gangart mit frischem Riemen und FMIC',
                strengths: ['Keine DI-Verkokung; Block steckt 265–300+ PS standfest weg.'],
                watchouts: ['Zahnriemen strikt alle 5 Jahre und Hitze durch Serien-Seitenkühler.'],
                beforeYouBuy: ['Zahnriemen-Rechnung (max. 5 Jahre) prüfen', 'Brembo-Scheiben & Record-Monza-Klappe checken', 'Auf seriöse, belegte Software achten'],
                trackAndTuningNotes: ['Vor langen Einsätzen auf der Rennstrecke Front-Ladeluftkühler nachrüsten', 'DOT 4 Racing Bremsflüssigkeit und Sturzschrauben verbessern die Balance deutlich']
              },
              ru: {
                headline: 'Чугунный 1.4 T-Jet обожает активную езду при свежем ремне и фронтальном кулере',
                strengths: ['Нет нагара прямого впрыска; блок держит 265–300+ л.с.'],
                watchouts: ['Ремень ГРМ каждые 5 лет и нагрев штатных боковых интеркулеров.'],
                beforeYouBuy: ['Проверить замену ремня ГРМ (до 5 лет)', 'Осмотреть диски Brembo и клапан Record Monza', 'Проверить наличие качественной документации на тюнинг'],
                trackAndTuningNotes: ['Для серии кругов обязателен фронтальный интеркулер (FMIC)', 'Тормозная жидкость DOT 4 Racing и развальные болты заметно улучшают вход']
              }
            }
          },
          consumablesPartsCost: {
            score: 7.4,
            badges: { en: ['17" UHP Tyres', '305 mm Brembo'], de: ['17"-Sportreifen', '305 mm Brembo'], ru: ['Шины 17" UHP', '305 мм Brembo'] },
            repairGuide: {
              routine: [
                { action: { en: 'Timing belt kit & water pump', de: 'Zahnriemen & Wasserpumpe', ru: 'Ремень ГРМ и помпа' }, when: { en: '120,000 km / 5 yrs', de: '120.000 km / 5 Jahre', ru: '120 000 км / 5 лет' }, cost: '€540–€760' },
                { action: { en: 'High-temp brake fluid & Monza valve lube', de: 'Sport-Bremsflüssigkeit & Klappenpflege', ru: 'Спорт-тормозуха и смазка клапана' }, when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' }, cost: '€140–€240' }
              ],
              critical: [
                { action: { en: '305 mm Brembo rotors & pads', de: '305-mm-Brembo-Scheiben & Beläge', ru: 'Диски Brembo 305 мм и колодки' }, when: { en: '50,000–90,000 km', de: '50.000–90.000 km', ru: '50–90 тыс. км' }, cost: '€580–€950', risk: { en: 'Vibration under hard braking', de: 'Lenkradflattern beim Bremsen', ru: 'Вибрации на торможении' }, damage: '€1,150+' }
              ]
            }
          },
          collectorResaleValue: { score: 9.2, badges: { en: ['Future Classic', 'End of ICE'], de: ['Klassiker-Status', 'Ende Verbrenner'], ru: ['Будущая классика', 'Конец ДВС'] } },
          weekendDailyUsability: { score: 5.8, badges: { en: ['Tiny 185L Boot', 'City Rocket'], de: ['185L Kofferraum', 'Stadt-Rakete'], ru: ['Багажник 185 л', 'Городская ракета'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  paints: [
    { name: 'Grigio Campovolo', code: '676/A', hex: '#8b9094', glow: 'rgba(139, 144, 148, 0.22)', isDefault: true },
    { name: 'Bianco Gara', code: '268/A', hex: '#f4f5f0', glow: 'rgba(244, 245, 240, 0.22)' },
    { name: 'Rosso Abarth', code: '111/A', hex: '#b81d24', glow: 'rgba(184, 29, 36, 0.24)' },
    { name: 'Giallo Modena', code: '258/A', hex: '#e7c11e', glow: 'rgba(231, 193, 30, 0.24)' },
    { name: 'Nero Scorpione', code: '876/B', hex: '#16181d', glow: 'rgba(60, 68, 82, 0.22)' },
    { name: 'Grigio Record', code: '695/A', hex: '#50555c', glow: 'rgba(80, 85, 92, 0.2)' },
    { name: 'Blu Podio', code: '599/B', hex: '#1f497d', glow: 'rgba(31, 73, 125, 0.22)' },
    { name: 'Verde Adrenalina', code: '348/A', hex: '#94bf2a', glow: 'rgba(148, 191, 42, 0.22)' }
  ],
  inDepth: {
    defaultEngineId: '1.4-tjet-180',
    defaultGroupKey: 'main',
    groups: {
      main: {
        verdict: {
          en: 'The Abarth 595 Competizione is pure Italian driving theatre in a 3.66 m shell: **loud, agile, and massively tunable**. The iron-block 1.4 T-Jet paired with a **Garrett GT1446** handles Stage 1–3 builds effortlessly.\n\nUpgrade the intercooler before heavy lapping, check **5-year timing belt history**, and enjoy one of Europe’s strongest **future-classic resale floors**.',
          de: 'Der Abarth 595 Competizione ist pures italienisches Kino auf 3,66 m Länge: **laut, giftig und extrem gut tunebar**. Der robuste **1.4 T-Jet mit Garrett GT1446** steckt Stage 1–3 spielend weg.\n\nVor intensiven Stints einen **Front-Ladeluftkühler** nachrüsten, den **5-Jahres-Zahnriemen** prüfen und einen der stabilsten **Sammler-Restwerte** genießen.',
          ru: 'Abarth 595 Competizione — чистый итальянский драйв в кузове 3,66 м: **громкий, резкий и отлично поддающийся тюнингу**. Чугунный **1.4 T-Jet с Garrett GT1446** легко держит Stage 1–3.\n\nПеред трек-днями поставьте **фронтальный интеркулер**, проверьте **ремень ГРМ (до 5 лет)** и наслаждайтесь отличной **коллекционной ликвидностью**.'
        },
        stats: [
          { source: 'Owner Survey', value: '97% Fun Factor', note: 'Peak emotional character per euro.', tone: 'great' },
          { source: 'Tuning Scene', value: '320+ HP Ready', note: 'Proven TD04 / GT2560R aftermarket ecosystem.', tone: 'great' },
          { source: 'Resale Trend', value: 'Blue-Chip Floor', note: 'End of ICE Abarth supports rising prices.', tone: 'great' }
        ],
        extendedChecks: {
          en: ['Verify 5-year timing belt & water pump receipt.', 'Check Brembo rotor lip and Record Monza exhaust valve movement.', 'Confirm stock tune or documented EU-legal Stage 1/2 parts.'],
          de: ['Zahnriemen- und Wasserpumpen-Rechnung (max. 5 Jahre) prüfen.', 'Brembo-Scheiben und Record-Monza-Klappe kontrollieren.', 'Auf Serienzustand oder eingetragene Stage-1/2-Teile achten.'],
          ru: ['Проверить замену ремня ГРМ и помпы (до 5 лет).', 'Осмотреть диски Brembo и клапан Record Monza.', 'Проверить документацию на любые прошивки и доработки.']
        }
      }
    },
    engineCosts: {
      '1.4-tjet-180': { group: 'main', avgFuelL100: 7.6, fuelPrice: 1.85, tax: 148, ins: 920, service: 410 }
    },
    trimsData: { trims: [], matrix: [] },
    marketData: {
      supplyDemand: {
        en: 'Very strong demand for unmodified Competizione manuals in Grigio Campovolo.',
        de: 'Sehr starke Nachfrage nach unverbastelten Competizione-Handschaltern in Grigio Campovolo.',
        ru: 'Очень высокий спрос на стоковые Competizione на механике в Grigio Campovolo.'
      },
      sweetSpot: {
        en: '2018–2022 facelift Competizione 180 HP manual (<60,000 km).',
        de: 'Baujahr 2018–2022 Facelift Competizione 180 PS Handschalter (<60.000 km).',
        ru: 'Рестайл 2018–2022 Competizione 180 л.с. на механике (<60 тыс. км).'
      },
      outlook3to5yr: {
        en: 'Rising collector floor following end of ICE Abarth production.',
        de: 'Steigender Sammlerwert nach Ende des Verbrenner-Abarth.',
        ru: 'Рост коллекционной цены после окончания выпуска бензинового Abarth.'
      }
    }
  }
});
