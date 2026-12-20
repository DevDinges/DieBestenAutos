// AutoDuel Enthusiast Vehicle Data — ford-focus-rs-dyb
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'ford-focus-rs-dyb',
    number: '04',
    carType: 'hot-hatch',
    gridOrder: 4,
    gridLabel: 'Ford Focus RS',
    yearMake: '2016-2018 FORD',
    shortTitle: 'FOCUS RS (Mk3)',
    fullName: '2016-2018 Ford Focus RS (Mk3)',
    rarityClass: 'rarity-epic',
    drivetrain: 'AWD',
    image: 'assets/ford-focus-rs-dyb.webp',
    defaultEngineId: '2.3-ecoboost-rs',
    productionSite: {
      country: 'DE',
      en: 'Germany (Saarlouis)',
      de: 'Deutschland (Saarlouis)',
      ru: 'Германия (Зарлуи)'
    },
    sharedSpecs: {
      engineName: '2.3L EcoBoost Turbo',
      forcedInduction: '@turbo',
      injection: '@direct',
      clutchDmf: '@clutchDmf',
      driveline: 'AWD · GKN Twinster Torque Vectoring',
      timingDrive: '@chain',
      realWorldFuel: '9.8–11.8 L/100km',
      kerbWeight: '1,524 kg',
      powerToWeight: '4.35 kg/HP',
      sprint0100: '4.7 s',
      quarterMile: '13.4 s @ 167 km/h',
      sprint100200: '13.6 s',
      topSpeed: '266 km/h',
      peakTorque: '440 Nm (470 Nm Overboost)',
      redlineRpm: '6,800 rpm · Twin-Scroll Turbo',
      gearbox: '6-Speed Manual (MMT6)',
      shiftFeel: {
        en: 'Mechanical Short-Throw · Positive Gate',
        de: 'Kurze Schaltwege · Präzise Gasse',
        ru: 'Короткий ход · Чёткая кулиса'
      },
      exhaustNote: {
        en: 'Valved Dual-Exit · Overrun Pops',
        de: 'Klappenauspuff · Schubblubbern',
        ru: 'Выхлоп с заслонкой · Прострелы'
      },
      chassisFeel: {
        en: '2-Mode Tenneco Dampers · Rear-Biased AWD',
        de: '2-Stufen-Dämpfer · Heckbetonter Allrad',
        ru: '2-режимные стойки · Заднеприводный AWD'
      },
      steeringRack: {
        en: '2.0 Turns Lock-to-Lock · Quick EPAS',
        de: '2,0 Umdrehungen · Sehr direkte Lenkung',
        ru: '2.0 оборота · Очень острая рейка'
      },
      braking1000: '~34.0 m',
      brakeSetup: {
        en: '350 mm Brembo 4-Piston Front · 302 mm Rear',
        de: '350 mm Brembo 4-Kolben vorn · 302 mm hinten',
        ru: '350 мм Brembo 4-поршн. спереди · 302 мм сзади'
      },
      tractionDiff: {
        en: 'GKN Twinster Twin-Clutch RDU (+ Quaife Opt.)',
        de: 'GKN Twinster Hinterachse (+ Quaife opt.)',
        ru: 'Муфта GKN Twinster сзади (+ Quaife опц.)'
      },
      trackCooling: {
        en: 'Brake Cooling Ducts · RDU Lacks Cooler',
        de: 'Bremsenkühlung · RDU ohne eigenen Kühler',
        ru: 'Обдув тормозов · RDU без доп. кулера'
      },
      driverAidsOff: {
        en: 'Drift Mode + Full ESC Off',
        de: 'Drift-Modus + ESP komplett abschaltbar',
        ru: 'Режим Drift + полное отключение ESC'
      },
      cabinMaterials: {
        en: 'Recaro Sport / Optional CS Shell Seats',
        de: 'Recaro-Sport- / Optionale CS-Schalensitze',
        ru: 'Кресла Recaro / Опц. ковши Recaro CS'
      },
      bespokeHardware: {
        en: 'Twin-Clutch AWD · Functional Aero Wing',
        de: 'Twinster-Allrad · Funktioneller Dachflügel',
        ru: 'Полный привод Twinster · Рабочее антикрыло'
      },
      stage1Gain: '380 HP · 510 Nm',
      maxStageHp: '550 HP (Stage 4)',
      internalsLimit: '~410 HP / 560 Nm Open-Deck',
      aftermarketSupport: {
        en: 'Huge Mountune / Dreamscience / Cobb Scene',
        de: 'Große Mountune- / Tuning-Szene',
        ru: 'Большой рынок Mountune / Cobb / Dreamscience'
      },
      knownWeakPoints: {
        en: '2016–17 Head Gasket · Open-Deck · RDU Heat',
        de: 'Kopfdichtung 16–17 · Open-Deck · RDU-Hitze',
        ru: 'Прокладка ГБЦ 16–17 · Open-Deck · Нагрев RDU'
      },
      trackConsumables: {
        en: '235/35 R19 · 350 mm Brembo · RDU Fluids',
        de: '235/35 R19 · 350 mm Brembo · Allrad-Öle',
        ru: '235/35 R19 · 350 мм Brembo · Масла RDU'
      },
      partsCostTier: {
        en: 'Elevated AWD Hot-Hatch Tier',
        de: 'Erhöhtes Allrad-Sportniveau',
        ru: 'Повышенный уровень AWD-хот-хэтча'
      },
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demNiche',
      rideTuning: {
        en: 'Very Firm (Bouncy on B-Roads)',
        de: 'Sehr straff (Unruhig auf Bodenwellen)',
        ru: 'Очень жёсткая (прыгучая на кочках)'
      },
      bootVolume: '260 L / 1,045 L'
    },
    sharedDossierBreakdowns: {
      accelerationSpeed: {
        sprint0100: '@sprintDynamic',
        quarterMile: {
          specs: [
            { k: 'quarterMileVal', v: '13.4 s @ 167 km/h (Stock)' },
            { k: 'sprint100200Val', v: '13.6 s (Stock) / ~10.6 s (Stage 2)' }
          ],
          note: {
            en: 'AWD launch control rockets to 100 km/h in 4.7 s, while 1,524 kg weight and AWD drag blunt 100–200 km/h pace slightly.',
            de: 'Allrad-Launch-Control katapultiert ihn in 4,7 s auf 100 km/h; oberhalb von 100 km/h bremsen Gewicht und Allradverlust etwas.',
            ru: 'Лаунч-контроль на полном приводе выстреливает за 4,7 с до 100, но масса 1 524 кг и потери AWD слегка сдерживают ход после 100 км/ч.'
          }
        },
        sprint100200: {
          specs: [
            { k: 'sprint100200Val', v: '13.6 s (Stock)' },
            { k: 'topSpeedVal', v: '266 km/h' }
          ],
          note: {
            en: '266 km/h unrestricted top speed with strong mid-range pull.',
            de: '266 km/h Vmax ohne elektronische Abregelung.',
            ru: 'Честная максималка 266 км/ч без электронного ограничителя.'
          }
        }
      },
      throttlePowerband: {
        peakTorque: '@torqueDynamic',
        redlineRpm: {
          specs: [
            { k: 'redlineVal', v: '6,800 rpm' },
            { k: 'boostType', v: 'Twin-Scroll BorgWarner Turbo (1.6 bar Overboost)' }
          ],
          note: {
            en: 'Strong mid-range punch from 2,500 rpm, tapering slightly above 6,000 rpm.',
            de: 'Kräftiger Druck ab 2.500/min, lässt über 6.000/min leicht nach.',
            ru: 'Мощный подхват с 2500 об/мин, с лёгким спадом после 6000 об/мин.'
          }
        }
      },
      gearboxEngagement: {
        gearbox: '@gbManual6Ford',
        shiftFeel: {
          specs: [
            {
              k: 'shiftQuality',
              v: {
                en: 'Short-Throw 6-Speed Manual Gate',
                de: 'Kurze Schaltwege · Präzise 6-Gang-Box',
                ru: 'Короткоходная 6-ступенчатая механика'
              }
            }
          ],
          note: {
            en: 'Mechanical, satisfying shift action that handles up to ~560 Nm on a good clutch.',
            de: 'Mechanisches, knackiges Schaltgefühl — das Getriebe verkraftet mit Sportkupplung ca. 560 Nm.',
            ru: 'Приятная механическая чёткость; коробка с усиленным сцеплением держит до ~560 Н·м.'
          }
        }
      },
      corneringBalanceGrip: {
        kerbWeight: {
          specs: [{ k: 'kerbWeight', v: '1,524 kg' }],
          note: {
            en: 'AWD hardware adds ~140 kg over FWD rivals, but torque vectoring hides the weight remarkably well.',
            de: 'Der Allrad kostet rund 140 kg gegenüber Fronttrieblern, wird aber durch Torque-Vectoring gut kaschiert.',
            ru: 'Полный привод добавляет ~140 кг к массе, но активное распределение тяги отлично маскирует вес.'
          }
        },
        powerToWeight: {
          specs: [{ k: 'powerToWeightVal', v: '4.35 kg/HP (Stock) / 2.77 kg/HP (Stage 4)' }],
          note: {
            en: 'Strong factory ratio with massive traction out of tight wet corners.',
            de: 'Starkes Leistungsgewicht ab Werk mit enormer Traktion aus engen Kehren.',
            ru: 'Отличная удельная мощность в стоке и феноменальный выход из мокрых поворотов.'
          }
        }
      },
      brakingTrackFade: {
        braking1000: '@brakingDistDynamic',
        brakeSetup: {
          specs: [{ k: 'discHardware', v: '350 mm Brembo 4-Piston Front · 302 mm Rear' }],
          note: {
            en: 'Excellent road stopping power; upgrade to DOT 4 Racing fluid and track pads for sustained circuit use.',
            de: 'Starke Verzögerung auf der Straße; für Rennstrecken-Stints Sportbeläge und DOT-4-Rennflüssigkeit einplanen.',
            ru: 'Отличные тормоза для дороги; для длительных трек-сессий стоит заменить жидкость на DOT 4 Racing и колодки.'
          }
        }
      },
      powerGainsPotential: {
        stage1Gain: {
          specs: [{ k: 'stageCeiling', v: '380 HP / 510 Nm (Mountune FPM375 / Stage 1)' }],
          note: {
            en: 'Clean +30 HP and +70 Nm bump while keeping factory drivability.',
            de: 'Saubere +30 PS / +70 Nm mit voller Alltagstauglichkeit.',
            ru: 'Прибавка +30 л.с. и +70 Н·м с сохранением заводского характера.'
          }
        },
        maxStageHp: {
          specs: [{ k: 'stageCeiling', v: '410 HP Stock Block / 550 HP Closed-Deck Build' }],
          note: {
            en: '410 HP is the practical ceiling on the stock open-deck block; 470–550 HP requires forged internals and closed-deck / 2.0-block conversion.',
            de: '410 PS bilden das sinnvolle Limit für den offenen Serienblock; 470–550 PS erfordern Schmiedeinnereien und Closed-Deck-Umbau.',
            ru: '410 л.с. — разумный предел для стокового блока Open-Deck; для 470–550 л.с. нужна ковка и усиление гильз/блока.'
          }
        }
      },
      internalsHeadroom: {
        internalsLimit: {
          specs: [{ k: 'internalsLimitVal', v: '~410 HP / 560 Nm (Open-Deck Block Limit)' }],
          note: {
            en: 'Unlike closed-deck rivals, the 2.3L open-deck cylinder walls flex if pushed aggressively past ~410–420 HP.',
            de: 'Anders als Closed-Deck-Blöcke neigt der offene 2,3L-Block oberhalb von ~410–420 PS zu Stegrissen.',
            ru: 'В отличие от блоков Closed-Deck, открытые стенки цилиндров 2.3L рискуют треснуть при мощности свыше ~410–420 л.с.'
          }
        }
      }
    },
    engines: [
      {
        id: '2.3-ecoboost-rs',
        isDefault: true,
        fuelType: 'petrol',
        hp: 350,
        fullName: '2016-2018 Ford Focus RS (Mk3) 2.3 EcoBoost',
        engineBadge: '2.3L EcoBoost • 350 HP',
        engineSubLabel: {
          en: '2.3L EcoBoost Turbo • 6-MT + Torque-Vectoring AWD • 440 Nm',
          de: '2.3L EcoBoost Turbo • 6-Gang + Aktiver Allrad • 440 Nm',
          ru: '2.3L EcoBoost Турбо • 6-МКПП + Активный AWD • 440 Н·м'
        },
        originalMsrp: { en: '€40,675 New', de: '40.675 € Neu', ru: '€40 675 новый' },
        estUsedPrice: '€29,900',
        rarityLabel: { en: 'AWD Drift Icon', de: 'Allrad-Ikone', ru: 'Икона полного привода' },
        perkLabel: {
          en: 'Active Torque-Vectoring AWD • Drift Mode • 350 mm Brembo',
          de: 'Aktiver Allrad (Torque Vectoring) • Drift-Modus • 350-mm-Brembo',
          ru: 'Активный AWD (Torque Vectoring) • Режим Drift • Brembo 350 мм'
        },
        remarkablePositives: {
          en: [
            '4.7s 0–100 km/h with AWD launch control',
            'Active torque-vectoring AWD with Drift Mode',
            '350 mm Brembo 4-pot brakes and quick steering',
            'Mountune FPM375 / Stage 1–2 reach 410 HP',
            'Huge global aftermarket and rally heritage',
            'Strong collector floor for late 2017–2018 cars'
          ],
          de: [
            '4,7 s auf 100 km/h mit Allrad-Launch-Control',
            'Aktive Allrad-Hinterachse mit echtem Drift-Modus',
            '350-mm-Brembo-Anlage und extrem direkte Lenkung',
            'Mountune FPM375 / Stage 1–2 bis 410 PS möglich',
            'Riesiges Teileangebot und Rallye-DNA',
            'Starker Sammlerwert für späte 2017–2018er'
          ],
          ru: [
            'Разгон 4,7 с до 100 с полным приводом и лаунчем',
            'Активный полный привод с режимом Drift',
            'Тормоза Brembo 350 мм и острая рейка (2.0 об.)',
            'Mountune FPM375 и Stage 1–2 дают до 410 л.с.',
            'Огромный тюнинг-рынок и раллийная харизма',
            'Высокая ликвидность поздних версий 2017–2018'
          ]
        },
        notableNegatives: {
          en: [
            '2016–17 head gasket recall & open-deck block',
            'Active rear AWD diff overheats on circuit laps',
            'Stock block tops out safely near 410 HP',
            'Very bouncy ride on broken country roads',
            'Heavy 1,524 kg weight blunts 100–200 pace',
            '260 L shallow boot and high fuel/tyre bills'
          ],
          de: [
            'Kopfdichtungs-Rückruf 16–17 & Open-Deck-Block',
            'Allrad-Hinterachse überhitzt auf der Rennstrecke',
            'Serienblock endet sicher bei rund 410 PS',
            'Sehr straffes, unruhiges Fahrwerk auf Bodenwellen',
            'Hohes Gewicht (1.524 kg) bremst 100–200 km/h',
            'Kleiner 260-L-Kofferraum & hohe Betriebskosten'
          ],
          ru: [
            'Отзыв по ГБЦ 2016–17 и предел блока Open-Deck',
            'Задний редуктор AWD перегревается на треке',
            'Безопасный потолок сток-мотора — около 410 л.с.',
            'Очень жёсткая и прыгучая подвеска на кочках',
            'Масса 1 524 кг сдерживает разгон 100–200 км/ч',
            'Мелкий багажник 260 л и дорогое содержание'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 350,
            nm: 440,
            sprint0100: '4.7 s',
            sprint100200: '13.6 s',
            quarterMile: '13.4 s @ 167 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: {
              en: 'Factory 2.3 EcoBoost calibration, 350 mm Brembo, Active Torque-Vectoring AWD',
              de: 'Serien-Abstimmung, 350-mm-Brembo, aktiver Allradantrieb',
              ru: 'Заводская прошивка, тормоза Brembo 350 мм, активный полный привод'
            },
            notes: {
              en: 'Ensure post-recall Type-C head gasket before tuning.',
              de: 'Vor jedem Tuning korrigierte C-Kopfdichtung sicherstellen.',
              ru: 'Перед любым тюнингом убедитесь в наличии обновлённой прокладки ГБЦ.'
            }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1 / FPM375', de: 'Stage 1 / FPM375', ru: 'Stage 1 / FPM375' },
            hp: 380,
            nm: 510,
            sprint0100: '4.5 s',
            sprint100200: '11.9 s',
            quarterMile: '12.9 s @ 173 km/h',
            estCost: '€950–€1,400',
            riskTier: 'safe',
            mods: {
              en: 'Mountune FPM375 / Stage 1 ECU map + high-flow airbox + uprated recirc valve (98+ RON)',
              de: 'Mountune FPM375 / Stage 1 Software + Sport-Airbox + Schubumluftventil (98+ Oktan)',
              ru: 'Пакет Mountune FPM375 / Stage 1 + впуск + усиленный байпас (АИ-98/100)'
            },
            notes: {
              en: 'Sweet spot for street use; keeps factory reliability margins intact.',
              de: 'Bester Alltags-Kompromiss mit sauberer Werks-Reserve.',
              ru: 'Оптимальный баланс для города с сохранением ресурса.'
            }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 410,
            nm: 560,
            sprint0100: '4.3 s',
            sprint100200: '10.6 s',
            quarterMile: '12.5 s @ 179 km/h',
            estCost: '€2,800–€3,800',
            riskTier: 'moderate',
            mods: {
              en: 'Uprated front-mount intercooler + 200-cell downpipe + intake + Stage 2 calibration',
              de: 'Größerer Ladeluftkühler + 200-Zeller-Downpipe + Ansaugung + Stage-2-Map',
              ru: 'Увеличенный интеркулер + спорт-даунпайп + впуск + прошивка Stage 2'
            },
            notes: {
              en: 'Practical ceiling for the stock open-deck block; avoid aggressive low-rpm boost spikes.',
              de: 'Sinnvolles Limit für den offenen Serienblock — zu viel Drehmoment bei niedriger Drehzahl vermeiden.',
              ru: 'Безопасный потолок для стокового блока Open-Deck; избегайте пиков момента на низах.'
            }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 470,
            nm: 600,
            sprint0100: '4.0 s',
            sprint100200: '8.9 s',
            quarterMile: '11.9 s @ 190 km/h',
            estCost: '€9,500–€13,500',
            riskTier: 'elevated',
            mods: {
              en: 'Hybrid turbo + forged pistons/rods + aux fueling + uprated clutch + Stage 2 bolt-ons',
              de: 'Hybrid-Turbolader + Schmiedekolben/-Pleuel + Zusatz-Einspritzung + Sportkupplung',
              ru: 'Гибридная турбина + кованые поршни/шатуны + доп. топливо + усиленное сцепление'
            },
            notes: {
              en: 'Forged internals mandatory past 410 HP on this open-deck architecture.',
              de: 'Schmiede-Innereien sind oberhalb von 410 PS bei diesem Block zwingend.',
              ru: 'Кованая поршневая обязательна при переходе за 410 л.с.'
            }
          },
          {
            id: 'stage4',
            label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' },
            hp: 550,
            nm: 660,
            sprint0100: '3.7 s',
            sprint100200: '7.4 s',
            quarterMile: '11.3 s @ 204 km/h',
            estCost: '€17,000–€24,000',
            riskTier: 'built',
            mods: {
              en: 'Closed-deck / 2.0-block stroker forged build + big-frame turbo + twin-plate clutch + fuel system',
              de: 'Closed-Deck- / 2,0L-Block-Umbau mit Schmiedeteilen + Big-Turbo + Zweischeibenkupplung',
              ru: 'Усиленный блок Closed-Deck / 2.0 строкер + биг-турбо + двухдисковое сцепление + топливная система'
            },
            notes: {
              en: 'Full motorsport conversion; RDU cooler and Quaife front LSD strongly advised.',
              de: 'Kompletter Motorsport-Aufbau; RDU-Ölkühler und Quaife-Frontsperre dringend empfohlen.',
              ru: 'Серьёзный проект; крайне желательны охлаждение RDU и передний самоблок Quaife.'
            }
          }
        ],
        subStats: {
          accelerationSpeed: {
            score: 8.6,
            badges: { en: ['4.7s 0–100', '13.4s 1/4 Mile'], de: ['4,7s 0–100', '13,4s 1/4 Meile'], ru: ['4,7с 0–100', '13,4с квотер'] }
          },
          throttlePowerband: {
            score: 8.2,
            badges: { en: ['Twin-Scroll Spool', '470 Nm Overboost'], de: ['Schneller Ladedruck', '470 Nm Overboost'], ru: ['Ранний буст', '470 Н·м Overboost'] }
          },
          gearboxEngagement: {
            score: 8.5,
            badges: { en: ['Crisp 6-MT', 'Short Throw'], de: ['Präzise 6-MT', 'Kurze Wege'], ru: ['Чёткая 6-МКПП', 'Короткий ход'] }
          },
          exhaustSoundCharacter: {
            score: 8.3,
            badges: { en: ['Valved Exhaust', 'Overrun Pops'], de: ['Klappenauspuff', 'Schubblubbern'], ru: ['Клапанный выхлоп', 'Отстрелы'] }
          },
          corneringBalanceGrip: {
            score: 9.1,
            badges: { en: ['Torque-Vectoring AWD', 'Throttle-Steer'], de: ['Aktiver Allrad', 'Agiles Heck'], ru: ['Активный AWD', 'Азартный баланс'] }
          },
          steeringFeedback: {
            score: 8.6,
            badges: { en: ['2.0-Turn Rack', 'Sharp Turn-In'], de: ['2,0-Umdrehungen', 'Direktes Einlenken'], ru: ['Рейка 2.0 об.', 'Острый вход'] }
          },
          brakingTrackFade: {
            score: 8.5,
            badges: { en: ['350mm Brembo', '~34.0m 100–0'], de: ['350mm Brembo', '~34,0m 100–0'], ru: ['350мм Brembo', '~34,0м 100–0'] }
          },
          trackHardwareCooling: {
            score: 7.4,
            badges: { en: ['Brake Ducts', 'RDU Heat Limit'], de: ['Bremsenkühlung', 'RDU-Hitze-Limit'], ru: ['Обдув тормозов', 'Греется RDU'] }
          },
          rawnessAnalogFeel: {
            score: 8.8,
            badges: { en: ['Drift Mode', 'Manual AWD'], de: ['Drift-Modus', 'Allrad-Handschalter'], ru: ['Режим Drift', 'Механика + AWD'] }
          },
          drivingPositionCockpit: {
            score: 7.9,
            badges: { en: ['Recaro CS Opt.', 'High Seat Mount'], de: ['Recaro CS opt.', 'Hohe Sitzposition'], ru: ['Ковши Recaro CS', 'Высокая посадка'] }
          },
          presenceSpecialness: {
            score: 9.2,
            badges: { en: ['Nitrous Blue', 'Rally Wing'], de: ['Nitrous Blue', 'RS-Flügel'], ru: ['Nitrous Blue', 'Антикрыло RS'] }
          },
          powerGainsPotential: {
            score: 7.6,
            badges: { en: ['380 HP FPM375', '410 HP Stock Block'], de: ['380 PS FPM375', '410 PS Serienblock'], ru: ['380 л.с. FPM375', '410 л.с. сток-блок'] }
          },
          internalsHeadroom: {
            score: 6.2,
            badges: { en: ['Open-Deck Block', 'Forged Past 410 HP'], de: ['Open-Deck-Block', 'Ab 410 PS Schmiede'], ru: ['Блок Open-Deck', 'Ковка >410 л.с.'] }
          },
          aftermarketEcosystem: {
            score: 9.1,
            badges: { en: ['Mountune / Cobb', 'Huge Parts Scene'], de: ['Mountune / Cobb', 'Riesiger Markt'], ru: ['Mountune / Cobb', 'Огромный рынок'] }
          },
          enthusiastReliability: {
            score: 6.4,
            badges: { en: ['Timing Chain', 'RDU Cooling'], de: ['Steuerkette', 'RDU-Kühlung'], ru: ['Цепь ГРМ', 'Охлаждение RDU'] },
            dossier: {
              en: {
                headline: 'Thrilling AWD powertrain — verify head gasket recall and respect open-deck limits',
                strengths: [
                  'Active rear torque-vectoring diff and MMT6 6-speed handle aggressive B-road driving well with fresh fluids',
                  'Mountune FPM375 package adds safe mid-range punch without stressing stock hardware',
                  'Forged crankshaft and robust 6-speed manual gearbox hold up well under spirited B-road use'
                ],
                watchouts: [
                  '2016–06/2017 units shipped with wrong head gaskets — unverified cars risk coolant intrusion',
                  'RDU rear drive unit overheats on sustained circuit laps and reverts to FWD until cooled'
                ],
                beforeYouBuy: [
                  'Verify documented head gasket recall completion and inspect the left-front gasket brass rivet',
                  'Test cold start for misfires or white smoke and check coolant tank for steady level',
                  'Confirm stock ECU calibration or Mountune FPM375 paperwork and check RDU/PTU oil service stamps'
                ],
                trackAndTuningNotes: [
                  'Keep stock open-deck block tunes at or below ~410 HP / 560 Nm with smooth boost onset',
                  'Change PTU and GKN RDU fluids every 20,000–30,000 km if doing track days',
                  'Add an RDU breather / cooler and DOT 4 Racing brake fluid before regular circuit sessions'
                ]
              },
              de: {
                headline: 'Begeisternder Allrad-Antrieb — Kopfdichtungs-Rückruf und Open-Deck-Limit beachten',
                strengths: [
                  'Aktive Allrad-Hinterachse und MMT6-Getriebe verkraften sportliche Landstraßen-Einsätze bei frischem Öl sehr gut',
                  'Mountune-FPM375-Paket liefert sicheres Leistungsplus mit Werks-Charakter',
                  'Geschmiedete Kurbelwelle und robustes 6-Gang-Getriebe bieten eine solide Basis auf der Landstraße'
                ],
                watchouts: [
                  'Baujahre 2016–06/2017 hatten ab Werk die falsche Kopfdichtung — Beleg zwingend prüfen',
                  'Hinterachs-RDU überhitzt bei langen Rennstrecken-Stints und schaltet vorübergehend auf Frontantrieb'
                ],
                beforeYouBuy: [
                  'Nachweis zum Kopfdichtungs-Rückruf prüfen und Messingniete vorn links an der Dichtung kontrollieren',
                  'Kaltstart auf Aussetzer oder weißen Rauch testen und Kühlmittelstand exakt prüfen',
                  'Serien-Software oder Mountune-Papiere sowie regelmäßige PTU-/RDU-Ölwechsel verifizieren'
                ],
                trackAndTuningNotes: [
                  'Serienmäßigen Open-Deck-Block maximal bis ca. 410 PS / 560 Nm mit sanftem Ladedruckaufbau fahren',
                  'Bei Trackdays PTU- und GKN-RDU-Öl alle 20.000–30.000 km erneuern',
                  'Für regelmäßige Rundstrecken-Besuche RDU-Kühlung und DOT-4-Rennbremsflüssigkeit nachrüsten'
                ]
              },
              ru: {
                headline: 'Азартный полный привод — проверьте отзыв ГБЦ и не превышайте лимит блока Open-Deck',
                strengths: [
                  'Активный задний редуктор и 6-МКПП MMT6 хорошо держат активную езду при свежих маслах',
                  'Фирменный пакет Mountune FPM375 даёт безопасную прибавку тяги без перегруза мотора',
                  'Кованый коленвал и крепкая 6-ст. МКПП дают надёжный запас на активных маршрутах'
                ],
                watchouts: [
                  'Авто 2016–06/2017 с завода имели неверную прокладку ГБЦ — обязательна проверка замены',
                  'Муфта GKN RDU перегревается на длинных трек-сессиях и временно переводит авто на передний привод'
                ],
                beforeYouBuy: [
                  'Проверить документы о замене прокладки ГБЦ и наличие латунной заклёпки на переднем левом углу',
                  'Проверить холодный пуск на пропуски зажигания и белый дым, а также уровень антифриза',
                  'Убедиться в стоковой прошивке или документах Mountune и замене масел в PTU/RDU'
                ],
                trackAndTuningNotes: [
                  'На стоковом блоке Open-Deck не превышайте ~410 л.с. / 560 Н·м с плавной полкой буста',
                  'При частых выездах на трек меняйте масло в PTU и GKN RDU каждые 20–30 тыс. км',
                  'Для долгих трек-дней установите охлаждение RDU и залейте жидкость DOT 4 Racing'
                ]
              }
            }
          },
          consumablesPartsCost: {
            score: 6.1,
            badges: { en: ['19" UHP Tyres', 'AWD Fluids & Brembo'], de: ['19"-Sportreifen', 'Allrad-Öle & Brembo'], ru: ['Шины 19"', 'Масла AWD и Brembo'] },
            repairGuide: {
              routine: [
                {
                  action: { en: 'PTU & GKN Twinster RDU Driveline Fluids', de: 'PTU- & GKN-RDU-Allradöle', ru: 'Масло в раздатке PTU и редукторе RDU' },
                  when: { en: '25,000–40,000 km', de: '25.000–40.000 km', ru: '25–40 тыс. км' },
                  cost: '€240–€360'
                },
                {
                  action: { en: '350 mm Brembo Front Discs + Performance Pads', de: '350-mm-Brembo-Scheiben & Sportbeläge', ru: 'Диски Brembo 350 мм и спорт-колодки' },
                  when: { en: '25,000–45,000 km', de: '25.000–45.000 km', ru: '25–45 тыс. км' },
                  cost: '€680–€980'
                }
              ],
              critical: [
                {
                  action: { en: '2016–06/2017 Head Gasket Recall / Replacement', de: 'Kopfdichtungs-Rückruf 2016–06/2017', ru: 'Замена ошибочной прокладки ГБЦ (2016–06/2017)' },
                  when: { en: 'If missed on early cars', de: 'Falls bei frühen Modellen offen', ru: 'Если не выполнена по отзыву' },
                  cost: '€1,600–€2,400'
                },
                {
                  action: { en: 'DMF + Uprated Clutch Kit (Stage 2+)', de: 'ZMS + Sportkupplung (ab Stage 2)', ru: 'Маховик + усиленное сцепление (Stage 2+)' },
                  when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' },
                  cost: '€1,400–€2,100'
                }
              ]
            }
          },
          collectorResaleValue: {
            score: 8.9,
            badges: { en: ['Final AWD Manual RS', 'Strong Floor'], de: ['Letzter Allrad-RS', 'Wertstabil'], ru: ['Последний AWD RS', 'Держит цену'] }
          },
          weekendDailyUsability: {
            score: 6.8,
            badges: { en: ['5-Door Hatch', 'Stiff & 260L Boot'], de: ['5-Türer', 'Hart & 260L Kofferraum'], ru: ['5 дверей', 'Жёсткий и 260 л'] }
          }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Nitrous Blue Metallic', code: 'B4', hex: '#008fd5', glow: 'rgba(0, 143, 213, 0.24)', isDefault: true },
    { name: 'Frozen White', code: '7V', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.18)' },
    { name: 'Stealth Grey', code: 'G3', hex: '#6c757d', glow: 'rgba(108, 117, 125, 0.20)' },
    { name: 'Shadow Black', code: 'G2', hex: '#181a1f', glow: 'rgba(56, 64, 78, 0.18)' },
    { name: 'Magnetic Grey Metallic', code: 'J7', hex: '#4a4f55', glow: 'rgba(74, 79, 85, 0.18)' },
    { name: 'Race Red (Red Edition)', code: 'PQ', hex: '#c81d25', glow: 'rgba(200, 29, 37, 0.22)' }
  ],
  engineDates: {
    '2.3-ecoboost-rs': '02/2016–04/2018'
  },
  inDepth: {
    defaultEngineId: '2.3-ecoboost-rs',
    defaultGroupKey: 'petrol-turbo',
    verdict: {
      en: 'The Focus RS (Mk3) is one of the most **playful AWD hot hatches** of its era, combining **350 HP**, a mechanical 6-speed manual, and active torque-vectoring AWD rear axle with Drift Mode. It rewards committed driving in all weather and offers a **huge enthusiast aftermarket**.\n\nIts compromises are **stiff suspension**, a shallow 260 L boot, RDU heat on long circuit stints, and strict **head gasket recall / open-deck** vetting. Buy a verified post-recall or 2018 car with clean 5W-50 and AWD fluid history.',
      de: 'Der Focus RS (Mk3) zählt zu den **spektakulärsten Allrad-Kompaktsportlern**, mit **350 PS**, 6-Gang-Handschaltung und aktiver Allrad-Hinterachse (Torque Vectoring) samt Drift-Modus. Er liefert bei jedem Wetter begeisternde Agilität und eine **riesige Tuning-Szene**.\n\nDie Kehrseite bilden das **sehr harte Sportfahrwerk**, der flache 260-L-Kofferraum, RDU-Hitze auf der Rennstrecke und die **Kopfdichtungs- / Open-Deck-Thematik**. Ein Exemplar mit belegtem Rückruf oder Baujahr 2018 ist der beste Kauf.',
      ru: 'Focus RS (Mk3) — один из самых **азартных полноприводных хот-хэтчей**, объединяющий **350 л.с.**, 6-ст. механику и активный полный привод (Torque Vectoring) с режимом Drift. Он дарит яркие эмоции в любую погоду и опирается на **огромный тюнинг-рынок**.\n\nКомпромиссы — **жёсткая подвеска**, багажник 260 л, перегрев RDU на треке и строгая проверка **отзыва ГБЦ и блока Open-Deck**. Оптимальный выбор — поздние авто 2017–2018 гг. с прозрачной историей.'
    },
    engineCosts: {
      '2.3-ecoboost-rs': { group: 'petrol-turbo', avgFuelL100: 10.8, fuelPrice: 1.82, tax: 268, ins: 1240, service: 620 }
    },
    groups: {
      'petrol-turbo': {
        stats: {
          en: [
            { source: 'Ford FSA 17B32', value: 'Head Gasket Recall', note: 'Early 2016–06/2017 cars require verified Type-C gasket fix.' },
            { source: 'Track & Tuning', value: '~410 HP Stock Ceiling', note: 'Open-deck block requires forged internals above Stage 2.' }
          ],
          de: [
            { source: 'Ford-Rückruf 17B32', value: 'Kopfdichtungs-Check', note: 'Baujahre 2016–06/2017 brauchen belegten Tausch auf die C-Dichtung.' },
            { source: 'Rennstrecke & Tuning', value: 'ca. 410 PS Serienlimit', note: 'Open-Deck-Block erfordert über Stage 2 hinaus Schmiedeinnereien.' }
          ],
          ru: [
            { source: 'Отзыв Ford 17B32', value: 'Проверка ГБЦ', note: 'Авто 2016–06/2017 обязаны иметь обновлённую прокладку ГБЦ.' },
            { source: 'Трек и тюнинг', value: 'Потолок ~410 л.с.', note: 'Открытый блок Open-Deck требует ковки выше Stage 2.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify head gasket recall paperwork and left-front brass rivet on 2016–06/2017 builds',
            'Inspect PTU transfer case and GKN RDU seals for oil weeping',
            'Check 350 mm Brembo rotor lip and verify stock or Mountune FPM375 ECU history'
          ],
          de: [
            'Rückruf-Beleg zur Zylinderkopfdichtung und Messingniete vorn links prüfen',
            'PTU-Winkelgetriebe und GKN-RDU auf Ölverlust kontrollieren',
            '350-mm-Brembo-Scheiben messen und Serien- oder Mountune-Softwarestand prüfen'
          ],
          ru: [
            'Проверить документы по отзыву ГБЦ и латунную заклёпку на переднем левом углу',
            'Осмотреть раздатку PTU и задний редуктор GKN на подтёки масла',
            'Замерить износ дисков Brembo 350 мм и проверить историю прошивки'
          ]
        },
        savingsNote: {
          en: 'Sticking to Stage 1 / Mountune FPM375 or Stage 2 (~410 HP) preserves the stock open-deck block and avoids €10k+ forged builds.',
          de: 'Wer bei Mountune FPM375 / Stage 1 oder sauberem Stage 2 (~410 PS) bleibt, schont den Serienblock und spart teure Motorumbauten.',
          ru: 'Ограничение на уровне Mountune FPM375 / Stage 2 (~410 л.с.) бережёт стоковый блок и экономит бюджет на ковку.'
        },
        market: {
          supplyDemand: {
            en: 'Limited 2016–2018 EU run with strong enthusiast demand for Nitrous Blue and 2018 Editions.',
            de: 'Begrenzte EU-Stückzahl 2016–2018 mit hoher Nachfrage nach Nitrous Blue & 2018er Editionen.',
            ru: 'Ограниченный тираж 2016–2018 гг. и высокий спрос на Nitrous Blue и версии 2018 года.'
          },
          sweetSpot: {
            en: 'Late 2017–2018 Focus RS with Recaro CS & SYNC 3 (<70,000 km, €28,500–€33,500).',
            de: 'Spät-2017–2018er Focus RS mit Recaro CS & SYNC 3 (<70 Tkm, 28.500–33.500 €).',
            ru: 'Конец 2017–2018 г.в. с Recaro CS и SYNC 3 (до 70 тыс. км, €28 500–33 500).'
          },
          outlook3to5yr: {
            en: 'High collector floor (~€25,500–€29,000 in 3–5 yrs) as manual AWD hatches end.',
            de: 'Hoher Sammler-Restwert (ca. 25.500–29.000 € in 3–5 Jahren).',
            ru: 'Высокий порог остаточной цены (~€25 500–29 000 через 3–5 лет).'
          }
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels (Focus RS Mk3)', de: 'EU / DE Ausstattungslinien (Focus RS Mk3)', ru: 'Европейские комплектации (Focus RS Mk3)' },
      sectionHint: { en: 'Three main European configurations offered across 2016–2018', de: 'Drei zentrale Werkskonfigurationen in Europa (2016–2018)', ru: 'Три основные европейские версии (2016–2018)' },
      faceliftTitle: { en: '2017–2018 Revisions & Quaife Edition', de: '2017–2018 Updates & Quaife-Edition', ru: 'Обновления 2017–2018 и серия Quaife' },
      faceliftKicker: { en: '2016–2018 Run', de: 'Serie 2016–2018', ru: 'Серия 2016–2018' },
      trims: [
        {
          id: 'rs-base',
          tierClass: 'tier-3',
          tier: { en: 'Purist Base', de: 'Basis-RS', ru: 'Базовый RS' },
          name: { en: 'Focus RS', de: 'Focus RS', ru: 'Focus RS' },
          delta: { en: '-€1,500 – €2,200', de: '-1.500 – 2.200 €', ru: '-€1 500 – €2 200' },
          isSweetSpot: false,
          summary: { en: '350 HP AWD, 350 mm Brembos & standard Recaro Sportster seats.', de: '350 PS Allrad, 350-mm-Brembo & Serien-Recaro-Sportsitze.', ru: '350 л.с. AWD, Brembo 350 мм и стандартные кресла Recaro.' },
          highlights: { en: ['350 HP + Active AWD', 'Standard Recaro Seats'], de: ['350 PS + Aktiver Allrad', 'Recaro-Sportsitze'], ru: ['350 л.с. + активный AWD', 'Кресла Recaro'] }
        },
        {
          id: 'rs-performance',
          tierClass: 'tier-6',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'RS Performance / Recaro CS', de: 'RS Performance / Recaro CS', ru: 'RS Performance / Recaro CS' },
          delta: { en: 'Baseline', de: 'Markt-Standard', ru: 'Стандарт рынка' },
          isSweetSpot: true,
          summary: { en: 'Forged 19" matte-black rims, Recaro CS shell buckets & SYNC 3.', de: '19"-Schmiedefelgen, Recaro-CS-Schalensitze & SYNC 3.', ru: 'Кованые диски 19", ковши Recaro CS и SYNC 3.' },
          highlights: { en: ['Forged 19" Matte-Black Rims', 'Recaro CS Shell Buckets'], de: ['19"-Schmiedefelgen', 'Recaro-CS-Schalensitze'], ru: ['Ковка R19 Matte Black', 'Ковши Recaro CS'] }
        },
        {
          id: 'rs-edition',
          tierClass: 'tier-9',
          tier: { en: 'Collector Run-Out', de: 'Sondermodell', ru: 'Финальная серия' },
          name: { en: 'Blue & Black / Red Edition (2018)', de: 'Blue & Black / Red Edition (2018)', ru: 'Blue & Black / Red Edition (2018)' },
          delta: { en: '+€4,500 – €7,000', de: '+4.500 – 7.000 €', ru: '+€4 500 – €7 000' },
          isSweetSpot: false,
          summary: { en: 'Adds Quaife mechanical front LSD, matte-black roof/wing & carbon trim.', de: 'Mit mechanischer Quaife-Frontsperre, schwarzem Dach/Flügel & Carbon.', ru: 'Передний самоблок Quaife, чёрная крыша/антикрыло и карбон.' },
          highlights: { en: ['Quaife Mechanical Front LSD', 'Matte-Black Roof & Wing'], de: ['Quaife-Frontsperre', 'Schwarzes Dach & Flügel'], ru: ['Самоблок Quaife спереди', 'Чёрная крыша и крыло'] }
        }
      ],
      matrix: [
        { feature: { en: 'Active Torque-Vectoring AWD & Drift Mode', de: 'Aktiver Allrad (Torque Vectoring) & Drift-Modus', ru: 'Активный AWD и режим Drift' }, vals: ['std', 'std', 'std'] },
        { feature: { en: '19" Forged Wheels & Recaro CS', de: '19"-Schmiedefelgen & Recaro CS', ru: 'Ковка 19" и ковши Recaro CS' }, vals: ['opt', 'std', 'std'] },
        { feature: { en: 'Quaife Mechanical Front LSD', de: 'Mechanische Quaife-Frontsperre', ru: 'Передний самоблок Quaife' }, vals: ['no', 'no', 'std'] }
      ],
      interiorNotes: {
        en: ['Dashboard-top analog boost, oil temp, and oil pressure gauges sit above SYNC 2/3.'],
        de: ['Zusatzanzeigen für Ladedruck, Öltemperatur und Öldruck sitzen mittig über dem SYNC-Display.'],
        ru: ['Приборы наддува, температуры и давления масла расположены на верхней панели над SYNC.']
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Short-throw 6-speed shifter, blue RS stitching, and flat-bottom leather steering wheel.',
          de: 'Kurzer 6-Gang-Schalthebel, blaue RS-Nähte und unten abgeflachtes Sportlenkrad.',
          ru: 'Короткоходная 6-МКПП, синяя прострочка RS и скошенный спортивный руль.'
        }
      },
      faceliftUpgrades: {
        en: ['07/2017+ gained factory-revised Type-C head gasket; 2018 Editions added Quaife front LSD.'],
        de: ['Ab 07/2017 ab Werk korrigierte C-Kopfdichtung; 2018er Editionen brachten die Quaife-Frontsperre.'],
        ru: ['С 07/2017 с завода ставилась обновлённая прокладка ГБЦ; версии 2018 получили самоблок Quaife.']
      }
    }
  }
});
