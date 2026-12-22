// AutoDuel Enthusiast Vehicle Data — bmw-m135i-m140i-f20 (Slot #08)
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'bmw-m135i-m140i-f20',
    number: '08',
    carType: 'hot-hatch',
    gridOrder: 8,
    gridLabel: 'BMW M135i / M140i (F20)',
    yearMake: '2012-2019 BMW',
    shortTitle: 'M135i / M140i (F20)',
    fullName: '2012-2019 BMW M135i / M140i (F20)',
    rarityClass: 'rarity-legendary',
    drivetrain: 'RWD',
    image: 'assets/bmw-m135i-m140i-f20.webp',
    defaultEngineId: 'm140i-b58-340',
    productionSite: {
      country: 'DE',
      en: 'Germany (Leipzig / Regensburg)',
      de: 'Deutschland (Leipzig / Regensburg)',
      ru: 'Германия (Лейпциг / Регенсбург)'
    },
    sharedSpecs: {
      engineName: '3.0L Inline-6 Turbo',
      forcedInduction: '@turbo',
      injection: '@direct',
      clutchDmf: '@torqueConv',
      driveline: 'RWD · Open Diff (Opt. M Perf. LSD / xDrive)',
      timingDrive: '@chain',
      realWorldFuel: '8.8–10.6 L/100km',
      kerbWeight: '1,450 kg',
      powerToWeight: '4.26 kg/HP',
      sprint0100: '4.6 s',
      quarterMile: '12.9 s @ 176 km/h',
      sprint100200: '10.6 s',
      topSpeed: '250 km/h',
      peakTorque: '500 Nm @ 1,520 rpm',
      redlineRpm: '7,000 rpm · TwinScroll Turbo',
      gearbox: 'ZF 8HP50 Sport Auto (Opt. 6-MT)',
      shiftFeel: {
        en: 'Snappy Paddle Shifts · xHP Flash Support',
        de: 'Blitzschnelle Wippen · xHP-Support',
        ru: 'Быстрые лепестки · Поддержка xHP'
      },
      exhaustNote: {
        en: 'Deep Inline-6 Rumble (Pre-07/2018 Non-OPF)',
        de: 'Satter R6-Klang (Vor-OPF bis 07/2018)',
        ru: 'Басовитый звук R6 (до 07/2018 без OPF)'
      },
      chassisFeel: {
        en: 'Playful 50:50 RWD · Opt. Adaptive M',
        de: 'Lebendige 50:50-Heckbalance · Opt. Adaptiv-M',
        ru: 'Живой баланс 50:50 · Опц. Adaptiv-M'
      },
      steeringRack: {
        en: 'Variable Sport EPS Rack',
        de: 'Variable Sportlenkung (EPS)',
        ru: 'Переменная спорт-рейка (EPS)'
      },
      braking1000: '~33.5 m',
      brakeSetup: {
        en: '340 mm 4-Piston Front · 345 mm Rear',
        de: '340 mm 4-Kolben vorn · 345 mm hinten',
        ru: '340 мм 4-поршн. спереди · 345 мм сзади'
      },
      tractionDiff: {
        en: 'Open Diff Std. (M Perf. / Drexler LSD Rec.)',
        de: 'Offenes Diff (M-Performance-/Drexler-Sperre empf.)',
        ru: 'Свободный дифф. (рек. LSD M Perf. / Drexler)'
      },
      trackCooling: {
        en: 'Strong Water-to-Air IC (B58) · Aux Pads Rec.',
        de: 'Wasser-LLK (B58) · Sportbeläge empf.',
        ru: 'Водяной интеркулер (B58) · Нужны спорт-колодки'
      },
      driverAidsOff: {
        en: 'DSC Sport+ · Full DSC Off Available',
        de: 'DSC Sport+ · DSC komplett abschaltbar',
        ru: 'Режим DSC Sport+ · Полное отключение'
      },
      cabinMaterials: {
        en: 'Alcantara M Sport Seats · Thick M Wheel',
        de: 'Alcantara-M-Sportsitze · Dickes M-Lenkrad',
        ru: 'Спортивные кресла Alcantara · Руль M'
      },
      bespokeHardware: {
        en: 'Only Longitudinal I6 RWD Hatchback Ever',
        de: 'Einziger R6-Heckantrieb-Kompaktwagen',
        ru: 'Единственный хэтчбек R6 с задним приводом'
      },
      stage1Gain: '420 HP · 600 Nm (B58)',
      maxStageHp: '650+ HP (Pure800 / Hybrid Turbo)',
      internalsLimit: '~600+ HP Stock B58 Block',
      aftermarketSupport: {
        en: 'Massive MHD / BM3 / xHP / KW / Pure Scene',
        de: 'Riesige MHD-, BM3-, xHP-, KW- & Pure-Szene',
        ru: 'Огромный рынок MHD / BM3 / xHP / KW / Pure'
      },
      knownWeakPoints: {
        en: 'Open Diff · Oil Filter Housing · Chargepipe (N55)',
        de: 'Offenes Diff · Ölfiltergehäuse · Chargepipe (N55)',
        ru: 'Свободный дифф. · Корпус фильтра · Пайп (N55)'
      },
      trackConsumables: {
        en: '18" 225/245 UHP Tyres · 340mm Pads',
        de: '18" 225/245 Sportreifen · 340mm Beläge',
        ru: 'Шины 18" 225/245 UHP · Колодки 340мм'
      },
      partsCostTier: {
        en: 'Moderate–High German Performance',
        de: 'Mittel–Hohes Sport-Kostenniveau',
        ru: 'Средне-высокий спорт-уровень'
      },
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demFast',
      rideTuning: {
        en: 'Adaptive M Spread (Firm Standard)',
        de: 'Gute Adaptiv-M-Spreizung (Serie straff)',
        ru: 'Хороший диапазон Adaptiv-M'
      },
      bootVolume: '360 L / 1,200 L'
    },
    engines: [
      {
        id: 'm140i-b58-340',
        isDefault: true,
        fuelType: 'petrol',
        hp: 340,
        fullName: '2016-2019 BMW M140i (B58B30)',
        engineBadge: 'M140i (3.0T B58) • 340 HP',
        engineSubLabel: {
          en: 'B58B30 Closed-Deck Turbo I6 • ZF 8HP50 / 6-MT • 500 Nm',
          de: 'B58B30 Closed-Deck Turbo-R6 • ZF 8HP50 / 6-Gang • 500 Nm',
          ru: 'B58B30 Турбо-R6 • ZF 8HP50 / 6-МКПП • 500 Н·м'
        },
        originalMsrp: { en: '€43,950', de: '43.950 €', ru: '€43,950' },
        estUsedPrice: '€30,500',
        rarityLabel: { en: 'Tuning Icon', de: 'Tuning-Ikone', ru: 'Икона тюнинга' },
        perkLabel: { en: 'Closed-Deck B58 · Massive Stage 1–4 Headroom', de: 'Closed-Deck-B58 · Enormes Stage-1–4-Potenzial', ru: 'Закрытый блок B58 · Огромный потенциал' },
        remarkablePositives: {
          en: [
            'Closed-deck B58 block easily handles 450–600+ HP',
            'Instant 4.6s sprint and brutal 100–200 km/h pull',
            'Only longitudinal inline-6 RWD hatchback ever built',
            'MHD / Bootmod3 / xHP flash ecosystem is unmatched',
            'Blue-chip collector demand keeps resale rock solid'
          ],
          de: [
            'Closed-Deck-B58 verträgt mühelos 450–600+ PS',
            'Brutaler 4,6-s-Sprint und starker 100–200-Durchzug',
            'Einziger R6-Heckantrieb-Kompaktwagen weltweit',
            'Unübertroffene MHD-, BM3- & xHP-Tuning-Szene',
            'Höchste Sammler-Nachfrage und minimaler Wertverlust'
          ],
          ru: [
            'Закрытый блок B58 легко держит 450–600+ л.с.',
            'Мощнейший разгон 4,6 с и быстрые 100–200 км/ч',
            'Единственный заднеприводный хэтчбек с R6',
            'Лучшая экосистема прошивок MHD / BM3 / xHP',
            'Минимальная потеря цены на вторичном рынке'
          ]
        },
        notableNegatives: {
          en: [
            'No factory LSD — open diff struggles in wet corners',
            'Soft stock suspension rolls noticeably on hard circuits',
            'Plastic oil filter housing & vent hose age past 90k km',
            '07/2018+ OPF models sound noticeably more muted',
            'Rear axle traction limits launches without wider tyres'
          ],
          de: [
            'Keine Seriensperre — offenes Diff bei Nässe überfordert',
            'Serienfahrwerk neigt sich auf der Rennstrecke spürbar',
            'Ölfiltergehäuse & Entlüftungsschlauch ab 90 Tkm prüfen',
            'OPF-Modelle ab 07/2018 klingen deutlich gedämpfter',
            'Hinterachse verliert ohne breitere Reifen schnell Grip'
          ],
          ru: [
            'Нет заводской блокировки — буксует в мокрых поворотах',
            'Стоковая подвеска мягковата для жёсткого трека',
            'Корпус маслофильтра и трубка ОЖ стареют к 90 тыс. км',
            'Версии 07/2018+ с фильтром OPF тише по выхлопу',
            'Ограниченный зацеп на старте на узких шинах'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 340,
            nm: 500,
            sprint0100: '4.6 s',
            sprint100200: '10.6 s',
            quarterMile: '12.9 s @ 176 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory B58 calibration & stock hardware', de: 'Serien-Software & Werks-Hardware', ru: 'Заводская прошивка и железо' },
            notes: { en: 'Factory baseline — very strong midrange even bone stock.', de: 'Serienzustand — schon ab Werk sehr druckvoll.', ru: 'Заводской эталон с мощной серединой.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 420,
            nm: 600,
            sprint0100: '4.2 s',
            sprint100200: '8.5 s',
            quarterMile: '12.2 s @ 187 km/h',
            estCost: '€600–€900',
            riskTier: 'safe',
            mods: { en: 'MHD / BM3 ECU flash (98 RON) + xHP ZF8 Stage 2', de: 'MHD / BM3 ECU-Map (98 Oktan) + xHP ZF8 Stage 2', ru: 'Прошивка MHD / BM3 (АИ-98) + xHP Stage 2' },
            notes: { en: 'Best Euro-per-HP mod on earth — huge instant jump.', de: 'Bestes Preis-Leistungs-Upgrade ohne Hardware-Umbau.', ru: 'Лучший прирост мощности за свои деньги.' }
          },
          {
            id: 'stage2Plus',
            label: { en: 'Stage 2+', de: 'Stage 2+', ru: 'Stage 2+' },
            hp: 480,
            nm: 680,
            sprint0100: '3.9 s',
            sprint100200: '7.4 s',
            quarterMile: '11.6 s @ 196 km/h',
            estCost: '€2,400–€3,600',
            riskTier: 'moderate',
            mods: { en: 'B58TU HPFP, sport downpipe (200-cell), intake & custom map', de: 'B58TU-Hochdruckpumpe, 200-Zeller-Downpipe & Abstimmung', ru: 'ТНВД B58TU, даунпайп 200 ячеек и настройка' },
            notes: { en: 'Requires mechanical LSD and quality tyres to use safely.', de: 'Sperrdifferenzial und Top-Reifen dringend empfohlen.', ru: 'Настоятельно рекомендуются блокировка LSD и цепкие шины.' }
          },
          {
            id: 'stage4',
            label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' },
            hp: 640,
            nm: 760,
            sprint0100: '3.5 s',
            sprint100200: '5.8 s',
            quarterMile: '10.9 s @ 210 km/h',
            estCost: '€9,500–€14,000',
            riskTier: 'high',
            mods: { en: 'Pure800 hybrid turbo, Dorch Stage 2 HPFP, port/meth & built cooling', de: 'Pure800-Upgradelader, Dorch-HPFP & verstärkte Kühlung', ru: 'Гибридная турбина Pure800, ТНВД Dorch и охлаждение' },
            notes: { en: 'Supercar giant-killer; upgrade axles, LSD & brake pads.', de: 'Auf Supersportwagen-Niveau; Achsen, Sperre & Bremse anpassen.', ru: 'Уровень суперкаров; нужны усиленные приводы и LSD.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 9.4, badges: { en: ['4.6s 0–100', '12.9s 1/4 Mile'], de: ['4,6s 0–100', '12,9s 1/4 Meile'], ru: ['4.6с 0–100', '12.9с квотер'] } },
          throttlePowerband: { score: 9.1, badges: { en: ['500 Nm @ 1,520', 'Linear TwinScroll'], de: ['500 Nm ab 1.520', 'Starker Durchzug'], ru: ['500 Н·м с 1 520', 'Ровная полка'] } },
          gearboxEngagement: { score: 9.0, badges: { en: ['ZF 8HP50 Sport', 'Opt. 6-MT'], de: ['ZF 8HP50 Sport', 'Opt. 6-Gang'], ru: ['ZF 8HP50 Спорт', 'Опц. 6-МКПП'] } },
          exhaustSoundCharacter: { score: 8.6, badges: { en: ['Inline-6 Roar', 'Non-OPF Best'], de: ['R6-Sound', 'Vor-OPF top'], ru: ['Звук R6', 'Лучше без OPF'] } },
          corneringBalanceGrip: { score: 8.3, badges: { en: ['50:50 RWD', 'Needs LSD'], de: ['50:50 Heckantrieb', 'Braucht Sperre'], ru: ['Задний 50:50', 'Нужна LSD'] } },
          steeringFeedback: { score: 7.5, badges: { en: ['Quick EPS Rack', 'Muted vs E92'], de: ['Direktes EPS', 'Etwas entkoppelt'], ru: ['Быстрая EPS', 'Меньше связи'] } },
          brakingTrackFade: { score: 8.2, badges: { en: ['340mm 4-Piston', 'Upgrade Pads'], de: ['340mm 4-Kolben', 'Sportbeläge empf.'], ru: ['340мм 4-поршн.', 'Нужны колодки'] } },
          trackHardwareCooling: { score: 7.6, badges: { en: ['Water-to-Air IC', 'No Factory LSD'], de: ['Wasser-LLK', 'Keine Seriensperre'], ru: ['Водяной интеркулер', 'Нет сток-LSD'] } },
          rawnessAnalogFeel: { score: 8.2, badges: { en: ['Playful RWD', 'DSC Full Off'], de: ['Lebendiges Heck', 'DSC abschaltbar'], ru: ['Игривый RWD', 'Полный DSC Off'] } },
          drivingPositionCockpit: { score: 8.5, badges: { en: ['Low Hip Point', 'Alcantara M'], de: ['Tiefe Sitzposition', 'Alcantara M'], ru: ['Низкая посадка', 'Alcantara M'] } },
          presenceSpecialness: { score: 8.9, badges: { en: ['Only I6 RWD Hatch', 'Future Classic'], de: ['Einziger R6-Hatch', 'Sammler-Ikone'], ru: ['Уникальный R6', 'Будущая классика'] } },
          powerGainsPotential: { score: 9.8, badges: { en: ['+80 HP Stage 1', '650+ HP Stage 4'], de: ['+80 PS Stage 1', '650+ PS Stage 4'], ru: ['+80 л.с. Stage 1', '650+ л.с. Stage 4'] } },
          internalsHeadroom: { score: 9.5, badges: { en: ['Closed-Deck B58', 'ZF 8HP50 Tough'], de: ['Closed-Deck B58', 'Starke 8HP50'], ru: ['Закрытый B58', 'Крепкая 8HP50'] } },
          aftermarketEcosystem: { score: 9.7, badges: { en: ['MHD / BM3 / xHP', 'Best €/HP'], de: ['MHD / BM3 / xHP', 'Top Preis/PS'], ru: ['MHD / BM3 / xHP', 'Топ €/л.с.'] } },
          enthusiastReliability: {
            score: 8.6,
            badges: { en: ['Bulletproof B58', 'Check Cooling'], de: ['Robuster B58', 'Kühlung prüfen'], ru: ['Крепкий B58', 'Проверь ОЖ'] },
            dossier: {
              en: {
                headline: 'Modern Tuning Legend — Bulletproof Closed-Deck Core With Minor Plastic Cooling Weak Spots',
                strengths: ['Closed-deck block and forged internals handle Stage 1–2+ power comfortably.', 'Water-to-air intercooler minimizes heat soak during hard runs.'],
                watchouts: ['Plastic oil filter housing, coolant vent hose, and PCV diaphragm age past 80–120k km.'],
                beforeYouBuy: ['Check both coolant expansion tanks and oil filter housing area', 'Verify prior tune history and gearbox service stamps', 'Check whether an M Performance / Drexler LSD is installed'],
                trackAndTuningNotes: ['Install a mechanical LSD (Drexler or BMW M Performance) and coilovers before chasing big power', 'Upgrade brake pads and DOT 4 Racing fluid for regular Nürburgring or track days']
              },
              de: {
                headline: 'Moderne Tuning-Legende — Extrem robuster Block mit kleineren Kunststoff-Kühlungsschwächen',
                strengths: ['Closed-Deck-Block und geschmiedete Innereien verkraften Stage 1–2+ mühelos.', 'Wasser-Ladeluftkühler verhindert Hitzestau bei langen Belastungen.'],
                watchouts: ['Kunststoff-Ölfiltergehäuse, Entlüftungsschlauch und KGE-Membran altern ab 80–120 Tkm.'],
                beforeYouBuy: ['Beide Kühlmittelbehälter und Ölfiltergehäuse prüfen', 'Frühere Software-Tunings und Getriebeölwechsel checken', 'Prüfen, ob bereits eine mechanische Sperre verbaut ist'],
                trackAndTuningNotes: ['Vor großen Leistungsstufen zuerst eine mechanische Sperre (Drexler / M Performance) und Gewindefahrwerk verbauen', 'Für Rennstrecken-Einsätze Sportbeläge und DOT 4 Racing Flüssigkeit nutzen']
              },
              ru: {
                headline: 'Легенда тюнинга — неубиваемый закрытый блок со слабым пластиком охлаждения',
                strengths: ['Закрытый блок и кованая поршневая спокойно держат Stage 1–2+.', 'Водяной интеркулер отлично защищает от перегрева впуска.'],
                watchouts: ['Корпус маслофильтра, трубка ОЖ и мембрана КВКГ стареют к 80–120 тыс. км.'],
                beforeYouBuy: ['Проверить оба бачка ОЖ и корпус маслофильтра', 'Уточнить историю прошивок и замены масла в АКПП', 'Проверить наличие механической блокировки LSD'],
                trackAndTuningNotes: ['До роста мощности ставьте механическую блокировку (Drexler / M Performance) и койловеры', 'Для трек-дней замените колодки и залейте жидкость DOT 4 Racing']
              }
            }
          },
          consumablesPartsCost: {
            score: 7.4,
            badges: { en: ['18" UHP Tyres', 'Reasonable BMW'], de: ['18"-Sportreifen', 'Faire Teilepreise'], ru: ['Шины 18" UHP', 'Умеренные цены'] },
            repairGuide: {
              routine: [{ action: { en: 'Spark plugs (1-step colder for tuned) & ZF8 fluid', de: 'Zündkerzen & ZF-8HP-Ölwechsel', ru: 'Свечи и масло ZF 8HP' }, when: { en: '40,000–60,000 km', de: '40.000–60.000 km', ru: '40–60 тыс. км' }, cost: '€320–€680' }],
              critical: [{ action: { en: 'Plastic oil filter housing & coolant vent hose', de: 'Ölfiltergehäuse & Kühlmittel-Entlüftung', ru: 'Корпус маслофильтра и шланг ОЖ' }, when: { en: '85,000–130,000 km', de: '85.000–130.000 km', ru: '85–130 тыс. км' }, cost: '€540–€880', risk: { en: 'Coolant leak / oil-water mix', de: 'Kühlmittelverlust / Öl-Wasser-Mix', ru: 'Утечка ОЖ / эмульсия' }, damage: '€2,100–€3,200' }]
            }
          },
          collectorResaleValue: { score: 9.5, badges: { en: ['Blue-Chip Icon', 'High Demand'], de: ['Sammler-Ikone', 'Top-Nachfrage'], ru: ['Икона рынка', 'Высокий спрос'] } },
          weekendDailyUsability: { score: 8.6, badges: { en: ['5-Door Practical', '200+ km/h Cruise'], de: ['5-Türer Alltag', 'Souveräner Tourer'], ru: ['Удобный 5-дверный', 'Комфорт на трассе'] } }
        }
      },
      {
        id: 'm135i-lci-n55-326',
        isDefault: false,
        fuelType: 'petrol',
        hp: 326,
        fullName: '2015-2016 BMW M135i LCI (N55B30 EWG)',
        engineBadge: 'M135i LCI (3.0T N55) • 326 HP',
        engineSubLabel: {
          en: 'N55B30 EWG Turbo I6 • ZF 8HP45 / 6-MT • 450 Nm',
          de: 'N55B30 EWG Turbo-R6 • ZF 8HP45 / 6-Gang • 450 Nm',
          ru: 'N55B30 EWG Турбо-R6 • ZF 8HP45 / 6-МКПП • 450 Н·м'
        },
        originalMsrp: { en: '€41,850', de: '41.850 €', ru: '€41,850' },
        estUsedPrice: '€23,900',
        rarityLabel: { en: 'LCI Six-Cyl', de: 'LCI-Sechszylinder', ru: 'Редкий LCI R6' },
        perkLabel: { en: 'Best N55 Exhaust Note · Lower Entry Price', de: 'Bester N55-Sound · Günstigerer Einstieg', ru: 'Лучший звук N55 · Ниже цена' },
        remarkablePositives: {
          en: [
            'Sharp LCI LED styling paired with roaring N55 sound',
            'Saves €6k–€8k over comparable M140i examples',
            'Electronic wastegate boosts midrange response',
            'Strong Stage 1–2 support via MHD / Bootmod3',
            'Practical 5-door chassis with 50:50 rear-drive poise'
          ],
          de: [
            'Scharfe LCI-LED-Optik mit bestem N55-Klang',
            'Spart 6.000–8.000 € gegenüber dem M140i',
            'Elektronisches Wastegate sorgt für schnellen Aufbau',
            'Große MHD- & Bootmod3-Tuning-Auswahl',
            'Volle 5-Türer-Alltagstauglichkeit mit 50:50-Balance'
          ],
          ru: [
            'Свежий вид LCI LED и легендарный звук N55',
            'На €6–8 тыс. дешевле сопоставимого M140i',
            'Электронный вестгейт улучшает отклик турбины',
            'Большой выбор прошивок MHD / Bootmod3',
            'Практичный 5-дверный кузов и баланс 50:50'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic chargepipe cracks even on stock boost',
            'Oil filter housing & valve cover leak with age',
            'Open-deck block has lower Stage 3–4 ceiling than B58',
            'No factory mechanical LSD hurts wet-weather exits',
            'Soft stock dampers require coilovers for serious track use'
          ],
          de: [
            'Kunststoff-Chargepipe platzt auch bei Seriendruck',
            'Ölfiltergehäuse & Ventildeckel oft altersbedingt undicht',
            'Geringeres Stage-3–4-Limit als beim B58',
            'Fehlende Seriensperre kostet Grip bei Nässe',
            'Seriendämpfer für häufige Trackdays zu weich'
          ],
          ru: [
            'Пластиковый пайп лопается даже на сток-наддуве',
            'Течи прокладок корпуса фильтра и крышки',
            'Меньший запас на Stage 3–4 по сравнению с B58',
            'Нет заводской блокировки LSD',
            'Мягковатые сток-амортизаторы для трека'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 326,
            nm: 450,
            sprint0100: '4.9 s',
            sprint100200: '11.4 s',
            quarterMile: '13.2 s @ 173 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory N55 EWG hardware', de: 'Serien-N55-EWG-Hardware', ru: 'Заводское железо N55 EWG' },
            notes: { en: 'Glorious exhaust note and clean Euro 6 baseline.', de: 'Toller Klang und saubere Euro-6-Basis.', ru: 'Шикарный звук и Euro 6.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 380,
            nm: 540,
            sprint0100: '4.5 s',
            sprint100200: '9.4 s',
            quarterMile: '12.6 s @ 182 km/h',
            estCost: '€950–€1,400',
            riskTier: 'safe',
            mods: { en: 'Aluminum chargepipe + MHD / BM3 Stage 1 (98 RON)', de: 'Alu-Chargepipe + MHD / BM3 Stage 1 (98 Oktan)', ru: 'Алюм. пайп + MHD / BM3 Stage 1 (АИ-98)' },
            notes: { en: 'Chargepipe upgrade is mandatory before remapping.', de: 'Alu-Chargepipe ist vor Software Pflicht.', ru: 'Замена пайпа обязательна до прошивки.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 420,
            nm: 590,
            sprint0100: '4.2 s',
            sprint100200: '8.5 s',
            quarterMile: '12.2 s @ 188 km/h',
            estCost: '€2,600–€3,800',
            riskTier: 'moderate',
            mods: { en: 'Larger intercooler, 200-cell downpipe, chargepipe & tune', de: 'Großer LLK, 200-Zeller-Downpipe, Chargepipe & Map', ru: 'Интеркулер, даунпайп 200 ячеек, пайп и настройка' },
            notes: { en: 'Sweet spot for N55 reliability and response.', de: 'Optimaler Sweet-Spot für den N55.', ru: 'Оптимальный предел для надёжного N55.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 9.1, badges: { en: ['4.9s 0–100', '13.2s 1/4 Mile'], de: ['4,9s 0–100', '13,2s 1/4 Meile'], ru: ['4.9с 0–100', '13.2с квотер'] } },
          throttlePowerband: { score: 8.8, badges: { en: ['450 Nm @ 1,300', 'Crisp EWG'], de: ['450 Nm ab 1.300', 'Direktes EWG'], ru: ['450 Н·м с 1 300', 'Быстрый EWG'] } },
          gearboxEngagement: { score: 8.9, badges: { en: ['ZF 8HP45 Sport', 'Opt. 6-MT'], de: ['ZF 8HP45 Sport', 'Opt. 6-Gang'], ru: ['ZF 8HP45 Спорт', 'Опц. 6-МКПП'] } },
          exhaustSoundCharacter: { score: 9.1, badges: { en: ['Iconic N55 Roar', 'Raw Overrun'], de: ['Kult-N55-Klang', 'Kerniges Schub'], ru: ['Культовый N55', 'Сочный выхлоп'] } },
          corneringBalanceGrip: { score: 8.2, badges: { en: ['50:50 RWD', 'Needs LSD'], de: ['50:50 Heckantrieb', 'Braucht Sperre'], ru: ['Задний 50:50', 'Нужна LSD'] } },
          steeringFeedback: { score: 7.5, badges: { en: ['Quick EPS Rack', 'Muted vs E92'], de: ['Direktes EPS', 'Etwas entkoppelt'], ru: ['Быстрая EPS', 'Меньше связи'] } },
          brakingTrackFade: { score: 8.2, badges: { en: ['340mm 4-Piston', 'Upgrade Pads'], de: ['340mm 4-Kolben', 'Sportbeläge empf.'], ru: ['340мм 4-поршн.', 'Нужны колодки'] } },
          trackHardwareCooling: { score: 7.3, badges: { en: ['Needs Larger IC', 'No Factory LSD'], de: ['Größerer LLK empf.', 'Keine Seriensperre'], ru: ['Нужен кулер', 'Нет сток-LSD'] } },
          rawnessAnalogFeel: { score: 8.3, badges: { en: ['Playful RWD', 'DSC Full Off'], de: ['Lebendiges Heck', 'DSC abschaltbar'], ru: ['Игривый RWD', 'Полный DSC Off'] } },
          drivingPositionCockpit: { score: 8.4, badges: { en: ['Low Hip Point', 'Alcantara M'], de: ['Tiefe Sitzposition', 'Alcantara M'], ru: ['Низкая посадка', 'Alcantara M'] } },
          presenceSpecialness: { score: 8.6, badges: { en: ['Rare LCI Run', 'I6 Hot Hatch'], de: ['Seltener LCI', 'R6-Hot-Hatch'], ru: ['Редкий LCI', 'Хот-хэтч R6'] } },
          powerGainsPotential: { score: 8.6, badges: { en: ['+54 HP Stage 1', '420 HP Stage 2'], de: ['+54 PS Stage 1', '420 PS Stage 2'], ru: ['+54 л.с. Stage 1', '420 л.с. Stage 2'] } },
          internalsHeadroom: { score: 8.2, badges: { en: ['Open-Deck N55', 'Solid to ~450 HP'], de: ['N55-Basis', 'Solide bis ~450 PS'], ru: ['Блок N55', 'Запас до ~450 л.с.'] } },
          aftermarketEcosystem: { score: 9.2, badges: { en: ['MHD / BM3 / xHP', 'Wide Support'], de: ['MHD / BM3 / xHP', 'Großer Markt'], ru: ['MHD / BM3 / xHP', 'Много тюнинга'] } },
          enthusiastReliability: {
            score: 7.2,
            badges: { en: ['Upgrade Chargepipe', 'Watch Oil Leaks'], de: ['Chargepipe tauschen', 'Öldichtungen'], ru: ['Замени пайп', 'Течи масла'] },
            dossier: {
              en: {
                headline: 'Charismatic N55 EWG — Affordable Entry With Mandatory Chargepipe & Oil-Gasket Care',
                strengths: ['Single twin-scroll turbo six is simpler than older twin-turbo N54.', 'Fantastic exhaust note even on factory hardware.'],
                watchouts: ['Plastic chargepipe fails under stock boost; oil filter housing gasket leaks onto belt.'],
                beforeYouBuy: ['Confirm aluminum chargepipe is already fitted', 'Inspect oil filter housing & valve cover seams', 'Check oil-change intervals (8–10k km)'],
                trackAndTuningNotes: ['Upgrade intercooler and aluminum chargepipe before any track day or Stage 1 tune']
              },
              de: {
                headline: 'Charismatischer N55 EWG — Günstiger Einstieg mit Chargepipe- & Dichtungs-Pflege',
                strengths: ['TwinScroll-Einzellader deutlich überschaubarer als der alte N54.', 'Fantastischer Sound schon mit Serien-Abgasanlage.'],
                watchouts: ['Kunststoff-Chargepipe platzt auch Serie; Ölfiltergehäuse-Dichtung gefährdet den Riemen.'],
                beforeYouBuy: ['Prüfen, ob Alu-Chargepipe bereits verbaut ist', 'Ölfiltergehäuse & Ventildeckel auf Lecks prüfen', 'Ölwechsel alle 8–10 Tkm hinterfragen'],
                trackAndTuningNotes: ['Vor jedem Trackday oder Stage 1 größeren Ladeluftkühler und Alu-Chargepipe verbauen']
              },
              ru: {
                headline: 'Харизматичный N55 EWG — выгодный вход с заменой пайпа и прокладок',
                strengths: ['Один турбокомпрессор TwinScroll проще и надёжнее старого N54.', 'Великолепный звук даже на стоковом выхлопе.'],
                watchouts: ['Пластиковый пайп лопается на стоке; течь корпуса фильтра опасна для ремня.'],
                beforeYouBuy: ['Проверить наличие алюминиевого пайпа', 'Осмотреть корпус фильтра и клапанную крышку', 'Проверить историю масла (8–10 тыс. км)'],
                trackAndTuningNotes: ['Перед треком или Stage 1 поставьте увеличенный интеркулер и алюминиевый пайп']
              }
            }
          },
          consumablesPartsCost: {
            score: 7.2,
            badges: { en: ['18" UHP Tyres', 'Gasket Maintenance'], de: ['18"-Sportreifen', 'Dichtungs-Pflege'], ru: ['Шины 18" UHP', 'Прокладки N55'] },
            repairGuide: {
              routine: [{ action: { en: 'Aluminum chargepipe & spark plugs', de: 'Alu-Chargepipe & Zündkerzen', ru: 'Алюминиевый пайп и свечи' }, when: { en: '50,000–80,000 km', de: '50.000–80.000 km', ru: '50–80 тыс. км' }, cost: '€380–€590' }],
              critical: [{ action: { en: 'Oil filter housing gasket', de: 'Ölfiltergehäuse-Dichtung', ru: 'Прокладка корпуса маслофильтра' }, when: { en: '80,000–120,000 km', de: '80.000–120.000 km', ru: '80–120 тыс. км' }, cost: '€480–€780', risk: { en: 'Belt ingestion into engine', de: 'Riemenriss in Steuergehäuse', ru: 'Затягивание ремня в мотор' }, damage: '€4,500–€6,500' }]
            }
          },
          collectorResaleValue: { score: 9.0, badges: { en: ['Rare LCI Six', 'Firm Value'], de: ['Seltener LCI', 'Wertstabil'], ru: ['Редкий LCI', 'Стабильная цена'] } },
          weekendDailyUsability: { score: 8.5, badges: { en: ['5-Door Practical', '200+ km/h Cruise'], de: ['5-Türer Alltag', 'Souveräner Tourer'], ru: ['Удобный 5-дверный', 'Комфорт на трассе'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  paints: [
    { name: 'Estorilblau II Metallic', code: 'B45', hex: '#005b9e', glow: 'rgba(0, 91, 158, 0.24)', isDefault: true },
    { name: 'Alpinweiß III', code: '300', hex: '#f2f3f0', glow: 'rgba(242, 243, 240, 0.18)' },
    { name: 'Saphirschwarz Metallic', code: '475', hex: '#14171c', glow: 'rgba(65, 76, 92, 0.18)' },
    { name: 'Mineralgrau Metallic', code: 'B39', hex: '#4b5055', glow: 'rgba(75, 80, 85, 0.18)' },
    { name: 'Glaciersilber Metallic', code: 'A83', hex: '#bfc5cb', glow: 'rgba(191, 197, 203, 0.16)' },
    { name: 'Sunset Orange Metallic', code: 'C1X', hex: '#c84b20', glow: 'rgba(200, 75, 32, 0.22)' },
    { name: 'Melbourne Rot Metallic', code: 'A75', hex: '#8f1b22', glow: 'rgba(143, 27, 34, 0.2)' },
    { name: 'Valencia Orange Metallic', code: 'B44', hex: '#d3521e', glow: 'rgba(211, 82, 30, 0.22)' }
  ],
  inDepth: {
    defaultEngineId: 'm140i-b58-340',
    defaultGroupKey: 'main',
    groups: {
      main: {
        verdict: {
          en: 'The F20 M135i and M140i are modern tuning legends — the only compact hatchbacks ever paired with a longitudinal 3.0L turbocharged inline-six and rear-wheel drive. Choose the M140i (B58) for unmatched Stage 1–4 headroom and bulletproof closed-deck durability; add a mechanical LSD and coilovers to transform it into a genuine B-road and track weapon.',
          de: 'M135i und M140i (F20) sind moderne Tuning-Legenden — die einzigen Kompaktwagen mit längs eingebautem 3.0L-Reihensechszylinder-Turbo und Heckantrieb. Der M140i (B58) bietet dank Closed-Deck-Block enormes Stage-1–4-Potenzial; mit mechanischer Sperre und Gewindefahrwerk wird er zur echten Kurvenwaffe.',
          ru: 'F20 M135i и M140i — современные легенды тюнинга и единственные хэтчбеки с продольной турбо-шестёркой 3.0L и задним приводом. Выбирайте M140i (B58) за огромный потенциал Stage 1–4 и крепкий закрытый блок; с блокировкой LSD и койловерами это настоящий снаряд.'
        },
        stats: [{ source: 'Community / Tuning Data', value: 'B58 Benchmark', note: 'Stage 1 hits ~420 HP reliably; Stage 2+ approaches 480 HP.', tone: 'great' }],
        extendedChecks: {
          en: ['Inspect coolant expansion tanks & oil filter housing', 'Check for prior tune logs & clean EU history', 'Check whether an aftermarket or M Performance LSD is fitted'],
          de: ['Kühlmittelbehälter & Ölfiltergehäuse prüfen', 'Auf Tuning-Historie & unfallfreie EU-Daten achten', 'Prüfen, ob eine mechanische Sperre verbaut ist'],
          ru: ['Осмотреть бачки ОЖ и корпус маслофильтра', 'Проверить историю прошивок и чистоту ДТП', 'Уточнить наличие блокировки LSD']
        }
      }
    },
    engineCosts: {
      'm140i-b58-340': { group: 'main', avgFuelL100: 9.5, fuelPrice: 1.88, tax: 274, ins: 1190, service: 540 },
      'm135i-lci-n55-326': { group: 'main', avgFuelL100: 9.8, fuelPrice: 1.88, tax: 268, ins: 1120, service: 560 }
    },
    trimsData: { trims: [], matrix: [] },
    marketData: {
      supplyDemand: { en: 'Fierce enthusiast demand; non-OPF M140i sell in days.', de: 'Sehr hohe Nachfrage; Vor-OPF-M140i sind extrem begehrt.', ru: 'Ажиотажный спрос; до-OPF M140i уходят за дни.' },
      sweetSpot: { en: '2017–06/2018 non-OPF M140i RWD with Adaptive M (€29,500–€34,000).', de: '2017–06/2018 Vor-OPF M140i RWD mit Adaptiv-M (29.500–34.000 €).', ru: '2017–06/2018 без OPF, RWD с Adaptiv-M (€29 500–34 000).' },
      outlook3to5yr: { en: 'Blue-chip collector floor with potential appreciation.', de: 'Sehr hoher Sammler-Restwert mit Potenzial nach oben.', ru: 'Коллекционный уровень с потенциалом роста.' }
    }
  }
});
