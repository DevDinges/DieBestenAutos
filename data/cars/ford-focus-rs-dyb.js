// AutoDuel Everyday Vehicle Data — ford-focus-rs-dyb
registerAutoDuelVehicle({
  roster: {
    id: 'ford-focus-rs-dyb',
    number: '27',
    carType: 'hot-hatch',
    gridOrder: 27,
    gridLabel: 'Ford Focus RS (DYB)',
    yearMake: '2016-2018 FORD',
    shortTitle: 'FOCUS RS (Mk3)',
    fullName: '2016-2018 Ford Focus RS (Mk3)',
    rarityClass: 'rarity-epic',
    rarityLabel: { en: 'AWD HOT HATCH', de: 'ALLRAD-SPORTLER', ru: 'ПОЛНОПРИВОДНЫЙ ХОТ-ХЭТЧ' },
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
      rustProtection: '@rustGood',
      suspensionWear: '@suspSport',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: {
        en: 'Very Firm 2-Mode Tenneco Dampers',
        de: 'Sehr straffes 2-Stufen-Sportfahrwerk',
        ru: 'Очень жёсткие 2-режимные стойки'
      },
      highwayNoise: {
        en: '~73 dB · Tyre & Exhaust Drone',
        de: '~73 dB · Abroll- & Auspuffgeräusch',
        ru: '~73 дБ · Шум шин и выхлопа'
      },
      cabinMaterials: {
        en: 'Recaro Sports / Shell Seats · Focus Dash',
        de: 'Recaro-Sport- / Schalensitze · Focus-Cockpit',
        ru: 'Ковши Recaro · Пластик Focus Mk3'
      },
      controls: '@physButtons',
      turningCircle: '11.6 m',
      visibility: {
        en: 'High Beltline · Thick C-Pillars',
        de: 'Hohe Gürtellinie · Breite C-Säulen',
        ru: 'Высокая линия окон · Широкие стойки'
      },
      euroNcap: '★★★★★ (2012)',
      safetyTech: {
        en: '✓ ESP · ✓ 6 Airbags · ✓ City AEB Opt.',
        de: '✓ ESP · ✓ 6 Airbags · ✓ City-Notbrems opt.',
        ru: '✓ ESP · ✓ 6 подушек · ✓ City AEB опц.'
      },
      rearRoom: {
        en: 'Tight Knee Room Behind Buckets',
        de: 'Knappe Kniefreiheit hinter Schalen',
        ru: 'Тесновато в коленях за ковшами'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · 5-Door Access',
        de: '✓ 2× ISOFIX · 5-Türer-Einstieg',
        ru: '✓ 2× ISOFIX · 5-дверный кузов'
      },
      bootVolume: '260 L / 1,045 L',
      seatUtility: {
        en: '60/40 Split-Fold · Raised AWD Floor',
        de: '60/40 umklappbar · Hoher Allrad-Boden',
        ru: 'Спинка 60/40 · Высокий пол из-за AWD'
      },
      payloadRoof: '405 kg · 0 kg Roof',
      driveline: 'AWD · GKN Twinster Torque Vectoring',
      chassisFeel: {
        en: 'Sharp Turn-In · Rear-Biased AWD',
        de: 'Messerscharf · Heckbetonter Allrad',
        ru: 'Острый вход · Заднеприводный характер AWD'
      },
      tractionDiff: {
        en: 'AWD · Twin-Clutch Rear Vectoring',
        de: 'AWD · Doppelkupplungs-Hinterachse',
        ru: 'AWD · Двойная муфта сзади (Twinster)'
      },
      braking1000: '~34.0 m',
      brakeSetup: '@discsPerf',
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demNiche'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: '@gbManual6Ford',
        clutchDmf: '@clutchDmf',
        driveline: {
          specs: [
            {
              k: 'driveLayout',
              v: {
                en: 'AWD (Front PTU + GKN Twinster Rear Drive Unit)',
                de: 'Allrad (Winkelgetriebe vorn + GKN Twinster Hinterachse)',
                ru: 'Полный привод (раздатка PTU + задний редуктор GKN Twinster)'
              }
            },
            {
              k: 'diffAxles',
              v: {
                en: 'Dual Wet Clutch Packs (Up to 70% Rear / 100% Per Wheel)',
                de: 'Zwei Lamellenkupplungen (bis 70 % hinten / 100 % je Rad)',
                ru: 'Две мокрые муфты (до 70% назад / 100% на колесо)'
              }
            },
            {
              k: 'fluidService',
              v: {
                en: 'PTU & RDU Twin-Clutch Fluid Strictly @ 40,000–50,000 km',
                de: 'PTU- & RDU-Ölwechsel strikt alle 40.000–50.000 km',
                ru: 'Замена масла в PTU и RDU строго каждые 40–50 тыс. км'
              }
            }
          ],
          note: {
            en: 'GKN Twinster delivers playful oversteer-on-demand, but rear clutch packs overheat on sustained circuit laps and enter FWD-only limp mode.',
            de: 'Die GKN-Twinster-Achse sorgt für agiles Übersteuern, überhitzt bei langen Rennstrecken-Stints aber schnell und schaltet vorübergehend auf Frontantrieb.',
            ru: 'Муфта GKN Twinster дарит яркую управляемость, но при долгих заездах на треке перегревается и временно отключает заднюю ось.'
          }
        }
      },
      buildQualityRust: {
        rustProtection: '@rustGalvanized12y',
        suspensionWear: '@suspSport'
      },
      electronicsReliability: {
        starterAlternator: '@starterStandard12v',
        electronicsRisk: '@elecSimpleEps'
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            {
              k: 'damperSetup',
              v: {
                en: '2-Mode Electronically Controlled Tenneco Dampers',
                de: '2-Stufen-Adaptivdämpfer (Normal / Sport)',
                ru: '2-режимные электронные амортизаторы Tenneco'
              }
            }
          ],
          note: {
            en: 'Even in Normal mode, early 2016–2017 springs are notoriously stiff and bouncy over broken B-roads.',
            de: 'Selbst im Normal-Modus federt das Fahrwerk sehr straff und neigt auf welligen Landstraßen zum Hoppeln.',
            ru: 'Даже в базовом режиме подвеска очень жёсткая и заметно подпрыгивает на неровностях.'
          }
        },
        highwayNoise: {
          specs: [
            {
              k: 'cabinNoise130',
              v: {
                en: '~73 dB(A) at 130 km/h (235/35 R19 Tyres + Exhaust)',
                de: '~73 dB(A) bei 130 km/h (235/35 R19 + Auspuff)',
                ru: '~73 дБ(А) при 130 км/ч (шины 235/35 R19 + выхлоп)'
              }
            }
          ],
          note: {
            en: 'Wide performance rubber and valved exhaust produce audible motorway drone on long trips.',
            de: 'Breite Sportreifen und Klappenauspuff erzeugen auf langen Autobahnetappen deutliche Geräuschkulisse.',
            ru: 'Широкие спортивные шины и выхлоп создают заметный фон на длинных перегонах по трассе.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            {
              k: 'dashTrim',
              v: {
                en: 'Mk3 Focus Facelift Dash · RS Boost/Oil Gauges · SYNC 2/3',
                de: 'Focus-Mk3-Cockpit · Zusatzinstrumente · SYNC 2/3',
                ru: 'Панель Focus Mk3 · Доп. приборы наддува/масла · SYNC 2/3'
              }
            },
            {
              k: 'seatSupport',
              v: {
                en: 'Recaro Sportster (Standard) or High-Bolster Recaro CS Buckets',
                de: 'Recaro-Sportsitze (Serie) oder optionale Recaro-CS-Schalen',
                ru: 'Спортивные кресла Recaro или опциональные ковши Recaro CS'
              }
            }
          ],
          note: {
            en: 'Optional Recaro shell seats offer great lateral hold but sit noticeably high and lack height adjustment.',
            de: 'Optionale Recaro-Schalensitze bieten tollen Seitenhalt, sind aber hoch montiert und nicht höhenverstellbar.',
            ru: 'Опциональные ковши Recaro отлично держат в поворотах, но установлены высоко и не регулируются по высоте.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '11.6 m' },
            { k: 'bodyDimensions', v: '4,390 × 1,823 mm' }
          ],
          note: {
            en: 'Wider 11.6 m turning circle due to widened front track and bulky AWD steering knuckles.',
            de: 'Mit 11,6 m spürbar größerer Wendekreis durch breitere Spur und Allrad-Achsgeometrie.',
            ru: 'Увеличенный радиус разворота 11,6 м из-за широкой колеи и геометрии передней оси.'
          }
        },
        visibility: {
          specs: [
            {
              k: 'sightlines',
              v: {
                en: 'Wide C-Pillars · Rear Wing Obstructs Upper Glass',
                de: 'Breite C-Säulen · Heckflügel teilt Rücksicht',
                ru: 'Широкие задние стойки · Антикрыло перекрывает обзор'
              }
            }
          ],
          note: {
            en: 'Rear-view camera and parking sensors are essential to protect the low front splitter and 19" rims.',
            de: 'Rückfahrkamera und Parksensoren helfen enorm beim Schutz von Frontlippe und 19-Zoll-Felgen.',
            ru: 'Камера заднего вида и парктроники очень выручают при парковке и берегут губу с дисками.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2012 Focus Mk3)' },
            { k: 'airbagsCount', v: { en: '6 Airbags', de: '6 Airbags', ru: '6 подушек' } }
          ],
          note: {
            en: 'Solid Focus Mk3 safety cell with 5-star crash protection.',
            de: 'Solide Focus-Mk3-Sicherheitszelle mit 5-Sterne-Crashschutz.',
            ru: 'Крепкий силовой каркас Focus Mk3 с 5-звёздочной защитой.'
          }
        },
        safetyTech: {
          specs: [
            {
              k: 'activeAssists',
              v: {
                en: '✓ Torque-Vectoring ESP · ✓ Optional Active City Stop',
                de: '✓ Sport-ESP (abschaltbar) · ✓ City-Notbremsassistent opt.',
                ru: '✓ Спортивная ESP · ✓ Опц. автоторможение Active City Stop'
              }
            }
          ],
          note: {
            en: 'Features Normal, Sport, Track, and Drift modes; ESC can be fully disabled.',
            de: 'Bietet Normal-, Sport-, Rennstrecken- und Drift-Modus; ESP komplett abschaltbar.',
            ru: 'Есть режимы Normal, Sport, Track и Drift; систему стабилизации можно полностью отключить.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [{ k: 'wheelbase', v: '2,648 mm' }],
          note: {
            en: 'Five doors ease entry, though thick Recaro seatbacks trim rear knee clearance.',
            de: 'Fünf Türen erleichtern den Einstieg, doch dicke Recaro-Lehnen kosten Beinfreiheit im Fond.',
            ru: 'Пять дверей упрощают посадку, но массивные спинки Recaro съедают место для коленей сзади.'
          }
        },
        isofixEntry: {
          specs: [
            {
              k: 'isofixAccess',
              v: {
                en: '✓ 2× ISOFIX · 5-Door Practicality',
                de: '✓ 2× ISOFIX · Praktischer 5-Türer',
                ru: '✓ 2× ISOFIX · Удобный 5-дверный доступ'
              }
            }
          ],
          note: {
            en: 'Two rear ISOFIX anchors make weekend family duties possible despite the rally-car hardware.',
            de: 'Zwei ISOFIX-Bügel machen ihn trotz Rallye-Technik familientauglich.',
            ru: 'Два крепления ISOFIX позволяют использовать машину как семейный хот-хэтч.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '260 L / 1,045 L' }],
          note: {
            en: 'Rear differential hardware raises the boot floor noticeably, leaving a shallow 260 L luggage bay.',
            de: 'Das Hinterachs-Differenzial hebt den Ladeboden an — es bleiben nur flache 260 L Kofferraum.',
            ru: 'Задний дифференциал заметно поднял пол багажника, оставив скромные 260 л.'
          }
        },
        seatUtility: {
          specs: [
            {
              k: 'foldingMech',
              v: {
                en: '60/40 Split-Fold Rear Bench · No Spare Wheel',
                de: '60/40 umklappbare Rückbank · Kein Reserverad',
                ru: 'Спинка 60/40 · Без запаски'
              }
            }
          ],
          note: {
            en: 'Folding rear seats expands cargo to 1,045 L for track tyres or weekend luggage.',
            de: 'Umgeklappt wächst der Stauraum auf 1.045 L für Trackday-Räder oder Wochenendgepäck.',
            ru: 'При сложенных сиденьях объём растёт до 1 045 л — поместится комплект колёс.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '405 kg' },
            {
              k: 'roofLoad',
              v: {
                en: '✕ 0 kg (Not Approved for Roof Rack)',
                de: '✕ 0 kg (Keine Dachlast-Freigabe)',
                ru: '✕ 0 кг (багажник на крышу запрещён)'
              }
            }
          ],
          note: {
            en: 'No factory roof-rack or tow-bar homologation due to rear wing aerodynamics and center exhaust.',
            de: 'Keine Freigabe für Dachlast oder Anhängerkupplung wegen Heckflügel und Abgasanlage.',
            ru: 'Завод не разрешает установку багажника на крышу и фаркопа из-за аэродинамики и выхлопа.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: {
        sprint0100: '@sprintDynamic',
        topSpeed: '@vmaxDynamic'
      },
      midRangeTorquePassing: {
        peakTorque: '@torqueDynamic',
        passingPunch: '@passingDynamic'
      },
      handlingAgility: {
        chassisFeel: {
          specs: [{ k: 'kerbWeight', v: '1,524 kg' }],
          note: {
            en: 'Heavy 1,524 kg kerb weight is masked by aggressive front bite and torque-vectoring rear axle.',
            de: 'Das hohe Leergewicht von 1.524 kg kaschiert die aktive Allrad-Kraftverteilung in Kurven verblüffend gut.',
            ru: 'Массу 1 524 кг удачно маскирует острый перед и активное распределение тяги сзади.'
          }
        },
        tractionDiff: {
          specs: [
            {
              k: 'tractionSystem',
              v: {
                en: 'GKN Twinster AWD (+ Quaife Front LSD on 2018 Editions)',
                de: 'GKN Twinster AWD (+ Quaife-Frontsperre bei 2018er Edition)',
                ru: 'Полный привод GKN Twinster (+ передний самоблок Quaife в версиях 2018)'
              }
            }
          ],
          note: {
            en: 'Launches hard in all weather and rotates eagerly under throttle on corner exit.',
            de: 'Brutaler Grip bei Nässe und beeindruckendes Eindrehen unter Last am Kurvenausgang.',
            ru: 'Отличный зацеп в любую погоду и азартное ввинчивание в поворот под газом.'
          }
        }
      },
      brakingPerformance: {
        braking1000: '@brakingDistDynamic',
        brakeSetup: {
          specs: [
            {
              k: 'discHardware',
              v: {
                en: '350 mm Ventilated Front + 4-Piston Brembo Calipers · 302 mm Rear',
                de: '350 mm innenbelüftet vorn + 4-Kolben-Brembo · 302 mm hinten',
                ru: '350 мм вентилируемые спереди + 4-поршн. Brembo · 302 мм сзади'
              }
            }
          ],
          note: {
            en: 'Strong initial bite from 350 mm Brembos; dedicated brake cooling deflectors help road stamina.',
            de: 'Kraftvoller Biss dank 350-mm-Brembo-Anlage und serienmäßigen Bremsluft-Leitblechen.',
            ru: 'Мощное замедление благодаря 350-мм тормозам Brembo и щиткам обдува.'
          }
        }
      },
      efficiencyFuel: {
        realWorldFuel: '@fuelDynamic',
        tankRange: '@tankDynamic'
      },
      taxInsuranceNorm: {
        euroNorm: '@euroDynamic',
        taxInsurance: '@taxInsDynamic'
      },
      maintenanceRepairCosts: {
        timingDrive: '@timingDynamic',
        serviceWear: '@serviceDynamic'
      },
      depreciationResale: {
        valueRetention: '@retentionDynamic',
        resaleDemand: '@demandDynamic'
      }
    },

    sharedBuyerFit: {
      cards: {
        rsAllWeatherGrip: {
          en: 'You want 350 HP all-weather traction: AWD with active torque vectoring launches cleanly on wet or winter roads.',
          de: 'Du willst 350 PS bei jedem Wetter: Der aktive Allradantrieb bringt die Kraft auch bei Regen und Schnee souverän auf die Straße.',
          ru: 'Тебе нужна тяга 350 л.с. в любую погоду: Полный привод с векторизацией уверенно стартует даже на мокром покрытии.'
        },
        rsAnalogEngagement: {
          en: 'You crave pure manual involvement: Crisp 6-speed stick, Brembo brakes, and playful Drift mode make every B-road special.',
          de: 'Du liebst echtes Schaltgetriebe-Feeling: 6-Gang-Box, Brembo-Bremsen und Drift-Modus machen jede Landstraße zum Erlebnis.',
          ru: 'Ты ценишь механический драйв: 6-ст. МКПП, тормоза Brembo и режим Drift превращают каждую поездку в событие.'
        },
        rsCollectorFloor: {
          en: 'You want strong resale protection: The final-generation AWD manual Focus RS holds collector demand well.',
          de: 'Du legst Wert auf starken Werterhalt: Als letzter Allrad-Handschalter-RS bleibt die Nachfrage unter Sammlern hoch.',
          ru: 'Тебе важна высокая ликвидность: Последний полноприводный Focus RS на механике стабильно ценится коллекционерами.'
        },
        rsStrictRecallRisk: {
          en: 'You expect bulletproof engine durability: Open-deck block limits and unverified 2016–2017 head gaskets demand careful vetting.',
          de: 'Du erwartest problemlose Langzeit-Haltbarkeit: Das Open-Deck-Kurbelgehäuse und frühe Zylinderkopfdichtungen erfordern genaue Prüfung.',
          ru: 'Ты ждёшь бескомпромиссного ресурса мотора: Блок Open-Deck и история прокладки ГБЦ на ранних авто требуют строгой проверки.'
        },
        rsFirmRideBoot: {
          en: 'You need soft family comfort and cargo space: Harsh dampers, ~73 dB road noise, and a shallow 260 L boot limit touring.',
          de: 'Du brauchst sanften Familienkomfort und Platz: Hartes Fahrwerk, 73 dB Pegel und nur 260 L Kofferraum schränken die Reise ein.',
          ru: 'Тебе нужен мягкий семейный комфорт и большой багажник: Жёсткая подвеска, шум и багажник 260 л ограничивают практичность.'
        },
        rsHighRunningCosts: {
          en: 'You want low everyday running bills: 10–12 L/100km thirst, 19" tyres, 350 mm Brembos, and driveline fluids add up quickly.',
          de: 'Du suchst günstige Alltagskosten: 10–12 L/100km Verbrauch, 19"-Reifen, Brembo-Teile und Allrad-Ölwechsel kosten spürbar mehr.',
          ru: 'Ты хочешь недорогую эксплуатацию: Расход 10–12 л/100 км, шины 19", тормоза Brembo и сервис AWD обходятся дорого.'
        }
      }
    },
    buyerFitGroups: {
      'awd-hot-hatch': {
        summary: {
          en: 'Charismatic 350 HP AWD manual rally icon with thrilling cornering agility, offset by a stiff ride, small boot, and strict engine-vetting needs.',
          de: 'Charismatischer 350-PS-Allrad-Handschalter mit begeisternder Kurvendynamik, aber hartem Fahrwerk, kleinem Kofferraum und hohem Prüfbedarf beim Motor.',
          ru: 'Харизматичный полноприводный хот-хэтч 350 л.с. на механике с яркой рулёжкой, но жёстким шасси, малым багажником и строгими требованиями к состоянию мотора.'
        },
        ideal: ['rsAllWeatherGrip', 'rsAnalogEngagement', 'rsCollectorFloor'],
        skip: ['rsStrictRecallRisk', 'rsFirmRideBoot', 'rsHighRunningCosts']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized Focus Mk3 Shell — Watch Splitter & Underbody Scrapes',
          strengths: [
            'Good factory galvanization resists structural body rust across European winters.',
            'Widened front fenders and reinforced chassis braces feel solid over time.'
          ],
          watchouts: [
            'Low front splitter, undertray felt shields, and rear subframe edges suffer from speed bumps and winter salt.',
            'Check 19" forged rims for kerb rash and inner-barrel cracks from stiff suspension impacts.'
          ],
          beforeYouBuy: [
            'Inspect front bumper lower lip and underbody aero tray for cracks or missing fasteners.',
            'Check rear wheel arches and subframe bolts for winter corrosion.',
            'Verify even panel gaps and check for resprayed front wings or bonnet stone-chip repairs.'
          ]
        },
        de: {
          headline: 'Verzinkte Focus-Basis — Frontlippe & Unterboden prüfen',
          strengths: [
            'Solide Werksverzinkung schützt die Karosserie zuverlässig vor Rost.',
            'Verbreiterte Kotflügel und steife Karosseriestruktur bleiben verwindungsfest.'
          ],
          watchouts: [
            'Tiefer Frontspoiler, Unterboden-Verkleidung und Hinterachsträger leiden unter Bodenwellen und Streusalz.',
            '19-Zoll-Schmiedefelgen auf Bordsteinschäden und Höhenschläge kontrollieren.'
          ],
          beforeYouBuy: [
            'Frontspoilerlippe und Unterboden-Verkleidung auf Risse und fehlende Clips prüfen.',
            'Hintere Radläufe und Achsträger-Schrauben auf Winterkorrosion kontrollieren.',
            'Spaltmaße rundum prüfen und nachlackierte Kotflügel oder Hauben-Steinschläge checken.'
          ]
        },
        ru: {
          headline: 'Оцинкованный кузов Focus Mk3 — проверяйте губу и днище',
          strengths: [
            'Заводская оцинковка хорошо защищает силовую структуру кузова от коррозии.',
            'Расширенные крылья и усиления кузова сохраняют жёсткость со временем.'
          ],
          watchouts: [
            'Низкая передняя губа, войлочные щитки днища и подрамник страдают от лежачих полицейских и реагентов.',
            'Проверьте кованые диски R19 на трещины внутреннего обода после жёстких ударов.'
          ],
          beforeYouBuy: [
            'Осмотрите нижнюю губу бампера и защиту днища на трещины и сорванный крепёж.',
            'Проверьте задние арки и болты подрамника на следы зимней коррозии.',
            'Сверьте зазоры кузова и проверьте капот и крылья толщиномером.'
          ]
        }
      }
    },
    dossierGroups: {
      'rs-chassis': ['buildQualityRust']
    },

    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: {
          en: 'MMT6 · 6-Speed Synchronized Manual',
          de: 'MMT6 · 6-Gang-Schaltgetriebe',
          ru: 'MMT6 · 6-ст. Механика'
        },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      }
    },

    engines: [
      {
        id: '2.3-ecoboost-rs',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: 'awd-hot-hatch',
        dossierGroup: 'rs-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 350,
        drivetrain: 'AWD',
        engineBadge: '2.3L EcoBoost • 350 HP',
        engineSubLabel: {
          en: '2.3L EcoBoost Turbo (02/2016–04/2018) • 6-MT • 440 Nm',
          de: '2.3L EcoBoost Turbo (02/2016–04/2018) • 6-Gang • 440 Nm',
          ru: '2.3L EcoBoost Турбо (02/2016–04/2018) • 6-МКПП • 440 Н·м'
        },
        originalMsrp: { en: '€40,675 New', de: '40.675 € Neu', ru: '€40 675 новый' },
        estUsedPrice: '€29,900',
        perkLabel: {
          en: 'Active Torque-Vectoring AWD • 350 mm Brembo • 4.7s 0–100',
          de: 'Aktiver Allrad (Torque Vectoring) • 350-mm-Brembo • 4,7s 0–100',
          ru: 'Активный AWD (Torque Vectoring) • Brembo 350 мм • 4,7с 0–100'
        },
        remarkablePositives: {
          en: [
            '4.7s 0–100 km/h with launch control',
            'Active torque-vectoring AWD rotates on throttle',
            '350 mm Brembo 4-piston front brakes',
            'Crisp MMT6 6-speed manual gearbox',
            'Five doors and two ISOFIX anchors',
            'Strong collector demand keeps values high'
          ],
          de: [
            '4,7 s auf 100 mit Launch Control',
            'Aktiver Allrad (Torque Vectoring) lenkt mit',
            '350-mm-Brembo-4-Kolben-Bremsanlage vorn',
            'Knackiges MMT6-6-Gang-Schaltgetriebe',
            'Fünf Türen und zwei ISOFIX-Plätze',
            'Hohe Sammler-Nachfrage sichert Restwert'
          ],
          ru: [
            'Разгон 4,7 с до 100 с лаунч-контролем',
            'Активный AWD с векторизацией ввинчивает в поворот',
            'Передние 4-поршневые тормоза Brembo 350 мм',
            'Чёткая 6-ступенчатая механика MMT6',
            'Пятидверный кузов и два крепления ISOFIX',
            'Высокий спрос энтузиастов держит цену'
          ]
        },
        notableNegatives: {
          en: [
            '2016–2017 head gasket recall & block limits',
            'Active rear AWD diff overheats on track laps',
            'Harsh suspension and ~73 dB road noise',
            'Shallow 260 L boot and zero towing',
            '10–12 L/100km thirst and high insurance',
            '11.6 m wide turning circle in cities'
          ],
          de: [
            'Kopfdichtungs-Rückruf 2016–2017 & Block-Limit',
            'Hinterachs-Allrad überhitzt auf der Rennstrecke',
            'Hartes Sportfahrwerk und ~73 dB Abrollgeräusch',
            'Flacher 260-L-Kofferraum ohne Anhängelast',
            '10–12 L/100km Verbrauch und teure Versicherung',
            'Großer 11,6-m-Wendekreis in engen Städten'
          ],
          ru: [
            'Отзыв по прокладке ГБЦ 2016–2017 и слабый блок',
            'Задний дифференциал AWD перегревается на треке',
            'Жёсткая подвеска и шум в салоне ~73 дБ',
            'Мелкий багажник 260 л и запрет на фаркоп',
            'Расход 10–12 л/100 км и дорогая страховка',
            'Широкий радиус разворота 11,6 м в городе'
          ]
        },
        specOverrides: {
          engineName: {
            en: '2.3L EcoBoost I4 Turbo',
            de: '2.3L Reihenvierzylinder EcoBoost Turbo',
            ru: '2.3L R4 EcoBoost Турбо'
          },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '0 kg',
          sprint0100: '4.7 s',
          topSpeed: '266 km/h',
          peakTorque: '440 Nm (470 Nm Overboost)',
          passingPunch: {
            en: 'Explosive Mid-Range Pull',
            de: 'Brutaler Durchzug aus der Mitte',
            ru: 'Мощнейшая тяга в середине'
          },
          realWorldFuel: '9.8–11.8 L/100km',
          tankRange: '51 L (~470 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 5.6,
            badges: {
              en: ['Timing Chain', 'Open-Deck Block'],
              de: ['Steuerkette', 'Open-Deck-Block'],
              ru: ['Цепь ГРМ', 'Блок Open-Deck']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '2.3L Inline-4 EcoBoost Direct-Injection Turbo',
                      de: '2.3L Reihenvierzylinder EcoBoost Turbo',
                      ru: '2.3L рядный 4-цил. EcoBoost Турбо'
                    }
                  },
                  { k: 'displacement', v: '2,261 cc' },
                  {
                    k: 'output',
                    v: {
                      en: '257 kW (350 HP) @ 6,000 rpm',
                      de: '257 kW (350 PS) @ 6.000/min',
                      ru: '257 кВт (350 л.с.) @ 6000 об/мин'
                    }
                  }
                ],
                note: {
                  en: 'High-boost open-deck aluminum block; early 2016–06/2017 units suffered factory wrong-spec head gaskets requiring recall replacement.',
                  de: 'Hochaufgeladener Open-Deck-Alublock; frühe 2016–06/2017-Modelle erhielten ab Werk falsche Kopfdichtungen (Rückruf-Prüfung Pflicht).',
                  ru: 'Высоконагруженный алюминиевый блок Open-Deck; ранние авто 2016–06/2017 имели брак прокладки ГБЦ с завода (требуется проверка отзыва).'
                }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Thrilling 2.3L Turbo — Strict Head Gasket Recall & Open-Deck Caution',
                strengths: [
                  'Twin-scroll BorgWarner turbo builds strong boost rapidly with broad torque.',
                  'Timing chain and forged crankshaft handle factory output reliably once recall-corrected.',
                  'Large front-mount intercooler and stable factory cooling for fast road use.'
                ],
                watchouts: [
                  '2016–mid-2017 cars left the factory with the wrong Mustang head gasket, causing coolant intrusion and white exhaust smoke.',
                  'Open-deck cylinder liners flex under aggressive tuning or prolonged high boost (>410 HP) and risk cracked blocks.'
                ],
                beforeYouBuy: [
                  'Verify documented head gasket recall completion via Ford dealer records and check for the brass rivet on the left front corner of the gasket.',
                  'Start the engine dead cold after sitting overnight and watch for uneven idle, misfires, or sweet-smelling white smoke.',
                  'Check coolant expansion tank level and underside of the oil cap for milky emulsion, and verify stock ECU history.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–40,000 km / 1–3 yrs',
                    action: '5W-50 full-synthetic oil every 8–10k km & spark plug check',
                    cost: '€220–€320',
                    ifIgnored: 'Low-speed pre-ignition & fouled plugs',
                    damageCost: '€1,500–€4,500'
                  },
                  {
                    tier: 'orange',
                    km: '40,000–80,000 km / 3–5 yrs',
                    action: 'GKN RDU & PTU driveline oil flush + coolant pressure test',
                    cost: '€280–€420',
                    ifIgnored: 'AWD clutch chatter or undetected coolant weep',
                    damageCost: '€2,400–€4,800'
                  },
                  {
                    tier: 'red',
                    km: '80,000–120,000 km / 5–7 yrs',
                    action: 'Intake valve walnut blasting & head gasket integrity check',
                    cost: '€480–€750',
                    ifIgnored: 'Carbon misfires or cylinder-wall scoring',
                    damageCost: '€4,500–€8,000'
                  },
                  {
                    tier: 'orange',
                    km: '120,000–160,000 km / 7–10 yrs',
                    action: 'Dual-mass flywheel, clutch kit & concentric slave cylinder',
                    cost: '€1,350–€1,950',
                    ifIgnored: 'Slipping clutch or hydraulic release failure',
                    damageCost: '€2,300+'
                  },
                  {
                    tier: 'orange',
                    km: '160,000–200,000 km / 10–13 yrs',
                    action: 'Adaptive dampers, front wishbones & turbo boost pipe seals',
                    cost: '€1,100–€1,700',
                    ifIgnored: 'Boost leaks & worn damper rebound',
                    damageCost: '€2,200+'
                  },
                  {
                    tier: 'red',
                    km: '200,000–250,000+ km / 13–16 yrs',
                    action: 'Timing chain guides, turbocharger core & RDU clutch pack inspection',
                    cost: '€1,800–€3,200',
                    ifIgnored: 'Chain slack or rear drive unit failure',
                    damageCost: '€4,500–€7,500'
                  }
                ]
              },
              de: {
                headline: 'Starker 2,3L Turbo — Kopfdichtungs-Rückruf & Open-Deck-Risiko beachten',
                strengths: [
                  'Twin-Scroll-Lader baut früh Ladedruck auf und liefert breites Drehmoment.',
                  'Steuerkette und geschmiedete Kurbelwelle sind im Serientrimm mit korrigierter Dichtung standfest.',
                  'Großer Front-Ladeluftkühler und stabile Serien-Kühlung im Straßenbetrieb.'
                ],
                watchouts: [
                  'Baujahre 2016 bis Mitte 2017 erhielten ab Werk die falsche Zylinderkopfdichtung — Gefahr von Kühlwasserverlust und Motorschaden.',
                  'Offenes Open-Deck-Kurbelgehäuse neigt bei starkem Tuning (>410 PS) oder Dauer-Vollgas zu Stegrissen.'
                ],
                beforeYouBuy: [
                  'Durchgeführte Rückruf-Aktion zur Zylinderkopfdichtung per Ford-Beleg prüfen und auf die sichtbare Messingniete vorn links an der Dichtung achten.',
                  'Motor nach Standzeit absolut kalt starten und auf unrunden Leerlauf, Aussetzer oder weißen Rauch achten.',
                  'Kühlmittelstand sowie Öleinfülldeckel auf Emulsion prüfen und Serien-Softwarestand bestätigen lassen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–40.000 km / 1–3 J.',
                    action: '5W-50-Vollsynthetiköl alle 8–10 Tkm & Zündkerzen prüfen',
                    cost: '220–320 €',
                    ifIgnored: 'Vorentflammung (LSPI) & Zündaussetzer',
                    damageCost: '1.500–4.500 €'
                  },
                  {
                    tier: 'orange',
                    km: '40.000–80.000 km / 3–5 J.',
                    action: 'Ölwechsel in PTU-Winkelgetriebe & GKN-Hinterachse + Drucktest',
                    cost: '280–420 €',
                    ifIgnored: 'Allrad-Rubbeln oder unbemerkter Kühlmittelverlust',
                    damageCost: '2.400–4.800 €'
                  },
                  {
                    tier: 'red',
                    km: '80.000–120.000 km / 5–7 J.',
                    action: 'Einlassventile strahlen (Walnuss) & Kopfdichtung prüfen',
                    cost: '480–750 €',
                    ifIgnored: 'Verkokung oder Laufbahn-Schäden',
                    damageCost: '4.500–8.000 €'
                  },
                  {
                    tier: 'orange',
                    km: '120.000–160.000 km / 7–10 J.',
                    action: 'Zweimassenschwungrad, Kupplung & Zentralausrücker erneuern',
                    cost: '1.350–1.950 €',
                    ifIgnored: 'Kupplungsrutschen oder Ausfall der Hydraulik',
                    damageCost: '2.300 €+'
                  },
                  {
                    tier: 'orange',
                    km: '160.000–200.000 km / 10–13 J.',
                    action: 'Adaptivdämpfer, Querlenker & Ladeluft-Schlauchschellen',
                    cost: '1.100–1.700 €',
                    ifIgnored: 'Ladedruckverlust & schwammiges Fahrverhalten',
                    damageCost: '2.200 €+'
                  },
                  {
                    tier: 'red',
                    km: '200.000–250.000+ km / 13–16 J.',
                    action: 'Steuerkette, Turbolader-Laufspiel & RDU-Kupplungen prüfen',
                    cost: '1.800–3.200 €',
                    ifIgnored: 'Kettenspiel oder Ausfall des Hinterachs-Antriebs',
                    damageCost: '4.500–7.500 €'
                  }
                ]
              },
              ru: {
                headline: 'Яркий 2.3 Турбо — строгая проверка отзыва ГБЦ и блока Open-Deck',
                strengths: [
                  'Турбина Twin-Scroll рано выходит на буст и даёт мощную полку момента.',
                  'Цепной привод ГРМ и кованый коленвал надёжны в стоке после замены прокладки.',
                  'Крупный фронтальный интеркулер и стабильное заводское охлаждение для дорожной езды.'
                ],
                watchouts: [
                  'Машины 2016 – середины 2017 года с завода получили неверную прокладку ГБЦ — риск попадания антифриза в цилиндры.',
                  'Открытый блок Open-Deck не любит агрессивный тюнинг (>410 л.с.) и долгую нагрузку на треке.'
                ],
                beforeYouBuy: [
                  'Убедитесь по базе дилера в замене прокладки ГБЦ и проверьте наличие латунной заклёпки на переднем левом углу прокладки.',
                  'Запустите полностью остывший мотор и проследите за ровностью холостых и отсутствием белого дыма.',
                  'Проверьте уровень антифриза, крышку масла на эмульсию и отсутствие следов агрессивного чипа.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–40 тыс. км / 1–3 г.',
                    action: 'Синтетика 5W-50 каждые 8–10 тыс. км и контроль свечей',
                    cost: '€220–320',
                    ifIgnored: 'Детонация LSPI и пропуски зажигания',
                    damageCost: '€1 500–4 500'
                  },
                  {
                    tier: 'orange',
                    km: '40–80 тыс. км / 3–5 лет',
                    action: 'Замена масла в раздатке PTU и заднем редукторе GKN RDU',
                    cost: '€280–420',
                    ifIgnored: 'Рывки полного привода или скрытая течь антифриза',
                    damageCost: '€2 400–4 800'
                  },
                  {
                    tier: 'red',
                    km: '80–120 тыс. км / 5–7 лет',
                    action: 'Чистка впускных клапанов орехом и опрессовка системы охлаждения',
                    cost: '€480–750',
                    ifIgnored: 'Нагар на клапанах или повреждение гильз',
                    damageCost: '€4 500–8 000'
                  },
                  {
                    tier: 'orange',
                    km: '120–160 тыс. км / 7–10 лет',
                    action: 'Замена сцепления, двухмассового маховика и выжимного',
                    cost: '€1 350–1 950',
                    ifIgnored: 'Пробуксовка сцепления или течь цилиндра',
                    damageCost: '€2 300+'
                  },
                  {
                    tier: 'orange',
                    km: '160–200 тыс. км / 10–13 лет',
                    action: 'Адаптивные амортизаторы, рычаги и патрубки наддува',
                    cost: '€1 100–1 700',
                    ifIgnored: 'Утечки наддува и раскачка кузова',
                    damageCost: '€2 200+'
                  },
                  {
                    tier: 'red',
                    km: '200–250+ тыс. км / 13–16 лет',
                    action: 'Ревизия цепи ГРМ, картриджа турбины и муфт RDU',
                    cost: '€1 800–3 200',
                    ifIgnored: 'Растяжение цепи или отказ задней оси',
                    damageCost: '€4 500–7 500'
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 6.7,
            badges: {
              en: ['Crisp 6-MT', 'RDU Heat Risk'],
              de: ['Präzise 6-Gang', 'RDU-Hitze-Risiko'],
              ru: ['Чёткая 6-МКПП', 'Греется RDU']
            }
          },
          buildQualityRust: {
            score: 6.9,
            badges: {
              en: ['Galvanized Shell', 'Low Splitter'],
              de: ['Verzinkt', 'Tiefe Frontlippe'],
              ru: ['Оцинковка', 'Низкая губа']
            }
          },
          electronicsReliability: {
            score: 7.1,
            badges: {
              en: ['Solid SYNC 3', 'RDU Sensors'],
              de: ['Solides SYNC 3', 'RDU-Sensorik'],
              ru: ['Надёжный SYNC 3', 'Датчики RDU']
            }
          },
          rideNoiseComfort: {
            score: 4.5,
            badges: {
              en: ['Very Stiff Ride', '~73 dB Noise'],
              de: ['Sehr hart', '~73 dB Lautstärke'],
              ru: ['Очень жёсткий', 'Шум ~73 дБ']
            }
          },
          interiorQualityFeatures: {
            score: 6.5,
            badges: {
              en: ['Recaro Seats', 'Basic Plastics'],
              de: ['Recaro-Sitze', 'Einfaches Hartplastik'],
              ru: ['Кресла Recaro', 'Простой пластик']
            }
          },
          visibilityManeuverability: {
            score: 5.8,
            badges: {
              en: ['11.6m Turning', 'Thick Pillars'],
              de: ['11,6m Wendekreis', 'Breite Säulen'],
              ru: ['Разворот 11,6м', 'Широкие стойки']
            }
          },
          safetyProtection: {
            score: 7.8,
            badges: {
              en: ['5★ Euro NCAP', 'AWD Stability'],
              de: ['5★ Euro NCAP', 'Allrad-Stabilität'],
              ru: ['5★ Euro NCAP', 'Стабильный AWD']
            }
          },
          passengerSpaceErgonomics: {
            score: 6.2,
            badges: {
              en: ['5-Door Access', 'Tight Rear Knees'],
              de: ['5-Türer', 'Knappe Kniefreiheit'],
              ru: ['5 дверей', 'Тесно в коленях']
            }
          },
          interiorBootSpace: {
            score: 5.2,
            badges: {
              en: ['260L Shallow Boot', 'Raised Floor'],
              de: ['260L Kofferraum', 'Hoher Ladeboden'],
              ru: ['Багажник 260 л', 'Высокий пол']
            }
          },
          payloadTowing: {
            score: 2.3,
            badges: {
              en: ['0 kg Towing', '405 kg Payload'],
              de: ['0 kg Zuglast', '405 kg Zuladung'],
              ru: ['Прицеп 0 кг', 'Нагрузка 405 кг']
            }
          },
          accelerationOvertaking: {
            score: 10.0,
            badges: {
              en: ['4.7s 0–100 km/h', '266 km/h Vmax'],
              de: ['4,7s 0–100 km/h', '266 km/h Vmax'],
              ru: ['4,7с 0–100 км/ч', '266 км/ч макс.']
            }
          },
          midRangeTorquePassing: {
            score: 9.3,
            badges: {
              en: ['470 Nm Overboost', 'Fast Spool'],
              de: ['470 Nm Overboost', 'Schneller Ladedruck'],
              ru: ['470 Н·м Overboost', 'Ранний буст']
            }
          },
          handlingAgility: {
            score: 9.2,
            badges: {
              en: ['Torque-Vectoring AWD', 'Drift Mode'],
              de: ['Aktiver Allrad', 'Drift-Modus'],
              ru: ['Активный AWD', 'Режим Drift']
            }
          },
          brakingPerformance: {
            score: 9.4,
            badges: {
              en: ['350mm Brembo', '~34.0m 100–0'],
              de: ['350mm Brembo', '~34,0m 100–0'],
              ru: ['350мм Brembo', '~34,0м 100–0']
            }
          },
          efficiencyFuel: {
            score: 2.8,
            badges: {
              en: ['9.8–11.8 L/100km', '51 L · ~470 km'],
              de: ['9,8–11,8 L/100km', '51 L · ~470 km'],
              ru: ['9,8–11,8 л/100 км', '51 л · ~470 км']
            }
          },
          taxInsuranceNorm: {
            score: 4.5,
            badges: {
              en: ['Euro 6 · 350 HP', 'High Insurance'],
              de: ['Euro 6 · 350 PS', 'Hohe Einstufung'],
              ru: ['Euro 6 · 350 л.с.', 'Дорогая страховка']
            }
          },
          maintenanceRepairCosts: {
            score: 5.3,
            badges: {
              en: ['5W-50 & RDU Fluids', '350mm Brembo'],
              de: ['5W-50 & Allrad-Öle', '350mm Brembo'],
              ru: ['Масла 5W-50 и RDU', 'Brembo 350 мм']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '40,000–50,000 km', de: '40.000–50.000 km', ru: '40–50 тыс. км' },
                  action: {
                    en: 'PTU transfer case & GKN Twinster RDU driveline fluid change',
                    de: 'Ölwechsel in PTU-Winkelgetriebe & GKN-Twinster-Hinterachse',
                    ru: 'Замена масла в раздатке PTU и заднем редукторе GKN RDU'
                  },
                  cost: '€240–€360'
                },
                {
                  when: { en: '30,000–45,000 km', de: '30.000–45.000 km', ru: '30–45 тыс. км' },
                  action: {
                    en: 'Iridium spark plugs & high-temp brake fluid flush',
                    de: 'Iridium-Zündkerzen & Bremsflüssigkeitswechsel',
                    ru: 'Иридиевые свечи зажигания и замена тормозной жидкости'
                  },
                  cost: '€210–€310'
                }
              ],
              critical: [
                {
                  when: { en: '2016–06/2017 builds', de: 'Baujahr 2016–06/2017', ru: 'Выпуск 2016–06/2017' },
                  action: {
                    en: 'Verify / replace factory wrong-spec cylinder head gasket',
                    de: 'Fehlerhafte Werks-Zylinderkopfdichtung prüfen / ersetzen',
                    ru: 'Проверка / замена ошибочной заводской прокладки ГБЦ'
                  },
                  cost: '€1,600–€2,400',
                  risk: {
                    en: 'Coolant leak into cylinders and hydrolock / scored liners',
                    de: 'Kühlmitteleintritt in Brennraum und kapitaler Motorschaden',
                    ru: 'Попадание антифриза в цилиндры и капремонт мотора'
                  },
                  damage: '€5,500–€8,500'
                },
                {
                  when: { en: 'Track / hard launches', de: 'Trackdays / harte Starts', ru: 'Трек / частые старты' },
                  action: {
                    en: 'GKN RDU clutch-pack wear, PTU seal leak & DMF clutch kit',
                    de: 'GKN-RDU-Lamellenverschleiß, PTU-Simmerring & ZMS-Kupplung',
                    ru: 'Износ муфт GKN RDU, сальник PTU и сцепление с маховиком'
                  },
                  cost: '€1,400–€2,800',
                  risk: {
                    en: 'AWD disabled warning or slipping clutch under full boost',
                    de: 'Ausfall des Allradantriebs oder rutschende Kupplung',
                    ru: 'Отключение полного привода или пробуксовка сцепления'
                  },
                  damage: '€3,500–€5,200'
                }
              ]
            }
          },
          depreciationResale: {
            score: 9.3,
            badges: {
              en: ['Collector Halo', 'Strong Resale Floor'],
              de: ['Sammler-Status', 'Sehr wertstabil'],
              ru: ['Культовый статус', 'Высокая ликвидность']
            }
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
      en: 'The 2016–2018 Ford Focus RS (Mk3) is one of the most **thrilling AWD hot hatches** ever built, pairing a **350 HP 2.3L turbo**, crisp 6-speed manual, and active torque-vectoring AWD rear axle. It delivers **4.7s 0–100 km/h pace** and genuine throttle-adjustable agility in all weather.\n\nIn everyday use, **punishing suspension**, ~73 dB road noise, a shallow **260 L boot**, and 10–12 L/100km fuel thirst demand real compromises. Above all, verify **head gasket recall completion** on 2016–06/2017 builds and full 5W-50/driveline service history before buying.',
      de: 'Der Ford Focus RS (Mk3, 2016–2018) zählt zu den **spektakulärsten Allrad-Kompaktsportlern** seiner Ära — mit **350 PS**, knackiger 6-Gang-Handschaltung und aktiver Allrad-Hinterachse (Torque Vectoring). Er sprintet in **4,7 s auf 100 km/h** und lenkt unter Last begeisternd mit.\n\nIm Alltag fordern das **sehr harte Sportfahrwerk**, ~73 dB Geräuschpegel, der flache **260-L-Kofferraum** und 10–12 L/100km Verbrauch spürbare Kompromisse. Vor dem Kauf sind der **Nachweis zum Kopfdichtungs-Rückruf** (2016–06/2017) sowie lückenlose 5W-50- und Allrad-Ölwechsel Pflicht.',
      ru: 'Ford Focus RS (Mk3, 2016–2018) — один из самых **ярких полноприводных хот-хэтчей** с мотором **2.3 Турбо (350 л.с.)**, 6-ст. механикой и активным полным приводом (Torque Vectoring). Разгон до 100 км/ч занимает **4,7 с**, а шасси позволяет эффектно ехать в заносе.\n\nВ повседневной езде придётся мириться с **очень жёсткой подвеской**, шумом ~73 дБ, мелким **багажником 260 л** и расходом 10–12 л/100 км. Перед покупкой обязательно проверьте **отзыв по прокладке ГБЦ** на машинах 2016–06/2017 и историю замены масел 5W-50 и AWD.'
    },
    engineCosts: {
      '2.3-ecoboost-rs': { group: 'petrol-turbo', avgFuelL100: 10.8, fuelPrice: 1.82, tax: 268, ins: 1240, service: 620 }
    },
    groups: {
      'petrol-turbo': {
        stats: {
          en: [
            { source: 'Ford FSA 17B32', value: 'Head Gasket Recall', note: 'Early 2016–06/2017 builds must show verified Type-C gasket fix.' },
            { source: 'TÜV / Owner Data', value: 'Firm Chassis · High Wear', note: '19" tyres, Brembo brakes, and RDU fluids drive upkeep above Golf R.' },
            { source: 'Market Index', value: 'Collector Halo', note: 'Final AWD manual Focus RS holds high residual floor across Europe.' }
          ],
          de: [
            { source: 'Ford-Rückruf 17B32', value: 'Kopfdichtungs-Check', note: 'Baujahre 2016–06/2017 brauchen belegten Tausch auf die C-Dichtung.' },
            { source: 'TÜV / Halterdaten', value: 'Hoher Verschleiß', note: '19"-Reifen, Brembo-Teile & Allrad-Öle treiben die Unterhaltskosten.' },
            { source: 'Markt-Index', value: 'Sammler-Status', note: 'Als letzter Allrad-Handschalter-RS sehr wertstabil in Europa.' }
          ],
          ru: [
            { source: 'Отзыв Ford 17B32', value: 'Проверка ГБЦ', note: 'Авто 2016–06/2017 обязаны иметь заменённую прокладку ГБЦ.' },
            { source: 'TÜV / Владельцы', value: 'Дорогие расходники', note: 'Шины R19, Brembo и масла AWD делают содержание дороже Golf R.' },
            { source: 'Индекс рынка', value: 'Культовый статус', note: 'Последний полноприводный RS на механике отлично держит цену.' }
          ]
        },
        extendedChecks: {
          en: [
            'Confirm head gasket recall documentation and check the left-front gasket corner brass rivet.',
            'Inspect PTU transfer case seam for oil weeping and test AWD engagement in Sport/Track mode.',
            'Check front 350 mm Brembo rotor lip wear and verify stock ECU software or Mountune FPM375 papers.'
          ],
          de: [
            'Rückruf-Beleg zur Zylinderkopfdichtung prüfen und Messingniete vorn links kontrollieren.',
            'PTU-Winkelgetriebe auf Ölnebel prüfen und Allrad-Zuschaltung im Sport-/Rennstrecken-Modus testen.',
            '350-mm-Brembo-Scheiben auf Verschleißmaß messen und Serien-Software oder Mountune-Papiere prüfen.'
          ],
          ru: [
            'Проверьте документы по отзыву ГБЦ и наличие латунной заклёпки на переднем левом углу прокладки.',
            'Осмотрите раздатку PTU на подтёки масла и проверьте работу полного привода в режиме Sport/Track.',
            'Замерьте выработку 350-мм дисков Brembo и проверьте стоковую прошивку или пакет Mountune.'
          ]
        },
        savingsNote: {
          en: 'Avoid unverified 2016–2017 cars missing head gasket recall proof; a clean late-2017 or 2018 car saves major engine risk.',
          de: 'Meide 2016/2017er Exemplare ohne Kopfdichtungs-Nachweis — ein sauberer Spät-2017er oder 2018er minimiert teure Motorschäden.',
          ru: 'Избегайте ранних машин 2016–2017 без подтверждённой замены прокладки ГБЦ — поздние версии снижают риски.'
        },
        market: {
          supplyDemand: {
            en: 'Limited 2016–2018 European production keeps clean, unmodified examples in steady collector demand.',
            de: 'Begrenzte Bauzeit 2016–2018 sorgt für stabile Nachfrage nach unverbastelten Exemplaren.',
            ru: 'Ограниченный тираж 2016–2018 гг. поддерживает высокий спрос на стоковые ухоженные авто.'
          },
          sweetSpot: {
            en: 'Late 2017–2018 post-recall Focus RS with Recaro CS seats, SYNC 3 & <70,000 km (€28,500–€33,500).',
            de: 'Spät-2017 bis 2018er RS (ab Werk korrigiert) mit Recaro-CS, SYNC 3 & unter 70 Tkm (28.500–33.500 €).',
            ru: 'Конец 2017–2018 г.в. (с обновлённой ГБЦ), ковши Recaro CS, SYNC 3 и пробег до 70 тыс. км (€28 500–33 500).'
          },
          outlook3to5yr: {
            en: 'Very strong floor (~€25,500–€29,000 in 3–5 yrs) as ICE AWD manual hatches disappear.',
            de: 'Sehr hoher Restwert (ca. 25.500–29.000 € in 3–5 Jahren), da Allrad-Handschalter aussterben.',
            ru: 'Высокая остаточная стоимость (€25 500–29 000 через 3–5 лет) на фоне исчезновения таких моделей.'
          }
        },
        watchoutExtra: {
          en: [
            'Listen for rear differential whine or binding during tight low-speed parking turns.',
            'Check Recaro seat bolster wear and verify SYNC 3 navigation updates on 2017+ models.'
          ],
          de: [
            'Beim engen Rangieren auf Geräusche oder Verspannungen der Hinterachse achten.',
            'Wangen der Recaro-Sitze auf Abrieb prüfen und bei 2017+ auf SYNC 3 achten.'
          ],
          ru: [
            'При медленных разворотах прислушайтесь к гулу или закусыванию заднего редуктора.',
            'Оцените износ боковин кресел Recaro и наличие мультимедиа SYNC 3 на авто от 2017 года.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: {
        en: 'Used-market price gaps reflect comparable mileage and condition',
        de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand',
        ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии'
      },
      faceliftTitle: { en: '2017–2018 Production Updates', de: '2017–2018 Modellpflege', ru: 'Обновления 2017–2018 гг.' },
      faceliftKicker: { en: 'Updates', de: 'Modellpflege', ru: 'Обновления' },
      trims: [
        {
          id: 'rs-base',
          tierClass: 'tier-3',
          tier: { en: 'Entry RS', de: 'Basis-RS', ru: 'Базовый RS' },
          name: { en: 'Focus RS', de: 'Focus RS', ru: 'Focus RS' },
          delta: { en: '-€1,500 – €2,200', de: '-1.500 – 2.200 €', ru: '-€1 500 – €2 200' },
          isSweetSpot: false,
          summary: {
            en: 'Standard Recaro Sportster seats, 19" 20-spoke alloys, bi-xenon & AWD.',
            de: 'Serien-Recaro-Sportsitze, 19"-Vielspeichenfelgen, Bi-Xenon & Allrad.',
            ru: 'Стандартные кресла Recaro, диски 19", биксенон и полный привод.'
          },
          highlights: {
            en: ['350 HP AWD + Drift Mode', '350 mm Brembo Brakes', 'Standard Recaro Seats'],
            de: ['350 PS Allrad + Drift-Modus', '350-mm-Brembo-Bremse', 'Recaro-Sportsitze'],
            ru: ['350 л.с. AWD + режим Drift', 'Тормоза Brembo 350 мм', 'Кресла Recaro']
          }
        },
        {
          id: 'rs-performance',
          tierClass: 'tier-6',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'RS Performance / Recaro CS', de: 'RS Performance / Recaro CS', ru: 'RS Performance / Recaro CS' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: {
            en: 'Adds forged 19" matte-black rims, Recaro CS shell seats, camera & Winter Pack.',
            de: 'Mit geschmiedeten 19"-Felgen, Recaro-CS-Schalen, Kamera & Winter-Paket.',
            ru: 'Добавляет кованые диски R19, ковши Recaro CS, камеру и зимний пакет.'
          },
          highlights: {
            en: ['Forged 19" RS Wheels', 'Recaro CS Shell Seats', 'Rear Camera & Cruise'],
            de: ['Geschmiedete 19"-Felgen', 'Recaro-CS-Schalensitze', 'Kamera & Tempomat'],
            ru: ['Кованые диски R19', 'Ковши Recaro CS', 'Камера и круиз']
          }
        },
        {
          id: 'rs-edition',
          tierClass: 'tier-9',
          tier: { en: 'Limited Edition', de: 'Sondermodell', ru: 'Лимитированная' },
          name: { en: 'Blue & Black / Red Edition (2018)', de: 'Blue & Black / Red Edition (2018)', ru: 'Blue & Black / Red Edition (2018)' },
          delta: { en: '+€4,500 – €7,000', de: '+4.500 – 7.000 €', ru: '+€4 500 – €7 000' },
          isSweetSpot: false,
          summary: {
            en: '2018 run-out with Quaife mechanical front LSD, matte-black roof/wing & forged rims.',
            de: '2018er Abschiedsmodell mit Quaife-Frontsperre, schwarzem Dach/Flügel & Schmiedefelgen.',
            ru: 'Финальная серия 2018 года с передним самоблоком Quaife, чёрной крышей и ковкой.'
          },
          highlights: {
            en: ['Quaife Mechanical Front LSD', 'Matte-Black Roof & Wing', 'Carbon Trim & Blue Brembos'],
            de: ['Mechanische Quaife-Sperre', 'Dach & Flügel Mattschwarz', 'Carbon-Dekor & blaue Brembo'],
            ru: ['Передний самоблок Quaife', 'Чёрная крыша и крыло', 'Карбон и синие Brembo']
          }
        }
      ],
      matrix: [
        { feature: { en: 'Active Torque-Vectoring AWD & 350 mm Brembos', de: 'Aktiver Allrad (Torque Vectoring) & 350-mm-Brembo', ru: 'Активный AWD (Torque Vectoring) и Brembo 350 мм' }, vals: ['std', 'std', 'std'] },
        { feature: { en: '19" Forged Matte-Black Wheels', de: '19"-Schmiedefelgen Mattschwarz', ru: 'Кованые диски 19" Matte Black' }, vals: ['opt', 'std', 'std'] },
        { feature: { en: 'Recaro CS Shell Bucket Seats', de: 'Recaro-CS-Schalensitze', ru: 'Ковши Recaro CS' }, vals: ['opt', 'std', 'std'] },
        { feature: { en: 'Rear Camera & Cruise Control', de: 'Rückfahrkamera & Tempomat', ru: 'Камера и круиз-контроль' }, vals: ['opt', 'std', 'std'] },
        { feature: { en: 'Heated Steering Wheel & Windscreen', de: 'Lenkrad- & Frontscheibenheizung', ru: 'Подогрев руля и лобового' }, vals: ['opt', 'std', 'std'] },
        { feature: { en: 'Quaife Mechanical Front LSD', de: 'Mechanische Quaife-Frontsperre', ru: 'Передний самоблок Quaife LSD' }, vals: ['no', 'no', 'std'] }
      ],
      interiorNotes: {
        en: ['Analog boost, oil temp, and oil pressure gauge pod sits atop the dashboard above SYNC infotainment.'],
        de: ['Zusatzanzeigen für Ladedruck, Öltemperatur und Öldruck thronen mittig über dem SYNC-Display.'],
        ru: ['Козырёк с аналоговыми приборами наддува, температуры и давления масла расположен над экраном SYNC.']
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Short-throw 6-speed shifter with blue stitching and deep Recaro side bolsters.',
          de: 'Kurz übersetzter 6-Gang-Schalthebel mit blauen Nähten und haltstarken Recaro-Wangen.',
          ru: 'Короткоходный 6-ст. рычаг с синей прострочкой и цепкая боковая поддержка Recaro.'
        }
      },
      faceliftUpgrades: {
        en: ['Late-2016+ switched to SYNC 3 (CarPlay/Android Auto); 07/2017+ received revised cylinder head gasket from factory and slightly softer damper calibration.'],
        de: ['Ab Ende 2016 kam SYNC 3 (CarPlay/Android Auto); ab 07/2017 verbaute Ford ab Werk die korrigierte Kopfdichtung sowie minimal feinere Dämpfer.'],
        ru: ['С конца 2016 года появилась SYNC 3 (CarPlay/Android Auto); с 07/2017 с завода ставили обновлённую прокладку ГБЦ и чуть мягче настроили стойки.']
      }
    }
  }
});
