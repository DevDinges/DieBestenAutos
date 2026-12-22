// AutoDuel Vehicle Data — mercedes-e-class-w212
registerAutoDuelVehicle({
  roster: {
    id: 'mercedes-e-class-w212',
    number: '35',
    carType: 'sedan',
    gridOrder: 35,
    gridLabel: 'Mercedes E-Class (W212)',
    yearMake: '2009-2016 MERCEDES-BENZ',
    shortTitle: 'E-CLASS (W212)',
    fullName: '2009-2016 Mercedes-Benz E-Class (W212)',
    rarityClass: 'rarity-dependable',
    rarityLabel: { en: 'EXECUTIVE ICON', de: 'OBERKLASSE-IKONE', ru: 'БИЗНЕС-ИКОНА' },
    drivetrain: 'RWD',
    image: 'assets/mercedes-e-class-w212.webp',
    defaultEngineId: 'e220-cdi-bluetec',
    productionSite: { country: 'DE', en: 'Germany (Sindelfingen)', de: 'Deutschland (Sindelfingen)', ru: 'Германия (Зиндельфинген)' },
    sharedBuyerFit: {
      cards: {
        w212BankVault: {
          en: 'You want bank-vault Autobahn serenity: Thick doors, 64–65 dB hush, and rock-solid stability make 500 km trips feel effortless.',
          de: 'Du willst tresorartige Autobahnruhe: Schwere Türen, 64–65 dB Pegel und souveräner Geradeauslauf machen 500 km mühelos.',
          ru: 'Тебе нужна монолитная тишина на трассе: Тяжёлые двери, 64–65 дБ и эталонная устойчивость превращают дальние поездки в отдых.'
        },
        w212Space: {
          en: 'You need proper executive space: A 2,874 mm wheelbase and 540 L boot easily handle four adults and holiday luggage.',
          de: 'Du brauchst echtes Oberklasse-Platzangebot: 2.874 mm Radstand und 540 L Kofferraum fassen vier Erwachsene samt Gepäck.',
          ru: 'Тебе нужен простор бизнес-класса: База 2 874 мм и багажник 540 л легко вмещают четверых взрослых с чемоданами.'
        },
        w212Tow: {
          en: 'You tow caravans or boat trailers: Up to 2,100 kg braked towing capacity handles serious loads effortlessly.',
          de: 'Du ziehst Wohnwagen oder Anhänger: Bis zu 2.100 kg gebremste Anhängelast bieten reichlich Reserven.',
          ru: 'Тебе нужно тянуть прицеп: До 2 100 кг с тормозами позволяют уверенно буксировать крупные грузы.'
        },
        w212DieselHero: {
          en: 'You drive 20,000+ km per year: OM651 and OM642 diesels deliver legendary longevity with 5.5–7.5 L/100km range.',
          de: 'Du fährst 20.000+ km im Jahr: OM651 und OM642 bieten legendäre Dauerläufer-Qualität bei 5,5–7,5 L Verbrauch.',
          ru: 'Ты проезжаешь 20 000+ км в год: Дизели OM651 и OM642 славятся ресурсом при расходе 5,5–7,5 л.'
        },
        w212PetrolSmooth: {
          en: 'You want clean urban Euro 5/6 petrol motoring: M274 and M276 engines avoid diesel DPF and NOx headaches.',
          de: 'Du willst sauberen Benzin-Komfort: M274 und M276 ersparen dir DPF- und NOx-Probleme im Kurzstreckenalltag.',
          ru: 'Ты выбираешь чистый бензиновый мотор: M274 и M276 избавляют от забот с сажевым фильтром и NOx.'
        },
        w212M271Risk: {
          en: 'You hate surprise timing-chain bills: The 2009–2013 M271 EVO requires documented chain and cam-adjuster overhaul.',
          de: 'Du scheust unerwartete Kettenreparaturen: Beim M271 EVO (2009–2013) sollte die Kette belegbar gemacht sein.',
          ru: 'Тебе не нужны сюрпризы с ГРМ: На M271 EVO (2009–2013) обязательна подтверждённая замена цепи и муфт.'
        },
        w212ParkSize: {
          en: 'You parallel-park in tight historic garages: The 4.88 m length and 1.85 m width feel noticeably bulky in cities.',
          de: 'Du parkst oft in engen Altstadt-Garagen: 4,88 m Länge und 1,85 m Breite wirken im Alltag spürbar groß.',
          ru: 'Ты часто паркуешься в тесных дворах: Длина 4,88 м и ширина 1,85 м ощущаются крупными в городе.'
        },
        w212PremiumParts: {
          en: 'You expect budget-hatch running costs: Mercedes tyres, brakes, rear subframe checks, and ATF flushes cost executive money.',
          de: 'Du erwartest Kleinwagen-Unterhalt: Reifen, Bremsen, Hinterachsträger und Getriebeölspülungen kosten Oberklasse-Tarif.',
          ru: 'Ты ждёшь расходов уровня гольф-класса: Шины, тормоза и сервис АКПП здесь стоят по тарифам бизнес-класса.'
        },
        w212ShortTrips: {
          en: 'You mostly drive 5 km errands: Diesels clog DPFs and EGR valves without regular warm highway runs.',
          de: 'Du fährst meist nur 5 km Kurzstrecke: Diesel mögen keine Dauer-Kurzstrecke (DPF/AGR-Risiko).',
          ru: 'Ты ездишь в основном по 5 км: Дизель плохо переносит короткие городские поездки (DPF и EGR).'
        },
        w212V8Cost: {
          en: 'You prioritize low fuel & tax bills: 11–12.6 L/100km, big displacement tax, and Airmatic struts demand enthusiast budgets.',
          de: 'Du willst niedrige Fixkosten: 11–12,6 L Verbrauch, Hubraumsteuer und Airmatic brauchen ein Liebhaber-Budget.',
          ru: 'Ты ценишь низкие расходы: 11–12,6 л расхода, большой налог и пневма Airmatic требуют бюджета энтузиаста.'
        },
        w212V8Joy: {
          en: 'You want classic V8 executive muscle: Effortless 530–600 Nm effortless overtaking and S-Class Airmatic glide.',
          de: 'Du willst echten V8-Oberklasse-Luxus: Mühelose 530–600 Nm und S-Klasse-Komfort dank Serien-Airmatic.',
          ru: 'Ты мечтаешь о классическом V8: Лёгкие 530–600 Н·м и плавность уровня S-класса на пневмоподвеске.'
        },
        w212HybridRisk: {
          en: 'You avoid specialist hybrid battery risk: Aging lithium HV packs and 300 kg towing limits narrow the appeal.',
          de: 'Du meidest teure Hybrid-Akku-Risiken: Alternde HV-Batterien und nur 300 kg Anhängelast schränken ein.',
          ru: 'Ты избегаешь риска дорогой ВВБ: Стареющий аккумулятор и прицеп всего 300 кг подойдут не каждому.'
        }
      }
    },
    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: {
        en: 'Direct-Control Executive Comfort',
        de: 'Direct-Control Oberklasse-Komfort',
        ru: 'Комфорт бизнес-класса Direct Control'
      },
      highwayNoise: { en: '~65 dB · Whisper-Quiet Cabin', de: '~65 dB · Flüsterleise Kabine', ru: '~65 дБ · Очень тихий салон' },
      cabinMaterials: {
        en: 'Soft-Touch Dash · Wood/Alu Trim',
        de: 'Soft-Touch-Cockpit · Holz/Alu-Zier',
        ru: 'Мягкий пластик · Дерево / алюминий'
      },
      controls: '@physButtons',
      turningCircle: '11.25 m',
      visibility: {
        en: 'Classic Three-Box · Clear Front',
        de: 'Klassische Limousine · Gute Sicht',
        ru: 'Классический седан · Хороший обзор'
      },
      euroNcap: '★★★★★ (2009)',
      safetyTech: {
        en: '✓ ESP · ✓ 7 Airbags · ✓ Attention Assist',
        de: '✓ ESP · ✓ 7 Airbags · ✓ Müdigkeitswarner',
        ru: '✓ ESP · ✓ 7 подушек · ✓ Контроль усталости'
      },
      rearRoom: { en: 'Generous Adult Legroom', de: 'Großzügige Beinfreiheit im Fond', ru: 'Просторный задний ряд для взрослых' },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Wide Rear Doors',
        de: '✓ 2× ISOFIX · Weiter Einstieg',
        ru: '✓ 2× ISOFIX · Широкий дверной проём'
      },
      bootVolume: '540 L',
      seatUtility: {
        en: 'Fixed Rear (Split-Fold Optional)',
        de: 'Starre Rückbank (Klappbar opt.)',
        ru: 'Глухая спинка (складная опционально)'
      },
      payloadRoof: '555 kg · 100 kg Roof',
      driveline: 'RWD · Open Diff',
      chassisFeel: { en: 'Bank-Vault Autobahn Stability', de: 'Tresorartige Autobahn-Stabilität', ru: 'Эталонная курсовая устойчивость' },
      tractionDiff: { en: 'RWD · Electronic Stability (ESP)', de: 'Heckantrieb · ESP', ru: 'Задний привод · ESP' },
      braking1000: '~34.8 m',
      brakeSetup: '@discs4',
      valueRetention: '@retHigh',
      resaleDemand: '@demFast',
      engineName: { en: 'Mercedes-Benz Powertrain', de: 'Mercedes-Benz Antrieb', ru: 'Силовой агрегат Mercedes-Benz' },
      gearbox: '@auto7',
      clutchDmf: '@torqueConv'
    },
    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang Schaltgetriebe', ru: '6-ст. Механика' },
        subLabel: {
          en: 'SG-S370 / 711.6 · Synchronized Manual',
          de: 'SG-S370 / 711.6 · Schaltgetriebe',
          ru: 'SG-S370 / 711.6 · Механика'
        },
        specOverrides: {
          gearbox: { en: '6-Speed Manual (711.6)', de: '6-Gang Schaltgetriebe (711.6)', ru: '6-ст. Механика (711.6)' },
          clutchDmf: '@clutchDmf'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'Mercedes 6-Speed Synchronized Manual (711.6)',
                    de: 'Mercedes 6-Gang-Schaltgetriebe (711.6)',
                    ru: '6-ст. синхронизированная МКПП Mercedes (711.6)'
                  }
                },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärtsgänge + Rückwärtsgang', ru: '6 вперёд + задняя' } },
                {
                  k: 'fluidService',
                  v: {
                    en: 'MB 235.10 (~1.5 L · ~120,000 km)',
                    de: 'MB 235.10 (~1,5 L · ~120.000 km)',
                    ru: 'MB 235.10 (~1.5 л · ~120 000 км)'
                  }
                }
              ],
              note: {
                en: 'Simple, rugged manual box; rare in the W212 where most buyers prefer the torque-converter automatic.',
                de: 'Robustes Schaltgetriebe; im W212 selten, da die meisten Käufer die Wandlerautomatik bevorzugen.',
                ru: 'Крепкая механика, но на W212 встречается редко — большинство выбирают автомат.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 8.4,
            badges: {
              en: ['Rugged 6-Speed Manual', 'Low Upkeep vs. Auto'],
              de: ['Robustes 6-Gang-Getriebe', 'Günstig im Unterhalt'],
              ru: ['Крепкая 6-ст. МКПП', 'Дешевле автомата']
            }
          }
        },
        repairGuideExtra: [
          {
            item: {
              en: 'Dual-Mass Flywheel & Clutch Kit (high mileage)',
              de: 'Zweimassenschwungrad & Kupplungssatz',
              ru: 'Двухмассовый маховик и сцепление'
            },
            interval: { en: '160–220k km', de: '160–220 Tkm', ru: '160–220 тыс. км' },
            cost: '€950–€1,450'
          }
        ]
      },
      '5g-tronic': {
        category: 'automatic',
        label: { en: '5G-Tronic Auto', de: '5G-Tronic Automatik', ru: '5G-Tronic Автомат' },
        subLabel: { en: '722.6 · Hydraulic Torque-Converter', de: '722.6 · Wandlerautomatik', ru: '722.6 · Гидротрансформатор' },
        specOverrides: {
          gearbox: { en: '5G-Tronic Auto (722.6)', de: '5G-Tronic Automatik (722.6)', ru: '5G-Tronic Автомат (722.6)' },
          clutchDmf: '@torqueConv'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'Mercedes 5G-Tronic Torque Converter (722.6)',
                    de: 'Mercedes 5G-Tronic Wandlerautomatik (722.6)',
                    ru: '5-ст. автомат Mercedes 5G-Tronic (722.6)'
                  }
                },
                { k: 'gearsStages', v: { en: '5 Forward + Reverse', de: '5 Vorwärtsgänge + Rückwärtsgang', ru: '5 вперёд + задняя' } },
                {
                  k: 'fluidService',
                  v: {
                    en: 'MB 236.14 ATF (~7.5 L · @ 60,000 km)',
                    de: 'MB 236.14 ATF (~7,5 L · alle 60.000 km)',
                    ru: 'MB 236.14 ATF (~7.5 л · раз в 60 000 км)'
                  }
                }
              ],
              note: {
                en: 'Bulletproof classic 5-speed automatic capable of 400,000+ km with periodic ATF flushes.',
                de: 'Unverwüstliche 5-Gang-Wandlerautomatik — schafft 400.000+ km bei regelmäßigem Ölwechsel.',
                ru: 'Неубиваемый 5-ступенчатый автомат с ресурсом 400 000+ км при замене масла.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 9,
            badges: {
              en: ['Bulletproof 5G-Tronic', '400,000+ km Proven'],
              de: ['Unverwüstliche 5G-Tronic', '400.000+ km bewährt'],
              ru: ['Неубиваемая 5G-Tronic', 'Ресурс 400 000+ км']
            }
          }
        },
        repairGuideExtra: [
          {
            item: {
              en: '722.6 Conductor Plate & Pilot Bushing',
              de: '722.6-Steckergehäuse & Elektroplatine',
              ru: 'Электроплата и разъём 722.6'
            },
            interval: { en: '150–220k km', de: '150–220 Tkm', ru: '150–220 тыс. км' },
            cost: '€380–€650'
          }
        ]
      },
      '7g-tronic': {
        category: 'automatic',
        label: { en: '7G-Tronic Plus', de: '7G-Tronic Plus', ru: '7G-Tronic Plus' },
        subLabel: { en: '722.9 · Hydraulic Torque-Converter', de: '722.9 · Wandlerautomatik', ru: '722.9 · Гидротрансформатор' },
        specOverrides: {
          gearbox: { en: '7G-Tronic Plus Auto (722.9)', de: '7G-Tronic Plus Automatik (722.9)', ru: '7G-Tronic Plus Автомат (722.9)' },
          clutchDmf: '@torqueConv'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'Mercedes 7G-Tronic / Plus Torque Converter (722.9)',
                    de: 'Mercedes 7G-Tronic / Plus Wandler (722.9)',
                    ru: '7-ст. автомат Mercedes 7G-Tronic / Plus (722.9)'
                  }
                },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse', de: '7 Vorwärtsgänge + Rückwärtsgang', ru: '7 вперёд + задняя' } },
                {
                  k: 'fluidService',
                  v: {
                    en: 'MB 236.15 Blue ATF (~9 L · @ 60,000 km)',
                    de: 'MB 236.15 ATF (~9 L · alle 60.000 km)',
                    ru: 'MB 236.15 ATF (~9 л · раз в 60 000 км)'
                  }
                }
              ],
              note: {
                en: 'Silky executive automatic; change fluid and filter every 60,000 km to keep the electro-hydraulic plate healthy.',
                de: 'Seidige Oberklasse-Automatik; Öl- und Filterwechsel alle 60.000 km schützt die Elektrohydraulik.',
                ru: 'Плавный автомат бизнес-класса; меняйте масло каждые 60 000 км для здоровья гидроблока.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 8.7,
            badges: {
              en: ['Silky 7G-Tronic Plus', '60,000 km ATF Flush'],
              de: ['Seidige 7G-Tronic Plus', '60.000 km Ölwechsel'],
              ru: ['Плавная 7G-Tronic Plus', 'Смена масла раз в 60 тыс.']
            }
          }
        },
        repairGuideExtra: [
          {
            item: {
              en: '722.9 Electro-Hydraulic Conductor Plate (age)',
              de: '722.9-Elektrohydraulik-Steuerplatine',
              ru: 'Электрогидравлическая плата 722.9'
            },
            interval: { en: '160–240k km', de: '160–240 Tkm', ru: '160–240 тыс. км' },
            cost: '€650–€1,100'
          }
        ]
      },
      '9g-tronic': {
        category: 'automatic',
        label: { en: '9G-Tronic Auto', de: '9G-Tronic Automatik', ru: '9G-Tronic Автомат' },
        subLabel: { en: '725.0 · 9-Speed Torque-Converter', de: '725.0 · 9-Gang-Wandler', ru: '725.0 · 9-ст. гидротрансформатор' },
        specOverrides: {
          gearbox: { en: '9G-Tronic Auto (725.0)', de: '9G-Tronic Automatik (725.0)', ru: '9G-Tronic Автомат (725.0)' },
          clutchDmf: '@torqueConv'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'Mercedes 9G-Tronic Torque Converter (725.0)',
                    de: 'Mercedes 9G-Tronic Wandlerautomatik (725.0)',
                    ru: '9-ст. автомат Mercedes 9G-Tronic (725.0)'
                  }
                },
                { k: 'gearsStages', v: { en: '9 Forward + Reverse', de: '9 Vorwärtsgänge + Rückwärtsgang', ru: '9 вперёд + задняя' } },
                {
                  k: 'fluidService',
                  v: {
                    en: 'MB 236.17 ATF + Pan (~9.5 L · @ 60,000 km)',
                    de: 'MB 236.17 ATF + Ölwanne (~9,5 L · 60.000 km)',
                    ru: 'MB 236.17 ATF + поддон (~9.5 л · 60 тыс. км)'
                  }
                }
              ],
              note: {
                en: 'Benchmark efficiency and ultra-low 130 km/h cruising rpm; integrates filter into the oil pan.',
                de: 'Referenz bei Effizienz und Drehzahlniveau bei 130 km/h; Filter in der Ölwanne integriert.',
                ru: 'Эталон экономичности и низких оборотов на трассе; фильтр встроен в пластиковый поддон.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 9.2,
            badges: {
              en: ['Sublime 9G-Tronic (725.0)', 'Ultra-Low Highway RPM'],
              de: ['Exzellente 9G-Tronic', 'Sehr niedrige Drehzahl'],
              ru: ['Шикарная 9G-Tronic', 'Низкие обороты на трассе']
            }
          }
        },
        repairGuideExtra: [
          {
            item: {
              en: '9G-Tronic Integrated Filter-Pan & Fluid Kit',
              de: '9G-Tronic Ölwanne mit integriertem Filter',
              ru: 'Замена масла и поддона-фильтра 9G-Tronic'
            },
            interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
            cost: '€480–€650'
          }
        ]
      }
    },
    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            {
              k: 'architecture',
              v: {
                en: 'Mercedes 7G-Tronic Plus (722.9)',
                de: 'Mercedes 7G-Tronic Plus (722.9)',
                ru: 'Mercedes 7G-Tronic Plus (722.9)'
              }
            },
            { k: 'gearsStages', v: { en: '7 Forward + Reverse', de: '7 Vorwärtsgänge + Rückwärtsgang', ru: '7 вперёд + задняя' } },
            {
              k: 'fluidService',
              v: {
                en: 'MB 236.15 ATF (~9 L · @ 60,000 km)',
                de: 'MB 236.15 ATF (~9 L · alle 60.000 km)',
                ru: 'MB 236.15 ATF (~9 л · раз в 60 000 км)'
              }
            }
          ],
          note: {
            en: 'Smooth hydraulic torque-converter automatic; keep fluid fresh every 60,000 km.',
            de: 'Sanfte Wandlerautomatik; Ölwechsel alle 60.000 km erhält die Lebensdauer.',
            ru: 'Плавный классический автомат; меняйте масло каждые 60 000 км.'
          }
        },
        clutchDmf: '@clutchTorqueConv',
        driveline: {
          specs: [
            {
              k: 'driveLayout',
              v: { en: 'Rear-Wheel Drive (Longitudinal)', de: 'Heckantrieb (Längsmotor)', ru: 'Задний привод (продольный)' }
            },
            {
              k: 'diffAxles',
              v: {
                en: 'Open Rear Differential · Rear Driveshafts',
                de: 'Offenes Hinterachsdifferenzial',
                ru: 'Открытый задний дифференциал'
              }
            }
          ],
          note: {
            en: 'Classic Mercedes RWD balance with optional 4MATIC on selected European engines.',
            de: 'Klassischer Mercedes-Heckantrieb mit souveräner Traktion und ruhigem Geradeauslauf.',
            ru: 'Классический задний привод Mercedes с отличной устойчивостью.'
          }
        }
      },
      buildQualityRust: {
        rustProtection: {
          specs: [
            {
              k: 'bodyProtection',
              v: {
                en: 'Galvanized Steel + Alu Bonnet/Fenders/Boot',
                de: 'Verzinkter Stahl + Alu-Haube/Kotflügel',
                ru: 'Оцинкованная сталь + алюм. капот и крылья'
              }
            },
            {
              k: 'underbody',
              v: {
                en: 'Full Aero Undertrays (Watch Rear Subframe)',
                de: 'Vollverkleidung (Hinterachsträger prüfen)',
                ru: 'Полная защита днища (осмотреть подрамник)'
              }
            },
            {
              k: 'rustWarranty',
              v: { en: '12 Years (Factory Perforation)', de: '12 Jahre (Werks-Durchrostung)', ru: '12 лет (заводская от коррозии)' }
            }
          ],
          note: {
            en: 'Outer panels resist rust far better than W210/W211; always inspect the rear steel subframe in salted regions.',
            de: 'Außenbleche sind top geschützt; im Winterbetrieb immer den hinteren Achsträger prüfen.',
            ru: 'Внешний кузов намного стойче W210/W211; всегда осматривайте задний подрамник.'
          }
        },
        suspensionWear: '@suspMultiLink'
      },
      electronicsReliability: {
        starterAlternator: '@starterStandard12v',
        electronicsRisk: {
          specs: [
            {
              k: 'elecArch',
              v: { en: 'Mature Executive CAN-Bus', de: 'Ausgereifter Oberklasse-CAN-Bus', ru: 'Проверенная шина CAN' }
            },
            {
              k: 'powerSteering',
              v: {
                en: 'Hydraulic (Pre-FL) / Electric (Facelift)',
                de: 'Hydraulisch (Vor-MoPf) / Elektrisch (MoPf)',
                ru: 'ГУР (дорест.) / ЭУР (рестайлинг)'
              }
            },
            {
              k: 'highRiskModules',
              v: {
                en: 'ELV Steering Lock · Rear Air (T-Model/E500)',
                de: 'ELV-Lenkradschloss · Airmatic (E 500)',
                ru: 'Блокиратор руля ELV · Airmatic (E 500)'
              }
            }
          ],
          note: {
            en: 'Far more reliable electrically than early W211 SBC-brake models.',
            de: 'Elektrisch deutlich robuster als frühe W211 mit SBC-Bremse.',
            ru: 'По электрике заметно надёжнее раннего W211 с блоком SBC.'
          }
        }
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            {
              k: 'damperSetup',
              v: {
                en: 'Direct-Control Adaptive Hydraulic Dampers',
                de: 'Direct-Control mit adaptiver Dämpfung',
                ru: 'Direct Control с адаптивной демпфированием'
              }
            }
          ],
          note: {
            en: 'Classic Mercedes magic-carpet composure over German Autobahn expansion joints.',
            de: 'Klassischer Mercedes-Fahrkomfort auf langen Autobahn-Etappen.',
            ru: 'Фирменная плавность Mercedes на дальних магистралях.'
          }
        },
        highwayNoise: {
          specs: [
            {
              k: 'cabinNoise130',
              v: { en: '~64–65 dB(A) at 130 km/h', de: '~64–65 dB(A) bei 130 km/h', ru: '~64–65 дБ(А) при 130 км/ч' }
            }
          ],
          note: {
            en: 'Among the quietest mid-to-upper executive sedans of its era.',
            de: 'Eine der leisesten Oberklasse-Limousinen ihrer Bauzeit.',
            ru: 'Один из самых тихих седанов бизнес-класса своего времени.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            {
              k: 'dashTrim',
              v: {
                en: 'Soft-Touch Upper Dash · Real Wood / Alu',
                de: 'Soft-Touch-Armaturenbrett · Echtholz / Alu',
                ru: 'Мягкая панель · Натуральное дерево / алюминий'
              }
            }
          ],
          note: {
            en: 'Enduring taxi-proven switchgear and solid door-closing acoustics.',
            de: 'Taxierprobte Schalterhaltbarkeit und sattes Türschließgeräusch.',
            ru: 'Проверенная такси износостойкость кнопок и плотное закрытие дверей.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '11.25 m' },
            { k: 'bodyDimensions', v: '4,879 × 1,854 mm' }
          ],
          note: {
            en: 'Rear-wheel drive allows an impressively tight turning circle for a 4.88 m sedan.',
            de: 'Dank Heckantrieb erstaunlich handlicher Wendekreis für eine 4,88-m-Limousine.',
            ru: 'Задний привод обеспечивает отличный разворот для седана длиной 4,88 м.'
          }
        },
        visibility: {
          specs: [
            {
              k: 'sightlines',
              v: {
                en: 'Upright Pillars · Clear Front Sightlines',
                de: 'Aufrechte Säulen · Klare Übersicht',
                ru: 'Прямые стойки · Хороший обзор'
              }
            }
          ],
          note: {
            en: 'Classic notchback rear deck benefits from Parktronic or optional reversing camera.',
            de: 'Klassisches Stufenheck profitiert von Parktronic oder Rückfahrkamera.',
            ru: 'Классический седан удобнее парковать с парктрониками или камерой.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2009)' },
            {
              k: 'airbagsCount',
              v: { en: '7 Standard Airbags (9 Optional)', de: '7 Airbags Serie (9 optional)', ru: '7 подушек в базе (9 опция)' }
            }
          ],
          note: {
            en: 'Benchmark passive crash structure paired with Attention Assist and Pre-Safe.',
            de: 'Referenz-Sicherheitszelle kombiniert mit Attention Assist und Pre-Safe.',
            ru: 'Эталонный силовой каркас кузова с системами Attention Assist и Pre-Safe.'
          }
        },
        safetyTech: {
          specs: [
            {
              k: 'activeAssists',
              v: {
                en: '✓ ESP · ✓ Pre-Safe · ✓ Attention Assist',
                de: '✓ ESP · ✓ Pre-Safe · ✓ Müdigkeitswarner',
                ru: '✓ ESP · ✓ Pre-Safe · ✓ Контроль усталости'
              }
            }
          ],
          note: {
            en: 'Facelift models added stereo-camera Distronic Plus and Steering Assist.',
            de: 'Ab der Modellpflege optional mit Stereo-Kamera Distronic Plus.',
            ru: 'Рестайлинг получил стереокамеру Distronic Plus и удержание полосы.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,874 mm' }
          ],
          note: {
            en: 'Generous executive rear legroom and supportive long-cushion seating.',
            de: 'Großzügige Beinfreiheit im Fond mit langen Sitzflächen.',
            ru: 'Просторный второй ряд с длинными удобными подушками сидений.'
          }
        },
        isofixEntry: {
          specs: [
            {
              k: 'isofixAccess',
              v: {
                en: '✓ 2× ISOFIX · Wide-Opening Rear Doors',
                de: '✓ 2× ISOFIX · Weit öffnende Fondtüren',
                ru: '✓ 2× ISOFIX · Широкие задние двери'
              }
            }
          ],
          note: {
            en: 'Easy child-seat mounting and upright executive roofline.',
            de: 'Bequeme Kindersitz-Montage und aufrechte Dachlinie.',
            ru: 'Удобная установка детских кресел и высокая линия крыши.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [
            { k: 'bootUpDown', v: '540 L' }
          ],
          note: {
            en: 'Deep rectangular sedan boot; verify whether the optional split-folding rear seat is fitted.',
            de: 'Tiefer, gut nutzbarer 540-L-Kofferraum; auf optionale klappbare Rückbank achten.',
            ru: 'Глубокий багажник 540 л; уточняйте наличие опциональной складной спинки.'
          }
        },
        seatUtility: {
          specs: [
            {
              k: 'foldingMech',
              v: {
                en: 'Fixed Rear Standard · 1/3–2/3 Fold Opt.',
                de: 'Serie starr · 1/3–2/3 umklappbar optional',
                ru: 'Глухая в базе · 1/3–2/3 опционально'
              }
            }
          ],
          note: {
            en: 'Ski-hatch / split-fold backrest is a worthwhile used-car option.',
            de: 'Durchlade / umklappbare Lehne ist beim Gebrauchtwagen ein klares Plus.',
            ru: 'Складная спинка — очень полезная опция при выборе на вторичке.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '555 kg' },
            { k: 'roofLoad', v: '100 kg' }
          ],
          note: {
            en: 'Strong executive payload and 100 kg roof load capacity.',
            de: 'Hohe Zuladung und 100 kg Dachlast für Urlaub und Dachbox.',
            ru: 'Отличная грузоподъёмность и 100 кг нагрузки на крышу.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [
            { k: 'kerbWeight', v: '1,615–1,865 kg' }
          ],
          note: {
            en: 'Rock-solid directional stability tuned for effortless high-speed Autobahn cruising.',
            de: 'Felsenfester Geradeauslauf, abgestimmt auf entspanntes Autobahntempo.',
            ru: 'Непоколебимая стабильность на высоких скоростях на магистралях.'
          }
        },
        tractionDiff: {
          specs: [
            {
              k: 'tractionSys',
              v: {
                en: 'RWD · Open Differential + ESP',
                de: 'Heckantrieb · Offenes Diff + ESP',
                ru: 'Задний привод · Свободный дифф. + ESP'
              }
            }
          ],
          note: {
            en: 'Composed wet grip on quality tyres; optional 4MATIC available for alpine winters.',
            de: 'Sichere Traktion mit guten Reifen; für Alpenwinter optional als 4MATIC.',
            ru: 'Уверенное поведение на хороших шинах; для снежных регионов есть 4MATIC.'
          }
        }
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: '@brakeSetupDiscs4' },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },
    dossierGroups: {
      'exec-petrol': {
        transmissionDriveline: {
          en: {
            headline: 'Proven Torque-Converter Automatics — Flush Every 60,000 km',
            strengths: [
              'No dry dual-clutch jerkiness in city traffic.',
              'Classic 5G/7G-Tronic hydraulic units handle high mileage smoothly.'
            ],
            watchouts: ['Ignore lifetime-fill claims — neglected ATF causes harsh shifts or plate faults.']
          },
          de: {
            headline: 'Bewährte Wandlerautomaten — alle 60.000 km spülen',
            strengths: [
              'Kein Trocken-DSG-Ruckeln im Stadtverkehr.',
              '5G-/7G-Tronic halten bei Pflege sehr hohe Laufleistungen aus.'
            ],
            watchouts: ['Lifetime-Öl ignorieren — veraltetes ATF führt zu harten Schaltungen.']
          },
          ru: {
            headline: 'Надёжные классические автоматы — меняйте масло каждые 60 тыс. км',
            strengths: ['Без рывков сухого робота в пробках.', '5G-/7G-Tronic легко ходят сотни тысяч км при уходе.'],
            watchouts: ['Не верьте в «вечное масло» — старый ATF убивает гидроблок.']
          }
        }
      },
      'exec-v8': {
        transmissionDriveline: {
          en: {
            headline: '7G-Tronic Plus Paired With V8 Authority — Service Early',
            strengths: [
              'Handles 530–600 Nm smoothly without dual-clutch wear.',
              'Effortless cruising revs on German motorways.'
            ],
            watchouts: ['Shorten ATF flush intervals to 50–55,000 km under V8 torque load.']
          },
          de: {
            headline: '7G-Tronic Plus mit V8-Drehmoment — frühzeitig warten',
            strengths: [
              'Verkraftet 530–600 Nm souverän ohne Doppelkuppler-Verschleiß.',
              'Entspannt niedrige Drehzahlen auf der Autobahn.'
            ],
            watchouts: ['Ölwechsel bei V8-Last auf 50–55.000 km verkürzen.']
          },
          ru: {
            headline: '7G-Tronic Plus с тягой V8 — обслуживайте чаще',
            strengths: ['Спокойно переваривает 530–600 Н·м без износа робота.', 'Низкие обороты на высокой скорости.'],
            watchouts: ['Сократите интервал замены масла до 50–55 тыс. км.']
          }
        }
      },
      'exec-diesel': {
        transmissionDriveline: {
          en: {
            headline: 'High-Torque Diesel Automatics (7G & 9G-Tronic)',
            strengths: [
              '9G-Tronic (2014+) cuts highway noise and fuel consumption notably.',
              'Proven pairing with 400–620 Nm OM651/OM642 diesels.'
            ],
            watchouts: ['9G-Tronic uses an integrated filter-pan kit during every 60,000 km service.']
          },
          de: {
            headline: 'Drehmomentstarke Diesel-Automaten (7G & 9G-Tronic)',
            strengths: [
              'Die 9G-Tronic (ab 2014) senkt Drehzahl und Verbrauch spürbar.',
              'Bewährte Kombination mit 400–620 Nm OM651/OM642.'
            ],
            watchouts: ['9G-Tronic benötigt beim 60.000-km-Service eine komplette Ölwanne mit Filter.']
          },
          ru: {
            headline: 'Выносливые дизельные автоматы (7G и 9G-Tronic)',
            strengths: [
              '9G-Tronic (с 2014) заметно снижает обороты и расход на трассе.',
              'Проверенная связка с дизелями 400–620 Н·м.'
            ],
            watchouts: ['На 9G-Tronic при ТО каждые 60 тыс. меняется поддон с фильтром.']
          }
        }
      }
    },
    engines: [
      {
        id: 'e200-cgi',
        engineRef: 'mb-1.8-m271-evo-184',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true },
          {
            id: '5g-tronic',
            estUsedPrice: '€9,600',
            specOverrides: { sprint0100: '8.5 s', topSpeed: '230 km/h', realWorldFuel: '8.0–8.8 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 7,
                badges: {
                  en: ['0–100 km/h: 8.5 s (5G-AT)', '230 km/h Top Speed'],
                  de: ['0–100 km/h: 8,5 s (5G-AT)', '230 km/h Spitze'],
                  ru: ['0–100 км/ч: 8,5 s (5G-AT)', 'Макс. 230 km/h']
                }
              },
              efficiencyFuel: {
                score: 5.2,
                badges: { en: ['8.0–8.8 L/100km (5G-AT)'], de: ['8,0–8,8 L/100km (5G-AT)'], ru: ['8,0–8,8 л/100 км (5G-AT)'] }
              }
            }
          },
          {
            id: '6-mt',
            estUsedPrice: '€9,400',
            specOverrides: { sprint0100: '8.2 s', topSpeed: '232 km/h', realWorldFuel: '7.4–8.2 L/100km' },
            subStatDeltas: {
              efficiencyFuel: {
                score: 5.8,
                badges: { en: ['7.4–8.2 L/100km (6-MT)'], de: ['7,4–8,2 L/100km (6-MT)'], ru: ['7,4–8,2 л/100 км (6-MT)'] }
              }
            }
          }
        ],
        buyerFitGroup: 'petrol-m271',
        dossierGroup: 'exec-petrol',
        isDefault: false,
        fuelType: 'petrol',
        hp: 184,
        shortTitle: 'E 200 CGI (1.8T)',
        fullName: '2009-2013 Mercedes-Benz E 200 CGI (W212)',
        engineBadge: 'E 200 CGI (1.8T) • 184 HP',
        engineSubLabel: {
          en: '1.8L M271 EVO (09/2009–03/2013) • 6-MT / 5G / 7G',
          de: '1.8L M271 EVO (09/2009–03/2013) • 6-Gang / 5G / 7G',
          ru: '1.8L M271 EVO (09/2009–03/2013) • 6-МКПП / 5G / 7G'
        },
        rarityLabel: { en: 'ENTRY TURBO SEDAN', de: 'EINSTIEGS-TURBO', ru: 'БАЗОВЫЙ ТУРБО' },
        originalMsrp: { en: '€39,508 New', de: '39.508 € Neu', ru: '€39 508 новый' },
        estUsedPrice: '€10,200',
        perkLabel: {
          en: '✦ 184 HP Executive Cabin • 540 L Boot • Watch M271 Chain',
          de: '✦ 184 PS Oberklasse • 540 L Kofferraum • M271-Kette prüfen',
          ru: '✦ 184 л.с. бизнес-седан • Багажник 540 л • Цепь M271'
        },
        remarkablePositives: {
          en: [
            'Bank-vault W212 body & galvanized shell',
            'Adequate 270 Nm turbo motorway pull',
            '540 L boot & 1,900 kg braked towing',
            'Whisper-quiet 65 dB Autobahn cabin',
            'Tactile COMAND dial & Euro NCAP 5-star'
          ],
          de: [
            'Tresorartige W212-Karosserie & Verzinkung',
            'Ordentlicher 270-Nm-Turbodurchzug',
            '540 L Kofferraum & 1.900 kg Anhängelast',
            'Flüsterleise 65-dB-Autobahnkabine',
            'Griffiger COMAND-Drehregler & 5 Sterne'
          ],
          ru: [
            'Монолитный оцинкованный кузов W212',
            'Хороший подхват 270 Н·м на трассе',
            'Багажник 540 л и прицеп до 1 900 кг',
            'Тихий салон 65 дБ на автобане',
            'Удобная шайба COMAND и 5 звёзд NCAP'
          ]
        },
        notableNegatives: {
          en: [
            'M271 EVO chain & cam-phaser failure risk',
            'Fuel-in-oil dilution on short commutes',
            'Bulky 4.88 m length in tight garages',
            'High 7.6–8.4 L/100km urban fuel thirst',
            'Pricey Mercedes-spec parts & ATF service'
          ],
          de: [
            'M271-EVO-Steuerketten- & Verstellerrisiko',
            'Ölverdünnung auf Kurzstrecken',
            'Große 4,88 m Länge in engen Parkhäusern',
            'Hoher Stadtverbrauch (7,6–8,4 L/100km)',
            'Teurere Mercedes-Ersatzteile & ATF-Service'
          ],
          ru: [
            'Риск цепи ГРМ и муфт M271 EVO',
            'Бензин в масле при коротких поездках',
            'Крупная длина 4,88 м на парковках',
            'Заметный расход 7,6–8,4 л/100 км',
            'Недёшевые запчасти и сервис АКПП'
          ]
        },
        specOverrides: {
          sprint0100: '8.2 s',
          topSpeed: '232 km/h',
          towingBraked: '1,900 kg',
          realWorldFuel: '7.6–8.4 L/100km',
          tankRange: '59 L · ~730 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.5,
            badges: {
              en: ['Smooth 7G-Tronic Plus', '60,000 km ATF Flush'],
              de: ['Sanfte 7G-Tronic Plus', '60.000 km Ölwechsel'],
              ru: ['Плавная 7G-Tronic Plus', 'Смена масла раз в 60 тыс.']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 7.8,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 8.9,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 8.9,
            badges: {
              en: ['1,900 kg Braked Towing', '555 kg Payload · 100 kg Roof'],
              de: ['1.900 kg Anhängelast', '555 kg Zuladung · 100 kg Dach'],
              ru: ['1 900 кг прицеп', '555 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 7.6,
            badges: {
              en: ['0–100 km/h: 8.2 s', '232 km/h Top Speed'],
              de: ['0–100 km/h: 8,2 s', '232 km/h Spitze'],
              ru: ['0–100 км/ч: 8,2 s', 'Макс. 232 km/h']
            }
          },
          handlingAgility: {
            score: 7.8,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~35.2 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~35,2 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~35,2 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 5.6,
            badges: {
              en: ['7.6–8.4 L/100km', '59 L · ~730 km'],
              de: ['7,6–8,4 L/100km', '59 L · ~730 km'],
              ru: ['7,6–8,4 л/100 км', '59 л · ~730 км']
            }
          },
          taxInsuranceNorm: {
            score: 6.2,
            badges: {
              en: ['Euro 5 · Low CO2 Tax', 'Mid Executive Insurance'],
              de: ['Euro 5 · Moderate Steuer', 'Oberklasse-Versicherung'],
              ru: ['Euro 5 · Умеренный налог', 'Страховка бизнес-класса']
            }
          },
          maintenanceRepairCosts: {
            score: 6.1,
            badges: {
              en: ['Budget M271 Chain Once', 'Premium Brake / Arm Costs'],
              de: ['M271-Kette einplanen', 'Gehobene Teilekosten'],
              ru: ['Закладывать цепь M271', 'Дорогие детали подвески']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: 'Transmission Fluid Flush (5G/7G-Tronic every 60,000 km)',
                    de: 'Getriebeölspülung (5G/7G-Tronic alle 60.000 km)',
                    ru: 'Замена масла в АКПП (5G/7G-Tronic раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€350–€520'
                },
                {
                  item: {
                    en: 'Annual Oil Change (max 15,000 km to curb fuel dilution)',
                    de: 'Jährlicher Ölwechsel (max. 15.000 km gegen Ölverdünnung)',
                    ru: 'Ежегодная замена масла (макс. 15 тыс. км против бензина в масле)'
                  },
                  interval: { en: '15,000 km / 1 yr', de: '15.000 km / 1 J.', ru: '15 тыс. км / 1 г.' },
                  cost: '€180–€260'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'M271 EVO Simplex Timing Chain & Camshaft Adjusters',
                    de: 'M271 EVO Simplex-Steuerkette & Nockenwellenversteller',
                    ru: 'Цепь ГРМ и муфты фазовращателей M271 EVO'
                  },
                  interval: { en: '80–130k km', de: '80–130 Tkm', ru: '80–130 тыс. км' },
                  cost: '€1,600–€2,800'
                },
                {
                  item: {
                    en: 'Rear Subframe Corrosion & ELV Steering Lock Actuator',
                    de: 'Hinterachsträger-Korrosion & ELV-Lenkradschloss',
                    ru: 'Коррозия заднего подрамника и блокиратор руля ELV'
                  },
                  interval: { en: '10+ yrs', de: 'ab 10 J.', ru: '10+ лет' },
                  cost: '€800–€2,400'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8,
            badges: {
              en: ['Low Entry Price Floor', 'Steady Facelift Demand'],
              de: ['Niedriges Preisniveau', 'Stabile Nachfrage'],
              ru: ['Невысокий порог входа', 'Стабильный спрос']
            }
          }
        }
      },
      {
        id: 'e200-m274',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€13,200',
            specOverrides: { sprint0100: '7.9 s', topSpeed: '233 km/h', realWorldFuel: '6.8–7.6 L/100km' },
            subStatDeltas: {
              efficiencyFuel: {
                score: 6.4,
                badges: { en: ['6.8–7.6 L/100km (6-MT)'], de: ['6,8–7,6 L/100km (6-MT)'], ru: ['6,8–7,6 л/100 км (6-MT)'] }
              }
            }
          }
        ],
        buyerFitGroup: 'petrol-m274',
        dossierGroup: 'exec-petrol',
        isDefault: false,
        fuelType: 'petrol',
        hp: 184,
        shortTitle: 'E 200 (2.0T M274)',
        fullName: '2013-2016 Mercedes-Benz E 200 (W212)',
        engineBadge: 'E 200 (2.0T) • 184 HP',
        engineSubLabel: {
          en: '2.0L M274 (04/2013–03/2016) • 6-MT / 7G-Plus',
          de: '2.0L M274 (04/2013–03/2016) • 6-Gang / 7G-Plus',
          ru: '2.0L M274 (04/2013–03/2016) • 6-МКПП / 7G-Plus'
        },
        rarityLabel: { en: 'SMART PETROL PICK', de: 'KLUGER BENZINER-TIPP', ru: 'ЛУЧШИЙ БЕНЗИН' },
        originalMsrp: { en: '€41,948 New', de: '41.948 € Neu', ru: '€41 948 новый' },
        estUsedPrice: '€14,500',
        perkLabel: {
          en: '✦ Upgraded 2.0L M274 • Euro 6 • 300 Nm From 1,200 rpm',
          de: '✦ Moderner 2.0L M274 • Euro 6 • 300 Nm ab 1.200/min',
          ru: '✦ Надёжный 2.0L M274 • Euro 6 • 300 Н·м с 1 200'
        },
        remarkablePositives: {
          en: [
            'Fixes M271 chain weakness with M274 2.0T',
            'Effortless 300 Nm pull from 1,200 rpm',
            '540 L boot & 2,100 kg braked towing',
            'Facelift LED silence & 65 dB refinement',
            'Euro 6 compliance & 7.0–7.8 L/100km'
          ],
          de: [
            'Löst das M271-Kettenproblem per 2.0T-M274',
            'Satter 300-Nm-Schub schon ab 1.200/min',
            '540 L Kofferraum & 2.100 kg Anhängelast',
            'MoPf-Ruhe mit 65 dB auf der Autobahn',
            'Euro 6 & faire 7,0–7,8 L/100km'
          ],
          ru: [
            'Решает проблему цепи M271 новым 2.0T',
            'Ровные 300 Н·м уже с 1 200 об/мин',
            'Багажник 540 л и прицеп до 2 100 кг',
            'Тишина рестайлинга (65 дБ) на трассе',
            'Норма Euro 6 и 7,0–7,8 л/100 км'
          ]
        },
        notableNegatives: {
          en: [
            'Check thermostat/water-pump plastic leaks',
            'Early 2013–15 wrist-pin rattle check',
            'Modest 4-cyl sound under hard load',
            'Large 4.88 m sedan for tight city bays',
            'Facelift command higher used premiums'
          ],
          de: [
            'Thermostat & Wasserpumpe auf Lecks prüfen',
            'Frühe 2013–15 auf Kolbenbolzen achten',
            'Schlichter 4-Zylinder-Klang unter Last',
            'Große 4,88 m Karosserie in Innenstädten',
            'Hohes Preisniveau gepflegter MoPf-Modelle'
          ],
          ru: [
            'Следите за течами термостата и помпы',
            'На ранних 2013–15 проверять звук поршней',
            'Простой звук 4 цилиндров под нагрузкой',
            'Крупные габариты 4,88 м в городе',
            'Высокая цена живых рестайлингов'
          ]
        },
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@chain',
          sprint0100: '7.9 s',
          topSpeed: '233 km/h',
          peakTorque: '300 Nm @ 1,200 rpm',
          passingPunch: { en: 'Elastic 300 Nm From Idle', de: 'Elastische 300 Nm ab Leerlauf', ru: 'Упругие 300 Н·м с низов' },
          towingBraked: '2,100 kg',
          realWorldFuel: '7.0–7.8 L/100km',
          tankRange: '59 L · ~790 km',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.9,
            badges: {
              en: ['Strong M274 2.0T Successor', 'Watch Thermostat & Early Pistons'],
              de: ['Solider M274-2.0T-Nachfolger', 'Thermostat & frühe Kolben prüfen'],
              ru: ['Удачный мотор M274 2.0T', 'Термостат и ранние поршни']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M274 DE20 AL · 1,991 cc' },
                  {
                    k: 'architecture',
                    v: {
                      en: 'Inline-4 Aluminium Turbo · Direct Injection',
                      de: 'Reihenvierzylinder Alu-Turbo · Direkteinspritzung',
                      ru: 'Рядный 4-цил. алюминий турбо · Прямой впрыск'
                    }
                  }
                ],
                note: {
                  en: 'The go-to W212 petrol unit: noticeably tougher timing hardware than M271 EVO with diesel-like 300 Nm low-end torque.',
                  de: 'Der empfehlenswerteste W212-Benziner: deutlich robustere Steuerkette als M271 EVO und dieselartige 300 Nm ab 1.200/min.',
                  ru: 'Оптимальный бензиновый мотор W212: крепче M271 по ГРМ и даёт тягу 300 Н·м с самых низов.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Modern Euro 6 2.0L Turbo — Best Everyday W212 Petrol',
                strengths: [
                  '300 Nm flat torque curve from 1,200 rpm pairs brilliantly with 7G-Tronic Plus.',
                  'Avoids the notorious M271 EVO simplex chain-and-adjuster failure pattern.'
                ],
                watchouts: [
                  'Plastic thermostat housing and water pump seals typically weep past 100k km.',
                  'Early 2013–2015 builds can exhibit mild cold-start wrist-pin ticking.'
                ],
                beforeYouBuy: [
                  'Start cold and listen 60 seconds for crisp metallic ticking from the block.',
                  'Check coolant tank level and scan around the thermostat housing for dried crust.',
                  'Verify clean 15,000 km oil history and smooth 7G-Tronic Plus cold shifts.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Annual oil service (15,000 km max)',
                    cost: '€180–€260',
                    ifIgnored: 'Timing wear & carbon',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: 'Spark plugs & crankcase breather check',
                    cost: '€240–€380',
                    ifIgnored: 'Misfires & oil mist',
                    damageCost: '€700–€1,200'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'Thermostat / water pump replacement',
                    cost: '€550–€950',
                    ifIgnored: 'Coolant leak & overheat',
                    damageCost: '€1,800–€3,000'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: '7G-Tronic Plus fluid & filter flush',
                    cost: '€380–€520',
                    ifIgnored: 'Valve-body harshness',
                    damageCost: '€1,400–€2,400'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'Timing-chain tensioner & front bushes',
                    cost: '€750–€1,250',
                    ifIgnored: 'Rattle / vague steering',
                    damageCost: '€1,800+'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'Turbocharger & injector inspection',
                    cost: '€950–€1,800',
                    ifIgnored: 'Boost loss or lean misfire',
                    damageCost: '€2,600–€4,200'
                  }
                ]
              },
              de: {
                headline: 'Moderner Euro-6-Turbo — bester Alltags-Benziner im W212',
                strengths: [
                  'Flache 300-Nm-Drehmomentkurve ab 1.200/min harmoniert perfekt mit der 7G-Tronic Plus.',
                  'Kein bekanntes M271-EVO-Ketten- und Nockenwellenversteller-Massenproblem.'
                ],
                watchouts: [
                  'Thermostatgehäuse und Wasserpumpe schwitzen häufig ab 100.000 km.',
                  'Frühe Baujahre 2013–2015 gelegentlich auf Kolbenbolzen-Tickern prüfen.'
                ],
                beforeYouBuy: [
                  'Kaltstart 60 Sekunden anhören (frei von hellem Tickern aus dem Block).',
                  'Kühlmittelstand und Thermostatbereich auf weiße/rosa Krusten prüfen.',
                  '15.000-km-Ölwechselhistorie und weiche Schaltvorgänge der 7G-Tronic prüfen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Jährlicher Ölwechsel (max. 15 Tkm)',
                    cost: '180–260 €',
                    ifIgnored: 'Kettenverschleiß & Verkokung',
                    damageCost: '900 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: 'Zündkerzen & Entlüftung prüfen',
                    cost: '240–380 €',
                    ifIgnored: 'Zündaussetzer & Ölnebel',
                    damageCost: '700–1.200 €'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'Thermostat / Wasserpumpe tauschen',
                    cost: '550–950 €',
                    ifIgnored: 'Kühlmittelverlust & Überhitzung',
                    damageCost: '1.800–3.000 €'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: '7G-Tronic-Plus-Ölspülung & Filter',
                    cost: '380–520 €',
                    ifIgnored: 'Schaltruckeln / Ventile',
                    damageCost: '1.400–2.400 €'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Kettenspanner & Querlenker vorn',
                    cost: '750–1.250 €',
                    ifIgnored: 'Rasseln / schwammige Lenkung',
                    damageCost: '1.800 €+'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'Turbolader & Injektoren prüfen',
                    cost: '950–1.800 €',
                    ifIgnored: 'Ladedruckverlust / Aussetzer',
                    damageCost: '2.600–4.200 €'
                  }
                ]
              },
              ru: {
                headline: 'Современный 2.0T Euro 6 — лучший бензин для W212',
                strengths: [
                  'Ровная полка 300 Н·м с 1 200 об/мин отлично сочетается с 7G-Tronic Plus.',
                  'Избавлен от хронической болезни цепи и муфт M271 EVO.'
                ],
                watchouts: [
                  'Пластиковый термостат и помпа могут подтекать после 100 тыс. км.',
                  'На ранних 2013–2015 стоит послушать холодный пуск на стук поршневых пальцев.'
                ],
                beforeYouBuy: [
                  'Послушайте холодный запуск 60 секунд на отсутствие металлического стука.',
                  'Проверьте уровень антифриза и следы подтёков на корпусе термостата.',
                  'Убедитесь в замене масла раз в 15 тыс. км и плавной работе 7G-Tronic Plus.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Замена масла (макс. 15 тыс. км)',
                    cost: '€180–260',
                    ifIgnored: 'Износ цепи и нагар',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: 'Свечи и вентиляция картера',
                    cost: '€240–380',
                    ifIgnored: 'Пропуски зажигания',
                    damageCost: '€700–1 200'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Замена термостата и помпы',
                    cost: '€550–950',
                    ifIgnored: 'Перегрев двигателя',
                    damageCost: '€1 800–3 000'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Замена масла и фильтра 7G-Tronic',
                    cost: '€380–520',
                    ifIgnored: 'Рывки гидроблока',
                    damageCost: '€1 400–2 400'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Натяжитель цепи и передние рычаги',
                    cost: '€750–1 250',
                    ifIgnored: 'Шум цепи и люфты',
                    damageCost: '€1 800+'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Ревизия турбины и форсунок',
                    cost: '€950–1 800',
                    ifIgnored: 'Потеря тяги и детонация',
                    damageCost: '€2 600–4 200'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 7.6,
            badges: {
              en: ['300 Nm @ 1,200 rpm', 'Effortless City & Highway Pull'],
              de: ['300 Nm ab 1.200/min', 'Müheloser Schub ab Leerlauf'],
              ru: ['300 Н·м @ 1 200 об/мин', 'Лёгкий подхват с самых низов']
            }
          },
          transmissionDriveline: {
            score: 8.6,
            badges: {
              en: ['Smooth 7G-Tronic Plus', '60,000 km ATF Flush'],
              de: ['Sanfte 7G-Tronic Plus', '60.000 km Ölwechsel'],
              ru: ['Плавная 7G-Tronic Plus', 'Смена масла раз в 60 тыс.']
            }
          },
          buildQualityRust: {
            score: 8,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 8,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 9,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 9.1,
            badges: {
              en: ['2,100 kg Braked Towing', '560 kg Payload · 100 kg Roof'],
              de: ['2.100 kg Anhängelast', '560 kg Zuladung · 100 kg Dach'],
              ru: ['2 100 кг прицеп', '560 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 7.9,
            badges: {
              en: ['0–100 km/h: 7.9 s', '233 km/h Top Speed'],
              de: ['0–100 km/h: 7,9 s', '233 km/h Spitze'],
              ru: ['0–100 км/ч: 7,9 s', 'Макс. 233 km/h']
            }
          },
          handlingAgility: {
            score: 8,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~35.0 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~35,0 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~35,0 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 6.2,
            badges: {
              en: ['7.0–7.8 L/100km', '59 L · ~790 km'],
              de: ['7,0–7,8 L/100km', '59 L · ~790 km'],
              ru: ['7,0–7,8 л/100 км', '59 л · ~790 км']
            }
          },
          taxInsuranceNorm: {
            score: 6.6,
            badges: {
              en: ['Euro 6 · Future-Proof Tax', 'Balanced Executive Insurance'],
              de: ['Euro 6 · Günstige Steuer', 'Faire Oberklasse-Versicherung'],
              ru: ['Euro 6 · Допуск в эко-зоны', 'Адекватная страховка']
            }
          },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: {
              en: ['Affordable M274 Upkeep', 'Watch Thermostat Seals'],
              de: ['Faire M274-Wartung', 'Thermostat beobachten'],
              ru: ['Адекватный сервис M274', 'Следить за термостатом']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic Plus Automatic Fluid & Filter (every 60,000 km)',
                    de: '7G-Tronic-Plus-Getriebeölspülung inkl. Filter (alle 60.000 km)',
                    ru: 'Замена масла и фильтра в 7G-Tronic Plus (раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€380–€520'
                },
                {
                  item: {
                    en: 'Spark Plugs & Crankcase Breather Check',
                    de: 'Zündkerzen & Kurbelgehäuseentlüftung prüfen',
                    ru: 'Свечи зажигания и проверка вентиляции картера'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€240–€380'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'Thermostat Housing / Water Pump Plastic Seals',
                    de: 'Thermostatgehäuse / Wasserpumpe (Kunststoff-Dichtungen)',
                    ru: 'Корпус термостата и помпа (пластиковые уплотнения)'
                  },
                  interval: { en: '110–160k km', de: '110–160 Tkm', ru: '110–160 тыс. км' },
                  cost: '€550–€950'
                },
                {
                  item: {
                    en: 'Early Camshaft Pulse Wheel Slip / Wrist-Pin Check (2013–15)',
                    de: 'Nockenwellen-Impulsrad & Kolbenbolzen-Prüfung (2013–15)',
                    ru: 'Проверка задающего диска распредвала и поршневых пальцев (2013–15)'
                  },
                  interval: { en: '100–160k km', de: '100–160 Tkm', ru: '100–160 тыс. км' },
                  cost: '€700–€1,800'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.3,
            badges: {
              en: ['High Facelift Desirability', 'Strong Resale Liquidity'],
              de: ['Hohe MoPf-Beliebtheit', 'Sehr gefragter Gebraucht-Benz'],
              ru: ['Высокий спрос на рестайлинг', 'Ликвидность на вторичке']
            }
          }
        }
      },
      {
        id: 'e250-cgi',
        engineRef: 'mb-1.8-m271-evo-204',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true },
          {
            id: '5g-tronic',
            estUsedPrice: '€10,200',
            specOverrides: { sprint0100: '7.8 s', topSpeed: '238 km/h', realWorldFuel: '8.2–9.0 L/100km' },
            subStatDeltas: {
              efficiencyFuel: {
                score: 5,
                badges: { en: ['8.2–9.0 L/100km (5G-AT)'], de: ['8,2–9,0 L/100km (5G-AT)'], ru: ['8,2–9,0 л/100 км (5G-AT)'] }
              }
            }
          }
        ],
        buyerFitGroup: 'petrol-m271',
        dossierGroup: 'exec-petrol',
        isDefault: false,
        fuelType: 'petrol',
        hp: 204,
        shortTitle: 'E 250 CGI (1.8T)',
        fullName: '2009-2013 Mercedes-Benz E 250 CGI (W212)',
        engineBadge: 'E 250 CGI (1.8T) • 204 HP',
        engineSubLabel: {
          en: '1.8L M271 EVO (06/2009–03/2013) • 5G / 7G-Plus',
          de: '1.8L M271 EVO (06/2009–03/2013) • 5G / 7G-Plus',
          ru: '1.8L M271 EVO (06/2009–03/2013) • 5G / 7G-Plus'
        },
        rarityLabel: { en: 'PUNCHY TURBO SEDAN', de: 'FLOTTER TURBO-BENZINER', ru: 'БОДРЫЙ ТУРБО' },
        originalMsrp: { en: '€44,744 New', de: '44.744 € Neu', ru: '€44 744 новый' },
        estUsedPrice: '€10,900',
        perkLabel: {
          en: '✦ 204 HP / 310 Nm • 7.7 s Sprint • Standard Auto',
          de: '✦ 204 PS / 310 Nm • 7,7 s Sprint • Serie Automatik',
          ru: '✦ 204 л.с. / 310 Н·м • 7,7 с до 100 • Штатный автомат'
        },
        remarkablePositives: {
          en: [
            'Solid W212 shell & standard torque auto',
            'Strong 310 Nm mid-range & 7.7 s sprint',
            '540 L boot & 1,900 kg braked towing',
            'Quiet 65 dB cruiser with Euro NCAP 5-star',
            'Affordable used entry vs. V6 petrols'
          ],
          de: [
            'Solide W212-Karosserie & Serien-Automatik',
            'Kräftige 310 Nm & 7,7 s auf 100 km/h',
            '540 L Kofferraum & 1.900 kg Anhängelast',
            'Ruhiger 65-dB-Gleiter mit 5 NCAP-Sternen',
            'Günstiger Einstieg unterhalb der V6-Benziner'
          ],
          ru: [
            'Крепкий кузов W212 и классический автомат',
            'Уверенные 310 Н·м и 7,7 с до 100 км/ч',
            'Багажник 540 л и прицеп до 1 900 кг',
            'Тихий крейсер 65 дБ и 5 звёзд NCAP',
            'Доступная цена по сравнению с V6'
          ]
        },
        notableNegatives: {
          en: [
            'High-output M271 EVO chain & adjuster risk',
            'Higher thermal stress & fuel dilution',
            '4-cylinder buzz above 4,500 rpm',
            '7.8–8.6 L/100km mixed fuel thirst',
            'Expensive cam-gear repair if neglected'
          ],
          de: [
            'M271-EVO-Ketten- & Verstellerrisiko',
            'Höhere Thermik & Ölverdünnung im Alltag',
            '4-Zylinder-Klang ab 4.500/min',
            '7,8–8,6 L/100km Praxisverbrauch',
            'Teure Nockenwellenreparatur bei Vernachlässigung'
          ],
          ru: [
            'Риск цепи ГРМ и муфт M271 EVO',
            'Высокая теплонагрузка и бензин в масле',
            'Жёсткий звук 4 цилиндров на верхах',
            'Расход 7,8–8,6 л/100 км в смешанном цикле',
            'Дорогой ремонт фазовращателей'
          ]
        },
        specOverrides: {
          sprint0100: '7.7 s',
          topSpeed: '240 km/h',
          towingBraked: '1,900 kg',
          realWorldFuel: '7.8–8.6 L/100km',
          tankRange: '59 L · ~715 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.5,
            badges: {
              en: ['Smooth 7G-Tronic Plus', '60,000 km ATF Flush'],
              de: ['Sanfte 7G-Tronic Plus', '60.000 km Ölwechsel'],
              ru: ['Плавная 7G-Tronic Plus', 'Смена масла раз в 60 тыс.']
            }
          },
          buildQualityRust: {
            score: 7.8,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 7.8,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 8.9,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 8.9,
            badges: {
              en: ['1,900 kg Braked Towing', '550 kg Payload · 100 kg Roof'],
              de: ['1.900 kg Anhängelast', '550 kg Zuladung · 100 kg Dach'],
              ru: ['1 900 кг прицеп', '550 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 8.1,
            badges: {
              en: ['0–100 km/h: 7.7 s', '240 km/h Top Speed'],
              de: ['0–100 km/h: 7,7 s', '240 km/h Spitze'],
              ru: ['0–100 км/ч: 7,7 s', 'Макс. 240 km/h']
            }
          },
          handlingAgility: {
            score: 7.9,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~35.0 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~35,0 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~35,0 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 5.4,
            badges: {
              en: ['7.8–8.6 L/100km', '59 L · ~715 km'],
              de: ['7,8–8,6 L/100km', '59 L · ~715 km'],
              ru: ['7,8–8,6 л/100 км', '59 л · ~715 км']
            }
          },
          taxInsuranceNorm: {
            score: 6,
            badges: {
              en: ['Euro 5 · Moderate Tax', 'Mid Executive Insurance'],
              de: ['Euro 5 · Moderate Steuer', 'Oberklasse-Versicherung'],
              ru: ['Euro 5 · Умеренный налог', 'Страховка бизнес-класса']
            }
          },
          maintenanceRepairCosts: {
            score: 6.1,
            badges: {
              en: ['Budget M271 Chain Once', 'Watch Turbo Oil History'],
              de: ['M271-Kette einplanen', 'Turbo-Ölhistorie prüfen'],
              ru: ['Закладывать цепь M271', 'Контролировать масло турбины']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: 'Transmission Fluid Flush (5G/7G-Tronic every 60,000 km)',
                    de: 'Getriebeölspülung (5G/7G-Tronic alle 60.000 km)',
                    ru: 'Замена масла в АКПП (5G/7G-Tronic раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€350–€520'
                },
                {
                  item: {
                    en: 'Annual Oil Change (max 15,000 km to curb fuel dilution)',
                    de: 'Jährlicher Ölwechsel (max. 15.000 km gegen Ölverdünnung)',
                    ru: 'Ежегодная замена масла (макс. 15 тыс. км против бензина в масле)'
                  },
                  interval: { en: '15,000 km / 1 yr', de: '15.000 km / 1 J.', ru: '15 тыс. км / 1 г.' },
                  cost: '€180–€260'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'M271 EVO Simplex Timing Chain & Camshaft Adjusters',
                    de: 'M271 EVO Simplex-Steuerkette & Nockenwellenversteller',
                    ru: 'Цепь ГРМ и муфты фазовращателей M271 EVO'
                  },
                  interval: { en: '80–130k km', de: '80–130 Tkm', ru: '80–130 тыс. км' },
                  cost: '€1,600–€2,800'
                },
                {
                  item: {
                    en: 'Rear Subframe Corrosion & ELV Steering Lock Actuator',
                    de: 'Hinterachsträger-Korrosion & ELV-Lenkradschloss',
                    ru: 'Коррозия заднего подрамника и блокиратор руля ELV'
                  },
                  interval: { en: '10+ yrs', de: 'ab 10 J.', ru: '10+ лет' },
                  cost: '€800–€2,400'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8,
            badges: {
              en: ['Fair Used Price Floor', 'Moderate Buyer Demand'],
              de: ['Faires Preisniveau', 'Solide Nachfrage'],
              ru: ['Доступный вторичный рынок', 'Умеренный спрос']
            }
          }
        }
      },
      {
        id: 'e250-m274',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true }
        ],
        buyerFitGroup: 'petrol-m274',
        dossierGroup: 'exec-petrol',
        isDefault: false,
        fuelType: 'petrol',
        hp: 211,
        shortTitle: 'E 250 (2.0T M274)',
        fullName: '2013-2016 Mercedes-Benz E 250 (W212)',
        engineBadge: 'E 250 (2.0T) • 211 HP',
        engineSubLabel: {
          en: '2.0L M274 (04/2013–03/2016) • 7G-Tronic Plus',
          de: '2.0L M274 (04/2013–03/2016) • 7G-Tronic Plus',
          ru: '2.0L M274 (04/2013–03/2016) • 7G-Tronic Plus'
        },
        rarityLabel: { en: 'SWEET-SPOT PETROL', de: 'IDEALER BENZINER', ru: 'ОПТИМАЛЬНЫЙ БЕНЗИН' },
        originalMsrp: { en: '€46,469 New', de: '46.469 € Neu', ru: '€46 469 новый' },
        estUsedPrice: '€15,900',
        perkLabel: {
          en: '✦ 211 HP / 350 Nm • 7.4 s Sprint • Euro 6 M274',
          de: '✦ 211 PS / 350 Nm • 7,4 s Sprint • Euro 6 M274',
          ru: '✦ 211 л.с. / 350 Н·м • 7,4 с до 100 • Euro 6 M274'
        },
        remarkablePositives: {
          en: [
            'Modern M274 fixes M271 chain weaknesses',
            'Effortless 350 Nm pull & 7.4 s sprint',
            '540 L boot & 2,100 kg braked towing',
            'Quiet 65 dB Facelift executive refinement',
            'Euro 6 compliance & 7.2–8.0 L/100km'
          ],
          de: [
            'Moderner M274 löst M271-Kettenprobleme',
            'Kräftige 350 Nm & 7,4 s auf 100 km/h',
            '540 L Kofferraum & 2.100 kg Anhängelast',
            'Ruhiger 65-dB-MoPf-Oberklassekomfort',
            'Euro 6 & faire 7,2–8,0 L/100km'
          ],
          ru: [
            'Надёжный M274 без болезней цепи M271',
            'Мощные 350 Н·м и 7,4 с до 100 км/ч',
            'Багажник 540 л и прицеп до 2 100 кг',
            'Тихий комфорт рестайлинга (65 дБ)',
            'Euro 6 и умеренные 7,2–8,0 л/100 км'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic thermostat/pump seals age past 100k',
            'Check early 2013–15 builds for piston tick',
            '4-cylinder tone lacks V6 silkiness',
            'Wide 4.88 m footprint in tight cities',
            'Strong Facelift resale keeps price higher'
          ],
          de: [
            'Thermostat & Pumpe altern ab 100 Tkm',
            'Frühe 2013–15 auf Kolbenbolzen prüfen',
            'Kein seidiger V6-Klang unter Volllast',
            'Große 4,88 m Karosserie im Stadtverkehr',
            'Hoher Wiederverkaufspreis guter MoPf-Autos'
          ],
          ru: [
            'Термостат и помпа требуют контроля к 100 тыс.',
            'Ранние 2013–15 проверять на стук поршней',
            'Нет бархатистого звука V6 под нагрузкой',
            'Крупные габариты 4,88 м в городе',
            'Высокая цена ухоженных рестайлингов'
          ]
        },
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@chain',
          sprint0100: '7.4 s',
          topSpeed: '243 km/h',
          peakTorque: '350 Nm @ 1,200 rpm',
          passingPunch: { en: 'Strong 350 Nm Turbo Surge', de: 'Kräftiger 350-Nm-Turboschub', ru: 'Мощный подхват 350 Н·м' },
          towingBraked: '2,100 kg',
          realWorldFuel: '7.2–8.0 L/100km',
          tankRange: '59 L · ~775 km',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.8,
            badges: {
              en: ['Refined 211 HP M274 2.0T', 'Check Thermostat & Early Pistons'],
              de: ['Starker 211-PS-M274', 'Thermostat & frühe Kolben prüfen'],
              ru: ['Удачный M274 на 211 л.с.', 'Термостат и ранние поршни']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M274 DE20 AL (211 HP) · 1,991 cc' },
                  {
                    k: 'architecture',
                    v: {
                      en: 'Inline-4 Aluminium Turbo · 350 Nm DI',
                      de: 'Reihenvierzylinder Alu-Turbo · 350 Nm DI',
                      ru: 'Рядный 4-цил. алюминий турбо · 350 Н·м DI'
                    }
                  }
                ],
                note: {
                  en: 'Near-V6 350 Nm punch with 4-cylinder running costs; the sweet spot for petrol buyers skipping V6 fuel bills.',
                  de: 'Fast V6-Durchzug (350 Nm) bei 4-Zylinder-Kosten — der goldene Mittelweg unter den W212-Benzinern.',
                  ru: 'Тяга почти как у V6 (350 Н·м) при расходах 4 цилиндров — идеальный баланс бензина.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: '350 Nm Sweet-Spot Petrol — Fast, Clean & Euro 6',
                strengths: [
                  '350 Nm from 1,200 rpm outperforms older naturally aspirated V6s in daily overtaking.',
                  'Euro 6 rating and clean 7G-Tronic Plus shifts give effortless Autobahn cruising.'
                ],
                watchouts: [
                  'Water pump and thermostat plastics weep with age and heat cycles.',
                  'Early 2013–2015 builds warrant a cold-start check for mild wrist-pin noise.'
                ],
                beforeYouBuy: [
                  'Verify cold-start idle is dead quiet without metallic block ticking.',
                  'Check thermostat/water-pump housing for dried pink coolant crust.',
                  'Confirm 15,000 km oil changes and 60,000 km 7G-Tronic Plus fluid service.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Annual oil service (15,000 km max)',
                    cost: '€180–€260',
                    ifIgnored: 'Timing wear & varnish',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: 'Spark plugs & breather valve check',
                    cost: '€240–€380',
                    ifIgnored: 'Misfires & oil mist',
                    damageCost: '€700–€1,200'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'Thermostat / water pump replacement',
                    cost: '€550–€950',
                    ifIgnored: 'Coolant leak & overheat',
                    damageCost: '€1,800–€3,000'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: '7G-Tronic Plus fluid & filter flush',
                    cost: '€380–€520',
                    ifIgnored: 'Valve-body harshness',
                    damageCost: '€1,400–€2,400'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'Timing tensioner & front suspension arms',
                    cost: '€800–€1,300',
                    ifIgnored: 'Chain noise / play',
                    damageCost: '€1,900+'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'Turbocharger & injector service',
                    cost: '€950–€1,850',
                    ifIgnored: 'Boost loss or misfires',
                    damageCost: '€2,600–€4,200'
                  }
                ]
              },
              de: {
                headline: '350-Nm-Benzin-Sweet-Spot — flott, ruhig & Euro 6',
                strengths: [
                  '350 Nm ab 1.200/min schlagen ältere Saug-V6 im Alltag beim Überholen.',
                  'Euro 6 und sanfte 7G-Tronic Plus sorgen für entspannte Langstrecken.'
                ],
                watchouts: [
                  'Wasserpumpe und Thermostatgehäuse werden über die Jahre spröde.',
                  'Frühe 2013–2015er beim Kaltstart auf Kolbenbolzengeräusche achten.'
                ],
                beforeYouBuy: [
                  'Kaltstart auf ruhigen Lauf ohne Tickern prüfen.',
                  'Bereich um Wasserpumpe/Thermostat auf Kühlmittelspuren prüfen.',
                  '15-Tkm-Ölwechsel und 60-Tkm-Getriebeölservice belegen lassen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Jährlicher Ölwechsel (max. 15 Tkm)',
                    cost: '180–260 €',
                    ifIgnored: 'Kettenverschleiß & Ablagerungen',
                    damageCost: '900 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: 'Zündkerzen & Entlüftungsventil',
                    cost: '240–380 €',
                    ifIgnored: 'Aussetzer & Ölverbrauch',
                    damageCost: '700–1.200 €'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'Thermostat / Wasserpumpe tauschen',
                    cost: '550–950 €',
                    ifIgnored: 'Kühlmittelverlust & Überhitzung',
                    damageCost: '1.800–3.000 €'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: '7G-Tronic-Plus-Ölspülung & Filter',
                    cost: '380–520 €',
                    ifIgnored: 'Schaltruckeln / Ventile',
                    damageCost: '1.400–2.400 €'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Kettenspanner & Querlenker vorn',
                    cost: '800–1.300 €',
                    ifIgnored: 'Rasseln / Spiel im Fahrwerk',
                    damageCost: '1.900 €+'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'Turbolader & Injektoren prüfen',
                    cost: '950–1.850 €',
                    ifIgnored: 'Ladedruckverlust / Aussetzer',
                    damageCost: '2.600–4.200 €'
                  }
                ]
              },
              ru: {
                headline: 'Идеальный бензин на 350 Н·м — быстрый и Euro 6',
                strengths: [
                  '350 Н·м с 1 200 об/мин обгоняют старые атмосферные V6 на трассе.',
                  'Норма Euro 6 и плавная 7G-Tronic Plus для дальних поездок.'
                ],
                watchouts: [
                  'Пластиковые элементы помпы и термостата стареют от температур.',
                  'Ранние 2013–2015 проверять на холодную на звук поршневых пальцев.'
                ],
                beforeYouBuy: [
                  'Проверьте тихий холодный запуск без металлического стука.',
                  'Осмотрите корпус помпы и термостата на подтёки антифриза.',
                  'Убедитесь в своевременном обслуживании мотора и 7G-Tronic Plus.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Замена масла (макс. 15 тыс. км)',
                    cost: '€180–260',
                    ifIgnored: 'Износ цепи и нагар',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: 'Свечи и клапан вентиляции',
                    cost: '€240–380',
                    ifIgnored: 'Пропуски зажигания',
                    damageCost: '€700–1 200'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Замена термостата и помпы',
                    cost: '€550–950',
                    ifIgnored: 'Перегрев двигателя',
                    damageCost: '€1 800–3 000'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Замена масла и фильтра 7G-Tronic',
                    cost: '€380–520',
                    ifIgnored: 'Рывки гидроблока',
                    damageCost: '€1 400–2 400'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Натяжитель цепи и передние рычаги',
                    cost: '€800–1 300',
                    ifIgnored: 'Шум цепи и люфты',
                    damageCost: '€1 900+'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Ревизия турбины и форсунок',
                    cost: '€950–1 850',
                    ifIgnored: 'Потеря тяги и ошибки',
                    damageCost: '€2 600–4 200'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 8.4,
            badges: {
              en: ['350 Nm @ 1,200 rpm', 'Near-V6 In-Gear Punch'],
              de: ['350 Nm ab 1.200/min', 'Durchzug fast wie ein V6'],
              ru: ['350 Н·м @ 1 200 об/мин', 'Тяга на уровне V6']
            }
          },
          transmissionDriveline: {
            score: 8.6,
            badges: {
              en: ['Smooth 7G-Tronic Plus', '60,000 km ATF Flush'],
              de: ['Sanfte 7G-Tronic Plus', '60.000 km Ölwechsel'],
              ru: ['Плавная 7G-Tronic Plus', 'Смена масла раз в 60 тыс.']
            }
          },
          buildQualityRust: {
            score: 8,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 8,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 9,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 9.1,
            badges: {
              en: ['2,100 kg Braked Towing', '560 kg Payload · 100 kg Roof'],
              de: ['2.100 kg Anhängelast', '560 kg Zuladung · 100 kg Dach'],
              ru: ['2 100 кг прицеп', '560 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 8.3,
            badges: {
              en: ['0–100 km/h: 7.4 s', '243 km/h Top Speed'],
              de: ['0–100 km/h: 7,4 s', '243 km/h Spitze'],
              ru: ['0–100 км/ч: 7,4 s', 'Макс. 243 km/h']
            }
          },
          handlingAgility: {
            score: 8,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~34.8 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~34,8 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~34,8 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 6,
            badges: {
              en: ['7.2–8.0 L/100km', '59 L · ~775 km'],
              de: ['7,2–8,0 L/100km', '59 L · ~775 km'],
              ru: ['7,2–8,0 л/100 км', '59 л · ~775 км']
            }
          },
          taxInsuranceNorm: {
            score: 6.4,
            badges: {
              en: ['Euro 6 · Fair CO2 Tax', 'Mid Executive Insurance'],
              de: ['Euro 6 · Faire Steuer', 'Oberklasse-Versicherung'],
              ru: ['Euro 6 · Допуск в города', 'Адекватная страховка']
            }
          },
          maintenanceRepairCosts: {
            score: 7.5,
            badges: {
              en: ['Reasonable 4-Cyl Service', 'Watch Thermostat Seals'],
              de: ['Faire 4-Zyl.-Wartung', 'Thermostat beobachten'],
              ru: ['Адекватное ТО 4 цил.', 'Следить за термостатом']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic Plus Automatic Fluid & Filter (every 60,000 km)',
                    de: '7G-Tronic-Plus-Getriebeölspülung inkl. Filter (alle 60.000 km)',
                    ru: 'Замена масла и фильтра в 7G-Tronic Plus (раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€380–€520'
                },
                {
                  item: {
                    en: 'Spark Plugs & Crankcase Breather Check',
                    de: 'Zündkerzen & Kurbelgehäuseentlüftung prüfen',
                    ru: 'Свечи зажигания и проверка вентиляции картера'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€240–€380'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'Thermostat Housing / Water Pump Plastic Seals',
                    de: 'Thermostatgehäuse / Wasserpumpe (Kunststoff-Dichtungen)',
                    ru: 'Корпус термостата и помпа (пластиковые уплотнения)'
                  },
                  interval: { en: '110–160k km', de: '110–160 Tkm', ru: '110–160 тыс. км' },
                  cost: '€550–€950'
                },
                {
                  item: {
                    en: 'Early Camshaft Pulse Wheel Slip / Wrist-Pin Check (2013–15)',
                    de: 'Nockenwellen-Impulsrad & Kolbenbolzen-Prüfung (2013–15)',
                    ru: 'Проверка задающего диска распредвала и поршневых пальцев (2013–15)'
                  },
                  interval: { en: '100–160k km', de: '100–160 Tkm', ru: '100–160 тыс. км' },
                  cost: '€700–€1,800'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.3,
            badges: {
              en: ['Strong Facelift Demand', 'High Petrol Liquidity'],
              de: ['Hohe MoPf-Nachfrage', 'Sehr gefragter Benziner'],
              ru: ['Высокий спрос на рестайлинг', 'Ликвидный бензин']
            }
          }
        }
      },
      {
        id: 'e300-m276',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true }
        ],
        buyerFitGroup: 'petrol-v6',
        dossierGroup: 'exec-petrol',
        isDefault: false,
        fuelType: 'petrol',
        hp: 252,
        shortTitle: 'E 300 V6 (3.5L)',
        fullName: '2011-2014 Mercedes-Benz E 300 V6 (W212)',
        engineBadge: 'E 300 V6 (3.5L) • 252 HP',
        engineSubLabel: {
          en: '3.5L V6 M276 (07/2011–12/2014) • 7G-Tronic Plus',
          de: '3.5L V6 M276 (07/2011–12/2014) • 7G-Tronic Plus',
          ru: '3.5L V6 M276 (07/2011–12/2014) • 7G-Tronic Plus'
        },
        rarityLabel: { en: 'RELIABILITY CHAMPION V6', de: 'DAUERLÄUFER-V6', ru: 'ЧЕМПИОН НАДЁЖНОСТИ V6' },
        originalMsrp: { en: '€50,516 New', de: '50.516 € Neu', ru: '€50 516 новый' },
        estUsedPrice: '€15,400',
        perkLabel: {
          en: '✦ Detuned 3.5L M276 V6 • Zero Turbo • Silky 252 HP',
          de: '✦ Gedrosselter 3.5L M276 V6 • Ohne Turbo • Seidige 252 PS',
          ru: '✦ Дефорсированный 3.5L M276 V6 • Без турбин • 252 л.с.'
        },
        remarkablePositives: {
          en: [
            'Understressed naturally aspirated M276 V6',
            'Linear 340 Nm delivery & 7.1 s sprint',
            '540 L boot & 2,100 kg braked towing',
            'Ultra-refined 64 dB V6 Autobahn serenity',
            'Zero turbocharger or DPF repair bills'
          ],
          de: [
            'Hochrobuster Saug-V6 M276 ohne Turbo',
            'Seidige 340 Nm & 7,1 s auf 100 km/h',
            '540 L Kofferraum & 2.100 kg Anhängelast',
            'Flüsterleise 64-dB-V6-Autobahnruhe',
            'Keine Turbo- oder DPF-Folgekosten'
          ],
          ru: [
            'Ненагруженный атмосферный V6 M276',
            'Плавные 340 Н·м и 7,1 с до 100 км/ч',
            'Багажник 540 л и прицеп до 2 100 кг',
            'Тишина V6 (64 дБ) на автобане',
            'Нет затрат на турбины и DPF'
          ]
        },
        notableNegatives: {
          en: [
            'Check early M276 tensioner check-valves',
            'Higher 3.5L road tax & insurance tier',
            '8.2–9.0 L/100km V6 petrol consumption',
            'Heavy front end feels less nimble in cities',
            'Rare on German used market vs. diesels'
          ],
          de: [
            'Frühe M276-Spanner-Ventile prüfen',
            'Höhere 3.5L-Steuer & Versicherung',
            '8,2–9,0 L/100km V6-Verbrauch',
            'Schwere Front in engen Kurven spürbar',
            'Seltener als Diesel auf dem Markt'
          ],
          ru: [
            'Проверить клапаны натяжителей ранних M276',
            'Выше налог и страховка за 3,5 л',
            'Расход V6: 8,2–9,0 л/100 км',
            'Тяжёлый передок в тесных поворотах',
            'Реже дизелей на вторичном рынке'
          ]
        },
        specOverrides: {
          forcedInduction: '@na',
          injection: '@direct',
          timingDrive: '@chain',
          sprint0100: '7.1 s',
          topSpeed: '250 km/h',
          peakTorque: '340 Nm @ 3,500 rpm',
          passingPunch: { en: 'Silky Linear V6 Pull', de: 'Seidiger linearer V6-Schub', ru: 'Бархатистая линейная тяга V6' },
          towingBraked: '2,100 kg',
          realWorldFuel: '8.2–9.0 L/100km',
          tankRange: '59 L · ~685 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 9.4,
            badges: {
              en: ['Detuned 3.5L M276 V6', 'No Turbo · High Longevity'],
              de: ['Gedrosselter 3.5L M276 V6', 'Ohne Turbo · Sehr langlebig'],
              ru: ['Дефорсированный V6 M276', 'Без турбин · Огромный ресурс']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M276 DE35 (252 HP) · 3,498 cc V6' },
                  {
                    k: 'architecture',
                    v: {
                      en: '60° V6 Aluminium · Naturally Aspirated DI',
                      de: '60°-V6 Alu-Saugmotor · Direkteinspritzung',
                      ru: 'V6 60° алюминий · Атмосферный прямой впрыск'
                    }
                  }
                ],
                note: {
                  en: 'Mechanically identical to the 306 HP E 350 V6 — running in relaxed detuned guise, it is arguably the most durable petrol W212 ever built.',
                  de: 'Mechanisch identisch zum 306-PS-E-350 — durch die Drosselung auf 252 PS wohl der langlebigste W212-Benziner überhaupt.',
                  ru: 'Механически идентичен E 350 (306 л.с.) — в дефорсированном виде это самый ресурсный бензиновый W212.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Understressed 3.5L V6 — Peak W212 Petrol Durability',
                strengths: [
                  'No turbochargers, no intercoolers, and lower combustion stress than the 306 HP tune.',
                  '60° V6 block delivers effortless refinement and easy 300,000+ km potential.'
                ],
                watchouts: [
                  'Early 2011–2012 builds can rattle for 2 seconds on cold start if check valves are not updated.',
                  'Slightly higher 3.5-litre tax and 8.6 L/100km mixed consumption.'
                ],
                beforeYouBuy: [
                  'Insist on a stone-cold start to confirm zero 2-second timing-chain rattle.',
                  'Inspect oil-filter housing and front timing covers for minor weeping.',
                  'Check 7G-Tronic Plus 60,000 km fluid-change invoices.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Annual oil service (15,000 km max)',
                    cost: '€200–€290',
                    ifIgnored: 'Tensioner wear',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: '6× spark plugs & auxiliary belt',
                    cost: '€320–€520',
                    ifIgnored: 'Misfires / belt chirp',
                    damageCost: '€800+'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'Updated tensioner check valves (if early)',
                    cost: '€650–€1,200',
                    ifIgnored: 'Cold-start chain slap',
                    damageCost: '€2,400+'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: '7G-Tronic Plus fluid & filter flush',
                    cost: '€380–€520',
                    ifIgnored: 'Harsh downshifts',
                    damageCost: '€1,500–€2,500'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'Front/rear multi-link bushes & dampers',
                    cost: '€850–€1,450',
                    ifIgnored: 'Unsettled highway ride',
                    damageCost: '€1,900+'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'Engine mounts & coolant thermostat',
                    cost: '€700–€1,250',
                    ifIgnored: 'Idle vibration / leak',
                    damageCost: '€1,800+'
                  }
                ]
              },
              de: {
                headline: 'Unkaputtbarer 3.5L-Saug-V6 — Top-Benziner-Haltbarkeit',
                strengths: [
                  'Ohne Turbolader und mit geringerer Belastung als im 306-PS-E-350.',
                  '60°-V6 läuft seidenweich und erreicht spielend 300.000+ km.'
                ],
                watchouts: [
                  'Frühe 2011–2012er können 2 Sekunden beim Kaltstart rasseln (Rückschlagventile).',
                  'Etwas höhere 3,5-Liter-Steuer und ca. 8,6 L/100km Praxisverbrauch.'
                ],
                beforeYouBuy: [
                  'Unbedingt eiskalten Start anhören (kein 2-Sekunden-Kettenrasseln).',
                  'Ölfiltergehäuse und Stirndeckel auf Ölfeuchte prüfen.',
                  '7G-Tronic-Plus-Ölwechsel alle 60.000 km prüfen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Jährlicher Ölwechsel (max. 15 Tkm)',
                    cost: '200–290 €',
                    ifIgnored: 'Spanner-Verschleiß',
                    damageCost: '900 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: '6× Zündkerzen & Keilrippenriemen',
                    cost: '320–520 €',
                    ifIgnored: 'Aussetzer / Riemengeräusch',
                    damageCost: '800 €+'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'Spanner-Rückschlagventile (falls früh)',
                    cost: '650–1.200 €',
                    ifIgnored: 'Kaltstart-Rasseln',
                    damageCost: '2.400 €+'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: '7G-Tronic-Plus-Ölspülung & Filter',
                    cost: '380–520 €',
                    ifIgnored: 'Ruckartige Schaltvorgänge',
                    damageCost: '1.500–2.500 €'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Mehrlenker-Buchsen & Stoßdämpfer',
                    cost: '850–1.450 €',
                    ifIgnored: 'Unruhiges Fahrverhalten',
                    damageCost: '1.900 €+'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'Motorlager & Kühlmittelthermostat',
                    cost: '700–1.250 €',
                    ifIgnored: 'Vibrationen / Leck',
                    damageCost: '1.800 €+'
                  }
                ]
              },
              ru: {
                headline: 'Вечный атмосферник 3.5 V6 — эталон ресурса W212',
                strengths: [
                  'Без турбин и с меньшей нагрузкой, чем в версии на 306 л.с.',
                  'Блок V6 60° работает мягко и легко ходит 300 000+ км.'
                ],
                watchouts: [
                  'Ранние 2011–2012 могут греметь 2 секунды при пуске без обновлённых клапанов.',
                  'Выше налог за 3,5 литра и средний расход около 8,6 л/100 км.'
                ],
                beforeYouBuy: [
                  'Обязательно проверьте абсолютно холодный запуск без грохота цепи.',
                  'Осмотрите корпус маслофильтра и передние крышки на запотевания.',
                  'Проверьте историю замены масла в АКПП 7G-Tronic Plus.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Замена масла (макс. 15 тыс. км)',
                    cost: '€200–290',
                    ifIgnored: 'Износ натяжителей',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: '6 свечей и приводной ремень',
                    cost: '€320–520',
                    ifIgnored: 'Пропуски зажигания',
                    damageCost: '€800+'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Клапаны натяжителей (на ранних)',
                    cost: '€650–1 200',
                    ifIgnored: 'Стук цепи при пуске',
                    damageCost: '€2 400+'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Замена масла 7G-Tronic Plus',
                    cost: '€380–520',
                    ifIgnored: 'Рывки при переключениях',
                    damageCost: '€1 500–2 500'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Сайлентблоки и амортизаторы',
                    cost: '€850–1 450',
                    ifIgnored: 'Раскачка на трассе',
                    damageCost: '€1 900+'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Опоры двигателя и термостат',
                    cost: '€700–1 250',
                    ifIgnored: 'Вибрация / утечка ОЖ',
                    damageCost: '€1 800+'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 7.6,
            badges: {
              en: ['340 Nm Smooth V6', 'Effortless Linear Overtaking'],
              de: ['340 Nm seidiger V6', 'Linearer, ruhiger Überholschub'],
              ru: ['340 Н·м плавный V6', 'Ровный уверенный обгон']
            }
          },
          transmissionDriveline: {
            score: 8.7,
            badges: {
              en: ['Silky 7G-Tronic Plus', '60,000 km ATF Flush'],
              de: ['Seidige 7G-Tronic Plus', '60.000 km Ölwechsel'],
              ru: ['Плавная 7G-Tronic Plus', 'Смена масла раз в 60 тыс.']
            }
          },
          buildQualityRust: {
            score: 8,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 8.1,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 9.1,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 9.1,
            badges: {
              en: ['2,100 kg Braked Towing', '555 kg Payload · 100 kg Roof'],
              de: ['2.100 kg Anhängelast', '555 kg Zuladung · 100 kg Dach'],
              ru: ['2 100 кг прицеп', '555 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 8.6,
            badges: {
              en: ['0–100 km/h: 7.1 s', '250 km/h Top Speed'],
              de: ['0–100 km/h: 7,1 s', '250 km/h Spitze'],
              ru: ['0–100 км/ч: 7,1 s', 'Макс. 250 km/h']
            }
          },
          handlingAgility: {
            score: 7.9,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~34.8 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~34,8 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~34,8 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 5,
            badges: {
              en: ['8.2–9.0 L/100km', '59 L · ~685 km'],
              de: ['8,2–9,0 L/100km', '59 L · ~685 km'],
              ru: ['8,2–9,0 л/100 км', '59 л · ~685 км']
            }
          },
          taxInsuranceNorm: {
            score: 5.2,
            badges: {
              en: ['3.5L Displacement Tax', 'Upper Executive Insurance'],
              de: ['3.5L-Hubraumsteuer', 'Höhere Versicherungsklasse'],
              ru: ['Налог за 3,5 л', 'Повышенная страховка']
            }
          },
          maintenanceRepairCosts: {
            score: 8.3,
            badges: {
              en: ['No Turbo / No DPF Risk', 'Low V6 Repair Frequency'],
              de: ['Ohne Turbo / ohne DPF', 'Sehr geringe Ausfallrate'],
              ru: ['Без турбин и сажевого', 'Редкие визиты в сервис']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic Plus Automatic Fluid & Filter (every 60,000 km)',
                    de: '7G-Tronic-Plus-Getriebeölspülung (alle 60.000 km)',
                    ru: 'Замена масла в АКПП 7G-Tronic Plus (раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€380–€520'
                },
                {
                  item: {
                    en: '6× Spark Plugs & Auxiliary Belt Service',
                    de: '6× Zündkerzen & Keilrippenriemen',
                    ru: '6 свечей зажигания и приводной ремень'
                  },
                  interval: { en: '75,000 km / 4 yrs', de: '75.000 km / 4 J.', ru: '75 тыс. км / 4 г.' },
                  cost: '€320–€520'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'Camshaft Adjuster Check Valves & Tensioners (early M276)',
                    de: 'Steuerkettenspanner & Rückschlagventile (frühe M276)',
                    ru: 'Обратные клапаны и натяжители цепей (ранние M276)'
                  },
                  interval: { en: '90–150k km', de: '90–150 Tkm', ru: '90–150 тыс. км' },
                  cost: '€650–€1,200'
                },
                {
                  item: {
                    en: 'Oil-Filter Housing / Cooler Seals & Rear Subframe Check',
                    de: 'Ölfiltergehäuse-Dichtung & Hinterachsträger prüfen',
                    ru: 'Прокладки теплообменника/фильтра и задний подрамник'
                  },
                  interval: { en: '120–180k km', de: '120–180 Tkm', ru: '120–180 тыс. км' },
                  cost: '€500–€2,200'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.1,
            badges: {
              en: ['Enthusiast V6 Collector Appeal', 'Holds Value Firmly'],
              de: ['Hoher Liebhaberwert', 'Sehr wertstabiler V6'],
              ru: ['Ценят любители V6', 'Отлично держит цену']
            }
          }
        }
      },
      {
        id: 'e350-cgi',
        engineRef: 'mb-3.5-m272-cgi-292',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true }
        ],
        buyerFitGroup: 'petrol-v6',
        dossierGroup: 'exec-petrol',
        isDefault: false,
        fuelType: 'petrol',
        hp: 292,
        shortTitle: 'E 350 CGI V6',
        fullName: '2009-2011 Mercedes-Benz E 350 CGI (W212)',
        engineBadge: 'E 350 CGI V6 • 292 HP',
        engineSubLabel: {
          en: '3.5L V6 M272 CGI (03/2009–07/2011) • 7G-Tronic',
          de: '3.5L V6 M272 CGI (03/2009–07/2011) • 7G-Tronic',
          ru: '3.5L V6 M272 CGI (03/2009–07/2011) • 7G-Tronic'
        },
        rarityLabel: { en: 'CLASSIC NA V6', de: 'KLASSISCHER SAUG-V6', ru: 'КЛАССИЧЕСКИЙ V6' },
        originalMsrp: { en: '€51,765 New', de: '51.765 € Neu', ru: '€51 765 новый' },
        estUsedPrice: '€12,200',
        perkLabel: {
          en: '✦ 292 HP Naturally Aspirated V6 • 6.3 s Sprint • 7G',
          de: '✦ 292 PS Saug-V6 • 6,3 s Sprint • 7G-Tronic',
          ru: '✦ 292 л.с. атмосферный V6 • 6,3 с до 100 • 7G'
        },
        remarkablePositives: {
          en: [
            'No early M272 balance-shaft weakness',
            'Rapid 6.3 s sprint & 365 Nm V6 punch',
            '540 L boot & 2,100 kg braked towing',
            'Smooth 64 dB V6 refinement & 5-star safety',
            'Strong hp-per-euro used bargain'
          ],
          de: [
            'Kein frühes M272-Ausgleichswellenproblem',
            'Flotte 6,3 s & 365 Nm V6-Durchzug',
            '540 L Kofferraum & 2.100 kg Anhängelast',
            'Ruhige 64-dB-V6-Kultur & 5 Sterne',
            'Starkes PS-pro-Euro-Verhältnis'
          ],
          ru: [
            'Нет проблемы балансирного вала M272',
            'Быстрые 6,3 с и 365 Н·м тяги V6',
            'Багажник 540 л и прицеп до 2 100 кг',
            'Тихая работа V6 (64 дБ) и 5 звёзд',
            'Много мощности за разумные деньги'
          ]
        },
        notableNegatives: {
          en: [
            'Pricey piezo injectors & NOx sensors',
            'Intake manifold flap linkage can break',
            'High 8.6–9.4 L/100km petrol appetite',
            '3.5L annual tax & upper insurance cost',
            'Pre-facelift cabin ages vs. 2013+ MoPf'
          ],
          de: [
            'Teure Piezo-Injektoren & NOx-Sensoren',
            'Ansaugbrücken-Drallklappen verschleißen',
            'Hoher Verbrauch (8,6–9,4 L/100km)',
            '3.5L-Steuer & gehobene Versicherung',
            'Vor-MoPf-Optik schlichter als ab 2013'
          ],
          ru: [
            'Дорогие пьезофорсунки и датчики NOx',
            'Износ тяг вихревых заслонок впуска',
            'Высокий расход 8,6–9,4 л/100 км',
            'Налог за 3,5 л и дорогая страховка',
            'Дорестайлинг скромнее моделей 2013+'
          ]
        },
        specOverrides: {
          sprint0100: '6.3 s',
          topSpeed: '250 km/h',
          towingBraked: '2,100 kg',
          realWorldFuel: '8.6–9.4 L/100km',
          tankRange: '59 L · ~655 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.5,
            badges: {
              en: ['Smooth 7G-Tronic', '60,000 km ATF Flush'],
              de: ['Sanfte 7G-Tronic', '60.000 km Ölwechsel'],
              ru: ['Плавная 7G-Tronic', 'Смена масла раз в 60 тыс.']
            }
          },
          buildQualityRust: {
            score: 7.9,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 7.7,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 9,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 9.1,
            badges: {
              en: ['2,100 kg Braked Towing', '550 kg Payload · 100 kg Roof'],
              de: ['2.100 kg Anhängelast', '550 kg Zuladung · 100 kg Dach'],
              ru: ['2 100 кг прицеп', '550 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 9.1,
            badges: {
              en: ['0–100 km/h: 6.3 s', '250 km/h Top Speed'],
              de: ['0–100 km/h: 6,3 s', '250 km/h Spitze'],
              ru: ['0–100 км/ч: 6,3 s', 'Макс. 250 km/h']
            }
          },
          handlingAgility: {
            score: 8,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~34.8 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~34,8 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~34,8 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 4.6,
            badges: {
              en: ['8.6–9.4 L/100km', '59 L · ~655 km'],
              de: ['8,6–9,4 L/100km', '59 L · ~655 km'],
              ru: ['8,6–9,4 л/100 км', '59 л · ~655 км']
            }
          },
          taxInsuranceNorm: {
            score: 5,
            badges: {
              en: ['3.5L Displacement Tax', 'Upper Executive Insurance'],
              de: ['3.5L-Hubraumsteuer', 'Höhere Versicherung'],
              ru: ['Налог за 3,5 л', 'Повышенная страховка']
            }
          },
          maintenanceRepairCosts: {
            score: 6.7,
            badges: {
              en: ['Watch Piezo Injectors', 'Intake Flaps & NOx'],
              de: ['Piezo-Injektoren beachten', 'Drallklappen & NOx'],
              ru: ['Следить за пьезофорсунками', 'Заслонки и NOx']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic Plus Automatic Fluid & Filter (every 60,000 km)',
                    de: '7G-Tronic-Plus-Getriebeölspülung (alle 60.000 km)',
                    ru: 'Замена масла в АКПП 7G-Tronic Plus (раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€380–€520'
                },
                {
                  item: {
                    en: '6× Spark Plugs & Auxiliary Belt Service',
                    de: '6× Zündkerzen & Keilrippenriemen',
                    ru: '6 свечей зажигания и приводной ремень'
                  },
                  interval: { en: '75,000 km / 4 yrs', de: '75.000 km / 4 J.', ru: '75 тыс. км / 4 г.' },
                  cost: '€320–€520'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'Camshaft Adjuster Check Valves & Tensioners (early M276)',
                    de: 'Steuerkettenspanner & Rückschlagventile (frühe M276)',
                    ru: 'Обратные клапаны и натяжители цепей (ранние M276)'
                  },
                  interval: { en: '90–150k km', de: '90–150 Tkm', ru: '90–150 тыс. км' },
                  cost: '€650–€1,200'
                },
                {
                  item: {
                    en: 'Oil-Filter Housing / Cooler Seals & Rear Subframe Check',
                    de: 'Ölfiltergehäuse-Dichtung & Hinterachsträger prüfen',
                    ru: 'Прокладки теплообменника/фильтра и задний подрамник'
                  },
                  interval: { en: '120–180k km', de: '120–180 Tkm', ru: '120–180 тыс. км' },
                  cost: '€500–€2,200'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8,
            badges: {
              en: ['Affordable V6 Entry', 'Steady Niche Interest'],
              de: ['Günstiger V6-Einstieg', 'Stabile Nischennachfrage'],
              ru: ['Доступный вход в V6', 'Устойчивый спрос']
            }
          }
        }
      },
      {
        id: 'e350-m276',
        engineRef: 'mb-3.5-m276-306',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true }
        ],
        buyerFitGroup: 'petrol-v6',
        dossierGroup: 'exec-petrol',
        isDefault: false,
        fuelType: 'petrol',
        hp: 306,
        shortTitle: 'E 350 V6 (3.5L)',
        fullName: '2011-2014 Mercedes-Benz E 350 V6 (W212)',
        engineBadge: 'E 350 V6 (3.5L) • 306 HP',
        engineSubLabel: {
          en: '3.5L V6 M276 (07/2011–12/2014) • 7G-Tronic Plus',
          de: '3.5L V6 M276 (07/2011–12/2014) • 7G-Tronic Plus',
          ru: '3.5L V6 M276 (07/2011–12/2014) • 7G-Tronic Plus'
        },
        rarityLabel: { en: 'GOLD-STANDARD V6', de: 'REFERENZ-V6', ru: 'ЭТАЛОННЫЙ V6' },
        originalMsrp: { en: '€53,550 New', de: '53.550 € Neu', ru: '€53 550 новый' },
        estUsedPrice: '€17,200',
        perkLabel: {
          en: '✦ 306 HP M276 V6 • 6.3 s Sprint • Legendary Durability',
          de: '✦ 306 PS M276-V6 • 6,3 s Sprint • legendär robust',
          ru: '✦ 306 л.с. M276 V6 • 6,3 с до 100 • эталон ресурса'
        },
        remarkablePositives: {
          en: [
            'Bulletproof naturally aspirated M276 V6',
            'Crisp 6.3 s sprint & 370 Nm instant response',
            '540 L boot & 2,100 kg braked towing',
            'Ultra-quiet 64 dB executive highway ride',
            'No turbo, intercooler, or DPF complexity'
          ],
          de: [
            'Hochrobuster Saug-V6 M276 ohne Turbo',
            'Flotte 6,3 s & 370 Nm spontanes Ansprechen',
            '540 L Kofferraum & 2.100 kg Anhängelast',
            'Sehr ruhige 64-dB-Oberklasse-Reisefahrten',
            'Ohne Turbo-, Ladeluftkühler- oder DPF-Risiko'
          ],
          ru: [
            'Неубиваемый атмосферный V6 M276',
            'Быстрые 6,3 с и живой отклик 370 Н·м',
            'Багажник 540 л и прицеп до 2 100 кг',
            'Тишина 64 дБ на высоких скоростях',
            'Нет турбин, интеркулера и DPF'
          ]
        },
        notableNegatives: {
          en: [
            'Check early 2011–12 tensioner valves',
            '3.5L annual road tax & insurance tier',
            '8.4–9.2 L/100km mixed petrol thirst',
            'Firm 18" Avantgarde ride over potholes',
            'Scarce clean examples command premiums'
          ],
          de: [
            'Frühe 2011–12 auf Spanner-Ventile prüfen',
            '3.5L-Jahressteuer & Versicherungsklasse',
            '8,4–9,2 L/100km Praxisverbrauch',
            'Straffe 18"-Avantgarde auf Schlaglöchern',
            'Gute Exemplare werden teuer gehandelt'
          ],
          ru: [
            'Ранние 2011–12: клапаны натяжителей',
            'Выше налог и страховка за 3,5 л',
            'Расход 8,4–9,2 л/100 км в реальности',
            'Плотноватые 18" диски на ямах',
            'Живые машины стоят дорого'
          ]
        },
        specOverrides: {
          sprint0100: '6.3 s',
          topSpeed: '250 km/h',
          towingBraked: '2,100 kg',
          realWorldFuel: '8.4–9.2 L/100km',
          tankRange: '59 L · ~670 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.7,
            badges: {
              en: ['Silky 7G-Tronic Plus', '60,000 km ATF Flush'],
              de: ['Seidige 7G-Tronic Plus', '60.000 km Ölwechsel'],
              ru: ['Плавная 7G-Tronic Plus', 'Смена масла раз в 60 тыс.']
            }
          },
          buildQualityRust: {
            score: 8,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 8.1,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 9.1,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 9.1,
            badges: {
              en: ['2,100 kg Braked Towing', '555 kg Payload · 100 kg Roof'],
              de: ['2.100 kg Anhängelast', '555 kg Zuladung · 100 kg Dach'],
              ru: ['2 100 кг прицеп', '555 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 9.1,
            badges: {
              en: ['0–100 km/h: 6.3 s', '250 km/h Top Speed'],
              de: ['0–100 km/h: 6,3 s', '250 km/h Spitze'],
              ru: ['0–100 км/ч: 6,3 s', 'Макс. 250 km/h']
            }
          },
          handlingAgility: {
            score: 8.1,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~34.5 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~34,5 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~34,5 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 4.8,
            badges: {
              en: ['8.4–9.2 L/100km', '59 L · ~670 km'],
              de: ['8,4–9,2 L/100km', '59 L · ~670 km'],
              ru: ['8,4–9,2 л/100 км', '59 л · ~670 км']
            }
          },
          taxInsuranceNorm: {
            score: 5,
            badges: {
              en: ['3.5L Displacement Tax', 'Upper Executive Insurance'],
              de: ['3.5L-Hubraumsteuer', 'Höhere Versicherung'],
              ru: ['Налог за 3,5 л', 'Повышенная страховка']
            }
          },
          maintenanceRepairCosts: {
            score: 8.2,
            badges: {
              en: ['No Turbo / No DPF', 'Easy Long-Life V6 Upkeep'],
              de: ['Ohne Turbo / ohne DPF', 'Sehr entspannte V6-Wartung'],
              ru: ['Без турбин и DPF', 'Надёжное ТО V6']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic Plus Automatic Fluid & Filter (every 60,000 km)',
                    de: '7G-Tronic-Plus-Getriebeölspülung (alle 60.000 km)',
                    ru: 'Замена масла в АКПП 7G-Tronic Plus (раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€380–€520'
                },
                {
                  item: {
                    en: '6× Spark Plugs & Auxiliary Belt Service',
                    de: '6× Zündkerzen & Keilrippenriemen',
                    ru: '6 свечей зажигания и приводной ремень'
                  },
                  interval: { en: '75,000 km / 4 yrs', de: '75.000 km / 4 J.', ru: '75 тыс. км / 4 г.' },
                  cost: '€320–€520'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'Camshaft Adjuster Check Valves & Tensioners (early M276)',
                    de: 'Steuerkettenspanner & Rückschlagventile (frühe M276)',
                    ru: 'Обратные клапаны и натяжители цепей (ранние M276)'
                  },
                  interval: { en: '90–150k km', de: '90–150 Tkm', ru: '90–150 тыс. км' },
                  cost: '€650–€1,200'
                },
                {
                  item: {
                    en: 'Oil-Filter Housing / Cooler Seals & Rear Subframe Check',
                    de: 'Ölfiltergehäuse-Dichtung & Hinterachsträger prüfen',
                    ru: 'Прокладки теплообменника/фильтра и задний подрамник'
                  },
                  interval: { en: '120–180k km', de: '120–180 Tkm', ru: '120–180 тыс. км' },
                  cost: '€500–€2,200'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.2,
            badges: {
              en: ['Strong Collector Demand', 'Top W212 Petrol Resale'],
              de: ['Starke Liebhaber-Nachfrage', 'Top-Wiederverkauf im W212'],
              ru: ['Высокий спрос ценителей', 'Лучший бензин по цене']
            }
          }
        }
      },
      {
        id: 'e400-biturbo',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true }
        ],
        buyerFitGroup: 'petrol-v6',
        dossierGroup: 'exec-petrol',
        isDefault: false,
        fuelType: 'petrol',
        hp: 333,
        shortTitle: 'E 400 V6 BiTurbo',
        fullName: '2013-2016 Mercedes-Benz E 400 (W212)',
        engineBadge: 'E 400 V6 BiTurbo • 333 HP',
        engineSubLabel: {
          en: '3.0L V6 BiTurbo M276 (04/2013–03/2016) • 7G-Plus',
          de: '3.0L V6 Biturbo M276 (04/2013–03/2016) • 7G-Plus',
          ru: '3.0L V6 Битурбо M276 (04/2013–03/2016) • 7G-Plus'
        },
        rarityLabel: { en: 'SLEEPER EXPRESS', de: 'UNAUFFÄLLIGER EXPRESS', ru: 'СКРЫТЫЙ ЭКСПРЕСС' },
        originalMsrp: { en: '€57,180 New', de: '57.180 € Neu', ru: '€57 180 новый' },
        estUsedPrice: '€21,500',
        perkLabel: {
          en: '✦ 333 HP / 480 Nm BiTurbo • 5.3 s • Bulletproof M276',
          de: '✦ 333 PS / 480 Nm Biturbo • 5,3 s • robuster M276',
          ru: '✦ 333 л.с. / 480 Н·м битурбо • 5,3 с • крепкий M276'
        },
        remarkablePositives: {
          en: [
            'Rock-solid M276 block with twin turbos',
            'Supercar-baiting 5.3 s & 480 Nm surge',
            '540 L boot & 2,100 kg braked towing',
            'Whisper-quiet 64 dB Facelift sanctuary',
            'Euro 6 compliance & lower tax than V8'
          ],
          de: [
            'Robuster M276-Block mit Biturbo-Aufladung',
            'Brachiale 5,3 s & 480 Nm Schubkraft',
            '540 L Kofferraum & 2.100 kg Anhängelast',
            'Flüsterleise 64-dB-MoPf-Reiselimousine',
            'Euro 6 & günstiger als der V8 im Unterhalt'
          ],
          ru: [
            'Крепчайший блок M276 с битурбо',
            'Молниеносные 5,3 с и 480 Н·м тяги',
            'Багажник 540 л и прицеп до 2 100 кг',
            'Тихий люкс рестайлинга (64 дБ)',
            'Euro 6 и дешевле в содержании V8'
          ]
        },
        notableNegatives: {
          en: [
            'High purchase price for clean EU cars',
            'Turbo wastegate / coolant lines add cost',
            '8.8–9.6 L/100km spirited consumption',
            'Upper-tier executive insurance & brakes',
            'Still rare to find without heavy miles'
          ],
          de: [
            'Hoher Kaufpreis für saubere EU-Exemplare',
            'Turbo-Leitungen & Wastegate teurer im Alter',
            '8,8–9,6 L/100km Verbrauch bei flottem Tempo',
            'Gehobene Versicherung & große Bremsanlage',
            'Selten mit geringer Laufleistung zu finden'
          ],
          ru: [
            'Высокая цена за живые экземпляры',
            'Магистрали турбин дороже с возрастом',
            'Расход 8,8–9,6 л/100 км в темпе',
            'Высокая страховка и крупные тормоза',
            'Редко встречается с малым пробегом'
          ]
        },
        specOverrides: {
          forcedInduction: '@twinTurbo',
          injection: '@direct',
          timingDrive: '@chain',
          sprint0100: '5.3 s',
          topSpeed: '250 km/h',
          peakTorque: '480 Nm @ 1,400 rpm',
          passingPunch: { en: 'Effortless 480 Nm BiTurbo', de: 'Müheloser 480-Nm-Biturbo', ru: 'Мощнейший битурбо 480 Н·м' },
          towingBraked: '2,100 kg',
          realWorldFuel: '8.8–9.6 L/100km',
          tankRange: '59 L · ~640 km',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.9,
            badges: {
              en: ['Iron-Clad M276 BiTurbo', 'Avoids M278 Bore Issues'],
              de: ['Sehr robuster M276-Biturbo', 'Ohne M278-Zylinderproblem'],
              ru: ['Крепкий M276 Битурбо', 'Без задиров как на M278']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M276 DE30 LA · 2,996 cc V6' },
                  {
                    k: 'architecture',
                    v: {
                      en: '60° V6 Twin-Turbo · Direct Injection (333 HP)',
                      de: '60°-V6 Biturbo · Direkteinspritzung (333 PS)',
                      ru: 'V6 60° битурбо · Прямой впрыск (333 л.с.)'
                    }
                  }
                ],
                note: {
                  en: 'The enthusiast sleeper: near-V8 pace (5.3 s) from Mercedes’ toughest modern V6 block, with lower running bills than the E 500.',
                  de: 'Der ultimative Geheimtipp: fast V8-Tempo (5,3 s) aus dem robustesten modernen Mercedes-V6 bei niedrigeren Kosten als im E 500.',
                  ru: 'Скрытый суперседан: темп почти как у V8 (5,3 с) на самом надёжном V6 Mercedes, но дешевле в содержании E 500.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: '3.0L V6 BiTurbo Sleeper — Fast, Reliable & Euro 6',
                strengths: [
                  'Retains the iron-liner reliability of the M276 V6 while adding 480 Nm from 1,400 rpm.',
                  'Reaches 100 km/h in 5.3 s while avoiding V8 Airmatic and bore-scoring exposure.'
                ],
                watchouts: [
                  'Oil-filter housing and coolant lines around the twin turbos can weep after 120k km.',
                  'Front tyres and large brake discs wear quickly if driven enthusiastically.'
                ],
                beforeYouBuy: [
                  'Inspect turbo coolant lines and oil-filter housing for dried residue.',
                  'Test full-throttle pull in 4th gear to ensure smooth boost without hesitation.',
                  'Confirm strict 10–15k km oil changes and 60k km 7G-Tronic Plus flush.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Synthetic oil every 10–12,000 km',
                    cost: '€220–€320',
                    ifIgnored: 'Turbo bearing varnish',
                    damageCost: '€1,600+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: '6× spark plugs & air filters',
                    cost: '€360–€560',
                    ifIgnored: 'High-load misfires',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'Turbo coolant lines & oil-filter seals',
                    cost: '€650–€1,100',
                    ifIgnored: 'Coolant/oil seepage',
                    damageCost: '€1,800+'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: '7G-Tronic Plus fluid & filter flush',
                    cost: '€400–€550',
                    ifIgnored: 'Torque-limit harshness',
                    damageCost: '€1,800–€2,600'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'High-pressure fuel pump & cam sensors',
                    cost: '€750–€1,300',
                    ifIgnored: 'Rail pressure faults',
                    damageCost: '€2,000+'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'Turbocharger wastegates & mounts',
                    cost: '€1,200–€2,400',
                    ifIgnored: 'Boost drop / vibration',
                    damageCost: '€3,500+'
                  }
                ]
              },
              de: {
                headline: '3.0L-V6-Biturbo-Geheimtipp — rasant, haltbar & Euro 6',
                strengths: [
                  'Behält die Zuverlässigkeit des M276-V6 bei und ergänzt 480 Nm ab 1.400/min.',
                  '5,3 s auf 100 ohne die V8-Airmatic- und Laufbahnrisiken des E 500.'
                ],
                watchouts: [
                  'Ölfiltergehäuse und Kühlleitungen an den Ladern schwitzen ab ca. 120 Tkm.',
                  'Vorderreifen und große Bremsscheiben verschleißen bei flotter Fahrt zügig.'
                ],
                beforeYouBuy: [
                  'Kühlmittelleitungen der Turbos und Ölfiltergehäuse auf Krusten prüfen.',
                  'Volllast-Durchzug im 4. Gang ruckfrei testen.',
                  '10–15 Tkm Ölwechsel und 60 Tkm Getriebespülung belegen lassen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Ölwechsel alle 10–12.000 km',
                    cost: '220–320 €',
                    ifIgnored: 'Turbolager-Verkokung',
                    damageCost: '1.600 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: '6× Zündkerzen & Luftfilter',
                    cost: '360–560 €',
                    ifIgnored: 'Aussetzer unter Ladedruck',
                    damageCost: '900 €+'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'Turbo-Kühlleitungen & Ölfilterdichtung',
                    cost: '650–1.100 €',
                    ifIgnored: 'Öl-/Kühlmittelverlust',
                    damageCost: '1.800 €+'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: '7G-Tronic-Plus-Spülung & Filter',
                    cost: '400–550 €',
                    ifIgnored: 'Schaltruckeln',
                    damageCost: '1.800–2.600 €'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Hochdruckpumpe & Nockenwellensensoren',
                    cost: '750–1.300 €',
                    ifIgnored: 'Kraftstoffdruck-Fehler',
                    damageCost: '2.000 €+'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'Wastegate-Gestänge & Motorlager',
                    cost: '1.200–2.400 €',
                    ifIgnored: 'Ladedruckabfall / Vibration',
                    damageCost: '3.500 €+'
                  }
                ]
              },
              ru: {
                headline: 'Скрытый хит V6 Битурбо — быстрый и Euro 6',
                strengths: [
                  'Сохраняет надёжность блока M276 и добавляет 480 Н·м уже с 1 400 об/мин.',
                  '5,3 с до 100 км/ч без рисков задиров цилиндров V8.'
                ],
                watchouts: [
                  'Патрубки охлаждения турбин и маслостакан могут сопливить после 120 тыс. км.',
                  'Передние шины и крупные тормоза быстрее изнашиваются при активной езде.'
                ],
                beforeYouBuy: [
                  'Осмотрите трубки охлаждения турбин и корпус маслофильтра.',
                  'Проверьте ровный разгон под полным газом без провалов наддува.',
                  'Требуйте историю замены масла раз в 10–15 тыс. км и в АКПП раз в 60 тыс.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Масло каждые 10–12 тыс. км',
                    cost: '€220–320',
                    ifIgnored: 'Коксование турбин',
                    damageCost: '€1 600+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: '6 свечей и воздушные фильтры',
                    cost: '€360–560',
                    ifIgnored: 'Пропуски под бустом',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Трубки турбин и прокладки фильтра',
                    cost: '€650–1 100',
                    ifIgnored: 'Течи масла и ОЖ',
                    damageCost: '€1 800+'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Замена масла 7G-Tronic Plus',
                    cost: '€400–550',
                    ifIgnored: 'Рывки под моментом',
                    damageCost: '€1 800–2 600'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'ТНВД и датчики распредвалов',
                    cost: '€750–1 300',
                    ifIgnored: 'Ошибки давления топлива',
                    damageCost: '€2 000+'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Ревизия вестгейтов и опор',
                    cost: '€1 200–2 400',
                    ifIgnored: 'Недодув / вибрация',
                    damageCost: '€3 500+'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 9.9,
            badges: {
              en: ['480 Nm @ 1,400 rpm', 'Effortless Autobahn Passing'],
              de: ['480 Nm ab 1.400/min', 'Müheloses Überholen'],
              ru: ['480 Н·м @ 1 400 об/мин', 'Мгновенный обгон на трассе']
            }
          },
          transmissionDriveline: {
            score: 8.7,
            badges: {
              en: ['Crisp 7G-Tronic Plus', '60,000 km ATF Flush'],
              de: ['Zügige 7G-Tronic Plus', '60.000 km Ölwechsel'],
              ru: ['Быстрая 7G-Tronic Plus', 'Смена масла раз в 60 тыс.']
            }
          },
          buildQualityRust: {
            score: 8.1,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 8,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 9.1,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 9.1,
            badges: {
              en: ['2,100 kg Braked Towing', '550 kg Payload · 100 kg Roof'],
              de: ['2.100 kg Anhängelast', '550 kg Zuladung · 100 kg Dach'],
              ru: ['2 100 кг прицеп', '550 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 9.7,
            badges: {
              en: ['0–100 km/h: 5.3 s', '250 km/h Top Speed'],
              de: ['0–100 km/h: 5,3 s', '250 km/h Spitze'],
              ru: ['0–100 км/ч: 5,3 s', 'Макс. 250 km/h']
            }
          },
          handlingAgility: {
            score: 8.3,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~34.2 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~34,2 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~34,2 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 4.4,
            badges: {
              en: ['8.8–9.6 L/100km', '59 L · ~640 km'],
              de: ['8,8–9,6 L/100km', '59 L · ~640 km'],
              ru: ['8,8–9,6 л/100 км', '59 л · ~640 км']
            }
          },
          taxInsuranceNorm: {
            score: 4.5,
            badges: {
              en: ['Euro 6 · 333 HP Insurance', 'Moderate 3.0L Tax'],
              de: ['Euro 6 · 333-PS-Versicherung', 'Moderate 3.0L-Steuer'],
              ru: ['Euro 6 · Страховка 333 л.с.', 'Умеренный налог 3.0L']
            }
          },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: {
              en: ['Twin-Turbo Upkeep Tier', 'Large Brake Hardware'],
              de: ['Biturbo-Wartungsniveau', 'Große Bremsanlage'],
              ru: ['Сервис класса битурбо', 'Крупные тормоза']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic Plus Automatic Fluid & Filter (every 60,000 km)',
                    de: '7G-Tronic-Plus-Getriebeölspülung (alle 60.000 km)',
                    ru: 'Замена масла в АКПП 7G-Tronic Plus (раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€380–€520'
                },
                {
                  item: {
                    en: '6× Spark Plugs & Auxiliary Belt Service',
                    de: '6× Zündkerzen & Keilrippenriemen',
                    ru: '6 свечей зажигания и приводной ремень'
                  },
                  interval: { en: '75,000 km / 4 yrs', de: '75.000 km / 4 J.', ru: '75 тыс. км / 4 г.' },
                  cost: '€320–€520'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'Camshaft Adjuster Check Valves & Tensioners (early M276)',
                    de: 'Steuerkettenspanner & Rückschlagventile (frühe M276)',
                    ru: 'Обратные клапаны и натяжители цепей (ранние M276)'
                  },
                  interval: { en: '90–150k km', de: '90–150 Tkm', ru: '90–150 тыс. км' },
                  cost: '€650–€1,200'
                },
                {
                  item: {
                    en: 'Oil-Filter Housing / Cooler Seals & Rear Subframe Check',
                    de: 'Ölfiltergehäuse-Dichtung & Hinterachsträger prüfen',
                    ru: 'Прокладки теплообменника/фильтра и задний подрамник'
                  },
                  interval: { en: '120–180k km', de: '120–180 Tkm', ru: '120–180 тыс. км' },
                  cost: '€500–€2,200'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.4,
            badges: {
              en: ['Future Classic Sleeper', 'Top Value Retention'],
              de: ['Künftiger Klassiker', 'Sehr hoher Werterhalt'],
              ru: ['Будущая классика', 'Отлично держит цену']
            }
          }
        }
      },
      {
        id: 'e500-5.5-v8',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true }
        ],
        buyerFitGroup: 'petrol-v8',
        dossierGroup: 'exec-v8',
        isDefault: false,
        fuelType: 'petrol',
        hp: 388,
        shortTitle: 'E 500 (5.5L V8)',
        fullName: '2009-2011 Mercedes-Benz E 500 (W212)',
        engineBadge: 'E 500 (5.5L V8) • 388 HP',
        engineSubLabel: {
          en: '5.5L V8 M273 (03/2009–07/2011) • 7G-Tronic',
          de: '5.5L V8 M273 (03/2009–07/2011) • 7G-Tronic',
          ru: '5.5L V8 M273 (03/2009–07/2011) • 7G-Tronic'
        },
        rarityLabel: { en: 'NATURALLY ASPIRATED V8', de: 'SAUG-V8-IKONE', ru: 'АТМОСФЕРНЫЙ V8' },
        originalMsrp: { en: '€69,615 New', de: '69.615 € Neu', ru: '€69 615 новый' },
        estUsedPrice: '€19,500',
        perkLabel: {
          en: '✦ 5.5L V8 (388 HP / 530 Nm) • Standard Airmatic • 5.2 s',
          de: '✦ 5.5L V8 (388 PS / 530 Nm) • Serie Airmatic • 5,2 s',
          ru: '✦ 5.5L V8 (388 л.с. / 530 Н·м) • Пневмо Airmatic • 5,2 с'
        },
        remarkablePositives: {
          en: [
            'Updated M273 V8 fixes early idler gear',
            'Glorious 5.5L V8 pull (530 Nm, 5.2 s)',
            '540 L boot & 2,100 kg braked towing',
            'Standard Airmatic magic-carpet comfort',
            'Iconic future-classic depreciation curve'
          ],
          de: [
            'Überarbeiteter M273-V8 ohne Kettenradfehler',
            'Souveräner 5.5L-V8-Schub (530 Nm, 5,2 s)',
            '540 L Kofferraum & 2.100 kg Anhängelast',
            'Serien-Airmatic auf S-Klasse-Niveau',
            'Starker Werterhalt als V8-Klassiker'
          ],
          ru: [
            'Доработанный V8 M273 без дефекта шестерни',
            'Могучая тяга 5.5 V8 (530 Н·м, 5,2 с)',
            'Багажник 540 л и прицеп до 2 100 кг',
            'Пневмоподвеска Airmatic в базе',
            'Высокая ценность будущей классики'
          ]
        },
        notableNegatives: {
          en: [
            'Intake manifold flap & thermostat aging',
            'Airmatic air-struts are costly past 120k',
            'Thirsty 11.4–12.6 L/100km V8 consumption',
            'Heavy 5.5L displacement tax & insurance',
            'Large V8 brakes & 8-cylinder service cost'
          ],
          de: [
            'Ansaugbrücken-Drallklappen altern',
            'Airmatic-Luftfedern teuer ab 120 Tkm',
            'Hoher Verbrauch (11,4–12,6 L/100km)',
            'Hohe 5.5L-Hubraumsteuer & Versicherung',
            'Große Bremsen & 8-Zyl.-Wartungskosten'
          ],
          ru: [
            'Износ вихревых заслонок впускного коллектора',
            'Дорогие пневмостойки Airmatic к 120 тыс.',
            'Расход V8: 11,4–12,6 л/100 км',
            'Высокий налог за 5,5 л и страховка',
            'Дорогие тормоза и обслуживание V8'
          ]
        },
        specOverrides: {
          forcedInduction: '@na',
          injection: '@port',
          timingDrive: '@chain',
          sprint0100: '5.2 s',
          topSpeed: '250 km/h',
          peakTorque: '530 Nm @ 2,800 rpm',
          passingPunch: { en: 'Instant 5.5L V8 Authority', de: 'Souveräne 5.5L-V8-Autorität', ru: 'Могучий авторитет 5.5 V8' },
          towingBraked: '2,100 kg',
          realWorldFuel: '11.4–12.6 L/100km',
          tankRange: '80 L · ~665 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierHigh',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.3,
            badges: {
              en: ['Port-Injected 5.5L M273 V8', 'No Early Idler-Gear Defect'],
              de: ['Saugrohr-V8 M273 (5.5L)', 'Ohne frühes Kettenradproblem'],
              ru: ['Распред. впрыск 5.5 V8 M273', 'Без дефекта звезды ГРМ']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M273 E55 · 5,461 cc V8' },
                  {
                    k: 'architecture',
                    v: {
                      en: '90° V8 Aluminium · Port Injection (388 HP)',
                      de: '90°-V8 Alu · Saugrohreinspritzung (388 PS)',
                      ru: 'V8 90° алюминий · Распред. впрыск (388 л.с.)'
                    }
                  }
                ],
                note: {
                  en: 'The last naturally aspirated Mercedes E-Class V8: port injection means clean valves, zero turbo heat, and effortless 530 Nm torque.',
                  de: 'Der letzte Mercedes-E-Klasse-Saug-V8: Saugrohreinspritzung ohne Verkokung, ohne Turbolader und mit satten 530 Nm.',
                  ru: 'Последний атмосферный V8 E-класса: без нагара на клапанах, без турбин и с могучими 530 Н·м.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Last Naturally Aspirated E-Class V8 — Iconic & Tough',
                strengths: [
                  'W212 builds post-date the notorious 2006–2007 M273 timing-idler gear wear.',
                  'Indirect port injection avoids direct-injection carbon buildup and turbo plumbing.'
                ],
                watchouts: [
                  'Plastic intake manifold swirl-flap links wear out and trigger check-engine lights.',
                  'Standard Airmatic suspension struts and compressor need budgeting past 120k km.'
                ],
                beforeYouBuy: [
                  'Leave parked overnight to check whether any corner drops on Airmatic.',
                  'Scan or inspect the front intake-manifold flap levers for cracks or play.',
                  'Verify 80 L tank area, rear subframe rust, and smooth 7G-Tronic shifts.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: '8.5 L synthetic oil every 12–15k km',
                    cost: '€250–€350',
                    ifIgnored: 'Chain & valve wear',
                    damageCost: '€1,500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: '8× spark plugs & accessory belt',
                    cost: '€380–€620',
                    ifIgnored: 'Misfires / belt snap',
                    damageCost: '€1,000+'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'Intake manifold flap kit / unit',
                    cost: '€750–€1,250',
                    ifIgnored: 'CEL & rough idle',
                    damageCost: '€1,600+'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: '7G-Tronic fluid & filter flush',
                    cost: '€420–€580',
                    ifIgnored: 'Torque-converter shudder',
                    damageCost: '€1,800–€2,800'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'Airmatic air springs & compressor',
                    cost: '€1,400–€3,200',
                    ifIgnored: 'Sagging suspension',
                    damageCost: '€3,800+'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'Engine mounts & rear subframe check',
                    cost: '€950–€2,400',
                    ifIgnored: 'Vibration / MOT fail',
                    damageCost: '€3,200+'
                  }
                ]
              },
              de: {
                headline: 'Letzter Saug-V8 der E-Klasse — ikonisch & haltbar',
                strengths: [
                  'W212-Baujahre liegen nach dem bekannten 2006/2007er Kettenrad-Defekt.',
                  'Saugrohreinspritzung vermeidet Verkokung und teure Turbolader.'
                ],
                watchouts: [
                  'Kunststoff-Drallklappen der Ansaugbrücke leiern mit den Jahren aus.',
                  'Serien-Airmatic-Luftfederbeine und Kompressor ab 120 Tkm einplanen.'
                ],
                beforeYouBuy: [
                  'Über Nacht stehen lassen: Sackt eine Ecke der Airmatic ab?',
                  'Ansaugbrücken-Hebel vorn auf Spiel oder Bruch prüfen.',
                  'Hinterachsträger auf Rost und saubere 7G-Tronic-Schaltungen prüfen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: '8,5 L Öl alle 12–15 Tkm',
                    cost: '250–350 €',
                    ifIgnored: 'Ketten- & Lagerverschleiß',
                    damageCost: '1.500 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: '8× Zündkerzen & Riemen',
                    cost: '380–620 €',
                    ifIgnored: 'Aussetzer / Riemenriss',
                    damageCost: '1.000 €+'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'Ansaugbrücken-Klappen / Einheit',
                    cost: '750–1.250 €',
                    ifIgnored: 'MKL & rauer Leerlauf',
                    damageCost: '1.600 €+'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: '7G-Tronic-Ölspülung & Filter',
                    cost: '420–580 €',
                    ifIgnored: 'Wandler-Brummen',
                    damageCost: '1.800–2.800 €'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Airmatic-Luftfedern & Kompressor',
                    cost: '1.400–3.200 €',
                    ifIgnored: 'Absackendes Fahrwerk',
                    damageCost: '3.800 €+'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'Motorlager & Hinterachsträger',
                    cost: '950–2.400 €',
                    ifIgnored: 'Vibration / TÜV-Mangel',
                    damageCost: '3.200 €+'
                  }
                ]
              },
              ru: {
                headline: 'Последний атмосферный V8 E-класса — легенда',
                strengths: [
                  'На W212 уже устранена проблема износа шестерни ГРМ 2006–2007 гг.',
                  'Распределённый впрыск избавляет от нагара и проблем с турбинами.'
                ],
                watchouts: [
                  'Пластиковые тяги впускного коллектора изнашиваются с пробегом.',
                  'Пневмоподвеска Airmatic требует бюджета после 120 тыс. км.'
                ],
                beforeYouBuy: [
                  'Оставьте на ночь — не падает ли один из углов пневмоподвески Airmatic?',
                  'Осмотрите пластиковые тяги коллектора на трещины и люфт.',
                  'Проверьте задний подрамник и плавность переключений 7G-Tronic.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: '8,5 л масла раз в 12–15 тыс. км',
                    cost: '€250–350',
                    ifIgnored: 'Износ ГРМ и вкладышей',
                    damageCost: '€1 500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: '8 свечей и приводной ремень',
                    cost: '€380–620',
                    ifIgnored: 'Пропуски зажигания',
                    damageCost: '€1 000+'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Ремонт заслонок коллектора',
                    cost: '€750–1 250',
                    ifIgnored: 'Ошибки и неровный ход',
                    damageCost: '€1 600+'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Замена масла 7G-Tronic',
                    cost: '€420–580',
                    ifIgnored: 'Вибрация гидротрансформатора',
                    damageCost: '€1 800–2 800'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Пневмобаллоны и компрессор Airmatic',
                    cost: '€1 400–3 200',
                    ifIgnored: 'Проседание подвески',
                    damageCost: '€3 800+'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Опоры V8 и задний подрамник',
                    cost: '€950–2 400',
                    ifIgnored: 'Вибрации / коррозия',
                    damageCost: '€3 200+'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 9.9,
            badges: {
              en: ['530 Nm Natural V8', 'Instant Throttle Response'],
              de: ['530 Nm Saug-V8', 'Sofortiges Ansprechen'],
              ru: ['530 Н·м атмосферный V8', 'Мгновенный отклик на газ']
            }
          },
          transmissionDriveline: {
            score: 8.5,
            badges: {
              en: ['Smooth 7G-Tronic', '55,000 km ATF Flush'],
              de: ['Sanfte 7G-Tronic', '55.000 km Ölwechsel'],
              ru: ['Плавная 7G-Tronic', 'Смена масла раз в 55 тыс.']
            }
          },
          buildQualityRust: {
            score: 8,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 7.5,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 9.5,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Standard Airmatic Air'],
              de: ['~65 dB Autobahn-Ruhe', 'Serien-Airmatic-Luftfeder'],
              ru: ['~65 дБ тишина на трассе', 'Пневмоподвеска Airmatic']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 9.1,
            badges: {
              en: ['2,100 kg Braked Towing', '535 kg Payload · 100 kg Roof'],
              de: ['2.100 kg Anhängelast', '535 kg Zuladung · 100 kg Dach'],
              ru: ['2 100 кг прицеп', '535 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 9.8,
            badges: {
              en: ['0–100 km/h: 5.2 s', '250 km/h Top Speed'],
              de: ['0–100 km/h: 5,2 s', '250 km/h Spitze'],
              ru: ['0–100 км/ч: 5,2 s', 'Макс. 250 km/h']
            }
          },
          handlingAgility: {
            score: 8,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~34.2 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~34,2 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~34,2 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 2.5,
            badges: {
              en: ['11.4–12.6 L/100km', '80 L · ~665 km'],
              de: ['11,4–12,6 L/100km', '80 L · ~665 km'],
              ru: ['11,4–12,6 л/100 км', '80 л · ~665 км']
            }
          },
          taxInsuranceNorm: {
            score: 3.1,
            badges: {
              en: ['5.5L High CO2 Tax', 'V8 Executive Insurance'],
              de: ['Hohe 5.5L-CO2-Steuer', 'V8-Oberklasse-Versicherung'],
              ru: ['Высокий налог за 5,5 л', 'Страховка на V8']
            }
          },
          maintenanceRepairCosts: {
            score: 6.9,
            badges: {
              en: ['Standard Airmatic Budget', '8-Cyl Brakes & Oil Cost'],
              de: ['Airmatic-Budget einplanen', 'V8-Bremsen & 8,5 L Öl'],
              ru: ['Бюджет на Airmatic', 'Крупные тормоза и 8,5 л масла']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic Plus Automatic Fluid & Filter (every 50–60,000 km)',
                    de: '7G-Tronic-Getriebeölspülung (alle 50–60.000 km)',
                    ru: 'Замена масла в АКПП 7G-Tronic (раз в 50–60 тыс. км)'
                  },
                  interval: { en: '55,000 km / 4 yrs', de: '55.000 km / 4 J.', ru: '55 тыс. км / 4 г.' },
                  cost: '€420–€580'
                },
                {
                  item: {
                    en: '8× Spark Plugs, Coils & Brake Discs/Pads',
                    de: '8× Zündkerzen, Spulen & große Bremsanlage',
                    ru: '8 свечей зажигания, катушки и крупные тормоза'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€650–€1,150'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'Airmatic Air-Spring Struts & Compressor (standard on E 500)',
                    de: 'Airmatic-Luftfederbeine & Kompressor (Serie beim E 500)',
                    ru: 'Пневмобаллоны Airmatic и компрессор (стандарт на E 500)'
                  },
                  interval: { en: '110–170k km', de: '110–170 Tkm', ru: '110–170 тыс. км' },
                  cost: '€1,400–€3,200'
                },
                {
                  item: {
                    en: 'Oil-to-Water Cooler Leaks / M278 Bore-Scoring Check',
                    de: 'Ölkühler-Dichtungen / M278-Zylinderlaufbahn-Prüfung',
                    ru: 'Утечки маслоохладителя / эндоскопия цилиндров M278'
                  },
                  interval: { en: '100–160k km', de: '100–160 Tkm', ru: '100–160 тыс. км' },
                  cost: '€900–€3,500+'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8,
            badges: {
              en: ['Last NA V8 Collector Icon', 'Rising Classic Demand'],
              de: ['Letzter Saug-V8-Klassiker', 'Steigende Nachfrage'],
              ru: ['Последний атмо-V8', 'Растущий спрос коллекционеров']
            }
          }
        }
      },
      {
        id: 'e500-4.7-biturbo',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true }
        ],
        buyerFitGroup: 'petrol-v8',
        dossierGroup: 'exec-v8',
        isDefault: false,
        fuelType: 'petrol',
        hp: 408,
        shortTitle: 'E 500 (4.7L BiTurbo)',
        fullName: '2011-2016 Mercedes-Benz E 500 (W212)',
        engineBadge: 'E 500 (4.7L V8 BiTurbo) • 408 HP',
        engineSubLabel: {
          en: '4.7L V8 BiTurbo M278 (08/2011–03/2016) • 7G-Plus',
          de: '4.7L V8 Biturbo M278 (08/2011–03/2016) • 7G-Plus',
          ru: '4.7L V8 Битурбо M278 (08/2011–03/2016) • 7G-Plus'
        },
        rarityLabel: { en: 'APEX EXECUTIVE V8', de: 'APEX OBERKLASSE-V8', ru: 'ФЛАГМАНСКИЙ V8' },
        originalMsrp: { en: '€71,162 New', de: '71.162 € Neu', ru: '€71 162 новый' },
        estUsedPrice: '€24,900',
        perkLabel: {
          en: '✦ 408 HP / 600 Nm BiTurbo • 4.9 s • S-Class Airmatic',
          de: '✦ 408 PS / 600 Nm Biturbo • 4,9 s • Serien-Airmatic',
          ru: '✦ 408 л.с. / 600 Н·м битурбо • 4,9 с • Airmatic'
        },
        remarkablePositives: {
          en: [
            'Effortless 600 Nm BiTurbo V8 (4.9 s)',
            '540 L boot & 2,100 kg braked towing',
            'Standard Airmatic plushness & 64 dB cabin',
            'More frugal than old 5.5L NA V8',
            'Iconic top non-AMG W212 flagship'
          ],
          de: [
            'Brachialer 600-Nm-Biturbo-V8 (4,9 s)',
            '540 L Kofferraum & 2.100 kg Anhängelast',
            'Serien-Airmatic & 64 dB Oberklasse-Ruhe',
            'Sparsamer als der alte 5.5L-Saug-V8',
            'Top-W212-Flaggschiff unterhalb des AMG'
          ],
          ru: [
            'Мощнейший V8 битурбо 600 Н·м (4,9 с)',
            'Багажник 540 л и прицеп до 2 100 кг',
            'Пневмо Airmatic и тишина 64 дБ',
            'Экономичнее старого 5.5 атмосферника',
            'Топовый W212 до уровня AMG'
          ]
        },
        notableNegatives: {
          en: [
            'Pre-2015 M278 bore-scoring risk (inspect!)',
            'Costly Airmatic air-struts & compressor',
            'High 10.6–11.8 L/100km petrol appetite',
            'Steep 4.7L tax, insurance & brake bills',
            'Always get borescope inspection first'
          ],
          de: [
            'M278-Zylinderlaufbahnen (vor 2015!) prüfen',
            'Teure Airmatic-Luftfedern & Kompressor',
            'Hoher Verbrauch (10,6–11,8 L/100km)',
            'Hohe 4.7L-Steuer, Versicherung & Bremsen',
            'Vor Kauf Endoskopie-Prüfung ratsam'
          ],
          ru: [
            'Риск задиров цилиндров M278 (до 2015)',
            'Дорогая пневмоподвеска Airmatic',
            'Расход 10,6–11,8 л/100 км в жизни',
            'Высокий налог 4,7 л, страховка и тормоза',
            'Обязательна эндоскопия перед покупкой'
          ]
        },
        specOverrides: {
          forcedInduction: '@twinTurbo',
          injection: '@direct',
          timingDrive: '@chain',
          sprint0100: '4.9 s',
          topSpeed: '250 km/h',
          peakTorque: '600 Nm @ 1,600 rpm',
          passingPunch: { en: 'Locomotive 600 Nm V8 BiTurbo', de: 'Brachiale 600 Nm V8-Biturbo', ru: 'Локомотивные 600 Н·м битурбо' },
          towingBraked: '2,100 kg',
          realWorldFuel: '10.6–11.8 L/100km',
          tankRange: '80 L · ~715 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierHigh',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.4,
            badges: {
              en: ['408 HP M278 V8 BiTurbo', 'Mandatory Borescope Pre-2015'],
              de: ['408 PS M278 V8-Biturbo', 'Endoskopie vor 2015 Pflicht'],
              ru: ['M278 V8 Битурбо 408 л.с.', 'Эндоскопия до 2015 обязат.']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M278 DE46 AL · 4,663 cc V8' },
                  {
                    k: 'architecture',
                    v: {
                      en: '90° V8 Twin-Turbo · Direct Injection (408 HP)',
                      de: '90°-V8 Biturbo · Direkteinspritzung (408 PS)',
                      ru: 'V8 90° битурбо · Прямой впрыск (408 л.с.)'
                    }
                  }
                ],
                note: {
                  en: 'Breathtaking 600 Nm acceleration (4.9 s), but pre-2015 Silitec cylinder walls carry real bore-scoring risk — always demand a specialist borescope inspection.',
                  de: 'Atemberaubender 600-Nm-Schub (4,9 s), aber Silitec-Laufbahnen vor 2015 bergen ein reales Risiko — vor Kauf unbedingt endoskopieren lassen.',
                  ru: 'Ураганный разгон (600 Н·м, 4,9 с), но на моторах до 2015 года возможны задиры цилиндров — обязательна эндоскопия.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: '600 Nm Autobahn Missile — Verify Cylinder Walls First',
                strengths: [
                  'Delivers near-AMG 4.9 s thrust with S-Class quietness and standard Airmatic.',
                  'Updated late-2014/2015+ blocks received improved cast-iron cylinder liners.'
                ],
                watchouts: [
                  'Cylinder bore scoring (Silitec) on 2011–2014 cars can trigger €12k+ engine rebuilds.',
                  'Turbo coolant lines, timing-chain check valves, and oil-in-wiring harness leaks require vigilance.'
                ],
                beforeYouBuy: [
                  'Pay for a specialist cylinder borescope inspection before buying any pre-2015 E 500.',
                  'Unplug camshaft adjuster magnets and check for engine oil wicking into the ECU loom.',
                  'Check Airmatic ride height after overnight parking and verify 10k km oil history.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: '8.5 L synthetic oil every 10,000 km',
                    cost: '€260–€360',
                    ifIgnored: 'Turbo & liner wear',
                    damageCost: '€4,000+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: '8× spark plugs & ignition coils',
                    cost: '€480–€780',
                    ifIgnored: 'Boost misfires',
                    damageCost: '€1,400+'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'Turbo coolant lines & cam-magnet harnesses',
                    cost: '€750–€1,400',
                    ifIgnored: 'Oil wicking into ECU',
                    damageCost: '€3,500+'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: '7G-Tronic Plus fluid & filter flush',
                    cost: '€420–€580',
                    ifIgnored: 'High-torque slip',
                    damageCost: '€2,200–€3,200'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'Airmatic air struts & compressor',
                    cost: '€1,500–€3,400',
                    ifIgnored: 'Sagging corners',
                    damageCost: '€4,000+'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'Borescope / high-mileage V8 overhaul',
                    cost: '€1,200–€3,500',
                    ifIgnored: 'Low compression / scoring',
                    damageCost: '€12,000+'
                  }
                ]
              },
              de: {
                headline: '600-Nm-Autobahn-Rakete — Laufbahnen vor Kauf prüfen',
                strengths: [
                  'Fast AMG-Fahrleistungen (4,9 s) bei S-Klasse-Ruhe und Serien-Airmatic.',
                  'Späte 2014/2015er-Blöcke erhielten verbesserte Grauguss-Laufbuchsen.'
                ],
                watchouts: [
                  'Zylinderlaufbahnen (Silitec) bei 2011–2014 können 12.000 €+ Revision kosten.',
                  'Turbo-Kühlleitungen, Kettenspanner-Ventile und Öl im Motorkabelbaum prüfen.'
                ],
                beforeYouBuy: [
                  'Vor Kauf zwingend Endoskopie der Zylinderlaufbahnen durchführen lassen.',
                  'Stecker der Nockenwellenmagnete auf eingedrungenes Öl kontrollieren.',
                  'Airmatic-Höhe nach Standzeit und 10-Tkm-Ölwechselhistorie prüfen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: '8,5 L Öl alle 10.000 km',
                    cost: '260–360 €',
                    ifIgnored: 'Turbo- & Laufbahnverschleiß',
                    damageCost: '4.000 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: '8× Zündkerzen & Zündspulen',
                    cost: '480–780 €',
                    ifIgnored: 'Zündaussetzer unter Last',
                    damageCost: '1.400 €+'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'Turbo-Leitungen & Ölstopp-Kabel',
                    cost: '750–1.400 €',
                    ifIgnored: 'Öl im Steuergerät',
                    damageCost: '3.500 €+'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: '7G-Tronic-Plus-Spülung & Filter',
                    cost: '420–580 €',
                    ifIgnored: 'Ruckeln / Wandler',
                    damageCost: '2.200–3.200 €'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Airmatic-Luftfedern & Kompressor',
                    cost: '1.500–3.400 €',
                    ifIgnored: 'Absackende Federung',
                    damageCost: '4.000 €+'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'Endoskopie / V8-Motorrevision',
                    cost: '1.200–3.500 €',
                    ifIgnored: 'Kompressionsverlust / Fresser',
                    damageCost: '12.000 €+'
                  }
                ]
              },
              ru: {
                headline: 'Ракета на 600 Н·м — сначала проверьте цилиндры',
                strengths: [
                  'Динамика почти на уровне AMG (4,9 с) с тишиной и комфортом Airmatic.',
                  'Поздние блоки 2014–2015 гг. получили улучшенные чугунные гильзы.'
                ],
                watchouts: [
                  'Задиры стенок цилиндров (Silitec) на 2011–2014 гг. грозят капремонтом.',
                  'Проверяйте трубки охлаждения турбин, натяжители и масло в проводке ЭБУ.'
                ],
                beforeYouBuy: [
                  'Обязательно сделайте эндоскопию цилиндров перед покупкой версии до 2015 г.',
                  'Снимите разъёмы магнитов распредвалов — нет ли масла в жгуте проводки.',
                  'Проверьте высоту Airmatic после ночи и замену масла каждые 10 тыс. км.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: '8,5 л масла раз в 10 тыс. км',
                    cost: '€260–360',
                    ifIgnored: 'Износ турбин и стенок',
                    damageCost: '€4 000+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: '8 свечей и катушки',
                    cost: '€480–780',
                    ifIgnored: 'Пропуски под наддувом',
                    damageCost: '€1 400+'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Трубки турбин и маслостоп-кабели',
                    cost: '€750–1 400',
                    ifIgnored: 'Масло в проводке ЭБУ',
                    damageCost: '€3 500+'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Замена масла 7G-Tronic Plus',
                    cost: '€420–580',
                    ifIgnored: 'Износ под 600 Н·м',
                    damageCost: '€2 200–3 200'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Пневмостойки и компрессор Airmatic',
                    cost: '€1 500–3 400',
                    ifIgnored: 'Падение кузова',
                    damageCost: '€4 000+'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Эндоскопия / ревизия V8',
                    cost: '€1 200–3 500',
                    ifIgnored: 'Задиры / капитальный ремонт',
                    damageCost: '€12 000+'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 9.9,
            badges: {
              en: ['600 Nm @ 1,600 rpm', 'Effortless Sub-5s Rocket'],
              de: ['600 Nm ab 1.600/min', 'Müheloser Unter-5s-Schub'],
              ru: ['600 Н·м @ 1 600 об/мин', 'Разгон быстрее 5 секунд']
            }
          },
          transmissionDriveline: {
            score: 8.6,
            badges: {
              en: ['Strong 7G-Tronic Plus', '55,000 km ATF Flush'],
              de: ['Starke 7G-Tronic Plus', '55.000 km Ölwechsel'],
              ru: ['Крепкая 7G-Tronic Plus', 'Смена масла раз в 55 тыс.']
            }
          },
          buildQualityRust: {
            score: 8.1,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 7.5,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 9.5,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Standard Airmatic Air'],
              de: ['~65 dB Autobahn-Ruhe', 'Serien-Airmatic-Luftfeder'],
              ru: ['~65 дБ тишина на трассе', 'Пневмоподвеска Airmatic']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 9.1,
            badges: {
              en: ['2,100 kg Braked Towing', '530 kg Payload · 100 kg Roof'],
              de: ['2.100 kg Anhängelast', '530 kg Zuladung · 100 kg Dach'],
              ru: ['2 100 кг прицеп', '530 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 9.8,
            badges: {
              en: ['0–100 km/h: 4.9 s', '250 km/h Top Speed'],
              de: ['0–100 km/h: 4,9 s', '250 km/h Spitze'],
              ru: ['0–100 км/ч: 4,9 s', 'Макс. 250 km/h']
            }
          },
          handlingAgility: {
            score: 8.2,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~34.0 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~34,0 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~34,0 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 2.5,
            badges: {
              en: ['10.6–11.8 L/100km', '80 L · ~715 km'],
              de: ['10,6–11,8 L/100km', '80 L · ~715 km'],
              ru: ['10,6–11,8 л/100 км', '80 л · ~715 км']
            }
          },
          taxInsuranceNorm: {
            score: 3.4,
            badges: {
              en: ['4.7L High Displacement Tax', 'High V8 Insurance Tier'],
              de: ['Hohe 4.7L-Hubraumsteuer', 'Hohe V8-Versicherung'],
              ru: ['Высокий налог за 4,7 л', 'Дорогая страховка V8']
            }
          },
          maintenanceRepairCosts: {
            score: 6.1,
            badges: {
              en: ['Airmatic + BiTurbo V8 Costs', 'Borescope Before Buying'],
              de: ['Airmatic + V8-Biturbo-Kosten', 'Vor Kauf endoskopieren'],
              ru: ['Расходы Airmatic + V8', 'Обязательна эндоскопия']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic Plus Automatic Fluid & Filter (every 50–60,000 km)',
                    de: '7G-Tronic-Getriebeölspülung (alle 50–60.000 km)',
                    ru: 'Замена масла в АКПП 7G-Tronic (раз в 50–60 тыс. км)'
                  },
                  interval: { en: '55,000 km / 4 yrs', de: '55.000 km / 4 J.', ru: '55 тыс. км / 4 г.' },
                  cost: '€420–€580'
                },
                {
                  item: {
                    en: '8× Spark Plugs, Coils & Brake Discs/Pads',
                    de: '8× Zündkerzen, Spulen & große Bremsanlage',
                    ru: '8 свечей зажигания, катушки и крупные тормоза'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€650–€1,150'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'Airmatic Air-Spring Struts & Compressor (standard on E 500)',
                    de: 'Airmatic-Luftfederbeine & Kompressor (Serie beim E 500)',
                    ru: 'Пневмобаллоны Airmatic и компрессор (стандарт на E 500)'
                  },
                  interval: { en: '110–170k km', de: '110–170 Tkm', ru: '110–170 тыс. км' },
                  cost: '€1,400–€3,200'
                },
                {
                  item: {
                    en: 'Oil-to-Water Cooler Leaks / M278 Bore-Scoring Check',
                    de: 'Ölkühler-Dichtungen / M278-Zylinderlaufbahn-Prüfung',
                    ru: 'Утечки маслоохладителя / эндоскопия цилиндров M278'
                  },
                  interval: { en: '100–160k km', de: '100–160 Tkm', ru: '100–160 тыс. км' },
                  cost: '€900–€3,500+'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.3,
            badges: {
              en: ['Top Non-AMG W212 Flagship', 'Strong Enthusiast Value'],
              de: ['Top-W212 unterhalb AMG', 'Sehr gefragter V8'],
              ru: ['Топовый не-AMG W212', 'Высокий спрос энтузиастов']
            }
          }
        }
      },
      {
        id: 'e200-cdi',
        engineRef: 'mb-2.1-om651-136',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€10,200',
            specOverrides: { sprint0100: '9.9 s', topSpeed: '210 km/h', realWorldFuel: '5.4–6.2 L/100km' },
            subStatDeltas: {
              efficiencyFuel: {
                score: 7.8,
                badges: { en: ['5.4–6.2 L/100km (6-MT)'], de: ['5,4–6,2 L/100km (6-MT)'], ru: ['5,4–6,2 л/100 км (6-MT)'] }
              }
            }
          }
        ],
        buyerFitGroup: 'diesel-4',
        dossierGroup: 'exec-diesel',
        isDefault: false,
        fuelType: 'diesel',
        hp: 136,
        shortTitle: 'E 200 CDI / BlueTEC',
        fullName: '2009-2016 Mercedes-Benz E 200 CDI / BlueTEC (W212)',
        engineBadge: 'E 200 CDI / BlueTEC • 136 HP',
        engineSubLabel: {
          en: '2.1L OM651 (09/2009–03/2016) • 6-MT / 7G-Plus',
          de: '2.1L OM651 (09/2009–03/2016) • 6-Gang / 7G-Plus',
          ru: '2.1L OM651 (09/2009–03/2016) • 6-МКПП / 7G-Plus'
        },
        rarityLabel: { en: 'TAXI MARATHONER', de: 'TAXI-DAUERLÄUFER', ru: 'ЛЕГЕНДА ТАКСИ' },
        originalMsrp: { en: '€41,174 New', de: '41.174 € Neu', ru: '€41 174 новый' },
        estUsedPrice: '€10,900',
        perkLabel: {
          en: '✦ 500,000+ km Taxi Proven • 360 Nm • 5.6–6.4 L/100km',
          de: '✦ 500.000+ km Taxi-erprobt • 360 Nm • 5,6–6,4 L',
          ru: '✦ Проверен такси 500 тыс.+ • 360 Н·м • 5,6–6,4 л'
        },
        remarkablePositives: {
          en: [
            'Legendary 500,000+ km OM651 taxi longevity',
            'Robust 360 Nm low-end torque pull',
            '540 L boot & 2,100 kg braked towing',
            'Quiet 65 dB cruiser with 980+ km range',
            'Ultra-frugal 5.6–6.4 L/100km economy'
          ],
          de: [
            'Legendäre 500.000+ km Taxi-Lebensdauer',
            'Souveräne 360 Nm Drehmoment ab 1.600/min',
            '540 L Kofferraum & 2.100 kg Anhängelast',
            'Ruhige 65 dB & 980+ km Reichweite',
            'Sparsame 5,6–6,4 L/100km im Mix'
          ],
          ru: [
            'Легендарный ресурс такси 500 000+ км',
            'Уверенные 360 Н·м тяги с низов',
            'Багажник 540 л и прицеп до 2 100 кг',
            'Тишина 65 дБ и запас 980+ км',
            'Экономичные 5,6–6,4 л/100 км'
          ]
        },
        notableNegatives: {
          en: [
            'Rear OM651 chain tensioner & coolant flange',
            'Modest 9.9 s sprint & 136 HP top end',
            'Coarse cold diesel clatter at idle',
            'Many high-mileage ex-taxis on market',
            'Check BlueTEC NOx sensors (2014+)'
          ],
          de: [
            'OM651-Heckkette & Kühlwasserflansch',
            'Gemächliche 9,9 s & nur 136 PS obenrum',
            'Rauer kalter Diesel-Leerlaufklang',
            'Viele Ex-Taxis mit sehr hohen Laufleistungen',
            'NOx-Sensoren bei BlueTEC (ab 2014) prüfen'
          ],
          ru: [
            'Задняя цепь OM651 и фланец ОЖ',
            'Неспешный разгон 9,9 с и 136 л.с.',
            'Грубоватый звук на холодную',
            'Много бывших такси с огромным пробегом',
            'Проверять датчики NOx на BlueTEC (2014+)'
          ]
        },
        specOverrides: {
          sprint0100: '9.9 s',
          topSpeed: '210 km/h',
          towingBraked: '2,100 kg',
          realWorldFuel: '5.6–6.4 L/100km',
          tankRange: '59 L · ~985 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.6,
            badges: {
              en: ['Smooth 7G-Tronic Plus', '60,000 km ATF Flush'],
              de: ['Sanfte 7G-Tronic Plus', '60.000 km Ölwechsel'],
              ru: ['Плавная 7G-Tronic Plus', 'Смена масла раз в 60 тыс.']
            }
          },
          buildQualityRust: {
            score: 7.9,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 7.9,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 8.9,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 9.1,
            badges: {
              en: ['2,100 kg Braked Towing', '555 kg Payload · 100 kg Roof'],
              de: ['2.100 kg Anhängelast', '555 kg Zuladung · 100 kg Dach'],
              ru: ['2 100 кг прицеп', '555 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 6.3,
            badges: {
              en: ['0–100 km/h: 9.9 s', '210 km/h Top Speed'],
              de: ['0–100 km/h: 9,9 s', '210 km/h Spitze'],
              ru: ['0–100 км/ч: 9,9 s', 'Макс. 210 km/h']
            }
          },
          handlingAgility: {
            score: 7.7,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~35.4 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~35,4 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~35,4 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 7.6,
            badges: {
              en: ['5.6–6.4 L/100km', '59 L · ~985 km'],
              de: ['5,6–6,4 L/100km', '59 L · ~985 km'],
              ru: ['5,6–6,4 л/100 км', '59 л · ~985 км']
            }
          },
          taxInsuranceNorm: {
            score: 6.2,
            badges: {
              en: ['2.1L Diesel Tax', 'Affordable Fleet Insurance'],
              de: ['2.1L-Dieselsteuer', 'Günstige Versicherung'],
              ru: ['Налог за дизель 2,1 л', 'Умеренная страховка']
            }
          },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: {
              en: ['Abundant Taxi Parts', 'Watch Coolant Flange'],
              de: ['Günstige Taxi-Teile', 'Kühlwasserflansch prüfen'],
              ru: ['Доступные запчасти', 'Следить за фланцем ОЖ']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic Plus Automatic Fluid & Filter (every 60,000 km)',
                    de: '7G-Tronic-Plus-Getriebeölspülung inkl. Filter (alle 60.000 km)',
                    ru: 'Замена масла и фильтра в АКПП 7G-Tronic Plus (раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€380–€520'
                },
                {
                  item: {
                    en: 'Fuel Filter with Water Separator & Coolant Flush',
                    de: 'Kraftstofffilter mit Wasserabscheider & Kühlmittelwechsel',
                    ru: 'Топливный фильтр с датчиком воды и замена антифриза'
                  },
                  interval: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 J.', ru: '60 тыс. км / 3 г.' },
                  cost: '€160–€260'
                },
                {
                  item: {
                    en: 'Rear Differential Oil & Front Control-Arm Check',
                    de: 'Hinterachs-Differenzialöl & Querlenker-Prüfung',
                    ru: 'Масло в заднем редукторе и ревизия рычагов'
                  },
                  interval: { en: '100,000 km', de: '100.000 km', ru: '100 тыс. км' },
                  cost: '€140–€240'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'OM651 Rear Timing Chain Tensioner & Plastic Coolant Flange',
                    de: 'OM651 hinterer Kettenspanner & Kunststoff-Kühlwasserflansch',
                    ru: 'Задний натяжитель цепи OM651 и пластиковый фланец ОЖ'
                  },
                  interval: { en: '140–220k km', de: '140–220 Tkm', ru: '140–220 тыс. км' },
                  cost: '€950–€1,950'
                },
                {
                  item: {
                    en: 'Rear Subframe Corrosion (covered under Mercedes goodwill in many cases)',
                    de: 'Hinterachsträger-Korrosion (oft Kulanz bei Mercedes-Benz)',
                    ru: 'Коррозия заднего подрамника (часто меняется по куланцу Mercedes)'
                  },
                  interval: { en: '10+ yrs', de: 'ab 10 J.', ru: '10+ лет' },
                  cost: '€1,400–€2,400'
                },
                {
                  item: {
                    en: 'NOx Sensors (BlueTEC Euro 6 versions) & EGR Cooler',
                    de: 'NOx-Sensoren (BlueTEC Euro 6) & AGR-Kühler',
                    ru: 'Датчики NOx (версии BlueTEC Euro 6) и охладитель EGR'
                  },
                  interval: { en: '120–180k km', de: '120–180 Tkm', ru: '120–180 тыс. км' },
                  cost: '€650–€1,300'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8,
            badges: {
              en: ['Endless Used Demand', 'Easy Resale in Europe'],
              de: ['Riesige Nachfrage', 'Sehr leichter Wiederverkauf'],
              ru: ['Огромный спрос', 'Быстрая продажа']
            }
          }
        }
      },
      {
        id: 'e220-cdi-bluetec',
        engineRef: 'mb-2.1-om651-170',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true },
          {
            id: '9g-tronic',
            estUsedPrice: '€15,800',
            specOverrides: { sprint0100: '8.2 s', topSpeed: '227 km/h', realWorldFuel: '5.1–5.9 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 7.2,
                badges: {
                  en: ['0–100 km/h: 8.2 s (9G-AT)', '227 km/h Top Speed'],
                  de: ['0–100 km/h: 8,2 s (9G-AT)', '227 km/h Spitze'],
                  ru: ['0–100 км/ч: 8,2 s (9G-AT)', 'Макс. 227 km/h']
                }
              },
              efficiencyFuel: {
                score: 8.1,
                badges: { en: ['5.1–5.9 L/100km (9G-AT)'], de: ['5,1–5,9 L/100km (9G-AT)'], ru: ['5,1–5,9 л/100 км (9G-AT)'] }
              }
            }
          },
          {
            id: '6-mt',
            estUsedPrice: '€12,800',
            specOverrides: { sprint0100: '8.4 s', topSpeed: '227 km/h', realWorldFuel: '5.3–6.1 L/100km' },
            subStatDeltas: {
              efficiencyFuel: {
                score: 7.9,
                badges: { en: ['5.3–6.1 L/100km (6-MT)'], de: ['5,3–6,1 L/100km (6-MT)'], ru: ['5,3–6,1 л/100 км (6-MT)'] }
              }
            }
          }
        ],
        buyerFitGroup: 'diesel-4',
        dossierGroup: 'exec-diesel',
        isDefault: true,
        fuelType: 'diesel',
        hp: 170,
        shortTitle: 'E 220 CDI / BlueTEC',
        fullName: '2009-2016 Mercedes-Benz E 220 CDI / BlueTEC (W212)',
        engineBadge: 'E 220 CDI / BlueTEC • 170 HP',
        engineSubLabel: {
          en: '2.1L OM651 (03/2009–03/2016) • 6-MT / 7G / 9G',
          de: '2.1L OM651 (03/2009–03/2016) • 6-Gang / 7G / 9G',
          ru: '2.1L OM651 (03/2009–03/2016) • 6-МКПП / 7G / 9G'
        },
        rarityLabel: { en: 'DEFINITIVE BESTSELLER', de: 'UNANGEFOCHTENER BESTSELLER', ru: 'ГЛАВНЫЙ БЕСТСЕЛЛЕР' },
        originalMsrp: { en: '€43,673 New', de: '43.673 € Neu', ru: '€43 673 новый' },
        estUsedPrice: '€13,900',
        perkLabel: {
          en: '✦ #1 W212 Pick • 400 Nm Bi-Turbo • Optional 9G-Tronic',
          de: '✦ #1 W212-Tipp • 400 Nm Bi-Turbo • Optional 9G-Tronic',
          ru: '✦ #1 выбор W212 • 400 Н·м би-турбо • Опция 9G-Tronic'
        },
        remarkablePositives: {
          en: [
            'Unmatched 400,000+ km OM651 endurance',
            'Instant 400 Nm Bi-Turbo pull from 1,400',
            '540 L boot & 2,100 kg braked towing',
            'Optional 9G-Tronic (2014+) & 65 dB hush',
            'Stellar 5.5–6.3 L/100km & top resale'
          ],
          de: [
            'Unübertroffene 400.000+ km OM651-Haltbarkeit',
            'Sofortige 400 Nm Bi-Turbo ab 1.400/min',
            '540 L Kofferraum & 2.100 kg Anhängelast',
            'Optional 9G-Tronic (ab 2014) & 65 dB Ruhe',
            'Starke 5,5–6,3 L/100km & Top-Werterhalt'
          ],
          ru: [
            'Феноменальный ресурс OM651 (400 тыс.+)',
            'Мгновенные 400 Н·м би-турбо с 1 400',
            'Багажник 540 л и прицеп до 2 100 кг',
            'Опциональная 9G-Tronic (2014+) и 65 дБ',
            'Расход 5,5–6,3 л/100 км и топ-ликвидность'
          ]
        },
        notableNegatives: {
          en: [
            'Check OM651 rear timing chain at cold start',
            'Plastic coolant flange leaks past 120k km',
            'Coarse 4-cylinder diesel idle when cold',
            'BlueTEC NOx sensors pricey on 2014+ cars',
            'Watch rear subframe corrosion on older units'
          ],
          de: [
            'OM651-Heckkette beim Kaltstart anhören',
            'Kunststoff-Kühlwasserflansch ab 120 Tkm',
            'Rauer 4-Zyl.-Diesel-Klang im Kaltlauf',
            'BlueTEC-NOx-Sensoren (ab 2014) teuer',
            'Hinterachsträger auf Rost prüfen'
          ],
          ru: [
            'Слушать заднюю цепь OM651 на холодную',
            'Фланец ОЖ часто течёт после 120 тыс.',
            'Шумноватая работа 4-цил. дизеля',
            'Датчики NOx на BlueTEC (2014+) дорогие',
            'Проверять задний подрамник на коррозию'
          ]
        },
        specOverrides: {
          sprint0100: '8.4 s',
          topSpeed: '227 km/h',
          towingBraked: '2,100 kg',
          realWorldFuel: '5.5–6.3 L/100km',
          tankRange: '59 L · ~1,000 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.8,
            badges: {
              en: ['7G-Plus or 9G-Tronic', '60,000 km ATF Flush'],
              de: ['7G-Plus oder 9G-Tronic', '60.000 km Ölwechsel'],
              ru: ['7G-Plus или 9G-Tronic', 'Смена масла раз в 60 тыс.']
            }
          },
          buildQualityRust: {
            score: 8,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 7.9,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 9,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 9.1,
            badges: {
              en: ['2,100 kg Braked Towing', '555 kg Payload · 100 kg Roof'],
              de: ['2.100 kg Anhängelast', '555 kg Zuladung · 100 kg Dach'],
              ru: ['2 100 кг прицеп', '555 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 7.5,
            badges: {
              en: ['0–100 km/h: 8.4 s', '227 km/h Top Speed'],
              de: ['0–100 km/h: 8,4 s', '227 km/h Spitze'],
              ru: ['0–100 км/ч: 8,4 s', 'Макс. 227 km/h']
            }
          },
          handlingAgility: {
            score: 7.9,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~35.0 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~35,0 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~35,0 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 7.7,
            badges: {
              en: ['5.5–6.3 L/100km', '59 L · ~1,000 km'],
              de: ['5,5–6,3 L/100km', '59 L · ~1.000 km'],
              ru: ['5,5–6,3 л/100 км', '59 л · ~1 000 км']
            }
          },
          taxInsuranceNorm: {
            score: 6.1,
            badges: {
              en: ['Euro 6 BlueTEC Available', '2.1L Diesel Tax'],
              de: ['Euro-6-BlueTEC verfügbar', '2.1L-Dieselsteuer'],
              ru: ['Доступен Euro 6 BlueTEC', 'Налог за дизель 2,1 л']
            }
          },
          maintenanceRepairCosts: {
            score: 8.1,
            badges: {
              en: ['Best Parts Availability', 'Proven Taxi Mechanics'],
              de: ['Beste Teileversorgung', 'Bewährte Taxi-Technik'],
              ru: ['Отличная доступность деталей', 'Проверенная база такси']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic Plus Automatic Fluid & Filter (every 60,000 km)',
                    de: '7G-Tronic-Plus-Getriebeölspülung inkl. Filter (alle 60.000 km)',
                    ru: 'Замена масла и фильтра в АКПП 7G-Tronic Plus (раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€380–€520'
                },
                {
                  item: {
                    en: 'Fuel Filter with Water Separator & Coolant Flush',
                    de: 'Kraftstofffilter mit Wasserabscheider & Kühlmittelwechsel',
                    ru: 'Топливный фильтр с датчиком воды и замена антифриза'
                  },
                  interval: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 J.', ru: '60 тыс. км / 3 г.' },
                  cost: '€160–€260'
                },
                {
                  item: {
                    en: 'Rear Differential Oil & Front Control-Arm Check',
                    de: 'Hinterachs-Differenzialöl & Querlenker-Prüfung',
                    ru: 'Масло в заднем редукторе и ревизия рычагов'
                  },
                  interval: { en: '100,000 km', de: '100.000 km', ru: '100 тыс. км' },
                  cost: '€140–€240'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'OM651 Rear Timing Chain Tensioner & Plastic Coolant Flange',
                    de: 'OM651 hinterer Kettenspanner & Kunststoff-Kühlwasserflansch',
                    ru: 'Задний натяжитель цепи OM651 и пластиковый фланец ОЖ'
                  },
                  interval: { en: '140–220k km', de: '140–220 Tkm', ru: '140–220 тыс. км' },
                  cost: '€950–€1,950'
                },
                {
                  item: {
                    en: 'Rear Subframe Corrosion (covered under Mercedes goodwill in many cases)',
                    de: 'Hinterachsträger-Korrosion (oft Kulanz bei Mercedes-Benz)',
                    ru: 'Коррозия заднего подрамника (часто меняется по куланцу Mercedes)'
                  },
                  interval: { en: '10+ yrs', de: 'ab 10 J.', ru: '10+ лет' },
                  cost: '€1,400–€2,400'
                },
                {
                  item: {
                    en: 'NOx Sensors (BlueTEC Euro 6 versions) & EGR Cooler',
                    de: 'NOx-Sensoren (BlueTEC Euro 6) & AGR-Kühler',
                    ru: 'Датчики NOx (версии BlueTEC Euro 6) и охладитель EGR'
                  },
                  interval: { en: '120–180k km', de: '120–180 Tkm', ru: '120–180 тыс. км' },
                  cost: '€650–€1,300'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.2,
            badges: {
              en: ['Fastest-Selling W212', 'Benchmark Used Liquidity'],
              de: ['Meistgesuchter W212', 'Top-Wiederverkauf'],
              ru: ['Самый ликвидный W212', 'Мгновенная продажа']
            }
          }
        }
      },
      {
        id: 'e250-cdi-bluetec',
        engineRef: 'mb-2.1-om651-204',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€13,400',
            specOverrides: { sprint0100: '7.5 s', topSpeed: '242 km/h', realWorldFuel: '5.6–6.4 L/100km' },
            subStatDeltas: {
              efficiencyFuel: {
                score: 7.6,
                badges: { en: ['5.6–6.4 L/100km (6-MT)'], de: ['5,6–6,4 L/100km (6-MT)'], ru: ['5,6–6,4 л/100 км (6-MT)'] }
              }
            }
          }
        ],
        buyerFitGroup: 'diesel-4',
        dossierGroup: 'exec-diesel',
        isDefault: false,
        fuelType: 'diesel',
        hp: 204,
        shortTitle: 'E 250 CDI / BlueTEC',
        fullName: '2009-2016 Mercedes-Benz E 250 CDI / BlueTEC (W212)',
        engineBadge: 'E 250 CDI / BlueTEC • 204 HP',
        engineSubLabel: {
          en: '2.1L OM651 (03/2009–03/2016) • 6-MT / 7G-Plus',
          de: '2.1L OM651 (03/2009–03/2016) • 6-Gang / 7G-Plus',
          ru: '2.1L OM651 (03/2009–03/2016) • 6-МКПП / 7G-Plus'
        },
        rarityLabel: { en: 'TORQUE MONSTER 4-CYL', de: 'DREHMOMENT-HAMMER', ru: 'ДИЗЕЛЬНЫЙ МОНСТР' },
        originalMsrp: { en: '€48,374 New', de: '48.374 € Neu', ru: '€48 374 новый' },
        estUsedPrice: '€14,900',
        perkLabel: {
          en: '✦ 500 Nm From 4 Cylinders • 7.5 s • 5.8–6.6 L/100km',
          de: '✦ 500 Nm aus 4 Zylindern • 7,5 s • 5,8–6,6 L',
          ru: '✦ 500 Н·м из 4 цилиндров • 7,5 с • 5,8–6,6 л'
        },
        remarkablePositives: {
          en: [
            'Post-2012 Delphi-updated OM651 durability',
            'Ferocious 500 Nm torque & 7.5 s sprint',
            '540 L boot & 2,100 kg braked towing',
            'Effortless 65 dB Autobahn overtaker',
            '4-cyl 5.8–6.6 L/100km V6-rivaling pace'
          ],
          de: [
            'Solide ab 2012 (überarb. Injektoren)',
            'Brachiale 500 Nm & 7,5 s auf 100 km/h',
            '540 L Kofferraum & 2.100 kg Anhängelast',
            'Souveräner 65-dB-Autobahn-Sprinter',
            '5,8–6,6 L/100km trotz V6-Durchzug'
          ],
          ru: [
            'Надёжен с 2012 г. (новые форсунки)',
            'Ураганные 500 Н·м и 7,5 с до 100 км/ч',
            'Багажник 540 л и прицеп до 2 100 кг',
            'Уверенный обгон на трассе (65 дБ)',
            'Расход 5,8–6,6 л при тяге как у V6'
          ]
        },
        notableNegatives: {
          en: [
            'High specific output — 15k km oil vital',
            'Early 2009–11 piezo injector recall check',
            'Audible 4-cylinder thrum under load',
            'Rear chain tensioner & coolant flange',
            'NOx sensors on BlueTEC Euro 6 models'
          ],
          de: [
            'Hohe Literleistung — Öl alle 15 Tkm Pflicht',
            'Frühe 2009–11 auf Injektor-Rückruf prüfen',
            'Kerniger 4-Zyl.-Klang unter Volllast',
            'Heckkettenspanner & Kühlwasserflansch',
            'NOx-Sensoren bei BlueTEC Euro 6'
          ],
          ru: [
            'Высокая форсировка — масло каждые 15 тыс.',
            'Ранние 2009–11: проверить замену форсунок',
            'Громковатый 4-цил. звук под нагрузкой',
            'Задний натяжитель цепи и фланец ОЖ',
            'Датчики NOx на версиях BlueTEC'
          ]
        },
        specOverrides: {
          sprint0100: '7.5 s',
          topSpeed: '242 km/h',
          towingBraked: '2,100 kg',
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '59 L · ~950 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.7,
            badges: {
              en: ['Smooth 7G-Tronic Plus', '60,000 km ATF Flush'],
              de: ['Sanfte 7G-Tronic Plus', '60.000 km Ölwechsel'],
              ru: ['Плавная 7G-Tronic Plus', 'Смена масла раз в 60 тыс.']
            }
          },
          buildQualityRust: {
            score: 8,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 7.9,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 9,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 9.1,
            badges: {
              en: ['2,100 kg Braked Towing', '555 kg Payload · 100 kg Roof'],
              de: ['2.100 kg Anhängelast', '555 kg Zuladung · 100 kg Dach'],
              ru: ['2 100 кг прицеп', '555 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 8.2,
            badges: {
              en: ['0–100 km/h: 7.5 s', '242 km/h Top Speed'],
              de: ['0–100 km/h: 7,5 s', '242 km/h Spitze'],
              ru: ['0–100 км/ч: 7,5 s', 'Макс. 242 km/h']
            }
          },
          handlingAgility: {
            score: 8,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~34.8 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~34,8 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~34,8 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 7.4,
            badges: {
              en: ['5.8–6.6 L/100km', '59 L · ~950 km'],
              de: ['5,8–6,6 L/100km', '59 L · ~950 km'],
              ru: ['5,8–6,6 л/100 км', '59 л · ~950 км']
            }
          },
          taxInsuranceNorm: {
            score: 5.9,
            badges: {
              en: ['Euro 6 BlueTEC Available', '2.1L High-Output Diesel'],
              de: ['Euro-6-BlueTEC verfügbar', '2.1L Top-Dieselsteuer'],
              ru: ['Доступен Euro 6 BlueTEC', 'Налог за 2,1 л дизель']
            }
          },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: {
              en: ['15k km Oil Mandatory', 'Twin-Turbo Upkeep Tier'],
              de: ['15-Tkm-Ölwechsel Pflicht', 'Bi-Turbo-Wartung'],
              ru: ['Масло строго раз в 15 тыс.', 'Сервис би-турбо']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic Plus Automatic Fluid & Filter (every 60,000 km)',
                    de: '7G-Tronic-Plus-Getriebeölspülung inkl. Filter (alle 60.000 km)',
                    ru: 'Замена масла и фильтра в АКПП 7G-Tronic Plus (раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€380–€520'
                },
                {
                  item: {
                    en: 'Fuel Filter with Water Separator & Coolant Flush',
                    de: 'Kraftstofffilter mit Wasserabscheider & Kühlmittelwechsel',
                    ru: 'Топливный фильтр с датчиком воды и замена антифриза'
                  },
                  interval: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 J.', ru: '60 тыс. км / 3 г.' },
                  cost: '€160–€260'
                },
                {
                  item: {
                    en: 'Rear Differential Oil & Front Control-Arm Check',
                    de: 'Hinterachs-Differenzialöl & Querlenker-Prüfung',
                    ru: 'Масло в заднем редукторе и ревизия рычагов'
                  },
                  interval: { en: '100,000 km', de: '100.000 km', ru: '100 тыс. км' },
                  cost: '€140–€240'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'OM651 Rear Timing Chain Tensioner & Plastic Coolant Flange',
                    de: 'OM651 hinterer Kettenspanner & Kunststoff-Kühlwasserflansch',
                    ru: 'Задний натяжитель цепи OM651 и пластиковый фланец ОЖ'
                  },
                  interval: { en: '140–220k km', de: '140–220 Tkm', ru: '140–220 тыс. км' },
                  cost: '€950–€1,950'
                },
                {
                  item: {
                    en: 'Rear Subframe Corrosion (covered under Mercedes goodwill in many cases)',
                    de: 'Hinterachsträger-Korrosion (oft Kulanz bei Mercedes-Benz)',
                    ru: 'Коррозия заднего подрамника (часто меняется по куланцу Mercedes)'
                  },
                  interval: { en: '10+ yrs', de: 'ab 10 J.', ru: '10+ лет' },
                  cost: '€1,400–€2,400'
                },
                {
                  item: {
                    en: 'NOx Sensors (BlueTEC Euro 6 versions) & EGR Cooler',
                    de: 'NOx-Sensoren (BlueTEC Euro 6) & AGR-Kühler',
                    ru: 'Датчики NOx (версии BlueTEC Euro 6) и охладитель EGR'
                  },
                  interval: { en: '120–180k km', de: '120–180 Tkm', ru: '120–180 тыс. км' },
                  cost: '€650–€1,300'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.2,
            badges: {
              en: ['High Autobahn Demand', 'Strong Resale Values'],
              de: ['Hohe Langstrecken-Nachfrage', 'Starker Werterhalt'],
              ru: ['Спрос дальнобойщиков', 'Хорошо держит цену']
            }
          }
        }
      },
      {
        id: 'e300-bluetec-hybrid',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true }
        ],
        buyerFitGroup: 'diesel-hybrid',
        dossierGroup: 'exec-diesel',
        isDefault: false,
        fuelType: 'hybrid',
        hp: 231,
        shortTitle: 'E 300 BlueTEC Hybrid',
        fullName: '2012-2015 Mercedes-Benz E 300 BlueTEC Hybrid (W212)',
        engineBadge: 'E 300 BlueTEC Hybrid • 231 HP',
        engineSubLabel: {
          en: '2.1L OM651 + 20 kW E-Motor (06/2012–03/2015) • 7G',
          de: '2.1L OM651 + 20 kW E-Motor (06/2012–03/2015) • 7G',
          ru: '2.1L OM651 + 20 кВт Эл. мотор (06/2012–03/2015) • 7G'
        },
        rarityLabel: { en: 'EFFICIENCY FLAGSHIP', de: 'SPAR-FLAGGSCHIFF', ru: 'ЧЕМПИОН ЭКОНОМИИ' },
        originalMsrp: { en: '€51,765 New', de: '51.765 € Neu', ru: '€51 765 новый' },
        estUsedPrice: '€14,800',
        perkLabel: {
          en: '✦ 4.8–5.6 L/100km Diesel-Hybrid • 1,130 km Range • 500 Nm',
          de: '✦ 4,8–5,6 L Diesel-Hybrid • 1.130 km Reichweite • 500 Nm',
          ru: '✦ 4,8–5,6 л Дизель-Гибрид • 1 130 км запас • 500 Н·м'
        },
        remarkablePositives: {
          en: [
            'OM651 diesel block + electric glide assist',
            '7.5 s sprint with 500 Nm diesel punch',
            'Full 540 L boot (battery sits up front)',
            'Whisper-quiet electric sailing & 65 dB',
            'Lowest W212 fuel bill (4.8–5.6 L/100km)'
          ],
          de: [
            'OM651-Diesel plus E-Segelunterstützung',
            '7,5 s Sprint dank 500 Nm Dieselkraft',
            'Volle 540 L Kofferraum (Akku im Motorraum)',
            'Lautloses E-Segeln & 65 dB Ruhe',
            'Sparsamster W212 überhaupt (4,8–5,6 L)'
          ],
          ru: [
            'Дизель OM651 плюс помощь электромотора',
            '7,5 с до 100 при тяге 500 Н·м',
            'Полные 540 л багажника (АКБ спереди)',
            'Бесшумный ход накатом и 65 дБ',
            'Самый экономичный W212 (4,8–5,6 л)'
          ]
        },
        notableNegatives: {
          en: [
            'Aging HV lithium battery & inverter cost',
            'Reduced 300 kg towing rating vs. ICE',
            'Complex hybrid cooling & DC-DC hardware',
            'Specialist diagnostics required for HV faults',
            'Rare unit with slower niche resale'
          ],
          de: [
            'Alternde HV-Batterie & teurer Inverter',
            'Geringere Anhängelast (nur 300 kg!)',
            'Komplexe Hybrid-Kühlung & DC-DC-Wandler',
            'Spezialwerkstatt bei HV-Fehlern nötig',
            'Seltene Nische beim Wiederverkauf'
          ],
          ru: [
            'Старение ВВБ и дорогой инвертор',
            'Сниженный прицеп (всего 300 кг!)',
            'Сложное охлаждение и DC-DC модуль',
            'Нужны специалисты по гибридной части',
            'Узкая ниша при перепродаже'
          ]
        },
        specOverrides: {
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          timingDrive: '@chain',
          sprint0100: '7.5 s',
          topSpeed: '242 km/h',
          peakTorque: '500 Nm + 250 Nm E-Assist',
          passingPunch: { en: 'Instant E-Motor + 500 Nm', de: 'Sofortiger E-Boost + 500 Nm', ru: 'Электробуст + 500 Н·м' },
          towingBraked: '300 kg',
          realWorldFuel: '4.8–5.6 L/100km',
          tankRange: '59 L · ~1,130 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierMod',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.3,
            badges: {
              en: ['231 HP Diesel-Hybrid System', 'Check HV Battery Health First'],
              de: ['231 PS Diesel-Hybrid-System', 'HV-Akku-Zustand genau prüfen'],
              ru: ['Дизель-гибрид 231 л.с.', 'Проверить здоровье ВВБ']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'OM651 DE22 LA + 20 kW E-Motor' },
                  {
                    k: 'architecture',
                    v: {
                      en: '2.1L Bi-Turbo Diesel + Parallel E-Motor',
                      de: '2.1L Bi-Turbo Diesel + Parallel-E-Motor',
                      ru: '2.1L би-турбо дизель + электромотор'
                    }
                  }
                ],
                note: {
                  en: 'Astounding 4.8–5.6 L/100km range champion, but aging high-voltage lithium-ion packs and inverters can erase fuel savings if unverified.',
                  de: 'Beeindruckender Reichweiten-Champion (4,8–5,6 L), doch alternde Lithium-HV-Akkus und Inverter können die Ersparnis aufzehren.',
                  ru: 'Феноменальный запас хода (4,8–5,6 л), но возрастная литиевая батарея и инвертор требуют диагностики.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: '1,130 km Diesel-Hybrid — Verify High-Voltage Battery First',
                strengths: [
                  'Full 540 L boot preserved by packaging the 0.8 kWh lithium pack under the hood.',
                  'Glides silently at city speeds while retaining 500 Nm OM651 motorway muscle.'
                ],
                watchouts: [
                  'Replacement HV lithium battery packs and inverter modules cost €3,500–€6,000+.',
                  'Limited 300 kg towing rating makes it unsuitable for caravans or boat trailers.'
                ],
                beforeYouBuy: [
                  'Request a specialist Mercedes HV-battery state-of-health (SoH) readout.',
                  'Confirm seamless silent transition between electric sailing and diesel restart.',
                  'Check OM651 rear timing chain, coolant flange, and HV inverter coolant level.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Annual oil service (15,000 km max)',
                    cost: '€190–€270',
                    ifIgnored: 'Chain & turbo wear',
                    damageCost: '€1,200+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: 'Fuel filter & HV cooling check',
                    cost: '€200–€320',
                    ifIgnored: 'Injector/inverter heat',
                    damageCost: '€1,800+'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'Coolant flange & 12V aux AGM battery',
                    cost: '€450–€750',
                    ifIgnored: 'Hybrid fault messages',
                    damageCost: '€1,600+'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: '7G-Tronic Plus (hybrid wet-clutch) flush',
                    cost: '€450–€650',
                    ifIgnored: 'Engagement shudder',
                    damageCost: '€2,400–€3,600'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'OM651 rear chain tensioner / DPF check',
                    cost: '€950–€1,850',
                    ifIgnored: 'Timing rattle / DPF fail',
                    damageCost: '€3,000+'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'HV lithium battery pack / inverter risk',
                    cost: '€3,500–€6,000',
                    ifIgnored: 'Hybrid system disabled',
                    damageCost: '€6,500+'
                  }
                ]
              },
              de: {
                headline: '1.130 km Diesel-Hybrid — HV-Batterie zwingend prüfen',
                strengths: [
                  'Volle 540 L Kofferraum dank 0,8-kWh-Akku im Motorraum.',
                  'Segelt lautlos im Stadtverkehr mit 500 Nm OM651-Autobahnkraft.'
                ],
                watchouts: [
                  'Ersatz-HV-Batterien und Inverter kosten schnell 3.500–6.000 €+.',
                  'Nur 300 kg Anhängelast — ungeeignet für Wohnwagen oder Anhänger.'
                ],
                beforeYouBuy: [
                  'HV-Batterie-Gesundheitszustand (SoH) per Diagnose belegen lassen.',
                  'Ruckfreien Wechsel zwischen E-Segeln und Dieselstart testen.',
                  'OM651-Steuerkette, Flansch und Inverter-Kühlmittelstand prüfen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Jährlicher Ölwechsel (max. 15 Tkm)',
                    cost: '190–270 €',
                    ifIgnored: 'Ketten- & Turboverschleiß',
                    damageCost: '1.200 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: 'Kraftstofffilter & HV-Kühlung prüfen',
                    cost: '200–320 €',
                    ifIgnored: 'Injektor-/Inverterhitze',
                    damageCost: '1.800 €+'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'Kühlwasserflansch & 12V-AGM-Batterie',
                    cost: '450–750 €',
                    ifIgnored: 'Hybrid-Fehlermeldungen',
                    damageCost: '1.600 €+'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: '7G-Tronic-Plus-Spülung (Hybrid)',
                    cost: '450–650 €',
                    ifIgnored: 'Ruckeln beim Einkuppeln',
                    damageCost: '2.400–3.600 €'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'OM651-Kettenspanner / DPF prüfen',
                    cost: '950–1.850 €',
                    ifIgnored: 'Rasseln / DPF voll',
                    damageCost: '3.000 €+'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'HV-Lithium-Akku / Inverter-Risiko',
                    cost: '3.500–6.000 €',
                    ifIgnored: 'Hybrid-Systemausfall',
                    damageCost: '6.500 €+'
                  }
                ]
              },
              ru: {
                headline: 'Дизель-гибрид на 1 130 км — проверьте батарею',
                strengths: [
                  'Полные 540 л багажника: батарея 0,8 кВт·ч размещена под капотом.',
                  'Бесшумно движется на электротяге с мощью 500 Н·м на трассе.'
                ],
                watchouts: [
                  'Замена высоковольтной батареи и инвертора стоит €3 500–6 000+.',
                  'Ограниченный прицеп (300 кг) — не подходит для караванов.'
                ],
                beforeYouBuy: [
                  'Запросите диагностику состояния высоковольтной батареи (SoH).',
                  'Проверьте бесшовное включение дизеля после езды на электротяге.',
                  'Осмотрите цепь OM651, фланец ОЖ и уровень охлаждения инвертора.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Замена масла (макс. 15 тыс. км)',
                    cost: '€190–270',
                    ifIgnored: 'Износ цепи и турбин',
                    damageCost: '€1 200+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: 'Топливный фильтр и охлаждение ВВБ',
                    cost: '€200–320',
                    ifIgnored: 'Перегрев инвертора',
                    damageCost: '€1 800+'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Фланец ОЖ и доп. АКБ 12В AGM',
                    cost: '€450–750',
                    ifIgnored: 'Ошибки гибрида',
                    damageCost: '€1 600+'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Замена масла 7G-Tronic (гибрид)',
                    cost: '€450–650',
                    ifIgnored: 'Рывки при старте',
                    damageCost: '€2 400–3 600'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Натяжитель цепи OM651 / DPF',
                    cost: '€950–1 850',
                    ifIgnored: 'Шум цепи / засор DPF',
                    damageCost: '€3 000+'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Батарея ВВБ / инвертор (риск)',
                    cost: '€3 500–6 000',
                    ifIgnored: 'Отключение гибрида',
                    damageCost: '€6 500+'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 9.9,
            badges: {
              en: ['500 Nm + E-Motor Boost', 'Instant Passing Thrust'],
              de: ['500 Nm + E-Motor-Boost', 'Sofortiger Überholschub'],
              ru: ['500 Н·м + электромотор', 'Мгновенный обгон']
            }
          },
          transmissionDriveline: {
            score: 7.9,
            badges: {
              en: ['Hybrid 7G Wet-Clutch', 'Specialized ATF Service'],
              de: ['Hybrid-7G-Nasskupplung', 'Spezial-Ölservice'],
              ru: ['Гибридная 7G со сцепл.', 'Спец. обслуживание АКПП']
            }
          },
          buildQualityRust: {
            score: 7.9,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 6.5,
            badges: {
              en: ['Complex HV Electronics', 'Verify Battery & Inverter'],
              de: ['Komplexe HV-Elektronik', 'Akku & Inverter prüfen'],
              ru: ['Сложная HV-электроника', 'Проверять АКБ и инвертор']
            }
          },
          rideNoiseComfort: {
            score: 9.1,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 5.6,
            badges: {
              en: ['300 kg Braked Towing', '520 kg Payload · 100 kg Roof'],
              de: ['300 kg Anhängelast', '520 kg Zuladung · 100 kg Dach'],
              ru: ['300 кг прицеп', '520 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 8.2,
            badges: {
              en: ['0–100 km/h: 7.5 s', '242 km/h Top Speed'],
              de: ['0–100 km/h: 7,5 s', '242 km/h Spitze'],
              ru: ['0–100 км/ч: 7,5 s', 'Макс. 242 km/h']
            }
          },
          handlingAgility: {
            score: 7.8,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~34.8 m (100–0 km/h)', 'Regen + Ventilated Discs'],
              de: ['~34,8 m (100–0 km/h)', 'Rekuperation + Scheiben'],
              ru: ['~34,8 m (100–0 км/ч)', 'Рекуперация + диски']
            }
          },
          efficiencyFuel: {
            score: 8.4,
            badges: {
              en: ['4.8–5.6 L/100km', '59 L · ~1,130 km'],
              de: ['4,8–5,6 L/100km', '59 L · ~1.130 km'],
              ru: ['4,8–5,6 л/100 км', '59 л · ~1 130 км']
            }
          },
          taxInsuranceNorm: {
            score: 6.8,
            badges: {
              en: ['Ultra-Low CO2 Tax', 'Balanced Hybrid Insurance'],
              de: ['Sehr niedrige CO2-Steuer', 'Faire Versicherung'],
              ru: ['Минимальный CO2-налог', 'Умеренная страховка']
            }
          },
          maintenanceRepairCosts: {
            score: 6.3,
            badges: {
              en: ['HV Specialist Risk Tier', 'Low Brake Pad Wear'],
              de: ['HV-Spezialisten-Risiko', 'Geringer Bremsverschleiß'],
              ru: ['Риск ремонта гибрида', 'Долгий ресурс колодок']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic Plus Automatic Fluid & Filter (every 60,000 km)',
                    de: '7G-Tronic-Plus-Getriebeölspülung inkl. Filter (alle 60.000 km)',
                    ru: 'Замена масла и фильтра в АКПП 7G-Tronic Plus (раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€380–€520'
                },
                {
                  item: {
                    en: 'Fuel Filter with Water Separator & Coolant Flush',
                    de: 'Kraftstofffilter mit Wasserabscheider & Kühlmittelwechsel',
                    ru: 'Топливный фильтр с датчиком воды и замена антифриза'
                  },
                  interval: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 J.', ru: '60 тыс. км / 3 г.' },
                  cost: '€160–€260'
                },
                {
                  item: {
                    en: 'Rear Differential Oil & Front Control-Arm Check',
                    de: 'Hinterachs-Differenzialöl & Querlenker-Prüfung',
                    ru: 'Масло в заднем редукторе и ревизия рычагов'
                  },
                  interval: { en: '100,000 km', de: '100.000 km', ru: '100 тыс. км' },
                  cost: '€140–€240'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'OM651 Rear Timing Chain Tensioner & Plastic Coolant Flange',
                    de: 'OM651 hinterer Kettenspanner & Kunststoff-Kühlwasserflansch',
                    ru: 'Задний натяжитель цепи OM651 и пластиковый фланец ОЖ'
                  },
                  interval: { en: '140–220k km', de: '140–220 Tkm', ru: '140–220 тыс. км' },
                  cost: '€950–€1,950'
                },
                {
                  item: {
                    en: 'Rear Subframe Corrosion (covered under Mercedes goodwill in many cases)',
                    de: 'Hinterachsträger-Korrosion (oft Kulanz bei Mercedes-Benz)',
                    ru: 'Коррозия заднего подрамника (часто меняется по куланцу Mercedes)'
                  },
                  interval: { en: '10+ yrs', de: 'ab 10 J.', ru: '10+ лет' },
                  cost: '€1,400–€2,400'
                },
                {
                  item: {
                    en: 'NOx Sensors (BlueTEC Euro 6 versions) & EGR Cooler',
                    de: 'NOx-Sensoren (BlueTEC Euro 6) & AGR-Kühler',
                    ru: 'Датчики NOx (версии BlueTEC Euro 6) и охладитель EGR'
                  },
                  interval: { en: '120–180k km', de: '120–180 Tkm', ru: '120–180 тыс. км' },
                  cost: '€650–€1,300'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.1,
            badges: {
              en: ['Niche Used Buyer Pool', 'Discounted vs. E 220 CDI'],
              de: ['Kleinerer Käuferkreis', 'Günstiger als E 220 CDI'],
              ru: ['Узкий круг покупателей', 'Дешевле E 220 CDI']
            }
          }
        }
      },
      {
        id: 'e300-350-cdi-231',
        engineRef: 'mb-3.0-om642-231',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true }
        ],
        buyerFitGroup: 'diesel-v6',
        dossierGroup: 'exec-diesel',
        isDefault: false,
        fuelType: 'diesel',
        hp: 231,
        shortTitle: 'E 300 / 350 CDI V6',
        fullName: '2009-2013 Mercedes-Benz E 300 / E 350 CDI (W212)',
        engineBadge: 'E 300 / 350 CDI V6 • 231 HP',
        engineSubLabel: {
          en: '3.0L V6 OM642 (03/2009–05/2013) • 7G-Tronic',
          de: '3.0L V6 OM642 (03/2009–05/2013) • 7G-Tronic',
          ru: '3.0L V6 OM642 (03/2009–05/2013) • 7G-Tronic'
        },
        rarityLabel: { en: 'SILKY V6 CRUISER', de: 'SEIDIGER V6-DIESEL', ru: 'БАРХАТНЫЙ V6 ДИЗЕЛЬ' },
        originalMsrp: { en: '€50,872 New', de: '50.872 € Neu', ru: '€50 872 новый' },
        estUsedPrice: '€13,500',
        perkLabel: {
          en: '✦ 3.0L V6 OM642 • 540 Nm • Whisper-Smooth 6.8 s',
          de: '✦ 3.0L V6 OM642 • 540 Nm • Flüsterleise 6,8 s',
          ru: '✦ 3.0L V6 OM642 • 540 Н·м • Тихие 6,8 с'
        },
        remarkablePositives: {
          en: [
            'High-mileage 3.0L V6 OM642 core block',
            'Effortless 540 Nm surge & 6.8 s sprint',
            '540 L boot & 2,100 kg braked towing',
            'Whisper-quiet 64 dB V6 luxury cabin',
            'Sensible 7.0–7.8 L/100km Autobahn economy'
          ],
          de: [
            'Langlebiger 3.0L-V6-OM642-Kernblock',
            'Souveräne 540 Nm & 6,8 s auf 100 km/h',
            '540 L Kofferraum & 2.100 kg Anhängelast',
            'Flüsterleise 64-dB-V6-Reisekabine',
            'Faire 7,0–7,8 L/100km auf der Autobahn'
          ],
          ru: [
            'Ресурсный блок 3.0 V6 OM642',
            'Уверенные 540 Н·м и 6,8 с до 100 км/ч',
            'Багажник 540 л и прицеп до 2 100 кг',
            'Тишина V6 (64 дБ) на трассе',
            'Расход 7,0–7,8 л/100 км на автобане'
          ]
        },
        notableNegatives: {
          en: [
            'V-valley oil-cooler seal job is costly',
            'Intake swirl-flap actuator wears with age',
            'Higher 3.0L diesel annual road tax',
            'Pre-facelift styling & older Euro 5 norm',
            'Tight engine bay increases labour hours'
          ],
          de: [
            'Ölkühlerdichtung im V ist arbeitsintensiv',
            'Drallklappen-Steller verschleißt im Alter',
            'Höhere 3.0L-Dieselsteuer jährlich',
            'Vor-MoPf-Optik & ältere Euro-5-Norm',
            'Enger Motorraum erhöht Werkstattkosten'
          ],
          ru: [
            'Замена прокладок теплообменника в V дорога',
            'Износ актуатора вихревых заслонок',
            'Высокий годовой налог за 3,0 л дизель',
            'Дорестайлинг и норма Euro 5',
            'Тесный отсек повышает стоимость работ'
          ]
        },
        specOverrides: {
          sprint0100: '6.8 s',
          topSpeed: '250 km/h',
          towingBraked: '2,100 kg',
          realWorldFuel: '7.0–7.8 L/100km',
          tankRange: '59 L · ~800 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.6,
            badges: {
              en: ['Smooth 7G-Tronic', '60,000 km ATF Flush'],
              de: ['Sanfte 7G-Tronic', '60.000 km Ölwechsel'],
              ru: ['Плавная 7G-Tronic', 'Смена масла раз в 60 тыс.']
            }
          },
          buildQualityRust: {
            score: 8,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 7.8,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 9.2,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 9.1,
            badges: {
              en: ['2,100 kg Braked Towing', '550 kg Payload · 100 kg Roof'],
              de: ['2.100 kg Anhängelast', '550 kg Zuladung · 100 kg Dach'],
              ru: ['2 100 кг прицеп', '550 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 8.8,
            badges: {
              en: ['0–100 km/h: 6.8 s', '250 km/h Top Speed'],
              de: ['0–100 km/h: 6,8 s', '250 km/h Spitze'],
              ru: ['0–100 км/ч: 6,8 s', 'Макс. 250 km/h']
            }
          },
          handlingAgility: {
            score: 7.9,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~34.8 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~34,8 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~34,8 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 6.2,
            badges: {
              en: ['7.0–7.8 L/100km', '59 L · ~800 km'],
              de: ['7,0–7,8 L/100km', '59 L · ~800 km'],
              ru: ['7,0–7,8 л/100 км', '59 л · ~800 км']
            }
          },
          taxInsuranceNorm: {
            score: 5.1,
            badges: {
              en: ['3.0L Euro 5 Diesel Tax', 'Upper Executive Insurance'],
              de: ['3.0L Euro-5-Dieselsteuer', 'Oberklasse-Versicherung'],
              ru: ['Налог Euro 5 за 3,0 л', 'Страховка бизнес-класса']
            }
          },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: {
              en: ['Budget V-Valley Oil Cooler', '6-Cyl Service Tier'],
              de: ['Ölkühler im V einplanen', '6-Zyl.-Wartungskosten'],
              ru: ['Бюджет на теплообменник', 'Сервис V6 дизеля']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic / 9G-Tronic Automatic Fluid & Filter (every 60,000 km)',
                    de: '7G-/9G-Tronic-Getriebeölspülung (alle 60.000 km)',
                    ru: 'Замена масла в АКПП 7G-/9G-Tronic (раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€400–€580'
                },
                {
                  item: {
                    en: 'Diesel Fuel Filter, Glow Plugs & Air Filters (Dual)',
                    de: 'Dieselfilter, Glühkerzen & Doppel-Luftfilter',
                    ru: 'Топливный фильтр, свечи накала и два воздушных фильтра'
                  },
                  interval: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 J.', ru: '60 тыс. км / 3 г.' },
                  cost: '€320–€550'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'V-Valley Oil Cooler Seals & Intake Swirl-Flap Linkage',
                    de: 'Ölkühlerdichtungen im V & Drallklappen-Gestänge',
                    ru: 'Прокладки теплообменника в развале V и вихревые заслонки'
                  },
                  interval: { en: '120–180k km', de: '120–180 Tkm', ru: '120–180 тыс. км' },
                  cost: '€1,400–€2,600'
                },
                {
                  item: {
                    en: 'DPF / AdBlue Tank Heater & NOx Sensors (BlueTEC Euro 6)',
                    de: 'DPF / AdBlue-Tankheizung & NOx-Sensoren (BlueTEC)',
                    ru: 'DPF / подогрев бака AdBlue и датчики NOx (BlueTEC)'
                  },
                  interval: { en: '120–190k km', de: '120–190 Tkm', ru: '120–190 тыс. км' },
                  cost: '€850–€1,800'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8,
            badges: {
              en: ['Strong V6 Towing Demand', 'Solid Used Stability'],
              de: ['Beliebter Zugwagen-V6', 'Stabile Preise'],
              ru: ['Спрос за тягу и комфорт', 'Стабильная цена']
            }
          }
        }
      },
      {
        id: 'e350-cdi-265',
        engineRef: 'mb-3.0-om642-265',
        defaultGearboxId: '7g-tronic',
        gearboxes: [
          { id: '7g-tronic', isDefault: true }
        ],
        buyerFitGroup: 'diesel-v6',
        dossierGroup: 'exec-diesel',
        isDefault: false,
        fuelType: 'diesel',
        hp: 265,
        shortTitle: 'E 350 CDI V6 (265)',
        fullName: '2011-2013 Mercedes-Benz E 350 CDI (W212)',
        engineBadge: 'E 350 CDI V6 • 265 HP',
        engineSubLabel: {
          en: '3.0L V6 OM642 LS (04/2011–03/2013) • 7G-Plus',
          de: '3.0L V6 OM642 LS (04/2011–03/2013) • 7G-Plus',
          ru: '3.0L V6 OM642 LS (04/2011–03/2013) • 7G-Plus'
        },
        rarityLabel: { en: 'AUTOBAHN MONARCH', de: 'AUTOBAHN-MONARCH', ru: 'КОРОЛЬ АВТОБАНА' },
        originalMsrp: { en: '€53,550 New', de: '53.550 € Neu', ru: '€53 550 новый' },
        estUsedPrice: '€15,600',
        perkLabel: {
          en: '✦ 620 Nm Locomotive V6 • 6.2 s • Purple Viton Seals',
          de: '✦ 620 Nm Lokomotiv-V6 • 6,2 s • Viton-Dichtungen',
          ru: '✦ 620 Н·м локомотив V6 • 6,2 с • Усиленные прокладки'
        },
        remarkablePositives: {
          en: [
            'Revised OM642 LS with factory Viton seals',
            'Colossal 620 Nm torque & 6.2 s sprint',
            '540 L boot & 2,100 kg braked towing',
            'Whisper-quiet 64 dB V6 highway sanctuary',
            '7.1–7.9 L/100km despite 620 Nm surge'
          ],
          de: [
            'Überarb. OM642 LS mit Viton-Dichtungen',
            'Kolossale 620 Nm & 6,2 s auf 100 km/h',
            '540 L Kofferraum & 2.100 kg Anhängelast',
            'Flüsterleise 64-dB-V6-Reisekabine',
            '7,1–7,9 L/100km trotz 620 Nm Schub'
          ],
          ru: [
            'Доработанный OM642 LS с Viton',
            'Колоссальные 620 Н·м и 6,2 с до 100',
            'Багажник 540 л и прицеп до 2 100 кг',
            'Тишина V6 (64 дБ) на любой скорости',
            '7,1–7,9 л/100 км при тяге 620 Н·м'
          ]
        },
        notableNegatives: {
          en: [
            'Still Euro 5 (no AdBlue hardware though)',
            '3.0L diesel annual tax & insurance tier',
            'Pricey dual air filters & glow-plug jobs',
            'Rear tyres wear fast under 620 Nm torque',
            'Scarce pre-facelift gem commands premium'
          ],
          de: [
            'Noch Euro 5 (dafür ohne AdBlue-Probleme)',
            'Hohe 3.0L-Dieselsteuer & Versicherung',
            'Doppel-Luftfilter & Glühkerzen teurer',
            'Hinterreifen leiden unter 620 Nm',
            'Gute Exemplare selten & preisstabil'
          ],
          ru: [
            'Норма Euro 5 (зато без проблем AdBlue)',
            'Высокий налог и страховка за 3,0 л',
            'Дорогие двойные фильтры и свечи накала',
            'Задние шины быстро изнашиваются от 620 Н·м',
            'Живые машины редки и дороги'
          ]
        },
        specOverrides: {
          sprint0100: '6.2 s',
          topSpeed: '250 km/h',
          towingBraked: '2,100 kg',
          realWorldFuel: '7.1–7.9 L/100km',
          tankRange: '59 L · ~790 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.7,
            badges: {
              en: ['Strong 7G-Tronic Plus', '60,000 km ATF Flush'],
              de: ['Starke 7G-Tronic Plus', '60.000 km Ölwechsel'],
              ru: ['Крепкая 7G-Tronic Plus', 'Смена масла раз в 60 тыс.']
            }
          },
          buildQualityRust: {
            score: 8,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 7.9,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 9.2,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 9.1,
            badges: {
              en: ['2,100 kg Braked Towing', '550 kg Payload · 100 kg Roof'],
              de: ['2.100 kg Anhängelast', '550 kg Zuladung · 100 kg Dach'],
              ru: ['2 100 кг прицеп', '550 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 9.2,
            badges: {
              en: ['0–100 km/h: 6.2 s', '250 km/h Top Speed'],
              de: ['0–100 km/h: 6,2 s', '250 km/h Spitze'],
              ru: ['0–100 км/ч: 6,2 s', 'Макс. 250 km/h']
            }
          },
          handlingAgility: {
            score: 8,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~34.5 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~34,5 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~34,5 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 6.1,
            badges: {
              en: ['7.1–7.9 L/100km', '59 L · ~790 km'],
              de: ['7,1–7,9 L/100km', '59 L · ~790 km'],
              ru: ['7,1–7,9 л/100 км', '59 л · ~790 км']
            }
          },
          taxInsuranceNorm: {
            score: 5,
            badges: {
              en: ['3.0L Euro 5 Diesel Tax', 'No AdBlue System Risk'],
              de: ['3.0L Euro-5-Dieselsteuer', 'Ohne AdBlue-Risiko'],
              ru: ['Налог Euro 5 за 3,0 л', 'Нет проблем с AdBlue']
            }
          },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: {
              en: ['Factory Viton Oil Seals', '6-Cyl Consumables Tier'],
              de: ['Viton-Ölkühler ab Werk', '6-Zyl.-Verschleißkosten'],
              ru: ['Прокладки Viton с завода', 'Расходники V6 дизеля']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic / 9G-Tronic Automatic Fluid & Filter (every 60,000 km)',
                    de: '7G-/9G-Tronic-Getriebeölspülung (alle 60.000 km)',
                    ru: 'Замена масла в АКПП 7G-/9G-Tronic (раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€400–€580'
                },
                {
                  item: {
                    en: 'Diesel Fuel Filter, Glow Plugs & Air Filters (Dual)',
                    de: 'Dieselfilter, Glühkerzen & Doppel-Luftfilter',
                    ru: 'Топливный фильтр, свечи накала и два воздушных фильтра'
                  },
                  interval: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 J.', ru: '60 тыс. км / 3 г.' },
                  cost: '€320–€550'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'V-Valley Oil Cooler Seals & Intake Swirl-Flap Linkage',
                    de: 'Ölkühlerdichtungen im V & Drallklappen-Gestänge',
                    ru: 'Прокладки теплообменника в развале V и вихревые заслонки'
                  },
                  interval: { en: '120–180k km', de: '120–180 Tkm', ru: '120–180 тыс. км' },
                  cost: '€1,400–€2,600'
                },
                {
                  item: {
                    en: 'DPF / AdBlue Tank Heater & NOx Sensors (BlueTEC Euro 6)',
                    de: 'DPF / AdBlue-Tankheizung & NOx-Sensoren (BlueTEC)',
                    ru: 'DPF / подогрев бака AdBlue и датчики NOx (BlueTEC)'
                  },
                  interval: { en: '120–190k km', de: '120–190 Tkm', ru: '120–190 тыс. км' },
                  cost: '€850–€1,800'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.1,
            badges: {
              en: ['Cult-Status 620 Nm V6', 'Top Diesel Resale Value'],
              de: ['Kultstatus 620-Nm-V6', 'Sehr hoher Werterhalt'],
              ru: ['Культовый V6 на 620 Н·м', 'Отлично держит цену']
            }
          }
        }
      },
      {
        id: 'e350-bluetec-258',
        defaultGearboxId: '9g-tronic',
        gearboxes: [
          { id: '9g-tronic', isDefault: true },
          {
            id: '7g-tronic',
            estUsedPrice: '€17,900',
            specOverrides: { sprint0100: '6.6 s', topSpeed: '250 km/h', realWorldFuel: '6.9–7.7 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 8.8,
                badges: {
                  en: ['0–100 km/h: 6.6 s (7G-AT)', '250 km/h Top Speed'],
                  de: ['0–100 km/h: 6,6 s (7G-AT)', '250 km/h Spitze'],
                  ru: ['0–100 км/ч: 6,6 s (7G-AT)', 'Макс. 250 km/h']
                }
              },
              efficiencyFuel: {
                score: 6.3,
                badges: { en: ['6.9–7.7 L/100km (7G-AT)'], de: ['6,9–7,7 L/100km (7G-AT)'], ru: ['6,9–7,7 л/100 км (7G-AT)'] }
              }
            }
          }
        ],
        buyerFitGroup: 'diesel-v6',
        dossierGroup: 'exec-diesel',
        isDefault: false,
        fuelType: 'diesel',
        hp: 258,
        shortTitle: 'E 350 BlueTEC V6',
        fullName: '2013-2016 Mercedes-Benz E 350 BlueTEC (W212)',
        engineBadge: 'E 350 BlueTEC V6 • 258 HP',
        engineSubLabel: {
          en: '3.0L V6 OM642 LS (04/2013–03/2016) • 7G / 9G',
          de: '3.0L V6 OM642 LS (04/2013–03/2016) • 7G / 9G',
          ru: '3.0L V6 OM642 LS (04/2013–03/2016) • 7G / 9G'
        },
        rarityLabel: { en: 'ULTIMATE LONG-HAULER', de: 'LANGSTRECKEN-KÖNIG', ru: 'ИДЕАЛЬНЫЙ ДАЛЬНОБОЙЩИК' },
        originalMsrp: { en: '€55,989 New', de: '55.989 € Neu', ru: '€55 989 новый' },
        estUsedPrice: '€19,400',
        perkLabel: {
          en: '✦ Euro 6 V6 Diesel • 620 Nm • 9G-Tronic (2014+)',
          de: '✦ Euro-6-V6-Diesel • 620 Nm • 9G-Tronic (ab 2014)',
          ru: '✦ Euro 6 V6 Дизель • 620 Н·м • 9G-Tronic (2014+)'
        },
        remarkablePositives: {
          en: [
            'Viton-sealed OM642 LS + silky 9G-Tronic',
            'Effortless 620 Nm thrust & 6.4 s sprint',
            '540 L boot & 2,100 kg braked towing',
            'Whisper-quiet 64 dB Euro 6 sanctuary',
            'Astounding 6.5–7.3 L/100km V6 economy'
          ],
          de: [
            'Viton-OM642 LS + seidige 9G-Tronic',
            'Mühelose 620 Nm & 6,4 s auf 100 km/h',
            '540 L Kofferraum & 2.100 kg Anhängelast',
            'Flüsterleise 64-dB-Euro-6-Limousine',
            'Starke 6,5–7,3 L/100km für einen V6'
          ],
          ru: [
            'OM642 LS с Viton и плавная 9G-Tronic',
            'Лёгкие 620 Н·м и 6,4 с до 100 км/ч',
            'Багажник 540 л и прицеп до 2 100 кг',
            'Тишина 64 дБ и допуск Euro 6',
            'Экономичные 6,5–7,3 л/100 км для V6'
          ]
        },
        notableNegatives: {
          en: [
            'AdBlue tank heater & NOx sensors age',
            'High 3.0L diesel tax & insurance tier',
            'Pricey V-valley access if seals ever weep',
            'High purchase price for low-mile Facelifts',
            'Needs regular long highway DPF runs'
          ],
          de: [
            'AdBlue-Tankheizung & NOx-Sensoren altern',
            'Hohe 3.0L-Dieselsteuer & Versicherung',
            'Teurer Zugang bei Arbeiten im V',
            'Hoher Kaufpreis gepflegter MoPf-Autos',
            'Braucht regelmäßige DPF-Autobahnfahrten'
          ],
          ru: [
            'Старение подогрева AdBlue и датчиков NOx',
            'Высокий налог и страховка за 3,0 л',
            'Дорогой доступ в развал блока V',
            'Высокая цена свежих рестайлингов',
            'Нужны регулярные выезды на трассу'
          ]
        },
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@chain',
          sprint0100: '6.4 s',
          topSpeed: '250 km/h',
          peakTorque: '620 Nm @ 1,600 rpm',
          passingPunch: { en: 'Effortless 620 Nm + 9G-Tronic', de: 'Mühelose 620 Nm + 9G-Tronic', ru: 'Мощнейшие 620 Н·м + 9G-Tronic' },
          towingBraked: '2,100 kg',
          realWorldFuel: '6.5–7.3 L/100km',
          tankRange: '59 L · ~855 km',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.3,
            badges: {
              en: ['Euro 6 OM642 LS (258 HP)', 'Watch AdBlue & NOx Sensors'],
              de: ['Euro-6-OM642 LS (258 PS)', 'AdBlue & NOx-Sensoren prüfen'],
              ru: ['Euro 6 OM642 LS (258 л.с.)', 'Проверять AdBlue и NOx']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'OM642 LS (Euro 6) · 2,987 cc V6' },
                  {
                    k: 'architecture',
                    v: {
                      en: '72° V6 Turbo-Diesel · AdBlue + 620 Nm',
                      de: '72°-V6 Turbodiesel · AdBlue + 620 Nm',
                      ru: 'V6 72° турбодизель · AdBlue + 620 Н·м'
                    }
                  }
                ],
                note: {
                  en: 'The ultimate modern W212 Autobahn cruiser: pairs 620 Nm V6 luxury with Euro 6 and the sublime 9G-Tronic automatic.',
                  de: 'Der ultimative moderne W212-Langstrecken-Express: 620 Nm V6-Luxus gepaart mit Euro 6 und der exzellenten 9G-Tronic.',
                  ru: 'Идеальный современный экспресс W212: 620 Н·м V6 с нормой Euro 6 и шикарным 9-ступенчатым автоматом.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Euro 6 V6 Diesel + 9G-Tronic — Ultimate W212 Cruiser',
                strengths: [
                  'Retains upgraded purple Viton V-valley seals and smooth 9-speed highway cruising revs.',
                  '620 Nm pulls from 1,600 rpm while returning 6.5–7.3 L/100km on European motorways.'
                ],
                watchouts: [
                  'Euro 6 AdBlue tank heaters, level sensors, and dual NOx sensors are the main repair items.',
                  'Requires regular warm highway runs to keep the DPF and SCR catalyst healthy.'
                ],
                beforeYouBuy: [
                  'Check dashboard for any AdBlue countdown warnings or engine-management lights.',
                  'Inspect deep in the V-valley with a torch for fresh engine-oil seepage.',
                  'Verify 9G-Tronic fluid service invoices and smooth low-speed 2–3 shifts.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45,000 km / 1–3 yrs',
                    action: 'Annual oil service (15,000 km max)',
                    cost: '€240–€340',
                    ifIgnored: 'Turbo & chain wear',
                    damageCost: '€1,500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45,000–90,000 km / 3–6 yrs',
                    action: 'Fuel filter, glow plugs & dual air filters',
                    cost: '€320–€550',
                    ifIgnored: 'Hard cold starts',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'orange',
                    km: '90,000–135,000 km / 6–9 yrs',
                    action: 'NOx sensors / AdBlue heater check',
                    cost: '€850–€1,800',
                    ifIgnored: 'AdBlue start lockout',
                    damageCost: '€2,400+'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km / 9–12 yrs',
                    action: '9G-Tronic pan/filter & fluid service',
                    cost: '€480–€650',
                    ifIgnored: 'Shift flare or shudder',
                    damageCost: '€2,400–€3,800'
                  },
                  {
                    tier: 'orange',
                    km: '180,000–215,000 km / 11–14 yrs',
                    action: 'V-valley oil cooler seals (preventive)',
                    cost: '€1,400–€2,600',
                    ifIgnored: 'Major oil leaks',
                    damageCost: '€3,200+'
                  },
                  {
                    tier: 'red',
                    km: '215,000–250,000+ km / 13–16 yrs',
                    action: 'DPF clean, turbo & swirl-flap actuator',
                    cost: '€1,200–€2,600',
                    ifIgnored: 'Limp mode / emissions fail',
                    damageCost: '€3,800+'
                  }
                ]
              },
              de: {
                headline: 'Euro-6-V6-Diesel + 9G-Tronic — ultimativer W212-Cruiser',
                strengths: [
                  'Verfügt über verbesserte Viton-Dichtungen im V und entspannte 9-Gang-Drehzahlen.',
                  '620 Nm ab 1.600/min bei nur 6,5–7,3 L/100km auf langen Strecken.'
                ],
                watchouts: [
                  'AdBlue-Tankheizung, Füllstandssensor und NOx-Sensoren sind die Hauptkostenpunkte.',
                  'Regelmäßige Autobahnfahrten sind wichtig für DPF und SCR-Kat.'
                ],
                beforeYouBuy: [
                  'Im Kombiinstrument auf AdBlue-Warnungen oder MKL achten.',
                  'Mit Taschenlampe ins V leuchten: Ölfeuchte am Ölkühler?',
                  '9G-Tronic-Ölservice und weiche 2–3-Schaltungen testen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45.000 km / 1–3 J.',
                    action: 'Jährlicher Ölwechsel (max. 15 Tkm)',
                    cost: '240–340 €',
                    ifIgnored: 'Turbo- & Kettenverschleiß',
                    damageCost: '1.500 €+'
                  },
                  {
                    tier: 'yellow',
                    km: '45.000–90.000 km / 3–6 J.',
                    action: 'Dieselfilter, Glühkerzen & Doppel-Luftfilter',
                    cost: '320–550 €',
                    ifIgnored: 'Zäher Kaltstart',
                    damageCost: '900 €+'
                  },
                  {
                    tier: 'orange',
                    km: '90.000–135.000 km / 6–9 J.',
                    action: 'NOx-Sensoren / AdBlue-Heizung',
                    cost: '850–1.800 €',
                    ifIgnored: 'AdBlue-Startsperre',
                    damageCost: '2.400 €+'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km / 9–12 J.',
                    action: '9G-Tronic-Ölservice inkl. Ölwanne/Filter',
                    cost: '480–650 €',
                    ifIgnored: 'Schaltruckeln',
                    damageCost: '2.400–3.800 €'
                  },
                  {
                    tier: 'orange',
                    km: '180.000–215.000 km / 11–14 J.',
                    action: 'Ölkühlerdichtungen im V (vorsorglich)',
                    cost: '1.400–2.600 €',
                    ifIgnored: 'Starker Ölverlust',
                    damageCost: '3.200 €+'
                  },
                  {
                    tier: 'red',
                    km: '215.000–250.000+ km / 13–16 J.',
                    action: 'DPF-Reinigung, Turbo & Drallklappen',
                    cost: '1.200–2.600 €',
                    ifIgnored: 'Notlauf / AU-Mangel',
                    damageCost: '3.800 €+'
                  }
                ]
              },
              ru: {
                headline: 'V6 Дизель Euro 6 + 9G-Tronic — вершина комфорта',
                strengths: [
                  'Имеет усиленные прокладки Viton и низкие обороты на 9-й передаче.',
                  '620 Н·м с 1 600 об/мин при расходе всего 6,5–7,3 л/100 км на трассе.'
                ],
                watchouts: [
                  'Подогрев бака AdBlue, датчики уровня и NOx — главная статья возможных трат.',
                  'Нужны регулярные поездки по трассе для здоровья DPF и катализатора SCR.'
                ],
                beforeYouBuy: [
                  'Проверьте приборную панель на отсутствие предупреждений AdBlue.',
                  'Посветите фонариком в развал блока V на наличие подтёков масла.',
                  'Проверьте историю замены масла в 9G-Tronic и плавность на малых скоростях.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–45 тыс. км / 1–3 г.',
                    action: 'Замена масла (макс. 15 тыс. км)',
                    cost: '€240–340',
                    ifIgnored: 'Износ турбины и цепи',
                    damageCost: '€1 500+'
                  },
                  {
                    tier: 'yellow',
                    km: '45–90 тыс. км / 3–6 лет',
                    action: 'Топливный фильтр, свечи и 2 воздушных',
                    cost: '€320–550',
                    ifIgnored: 'Трудный холодный пуск',
                    damageCost: '€900+'
                  },
                  {
                    tier: 'orange',
                    km: '90–135 тыс. км / 6–9 лет',
                    action: 'Датчики NOx / подогрев AdBlue',
                    cost: '€850–1 800',
                    ifIgnored: 'Блокировка запуска AdBlue',
                    damageCost: '€2 400+'
                  },
                  {
                    tier: 'orange',
                    km: '135–180 тыс. км / 9–12 лет',
                    action: 'Замена масла и поддона 9G-Tronic',
                    cost: '€480–650',
                    ifIgnored: 'Рывки переключений',
                    damageCost: '€2 400–3 800'
                  },
                  {
                    tier: 'orange',
                    km: '180–215 тыс. км / 11–14 лет',
                    action: 'Прокладки теплообменника в V',
                    cost: '€1 400–2 600',
                    ifIgnored: 'Сильная течь масла',
                    damageCost: '€3 200+'
                  },
                  {
                    tier: 'red',
                    km: '215–250+ тыс. км / 13–16 лет',
                    action: 'Чистка DPF, турбина и заслонки',
                    cost: '€1 200–2 600',
                    ifIgnored: 'Аварийный режим / ТО',
                    damageCost: '€3 800+'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 9.9,
            badges: {
              en: ['620 Nm @ 1,600 rpm', 'Effortless 9-Speed Cruise'],
              de: ['620 Nm ab 1.600/min', 'Müheloses 9-Gang-Gleiten'],
              ru: ['620 Н·м @ 1 600 об/мин', 'Лёгкий крейсер на 9-й']
            }
          },
          transmissionDriveline: {
            score: 9.2,
            badges: {
              en: ['Sublime 9G-Tronic', 'Ultra-Low Highway RPM'],
              de: ['Exzellente 9G-Tronic', 'Sehr niedrige Drehzahl'],
              ru: ['Шикарная 9G-Tronic', 'Низкие обороты на трассе']
            }
          },
          buildQualityRust: {
            score: 8.1,
            badges: {
              en: ['Galvanized W212 Shell', 'Check Rear Subframe Rust'],
              de: ['Verzinkte W212-Karosserie', 'Hinterachsträger prüfen'],
              ru: ['Оцинкованный кузов W212', 'Проверять задний подрамник']
            }
          },
          electronicsReliability: {
            score: 7.7,
            badges: {
              en: ['Solid Executive Electronics', 'Check Airbags / ELV Lock'],
              de: ['Solide Oberklasse-Elektrik', 'ELV-Lenkradschloss prüfen'],
              ru: ['Надёжная электрика E-класса', 'Проверять замок руля ELV']
            }
          },
          rideNoiseComfort: {
            score: 9.3,
            badges: {
              en: ['~65 dB Autobahn Serenity', 'Direct-Control Suspension'],
              de: ['~65 dB Autobahn-Ruhe', 'Direct-Control-Fahrwerk'],
              ru: ['~65 дБ тишина на трассе', 'Подвеска Direct Control']
            }
          },
          interiorQualityFeatures: {
            score: 8.6,
            badges: {
              en: ['Bank-Vault Build Quality', 'Tactile COMAND Rotary UI'],
              de: ['Tresorartige Verarbeitung', 'Griffiger COMAND-Drehregler'],
              ru: ['Монолитная сборка салона', 'Удобная шайба COMAND']
            }
          },
          visibilityManeuverability: {
            score: 7.4,
            badges: {
              en: ['11.25 m RWD Turning Circle', '4.88 m Executive Length'],
              de: ['11,25 m Heckantrieb-Wendekreis', '4,88 m Oberklasse-Länge'],
              ru: ['11,25 м разворот (задний привод)', '4,88 м длина бизнес-седана']
            }
          },
          safetyProtection: {
            score: 8.8,
            badges: {
              en: ['★★★★★ Euro NCAP (2009)', 'Attention Assist · 7–9 Airbags'],
              de: ['★★★★★ Euro NCAP (2009)', 'Müdigkeitswarner · 7–9 Airbags'],
              ru: ['★★★★★ Euro NCAP (2009)', 'Контроль усталости · 7–9 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.4,
            badges: {
              en: ['2,874 mm Long Wheelbase', 'Relaxed Adult Rear Cabin'],
              de: ['2.874 mm langer Radstand', 'Entspannter Fond für Erwachsene'],
              ru: ['2 874 мм колёсная база', 'Просторный задний ряд']
            }
          },
          interiorBootSpace: {
            score: 7.6,
            badges: {
              en: ['540 L Sedan Boot', 'Optional Split-Fold Backrest'],
              de: ['540 L Kofferraum', 'Umklappbare Rückbank optional'],
              ru: ['540 л багажник седана', 'Складная спинка опционально']
            }
          },
          payloadTowing: {
            score: 9.1,
            badges: {
              en: ['2,100 kg Braked Towing', '550 kg Payload · 100 kg Roof'],
              de: ['2.100 kg Anhängelast', '550 kg Zuladung · 100 kg Dach'],
              ru: ['2 100 кг прицеп', '550 кг нагрузка · 100 кг крыша']
            }
          },
          accelerationOvertaking: {
            score: 9,
            badges: {
              en: ['0–100 km/h: 6.4 s', '250 km/h Top Speed'],
              de: ['0–100 km/h: 6,4 s', '250 km/h Spitze'],
              ru: ['0–100 км/ч: 6,4 s', 'Макс. 250 km/h']
            }
          },
          handlingAgility: {
            score: 8,
            badges: {
              en: ['Composed RWD Autobahn Balance', 'Crisp Executive Turn-In'],
              de: ['Souveräne Heckantrieb-Balance', 'Ruhiger Geradeauslauf'],
              ru: ['Эталонная курсовая устойчивость', 'Выверенный заднеприводный баланс']
            }
          },
          brakingPerformance: {
            score: 8.5,
            badges: {
              en: ['~34.4 m (100–0 km/h)', 'Large Ventilated Discs'],
              de: ['~34,4 m (100–0 km/h)', 'Große innenbel. Scheiben'],
              ru: ['~34,4 m (100–0 км/ч)', 'Крупные вентилир. диски']
            }
          },
          efficiencyFuel: {
            score: 6.7,
            badges: {
              en: ['6.5–7.3 L/100km', '59 L · ~855 km'],
              de: ['6,5–7,3 L/100km', '59 L · ~855 km'],
              ru: ['6,5–7,3 л/100 км', '59 л · ~855 км']
            }
          },
          taxInsuranceNorm: {
            score: 5.3,
            badges: {
              en: ['Euro 6 · Urban Access', '3.0L Diesel Tax Tier'],
              de: ['Euro 6 · Umweltzonen-frei', '3.0L-Dieselsteuer'],
              ru: ['Euro 6 · Допуск в города', 'Налог за 3,0 л дизель']
            }
          },
          maintenanceRepairCosts: {
            score: 7.5,
            badges: {
              en: ['AdBlue + NOx Budget', 'Premium 9G Fluid Pan'],
              de: ['AdBlue- & NOx-Budget', '9G-Ölwanne einplanen'],
              ru: ['Бюджет на AdBlue и NOx', 'Поддон-фильтр 9G-Tronic']
            },
            repairGuide: {
              routine: [
                {
                  item: {
                    en: '7G-Tronic / 9G-Tronic Automatic Fluid & Filter (every 60,000 km)',
                    de: '7G-/9G-Tronic-Getriebeölspülung (alle 60.000 km)',
                    ru: 'Замена масла в АКПП 7G-/9G-Tronic (раз в 60 тыс. км)'
                  },
                  interval: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 J.', ru: '60 тыс. км / 4 г.' },
                  cost: '€400–€580'
                },
                {
                  item: {
                    en: 'Diesel Fuel Filter, Glow Plugs & Air Filters (Dual)',
                    de: 'Dieselfilter, Glühkerzen & Doppel-Luftfilter',
                    ru: 'Топливный фильтр, свечи накала и два воздушных фильтра'
                  },
                  interval: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 J.', ru: '60 тыс. км / 3 г.' },
                  cost: '€320–€550'
                }
              ],
              critical: [
                {
                  item: {
                    en: 'V-Valley Oil Cooler Seals & Intake Swirl-Flap Linkage',
                    de: 'Ölkühlerdichtungen im V & Drallklappen-Gestänge',
                    ru: 'Прокладки теплообменника в развале V и вихревые заслонки'
                  },
                  interval: { en: '120–180k km', de: '120–180 Tkm', ru: '120–180 тыс. км' },
                  cost: '€1,400–€2,600'
                },
                {
                  item: {
                    en: 'DPF / AdBlue Tank Heater & NOx Sensors (BlueTEC Euro 6)',
                    de: 'DPF / AdBlue-Tankheizung & NOx-Sensoren (BlueTEC)',
                    ru: 'DPF / подогрев бака AdBlue и датчики NOx (BlueTEC)'
                  },
                  interval: { en: '120–190k km', de: '120–190 Tkm', ru: '120–190 тыс. км' },
                  cost: '€850–€1,800'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.3,
            badges: {
              en: ['Top Euro 6 V6 Resale', 'Always High Demand'],
              de: ['Gefragtester Euro-6-V6', 'Sehr hoher Werterhalt'],
              ru: ['Топ спроса Euro 6 V6', 'Отлично держит цену']
            }
          }
        }
      }
    ],
    buyerFitGroups: {
      'petrol-m271': {
        ideal: ['w212BankVault', 'w212Space', 'w212PetrolSmooth'],
        skip: ['w212M271Risk', 'w212ParkSize', 'w212PremiumParts']
      },
      'petrol-m274': {
        ideal: ['w212BankVault', 'w212Space', 'w212PetrolSmooth', 'w212Tow'],
        skip: ['w212ParkSize', 'w212PremiumParts', 'w212V8Cost']
      },
      'petrol-v6': {
        ideal: ['w212BankVault', 'w212Space', 'w212PetrolSmooth', 'w212Tow'],
        skip: ['w212ParkSize', 'w212PremiumParts', 'w212V8Cost']
      },
      'petrol-v8': {
        ideal: ['w212BankVault', 'w212V8Joy', 'w212Space', 'w212Tow'],
        skip: ['w212V8Cost', 'w212ParkSize', 'w212PremiumParts']
      },
      'diesel-4': {
        ideal: ['w212DieselHero', 'w212BankVault', 'w212Space', 'w212Tow'],
        skip: ['w212ShortTrips', 'w212ParkSize', 'w212PremiumParts']
      },
      'diesel-hybrid': {
        ideal: ['w212DieselHero', 'w212BankVault', 'w212Space'],
        skip: ['w212HybridRisk', 'w212ShortTrips', 'w212ParkSize']
      },
      'diesel-v6': {
        ideal: ['w212DieselHero', 'w212BankVault', 'w212Tow', 'w212Space'],
        skip: ['w212ShortTrips', 'w212ParkSize', 'w212PremiumParts']
      }
    }
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    {
      id: 'obsidianschwarz-metallic',
      code: '197',
      hex: '#141619',
      isDefault: true,
      name: { en: 'Obsidian Black Metallic', de: 'Obsidianschwarz Metallic', ru: 'Чёрный обсидиан металлик' },
      glow: 'rgba(42, 48, 56, 0.22)'
    },
    {
      id: 'polarweiss',
      code: '149',
      hex: '#f2f3f5',
      isDefault: false,
      name: { en: 'Polar White', de: 'Polarweiß', ru: 'Полярный белый' },
      glow: 'rgba(242, 243, 245, 0.16)'
    },
    {
      id: 'iridiumsilber-metallic',
      code: '775',
      hex: '#c8cdd1',
      isDefault: false,
      name: { en: 'Iridium Silver Metallic', de: 'Iridiumsilber Metallic', ru: 'Серебристый иридий металлик' },
      glow: 'rgba(200, 205, 209, 0.18)'
    },
    {
      id: 'tenoritgrau-metallic',
      code: '755',
      hex: '#4d5259',
      isDefault: false,
      name: { en: 'Tenorite Grey Metallic', de: 'Tenoritgrau Metallic', ru: 'Серый тенорит металлик' },
      glow: 'rgba(77, 82, 89, 0.20)'
    },
    {
      id: 'palladiumsilber-metallic',
      code: '792',
      hex: '#94989c',
      isDefault: false,
      name: { en: 'Palladium Silver Metallic', de: 'Palladiumsilber Metallic', ru: 'Серебристый палладий металлик' },
      glow: 'rgba(148, 152, 156, 0.18)'
    },
    {
      id: 'cavansitblau-metallic',
      code: '890',
      hex: '#1c2b45',
      isDefault: false,
      name: { en: 'Cavansite Blue Metallic', de: 'Cavansitblau Metallic', ru: 'Синий кавансит металлик' },
      glow: 'rgba(28, 43, 69, 0.24)'
    },
    {
      id: 'dolomitbraun-metallic',
      code: '526',
      hex: '#4e3c32',
      isDefault: false,
      name: { en: 'Dolomite Brown Metallic', de: 'Dolomitbraun Metallic', ru: 'Коричневый доломит металлик' },
      glow: 'rgba(78, 60, 50, 0.22)'
    },
    {
      id: 'diamantweiss-bright',
      code: '799',
      hex: '#e9e7e2',
      isDefault: false,
      name: { en: 'Diamond White Bright', de: 'Diamantweiß Bright Metallic', ru: 'Бриллиантовый белый металлик' },
      glow: 'rgba(233, 231, 226, 0.16)'
    }
  ],
  engineDates: {
    'e200-cgi': '09/2009–03/2013',
    'e200-m274': '04/2013–03/2016',
    'e250-cgi': '06/2009–03/2013',
    'e250-m274': '04/2013–03/2016',
    'e300-m276': '07/2011–12/2014',
    'e350-cgi': '03/2009–07/2011',
    'e350-m276': '07/2011–12/2014',
    'e400-biturbo': '04/2013–03/2016',
    'e500-5.5-v8': '03/2009–07/2011',
    'e500-4.7-biturbo': '08/2011–03/2016',
    'e200-cdi': '09/2009–03/2016',
    'e220-cdi-bluetec': '03/2009–03/2016',
    'e250-cdi-bluetec': '03/2009–03/2016',
    'e300-bluetec-hybrid': '06/2012–03/2015',
    'e300-350-cdi-231': '03/2009–05/2013',
    'e350-cdi-265': '04/2011–03/2013',
    'e350-bluetec-258': '04/2013–03/2016'
  },
  inDepth: {
    verdict: {
      en: 'The **W212 Mercedes-Benz E-Class** marks the return of old-school "over-engineered" German solidity after the troubled early W211 era. With its galvanized shell, **whisper-quiet 64–65 dB Autobahn cabin**, **540 L boot**, and proven torque-converter automatics (**5G/7G/9G-Tronic**), it easily crosses **300,000–500,000 km** with regular servicing.\n\nThe **2013 Facelift (MoPf)** is the sweet spot thanks to crisp single-piece **LED headlights**, upgraded Euro 6 engines (**M274 petrol, BlueTEC diesels**), and optional **9G-Tronic**. Pick the **E 220 BlueTEC** for everyday economy, the **E 350 M276 V6** or **E 400 BiTurbo** for long-term petrol bliss, or a carefully inspected **E 500** if you crave flagship V8 magic.',
      de: 'Die **Mercedes-Benz E-Klasse (W212)** steht für die Rückkehr zur legendären, grundsoliden Mercedes-Qualität nach den Problemen der frühen W211-Jahre. Verzinkte Karosserie, **64–65 dB Autobahnruhe**, **540 L Kofferraum** und ausgereifte Wandlerautomaten (**5G-/7G-/9G-Tronic**) ermöglichen bei Pflege problemlos **300.000–500.000 km**.\n\nBesonders begehrt ist die **Modellpflege (MoPf) ab 2013** mit einteiligen **LED-Scheinwerfern**, Euro-6-Motoren (**M274, BlueTEC**) und optionaler **9G-Tronic**. Der **E 220 BlueTEC** ist der kluge Alltags-Bestseller, **E 350 V6 (M276)** und **E 400** glänzen als Dauerläufer-Benziner, und der **E 500** liefert klassische V8-Oberklasse-Faszination.',
      ru: '**Mercedes-Benz E-класс (W212)** вернул бренду легендарную монументальную надёжность после проблемных ранних лет W211. Оцинкованный кузов, **тишина 64–65 дБ на автобане**, **багажник 540 л** и проверенные классические автоматы (**5G/7G/9G-Tronic**) позволяют легко проходить **300 000–500 000 км**.\n\n**Рестайлинг 2013 года** — золотая середина благодаря цельной **LED-оптике**, моторам Euro 6 (**M274, BlueTEC**) и опциональной **9G-Tronic**. Выбирайте **E 220 BlueTEC** для экономии, **E 350 V6 (M276)** или **E 400** для бензинового кайфа, либо тщательно проверенный **E 500** ради магии V8.'
    },
    engineCosts: {
      'e200-cgi': { group: 'petrol-m271', avgFuelL100: 8, fuelPrice: 1.75, tax: 176, ins: 640, service: 520 },
      'e200-m274': { group: 'petrol-m274', avgFuelL100: 7.4, fuelPrice: 1.75, tax: 160, ins: 660, service: 490 },
      'e250-cgi': { group: 'petrol-m271', avgFuelL100: 8.2, fuelPrice: 1.75, tax: 184, ins: 690, service: 540 },
      'e250-m274': { group: 'petrol-m274', avgFuelL100: 7.6, fuelPrice: 1.75, tax: 168, ins: 710, service: 510 },
      'e300-m276': { group: 'petrol-v6', avgFuelL100: 8.6, fuelPrice: 1.75, tax: 250, ins: 780, service: 560 },
      'e350-cgi': { group: 'petrol-v6', avgFuelL100: 9, fuelPrice: 1.75, tax: 286, ins: 820, service: 620 },
      'e350-m276': { group: 'petrol-v6', avgFuelL100: 8.8, fuelPrice: 1.75, tax: 266, ins: 840, service: 570 },
      'e400-biturbo': { group: 'petrol-v6', avgFuelL100: 9.2, fuelPrice: 1.75, tax: 234, ins: 940, service: 680 },
      'e500-5.5-v8': { group: 'petrol-v8', avgFuelL100: 12, fuelPrice: 1.75, tax: 488, ins: 1120, service: 890 },
      'e500-4.7-biturbo': { group: 'petrol-v8', avgFuelL100: 11.2, fuelPrice: 1.75, tax: 418, ins: 1190, service: 960 },
      'e200-cdi': { group: 'diesel-4', avgFuelL100: 6, fuelPrice: 1.65, tax: 310, ins: 720, service: 490 },
      'e220-cdi-bluetec': { group: 'diesel-4', avgFuelL100: 5.9, fuelPrice: 1.65, tax: 315, ins: 760, service: 510 },
      'e250-cdi-bluetec': { group: 'diesel-4', avgFuelL100: 6.2, fuelPrice: 1.65, tax: 322, ins: 810, service: 540 },
      'e300-bluetec-hybrid': { group: 'diesel-hybrid', avgFuelL100: 5.2, fuelPrice: 1.65, tax: 280, ins: 790, service: 640 },
      'e300-350-cdi-231': { group: 'diesel-v6', avgFuelL100: 7.4, fuelPrice: 1.65, tax: 465, ins: 890, service: 680 },
      'e350-cdi-265': { group: 'diesel-v6', avgFuelL100: 7.5, fuelPrice: 1.65, tax: 468, ins: 920, service: 680 },
      'e350-bluetec-258': { group: 'diesel-v6', avgFuelL100: 6.9, fuelPrice: 1.65, tax: 446, ins: 940, service: 710 }
    },
    groups: {
      'petrol-m271': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Top 20%', note: 'Strong chassis, lighting & emissions durability across age bands' },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Above Average',
              note: 'Proven executive reliability when serviced on schedule'
            },
            { source: 'Typical Lifespan', value: '220,000+ km', note: 'Realistic service life with preventive maintenance' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Top 20%', note: 'Starke Fahrwerks-, Licht- und Abgaswerte über alle Altersklassen' },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Überdurchschnittlich',
              note: 'Bewährte Oberklasse-Zuverlässigkeit bei lückenloser Pflege'
            },
            {
              source: 'Typische Laufleistung',
              value: '220,000+ km',
              note: 'Realistische Lebenserwartung bei planmäßiger Wartung'
            }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Top 20%', note: 'Высокие оценки подвески, оптики и экологии на вторичке' },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Выше среднего',
              note: 'Проверенная надёжность бизнес-класса при плановом ТО'
            },
            { source: 'Типичный ресурс', value: '220,000+ km', note: 'Реальный пробег при своевременном обслуживании' }
          ]
        },
        extendedChecks: {
          en: [
            'Stone-cold start check for 2-second M271 chain rattle.',
            'Smell oil filler cap for strong petrol dilution.',
            'Confirm rear subframe rust inspection / goodwill status.'
          ],
          de: [
            'Eiskalter Start ohne 2-Sekunden-M271-Kettenrasseln.',
            'Am Öldeckel auf starken Benzingeruch prüfen.',
            'Hinterachsträger auf Rost oder Kulanztausch prüfen.'
          ],
          ru: [
            'Холодный пуск без 2-секундного грохота цепи M271.',
            'Проверить запах бензина от крышки маслозаливной горловины.',
            'Осмотреть задний подрамник на коррозию.'
          ]
        },
        savingsNote: {
          en: 'Buy only examples with documented M271 EVO timing-chain & adjuster replacement (€1,600–€2,800 saved).',
          de: 'Nur Exemplare mit belegtem M271-Steuerkettenwechsel kaufen (1.600–2.800 € gespart).',
          ru: 'Покупайте только с подтверждённой заменой цепи и муфт M271 (экономия €1 600–2 800).'
        },
        market: {
          supplyDemand: {
            en: 'Affordable entry into W212 luxury; clean low-mile pre-facelift sedans stay steady around €9.5k–€12k.',
            de: 'Günstiger Einstieg in den W212; gepflegte Vor-MoPf-Modelle liegen stabil bei 9.500–12.000 €.',
            ru: 'Доступный вход в W212; живые дорестайлинги держатся в районе €9 500–12 000.'
          },
          sweetSpot: {
            en: '2013–2016 Facelift (MoPf) Avantgarde with documented Mercedes service history and clean rear subframe.',
            de: '2013–2016 Modellpflege (MoPf) Avantgarde mit lückenloser Servicehistorie und gesundem Hinterachsträger.',
            ru: 'Рестайлинг 2013–2016 Avantgarde с прозрачной историей ТО и живым задним подрамником.'
          },
          outlook3to5yr: {
            en: 'Well-preserved Facelift W212 sedans remain firmly sought after with gentle, predictable depreciation.',
            de: 'Gepflegte MoPf-W212 bleiben stark nachgefragt und zeigen nur geringen, berechenbaren Wertverlust.',
            ru: 'Ухоженные рестайлинги W212 сохраняют высокий спрос и очень плавную потерю стоимости.'
          }
        },
        watchoutExtra: {
          en: ['Avoid stretched 25,000 km oil intervals.', 'Inspect ELV electronic steering lock history.'],
          de: ['Keine überzogenen 25.000-km-Ölwechsel.', 'ELV-Lenkradschloss-Historie prüfen.'],
          ru: ['Избегайте интервалов масла 25 тыс. км.', 'Уточните состояние замка руля ELV.']
        }
      },
      'petrol-m274': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Top 15%', note: 'Strong chassis, lighting & emissions durability across age bands' },
            { source: 'ADAC Pannenstatistik', value: 'Strong', note: 'Proven executive reliability when serviced on schedule' },
            { source: 'Typical Lifespan', value: '260,000+ km', note: 'Realistic service life with preventive maintenance' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Top 15%', note: 'Starke Fahrwerks-, Licht- und Abgaswerte über alle Altersklassen' },
            { source: 'ADAC Pannenstatistik', value: 'Stark', note: 'Bewährte Oberklasse-Zuverlässigkeit bei lückenloser Pflege' },
            {
              source: 'Typische Laufleistung',
              value: '260,000+ km',
              note: 'Realistische Lebenserwartung bei planmäßiger Wartung'
            }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Top 15%', note: 'Высокие оценки подвески, оптики и экологии на вторичке' },
            { source: 'ADAC Pannenstatistik', value: 'Высокая', note: 'Проверенная надёжность бизнес-класса при плановом ТО' },
            { source: 'Типичный ресурс', value: '260,000+ km', note: 'Реальный пробег при своевременном обслуживании' }
          ]
        },
        extendedChecks: {
          en: [
            'Listen cold for crisp wrist-pin ticking (early 2013–15 units).',
            'Check thermostat/water-pump housing for coolant residue.',
            'Verify 60,000 km 7G-Tronic Plus fluid flush receipts.'
          ],
          de: [
            'Kaltstart auf helles Kolbenbolzen-Tickern prüfen (2013–15).',
            'Thermostatgehäuse und Wasserpumpe auf Kühlmittelkrusten prüfen.',
            '60.000-km-Getriebeölservice der 7G-Tronic Plus belegen lassen.'
          ],
          ru: [
            'Холодный запуск без стука поршневых пальцев (2013–15).',
            'Осмотреть термостат и помпу на следы антифриза.',
            'Проверить чеки на замену масла в 7G-Tronic Plus.'
          ]
        },
        savingsNote: {
          en: '2015–2016 Facelift builds offer the best blend of Euro 6 longevity and low maintenance bills.',
          de: 'Baujahre 2015–2016 bieten die beste Mischung aus Euro-6-Zukunftssicherheit und geringen Folgekosten.',
          ru: 'Рестайлинги 2015–2016 дают лучший баланс надёжности Euro 6 и цены обслуживания.'
        },
        market: {
          supplyDemand: {
            en: 'High demand in Germany as a clean alternative to urban-restricted diesels; €13.5k–€18k.',
            de: 'Hohe Nachfrage als saubere Alternative zu älteren Dieseln; 13.500–18.000 €.',
            ru: 'Высокий спрос как чистая альтернатива дизелям; €13 500–18 000.'
          },
          sweetSpot: {
            en: '2013–2016 Facelift (MoPf) Avantgarde with documented Mercedes service history and clean rear subframe.',
            de: '2013–2016 Modellpflege (MoPf) Avantgarde mit lückenloser Servicehistorie und gesundem Hinterachsträger.',
            ru: 'Рестайлинг 2013–2016 Avantgarde с прозрачной историей ТО и живым задним подрамником.'
          },
          outlook3to5yr: {
            en: 'Well-preserved Facelift W212 sedans remain firmly sought after with gentle, predictable depreciation.',
            de: 'Gepflegte MoPf-W212 bleiben stark nachgefragt und zeigen nur geringen, berechenbaren Wertverlust.',
            ru: 'Ухоженные рестайлинги W212 сохраняют высокий спрос и очень плавную потерю стоимости.'
          }
        },
        watchoutExtra: {
          en: [
            'Inspect rear steel subframe in salted climates.',
            'Confirm LED Intelligent Light System beam motors work cleanly.'
          ],
          de: ['Hinterachsträger im Streusalz-Gebiet prüfen.', 'Stellmotoren der LED-ILS-Scheinwerfer testen.'],
          ru: ['Осмотрите задний подрамник в регионах с реагентами.', 'Проверьте работу адаптивных фар LED ILS.']
        }
      },
      'petrol-v6': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Top 10%', note: 'Strong chassis, lighting & emissions durability across age bands' },
            { source: 'ADAC Pannenstatistik', value: 'Excellent', note: 'Proven executive reliability when serviced on schedule' },
            { source: 'Typical Lifespan', value: '300,000+ km', note: 'Realistic service life with preventive maintenance' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Top 10%', note: 'Starke Fahrwerks-, Licht- und Abgaswerte über alle Altersklassen' },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Exzellent',
              note: 'Bewährte Oberklasse-Zuverlässigkeit bei lückenloser Pflege'
            },
            {
              source: 'Typische Laufleistung',
              value: '300,000+ km',
              note: 'Realistische Lebenserwartung bei planmäßiger Wartung'
            }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Top 10%', note: 'Высокие оценки подвески, оптики и экологии на вторичке' },
            { source: 'ADAC Pannenstatistik', value: 'Отличная', note: 'Проверенная надёжность бизнес-класса при плановом ТО' },
            { source: 'Типичный ресурс', value: '300,000+ km', note: 'Реальный пробег при своевременном обслуживании' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify zero 2-second timing-chain rattle on stone-cold start.',
            'Check oil-filter housing and front covers for weeping.',
            'Inspect brake discs and tyres on fast E 400 BiTurbo cars.'
          ],
          de: [
            'Kein 2-Sekunden-Kettenrasseln beim eiskalten Start.',
            'Ölfiltergehäuse und Stirndeckel auf Ölfeuchte prüfen.',
            'Bremsscheiben & Reifen bei schnellen E 400 genau prüfen.'
          ],
          ru: [
            'Никакого 2-секундного шума цепи при холодном старте.',
            'Осмотреть корпус маслофильтра и крышки на течи.',
            'Проверить износ дисков и шин на быстрых E 400.'
          ]
        },
        savingsNote: {
          en: 'M276 3.5L V6 naturally aspirated engines avoid turbo and DPF expenses completely.',
          de: 'Die M276-Saug-V6 vermeiden Turbo- und DPF-Folgekosten vollständig.',
          ru: 'Атмосферные V6 M276 полностью избавляют от затрат на турбины и DPF.'
        },
        market: {
          supplyDemand: {
            en: 'Rare enthusiast gems holding value firmly: €15k–€24k depending on E 300 / E 350 / E 400.',
            de: 'Seltene Liebhaberstücke mit starkem Werterhalt: 15.000–24.000 €.',
            ru: 'Редкие любимцы энтузиастов с крепкой ценой: €15 000–24 000.'
          },
          sweetSpot: {
            en: '2013–2016 Facelift (MoPf) Avantgarde with documented Mercedes service history and clean rear subframe.',
            de: '2013–2016 Modellpflege (MoPf) Avantgarde mit lückenloser Servicehistorie und gesundem Hinterachsträger.',
            ru: 'Рестайлинг 2013–2016 Avantgarde с прозрачной историей ТО и живым задним подрамником.'
          },
          outlook3to5yr: {
            en: 'Well-preserved Facelift W212 sedans remain firmly sought after with gentle, predictable depreciation.',
            de: 'Gepflegte MoPf-W212 bleiben stark nachgefragt und zeigen nur geringen, berechenbaren Wertverlust.',
            ru: 'Ухоженные рестайлинги W212 сохраняют высокий спрос и очень плавную потерю стоимости.'
          }
        },
        watchoutExtra: {
          en: [
            'Budget slightly higher 3.5L road tax & fuel vs. 4-cylinder cars.',
            'Check complete Mercedes service book before paying top money.'
          ],
          de: [
            'Etwas höhere Steuer & Verbrauch gegenüber 4-Zylindern einplanen.',
            'Bei Top-Preisen lückenlose Servicehistorie verlangen.'
          ],
          ru: [
            'Закладывайте больший налог и расход относительно 4 цилиндров.',
            'Требуйте прозрачную историю обслуживания.'
          ]
        }
      },
      'petrol-v8': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Top 15%', note: 'Strong chassis, lighting & emissions durability across age bands' },
            { source: 'ADAC Pannenstatistik', value: 'Strong', note: 'Proven executive reliability when serviced on schedule' },
            { source: 'Typical Lifespan', value: '260,000+ km', note: 'Realistic service life with preventive maintenance' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Top 15%', note: 'Starke Fahrwerks-, Licht- und Abgaswerte über alle Altersklassen' },
            { source: 'ADAC Pannenstatistik', value: 'Stark', note: 'Bewährte Oberklasse-Zuverlässigkeit bei lückenloser Pflege' },
            {
              source: 'Typische Laufleistung',
              value: '260,000+ km',
              note: 'Realistische Lebenserwartung bei planmäßiger Wartung'
            }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Top 15%', note: 'Высокие оценки подвески, оптики и экологии на вторичке' },
            { source: 'ADAC Pannenstatistik', value: 'Высокая', note: 'Проверенная надёжность бизнес-класса при плановом ТО' },
            { source: 'Типичный ресурс', value: '260,000+ km', note: 'Реальный пробег при своевременном обслуживании' }
          ]
        },
        extendedChecks: {
          en: [
            'Specialist cylinder borescope inspection on pre-2015 M278 E 500s.',
            'Overnight park test to verify Airmatic air struts hold level.',
            'Check camshaft adjuster magnet connectors for oil wicking.'
          ],
          de: [
            'Zwingende Zylinder-Endoskopie bei M278 E 500 vor 2015.',
            'Über-Nacht-Test: Hält die Airmatic ihr Niveau?',
            'Stecker der Nockenwellenmagnete auf Öl prüfen.'
          ],
          ru: [
            'Обязательная эндоскопия цилиндров на M278 E 500 до 2015 г.',
            'Ночная проверка: не проседает ли пневмоподвеска Airmatic?',
            'Проверить разъёмы магнитов распредвалов на масло.'
          ]
        },
        savingsNote: {
          en: 'Set aside a €2,500–€3,500 reserve for Airmatic and brakes on high-mileage V8s.',
          de: 'Für Airmatic und große Bremsen sollten 2.500–3.500 € Reserve bereitliegen.',
          ru: 'Держите резерв €2 500–3 500 на пневмоподвеску и крупные тормоза.'
        },
        market: {
          supplyDemand: {
            en: 'Coveted future classics; clean low-mile E 500s steadily appreciate at €19k–€30k.',
            de: 'Gesuchte künftige Klassiker; gepflegte E 500 sind extrem wertstabil (19.000–30.000 €).',
            ru: 'Ценная будущая классика; живые E 500 стабильно стоят €19 000–30 000.'
          },
          sweetSpot: {
            en: '2013–2016 Facelift (MoPf) Avantgarde with documented Mercedes service history and clean rear subframe.',
            de: '2013–2016 Modellpflege (MoPf) Avantgarde mit lückenloser Servicehistorie und gesundem Hinterachsträger.',
            ru: 'Рестайлинг 2013–2016 Avantgarde с прозрачной историей ТО и живым задним подрамником.'
          },
          outlook3to5yr: {
            en: 'Well-preserved Facelift W212 sedans remain firmly sought after with gentle, predictable depreciation.',
            de: 'Gepflegte MoPf-W212 bleiben stark nachgefragt und zeigen nur geringen, berechenbaren Wertverlust.',
            ru: 'Ухоженные рестайлинги W212 сохраняют высокий спрос и очень плавную потерю стоимости.'
          }
        },
        watchoutExtra: {
          en: [
            'Avoid tuned/remapped M278 examples with unknown maintenance.',
            'Verify rear differential & propshaft flex-disc condition.'
          ],
          de: [
            'Keine leistungsgesteigerten M278 ohne belegbare Historie.',
            'Hardyscheiben und Hinterachs-Differenzial prüfen.'
          ],
          ru: [
            'Избегайте чипованных M278 без подтверждённой истории.',
            'Осмотрите эластичные муфты кардана и редуктор.'
          ]
        }
      },
      'diesel-4': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Top 12%', note: 'Strong chassis, lighting & emissions durability across age bands' },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Very Strong',
              note: 'Proven executive reliability when serviced on schedule'
            },
            { source: 'Typical Lifespan', value: '400,000+ km', note: 'Realistic service life with preventive maintenance' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Top 12%', note: 'Starke Fahrwerks-, Licht- und Abgaswerte über alle Altersklassen' },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Sehr stark',
              note: 'Bewährte Oberklasse-Zuverlässigkeit bei lückenloser Pflege'
            },
            {
              source: 'Typische Laufleistung',
              value: '400,000+ km',
              note: 'Realistische Lebenserwartung bei planmäßiger Wartung'
            }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Top 12%', note: 'Высокие оценки подвески, оптики и экологии на вторичке' },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Очень высокая',
              note: 'Проверенная надёжность бизнес-класса при плановом ТО'
            },
            { source: 'Типичный ресурс', value: '400,000+ km', note: 'Реальный пробег при своевременном обслуживании' }
          ]
        },
        extendedChecks: {
          en: [
            'Listen at cold start for OM651 rear timing-chain tensioner noise.',
            'Check plastic coolant flange for dried pink residue.',
            'Confirm car is not a repainted high-mileage ex-taxi (VIN check).'
          ],
          de: [
            'Kaltstart auf Geräusche des hinteren OM651-Kettenspanners prüfen.',
            'Kunststoff-Kühlwasserflansch auf Kühlmittelreste kontrollieren.',
            'Per FIN prüfen, dass kein umlackiertes Ex-Taxi vorliegt.'
          ],
          ru: [
            'Послушать задний натяжитель цепи OM651 на холодную.',
            'Осмотреть пластиковый фланец ОЖ на следы подтёков.',
            'Проверить по VIN, что машина не была перекрашенным такси.'
          ]
        },
        savingsNote: {
          en: '2012+ post-recall OM651 units with 9G-Tronic (2014+) minimize running costs.',
          de: 'Ab 2012 überarbeitete OM651 (ab 2014 mit 9G-Tronic) senken laufende Kosten deutlich.',
          ru: 'Версии OM651 с 2012 г. (и с 9G-Tronic с 2014 г.) дают минимум затрат.'
        },
        market: {
          supplyDemand: {
            en: 'Germany’s fastest-selling executive sedan; huge supply across €10k–€18k.',
            de: 'Meistgefragte gebrauchte Oberklasse in Deutschland; riesige Auswahl (10.000–18.000 €).',
            ru: 'Самый ликвидный бизнес-седан Германии; огромный выбор за €10 000–18 000.'
          },
          sweetSpot: {
            en: '2013–2016 Facelift (MoPf) Avantgarde with documented Mercedes service history and clean rear subframe.',
            de: '2013–2016 Modellpflege (MoPf) Avantgarde mit lückenloser Servicehistorie und gesundem Hinterachsträger.',
            ru: 'Рестайлинг 2013–2016 Avantgarde с прозрачной историей ТО и живым задним подрамником.'
          },
          outlook3to5yr: {
            en: 'Well-preserved Facelift W212 sedans remain firmly sought after with gentle, predictable depreciation.',
            de: 'Gepflegte MoPf-W212 bleiben stark nachgefragt und zeigen nur geringen, berechenbaren Wertverlust.',
            ru: 'Ухоженные рестайлинги W212 сохраняют высокий спрос и очень плавную потерю стоимости.'
          }
        },
        watchoutExtra: {
          en: ['Budget NOx sensors on Euro 6 BlueTEC variants.', 'Check rear steel subframe rust before purchase.'],
          de: ['NOx-Sensoren bei Euro-6-BlueTEC einplanen.', 'Hinterachsträger vor dem Kauf auf Rost prüfen.'],
          ru: ['Учитывайте ресурс датчиков NOx на Euro 6 BlueTEC.', 'Проверьте задний подрамник на коррозию.']
        }
      },
      'diesel-hybrid': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Top 20%', note: 'Strong chassis, lighting & emissions durability across age bands' },
            { source: 'ADAC Pannenstatistik', value: 'Average', note: 'Proven executive reliability when serviced on schedule' },
            { source: 'Typical Lifespan', value: '260,000+ km', note: 'Realistic service life with preventive maintenance' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Top 20%', note: 'Starke Fahrwerks-, Licht- und Abgaswerte über alle Altersklassen' },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Durchschnitt',
              note: 'Bewährte Oberklasse-Zuverlässigkeit bei lückenloser Pflege'
            },
            {
              source: 'Typische Laufleistung',
              value: '260,000+ km',
              note: 'Realistische Lebenserwartung bei planmäßiger Wartung'
            }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Top 20%', note: 'Высокие оценки подвески, оптики и экологии на вторичке' },
            { source: 'ADAC Pannenstatistik', value: 'Средняя', note: 'Проверенная надёжность бизнес-класса при плановом ТО' },
            { source: 'Типичный ресурс', value: '260,000+ km', note: 'Реальный пробег при своевременном обслуживании' }
          ]
        },
        extendedChecks: {
          en: [
            'Obtain specialist HV-battery state-of-health (SoH) certificate.',
            'Test seamless transition between electric glide and diesel restart.',
            'Check cooling system for both ICE and hybrid inverter loop.'
          ],
          de: [
            'HV-Batterie-Zustandsbericht (SoH) vor Kauf anfordern.',
            'Ruckfreien Wechsel zwischen E-Segeln und Diesel testen.',
            'Kühlmittelstände für Motor und Inverter prüfen.'
          ],
          ru: [
            'Запросить сертификат здоровья высоковольтной батареи (SoH).',
            'Проверить плавность перехода с электротяги на дизель.',
            'Осмотреть уровень охлаждения двигателя и инвертора.'
          ]
        },
        savingsNote: {
          en: 'Unbeatable fuel consumption on mixed commutes if HV battery health is verified.',
          de: 'Unschlagbarer Verbrauch im Mischbetrieb — sofern der HV-Akku nachweislich fit ist.',
          ru: 'Рекордно низкий расход топлива при условии живой батареи.'
        },
        market: {
          supplyDemand: {
            en: 'Priced below equivalent E 220/250 BlueTEC due to HV battery apprehension.',
            de: 'Wegen Akku-Skepsis meist günstiger als vergleichbare E 220/250 BlueTEC.',
            ru: 'Обычно дешевле аналогичных E 220/250 BlueTEC из-за боязни батареи.'
          },
          sweetSpot: {
            en: '2013–2016 Facelift (MoPf) Avantgarde with documented Mercedes service history and clean rear subframe.',
            de: '2013–2016 Modellpflege (MoPf) Avantgarde mit lückenloser Servicehistorie und gesundem Hinterachsträger.',
            ru: 'Рестайлинг 2013–2016 Avantgarde с прозрачной историей ТО и живым задним подрамником.'
          },
          outlook3to5yr: {
            en: 'Well-preserved Facelift W212 sedans remain firmly sought after with gentle, predictable depreciation.',
            de: 'Gepflegte MoPf-W212 bleiben stark nachgefragt und zeigen nur geringen, berechenbaren Wertverlust.',
            ru: 'Ухоженные рестайлинги W212 сохраняют высокий спрос и очень плавную потерю стоимости.'
          }
        },
        watchoutExtra: {
          en: ['Only 300 kg towing rating.', 'Use independent Mercedes hybrid specialists for HV diagnostics.'],
          de: ['Nur 300 kg Anhängelast.', 'Bei HV-Fehlern Spezialwerkstatt aufsuchen.'],
          ru: ['Прицеп ограничен 300 кг.', 'Обслуживать гибрид только у профильных мастеров.']
        }
      },
      'diesel-v6': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Top 12%', note: 'Strong chassis, lighting & emissions durability across age bands' },
            { source: 'ADAC Pannenstatistik', value: 'Strong', note: 'Proven executive reliability when serviced on schedule' },
            { source: 'Typical Lifespan', value: '350,000+ km', note: 'Realistic service life with preventive maintenance' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Top 12%', note: 'Starke Fahrwerks-, Licht- und Abgaswerte über alle Altersklassen' },
            { source: 'ADAC Pannenstatistik', value: 'Stark', note: 'Bewährte Oberklasse-Zuverlässigkeit bei lückenloser Pflege' },
            {
              source: 'Typische Laufleistung',
              value: '350,000+ km',
              note: 'Realistische Lebenserwartung bei planmäßiger Wartung'
            }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Top 12%', note: 'Высокие оценки подвески, оптики и экологии на вторичке' },
            { source: 'ADAC Pannenstatistik', value: 'Высокая', note: 'Проверенная надёжность бизнес-класса при плановом ТО' },
            { source: 'Типичный ресурс', value: '350,000+ km', note: 'Реальный пробег при своевременном обслуживании' }
          ]
        },
        extendedChecks: {
          en: [
            'Torch-inspect deep inside the V-valley for oil-cooler leaks.',
            'Confirm zero AdBlue countdown warnings on BlueTEC Euro 6 cars.',
            'Verify smooth 7G-/9G-Tronic cold shifts and fluid history.'
          ],
          de: [
            'Mit Taschenlampe ins V leuchten: Ölkühler dicht?',
            'Keine AdBlue-Warnungen bei BlueTEC Euro 6.',
            'Weiche Schaltvorgänge der 7G-/9G-Tronic prüfen.'
          ],
          ru: [
            'Посветить фонариком в развал V — сухой ли теплообменник?',
            'Отсутствие предупреждений AdBlue на версиях Euro 6.',
            'Плавность работы 7G-/9G-Tronic и история замены масла.'
          ]
        },
        savingsNote: {
          en: '265 HP E 350 CDI (2011–13) gets factory Viton seals without AdBlue complexity.',
          de: 'E 350 CDI (265 PS, 2011–13) bietet Viton-Dichtungen ganz ohne AdBlue-Risiko.',
          ru: 'E 350 CDI (265 л.с., 2011–13) получил прокладки Viton без сложной системы AdBlue.'
        },
        market: {
          supplyDemand: {
            en: 'Strong Autobahn cruiser demand; €13k–€22k depending on Euro 6 & 9G-Tronic.',
            de: 'Starke Nachfrage als Autobahn-Gleiter; 13.000–22.000 € je nach Euro 6 & 9G.',
            ru: 'Высокий спрос у любителей трассы; €13 000–22 000.'
          },
          sweetSpot: {
            en: '2013–2016 Facelift (MoPf) Avantgarde with documented Mercedes service history and clean rear subframe.',
            de: '2013–2016 Modellpflege (MoPf) Avantgarde mit lückenloser Servicehistorie und gesundem Hinterachsträger.',
            ru: 'Рестайлинг 2013–2016 Avantgarde с прозрачной историей ТО и живым задним подрамником.'
          },
          outlook3to5yr: {
            en: 'Well-preserved Facelift W212 sedans remain firmly sought after with gentle, predictable depreciation.',
            de: 'Gepflegte MoPf-W212 bleiben stark nachgefragt und zeigen nur geringen, berechenbaren Wertverlust.',
            ru: 'Ухоженные рестайлинги W212 сохраняют высокий спрос и очень плавную потерю стоимости.'
          }
        },
        watchoutExtra: {
          en: [
            'Inspect intake swirl-flap actuator under turbo inlet.',
            'Check rear tyres for inner-edge wear under 620 Nm load.'
          ],
          de: [
            'Drallklappen-Steller unter dem Turbo-Einlass prüfen.',
            'Hinterreifen auf einseitigen Verschleiß prüfen.'
          ],
          ru: ['Осмотреть актуатор вихревых заслонок.', 'Проверить равномерность износа задних шин.']
        }
      }
    },
    trimsData: {
      trims: [
        {
          id: 'classic',
          tierClass: 'tier-1',
          tier: { en: 'Entry Line', de: 'Basislinie', ru: 'Базовая' },
          name: 'Classic / Basis',
          delta: { en: 'Standard Spec', de: 'Serienausstattung', ru: 'Базовая версия' },
          isSweetSpot: false,
          summary: {
            en: 'Honest, comfortable executive sedan with the classic standing star grille and soft comfort suspension.',
            de: 'Ehrliche, komfortable Oberklasse mit klassischem Haubenstern und weichem Komfortfahrwerk.',
            ru: 'Честный комфортный седан с классическим прицелом на капоте и мягкой подвеской.'
          },
          highlights: {
            en: [
              'Standing hood star & chrome grille',
              '16" alloy wheels & comfort chassis',
              'Audio 20 CD & 2-zone climate',
              '7 airbags, Pre-Safe & Attention Assist'
            ],
            de: [
              'Stehender Stern & Lamellengrill',
              '16"-Alufelgen & Komfortfahrwerk',
              'Audio 20 CD & 2-Zonen-Klima',
              '7 Airbags, Pre-Safe & Attention Assist'
            ],
            ru: [
              'Классическая звезда на капоте',
              'Диски 16" и комфортная подвеска',
              'Audio 20 CD и 2-зонный климат',
              '7 подушек, Pre-Safe и контроль усталости'
            ]
          }
        },
        {
          id: 'elegance',
          tierClass: 'tier-3',
          tier: { en: 'Luxury Line', de: 'Komfortlinie', ru: 'Комфорт' },
          name: 'Elegance',
          delta: '+€2,000',
          isSweetSpot: false,
          summary: {
            en: 'Traditional Mercedes luxury with standing hood emblem, walnut wood cabin trim, and ambient lighting.',
            de: 'Traditioneller Mercedes-Luxus mit stehendem Stern, edlen Holzzierteilen und Ambientebeleuchtung.',
            ru: 'Традиционная роскошь Mercedes со стоячей звездой, деревом и контурной подсветкой.'
          },
          highlights: {
            en: [
              '4-louvre chrome grille + standing star',
              'Walnut wood & ambient lighting',
              '17" multi-spoke comfort wheels',
              'Chrome exterior window strips'
            ],
            de: [
              '4-Lamellen-Grill + stehender Stern',
              'Wurzelnussholz & Ambientelicht',
              '17"-Vielspeichen-Komfortfelgen',
              'Chromeinfassungen rundum'
            ],
            ru: [
              'Хром-решётка и звезда на капоте',
              'Отделка деревом и подсветка',
              'Диски 17" комфорт',
              'Хромированный декор кузова'
            ]
          }
        },
        {
          id: 'avantgarde',
          tierClass: 'tier-5',
          tier: { en: 'Sport-Luxury', de: 'Sportlich-Elegant', ru: 'Спорт-люкс' },
          name: 'Avantgarde',
          delta: '+€2,500',
          isSweetSpot: true,
          summary: {
            en: 'The quintessential W212 look: bold central-star grille, lowered Direct-Control chassis, LED headlights, and dark ash wood.',
            de: 'Der gefragteste W212-Look: Zentralstern-Grill, tieferes Direct-Control-Fahrwerk, LED-Licht und dunkles Eschenholz.',
            ru: 'Самый популярный W212: центральная звезда, заниженная подвеска, LED-фары и тёмный ясень.'
          },
          highlights: {
            en: [
              'Central-star 2-louvre grille',
              'Lowered Direct-Control suspension',
              'Facelift LED Intelligent Light ready',
              '17"/18" twin-spoke alloys & ash wood'
            ],
            de: [
              'Zentralstern-2-Lamellen-Grill',
              'Tiefergelegtes Direct-Control',
              'LED-Lichtsystem (MoPf)',
              '17"/18"-Doppelspeichen & Esche'
            ],
            ru: [
              'Решётка с центральной звездой',
              'Заниженная подвеска Direct Control',
              'LED-оптика (на рестайлинге)',
              'Диски 17"/18" и отделка ясенем'
            ]
          }
        },
        {
          id: 'amg-sportpaket',
          tierClass: 'tier-7',
          tier: { en: 'Sport Styling', de: 'Sportpaket', ru: 'Спорт-пакет' },
          name: 'AMG Sportpaket / Line',
          delta: '+€4,500',
          isSweetSpot: false,
          summary: {
            en: 'Aggressive AMG bodykit, 18" AMG twin-spoke wheels, sport seats, and flat-bottom steering wheel without AMG upkeep costs.',
            de: 'Markantes AMG-Styling, 18"-AMG-Felgen, Sportsitze und Sportlenkrad ohne teure AMG-Wartungskosten.',
            ru: 'Выразительный обвес AMG, диски 18" AMG, спортсиденья и руль без расходов на настоящий AMG.'
          },
          highlights: {
            en: [
              'AMG bumpers & side skirts',
              '18" AMG 5-twin-spoke alloys',
              'Sports seats & perforated discs',
              'Flat-bottom AMG steering wheel'
            ],
            de: [
              'AMG-Stoßfänger & Schweller',
              '18"-AMG-Doppelspeichenfelgen',
              'Sportsitze & gelochte Scheiben',
              'Unten abgeflachtes Sportlenkrad'
            ],
            ru: ['Бамперы и пороги AMG', 'Диски 18" AMG', 'Спортсиденья и перфор. диски', 'Спортивный руль AMG']
          }
        },
        {
          id: 'edition-e',
          tierClass: 'tier-9',
          tier: { en: 'Final Edition', de: 'Sondermodell', ru: 'Спецверсия' },
          name: 'Edition E',
          delta: '+€5,500',
          isSweetSpot: false,
          summary: {
            en: 'Run-out 2015–2016 special bundle combining Avantgarde or AMG look, LED ILS, navigation, heated seats, and park assist.',
            de: 'Gefragtes 2015–2016 Sondermodell mit Top-Ausstattung aus LED ILS, Navigation, Sitzheizung und Park-Paket.',
            ru: 'Финальная спецверсия 2015–2016 с богатым пакетом LED ILS, навигации, подогрева и автопарковки.'
          },
          highlights: {
            en: [
              'LED Intelligent Light System std.',
              'Active Park Assist + sensors',
              'Heated seats & COMAND nav bundle',
              'Exclusive Edition E floor mats/badges'
            ],
            de: [
              'LED Intelligent Light Serie',
              'Aktiver Park-Assistent',
              'Sitzheizung & Navi-Paket',
              'Edition-E-Sonderdetails'
            ],
            ru: [
              'Адаптивные фары LED ILS в базе',
              'Автопарковщик и парктроники',
              'Подогрев сидений и навигация',
              'Фирменные детали Edition E'
            ]
          }
        }
      ],
      matrix: [
        {
          feature: { en: 'Standing Hood Star Emblem', de: 'Stehender Mercedes-Stern', ru: 'Классическая звезда на капоте' },
          vals: ['std', 'std', 'no', 'no', 'no']
        },
        {
          feature: { en: 'Central-Star 2-Louvre Grille', de: 'Zentralstern-Kühlergrill', ru: 'Центральная звезда в решётке' },
          vals: ['no', 'no', 'std', 'std', 'std']
        },
        {
          feature: {
            en: 'Lowered Direct-Control Chassis',
            de: 'Tiefergelegtes Direct-Control',
            ru: 'Заниженная подвеска Direct Control'
          },
          vals: ['no', 'no', 'std', 'std', 'opt']
        },
        {
          feature: { en: '18" Alloy Wheels', de: '18"-Leichtmetallfelgen', ru: 'Легкосплавные диски 18"' },
          vals: ['no', 'opt', 'opt', 'std', 'opt']
        },
        {
          feature: { en: 'LED Intelligent Light System', de: 'LED Intelligent Light System', ru: 'Адаптивные фары LED ILS' },
          vals: ['opt', 'opt', 'opt', 'opt', 'std']
        },
        {
          feature: { en: 'AMG Exterior Bodykit', de: 'AMG-Optik-Paket', ru: 'Аэродинамический обвес AMG' },
          vals: ['no', 'no', 'no', 'std', 'opt']
        },
        {
          feature: { en: 'Ambient Cabin Lighting', de: 'Ambientebeleuchtung', ru: 'Контурная подсветка салона' },
          vals: ['no', 'std', 'std', 'std', 'std']
        },
        {
          feature: { en: 'Active Park Assist', de: 'Aktiver Park-Assistent', ru: 'Активный помощник парковки' },
          vals: ['opt', 'opt', 'opt', 'opt', 'std']
        }
      ],
      interiorNotes: {
        en: [
          'Look for genuine leather or ARTICO/Dinamica seats paired with COMAND Online and heated seats.',
          'Check for the optional split-folding rear backrest — base fixed rear seats limit carrying long items.'
        ],
        de: [
          'Achte auf Leder oder ARTICO/Dinamica, COMAND Online und Sitzheizung für optimalen Langstreckenkomfort.',
          'Die optionale umklappbare Rückbank (Durchlade) ist sehr hilfreich — ohne sie bleiben lange Gegenstände draußen.'
        ],
        ru: [
          'Ищите салон в коже или ARTICO/Dinamica, мультимедиа COMAND Online и подогрев сидений.',
          'Обратите внимание на опциональную складную спинку заднего дивана — в базе она глухая.'
        ]
      },
      cabinByPowertrain: {
        default: {
          en: 'All E 500 models include full Airmatic air suspension, larger brakes, and the 80 L fuel tank as standard; 4- and 6-cylinder W212 sedans come standard with a 59 L tank (80 L optional).',
          de: 'Alle E 500 bieten Serien-Airmatic, größere Bremsen und den 80-L-Tank; 4- und 6-Zylinder kommen ab Werk meist mit 59-L-Tank (80 L war eine sehr sinnvolle Option).',
          ru: 'Все E 500 оснащаются пневмоподвеской Airmatic, крупными тормозами и баком на 80 л; 4- и 6-цилиндровые версии в базе имеют бак 59 л (80 л — отличная опция).'
        }
      },
      faceliftUpgrades: {
        en: [
          'April 2013 Facelift (MoPf) replaced quad headlights with single-piece LED lamps, new bumpers, and redesigned taillights.',
          'Introduced electric power steering, updated interior switchgear, and Euro 6 M274 petrol / BlueTEC diesel engines.',
          'Optional 9G-Tronic automatic gearbox debuted from 2014 alongside enhanced Driver Assistance systems.'
        ],
        de: [
          'Die Modellpflege (MoPf) ab April 2013 ersetzte das Vieraugengesicht durch einteilige LED-Scheinwerfer und neue Schürzen.',
          'Neu an Bord: elektromechanische Lenkung, aufgewertetes Cockpit sowie Euro-6-Motoren (M274 / BlueTEC).',
          'Ab 2014 folgte optional die 9G-Tronic-Automatik zusammen mit erweiterten Fahrassistenzsystemen.'
        ],
        ru: [
          'Рестайлинг апреля 2013 года заменил «четырёхглазую» оптику на цельные LED-фары, обновив бамперы и фонари.',
          'Появились электроусилитель руля, обновлённая отделка салона и моторы Euro 6 (M274 / BlueTEC).',
          'С 2014 года стала доступна опциональная 9G-Tronic и улучшенные ассистенты водителя.'
        ]
      }
    }
  }
});
