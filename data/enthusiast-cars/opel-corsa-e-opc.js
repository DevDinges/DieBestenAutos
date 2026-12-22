// AutoDuel Enthusiast Vehicle Data — opel-corsa-e-opc (Slot #07)
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'opel-corsa-e-opc',
    number: '07',
    carType: 'hot-hatch',
    gridOrder: 7,
    gridLabel: 'Opel Corsa OPC (E)',
    yearMake: '2015-2018 OPEL',
    shortTitle: 'CORSA OPC (E)',
    fullName: '2015-2018 Opel Corsa E OPC',
    rarityClass: 'rarity-epic',
    drivetrain: 'FWD',
    image: 'assets/opel-corsa-e-opc.webp',
    defaultEngineId: '1.6-turbo-opc-207',
    productionSite: {
      country: 'ES',
      en: 'Spain (Zaragoza) / Germany (Rüsselsheim OPC)',
      de: 'Spanien (Saragossa) / Deutschland (Rüsselsheim OPC)',
      ru: 'Испания (Сарагоса) / Германия (Рюссельсхайм OPC)'
    },
    sharedSpecs: {
      engineName: '1.6L Turbo OPC (B16LER)',
      forcedInduction: '@turboPetrol',
      injection: '@port',
      clutchDmf: '@clutchDmf',
      timingDrive: '@belt',
      kerbWeight: '1,293 kg',
      powerToWeight: '6.25 kg/HP',
      sprint0100: '6.8 s',
      quarterMile: '14.9 s @ 156 km/h',
      sprint100200: '19.8 s',
      topSpeed: '230 km/h',
      peakTorque: '280 Nm (Overboost)',
      redlineRpm: '6,500 rpm · Turbo',
      gearbox: '6-Speed Manual (M32 Gen2)',
      shiftFeel: { en: 'Short-Throw · Watch 1st–2nd Synchro', de: 'Kurz übersetzt · 1./2. Synchronring prüfen', ru: 'Короткий ход · Следить за синхронизаторами' },
      exhaustNote: { en: 'Twin-Exit Remus Sport Exhaust', de: 'Zweiflutige Remus-Sportanlage', ru: 'Двухствольный выхлоп Remus' },
      chassisFeel: { en: 'Playful Nürburgring Koni FSD', de: 'Verspieltes Nordschleifen-Koni-FSD', ru: 'Живое шасси Koni FSD (Нюрбургринг)' },
      steeringRack: { en: 'Quick Direct Electric Rack', de: 'Direkte Sport-Servolenkung', ru: 'Острая спортивная рейка' },
      trackCooling: { en: 'Compact Intercooler · Watch Temps', de: 'Kleiner LLK · Hitze beobachten', ru: 'Компактный интеркулер · Следить за нагревом' },
      driverAidsOff: { en: '2-Stage Competition ESP (Full Off)', de: 'Competition-ESP (komplett abschaltbar)', ru: 'ESP Competition (полное отключение)' },
      cabinMaterials: { en: 'Recaro Sport Bucket Seats', de: 'Recaro-Schalensitze ab Werk', ru: 'Заводские ковши Recaro' },
      stage1Gain: '235 HP · 315 Nm',
      maxStageHp: '290 HP (Stage 3 Built)',
      internalsLimit: '~260 HP / ~350 Nm Stock Piston #4 & Rods',
      aftermarketSupport: { en: 'Strong German OPC Scene (EDS/Klasen)', de: 'Starke deutsche OPC-Szene (EDS/Klasen)', ru: 'Сильная немецкая сцена OPC (EDS/Klasen)' },
      knownWeakPoints: { en: 'Piston #4 Pre-Ignition · M32 Bearings', de: 'Kolben Nr. 4 · M32-Getriebelager', ru: '4-й поршень · Подшипники M32' },
      partsCostTier: { en: 'Moderate Hot-Hatch Tier', de: 'Moderates Hot-Hatch-Niveau', ru: 'Умеренный уровень хот-хэтча' },
      valueRetention: '@retHigh',
      resaleDemand: '@demNiche',
      bootVolume: '285 L / 1,090 L'
    },
    sharedDossierBreakdowns: {
      accelerationSpeed: {
        sprint0100: '@sprintDynamic',
        quarterMile: {
          specs: [
            { k: 'quarterMileVal', v: '14.9 s @ 156 km/h (Stock)' },
            { k: 'sprint100200Val', v: '19.8 s (Stock) / ~14.8 s (Stage 2)' }
          ],
          note: { en: 'Short gearing makes 0–140 km/h lively; compact turbo tapers off above 5,500 rpm.', de: 'Kurze Übersetzung macht 0–140 km/h spritzig; obenherum fällt der kleine Lader etwas ab.', ru: 'Короткие передачи бодро тянут до 140 км/ч; после 5 500 об/мин турбина сдувается.' }
        },
        sprint100200: {
          specs: [{ k: 'sprint100200Val', v: '19.8 s (Stock)' }, { k: 'topSpeedVal', v: '230 km/h' }],
          note: { en: 'Built for tight B-roads and hairpins rather than high-speed autobahn drags.', de: 'Eher für enge Landstraßen und Kurven als für Highspeed-Autobahnrennen abgestimmt.', ru: 'Создана для серпантинов и поворотов, а не заездов за 200 км/ч.' }
        }
      },
      powerGainsPotential: {
        stage1Gain: { specs: [{ k: 'stageCeiling', v: '235 HP / 315 Nm (98+ RON)' }], note: { en: 'Safe ECU-only gain (+28 HP / +35 Nm) strictly on 98+ RON fuel.', de: 'Sauberes Plus (+28 PS / +35 Nm) zwingend mit 98+ Oktan.', ru: 'Безопасная прибавка (+28 л.с. / +35 Н·м) строго на АИ-98+.' } },
        maxStageHp: { specs: [{ k: 'stageCeiling', v: '290 HP (Stage 3 Forged)' }], note: { en: 'Stock piston #4 & conrods cap safe bolt-on power around 255–260 HP.', de: 'Serienkolben Nr. 4 und Pleuel begrenzen ohne Umbau auf ca. 255–260 PS.', ru: 'Штатный 4-й поршень и шатуны ограничивают сток-мотор на ~255–260 л.с.' } }
      },
      internalsHeadroom: {
        internalsLimit: { specs: [{ k: 'internalsLimitVal', v: '~260 HP / ~350 Nm Stock Block & M32' }], note: { en: 'Forged pistons and rods are strongly recommended beyond 260 HP; M32 gearbox also prefers conservative torque.', de: 'Ab 260 PS sind Schmiedekolben/-pleuel Pflicht; auch das M32 mag kein extremes Drehmoment.', ru: 'Выше 260 л.с. нужны кованые поршни и шатуны; коробка M32 тоже не любит избыток момента.' } }
      }
    },
    engines: [
      {
        id: '1.6-turbo-opc-207',
        isDefault: true,
        fuelType: 'petrol',
        hp: 207,
        fullName: '2015-2018 Opel Corsa E OPC (B16LER)',
        engineBadge: '1.6L Turbo OPC • 207 HP',
        engineSubLabel: {
          en: 'B16LER Remus • Koni FSD • Open Diff • 6-MT • 280 Nm',
          de: 'B16LER Remus • Koni FSD • Offenes Diff • 6-Gang • 280 Nm',
          ru: 'B16LER Remus • Koni FSD • Открытый дифф. • 6-МКПП • 280 Н·м'
        },
        originalMsrp: { en: '€24,395', de: '24.395 €', ru: '€24,395' },
        estUsedPrice: '€13,500',
        rarityLabel: { en: 'Pocket Rocket', de: 'Pocket Rocket', ru: 'Городская ракета' },
        perkLabel: { en: 'Recaro Buckets · Remus · Koni FSD', de: 'Recaro-Schalen · Remus · Koni FSD', ru: 'Recaro · Remus · Koni FSD' },
        remarkablePositives: {
          en: [
            'Playful Nürburgring chassis with lift-off rotation',
            'Supportive factory Recaro buckets as standard',
            'Twin-exit Remus exhaust gives punchy bark',
            'Strong German tuner support from EDS and Klasen',
            'Last petrol Corsa OPC holds solid resale floor'
          ],
          de: [
            'Verspieltes Nordschleifen-Fahrwerk mit agil-leichtem Heck',
            'Haltstarke Recaro-Schalensitze ab Werk inklusive',
            'Zweiflutige Remus-Anlage mit kernigem Klangbild',
            'Große deutsche OPC-Tuning-Szene (EDS, Klasen)',
            'Letzter Benzin-Corsa-OPC bleibt stark wertstabil'
          ],
          ru: [
            'Азартное шасси с настройкой на Нюрбургринге',
            'Заводские глубокие ковши Recaro в базе',
            'Двухствольный выхлоп Remus с ярким звуком',
            'Развитый немецкий тюнинг от EDS и Klasen',
            'Последний бензиновый OPC хорошо держит цену'
          ]
        },
        notableNegatives: {
          en: [
            'Piston #4 ringlands fail on 95 RON or bad tunes',
            'M32 Gen2 bearings whine under heavy abuse',
            'Open diff spins inside wheel on wet exits',
            'Stock intercooler heat-soaks after hard laps',
            'Firm ride and 73 dB Remus drone on motorway'
          ],
          de: [
            'Kolben Nr. 4 empfindlich bei 95er Sprit/Tuning',
            'M32-Gen2-Lager verschleißen bei harter Belastung',
            'Offenes Diff dreht auf Nässe schneller durch',
            'Serien-LLK verliert bei langen Stints Leistung',
            'Straffes Fahrwerk und 73 dB Brummen auf Autobahn'
          ],
          ru: [
            '4-й поршень боится 95-го бензина и злых прошивок',
            'Подшипники M32 Gen2 устают от жёстких стартов',
            'Открытый дифф. буксует на мокрых выходах',
            'Штатный интеркулер греется на трек-днях',
            'Жёсткая подвеска и гул выхлопа на трассе'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 207,
            nm: 280,
            sprint0100: '6.8 s',
            sprint100200: '19.8 s',
            quarterMile: '14.9 s @ 156 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory B16LER calibration, Remus exhaust, Koni FSD', de: 'Serien-Abstimmung B16LER, Remus, Koni FSD', ru: 'Заводская настройка B16LER, Remus, Koni FSD' },
            notes: { en: 'Always run 98+ RON fuel to protect piston #4.', de: 'Stets 98+ Oktan tanken zum Schutz von Kolben Nr. 4.', ru: 'Строго АИ-98+ для защиты 4-го поршня.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 235,
            nm: 315,
            sprint0100: '6.4 s',
            sprint100200: '16.5 s',
            quarterMile: '14.4 s @ 162 km/h',
            estCost: '€600–€850',
            riskTier: 'safe',
            mods: { en: 'ECU remap (98+ RON mandatory) + panel filter', de: 'ECU-Software (98+ Oktan Pflicht) + Luftfilter', ru: 'Прошивка ЭБУ (строго АИ-98+) + фильтр' },
            notes: { en: 'Best reliable gain on stock B16LER internals.', de: 'Beste alltagstaugliche Stufe auf Serien-Hardware.', ru: 'Оптимальная прибавка для штатного железа.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 255,
            nm: 345,
            sprint0100: '6.1 s',
            sprint100200: '14.8 s',
            quarterMile: '14.1 s @ 166 km/h',
            estCost: '€2,100–€2,900',
            riskTier: 'moderate',
            mods: { en: 'Front-mount intercooler + 70 mm downpipe + intake + Stage 2 map', de: 'Großer Ladeluftkühler + 70-mm-Downpipe + Ansaugung + Map', ru: 'Фронтальный интеркулер + даунпайп 70 мм + впуск + Stage 2' },
            notes: { en: 'Practical ceiling for stock piston #4, rods, and M32 torque.', de: 'Sinnvolle Grenze für Serienkolben, Pleuel und M32-Getriebe.', ru: 'Безопасный потолок для штатного блока и коробки M32.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 290,
            nm: 390,
            sprint0100: '5.6 s',
            sprint100200: '12.6 s',
            quarterMile: '13.5 s @ 174 km/h',
            estCost: '€6,500–€9,000',
            riskTier: 'built',
            mods: { en: 'Forged pistons & rods + hybrid turbo + uprated clutch + injectors', de: 'Schmiedekolben/-pleuel + Hybrid-Lader + Sportkupplung + Düsen', ru: 'Кованые поршни/шатуны + гибридная турбина + сцепление' },
            notes: { en: 'Built bottom end required; Drexler LSD strongly recommended at this output.', de: 'Schmiede-Block Pflicht; Drexler-Sperre dringend empfohlen.', ru: 'Обязательна кованая поршневая и крайне желателен самоблок Drexler.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 6.7, badges: { en: ['6.8s 0–100', '14.9s 1/4 Mile'], de: ['6,8s 0–100', '14,9s 1/4 Meile'], ru: ['6.8с 0–100', '14.9с квотер'] } },
          throttlePowerband: { score: 7.0, badges: { en: ['280 Nm Overboost'], de: ['280 Nm Overboost'], ru: ['280 Н·м Overboost'] } },
          gearboxEngagement: { score: 6.8, badges: { en: ['Short 6-MT'], de: ['Kurzes M32'], ru: ['Короткая M32'] } },
          exhaustSoundCharacter: { score: 7.8, badges: { en: ['Remus Dual-Exit'], de: ['Remus-Duplex'], ru: ['Выхлоп Remus'] } },
          corneringBalanceGrip: { score: 7.8, badges: { en: ['Open Diff'], de: ['Offenes Diff'], ru: ['Открытый дифф.'] } },
          steeringFeedback: { score: 7.6, badges: { en: ['Quick Rack'], de: ['Direkte Lenkung'], ru: ['Острый руль'] } },
          brakingTrackFade: { score: 6.9, badges: { en: ['308 mm Discs'], de: ['308-mm-Scheiben'], ru: ['Диски 308 мм'] } },
          trackHardwareCooling: { score: 6.5, badges: { en: ['Koni FSD'], de: ['Koni FSD'], ru: ['Koni FSD'] } },
          rawnessAnalogFeel: { score: 8.3, badges: { en: ['Playful & Raw'], de: ['Roh & verspielt'], ru: ['Живой и дерзкий'] } },
          drivingPositionCockpit: { score: 8.3, badges: { en: ['Recaro Buckets'], de: ['Recaro-Schalen'], ru: ['Ковши Recaro'] } },
          presenceSpecialness: { score: 7.8, badges: { en: ['OPC Aero Kit'], de: ['OPC-Bodykit'], ru: ['Обвес OPC'] } },
          powerGainsPotential: { score: 6.6, badges: { en: ['255 HP Stock Block'], de: ['255 PS Serienblock'], ru: ['255 л.с. сток-блок'] } },
          internalsHeadroom: { score: 5.5, badges: { en: ['Piston #4 ~260 HP'], de: ['Kolben 4 ~260 PS'], ru: ['Лимит ~260 л.с.'] } },
          aftermarketEcosystem: { score: 7.6, badges: { en: ['EDS / Klasen DE'], de: ['EDS / Klasen DE'], ru: ['EDS / Klasen'] } },
          enthusiastReliability: {
            score: 6.4,
            badges: { en: ['98+ RON Only', 'Belt + M32'], de: ['98+ Oktan', 'Riemen + M32'], ru: ['АИ-98+', 'Ремень + M32'] },
            dossier: {
              en: {
                headline: 'Respect B16LER piston #4 cooling, 98+ RON fuel & M32 bearings',
                strengths: ['Port injection prevents valve carbon buildup', 'Iron block holds 235–255 HP reliably with upgraded intercooler'],
                watchouts: ['Piston #4 ringland failure on poor fuel or aggressive maps', 'M32 Gen2 shaft bearing whine and 1st–2nd synchros'],
                beforeYouBuy: ['Verify stock software & 98+ RON usage', 'Listen to M32 5th/6th gear at 80 km/h with radio off', 'Check timing belt kit replacement (<6 yrs / 120,000 km)'],
                trackAndTuningNotes: ['Install a larger front-mount intercooler before Stage 2 or circuit days', 'Forged pistons & rods are mandatory above 260 HP']
              },
              de: {
                headline: 'Kolben Nr. 4, 98+ Oktan und M32-Getriebe bestimmen die Lebensdauer',
                strengths: ['Saugrohreinspritzung verhindert Einlassventil-Verkokung', 'Graugussblock verträgt 235–255 PS mit größerem Ladeluftkühler'],
                watchouts: ['Kolbenstegbruch an Zylinder 4 bei 95er Sprit oder zu scharfem Tuning', 'M32-Gen2-Lagerpfeifen und Synchronringe 1./2. Gang'],
                beforeYouBuy: ['Serienzustand & 98+-Oktan-Historie prüfen', 'M32 im 5./6. Gang bei 80 km/h ohne Radio testen', 'Zahnriemen-Wechsel (<6 Jahre / 120.000 km) belegen lassen'],
                trackAndTuningNotes: ['Vor Stage 2 oder Trackdays unbedingt größeren Ladeluftkühler verbauen', 'Über 260 PS sind Schmiedekolben und Pleuel Pflicht']
              },
              ru: {
                headline: 'Ресурс B16LER зависит от АИ-98+, охлаждения и состояния M32',
                strengths: ['Распределённый впрыск исключает нагар на впускных клапанах', 'Чугунный блок держит 235–255 л.с. с крупным интеркулером'],
                watchouts: ['Риск поломки 4-го поршня на плохом бензине или злом чипе', 'Гул подшипников M32 Gen2 и износ синхронизаторов 1–2'],
                beforeYouBuy: ['Ищите стоковую прошивку и историю АИ-98+', 'Слушайте M32 на 5–6 передаче без музыки', 'Проверьте замену ремня ГРМ (<6 лет / 120 тыс. км)'],
                trackAndTuningNotes: ['Перед Stage 2 и трек-днями ставьте фронтальный интеркулер', 'Свыше 260 л.с. обязательны кованые поршни и шатуны']
              }
            }
          },
          consumablesPartsCost: {
            score: 7.4,
            badges: { en: ['Affordable 308mm'], de: ['Günstige 308 mm'], ru: ['Доступные 308 мм'] },
            repairGuide: {
              routine: [
                { action: { en: 'Full-synthetic oil (8–10k km) & M32 oil (50k km)', de: 'Vollsynthetik-Öl (8–10 Tkm) & M32-Öl (50 Tkm)', ru: 'Синтетика (8–10 тыс.) и масло M32 (50 тыс.)' }, when: { en: 'Annual / 50k km', de: 'Jährlich / 50 Tkm', ru: 'Ежегодно / 50 тыс.' }, cost: '€180–€260' },
                { action: { en: 'Timing belt kit, tensioner & water pump', de: 'Zahnriemen-Satz, Spannrolle & Wasserpumpe', ru: 'Комплект ремня ГРМ, ролики и помпа' }, when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 000 км / 6 лет' }, cost: '€520–€780' }
              ],
              critical: [
                { action: { en: 'M32 shaft bearing rebuild kit', de: 'M32-Getriebelager-Instandsetzung', ru: 'Переборка подшипников МКПП M32' }, when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, cost: '€950–€1,500' }
              ]
            }
          },
          collectorResaleValue: { score: 8.1, badges: { en: ['Final Petrol OPC'], de: ['Letzter OPC'], ru: ['Последний OPC'] } },
          weekendDailyUsability: { score: 7.1, badges: { en: ['Firm 3-Door'], de: ['Straffer 3-Türer'], ru: ['Жёсткий 3-дв.'] } }
        },
        specOverrides: {
          driveline: 'FWD · Open Diff',
          braking1000: '~35.2 m',
          brakeSetup: { en: '308 mm Vent. Front Discs', de: '308-mm-Scheiben vorn', ru: '308 мм диски спереди' },
          tractionDiff: { en: 'FWD · Open Diff + Competition ESP', de: 'FWD · Offenes Diff + ESP', ru: 'FWD · Открытый дифф.' },
          bespokeHardware: { en: 'Recaro · Remus · Koni FSD', de: 'Recaro · Remus · Koni FSD', ru: 'Recaro · Remus · Koni FSD' },
          trackConsumables: { en: '215/45 R17 · 308 mm Front Discs', de: '215/45 R17 · 308 mm Scheiben', ru: '215/45 R17 · Диски 308 мм' },
          rideTuning: { en: 'Koni FSD Sport Dampers', de: 'Koni FSD Sportfahrwerk', ru: 'Спортподвеска Koni FSD' },
          realWorldFuel: '8.2–9.4 L/100km'
        }
      },
      {
        id: '1.6-turbo-opc-pp-207',
        fuelType: 'petrol',
        hp: 207,
        fullName: '2015-2018 Opel Corsa E OPC Performance-Paket',
        engineBadge: '1.6L Turbo OPC PP • 207 HP',
        engineSubLabel: {
          en: 'B16LER Drexler LSD • 330 mm Brembo • 18" • 6-MT • 280 Nm',
          de: 'B16LER Drexler-Sperre • 330-mm-Brembo • 18" • 6-Gang • 280 Nm',
          ru: 'B16LER Drexler LSD • Brembo 330 мм • 18" • 6-МКПП • 280 Н·м'
        },
        originalMsrp: { en: '€27,495', de: '27.495 €', ru: '€27,495' },
        estUsedPrice: '€16,500',
        rarityLabel: { en: 'Track Collector', de: 'Sammler-Favorit', ru: 'Трек-коллекция' },
        perkLabel: { en: 'Drexler LSD · 330 mm Brembo · 18"', de: 'Drexler-Sperre · 330 mm Brembo · 18"', ru: 'Drexler · Brembo 330 мм · 18"' },
        remarkablePositives: {
          en: [
            'Mechanical Drexler LSD locks hard out of tight bends',
            '330 mm Brembo 4-piston brakes resist track fade',
            'Firmer Koni FSD tune with 18" Michelin PSS tyres',
            'Recaro buckets & Remus exhaust standard',
            'Top collector desirability in Corsa OPC history'
          ],
          de: [
            'Mechanische Drexler-Sperre für maximale Kurventraktion',
            '330-mm-Brembo-4-Kolben standfest auf der Rennstrecke',
            'Strafferes Koni-FSD mit 18"-Rädern ab Werk',
            'Recaro-Schalensitze und Remus-Anlage inklusive',
            'Begehrteste Corsa-OPC-Version für Sammler'
          ],
          ru: [
            'Механический самоблок Drexler на выходе из поворотов',
            '4-поршневые Brembo 330 мм отлично держат трек',
            'Жёстче настроенные Koni FSD и диски 18"',
            'Ковши Recaro и выхлоп Remus в базе',
            'Самая желанная версия Corsa OPC у коллекционеров'
          ]
        },
        notableNegatives: {
          en: [
            'Same piston #4 98+ RON & ~260 HP stock block ceiling',
            'Drexler LSD needs special LS oil every 40,000 km',
            'Costlier 330 mm Brembo rotors and 18" UHP tyres',
            'Noticeably firmer ride over rough urban roads',
            'Stock intercooler still needs upgrade for Stage 2'
          ],
          de: [
            'Gleiches Kolben-4-Limit (~260 PS Serie, 98+ Oktan)',
            'Drexler-Sperre braucht alle 40 Tkm LS-Getriebeöl',
            'Teurere 330-mm-Brembo-Scheiben und 18"-Sportreifen',
            'Deutlich strafferer Komfort auf schlechten Straßen',
            'Serien-LLK sollte für Stage 2 vergrößert werden'
          ],
          ru: [
            'Тот же лимит 4-го поршня (~260 л.с. сток, АИ-98+)',
            'Самоблок Drexler требует LS-масла каждые 40 тыс. км',
            'Дороже диски Brembo 330 мм и шины 18"',
            'Жёсткий ход на разбитом городском асфальте',
            'Интеркулер всё равно стоит заменить под Stage 2'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 207,
            nm: 280,
            sprint0100: '6.8 s',
            sprint100200: '19.8 s',
            quarterMile: '14.9 s @ 156 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory B16LER + Drexler LSD + 330 mm Brembo + firmer Koni FSD', de: 'Serie B16LER + Drexler-Sperre + 330-mm-Brembo + Koni FSD', ru: 'Сток B16LER + Drexler + Brembo 330 мм + Koni FSD' },
            notes: { en: 'Chassis and brakes already punch far above 207 HP.', de: 'Fahrwerk und Bremse verkraften deutlich mehr als 207 PS.', ru: 'Шасси и тормоза с запасом рассчитаны на большую мощность.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 235,
            nm: 315,
            sprint0100: '6.4 s',
            sprint100200: '16.5 s',
            quarterMile: '14.4 s @ 162 km/h',
            estCost: '€600–€850',
            riskTier: 'safe',
            mods: { en: 'ECU remap (98+ RON mandatory) + panel filter', de: 'ECU-Software (98+ Oktan Pflicht) + Luftfilter', ru: 'Прошивка ЭБУ (строго АИ-98+) + фильтр' },
            notes: { en: 'Drexler LSD puts all 315 Nm down cleanly.', de: 'Drexler-Sperre bringt die 315 Nm sauber auf den Asphalt.', ru: 'Самоблок Drexler уверенно реализует все 315 Н·м.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 255,
            nm: 345,
            sprint0100: '6.0 s',
            sprint100200: '14.6 s',
            quarterMile: '14.0 s @ 167 km/h',
            estCost: '€2,100–€2,900',
            riskTier: 'moderate',
            mods: { en: 'Front-mount intercooler + 70 mm downpipe + intake + Stage 2 map', de: 'Großer Ladeluftkühler + 70-mm-Downpipe + Ansaugung + Map', ru: 'Фронтальный интеркулер + даунпайп 70 мм + впуск + Stage 2' },
            notes: { en: 'Sweet spot for stock internals paired with Drexler LSD.', de: 'Perfekter Sweet Spot für Serien-Block mit Drexler-Sperre.', ru: 'Лучший баланс для стокового мотора с самоблоком Drexler.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 290,
            nm: 390,
            sprint0100: '5.5 s',
            sprint100200: '12.4 s',
            quarterMile: '13.4 s @ 175 km/h',
            estCost: '€6,500–€9,000',
            riskTier: 'built',
            mods: { en: 'Forged pistons & rods + hybrid turbo + uprated clutch + injectors', de: 'Schmiedekolben/-pleuel + Hybrid-Lader + Sportkupplung + Düsen', ru: 'Кованые поршни/шатуны + гибридная турбина + сцепление' },
            notes: { en: 'Hardware finally matches the superb Performance-Paket chassis.', de: 'Endlich auf Augenhöhe mit dem starken Performance-Paket-Fahrwerk.', ru: 'Мощность наконец раскрывает потенциал шасси Performance-Paket.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 6.7, badges: { en: ['6.8s 0–100', '14.9s 1/4 Mile'], de: ['6,8s 0–100', '14,9s 1/4 Meile'], ru: ['6.8с 0–100', '14.9с квотер'] } },
          throttlePowerband: { score: 7.1, badges: { en: ['280 Nm + LSD'], de: ['280 Nm + Sperre'], ru: ['280 Н·м + LSD'] } },
          gearboxEngagement: { score: 7.0, badges: { en: ['Short 6-MT + LSD'], de: ['M32 + Drexler'], ru: ['M32 + Drexler'] } },
          exhaustSoundCharacter: { score: 7.8, badges: { en: ['Remus Dual-Exit'], de: ['Remus-Duplex'], ru: ['Выхлоп Remus'] } },
          corneringBalanceGrip: { score: 8.9, badges: { en: ['Drexler LSD', 'Sharpest Corsa'], de: ['Drexler-Sperre', 'Schärfster Corsa'], ru: ['Drexler LSD', 'Лучшая Corsa'] } },
          steeringFeedback: { score: 8.4, badges: { en: ['LSD Pull'], de: ['Präzise Sperre'], ru: ['Тяга через LSD'] } },
          brakingTrackFade: { score: 8.3, badges: { en: ['330 mm Brembo'], de: ['330-mm-Brembo'], ru: ['Brembo 330 мм'] } },
          trackHardwareCooling: { score: 8.1, badges: { en: ['Drexler + Brembo'], de: ['Drexler + Brembo'], ru: ['Drexler + Brembo'] } },
          rawnessAnalogFeel: { score: 8.7, badges: { en: ['Raw & Focused'], de: ['Echt & direkt'], ru: ['Честный драйв'] } },
          drivingPositionCockpit: { score: 8.3, badges: { en: ['Recaro Buckets'], de: ['Recaro-Schalen'], ru: ['Ковши Recaro'] } },
          presenceSpecialness: { score: 8.4, badges: { en: ['PP Collector Spec'], de: ['PP-Topmodell'], ru: ['Топ-версия PP'] } },
          powerGainsPotential: { score: 6.7, badges: { en: ['255 HP Stock Block'], de: ['255 PS Serienblock'], ru: ['255 л.с. сток-блок'] } },
          internalsHeadroom: { score: 5.5, badges: { en: ['Piston #4 ~260 HP'], de: ['Kolben 4 ~260 PS'], ru: ['Лимит ~260 л.с.'] } },
          aftermarketEcosystem: { score: 7.6, badges: { en: ['EDS / Klasen DE'], de: ['EDS / Klasen DE'], ru: ['EDS / Klasen'] } },
          enthusiastReliability: {
            score: 6.5,
            badges: { en: ['98+ RON Only', 'LS Oil 40k'], de: ['98+ Oktan', 'LS-Öl 40 Tkm'], ru: ['АИ-98+', 'LS-масло 40 тыс.'] },
            dossier: {
              en: {
                headline: 'Performance-Paket shines on track — keep up with LS oil & 98+ RON',
                strengths: ['Mechanical Drexler LSD and 330 mm Brembo 4-pots easily handle hard driving'],
                watchouts: ['Piston #4 sensitivity to poor fuel; Drexler clutch plates need LS gear oil every 40k km'],
                beforeYouBuy: ['Listen to Drexler LSD on full-lock parking turns', 'Measure 330 mm Brembo rotor thickness', 'Confirm timing belt kit (<6 yrs / 120,000 km) & 98+ RON'],
                trackAndTuningNotes: ['Never mix regular GL-4 oil into a Drexler-equipped M32 gearbox', 'Upgrade intercooler & DOT 4 Racing brake fluid before regular circuit days']
              },
              de: {
                headline: 'Performance-Paket glänzt auf dem Kurs — LS-Öl & 98+ Oktan pflegen',
                strengths: ['Drexler-Sperre und 330-mm-Brembo-4-Kolben halten sportlicher Nutzung stark stand'],
                watchouts: ['Kolben Nr. 4 mag kein 95er Benzin; Drexler-Lamellen brauchen alle 40 Tkm LS-Öl'],
                beforeYouBuy: ['Drexler-Sperre bei engem Wendemanöver testen', 'Dicke der 330-mm-Brembo-Scheiben messen', 'Zahnriemen (<6 J. / 120 Tkm) und 98+ Oktan prüfen'],
                trackAndTuningNotes: ['In M32 mit Drexler niemals normales Öl ohne LS-Zusatz einfüllen', 'Größeren LLK und DOT-4-Racing-Bremsflüssigkeit vor Trackdays verbauen']
              },
              ru: {
                headline: 'Performance-Paket создан для трека — меняйте LS-масло и лейте АИ-98+',
                strengths: ['Самоблок Drexler и 330-мм Brembo уверенно держат жёсткий темп'],
                watchouts: ['4-й поршень чувствителен к октану; диски Drexler требуют LS-масла каждые 40 тыс. км'],
                beforeYouBuy: ['Проверить Drexler на тесном развороте', 'Замерить толщину дисков Brembo 330 мм', 'Подтвердить ремень ГРМ (<6 лет / 120 тыс.) и АИ-98+'],
                trackAndTuningNotes: ['В M32 с Drexler заливать только специальное LS-масло', 'Перед трек-днями обновить интеркулер и залить DOT 4 Racing']
              }
            }
          },
          consumablesPartsCost: {
            score: 6.7,
            badges: { en: ['330mm Brembo + LS'], de: ['330mm Brembo + LS'], ru: ['Brembo 330 + LS'] },
            repairGuide: {
              routine: [
                { action: { en: 'Drexler LSD & M32 LS-rated gear oil', de: 'Drexler-Sperre & M32 LS-Getriebeöl', ru: 'LS-масло в МКПП M32 и самоблок Drexler' }, when: { en: '40,000 km / 2 yrs', de: '40.000 km / 2 Jahre', ru: '40 000 км / 2 года' }, cost: '€160–€240' },
                { action: { en: 'Timing belt kit, tensioner & water pump', de: 'Zahnriemen-Satz, Spannrolle & Wasserpumpe', ru: 'Комплект ремня ГРМ, ролики и помпа' }, when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 000 км / 6 лет' }, cost: '€520–€780' }
              ],
              critical: [
                { action: { en: '330 mm Brembo front rotors + pads', de: '330-mm-Brembo-Scheiben & Sportbeläge', ru: 'Передние диски и колодки Brembo 330 мм' }, when: { en: '40,000–70,000 km', de: '40.000–70.000 km', ru: '40–70 тыс. км' }, cost: '€680–€980' },
                { action: { en: 'M32 bearings & Drexler clutch pack', de: 'M32-Getriebelager & Drexler-Lamellen', ru: 'Подшипники M32 и фрикционы Drexler' }, when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, cost: '€1,200–€2,100' }
              ]
            }
          },
          collectorResaleValue: { score: 8.7, badges: { en: ['Drexler Grail'], de: ['Drexler-Sammler'], ru: ['Топ с Drexler'] } },
          weekendDailyUsability: { score: 6.7, badges: { en: ['Raw 3-Door'], de: ['Straff & roh'], ru: ['Жёсткий 3-дв.'] } }
        },
        specOverrides: {
          driveline: 'FWD · Drexler Mechanical LSD',
          braking1000: '~34.0 m',
          brakeSetup: { en: '330 mm 4-Piston Brembo', de: '330 mm 4-Kolben Brembo', ru: '330 мм 4-поршневые Brembo' },
          tractionDiff: { en: 'FWD · Drexler Mechanical LSD', de: 'FWD · Drexler-Sperrdifferenzial', ru: 'FWD · Механический самоблок Drexler' },
          bespokeHardware: { en: 'Drexler LSD · 330 mm Brembo · 18"', de: 'Drexler · 330-mm-Brembo · 18"', ru: 'Drexler · Brembo 330 мм · 18"' },
          trackConsumables: { en: '215/40 R18 PSS · 330 mm Brembo', de: '215/40 R18 PSS · 330 mm Brembo', ru: '215/40 R18 PSS · Brembo 330 мм' },
          rideTuning: { en: 'Firmer Koni FSD Sport Dampers', de: 'Strafferes Koni FSD Sportfahrwerk', ru: 'Жёстче Koni FSD Sport' },
          realWorldFuel: '8.4–9.6 L/100km'
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Opal Blau Perleffekt', code: 'H02 / G0Y', hex: '#0095d9', glow: 'rgba(0, 149, 217, 0.24)', isDefault: true },
    { name: 'Schneeweiß / Arktis Weiß', code: 'GAZ', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.16)' },
    { name: 'Onyx Schwarz Metallic', code: 'GB9', hex: '#181b20', glow: 'rgba(65, 76, 92, 0.18)' },
    { name: 'Lava Rot / Magma Rot', code: 'GG2', hex: '#c41e2a', glow: 'rgba(196, 30, 42, 0.22)' },
    { name: 'Mandarina Orange', code: 'G7R', hex: '#e0671f', glow: 'rgba(224, 103, 31, 0.22)' },
    { name: 'Apfelgrün', code: 'G7Q', hex: '#7bb530', glow: 'rgba(123, 181, 48, 0.2)' },
    { name: 'Platin Anthrazit', code: 'GWH', hex: '#555b62', glow: 'rgba(85, 91, 98, 0.18)' }
  ],
  engineDates: {
    '1.6-turbo-opc-207': '04/2015–05/2018',
    '1.6-turbo-opc-pp-207': '04/2015–05/2018'
  },
  inDepth: {
    defaultEngineId: '1.6-turbo-opc-207',
    defaultGroupKey: 'opc-base',
    verdict: {
      en: 'The Corsa E OPC is a **classic German pocket rocket** that rewards smooth hands with a playful rear axle, hugging **Recaro buckets**, and a twin-exit **Remus exhaust**. The **Performance-Paket** elevates it with a genuine **Drexler LSD** and **330 mm Brembo 4-pots**.\n\nTuning above ~255–260 HP requires **forged pistons and rods** due to piston #4 limits, while **98+ RON fuel** and M32 bearing care are essential for reliability.',
      de: 'Der Corsa E OPC ist ein **klassischer deutscher Kompaktsportler** mit lebendigem Heck, tiefen **Recaro-Schalen** und kerniger **Remus-Anlage**. Das **Performance-Paket** hebt ihn mit **Drexler-Sperre** und **330-mm-Brembo-4-Kolben** auf ein anderes Level.\n\nÜber ~255–260 PS sind wegen Kolben Nr. 4 **Schmiedekolben und Pleuel** Pflicht; **98+ Oktan** und M32-Pflege sichern die Haltbarkeit.',
      ru: 'Corsa E OPC — **классический немецкий хот-хэтч** с живой кормой, ковшами **Recaro** и выхлопом **Remus**. Версия **Performance-Paket** поднимает планку благодаря самоблоку **Drexler** и тормозам **Brembo 330 мм**.\n\nВыше ~255–260 л.с. обязательны **кованые поршни и шатуны**, а для надёжности критичны **АИ-98+** и уход за МКПП M32.'
    },
    engineCosts: {
      '1.6-turbo-opc-207': { group: 'opc-base', avgFuelL100: 8.8, fuelPrice: 1.88, tax: 178, ins: 940, service: 470 },
      '1.6-turbo-opc-pp-207': { group: 'opc-pp', avgFuelL100: 9.0, fuelPrice: 1.88, tax: 178, ins: 980, service: 560 }
    },
    groups: {
      'opc-base': {
        stats: {
          en: [
            { source: 'Club Data', value: 'Watch Piston #4', note: 'Safe stock & Stage 1 on 98+ RON fuel.' },
            { source: 'Gearbox', value: 'M32 Gen2', note: 'Change oil every 50k km; listen in 5th/6th.' }
          ],
          de: [
            { source: 'Szene-Daten', value: 'Kolben 4 beachten', note: 'Serie & Stage 1 sicher mit 98+ Oktan.' },
            { source: 'Getriebe', value: 'M32 Gen2', note: 'Öl alle 50 Tkm wechseln; 5./6. Gang prüfen.' }
          ],
          ru: [
            { source: 'Клубные данные', value: 'Беречь 4-й поршень', note: 'Сток и Stage 1 надёжны на АИ-98+.' },
            { source: 'КПП', value: 'M32 Gen2', note: 'Менять масло каждые 50 тыс. км.' }
          ]
        },
        extendedChecks: {
          en: ['Verify stock map & 98+ RON history', 'Listen to M32 in 5th/6th', 'Confirm timing belt kit'],
          de: ['Serienzustand & 98+ Oktan prüfen', 'M32 im 5./6. Gang hören', 'Zahnriemen-Nachweis prüfen'],
          ru: ['Проверить сток и АИ-98+', 'Послушать M32 на 5–6 пер.', 'Проверить замену ГРМ']
        },
        savingsNote: {
          en: 'Lower brake & tyre consumable cost than Performance-Paket.',
          de: 'Günstigere Brems- & Reifenkosten als das Performance-Paket.',
          ru: 'Расходники дешевле, чем у Performance-Paket.'
        },
        market: {
          supplyDemand: { en: 'Scarce clean stock cars; rising enthusiast interest.', de: 'Selten im Originalzustand; steigendes Interesse.', ru: 'Редкие в стоке; интерес энтузиастов растёт.' },
          sweetSpot: { en: '2016–2018 OPC with R4.0 (€12,500–€15,200).', de: '2016–2018 OPC mit R4.0 (12.500–15.200 €).', ru: '2016–2018 OPC с R4.0 (€12 500–15 200).' },
          outlook3to5yr: { en: 'Strong floor (€11,500–€14,000).', de: 'Stabiler Restwert (11.500–14.000 €).', ru: 'Устойчивый остаток (€11 500–14 000).' }
        }
      },
      'opc-pp': {
        stats: {
          en: [
            { source: 'Chassis', value: 'Drexler LSD', note: 'Transforms corner exits on B-roads & tracks.' },
            { source: 'Brakes', value: '330 mm Brembo', note: '4-piston calipers resist sustained fade.' }
          ],
          de: [
            { source: 'Fahrwerk', value: 'Drexler-Sperre', note: 'Top Traktion auf Landstraße und Kurs.' },
            { source: 'Bremse', value: '330 mm Brembo', note: 'Standfeste 4-Kolben-Anlage.' }
          ],
          ru: [
            { source: 'Шасси', value: 'Drexler LSD', note: 'Отличный зацеп на серпантине и треке.' },
            { source: 'Тормоза', value: 'Brembo 330 мм', note: '4-поршневые суппорты держат перегрев.' }
          ]
        },
        extendedChecks: {
          en: ['Test Drexler LSD in tight turns', 'Measure 330 mm Brembo discs', 'Verify LS gear oil history'],
          de: ['Drexler bei engem Wendekreis testen', '330-mm-Brembo messen', 'LS-Ölwechsel belegen lassen'],
          ru: ['Проверить Drexler в развороте', 'Замерить диски Brembo 330 мм', 'Уточнить замену LS-масла']
        },
        savingsNote: {
          en: 'Higher consumable cost offset by strong collector demand.',
          de: 'Höhere Verschleißkosten durch starken Werterhalt kompensiert.',
          ru: 'Высокая цена расходников окупается остаточной стоимостью.'
        },
        market: {
          supplyDemand: { en: 'Very rare stock PP cars; Opal Blue H02 leads.', de: 'Sehr seltene PP-Wagen; Opal Blau H02 am gefragtesten.', ru: 'Очень редкие сток PP; лидирует Opal Blau H02.' },
          sweetSpot: { en: '2016–2018 OPC PP in Opal Blue (€15,500–€18,800).', de: '2016–2018 OPC PP in Opal Blau (15.500–18.800 €).', ru: '2016–2018 OPC PP в Opal Blau (€15 500–18 800).' },
          outlook3to5yr: { en: 'Strong collector floor (€15,000–€19,000).', de: 'Stabile Wertanlage (15.000–19.000 €).', ru: 'Сильный коллекционный пол (€15 000–19 000).' }
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE OPC Specs', de: 'EU / DE OPC-Varianten', ru: 'Версии OPC' },
      sectionHint: { en: 'Performance-Paket adds Drexler LSD and 330 mm Brembo', de: 'Performance-Paket bringt Drexler-Sperre und 330-mm-Brembo', ru: 'Performance-Paket добавляет Drexler и Brembo 330 мм' },
      faceliftTitle: { en: 'MY2016 IntelliLink R4.0', de: 'MJ 2016 IntelliLink R4.0', ru: '2016 IntelliLink R4.0' },
      faceliftKicker: { en: 'MY2016', de: 'MJ 2016', ru: '2016' },
      trims: [
        {
          id: 'opc-standard',
          tierClass: 'tier-5',
          tier: { en: 'Base OPC', de: 'OPC Serie', ru: 'База OPC' },
          name: { en: 'OPC Standard', de: 'OPC Serie', ru: 'OPC Serie' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База' },
          isSweetSpot: false,
          summary: { en: 'Open diff, 308 mm brakes, Koni FSD, 17" wheels.', de: 'Offenes Diff, 308-mm-Bremse, Koni FSD, 17".', ru: 'Открытый дифф., 308 мм, Koni FSD, 17".' },
          highlights: { en: ['Recaro buckets', 'Remus exhaust'], de: ['Recaro-Schalen', 'Remus-Anlage'], ru: ['Ковши Recaro', 'Выхлоп Remus'] }
        },
        {
          id: 'opc-pp',
          tierClass: 'tier-8',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Performance-Paket', de: 'Performance-Paket', ru: 'Performance-Paket' },
          delta: { en: '+€3,000', de: '+3.000 €', ru: '+€3 000' },
          isSweetSpot: true,
          summary: { en: 'Drexler LSD, 330 mm Brembo 4-pot, firmer Koni FSD, 18".', de: 'Drexler-Sperre, 330-mm-Brembo, strafferes FSD, 18".', ru: 'Drexler LSD, Brembo 330 мм, жёстче FSD, 18".' },
          highlights: { en: ['Drexler LSD', '330 mm Brembo 4-pot'], de: ['Drexler-Sperre', '330-mm-Brembo'], ru: ['Самоблок Drexler', 'Brembo 330 мм'] }
        }
      ],
      matrix: [
        { feature: { en: 'Drexler Mechanical LSD', de: 'Drexler-Sperre', ru: 'Самоблок Drexler' }, vals: ['no', 'std'] },
        { feature: { en: '330 mm Brembo 4-Pot', de: '330-mm-Brembo-4-Kolben', ru: 'Brembo 330 мм' }, vals: ['no', 'std'] }
      ],
      interiorNotes: {
        en: ['Recaro buckets, flat-bottom OPC wheel & alloy pedals.'],
        de: ['Recaro-Schalen, abgeflachtes OPC-Lenkrad & Alupedale.'],
        ru: ['Ковши Recaro, скошенный руль OPC и алюминиевые педали.']
      },
      cabinByPowertrain: {
        petrol: { en: 'Remus exhaust fills the cabin under boost.', de: 'Remus-Anlage sorgt unter Last für kernigen Klang.', ru: 'Выхлоп Remus сочно звучит под нагрузкой.' }
      },
      faceliftUpgrades: {
        en: ['MY2016 replaced R3.0 with IntelliLink R4.0 & CarPlay.'],
        de: ['MJ 2016 brachte IntelliLink R4.0 mit CarPlay.'],
        ru: ['В 2016 году добавили IntelliLink R4.0 с CarPlay.']
      }
    }
  }
});
