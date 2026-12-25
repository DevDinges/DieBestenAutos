// AutoDuel Enthusiast Vehicle Data — Peugeot 3008 II (P84) Hybrid4 300 e-EAT8 (Slot #15)
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'peugeot-3008-p84',
    number: '15',
    carType: 'suv',
    gridOrder: 15,
    gridLabel: 'Peugeot 3008 Hybrid4 300 (P84)',
    yearMake: '2019-2023 PEUGEOT',
    shortTitle: '3008 HYBRID4 (P84)',
    fullName: '2019–2023 Peugeot 3008 Hybrid4 300 e-EAT8 (P84)',
    rarityClass: 'rarity-epic',
    drivetrain: 'AWD',
    image: 'assets/peugeot-3008-p84.webp',
    defaultEngineId: 'hybrid4-300',
    productionSite: {
      country: 'FR',
      en: 'France (Sochaux)',
      de: 'Frankreich (Sochaux)',
      ru: 'Франция (Сошо)'
    },
    sharedSpecs: {
      engineName: '1.6L PureTech + Dual E-Motors (PHEV)',
      forcedInduction: {
        en: '✓ Twin-Scroll Turbo + 2× E-Motors',
        de: '✓ Twin-Scroll-Turbo + 2× E-Motor',
        ru: '✓ Twin-Scroll турбо + 2× электромотора'
      },
      injection: '@direct',
      clutchDmf: '@torqueConv',
      driveline: {
        en: 'AWD (ICE + Front/Rear E-Motors)',
        de: 'Allrad (Verbrenner + E-Motoren v/h)',
        ru: 'Полный привод (ДВС + 2 электромотора)'
      },
      timingDrive: '@chain',
      realWorldFuel: '2.5–6.2 L/100km (Chg)',
      kerbWeight: '1,840 kg',
      powerToWeight: '6.13 kg/HP',
      sprint0100: '5.9 s',
      quarterMile: '14.2 s @ 160 km/h',
      sprint100200: '17.4 s',
      topSpeed: '235 km/h',
      peakTorque: '520 Nm',
      redlineRpm: '6,000 rpm · PHEV Boost',
      gearbox: {
        en: '8-Speed e-EAT8 Auto (Aisin)',
        de: '8-Stufen e-EAT8 Automatik (Aisin)',
        ru: '8-ст. автомат e-EAT8 (Aisin)'
      },
      shiftFeel: {
        en: 'Smooth e-EAT8 · Paddle Override',
        de: 'Sanftes e-EAT8 · Schaltwippen',
        ru: 'Плавный e-EAT8 · Подрулевые лепестки'
      },
      exhaustNote: {
        en: 'Subdued 4-Cyl + Instant E-Whir',
        de: 'Zurückhaltender Vierzylinder + E-Surren',
        ru: 'Тихий 4-цилиндровый + электросвист'
      },
      chassisFeel: {
        en: 'Stable AWD Multi-Link · Heavy Nose',
        de: 'Stabiles Allrad-Mehrlenker · Schwer',
        ru: 'Устойчивое шасси · Тяжеловат в поворотах'
      },
      steeringRack: {
        en: 'Compact i-Cockpit EPS (Light, Quick)',
        de: 'Kompakte i-Cockpit-Lenkung (leicht)',
        ru: 'Компактный руль i-Cockpit EPS (лёгкий)'
      },
      braking1000: '~35.6 m',
      brakeSetup: {
        en: '330 mm Ventilated Front + Regen',
        de: '330 mm innenbelüftet + Rekuperation',
        ru: '330 мм вент. спереди + рекуперация'
      },
      tractionDiff: {
        en: 'e-AWD Torque Vector (No Mech LSD)',
        de: 'e-Allrad-Traktion (ohne mech. Sperre)',
        ru: 'Электро-полный привод (без мех. LSD)'
      },
      trackCooling: {
        en: 'Street Cooling · PHEV Battery Derates',
        de: 'Straßenkühlung · Akku regelt ab',
        ru: 'Для улицы · Ограничение батареи на треке'
      },
      driverAidsOff: {
        en: 'Partial ESC Only (Safety Locked)',
        de: 'ESP nur teilweise reduzierbar',
        ru: 'ESC полностью не отключается'
      },
      cabinMaterials: {
        en: 'Peugeot i-Cockpit · Alcantara/Leather',
        de: 'Peugeot i-Cockpit · Alcantara/Leder',
        ru: 'Peugeot i-Cockpit · Алькантара/кожа'
      },
      bespokeHardware: {
        en: 'Rear 83 kW E-Axle · Multi-Link HA',
        de: '83-kW-E-Hinterachse · Mehrlenker-HA',
        ru: 'Задний 83 кВт эл. мост · Многорычажка'
      },
      stage1Gain: '340 HP · 570 Nm',
      maxStageHp: '365 HP (Stage 2 ICE)',
      internalsLimit: '~280 HP ICE / e-EAT8 Torque Cap',
      aftermarketSupport: {
        en: 'Niche PHEV Remap & Lowering Market',
        de: 'Kleine PHEV-Tuning-Szene (Software)',
        ru: 'Узкий рынок тюнинга PHEV (прошивки)'
      },
      knownWeakPoints: {
        en: 'HV cooling, timing chain tensioner, weight',
        de: 'HV-Kühlung, Kettenspanner, hohes Gewicht',
        ru: 'Охлаждение ВВБ, натяжитель цепи, масса'
      },
      trackConsumables: {
        en: '18–19" SUV Tyres · Heavy Brake Load',
        de: '18–19"-SUV-Reifen · Hohe Bremslast',
        ru: 'Шины 18–19" SUV · Нагрузка на тормоза'
      },
      partsCostTier: {
        en: 'Moderate–High (PHEV Components)',
        de: 'Mittel–Hoch (PHEV-Komponenten)',
        ru: 'Средне-высокий (узлы PHEV)'
      },
      valueRetention: '@retMod',
      resaleDemand: '@demNiche',
      rideTuning: {
        en: 'Supple Daily SUV · Multi-Link Rear',
        de: 'Komfortables SUV · Mehrlenker-HA',
        ru: 'Комфортный SUV · Многорычажка сзади'
      },
      bootVolume: '395 L / 1,357 L'
    },
    engines: [
      {
        id: 'hybrid4-300',
        isDefault: true,
        fuelType: 'hybrid',
        hp: 300,
        fullName: '2019–2023 Peugeot 3008 Hybrid4 300 e-EAT8',
        engineBadge: '1.6L Hybrid4 • 300 HP',
        engineSubLabel: {
          en: '1.6L PureTech + Dual E-Motors • e-EAT8 • 520 Nm',
          de: '1.6L PureTech + 2× E-Motor • e-EAT8 • 520 Nm',
          ru: '1.6L PureTech + 2 эл. мотора • e-EAT8 • 520 Н·м'
        },
        originalMsrp: { en: '€50,750', de: '50.750 €', ru: '€50,750' },
        estUsedPrice: '€24,900',
        rarityLabel: {
          en: 'Sleeper PHEV SUV',
          de: 'Sleeper-PHEV-SUV',
          ru: 'Скрытый PHEV-кроссовер'
        },
        perkLabel: {
          en: '520 Nm Instant Launch · e-AWD Grip',
          de: '520 Nm Sofort-Schub · e-Allrad',
          ru: '520 Н·м с места · Полный привод e-AWD'
        },
        remarkablePositives: {
          en: [
            'Blistering 5.9s 0–100 km/h sleeper launch in a family SUV',
            'Instant 520 Nm combined torque with zero turbo lag off the line',
            'All-wheel e-AWD traction handles wet and alpine launches cleanly',
            'Independent multi-link rear axle sharpens composure over torsion-beam siblings',
            'Whisper-quiet ~55 km EV commute mode slashes daily fuel bills'
          ],
          de: [
            'Überraschende 5,9s 0–100 km/h im unauffälligen Familien-SUV',
            'Sofortige 520 Nm Systemdrehmoment ohne spürbares Turboloch',
            'e-Allradtraktion bringt die Leistung sicher auf Nässe und Schnee',
            'Mehrlenker-Hinterachse fährt spürbar ruhiger als Standard-3008',
            'Leiser ~55-km-E-Modus senkt die täglichen Pendelkosten deutlich'
          ],
          ru: [
            'Впечатляющий разгон 5,9 с до 100 км/ч для семейного кроссовера',
            'Мгновенные 520 Н·м суммарного момента без турбоямы на старте',
            'Полный привод e-AWD уверенно реализует тягу на мокром и снеге',
            'Задняя многорычажка заметно собраннее простой балки обычных версий',
            'Тихий запас хода ~55 км на электротяге экономит топливо в городе'
          ]
        },
        notableNegatives: {
          en: [
            'Heavy 1,840 kg kerb weight limits fast-corner agility',
            'Battery depletes quickly under hard autobahn or mountain pulls',
            'High-voltage PHEV cooling is not built for repeated circuit laps',
            'Narrow aftermarket hardware ecosystem compared to pure-ICE hot hatches',
            'Boot drops from 520 L to 395 L due to the rear drive unit'
          ],
          de: [
            'Hohes Leergewicht von 1.840 kg bremst in schnellen Wechselkurven',
            'Akku verliert bei zügiger Autobahnfahrt spürbar an Spitzenleistung',
            'PHEV-Kühlung ist nicht auf wiederholte Runden auf der Rennstrecke ausgelegt',
            'Deutlich kleinere Tuning-Teileauswahl als bei reinen Verbrenner-GTIs',
            'Kofferraum schrumpft durch die E-Hinterachse von 520 auf 395 L'
          ],
          ru: [
            'Большая масса 1 840 кг снижает проворность в быстрых связках поворотов',
            'Батарея быстро разряжается при активной езде по трассе',
            'Охлаждение гибридной системы не рассчитано на долгие трек-сессии',
            'Скромный рынок тюнинга по сравнению с классическими хот-хэтчами',
            'Багажник уменьшен с 520 до 395 л из-за заднего электромотора'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 300,
            nm: 520,
            sprint0100: '5.9 s',
            sprint100200: '17.4 s',
            quarterMile: '14.2 s @ 160 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: {
              en: 'Factory EP6FADTXHP 200 HP ICE + 81 kW / 83 kW e-motors',
              de: 'Serien-EP6FADTXHP (200 PS) + 81/83-kW-E-Motoren',
              ru: 'Заводской ДВС EP6FADTXHP (200 л.с.) + эл. моторы 81/83 кВт'
            },
            notes: {
              en: 'Best balance of daily reliability and PHEV system harmony.',
              de: 'Beste Balance aus Alltagszuverlässigkeit und Hybrid-Harmonie.',
              ru: 'Оптимальный баланс надёжности и согласованности гибрида.'
            }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 340,
            nm: 570,
            sprint0100: '5.5 s',
            sprint100200: '15.2 s',
            quarterMile: '13.8 s @ 166 km/h',
            estCost: '€750–€1,100',
            riskTier: 'safe',
            mods: {
              en: 'ICE-only ECU remap (98+ RON) + high-flow panel filter',
              de: 'Reine Verbrenner-ECU-Software (98+ Oktan) + Sportluftfilter',
              ru: 'Прошивка ЭБУ ДВС (АИ-98/100) + фильтр нулевого сопротивления'
            },
            notes: {
              en: 'Lifts petrol engine from 200 to ~240 HP while preserving OEM electric inverter limits.',
              de: 'Hebt den Benziner auf ~240 PS an, ohne die E-Antriebs-Limits zu überschreiten.',
              ru: 'Поднимает мощность ДВС до ~240 л.с. в безопасных пределах электромоторов.'
            }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 365,
            nm: 600,
            sprint0100: '5.2 s',
            sprint100200: '13.9 s',
            quarterMile: '13.4 s @ 171 km/h',
            estCost: '€2,400–€3,600',
            riskTier: 'caution',
            mods: {
              en: 'Stage 2 ICE remap, upgraded intercooler, sport downpipe & lowering springs',
              de: 'Stage-2-Software, größerer Ladeluftkühler, Sport-Downpipe & Tieferlegung',
              ru: 'Stage 2, увеличенный интеркулер, спорт-даунпайп и заниженные пружины'
            },
            notes: {
              en: 'Approaches Aisin e-EAT8 torque comfort limit; keep ATF changes under 50,000 km.',
              de: 'Nähert sich dem Komfortlimit der e-EAT8-Automatik; ATF-Wechsel alle 50.000 km.',
              ru: 'Близко к комфортному лимиту автомата e-EAT8; менять ATF чаще 50 000 км.'
            }
          }
        ],
        subStats: {
          accelerationSpeed: {
            score: 7.7,
            badges: {
              en: ['5.9s 0–100', '14.2s 1/4 Mile'],
              de: ['5,9s 0–100', '14,2s 1/4 Meile'],
              ru: ['5,9с 0–100', '14,2с квотер']
            }
          },
          throttlePowerband: {
            score: 8.1,
            badges: {
              en: ['520 Nm Instant', 'Zero Launch Lag'],
              de: ['520 Nm Sofort', 'Kein Turboloch'],
              ru: ['520 Н·м сразу', 'Без турбоямы']
            }
          },
          gearboxEngagement: {
            score: 6.4,
            badges: {
              en: ['Smooth e-EAT8', 'Soft Paddles'],
              de: ['Sanftes e-EAT8', 'Weiche Wippen'],
              ru: ['Плавный e-EAT8', 'Мягкие лепестки']
            }
          },
          exhaustSoundCharacter: {
            score: 4.5,
            badges: {
              en: ['Muted 4-Cyl', 'Silent EV Mode'],
              de: ['Leiser Vierzylinder', 'Lautloser E-Modus'],
              ru: ['Тихий 4-цил.', 'Бесшумный EV']
            }
          },
          corneringBalanceGrip: {
            score: 6.8,
            badges: {
              en: ['e-AWD Traction', '1,840 kg Mass'],
              de: ['e-Allrad-Traktion', '1.840 kg Masse'],
              ru: ['Зацеп e-AWD', 'Масса 1 840 кг']
            }
          },
          steeringFeedback: {
            score: 6.1,
            badges: {
              en: ['Small i-Cockpit', 'Light EPS Feel'],
              de: ['Kleines Lenkrad', 'Leichte EPS-Hilfe'],
              ru: ['Малый руль', 'Лёгкий EPS']
            }
          },
          brakingTrackFade: {
            score: 6.6,
            badges: {
              en: ['330mm + Regen', 'Heavy Fade Load'],
              de: ['330mm + Rekup.', 'Hohe Bremslast'],
              ru: ['330мм + рекуп.', 'Нагрев от массы']
            }
          },
          trackHardwareCooling: {
            score: 5.2,
            badges: {
              en: ['Street Cooling', 'Multi-Link Rear'],
              de: ['Straßenkühlung', 'Mehrlenker-HA'],
              ru: ['Для улицы', 'Многорычажка']
            }
          },
          rawnessAnalogFeel: {
            score: 5.0,
            badges: {
              en: ['Insulated SUV', 'Digital PHEV'],
              de: ['Gedämmtes SUV', 'Digitales PHEV'],
              ru: ['Тихий SUV', 'Цифровой PHEV']
            }
          },
          drivingPositionCockpit: {
            score: 7.4,
            badges: {
              en: ['Bold i-Cockpit', 'High SUV Seat'],
              de: ['Markantes Cockpit', 'Hohe Sitzposition'],
              ru: ['Яркий i-Cockpit', 'Высокая посадка']
            }
          },
          presenceSpecialness: {
            score: 7.8,
            badges: {
              en: ['Facelift Fangs', '300 HP Sleeper'],
              de: ['Facelift-Design', '300-PS-Sleeper'],
              ru: ['Дизайн рестайла', 'Скрытые 300 л.с.']
            }
          },
          powerGainsPotential: {
            score: 6.4,
            badges: {
              en: ['+40 HP Stage 1', 'ICE-Only Map'],
              de: ['+40 PS Stage 1', 'Reine ICE-Map'],
              ru: ['+40 л.с. Stage 1', 'Чип только ДВС']
            }
          },
          internalsHeadroom: {
            score: 5.8,
            badges: {
              en: ['1.6L Turbo Base', 'e-EAT8 Cap'],
              de: ['1.6L-Turbo-Basis', 'e-EAT8-Grenze'],
              ru: ['База 1.6L турбо', 'Лимит e-EAT8']
            }
          },
          aftermarketEcosystem: {
            score: 4.8,
            badges: {
              en: ['Niche Market', 'Basic Lowering'],
              de: ['Kleine Szene', 'Fahrwerks-Teile'],
              ru: ['Узкий рынок', 'Базовый тюнинг']
            }
          },
          enthusiastReliability: {
            score: 6.5,
            badges: {
              en: ['Chain 1.6L Base', 'Complex PHEV'],
              de: ['Ketten-1.6L', 'Komplexes PHEV'],
              ru: ['Цепной 1.6L', 'Сложный PHEV']
            },
            dossier: {
              en: {
                headline: 'Matured 1.6L PureTech turbo base paired with complex dual-motor PHEV hardware',
                strengths: [
                  'Final-generation EP6FADTXHP 1.6L chain engine fixed most early THP tensioner issues',
                  'Aisin e-EAT8 torque-converter base avoids dry dual-clutch shudder'
                ],
                watchouts: [
                  'High-voltage coolant circuits, onboard charger (OBC), and rear e-axle add specialist repair cost outside warranty',
                  'Sustained hard pulls heat up the 13.2 kWh pack and reduce peak hybrid boost'
                ],
                beforeYouBuy: [
                  'Verify HV battery State-of-Health (SoH) and full EV range test on a charged car',
                  'Listen for any cold-start timing chain rattle on the 1.6L petrol engine',
                  'Check smooth switching between Electric, Hybrid, and Sport AWD modes under load'
                ],
                trackAndTuningNotes: [
                  'Keep the petrol engine fully warmed up before engaging full Sport throttle',
                  'Only tune with reputable PSA/Stellantis specialists who respect e-EAT8 torque limits'
                ]
              },
              de: {
                headline: 'Ausgereifte 1.6L-PureTech-Kettenbasis kombiniert mit komplexer Doppel-E-Technik',
                strengths: [
                  'Später EP6FADTXHP-1.6L-Motor hat die meisten frühen THP-Kettenschwächen behoben',
                  'Aisin-e-EAT8-Wandlerbasis vermeidet Ruckeln und Verschleiß trockener Doppelkuppler'
                ],
                watchouts: [
                  'HV-Kühlkreisläufe, Bordlader (OBC) und hintere E-Achse verursachen außerhalb der Garantie Spezialistenkosten',
                  'Lange Vollgaspassagen erwärmen den 13,2-kWh-Akku und reduzieren die Spitzenleistung'
                ],
                beforeYouBuy: [
                  'Batteriezustand (SoH) und echte E-Reichweite bei voll geladenem Akku testen',
                  'Kaltstart des 1.6L-Benziners auf ruhigen Steuerkettenlauf prüfen',
                  'Flüssigen Wechsel zwischen Electric-, Hybrid- und Sport-Allradmodus testen'
                ],
                trackAndTuningNotes: [
                  'Verbrenner vor vollem Sport-Einsatz immer vollständig warmfahren',
                  'Software-Optimierung nur bei PSA-Spezialisten innerhalb der e-EAT8-Drehmomentgrenzen'
                ]
              },
              ru: {
                headline: 'Доработанный цепной 1.6L PureTech в паре со сложной двухмоторной гибридной схемой',
                strengths: [
                  'Поздний мотор EP6FADTXHP избавился от большинства детских болезней ранних THP',
                  'Автомат Aisin e-EAT8 работает плавнее и выносливее сухих роботов'
                ],
                watchouts: [
                  'Контуры охлаждения ВВБ, зарядное устройство (OBC) и задний эл. мост дороги вне гарантии',
                  'Затяжные разгоны нагревают батарею 13,2 кВт·ч и ограничивают пиковую отдачу'
                ],
                beforeYouBuy: [
                  'Проверьте остаточную ёмкость (SoH) батареи и реальный пробег на электротяге',
                  'Послушайте холодный пуск 1.6L на отсутствие шума цепи ГРМ',
                  'Проверьте плавность переключения режимов Electric, Hybrid и Sport AWD'
                ],
                trackAndTuningNotes: [
                  'Всегда полностью прогревайте ДВС перед активной ездой в режиме Sport',
                  'Чип-тюнинг делать только у специалистов по PSA с учётом лимита момента e-EAT8'
                ]
              }
            }
          },
          consumablesPartsCost: {
            score: 6.4,
            badges: {
              en: ['Regen Saves Pads', 'PHEV Parts Pricier'],
              de: ['Rekup. schont Belag', 'PHEV-Teile teurer'],
              ru: ['Рекуп. бережёт диски', 'Узлы PHEV дороже']
            },
            repairGuide: {
              routine: [
                {
                  action: {
                    en: '1.6L PureTech engine oil & spark plugs (shortened if tuned)',
                    de: 'Motoröl- & Zündkerzenwechsel 1.6L PureTech',
                    ru: 'Замена масла и свечей 1.6L PureTech'
                  },
                  when: {
                    en: '10,000–15,000 km / 1 yr',
                    de: '10.000–15.000 km / 1 Jahr',
                    ru: '10 000–15 000 км / 1 год'
                  },
                  cost: '€240–€380'
                },
                {
                  action: {
                    en: 'e-EAT8 transmission fluid drain & fill',
                    de: 'Getriebeöl-Wechsel e-EAT8',
                    ru: 'Частичная замена масла в e-EAT8'
                  },
                  when: {
                    en: '60,000 km / 4 yrs',
                    de: '60.000 km / 4 Jahre',
                    ru: '60 000 км / 4 года'
                  },
                  cost: '€320–€480'
                }
              ],
              critical: [
                {
                  action: {
                    en: 'Onboard charger (OBC) / HV cooling valve replacement',
                    de: 'Bordlader (OBC) / HV-Kühlventil-Tausch',
                    ru: 'Замена бортового зарядника (OBC) / клапана охлаждения ВВБ'
                  },
                  when: {
                    en: 'Out-of-warranty risk',
                    de: 'Risiko nach Garantie',
                    ru: 'Риск после гарантии'
                  },
                  cost: '€950–€2,400'
                }
              ]
            }
          },
          collectorResaleValue: {
            score: 6.2,
            badges: {
              en: ['Strong Discount', 'Niche Demand'],
              de: ['Hoher Abschlag', 'Nischen-Nachfrage'],
              ru: ['Сильная уценка', 'Нишевый спрос']
            }
          },
          weekendDailyUsability: {
            score: 8.6,
            badges: {
              en: ['55 km EV Commute', 'Family SUV Cabin'],
              de: ['55 km E-Pendeln', 'Familien-SUV'],
              ru: ['55 км на EV', 'Семейный салон']
            }
          }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  paints: [
    { name: 'Metallic Copper', code: 'M0PY', hex: '#9c5a2c', glow: 'rgba(156, 90, 44, 0.35)', isDefault: true },
    { name: 'Pearl White', code: 'M6N9', hex: '#eeede8', glow: 'rgba(238, 237, 232, 0.25)' },
    { name: 'Perla Nera Black', code: 'M09V', hex: '#191a1d', glow: 'rgba(120, 125, 138, 0.25)' },
    { name: 'Artense Grey', code: 'M0F4', hex: '#9fa5ab', glow: 'rgba(159, 165, 171, 0.25)' },
    { name: 'Platinum Grey', code: 'M0VL', hex: '#5c6168', glow: 'rgba(92, 97, 104, 0.25)' },
    { name: 'Ultimate Red', code: 'M5F3', hex: '#b01c24', glow: 'rgba(176, 28, 36, 0.35)' },
    { name: 'Vertigo Blue', code: 'M0SM', hex: '#184b8c', glow: 'rgba(24, 75, 140, 0.35)' },
    { name: 'Celebes Blue', code: 'M0SY', hex: '#2d465c', glow: 'rgba(45, 70, 92, 0.30)' }
  ],
  inDepth: {
    defaultEngineId: 'hybrid4-300',
    defaultGroupKey: 'main',
    groups: {
      main: {
        verdict: {
          en: 'The **Peugeot 3008 Hybrid4 300** is one of Europe’s most surprising sleeper SUVs: calm and silent on electric commutes, yet capable of a **5.9 s 0–100 km/h sprint** with 520 Nm of instant AWD thrust.\n\nIt is not a sharp canyon carver or a repeat-lap circuit toy — weight and PHEV thermal limits keep it firmly in the fast daily-cruiser lane — but at used prices around €25k it offers unmatched style-per-euro pace.',
          de: 'Der **Peugeot 3008 Hybrid4 300** ist eines der überraschendsten Sleeper-SUVs Europas: leise und sparsam auf dem Arbeitsweg, aber dank **520 Nm Allrad-Sofortschub** in **5,9 s auf 100 km/h**.\n\nFür enge Passstraßen oder wiederholte Runden auf der Rennstrecke ist er zu schwer und thermisch begrenzt — als schneller, markanter Alltags-Allrounder mit E-Pendelmodus bietet er gebraucht aber extrem viel Leistung fürs Geld.',
          ru: '**Peugeot 3008 Hybrid4 300** — один из самых неожиданных быстрых кроссоверов Европы: тихий в городе на электротяге, но способный выстрелить до **100 км/ч за 5,9 с** благодаря **520 Н·м** полного привода.\n\nОн не заменит лёгкий трековый хот-хэтч из-за массы и нагрева батареи, но на вторичном рынке за ~€25 000 даёт редкое сочетание дизайна, комфорта и динамики.'
        },
        stats: [
          { source: '0–100 km/h', value: '5.9 s', note: '520 Nm combined e-AWD launch.', tone: 'great' },
          { source: 'WLTP EV Range', value: '~55–59 km', note: '13.2 kWh pack (front + rear e-motors).', tone: 'good' },
          { source: 'Kerb Weight', value: '1,840 kg', note: 'Best suited to fast roads, not tight circuits.', tone: 'watch' }
        ],
        extendedChecks: {
          en: [
            'Verify HV battery State-of-Health (SoH) certificate before purchase.',
            'Check 7.4 kW / 3.7 kW AC onboard charger operation on a public wallbox.',
            'Inspect rear multi-link bushes and 18–19" SUV tyres for even wear.'
          ],
          de: [
            'Zertifikat zum Batteriezustand (SoH) vor dem Kauf prüfen.',
            'Funktion des 3,7/7,4-kW-Bordladers an einer Wallbox testen.',
            'Hintere Mehrlenkerlager und 18–19"-Reifen auf gleichmäßigen Verschleiß prüfen.'
          ],
          ru: [
            'Запросите отчёт об остаточной ёмкости (SoH) высоковольтной батареи.',
            'Проверьте работу бортового зарядного устройства на AC-станции.',
            'Осмотрите сайлентблоки задней многорычажки и равномерность износа шин.'
          ]
        }
      }
    },
    engineCosts: {
      'hybrid4-300': { group: 'main', avgFuelL100: 4.4, fuelPrice: 1.85, tax: 72, ins: 820, service: 520 }
    },
    trimsData: { trims: [], matrix: [] },
    marketData: {
      supplyDemand: {
        en: 'Modest supply from ex-lease company fleets; strong depreciation made early 2020–2021 cars compelling.',
        de: 'Überschaubares Angebot aus Ex-Leasing-Beständen; starker Wertverlust macht 2020–2021er attraktiv.',
        ru: 'Умеренное предложение бывших лизинговых машин; сильная уценка сделала 2020–2021 гг. выгодными.'
      },
      sweetSpot: {
        en: 'Facelift 2021–2022 Allure Pack or GT with <70,000 km and documented HV checks.',
        de: 'Facelift 2021–2022 Allure Pack oder GT unter 70.000 km mit belegter HV-Wartung.',
        ru: 'Рестайлинг 2021–2022 Allure Pack или GT до 70 000 км с проверкой ВВБ.'
      },
      outlook3to5yr: {
        en: 'Value floor stabilizes around €16k–€19k once initial PHEV depreciation levels off.',
        de: 'Restwert stabilisiert sich nach dem ersten PHEV-Abschlag bei etwa 16.000–19.000 €.',
        ru: 'После первичной уценки цена стабилизируется в районе €16 000–19 000.'
      }
    }
  }
});
