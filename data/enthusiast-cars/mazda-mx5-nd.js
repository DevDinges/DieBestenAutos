// AutoDuel Enthusiast Vehicle Data — mazda-mx5-nd
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'mazda-mx5-nd',
    number: '03',
    carType: 'roadster',
    gridOrder: 3,
    gridLabel: 'Mazda MX-5 (ND)',
    yearMake: '2015-2026 MAZDA',
    shortTitle: 'MX-5 (ND)',
    fullName: '2015-2026 Mazda MX-5 (ND)',
    rarityClass: 'rarity-epic',
    drivetrain: 'RWD',
    image: 'assets/mazda-mx5-nd.webp',
    defaultEngineId: '2.0-skyactiv-g-184',
    productionSite: {
      country: 'JP',
      en: 'Japan (Hiroshima)',
      de: 'Japan (Hiroshima)',
      ru: 'Япония (Хиросима)'
    },
    sharedSpecs: {
      engineName: '2.0L SKYACTIV-G (ND2/ND3)',
      forcedInduction: '@na',
      injection: '@direct',
      clutchDmf: '@clutchDmf',
      driveline: 'RWD · Torsen LSD (2.0 MT)',
      timingDrive: '@chain',
      realWorldFuel: '6.5–7.3 L/100km',
      kerbWeight: '1,030 kg',
      powerToWeight: '5.60 kg/HP',
      sprint0100: '6.5 s',
      quarterMile: '14.8 s @ 154 km/h',
      sprint100200: '19.5 s',
      topSpeed: '219 km/h',
      peakTorque: '205 Nm',
      redlineRpm: '7,500 rpm · Naturally Aspirated',
      gearbox: '6-Speed Manual',
      shiftFeel: { en: 'Rifle-Bolt Direct-Linkage 6-MT', de: 'Knackige Direkt-Schaltgasse', ru: 'Эталонная короткоходная 6-МКПП' },
      exhaustNote: { en: 'Crisp NA Rasp (Aftermarket Popular)', de: 'Kerniger Sauger-Klang (Tuning-beliebt)', ru: 'Звонкий атмосферный тембр' },
      chassisFeel: { en: 'Featherweight 50:50 RWD Poise', de: 'Federleichte 50:50-Hecktrieb-Balance', ru: 'Лёгкое шасси RWD с балансом 50:50' },
      steeringRack: { en: 'Quick Direct EPS Rack', de: 'Direkte Lenkübersetzung', ru: 'Острая прямая рейка' },
      braking1000: '~34.5 m',
      brakeSetup: { en: '280 mm Discs (Brembo 4-Pot Opt.)', de: '280 mm Scheiben (Brembo 4-Kolben Opt.)', ru: '280 мм диски (опция Brembo 4-поршн.)' },
      tractionDiff: { en: 'RWD · Torsen Mechanical LSD (2.0 MT)', de: 'RWD · Mechanische Torsen-Sperre (2.0 MT)', ru: 'RWD · Механическая блокировка Torsen' },
      trackCooling: { en: 'Low-Mass Thermal Reserve (Add Oil Cooler for Track)', de: 'Geringe Masse (Ölkühler für Trackdays ratsam)', ru: 'Низкая масса (для трека нужен маслокулер)' },
      driverAidsOff: { en: 'Full DSC Off Button (DSC-Track on ND3)', de: 'DSC komplett abschaltbar (Rennstrecken-Modus ab ND3)', ru: 'Полное отключение DSC (DSC-Track на ND3)' },
      cabinMaterials: { en: 'Recaro Alcantara / Leather Buckets', de: 'Recaro-Alcantara / Ledersportsitze', ru: 'Ковши Recaro Alcantara / Кожа' },
      bespokeHardware: { en: 'Alu Power Plant Frame · Double Wishbone', de: 'Alu-Power-Plant-Frame · Doppelquerlenker', ru: 'Алюм. балка PPF · Двухрычажка' },
      stage1Gain: '200 HP · 220 Nm (Manifold + ECU)',
      maxStageHp: '300+ HP (Forged Turbo / SC)',
      internalsLimit: '~260–280 HP / 300 Nm Stock Internals & 6-MT',
      aftermarketSupport: { en: 'Massive Global Motorsport Ecosystem', de: 'Riesiges globales Motorsport-Angebot', ru: 'Огромный мировой рынок тюнинга' },
      knownWeakPoints: { en: 'Early ND1 2.0 Gearbox · Subframe Rust', de: 'Frühes ND1-2.0-Getriebe · Achsträger-Rost', ru: 'Ранняя МКПП ND1 2.0 · Ржавчина подрамника' },
      trackConsumables: { en: '205/45 R17 UHP · Low Pad/Tyre Wear', de: '205/45 R17 Sportreifen · Geringer Verschleiß', ru: '205/45 R17 UHP · Малый износ расходников' },
      partsCostTier: { en: 'Budget-Friendly Track Consumables', de: 'Sehr günstige Trackday-Verschleißteile', ru: 'Бюджетные расходники для трек-дней' },
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demFast',
      rideTuning: { en: 'Bilstein Sport Dampers (Supple Roll)', de: 'Bilstein-Sportdämpfer (lebendiges Wanken)', ru: 'Стойки Bilstein (живой крен)' },
      bootVolume: '130 L (ST) / 127 L (RF)'
    },
    sharedDossierBreakdowns: {
      accelerationSpeed: {
        sprint0100: '@sprintDynamic',
        quarterMile: {
          specs: [
            { k: 'quarterMileVal', v: '14.8 s @ 154 km/h (2.0 184 Stock)' },
            { k: 'sprint100200Val', v: '19.5 s (Stock) / ~11.0 s (Stage 3 FI)' }
          ],
          note: { en: 'Featherweight ~1,030 kg mass gives brisk low-speed launch, though NA power trails turbo hatches on long straights.', de: 'Leichte ~1.030 kg sorgen für spritzigen Antritt; auf langen Geraden fehlt ohne Aufladung etwas Druck.', ru: 'Масса ~1030 кг даёт бодрый старт, но на длинных прямых атмосферник уступает турбо-хэтчам.' }
        }
      },
      corneringBalanceGrip: {
        kerbWeight: { specs: [{ k: 'kerbWeight', v: '975–1,080 kg' }], note: { en: 'Around 300 kg lighter than modern hot hatches — changes direction instantaneously with minimal tyre heat.', de: 'Rund 300 kg leichter als moderne Hot-Hatches — lenkt blitzschnell und reifenschonend ein.', ru: 'Почти на 300 кг легче современных хот-хэтчей — мгновенно меняет траекторию и бережёт шины.' } },
        powerToWeight: { specs: [{ k: 'powerToWeightVal', v: '5.60 kg/HP (184 HP) / 3.95 kg/HP (Stage 3)' }], note: { en: 'Lightweight chassis makes every horsepower count on winding mountain roads.', de: 'Das geringe Gewicht lässt jedes einzelne PS auf kurvigen Pässen zählen.', ru: 'Малый вес превращает каждую лошадиную силу в чистую динамику на серпантине.' } }
      },
      brakingTrackFade: {
        braking1000: '@brakingDistDynamic',
        brakeSetup: { specs: [{ k: 'discHardware', v: '280 mm Discs (Brembo 4-Pot Opt.)' }], note: { en: 'Low kerb weight keeps 280 mm brakes cool on street; upgrade to Brembo or track pads for circuit sessions.', de: 'Dank Leichtbau bleiben 280-mm-Bremsen auf der Straße kühl; für Trackdays lohnen Sportbeläge.', ru: 'Малый вес бережёт 280-мм тормоза в городе; для трека стоит поставить спорт-колодки.' } }
      },
      powerGainsPotential: {
        stage1Gain: { specs: [{ k: 'stageCeiling', v: '200 HP (Manifold + ECU) / 260 HP (FI)' }], note: { en: 'NA tuning adds ~16–35 HP via header/cams; supercharging or turbocharging unlocks 250–300+ HP.', de: 'Saugertuning bringt ~16–35 PS per Krümmer/Nocken; Kompressor/Turbo erschließt 250–300+ PS.', ru: 'Атмосферный тюнинг даёт +16–35 л.с.; компрессор или турбо раскрывают 250–300+ л.с.' } },
        internalsHeadroom: { specs: [{ k: 'internalsLimitVal', v: '~260–280 HP / 300 Nm Stock Block & 6-MT' }], note: { en: 'High-compression 13.0:1 pistons and the compact 6-MT gearbox cap safe boost around 260–280 HP without forged internals.', de: 'Die 13,0:1-Verdichtung und das kompakte 6-Gang-Getriebe begrenzen sicheres Tuning auf ca. 260–280 PS.', ru: 'Степень сжатия 13.0:1 и компактная 6-МКПП ограничивают безопасный наддув на уровне ~260–280 л.с.' } }
      }
    },
    engines: [
      {
        id: '2.0-skyactiv-g-184',
        isDefault: true,
        fuelType: 'petrol',
        hp: 184,
        fullName: '2018-2024 Mazda MX-5 ND2/ND3 2.0 (184 HP)',
        engineBadge: '2.0L SKYACTIV-G • 184 HP',
        engineSubLabel: {
          en: '2.0L SKYACTIV-G (7,500 rpm) • 6-MT + Torsen LSD • 205 Nm',
          de: '2.0L Sauger (7.500/min) • 6-Gang + Torsen-Sperre • 205 Nm',
          ru: '2.0L Атмосферный (7500 об/мин) • 6-МКПП + Torsen • 205 Н·м'
        },
        originalMsrp: { en: '€31,990 New', de: '31.990 € Neu', ru: '€31 990 новый' },
        estUsedPrice: '€25,500',
        rarityLabel: { en: 'Purist Benchmark', de: 'Puristen-Maßstab', ru: 'Эталон пуриста' },
        perkLabel: { en: '7,500 rpm NA • Torsen LSD • ~1,030 kg', de: '7.500/min Sauger • Torsen-Sperre • ~1.030 kg', ru: '7500 об/мин • Torsen LSD • ~1030 кг' },
        remarkablePositives: {
          en: [
            'Telepathic ~1,030 kg RWD chassis with near-50:50 balance',
            'Razor-sharp 7,500 rpm naturally aspirated throttle response',
            'Benchmark rifle-bolt 6-speed manual + mechanical Torsen LSD',
            'Rock-bottom track consumable costs (205/45 R17 tyres & small pads)',
            'Strongest collector value retention after 2024 EU 2.0 discontinuation'
          ],
          de: [
            'Messerscharfes ~1.030-kg-RWD-Chassis mit 50:50-Gewichtsverteilung',
            'Sofortiges Ansprechverhalten des 7.500/min-Saugmotors',
            'Referenz-6-Gang-Schaltung samt mechanischer Torsen-Sperre',
            'Extrem günstige Trackday-Kosten (205/45 R17 & kompakte Bremsen)',
            'Höchster Sammler-Werterhalt seit dem EU-Aus des 2.0L 2024'
          ],
          ru: [
            'Прозрачное шасси RWD массой ~1030 кг с развесовкой 50:50',
            'Мгновенный отклик атмосферника с отсечкой на 7500 об/мин',
            'Эталонная 6-МКПП и механическая блокировка Torsen в базе',
            'Минимальная цена трек-дня (шины 205/45 R17 и доступные колодки)',
            'Максимальная ликвидность после снятия 2.0L с рынка ЕС в 2024 г.'
          ]
        },
        notableNegatives: {
          en: [
            'Modest highway straight-line pace compared to 300+ HP turbo rivals',
            'High 13.0:1 compression limits safe bolt-on turbo/SC boost headroom',
            'Soft factory roll & ride height benefit from coilovers for serious track use',
            'Compact 6-speed gearbox can overheat or wear under 280+ Nm track abuse',
            'Tiny 130 L boot & snug cabin limit long-distance GT luggage'
          ],
          de: [
            'Auf langen Autobahn-Geraden langsamer als 300-PS-Turbo-Rivalen',
            'Hohe 13,0:1-Verdichtung begrenzt sicheres Aufladungs-Potenzial',
            'Serienfahrwerk profitiert auf der Rennstrecke von Gewindefahrwerk & Stabis',
            'Kompaktes 6-Gang-Getriebe verträgt dauerhaft kaum über 280 Nm',
            'Winziger 130-L-Kofferraum und enges Cockpit für große Fahrer'
          ],
          ru: [
            'На длинных прямых уступает 300-сильным турбо-конкурентам',
            'Степень сжатия 13.0:1 ограничивает запас под наддув без доработок',
            'Мягкие крены в стоке просят койловеры и стабилизаторы для трека',
            'Компактная 6-МКПП не рассчитана на момент свыше 280 Н·м',
            'Скромный багажник 130 л и тесный салон для дальних поездок'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 184, nm: 205, sprint0100: '6.5 s', sprint100200: '19.5 s', quarterMile: '14.8 s @ 154 km/h', estCost: '€0', riskTier: 'stock',
            mods: { en: 'Factory 2.0 SKYACTIV-G & Torsen LSD', de: 'Serien-2.0-SKYACTIV-G & Torsen-Sperre', ru: 'Заводской 2.0 SKYACTIV-G и Torsen LSD' },
            notes: { en: 'Balanced OEM reliability baseline.', de: 'Ausgewogene Werks-Referenz.', ru: 'Надёжный заводской эталон.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 200, nm: 220, sprint0100: '6.1 s', sprint100200: '17.2 s', quarterMile: '14.4 s @ 159 km/h', estCost: '€1,400–€2,100', riskTier: 'safe',
            mods: { en: '4-1 Exhaust Manifold, Panel Filter & ECU Remap (98 RON)', de: 'Fächerkrümmer, Sportfilter & ECU-Abstimmung (98 Oktan)', ru: 'Равнодлинный коллектор 4-1, фильтр и чип-тюнинг (АИ-98)' },
            notes: { en: 'Unlocks crisp mid-range torque and sharper 7,700 rpm top-end.', de: 'Spürbar mehr Mitte und drehfreudigeres Top-End bis 7.700/min.', ru: 'Оживляет середину и уверенно тянет до 7700 об/мин.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 222, nm: 235, sprint0100: '5.7 s', sprint100200: '15.0 s', quarterMile: '13.9 s @ 165 km/h', estCost: '€3,800–€5,400', riskTier: 'moderate',
            mods: { en: 'Fast-Road Cams, Full Exhaust, Intake & ECU Calibration', de: 'Sportnockenwellen, Komplettanlage, Ansaugung & Abstimmung', ru: 'Спорт-валы, полный выхлоп, впуск и настройка ЭБУ' },
            notes: { en: 'Peak naturally aspirated sweet spot with motorsport soundtrack.', de: 'Krönung des Saugertunings mit reinrassigem Motorsport-Sound.', ru: 'Пик атмосферного тюнинга с ярким гоночным звуком.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 260, nm: 280, sprint0100: '4.9 s', sprint100200: '11.2 s', quarterMile: '13.1 s @ 176 km/h', estCost: '€6,500–€9,000', riskTier: 'elevated',
            mods: { en: 'Bolt-On Supercharger / Turbo Kit + Oil Cooler + Uprated Clutch', de: 'Kompressor- / Turbo-Kit + Ölkühler + Sportkupplung', ru: 'Кит компрессора / турбо + маслокулер + усиленное сцепление' },
            notes: { en: 'Transforms power-to-weight to ~3.95 kg/HP; torque capped for stock gearbox.', de: 'Senkt das Leistungsgewicht auf ~3,95 kg/PS; Drehmoment getriebeschonend begrenzt.', ru: 'Удельная масса ~3,95 кг/л.с.; момент ограничен ради ресурса МКПП.' }
          },
          {
            id: 'stage4',
            label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' },
            hp: 315, nm: 340, sprint0100: '4.4 s', sprint100200: '9.4 s', quarterMile: '12.4 s @ 187 km/h', estCost: '€13,000–€18,000', riskTier: 'high',
            mods: { en: 'Forged Pistons/Rods, Lowered Compression, Turbo + Reinforced Gearbox', de: 'Schmiedekolben/-Pleuel, Turbo & verstärktes Getriebe', ru: 'Кованая поршневая, турбо-кит и усиленная КПП' },
            notes: { en: 'Full track-weapon build requiring upgraded diff and cooling.', de: 'Kompromissloser Tracktool-Umbau samt verstärktem Antriebsstrang.', ru: 'Полноценный трек-проект с усилением всей трансмиссии.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 7.4, badges: { en: ['6.5s 0–100', '14.8s 1/4 Mile'], de: ['6,5s 0–100', '14,8s 1/4 Meile'], ru: ['6,5с 0–100', '14,8с квотер'] } },
          throttlePowerband: { score: 8.8, badges: { en: ['7,500 rpm NA', 'Instant Response'], de: ['7.500/min Sauger', 'Sofortiges Gas'], ru: ['7500 об/мин', 'Мгновенный отклик'] } },
          gearboxEngagement: { score: 9.5, badges: { en: ['Rifle-Bolt 6-MT', 'Reinforced ND2'], de: ['Referenz-6-Gang', 'Verstärkte ND2'], ru: ['Эталон 6-МКПП', 'Усиленная ND2'] } },
          exhaustSoundCharacter: { score: 7.8, badges: { en: ['Crisp NA Rasp', 'High-Rev Bark'], de: ['Kerniger Sauger', 'Drehzahl-Sound'], ru: ['Звонкий атмосферник', 'Азартный тембр'] } },
          corneringBalanceGrip: { score: 9.4, badges: { en: ['~1,030 kg Mass', '50:50 RWD Balance'], de: ['~1.030 kg Masse', '50:50-Balance'], ru: ['~1030 кг масса', 'Баланс 50:50 RWD'] } },
          steeringFeedback: { score: 9.0, badges: { en: ['Telepathic Turn-In', 'Quick Direct Rack'], de: ['Messerscharf', 'Direkte Lenkung'], ru: ['Точный вход', 'Острый руль'] } },
          brakingTrackFade: { score: 7.8, badges: { en: ['Low Mass Advantage', 'Brembo Opt.'], de: ['Leichtbau-Vorteil', 'Brembo-Option'], ru: ['Лёгкий вес', 'Опция Brembo'] } },
          trackHardwareCooling: { score: 8.2, badges: { en: ['Torsen LSD', 'Alu PPF Frame'], de: ['Torsen-Sperre', 'Alu-PPF-Rahmen'], ru: ['Блокировка Torsen', 'Алюм. балка PPF'] } },
          rawnessAnalogFeel: { score: 9.6, badges: { en: ['Purest Modern Roadster', 'Open-Top Drama'], de: ['Puristischer Roadster', 'Offener Fahrspaß'], ru: ['Чистый аналог', 'Эмоции родстера'] } },
          drivingPositionCockpit: { score: 8.5, badges: { en: ['Low Hip Point', 'Telescopic Wheel'], de: ['Tiefe Sitzposition', 'Teleskop-Lenkrad'], ru: ['Низкая посадка', 'Вылет руля'] } },
          presenceSpecialness: { score: 8.6, badges: { en: ['Iconic Kodo Silhouette', 'RF Targa Option'], de: ['Kodo-Silhouette', 'RF-Targa-Option'], ru: ['Стиль Kodo', 'Версия RF Targa'] } },
          powerGainsPotential: { score: 6.8, badges: { en: ['+16–38 HP NA', '260 HP Supercharger'], de: ['+16–38 PS Sauger', '260 PS Kompressor'], ru: ['+16–38 л.с. атмо', '260 л.с. наддув'] } },
          internalsHeadroom: { score: 6.4, badges: { en: ['13.0:1 High CR', '~280 Nm 6-MT Cap'], de: ['13,0:1 Verdichtung', '~280 Nm Limit'], ru: ['Степень 13.0:1', 'Лимит КПП ~280 Н·м'] } },
          aftermarketEcosystem: { score: 9.4, badges: { en: ['Massive Global Scene', 'BBR / Goodwin / Öhlins'], de: ['Riesige Szene', 'Top-Teileauswahl'], ru: ['Огромный рынок', 'Любой тюнинг'] } },
          enthusiastReliability: {
            score: 8.8,
            badges: { en: ['Zero Turbo Heat', 'Reinforced ND2 Box'], de: ['Keine Turbo-Hitze', 'Verstärkte ND2-Box'], ru: ['Без турбо-нагрева', 'Усиленная КПП'] },
            dossier: {
              en: {
                headline: 'High-revving NA dependability — add coilovers and fresh fluids for track days',
                strengths: ['No turbocharger heat soak or intercooler leaks', 'Reinforced ND2/ND3 gearbox solves early ND1 fragility'],
                watchouts: ['Stock rear subframe needs cavity wax if driven in winter salt', 'Sustained circuit laps benefit from a dedicated oil cooler'],
                beforeYouBuy: ['Listen for smooth cold start and clean revving to 7,500 rpm', 'Check 1st-to-2nd shift crispness and rear diff silence', 'Inspect rear subframe and underbody for salt corrosion'],
                trackAndTuningNotes: ['Fit DOT 4 Racing brake fluid, track pads, and a fast-road alignment (-2° camber) before your first circuit day']
              },
              de: {
                headline: 'Drehzahlfester Sauger ohne Turbo-Hitze — mit Fahrwerk & frischen Ölen bereit für die Strecke',
                strengths: ['Keine Turbo-Hitzeentwicklung und keine Ladedruck-Lecks', 'Verstärktes ND2/ND3-Getriebe behebt frühe ND1-Schwächen'],
                watchouts: ['Stahl-Hinterachsträger bei Winterbetrieb früh versiegeln', 'Für lange Stints auf der Rennstrecke empfiehlt sich ein Zusatz-Ölkühler'],
                beforeYouBuy: ['Sauberen Kaltlauf und Drehfreude bis 7.500/min testen', 'Schaltvorgang 1–2 sowie ruhiges Torsen-Differenzial prüfen', 'Hinterachsträger auf Streusalz-Rost inspizieren'],
                trackAndTuningNotes: ['Vor dem ersten Einsatz auf der Rennstrecke DOT-4-Racing-Bremsflüssigkeit, Sportbeläge und Sport-Achsvermessung (-2° Sturz) fahren']
              },
              ru: {
                headline: 'Выносливый высокооборотистый атмосферник без перегрева турбины',
                strengths: ['Нет перегрева турбины и утечек наддува', 'Усиленная МКПП ND2/ND3 решила ранние проблемы ND1'],
                watchouts: ['Задний подрамник боится зимних реагентов без антикора', 'Для длинных трек-сессий желателен дополнительный маслокулер'],
                beforeYouBuy: ['Оцените ровный холодный пуск и чистую раскрутку до 7500 об/мин', 'Проверьте чёткость 1–2 передач и тишину редуктора', 'Осмотрите задний подрамник на коррозию'],
                trackAndTuningNotes: ['Перед трек-днём залейте тормозную жидкость DOT 4 Racing, поставьте спорт-колодки и настройте развал (-2°)']
              }
            }
          },
          consumablesPartsCost: {
            score: 9.1,
            badges: { en: ['205/45 R17 Cheap', 'Low Brake Wear'], de: ['205/45 R17 günstig', 'Kaum Verschleiß'], ru: ['Дешёвые 205/45 R17', 'Малый износ'] },
            repairGuide: {
              routine: [
                { action: { en: '6-MT & Torsen LSD oil + high-temp brake fluid', de: 'Getriebe-, Torsen-Öl & Renn-Bremsflüssigkeit', ru: 'Масло МКПП, Torsen и спорт-тормозная жидкость' }, when: { en: '25,000 km / Track Season', de: '25.000 km / Rennstrecken-Saison', ru: '25 000 км / Трек-сезон' }, cost: '€220–€340' },
                { action: { en: 'Fast-road / track alignment & cam-bolt greasing', de: 'Sport-Achsvermessung & Exzenterschrauben fetten', ru: 'Спортивный сход-развал и смазка болтов' }, when: { en: 'Annual / 15,000 km', de: 'Jährlich / 15.000 km', ru: 'Раз в год / 15 000 км' }, cost: '€120–€190' }
              ],
              critical: [
                { action: { en: 'Rear subframe cavity wax & rust protection', de: 'Hinterachsträger-Hohlraumversiegelung', ru: 'Антикоррозийная обработка заднего подрамника' }, when: { en: 'Pre-Winter / 80,000 km', de: 'Vor Winter / 80.000 km', ru: 'До зимы / 80 000 км' }, cost: '€350–€650', risk: { en: 'Seized alignment bolts & subframe corrosion', de: 'Festgerostete Exzenter & Achsträger-Rost', ru: 'Закисание болтов и ржавчина подрамника' }, damage: '€1,400–€2,400' }
              ]
            }
          },
          collectorResaleValue: { score: 9.2, badges: { en: ['EU 2.0 Discontinued', 'Future Classic'], de: ['EU-2.0-Auslaufmodell', 'Künftiger Klassiker'], ru: ['Снят в ЕС 2024', 'Будущая классика'] } },
          weekendDailyUsability: { score: 6.2, badges: { en: ['130L Micro Boot', '2-Seat Roadster'], de: ['130L Kofferraum', 'Zweisitzer'], ru: ['Багажник 130 л', 'Строго 2 места'] } }
        }
      },

      {
        id: '2.0-skyactiv-g-160',
        isDefault: false,
        fuelType: 'petrol',
        hp: 160,
        fullName: '2015-2018 Mazda MX-5 ND1 2.0 (160 HP)',
        engineBadge: '2.0L SKYACTIV-G • 160 HP',
        engineSubLabel: {
          en: '2.0L SKYACTIV-G (6,800 rpm) • 6-MT + Torsen LSD • 200 Nm',
          de: '2.0L Sauger (6.800/min) • 6-Gang + Torsen-Sperre • 200 Nm',
          ru: '2.0L Атмосферный (6800 об/мин) • 6-МКПП + Torsen • 200 Н·м'
        },
        originalMsrp: { en: '€26,890 New', de: '26.890 € Neu', ru: '€26 890 новый' },
        estUsedPrice: '€19,500',
        rarityLabel: { en: 'Value Roadster', de: 'Preis-Tipp', ru: 'Выгодный вход' },
        perkLabel: { en: '200 Nm Mid-Range • Torsen LSD • ~1,020 kg', de: '200 Nm Mitte • Torsen-Sperre • ~1.020 kg', ru: '200 Н·м в середине • Torsen • ~1020 кг' },
        remarkablePositives: {
          en: [
            'Lower used entry price than ND2 184 HP with same ~1,020 kg chassis',
            'Strong 200 Nm mid-range torque for B-road and weekend driving',
            'Torsen mechanical LSD & Bilstein dampers on Sport 6-MT trims',
            'Huge aftermarket support (manifold + tune closes gap to ND2)',
            'Cheap 17" consumables and reliable chain-driven NA engine'
          ],
          de: [
            'Günstigerer Einstieg als ND2 184 PS bei identischer ~1.020-kg-Basis',
            'Kräftige 200 Nm in der Mitte für entspanntes Landstraßen-Tempo',
            'Torsen-Sperre & Bilstein-Dämpfer bei Sports-Line-Modellen',
            'Riesiges Tuning-Angebot (Krümmer + Software schließt Lücke zum ND2)',
            'Günstige 17"-Verschleißteile und robuster Ketten-Saugmotor'
          ],
          ru: [
            'Доступнее по цене, чем ND2 184 л.с., при той же лёгкой базе ~1020 кг',
            'Уверенные 200 Н·м в середине для динамичной езды по серпантинам',
            'Блокировка Torsen и стойки Bilstein в версии Sports-Line',
            'Огромный выбор тюнинга (коллектор + прошивка приближают к ND2)',
            'Недорогие 17" расходники и надёжный цепной атмосферник'
          ]
        },
        notableNegatives: {
          en: [
            'Early 2015–2017 ND1 6-MT gearboxes had weak 2nd/3rd gear teeth',
            '6,800 rpm redline feels flatter above 5,500 rpm than 184 HP ND2',
            'No telescoping steering column on ND1 limits tall-driver fit',
            'Single-mass flywheel & early diff/gearbox dislike hard clutch kicks',
            '130 L boot and 2-seat cockpit restrict touring practicality'
          ],
          de: [
            'Frühe 2015–2017er ND1-Getriebe hatten teils schwache 2./3.-Gang-Räder',
            '6.800/min-Limit wirkt über 5.500/min zäher als beim 184-PS-ND2',
            'Fehlende Lenkrad-Längsverstellung erschwert großen Fahrern die Position',
            'Frühes Getriebe verträgt harte Kupplungsschnalzer oder Drifts schlecht',
            'Kleiner 130-L-Kofferraum und enges Zweisitzer-Cockpit'
          ],
          ru: [
            'Ранние МКПП ND1 (2015–2017) имеют слабые шестерни 2-й и 3-й передач',
            'Отсечка на 6800 об/мин скисает наверху по сравнению с ND2 (184 л.с.)',
            'На ND1 нет регулировки руля по вылету для высоких водителей',
            'Ранняя коробка плохо переносит жёсткие старты с броском сцепления',
            'Маленький багажник 130 л и тесный двухместный салон'
          ]
        },
        specOverrides: {
          engineName: '2.0L SKYACTIV-G (ND1)',
          sprint0100: '7.3 s',
          quarterMile: '15.4 s @ 147 km/h',
          sprint100200: '23.8 s',
          topSpeed: '214 km/h',
          peakTorque: '200 Nm',
          redlineRpm: '6,800 rpm · Naturally Aspirated',
          kerbWeight: '1,020 kg',
          powerToWeight: '6.38 kg/HP',
          clutchDmf: '@singleClutch',
          realWorldFuel: '6.4–7.2 L/100km',
          stage1Gain: '178 HP · 215 Nm (Manifold + ECU)',
          maxStageHp: '280 HP (Forged Turbo / SC)',
          internalsLimit: '~240–250 HP / 270 Nm (Early ND1 6-MT Limit)'
        },
        tuningStages: [
          { id: 'stock', label: { en: 'Stock', de: 'Serie', ru: 'Сток' }, hp: 160, nm: 200, sprint0100: '7.3 s', sprint100200: '23.8 s', quarterMile: '15.4 s @ 147 km/h', estCost: '€0', riskTier: 'stock', mods: { en: 'Factory ND1 2.0 SKYACTIV-G', de: 'Serien-ND1-2.0-SKYACTIV-G', ru: 'Заводской ND1 2.0 SKYACTIV-G' }, notes: { en: 'Baseline OEM spec.', de: 'Werks-Referenz.', ru: 'Заводской эталон.' } },
          { id: 'stage1', label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' }, hp: 178, nm: 215, sprint0100: '6.7 s', sprint100200: '20.4 s', quarterMile: '14.9 s @ 152 km/h', estCost: '€1,300–€2,000', riskTier: 'safe', mods: { en: '4-1 Header + ECU Remap (7,200 rpm)', de: 'Fächerkrümmer + ECU-Software (7.200/min)', ru: 'Коллектор 4-1 + чип-тюнинг (7200 об/мин)' }, notes: { en: 'Wakes up top-end pull nicely.', de: 'Belebt die Drehfreude spürbar.', ru: 'Оживляет верха мотора.' } },
          { id: 'stage2', label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' }, hp: 198, nm: 228, sprint0100: '6.2 s', sprint100200: '17.6 s', quarterMile: '14.4 s @ 158 km/h', estCost: '€3,500–€5,000', riskTier: 'moderate', mods: { en: 'Fast-Road Cams, Full Exhaust & Intake', de: 'Sportnockenwellen, Komplettanlage & Ansaugung', ru: 'Спорт-валы, полный выхлоп и впуск' }, notes: { en: 'Matches stock ND2 184 HP pace.', de: 'Erreicht Serien-ND2-184-PS-Niveau.', ru: 'Выходит на уровень стокового ND2 184 л.с.' } },
          { id: 'stage3', label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' }, hp: 245, nm: 265, sprint0100: '5.2 s', sprint100200: '12.4 s', quarterMile: '13.4 s @ 171 km/h', estCost: '€6,200–€8,500', riskTier: 'elevated', mods: { en: 'Bolt-On Supercharger / Turbo Kit + Oil Cooler', de: 'Kompressor- / Turbo-Kit + Ölkühler', ru: 'Компрессор / турбо-кит + маслокулер' }, notes: { en: 'Keep torque conservative on early ND1 6-MT.', de: 'Drehmoment beim frühen ND1-Getriebe begrenzen.', ru: 'Берегите раннюю 6-МКПП от избытка момента.' } },
          { id: 'stage4', label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' }, hp: 295, nm: 320, sprint0100: '4.6 s', sprint100200: '10.1 s', quarterMile: '12.7 s @ 183 km/h', estCost: '€12,500–€17,000', riskTier: 'high', mods: { en: 'Forged Internals, Turbo + Reinforced/NC Gearbox Swap', de: 'Schmiedemotor, Turbo & verstärktes Getriebe', ru: 'Кованая поршневая, турбо и усиленная КПП' }, notes: { en: 'Full motorsport conversion.', de: 'Kompletter Motorsport-Umbau.', ru: 'Полноценный гоночный проект.' } }
        ],
        subStats: {
          accelerationSpeed: { score: 6.7, badges: { en: ['7.3s 0–100', '15.4s 1/4 Mile'], de: ['7,3s 0–100', '15,4s 1/4 Meile'], ru: ['7,3с 0–100', '15,4с квотер'] } },
          throttlePowerband: { score: 7.9, badges: { en: ['200 Nm Mid-Range', '6,800 rpm Limit'], de: ['200 Nm Mitte', '6.800/min Limit'], ru: ['200 Н·м тяга', 'Отсечка 6800'] } },
          gearboxEngagement: { score: 8.2, badges: { en: ['Crisp 6-MT', 'Early ND1 Watch-Out'], de: ['Knackige 6-Gang', 'ND1-Getriebe prüfen'], ru: ['Чёткая 6-МКПП', 'Риск ранней ND1'] } },
          exhaustSoundCharacter: { score: 7.5, badges: { en: ['Clean NA Note', 'Exhaust Friendly'], de: ['Sauberer Sauger', 'Auspuff-freundlich'], ru: ['Чистый звук', 'Легко доработать'] } },
          corneringBalanceGrip: { score: 9.3, badges: { en: ['~1,020 kg Mass', 'Torsen LSD'], de: ['~1.020 kg Masse', 'Torsen-Sperre'], ru: ['~1020 кг масса', 'Блокировка Torsen'] } },
          steeringFeedback: { score: 8.9, badges: { en: ['Telepathic Turn-In', 'Quick Direct Rack'], de: ['Messerscharf', 'Direkte Lenkung'], ru: ['Точный вход', 'Острый руль'] } },
          brakingTrackFade: { score: 7.7, badges: { en: ['Low Mass Advantage', '280mm Discs'], de: ['Leichtbau-Vorteil', '280mm Scheiben'], ru: ['Лёгкий вес', 'Диски 280 мм'] } },
          trackHardwareCooling: { score: 7.9, badges: { en: ['Torsen LSD', 'Alu PPF Frame'], de: ['Torsen-Sperre', 'Alu-PPF-Rahmen'], ru: ['Блокировка Torsen', 'Алюм. балка PPF'] } },
          rawnessAnalogFeel: { score: 9.4, badges: { en: ['Pure Roadster Feel', 'Single-Mass Flywheel'], de: ['Purer Roadster', 'Einmassenschwung'], ru: ['Чистый родстер', 'Острый отклик'] } },
          drivingPositionCockpit: { score: 7.9, badges: { en: ['Low Hip Point', 'No Reach Adjust'], de: ['Tiefe Sitzposition', 'Ohne Längsverst.'], ru: ['Низкая посадка', 'Без вылета руля'] } },
          presenceSpecialness: { score: 8.4, badges: { en: ['Iconic Kodo Silhouette', 'RF Targa Option'], de: ['Kodo-Silhouette', 'RF-Targa-Option'], ru: ['Стиль Kodo', 'Версия RF Targa'] } },
          powerGainsPotential: { score: 6.5, badges: { en: ['+18–38 HP NA', '245 HP Boosted'], de: ['+18–38 PS Sauger', '245 PS Kompressor'], ru: ['+18–38 л.с. атмо', '245 л.с. наддув'] } },
          internalsHeadroom: { score: 6.0, badges: { en: ['Early 6-MT Cap', '13.0:1 High CR'], de: ['Frühes 6-Gang-Limit', '13,0:1 Verdichtung'], ru: ['Лимит ранней КПП', 'Степень 13.0:1'] } },
          aftermarketEcosystem: { score: 9.4, badges: { en: ['Massive Global Scene', 'BBR / Goodwin / Öhlins'], de: ['Riesige Szene', 'Top-Teileauswahl'], ru: ['Огромный рынок', 'Любой тюнинг'] } },
          enthusiastReliability: {
            score: 8.1,
            badges: { en: ['Robust NA Block', 'Check ND1 Gearbox'], de: ['Robuster Block', 'ND1-Getriebe prüfen'], ru: ['Надёжный мотор', 'Проверить КПП ND1'] },
            dossier: {
              en: {
                headline: 'Bulletproof 2.0L NA block — inspect 2015–2017 ND1 gearbox revision before track abuse',
                strengths: ['Zero turbocharger heat soak on track', 'Simple mechanical layout keeps weekend upkeep low'],
                watchouts: ['2015–2017 ND1 2.0L manuals had fragile 2nd/3rd gear teeth under hard shifts', 'Treat steel rear subframe early if driven in winter'],
                beforeYouBuy: ['Test hard 1–2 and 2–3 shifts above 5,500 rpm', 'Verify if gearbox was replaced under warranty with a revised unit', 'Inspect rear subframe for salt corrosion'],
                trackAndTuningNotes: ['If tracking an early ND1 heavily, monitor gearbox oil temps and change 75W-80 fluid every 20,000 km']
              },
              de: {
                headline: 'Unverwüstlicher 2.0L-Block — frühe ND1-Getriebe vor Trackday-Einsatz genau prüfen',
                strengths: ['Keine Turbo-Hitzeentwicklung', 'Überschaubare Technik mit günstigen Wartungskosten'],
                watchouts: ['Frühe 2015–2017er 2.0-Getriebe zeigten schwache 2./3.-Gang-Räder', 'Stahl-Hinterachsträger vor Winterbetrieb versiegeln'],
                beforeYouBuy: ['Harte Schaltvorgänge 1–2 und 2–3 bei 5.500+/min testen', 'Prüfen, ob bereits ein überarbeitetes Austauschgetriebe verbaut wurde', 'Hinterachsträger auf Rostansatz prüfen'],
                trackAndTuningNotes: ['Bei Trackdays im ND1 Getriebeöl alle 20.000 km wechseln und harte Kupplungsschnalzer vermeiden']
              },
              ru: {
                headline: 'Крепкий атмосферный блок 2.0L — проверьте ревизию МКПП 2015–2017 гг. перед треком',
                strengths: ['Нет перегрева турбины на трек-днях', 'Простая конструкция и недорогое обслуживание'],
                watchouts: ['На ранних ND1 2.0 (2015–2017) слабые шестерни 2-й и 3-й передач', 'Задний подрамник требует антикора при зимней езде'],
                beforeYouBuy: ['Проверьте быстрые переключения 1–2 и 2–3 на 5500+ об/мин', 'Уточните, менялась ли КПП на усиленную ревизию', 'Осмотрите задний подрамник на коррозию'],
                trackAndTuningNotes: ['При активных трек-днях на ранней МКПП ND1 меняйте масло каждые 20 тыс. км и избегайте бросков сцепления']
              }
            }
          },
          consumablesPartsCost: {
            score: 9.0,
            badges: { en: ['205/45 R17 Cheap', 'Low Brake Wear'], de: ['205/45 R17 günstig', 'Kaum Verschleiß'], ru: ['Дешёвые 205/45 R17', 'Малый износ'] },
            repairGuide: {
              routine: [{ action: { en: 'Frequent 6-MT & Torsen oil + racing brake fluid', de: 'Häufiger Getriebe-/Torsen-Ölwechsel & Renn-Fluid', ru: 'Частая замена масла МКПП/Torsen и спорт-DOT4' }, when: { en: '20,000 km / Track Season', de: '20.000 km / Rennstrecken-Saison', ru: '20 000 км / Трек-сезон' }, cost: '€210–€320' }],
              critical: [{ action: { en: 'Early ND1 6-MT 2nd/3rd gear revision if noisy', de: 'Frühes ND1-Getriebe (2./3. Gang) revidieren', ru: 'Ревизия 2-й/3-й передач ранней МКПП ND1' }, when: { en: 'If crunching / Track use', de: 'Bei Geräuschen / Rennstrecke', ru: 'При хрусте / на треке' }, cost: '€1,400–€2,600', risk: { en: 'Gear tooth shear under aggressive shifts', de: 'Zahnausfall bei harten Schaltvorgängen', ru: 'Срез зубьев при жёстких переключениях' }, damage: '€2,800+' }]
            }
          },
          collectorResaleValue: { score: 8.7, badges: { en: ['Strong Demand', '2.0L RWD Appeal'], de: ['Hohe Nachfrage', 'Beliebter 2.0L'], ru: ['Высокий спрос', 'Популярный 2.0L'] } },
          weekendDailyUsability: { score: 6.1, badges: { en: ['130L Micro Boot', '2-Seat Roadster'], de: ['130L Kofferraum', 'Zweisitzer'], ru: ['Багажник 130 л', 'Строго 2 места'] } }
        }
      },

      {
        id: '1.5-skyactiv-g-132',
        isDefault: false,
        fuelType: 'petrol',
        hp: 132,
        fullName: '2018-2026 Mazda MX-5 ND2/ND3 1.5 (132 HP)',
        engineBadge: '1.5L SKYACTIV-G • 132 HP',
        engineSubLabel: {
          en: '1.5L SKYACTIV-G (7,500 rpm) • 6-MT • 152 Nm',
          de: '1.5L Sauger (7.500/min) • 6-Gang • 152 Nm',
          ru: '1.5L Атмосферный (7500 об/мин) • 6-МКПП • 152 Н·м'
        },
        originalMsrp: { en: '€25,490 New', de: '25.490 € Neu', ru: '€25 490 новый' },
        estUsedPrice: '€21,400',
        rarityLabel: { en: 'Momentum Purist', de: 'Leichtbau-Purist', ru: 'Лёгкий пурист' },
        perkLabel: { en: '~990 kg • 7,500 rpm • Telescopic Wheel', de: '~990 kg • 7.500/min • Teleskop-Lenkrad', ru: '~990 кг • 7500 об/мин • Вылет руля' },
        remarkablePositives: {
          en: [
            'Lightest modern ND2/ND3 setup (~990 kg) with razor-sharp front end',
            'Eager 7,500 rpm revver lets you wring out every gear on B-roads',
            'Telescoping steering wheel & CarPlay standard from ND2 onward',
            'Cheapest track consumables in the class (195/50 R16 tyres)',
            'Bulletproof 1.5L gearbox handles full-throttle shifts effortlessly'
          ],
          de: [
            'Leichteste ND2/ND3-Basis (~990 kg) mit extrem direkter Vorderachse',
            'Drehfreudiger 7.500/min-Motor erlaubt volles Ausdrehen auf der Landstraße',
            'Teleskop-Lenkrad & CarPlay ab ND2 serienmäßig an Bord',
            'Günstigste Trackday-Reifen der Klasse (195/50 R16)',
            'Unzerstörbares Getriebe dank moderater 152 Nm Drehmoment'
          ],
          ru: [
            'Самый лёгкий ND2/ND3 (~990 кг) с невероятно острой передней осью',
            'Мотор крутится до 7500 об/мин — позволяет выкручивать каждую передачу',
            'Регулировка руля по вылету и CarPlay в базе с поколения ND2',
            'Самые доступные шины в классе для трека и серпантинов (195/50 R16)',
            'Неубиваемая МКПП при скромном моменте 152 Н·м'
          ]
        },
        notableNegatives: {
          en: [
            'No mechanical Torsen LSD on European 1.5L models (open diff)',
            '8.3 s 0–100 sprint feels modest on fast circuits and autobahns',
            'Limited forced-induction tuning headroom compared to 2.0L',
            'Soft factory suspension rolls heavily under sticky track tyres',
            '130 L boot & 2-seat cockpit restrict touring luggage'
          ],
          de: [
            'Kein mechanisches Torsen-Sperrdifferenzial im EU-1.5L-Modell',
            '8,3 s auf 100 km/h wirken auf schnellen Kursen und Autobahnen zäh',
            'Weniger Tuning-Potenzial für Aufladung als beim 2.0L-Motor',
            'Weiches Serienfahrwerk neigt sich mit Semislicks deutlich',
            'Kleiner 130-L-Kofferraum und enges Zweisitzer-Cockpit'
          ],
          ru: [
            'На европейских 1.5L нет механической блокировки Torsen',
            'Разгон 8,3 с до 100 км/ч скромноват для быстрых трасс и автобанов',
            'Скромнее потенциал под серьёзный тюнинг по сравнению с 2.0L',
            'Мягкая стоковая подвеска заметно кренится на цепкой резине',
            'Багажник 130 л и тесный двухместный кокпит'
          ]
        },
        specOverrides: {
          engineName: '1.5L SKYACTIV-G (ND2/ND3)',
          driveline: 'RWD · Open Diff',
          tractionDiff: { en: 'RWD · Open Differential', de: 'RWD · Offenes Differenzial', ru: 'RWD · Свободный дифференциал' },
          sprint0100: '8.3 s',
          quarterMile: '16.1 s @ 139 km/h',
          sprint100200: '31.5 s',
          topSpeed: '204 km/h',
          peakTorque: '152 Nm',
          kerbWeight: '990 kg',
          powerToWeight: '7.50 kg/HP',
          clutchDmf: '@singleClutch',
          realWorldFuel: '5.8–6.5 L/100km',
          trackConsumables: { en: '195/50 R16 UHP · Ultra-Low Wear', de: '195/50 R16 Sportreifen · Minimaler Verschleiß', ru: '195/50 R16 UHP · Минимальный износ' },
          stage1Gain: '145 HP · 164 Nm (Manifold + ECU)',
          maxStageHp: '215 HP (Bolt-On Turbo / SC)',
          internalsLimit: '~200–215 HP Stock Block'
        },
        tuningStages: [
          { id: 'stock', label: { en: 'Stock', de: 'Serie', ru: 'Сток' }, hp: 132, nm: 152, sprint0100: '8.3 s', sprint100200: '31.5 s', quarterMile: '16.1 s @ 139 km/h', estCost: '€0', riskTier: 'stock', mods: { en: 'Factory 1.5 SKYACTIV-G', de: 'Serien-1.5-SKYACTIV-G', ru: 'Заводской 1.5 SKYACTIV-G' }, notes: { en: 'Momentum-car baseline.', de: 'Puristische Werks-Referenz.', ru: 'Эталон лёгкого драйва.' } },
          { id: 'stage1', label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' }, hp: 145, nm: 164, sprint0100: '7.7 s', sprint100200: '26.5 s', quarterMile: '15.6 s @ 144 km/h', estCost: '€1,200–€1,800', riskTier: 'safe', mods: { en: '4-1 Header, Intake & ECU Tune', de: 'Fächerkrümmer, Ansaugung & ECU-Software', ru: 'Коллектор 4-1, впуск и прошивка' }, notes: { en: 'Sharpens throttle and midrange.', de: 'Schärft Gasannahme und Mitte.', ru: 'Улучшает отклик и середину.' } },
          { id: 'stage2', label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' }, hp: 160, nm: 175, sprint0100: '7.2 s', sprint100200: '22.8 s', quarterMile: '15.2 s @ 149 km/h', estCost: '€3,200–€4,500', riskTier: 'moderate', mods: { en: 'Cams, Full Exhaust & 7,800 rpm Calibration', de: 'Nockenwellen, Komplettanlage & 7.800/min', ru: 'Валы, полный выхлоп и отсечка 7800' }, notes: { en: 'Pure screaming NA character.', de: 'Hochdrehender Saugmotor-Spaß.', ru: 'Яркий высокооборотистый характер.' } },
          { id: 'stage3', label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' }, hp: 205, nm: 225, sprint0100: '5.9 s', sprint100200: '15.5 s', quarterMile: '14.1 s @ 162 km/h', estCost: '€5,800–€8,000', riskTier: 'elevated', mods: { en: 'Bolt-On Turbo / Supercharger Kit + Clutch', de: 'Turbo-/Kompressor-Kit + Kupplung', ru: 'Турбо-/компрессор-кит + сцепление' }, notes: { en: 'Add aftermarket LSD for traction.', de: 'Nachrüst-Sperrdifferenzial empfehlenswert.', ru: 'Рекомендуется установка блокировки LSD.' } },
          { id: 'stage4', label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' }, hp: 235, nm: 255, sprint0100: '5.3 s', sprint100200: '13.2 s', quarterMile: '13.5 s @ 169 km/h', estCost: '€10,500–€14,500', riskTier: 'high', mods: { en: 'Forged Internals + Turbo + Aftermarket LSD', de: 'Schmiedemotor + Turbo + Sperrdifferenzial', ru: 'Ковка + турбо + блокировка LSD' }, notes: { en: 'Featherweight 235 HP pocket rocket.', de: 'Federleichte 235-PS-Fahrmaschine.', ru: 'Невесомый 235-сильный снаряд.' } }
        ],
        subStats: {
          accelerationSpeed: { score: 5.5, badges: { en: ['8.3s 0–100', '16.1s 1/4 Mile'], de: ['8,3s 0–100', '16,1s 1/4 Meile'], ru: ['8,3с 0–100', '16,1с квотер'] } },
          throttlePowerband: { score: 8.2, badges: { en: ['7,500 rpm NA', 'Crisp Throttle'], de: ['7.500/min Sauger', 'Direktes Gas'], ru: ['7500 об/мин', 'Острый отклик'] } },
          gearboxEngagement: { score: 9.4, badges: { en: ['Rifle-Bolt 6-MT', 'Bulletproof 1.5'], de: ['Referenz-6-Gang', 'Unzerstörbar'], ru: ['Эталон 6-МКПП', 'Неубиваемая'] } },
          exhaustSoundCharacter: { score: 7.4, badges: { en: ['Zingy 7,500 rpm', 'Lightweight Tone'], de: ['Drehfreudiger Klang', 'Leichter Ton'], ru: ['Звонкие 7500 об/мин', 'Лёгкий тембр'] } },
          corneringBalanceGrip: { score: 9.2, badges: { en: ['~990 kg Mass', '50:50 RWD Balance'], de: ['~990 kg Masse', '50:50-Balance'], ru: ['~990 кг масса', 'Баланс 50:50 RWD'] } },
          steeringFeedback: { score: 9.2, badges: { en: ['Lightest Nose', 'Telepathic Feel'], de: ['Leichteste Front', 'Direkte Lenkung'], ru: ['Лёгкий передок', 'Прозрачный руль'] } },
          brakingTrackFade: { score: 7.6, badges: { en: ['~990 kg Stops Fast', 'Zero Fade Risk'], de: ['~990 kg bremsen leicht', 'Kaum Fading'], ru: ['~990 кг легко остановить', 'Без перегрева'] } },
          trackHardwareCooling: { score: 7.1, badges: { en: ['Open Diff (No LSD)', 'Low Thermal Load'], de: ['Offenes Diff', 'Wenig Hitze'], ru: ['Без блокировки LSD', 'Низкий нагрев'] } },
          rawnessAnalogFeel: { score: 9.5, badges: { en: ['Momentum Icon', '7,500 rpm Joy'], de: ['Momentum-Ikone', 'Drehzahl-Freude'], ru: ['Икона драйва', 'Радость оборотов'] } },
          drivingPositionCockpit: { score: 8.5, badges: { en: ['Low Hip Point', 'Telescopic Wheel'], de: ['Tiefe Sitzposition', 'Teleskop-Lenkrad'], ru: ['Низкая посадка', 'Вылет руля'] } },
          presenceSpecialness: { score: 8.5, badges: { en: ['Iconic Kodo Silhouette', 'RF Targa Option'], de: ['Kodo-Silhouette', 'RF-Targa-Option'], ru: ['Стиль Kodo', 'Версия RF Targa'] } },
          powerGainsPotential: { score: 5.4, badges: { en: ['+13–28 HP NA', '1.5L Displacement Cap'], de: ['+13–28 PS Sauger', '1,5L-Hubraumlimit'], ru: ['+13–28 л.с. атмо', 'Предел 1.5 л'] } },
          internalsHeadroom: { score: 5.5, badges: { en: ['~215 HP Stock Block', '13.0:1 High CR'], de: ['~215 PS Serienblock', '13,0:1 Verdichtung'], ru: ['~215 л.с. сток', 'Степень 13.0:1'] } },
          aftermarketEcosystem: { score: 9.0, badges: { en: ['Shared Chassis Parts', 'Coilovers & LSD Ready'], de: ['Gleiche Chassis-Teile', 'Fahrwerk & Sperre'], ru: ['Общее шасси ND', 'Тюнинг подвески'] } },
          enthusiastReliability: {
            score: 8.9,
            badges: { en: ['Bulletproof 1.5 NA', 'Stress-Free 6-MT'], de: ['Unverwüstlicher 1.5', 'Stabile 6-Gang'], ru: ['Надёжный 1.5', 'Безотказная КПП'] },
            dossier: {
              en: {
                headline: 'Lowest-stress ND powertrain — built to rev to 7,500 rpm all day long',
                strengths: ['152 Nm barely stresses the 6-speed gearbox or differential', 'Ultra-light kerb weight preserves brakes, wheel bearings, and tyres'],
                watchouts: ['Open differential limits corner-exit traction on track unless upgraded', 'Seal rear subframe early against winter road salt'],
                beforeYouBuy: ['Listen for smooth cold start and clean revving to 7,500 rpm', 'Verify telescoping steering wheel and CarPlay operation', 'Check rear subframe and roof drains'],
                trackAndTuningNotes: ['Upgrade to coilovers, anti-roll bars, and an aftermarket LSD before chasing power']
              },
              de: {
                headline: 'Sorglosester ND-Antrieb — dreht den ganzen Tag mühelos bis 7.500/min',
                strengths: ['152 Nm belasten Getriebe und Differenzial kaum', 'Minimalgewicht schont Bremsen, Radlager und Reifen extrem'],
                watchouts: ['Offenes Differenzial kostet am Kurvenausgang Traktion', 'Hinterachsträger bei Winterbetrieb früh versiegeln'],
                beforeYouBuy: ['Ruhigen Kaltlauf und Drehfreude bis 7.500/min testen', 'Teleskop-Lenkrad und CarPlay prüfen', 'Hinterachsträger und Dachabläufe kontrollieren'],
                trackAndTuningNotes: ['Vor Leistungstuning zuerst Gewindefahrwerk, Stabis und eine Nachrüst-Sperre verbauen']
              },
              ru: {
                headline: 'Самый неприхотливый агрегат ND — легко выдерживает 7500 об/мин весь день',
                strengths: ['Момент 152 Н·м вообще не нагружает МКПП и редуктор', 'Минимальный вес бережёт тормоза, ступичные и шины'],
                watchouts: ['Свободный дифференциал буксует на выходе из крутых поворотов', 'Задний подрамник нуждается в антикоре'],
                beforeYouBuy: ['Проверьте ровный холодный старт и раскрутку до 7500 об/мин', 'Оцените работу вылета руля и CarPlay', 'Осмотрите задний подрамник и дренажи крыши'],
                trackAndTuningNotes: ['Начинайте доработки с койловеров, стабилизаторов и установки блокировки LSD, а не с мотора']
              }
            }
          },
          consumablesPartsCost: {
            score: 9.5,
            badges: { en: ['195/50 R16 Ultra-Cheap', 'Minimal Wear'], de: ['195/50 R16 Spottbillig', 'Minimaler Verschleiß'], ru: ['Дешёвые 195/50 R16', 'Минимальный износ'] },
            repairGuide: {
              routine: [{ action: { en: '6-MT & diff oil + high-temp brake fluid', de: 'Getriebe-/Difföl & Renn-Bremsflüssigkeit', ru: 'Масло МКПП/редуктора и спорт-DOT4' }, when: { en: '30,000 km / Track Season', de: '30.000 km / Rennstrecken-Saison', ru: '30 000 км / Трек-сезон' }, cost: '€190–€290' }],
              critical: [{ action: { en: 'Rear subframe cavity wax protection', de: 'Hinterachsträger-Hohlraumversiegelung', ru: 'Антикор заднего подрамника' }, when: { en: 'Pre-Winter / 80,000 km', de: 'Vor Winter / 80.000 km', ru: 'До зимы / 80 000 км' }, cost: '€350–€650', risk: { en: 'Winter salt rust on steel rear subframe', de: 'Streusalz-Rost am Hinterachsträger', ru: 'Коррозия стального подрамника' }, damage: '€1,400–€2,400' }]
            }
          },
          collectorResaleValue: { score: 8.6, badges: { en: ['Strong Demand', 'Purest Spec'], de: ['Hohe Nachfrage', 'Puristen-Wahl'], ru: ['Высокий спрос', 'Выбор пуристов'] } },
          weekendDailyUsability: { score: 6.3, badges: { en: ['Low Fuel & Tax', '2-Seat Roadster'], de: ['Sparsam & Günstig', 'Zweisitzer'], ru: ['Низкий расход', 'Строго 2 места'] } }
        }
      },

      {
        id: '1.5-skyactiv-g-131',
        isDefault: false,
        fuelType: 'petrol',
        hp: 131,
        fullName: '2015-2018 Mazda MX-5 ND1 1.5 (131 HP)',
        engineBadge: '1.5L SKYACTIV-G • 131 HP',
        engineSubLabel: {
          en: '1.5L SKYACTIV-G (7,500 rpm) • 6-MT • 150 Nm',
          de: '1.5L Sauger (7.500/min) • 6-Gang • 150 Nm',
          ru: '1.5L Атмосферный (7500 об/мин) • 6-МКПП • 150 Н·м'
        },
        originalMsrp: { en: '€22,990 New', de: '22.990 € Neu', ru: '€22 990 новый' },
        estUsedPrice: '€17,200',
        rarityLabel: { en: 'Featherweight Entry', de: 'Leichtbau-Einstieg', ru: 'Лёгкий вход' },
        perkLabel: { en: '~975 kg • 7,500 rpm • Lowest Entry Price', de: '~975 kg • 7.500/min • Günstigster Einstieg', ru: '~975 кг • 7500 об/мин • Доступная цена' },
        remarkablePositives: {
          en: [
            'Absolute lightest ND (~975 kg) for pure momentum driving',
            '7,500 rpm naturally aspirated engine with zero turbo complexity',
            'Most affordable used entry point into the ND platform',
            'Ultra-low tyre, brake, fuel, and tax running costs',
            '1.5L 6-MT avoids early ND1 2.0 gearbox stress issues'
          ],
          de: [
            'Absolut leichtester ND (~975 kg) für pures Kurven-Momentum',
            '7.500/min-Sauger komplett ohne Turbo-Technik',
            'Günstigster Gebrauchtwagen-Einstieg in die ND-Welt',
            'Extrem niedrige Kosten für Reifen, Bremsen, Sprit und Steuer',
            '1.5L-Getriebe bleibt von frühen ND1-2.0-Schäden verschont'
          ],
          ru: [
            'Абсолютно самый лёгкий ND (~975 кг) для езды «на импульсе»',
            'Атмосферник до 7500 об/мин без турбо-сложностей',
            'Самый доступный входной билет в платформу MX-5 ND',
            'Копеечные траты на шины, тормоза, топливо и налоги',
            'МКПП на 1.5L не страдает от проблем ранних ND1 2.0'
          ]
        },
        notableNegatives: {
          en: [
            'Open differential (no Torsen LSD) on European 1.5L models',
            '8.3 s 0–100 sprint lacks straight-line overtake punch',
            'No telescoping steering column on 2015–2018 ND1',
            'Limited bolt-on power ceiling without forced induction',
            '130 L boot & 2-seat cockpit restrict touring practicality'
          ],
          de: [
            'Kein Torsen-Sperrdifferenzial im EU-1.5L-Modell',
            '8,3 s auf 100 km/h bieten auf Geraden wenig Überhol-Reserve',
            'Keine Lenkrad-Längsverstellung im frühen ND1 (2015–2018)',
            'Begrenztes Saugertuning-Potenzial ohne Aufladung',
            'Kleiner 130-L-Kofferraum und enges Zweisitzer-Cockpit'
          ],
          ru: [
            'На европейских 1.5L нет блокировки дифференциала Torsen',
            'Разгон 8,3 с до 100 км/ч не даёт запаса на быстрых обгонах',
            'В ND1 (2015–2018) нет регулировки руля по вылету',
            'Скромный потолок атмосферного тюнинга без наддува',
            'Багажник 130 л и тесный двухместный салон'
          ]
        },
        specOverrides: {
          engineName: '1.5L SKYACTIV-G (ND1)',
          driveline: 'RWD · Open Diff',
          tractionDiff: { en: 'RWD · Open Differential', de: 'RWD · Offenes Differenzial', ru: 'RWD · Свободный дифференциал' },
          sprint0100: '8.3 s',
          quarterMile: '16.1 s @ 139 km/h',
          sprint100200: '31.5 s',
          topSpeed: '204 km/h',
          peakTorque: '150 Nm',
          kerbWeight: '975 kg',
          powerToWeight: '7.44 kg/HP',
          clutchDmf: '@singleClutch',
          realWorldFuel: '5.7–6.4 L/100km',
          trackConsumables: { en: '195/50 R16 UHP · Ultra-Low Wear', de: '195/50 R16 Sportreifen · Minimaler Verschleiß', ru: '195/50 R16 UHP · Минимальный износ' },
          stage1Gain: '144 HP · 162 Nm (Manifold + ECU)',
          maxStageHp: '210 HP (Bolt-On Turbo / SC)',
          internalsLimit: '~200–210 HP Stock Block'
        },
        tuningStages: [
          { id: 'stock', label: { en: 'Stock', de: 'Serie', ru: 'Сток' }, hp: 131, nm: 150, sprint0100: '8.3 s', sprint100200: '31.5 s', quarterMile: '16.1 s @ 139 km/h', estCost: '€0', riskTier: 'stock', mods: { en: 'Factory ND1 1.5 SKYACTIV-G', de: 'Serien-ND1-1.5-SKYACTIV-G', ru: 'Заводской ND1 1.5 SKYACTIV-G' }, notes: { en: 'Lightest ND1 baseline.', de: 'Leichteste ND1-Basis.', ru: 'Самый лёгкий сток ND1.' } },
          { id: 'stage1', label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' }, hp: 144, nm: 162, sprint0100: '7.8 s', sprint100200: '26.8 s', quarterMile: '15.7 s @ 143 km/h', estCost: '€1,200–€1,800', riskTier: 'safe', mods: { en: '4-1 Header, Intake & ECU Tune', de: 'Fächerkrümmer, Ansaugung & ECU-Software', ru: 'Коллектор 4-1, впуск и прошивка' }, notes: { en: 'Crisper throttle and midrange.', de: 'Direkteres Gas und mehr Mitte.', ru: 'Острее отклик и середина.' } },
          { id: 'stage2', label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' }, hp: 158, nm: 173, sprint0100: '7.3 s', sprint100200: '23.0 s', quarterMile: '15.3 s @ 148 km/h', estCost: '€3,200–€4,500', riskTier: 'moderate', mods: { en: 'Cams, Full Exhaust & 7,800 rpm Calibration', de: 'Nockenwellen, Komplettanlage & 7.800/min', ru: 'Валы, полный выхлоп и отсечка 7800' }, notes: { en: 'High-revving NA screamer.', de: 'Drehfreudiger Sauger-Spaß.', ru: 'Азартный высокооборотистый мотор.' } },
          { id: 'stage3', label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' }, hp: 200, nm: 220, sprint0100: '6.0 s', sprint100200: '15.8 s', quarterMile: '14.2 s @ 161 km/h', estCost: '€5,800–€8,000', riskTier: 'elevated', mods: { en: 'Bolt-On Turbo / Supercharger Kit + Clutch', de: 'Turbo-/Kompressor-Kit + Kupplung', ru: 'Турбо-/компрессор-кит + сцепление' }, notes: { en: 'Add aftermarket LSD for traction.', de: 'Nachrüst-Sperre empfohlen.', ru: 'Рекомендуется блокировка LSD.' } },
          { id: 'stage4', label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' }, hp: 230, nm: 250, sprint0100: '5.4 s', sprint100200: '13.5 s', quarterMile: '13.6 s @ 168 km/h', estCost: '€10,500–€14,500', riskTier: 'high', mods: { en: 'Forged Internals + Turbo + Aftermarket LSD', de: 'Schmiedemotor + Turbo + Sperrdifferenzial', ru: 'Ковка + турбо + блокировка LSD' }, notes: { en: 'Sub-1,000 kg turbo track build.', de: 'Unter-1.000-kg-Turbo-Tracktool.', ru: 'Турбо-проект легче тонны.' } }
        ],
        subStats: {
          accelerationSpeed: { score: 5.4, badges: { en: ['8.3s 0–100', '16.1s 1/4 Mile'], de: ['8,3s 0–100', '16,1s 1/4 Meile'], ru: ['8,3с 0–100', '16,1с квотер'] } },
          throttlePowerband: { score: 8.1, badges: { en: ['7,500 rpm NA', 'Crisp Throttle'], de: ['7.500/min Sauger', 'Direktes Gas'], ru: ['7500 об/мин', 'Острый отклик'] } },
          gearboxEngagement: { score: 9.3, badges: { en: ['Rifle-Bolt 6-MT', 'Bulletproof 1.5'], de: ['Referenz-6-Gang', 'Unzerstörbar'], ru: ['Эталон 6-МКПП', 'Неубиваемая'] } },
          exhaustSoundCharacter: { score: 7.3, badges: { en: ['Zingy 7,500 rpm', 'Lightweight Tone'], de: ['Drehfreudiger Klang', 'Leichter Ton'], ru: ['Звонкие 7500 об/мин', 'Лёгкий тембр'] } },
          corneringBalanceGrip: { score: 9.2, badges: { en: ['~975 kg Mass', '50:50 RWD Balance'], de: ['~975 kg Masse', '50:50-Balance'], ru: ['~975 кг масса', 'Баланс 50:50 RWD'] } },
          steeringFeedback: { score: 9.2, badges: { en: ['Lightest Nose', 'Telepathic Feel'], de: ['Leichteste Front', 'Direkte Lenkung'], ru: ['Лёгкий передок', 'Прозрачный руль'] } },
          brakingTrackFade: { score: 7.6, badges: { en: ['~975 kg Stops Fast', 'Zero Fade Risk'], de: ['~975 kg bremsen leicht', 'Kaum Fading'], ru: ['~975 кг легко остановить', 'Без перегрева'] } },
          trackHardwareCooling: { score: 7.0, badges: { en: ['Open Diff (No LSD)', 'Low Thermal Load'], de: ['Offenes Diff', 'Wenig Hitze'], ru: ['Без блокировки LSD', 'Низкий нагрев'] } },
          rawnessAnalogFeel: { score: 9.5, badges: { en: ['Lightest ND Ever', '7,500 rpm Joy'], de: ['Leichtester ND', 'Drehzahl-Freude'], ru: ['Самый лёгкий ND', 'Радость оборотов'] } },
          drivingPositionCockpit: { score: 7.9, badges: { en: ['Low Hip Point', 'No Reach Adjust'], de: ['Tiefe Sitzposition', 'Ohne Längsverst.'], ru: ['Низкая посадка', 'Без вылета руля'] } },
          presenceSpecialness: { score: 8.4, badges: { en: ['Iconic Kodo Silhouette', 'RF Targa Option'], de: ['Kodo-Silhouette', 'RF-Targa-Option'], ru: ['Стиль Kodo', 'Версия RF Targa'] } },
          powerGainsPotential: { score: 5.3, badges: { en: ['+13–27 HP NA', '1.5L Displacement Cap'], de: ['+13–27 PS Sauger', '1,5L-Hubraumlimit'], ru: ['+13–27 л.с. атмо', 'Предел 1.5 л'] } },
          internalsHeadroom: { score: 5.4, badges: { en: ['~210 HP Stock Block', '13.0:1 High CR'], de: ['~210 PS Serienblock', '13,0:1 Verdichtung'], ru: ['~210 л.с. сток', 'Степень 13.0:1'] } },
          aftermarketEcosystem: { score: 9.0, badges: { en: ['Shared Chassis Parts', 'Coilovers & LSD Ready'], de: ['Gleiche Chassis-Teile', 'Fahrwerk & Sperre'], ru: ['Общее шасси ND', 'Тюнинг подвески'] } },
          enthusiastReliability: {
            score: 8.8,
            badges: { en: ['Bulletproof 1.5 NA', 'Stress-Free 6-MT'], de: ['Unverwüstlicher 1.5', 'Stabile 6-Gang'], ru: ['Надёжный 1.5', 'Безотказная КПП'] },
            dossier: {
              en: {
                headline: 'Lowest-cost entry to track-ready roadster driving — bulletproof 1.5L simplicity',
                strengths: ['975 kg mass minimizes wear on every suspension and brake part', 'Zero turbo or early 2.0 gearbox stress'],
                watchouts: ['Open diff on track and MZD screen delamination on 2015–2017 cars', 'Seal steel rear subframe against salt'],
                beforeYouBuy: ['Listen for smooth cold start and clean pull to 7,500 rpm', 'Check MZD touchscreen for spiderweb cracks', 'Inspect rear subframe and roof drains'],
                trackAndTuningNotes: ['Best budget track-day recipe: coilovers, anti-roll bars, 195/50 R16 semi-slicks, and an aftermarket LSD']
              },
              de: {
                headline: 'Günstigster Einstieg in den Roadster-Sport — maximal schlichter 1.5L',
                strengths: ['975 kg Gewicht schonen jedes Fahrwerks- und Bremsenteil', 'Kein Turbo und keine frühen 2.0-Getriebeschäden'],
                watchouts: ['Offenes Differenzial auf der Strecke sowie MZD-Display-Blasen', 'Hinterachsträger vor Streusalz schützen'],
                beforeYouBuy: ['Ruhigen Kaltlauf und Hochdrehen bis 7.500/min testen', 'MZD-Touchscreen auf Risse prüfen', 'Hinterachsträger und Dachabläufe kontrollieren'],
                trackAndTuningNotes: ['Bestes Budget-Tracktool-Rezept: Gewindefahrwerk, Stabis, 195/50 R16 Semislicks und Nachrüst-Sperre']
              },
              ru: {
                headline: 'Самый бюджетный билет в мир трековых родстеров — простой и надёжный 1.5L',
                strengths: ['Масса 975 кг минимально нагружает подвеску и тормоза', 'Нет турбины и проблем ранних МКПП 2.0'],
                watchouts: ['Свободный дифференциал на треке и расслоение экрана MZD', 'Задний подрамник требует защиты от реагентов'],
                beforeYouBuy: ['Проверьте ровный холодный пуск и раскрутку до 7500 об/мин', 'Оцените экран MZD на трещины и расслоение', 'Осмотрите задний подрамник и дренажи'],
                trackAndTuningNotes: ['Оптимальный бюджетный конфиг: койловеры, стабилизаторы, полуслики 195/50 R16 и блокировка LSD']
              }
            }
          },
          consumablesPartsCost: {
            score: 9.5,
            badges: { en: ['195/50 R16 Ultra-Cheap', 'Minimal Wear'], de: ['195/50 R16 Spottbillig', 'Minimaler Verschleiß'], ru: ['Дешёвые 195/50 R16', 'Минимальный износ'] },
            repairGuide: {
              routine: [{ action: { en: '6-MT & diff oil + high-temp brake fluid', de: 'Getriebe-/Difföl & Renn-Bremsflüssigkeit', ru: 'Масло МКПП/редуктора и спорт-DOT4' }, when: { en: '30,000 km / Track Season', de: '30.000 km / Rennstrecken-Saison', ru: '30 000 км / Трек-сезон' }, cost: '€190–€290' }],
              critical: [{ action: { en: 'Rear subframe cavity wax protection', de: 'Hinterachsträger-Hohlraumversiegelung', ru: 'Антикор заднего подрамника' }, when: { en: 'Pre-Winter / 80,000 km', de: 'Vor Winter / 80.000 km', ru: 'До зимы / 80 000 км' }, cost: '€350–€650', risk: { en: 'Winter salt rust on steel rear subframe', de: 'Streusalz-Rost am Hinterachsträger', ru: 'Коррозия стального подрамника' }, damage: '€1,400–€2,400' }]
            }
          },
          collectorResaleValue: { score: 8.4, badges: { en: ['Accessible Entry', 'Steady Demand'], de: ['Günstiger Einstieg', 'Stabile Nachfrage'], ru: ['Доступный вход', 'Стабильный спрос'] } },
          weekendDailyUsability: { score: 6.2, badges: { en: ['Low Fuel & Tax', '2-Seat Roadster'], de: ['Sparsam & Günstig', 'Zweisitzer'], ru: ['Низкий расход', 'Строго 2 места'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  paints: [
    { name: 'Soul Red Crystal Metallic', code: '46V', hex: '#9e131e', glow: 'rgba(190, 28, 42, 0.28)', isDefault: true },
    { name: 'Machine Grey Metallic', code: '46G', hex: '#4f545c', glow: 'rgba(110, 118, 129, 0.22)' },
    { name: 'Snowflake White Pearl', code: '25D', hex: '#f0f1f3', glow: 'rgba(240, 241, 243, 0.18)' },
    { name: 'Jet Black Mica', code: '41W', hex: '#14171c', glow: 'rgba(60, 70, 86, 0.18)' },
    { name: 'Polymetal Grey Metallic', code: '47C', hex: '#6c7a86', glow: 'rgba(108, 122, 134, 0.22)' },
    { name: 'Deep Crystal Blue Mica', code: '42M', hex: '#183359', glow: 'rgba(24, 51, 89, 0.24)' },
    { name: 'Aero Grey Metallic', code: '52C', hex: '#9ba2a8', glow: 'rgba(155, 162, 168, 0.20)' },
    { name: 'Zircon Sand Metallic', code: '48T', hex: '#988c79', glow: 'rgba(152, 140, 121, 0.20)' }
  ],
  inDepth: {
    defaultEngineId: '2.0-skyactiv-g-184',
    defaultGroupKey: 'nd2',
    groups: {
      nd2: {
        verdict: {
          en: 'The **Mazda MX-5 ND2/ND3 (184 HP)** is the ultimate lightweight analog sports car: ~1,030 kg kerb weight, rear-wheel drive, a Torsen LSD, and a 7,500 rpm naturally aspirated engine. It rewards driver skill over brute horsepower while keeping track consumable costs remarkably low.',
          de: 'Der **Mazda MX-5 ND2/ND3 (184 PS)** ist der ultimative leichte Analog-Sportwagen: ~1.030 kg, Hinterradantrieb, Torsen-Sperre und 7.500/min-Sauger. Er belohnt saubere Linie statt reiner Leistung und hält die Trackday-Kosten extrem niedrig.',
          ru: '**Mazda MX-5 ND2/ND3 (184 л.с.)** — эталонный лёгкий аналоговый спорткар: ~1030 кг массы, задний привод, блокировка Torsen и атмосферник до 7500 об/мин. Он дарит максимум эмоций при минимальной цене расходников на треке.'
        },
        stats: [
          { source: 'Club / Track Data', value: 'Reinforced 6-MT', note: 'ND2/ND3 gearbox & dual-mass flywheel handle spirited driving reliably.', tone: 'great' },
          { source: 'Owner Survey', value: '96.8% Reliability', note: 'Zero turbo heat soak; watch steel rear subframe winter corrosion.', tone: 'great' }
        ],
        extendedChecks: {
          en: ['Inspect rear subframe and alignment cam bolts for winter salt rust.', 'Test 1st-to-2nd shift crispness at high revs and check roof drains for moisture.', 'Check for front bumper stone chips and aftermarket suspension alignment specs.'],
          de: ['Hinterachsträger und Exzenterschrauben auf Streusalz-Rost prüfen.', 'Schaltvorgang 1–2 bei hoher Drehzahl sowie Dachabläufe auf Feuchtigkeit prüfen.', 'Frontschürze auf Steinschläge und Fahrwerk auf saubere Vermessung prüfen.'],
          ru: ['Осмотрите задний подрамник и развальные болты на предмет коррозии.', 'Проверьте чёткость 1–2 передач на высоких оборотах и сухость под ковролином.', 'Осмотрите передок на сколы и уточните углы установки колёс.']
        }
      },
      nd1: {
        verdict: {
          en: 'The **2015–2018 Mazda MX-5 ND1** offers the same featherweight RWD magic at a lower buy-in. Choose the 1.5L for ultra-reliable momentum driving, or verify a revised 6-speed gearbox on early 2015–2017 2.0L cars.',
          de: 'Der **2015–2018 Mazda MX-5 ND1** liefert dieselbe Leichtbau-Magie zum günstigeren Einstiegspreis. Der 1.5L glänzt mit robuster Drehzahlfreude; beim frühen 2.0L (2015–2017) unbedingt das Getriebe prüfen.',
          ru: '**Mazda MX-5 ND1 (2015–2018)** дарит ту же магию лёгкого заднего привода за меньшие деньги. 1.5L предельно надёжен, а на ранних 2.0L 2015–2017 гг. обязательно проверьте состояние МКПП.'
        },
        stats: [
          { source: 'Club / Track Data', value: 'Check Early 2.0 6-MT', note: '2015–2017 2.0L units had weaker 2nd/3rd gears; 1.5L boxes are bulletproof.', tone: 'warn' },
          { source: 'Owner Survey', value: '94.5% Reliability', note: 'Simple NA mechanicals; watch MZD screen delamination.', tone: 'good' }
        ],
        extendedChecks: {
          en: ['Perform brisk 1–2 and 2–3 shifts above 5,500 rpm on 2015–2017 2.0L cars.', 'Check MZD touchscreen for spiderweb delamination or ghost touches.', 'Inspect rear subframe for rust and roof drain carpets for dampness.'],
          de: ['Bei 2015–2017er 2.0L-Modellen kräftige 1–2- und 2–3-Schaltvorgänge testen.', 'MZD-Touchscreen auf Spiderweb-Blasen oder Geistereingaben prüfen.', 'Hinterachsträger auf Rost und Teppiche hinter den Sitzen auf Nässe prüfen.'],
          ru: ['На 2.0L 2015–2017 гг. проверьте жёсткие переключения 1–2 и 2–3 выше 5500 об/мин.', 'Проверьте экран MZD на расслоение и ложные нажатия.', 'Осмотрите задний подрамник на коррозию и ковролин за сиденьями на влагу.']
        }
      }
    },
    engineCosts: {
      '2.0-skyactiv-g-184': { group: 'nd2', avgFuelL100: 6.9, fuelPrice: 1.78, tax: 155, ins: 750, service: 340 },
      '2.0-skyactiv-g-160': { group: 'nd1', avgFuelL100: 6.8, fuelPrice: 1.78, tax: 155, ins: 720, service: 330 },
      '1.5-skyactiv-g-132': { group: 'nd2', avgFuelL100: 6.2, fuelPrice: 1.78, tax: 105, ins: 640, service: 290 },
      '1.5-skyactiv-g-131': { group: 'nd1', avgFuelL100: 6.1, fuelPrice: 1.78, tax: 105, ins: 620, service: 290 }
    },
    trimsData: { trims: [], matrix: [] },
    marketData: {
      supplyDemand: {
        en: 'Very strong enthusiast demand, especially for 2018+ ND2 2.0L 184 HP models after 2024 EU discontinuation.',
        de: 'Sehr starke Liebhaber-Nachfrage, besonders nach 2018+ ND2 2.0L (184 PS) seit dem EU-Aus 2024.',
        ru: 'Очень высокий спрос среди энтузиастов, особенно на ND2 2.0L (184 л.с.) после снятия с рынка ЕС в 2024 г.'
      },
      sweetSpot: {
        en: '2019–2023 2.0L 184 HP Selection / Homura 6-MT with Torsen LSD and clean underbody (€24,500–€27,500).',
        de: '2019–2023 2.0L 184 PS Selection / Homura 6-Gang mit Torsen-Sperre und sauberem Unterboden (24.500–27.500 €).',
        ru: '2019–2023 2.0L 184 л.с. Selection / Homura 6-МКПП с блокировкой Torsen и чистым днищем (€24 500–27 500).'
      },
      outlook3to5yr: {
        en: 'Future classic value floor — clean manual 2.0L examples should hold €22,000–€25,500.',
        de: 'Klassiker-Wertstabilität — gepflegte 2.0L-Handschalter dürften stabil bei 22.000–25.500 € bleiben.',
        ru: 'Потенциал будущей классики — ухоженные 2.0L на механике удержат €22 000–25 500.'
      }
    }
  }
});
