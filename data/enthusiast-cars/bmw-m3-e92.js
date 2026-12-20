// AutoDuel Enthusiast Vehicle Data — bmw-m3-e92
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'bmw-m3-e92',
    number: '05',
    carType: 'coupe',
    gridOrder: 5,
    gridLabel: 'BMW M3 (E92)',
    yearMake: '2007-2013 BMW',
    shortTitle: 'M3 (E92)',
    fullName: '2007-2013 BMW M3 (E92)',
    rarityClass: 'rarity-legendary',
    drivetrain: 'RWD',
    image: 'assets/bmw-m3-e92.webp',
    defaultEngineId: '4.0-v8-s65',
    productionSite: {
      country: 'DE',
      en: 'Germany (Regensburg)',
      de: 'Deutschland (Regensburg)',
      ru: 'Германия (Регенсбург)'
    },
    sharedSpecs: {
      engineName: '4.0L V8 (S65B40)',
      forcedInduction: '@na',
      injection: '@port',
      clutchDmf: '@dualClutchWet',
      driveline: 'RWD · Variable M LSD (0–100%)',
      timingDrive: '@chain',
      realWorldFuel: '12.2–14.8 L/100km',
      kerbWeight: '1,655 kg',
      powerToWeight: '3.94 kg/HP',
      sprint0100: '4.6 s',
      quarterMile: '12.6 s @ 184 km/h',
      sprint100200: '11.1 s',
      topSpeed: '250 km/h',
      peakTorque: '400 Nm @ 3,900 rpm',
      redlineRpm: '8,400 rpm · Naturally Aspirated',
      gearbox: '7-Speed M DKG (Opt. 6-MT)',
      shiftFeel: {
        en: 'Lightning Drivelogic Shifts · Opt. 6-MT',
        de: 'Blitzschnelle Drivelogic · Opt. 6-Gang',
        ru: 'Молниеносный Drivelogic · Опц. 6-МКПП'
      },
      exhaustNote: {
        en: '8-ITB Carbon Induction & V8 Scream',
        de: '8-Einzeldrossel-Ansauggeräusch & V8-Schrei',
        ru: 'Рёв 8 дросселей и высокооборотного V8'
      },
      chassisFeel: {
        en: '50:50 Wide-Track · Optional 3-Mode EDC',
        de: '50:50-Breitspur · Optional 3-Stufen-EDC',
        ru: 'Широкая колея 50:50 · Опц. 3-реж. EDC'
      },
      steeringRack: {
        en: 'Pure Hydraulic M Steering Rack',
        de: 'Rein hydraulische M-Servolenkung',
        ru: 'Чистый гидроусилитель M'
      },
      braking1000: '~34.2 m',
      brakeSetup: {
        en: '360 mm Compound Front · 350 mm Rear',
        de: '360 mm Compound vorn · 350 mm hinten',
        ru: '360 мм составные спереди · 350 мм сзади'
      },
      tractionDiff: {
        en: 'Variable M Viscous-Locked LSD (0–100%)',
        de: 'Variable M-Differenzialsperre (0–100 %)',
        ru: 'Самоблокирующийся M-дифференциал (0–100%)'
      },
      trackCooling: {
        en: 'Large Oil/Water Radiators · Upgrade Pads',
        de: 'Große Öl-/Wasserkühler · Sportbeläge ratsam',
        ru: 'Крупные радиаторы масла/ОЖ · Нужны спорт-колодки'
      },
      driverAidsOff: {
        en: 'M Dynamic Mode + Full DSC Off',
        de: 'M Dynamic Mode + DSC komplett abschaltbar',
        ru: 'Режим MDM + полное отключение DSC'
      },
      cabinMaterials: {
        en: 'Novillo Leather M Seats · Shift-Light Tach',
        de: 'Novillo-Leder-Sportsitze · Schaltblitz-Tacho',
        ru: 'Кожа Novillo · Подсветка отсечки в тахометре'
      },
      bespokeHardware: {
        en: 'CFRP Roof · Alu Arms · 80% Bespoke M Parts',
        de: 'Carbon-Dach · Alu-Achsen · 80 % M-Teile',
        ru: 'Карбоновая крыша · Алюм. рычаги · 80% деталей M'
      },
      stage1Gain: '445 HP · 425 Nm',
      maxStageHp: '680 HP (Supercharged)',
      internalsLimit: '~600 HP Stock Block (Low Boost)',
      aftermarketSupport: {
        en: 'Massive ESS / Harrop / Eventuri / KW Scene',
        de: 'Riesige ESS-, Harrop-, Eventuri- & KW-Szene',
        ru: 'Огромный рынок ESS / Harrop / Eventuri / KW'
      },
      knownWeakPoints: {
        en: 'Rod Bearings · Dual Throttle Actuators',
        de: 'Pleuellager · Beide Drosselklappensteller',
        ru: 'Шатунные вкладыши · Актуаторы дросселей'
      },
      trackConsumables: {
        en: '245/265 R19 · 10W-60 Oil · Compound Discs',
        de: '245/265 R19 · 10W-60-Öl · Compound-Scheiben',
        ru: '245/265 R19 · Масло 10W-60 · Составные диски'
      },
      partsCostTier: {
        en: 'High Motorsport M-Series Tier',
        de: 'Hohes M-Motorsport-Kostenniveau',
        ru: 'Высокий уровень обслуживания M-серии'
      },
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demNiche',
      rideTuning: {
        en: 'Balanced Daily-to-Circuit (EDC)',
        de: 'Gute Spreizung Alltag bis Rennstrecke',
        ru: 'Гибкая подвеска (EDC)'
      },
      bootVolume: '430 L (60/40 Fold)'
    },
    sharedDossierBreakdowns: {
      accelerationSpeed: {
        sprint0100: '@sprintDynamic',
        quarterMile: {
          specs: [
            { k: 'quarterMileVal', v: '12.6 s @ 184 km/h (Stock 7-DKG)' },
            { k: 'sprint100200Val', v: '11.1 s (Stock) / ~5.9 s (Stage 4)' }
          ],
          note: {
            en: 'Revving to 8,400 rpm yields ferocious top-end pull; a bolt-on supercharger drops 100–200 km/h into supercar territory.',
            de: 'Die 8.400/min sorgen für berauschenden Vortrieb obenrum; per Kompressor fällt die 100–200-Zeit auf Supersportwagen-Niveau.',
            ru: 'Раскрутка до 8 400 об/мин дарит мощнейшие верха, а компрессор уводит 100–200 км/ч в лигу суперкаров.'
          }
        },
        sprint100200: {
          specs: [
            { k: 'sprint100200Val', v: '11.1 s (S65B40) / 9.8 s (GTS)' },
            { k: 'topSpeedVal', v: '250 km/h (305 km/h Unrest.)' }
          ],
          note: {
            en: 'With Vmax limiter removed, the standard E92 M3 comfortably tops 300 km/h.',
            de: 'Ohne elektronische Abregelung läuft bereits der Serien-M3 echte 300+ km/h.',
            ru: 'Без электронного ограничителя обычный M3 уверенно превышает 300 км/ч.'
          }
        }
      },
      throttlePowerband: {
        peakTorque: '@torqueDynamic',
        redlineRpm: {
          specs: [
            { k: 'redlineVal', v: '8,400 rpm' },
            { k: 'boostType', v: 'Naturally Aspirated · 8 Individual Throttle Bodies' }
          ],
          note: {
            en: 'Eight individual throttle bodies give telepathic throttle accuracy impossible to mimic with turbos.',
            de: 'Acht Einzeldrosselklappen liefern ein telepathisches Ansprechverhalten, das kein Turbomotor kopiert.',
            ru: 'Восемь отдельных дросселей обеспечивают мгновенный отклик, недоступный турбомоторам.'
          }
        }
      },
      gearboxEngagement: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Getrag 7DCI600 M DKG (Opt. GS6-53BZ 6-MT)', de: 'Getrag 7DCI600 M DKG (Opt. GS6-53BZ 6-Gang)', ru: 'Getrag 7DCI600 M DKG (Опц. GS6-53BZ 6-МКПП)' } },
            { k: 'gearsStages', v: { en: '7 Forward Dual-Clutch / 6-Speed Manual', de: '7 Gänge Doppelkupplung / 6-Gang-Schalter', ru: '7 передач робот / 6-ст. механика' } },
            { k: 'fluidService', v: { en: 'Pentosin FFL-4 (~8.5 L · Every 60–80k km)', de: 'Pentosin FFL-4 (~8,5 L · alle 60–80 Tkm)', ru: 'Pentosin FFL-4 (~8,5 л · 60–80 тыс. км)' } }
          ],
          note: {
            en: 'The 7-speed M DKG transforms circuit pace with crisp rev-matched downshifts; GTS flash software sharpens it further.',
            de: 'Das 7-Gang M DKG liefert messerscharfe Zwischengas-Wechsel; die GTS-Software schärft es noch spürbar.',
            ru: '7-ст. M DKG отлично подходит для трека благодаря мгновенным перегазовкам; прошивка GTS делает его ещё резче.'
          }
        },
        shiftFeel: {
          specs: [{ k: 'shiftQuality', v: { en: 'Drivelogic S1–S5 + Launch Control', de: 'Drivelogic S1–S5 + Launch Control', ru: 'Drivelogic S1–S5 + Launch Control' } }],
          note: {
            en: 'Adjustable shift violence from smooth highway cruising to ferocious motorsport slams.',
            de: 'Einstellbare Schaltcharakteristik von komfortabel bis kompromisslos sportlich.',
            ru: 'Регулируемая жёсткость переключений от мягкой до гоночной.'
          }
        }
      },
      corneringBalanceGrip: {
        kerbWeight: {
          specs: [{ k: 'kerbWeight', v: '1,655 kg (1,530 kg GTS)' }],
          note: {
            en: 'Carbon-fiber roof and aluminum front fenders keep weight low and centered despite the 4.0L V8.',
            de: 'Carbon-Dach und Alu-Kotflügel halten den Schwerpunkt trotz V8 angenehm tief.',
            ru: 'Карбоновая крыша и алюминиевые крылья удерживают центр тяжести низко.'
          }
        },
        powerToWeight: {
          specs: [{ k: 'powerToWeightVal', v: '3.94 kg/HP (Stock) / 2.43 kg/HP (Stage 4)' }],
          note: {
            en: 'Balanced chassis rewards confident throttle steering on sweeping bends.',
            de: 'Perfekt ausbalanciertes Chassis, das sauberes Gasgeben im Kurvenverlauf belohnt.',
            ru: 'Идеально сбалансированное шасси позволяет ювелирно управлять углом заноса газом.'
          }
        }
      },
      brakingTrackFade: {
        braking1000: '@brakingDistDynamic',
        brakeSetup: {
          specs: [{ k: 'discHardware', v: '360/350 mm Compound Cross-Drilled (GTS: 6-Pot Brembo)' }],
          note: {
            en: 'Strong street bite; swap to motorsport pads & DOT 4 Racing fluid (or AP Racing / StopTech BBK) for hard circuit days.',
            de: 'Guter Biss auf der Straße; für lange Stints auf der Rennstrecke Sportbeläge und DOT 4 Racing einplanen.',
            ru: 'Хороши на дороге; для длинных трек-дней поставьте спорт-колодки и DOT 4 Racing (либо кит AP Racing).'
          }
        }
      },
      powerGainsPotential: {
        stage1Gain: {
          specs: [{ k: 'stageCeiling', v: '445 HP / 425 Nm (ECU + Carbon Plenum)' }],
          note: {
            en: 'Modest peak HP gain on NA tune, but sharper mid-range response and glorious carbon intake howl.',
            de: 'Moderates Spitzen-Plus beim Sauger, aber sensationelles Ansauggeräusch und spontaner Durchzug.',
            ru: 'Умеренная прибавка сил на атмосфернике, но фантастический звук карбонового ресивера.'
          }
        },
        maxStageHp: {
          specs: [{ k: 'stageCeiling', v: '465 HP NA / 680 HP Supercharged (ESS / Harrop)' }],
          note: {
            en: 'Bolt-on centrifugal (ESS) or roots (Harrop TVS1740) superchargers safely transform the S65 into a 580–680 HP rocket.',
            de: 'ESS- oder Harrop-Kompressor-Kits verwandeln den S65 standfest in ein 580–680-PS-Geschoss.',
            ru: 'Компрессорные киты ESS или Harrop безопасно выводят S65 на 580–680 л.с.'
          }
        }
      },
      internalsHeadroom: {
        internalsLimit: {
          specs: [{ k: 'internalsLimitVal', v: '~600 HP Stock Internals (With Upgraded Bearings)' }],
          note: {
            en: 'High 12.0:1 compression demands quality 98/100 RON fuel and refreshed rod bearings before adding boost.',
            de: 'Hohe 12,0:1-Verdichtung verlangt Super Plus und zwingend erneuerte Pleuellager vor Kompressor-Umbau.',
            ru: 'Степень сжатия 12.0:1 требует строгого АИ-98/100 и свежих вкладышей перед наддувом.'
          }
        }
      }
    },
    engines: [
      {
        id: '4.0-v8-s65',
        isDefault: true,
        fuelType: 'petrol',
        hp: 420,
        fullName: '2007-2013 BMW M3 (E92) 4.0 V8 (S65B40)',
        engineBadge: '4.0L V8 (S65B40) • 420 HP',
        engineSubLabel: {
          en: 'S65B40 8,400 rpm V8 • 7-DKG / Opt. 6-MT • 400 Nm',
          de: 'S65B40 8.400/min V8 • 7-DKG / Opt. 6-Gang • 400 Nm',
          ru: 'S65B40 8 400 об/мин V8 • 7-DKG / Опц. 6-МКПП • 400 Н·м'
        },
        originalMsrp: { en: '€68,350 New', de: '68.350 € Neu', ru: '€68 350 новый' },
        estUsedPrice: '€43,900',
        rarityLabel: { en: 'V8 ICON', de: 'V8-IKONE', ru: 'ЛЕГЕНДА V8' },
        perkLabel: {
          en: '8,400 rpm V8 • 8 ITBs • Carbon Roof • M LSD',
          de: '8.400/min V8 • 8 Einzeldrosseln • Carbon-Dach • Sperre',
          ru: 'V8 8 400 • 8 дросселей • Карбон-крыша • Самоблок'
        },
        remarkablePositives: {
          en: [
            '8,400 rpm naturally aspirated V8 with 8 throttle bodies',
            'Telepathic hydraulic M steering and variable M LSD',
            'Lightning-fast 7-speed M DKG or collector 6-MT',
            'Massive supercharger headroom (580–680 HP kits)',
            'Blue-chip modern classic with appreciating resale'
          ],
          de: [
            '8.400/min-Saug-V8 mit acht Einzeldrosselklappen',
            'Ungefilterte Hydraulik-M-Lenkung und M-Sperre',
            'Blitzschnelles 7-Gang M DKG oder seltener 6-Gang',
            'Enormes Kompressor-Potenzial (580–680 PS Kits)',
            'Wertsteigernder Klassiker mit starker Nachfrage'
          ],
          ru: [
            'Атмосферный V8 8 400 об/мин с 8 дросселями',
            'Честный гидроусилитель M и самоблок M Diff',
            'Молниеносный M DKG или коллекционная 6-МКПП',
            'Огромный потенциал компрессоров (580–680 л.с.)',
            'Растущая коллекционная ценность на рынке'
          ]
        },
        notableNegatives: {
          en: [
            'Mandatory preventive rod bearings (~€2,200–€2,900)',
            'Dual throttle body actuators fail predictably',
            'Stock single-piston calipers fade on heavy circuit days',
            'Thirsty 12.2–14.8 L/100km of 98+ RON fuel',
            'Expensive M-series consumables, tyres, and tax'
          ],
          de: [
            'Vorsorgliche Pleuellager Pflicht (2.200–2.900 €)',
            'Beide Drosselklappensteller fallen sicher irgendwann aus',
            'Serien-Einkolbensättel ermüden auf der Rennstrecke',
            'Hoher Verbrauch: 12,2–14,8 L/100km Super Plus',
            'Teure M-Verschleißteile, Reifen und Versicherung'
          ],
          ru: [
            'Обязательна замена вкладышей (€2 200–2 900)',
            'Оба актуатора дросселей требуют переборки',
            'Штатные 1-поршневые суппорты греются на треке',
            'Высокий расход 12,2–14,8 л/100 км АИ-98/100',
            'Дорогие расходники M-серии и налоги'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 420,
            nm: 400,
            sprint0100: '4.6 s',
            sprint100200: '11.1 s',
            quarterMile: '12.6 s @ 184 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory S65B40 V8, 8 ITBs, M DKG & variable M LSD', de: 'Serien-S65B40-V8, 8 Einzeldrosseln, M DKG & M-Sperre', ru: 'Заводской S65B40 V8, 8 дросселей, M DKG и самоблок' },
            notes: { en: 'Verify preventive rod bearings & throttle actuators before any upgrades.', de: 'Vor jedem Tuning zwingend Pleuellager & Steller erledigen.', ru: 'До любого тюнинга обязательно замените вкладыши и актуаторы.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 445,
            nm: 425,
            sprint0100: '4.5 s',
            sprint100200: '10.4 s',
            quarterMile: '12.4 s @ 188 km/h',
            estCost: '€2,400–€3,800',
            riskTier: 'safe',
            mods: { en: 'ECU remap + GTS DCT software + carbon intake plenum (98+ RON)', de: 'ECU-Map + GTS-DKG-Software + Carbon-Airbox (98+ Oktan)', ru: 'Прошивка ЭБУ + софт DKG GTS + карбоновый ресивер' },
            notes: { en: 'Intoxicating CSL-style carbon induction roar and sharper throttle.', de: 'Gänsehaut-Ansauggeräusch wie im CSL und direkteres Ansprechen.', ru: 'Легендарный рёв карбонового впуска в духе CSL и острейший отклик.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 465,
            nm: 445,
            sprint0100: '4.3 s',
            sprint100200: '9.7 s',
            quarterMile: '12.1 s @ 193 km/h',
            estCost: '€4,800–€6,800',
            riskTier: 'safe',
            mods: { en: 'Primary-cat-free X-pipe + carbon plenum + custom 98/100 RON calibration', de: 'X-Pipe ohne Vorkats + Carbon-Plenum + Einzelabstimmung', ru: 'X-pipe без первичных катов + карбон-пленум + настройка' },
            notes: { en: 'Peak naturally aspirated S65 build keeping full OEM longevity.', de: 'Königsklasse des Saugertunings mit voller Standfestigkeit.', ru: 'Вершина атмосферного тюнинга S65 с полным ресурсом.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 580,
            nm: 520,
            sprint0100: '3.8 s',
            sprint100200: '7.2 s',
            quarterMile: '11.3 s @ 212 km/h',
            estCost: '€11,500–€15,500',
            riskTier: 'moderate',
            mods: { en: 'ESS G1 / Harrop TVS1740 supercharger (6–7 psi) + rod bearings + intercooler', de: 'ESS-G1- / Harrop-Kompressor (0,45 bar) + Pleuellager + Ladeluftkühler', ru: 'Компрессор ESS G1 / Harrop TVS1740 + вкладыши + охлаждение' },
            notes: { en: 'Transforms the E92 M3 into a genuine GT3/supercar hunter on Autobahn.', de: 'Katapultiert den E92 M3 auf GT3- und Supersportwagen-Längsdynamik.', ru: 'Превращает E92 M3 в грозу суперкаров на прямой.' }
          },
          {
            id: 'stage4',
            label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' },
            hp: 680,
            nm: 600,
            sprint0100: '3.5 s',
            sprint100200: '5.9 s',
            quarterMile: '10.7 s @ 224 km/h',
            estCost: '€22,000–€32,000',
            riskTier: 'built',
            mods: { en: 'Low-compression forged internals + high-boost supercharger + upgraded cooling & DCT clutch', de: 'Schmiedemotor (verdichtungsreduziert) + High-Boost-Kompressor + DKG-Kupplung', ru: 'Кованая поршневая + высокий наддув + охлаждение + сцепление DKG' },
            notes: { en: 'Dedicated roll-race weapon; big-brake kit and 295+ rear tyres mandatory.', de: 'Brutaler Hochgeschwindigkeits-Umbau; Sportbremse und breite Reifen Pflicht.', ru: 'Безумный проект под ролл-он; обязательны большие тормоза и широкие шины.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 8.6, badges: { en: ['4.6s 0–100', '12.6s 1/4 Mile'], de: ['4,6s 0–100', '12,6s 1/4 Meile'], ru: ['4.6с 0–100', '12.6с квотер'] } },
          throttlePowerband: { score: 9.7, badges: { en: ['8,400 rpm NA V8', '8 ITBs'], de: ['8.400/min V8', '8 Einzeldrosseln'], ru: ['8 400 об/мин', '8 дросселей'] } },
          gearboxEngagement: { score: 9.0, badges: { en: ['7-Speed M DKG', 'Opt. 6-MT'], de: ['7-Gang M DKG', 'Opt. 6-Gang'], ru: ['7-ст. M DKG', 'Опц. 6-МКПП'] } },
          exhaustSoundCharacter: { score: 9.8, badges: { en: ['Best V8 Scream', 'Carbon Intake Opt.'], de: ['Legendärer V8-Klang', 'Carbon-Airbox'], ru: ['Эталон звука V8', 'Карбон-впуск'] } },
          corneringBalanceGrip: { score: 9.1, badges: { en: ['50:50 Balance', 'Wide M Stance'], de: ['50:50-Balance', 'Breite M-Spur'], ru: ['Баланс 50:50', 'Широкая колея'] } },
          steeringFeedback: { score: 9.4, badges: { en: ['Pure Hydraulic', 'Razor Feedback'], de: ['Echte Hydraulik', 'Top-Feedback'], ru: ['Гидроусилитель', 'Эталон связи'] } },
          brakingTrackFade: { score: 7.4, badges: { en: ['1-Pot Street Bias', 'BBK for Laps'], de: ['Einkolben-Sattel', 'Upgrade für Runden'], ru: ['1-поршн. суппорт', 'Греются на треке'] } },
          trackHardwareCooling: { score: 8.6, badges: { en: ['Variable M LSD', 'Strong Cooling'], de: ['Variable M-Sperre', 'Gute Kühlung'], ru: ['Самоблок M Diff', 'Охлаждение норм'] } },
          rawnessAnalogFeel: { score: 9.2, badges: { en: ['Unfiltered M Icon', 'MDM + DSC Off'], de: ['Puristisches M-Gefühl', 'MDM + DSC Off'], ru: ['Честный характер', 'MDM + DSC Off'] } },
          drivingPositionCockpit: { score: 8.8, badges: { en: ['Low M Seating', 'Shift-Light Tach'], de: ['Tiefe M-Sitzposition', 'Schaltblitz'], ru: ['Низкая посадка', 'LED отсечка'] } },
          presenceSpecialness: { score: 9.6, badges: { en: ['CFRP Roof', 'Power-Dome V8'], de: ['Carbon-Dach', 'Powerdome-Haube'], ru: ['Карбон-крыша', 'Горб капота'] } },
          powerGainsPotential: { score: 8.5, badges: { en: ['680 HP Superchg.', '465 HP NA'], de: ['680 PS Kompressor', '465 PS Sauger'], ru: ['680 л.с. наддув', '465 л.с. атмо'] } },
          internalsHeadroom: { score: 7.8, badges: { en: ['~600 HP Limit', 'Upgrade Bearings'], de: ['~600 PS Limit', 'Pleuellager Pflicht'], ru: ['Запас ~600 л.с.', 'Новые вкладыши'] } },
          aftermarketEcosystem: { score: 9.5, badges: { en: ['Huge M Scene', 'ESS / Harrop / KW'], de: ['Riesige M-Szene', 'ESS / Harrop / KW'], ru: ['Огромный рынок', 'ESS / Harrop / KW'] } },
          enthusiastReliability: {
            score: 6.3,
            badges: { en: ['Rod Bearings Key', 'Actuator Wear'], de: ['Pleuellager Pflicht', 'Steller-Verschleiß'], ru: ['Вкладыши — ключ', 'Актуаторы'] },
            dossier: {
              en: {
                headline: 'Unmatched 8,400 rpm V8 — Bulletproof Once Rod Bearings & Actuators Are Done',
                strengths: [
                  'Motorsport-grade V8 block with port injection and zero turbo heat complexity.',
                  'Strong cooling radiators and durable M DKG internals handle spirited driving well.'
                ],
                watchouts: [
                  'Preventive rod bearings (€2,200–€2,900) around 80–110k km are non-negotiable.',
                  'Both throttle actuators fail inevitably; metal-gear rebuilds solve them permanently.'
                ],
                beforeYouBuy: [
                  'Verify documented rod bearing replacement with workshop photos and invoices.',
                  'Confirm both throttle actuators have been rebuilt and 10W-60 oil used exclusively.',
                  'Check exposed carbon-fiber roof clearcoat and M DKG underside for fluid seepage.'
                ],
                trackAndTuningNotes: [
                  'Upgrade to motorsport brake pads, braided lines, and DOT 4 Racing fluid before lapping.',
                  'Install GTS DCT software flash and upgrade rod bearings before fitting any supercharger kit.',
                  'Consider aluminum oil-pan baffle/cooling upgrades for sustained hot-weather circuit stints.'
                ]
              },
              de: {
                headline: 'Einmaliger 8.400/min-V8 — Standfest nach Pleuellagern & Stellern',
                strengths: [
                  'Motorsport-V8 ohne Turbolader-Hitze oder Direkteinspritzer-Verkokung.',
                  'Großzügige Serienkühlung und stabiles M-DKG-Getriebe.'
                ],
                watchouts: [
                  'Pleuellagerwechsel (2.200–2.900 €) alle 80–110 Tkm ist absolut verpflichtend.',
                  'Beide Drosselklappensteller fallen sicher irgendwann aus — Metall-Umbau löst es dauerhaft.'
                ],
                beforeYouBuy: [
                  'Rechnung und Fotos vom vorsorglichen Pleuellagerwechsel prüfen.',
                  'Überholte Drosselklappensteller und lückenlose 10W-60-Ölhistorie kontrollieren.',
                  'Sichtcarbon-Dach auf Klarlackschäden und DKG-Wanne auf Ölfeuchte untersuchen.'
                ],
                trackAndTuningNotes: [
                  'Vor dem ersten Einsatz auf der Rennstrecke Sportbeläge, Stahlflex und DOT 4 Racing verbauen.',
                  'Vor jedem Kompressor-Umbau Pleuellager erneuern und GTS-DKG-Software aufspielen.',
                  'Bei hohen Sommertemperaturen Zusatzkühlung und Öltemperatur genau im Blick behalten.'
                ]
              },
              ru: {
                headline: 'Уникальный V8 8 400 об/мин — надёжен после замены вкладышей и актуаторов',
                strengths: [
                  'Атмосферный гоночный V8 без турбин и нагара прямого впрыска.',
                  'Крепкое охлаждение и выносливая основа коробки M DKG.'
                ],
                watchouts: [
                  'Превентивная замена вкладышей (€2 200–2 900) к 80–110 тыс. км строго обязательна.',
                  'Оба актуатора дросселей требуют замены шестерён на металлические.'
                ],
                beforeYouBuy: [
                  'Требуйте заказ-наряд и фото замены шатунных вкладышей.',
                  'Проверьте ремонт актуаторов дросселей и историю масла 10W-60.',
                  'Осмотрите лак карбоновой крыши и низ M DKG на отсутствие течей.'
                ],
                trackAndTuningNotes: [
                  'Перед треком обязательны спортивные колодки, армированные шланги и жидкость DOT 4 Racing.',
                  'Перед установкой компрессора обязательно обновите вкладыши и залейте прошивку DKG GTS.',
                  'В жаркую погоду внимательно следите за температурой масла на длинных сессиях.'
                ]
              }
            }
          },
          consumablesPartsCost: {
            score: 4.8,
            badges: { en: ['10W-60 & M Brakes', 'High Parts Tier'], de: ['10W-60 & M-Bremse', 'Hohes Preisniveau'], ru: ['10W-60 и M-тормоза', 'Дорогой сервис'] },
            repairGuide: {
              routine: [
                { action: { en: '10W-60 ester oil & M filter (shortened interval)', de: '10W-60-Öl & M-Filter (kurzes Intervall)', ru: 'Масло 10W-60 и M-фильтр' }, when: { en: '7,500–10,000 km / 1 yr', de: '7.500–10.000 km / 1 J.', ru: '7,5–10 тыс. км / 1 год' }, cost: '€290–€420' },
                { action: { en: 'M DKG fluid, filters & diff oil refresh', de: 'M-DKG-Öl, Filter & Diff-Öl wechseln', ru: 'Масло M DKG, фильтры и масло редуктора' }, when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 года' }, cost: '€850–€1,250' }
              ],
              critical: [
                { action: { en: 'Preventive S65 rod bearings + ARP bolts', de: 'Vorsorgliche S65-Pleuellager + ARP', ru: 'Превентивные вкладыши S65 + болты ARP' }, when: { en: '80,000–110,000 km', de: '80.000–110.000 km', ru: '80–110 тыс. км' }, cost: '€2,200–€2,900', risk: { en: 'Spun bearing destroys V8', de: 'Lagerschaden zerstört V8', ru: 'Проворот вкладышей V8' }, damage: '€14,000–€22,000' },
                { action: { en: 'Dual throttle body actuators (metal gears)', de: 'Beide Drosselklappensteller überholen', ru: 'Оба актуатора дросселей' }, when: { en: '85,000–130,000 km', de: '85.000–130.000 km', ru: '85–130 тыс. км' }, cost: '€1,400–€2,000', risk: { en: 'Sudden limp mode', de: 'Plötzlicher Notlauf', ru: 'Аварийный режим' }, damage: '€2,200+' }
              ]
            }
          },
          collectorResaleValue: { score: 9.4, badges: { en: ['Last NA V8 M3', 'Blue-Chip Asset'], de: ['Einziger V8-M3', 'Wertsteigernd'], ru: ['Единственный V8 M3', 'Растёт в цене'] } },
          weekendDailyUsability: { score: 7.4, badges: { en: ['430L Trunk & 4 Seats', 'EDC Comfort'], de: ['430L Kofferraum', 'EDC-Komfort'], ru: ['Багажник 430 л', 'Удобный EDC'] } }
        }
      },
      {
        id: '4.4-v8-gts',
        isDefault: false,
        fuelType: 'petrol',
        hp: 450,
        fullName: '2010 BMW M3 GTS (E92) 4.4 V8 (S65B44)',
        engineBadge: '4.4L V8 GTS (S65B44) • 450 HP',
        engineSubLabel: {
          en: 'S65B44 Stroker V8 (1 of 138) • 7-DKG • 440 Nm',
          de: 'S65B44 Stroker-V8 (1 von 138) • 7-DKG • 440 Nm',
          ru: 'S65B44 Строкер V8 (1 из 138) • 7-DKG • 440 Н·м'
        },
        originalMsrp: { en: '€136,850 New', de: '136.850 € Neu', ru: '€136 850 новый' },
        estUsedPrice: '€189,000',
        rarityLabel: { en: '1 OF 138 ICON', de: '1 VON 138 IKONE', ru: '1 ИЗ 138' },
        perkLabel: {
          en: '1,530 kg • KW Clubsport • 6-Pot Brembo • Roll Cage',
          de: '1.530 kg • KW Clubsport • 6-Kolben-Brembo • Käfig',
          ru: '1 530 кг • KW Clubsport • Brembo 6-поршн. • Каркас'
        },
        remarkablePositives: {
          en: [
            '1 of 138 homologation legend built by BMW M GmbH',
            '4.4L stroker V8 (450 HP) with titanium rear exhaust',
            '1,530 kg weight with roll cage & polycarbonate glass',
            'Factory KW Clubsport coilovers & 6-piston Brembo BBK',
            'Blue-chip investment trading at €180k–€240k+'
          ],
          de: [
            '1 von 138 Homologations-Ikonen der BMW M GmbH',
            '4,4L-Stroker-V8 (450 PS) mit Titan-Abgasanlage',
            '1.530 kg leicht dank Käfig & Makrolon-Scheiben',
            'KW Clubsport & 6-Kolben-Brembo ab Werk',
            'Blue-Chip-Sammlerwert bei 180–240 Tsd. €+'
          ],
          ru: [
            'Легендарная омологация BMW M (всего 138 штук)',
            'Строкер V8 4.4L (450 л.с.) с титановым выхлопом',
            'Масса 1 530 кг с каркасом и поликарбонатом',
            'KW Clubsport и 6-поршневые Brembo с завода',
            'Инвестиционный актив ценой €180–240 тыс.+'
          ]
        },
        notableNegatives: {
          en: [
            'Collector pricing makes hard circuit use very risky',
            'Hard-core 2-seater roll cage eliminates rear seats',
            'Extremely rare GTS OEM body & glass spares',
            'Thirsty 13.4–16.2 L/100km of 98+ RON fuel',
            'Preserve stock — aftermarket mods hurt collector value'
          ],
          de: [
            'Hoher Sammlerpreis macht harten Einsatz riskant',
            'Überrollkäfig & Schalen lassen null Alltagskomfort',
            'GTS-Spezialteile extrem rar und kostspielig',
            'Durstige 13,4–16,2 L/100km Super Plus',
            'Tuning mindert den enormen Sammlerwert deutlich'
          ],
          ru: [
            'Высокая цена делает активные выезды рискованными',
            'Каркас и ковши полностью лишают комфорта в городе',
            'Редчайшие запчасти GTS почти невозможно достать',
            'Расход 13,4–16,2 л/100 км строго АИ-98/100',
            'Тюнинг серьёзно снижает коллекционную стоимость'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 450,
            nm: 440,
            sprint0100: '4.4 s',
            sprint100200: '9.8 s',
            quarterMile: '12.2 s @ 190 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory S65B44 4.4L, titanium exhaust, KW Clubsport & 6-pot Brembo', de: 'Serien-S65B44 4,4L, Titan-Auspuff, KW Clubsport & Brembo', ru: 'Заводской S65B44 4.4L, титан-выхлоп, KW Clubsport и Brembo' },
            notes: { en: 'Collectors overwhelmingly keep GTS units completely stock.', de: 'Sammler belassen den GTS aus Wertgründen strikt im Originalzustand.', ru: 'Коллекционеры сохраняют GTS в абсолютном заводском стоке.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 475,
            nm: 460,
            sprint0100: '4.3 s',
            sprint100200: '9.2 s',
            quarterMile: '12.0 s @ 194 km/h',
            estCost: '€2,800–€4,200',
            riskTier: 'safe',
            mods: { en: 'Reversible ECU calibration & carbon intake plenum (keep OEM parts boxed)', de: 'Rückrüstbare ECU-Software & Carbon-Plenum (Serienteile aufheben)', ru: 'Обратимая прошивка и карбоновый ресивер (сток сохранить)' },
            notes: { en: 'Reversible breathing upgrade only — never alter matching hardware.', de: 'Ausschließlich rückrüstbare Optimierung empfohlen.', ru: 'Допустимы только полностью обратимые доработки.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 495,
            nm: 475,
            sprint0100: '4.1 s',
            sprint100200: '8.7 s',
            quarterMile: '11.8 s @ 198 km/h',
            estCost: '€5,200–€7,500',
            riskTier: 'safe',
            mods: { en: 'Motorsport X-pipe + carbon plenum + custom 98/100 RON map', de: 'Motorsport-X-Pipe + Carbon-Plenum + Einzelabstimmung', ru: 'Спорт X-pipe + карбон-пленум + индивидуальная настройка' },
            notes: { en: 'Near-500 HP naturally aspirated screamer; save stock exhaust.', de: 'Fast 500 Saug-PS; originale Titan-Anlage unbedingt einlagern.', ru: 'Почти 500 атмосферных сил; родной титановый выхлоп беречь.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 9.2, badges: { en: ['4.4s 0–100', '305 km/h Vmax'], de: ['4,4s 0–100', '305 km/h Vmax'], ru: ['4.4с 0–100', '305 км/ч'] } },
          throttlePowerband: { score: 9.9, badges: { en: ['4.4L Stroker V8', '8,400 rpm'], de: ['4,4L Stroker-V8', '8.400/min'], ru: ['Строкер 4.4L', '8 400 об/мин'] } },
          gearboxEngagement: { score: 9.3, badges: { en: ['GTS-Tuned DKG', '7-Speed Wet'], de: ['GTS-DKG-Software', '7-Gang Nass'], ru: ['Софт DKG GTS', '7-ст. мокрый'] } },
          exhaustSoundCharacter: { score: 10.0, badges: { en: ['Titanium Exhaust', 'Pure V8 Icon'], de: ['Titan-Auspuff', 'Reiner V8-Klang'], ru: ['Титан-выхлоп', 'Эталон V8'] } },
          corneringBalanceGrip: { score: 9.8, badges: { en: ['KW Clubsport', '1,530 kg Weight'], de: ['KW Clubsport', '1.530 kg leicht'], ru: ['KW Clubsport', '1 530 кг'] } },
          steeringFeedback: { score: 9.7, badges: { en: ['Hydraulic M Rack', 'Clubsport Setup'], de: ['Hydraulik-M-Lenkung', 'Clubsport-Setup'], ru: ['Гидро M-руль', 'Настройка GTS'] } },
          brakingTrackFade: { score: 9.6, badges: { en: ['6-Pot Brembo', '378/380 mm'], de: ['6-Kolben-Brembo', '378/380 mm'], ru: ['6-поршн. Brembo', '378/380 мм'] } },
          trackHardwareCooling: { score: 9.7, badges: { en: ['Roll Cage + Aero', 'Dual-Pickup Sump'], de: ['Käfig + Aero', 'Optimierte Ölwanne'], ru: ['Каркас + аэро', 'Спорт-поддон'] } },
          rawnessAnalogFeel: { score: 9.9, badges: { en: ['Stripped Clubsport', 'Polycarb Glass'], de: ['Purer Clubsport', 'Makrolon-Glas'], ru: ['Голый клуб-спорт', 'Поликарбонат'] } },
          drivingPositionCockpit: { score: 9.7, badges: { en: ['Fixed Buckets', '6-Pt Harness'], de: ['Feste Schalen', '6-Punkt-Gurte'], ru: ['Жёсткие ковши', '6-точ. ремни'] } },
          presenceSpecialness: { score: 10.0, badges: { en: ['1 of 138 Icon', 'Fire Orange'], de: ['1 von 138', 'Feuerorange'], ru: ['1 из 138', 'Fire Orange'] } },
          powerGainsPotential: { score: 5.5, badges: { en: ['Keep Stock!', '495 HP NA Cap'], de: ['Original lassen!', '495 PS Sauger'], ru: ['Хранить сток!', 'До 495 л.с.'] } },
          internalsHeadroom: { score: 7.4, badges: { en: ['4.4L Hand-Built', 'Same Bearing Care'], de: ['4,4L Handbau', 'Lager beachten'], ru: ['Ручная сборка', 'Вкладыши — ключ'] } },
          aftermarketEcosystem: { score: 8.8, badges: { en: ['Shared E92 Chassis', 'Rare OEM Spares'], de: ['E92-Basis', 'Rare GTS-Teile'], ru: ['База E92', 'Редкие OEM'] } },
          enthusiastReliability: {
            score: 6.6,
            badges: { en: ['Collector Care', 'Same Bearing Check'], de: ['Sammler-Pflege', 'Lager prüfen'], ru: ['Уход коллекц.', 'Вкладыши'] },
            dossier: {
              en: {
                headline: '1 of 138 Factory Clubsport — Preserve Originality & Service Bearings',
                strengths: ['Factory-built motorsport hardware from BMW M GmbH.', 'Zero turbo complexity and improved sump oil baffling.'],
                watchouts: ['Rod bearings and dual actuators still age despite low mileage.', 'Unique body/glass/exhaust parts are extraordinarily costly if damaged.'],
                beforeYouBuy: ['Verify BMW Classic chassis provenance.', 'Inspect original titanium muffler & splitter.', 'Check annual 10W-60 service stamps.'],
                trackAndTuningNotes: ['Never install irreversible modifications — originality drives its €180k–€240k value.', 'Keep original parts carefully crated if fitting track-day pads or wheels.']
              },
              de: {
                headline: '1 von 138 Clubsport-Ikonen — Originalität & Lager bewahren',
                strengths: ['Ab Werk fertiges Motorsport-Gerät der M GmbH.', 'Kein Turbo-Risiko und optimierte Ölversorgung.'],
                watchouts: ['Pleuellager und Steller altern unabhängig von wenigen Kilometern.', 'Spezifische GTS-Teile sind extrem selten und teuer.'],
                beforeYouBuy: ['Echtheit über BMW Classic prüfen.', 'Original-Titan-Auspuff & Splitter begutachten.', 'Jährlichen 10W-60-Service nachweisen lassen.'],
                trackAndTuningNotes: ['Keine irreversiblen Umbauten — Originalität sichert den Sammlerwert.', 'Serienteile sicher einlagern bei Nutzung alternativer Felgen/Beläge.']
              },
              ru: {
                headline: '1 из 138 клуб-спорт икон — берегите оригинал и вкладыши',
                strengths: ['Заводская гоночная инженерия BMW M GmbH.', 'Нет турбин и доработан масляный поддон.'],
                watchouts: ['Вкладыши и актуаторы требуют внимания даже при малом пробеге.', 'Оригинальные детали GTS стоят запредельно дорого.'],
                beforeYouBuy: ['Подтвердите подлинность через BMW Classic.', 'Проверьте родной титановый выхлоп и сплиттер.', 'Убедитесь в ежегодной замене 10W-60.'],
                trackAndTuningNotes: ['Избегайте необратимых доработок — сток определяет цену €180–240 тыс.', 'При выездах на трек сохраняйте все штатные детали.']
              }
            }
          },
          consumablesPartsCost: {
            score: 3.4,
            badges: { en: ['Exotic GTS Parts', 'Brembo 6-Pot'], de: ['Seltene GTS-Teile', '6-Kolben-Brembo'], ru: ['Редкие детали', 'Brembo 6-поршн.'] },
            repairGuide: {
              routine: [
                { action: { en: 'Annual 10W-60 oil & DOT 4 Racing flush', de: 'Jährlich 10W-60 & DOT 4 Racing', ru: 'Ежегодно 10W-60 и DOT 4 Racing' }, when: { en: 'Annual / 5,000 km', de: 'Jährlich / 5 Tkm', ru: 'Ежегодно / 5 тыс. км' }, cost: '€480–€720' }
              ],
              critical: [
                { action: { en: 'Preventive S65B44 rod bearings', de: 'Vorsorgliche S65B44-Pleuellager', ru: 'Превентивные вкладыши S65B44' }, when: { en: '40,000–70,000 km', de: '40–70 Tkm', ru: '40–70 тыс. км' }, cost: '€2,800–€3,900', risk: { en: 'Matching-numbers engine loss', de: 'Verlust des Original-Motors', ru: 'Гибель родного мотора' }, damage: '€35,000+' }
              ]
            }
          },
          collectorResaleValue: { score: 10.0, badges: { en: ['1 of 138 Icon', '€180k–€240k'], de: ['1 von 138', '180–240 Tsd. €'], ru: ['1 из 138', '€180–240 тыс.'] } },
          weekendDailyUsability: { score: 3.2, badges: { en: ['2-Seat Cage', 'Pure Weekend Toy'], de: ['2-Sitzer mit Käfig', 'Reines Spielzeug'], ru: ['Каркас 2 места', 'Только уикенд'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Alpinweiß III', code: '300', hex: '#f2f3f0', glow: 'rgba(242, 243, 240, 0.22)', isDefault: true },
    { name: 'Jerezschwarz Metallic', code: 'A73', hex: '#141720', glow: 'rgba(40, 50, 72, 0.24)' },
    { name: 'Spacegrau Metallic', code: 'A52', hex: '#6c727a', glow: 'rgba(108, 114, 122, 0.2)' },
    { name: 'Silverstone II Metallic', code: 'A29', hex: '#b6c0cc', glow: 'rgba(182, 192, 204, 0.2)' },
    { name: 'Interlagos Blau Metallic', code: 'A30', hex: '#1c3e7d', glow: 'rgba(28, 62, 125, 0.26)' },
    { name: 'Melbourne Rot Metallic', code: 'A75', hex: '#9e1c24', glow: 'rgba(158, 28, 36, 0.24)' },
    { name: 'Mineralweiß Metallic', code: 'A96', hex: '#e9eaec', glow: 'rgba(233, 234, 236, 0.2)' },
    { name: 'Feuerorange II', code: 'U94', hex: '#e04f16', glow: 'rgba(224, 79, 22, 0.28)' },
    { name: 'Frozen Grey Metallic', code: 'U83', hex: '#62666b', glow: 'rgba(98, 102, 107, 0.22)' }
  ],
  engineDates: {
    '4.0-v8-s65': '09/2007–07/2013',
    '4.4-v8-gts': '07/2010–12/2010'
  },
  inDepth: {
    defaultEngineId: '4.0-v8-s65',
    defaultGroupKey: 'v8-s65',
    verdict: {
      en: 'The **BMW M3 (E92)** is an irreplaceable enthusiast landmark: the **only V8 M3 ever built**, spinning to **8,400 rpm** with eight individual throttle bodies, pure hydraulic steering, and a variable M locking diff. Whether kept screaming naturally aspirated with a carbon plenum or boosted to 600+ HP via ESS/Harrop supercharger, few chassis match its emotion.\n\nFactor in mandatory **rod bearings** and **throttle actuators**, warm the **10W-60** oil faithfully, and upgrade pads/fluid before circuit days. Buy a clean Competition Package (ZCP) or rare 6-MT and enjoy blue-chip appreciation.',
      de: 'Der **BMW M3 (E92)** ist ein unersetzlicher Enthusiasten-Meilenstein: der **einzige V8-M3 aller Zeiten**, mit **8.400/min**, acht Einzeldrosselklappen, echter Hydraulik-Lenkung und variabler M-Sperre. Ob puristisch mit Carbon-Plenum oder per ESS-/Harrop-Kompressor auf 600+ PS — kaum ein Chassis liefert so viel Emotion.\n\n**Pleuellager** und **Drosselklappensteller** fest einplanen, **10W-60** sauber warmfahren und vor der Rennstrecke Beläge sowie Bremsflüssigkeit aufrüsten. Ein gepflegtes Competition-Paket (ZCP) oder 6-Gang-Schalter ist ein echtes Traumauto.',
      ru: '**BMW M3 (E92)** — незаменимая веха для энтузиастов: **единственный V8 в истории M3**, крутящийся до **8 400 об/мин** через 8 дросселей, с честным гидроусилителем и самоблоком M. Хоть в чистом атмосферном виде с карбоновым пленумом, хоть с компрессором ESS/Harrop на 600+ л.с. — его эмоции неповторимы.\n\nЗаложите **шатунные вкладыши** и **актуаторы дросселей**, прогревайте масло **10W-60** и обновите колодки/жидкость перед треком. Чистый Competition (ZCP) или редкая механика — настоящий бриллиант.'
    },
    engineCosts: {
      '4.0-v8-s65': { group: 'v8-s65', avgFuelL100: 13.5, fuelPrice: 1.88, tax: 410, ins: 1580, service: 980 },
      '4.4-v8-gts': { group: 'v8-gts', avgFuelL100: 14.8, fuelPrice: 1.92, tax: 460, ins: 2950, service: 1650 }
    },
    groups: {
      'v8-s65': {
        stats: {
          en: [
            { source: 'Club Data', value: '8,400 rpm Benchmark', note: 'Core block thrives once rod bearings & actuators are done.' },
            { source: 'Tuning Scene', value: '580–680 HP Superchg.', note: 'ESS G1 & Harrop TVS1740 kits dominate forced-induction builds.' }
          ],
          de: [
            { source: 'Club-Daten', value: '8.400/min Maßstab', note: 'Nach Pleuellagern & Stellern extrem standfester Kern.' },
            { source: 'Tuning-Szene', value: '580–680 PS Kompressor', note: 'ESS- und Harrop-Kits setzen den Standard für Leistung.' }
          ],
          ru: [
            { source: 'Клубные данные', value: 'Эталон 8 400 об/мин', note: 'Блок крепок после замены вкладышей и актуаторов.' },
            { source: 'Тюнинг-сцена', value: '580–680 л.с. наддув', note: 'Компрессоры ESS G1 и Harrop TVS1740 — стандарт класса.' }
          ]
        },
        extendedChecks: {
          en: [
            'Demand documented rod bearing replacement invoices & bearing photos',
            'Verify rebuilt throttle actuators (metal gears) and strict 10W-60 oil logs',
            'Inspect CFRP roof clearcoat, M DKG underside seals, and paint depth'
          ],
          de: [
            'Rechnung und Fotos des Pleuellagerwechsels zwingend einfordern',
            'Überholte Drosselklappensteller und lückenlose 10W-60-Historie prüfen',
            'Klarlack auf dem Carbon-Dach, DKG-Unterboden und Lackdicke messen'
          ],
          ru: [
            'Потребуйте чеки и фото выполненной замены шатунных вкладышей',
            'Проверьте ремонт актуаторов дросселей и историю заливки 10W-60',
            'Осмотрите лак карбоновой крыши, поддон M DKG и толщину ЛКП'
          ]
        },
        savingsNote: {
          en: 'Buying an M3 with bearings & actuators already sorted saves €3,600–€4,900 immediately.',
          de: 'Ein Exemplar mit erledigten Lagern & Stellern spart sofort 3.600–4.900 €.',
          ru: 'Машина с уже сделанными вкладышами и актуаторами экономит €3 600–4 900 сразу.'
        },
        market: {
          supplyDemand: { en: 'High global collector demand for ZCP Competition and 6-MT cars.', de: 'Hohe weltweite Nachfrage nach Competition-Paket und 6-Gang-Schaltern.', ru: 'Высокий мировой спрос на Competition (ZCP) и версии на 6-МКПП.' },
          sweetSpot: { en: '2010–2013 LCI Competition-Paket (ZCP) with done bearings (€46,000–€62,000).', de: '2010–2013 LCI Competition-Paket mit gemachten Lagern (46.000–62.000 €).', ru: '2010–2013 LCI Competition (ZCP) с готовыми вкладышами (€46 000–62 000).' },
          outlook3to5yr: { en: 'Strong modern-classic appreciation (€48,000–€68,000+).', de: 'Deutlicher Werterhalt mit Trend nach oben (48.000–68.000 €+).', ru: 'Уверенный рост цены (€48 000–68 000+).' }
        }
      },
      'v8-gts': {
        stats: {
          en: [
            { source: 'Rarity', value: '138 Units Worldwide', note: 'Factory homologation icon with 4.4L S65B44.' },
            { source: 'Nürburgring', value: '7:48 Lap Time', note: 'Factory KW Clubsport & 6-piston Brembo hardware.' }
          ],
          de: [
            { source: 'Seltenheit', value: '138 Stück weltweit', note: 'Homologations-Ikone mit 4,4L S65B44.' },
            { source: 'Nürburgring', value: '7:48 Minuten', note: 'KW Clubsport & 6-Kolben-Brembo ab Werk.' }
          ],
          ru: [
            { source: 'Редкость', value: '138 шт. в мире', note: 'Заводская омологация с 4.4L S65B44.' },
            { source: 'Нюрбургринг', value: '7:48 круг', note: 'KW Clubsport и 6-поршневые Brembo с завода.' }
          ]
        },
        extendedChecks: {
          en: ['Authenticate matching numbers via BMW Classic.', 'Inspect original titanium muffler, cage & splitter.', 'Verify annual 10W-60 service stamps.'],
          de: ['Echtheit über BMW Classic bestätigen.', 'Original-Titan-Auspuff, Käfig & Splitter prüfen.', 'Jährlichen 10W-60-Service nachweisen lassen.'],
          ru: ['Подтвердите подлинность через BMW Classic.', 'Осмотрите родной титановый выхлоп, каркас и сплиттер.', 'Проверьте ежегодное обслуживание 10W-60.']
        },
        savingsNote: {
          en: 'Strict originality protects tens of thousands in collector equity.',
          de: 'Strikt originale Substanz schützt enorme Summen beim Sammlerwert.',
          ru: 'Полный заводской оригинал сохраняет максимальную инвестиционную цену.'
        },
        market: {
          supplyDemand: { en: 'Trades almost exclusively privately between collectors.', de: 'Wechselt fast nur noch direkt unter Sammlern.', ru: 'Почти не появляется в открытой продаже.' },
          sweetSpot: { en: '100% original Fire Orange EU example (<25,000 km).', de: '100 % originales Feuerorange-EU-Modell (<25 Tkm).', ru: 'Полностью оригинальный Fire Orange (до 25 тыс. км).' },
          outlook3to5yr: { en: 'Long-term blue-chip appreciation (€190,000–€260,000+).', de: 'Langfristige Wertsteigerung (190.000–260.000 €+).', ru: 'Долгосрочный рост цены (€190 000–260 000+).' }
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'E92 M3 Enthusiast Specs', de: 'E92 M3 Enthusiasten-Versionen', ru: 'Версии E92 M3' },
      sectionHint: { en: 'Three defining factory setups for spirited drivers and collectors', de: 'Drei prägende Werkskonfigurationen für Fahrer & Sammler', ru: 'Три ключевые заводские версии' },
      faceliftTitle: { en: '2010 LCI & Competition Package', de: '2010 LCI & Competition-Paket', ru: 'Обновления LCI 2010 и Competition' },
      faceliftKicker: { en: 'LCI / ZCP', de: 'LCI / ZCP', ru: 'LCI / ZCP' },
      trims: [
        {
          id: 'm3-base',
          tierClass: 'tier-4',
          tier: { en: 'Pure', de: 'Pur', ru: 'База' },
          name: { en: 'M3 Basis (EDC / Passive)', de: 'M3 Basis (EDC / Passiv)', ru: 'M3 Basis (EDC / Пассив)' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: false,
          summary: { en: '420 HP V8, CFRP roof, variable M LSD & 18"/19" forged wheels.', de: '420-PS-V8, Carbon-Dach, variable M-Sperre & 18"/19"-Schmiederäder.', ru: 'V8 420 л.с., карбон-крыша, самоблок M и ковка 18"/19".' },
          highlights: { en: ['420 HP S65 V8', 'Carbon Roof & LSD'], de: ['420 PS S65 V8', 'Carbon-Dach & Sperre'], ru: ['420 л.с. S65', 'Карбон-крыша и самоблок'] }
        },
        {
          id: 'm3-zcp',
          tierClass: 'tier-8',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Competition-Paket (ZCP)', de: 'Competition-Paket (ZCP)', ru: 'Competition (ZCP)' },
          delta: { en: '+€5,000 – €9,000', de: '+5.000 – 9.000 €', ru: '+€5 000 – €9 000' },
          isSweetSpot: true,
          summary: { en: '-10 mm springs, 19" Styling 359M forged Y-spokes & sharper EDC/MDM.', de: '-10 mm tiefer, 19" Styling 359M Y-Speiche & geschärftes EDC/MDM.', ru: '-10 мм клиренс, кованые 19" 359M и спорт-софт EDC/MDM.' },
          highlights: { en: ['19" Styling 359M', '-10 mm ZCP Stance'], de: ['19" Styling 359M', '-10 mm ZCP-Setup'], ru: ['19" Styling 359M', '-10 мм ZCP'] }
        },
        {
          id: 'm3-gts',
          tierClass: 'tier-10',
          tier: { en: '1 of 138', de: '1 von 138', ru: '1 из 138' },
          name: { en: 'M3 GTS (4.4L)', de: 'M3 GTS (4,4L)', ru: 'M3 GTS (4.4L)' },
          delta: { en: '+€135,000+', de: '+135.000 €+', ru: '+€135 000+' },
          isSweetSpot: false,
          summary: { en: '450 HP 4.4L V8, roll cage, KW Clubsport, 6-pot Brembo & titanium exhaust.', de: '450 PS 4,4L-V8, Käfig, KW Clubsport, 6-Kolben-Brembo & Titan-Auspuff.', ru: '450 л.с. 4.4L V8, каркас, KW Clubsport, Brembo и титан.' },
          highlights: { en: ['450 HP Stroker V8', 'Roll Cage & KW'], de: ['450 PS Stroker-V8', 'Käfig & KW'], ru: ['450 л.с. строкер', 'Каркас и KW'] }
        }
      ],
      matrix: [
        { feature: { en: 'CFRP Roof & Variable M LSD', de: 'Carbon-Dach & Variable M-Sperre', ru: 'Карбон-крыша и самоблок M' }, vals: ['std', 'std', 'std'] },
        { feature: { en: '19" Styling 359M & -10 mm ZCP', de: '19" Styling 359M & -10 mm ZCP', ru: '19" 359M и занижение ZCP' }, vals: ['opt', 'std', 'std'] },
        { feature: { en: 'Roll Cage, KW Clubsport & 6-Pot Brembo', de: 'Käfig, KW Clubsport & 6-Kolben-Brembo', ru: 'Каркас, KW Clubsport и Brembo' }, vals: ['no', 'no', 'std'] }
      ],
      interiorNotes: {
        en: ['Variable orange/red shift-light LEDs around the tachometer adjust live with oil temperature.'],
        de: ['Variable orange/rote LEDs im Drehzahlmesser geben beim Warmfahren die Drehzahl schrittweise frei.'],
        ru: ['Оранжевые и красные диоды тахометра сдвигают отсечку по мере прогрева масла.']
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Signature M steering wheel with M Drive preset button and forged aluminum paddle shifters (DKG).',
          de: 'Dickes M-Sportlenkrad mit M-Taste und metallischen Schaltwippen (DKG).',
          ru: 'Толстый M-руль с кнопкой M Drive и металлическими лепестками переключения (DKG).'
        }
      },
      faceliftUpgrades: {
        en: ['2010 LCI added LED lightbar tail lights, CIC iDrive, and optional Competition Package (ZCP).'],
        de: ['Das LCI 2010 brachte LED-Rückleuchten, CIC-iDrive und das Competition-Paket (ZCP).'],
        ru: ['Рестайлинг 2010 добавил LED-фонари, CIC iDrive и пакет Competition (ZCP).']
      }
    }
  }
});
