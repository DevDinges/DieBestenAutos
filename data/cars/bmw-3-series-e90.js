// AutoDuel Vehicle Data — bmw-3-series-e90
registerAutoDuelVehicle({
  roster: {
    id: 'bmw-3-series-e90',
    number: '28',
    carType: 'sedan',
    gridOrder: 28,
    gridLabel: 'BMW 3 Series (E90)',
    yearMake: '2005-2011 BMW',
    shortTitle: '3 SERIES (E90)',
    fullName: '2005-2011 BMW 3 Series (E90)',
    rarityClass: 'rarity-dependable',
    rarityLabel: { en: 'DRIVER’S SEDAN', de: 'FAHRER-LIMOUSINE', ru: 'ДРАЙВЕРСКИЙ СЕДАН' },
    drivetrain: 'RWD',
    image: 'assets/bmw-3-series-e90.webp',
    defaultEngineId: '320d-n47-184',
    productionSite: {
      country: 'DE',
      en: 'Germany (Munich / Regensburg)',
      de: 'Deutschland (München / Regensburg)',
      ru: 'Германия (Мюнхен / Регенсбург)'
    },

    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecMod',
      rideTuning: {
        en: 'Sporty-Firm (Stiffer on Runflats)',
        de: 'Straff-Sportlich (Härter mit Runflat)',
        ru: 'Плотная, спортивная (жёстче на Runflat)'
      },
      highwayNoise: {
        en: '~68 dB · Quiet Cabin',
        de: '~68 dB · Ruhiger Innenraum',
        ru: '~68 дБ · Тихий салон'
      },
      cabinMaterials: {
        en: 'Soft-Touch Dash · Driver-Focused Cockpit',
        de: 'Weiches Cockpit · Fahrerorientiert',
        ru: 'Мягкий пластик · Кокпит водителя'
      },
      controls: '@physButtons',
      turningCircle: '11.0 m',
      visibility: {
        en: 'Clear Front · Low Seating & Thick C-Pillar',
        de: 'Klare Front · Tiefe Sitzposition & C-Säule',
        ru: 'Хороший обзор вперёд · Толстые стойки'
      },
      euroNcap: '★★★★★ (2005)',
      safetyTech: {
        en: '✓ DSC/DTC · ✓ 6 Airbags · ✓ ISOFIX',
        de: '✓ DSC/DTC · ✓ 6 Airbags · ✓ ISOFIX',
        ru: '✓ DSC/DTC · ✓ 6 подушек · ✓ ISOFIX'
      },
      rearRoom: {
        en: 'Snug Adult Legroom (RWD Tunnel)',
        de: 'Knappe Beinfreiheit (Kardantunnel)',
        ru: 'Тесновато сзади (тоннель кардана)'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Tight Rear Door Opening',
        de: '✓ 2× ISOFIX · Schmaler Fond-Einstieg',
        ru: '✓ 2× ISOFIX · Узкий задний проём'
      },
      bootVolume: '460 L',
      seatUtility: {
        en: 'Fixed Rear Bench (60/40 Fold Optional)',
        de: 'Feste Rückbank (60/40 optional)',
        ru: 'Фиксированная спинка (60/40 опция)'
      },
      payloadRoof: '500 kg · 75 kg Roof',
      gearbox: '@manual6',
      clutchDmf: '@clutchDmf',
      driveline: 'RWD · Open Diff',
      chassisFeel: {
        en: '50:50 Balanced · Hydraulic Steering',
        de: '50:50-Balance · Hydraulische Lenkung',
        ru: 'Баланс 50:50 · Гидравлический руль'
      },
      tractionDiff: {
        en: 'RWD · Open Diff + DSC/DTC (xDrive Opt.)',
        de: 'Heckantrieb · Offenes Diff + DSC (xDrive opt.)',
        ru: 'Задний привод · Свобод. дифф. + DSC'
      },
      braking1000: '~35.5 m',
      brakeSetup: '@discs4',
      valueRetention: '@retHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'ZF / Getrag GS6 6-Speed Manual', de: 'ZF / Getrag GS6 6-Gang-Schaltgetriebe', ru: '6-ст. МКПП ZF / Getrag GS6' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
            { k: 'fluidService', v: { en: 'MTF LT-2 / LT-3 (~1.5 L · ~100,000 km)', de: 'MTF LT-2 / LT-3 (~1,5 L · ~100.000 km)', ru: 'Масло MTF LT-2 / LT-3 (~1,5 л · ~100 тыс. км)' } }
          ],
          note: {
            en: 'Crisp, durable longitudinal BMW manual gearbox; inspect 2nd-gear synchro and shifter detents on high-mileage cars.',
            de: 'Präzises, robustes BMW-Schaltgetriebe; bei hohen Laufleistungen 2.-Gang-Synchronring und Schaltarretierung prüfen.',
            ru: 'Чёткая и крепкая продольная МКПП BMW; на больших пробегах проверьте синхронизатор 2-й передачи и фиксатор кулисы.'
          }
        },
        clutchDmf: '@clutchDmf',
        driveline: {
          specs: [
            { k: 'driveLayout', v: { en: 'Rear-Wheel Drive (Longitudinal Engine)', de: 'Hinterradantrieb (Längsmotor)', ru: 'Задний привод (продольный мотор)' } },
            { k: 'diffAxles', v: { en: 'Open Rear Differential · 2× Half-Shafts', de: 'Offenes Hinterachs-Differenzial · 2× Wellen', ru: 'Свободный задний редуктор · 2 привода' } }
          ],
          note: {
            en: 'Balanced 50:50 rear-drive layout; inspect propshaft guibo flex disc and rear diff pinion seal for seepage.',
            de: 'Ausgewogener Heckantrieb (50:50); Hardyscheibe der Kardanwelle und Hinterachs-Simmering auf Schwitzen prüfen.',
            ru: 'Классическая развесовка 50:50; проверьте эластичную муфту кардана и сальник заднего редуктора.'
          }
        }
      },
      buildQualityRust: {
        rustProtection: {
          specs: [
            { k: 'bodyProtection', v: { en: 'Zinc-Galvanized Steel + Strong Paintwork', de: 'Verzinkter Stahl + widerstandsfähiger Lack', ru: 'Оцинкованная сталь + стойкий ЛКП' } },
            { k: 'underbody', v: { en: 'Full Acoustic Undertrays · Check Rear Subframe', de: 'Vollverkleideter Unterboden · Achsträger prüfen', ru: 'Пластиковая защита днища · осмотр подрамника' } },
            { k: 'rustWarranty', v: { en: '12 Years (Factory Perforation)', de: '12 Jahre (Werks-Durchrostungsgarantie)', ru: '12 лет (от сквозной коррозии)' } }
          ],
          note: {
            en: 'Outer panels resist rust far better than earlier E46 models; on salted winter cars inspect rear subframe and brake lines.',
            de: 'Außenbleche rosten deutlich seltener als beim E46; bei Winterautos zuerst Hinterachsträger und Bremsleitungen prüfen.',
            ru: 'Кузов куда стойче к коррозии, чем у E46; в соляных регионах осмотрите задний подрамник и тормозные трубки.'
          }
        },
        suspensionWear: '@suspMultiLink'
      },
      electronicsReliability: {
        starterAlternator: '@starterStandard12v',
        electronicsRisk: {
          specs: [
            { k: 'elecArch', v: { en: 'CAN / MOST Optical Bus · FRM Footwell Module', de: 'CAN- / MOST-Bus · Fußraummodul (FRM)', ru: 'Шина CAN / MOST · модуль FRM' } },
            { k: 'powerSteering', v: { en: 'Electro-Hydraulic / Hydraulic Rack (Pre-LCI / Early)', de: 'Hydraulische / EHPS-Lenkung (je nach Motor)', ru: 'Гидроусилитель / ЭГУР (по мотору)' } },
            { k: 'highRiskModules', v: { en: 'FRM Module, CCC iDrive, Rear Tail-Light Plugs', de: 'FRM-Modul, CCC-iDrive, Rückleuchten-Stecker', ru: 'Блок FRM, CCC iDrive, разъёмы фонарей' } }
          ],
          note: {
            en: 'Weak batteries can brick FRM lighting modules during jump-starts; LCI CIC iDrive is far more reliable than pre-LCI CCC.',
            de: 'Schwache Batterien können beim Überbrücken das FRM-Modul stören; das LCI-CIC-iDrive ist deutlich haltbarer als das alte CCC.',
            ru: 'Разряд АКБ способен «положить» блок FRM; рестайлинговый CIC iDrive намного надёжнее раннего CCC.'
          }
        }
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'Double-Pivot Front / 5-Link Rear (Sporty Bias)', de: 'Doppelgelenk-Federbein / 5-Lenker-HA (Straff)', ru: 'Двухшарнирная передняя / 5-рычажная задняя' } }],
          note: {
            en: 'Swapping factory Runflat tyres for standard non-Runflat summer tyres transforms ride compliance noticeably.',
            de: 'Der Umstieg von Serien-Runflat auf normale Reifen verbessert den Abrollkomfort spürbar.',
            ru: 'Замена штатных шин Runflat на обычные заметно улучшает плавность хода.'
          }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~68 dB(A) at 130 km/h', de: '~68 dB(A) bei 130 km/h', ru: '~68 дБ(А) при 130 км/ч' } }],
          note: {
            en: 'Solid Autobahn refinement with low wind noise; tyre roar grows on aged Runflat tyres.',
            de: 'Sehr ruhiges Autobahn-Niveau mit wenig Windgeräuschen; alte Runflat-Reifen rollen hörbarer ab.',
            ru: 'Тихое поведение на автобане и малый шум ветра; старые шины Runflat шумнее.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Soft-Touch Dash · Durable Controls', de: 'Soft-Touch-Cockpit · Robuste Schalter', ru: 'Мягкая панель · Износостойкие кнопки' } },
            { k: 'seatUpholstery', v: { en: 'Cloth, Sensatec or Dakota Leather (Sport Seats Ideal)', de: 'Stoff, Sensatec oder Dakota-Leder (Sportsitze top)', ru: 'Ткань, Sensatec или кожа Dakota' } }
          ],
          note: {
            en: 'Timeless driver-focused cabin; peeling rubber coating on inner passenger door pulls is a cheap DIY fix.',
            de: 'Zeitloses Fahrer-Cockpit; ablösende Softlack-Türgriffe innen lassen sich günstig erneuern.',
            ru: 'Лаконичный кокпит; облезающее покрытие внутренних дверных ручек легко и недорого меняется.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '11.0 m' },
            { k: 'bodyDimensions', v: '4,531 × 1,817 mm' }
          ],
          note: {
            en: 'Rear-wheel drive allows tight urban U-turns despite classic mid-size sedan proportions.',
            de: 'Dank Heckantrieb bleibt der Wendekreis trotz Mittelklasse-Maßen angenehm handlich.',
            ru: 'Задний привод обеспечивает удобный разворот для классического седана D-класса.'
          }
        },
        visibility: {
          specs: [{ k: 'sightlines', v: { en: 'Low Seating · Long Hood · Thick C-Pillars', de: 'Tiefe Sitzposition · Lange Haube · Breite C-Säule', ru: 'Низкая посадка · Длинный капот · Широкие стойки' } }],
          note: {
            en: 'Rear PDC parking sensors strongly recommended due to the high trunk deck.',
            de: 'Einparkhilfe hinten (PDC) ist wegen des hohen Hecks sehr empfehlenswert.',
            ru: 'Задний парктроник PDC крайне желателен из-за высокой кормы.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2005)' },
            { k: 'airbagsCount', v: { en: '6 Airbags (Front, Side, Curtain)', de: '6 Airbags (Front, Seite, Kopf)', ru: '6 подушек безопасности' } }
          ],
          note: {
            en: 'Strong structural shell for its era with standard side-curtain airbags.',
            de: 'Stabile Sicherheitszelle seiner Epoche mit Kopfairbags vorn und hinten.',
            ru: 'Крепкий кузов для своего времени с полным комплектом боковых шторок.'
          }
        },
        safetyTech: {
          specs: [{ k: 'activeAssists', v: { en: '✓ DSC/DTC · ✓ Brake Assist · ✓ Cornering Brake Ctrl', de: '✓ DSC/DTC · ✓ Bremsassistent · ✓ CBC', ru: '✓ DSC/DTC · ✓ Помощник торможения' } }],
          note: {
            en: 'Predictable two-stage stability control; lacks modern automatic emergency braking (AEB).',
            de: 'Fein abgestimmtes DSC/DTC; moderne Notbrems- oder Spurassistenten gab es noch nicht.',
            ru: 'Грамотная система стабилизации DSC/DTC; современного автоторможения AEB ещё не было.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,760 mm' },
            { k: 'rearLegHead', v: { en: 'Tight Center Seat · Snug Knee Room', de: 'Schmaler Mittelplatz · Knappe Kniefreiheit', ru: 'Узкий центр · Скромный запас в коленях' } }
          ],
          note: {
            en: 'Comfortable for two average-height adults in back, tighter than front-drive rivals due to the longitudinal layout.',
            de: 'Für zwei Erwachsene ordentlich, aber enger als Frontantriebs-Konkurrenten wegen des Kardantunnels.',
            ru: 'Для двоих взрослых сзади удобно, но теснее переднеприводных конкурентов из-за тоннеля.'
          }
        },
        isofixEntry: {
          specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Narrow Rear Door Arch', de: '✓ 2× ISOFIX · Enger Türausschnitt', ru: '✓ 2× ISOFIX · Узкий дверной проём' } }],
          note: {
            en: 'ISOFIX points are standard; check rearward-facing child seat fit with tall front passengers.',
            de: 'ISOFIX ab Werk; bei großen Vordersitzen Platz für Reboarder-Kindersitze vorab testen.',
            ru: 'Крепления ISOFIX есть в базе; при высоких передних пассажирах проверьте место под люльку.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '460 L (Fixed Rear Backrest Std.)' }],
          note: {
            en: 'Well-shaped 460 L sedan trunk; check specifically if the car has the optional fold-down rear seat lever.',
            de: 'Gut nutzbarer 460-L-Kofferraum; beim Gebrauchtkauf prüfen, ob die optionale Durchlade/Klappbank verbaut ist.',
            ru: 'Ровный багажник 460 л; при покупке проверьте наличие опционально складывающейся спинки.'
          }
        },
        seatUtility: {
          specs: [{ k: 'foldingMech', v: { en: 'Fixed Std. · 60/40 Split-Fold Optional', de: 'Serie fest · 60/40 klappbar optional', ru: 'В базе фиксир. · 60/40 опция' } }],
          note: {
            en: 'Many European fleet E90 sedans skipped the folding rear seat option—verify levers under the boot parcel shelf.',
            de: 'Viele Flotten-Limousinen wurden ohne klappbare Rückbank bestellt — Entriegelungshebel im Kofferraum prüfen.',
            ru: 'Многие корпоративные седаны заказывали без складной спинки — проверьте рычажки под полкой.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '500 kg' },
            { k: 'roofLoad', v: '75 kg' }
          ],
          note: {
            en: 'Solid payload and full 75 kg roof rack rating for holiday boxes or bicycles.',
            de: 'Gute Zuladung und volle 75 kg Dachlast für Dachbox oder Fahrradträger.',
            ru: 'Достойная грузоподъёмность и стандартные 75 кг на крышу для бокса.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [
            { k: 'kerbWeight', v: '1,435–1,610 kg' },
            { k: 'handlingChar', v: { en: '50:50 Weight Split · Hydraulic Feedback', de: '50:50-Gewichtsverteilung · Direkte Rückmeldung', ru: 'Развесовка 50:50 · Прозрачный руль' } }
          ],
          note: {
            en: 'Class benchmark for steering feel and rear-driven cornering balance in the 2005–2011 compact executive segment.',
            de: 'Referenz in der Mittelklasse 2005–2011 für Lenkgefühl, Einlenkpräzision und Heckantriebs-Balance.',
            ru: 'Эталон класса 2005–2011 годов по обратной связи на руле и балансу заднего привода.'
          }
        },
        tractionDiff: {
          specs: [{ k: 'tractionSys', v: { en: 'RWD · Open Differential + DSC/DTC (xDrive Opt.)', de: 'Heckantrieb · Offenes Diff + DSC/DTC (xDrive opt.)', ru: 'Задний привод · Свобод. дифф. + DSC/DTC' } }],
          note: {
            en: 'Strong dry grip and playful poise; fit premium winter tyres for confident traction on snow and ice.',
            de: 'Hohe Kurvenstabilität auf Asphalt; im Winter sorgen gute Marken-Winterreifen für sicheren Vortrieb.',
            ru: 'Отличный зацеп на сухом асфальте; зимой обязательно ставьте качественные зимние шины.'
          }
        }
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: '@brakeSetupDiscs4' },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        e90ChassisBenchmark: {
          en: 'You love real driving feel: 50:50 balance, hydraulic steering, and rear-wheel drive make even daily commutes engaging.',
          de: 'Du liebst echtes Fahrgefühl: 50:50-Balance, hydraulische Lenkung und Heckantrieb machen selbst Pendelfahrten lebendig.',
          ru: 'Ты ценишь настоящий драйв: Развесовка 50:50, гидравлический руль и задний привод радуют на любой дороге.'
        },
        e90AutobahnCruiser: {
          en: 'You spend serious time on the Autobahn: Rock-solid straight-line composure and quiet wind insulation suit long journeys.',
          de: 'Du fährst oft Autobahn: Souveräner Geradeauslauf und ruhige Winddämmung passen ideal zu langen Etappen.',
          ru: 'Ты часто ездишь по трассе: Уверенная курсовая устойчивость и тишина идеально подходят для дальняков.'
        },
        e90TightRearSpace: {
          en: 'You carry tall rear passengers often: The rear-drive tunnel and sloping roofline limit legroom and door entry compared to FWD sedans.',
          de: 'Du nimmst oft große Fond-Passagiere mit: Kardantunnel und schmale Fondtüren bieten weniger Platz als Fronttriebler.',
          ru: 'Ты часто возишь высоких пассажиров сзади: Тоннель кардана и узкие двери уступают переднеприводным седанам.'
        },
        e90FixedBackrest: {
          en: 'You haul bulky cargo regularly: Folding rear seats were optional on the E90 sedan — verify before buying.',
          de: 'Du transportierst oft Sperrgut: Die umklappbare Rückbank war beim E90 aufpreispflichtig — vor dem Kauf prüfen.',
          ru: 'Ты часто возишь крупный груз: Складная спинка у E90 была опцией — обязательно проверь при осмотре.'
        },
        e90N47ChainTrap: {
          en: 'You buy without checking chain noise: N47 rear-mounted timing chains are expensive to replace if rattling is ignored.',
          de: 'Du kaufst ohne Kaltstart-Check: Die rückseitige N47-Steuerkette kostet beim Wechsel viel Geld, wenn Rasseln ignoriert wird.',
          ru: 'Ты покупаешь без проверки холодного пуска: Замена задней цепи ГРМ на N47 дорогая, если пропустить шум.'
        },
        e90N52SweetSpot: {
          en: 'You want classic BMW straight-six reliability: Port-injected N52 avoids fragile piezo injectors and high-pressure pumps.',
          de: 'Du willst klassischen Reihensechszylinder-Genuss: Der Saugrohr-N52 meidet teure Piezo-Injektoren und Hochdruckpumpen.',
          ru: 'Ты хочешь классическую рядную шестёрку: Атмосферный N52 избавлен от капризных пьезофорсунок и ТНВД.'
        },
        e90DirectInjWarning: {
          en: 'You expect low petrol repair bills: N43/N53 piezo injectors, NOx sensors, and high-pressure pumps carry steep €1.5k–€3k bills.',
          de: 'Du erwartest minimale Benziner-Kosten: Piezo-Injektoren, NOx-Sensor und Hochdruckpumpe können 1.500–3.000 € kosten.',
          ru: 'Ты ждёшь дешёвого обслуживания бензина: Пьезофорсунки, NOx-сенсор и ТНВД на N43/N53 стоят €1 500–3 000.'
        },
        e90M47Hero: {
          en: 'You value mechanical toughness over Euro 5: The front-chain M47 diesel avoids N47 chain issues entirely.',
          de: 'Dir ist Haltbarkeit wichtiger als Euro 5: Der M47 mit vorderer Duplex-Kette kennt die N47-Kettenprobleme nicht.',
          ru: 'Тебе важнее ресурс, чем Euro 5: Дизель M47 с передней цепью не страдает болезнью цепи N47.'
        },
        e90HeavyFuelBudget: {
          en: 'You monitor fuel bills closely: High-output 6-cylinder petrol and bi-turbo models drink 9–11+ L/100km in real traffic.',
          de: 'Du schaust streng auf den Verbrauch: Sechszylinder-Benziner und Biturbo liegen real schnell bei 9–11+ L/100km.',
          ru: 'Ты строго считаешь топливо: Бензиновые шестёрки и битурбо реально потребляют 9–11+ л/100 км.'
        },
        e90HighPerfBills: {
          en: 'You want economy-car upkeep: N54/N55 ancillaries, big brakes, and tyres carry true premium performance costs.',
          de: 'Du willst Kleinwagen-Unterhalt: Nebenaggregate, Bremsen und Reifen kosten echtes Sportlimousinen-Niveau.',
          ru: 'Ты рассчитываешь на бюджетный сервис: Обслуживание 335i, тормоза и шины стоят на уровне премиум-спорта.'
        }
      }
    },
    buyerFitGroups: {
      'diesel-n47': {
        summary: {
          en: 'Punchy, ultra-frugal European Autobahn sedan — rewarding if timing chain service is documented.',
          de: 'Kräftige, extrem sparsame Autobahn-Limousine — stark, solange die Steuerkette geprüft oder erneuert ist.',
          ru: 'Тяговитый и экономичный седан для трассы — отличный выбор при подтверждённом состоянии цепи ГРМ.'
        },
        ideal: ['e90ChassisBenchmark', 'e90AutobahnCruiser', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'e90N47ChainTrap', 'e90TightRearSpace']
      },
      'diesel-m47': {
        summary: {
          en: 'Sturdy pre-facelift diesel workhorse with a front-mounted timing chain and strong highway economy.',
          de: 'Robuster Vor-Facelift-Diesel mit vorderer Steuerkette und hoher Langstrecken-Wirtschaftlichkeit.',
          ru: 'Выносливый дорестайлинговый дизель с передней цепью ГРМ и низким расходом на трассе.'
        },
        ideal: ['e90M47Hero', 'e90AutobahnCruiser', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'e90TightRearSpace', 'e90FixedBackrest']
      },
      'diesel-m57-i6': {
        summary: {
          en: 'Legendary front-chain 3.0L M57 straight-six diesel — colossal torque and long-term durability once swirl flaps are checked.',
          de: 'Legendärer 3,0L-M57 mit vorderer Steuerkette — wuchtiges Drehmoment und enormer Langzeit-Ruf ohne N57-Kettenrisiko.',
          ru: 'Легендарный 3.0L M57 с передней цепью ГРМ — огромная тяга и ресурс без болезни цепи N57.'
        },
        ideal: ['e90M47Hero', 'e90AutobahnCruiser', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'e90TightRearSpace', 'e90FixedBackrest']
      },
      'diesel-i6': {
        summary: {
          en: 'Effortless 3.0L inline-6 diesel missile pairing 520 Nm torque with surprisingly modest cruising fuel bills.',
          de: 'Souveräner 3,0L-Reihensechszylinder-Diesel mit 520 Nm Durchzug und erstaunlich niedrigem Reiseverbrauch.',
          ru: 'Мощнейший 3.0L дизель с 520 Н·м тяги и удивительно скромным расходом на трассе.'
        },
        ideal: ['e90AutobahnCruiser', 'e90ChassisBenchmark', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'e90N47ChainTrap', 'e90TightRearSpace']
      },
      'petrol-i4-di': {
        summary: {
          en: 'Balanced chassis and low consumption, but budget carefully for N43 piezo injectors and NOx components.',
          de: 'Starkes Fahrwerk und niedriger Verbrauch — aber Rücklagen für N43-Injektoren und NOx-Sensor einplanen.',
          ru: 'Отличное шасси и скромный расход, но заложите резерв на пьезофорсунки и NOx-датчик N43.'
        },
        ideal: ['e90ChassisBenchmark', 'globalPetrolCityZones', 'e90AutobahnCruiser'],
        skip: ['e90DirectInjWarning', 'e90TightRearSpace', 'e90FixedBackrest']
      },
      'petrol-i4-port': {
        summary: {
          en: 'Simpler pre-facelift port-injected 2.0L with great steering — watch oil seals and Valvetronic sensor.',
          de: 'Einfacher Vor-Facelift-Vierzylinder ohne Piezo-Technik — Ventilschaftdichtungen und Valvetronic prüfen.',
          ru: 'Простой дорестайлинговый мотор без пьезофорсунок — проверьте маслосъёмные колпачки и Valvetronic.'
        },
        ideal: ['e90ChassisBenchmark', 'globalSimpleNoTurbo', 'globalPetrolCityZones'],
        skip: ['e90TightRearSpace', 'e90FixedBackrest', 'e90DirectInjWarning']
      },
      'petrol-i6-na': {
        summary: {
          en: 'Silky naturally aspirated BMW straight-six — the enthusiast sweet spot of the non-M E90 lineup.',
          de: 'Seidiger BMW-Reihensechszylinder ohne Aufladung — der Liebhaber-Favorit im regulären E90.',
          ru: 'Бархатная атмосферная рядная шестёрка BMW — мечта ценителей классического E90.'
        },
        ideal: ['e90N52SweetSpot', 'e90ChassisBenchmark', 'e90AutobahnCruiser'],
        skip: ['e90HeavyFuelBudget', 'e90TightRearSpace', 'e90FixedBackrest']
      },
      'petrol-i6-di': {
        summary: {
          en: 'Thrilling high-revving 3.0L direct-injection straight-six with strong pace — check injector index history.',
          de: 'Drehfreudiger 3,0L-Direkteinspritzer mit top Fahrleistungen — Injektor-Index und Pumpe prüfen.',
          ru: 'Бодрая 3.0L рядная шестёрка с прямым впрыском — обязательно проверьте ревизию форсунок.'
        },
        ideal: ['e90ChassisBenchmark', 'e90AutobahnCruiser', 'globalPetrolCityZones'],
        skip: ['e90DirectInjWarning', 'e90HeavyFuelBudget', 'e90TightRearSpace']
      },
      'petrol-i6-turbo': {
        summary: {
          en: 'Near-M3 straight-line pace with huge tuning headroom — demands proactive maintenance budget.',
          de: 'Fast M3-Längsdynamik mit riesigem Tuning-Potenzial — verlangt konsequentes Wartungsbudget.',
          ru: 'Динамика уровня M3 с огромным потенциалом — требует осознанного бюджета на обслуживание.'
        },
        ideal: ['e90ChassisBenchmark', 'e90AutobahnCruiser', 'globalPetrolCityZones'],
        skip: ['e90HighPerfBills', 'e90HeavyFuelBudget', 'e90TightRearSpace']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized E90 Body — Inspect Rear Subframe & Brake Lines',
          strengths: [
            'Much stronger outer panel corrosion protection than the preceding E46 generation.',
            'Thick door seals, heavy build quality, and durable dashboard switchgear.'
          ],
          watchouts: [
            'Rear steel subframe and rear brake hard-lines rust in winter road-salt regions.',
            'Soft-touch coating peels off inner door grab handles over time.'
          ],
          beforeYouBuy: [
            'Inspect rear subframe welds and brake lines over the fuel tank with a flashlight.',
            'Check rear door grab handles and window regulator operation on all four doors.',
            'Verify Runflat vs. standard tyre wear across inner rear shoulders.'
          ]
        },
        de: {
          headline: 'Verzinkte E90-Karosserie — Hinterachsträger & Bremsleitungen prüfen',
          strengths: [
            'Deutlich besserer Korrosionsschutz der Außenbleche als beim Vorgänger E46.',
            'Solide Türdichtungen, satte Verarbeitung und langlebige Bedienelemente.'
          ],
          watchouts: [
            'Hinterachsträger und hintere Bremsleitungen rosten bei Streusalz spürbar.',
            'Softlack löst sich an den inneren Türzuziehgriffen mit den Jahren ab.'
          ],
          beforeYouBuy: [
            'Hinterachsträger und Bremsleitungen über dem Tank mit Taschenlampe ableuchten.',
            'Alle vier Fensterheber sowie den Zustand der inneren Türgriffe prüfen.',
            'Hinterreifen auf einseitigen Verschleiß an der Innenflanke kontrollieren.'
          ]
        },
        ru: {
          headline: 'Оцинкованный кузов E90 — осмотрите задний подрамник и трубки',
          strengths: [
            'Кузов значительно лучше сопротивляется коррозии, чем у предшественника E46.',
            'Плотные уплотнители, добротная сборка и стойкие кнопки в салоне.'
          ],
          watchouts: [
            'В регионах с реагентами ржавеют задний подрамник и тормозные магистрали.',
            'Покрытие софт-тач на внутренних ручках дверей со временем облезает.'
          ],
          beforeYouBuy: [
            'Осмотрите задний подрамник и тормозные трубки над баком с фонариком.',
            'Проверьте работу всех четырёх стеклоподъёмников и состояние дверных ручек.',
            'Оцените износ внутренних кромок задних шин.'
          ]
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Watch FRM Lighting Module & Pre-LCI CCC iDrive',
          strengths: [
            'Facelift (LCI) CIC iDrive infotainment is significantly faster and more reliable.',
            'Simple physical climate control switches rarely fail.'
          ],
          watchouts: [
            'Footwell lighting module (FRM) can corrupt during low-voltage jump-starts.',
            'Pre-LCI CCC navigation units and electric water pumps fail with age.'
          ],
          beforeYouBuy: [
            'Check battery voltage stability and verify all headlights, indicators, and windows work.',
            'Boot iDrive fully and confirm navigation, audio, and Bluetooth connect without rebooting.',
            'Test rear window defroster and radio reception.'
          ]
        },
        de: {
          headline: 'Fußraummodul (FRM) & Vor-Facelift-CCC-iDrive beachten',
          strengths: [
            'Das Facelift-CIC-iDrive ist deutlich schneller und ausfallsicherer.',
            'Klassische Klimabedieneinheit arbeitet langfristig sehr zuverlässig.'
          ],
          watchouts: [
            'Das Fußraummodul (FRM) kann bei Unterspannung oder Starthilfe ausfallen.',
            'Frühe CCC-Navigationsrechner neigen im Alter zu Neustarts und Ausfällen.'
          ],
          beforeYouBuy: [
            'Alle Scheinwerfer, Blinker und Fensterheber testen, um FRM-Defekte auszuschließen.',
            'iDrive komplett hochfahren und Audio/Navigation auf Aussetzer prüfen.',
            'Heckscheibenheizung und Radioempfang kurz gegenprüfen.'
          ]
        },
        ru: {
          headline: 'Внимание к блоку FRM и раннему CCC iDrive',
          strengths: [
            'Рестайлинговая система CIC iDrive заметно быстрее и надёжнее ранней.',
            'Классический блок климат-контроля служит очень долго.'
          ],
          watchouts: [
            'Блок FRM (свет и стеклоподъёмники) чувствителен к просадке напряжения и прикуриванию.',
            'Старые головные устройства CCC со временем начинают перезагружаться.'
          ],
          beforeYouBuy: [
            'Проверьте работу фар, поворотников и всех стеклоподъёмников (здоровье FRM).',
            'Дождитесь полной загрузки iDrive и проверьте звук, навигацию и отсутствие зависаний.',
            'Убедитесь в исправности обогрева заднего стекла и радио.'
          ]
        }
      }
    },
    dossierGroups: {
      'e90-chassis': ['buildQualityRust', 'electronicsReliability']
    },

    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: {
          en: 'ZF / Getrag GS6 · Manual + DMF',
          de: 'ZF / Getrag GS6 · Schaltgetriebe + ZMS',
          ru: 'ZF / Getrag GS6 · Механика + ДММ'
        },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      },
      '6-at': {
        category: 'automatic',
        label: { en: '6-Speed Torque Auto', de: '6-Stufen-Wandlerautomatik', ru: '6-ст. Автомат' },
        shortLabel: { en: '6-AT', de: '6-AT', ru: '6-АКПП' },
        subLabel: {
          en: 'ZF 6HP19 / 6HP21 · Hydraulic Torque Converter',
          de: 'ZF 6HP19 / 6HP21 · Wandlerautomatik',
          ru: 'ZF 6HP19 / 6HP21 · Классический гидроавтомат'
        },
        specOverrides: { gearbox: '@auto6', clutchDmf: '@torqueConv' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'ZF 6HP19 / 6HP21 Hydraulic Torque-Converter Auto', de: 'ZF 6HP19 / 6HP21 Wandlerautomatik', ru: 'Гидроавтомат ZF 6HP19 / 6HP21' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (Steptronic)', de: '6 Vorwärts + Rückwärts (Steptronic)', ru: '6 вперёд + задняя (Steptronic)' } },
                { k: 'fluidService', v: { en: 'ZF LifeguardFluid 6 (~7 L · Every 60–80,000 km)', de: 'ZF LifeguardFluid 6 (~7 L · alle 60–80.000 km)', ru: 'ZF LifeguardFluid 6 (~7 л · раз в 60–80 тыс. км)' } }
              ],
              note: {
                en: 'Ignore the "lifetime fill" label — timely ZF pan/filter oil changes keep mechatronics shifting cleanly past 250,000 km.',
                de: 'Die Werks-„Lebensdauerfüllung“ ignorieren — Öl- und Wannenwechsel alle 60–80 Tkm sichern über 250.000 km.',
                ru: 'Не верьте надписи о «вечном масле» — замена с поддоном раз в 60–80 тыс. км даёт ресурс 250 000+ км.'
              }
            },
            clutchDmf: '@clutchTorqueConv'
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 8.1,
            badges: {
              en: ['ZF 6HP Torque Auto', 'Refresh @ 60–80k km'],
              de: ['ZF-6HP-Automatik', 'Öl alle 60–80 Tkm'],
              ru: ['Автомат ZF 6HP', 'Масло 60–80 тыс. км']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Proven ZF 6HP Automatic — Service Fluid & Pan Every 60–80,000 km',
            strengths: ['Smooth, decisive shifts without dual-clutch judder in traffic.'],
            watchouts: ['Hard 2–1 downshifts or flaring indicate aged oil or worn mechatronic sleeves.'],
            beforeYouBuy: ['Drive warm and check smooth 1–2–3 upshifts and gentle 2–1 braking downshifts.']
          },
          de: {
            headline: 'Bewährte ZF-6HP-Automatik — Öl & Filterwanne alle 60–80.000 km',
            strengths: ['Weiche, flotte Schaltwechsel ohne Doppelkupplungs-Ruckeln im Stau.'],
            watchouts: ['Harte 2–1-Rückschaltungen deuten auf altes Öl oder verschlissene Dichthülsen hin.'],
            beforeYouBuy: ['Warmgefahren sanfte 1–2–3-Hochschaltungen und ruhiges Herunterschalten beim Bremsen prüfen.']
          },
          ru: {
            headline: 'Надёжный автомат ZF 6HP — меняйте масло с поддоном раз в 60–80 тыс. км',
            strengths: ['Плавные и быстрые переключения без рывков сухого робота в пробках.'],
            watchouts: ['Пинок при сбросе 2–1 указывает на старое масло или износ уплотнений мехатроника.'],
            beforeYouBuy: ['На прогретом авто проверьте мягкость переключений 1–2–3 и торможение перед остановкой.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000–80,000 km / 5 yrs', de: '60.000–80.000 km / 5 Jahre', ru: '60–80 тыс. км / 5 лет' },
              action: { en: 'ZF 6HP transmission fluid & integrated filter pan', de: 'ZF-6HP-Ölwechsel inkl. Filter-Ölwanne', ru: 'Замена масла АКПП ZF 6HP с поддоном-фильтром' },
              cost: '€420–€650'
            }
          ],
          critical: []
        }
      }
    },

    engines: [
      {
        id: '316i-n43-122',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: 'petrol-i4-di',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 122,
        drivetrain: 'RWD',
        engineBadge: '316i (1.6L N43) • 122 HP',
        engineSubLabel: {
          en: 'N43B16 Direct-Injection (09/2007–12/2011) • 6-MT • 160 Nm',
          de: 'N43B16 Direkteinspritzer (09/2007–12/2011) • 6-Gang • 160 Nm',
          ru: 'N43B16 Прямой впрыск (09/2007–12/2011) • 6-МКПП • 160 Н·м'
        },
        originalMsrp: { en: '€26,400 New', de: '26.400 € Neu', ru: '€26 400 новый' },
        estUsedPrice: '€6,200',
        perkLabel: { en: 'Lowest E90 Entry Price • Euro 5 Tax', de: 'Günstigster E90-Einstieg • Euro-5-Steuer', ru: 'Самый доступный E90 • Euro 5' },
        remarkablePositives: {
          en: [
            'Lowest annual road tax and entry insurance in E90 lineup',
            'Lightest 1.6L nose sharpens classic hydraulic steering feel',
            'Clean Euro 5 petrol access for urban low-emission zones',
            'Modest 6.5–7.5 L/100km petrol economy for a sedan',
            'Full 50:50 rear-wheel-drive chassis at compact-car money'
          ],
          de: [
            'Niedrigste Kfz-Steuer und Einstiegs-Versicherung im E90',
            'Leichteste 1,6L-Front schärft das hydraulische Lenkgefühl',
            'Euro-5-Benziner ohne Fahrverbots-Sorgen in Städten',
            'Sparsame 6,5–7,5 L/100km für eine Mittelklasse-Limousine',
            'Volles 50:50-Heckantriebs-Chassis zum Kleinwagen-Preis'
          ],
          ru: [
            'Самый низкий налог и страховка среди всех E90',
            'Лёгкий 1.6L передок делает рулёжку особенно живой',
            'Чистый бензин Euro 5 без городских ограничений',
            'Экономные 6,5–7,5 л/100 км для седана D-класса',
            'Настоящее шасси 50:50 с задним приводом за копейки'
          ]
        },
        notableNegatives: {
          en: [
            'Slowest E90 petrol: 10.8s sprint and weak 160 Nm torque',
            'Piezo injectors are costly to replace (€1,600–€2,400 set)',
            'NOx sensor and catalytic converter fail repeatedly',
            'Timing chain guides crack on overdue oil intervals',
            'Tight rear legroom and optional folding rear seat'
          ],
          de: [
            'Schwächster E90-Benziner: 10,8 s und nur 160 Nm',
            'Piezo-Injektoren sehr teuer (1.600–2.400 € pro Satz)',
            'NOx-Sensor und Katalysator fallen häufig aus',
            'Kettenführungen brechen bei überzogenen Ölwechseln',
            'Knapper Fondplatz und Klappbank nur optional'
          ],
          ru: [
            'Самый медленный бензин: 10,8 с и всего 160 Н·м',
            'Дорогие пьезофорсунки (€1 600–2 400 за комплект)',
            'Частые отказы датчика NOx и катализатора',
            'Башмаки цепи хрупкие при редкой замене масла',
            'Тесно сзади, складная спинка только опция'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L I4 Direct-Injection (N43B16)', de: '1.6L Reihenvierzylinder DI (N43B16)', ru: '1.6L R4 Прямой впрыск (N43B16)' },
          forcedInduction: '@na',
          injection: '@direct',
          towingBraked: '1,250 kg',
          sprint0100: '10.8 s',
          topSpeed: '210 km/h',
          peakTorque: '160 Nm @ 4,250 rpm',
          passingPunch: { en: 'Gentle · Plan Highway Overtakes', de: 'Gemächlich · Früh herunterschalten', ru: 'Спокойная · Нужны пониженные' },
          realWorldFuel: '6.5–7.5 L/100km',
          tankRange: '63 L (~900 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 4.9,
            badges: { en: ['Piezo Injector Risk', 'NOx Sensor Issues'], de: ['Piezo-Injektor-Risiko', 'NOx-Sensor anfällig'], ru: ['Риск пьезофорсунок', 'Капризный NOx'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L Inline-4 Lean-Burn DI (N43B16)', de: '1.6L R4 Schichtlade-DI (N43B16)', ru: '1.6L R4 прямой впрыск (N43B16)' } },
                  { k: 'displacement', v: '1,599 cc' },
                  { k: 'output', v: { en: '90 kW (122 HP)', de: '90 kW (122 PS)', ru: '90 кВт (122 л.с.)' } }
                ],
                note: { en: 'Smallest-displacement E90 petrol — shares N43 lean-burn piezo injector and NOx risks with 318i/320i.', de: 'Kleinster E90-Benziner — teilt Piezo-Injektor- und NOx-Risiken mit 318i und 320i.', ru: 'Самый малый бензин E90 — те же риски пьезофорсунок и NOx, что у 318i/320i.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: {
                specs: [
                  { k: 'injectionSystem', v: { en: 'High-Pressure Piezo Direct Injection (200 bar)', de: 'Hochdruck-Piezo-Direkteinspritzung (200 bar)', ru: 'Пьезо-форсунки прямого впрыска (200 бар)' } },
                  { k: 'valveWash', v: { en: '✕ Bypassed (Intake Carbon Risk)', de: '✕ Keine Spülung (Verkokungsrisiko)', ru: '✕ Не омываются (риск нагара)' } }
                ],
                note: { en: 'Verify Index-11 piezo injectors and steady cold-start idle before purchasing.', de: 'Vor dem Kauf auf Index-11-Injektoren und sauberen Kaltstart prüfen.', ru: 'Перед покупкой проверьте форсунки Index 11 и ровный холодный пуск.' }
              }
            },
            dossier: {
              en: {
                headline: 'Lowest-Tax Entry E90 — Same N43 Piezo Injector & NOx Risk',
                strengths: ['Lowest annual road tax and modest 6.5–7.5 L/100km petrol usage.', 'Feather-light front end keeps E90 steering wonderfully crisp.'],
                watchouts: ['Leaking piezo injectors and failing NOx sensors erase cheap purchase savings fast.', 'Plastic timing chain guides become brittle on neglected oil histories.'],
                beforeYouBuy: [
                  'Cold-start after sitting overnight and confirm smooth idle without misfires.',
                  'Ask for receipts covering Index-11 injectors, NOx sensor, and timing chain kit.',
                  'Inspect oil cap for yellow short-trip moisture sludge and verify clutch bite.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '12,000 km oil changes & quality petrol', cost: '€175–€240', ifIgnored: 'Injector soot & guide wear', damageCost: '€1,200+' },
                  { tier: 'orange', km: '50,000–90,000 km / 3–6 yrs', action: 'Ignition coils, plugs & NOx sensor', cost: '€480–€820', ifIgnored: 'Catalyst damage & higher fuel use', damageCost: '€1,600+' },
                  { tier: 'red', km: '90,000–140,000 km / 6–9 yrs', action: 'Piezo injector set (4× Index-11)', cost: '€1,600–€2,400', ifIgnored: 'Cylinder wash / misfires', damageCost: '€3,800+' },
                  { tier: 'orange', km: '120,000–160,000 km / 7–11 yrs', action: 'Timing chain guides & tensioner kit', cost: '€750–€1,250', ifIgnored: 'Debris blocks oil pickup', damageCost: '€3,000+' },
                  { tier: 'orange', km: '150,000–195,000 km / 10–13 yrs', action: 'Electric water pump & thermostat', cost: '€580–€880', ifIgnored: 'Sudden overheating', damageCost: '€2,000+' },
                  { tier: 'red', km: '195,000–240,000+ km / 12–16 yrs', action: 'NOx catalyst & clutch/DMF kit', cost: '€1,400–€2,200', ifIgnored: 'Emissions failure at inspection', damageCost: '€2,500+' }
                ]
              },
              de: {
                headline: 'Günstigster Steuer-E90 — Gleiches N43-Injektor- & NOx-Risiko',
                strengths: ['Niedrigste Kfz-Steuer und sparsame 6,5–7,5 L/100km im Alltag.', 'Leichte Vorderachse bewahrt die feine E90-Lenkpräzision.'],
                watchouts: ['Undichte Piezo-Injektoren und defekte NOx-Sensoren fressen Preisvorteile rasch auf.', 'Kunststoff-Kettenführungen verspröden bei langen Ölintervallen.'],
                beforeYouBuy: [
                  'Absolut kalt starten und auf ruhigen Leerlauf ohne Zündaussetzer achten.',
                  'Rechnungen für Index-11-Injektoren, NOx-Sensor und Kette verlangen.',
                  'Öldeckel auf Kurzstrecken-Schleim und Kupplungspunkt testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: 'Öl alle 12 Tkm & guter Kraftstoff', cost: '175–240 €', ifIgnored: 'Injektor-Verkokung', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '50.000–90.000 km / 3–6 J.', action: 'Spulen, Kerzen & NOx-Sensor', cost: '480–820 €', ifIgnored: 'Kat-Schaden durch Aussetzer', damageCost: '1.600 €+' },
                  { tier: 'red', km: '90.000–140.000 km / 6–9 J.', action: '4× Piezo-Injektoren (Index 11)', cost: '1.600–2.400 €', ifIgnored: 'Ölverdünnung & Motorschaden', damageCost: '3.800 €+' },
                  { tier: 'orange', km: '120.000–160.000 km / 7–11 J.', action: 'Steuerketten-Führungen & Spanner', cost: '750–1.250 €', ifIgnored: 'Ölsieb durch Plastik verstopft', damageCost: '3.000 €+' },
                  { tier: 'orange', km: '150.000–195.000 km / 10–13 J.', action: 'Wasserpumpe & Thermostat', cost: '580–880 €', ifIgnored: 'Überhitzung', damageCost: '2.000 €+' },
                  { tier: 'red', km: '195.000–240.000+ km / 12–16 J.', action: 'NOx-Kat & Kupplung/ZMS', cost: '1.400–2.200 €', ifIgnored: 'AU-Prüfung nicht bestanden', damageCost: '2.500 €+' }
                ]
              },
              ru: {
                headline: 'Самый бюджетный по налогу E90 — те же риски форсунок и NOx',
                strengths: ['Минимальный налог и экономичные 6,5–7,5 л/100 км.', 'Лёгкий передок сохраняет фирменную остроту руля E90.'],
                watchouts: ['Пьезофорсунки и NOx-датчик способны быстро перекрыть выгоду покупки.', 'Пластиковые башмаки цепи хрупкие при редкой замене масла.'],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и следите за ровностью оборотов.',
                  'Спросите чеки на форсунки Index 11, NOx-сенсор и цепь ГРМ.',
                  'Проверьте крышку масла на эмульсию и ход педали сцепления.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло каждые 12 тыс. км и АИ-98', cost: '€175–240', ifIgnored: 'Загрязнение форсунок', damageCost: '€1 200+' },
                  { tier: 'orange', km: '50–90 тыс. км / 3–6 лет', action: 'Катушки, свечи и NOx-сенсор', cost: '€480–820', ifIgnored: 'Гибель катализатора', damageCost: '€1 600+' },
                  { tier: 'red', km: '90–140 тыс. км / 6–9 лет', action: 'Комплект 4 пьезофорсунки (Index 11)', cost: '€1 600–2 400', ifIgnored: 'Смыв масляной плёнки', damageCost: '€3 800+' },
                  { tier: 'orange', km: '120–160 тыс. км / 7–11 лет', action: 'Цепь и башмаки ГРМ', cost: '€750–1 250', ifIgnored: 'Забит маслоприёмник', damageCost: '€3 000+' },
                  { tier: 'orange', km: '150–195 тыс. км / 10–13 лет', action: 'Водяной насос и термостат', cost: '€580–880', ifIgnored: 'Перегрев двигателя', damageCost: '€2 000+' },
                  { tier: 'red', km: '195–240+ тыс. км / 12–16 лет', action: 'NOx-катализатор и сцепление/ДММ', cost: '€1 400–2 200', ifIgnored: 'Провал техосмотра', damageCost: '€2 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Crisp GS6 6-MT', 'Manual Only'], de: ['Präzise 6-Gang', 'Nur Schalter'], ru: ['Чёткая 6-МКПП', 'Только механика'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.5, badges: { en: ['Watch FRM Module', 'NOx Alerts Common'], de: ['FRM-Modul prüfen', 'NOx-Fehler häufig'], ru: ['Проверь FRM', 'Ошибки NOx'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Quiet Autobahn', 'Firm on Runflats'], de: ['Ruhige Autobahn', 'Straff mit Runflat'], ru: ['Тихая трасса', 'Жёстко на Runflat'] } },
          interiorQualityFeatures: { score: 7.4, badges: { en: ['Driver-Focused', 'Often Basic Trim'], de: ['Fahrerorientiert', 'Oft Basis-Linie'], ru: ['Кокпит водителя', 'Часто база'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.0, badges: { en: ['1,250 kg Braked', '75 kg Roof Load'], de: ['1.250 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 250 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 5.7, badges: { en: ['10.8s 0–100 km/h', '210 km/h Vmax'], de: ['10,8s 0–100 km/h', '210 km/h Vmax'], ru: ['10,8с до 100 км/ч', '210 км/ч'] } },
          midRangeTorquePassing: { score: 4.5, badges: { en: ['160 Nm @ 4,250', 'Needs Downshifts'], de: ['160 Nm bei 4.250', 'Braucht Drehzahl'], ru: ['160 Н·м @ 4 250', 'Нужны обороты'] } },
          handlingAgility: { score: 9.0, badges: { en: ['Lightest Nose', '50:50 Balance'], de: ['Leichteste Front', '50:50-Balance'], ru: ['Лёгкий передок', 'Баланс 50:50'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Linear Pedal'], de: ['4× Scheiben · ~35,5m', 'Feines Pedal'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 6.6, badges: { en: ['6.5–7.5 L/100km', '900 km Range'], de: ['6,5–7,5 L/100km', '900 km Reichweite'], ru: ['6,5–7,5 л/100 км', 'Запас 900 км'] } },
          taxInsuranceNorm: { score: 8.6, badges: { en: ['Euro 5 · 1.6L Tax', 'Lowest Class'], de: ['Euro 5 · 1,6L Steuer', 'Günstigste Klasse'], ru: ['Euro 5 · 1.6L налог', 'Минимум'] } },
          maintenanceRepairCosts: {
            score: 5.7,
            badges: { en: ['Costly Injectors', 'Low Routine Tax'], de: ['Teure Injektoren', 'Günstige Steuer'], ru: ['Дорогие форсунки', 'Низкий налог'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, ignition coils & brake fluid', de: 'Zündkerzen, Spulen & Bremsflüssigkeit', ru: 'Свечи, катушки и тормозная жидкость' }, cost: '€280–€450' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Valve cover gasket & accessory belt', de: 'Ventildeckeldichtung & Keilrippenriemen', ru: 'Прокладка крышки и приводной ремень' }, cost: '€280–€440' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: '4× Piezo injectors (Index-11) & NOx sensor', de: '4× Piezo-Injektoren (Index 11) & NOx', ru: '4 пьезофорсунки Index 11 и NOx' }, cost: '€1,600–€2,400', risk: { en: 'Misfires destroy catalytic converter', de: 'Aussetzer zerstören Kat', ru: 'Пропуски сжигают катализатор' }, damage: '€2,800–€4,000' },
                { when: { en: '120,000–160,000 km', de: '120.000–160.000 km', ru: '120–160 тыс. км' }, action: { en: 'Timing chain guides & tensioner kit', de: 'Steuerketten-Führungen & Spanner', ru: 'Башмаки и натяжитель цепи ГРМ' }, cost: '€750–€1,250', risk: { en: 'Plastic debris clogs oil pump', de: 'Plastik verstopft Ölpumpe', ru: 'Обломки забивают маслоприёмник' }, damage: '€3,000–€4,500' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Budget Entry', 'Slow Seller'], de: ['Günstiger Einstieg', 'Zäherer Verkauf'], ru: ['Бюджетный вход', 'Умеренный спрос'] } }
        }
      },
      {
        id: '318i-n46-129',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€5,700',
            specOverrides: { sprint0100: '10.8 s', topSpeed: '206 km/h', realWorldFuel: '7.9–8.9 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.4, badges: { en: ['10.8s 0–100 km/h', '206 km/h Vmax'], de: ['10,8s 0–100 km/h', '206 km/h Vmax'], ru: ['10,8с до 100 км/ч', '206 км/ч'] } },
              efficiencyFuel: { score: 5.2, badges: { en: ['7.9–8.9 L/100km', '750 km Range'], de: ['7,9–8,9 L/100km', '750 km Reichweite'], ru: ['7,9–8,9 л/100 км', 'Запас 750 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i4-port',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 129,
        drivetrain: 'RWD',
        engineBadge: '318i (2.0L N46) • 129 HP',
        engineSubLabel: {
          en: 'N46B20U1 Port-Injected (09/2005–08/2007) • 6-MT • 180 Nm',
          de: 'N46B20U1 Saugrohreinspritzer (09/2005–08/2007) • 6-Gang • 180 Nm',
          ru: 'N46B20U1 Распред. впрыск (09/2005–08/2007) • 6-МКПП • 180 Н·м'
        },
        originalMsrp: { en: '€27,450 New', de: '27.450 € Neu', ru: '€27 450 новый' },
        estUsedPrice: '€5,400',
        perkLabel: { en: 'Simple Port Injection • Zero Piezo Bills', de: 'Ohne Piezo-Injektoren • Günstiger Einstieg', ru: 'Простой впрыск • Без пьезофорсунок' },
        remarkablePositives: {
          en: [
            'Port fuel injection skips costly piezo injectors and HPFP',
            'Cheapest pre-LCI E90 petrol entry price on market',
            'Light nose delivers balanced hydraulic steering feel',
            'Intake valves stay clean without direct-injection carbon',
            'Low annual tax and straightforward Euro 4 petrol upkeep'
          ],
          de: [
            'Saugrohreinspritzung spart teure Piezo-Injektoren',
            'Günstigster Vor-Facelift-Einstieg in die Baureihe',
            'Leichte Front für agiles hydraulisches Lenkgefühl',
            'Einlassventile bleiben frei von DI-Verkokung',
            'Niedrige Steuer und überschaubare Euro-4-Technik'
          ],
          ru: [
            'Распределённый впрыск без пьезофорсунок и ТНВД',
            'Самый доступный дорестайлинговый бензин E90',
            'Лёгкий передок и живой гидроусилитель руля',
            'Впускные клапаны не зарастают нагаром',
            'Низкий налог и понятное обслуживание Euro 4'
          ]
        },
        notableNegatives: {
          en: [
            'Aged valve stem seals cause blue smoke and oil burning',
            'Valvetronic sensor and vacuum pump leaks are common',
            'Modest 10.0s sprint and 180 Nm require revs uphill',
            'Thirstier 7.3–8.3 L/100km than later N43 engines',
            'Tight rear legroom and optional folding rear seat'
          ],
          de: [
            'Alte Ventilschaftdichtungen erzeugen Blaurauch/Ölverbrauch',
            'Valvetronic-Sensor und Vakuumpumpe oft undicht/defekt',
            '10,0 s Sprint und 180 Nm brauchen Drehzahl am Berg',
            'Durstiger (7,3–8,3 L/100km) als spätere N43-Motoren',
            'Knapper Fondplatz und Klappbank nur optional'
          ],
          ru: [
            'Маслосъёмные колпачки дают синий дым и масложор',
            'Часто текут вакуумный насос и сбоит Valvetronic',
            'Скромные 10,0 с и 180 Н·м любят высокие обороты',
            'Выше расход (7,3–8,3 л/100 км), чем у N43',
            'Тесно сзади, складная спинка только опция'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Port-Injected (N46B20U1)', de: '2.0L Reihenvierzylinder Sauger (N46B20)', ru: '2.0L R4 Атмосферный (N46B20U1)' },
          forcedInduction: '@na',
          injection: '@port',
          towingBraked: '1,400 kg',
          sprint0100: '10.0 s',
          topSpeed: '208 km/h',
          peakTorque: '180 Nm @ 3,250 rpm',
          passingPunch: { en: 'Smooth · Relaxed Daily Pace', de: 'Ruhig · Für entspannten Alltag', ru: 'Ровная · Для спокойной езды' },
          realWorldFuel: '7.3–8.3 L/100km',
          tankRange: '63 L (~805 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 5.8,
            badges: { en: ['No Piezo Risk', 'Valve Stem Seals'], de: ['Kein Piezo-Risiko', 'Schaftdichtungen'], ru: ['Без пьезофорсунок', 'Колпачки клапанов'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Valvetronic (N46B20U1)', de: '2.0L R4 Valvetronic (N46B20U1)', ru: '2.0L R4 Valvetronic (N46B20U1)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '95 kW (129 HP)', de: '95 kW (129 PS)', ru: '95 кВт (129 л.с.)' } }
                ],
                note: { en: 'Detuned version of the 320i N46 — shares the exact same seals, Valvetronic, and tensioner checkpoints.', de: 'Gedrosselte Variante des 320i-N46 mit denselben Dichtungs- und Valvetronic-Prüfpunkten.', ru: 'Дефорсированный вариант 320i N46 с теми же проверками сальников и Valvetronic.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Simple Pre-LCI 318i — Check Valve Stem Seals & Oil Leaks',
                strengths: ['No expensive piezo injectors, NOx sensor, or high-pressure fuel pump.', 'Clean port injection avoids carbon-clogged intake valves.'],
                watchouts: ['Hardened valve stem seals cause blue smoke after idling.', 'Vacuum pump leaks, valve cover gasket, and Valvetronic sensor are common age items.'],
                beforeYouBuy: [
                  'Let the warm engine idle 3 minutes, then blip the throttle and watch for blue smoke.',
                  'Check the rear of the cylinder head for vacuum pump oil drips.',
                  'Confirm the updated timing chain tensioner bolt has been fitted.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–4 yrs', action: '12,000 km oil changes & updated chain tensioner', cost: '€170–€260', ifIgnored: 'Cold-start chain slap', damageCost: '€1,100+' },
                  { tier: 'orange', km: '60,000–110,000 km / 4–7 yrs', action: 'Valve cover gasket & rear vacuum pump seals', cost: '€260–€420', ifIgnored: 'Oil dripping onto exhaust', damageCost: '€650+' },
                  { tier: 'red', km: '110,000–160,000 km / 7–11 yrs', action: 'Valve stem seals replacement', cost: '€750–€1,250', ifIgnored: 'Oil burning ruins catalyst', damageCost: '€2,000+' },
                  { tier: 'orange', km: '140,000–190,000 km / 9–13 yrs', action: 'Valvetronic eccentric sensor & servo motor', cost: '€480–€820', ifIgnored: 'Limp mode & rough idle', damageCost: '€1,200+' },
                  { tier: 'orange', km: '160,000–210,000 km / 11–15 yrs', action: 'Timing chain kit & clutch/DMF', cost: '€1,200–€1,750', ifIgnored: 'Jumped timing teeth', damageCost: '€2,800+' },
                  { tier: 'red', km: '210,000–260,000+ km / 14–18 yrs', action: 'Cooling hoses, tank & suspension bushes', cost: '€650–€1,050', ifIgnored: 'Overheating from hose burst', damageCost: '€2,200+' }
                ]
              },
              de: {
                headline: 'Einfacher Vor-LCI 318i — Ventilschaftdichtungen & Öllecks prüfen',
                strengths: ['Keine Piezo-Injektoren, kein NOx-Sensor und keine Hochdruckpumpe.', 'Saugrohreinspritzung verhindert Einlassventil-Verkokung.'],
                watchouts: ['Alte Ventilschaftdichtungen führen zu Blaurauch nach Leerlauf.', 'Vakuumpumpe, Ventildeckel und Valvetronic-Sensor sind typische Altersstellen.'],
                beforeYouBuy: [
                  'Warm 3 Minuten im Leerlauf lassen, dann Gasstoß auf Blaurauch beobachten.',
                  'Motorrückseite auf Ölspuren der Vakuumpumpe prüfen.',
                  'Nachfragen, ob der verbesserte Kettenspanner bereits eingebaut wurde.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–4 J.', action: 'Öl alle 12 Tkm & neuer Kettenspanner', cost: '170–260 €', ifIgnored: 'Kettenrasseln kalt', damageCost: '1.100 €+' },
                  { tier: 'orange', km: '60.000–110.000 km / 4–7 J.', action: 'Ventildeckel & Vakuumpumpe abdichten', cost: '260–420 €', ifIgnored: 'Öl tropft auf Krümmer', damageCost: '650 €+' },
                  { tier: 'red', km: '110.000–160.000 km / 7–11 J.', action: 'Ventilschaftdichtungen erneuern', cost: '750–1.250 €', ifIgnored: 'Ölverbrauch zerstört Kat', damageCost: '2.000 €+' },
                  { tier: 'orange', km: '140.000–190.000 km / 9–13 J.', action: 'Valvetronic-Sensor & Stellmotor', cost: '480–820 €', ifIgnored: 'Notlauf im Alltag', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '160.000–210.000 km / 11–15 J.', action: 'Steuerkette & Kupplung/ZMS', cost: '1.200–1.750 €', ifIgnored: 'Übersprungene Kette', damageCost: '2.800 €+' },
                  { tier: 'red', km: '210.000–260.000+ km / 14–18 J.', action: 'Kühlerschläuche & Fahrwerkslager', cost: '650–1.050 €', ifIgnored: 'Überhitzung durch Leck', damageCost: '2.200 €+' }
                ]
              },
              ru: {
                headline: 'Простой дорест 318i — проверьте колпачки и течи масла',
                strengths: ['Нет дорогих пьезофорсунок, NOx-сенсора и ТНВД.', 'Распределённый впрыск бережёт клапаны от нагара.'],
                watchouts: ['Задубевшие колпачки дают синий дым после холостого хода.', 'Типичны течи вакуумного насоса и отказ датчика Valvetronic.'],
                beforeYouBuy: [
                  'После 3 минут на холостых резко газните — проверьте отсутствие синего дыма.',
                  'Осмотрите заднюю часть ГБЦ на течи вакуумного насоса.',
                  'Уточните, установлен ли обновлённый натяжитель цепи.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–4 г.', action: 'Масло каждые 12 тыс. км и новый натяжитель', cost: '€170–260', ifIgnored: 'Шум цепи на холодную', damageCost: '€1 100+' },
                  { tier: 'orange', km: '60–110 тыс. км / 4–7 лет', action: 'Прокладка крышки и вакуумный насос', cost: '€260–420', ifIgnored: 'Масло на выпускном коллекторе', damageCost: '€650+' },
                  { tier: 'red', km: '110–160 тыс. км / 7–11 лет', action: 'Замена маслосъёмных колпачков', cost: '€750–1 250', ifIgnored: 'Смерть катализатора', damageCost: '€2 000+' },
                  { tier: 'orange', km: '140–190 тыс. км / 9–13 лет', action: 'Датчик и привод Valvetronic', cost: '€480–820', ifIgnored: 'Аварийный режим', damageCost: '€1 200+' },
                  { tier: 'orange', km: '160–210 тыс. км / 11–15 лет', action: 'Цепь ГРМ и сцепление/ДММ', cost: '€1 200–1 750', ifIgnored: 'Перескок цепи', damageCost: '€2 800+' },
                  { tier: 'red', km: '210–260+ тыс. км / 14–18 лет', action: 'Патрубки ОЖ и сайленты подвески', cost: '€650–1 050', ifIgnored: 'Перегрев', damageCost: '€2 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Sturdy 6-MT', 'ZF 6HP Optional'], de: ['Robuste 6-Gang', 'ZF 6HP optional'], ru: ['Крепкая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.4, badges: { en: ['Older CCC iDrive', 'Valvetronic Sensor'], de: ['Älteres CCC-iDrive', 'Valvetronic-Sensor'], ru: ['Ранний CCC iDrive', 'Датчик Valvetronic'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Firm on Runflats', 'Smooth Idle'], de: ['Straff auf Runflat', 'Ruhiger Leerlauf'], ru: ['Жёстко на Runflat', 'Ровный холостой'] } },
          interiorQualityFeatures: { score: 7.3, badges: { en: ['Solid Pre-LCI', 'Physical Controls'], de: ['Solider Vor-LCI', 'Echte Tasten'], ru: ['Крепкий дорест', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.2, badges: { en: ['1,400 kg Braked', '75 kg Roof Load'], de: ['1.400 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 400 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 6.3, badges: { en: ['10.0s 0–100 km/h', '208 km/h Vmax'], de: ['10,0s 0–100 km/h', '208 km/h Vmax'], ru: ['10,0с до 100 км/ч', '208 км/ч'] } },
          midRangeTorquePassing: { score: 5.0, badges: { en: ['180 Nm @ 3,250', 'Smooth Daily'], de: ['180 Nm bei 3.250', 'Ruhiger Alltag'], ru: ['180 Н·м @ 3 250', 'Для города'] } },
          handlingAgility: { score: 9.0, badges: { en: ['Lightest Nose', '50:50 Balance'], de: ['Leichteste Front', '50:50-Balance'], ru: ['Лёгкий передок', 'Баланс 50:50'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Linear Pedal'], de: ['4× Scheiben · ~35,5m', 'Feines Pedal'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 5.8, badges: { en: ['7.3–8.3 L/100km', '805 km Range'], de: ['7,3–8,3 L/100km', '805 km Reichweite'], ru: ['7,3–8,3 л/100 км', 'Запас 805 км'] } },
          taxInsuranceNorm: { score: 8.3, badges: { en: ['Euro 4 Petrol', 'Low Tax Class'], de: ['Euro-4-Benziner', 'Günstige Steuer'], ru: ['Euro 4 Бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 6.6,
            badges: { en: ['No Piezo Bills', 'Watch Oil Seals'], de: ['Keine Piezo-Kosten', 'Dichtungen prüfen'], ru: ['Без пьезофорсунок', 'Течи и колпачки'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, valve cover & vacuum pump seals', de: 'Zündkerzen, VDD & Vakuumpumpen-Dichtung', ru: 'Свечи, прокладка крышки и вакуумный насос' }, cost: '€280–€460' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Updated chain tensioner bolt & coolant hoses', de: 'Neuer Kettenspanner & Kühlerschläuche', ru: 'Новый натяжитель цепи и шланги ОЖ' }, cost: '€220–€360' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Valve stem seals replacement', de: 'Ventilschaftdichtungen tauschen', ru: 'Замена маслосъёмных колпачков' }, cost: '€750–€1,250', risk: { en: 'Oil burning destroys catalyst', de: 'Ölverbrauch zerstört Kat', ru: 'Масложор убивает катализатор' }, damage: '€2,000–€3,000' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'Valvetronic sensor & servo motor', de: 'Valvetronic-Sensor & Stellmotor', ru: 'Датчик и привод Valvetronic' }, cost: '€480–€820', risk: { en: 'Limp mode & poor idle', de: 'Notlauf im Alltag', ru: 'Аварийный режим' }, damage: '€1,200+' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Affordable Entry', 'Bottomed Out'], de: ['Günstiger Einstieg', 'Preisboden erreicht'], ru: ['Низкая цена входа', 'Стабильный пол'] } }
        }
      },
      {
        id: '318i-n43-143',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€7,200',
            specOverrides: { sprint0100: '9.8 s', topSpeed: '208 km/h', realWorldFuel: '7.4–8.4 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.9, badges: { en: ['9.8s 0–100 km/h', '208 km/h Vmax'], de: ['9,8s 0–100 km/h', '208 km/h Vmax'], ru: ['9,8с до 100 км/ч', '208 км/ч'] } },
              efficiencyFuel: { score: 5.7, badges: { en: ['7.4–8.4 L/100km', '800 km Range'], de: ['7,4–8,4 L/100km', '800 km Reichweite'], ru: ['7,4–8,4 л/100 км', 'Запас 800 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i4-di',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 143,
        drivetrain: 'RWD',
        engineBadge: '318i (2.0L N43) • 143 HP',
        engineSubLabel: {
          en: 'N43B20U0 Direct-Injection (09/2007–12/2011) • 6-MT • 190 Nm',
          de: 'N43B20U0 Direkteinspritzer (09/2007–12/2011) • 6-Gang • 190 Nm',
          ru: 'N43B20U0 Прямой впрыск (09/2007–12/2011) • 6-МКПП • 190 Н·м'
        },
        originalMsrp: { en: '€28,200 New', de: '28.200 € Neu', ru: '€28 200 новый' },
        estUsedPrice: '€6,800',
        perkLabel: { en: 'Light Front Nose • Euro 5 Entry E90', de: 'Leichte Front • Euro-5-Einstieg', ru: 'Лёгкий передок • Вход Euro 5' },
        remarkablePositives: {
          en: [
            'Light 4-cylinder nose enhances front-end agility',
            'Clean Euro 5 petrol access for urban zones',
            'Real-world 6.8–7.8 L/100km for a mid-size sedan',
            'Low road tax and entry-level insurance premiums',
            'Crisp 6-speed manual and timeless E90 cabin'
          ],
          de: [
            'Leichter Vierzylinder sorgt für agiles Einlenken',
            'Euro-5-Benziner ohne Fahrverbots-Sorgen',
            'Sparsame 6,8–7,8 L/100km für die Mittelklasse',
            'Günstige Kfz-Steuer und moderate Versicherung',
            'Präzises 6-Gang-Getriebe und zeitloses Cockpit'
          ],
          ru: [
            'Лёгкий передок улучшает управляемость в поворотах',
            'Чистый бензин Euro 5 для городских зон',
            'Умеренный расход 6,8–7,8 л/100 км в реальности',
            'Низкий налог и доступная страховка',
            'Чёткая 6-МКПП и классический салон E90'
          ]
        },
        notableNegatives: {
          en: [
            'Piezo injectors are costly to replace (€1,800+ set)',
            'NOx sensor and catalytic converter fail repeatedly',
            'Timing chain guides crack on neglected examples',
            'Modest 190 Nm torque requires revs for overtaking',
            'Tight rear legroom and optional folding rear seat'
          ],
          de: [
            'Piezo-Injektoren sehr teuer (1.800 €+ pro Satz)',
            'NOx-Sensor und Katalysator fallen häufig aus',
            'Steuerketten-Führungen brechen bei altem Öl',
            'Mäßige 190 Nm brauchen Drehzahl beim Überholen',
            'Knapper Fondplatz und Klappbank nur optional'
          ],
          ru: [
            'Пьезофорсунки крайне дороги (€1 800+ комплект)',
            'Частые отказы NOx-сенсора и катализатора',
            'Направляющие цепи ГРМ хрупкие при плохом масле',
            'Скромные 190 Н·м требуют высоких оборотов',
            'Тесно сзади, складная спинка только опция'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Direct-Injection (N43B20U0)', de: '2.0L Reihenvierzylinder DI (N43B20)', ru: '2.0L R4 Прямой впрыск (N43B20U0)' },
          forcedInduction: '@na',
          injection: '@direct',
          towingBraked: '1,400 kg',
          sprint0100: '9.1 s',
          topSpeed: '210 km/h',
          peakTorque: '190 Nm @ 4,250 rpm',
          passingPunch: { en: 'Modest · Needs Downshifts', de: 'Zurückhaltend · Braucht Drehzahl', ru: 'Скромная · Нужны обороты' },
          realWorldFuel: '6.8–7.8 L/100km',
          tankRange: '63 L (~860 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 4.9,
            badges: { en: ['Piezo Injector Risk', 'NOx Sensor Issues'], de: ['Piezo-Injektor-Risiko', 'NOx-Sensor anfällig'], ru: ['Риск пьезофорсунок', 'Капризный NOx'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Lean-Burn DI (N43B20U0)', de: '2.0L R4 Schichtlade-DI (N43B20U0)', ru: '2.0L R4 прямой впрыск (N43B20U0)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '105 kW (143 HP)', de: '105 kW (143 PS)', ru: '105 кВт (143 л.с.)' } }
                ],
                note: { en: 'Lean-burn direct injection keeps fuel bills low, but piezo injectors and NOx hardware drive steep surprise bills.', de: 'Magerbetrieb spart Sprit, doch Piezo-Injektoren und NOx-Technik verursachen teure Defekte.', ru: 'Послойный впрыск экономит бензин, но пьезофорсунки и NOx-система требуют крупных трат.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: {
                specs: [
                  { k: 'injectionSystem', v: { en: 'High-Pressure Piezo Direct Injection (200 bar)', de: 'Hochdruck-Piezo-Direkteinspritzung (200 bar)', ru: 'Пьезо-форсунки прямого впрыска (200 бар)' } },
                  { k: 'valveWash', v: { en: '✕ Bypassed (Intake Valve Carbon Risk)', de: '✕ Keine Spülung (Verkokungsrisiko)', ru: '✕ Не омываются (риск нагара)' } }
                ],
                note: { en: 'Always verify updated Index-11 piezo injectors and healthy NOx sensor operation before buying.', de: 'Vor dem Kauf unbedingt auf aktualisierte Index-11-Injektoren und funktionierenden NOx-Sensor achten.', ru: 'Перед покупкой проверьте обновлённые форсунки Index 11 и исправность датчика NOx.' }
              }
            },
            dossier: {
              en: {
                headline: 'Frugal Entry E90 — High Piezo Injector & NOx Sensor Repair Risk',
                strengths: ['Smooth, thrifty motorway cruising with minimal road tax.', 'Light nose delivers crisp, nimble cornering.'],
                watchouts: ['Aging piezo injectors leak fuel overnight and ruin spark plugs/coils.', 'Brittle plastic timing chain guides break if oil changes are stretched.'],
                beforeYouBuy: [
                  'Start completely cold and watch for 15–30 seconds of rough misfiring or white fuel smoke.',
                  'Check service receipts for updated piezo injectors, NOx sensor, and timing chain kit.',
                  'Inspect oil filler cap for yellow moisture sludge and confirm steady idle.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '12,000 km oil changes & 98 RON fuel', cost: '€180–€250', ifIgnored: 'Accelerated injector fouling', damageCost: '€1,200+' },
                  { tier: 'orange', km: '50,000–90,000 km / 3–6 yrs', action: 'Ignition coils, spark plugs & NOx sensor', cost: '€480–€820', ifIgnored: 'High fuel use & catalyst poisoning', damageCost: '€1,600+' },
                  { tier: 'red', km: '90,000–140,000 km / 6–9 yrs', action: 'Piezo injector set (Index-11 upgrade)', cost: '€1,600–€2,400', ifIgnored: 'Fuel washes cylinder walls / hydralock', damageCost: '€4,000+' },
                  { tier: 'orange', km: '120,000–160,000 km / 7–11 yrs', action: 'Timing chain guides & tensioner replacement', cost: '€750–€1,250', ifIgnored: 'Oil pickup blocked by plastic debris', damageCost: '€3,000+' },
                  { tier: 'orange', km: '150,000–195,000 km / 10–13 yrs', action: 'Electric water pump & thermostat', cost: '€580–€880', ifIgnored: 'Sudden overheating on motorway', damageCost: '€2,000+' },
                  { tier: 'red', km: '195,000–240,000+ km / 12–16 yrs', action: 'NOx storage catalytic converter & clutch/DMF', cost: '€1,400–€2,200', ifIgnored: 'Emissions failure at inspection', damageCost: '€2,500+' }
                ]
              },
              de: {
                headline: 'Sparsamer Einstiegs-E90 — Teures Injektor- & NOx-Risiko beachten',
                strengths: ['Angenehm sparsam auf der Langstrecke mit geringer Steuer.', 'Sehr leichtfüßiges Einlenkverhalten durch geringes Frontgewicht.'],
                watchouts: ['Undichte Piezo-Injektoren verursachen Kaltstart-Aussetzer und ruinieren Zündspulen.', 'Kunststoff-Kettenführungen brechen bei überzogenen Ölwechseln.'],
                beforeYouBuy: [
                  'Absolut kalt starten und 30 Sekunden auf unrunden Leerlauf oder Ruckeln achten.',
                  'Rechnungen für aktualisierte Injektoren (Index 11), NOx-Sensor und Kette prüfen.',
                  'Öleinfülldeckel auf gelben Kurzstrecken-Schleim kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: 'Öl alle 12 Tkm & guter Kraftstoff', cost: '180–250 €', ifIgnored: 'Schnellere Injektor-Verkokung', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '50.000–90.000 km / 3–6 J.', action: 'Zündspulen, Kerzen & NOx-Sensor', cost: '480–820 €', ifIgnored: 'Mehrverbrauch & Kat-Schaden', damageCost: '1.600 €+' },
                  { tier: 'red', km: '90.000–140.000 km / 6–9 J.', action: 'Piezo-Injektoren (Index 11) erneuern', cost: '1.600–2.400 €', ifIgnored: 'Ölverdünnung & Motorschaden', damageCost: '4.000 €+' },
                  { tier: 'orange', km: '120.000–160.000 km / 7–11 J.', action: 'Steuerketten-Satz inkl. Führungen', cost: '750–1.250 €', ifIgnored: 'Bruchstücke verstopfen Ölsieb', damageCost: '3.000 €+' },
                  { tier: 'orange', km: '150.000–195.000 km / 10–13 J.', action: 'Wasserpumpe & Thermostat', cost: '580–880 €', ifIgnored: 'Überhitzung auf der Autobahn', damageCost: '2.000 €+' },
                  { tier: 'red', km: '195.000–240.000+ km / 12–16 J.', action: 'NOx-Speicherkat & Kupplung/ZMS', cost: '1.400–2.200 €', ifIgnored: 'Nicht bestandene AU-Prüfung', damageCost: '2.500 €+' }
                ]
              },
              ru: {
                headline: 'Экономичный базовый E90 — высокие риски форсунок и NOx',
                strengths: ['Скромный расход на трассе и низкий годовой налог.', 'Лёгкий передок дарит живую управляемость.'],
                watchouts: ['Текущие пьезофорсунки дают троение на холодную и убивают катушки.', 'Пластиковые башмаки цепи ломаются при редких заменах масла.'],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и следите первые 30 секунд за ровностью оборотов.',
                  'Спросите чеки на замену форсунок (Index 11), NOx-сенсора и цепи ГРМ.',
                  'Проверьте маслозаливную крышку на наличие жёлтой эмульсии.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло каждые 12 тыс. км и бензин АИ-98', cost: '€180–250', ifIgnored: 'Загрязнение форсунок', damageCost: '€1 200+' },
                  { tier: 'orange', km: '50–90 тыс. км / 3–6 лет', action: 'Катушки, свечи и датчик NOx', cost: '€480–820', ifIgnored: 'Рост расхода и смерть катализатора', damageCost: '€1 600+' },
                  { tier: 'red', km: '90–140 тыс. км / 6–9 лет', action: 'Комплект пьезофорсунок (Index 11)', cost: '€1 600–2 400', ifIgnored: 'Гидроудар или задиры от топлива', damageCost: '€4 000+' },
                  { tier: 'orange', km: '120–160 тыс. км / 7–11 лет', action: 'Замена цепи и направляющих ГРМ', cost: '€750–1 250', ifIgnored: 'Обломки забьют маслоприёмник', damageCost: '€3 000+' },
                  { tier: 'orange', km: '150–195 тыс. км / 10–13 лет', action: 'Водяной насос и термостат', cost: '€580–880', ifIgnored: 'Перегрев на трассе', damageCost: '€2 000+' },
                  { tier: 'red', km: '195–240+ тыс. км / 12–16 лет', action: 'NOx-катализатор и сцепление/ДММ', cost: '€1 400–2 200', ifIgnored: 'Отказ на техосмотре по выхлопу', damageCost: '€2 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Crisp GS6 6-MT', 'ZF 6HP Optional'], de: ['Präzise 6-Gang', 'ZF 6HP optional'], ru: ['Чёткая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.5, badges: { en: ['Watch FRM Module', 'NOx Alerts Common'], de: ['FRM-Modul prüfen', 'NOx-Fehler häufig'], ru: ['Проверь FRM', 'Ошибки NOx'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Quiet Autobahn', 'Firm on Runflats'], de: ['Ruhige Autobahn', 'Straff mit Runflat'], ru: ['Тихая трасса', 'Жёстко на Runflat'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Driver-Focused', 'Physical Controls'], de: ['Fahrerorientiert', 'Echte Tasten'], ru: ['Кокпит водителя', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.2, badges: { en: ['1,400 kg Braked', '75 kg Roof Load'], de: ['1.400 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 400 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 6.8, badges: { en: ['9.1s 0–100 km/h', '210 km/h Vmax'], de: ['9,1s 0–100 km/h', '210 km/h Vmax'], ru: ['9,1с до 100 км/ч', '210 км/ч'] } },
          midRangeTorquePassing: { score: 5.0, badges: { en: ['190 Nm @ 4,250', 'Needs Downshifts'], de: ['190 Nm bei 4.250', 'Braucht Drehzahl'], ru: ['190 Н·м @ 4 250', 'Нужны обороты'] } },
          handlingAgility: { score: 9.0, badges: { en: ['Lightest Nose', '50:50 Balance'], de: ['Leichteste Front', '50:50-Balance'], ru: ['Лёгкий передок', 'Баланс 50:50'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Linear Pedal'], de: ['4× Scheiben · ~35,5m', 'Feines Pedal'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 6.3, badges: { en: ['6.8–7.8 L/100km', '860 km Range'], de: ['6,8–7,8 L/100km', '860 km Reichweite'], ru: ['6,8–7,8 л/100 км', 'Запас 860 км'] } },
          taxInsuranceNorm: { score: 8.2, badges: { en: ['Euro 5 Petrol', 'Low Tax Class'], de: ['Euro-5-Benziner', 'Günstige Steuer'], ru: ['Euro 5 Бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 5.7,
            badges: { en: ['Costly Injectors', 'Low Routine Tax'], de: ['Teure Injektoren', 'Günstige Wartung'], ru: ['Дорогие форсунки', 'Недорогое ТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, ignition coils & brake fluid', de: 'Zündkerzen, Spulen & Bremsflüssigkeit', ru: 'Свечи, катушки и тормозная жидкость' }, cost: '€280–€460' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Valve cover gasket & accessory belt service', de: 'Ventildeckeldichtung & Keilrippenriemen', ru: 'Прокладка клапанной крышки и ремень' }, cost: '€290–€450' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Piezo injector set (4× Index-11) & NOx sensor', de: '4× Piezo-Injektoren (Index 11) & NOx-Sensor', ru: '4 пьезофорсунки (Index 11) и NOx-сенсор' }, cost: '€1,600–€2,400', risk: { en: 'Misfires destroy catalytic converter', de: 'Zündaussetzer zerstören Katalysator', ru: 'Пропуски сжигают катализатор' }, damage: '€2,800–€4,000' },
                { when: { en: '120,000–160,000 km', de: '120.000–160.000 km', ru: '120–160 тыс. км' }, action: { en: 'Timing chain guides & tensioner kit', de: 'Steuerketten-Führungen & Spanner wechseln', ru: 'Замена башмаков и натяжителя цепи ГРМ' }, cost: '€750–€1,250', risk: { en: 'Broken plastic starves oil pump', de: 'Bruchstücke blockieren Ölpumpe', ru: 'Обломки забивают маслоприёмник' }, damage: '€3,000–€4,500' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Steady City Demand', 'Watch History'], de: ['Solide Nachfrage', 'Historie wichtig'], ru: ['Ровный спрос', 'Важна история'] } }
        }
      },
      {
        id: '320i-n46-150',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€6,300',
            specOverrides: { sprint0100: '9.7 s', topSpeed: '215 km/h', realWorldFuel: '8.1–9.1 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.1, badges: { en: ['9.7s 0–100 km/h', '215 km/h Vmax'], de: ['9,7s 0–100 km/h', '215 km/h Vmax'], ru: ['9,7с до 100 км/ч', '215 км/ч'] } },
              efficiencyFuel: { score: 5.0, badges: { en: ['8.1–9.1 L/100km', '730 km Range'], de: ['8,1–9,1 L/100km', '730 km Reichweite'], ru: ['8,1–9,1 л/100 км', 'Запас 730 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i4-port',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'RWD',
        engineBadge: '320i (2.0L N46) • 150 HP',
        engineSubLabel: {
          en: 'N46B20B Port-Injected (03/2005–08/2007) • 6-MT • 200 Nm',
          de: 'N46B20B Saugrohreinspritzer (03/2005–08/2007) • 6-Gang • 200 Nm',
          ru: 'N46B20B Распред. впрыск (03/2005–08/2007) • 6-МКПП • 200 Н·м'
        },
        originalMsrp: { en: '€29,950 New', de: '29.950 € Neu', ru: '€29 950 новый' },
        estUsedPrice: '€5,900',
        perkLabel: { en: 'No Piezo Injectors • No High-Pressure Pump', de: 'Ohne Piezo-Technik • Keine Hochdruckpumpe', ru: 'Без пьезофорсунок • Без ТНВД' },
        remarkablePositives: {
          en: [
            'Port fuel injection avoids expensive piezo injectors',
            'Light nose gives playful, agile steering feedback',
            'Affordable entry price for clean E90 chassis',
            'Low road tax and uncomplicated Euro 4 petrol setup',
            'Intake valves stay clean without direct-injection soot'
          ],
          de: [
            'Saugrohreinspritzung spart teure Piezo-Injektoren',
            'Leichte Front sorgt für agiles, klares Einlenken',
            'Günstiger Einstieg ins begehrte E90-Fahrwerk',
            'Überschaubare Steuer und einfache Euro-4-Technik',
            'Einlassventile bleiben frei von DI-Verkokung'
          ],
          ru: [
            'Распределённый впрыск без дорогих пьезофорсунок',
            'Лёгкий передок радует точным входом в поворот',
            'Доступная цена входа в кузов E90',
            'Скромный налог и простая система Euro 4',
            'Клапаны не зарастают нагаром'
          ]
        },
        notableNegatives: {
          en: [
            'Hardened valve stem seals cause heavy blue smoke/oil use',
            'Valvetronic eccentric shaft sensor can fail abruptly',
            'Timing chain tensioner weakens on early builds',
            'Thirstier 7.5–8.5 L/100km than later N43 engines',
            'Tight rear legroom and optional folding rear seat'
          ],
          de: [
            'Alte Ventilschaftdichtungen verursachen Blaurauch/Ölverbrauch',
            'Valvetronic-Exzenterwellensensor fällt teils abrupt aus',
            'Kettenspanner bei frühen Baujahren unbedingt tauschen',
            'Durstiger (7,5–8,5 L/100km) als spätere N43-Motoren',
            'Knapper Fondplatz und Klappbank nur optional'
          ],
          ru: [
            'Дубеющие маслосъёмные колпачки дают дым и масложор',
            'Датчик эксцентрикового вала Valvetronic нередко сбоит',
            'Натяжитель цепи ранних лет требует замены',
            'Выше расход (7,5–8,5 л/100 км), чем у N43',
            'Тесно сзади, складная спинка только опция'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Port-Injected (N46B20B)', de: '2.0L Reihenvierzylinder Sauger (N46B20)', ru: '2.0L R4 Атмосферный (N46B20B)' },
          forcedInduction: '@na',
          injection: '@port',
          towingBraked: '1,400 kg',
          sprint0100: '9.0 s',
          topSpeed: '220 km/h',
          peakTorque: '200 Nm @ 3,600 rpm',
          passingPunch: { en: 'Smooth · Loves High Revs', de: 'Gleichmäßig · Drehfreudig', ru: 'Ровная · Любит обороты' },
          realWorldFuel: '7.5–8.5 L/100km',
          tankRange: '63 L (~780 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 5.8,
            badges: { en: ['No Piezo Risk', 'Valve Stem Seals'], de: ['Kein Piezo-Risiko', 'Schaftdichtungen'], ru: ['Без пьезофорсунок', 'Колпачки клапанов'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Valvetronic (N46B20B)', de: '2.0L R4 Valvetronic (N46B20B)', ru: '2.0L R4 Valvetronic (N46B20B)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } }
                ],
                note: { en: 'Simpler fueling than N43, but oil leaks and aged valve stem seals define ownership costs.', de: 'Einfachere Einspritzung als N43, aber Ölverlust und Ventilschaftdichtungen prägen die Kosten.', ru: 'Проще N43 по топливной системе, но течи масла и колпачки определяют бюджет.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Port-Injected Pre-LCI 320i — Watch Valve Stem Seals & Oil Leaks',
                strengths: ['No expensive piezo injectors, NOx sensors, or high-pressure fuel pump.', 'Clean port fueling avoids intake carbon buildup.'],
                watchouts: ['Hardened valve stem seals cause puff of blue exhaust smoke after idling.', 'Valvetronic servo motor, eccentric shaft sensor, and vacuum pump leaks are common.'],
                beforeYouBuy: [
                  'Let the warm engine idle 3 minutes, then rev once sharply and check for blue smoke.',
                  'Look underneath the rear of the engine for oil leaks from the vacuum pump and valve cover.',
                  'Check if the updated timing chain tensioner bolt has been fitted.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–4 yrs', action: '12,000 km oil changes & updated chain tensioner', cost: '€170–€260', ifIgnored: 'Cold-start chain slap', damageCost: '€1,100+' },
                  { tier: 'orange', km: '60,000–110,000 km / 4–7 yrs', action: 'Valve cover gasket & rear vacuum pump seals', cost: '€260–€420', ifIgnored: 'Oil dripping onto exhaust manifold', damageCost: '€650+' },
                  { tier: 'red', km: '110,000–160,000 km / 7–11 yrs', action: 'Valve stem seals replacement (blue smoke fix)', cost: '€750–€1,250', ifIgnored: 'Heavy oil burning ruins catalytic converter', damageCost: '€2,000+' },
                  { tier: 'orange', km: '140,000–190,000 km / 9–13 yrs', action: 'Valvetronic eccentric sensor & servo motor', cost: '€480–€820', ifIgnored: 'Limp mode and rough idling', damageCost: '€1,200+' },
                  { tier: 'orange', km: '160,000–210,000 km / 11–15 yrs', action: 'Timing chain & guides kit plus clutch/DMF', cost: '€1,200–€1,750', ifIgnored: 'Jumped timing teeth', damageCost: '€2,800+' },
                  { tier: 'red', km: '210,000–260,000+ km / 14–18 yrs', action: 'Expansion tank, hoses & suspension overhaul', cost: '€650–€1,050', ifIgnored: 'Coolant hose burst overheating', damageCost: '€2,200+' }
                ]
              },
              de: {
                headline: 'Saugrohr-Vor-LCI 320i — Ventilschaftdichtungen & Öllecks prüfen',
                strengths: ['Keine teuren Piezo-Injektoren, kein NOx-Sensor und keine Hochdruckpumpe.', 'Saugrohreinspritzung hält Einlassventile sauber.'],
                watchouts: ['Ausgehärtete Ventilschaftdichtungen führen zu Blaurauch nach dem Leerlauf.', 'Valvetronic-Stellmotor, Sensor und Vakuumpumpe lecken häufig im Alter.'],
                beforeYouBuy: [
                  'Warmgefahrenen Motor 3 Minuten im Leerlauf lassen, dann Gas geben — auf Blaurauch achten.',
                  'Motorrückseite und Ventildeckel auf Ölundichtigkeiten (Vakuumpumpe) prüfen.',
                  'Nachfragen, ob der verbesserte Steuerkettenspanner bereits verbaut wurde.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–4 J.', action: 'Öl alle 12 Tkm & neuer Kettenspanner', cost: '170–260 €', ifIgnored: 'Kettenrasseln beim Kaltstart', damageCost: '1.100 €+' },
                  { tier: 'orange', km: '60.000–110.000 km / 4–7 J.', action: 'Ventildeckeldichtung & Vakuumpumpe abdichten', cost: '260–420 €', ifIgnored: 'Öl tropft auf heißen Krümmer', damageCost: '650 €+' },
                  { tier: 'red', km: '110.000–160.000 km / 7–11 J.', action: 'Ventilschaftdichtungen erneuern', cost: '750–1.250 €', ifIgnored: 'Hoher Ölverbrauch zerstört Kat', damageCost: '2.000 €+' },
                  { tier: 'orange', km: '140.000–190.000 km / 9–13 J.', action: 'Valvetronic-Sensor & Stellmotor', cost: '480–820 €', ifIgnored: 'Notlauf und unrunder Leerlauf', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '160.000–210.000 km / 11–15 J.', action: 'Steuerkette inkl. Führungen & Kupplung', cost: '1.200–1.750 €', ifIgnored: 'Übersprungene Steuerzeiten', damageCost: '2.800 €+' },
                  { tier: 'red', km: '210.000–260.000+ km / 14–18 J.', action: 'Ausgleichsbehälter, Schläuche & Fahrwerk', cost: '650–1.050 €', ifIgnored: 'Schlauchplatzer & Überhitzung', damageCost: '2.200 €+' }
                ]
              },
              ru: {
                headline: 'Простой дорест 320i — проверьте колпачки клапанов и течи масла',
                strengths: ['Нет дорогих пьезофорсунок, NOx-сенсора и ТНВД.', 'Распределённый впрыск не оставляет нагара на клапанах.'],
                watchouts: ['Задубевшие маслосъёмные колпачки дают синий дым после холостого хода.', 'Часто текут вакуумный насос, прокладка крышки и сбоит Valvetronic.'],
                beforeYouBuy: [
                  'Дайте прогретому мотору поработать 3 минуты на холостых, затем резко газните — нет ли синего дыма.',
                  'Осмотрите заднюю часть мотора и клапанную крышку на подтёки масла.',
                  'Уточните, менялся ли натяжитель цепи на обновлённый.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–4 г.', action: 'Масло каждые 12 тыс. км и новый натяжитель', cost: '€170–260', ifIgnored: 'Лязг цепи на холодную', damageCost: '€1 100+' },
                  { tier: 'orange', km: '60–110 тыс. км / 4–7 лет', action: 'Прокладка крышки и уплотнение вакуумного насоса', cost: '€260–420', ifIgnored: 'Масло горит на коллекторе', damageCost: '€650+' },
                  { tier: 'red', km: '110–160 тыс. км / 7–11 лет', action: 'Замена маслосъёмных колпачков клапанов', cost: '€750–1 250', ifIgnored: 'Масложор сжигает катализатор', damageCost: '€2 000+' },
                  { tier: 'orange', km: '140–190 тыс. км / 9–13 лет', action: 'Датчик и сервопривод Valvetronic', cost: '€480–820', ifIgnored: 'Аварийный режим мотора', damageCost: '€1 200+' },
                  { tier: 'orange', km: '160–210 тыс. км / 11–15 лет', action: 'Комплект цепи ГРМ и сцепление/ДММ', cost: '€1 200–1 750', ifIgnored: 'Перескок фаз ГРМ', damageCost: '€2 800+' },
                  { tier: 'red', km: '210–260+ тыс. км / 14–18 лет', action: 'Расширительный бачок, патрубки и подвеска', cost: '€650–1 050', ifIgnored: 'Перегрев от разрыва шланга', damageCost: '€2 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Sturdy 6-MT', 'ZF 6HP Optional'], de: ['Robuste 6-Gang', 'ZF 6HP optional'], ru: ['Крепкая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.4, badges: { en: ['Older CCC iDrive', 'Valvetronic Sensor'], de: ['Älteres CCC-iDrive', 'Valvetronic-Sensor'], ru: ['Ранний CCC iDrive', 'Датчик Valvetronic'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Firm on Runflats', 'Smooth Idle'], de: ['Straff auf Runflat', 'Ruhiger Leerlauf'], ru: ['Жёстко на Runflat', 'Ровный холостой'] } },
          interiorQualityFeatures: { score: 7.3, badges: { en: ['Solid Pre-LCI', 'Physical Controls'], de: ['Solider Vor-LCI', 'Echte Tasten'], ru: ['Крепкий дорест', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.2, badges: { en: ['1,400 kg Braked', '75 kg Roof Load'], de: ['1.400 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 400 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 7.0, badges: { en: ['9.0s 0–100 km/h', '220 km/h Vmax'], de: ['9,0s 0–100 km/h', '220 km/h Vmax'], ru: ['9,0с до 100 км/ч', '220 км/ч'] } },
          midRangeTorquePassing: { score: 5.3, badges: { en: ['200 Nm @ 3,600', 'Smooth Pull'], de: ['200 Nm bei 3.600', 'Ruhiger Zug'], ru: ['200 Н·м @ 3 600', 'Ровная тяга'] } },
          handlingAgility: { score: 9.0, badges: { en: ['Lightest Nose', '50:50 Balance'], de: ['Leichteste Front', '50:50-Balance'], ru: ['Лёгкий передок', 'Баланс 50:50'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Linear Pedal'], de: ['4× Scheiben · ~35,5m', 'Feines Pedal'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 5.6, badges: { en: ['7.5–8.5 L/100km', '780 km Range'], de: ['7,5–8,5 L/100km', '780 km Reichweite'], ru: ['7,5–8,5 л/100 км', 'Запас 780 км'] } },
          taxInsuranceNorm: { score: 7.9, badges: { en: ['Euro 4 Petrol', 'Low Tax Class'], de: ['Euro-4-Benziner', 'Günstige Steuer'], ru: ['Euro 4 Бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 6.6,
            badges: { en: ['DIY-Friendly Seals', 'No Piezo Bills'], de: ['Dichtungen machbar', 'Keine Piezo-Kosten'], ru: ['Простая топливная', 'Течи и колпачки'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, valve cover & vacuum pump gaskets', de: 'Zündkerzen, VDD & Vakuumpumpen-Dichtungen', ru: 'Свечи, прокладка крышки и вакуумного насоса' }, cost: '€280–€460' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Updated chain tensioner bolt & coolant hoses', de: 'Neuer Kettenspanner & Kühlerschläuche', ru: 'Новый натяжитель цепи и шланги ОЖ' }, cost: '€220–€360' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Valve stem seals replacement (blue smoke fix)', de: 'Ventilschaftdichtungen tauschen', ru: 'Замена маслосъёмных колпачков' }, cost: '€750–€1,250', risk: { en: 'Oil burning destroys catalytic converter', de: 'Ölverbrauch ruiniert Katalysator', ru: 'Масложор убивает катализатор' }, damage: '€2,000–€3,000' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'Valvetronic eccentric shaft sensor & servo motor', de: 'Valvetronic-Sensor & Stellmotor', ru: 'Датчик и привод Valvetronic' }, cost: '€480–€820', risk: { en: 'Limp mode and poor drivability', de: 'Notlauf und unrunder Motorlauf', ru: 'Аварийный режим мотора' }, damage: '€1,200+' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Affordable Entry', 'Bottomed Out'], de: ['Günstiger Einstieg', 'Preisboden erreicht'], ru: ['Низкий порог входа', 'Цена стабильна'] } }
        }
      },
      {
        id: '320i-n43-170',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€8,100',
            specOverrides: { sprint0100: '8.9 s', topSpeed: '226 km/h', realWorldFuel: '7.6–8.6 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.7, badges: { en: ['8.9s 0–100 km/h', '226 km/h Vmax'], de: ['8,9s 0–100 km/h', '226 km/h Vmax'], ru: ['8,9с до 100 км/ч', '226 км/ч'] } },
              efficiencyFuel: { score: 5.5, badges: { en: ['7.6–8.6 L/100km', '770 km Range'], de: ['7,6–8,6 L/100km', '770 km Reichweite'], ru: ['7,6–8,6 л/100 км', 'Запас 770 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i4-di',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 170,
        drivetrain: 'RWD',
        engineBadge: '320i (2.0L N43) • 170 HP',
        engineSubLabel: {
          en: 'N43B20O0 Direct-Injection (09/2007–12/2011) • 6-MT • 210 Nm',
          de: 'N43B20O0 Direkteinspritzer (09/2007–12/2011) • 6-Gang • 210 Nm',
          ru: 'N43B20O0 Прямой впрыск (09/2007–12/2011) • 6-МКПП • 210 Н·м'
        },
        originalMsrp: { en: '€31,150 New', de: '31.150 € Neu', ru: '€31 150 новый' },
        estUsedPrice: '€7,600',
        perkLabel: { en: '170 HP Light Nose • 228 km/h Vmax', de: '170 PS leichte Front • 228 km/h Vmax', ru: '170 л.с. лёгкий нос • 228 км/ч' },
        remarkablePositives: {
          en: [
            'Lively 170 HP pull with light 4-cylinder front agility',
            '228 km/h top speed and 7.0–8.0 L/100km economy',
            'Clean Euro 5 petrol access in urban zones',
            'Modest tax and insurance relative to 6-cylinder E90s',
            'Updated LCI styling and reliable CIC iDrive option'
          ],
          de: [
            'Spritzige 170 PS mit leichter, agiler Vorderachse',
            '228 km/h Vmax bei real 7,0–8,0 L/100km',
            'Euro-5-Benziner ohne Fahrverbots-Sorgen',
            'Niedrigere Steuer & Versicherung als Sechszylinder',
            'Beliebter Facelift-Look mit stabilem CIC-iDrive'
          ],
          ru: [
            'Бодрые 170 л.с. с лёгкой и острой передней осью',
            'Максималка 228 км/ч при расходе 7,0–8,0 л/100 км',
            'Чистый бензин Euro 5 для любых городов',
            'Дешевле в налогах и страховке, чем 6 цилиндров',
            'Свежий рестайлинг и надёжный CIC iDrive'
          ]
        },
        notableNegatives: {
          en: [
            'High-pressure piezo injectors cost €1,800+ per set',
            'NOx sensor and catalytic converter fail repeatedly',
            'Timing chain guides crack on overdue oil intervals',
            'Peaky powerband needs revs compared to diesel',
            'Tight rear legroom and optional folding rear seat'
          ],
          de: [
            'Piezo-Injektoren sehr teuer (1.800 €+ pro Satz)',
            'NOx-Sensor und Kat fallen regelmäßig aus',
            'Kettenführungen brechen bei überzogenen Ölwechseln',
            'Braucht Drehzahl gegenüber den Diesel-Alternativen',
            'Knapper Fondplatz und Klappbank nur optional'
          ],
          ru: [
            'Пьезофорсунки крайне дороги (€1 800+ комплект)',
            'Частые отказы датчика NOx и катализатора',
            'Башмаки цепи хрупкие при редкой замене масла',
            'Мотор просит оборотов в сравнении с дизелями',
            'Тесно сзади, складная спинка только опция'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Direct-Injection (N43B20O0)', de: '2.0L Reihenvierzylinder DI (N43B20O0)', ru: '2.0L R4 Прямой впрыск (N43B20O0)' },
          forcedInduction: '@na',
          injection: '@direct',
          towingBraked: '1,400 kg',
          sprint0100: '8.2 s',
          topSpeed: '228 km/h',
          peakTorque: '210 Nm @ 4,250 rpm',
          passingPunch: { en: 'Crisp · Revs Freely to Redline', de: 'Drehfreudig · Mag hohe Drehzahl', ru: 'Живая · Любит высокие обороты' },
          realWorldFuel: '7.0–8.0 L/100km',
          tankRange: '63 L (~840 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 4.9,
            badges: { en: ['Piezo Injector Risk', 'NOx Sensor Issues'], de: ['Piezo-Injektor-Risiko', 'NOx-Sensor anfällig'], ru: ['Риск пьезофорсунок', 'Капризный NOx'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Lean-Burn DI (N43B20O0)', de: '2.0L R4 Schichtlade-DI (N43B20O0)', ru: '2.0L R4 прямой впрыск (N43B20O0)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '125 kW (170 HP)', de: '125 kW (170 PS)', ru: '125 кВт (170 л.с.)' } }
                ],
                note: { en: 'Higher-output N43 shares the exact same lean-burn piezo injector and NOx weaknesses as the 318i.', de: 'Der stärkere N43 teilt exakt dieselben Piezo-Injektor- und NOx-Schwachstellen wie der 318i.', ru: 'Старший N43 имеет те же болезни пьезофорсунок и NOx-системы, что и 318i.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: {
                specs: [
                  { k: 'injectionSystem', v: { en: 'High-Pressure Piezo Direct Injection (200 bar)', de: 'Hochdruck-Piezo-Direkteinspritzung (200 bar)', ru: 'Пьезо-форсунки прямого впрыска (200 бар)' } },
                  { k: 'valveWash', v: { en: '✕ Bypassed (Intake Carbon Risk)', de: '✕ Keine Spülung (Verkokungsrisiko)', ru: '✕ Не омываются (риск нагара)' } }
                ],
                note: { en: 'Only buy examples with documented Index-11 injector replacement and healthy cold start.', de: 'Nur Exemplare mit belegtem Index-11-Injektorwechsel und sauberem Kaltstart kaufen.', ru: 'Покупайте только с подтверждённой заменой форсунок на Index 11.' }
              }
            },
            dossier: {
              en: {
                headline: 'Brisk 170 HP 4-Cylinder — Budget Strictly for Injectors & NOx',
                strengths: ['Noticeably brisker than the 318i while keeping light front-end balance.', 'Respectable fuel economy for a naturally aspirated 170 HP sedan.'],
                watchouts: ['Index-11 piezo injector failures and NOx sensor replacement dominate ownership costs.', 'Brittle plastic chain guides require timely 12,000 km oil changes.'],
                beforeYouBuy: [
                  'Cold-start the engine after sitting overnight and confirm smooth idle without shaking.',
                  'Request written proof of Index-11 injectors, NOx sensor, and ignition coils.',
                  'Check engine bay for leaking valve cover gasket or weeping oil filter housing.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '12,000 km oil changes & premium petrol', cost: '€180–€250', ifIgnored: 'Injector soot & guide wear', damageCost: '€1,200+' },
                  { tier: 'orange', km: '50,000–90,000 km / 3–6 yrs', action: 'Ignition coils, plugs & NOx sensor', cost: '€480–€820', ifIgnored: 'Misfires damage catalyst', damageCost: '€1,600+' },
                  { tier: 'red', km: '90,000–140,000 km / 6–9 yrs', action: 'Piezo injector set (Index-11)', cost: '€1,600–€2,400', ifIgnored: 'Fuel washes cylinder walls', damageCost: '€4,000+' },
                  { tier: 'orange', km: '120,000–160,000 km / 7–11 yrs', action: 'Timing chain guides & tensioner kit', cost: '€750–€1,250', ifIgnored: 'Plastic debris clogs oil pickup', damageCost: '€3,000+' },
                  { tier: 'orange', km: '150,000–195,000 km / 10–13 yrs', action: 'Electric water pump & thermostat', cost: '€580–€880', ifIgnored: 'Overheating stops vehicle', damageCost: '€2,000+' },
                  { tier: 'red', km: '195,000–240,000+ km / 12–16 yrs', action: 'NOx catalyst & manual clutch/DMF', cost: '€1,400–€2,200', ifIgnored: 'Emissions failure at MOT', damageCost: '€2,500+' }
                ]
              },
              de: {
                headline: 'Spritziger 170-PS-Vierzylinder — Rücklagen für Injektoren & NOx nötig',
                strengths: ['Merklich munterer als der 318i bei ebenso agiler Vorderachse.', 'Für 170 Saug-PS angenehm niedriger Praxisverbrauch.'],
                watchouts: ['Piezo-Injektoren und NOx-Sensor bestimmen das Hauptkostenrisiko.', 'Kunststoff-Kettenführungen brauchen kurze 12.000-km-Ölwechsel.'],
                beforeYouBuy: [
                  'Absolut kalten Motor starten und auf ruhigen Leerlauf ohne Schütteln achten.',
                  'Belege für Index-11-Injektoren, NOx-Sensor und Zündspulen kontrollieren.',
                  'Ventildeckeldichtung und Ölfiltergehäuse auf Ölschwitzen prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: 'Öl alle 12 Tkm & hochwertiger Sprit', cost: '180–250 €', ifIgnored: 'Schnellerer Injektor-Verschleiß', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '50.000–90.000 km / 3–6 J.', action: 'Spulen, Kerzen & NOx-Sensor', cost: '480–820 €', ifIgnored: 'Kat-Schaden durch Aussetzer', damageCost: '1.600 €+' },
                  { tier: 'red', km: '90.000–140.000 km / 6–9 J.', action: 'Piezo-Injektoren (Index 11)', cost: '1.600–2.400 €', ifIgnored: 'Ölverdünnung & Motorschaden', damageCost: '4.000 €+' },
                  { tier: 'orange', km: '120.000–160.000 km / 7–11 J.', action: 'Steuerketten-Führungen & Spanner', cost: '750–1.250 €', ifIgnored: 'Ölpumpe durch Plastik verstopft', damageCost: '3.000 €+' },
                  { tier: 'orange', km: '150.000–195.000 km / 10–13 J.', action: 'Wasserpumpe & Thermostat', cost: '580–880 €', ifIgnored: 'Überhitzung', damageCost: '2.000 €+' },
                  { tier: 'red', km: '195.000–240.000+ km / 12–16 J.', action: 'NOx-Kat & Kupplung/ZMS', cost: '1.400–2.200 €', ifIgnored: 'AU-Prüfung nicht bestanden', damageCost: '2.500 €+' }
                ]
              },
              ru: {
                headline: 'Живой 170-сильный 4-цилиндровик — заложите бюджет на форсунки',
                strengths: ['Заметно бодрее 318i при столь же лёгком передке.', 'Разумный расход топлива для 170 атмосферных сил.'],
                watchouts: ['Пьезофорсунки и NOx-сенсор — главная статья возможных расходов.', 'Башмаки цепи любят замену масла раз в 12 тыс. км.'],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и убедитесь в ровном холостом ходе.',
                  'Запросите чеки на форсунки Index 11, NOx-сенсор и катушки.',
                  'Осмотрите клапанную крышку и стакан масляного фильтра на течи.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло каждые 12 тыс. км и АИ-98', cost: '€180–250', ifIgnored: 'Загрязнение форсунок', damageCost: '€1 200+' },
                  { tier: 'orange', km: '50–90 тыс. км / 3–6 лет', action: 'Катушки, свечи и NOx-сенсор', cost: '€480–820', ifIgnored: 'Гибель катализатора', damageCost: '€1 600+' },
                  { tier: 'red', km: '90–140 тыс. км / 6–9 лет', action: 'Комплект пьезофорсунок Index 11', cost: '€1 600–2 400', ifIgnored: 'Смыв масляной плёнки в цилиндрах', damageCost: '€4 000+' },
                  { tier: 'orange', km: '120–160 тыс. км / 7–11 лет', action: 'Цепь и пластиковые направляющие', cost: '€750–1 250', ifIgnored: 'Забит маслоприёмник', damageCost: '€3 000+' },
                  { tier: 'orange', km: '150–195 тыс. км / 10–13 лет', action: 'Водяной насос и термостат', cost: '€580–880', ifIgnored: 'Перегрев двигателя', damageCost: '€2 000+' },
                  { tier: 'red', km: '195–240+ тыс. км / 12–16 лет', action: 'NOx-катализатор и сцепление/ДММ', cost: '€1 400–2 200', ifIgnored: 'Провал техосмотра', damageCost: '€2 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Crisp GS6 6-MT', 'ZF 6HP Optional'], de: ['Präzise 6-Gang', 'ZF 6HP optional'], ru: ['Чёткая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.5, badges: { en: ['Watch FRM Module', 'NOx Alerts Common'], de: ['FRM-Modul prüfen', 'NOx-Fehler häufig'], ru: ['Проверь FRM', 'Ошибки NOx'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Quiet Autobahn', 'Firm on Runflats'], de: ['Ruhige Autobahn', 'Straff mit Runflat'], ru: ['Тихая трасса', 'Жёстко на Runflat'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Driver-Focused', 'Physical Controls'], de: ['Fahrerorientiert', 'Echte Tasten'], ru: ['Кокпит водителя', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.2, badges: { en: ['1,400 kg Braked', '75 kg Roof Load'], de: ['1.400 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 400 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 7.6, badges: { en: ['8.2s 0–100 km/h', '228 km/h Vmax'], de: ['8,2s 0–100 km/h', '228 km/h Vmax'], ru: ['8,2с до 100 км/ч', '228 км/ч'] } },
          midRangeTorquePassing: { score: 5.3, badges: { en: ['210 Nm @ 4,250', 'Needs Revs'], de: ['210 Nm bei 4.250', 'Drehzahl nötig'], ru: ['210 Н·м @ 4 250', 'Любит обороты'] } },
          handlingAgility: { score: 9.0, badges: { en: ['Lightest Nose', '50:50 Balance'], de: ['Leichteste Front', '50:50-Balance'], ru: ['Лёгкий передок', 'Баланс 50:50'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Linear Pedal'], de: ['4× Scheiben · ~35,5m', 'Feines Pedal'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 6.1, badges: { en: ['7.0–8.0 L/100km', '840 km Range'], de: ['7,0–8,0 L/100km', '840 km Reichweite'], ru: ['7,0–8,0 л/100 км', 'Запас 840 км'] } },
          taxInsuranceNorm: { score: 8.0, badges: { en: ['Euro 5 Petrol', 'Modest Tax Class'], de: ['Euro-5-Benziner', 'Günstige Steuer'], ru: ['Euro 5 Бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 5.7,
            badges: { en: ['Costly Injectors', 'Low Routine Tax'], de: ['Teure Injektoren', 'Günstige Wartung'], ru: ['Дорогие форсунки', 'Недорогое ТО'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, coils & brake fluid', de: 'Zündkerzen, Spulen & Bremsflüssigkeit', ru: 'Свечи, катушки и тормозная жидкость' }, cost: '€280–€460' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Valve cover gasket & belt service', de: 'Ventildeckeldichtung & Riemen', ru: 'Прокладка крышки и ремень' }, cost: '€290–€450' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Piezo injector set (Index-11) & NOx sensor', de: 'Piezo-Injektoren (Index 11) & NOx-Sensor', ru: 'Форсунки Index 11 и NOx-сенсор' }, cost: '€1,600–€2,400', risk: { en: 'Misfires destroy catalytic converter', de: 'Aussetzer zerstören Kat', ru: 'Пропуски сжигают катализатор' }, damage: '€2,800–€4,000' },
                { when: { en: '120,000–160,000 km', de: '120.000–160.000 km', ru: '120–160 тыс. км' }, action: { en: 'Timing chain guides & tensioner', de: 'Steuerketten-Führungen & Spanner', ru: 'Башмаки и натяжитель цепи ГРМ' }, cost: '€750–€1,250', risk: { en: 'Plastic clogs oil pickup', de: 'Plastik verstopft Ölpumpe', ru: 'Обломки забивают маслоприёмник' }, damage: '€3,000–€4,500' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Steady Demand', 'Nice LCI Looks'], de: ['Stabile Nachfrage', 'Beliebtes LCI'], ru: ['Ровный спрос', 'Хороший рест'] } }
        }
      },
      {
        id: '325i-n52-218',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€9,300',
            specOverrides: { sprint0100: '7.7 s', topSpeed: '242 km/h', realWorldFuel: '9.4–10.4 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.9, badges: { en: ['7.7s 0–100 km/h', '242 km/h Vmax'], de: ['7,7s 0–100 km/h', '242 km/h Vmax'], ru: ['7,7с до 100 км/ч', '242 км/ч'] } },
              efficiencyFuel: { score: 3.7, badges: { en: ['9.4–10.4 L/100km', '640 km Range'], de: ['9,4–10,4 L/100km', '640 km Reichweite'], ru: ['9,4–10,4 л/100 км', 'Запас 640 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i6-na',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 218,
        drivetrain: 'RWD',
        engineBadge: '325i (2.5L N52) • 218 HP',
        engineSubLabel: {
          en: 'N52B25 Port-Injected I6 (03/2005–08/2007) • 6-MT • 250 Nm',
          de: 'N52B25 Saugrohr-R6 (03/2005–08/2007) • 6-Gang • 250 Nm',
          ru: 'N52B25 Атмосф. R6 (03/2005–08/2007) • 6-МКПП • 250 Н·м'
        },
        originalMsrp: { en: '€34,600 New', de: '34.600 € Neu', ru: '€34 600 новый' },
        estUsedPrice: '€8,900',
        perkLabel: { en: 'Silky 2.5L Straight-Six • Zero Piezo Injectors', de: 'Seidiger 2,5L-R6 • Ohne Piezo-Injektoren', ru: 'Бархатный 2.5L R6 • Без пьезофорсунок' },
        remarkablePositives: {
          en: [
            'Silky naturally aspirated 2.5L BMW straight-six',
            'Port fuel injection avoids piezo injector headaches',
            'Strong 7.0s 0–100 km/h sprint and 245 km/h top speed',
            '50:50 chassis balance and classic hydraulic steering',
            'Strong collector appeal and rising resale floor'
          ],
          de: [
            'Seidiger 2,5L-BMW-Reihensechszylinder ohne Turbo',
            'Saugrohreinspritzung spart Piezo-Injektor-Sorgen',
            'Starke 7,0 s auf 100 km/h und 245 km/h Vmax',
            '50:50-Balance und direkte hydraulische Lenkung',
            'Hohe Liebhaber-Nachfrage mit starkem Werterhalt'
          ],
          ru: [
            'Бархатная атмосферная рядная шестёрка 2.5L BMW',
            'Распределённый впрыск без проблем пьезофорсунок',
            'Бодрые 7,0 с до 100 км/ч и 245 км/ч',
            'Эталонная развесовка 50:50 и гидроусилитель',
            'Высокий спрос энтузиастов и крепкий остаток цены'
          ]
        },
        notableNegatives: {
          en: [
            'Early N52B25 piston rings often burn oil',
            'Electric water pump fails abruptly (~€550–€850)',
            'Thirsty 8.8–9.8 L/100km everyday petrol consumption',
            'Oil filter housing and valve cover gaskets weep',
            'Tight rear legroom and optional folding rear seat'
          ],
          de: [
            'Frühe N52B25-Kolbenringe neigen zu Ölverbrauch',
            'Elektrische Wasserpumpe fällt plötzlich aus',
            'Durstige 8,8–9,8 L/100km im Alltag',
            'Ölfiltergehäuse- & Ventildeckeldichtung schwitzen',
            'Knapper Fondplatz und Klappbank nur optional'
          ],
          ru: [
            'Ранние поршневые кольца N52B25 любят масло',
            'Электропомпа способна отказать без предупреждения',
            'Высокий расход 8,8–9,8 л/100 км в реальности',
            'Текут стакан фильтра и клапанная крышка',
            'Тесно сзади, складная спинка только опция'
          ]
        },
        specOverrides: {
          engineName: { en: '2.5L I6 Port-Injected (N52B25)', de: '2.5L Reihensechszylinder Sauger (N52B25)', ru: '2.5L R6 Атмосферный (N52B25)' },
          forcedInduction: '@na',
          injection: '@port',
          towingBraked: '1,600 kg',
          sprint0100: '7.0 s',
          topSpeed: '245 km/h',
          peakTorque: '250 Nm @ 2,750 rpm',
          passingPunch: { en: 'Linear · Classic 7,000 rpm Pull', de: 'Linear · Dreht bis 7.000/min', ru: 'Линейная · Крутится до 7 000' },
          realWorldFuel: '8.8–9.8 L/100km',
          tankRange: '63 L (~670 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['No Piezo Risk', 'Check Oil Use'], de: ['Kein Piezo-Risiko', 'Ölverbrauch prüfen'], ru: ['Без пьезофорсунок', 'Проверь расход масла'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.5L Inline-6 Magnesium/Alu (N52B25)', de: '2.5L R6 Magnesium/Alu (N52B25)', ru: '2.5L R6 магний/алюминий (N52B25)' } },
                  { k: 'displacement', v: '2,497 cc' },
                  { k: 'output', v: { en: '160 kW (218 HP)', de: '160 kW (218 PS)', ru: '160 кВт (218 л.с.)' } }
                ],
                note: { en: 'Avoids all N53 direct-injection trouble, though 2.5L rings can consume 0.5–1.0 L of oil per 2,000 km.', de: 'Frei von allen N53-Problemen, aber die 2,5L-Kolbenringe verbrauchen teils spürbar Öl.', ru: 'Нет болезней прямого впрыска N53, но кольца 2.5L иногда расходуют масло.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Smooth Port-Injected Straight-Six — Check Oil Consumption & Water Pump',
                strengths: ['Bulletproof core timing chain and zero piezo injector or HPFP headaches.', 'Iconic linear BMW straight-six soundtrack up to 7,000 rpm.'],
                watchouts: ['Pre-2006 N52B25 oil-control rings can burn oil if serviced on long 30,000 km intervals.', 'Electric water pump typically fails between 110,000–150,000 km without warning.'],
                beforeYouBuy: [
                  'Ask the owner honestly how much oil they top up every 5,000 km.',
                  'Check invoices for electric water pump, thermostat, and oil filter housing gasket.',
                  'Listen cold for hydraulic lifter ticking (common on short-trip N52s; clears when warm).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–4 yrs', action: '10–12k km oil changes & coolant check', cost: '€200–€280', ifIgnored: 'Ring carbon buildup & oil burning', damageCost: '€1,500+' },
                  { tier: 'orange', km: '60,000–110,000 km / 4–7 yrs', action: 'Oil filter housing & valve cover gaskets', cost: '€380–€650', ifIgnored: 'Oil weakens serpentine belt', damageCost: '€1,400+' },
                  { tier: 'red', km: '110,000–150,000 km / 7–10 yrs', action: 'Electric water pump & thermostat (preventive)', cost: '€580–€880', ifIgnored: 'Sudden roadside overheating', damageCost: '€2,500+' },
                  { tier: 'orange', km: '140,000–185,000 km / 9–13 yrs', action: 'DISA intake flaps & crankcase vent hose', cost: '€350–€620', ifIgnored: 'Loose flap pin enters cylinder', damageCost: '€2,800+' },
                  { tier: 'orange', km: '170,000–220,000 km / 11–15 yrs', action: 'Clutch/DMF & rear oil pan gasket', cost: '€950–€1,450', ifIgnored: 'Driveline vibration & oil leaks', damageCost: '€1,900+' },
                  { tier: 'red', km: '220,000–270,000+ km / 14–18 yrs', action: 'Valve stem seals / ring service if burning oil', cost: '€1,100–€2,000', ifIgnored: 'Catalyst damage & MOT fail', damageCost: '€2,800+' }
                ]
              },
              de: {
                headline: 'Seidiger Saugrohr-Sechszylinder — Ölverbrauch & Wasserpumpe prüfen',
                strengths: ['Langlebige Steuerkette, keine Piezo-Injektoren und keine Hochdruckpumpe.', 'Echter BMW-Reihensechszylinder-Klang bis 7.000/min.'],
                watchouts: ['Frühe 2,5L-Kolbenringe neigen bei langen Ölintervallen zu erhöhtem Ölverbrauch.', 'Elektrische Wasserpumpe fällt meist zwischen 110–150 Tkm plötzlich aus.'],
                beforeYouBuy: [
                  'Ehrlich nachfragen, wie viel Öl auf 5.000 km nachgefüllt wird.',
                  'Rechnungen für elektrische Wasserpumpe, Thermostat und Ölfiltergehäuse prüfen.',
                  'Kaltstart auf kurzes Hydrostößel-Tickern achten (verschwindet meist beim Warmfahren).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–4 J.', action: 'Ölwechsel alle 10–12 Tkm', cost: '200–280 €', ifIgnored: 'Verkokung der Ölabstreifringe', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '60.000–110.000 km / 4–7 J.', action: 'Ölfiltergehäuse & Ventildeckeldichtung', cost: '380–650 €', ifIgnored: 'Öl zerstört Keilrippenriemen', damageCost: '1.400 €+' },
                  { tier: 'red', km: '110.000–150.000 km / 7–10 J.', action: 'Elektrische Wasserpumpe & Thermostat', cost: '580–880 €', ifIgnored: 'Plötzliche Überhitzung', damageCost: '2.500 €+' },
                  { tier: 'orange', km: '140.000–185.000 km / 9–13 J.', action: 'DISA-Klappen & Kurbelgehäuseentlüftung', cost: '350–620 €', ifIgnored: 'Lose Klappe fällt in Ansaugung', damageCost: '2.800 €+' },
                  { tier: 'orange', km: '170.000–220.000 km / 11–15 J.', action: 'Kupplung/ZMS & Ölwannendichtung', cost: '950–1.450 €', ifIgnored: 'Ruckeln & starker Ölverlust', damageCost: '1.900 €+' },
                  { tier: 'red', km: '220.000–270.000+ km / 14–18 J.', action: 'Ventilschaftdichtungen bei Ölverbrauch', cost: '1.100–2.000 €', ifIgnored: 'Kat-Schaden & AU-Mangel', damageCost: '2.800 €+' }
                ]
              },
              ru: {
                headline: 'Бархатный атмосферный R6 — проверьте расход масла и помпу',
                strengths: ['Крепкая цепь ГРМ, нет пьезофорсунок и капризного ТНВД.', 'Настоящее пение рядной шестёрки BMW до 7 000 об/мин.'],
                watchouts: ['Кольца ранних N52B25 нередко поджирают масло при длинных интервалах ТО.', 'Электропомпа обычно отказывает на 110–150 тыс. км без предупреждения.'],
                beforeYouBuy: [
                  'Честно спросите владельца о доливе масла на 5 000 км.',
                  'Проверьте чеки на замену электропомпы, термостата и прокладки стакана фильтра.',
                  'На холодную допустимо лёгкое цоканье гидрокомпенсаторов (проходит с прогревом).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–4 г.', action: 'Масло каждые 10–12 тыс. км', cost: '€200–280', ifIgnored: 'Коксование колец и масложор', damageCost: '€1 500+' },
                  { tier: 'orange', km: '60–110 тыс. км / 4–7 лет', action: 'Прокладки стакана фильтра и клапанной крышки', cost: '€380–650', ifIgnored: 'Масло разъедает приводной ремень', damageCost: '€1 400+' },
                  { tier: 'red', km: '110–150 тыс. км / 7–10 лет', action: 'Электропомпа и термостат (превентивно)', cost: '€580–880', ifIgnored: 'Внезапный перегрев', damageCost: '€2 500+' },
                  { tier: 'orange', km: '140–185 тыс. км / 9–13 лет', action: 'Заслонки DISA и трубки КВКГ', cost: '€350–620', ifIgnored: 'Ось заслонки улетает в цилиндр', damageCost: '€2 800+' },
                  { tier: 'orange', km: '170–220 тыс. км / 11–15 лет', action: 'Сцепление/ДММ и прокладка поддона', cost: '€950–1 450', ifIgnored: 'Вибрации и течи масла', damageCost: '€1 900+' },
                  { tier: 'red', km: '220–270+ тыс. км / 14–18 лет', action: 'Колпачки/кольца при сильном масложоре', cost: '€1 100–2 000', ifIgnored: 'Смерть катализатора', damageCost: '€2 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Crisp GS6 6-MT', 'ZF 6HP Optional'], de: ['Präzise 6-Gang', 'ZF 6HP optional'], ru: ['Чёткая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.5, badges: { en: ['Older CCC iDrive', 'Water Pump Module'], de: ['Älteres CCC-iDrive', 'E-Wasserpumpe'], ru: ['Ранний CCC iDrive', 'Электропомпа'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['Silky I6 Note', 'Smooth Autobahn'], de: ['Seidiger R6-Klang', 'Ruhige Autobahn'], ru: ['Пение R6', 'Тихая трасса'] } },
          interiorQualityFeatures: { score: 7.3, badges: { en: ['Solid Pre-LCI', 'Physical Controls'], de: ['Solider Vor-LCI', 'Echte Tasten'], ru: ['Крепкий дорест', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.7, badges: { en: ['1,600 kg Braked', '75 kg Roof Load'], de: ['1.600 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 600 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 8.6, badges: { en: ['7.0s 0–100 km/h', '245 km/h Vmax'], de: ['7,0s 0–100 km/h', '245 km/h Vmax'], ru: ['7,0с до 100 км/ч', '245 км/ч'] } },
          midRangeTorquePassing: { score: 6.4, badges: { en: ['250 Nm @ 2,750', 'Linear 7k Pull'], de: ['250 Nm bei 2.750', 'Linear bis 7k'], ru: ['250 Н·м @ 2 750', 'Ровно до 7 000'] } },
          handlingAgility: { score: 8.9, badges: { en: ['50:50 Balance', 'Hydraulic Steering'], de: ['50:50-Balance', 'Hydraulik-Lenkung'], ru: ['Баланс 50:50', 'Гидроусилитель'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Strong Modulation'], de: ['4× Scheiben · ~35,5m', 'Sauberes Pedal'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 4.3, badges: { en: ['8.8–9.8 L/100km', '670 km Range'], de: ['8,8–9,8 L/100km', '670 km Reichweite'], ru: ['8,8–9,8 л/100 км', 'Запас 670 км'] } },
          taxInsuranceNorm: { score: 6.4, badges: { en: ['Euro 4 · 2.5L I6', 'Mod–High Ins.'], de: ['Euro 4 · 2,5L R6', 'Versicherung höher'], ru: ['Euro 4 · 2.5L R6', 'Налог выше'] } },
          maintenanceRepairCosts: {
            score: 7.3,
            badges: { en: ['No Piezo Bills', 'Watch Oil & Pump'], de: ['Keine Piezo-Kosten', 'Öl & Pumpe beachten'], ru: ['Нет пьезофорсунок', 'Помпа и масло'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, ignition coils & brake fluid', de: 'Zündkerzen, Spulen & Bremsflüssigkeit', ru: 'Свечи, катушки и тормозная жидкость' }, cost: '€320–€520' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 тыс. км / 6 лет' }, action: { en: 'Oil filter housing & valve cover gaskets', de: 'Ölfiltergehäuse- & Ventildeckeldichtung', ru: 'Прокладки стакана фильтра и крышки' }, cost: '€380–€650' }
              ],
              critical: [
                { when: { en: '110,000–150,000 km', de: '110.000–150.000 km', ru: '110–150 тыс. км' }, action: { en: 'Electric water pump & thermostat', de: 'Elektrische Wasserpumpe & Thermostat', ru: 'Электропомпа и термостат' }, cost: '€580–€880', risk: { en: 'Sudden overheating warps head', de: 'Überhitzung verzieht Zylinderkopf', ru: 'Перегрев ведёт ГБЦ' }, damage: '€2,500–€3,800' },
                { when: { en: '140,000–185,000 km', de: '140.000–185.000 km', ru: '140–185 тыс. км' }, action: { en: 'DISA intake manifold flaps check/replace', de: 'DISA-Klappen prüfen/ersetzen', ru: 'Ревизия или замена заслонок DISA' }, cost: '€350–€620', risk: { en: 'Metal pin ingested into engine', de: 'Bolzen fällt in Brennraum', ru: 'Ось попадает в цилиндр' }, damage: '€2,800–€4,500' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Beloved I6 Classic', 'Rising Floor'], de: ['Gesuchter R6-Sauger', 'Wertstabil'], ru: ['Любимый R6', 'Растёт спрос'] } }
        }
      },
      {
        id: '325i-n53-218',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€10,900',
            specOverrides: { sprint0100: '7.0 s', topSpeed: '247 km/h', realWorldFuel: '8.3–9.3 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.5, badges: { en: ['7.0s 0–100 km/h', '247 km/h Vmax'], de: ['7,0s 0–100 km/h', '247 km/h Vmax'], ru: ['7,0с до 100 км/ч', '247 км/ч'] } },
              efficiencyFuel: { score: 4.8, badges: { en: ['8.3–9.3 L/100km', '710 km Range'], de: ['8,3–9,3 L/100km', '710 km Reichweite'], ru: ['8,3–9,3 л/100 км', 'Запас 710 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i6-di',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 218,
        drivetrain: 'RWD',
        engineBadge: '325i (3.0L N53) • 218 HP',
        engineSubLabel: {
          en: 'N53B30U0 Direct-Inj. I6 (09/2007–12/2011) • 6-MT • 270 Nm',
          de: 'N53B30U0 DI-R6 (09/2007–12/2011) • 6-Gang • 270 Nm',
          ru: 'N53B30U0 Прямой R6 (09/2007–12/2011) • 6-МКПП • 270 Н·м'
        },
        originalMsrp: { en: '€36,750 New', de: '36.750 € Neu', ru: '€36 750 новый' },
        estUsedPrice: '€10,400',
        perkLabel: { en: 'Detuned 3.0L I6 • Frugal 7.8–8.8 L/100km', de: 'Gedrosselter 3,0L-R6 • Nur 7,8–8,8 L', ru: 'Дефорсир. 3.0L R6 • 7,8–8,8 л' },
        remarkablePositives: {
          en: [
            'Detuned 3.0L straight-six offers rich 270 Nm torque',
            'Impressive 7.8–8.8 L/100km for a 218 HP 3.0L I6',
            '6.7s 0–100 km/h and unrestricted 250 km/h cruising',
            'Zero N52B25 piston-ring oil consumption issue',
            'Facelift LCI styling and cleaner Euro 5 emissions'
          ],
          de: [
            'Gedrosselter 3,0L-R6 mit satten 270 Nm Drehmoment',
            'Sparsame 7,8–8,8 L/100km für einen 3,0L-Sauger',
            '6,7 s auf 100 km/h und volle 250 km/h Vmax',
            'Kein N52B25-Kolbenring-Ölverbrauch mehr',
            'Modernes LCI-Design mit sauberem Euro 5'
          ],
          ru: [
            'Дефорсированный 3.0L R6 с отличной тягой 270 Н·м',
            'Экономичные 7,8–8,8 л/100 км для 3.0L атмосферника',
            '6,7 с до 100 км/ч и полные 250 км/ч',
            'Нет масложора колец раннего N52B25',
            'Свежий рестайлинг LCI и норма Euro 5'
          ]
        },
        notableNegatives: {
          en: [
            'Six piezo injectors cost €2,400–€3,400 per full set',
            'High-pressure fuel pump and NOx sensor fail regularly',
            'Higher 3.0L annual road tax than the older 2.5L',
            'Electric water pump fails suddenly near 120–150k km',
            'Tight rear legroom and optional folding rear seat'
          ],
          de: [
            'Sechs Piezo-Injektoren kosten 2.400–3.400 € im Satz',
            'Hochdruckpumpe und NOx-Sensor fallen oft aus',
            'Höhere 3,0L-Kfz-Steuer als beim früheren 2,5L',
            'Elektrische Wasserpumpe stirbt um 120–150 Tkm',
            'Knapper Fondplatz und Klappbank nur optional'
          ],
          ru: [
            'Шесть пьезофорсунок стоят €2 400–3 400 комплектом',
            'ТНВД и NOx-сенсор регулярно требуют замены',
            'Выше налог за 3.0L по сравнению с 2.5L',
            'Электропомпа отказывает к 120–150 тыс. км',
            'Тесно сзади, складная спинка только опция'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L I6 Direct-Injection (N53B30U0)', de: '3.0L Reihensechszylinder DI (N53B30U0)', ru: '3.0L R6 Прямой впрыск (N53B30U0)' },
          forcedInduction: '@na',
          injection: '@direct',
          towingBraked: '1,600 kg',
          sprint0100: '6.7 s',
          topSpeed: '250 km/h',
          peakTorque: '270 Nm @ 2,400 rpm',
          passingPunch: { en: 'Effortless · Fat 3.0L Mid-Range', de: 'Souverän · Kraftvoller 3,0L', ru: 'Уверенная · Тяговитый 3.0L' },
          realWorldFuel: '7.8–8.8 L/100km',
          tankRange: '63 L (~750 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 5.5,
            badges: { en: ['6× Piezo Risk', 'Strong Core Block'], de: ['6× Piezo-Risiko', 'Robuster Grundblock'], ru: ['Риск 6 форсунок', 'Крепкий блок'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Lean-Burn DI (N53B30U0)', de: '3.0L R6 Schichtlade-DI (N53B30U0)', ru: '3.0L R6 прямой впрыск (N53B30U0)' } },
                  { k: 'displacement', v: '2,996 cc' },
                  { k: 'output', v: { en: '160 kW (218 HP)', de: '160 kW (218 PS)', ru: '160 кВт (218 л.с.)' } }
                ],
                note: { en: 'Robust 3.0L mechanicals overshadowed only by expensive lean-burn piezo fuel hardware.', de: 'Robuster 3,0L-Grundmotor, überschattet allein von teuren Piezo-Injektoren und NOx-Sensorik.', ru: 'Крепкое «железо» 3.0L, но дорогая топливная аппаратура пьезофорсунок требует резерва.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: {
                specs: [
                  { k: 'injectionSystem', v: { en: 'High-Pressure Piezo Direct Injection (200 bar)', de: 'Hochdruck-Piezo-Direkteinspritzung (200 bar)', ru: 'Пьезо-форсунки прямого впрыска (200 бар)' } },
                  { k: 'valveWash', v: { en: '✕ Bypassed (Intake Carbon Risk)', de: '✕ Keine Spülung (Verkokungsrisiko)', ru: '✕ Не омываются (риск нагара)' } }
                ],
                note: { en: 'Check all 6 injectors carry updated Index-11 markings before committing.', de: 'Vor dem Kauf prüfen, ob alle 6 Injektoren den aktuellen Index 11 tragen.', ru: 'Проверьте, чтобы все 6 форсунок были обновлённой ревизии Index 11.' }
              }
            },
            dossier: {
              en: {
                headline: 'Frugal 3.0L Straight-Six — High Piezo Injector & HPFP Exposure',
                strengths: ['Huge 3.0L displacement stays relaxed and notably more economical than the older N52.', 'Zero oil-burning piston ring complaints.'],
                watchouts: ['Six piezo injectors plus high-pressure pump and NOx sensor can quickly exceed €3,000.', 'Electric water pump fails unexpectedly around 120–150k km.'],
                beforeYouBuy: [
                  'Cold-start after sitting overnight and confirm immediate smooth 6-cylinder idle.',
                  'Request receipts proving Index-11 injectors, HPFP, and NOx sensor replacement.',
                  'Inspect oil filter housing gasket for weeping onto the drive belt.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12,000 km oil changes & clean petrol', cost: '€210–€290', ifIgnored: 'Accelerated injector deposits', damageCost: '€1,500+' },
                  { tier: 'orange', km: '60,000–110,000 km / 4–7 yrs', action: 'Spark plugs, coils & NOx sensor', cost: '€520–€880', ifIgnored: 'Catalyst damage & rough running', damageCost: '€1,900+' },
                  { tier: 'red', km: '100,000–150,000 km / 6–10 yrs', action: '6× Piezo injectors (Index-11) & HPFP', cost: '€2,400–€3,600', ifIgnored: 'Cylinder wash / engine damage', damageCost: '€4,500+' },
                  { tier: 'red', km: '120,000–155,000 km / 7–11 yrs', action: 'Electric water pump & thermostat', cost: '€580–€880', ifIgnored: 'Sudden overheating', damageCost: '€2,500+' },
                  { tier: 'orange', km: '150,000–200,000 km / 10–14 yrs', action: 'Valve cover & oil filter housing gaskets', cost: '€480–€780', ifIgnored: 'Oil weakens serpentine belt', damageCost: '€1,500+' },
                  { tier: 'orange', km: '200,000–250,000+ km / 12–16 yrs', action: 'NOx catalyst & manual clutch/DMF', cost: '€1,400–€2,200', ifIgnored: 'Emissions failure at inspection', damageCost: '€2,600+' }
                ]
              },
              de: {
                headline: 'Sparsamer 3,0L-Sechszylinder — Hohes Injektor- & HD-Pumpen-Risiko',
                strengths: ['Souveräner 3,0L-Hubraum mit deutlich niedrigerem Verbrauch als der N52.', 'Keine Ölverbrauchs-Probleme durch Kolbenringe.'],
                watchouts: ['Sechs Piezo-Injektoren, Hochdruckpumpe und NOx-Sensor kosten schnell über 3.000 €.', 'Elektrische Wasserpumpe fällt um 120–150 Tkm plötzlich aus.'],
                beforeYouBuy: [
                  'Absolut kalten Motor starten und sofortigen ruhigen Sechszylinder-Lauf prüfen.',
                  'Rechnungen für Index-11-Injektoren, Hochdruckpumpe und NOx-Sensor verlangen.',
                  'Ölfiltergehäuse auf Ölschwitzen über dem Keilrippenriemen kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12 Tkm & Marken-Kraftstoff', cost: '210–290 €', ifIgnored: 'Injektor-Ablagerungen', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '60.000–110.000 km / 4–7 J.', action: 'Kerzen, Spulen & NOx-Sensor', cost: '520–880 €', ifIgnored: 'Aussetzer schädigen Kat', damageCost: '1.900 €+' },
                  { tier: 'red', km: '100.000–150.000 km / 6–10 J.', action: '6× Piezo-Injektoren (Index 11) & HDP', cost: '2.400–3.600 €', ifIgnored: 'Ölverdünnung & Motorschaden', damageCost: '4.500 €+' },
                  { tier: 'red', km: '120.000–155.000 km / 7–11 J.', action: 'Elektrische Wasserpumpe & Thermostat', cost: '580–880 €', ifIgnored: 'Überhitzung', damageCost: '2.500 €+' },
                  { tier: 'orange', km: '150.000–200.000 km / 10–14 J.', action: 'Ventildeckel- & Ölfiltergehäusedichtung', cost: '480–780 €', ifIgnored: 'Öl ruiniert Keilriemen', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '200.000–250.000+ km / 12–16 J.', action: 'NOx-Kat & Kupplung/ZMS', cost: '1.400–2.200 €', ifIgnored: 'AU-Prüfung nicht bestanden', damageCost: '2.600 €+' }
                ]
              },
              ru: {
                headline: 'Экономичный 3.0L R6 — риск дорогих пьезофорсунок и ТНВД',
                strengths: ['Полные 3 литра объёма и расход заметно ниже, чем у N52.', 'Нет проблем с масложором поршневых колец.'],
                watchouts: ['6 пьезофорсунок, ТНВД и NOx-сенсор легко переваливают за €3 000.', 'Электропомпа выходит из строя около 120–150 тыс. км.'],
                beforeYouBuy: [
                  'Запустите холодный мотор после ночи стоянки — он должен работать идеально ровно.',
                  'Спросите подтверждение замены форсунок Index 11, ТНВД и датчика NOx.',
                  'Проверьте стакан масляного фильтра на течи масла на ремень.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло каждые 12 тыс. км и АИ-98', cost: '€210–290', ifIgnored: 'Нагар в форсунках', damageCost: '€1 500+' },
                  { tier: 'orange', km: '60–110 тыс. км / 4–7 лет', action: 'Свечи, катушки и NOx-сенсор', cost: '€520–880', ifIgnored: 'Убивает катализатор', damageCost: '€1 900+' },
                  { tier: 'red', km: '100–150 тыс. км / 6–10 лет', action: '6 пьезофорсунок (Index 11) и ТНВД', cost: '€2 400–3 600', ifIgnored: 'Бензин в масле и задиры', damageCost: '€4 500+' },
                  { tier: 'red', km: '120–155 тыс. км / 7–11 лет', action: 'Электропомпа и термостат', cost: '€580–880', ifIgnored: 'Внезапный перегрев', damageCost: '€2 500+' },
                  { tier: 'orange', km: '150–200 тыс. км / 10–14 лет', action: 'Прокладки крышки и стакана фильтра', cost: '€480–780', ifIgnored: 'Масло портит ремень', damageCost: '€1 500+' },
                  { tier: 'orange', km: '200–250+ тыс. км / 12–16 лет', action: 'NOx-катализатор и сцепление/ДММ', cost: '€1 400–2 200', ifIgnored: 'Провал техосмотра', damageCost: '€2 600+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Crisp GS6 6-MT', 'ZF 6HP Optional'], de: ['Präzise 6-Gang', 'ZF 6HP optional'], ru: ['Чёткая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.5, badges: { en: ['Watch FRM Module', 'NOx Alerts Common'], de: ['FRM-Modul prüfen', 'NOx-Fehler häufig'], ru: ['Проверь FRM', 'Ошибки NOx'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['Silky I6 Cruise', 'Quiet Autobahn'], de: ['Seidiger R6-Lauf', 'Ruhige Autobahn'], ru: ['Мягкий R6', 'Тихая трасса'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Driver-Focused', 'Soft-Touch Dash'], de: ['Fahrerorientiert', 'Soft-Touch-Cockpit'], ru: ['Кокпит водителя', 'Мягкий пластик'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.7, badges: { en: ['1,600 kg Braked', '75 kg Roof Load'], de: ['1.600 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 600 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 8.9, badges: { en: ['6.7s 0–100 km/h', '250 km/h Vmax'], de: ['6,7s 0–100 km/h', '250 km/h Vmax'], ru: ['6,7с до 100 км/ч', '250 км/ч'] } },
          midRangeTorquePassing: { score: 6.8, badges: { en: ['270 Nm @ 2,400', 'Strong 3.0L Pull'], de: ['270 Nm ab 2.400', 'Satter 3,0L'], ru: ['270 Н·м с 2 400', 'Тяга 3.0L'] } },
          handlingAgility: { score: 8.8, badges: { en: ['50:50 Balance', 'Hydraulic Steering'], de: ['50:50-Balance', 'Hydraulik-Lenkung'], ru: ['Баланс 50:50', 'Гидроусилитель'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Firm Pedal Feel'], de: ['4× Scheiben · ~35,5m', 'Direktes Pedal'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 5.3, badges: { en: ['7.8–8.8 L/100km', '750 km Range'], de: ['7,8–8,8 L/100km', '750 km Reichweite'], ru: ['7,8–8,8 л/100 км', 'Запас 750 км'] } },
          taxInsuranceNorm: { score: 5.9, badges: { en: ['Euro 5 · 3.0L Tax', 'Higher Insurance'], de: ['Euro 5 · 3,0L Steuer', 'Höhere Vers.'], ru: ['Euro 5 · 3.0L налог', 'Выше страховка'] } },
          maintenanceRepairCosts: {
            score: 6.0,
            badges: { en: ['6× Piezo Costs', 'Needs Reserve Fund'], de: ['6× Piezo-Kosten', 'Rücklage ratsam'], ru: ['Дорогие форсунки', 'Нужен резерв'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, ignition coils & brake fluid', de: 'Zündkerzen, Spulen & Bremsflüssigkeit', ru: 'Свечи, катушки и тормозная жидкость' }, cost: '€340–€540' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Valve cover & oil filter housing gaskets', de: 'Ventildeckel- & Ölfiltergehäusedichtung', ru: 'Прокладки крышки и стакана фильтра' }, cost: '€480–€780' }
              ],
              critical: [
                { when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' }, action: { en: '6× Piezo injectors (Index-11) & HPFP', de: '6× Piezo-Injektoren (Index 11) & HDP', ru: '6 пьезофорсунок Index 11 и ТНВД' }, cost: '€2,400–€3,600', risk: { en: 'Fuel dilution damages engine bearings', de: 'Ölverdünnung gefährdet Lager', ru: 'Бензин в масле убивает мотор' }, damage: '€4,500–€6,000' },
                { when: { en: '120,000–155,000 km', de: '120.000–155.000 km', ru: '120–155 тыс. км' }, action: { en: 'Electric water pump & thermostat', de: 'Elektrische Wasserpumpe & Thermostat', ru: 'Электропомпа и термостат' }, cost: '€580–€880', risk: { en: 'Sudden overheating warps head', de: 'Überhitzung verzieht Kopf', ru: 'Перегрев ведёт ГБЦ' }, damage: '€2,500–€3,800' }
              ]
            }
          },
          depreciationResale: { score: 8.1, badges: { en: ['LCI 3.0L Appeal', 'Strong Demand'], de: ['Beliebter LCI-R6', 'Stabile Preise'], ru: ['Спрос на 3.0L', 'Крепкий остаток'] } }
        }
      },
      {
        id: '330i-n52-258',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€12,200',
            specOverrides: { sprint0100: '6.6 s', topSpeed: '250 km/h', realWorldFuel: '9.8–10.8 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.8, badges: { en: ['6.6s 0–100 km/h', '250 km/h Vmax'], de: ['6,6s 0–100 km/h', '250 km/h Vmax'], ru: ['6,6с до 100 км/ч', '250 км/ч'] } },
              efficiencyFuel: { score: 3.3, badges: { en: ['9.8–10.8 L/100km', '610 km Range'], de: ['9,8–10,8 L/100km', '610 km Reichweite'], ru: ['9,8–10,8 л/100 км', 'Запас 610 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i6-na',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 258,
        drivetrain: 'RWD',
        engineBadge: '330i (3.0L N52) • 258 HP',
        engineSubLabel: {
          en: 'N52B30 Port-Injected I6 (03/2005–08/2007) • 6-MT • 300 Nm',
          de: 'N52B30 Saugrohr-R6 (03/2005–08/2007) • 6-Gang • 300 Nm',
          ru: 'N52B30 Атмосф. R6 (03/2005–08/2007) • 6-МКПП • 300 Н·м'
        },
        originalMsrp: { en: '€38,400 New', de: '38.400 € Neu', ru: '€38 400 новый' },
        estUsedPrice: '€11,800',
        perkLabel: { en: 'Most Reliable E90 Petrol I6 • 258 HP', de: 'Zuverlässigster E90-Benziner • 258 PS', ru: 'Самый надёжный R6 на E90 • 258 л.с.' },
        remarkablePositives: {
          en: [
            'Most reliable petrol engine fitted to the entire E90 range',
            'Heroic naturally aspirated 3.0L straight-six (7,000 rpm)',
            '6.3s 0–100 km/h and unrestricted 250 km/h Autobahn pace',
            'Zero turbo, HPFP, or piezo injector repair exposure',
            'Future classic status keeps resale values rock-solid'
          ],
          de: [
            'Zuverlässigster Benziner der gesamten E90-Baureihe',
            'Großartiger 3,0L-Saug-Reihensechszylinder bis 7.000/min',
            '6,3 s auf 100 km/h und volle 250 km/h Vmax',
            'Ohne Turbo-, HDP- oder Piezo-Injektor-Risiko',
            'Starker Werterhalt durch hohen Sammler-Status'
          ],
          ru: [
            'Самый надёжный бензиновый мотор за всю историю E90',
            'Легендарный 3.0L атмосферный R6 до 7 000 об/мин',
            'Разгон 6,3 с до 100 и лёгкие 250 км/ч',
            'Без турбины, ТНВД и пьезофорсунок',
            'Статус будущей классики держит высокую цену'
          ]
        },
        notableNegatives: {
          en: [
            'Thirsty 9.2–10.2 L/100km petrol consumption',
            'Electric water pump fails suddenly around 110–150k km',
            'Valve cover and oil filter housing gaskets weep with age',
            'Clean manual examples command steep €11k–€16k prices',
            'Tight rear legroom and optional folding rear seat'
          ],
          de: [
            'Durstige 9,2–10,2 L/100km im Alltag',
            'Elektrische Wasserpumpe fällt um 110–150 Tkm aus',
            'Ölfiltergehäuse & Ventildeckel schwitzen im Alter',
            'Gute Handschalter kosten spürbar 11–16 Tsd. €',
            'Knapper Fondplatz und Klappbank nur optional'
          ],
          ru: [
            'Высокий реальный расход 9,2–10,2 л/100 км',
            'Электропомпа способна отказать на 110–150 тыс. км',
            'Текут прокладки крышки и стакана фильтра',
            'Живые версии на МКПП стоят €11 000–16 000',
            'Тесно сзади, складная спинка только опция'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L I6 Port-Injected (N52B30)', de: '3.0L Reihensechszylinder Sauger (N52B30)', ru: '3.0L R6 Атмосферный (N52B30)' },
          forcedInduction: '@na',
          injection: '@port',
          towingBraked: '1,700 kg',
          sprint0100: '6.3 s',
          topSpeed: '250 km/h',
          peakTorque: '300 Nm @ 2,500 rpm',
          passingPunch: { en: 'Strong · Linear 3.0L Thrust', de: 'Stark · Linearer 3,0L-Schub', ru: 'Мощная · Линейная 3.0L' },
          realWorldFuel: '9.2–10.2 L/100km',
          tankRange: '63 L (~640 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.6,
            badges: { en: ['Best E90 Petrol', 'No Piezo Risk'], de: ['Bester E90-Benziner', 'Ohne Piezo-Risiko'], ru: ['Лучший бензин E90', 'Без пьезофорсунок'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Magnesium/Alu (N52B30)', de: '3.0L R6 Magnesium/Alu (N52B30)', ru: '3.0L R6 магний/алюминий (N52B30)' } },
                  { k: 'displacement', v: '2,996 cc' },
                  { k: 'output', v: { en: '190 kW (258 HP)', de: '190 kW (258 PS)', ru: '190 кВт (258 л.с.)' } }
                ],
                note: { en: 'Widely considered the pinnacle of reliable, modern naturally aspirated BMW straight-six engineering.', de: 'Gilt als Höhepunkt zuverlässiger, moderner Saug-Reihensechszylinder von BMW.', ru: 'Считается вершиной надёжных атмосферных рядных шестёрок BMW.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'The Crown Jewel E90 Daily — Bulletproof 3.0L Port-Injected Straight-Six',
                strengths: ['Zero turbo, HPFP, or piezo injector risk — easily surpasses 300,000+ km.', 'Thrilling 258 HP response with creamy 3-stage intake torque curve.'],
                watchouts: ['Replace electric water pump + thermostat preventively around 120–150k km.', 'Oil filter housing gasket leaks can soften and shred the accessory drive belt.'],
                beforeYouBuy: [
                  'Inspect the oil filter housing seam above the serpentine belt for weeping oil.',
                  'Check service folder for electric water pump, thermostat, and valve cover gasket.',
                  'Listen cold for smooth startup and rev cleanly past 5,000 rpm to verify DISA valves.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–4 yrs', action: '10–12k km synthetic oil changes', cost: '€200–€280', ifIgnored: 'Hydraulic lifter ticking', damageCost: '€650+' },
                  { tier: 'orange', km: '60,000–110,000 km / 4–7 yrs', action: 'Oil filter housing & valve cover gaskets', cost: '€380–€650', ifIgnored: 'Oil damages belt & pulley', damageCost: '€1,400+' },
                  { tier: 'red', km: '110,000–150,000 km / 7–10 yrs', action: 'Electric water pump & thermostat (preventive)', cost: '€580–€880', ifIgnored: 'Sudden roadside overheating', damageCost: '€2,500+' },
                  { tier: 'orange', km: '140,000–185,000 km / 9–13 yrs', action: 'DISA intake manifold flaps check/replace', cost: '€350–€620', ifIgnored: 'Loose flap pin enters cylinder', damageCost: '€2,800+' },
                  { tier: 'orange', km: '180,000–230,000 km / 11–15 yrs', action: 'Clutch/DMF & oil pan gasket', cost: '€1,000–€1,550', ifIgnored: 'Heavy oil drip & driveline noise', damageCost: '€2,000+' },
                  { tier: 'yellow', km: '230,000–300,000+ km / 14–18 yrs', action: 'Alternator brushes, starter & cooling hoses', cost: '€550–€950', ifIgnored: 'Stranding from worn brushes/hose', damageCost: '€1,400+' }
                ]
              },
              de: {
                headline: 'Die Krone des E90 — Robuster 3,0L-Saugrohr-Reihensechszylinder',
                strengths: ['Kein Turbo, keine Hochdruckpumpe, keine Piezo-Injektoren — locker 300.000+ km.', 'Souveräne 258 PS mit samtigem Zug dank dreistufiger DISA-Ansaugbrücke.'],
                watchouts: ['Elektrische Wasserpumpe und Thermostat vorsorglich um 120–150 Tkm ersetzen.', 'Undichtes Ölfiltergehäuse kann den Keilrippenriemen aufweichen.'],
                beforeYouBuy: [
                  'Dichtung des Ölfiltergehäuses über dem Keilrippenriemen genau auf Öl prüfen.',
                  'Nachweise für Wasserpumpe, Thermostat und Ventildeckeldichtung kontrollieren.',
                  'Motor warm über 5.000/min drehen, um saubere Arbeit der DISA-Klappen zu prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–4 J.', action: 'Ölwechsel alle 10–12 Tkm', cost: '200–280 €', ifIgnored: 'Klappern der Hydrostößel', damageCost: '650 €+' },
                  { tier: 'orange', km: '60.000–110.000 km / 4–7 J.', action: 'Ölfiltergehäuse & Ventildeckeldichtung', cost: '380–650 €', ifIgnored: 'Öl zerstört Keilrippenriemen', damageCost: '1.400 €+' },
                  { tier: 'red', km: '110.000–150.000 km / 7–10 J.', action: 'Elektrische Wasserpumpe & Thermostat', cost: '580–880 €', ifIgnored: 'Plötzliche Überhitzung', damageCost: '2.500 €+' },
                  { tier: 'orange', km: '140.000–185.000 km / 9–13 J.', action: 'DISA-Klappen prüfen/ersetzen', cost: '350–620 €', ifIgnored: 'Bolzen fällt in Zylinder', damageCost: '2.800 €+' },
                  { tier: 'orange', km: '180.000–230.000 km / 11–15 J.', action: 'Kupplung/ZMS & Ölwannendichtung', cost: '1.000–1.550 €', ifIgnored: 'Ölverlust & Vibrationen', damageCost: '2.000 €+' },
                  { tier: 'yellow', km: '230.000–300.000+ km / 14–18 J.', action: 'Anlasser, Generator & Kühlerschläuche', cost: '550–950 €', ifIgnored: 'Liegenbleiber durch Verschleiß', damageCost: '1.400 €+' }
                ]
              },
              ru: {
                headline: 'Главный бриллиант E90 — неубиваемый 3.0L атмосферный R6',
                strengths: ['Нет турбины, ТНВД и пьезофорсунок — легко проходит 300 000+ км.', 'Бодрые 258 л.с. и сочная тяга с трёхступенчатым впуском.'],
                watchouts: ['Электропомпу и термостат лучше превентивно заменить к 120–150 тыс. км.', 'Течь прокладки стакана фильтра способна разрушить приводной ремень.'],
                beforeYouBuy: [
                  'Осмотрите стык стакана масляного фильтра прямо над приводным ремнём.',
                  'Спросите чеки на электропомпу, термостат и прокладку клапанной крышки.',
                  'На прогретом авто раскрутите мотор за 5 000 об/мин — проверьте работу DISA.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–4 г.', action: 'Масло каждые 10–12 тыс. км', cost: '€200–280', ifIgnored: 'Стук гидрокомпенсаторов', damageCost: '€650+' },
                  { tier: 'orange', km: '60–110 тыс. км / 4–7 лет', action: 'Прокладки стакана фильтра и крышки', cost: '€380–650', ifIgnored: 'Масло разрушает приводной ремень', damageCost: '€1 400+' },
                  { tier: 'red', km: '110–150 тыс. км / 7–10 лет', action: 'Электропомпа и термостат', cost: '€580–880', ifIgnored: 'Внезапный перегрев', damageCost: '€2 500+' },
                  { tier: 'orange', km: '140–185 тыс. км / 9–13 лет', action: 'Ревизия заслонок DISA', cost: '€350–620', ifIgnored: 'Ось заслонки попадает в цилиндр', damageCost: '€2 800+' },
                  { tier: 'orange', km: '180–230 тыс. км / 11–15 лет', action: 'Сцепление/ДММ и прокладка поддона', cost: '€1 000–1 550', ifIgnored: 'Течи масла и шум', damageCost: '€2 000+' },
                  { tier: 'yellow', km: '230–300+ тыс. км / 14–18 лет', action: 'Стартер, генератор и патрубки ОЖ', cost: '€550–950', ifIgnored: 'Поломка в пути по возрасту', damageCost: '€1 400+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.4, badges: { en: ['Strong GS6 6-MT', 'ZF 6HP Optional'], de: ['Starke 6-Gang', 'ZF 6HP optional'], ru: ['Крепкая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.6, badges: { en: ['Older CCC iDrive', 'Water Pump Module'], de: ['Älteres CCC-iDrive', 'E-Wasserpumpe'], ru: ['Ранний CCC iDrive', 'Электропомпа'] } },
          rideNoiseComfort: { score: 8.1, badges: { en: ['Glorious I6 Sound', 'Quiet Highway'], de: ['Herrlicher R6-Klang', 'Ruhige Autobahn'], ru: ['Голос R6', 'Тихая трасса'] } },
          interiorQualityFeatures: { score: 7.4, badges: { en: ['Solid Pre-LCI', 'Physical Controls'], de: ['Solider Vor-LCI', 'Echte Tasten'], ru: ['Крепкий дорест', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.9, badges: { en: ['1,700 kg Braked', '75 kg Roof Load'], de: ['1.700 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 700 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 9.1, badges: { en: ['6.3s 0–100 km/h', '250 km/h Vmax'], de: ['6,3s 0–100 km/h', '250 km/h Vmax'], ru: ['6,3с до 100 км/ч', '250 км/ч'] } },
          midRangeTorquePassing: { score: 7.3, badges: { en: ['300 Nm @ 2,500', 'Crisp 7k Pull'], de: ['300 Nm ab 2.500', 'Stark bis 7k'], ru: ['300 Н·м с 2 500', 'Тяга до 7 000'] } },
          handlingAgility: { score: 9.0, badges: { en: ['50:50 Balance', 'Hydraulic Steering'], de: ['50:50-Balance', 'Hydraulik-Lenkung'], ru: ['Баланс 50:50', 'Гидроусилитель'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['Larger 330i Discs', '~35.0m 100–0'], de: ['Größere 330i-Bremse', '~35,0m 100–0'], ru: ['Усиленные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 3.9, badges: { en: ['9.2–10.2 L/100km', '640 km Range'], de: ['9,2–10,2 L/100km', '640 km Reichweite'], ru: ['9,2–10,2 л/100 км', 'Запас 640 км'] } },
          taxInsuranceNorm: { score: 5.7, badges: { en: ['Euro 4 · 3.0L Tax', 'Higher Insurance'], de: ['Euro 4 · 3,0L Steuer', 'Höhere Vers.'], ru: ['Euro 4 · 3.0L налог', 'Выше страховка'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['No Turbo / Piezo', 'Simple Long-Term'], de: ['Kein Turbo / Piezo', 'Langfristig solide'], ru: ['Без турбин/пьезо', 'Выгоден вдолгую'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, coils & brake fluid flush', de: 'Zündkerzen, Spulen & Bremsflüssigkeit', ru: 'Свечи, катушки и тормозная жидкость' }, cost: '€320–€520' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 тыс. км / 6 лет' }, action: { en: 'Oil filter housing & valve cover gaskets', de: 'Ölfiltergehäuse- & Ventildeckeldichtung', ru: 'Прокладки стакана фильтра и крышки' }, cost: '€380–€650' }
              ],
              critical: [
                { when: { en: '110,000–150,000 km', de: '110.000–150.000 km', ru: '110–150 тыс. км' }, action: { en: 'Electric water pump & thermostat', de: 'Elektrische Wasserpumpe & Thermostat', ru: 'Электропомпа и термостат' }, cost: '€580–€880', risk: { en: 'Sudden overheating warps head', de: 'Überhitzung verzieht Kopf', ru: 'Перегрев ведёт ГБЦ' }, damage: '€2,500–€3,800' },
                { when: { en: '140,000–185,000 km', de: '140.000–185.000 km', ru: '140–185 тыс. км' }, action: { en: 'DISA intake manifold flaps check/replace', de: 'DISA-Klappen prüfen/ersetzen', ru: 'Ревизия заслонок DISA' }, cost: '€350–€620', risk: { en: 'Loose pin damages cylinder', de: 'Bolzen fällt in Zylinder', ru: 'Ось попадает в цилиндр' }, damage: '€2,800–€4,500' }
              ]
            }
          },
          depreciationResale: { score: 8.1, badges: { en: ['Future Classic', 'Very High Demand'], de: ['Klassiker-Status', 'Sehr hohe Nachfrage'], ru: ['Будущая классика', 'Высокий спрос'] } }
        }
      },
      {
        id: '330i-n53-272',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€13,600',
            specOverrides: { sprint0100: '6.3 s', topSpeed: '250 km/h', realWorldFuel: '8.8–9.8 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 9.1, badges: { en: ['6.3s 0–100 km/h', '250 km/h Vmax'], de: ['6,3s 0–100 km/h', '250 km/h Vmax'], ru: ['6,3с до 100 км/ч', '250 км/ч'] } },
              efficiencyFuel: { score: 4.3, badges: { en: ['8.8–9.8 L/100km', '670 km Range'], de: ['8,8–9,8 L/100km', '670 km Reichweite'], ru: ['8,8–9,8 л/100 км', 'Запас 670 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i6-di',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 272,
        drivetrain: 'RWD',
        engineBadge: '330i (3.0L N53) • 272 HP',
        engineSubLabel: {
          en: 'N53B30O0 Direct-Inj. I6 (09/2007–12/2011) • 6-MT • 320 Nm',
          de: 'N53B30O0 DI-R6 (09/2007–12/2011) • 6-Gang • 320 Nm',
          ru: 'N53B30O0 Прямой R6 (09/2007–12/2011) • 6-МКПП • 320 Н·м'
        },
        originalMsrp: { en: '€41,850 New', de: '41.850 € Neu', ru: '€41 850 новый' },
        estUsedPrice: '€13,200',
        perkLabel: { en: '272 HP Naturally Aspirated I6 • 6.1s Sprint', de: '272 PS Saug-R6 • 6,1 s Sprint', ru: '272 л.с. Атмосферный R6 • 6,1 с' },
        remarkablePositives: {
          en: [
            'Most powerful naturally aspirated non-M 3 Series I6',
            '6.1s 0–100 km/h and unrestricted 250 km/h pace',
            'Remarkable 8.2–9.2 L/100km fuel economy for 272 HP',
            '50:50 chassis balance and crisp hydraulic steering',
            'High desirability among BMW purists with Euro 5 status'
          ],
          de: [
            'Stärkster Saug-Reihensechszylinder im normalen 3er',
            '6,1 s auf 100 km/h und mühelose 250 km/h Vmax',
            'Starke 8,2–9,2 L/100km für 272 Saug-PS',
            '50:50-Balance und direkte hydraulische Lenkung',
            'Sehr begehrtes Euro-5-Modell bei BMW-Kennern'
          ],
          ru: [
            'Самый мощный атмосферный R6 в обычной «трёшке»',
            'Разгон 6,1 с до 100 км/ч и полные 250 км/ч',
            'Впечатляющие 8,2–9,2 л/100 км для 272 сил',
            'Развесовка 50:50 и точный гидроусилитель',
            'Культовый статус среди фанатов BMW и Euro 5'
          ]
        },
        notableNegatives: {
          en: [
            'Six piezo injectors cost €2,400–€3,600 with HPFP',
            'NOx sensor and storage catalyst fail frequently',
            'High 3.0L road tax and premium insurance tier',
            'Electric water pump fails unexpectedly near 120–150k km',
            'Tight rear legroom and optional folding rear seat'
          ],
          de: [
            'Sechs Piezo-Injektoren + HDP kosten 2.400–3.600 €',
            'NOx-Sensor und Speicherkat fallen häufig aus',
            'Hohe 3,0L-Steuer und gehobene Versicherung',
            'Elektrische Wasserpumpe stirbt um 120–150 Tkm',
            'Knapper Fondplatz und Klappbank nur optional'
          ],
          ru: [
            '6 пьезофорсунок + ТНВД стоят €2 400–3 600',
            'Частые отказы NOx-сенсора и катализатора',
            'Высокий налог за 3.0L и дорогая страховка',
            'Электропомпа отказывает к 120–150 тыс. км',
            'Тесно сзади, складная спинка только опция'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L I6 Direct-Injection (N53B30O0)', de: '3.0L Reihensechszylinder DI (N53B30O0)', ru: '3.0L R6 Прямой впрыск (N53B30O0)' },
          forcedInduction: '@na',
          injection: '@direct',
          towingBraked: '1,700 kg',
          sprint0100: '6.1 s',
          topSpeed: '250 km/h',
          peakTorque: '320 Nm @ 2,750 rpm',
          passingPunch: { en: 'Rapid · Sharp 7,000 rpm Pull', de: 'Bissig · Zieht bis 7.000/min', ru: 'Резвая · До 7 000 об/мин' },
          realWorldFuel: '8.2–9.2 L/100km',
          tankRange: '63 L (~720 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 5.5,
            badges: { en: ['6× Piezo Risk', 'Strong Core Block'], de: ['6× Piezo-Risiko', 'Robuster Grundblock'], ru: ['Риск 6 форсунок', 'Крепкий блок'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Lean-Burn DI (N53B30O0)', de: '3.0L R6 Schichtlade-DI (N53B30O0)', ru: '3.0L R6 прямой впрыск (N53B30O0)' } },
                  { k: 'displacement', v: '2,996 cc' },
                  { k: 'output', v: { en: '200 kW (272 HP)', de: '200 kW (272 PS)', ru: '200 кВт (272 л.с.)' } }
                ],
                note: { en: 'BMW’s final non-M naturally aspirated 3.0L I6 — exhilarating to drive, demanding on injectors and NOx hardware.', de: 'BMWs letzter Nicht-M-Saug-R6 — faszinierend zu fahren, anspruchsvoll bei Injektoren und NOx.', ru: 'Финальный атмосферный 3.0L R6 без буквы M — восторг за рулём, но требователен к форсункам.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: {
                specs: [
                  { k: 'injectionSystem', v: { en: 'High-Pressure Piezo Direct Injection (200 bar)', de: 'Hochdruck-Piezo-Direkteinspritzung (200 bar)', ru: 'Пьезо-форсунки прямого впрыска (200 бар)' } },
                  { k: 'valveWash', v: { en: '✕ Bypassed (Intake Carbon Risk)', de: '✕ Keine Spülung (Verkokungsrisiko)', ru: '✕ Не омываются (риск нагара)' } }
                ],
                note: { en: 'Look for Index-11 injectors and recent HPFP receipts to eliminate the biggest financial surprise.', de: 'Index-11-Injektoren und neuere Hochdruckpumpe belegen lassen, um das Hauptrisiko zu senken.', ru: 'Ищите экземпляры с форсунками Index 11 и свежим ТНВД.' }
              }
            },
            dossier: {
              en: {
                headline: '272 HP Naturally Aspirated Thrill — Verify Index-11 Injectors & HPFP',
                strengths: ['Blistering 6.1s sprint and crisp throttle without turbo lag.', 'Surprisingly efficient on steady motorway cruises.'],
                watchouts: ['Six piezo injectors, HPFP, and NOx sensor are very expensive when overdue.', 'Electric water pump fails unexpectedly around 120–150k km.'],
                beforeYouBuy: [
                  'Cold-start after sitting overnight and confirm dead-smooth idle with no misfires.',
                  'Verify documented Index-11 injectors, HPFP, and NOx sensor service.',
                  'Inspect oil filter housing gasket above the serpentine belt for weeping.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12,000 km oil changes & 98 RON petrol', cost: '€210–€290', ifIgnored: 'Injector deposits & rough cold idle', damageCost: '€1,500+' },
                  { tier: 'orange', km: '60,000–110,000 km / 4–7 yrs', action: 'Spark plugs, coils & NOx sensor', cost: '€540–€900', ifIgnored: 'Misfires poison catalyst', damageCost: '€2,000+' },
                  { tier: 'red', km: '100,000–150,000 km / 6–10 yrs', action: '6× Piezo injectors (Index-11) & HPFP', cost: '€2,400–€3,600', ifIgnored: 'Fuel washes cylinder walls', damageCost: '€4,500+' },
                  { tier: 'red', km: '120,000–155,000 km / 7–11 yrs', action: 'Electric water pump & thermostat', cost: '€580–€880', ifIgnored: 'Sudden overheating', damageCost: '€2,500+' },
                  { tier: 'orange', km: '150,000–200,000 km / 10–14 yrs', action: 'Valve cover & oil filter housing gaskets', cost: '€480–€780', ifIgnored: 'Oil damages drive belt', damageCost: '€1,500+' },
                  { tier: 'orange', km: '200,000–250,000+ km / 12–16 yrs', action: 'NOx catalyst & manual clutch/DMF', cost: '€1,400–€2,200', ifIgnored: 'Emissions failure at inspection', damageCost: '€2,600+' }
                ]
              },
              de: {
                headline: '272-PS-Saug-R6 — Index-11-Injektoren & Hochdruckpumpe prüfen',
                strengths: ['Starke 6,1 s ohne Turboloch mit messerscharfem Ansprechverhalten.', 'Auf gleichmäßiger Autobahnfahrt überraschend sparsam.'],
                watchouts: ['Sechs Piezo-Injektoren, HDP und NOx-Sensor reißen große Löcher ins Budget.', 'Elektrische Wasserpumpe fällt um 120–150 Tkm plötzlich aus.'],
                beforeYouBuy: [
                  'Absolut kalten Motor starten — er muss sofort ruhig und ohne Ruckeln laufen.',
                  'Rechnungen für Index-11-Injektoren, HDP und NOx-Sensor kontrollieren.',
                  'Ölfiltergehäuse über dem Keilrippenriemen auf Ölverlust prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12 Tkm & Super Plus', cost: '210–290 €', ifIgnored: 'Injektor-Verkokung', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '60.000–110.000 km / 4–7 J.', action: 'Kerzen, Spulen & NOx-Sensor', cost: '540–900 €', ifIgnored: 'Aussetzer zerstören Kat', damageCost: '2.000 €+' },
                  { tier: 'red', km: '100.000–150.000 km / 6–10 J.', action: '6× Piezo-Injektoren (Index 11) & HDP', cost: '2.400–3.600 €', ifIgnored: 'Ölverdünnung & Motorschaden', damageCost: '4.500 €+' },
                  { tier: 'red', km: '120.000–155.000 km / 7–11 J.', action: 'Elektrische Wasserpumpe & Thermostat', cost: '580–880 €', ifIgnored: 'Plötzliche Überhitzung', damageCost: '2.500 €+' },
                  { tier: 'orange', km: '150.000–200.000 km / 10–14 J.', action: 'Ventildeckel- & Ölfiltergehäusedichtung', cost: '480–780 €', ifIgnored: 'Öl zerstört Riemen', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '200.000–250.000+ km / 12–16 J.', action: 'NOx-Kat & Kupplung/ZMS', cost: '1.400–2.200 €', ifIgnored: 'AU-Prüfung nicht bestanden', damageCost: '2.600 €+' }
                ]
              },
              ru: {
                headline: 'Атмосферные 272 л.с. — проверьте форсунки Index 11 и ТНВД',
                strengths: ['Блестящие 6,1 с без турбоямы и острый отклик на газ.', 'Удивительно экономичен на ровной трассовой скорости.'],
                watchouts: ['6 пьезофорсунок, ТНВД и NOx-сенсор требуют серьёзного финансового резерва.', 'Электропомпа способна отказать на 120–150 тыс. км.'],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и убедитесь в идеально ровном ходе.',
                  'Спросите подтверждение замены форсунок Index 11, ТНВД и NOx-датчика.',
                  'Осмотрите стакан масляного фильтра над ремнём на наличие течи.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло каждые 12 тыс. км и АИ-98', cost: '€210–290', ifIgnored: 'Нагар на форсунках', damageCost: '€1 500+' },
                  { tier: 'orange', km: '60–110 тыс. км / 4–7 лет', action: 'Свечи, катушки и NOx-сенсор', cost: '€540–900', ifIgnored: 'Убивает катализатор', damageCost: '€2 000+' },
                  { tier: 'red', km: '100–150 тыс. км / 6–10 лет', action: '6 пьезофорсунок Index 11 и ТНВД', cost: '€2 400–3 600', ifIgnored: 'Бензин в масле и задиры', damageCost: '€4 500+' },
                  { tier: 'red', km: '120–155 тыс. км / 7–11 лет', action: 'Электропомпа и термостат', cost: '€580–880', ifIgnored: 'Внезапный перегрев', damageCost: '€2 500+' },
                  { tier: 'orange', km: '150–200 тыс. км / 10–14 лет', action: 'Прокладки крышки и стакана фильтра', cost: '€480–780', ifIgnored: 'Масло разъедает ремень', damageCost: '€1 500+' },
                  { tier: 'orange', km: '200–250+ тыс. км / 12–16 лет', action: 'NOx-катализатор и сцепление/ДММ', cost: '€1 400–2 200', ifIgnored: 'Провал техосмотра', damageCost: '€2 600+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.4, badges: { en: ['Strong GS6 6-MT', 'ZF 6HP Optional'], de: ['Starke 6-Gang', 'ZF 6HP optional'], ru: ['Крепкая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.5, badges: { en: ['Watch FRM Module', 'NOx Alerts Common'], de: ['FRM-Modul prüfen', 'NOx-Fehler häufig'], ru: ['Проверь FRM', 'Ошибки NOx'] } },
          rideNoiseComfort: { score: 8.1, badges: { en: ['Glorious I6 Sound', 'Quiet Highway'], de: ['Herrlicher R6-Klang', 'Ruhige Autobahn'], ru: ['Голос R6', 'Тихая трасса'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Driver-Focused', 'Soft-Touch Dash'], de: ['Fahrerorientiert', 'Soft-Touch-Cockpit'], ru: ['Кокпит водителя', 'Мягкий пластик'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.9, badges: { en: ['1,700 kg Braked', '75 kg Roof Load'], de: ['1.700 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 700 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 9.3, badges: { en: ['6.1s 0–100 km/h', '250 km/h Vmax'], de: ['6,1s 0–100 km/h', '250 km/h Vmax'], ru: ['6,1с до 100 км/ч', '250 км/ч'] } },
          midRangeTorquePassing: { score: 7.6, badges: { en: ['320 Nm @ 2,750', 'Crisp 7k Pull'], de: ['320 Nm ab 2.750', 'Stark bis 7k'], ru: ['320 Н·м с 2 750', 'Тяга до 7 000'] } },
          handlingAgility: { score: 9.0, badges: { en: ['50:50 Balance', 'Hydraulic Steering'], de: ['50:50-Balance', 'Hydraulik-Lenkung'], ru: ['Баланс 50:50', 'Гидроусилитель'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['Larger 330i Discs', '~35.0m 100–0'], de: ['Größere 330i-Bremse', '~35,0m 100–0'], ru: ['Усиленные диски', '~35,0м 100–0'] } },
          efficiencyFuel: { score: 4.9, badges: { en: ['8.2–9.2 L/100km', '720 km Range'], de: ['8,2–9,2 L/100km', '720 km Reichweite'], ru: ['8,2–9,2 л/100 км', 'Запас 720 км'] } },
          taxInsuranceNorm: { score: 5.5, badges: { en: ['Euro 5 · 3.0L Tax', 'Higher Insurance'], de: ['Euro 5 · 3,0L Steuer', 'Höhere Vers.'], ru: ['Euro 5 · 3.0L налог', 'Выше страховка'] } },
          maintenanceRepairCosts: {
            score: 6.0,
            badges: { en: ['6× Piezo Costs', 'Reserve Needed'], de: ['6× Piezo-Kosten', 'Rücklage nötig'], ru: ['Дорогие форсунки', 'Нужен резерв'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Spark plugs, ignition coils & brake fluid', de: 'Zündkerzen, Spulen & Bremsflüssigkeit', ru: 'Свечи, катушки и тормозная жидкость' }, cost: '€340–€540' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Valve cover & oil filter housing gaskets', de: 'Ventildeckel- & Ölfiltergehäusedichtung', ru: 'Прокладки крышки и стакана фильтра' }, cost: '€480–€780' }
              ],
              critical: [
                { when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' }, action: { en: '6× Piezo injectors (Index-11) & HPFP', de: '6× Piezo-Injektoren (Index 11) & HDP', ru: '6 пьезофорсунок Index 11 и ТНВД' }, cost: '€2,400–€3,600', risk: { en: 'Cylinder wash / catalytic damage', de: 'Ölverdünnung / Kat-Schaden', ru: 'Задиры / смерть катализатора' }, damage: '€4,500–€6,000' },
                { when: { en: '120,000–155,000 km', de: '120.000–155.000 km', ru: '120–155 тыс. км' }, action: { en: 'Electric water pump & thermostat', de: 'Elektrische Wasserpumpe & Thermostat', ru: 'Электропомпа и термостат' }, cost: '€580–€880', risk: { en: 'Sudden overheating', de: 'Überhitzung', ru: 'Перегрев ГБЦ' }, damage: '€2,500–€3,800' }
              ]
            }
          },
          depreciationResale: { score: 8.2, badges: { en: ['Sought-After 272 HP', 'High Demand'], de: ['Gesuchte 272 PS', 'Sehr wertstabil'], ru: ['Спрос на 272 л.с.', 'Высокий остаток'] } }
        }
      },
      {
        id: '335i-n54-306',
        defaultGearboxId: '6-at',
        gearboxes: [
          { id: '6-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€16,800',
            specOverrides: { sprint0100: '5.6 s', topSpeed: '250 km/h', realWorldFuel: '9.6–11.2 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Collector 6-MT', 'Strong GS6 Box'], de: ['Sammler-6-Gang', 'Robuste GS6-Box'], ru: ['Редкая 6-МКПП', 'Крепкая GS6'] } },
              accelerationOvertaking: { score: 9.6, badges: { en: ['5.6s 0–100 km/h', '250 km/h Vmax'], de: ['5,6s 0–100 km/h', '250 km/h Vmax'], ru: ['5,6с до 100 км/ч', '250 км/ч'] } },
              efficiencyFuel: { score: 3.2, badges: { en: ['9.6–11.2 L/100km', '605 km Range'], de: ['9,6–11,2 L/100km', '605 km Reichweite'], ru: ['9,6–11,2 л/100 км', 'Запас 605 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i6-turbo',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 306,
        drivetrain: 'RWD',
        engineBadge: '335i (3.0L N54) • 306 HP',
        engineSubLabel: {
          en: 'N54B30 Twin-Turbo I6 (09/2006–02/2010) • ZF 6-AT • 400 Nm',
          de: 'N54B30 Biturbo-R6 (09/2006–02/2010) • ZF 6-AT • 400 Nm',
          ru: 'N54B30 Битурбо R6 (09/2006–02/2010) • ZF 6-АКПП • 400 Н·м'
        },
        originalMsrp: { en: '€44,750 New', de: '44.750 € Neu', ru: '€44 750 новый' },
        estUsedPrice: '€15,400',
        perkLabel: { en: 'Twin-Turbo Legend • Forged Crank & Rods', de: 'Biturbo-Legende • Geschmiedeter Kurbeltrieb', ru: 'Легенда битурбо • Кованый низ' },
        remarkablePositives: {
          en: [
            'Twin-turbo 400 Nm plateau from just 1,300 rpm',
            'Forged crankshaft and rods with massive tuning headroom',
            '5.6–5.8s 0–100 km/h approaches contemporary M3 pace',
            '50:50 chassis balance and hydraulic steering precision',
            'Collector-grade legend with strong enthusiast demand'
          ],
          de: [
            'Biturbo mit 400 Nm schon ab 1.300/min',
            'Geschmiedete Kurbelwelle mit riesigem Tuning-Potenzial',
            '5,6–5,8 s auf 100 km/h nahe am zeitgenössischen M3',
            '50:50-Balance und direkte hydraulische Lenkung',
            'Hoher Liebhaber-Status mit starker Nachfrage'
          ],
          ru: [
            'Полка 400 Н·м уже с 1 300 об/мин на битурбо',
            'Кованый коленвал с огромным запасом под тюнинг',
            '5,6–5,8 с до 100 км/ч — почти на уровне M3',
            'Баланс 50:50 и прозрачный гидроусилитель',
            'Культовый статус среди тюнеров и энтузиастов'
          ]
        },
        notableNegatives: {
          en: [
            'Heavy ancillary bills: injectors, HPFP, wastegates, pump',
            'Many used examples are heavily modified or abused',
            'Real-world fuel hits 9.8–11.4 L/100km (13+ spirited)',
            'Steep 306 HP road tax, insurance, and brake costs',
            'Tight rear legroom and optional folding rear seat'
          ],
          de: [
            'Hohe Folgekosten: Injektoren, HDP, Wastegates, Pumpe',
            'Viele Gebrauchtwagen sind verbastelt oder verheizt',
            'Hoher Verbrauch: real 9,8–11,4 L/100km (flott 13+)',
            'Hohe Steuer, Versicherung und Bremsen-Verschleißkosten',
            'Knapper Fondplatz und Klappbank nur optional'
          ],
          ru: [
            'Дорогая навеска: форсунки, ТНВД, вестгейты, помпа',
            'Многие машины на рынке уставшие или с чип-тюнингом',
            'Высокий расход 9,8–11,4 л/100 км (активно 13+)',
            'Дорогие налог, страховка и тормоза',
            'Тесно сзади, складная спинка только опция'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L I6 Twin-Turbo (N54B30)', de: '3.0L Reihensechszylinder Biturbo (N54)', ru: '3.0L R6 Битурбо (N54B30)' },
          gearbox: '@auto6',
          clutchDmf: '@torqueConv',
          forcedInduction: '@twinTurbo',
          injection: '@direct',
          towingBraked: '1,700 kg',
          sprint0100: '5.8 s',
          topSpeed: '250 km/h',
          peakTorque: '400 Nm @ 1,300 rpm',
          passingPunch: { en: 'Explosive · Instant Twin-Turbo Surge', de: 'Brutal · Sofortiger Biturbo-Schub', ru: 'Ураганная · Битурбо с низов' },
          realWorldFuel: '9.8–11.4 L/100km',
          tankRange: '63 L (~590 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 4.5,
            badges: { en: ['Strong Forged Core', 'Costly Ancillaries'], de: ['Starker Grundblock', 'Teure Nebenaggregate'], ru: ['Крепкий низ', 'Дорогая навеска'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Twin-Turbo (N54B30)', de: '3.0L R6 Biturbo (N54B30)', ru: '3.0L R6 битурбо (N54B30)' } },
                  { k: 'displacement', v: '2,979 cc' },
                  { k: 'output', v: { en: '225 kW (306 HP)', de: '225 kW (306 PS)', ru: '225 кВт (306 л.с.)' } }
                ],
                note: { en: 'Internally forged tank of a block, but surrounding injectors, turbos, HPFP, and cooling demand a generous budget.', de: 'Geschmiedeter Grundblock für die Ewigkeit — aber Injektoren, Turbos, HDP und Pumpe kosten ernsthaftes Geld.', ru: 'Блок и кованый низ выдерживают огромную нагрузку, но навесное оборудование требует серьёзного бюджета.' }
              },
              forcedInduction: {
                specs: [
                  { k: 'forcedInduction', v: { en: 'Twin Mitsubishi TD03 Turbochargers', de: 'Zwei parallele TD03-Turbolader (Biturbo)', ru: 'Две параллельные турбины TD03' } },
                  { k: 'boostCooling', v: { en: 'Front-Mount Air-to-Air Intercooler', de: 'Front-Ladeluftkühler', ru: 'Фронтальный интеркулер' } }
                ],
                note: { en: 'Check for metallic turbo wastegate rattle on deceleration; full turbo overhaul runs €2,200–€3,500.', de: 'Auf metallisches Wastegate-Rasseln beim Gaswegnehmen achten — Lader-Überholung kostet 2.200–3.500 €.', ru: 'Проверьте металлический дребезг вестгейтов при сбросе газа — ремонт турбин €2 200–3 500.' }
              },
              injection: {
                specs: [
                  { k: 'injectionSystem', v: { en: 'High-Pressure Piezo Direct Injection (200 bar)', de: 'Hochdruck-Piezo-Direkteinspritzung (200 bar)', ru: 'Пьезо-форсунки прямого впрыска (200 бар)' } },
                  { k: 'valveWash', v: { en: '✕ Bypassed (Walnut Blasting Every 80–100k)', de: '✕ Keine Spülung (Strahlen alle 80–100 Tkm)', ru: '✕ Не омываются (чистка орехом 80–100 тыс.)' } }
                ],
                note: { en: 'Factory Index-12 piezo injectors are mandatory upgrades once older revisions begin leaking.', de: 'Bei älteren Injektor-Ständen ist der Umstieg auf BMW Index 12 langfristig Pflicht.', ru: 'Форсунки ревизии Index 12 — обязательный ориентир при покупке живого N54.' }
              }
            },
            dossier: {
              en: {
                headline: 'Forged Twin-Turbo Icon — Huge Performance, Heavy Ancillary Bills',
                strengths: ['Bulletproof forged internals with effortless 400 Nm from idle.', 'Massive global aftermarket and legendary straight-six turbo character.'],
                watchouts: ['Index-12 injectors, HPFP, turbo wastegates, and electric water pump fail regularly.', 'Intake valves require periodic walnut-shell carbon blasting.'],
                beforeYouBuy: [
                  'Listen carefully on throttle lift-off for metallic wastegate rattle from the turbos.',
                  'Verify Index-12 injector receipts, HPFP replacement, and water pump service.',
                  'Inspect for prior aftermarket tuning clues, oil filter housing leaks, and worn boost pipes.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: 'Strict 8–10k km oil changes & 98 RON fuel', cost: '€240–€340', ifIgnored: 'Turbo coking & early wastegate play', damageCost: '€2,500+' },
                  { tier: 'orange', km: '50,000–90,000 km / 3–6 yrs', action: 'Spark plugs, coils & walnut-blast intake valves', cost: '€580–€950', ifIgnored: 'Misfires under full boost', damageCost: '€1,600+' },
                  { tier: 'red', km: '80,000–130,000 km / 5–9 yrs', action: '6× Index-12 piezo injectors & HPFP', cost: '€2,600–€3,800', ifIgnored: 'Fuel washes cylinder bores', damageCost: '€5,000+' },
                  { tier: 'red', km: '100,000–145,000 km / 6–10 yrs', action: 'Electric water pump, thermostat & OFHG seal', cost: '€850–€1,350', ifIgnored: 'Overheating or belt sucked into engine', damageCost: '€4,500+' },
                  { tier: 'red', km: '130,000–180,000 km / 8–12 yrs', action: 'Twin turbocharger replacement (wastegates)', cost: '€2,200–€3,500', ifIgnored: 'Boost loss & oil smoke', damageCost: '€4,000+' },
                  { tier: 'orange', km: '160,000–220,000+ km / 10–15 yrs', action: 'Oil pan gasket, charge pipe & ZF 6HP service', cost: '€1,200–€1,900', ifIgnored: 'Boost pipe burst & transmission slip', damageCost: '€2,800+' }
                ]
              },
              de: {
                headline: 'Geschmiedete Biturbo-Legende — Brachiale Power, teure Nebenaggregate',
                strengths: ['Extrem belastbarer geschmiedeter Grundblock mit 400 Nm ab 1.300/min.', 'Legendärer Tuning-Motor mit riesiger Szene und enormem Schub.'],
                watchouts: ['Index-12-Injektoren, Hochdruckpumpe, Turbolader-Wastegates und E-Wasserpumpe kosten viel.', 'Einlassventile brauchen alle 80–100 Tkm Walnussstrahlen gegen Verkokung.'],
                beforeYouBuy: [
                  'Beim Gaswegnehmen genau auf metallisches Wastegate-Rasseln der Turbos achten.',
                  'Belege für Index-12-Injektoren, Hochdruckpumpe und Wasserpumpe verlangen.',
                  'Ölfiltergehäuse, Ladeluftrohre und Spuren von Software-Tuning kritisch prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: 'Öl alle 8–10 Tkm & Super Plus', cost: '240–340 €', ifIgnored: 'Turbo-Verkokung & Wastegate-Spiel', damageCost: '2.500 €+' },
                  { tier: 'orange', km: '50.000–90.000 km / 3–6 J.', action: 'Kerzen, Spulen & Walnussstrahlen', cost: '580–950 €', ifIgnored: 'Aussetzer unter Volllast', damageCost: '1.600 €+' },
                  { tier: 'red', km: '80.000–130.000 km / 5–9 J.', action: '6× Index-12-Injektoren & HDP', cost: '2.600–3.800 €', ifIgnored: 'Ölverdünnung & Motorschaden', damageCost: '5.000 €+' },
                  { tier: 'red', km: '100.000–145.000 km / 6–10 J.', action: 'E-Wasserpumpe, Thermostat & OFHG-Dichtung', cost: '850–1.350 €', ifIgnored: 'Überhitzung / Riemen eingesaugt', damageCost: '4.500 €+' },
                  { tier: 'red', km: '130.000–180.000 km / 8–12 J.', action: 'Beide Turbolader überholen/tauschen', cost: '2.200–3.500 €', ifIgnored: 'Ladedruckverlust & Blaurauch', damageCost: '4.000 €+' },
                  { tier: 'orange', km: '160.000–220.000+ km / 10–15 J.', action: 'Ölwanne, Alu-Chargepipe & ZF-6HP-Öl', cost: '1.200–1.900 €', ifIgnored: 'Geplatztes Ladeluftrohr / Ruckeln', damageCost: '2.800 €+' }
                ]
              },
              ru: {
                headline: 'Кованая легенда битурбо — бешеная тяга и дорогая навеска',
                strengths: ['Сверхпрочный кованый низ и 400 Н·м практически с холостых.', 'Огромная тюнинг-сцена и ураганный характер битурбо R6.'],
                watchouts: ['Форсунки Index 12, ТНВД, вестгейты турбин и электропомпа — частые крупные счета.', 'Впускные клапаны требуют чистки ореховой скорлупой раз в 80–100 тыс. км.'],
                beforeYouBuy: [
                  'Внимательно послушайте сброс газа на предмет звона вестгейтов турбин.',
                  'Спросите чеки на форсунки Index 12, ТНВД и электропомпу.',
                  'Осмотрите стакан фильтра, пайпинг наддува и признаки жёсткого чип-тюнинга.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло каждые 8–10 тыс. км и АИ-98', cost: '€240–340', ifIgnored: 'Коксование турбин', damageCost: '€2 500+' },
                  { tier: 'orange', km: '50–90 тыс. км / 3–6 лет', action: 'Свечи, катушки и чистка впуска орехом', cost: '€580–950', ifIgnored: 'Пропуски под бустом', damageCost: '€1 600+' },
                  { tier: 'red', km: '80–130 тыс. км / 5–9 лет', action: '6 форсунок Index 12 и ТНВД', cost: '€2 600–3 800', ifIgnored: 'Бензин в масле и клин', damageCost: '€5 000+' },
                  { tier: 'red', km: '100–145 тыс. км / 6–10 лет', action: 'Электропомпа, термостат и прокладка стакана', cost: '€850–1 350', ifIgnored: 'Перегрев или затяжка ремня в мотор', damageCost: '€4 500+' },
                  { tier: 'red', km: '130–180 тыс. км / 8–12 лет', action: 'Ремонт/замена пары турбин TD03', cost: '€2 200–3 500', ifIgnored: 'Потеря наддува и дым', damageCost: '€4 000+' },
                  { tier: 'orange', km: '160–220+ тыс. км / 10–15 лет', action: 'Прокладка поддона, алюм. чарджпайп и ZF', cost: '€1 200–1 900', ifIgnored: 'Взрыв пластиковой трубы / рывки АКПП', damageCost: '€2 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['ZF 6HP21 Std.', 'Manual Sought-After'], de: ['ZF 6HP21 Serie', 'Schalter begehrt'], ru: ['ZF 6HP21 база', 'МКПП ценятся'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.2, badges: { en: ['Water Pump / FRM', 'Watch Older CCC'], de: ['E-Pumpe / FRM', 'Altes CCC prüfen'], ru: ['Помпа / FRM', 'Проверь CCC'] } },
          rideNoiseComfort: { score: 7.6, badges: { en: ['Firm Sport Setup', 'Twin-Pipe Soundtrack'], de: ['Straff abgestimmt', 'Doppelrohr-Klang'], ru: ['Плотная подвеска', 'Сочный выхлоп'] } },
          interiorQualityFeatures: { score: 7.4, badges: { en: ['Driver-Focused', 'Sport Seats Common'], de: ['Fahrerorientiert', 'Oft Sportsitze'], ru: ['Кокпит водителя', 'Часто спорт-кресла'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.9, badges: { en: ['1,700 kg Braked', '75 kg Roof Load'], de: ['1.700 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 700 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 9.4, badges: { en: ['5.8s 0–100 km/h', '250 km/h Vmax'], de: ['5,8s 0–100 km/h', '250 km/h Vmax'], ru: ['5,8с до 100 км/ч', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm @ 1,300', 'Zero-Lag Thrust'], de: ['400 Nm ab 1.300', 'Sofort-Schub'], ru: ['400 Н·м с 1 300', 'Без турбоямы'] } },
          handlingAgility: { score: 9.0, badges: { en: ['50:50 Balance', 'Hydraulic Steering'], de: ['50:50-Balance', 'Hydraulik-Lenkung'], ru: ['Баланс 50:50', 'Гидроусилитель'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['348 mm 335i Discs', '~34.8m 100–0'], de: ['348-mm-335i-Bremse', '~34,8m 100–0'], ru: ['Диски 348 мм', '~34,8м 100–0'] } },
          efficiencyFuel: { score: 3.0, badges: { en: ['9.8–11.4 L/100km', '590 km Range'], de: ['9,8–11,4 L/100km', '590 km Reichweite'], ru: ['9,8–11,4 л/100 км', 'Запас 590 км'] } },
          taxInsuranceNorm: { score: 4.1, badges: { en: ['Euro 4 · 306 HP', 'High Ins. Tier'], de: ['Euro 4 · 306 PS', 'Hohe Vers.'], ru: ['Euro 4 · 306 л.с.', 'Высокий налог'] } },
          maintenanceRepairCosts: {
            score: 5.1,
            badges: { en: ['Performance Bills', 'Budget €2k/yr Res.'], de: ['Sport-Kosten', 'Rücklage nötig'], ru: ['Дорогой сервис', 'Нужен резерв'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Intake valve walnut blasting & spark plugs', de: 'Einlassventile walnussstrahlen & Zündkerzen', ru: 'Чистка впускных клапанов орехом и свечи' }, cost: '€520–€820' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 тыс. км / 6 лет' }, action: { en: 'Oil filter housing gasket & aluminum charge pipe', de: 'OFHG-Dichtung & Alu-Chargepipe-Upgrade', ru: 'Прокладка стакана фильтра и алюм. пайп' }, cost: '€480–€820' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: '6× Index-12 piezo injectors & HPFP', de: '6× Index-12-Injektoren & Hochdruckpumpe', ru: '6 форсунок Index 12 и ТНВД' }, cost: '€2,600–€3,800', risk: { en: 'Hydrolock / washed cylinder walls', de: 'Ölverdünnung / Motorschaden', ru: 'Гидроудар или задиры' }, damage: '€5,000–€7,500' },
                { when: { en: '130,000–180,000 km', de: '130.000–180.000 km', ru: '130–180 тыс. км' }, action: { en: 'Twin turbocharger replacement (wastegates)', de: 'Beide Turbolader ersetzen (Wastegate)', ru: 'Замена пары турбин (вестгейты)' }, cost: '€2,200–€3,500', risk: { en: 'Oil starvation & intercooler flooding', de: 'Ölleck im Ladeluftsystem', ru: 'Утечка масла во впуск' }, damage: '€4,000+' }
              ]
            }
          },
          depreciationResale: { score: 8.3, badges: { en: ['Cult Classic', 'Stock Cars Soar'], de: ['Kult-Status', 'Original sehr teuer'], ru: ['Культ-классика', 'Сток в цене'] } }
        }
      },
      {
        id: '335i-n55-306',
        defaultGearboxId: '6-at',
        gearboxes: [
          { id: '6-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€19,500',
            specOverrides: { sprint0100: '5.6 s', topSpeed: '250 km/h', realWorldFuel: '9.0–10.4 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.4, badges: { en: ['Collector 6-MT', 'Strong GS6 Box'], de: ['Sammler-6-Gang', 'Robuste GS6-Box'], ru: ['Редкая 6-МКПП', 'Крепкая GS6'] } },
              accelerationOvertaking: { score: 9.6, badges: { en: ['5.6s 0–100 km/h', '250 km/h Vmax'], de: ['5,6s 0–100 km/h', '250 km/h Vmax'], ru: ['5,6с до 100 км/ч', '250 км/ч'] } },
              efficiencyFuel: { score: 3.9, badges: { en: ['9.0–10.4 L/100km', '650 km Range'], de: ['9,0–10,4 L/100km', '650 km Reichweite'], ru: ['9,0–10,4 л/100 км', 'Запас 650 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-i6-turbo',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 306,
        drivetrain: 'RWD',
        engineBadge: '335i (3.0L N55) • 306 HP',
        engineSubLabel: {
          en: 'N55B30 Twin-Scroll I6 (03/2010–12/2011) • ZF 6-AT • 400 Nm',
          de: 'N55B30 Twin-Scroll-R6 (03/2010–12/2011) • ZF 6-AT • 400 Nm',
          ru: 'N55B30 Twin-Scroll R6 (03/2010–12/2011) • ZF 6-АКПП • 400 Н·м'
        },
        originalMsrp: { en: '€46,900 New', de: '46.900 € Neu', ru: '€46 900 новый' },
        estUsedPrice: '€17,900',
        perkLabel: { en: 'Solenoid Injectors • Cleaner LCI 335i', de: 'Magnet-Injektoren • Zuverlässigerer LCI-335i', ru: 'Соленоид. форсунки • Надёжный рест' },
        remarkablePositives: {
          en: [
            'Reliable solenoid injectors replace fragile N54 piezos',
            'Single twin-scroll turbo avoids twin wastegate rattle',
            '400 Nm from 1,200 rpm with cleaner Euro 5 emissions',
            '5.6–5.7s 0–100 km/h and improved fuel economy',
            'Updated LCI looks, CIC iDrive, and strong resale'
          ],
          de: [
            'Robuste Magnet-Injektoren statt teurer N54-Piezo-Teile',
            'Single-Twin-Scroll-Lader ohne Biturbo-Wastegate-Rasseln',
            '400 Nm ab 1.200/min mit sauberer Euro-5-Norm',
            '5,6–5,7 s Sprint bei merklich weniger Verbrauch',
            'LCI-Design, modernes CIC-iDrive und hoher Werterhalt'
          ],
          ru: [
            'Надёжные электромагнитные форсунки вместо пьезо',
            'Одна турбина Twin-Scroll без звона вестгейтов',
            '400 Н·м уже с 1 200 об/мин и класс Euro 5',
            '5,6–5,7 с до 100 км/ч при меньшем расходе',
            'Свежий рестайлинг, CIC iDrive и высокий спрос'
          ]
        },
        notableNegatives: {
          en: [
            'Brittle plastic charge pipe splits even at stock boost',
            'OFHG oil leak risks serpentine belt ingestion',
            'Electric water pump fails unexpectedly around 120k km',
            'Clean LCI examples carry steep €17k–€24k prices',
            'Tight rear legroom and optional folding rear seat'
          ],
          de: [
            'Spröde Plastik-Chargepipe reißt selbst bei Serie',
            'Ölfiltergehäuse-Leck gefährdet Keilrippenriemen',
            'Elektrische Wasserpumpe stirbt um 120 Tkm',
            'Gute LCI-Exemplare kosten oft 17–24 Tsd. €',
            'Knapper Fondplatz und Klappbank nur optional'
          ],
          ru: [
            'Пластиковый чарджпайп лопается даже в стоке',
            'Течь стакана фильтра опасна попаданием ремня',
            'Электропомпа способна отказать около 120 тыс. км',
            'Живые рестайлинговые версии стоят €17 000–24 000',
            'Тесно сзади, складная спинка только опция'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L I6 Twin-Scroll Turbo (N55B30)', de: '3.0L Reihensechszylinder Twin-Scroll (N55)', ru: '3.0L R6 Twin-Scroll Турбо (N55B30)' },
          gearbox: '@auto6',
          clutchDmf: '@torqueConv',
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '1,700 kg',
          sprint0100: '5.7 s',
          topSpeed: '250 km/h',
          peakTorque: '400 Nm @ 1,200 rpm',
          passingPunch: { en: 'Effortless · Instant 1,200 rpm Torque', de: 'Souverän · 400 Nm ab 1.200/min', ru: 'Ураганная · 400 Н·м с 1 200' },
          realWorldFuel: '9.2–10.6 L/100km',
          tankRange: '63 L (~630 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.7,
            badges: { en: ['Solenoid Injectors', 'Upgrade Charge Pipe'], de: ['Magnet-Injektoren', 'Alu-Chargepipe'], ru: ['Надёжней N54', 'Смени чарджпайп'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Twin-Scroll Turbo (N55B30)', de: '3.0L R6 Twin-Scroll Turbo (N55B30)', ru: '3.0L R6 Twin-Scroll турбо (N55B30)' } },
                  { k: 'displacement', v: '2,979 cc' },
                  { k: 'output', v: { en: '225 kW (306 HP)', de: '225 kW (306 PS)', ru: '225 кВт (306 л.с.)' } }
                ],
                note: { en: 'The smarter everyday 335i — swaps fragile piezo injectors and twin turbos for reliable solenoid injectors and a single twin-scroll unit.', de: 'Der vernünftigere Alltags-335i mit robusteren Magnet-Injektoren und einem einzigen Twin-Scroll-Lader.', ru: 'Более спокойный 335i на каждый день: соленоидные форсунки и одна турбина Twin-Scroll.' }
              },
              forcedInduction: {
                specs: [
                  { k: 'forcedInduction', v: { en: 'Single Twin-Scroll BorgWarner Turbo', de: 'Einzelner Twin-Scroll-Turbolader', ru: 'Одна турбина Twin-Scroll' } },
                  { k: 'boostCooling', v: { en: 'Front-Mount Air-to-Air Intercooler', de: 'Front-Ladeluftkühler', ru: 'Фронтальный интеркулер' } }
                ],
                note: { en: 'Eliminates N54 dual wastegate rattle; fit an aluminum charge pipe preventively to prevent roadside splits.', de: 'Kein Biturbo-Wastegate-Rasseln; vorsorgliche Alu-Chargepipe verhindert geplatzte Ladeluftrohre.', ru: 'Без звона двойных вестгейтов; поставьте алюминиевый чарджпайп для спокойствия.' }
              },
              injection: {
                specs: [
                  { k: 'injectionSystem', v: { en: 'High-Pressure Solenoid Direct Injection', de: 'Hochdruck-Magnetventil-Direkteinspritzung', ru: 'Прямой впрыск (электромагнитные форсунки)' } },
                  { k: 'valveWash', v: { en: '✕ Bypassed (Carbon Cleaning @ 100k)', de: '✕ Keine Spülung (Strahlen ab 100 Tkm)', ru: '✕ Не омываются (чистка к 100 тыс.)' } }
                ],
                note: { en: 'Far cheaper and more reliable long-term than N54/N53 piezo injectors.', de: 'Deutlich günstiger und haltbarer als die Piezo-Injektoren in N54 und N53.', ru: 'Заметно дешевле и долговечнее пьезофорсунок N54/N53.' }
              }
            },
            dossier: {
              en: {
                headline: 'The Smarter Daily 335i — Upgrade Plastic Charge Pipe & Watch OFHG',
                strengths: ['Replaces costly N54 piezo injectors and twin wastegates with simpler hardware.', 'Seamless 400 Nm punch from 1,200 rpm with crisp LCI sound.'],
                watchouts: ['Factory plastic charge pipe cracks at the throttle body flange even on stock cars.', 'Leaking oil filter housing gasket can soften the drive belt and pull it past the front crank seal.'],
                beforeYouBuy: [
                  'Check if an aluminum charge pipe and oil filter housing gasket have already been fitted.',
                  'Inspect the serpentine belt area for any oil mist or fraying edges.',
                  'Ask for electric water pump receipts and strict 10,000 km oil-change stamps.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '10,000 km oil changes & aluminum charge pipe', cost: '€320–€480', ifIgnored: 'Split boost pipe leaves car limping', damageCost: '€550+' },
                  { tier: 'orange', km: '60,000–100,000 km / 3–6 yrs', action: 'OFHG seal, spark plugs & ignition coils', cost: '€520–€820', ifIgnored: 'Belt shredded & ingested into oil pan', damageCost: '€4,500+' },
                  { tier: 'red', km: '100,000–145,000 km / 6–9 yrs', action: 'Electric water pump & thermostat', cost: '€620–€920', ifIgnored: 'Sudden overheating on motorway', damageCost: '€2,500+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Valve cover gasket & walnut-blast intake valves', cost: '€750–€1,200', ifIgnored: 'Oil leaks & boost misfires', damageCost: '€1,800+' },
                  { tier: 'orange', km: '160,000–210,000 km / 10–14 yrs', action: 'Oil pan gasket & ZF 6HP fluid/pan service', cost: '€1,050–€1,650', ifIgnored: 'Harsh shifts & persistent drips', damageCost: '€2,400+' },
                  { tier: 'red', km: '210,000–260,000+ km / 13–17 yrs', action: 'Rod bearing check on tuned/tracked cars & turbo seals', cost: '€1,600–€2,600', ifIgnored: 'Spun bearing under heavy oil starvation', damageCost: '€5,500+' }
                ]
              },
              de: {
                headline: 'Der klügere Alltags-335i — Alu-Chargepipe & Ölfiltergehäuse prüfen',
                strengths: ['Ersetzt anfällige N54-Piezo-Injektoren und Doppelturbos durch solidere Technik.', 'Druckvolle 400 Nm ab 1.200/min mit tollem Sechszylinder-Klang.'],
                watchouts: ['Serienmäßiges Plastik-Ladeluftrohr reißt selbst bei Seriendruck.', 'Ölfiltergehäuse-Leck kann den Keilrippenriemen in den Motor ziehen.'],
                beforeYouBuy: [
                  'Prüfen, ob bereits eine Alu-Chargepipe und eine neue OFHG-Dichtung verbaut wurden.',
                  'Keilrippenriemen-Bereich auf Ölnebel oder ausgefranste Kanten kontrollieren.',
                  'Belege für Wasserpumpe und kurze 10.000-km-Ölwechsel einsehen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 10 Tkm & Alu-Chargepipe', cost: '320–480 €', ifIgnored: 'Geplatztes Rohr → Notlauf', damageCost: '550 €+' },
                  { tier: 'orange', km: '60.000–100.000 km / 3–6 J.', action: 'OFHG-Dichtung, Kerzen & Zündspulen', cost: '520–820 €', ifIgnored: 'Riemen gerissen & eingesaugt', damageCost: '4.500 €+' },
                  { tier: 'red', km: '100.000–145.000 km / 6–9 J.', action: 'Elektrische Wasserpumpe & Thermostat', cost: '620–920 €', ifIgnored: 'Plötzliche Überhitzung', damageCost: '2.500 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Ventildeckel & Walnussstrahlen', cost: '750–1.200 €', ifIgnored: 'Ölverlust & Aussetzer', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '160.000–210.000 km / 10–14 J.', action: 'Ölwannendichtung & ZF-6HP-Ölwechsel', cost: '1.050–1.650 €', ifIgnored: 'Schaltstöße & Ölflecken', damageCost: '2.400 €+' },
                  { tier: 'red', km: '210.000–260.000+ km / 13–17 J.', action: 'Pleuellager bei Tuning prüfen & Turbo-Dichtungen', cost: '1.600–2.600 €', ifIgnored: 'Lagerschaden bei Ölmangel', damageCost: '5.500 €+' }
                ]
              },
              ru: {
                headline: 'Более умный 335i на каждый день — проверьте чарджпайп и стакан фильтра',
                strengths: ['Надёжнее N54 благодаря соленоидным форсункам и одной турбине Twin-Scroll.', 'Мощнейшие 400 Н·м уже с 1 200 об/мин и породистый звук R6.'],
                watchouts: ['Заводской пластиковый чарджпайп трескается даже на стоковом давлении.', 'Течь прокладки стакана фильтра грозит затягиванием ремня в двигатель.'],
                beforeYouBuy: [
                  'Проверьте, установлен ли алюминиевый чарджпайп и менялась ли прокладка стакана фильтра.',
                  'Осмотрите приводной ремень на наличие масла и бахромы.',
                  'Спросите чеки на электропомпу и интервалы замены масла (10 тыс. км).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло каждые 10 тыс. км и алюм. чарджпайп', cost: '€320–480', ifIgnored: 'Лопнет пайп и уйдёт в аварию', damageCost: '€550+' },
                  { tier: 'orange', km: '60–100 тыс. км / 3–6 лет', action: 'Прокладка стакана фильтра, свечи и катушки', cost: '€520–820', ifIgnored: 'Ремень затянет внутрь мотора', damageCost: '€4 500+' },
                  { tier: 'red', km: '100–145 тыс. км / 6–9 лет', action: 'Электропомпа и термостат', cost: '€620–920', ifIgnored: 'Внезапный перегрев', damageCost: '€2 500+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Прокладка крышки и чистка впуска орехом', cost: '€750–1 200', ifIgnored: 'Течи масла и пропуски', damageCost: '€1 800+' },
                  { tier: 'orange', km: '160–210 тыс. км / 10–14 лет', action: 'Прокладка поддона и масло с поддоном ZF', cost: '€1 050–1 650', ifIgnored: 'Толчки АКПП и течи', damageCost: '€2 400+' },
                  { tier: 'red', km: '210–260+ тыс. км / 13–17 лет', action: 'Проверка вкладышей (после тюнинга) и турбины', cost: '€1 600–2 600', ifIgnored: 'Проворот вкладышей', damageCost: '€5 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['ZF 6HP21 Std.', 'Manual Sought-After'], de: ['ZF 6HP21 Serie', 'Schalter begehrt'], ru: ['ZF 6HP21 база', 'МКПП ценятся'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.7, badges: { en: ['CIC iDrive Std.', 'Watch FRM Module'], de: ['CIC-iDrive Serie', 'FRM-Modul prüfen'], ru: ['CIC iDrive база', 'Проверь FRM'] } },
          rideNoiseComfort: { score: 7.8, badges: { en: ['Refined LCI Cruiser', 'Twin-Pipe Note'], de: ['Souveräner LCI', 'Sport-Klang'], ru: ['Собранный рест', 'Красивый звук'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Driver-Focused', 'Sport Seats Common'], de: ['Fahrerorientiert', 'Oft Sportsitze'], ru: ['Кокпит водителя', 'Часто спорт-кресла'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.9, badges: { en: ['1,700 kg Braked', '75 kg Roof Load'], de: ['1.700 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 700 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 9.5, badges: { en: ['5.7s 0–100 km/h', '250 km/h Vmax'], de: ['5,7s 0–100 km/h', '250 km/h Vmax'], ru: ['5,7с до 100 км/ч', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm @ 1,200', 'Zero-Lag Surge'], de: ['400 Nm ab 1.200', 'Sofort-Schub'], ru: ['400 Н·м с 1 200', 'Без турбоямы'] } },
          handlingAgility: { score: 9.0, badges: { en: ['50:50 Balance', 'Hydraulic Steering'], de: ['50:50-Balance', 'Hydraulik-Lenkung'], ru: ['Баланс 50:50', 'Гидроусилитель'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['348 mm 335i Discs', '~34.8m 100–0'], de: ['348-mm-335i-Bremse', '~34,8m 100–0'], ru: ['Диски 348 мм', '~34,8м 100–0'] } },
          efficiencyFuel: { score: 3.7, badges: { en: ['9.2–10.6 L/100km', '630 km Range'], de: ['9,2–10,6 L/100km', '630 km Reichweite'], ru: ['9,2–10,6 л/100 км', 'Запас 630 км'] } },
          taxInsuranceNorm: { score: 4.5, badges: { en: ['Euro 5 · 306 HP', 'High Ins. Tier'], de: ['Euro 5 · 306 PS', 'Hohe Vers.'], ru: ['Euro 5 · 306 л.с.', 'Высокий налог'] } },
          maintenanceRepairCosts: {
            score: 6.5,
            badges: { en: ['Lower Than N54', 'Preventive OFHG'], de: ['Günstiger als N54', 'OFHG beachten'], ru: ['Дешевле N54', 'Стакан фильтра'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Spark plugs & ignition coil refresh', de: 'Zündkerzen & Zündspulen erneuern', ru: 'Замена свечей и катушек зажигания' }, cost: '€360–€580' },
                { when: { en: 'Preventive Upgrade', de: 'Vorsorgliches Upgrade', ru: 'Превентивный апгрейд' }, action: { en: 'Aluminum charge pipe + OFHG gasket', de: 'Alu-Chargepipe & OFHG-Dichtung', ru: 'Алюминиевый чарджпайп и прокладка OFHG' }, cost: '€480–€820' }
              ],
              critical: [
                { when: { en: '100,000–145,000 km', de: '100.000–145.000 km', ru: '100–145 тыс. км' }, action: { en: 'Electric water pump & thermostat', de: 'Elektrische Wasserpumpe & Thermostat', ru: 'Электропомпа и термостат' }, cost: '€620–€920', risk: { en: 'Sudden overheating on motorway', de: 'Überhitzung auf Autobahn', ru: 'Перегрев на трассе' }, damage: '€2,500–€3,800' },
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Oil filter housing gasket before belt slips', de: 'OFHG-Dichtung vor Riemenschaden', ru: 'Прокладка стакана фильтра до обрыва ремня' }, cost: '€320–€540', risk: { en: 'Belt sucked through front crank seal', de: 'Riemen in Kurbelwellendichtring gezogen', ru: 'Ремень затянет в мотор' }, damage: '€4,500–€6,500' }
              ]
            }
          },
          depreciationResale: { score: 8.4, badges: { en: ['Top Non-M E90', 'Very High Demand'], de: ['Top-LCI-335i', 'Sehr wertstabil'], ru: ['Топ рест 335i', 'Высокий спрос'] } }
        }
      },
      {
        id: '316d-n47-116',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: 'diesel-n47',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 116,
        drivetrain: 'RWD',
        engineBadge: '316d (2.0L N47) • 116 HP',
        engineSubLabel: {
          en: 'N47D20U0 Turbo-Diesel (09/2009–12/2011) • 6-MT • 260 Nm',
          de: 'N47D20U0 Turbodiesel (09/2009–12/2011) • 6-Gang • 260 Nm',
          ru: 'N47D20U0 Турбодизель (09/2009–12/2011) • 6-МКПП • 260 Н·м'
        },
        originalMsrp: { en: '€30,650 New', de: '30.650 € Neu', ru: '€30 650 новый' },
        estUsedPrice: '€6,700',
        perkLabel: { en: 'Ultra-Frugal Commuter • 1,170+ km Range', de: 'Spar-Diesel • 1.170+ km Reichweite', ru: 'Сверхэкономный • Запас 1 170+ км' },
        remarkablePositives: {
          en: [
            'Real-world 4.8–5.6 L/100km yields 1,170+ km tank range',
            'Under-stressed 116 HP tune shares tough 2.0L hardware',
            'Low road tax and Euro 5 diesel access in most EU cities',
            'Full 50:50 rear-drive balance and crisp 6-speed manual',
            'Attractive used price for late LCI facelift styling'
          ],
          de: [
            'Real 4,8–5,6 L/100km ermöglichen 1.170+ km Reichweite',
            'Schonende 116-PS-Auslegung auf robuster 2,0L-Basis',
            'Niedrige Steuer & Euro-5-Diesel für viele Pendelstrecken',
            'Volle 50:50-Heckantriebs-Balance und knackige 6-Gang',
            'Attraktiver Preis für das späte LCI-Facelift'
          ],
          ru: [
            'Расход 4,8–5,6 л/100 км и запас хода 1 170+ км',
            'Дефорсированная 116-сильная настройка бережёт 2.0L мотор',
            'Низкий налог и допуск Euro 5 в городах',
            'Настоящий баланс 50:50 и чёткая 6-МКПП',
            'Выгодная цена за свежий рестайлинг LCI'
          ]
        },
        notableNegatives: {
          en: [
            'Still carries the costly rear-mounted N47 timing chain',
            'Modest 10.9s 0–100 km/h sprint when fully loaded',
            'DPF and EGR clog quickly on short city commutes',
            'Often ordered with sparse base fleet equipment',
            'Tight rear legroom and optional folding rear seat'
          ],
          de: [
            'Hat weiterhin die teure rückseitige N47-Steuerkette',
            'Gemütliche 10,9 s auf 100 km/h bei voller Beladung',
            'DPF und AGR leiden schnell unter viel Kurzstrecke',
            'Oft sehr schlichte Flotten-Ausstattung im Gebrauchtmarkt',
            'Knapper Fondplatz und Klappbank nur optional'
          ],
          ru: [
            'Всё та же дорогая задняя цепь ГРМ семейства N47',
            'Скромный разгон 10,9 с до 100 км/ч с пассажирами',
            'DPF и EGR быстро забиваются в городских пробках',
            'Часто встречаются бедные корпоративные комплектации',
            'Тесно сзади, складная спинка только опция'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel (N47D20U0)', de: '2.0L Reihenvierzylinder Turbodiesel (N47)', ru: '2.0L R4 Турбодизель (N47D20U0)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,400 kg',
          sprint0100: '10.9 s',
          topSpeed: '202 km/h',
          peakTorque: '260 Nm @ 1,750 rpm',
          passingPunch: { en: 'Adequate · Frugal Highway Cruiser', de: 'Ordentlich · Ruhiger Langstrecken-Gleiter', ru: 'Умеренная · Для спокойной трассы' },
          realWorldFuel: '4.8–5.6 L/100km',
          tankRange: '61 L (~1,170 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 6.3,
            badges: { en: ['Check Rear Chain', 'Gentle 116 HP Tune'], de: ['Hintere Kette prüfen', 'Schonende 116 PS'], ru: ['Проверь заднюю цепь', 'Мягкая прошивка'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo-Diesel (N47D20U0)', de: '2.0L R4 Turbodiesel (N47D20U0)', ru: '2.0L R4 турбодизель (N47D20U0)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '85 kW (116 HP)', de: '85 kW (116 PS)', ru: '85 кВт (116 л.с.)' } }
                ],
                note: { en: 'Software-detuned 2.0L N47 offers ultra-low fuel bills, but shares the rear timing chain layout.', de: 'Softwareseitig gedrosselter 2,0L-N47 mit Minimalverbrauch — hintere Steuerkette trotzdem prüfen.', ru: 'Дефорсированный 2.0L N47 крайне экономичен, но заднюю цепь ГРМ проверять обязательно.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Ultra-Frugal 116 HP Diesel — Still Inspect the Rear N47 Chain',
                strengths: ['Detuned 260 Nm output places minimal stress on clutch, turbo, and driveline.', 'Delivers 1,170+ km real range per fill-up on steady commutes.'],
                watchouts: ['Shares the firewall-side N47 timing chain requiring engine/box removal when worn.', 'Many fleet examples saw long 30,000 km oil intervals.'],
                beforeYouBuy: [
                  'Listen dead cold near the firewall for metallic scraping or ticking from the chain.',
                  'Verify documented timing chain work or strict 12–15k km oil-change history.',
                  'Check tailpipe cleanliness to rule out clogged or gutted particulate filters.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12–15k km oil changes (halve factory interval)', cost: '€175–€240', ifIgnored: 'Premature timing chain wear', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '60,000–110,000 km / 3–6 yrs', action: 'Fuel filter, glow plugs & pulley inspection', cost: '€230–€360', ifIgnored: 'Cold-start faults & belt wear', damageCost: '€800+' },
                  { tier: 'orange', km: '110,000–150,000 km / 6–9 yrs', action: 'EGR cleaning & crankcase breather check', cost: '€220–€380', ifIgnored: 'Intake soot buildup & rough idle', damageCost: '€750+' },
                  { tier: 'red', km: '150,000–195,000 km / 8–12 yrs', action: 'Preventive timing chain kit if noisy', cost: '€1,500–€2,400', ifIgnored: 'Snapped chain wrecks valves', damageCost: '€4,500–€6,500' },
                  { tier: 'orange', km: '185,000–225,000 km / 10–14 yrs', action: 'DPF ash cleaning & clutch/DMF kit', cost: '€1,050–€1,650', ifIgnored: 'Limp mode & vibration', damageCost: '€2,100+' },
                  { tier: 'red', km: '225,000–270,000+ km / 12–16 yrs', action: 'Turbo & high-pressure fuel pump check', cost: '€950–€1,750', ifIgnored: 'Metal debris ruins fuel rail', damageCost: '€3,500+' }
                ]
              },
              de: {
                headline: 'Ultra-sparsamer 116-PS-Diesel — Hintere N47-Kette trotzdem prüfen',
                strengths: ['Schonende 260 Nm entlasten Kupplung, Zweimassenschwungrad und Turbolader.', 'Über 1.170 km Reichweite pro Tankfüllung im Alltag.'],
                watchouts: ['Dieselbe spritzwandseitige N47-Steuerkette wie bei 318d/320d.', 'Ehemalige Flottenwagen liefen oft mit langen 30.000-km-Ölintervallen.'],
                beforeYouBuy: [
                  'Kaltstart an der Spritzwand auf metallisches Schaben oder Tickern abhören.',
                  'Rechnungen für Kettenwechsel oder kurze 15.000-km-Ölwechsel verlangen.',
                  'Endrohr auf Ruß prüfen (Hinweis auf defekten DPF).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Ölwechsel alle 12–15 Tkm', cost: '175–240 €', ifIgnored: 'Schnellerer Kettenverschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '60.000–110.000 km / 3–6 J.', action: 'Kraftstofffilter & Glühkerzen', cost: '230–360 €', ifIgnored: 'Kaltstartprobleme', damageCost: '800 €+' },
                  { tier: 'orange', km: '110.000–150.000 km / 6–9 J.', action: 'AGR reinigen & Entlüftung prüfen', cost: '220–380 €', ifIgnored: 'Starke Ansaugverkokung', damageCost: '750 €+' },
                  { tier: 'red', km: '150.000–195.000 km / 8–12 J.', action: 'Steuerketten-Satz bei Geräuschen', cost: '1.500–2.400 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '4.500–6.500 €' },
                  { tier: 'orange', km: '185.000–225.000 km / 10–14 J.', action: 'DPF-Reinigung & Kupplung/ZMS', cost: '1.050–1.650 €', ifIgnored: 'Notlauf & Vibrationen', damageCost: '2.100 €+' },
                  { tier: 'red', km: '225.000–270.000+ km / 12–16 J.', action: 'Turbo & Hochdruckpumpe prüfen', cost: '950–1.750 €', ifIgnored: 'Späne im Kraftstoffsystem', damageCost: '3.500 €+' }
                ]
              },
              ru: {
                headline: 'Сверхэкономный дизель 116 л.с. — всё равно проверяйте цепь N47',
                strengths: ['Щадящие 260 Н·м берегут сцепление, маховик и турбину.', 'Более 1 170 км хода на одном баке на трассе.'],
                watchouts: ['Та же задняя цепь ГРМ N47, что на 318d и 320d.', 'Корпоративные машины часто ездили с интервалом масла 30 тыс. км.'],
                beforeYouBuy: [
                  'На холодную послушайте у моторного щита отсутствие шарканья цепи.',
                  'Спросите чеки на замену цепи или частые ТО (12–15 тыс. км).',
                  'Проверьте выхлопную трубу на чёрную сажу (здоровье DPF).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло каждые 12–15 тыс. км', cost: '€175–240', ifIgnored: 'Износ цепи ГРМ', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '60–110 тыс. км / 3–6 лет', action: 'Топливный фильтр и свечи накала', cost: '€230–360', ifIgnored: 'Плохой зимний пуск', damageCost: '€800+' },
                  { tier: 'orange', km: '110–150 тыс. км / 6–9 лет', action: 'Чистка EGR и вентиляция картера', cost: '€220–380', ifIgnored: 'Нагар во впуске', damageCost: '€750+' },
                  { tier: 'red', km: '150–195 тыс. км / 8–12 лет', action: 'Замена задних цепей ГРМ N47', cost: '€1 500–2 400', ifIgnored: 'Обрыв цепи', damageCost: '€4 500–6 500' },
                  { tier: 'orange', km: '185–225 тыс. км / 10–14 лет', action: 'Чистка DPF и сцепление/ДММ', cost: '€1 050–1 650', ifIgnored: 'Аварийный режим', damageCost: '€2 100+' },
                  { tier: 'red', km: '225–270+ тыс. км / 12–16 лет', action: 'Ревизия турбины и ТНВД', cost: '€950–1 750', ifIgnored: 'Стружка в топливной', damageCost: '€3 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.4, badges: { en: ['Crisp GS6 6-MT', 'Manual Only'], de: ['Präzise 6-Gang', 'Nur Schalter'], ru: ['Чёткая 6-МКПП', 'Только механика'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.7, badges: { en: ['Watch FRM Module', 'CIC Beats CCC'], de: ['FRM-Modul prüfen', 'CIC top'], ru: ['Проверь FRM', 'CIC лучше CCC'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Quiet Autobahn', 'Firm on Runflats'], de: ['Ruhige Autobahn', 'Straff mit Runflat'], ru: ['Тихая трасса', 'Жёстко на Runflat'] } },
          interiorQualityFeatures: { score: 7.4, badges: { en: ['Driver-Focused', 'Often Basic Trim'], de: ['Fahrerorientiert', 'Oft Basis-Linie'], ru: ['Кокпит водителя', 'Часто база'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.2, badges: { en: ['1,400 kg Braked', '75 kg Roof Load'], de: ['1.400 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 400 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 5.6, badges: { en: ['10.9s 0–100 km/h', '202 km/h Vmax'], de: ['10,9s 0–100 km/h', '202 km/h Vmax'], ru: ['10,9с до 100 км/ч', '202 км/ч'] } },
          midRangeTorquePassing: { score: 6.9, badges: { en: ['260 Nm @ 1,750', 'Calm Cruise'], de: ['260 Nm ab 1.750', 'Entspannte Tour'], ru: ['260 Н·м с 1 750', 'Спокойная трасса'] } },
          handlingAgility: { score: 8.9, badges: { en: ['50:50 Balance', 'Hydraulic Steering'], de: ['50:50-Balance', 'Hydraulik-Lenkung'], ru: ['Баланс 50:50', 'Гидроусилитель'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Linear Pedal'], de: ['4× Scheiben · ~35,5m', 'Feines Pedal'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 8.4, badges: { en: ['4.8–5.6 L/100km', '1,170 km Range'], de: ['4,8–5,6 L/100km', '1.170 km Reichweite'], ru: ['4,8–5,6 л/100 км', 'Запас 1 170 км'] } },
          taxInsuranceNorm: { score: 7.3, badges: { en: ['Euro 5 Diesel', 'Lower Ins. Tier'], de: ['Euro-5-Diesel', 'Günstige Vers.'], ru: ['Euro 5 Дизель', 'Ниже страховка'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['Chain Cost Risk', 'Low Fuel Bills'], de: ['Ketten-Risiko', 'Wenig Spritkosten'], ru: ['Риск цепи', 'Низкий расход'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Diesel fuel filter, breather & coolant check', de: 'Kraftstofffilter, Entlüftung & Kühlmittel', ru: 'Топливный фильтр, сапун и антифриз' }, cost: '€210–€330' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Crankshaft harmonic balancer & belt', de: 'Schwingungsdämpfer & Riemen', ru: 'Демпфер коленвала и ремень' }, cost: '€410–€650' }
              ],
              critical: [
                { when: { en: '150,000–195,000 km', de: '150.000–195.000 km', ru: '150–195 тыс. км' }, action: { en: 'N47 rear timing chain kit', de: 'N47-Steuerkettensatz hinten wechseln', ru: 'Замена задней цепи ГРМ N47' }, cost: '€1,500–€2,400', risk: { en: 'Chain snap ruins engine valves', de: 'Kettenriss mit Motorschaden', ru: 'Обрыв цепи' }, damage: '€4,500–€6,500' },
                { when: { en: '165,000–220,000 km', de: '165.000–220.000 km', ru: '165–220 тыс. км' }, action: { en: 'DPF ash cleaning & EGR cooler check', de: 'DPF-Reinigung & AGR-Kühler', ru: 'Чистка DPF и охладитель EGR' }, cost: '€480–€920', risk: { en: 'Backpressure damages turbo', de: 'Gegendruck schädigt Turbo', ru: 'Противодавление убивает турбину' }, damage: '€1,800–€2,600' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Frugal Fleet Star', 'Steady Demand'], de: ['Beliebter Spar-3er', 'Stabile Nachfrage'], ru: ['Спрос экономов', 'Ровная цена'] } }
        }
      },
      {
        id: '318d-m47-122',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: 'diesel-m47',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 122,
        drivetrain: 'RWD',
        engineBadge: '318d (2.0L M47) • 122 HP',
        engineSubLabel: {
          en: 'M47D20TU2UL Turbo-Diesel (09/2005–08/2007) • 6-MT • 280 Nm',
          de: 'M47D20TU2UL Turbodiesel (09/2005–08/2007) • 6-Gang • 280 Nm',
          ru: 'M47D20TU2UL Турбодизель (09/2005–08/2007) • 6-МКПП • 280 Н·м'
        },
        originalMsrp: { en: '€29,350 New', de: '29.350 € Neu', ru: '€29 350 новый' },
        estUsedPrice: '€5,200',
        perkLabel: { en: 'Front Duplex Chain • Cast-Iron Reliability', de: 'Vordere Duplex-Kette • Grauguss-Dauerläufer', ru: 'Передняя цепь • Чугунный долгожитель' },
        remarkablePositives: {
          en: [
            'Cast-iron block with bulletproof front duplex timing chain',
            'Many 318d units omit problematic intake swirl flaps',
            'Affordable entry price and 1,050+ km highway range',
            'Under-stressed 280 Nm torque protects clutch and turbo',
            'Classic 50:50 E90 chassis and hydraulic steering'
          ],
          de: [
            'Graugussblock mit robuster vorderer Duplex-Kette',
            'Viele 318d kommen ohne anfällige Drallklappen aus',
            'Sehr günstiger Einstieg und 1.050+ km Reichweite',
            'Schonende 280 Nm entlasten Kupplung und Turbolader',
            'Echtes 50:50-E90-Fahrwerk mit hydraulischer Lenkung'
          ],
          ru: [
            'Чугунный блок с вечной передней двухрядной цепью',
            'Многие 318d не имеют проблемных вихревых заслонок',
            'Доступная цена и запас хода 1 050+ км',
            'Мягкие 280 Н·м берегут сцепление и турбину',
            'Эталонная развесовка 50:50 и гидроусилитель'
          ]
        },
        notableNegatives: {
          en: [
            'Euro 4 diesel restricts some urban low-emission zones',
            'Leisurely 10.6s sprint compared to 320d models',
            'Failed thermostats block DPF regeneration over time',
            'Older CCC iDrive unit fails more often than LCI CIC',
            'Tight rear legroom and optional folding rear seat'
          ],
          de: [
            'Euro-4-Diesel schränkt manche Umweltzonen ein',
            'Gemütliche 10,6 s Sprint im Vergleich zum 320d',
            'Defekte Thermostate verhindern DPF-Regeneration',
            'Älteres CCC-iDrive anfälliger als LCI-CIC',
            'Knapper Fondplatz und Klappbank nur optional'
          ],
          ru: [
            'Норма Euro 4 ограничивает часть эко-зон',
            'Неспешные 10,6 с до 100 км/ч на фоне 320d',
            'Термостаты часто мешают прожигу DPF',
            'Ранний CCC iDrive менее надёжен, чем CIC',
            'Тесно сзади, складная спинка только опция'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel (M47D20TU2)', de: '2.0L Reihenvierzylinder Turbodiesel (M47)', ru: '2.0L R4 Турбодизель (M47D20TU2)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,600 kg',
          sprint0100: '10.6 s',
          topSpeed: '206 km/h',
          peakTorque: '280 Nm @ 1,750 rpm',
          passingPunch: { en: 'Steady · Relaxed Highway Torque', de: 'Solide · Entspanntes Reisetempo', ru: 'Ровная · Спокойный крейсер' },
          realWorldFuel: '5.4–6.2 L/100km',
          tankRange: '61 L (~1,050 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.4,
            badges: { en: ['Front Duplex Chain', 'Often No Swirl Flaps'], de: ['Vordere Duplex-Kette', 'Oft ohne Drallklappen'], ru: ['Передняя цепь', 'Часто без заслонок'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo-Diesel (M47D20TU2)', de: '2.0L R4 Turbodiesel (M47D20TU2)', ru: '2.0L R4 турбодизель (M47D20TU2)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '90 kW (122 HP)', de: '90 kW (122 PS)', ru: '90 кВт (122 л.с.)' } }
                ],
                note: { en: 'Arguably the single most unbreakable 4-cylinder engine in the E90 lineup.', de: 'Wohl der robusteste Vierzylinder-Motor in der gesamten E90-Baureihe.', ru: 'Пожалуй, самый неубиваемый 4-цилиндровый мотор в истории E90.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Unbreakable Pre-LCI Workhorse — Zero N47 Chain or Swirl Flap Drama',
                strengths: ['Front duplex timing chain lasts the life of the car.', 'Gentle 122 HP tune and frequent swirl-flap deletion make 400,000+ km common.'],
                watchouts: ['Check both main and EGR thermostats reach 88–90 °C.', 'Replace crankcase breather filter with the updated vortex unit.'],
                beforeYouBuy: [
                  'Confirm coolant temperature climbs cleanly to 88–90 °C on a test drive.',
                  'Ask if the updated vortex crankcase breather and thermostat have been installed.',
                  'Inspect rear subframe and brake lines for road-salt corrosion.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–4 yrs', action: '15,000 km oil changes & vortex breather', cost: '€165–€240', ifIgnored: 'Excess turbo oil seal pressure', damageCost: '€850+' },
                  { tier: 'yellow', km: '60,000–120,000 km / 4–7 yrs', action: 'Main & EGR thermostats plus fuel filter', cost: '€200–€320', ifIgnored: 'Blocks DPF regeneration', damageCost: '€900–€1,400' },
                  { tier: 'orange', km: '120,000–170,000 km / 7–11 yrs', action: 'Glow plugs, controller & belt inspection', cost: '€260–€420', ifIgnored: 'Hard winter cold starts', damageCost: '€600+' },
                  { tier: 'orange', km: '170,000–220,000 km / 10–14 yrs', action: 'Crank pulley damper & manual clutch/DMF', cost: '€850–€1,350', ifIgnored: 'Belt throw or clutch chatter', damageCost: '€1,600+' },
                  { tier: 'orange', km: '220,000–265,000 km / 13–17 yrs', action: 'Turbo actuator / cartridge check', cost: '€620–€1,050', ifIgnored: 'Gradual boost drop', damageCost: '€1,400+' },
                  { tier: 'red', km: '265,000–320,000+ km / 16–20 yrs', action: 'DPF cleaning & front/rear suspension arms', cost: '€750–€1,250', ifIgnored: 'MOT emissions & tyre wear', damageCost: '€1,800+' }
                ]
              },
              de: {
                headline: 'Unverwüstlicher Vor-LCI-Diesel — Ohne N47-Kettenrisiko',
                strengths: ['Vordere Duplex-Steuerkette hält ein Autoleben lang.', 'Sanfte 122 PS und oft fehlende Drallklappen ermöglichen 400.000+ km.'],
                watchouts: ['Haupt- und AGR-Thermostat müssen 88–90 °C erreichen.', 'Kurbelgehäuseentlüftung gegen Zyklon-Filter tauschen.'],
                beforeYouBuy: [
                  'Bei Probefahrt konstante 88–90 °C Kühlmitteltemperatur prüfen.',
                  'Nachfragen, ob Zyklon-Entlüftung und Thermostate erneuert wurden.',
                  'Hinterachsträger und Bremsleitungen auf Streusalz-Rost ableuchten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–4 J.', action: 'Öl alle 15 Tkm & Zyklon-Entlüftung', cost: '165–240 €', ifIgnored: 'Überdruck an Turbo-Dichtungen', damageCost: '850 €+' },
                  { tier: 'yellow', km: '60.000–120.000 km / 4–7 J.', action: 'Haupt- & AGR-Thermostat + Filter', cost: '200–320 €', ifIgnored: 'DPF regeneriert nicht', damageCost: '900–1.400 €' },
                  { tier: 'orange', km: '120.000–170.000 km / 7–11 J.', action: 'Glühkerzen & Steuergerät', cost: '260–420 €', ifIgnored: 'Schwerer Winterstart', damageCost: '600 €+' },
                  { tier: 'orange', km: '170.000–220.000 km / 10–14 J.', action: 'Schwingungsdämpfer & Kupplung/ZMS', cost: '850–1.350 €', ifIgnored: 'Riemenabwurf / Ruckeln', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '220.000–265.000 km / 13–17 J.', action: 'Turbolader-Prüfung / Steller', cost: '620–1.050 €', ifIgnored: 'Leistungsverlust', damageCost: '1.400 €+' },
                  { tier: 'red', km: '265.000–320.000+ km / 16–20 J.', action: 'DPF-Reinigung & Achslager', cost: '750–1.250 €', ifIgnored: 'AU-Mangel / Reifenverschleiß', damageCost: '1.800 €+' }
                ]
              },
              ru: {
                headline: 'Неубиваемый дорест 318d — без проблем цепи N47',
                strengths: ['Передняя двухрядная цепь служит весь срок жизни мотора.', 'Щадящие 122 л.с. и отсутствие заслонок дают ресурс 400 000+ км.'],
                watchouts: ['Оба термостата обязаны прогревать мотор до 88–90 °C.', 'Установите обновлённый циклонный маслоотделитель.'],
                beforeYouBuy: [
                  'Проверьте, что температура ОЖ уверенно выходит на 88–90 °C.',
                  'Уточните замену термостатов и вентиляции картера.',
                  'Осмотрите задний подрамник и тормозные трубки снизу.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–4 г.', action: 'Масло каждые 15 тыс. км и циклонный сапун', cost: '€165–240', ifIgnored: 'Течи сальников турбины', damageCost: '€850+' },
                  { tier: 'yellow', km: '60–120 тыс. км / 4–7 лет', action: 'Оба термостата и топливный фильтр', cost: '€200–320', ifIgnored: 'Срыв прожига DPF', damageCost: '€900–1 400' },
                  { tier: 'orange', km: '120–170 тыс. км / 7–11 лет', action: 'Свечи накала и блок розжига', cost: '€260–420', ifIgnored: 'Тяжёлый зимний старт', damageCost: '€600+' },
                  { tier: 'orange', km: '170–220 тыс. км / 10–14 лет', action: 'Демпфер коленвала и сцепление/ДММ', cost: '€850–1 350', ifIgnored: 'Сброс ремня / вибрации', damageCost: '€1 600+' },
                  { tier: 'orange', km: '220–265 тыс. км / 13–17 лет', action: 'Ревизия турбины и актуатора', cost: '€620–1 050', ifIgnored: 'Потеря тяги', damageCost: '€1 400+' },
                  { tier: 'red', km: '265–320+ тыс. км / 16–20 лет', action: 'Чистка DPF и обновление рычагов', cost: '€750–1 250', ifIgnored: 'Провал техосмотра', damageCost: '€1 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.4, badges: { en: ['Sturdy GS6 6-MT', 'Manual Only'], de: ['Robuste 6-Gang', 'Nur Schalter'], ru: ['Крепкая 6-МКПП', 'Только механика'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.4, badges: { en: ['Older CCC iDrive', 'Watch FRM Module'], de: ['Älteres CCC-iDrive', 'FRM-Modul prüfen'], ru: ['Ранний CCC iDrive', 'Проверь FRM'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Firm on Runflats', 'Slightly Gruffer'], de: ['Straff auf Runflat', 'Etwas kerniger'], ru: ['Жёстко на Runflat', 'Шумнее N47'] } },
          interiorQualityFeatures: { score: 7.3, badges: { en: ['Solid Pre-LCI', 'Physical Controls'], de: ['Solider Vor-LCI', 'Echte Tasten'], ru: ['Крепкий дорест', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.7, badges: { en: ['1,600 kg Braked', '75 kg Roof Load'], de: ['1.600 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 600 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 5.8, badges: { en: ['10.6s 0–100 km/h', '206 km/h Vmax'], de: ['10,6s 0–100 km/h', '206 km/h Vmax'], ru: ['10,6с до 100 км/ч', '206 км/ч'] } },
          midRangeTorquePassing: { score: 7.2, badges: { en: ['280 Nm @ 1,750', 'Steady Pull'], de: ['280 Nm ab 1.750', 'Solider Durchzug'], ru: ['280 Н·м с 1 750', 'Ровная тяга'] } },
          handlingAgility: { score: 8.8, badges: { en: ['50:50 Balance', 'Hydraulic Steering'], de: ['50:50-Balance', 'Hydraulik-Lenkung'], ru: ['Баланс 50:50', 'Гидроусилитель'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Linear Pedal'], de: ['4× Scheiben · ~35,5m', 'Feines Pedal'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 7.8, badges: { en: ['5.4–6.2 L/100km', '1,050 km Range'], de: ['5,4–6,2 L/100km', '1.050 km Reichweite'], ru: ['5,4–6,2 л/100 км', 'Запас 1 050 км'] } },
          taxInsuranceNorm: { score: 6.7, badges: { en: ['Euro 4 Diesel', 'Modest Ins.'], de: ['Euro-4-Diesel', 'Faire Vers.'], ru: ['Euro 4 Дизель', 'Выше налог'] } },
          maintenanceRepairCosts: {
            score: 8.1,
            badges: { en: ['No Rear Chain Bill', 'Cheap Upkeep'], de: ['Kein Kettenrisiko', 'Günstiger Unterhalt'], ru: ['Без риска цепи', 'Дёшево в сервисе'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Main & EGR thermostats plus vortex breather', de: 'Haupt- & AGR-Thermostat plus Entlüftung', ru: 'Оба термостата и сапун' }, cost: '€200–€320' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & drive belt', de: 'Schwingungsdämpfer & Riemen', ru: 'Демпфер коленвала и ремень' }, cost: '€380–€600' }
              ],
              critical: [
                { when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' }, action: { en: 'Glow plugs & controller relay', de: 'Glühkerzen & Glühsteuergerät', ru: 'Свечи накала и реле розжига' }, cost: '€260–€420', risk: { en: 'Failed winter starts & DPF blockage', de: 'Kaltstartprobleme & DPF-Störung', ru: 'Тяжёлый пуск и сбой DPF' }, damage: '€900–€1,400' },
                { when: { en: '200,000–260,000 km', de: '200.000–260.000 km', ru: '200–260 тыс. км' }, action: { en: 'Turbocharger core / actuator refresh', de: 'Turbolader-Rumpfgruppe / Steller', ru: 'Картридж турбины / актуатор' }, cost: '€620–€1,050', risk: { en: 'Oil seepage or sudden boost loss', de: 'Ölleck oder Leistungsverlust', ru: 'Утечка масла или потеря тяги' }, damage: '€1,400–€2,200' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Bulletproof Entry', 'Bottomed Out'], de: ['Dauerläufer-Basis', 'Preisboden erreicht'], ru: ['Надёжный вход', 'Стабильный спрос'] } }
        }
      },
      {
        id: '318d-n47-143',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€7,500',
            specOverrides: { sprint0100: '9.3 s', topSpeed: '210 km/h', realWorldFuel: '5.4–6.2 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.4, badges: { en: ['9.3s 0–100 km/h', '210 km/h Vmax'], de: ['9,3s 0–100 km/h', '210 km/h Vmax'], ru: ['9,3с до 100 км/ч', '210 км/ч'] } },
              efficiencyFuel: { score: 7.8, badges: { en: ['5.4–6.2 L/100km', '1,050 km Range'], de: ['5,4–6,2 L/100km', '1.050 km Reichweite'], ru: ['5,4–6,2 л/100 км', 'Запас 1 050 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-n47',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 143,
        drivetrain: 'RWD',
        engineBadge: '318d (2.0L N47) • 143 HP',
        engineSubLabel: {
          en: 'N47D20 Turbo-Diesel (09/2007–12/2011) • 6-MT • 320 Nm',
          de: 'N47D20 Turbodiesel (09/2007–12/2011) • 6-Gang • 320 Nm',
          ru: 'N47D20 Турбодизель (09/2007–12/2011) • 6-МКПП • 320 Н·м'
        },
        originalMsrp: { en: '€31,950 New', de: '31.950 € Neu', ru: '€31 950 новый' },
        estUsedPrice: '€7,100',
        perkLabel: { en: 'German Fleet Bestseller • 320 Nm • 1,150 km', de: 'Flotten-Bestseller • 320 Nm • 1.150 km', ru: 'Хит продаж • 320 Н·м • 1 150 км' },
        remarkablePositives: {
          en: [
            'Huge German supply with broad choice of LCI trims',
            'Real-world 4.9–5.7 L/100km yields 1,150+ km range',
            'Strong 320 Nm torque feels quicker than 143 HP suggests',
            '50:50 rear-drive balance and crisp hydraulic steering',
            'Clean Euro 5 diesel access across most EU regions'
          ],
          de: [
            'Riesiges deutsches Angebot in allen LCI-Varianten',
            'Sparsame 4,9–5,7 L/100km für 1.150+ km Reichweite',
            'Souveräne 320 Nm wirken kräftiger als 143 PS',
            '50:50-Balance und direkte hydraulische Lenkung',
            'Euro-5-Diesel mit günstiger Pendler-Bilanz'
          ],
          ru: [
            'Огромный выбор на рынке в любых комплектациях',
            'Реальные 4,9–5,7 л/100 км и запас хода 1 150+ км',
            'Уверенные 320 Н·м едут ощутимо бодрее 143 л.с.',
            'Баланс 50:50 и точный гидроусилитель руля',
            'Чистый Euro 5 и доступные запчасти'
          ]
        },
        notableNegatives: {
          en: [
            'Costly rear-mounted N47 timing chain (€1,500–€2,400)',
            'Early 2007–2009 builds especially prone to chain wear',
            'DPF and EGR suffer badly on short city commutes',
            'Tight rear legroom and optional folding rear seat',
            'Runflat tyres make urban ride feel noticeably harsh'
          ],
          de: [
            'Teure rückseitige N47-Steuerkette (1.500–2.400 €)',
            'Frühe Baujahre 2007–2009 besonders kettenanfällig',
            'DPF und AGR leiden stark unter viel Kurzstrecke',
            'Knapper Fondplatz und Klappbank nur optional',
            'Runflat-Reifen machen Stadtstraßen spürbar hart'
          ],
          ru: [
            'Дорогая задняя цепь ГРМ N47 (€1 500–2 400)',
            'Ранние 2007–2009 гг. особенно склонны к шуму цепи',
            'DPF и EGR быстро забиваются в городе',
            'Тесно сзади, складная спинка только опция',
            'Шины Runflat делают езду по кочкам жёсткой'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel (N47D20)', de: '2.0L Reihenvierzylinder Turbodiesel (N47)', ru: '2.0L R4 Турбодизель (N47D20)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,600 kg',
          sprint0100: '9.1 s',
          topSpeed: '210 km/h',
          peakTorque: '320 Nm @ 1,750 rpm',
          passingPunch: { en: 'Strong · 320 Nm Effortless Cruise', de: 'Kräftig · 320 Nm Reisetempo', ru: 'Уверенная · 320 Н·м' },
          realWorldFuel: '4.9–5.7 L/100km',
          tankRange: '61 L (~1,150 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 5.9,
            badges: { en: ['Check Rear Chain', 'Broad Parts Supply'], de: ['Hintere Kette prüfen', 'Großer Teilemarkt'], ru: ['Проверь заднюю цепь', 'Много запчастей'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo-Diesel (N47D20)', de: '2.0L R4 Turbodiesel (N47D20)', ru: '2.0L R4 турбодизель (N47D20)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '105 kW (143 HP)', de: '105 kW (143 PS)', ru: '105 кВт (143 л.с.)' } }
                ],
                note: { en: 'Massive EU fleet bestseller — prioritize post-2010 cars or verified timing chain replacement.', de: 'Riesiger Flotten-Bestseller — bevorzugt ab 2010 oder mit belegtem Kettenwechsel kaufen.', ru: 'Популярнейший корпоративный мотор — выбирайте выпуск от 2010 года или с заменённой цепью.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Europe’s Favorite Fleet E90 — Verify Rear Timing Chain First',
                strengths: ['320 Nm hits the daily-driver sweet spot with near-5.0 L/100km economy.', 'Excellent parts availability and strong core durability once chain is done.'],
                watchouts: ['Firewall-side N47 timing chain wear affects 2007–2009 builds most sharply.', 'DPF and EGR clog rapidly on urban short-hop schedules.'],
                beforeYouBuy: [
                  'Listen dead cold at the rear of the block for metallic chain scraping.',
                  'Request invoices confirming updated timing chain guides or 12–15k km oil changes.',
                  'Check exhaust tip for soot indicating particulate filter failure.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12–15k km oil changes', cost: '€180–€245', ifIgnored: 'Accelerated chain wear', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '60,000–110,000 km / 3–6 yrs', action: 'Fuel filter, glow plugs & pulley check', cost: '€240–€370', ifIgnored: 'Cold-start failures & belt risk', damageCost: '€800+' },
                  { tier: 'orange', km: '110,000–150,000 km / 6–9 yrs', action: 'EGR cleaning & crankcase breather', cost: '€220–€390', ifIgnored: 'Soot buildup & limp mode', damageCost: '€750+' },
                  { tier: 'red', km: '140,000–185,000 km / 8–12 yrs', action: 'Preventive timing chain kit if noisy', cost: '€1,500–€2,400', ifIgnored: 'Snapped chain wrecks valves', damageCost: '€4,500–€6,500' },
                  { tier: 'orange', km: '180,000–220,000 km / 10–14 yrs', action: 'DPF cleaning & clutch/DMF kit', cost: '€1,100–€1,700', ifIgnored: 'Heavy vibration & limp mode', damageCost: '€2,200+' },
                  { tier: 'red', km: '220,000–265,000+ km / 12–16 yrs', action: 'Turbo cartridge & HPFP inspection', cost: '€950–€1,800', ifIgnored: 'Metal filings in fuel rail', damageCost: '€3,500+' }
                ]
              },
              de: {
                headline: 'Deutschlands beliebtester Flotten-E90 — Zuerst die N47-Kette prüfen',
                strengths: ['320 Nm treffen den Alltags-Sweet-Spot bei rund 5,3 L/100km.', 'Sehr große Teileversorgung und langlebiger Kern nach Kettenwechsel.'],
                watchouts: ['Spritzwandseitige N47-Steuerkette trifft Baujahre 2007–2009 besonders oft.', 'DPF und AGR leiden stark unter Kurzstrecke.'],
                beforeYouBuy: [
                  'Absolut kalt starten und hinten am Block auf metallisches Schaben hören.',
                  'Belege für Steuerketten-Tausch oder 15.000-km-Ölwechsel verlangen.',
                  'Auspuffendrohr auf schwarzen Ruß prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12–15 Tkm', cost: '180–245 €', ifIgnored: 'Schnellerer Kettenverschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '60.000–110.000 km / 3–6 J.', action: 'Kraftstofffilter & Glühkerzen', cost: '240–370 €', ifIgnored: 'Kaltstartprobleme', damageCost: '800 €+' },
                  { tier: 'orange', km: '110.000–150.000 km / 6–9 J.', action: 'AGR reinigen & Entlüftung prüfen', cost: '220–390 €', ifIgnored: 'Verkokung & Notlauf', damageCost: '750 €+' },
                  { tier: 'red', km: '140.000–185.000 km / 8–12 J.', action: 'Steuerketten-Satz vorsorglich bei Geräusch', cost: '1.500–2.400 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '4.500–6.500 €' },
                  { tier: 'orange', km: '180.000–220.000 km / 10–14 J.', action: 'DPF-Reinigung & Kupplung/ZMS', cost: '1.100–1.700 €', ifIgnored: 'Vibrationen & Notlauf', damageCost: '2.200 €+' },
                  { tier: 'red', km: '220.000–265.000+ km / 12–16 J.', action: 'Turbo & Hochdruckpumpe prüfen', cost: '950–1.800 €', ifIgnored: 'Späne im Kraftstoffsystem', damageCost: '3.500 €+' }
                ]
              },
              ru: {
                headline: 'Самый массовый дизельный E90 — сначала проверьте цепь N47',
                strengths: ['320 Н·м идеально подходят на каждый день при расходе ~5,3 л.', 'Огромный выбор запчастей и крепкий блок после замены цепи.'],
                watchouts: ['Задняя цепь ГРМ особенно часто беспокоит машины 2007–2009 гг.', 'Городские пробки быстро забивают DPF и EGR.'],
                beforeYouBuy: [
                  'Запустите холодный мотор и послушайте у моторного щита шум цепи.',
                  'Спросите чеки на замену цепи или интервалы масла 12–15 тыс. км.',
                  'Проверьте чистоту выхлопной трубы (DPF).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло каждые 12–15 тыс. км', cost: '€180–245', ifIgnored: 'Износ цепи ГРМ', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '60–110 тыс. км / 3–6 лет', action: 'Топливный фильтр и свечи накала', cost: '€240–370', ifIgnored: 'Тяжёлый старт', damageCost: '€800+' },
                  { tier: 'orange', km: '110–150 тыс. км / 6–9 лет', action: 'Чистка EGR и вентиляция картера', cost: '€220–390', ifIgnored: 'Нагар во впуске', damageCost: '€750+' },
                  { tier: 'red', km: '140–185 тыс. км / 8–12 лет', action: 'Комплект задних цепей ГРМ', cost: '€1 500–2 400', ifIgnored: 'Обрыв цепи', damageCost: '€4 500–6 500' },
                  { tier: 'orange', km: '180–220 тыс. км / 10–14 лет', action: 'Чистка DPF и сцепление/ДММ', cost: '€1 100–1 700', ifIgnored: 'Вибрации / авар. режим', damageCost: '€2 200+' },
                  { tier: 'red', km: '220–265+ тыс. км / 12–16 лет', action: 'Ревизия турбины и ТНВД', cost: '€950–1 800', ifIgnored: 'Стружка в системе', damageCost: '€3 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Crisp GS6 6-MT', 'ZF 6HP Optional'], de: ['Präzise 6-Gang', 'ZF 6HP optional'], ru: ['Чёткая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.7, badges: { en: ['Watch FRM Module', 'CIC Beats CCC'], de: ['FRM-Modul prüfen', 'CIC top'], ru: ['Проверь FRM', 'CIC лучше CCC'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Quiet Autobahn', 'Firm on Runflats'], de: ['Ruhige Autobahn', 'Straff mit Runflat'], ru: ['Тихая трасса', 'Жёстко на Runflat'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Driver-Focused', 'Soft-Touch Dash'], de: ['Fahrerorientiert', 'Soft-Touch-Cockpit'], ru: ['Кокпит водителя', 'Мягкий пластик'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.7, badges: { en: ['1,600 kg Braked', '75 kg Roof Load'], de: ['1.600 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 600 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 6.8, badges: { en: ['9.1s 0–100 km/h', '210 km/h Vmax'], de: ['9,1s 0–100 km/h', '210 km/h Vmax'], ru: ['9,1с до 100 км/ч', '210 км/ч'] } },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm @ 1,750', 'Strong Cruise'], de: ['320 Nm ab 1.750', 'Kräftiger Zug'], ru: ['320 Н·м с 1 750', 'Уверенная тяга'] } },
          handlingAgility: { score: 8.9, badges: { en: ['50:50 Balance', 'Hydraulic Steering'], de: ['50:50-Balance', 'Hydraulik-Lenkung'], ru: ['Баланс 50:50', 'Гидроусилитель'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Linear Pedal'], de: ['4× Scheiben · ~35,5m', 'Feines Pedal'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km', '1,150 km Range'], de: ['4,9–5,7 L/100km', '1.150 km Reichweite'], ru: ['4,9–5,7 л/100 км', 'Запас 1 150 км'] } },
          taxInsuranceNorm: { score: 7.1, badges: { en: ['Euro 5 Diesel', 'Modest Tax/Ins.'], de: ['Euro-5-Diesel', 'Faire Kosten'], ru: ['Euro 5 Дизель', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 6.6,
            badges: { en: ['Chain Cost Risk', 'Broad Parts Supply'], de: ['Ketten-Risiko', 'Großer Teilemarkt'], ru: ['Риск цепи', 'Много запчастей'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Diesel fuel filter, breather & coolant', de: 'Kraftstofffilter, Entlüftung & Kühlmittel', ru: 'Топливный фильтр, сапун и ОЖ' }, cost: '€210–€340' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & belt', de: 'Schwingungsdämpfer & Riemen', ru: 'Демпфер коленвала и ремень' }, cost: '€420–€680' }
              ],
              critical: [
                { when: { en: '140,000–185,000 km', de: '140.000–185.000 km', ru: '140–185 тыс. км' }, action: { en: 'N47 rear timing chain kit', de: 'N47-Steuerkettensatz hinten', ru: 'Замена задней цепи ГРМ N47' }, cost: '€1,500–€2,400', risk: { en: 'Chain snap wrecks engine', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи' }, damage: '€4,500–€6,500' },
                { when: { en: '160,000–220,000 km', de: '160.000–220.000 km', ru: '160–220 тыс. км' }, action: { en: 'DPF ash cleaning & EGR cooler', de: 'DPF-Reinigung & AGR-Kühler', ru: 'Чистка DPF и охладитель EGR' }, cost: '€480–€950', risk: { en: 'Backpressure ruins turbo', de: 'Gegendruck schädigt Turbo', ru: 'Противодавление убивает турбину' }, damage: '€1,800–€2,800' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Strong Demand', 'Easy Resale'], de: ['Starke Nachfrage', 'Guter Wiederverkauf'], ru: ['Высокий спрос', 'Ликвидный'] } }
        }
      },
      {
        id: '320d-m47-163',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€6,200',
            specOverrides: { sprint0100: '8.6 s', topSpeed: '220 km/h', realWorldFuel: '6.1–6.9 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.8, badges: { en: ['8.6s 0–100 km/h', '220 km/h Vmax'], de: ['8,6s 0–100 km/h', '220 km/h Vmax'], ru: ['8,6с до 100 км/ч', '220 км/ч'] } },
              efficiencyFuel: { score: 7.1, badges: { en: ['6.1–6.9 L/100km', '940 km Range'], de: ['6,1–6,9 L/100km', '940 km Reichweite'], ru: ['6,1–6,9 л/100 км', 'Запас 940 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-m47',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 163,
        drivetrain: 'RWD',
        engineBadge: '320d (2.0L M47) • 163 HP',
        engineSubLabel: {
          en: 'M47D20TU2 Turbo-Diesel (03/2005–08/2007) • 6-MT • 340 Nm',
          de: 'M47D20TU2 Turbodiesel (03/2005–08/2007) • 6-Gang • 340 Nm',
          ru: 'M47D20TU2 Турбодизель (03/2005–08/2007) • 6-МКПП • 340 Н·м'
        },
        originalMsrp: { en: '€31,200 New', de: '31.200 € Neu', ru: '€31 200 новый' },
        estUsedPrice: '€5,800',
        perkLabel: { en: 'Bulletproof Front Duplex Chain • Cast-Iron Block', de: 'Robuste vordere Kette • Graugussblock', ru: 'Крепкая передняя цепь • Чугунный блок' },
        remarkablePositives: {
          en: [
            'Cast-iron block with bulletproof front duplex chain',
            'Strong 340 Nm pull and 1,000+ km tank range',
            'No N47 rear timing chain replacement bill',
            'Balanced 50:50 rear-drive chassis and steering',
            'Affordable entry price for genuine BMW dynamics'
          ],
          de: [
            'Graugussblock mit robuster vorderer Duplex-Kette',
            'Starke 340 Nm Durchzug und 1.000+ km Reichweite',
            'Kein teures N47-Steuerketten-Risiko hinten',
            'Ausgewogene 50:50-Balance und direkte Lenkung',
            'Günstiger Einstieg in echtes BMW-Fahrgefühl'
          ],
          ru: [
            'Чугунный блок с вечной передней двухрядной цепью',
            'Уверенные 340 Н·м и запас хода 1 000+ км',
            'Нет риска дорогой замены задней цепи N47',
            'Эталонная развесовка 50:50 и точный руль',
            'Доступный вход в классический драйв BMW'
          ]
        },
        notableNegatives: {
          en: [
            'Euro 4 diesel restricts some urban low-emission zones',
            'Watch early swirl flaps and failing thermostats',
            'Pre-LCI CCC iDrive fails more often than LCI CIC',
            'Tight rear legroom and optional folding rear seat',
            'Turbo actuator wears past 180,000 km on oil neglect'
          ],
          de: [
            'Euro-4-Diesel schränkt manche Umweltzonen ein',
            'Drallklappen und Thermostate im Alter prüfen',
            'Altes CCC-iDrive anfälliger als LCI-CIC',
            'Knapper Fondplatz und Klappbank nur optional',
            'Turbolader-Verstellung verschleißt ab 180 Tkm'
          ],
          ru: [
            'Норма Euro 4 ограничивает въезд в эко-зоны',
            'Требует проверки вихревых заслонок и термостатов',
            'Ранний CCC iDrive менее надёжен, чем CIC',
            'Тесно сзади, складная спинка только опция',
            'Актуатор турбины изнашивается после 180 тыс. км'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel (M47D20TU2)', de: '2.0L Reihenvierzylinder Turbodiesel (M47)', ru: '2.0L R4 Турбодизель (M47D20TU2)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,600 kg',
          sprint0100: '8.3 s',
          topSpeed: '225 km/h',
          peakTorque: '340 Nm @ 2,000 rpm',
          passingPunch: { en: 'Strong · 340 Nm Diesel Surge', de: 'Kräftig · 340 Nm Schub', ru: 'Уверенная · 340 Н·м' },
          realWorldFuel: '5.6–6.4 L/100km',
          tankRange: '61 L (~1,010 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['Front Duplex Chain', 'Watch Swirl Flaps'], de: ['Vordere Duplex-Kette', 'Drallklappen prüfen'], ru: ['Передняя цепь', 'Проверь заслонки'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo-Diesel (M47D20TU2)', de: '2.0L Reihenvierzylinder Turbodiesel (M47)', ru: '2.0L R4 турбодизель (M47D20TU2)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '120 kW (163 HP)', de: '120 kW (163 PS)', ru: '120 кВт (163 л.с.)' } }
                ],
                note: { en: 'Cast-iron M47 is the durability champion among 4-cylinder E90 diesels.', de: 'Der Grauguss-M47 ist der Dauerläufer unter den E90-Vierzylinder-Dieseln.', ru: 'Чугунный M47 — самый долговечный 4-цилиндровый дизель на E90.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Cast-Iron Pre-LCI Workhorse — Avoids the N47 Timing Chain Trap',
                strengths: [
                  'Front-mounted duplex timing chain routinely lasts the life of the vehicle.',
                  'Cast-iron cylinder block and simple piezo-free injectors survive 400,000+ km.'
                ],
                watchouts: [
                  'Check intake manifold swirl flaps (many owners install blanking plates) and both thermostats.',
                  'Crankcase breather filter must be swapped for the updated vortex unit.'
                ],
                beforeYouBuy: [
                  'Check engine coolant temperature reaches 88–90 °C (failed thermostats block DPF regeneration).',
                  'Ask if swirl flaps were inspected/removed and crankcase breather upgraded.',
                  'Inspect turbo inlet piping for excessive pooled oil.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–4 yrs', action: 'Oil changes every 15,000 km & vortex breather swap', cost: '€170–€250', ifIgnored: 'Excessive turbo oil seal pressure', damageCost: '€900+' },
                  { tier: 'yellow', km: '60,000–120,000 km / 4–7 yrs', action: 'Main & EGR thermostats plus fuel filter', cost: '€200–€320', ifIgnored: 'Cold-running blocks DPF regen', damageCost: '€900–€1,400' },
                  { tier: 'orange', km: '120,000–160,000 km / 7–10 yrs', action: 'Intake swirl flap inspection or blanking kit', cost: '€180–€320', ifIgnored: 'Broken flap ingested into cylinder', damageCost: '€3,500–€5,000' },
                  { tier: 'orange', km: '160,000–200,000 km / 9–13 yrs', action: 'Crank pulley damper & manual clutch/DMF refresh', cost: '€850–€1,350', ifIgnored: 'Belt throw or severe clutch chatter', damageCost: '€1,600+' },
                  { tier: 'orange', km: '200,000–240,000 km / 12–16 yrs', action: 'Turbocharger core / electronic actuator rebuild', cost: '€650–€1,100', ifIgnored: 'Sudden boost loss in traffic', damageCost: '€1,500+' },
                  { tier: 'red', km: '240,000–300,000+ km / 15–19 yrs', action: 'DPF cleaning & front suspension refresh', cost: '€750–€1,250', ifIgnored: 'MOT emissions failure & tyre wear', damageCost: '€1,800+' }
                ]
              },
              de: {
                headline: 'Grauguss-Dauerläufer — komplett frei vom N47-Steuerkettenproblem',
                strengths: [
                  'Vordere Duplex-Steuerkette hält meist ein ganzes Fahrzeugleben lang.',
                  'Robuster Graugussblock und langlebige Injektoren erreichen oft 400.000+ km.'
                ],
                watchouts: [
                  'Drallklappen in der Ansaugbrücke und beide Thermostate (Haupt/AGR) prüfen.',
                  'Kurbelgehäuseentlüftung gegen die wartungsfreie Zyklon-Einheit tauschen.'
                ],
                beforeYouBuy: [
                  'Kühlmitteltemperatur auf konstante 88–90 °C prüfen (defekte Thermostate verhindern DPF-Regeneration).',
                  'Nachfragen, ob Drallklappen und Entlüftungsfilter bereits gewartet oder ersetzt wurden.',
                  'Ladeluftschlauch auf übermäßigen Ölfilm prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–4 J.', action: 'Ölwechsel alle 15 Tkm & Zyklon-Entlüftung', cost: '170–250 €', ifIgnored: 'Überdruck an den Turbo-Dichtungen', damageCost: '900 €+' },
                  { tier: 'yellow', km: '60.000–120.000 km / 4–7 J.', action: 'Haupt- & AGR-Thermostat plus Kraftstofffilter', cost: '200–320 €', ifIgnored: 'Zu kaltes Kühlwasser blockiert DPF', damageCost: '900–1.400 €' },
                  { tier: 'orange', km: '120.000–160.000 km / 7–10 J.', action: 'Drallklappen prüfen oder durch Stopfen ersetzen', cost: '180–320 €', ifIgnored: 'Bruchstücke zerstören Zylinder', damageCost: '3.500–5.000 €' },
                  { tier: 'orange', km: '160.000–200.000 km / 9–13 J.', action: 'Schwingungsdämpfer sowie Kupplung/ZMS', cost: '850–1.350 €', ifIgnored: 'Riemenabwurf oder starkes Ruckeln', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '200.000–240.000 km / 12–16 J.', action: 'Turbolader-Rumpfgruppe / VTG-Steller', cost: '650–1.100 €', ifIgnored: 'Leistungsverlust auf der Autobahn', damageCost: '1.500 €+' },
                  { tier: 'red', km: '240.000–300.000+ km / 15–19 J.', action: 'DPF-Reinigung & Vorderachslager', cost: '750–1.250 €', ifIgnored: 'AU-Mangel & Reifenverschleiß', damageCost: '1.800 €+' }
                ]
              },
              ru: {
                headline: 'Чугунный долгожитель — без проблемы задней цепи N47',
                strengths: [
                  'Передняя двухрядная цепь ГРМ обычно служит весь срок жизни мотора.',
                  'Чугунный блок и крепкие форсунки выхаживают 400 000+ км.'
                ],
                watchouts: [
                  'Обязательно проверить вихревые заслонки во впуске и оба термостата.',
                  'Маслоотделитель лучше заменить на обновлённый циклонный тип.'
                ],
                beforeYouBuy: [
                  'Убедитесь, что температура антифриза доходит до 88–90 °C (иначе не включится прожиг DPF).',
                  'Уточните, обслуживались ли вихревые заслонки и вентиляция картера.',
                  'Проверьте впускные патрубки турбины на избыток масла.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–4 г.', action: 'Масло каждые 15 тыс. км и циклонный сапун', cost: '€170–250', ifIgnored: 'Давление выдавит сальники турбины', damageCost: '€900+' },
                  { tier: 'yellow', km: '60–120 тыс. км / 4–7 лет', action: 'Оба термостата и топливный фильтр', cost: '€200–320', ifIgnored: 'Недогрев и забитый DPF', damageCost: '€900–1 400' },
                  { tier: 'orange', km: '120–160 тыс. км / 7–10 лет', action: 'Ревизия или удаление вихревых заслонок', cost: '€180–320', ifIgnored: 'Заслонка улетит в цилиндр', damageCost: '€3 500–5 000' },
                  { tier: 'orange', km: '160–200 тыс. км / 9–13 лет', action: 'Демпфер коленвала и сцепление с ДММ', cost: '€850–1 350', ifIgnored: 'Сброс ремня или стук маховика', damageCost: '€1 600+' },
                  { tier: 'orange', km: '200–240 тыс. км / 12–16 лет', action: 'Ремонт турбины или электронного актуатора', cost: '€650–1 100', ifIgnored: 'Потеря наддува на обгоне', damageCost: '€1 500+' },
                  { tier: 'red', km: '240–300+ тыс. км / 15–19 лет', action: 'Чистка DPF и обновление передних рычагов', cost: '€750–1 250', ifIgnored: 'Провал техосмотра и износ шин', damageCost: '€1 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Sturdy 6-MT', 'ZF 6HP Optional'], de: ['Robuste 6-Gang', 'ZF 6HP optional'], ru: ['Крепкая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.4, badges: { en: ['Older CCC iDrive', 'Watch FRM Module'], de: ['Älteres CCC-iDrive', 'FRM-Modul prüfen'], ru: ['Ранний CCC iDrive', 'Проверь FRM'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Firm on Runflats', 'Slightly Gruffer'], de: ['Straff auf Runflat', 'Etwas kerniger'], ru: ['Жёстко на Runflat', 'Шумнее N47'] } },
          interiorQualityFeatures: { score: 7.3, badges: { en: ['Solid Pre-LCI', 'Physical Controls'], de: ['Solider Vor-LCI', 'Echte Tasten'], ru: ['Крепкий дорест', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.7, badges: { en: ['1,600 kg Braked', '75 kg Roof Load'], de: ['1.600 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 600 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 7.6, badges: { en: ['8.3s 0–100 km/h', '225 km/h Vmax'], de: ['8,3s 0–100 km/h', '225 km/h Vmax'], ru: ['8,3с до 100 км/ч', '225 км/ч'] } },
          midRangeTorquePassing: { score: 8.2, badges: { en: ['340 Nm @ 2,000', 'Strong Pull'], de: ['340 Nm ab 2.000', 'Kräftiger Schub'], ru: ['340 Н·м с 2 000', 'Уверенная тяга'] } },
          handlingAgility: { score: 8.8, badges: { en: ['50:50 Balance', 'Hydraulic Steering'], de: ['50:50-Balance', 'Hydraulik-Lenkung'], ru: ['Баланс 50:50', 'Гидроусилитель'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Linear Pedal'], de: ['4× Scheiben · ~35,5m', 'Feines Pedal'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 7.6, badges: { en: ['5.6–6.4 L/100km', '1,010 km Range'], de: ['5,6–6,4 L/100km', '1.010 km Reichweite'], ru: ['5,6–6,4 л/100 км', 'Запас 1 010 км'] } },
          taxInsuranceNorm: { score: 6.3, badges: { en: ['Euro 4 Diesel', 'Higher Tax Tier'], de: ['Euro-4-Diesel', 'Höhere Steuer'], ru: ['Euro 4 Дизель', 'Выше налог'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['No Rear Chain Bill', 'Affordable Entry'], de: ['Kein Kettenrisiko', 'Günstiger Unterhalt'], ru: ['Без риска цепи', 'Доступный сервис'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Main & EGR thermostats plus crankcase breather', de: 'Haupt- & AGR-Thermostat plus Entlüftung', ru: 'Оба термостата и маслоотделитель' }, cost: '€200–€320' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Crankshaft damper pulley & drive belt kit', de: 'Schwingungsdämpfer & Keilrippenriemen', ru: 'Демпфер коленвала и приводной ремень' }, cost: '€380–€620' }
              ],
              critical: [
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Intake manifold swirl flap blanking/replacement', de: 'Drallklappen prüfen oder verschließen', ru: 'Замена или заглушки вихревых заслонок' }, cost: '€180–€320', risk: { en: 'Swallowed metal flap destroys piston', de: 'Abgerissene Klappe zerstört Motor', ru: 'Заслонка попадает в цилиндр' }, damage: '€3,500–€5,000' },
                { when: { en: '180,000–240,000 km', de: '180.000–240.000 km', ru: '180–240 тыс. км' }, action: { en: 'Turbocharger cartridge & electronic actuator', de: 'Turbolader-Rumpfgruppe & Steller', ru: 'Картридж турбины и актуатор' }, cost: '€650–€1,100', risk: { en: 'Oil seal leak risks diesel runaway', de: 'Ölleck im Lader oder Notlauf', ru: 'Потеря тяги или утечка масла' }, damage: '€1,500–€2,400' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Strong Budget Demand', 'Bottomed Out'], de: ['Beliebter Einstieg', 'Preisboden erreicht'], ru: ['Стабильный спрос', 'Цена на дне'] } }
        }
      },
      {
        id: '320d-n47-ed-163',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: 'diesel-n47',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 163,
        drivetrain: 'RWD',
        engineBadge: '320d ED (2.0L N47) • 163 HP',
        engineSubLabel: {
          en: 'N47D20C EfficientDynamics (03/2010–12/2011) • 6-MT • 380 Nm',
          de: 'N47D20C EfficientDynamics (03/2010–12/2011) • 6-Gang • 380 Nm',
          ru: 'N47D20C EfficientDynamics (03/2010–12/2011) • 6-МКПП • 380 Н·м'
        },
        originalMsrp: { en: '€34,550 New', de: '34.550 € Neu', ru: '€34 550 новый' },
        estUsedPrice: '€7,700',
        perkLabel: { en: '4.5–5.3 L/100km • 1,240 km Tank • 380 Nm', de: '4,5–5,3 L/100km • 1.240 km Reichweite • 380 Nm', ru: '4,5–5,3 л/100 км • 1 240 км • 380 Н·м' },
        remarkablePositives: {
          en: [
            'Most frugal E90 ever: 4.5–5.3 L/100km (1,240 km range)',
            'Full 380 Nm torque with tall Autobahn cruising gears',
            '-15 mm aero drop & centrifugal-pendulum flywheel smoothness',
            'Clean Euro 5 diesel with minimal annual road tax',
            'Retains full 50:50 BMW steering and rear-drive balance'
          ],
          de: [
            'Sparsamster E90 überhaupt: 4,5–5,3 L/100km (1.240 km)',
            'Volle 380 Nm mit langer Autobahn-Übersetzung',
            '-15 mm Aero-Tieferlegung & laufruhiges Pendel-ZMS',
            'Euro-5-Diesel mit minimaler CO2-Steuer',
            'Volle 50:50-BMW-Balance und direkte Lenkung'
          ],
          ru: [
            'Самый экономичный E90: 4,5–5,3 л/100 км (1 240 км)',
            'Полные 380 Н·м с длинными трассовыми передачами',
            'Занижение -15 мм и маятниковый маховик',
            'Euro 5 с минимальным транспортным налогом',
            'Фирменный баланс 50:50 и точный гидроруль'
          ]
        },
        notableNegatives: {
          en: [
            'Still carries the costly rear-mounted N47 timing chain',
            'Taller gearing blunts low-speed response slightly',
            'Aero 16" wheel limit limits larger factory brake/rim swaps',
            'DPF and EGR clog quickly on short city commutes',
            'Tight rear legroom and optional folding rear seat'
          ],
          de: [
            'Hat weiterhin die teure rückseitige N47-Steuerkette',
            'Lange Übersetzung wirkt innerorts etwas träger',
            '16"-Aero-Auslegung limitiert größere Serienfelgen',
            'DPF und AGR leiden unter viel Kurzstrecke',
            'Knapper Fondplatz und Klappbank nur optional'
          ],
          ru: [
            'Та же дорогая задняя цепь ГРМ N47',
            'Длинные передачи слегка сдерживают старт в городе',
            'Заводская настройка под 16" аэро-диски',
            'DPF и EGR быстро забиваются в городе',
            'Тесно сзади, складная спинка только опция'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel ED (N47D20C)', de: '2.0L Reihenvierzylinder Turbodiesel ED (N47)', ru: '2.0L R4 Турбодизель ED (N47D20C)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,600 kg',
          sprint0100: '8.0 s',
          topSpeed: '228 km/h',
          peakTorque: '380 Nm @ 1,900 rpm',
          passingPunch: { en: 'Strong · Long Autobahn Legs', de: 'Stark · Extrem lange Übersetzung', ru: 'Уверенная · Длинные передачи' },
          realWorldFuel: '4.5–5.3 L/100km',
          tankRange: '61 L (~1,240 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 6.2,
            badges: { en: ['Check Rear Chain', 'Tall-Gear Calm'], de: ['Hintere Kette prüfen', 'Lange Übersetzung'], ru: ['Проверь заднюю цепь', 'Низкие обороты'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 EfficientDynamics (N47D20C)', de: '2.0L R4 EfficientDynamics (N47D20C)', ru: '2.0L R4 EfficientDynamics (N47D20C)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '120 kW (163 HP)', de: '120 kW (163 PS)', ru: '120 кВт (163 л.с.)' } }
                ],
                note: { en: 'Special 163 HP EfficientDynamics Edition pairs 380 Nm with aero tuning and a centrifugal-pendulum DMF.', de: 'Sondermodell mit 380 Nm, Aero-Feinschliff und laufruhigem Fliehkraftpendel-ZMS.', ru: 'Спецверсия ED сочетает 380 Н·м, аэродинамику и маятниковый маховик.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: '1,240 km Hyper-Miler — Check Rear N47 Timing Chain & Pendulum DMF',
                strengths: ['Record-setting 4.5–5.3 L/100km economy at 130 km/h Autobahn pace.', 'Full 380 Nm torque keeps overtaking crisp despite taller final drive.'],
                watchouts: ['Firewall-side N47 timing chain remains the key high-cost inspection point.', 'Avoid short city hops that prevent DPF regeneration.'],
                beforeYouBuy: [
                  'Listen dead cold near the firewall for metallic chain scraping.',
                  'Check invoices for timing chain work and 12–15k km oil changes.',
                  'Inspect the tailpipe for soot indicating a compromised particulate filter.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12–15k km oil changes', cost: '€180–€250', ifIgnored: 'Accelerated chain wear', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '60,000–110,000 km / 3–6 yrs', action: 'Fuel filter, glow plugs & pulley check', cost: '€240–€380', ifIgnored: 'Cold-start faults & belt wear', damageCost: '€800+' },
                  { tier: 'orange', km: '110,000–150,000 km / 6–9 yrs', action: 'EGR cleaning & crankcase breather', cost: '€220–€390', ifIgnored: 'Intake soot buildup', damageCost: '€750+' },
                  { tier: 'red', km: '150,000–195,000 km / 8–12 yrs', action: 'Preventive timing chain kit if noisy', cost: '€1,500–€2,400', ifIgnored: 'Chain snap wrecks valves', damageCost: '€4,500–€6,500' },
                  { tier: 'orange', km: '185,000–225,000 km / 10–14 yrs', action: 'DPF ash cleaning & pendulum DMF/clutch', cost: '€1,150–€1,750', ifIgnored: 'Limp mode & chatter', damageCost: '€2,300+' },
                  { tier: 'red', km: '225,000–270,000+ km / 12–16 yrs', action: 'Turbo cartridge & HPFP check', cost: '€950–€1,800', ifIgnored: 'Metal filings in fuel rail', damageCost: '€3,500+' }
                ]
              },
              de: {
                headline: '1.240-km-Sparwunder — Hintere N47-Kette trotzdem prüfen',
                strengths: ['Rekordverdächtige 4,5–5,3 L/100km im realen Autobahn-Alltag.', 'Volle 380 Nm sorgen trotz langer Übersetzung für souveräne Überholreserven.'],
                watchouts: ['Dieselbe spritzwandseitige N47-Steuerkette wie bei den übrigen N47.', 'Kurzstrecke schadet DPF und AGR rasch.'],
                beforeYouBuy: [
                  'Kaltstart an der Spritzwand auf metallisches Schaben abhören.',
                  'Rechnungen für Kettenwechsel oder 15.000-km-Ölwechsel verlangen.',
                  'Endrohr auf schwarzen Ruß prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 12–15 Tkm', cost: '180–250 €', ifIgnored: 'Schnellerer Kettenverschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '60.000–110.000 km / 3–6 J.', action: 'Kraftstofffilter & Glühkerzen', cost: '240–380 €', ifIgnored: 'Kaltstartprobleme', damageCost: '800 €+' },
                  { tier: 'orange', km: '110.000–150.000 km / 6–9 J.', action: 'AGR reinigen & Entlüftung', cost: '220–390 €', ifIgnored: 'Verkokung im Ansaugtrakt', damageCost: '750 €+' },
                  { tier: 'red', km: '150.000–195.000 km / 8–12 J.', action: 'Steuerketten-Satz bei Geräusch', cost: '1.500–2.400 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '4.500–6.500 €' },
                  { tier: 'orange', km: '185.000–225.000 km / 10–14 J.', action: 'DPF & Pendel-ZMS / Kupplung', cost: '1.150–1.750 €', ifIgnored: 'Notlauf & Rasseln', damageCost: '2.300 €+' },
                  { tier: 'red', km: '225.000–270.000+ km / 12–16 J.', action: 'Turbo & Hochdruckpumpe', cost: '950–1.800 €', ifIgnored: 'Späne im System', damageCost: '3.500 €+' }
                ]
              },
              ru: {
                headline: 'Рекордсмен 1 240 км — проверьте заднюю цепь N47 и маховик',
                strengths: ['Реальные 4,5–5,3 л/100 км на автобане.', '380 Н·м сохраняют уверенный обгон при длинных передачах.'],
                watchouts: ['Та же задняя цепь ГРМ N47, что требует проверки.', 'Короткие поездки быстро забивают DPF и EGR.'],
                beforeYouBuy: [
                  'На холодную послушайте у моторного щита отсутствие шума цепи.',
                  'Спросите чеки на замену цепи или интервалы масла 12–15 тыс. км.',
                  'Проверьте выхлопную трубу на отсутствие сажи.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло каждые 12–15 тыс. км', cost: '€180–250', ifIgnored: 'Износ цепи ГРМ', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '60–110 тыс. км / 3–6 лет', action: 'Топливный фильтр и свечи накала', cost: '€240–380', ifIgnored: 'Плохой пуск', damageCost: '€800+' },
                  { tier: 'orange', km: '110–150 тыс. км / 6–9 лет', action: 'Чистка EGR и вентиляция картера', cost: '€220–390', ifIgnored: 'Нагар во впуске', damageCost: '€750+' },
                  { tier: 'red', km: '150–195 тыс. км / 8–12 лет', action: 'Замена задних цепей ГРМ N47', cost: '€1 500–2 400', ifIgnored: 'Обрыв цепи', damageCost: '€4 500–6 500' },
                  { tier: 'orange', km: '185–225 тыс. км / 10–14 лет', action: 'Чистка DPF и маятниковый ДММ', cost: '€1 150–1 750', ifIgnored: 'Аварийный режим', damageCost: '€2 300+' },
                  { tier: 'red', km: '225–270+ тыс. км / 12–16 лет', action: 'Ревизия турбины и ТНВД', cost: '€950–1 800', ifIgnored: 'Стружка в топливной', damageCost: '€3 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Tall-Ratio 6-MT', 'Manual Only'], de: ['Lange 6-Gang', 'Nur Schalter'], ru: ['Длинная 6-МКПП', 'Только механика'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.7, badges: { en: ['Watch FRM Module', 'CIC Beats CCC'], de: ['FRM-Modul prüfen', 'CIC top'], ru: ['Проверь FRM', 'CIC лучше CCC'] } },
          rideNoiseComfort: { score: 7.5, badges: { en: ['Low Highway RPM', 'Firm Aero Drop'], de: ['Niedrige Drehzahl', '-15 mm Aero'], ru: ['Низкие обороты', 'Занижение -15 мм'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Driver-Focused', 'Soft-Touch Dash'], de: ['Fahrerorientiert', 'Soft-Touch-Cockpit'], ru: ['Кокпит водителя', 'Мягкий пластик'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.7, badges: { en: ['1,600 kg Braked', '75 kg Roof Load'], de: ['1.600 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 600 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 7.7, badges: { en: ['8.0s 0–100 km/h', '228 km/h Vmax'], de: ['8,0s 0–100 km/h', '228 km/h Vmax'], ru: ['8,0с до 100 км/ч', '228 км/ч'] } },
          midRangeTorquePassing: { score: 8.9, badges: { en: ['380 Nm @ 1,900', 'Highway Glider'], de: ['380 Nm ab 1.900', 'Autobahn-Gleiter'], ru: ['380 Н·м @ 1 900', 'Для автобана'] } },
          handlingAgility: { score: 8.9, badges: { en: ['-15 mm Stance', '50:50 Balance'], de: ['-15 mm tiefer', '50:50-Balance'], ru: ['-15 мм клиренс', 'Баланс 50:50'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Linear Pedal'], de: ['4× Scheiben · ~35,5m', 'Feines Pedal'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 8.7, badges: { en: ['4.5–5.3 L/100km', '1,240 km Range'], de: ['4,5–5,3 L/100km', '1.240 km Reichweite'], ru: ['4,5–5,3 л/100 км', 'Запас 1 240 км'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Euro 5 · Low CO2', 'Low Diesel Tax'], de: ['Euro 5 · wenig CO2', 'Niedrige Steuer'], ru: ['Euro 5 · Мало CO2', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 6.7,
            badges: { en: ['Chain Cost Risk', 'Lowest Fuel Bill'], de: ['Ketten-Risiko', 'Minimaler Sprit'], ru: ['Риск цепи', 'Мин. расход'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Diesel fuel filter, breather & coolant', de: 'Kraftstofffilter, Entlüftung & Kühlmittel', ru: 'Топливный фильтр, сапун и ОЖ' }, cost: '€210–€340' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Crankshaft harmonic balancer & belt', de: 'Schwingungsdämpfer & Riemen', ru: 'Демпфер коленвала и ремень' }, cost: '€420–€680' }
              ],
              critical: [
                { when: { en: '150,000–195,000 km', de: '150.000–195.000 km', ru: '150–195 тыс. км' }, action: { en: 'N47 rear timing chain kit', de: 'N47-Steuerkettensatz hinten', ru: 'Замена задней цепи ГРМ N47' }, cost: '€1,500–€2,400', risk: { en: 'Chain snap wrecks valves', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи' }, damage: '€4,500–€6,500' },
                { when: { en: '180,000–225,000 km', de: '180.000–225.000 km', ru: '180–225 тыс. км' }, action: { en: 'DPF ash cleaning & pendulum DMF/clutch', de: 'DPF & Pendel-ZMS / Kupplung', ru: 'Чистка DPF и маятниковый ДММ' }, cost: '€1,150–€1,750', risk: { en: 'Limp mode or heavy chatter', de: 'Notlauf oder starkes Ruckeln', ru: 'Авар. режим / стук' }, damage: '€2,300+' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Hyper-Miler Hit', 'Steady Demand'], de: ['Spar-Favorit', 'Hohe Nachfrage'], ru: ['Хит экономии', 'Высокий спрос'] } }
        }
      },
      {
        id: '320d-n47-177',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€7,600',
            specOverrides: { sprint0100: '8.0 s', topSpeed: '228 km/h', realWorldFuel: '5.6–6.4 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.4, badges: { en: ['8.0s 0–100 km/h', '228 km/h Vmax'], de: ['8,0s 0–100 km/h', '228 km/h Vmax'], ru: ['8,0с до 100 км/ч', '228 км/ч'] } },
              efficiencyFuel: { score: 7.6, badges: { en: ['5.6–6.4 L/100km', '1,010 km Range'], de: ['5,6–6,4 L/100km', '1.010 km Reichweite'], ru: ['5,6–6,4 л/100 км', 'Запас 1 010 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-n47',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 177,
        drivetrain: 'RWD',
        engineBadge: '320d (2.0L N47) • 177 HP',
        engineSubLabel: {
          en: 'N47D20A/C Turbo-Diesel (09/2007–02/2010) • 6-MT • 350 Nm',
          de: 'N47D20A/C Turbodiesel (09/2007–02/2010) • 6-Gang • 350 Nm',
          ru: 'N47D20A/C Турбодизель (09/2007–02/2010) • 6-МКПП • 350 Н·м'
        },
        originalMsrp: { en: '€33,850 New', de: '33.850 € Neu', ru: '€33 850 новый' },
        estUsedPrice: '€7,100',
        perkLabel: { en: '350 Nm Punch • 1,090 km Tank • Euro 5', de: '350 Nm Durchzug • 1.090 km Tank • Euro 5', ru: 'Тяга 350 Н·м • 1 090 км • Euro 5' },
        remarkablePositives: {
          en: [
            'Strong 350 Nm torque with brisk 7.9s 0–100 km/h sprint',
            'Frugal 5.2–6.0 L/100km everyday consumption (1,090 km range)',
            'Cheaper to buy than later 184 HP N47C examples',
            '50:50 rear-drive chassis and hydraulic steering feel',
            'Broad European supply with plenty of LCI sedans'
          ],
          de: [
            'Kräftige 350 Nm mit flotten 7,9 s auf 100 km/h',
            'Sparsame 5,2–6,0 L/100km (1.090 km Reichweite)',
            'Günstiger im Ankauf als der spätere 184-PS-N47C',
            '50:50-Heckantrieb und direkte hydraulische Lenkung',
            'Breites EU-Angebot an gepflegten LCI-Modellen'
          ],
          ru: [
            'Мощные 350 Н·м и бодрые 7,9 с до 100 км/ч',
            'Экономные 5,2–6,0 л/100 км (1 090 км запас)',
            'Дешевле на вторичке, чем поздний 184 л.с.',
            'Эталонный баланс 50:50 и гидроусилитель',
            'Огромный выбор машин на рынке'
          ]
        },
        notableNegatives: {
          en: [
            'Most notorious early N47 revision for rear timing chain failure',
            'Early N47D20A blocks also risked cracked cylinder liners',
            'DPF and EGR suffer badly on short urban trips',
            'Tight rear legroom and optional folding rear seat',
            'Runflat tyres make urban ride noticeably firm'
          ],
          de: [
            'Bekannteste frühe N47-Ausführung für Steuerketten-Schäden',
            'Frühe N47D20A-Blöcke teils anfällig für Stegrisse',
            'DPF und AGR leiden stark unter viel Kurzstrecke',
            'Knapper Fondplatz und Klappbank nur optional',
            'Runflat-Reifen machen Stadtstraßen spürbar hart'
          ],
          ru: [
            'Самая проблемная ранняя ревизия N47 по цепи ГРМ',
            'На ранних блоках N47D20A бывали трещины стенок',
            'DPF и EGR быстро забиваются в городе',
            'Тесно сзади, складная спинка только опция',
            'Жёсткая езда на штатных шинах Runflat'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel (N47D20A/C)', de: '2.0L Reihenvierzylinder Turbodiesel (N47A/C)', ru: '2.0L R4 Турбодизель (N47D20A/C)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,600 kg',
          sprint0100: '7.9 s',
          topSpeed: '230 km/h',
          peakTorque: '350 Nm @ 1,750 rpm',
          passingPunch: { en: 'Punchy · 350 Nm Diesel Surge', de: 'Druckvoll · 350 Nm Schub', ru: 'Бодрая · 350 Н·м' },
          realWorldFuel: '5.2–6.0 L/100km',
          tankRange: '61 L (~1,090 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 5.4,
            badges: { en: ['High Chain Risk', 'Early N47A/C'], de: ['Hohes Kettenrisiko', 'Früher N47A/C'], ru: ['Высокий риск цепи', 'Ранний N47A/C'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo-Diesel (N47D20A/C)', de: '2.0L R4 Turbodiesel (N47D20A/C)', ru: '2.0L R4 турбодизель (N47D20A/C)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '130 kW (177 HP)', de: '130 kW (177 PS)', ru: '130 кВт (177 л.с.)' } }
                ],
                note: { en: 'Early 177 HP N47D20A (2007–2008) carries BMW’s highest timing chain failure rate; verify updated chain receipts.', de: 'Der frühe 177-PS-N47D20A zeigt die höchste Ketten-Ausfallrate — nur mit dokumentiertem Tausch kaufen.', ru: 'Ранний 177-сильный N47D20A — главный рекордсмен по обрывам цепи; берите только с чеками замены.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Punchy 177 HP Diesel — Highest Early N47 Timing Chain Risk',
                strengths: ['Lively 350 Nm performance with great 5.2–6.0 L/100km cruising economy.', 'Once upgraded with the revised timing chain kit, core longevity improves markedly.'],
                watchouts: ['Early 2007–2009 N47D20A/C suffers the sharpest rear timing chain guide wear.', 'Some 2007–2008 A-spec blocks developed cracked coolant passages between cylinders.'],
                beforeYouBuy: [
                  'Never buy without a cold-start listen at the firewall for metallic chain scraping.',
                  'Prefer late 2009+ N47D20C builds or examples with documented full chain replacement.',
                  'Check coolant reservoir level and watch for white exhaust haze on hard acceleration.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '10–12k km oil changes strictly', cost: '€180–€250', ifIgnored: 'Fast chain guide erosion', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '50,000–100,000 km / 3–6 yrs', action: 'Fuel filter, glow plugs & pulley check', cost: '€240–€380', ifIgnored: 'Hard starts & belt failure', damageCost: '€800+' },
                  { tier: 'orange', km: '100,000–140,000 km / 6–9 yrs', action: 'EGR cleaning & crankcase breather', cost: '€220–€390', ifIgnored: 'Intake carbon buildup', damageCost: '€750+' },
                  { tier: 'red', km: '120,000–165,000 km / 7–11 yrs', action: 'Full timing chain kit (engine/box out)', cost: '€1,600–€2,500', ifIgnored: 'Snapped chain wrecks valves', damageCost: '€4,500–€6,500' },
                  { tier: 'orange', km: '170,000–215,000 km / 10–14 yrs', action: 'DPF cleaning & clutch/DMF kit', cost: '€1,100–€1,700', ifIgnored: 'Limp mode & vibration', damageCost: '€2,200+' },
                  { tier: 'red', km: '215,000–260,000+ km / 12–16 yrs', action: 'Turbo cartridge & HPFP check', cost: '€950–€1,800', ifIgnored: 'Metal debris in fuel rail', damageCost: '€3,500+' }
                ]
              },
              de: {
                headline: 'Kräftiger 177-PS-Diesel — Höchstes frühes N47-Steuerketten-Risiko',
                strengths: ['Flotte 350 Nm Durchzug bei nur 5,2–6,0 L/100km Realverbrauch.', 'Mit aktualisiertem Steuerkettensatz deutlich entspannter im Langzeiteinsatz.'],
                watchouts: ['Frühe 2007–2009er N47D20A/C zeigen den stärksten Kettenverschleiß.', 'Einzelne 2007–2008er A-Blöcke erlitten Stegrisse mit Kühlmittelverlust.'],
                beforeYouBuy: [
                  'Unbedingt absolut kalt starten und hinten am Block auf Kettenschaben achten.',
                  'Späte 2009er C-Version oder belegten vollen Steuerkettenwechsel bevorzugen.',
                  'Kühlmittelstand genau prüfen und auf weißen Dampf unter Last achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: 'Strikte Ölwechsel alle 10–12 Tkm', cost: '180–250 €', ifIgnored: 'Schneller Kettenverschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '50.000–100.000 km / 3–6 J.', action: 'Kraftstofffilter & Glühkerzen', cost: '240–380 €', ifIgnored: 'Startprobleme / Riemen', damageCost: '800 €+' },
                  { tier: 'orange', km: '100.000–140.000 km / 6–9 J.', action: 'AGR reinigen & Entlüftung', cost: '220–390 €', ifIgnored: 'Verkokung im Ansaugtrakt', damageCost: '750 €+' },
                  { tier: 'red', km: '120.000–165.000 km / 7–11 J.', action: 'Kompletter Steuerkettensatz hinten', cost: '1.600–2.500 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '4.500–6.500 €' },
                  { tier: 'orange', km: '170.000–215.000 km / 10–14 J.', action: 'DPF & Kupplung/ZMS', cost: '1.100–1.700 €', ifIgnored: 'Notlauf & Vibrationen', damageCost: '2.200 €+' },
                  { tier: 'red', km: '215.000–260.000+ km / 12–16 J.', action: 'Turbo & Hochdruckpumpe', cost: '950–1.800 €', ifIgnored: 'Späne im System', damageCost: '3.500 €+' }
                ]
              },
              ru: {
                headline: 'Бодрый 177-сильный дизель — максимальный риск ранней цепи N47',
                strengths: ['Отличная тяга 350 Н·м при скромных 5,2–6,0 л/100 км.', 'После установки обновлённого комплекта цепей служит намного спокойнее.'],
                watchouts: ['Ранние N47D20A/C 2007–2009 гг. известны самым частым износом цепи.', 'На части блоков 2007–2008 гг. встречались трещины между цилиндрами.'],
                beforeYouBuy: [
                  'Обязательно запустите холодный мотор и послушайте цепь у моторного щита.',
                  'Выбирайте поздний 2009+ N47D20C или машину с чеками замены цепи.',
                  'Проверьте уровень антифриза и отсутствие белого дыма под газом.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Строго масло каждые 10–12 тыс. км', cost: '€180–250', ifIgnored: 'Быстрый износ цепи', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '50–100 тыс. км / 3–6 лет', action: 'Топливный фильтр и свечи накала', cost: '€240–380', ifIgnored: 'Плохой старт', damageCost: '€800+' },
                  { tier: 'orange', km: '100–140 тыс. км / 6–9 лет', action: 'Чистка EGR и вентиляция картера', cost: '€220–390', ifIgnored: 'Нагар во впуске', damageCost: '€750+' },
                  { tier: 'red', km: '120–165 тыс. км / 7–11 лет', action: 'Полный комплект задних цепей ГРМ', cost: '€1 600–2 500', ifIgnored: 'Обрыв цепи', damageCost: '€4 500–6 500' },
                  { tier: 'orange', km: '170–215 тыс. км / 10–14 лет', action: 'Чистка DPF и сцепление/ДММ', cost: '€1 100–1 700', ifIgnored: 'Вибрации / авар. режим', damageCost: '€2 200+' },
                  { tier: 'red', km: '215–260+ тыс. км / 12–16 лет', action: 'Ревизия турбины и ТНВД', cost: '€950–1 800', ifIgnored: 'Стружка в топливной', damageCost: '€3 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Crisp GS6 6-MT', 'ZF 6HP Optional'], de: ['Präzise 6-Gang', 'ZF 6HP optional'], ru: ['Чёткая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.6, badges: { en: ['Watch FRM Module', 'CIC Beats CCC'], de: ['FRM-Modul prüfen', 'CIC top'], ru: ['Проверь FRM', 'CIC лучше CCC'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Quiet Autobahn', 'Firm on Runflats'], de: ['Ruhige Autobahn', 'Straff mit Runflat'], ru: ['Тихая трасса', 'Жёстко на Runflat'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Driver-Focused', 'Soft-Touch Dash'], de: ['Fahrerorientiert', 'Soft-Touch-Cockpit'], ru: ['Кокпит водителя', 'Мягкий пластик'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.7, badges: { en: ['1,600 kg Braked', '75 kg Roof Load'], de: ['1.600 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 600 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 7.8, badges: { en: ['7.9s 0–100 km/h', '230 km/h Vmax'], de: ['7,9s 0–100 km/h', '230 km/h Vmax'], ru: ['7,9с до 100 км/ч', '230 км/ч'] } },
          midRangeTorquePassing: { score: 8.4, badges: { en: ['350 Nm @ 1,750', 'Strong Highway'], de: ['350 Nm ab 1.750', 'Kräftiger Zug'], ru: ['350 Н·м с 1 750', 'Мощный обгон'] } },
          handlingAgility: { score: 8.9, badges: { en: ['50:50 Balance', 'Hydraulic Steering'], de: ['50:50-Balance', 'Hydraulik-Lenkung'], ru: ['Баланс 50:50', 'Гидроусилитель'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Firm Pedal Feel'], de: ['4× Scheiben · ~35,5m', 'Direktes Pedal'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 8.0, badges: { en: ['5.2–6.0 L/100km', '1,090 km Range'], de: ['5,2–6,0 L/100km', '1.090 km Reichweite'], ru: ['5,2–6,0 л/100 км', 'Запас 1 090 км'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 5 Diesel', 'Mod–High Ins.'], de: ['Euro-5-Diesel', 'Steuer/Vers. mittel'], ru: ['Euro 5 Дизель', 'Налог средний'] } },
          maintenanceRepairCosts: {
            score: 6.4,
            badges: { en: ['High Chain Risk', 'Broad Parts Supply'], de: ['Hohes Kettenrisiko', 'Großer Teilemarkt'], ru: ['Высокий риск цепи', 'Много запчастей'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Diesel fuel filter, breather & coolant', de: 'Kraftstofffilter, Entlüftung & Kühlmittel', ru: 'Топливный фильтр, сапун и ОЖ' }, cost: '€210–€340' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Crankshaft harmonic balancer & belt', de: 'Schwingungsdämpfer & Riemen', ru: 'Демпфер коленвала и ремень' }, cost: '€420–€680' }
              ],
              critical: [
                { when: { en: '120,000–165,000 km', de: '120.000–165.000 km', ru: '120–165 тыс. км' }, action: { en: 'Early N47 timing chain kit (engine/box out)', de: 'Früher N47-Steuerkettensatz hinten', ru: 'Замена ранней цепи ГРМ N47' }, cost: '€1,600–€2,500', risk: { en: 'Chain snap ruins engine valves', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи' }, damage: '€4,500–€6,500' },
                { when: { en: '160,000–215,000 km', de: '160.000–215.000 km', ru: '160–215 тыс. км' }, action: { en: 'DPF ash cleaning & EGR cooler check', de: 'DPF-Reinigung & AGR-Kühler', ru: 'Чистка DPF и охладитель EGR' }, cost: '€480–€950', risk: { en: 'Backpressure damages turbo', de: 'Gegendruck schädigt Turbo', ru: 'Противодавление убивает турбину' }, damage: '€1,800–€2,800' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Discount vs 184 HP', 'Chain Docs Key'], de: ['Günstiger als 184 PS', 'Ketten-Beleg zählt'], ru: ['Дешевле 184 л.с.', 'Важна цепь'] } }
        }
      },
      {
        id: '320d-n47-184',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€8,500',
            specOverrides: { sprint0100: '7.6 s', topSpeed: '233 km/h', realWorldFuel: '5.5–6.3 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.7, badges: { en: ['7.6s 0–100 km/h', '233 km/h Vmax'], de: ['7,6s 0–100 km/h', '233 km/h Vmax'], ru: ['7,6с до 100 км/ч', '233 км/ч'] } },
              efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km', '1,030 km Range'], de: ['5,5–6,3 L/100km', '1.030 km Reichweite'], ru: ['5,5–6,3 л/100 км', 'Запас 1 030 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-n47',
        dossierGroup: 'e90-chassis',
        isDefault: true,
        fuelType: 'diesel',
        hp: 184,
        drivetrain: 'RWD',
        engineBadge: '320d (2.0L N47) • 184 HP',
        engineSubLabel: {
          en: 'N47D20C Turbo-Diesel (03/2010–12/2011) • 6-MT • 380 Nm',
          de: 'N47D20C Turbodiesel (03/2010–12/2011) • 6-Gang • 380 Nm',
          ru: 'N47D20C Турбодизель (03/2010–12/2011) • 6-МКПП • 380 Н·м'
        },
        originalMsrp: { en: '€34,550 New', de: '34.550 € Neu', ru: '€34 550 новый' },
        estUsedPrice: '€7,900',
        perkLabel: { en: '380 Nm Punch • 1,100+ km Tank Range', de: '380 Nm Durchzug • 1.100+ km Reichweite', ru: 'Тяга 380 Н·м • Запас 1 100+ км' },
        remarkablePositives: {
          en: [
            'Strong 380 Nm torque with 7.5s 0–100 sprint',
            'Real-world 5.0–5.8 L/100km motorway economy',
            '50:50 rear-drive chassis and hydraulic steering',
            'Galvanized E90 shell resists outer panel rust',
            'Clean Euro 5 diesel access in most EU cities'
          ],
          de: [
            'Starke 380 Nm Durchzug und 7,5 s auf 100 km/h',
            'Sparsame 5,0–5,8 L/100km im Langstrecken-Alltag',
            '50:50-Heckantrieb und ehrliche Hydraulik-Lenkung',
            'Verzinkter E90-Aufbau schützt gut vor Rost',
            'Euro-5-Diesel mit breiter Autobahn-Reichweite'
          ],
          ru: [
            'Мощная тяга 380 Н·м и 7,5 с до 100 км/ч',
            'Реальный расход 5,0–5,8 л/100 км на трассе',
            'Развесовка 50:50 и живой гидроусилитель руля',
            'Оцинкованный кузов отлично держится от ржавчины',
            'Запас хода свыше 1 100 км на одном баке'
          ]
        },
        notableNegatives: {
          en: [
            'Rear-mounted timing chain replacement costs €1,500–€2,400',
            'Tight rear legroom and optional folding rear seat',
            'Runflat tyres make urban ride feel noticeably harsh',
            'DPF and EGR suffer badly on short city trips',
            'Peeling interior door pulls and FRM module risks'
          ],
          de: [
            'Rückseitige Steuerkette kostet 1.500–2.400 € Wechsel',
            'Knappe Beinfreiheit hinten, Klappbank nur optional',
            'Runflat-Reifen machen Stadtstraßen spürbar hart',
            'DPF und AGR leiden stark unter viel Kurzstrecke',
            'Ablösender Türgriff-Softlack und FRM-Modul-Risiko'
          ],
          ru: [
            'Замена задней цепи ГРМ обходится в €1 500–2 400',
            'Тесно сзади, складная спинка только как опция',
            'Шины Runflat делают езду по городу жёсткой',
            'Сажевый фильтр и EGR страдают от коротких поездок',
            'Облезают ручки дверей и уязвим блок FRM'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel (N47D20C)', de: '2.0L Reihenvierzylinder Turbodiesel (N47)', ru: '2.0L R4 Турбодизель (N47D20C)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,600 kg',
          sprint0100: '7.5 s',
          topSpeed: '235 km/h',
          peakTorque: '380 Nm @ 1,750 rpm',
          passingPunch: { en: 'Effortless · 380 Nm Mid-Range', de: 'Souverän · 380 Nm Durchzug', ru: 'Уверенная · 380 Н·м' },
          realWorldFuel: '5.0–5.8 L/100km',
          tankRange: '61 L (~1,120 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 6.2,
            badges: { en: ['Check Rear Chain', 'Strong Core Block'], de: ['Hintere Kette prüfen', 'Robuster Grundblock'], ru: ['Проверь заднюю цепь', 'Крепкий блок'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Turbo-Diesel (N47D20C)', de: '2.0L Reihenvierzylinder Turbodiesel (N47)', ru: '2.0L R4 турбодизель (N47D20C)' } },
                  { k: 'displacement', v: '1,995 cc' },
                  { k: 'output', v: { en: '135 kW (184 HP)', de: '135 kW (184 PS)', ru: '135 кВт (184 л.с.)' } }
                ],
                note: { en: 'Updated 184 HP N47C improves refinement, but rear timing chain wear remains the key inspection point.', de: 'Der überarbeitete 184-PS-N47C läuft kultivierter, die rückseitige Steuerkette bleibt aber der wichtigste Prüfpunkt.', ru: 'Обновлённый N47C (184 л.с.) тише, но задняя цепь ГРМ остаётся главным пунктом проверки.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Frugal 184 HP Diesel — Rear Timing Chain Is the Make-or-Break Item',
                strengths: [
                  'Core block, injectors, and turbo handle 300,000+ km comfortably on highway commutes.',
                  'Exceptional torque-to-fuel ratio unmatched by petrol rivals of the same era.'
                ],
                watchouts: [
                  'Rear-mounted timing chain sits against the firewall, requiring engine/gearbox removal if worn.',
                  'Short city drives rapidly clog the particulate filter and EGR cooler.'
                ],
                beforeYouBuy: [
                  'Listen dead cold near the rear of the engine bay for rhythmic metallic scraping or chain ticking.',
                  'Ask for invoices proving updated timing chain guides or 10–15k km oil-change intervals.',
                  'Check exhaust tailpipe for soot indicating a cracked or gutted particulate filter.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '12,000–15,000 km oil changes (halve factory interval)', cost: '€180–€250', ifIgnored: 'Accelerated timing chain guide wear', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '60,000–110,000 km / 3–6 yrs', action: 'Fuel filter, glow plugs & harmonic balancer inspection', cost: '€240–€380', ifIgnored: 'Cold-start failures & shredded belt', damageCost: '€800–€1,500' },
                  { tier: 'orange', km: '110,000–150,000 km / 6–9 yrs', action: 'EGR valve cleaning & crankcase breather check', cost: '€220–€390', ifIgnored: 'Rough idle & intake soot buildup', damageCost: '€750–€1,300' },
                  { tier: 'red', km: '150,000–190,000 km / 8–12 yrs', action: 'Preventive timing chain kit (if any noise appears)', cost: '€1,500–€2,400', ifIgnored: 'Snapped chain destroying valves', damageCost: '€4,500–€6,500' },
                  { tier: 'orange', km: '180,000–220,000 km / 10–14 yrs', action: 'DPF ash cleaning & dual-mass flywheel / clutch', cost: '€1,100–€1,700', ifIgnored: 'Limp mode & heavy driveline vibration', damageCost: '€2,200+' },
                  { tier: 'red', km: '220,000–260,000+ km / 12–16 yrs', action: 'Turbo cartridge & high-pressure pump check', cost: '€950–€1,800', ifIgnored: 'Metal filings contaminating fuel system', damageCost: '€3,500–€5,000' }
                ]
              },
              de: {
                headline: 'Sparsamer 184-PS-Diesel — Hintere Steuerkette entscheidet über den Kauf',
                strengths: [
                  'Grundmotor, Injektoren und Lader schaffen auf Langstrecke problemlos 300.000+ km.',
                  'Starkes Verhältnis aus 380 Nm Durchzug und 5,0–5,8 L/100km im Alltag.'
                ],
                watchouts: [
                  'Steuerkette sitzt spritzwandseitig — ein Wechsel erfordert den Ausbau von Motor oder Getriebe.',
                  'Viel Stadtverkehr setzt Partikelfilter (DPF) und AGR-System schnell zu.'
                ],
                beforeYouBuy: [
                  'Motor absolut kalt starten und hinten am Block auf metallisches Schaben oder Tickern hören.',
                  'Rechnungen für einen Steuerkettenwechsel oder verkürzte 15.000-km-Ölwechsel verlangen.',
                  'Endrohr auf schwarzen Ruß prüfen (Hinweis auf defekten oder entfernten DPF).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Ölwechsel alle 12–15 Tkm (Werksintervall halbieren)', cost: '180–250 €', ifIgnored: 'Schnellerer Ketten- & Spannerverschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '60.000–110.000 km / 3–6 J.', action: 'Kraftstofffilter, Glühkerzen & Schwingungsdämpfer', cost: '240–380 €', ifIgnored: 'Kaltstartprobleme & Riemenriss', damageCost: '800–1.500 €' },
                  { tier: 'orange', km: '110.000–150.000 km / 6–9 J.', action: 'AGR-Ventil reinigen & Kurbelgehäuseentlüftung', cost: '220–390 €', ifIgnored: 'Unrunder Lauf & starke Verkokung', damageCost: '750–1.300 €' },
                  { tier: 'red', km: '150.000–190.000 km / 8–12 J.', action: 'Steuerketten-Satz vorsorglich bei Geräuschen', cost: '1.500–2.400 €', ifIgnored: 'Kettenriss mit Motorschaden', damageCost: '4.500–6.500 €' },
                  { tier: 'orange', km: '180.000–220.000 km / 10–14 J.', action: 'DPF-Reinigung sowie Kupplung & ZMS', cost: '1.100–1.700 €', ifIgnored: 'Notlauf & starke Vibrationen', damageCost: '2.200 €+' },
                  { tier: 'red', km: '220.000–260.000+ km / 12–16 J.', action: 'Turbolader & Hochdruckpumpe prüfen', cost: '950–1.800 €', ifIgnored: 'Späne im gesamten Kraftstoffsystem', damageCost: '3.500–5.000 €' }
                ]
              },
              ru: {
                headline: 'Экономичный дизель 184 л.с. — всё решает состояние задней цепи ГРМ',
                strengths: [
                  'Блок, форсунки и турбина легко проходят 300 000+ км в трассовом режиме.',
                  'Выдающийся баланс тяги 380 Н·м и расхода 5,0–5,8 л/100 км.'
                ],
                watchouts: [
                  'Цепь ГРМ расположена у моторного щита — замена требует снятия мотора или КПП.',
                  'Короткие городские поездки быстро забивают DPF и клапан EGR.'
                ],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и послушайте у моторного щита, нет ли шарканья цепи.',
                  'Запросите заказ-наряды на замену цепи или частые замены масла (10–15 тыс. км).',
                  'Проверьте выхлопную трубу на чёрную сажу (признак проблем с DPF).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Замена масла каждые 12–15 тыс. км', cost: '€180–250', ifIgnored: 'Ускоренный износ цепи ГРМ', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '60–110 тыс. км / 3–6 лет', action: 'Топливный фильтр, свечи накала и демпфер коленвала', cost: '€240–380', ifIgnored: 'Тяжёлый пуск и обрыв ремня', damageCost: '€800–1 500' },
                  { tier: 'orange', km: '110–150 тыс. км / 6–9 лет', action: 'Чистка EGR и проверка вентиляции картера', cost: '€220–390', ifIgnored: 'Нагар во впуске и потеря тяги', damageCost: '€750–1 300' },
                  { tier: 'red', km: '150–190 тыс. км / 8–12 лет', action: 'Превентивная замена комплекта цепей ГРМ', cost: '€1 500–2 400', ifIgnored: 'Обрыв цепи и гибель клапанов', damageCost: '€4 500–6 500' },
                  { tier: 'orange', km: '180–220 тыс. км / 10–14 лет', action: 'Чистка сажевого фильтра (DPF) и замена сцепления/ДММ', cost: '€1 100–1 700', ifIgnored: 'Аварийный режим и вибрации', damageCost: '€2 200+' },
                  { tier: 'red', km: '220–260+ тыс. км / 12–16 лет', action: 'Ревизия турбины и проверка ТНВД', cost: '€950–1 800', ifIgnored: 'Стружка в топливной системе', damageCost: '€3 500–5 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Crisp GS6 6-MT', 'ZF 6HP Optional'], de: ['Präzise 6-Gang', 'ZF 6HP optional'], ru: ['Чёткая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.7, badges: { en: ['Watch FRM Module', 'CIC Beats CCC'], de: ['FRM-Modul prüfen', 'CIC top'], ru: ['Проверь блок FRM', 'CIC лучше CCC'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Quiet Autobahn', 'Firm on Runflats'], de: ['Ruhige Autobahn', 'Straff mit Runflat'], ru: ['Тихая трасса', 'Жёстко на Runflat'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Driver-Focused', 'Soft-Touch Dash'], de: ['Fahrerorientiert', 'Soft-Touch-Cockpit'], ru: ['Кокпит водителя', 'Мягкий пластик'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC empfehlenswert'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', 'No Modern AEB'], de: ['5★ Euro NCAP', 'Ohne Notbrems-AEB'], ru: ['5★ Euro NCAP', 'Нет AEB'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 7.7, badges: { en: ['1,600 kg Braked', '75 kg Roof Load'], de: ['1.600 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 600 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 8.1, badges: { en: ['7.5s 0–100 km/h', '235 km/h Vmax'], de: ['7,5s 0–100 km/h', '235 km/h Vmax'], ru: ['7,5с до 100 км/ч', '235 км/ч'] } },
          midRangeTorquePassing: { score: 8.9, badges: { en: ['380 Nm @ 1,750', 'Strong Highway'], de: ['380 Nm ab 1.750', 'Starker Durchzug'], ru: ['380 Н·м с 1 750', 'Мощный обгон'] } },
          handlingAgility: { score: 8.9, badges: { en: ['50:50 Balance', 'Hydraulic Steering'], de: ['50:50-Balance', 'Hydraulik-Lenkung'], ru: ['Баланс 50:50', 'Гидроусилитель'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['4× Discs · ~35.5m', 'Firm Pedal Feel'], de: ['4× Scheiben · ~35,5m', 'Direktes Pedal'], ru: ['4× диски · ~35,5м', 'Чёткая педаль'] } },
          efficiencyFuel: { score: 8.2, badges: { en: ['5.0–5.8 L/100km', '1,120 km Range'], de: ['5,0–5,8 L/100km', '1.120 km Reichweite'], ru: ['5,0–5,8 л/100 км', 'Запас 1 120 км'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 5 Diesel', 'Mod–High Ins.'], de: ['Euro-5-Diesel', 'Steuer/Vers. mittel'], ru: ['Euro 5 Дизель', 'Налог средний'] } },
          maintenanceRepairCosts: {
            score: 6.7,
            badges: { en: ['Chain Cost Risk', 'Broad Parts Supply'], de: ['Ketten-Kostenrisiko', 'Großer Teilemarkt'], ru: ['Риск цены цепи', 'Много запчастей'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Diesel fuel filter, crankcase breather & coolant check', de: 'Kraftstofffilter, Entlüftung & Kühlmittel', ru: 'Топливный фильтр, вентиляция картера и антифриз' }, cost: '€210–€340' },
                { when: { en: '100,000 km / 6 yrs', de: '100.000 km / 6 Jahre', ru: '100 тыс. км / 6 лет' }, action: { en: 'Crankshaft harmonic balancer pulley & serpentine belt', de: 'Schwingungsdämpfer Kurbelwelle & Riemen', ru: 'Демпфер крутильных колебаний и ремень' }, cost: '€420–€680' }
              ],
              critical: [
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'N47 rear timing chain kit (engine/box out)', de: 'N47-Steuerkettensatz hinten wechseln', ru: 'Замена заднего комплекта цепей ГРМ N47' }, cost: '€1,500–€2,400', risk: { en: 'Chain snap & piston-valve collision', de: 'Kettenriss mit kapitalem Motorschaden', ru: 'Обрыв цепи и встреча клапанов' }, damage: '€4,500–€6,500' },
                { when: { en: '160,000–220,000 km', de: '160.000–220.000 km', ru: '160–220 тыс. км' }, action: { en: 'DPF ash cleaning & EGR cooler check', de: 'DPF-Reinigung & AGR-Kühler prüfen', ru: 'Чистка DPF и ревизия охладителя EGR' }, cost: '€480–€950', risk: { en: 'Exhaust backpressure damages turbo', de: 'Gegendruck beschädigt Turbolader', ru: 'Противодавление убивает турбину' }, damage: '€1,800–€2,800' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Strong Demand', 'Iconic E90 Shape'], de: ['Hohe Nachfrage', 'Beliebter E90'], ru: ['Высокий спрос', 'Ликвидный E90'] } }
        }
      },
      {
        id: '325d-m57-197',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€9,100',
            specOverrides: { sprint0100: '7.6 s', topSpeed: '233 km/h', realWorldFuel: '6.7–7.7 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.8, badges: { en: ['7.6s 0–100 km/h', '233 km/h Vmax'], de: ['7,6s 0–100 km/h', '233 km/h Vmax'], ru: ['7,6с до 100 км/ч', '233 км/ч'] } },
              efficiencyFuel: { score: 6.4, badges: { en: ['6.7–7.7 L/100km', '845 km Range'], de: ['6,7–7,7 L/100km', '845 km Reichweite'], ru: ['6,7–7,7 л/100 км', 'Запас 845 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-m57-i6',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 197,
        drivetrain: 'RWD',
        engineBadge: '325d (3.0L M57) • 197 HP',
        engineSubLabel: {
          en: 'M57D30TU2UL I6 Diesel (09/2006–02/2010) • 6-MT • 400 Nm',
          de: 'M57D30TU2UL R6-Diesel (09/2006–02/2010) • 6-Gang • 400 Nm',
          ru: 'M57D30TU2UL R6 Дизель (09/2006–02/2010) • 6-МКПП • 400 Н·м'
        },
        originalMsrp: { en: '€37,950 New', de: '37.950 € Neu', ru: '€37 950 новый' },
        estUsedPrice: '€8,600',
        perkLabel: { en: 'Front Chain • No Swirl Flaps • Hidden Gem I6', de: 'Vordere Kette • Ohne Drallklappen • Geheimtipp', ru: 'Передняя цепь • Без заслонок • Скрытый хит' },
        remarkablePositives: {
          en: [
            'Bulletproof front-chain 3.0L M57 with zero swirl flaps',
            'Effortless 400 Nm plateau from just 1,300 rpm',
            'Silky inline-6 refinement with 1,800 kg towing rating',
            'Detuned output puts minimal stress on turbo and block',
            'Arguably the longest-lasting diesel ever built in an E90'
          ],
          de: [
            'Unverwüstlicher 3,0L-M57 mit vorderer Kette ohne Drallklappen',
            'Souveräne 400 Nm schon ab 1.300/min',
            'Seidige R6-Laufkultur und 1.800 kg Anhängelast',
            'Schonende Leistungsstufe schont Block und Turbolader',
            'Wohl der langlebigste Diesel der gesamten E90-Baureihe'
          ],
          ru: [
            'Легендарный 3.0L M57 с передней цепью без вихревых заслонок',
            'Уверенная полка 400 Н·м уже с 1 300 об/мин',
            'Бархатный ход R6 и прицеп до 1 800 кг',
            'Дефорсированный режим бережёт блок и турбину',
            'Самый долговечный дизель за всю историю E90'
          ]
        },
        notableNegatives: {
          en: [
            'Euro 4 diesel restricts some urban low-emission zones',
            '3.0L diesel annual road tax and insurance are steep',
            'Thirstier 6.2–7.2 L/100km than 4-cylinder 320d',
            'Heavy front end slightly reduces turn-in nimbleness',
            'Hard to find clean low-mileage examples on market'
          ],
          de: [
            'Euro-4-Diesel schränkt manche Umweltzonen ein',
            'Hohe 3,0L-Kfz-Steuer und gehobene Versicherung',
            'Durstiger (6,2–7,2 L/100km) als Vierzylinder-320d',
            'Schwerer Sechszylinder auf der Vorderachse',
            'Gepflegte Exemplare sind auf dem Markt rar'
          ],
          ru: [
            'Класс Euro 4 ограничивает часть эко-зон',
            'Высокий налог и страховка за 3.0L дизель',
            'Расход 6,2–7,2 л/100 км выше, чем у 320d',
            'Тяжёлый передок с чугунно-алюминиевой шестёркой',
            'Живые экземпляры с малым пробегом редки'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L I6 Turbo-Diesel (M57D30TU2UL)', de: '3.0L Reihensechszylinder Turbodiesel (M57)', ru: '3.0L R6 Турбодизель (M57D30TU2UL)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,800 kg',
          sprint0100: '7.4 s',
          topSpeed: '235 km/h',
          peakTorque: '400 Nm @ 1,300 rpm',
          passingPunch: { en: 'Effortless · Silky 400 Nm Idle Surge', de: 'Souverän · 400 Nm ab Standgas', ru: 'Бархатная · 400 Н·м с низов' },
          realWorldFuel: '6.2–7.2 L/100km',
          tankRange: '61 L (~910 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.6,
            badges: { en: ['Front Timing Chain', 'Zero Swirl Flaps'], de: ['Vordere Steuerkette', 'Ohne Drallklappen'], ru: ['Передняя цепь', 'Без заслонок'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Turbo-Diesel (M57D30TU2UL)', de: '3.0L R6 Turbodiesel (M57D30TU2UL)', ru: '3.0L R6 турбодизель (M57D30TU2UL)' } },
                  { k: 'displacement', v: '2,993 cc' },
                  { k: 'output', v: { en: '145 kW (197 HP)', de: '145 kW (197 PS)', ru: '145 кВт (197 л.с.)' } }
                ],
                note: { en: 'The insider’s E90 diesel champion: under-stressed 3.0L M57 with front chain and no factory swirl flaps.', de: 'Der Geheimtipp unter allen E90-Dieseln: gedrosselter 3,0L-M57 mit vorderer Kette ohne Drallklappen.', ru: 'Скрытый чемпион среди дизелей E90: 3.0L M57 с передней цепью и без вихревых заслонок.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'The Hidden Gem E90 Diesel — Front-Chain M57 Without Swirl Flaps',
                strengths: ['Factory omission of intake swirl flaps eliminates the M57’s biggest failure risk.', 'Under-stressed 197 HP output routinely passes 450,000+ km with basic oil servicing.'],
                watchouts: ['Main and EGR thermostats fail open, preventing proper DPF regeneration.', 'Crankshaft harmonic balancer rubber cracks with age past 160,000 km.'],
                beforeYouBuy: [
                  'Verify coolant reaches a rock-steady 88–90 °C during the test drive.',
                  'Inspect the rubber crankshaft pulley damper at the front of the engine for cracks.',
                  'Confirm clean tailpipe and check ZF 6HP shifts if automatic.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–4 yrs', action: '12–15k km oil changes & fuel filter', cost: '€210–€290', ifIgnored: 'Injectors & turbo age faster', damageCost: '€1,400+' },
                  { tier: 'yellow', km: '60,000–120,000 km / 4–7 yrs', action: 'Main & EGR thermostats + glow plugs', cost: '€320–€480', ifIgnored: 'Cold running clogs DPF', damageCost: '€1,200+' },
                  { tier: 'orange', km: '120,000–170,000 km / 7–11 yrs', action: 'Crank pulley damper & drive belt kit', cost: '€480–€740', ifIgnored: 'Belt throw stops power steering', damageCost: '€1,200+' },
                  { tier: 'orange', km: '170,000–225,000 km / 10–14 yrs', action: 'Clutch/DMF (or ZF 6HP fluid/pan)', cost: '€780–€1,450', ifIgnored: 'Driveline vibration / slip', damageCost: '€2,100+' },
                  { tier: 'orange', km: '225,000–280,000 km / 13–17 yrs', action: 'DPF ash cleaning & turbo seal check', cost: '€750–€1,350', ifIgnored: 'Exhaust backpressure wears turbo', damageCost: '€2,000+' },
                  { tier: 'yellow', km: '280,000–350,000+ km / 16–20 yrs', action: 'Injector flow test & exhaust manifold gasket', cost: '€650–€1,200', ifIgnored: 'Uneven idle & smoke', damageCost: '€2,200+' }
                ]
              },
              de: {
                headline: 'Der Geheimtipp-E90-Diesel — M57 ohne Drallklappen mit vorderer Kette',
                strengths: ['Keine Werks-Drallklappen nehmen dem M57 sein bekanntestes Risiko.', 'Schonende 197 PS erreichen bei Pflege spielend 450.000+ km.'],
                watchouts: ['Defekte Thermostate verhindern die DPF-Regeneration.', 'Gummi des Schwingungsdämpfers reißt ab ca. 160.000 km.'],
                beforeYouBuy: [
                  'Bei Probefahrt konstante 88–90 °C Kühlmitteltemperatur ablesen.',
                  'Schwingungsdämpfer vorn an der Kurbelwelle auf Risse prüfen.',
                  'Auspuffendrohr und ggf. weiche ZF-Automatik-Schaltungen testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–4 J.', action: 'Öl alle 12–15 Tkm & Filter', cost: '210–290 €', ifIgnored: 'Schnellerer Verschleiß', damageCost: '1.400 €+' },
                  { tier: 'yellow', km: '60.000–120.000 km / 4–7 J.', action: 'Thermostate & Glühkerzen', cost: '320–480 €', ifIgnored: 'DPF verstopft', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '120.000–170.000 km / 7–11 J.', action: 'Schwingungsdämpfer & Riemen', cost: '480–740 €', ifIgnored: 'Riemenabwurf', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '170.000–225.000 km / 10–14 J.', action: 'Kupplung/ZMS oder ZF-Ölservice', cost: '780–1.450 €', ifIgnored: 'Ruckeln / Verschleiß', damageCost: '2.100 €+' },
                  { tier: 'orange', km: '225.000–280.000 km / 13–17 J.', action: 'DPF-Reinigung & Turbo-Check', cost: '750–1.350 €', ifIgnored: 'Gegendruck schädigt Turbo', damageCost: '2.000 €+' },
                  { tier: 'yellow', km: '280.000–350.000+ km / 16–20 J.', action: 'Injektor-Test & Krümmerdichtung', cost: '650–1.200 €', ifIgnored: 'Unrunder Leerlauf', damageCost: '2.200 €+' }
                ]
              },
              ru: {
                headline: 'Скрытый шедевр E90 — M57 с передней цепью и без заслонок',
                strengths: ['С завода нет вихревых заслонок — главная болезнь M57 исключена.', 'Щадящие 197 л.с. спокойно проходят 450 000+ км.'],
                watchouts: ['Отказ термостатов срывает регенерацию сажевого фильтра.', 'Резина демпфера коленвала трескается после 160 тыс. км.'],
                beforeYouBuy: [
                  'Проверьте стабильные 88–90 °C охлаждающей жидкости на ходу.',
                  'Осмотрите демпфер шкива коленвала на трещины.',
                  'Проверьте чистоту трубы и плавность автомата ZF 6HP.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–4 г.', action: 'Масло 12–15 тыс. км и фильтры', cost: '€210–290', ifIgnored: 'Ускоренный износ', damageCost: '€1 400+' },
                  { tier: 'yellow', km: '60–120 тыс. км / 4–7 лет', action: 'Оба термостата и свечи накала', cost: '€320–480', ifIgnored: 'Забивается DPF', damageCost: '€1 200+' },
                  { tier: 'orange', km: '120–170 тыс. км / 7–11 лет', action: 'Демпфер коленвала и ремень', cost: '€480–740', ifIgnored: 'Обрыв/сброс ремня', damageCost: '€1 200+' },
                  { tier: 'orange', km: '170–225 тыс. км / 10–14 лет', action: 'Сцепление/ДММ или масло ZF', cost: '€780–1 450', ifIgnored: 'Вибрации и износ', damageCost: '€2 100+' },
                  { tier: 'orange', km: '225–280 тыс. км / 13–17 лет', action: 'Чистка DPF и проверка турбины', cost: '€750–1 350', ifIgnored: 'Износ турбины', damageCost: '€2 000+' },
                  { tier: 'yellow', km: '280–350+ тыс. км / 16–20 лет', action: 'Тест форсунок и прокладка коллектора', cost: '€650–1 200', ifIgnored: 'Неровный ход', damageCost: '€2 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Strong GS6 6-MT', 'ZF 6HP Optional'], de: ['Starke 6-Gang', 'ZF 6HP optional'], ru: ['Крепкая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.5, badges: { en: ['Older CCC iDrive', 'Watch FRM Module'], de: ['Älteres CCC-iDrive', 'FRM-Modul prüfen'], ru: ['Ранний CCC iDrive', 'Проверь FRM'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['Silky I6 Cruise', 'Quiet Autobahn'], de: ['Seidiger R6-Lauf', 'Ruhige Autobahn'], ru: ['Мягкий R6', 'Тихая трасса'] } },
          interiorQualityFeatures: { score: 7.4, badges: { en: ['Driver-Focused', 'Soft-Touch Dash'], de: ['Fahrerorientiert', 'Soft-Touch-Cockpit'], ru: ['Кокпит водителя', 'Мягкий пластик'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 8.1, badges: { en: ['1,800 kg Braked', '75 kg Roof Load'], de: ['1.800 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 800 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 8.2, badges: { en: ['7.4s 0–100 km/h', '235 km/h Vmax'], de: ['7,4s 0–100 km/h', '235 km/h Vmax'], ru: ['7,4с до 100 км/ч', '235 км/ч'] } },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm @ 1,300', 'Effortless I6'], de: ['400 Nm ab 1.300', 'Souveräner R6'], ru: ['400 Н·м с 1 300', 'Бархатный R6'] } },
          handlingAgility: { score: 8.6, badges: { en: ['Balanced Chassis', 'Slightly Heavier Nose'], de: ['Stabile Balance', 'Schwerere Front'], ru: ['Баланс шасси', 'Тяжелее передок'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['Larger 325d Discs', '~35.5m 100–0'], de: ['Größere 325d-Bremse', '~35,5m 100–0'], ru: ['Усиленные диски', '~35,5м 100–0'] } },
          efficiencyFuel: { score: 6.9, badges: { en: ['6.2–7.2 L/100km', '910 km Range'], de: ['6,2–7,2 L/100km', '910 km Reichweite'], ru: ['6,2–7,2 л/100 км', 'Запас 910 км'] } },
          taxInsuranceNorm: { score: 4.5, badges: { en: ['Euro 4 · 3.0L Tax', 'Higher Ins.'], de: ['Euro 4 · 3,0L Steuer', 'Hohe Vers.'], ru: ['Euro 4 · 3.0L налог', 'Выше страховка'] } },
          maintenanceRepairCosts: {
            score: 7.8,
            badges: { en: ['No Rear Chain Bill', 'Durable M57 Core'], de: ['Kein Kettenrisiko', 'Robuster M57'], ru: ['Без риска цепи', 'Крепкий M57'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Main & EGR thermostats plus fuel filter', de: 'Haupt- & AGR-Thermostat plus Filter', ru: 'Оба термостата и топливный фильтр' }, cost: '€240–€380' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crankshaft harmonic balancer & belt', de: 'Schwingungsdämpfer & Riemen', ru: 'Демпфер коленвала и ремень' }, cost: '€480–€740' }
              ],
              critical: [
                { when: { en: '170,000–240,000 km', de: '170.000–240.000 km', ru: '170–240 тыс. км' }, action: { en: 'DPF ash cleaning & exhaust manifold gasket', de: 'DPF-Reinigung & Krümmerdichtung', ru: 'Чистка DPF и прокладка коллектора' }, cost: '€750–€1,350', risk: { en: 'Exhaust backpressure wears turbo', de: 'Gegendruck schädigt Turbo', ru: 'Износ турбины' }, damage: '€2,000+' },
                { when: { en: '180,000–250,000 km', de: '180.000–250.000 km', ru: '180–250 тыс. км' }, action: { en: 'Glow plugs, controller & turbo check', de: 'Glühkerzen, Steuergerät & Turbo', ru: 'Свечи накала, реле и турбина' }, cost: '€450–€950', risk: { en: 'Cold-start faults & DPF soot', de: 'Startprobleme & DPF-Ruß', ru: 'Тяжёлый пуск и сажа' }, damage: '€1,600+' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Insider Favorite', 'Very High Floor'], de: ['Kenner-Geheimtipp', 'Sehr wertstabil'], ru: ['Выбор знатоков', 'Высокая цена'] } }
        }
      },
      {
        id: '325d-n57-204',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€10,200',
            specOverrides: { sprint0100: '7.2 s', topSpeed: '240 km/h', realWorldFuel: '6.3–7.3 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.3, badges: { en: ['7.2s 0–100 km/h', '240 km/h Vmax'], de: ['7,2s 0–100 km/h', '240 km/h Vmax'], ru: ['7,2с до 100 км/ч', '240 км/ч'] } },
              efficiencyFuel: { score: 6.8, badges: { en: ['6.3–7.3 L/100km', '895 km Range'], de: ['6,3–7,3 L/100km', '895 km Reichweite'], ru: ['6,3–7,3 л/100 км', 'Запас 895 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-i6',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 204,
        drivetrain: 'RWD',
        engineBadge: '325d (3.0L N57) • 204 HP',
        engineSubLabel: {
          en: 'N57D30U0 I6 Turbo-Diesel (03/2010–12/2011) • 6-MT • 430 Nm',
          de: 'N57D30U0 R6-Turbodiesel (03/2010–12/2011) • 6-Gang • 430 Nm',
          ru: 'N57D30U0 R6 Турбодизель (03/2010–12/2011) • 6-МКПП • 430 Н·м'
        },
        originalMsrp: { en: '€39,550 New', de: '39.550 € Neu', ru: '€39 550 новый' },
        estUsedPrice: '€9,700',
        perkLabel: { en: 'Detuned Euro 5 N57 • 430 Nm • 5.8–6.8 L', de: 'Gedrosselter Euro-5-N57 • 430 Nm • 5,8–6,8 L', ru: 'Дефорсир. Euro 5 N57 • 430 Н·м • 5,8–6,8 л' },
        remarkablePositives: {
          en: [
            'Silky 3.0L inline-6 diesel with strong 430 Nm torque',
            '7.0s 0–100 km/h and 242 km/h effortless Autobahn pace',
            'Clean Euro 5 rating with frugal 5.8–6.8 L/100km cruising',
            'Under-stressed N57 tune runs quieter and cooler than 330d',
            'Late LCI CIC iDrive and 1,800 kg towing rating'
          ],
          de: [
            'Seidiger 3,0L-R6-Diesel mit kräftigen 430 Nm',
            '7,0 s auf 100 km/h und mühelose 242 km/h Vmax',
            'Euro-5-Norm bei sparsamen 5,8–6,8 L/100km',
            'Entspannte Abstimmung schont den N57-Grundmotor',
            'Spätes LCI mit CIC-iDrive und 1.800 kg Zuglast'
          ],
          ru: [
            'Бархатный 3.0L R6 с солидной тягой 430 Н·м',
            '7,0 с до 100 км/ч и лёгкие 242 км/ч на трассе',
            'Чистый Euro 5 при расходе 5,8–6,8 л/100 км',
            'Щадящая прошивка бережёт мотор N57',
            'Свежий рестайлинг, CIC iDrive и прицеп 1 800 кг'
          ]
        },
        notableNegatives: {
          en: [
            'Rear-mounted N57 timing chain costs €1,800–€2,600',
            '3.0L diesel annual road tax and insurance are steep',
            'High-pressure fuel pump risks metal debris if neglected',
            'Heavy front end slightly reduces turn-in agility',
            'Short city runs clog DPF and EGR cooler rapidly'
          ],
          de: [
            'Rückseitige N57-Steuerkette kostet 1.800–2.600 €',
            'Hohe 3,0L-Kfz-Steuer und gehobene Versicherung',
            'Hochdruckpumpe kann bei Wartungsmangel spänen',
            'Schwerer Sechszylinder auf der Vorderachse',
            'Kurzstrecke verstopft DPF und AGR-Kühler rasch'
          ],
          ru: [
            'Задняя цепь ГРМ N57 стоит €1 800–2 600 при замене',
            'Высокий налог и страховка за 3.0L дизель',
            'ТНВД опасен стружкой при плохом топливе',
            'Тяжелее передок в крутых поворотах',
            'Короткие поездки забивают DPF и EGR'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L I6 Turbo-Diesel (N57D30U0)', de: '3.0L Reihensechszylinder Turbodiesel (N57)', ru: '3.0L R6 Турбодизель (N57D30U0)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,800 kg',
          sprint0100: '7.0 s',
          topSpeed: '242 km/h',
          peakTorque: '430 Nm @ 1,750 rpm',
          passingPunch: { en: 'Effortless · 430 Nm Smooth Pull', de: 'Souverän · 430 Nm Durchzug', ru: 'Уверенная · 430 Н·м' },
          realWorldFuel: '5.8–6.8 L/100km',
          tankRange: '61 L (~965 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.5,
            badges: { en: ['Detuned I6 N57', 'Rear Chain Check'], de: ['Schonender N57', 'Hintere Kette prüfen'], ru: ['Щадящий N57', 'Проверь цепь ГРМ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Turbo-Diesel (N57D30U0)', de: '3.0L R6 Turbodiesel (N57D30U0)', ru: '3.0L R6 турбодизель (N57D30U0)' } },
                  { k: 'displacement', v: '2,993 cc' },
                  { k: 'output', v: { en: '150 kW (204 HP)', de: '150 kW (204 PS)', ru: '150 кВт (204 л.с.)' } }
                ],
                note: { en: 'Detuned Euro 5 N57 delivers strong torque and lower thermal stress than the 330d — respect oil intervals.', de: 'Gedrosselter Euro-5-N57 mit weniger thermischer Last als der 330d — kurze Ölwechsel bleiben Pflicht.', ru: 'Дефорсированный Euro 5 N57 нагружен меньше 330d, но интервал масла 10–15 тыс. км обязателен.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Relaxed Euro 5 Straight-Six Diesel — Verify Chain & EGR Cooler',
                strengths: ['Smooth 430 Nm straight-six torque paired with under 6.5 L/100km highway fuel.', 'Less thermal load on bearings and turbo than 245 HP 330d.'],
                watchouts: ['Shares the rear-mounted N57 timing chain layout.', 'Check EGR cooler leakage/recall and timely fuel filter changes.'],
                beforeYouBuy: [
                  'Listen cold for any metallic chain rattle at the rear of the block.',
                  'Check stamped oil-change history (10–15k km) and clean fuel filter records.',
                  'Confirm no sweet coolant smell or white smoke from the EGR cooler.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '10–15k km oil changes & clean fuel filter', cost: '€230–€330', ifIgnored: 'Accelerated chain & bearing wear', damageCost: '€2,500+' },
                  { tier: 'yellow', km: '60,000–120,000 km / 3–6 yrs', action: 'Glow plugs, fluid checks & ZF pan (if AT)', cost: '€420–€690', ifIgnored: 'Hard starts / rough AT shifts', damageCost: '€1,500+' },
                  { tier: 'orange', km: '120,000–170,000 km / 6–9 yrs', action: 'EGR cooler check & crank pulley damper', cost: '€450–€780', ifIgnored: 'Coolant leak / belt throw', damageCost: '€1,800+' },
                  { tier: 'red', km: '170,000–215,000 km / 8–12 yrs', action: 'Preventive timing chain kit if audible', cost: '€1,800–€2,600', ifIgnored: 'Chain snap ruins I6 block', damageCost: '€5,500–€8,000' },
                  { tier: 'orange', km: '205,000–245,000 km / 10–14 yrs', action: 'DPF ash cleaning & turbo seal check', cost: '€750–€1,400', ifIgnored: 'Turbo wear from backpressure', damageCost: '€2,200+' },
                  { tier: 'red', km: '245,000–300,000+ km / 12–16 yrs', action: 'HPFP & injector flow inspection', cost: '€1,100–€2,200', ifIgnored: 'Metal filings ruin fuel rail', damageCost: '€4,500–€6,500' }
                ]
              },
              de: {
                headline: 'Souveräner Euro-5-R6-Diesel — Kette & AGR-Kühler prüfen',
                strengths: ['Seidige 430 Nm bei unter 6,5 L/100km Autobahnverbrauch.', 'Geringere thermische Last auf Lagern und Lader als im 330d.'],
                watchouts: ['Dieselbe rückseitige N57-Steuerkette wie im 330d.', 'AGR-Kühler auf Dichtheit/Rückrufe und Kraftstofffilter-Intervalle prüfen.'],
                beforeYouBuy: [
                  'Kaltstart hinten am Block auf Kettengeräusche abhören.',
                  'Lückenlose 10–15 Tkm-Ölwechsel und Kraftstofffilter-Belege prüfen.',
                  'Auf Kühlmittelgeruch oder weißen Rauch achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 10–15 Tkm & Filter', cost: '230–330 €', ifIgnored: 'Ketten- & Lagerverschleiß', damageCost: '2.500 €+' },
                  { tier: 'yellow', km: '60.000–120.000 km / 3–6 J.', action: 'Glühkerzen & ggf. ZF-Ölwanne', cost: '420–690 €', ifIgnored: 'Start-/Schaltprobleme', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '120.000–170.000 km / 6–9 J.', action: 'AGR-Kühler & Schwingungsdämpfer', cost: '450–780 €', ifIgnored: 'Leckage / Riemenriss', damageCost: '1.800 €+' },
                  { tier: 'red', km: '170.000–215.000 km / 8–12 J.', action: 'Steuerketten-Satz bei Geräusch', cost: '1.800–2.600 €', ifIgnored: 'Kettenriss / Motorschaden', damageCost: '5.500–8.000 €' },
                  { tier: 'orange', km: '205.000–245.000 km / 10–14 J.', action: 'DPF-Reinigung & Turbo-Check', cost: '750–1.400 €', ifIgnored: 'Hitzeschaden am Lader', damageCost: '2.200 €+' },
                  { tier: 'red', km: '245.000–300.000+ km / 12–16 J.', action: 'Hochdruckpumpe & Injektor-Test', cost: '1.100–2.200 €', ifIgnored: 'Späne im System', damageCost: '4.500–6.500 €' }
                ]
              },
              ru: {
                headline: 'Спокойный Euro 5 R6 — проверьте заднюю цепь и охладитель EGR',
                strengths: ['430 Н·м в формате рядной шестёрки при расходе ~6,3 л/100 км.', 'Ниже тепловая нагрузка на подшипники и турбину, чем у 330d.'],
                watchouts: ['Та же задняя цепь ГРМ N57.', 'Проверьте герметичность охладителя EGR и историю топливного фильтра.'],
                beforeYouBuy: [
                  'На холодную послушайте заднюю часть блока на предмет шелеста цепи.',
                  'Сверьте чеки на замену масла (10–15 тыс. км) и топливного фильтра.',
                  'Убедитесь в отсутствии запаха антифриза и белого дыма.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 10–15 тыс. км и фильтр', cost: '€230–330', ifIgnored: 'Износ цепи и вкладышей', damageCost: '€2 500+' },
                  { tier: 'yellow', km: '60–120 тыс. км / 3–6 лет', action: 'Свечи накала и масло ZF (если АКПП)', cost: '€420–690', ifIgnored: 'Плохой пуск / толчки', damageCost: '€1 500+' },
                  { tier: 'orange', km: '120–170 тыс. км / 6–9 лет', action: 'Охладитель EGR и демпфер коленвала', cost: '€450–780', ifIgnored: 'Утечка ОЖ / ремень', damageCost: '€1 800+' },
                  { tier: 'red', km: '170–215 тыс. км / 8–12 лет', action: 'Замена задних цепей ГРМ N57', cost: '€1 800–2 600', ifIgnored: 'Обрыв цепи', damageCost: '€5 500–8 000' },
                  { tier: 'orange', km: '205–245 тыс. км / 10–14 лет', action: 'Чистка DPF и проверка турбины', cost: '€750–1 400', ifIgnored: 'Перегрев турбины', damageCost: '€2 200+' },
                  { tier: 'red', km: '245–300+ тыс. км / 12–16 лет', action: 'Диагностика ТНВД и форсунок', cost: '€1 100–2 200', ifIgnored: 'Стружка в топливной', damageCost: '€4 500–6 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Strong GS6 6-MT', 'ZF 6HP Optional'], de: ['Starke 6-Gang', 'ZF 6HP optional'], ru: ['Крепкая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.7, badges: { en: ['Watch FRM Module', 'CIC iDrive Std.'], de: ['FRM-Modul prüfen', 'CIC-iDrive Serie'], ru: ['Проверь FRM', 'CIC iDrive база'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['Silky I6 Cruise', 'Quiet Autobahn'], de: ['Seidiger R6-Lauf', 'Ruhige Autobahn'], ru: ['Мягкий R6', 'Тихая трасса'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Driver-Focused', 'Soft-Touch Dash'], de: ['Fahrerorientiert', 'Soft-Touch-Cockpit'], ru: ['Кокпит водителя', 'Мягкий пластик'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 8.1, badges: { en: ['1,800 kg Braked', '75 kg Roof Load'], de: ['1.800 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 800 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 8.5, badges: { en: ['7.0s 0–100 km/h', '242 km/h Vmax'], de: ['7,0s 0–100 km/h', '242 km/h Vmax'], ru: ['7,0с до 100 км/ч', '242 км/ч'] } },
          midRangeTorquePassing: { score: 9.7, badges: { en: ['430 Nm @ 1,750', 'Autobahn Pull'], de: ['430 Nm ab 1.750', 'Starker Durchzug'], ru: ['430 Н·м с 1 750', 'Мощный обгон'] } },
          handlingAgility: { score: 8.6, badges: { en: ['Balanced Chassis', 'Slightly Heavier Nose'], de: ['Stabile Balance', 'Schwerere Front'], ru: ['Баланс шасси', 'Тяжелее передок'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['Larger 325d Discs', '~35.5m 100–0'], de: ['Größere 325d-Bremse', '~35,5m 100–0'], ru: ['Усиленные диски', '~35,5м 100–0'] } },
          efficiencyFuel: { score: 7.3, badges: { en: ['5.8–6.8 L/100km', '965 km Range'], de: ['5,8–6,8 L/100km', '965 km Reichweite'], ru: ['5,8–6,8 л/100 км', 'Запас 965 км'] } },
          taxInsuranceNorm: { score: 4.9, badges: { en: ['Euro 5 · 3.0L Tax', 'High Insurance'], de: ['Euro 5 · 3,0L Steuer', 'Hohe Vers.'], ru: ['Euro 5 · 3.0L налог', 'Высокая страх.'] } },
          maintenanceRepairCosts: {
            score: 6.9,
            badges: { en: ['I6 Parts Pricier', 'Fuel-Rail Care'], de: ['Teurere R6-Teile', 'HDP beachten'], ru: ['Дорогие запчасти', 'Контроль ТНВД'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Fuel filter, glow plugs & coolant check', de: 'Kraftstofffilter, Glühkerzen & Kühlmittel', ru: 'Топливный фильтр, свечи и антифриз' }, cost: '€310–€480' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & intake cleaning', de: 'Schwingungsdämpfer & Ansaugung reinigen', ru: 'Демпфер коленвала и чистка впуска' }, cost: '€580–€900' }
              ],
              critical: [
                { when: { en: '170,000–215,000 km', de: '170.000–215.000 km', ru: '170–215 тыс. км' }, action: { en: 'N57 rear timing chain kit', de: 'N57-Steuerkettensatz hinten', ru: 'Замена задней цепи ГРМ N57' }, cost: '€1,800–€2,600', risk: { en: 'Chain failure destroys I6 engine', de: 'Kettenriss / Motorschaden', ru: 'Обрыв цепи' }, damage: '€5,500–€8,000' },
                { when: { en: '190,000–255,000 km', de: '190.000–255.000 km', ru: '190–255 тыс. км' }, action: { en: 'HPFP & EGR cooler replacement', de: 'Hochdruckpumpe & AGR-Kühler', ru: 'ТНВД и охладитель EGR' }, cost: '€1,100–€2,200', risk: { en: 'Metal shavings ruin all 6 injectors', de: 'Späne zerstören alle 6 Injektoren', ru: 'Стружка убивает все 6 форсунок' }, damage: '€4,500–€6,500' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Sought-After LCI', 'Strong Retention'], de: ['Gesuchter LCI-R6', 'Sehr wertstabil'], ru: ['Ликвидный рест', 'Высокая цена'] } }
        }
      },
      {
        id: '330d-m57-231',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€9,500',
            specOverrides: { sprint0100: '6.8 s', topSpeed: '248 km/h', realWorldFuel: '7.0–8.0 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.7, badges: { en: ['6.8s 0–100 km/h', '248 km/h Vmax'], de: ['6,8s 0–100 km/h', '248 km/h Vmax'], ru: ['6,8с до 100 км/ч', '248 км/ч'] } },
              efficiencyFuel: { score: 6.1, badges: { en: ['7.0–8.0 L/100km', '810 km Range'], de: ['7,0–8,0 L/100km', '810 km Reichweite'], ru: ['7,0–8,0 л/100 км', 'Запас 810 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-m57-i6',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 231,
        drivetrain: 'RWD',
        engineBadge: '330d (3.0L M57) • 231 HP',
        engineSubLabel: {
          en: 'M57D30TU2 I6 Turbo-Diesel (09/2005–08/2008) • 6-MT • 500 Nm',
          de: 'M57D30TU2 R6-Turbodiesel (09/2005–08/2008) • 6-Gang • 500 Nm',
          ru: 'M57D30TU2 R6 Турбодизель (09/2005–08/2008) • 6-МКПП • 500 Н·м'
        },
        originalMsrp: { en: '€40,950 New', de: '40.950 € Neu', ru: '€40 950 новый' },
        estUsedPrice: '€9,100',
        perkLabel: { en: 'Legendary Front-Chain M57 • 500 Nm', de: 'Legendärer M57 (vordere Kette) • 500 Nm', ru: 'Легендарный M57 • 500 Н·м' },
        remarkablePositives: {
          en: [
            'Legendary front-chain 3.0L M57 avoids N57 chain bills',
            'Colossal 500 Nm torque delivers 6.7s 0–100 & 250 km/h',
            'Effortless 1,800 kg towing and silky inline-6 refinement',
            'Huge tuning headroom and stout core block past 400k km',
            'Strong enthusiast demand keeps values rock-solid'
          ],
          de: [
            'Legendärer M57 mit vorderer Kette ohne N57-Kettenrisiko',
            'Wuchtige 500 Nm für 6,7 s Sprint und 250 km/h Vmax',
            'Souveräne 1.800 kg Zuglast und seidige R6-Laufkultur',
            'Riesige Blockreserven jenseits der 400.000 km',
            'Starke Liebhaber-Nachfrage sichert stabilen Restwert'
          ],
          ru: [
            'Легендарный M57 с передней цепью без риска N57',
            'Огромные 500 Н·м: 6,7 с до 100 и 250 км/ч',
            'Тянет 1 800 кг прицепа с бархатным ходом R6',
            'Запас прочности блока свыше 400 000 км',
            'Культовый статус надёжно держит цену'
          ]
        },
        notableNegatives: {
          en: [
            'Intake manifold swirl flaps must be checked or blanked',
            'Euro 4 diesel restricts some urban low-emission zones',
            'High 3.0L annual road tax and insurance tier',
            'Thermostats fail open and block DPF regeneration',
            'Heavy front end and aging pre-LCI CCC iDrive unit'
          ],
          de: [
            'Drallklappen in der Ansaugbrücke prüfen/verschließen',
            'Euro-4-Diesel schränkt manche Umweltzonen ein',
            'Hohe 3,0L-Kfz-Steuer und gehobene Versicherung',
            'Defekte Thermostate verhindern DPF-Regeneration',
            'Schwerere Front und anfälligeres Vor-LCI-CCC'
          ],
          ru: [
            'Вихревые заслонки нужно обязательно проверить или заглушить',
            'Норма Euro 4 ограничивает часть эко-зон',
            'Высокий налог и страховка за 3.0L дизель',
            'Термостаты часто мешают прожигу DPF',
            'Тяжёлый передок и ранний CCC iDrive'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L I6 Turbo-Diesel (M57D30TU2)', de: '3.0L Reihensechszylinder Turbodiesel (M57)', ru: '3.0L R6 Турбодизель (M57D30TU2)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,800 kg',
          sprint0100: '6.7 s',
          topSpeed: '250 km/h',
          peakTorque: '500 Nm @ 1,750 rpm',
          passingPunch: { en: 'Brutal · 500 Nm M57 Wave', de: 'Brutal · 500 Nm M57-Schub', ru: 'Мощнейшая · 500 Н·м M57' },
          realWorldFuel: '6.5–7.5 L/100km',
          tankRange: '61 L (~870 km)',
          euroNorm: 'Euro 4',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.5,
            badges: { en: ['Front Timing Chain', 'Check Swirl Flaps'], de: ['Vordere Steuerkette', 'Drallklappen prüfen'], ru: ['Передняя цепь', 'Проверь заслонки'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Turbo-Diesel (M57D30TU2)', de: '3.0L R6 Turbodiesel (M57D30TU2)', ru: '3.0L R6 турбодизель (M57D30TU2)' } },
                  { k: 'displacement', v: '2,993 cc' },
                  { k: 'output', v: { en: '170 kW (231 HP)', de: '170 kW (231 PS)', ru: '170 кВт (231 л.с.)' } }
                ],
                note: { en: 'Widely revered as BMW’s toughest modern straight-six diesel once swirl flaps are addressed.', de: 'Gilt nach erledigten Drallklappen als haltbarster moderner BMW-Reihensechszylinder-Diesel.', ru: 'Считается самым выносливым дизелем BMW после удаления вихревых заслонок.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Legendary 500 Nm M57 — Blank Swirl Flaps & Run Forever',
                strengths: ['Front-mounted timing chain routinely passes 400,000+ km untouched.', 'Massive 500 Nm effortless pull and cast-strong durability.'],
                watchouts: ['Intake manifold swirl flaps can snap and enter a cylinder if unaddressed.', 'Failed main/EGR thermostats keep coolant cool and clog the DPF.'],
                beforeYouBuy: [
                  'Ask for proof that intake swirl flaps were replaced or blanked off.',
                  'Verify coolant temperature reaches a steady 88–90 °C during the drive.',
                  'Inspect crankshaft pulley damper rubber and exhaust manifold for soot leaks.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–4 yrs', action: '12–15k km oil changes & fuel filter', cost: '€210–€290', ifIgnored: 'Accelerated injector wear', damageCost: '€1,400+' },
                  { tier: 'yellow', km: '60,000–120,000 km / 4–7 yrs', action: 'Main & EGR thermostats + glow plugs', cost: '€320–€480', ifIgnored: 'Blocks DPF regeneration', damageCost: '€1,200+' },
                  { tier: 'red', km: '120,000–160,000 km / 7–10 yrs', action: 'Swirl flap blanking/replacement kit', cost: '€220–€380', ifIgnored: 'Metal flap ingested into cylinder', damageCost: '€4,500–€6,000' },
                  { tier: 'orange', km: '150,000–200,000 km / 9–13 yrs', action: 'Crank pulley damper & clutch/DMF', cost: '€1,000–€1,650', ifIgnored: 'Belt throw / vibration', damageCost: '€2,100+' },
                  { tier: 'orange', km: '210,000–270,000 km / 12–16 yrs', action: 'DPF ash cleaning & turbo core check', cost: '€780–€1,400', ifIgnored: 'Backpressure wears turbo', damageCost: '€2,000+' },
                  { tier: 'yellow', km: '270,000–350,000+ km / 15–20 yrs', action: 'Exhaust manifold gasket & injector test', cost: '€650–€1,200', ifIgnored: 'Fumes in cabin / rough idle', damageCost: '€2,200+' }
                ]
              },
              de: {
                headline: 'Legendärer 500-Nm-M57 — Drallklappen raus und ewig fahren',
                strengths: ['Vordere Steuerkette hält oft über 400.000 km ohne Probleme.', 'Gewaltige 500 Nm Durchzug und enorme Grundfestigkeit.'],
                watchouts: ['Drallklappen können abreißen und in den Brennraum fallen.', 'Defekte Thermostate verhindern die DPF-Regeneration.'],
                beforeYouBuy: [
                  'Beleg für entfernte oder geprüfte Drallklappen erfragen.',
                  'Konstante 88–90 °C Kühlmitteltemperatur prüfen.',
                  'Schwingungsdämpfer und Abgaskrümmer auf Rußspuren absuchen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–4 J.', action: 'Öl alle 12–15 Tkm & Filter', cost: '210–290 €', ifIgnored: 'Injektor-Verschleiß', damageCost: '1.400 €+' },
                  { tier: 'yellow', km: '60.000–120.000 km / 4–7 J.', action: 'Thermostate & Glühkerzen', cost: '320–480 €', ifIgnored: 'DPF verstopft', damageCost: '1.200 €+' },
                  { tier: 'red', km: '120.000–160.000 km / 7–10 J.', action: 'Drallklappen verschließen/ersetzen', cost: '220–380 €', ifIgnored: 'Klappe zerstört Zylinder', damageCost: '4.500–6.000 €' },
                  { tier: 'orange', km: '150.000–200.000 km / 9–13 J.', action: 'Schwingungsdämpfer & Kupplung/ZMS', cost: '1.000–1.650 €', ifIgnored: 'Riemenabwurf / Ruckeln', damageCost: '2.100 €+' },
                  { tier: 'orange', km: '210.000–270.000 km / 12–16 J.', action: 'DPF-Reinigung & Turbo-Check', cost: '780–1.400 €', ifIgnored: 'Turbo-Schaden', damageCost: '2.000 €+' },
                  { tier: 'yellow', km: '270.000–350.000+ km / 15–20 J.', action: 'Krümmerdichtung & Injektor-Test', cost: '650–1.200 €', ifIgnored: 'Abgasgeruch im Innenraum', damageCost: '2.200 €+' }
                ]
              },
              ru: {
                headline: 'Легендарный 500 Н·м M57 — заглушите заслонки и ездите вечно',
                strengths: ['Передняя цепь ГРМ спокойно ходит 400 000+ км.', 'Мощнейшие 500 Н·м и монументальный ресурс блока.'],
                watchouts: ['Вихревые заслонки способны оторваться и попасть в цилиндр.', 'Термостаты мешают прожигу DPF при поломке.'],
                beforeYouBuy: [
                  'Уточните удаление или ревизию вихревых заслонок во впуске.',
                  'Убедитесь, что температура ОЖ держит 88–90 °C.',
                  'Осмотрите демпфер коленвала и выпускной коллектор на сажу.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–4 г.', action: 'Масло 12–15 тыс. км и фильтры', cost: '€210–290', ifIgnored: 'Износ форсунок', damageCost: '€1 400+' },
                  { tier: 'yellow', km: '60–120 тыс. км / 4–7 лет', action: 'Оба термостата и свечи накала', cost: '€320–480', ifIgnored: 'Забивается DPF', damageCost: '€1 200+' },
                  { tier: 'red', km: '120–160 тыс. км / 7–10 лет', action: 'Удаление/замена вихревых заслонок', cost: '€220–380', ifIgnored: 'Заслонка улетит в цилиндр', damageCost: '€4 500–6 000' },
                  { tier: 'orange', km: '150–200 тыс. км / 9–13 лет', action: 'Демпфер коленвала и сцепление/ДММ', cost: '€1 000–1 650', ifIgnored: 'Сброс ремня / вибрации', damageCost: '€2 100+' },
                  { tier: 'orange', km: '210–270 тыс. км / 12–16 лет', action: 'Чистка DPF и проверка турбины', cost: '€780–1 400', ifIgnored: 'Износ турбины', damageCost: '€2 000+' },
                  { tier: 'yellow', km: '270–350+ тыс. км / 15–20 лет', action: 'Прокладка коллектора и тест форсунок', cost: '€650–1 200', ifIgnored: 'Запах выхлопа в салоне', damageCost: '€2 200+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['Strong GS6 6-MT', 'ZF 6HP Optional'], de: ['Starke 6-Gang', 'ZF 6HP optional'], ru: ['Крепкая 6-МКПП', 'Опция ZF 6HP'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.4, badges: { en: ['Older CCC iDrive', 'Watch FRM Module'], de: ['Älteres CCC-iDrive', 'FRM-Modul prüfen'], ru: ['Ранний CCC iDrive', 'Проверь FRM'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['Silky I6 Cruise', 'Quiet @ 160 km/h'], de: ['Seidiger R6-Lauf', 'Ruhig bei 160 km/h'], ru: ['Мягкий R6', 'Тихо на 160 км/ч'] } },
          interiorQualityFeatures: { score: 7.4, badges: { en: ['Driver-Focused', 'Solid Pre-LCI'], de: ['Fahrerorientiert', 'Solider Vor-LCI'], ru: ['Кокпит водителя', 'Крепкий дорест'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 8.1, badges: { en: ['1,800 kg Braked', '75 kg Roof Load'], de: ['1.800 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 800 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 8.9, badges: { en: ['6.7s 0–100 km/h', '250 km/h Vmax'], de: ['6,7s 0–100 km/h', '250 km/h Vmax'], ru: ['6,7с до 100 км/ч', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['500 Nm @ 1,750', 'M57 Freight Train'], de: ['500 Nm ab 1.750', 'M57-Wucht'], ru: ['500 Н·м с 1 750', 'Локомотив M57'] } },
          handlingAgility: { score: 8.5, badges: { en: ['Balanced Chassis', 'Slightly Heavier Nose'], de: ['Stabile Balance', 'Schwerere Front'], ru: ['Баланс шасси', 'Тяжелее передок'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['Larger 330d Discs', '~35.5m 100–0'], de: ['Größere 330d-Bremse', '~35,5m 100–0'], ru: ['Усиленные диски', '~35,5м 100–0'] } },
          efficiencyFuel: { score: 6.6, badges: { en: ['6.5–7.5 L/100km', '870 km Range'], de: ['6,5–7,5 L/100km', '870 km Reichweite'], ru: ['6,5–7,5 л/100 км', 'Запас 870 км'] } },
          taxInsuranceNorm: { score: 4.3, badges: { en: ['Euro 4 · 3.0L Tax', 'High Insurance'], de: ['Euro 4 · 3,0L Steuer', 'Hohe Vers.'], ru: ['Euro 4 · 3.0L налог', 'Высокая страх.'] } },
          maintenanceRepairCosts: {
            score: 7.8,
            badges: { en: ['No Rear Chain Bill', 'Blank Swirl Flaps'], de: ['Kein Kettenrisiko', 'Drallklappen prüfen'], ru: ['Без риска цепи', 'Удали заслонки'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 тыс. км / 4 года' }, action: { en: 'Main & EGR thermostats plus fuel filter', de: 'Haupt- & AGR-Thermostat plus Filter', ru: 'Оба термостата и топливный фильтр' }, cost: '€240–€380' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crankshaft harmonic balancer & belt', de: 'Schwingungsdämpfer & Riemen', ru: 'Демпфер коленвала и ремень' }, cost: '€480–€740' }
              ],
              critical: [
                { when: { en: '120,000–160,000 km', de: '120.000–160.000 km', ru: '120–160 тыс. км' }, action: { en: 'Intake swirl flap blanking/replacement', de: 'Drallklappen verschließen/ersetzen', ru: 'Удаление/замена вихревых заслонок' }, cost: '€220–€380', risk: { en: 'Metal flap ingested into engine', de: 'Klappe zerstört Motor', ru: 'Заслонка улетает в цилиндр' }, damage: '€4,500–€6,000' },
                { when: { en: '200,000–270,000 km', de: '200.000–270.000 km', ru: '200–270 тыс. км' }, action: { en: 'DPF ash cleaning & exhaust manifold gasket', de: 'DPF-Reinigung & Krümmerdichtung', ru: 'Чистка DPF и прокладка коллектора' }, cost: '€780–€1,400', risk: { en: 'Backpressure wears turbo', de: 'Gegendruck schädigt Turbo', ru: 'Износ турбины' }, damage: '€2,000+' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Cult M57 Icon', 'Strong Demand'], de: ['M57-Kultmotor', 'Hohe Nachfrage'], ru: ['Культ M57', 'Высокий спрос'] } }
        }
      },
      {
        id: '330d-n57-245',
        defaultGearboxId: '6-at',
        gearboxes: [
          { id: '6-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€10,600',
            specOverrides: { sprint0100: '6.1 s', topSpeed: '250 km/h', realWorldFuel: '5.8–6.8 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['Sturdy GS6 6-MT', 'ZF 6HP Optional'], de: ['Robuste 6-Gang', 'ZF 6HP optional'], ru: ['Крепкая 6-МКПП', 'Опция ZF 6HP'] } },
              accelerationOvertaking: { score: 9.2, badges: { en: ['6.1s 0–100 km/h', '250 km/h Vmax'], de: ['6,1s 0–100 km/h', '250 km/h Vmax'], ru: ['6,1с до 100 км/ч', '250 км/ч'] } },
              efficiencyFuel: { score: 7.3, badges: { en: ['5.8–6.8 L/100km', '960 km Range'], de: ['5,8–6,8 L/100km', '960 km Reichweite'], ru: ['5,8–6,8 л/100 км', 'Запас 960 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-i6',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 245,
        drivetrain: 'RWD',
        engineBadge: '330d (3.0L N57) • 245 HP',
        engineSubLabel: {
          en: 'N57D30O0 I6 Turbo-Diesel (09/2008–12/2011) • ZF 6-AT • 520 Nm',
          de: 'N57D30O0 R6-Turbodiesel (09/2008–12/2011) • ZF 6-AT • 520 Nm',
          ru: 'N57D30O0 R6 Турбодизель (09/2008–12/2011) • ZF 6-АКПП • 520 Н·м'
        },
        originalMsrp: { en: '€43,100 New', de: '43.100 € Neu', ru: '€43 100 новый' },
        estUsedPrice: '€10,900',
        perkLabel: { en: '520 Nm Autobahn Express • 6.1s Sprint', de: '520 Nm Autobahn-Express • 6,1 s Sprint', ru: 'Экспресс 520 Н·м • 6,1 с до 100' },
        remarkablePositives: {
          en: [
            'Silky inline-6 diesel with monstrous 520 Nm torque',
            '6.1s 0–100 km/h sprint and effortless 250 km/h cruise',
            'Real-world 6.2–7.2 L/100km despite supercar-era thrust',
            'Rated to tow 1,800 kg braked with zero strain',
            'Ideal pairing with smooth ZF 6HP21 automatic'
          ],
          de: [
            'Seidiger R6-Diesel mit wuchtigen 520 Nm Drehmoment',
            '6,1 s auf 100 km/h und mühelose 250 km/h Vmax',
            'Real 6,2–7,2 L/100km trotz enormem Durchzug',
            'Souveräne 1.800 kg gebremste Anhängelast',
            'Traumpaarung mit geschmeidiger ZF-6HP-Automatik'
          ],
          ru: [
            'Бархатный дизель R6 с ураганными 520 Н·м тяги',
            'Разгон 6,1 с до 100 и лёгкий ход на 250 км/ч',
            'Реальные 6,2–7,2 л/100 км при такой динамике',
            'Буксировка прицепа до 1 800 кг без напряга',
            'Отличная связка с автоматом ZF 6HP21'
          ]
        },
        notableNegatives: {
          en: [
            'Rear timing chain replacement runs €1,800–€2,600',
            '3.0L diesel annual road tax and insurance are steep',
            'High-pressure fuel pump risks metal shavings if neglected',
            'Tight rear legroom and heavy nose vs. 4-cyl cars',
            'Short city runs clog DPF and EGR cooler rapidly'
          ],
          de: [
            'Hintere Steuerkette kostet 1.800–2.600 € beim Wechsel',
            'Hohe Kfz-Steuer und Versicherung für 3,0L-Diesel',
            'Hochdruckpumpe kann bei Vernachlässigung spänen',
            'Knapper Fondplatz und kopflastiger als Vierzylinder',
            'Kurzstrecke verstopft DPF und AGR-Kühler rasch'
          ],
          ru: [
            'Замена задней цепи ГРМ стоит €1 800–2 600',
            'Высокий налог и страховка за 3.0L дизель',
            'ТНВД опасен стружкой при плохом топливе',
            'Тесный задний ряд и тяжелее передок',
            'Городские пробки быстро забивают DPF и EGR'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L I6 Turbo-Diesel (N57D30O0)', de: '3.0L Reihensechszylinder Turbodiesel (N57)', ru: '3.0L R6 Турбодизель (N57D30O0)' },
          gearbox: '@auto6',
          clutchDmf: '@torqueConv',
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,800 kg',
          sprint0100: '6.1 s',
          topSpeed: '250 km/h',
          peakTorque: '520 Nm @ 1,750 rpm',
          passingPunch: { en: 'Brutal · 520 Nm Autobahn Pull', de: 'Brutal · 520 Nm Autobahn-Schub', ru: 'Мощнейшая · 520 Н·м' },
          realWorldFuel: '6.2–7.2 L/100km',
          tankRange: '61 L (~910 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['Strong I6 Block', 'Rear Chain Check'], de: ['Starker R6-Block', 'Hintere Kette prüfen'], ru: ['Крепкий блок R6', 'Проверь цепь ГРМ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Turbo-Diesel (N57D30O0)', de: '3.0L Reihensechszylinder Turbodiesel (N57)', ru: '3.0L R6 турбодизель (N57D30O0)' } },
                  { k: 'displacement', v: '2,993 cc' },
                  { k: 'output', v: { en: '180 kW (245 HP)', de: '180 kW (245 PS)', ru: '180 кВт (245 л.с.)' } }
                ],
                note: { en: 'Aluminum N57 straight-six combines effortless refinement with strong long-distance durability when serviced every 10–15k km.', de: 'Der Alu-N57 verbindet Sechszylinder-Laufkultur mit hoher Haltbarkeit bei 10–15 Tkm-Ölwechseln.', ru: 'Алюминиевый N57 сочетает плавность R6 и высокий ресурс при смене масла раз в 10–15 тыс. км.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Iconic 3.0L Autobahn Express — Respect Oil Intervals & Chain Checks',
                strengths: [
                  'Effortless 520 Nm inline-6 delivery outpaces many contemporary petrol sports sedans.',
                  'Smooth acoustics and low cruising rpm make 160+ km/h Autobahn runs silent.'
                ],
                watchouts: [
                  'Rear-mounted timing chain and main bearings need strict 10–15k km oil changes.',
                  'EGR cooler recall/leakage and high-pressure fuel pump must be verified.'
                ],
                beforeYouBuy: [
                  'Listen cold for any metallic chain rattle at the rear of the engine block.',
                  'Check stamped BMW service records for timely fuel filters and oil changes.',
                  'Confirm no sweet coolant smell or white exhaust smoke from a leaking EGR cooler.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '10–15k km oil changes & clean fuel filter service', cost: '€240–€340', ifIgnored: 'Premature bearing & chain wear', damageCost: '€2,500+' },
                  { tier: 'yellow', km: '60,000–120,000 km / 3–6 yrs', action: 'ZF automatic fluid/pan & swirl flap inspection', cost: '€480–€720', ifIgnored: 'Mechatronic shift harshness', damageCost: '€1,400–€2,200' },
                  { tier: 'orange', km: '120,000–170,000 km / 6–9 yrs', action: 'EGR cooler check & crankshaft damper pulley', cost: '€450–€780', ifIgnored: 'Coolant leak into intake or belt throw', damageCost: '€1,800+' },
                  { tier: 'red', km: '170,000–210,000 km / 8–12 yrs', action: 'Preventive timing chain kit if audible on cold start', cost: '€1,800–€2,600', ifIgnored: 'Chain break causing engine failure', damageCost: '€5,500–€8,000' },
                  { tier: 'orange', km: '200,000–240,000 km / 10–14 yrs', action: 'DPF ash cleaning & turbo oil seal inspection', cost: '€750–€1,400', ifIgnored: 'Turbo bearing wear from backpressure', damageCost: '€2,200+' },
                  { tier: 'red', km: '240,000–300,000+ km / 12–16 yrs', action: 'High-pressure pump & injector flow test', cost: '€1,100–€2,200', ifIgnored: 'Metal debris ruins entire fuel rail', damageCost: '€4,500–€6,500' }
                ]
              },
              de: {
                headline: 'Legendärer 3,0L-Autobahn-Express — Ölwechsel & Kette beachten',
                strengths: [
                  'Mühelose 520 Nm Sechszylinder-Kraft übertrifft viele zeitgenössische Sportbenziner.',
                  'Sehr laufruhig und niedrig übersetzt für entspannte 160+ km/h Etappen.'
                ],
                watchouts: [
                  'Rückseitige Steuerkette und Hauptlager verlangen strikte 10–15 Tkm-Ölwechsel.',
                  'AGR-Kühler (Kühlmittelverlust) und Hochdruckpumpe auf Dichtheit/Rückrufe prüfen.'
                ],
                beforeYouBuy: [
                  'Kaltstart abhören: Keine metallischen Kettengeräusche hinten am Motorblock.',
                  'Lückenlose Öl- und Kraftstofffilter-Nachweise im Serviceheft prüfen.',
                  'Auf Kühlmittelgeruch oder weißen Rauch durch undichten AGR-Kühler achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Ölwechsel alle 10–15 Tkm & Kraftstofffilter', cost: '240–340 €', ifIgnored: 'Schnellerer Ketten- & Lagerverschleiß', damageCost: '2.500 €+' },
                  { tier: 'yellow', km: '60.000–120.000 km / 3–6 J.', action: 'ZF-Getriebeölwanne & Drallklappen-Check', cost: '480–720 €', ifIgnored: 'Ruppige Automatik-Schaltungen', damageCost: '1.400–2.200 €' },
                  { tier: 'orange', km: '120.000–170.000 km / 6–9 J.', action: 'AGR-Kühler & Schwingungsdämpfer Kurbelwelle', cost: '450–780 €', ifIgnored: 'Kühlmittel im Ansaugtrakt / Riemenriss', damageCost: '1.800 €+' },
                  { tier: 'red', km: '170.000–210.000 km / 8–12 J.', action: 'Steuerketten-Satz bei Geräuschen erneuern', cost: '1.800–2.600 €', ifIgnored: 'Kettenriss mit Motorschaden', damageCost: '5.500–8.000 €' },
                  { tier: 'orange', km: '200.000–240.000 km / 10–14 J.', action: 'DPF-Reinigung & Turbo-Check', cost: '750–1.400 €', ifIgnored: 'Hitzeschaden am Turbolader', damageCost: '2.200 €+' },
                  { tier: 'red', km: '240.000–300.000+ km / 12–16 J.', action: 'Hochdruckpumpe & Injektor-Rücklauftest', cost: '1.100–2.200 €', ifIgnored: 'Metallspäne zerstören Einspritzung', damageCost: '4.500–6.500 €' }
                ]
              },
              ru: {
                headline: 'Знаменитый 3.0L экспресс — следите за маслом и задней цепью',
                strengths: [
                  'Тяга 520 Н·м в формате рядной шестёрки обходит многие бензиновые спортседаны.',
                  'Высочайшая плавность и тишина на крейсерских 160+ км/ч.'
                ],
                watchouts: [
                  'Задняя цепь ГРМ и вкладыши любят строгое соблюдение интервала масла 10–15 тыс. км.',
                  'Проверьте герметичность охладителя EGR и состояние ТНВД.'
                ],
                beforeYouBuy: [
                  'На холодную послушайте заднюю часть мотора на предмет шелеста цепи.',
                  'Проверьте историю регулярной замены масла и топливного фильтра.',
                  'Убедитесь в отсутствии запаха антифриза и белого дыма от охладителя EGR.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло каждые 10–15 тыс. км и топливный фильтр', cost: '€240–340', ifIgnored: 'Ускоренный износ цепи и вкладышей', damageCost: '€2 500+' },
                  { tier: 'yellow', km: '60–120 тыс. км / 3–6 лет', action: 'Масло с поддоном ZF и осмотр заслонок', cost: '€480–720', ifIgnored: 'Толчки и износ мехатроника', damageCost: '€1 400–2 200' },
                  { tier: 'orange', km: '120–170 тыс. км / 6–9 лет', action: 'Охладитель EGR и демпфер коленвала', cost: '€450–780', ifIgnored: 'Утечка ОЖ во впуск или обрыв ремня', damageCost: '€1 800+' },
                  { tier: 'red', km: '170–210 тыс. км / 8–12 лет', action: 'Превентивная замена задних цепей ГРМ', cost: '€1 800–2 600', ifIgnored: 'Обрыв цепи и гибель мотора', damageCost: '€5 500–8 000' },
                  { tier: 'orange', km: '200–240 тыс. км / 10–14 лет', action: 'Чистка DPF и ревизия турбины', cost: '€750–1 400', ifIgnored: 'Перегрев и люфт вала турбины', damageCost: '€2 200+' },
                  { tier: 'red', km: '240–300+ тыс. км / 12–16 лет', action: 'Диагностика ТНВД и тест форсунок', cost: '€1 100–2 200', ifIgnored: 'Стружка убьёт всю топливную', damageCost: '€4 500–6 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['ZF 6HP21 Std.', 'Service @ 60–80k'], de: ['ZF 6HP21 Serie', 'Öl alle 60–80 Tkm'], ru: ['ZF 6HP21 в базе', 'Масло 60–80 тыс.'] } },
          buildQualityRust: { score: 7.8, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.7, badges: { en: ['Watch FRM Module', 'CIC Beats CCC'], de: ['FRM-Modul prüfen', 'CIC top'], ru: ['Проверь FRM', 'CIC лучше CCC'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['Silky I6 Cruise', 'Quiet @ 160 km/h'], de: ['Seidiger R6-Lauf', 'Ruhig bei 160 km/h'], ru: ['Мягкий R6', 'Тихо на 160 км/ч'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Driver-Focused', 'Soft-Touch Dash'], de: ['Fahrerorientiert', 'Soft-Touch-Cockpit'], ru: ['Кокпит водителя', 'Мягкий пластик'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 8.1, badges: { en: ['1,800 kg Braked', '75 kg Roof Load'], de: ['1.800 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 800 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 9.3, badges: { en: ['6.1s 0–100 km/h', '250 km/h Vmax'], de: ['6,1s 0–100 km/h', '250 km/h Vmax'], ru: ['6,1с до 100 км/ч', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['520 Nm @ 1,750', 'Autobahn Beast'], de: ['520 Nm ab 1.750', 'Autobahn-Tier'], ru: ['520 Н·м с 1 750', 'Ураганная тяга'] } },
          handlingAgility: { score: 8.5, badges: { en: ['Balanced Chassis', 'Slightly Heavier Nose'], de: ['Stabile Balance', 'Schwerere Front'], ru: ['Баланс шасси', 'Тяжелее передок'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['Larger 330d Discs', '~35.5m 100–0'], de: ['Größere 330d-Bremse', '~35,5m 100–0'], ru: ['Усиленные диски', '~35,5м 100–0'] } },
          efficiencyFuel: { score: 6.9, badges: { en: ['6.2–7.2 L/100km', '910 km Range'], de: ['6,2–7,2 L/100km', '910 km Reichweite'], ru: ['6,2–7,2 л/100 км', 'Запас 910 км'] } },
          taxInsuranceNorm: { score: 4.5, badges: { en: ['Euro 5 · 3.0L Tax', 'High Insurance'], de: ['Euro 5 · 3,0L Steuer', 'Hohe Versicherung'], ru: ['Euro 5 · 3.0L налог', 'Дорогая страховка'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['I6 Parts Pricier', 'High Fuel-Rail Risk'], de: ['Teurere R6-Teile', 'Hochdruck-Risiko'], ru: ['Дорогие запчасти', 'Риск ТНВД'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Fuel filter, glow plugs & glow module check', de: 'Kraftstofffilter, Glühkerzen & Steuergerät prüfen', ru: 'Топливный фильтр, свечи и блок накала' }, cost: '€280–€480' },
                { when: { en: '120,000 km / 6 yrs', de: '120.000 km / 6 Jahre', ru: '120 тыс. км / 6 лет' }, action: { en: 'Crank pulley damper & intake soot cleaning', de: 'Schwingungsdämpfer & Ansaugbrücke reinigen', ru: 'Демпфер коленвала и чистка впуска' }, cost: '€580–€920' }
              ],
              critical: [
                { when: { en: '160,000–210,000 km', de: '160.000–210.000 km', ru: '160–210 тыс. км' }, action: { en: 'N57 rear timing chain kit', de: 'N57-Steuerkettensatz hinten wechseln', ru: 'Замена задней цепи ГРМ N57' }, cost: '€1,800–€2,600', risk: { en: 'Chain failure destroys aluminum I6', de: 'Kettenriss ruiniert den R6-Motor', ru: 'Обрыв цепи и гибель мотора' }, damage: '€5,500–€8,000' },
                { when: { en: '180,000–250,000 km', de: '180.000–250.000 km', ru: '180–250 тыс. км' }, action: { en: 'High-pressure pump & EGR cooler replacement', de: 'Hochdruckpumpe & AGR-Kühler erneuern', ru: 'Замена ТНВД и охладителя EGR' }, cost: '€1,100–€2,200', risk: { en: 'Metal shavings ruin all 6 injectors', de: 'Späne zerstören alle 6 Injektoren', ru: 'Стружка убивает все 6 форсунок' }, damage: '€4,500–€6,500' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Sought-After 6-Cyl', 'Very High Demand'], de: ['Gesuchter R6-Diesel', 'Sehr stabil'], ru: ['Культовый R6', 'Высокий спрос'] } }
        }
      },
      {
        id: '335d-m57-286',
        defaultGearboxId: '6-at',
        gearboxes: [{ id: '6-at', isDefault: true }],
        buyerFitGroup: 'diesel-m57-i6',
        dossierGroup: 'e90-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 286,
        drivetrain: 'RWD',
        engineBadge: '335d (3.0L M57) • 286 HP',
        engineSubLabel: {
          en: 'M57D30TOP Bi-Turbo I6 (09/2006–12/2011) • ZF 6-AT • 580 Nm',
          de: 'M57D30TOP Biturbo-R6 (09/2006–12/2011) • ZF 6-AT • 580 Nm',
          ru: 'M57D30TOP Битурбо R6 (09/2006–12/2011) • ZF 6-АКПП • 580 Н·м'
        },
        originalMsrp: { en: '€46,950 New', de: '46.950 € Neu', ru: '€46 950 новый' },
        estUsedPrice: '€12,900',
        perkLabel: { en: '580 Nm Bi-Turbo King • 6.0s Sprint • 1,800 kg', de: '580 Nm Biturbo-König • 6,0 s Sprint • 1.800 kg', ru: 'Король трассы 580 Н·м • 6,0 с • 1 800 кг' },
        remarkablePositives: {
          en: [
            'Sequential twin-turbo 580 Nm destroys Autobahn overtakes',
            '6.0s 0–100 km/h and unrestricted 250 km/h effortless pace',
            'Robust front-chain M57 core avoids N57 rear chain bills',
            'Stout ZF 6HP26/28 automatic handles massive torque cleanly',
            'Collector-grade diesel icon with rising resale floor'
          ],
          de: [
            'Stufen-Biturbo mit gigantischen 580 Nm Durchzug',
            '6,0 s auf 100 km/h und mühelose 250 km/h Vmax',
            'Robuster M57-Kern mit vorderer Kette ohne N57-Risiko',
            'Starke ZF-6HP26/28-Automatik verdaut das Drehmoment locker',
            'Kult-Diesel mit sehr stabiler Sammler-Nachfrage'
          ],
          ru: [
            'Последовательный битурбо 580 Н·м царит на автобане',
            '6,0 с до 100 км/ч и лёгкие 250 км/ч без напряга',
            'Крепкий M57 с передней цепью без болезни цепи N57',
            'Усиленный автомат ZF 6HP26/28 уверенно держит момент',
            'Культовый дизель с растущим спросом среди фанатов'
          ]
        },
        notableNegatives: {
          en: [
            'Red turbo boost hose & vacuum lines leak routinely',
            'Automatic only — never offered with a manual gearbox',
            'Steep 3.0L bi-turbo tax, insurance, and brake costs',
            'Watch intake swirl flaps and main/EGR thermostats',
            'Thirstier 7.2–8.4 L/100km when driven energetically'
          ],
          de: [
            'Roter Ladeluftschlauch & Unterdruckleitungen oft porös',
            'Ausschließlich mit Automatik (nie als Schalter gebaut)',
            'Hohe 3,0L-Biturbo-Steuer, Versicherung & Bremskosten',
            'Drallklappen und Thermostate unbedingt prüfen',
            'Real 7,2–8,4 L/100km bei flotter Gangart'
          ],
          ru: [
            'Красный патрубок наддува и вакуумные шланги часто рвутся',
            'Только автомат — с механикой никогда не выпускался',
            'Высокий налог, страховка и дорогие тормоза 3.0L',
            'Требует проверки вихревых заслонок и термостатов',
            'Расход 7,2–8,4 л/100 км при активной езде'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L I6 Sequential Twin-Turbo (M57)', de: '3.0L Reihensechszylinder Biturbo (M57)', ru: '3.0L R6 Битурбо Дизель (M57)' },
          gearbox: '@auto6',
          clutchDmf: '@torqueConv',
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          towingBraked: '1,800 kg',
          sprint0100: '6.0 s',
          topSpeed: '250 km/h',
          peakTorque: '580 Nm @ 1,750 rpm',
          passingPunch: { en: 'Nuclear · 580 Nm Twin-Turbo Pull', de: 'Brachial · 580 Nm Biturbo-Gewalt', ru: 'Ураганная · 580 Н·м битурбо' },
          realWorldFuel: '7.2–8.4 L/100km',
          tankRange: '61 L (~780 km)',
          euroNorm: 'Euro 4/5',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['Front Timing Chain', 'Vacuum Lines Key'], de: ['Vordere Steuerkette', 'Schläuche prüfen'], ru: ['Передняя цепь', 'Проверь вакуум'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Bi-Turbo Diesel (M57D30TOP)', de: '3.0L R6 Biturbo-Diesel (M57D30TOP)', ru: '3.0L R6 битурбо дизель (M57D30TOP)' } },
                  { k: 'displacement', v: '2,993 cc' },
                  { k: 'output', v: { en: '210 kW (286 HP)', de: '210 kW (286 PS)', ru: '210 кВт (286 л.с.)' } }
                ],
                note: { en: 'Legendary twin-turbo M57 core pairs front-chain durability with supercar-era 580 Nm torque.', de: 'Legendärer Biturbo-M57 mit vorderer Kette und gigantischen 580 Nm Drehmoment.', ru: 'Легендарный битурбо M57 с передней цепью и моментом 580 Н·м.' }
              },
              forcedInduction: {
                specs: [
                  { k: 'forcedInduction', v: { en: 'Sequential Twin-Turbo (Small + Large BorgWarner)', de: 'Stufen-Biturbo (Kleiner + großer Lader)', ru: 'Последовательный битурбо (малая + большая турбина)' } },
                  { k: 'boostCooling', v: { en: 'Large Front-Mount Air-to-Air Intercooler', de: 'Großer Front-Ladeluftkühler', ru: 'Крупный фронтальный интеркулер' } }
                ],
                note: { en: 'Replaces brittle vacuum hoses with silicone and inspect the red intercooler boost pipe for oil weeping.', de: 'Spröde Unterdruckleitungen gegen Silikon tauschen und roten Ladeluftschlauch prüfen.', ru: 'Замените старые вакуумные шланги на силикон и осмотрите красный пайп интеркулера.' }
              },
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: '580 Nm Autobahn King — Bulletproof Core, Watch Vacuum Hoses & Red Boost Pipe',
                strengths: ['Front-chain M57 core and reinforced ZF 6HP26/28 handle 580 Nm effortlessly.', 'Outruns most petrol rivals in-gear while keeping fuel around 7.8 L/100km.'],
                watchouts: ['Aging vacuum lines disable the small turbo stage; red boost pipe leaks oil mist.', 'Swirl flaps and thermostats require the same preventive checks as the 330d M57.'],
                beforeYouBuy: [
                  'Floor it from 1,500 rpm and verify instant twin-stage pull with zero turbo lag.',
                  'Inspect the red intercooler boost hose for cracks/oil and ask about vacuum hose replacement.',
                  'Confirm swirl flaps addressed, coolant hits 88–90 °C, and ZF 6HP shifts smoothly.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '10–12k km oil changes & clean fuel filter', cost: '€240–€340', ifIgnored: 'Twin-turbo bearing coking', damageCost: '€2,400+' },
                  { tier: 'orange', km: '60,000–110,000 km / 3–6 yrs', action: 'Silicone vacuum lines, red boost hose & ZF pan', cost: '€650–€980', ifIgnored: 'Boost loss / harsh AT shifts', damageCost: '€1,800+' },
                  { tier: 'red', km: '110,000–155,000 km / 6–9 yrs', action: 'Swirl flap blanking & both thermostats', cost: '€480–€740', ifIgnored: 'Swallowed flap or clogged DPF', damageCost: '€4,800+' },
                  { tier: 'orange', km: '150,000–200,000 km / 9–13 yrs', action: 'Crankshaft harmonic balancer & drive belt', cost: '€520–€780', ifIgnored: 'Belt throw stops cooling/steering', damageCost: '€1,400+' },
                  { tier: 'orange', km: '200,000–255,000 km / 12–16 yrs', action: 'DPF ash cleaning & twin-turbo seal inspection', cost: '€1,000–€1,800', ifIgnored: 'Backpressure wears both turbos', damageCost: '€3,200+' },
                  { tier: 'red', km: '255,000–320,000+ km / 15–19 yrs', action: 'Injector flow test & twin-turbo core rebuild', cost: '€1,800–€3,000', ifIgnored: 'Smoke & sudden boost failure', damageCost: '€4,500+' }
                ]
              },
              de: {
                headline: '580-Nm-Autobahn-König — Starker M57, Unterdruckleitungen prüfen',
                strengths: ['Vordere Kette und verstärkte ZF-6HP26/28-Automatik stecken 580 Nm locker weg.', 'Überholt fast jeden Benziner souverän bei rund 7,8 L/100km Realverbrauch.'],
                watchouts: ['Poröse Unterdruckleitungen legen den kleinen Lader lahm; roter Ladeluftschlauch leckt oft.', 'Drallklappen und Thermostate wie beim 330d M57 kontrollieren.'],
                beforeYouBuy: [
                  'Ab 1.500/min durchbeschleunigen — beide Turbos müssen sauber und ohne Loch ansprechen.',
                  'Roten Ladeluftschlauch auf Risse/Öl prüfen und nach Silikon-Unterdruckleitungen fragen.',
                  'Drallklappen, 88–90 °C Kühlmittel und weiche ZF-Schaltwechsel testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 10–12 Tkm & Filter', cost: '240–340 €', ifIgnored: 'Turbo-Verkokung', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '60.000–110.000 km / 3–6 J.', action: 'Silikon-Unterdruck, roter Schlauch & ZF-Öl', cost: '650–980 €', ifIgnored: 'Ladedruckverlust / Ruckeln', damageCost: '1.800 €+' },
                  { tier: 'red', km: '110.000–155.000 km / 6–9 J.', action: 'Drallklappen verschließen & Thermostate', cost: '480–740 €', ifIgnored: 'Motorschaden / DPF zu', damageCost: '4.800 €+' },
                  { tier: 'orange', km: '150.000–200.000 km / 9–13 J.', action: 'Schwingungsdämpfer & Riemen', cost: '520–780 €', ifIgnored: 'Riemenabwurf', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '200.000–255.000 km / 12–16 J.', action: 'DPF-Reinigung & Biturbo-Check', cost: '1.000–1.800 €', ifIgnored: 'Turbo-Verschleiß', damageCost: '3.200 €+' },
                  { tier: 'red', km: '255.000–320.000+ km / 15–19 J.', action: 'Injektoren & Biturbo-Revision', cost: '1.800–3.000 €', ifIgnored: 'Rauch & Ausfall', damageCost: '4.500 €+' }
                ]
              },
              ru: {
                headline: 'Король автобана 580 Н·м — крепкий M57, проверьте вакуум и пайп',
                strengths: ['Передняя цепь и усиленный ZF 6HP26/28 легко держат 580 Н·м.', 'Обгоняет большинство бензинов с расходом около 7,8 л/100 км.'],
                watchouts: ['Потрескавшиеся вакуумные трубки отключают малую турбину; красный шланг часто течёт.', 'Вихревые заслонки и термостаты проверяются так же, как на 330d M57.'],
                beforeYouBuy: [
                  'Нажмите газ с 1 500 об/мин — подхват должен быть мгновенным без ямы.',
                  'Осмотрите красный патрубок интеркулера и спросите о замене вакуумных шлангов.',
                  'Проверьте заслонки, температуру 88–90 °C и плавность автомата ZF 6HP.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло 10–12 тыс. км и фильтры', cost: '€240–340', ifIgnored: 'Коксование турбин', damageCost: '€2 400+' },
                  { tier: 'orange', km: '60–110 тыс. км / 3–6 лет', action: 'Силикон-вакуум, красный пайп и масло ZF', cost: '€650–980', ifIgnored: 'Потеря буста / толчки', damageCost: '€1 800+' },
                  { tier: 'red', km: '110–155 тыс. км / 6–9 лет', action: 'Удаление заслонок и оба термостата', cost: '€480–740', ifIgnored: 'Заслонка в цилиндр / DPF', damageCost: '€4 800+' },
                  { tier: 'orange', km: '150–200 тыс. км / 9–13 лет', action: 'Демпфер коленвала и ремень', cost: '€520–780', ifIgnored: 'Сброс ремня', damageCost: '€1 400+' },
                  { tier: 'orange', km: '200–255 тыс. км / 12–16 лет', action: 'Чистка DPF и ревизия пары турбин', cost: '€1 000–1 800', ifIgnored: 'Износ турбин', damageCost: '€3 200+' },
                  { tier: 'red', km: '255–320+ тыс. км / 15–19 лет', action: 'Тест форсунок и ремонт битурбо', cost: '€1 800–3 000', ifIgnored: 'Дым и поломка', damageCost: '€4 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['ZF 6HP26/28 Std.', 'Auto Only'], de: ['ZF 6HP26/28 Serie', 'Nur Automatik'], ru: ['ZF 6HP26/28 база', 'Только АКПП'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Shell', 'Check Subframe'], de: ['Verzinkter Aufbau', 'Achsträger prüfen'], ru: ['Оцинковка кузова', 'Осмотр подрамника'] } },
          electronicsReliability: { score: 6.5, badges: { en: ['Watch FRM Module', 'CIC Beats CCC'], de: ['FRM-Modul prüfen', 'CIC top'], ru: ['Проверь FRM', 'CIC лучше CCC'] } },
          rideNoiseComfort: { score: 7.8, badges: { en: ['Silky I6 Cruise', 'Twin-Pipe Note'], de: ['Seidiger R6-Lauf', 'Satter Klang'], ru: ['Мягкий R6', 'Сочный звук'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Driver-Focused', 'Well-Equipped'], de: ['Fahrerorientiert', 'Oft top ausgestattet'], ru: ['Кокпит водителя', 'Богатая база'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['11.0m Turning', 'PDC Recommended'], de: ['11,0m Wendekreis', 'PDC ratsam'], ru: ['Разворот 11,0м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5★ Euro NCAP', '6 Airbags Std.'], de: ['5★ Euro NCAP', '6 Airbags Serie'], ru: ['5★ Euro NCAP', '6 подушек'] } },
          passengerSpaceErgonomics: { score: 6.4, badges: { en: ['Tight Rear Tunnel', 'Low Front Seats'], de: ['Kardantunnel eng', 'Tiefe Sitze vorn'], ru: ['Тоннель сзади', 'Низкая посадка'] } },
          interiorBootSpace: { score: 6.4, badges: { en: ['460L Sedan Boot', 'Fold Seat Opt.'], de: ['460L Kofferraum', 'Klappbank optional'], ru: ['Багажник 460 л', 'Спинка опция'] } },
          payloadTowing: { score: 8.1, badges: { en: ['1,800 kg Braked', '75 kg Roof Load'], de: ['1.800 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 800 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 9.3, badges: { en: ['6.0s 0–100 km/h', '250 km/h Vmax'], de: ['6,0s 0–100 km/h', '250 km/h Vmax'], ru: ['6,0с до 100 км/ч', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['580 Nm @ 1,750', 'Autobahn King'], de: ['580 Nm ab 1.750', 'Autobahn-König'], ru: ['580 Н·м с 1 750', 'Король трассы'] } },
          handlingAgility: { score: 8.4, badges: { en: ['Balanced Chassis', 'Heavy Front End'], de: ['Stabile Balance', 'Schwerere Front'], ru: ['Баланс шасси', 'Тяжелее передок'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['348 mm 335d Discs', '~34.8m 100–0'], de: ['348-mm-335d-Bremse', '~34,8m 100–0'], ru: ['Диски 348 мм', '~34,8м 100–0'] } },
          efficiencyFuel: { score: 5.8, badges: { en: ['7.2–8.4 L/100km', '780 km Range'], de: ['7,2–8,4 L/100km', '780 km Reichweite'], ru: ['7,2–8,4 л/100 км', 'Запас 780 км'] } },
          taxInsuranceNorm: { score: 4.1, badges: { en: ['Euro 4/5 · 3.0L', 'High Insurance'], de: ['Euro 4/5 · 3,0L', 'Hohe Vers.'], ru: ['Euro 4/5 · 3.0L', 'Высокая страх.'] } },
          maintenanceRepairCosts: {
            score: 7.2,
            badges: { en: ['Bi-Turbo Hoses', 'Durable M57 Core'], de: ['Biturbo-Schläuche', 'Robuster M57'], ru: ['Шланги битурбо', 'Крепкий M57'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'Fuel filter & main + EGR thermostats', de: 'Kraftstofffilter & Haupt-/AGR-Thermostate', ru: 'Топливный фильтр и оба термостата (ДВС + EGR)' }, cost: '€260–€420' },
                { when: { en: 'Preventive Check', de: 'Vorsorge-Check', ru: 'Превентивная замена' }, action: { en: 'Silicone vacuum lines & red intercooler hose', de: 'Silikon-Unterdruck & roter Ladeluftschlauch', ru: 'Силиконовый вакуум и красный патрубок' }, cost: '€240–€420' }
              ],
              critical: [
                { when: { en: '110,000–155,000 km', de: '110.000–155.000 km', ru: '110–155 тыс. км' }, action: { en: 'Intake swirl flap blanking/replacement', de: 'Drallklappen verschließen/ersetzen', ru: 'Удаление/замена вихревых заслонок' }, cost: '€220–€380', risk: { en: 'Metal flap ingested into engine', de: 'Klappe zerstört Motor', ru: 'Заслонка улетает в цилиндр' }, damage: '€4,500–€6,000' },
                { when: { en: '190,000–255,000 km', de: '190.000–255.000 km', ru: '190–255 тыс. км' }, action: { en: 'Sequential twin-turbo core rebuild & DPF clean', de: 'Biturbo-Rumpfgruppen & DPF-Reinigung', ru: 'Ремонт пары турбин и чистка DPF' }, cost: '€1,600–€2,900', risk: { en: 'Oil smoke & sudden boost loss', de: 'Blaurauch & Leistungsverlust', ru: 'Дым и потеря наддува' }, damage: '€4,200+' }
              ]
            }
          },
          depreciationResale: { score: 8.0, badges: { en: ['Cult Diesel King', 'Rising Floor'], de: ['Diesel-Ikone', 'Steigender Wert'], ru: ['Легенда дизелей', 'Растёт в цене'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Titansilber Metallic', code: '354', hex: '#c0c6cd', glow: 'rgba(192, 198, 205, 0.2)', isDefault: true },
    { name: 'Alpinweiß III', code: '300', hex: '#f2f3f0', glow: 'rgba(242, 243, 240, 0.18)' },
    { name: 'Saphirschwarz Metallic', code: '475', hex: '#14171c', glow: 'rgba(65, 76, 92, 0.2)' },
    { name: 'Spacegrau Metallic', code: 'A52', hex: '#6c727a', glow: 'rgba(108, 114, 122, 0.2)' },
    { name: 'Sparkling Graphite Metallic', code: 'A22', hex: '#4f5259', glow: 'rgba(79, 82, 89, 0.2)' },
    { name: 'Le Mans Blau Metallic', code: '381', hex: '#1e4e8c', glow: 'rgba(30, 78, 140, 0.24)' },
    { name: 'Montegoblau Metallic', code: 'A51', hex: '#285282', glow: 'rgba(40, 82, 130, 0.22)' },
    { name: 'Karmesinrot', code: 'A61', hex: '#a61e26', glow: 'rgba(166, 30, 38, 0.22)' },
    { name: 'Tasman Metallic', code: 'A81', hex: '#5f6f6d', glow: 'rgba(95, 111, 109, 0.2)' }
  ],
  engineDates: {
    '316i-n43-122': '09/2007–12/2011',
    '318i-n46-129': '09/2005–08/2007',
    '318i-n43-143': '09/2007–12/2011',
    '320i-n46-150': '03/2005–08/2007',
    '320i-n43-170': '09/2007–12/2011',
    '325i-n52-218': '03/2005–08/2007',
    '325i-n53-218': '09/2007–12/2011',
    '330i-n52-258': '03/2005–08/2007',
    '330i-n53-272': '09/2007–12/2011',
    '335i-n54-306': '09/2006–02/2010',
    '335i-n55-306': '03/2010–12/2011',
    '316d-n47-116': '09/2009–12/2011',
    '318d-m47-122': '09/2005–08/2007',
    '318d-n47-143': '09/2007–12/2011',
    '320d-m47-163': '03/2005–08/2007',
    '320d-n47-ed-163': '03/2010–12/2011',
    '320d-n47-177': '09/2007–02/2010',
    '320d-n47-184': '03/2010–12/2011',
    '325d-m57-197': '09/2006–02/2010',
    '325d-n57-204': '03/2010–12/2011',
    '330d-m57-231': '09/2005–08/2008',
    '330d-n57-245': '09/2008–12/2011',
    '335d-m57-286': '09/2006–12/2011'
  },
  inDepth: {
    defaultEngineId: '320d-n47-184',
    defaultGroupKey: 'diesel-n47',
    verdict: {
      en: 'The **E90 BMW 3 Series** remains the driving benchmark of the 2005–2011 compact executive class thanks to its **50:50 weight balance**, rear-wheel drive, and communicative hydraulic steering. The 2008 facelift (LCI) elevated it with crisp LED tail lights, a sharper front end, and the far more dependable CIC iDrive system.\n\nEngine choice defines ownership: the **330i (N52)** is the most bulletproof petrol daily, the **320d (M47)** avoids timing chain nightmares, and the **320d (N47)** or **330d (N57)** dominate Autobahn mileage once chain service is verified. Approach N43/N53 piezo-injected petrols and N54 335i models strictly with documented receipts and a maintenance reserve.',
      de: 'Der **BMW 3er (E90)** setzt in der Mittelklasse von 2005–2011 dank **50:50-Gewichtsverteilung**, Heckantrieb und ehrlicher hydraulischer Lenkung bis heute den fahrdynamischen Maßstab. Das Facelift (LCI) ab 2008 veredelte ihn mit markanten LED-Rückleuchten, geschärfter Frontpartie und dem deutlich zuverlässigeren CIC-iDrive.\n\nDie Motorwahl entscheidet über die Kosten: Der **330i (N52)** ist der robusteste Benziner, der **320d (M47)** umgeht teure Steuerketten-Risiken und der **320d (N47)** bzw. **330d (N57)** glänzen auf der Autobahn mit geprüfter Kette. Piezo-Benziner (N43/N53) und frühe **335i (N54)** lohnen nur mit lückenloser Historie und solider Rücklage.',
      ru: '**BMW 3 серии (E90)** остаётся эталоном управляемости в D-классе 2005–2011 годов благодаря **развесовке 50:50**, заднему приводу и честному гидроусилителю руля. Рестайлинг LCI 2008 года добавил выразительные LED-фонари, более выразительную переднюю часть и куда более надёжную систему CIC iDrive.\n\nКлюч к удачной покупке — выбор мотора: **330i (N52)** стал самым выносливым бензином, **320d (M47)** не знает проблем задней цепи, а **320d (N47)** и **330d (N57)** великолепны на трассе после проверки ГРМ. К моторам с пьезофорсунками (N43/N53) и битурбо **335i (N54)** стоит подходить только с чеками и финансовым резервом.'
    },
    engineCosts: {
      '316i-n43-122': { group: 'petrol-i4-di', avgFuelL100: 7.0, fuelPrice: 1.76, tax: 108, ins: 630, service: 380 },
      '318i-n46-129': { group: 'petrol-i4-port', avgFuelL100: 7.8, fuelPrice: 1.76, tax: 135, ins: 650, service: 375 },
      '318i-n43-143': { group: 'petrol-i4-di', avgFuelL100: 7.3, fuelPrice: 1.76, tax: 135, ins: 670, service: 390 },
      '320i-n46-150': { group: 'petrol-i4-port', avgFuelL100: 8.0, fuelPrice: 1.76, tax: 135, ins: 680, service: 380 },
      '320i-n43-170': { group: 'petrol-i4-di', avgFuelL100: 7.5, fuelPrice: 1.76, tax: 135, ins: 720, service: 410 },
      '325i-n52-218': { group: 'petrol-i6-na', avgFuelL100: 9.3, fuelPrice: 1.76, tax: 168, ins: 850, service: 460 },
      '325i-n53-218': { group: 'petrol-i6-di', avgFuelL100: 8.3, fuelPrice: 1.76, tax: 202, ins: 890, service: 490 },
      '330i-n52-258': { group: 'petrol-i6-na', avgFuelL100: 9.7, fuelPrice: 1.76, tax: 202, ins: 940, service: 490 },
      '330i-n53-272': { group: 'petrol-i6-di', avgFuelL100: 8.7, fuelPrice: 1.76, tax: 202, ins: 980, service: 530 },
      '335i-n54-306': { group: 'petrol-i6-turbo', avgFuelL100: 10.6, fuelPrice: 1.85, tax: 240, ins: 1220, service: 780 },
      '335i-n55-306': { group: 'petrol-i6-turbo', avgFuelL100: 9.9, fuelPrice: 1.85, tax: 240, ins: 1220, service: 640 },
      '316d-n47-116': { group: 'diesel-n47', avgFuelL100: 5.2, fuelPrice: 1.66, tax: 250, ins: 740, service: 410 },
      '318d-m47-122': { group: 'diesel-m47', avgFuelL100: 5.8, fuelPrice: 1.66, tax: 310, ins: 750, service: 380 },
      '318d-n47-143': { group: 'diesel-n47', avgFuelL100: 5.3, fuelPrice: 1.66, tax: 260, ins: 780, service: 415 },
      '320d-m47-163': { group: 'diesel-m47', avgFuelL100: 6.0, fuelPrice: 1.66, tax: 310, ins: 790, service: 390 },
      '320d-n47-ed-163': { group: 'diesel-n47', avgFuelL100: 4.9, fuelPrice: 1.66, tax: 220, ins: 810, service: 420 },
      '320d-n47-177': { group: 'diesel-n47', avgFuelL100: 5.6, fuelPrice: 1.66, tax: 270, ins: 810, service: 430 },
      '320d-n47-184': { group: 'diesel-n47', avgFuelL100: 5.4, fuelPrice: 1.66, tax: 270, ins: 820, service: 420 },
      '325d-m57-197': { group: 'diesel-m57-i6', avgFuelL100: 6.7, fuelPrice: 1.66, tax: 463, ins: 940, service: 490 },
      '325d-n57-204': { group: 'diesel-i6', avgFuelL100: 6.3, fuelPrice: 1.66, tax: 460, ins: 970, service: 540 },
      '330d-m57-231': { group: 'diesel-m57-i6', avgFuelL100: 7.0, fuelPrice: 1.66, tax: 463, ins: 1020, service: 510 },
      '330d-n57-245': { group: 'diesel-i6', avgFuelL100: 6.7, fuelPrice: 1.66, tax: 460, ins: 1050, service: 560 },
      '335d-m57-286': { group: 'diesel-m57-i6', avgFuelL100: 7.8, fuelPrice: 1.66, tax: 463, ins: 1210, service: 620 }
    },
    groups: {
      'diesel-n47': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Chassis', note: 'Springs, rear links & brake lines age first.' },
            { source: 'ADAC Pannenstatistik', value: 'Chain & FRM', note: 'Timing chain & battery/FRM dominate callouts.' },
            { source: 'Owner Survey', value: 'High Highway Value', note: 'Praised for 5.4 L/100km economy & 380 Nm.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Fahrwerk', note: 'Federn, Hinterachslager & Bremsleitungen altern zuerst.' },
            { source: 'ADAC Pannenstatistik', value: 'Kette & FRM', note: 'Steuerkette und Batterie/FRM sind Hauptpunkte.' },
            { source: 'Käufer-Feedback', value: 'Top Langstrecke', note: 'Beliebt für 5,4 L/100km und 380 Nm.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкое шасси', note: 'Чаще стареют пружины, сайленты и трубки тормозов.' },
            { source: 'ADAC Pannenstatistik', value: 'Цепь и FRM', note: 'Основные обращения — цепь ГРМ и АКБ/FRM.' },
            { source: 'Опрос владельцев', value: 'Хит трассы', note: 'Ценят за 5,4 л/100 км и тягу 380 Н·м.' }
          ]
        },
        extendedChecks: {
          en: ['Listen cold near firewall for N47 timing chain scrape.', 'Confirm DPF regeneration works cleanly with no black soot.', 'Verify rear subframe corrosion and brake hard-lines.'],
          de: ['Kaltstart an der Spritzwand auf N47-Kettenschaben prüfen.', 'Auspuff auf schwarzen Ruß (DPF-Defekt) kontrollieren.', 'Hinterachsträger und Bremsleitungen auf Rost ableuchten.'],
          ru: ['На холодную послушайте цепь ГРМ у моторного щита.', 'Проверьте выхлопную трубу на отсутствие чёрной сажи (DPF).', 'Осмотрите задний подрамник и тормозные трубки на коррозию.']
        },
        savingsNote: {
          en: 'Fuel savings over petrol E90s exceed €700–€1,100 per year at 15,000+ km, easily offsetting higher diesel road tax.',
          de: 'Gegenüber Benzinern spart der 320d ab 15.000 km rund 700–1.100 € Sprit pro Jahr — trotz höherer Steuer.',
          ru: 'Экономия топлива относительно бензина достигает €700–1 100 в год при пробеге от 15 тыс. км.'
        },
        market: {
          supplyDemand: { en: 'Massive EU supply makes clean LCI examples easy to find; chain-serviced cars sell within days.', de: 'Großes EU-Angebot; Exemplare mit belegter neuer Steuerkette verkaufen sich sehr schnell.', ru: 'Огромный выбор на рынке; машины с заменённой цепью уходят за считанные дни.' },
          sweetSpot: { en: '2010–2011 LCI 320d (184 HP) with documented chain service & CIC iDrive (€7,500–€10,200).', de: '2010–2011 LCI 320d (184 PS) mit Kettennachweis & CIC-iDrive (7.500–10.200 €).', ru: '2010–2011 LCI 320d (184 л.с.) с заменённой цепью и CIC iDrive (€7 500–10 200).' },
          outlook3to5yr: { en: 'Slow depreciation floor (€5,200–€7,400) supported by perennial commuter demand.', de: 'Flacher Wertverlauf (5.200–7.400 €) dank stabiler Pendler-Nachfrage.', ru: 'Медленное снижение цены (€5 200–7 400) за счёт спроса у дальнобойщиков и семей.' }
        },
        watchoutExtra: {
          en: ['Check crankshaft harmonic balancer pulley for rubber cracking.', 'Avoid cars running only short urban trips with overdue oil changes.'],
          de: ['Schwingungsdämpfer an der Kurbelwelle auf Risse im Gummi prüfen.', 'Kurzstrecken-Fahrzeuge mit überzogenem Ölintervall meiden.'],
          ru: ['Проверьте резиновый демпфер шкива коленвала на трещины.', 'Избегайте городских дизелей с редкими заменами масла.']
        }
      },
      'diesel-m47': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Durable Core', note: 'Ages well; watch front suspension & rear springs.' },
            { source: 'Owner Survey', value: 'High Mileage Hero', note: 'Many exceed 400,000 km on original front chain.' },
            { source: 'ADAC Pannenstatistik', value: 'Watch Thermostats', note: 'Aged thermostats & glow plugs are common.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Robuste Basis', note: 'Hält lange; Querlenker & hintere Federn prüfen.' },
            { source: 'Käufer-Feedback', value: '400k-km-Dauerläufer', note: 'Viele laufen mit der ersten Duplex-Kette über 400 Tkm.' },
            { source: 'ADAC Pannenstatistik', value: 'Thermostate prüfen', note: 'Defekte Thermostate & Glühkerzen typisch.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкий кузов', note: 'Чаще внимания требуют рычаги и задние пружины.' },
            { source: 'Опрос владельцев', value: 'Миллионник 400k+', note: 'Многие проходят 400 тыс. км на родной цепи.' },
            { source: 'ADAC Pannenstatistik', value: 'Термостаты', note: 'Типичны замены термостатов и свечей накала.' }
          ]
        },
        extendedChecks: {
          en: ['Verify swirl flap blanking or inspection receipt.', 'Confirm coolant reaches 88–90 °C during test drive.', 'Inspect turbo intake hoses for heavy oil seepage.'],
          de: ['Nachweis für entfernte/geprüfte Drallklappen erfragen.', 'Kühlmitteltemperatur bei Probefahrt auf 88–90 °C prüfen.', 'Ladeluftschläuche auf Ölverlust kontrollieren.'],
          ru: ['Уточните удаление или проверку вихревых заслонок.', 'Убедитесь, что мотор греется до 88–90 °C.', 'Проверьте патрубки турбины на избыток масла.']
        },
        savingsNote: {
          en: 'Low entry price and zero N47 chain replacement bill make the M47 the cheapest diesel E90 to keep alive.',
          de: 'Günstiger Kaufpreis und fehlendes N47-Kettenrisiko machen den M47 zum günstigsten E90-Diesel.',
          ru: 'Низкая цена покупки и отсутствие риска цепи N47 делают M47 самым выгодным дизелем.'
        },
        market: {
          supplyDemand: { en: 'Aging stock means clean, low-rust examples with service history are increasingly rare.', de: 'Gepflegte, rostarme Vor-Facelift-Wagen mit sauberer Historie werden seltener.', ru: 'Ухоженных и негнилых дорестайлинговых машин с историей всё меньше.' },
          sweetSpot: { en: '2006–2007 M47 320d with swirl flaps addressed and solid body (€4,900–€6,900).', de: '2006–2007 M47 320d mit gemachten Drallklappen (4.900–6.900 €).', ru: '2006–2007 M47 320d с решёнными заслонками (€4 900–6 900).' },
          outlook3to5yr: { en: 'Fully depreciated (~€3,800–€5,500) with strong export & budget demand.', de: 'Weitgehend abgeschrieben (3.800–5.500 €) dank Budget- & Export-Nachfrage.', ru: 'Амортизация почти завершена (€3 800–5 500) при стабильном спросе.' }
        },
        watchoutExtra: {
          en: ['Test pre-LCI CCC iDrive screen for reboot loops.', 'Confirm Euro 4 green badge meets your local city rules.'],
          de: ['Vor-LCI CCC-iDrive auf Neustart-Schleifen testen.', 'Prüfen, ob Euro 4 für die eigene Umweltzone genügt.'],
          ru: ['Проверьте ранний CCC iDrive на зависания.', 'Уточните допуск класса Euro 4 в вашем городе.']
        }
      },
      'diesel-m57-i6': {
        stats: {
          en: [
            { source: 'Owner Survey', value: 'Bulletproof Icon', note: 'Front timing chain M57 easily tops 400,000+ km.' },
            { source: 'ADAC Pannenstatistik', value: 'Swirl Flaps & Thermo', note: 'Blank flaps (330d/335d) & refresh thermostats.' },
            { source: 'TÜV Report', value: 'Heavy Front Wear', note: 'Inspect control arm bushes & front brake discs.' }
          ],
          de: [
            { source: 'Käufer-Feedback', value: 'Unverwüstliche Ikone', note: 'Vordere M57-Kette schafft locker 400.000+ km.' },
            { source: 'ADAC Pannenstatistik', value: 'Drallklappen & Thermo', note: 'Klappen (330d/335d) & Thermostate prüfen.' },
            { source: 'TÜV-Report', value: 'Vorderachse prüfen', note: 'Zugstreben und Bremsscheiben tragen mehr Gewicht.' }
          ],
          ru: [
            { source: 'Опрос владельцев', value: 'Вечный дизель', note: 'Передняя цепь M57 легко ходит 400 000+ км.' },
            { source: 'ADAC Pannenstatistik', value: 'Заслонки и термо', note: 'Заглушите заслонки (330d/335d) и смените термостаты.' },
            { source: 'Отчёт TÜV', value: 'Нагрузка на перед', note: 'Проверьте рычаги и диски спереди.' }
          ]
        },
        extendedChecks: {
          en: ['Confirm intake swirl flaps addressed on 330d/335d (325d M57 has none).', 'Verify coolant hits a steady 88–90 °C during test drive.', 'Inspect red boost hose & vacuum lines on twin-turbo 335d.'],
          de: ['Bei 330d/335d nach erledigten Drallklappen fragen (325d M57 hat keine).', 'Kühlmitteltemperatur bei Probefahrt auf 88–90 °C prüfen.', 'Beim 335d roten Ladeluftschlauch & Unterdruckleitungen kontrollieren.'],
          ru: ['На 330d/335d уточните удаление заслонок (у 325d M57 их нет).', 'Убедитесь, что температура ОЖ держит 88–90 °C.', 'На 335d осмотрите красный патрубок и вакуумные шланги.']
        },
        savingsNote: {
          en: 'Avoids €1,800–€2,600 N57 rear timing chain replacements while delivering 400–580 Nm of straight-six torque.',
          de: 'Spart 1.800–2.600 € für die hintere N57-Steuerkette bei satten 400–580 Nm Reihensechszylinder-Kraft.',
          ru: 'Экономит €1 800–2 600 на задней цепи N57, выдавая 400–580 Н·м тяги рядной шестёрки.'
        },
        market: {
          supplyDemand: { en: 'Cult following makes clean M57 325d, 330d & 335d sedans sell fast across Europe.', de: 'Gepflegte M57-325d, 330d & 335d haben Kultstatus und sind schnell vergriffen.', ru: 'Ухоженные M57 325d, 330d и 335d имеют культовый статус и уходят быстро.' },
          sweetSpot: { en: '2007–2009 M57 325d (197 HP, no flaps) or 330d (231 HP) with service history (€8,500–€12,500).', de: '2007–2009 M57 325d (197 PS, ohne Klappen) oder 330d (231 PS) (8.500–12.500 €).', ru: '2007–2009 M57 325d (197 л.с.) или 330d (231 л.с.) с историей (€8 500–12 500).' },
          outlook3to5yr: { en: 'Firm collector floor (€6,800–€12,000+) as BMW’s last front-chain 3.0L diesel.', de: 'Sehr wertstabil (6.800–12.000 €+) als letzter M57-Reihensechszylinder.', ru: 'Устойчивый остаток цены (€6 800–12 000+) как у легендарного M57.' }
        },
        watchoutExtra: {
          en: ['Replace crankshaft pulley damper preventively past 160,000 km.', 'Check local Euro 4 city-zone rules before daily urban commuting.'],
          de: ['Schwingungsdämpfer ab ca. 160.000 km vorsorglich prüfen.', 'Vor dem Kauf prüfen, ob Euro 4 für die eigene Umweltzone genügt.'],
          ru: ['Проверяйте демпфер шкива коленвала после 160 тыс. км.', 'Уточните местные правила въезда для класса Euro 4.']
        }
      },
      'diesel-i6': {
        stats: {
          en: [
            { source: 'Owner Survey', value: 'Segment Icon', note: 'Beloved pairing of 520 Nm & 6.7 L/100km.' },
            { source: 'ADAC Pannenstatistik', value: 'Chain & EGR', note: 'Regular oil cuts N57 timing chain risks.' },
            { source: 'TÜV Report', value: 'Heavy Front Wear', note: 'Check front control arm bushes & discs.' }
          ],
          de: [
            { source: 'Käufer-Feedback', value: 'Autobahn-Ikone', note: 'Geliebt für 520 Nm und 6,7 L/100km.' },
            { source: 'ADAC Pannenstatistik', value: 'Kette & AGR', note: 'Kurze Ölwechsel schützen die N57-Kette.' },
            { source: 'TÜV-Report', value: 'Vorderachse prüfen', note: 'Zugstreben und Bremsscheiben verschleißen schneller.' }
          ],
          ru: [
            { source: 'Опрос владельцев', value: 'Икона трассы', note: 'Любят за 520 Н·м при 6,7 л/100 км.' },
            { source: 'ADAC Pannenstatistik', value: 'Цепь и EGR', note: 'Частая замена масла бережёт цепь N57.' },
            { source: 'Отчёт TÜV', value: 'Нагрузка на перед', note: 'Проверьте рычаги и диски спереди.' }
          ]
        },
        extendedChecks: {
          en: ['Listen cold for rear timing chain rattle.', 'Inspect EGR cooler recall/leak history.', 'Test smooth ZF 6HP21 shifts under light and full throttle.'],
          de: ['Kaltstart auf Kettengeräusche hinten abhören.', 'AGR-Kühler auf Rückrufe und Dichtheit prüfen.', 'ZF-6HP21-Schaltungen kalt und warm testen.'],
          ru: ['На холодную послушайте цепь ГРМ сзади.', 'Проверьте историю замены/герметичности охладителя EGR.', 'Оцените плавность работы автомата ZF 6HP21.']
        },
        savingsNote: {
          en: 'Matches 335i mid-range thrust while saving €850–€1,250 annually in fuel on Autobahn trips.',
          de: 'Bietet ähnlichen Durchzug wie ein 335i, spart aber 850–1.250 € Sprit pro Jahr.',
          ru: 'Соперничает с 335i по тяге, экономя €850–1 250 в год на топливе.'
        },
        market: {
          supplyDemand: { en: 'Scarce clean LCI sedans with full history draw enthusiastic buyers across Europe.', de: 'Gepflegte LCI-330d-Limousinen mit sauberer Historie sind europaweit sehr gesucht.', ru: 'Живые рестайлинговые 330d быстро находят покупателей по всей Европе.' },
          sweetSpot: { en: '2009–2011 LCI 330d (245 HP) with ZF 6HP21 & M Sport trim (€9,900–€13,900).', de: '2009–2011 LCI 330d (245 PS) mit ZF-Automatik & M-Paket (9.900–13.900 €).', ru: '2009–2011 LCI 330d (245 л.с.) на ZF и с M-пакетом (€9 900–13 900).' },
          outlook3to5yr: { en: 'Strong retention (€7,400–€10,500) as last great analog straight-six diesel.', de: 'Sehr wertstabil (7.400–10.500 €) als letzter puristischer R6-Diesel.', ru: 'Высокая ликвидность (€7 400–10 500) как у легендарного дизеля R6.' }
        },
        watchoutExtra: {
          en: ['Verify fuel quality history to protect the high-pressure fuel pump.', 'Budget for larger 330d brake discs and 17–18" tyres.'],
          de: ['Regelmäßige Kraftstofffilter-Wechsel zum Schutz der HDP prüfen.', 'Größere 330d-Bremsen und 17–18"-Reifen einkalkulieren.'],
          ru: ['Проверьте историю замены топливного фильтра для защиты ТНВД.', 'Учтите цену крупных дисков и шин 17–18".']
        }
      },
      'petrol-i4-di': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Clean Chassis', note: 'Mechanical wear low; emission warnings hurt passes.' },
            { source: 'Owner Survey', value: 'Injector Sensitive', note: 'Piezo injectors & NOx dominate unplanned bills.' },
            { source: 'ADAC Pannenstatistik', value: 'Coils & Sensors', note: 'Ignition coils fail noticeably on aging cars.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Chassis', note: 'Wenige Fahrwerksmängel, aber AU-/NOx-Fehler.' },
            { source: 'Käufer-Feedback', value: 'Injektor-sensibel', note: 'Piezo-Injektoren & NOx prägen die Kosten.' },
            { source: 'ADAC Pannenstatistik', value: 'Spulen & Sensoren', note: 'Zündspulen fallen im Alter öfter aus.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкое шасси', note: 'Ходовая держится, но часто мешают ошибки выхлопа.' },
            { source: 'Опрос владельцев', value: 'Капризный впрыск', note: 'Пьезофорсунки и NOx формируют главный чек.' },
            { source: 'ADAC Pannenstatistik', value: 'Катушки', note: 'С возрастом нередко отказывают катушки зажигания.' }
          ]
        },
        extendedChecks: {
          en: ['Cold-start after overnight rest and monitor idle stability.', 'Verify Index-11 injector markings or replacement invoice.', 'Check service log for NOx sensor and timing chain guides.'],
          de: ['Absoluten Kaltstart auf Zündaussetzer beobachten.', 'Index-11-Markierung oder Rechnung der Injektoren prüfen.', 'NOx-Sensor- und Kettenhistorie kontrollieren.'],
          ru: ['Заведите полностью остывший мотор и оцените ровность оборотов.', 'Уточните наличие форсунок ревизии Index 11.', 'Проверьте историю замены NOx-датчика и цепи ГРМ.']
        },
        savingsNote: {
          en: 'Lower road tax than diesels is quickly wiped out if a single set of piezo injectors is needed.',
          de: 'Günstigere Steuer gegenüber dem Diesel verpufft schnell, sobald ein Satz Piezo-Injektoren fällig wird.',
          ru: 'Экономия на налоге легко перекрывается одной заменой комплекта пьезофорсунок.'
        },
        market: {
          supplyDemand: { en: 'Plentiful supply keeps purchase prices attractive, rewarding patient buyers who check receipts.', de: 'Großes Angebot sorgt für faire Preise — mit Injektor-Beleg ein lohnender Fang.', ru: 'Широкий выбор держит низкую цену, что выгодно при покупке с готовыми вложениями.' },
          sweetSpot: { en: '2009–2011 LCI 320i (170 HP) with proven Index-11 injectors (€6,800–€8,900).', de: '2009–2011 LCI 320i (170 PS) mit Index-11-Injektoren (6.800–8.900 €).', ru: '2009–2011 LCI 320i (170 л.с.) с форсунками Index 11 (€6 800–8 900).' },
          outlook3to5yr: { en: 'Flat-to-mild decline (€4,800–€6,600) for tidy cars with healthy cold starts.', de: 'Leichter Rückgang (4.800–6.600 €) bei gepflegten Exemplaren.', ru: 'Плавное снижение цены (€4 800–6 600) при чистом холодном пуске.' }
        },
        watchoutExtra: {
          en: ['Run 98 RON fuel when possible to keep lean-burn combustion cleaner.', 'Avoid examples with persistent engine warning lights.'],
          de: ['Nach Möglichkeit Super Plus tanken für saubereren Schichtladebetrieb.', 'Fahrzeuge mit aktiver Motorkontrollleuchte konsequent stehen lassen.'],
          ru: ['По возможности заливайте АИ-98 для чистой работы впрыска.', 'Обходите стороной экземпляры с горящим Check Engine.']
        }
      },
      'petrol-i4-port': {
        stats: {
          en: [
            { source: 'Owner Survey', value: 'No Piezo Hassle', note: 'Avoids expensive lean-burn injectors completely.' },
            { source: 'TÜV Report', value: 'Watch Oil Leaks', note: 'Oil pan, valve cover & vacuum pump weep.' },
            { source: 'ADAC Pannenstatistik', value: 'Valvetronic / Coils', note: 'Eccentric shaft sensor failures occur.' }
          ],
          de: [
            { source: 'Käufer-Feedback', value: 'Kein Piezo-Ärger', note: 'Komplett frei von teuren DI-Injektoren.' },
            { source: 'TÜV-Report', value: 'Ölverlust prüfen', note: 'Ölwanne, VDD & Vakuumpumpe schwitzen oft.' },
            { source: 'ADAC Pannenstatistik', value: 'Valvetronic / Spulen', note: 'Exzenterwellensensor fällt im Alter aus.' }
          ],
          ru: [
            { source: 'Опрос владельцев', value: 'Без пьезофорсунок', note: 'Нет дорогих форсунок прямого впрыска.' },
            { source: 'Отчёт TÜV', value: 'Течи масла', note: 'Часто потеют поддон, крышка и вакуумный насос.' },
            { source: 'ADAC Pannenstatistik', value: 'Valvetronic', note: 'Возможен отказ датчика эксцентрикового вала.' }
          ]
        },
        extendedChecks: {
          en: ['Idle warm 3 minutes then blip throttle to test valve stem seals.', 'Inspect rear of engine for vacuum pump oil drips.', 'Confirm updated timing chain tensioner is installed.'],
          de: ['Warm 3 min laufen lassen, Gasstoß auf Blaurauch prüfen.', 'Rückseite des Blocks auf Öl aus der Vakuumpumpe absuchen.', 'Prüfen, ob neuer Kettenspanner verbaut wurde.'],
          ru: ['Дайте прогреться и поработать на холостых 3 мин — газните на дым.', 'Осмотрите заднюю часть ГБЦ на течи вакуумного насоса.', 'Уточните замену натяжителя цепи на обновлённый.']
        },
        savingsNote: {
          en: 'Avoids N43 piezo injector costs entirely, making DIY repairs straightforward with affordable seals.',
          de: 'Spart teure N43-Injektoren — Dichtungen und Verschleißteile bleiben günstig.',
          ru: 'Избавляет от покупки пьезофорсунок — прокладки и расходники доступны.'
        },
        market: {
          supplyDemand: { en: 'Budget-friendly pre-LCI cars are abundant; oil-tight examples with done stem seals stand out.', de: 'Viele günstige Vor-LCI-Angebote; trockene Motoren mit neuen Schaftdichtungen stechen hervor.', ru: 'Много недорогих дорестайлинговых машин; сухие моторы с новыми колпачками ценятся выше.' },
          sweetSpot: { en: '2006–2007 N46 320i with done valve stem seals & clean body (€5,200–€6,900).', de: '2006–2007 N46 320i mit neuen Schaftdichtungen (5.200–6.900 €).', ru: '2006–2007 N46 320i с заменёнными колпачками (€5 200–6 900).' },
          outlook3to5yr: { en: 'Flat entry-level curve (€3,900–€5,400) for tidy everyday runners.', de: 'Flacher Preisverlauf (3.900–5.400 €) bei gepflegten Exemplaren.', ru: 'Стабильный нижний порог (€3 900–5 400) для живых экземпляров.' }
        },
        watchoutExtra: {
          en: ['Check blue exhaust smoke immediately after coasting downhill.', 'Verify pre-LCI CCC iDrive screen does not freeze.'],
          de: ['Nach Schubbetrieb auf Blaurauch im Rückspiegel achten.', 'CCC-iDrive auf Einfrieren oder Neustarts testen.'],
          ru: ['Проверьте отсутствие дыма после торможения двигателем.', 'Убедитесь, что CCC iDrive не перезагружается.']
        }
      },
      'petrol-i6-na': {
        stats: {
          en: [
            { source: 'Owner Survey', value: '95% Enthusiast Favorite', note: 'N52B30 330i hailed as peak reliable BMW I6.' },
            { source: 'TÜV Report', value: 'Minimal Engine Faults', note: 'No turbo or piezo injector issues.' },
            { source: 'ADAC Pannenstatistik', value: 'Electric Water Pump', note: 'Preventive pump change eliminates top risk.' }
          ],
          de: [
            { source: 'Käufer-Feedback', value: 'Liebhaber-Favorit', note: '330i N52B30 gilt als zuverlässigster E90-Benziner.' },
            { source: 'TÜV-Report', value: 'Kaum Motormängel', note: 'Frei von Turbo- oder Piezo-Defekten.' },
            { source: 'ADAC Pannenstatistik', value: 'E-Wasserpumpe', note: 'Vorsorglicher Tausch bannt das Hauptrisiko.' }
          ],
          ru: [
            { source: 'Опрос владельцев', value: 'Фаворит фанатов', note: '330i N52B30 признан лучшим бензином E90.' },
            { source: 'Отчёт TÜV', value: 'Минимум по мотору', note: 'Без турбин и капризных пьезофорсунок.' },
            { source: 'ADAC Pannenstatistik', value: 'Электропомпа', note: 'Превентивная замена снимает главный риск.' }
          ]
        },
        extendedChecks: {
          en: ['Verify electric water pump & thermostat receipts.', 'Inspect oil filter housing gasket above the serpentine belt.', 'Ask about oil top-up rate on 2.5L N52B25 models.'],
          de: ['Rechnung für elektrische Wasserpumpe & Thermostat prüfen.', 'Ölfiltergehäuse über dem Keilrippenriemen kontrollieren.', 'Beim 2,5L N52B25 gezielt nach Ölverbrauch fragen.'],
          ru: ['Проверьте чеки на электропомпу и термостат.', 'Осмотрите стакан фильтра прямо над приводным ремнём.', 'На 2.5L N52B25 обязательно уточните расход масла.']
        },
        savingsNote: {
          en: 'Avoids €2,500+ turbo and piezo injector repairs — higher fuel consumption is easily offset by peace of mind.',
          de: 'Spart 2.500 €+ an Turbo- und Piezo-Injektor-Reparaturen — der Mehrverbrauch zahlt sich durch Ruhe aus.',
          ru: 'Избавляет от счетов за турбины и форсунки на €2 500+ — надёжность окупает расход.'
        },
        market: {
          supplyDemand: { en: 'Scarce manual 330i N52 sedans are snapped up fast by enthusiasts and collectors.', de: 'Gepflegte 330i N52 Handschalter sind rar und bei Liebhabern sofort vergriffen.', ru: 'Живые 330i N52 на механике стали редкостью и уходят мгновенно.' },
          sweetSpot: { en: '2006–2007 330i (258 HP) 6-MT with Sport Seats & clean history (€10,900–€15,200).', de: '2006–2007 330i (258 PS) 6-Gang mit Sportsitzen (10.900–15.200 €).', ru: '2006–2007 330i (258 л.с.) на МКПП со спорт-сиденьями (€10 900–15 200).' },
          outlook3to5yr: { en: 'Rising future-classic floor (€10,000–€15,000+) for clean low-owner cars.', de: 'Steigender Klassiker-Wert (10.000–15.000 €+) bei unverbastelten Wagen.', ru: 'Рост цены будущей классики (€10 000–15 000+) для стоковых экземпляров.' }
        },
        watchoutExtra: {
          en: ['Listen for smooth DISA intake flap action above 4,500 rpm.', 'Check rear valve cover gasket for oil weeping onto exhaust.'],
          de: ['Ab 4.500/min auf saubere Leistungsentfaltung der DISA-Klappen achten.', 'Ventildeckeldichtung Richtung Krümmer auf Ölnebel prüfen.'],
          ru: ['Проверьте ровный подхват после 4 500 об/мин (работа DISA).', 'Осмотрите клапанную крышку со стороны выпускного коллектора.']
        }
      },
      'petrol-i6-di': {
        stats: {
          en: [
            { source: 'Owner Survey', value: 'Thrilling & Frugal', note: 'Best blend of 3.0L I6 pace & 8.5 L/100km.' },
            { source: 'ADAC Pannenstatistik', value: 'Injectors & HPFP', note: 'Piezo fuel system dominates unplanned repairs.' },
            { source: 'TÜV Report', value: 'Watch NOx Checks', note: 'Failed NOx sensors trigger emission fails.' }
          ],
          de: [
            { source: 'Käufer-Feedback', value: 'Stark & sparsam', note: 'Top-Mix aus 3,0L-R6-Schub und ~8,5 L/100km.' },
            { source: 'ADAC Pannenstatistik', value: 'Injektoren & HDP', note: 'Piezo-System führt die Reparaturliste an.' },
            { source: 'TÜV-Report', value: 'NOx-Sensor prüfen', note: 'Defekte NOx-Technik lässt die AU scheitern.' }
          ],
          ru: [
            { source: 'Опрос владельцев', value: 'Быстрый и экономный', note: 'Лучший баланс 3.0L R6 и ~8,5 л/100 км.' },
            { source: 'ADAC Pannenstatistik', value: 'Форсунки и ТНВД', note: 'Пьезо-система лидирует по крупным тратам.' },
            { source: 'Отчёт TÜV', value: 'Контроль NOx', note: 'Отказ NOx-датчика мешает техосмотру.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect all 6 injector markings for Index-11 revision.', 'Start dead cold to verify zero misfires.', 'Ask for HPFP, NOx sensor, and electric water pump receipts.'],
          de: ['Alle 6 Injektoren auf Index-11-Kennzeichnung prüfen.', 'Kaltstart auf völlig ruhigen Sechszylinder-Lauf testen.', 'Belege für HDP, NOx-Sensor und Wasserpumpe einsehen.'],
          ru: ['Проверьте все 6 форсунок на ревизию Index 11.', 'Заведите на холодную — не должно быть троения.', 'Запросите чеки на ТНВД, NOx-сенсор и электропомпу.']
        },
        savingsNote: {
          en: 'Uses ~1.0 L/100km less than older N52 models — keep the savings aside for injectors and NOx parts.',
          de: 'Verbraucht ~1,0 L/100km weniger als der N52 — die Ersparnis am besten für Injektoren zurücklegen.',
          ru: 'Расходует на ~1,0 л/100 км меньше N52 — экономию лучше отложить на обслуживание впрыска.'
        },
        market: {
          supplyDemand: { en: 'LCI 325i and 330i N53 sedans are sought after as modern-classic naturally aspirated 3.0L BMWs.', de: 'LCI-325i und 330i mit N53 sind als letzte große Saug-3er stark nachgefragt.', ru: 'Рестайлинговые 325i и 330i N53 очень востребованы как последние атмосферные 3.0L.' },
          sweetSpot: { en: '2009–2011 LCI 330i (272 HP) with Index-11 injectors & CIC iDrive (€12,500–€16,500).', de: '2009–2011 LCI 330i (272 PS) mit Index 11 & CIC-iDrive (12.500–16.500 €).', ru: '2009–2011 LCI 330i (272 л.с.) с Index 11 и CIC (€12 500–16 500).' },
          outlook3to5yr: { en: 'Firm collector demand holds clean examples at €10,500–€15,500.', de: 'Stabile Sammlerpreise halten gute Wagen bei 10.500–15.500 €.', ru: 'Высокий спрос удерживает цену ухоженных авто в диапазоне €10 500–15 500.' }
        },
        watchoutExtra: {
          en: ['Never defer spark plug/coil intervals — worn ignition stresses piezo injectors.', 'Check oil filter housing gasket before oil reaches the drive belt.'],
          de: ['Zündkerzen- und Spulenintervalle nie überziehen.', 'Ölfiltergehäusedichtung frühzeitig prüfen.'],
          ru: ['Не затягивайте с заменой свечей и катушек зажигания.', 'Следите за герметичностью прокладки стакана фильтра.']
        }
      },
      'petrol-i6-turbo': {
        stats: {
          en: [
            { source: 'Owner Survey', value: 'Heroic Performance', note: '5.6–5.8s pace with massive tuning potential.' },
            { source: 'ADAC Pannenstatistik', value: 'N54 High Upkeep', note: 'Injectors, HPFP & turbos dominate bills.' },
            { source: 'TÜV Report', value: 'Mod Check Needed', note: 'Inspect aftermarket tunes & exhaust mods closely.' }
          ],
          de: [
            { source: 'Käufer-Feedback', value: 'Brachiale Leistung', note: '5,6–5,8 s Sprint mit riesigem Tuning-Potenzial.' },
            { source: 'ADAC Pannenstatistik', value: 'N54 wartungsintensiv', note: 'Injektoren, HDP & Turbos prägen die Kosten.' },
            { source: 'TÜV-Report', value: 'Tuning prüfen', note: 'Eintragungen & Abgasanlage genau kontrollieren.' }
          ],
          ru: [
            { source: 'Опрос владельцев', value: 'Ураганная мощь', note: '5,6–5,8 с и безграничный потенциал доработок.' },
            { source: 'ADAC Pannenstatistik', value: 'Дорогой N54', note: 'Форсунки, ТНВД и турбины бьют по карману.' },
            { source: 'Отчёт TÜV', value: 'Проверка тюнинга', note: 'Внимательно проверяйте выхлоп и прошивки.' }
          ]
        },
        extendedChecks: {
          en: ['Listen on lift-off for N54 turbo wastegate rattle.', 'Check for aluminum charge pipe upgrade on N55 models.', 'Verify electric water pump, OFHG, and Index-12 injector receipts.'],
          de: ['Beim Gaswegnehmen auf N54-Wastegate-Rasseln achten.', 'Beim N55 auf nachgerüstete Alu-Chargepipe prüfen.', 'Belege für Wasserpumpe, OFHG und Injektoren verlangen.'],
          ru: ['Слушайте сброс газа на предмет звона вестгейтов N54.', 'На N55 проверьте наличие алюминиевого чарджпайпа.', 'Запросите чеки на помпу, прокладку OFHG и форсунки.']
        },
        savingsNote: {
          en: 'Choosing the later N55 saves €1,500–€3,500 over 3–5 years by eliminating N54 piezo injector and twin-turbo rebuild bills.',
          de: 'Der spätere N55 spart über 3–5 Jahre oft 1.500–3.500 € gegenüber N54-Injektor- und Biturbo-Kosten.',
          ru: 'Выбор рестайлингового N55 экономит €1 500–3 500 за 3–5 лет на форсунках и ремонте пары турбин.'
        },
        market: {
          supplyDemand: { en: 'Unmodified, well-documented 335i sedans are rare collector pieces.', de: 'Unverbastelte 335i Limousinen mit lückenloser Historie sind echte Raritäten.', ru: 'Стоковые 335i в кузове седан с честной историей — большая редкость.' },
          sweetSpot: { en: '2010–2011 LCI 335i (N55) with M Sport, aluminum charge pipe & full logs (€16,500–€22,500).', de: '2010–2011 LCI 335i (N55) mit M-Paket & Alu-Chargepipe (16.500–22.500 €).', ru: '2010–2011 LCI 335i (N55) с M-пакетом и историей (€16 500–22 500).' },
          outlook3to5yr: { en: 'Appreciating trajectory (€15,000–€23,000+) for clean, stock manuals and M Sport LCI cars.', de: 'Stabile bis steigende Preise (15.000–23.000 €+) für gepflegte Originale.', ru: 'Устойчивый рост цены (€15 000–23 000+) на чистые стоковые машины.' }
        },
        watchoutExtra: {
          en: ['Budget €1,500–€2,000/yr reserve fund for unexpected ancillary replacements.', 'Run strictly 98+ RON fuel on turbo direct-injection engines.'],
          de: ['Jährliche Rücklage von 1.500–2.000 € für Nebenaggregate einplanen.', 'Bei Turbo-Direkteinspritzern konsequent Super Plus (98+ Oktan) tanken.'],
          ru: ['Держите резерв €1 500–2 000 в год на внеплановую навеску.', 'Заправляйте строго АИ-98/100 для здоровья турбо-мотора.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim & Package Lineup', de: 'EU / DE Ausstattungs- & Paketlinien', ru: 'Европейские комплектации и пакеты' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2008 LCI Facelift Upgrades', de: '2008 LCI Facelift-Upgrades', ru: 'Обновления рестайлинга LCI 2008' },
      faceliftKicker: { en: 'LCI Facelift', de: 'LCI-Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'serie',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Serie', de: 'Serie', ru: 'Serie' },
          delta: { en: '-€1,400 – €2,000', de: '-1.400 – 2.000 €', ru: '-€1 400 – €2 000' },
          isSweetSpot: false,
          summary: { en: 'Manual AC, cloth seats, steel/16" alloys, fixed rear backrest.', de: 'Klimaanlage manuell, Stoffsitze, 16"-Felgen, feste Rückbank.', ru: 'Кондиционер, ткань, диски 16", фиксированная спинка.' },
          highlights: { en: ['6 Airbags & DSC', '16" Wheels'], de: ['6 Airbags & DSC', '16"-Räder'], ru: ['6 подушек и DSC', 'Диски 16"'] }
        },
        {
          id: 'advantage',
          tierClass: 'tier-3',
          tier: { en: 'Practical', de: 'Praxis', ru: 'Практичная' },
          name: { en: 'Advantage', de: 'Advantage', ru: 'Advantage' },
          delta: { en: '-€600 – €900', de: '-600 – 900 €', ru: '-€600 – €900' },
          isSweetSpot: false,
          summary: { en: 'Adds fog lights, 16" alloys, multi-function wheel & climate extras.', de: 'Mit Nebelscheinwerfern, 16"-Alus, Multifunktionslenkrad & Klima.', ru: 'Противотуманки, литьё 16", мультируль и климат.' },
          highlights: { en: ['16" Alloys', 'Multifunction Wheel'], de: ['16"-Alufelgen', 'Multifunktionslenkrad'], ru: ['Литые диски 16"', 'Мультируль'] }
        },
        {
          id: 'comfort-lifestyle',
          tierClass: 'tier-5',
          tier: { en: 'Balanced', de: 'Ausgewogen', ru: 'Сбалансированная' },
          name: { en: 'Comfort / Lifestyle', de: 'Comfort / Edition Lifestyle', ru: 'Comfort / Lifestyle' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: false,
          summary: { en: 'Dual-zone climate, rear PDC, cruise control, heated seats & rain sensor.', de: 'Klimaautomatik, PDC hinten, Tempomat, Sitzheizung & Regensensor.', ru: 'Климат-контроль, PDC сзади, круиз, подогрев и датчик дождя.' },
          highlights: { en: ['Rear PDC', 'Cruise Control', 'Heated Seats'], de: ['PDC hinten', 'Tempomat', 'Sitzheizung'], ru: ['Парктроник PDC', 'Круиз', 'Подогрев'] }
        },
        {
          id: 'm-sport',
          tierClass: 'tier-7',
          tier: { en: 'Sweet Spot', de: 'Empfehlung', ru: 'Лучший выбор' },
          name: { en: 'M-Sportpaket', de: 'M-Sportpaket', ru: 'M-Sportpaket' },
          delta: { en: '+€1,600 – €2,800', de: '+1.600 – 2.800 €', ru: '+€1 600 – €2 800' },
          isSweetSpot: true,
          summary: { en: 'Most sought-after spec: M bumpers, Alcantara sport seats, M wheel, Shadow Line & 17–18" M wheels.', de: 'Gefragteste Linie: M-Schürzen, Alcantara-Sportsitze, M-Lenkrad, Shadow Line & 17–18"-Räder.', ru: 'Самая желанная версия: M-обвес, спорт-кресла Alcantara, M-руль и диски 17–18".' },
          highlights: { en: ['M Aero Kit', 'Alcantara Sport Seats', 'M Leather Wheel'], de: ['M-Aerodynamikpaket', 'Alcantara-Sportsitze', 'M-Lederlenkrad'], ru: ['M-обвес', 'Спорт-сиденья', 'M-руль'] }
        },
        {
          id: 'exclusive',
          tierClass: 'tier-8',
          tier: { en: 'Luxury', de: 'Luxus', ru: 'Премиум' },
          name: { en: 'Edition Exclusive', de: 'Edition Exclusive', ru: 'Edition Exclusive' },
          delta: { en: '+€1,200 – €2,000', de: '+1.200 – 2.000 €', ru: '+€1 200 – €2 000' },
          isSweetSpot: false,
          summary: { en: 'Dakota leather, chrome trim accents, wood inlay, xenon & Harman Kardon/Logic7 audio.', de: 'Dakota-Leder, Chromakzente, Edelholz, Bi-Xenon & HiFi/Logic7-Audio.', ru: 'Кожа Dakota, хром, дерево, би-ксенон и музыка HiFi/Logic7.' },
          highlights: { en: ['Dakota Leather', 'Bi-Xenon', 'Chrome Trim'], de: ['Dakota-Leder', 'Bi-Xenon', 'Chrompaket'], ru: ['Кожа Dakota', 'Би-ксенон', 'Хром-пакет'] }
        }
      ],
      matrix: [
        { feature: { en: 'Dual-Zone Climate', de: 'Klimaautomatik', ru: '2-зонный климат' }, vals: ['opt', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Rear Parking Sensors (PDC)', de: 'Parksensoren hinten (PDC)', ru: 'Парктроник сзади (PDC)' }, vals: ['opt', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Sport Seats (Adjustable Bolsters)', de: 'Sportsitze (Wangen verstellbar)', ru: 'Спорт-сиденья' }, vals: ['no', 'opt', 'opt', 'std', 'opt'] },
        { feature: { en: 'Bi-Xenon Angel-Eye Lights', de: 'Bi-Xenon mit Standlichtringen', ru: 'Би-ксенон с «глазками»' }, vals: ['opt', 'opt', 'opt', 'opt', 'std'] },
        { feature: { en: '60/40 Fold-Down Rear Seat', de: 'Umklappbare Rückbank (60/40)', ru: 'Складная спинка 60/40' }, vals: ['opt', 'opt', 'opt', 'opt', 'opt'] },
        { feature: { en: 'M Aerodynamic Kit & Suspension', de: 'M-Aerodynamik & Sportfahrwerk', ru: 'M-обвес и спорт-подвеска' }, vals: ['no', 'no', 'no', 'std', 'no'] },
        { feature: { en: 'CIC iDrive Navigation (LCI)', de: 'CIC-iDrive-Navigation (LCI)', ru: 'Навигация CIC iDrive' }, vals: ['no', 'opt', 'opt', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: [
          'Optional Sport Seats with extendable thigh support transform long-distance comfort.',
          'Check inner passenger door grab handles for peeling soft-touch coating (cheap aftermarket replacement).'
        ],
        de: [
          'Optionale Sportsitze mit ausziehbarer Oberschenkelauflage werten Langstrecken deutlich auf.',
          'Innere Türzuziehgriffe auf ablösenden Softlack prüfen (günstig ersetzbar).'
        ],
        ru: [
          'Опциональные спорт-сиденья с выдвижным валиком радикально улучшают комфорт на трассе.',
          'Проверьте внутренние ручки дверей на облезание покрытия софт-тач.'
        ]
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Six-cylinder petrol models deliver whisper-quiet idle and silky acoustic refinement.',
          de: 'Sechszylinder-Benziner bieten samtigen Leerlauf und unvergleichliche Laufkultur.',
          ru: 'Бензиновые шестёрки отличаются бархатным холостым ходом и благородным тембром.'
        },
        diesel: {
          en: 'Four-cylinder diesels vibrate subtly at idle, settling down calmly at motorway speeds.',
          de: 'Vierzylinder-Diesel brummen im Stand leicht, laufen auf der Autobahn aber angenehm ruhig.',
          ru: 'Четырёхцилиндровые дизели слегка вибрируют на холостых, но стихают на трассе.'
        }
      },
      faceliftUpgrades: {
        en: [
          '09/2008 LCI introduced L-shaped LED tail lights, twin-crease hood, and wider rear track (+24 mm).',
          'Upgraded hard-drive CIC iDrive with sharper display and programmable buttons replaced the slower CCC unit.',
          'New N47/N57 diesel and N53/N55 petrol engines improved efficiency and Euro 5 compliance.'
        ],
        de: [
          'Das LCI-Facelift (09/2008) brachte L-förmige LED-Rückleuchten, markante Motorhaube und breitere Spur (+24 mm).',
          'Schnelleres Festplatten-iDrive (CIC) mit hochauflösendem Display löste das anfälligere CCC ab.',
          'Neue N47/N57-Diesel und N53/N55-Benziner brachten weniger Verbrauch und Euro 5.'
        ],
        ru: [
          'Рестайлинг LCI (09/2008) принёс L-образные LED-фонари, новый капот и расширенную на 24 мм заднюю колею.',
          'Быстрая система CIC iDrive с чётким экраном заменила медленный и капризный блок CCC.',
          'Обновлённые моторы N47/N57 и N53/N55 снизили расход и принесли стандарт Euro 5.'
        ]
      }
    }
  }
});
