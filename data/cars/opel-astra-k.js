// AutoDuel Vehicle Dossier — Opel Astra K Sports Tourer (2015–2021, Slot #39)
registerAutoDuelVehicle({
  roster: {
    id: 'opel-astra-k',
    number: '39',
    carType: 'sedan',
    gridOrder: 39,
    gridLabel: 'Opel Astra K Sports Tourer',
    yearMake: '2015-2021 OPEL',
    shortTitle: 'ASTRA K ST',
    fullName: '2015-2021 Opel Astra K Sports Tourer',
    rarityClass: 'rarity-common',
    rarityLabel: { en: 'ALL-ROUNDER', de: 'ALLROUNDER', ru: 'УНИВЕРСАЛ' },
    drivetrain: 'FWD',
    image: 'assets/opel-astra-k.webp',
    defaultEngineId: '1.4-turbo-150',
    productionSite: {
      country: 'UK',
      en: 'United Kingdom (Ellesmere Port)',
      de: 'Großbritannien (Ellesmere Port)',
      ru: 'Великобритания (Элсмир-Порт)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspTorsion',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: {
        en: 'Balanced Everyday Comfort',
        de: 'Ausgewogener Alltagskomfort',
        ru: 'Сбалансированная подвеска'
      },
      highwayNoise: {
        en: '~68 dB · Quiet Estate Cabin',
        de: '~68 dB · Ruhiger Kombi-Innenraum',
        ru: '~68 дБ · Тихий салон универсала'
      },
      cabinMaterials: {
        en: 'Soft-Touch Dash · Optional AGR Seats',
        de: 'Soft-Touch-Cockpit · Optionale AGR-Sitze',
        ru: 'Мягкий пластик · Опция сидений AGR'
      },
      controls: '@physButtons',
      turningCircle: '11.05 m',
      visibility: {
        en: 'Clear Front · Long Rear Estate Pillars',
        de: 'Gute Frontsicht · Lange Kombi-C/D-Säule',
        ru: 'Хороший обзор вперёд · Длинные задние стойки'
      },
      euroNcap: '★★★★★ (2015)',
      safetyTech: {
        en: '✓ ESP · ✓ 6 Airbags · Opt. IntelliLux LED',
        de: '✓ ESP · ✓ 6 Airbags · Opt. IntelliLux-LED',
        ru: '✓ ESP · ✓ 6 подушек · Опция IntelliLux LED'
      },
      rearRoom: {
        en: 'Generous Legroom · Good Headroom',
        de: 'Großzügige Beinfreiheit · Gute Kopffreiheit',
        ru: 'Просторно в ногах · Хороший запас над головой'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Wide Rear Doors',
        de: '✓ 2× ISOFIX · Weiter Einstieg',
        ru: '✓ 2× ISOFIX · Широкий проём'
      },
      bootVolume: '540 L / 1,630 L',
      seatUtility: {
        en: '60/40 Split (Opt. 40/20/40 FlexFold)',
        de: '60/40 geteilt (Opt. 40/20/40 FlexFold)',
        ru: 'Спинка 60/40 (опция 40/20/40 FlexFold)'
      },
      payloadRoof: '545 kg · 75 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: {
        en: 'Light, Agile & Predictable',
        de: 'Leichtfüßig, Agil & Berechenbar',
        ru: 'Лёгкое, манёвренное и предсказуемое'
      },
      tractionDiff: {
        en: 'FWD · Electronic Traction',
        de: 'FWD · Traktionskontrolle',
        ru: 'FWD · Электронная антипробуксовка'
      },
      braking1000: '~35.8 m',
      brakeSetup: '@discs4',
      valueRetention: '@retMod',
      resaleDemand: '@demSteady'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            {
              k: 'architecture',
              v: {
                en: 'GM / Opel M22 6-Speed Synchronized Manual',
                de: 'GM / Opel M22 6-Gang-Schaltgetriebe',
                ru: '6-ст. синхрон. МКПП GM / Opel M22'
              }
            },
            {
              k: 'gearsStages',
              v: {
                en: '6 Forward + Reverse',
                de: '6 Vorwärtsgänge + Rückwärtsgang',
                ru: '6 вперёд + задняя'
              }
            },
            {
              k: 'fluidService',
              v: {
                en: '75W-85 Gear Oil (~100,000–120,000 km)',
                de: '75W-85 Getriebeöl (~100.000–120.000 km)',
                ru: 'Масло 75W-85 (~100–120 тыс. км)'
              }
            }
          ],
          note: {
            en: 'Light-shifting compact manual; listen for bearing whine in 5th and 6th on high-mileage M32-equipped cars.',
            de: 'Leichtgängiges Schaltgetriebe; bei M32-Versionen auf Laufgeräusche im 5. und 6. Gang achten.',
            ru: 'Лёгкая коробка; на версиях с МКПП M32 прислушивайтесь к гулу подшипников на 5–6 передачах.'
          }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: {
        rustProtection: '@rustGalvanized12y',
        suspensionWear: '@suspTorsionBeam'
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
                en: 'McPherson Front / Torsion Beam Rear (Opt. Watt’s Link)',
                de: 'McPherson vorn / Verbundlenker hinten (Opt. Watt-Gestänge)',
                ru: 'McPherson спереди / полузависимая балка (опц. механизм Уатта)'
              }
            },
            {
              k: 'seatSupport',
              v: {
                en: 'Optional AGR Certified Ergonomic Front Seats',
                de: 'Optionale AGR-zertifizierte Ergonomiesitze',
                ru: 'Опциональные ортопедические сиденья AGR'
              }
            }
          ],
          note: {
            en: 'Noticeably lighter chassis than Astra J; optional AGR seats make long motorway journeys standout for the class.',
            de: 'Deutlich leichter als der Astra J; optionale AGR-Sitze bieten Langstreckenkomfort über Klassenniveau.',
            ru: 'Заметно легче Astra J; опциональные сиденья AGR обеспечивают отличный комфорт на дальняк.'
          }
        },
        highwayNoise: {
          specs: [
            {
              k: 'cabinNoise130',
              v: {
                en: '~68 dB(A) at 130 km/h',
                de: '~68 dB(A) bei 130 km/h',
                ru: '~68 дБ(А) при 130 км/ч'
              }
            }
          ],
          note: {
            en: 'Well-insulated cabin at motorway cruise; estate load area transmits modest tyre roar on coarse asphalt.',
            de: 'Gut gedämmt auf der Autobahn; auf rauem Asphalt dringen leichte Abrollgeräusche aus dem Heck.',
            ru: 'Хорошая шумоизоляция на трассе; на грубом асфальте слышен умеренный гул шин сзади.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            {
              k: 'dashTrim',
              v: {
                en: 'Soft-Touch Upper Dash · Piano-Black Centre Console',
                de: 'Soft-Touch-Armaturenbrett · Klavierlack-Mittelkonsole',
                ru: 'Мягкий верх панели · Глянцевая центральная консоль'
              }
            },
            {
              k: 'buildFit',
              v: {
                en: 'Clean Panel Gaps · Scratch-Prone Gloss Trim',
                de: 'Saubere Spaltmaße · Kratzempfindlicher Klavierlack',
                ru: 'Ровные зазоры · Маркий глянцевый пластик'
              }
            }
          ],
          note: {
            en: 'Major ergonomic upgrade over Astra J with far fewer buttons and standard Apple CarPlay / Android Auto.',
            de: 'Großer Ergonomie-Sprung gegenüber Astra J mit aufgeräumter Bedienung und Apple CarPlay / Android Auto.',
            ru: 'Большой шаг вперёд по эргономике относительно Astra J с удобным интерфейсом и CarPlay/Android Auto.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '11.05 m' },
            { k: 'bodyDimensions', v: '4,702 × 1,809 mm' }
          ],
          note: {
            en: 'Long 4.70 m estate body needs rear parking sensors or camera for tight multi-storey garages.',
            de: 'Langer 4,70-m-Kombi — Parksensoren oder Rückfahrkamera sind in engen Parkhäusern Gold wert.',
            ru: 'Длинный кузов 4,70 м — парктроники или камера сильно облегчают парковку в городе.'
          }
        },
        visibility: {
          specs: [
            {
              k: 'sightlines',
              v: {
                en: 'Good Front View · Sloping Estate Rear Screen',
                de: 'Gute Sicht vorn · Schräge Kombi-Heckscheibe',
                ru: 'Хороший обзор вперёд · Скошенное заднее стекло'
              }
            }
          ],
          note: {
            en: 'Swept window line reduces rear-quarter glass area slightly; verify rear camera clarity in damp weather.',
            de: 'Ansteigende Fensterlinie schränkt die Sicht nach schräg hinten leicht ein; Kamera hilft beim Rangieren.',
            ru: 'Восходящая линия окон немного сужает обзор назад-вбок; камера очень помогает при манёврах.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2015)' },
            {
              k: 'ncapBreakdown',
              v: {
                en: '86% Adult / 84% Child',
                de: '86% Erwachsene / 84% Kinder',
                ru: '86% взрослые / 84% дети'
              }
            },
            {
              k: 'airbagsCount',
              v: { en: '6 Airbags', de: '6 Airbags', ru: '6 подушек' }
            }
          ],
          note: {
            en: 'Strong 5-star crash structure; optional IntelliLux Matrix LED headlights remain a segment highlight.',
            de: 'Stabile 5-Sterne-Struktur; optionale IntelliLux-Matrix-LED-Scheinwerfer sind Klassen-Benchmark.',
            ru: 'Крепкий 5-звёздочный кузов; опциональные матричные фары IntelliLux LED — одни из лучших в классе.'
          }
        },
        safetyTech: {
          specs: [
            {
              k: 'activeAssists',
              v: {
                en: '✓ ESP · Opt. Front Camera AEB & Lane Keep',
                de: '✓ ESP · Opt. Frontkamera mit Notbrems & Spurhalter',
                ru: '✓ ESP · Опц. камера AEB и удержание в полосе'
              }
            }
          ],
          note: {
            en: 'Check front windshield camera area for stone chips and recalibration proof after glass replacement.',
            de: 'Nach Frontscheibentausch Kalibrierungsnachweis der Assistenzkamera prüfen.',
            ru: 'После замены лобового стекла проверьте наличие калибровки фронтальной камеры.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,662 mm' },
            {
              k: 'rearLegHead',
              v: {
                en: 'Generous Adult Knee & Headroom',
                de: 'Sehr gute Bein- & Kopffreiheit im Fond',
                ru: 'Отличный запас места для ног и головы сзади'
              }
            }
          ],
          note: {
            en: 'Sports Tourer roof line gives taller rear passengers extra headroom over the hatchback.',
            de: 'Die flache Dachlinie des Sports Tourer bietet im Fond deutlich mehr Kopffreiheit als der 5-Türer.',
            ru: 'Универсал даёт более высокий запас над головой сзади, чем хэтчбек.'
          }
        },
        isofixEntry: {
          specs: [
            {
              k: 'isofixAccess',
              v: {
                en: '✓ 2× ISOFIX · Wide Rear Opening',
                de: '✓ 2× ISOFIX · Große Türöffnung',
                ru: '✓ 2× ISOFIX · Широкий дверной проём'
              }
            }
          ],
          note: {
            en: 'Rear-facing child seats fit comfortably without pushing front seats too far forward.',
            de: 'Reboarder-Kindersitze passen gut, ohne die Vordersitze weit nach vorn schieben zu müssen.',
            ru: 'Детские кресла против хода помещаются без сильного сдвига передних сидений.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '540 L / 1,630 L' }],
          note: {
            en: 'Flat, long luggage bay with optional hands-free electric tailgate and remote seat-release levers.',
            de: 'Ebener, tiefer Kofferraum mit optionaler sensorgesteuerter Heckklappe und Fernentriegelung.',
            ru: 'Ровный глубокий багажник с опцией электропривода крышки и дистанционным складыванием спинки.'
          }
        },
        seatUtility: {
          specs: [
            {
              k: 'foldingMech',
              v: {
                en: '60/40 Split (Opt. 40/20/40 FlexFold)',
                de: '60/40 geteilt (Opt. 40/20/40 FlexFold)',
                ru: 'Спинка 60/40 (опция 40/20/40 FlexFold)'
              }
            }
          ],
          note: {
            en: 'Look for the optional 40/20/40 FlexFold bench if you regularly carry skis or long parcels.',
            de: 'Wer oft Ski oder lange Gegenstände lädt, sollte nach der optionalen 40/20/40-Rückbank suchen.',
            ru: 'Если часто возите лыжи или длинномеры, ищите опциональную спинку 40/20/40 FlexFold.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '545 kg' },
            { k: 'roofLoad', v: '75 kg' }
          ],
          note: {
            en: 'Healthy family payload reserve with roof-rail compatibility across Sports Tourer trims.',
            de: 'Gute Zuladungsreserve für Familie und Dachbox auf der Kombi-Dachreling.',
            ru: 'Хороший запас грузоподъёмности для семьи и багажника на рейлингах крыши.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [
            { k: 'kerbWeight', v: '1,270–1,430 kg' },
            {
              k: 'handlingChar',
              v: {
                en: 'Up to 190 kg lighter than Astra J — nimble turn-in',
                de: 'Bis zu 190 kg leichter als Astra J — handliches Einlenken',
                ru: 'До 190 кг легче Astra J — лёгкая и точная рулёжка'
              }
            }
          ],
          note: {
            en: 'Weight-saving architecture transformed handling compared to the heavy predecessor.',
            de: 'Der konsequente Leichtbau sorgt für spürbar agileres Fahrverhalten als beim Vorgänger.',
            ru: 'Облегчённая платформа заметно улучшила манёвренность относительно тяжёлого предшественника.'
          }
        },
        tractionDiff: '@tractionFwdOpen'
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: '@brakeSetupDiscs4' },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        akValueEstate: {
          en: 'You want maximum estate space per euro: 540–1,630 L boot, light handling, and strong used-market pricing beat pricier rivals.',
          de: 'Du willst maximalen Kombi-Nutzen fürs Geld: 540–1.630 L Kofferraum, gutes Fahrwerk und faire Gebrauchtpreise.',
          ru: 'Ты хочешь максимум универсала за свои деньги: багажник 540–1 630 л и выгодная цена на вторичке.'
        },
        akAgrComfort: {
          en: 'You value long-distance seating comfort: Optional AGR front seats and IntelliLux Matrix LEDs feel a class above.',
          de: 'Du schätzt echten Langstreckenkomfort: Optionale AGR-Sitze und IntelliLux-Matrix-LED sind Klassen-Spitze.',
          ru: 'Тебе важен комфорт в дальних поездках: сиденья AGR и матричные фары IntelliLux ощущаются классом выше.'
        },
        akLowCostNa: {
          en: 'You want the simplest Astra K engine: Port-injected 1.4 NA skips turbochargers, particulate filters, and DMF headaches.',
          de: 'Du willst den simpelsten Astra-K-Motor: Der 1.4-Sauger verzichtet auf Turbo, Partikelfilter und ZMS.',
          ru: 'Тебе нужен самый простой мотор Astra K: атмосферник 1.4 без турбины, фильтра и сложного маховика.'
        },
        akSluggishBase: {
          en: 'You carry four adults or haul luggage regularly: 100 hp feels strained in the 4.70 m estate on motorway inclines.',
          de: 'Du fährst oft voll beladen oder Autobahn: 100 PS wirken im 4,70-m-Kombi an Steigungen zäh.',
          ru: 'Ты часто ездишь с полной загрузкой по трассе: 100 л.с. в универсале ощущаются тяжело на обгонах.'
        },
        akBalancedTurbo: {
          en: 'You mix city commuting with weekend motorway trips: Punchy mid-range torque keeps the estate relaxed and economical.',
          de: 'Du fährst Stadt und Autobahn gemischt: Kräftiges Drehmoment hält den Kombi souverän und sparsam.',
          ru: 'Ты сочетаешь город и трассу: уверенная тяга на средних оборотах делает езду лёгкой и экономичной.'
        },
        akLspiCheck: {
          en: 'You refuse strict oil-spec discipline: Early 1.4T DI engines need Dexos1 Gen2 oil to avoid LSPI piston damage.',
          de: 'Du willst nicht auf exakte Ölspezifikation achten: Frühe 1.4T-Direkteinspritzer brauchen zwingend Dexos1 Gen2.',
          ru: 'Ты не хочешь следить за допуском масла: ранние 1.4T требуют строго Dexos1 Gen2 против LSPI.'
        },
        akStrongTourer: {
          en: 'You want genuine fast-estate pace: 200 hp and Watt’s link rear axle deliver effortless overtaking without losing practicality.',
          de: 'Du willst einen souveränen Reise-Kombi: 200 PS und Watt-Gestänge verbinden Tempo mit Alltagsnutzen.',
          ru: 'Тебе нужен по-настоящему бодрый универсал: 200 л.с. и механизм Уатта дают запас тяги без потери практичности.'
        },
        akHigherRunning: {
          en: 'You prioritize the lowest possible fuel and insurance bills: Higher turbo power lifts fuel burn and running costs.',
          de: 'Du suchst maximale Sparsamkeit: Mehr Leistung erhöht Verbrauch sowie Steuer & Versicherung spürbar.',
          ru: 'Ты ищешь минимальные расходы: высокая мощность увеличивает расход топлива и стоимость страховки.'
        },
        akChainRearWarning: {
          en: 'You want cheap timing-chain repairs: Rear-mounted chain on 1.6 CDTI / 1.5D requires gearbox removal if tensioners rattle.',
          de: 'Du fürchtest teure Kettenreparaturen: Die getriebeseitige Steuerkette erfordert beim Wechsel hohen Arbeitsaufwand.',
          ru: 'Ты боишься дорогой замены цепи: заднее расположение цепи требует снятия КПП при износе натяжителя.'
        },
        akWetBeltWatch: {
          en: 'You ignore strict oil intervals: Facelift 1.2T uses an oil-bathed timing belt sensitive to wrong oil or overdue changes.',
          de: 'Du überziehst Ölwechsel-Intervalle: Der Facelift-1.2T nutzt einen Ölbad-Zahnriemen mit strikter Öldisziplin.',
          ru: 'Ты пропускаешь сроки замены масла: рестайлинговый 1.2T оснащён ремнём ГРМ в масляной ванне.'
        },
        akCvtSmooth: {
          en: 'You sit in heavy stop-and-go traffic daily: The smooth Facelift 1.4T CVT glides calmly without dual-clutch judder.',
          de: 'Du stehst oft im Stadtstau: Das stufenlose CVT des Facelift-1.4T fährt geschmeidig ohne Ruckeln.',
          ru: 'Ты часто стоишь в пробках: плавный вариатор CVT на рестайлинговом 1.4T избавляет от рывков робота.'
        },
        akCvtFeel: {
          en: 'You enjoy crisp manual shifts and rev-matching: CVT rubber-band response trades sporty feel for urban smoothness.',
          de: 'Du liebst sportliche Gangwechsel: Die CVT-Charakteristik tauscht Dynamik gegen entspanntes Gleiten.',
          ru: 'Ты любишь жёсткую связь с мотором: характер вариатора CVT рассчитан на комфорт, а не на азарт.'
        },
        akLongEstate: {
          en: 'You dislike parking longer estates: At 4,702 mm, tight inner-city spaces demand sensors or a reversing camera.',
          de: 'Du magst keine langen Kombis beim Parken: 4,70 m Länge erfordern in der Stadt Parksensoren oder Kamera.',
          ru: 'Тебе неудобно парковать длинный универсал: при длине 4,70 м в тесном городе нужны датчики или камера.'
        },
        akLowResale: {
          en: 'You expect top-tier German resale values: Astra K loses slightly more value than Golf or Octavia, helping buyers more than first owners.',
          de: 'Du erwartest maximalen Restwert: Der Astra K verliert etwas mehr als Golf/Octavia — ideal für Gebrauchtkäufer.',
          ru: 'Ты ждёшь максимальную ликвидность при перепродаже: Astra K дешевеет чуть быстрее Golf и Octavia.'
        },
        akThreeCylVibe: {
          en: 'You insist on silky 4-cylinder refinement: The 3-cylinder hums slightly more at idle and under hard acceleration.',
          de: 'Du erwartest samtige Vierzylinder-Ruhe: Der Dreizylinder klingt beim Beschleunigen spürbar kerniger.',
          ru: 'Тебе важна идеальная тишина 4 цилиндров: 3-цилиндровый мотор чуть громче и заметнее вибрирует при разгоне.'
        },
        akBiTurboHeat: {
          en: 'You want low-complexity diesel ownership: Twin-turbo plumbing and rear timing chain raise long-term repair exposure.',
          de: 'Du willst simple Diesel-Technik: Biturbo-Aufladung und hintere Kette steigern das Reparaturrisiko im Alter.',
          ru: 'Тебе нужен максимально простой дизель: двойной наддув и задняя цепь повышают риск дорогих ремонтов.'
        }
      }
    },

    buyerFitGroups: {
      'petrol-na': {
        summary: {
          en: 'Simple, affordable everyday estate best suited to flat urban commuting and modest annual mileage.',
          de: 'Schlichter, günstiger Alltags-Kombi für Stadtverkehr, Kurzstrecke und geringe Jahreskilometer.',
          ru: 'Простой и доступный универсал для спокойной городской езды и небольших годовых пробегов.'
        },
        ideal: ['akValueEstate', 'akLowCostNa', 'globalSimpleNoTurbo', 'globalPetrolCityZones'],
        skip: ['akSluggishBase', 'akLongEstate', 'akLowResale']
      },
      'petrol-pre-fl-turbo': {
        summary: {
          en: 'Light, punchy pre-facelift turbo petrols balancing everyday efficiency with strong family practicality.',
          de: 'Leichte, durchzugsstarke Vor-Facelift-Turbobenziner mit gutem Verhältnis aus Verbrauch und Platz.',
          ru: 'Лёгкие и тяговитые дорестайлинговые турбобензины с отличным балансом расхода и вместительности.'
        },
        ideal: ['akValueEstate', 'akBalancedTurbo', 'akAgrComfort', 'globalPetrolCityZones'],
        skip: ['akLspiCheck', 'akLongEstate', 'akLowResale']
      },
      'petrol-pre-fl-lspi': {
        summary: {
          en: 'Best-selling 1.4 Turbo balancing crisp pace and economy — just verify strict Dexos1 Gen2 oil history.',
          de: 'Bestseller-1.4-Turbo mit starkem Mix aus Tempo und Effizienz — zwingend Dexos1-Gen2-Ölhistorie prüfen.',
          ru: 'Популярный 1.4 Turbo с отличной динамикой и расходом — обязательно проверьте масло Dexos1 Gen2.'
        },
        ideal: ['akValueEstate', 'akBalancedTurbo', 'akAgrComfort', 'globalPetrolCityZones'],
        skip: ['akLspiCheck', 'akLongEstate', 'akLowResale']
      },
      'petrol-perf': {
        summary: {
          en: 'Quick, composed flagship petrol estate with Watt’s link rear stability and crisp overtaking reserves.',
          de: 'Souveräner Top-Benziner mit Watt-Gestänge, hoher Fahrstabilität und kräftigen Überholreserven.',
          ru: 'Быстрый и собранный флагманский бензиновый универсал с механизмом Уатта и отличным запасом тяги.'
        },
        ideal: ['akStrongTourer', 'akAgrComfort', 'akValueEstate'],
        skip: ['akHigherRunning', 'akLongEstate', 'akLowResale']
      },
      'diesel-16-cdti': {
        summary: {
          en: 'Frugal high-mileage diesel estate built for autobahn cruising — budget for rear timing-chain tensioner checks.',
          de: 'Sparsamer Langstrecken-Diesel — beim Kauf unbedingt auf ruhigen Lauf der hinteren Steuerkette achten.',
          ru: 'Экономичный трассовый дизель — при покупке обязательно слушайте заднюю цепь ГРМ на холодную.'
        },
        ideal: ['globalDieselLongRange', 'akValueEstate', 'akAgrComfort'],
        skip: ['globalDieselShortTripRisk', 'akChainRearWarning', 'akLongEstate']
      },
      'diesel-16-biturbo': {
        summary: {
          en: 'Effortless twin-turbo diesel tourer for heavy towing and fast autobahn miles with higher maintenance exposure.',
          de: 'Kraftvoller Biturbo-Reisediesel für Zugbetrieb und hohes Tempo — dafür komplexer in Wartung und Reparatur.',
          ru: 'Тяговитый битурбо-дизель для прицепов и быстрой трассы, но более требовательный к обслуживанию.'
        },
        ideal: ['globalDieselLongRange', 'akStrongTourer', 'akAgrComfort'],
        skip: ['globalDieselShortTripRisk', 'akBiTurboHeat', 'akChainRearWarning']
      },
      'petrol-fl-12t': {
        summary: {
          en: 'Modern Euro 6d Facelift 3-cylinder turbo offering low real-world fuel bills if wet-belt oil care is documented.',
          de: 'Moderner Euro-6d-Facelift-Dreizylinder mit niedrigem Verbrauch bei sauber dokumentierter Ölbad-Riemenpflege.',
          ru: 'Современный рестайлинговый 3-цил. турбо Евро-6d с низким расходом при строгом уходе за ремнём в масле.'
        },
        ideal: ['akValueEstate', 'akBalancedTurbo', 'akAgrComfort', 'globalPetrolCityZones'],
        skip: ['akWetBeltWatch', 'akThreeCylVibe', 'akLongEstate']
      },
      'petrol-fl-14t-cvt': {
        summary: {
          en: 'Ultra-smooth Facelift CVT cruiser ideal for urban traffic and relaxed family motorway trips.',
          de: 'Sehr geschmeidiger Facelift-CVT-Allrounder für Pendlerstau und entspannte Familienfahrten.',
          ru: 'Очень плавный рестайлинговый универсал с вариатором CVT для пробок и спокойных поездок с семьёй.'
        },
        ideal: ['akCvtSmooth', 'akAgrComfort', 'akValueEstate', 'globalPetrolCityZones'],
        skip: ['akCvtFeel', 'akThreeCylVibe', 'akLongEstate']
      },
      'diesel-fl-15d': {
        summary: {
          en: 'Ultra-efficient Euro 6d Facelift diesel with AdBlue and optional 9-speed automatic for serious motorway mileage.',
          de: 'Sehr sparsamer Euro-6d-Facelift-Diesel mit AdBlue und optionaler 9-Gang-Automatik für Vielfahrer.',
          ru: 'Сверхэкономичный рестайлинговый дизель Евро-6d с AdBlue и опцией 9-ст. автомата для больших пробегов.'
        },
        ideal: ['globalDieselLongRange', 'akValueEstate', 'akAgrComfort'],
        skip: ['globalDieselShortTripRisk', 'akThreeCylVibe', 'akChainRearWarning']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Well-Galvanized Astra K Shell — Check Rear Brakes & Front Subframe',
          strengths: [
            'Galvanized steel body avoids the chronic wheel-arch rust issues seen on much older Opels.',
            'Substantial weight reduction keeps suspension bush and damper wear modest.'
          ],
          watchouts: [
            'Inspect rear brake discs for light surface corrosion and front drop links for knocking over speed bumps.',
            'Check tailgate seam and lower door edges on winter salt-exposed estates.'
          ],
          beforeYouBuy: [
            'Inspect sills and rear axle beam underneath with a flashlight for salt blistering.',
            'Look at rear brake disc faces for rust scoring or sticking calipers.',
            'Listen for front anti-roll bar link knocks on cobblestone or uneven roads.'
          ]
        },
        de: {
          headline: 'Gut verzinkte Astra-K-Karosserie — Bremsen & Koppelstangen prüfen',
          strengths: [
            'Verzinkte Karosserie zeigt im Alltag kaum die Rostprobleme früherer Opel-Generationen.',
            'Geringes Fahrzeuggewicht schont Querlenker, Dämpfer und Reifen spürbar.'
          ],
          watchouts: [
            'Hintere Bremsscheiben neigen bei wenig Nutzung zu Tragbild-Rost; Koppelstangen verschleißen moderat.',
            'Heckklappenkante und Türkanten unten bei Winterfahrzeugen kurz kontrollieren.'
          ],
          beforeYouBuy: [
            'Schweller und Hinterachsträger mit Taschenlampe auf Streusalz-Ansatz prüfen.',
            'Hintere Bremsscheiben auf Rostränder oder festsitzende Sättel checken.',
            'Auf Kopfsteinpflaster auf Poltern der vorderen Koppelstangen achten.'
          ]
        },
        ru: {
          headline: 'Хорошая оцинковка Astra K — проверьте задние тормоза и стойки стабилизатора',
          strengths: [
            'Оцинкованный кузов избавлен от хронической коррозии арок старых поколений.',
            'Умеренная масса снижает износ сайлентблоков, амортизаторов и шин.'
          ],
          watchouts: [
            'Задние тормозные диски склонны к коррозии при редкой езде; стойки стабилизатора — расходник.',
            'Осмотрите кромку пятой двери и низы дверей на машинах из зимних регионов.'
          ],
          beforeYouBuy: [
            'Осмотрите пороги и заднюю балку с фонариком на следы реагентов.',
            'Проверьте зеркало задних тормозных дисков на ржавчину и подклинивание суппортов.',
            'Прокатитесь по неровностям и прислушайтесь к стуку стоек стабилизатора.'
          ]
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Solid Core Electronics — Test IntelliLux LED & Infotainment',
          strengths: [
            'Straightforward GM electrical layout keeps starting and charging faults rare.',
            'Physical climate dials remain reliable without touch-panel glitches.'
          ],
          watchouts: [
            'Early IntelliLink 7"/8" screens can occasionally freeze or flicker before software updates.',
            'Optional IntelliLux Matrix LED headlamp units are costly (€1,100–€1,600) if moisture enters.'
          ],
          beforeYouBuy: [
            'Check both headlights closely for condensation or matrix-module error messages.',
            'Pair a phone via USB and confirm the touchscreen responds cleanly without flickering.',
            'Test all four power windows, rear parking sensors, and electric tailgate.'
          ]
        },
        de: {
          headline: 'Solide Grundelektrik — IntelliLux-LED & Display testen',
          strengths: [
            'Übersichtliche Bordelektrik mit geringer Pannenquote bei Anlasser und Lichtmaschine.',
            'Echte Klima-Drehregler arbeiten zuverlässig ohne Touch-Aussetzer.'
          ],
          watchouts: [
            'Frühe IntelliLink-Displays können ohne Software-Update sporadisch flackern oder einfrieren.',
            'Optionale IntelliLux-Matrix-LED-Scheinwerfer sind bei Feuchtigkeit teuer im Austausch (1.100–1.600 €).'
          ],
          beforeYouBuy: [
            'Beide Scheinwerfer auf Kondenswasser und Fehlermeldungen der Matrix-Steuerung prüfen.',
            'Smartphone per Kabel verbinden und Touchscreen auf verzögerungsfreie Reaktion testen.',
            'Alle Fensterheber, Parksensoren und optionale E-Heckklappe durchschalten.'
          ]
        },
        ru: {
          headline: 'Надёжная базовая электрика — проверьте фары IntelliLux и экран',
          strengths: [
            'Понятная архитектура бортовой сети с редкими сбоями по стартеру и генератору.',
            'Физические кнопки климата надёжны и не страдают от сбоев сенсоров.'
          ],
          watchouts: [
            'Ранние экраны IntelliLink без обновления прошивки иногда подмерзают или мерцают.',
            'Опциональные матричные фары IntelliLux LED дороги при попадании влаги (€1 100–1 600).'
          ],
          beforeYouBuy: [
            'Осмотрите обе фары на запотевание и отсутствие ошибок по адаптивному свету.',
            'Подключите смартфон по кабелю и проверьте чёткость работы сенсорного экрана.',
            'Проверьте все стеклоподъёмники, парктроники и электропривод багажника.'
          ]
        }
      }
    },

    dossierGroups: {
      'standard-chassis': ['buildQualityRust', 'electronicsReliability']
    },

    sharedGearboxes: {
      '5-mt-f17': {
        category: 'manual',
        label: { en: '5-Speed Manual', de: '5-Gang-Schaltgetriebe', ru: '5-ст. Механика' },
        shortLabel: { en: '5-MT', de: '5-Gang', ru: '5-МКПП' },
        subLabel: {
          en: 'GM F17 · Single-Clutch Manual',
          de: 'GM F17 · Schaltgetriebe',
          ru: 'GM F17 · Механика'
        },
        specOverrides: { gearbox: '@manual5', clutchDmf: '@singleClutch' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'GM F17 5-Speed Synchronized Manual',
                    de: 'GM F17 5-Gang-Schaltgetriebe',
                    ru: '5-ст. МКПП GM F17'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: '5 Forward + Reverse', de: '5 Vorwärts + Rückwärts', ru: '5 вперёд + задняя' }
                }
              ],
              note: {
                en: 'Simple, low-torque manual well matched to the 1.4 NA engine with cheap clutch kits.',
                de: 'Schlichtes, robustes Schaltgetriebe für den 1.4-Sauger mit günstiger Kupplung.',
                ru: 'Простая надёжная механика для атмосферного 1.4 с недорогим сцеплением.'
              }
            },
            clutchDmf: '@clutchSingle'
          }
        }
      },
      '5-mt-m1x': {
        category: 'manual',
        label: { en: '5-Speed Manual', de: '5-Gang-Schaltgetriebe', ru: '5-ст. Механика' },
        shortLabel: { en: '5-MT', de: '5-Gang', ru: '5-МКПП' },
        subLabel: {
          en: 'GM M1X · Lightweight Manual',
          de: 'GM M1X · Leichtbau-Schaltgetriebe',
          ru: 'GM M1X · Лёгкая механика'
        },
        specOverrides: { gearbox: '@manual5', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'GM M1X 5-Speed Lightweight Manual',
                    de: 'GM M1X 5-Gang-Leichtbaugetriebe',
                    ru: '5-ст. лёгкая МКПП GM M1X'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: '5 Forward + Reverse', de: '5 Vorwärts + Rückwärts', ru: '5 вперёд + задняя' }
                }
              ],
              note: {
                en: 'Light, crisp shift action designed for low-friction small turbo petrol engines.',
                de: 'Leichtgängige, reibungsarme Schaltung speziell für kleine Turbo-Benziner.',
                ru: 'Лёгкая коробка с малым трением для компактных турбобензинов.'
              }
            }
          }
        }
      },
      '5-mta-easytronic': {
        category: 'automatic',
        label: { en: '5-Speed Easytronic 3.0', de: '5-Gang Easytronic 3.0', ru: '5-ст. Easytronic 3.0' },
        shortLabel: { en: '5-MTA', de: 'Easytronic', ru: '5-AMT' },
        subLabel: {
          en: 'Easytronic 3.0 · Automated Manual',
          de: 'Easytronic 3.0 · Automatisiertes Schaltgetriebe',
          ru: 'Easytronic 3.0 · Однодисковый робот'
        },
        specOverrides: {
          gearbox: {
            en: '5-Speed Automated Manual',
            de: '5-Gang Automatisiertes Getriebe',
            ru: '5-ст. Робот (AMT)'
          },
          clutchDmf: '@singleClutch'
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 6.0,
            badges: {
              en: ['Pause on Upshifts', 'Check Actuator'],
              de: ['Schaltpause', 'Aktuator prüfen'],
              ru: ['Паузы при смене', 'Проверка актуатора']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'Opel Easytronic 3.0 Single-Clutch Automated Manual',
                    de: 'Opel Easytronic 3.0 automatisiertes Schaltgetriebe',
                    ru: 'Роботизированная МКПП Opel Easytronic 3.0'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: '5 Automated Forward + Reverse', de: '5 automatisierte Gänge + R', ru: '5 робот. передач + R' }
                }
              ],
              note: {
                en: 'Fuel-efficient automated manual, but noticeable head-nod shifts and clutch-actuator wear in city traffic.',
                de: 'Sparsam, aber spürbare Schaltpausen und Aktuator-Verschleiß im Stop-and-go-Verkehr.',
                ru: 'Экономичная, но с заметными паузами при переключении и износом актуатора в пробках.'
              }
            },
            clutchDmf: '@clutchSingle'
          }
        },
        dossier: {
          en: {
            headline: 'Easytronic 3.0 — Economical Automated Manual, Test City Shifts',
            strengths: ['Delivers manual-like fuel economy without requiring a clutch pedal.'],
            watchouts: ['Clutch actuator hydraulic fluid and brushes wear over time in dense urban use.'],
            beforeYouBuy: ['Drive slowly in stop-and-go traffic and verify smooth hill starts without shudder.']
          },
          de: {
            headline: 'Easytronic 3.0 — Sparsam, aber im Stadtverkehr Probefahren',
            strengths: ['Verbrauch auf Handschalter-Niveau ohne Kupplungspedal.'],
            watchouts: ['Kupplungsaktuator und Hydrauliköl leiden bei häufigem Stop-and-go.'],
            beforeYouBuy: ['Im Stau langsam anrollen und ruckfreies Anfahren am Berg prüfen.']
          },
          ru: {
            headline: 'Easytronic 3.0 — экономичный робот, проверьте плавность в пробке',
            strengths: ['Расход на уровне механики без педали сцепления.'],
            watchouts: ['Актуатор сцепления и его жидкость изнашиваются при частых городских пробках.'],
            beforeYouBuy: ['Проверьте плавность трогания на малой скорости и в горку без рывков.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'Easytronic hydraulic actuator fluid & clutch recalibration', de: 'Easytronic-Hydrauliköl & Kupplung anlernen', ru: 'Замена жидкости актуатора Easytronic и адаптация' },
              cost: '€140–€220'
            }
          ],
          critical: []
        }
      },
      '6-mt-m1x': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: {
          en: 'GM M1X · Lightweight Manual',
          de: 'GM M1X · Leichtbau-Schaltgetriebe',
          ru: 'GM M1X · Лёгкая механика'
        },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'GM M1X 6-Speed Synchronized Manual',
                    de: 'GM M1X 6-Gang-Schaltgetriebe',
                    ru: '6-ст. МКПП GM M1X'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' }
                }
              ],
              note: {
                en: 'Updated low-friction 6-speed used across Facelift 1.2 Turbo engines for quiet cruising.',
                de: 'Überarbeitetes 6-Gang-Getriebe der Facelift-1.2T-Modelle mit ruhigem Autobahnniveau.',
                ru: 'Обновлённая 6-ст. коробка рестайлинговых 1.2T с тихими оборотами на трассе.'
              }
            }
          }
        }
      },
      '6-mt-m22': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: {
          en: 'GM M22 · Synchronized Manual',
          de: 'GM M22 · Schaltgetriebe',
          ru: 'GM M22 · Механика'
        },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      },
      '6-mt-m32': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: {
          en: 'GM M32 · High-Torque Manual',
          de: 'GM M32 · Drehmoment-Schaltgetriebe',
          ru: 'GM M32 · Усиленная механика'
        },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        subStatDeltas: {
          transmissionDriveline: {
            score: 6.9,
            badges: {
              en: ['M32 Bearing Check', 'High-Torque 6-MT'],
              de: ['M32-Lager prüfen', '6-Gang für Drehmoment'],
              ru: ['Проверка подшипн. M32', '6-МКПП под момент']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'GM M32 Gen2 6-Speed Manual',
                    de: 'GM M32 Gen2 6-Gang-Schaltgetriebe',
                    ru: '6-ст. МКПП GM M32 Gen2'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' }
                }
              ],
              note: {
                en: 'Gen2 bearing revision improved durability over Astra J, but still inspect shifter movement and whine in 5th/6th.',
                de: 'Gen2-Überarbeitung deutlich haltbarer als im Astra J, dennoch auf Jaulen im 5./6. Gang prüfen.',
                ru: 'Ревизия Gen2 надёжнее, чем на Astra J, но всё равно слушайте вой на 5–6 передачах.'
              }
            }
          }
        }
      },
      '6-at-6t35': {
        category: 'automatic',
        label: { en: '6-Speed Torque Auto', de: '6-Stufen-Wandlerautomatik', ru: '6-ст. Автомат' },
        shortLabel: { en: '6-AT', de: '6-AT', ru: '6-АКПП' },
        subLabel: {
          en: 'GM 6T35 · Hydraulic Torque Converter',
          de: 'GM 6T35 · Wandlerautomatik',
          ru: 'GM 6T35 · Гидротрансформатор'
        },
        specOverrides: { gearbox: '@auto6', clutchDmf: '@torqueConv' },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.5,
            badges: {
              en: ['Smooth 6-AT', 'ATF Every 60k'],
              de: ['Sanfte 6-AT', 'Öl alle 60 Tkm'],
              ru: ['Плавная 6-АКПП', 'ATF каждые 60 тыс.']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'GM 6T35 6-Speed Torque-Converter Automatic',
                    de: 'GM 6T35 6-Stufen-Wandlerautomatik',
                    ru: '6-ст. гидроавтомат GM 6T35'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' }
                }
              ],
              note: {
                en: 'Smooth everyday torque converter with no dual-clutch shudder; benefits from 60,000 km ATF refreshes.',
                de: 'Komfortable Wandlerautomatik ohne DKG-Ruckeln; Ölwechsel alle 60.000 km verlängert die Lebensdauer.',
                ru: 'Плавный гидроавтомат без рывков робота; замена ATF каждые 60 000 км продлевает ресурс.'
              }
            },
            clutchDmf: '@clutchTorqueConv'
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'Automatic transmission fluid (ATF Dexron VI) refresh', de: 'Automatikgetriebeöl-Wechsel (Dexron VI)', ru: 'Замена жидкости АКПП (Dexron VI)' },
              cost: '€240–€360'
            }
          ],
          critical: []
        }
      },
      '6-at-6t45': {
        category: 'automatic',
        label: { en: '6-Speed Torque Auto', de: '6-Stufen-Wandlerautomatik', ru: '6-ст. Автомат' },
        shortLabel: { en: '6-AT', de: '6-AT', ru: '6-АКПП' },
        subLabel: {
          en: 'GM 6T45 · Hydraulic Torque Converter',
          de: 'GM 6T45 · Wandlerautomatik',
          ru: 'GM 6T45 · Гидротрансформатор'
        },
        specOverrides: { gearbox: '@auto6', clutchDmf: '@torqueConv' },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.6,
            badges: {
              en: ['Robust 6-AT', 'ATF Every 60k'],
              de: ['Robuste 6-AT', 'Öl alle 60 Tkm'],
              ru: ['Крепкая 6-АКПП', 'ATF каждые 60 тыс.']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'GM 6T45 Heavy-Duty 6-Speed Torque Auto',
                    de: 'GM 6T45 verstärkte 6-Stufen-Wandlerautomatik',
                    ru: 'Усиленный 6-ст. гидроавтомат GM 6T45'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' }
                }
              ],
              note: {
                en: 'Higher-torque GM torque converter fitted to 1.6 Turbo and 1.6 CDTI models.',
                de: 'Für höheres Drehmoment verstärkte Wandlerautomatik der 1.6T- und 1.6-CDTI-Modelle.',
                ru: 'Усиленный гидроавтомат для более тяговитых версий 1.6 Turbo и 1.6 CDTI.'
              }
            },
            clutchDmf: '@clutchTorqueConv'
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'Automatic transmission fluid (ATF Dexron VI) refresh', de: 'Automatikgetriebeöl-Wechsel (Dexron VI)', ru: 'Замена жидкости АКПП (Dexron VI)' },
              cost: '€260–€380'
            }
          ],
          critical: []
        }
      },
      'cvt-vt40': {
        category: 'automatic',
        label: { en: 'CVT Automatic', de: 'CVT-Automatik', ru: 'Вариатор CVT' },
        shortLabel: { en: 'CVT', de: 'CVT', ru: 'CVT' },
        subLabel: {
          en: 'GM VT40 · Stepless CVT Automatic',
          de: 'GM VT40 · Stufenlose CVT-Automatik',
          ru: 'GM VT40 · Бесступенчатый вариатор'
        },
        specOverrides: { gearbox: '@cvt', clutchDmf: '@torqueConv' },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.2,
            badges: {
              en: ['Smooth Stepless CVT', 'Fluid Every 60k'],
              de: ['Sanftes CVT', 'Öl alle 60 Tkm'],
              ru: ['Плавный вариатор', 'Масло каждые 60 тыс.']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'GM VT40 Stepless Chain-Drive CVT',
                    de: 'GM VT40 stufenloses Ketten-CVT',
                    ru: 'Цепной вариатор GM VT40'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: 'Stepless (7 Simulated Steps)', de: 'Stufenlos (7 simulierte Stufen)', ru: 'Бесступенчатый (7 вирт. ступеней)' }
                }
              ],
              note: {
                en: 'Uses a steel pull-chain and torque converter for calm urban gliding; change CVT fluid regularly.',
                de: 'Stahl-Schubgliederkette mit Wandler für sehr ruhiges Gleiten; regelmäßiger Ölwechsel entscheidend.',
                ru: 'Стальная цепь с гидротрансформатором для спокойной езды; важна регулярная замена масла CVT.'
              }
            },
            clutchDmf: '@clutchTorqueConv'
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'CVT transmission fluid & filter service', de: 'CVT-Getriebeöl- & Filterwechsel', ru: 'Замена масла и фильтра вариатора CVT' },
              cost: '€260–€390'
            }
          ],
          critical: []
        }
      },
      '9-at-9t50': {
        category: 'automatic',
        label: { en: '9-Speed Torque Auto', de: '9-Stufen-Wandlerautomatik', ru: '9-ст. Автомат' },
        shortLabel: { en: '9-AT', de: '9-AT', ru: '9-АКПП' },
        subLabel: {
          en: 'GM 9T50 · Hydraulic Torque Converter',
          de: 'GM 9T50 · Wandlerautomatik',
          ru: 'GM 9T50 · Гидротрансформатор'
        },
        specOverrides: {
          gearbox: {
            en: '9-Speed Torque Auto',
            de: '9-Gang Wandler-Automatik',
            ru: '9-ст. Автомат'
          },
          clutchDmf: '@torqueConv'
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.9,
            badges: {
              en: ['Silky 9-AT', 'Low Cruise RPM'],
              de: ['Sanfte 9-AT', 'Niedrige Drehzahl'],
              ru: ['Плавная 9-АКПП', 'Низкие обороты']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'GM Hydra-Matic 9T50 9-Speed Torque Auto',
                    de: 'GM Hydra-Matic 9T50 9-Stufen-Wandlerautomatik',
                    ru: '9-ст. гидроавтомат GM Hydra-Matic 9T50'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: '9 Forward + Reverse', de: '9 Vorwärts + Rückwärts', ru: '9 вперёд + задняя' }
                }
              ],
              note: {
                en: 'Close-ratio 9-speed keeps the Facelift 1.5 Diesel whisper quiet and ultra frugal on the autobahn.',
                de: 'Fein abgestufte 9-Gang-Automatik hält den 1.5D auf der Autobahn leise und sehr sparsam.',
                ru: 'Короткие ступени 9-ст. автомата делают рестайлинговый 1.5D тихим и экономичным на трассе.'
              }
            },
            clutchDmf: '@clutchTorqueConv'
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '80,000 km / 5 yrs', de: '80.000 km / 5 Jahre', ru: '80 000 км / 5 лет' },
              action: { en: '9-speed ATF fluid drain & fill', de: '9-Gang-Automatiköl-Wechsel (ATF)', ru: 'Замена масла 9-ст. АКПП (ATF)' },
              cost: '€290–€420'
            }
          ],
          critical: []
        }
      }
    },

    engines: [
      {
        id: '1.4-ecotec-100',
        defaultGearboxId: '5-mt-f17',
        gearboxes: [{ id: '5-mt-f17', isDefault: true }],
        buyerFitGroup: 'petrol-na',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 100,
        drivetrain: 'FWD',
        engineBadge: '1.4L ECOTEC • 100 HP',
        engineSubLabel: {
          en: '1.4L Naturally Aspirated (10/2015–07/2019) • 5-MT • 130 Nm',
          de: '1.4L Sauger (10/2015–07/2019) • 5-Gang • 130 Nm',
          ru: '1.4L Атмосферник (10/2015–07/2019) • 5-МКПП • 130 Н·м'
        },
        originalMsrp: { en: '€18,510 New', de: '18.510 € Neu', ru: '€18 510 новый' },
        estUsedPrice: '€8,200',
        perkLabel: {
          en: 'Simple Port-Injected Block • Low Upkeep',
          de: 'Simpler Sauger • Günstige Wartung',
          ru: 'Простой атмосферник • Дешёвое ТО'
        },
        remarkablePositives: {
          en: [
            'Simple port-injected block with zero turbo risk',
            'Predictable, lightweight front-drive handling',
            'Huge 540–1,630 L flat estate boot capacity',
            'Comfortable suspension and available AGR seats',
            'Lowest tax, insurance, and service bills in lineup'
          ],
          de: [
            'Simpler Saugrohreinspritzer ohne Turbo-Risiko',
            'Handliches, leichtfüßiges Frontantriebs-Fahrwerk',
            'Großer 540–1.630-L-Kofferraum mit ebenem Boden',
            'Komfortables Fahrwerk und optionale AGR-Sitze',
            'Günstigste Steuer & Versicherung sowie Wartung'
          ],
          ru: [
            'Простой атмосферный мотор без риска турбины',
            'Лёгкая и предсказуемая управляемость',
            'Огромный ровный багажник 540–1 630 л',
            'Комфортная подвеска и опциональные сиденья AGR',
            'Минимальные налоги, страховка и цены на ТО'
          ]
        },
        notableNegatives: {
          en: [
            'Weak 130 Nm torque requires constant downshifts',
            'Sluggish 12.7 s sprint struggles when loaded',
            'No 6th gear raises motorway engine hum',
            'Rear-quarter visibility narrowed by estate pillars',
            'Modest used resale demand versus turbo trims'
          ],
          de: [
            'Schwache 130 Nm fordern häufiges Zurückschalten',
            'Zähe 12,7 s auf 100 km/h bei voller Beladung',
            'Fehlender 6. Gang erhöht Autobahngeräusche',
            'Eingeschränkte Sicht nach schräg hinten',
            'Geringere Gebraucht-Nachfrage als bei Turbos'
          ],
          ru: [
            'Скромные 130 Н·м требуют частых переключений вниз',
            'Медленный разгон 12,7 с с полной загрузкой',
            'Нет 6-й передачи — выше шум мотора на трассе',
            'Узкий обзор назад-вбок из-за стоек универсала',
            'Ниже спрос на вторичке по сравнению с турбо'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.4L I4 ECOTEC (B14XE / D14XE)',
            de: '1.4L Reihenvierzylinder ECOTEC (B14XE / D14XE)',
            ru: '1.4L R4 ECOTEC (B14XE / D14XE)'
          },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '1,220 kg',
          sprint0100: '12.7 s',
          topSpeed: '185 km/h',
          peakTorque: '130 Nm @ 4,000 rpm',
          passingPunch: {
            en: 'Modest · Needs High Revs',
            de: 'Zurückhaltend · Braucht Drehzahl',
            ru: 'Спокойная · Нужны обороты'
          },
          realWorldFuel: '6.2–7.0 L/100km',
          tankRange: '48 L (~730 km)',
          euroNorm: 'Euro 6 / 6d-TEMP',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@chain',
          serviceWear: '@tierVeryLow',
          valueRetention: '@retModLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: {
              en: ['Simple Chain Block', 'No Turbo / GPF'],
              de: ['Robuster Ketten-Sauger', 'Ohne Turbo / OPF'],
              ru: ['Простая цепь ГРМ', 'Без турбины и OPF']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.4L Inline-4 ECOTEC Naturally Aspirated (B14XE / D14XE)',
                      de: '1.4L Reihenvierzylinder ECOTEC Sauger (B14XE / D14XE)',
                      ru: '1.4L рядный 4-цил. ECOTEC атмосферный (B14XE / D14XE)'
                    }
                  },
                  { k: 'displacement', v: '1,399 cc' },
                  { k: 'output', v: { en: '74 kW (100 HP)', de: '74 kW (100 PS)', ru: '74 кВт (100 л.с.)' } }
                ],
                note: {
                  en: 'Port-injected aluminium 1.4L unit without direct injection carbon buildup or turbo heat stress.',
                  de: 'Saugrohreingespritzter 1.4L-Alumotor ohne Direkteinspritzer-Verkokung oder Turbo-Hitze.',
                  ru: 'Алюминиевый 1.4L с распределённым впрыском без нагара на клапанах и тепловой нагрузки турбины.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Uncomplicated Port-Injected Four Built for Low-Stress Miles',
                strengths: [
                  'No turbocharger, dual-mass flywheel, or high-pressure fuel pump to fail.',
                  'Port injection keeps intake valves clean over long ownership.'
                ],
                watchouts: [
                  'Plastic thermostat housing and coolant flanges can seep after 80–120k km.',
                  'Stick to 10–15k km oil changes to keep the front timing chain tensioner quiet.'
                ],
                beforeYouBuy: [
                  'Start the engine dead cold and listen for any brief timing chain rattle.',
                  'Inspect coolant reservoir level and check around the thermostat housing for pink residue.',
                  'Check stamped annual oil-change history in the service book.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change & air filter service', cost: '€150–€210', ifIgnored: 'Sludge and premature chain wear', damageCost: '€500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs & brake fluid flush', cost: '€170–€250', ifIgnored: 'Coil-pack strain & corroded brake lines', damageCost: '€450–€800' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Thermostat housing, water pump & coolant flush', cost: '€240–€380', ifIgnored: 'Coolant loss & overheating', damageCost: '€900–€1,700' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Single-mass clutch kit & release bearing', cost: '€480–€680', ifIgnored: 'Clutch slip or pedal failure', damageCost: '€800+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Front drop links, dampers & rear brake calipers', cost: '€460–€740', ifIgnored: 'MOT failure & uneven tyre wear', damageCost: '€950+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Front timing chain kit & catalytic converter check', cost: '€650–€1,050', ifIgnored: 'Chain skip or emissions failure', damageCost: '€2,000–€3,200' }
                ]
              },
              de: {
                headline: 'Schlichter Saugrohreinspritzer für stressfreie Alltagskilometer',
                strengths: [
                  'Kein Turbolader, kein ZMS und keine Hochdruckpumpe als Kostenrisiko.',
                  'Saugrohreinspritzung hält Einlassventile dauerhaft sauber.'
                ],
                watchouts: [
                  'Kunststoff-Thermostatgehäuse und Kühlmittelflansche neigen nach 80–120 Tkm zu Undichtigkeit.',
                  'Kurze Ölwechsel alle 10–15 Tkm erhalten den vorderen Steuerkettenspanner ruhig.'
                ],
                beforeYouBuy: [
                  'Motor absolut kalt starten und auf kurzes Kettenrasseln achten.',
                  'Kühlmittelstand und Thermostatgehäuse auf getrocknete Rückstände prüfen.',
                  'Scheckheft auf jährliche Ölwechsel kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & Luftfilter', cost: '150–210 €', ifIgnored: 'Ölschlamm & Kettenverschleiß', damageCost: '500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '170–250 €', ifIgnored: 'Zündspulen-Defekt & Bremskorrosion', damageCost: '450–800 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Thermostatgehäuse, Wasserpumpe & Kühlmittel', cost: '240–380 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '900–1.700 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplungssatz & Ausrücklager', cost: '480–680 €', ifIgnored: 'Durchrutschende Kupplung', damageCost: '800 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Koppelstangen, Dämpfer & Bremssättel hinten', cost: '460–740 €', ifIgnored: 'HU-Mangel & Reifenverschleiß', damageCost: '950 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz & Katalysator prüfen', cost: '650–1.050 €', ifIgnored: 'Steuerzeiten-Sprung / AU-Ausfall', damageCost: '2.000–3.200 €' }
                ]
              },
              ru: {
                headline: 'Простой атмосферный мотор для спокойного городского пробега',
                strengths: [
                  'Нет турбины, двухмассового маховика и ТНВД.',
                  'Распределённый впрыск сохраняет впускные клапаны чистыми.'
                ],
                watchouts: [
                  'Пластиковый корпус термостата и фланцы охлаждения могут подтекать после 80–120 тыс. км.',
                  'Замена масла каждые 10–15 тыс. км бережёт натяжитель передней цепи ГРМ.'
                ],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и послушайте, нет ли треска цепи.',
                  'Проверьте уровень антифриза и следы подтёков вокруг термостата.',
                  'Сверьте ежегодные отметки о замене масла.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла и воздушного фильтра', cost: '€150–210', ifIgnored: 'Отложения и износ цепи', damageCost: '€500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи зажигания и тормозная жидкость', cost: '€170–250', ifIgnored: 'Нагрузка на катушку и коррозия трубок', damageCost: '€450–800' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Корпус термостата, помпа и антифриз', cost: '€240–380', ifIgnored: 'Утечка антифриза и перегрев', damageCost: '€900–1 700' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Комплект сцепления и выжимной', cost: '€480–680', ifIgnored: 'Пробуксовка сцепления', damageCost: '€800+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Стойки стабилизатора, амортизаторы, задние суппорты', cost: '€460–740', ifIgnored: 'Износ шин и провал ТО', damageCost: '€950+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Комплект цепи ГРМ и проверка катализатора', cost: '€650–1 050', ifIgnored: 'Перескок цепи / ошибки экологии', damageCost: '€2 000–3 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.9, badges: { en: ['Simple 5-MT', 'No DMF'], de: ['Robuste 5-Gang', 'Ohne ZMS'], ru: ['Простая 5-МКПП', 'Без ДММ'] } },
          buildQualityRust: { score: 7.3, badges: { en: ['Galvanized Shell', 'Light Chassis'], de: ['Verzinkter Aufbau', 'Leichtes Chassis'], ru: ['Оцинковка', 'Лёгкий кузов'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Simple Layout', 'Check Display'], de: ['Solide Basis', 'Display prüfen'], ru: ['Простая сеть', 'Проверьте экран'] } },
          rideNoiseComfort: { score: 6.8, badges: { en: ['Supple Ride', 'Higher 5-MT RPM'], de: ['Komfortabel', '5-Gang dreht höher'], ru: ['Мягкий ход', 'Обороты в 5-МКПП'] } },
          interiorQualityFeatures: { score: 7.0, badges: { en: ['Physical Dials', 'CarPlay / Android'], de: ['Echte Tasten', 'CarPlay / Android'], ru: ['Физ. кнопки', 'CarPlay / Android'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.05m Turning', 'Long Estate Rear'], de: ['11,05m Wendekreis', 'Langes Kombi-Heck'], ru: ['Разворот 11,05м', 'Длинный универсал'] } },
          safetyProtection: { score: 7.5, badges: { en: ['5★ Euro NCAP', 'Opt. Matrix LED'], de: ['5★ Euro NCAP', 'Opt. Matrix-LED'], ru: ['5★ Euro NCAP', 'Опц. Matrix LED'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['Generous Rear', 'AGR Option'], de: ['Viel Fondplatz', 'AGR-Option'], ru: ['Просторный ряд', 'Опция AGR'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['540–1,630L Boot', 'Flat Floor'], de: ['540–1.630L Kofferraum', 'Ebener Boden'], ru: ['Багажник 540–1 630л', 'Ровный пол'] } },
          payloadTowing: { score: 7.2, badges: { en: ['1,220 kg Braked', '75 kg Roof'], de: ['1.220 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 220 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 4.3, badges: { en: ['12.7s 0–100 km/h', '185 km/h'], de: ['12,7s 0–100 km/h', '185 km/h'], ru: ['12,7с до 100 км/ч', '185 км/ч'] } },
          midRangeTorquePassing: { score: 4.2, badges: { en: ['130 Nm NA', 'Needs Downshifts'], de: ['130 Nm Sauger', 'Braucht Drehzahl'], ru: ['130 Н·м атмо', 'Любит обороты'] } },
          handlingAgility: { score: 7.1, badges: { en: ['Light Front End', 'Predictable'], de: ['Leichtfüßig', 'Berechenbar'], ru: ['Лёгкий передок', 'Понятное шасси'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~36m', 'Easy Pedal'], de: ['4× Scheiben · ~36m', 'Gut dosierbar'], ru: ['4× диски · ~36м', 'Понятная педаль'] } },
          efficiencyFuel: { score: 7.0, badges: { en: ['6.2–7.0 L/100km', '48L Tank'], de: ['6,2–7,0 L/100km', '48L Tank'], ru: ['6,2–7,0 л/100 км', 'Бак 48 л'] } },
          taxInsuranceNorm: { score: 8.1, badges: { en: ['Euro 6', 'Very Low Class'], de: ['Euro 6', 'Sehr günstig'], ru: ['Euro 6', 'Низкий налог'] } },
          maintenanceRepairCosts: { score: 8.6,
            badges: { en: ['Cheap Parts', 'Simple Service'], de: ['Günstige Teile', 'Einfaches ТО'], ru: ['Дешёвые детали', 'Простое ТО'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'F17 gearbox oil check & spark plug service', de: 'F17-Getriebeöl prüfen & Zündkerzen', ru: 'Проверка масла F17 и замена свечей' },
                  cost: '€150–€230'
                },
                {
                  when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 000 км / 6 лет' },
                  action: { en: 'Accessory belt kit & coolant replacement', de: 'Keilrippenriemen-Satz & Kühlmittel', ru: 'Приводной ремень и замена антифриза' },
                  cost: '€210–€320'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' },
                  action: { en: 'Plastic thermostat housing & water pump leak', de: 'Kunststoff-Thermostatgehäuse & Wasserpumpe', ru: 'Течь корпуса термостата и помпы' },
                  cost: '€240–€380',
                  risk: { en: 'Slow coolant loss or overheating', de: 'Kühlmittelverlust oder Überhitzung', ru: 'Потеря антифриза и перегрев' },
                  damage: '€900–€1,700'
                },
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Ignition coil pack bar wear', de: 'Zündspulenleiste-Verschleiß', ru: 'Износ модуля зажигания' },
                  cost: '€160–€260',
                  risk: { en: 'Misfires under load & catalytic wear', de: 'Zündaussetzer & Kat-Belastung', ru: 'Пропуски зажигания и нагрузка на кат.' },
                  damage: '€500–€950'
                }
              ]
            }
          },
          depreciationResale: { score: 5.7, badges: { en: ['Slower Resale', 'Great Used Buy'], de: ['Ruhiger Verkauf', 'Günstiger Kauf'], ru: ['Спокойный спрос', 'Выгодная цена'] } }
        }
      },

      {
        id: '1.0-turbo-105',
        defaultGearboxId: '5-mt-m1x',
        gearboxes: [
          { id: '5-mt-m1x', isDefault: true },
          {
            id: '5-mta-easytronic',
            estUsedPrice: '€9,300',
            specOverrides: {
              sprint0100: '12.6 s',
              topSpeed: '195 km/h',
              realWorldFuel: '5.1–5.9 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.0, badges: { en: ['12.6s 0–100 km/h', '195 km/h'], de: ['12,6s 0–100 km/h', '195 km/h'], ru: ['12,6с до 100 км/ч', '195 км/ч'] } },
              efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km', '48L Tank'], de: ['5,1–5,9 L/100km', '48L Tank'], ru: ['5,1–5,9 л/100 км', 'Бак 48 л'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-pre-fl-turbo',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 105,
        drivetrain: 'FWD',
        engineBadge: '1.0L Turbo • 105 HP',
        engineSubLabel: {
          en: '1.0L 3-Cyl Direct Turbo (10/2015–07/2019) • 5-MT / Easytronic • 170 Nm',
          de: '1.0L 3-Zyl. Turbo DI (10/2015–07/2019) • 5-Gang / Easytronic • 170 Nm',
          ru: '1.0L 3-цил. Турбо DI (10/2015–07/2019) • 5-МКПП / Easytronic • 170 Н·м'
        },
        originalMsrp: { en: '€19,560 New', de: '19.560 € Neu', ru: '€19 560 новый' },
        estUsedPrice: '€8,900',
        perkLabel: {
          en: 'Frugal 3-Cyl Turbo • Crisp Low-End Torque',
          de: 'Sparsamer 3-Zyl.-Turbo • Gute Alltagskraft',
          ru: 'Экономичный 3-цил. турбо • Бодрый низ'
        },
        remarkablePositives: {
          en: [
            'Strong low fuel bills near 5.6 L/100 km real world',
            'Light nose makes steering agile in city streets',
            'Practical 540–1,630 L flat Sports Tourer boot',
            'Balanced ride comfort with optional AGR seating',
            'Low annual tax and modest insurance bracket'
          ],
          de: [
            'Niedriger Praxisverbrauch um 5,6 L/100 km',
            'Leichte Vorderachse sorgt für agiles Einlenken',
            'Großer 540–1.630-L-Kofferraum im Kombi-Heck',
            'Ausgewogener Komfort mit optionalen AGR-Sitzen',
            'Sehr günstige Steuer & Versicherung'
          ],
          ru: [
            'Низкий реальный расход около 5,6 л/100 км',
            'Лёгкий передок делает рулёжку живой в городе',
            'Практичный ровный багажник 540–1 630 л',
            'Сбалансированный комфорт и опция сидений AGR',
            'Низкий налог и доступная страховка'
          ]
        },
        notableNegatives: {
          en: [
            'Direct injection needs clean oil and occasional highway runs',
            'Modest 105 hp softens above 120 km/h on autobahn',
            '3-cylinder vibration slightly audible under load',
            'Easytronic 3.0 shifts feel jerky in heavy stop-and-go',
            'Long 4.70 m estate body needs parking sensors'
          ],
          de: [
            'Direkteinspritzer braucht gutes Öl und Langstrecke',
            '105 PS lassen über 120 km/h spürbar nach',
            'Dreizylinder-Klang beim Beschleunigen hörbar',
            'Easytronic 3.0 ruckelt spürbar im Stadtstau',
            '4,70 m Länge erfordert Parksensoren oder Kamera'
          ],
          ru: [
            'Прямой впрыск требует качественного масла и трассы',
            '105 л.с. заметно скисают после 120 км/ч на трассе',
            '3-цилиндровый тембр слышен под нагрузкой',
            'Робот Easytronic 3.0 дёргается в плотных пробках',
            'Длина 4,70 м требует парктроников или камеры'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.0L I3 Turbo DI (B10XFT / D10XFT)',
            de: '1.0L Reihen-3-Zylinder Turbo DI (B10XFT / D10XFT)',
            ru: '1.0L R3 Турбо DI (B10XFT / D10XFT)'
          },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,220 kg',
          sprint0100: '11.7 s',
          topSpeed: '195 km/h',
          peakTorque: '170 Nm @ 1,800–4,250 rpm',
          passingPunch: {
            en: 'Peppy in Town · Mild on Autobahn',
            de: 'Spritzig in der Stadt · Ruhig auf Autobahn',
            ru: 'Бодрый в городе · Спокойный на трассе'
          },
          realWorldFuel: '5.2–6.0 L/100km',
          tankRange: '48 L (~855 km)',
          euroNorm: 'Euro 6 / 6d-TEMP',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@chain',
          serviceWear: '@tierLow',
          valueRetention: '@retMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: {
              en: ['Direct-Inj Turbo', 'Dexos1 Gen2 Oil'],
              de: ['Turbo-DI', 'Dexos1-Gen2-Öl'],
              ru: ['Турбо DI', 'Масло Dexos1 Gen2']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.0L Inline-3 Direct-Injection Turbo (B10XFT / D10XFT)',
                      de: '1.0L Reihen-3-Zylinder Turbo-DI (B10XFT / D10XFT)',
                      ru: '1.0L рядный 3-цил. турбо DI (B10XFT / D10XFT)'
                    }
                  },
                  { k: 'displacement', v: '999 cc' },
                  { k: 'output', v: { en: '77 kW (105 HP)', de: '77 kW (105 PS)', ru: '77 кВт (105 л.с.)' } }
                ],
                note: {
                  en: 'GM small-displacement 3-cylinder with balance shaft and timing chain; Dexos1 Gen2 oil strongly advised.',
                  de: 'Moderner GM-Dreizylinder mit Ausgleichswelle und Steuerkette; Dexos1-Gen2-Öl empfohlen.',
                  ru: '3-цил. мотор GM с балансирным валом и цепью; настоятельно рекомендуется масло Dexos1 Gen2.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: {
                specs: [
                  {
                    k: 'injectionSystem',
                    v: {
                      en: 'High-Pressure Direct Petrol Injection (GM SIDI)',
                      de: 'Hochdruck-Benzin-Direkteinspritzung (GM SIDI)',
                      ru: 'Прямой впрыск бензина высокого давления (GM SIDI)'
                    }
                  },
                  {
                    k: 'valveWash',
                    v: {
                      en: '✕ Bypassed (No fuel wash on intake valves)',
                      de: '✕ Keine Ventilspülung (Direkt in Brennraum)',
                      ru: '✕ Не омываются (впрыск прямо в цилиндр)'
                    }
                  }
                ],
                note: {
                  en: 'Use Dexos1 Gen2 oil and quality fuel to minimize low-speed pre-ignition and intake valve deposits.',
                  de: 'Dexos1-Gen2-Öl und guter Sprit minimieren LSPI-Risiko und Verkokung der Einlassventile.',
                  ru: 'Масло Dexos1 Gen2 и качественный бензин снижают риск LSPI и нагара на впускных клапанах.'
                }
              }
            },
            dossier: {
              en: {
                headline: 'Smooth 3-Cylinder Turbo — Keep Strict Oil-Spec Discipline',
                strengths: [
                  'Internal balance shaft gives impressively smooth idle for a 3-cylinder.',
                  'Strong everyday torque and low fuel burn compared with the 1.4 NA.'
                ],
                watchouts: [
                  'Avoid lugging in high gears at low RPM and verify Dexos1 Gen2 oil changes.',
                  'Direct injection valves accumulate carbon over mostly short city trips.'
                ],
                beforeYouBuy: [
                  'Listen on dead-cold start for any metallic chain slap.',
                  'Verify oil-change invoices list Dexos1 Gen2 specification.',
                  'Accelerate smoothly from 2,000 rpm in 3rd gear and check for hesitation or misfire.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual Dexos1 Gen2 oil & filter service', cost: '€170–€240', ifIgnored: 'LSPI risk & chain varnish', damageCost: '€1,500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & brake fluid flush', cost: '€180–€260', ifIgnored: 'Misfires under boost', damageCost: '€500–€950' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Coolant hoses, thermostat & intake carbon check', cost: '€260–€420', ifIgnored: 'Rough idle & coolant loss', damageCost: '€900–€1,600' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch kit & dual-mass flywheel inspection', cost: '€680–€980', ifIgnored: 'Vibration & slipping clutch', damageCost: '€1,200+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Front dampers, drop links & turbo oil-line check', cost: '€520–€820', ifIgnored: 'Oil seepage or worn suspension', damageCost: '€1,100+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & turbocharger actuator inspection', cost: '€850–€1,350', ifIgnored: 'Chain stretch or boost failure', damageCost: '€2,400–€3,800' }
                ]
              },
              de: {
                headline: 'Kultivierter 3-Zyl.-Turbo — Ölspezifikation genau einhalten',
                strengths: [
                  'Ausgleichswelle sorgt für ruhigen Lauf im Vergleich zu vielen Dreizylindern.',
                  'Sparsamer und deutlich spritziger als der 1.4-Sauger im Alltag.'
                ],
                watchouts: [
                  'Niedertouriges Vollgas-Fahren meiden und zwingend Dexos1-Gen2-Öl fahren.',
                  'Kurzstrecken fördern leichte Verkokung an den Einlassventilen.'
                ],
                beforeYouBuy: [
                  'Kaltstart genau auf kurzes metallisches Kettenrasseln anhören.',
                  'Ölwechsel-Rechnungen auf Freigabe Dexos1 Gen2 prüfen.',
                  'Im 3. Gang ab 2.000 U/min sauber durchbeschleunigen — kein Ruckeln zulassen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (Dexos1 Gen2)', cost: '170–240 €', ifIgnored: 'LSPI-Risiko & Kettenverschleiß', damageCost: '1.500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '180–260 €', ifIgnored: 'Aussetzer unter Ladedruck', damageCost: '500–950 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Kühlmittelschläuche, Thermostat & Einlasscheck', cost: '260–420 €', ifIgnored: 'Unrunder Leerlauf / Leck', damageCost: '900–1.600 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung & ZMS prüfen/erneuern', cost: '680–980 €', ifIgnored: 'Vibrationen & Rutschen', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Dämpfer, Koppelstangen & Turbo-Ölleitungen', cost: '520–820 €', ifIgnored: 'Ölschwitzen / HU-Mangel', damageCost: '1.100 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz & Turbolader prüfen', cost: '850–1.350 €', ifIgnored: 'Kettenlängung / Laderdefekt', damageCost: '2.400–3.800 €' }
                ]
              },
              ru: {
                headline: 'Сбалансированный 3-цил. турбо — строго соблюдайте допуск масла',
                strengths: [
                  'Балансирный вал даёт мягкую работу на холостых для 3 цилиндров.',
                  'Значительно экономичнее и живее атмосферного 1.4 в городе.'
                ],
                watchouts: [
                  'Не нагружайте внатяг на низких оборотах и лейте только масло Dexos1 Gen2.',
                  'Частые короткие поездки способствуют нагару на впускных клапанах.'
                ],
                beforeYouBuy: [
                  'Послушайте холодный запуск на отсутствие металлического треска цепи.',
                  'Проверьте в чеках ТО наличие допуска Dexos1 Gen2.',
                  'Ускорьтесь с 2 000 об/мин на 3-й передаче без рывков и провалов.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла Dexos1 Gen2', cost: '€170–240', ifIgnored: 'Риск LSPI и износ цепи', damageCost: '€1 500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи зажигания и тормозная жидкость', cost: '€180–260', ifIgnored: 'Пропуски под наддувом', damageCost: '€500–950' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Термостат, шланги охлаждения и осмотр впуска', cost: '€260–420', ifIgnored: 'Неровный холостой ход', damageCost: '€900–1 600' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление и двухмассовый маховик', cost: '€680–980', ifIgnored: 'Вибрации и пробуксовка', damageCost: '€1 200+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Амортизаторы, стойки и маслопроводы турбины', cost: '€520–820', ifIgnored: 'Подтёки масла и износ ходовой', damageCost: '€1 100+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Цепь ГРМ и диагностика турбины', cost: '€850–1 350', ifIgnored: 'Растяжение цепи / отказ турбо', damageCost: '€2 400–3 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Light 5-MT', 'Easytronic Opt.'], de: ['Leichte 5-Gang', 'Easytronic opt.'], ru: ['Лёгкая 5-МКПП', 'Опц. Easytronic'] } },
          buildQualityRust: { score: 7.3, badges: { en: ['Galvanized Shell', 'Light Chassis'], de: ['Verzinkter Aufbau', 'Leichtes Chassis'], ru: ['Оцинковка', 'Лёгкий кузов'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Electrics', 'Check Display'], de: ['Solide Basis', 'Display prüfen'], ru: ['Надёжная база', 'Проверьте экран'] } },
          rideNoiseComfort: { score: 6.9, badges: { en: ['Balanced Ride', '3-Cyl Hum'], de: ['Komfortabel', '3-Zyl.-Klang'], ru: ['Комфорт', 'Звук 3 цил.'] } },
          interiorQualityFeatures: { score: 7.0, badges: { en: ['Physical Dials', 'CarPlay / Android'], de: ['Echte Tasten', 'CarPlay / Android'], ru: ['Физ. кнопки', 'CarPlay / Android'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.05m Turning', 'Long Estate Rear'], de: ['11,05m Wendekreis', 'Langes Kombi-Heck'], ru: ['Разворот 11,05м', 'Длинный универсал'] } },
          safetyProtection: { score: 7.5, badges: { en: ['5★ Euro NCAP', 'Opt. Matrix LED'], de: ['5★ Euro NCAP', 'Opt. Matrix-LED'], ru: ['5★ Euro NCAP', 'Опц. Matrix LED'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['Generous Rear', 'AGR Option'], de: ['Viel Fondplatz', 'AGR-Option'], ru: ['Просторный ряд', 'Опция AGR'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['540–1,630L Boot', 'Flat Floor'], de: ['540–1.630L Kofferraum', 'Ebener Boden'], ru: ['Багажник 540–1 630л', 'Ровный пол'] } },
          payloadTowing: { score: 7.2, badges: { en: ['1,220 kg Braked', '75 kg Roof'], de: ['1.220 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 220 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 5.0, badges: { en: ['11.7s 0–100 km/h', '195 km/h'], de: ['11,7s 0–100 km/h', '195 km/h'], ru: ['11,7с до 100 км/ч', '195 км/ч'] } },
          midRangeTorquePassing: { score: 5.4, badges: { en: ['170 Nm Turbo', 'Town-Friendly'], de: ['170 Nm Turbo', 'Stadtfreundlich'], ru: ['170 Н·м турбо', 'Удобен в городе'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Lightest Nose', 'Agile Turn-In'], de: ['Leichteste Front', 'Agiles Einlenken'], ru: ['Лёгкий передок', 'Живой отклик'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~36m', 'Easy Pedal'], de: ['4× Scheiben · ~36m', 'Gut dosierbar'], ru: ['4× диски · ~36м', 'Понятная педаль'] } },
          efficiencyFuel: { score: 8.0, badges: { en: ['5.2–6.0 L/100km', '48L Tank'], de: ['5,2–6,0 L/100km', '48L Tank'], ru: ['5,2–6,0 л/100 км', 'Бак 48 л'] } },
          taxInsuranceNorm: { score: 8.1, badges: { en: ['Euro 6', 'Very Low Class'], de: ['Euro 6', 'Sehr günstig'], ru: ['Euro 6', 'Низкий налог'] } },
          maintenanceRepairCosts: { score: 7.8,
            badges: { en: ['Moderate Parts', 'Dexos1 Oil'], de: ['Fairer Unterhalt', 'Dexos1-Öl'], ru: ['Умеренное ТО', 'Масло Dexos1'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' },
                  action: { en: 'Dexos1 Gen2 synthetic oil & filter (anti-LSPI)', de: 'Dexos1-Gen2-Ölwechsel (LSPI-Schutz)', ru: 'Масло Dexos1 Gen2 (защита от LSPI)' },
                  cost: '€150–€210'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Iridium spark plugs & coolant inspection', de: 'Iridium-Zündkerzen & Kühlmittel prüfen', ru: 'Иридиевые свечи и проверка антифриза' },
                  cost: '€190–€270'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–140,000 km', de: '80.000–140.000 km', ru: '80–140 тыс. км' },
                  action: { en: 'Easytronic clutch actuator wear (MTA only)', de: 'Easytronic-Kupplungsaktuator (nur MTA)', ru: 'Износ актуатора Easytronic (только робот)' },
                  cost: '€650–€1,100',
                  risk: { en: 'No-gear fault or jerky hill starts', de: 'Schaltfehler oder ruckelndes Anfahren', ru: 'Ошибка включения передач' },
                  damage: '€1,100–€1,600'
                },
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Carbon buildup on intake valves (short trips)', de: 'Verkokung an Einlassventilen (Kurzstrecke)', ru: 'Нагар на впускных клапанах (город)' },
                  cost: '€380–€650',
                  risk: { en: 'Rough idle & misfires under boost', de: 'Unrunder Leerlauf & Aussetzer', ru: 'Неровный холостой ход и пропуски' },
                  damage: '€800–€1,400'
                }
              ]
            }
          },
          depreciationResale: { score: 7.1, badges: { en: ['Steady Demand', 'Value Estate'], de: ['Solide Nachfrage', 'Fairer Preis'], ru: ['Ровный спрос', 'Выгодная цена'] } }
        }
      },

      {
        id: '1.4-turbo-125',
        defaultGearboxId: '6-mt-m22',
        gearboxes: [{ id: '6-mt-m22', isDefault: true }],
        buyerFitGroup: 'petrol-pre-fl-lspi',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 125,
        drivetrain: 'FWD',
        engineBadge: '1.4L Turbo • 125 HP',
        engineSubLabel: {
          en: '1.4L 4-Cyl Direct Turbo (10/2015–07/2019) • 6-MT • 245 Nm',
          de: '1.4L 4-Zyl. Turbo DI (10/2015–07/2019) • 6-Gang • 245 Nm',
          ru: '1.4L 4-цил. Турбо DI (10/2015–07/2019) • 6-МКПП • 245 Н·м'
        },
        originalMsrp: { en: '€21,160 New', de: '21.160 € Neu', ru: '€21 160 новый' },
        estUsedPrice: '€9,800',
        perkLabel: {
          en: 'Sweet-Spot 4-Cyl Turbo • Strong Mid-Range',
          de: 'Ausgewogener 4-Zyl.-Turbo • Kräftiger Durchzug',
          ru: 'Сбалансированный 4-цил. турбо • Отличная тяга'
        },
        remarkablePositives: {
          en: [
            'Smooth 4-cylinder punch with 245 Nm mid-range torque',
            'Crisp 6-speed manual keeps motorway revs relaxed',
            'Huge 540–1,630 L flat Sports Tourer luggage bay',
            'Quiet cruising comfort with optional AGR seats',
            'Strong everyday efficiency near 6.1 L/100 km'
          ],
          de: [
            'Ruhiger Vierzylinder mit kräftigen 245 Nm Durchzug',
            'Präzises 6-Gang-Getriebe senkt Autobahndrehzahl',
            'Großer 540–1.630-L-Kofferraum im Kombi-Heck',
            'Ruhiges Reisen mit optionalen AGR-Sitzen',
            'Guter Praxisverbrauch um 6,1 L/100 km'
          ],
          ru: [
            'Ровный 4-цилиндровый мотор с тягой 245 Н·м',
            '6-ст. механика снижает обороты на трассе',
            'Огромный ровный багажник 540–1 630 л',
            'Тихий крейсерский ход и опция сидений AGR',
            'Умеренный расход около 6,1 л/100 км'
          ]
        },
        notableNegatives: {
          en: [
            'Early 2015–2017 units need Dexos1 Gen2 against LSPI',
            'Wrong oil or overdue changes risk piston-ring damage',
            'Thick estate rear pillars restrict diagonal view',
            'No automatic gearbox offered on 125 hp tune',
            'Resale trails Golf Variant / Octavia slightly'
          ],
          de: [
            'Frühe Baujahre 2015–2017 brauchen Dexos1 Gen2',
            'Falsches Öl riskiert LSPI-Kolbenschäden',
            'Breite Heck-Säulen schränken Rundumsicht ein',
            'Keine Automatik für die 125-PS-Stufe verfügbar',
            'Restwert leicht unter Golf Variant / Octavia'
          ],
          ru: [
            'Ранние 2015–2017 г. требуют Dexos1 Gen2 от LSPI',
            'Неподходящее масло грозит повреждением поршней',
            'Широкие задние стойки снижают обзор назад-вбок',
            'Автомат не предлагался для версии 125 л.с.',
            'Ликвидность чуть ниже Golf Variant и Octavia'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.4L I4 Turbo DI (B14XFL / D14XFL)',
            de: '1.4L Reihenvierzylinder Turbo DI (B14XFL / D14XFL)',
            ru: '1.4L R4 Турбо DI (B14XFL / D14XFL)'
          },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,403 kg',
          sprint0100: '9.2 s',
          topSpeed: '205 km/h',
          peakTorque: '245 Nm @ 2,000–3,500 rpm',
          passingPunch: {
            en: 'Strong · Effortless Mid-Range',
            de: 'Kräftig · Souveräner Durchzug',
            ru: 'Уверенная · Бодрая середина'
          },
          realWorldFuel: '5.7–6.5 L/100km',
          tankRange: '48 L (~785 km)',
          euroNorm: 'Euro 6 / 6d-TEMP',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod',
          valueRetention: '@retMod'
        },
        subStats: {
          powertrainDurability: {
            score: 6.7,
            badges: {
              en: ['LSPI Watch (Pre-18)', 'Dexos1 Gen2 Only'],
              de: ['LSPI beachten', 'Nur Dexos1 Gen2'],
              ru: ['Риск LSPI', 'Только Dexos1 Gen2']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.4L Inline-4 Direct-Injection Turbo (B14XFL / D14XFL)',
                      de: '1.4L Reihenvierzylinder Turbo-DI (B14XFL / D14XFL)',
                      ru: '1.4L рядный 4-цил. турбо DI (B14XFL / D14XFL)'
                    }
                  },
                  { k: 'displacement', v: '1,399 cc' },
                  { k: 'output', v: { en: '92 kW (125 HP)', de: '92 kW (125 PS)', ru: '92 кВт (125 л.с.)' } }
                ],
                note: {
                  en: 'Detuned version of the 150 hp B14XFT sharing the same aluminium block; Dexos1 Gen2 oil and Opel ECU update are essential.',
                  de: 'Gedrosselte Variante des 150-PS-B14XFT — Dexos1-Gen2-Öl und aktuelles Software-Update sind Pflicht.',
                  ru: 'Дефорсированный вариант 150-сильного B14XFT — масло Dexos1 Gen2 и прошивка ЭБУ обязательны.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: {
                specs: [
                  {
                    k: 'injectionSystem',
                    v: {
                      en: 'High-Pressure Direct Petrol Injection (GM SIDI)',
                      de: 'Hochdruck-Benzin-Direkteinspritzung (GM SIDI)',
                      ru: 'Прямой впрыск бензина высокого давления (GM SIDI)'
                    }
                  },
                  {
                    k: 'valveWash',
                    v: {
                      en: '✕ Bypassed (No fuel wash on intake valves)',
                      de: '✕ Keine Ventilspülung (Direkt in Brennraum)',
                      ru: '✕ Не омываются (впрыск прямо в цилиндр)'
                    }
                  }
                ],
                note: {
                  en: 'Strictly use Dexos1 Gen2 / API SP oil to prevent low-speed pre-ignition (LSPI) piston cracking.',
                  de: 'Zwingend Dexos1 Gen2 / API SP fahren, um LSPI-Glühzündungen an den Kolbenringen zu verhindern.',
                  ru: 'Строго используйте масло Dexos1 Gen2 / API SP для защиты поршней от LSPI.'
                }
              }
            },
            dossier: {
              en: {
                headline: 'Punchy 4-Cylinder Turbo — Buy Only With Dexos1 Gen2 History',
                strengths: [
                  'Refined 4-cylinder smoothness with strong 245 Nm torque from 2,000 rpm.',
                  'Later 2018+ D14XFL builds benefit from updated pistons and factory ECU mapping.'
                ],
                watchouts: [
                  'Early 2015–2017 engines run LSPI risk if serviced on old Dexos2 oil.',
                  'Check clutch hydraulic slave cylinder and intake valve deposits on city cars.'
                ],
                beforeYouBuy: [
                  'Confirm every oil-change invoice since 2018 specifies Dexos1 Gen2 oil.',
                  'Test steady full-throttle pull in 4th gear from 2,000 rpm — listen for knock or hesitation.',
                  'Start dead cold and confirm smooth idle without blue smoke or chain rattle.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual Dexos1 Gen2 oil & filter change', cost: '€170–€240', ifIgnored: 'LSPI risk & deposits', damageCost: '€2,500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs, coil check & brake fluid flush', cost: '€190–€270', ifIgnored: 'Misfires under boost', damageCost: '€550–€950' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Coolant flange/thermostat & intake valve check', cost: '€290–€460', ifIgnored: 'Rough idle & coolant leak', damageCost: '€950–€1,700' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch kit, slave cylinder & DMF check', cost: '€750–€1,100', ifIgnored: 'Stuck pedal or slipping clutch', damageCost: '€1,300+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Dampers, drop links & rear brake discs', cost: '€520–€820', ifIgnored: 'MOT failure & poor grip', damageCost: '€1,100+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & compression check', cost: '€880–€1,400', ifIgnored: 'Piston ring or chain failure', damageCost: '€2,800–€4,500' }
                ]
              },
              de: {
                headline: 'Kräftiger 4-Zyl.-Turbo — nur mit sauberer Dexos1-Gen2-Historie',
                strengths: [
                  'Geschmeidiger Vierzylinder mit starken 245 Nm ab 2.000 U/min.',
                  'Ab Baujahr 2018 (D14XFL) profitieren die Motoren von überarbeiteter Abstimmung.'
                ],
                watchouts: [
                  'Frühe 2015–2017er Motoren bergen LSPI-Risiko, wenn falsches Dexos2-Öl genutzt wurde.',
                  'Geber-/Nehmerzylinder der Kupplung und Einlass-Verkokung im Blick behalten.'
                ],
                beforeYouBuy: [
                  'Ölwechsel-Belege prüfen: Wurde konsequent Dexos1 Gen2 eingefüllt?',
                  'Im 4. Gang ab 2.000 U/min sauber durchbeschleunigen — kein Ruckeln oder Klingeln.',
                  'Kaltstart ohne Blaurauch und ohne Kettenrasseln abwarten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (Dexos1 Gen2)', cost: '170–240 €', ifIgnored: 'LSPI-Gefahr & Ablagerungen', damageCost: '2.500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '190–270 €', ifIgnored: 'Aussetzer unter Last', damageCost: '550–950 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Thermostat/Flansch & Einlassventile prüfen', cost: '290–460 €', ifIgnored: 'Leck & unrunder Lauf', damageCost: '950–1.700 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung, Nehmerzylinder & ZMS', cost: '750–1.100 €', ifIgnored: 'Pedal-Ausfall / Rutschen', damageCost: '1.300 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Dämpfer, Koppelstangen & Bremse hinten', cost: '520–820 €', ifIgnored: 'HU-Mangel', damageCost: '1.100 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkette & Kompressionsprüfung', cost: '880–1.400 €', ifIgnored: 'Kolbenring- / Kettenschaden', damageCost: '2.800–4.500 €' }
                ]
              },
              ru: {
                headline: 'Бодрый 4-цил. турбо — берите только с историей масла Dexos1 Gen2',
                strengths: [
                  'Ровная работа 4 цилиндров и уверенные 245 Н·м уже с 2 000 об/мин.',
                  'Поздние версии 2018+ (D14XFL) получили обновлённую прошивку ЭБУ.'
                ],
                watchouts: [
                  'Ранние 2015–2017 г. склонны к LSPI при использовании старого масла Dexos2.',
                  'Следите за выжимным цилиндром сцепления и нагаром на впускных клапанах.'
                ],
                beforeYouBuy: [
                  'Проверьте, чтобы в чеках ТО с 2018 года значилось масло Dexos1 Gen2.',
                  'На 4-й передаче плавно нажмите газ с 2 000 об/мин — не должно быть рывков.',
                  'На холодном пуске проверьте отсутствие сизого дыма и треска цепи.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла Dexos1 Gen2', cost: '€170–240', ifIgnored: 'Риск LSPI и нагар', damageCost: '€2 500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи и тормозная жидкость', cost: '€190–270', ifIgnored: 'Пропуски под наддувом', damageCost: '€550–950' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Термостат, фланец и осмотр впуска', cost: '€290–460', ifIgnored: 'Течь и троение', damageCost: '€950–1 700' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление, выжимной цилиндр и маховик', cost: '€750–1 100', ifIgnored: 'Провал педали', damageCost: '€1 300+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Амортизаторы, стойки и задние диски', cost: '€520–820', ifIgnored: 'Провал техосмотра', damageCost: '€1 100+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Цепь ГРМ и замер компрессии', cost: '€880–1 400', ifIgnored: 'Поломка поршней / цепи', damageCost: '€2 800–4 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Smooth 6-MT', 'Check Clutch Cyl.'], de: ['Leichte 6-Gang', 'Nehmerzyl. prüfen'], ru: ['Чёткая 6-МКПП', 'Проверьте выжимной'] } },
          buildQualityRust: { score: 7.3, badges: { en: ['Galvanized Shell', 'Light Chassis'], de: ['Verzinkter Aufbau', 'Leichtes Chassis'], ru: ['Оцинковка', 'Лёгкий кузов'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Electrics', 'Check Display'], de: ['Solide Basis', 'Display prüfen'], ru: ['Надёжная база', 'Проверьте экран'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Quiet 6-MT Cruise', 'AGR Option'], de: ['Ruhig auf AB', 'AGR-Option'], ru: ['Тихая трасса', 'Опция AGR'] } },
          interiorQualityFeatures: { score: 7.0, badges: { en: ['Physical Dials', 'CarPlay / Android'], de: ['Echte Tasten', 'CarPlay / Android'], ru: ['Физ. кнопки', 'CarPlay / Android'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.05m Turning', 'Long Estate Rear'], de: ['11,05m Wendekreis', 'Langes Kombi-Heck'], ru: ['Разворот 11,05м', 'Длинный универсал'] } },
          safetyProtection: { score: 7.5, badges: { en: ['5★ Euro NCAP', 'Opt. Matrix LED'], de: ['5★ Euro NCAP', 'Opt. Matrix-LED'], ru: ['5★ Euro NCAP', 'Опц. Matrix LED'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['Generous Rear', 'AGR Option'], de: ['Viel Fondplatz', 'AGR-Option'], ru: ['Просторный ряд', 'Опция AGR'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['540–1,630L Boot', 'Flat Floor'], de: ['540–1.630L Kofferraum', 'Ebener Boden'], ru: ['Багажник 540–1 630л', 'Ровный пол'] } },
          payloadTowing: { score: 7.6, badges: { en: ['1,403 kg Braked', '75 kg Roof'], de: ['1.403 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 403 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 6.7, badges: { en: ['9.2s 0–100 km/h', '205 km/h'], de: ['9,2s 0–100 km/h', '205 km/h'], ru: ['9,2с до 100 км/ч', '205 км/ч'] } },
          midRangeTorquePassing: { score: 6.7, badges: { en: ['245 Nm Turbo', 'Strong Pull'], de: ['245 Nm Turbo', 'Kräftiger Zug'], ru: ['245 Н·м турбо', 'Хороший подхват'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Light Chassis', 'Predictable'], de: ['Leichtfüßig', 'Berechenbar'], ru: ['Лёгкое шасси', 'Понятная рулёжка'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.8m', 'Easy Pedal'], de: ['4× Scheiben · ~35,8m', 'Gut dosierbar'], ru: ['4× диски · ~35,8м', 'Понятная педаль'] } },
          efficiencyFuel: { score: 7.5, badges: { en: ['5.7–6.5 L/100km', '48L Tank'], de: ['5,7–6,5 L/100km', '48L Tank'], ru: ['5,7–6,5 л/100 км', 'Бак 48 л'] } },
          taxInsuranceNorm: { score: 7.7, badges: { en: ['Euro 6', 'Low–Mod Class'], de: ['Euro 6', 'Günstige Klasse'], ru: ['Euro 6', 'Умеренный налог'] } },
          maintenanceRepairCosts: { score: 7.1,
            badges: { en: ['Dexos1 Required', 'Moderate Parts'], de: ['Dexos1 Pflicht', 'Faire Teile'], ru: ['Нужен Dexos1', 'Умеренное ТО'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' },
                  action: { en: 'Dexos1 Gen2 synthetic oil & filter (LSPI prevention)', de: 'Dexos1-Gen2-Ölwechsel (LSPI-Schutz)', ru: 'Масло Dexos1 Gen2 (защита от LSPI)' },
                  cost: '€160–€220'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Iridium spark plugs & brake fluid service', de: 'Iridium-Zündkerzen & Bremsflüssigkeit', ru: 'Иридиевые свечи и тормозная жидкость' },
                  cost: '€200–€280'
                }
              ],
              critical: [
                {
                  when: { en: '60,000–130,000 km', de: '60.000–130.000 km', ru: '60–130 тыс. км' },
                  action: { en: 'LSPI piston-ring damage (pre-2018 wrong oil)', de: 'LSPI-Kolbenringschaden (falsches Öl)', ru: 'Поломка поршня от LSPI (неверное масло)' },
                  cost: '€2,800–€4,500',
                  risk: { en: 'Loss of compression & misfiring cylinder', de: 'Kompressionsverlust & Motorschaden', ru: 'Потеря компрессии и капремонт' },
                  damage: '€3,500–€5,200'
                },
                {
                  when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' },
                  action: { en: 'Clutch master/slave cylinder leak', de: 'Kupplungsgeber-/Nehmerzylinder undicht', ru: 'Течь рабочего/главного цилиндра сцепления' },
                  cost: '€320–€580',
                  risk: { en: 'Clutch pedal stays on floor', de: 'Kupplungspedal fällt durch', ru: 'Провал педали сцепления' },
                  damage: '€650–€950'
                }
              ]
            }
          },
          depreciationResale: { score: 7.2, badges: { en: ['Best-Selling Spec', 'Steady Demand'], de: ['Sehr gefragt', 'Stabile Nachfrage'], ru: ['Популярная версия', 'Ровный спрос'] } }
        }
      },

      {
        id: '1.4-turbo-150',
        isDefault: true,
        defaultGearboxId: '6-mt-m22',
        gearboxes: [
          { id: '6-mt-m22', isDefault: true },
          {
            id: '6-at-6t35',
            estUsedPrice: '€11,100',
            specOverrides: {
              sprint0100: '9.0 s',
              topSpeed: '210 km/h',
              realWorldFuel: '6.3–7.1 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.9, badges: { en: ['9.0s 0–100 km/h', '210 km/h'], de: ['9,0s 0–100 km/h', '210 km/h'], ru: ['9,0с до 100 км/ч', '210 км/ч'] } },
              efficiencyFuel: { score: 6.9, badges: { en: ['6.3–7.1 L/100km', '48L Tank'], de: ['6,3–7,1 L/100km', '48L Tank'], ru: ['6,3–7,1 л/100 км', 'Бак 48 л'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-pre-fl-lspi',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '1.4L Turbo • 150 HP',
        engineSubLabel: {
          en: '1.4L 4-Cyl Direct Turbo (10/2015–07/2019) • 6-MT / 6-AT • 245 Nm',
          de: '1.4L 4-Zyl. Turbo DI (10/2015–07/2019) • 6-Gang / 6-AT • 245 Nm',
          ru: '1.4L 4-цил. Турбо DI (10/2015–07/2019) • 6-МКПП / 6-АКПП • 245 Н·м'
        },
        originalMsrp: { en: '€22,160 New', de: '22.160 € Neu', ru: '€22 160 новый' },
        estUsedPrice: '€10,400',
        perkLabel: {
          en: 'Best-Selling Astra K • Optional 6-AT Auto',
          de: 'Bestseller-Motor • Optionale 6-Stufen-Automatik',
          ru: 'Самый популярный мотор • Опция 6-АКПП'
        },
        remarkablePositives: {
          en: [
            'Lively 8.6 s sprint with effortless autobahn pace',
            'Optional smooth 6-AT avoids dual-clutch judder',
            'Huge 540–1,630 L flat Sports Tourer luggage bay',
            'Comfortable cruising and optional AGR front seats',
            'Strong used supply keeps prices competitive'
          ],
          de: [
            'Flotte 8,6 s auf 100 km/h und starker Durchzug',
            'Optionale 6-AT schaltet sanft ohne DKG-Ruckeln',
            'Großer 540–1.630-L-Kofferraum im Kombi-Heck',
            'Ruhiger Reisekomfort mit optionalen AGR-Sitzen',
            'Großes Gebrauchtangebot sorgt für faire Preise'
          ],
          ru: [
            'Бодрые 8,6 с до 100 км/ч и уверенный запас тяги',
            'Опциональный 6-АКПП плавнее сухого робота',
            'Огромный ровный багажник 540–1 630 л',
            'Комфортный ход и опциональные сиденья AGR',
            'Большой выбор на вторичке по выгодным ценам'
          ]
        },
        notableNegatives: {
          en: [
            'Early 2015–2017 units face LSPI risk on wrong oil',
            'Direct injection prone to carbon on short trips',
            'Rear-quarter view narrowed by sweeping estate pillars',
            '6-AT adds roughly 0.6 L/100 km in city traffic',
            'Resale trails VW Golf Variant / Škoda Octavia'
          ],
          de: [
            'Frühe 2015–2017er brauchen zwingend Dexos1 Gen2',
            'Direkteinspritzer neigt bei Kurzstrecke zu Verkokung',
            'Flache Heckfenster schränken Sicht schräg hinten ein',
            '6-AT verbraucht im Stadtverkehr rund 0,6 L mehr',
            'Restwert leicht unter Golf Variant / Octavia'
          ],
          ru: [
            'Ранние 2015–2017 г. чувствительны к маслу (LSPI)',
            'Прямой впрыск склонен к нагару на коротких поездках',
            'Широкие задние стойки снижают обзор назад-вбок',
            '6-АКПП добавляет около 0,6 л расхода в городе',
            'Ликвидность чуть ниже Golf Variant и Octavia'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.4L I4 Turbo DI (B14XFT / D14XFT)',
            de: '1.4L Reihenvierzylinder Turbo DI (B14XFT / D14XFT)',
            ru: '1.4L R4 Турбо DI (B14XFT / D14XFT)'
          },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,403 kg',
          sprint0100: '8.6 s',
          topSpeed: '215 km/h',
          peakTorque: '245 Nm @ 2,000–4,000 rpm',
          passingPunch: {
            en: 'Strong · Broad Power Band',
            de: 'Kräftig · Breites Drehzahlband',
            ru: 'Бодрая · Широкая полка тяги'
          },
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '48 L (~770 km)',
          euroNorm: 'Euro 6 / 6d-TEMP',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod',
          valueRetention: '@retMod'
        },
        subStats: {
          powertrainDurability: {
            score: 6.5,
            badges: {
              en: ['LSPI Watch (Pre-18)', 'Dexos1 Gen2 Only'],
              de: ['LSPI beachten', 'Nur Dexos1 Gen2'],
              ru: ['Риск LSPI', 'Только Dexos1 Gen2']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.4L Inline-4 Direct-Injection Turbo (B14XFT / D14XFT)',
                      de: '1.4L Reihenvierzylinder Turbo-DI (B14XFT / D14XFT)',
                      ru: '1.4L рядный 4-цил. турбо DI (B14XFT / D14XFT)'
                    }
                  },
                  { k: 'displacement', v: '1,399 cc' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } }
                ],
                note: {
                  en: 'Flagship volume petrol engine; strict Dexos1 Gen2 oil and Opel ECU update make a decisive durability difference.',
                  de: 'Volumen-Bestseller der Baureihe; Dexos1-Gen2-Öl und das Opel-Update entscheiden über die Langzeit-Haltbarkeit.',
                  ru: 'Главный массовый мотор линейки; масло Dexos1 Gen2 и заводское обновление ЭБУ критичны для ресурса.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: {
                specs: [
                  {
                    k: 'injectionSystem',
                    v: {
                      en: 'High-Pressure Direct Petrol Injection (GM SIDI)',
                      de: 'Hochdruck-Benzin-Direkteinspritzung (GM SIDI)',
                      ru: 'Прямой впрыск бензина высокого давления (GM SIDI)'
                    }
                  },
                  {
                    k: 'valveWash',
                    v: {
                      en: '✕ Bypassed (No fuel wash on intake valves)',
                      de: '✕ Keine Ventilspülung (Direkt in Brennraum)',
                      ru: '✕ Не омываются (впрыск прямо в цилиндр)'
                    }
                  }
                ],
                note: {
                  en: 'Always fill Dexos1 Gen2 / API SP oil and quality petrol to avoid LSPI knock events.',
                  de: 'Immer Dexos1 Gen2 / API SP und guten Kraftstoff tanken, um LSPI-Klopfen zu vermeiden.',
                  ru: 'Используйте только Dexos1 Gen2 / API SP и качественный бензин против детонации LSPI.'
                }
              }
            },
            dossier: {
              en: {
                headline: 'Best-Selling 150 HP All-Rounder — Verify Dexos1 Gen2 Oil History',
                strengths: [
                  'Effortless daily pace and 215 km/h top speed in a light 4.70 m estate.',
                  'Smooth optional GM 6T35 torque converter avoids dual-clutch maintenance surprises.'
                ],
                watchouts: [
                  'Pre-2018 B14XFT engines carry real LSPI piston-ring risk if run on non-Dexos1 Gen2 oil.',
                  'Hydraulic clutch slave cylinder leaks occur on some manual examples around 90–140k km.'
                ],
                beforeYouBuy: [
                  'Verify stamped annual oil changes using Dexos1 Gen2 specification.',
                  'Accelerate firmly from 2,000 rpm in 4th gear — zero knocking or hesitation allowed.',
                  'On manual cars, confirm crisp clutch return; on 6-AT, test warm D-to-R smoothness.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual Dexos1 Gen2 oil & filter change', cost: '€170–€240', ifIgnored: 'LSPI risk & varnish', damageCost: '€2,800+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & brake fluid service', cost: '€190–€280', ifIgnored: 'Misfires under full boost', damageCost: '€550–€950' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Coolant flange/thermostat & intake carbon check', cost: '€290–€460', ifIgnored: 'Rough idle & coolant leak', damageCost: '€950–€1,700' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch kit / slave cylinder (or 6-AT ATF flush)', cost: '€750–€1,150', ifIgnored: 'Pedal drop or harsh shifts', damageCost: '€1,400+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Dampers, drop links & rear brake discs', cost: '€520–€820', ifIgnored: 'MOT failure & poor grip', damageCost: '€1,100+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & cylinder compression test', cost: '€900–€1,450', ifIgnored: 'Piston ring or chain failure', damageCost: '€2,900–€4,800' }
                ]
              },
              de: {
                headline: 'Bestseller mit 150 PS — zwingend Dexos1-Gen2-Historie prüfen',
                strengths: [
                  'Souveräne Fahrleistungen (215 km/h) im leichten 4,70-m-Kombi.',
                  'Optionale GM-6T35-Wandlerautomatik läuft sanfter und langlebiger als Trocken-DKGs.'
                ],
                watchouts: [
                  'Frühe B14XFT vor 2018 zeigen reales LSPI-Risiko bei falschem Öl oder überzogenen Intervallen.',
                  'Nehmerzylinder der Kupplung wird bei manchen Handschaltern zwischen 90–140 Tkm undicht.'
                ],
                beforeYouBuy: [
                  'Rechnungen auf jährlichen Ölwechsel mit Dexos1-Gen2-Freigabe prüfen.',
                  'Im 4. Gang ab 2.000 U/min kräftig beschleunigen — kein Klingeln oder Ruckeln.',
                  'Bei Handschaltung Kupplungspedal-Rückstellung, bei 6-AT warmen D/R-Wechsel testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (Dexos1 Gen2)', cost: '170–240 €', ifIgnored: 'LSPI-Gefahr & Ablagerungen', damageCost: '2.800 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Iridium-Zündkerzen & Bremsflüssigkeit', cost: '190–280 €', ifIgnored: 'Aussetzer unter Ladedruck', damageCost: '550–950 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Thermostat/Flansch & Einlassventile prüfen', cost: '290–460 €', ifIgnored: 'Leck & unrunder Lauf', damageCost: '950–1.700 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung/Nehmerzylinder (oder ATF-Wechsel)', cost: '750–1.150 €', ifIgnored: 'Pedal-Ausfall / harte Schaltung', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Dämpfer, Koppelstangen & Bremse hinten', cost: '520–820 €', ifIgnored: 'HU-Mangel', damageCost: '1.100 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkette & Kompressionsprüfung', cost: '900–1.450 €', ifIgnored: 'Kolbenring- / Kettenschaden', damageCost: '2.900–4.800 €' }
                ]
              },
              ru: {
                headline: 'Бестселлер на 150 л.с. — строго проверьте масло Dexos1 Gen2',
                strengths: [
                  'Бодрая динамика и 215 км/ч в лёгком семейном универсале.',
                  'Опциональный гидроавтомат GM 6T35 комфортнее и проще сухого робота.'
                ],
                watchouts: [
                  'Ранние B14XFT до 2018 г. имеют реальный риск LSPI при неверном масле.',
                  'На механике к 90–140 тыс. км иногда подтекает выжимной цилиндр сцепления.'
                ],
                beforeYouBuy: [
                  'Убедитесь, что в сервисной истории указано масло Dexos1 Gen2.',
                  'Резко ускорьтесь с 2 000 об/мин на 4-й передаче без детонации и провалов.',
                  'На МКПП проверьте возврат педали сцепления; на 6-АКПП — плавность D/R на горячую.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла Dexos1 Gen2', cost: '€170–240', ifIgnored: 'Риск LSPI и нагар', damageCost: '€2 800+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Иридиевые свечи и тормозная жидкость', cost: '€190–280', ifIgnored: 'Пропуски под нагрузкой', damageCost: '€550–950' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Термостат, фланец и осмотр впуска', cost: '€290–460', ifIgnored: 'Течь и неровный ход', damageCost: '€950–1 700' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление/выжимной (или масло 6-АКПП)', cost: '€750–1 150', ifIgnored: 'Провал педали / рывки', damageCost: '€1 400+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Амортизаторы, стойки и задние диски', cost: '€520–820', ifIgnored: 'Провал техосмотра', damageCost: '€1 100+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Цепь ГРМ и замер компрессии', cost: '€900–1 450', ifIgnored: 'Поломка поршней / цепи', damageCost: '€2 900–4 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Smooth 6-MT', '6-AT Option'], de: ['Leichte 6-Gang', '6-AT optional'], ru: ['Чёткая 6-МКПП', 'Опция 6-АКПП'] } },
          buildQualityRust: { score: 7.3, badges: { en: ['Galvanized Shell', 'Light Chassis'], de: ['Verzinkter Aufbau', 'Leichtes Chassis'], ru: ['Оцинковка', 'Лёгкий кузов'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Electrics', 'Check Display'], de: ['Solide Basis', 'Display prüfen'], ru: ['Надёжная база', 'Проверьте экран'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Quiet 6-MT Cruise', 'AGR Option'], de: ['Ruhig auf AB', 'AGR-Option'], ru: ['Тихая трасса', 'Опция AGR'] } },
          interiorQualityFeatures: { score: 7.0, badges: { en: ['Physical Dials', 'CarPlay / Android'], de: ['Echte Tasten', 'CarPlay / Android'], ru: ['Физ. кнопки', 'CarPlay / Android'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.05m Turning', 'Long Estate Rear'], de: ['11,05m Wendekreis', 'Langes Kombi-Heck'], ru: ['Разворот 11,05м', 'Длинный универсал'] } },
          safetyProtection: { score: 7.5, badges: { en: ['5★ Euro NCAP', 'Opt. Matrix LED'], de: ['5★ Euro NCAP', 'Opt. Matrix-LED'], ru: ['5★ Euro NCAP', 'Опц. Matrix LED'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['Generous Rear', 'AGR Option'], de: ['Viel Fondplatz', 'AGR-Option'], ru: ['Просторный ряд', 'Опция AGR'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['540–1,630L Boot', 'Flat Floor'], de: ['540–1.630L Kofferraum', 'Ebener Boden'], ru: ['Багажник 540–1 630л', 'Ровный пол'] } },
          payloadTowing: { score: 7.6, badges: { en: ['1,403 kg Braked', '75 kg Roof'], de: ['1.403 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 403 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 7.2, badges: { en: ['8.6s 0–100 km/h', '215 km/h'], de: ['8,6s 0–100 km/h', '215 km/h'], ru: ['8,6с до 100 км/ч', '215 км/ч'] } },
          midRangeTorquePassing: { score: 6.7, badges: { en: ['245 Nm Turbo', 'Broad Band'], de: ['245 Nm Turbo', 'Breites Band'], ru: ['245 Н·м турбо', 'Широкая полка'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Light Chassis', 'Composed'], de: ['Leichtfüßig', 'Spurtreu'], ru: ['Лёгкое шасси', 'Собранный ход'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.8m', 'Easy Pedal'], de: ['4× Scheiben · ~35,8m', 'Gut dosierbar'], ru: ['4× диски · ~35,8м', 'Понятная педаль'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '48L Tank'], de: ['5,8–6,6 L/100km', '48L Tank'], ru: ['5,8–6,6 л/100 км', 'Бак 48 л'] } },
          taxInsuranceNorm: { score: 7.6, badges: { en: ['Euro 6', 'Low–Mod Class'], de: ['Euro 6', 'Günstige Klasse'], ru: ['Euro 6', 'Умеренный налог'] } },
          maintenanceRepairCosts: { score: 7.0,
            badges: { en: ['Dexos1 Required', 'Moderate Parts'], de: ['Dexos1 Pflicht', 'Faire Teile'], ru: ['Нужен Dexos1', 'Умеренное ТО'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' },
                  action: { en: 'Dexos1 Gen2 synthetic oil & filter (LSPI prevention)', de: 'Dexos1-Gen2-Ölwechsel (LSPI-Schutz)', ru: 'Масло Dexos1 Gen2 (защита от LSPI)' },
                  cost: '€160–€220'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Iridium spark plugs & brake fluid service', de: 'Iridium-Zündkerzen & Bremsflüssigkeit', ru: 'Иридиевые свечи и тормозная жидкость' },
                  cost: '€200–€280'
                }
              ],
              critical: [
                {
                  when: { en: '60,000–130,000 km', de: '60.000–130.000 km', ru: '60–130 тыс. км' },
                  action: { en: 'LSPI piston-ring damage (pre-2018 wrong oil)', de: 'LSPI-Kolbenringschaden (falsches Öl)', ru: 'Поломка поршня от LSPI (неверное масло)' },
                  cost: '€2,800–€4,500',
                  risk: { en: 'Loss of compression & misfiring cylinder', de: 'Kompressionsverlust & Motorschaden', ru: 'Потеря компрессии и капремонт' },
                  damage: '€3,500–€5,200'
                },
                {
                  when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' },
                  action: { en: 'Clutch master/slave cylinder leak (manual)', de: 'Kupplungsgeber-/Nehmerzylinder undicht', ru: 'Течь цилиндра сцепления (МКПП)' },
                  cost: '€320–€580',
                  risk: { en: 'Clutch pedal stays on floor', de: 'Kupplungspedal fällt durch', ru: 'Провал педали сцепления' },
                  damage: '€650–€950'
                }
              ]
            }
          },
          depreciationResale: { score: 7.2, badges: { en: ['Top Demand', 'Strong Value'], de: ['Sehr gefragt', 'Hoher Nutzwert'], ru: ['Лучший спрос', 'Выгодный выбор'] } }
        }
      },

      {
        id: '1.6-turbo-200',
        defaultGearboxId: '6-mt-m32',
        gearboxes: [
          { id: '6-mt-m32', isDefault: true },
          {
            id: '6-at-6t45',
            estUsedPrice: '€13,900',
            specOverrides: {
              sprint0100: '7.6 s',
              topSpeed: '235 km/h',
              realWorldFuel: '7.1–8.1 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.4, badges: { en: ['7.6s 0–100 km/h', '235 km/h'], de: ['7,6s 0–100 km/h', '235 km/h'], ru: ['7,6с до 100 км/ч', '235 км/ч'] } },
              efficiencyFuel: { score: 6.0, badges: { en: ['7.1–8.1 L/100km', '48L Tank'], de: ['7,1–8,1 L/100km', '48L Tank'], ru: ['7,1–8,1 л/100 км', 'Бак 48 л'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-perf',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 200,
        drivetrain: 'FWD',
        engineBadge: '1.6L Turbo • 200 HP',
        engineSubLabel: {
          en: '1.6L 4-Cyl SIDI Turbo (04/2016–07/2019) • 6-MT / 6-AT • 300 Nm',
          de: '1.6L 4-Zyl. SIDI Turbo (04/2016–07/2019) • 6-Gang / 6-AT • 300 Nm',
          ru: '1.6L 4-цил. SIDI Турбо (04/2016–07/2019) • 6-МКПП / 6-АКПП • 300 Н·м'
        },
        originalMsrp: { en: '€26,410 New', de: '26.410 € Neu', ru: '€26 410 новый' },
        estUsedPrice: '€13,200',
        perkLabel: {
          en: 'Flagship 200 HP Estate • Watt’s Link Rear Axle',
          de: 'Top-Benziner mit 200 PS • Watt-Gestänge-HA',
          ru: 'Флагман 200 л.с. • Механизм Уатта сзади'
        },
        remarkablePositives: {
          en: [
            'Robust 1.6L SIDI block with 300 Nm punch',
            'Fast 7.2 s sprint and 235 km/h autobahn cruise',
            'Standard Watt’s link rear axle sharpens handling',
            'Practical 540–1,630 L flat Sports Tourer boot',
            'Rare sleeper estate with strong value vs rivals'
          ],
          de: [
            'Robuster 1.6L-SIDI-Block mit satten 300 Nm',
            'Schnelle 7,2 s auf 100 km/h und 235 km/h Vmax',
            'Watt-Gestänge-Hinterachse sorgt für hohe Stabilität',
            'Großer 540–1.630-L-Kofferraum bleibt voll nutzbar',
            'Unauffälliger Reise-Kombi mit starkem Preis-Wert'
          ],
          ru: [
            'Крепкий блок 1.6L SIDI с тягой 300 Н·м',
            'Быстрые 7,2 с до 100 км/ч и 235 км/ч',
            'Механизм Уатта сзади повышает устойчивость',
            'Полный объём багажника 540–1 630 л',
            'Быстрый универсал-слипер по выгодной цене'
          ]
        },
        notableNegatives: {
          en: [
            'M32 manual bearings need listening on 5th/6th gear',
            'Fuel consumption climbs near 7.3 L/100 km real world',
            'Higher insurance and tax class than 1.4 Turbo',
            '48 L fuel tank limits fast autobahn range',
            'Firm suspension on 18" wheels over rough streets'
          ],
          de: [
            'M32-Schaltgetriebe auf Lagergeräusche prüfen',
            'Praxisverbrauch steigt auf rund 7,3 L/100 km',
            'Höhere Steuer & Versicherung als beim 1.4 Turbo',
            '48-L-Tank begrenzt schnelle Autobahn-Reichweite',
            'Mit 18-Zoll-Rädern straff auf schlechten Straßen'
          ],
          ru: [
            'МКПП M32 требует проверки подшипников 5–6 передач',
            'Реальный расход около 7,3 л/100 км',
            'Выше налог и страховка относительно 1.4 Turbo',
            'Бак 48 л ограничивает запас хода на быстрой трассе',
            'Жёстковата на 18-дюймовых дисках в городе'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.6L I4 SIDI Turbo (B16SHT / D16SHT)',
            de: '1.6L Reihenvierzylinder SIDI Turbo (B16SHT / D16SHT)',
            ru: '1.6L R4 SIDI Турбо (B16SHT / D16SHT)'
          },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,700 kg',
          sprint0100: '7.2 s',
          topSpeed: '235 km/h',
          peakTorque: '300 Nm @ 1,700–4,700 rpm',
          passingPunch: {
            en: 'Effortless · Strong Autobahn Pull',
            de: 'Mühelos · Starker Autobahn-Durchzug',
            ru: 'Лёгкий · Отличный запас на трассе'
          },
          realWorldFuel: '6.8–7.8 L/100km',
          tankRange: '48 L (~660 km)',
          euroNorm: 'Euro 6 / 6d-TEMP',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod',
          valueRetention: '@retHigh',
          resaleDemand: '@demNiche'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: {
              en: ['Strong 1.6L SIDI', 'Proven Chain'],
              de: ['Robuster 1.6 SIDI', 'Solide Kette'],
              ru: ['Крепкий 1.6 SIDI', 'Надёжная цепь']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.6L Inline-4 SIDI Turbo (B16SHT / D16SHT)',
                      de: '1.6L Reihenvierzylinder SIDI Turbo (B16SHT / D16SHT)',
                      ru: '1.6L рядный 4-цил. SIDI турбо (B16SHT / D16SHT)'
                    }
                  },
                  { k: 'displacement', v: '1,598 cc' },
                  { k: 'output', v: { en: '147 kW (200 HP)', de: '147 kW (200 PS)', ru: '147 кВт (200 л.с.)' } }
                ],
                note: {
                  en: 'Substantially stronger and less LSPI-prone than the 1.4T; responds well to Super Plus (98 RON) and 10k km oil changes.',
                  de: 'Deutlich robuster und unempfindlicher als der 1.4T; liebt Super Plus (98 ROZ) und 10-Tkm-Ölwechsel.',
                  ru: 'Заметно крепче и надёжнее раннего 1.4T; любит 98-й бензин и замену масла раз в 10 тыс. км.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: {
                specs: [
                  {
                    k: 'injectionSystem',
                    v: {
                      en: 'High-Pressure Direct Petrol Injection (GM SIDI)',
                      de: 'Hochdruck-Benzin-Direkteinspritzung (GM SIDI)',
                      ru: 'Прямой впрыск бензина высокого давления (GM SIDI)'
                    }
                  },
                  {
                    k: 'valveWash',
                    v: {
                      en: '✕ Bypassed (No fuel wash on intake valves)',
                      de: '✕ Keine Ventilspülung (Direkt in Brennraum)',
                      ru: '✕ Не омываются (впрыск прямо в цилиндр)'
                    }
                  }
                ],
                note: {
                  en: 'Occasional spirited motorway runs and quality high-octane fuel keep valves cleaner.',
                  de: 'Gelegentliche Autobahnfahrten und hochwertiger Kraftstoff halten die Ventile sauberer.',
                  ru: 'Регулярная трасса и качественное топливо помогают снижать нагар на клапанах.'
                }
              }
            },
            dossier: {
              en: {
                headline: 'Fast, Underrated 1.6 SIDI Flagship — Watch the M32 Bearings',
                strengths: [
                  'Cast-iron block with healthy cooling reserves and fewer piston complaints than 1.4T.',
                  'Watt’s link rear axle gives planted stability at high autobahn speeds.'
                ],
                watchouts: [
                  'Listen carefully to the M32 manual in 5th/6th gear for bearing whine or shifter movement.',
                  'Turbo oil lines and coolant hoses age faster on heat-cycled examples.'
                ],
                beforeYouBuy: [
                  'Drive at 60–90 km/h in 5th and 6th gear listening for whining gearbox bearings.',
                  'Check exhaust tip for excessive soot and confirm warm-down care from owner.',
                  'Verify tyres match evenly — 200 hp wears front tyres rapidly.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Full-synthetic oil every 10–12k km', cost: '€180–€250', ifIgnored: 'Turbo bearing wear', damageCost: '€1,400+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & brake fluid flush', cost: '€210–€300', ifIgnored: 'High-boost misfires', damageCost: '€650–€1,100' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Coolant hoses, thermostat & intake check', cost: '€320–€520', ifIgnored: 'Overheating under load', damageCost: '€1,100–€2,000' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'M32 bearing refresh / clutch & DMF kit', cost: '€950–€1,650', ifIgnored: 'Gearbox bearing failure', damageCost: '€2,400+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Watt’s link bushes, dampers & large brakes', cost: '€640–€980', ifIgnored: 'Unstable rear & MOT failure', damageCost: '€1,300+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain & turbocharger inspection', cost: '€980–€1,600', ifIgnored: 'Boost loss or chain stretch', damageCost: '€2,800–€4,400' }
                ]
              },
              de: {
                headline: 'Unterschätzter 200-PS-Kombi — M32-Getriebelager genau prüfen',
                strengths: [
                  'Standfester Motor mit guten Reserven und deutlich weniger LSPI-Problemen als der 1.4T.',
                  'Watt-Gestänge an der Hinterachse sorgt für sehr ruhiges Hochgeschwindigkeits-Tempo.'
                ],
                watchouts: [
                  'Bei M32-Schaltgetrieben auf Heulen oder Schalthebel-Bewegung im 5./6. Gang achten.',
                  'Turbo-Ölleitungen und Kühlwasserschläuche altern durch höhere Temperatur schneller.'
                ],
                beforeYouBuy: [
                  'Im 5. und 6. Gang bei 60–90 km/h genau auf Getriebelager-Jaulen achten.',
                  'Nachfragen, ob der Motor warm-/kaltgefahren und mit Super Plus betrieben wurde.',
                  'Vorderreifen und Bremsscheiben auf sportbedingten Verschleiß prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel alle 10–12 Tkm (Vollsynthetik)', cost: '180–250 €', ifIgnored: 'Turbo-Lagerverschleiß', damageCost: '1.400 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Iridium-Kerzen & Bremsflüssigkeit', cost: '210–300 €', ifIgnored: 'Zündaussetzer unter Ladedruck', damageCost: '650–1.100 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Kühlmittelschläuche, Thermostat & Einlass', cost: '320–520 €', ifIgnored: 'Überhitzung unter Last', damageCost: '1.100–2.000 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'M32-Lagerrevision / Kupplung & ZMS', cost: '950–1.650 €', ifIgnored: 'Getriebeschaden', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Watt-Gestänge-Buchsen, Dämpfer & Bremsen', cost: '640–980 €', ifIgnored: 'Unruhiges Heck / HU-Mangel', damageCost: '1.300 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkette & Turbolader-Revision', cost: '980–1.600 €', ifIgnored: 'Ladedruckverlust / Kettenlängung', damageCost: '2.800–4.400 €' }
                ]
              },
              ru: {
                headline: 'Быстрый недооценённый 1.6 SIDI — слушайте подшипники МКПП M32',
                strengths: [
                  'Крепкий блок с запасом охлаждения и меньшим риском LSPI, чем у 1.4T.',
                  'Механизм Уатта сзади даёт высокую стабильность на высокой скорости.'
                ],
                watchouts: [
                  'На МКПП M32 внимательно слушайте вой подшипников на 5-й и 6-й передачах.',
                  'Маслопроводы турбины и патрубки охлаждения стареют быстрее от температуры.'
                ],
                beforeYouBuy: [
                  'Проедьте 60–90 км/ч на 5–6 передаче, прислушиваясь к вою коробки.',
                  'Уточните, грели ли мотор и давали ли остыть турбине после трассы.',
                  'Проверьте износ передних шин и тормозных дисков.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Синтетическое масло каждые 10–12 тыс. км', cost: '€180–250', ifIgnored: 'Износ подшипников турбины', damageCost: '€1 400+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Иридиевые свечи и тормозная жидкость', cost: '€210–300', ifIgnored: 'Пропуски под наддувом', damageCost: '€650–1 100' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Патрубки, термостат и осмотр впуска', cost: '€320–520', ifIgnored: 'Перегрев под нагрузкой', damageCost: '€1 100–2 000' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Подшипники M32 / сцепление и маховик', cost: '€950–1 650', ifIgnored: 'Поломка МКПП', damageCost: '€2 400+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Сайлентблоки механизма Уатта и тормоза', cost: '€640–980', ifIgnored: 'Нестабильная корма', damageCost: '€1 300+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Цепь ГРМ и диагностика турбины', cost: '€980–1 600', ifIgnored: 'Потеря наддува / цепи', damageCost: '€2 800–4 400' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.9, badges: { en: ['M32 Bearing Check', '6-AT Option'], de: ['M32-Lager prüfen', '6-AT optional'], ru: ['Подшипники M32', 'Опция 6-АКПП'] } },
          buildQualityRust: { score: 7.3, badges: { en: ['Galvanized Shell', 'Watt’s Link HA'], de: ['Verzinkter Aufbau', 'Watt-Gestänge'], ru: ['Оцинковка', 'Механизм Уатта'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Electrics', 'Check Display'], de: ['Solide Basis', 'Display prüfen'], ru: ['Надёжная база', 'Проверьте экран'] } },
          rideNoiseComfort: { score: 7.1, badges: { en: ['Firm Sport Bias', 'Quiet Cruise'], de: ['Straffer abgestimmt', 'Ruhig auf AB'], ru: ['Собраннее ход', 'Тихая трасса'] } },
          interiorQualityFeatures: { score: 7.2, badges: { en: ['Physical Dials', 'High-Spec Trims'], de: ['Echte Tasten', 'Gute Ausstattung'], ru: ['Физ. кнопки', 'Богатые версии'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.05m Turning', 'Long Estate Rear'], de: ['11,05m Wendekreis', 'Langes Kombi-Heck'], ru: ['Разворот 11,05м', 'Длинный универсал'] } },
          safetyProtection: { score: 7.6, badges: { en: ['5★ Euro NCAP', 'Opt. Matrix LED'], de: ['5★ Euro NCAP', 'Opt. Matrix-LED'], ru: ['5★ Euro NCAP', 'Опц. Matrix LED'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['Generous Rear', 'AGR Option'], de: ['Viel Fondplatz', 'AGR-Option'], ru: ['Просторный ряд', 'Опция AGR'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['540–1,630L Boot', 'Flat Floor'], de: ['540–1.630L Kofferraum', 'Ebener Boden'], ru: ['Багажник 540–1 630л', 'Ровный пол'] } },
          payloadTowing: { score: 8.2, badges: { en: ['1,700 kg Braked', '75 kg Roof'], de: ['1.700 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 700 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 8.4, badges: { en: ['7.2s 0–100 km/h', '235 km/h'], de: ['7,2s 0–100 km/h', '235 km/h'], ru: ['7,2с до 100 км/ч', '235 км/ч'] } },
          midRangeTorquePassing: { score: 7.6, badges: { en: ['300 Nm Turbo', 'Effortless Pass'], de: ['300 Nm Turbo', 'Starker Durchzug'], ru: ['300 Н·м турбо', 'Лёгкий обгон'] } },
          handlingAgility: { score: 7.8, badges: { en: ['Watt’s Link HA', 'Planted Grip'], de: ['Watt-Gestänge', 'Hohe Stabilität'], ru: ['Механизм Уатта', 'Уверенный держак'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['Larger Discs', 'Strong Bite'], de: ['Große Scheiben', 'Fester Biss'], ru: ['Крупные диски', 'Цепкие тормоза'] } },
          efficiencyFuel: { score: 6.3, badges: { en: ['6.8–7.8 L/100km', '48L Tank'], de: ['6,8–7,8 L/100km', '48L Tank'], ru: ['6,8–7,8 л/100 км', 'Бак 48 л'] } },
          taxInsuranceNorm: { score: 6.6, badges: { en: ['Euro 6', 'Moderate Class'], de: ['Euro 6', 'Mittlere Klasse'], ru: ['Euro 6', 'Выше налог'] } },
          maintenanceRepairCosts: { score: 7.2,
            badges: { en: ['M32 Bearing Fund', 'Premium Fuel'], de: ['M32-Rücklage', 'Super Plus'], ru: ['Бюджет на M32', 'АИ-98 желат.'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '12,000 km / 1 yr', de: '12.000 km / 1 Jahr', ru: '12 000 км / 1 год' },
                  action: { en: 'Full-synthetic oil & filter (turbo protection)', de: 'Vollsynthetik-Ölwechsel (Turboschutz)', ru: 'Синтетическое масло (защита турбо)' },
                  cost: '€170–€240'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Iridium spark plugs & gearbox oil refresh', de: 'Iridium-Kerzen & Getriebeölwechsel', ru: 'Свечи зажигания и масло МКПП' },
                  cost: '€240–€340'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'M32 manual 5th/6th gear bearing rebuild', de: 'M32-Getriebelager-Instandsetzung (5./6. Gang)', ru: 'Ремонт подшипников МКПП M32' },
                  cost: '€850–€1,450',
                  risk: { en: 'Progressive whine & housing damage', de: 'Lagerschaden & Gehäuseriss', ru: 'Разрушение подшипника и корпуса' },
                  damage: '€2,200–€3,100'
                },
                {
                  when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' },
                  action: { en: 'Turbo oil feed/return line seepage', de: 'Turbo-Ölleitung undicht', ru: 'Течь маслопровода турбины' },
                  cost: '€240–€420',
                  risk: { en: 'Oil starvation or bay smoke', de: 'Ölmangel oder Rauch im Motorraum', ru: 'Масляное голодание турбины' },
                  damage: '€1,500–€2,600'
                }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Enthusiast Appeal', 'Strong Retention'], de: ['Liebhaber-Reiz', 'Guter Werterhalt'], ru: ['Редкий спрос', 'Хорошо держит цену'] } }
        }
      },
      {
        id: '1.6-cdti-110',
        defaultGearboxId: '6-mt-m32',
        gearboxes: [{ id: '6-mt-m32', isDefault: true }],
        buyerFitGroup: 'diesel-16-cdti',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 110,
        drivetrain: 'FWD',
        engineBadge: '1.6L CDTI • 110 HP',
        engineSubLabel: {
          en: '1.6L Common-Rail Diesel (10/2015–07/2019) • 6-MT • 300 Nm',
          de: '1.6L Common-Rail-Diesel (10/2015–07/2019) • 6-Gang • 300 Nm',
          ru: '1.6L Common-Rail Дизель (10/2015–07/2019) • 6-МКПП • 300 Н·м'
        },
        originalMsrp: { en: '€21,810 New', de: '21.810 € Neu', ru: '€21 810 новый' },
        estUsedPrice: '€9,200',
        perkLabel: {
          en: 'Whisper-Quiet 1.6 Diesel • ~4.5 L/100 km',
          de: 'Leiser 1.6-Diesel • ~4,5 L/100 km Praxis',
          ru: 'Тихий дизель 1.6 • ~4,5 л/100 км'
        },
        remarkablePositives: {
          en: [
            'Very low real-world fuel burn near 4.5 L/100 km',
            'Strong 300 Nm torque pulls easily on motorway',
            'Quiet, refined aluminium block for a diesel',
            'Huge 540–1,630 L flat Sports Tourer luggage bay',
            'Outstanding 1,000+ km range on a single 48 L tank'
          ],
          de: [
            'Sehr niedriger Verbrauch um 4,5 L/100 km',
            'Kräftige 300 Nm für entspanntes Autobahntempo',
            'Für einen Diesel auffallend ruhiger Alublock',
            'Großer 540–1.630-L-Kofferraum im Kombi-Heck',
            'Über 1.000 km Reichweite mit einer Tankfüllung'
          ],
          ru: [
            'Очень низкий реальный расход около 4,5 л/100 км',
            'Тяговитые 300 Н·м для спокойной трассы',
            'Необычно тихий алюминиевый дизель',
            'Огромный ровный багажник 540–1 630 л',
            'Запас хода более 1 000 км на одном баке 48 л'
          ]
        },
        notableNegatives: {
          en: [
            'Rear-mounted timing chain needs gearbox-out repair',
            'Cold-start chain rattle common around 100–160k km',
            'M32 manual bearings warrant a listening test',
            'Euro 6 diesel tax higher than petrol equivalents',
            'Short city trips clog DPF and EGR valve rapidly'
          ],
          de: [
            'Getriebeseitige Steuerkette erfordert hohen Aufwand',
            'Kaltstart-Rasseln tritt oft bei 100–160 Tkm auf',
            'M32-Schaltgetriebe auf Lagergeräusche prüfen',
            'Höhere Kfz-Steuer als bei Benzinern',
            'Kurzstrecken belasten DPF und AGR spürbar'
          ],
          ru: [
            'Задняя цепь ГРМ требует снятия КПП при замене',
            'Стрекот цепи на холодную к 100–160 тыс. км',
            'МКПП M32 требует проверки подшипников',
            'Налог выше, чем у бензиновых версий',
            'Короткие поездки быстро забивают DPF и ЕГР'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.6L I4 CDTI (B16DTE / D16DTE)',
            de: '1.6L Reihenvierzylinder CDTI (B16DTE / D16DTE)',
            ru: '1.6L R4 CDTI (B16DTE / D16DTE)'
          },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,403 kg',
          sprint0100: '11.4 s',
          topSpeed: '195 km/h',
          peakTorque: '300 Nm @ 1,750–2,000 rpm',
          passingPunch: {
            en: 'Strong Low-Rev Diesel Pull',
            de: 'Kräftiger Diesel-Durchzug untenrum',
            ru: 'Плотная дизельная тяга с низов'
          },
          realWorldFuel: '4.1–4.9 L/100km',
          tankRange: '48 L (~1,060 km)',
          euroNorm: 'Euro 6 / 6d-TEMP',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod',
          valueRetention: '@retMod'
        },
        subStats: {
          powertrainDurability: {
            score: 5.9,
            badges: {
              en: ['Rear Chain Watch', 'Strong MPG Block'],
              de: ['Hintere Kette prüfen', 'Sparsamer Block'],
              ru: ['Задняя цепь ГРМ', 'Экономичный блок']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.6L Inline-4 CDTI Common-Rail Diesel (B16DTE / D16DTE)',
                      de: '1.6L Reihenvierzylinder CDTI Diesel (B16DTE / D16DTE)',
                      ru: '1.6L рядный 4-цил. CDTI дизель (B16DTE / D16DTE)'
                    }
                  },
                  { k: 'displacement', v: '1,598 cc' },
                  { k: 'output', v: { en: '81 kW (110 HP)', de: '81 kW (110 PS)', ru: '81 кВт (110 л.с.)' } }
                ],
                note: {
                  en: 'Refined aluminium "Whisper Diesel" with rear-mounted timing chain; chain tensioner rattle is the main ownership risk.',
                  de: 'Ruhiger „Flüsterdiesel“ aus Aluminium — größtes Kostenrisiko ist die getriebeseitige Steuerkette samt Spanner.',
                  ru: 'Тихий алюминиевый дизель; главный риск — натяжитель задней цепи ГРМ со стороны КПП.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Ultra-Frugal Whisper Diesel — Listen Closely for Rear Chain Rattle',
                strengths: [
                  'Outstanding real-world economy (~4.5 L/100 km) and hushed cruising tone.',
                  'Sturdy common-rail injectors and healthy bottom-end durability.'
                ],
                watchouts: [
                  'Rear-mounted timing chain sits between engine and gearbox — replacement costs €1,400–€2,100.',
                  'Later updated gasket/tensioner revision reduces rattle, so ask for documented chain work.'
                ],
                beforeYouBuy: [
                  'Perform a dead-cold start and listen 5 seconds for loud metallic rattling behind the engine.',
                  'Ask for invoices showing timing chain / tensioner replacement or updated gasket.',
                  'Check exhaust pipe and dashboard for DPF regeneration or AdBlue/NOx warnings.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (Dexos2) & fuel filter', cost: '€180–€260', ifIgnored: 'Chain tensioner drain-back', damageCost: '€1,600+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Glow plugs check & DPF ash inspection', cost: '€190–€320', ifIgnored: 'Hard cold starts & clogged DPF', damageCost: '€900–€1,600' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Timing chain tensioner gasket / kit check', cost: '€1,350–€1,950', ifIgnored: 'Chain slap or jump', damageCost: '€3,500+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch, DMF & M32 gearbox bearing check', cost: '€1,100–€1,650', ifIgnored: 'Bearing failure & vibration', damageCost: '€2,400+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'EGR cooler cleaning, dampers & rear brakes', cost: '€580–€950', ifIgnored: 'Limp mode & MOT failure', damageCost: '€1,300+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF professional clean & injector test', cost: '€650–€1,200', ifIgnored: 'Exhaust backpressure damage', damageCost: '€2,200–€3,400' }
                ]
              },
              de: {
                headline: 'Sparsamer Flüsterdiesel — unbedingt auf hintere Steuerkette achten',
                strengths: [
                  'Extrem niedriger Praxisverbrauch (~4,5 L/100 km) und ruhige Akustik.',
                  'Langlebige Injektoren und angenehmes Drehmoment für Langstrecken.'
                ],
                watchouts: [
                  'Die getriebeseitige Steuerkette erfordert beim Wechsel Getriebe-Ausbau (1.400–2.100 €).',
                  'Ohne geänderte Spanner-Dichtung rasselt die Kette beim Kaltstart oft spürbar.'
                ],
                beforeYouBuy: [
                  'Motor eiskalt starten und 5 Sekunden auf metallisches Rasseln an der Rückseite hören.',
                  'Nach Belegen für gewechselte Steuerkette oder geänderte Spanner-Dichtung fragen.',
                  'Auf Meldungen zu DPF-Regeneration oder NOx-Sensoren achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (Dexos2) & Dieselfilter', cost: '180–260 €', ifIgnored: 'Spanner-Entleerung', damageCost: '1.600 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Glühkerzen & DPF-Aschebeladung prüfen', cost: '190–320 €', ifIgnored: 'Schwerer Kaltstart / DPF voll', damageCost: '900–1.600 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Steuerkette hinten / Spanner-Dichtung', cost: '1.350–1.950 €', ifIgnored: 'Kettenübersprung', damageCost: '3.500 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung, ZMS & M32-Lager prüfen', cost: '1.100–1.650 €', ifIgnored: 'Getriebeschaden', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'AGR-Kühler reinigen, Dämpfer & Bremsen', cost: '580–950 €', ifIgnored: 'Notlauf / HU-Mangel', damageCost: '1.300 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Reinigung & Injektor-Rücklaufprüfung', cost: '650–1.200 €', ifIgnored: 'Abgasstau / Turboschaden', damageCost: '2.200–3.400 €' }
                ]
              },
              ru: {
                headline: 'Тихий и экономичный дизель — слушайте заднюю цепь ГРМ',
                strengths: [
                  'Очень низкий расход (~4,5 л/100 км) и мягкий звук работы.',
                  'Живучие форсунки и отличная тяга для трассовых пробегов.'
                ],
                watchouts: [
                  'Задняя цепь ГРМ стоит со стороны КПП — замена обходится в €1 400–2 100.',
                  'Без обновлённой прокладки натяжителя цепь часто гремит при холодном пуске.'
                ],
                beforeYouBuy: [
                  'Сделайте холодный пуск и послушайте первые 5 секунд со стороны КПП.',
                  'Спросите документы о замене цепи или обновлённой прокладке натяжителя.',
                  'Проверьте отсутствие ошибок по DPF и датчикам NOx.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла Dexos2 и топливного фильтра', cost: '€180–260', ifIgnored: 'Износ натяжителя цепи', damageCost: '€1 600+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Проверка свечей накала и золы в DPF', cost: '€190–320', ifIgnored: 'Тяжёлый запуск / забитый DPF', damageCost: '€900–1 600' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Замена задней цепи ГРМ / прокладки натяжителя', cost: '€1 350–1 950', ifIgnored: 'Перескок цепи', damageCost: '€3 500+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление, ДММ и проверка подшипников M32', cost: '€1 100–1 650', ifIgnored: 'Поломка КПП', damageCost: '€2 400+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Чистка ЕГР, амортизаторы и задние тормоза', cost: '€580–950', ifIgnored: 'Аварийный режим / ТО', damageCost: '€1 300+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Мойка сажевого фильтра DPF и проверка форсунок', cost: '€650–1 200', ifIgnored: 'Подпор газов / износ турбо', damageCost: '€2 200–3 400' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.9, badges: { en: ['M32 Bearing Check', 'Long 6th Gear'], de: ['M32-Lager prüfen', 'Langer 6. Gang'], ru: ['Подшипники M32', 'Длинная 6-я'] } },
          buildQualityRust: { score: 7.3, badges: { en: ['Galvanized Shell', 'Light Chassis'], de: ['Verzinkter Aufbau', 'Leichtes Chassis'], ru: ['Оцинковка', 'Лёгкий кузов'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['NOx Sensor Check', 'Solid Core'], de: ['NOx-Sensor prüfen', 'Solide Basis'], ru: ['Проверка NOx', 'Надёжная база'] } },
          rideNoiseComfort: { score: 7.3, badges: { en: ['Quiet Diesel', 'AGR Option'], de: ['Leiser Diesel', 'AGR-Option'], ru: ['Тихий дизель', 'Опция AGR'] } },
          interiorQualityFeatures: { score: 7.0, badges: { en: ['Physical Dials', 'CarPlay / Android'], de: ['Echte Tasten', 'CarPlay / Android'], ru: ['Физ. кнопки', 'CarPlay / Android'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.05m Turning', 'Long Estate Rear'], de: ['11,05m Wendekreis', 'Langes Kombi-Heck'], ru: ['Разворот 11,05м', 'Длинный универсал'] } },
          safetyProtection: { score: 7.5, badges: { en: ['5★ Euro NCAP', 'Opt. Matrix LED'], de: ['5★ Euro NCAP', 'Opt. Matrix-LED'], ru: ['5★ Euro NCAP', 'Опц. Matrix LED'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['Generous Rear', 'AGR Option'], de: ['Viel Fondplatz', 'AGR-Option'], ru: ['Просторный ряд', 'Опция AGR'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['540–1,630L Boot', 'Flat Floor'], de: ['540–1.630L Kofferraum', 'Ebener Boden'], ru: ['Багажник 540–1 630л', 'Ровный пол'] } },
          payloadTowing: { score: 7.6, badges: { en: ['1,403 kg Braked', '75 kg Roof'], de: ['1.403 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 403 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 5.2, badges: { en: ['11.4s 0–100 km/h', '195 km/h'], de: ['11,4s 0–100 km/h', '195 km/h'], ru: ['11,4с до 100 км/ч', '195 км/ч'] } },
          midRangeTorquePassing: { score: 7.6, badges: { en: ['300 Nm Diesel', 'Easy Cruise'], de: ['300 Nm Diesel', 'Entspannte Fahrt'], ru: ['300 Н·м дизель', 'Лёгкий крейсер'] } },
          handlingAgility: { score: 7.1, badges: { en: ['Predictable', 'Light Steering'], de: ['Berechenbar', 'Leichte Lenkung'], ru: ['Предсказуемое', 'Лёгкий руль'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~36m', 'Easy Pedal'], de: ['4× Scheiben · ~36m', 'Gut dosierbar'], ru: ['4× диски · ~36м', 'Понятная педаль'] } },
          efficiencyFuel: { score: 9.1, badges: { en: ['4.1–4.9 L/100km', '1,060 km Range'], de: ['4,1–4,9 L/100km', '1.060 km Reichw.'], ru: ['4,1–4,9 л/100 км', 'Запас 1 060 км'] } },
          taxInsuranceNorm: { score: 6.7, badges: { en: ['Euro 6', 'Diesel Tax'], de: ['Euro 6', 'Diesel-Steuer'], ru: ['Euro 6', 'Налог дизель'] } },
          maintenanceRepairCosts: { score: 6.3,
            badges: { en: ['Rear Chain Cost', 'Frugal Fuel'], de: ['Kette teuer', 'Sehr sparsam'], ru: ['Дорогая цепь', 'Малый расход'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' },
                  action: { en: 'Fresh Dexos2 oil & filter (protects chain tensioner)', de: 'Dexos2-Ölwechsel (schont Kettenspanner)', ru: 'Замена масла Dexos2 (бережет натяжитель)' },
                  cost: '€160–€230'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Diesel fuel filter & gearbox oil check', de: 'Dieselfilter & Getriebeöl prüfen', ru: 'Топливный фильтр и проверка масла МКПП' },
                  cost: '€150–€240'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Rear timing chain & tensioner (gearbox-out)', de: 'Steuerkette hinten (Getriebe-Ausbau)', ru: 'Задняя цепь ГРМ (со снятием КПП)' },
                  cost: '€1,400–€2,100',
                  risk: { en: 'Cold-start rattle progressing to chain jump', de: 'Kaltstart-Rasseln bis Kettensprung', ru: 'Стук на холодную и перескок цепи' },
                  damage: '€3,500–€5,500'
                },
                {
                  when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' },
                  action: { en: 'M32 manual bearing wear (5th/6th gear)', de: 'M32-Getriebelager-Verschleiß (5./6. Gang)', ru: 'Износ подшипников МКПП M32' },
                  cost: '€850–€1,450',
                  risk: { en: 'Progressive whine & housing damage', de: 'Lagerschaden & Gehäuseriss', ru: 'Разрушение подшипника и корпуса' },
                  damage: '€2,200–€3,100'
                }
              ]
            }
          },
          depreciationResale: { score: 7.0, badges: { en: ['Fleet Supply', 'Budget Buy'], de: ['Flottenangebot', 'Günstiger Kauf'], ru: ['Много с флота', 'Выгодный вход'] } }
        }
      },

      {
        id: '1.6-cdti-136',
        defaultGearboxId: '6-mt-m32',
        gearboxes: [
          { id: '6-mt-m32', isDefault: true },
          {
            id: '6-at-6t45',
            estUsedPrice: '€11,200',
            specOverrides: {
              sprint0100: '10.1 s',
              topSpeed: '200 km/h',
              realWorldFuel: '4.9–5.7 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.2, badges: { en: ['10.1s 0–100 km/h', '200 km/h'], de: ['10,1s 0–100 km/h', '200 km/h'], ru: ['10,1с до 100 км/ч', '200 км/ч'] } },
              efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km', '48L Tank'], de: ['4,9–5,7 L/100km', '48L Tank'], ru: ['4,9–5,7 л/100 км', 'Бак 48 л'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-16-cdti',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 136,
        drivetrain: 'FWD',
        engineBadge: '1.6L CDTI • 136 HP',
        engineSubLabel: {
          en: '1.6L Common-Rail Diesel (10/2015–07/2019) • 6-MT / 6-AT • 320 Nm',
          de: '1.6L Common-Rail-Diesel (10/2015–07/2019) • 6-Gang / 6-AT • 320 Nm',
          ru: '1.6L Common-Rail Дизель (10/2015–07/2019) • 6-МКПП / 6-АКПП • 320 Н·м'
        },
        originalMsrp: { en: '€23,010 New', de: '23.010 € Neu', ru: '€23 010 новый' },
        estUsedPrice: '€10,300',
        perkLabel: {
          en: 'Best-Selling Pre-FL Diesel • Optional 6-AT',
          de: 'Bestseller-Diesel • Optionale 6-AT',
          ru: 'Популярный дизель • Опция 6-АКПП'
        },
        remarkablePositives: {
          en: [
            'Strong 320 Nm torque for effortless autobahn passing',
            'Real-world fuel burn around 4.8 L/100 km',
            'Optional smooth 6T45 torque-converter automatic',
            'Huge 540–1,630 L flat Sports Tourer luggage bay',
            'High 1,500 kg braked towing capacity'
          ],
          de: [
            'Kräftige 320 Nm für souveräne Autobahn-Überholungen',
            'Sparsamer Praxisverbrauch um 4,8 L/100 km',
            'Optionale sanfte 6T45-Wandlerautomatik',
            'Großer 540–1.630-L-Kofferraum im Kombi-Heck',
            'Solide 1.500 kg gebremste Anhängelast'
          ],
          ru: [
            'Уверенные 320 Н·м для лёгких обгонов на трассе',
            'Экономичный реальный расход около 4,8 л/100 км',
            'Опциональный плавный гидроавтомат 6T45',
            'Огромный ровный багажник 540–1 630 л',
            'Достойная буксировка прицепа до 1 500 кг'
          ]
        },
        notableNegatives: {
          en: [
            'Rear-mounted timing chain requires gearbox removal',
            'Tensioner rattle common around 100–160k km',
            'M32 manual bearings need careful listening test',
            'Higher diesel road tax than petrol siblings',
            'DPF/EGR dislike frequent short urban trips'
          ],
          de: [
            'Getriebeseitige Steuerkette mit hohem Arbeitsaufwand',
            'Spanner-Rasseln oft zwischen 100–160 Tkm',
            'M32-Schaltgetriebe auf Lagergeräusche prüfen',
            'Höhere Kfz-Steuer als bei den Benzinern',
            'DPF und AGR leiden bei häufiger Kurzstrecke'
          ],
          ru: [
            'Задняя цепь ГРМ требует снятия КПП при замене',
            'Стрекот натяжителя к 100–160 тыс. км',
            'МКПП M32 требует проверки подшипников',
            'Выше налог, чем у бензиновых версий',
            'DPF и ЕГР плохо переносят короткие поездки'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.6L I4 CDTI (B16DTH / D16DTH)',
            de: '1.6L Reihenvierzylinder CDTI (B16DTH / D16DTH)',
            ru: '1.6L R4 CDTI (B16DTH / D16DTH)'
          },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '9.9 s',
          topSpeed: '205 km/h',
          peakTorque: '320 Nm @ 2,000–2,250 rpm',
          passingPunch: {
            en: 'Effortless · High-Torque Cruiser',
            de: 'Souverän · Kräftiger Reise-Diesel',
            ru: 'Уверенная · Тяговитый крейсер'
          },
          realWorldFuel: '4.4–5.2 L/100km',
          tankRange: '48 L (~1,000 km)',
          euroNorm: 'Euro 6 / 6d-TEMP',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod',
          valueRetention: '@retMod'
        },
        subStats: {
          powertrainDurability: {
            score: 5.8,
            badges: {
              en: ['Rear Chain Watch', 'Strong 320 Nm'],
              de: ['Hintere Kette prüfen', 'Starke 320 Nm'],
              ru: ['Задняя цепь ГРМ', 'Тяга 320 Н·м']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.6L Inline-4 CDTI Common-Rail Diesel (B16DTH / D16DTH)',
                      de: '1.6L Reihenvierzylinder CDTI Diesel (B16DTH / D16DTH)',
                      ru: '1.6L рядный 4-цил. CDTI дизель (B16DTH / D16DTH)'
                    }
                  },
                  { k: 'displacement', v: '1,598 cc' },
                  { k: 'output', v: { en: '100 kW (136 HP)', de: '100 kW (136 PS)', ru: '100 кВт (136 л.с.)' } }
                ],
                note: {
                  en: 'Best-selling fleet diesel combining 320 Nm punch with quiet refinement; rear timing chain rattle is the key inspection item.',
                  de: 'Beliebtester Flotten-Diesel mit 320 Nm; entscheidend ist ein ruhiger Kaltstart der hinteren Steuerkette.',
                  ru: 'Популярный корпоративный дизель на 320 Н·м; главное при покупке — тишина задней цепи на холодную.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Top-Selling 136 HP Diesel — Verify Rear Timing Chain Condition',
                strengths: [
                  'Effortless 320 Nm cruising torque with smooth optional 6-speed torque auto.',
                  'Strong 1,000 km real-world tank range on motorway commutes.'
                ],
                watchouts: [
                  'Rear-mounted timing chain sits against the bellhousing (€1,400–€2,100 to replace).',
                  'NOx sensors and EGR cooler deposits can trigger warning lights on older Euro 6 cars.'
                ],
                beforeYouBuy: [
                  'Start completely cold and listen 5 seconds for metallic rattling behind the block.',
                  'Verify timing chain/tensioner replacement history if mileage exceeds 100,000 km.',
                  'On 6-AT examples, check warm Drive/Reverse engagement smoothness.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual Dexos2 oil & diesel fuel filter', cost: '€180–€260', ifIgnored: 'Tensioner drain-back', damageCost: '€1,600+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Glow plugs & DPF ash check', cost: '€190–€320', ifIgnored: 'Hard cold starts / DPF load', damageCost: '€900–€1,600' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Rear timing chain kit / updated gasket', cost: '€1,400–€2,100', ifIgnored: 'Chain slap or jump', damageCost: '€3,600+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch/DMF & M32 check (or 6-AT ATF)', cost: '€1,100–€1,700', ifIgnored: 'Bearing whine / shudder', damageCost: '€2,400+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'EGR cooler cleaning, dampers & brakes', cost: '€580–€950', ifIgnored: 'Limp mode / MOT fail', damageCost: '€1,300+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF clean & injector return-flow test', cost: '€680–€1,250', ifIgnored: 'Backpressure damage', damageCost: '€2,300–€3,500' }
                ]
              },
              de: {
                headline: 'Bestseller-Diesel mit 136 PS — hintere Steuerkette prüfen',
                strengths: [
                  'Souveräne 320 Nm und optionale sanfte 6-Stufen-Wandlerautomatik.',
                  'Rund 1.000 km Praxisreichweite auf der Autobahn.'
                ],
                watchouts: [
                  'Hintere Steuerkette verlangt Getriebe-Ausbau (1.400–2.100 €).',
                  'NOx-Sensoren und AGR-Kühler melden sich bei höheren Laufleistungen gelegentlich.'
                ],
                beforeYouBuy: [
                  'Kaltstart abwarten und 5 Sekunden auf Rasseln an der Rückseite des Motors hören.',
                  'Ab 100.000 km gezielt nach Belegen für Ketten-/Spanner-Tausch fragen.',
                  'Bei 6-AT-Modellen warmen Wechsel zwischen D und R prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Dexos2-Ölwechsel & Dieselfilter', cost: '180–260 €', ifIgnored: 'Spanner-Entleerung', damageCost: '1.600 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Glühkerzen & DPF-Ascheprüfung', cost: '190–320 €', ifIgnored: 'Kaltstart-Schwäche / DPF voll', damageCost: '900–1.600 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Steuerkettensatz hinten / Dichtung', cost: '1.400–2.100 €', ifIgnored: 'Kettensprung', damageCost: '3.600 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung/ZMS & M32 (oder ATF 6-AT)', cost: '1.100–1.700 €', ifIgnored: 'Lagerschaden / Ruckeln', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'AGR-Kühler, Dämpfer & Bremsen', cost: '580–950 €', ifIgnored: 'Notlauf / HU-Mangel', damageCost: '1.300 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Reinigung & Injektortest', cost: '680–1.250 €', ifIgnored: 'Abgasstau / Turbo', damageCost: '2.300–3.500 €' }
                ]
              },
              ru: {
                headline: 'Самый популярный дизель 136 л.с. — проверьте заднюю цепь ГРМ',
                strengths: [
                  'Тяговитые 320 Н·м и опция плавного 6-ст. гидроавтомата.',
                  'Около 1 000 км реального запаса хода на трассе.'
                ],
                watchouts: [
                  'Задняя цепь ГРМ требует снятия КПП при замене (€1 400–2 100).',
                  'Датчики NOx и охладитель ЕГР иногда требуют внимания на больших пробегах.'
                ],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и слушайте 5 секунд со стороны КПП.',
                  'На пробегах свыше 100 тыс. км уточните замену цепи или прокладки натяжителя.',
                  'На 6-АКПП проверьте плавность переключения D/R на горячую.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло Dexos2 и топливный фильтр', cost: '€180–260', ifIgnored: 'Износ натяжителя', damageCost: '€1 600+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи накала и проверка DPF', cost: '€190–320', ifIgnored: 'Тяжёлый пуск / забитый DPF', damageCost: '€900–1 600' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Замена задней цепи ГРМ / прокладки', cost: '€1 400–2 100', ifIgnored: 'Перескок цепи', damageCost: '€3 600+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление/ДММ и M32 (или масло 6-АКПП)', cost: '€1 100–1 700', ifIgnored: 'Гул подшипников / рывки', damageCost: '€2 400+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Чистка ЕГР, амортизаторы и тормоза', cost: '€580–950', ifIgnored: 'Аварийный режим', damageCost: '€1 300+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Мойка DPF и тест форсунок', cost: '€680–1 250', ifIgnored: 'Подпор газов / турбина', damageCost: '€2 300–3 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.9, badges: { en: ['M32 Bearing Check', '6-AT Option'], de: ['M32-Lager prüfen', '6-AT optional'], ru: ['Подшипники M32', 'Опция 6-АКПП'] } },
          buildQualityRust: { score: 7.3, badges: { en: ['Galvanized Shell', 'Light Chassis'], de: ['Verzinkter Aufbau', 'Leichtes Chassis'], ru: ['Оцинковка', 'Лёгкий кузов'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['NOx Sensor Check', 'Solid Core'], de: ['NOx-Sensor prüfen', 'Solide Basis'], ru: ['Проверка NOx', 'Надёжная база'] } },
          rideNoiseComfort: { score: 7.3, badges: { en: ['Quiet Diesel', 'AGR Option'], de: ['Leiser Diesel', 'AGR-Option'], ru: ['Тихий дизель', 'Опция AGR'] } },
          interiorQualityFeatures: { score: 7.0, badges: { en: ['Physical Dials', 'CarPlay / Android'], de: ['Echte Tasten', 'CarPlay / Android'], ru: ['Физ. кнопки', 'CarPlay / Android'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.05m Turning', 'Long Estate Rear'], de: ['11,05m Wendekreis', 'Langes Kombi-Heck'], ru: ['Разворот 11,05м', 'Длинный универсал'] } },
          safetyProtection: { score: 7.5, badges: { en: ['5★ Euro NCAP', 'Opt. Matrix LED'], de: ['5★ Euro NCAP', 'Opt. Matrix-LED'], ru: ['5★ Euro NCAP', 'Опц. Matrix LED'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['Generous Rear', 'AGR Option'], de: ['Viel Fondplatz', 'AGR-Option'], ru: ['Просторный ряд', 'Опция AGR'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['540–1,630L Boot', 'Flat Floor'], de: ['540–1.630L Kofferraum', 'Ebener Boden'], ru: ['Багажник 540–1 630л', 'Ровный пол'] } },
          payloadTowing: { score: 7.8, badges: { en: ['1,500 kg Braked', '75 kg Roof'], de: ['1.500 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 500 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 6.2, badges: { en: ['9.9s 0–100 km/h', '205 km/h'], de: ['9,9s 0–100 km/h', '205 km/h'], ru: ['9,9с до 100 км/ч', '205 км/ч'] } },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm Diesel', 'Effortless Pass'], de: ['320 Nm Diesel', 'Souveräner Zug'], ru: ['320 Н·м дизель', 'Лёгкий обгон'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Composed', 'Light Steering'], de: ['Spurtreu', 'Leichte Lenkung'], ru: ['Собранное', 'Лёгкий руль'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.8m', 'Easy Pedal'], de: ['4× Scheiben · ~35,8m', 'Gut dosierbar'], ru: ['4× диски · ~35,8м', 'Понятная педаль'] } },
          efficiencyFuel: { score: 8.8, badges: { en: ['4.4–5.2 L/100km', '1,000 km Range'], de: ['4,4–5,2 L/100km', '1.000 km Reichw.'], ru: ['4,4–5,2 л/100 км', 'Запас 1 000 км'] } },
          taxInsuranceNorm: { score: 6.6, badges: { en: ['Euro 6', 'Diesel Tax'], de: ['Euro 6', 'Diesel-Steuer'], ru: ['Euro 6', 'Налог дизель'] } },
          maintenanceRepairCosts: { score: 6.3,
            badges: { en: ['Rear Chain Cost', 'Frugal Fuel'], de: ['Kette teuer', 'Sehr sparsam'], ru: ['Дорогая цепь', 'Малый расход'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' },
                  action: { en: 'Fresh Dexos2 oil & filter (protects chain tensioner)', de: 'Dexos2-Ölwechsel (schont Kettenspanner)', ru: 'Замена масла Dexos2 (бережет натяжитель)' },
                  cost: '€160–€230'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Diesel fuel filter & gearbox oil check', de: 'Dieselfilter & Getriebeöl prüfen', ru: 'Топливный фильтр и проверка масла' },
                  cost: '€150–€240'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Rear timing chain & tensioner (gearbox-out)', de: 'Steuerkette hinten (Getriebe-Ausbau)', ru: 'Задняя цепь ГРМ (со снятием КПП)' },
                  cost: '€1,400–€2,100',
                  risk: { en: 'Cold-start rattle progressing to chain jump', de: 'Kaltstart-Rasseln bis Kettensprung', ru: 'Стук на холодную и перескок цепи' },
                  damage: '€3,600–€5,600'
                },
                {
                  when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' },
                  action: { en: 'M32 manual bearing wear (5th/6th gear)', de: 'M32-Getriebelager-Verschleiß (5./6. Gang)', ru: 'Износ подшипников МКПП M32' },
                  cost: '€850–€1,450',
                  risk: { en: 'Progressive whine & housing damage', de: 'Lagerschaden & Gehäuseriss', ru: 'Разрушение подшипника и корпуса' },
                  damage: '€2,200–€3,100'
                }
              ]
            }
          },
          depreciationResale: { score: 7.1, badges: { en: ['Strong Fleet Demand', 'Fair Used Price'], de: ['Beliebter Diesel', 'Fairer Preis'], ru: ['Популярный дизель', 'Выгодный вход'] } }
        }
      },

      {
        id: '1.6-biturbo-160',
        defaultGearboxId: '6-mt-m32',
        gearboxes: [{ id: '6-mt-m32', isDefault: true }],
        buyerFitGroup: 'diesel-16-biturbo',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 160,
        drivetrain: 'FWD',
        engineBadge: '1.6L BiTurbo CDTI • 160 HP',
        engineSubLabel: {
          en: '1.6L Twin-Turbo Diesel (04/2016–07/2019) • 6-MT • 350 Nm',
          de: '1.6L Biturbo-Diesel (04/2016–07/2019) • 6-Gang • 350 Nm',
          ru: '1.6L Битурбо Дизель (04/2016–07/2019) • 6-МКПП • 350 Н·м'
        },
        originalMsrp: { en: '€26,910 New', de: '26.910 € Neu', ru: '€26 910 новый' },
        estUsedPrice: '€12,400',
        perkLabel: {
          en: '350 Nm BiTurbo Tourer • Watt’s Link Rear',
          de: '350-Nm-Biturbo • Watt-Gestänge-HA',
          ru: 'Битурбо 350 Н·м • Механизм Уатта'
        },
        remarkablePositives: {
          en: [
            'Punchy 350 Nm twin-turbo torque with minimal lag',
            'Strong 8.9 s sprint and 220 km/h autobahn cruise',
            'Standard Watt’s link rear axle boosts stability',
            'Low real-world fuel burn near 5.0 L/100 km',
            'Huge 540–1,630 L flat Sports Tourer boot'
          ],
          de: [
            'Starke 350 Nm Biturbo-Kraft ohne Turboloch',
            'Flotte 8,9 s auf 100 km/h und 220 km/h Vmax',
            'Watt-Gestänge-Hinterachse für ruhiges Autobahntempo',
            'Sparsamer Praxisverbrauch um 5,0 L/100 km',
            'Großer 540–1.630-L-Kofferraum bleibt voll nutzbar'
          ],
          ru: [
            'Мощные 350 Н·м битурбо без турбоямы',
            'Быстрые 8,9 с до 100 км/ч и 220 км/ч',
            'Механизм Уатта сзади улучшает устойчивость',
            'Низкий реальный расход около 5,0 л/100 км',
            'Полный багажник универсала 540–1 630 л'
          ]
        },
        notableNegatives: {
          en: [
            'Complex sequential twin-turbo boosts repair costs',
            'Rear-mounted timing chain needs gearbox removal',
            'M32 manual runs close to torque ceiling under load',
            'No automatic gearbox available on BiTurbo',
            'Higher diesel tax and insurance bracket'
          ],
          de: [
            'Komplexer Biturbo erhöht das Reparaturrisiko',
            'Hintere Steuerkette verlangt Getriebe-Ausbau',
            'M32-Getriebe arbeitet nahe am Drehmoment-Limit',
            'Keine Automatik für den Biturbo verfügbar',
            'Höhere Steuer & Versicherung als beim 110/136 PS'
          ],
          ru: [
            'Сложный двойной наддув повышает цену ремонта',
            'Задняя цепь ГРМ требует снятия КПП',
            'МКПП M32 работает близко к пределу момента',
            'Автомат для битурбо не предлагался',
            'Выше налог и страховка относительно 110/136 л.с.'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.6L I4 BiTurbo CDTI (B16DTR / D16DTR)',
            de: '1.6L Reihenvierzylinder Biturbo CDTI (B16DTR / D16DTR)',
            ru: '1.6L R4 Битурбо CDTI (B16DTR / D16DTR)'
          },
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,700 kg',
          sprint0100: '8.9 s',
          topSpeed: '220 km/h',
          peakTorque: '350 Nm @ 1,500–2,250 rpm',
          passingPunch: {
            en: 'Instant · Effortless Twin-Turbo Surge',
            de: 'Sofortig · Souveräner Biturbo-Schub',
            ru: 'Мгновенная · Мощный битурбо-подхват'
          },
          realWorldFuel: '4.6–5.4 L/100km',
          tankRange: '48 L (~960 km)',
          euroNorm: 'Euro 6 / 6d-TEMP',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh',
          valueRetention: '@retMod',
          resaleDemand: '@demNiche'
        },
        subStats: {
          powertrainDurability: {
            score: 5.5,
            badges: {
              en: ['Twin-Turbo + Chain', '350 Nm Peak'],
              de: ['Biturbo + Kette', '350 Nm Spitze'],
              ru: ['Битурбо + цепь', 'Пик 350 Н·м']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.6L Inline-4 Sequential BiTurbo CDTI (B16DTR / D16DTR)',
                      de: '1.6L Reihenvierzylinder Biturbo CDTI (B16DTR / D16DTR)',
                      ru: '1.6L рядный 4-цил. битурбо CDTI (B16DTR / D16DTR)'
                    }
                  },
                  { k: 'displacement', v: '1,598 cc' },
                  { k: 'output', v: { en: '118 kW (160 HP)', de: '118 kW (160 PS)', ru: '118 кВт (160 л.с.)' } }
                ],
                note: {
                  en: 'Two-stage sequential turbo setup gives huge torque from 1,500 rpm, but combines twin-turbo plumbing with the rear timing chain.',
                  de: 'Zweistufiger Biturbo mit mächtigem Antritt ab 1.500 U/min — verbindet aber hohe Komplexität mit der hinteren Steuerkette.',
                  ru: 'Двухступенчатый битурбо тянет уже с 1 500 об/мин, но сочетает сложный наддув и заднюю цепь ГРМ.'
                }
              },
              forcedInduction: {
                specs: [
                  {
                    k: 'forcedInduction',
                    v: {
                      en: 'Sequential Two-Stage Twin Turbocharger',
                      de: 'Zweistufiger Register-Biturbo',
                      ru: 'Последовательный двухступенчатый битурбо'
                    }
                  },
                  {
                    k: 'boostCooling',
                    v: {
                      en: 'Air-to-Air Intercooler + Bypass Valves',
                      de: 'Ladeluftkühler + Bypass-Steuerklappen',
                      ru: 'Интеркулер + байпасные заслонки'
                    }
                  }
                ],
                note: {
                  en: 'Check vacuum lines and bypass actuators carefully for smooth torque handoff between stages.',
                  de: 'Unterdruckleitungen und Bypass-Klappen auf sauberen Übergang zwischen beiden Ladern prüfen.',
                  ru: 'Проверяйте вакуумные магистрали и заслонки на плавный переход между турбинами.'
                }
              },
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Punchy Twin-Turbo Tourer — Higher Long-Term Repair Exposure',
                strengths: [
                  'Effortless 350 Nm surge from 1,500 rpm feels far quicker than 160 hp suggests.',
                  'Watt’s link rear axle and strong towing rating make it ideal for caravans.'
                ],
                watchouts: [
                  'Combines the rear-mounted timing chain risk with dual-turbo vacuum/oil plumbing.',
                  '350 Nm taxes the M32 manual bearings and dual-mass flywheel harder than lower tunes.'
                ],
                beforeYouBuy: [
                  'Start dead cold listening closely for rear timing-chain rattle.',
                  'Accelerate steadily from 1,500 to 3,800 rpm in 3rd gear checking for smooth boost transition.',
                  'Listen carefully in 5th/6th gear for M32 bearing whine under load.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual Dexos2 oil & fuel filter change', cost: '€190–€270', ifIgnored: 'Turbo bearing & chain wear', damageCost: '€2,200+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Vacuum hose check & glow plugs', cost: '€210–€340', ifIgnored: 'Boost limp mode', damageCost: '€800–€1,400' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Rear timing chain kit & tensioner', cost: '€1,450–€2,200', ifIgnored: 'Chain jump / engine failure', damageCost: '€3,900+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'M32 bearing rebuild, clutch & DMF', cost: '€1,350–€2,050', ifIgnored: 'Gearbox housing failure', damageCost: '€2,600+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'BiTurbo oil lines, EGR cooler & Watt’s link', cost: '€750–€1,300', ifIgnored: 'Oil leak or turbo damage', damageCost: '€2,200+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF clean & sequential turbo inspection', cost: '€1,100–€2,100', ifIgnored: 'Backpressure / turbo failure', damageCost: '€3,000–€4,800' }
                ]
              },
              de: {
                headline: 'Kräftiger Biturbo-Reisekombi — höhere Reparatur-Rücklage einplanen',
                strengths: [
                  'Wuchtige 350 Nm ab 1.500 U/min wirken im Alltag deutlich stärker als 160 PS.',
                  'Watt-Gestänge und 1.700 kg Zuglast ideal für schwere Anhänger.'
                ],
                watchouts: [
                  'Verbindet das hintere Steuerketten-Risiko mit komplexer Biturbo-Ladedrucksteuerung.',
                  '350 Nm belasten M32-Lager und ZMS stärker als die kleineren Diesel.'
                ],
                beforeYouBuy: [
                  'Kaltstart genau auf Rasseln der hinteren Steuerkette prüfen.',
                  'Im 3. Gang von 1.500 bis 3.800 U/min sauber durchziehen — kein Leistungsloch.',
                  'Im 5. und 6. Gang auf M32-Getriebelager-Heulen achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Dexos2-Ölwechsel & Dieselfilter', cost: '190–270 €', ifIgnored: 'Turbo- & Kettenverschleiß', damageCost: '2.200 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Unterdruckschläuche & Glühkerzen prüfen', cost: '210–340 €', ifIgnored: 'Ladedruck-Notlauf', damageCost: '800–1.400 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Steuerkette hinten & Spanner erneuern', cost: '1.450–2.200 €', ifIgnored: 'Kettensprung / Motorschaden', damageCost: '3.900 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'M32-Lager, Kupplung & ZMS', cost: '1.350–2.050 €', ifIgnored: 'Getriebeschaden', damageCost: '2.600 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Biturbo-Leitungen, AGR & Watt-Gestänge', cost: '750–1.300 €', ifIgnored: 'Ölleck / Turboschaden', damageCost: '2.200 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Reinigung & Registerlader prüfen', cost: '1.100–2.100 €', ifIgnored: 'Abgasstau / Laderdefekt', damageCost: '3.000–4.800 €' }
                ]
              },
              ru: {
                headline: 'Мощный битурбо-универсал — закладывайте бюджет на обслуживание',
                strengths: [
                  'Тяга 350 Н·м уже с 1 500 об/мин ощущается мощнее паспортных 160 л.с.',
                  'Механизм Уатта и прицеп до 1 700 кг отлично подходят для дальняков.'
                ],
                watchouts: [
                  'Сочетает риск задней цепи ГРМ со сложной системой двух турбин.',
                  '350 Н·м сильнее нагружают подшипники МКПП M32 и маховик.'
                ],
                beforeYouBuy: [
                  'Послушайте холодный запуск на отсутствие стука задней цепи ГРМ.',
                  'На 3-й передаче разгонитесь с 1 500 до 3 800 об/мин без провалов тяги.',
                  'Прислушайтесь к вою подшипников M32 на 5-й и 6-й передачах.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло Dexos2 и топливный фильтр', cost: '€190–270', ifIgnored: 'Износ турбин и цепи', damageCost: '€2 200+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Вакуумные шланги и свечи накала', cost: '€210–340', ifIgnored: 'Аварийный режим наддува', damageCost: '€800–1 400' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Задняя цепь ГРМ и натяжитель', cost: '€1 450–2 200', ifIgnored: 'Перескок цепи', damageCost: '€3 900+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Подшипники M32, сцепление и ДММ', cost: '€1 350–2 050', ifIgnored: 'Поломка КПП', damageCost: '€2 600+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Трубки битурбо, ЕГР и сайлентблоки Уатта', cost: '€750–1 300', ifIgnored: 'Течь масла / отказ турбо', damageCost: '€2 200+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Мойка DPF и ревизия обоих турбин', cost: '€1 100–2 100', ifIgnored: 'Подпор газов / поломка', damageCost: '€3 000–4 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.6, badges: { en: ['M32 Near Limit', '6-MT Only'], de: ['M32 am Limit', 'Nur 6-Gang'], ru: ['M32 на пределе', 'Только 6-МКПП'] } },
          buildQualityRust: { score: 7.3, badges: { en: ['Galvanized Shell', 'Watt’s Link HA'], de: ['Verzinkter Aufbau', 'Watt-Gestänge'], ru: ['Оцинковка', 'Механизм Уатта'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['Boost Valves', 'NOx Sensor Check'], de: ['Ladedruck-Ventile', 'NOx prüfen'], ru: ['Клапаны наддува', 'Проверка NOx'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Firm Sport Bias', 'Quiet Cruise'], de: ['Straffer abgestimmt', 'Ruhig auf AB'], ru: ['Собраннее ход', 'Тихая трасса'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Physical Dials', 'High-Spec Trims'], de: ['Echte Tasten', 'Gute Ausstattung'], ru: ['Физ. кнопки', 'Богатые версии'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.05m Turning', 'Long Estate Rear'], de: ['11,05m Wendekreis', 'Langes Kombi-Heck'], ru: ['Разворот 11,05м', 'Длинный универсал'] } },
          safetyProtection: { score: 7.6, badges: { en: ['5★ Euro NCAP', 'Opt. Matrix LED'], de: ['5★ Euro NCAP', 'Opt. Matrix-LED'], ru: ['5★ Euro NCAP', 'Опц. Matrix LED'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['Generous Rear', 'AGR Option'], de: ['Viel Fondplatz', 'AGR-Option'], ru: ['Просторный ряд', 'Опция AGR'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['540–1,630L Boot', 'Flat Floor'], de: ['540–1.630L Kofferraum', 'Ebener Boden'], ru: ['Багажник 540–1 630л', 'Ровный пол'] } },
          payloadTowing: { score: 8.2, badges: { en: ['1,700 kg Braked', '75 kg Roof'], de: ['1.700 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 700 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 7.1, badges: { en: ['8.9s 0–100 km/h', '220 km/h'], de: ['8,9s 0–100 km/h', '220 km/h'], ru: ['8,9с до 100 км/ч', '220 км/ч'] } },
          midRangeTorquePassing: { score: 8.4, badges: { en: ['350 Nm BiTurbo', 'Zero Lag Feel'], de: ['350 Nm Biturbo', 'Ohne Turboloch'], ru: ['350 Н·м битурбо', 'Без турбоямы'] } },
          handlingAgility: { score: 7.6, badges: { en: ['Watt’s Link HA', 'Planted Stability'], de: ['Watt-Gestänge', 'Hohe Stabilität'], ru: ['Механизм Уатта', 'Высокий зацеп'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['Larger Discs', 'Strong Bite'], de: ['Große Scheiben', 'Fester Biss'], ru: ['Крупные диски', 'Цепкие тормоза'] } },
          efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '960 km Range'], de: ['4,6–5,4 L/100km', '960 km Reichw.'], ru: ['4,6–5,4 л/100 км', 'Запас 960 км'] } },
          taxInsuranceNorm: { score: 6.3, badges: { en: ['Euro 6', 'Higher Diesel Class'], de: ['Euro 6', 'Höhere Klasse'], ru: ['Euro 6', 'Выше налог'] } },
          maintenanceRepairCosts: { score: 5.7,
            badges: { en: ['BiTurbo + Chain', 'High Reserve'], de: ['Biturbo + Kette', 'Rücklage nötig'], ru: ['Битурбо + цепь', 'Нужен бюджет'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' },
                  action: { en: 'Dexos2 synthetic oil & filter (BiTurbo + chain care)', de: 'Dexos2-Ölwechsel (Biturbo- & Kettenschutz)', ru: 'Масло Dexos2 (защита битурбо и цепи)' },
                  cost: '€170–€250'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Diesel fuel filter & gearbox oil refresh', de: 'Dieselfilter & Getriebeölwechsel', ru: 'Топливный фильтр и масло МКПП' },
                  cost: '€210–€310'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Rear timing chain & tensioner (gearbox-out)', de: 'Steuerkette hinten (Getriebe-Ausbau)', ru: 'Задняя цепь ГРМ (со снятием КПП)' },
                  cost: '€1,450–€2,200',
                  risk: { en: 'Cold-start rattle progressing to chain jump', de: 'Kaltstart-Rasseln bis Kettensprung', ru: 'Стук на холодную и перескок цепи' },
                  damage: '€3,900–€5,800'
                },
                {
                  when: { en: '110,000–170,000 km', de: '110.000–170.000 km', ru: '110–170 тыс. км' },
                  action: { en: 'M32 bearing rebuild / BiTurbo bypass actuators', de: 'M32-Lager / Biturbo-Steuerklappen', ru: 'Подшипники M32 / актуаторы битурбо' },
                  cost: '€950–€1,750',
                  risk: { en: 'Gearbox failure or boost limp mode', de: 'Getriebeschaden oder Notlauf', ru: 'Поломка КПП или потеря наддува' },
                  damage: '€2,400–€3,500'
                }
              ]
            }
          },
          depreciationResale: { score: 6.9, badges: { en: ['Rare Spec', 'Niche Demand'], de: ['Selten', 'Nischen-Nachfrage'], ru: ['Редкая версия', 'Свой покупатель'] } }
        }
      },
      {
        id: '1.2-turbo-110',
        defaultGearboxId: '6-mt-m1x',
        gearboxes: [{ id: '6-mt-m1x', isDefault: true }],
        buyerFitGroup: 'petrol-fl-12t',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 110,
        drivetrain: 'FWD',
        engineBadge: '1.2L Turbo • 110 HP',
        engineSubLabel: {
          en: '1.2L 3-Cyl E-Turbo (08/2019–10/2021) • 6-MT • 195 Nm',
          de: '1.2L 3-Zyl. E-Turbo (08/2019–10/2021) • 6-Gang • 195 Nm',
          ru: '1.2L 3-цил. E-Turbo (08/2019–10/2021) • 6-МКПП • 195 Н·м'
        },
        originalMsrp: { en: '€20,990 New', de: '20.990 € Neu', ru: '€20 990 новый' },
        estUsedPrice: '€12,800',
        perkLabel: {
          en: 'Facelift Euro 6d • Ultra-Frugal 6-MT',
          de: 'Facelift Euro 6d • Sehr sparsamer 6-Gang',
          ru: 'Рестайлинг Евро-6d • Экономичная 6-МКПП'
        },
        remarkablePositives: {
          en: [
            'Euro 6d Facelift efficiency near 5.4 L/100 km',
            'Light nose and crisp low-friction 6-speed manual',
            'Updated 2019+ Facelift grille, LEDs & sound proofing',
            'Huge 540–1,630 L flat Sports Tourer luggage bay',
            'Low annual tax and modest insurance bracket'
          ],
          de: [
            'Facelift-Effizienz nach Euro 6d um 5,4 L/100 km',
            'Leichte Front und präzises 6-Gang-Schaltgetriebe',
            'Bessere Dämmung und Facelift-LED-Ausstattung',
            'Großer 540–1.630-L-Kofferraum im Kombi-Heck',
            'Sehr günstige Steuer & Versicherung'
          ],
          ru: [
            'Расход рестайлинга Евро-6d около 5,4 л/100 км',
            'Лёгкий передок и чёткая 6-ст. механика',
            'Улучшенная шумоизоляция и LED-оптика рестайлинга',
            'Огромный ровный багажник 540–1 630 л',
            'Низкий налог и доступная страховка'
          ]
        },
        notableNegatives: {
          en: [
            'Oil-bathed wet timing belt needs strict oil discipline',
            'Modest 110 hp softens when loaded on motorway hills',
            '3-cylinder vibration slightly noticeable under load',
            'No automatic gearbox paired with 1.2T engines',
            'Higher upfront price than pre-facelift 1.4T cars'
          ],
          de: [
            'Ölbad-Zahnriemen verlangt strikte Öl-Disziplin',
            '110 PS lassen voll beladen am Berg spürbar nach',
            'Dreizylinder-Klang beim Beschleunigen hörbar',
            'Keine Automatik für die 1.2T-Motoren verfügbar',
            'Höherer Kaufpreis als beim Vor-Facelift-1.4T'
          ],
          ru: [
            'Ремень ГРМ в масле требует строгого допуска масла',
            '110 л.с. не хватает запаса на подъёмах с грузом',
            'Тембр 3 цилиндров слышен при разгоне',
            'Автомат с моторами 1.2T не предлагался',
            'Дороже дорестайлингового 1.4T на вторичке'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.2L I3 Turbo DI (F12SHL)',
            de: '1.2L Reihen-3-Zylinder Turbo DI (F12SHL)',
            ru: '1.2L R3 Турбо DI (F12SHL)'
          },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,220 kg',
          sprint0100: '10.6 s',
          topSpeed: '200 km/h',
          peakTorque: '195 Nm @ 1,500–3,500 rpm',
          passingPunch: {
            en: 'Crisp Low-End · Mild High Speed',
            de: 'Lebhaft untenrum · Ruhig obenraus',
            ru: 'Бодрый низ · Спокойный верх'
          },
          realWorldFuel: '5.0–5.8 L/100km',
          tankRange: '48 L (~885 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@wetBelt',
          serviceWear: '@tierMod',
          valueRetention: '@retHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.3,
            badges: {
              en: ['Wet Timing Belt', 'Strict Oil Spec'],
              de: ['Ölbad-Zahnriemen', 'Strikte Ölvorgabe'],
              ru: ['Ремень в масле', 'Строгий допуск']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.2L Inline-3 GM E-Turbo DI (F12SHL)',
                      de: '1.2L Reihen-3-Zylinder GM E-Turbo DI (F12SHL)',
                      ru: '1.2L рядный 3-цил. GM E-Turbo DI (F12SHL)'
                    }
                  },
                  { k: 'displacement', v: '1,199 cc' },
                  { k: 'output', v: { en: '81 kW (110 HP)', de: '81 kW (110 PS)', ru: '81 кВт (110 л.с.)' } }
                ],
                note: {
                  en: 'GM Facelift 3-cylinder (not PSA PureTech) using an oil-bathed wet timing belt; exact approved oil spec is essential.',
                  de: 'GM-Facelift-Dreizylinder (kein PSA-PureTech) mit Ölbad-Zahnriemen — exakte Ölfreigabe und Wechselintervalle sind Pflicht.',
                  ru: 'Рестайлинговый 3-цил. мотор GM (не PSA PureTech) с ремнём в масле — критичны точное масло и регламент.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: {
                specs: [
                  {
                    k: 'injectionSystem',
                    v: {
                      en: 'High-Pressure Direct Petrol Injection + GPF',
                      de: 'Hochdruck-Direkteinspritzung + OPF',
                      ru: 'Прямой впрыск бензина + фильтр OPF'
                    }
                  },
                  {
                    k: 'valveWash',
                    v: {
                      en: '✕ Bypassed (No fuel wash on intake valves)',
                      de: '✕ Keine Ventilspülung (Direkt in Brennraum)',
                      ru: '✕ Не омываются (впрыск прямо в цилиндр)'
                    }
                  }
                ],
                note: {
                  en: 'Euro 6d compliant with GPF; annual oil changes protect both the wet belt and turbo bearings.',
                  de: 'Euro-6d-konform mit OPF; jährlicher Ölwechsel schützt Ölbad-Riemen und Turbolager.',
                  ru: 'Соответствует Евро-6d с OPF; ежегодная замена масла бережёт ремень в масле и турбину.'
                }
              }
            },
            dossier: {
              en: {
                headline: 'Frugal Facelift 1.2T — Protect the Oil-Bathed Timing Belt',
                strengths: [
                  'Very low real-world fuel bills and Euro 6d urban emission compliance.',
                  'Smooth 6-speed manual and improved Facelift cabin insulation.'
                ],
                watchouts: [
                  'Uses an oil-bathed timing belt — wrong oil or missed intervals degrade the belt and oil pickup.',
                  'Always confirm annual Opel/GM spec oil history before buying.'
                ],
                beforeYouBuy: [
                  'Inspect annual oil-change receipts for exact manufacturer specification compliance.',
                  'Shining a torch through the oil-filler cap if visible, check for any belt fraying or cracking.',
                  'Verify smooth warm idle and absence of low oil-pressure warnings.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual exact-spec synthetic oil & filter', cost: '€170–€240', ifIgnored: 'Wet-belt rubber swelling', damageCost: '€1,600+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs, belt visual check & brake fluid', cost: '€210–€310', ifIgnored: 'Oil pickup debris', damageCost: '€1,800+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Preventive wet timing belt kit & sump clean', cost: '€950–€1,450', ifIgnored: 'Belt snap / oil starvation', damageCost: '€3,800+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch kit & dual-mass flywheel check', cost: '€720–€1,050', ifIgnored: 'Shudder & slipping clutch', damageCost: '€1,300+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Dampers, drop links & rear brake discs', cost: '€520–€820', ifIgnored: 'MOT failure & poor grip', damageCost: '€1,100+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Turbocharger, GPF & coolant system inspection', cost: '€850–€1,450', ifIgnored: 'Boost loss / exhaust fault', damageCost: '€2,400–€3,800' }
                ]
              },
              de: {
                headline: 'Sparsamer Facelift-1.2T — Ölbad-Zahnriemen strikt pflegen',
                strengths: [
                  'Sehr niedriger Praxisverbrauch und zukunftssichere Euro-6d-Plakette.',
                  'Angenehm ruhiges Facelift-Cockpit mit leichtgängiger 6-Gang-Schaltung.'
                ],
                watchouts: [
                  'Der im Öl laufende Zahnriemen reagiert empfindlich auf falsches Öl oder überzogene Intervalle.',
                  'Ohne lückenlose Ölwechsel-Nachweise lieber weiter suchen.'
                ],
                beforeYouBuy: [
                  'Alle jährlichen Ölwechsel-Rechnungen auf Herstellerfreigabe prüfen.',
                  'Wenn sichtbar, Zustand des Zahnriemens durch den Öleinfüllstutzen prüfen.',
                  'Ruhigen Leerlauf und fehlende Öldruck-Warnmeldungen testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel exakt nach Freigabe', cost: '170–240 €', ifIgnored: 'Riemen-Aufquellen', damageCost: '1.600 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen, Riemen-Sichtprüfung & Bremsfl.', cost: '210–310 €', ifIgnored: 'Ölsieb-Verstopfung', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Vorsorglicher Ölbad-Zahnriemen + Ölwanne', cost: '950–1.450 €', ifIgnored: 'Riemenriss / Ölmangel', damageCost: '3.800 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung & Zweimassenschwungrad prüfen', cost: '720–1.050 €', ifIgnored: 'Vibrationen / Rutschen', damageCost: '1.300 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Dämpfer, Koppelstangen & Bremse hinten', cost: '520–820 €', ifIgnored: 'HU-Mangel', damageCost: '1.100 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Turbolader, OPF & Kühlsystem prüfen', cost: '850–1.450 €', ifIgnored: 'Ladedruckverlust', damageCost: '2.400–3.800 €' }
                ]
              },
              ru: {
                headline: 'Экономичный рестайлинг 1.2T — берегите ремень ГРМ в масле',
                strengths: [
                  'Очень низкий реальный расход и современный стандарт Евро-6d.',
                  'Улучшенная шумоизоляция рестайлинга и лёгкая 6-ст. механика.'
                ],
                watchouts: [
                  'Ремень ГРМ в масляной ванне критичен к допуску масла и срокам замены.',
                  'Не покупайте экземпляр без подтверждённой истории ежегодных ТО.'
                ],
                beforeYouBuy: [
                  'Проверьте в чеках ТО точное соответствие моторного масла допуску производителя.',
                  'По возможности осмотрите поверхность ремня через маслозаливную горловину.',
                  'Проверьте ровный холостой ход и отсутствие ошибок по давлению масла.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла строго по допуску', cost: '€170–240', ifIgnored: 'Разрушение ремня', damageCost: '€1 600+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи, осмотр ремня и тормозная жидкость', cost: '€210–310', ifIgnored: 'Забитый маслоприёмник', damageCost: '€1 800+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Превентивная замена ремня в масле + чистка поддона', cost: '€950–1 450', ifIgnored: 'Обрыв / масляное голодание', damageCost: '€3 800+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление и двухмассовый маховик', cost: '€720–1 050', ifIgnored: 'Вибрации и пробуксовка', damageCost: '€1 300+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Амортизаторы, стойки и задние диски', cost: '€520–820', ifIgnored: 'Провал техосмотра', damageCost: '€1 100+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Турбина, фильтр OPF и система охлаждения', cost: '€850–1 450', ifIgnored: 'Потеря наддува', damageCost: '€2 400–3 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['Crisp 6-MT M1X', 'Low Cruise RPM'], de: ['Leichte 6-Gang', 'Niedrige Drehzahl'], ru: ['Чёткая 6-МКПП', 'Низкие обороты'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Galvanized Shell', 'Facelift Updates'], de: ['Verzinkter Aufbau', 'Facelift-Stand'], ru: ['Оцинковка', 'Рестайлинг'] } },
          electronicsReliability: { score: 7.6, badges: { en: ['Updated Infotain.', 'Check Matrix LED'], de: ['Neues Navi/Radio', 'Matrix-LED prüfen'], ru: ['Новое мультимедиа', 'Проверка LED'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Extra Insulation', '3-Cyl Hum'], de: ['Bessere Dämmung', '3-Zyl.-Klang'], ru: ['Тише салон', 'Звук 3 цил.'] } },
          interiorQualityFeatures: { score: 7.3, badges: { en: ['Facelift Cluster', 'Physical Dials'], de: ['Facelift-Cockpit', 'Echte Tasten'], ru: ['Новые приборы', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.05m Turning', 'Long Estate Rear'], de: ['11,05m Wendekreis', 'Langes Kombi-Heck'], ru: ['Разворот 11,05м', 'Длинный универсал'] } },
          safetyProtection: { score: 7.7, badges: { en: ['5★ Euro NCAP', 'Better Camera'], de: ['5★ Euro NCAP', 'Neue Kamera'], ru: ['5★ Euro NCAP', 'Новая камера'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['Generous Rear', 'AGR Option'], de: ['Viel Fondplatz', 'AGR-Option'], ru: ['Просторный ряд', 'Опция AGR'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['540–1,630L Boot', 'Flat Floor'], de: ['540–1.630L Kofferraum', 'Ebener Boden'], ru: ['Багажник 540–1 630л', 'Ровный пол'] } },
          payloadTowing: { score: 7.2, badges: { en: ['1,220 kg Braked', '75 kg Roof'], de: ['1.220 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 220 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 5.8, badges: { en: ['10.6s 0–100 km/h', '200 km/h'], de: ['10,6s 0–100 km/h', '200 km/h'], ru: ['10,6с до 100 км/ч', '200 км/ч'] } },
          midRangeTorquePassing: { score: 5.8, badges: { en: ['195 Nm Turbo', 'Town-Friendly'], de: ['195 Nm Turbo', 'Agil in Stadt'], ru: ['195 Н·м турбо', 'Удобен в городе'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Lightest Nose', 'Refined Steering'], de: ['Leichte Front', 'Präzise Lenkung'], ru: ['Лёгкий передок', 'Точный руль'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.8m', 'Easy Pedal'], de: ['4× Scheiben · ~35,8m', 'Gut dosierbar'], ru: ['4× диски · ~35,8м', 'Понятная педаль'] } },
          efficiencyFuel: { score: 8.2, badges: { en: ['5.0–5.8 L/100km', '48L Tank'], de: ['5,0–5,8 L/100km', '48L Tank'], ru: ['5,0–5,8 л/100 км', 'Бак 48 л'] } },
          taxInsuranceNorm: { score: 8.2, badges: { en: ['Euro 6d', 'Very Low Class'], de: ['Euro 6d', 'Sehr günstig'], ru: ['Euro 6d', 'Низкий налог'] } },
          maintenanceRepairCosts: { score: 6.7,
            badges: { en: ['Wet-Belt Budget', 'Low Fuel Bills'], de: ['Ölbad-Riemen', 'Niedr. Verbrauch'], ru: ['Бюджет на ремень', 'Малый расход'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' },
                  action: { en: 'Manufacturer-spec synthetic oil & filter (wet-belt protection)', de: 'Ölwechsel exakt nach Freigabe (Riemenschutz)', ru: 'Замена масла строго по допуску (защита ремня)' },
                  cost: '€170–€240'
                },
                {
                  when: { en: '90,000–120,000 km / 6–8 yrs', de: '90.000–120.000 km / 6–8 J.', ru: '90–120 тыс. км / 6–8 лет' },
                  action: { en: 'Oil-bathed timing belt kit replacement & oil-pickup cleaning', de: 'Ölbad-Zahnriemen-Wechsel & Ölsieb reinigen', ru: 'Замена ремня ГРМ в масле и чистка маслоприёмника' },
                  cost: '€950–€1,450'
                }
              ],
              critical: [
                {
                  when: { en: '75,000–130,000 km', de: '75.000–130.000 km', ru: '75–130 тыс. км' },
                  action: { en: 'Degraded wet-belt particles clogging oil strainer', de: 'Riemenabrieb verstopft Ölsieb in der Ölwanne', ru: 'Частицы ремня забивают маслоприёмник' },
                  cost: '€950–€1,550',
                  risk: { en: 'Drop in oil pressure & bearing seizure', de: 'Öldruckverlust & Motorschaden', ru: 'Падение давления масла и клин' },
                  damage: '€3,500–€5,200'
                },
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Intake valve carbon buildup (short urban trips)', de: 'Verkokung an Einlassventilen (Kurzstrecke)', ru: 'Нагар на впускных клапанах (город)' },
                  cost: '€380–€650',
                  risk: { en: 'Rough idle & misfires under boost', de: 'Unrunder Leerlauf & Aussetzer', ru: 'Неровный холостой ход и пропуски' },
                  damage: '€800–€1,400'
                }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: { en: ['Newer Facelift', 'Steady Demand'], de: ['Junges Facelift', 'Solide Nachfrage'], ru: ['Свежий год', 'Ровный спрос'] } }
        }
      },

      {
        id: '1.2-turbo-130',
        defaultGearboxId: '6-mt-m1x',
        gearboxes: [{ id: '6-mt-m1x', isDefault: true }],
        buyerFitGroup: 'petrol-fl-12t',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 130,
        drivetrain: 'FWD',
        engineBadge: '1.2L Turbo • 130 HP',
        engineSubLabel: {
          en: '1.2L 3-Cyl E-Turbo (08/2019–10/2021) • 6-MT • 225 Nm',
          de: '1.2L 3-Zyl. E-Turbo (08/2019–10/2021) • 6-Gang • 225 Nm',
          ru: '1.2L 3-цил. E-Turbo (08/2019–10/2021) • 6-МКПП • 225 Н·м'
        },
        originalMsrp: { en: '€22,190 New', de: '22.190 € Neu', ru: '€22 190 новый' },
        estUsedPrice: '€13,900',
        perkLabel: {
          en: 'Facelift Sweet Spot • 225 Nm & Euro 6d',
          de: 'Facelift-Allrounder • 225 Nm & Euro 6d',
          ru: 'Оптимум рестайлинга • 225 Н·м и Евро-6d'
        },
        remarkablePositives: {
          en: [
            'Sweet-spot Facelift balance of 130 hp and ~5.5 L fuel',
            'Strong 225 Nm torque pulls calmly in higher gears',
            'Updated Facelift aero, lighting & cabin insulation',
            'Huge 540–1,630 L flat Sports Tourer luggage bay',
            'Very low annual tax and affordable insurance'
          ],
          de: [
            'Idealer Facelift-Mix aus 130 PS und ~5,5 L Verbrauch',
            'Kräftige 225 Nm ziehen entspannt in hohen Gängen',
            'Verbesserte Facelift-Dämmung und LED-Technik',
            'Großer 540–1.630-L-Kofferraum im Kombi-Heck',
            'Sehr günstige Steuer & Versicherung'
          ],
          ru: [
            'Лучший баланс рестайлинга: 130 л.с. и ~5,5 л/100 км',
            'Уверенные 225 Н·м легко тянут на высших передачах',
            'Тише салон и обновлённая оптика рестайлинга',
            'Огромный ровный багажник 540–1 630 л',
            'Низкий налог и доступная страховка'
          ]
        },
        notableNegatives: {
          en: [
            'Oil-bathed timing belt demands strict oil discipline',
            'No automatic gearbox offered with 1.2T 130 hp',
            '3-cylinder hum audible under hard acceleration',
            'Rear-quarter visibility narrowed by estate pillars',
            'Costs more used than pre-facelift 1.4T 150 hp'
          ],
          de: [
            'Ölbad-Zahnriemen verlangt strikte Öl-Disziplin',
            'Keine Automatik für die 130-PS-Stufe erhältlich',
            'Dreizylinder-Ton beim starken Beschleunigen hörbar',
            'Breite Heck-Säulen schränken Rundumsicht ein',
            'Teurer als ein Vor-Facelift-1.4T mit 150 PS'
          ],
          ru: [
            'Ремень в масле требует строгого соблюдения масла',
            'Автомат не предлагался для версии 130 л.с.',
            'Тембр 3 цилиндров слышен при активном разгоне',
            'Широкие задние стойки сужают обзор назад-вбок',
            'Дороже дорестайлингового 1.4T на 150 л.с.'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.2L I3 Turbo DI (F12SHT)',
            de: '1.2L Reihen-3-Zylinder Turbo DI (F12SHT)',
            ru: '1.2L R3 Турбо DI (F12SHT)'
          },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,403 kg',
          sprint0100: '10.1 s',
          topSpeed: '215 km/h',
          peakTorque: '225 Nm @ 1,750–3,500 rpm',
          passingPunch: {
            en: 'Strong · Relaxed Cruiser',
            de: 'Kräftig · Entspannter Allrounder',
            ru: 'Уверенная · Комфортный запас'
          },
          realWorldFuel: '5.1–5.9 L/100km',
          tankRange: '48 L (~870 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@wetBelt',
          serviceWear: '@tierMod',
          valueRetention: '@retHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.2,
            badges: {
              en: ['Wet Timing Belt', 'Strict Oil Spec'],
              de: ['Ölbad-Zahnriemen', 'Strikte Ölvorgabe'],
              ru: ['Ремень в масле', 'Строгий допуск']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.2L Inline-3 GM E-Turbo DI (F12SHT)',
                      de: '1.2L Reihen-3-Zylinder GM E-Turbo DI (F12SHT)',
                      ru: '1.2L рядный 3-цил. GM E-Turbo DI (F12SHT)'
                    }
                  },
                  { k: 'displacement', v: '1,199 cc' },
                  { k: 'output', v: { en: '96 kW (130 HP)', de: '96 kW (130 PS)', ru: '96 кВт (130 л.с.)' } }
                ],
                note: {
                  en: 'Best-selling Facelift petrol engine (GM E-Turbo, not PSA PureTech); strict oil spec preserves the oil-bathed timing belt.',
                  de: 'Meistverkaufter Facelift-Benziner (GM E-Turbo, kein PSA-PureTech); exakte Ölfreigabe schützt den Ölbad-Zahnriemen.',
                  ru: 'Самый популярный бензин рестайлинга (GM E-Turbo, не PSA PureTech); точное масло критично для ремня ГРМ.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: {
                specs: [
                  {
                    k: 'injectionSystem',
                    v: {
                      en: 'High-Pressure Direct Petrol Injection + GPF',
                      de: 'Hochdruck-Direkteinspritzung + OPF',
                      ru: 'Прямой впрыск бензина + фильтр OPF'
                    }
                  },
                  {
                    k: 'valveWash',
                    v: {
                      en: '✕ Bypassed (No fuel wash on intake valves)',
                      de: '✕ Keine Ventilspülung (Direkt in Brennraum)',
                      ru: '✕ Не омываются (впрыск прямо в цилиндр)'
                    }
                  }
                ],
                note: {
                  en: 'Annual oil changes and occasional highway runs protect both the wet belt and GPF.',
                  de: 'Jährlicher Ölwechsel und gelegentliche Autobahnetappen schonen Riemen und OPF.',
                  ru: 'Ежегодная замена масла и выезды на трассу берегут ремень и фильтр OPF.'
                }
              }
            },
            dossier: {
              en: {
                headline: 'Sweet-Spot Facelift 130 HP — Buy Only With Exact Oil Records',
                strengths: [
                  'Strong 225 Nm torque and 215 km/h top speed with very modest fuel consumption.',
                  'Quieter Facelift cabin and crisp 6-speed manual ratio spread.'
                ],
                watchouts: [
                  'Oil-bathed wet timing belt is sensitive to wrong oil or long missed intervals.',
                  'Budget for preventive belt replacement around 90–120k km / 6–8 yrs.'
                ],
                beforeYouBuy: [
                  'Verify every annual service invoice lists manufacturer-approved oil.',
                  'Inspect oil cap area for clean honey-colored oil without black rubber flecks.',
                  'Accelerate cleanly from 2,000 rpm in 3rd gear checking for smooth boost.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual exact-spec synthetic oil & filter', cost: '€170–€240', ifIgnored: 'Wet-belt swelling', damageCost: '€1,600+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs, belt check & brake fluid', cost: '€210–€310', ifIgnored: 'Oil pickup debris', damageCost: '€1,800+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Preventive wet timing belt kit & sump clean', cost: '€950–€1,450', ifIgnored: 'Belt snap / starvation', damageCost: '€3,800+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch kit & dual-mass flywheel check', cost: '€740–€1,080', ifIgnored: 'Shudder & slip', damageCost: '€1,350+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Dampers, drop links & rear brake discs', cost: '€520–€820', ifIgnored: 'MOT failure', damageCost: '€1,100+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Turbocharger, GPF & cooling check', cost: '€850–€1,450', ifIgnored: 'Boost loss', damageCost: '€2,400–€3,800' }
                ]
              },
              de: {
                headline: 'Bester Facelift-Allrounder — nur mit exakter Ölwechsel-Historie',
                strengths: [
                  'Starke 225 Nm und 215 km/h Vmax bei sehr niedrigem Verbrauch.',
                  'Spürbar bessere Facelift-Dämmung und leichtgängige 6-Gang-Schaltung.'
                ],
                watchouts: [
                  'Ölbad-Zahnriemen reagiert empfindlich auf falsches Öl oder überzogene Intervalle.',
                  'Vorsorglichen Riemenwechsel nach 90–120 Tkm / 6–8 Jahren einplanen.'
                ],
                beforeYouBuy: [
                  'Alle jährlichen Ölwechsel-Rechnungen auf Herstellerfreigabe prüfen.',
                  'Öleinfülldeckel auf sauberes Öl ohne Abriebspuren kontrollieren.',
                  'Im 3. Gang ab 2.000 U/min sauber durchbeschleunigen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel exakt nach Freigabe', cost: '170–240 €', ifIgnored: 'Riemen-Aufquellen', damageCost: '1.600 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen, Riemen-Check & Bremsfl.', cost: '210–310 €', ifIgnored: 'Ölsieb-Verstopfung', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Ölbad-Zahnriemen + Ölwanne reinigen', cost: '950–1.450 €', ifIgnored: 'Riemenriss / Ölmangel', damageCost: '3.800 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung & ZMS prüfen', cost: '740–1.080 €', ifIgnored: 'Vibrationen / Rutschen', damageCost: '1.350 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Dämpfer, Koppelstangen & Bremse hinten', cost: '520–820 €', ifIgnored: 'HU-Mangel', damageCost: '1.100 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Turbolader, OPF & Kühlsystem prüfen', cost: '850–1.450 €', ifIgnored: 'Ladedruckverlust', damageCost: '2.400–3.800 €' }
                ]
              },
              ru: {
                headline: 'Лучший мотор рестайлинга — берите только с точной историей масла',
                strengths: [
                  'Уверенные 225 Н·м и 215 км/ч при очень скромном расходе топлива.',
                  'Тихий салон рестайлинга и удобная 6-ст. механика.'
                ],
                watchouts: [
                  'Ремень ГРМ в масле чувствителен к качеству и срокам замены масла.',
                  'Закладывайте превентивную замену ремня на 90–120 тыс. км / 6–8 лет.'
                ],
                beforeYouBuy: [
                  'Проверьте, чтобы в каждом чеке ТО значилось масло по допуску производителя.',
                  'Осмотрите маслозаливную горловину — масло должно быть чистым, без крошек.',
                  'Разгонитесь с 2 000 об/мин на 3-й передаче без рывков.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло строго по допуску', cost: '€170–240', ifIgnored: 'Разрушение ремня', damageCost: '€1 600+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи, осмотр ремня и тормозная жидкость', cost: '€210–310', ifIgnored: 'Забитый маслоприёмник', damageCost: '€1 800+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Замена ремня в масле + чистка поддона', cost: '€950–1 450', ifIgnored: 'Обрыв / масляное голодание', damageCost: '€3 800+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление и двухмассовый маховик', cost: '€740–1 080', ifIgnored: 'Вибрации и пробуксовка', damageCost: '€1 350+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Амортизаторы, стойки и задние диски', cost: '€520–820', ifIgnored: 'Провал техосмотра', damageCost: '€1 100+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Турбина, OPF и система охлаждения', cost: '€850–1 450', ifIgnored: 'Потеря наддува', damageCost: '€2 400–3 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['Crisp 6-MT M1X', 'Low Cruise RPM'], de: ['Leichte 6-Gang', 'Niedrige Drehzahl'], ru: ['Чёткая 6-МКПП', 'Низкие обороты'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Galvanized Shell', 'Facelift Updates'], de: ['Verzinkter Aufbau', 'Facelift-Stand'], ru: ['Оцинковка', 'Рестайлинг'] } },
          electronicsReliability: { score: 7.6, badges: { en: ['Updated Infotain.', 'Check Matrix LED'], de: ['Neues Navi/Radio', 'Matrix-LED prüfen'], ru: ['Новое мультимедиа', 'Проверка LED'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Extra Insulation', '3-Cyl Hum'], de: ['Bessere Dämmung', '3-Zyl.-Klang'], ru: ['Тише салон', 'Звук 3 цил.'] } },
          interiorQualityFeatures: { score: 7.3, badges: { en: ['Facelift Cluster', 'Physical Dials'], de: ['Facelift-Cockpit', 'Echte Tasten'], ru: ['Новые приборы', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.05m Turning', 'Long Estate Rear'], de: ['11,05m Wendekreis', 'Langes Kombi-Heck'], ru: ['Разворот 11,05м', 'Длинный универсал'] } },
          safetyProtection: { score: 7.7, badges: { en: ['5★ Euro NCAP', 'Better Camera'], de: ['5★ Euro NCAP', 'Neue Kamera'], ru: ['5★ Euro NCAP', 'Новая камера'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['Generous Rear', 'AGR Option'], de: ['Viel Fondplatz', 'AGR-Option'], ru: ['Просторный ряд', 'Опция AGR'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['540–1,630L Boot', 'Flat Floor'], de: ['540–1.630L Kofferraum', 'Ebener Boden'], ru: ['Багажник 540–1 630л', 'Ровный пол'] } },
          payloadTowing: { score: 7.6, badges: { en: ['1,403 kg Braked', '75 kg Roof'], de: ['1.403 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 403 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 6.3, badges: { en: ['10.1s 0–100 km/h', '215 km/h'], de: ['10,1s 0–100 km/h', '215 km/h'], ru: ['10,1с до 100 км/ч', '215 км/ч'] } },
          midRangeTorquePassing: { score: 6.3, badges: { en: ['225 Nm Turbo', 'Strong Mid-Range'], de: ['225 Nm Turbo', 'Guter Durchzug'], ru: ['225 Н·м турбо', 'Бодрая середина'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Light Chassis', 'Refined Steering'], de: ['Leichte Front', 'Präzise Lenkung'], ru: ['Лёгкий передок', 'Точный руль'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.8m', 'Easy Pedal'], de: ['4× Scheiben · ~35,8m', 'Gut dosierbar'], ru: ['4× диски · ~35,8м', 'Понятная педаль'] } },
          efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km', '48L Tank'], de: ['5,1–5,9 L/100km', '48L Tank'], ru: ['5,1–5,9 л/100 км', 'Бак 48 л'] } },
          taxInsuranceNorm: { score: 8.0, badges: { en: ['Euro 6d', 'Low Class'], de: ['Euro 6d', 'Günstige Klasse'], ru: ['Euro 6d', 'Низкий налог'] } },
          maintenanceRepairCosts: { score: 6.6,
            badges: { en: ['Wet-Belt Budget', 'Low Fuel Bills'], de: ['Ölbad-Riemen', 'Niedr. Verbrauch'], ru: ['Бюджет на ремень', 'Малый расход'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' },
                  action: { en: 'Manufacturer-spec synthetic oil & filter (wet-belt protection)', de: 'Ölwechsel exakt nach Freigabe (Riemenschutz)', ru: 'Замена масла строго по допуску (защита ремня)' },
                  cost: '€170–€240'
                },
                {
                  when: { en: '90,000–120,000 km / 6–8 yrs', de: '90.000–120.000 km / 6–8 J.', ru: '90–120 тыс. км / 6–8 лет' },
                  action: { en: 'Oil-bathed timing belt kit replacement & oil-pickup cleaning', de: 'Ölbad-Zahnriemen-Wechsel & Ölsieb reinigen', ru: 'Замена ремня ГРМ в масле и чистка маслоприёмника' },
                  cost: '€950–€1,450'
                }
              ],
              critical: [
                {
                  when: { en: '75,000–130,000 km', de: '75.000–130.000 km', ru: '75–130 тыс. км' },
                  action: { en: 'Degraded wet-belt particles clogging oil strainer', de: 'Riemenabrieb verstopft Ölsieb in der Ölwanne', ru: 'Частицы ремня забивают маслоприёмник' },
                  cost: '€950–€1,550',
                  risk: { en: 'Drop in oil pressure & bearing seizure', de: 'Öldruckverlust & Motorschaden', ru: 'Падение давления масла и клин' },
                  damage: '€3,500–€5,200'
                },
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Intake valve carbon buildup (short urban trips)', de: 'Verkokung an Einlassventilen (Kurzstrecke)', ru: 'Нагар на впускных клапанах (город)' },
                  cost: '€380–€650',
                  risk: { en: 'Rough idle & misfires under boost', de: 'Unrunder Leerlauf & Aussetzer', ru: 'Неровный холостой ход и пропуски' },
                  damage: '€800–€1,400'
                }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: { en: ['Best-Selling FL', 'Strong Demand'], de: ['Facelift-Bestseller', 'Hohe Nachfrage'], ru: ['Хит рестайлинга', 'Высокий спрос'] } }
        }
      },

      {
        id: '1.2-turbo-145',
        defaultGearboxId: '6-mt-m1x',
        gearboxes: [{ id: '6-mt-m1x', isDefault: true }],
        buyerFitGroup: 'petrol-fl-12t',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 145,
        drivetrain: 'FWD',
        engineBadge: '1.2L Turbo • 145 HP',
        engineSubLabel: {
          en: '1.2L 3-Cyl E-Turbo (08/2019–10/2021) • 6-MT • 225 Nm',
          de: '1.2L 3-Zyl. E-Turbo (08/2019–10/2021) • 6-Gang • 225 Nm',
          ru: '1.2L 3-цил. E-Turbo (08/2019–10/2021) • 6-МКПП • 225 Н·м'
        },
        originalMsrp: { en: '€23,290 New', de: '23.290 € Neu', ru: '€23 290 новый' },
        estUsedPrice: '€14,800',
        perkLabel: {
          en: 'Top Facelift Manual • 145 HP & Euro 6d',
          de: 'Top-Facelift-Handschalter • 145 PS & Euro 6d',
          ru: 'Топ-механика рестайлинга • 145 л.с. Евро-6d'
        },
        remarkablePositives: {
          en: [
            'Lively 145 hp with 220 km/h autobahn cruising speed',
            'Strong fuel economy around 5.6 L/100 km real world',
            'Refined Facelift cabin insulation and lighting',
            'Huge 540–1,630 L flat Sports Tourer luggage bay',
            'Low annual tax thanks to compact 1.2L displacement'
          ],
          de: [
            'Flotte 145 PS und 220 km/h Autobahntempo',
            'Sparsamer Praxisverbrauch um 5,6 L/100 km',
            'Bessere Facelift-Dämmung und LED-Ausstattung',
            'Großer 540–1.630-L-Kofferraum im Kombi-Heck',
            'Niedrige Steuer dank kleinem 1.2L-Hubraum'
          ],
          ru: [
            'Бодрые 145 л.с. и 220 км/ч на трассе',
            'Умеренный расход около 5,6 л/100 км',
            'Тише салон и свежая оптика рестайлинга',
            'Огромный ровный багажник 540–1 630 л',
            'Низкий налог благодаря объёму 1,2 л'
          ]
        },
        notableNegatives: {
          en: [
            'Oil-bathed wet timing belt needs strict oil care',
            'Same 225 Nm peak torque as cheaper 130 hp tune',
            '3-cylinder hum noticeable at high motorway revs',
            'No automatic option on 1.2T 145 hp (CVT is 1.4T)',
            'Higher purchase price over 130 hp sibling'
          ],
          de: [
            'Ölbad-Zahnriemen verlangt strikte Öl-Disziplin',
            'Identische 225 Nm wie die günstigere 130-PS-Stufe',
            'Dreizylinder-Klang bei höheren Drehzahlen hörbar',
            'Keine Automatik beim 1.2T (CVT nur beim 1.4T)',
            'Aufpreis gegenüber dem fast gleichen 130-PS-Motor'
          ],
          ru: [
            'Ремень в масле требует строгого допуска масла',
            'Те же 225 Н·м, что у более дешёвой версии 130 л.с.',
            'Тембр 3 цилиндров слышен на высоких оборотах',
            'Нет автомата на 1.2T (CVT только на 1.4T)',
            'Дороже почти идентичного 1.2T на 130 л.с.'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.2L I3 Turbo DI (F12SHV)',
            de: '1.2L Reihen-3-Zylinder Turbo DI (F12SHV)',
            ru: '1.2L R3 Турбо DI (F12SHV)'
          },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,403 kg',
          sprint0100: '9.8 s',
          topSpeed: '220 km/h',
          peakTorque: '225 Nm @ 1,750–3,500 rpm',
          passingPunch: {
            en: 'Brisk · Top-End Boost',
            de: 'Lebhaft · Starke Spitzenleistung',
            ru: 'Бодрая · Хорошие верхи'
          },
          realWorldFuel: '5.2–6.0 L/100km',
          tankRange: '48 L (~855 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierLow',
          timingDrive: '@wetBelt',
          serviceWear: '@tierMod',
          valueRetention: '@retHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.1,
            badges: {
              en: ['Wet Timing Belt', 'High-Output 1.2'],
              de: ['Ölbad-Zahnriemen', 'Stärkster 1.2T'],
              ru: ['Ремень в масле', 'Мощный 1.2T']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.2L Inline-3 GM E-Turbo DI (F12SHV)',
                      de: '1.2L Reihen-3-Zylinder GM E-Turbo DI (F12SHV)',
                      ru: '1.2L рядный 3-цил. GM E-Turbo DI (F12SHV)'
                    }
                  },
                  { k: 'displacement', v: '1,199 cc' },
                  { k: 'output', v: { en: '107 kW (145 HP)', de: '107 kW (145 PS)', ru: '107 кВт (145 л.с.)' } }
                ],
                note: {
                  en: 'Highest-output version of the GM E-Turbo 1.2L 3-cylinder; shares hardware and wet-belt requirements with 110/130 hp.',
                  de: 'Stärkste Ausbaustufe des GM-E-Turbo-1.2L; teilt Technik und Ölbad-Zahnriemen mit 110/130 PS.',
                  ru: 'Старшая версия 1.2L GM E-Turbo; полностью делит механику и требования к ремню в масле с 110/130 л.с.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: {
                specs: [
                  {
                    k: 'injectionSystem',
                    v: {
                      en: 'High-Pressure Direct Petrol Injection + GPF',
                      de: 'Hochdruck-Direkteinspritzung + OPF',
                      ru: 'Прямой впрыск бензина + фильтр OPF'
                    }
                  },
                  {
                    k: 'valveWash',
                    v: {
                      en: '✕ Bypassed (No fuel wash on intake valves)',
                      de: '✕ Keine Ventilspülung (Direkt in Brennraum)',
                      ru: '✕ Не омываются (впрыск прямо в цилиндр)'
                    }
                  }
                ],
                note: {
                  en: 'High specific output (121 hp/L) benefits from annual oil changes and cool-down care after fast autobahn runs.',
                  de: 'Hohe Literleistung (121 PS/L) profitiert von jährlichem Ölwechsel und kurzem Kaltfahren nach Vollgas.',
                  ru: 'Высокая форсировка (121 л.с./л) любит ежегодное масло и охлаждение турбины после трассы.'
                }
              }
            },
            dossier: {
              en: {
                headline: 'Fastest Facelift Manual — Same Wet-Belt Discipline Applies',
                strengths: [
                  'Impressive 220 km/h top speed from a compact 1.2L Euro 6d engine.',
                  'Low tax and strong economy when cruising calmly.'
                ],
                watchouts: [
                  'Same wet timing belt care required as 110/130 hp; higher boost raises oil heat slightly.',
                  'In everyday driving it feels very close to the cheaper 130 hp tune.'
                ],
                beforeYouBuy: [
                  'Check stamped annual oil-change history with exact manufacturer specification.',
                  'Inspect oil filler cap for any belt debris or sludge.',
                  'Test steady full-throttle pull in 3rd gear checking for smooth top-end boost.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual exact-spec synthetic oil & filter', cost: '€170–€240', ifIgnored: 'Wet-belt swelling', damageCost: '€1,600+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs, belt check & brake fluid', cost: '€210–€310', ifIgnored: 'Oil pickup debris', damageCost: '€1,800+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Preventive wet timing belt kit & sump clean', cost: '€950–€1,450', ifIgnored: 'Belt snap / starvation', damageCost: '€3,800+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch kit & dual-mass flywheel check', cost: '€740–€1,080', ifIgnored: 'Shudder & slip', damageCost: '€1,350+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Dampers, drop links & rear brake discs', cost: '€520–€820', ifIgnored: 'MOT failure', damageCost: '€1,100+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Turbocharger, GPF & cooling check', cost: '€880–€1,480', ifIgnored: 'Boost loss', damageCost: '€2,400–€3,800' }
                ]
              },
              de: {
                headline: 'Schnellster Facelift-Handschalter — gleiche Ölbad-Riemenpflege',
                strengths: [
                  'Beeindruckende 220 km/h Spitze aus nur 1,2 Litern Hubraum.',
                  'Niedrige Steuer und sparsamer Reiseverbrauch.'
                ],
                watchouts: [
                  'Gleiche Ölbad-Zahnriemen-Pflege nötig wie bei 110/130 PS.',
                  'Im Alltag kaum schneller als die oft günstigere 130-PS-Variante.'
                ],
                beforeYouBuy: [
                  'Jährliche Ölwechsel mit exakter Herstellerfreigabe kontrollieren.',
                  'Öleinfülldeckel auf sauberes Öl ohne Abrieb prüfen.',
                  'Im 3. Gang sauber ausdrehen — gleichmäßiger Ladedruck bis oben?'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel exakt nach Freigabe', cost: '170–240 €', ifIgnored: 'Riemen-Aufquellen', damageCost: '1.600 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen, Riemen-Check & Bremsfl.', cost: '210–310 €', ifIgnored: 'Ölsieb-Verstopfung', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Ölbad-Zahnriemen + Ölwanne reinigen', cost: '950–1.450 €', ifIgnored: 'Riemenriss / Ölmangel', damageCost: '3.800 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung & ZMS prüfen', cost: '740–1.080 €', ifIgnored: 'Vibrationen / Rutschen', damageCost: '1.350 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Dämpfer, Koppelstangen & Bremse hinten', cost: '520–820 €', ifIgnored: 'HU-Mangel', damageCost: '1.100 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Turbolader, OPF & Kühlsystem prüfen', cost: '880–1.480 €', ifIgnored: 'Ladedruckverlust', damageCost: '2.400–3.800 €' }
                ]
              },
              ru: {
                headline: 'Самая быстрая механика рестайлинга — те же правила для ремня',
                strengths: [
                  'Впечатляющие 220 км/ч максимальной скорости с объёма 1,2 литра.',
                  'Низкий налог и скромный расход при спокойной езде.'
                ],
                watchouts: [
                  'Те же строгие требования к маслу и ремню ГРМ, что у 110/130 л.с.',
                  'В городе почти не отличается по тяге от более дешёвой версии 130 л.с.'
                ],
                beforeYouBuy: [
                  'Проверьте ежегодные чеки ТО с точным допуском масла.',
                  'Осмотрите маслозаливную горловину на чистоту масла.',
                  'Проверьте ровный разгон до высоких оборотов на 3-й передаче.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло строго по допуску', cost: '€170–240', ifIgnored: 'Разрушение ремня', damageCost: '€1 600+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи, осмотр ремня и тормозная жидкость', cost: '€210–310', ifIgnored: 'Забитый маслоприёмник', damageCost: '€1 800+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Замена ремня в масле + чистка поддона', cost: '€950–1 450', ifIgnored: 'Обрыв / масляное голодание', damageCost: '€3 800+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление и двухмассовый маховик', cost: '€740–1 080', ifIgnored: 'Вибрации и пробуксовка', damageCost: '€1 350+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Амортизаторы, стойки и задние диски', cost: '€520–820', ifIgnored: 'Провал техосмотра', damageCost: '€1 100+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Турбина, OPF и система охлаждения', cost: '€880–1 480', ifIgnored: 'Потеря наддува', damageCost: '€2 400–3 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['Crisp 6-MT M1X', 'Low Cruise RPM'], de: ['Leichte 6-Gang', 'Niedrige Drehzahl'], ru: ['Чёткая 6-МКПП', 'Низкие обороты'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Galvanized Shell', 'Facelift Updates'], de: ['Verzinkter Aufbau', 'Facelift-Stand'], ru: ['Оцинковка', 'Рестайлинг'] } },
          electronicsReliability: { score: 7.6, badges: { en: ['Updated Infotain.', 'Check Matrix LED'], de: ['Neues Navi/Radio', 'Matrix-LED prüfen'], ru: ['Новое мультимедиа', 'Проверка LED'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Extra Insulation', '3-Cyl Hum'], de: ['Bessere Dämmung', '3-Zyl.-Klang'], ru: ['Тише салон', 'Звук 3 цил.'] } },
          interiorQualityFeatures: { score: 7.3, badges: { en: ['Facelift Cluster', 'Physical Dials'], de: ['Facelift-Cockpit', 'Echte Tasten'], ru: ['Новые приборы', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.05m Turning', 'Long Estate Rear'], de: ['11,05m Wendekreis', 'Langes Kombi-Heck'], ru: ['Разворот 11,05м', 'Длинный универсал'] } },
          safetyProtection: { score: 7.7, badges: { en: ['5★ Euro NCAP', 'Better Camera'], de: ['5★ Euro NCAP', 'Neue Kamera'], ru: ['5★ Euro NCAP', 'Новая камера'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['Generous Rear', 'AGR Option'], de: ['Viel Fondplatz', 'AGR-Option'], ru: ['Просторный ряд', 'Опция AGR'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['540–1,630L Boot', 'Flat Floor'], de: ['540–1.630L Kofferraum', 'Ebener Boden'], ru: ['Багажник 540–1 630л', 'Ровный пол'] } },
          payloadTowing: { score: 7.6, badges: { en: ['1,403 kg Braked', '75 kg Roof'], de: ['1.403 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 403 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 6.5, badges: { en: ['9.8s 0–100 km/h', '220 km/h'], de: ['9,8s 0–100 km/h', '220 km/h'], ru: ['9,8с до 100 км/ч', '220 км/ч'] } },
          midRangeTorquePassing: { score: 6.3, badges: { en: ['225 Nm Turbo', 'Strong Top End'], de: ['225 Nm Turbo', 'Starke Spitze'], ru: ['225 Н·м турбо', 'Бодрые верхи'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Light Chassis', 'Refined Steering'], de: ['Leichte Front', 'Präzise Lenkung'], ru: ['Лёгкий передок', 'Точный руль'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.8m', 'Easy Pedal'], de: ['4× Scheiben · ~35,8m', 'Gut dosierbar'], ru: ['4× диски · ~35,8м', 'Понятная педаль'] } },
          efficiencyFuel: { score: 8.0, badges: { en: ['5.2–6.0 L/100km', '48L Tank'], de: ['5,2–6,0 L/100km', '48L Tank'], ru: ['5,2–6,0 л/100 км', 'Бак 48 л'] } },
          taxInsuranceNorm: { score: 7.9, badges: { en: ['Euro 6d', 'Low Class'], de: ['Euro 6d', 'Günstige Klasse'], ru: ['Euro 6d', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 6.6,
            badges: { en: ['Wet-Belt Budget', 'Low Fuel Bills'], de: ['Ölbad-Riemen', 'Niedr. Verbrauch'], ru: ['Бюджет на ремень', 'Малый расход'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' },
                  action: { en: 'Manufacturer-spec synthetic oil & filter (wet-belt protection)', de: 'Ölwechsel exakt nach Freigabe (Riemenschutz)', ru: 'Замена масла строго по допуску (защита ремня)' },
                  cost: '€170–€240'
                },
                {
                  when: { en: '90,000–120,000 km / 6–8 yrs', de: '90.000–120.000 km / 6–8 J.', ru: '90–120 тыс. км / 6–8 лет' },
                  action: { en: 'Oil-bathed timing belt kit replacement & oil-pickup cleaning', de: 'Ölbad-Zahnriemen-Wechsel & Ölsieb reinigen', ru: 'Замена ремня ГРМ в масле и чистка маслоприёмника' },
                  cost: '€950–€1,450'
                }
              ],
              critical: [
                {
                  when: { en: '75,000–130,000 km', de: '75.000–130.000 km', ru: '75–130 тыс. км' },
                  action: { en: 'Degraded wet-belt particles clogging oil strainer', de: 'Riemenabrieb verstopft Ölsieb in der Ölwanne', ru: 'Частицы ремня забивают маслоприёмник' },
                  cost: '€950–€1,550',
                  risk: { en: 'Drop in oil pressure & bearing seizure', de: 'Öldruckverlust & Motorschaden', ru: 'Падение давления масла и клин' },
                  damage: '€3,500–€5,200'
                },
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Intake valve carbon buildup (short urban trips)', de: 'Verkokung an Einlassventilen (Kurzstrecke)', ru: 'Нагар на впускных клапанах (город)' },
                  cost: '€380–€650',
                  risk: { en: 'Rough idle & misfires under boost', de: 'Unrunder Leerlauf & Aussetzer', ru: 'Неровный холостой ход и пропуски' },
                  damage: '€800–€1,400'
                }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: { en: ['Rare 145 HP FL', 'Strong Demand'], de: ['Seltenes Facelift', 'Gute Nachfrage'], ru: ['Редкий 145 л.с.', 'Хороший спрос'] } }
        }
      },
      {
        id: '1.4-turbo-145-cvt',
        defaultGearboxId: 'cvt-vt40',
        gearboxes: [{ id: 'cvt-vt40', isDefault: true }],
        buyerFitGroup: 'petrol-fl-14t-cvt',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 145,
        drivetrain: 'FWD',
        engineBadge: '1.4L Turbo • 145 HP',
        engineSubLabel: {
          en: '1.4L 3-Cyl E-Turbo (08/2019–10/2021) • CVT • 236 Nm',
          de: '1.4L 3-Zyl. E-Turbo (08/2019–10/2021) • CVT • 236 Nm',
          ru: '1.4L 3-цил. E-Turbo (08/2019–10/2021) • CVT • 236 Н·м'
        },
        originalMsrp: { en: '€24,990 New', de: '24.990 € Neu', ru: '€24 990 новый' },
        estUsedPrice: '€15,400',
        perkLabel: {
          en: 'Timing Chain + Smooth CVT • Facelift Auto',
          de: 'Steuerkette + Sanftes CVT • Facelift-Automatik',
          ru: 'Цепь ГРМ + плавный CVT • Рестайлинг-автомат'
        },
        remarkablePositives: {
          en: [
            'Timing chain replaces the wet belt found on 1.2T',
            'Smooth stepless CVT excels in city stop-and-go',
            'Euro 6d Facelift cabin with upgraded insulation',
            'Huge 540–1,630 L flat Sports Tourer luggage bay',
            'Effortless 236 Nm daily torque with calm cruise'
          ],
          de: [
            'Steuerkette statt Ölbad-Zahnriemen wie beim 1.2T',
            'Sehr geschmeidiges CVT im dichten Stadtverkehr',
            'Ruhiges Euro-6d-Facelift mit guter Dämmung',
            'Großer 540–1.630-L-Kofferraum im Kombi-Heck',
            'Angenehme 236 Nm für entspanntes Gleiten'
          ],
          ru: [
            'Цепь ГРМ вместо ремня в масле, как у 1.2T',
            'Плавный вариатор CVT идеален для городских пробок',
            'Тихий рестайлинг Евро-6d с хорошей шумоизоляцией',
            'Огромный ровный багажник 540–1 630 л',
            'Уверенные 236 Н·м для спокойной езды'
          ]
        },
        notableNegatives: {
          en: [
            'CVT rubber-band feel softens sporty feedback',
            'Fuel burn roughly 0.6 L higher than 1.2T manual',
            'CVT fluid needs strict 60,000 km servicing',
            '3-cylinder note rises during hard overtaking',
            'Higher used price reflects scarce auto supply'
          ],
          de: [
            'CVT-Gummibandeffekt nimmt sportliche Schärfe',
            'Verbrauch rund 0,6 L über dem 1.2T-Handschalter',
            'CVT-Getriebeöl braucht strikte 60-Tkm-Wechsel',
            'Dreizylinder-Klang beim starken Überholen hörbar',
            'Knappes Automatik-Angebot treibt Gebrauchtpreise'
          ],
          ru: [
            'Характер вариатора CVT сглаживает спортивный отклик',
            'Расход примерно на 0,6 л выше механики 1.2T',
            'Вариатор CVT требует замены масла раз в 60 тыс. км',
            'Звук 3 цилиндров растёт при резком обгоне',
            'Выше цена на вторичке из-за редкого автомата'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.4L I3 Turbo DI (F14SHT)',
            de: '1.4L Reihen-3-Zylinder Turbo DI (F14SHT)',
            ru: '1.4L R3 Турбо DI (F14SHT)'
          },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@cvt',
          clutchDmf: '@torqueConv',
          towingBraked: '1,403 kg',
          sprint0100: '9.9 s',
          topSpeed: '210 km/h',
          peakTorque: '236 Nm @ 1,500–3,500 rpm',
          passingPunch: {
            en: 'Smooth · Stepless CVT Glide',
            de: 'Sanft · Stufenloses CVT-Gleiten',
            ru: 'Плавная · Бесступенчатый CVT'
          },
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '48 L (~775 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod',
          valueRetention: '@retHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: {
              en: ['Timing Chain (No Wet Belt)', 'Euro 6d E-Turbo'],
              de: ['Steuerkette (kein Riemen)', 'Euro-6d-E-Turbo'],
              ru: ['Цепь ГРМ (не ремень)', 'Евро-6d E-Turbo']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.4L Inline-3 GM E-Turbo DI (F14SHT)',
                      de: '1.4L Reihen-3-Zylinder GM E-Turbo DI (F14SHT)',
                      ru: '1.4L рядный 3-цил. GM E-Turbo DI (F14SHT)'
                    }
                  },
                  { k: 'displacement', v: '1,342 cc' },
                  { k: 'output', v: { en: '107 kW (145 HP)', de: '107 kW (145 PS)', ru: '107 кВт (145 л.с.)' } }
                ],
                note: {
                  en: 'Facelift automatic-only 3-cylinder using a timing chain instead of the 1.2T wet belt — simpler long-term timing maintenance.',
                  de: 'Automatik-Spezialist des Facelifts mit Steuerkette statt Ölbad-Zahnriemen — entspannter im Langzeit-Unterhalt.',
                  ru: 'Эксклюзивно автоматический мотор рестайлинга с цепью ГРМ вместо ремня в масле — надёжнее вдолгую.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: {
                specs: [
                  {
                    k: 'injectionSystem',
                    v: {
                      en: 'High-Pressure Direct Petrol Injection + GPF',
                      de: 'Hochdruck-Direkteinspritzung + OPF',
                      ru: 'Прямой впрыск бензина + фильтр OPF'
                    }
                  },
                  {
                    k: 'valveWash',
                    v: {
                      en: '✕ Bypassed (No fuel wash on intake valves)',
                      de: '✕ Keine Ventilspülung (Direkt in Brennraum)',
                      ru: '✕ Не омываются (впрыск прямо в цилиндр)'
                    }
                  }
                ],
                note: {
                  en: 'Timing chain removes wet-belt oil anxiety; stick to annual oil changes and 60k km CVT fluid refreshes.',
                  de: 'Die Steuerkette nimmt die Ölbad-Sorge; jährlicher Ölwechsel und 60-Tkm-CVT-Service sichern lange Haltbarkeit.',
                  ru: 'Цепь снимает риск ремня в масле; ежегодное масло и замена жидкости CVT раз в 60 тыс. км сохраняют ресурс.'
                }
              }
            },
            dossier: {
              en: {
                headline: 'Chain-Driven Facelift Automatic — Calm Cruiser With CVT Care',
                strengths: [
                  'Uses a timing chain instead of the 1.2T oil-bathed wet belt.',
                  'Smooth torque-converter-assisted CVT excels in urban stop-and-go.'
                ],
                watchouts: [
                  'GM VT40 CVT requires regular fluid/filter service every 60,000 km.',
                  'Stepless revs feel less direct than a conventional stepped automatic.'
                ],
                beforeYouBuy: [
                  'Test steady city acceleration and hill starts for zero CVT belt slip or judder.',
                  'Check service records for annual oil changes and scheduled CVT fluid service.',
                  'Start dead cold listening for quiet timing chain tensioner operation.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual synthetic oil & filter service', cost: '€170–€240', ifIgnored: 'Chain tensioner varnish', damageCost: '€1,400+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'CVT fluid/filter service & spark plugs', cost: '€340–€480', ifIgnored: 'CVT chain wear & whine', damageCost: '€2,600+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Coolant hoses, thermostat & intake carbon check', cost: '€280–€450', ifIgnored: 'Rough idle / coolant leak', damageCost: '€950–€1,700' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Second CVT fluid service & suspension refresh', cost: '€580–€880', ifIgnored: 'CVT overheat / MOT fail', damageCost: '€2,800+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Dampers, drop links & rear brake discs', cost: '€520–€820', ifIgnored: 'Uneven tyre wear', damageCost: '€1,100+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain & CVT hydraulic pressure test', cost: '€950–€1,650', ifIgnored: 'Chain stretch / CVT slip', damageCost: '€3,000–€4,500' }
                ]
              },
              de: {
                headline: 'Ketten-Automatik im Facelift — entspannter Gleiter mit CVT-Pflege',
                strengths: [
                  'Steuerkette statt Ölbad-Zahnriemen wie bei den 1.2T-Brüdern.',
                  'Sanftes CVT mit Wandler spielt im Stadtstau seine Stärke aus.'
                ],
                watchouts: [
                  'Das VT40-CVT braucht alle 60.000 km frisches CVT-Öl samt Filter.',
                  'Stufenlose Drehzahl-Akustik wirkt weniger direkt als klassische Stufenautomaten.'
                ],
                beforeYouBuy: [
                  'Im Stadtverkehr und am Berg auf absolut ruckfreies Anfahren ohne Schlupf achten.',
                  'Serviceheft auf jährliche Ölwechsel und CVT-Ölservice prüfen.',
                  'Kaltstart auf ruhigen Lauf der Steuerkette anhören.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & Filter', cost: '170–240 €', ifIgnored: 'Kettenspanner-Ablagerungen', damageCost: '1.400 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'CVT-Öl-/Filterwechsel & Zündkerzen', cost: '340–480 €', ifIgnored: 'CVT-Kettenverschleiß', damageCost: '2.600 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Thermostat, Schläuche & Einlasscheck', cost: '280–450 €', ifIgnored: 'Leck / unrunder Lauf', damageCost: '950–1.700 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Zweiter CVT-Ölservice & Fahrwerk', cost: '580–880 €', ifIgnored: 'CVT-Überhitzung / HU', damageCost: '2.800 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Dämpfer, Koppelstangen & Bremse hinten', cost: '520–820 €', ifIgnored: 'Reifenverschleiß', damageCost: '1.100 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkette & CVT-Druckprüfung', cost: '950–1.650 €', ifIgnored: 'Kettenlängung / CVT-Schlupf', damageCost: '3.000–4.500 €' }
                ]
              },
              ru: {
                headline: 'Рестайлинг с цепью и CVT — спокойный автомат для города',
                strengths: [
                  'Цепь ГРМ вместо ремня в масляной ванне, как у 1.2T.',
                  'Плавный вариатор CVT с гидротрансформатором удобен в пробках.'
                ],
                watchouts: [
                  'Вариатор VT40 требует замены жидкости и фильтра каждые 60 000 км.',
                  'Монотонный разгон CVT менее эмоционален, чем у классического автомата.'
                ],
                beforeYouBuy: [
                  'Проверьте плавное трогание в горку и разгон без рывков и пробуксовок.',
                  'Сверьте историю ежегодного масла и сервиса жидкости CVT.',
                  'Послушайте холодный пуск на тихую работу цепи ГРМ.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло и фильтр', cost: '€170–240', ifIgnored: 'Износ натяжителя цепи', damageCost: '€1 400+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло/фильтр CVT и свечи зажигания', cost: '€340–480', ifIgnored: 'Износ цепи вариатора', damageCost: '€2 600+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Термостат, шланги и осмотр впуска', cost: '€280–450', ifIgnored: 'Течь / неровный ход', damageCost: '€950–1 700' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Вторая замена масла CVT и подвеска', cost: '€580–880', ifIgnored: 'Перегрев CVT / ТО', damageCost: '€2 800+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Амортизаторы, стойки и задние диски', cost: '€520–820', ifIgnored: 'Износ шин', damageCost: '€1 100+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Цепь ГРМ и тест давления CVT', cost: '€950–1 650', ifIgnored: 'Растяжение / пробуксовка', damageCost: '€3 000–4 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.2, badges: { en: ['Smooth CVT', 'Fluid Every 60k'], de: ['Sanftes CVT', 'Öl alle 60 Tkm'], ru: ['Плавный CVT', 'Масло каждые 60 тыс.'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Galvanized Shell', 'Facelift Updates'], de: ['Verzinkter Aufbau', 'Facelift-Stand'], ru: ['Оцинковка', 'Рестайлинг'] } },
          electronicsReliability: { score: 7.6, badges: { en: ['Updated Infotain.', 'Check Matrix LED'], de: ['Neues Navi/Radio', 'Matrix-LED prüfen'], ru: ['Новое мультимедиа', 'Проверка LED'] } },
          rideNoiseComfort: { score: 7.5, badges: { en: ['Smooth Glide', 'Extra Insulation'], de: ['Sanftes Gleiten', 'Bessere Dämmung'], ru: ['Плавный ход', 'Тише салон'] } },
          interiorQualityFeatures: { score: 7.3, badges: { en: ['Facelift Cluster', 'Physical Dials'], de: ['Facelift-Cockpit', 'Echte Tasten'], ru: ['Новые приборы', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.05m Turning', 'Long Estate Rear'], de: ['11,05m Wendekreis', 'Langes Kombi-Heck'], ru: ['Разворот 11,05м', 'Длинный универсал'] } },
          safetyProtection: { score: 7.7, badges: { en: ['5★ Euro NCAP', 'Better Camera'], de: ['5★ Euro NCAP', 'Neue Kamera'], ru: ['5★ Euro NCAP', 'Новая камера'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['Generous Rear', 'AGR Option'], de: ['Viel Fondplatz', 'AGR-Option'], ru: ['Просторный ряд', 'Опция AGR'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['540–1,630L Boot', 'Flat Floor'], de: ['540–1.630L Kofferraum', 'Ebener Boden'], ru: ['Багажник 540–1 630л', 'Ровный пол'] } },
          payloadTowing: { score: 7.6, badges: { en: ['1,403 kg Braked', '75 kg Roof'], de: ['1.403 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 403 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 6.3, badges: { en: ['9.9s 0–100 km/h', '210 km/h'], de: ['9,9s 0–100 km/h', '210 km/h'], ru: ['9,9с до 100 км/ч', '210 км/ч'] } },
          midRangeTorquePassing: { score: 6.5, badges: { en: ['236 Nm Turbo', 'Stepless Pull'], de: ['236 Nm Turbo', 'Stufenloser Zug'], ru: ['236 Н·м турбо', 'Ровная тяга'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Balanced', 'Comfort Bias'], de: ['Ausgewogen', 'Komfortbetont'], ru: ['Сбалансированное', 'Комфорт'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.8m', 'Easy Pedal'], de: ['4× Scheiben · ~35,8m', 'Gut dosierbar'], ru: ['4× диски · ~35,8м', 'Понятная педаль'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '48L Tank'], de: ['5,8–6,6 L/100km', '48L Tank'], ru: ['5,8–6,6 л/100 км', 'Бак 48 л'] } },
          taxInsuranceNorm: { score: 7.8, badges: { en: ['Euro 6d', 'Low–Mod Class'], de: ['Euro 6d', 'Günstige Klasse'], ru: ['Euro 6d', 'Умеренный налог'] } },
          maintenanceRepairCosts: { score: 7.1,
            badges: { en: ['Chain (No Belt)', 'CVT Oil 60k'], de: ['Steuerkette', 'CVT-Öl 60 Tkm'], ru: ['Цепь ГРМ', 'Масло CVT 60 тыс.'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' },
                  action: { en: 'Synthetic oil & filter (protects chain tensioner)', de: 'Ölwechsel & Filter (Kettenspannerschutz)', ru: 'Замена масла и фильтра (защита натяжителя)' },
                  cost: '€160–€230'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'CVT fluid & filter service', de: 'CVT-Getriebeöl- & Filterwechsel', ru: 'Замена масла и фильтра вариатора CVT' },
                  cost: '€260–€390'
                }
              ],
              critical: [
                {
                  when: { en: '110,000–170,000 km', de: '110.000–170.000 km', ru: '110–170 тыс. км' },
                  action: { en: 'CVT steel chain / valve body wear (neglected fluid)', de: 'CVT-Ketten- / Ventilblock-Verschleiß (altes Öl)', ru: 'Износ цепи / гидроблока CVT (старое масло)' },
                  cost: '€1,600–€2,600',
                  risk: { en: 'Shudder under acceleration & slip', de: 'Ruckeln & Schlupf beim Anfahren', ru: 'Рывки и пробуксовка при разгоне' },
                  damage: '€2,800–€3,900'
                },
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Intake valve carbon buildup (short urban trips)', de: 'Verkokung an Einlassventilen (Kurzstrecke)', ru: 'Нагар на впускных клапанах (город)' },
                  cost: '€380–€650',
                  risk: { en: 'Rough idle & misfires under boost', de: 'Unrunder Leerlauf & Aussetzer', ru: 'Неровный холостой ход и пропуски' },
                  damage: '€800–€1,400'
                }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: { en: ['Scarce Auto FL', 'Strong Retention'], de: ['Seltenes Auto', 'Guter Werterhalt'], ru: ['Редкий автомат', 'Держит цену'] } }
        }
      },

      {
        id: '1.5-diesel-105',
        defaultGearboxId: '6-mt-m32',
        gearboxes: [{ id: '6-mt-m32', isDefault: true }],
        buyerFitGroup: 'diesel-fl-15d',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 105,
        drivetrain: 'FWD',
        engineBadge: '1.5L Diesel • 105 HP',
        engineSubLabel: {
          en: '1.5L 3-Cyl Diesel AdBlue (08/2019–10/2021) • 6-MT • 260 Nm',
          de: '1.5L 3-Zyl. Diesel AdBlue (08/2019–10/2021) • 6-Gang • 260 Nm',
          ru: '1.5L 3-цил. Дизель AdBlue (08/2019–10/2021) • 6-МКПП • 260 Н·м'
        },
        originalMsrp: { en: '€22,690 New', de: '22.690 € Neu', ru: '€22 690 новый' },
        estUsedPrice: '€13,200',
        perkLabel: {
          en: 'Euro 6d AdBlue Diesel • ~4.3 L/100 km',
          de: 'Euro-6d-AdBlue-Diesel • ~4,3 L/100 km',
          ru: 'Дизель Евро-6d с AdBlue • ~4,3 л/100 км'
        },
        remarkablePositives: {
          en: [
            'Ultra-low real-world fuel burn near 4.3 L/100 km',
            'Euro 6d SCR/AdBlue clears urban emission zones',
            '1,100+ km practical motorway tank range',
            'Huge 540–1,630 L flat Sports Tourer luggage bay',
            'Improved Facelift insulation and LED lighting'
          ],
          de: [
            'Extrem sparsamer Verbrauch um 4,3 L/100 km',
            'Euro 6d mit AdBlue für alle Umweltzonen',
            'Über 1.100 km Reichweite auf der Langstrecke',
            'Großer 540–1.630-L-Kofferraum im Kombi-Heck',
            'Verbesserte Facelift-Dämmung und LED-Technik'
          ],
          ru: [
            'Сверхнизкий расход около 4,3 л/100 км',
            'Евро-6d с AdBlue для любых эко-зон городов',
            'Более 1 100 км хода на одном баке 48 л',
            'Огромный ровный багажник 540–1 630 л',
            'Тише салон и свежая оптика рестайлинга'
          ]
        },
        notableNegatives: {
          en: [
            'Rear-mounted timing chain costly to replace',
            'Modest 105 hp feels relaxed rather than brisk',
            '3-cylinder diesel clatter louder when cold',
            'AdBlue/NOx sensors add long-term maintenance items',
            'DPF dislikes short urban commuter trips'
          ],
          de: [
            'Hintere Steuerkette teuer beim Austausch',
            '105 PS wirken eher ruhig als spritzig',
            'Dreizylinder-Diesel kalt spürbar kerniger',
            'AdBlue-System & NOx-Sensoren als Zusatzkosten',
            'DPF mag keine häufigen Kurzstrecken'
          ],
          ru: [
            'Задняя цепь ГРМ дорога при замене',
            '105 л.с. рассчитаны на спокойный ритм',
            'Звук 3-цил. дизеля заметнее на холодную',
            'Система AdBlue и датчики NOx — лишний риск',
            'DPF не любит короткие городские поездки'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.5L I3 Diesel (F15DVC)',
            de: '1.5L Reihen-3-Zylinder Diesel (F15DVC)',
            ru: '1.5L R3 Дизель (F15DVC)'
          },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,403 kg',
          sprint0100: '10.6 s',
          topSpeed: '200 km/h',
          peakTorque: '260 Nm @ 1,500–2,500 rpm',
          passingPunch: {
            en: 'Steady · Economy-Tuned Diesel',
            de: 'Ruhig · Auf Effizienz abgestimmt',
            ru: 'Ровная · Настроен на экономию'
          },
          realWorldFuel: '3.9–4.7 L/100km',
          tankRange: '48 L (~1,115 km)',
          euroNorm: 'Euro 6d (AdBlue)',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod',
          valueRetention: '@retHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.4,
            badges: {
              en: ['Rear Chain Check', 'Euro 6d AdBlue'],
              de: ['Hintere Kette prüfen', 'Euro 6d AdBlue'],
              ru: ['Задняя цепь', 'Евро-6d AdBlue']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.5L Inline-3 GM Common-Rail Diesel (F15DVC)',
                      de: '1.5L Reihen-3-Zylinder GM Diesel (F15DVC)',
                      ru: '1.5L рядный 3-цил. GM дизель (F15DVC)'
                    }
                  },
                  { k: 'displacement', v: '1,496 cc' },
                  { k: 'output', v: { en: '77 kW (105 HP)', de: '77 kW (105 PS)', ru: '77 кВт (105 л.с.)' } }
                ],
                note: {
                  en: 'Facelift GM 3-cylinder diesel replacing the 1.6 CDTI; cleaner Euro 6d emissions with AdBlue SCR, still uses a rear-mounted timing chain.',
                  de: 'Facelift-Dreizylinder-Diesel als Nachfolger des 1.6 CDTI; sauber dank Euro 6d & AdBlue, aber weiterhin mit hinterer Kette.',
                  ru: 'Рестайлинговый 3-цил. дизель GM на смену 1.6 CDTI; чистый Евро-6d с AdBlue, но цепь ГРМ осталась сзади.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Ultra-Frugal Euro 6d Commuter Diesel — Mind AdBlue & Rear Chain',
                strengths: [
                  'Exceptional ~4.3 L/100 km real-world economy and 1,100+ km tank range.',
                  'Modern Euro 6d AdBlue emissions compliance for European cities.'
                ],
                watchouts: [
                  'Rear-mounted timing chain still sits against the gearbox bellhousing.',
                  'Check AdBlue injector crystallization and NOx sensors on higher-mileage cars.'
                ],
                beforeYouBuy: [
                  'Start dead cold and listen behind the block for quiet timing chain operation.',
                  'Check dashboard for AdBlue level/system warnings or countdown messages.',
                  'Verify documented motorway usage rather than pure short-trip city history.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual synthetic oil & AdBlue top-up', cost: '€180–€260', ifIgnored: 'SCR warning / tensioner wear', damageCost: '€1,400+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Diesel fuel filter & AdBlue nozzle check', cost: '€180–€290', ifIgnored: 'Crystallized AdBlue fault', damageCost: '€850–€1,400' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Timing chain inspection / tensioner check', cost: '€1,250–€1,850', ifIgnored: 'Chain rattle / jump', damageCost: '€3,400+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch/DMF & M32 gearbox bearing check', cost: '€1,100–€1,650', ifIgnored: 'Bearing whine / shudder', damageCost: '€2,400+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'EGR cooler, dampers & rear brake discs', cost: '€580–€950', ifIgnored: 'Limp mode / MOT fail', damageCost: '€1,300+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF clean & NOx/SCR module check', cost: '€800–€1,550', ifIgnored: 'Emissions countdown lock', damageCost: '€2,200–€3,500' }
                ]
              },
              de: {
                headline: 'Sparsamster Facelift-Diesel — AdBlue & hintere Kette prüfen',
                strengths: [
                  'Überragende ~4,3 L/100 km Praxisverbrauch und 1.100+ km Reichweite.',
                  'Zukunftssichere Euro-6d-Abgasnorm dank SCR/AdBlue.'
                ],
                watchouts: [
                  'Weiterhin getriebeseitige Steuerkette mit entsprechendem Arbeitsaufwand.',
                  'AdBlue-Einspritzdüse und NOx-Sensoren bei höheren Laufleistungen prüfen.'
                ],
                beforeYouBuy: [
                  'Kaltstart genau auf ruhigen Lauf der hinteren Steuerkette abhören.',
                  'Kombiinstrument auf AdBlue-Warnungen oder Restkilometer-Meldungen prüfen.',
                  'Auf überwiegende Langstrecken-Nutzung achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & AdBlue auffüllen', cost: '180–260 €', ifIgnored: 'SCR-Fehler / Spanner-Verschleiß', damageCost: '1.400 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Dieselfilter & AdBlue-Düse prüfen', cost: '180–290 €', ifIgnored: 'Kristallisation / Warnmeldung', damageCost: '850–1.400 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Hintere Steuerkette / Spanner prüfen', cost: '1.250–1.850 €', ifIgnored: 'Kettenrasseln / Sprung', damageCost: '3.400 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung/ZMS & M32-Lager prüfen', cost: '1.100–1.650 €', ifIgnored: 'Lagerschaden / Ruckeln', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'AGR-Kühler, Dämpfer & Bremsen hinten', cost: '580–950 €', ifIgnored: 'Notlauf / HU-Mangel', damageCost: '1.300 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Reinigung & NOx/SCR-Check', cost: '800–1.550 €', ifIgnored: 'Startsperre durch Abgasfehler', damageCost: '2.200–3.500 €' }
                ]
              },
              ru: {
                headline: 'Самый экономичный дизель рестайлинга — проверьте AdBlue и цепь',
                strengths: [
                  'Феноменальные ~4,3 л/100 км и более 1 100 км на одном баке.',
                  'Чистый стандарт Евро-6d с мочевиной AdBlue.'
                ],
                watchouts: [
                  'Задняя цепь ГРМ по-прежнему расположена со стороны КПП.',
                  'На больших пробегах возможна кристаллизация форсунки AdBlue и износ NOx.'
                ],
                beforeYouBuy: [
                  'Послушайте холодный пуск со стороны КПП на отсутствие треска цепи.',
                  'Проверьте панель приборов на ошибки и предупреждения AdBlue.',
                  'Предпочитайте машины с трассовым, а не чисто городским пробегом.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло и долив AdBlue', cost: '€180–260', ifIgnored: 'Ошибки SCR / натяжитель', damageCost: '€1 400+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Топливный фильтр и осмотр форсунки AdBlue', cost: '€180–290', ifIgnored: 'Засор мочевиной', damageCost: '€850–1 400' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Проверка задней цепи ГРМ / натяжителя', cost: '€1 250–1 850', ifIgnored: 'Стук / перескок цепи', damageCost: '€3 400+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление/ДММ и подшипники M32', cost: '€1 100–1 650', ifIgnored: 'Поломка КПП', damageCost: '€2 400+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'ЕГР, амортизаторы и задние тормоза', cost: '€580–950', ifIgnored: 'Аварийный режим', damageCost: '€1 300+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Мойка DPF и диагностика NOx/SCR', cost: '€800–1 550', ifIgnored: 'Блокировка запуска SCR', damageCost: '€2 200–3 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 6.9, badges: { en: ['M32 Bearing Check', 'Long 6th Gear'], de: ['M32-Lager prüfen', 'Langer 6. Gang'], ru: ['Подшипники M32', 'Длинная 6-я'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Galvanized Shell', 'Facelift Updates'], de: ['Verzinkter Aufbau', 'Facelift-Stand'], ru: ['Оцинковка', 'Рестайлинг'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Updated Infotain.', 'AdBlue Sensors'], de: ['Neues Navi/Radio', 'AdBlue-Sensoren'], ru: ['Новое мультимедиа', 'Датчики AdBlue'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Extra Insulation', '3-Cyl Diesel Note'], de: ['Bessere Dämmung', '3-Zyl.-Dieselton'], ru: ['Тише салон', 'Тембр дизеля'] } },
          interiorQualityFeatures: { score: 7.3, badges: { en: ['Facelift Cluster', 'Physical Dials'], de: ['Facelift-Cockpit', 'Echte Tasten'], ru: ['Новые приборы', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.05m Turning', 'Long Estate Rear'], de: ['11,05m Wendekreis', 'Langes Kombi-Heck'], ru: ['Разворот 11,05м', 'Длинный универсал'] } },
          safetyProtection: { score: 7.7, badges: { en: ['5★ Euro NCAP', 'Better Camera'], de: ['5★ Euro NCAP', 'Neue Kamera'], ru: ['5★ Euro NCAP', 'Новая камера'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['Generous Rear', 'AGR Option'], de: ['Viel Fondplatz', 'AGR-Option'], ru: ['Просторный ряд', 'Опция AGR'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['540–1,630L Boot', 'Flat Floor'], de: ['540–1.630L Kofferraum', 'Ebener Boden'], ru: ['Багажник 540–1 630л', 'Ровный пол'] } },
          payloadTowing: { score: 7.6, badges: { en: ['1,403 kg Braked', '75 kg Roof'], de: ['1.403 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 403 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 5.8, badges: { en: ['10.6s 0–100 km/h', '200 km/h'], de: ['10,6s 0–100 km/h', '200 km/h'], ru: ['10,6с до 100 км/ч', '200 км/ч'] } },
          midRangeTorquePassing: { score: 6.9, badges: { en: ['260 Nm Diesel', 'Calm Pull'], de: ['260 Nm Diesel', 'Ruhiger Zug'], ru: ['260 Н·м дизель', 'Ровная тяга'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Light Chassis', 'Predictable'], de: ['Leichtfüßig', 'Berechenbar'], ru: ['Лёгкое шасси', 'Понятная рулёжка'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.8m', 'Easy Pedal'], de: ['4× Scheiben · ~35,8m', 'Gut dosierbar'], ru: ['4× диски · ~35,8м', 'Понятная педаль'] } },
          efficiencyFuel: { score: 9.3, badges: { en: ['3.9–4.7 L/100km', '1,115 km Range'], de: ['3,9–4,7 L/100km', '1.115 km Reichw.'], ru: ['3,9–4,7 л/100 км', 'Запас 1 115 км'] } },
          taxInsuranceNorm: { score: 7.1, badges: { en: ['Euro 6d AdBlue', 'Clean Diesel'], de: ['Euro 6d AdBlue', 'Sauberer Diesel'], ru: ['Евро-6d AdBlue', 'Чистый дизель'] } },
          maintenanceRepairCosts: { score: 6.6,
            badges: { en: ['Rear Chain + SCR', 'Top MPG'], de: ['Kette + AdBlue', 'Sehr sparsam'], ru: ['Цепь + AdBlue', 'Мин. расход'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' },
                  action: { en: 'Fresh synthetic oil & AdBlue tank top-up', de: 'Ölwechsel & AdBlue nachfüllen', ru: 'Замена масла и долив AdBlue' },
                  cost: '€170–€240'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Diesel fuel filter & gearbox oil check', de: 'Dieselfilter & Getriebeöl prüfen', ru: 'Топливный фильтр и проверка масла МКПП' },
                  cost: '€160–€250'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Rear timing chain & tensioner (gearbox-out)', de: 'Steuerkette hinten (Getriebe-Ausbau)', ru: 'Задняя цепь ГРМ (со снятием КПП)' },
                  cost: '€1,300–€1,950',
                  risk: { en: 'Cold-start rattle progressing to chain jump', de: 'Kaltstart-Rasseln bis Kettensprung', ru: 'Стук на холодную и перескок цепи' },
                  damage: '€3,400–€5,200'
                },
                {
                  when: { en: '90,000–160,000 km', de: '90.000–160.000 km', ru: '90–160 тыс. км' },
                  action: { en: 'AdBlue injector crystallization / NOx sensor fault', de: 'AdBlue-Düse kristallisiert / NOx-Sensor', ru: 'Форсунка AdBlue / датчик NOx' },
                  cost: '€480–€950',
                  risk: { en: 'No-start countdown warning', de: 'Startsperre-Countdown im Display', ru: 'Предупреждение о блокировке пуска' },
                  damage: '€1,100–€1,800'
                }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: { en: ['Euro 6d Diesel', 'Steady Demand'], de: ['Euro-6d-Diesel', 'Solide Nachfrage'], ru: ['Дизель Евро-6d', 'Ровный спрос'] } }
        }
      },

      {
        id: '1.5-diesel-122',
        defaultGearboxId: '6-mt-m32',
        gearboxes: [
          { id: '6-mt-m32', isDefault: true },
          {
            id: '9-at-9t50',
            estUsedPrice: '€15,800',
            specOverrides: {
              sprint0100: '10.9 s',
              topSpeed: '205 km/h',
              realWorldFuel: '4.6–5.4 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.0, badges: { en: ['10.9s 0–100 km/h', '205 km/h'], de: ['10,9s 0–100 km/h', '205 km/h'], ru: ['10,9с до 100 км/ч', '205 км/ч'] } },
              efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '48L Tank'], de: ['4,6–5,4 L/100km', '48L Tank'], ru: ['4,6–5,4 л/100 км', 'Бак 48 л'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-fl-15d',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 122,
        drivetrain: 'FWD',
        engineBadge: '1.5L Diesel • 122 HP',
        engineSubLabel: {
          en: '1.5L 3-Cyl Diesel AdBlue (08/2019–10/2021) • 6-MT / 9-AT • 300 Nm',
          de: '1.5L 3-Zyl. Diesel AdBlue (08/2019–10/2021) • 6-Gang / 9-AT • 300 Nm',
          ru: '1.5L 3-цил. Дизель AdBlue (08/2019–10/2021) • 6-МКПП / 9-АКПП • 300 Н·м'
        },
        originalMsrp: { en: '€23,990 New', de: '23.990 € Neu', ru: '€23 990 новый' },
        estUsedPrice: '€14,500',
        perkLabel: {
          en: 'Best Facelift Diesel • Optional 9-AT Auto',
          de: 'Bester Facelift-Diesel • Optionale 9-AT',
          ru: 'Лучший дизель рестайлинга • Опция 9-АКПП'
        },
        remarkablePositives: {
          en: [
            'Strong 300 Nm torque with ~4.5 L/100 km real burn',
            'Optional silky GM 9T50 9-speed torque converter',
            'Euro 6d AdBlue clears modern city emission zones',
            '1,050+ km motorway range on a single 48 L tank',
            'Huge 540–1,630 L flat Sports Tourer luggage bay'
          ],
          de: [
            'Starke 300 Nm bei rund 4,5 L/100 km Praxisverbrauch',
            'Optionale sanfte GM-9T50-9-Stufen-Automatik',
            'Euro 6d mit AdBlue für alle Umweltzonen',
            'Über 1.050 km Reichweite auf der Autobahn',
            'Großer 540–1.630-L-Kofferraum im Kombi-Heck'
          ],
          ru: [
            'Тяговитые 300 Н·м при расходе около 4,5 л/100 км',
            'Опциональный плавный 9-ст. автомат GM 9T50',
            'Евро-6d с AdBlue для всех городских эко-зон',
            'Более 1 050 км хода на трассе с одного бака',
            'Огромный ровный багажник 540–1 630 л'
          ]
        },
        notableNegatives: {
          en: [
            'Rear-mounted timing chain costly to replace',
            'AdBlue/NOx sensors add long-term upkeep items',
            '9-AT adds modest city fuel burn over 6-MT',
            '3-cylinder diesel note audible on cold mornings',
            'Higher purchase price on well-spec’d 9-AT cars'
          ],
          de: [
            'Hintere Steuerkette teuer beim Austausch',
            'AdBlue-System & NOx-Sensoren als Zusatzkosten',
            '9-AT verbraucht in der Stadt etwas mehr als 6-Gang',
            'Dreizylinder-Diesel beim Kaltstart kerniger',
            'Höherer Kaufpreis bei gefragten 9-AT-Modellen'
          ],
          ru: [
            'Задняя цепь ГРМ дорога при замене',
            'Система AdBlue и датчики NOx требуют внимания',
            '9-АКПП расходует чуть больше механики в городе',
            'Звук 3-цил. дизеля заметнее на холодную',
            'Дороже на вторичке в версиях с 9-АКПП'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.5L I3 Diesel (F15DVH)',
            de: '1.5L Reihen-3-Zylinder Diesel (F15DVH)',
            ru: '1.5L R3 Дизель (F15DVH)'
          },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '10.3 s',
          topSpeed: '210 km/h',
          peakTorque: '300 Nm @ 1,750–2,500 rpm',
          passingPunch: {
            en: 'Effortless · Quiet 9-AT Option',
            de: 'Souverän · Ruhige 9-AT optional',
            ru: 'Уверенная · Опция тихой 9-АКПП'
          },
          realWorldFuel: '4.1–4.9 L/100km',
          tankRange: '48 L (~1,065 km)',
          euroNorm: 'Euro 6d (AdBlue)',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod',
          valueRetention: '@retHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.4,
            badges: {
              en: ['Rear Chain Check', '300 Nm + AdBlue'],
              de: ['Hintere Kette prüfen', '300 Nm + AdBlue'],
              ru: ['Задняя цепь', '300 Н·м + AdBlue']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.5L Inline-3 GM Common-Rail Diesel (F15DVH)',
                      de: '1.5L Reihen-3-Zylinder GM Diesel (F15DVH)',
                      ru: '1.5L рядный 3-цил. GM дизель (F15DVH)'
                    }
                  },
                  { k: 'displacement', v: '1,496 cc' },
                  { k: 'output', v: { en: '90 kW (122 HP)', de: '90 kW (122 PS)', ru: '90 кВт (122 л.с.)' } }
                ],
                note: {
                  en: 'Flagship Facelift diesel offering 300 Nm and optional 9-speed GM 9T50 automatic; ideal long-distance company-car spec.',
                  de: 'Top-Diesel des Facelifts mit 300 Nm und optionaler 9-Gang-Automatik (9T50) — ideal für Vielfahrer.',
                  ru: 'Старший дизель рестайлинга с тягой 300 Н·м и опцией 9-ст. автомата 9T50 для больших пробегов.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Top Facelift Autobahn Diesel — Pair With 9-AT for Calm Miles',
                strengths: [
                  '300 Nm torque and whisper-quiet 9-speed automatic cruising make long trips effortless.',
                  'Strong ~4.5 L/100 km fuel economy with modern Euro 6d compliance.'
                ],
                watchouts: [
                  'Rear-mounted timing chain stays expensive if tensioner rattle develops.',
                  'Verify AdBlue injector cleanliness and zero emission warning messages.'
                ],
                beforeYouBuy: [
                  'Start completely cold listening closely behind the block for timing chain rattle.',
                  'On 9-AT cars, verify silky upshifts at city speeds and smooth warm D-to-R shift.',
                  'Check dashboard for any AdBlue/SCR warnings or countdown messages.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual synthetic oil & AdBlue top-up', cost: '€180–€260', ifIgnored: 'SCR warning / tensioner wear', damageCost: '€1,400+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Diesel fuel filter & 9-AT ATF refresh', cost: '€380–€520', ifIgnored: 'Harsh shifts / AdBlue fault', damageCost: '€1,500+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Timing chain inspection / tensioner check', cost: '€1,300–€1,950', ifIgnored: 'Chain rattle / jump', damageCost: '€3,500+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch/DMF (or second 9-AT ATF service)', cost: '€750–€1,650', ifIgnored: 'Bearing whine / shudder', damageCost: '€2,400+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'EGR cooler, dampers & rear brake discs', cost: '€580–€950', ifIgnored: 'Limp mode / MOT fail', damageCost: '€1,300+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF clean & NOx/SCR module check', cost: '€820–€1,580', ifIgnored: 'Emissions countdown lock', damageCost: '€2,200–€3,500' }
                ]
              },
              de: {
                headline: 'Bester Facelift-Diesel — mit 9-AT ideal für Vielfahrer',
                strengths: [
                  '300 Nm Drehmoment und sehr niedrige Drehzahlen mit der optionalen 9-Gang-Automatik.',
                  'Sparsame ~4,5 L/100 km Praxisverbrauch bei sauberer Euro-6d-Norm.'
                ],
                watchouts: [
                  'Hintere Steuerkette bleibt bei Rasseln arbeits- und kostenintensiv.',
                  'AdBlue-Einspritzdüse und NOx-Sensoren auf Fehlermeldungen prüfen.'
                ],
                beforeYouBuy: [
                  'Kaltstart genau auf ruhigen Lauf der hinteren Steuerkette prüfen.',
                  'Bei 9-AT auf geschmeidige Schaltvorgänge in der Stadt und warmen D/R-Wechsel achten.',
                  'Auf AdBlue-/SCR-Warnmeldungen im Display achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & AdBlue auffüllen', cost: '180–260 €', ifIgnored: 'SCR-Fehler / Spanner', damageCost: '1.400 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Dieselfilter & 9-AT-Getriebeölwechsel', cost: '380–520 €', ifIgnored: 'Ruckeln / AdBlue-Störung', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Hintere Steuerkette / Spanner prüfen', cost: '1.300–1.950 €', ifIgnored: 'Kettenrasseln / Sprung', damageCost: '3.500 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung/ZMS (oder 2. 9-AT-Ölwechsel)', cost: '750–1.650 €', ifIgnored: 'Lagerschaden / Ruckeln', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'AGR-Kühler, Dämpfer & Bremsen hinten', cost: '580–950 €', ifIgnored: 'Notlauf / HU-Mangel', damageCost: '1.300 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Reinigung & NOx/SCR-Check', cost: '820–1.580 €', ifIgnored: 'Startsperre durch Abgasfehler', damageCost: '2.200–3.500 €' }
                ]
              },
              ru: {
                headline: 'Лучший дизель рестайлинга — оптимум с 9-ст. автоматом',
                strengths: [
                  '300 Н·м тяги и очень низкие обороты с опциональным 9-ст. автоматом.',
                  'Экономичные ~4,5 л/100 км и современный стандарт Евро-6d.'
                ],
                watchouts: [
                  'Задняя цепь ГРМ остаётся дорогой при появлении шума.',
                  'Проверяйте чистоту форсунки AdBlue и отсутствие ошибок NOx.'
                ],
                beforeYouBuy: [
                  'Послушайте холодный пуск со стороны КПП на отсутствие треска цепи.',
                  'На 9-АКПП проверьте плавность переключений в городе и D/R на горячую.',
                  'Убедитесь, что на панели нет предупреждений AdBlue/SCR.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло и долив AdBlue', cost: '€180–260', ifIgnored: 'Ошибки SCR / натяжитель', damageCost: '€1 400+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Топливный фильтр и масло 9-АКПП', cost: '€380–520', ifIgnored: 'Рывки / сбой AdBlue', damageCost: '€1 500+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Проверка задней цепи ГРМ / натяжителя', cost: '€1 300–1 950', ifIgnored: 'Стук / перескок цепи', damageCost: '€3 500+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление/ДММ (или 2-е масло 9-АКПП)', cost: '€750–1 650', ifIgnored: 'Поломка КПП / рывки', damageCost: '€2 400+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'ЕГР, амортизаторы и задние тормоза', cost: '€580–950', ifIgnored: 'Аварийный режим', damageCost: '€1 300+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Мойка DPF и диагностика NOx/SCR', cost: '€820–1 580', ifIgnored: 'Блокировка запуска SCR', damageCost: '€2 200–3 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['6-MT / 9-AT Opt.', 'Low Cruise RPM'], de: ['6-Gang / 9-AT opt.', 'Niedrige Drehzahl'], ru: ['6-МКПП / 9-АКПП', 'Низкие обороты'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Galvanized Shell', 'Facelift Updates'], de: ['Verzinkter Aufbau', 'Facelift-Stand'], ru: ['Оцинковка', 'Рестайлинг'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Updated Infotain.', 'AdBlue Sensors'], de: ['Neues Navi/Radio', 'AdBlue-Sensoren'], ru: ['Новое мультимедиа', 'Датчики AdBlue'] } },
          rideNoiseComfort: { score: 7.5, badges: { en: ['Extra Insulation', 'Low 9-AT RPM'], de: ['Bessere Dämmung', 'Ruhig mit 9-AT'], ru: ['Тише салон', 'Тихая 9-АКПП'] } },
          interiorQualityFeatures: { score: 7.3, badges: { en: ['Facelift Cluster', 'Physical Dials'], de: ['Facelift-Cockpit', 'Echte Tasten'], ru: ['Новые приборы', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.9, badges: { en: ['11.05m Turning', 'Long Estate Rear'], de: ['11,05m Wendekreis', 'Langes Kombi-Heck'], ru: ['Разворот 11,05м', 'Длинный универсал'] } },
          safetyProtection: { score: 7.7, badges: { en: ['5★ Euro NCAP', 'Better Camera'], de: ['5★ Euro NCAP', 'Neue Kamera'], ru: ['5★ Euro NCAP', 'Новая камера'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['Generous Rear', 'AGR Option'], de: ['Viel Fondplatz', 'AGR-Option'], ru: ['Просторный ряд', 'Опция AGR'] } },
          interiorBootSpace: { score: 8.6, badges: { en: ['540–1,630L Boot', 'Flat Floor'], de: ['540–1.630L Kofferraum', 'Ebener Boden'], ru: ['Багажник 540–1 630л', 'Ровный пол'] } },
          payloadTowing: { score: 7.8, badges: { en: ['1,500 kg Braked', '75 kg Roof'], de: ['1.500 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 500 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 6.0, badges: { en: ['10.3s 0–100 km/h', '210 km/h'], de: ['10,3s 0–100 km/h', '210 km/h'], ru: ['10,3с до 100 км/ч', '210 км/ч'] } },
          midRangeTorquePassing: { score: 7.6, badges: { en: ['300 Nm Diesel', 'Strong Cruise'], de: ['300 Nm Diesel', 'Souveräner Zug'], ru: ['300 Н·м дизель', 'Уверенный ход'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Light Chassis', 'Composed'], de: ['Leichtfüßig', 'Spurtreu'], ru: ['Лёгкое шасси', 'Собранный ход'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.8m', 'Easy Pedal'], de: ['4× Scheiben · ~35,8m', 'Gut dosierbar'], ru: ['4× диски · ~35,8м', 'Понятная педаль'] } },
          efficiencyFuel: { score: 9.1, badges: { en: ['4.1–4.9 L/100km', '1,065 km Range'], de: ['4,1–4,9 L/100km', '1.065 km Reichw.'], ru: ['4,1–4,9 л/100 км', 'Запас 1 065 км'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 6d AdBlue', 'Clean Diesel'], de: ['Euro 6d AdBlue', 'Sauberer Diesel'], ru: ['Евро-6d AdBlue', 'Чистый дизель'] } },
          maintenanceRepairCosts: { score: 6.7,
            badges: { en: ['Rear Chain + SCR', 'Top MPG'], de: ['Kette + AdBlue', 'Sehr sparsam'], ru: ['Цепь + AdBlue', 'Мин. расход'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' },
                  action: { en: 'Fresh synthetic oil & AdBlue tank top-up', de: 'Ölwechsel & AdBlue nachfüllen', ru: 'Замена масла и долив AdBlue' },
                  cost: '€170–€240'
                },
                {
                  when: { en: '80,000 km / 5 yrs', de: '80.000 km / 5 Jahre', ru: '80 000 км / 5 лет' },
                  action: { en: 'Diesel fuel filter & 9-AT ATF fluid service', de: 'Dieselfilter & 9-AT-Ölwechsel (ATF)', ru: 'Топливный фильтр и масло 9-АКПП (ATF)' },
                  cost: '€290–€420'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Rear timing chain & tensioner (gearbox-out)', de: 'Steuerkette hinten (Getriebe-Ausbau)', ru: 'Задняя цепь ГРМ (со снятием КПП)' },
                  cost: '€1,300–€1,950',
                  risk: { en: 'Cold-start rattle progressing to chain jump', de: 'Kaltstart-Rasseln bis Kettensprung', ru: 'Стук на холодную и перескок цепи' },
                  damage: '€3,500–€5,400'
                },
                {
                  when: { en: '90,000–160,000 km', de: '90.000–160.000 km', ru: '90–160 тыс. км' },
                  action: { en: 'AdBlue injector crystallization / NOx sensor fault', de: 'AdBlue-Düse kristallisiert / NOx-Sensor', ru: 'Форсунка AdBlue / датчик NOx' },
                  cost: '€480–€950',
                  risk: { en: 'No-start countdown warning', de: 'Startsperre-Countdown im Display', ru: 'Предупреждение о блокировке пуска' },
                  damage: '€1,100–€1,800'
                }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: { en: ['Sought-After FL', '9-AT Holds Value'], de: ['Gefragtes FL', '9-AT wertstabil'], ru: ['Ликвидный FL', '9-АКПП в цене'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Mahagoni Braun Metallic', code: 'G4I', hex: '#4B3328', glow: 'rgba(98, 66, 52, 0.24)', isDefault: true },
    { name: 'Schnee Weiß', code: 'GAZ', hex: '#F2F4F7', glow: 'rgba(242, 244, 247, 0.16)' },
    { name: 'Argon Silber Metallic', code: 'GAN', hex: '#C3C9D1', glow: 'rgba(195, 201, 209, 0.16)' },
    { name: 'Quarz Grau Metallic', code: 'G7Q', hex: '#636A72', glow: 'rgba(99, 106, 114, 0.18)' },
    { name: 'Onyx Schwarz Metallic', code: 'GB9', hex: '#181C23', glow: 'rgba(65, 76, 92, 0.2)' },
    { name: 'Chili Rot', code: 'GG2', hex: '#A91F2A', glow: 'rgba(169, 31, 42, 0.22)' },
    { name: 'Tiefsee Blau Metallic', code: 'G4B', hex: '#1E3F6B', glow: 'rgba(30, 63, 107, 0.22)' },
    { name: 'Smaragd Grün Metallic', code: 'G4J', hex: '#1E4C42', glow: 'rgba(30, 76, 66, 0.22)' },
    { name: 'Rouge Braun Metallic', code: 'G4O', hex: '#5D3338', glow: 'rgba(93, 51, 56, 0.22)' }
  ],
  engineDates: {
    '1.4-ecotec-100': '10/2015–07/2019',
    '1.0-turbo-105': '10/2015–07/2019',
    '1.4-turbo-125': '10/2015–07/2019',
    '1.4-turbo-150': '10/2015–07/2019',
    '1.6-turbo-200': '04/2016–07/2019',
    '1.6-cdti-110': '10/2015–07/2019',
    '1.6-cdti-136': '10/2015–07/2019',
    '1.6-biturbo-160': '04/2016–07/2019',
    '1.2-turbo-110': '08/2019–10/2021',
    '1.2-turbo-130': '08/2019–10/2021',
    '1.2-turbo-145': '08/2019–10/2021',
    '1.4-turbo-145-cvt': '08/2019–10/2021',
    '1.5-diesel-105': '08/2019–10/2021',
    '1.5-diesel-122': '08/2019–10/2021'
  },
  inDepth: {
    defaultEngineId: '1.4-turbo-150',
    defaultGroupKey: 'petrol-pre-fl-lspi',
    verdict: {
      en: 'The **Opel Astra K Sports Tourer** is one of Europe’s smartest value compact estates. Shedding up to 190 kg versus the heavy Astra J transformed its steering, efficiency, and everyday comfort while keeping a **huge 540–1,630 L flat load bay**. Optional **AGR ergonomic front seats** and **IntelliLux Matrix LED headlights** punch well above its used-market price tag.\n\nEngine choice decides long-term ownership costs: early pre-facelift **1.4 Turbo (125/150 hp)** units demand verified **Dexos1 Gen2 oil** to avoid LSPI risk, **1.6 CDTI / 1.5D diesels** carry an expensive **rear-mounted timing chain**, and Facelift **1.2 Turbo** models rely on an **oil-bathed wet belt**. For maximum peace of mind, look for a well-documented **2018+ 1.4T**, a **Facelift 1.4T CVT** (timing chain), or the underrated **1.6 Turbo (200 hp)**.',
      de: 'Der **Opel Astra K Sports Tourer** gehört zu den vernünftigsten Preis-Leistungs-Kombis der Kompaktklasse. Bis zu 190 kg weniger Gewicht als beim Astra J machen ihn **spürbar handlicher und sparsamer**, ohne den **riesigen 540–1.630-L-Kofferraum** zu opfern. Optionale **AGR-Ergonomiesitze** und **IntelliLux-Matrix-LED-Scheinwerfer** spielen deutlich über dem Gebrauchtwagenpreis.\n\nEntscheidend ist der richtige Motor: Frühe Vor-Facelift-**1.4 Turbo (125/150 PS)** brauchen lückenlose **Dexos1-Gen2-Ölwechsel** (LSPI-Schutz), die **1.6 CDTI / 1.5D Diesel** haben eine teure **getriebeseitige Steuerkette**, und der Facelift-**1.2 Turbo** nutzt einen **Ölbad-Zahnriemen**. Wer maximale Ruhe sucht, wählt einen gepflegten **1.4T ab 2018**, den **Facelift-1.4T CVT** (Steuerkette) oder den unterschätzten **1.6 Turbo (200 PS)**.',
      ru: '**Opel Astra K Sports Tourer** — один из самых выгодных компактных универсалов на европейской вторичке. Похудев до 190 кг по сравнению с Astra J, он стал заметно **живее и экономичнее**, сохранив **огромный ровный багажник 540–1 630 л**. Опциональные **ортопедические сиденья AGR** и **матричные фары IntelliLux LED** ощущаются классом выше своей цены.\n\nГлавное при покупке — выбор мотора: ранние **1.4 Turbo (125/150 л.с.)** требуют строго **Dexos1 Gen2** от LSPI, дизели **1.6 CDTI / 1.5D** оснащены дорогой **задней цепью ГРМ**, а рестайлинговый **1.2 Turbo** — **ремнём ГРМ в масле**. Самые спокойные варианты — ухоженный **1.4T от 2018 года**, рестайлинговый **1.4T CVT** (с цепью) или крепкий **1.6 Turbo (200 л.с.)**.'
    },
    engineCosts: {
      '1.4-ecotec-100': { group: 'petrol-na', avgFuelL100: 6.6, fuelPrice: 1.72, tax: 112, ins: 520, service: 230 },
      '1.0-turbo-105': { group: 'petrol-pre-fl-turbo', avgFuelL100: 5.6, fuelPrice: 1.72, tax: 54, ins: 540, service: 260 },
      '1.4-turbo-125': { group: 'petrol-pre-fl-lspi', avgFuelL100: 6.1, fuelPrice: 1.72, tax: 92, ins: 590, service: 280 },
      '1.4-turbo-150': { group: 'petrol-pre-fl-lspi', avgFuelL100: 6.2, fuelPrice: 1.72, tax: 96, ins: 630, service: 290 },
      '1.6-turbo-200': { group: 'petrol-perf', avgFuelL100: 7.3, fuelPrice: 1.78, tax: 148, ins: 760, service: 340 },
      '1.6-cdti-110': { group: 'diesel-16-cdti', avgFuelL100: 4.5, fuelPrice: 1.66, tax: 158, ins: 620, service: 310 },
      '1.6-cdti-136': { group: 'diesel-16-cdti', avgFuelL100: 4.8, fuelPrice: 1.66, tax: 170, ins: 660, service: 320 },
      '1.6-biturbo-160': { group: 'diesel-16-biturbo', avgFuelL100: 5.0, fuelPrice: 1.66, tax: 192, ins: 740, service: 360 },
      '1.2-turbo-110': { group: 'petrol-fl-12t', avgFuelL100: 5.4, fuelPrice: 1.72, tax: 86, ins: 560, service: 290 },
      '1.2-turbo-130': { group: 'petrol-fl-12t', avgFuelL100: 5.5, fuelPrice: 1.72, tax: 94, ins: 600, service: 295 },
      '1.2-turbo-145': { group: 'petrol-fl-12t', avgFuelL100: 5.6, fuelPrice: 1.72, tax: 98, ins: 635, service: 300 },
      '1.4-turbo-145-cvt': { group: 'petrol-fl-14t-cvt', avgFuelL100: 6.2, fuelPrice: 1.72, tax: 112, ins: 660, service: 310 },
      '1.5-diesel-105': { group: 'diesel-fl-15d', avgFuelL100: 4.3, fuelPrice: 1.66, tax: 190, ins: 630, service: 310 },
      '1.5-diesel-122': { group: 'diesel-fl-15d', avgFuelL100: 4.5, fuelPrice: 1.66, tax: 198, ins: 670, service: 320 }
    },
    groups: {
      'petrol-na': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Low Defect Rate', note: 'Solid suspension and rust scores across 5–9 yr checks.' },
            { source: 'ADAC Pannenstatistik', value: 'Reliable Base', note: 'Port-injected 1.4 avoids turbo and GPF roadside faults.' },
            { source: 'Owner Survey', value: 'High Value', note: 'Lowest purchase and routine maintenance bills in lineup.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Geringe Mängelquote', note: 'Solide Werte bei Karosserie, Rostschutz und Fahrwerk.' },
            { source: 'ADAC Pannenstatistik', value: 'Robuste Basis', note: 'Saugmotor ohne Turbo- oder OPF-Pannenrisiko.' },
            { source: 'Käufer-Feedback', value: 'Sehr günstig', note: 'Niedrigste Kauf- und Wartungskosten im Astra-K-Programm.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Низкий % поломок', note: 'Достойные оценки по кузову, антикору и ходовой.' },
            { source: 'ADAC Pannenstatistik', value: 'Надёжная база', note: 'Атмосферник без рисков турбины и фильтра OPF.' },
            { source: 'Опрос владельцев', value: 'Минимальный бюджет', note: 'Самые низкие цены покупки и планового ТО.' }
          ]
        },
        extendedChecks: {
          en: [
            'Listen dead cold for any brief front timing chain rattle.',
            'Inspect plastic thermostat housing and coolant flanges for dried pink crust.',
            'Verify clean annual oil-change stamps and F17 5-speed shift precision.'
          ],
          de: [
            'Kaltstart auf kurzes Rasseln der vorderen Steuerkette anhören.',
            'Kunststoff-Thermostatgehäuse auf getrocknete Kühlmittelspuren prüfen.',
            'Jährliche Ölwechsel und saubere F17-Schaltbarkeit testen.'
          ],
          ru: [
            'Послушайте холодный запуск на отсутствие треска передней цепи.',
            'Осмотрите пластиковый корпус термостата на следы антифриза.',
            'Проверьте регулярность замены масла и чёткость 5-ст. МКПП F17.'
          ]
        },
        savingsNote: {
          en: 'Avoids turbochargers, dual-mass flywheels, particulate filters, and expensive rear timing chains.',
          de: 'Spart Turbolader, Zweimassenschwungrad, Partikelfilter und teure hintere Steuerketten.',
          ru: 'Нет турбины, двухмассового маховика, сажевого фильтра и дорогой задней цепи.'
        },
        market: {
          supplyDemand: {
            en: 'Modest supply, mostly entry Selection/Edition trims owned privately.',
            de: 'Überschaubares Angebot, meist privat gefahrene Selection/Edition-Modelle.',
            ru: 'Небольшой выбор, в основном базовые комплектации из частных рук.'
          },
          sweetSpot: {
            en: '2016–2018 Edition under 90,000 km with parking sensors (€7,800–€9,400).',
            de: '2016–2018 Edition unter 90 Tkm mit Parksensoren (7.800–9.400 €).',
            ru: '2016–2018 Edition до 90 тыс. км с парктрониками (€7 800–9 400).'
          },
          outlook3to5yr: {
            en: 'Gentle depreciation floor (~€5,600–€6,900) due to low entry price.',
            de: 'Flacher Wertverlust (ca. 5.600–6.900 €) dank niedrigem Einstiegspreis.',
            ru: 'Плавное снижение цены (€5 600–6 900) благодаря невысокому порогу входа.'
          }
        },
        watchoutExtra: {
          en: [
            'Test air-conditioning cooling performance and rear wiper motor operation.',
            'Inspect rear brake disc faces for corrosion from light urban driving.'
          ],
          de: [
            'Klimaanlage auf volle Kühlleistung und Heckwischer auf Funktion prüfen.',
            'Hintere Bremsscheiben auf Tragbild-Rost durch Kurzstrecken achten.'
          ],
          ru: [
            'Проверьте эффективность кондиционера и работу заднего дворника.',
            'Осмотрите задние тормозные диски на коррозию от спокойной езды.'
          ]
        }
      },
      'petrol-pre-fl-turbo': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Above Average', note: 'Lightweight chassis wears tyres and suspension slowly.' },
            { source: 'ADAC Pannenstatistik', value: 'Good', note: 'Well-sorted 1.0T when serviced with Dexos1 Gen2 oil.' },
            { source: 'Owner Survey', value: 'Very Frugal', note: 'Real-world fuel bills rival small diesels on mixed routes.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Überdurchschnittlich', note: 'Leichtes Fahrwerk schont Reifen und Achslenker.' },
            { source: 'ADAC Pannenstatistik', value: 'Gut', note: 'Zuverlässiger 1.0T mit Dexos1-Gen2-Ölpflege.' },
            { source: 'Käufer-Feedback', value: 'Sehr sparsam', note: 'Praxisverbrauch liegt nahe an kleinen Dieseln.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Лёгкое шасси бережёт шины и сайлентблоки.' },
            { source: 'ADAC Pannenstatistik', value: 'Хорошо', note: 'Надёжный 1.0T при использовании масла Dexos1 Gen2.' },
            { source: 'Опрос владельцев', value: 'Очень экономичен', note: 'Расход близок к компактным дизелям.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check annual oil invoices for Dexos1 Gen2 specification.',
            'Test 3rd-gear pull from 2,000 rpm for smooth boost without hesitation.',
            'Avoid Easytronic 3.0 without testing slow stop-and-go engagement.'
          ],
          de: [
            'Ölrechnungen auf Freigabe Dexos1 Gen2 kontrollieren.',
            'Im 3. Gang ab 2.000 U/min ruckfrei durchbeschleunigen.',
            'Easytronic 3.0 vor dem Kauf unbedingt im Stop-and-go testen.'
          ],
          ru: [
            'Проверьте в чеках ТО наличие допуска Dexos1 Gen2.',
            'Ускорьтесь с 2 000 об/мин на 3-й передаче без провалов.',
            'Обязательно проверьте робот Easytronic 3.0 в медленном движении.'
          ]
        },
        savingsNote: {
          en: 'Combines minimal road tax with sub-6 L/100 km real-world petrol consumption.',
          de: 'Kombiniert minimale Kfz-Steuer mit unter 6 L/100 km Praxisverbrauch.',
          ru: 'Сочетает минимальный налог с реальным расходом менее 6 л/100 км.'
        },
        market: {
          supplyDemand: {
            en: 'Healthy German supply of 5-speed manual cars; Easytronic is rare.',
            de: 'Gutes Angebot an 5-Gang-Handschaltern; Easytronic ist seltener.',
            ru: 'Хороший выбор машин на 5-МКПП; робот Easytronic встречается редко.'
          },
          sweetSpot: {
            en: '2017–2019 1.0T manual Edition/Dynamic under 85,000 km (€8,800–€10,600).',
            de: '2017–2019 1.0T Schalter Edition/Dynamic unter 85 Tkm (8.800–10.600 €).',
            ru: '2017–2019 1.0T МКПП до 85 тыс. км (€8 800–10 600).'
          },
          outlook3to5yr: {
            en: 'Predictable ~€6,300–€7,700 value range over 3–5 years.',
            de: 'Planbarer Wertverlauf bei ca. 6.300–7.700 € in 3–5 Jahren.',
            ru: 'Предсказуемая цена через 3–5 лет: около €6 300–7 700.'
          }
        },
        watchoutExtra: {
          en: [
            'Check IntelliLink screen response and headlamp condensation.',
            'Verify smooth cold start free of metallic timing-chain rattle.'
          ],
          de: [
            'IntelliLink-Display und Scheinwerfer auf Kondenswasser prüfen.',
            'Kaltstart ohne metallisches Kettenrasseln abwarten.'
          ],
          ru: [
            'Проверьте работу экрана IntelliLink и отсутствие влаги в фарах.',
            'Убедитесь в тихом холодном пуске без треска цепи.'
          ]
        }
      },
      'petrol-pre-fl-lspi': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Chassis', note: 'Body, steering, and brakes perform well at 5–9 years.' },
            { source: 'Owner Community', value: 'LSPI Watch', note: 'Pre-2018 units demand documented Dexos1 Gen2 oil care.' },
            { source: 'Market Appeal', value: 'Best-Seller', note: 'Most popular Astra K petrol lineup across Germany.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solide Basis', note: 'Karosserie, Lenkung und Bremsen schneiden gut ab.' },
            { source: 'Community-Erfahrung', value: 'LSPI beachten', note: 'Vor 2018 zwingend Dexos1-Gen2-Ölhistorie prüfen.' },
            { source: 'Marktnachfrage', value: 'Bestseller', note: 'Beliebteste Astra-K-Benziner in Deutschland.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкая база', note: 'Кузов, рулевое и тормоза держатся достойно.' },
            { source: 'Опыт владельцев', value: 'Контроль LSPI', note: 'До 2018 г. критично масло Dexos1 Gen2.' },
            { source: 'Спрос на рынке', value: 'Бестселлер', note: 'Самый популярный бензиновый мотор Astra K.' }
          ]
        },
        extendedChecks: {
          en: [
            'Confirm every oil-change invoice since 2018 specifies Dexos1 Gen2 oil.',
            'Accelerate firmly in 4th gear from 2,000 rpm — reject any knock or stumble.',
            'Check clutch pedal return (manual) or warm D/R engagement (6-AT).'
          ],
          de: [
            'Ölbelege seit 2018 auf zwingende Dexos1-Gen2-Freigabe prüfen.',
            'Im 4. Gang ab 2.000 U/min kräftig beschleunigen — kein Klingeln oder Ruckeln.',
            'Kupplungspedal-Rückstellung (MT) bzw. warmen D/R-Wechsel (6-AT) testen.'
          ],
          ru: [
            'Проверьте чеки ТО с 2018 года на наличие масла Dexos1 Gen2.',
            'Нажмите газ с 2 000 об/мин на 4-й передаче — без рывков и детонации.',
            'Проверьте возврат педали сцепления (МКПП) или D/R на горячую (6-АКПП).'
          ]
        },
        savingsNote: {
          en: 'Huge used supply lets you buy a well-optioned AGR + Matrix LED estate for compact-hatch money.',
          de: 'Großes Angebot ermöglicht volle Ausstattung (AGR & Matrix-LED) zum Preis eines Kompakt-Fließhecks.',
          ru: 'Большой выбор позволяет взять богатую комплектацию с AGR и Matrix LED по цене хэтчбека.'
        },
        market: {
          supplyDemand: {
            en: 'Widest choice on the German market; 2018+ D14XFT cars sell fastest.',
            de: 'Größte Auswahl auf dem Markt; Baujahre ab 2018 verkaufen sich am schnellsten.',
            ru: 'Самый широкий выбор на рынке; машины от 2018 года уходят быстрее всего.'
          },
          sweetSpot: {
            en: '2018–2019 1.4T 150 hp Innovation/Dynamic with AGR seats (€10,500–€12,800).',
            de: '2018–2019 1.4T 150 PS Innovation/Dynamic mit AGR-Sitzen (10.500–12.800 €).',
            ru: '2018–2019 1.4T 150 л.с. с сиденьями AGR (€10 500–12 800).'
          },
          outlook3to5yr: {
            en: 'Steady retention (~€7,200–€9,100) for clean, documented cars.',
            de: 'Stabiler Restwert (ca. 7.200–9.100 €) bei gepflegter Dexos1-Historie.',
            ru: 'Стабильная цена (€7 200–9 100) для ухоженных экземпляров.'
          }
        },
        watchoutExtra: {
          en: [
            'Check for Opel ECU anti-LSPI recall/software update stamp.',
            'Inspect clutch slave cylinder region for hydraulic fluid weeping on manuals.'
          ],
          de: [
            'Nachfragen, ob das Opel-Softwareupdate gegen LSPI aufgespielt wurde.',
            'Bei Handschaltern auf Dichtheit des Kupplungsnehmerzylinders achten.'
          ],
          ru: [
            'Уточните, выполнена ли дилерская прошивка ЭБУ против LSPI.',
            'На механике осмотрите область рабочего цилиндра сцепления.'
          ]
        }
      },
      'petrol-perf': {
        stats: {
          en: [
            { source: 'Powertrain Feedback', value: 'Robust 1.6 SIDI', note: 'Substantially fewer piston complaints than 1.4T.' },
            { source: 'Driving Reviews', value: 'Sleeper Pace', note: '200 hp + Watt’s link delivers rapid autobahn poise.' },
            { source: 'Gearbox Check', value: 'Watch M32', note: 'Listen for 5th/6th bearing whine on manual examples.' }
          ],
          de: [
            { source: 'Motor-Feedback', value: 'Robuster 1.6 SIDI', note: 'Deutlich unauffälliger als frühe 1.4T-Motoren.' },
            { source: 'Testberichte', value: 'Souveräner Tourer', note: '200 PS + Watt-Gestänge liegen satt auf der Autobahn.' },
            { source: 'Getriebe-Hinweis', value: 'M32 prüfen', note: 'Bei Handschaltern auf Lagergeräusche achten.' }
          ],
          ru: [
            { source: 'Отзывы по мотору', value: 'Крепкий 1.6 SIDI', note: 'Заметно надёжнее ранних моторов 1.4T.' },
            { source: 'Тест-драйвы', value: 'Быстрый слипер', note: '200 л.с. и механизм Уатта отлично держат трассу.' },
            { source: 'Коробка передач', value: 'Проверка M32', note: 'Слушайте подшипники 5–6 передач на МКПП.' }
          ]
        },
        extendedChecks: {
          en: [
            'Listen at 60–90 km/h in 5th and 6th gear for M32 bearing whine.',
            'Inspect turbo oil feed/return lines for weeping.',
            'Check front tyre tread and large brake disc lips.'
          ],
          de: [
            'Im 5. und 6. Gang bei 60–90 km/h auf M32-Lagerjaulen achten.',
            'Turbo-Ölleitungen auf Schwitzöl prüfen.',
            'Vorderreifen und Bremsscheiben auf sportlichen Verschleiß kontrollieren.'
          ],
          ru: [
            'На 5–6 передачах (60–90 км/ч) слушайте вой подшипников M32.',
            'Проверьте маслопроводы турбины на подтёки.',
            'Оцените износ передних шин и крупных тормозных дисков.'
          ]
        },
        savingsNote: {
          en: 'Undercuts Golf GTI/R and Cupra estates by thousands while keeping discreet family looks.',
          de: 'Tausende Euro günstiger als Golf Variant GTI/R oder Cupra bei dezenter Familien-Optik.',
          ru: 'На тысячи евро дешевле заряженных конкурентов при сдержанном семейном виде.'
        },
        market: {
          supplyDemand: {
            en: 'Scarce enthusiast choice; clean 6-AT and AGR cars hold value well.',
            de: 'Seltenes Liebhaber-Modell; gepflegte 6-AT- und AGR-Wagen sind gesucht.',
            ru: 'Редкий вариант для ценителей; ухоженные машины с 6-АКПП ценятся.'
          },
          sweetSpot: {
            en: '2017–2019 1.6T Dynamic/Innovation with IntelliLux LED (€12,500–€15,200).',
            de: '2017–2019 1.6T Dynamic/Innovation mit IntelliLux-LED (12.500–15.200 €).',
            ru: '2017–2019 1.6T Dynamic/Innovation с IntelliLux (€12 500–15 200).'
          },
          outlook3to5yr: {
            en: 'Firm collector/fast-estate demand (~€9,500–€11,800).',
            de: 'Stabiler Restwert (ca. 9.500–11.800 €) dank seltener 200-PS-Nische.',
            ru: 'Хорошо держит цену (€9 500–11 800) благодаря редкости 200 л.с.'
          }
        },
        watchoutExtra: {
          en: [
            'Check wheel alignment and Watt’s link rear bushes for clunks.',
            'Confirm Super Plus (98 RON) use and regular 10–12k km oil intervals.'
          ],
          de: [
            'Buchsen des Watt-Gestänges auf Geräusche prüfen.',
            'Nach 10–12-Tkm-Ölwechseln und Super-Plus-Nutzung fragen.'
          ],
          ru: [
            'Проверьте сайлентблоки механизма Уатта на отсутствие стуков.',
            'Уточните интервал замены масла и использование АИ-98.'
          ]
        }
      },
      'diesel-16-cdti': {
        stats: {
          en: [
            { source: 'Fuel Economy', value: '4.5–4.8 L/100km', note: '1,000+ km range per 48 L tank on motorway trips.' },
            { source: 'Known Weakness', value: 'Rear Timing Chain', note: 'Cold-start tensioner rattle requires gearbox removal.' },
            { source: 'Fleet Supply', value: 'Very Affordable', note: 'Strong buyer discounts versus comparable VW TDI estates.' }
          ],
          de: [
            { source: 'Praxisverbrauch', value: '4,5–4,8 L/100km', note: 'Über 1.000 km Reichweite auf der Autobahn.' },
            { source: 'Schwachstelle', value: 'Hintere Kette', note: 'Kaltstart-Rasseln erfordert Getriebe-Ausbau.' },
            { source: 'Flotten-Angebot', value: 'Sehr günstig', note: 'Deutlicher Preisvorteil gegenüber vergleichbaren TDI-Kombis.' }
          ],
          ru: [
            { source: 'Реальный расход', value: '4,5–4,8 л/100км', note: 'Свыше 1 000 км запаса хода на баке 48 л.' },
            { source: 'Слабое место', value: 'Задняя цепь ГРМ', note: 'Замена требует снятия коробки передач.' },
            { source: 'Корпоративный парк', value: 'Очень выгодно', note: 'Существенно дешевле аналогов с 1.6/2.0 TDI.' }
          ]
        },
        extendedChecks: {
          en: [
            'Start dead cold and listen 5 seconds behind the block for timing chain rattle.',
            'Ask for invoices proving updated tensioner gasket or full chain replacement.',
            'Listen for M32 manual bearing whine in 5th/6th gear.'
          ],
          de: [
            'Motor eiskalt starten und 5 Sekunden auf Kettenrasseln an der Rückseite hören.',
            'Nach Belegen für Ketten-/Spanner-Tausch oder geänderte Dichtung fragen.',
            'M32-Schaltgetriebe im 5./6. Gang auf Lagergeräusche prüfen.'
          ],
          ru: [
            'Сделайте холодный запуск и слушайте 5 секунд со стороны КПП.',
            'Спросите документы о замене цепи или обновлённой прокладке.',
            'Прислушайтесь к подшипникам МКПП M32 на 5–6 передачах.'
          ]
        },
        savingsNote: {
          en: 'Huge fuel savings for 20,000+ km/year motorway commuters — just price in potential chain work.',
          de: 'Große Spritersparnis für Pendler ab 20.000 km/Jahr — Kettenrisiko einfach beim Kaufpreis einpreisen.',
          ru: 'Отличная экономия для трассовых пробегов — главное заложить проверку цепи в торг.'
        },
        market: {
          supplyDemand: {
            en: 'Large ex-fleet German inventory keeps prices very sharp.',
            de: 'Großes Leasing-Rückläufer-Angebot drückt die Gebrauchtwagenpreise.',
            ru: 'Большой выбор корпоративных машин держит цены очень низкими.'
          },
          sweetSpot: {
            en: '2017–2019 136 hp with documented chain replacement (€9,500–€11,600).',
            de: '2017–2019 136 PS mit erledigter Steuerkette (9.500–11.600 €).',
            ru: '2017–2019 136 л.с. с уже заменённой цепью (€9 500–11 600).'
          },
          outlook3to5yr: {
            en: 'Low further depreciation (~€6,200–€7,800) once chain work is done.',
            de: 'Geringer weiterer Wertverlust (ca. 6.200–7.800 €) bei ruhiger Kette.',
            ru: 'Умеренное падение цены (€6 200–7 800) после решения вопроса с цепью.'
          }
        },
        watchoutExtra: {
          en: [
            'Inspect exhaust/dashboard for DPF regeneration or NOx sensor errors.',
            'Check dual-mass flywheel rattle on shutoff and warm start.'
          ],
          de: [
            'Auf DPF-Regeneration oder NOx-Sensor-Meldungen achten.',
            'Zweimassenschwungrad beim Abstellen auf Klappern prüfen.'
          ],
          ru: [
            'Проверьте отсутствие ошибок по DPF и датчикам NOx.',
            'Послушайте двухмассовый маховик при глушении двигателя.'
          ]
        }
      },
      'diesel-16-biturbo': {
        stats: {
          en: [
            { source: 'Performance', value: '350 Nm BiTurbo', note: 'Effortless towing and high-speed autobahn cruising.' },
            { source: 'Maintenance Risk', value: 'High Complexity', note: 'Combines twin-turbo plumbing, M32 load & rear chain.' },
            { source: 'Efficiency', value: '5.0 L/100km', note: 'Impressive economy for 160 hp estate pace.' }
          ],
          de: [
            { source: 'Fahrleistung', value: '350 Nm Biturbo', note: 'Mühelose Zugkraft und ruhiges Hochgeschwindigkeits-Tempo.' },
            { source: 'Wartungsrisiko', value: 'Komplex', note: 'Verbindet Biturbo, M32-Last und hintere Steuerkette.' },
            { source: 'Verbrauch', value: '5,0 L/100km', note: 'Sehr sparsam für einen 160-PS-Kombi.' }
          ],
          ru: [
            { source: 'Динамика', value: '350 Н·м битурбо', note: 'Лёгкая буксировка и высокая крейсерская скорость.' },
            { source: 'Риск ремонта', value: 'Сложный узел', note: 'Сочетает битурбо, нагрузку на M32 и заднюю цепь.' },
            { source: 'Расход', value: '5,0 л/100км', note: 'Отличная экономичность для 160 л.с.' }
          ]
        },
        extendedChecks: {
          en: [
            'Cold-start test for rear timing chain rattle is mandatory.',
            'Verify smooth torque transition from 1,500 to 3,800 rpm with zero limp mode.',
            'Listen closely in 5th and 6th gear for M32 bearing whine.'
          ],
          de: [
            'Kaltstart-Test der hinteren Steuerkette ist Pflicht.',
            'Sauberen Ladedruck-Übergang von 1.500–3.800 U/min ohne Notlauf testen.',
            'Im 5. und 6. Gang auf M32-Lagergeräusche achten.'
          ],
          ru: [
            'Холодный пуск для проверки задней цепи ГРМ обязателен.',
            'Проверьте плавную тягу от 1 500 до 3 800 об/мин без ошибок.',
            'Внимательно слушайте подшипники M32 на 5–6 передачах.'
          ]
        },
        savingsNote: {
          en: 'Lower purchase price than 2.0 TDI 150–190 hp rivals offsets part of its long-term repair budget.',
          de: 'Günstigerer Einkauf als 2.0-TDI-Konkurrenten schafft Puffer für die Wartungsrücklage.',
          ru: 'Более низкая цена покупки относительно 2.0 TDI создаёт запас на обслуживание.'
        },
        market: {
          supplyDemand: {
            en: 'Limited supply; well-kept tow-pack examples appeal to caravan drivers.',
            de: 'Knappes Angebot; gepflegte Zugfahrzeuge sind bei Wohnwagen-Fahrern beliebt.',
            ru: 'Редкая версия; ценится среди любителей дальних поездок и прицепов.'
          },
          sweetSpot: {
            en: '2017–2019 Innovation with documented chain & M32 health (€11,500–€13,800).',
            de: '2017–2019 Innovation mit dokumentierter Kette & ruhigem M32 (11.500–13.800 €).',
            ru: '2017–2019 Innovation с обслуженной цепью и тихой M32 (€11 500–13 800).'
          },
          outlook3to5yr: {
            en: 'Moderate niche depreciation (~€8,200–€10,200).',
            de: 'Moderater Nischen-Wertverlust (ca. 8.200–10.200 €).',
            ru: 'Умеренное снижение цены (€8 200–10 200) в своей нише.'
          }
        },
        watchoutExtra: {
          en: [
            'Inspect twin-turbo vacuum lines and oil feed pipes for cracks or leaks.',
            'Check Watt’s link rear bushes and heavy-duty brake wear.'
          ],
          de: [
            'Unterdruckschläuche und Ölleitungen des Biturbos auf Risse prüfen.',
            'Watt-Gestänge-Buchsen und Bremsenverschleiß kontrollieren.'
          ],
          ru: [
            'Осмотрите вакуумные магистрали и маслопроводы обоих турбин.',
            'Проверьте сайлентблоки механизма Уатта и износ тормозов.'
          ]
        }
      },
      'petrol-fl-12t': {
        stats: {
          en: [
            { source: 'Emissions & Tax', value: 'Euro 6d', note: 'Future-proof urban access and very low CO2 road tax.' },
            { source: 'Key Watch-Out', value: 'Wet Timing Belt', note: 'GM oil-bathed belt requires strict manufacturer oil spec.' },
            { source: 'Efficiency', value: '5.4–5.6 L/100km', note: 'Among the most frugal petrol estates in class.' }
          ],
          de: [
            { source: 'Abgas & Steuer', value: 'Euro 6d', note: 'Zukunftssichere Plakette und sehr niedrige Kfz-Steuer.' },
            { source: 'Wichtigster Punkt', value: 'Ölbad-Zahnriemen', note: 'Exakte Ölfreigabe und kurze Intervalle sind Pflicht.' },
            { source: 'Verbrauch', value: '5,4–5,6 L/100km', note: 'Einer der sparsamsten Benzin-Kombis seiner Klasse.' }
          ],
          ru: [
            { source: 'Экология и налог', value: 'Евро-6d', note: 'Доступ во все эко-зоны и минимальный налог.' },
            { source: 'Главный риск', value: 'Ремень в масле', note: 'Строгий допуск масла и регламент замены обязательны.' },
            { source: 'Расход', value: '5,4–5,6 л/100км', note: 'Один из самых экономичных бензиновых универсалов.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify every annual oil-change invoice specifies exact Opel/GM approved oil.',
            'Inspect oil-filler cap and visible belt edges for fraying or rubber flecks.',
            'Confirm updated Facelift infotainment and matrix LED operation.'
          ],
          de: [
            'Jährliche Ölwechsel-Rechnungen exakt auf Opel/GM-Freigabe prüfen.',
            'Öleinfülldeckel und sichtbare Riemenkanten auf Abrieb kontrollieren.',
            'Facelift-Infotainment und Matrix-LED-Scheinwerfer testen.'
          ],
          ru: [
            'Проверьте все ежегодные чеки ТО на точный допуск масла Opel/GM.',
            'Осмотрите горловину и кромку ремня на отсутствие следов износа.',
            'Проверьте мультимедиа рестайлинга и фары Matrix LED.'
          ]
        },
        savingsNote: {
          en: 'Low road tax and sub-5.6 L/100 km fuel economy offset the preventive wet-belt budget.',
          de: 'Niedrige Steuer und unter 5,6 L/100 km Verbrauch gleichen die Riemen-Rücklage teilweise aus.',
          ru: 'Низкий налог и расход около 5,5 л/100 км частично компенсируют замену ремня.'
        },
        market: {
          supplyDemand: {
            en: 'Popular late-model Facelift choice; 130 hp Elegance is the sweet spot.',
            de: 'Gefragtes junges Facelift; 130 PS Elegance ist der Preis-Leistungs-Favorit.',
            ru: 'Популярный свежий рестайлинг; оптимум — 130 л.с. Elegance.'
          },
          sweetSpot: {
            en: '2020–2021 1.2T 130 hp Elegance with full dealer oil history (€13,200–€15,400).',
            de: '2020–2021 1.2T 130 PS Elegance mit lückenloser Ölhistorie (13.200–15.400 €).',
            ru: '2020–2021 1.2T 130 л.с. Elegance с полной историей ТО (€13 200–15 400).'
          },
          outlook3to5yr: {
            en: 'Good Euro 6d retention (~€9,400–€11,500) with documented belt care.',
            de: 'Guter Euro-6d-Werterhalt (ca. 9.400–11.500 €) bei gepflegtem Riemen.',
            ru: 'Хорошая ликвидность (€9 400–11 500) при подтверждённой замене масла.'
          }
        },
        watchoutExtra: {
          en: [
            'Check for any low oil-pressure warning history or premature belt debris.',
            'Listen for smooth 3-cylinder idle without excessive vibration.'
          ],
          de: [
            'Auf Öldruck-Warnmeldungen in der Historie achten.',
            'Ruhigen Leerlauf des Dreizylinders ohne starke Vibrationen prüfen.'
          ],
          ru: [
            'Уточните, не было ли предупреждений о давлении масла.',
            'Проверьте ровный холостой ход 3-цилиндрового мотора.'
          ]
        }
      },
      'petrol-fl-14t-cvt': {
        stats: {
          en: [
            { source: 'Timing System', value: 'Chain (No Wet Belt)', note: 'Avoids the 1.2T oil-bathed timing belt completely.' },
            { source: 'Comfort', value: 'Smooth CVT Glide', note: 'Best Astra K Facelift petrol for dense urban traffic.' },
            { source: 'Upkeep', value: '60k CVT Fluid', note: 'Regular fluid service keeps the chain-driven CVT healthy.' }
          ],
          de: [
            { source: 'Steuerung', value: 'Steuerkette', note: 'Umgeht den Ölbad-Zahnriemen des 1.2T komplett.' },
            { source: 'Komfort', value: 'Sanftes CVT', note: 'Komfortabelster Facelift-Benziner für Stadt und Stau.' },
            { source: 'Wartung', value: 'CVT-Öl 60 Tkm', note: 'Regelmäßiger Ölwechsel sichert lange Haltbarkeit.' }
          ],
          ru: [
            { source: 'Привод ГРМ', value: 'Цепь ГРМ', note: 'Полностью избавляет от ремня в масле, как у 1.2T.' },
            { source: 'Комфорт', value: 'Плавный CVT', note: 'Самый удобный бензиновый рестайлинг для пробок.' },
            { source: 'Обслуживание', value: 'Масло 60 тыс.', note: 'Регулярная замена жидкости бережёт вариатор.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify smooth hill starts and steady urban pull without CVT belt slip.',
            'Check service records for annual oil and 60,000 km CVT fluid service.',
            'Listen dead cold for quiet timing chain tensioner operation.'
          ],
          de: [
            'Ruckfreies Anfahren am Berg und in der Stadt ohne Schlupf testen.',
            'Serviceheft auf jährliches Öl und 60-Tkm-CVT-Ölwechsel prüfen.',
            'Kaltstart auf ruhigen Kettenlauf anhören.'
          ],
          ru: [
            'Проверьте плавное трогание в горку и разгон без рывков CVT.',
            'Сверьте ежегодное ТО и сервис масла вариатора раз в 60 тыс. км.',
            'Послушайте холодный пуск на тихую работу цепи ГРМ.'
          ]
        },
        savingsNote: {
          en: 'Avoids wet-belt replacement bills while keeping Euro 6d tax low.',
          de: 'Spart teure Ölbad-Zahnriemen-Wechsel bei günstiger Euro-6d-Steuer.',
          ru: 'Экономит на замене ремня в масле при низком налоге Евро-6d.'
        },
        market: {
          supplyDemand: {
            en: 'Low automatic supply keeps prices firm and demand steady.',
            de: 'Knappes Automatik-Angebot sorgt für stabile Preise und gute Nachfrage.',
            ru: 'Небольшой выбор автоматов удерживает высокие цены.'
          },
          sweetSpot: {
            en: '2020–2021 Elegance/Ultimate with AGR seats & Matrix LED (€14,800–€17,200).',
            de: '2020–2021 Elegance/Ultimate mit AGR-Sitzen & Matrix-LED (14.800–17.200 €).',
            ru: '2020–2021 Elegance/Ultimate с AGR и Matrix LED (€14 800–17 200).'
          },
          outlook3to5yr: {
            en: 'Strongest petrol resale retention (~€10,600–€12,900).',
            de: 'Stärkster Benziner-Werterhalt (ca. 10.600–12.900 €).',
            ru: 'Лучшая сохранность цены среди бензинов (€10 600–12 900).'
          }
        },
        watchoutExtra: {
          en: [
            'Test simulated manual shifts and reverse engagement on warm CVT fluid.',
            'Inspect front camera calibration and IntelliLux LED headlights.'
          ],
          de: [
            'Simulierte Schaltstufen und Rückwärtsgang warmgefahren prüfen.',
            'Frontkamera und IntelliLux-LED auf fehlerfreie Funktion testen.'
          ],
          ru: [
            'Проверьте виртуальные ступени и включение задней на прогретом CVT.',
            'Оцените работу фронтальной камеры и фар IntelliLux.'
          ]
        }
      },
      'diesel-fl-15d': {
        stats: {
          en: [
            { source: 'Fuel Economy', value: '4.3–4.5 L/100km', note: 'Best-in-lineup real-world range past 1,050–1,115 km.' },
            { source: 'Transmission', value: 'Optional 9-AT', note: 'Silky GM 9T50 automatic shines on autobahn commutes.' },
            { source: 'Watch-Out', value: 'Chain + AdBlue', note: 'Rear timing chain and SCR sensors merit inspection.' }
          ],
          de: [
            { source: 'Praxisverbrauch', value: '4,3–4,5 L/100km', note: 'Beste Reichweite der Baureihe mit über 1.050 km pro Tank.' },
            { source: 'Getriebe', value: 'Optionale 9-AT', note: 'Sanfte GM-9T50-Automatik glänzt auf der Autobahn.' },
            { source: 'Hinweis', value: 'Kette + AdBlue', note: 'Hintere Kette und SCR-Sensoren vor dem Kauf prüfen.' }
          ],
          ru: [
            { source: 'Реальный расход', value: '4,3–4,5 л/100км', note: 'Рекордный запас хода свыше 1 050 км на одном баке.' },
            { source: 'Коробка передач', value: 'Опция 9-АКПП', note: 'Плавный 9-ст. автомат 9T50 идеален для трассы.' },
            { source: 'Проверка', value: 'Цепь + AdBlue', note: 'Задняя цепь ГРМ и датчики SCR требуют осмотра.' }
          ]
        },
        extendedChecks: {
          en: [
            'Start dead cold listening behind the block for rear timing chain noise.',
            'Check dashboard for AdBlue level/system warnings or countdown alerts.',
            'On 9-AT cars, confirm smooth city upshifts and crisp kickdown.'
          ],
          de: [
            'Kaltstart genau auf Geräusche der hinteren Steuerkette abhören.',
            'Display auf AdBlue-/SCR-Warnmeldungen kontrollieren.',
            'Bei 9-AT auf geschmeidige Stadt-Schaltvorgänge achten.'
          ],
          ru: [
            'Послушайте холодный пуск со стороны КПП на шум задней цепи.',
            'Проверьте отсутствие ошибок и предупреждений по AdBlue/SCR.',
            'На 9-АКПП проверьте плавность переключений в городе.'
          ]
        },
        savingsNote: {
          en: 'Unbeatable fuel costs per kilometer for high-mileage Euro 6d motorway drivers.',
          de: 'Unschlagbare Kraftstoffkosten pro Kilometer für Euro-6d-Vielfahrer.',
          ru: 'Минимальная цена километра для трассовых пробегов с Евро-6d.'
        },
        market: {
          supplyDemand: {
            en: 'Healthy Facelift company-car supply; 122 hp 9-AT moves fastest.',
            de: 'Gutes Facelift-Angebot; 122 PS mit 9-AT ist besonders gesucht.',
            ru: 'Хороший выбор свежих универсалов; 122 л.с. с 9-АКПП в топе спроса.'
          },
          sweetSpot: {
            en: '2020–2021 1.5D 122 hp Elegance/Business 9-AT (€14,200–€16,800).',
            de: '2020–2021 1.5D 122 PS Elegance/Business 9-AT (14.200–16.800 €).',
            ru: '2020–2021 1.5D 122 л.с. 9-АКПП (€14 200–16 800).'
          },
          outlook3to5yr: {
            en: 'Solid Euro 6d diesel value (~€9,800–€12,200).',
            de: 'Stabiler Euro-6d-Diesel-Restwert (ca. 9.800–12.200 €).',
            ru: 'Достойная остаточная стоимость (€9 800–12 200).'
          }
        },
        watchoutExtra: {
          en: [
            'Ask for highway usage proof to ensure DPF and SCR stayed clean.',
            'Listen to M32 manual bearings on 6-MT versions in 5th/6th gear.'
          ],
          de: [
            'Nach überwiegender Langstrecken-Nutzung für sauberen DPF fragen.',
            'Bei 6-Gang-Modellen auf M32-Lagergeräusche achten.'
          ],
          ru: [
            'Уточните преобладание трассовых поездок для чистоты DPF/SCR.',
            'На 6-МКПП послушайте подшипники M32 на 5–6 передачах.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: {
        en: 'EU / DE Trim Levels',
        de: 'EU / DE Ausstattungslinien',
        ru: 'Европейские комплектации'
      },
      sectionHint: {
        en: 'Used-market price gaps reflect comparable mileage and condition',
        de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand',
        ru: 'Разница в цене указана при сопоставимом пробеге и состоянии'
      },
      faceliftTitle: {
        en: '2019–2021 Facelift Upgrades',
        de: 'Facelift-Upgrades (2019–2021)',
        ru: 'Обновления рестайлинга (2019–2021)'
      },
      faceliftKicker: {
        en: 'Facelift 2019+',
        de: 'Facelift ab 2019',
        ru: 'Рестайлинг 2019+'
      },
      trims: [
        {
          id: 'selection',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Selection', de: 'Selection', ru: 'Selection' },
          delta: { en: '-€1,600 – €2,200', de: '-1.600 – 2.200 €', ru: '-€1 600 – €2 200' },
          isSweetSpot: false,
          summary: {
            en: 'Bare-bones fleet entry: steel wheels, manual AC, basic radio.',
            de: 'Schlichte Basis: Stahlfelgen, manuelle Klima, einfaches Radio.',
            ru: 'Простая база: стальные диски, кондиционер, базовое радио.'
          },
          highlights: {
            en: ['6 Airbags & ESP', 'Manual AC'],
            de: ['6 Airbags & ESP', 'Manuelle Klima'],
            ru: ['6 подушек и ESP', 'Кондиционер']
          }
        },
        {
          id: 'edition',
          tierClass: 'tier-3',
          tier: { en: 'Practical', de: 'Alltag', ru: 'Практичная' },
          name: { en: 'Edition', de: 'Edition', ru: 'Edition' },
          delta: { en: '-€700 – €1,100', de: '-700 – 1.100 €', ru: '-€700 – €1 100' },
          isSweetSpot: false,
          summary: {
            en: 'Solid everyday spec: 7" touchscreen with CarPlay, cruise control & roof rails.',
            de: 'Solider Alltag: 7"-Touchscreen mit CarPlay, Tempomat & Dachreling.',
            ru: 'Хорошая база: экран 7" с CarPlay, круиз и рейлинги.'
          },
          highlights: {
            en: ['Apple CarPlay / Android', 'Cruise Control', 'Roof Rails'],
            de: ['CarPlay / Android Auto', 'Tempomat', 'Dachreling'],
            ru: ['CarPlay / Android Auto', 'Круиз-контроль', 'Рейлинги']
          }
        },
        {
          id: 'dynamic',
          tierClass: 'tier-4',
          tier: { en: 'Sporty', de: 'Sportlich', ru: 'Спортивная' },
          name: { en: 'Dynamic', de: 'Dynamic', ru: 'Dynamic' },
          delta: { en: '-€200 – €500', de: '-200 – 500 €', ru: '-€200 – €500' },
          isSweetSpot: false,
          summary: {
            en: 'Pre-facelift driver trim: sport seats, Sport button, black headliner & 17" alloys.',
            de: 'Vor-Facelift-Fahrerlinie: Sportsitze, Sport-Taste, schwarzer Himmel & 17"-Alus.',
            ru: 'Дорестайл для водителя: спортсиденья, кнопка Sport, чёрный потолок и 17".'
          },
          highlights: {
            en: ['Sport Button', 'Black Headliner', '17" Alloys'],
            de: ['Sport-Taste', 'Schwarzer Himmel', '17"-Alufelgen'],
            ru: ['Кнопка Sport', 'Чёрный потолок', 'Диски 17"']
          }
        },
        {
          id: 'elegance',
          tierClass: 'tier-5',
          tier: { en: 'Sweet Spot', de: 'Empfehlung', ru: 'Оптимум' },
          name: { en: 'Elegance', de: 'Elegance', ru: 'Elegance' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: {
            en: 'Best all-round value: dual-zone climate, chrome trim, silver roof rails, LED lights & 17" alloys.',
            de: 'Preis-Leistungs-Sieger: Klimaautomatik, Chromzier, silberne Reling, LED-Licht & 17"-Alus.',
            ru: 'Лучший баланс: климат-контроль, хром, серебристые рейлинги, LED и 17" диски.'
          },
          highlights: {
            en: ['Dual-Zone Climate', 'Chrome Trim & Silver Rails', '17" Multi-Spoke Alloys'],
            de: ['Klimaautomatik', 'Chrom & silberne Reling', '17"-Alufelgen'],
            ru: ['Климат-контроль', 'Хром и рейлинги', 'Диски 17"']
          }
        },
        {
          id: 'gs-line',
          tierClass: 'tier-6',
          tier: { en: 'Sport Design', de: 'Sport-Optik', ru: 'Спорт-стиль' },
          name: { en: 'GS Line', de: 'GS Line', ru: 'GS Line' },
          delta: { en: '+€500 – €900', de: '+500 – 900 €', ru: '+€500 – €900' },
          isSweetSpot: false,
          summary: {
            en: 'Facelift sport styling: gloss-black exterior pack, AGR sport seats & dark alloys.',
            de: 'Facelift-Sportoptik: Hochglanz-Schwarz-Paket, AGR-Sportsitze & dunkle Alufelgen.',
            ru: 'Спорт-стайлинг рестайлинга: чёрный пакет, сиденья AGR и тёмные диски.'
          },
          highlights: {
            en: ['Black Exterior Pack', 'AGR Sport Seats', 'Sport Steering'],
            de: ['Schwarz-Optik-Paket', 'AGR-Sportsitze', 'Sportlenkrad'],
            ru: ['Чёрный стайлинг', 'Сиденья AGR', 'Спорт-руль']
          }
        },
        {
          id: 'innovation',
          tierClass: 'tier-7',
          tier: { en: 'Luxury', de: 'Komfort', ru: 'Комфорт' },
          name: { en: 'Innovation', de: 'Innovation', ru: 'Innovation' },
          delta: { en: '+€700 – €1,200', de: '+700 – 1.200 €', ru: '+€700 – €1 200' },
          isSweetSpot: false,
          summary: {
            en: 'Popular high-spec pre-facelift: keyless entry, ambient lighting, parking aids & safety camera.',
            de: 'Beliebte Top-Basis: Keyless, Ambiente-Licht, Parkhilfen & Frontkamera-Assistenten.',
            ru: 'Богатый дорестайл: бесключевой доступ, подсветка, парктроники и ассистенты.'
          },
          highlights: {
            en: ['Keyless Open', 'Front Safety Camera', 'Ambient Lighting'],
            de: ['Keyless Open', 'Frontkamera-Assistenten', 'Ambiente-Licht'],
            ru: ['Бесключевой доступ', 'Фронтальная камера', 'Подсветка']
          }
        },
        {
          id: 'ultimate',
          tierClass: 'tier-9',
          tier: { en: 'Flagship', de: 'Topmodell', ru: 'Флагман' },
          name: { en: 'Ultimate', de: 'Ultimate', ru: 'Ultimate' },
          delta: { en: '+€1,600 – €2,600', de: '+1.600 – 2.600 €', ru: '+€1 600 – €2 600' },
          isSweetSpot: false,
          summary: {
            en: 'Fully loaded: IntelliLux Matrix LED, leather AGR seats, Bose audio, electric tailgate & Navi Pro.',
            de: 'Vollausstattung: IntelliLux-Matrix-LED, Leder-AGR, Bose, E-Heckklappe & Navi Pro.',
            ru: 'Максимум: фары IntelliLux LED, кожа AGR, Bose, электробагажник и Navi Pro.'
          },
          highlights: {
            en: ['IntelliLux Matrix LED', 'Leather AGR Seats', 'Electric Tailgate'],
            de: ['IntelliLux-Matrix-LED', 'Leder-AGR-Sitze', 'E-Heckklappe'],
            ru: ['Матричные LED', 'Кожаные AGR', 'Электробагажник']
          }
        }
      ],
      matrix: [
        { feature: { en: 'Dual-Zone Climate', de: 'Klimaautomatik', ru: 'Климат-контроль' }, vals: ['no', 'opt', 'opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: '17" Alloy Wheels', de: '17"-Alufelgen', ru: 'Диски 17"' }, vals: ['no', 'opt', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Chrome Trim / Silver Rails', de: 'Chrom & silberne Reling', ru: 'Хром и рейлинги' }, vals: ['no', 'opt', 'no', 'std', 'no', 'std', 'std'] },
        { feature: { en: 'LED Headlights', de: 'LED-Scheinwerfer', ru: 'LED-фары' }, vals: ['no', 'opt', 'opt', 'std', 'std', 'opt', 'std'] },
        { feature: { en: 'AGR Ergonomic Seats', de: 'AGR-Ergonomiesitze', ru: 'Сиденья AGR' }, vals: ['no', 'opt', 'std', 'opt', 'std', 'opt', 'std'] },
        { feature: { en: 'IntelliLux Matrix LED', de: 'IntelliLux-Matrix-LED', ru: 'Матричные IntelliLux' }, vals: ['no', 'no', 'opt', 'opt', 'opt', 'opt', 'std'] },
        { feature: { en: 'Keyless Entry & Start', de: 'Keyless Open & Start', ru: 'Бесключевой доступ' }, vals: ['no', 'no', 'opt', 'opt', 'opt', 'std', 'std'] },
        { feature: { en: 'Electric Tailgate', de: 'E-Heckklappe', ru: 'Электропривод крышки' }, vals: ['no', 'no', 'opt', 'opt', 'opt', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: [
          'Optional AGR front seats with extendable thigh support are the single best option to search for.',
          'Glossy piano-black trim around the gear lever scratches easily — inspect condition before buying.'
        ],
        de: [
          'Optionale AGR-Sitze mit ausziehbarer Oberschenkelauflage sind das beste Extra der Baureihe.',
          'Klavierlack rund um den Schalthebel verkratzt schnell — Zustand kurz prüfen.'
        ],
        ru: [
          'Опциональные сиденья AGR с выдвижной подушкой — лучшая опция для дальних поездок.',
          'Глянцевый пластик вокруг рычага КПП легко царапается — осмотрите состояние.'
        ]
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Refined, vibration-free idle on 4-cylinder 1.4T/1.6T; 3-cylinder 1.0T/1.2T hum mildly under acceleration.',
          de: 'Sehr ruhiger Leerlauf bei 1.4T/1.6T; Dreizylinder 1.0T/1.2T klingen beim Beschleunigen kerniger.',
          ru: 'Тихий холостой ход на 1.4T/1.6T; 3-цилиндровые 1.0T/1.2T чуть громче при разгоне.'
        },
        diesel: {
          en: 'Impressively hushed cabin once warm, especially when paired with the Facelift 9-speed automatic.',
          de: 'Warmgefahren angenehm leise, besonders in Verbindung mit der 9-Gang-Automatik im Facelift.',
          ru: 'На удивление тихий салон после прогрева, особенно с 9-ст. автоматом рестайлинга.'
        }
      },
      faceliftUpgrades: {
        en: [
          'Redesigned 3D honeycomb grille with active shutters, improved aero (Cd 0.25–0.26) & refined LED lighting.',
          'New digital-analog instrument cluster, upgraded Multimedia Navi Pro, sharper HD reversing camera & wireless phone charging.',
          'Replaced all pre-facelift engines with Euro 6d 3-cylinder GM E-Turbo petrols and 1.5D AdBlue diesels plus CVT / 9-AT options.'
        ],
        de: [
          'Neuer 3D-Wabengrill mit aktiven Luftklappen, verbesserte Aerodynamik (cw 0,25–0,26) und überarbeitete LED-Scheinwerfer.',
          'Teil-digitales Kombiinstrument, neues Multimedia Navi Pro, schärfere HD-Rückfahrkamera und kabelloses Laden.',
          'Komplett neue Euro-6d-Motorenpalette mit 3-Zyl.-E-Turbos, 1.5D-AdBlue-Dieseln sowie CVT- und 9-Stufen-Automatik.'
        ],
        ru: [
          'Новая 3D-решётка радиатора с активными жалюзи, улучшенная аэродинамика и обновлённая LED-оптика.',
          'Новая полуцифровая приборка, Multimedia Navi Pro, чёткая HD-камера заднего вида и беспроводная зарядка.',
          'Полностью обновлённая линейка Евро-6d: 3-цил. E-Turbo, дизели 1.5D с AdBlue, вариатор CVT и 9-АКПП.'
        ]
      }
    }
  }
});
