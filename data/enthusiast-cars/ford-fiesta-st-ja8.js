// AutoDuel Enthusiast Vehicle Data — ford-fiesta-st-ja8 (Slot #11)
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'ford-fiesta-st-ja8',
    number: '11',
    carType: 'hot-hatch',
    gridOrder: 11,
    gridLabel: 'Ford Fiesta ST (JA8)',
    yearMake: '2013-2017 FORD',
    shortTitle: 'FIESTA ST (JA8)',
    fullName: '2013-2017 Ford Fiesta ST (JA8)',
    rarityClass: 'rarity-epic',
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
      engineName: '1.6L EcoBoost ST (JTJA / JTJB / JTJC)',
      forcedInduction: '@turboPetrol',
      injection: '@injDirect',
      clutchDmf: '@clutchDmf',
      driveline: 'FWD · eTVC Torque Vectoring',
      timingDrive: '@belt',
      realWorldFuel: '7.0–8.0 L/100km',
      kerbWeight: '1,163 kg',
      powerToWeight: '6.39 kg/HP',
      sprint0100: '6.9 s',
      quarterMile: '14.8 s @ 154 km/h',
      sprint100200: '20.5 s',
      topSpeed: '223 km/h',
      peakTorque: '290 Nm (Overboost)',
      redlineRpm: '6,500 rpm · Turbo',
      gearbox: '6-Speed Manual (Ford IB6 / B6)',
      shiftFeel: { en: 'Crisp Short-Throw · Watch Slave Cyl.', de: 'Knackig kurz · Nehmerzylinder prüfen', ru: 'Чёткий короткий ход · Выжимной цил.' },
      exhaustNote: { en: 'Sport Exhaust + Cabin Symposer', de: 'Sportauspuff + Sound-Symposer', ru: 'Спорт-выхлоп + симпозер' },
      chassisFeel: { en: 'Playful Lift-Off · Benchmark FWD', de: 'Agiles Heck · Referenz-Frontantrieb', ru: 'Живая корма · Эталон FWD' },
      steeringRack: { en: 'Ultra-Quick Direct Electric Rack', de: 'Extrem direkte Sportlenkung', ru: 'Очень острая спортивная рейка' },
      braking1000: '~34.5 m',
      brakeSetup: { en: '278 mm Front / 253 mm Rear Discs', de: '278 mm vorn / 253 mm hinten', ru: '278 мм спереди / 253 мм сзади' },
      tractionDiff: { en: 'Brake-Based eTVC (No Mech LSD)', de: 'Elektronisches eTVC (ohne mech. Sperre)', ru: 'Электронный eTVC (без мех. LSD)' },
      trackCooling: { en: 'Small OEM Intercooler · Needs Upgrade', de: 'Kleiner Serien-LLK · Upgrade nötig', ru: 'Маленький сток-кулер · Нужен апгрейд' },
      driverAidsOff: { en: '3-Stage ESC (Normal / Sport / Full Off)', de: '3-Stufen-ESP (komplett abschaltbar)', ru: '3-режимная ESP (полное отключение)' },
      cabinMaterials: { en: 'Factory Recaro Sport Seats', de: 'Recaro-Sportsitze ab Werk', ru: 'Заводские кресла Recaro' },
      bespokeHardware: { en: '15 mm Lowered ST Chassis & Aero', de: '15 mm tieferes ST-Fahrwerk & Aero', ru: 'Занижение 15 мм и обвес ST' },
      stage1Gain: '215 HP · 330 Nm',
      maxStageHp: '315+ HP (Hybrid Turbo S280)',
      internalsLimit: '~330 HP / ~420 Nm Stock Block & Rods',
      aftermarketSupport: { en: 'Huge Scene (Mountune / Revo / Peron)', de: 'Riesige Szene (Mountune / Revo / Peron)', ru: 'Огромный рынок (Mountune / Revo / Peron)' },
      knownWeakPoints: { en: 'Heat Soak · RMM · Slave Cylinder', de: 'Hitze-LLK · Drehmomentstütze · Nehmerzyl.', ru: 'Перегрев впуска · Опора RMM · Выжимной' },
      trackConsumables: { en: '17" UHP Tyres · Track Pads & DOT 4', de: '17"-Sportreifen · Beläge & DOT 4', ru: 'Шины 17" UHP · Колодки и DOT 4' },
      partsCostTier: { en: 'Low–Moderate Enthusiast Tier', de: 'Günstiges Sport-Kostenniveau', ru: 'Доступный спорт-уровень' },
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demNiche',
      rideTuning: { en: 'Firm ST Dampers (15 mm Lower)', de: 'Straffe ST-Dämpfer (-15 mm)', ru: 'Жёсткие стойки ST (-15 мм)' },
      bootVolume: '290 L / 974 L'
    },
    engines: [
      {
        id: '1.6-ecoboost-st',
        isDefault: true,
        fuelType: 'petrol',
        hp: 182,
        fullName: '2013-2017 Ford Fiesta ST (1.6 EcoBoost)',
        engineBadge: '1.6L EcoBoost ST • 182 HP',
        engineSubLabel: {
          en: 'JTJA / JTJB • Dry Belt • eTVC • 6-MT • 290 Nm OB',
          de: 'JTJA / JTJB • Trockenriemen • eTVC • 6-Gang • 290 Nm OB',
          ru: 'JTJA / JTJB • Сухой ремень • eTVC • 6-МКПП • 290 Н·м OB'
        },
        originalMsrp: { en: '€20,640', de: '20.640 €', ru: '€20,640' },
        estUsedPrice: '€13,200',
        rarityLabel: { en: 'Pocket Rocket Icon', de: 'Pocket-Rocket-Ikone', ru: 'Икона хот-хэтчей' },
        perkLabel: { en: 'Recaro · Dry Belt · Huge Tuning Scene', de: 'Recaro · Trockenriemen · Top-Tuning', ru: 'Recaro · Сухой ремень · Тюнинг' },
        remarkablePositives: {
          en: [
            'Benchmark front-drive chassis with joyful lift-off rotation',
            'Light 1,163 kg kerb weight keeps consumable costs low',
            'Dry-belt 1.6L EcoBoost scales reliably to 300+ HP',
            'Factory Recaro seats and crisp 6-speed manual feel',
            'Massive Mountune, Revo, and hybrid turbo aftermarket'
          ],
          de: [
            'Referenz-Fronttriebler mit verspieltem Einlenkverhalten',
            'Leichte 1.163 kg halten Reifen- und Bremsenkosten niedrig',
            'Trockener 1.6L EcoBoost geht standfest bis über 300 PS',
            'Recaro-Sportsitze und knackiges 6-Gang-Getriebe ab Werk',
            'Riesiger Markt von Mountune, Revo und Hybrid-Turboladern'
          ],
          ru: [
            'Эталонный переднеприводный шасси с живой кормой',
            'Малый вес 1 163 кг бережёт шины и тормоза на треке',
            '1.6L EcoBoost на сухом ремне держит 300+ л.с.',
            'Заводские кресла Recaro и чёткая 6-ст. механика',
            'Огромный выбор Mountune, Revo и гибридных турбин'
          ]
        },
        notableNegatives: {
          en: [
            'Small stock intercooler heat-soaks after two hard pulls',
            'Brake-based eTVC cooks front pads fast on circuit days',
            'Soft stock rear motor mount causes severe wheel hop',
            'Internal clutch slave cylinder fails without warning',
            'Early 2013–2014 coolant recall must be verified'
          ],
          de: [
            'Kleiner Serien-LLK verliert schnell Leistung bei Hitze',
            'Elektronisches eTVC verschleißt Bremsbeläge auf der Rennstrecke',
            'Weiche Serien-Drehmomentstütze verursacht Wheel-Hop',
            'Innenliegender Kupplungsnehmerzylinder ist anfällig',
            'Kühlmittel-Rückruf bei 2013–2014ern zwingend prüfen'
          ],
          ru: [
            'Маленький сток-интеркулер греется после пары разгонов',
            'Электронный eTVC быстро перегревает передние колодки',
            'Мягкая стоковая опора RMM вызывает прыжки передка',
            'Внутренний выжимной цилиндр сцепления выходит из строя',
            'Важно проверить отзыв по охлаждению (2013–2014)'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 182,
            nm: 290,
            sprint0100: '6.9 s',
            sprint100200: '20.5 s',
            quarterMile: '14.8 s @ 154 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory ECU calibration & OEM hardware', de: 'Serien-Software & Werks-Hardware', ru: 'Заводская прошивка и железо' },
            notes: { en: 'Factory 200 HP overboost baseline.', de: 'Werkszustand mit 200 PS Overboost.', ru: 'Заводской эталон с овербустом 200 л.с.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1 / MP215', de: 'Stage 1 / MP215', ru: 'Stage 1 / MP215' },
            hp: 215,
            nm: 330,
            sprint0100: '6.4 s',
            sprint100200: '16.5 s',
            quarterMile: '14.3 s @ 160 km/h',
            estCost: '€650–€1,100',
            riskTier: 'safe',
            mods: { en: 'ECU remap (98+ RON) + panel intake filter + rear motor mount', de: 'ECU-Software (98+ Oktan) + Sportfilter + Drehmomentstütze', ru: 'Прошивка ЭБУ (АИ-98+) + фильтр + опора RMM' },
            notes: { en: 'Transforms mid-range pull cleanly on stock hardware.', de: 'Spürbar mehr Durchzug ohne Hardware-Risiko.', ru: 'Яркая прибавка на стоковом железе.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 235,
            nm: 365,
            sprint0100: '6.0 s',
            sprint100200: '14.2 s',
            quarterMile: '13.8 s @ 166 km/h',
            estCost: '€2,100–€3,100',
            riskTier: 'moderate',
            mods: { en: 'Front-mount intercooler, sports-cat downpipe, intake & Stage 2 tune', de: 'Größerer LLK, Downpipe mit Sportkat, Ansaugung & Stage-2-Map', ru: 'Фронтальный кулер, даунпайп, впуск и прошивка Stage 2' },
            notes: { en: 'Eliminates heat soak and maxes out the factory turbo.', de: 'Beseitigt Hitzestau und reizt den Serienturbo sauber aus.', ru: 'Убирает перегрев и полностью раскрывает сток-турбину.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3 (Hybrid)', de: 'Stage 3 (Hybrid)', ru: 'Stage 3 (Гибрид)' },
            hp: 300,
            nm: 410,
            sprint0100: '5.5 s',
            sprint100200: '10.9 s',
            quarterMile: '13.0 s @ 179 km/h',
            estCost: '€4,800–€6,900',
            riskTier: 'high',
            mods: { en: 'Hybrid turbo (e.g. X47R / S280), upgraded intercooler, exhaust & mechanical LSD', de: 'Hybrid-Turbolader (z. B. X47R / S280), LLK, Auspuff & mech. Sperre', ru: 'Гибридная турбина (X47R / S280), кулер, выхлоп и мех. LSD' },
            notes: { en: 'Stock block approaches safe torque ceiling; LSD and upgraded radiator strongly advised.', de: 'Nahe am Serienblock-Limit; mechanische Sperre und Kühler-Upgrade dringend empfohlen.', ru: 'Предел стокового блока; настоятельно рекомендуются LSD и доп. охлаждение.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 7.4, badges: { en: ['6.9s 0–100', '14.8s 1/4 Mile'], de: ['6,9s 0–100', '14,8s 1/4 Meile'], ru: ['6,9с до 100', '14,8с квотер'] } },
          throttlePowerband: { score: 7.9, badges: { en: ['290 Nm Overboost'], de: ['290 Nm Overboost'], ru: ['290 Н·м овербуст'] } },
          gearboxEngagement: { score: 8.4, badges: { en: ['Crisp 6-MT'], de: ['Knackige 6-MT'], ru: ['Чёткая 6-МКПП'] } },
          exhaustSoundCharacter: { score: 7.0, badges: { en: ['Symposer + Bark'], de: ['Symposer-Klang'], ru: ['Симпозер и рык'] } },
          corneringBalanceGrip: { score: 9.2, badges: { en: ['Playful Lift-Off'], de: ['Agiles Heck'], ru: ['Живая корма'] } },
          steeringFeedback: { score: 9.0, badges: { en: ['Quick Direct Rack'], de: ['Extrem direkt'], ru: ['Острейший руль'] } },
          brakingTrackFade: { score: 7.4, badges: { en: ['Upgrade Pads'], de: ['Beläge aufrüsten'], ru: ['Нужны колодки'] } },
          trackHardwareCooling: { score: 6.5, badges: { en: ['Small Stock IC'], de: ['Kleiner LLK'], ru: ['Малый кулер'] } },
          rawnessAnalogFeel: { score: 8.9, badges: { en: ['Pure Hot Hatch'], de: ['Puristischer Spaß'], ru: ['Чистый драйв'] } },
          drivingPositionCockpit: { score: 8.6, badges: { en: ['Recaro Buckets'], de: ['Recaro-Sitze'], ru: ['Кресла Recaro'] } },
          presenceSpecialness: { score: 8.2, badges: { en: ['ST Aero & Blue'], de: ['ST-Optik'], ru: ['Обвес ST'] } },
          powerGainsPotential: { score: 9.0, badges: { en: ['300+ HP Hybrid'], de: ['300+ PS Hybrid'], ru: ['300+ л.с. гибрид'] } },
          internalsHeadroom: { score: 8.1, badges: { en: ['~330 HP Stock'], de: ['~330 PS Serie'], ru: ['~330 л.с. сток'] } },
          aftermarketEcosystem: { score: 9.3, badges: { en: ['Huge EU/UK Scene'], de: ['Riesige Szene'], ru: ['Огромный рынок'] } },
          enthusiastReliability: {
            score: 7.6,
            badges: { en: ['Dry Belt 1.6L'], de: ['Trockenriemen 1.6L'], ru: ['Сухой ремень 1.6L'] },
            dossier: {
              en: {
                headline: 'Tunable dry-belt 1.6L EcoBoost — upgrade cooling before circuit laps',
                strengths: ['Strong stock internals safely handle 240–300 HP with proper fueling and cooling.', 'Dry timing belt avoids 1.0L EcoBoost wet-belt anxiety.'],
                watchouts: ['Stock intercooler heat-soaks rapidly; clutch slave cylinder and RMM wear early.'],
                beforeYouBuy: ['Verify 2013–2014 coolant-level sensor recall completion.', 'Check clutch engagement consistency and listen for clicking HVAC actuator.', 'Confirm tuning documentation and clean 98+ RON oil-change records.'],
                trackAndTuningNotes: ['Fit a larger front-mount intercooler, stiffer rear motor mount (RMM), and DOT 4 Racing fluid first.', 'A mechanical LSD (Quaife/MFactory) completely transforms corner-exit traction past 230 HP.']
              },
              de: {
                headline: 'Robuster 1.6L EcoBoost — Kühlung vor Trackdays aufrüsten',
                strengths: ['Kräftige Serien-Innereien tragen 240–300 PS mit sauberer Abstimmung und Kühlung.', 'Trockener Zahnriemen vermeidet das Ölbad-Risiko der 1.0L-Motoren.'],
                watchouts: ['Serien-LLK überhitzt schnell; Nehmerzylinder und Drehmomentstütze verschleißen früh.'],
                beforeYouBuy: ['Kühlmittelstand-Rückruf (2013–2014) prüfen.', 'Kupplungsdruckpunkt testen und auf Klackern der Klimaklappe achten.', 'Tuning-Dokumentation und 98+-Oktan-Servicehistorie prüfen.'],
                trackAndTuningNotes: ['Zuerst größeren Ladeluftkühler, straffere Drehmomentstütze (RMM) und DOT 4 Racing verbauen.', 'Ab 230 PS verwandelt eine mechanische Sperre (Quaife/MFactory) die Traktion komplett.']
              },
              ru: {
                headline: 'Крепкий 1.6L EcoBoost — улучшите охлаждение перед треком',
                strengths: ['Заводское железо уверенно держит 240–300 л.с. при хорошем охлаждении.', 'Сухой ремень ГРМ избавлен от проблем мокрого ремня 1.0L.'],
                watchouts: ['Стоковый кулер быстро греется; выжимной цилиндр и опора RMM изнашиваются раньше.'],
                beforeYouBuy: ['Проверьте отзыв по датчику охлаждения (2013–2014).', 'Оцените педаль сцепления и щелчки климата.', 'Проверьте документы на прошивку и историю ТО.'],
                trackAndTuningNotes: ['В первую очередь ставьте увеличенный интеркулер, жёсткую опору RMM и DOT 4 Racing.', 'Выше 230 л.с. механическая блокировка (Quaife/MFactory) радикально улучшает выход из поворотов.']
              }
            }
          },
          consumablesPartsCost: {
            score: 8.6,
            badges: { en: ['Cheap 17" Tyres'], de: ['Günstige 17"-Reifen'], ru: ['Доступные 17" шины'] },
            repairGuide: {
              routine: [{ action: { en: 'Dry timing belt kit & water pump', de: 'Trockener Zahnriemen & Wasserpumpe', ru: 'Сухой ремень ГРМ и помпа' }, when: { en: '125,000 km / 8–10 yrs', de: '125.000 km / 8–10 Jahre', ru: '125 000 км / 8–10 лет' }, cost: '€650–€920' }],
              critical: [
                { action: { en: 'Clutch slave cylinder & rear motor mount', de: 'Kupplungsnehmerzylinder & Drehmomentstütze', ru: 'Выжимной цилиндр и опора RMM' }, when: { en: '80,000–150,000 km', de: '80.000–150.000 km', ru: '80–150 тыс. км' }, cost: '€850–€1,450', risk: { en: 'Loss of clutch engagement', de: 'Ausfall der Kupplung', ru: 'Потеря выжима сцепления' }, damage: '€1,500–€2,200' }
              ]
            }
          },
          collectorResaleValue: { score: 8.8, badges: { en: ['Cult Icon Floor'], de: ['Kult-Wertanlage'], ru: ['Культовая цена'] } },
          weekendDailyUsability: { score: 7.4, badges: { en: ['Firm 3-Door Hatch'], de: ['Straffer 3-Türer'], ru: ['Жёсткая 3-дверка'] } }
        }
      },
      {
        id: '1.6-ecoboost-st200',
        fuelType: 'petrol',
        hp: 200,
        fullName: '2016-2017 Ford Fiesta ST200 (1.6 EcoBoost)',
        engineBadge: '1.6L EcoBoost ST200 • 200 HP',
        engineSubLabel: {
          en: 'JTJC • 4.06:1 Short Final Drive • 6-MT • 320 Nm OB',
          de: 'JTJC • Kurze 4,06:1-Achse • 6-Gang • 320 Nm OB',
          ru: 'JTJC • Короткая пара 4.06:1 • 6-МКПП • 320 Н·м OB'
        },
        originalMsrp: { en: '€24,640', de: '24.640 €', ru: '€24,640' },
        estUsedPrice: '€16,800',
        rarityLabel: { en: 'Limited Run-Out', de: 'Limitiertes Sondermodell', ru: 'Лимитированная серия' },
        perkLabel: { en: '215 HP OB · 4.06:1 · Storm Grey', de: '215 PS OB · 4,06:1 · Storm Grey', ru: '215 л.с. OB · 4.06:1 · Storm Grey' },
        remarkablePositives: {
          en: [
            'Factory 200 HP / 215 HP overboost & 320 Nm torque',
            'Shorter 4.06:1 final drive accelerates hard in every gear',
            'Final-year damper and steering tweaks feel razor-sharp',
            'Exclusive Storm Grey paint & silver-stitch Recaro seats',
            'Limited production drives collector-grade resale floor'
          ],
          de: [
            'Ab Werk 200 PS / 215 PS Overboost und 320 Nm',
            'Kürzere 4,06:1-Achsübersetzung zieht in jedem Gang giftiger',
            'Feingeschliffene Dämpfer und Lenkung der letzten Serie',
            'Exklusives Storm Grey & Teil-Leder-Recaros mit Silbernaht',
            'Limitierte Stückzahl sorgt für Sammler-Werterhalt'
          ],
          ru: [
            'Заводские 200 л.с. / 215 овербуст и 320 Н·м',
            'Короткая главная пара 4.06:1 для взрывного темпа',
            'Финальная доводка стоек и рулевой рейки',
            'Эксклюзив Storm Grey и спецсерия Recaro',
            'Ограниченный тираж держит коллекционный пол'
          ]
        },
        notableNegatives: {
          en: [
            'Significant €3k–€4k premium over standard Fiesta ST',
            'Modifying a rare ST200 hurts collector resale value',
            'Small stock intercooler still heat-soaks on track days',
            'Shorter gearing raises motorway RPM slightly',
            'Internal clutch slave cylinder remains a weak point'
          ],
          de: [
            'Deutlicher Aufpreis von 3–4 T€ gegenüber normalem ST',
            'Starkes Tuning mindert den Sammlerwert des ST200',
            'Kleiner Serien-LLK überhitzt weiterhin bei Trackdays',
            'Kürzere Achse hebt Autobahndrehzahl spürbar an',
            'Innenliegender Nehmerzylinder bleibt Schwachpunkt'
          ],
          ru: [
            'Заметная переплата €3–4 тыс. к обычному ST',
            'Жёсткий тюнинг снижает коллекционную ценность ST200',
            'Маленький кулер всё равно греется на треке',
            'Короткая пара повышает обороты на трассе',
            'Выжимной цилиндр остаётся слабым местом'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock ST200', de: 'Serie ST200', ru: 'Сток ST200' },
            hp: 200,
            nm: 320,
            sprint0100: '6.7 s',
            sprint100200: '18.2 s',
            quarterMile: '14.5 s @ 157 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory JTJC calibration & 4.06:1 final drive', de: 'Werks-JTJC-Software & 4,06:1-Achse', ru: 'Заводская прошивка JTJC и пара 4.06:1' },
            notes: { en: 'Keep stock for best collector value.', de: 'Für maximalen Sammlerwert seriennah halten.', ru: 'Держать в стоке для максимальной цены.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 225,
            nm: 350,
            sprint0100: '6.2 s',
            sprint100200: '15.4 s',
            quarterMile: '14.0 s @ 162 km/h',
            estCost: '€650–€950',
            riskTier: 'safe',
            mods: { en: 'ECU remap (98+ RON) + panel filter + RMM', de: 'ECU-Software (98+ Oktan) + Filter + RMM', ru: 'Прошивка ЭБУ (АИ-98+) + фильтр + RMM' },
            notes: { en: 'Easily reversible software upgrade.', de: 'Einfach rückrüstbare Software-Optimierung.', ru: 'Легко обратимая доработка.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 242,
            nm: 375,
            sprint0100: '5.8 s',
            sprint100200: '13.6 s',
            quarterMile: '13.6 s @ 168 km/h',
            estCost: '€2,100–€3,100',
            riskTier: 'moderate',
            mods: { en: 'Intercooler, downpipe, intake & Stage 2 map', de: 'LLK, Downpipe, Ansaugung & Stage 2', ru: 'Кулер, даунпайп, впуск и Stage 2' },
            notes: { en: 'Maximizes stock turbo with zero heat soak.', de: 'Nutzt den Serienturbo ohne Hitzestau voll aus.', ru: 'Максимум сток-турбины без перегрева.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 7.7, badges: { en: ['6.7s 0–100', '4.06:1 Short'], de: ['6,7s 0–100', '4,06:1 kurz'], ru: ['6,7с до 100', 'Пара 4.06:1'] } },
          throttlePowerband: { score: 8.3, badges: { en: ['320 Nm Overboost'], de: ['320 Nm Overboost'], ru: ['320 Н·м овербуст'] } },
          gearboxEngagement: { score: 8.6, badges: { en: ['4.06:1 Short 6-MT'], de: ['Kurze 6-MT'], ru: ['Короткая 6-МКПП'] } },
          exhaustSoundCharacter: { score: 7.2, badges: { en: ['Symposer + Bark'], de: ['Symposer-Klang'], ru: ['Симпозер и рык'] } },
          corneringBalanceGrip: { score: 9.4, badges: { en: ['ST200 Dampers'], de: ['ST200-Dämpfer'], ru: ['Стойки ST200'] } },
          steeringFeedback: { score: 9.2, badges: { en: ['Razor-Sharp Rack'], de: ['Messerscharf'], ru: ['Острейший руль'] } },
          brakingTrackFade: { score: 7.5, badges: { en: ['Upgrade Pads'], de: ['Beläge aufrüsten'], ru: ['Нужны колодки'] } },
          trackHardwareCooling: { score: 6.7, badges: { en: ['Small Stock IC'], de: ['Kleiner LLK'], ru: ['Малый кулер'] } },
          rawnessAnalogFeel: { score: 9.1, badges: { en: ['Peak JA8 Analog'], de: ['Top JA8-Gefühl'], ru: ['Пик аналоговости'] } },
          drivingPositionCockpit: { score: 8.8, badges: { en: ['Silver-Stitch Recaro'], de: ['Recaro Silbernaht'], ru: ['Recaro ST200'] } },
          presenceSpecialness: { score: 9.2, badges: { en: ['Storm Grey Ltd.'], de: ['Storm Grey Limit.'], ru: ['Лимитка Storm Grey'] } },
          powerGainsPotential: { score: 8.9, badges: { en: ['300+ HP Hybrid'], de: ['300+ PS Hybrid'], ru: ['300+ л.с. гибрид'] } },
          internalsHeadroom: { score: 8.2, badges: { en: ['~330 HP Stock'], de: ['~330 PS Serie'], ru: ['~330 л.с. сток'] } },
          aftermarketEcosystem: { score: 9.2, badges: { en: ['Huge EU/UK Scene'], de: ['Riesige Szene'], ru: ['Огромный рынок'] } },
          enthusiastReliability: {
            score: 7.7,
            badges: { en: ['Late Euro 6 1.6L'], de: ['Später Euro 6'], ru: ['Поздний Euro 6'] },
            dossier: {
              en: {
                headline: 'Collector ST200 — keep hardware reversible to protect value',
                strengths: ['Later Euro 6 production benefits from revised cooling hoses and suspension refinement.'],
                watchouts: ['Heavy modifications erode collector value compared with a standard ST.'],
                beforeYouBuy: ['Confirm original Storm Grey paint and ST200 paperwork.', 'Check clutch pedal feel and dry timing belt age.'],
                trackAndTuningNotes: ['If tracking, keep OEM parts boxed so the car can always return to stock ST200 spec.']
              },
              de: {
                headline: 'Sammler-ST200 — Umbauten rückrüstbar halten',
                strengths: ['Späte Euro-6-Serie mit fein abgestimmten Dämpfern und Kühlung.'],
                watchouts: ['Starkes Tuning schmälert den Sammlerwert spürbar.'],
                beforeYouBuy: ['Original-Storm-Grey und ST200-Papiere prüfen.', 'Kupplungsdruckpunkt und Zahnriemen-Alter kontrollieren.'],
                trackAndTuningNotes: ['Serienteile für eventuellen Rückbau unbedingt aufbewahren.']
              },
              ru: {
                headline: 'Коллекционный ST200 — сохраняйте возможность возврата в сток',
                strengths: ['Финальная серия Euro 6 с доработанным охлаждением и стойками.'],
                watchouts: ['Глубокий тюнинг сильно бьёт по коллекционной цене.'],
                beforeYouBuy: ['Проверьте оригинальность Storm Grey и документы ST200.', 'Оцените педаль сцепления и возраст ремня ГРМ.'],
                trackAndTuningNotes: ['Сохраняйте все заводские детали для возврата в сток при продаже.']
              }
            }
          },
          consumablesPartsCost: {
            score: 8.5,
            badges: { en: ['Cheap 17" Tyres'], de: ['Günstige 17"-Reifen'], ru: ['Доступные 17" шины'] },
            repairGuide: {
              routine: [{ action: { en: 'Dry timing belt kit & water pump', de: 'Trockener Zahnriemen & Wasserpumpe', ru: 'Сухой ремень ГРМ и помпа' }, when: { en: '125,000 km / 8–10 yrs', de: '125.000 km / 8–10 Jahre', ru: '125 000 км / 8–10 лет' }, cost: '€650–€920' }],
              critical: []
            }
          },
          collectorResaleValue: { score: 9.4, badges: { en: ['Blue-Chip ST'], de: ['Top-Sammlerwert'], ru: ['Коллекционный топ'] } },
          weekendDailyUsability: { score: 7.3, badges: { en: ['Firm 3-Door Hatch'], de: ['Straffer 3-Türer'], ru: ['Жёсткая 3-дверка'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  paints: [
    { name: 'Spirit Blue', code: 'OEM-SB', hex: '#0d56a6', glow: 'rgba(13, 86, 166, 0.24)', isDefault: true },
    { name: 'Frozen White', code: 'OEM-FW', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.16)' },
    { name: 'Race Red', code: 'OEM-RR', hex: '#c01c28', glow: 'rgba(192, 28, 40, 0.22)' },
    { name: 'Molten Orange Metallic', code: 'OEM-MO', hex: '#d44c1c', glow: 'rgba(212, 76, 28, 0.24)' },
    { name: 'Panther Black Metallic', code: 'OEM-PB', hex: '#191c22', glow: 'rgba(55, 65, 81, 0.20)' },
    { name: 'Storm Grey (ST200)', code: 'OEM-SG', hex: '#6c757d', glow: 'rgba(108, 117, 125, 0.22)' }
  ],
  inDepth: {
    defaultEngineId: '1.6-ecoboost-st',
    defaultGroupKey: 'main',
    groups: {
      main: {
        verdict: {
          en: 'The **Ford Fiesta ST (JA8)** is widely praised as the **purest B-segment hot hatch** of its era. Light, affordable to run, and backed by a massive tuning ecosystem, it rewards both daily canyon carvers and dedicated track builders. Hunt down a clean, unmolested example or the collectible **ST200** for long-term value.',
          de: 'Der **Ford Fiesta ST (JA8)** gilt als der **puristischste Kompaktsportler** seiner Zeit. Leicht, bezahlbar im Unterhalt und mit riesiger Tuning-Szene begeistert er im Alltag wie auf der Strecke. Originale ST oder der seltene **ST200** sichern langfristigen Werterhalt.',
          ru: '**Ford Fiesta ST (JA8)** признан **самым честным хот-хэтчем** своего времени. Лёгкий, доступный в содержании и с огромным рынком тюнинга, он одинаково радует на серпантине и треке. Чистый сток или редкий **ST200** — отличная инвестиция в удовольствие.'
        },
        stats: [
          { source: 'Driver Acclaim', value: 'Iconic FWD', note: 'Benchmark B-segment hot-hatch agility.', tone: 'great' },
          { source: 'Tuning Scene', value: '300+ HP Ready', note: 'Huge EU/UK Mountune, Revo & hybrid turbo support.', tone: 'great' }
        ],
        extendedChecks: {
          en: ['Verify 2013–2014 coolant-level sensor recall.', 'Check clutch slave cylinder and rear motor mount condition.', 'Inspect Recaro seat bolsters and prior tuning paperwork.'],
          de: ['Kühlmittelstand-Rückruf (2013–2014) prüfen.', 'Kupplungsnehmerzylinder und Drehmomentstütze kontrollieren.', 'Recaro-Wangen und Tuning-Nachweise prüfen.'],
          ru: ['Проверьте отзыв по датчику охлаждения (2013–2014).', 'Осмотрите выжимной цилиндр и опору RMM.', 'Проверьте боковины Recaro и документы на тюнинг.']
        }
      }
    },
    engineCosts: {
      '1.6-ecoboost-st': { group: 'main', avgFuelL100: 7.5, fuelPrice: 1.82, tax: 122, ins: 840, service: 380 },
      '1.6-ecoboost-st200': { group: 'main', avgFuelL100: 7.7, fuelPrice: 1.82, tax: 128, ins: 890, service: 410 }
    },
    trimsData: { trims: [], matrix: [] },
    marketData: {
      supplyDemand: { en: 'Strong enthusiast demand; clean unmodified ST & ST200 examples sell fast.', de: 'Hohe Nachfrage unter Kennern; originale ST und ST200 sind schnell verkauft.', ru: 'Высокий спрос; стоковые ST и ST200 быстро находят новых владельцев.' },
      sweetSpot: { en: '2015–2017 ST with Recaro leather/cloth & full history (€13,000–€15,500).', de: '2015–2017er ST mit Recaros und sauberer Historie (13.000–15.500 €).', ru: '2015–2017 ST с Recaro и полной историей (€13 000–15 500).' },
      outlook3to5yr: { en: 'Firm classic floor backed by last-of-its-kind analog FWD charm.', de: 'Sehr stabiler Klassiker-Boden durch analoges Fahrerlebnis.', ru: 'Крепкий коллекционный пол благодаря аналоговому характеру.' }
    }
  }
});
