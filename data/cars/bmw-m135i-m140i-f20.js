// AutoDuel Vehicle Data — bmw-m135i-m140i-f20 (Slot #44)
registerAutoDuelVehicle({
  roster: {
    id: 'bmw-m135i-m140i-f20',
    number: '44',
    carType: 'hot-hatch',
    gridOrder: 44,
    gridLabel: 'BMW M135i / M140i (F20)',
    yearMake: '2012-2019 BMW',
    shortTitle: 'M135i / M140i (F20)',
    fullName: '2012-2019 BMW M135i / M140i (F20)',
    rarityClass: 'rarity-legendary',
    rarityLabel: { en: 'INLINE-6 HOT HATCH', de: 'SECHSZYLINDER-HOT-HATCH', ru: 'ХОТ-ХЭТЧ R6' },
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
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspSport',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: {
        en: 'M Sport Lowered (Opt. Adaptive M Dampers)',
        de: 'M-Sportfahrwerk (Opt. adaptives M-Fahrwerk)',
        ru: 'Спортподвеска M (Опц. адаптивная M)'
      },
      highwayNoise: {
        en: '~69.5 dB · Deep Inline-6 Rumble',
        de: '~69,5 dB · Sattes Sechszylinder-Grollen',
        ru: '~69,5 дБ · Басовитый звук R6'
      },
      cabinMaterials: {
        en: 'Alcantara M Sport Seats · M Leather Wheel',
        de: 'Alcantara-M-Sportsitze · M-Lederlenkrad',
        ru: 'Спортивные кресла Alcantara · Руль M'
      },
      controls: '@physButtons',
      turningCircle: '10.9 m',
      visibility: {
        en: 'Long Hood · Thick C-Pillars',
        de: 'Lange Haube · Breite C-Säulen',
        ru: 'Длинный капот · Широкие стойки C'
      },
      euroNcap: '★★★★★ (2012)',
      safetyTech: {
        en: '✓ DSC (Sport+) · ✓ 6 Airbags · ✓ M Sport Brakes',
        de: '✓ DSC (Sport+) · ✓ 6 Airbags · ✓ M-Sportbremse',
        ru: '✓ DSC (Sport+) · ✓ 6 подушек · ✓ Тормоза M Sport'
      },
      rearRoom: {
        en: 'Tight Rear Legroom · High Tunnel',
        de: 'Knapper Fondplatz · Hoher Kardantunnel',
        ru: 'Тесный задний ряд · Высокий тоннель'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Compact Rear Doors',
        de: '✓ 2× ISOFIX · Kompakter Fond-Einstieg',
        ru: '✓ 2× ISOFIX · Узковатый проём сзади'
      },
      bootVolume: '360 L / 1,200 L',
      seatUtility: {
        en: '60/40 Split-Fold (40/20/40 Opt.)',
        de: '60/40 umklappbar (40/20/40 opt.)',
        ru: 'Спинка 60/40 (40/20/40 опц.)'
      },
      payloadRoof: '510 kg · 75 kg Roof',
      driveline: 'RWD · Open Diff (Opt. M Perf. LSD / xDrive)',
      chassisFeel: {
        en: 'Playful 50:50 Rear-Drive Hot Hatch',
        de: 'Lebendige 50:50-Heckantrieb-Balance',
        ru: 'Азартный баланс 50:50 на заднем приводе'
      },
      tractionDiff: {
        en: 'RWD · Open Diff (Opt. M Perf. Mechanical LSD)',
        de: 'Heckantrieb · Offenes Diff (Opt. M-Sperre)',
        ru: 'Задний привод · Свободный дифф. (Опц. LSD)'
      },
      braking1000: '~33.8 m',
      brakeSetup: '@discsPerf',
      gearbox: { en: 'ZF 8HP Sport Automatic', de: 'ZF 8HP Sport-Automatik', ru: 'ZF 8HP Спорт-Автомат' },
      clutchDmf: '@torqueConv',
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'ZF GS6-45BZ 6-Speed Manual', de: 'ZF GS6-45BZ 6-Gang-Schaltgetriebe', ru: '6-ст. МКПП ZF GS6-45BZ' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
            { k: 'fluidService', v: { en: 'MTF-LT-3 (~1.6 L · ~80,000 km)', de: 'MTF-LT-3 (~1,6 L · ~80.000 km)', ru: 'MTF-LT-3 (~1,6 л · ~80 тыс. км)' } }
          ],
          note: {
            en: 'Engaging enthusiast manual gearbox built to handle high inline-six torque; clutch wear depends heavily on driving style.',
            de: 'Robustes Schaltgetriebe für hohes Sechszylinder-Drehmoment; Kupplungsverschleiß hängt stark vom Fahrstil ab.',
            ru: 'Крепкая механика под высокий момент R6; ресурс сцепления зависит от стиля вождения.'
          }
        },
        clutchDmf: '@clutchDmf',
        driveline: {
          specs: [
            { k: 'driveLayout', v: { en: 'RWD Standard (xDrive AWD Optional)', de: 'Heckantrieb Serie (xDrive Allrad optional)', ru: 'Задний привод (опц. полный xDrive)' } },
            { k: 'diffAxles', v: { en: 'Open Diff Std. (Opt. M Perf. Mechanical LSD)', de: 'Offenes Diff Serie (Opt. M-Performance-Sperre)', ru: 'Свободный дифф. (опц. блокировка M Perf.)' } }
          ],
          note: {
            en: 'The only compact hatchback ever built with a longitudinal turbocharged inline-six and rear-wheel drive.',
            de: 'Der einzige Kompaktwagen weltweit mit längs eingebautem Reihensechszylinder-Turbo und Heckantrieb.',
            ru: 'Единственный в мире компактный хэтчбек с продольной турбо-шестёркой и задним приводом.'
          }
        }
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspMultiLink' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'M Sport Lowered (Opt. Adaptive M Dampers)', de: 'M-Sportfahrwerk (Opt. adaptives M-Fahrwerk)', ru: 'Спортподвеска M (опц. адаптивная M)' } }],
          note: { en: 'Adaptive M Suspension adds genuine Comfort-to-Sport spread; switching off runflats sharpens grip and ride.', de: 'Adaptives M-Fahrwerk bietet spürbare Spreizung; Non-Runflat-Reifen verbessern Grip und Komfort.', ru: 'Адаптивная подвеска M заметно смягчает езду; переход с Runflat улучшает зацеп.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~69.5 dB(A) at 130 km/h', de: '~69,5 dB(A) bei 130 km/h', ru: '~69,5 дБ(А) при 130 км/ч' } }],
          note: { en: 'Refined autobahn cruiser in Comfort mode with an unmistakable inline-six soundtrack under throttle.', de: 'Souveräner Autobahn-Gleiter im Comfort-Modus mit unverwechselbarem Sechszylinder-Klang.', ru: 'Уютный на трассе в Comfort с узнаваемым звуком рядной шестёрки под газом.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Alcantara M Sport Seats · Thick M Steering Wheel', de: 'Alcantara-M-Sportsitze · Dickes M-Sportlenkrad', ru: 'Кресла Alcantara M Sport · Толстый руль M' } }],
          note: { en: 'Driver-focused cockpit with rotary iDrive and genuine physical climate controls.', de: 'Fahrerorientiertes Cockpit mit iDrive-Regler und echten Klimatasten.', ru: 'Удобный кокпит с шайбой iDrive и физическими кнопками климата.' }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: { specs: [{ k: 'turningDiam', v: '10.9 m' }, { k: 'bodyDimensions', v: '4,329 × 1,765 mm' }], note: { en: 'Easy city footprint with sharp steering precision.', de: 'Handliche Maße und direkter Wendekreis für die Stadt.', ru: 'Удобные габариты и небольшой разворот для города.' } },
        visibility: { specs: [{ k: 'sightlines', v: { en: 'Long Bonnet · Wide C-Pillars', de: 'Lange Haube · Breite C-Säulen', ru: 'Длинный капот · Широкие стойки C' } }], note: { en: 'Rear PDC and optional reversing camera help compensate for thick C-pillars.', de: 'PDC hinten und optionale Kamera erleichtern das Einparken.', ru: 'Парктроник PDC и камера значительно облегчают парковку.' } }
      },
      safetyProtection: {
        euroNcap: { specs: [{ k: 'ncapOverall', v: '★★★★★ (2012)' }, { k: 'airbagsCount', v: { en: '6 Airbags', de: '6 Airbags', ru: '6 подушек' } }], note: { en: 'Strong safety cell paired with upgraded 4-piston M Sport brakes.', de: 'Stabile Sicherheitszelle kombiniert mit großer 4-Kolben-M-Sportbremse.', ru: 'Крепкий кузов и мощные 4-поршневые тормоза M Sport.' } },
        safetyTech: { specs: [{ k: 'activeAssists', v: { en: '✓ DSC (Sport+ / Off) · ✓ Opt. Driving Assistant', de: '✓ DSC (Sport+ / Off) · ✓ Opt. Driving Assistant', ru: '✓ DSC (Sport+ / Off) · ✓ Опц. Driving Assistant' } }], note: { en: 'Verify DSC sensors and brake fluid age on spiritedly driven examples.', de: 'Auf frische Bremsflüssigkeit und fehlerfreies DSC achten.', ru: 'Проверьте свежесть тормозной жидкости и отсутствие ошибок DSC.' } }
      },
      passengerSpaceErgonomics: {
        rearRoom: { specs: [{ k: 'wheelbase', v: '2,690 mm' }], note: { en: 'Front sport seats are fantastic; rear bench suits children or shorter adult trips.', de: 'Vorn exzellente Sportsitze; Fond eher für Kinder oder kurze Strecken.', ru: 'Отличные передние кресла, сзади удобно детям или в коротких поездках.' } },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · 5-Door Convenience', de: '✓ 2× ISOFIX · Praktischer 5-Türer', ru: '✓ 2× ISOFIX · Удобный 5-дверный' } }], note: { en: 'Practical enough to serve as a daily family hot hatch.', de: 'Alltagstauglich genug für Kindersitze und tägliche Fahrten.', ru: 'Достаточно практичен для ежедневной езды с детскими креслами.' } }
      },
      interiorBootSpace: {
        bootVolume: { specs: [{ k: 'bootUpDown', v: '360 L / 1,200 L' }], note: { en: 'Full everyday hatchback practicality despite the massive inline-six upfront.', de: 'Volle F20-Alltagstauglichkeit trotz großem Reihensechszylinder vorn.', ru: 'Полноценный багажник F20 несмотря на крупную рядную шестёрку.' } },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: '60/40 Split-Fold (40/20/40 Opt.)', de: '60/40 umklappbar (40/20/40 opt.)', ru: 'Спинка 60/40 (40/20/40 опц.)' } }], note: { en: 'Fold seats flat for weekend gear or a spare set of wheels.', de: 'Rückbank lässt sich flach umlegen für Wochenendgepäck oder Radsatz.', ru: 'Спинки складываются для вещей или комплекта шин.' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '510 kg' }, { k: 'roofLoad', v: '75 kg' }], note: { en: 'Solid daily payload and roof-rack capability.', de: 'Solide Zuladung und Dachlast für den Alltag.', ru: 'Хорошая грузоподъёмность и нагрузка на крышу.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '1,450 kg' }], note: { en: 'Playful rear-biased balance; adding the M Performance LSD transforms corner exits.', de: 'Lebendige Heckantrieb-Balance; die M-Performance-Sperre hebt den Kurvenausgang enorm.', ru: 'Живой заднеприводный характер; блокировка M Performance преображает выходы из поворотов.' } },
        tractionDiff: {
          specs: [{ k: 'tractionSys', v: { en: 'RWD · Open Diff Std. (Opt. M Perf. LSD / xDrive)', de: 'Heckantrieb · Offenes Diff (Opt. M-Sperre / xDrive)', ru: 'Задний привод · Свободный дифф. (Опц. LSD / xDrive)' } }],
          note: { en: 'Optional xDrive AWD adds brutal wet/winter launch traction at the cost of playful tail feel.', de: 'Optionales xDrive bringt enorme Nässe-/Wintertraktion, nimmt aber etwas Heck-Agilität.', ru: 'Опциональный xDrive даёт мощный старт в дождь и снег, но снижает живость задней оси.' }
        }
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: { specs: [{ k: 'discHardware', v: { en: '340 mm 4-Piston Front / 345 mm 2-Piston Rear', de: '340 mm 4-Kolben vorn / 345 mm 2-Kolben hinten', ru: '340 мм 4-поршн. спереди / 345 мм 2-поршн. сзади' } }], note: { en: 'Blue M Sport calipers deliver strong bite; upgrade pads and fluid for hard track use.', de: 'Blaue M-Sportbremse mit starkem Biss; für Rennstrecken-Einsätze Sportbeläge ratsam.', ru: 'Синие тормоза M Sport мощно замедляют; для трека лучше спортивные колодки.' } } },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        m140Icon: {
          en: 'You want the last inline-six RWD hot hatch: Unmatched character, 50:50 balance, and collector-grade appeal.',
          de: 'Du willst den letzten Sechszylinder-Heckantrieb-Kompaktwagen: Einzigartiger Charakter und echtes Sammlerpotenzial.',
          ru: 'Ты хочешь последний заднеприводный хот-хэтч с рядной шестёркой: уникальный характер и статус легенды.'
        },
        m140Daily: {
          en: 'You want daily comfort with supercar punch: ZF 8HP delivers effortless cruising and brutal 0–100 sprints.',
          de: 'Du willst Alltagskomfort mit Sportwagen-Schub: Die ZF-8HP-Automatik vereint entspanntes Gleiten und brutalen Sprint.',
          ru: 'Тебе нужен комфорт на каждый день и ураганный разгон: автомат ZF 8HP отлично сочетает оба мира.'
        },
        m140Tuning: {
          en: 'You value massive tuning headroom: The closed-deck B58 easily handles 420–480+ HP on reliable bolt-ons.',
          de: 'Du schätzt enormes Tuning-Potenzial: Der geschlossene B58 verkraftet locker 420–480+ PS mit überschaubarem Aufwand.',
          ru: 'Ты ценишь запас под тюнинг: закрытый блок B58 легко держит 420–480+ л.с. на базовых доработках.'
        },
        m140N55Watch: {
          en: 'You want zero plastic chargepipe or oil-leak anxiety: Older N55 M135i cars need preventive upgrades and leak checks.',
          de: 'Du willst null Ärger mit Ladeluftrohr oder Ölverlust: Ältere N55-M135i brauchen oft vorsorgliche Upgrades.',
          ru: 'Ты не хочешь возиться с пайпами и течами масла: ранние N55 требуют профилактики.'
        },
        m140RunningCosts: {
          en: 'You want cheap fuel, tax, and insurance: 3.0L turbo running costs, rear tyres, and insurance are firmly hot-hatch tier.',
          de: 'Du suchst günstige Unterhaltskosten: 3.0L-Turbo, Hinterreifen und Versicherung liegen klar auf Sportwagen-Niveau.',
          ru: 'Тебе нужен бюджетный расход и страховка: 3.0T, задние шины и страховка стоят как у спорткара.'
        },
        m140RearSpace: {
          en: 'You need spacious rear seating for adults: Rear knee room and the tall center tunnel remain tight.',
          de: 'Du brauchst viel Platz im Fond für Erwachsene: Kniefreiheit und hoher Kardantunnel bleiben knapp.',
          ru: 'Тебе нужен просторный задний ряд: места в коленях немного из-за высокого тоннеля.'
        },
        m135ValueEntry: {
          en: 'You want 320+ HP straight-six thrill on a budget: Pre-LCI/early M135i buys undercut M140i significantly.',
          de: 'Du willst 320+ PS Sechszylinder-Sound zum fairen Preis: Der M135i liegt gebraucht deutlich unter dem M140i.',
          ru: 'Ты хочешь 320+ л.с. рядной шестёрки дешевле: M135i ощутимо доступнее M140i на вторичке.'
        },
        m140WetTraction: {
          en: 'You expect effortless wet-weather launches: 500 Nm on rear wheels without a factory LSD spins up fast in rain.',
          de: 'Du erwartest volle Traktion bei Nässe: 500 Nm auf der Hinterachse ohne Sperre verlangen im Regen Gefühl.',
          ru: 'Ты ждёшь простого зацепа в дождь: 500 Н·м на задних колёсах без блокировки легко уходят в букс.'
        }
      }
    },
    buyerFitGroups: {
      'm135i-n55': {
        summary: {
          en: 'Raw, charismatic inline-six hot hatch at an accessible price — inspect carefully for oil leaks and prior mods.',
          de: 'Charakterstarker Sechszylinder-Hot-Hatch zum fairen Kurs — Öllecks, Ladeluftrohr und Vorbesitz genau prüfen.',
          ru: 'Харизматичный хот-хэтч с рядной шестёркой по доступной цене — внимательно проверяйте течи и тюнинг.'
        },
        ideal: ['m140Icon', 'm140Daily', 'm135ValueEntry'],
        skip: ['m140N55Watch', 'm140RunningCosts', 'm140RearSpace']
      },
      'm140i-b58': {
        summary: {
          en: 'The definitive F20 flagship: stronger closed-deck B58 engine, brutal 500 Nm torque, and blue-chip resale value.',
          de: 'Der ultimative F20: robuster B58-Block, gewaltige 500 Nm und erstklassiger Werterhalt.',
          ru: 'Лучший F20 за всю историю: крепкий закрытый блок B58, 500 Н·м и отличная ликвидность.'
        },
        ideal: ['m140Icon', 'm140Daily', 'm140Tuning'],
        skip: ['m140RunningCosts', 'm140RearSpace', 'm140WetTraction']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid Galvanized F20 Shell — Check Rear Tyres, Subframe & Suspension Bushes',
          strengths: ['Good outer corrosion protection and durable M Sport interior trim.', 'Strong factory 4-piston front brakes and aluminum front suspension arms.'],
          watchouts: ['Inspect rear axle subframe bushes, diff mounts, and inner rear tyre wear on hard-driven cars.', 'Aftermarket lowering springs without quality dampers degrade comfort and rebound quickly.'],
          beforeYouBuy: ['Inspect underbody sills, rear subframe, and exhaust hangers for winter salt or scrape marks.']
        },
        de: {
          headline: 'Solide verzinkte F20-Basis — Hinterreifen, Achse & Lager prüfen',
          strengths: ['Guter Korrosionsschutz außen sowie robuste M-Sport-Innenraumqualität.', 'Starke 4-Kolben-M-Sportbremse und Alu-Fahrwerkskomponenten vorn.'],
          watchouts: ['Hinterachslager, Differenziallager und innere Reifenflanken hinten genau prüfen.', 'Tieferlegungsfedern ohne passende Dämpfer verschlechtern Restkomfort und Traktion.'],
          beforeYouBuy: ['Schweller, Hinterachse und Auspuffhalter auf Winterkorrosion oder Aufsetzer kontrollieren.']
        },
        ru: {
          headline: 'Крепкий оцинкованный кузов F20 — проверьте задние шины и сайлентблоки',
          strengths: ['Хорошая антикоррозийная защита и износостойкий салон M Sport.', 'Мощные 4-поршневые тормоза и алюминиевые элементы передней подвески.'],
          watchouts: ['Осмотрите сайлентблоки заднего подрамника, опоры редуктора и износ задних шин.', 'Дешёвые заниженные пружины на сток-амортизаторах ухудшают управляемость.'],
          beforeYouBuy: ['Проверьте пороги, задний подрамник и выхлоп на следы ударов и реагентов.']
        }
      }
    },
    dossierGroups: {
      'm-f20-chassis': ['buildQualityRust']
    },

    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'ZF GS6-45BZ · 6-Speed Manual', de: 'ZF GS6-45BZ · 6-Gang-Schaltgetriebe', ru: 'ZF GS6-45BZ · 6-ст. Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      },
      '8-at': {
        category: 'automatic',
        label: { en: 'ZF 8HP Sport Auto', de: 'ZF 8HP Sport-Automatik', ru: 'ZF 8HP Спорт-АКПП' },
        shortLabel: { en: '8-AT', de: '8-AT', ru: '8-АКПП' },
        subLabel: { en: 'ZF 8HP · 8-Speed Torque Converter', de: 'ZF 8HP · 8-Stufen-Wandlerautomatik', ru: 'ZF 8HP · 8-ст. Гидроавтомат' },
        specOverrides: {
          gearbox: { en: 'ZF 8HP Sport Automatic', de: 'ZF 8HP Sport-Automatik', ru: 'ZF 8HP Спорт-Автомат' },
          clutchDmf: '@torqueConv'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'ZF 8HP45 / 8HP50 Torque Converter', de: 'ZF 8HP45 / 8HP50 Wandlerautomatik', ru: 'Гидроавтомат ZF 8HP45 / 8HP50' } },
                { k: 'gearsStages', v: { en: '8 Forward + Paddle Shifters', de: '8 Vorwärts + Schaltwippen', ru: '8 вперёд + подрулевые лепестки' } },
                { k: 'fluidService', v: { en: 'ZF Lifeguard 8 (~60,000–80,000 km)', de: 'ZF Lifeguard 8 (~60.000–80.000 km)', ru: 'ZF Lifeguard 8 (~60–80 тыс. км)' } }
              ],
              note: {
                en: 'Snappy paddle shifts in Sport+ and rock-solid torque capacity (especially 8HP50 on M140i).',
                de: 'Ultraschnelle Gangwechsel im Sport+-Modus und enorme Drehmomentreserven (besonders 8HP50 im M140i).',
                ru: 'Молниеносные переключения в Sport+ и огромный запас прочности (особенно 8HP50 в M140i).'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 9.2, badges: { en: ['ZF 8HP Sport Auto', 'Huge Torque Limit'], de: ['ZF 8HP Sport-AT', 'Hohe Reserven'], ru: ['ZF 8HP Спорт-АКПП', 'Большой запас'] } }
        },
        dossier: {
          en: {
            headline: 'Benchmark ZF 8HP Sport Auto — Faster & Tougher Than Most Dual-Clutches',
            strengths: ['Lightning upshifts in Sport+, smooth city manners, and huge torque capacity.'],
            watchouts: ['Hard 1–2 cold shifts indicate aged fluid or aggressive prior launch control abuse.'],
            beforeYouBuy: ['Test crisp paddle shifts under load and smooth D-to-R engagement when warm.']
          },
          de: {
            headline: 'Maßstab ZF 8HP Sport-Automatik — Schneller & haltbarer als viele DKGs',
            strengths: ['Blitzschnelle Schaltvorgänge in Sport+, samtweich in der Stadt und enorme Reserven.'],
            watchouts: ['Harte 1–2-Schaltstöße kalt deuten auf altes Öl oder häufige Launch-Starts hin.'],
            beforeYouBuy: ['Schaltwippen unter Last sowie weiches Einlegen zwischen D und R warm prüfen.']
          },
          ru: {
            headline: 'Эталонный автомат ZF 8HP — быстрее и крепче многих роботов',
            strengths: ['Мгновенные переключения в Sport+, плавность в городе и огромный запас момента.'],
            watchouts: ['Жёсткие толчки 1–2 на холодную указывают на старое масло или частые лаунчи.'],
            beforeYouBuy: ['Проверьте работу лепестков под нагрузкой и мягкое включение D/R.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' },
              action: { en: 'ZF 8HP fluid & integrated filter pan replacement', de: 'ZF-8HP-Ölwechsel inkl. Ölwanne mit Filter', ru: 'Замена масла ZF 8HP с поддоном-фильтром' },
              cost: '€480–€680'
            }
          ],
          critical: []
        }
      }
    },

    engines: [
      // 1. M135i (N55 320 HP)
      {
        id: 'm135i-n55-320',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€20,400',
            specOverrides: { sprint0100: '5.1 s', topSpeed: '250 km/h', realWorldFuel: '9.4–10.8 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.6, badges: { en: ['ZF GS6 6-MT', 'Engaging Feel'], de: ['ZF GS6 6-Gang', 'Knackige Gasse'], ru: ['ZF GS6 6-МКПП', 'Чёткая кулиса'] } },
              accelerationOvertaking: { score: 9.2, badges: { en: ['5.1s 0–100 km/h', '250 km/h Vmax'], de: ['5,1s 0–100 km/h', '250 km/h Vmax'], ru: ['5,1с до 100 км/ч', '250 км/ч'] } },
              efficiencyFuel: { score: 3.5, badges: { en: ['9.4–10.8 L/100km', '515 km Range'], de: ['9,4–10,8 L/100km', '515 km Reichweite'], ru: ['9,4–10,8 л/100 км', 'Запас 515 км'] } }
            }
          }
        ],
        buyerFitGroup: 'm135i-n55',
        dossierGroup: 'm-f20-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 320,
        drivetrain: 'RWD',
        engineBadge: 'M135i (3.0T N55) • 320 HP',
        engineSubLabel: {
          en: 'N55B30 Turbo I6 (09/2012–02/2015) • ZF 8-AT / 6-MT',
          de: 'N55B30 Turbo-R6 (09/2012–02/2015) • ZF 8-AT / 6-Gang',
          ru: 'N55B30 Турбо-R6 (09/2012–02/2015) • ZF 8-AT / 6-МКПП'
        },
        originalMsrp: { en: '€39,850 New', de: '39.850 € Neu', ru: '€39 850 новый' },
        estUsedPrice: '€19,500',
        perkLabel: { en: 'RWD Inline-6 Icon • 450 Nm', de: 'Sechszylinder-Einstieg • 450 Nm', ru: 'Доступный R6 · 450 Н·м' },
        remarkablePositives: {
          en: [
            'Most affordable entry into a turbocharged inline-6 F20',
            'Ravishing N55 exhaust scream with optional M Perf. pipe',
            'Playful 50:50 rear-drive balance (xDrive optional)',
            '4.9s sprint via ZF 8HP rivals modern super-hatches',
            'Practical 5-door hatchback usability every single day'
          ],
          de: [
            'Günstigster Einstieg in den Sechszylinder-F20',
            'Herrlicher N55-Klang mit optionalem M-Performance-Auspuff',
            'Lebendige 50:50-Heckbalance (xDrive optional)',
            '4,9 s Sprint mit ZF 8HP auf Top-Hot-Hatch-Niveau',
            'Volle 5-Türer-Alltagstauglichkeit im täglichen Einsatz'
          ],
          ru: [
            'Самый доступный вход в 6-цилиндровый F20',
            'Шикарный звук N55 (особенно с выхлопом M Perf.)',
            'Азартный баланс 50:50 (опционально xDrive)',
            'Разгон 4,9 с с ZF 8HP на уровне современных супер-хэтчей',
            'Полноценная практичность 5-дверного кузова'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic chargepipe cracks easily under boost',
            'Oil filter housing, valve cover & oil pan leaks common',
            'Open rear diff struggles to put down 450 Nm in the wet',
            'High fuel, insurance & rear tyre replacement costs',
            'Tight rear legroom and high center floor tunnel'
          ],
          de: [
            'Kunststoff-Ladeluftrohr platzt unter Ladedruck gern',
            'Ölfiltergehäuse, Ventildeckel & Ölwanne oft undicht',
            'Offenes Diff verliert bei Nässe mit 450 Nm Traktion',
            'Hohe Kosten für Sprit, Versicherung & Hinterreifen',
            'Knapper Fondplatz durch hohen Kardantunnel'
          ],
          ru: [
            'Пластиковый пайп наддува часто трескается',
            'Типичные течи корпуса фильтра, крышки и поддона',
            'Свободный дифференциал буксует в дождь на 450 Н·м',
            'Высокие траты на бензин, страховку и шины',
            'Тесно сзади и высокий тоннель'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L I6 TwinScroll Turbo (N55B30)', de: '3.0L Reihensechszylinder Turbo (N55)', ru: '3.0L R6 Турбо (N55B30)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '1,200 kg',
          sprint0100: '4.9 s',
          topSpeed: '250 km/h',
          peakTorque: '450 Nm @ 1,300 rpm',
          passingPunch: { en: 'Brutal · 450 Nm Instant Pull', de: 'Brutal · 450 Nm sofort da', ru: 'Мощная · 450 Н·м с низов' },
          realWorldFuel: '9.2–10.6 L/100km',
          tankRange: '52 L (~525 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.9,
            badges: { en: ['Upgrade Chargepipe', 'Check Oil Gaskets'], de: ['Chargepipe prüfen', 'Öldichtungen checken'], ru: ['Замени пайп', 'Проверь течи масла'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 TwinScroll Turbo (N55B30)', de: '3.0L Reihensechszylinder TwinScroll (N55B30)', ru: '3.0L R6 турбо TwinScroll (N55B30)' } },
                  { k: 'engineCode', v: 'N55B30' },
                  { k: 'displacement', v: '2,979 cc' },
                  { k: 'output', v: { en: '235 kW (320 HP)', de: '235 kW (320 PS)', ru: '235 кВт (320 л.с.)' } }
                ],
                note: { en: 'Charismatic single twin-scroll turbo six — strong core block, needs oil-leak and chargepipe attention.', de: 'Charismatischer TwinScroll-Sechszylinder — starker Kern, Ölverlust und Ladeluftrohr prüfen.', ru: 'Харизматичная турбо-шестёрка — крепкий блок, но требует контроля течей и пайпа.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Charismatic 320 HP N55 — Swap Chargepipe & Watch Oil Gaskets',
                strengths: ['Single twin-scroll turbo builds 450 Nm effortlessly with a glorious exhaust note.', 'Robust core engine compared with earlier twin-turbo N54 designs.'],
                watchouts: ['Brittle plastic chargepipe can burst even on stock boost.', 'Oil filter housing gasket, valve cover gasket, and electric water pump age past 80–120k km.'],
                beforeYouBuy: [
                  'Check whether the plastic chargepipe has been upgraded to aluminum.',
                  'Inspect oil filter housing, valve cover, and lower oil pan seams for wet oil.',
                  'Listen cold for smooth idle and check history for 8–10k km oil changes (no low-oil warnings).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '8–10k km oil changes & brake fluid', cost: '€220–€310', ifIgnored: 'Accelerated rod-bearing & turbo wear', damageCost: '€3,500+' },
                  { tier: 'yellow', km: '50,000–90,000 km / 3–6 yrs', action: 'Upgrade aluminum chargepipe & spark plugs', cost: '€380–€590', ifIgnored: 'Sudden boost loss stranding car', damageCost: '€650+' },
                  { tier: 'orange', km: '80,000–120,000 km / 5–8 yrs', action: 'Oil filter housing gasket & coolant check', cost: '€480–€780', ifIgnored: 'Oil drips onto belt causing belt ingestion', damageCost: '€4,500–€6,500' },
                  { tier: 'orange', km: '100,000–145,000 km / 6–10 yrs', action: 'Electric water pump & thermostat', cost: '€680–€980', ifIgnored: 'Sudden overheating', damageCost: '€2,400+' },
                  { tier: 'orange', km: '120,000–170,000 km / 8–12 yrs', action: 'Valve cover gasket & ignition coils', cost: '€650–€980', ifIgnored: 'Oil seepage onto exhaust / misfires', damageCost: '€1,600+' },
                  { tier: 'red', km: '165,000–220,000+ km / 10–14 yrs', action: 'Rod bearing check on tracked/tuned cars', cost: '€1,500–€2,300', ifIgnored: 'Spun bearing destroys engine', damageCost: '€6,000–€8,500' }
                ]
              },
              de: {
                headline: 'Charismatischer 320-PS-N55 — Chargepipe & Öldichtungen im Blick',
                strengths: ['TwinScroll-Turbo liefert mühelos 450 Nm und einen fantastischen Sound.', 'Deutlich standfester als der ältere Biturbo-N54.'],
                watchouts: ['Kunststoff-Ladeluftrohr (Chargepipe) platzt sogar mit Seriensoftware gern.', 'Ölfiltergehäuse, Ventildeckel und elektrische Wasserpumpe altern ab 80–120 Tkm.'],
                beforeYouBuy: [
                  'Prüfen, ob das Ladeluftrohr bereits auf Aluminium umgerüstet wurde.',
                  'Ölfiltergehäuse, Ventildeckel und Ölwanne genau auf Ölverlust prüfen.',
                  'Ölwechsel alle 8–10 Tkm und lückenlose Warmfahr-Historie hinterfragen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: 'Öl alle 8–10 Tkm & Bremsflüssigkeit', cost: '220–310 €', ifIgnored: 'Lager- & Turbo-Verschleiß', damageCost: '3.500 €+' },
                  { tier: 'yellow', km: '50.000–90.000 km / 3–6 J.', action: 'Alu-Chargepipe & Zündkerzen', cost: '380–590 €', ifIgnored: 'Plötzlicher Ladedruckverlust', damageCost: '650 €+' },
                  { tier: 'orange', km: '80.000–120.000 km / 5–8 J.', action: 'Ölfiltergehäuse-Dichtung erneuern', cost: '480–780 €', ifIgnored: 'Öl auf Riemen -> Riemenriss in Motor', damageCost: '4.500–6.500 €' },
                  { tier: 'orange', km: '100.000–145.000 km / 6–10 J.', action: 'Elektr. Wasserpumpe & Thermostat', cost: '680–980 €', ifIgnored: 'Plötzliche Überhitzung', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '120.000–170.000 km / 8–12 J.', action: 'Ventildeckeldichtung & Zündspulen', cost: '650–980 €', ifIgnored: 'Ölgeruch / Aussetzer', damageCost: '1.600 €+' },
                  { tier: 'red', km: '165.000–220.000+ km / 10–14 J.', action: 'Pleuellager bei Track-/Tuning-Nutzung', cost: '1.500–2.300 €', ifIgnored: 'Kapitaler Motorschaden', damageCost: '6.000–8.500 €' }
                ]
              },
              ru: {
                headline: 'Харизматичный N55 (320 л.с.) — замените пайп и следите за прокладками',
                strengths: ['Турбина TwinScroll легко выдаёт 450 Н·м с шикарным звуком рядной шестёрки.', 'Намного надёжнее старого битурбо N54.'],
                watchouts: ['Пластиковый пайп наддува может лопнуть даже на стоковой прошивке.', 'Прокладки корпуса маслофильтра, клапанной крышки и электропомпа стареют к 80–120 тыс. км.'],
                beforeYouBuy: [
                  'Проверьте, заменён ли пластиковый пайп на алюминиевый.',
                  'Осмотрите корпус фильтра, клапанную крышку и поддон на течи масла.',
                  'Уточните интервал замены масла (8–10 тыс. км).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 8–10 тыс. км и тормозная', cost: '€220–310', ifIgnored: 'Износ вкладышей / турбины', damageCost: '€3 500+' },
                  { tier: 'yellow', km: '50–90 тыс. км / 3–6 лет', action: 'Алюм. пайп и свечи зажигания', cost: '€380–590', ifIgnored: 'Обрыв наддува в пути', damageCost: '€650+' },
                  { tier: 'orange', km: '80–120 тыс. км / 5–8 лет', action: 'Прокладка корпуса маслофильтра', cost: '€480–780', ifIgnored: 'Масло на ремень -> затягивает в блок', damageCost: '€4 500–6 500' },
                  { tier: 'orange', km: '100–145 тыс. км / 6–10 лет', action: 'Электропомпа и термостат', cost: '€680–980', ifIgnored: 'Резкий перегрев', damageCost: '€2 400+' },
                  { tier: 'orange', km: '120–170 тыс. км / 8–12 лет', action: 'Прокладка крышки и катушки', cost: '€650–980', ifIgnored: 'Течи масла и пропуски', damageCost: '€1 600+' },
                  { tier: 'red', km: '165–220+ тыс. км / 10–14 лет', action: 'Проверка шатунных вкладышей', cost: '€1 500–2 300', ifIgnored: 'Проворот вкладыша', damageCost: '€6 000–8 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 9.1, badges: { en: ['ZF 8HP45 Sport', 'Opt. M Perf. LSD'], de: ['ZF 8HP45 Sport', 'Opt. M-Sperre'], ru: ['ZF 8HP45 Спорт', 'Опц. LSD'] } },
          buildQualityRust: { score: 7.9, badges: { en: ['Galvanized Shell', 'Check Rear Tyres'], de: ['Verzinkter Aufbau', 'Reifen prüfen'], ru: ['Оцинкованный кузов', 'Проверь шины'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['iDrive Solid', 'Low Fault Rate'], de: ['iDrive solide', 'Wenig Störungen'], ru: ['Надёжный iDrive', 'Мало сбоев'] } },
          rideNoiseComfort: { score: 6.9, badges: { en: ['Deep I6 Rumble', 'Firm M Sport'], de: ['Satter R6-Klang', 'Straffes Fahrwerk'], ru: ['Басовитый R6', 'Жёсткая подвеска'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['Alcantara M Trim', 'Rotary iDrive'], de: ['Alcantara M-Trim', 'iDrive-Regler'], ru: ['Салон Alcantara M', 'Шайба iDrive'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['10.9m Turning', 'PDC Advisable'], de: ['10,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 10,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 7.9, badges: { en: ['5★ Euro NCAP', '4-Piston Brakes'], de: ['5★ Euro NCAP', '4-Kolben-Bremse'], ru: ['5★ Euro NCAP', '4-поршн. тормоза'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Row', 'High Tunnel'], de: ['Knapper Fond', 'Hoher Tunnel'], ru: ['Тесно сзади', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['360L Boot', '60/40 Split'], de: ['360L Kofferraum', '60/40 klappbar'], ru: ['Багажник 360 л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.9, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['4.9s 0–100 km/h', '250 km/h Vmax'], de: ['4,9s 0–100 km/h', '250 km/h Vmax'], ru: ['4,9с до 100 км/ч', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['450 Nm @ 1,300', 'Instant I6 Pull'], de: ['450 Nm ab 1.300', 'Brutaler Schub'], ru: ['450 Н·м с 1 300', 'Мощнейшая тяга'] } },
          handlingAgility: { score: 9.1, badges: { en: ['50:50 RWD', 'Playful Tail'], de: ['50:50 Heckantrieb', 'Lebendiges Heck'], ru: ['Задний 50:50', 'Игривая корма'] } },
          brakingPerformance: { score: 9.6, badges: { en: ['340mm 4-Piston', '~33.8m 100–0'], de: ['340mm 4-Kolben', '~33,8m 100–0'], ru: ['340мм 4-поршн.', '~33,8м 100–0'] } },
          efficiencyFuel: { score: 3.7, badges: { en: ['9.2–10.6 L/100km', '525 km Range'], de: ['9,2–10,6 L/100km', '525 km Reichweite'], ru: ['9,2–10,6 л/100 км', 'Запас 525 км'] } },
          taxInsuranceNorm: { score: 4.9, badges: { en: ['Euro 5 · 3.0T', 'High Class'], de: ['Euro 5 · 3.0T', 'Hohe Klasse'], ru: ['Euro 5 · 3.0T', 'Высокий класс'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['N55 Leak Checks', 'M Perf. Consum.'], de: ['N55-Dichtungen', 'Sport-Verschleiß'], ru: ['Прокладки N55', 'Спорт-расходники'] },
            repairGuide: {
              routine: [
                { when: { en: '50,000 km / 3 yrs', de: '50.000 km / 3 Jahre', ru: '50 тыс. км / 3 года' }, action: { en: 'Spark plugs, coils & high-temp brake fluid', de: 'Zündkerzen, Spulen & Sport-Bremsflüssigkeit', ru: 'Свечи, катушки и тормозная жидкость' }, cost: '€320–€480' },
                { when: { en: '80,000 km / 5 yrs', de: '80.000 km / 5 Jahre', ru: '80 тыс. км / 5 лет' }, action: { en: 'Aluminum chargepipe preventive upgrade', de: 'Alu-Ladeluftrohr (Chargepipe) Upgrade', ru: 'Установка алюминиевого пайпа' }, cost: '€280–€450' }
              ],
              critical: [
                { when: { en: '80,000–120,000 km', de: '80.000–120.000 km', ru: '80–120 тыс. км' }, action: { en: 'Oil filter housing gasket replacement', de: 'Ölfiltergehäuse-Dichtung erneuern', ru: 'Замена прокладки корпуса фильтра' }, cost: '€480–€780', risk: { en: 'Belt slips & ingested into engine', de: 'Riemenriss in Steuergehäuse', ru: 'Затягивание ремня в двигатель' }, damage: '€4,500–€6,500' },
                { when: { en: '100,000–145,000 km', de: '100.000–145.000 km', ru: '100–145 тыс. км' }, action: { en: 'Electric water pump & thermostat', de: 'Elektrische Wasserpumpe & Thermostat', ru: 'Электропомпа и термостат' }, cost: '€680–€980', risk: { en: 'Sudden overheating', de: 'Überhitzung / Kopfdichtung', ru: 'Резкий перегрев' }, damage: '€2,400+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Future Classic', 'Rising Floor'], de: ['Klassiker-Status', 'Starker Restwert'], ru: ['Будущая классика', 'Стабильная цена'] } }
        }
      },

      // 2. M135i LCI (N55 326 HP)
      {
        id: 'm135i-lci-n55-326',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€24,800',
            specOverrides: { sprint0100: '5.1 s', topSpeed: '250 km/h', realWorldFuel: '9.3–10.7 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.6, badges: { en: ['ZF GS6 6-MT', 'Engaging Feel'], de: ['ZF GS6 6-Gang', 'Knackige Gasse'], ru: ['ZF GS6 6-МКПП', 'Чёткая кулиса'] } },
              accelerationOvertaking: { score: 9.2, badges: { en: ['5.1s 0–100 km/h', '250 km/h Vmax'], de: ['5,1s 0–100 km/h', '250 km/h Vmax'], ru: ['5,1с до 100 км/ч', '250 км/ч'] } },
              efficiencyFuel: { score: 3.6, badges: { en: ['9.3–10.7 L/100km', '520 km Range'], de: ['9,3–10,7 L/100km', '520 km Reichweite'], ru: ['9,3–10,7 л/100 км', 'Запас 520 км'] } }
            }
          }
        ],
        buyerFitGroup: 'm135i-n55',
        dossierGroup: 'm-f20-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 326,
        drivetrain: 'RWD',
        engineBadge: 'M135i LCI (3.0T N55) • 326 HP',
        engineSubLabel: {
          en: 'N55B30 Turbo I6 (03/2015–06/2016) • ZF 8-AT / 6-MT',
          de: 'N55B30 Turbo-R6 (03/2015–06/2016) • ZF 8-AT / 6-Gang',
          ru: 'N55B30 Турбо-R6 (03/2015–06/2016) • ZF 8-AT / 6-МКПП'
        },
        originalMsrp: { en: '€41,850 New', de: '41.850 € Neu', ru: '€41 850 новый' },
        estUsedPrice: '€23,900',
        perkLabel: { en: 'LCI Facelift + EWG N55 • Euro 6', de: 'LCI-Facelift + EWG-N55 • Euro 6', ru: 'Рестайлинг LCI + EWG N55' },
        remarkablePositives: {
          en: [
            'Combines sharp LCI LED styling with roaring N55 sound',
            'Electronic wastegate (EWG) improves boost response',
            'Euro 6 compliance with rare short-run collector appeal',
            'Playful 50:50 rear-drive balance (xDrive optional)',
            'Upgraded LCI cabin materials and faster NBT iDrive'
          ],
          de: [
            'Vereint scharfe LCI-LED-Optik mit bestem N55-Sound',
            'Elektronisches Wastegate (EWG) verbessert Ansprechverhalten',
            'Euro-6-Norm und seltene kurze Bauzeit (2015–2016)',
            'Lebendige 50:50-Heckbalance (xDrive optional)',
            'Aufgewerteter LCI-Innenraum und schnelleres NBT-iDrive'
          ],
          ru: [
            'Свежий вид LCI LED и легендарный звук N55',
            'Электронный вестгейт EWG улучшает отклик турбины',
            'Euro 6 и редкий короткий выпуск (2015–2016)',
            'Азартный баланс 50:50 (опционально xDrive)',
            'Обновлённый салон LCI и быстрый NBT iDrive'
          ]
        },
        notableNegatives: {
          en: [
            'Plastic chargepipe still cracks under stock boost',
            'Oil filter housing & valve cover leaks persist over age',
            'Open rear diff struggles on wet exits without M LSD',
            'Close in price to stronger B58-powered M140i cars',
            'Tight rear legroom and high center floor tunnel'
          ],
          de: [
            'Kunststoff-Ladeluftrohr platzt auch hier gern',
            'Ölfiltergehäuse & Ventildeckel bleiben Prüfpunkte',
            'Offenes Diff ringt bei Nässe ohne M-Sperre um Grip',
            'Preislich oft dicht am stärkeren B58-M140i',
            'Knapper Fondplatz durch hohen Kardantunnel'
          ],
          ru: [
            'Пластиковый пайп всё так же требует замены',
            'Течи корпуса фильтра и крышки никуда не делись',
            'Свободный дифференциал буксует в дождь',
            'По цене уже близко к более крепкому M140i B58',
            'Тесно сзади и высокий тоннель'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L I6 TwinScroll Turbo (N55B30 EWG)', de: '3.0L Reihensechszylinder Turbo (N55 EWG)', ru: '3.0L R6 Турбо (N55B30 EWG)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '1,200 kg',
          sprint0100: '4.9 s',
          topSpeed: '250 km/h',
          peakTorque: '450 Nm @ 1,300 rpm',
          passingPunch: { en: 'Brutal · Crisp EWG Response', de: 'Brutal · Spontanes EWG-Ansprechen', ru: 'Мощная · Быстрый отклик EWG' },
          realWorldFuel: '9.1–10.5 L/100km',
          tankRange: '52 L (~530 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.2,
            badges: { en: ['Updated N55 EWG', 'Upgrade Chargepipe'], de: ['N55-EWG-Technik', 'Chargepipe prüfen'], ru: ['N55 EWG', 'Замени пайп'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 TwinScroll Turbo (N55B30 EWG)', de: '3.0L R6 TwinScroll Turbo (N55B30 EWG)', ru: '3.0L R6 турбо TwinScroll (N55B30 EWG)' } },
                  { k: 'displacement', v: '2,979 cc' },
                  { k: 'output', v: { en: '240 kW (326 HP)', de: '240 kW (326 PS)', ru: '240 кВт (326 л.с.)' } }
                ],
                note: { en: 'Final evolution of the N55 in the F20 — electronic wastegate, Euro 6, and sharper acoustics.', de: 'Letzte Ausbaustufe des N55 im F20 — elektronisches Wastegate, Euro 6 und toller Klang.', ru: 'Финальная версия N55 в F20 — электронный вестгейт, Euro 6 и сочный звук.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Final 326 HP N55 EWG — LCI Looks & Classic Inline-6 Roar',
                strengths: ['Electronic wastegate and larger turbo housing improve boost control and Euro 6 cleanliness.', 'Many enthusiasts prefer the N55 soundtrack over the slightly deeper B58 tone.'],
                watchouts: ['Still uses a fragile plastic chargepipe and ages gaskets at oil filter housing & valve cover.', 'Electric water pump typically needs replacement between 100,000–145,000 km.'],
                beforeYouBuy: [
                  'Confirm aluminum chargepipe upgrade or budget €300–€450 immediately.',
                  'Inspect oil filter housing and valve cover seams for fresh oil weeping.',
                  'Verify clean stock ECU history and 8–10k km oil-change stamps.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 1–3 yrs', action: '8–10k km oil changes & brake fluid', cost: '€220–€310', ifIgnored: 'Accelerated bearing & turbo wear', damageCost: '€3,500+' },
                  { tier: 'yellow', km: '50,000–90,000 km / 3–6 yrs', action: 'Aluminum chargepipe & spark plugs', cost: '€380–€590', ifIgnored: 'Sudden boost loss', damageCost: '€650+' },
                  { tier: 'orange', km: '80,000–120,000 km / 5–8 yrs', action: 'Oil filter housing gasket & coolant check', cost: '€480–€780', ifIgnored: 'Belt slips into engine block', damageCost: '€4,500–€6,500' },
                  { tier: 'orange', km: '100,000–145,000 km / 6–10 yrs', action: 'Electric water pump & thermostat', cost: '€680–€980', ifIgnored: 'Sudden overheating', damageCost: '€2,400+' },
                  { tier: 'orange', km: '120,000–170,000 km / 8–12 yrs', action: 'Valve cover gasket & ignition coils', cost: '€650–€980', ifIgnored: 'Oil smell / misfires', damageCost: '€1,600+' },
                  { tier: 'red', km: '165,000–220,000+ km / 10–14 yrs', action: 'Rod bearing check on tuned/tracked cars', cost: '€1,500–€2,300', ifIgnored: 'Spun bearing destroys engine', damageCost: '€6,000–€8,500' }
                ]
              },
              de: {
                headline: 'Letzter 326-PS-N55 (EWG) — LCI-Optik mit bestem Sechszylinder-Sound',
                strengths: ['Elektronisches Wastegate und Euro-6-Norm kombinieren LCI-Technik mit klassischem Klang.', 'Viele Fans bevorzugen die N55-Akustik gegenüber dem dumpferen B58.'],
                watchouts: ['Kunststoff-Ladeluftrohr und Öldichtungen an Filtergehäuse & Ventildeckel bleiben Schwachpunkte.', 'Elektrische Wasserpumpe ist oft zwischen 100.000 und 145.000 km fällig.'],
                beforeYouBuy: [
                  'Prüfen, ob bereits eine Alu-Chargepipe verbaut ist.',
                  'Ölfiltergehäuse und Ventildeckel auf Feuchtigkeit untersuchen.',
                  'Ölwechsel alle 8–10 Tkm und unverbastelte Software verlangen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 1–3 J.', action: 'Öl alle 8–10 Tkm & Bremsflüssigkeit', cost: '220–310 €', ifIgnored: 'Lager- & Turbo-Verschleiß', damageCost: '3.500 €+' },
                  { tier: 'yellow', km: '50.000–90.000 km / 3–6 J.', action: 'Alu-Chargepipe & Zündkerzen', cost: '380–590 €', ifIgnored: 'Plötzlicher Ladedruckverlust', damageCost: '650 €+' },
                  { tier: 'orange', km: '80.000–120.000 km / 5–8 J.', action: 'Ölfiltergehäuse-Dichtung erneuern', cost: '480–780 €', ifIgnored: 'Riemenriss in Motor', damageCost: '4.500–6.500 €' },
                  { tier: 'orange', km: '100.000–145.000 km / 6–10 J.', action: 'Elektr. Wasserpumpe & Thermostat', cost: '680–980 €', ifIgnored: 'Überhitzung', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '120.000–170.000 km / 8–12 J.', action: 'Ventildeckeldichtung & Spulen', cost: '650–980 €', ifIgnored: 'Ölgeruch / Aussetzer', damageCost: '1.600 €+' },
                  { tier: 'red', km: '165.000–220.000+ km / 10–14 J.', action: 'Pleuellager bei Track-/Tuning-Nutzung', cost: '1.500–2.300 €', ifIgnored: 'Motorschaden', damageCost: '6.000–8.500 €' }
                ]
              },
              ru: {
                headline: 'Финальный N55 EWG (326 л.с.) — вид LCI и лучший звук шестёрки',
                strengths: ['Электронный вестгейт и Euro 6 сочетаются с классическим звучанием N55.', 'Многие ценят более яркий выхлоп N55 выше, чем более глухой B58.'],
                watchouts: ['Хрупкий пластиковый пайп и течи прокладок корпуса фильтра/крышки актуальны.', 'Электропомпа обычно сдаётся к 100–145 тыс. км.'],
                beforeYouBuy: [
                  'Проверьте наличие алюминиевого пайпа наддува.',
                  'Осмотрите корпус маслофильтра и клапанную крышку на подтёки.',
                  'Ищите прозрачную историю без чип-тюнинга.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 тыс. км / 1–3 г.', action: 'Масло 8–10 тыс. км и тормозная', cost: '€220–310', ifIgnored: 'Износ вкладышей / турбины', damageCost: '€3 500+' },
                  { tier: 'yellow', km: '50–90 тыс. км / 3–6 лет', action: 'Алюм. пайп и свечи зажигания', cost: '€380–590', ifIgnored: 'Обрыв наддува', damageCost: '€650+' },
                  { tier: 'orange', km: '80–120 тыс. км / 5–8 лет', action: 'Прокладка корпуса маслофильтра', cost: '€480–780', ifIgnored: 'Ремень затягивает в блок', damageCost: '€4 500–6 500' },
                  { tier: 'orange', km: '100–145 тыс. км / 6–10 лет', action: 'Электропомпа и термостат', cost: '€680–980', ifIgnored: 'Перегрев', damageCost: '€2 400+' },
                  { tier: 'orange', km: '120–170 тыс. км / 8–12 лет', action: 'Прокладка крышки и катушки', cost: '€650–980', ifIgnored: 'Течи масла и пропуски', damageCost: '€1 600+' },
                  { tier: 'red', km: '165–220+ тыс. км / 10–14 лет', action: 'Проверка шатунных вкладышей', cost: '€1 500–2 300', ifIgnored: 'Проворот вкладыша', damageCost: '€6 000–8 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 9.2, badges: { en: ['ZF 8HP45 Sport', 'Opt. M Perf. LSD'], de: ['ZF 8HP45 Sport', 'Opt. M-Sperre'], ru: ['ZF 8HP45 Спорт', 'Опц. LSD'] } },
          buildQualityRust: { score: 8.1, badges: { en: ['LCI Galvanized', 'Tight Trim'], de: ['LCI Verzinkt', 'Top-Qualität'], ru: ['LCI Оцинковка', 'Крепкий салон'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['NBT Evo iDrive', 'Low Fault Rate'], de: ['NBT Evo iDrive', 'Sehr stabil'], ru: ['NBT Evo iDrive', 'Стабильная сеть'] } },
          rideNoiseComfort: { score: 7.1, badges: { en: ['Iconic N55 Note', 'Firm M Sport'], de: ['Top-N55-Klang', 'Straffes Fahrwerk'], ru: ['Лучший звук R6', 'Жёсткая подвеска'] } },
          interiorQualityFeatures: { score: 8.2, badges: { en: ['LCI Alcantara M', 'Rotary iDrive'], de: ['LCI Alcantara M', 'iDrive-Regler'], ru: ['LCI Alcantara M', 'Шайба iDrive'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['10.9m Turning', 'PDC Advisable'], de: ['10,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 10,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP', 'LED Lights Std.'], de: ['5★ Euro NCAP', 'LED-Licht Serie'], ru: ['5★ Euro NCAP', 'LED-фары'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Row', 'High Tunnel'], de: ['Knapper Fond', 'Hoher Tunnel'], ru: ['Тесно сзади', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['360L Boot', '60/40 Split'], de: ['360L Kofferraum', '60/40 klappbar'], ru: ['Багажник 360 л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.9, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['4.9s 0–100 km/h', '250 km/h Vmax'], de: ['4,9s 0–100 km/h', '250 km/h Vmax'], ru: ['4,9с до 100 км/ч', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['450 Nm @ 1,300', 'Crisp EWG Pull'], de: ['450 Nm ab 1.300', 'Spontaner Schub'], ru: ['450 Н·м с 1 300', 'Быстрый отклик'] } },
          handlingAgility: { score: 9.1, badges: { en: ['50:50 RWD', 'Playful Tail'], de: ['50:50 Heckantrieb', 'Lebendiges Heck'], ru: ['Задний 50:50', 'Игривая корма'] } },
          brakingPerformance: { score: 9.6, badges: { en: ['340mm 4-Piston', '~33.8m 100–0'], de: ['340mm 4-Kolben', '~33,8m 100–0'], ru: ['340мм 4-поршн.', '~33,8м 100–0'] } },
          efficiencyFuel: { score: 3.8, badges: { en: ['9.1–10.5 L/100km', '530 km Range'], de: ['9,1–10,5 L/100km', '530 km Reichweite'], ru: ['9,1–10,5 л/100 км', 'Запас 530 км'] } },
          taxInsuranceNorm: { score: 5.1, badges: { en: ['Euro 6 · 3.0T', 'High Class'], de: ['Euro 6 · 3.0T', 'Hohe Klasse'], ru: ['Euro 6 · 3.0T', 'Высокий класс'] } },
          maintenanceRepairCosts: {
            score: 7.0,
            badges: { en: ['N55 Leak Checks', 'M Perf. Consum.'], de: ['N55-Dichtungen', 'Sport-Verschleiß'], ru: ['Прокладки N55', 'Спорт-расходники'] },
            repairGuide: {
              routine: [
                { when: { en: '50,000 km / 3 yrs', de: '50.000 km / 3 Jahre', ru: '50 тыс. км / 3 года' }, action: { en: 'Spark plugs, coils & high-temp brake fluid', de: 'Zündkerzen, Spulen & Sport-Bremsflüssigkeit', ru: 'Свечи, катушки и тормозная жидкость' }, cost: '€320–€480' },
                { when: { en: '80,000 km / 5 yrs', de: '80.000 km / 5 Jahre', ru: '80 тыс. км / 5 лет' }, action: { en: 'Aluminum chargepipe preventive upgrade', de: 'Alu-Ladeluftrohr (Chargepipe) Upgrade', ru: 'Установка алюминиевого пайпа' }, cost: '€280–€450' }
              ],
              critical: [
                { when: { en: '80,000–120,000 km', de: '80.000–120.000 km', ru: '80–120 тыс. км' }, action: { en: 'Oil filter housing gasket replacement', de: 'Ölfiltergehäuse-Dichtung erneuern', ru: 'Замена прокладки корпуса фильтра' }, cost: '€480–€780', risk: { en: 'Belt slips & ingested into engine', de: 'Riemenriss in Steuergehäuse', ru: 'Затягивание ремня в двигатель' }, damage: '€4,500–€6,500' },
                { when: { en: '100,000–145,000 km', de: '100.000–145.000 km', ru: '100–145 тыс. км' }, action: { en: 'Electric water pump & thermostat', de: 'Elektrische Wasserpumpe & Thermostat', ru: 'Электропомпа и термостат' }, cost: '€680–€980', risk: { en: 'Sudden overheating', de: 'Überhitzung / Kopfdichtung', ru: 'Резкий перегрев' }, damage: '€2,400+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Rare LCI Run', 'Collector Grade'], de: ['Seltener LCI', 'Sammler-Niveau'], ru: ['Редкий LCI', 'Коллекционный'] } }
        }
      },

      // 3. M140i (B58 340 HP) — DEFAULT
      {
        id: 'm140i-b58-340',
        defaultGearboxId: '8-at',
        gearboxes: [
          { id: '8-at', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€31,800',
            specOverrides: { sprint0100: '4.8 s', topSpeed: '250 km/h', realWorldFuel: '9.0–10.4 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.6, badges: { en: ['ZF GS6 6-MT', 'Engaging Feel'], de: ['ZF GS6 6-Gang', 'Knackige Gasse'], ru: ['ZF GS6 6-МКПП', 'Чёткая кулиса'] } },
              accelerationOvertaking: { score: 9.5, badges: { en: ['4.8s 0–100 km/h', '250 km/h Vmax'], de: ['4,8s 0–100 km/h', '250 km/h Vmax'], ru: ['4,8с до 100 км/ч', '250 км/ч'] } },
              efficiencyFuel: { score: 3.9, badges: { en: ['9.0–10.4 L/100km', '535 km Range'], de: ['9,0–10,4 L/100km', '535 km Reichweite'], ru: ['9,0–10,4 л/100 км', 'Запас 535 км'] } }
            }
          }
        ],
        buyerFitGroup: 'm140i-b58',
        dossierGroup: 'm-f20-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 340,
        drivetrain: 'RWD',
        engineBadge: 'M140i (3.0T B58) • 340 HP',
        engineSubLabel: {
          en: 'B58B30 Turbo I6 (07/2016–06/2019) • ZF 8-AT / 6-MT',
          de: 'B58B30 Turbo-R6 (07/2016–06/2019) • ZF 8-AT / 6-Gang',
          ru: 'B58B30 Турбо-R6 (07/2016–06/2019) • ZF 8-AT / 6-МКПП'
        },
        originalMsrp: { en: '€43,950 New', de: '43.950 € Neu', ru: '€43 950 новый' },
        estUsedPrice: '€30,500',
        perkLabel: { en: 'Legendary B58 • 500 Nm • Blue-Chip', de: 'Legenden-B58 • 500 Nm • Wertstabil', ru: 'Легендарный B58 • 500 Н·м' },
        remarkablePositives: {
          en: [
            'Bulletproof closed-deck B58 inline-6 with 500 Nm',
            '4.6s sprint (ZF 8HP) rivals pure two-seat sports cars',
            'Last RWD inline-6 hatchback — blue-chip collector demand',
            'Surprisingly frugal (~9.5 L/100km) when cruising calmly',
            'Effortless 420–480+ HP tuning headroom on stock block'
          ],
          de: [
            'Unverwüstlicher Closed-Deck-B58 mit satten 500 Nm',
            '4,6 s Sprint (ZF 8HP) auf reinem Sportwagen-Niveau',
            'Letzter Heckantrieb-R6-Kompakt — höchste Sammler-Nachfrage',
            'Überraschend sparsam (~9,5 L/100km) bei ruhiger Fahrt',
            'Enormes 420–480+ PS Potenzial auf Serienblock'
          ],
          ru: [
            'Неубиваемый закрытый блок B58 с тягой 500 Н·м',
            'Разгон 4,6 с (ZF 8HP) на уровне чистых спорткаров',
            'Последний заднеприводный хэтчбек R6 — статус легенды',
            'Умеренный расход (~9,5 л/100 км) на спокойной трассе',
            'Огромный запас под 420–480+ л.с. на сток-железе'
          ]
        },
        notableNegatives: {
          en: [
            'High used prices — clean non-OPF cars carry big premiums',
            'Plastic oil filter housing & coolant hose age past 90k km',
            'Open rear diff begs for M Performance mechanical LSD',
            '07/2018+ OPF cars have noticeably muted exhaust sound',
            'Tight rear legroom and high center floor tunnel'
          ],
          de: [
            'Hohes Preisniveau — saubere Vor-OPF-Modelle sehr teuer',
            'Ölfiltergehäuse & Kühlmittelschlauch ab 90 Tkm prüfen',
            'Offenes Diff schreit nach der M-Performance-Sperre',
            'Ab 07/2018 mit OPF spürbar gedämpfterer Klang',
            'Knapper Fondplatz durch hohen Kardantunnel'
          ],
          ru: [
            'Высокие цены на вторичке — особенно без OPF',
            'Корпус маслофильтра и трубки ОЖ требуют осмотра',
            'Свободный дифференциал просит блокировку M Perf.',
            'Машины 07/2018+ с фильтром OPF тише по звуку',
            'Тесно сзади и высокий тоннель'
          ]
        },
        specOverrides: {
          engineName: { en: '3.0L I6 Closed-Deck Turbo (B58B30)', de: '3.0L Reihensechszylinder Turbo (B58)', ru: '3.0L R6 Турбо (B58B30)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '1,200 kg',
          sprint0100: '4.6 s',
          topSpeed: '250 km/h',
          peakTorque: '500 Nm @ 1,520 rpm',
          passingPunch: { en: 'Explosive · 500 Nm Supercar Pull', de: 'Explosiv · 500 Nm Sportwagen-Schub', ru: 'Ураганная · 500 Н·м' },
          realWorldFuel: '8.8–10.2 L/100km',
          tankRange: '52 L (~545 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.6,
            badges: { en: ['Legendary B58', 'Closed-Deck Block'], de: ['B58-Legende', 'Closed-Deck-Block'], ru: ['Легенда B58', 'Закрытый блок'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Closed-Deck Turbo (B58B30)', de: '3.0L R6 Closed-Deck Turbo (B58B30)', ru: '3.0L R6 турбо Closed-Deck (B58B30)' } },
                  { k: 'engineCode', v: 'B58B30' },
                  { k: 'displacement', v: '2,998 cc' },
                  { k: 'output', v: { en: '250 kW (340 HP)', de: '250 kW (340 PS)', ru: '250 кВт (340 л.с.)' } }
                ],
                note: { en: 'Modern icon — closed-deck block, water-to-air intercooler, and huge durability even beyond stock output.', de: 'Moderne Ikone — geschlossener Block, Wasser-Ladeluftkühler und enorme Reserven.', ru: 'Современная икона — закрытый блок, водяной интеркулер и феноменальный ресурс.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'The Benchmark B58 Inline-Six — Nearly Bulletproof With Smart Coolant Care',
                strengths: ['Closed-deck block and forged internals laugh off stock 340 HP and 500 Nm.', 'Water-to-air intercooler keeps intake temperatures remarkably consistent in summer.'],
                watchouts: ['Plastic oil filter housing, coolant vent hose, and PCV diaphragm age past 80–120k km.', 'Cars built from 07/2018 add a petrol particulate filter (OPF), softening exhaust sound.'],
                beforeYouBuy: [
                  'Check coolant levels in both main and low-temperature intercooler expansion tanks.',
                  'Inspect oil filter housing and thin upper vent hose for dried pink/blue coolant crust.',
                  'Verify stock software (or quality documented Stage 1/2) and avoid cars with accident/drift damage.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–55,000 km / 1–3 yrs', action: '10–12k km oil changes & brake fluid', cost: '€230–€320', ifIgnored: 'Faster carbon & wear buildup', damageCost: '€900+' },
                  { tier: 'yellow', km: '55,000–95,000 km / 3–6 yrs', action: 'Spark plugs, vent hose & ZF 8HP oil', cost: '€680–€960', ifIgnored: 'Misfires / coolant leak / harsh shifts', damageCost: '€2,200+' },
                  { tier: 'orange', km: '85,000–130,000 km / 5–9 yrs', action: 'Oil filter housing & PCV valve check', cost: '€540–€880', ifIgnored: 'Coolant leak / oil smoke at idle', damageCost: '€2,100+' },
                  { tier: 'orange', km: '125,000–170,000 km / 7–11 yrs', action: 'Water pump & thermostat module', cost: '€520–€840', ifIgnored: 'Overheating risk under load', damageCost: '€1,900+' },
                  { tier: 'orange', km: '165,000–215,000 km / 10–13 yrs', action: 'HPFP / injectors & intake valve clean', cost: '€680–€1,200', ifIgnored: 'Rail pressure fault / misfire', damageCost: '€2,400+' },
                  { tier: 'red', km: '215,000–280,000+ km / 13–16 yrs', action: 'Timing chain & rear diff mount check', cost: '€1,550–€2,400', ifIgnored: 'Chain wear / driveline clunk', damageCost: '€4,500+' }
                ]
              },
              de: {
                headline: 'Maßstab B58-Sechszylinder — Nahezu unverwüstlich bei guter Kühlwasser-Pflege',
                strengths: ['Geschlossener Block und geschmiedete Innereien bewältigen 340 PS / 500 Nm mühelos.', 'Wasser-Ladeluftkühler hält Ansaugtemperaturen selbst im Hochsommer stabil.'],
                watchouts: ['Kunststoff-Ölfiltergehäuse, Entlüftungsleitung und KGE-Membran altern ab 80–120 Tkm.', 'Ab Baujahr 07/2018 mit Otto-Partikelfilter (OPF) spürbar gedämpfterer Auspuffklang.'],
                beforeYouBuy: [
                  'Kühlmittelstand in beiden Ausgleichsbehältern (Motor & Ladeluftkühlung) kontrollieren.',
                  'Ölfiltergehäuse und dünne Entlüftungsleitung auf weiße/blaue Krusten prüfen.',
                  'Auf saubere Seriensoftware (oder seriöses Tuning) und unfallfreie Historie achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–55.000 km / 1–3 J.', action: 'Öl alle 10–12 Tkm & Bremsflüssigkeit', cost: '230–320 €', ifIgnored: 'Stärkere Verkokung', damageCost: '900 €+' },
                  { tier: 'yellow', km: '55.000–95.000 km / 3–6 J.', action: 'Zündkerzen, Entlüftung & ZF-8HP-Öl', cost: '680–960 €', ifIgnored: 'Aussetzer / Schaltstöße', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '85.000–130.000 km / 5–9 J.', action: 'Ölfiltergehäuse & KGE-Membran', cost: '540–880 €', ifIgnored: 'Kühlmittelverlust / Rauch', damageCost: '2.100 €+' },
                  { tier: 'orange', km: '125.000–170.000 km / 7–11 J.', action: 'Wasserpumpe & Thermostatmodul', cost: '520–840 €', ifIgnored: 'Überhitzung unter Last', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '165.000–215.000 km / 10–13 J.', action: 'Hochdruckpumpe / Injektoren & Einlass', cost: '680–1.200 €', ifIgnored: 'Druckfehler / Aussetzer', damageCost: '2.400 €+' },
                  { tier: 'red', km: '215.000–280.000+ km / 13–16 J.', action: 'Steuerkette & Differenziallager prüfen', cost: '1.550–2.400 €', ifIgnored: 'Kettenverschleiß / Spiel', damageCost: '4.500 €+' }
                ]
              },
              ru: {
                headline: 'Эталонный B58 — практически неубиваемый при уходе за охлаждением',
                strengths: ['Закрытый блок и кованая поршневая легко переваривают 340 л.с. и 500 Н·м.', 'Водяной интеркулер отлично держит температуру даже в летнюю жару.'],
                watchouts: ['Корпус маслофильтра, тонкая трубка ОЖ и мембрана КВКГ стареют к 80–120 тыс. км.', 'Версии 07/2018+ получили фильтр OPF, который приглушает звук выхлопа.'],
                beforeYouBuy: [
                  'Проверьте уровень ОЖ в обоих бачках (основном и контуре интеркулера).',
                  'Осмотрите корпус маслофильтра и тонкий шланг ОЖ на следы подтёков.',
                  'Убедитесь в отсутствии аварийного прошлого и сомнительных прошивок.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–55 тыс. км / 1–3 г.', action: 'Масло 10–12 тыс. км и тормозная', cost: '€230–320', ifIgnored: 'Ускоренный нагар', damageCost: '€900+' },
                  { tier: 'yellow', km: '55–95 тыс. км / 3–6 лет', action: 'Свечи, шланг ОЖ и масло ZF 8HP', cost: '€680–960', ifIgnored: 'Пропуски / толчки АКПП', damageCost: '€2 200+' },
                  { tier: 'orange', km: '85–130 тыс. км / 5–9 лет', action: 'Корпус маслофильтра и мембрана КВКГ', cost: '€540–880', ifIgnored: 'Утечка ОЖ / дым', damageCost: '€2 100+' },
                  { tier: 'orange', km: '125–170 тыс. км / 7–11 лет', action: 'Помпа и термостатный модуль', cost: '€520–840', ifIgnored: 'Перегрев под нагрузкой', damageCost: '€1 900+' },
                  { tier: 'orange', km: '165–215 тыс. км / 10–13 лет', action: 'ТНВД / форсунки и чистка впуска', cost: '€680–1 200', ifIgnored: 'Ошибки давления топлива', damageCost: '€2 400+' },
                  { tier: 'red', km: '215–280+ тыс. км / 13–16 лет', action: 'Проверка цепи ГРМ и опор редуктора', cost: '€1 550–2 400', ifIgnored: 'Износ цепи / люфт', damageCost: '€4 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 9.3, badges: { en: ['ZF 8HP50 Sport', 'Opt. M Perf. LSD'], de: ['ZF 8HP50 Sport', 'Opt. M-Sperre'], ru: ['ZF 8HP50 Спорт', 'Опц. LSD'] } },
          buildQualityRust: { score: 8.1, badges: { en: ['LCI Galvanized', 'Tight Trim'], de: ['LCI Verzinkt', 'Top-Qualität'], ru: ['LCI Оцинковка', 'Крепкий салон'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['NBT Evo iDrive', 'Low Fault Rate'], de: ['NBT Evo iDrive', 'Sehr stabil'], ru: ['NBT Evo iDrive', 'Стабильная сеть'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Deep B58 Note', 'Adaptive M Opt.'], de: ['Satter B58-Sound', 'Opt. Adaptiv-M'], ru: ['Сочный звук B58', 'Опц. Адаптив-M'] } },
          interiorQualityFeatures: { score: 8.3, badges: { en: ['LCI2 Alcantara M', 'Rotary iDrive'], de: ['LCI2 Alcantara M', 'iDrive-Regler'], ru: ['LCI2 Alcantara M', 'Шайба iDrive'] } },
          visibilityManeuverability: { score: 7.0, badges: { en: ['10.9m Turning', 'PDC Advisable'], de: ['10,9m Wendekreis', 'PDC ratsam'], ru: ['Разворот 10,9м', 'Нужен PDC'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ Euro NCAP', 'LED Lights Std.'], de: ['5★ Euro NCAP', 'LED-Licht Serie'], ru: ['5★ Euro NCAP', 'LED-фары'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Row', 'High Tunnel'], de: ['Knapper Fond', 'Hoher Tunnel'], ru: ['Тесно сзади', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['360L Boot', '60/40 Split'], de: ['360L Kofferraum', '60/40 klappbar'], ru: ['Багажник 360 л', 'Спинка 60/40'] } },
          payloadTowing: { score: 6.9, badges: { en: ['1,200 kg Braked', '75 kg Roof'], de: ['1.200 kg Zuglast', '75 kg Dachlast'], ru: ['Прицеп 1 200 кг', 'Крыша 75 кг'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['4.6s 0–100 km/h', '250 km/h Vmax'], de: ['4,6s 0–100 km/h', '250 km/h Vmax'], ru: ['4,6с до 100 км/ч', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['500 Nm @ 1,520', 'Supercar Pull'], de: ['500 Nm ab 1.520', 'Brutaler Durchzug'], ru: ['500 Н·м с 1 520', 'Ураганная тяга'] } },
          handlingAgility: { score: 9.2, badges: { en: ['50:50 RWD', 'Opt. M Perf. LSD'], de: ['50:50 Heckantrieb', 'Opt. M-Sperre'], ru: ['Задний 50:50', 'Опц. LSD'] } },
          brakingPerformance: { score: 9.6, badges: { en: ['340mm 4-Piston', '~33.5m 100–0'], de: ['340mm 4-Kolben', '~33,5m 100–0'], ru: ['340мм 4-поршн.', '~33,5м 100–0'] } },
          efficiencyFuel: { score: 4.1, badges: { en: ['8.8–10.2 L/100km', '545 km Range'], de: ['8,8–10,2 L/100km', '545 km Reichweite'], ru: ['8,8–10,2 л/100 км', 'Запас 545 км'] } },
          taxInsuranceNorm: { score: 5.0, badges: { en: ['Euro 6 · 3.0T', 'High Class'], de: ['Euro 6 · 3.0T', 'Hohe Klasse'], ru: ['Euro 6 · 3.0T', 'Высокий класс'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Bulletproof B58', 'High-Perf. Parts'], de: ['Robuster B58', 'Sport-Teilepreise'], ru: ['Крепкий B58', 'Цены спорткара'] },
            repairGuide: {
              routine: [
                { when: { en: '50,000 km / 3 yrs', de: '50.000 km / 3 Jahre', ru: '50 тыс. км / 3 года' }, action: { en: 'Spark plugs & high-temp brake fluid', de: 'Zündkerzen & Sport-Bremsflüssigkeit', ru: 'Свечи и спортивная тормозная жидкость' }, cost: '€320–€480' },
                { when: { en: '80,000 km / 5 yrs', de: '80.000 km / 5 Jahre', ru: '80 тыс. км / 5 лет' }, action: { en: 'Coolant vent hose & diff oil check', de: 'Kühlmittel-Entlüftung & Diff-Öl prüfen', ru: 'Шланг вентиляции ОЖ и масло редуктора' }, cost: '€240–€390' }
              ],
              critical: [
                { when: { en: '85,000–130,000 km', de: '85.000–130.000 km', ru: '85–130 тыс. км' }, action: { en: 'Oil filter housing & heat exchanger', de: 'Ölfiltergehäuse & Wärmetauscher', ru: 'Корпус маслофильтра / теплообменник' }, cost: '€540–€880', risk: { en: 'Coolant leak / oil-water mix', de: 'Kühlmittelverlust / Öl-Wasser-Mix', ru: 'Утечка ОЖ / эмульсия' }, damage: '€2,100–€3,200' },
                { when: { en: '125,000–170,000 km', de: '125.000–170.000 km', ru: '125–170 тыс. км' }, action: { en: 'Water pump & thermostat module', de: 'Wasserpumpe & Thermostatmodul', ru: 'Помпа и термостатный модуль' }, cost: '€520–€840', risk: { en: 'Overheating under boost', de: 'Überhitzung unter Last', ru: 'Перегрев под нагрузкой' }, damage: '€1,900+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Blue-Chip Icon', 'Minimal Drop'], de: ['Sammler-Ikone', 'Top-Werterhalt'], ru: ['Икона рынка', 'Минимум потерь'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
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
  engineDates: {
    'm135i-n55-320': '09/2012–02/2015',
    'm135i-lci-n55-326': '03/2015–06/2016',
    'm140i-b58-340': '07/2016–06/2019'
  },
  inDepth: {
    defaultEngineId: 'm140i-b58-340',
    defaultGroupKey: 'm140i-b58',
    verdict: {
      en: 'A genuine **modern classic**: the BMW M135i and M140i (F20) are the only compact hatchbacks ever sold with a **longitudinal 3.0L turbocharged inline-six** and **rear-wheel drive**. Pairing **50:50 balance**, up to **500 Nm**, and the **benchmark ZF 8HP automatic** makes the M140i shockingly fast while remaining completely usable as a 5-door daily driver.\n\nIf budget allows, the **2016–2019 M140i (B58)** is the clear pick thanks to its closed-deck durability and rock-solid resale curve — pre-07/2018 **non-OPF** examples command the loudest soundtrack and collector premium. Older **N55 M135i** cars deliver nearly the same thrills for €8k–€11k less, provided the chargepipe and oil gaskets are already sorted.',
      de: 'Ein echter **moderner Klassiker**: Der BMW M135i und M140i (F20) sind die einzigen Kompaktwagen, die je mit **längs eingebautem 3.0L-Reihensechszylinder-Turbo** und **Heckantrieb** gebaut wurden. Mit **50:50-Balance**, bis zu **500 Nm** und der **ZF-8HP-Sportautomatik** fährt der M140i auf reinem Sportwagen-Niveau — bei voller 5-Türer-Alltagstauglichkeit.\n\nWer das Budget hat, greift zum **M140i (B58, 2016–2019)**: Sein robuster Closed-Deck-Block und der extreme Werterhalt machen ihn zur sicheren Bank (Modelle vor 07/2018 ohne OPF sind am lautesten und gefragtesten). Der ältere **N55-M135i** liefert fast dieselbe Emotion für 8.000–11.000 € weniger, sofern Chargepipe und Öldichtungen erledigt sind.',
      ru: 'Настоящая **современная классика**: BMW M135i и M140i (F20) — единственные в мире хэтчбеки с **продольной 3.0L турбо-шестёркой** и **задним приводом**. Сочетание **баланса 50:50**, **500 Н·м** и **автомата ZF 8HP** даёт M140i динамику суперкара при полной практичности 5-дверного кузова.\n\nЕсли бюджет позволяет, **M140i (B58, 2016–2019)** — однозначный фаворит благодаря закрытому блоку и минимальной потере цены (до 07/2018 без OPF ценятся особенно высоко). Более доступный **N55 M135i** дарит почти те же эмоции на €8–11 тыс. дешевле, если уже решены вопросы с пайпом и прокладками.'
    },
    engineCosts: {
      'm135i-n55-320': { group: 'm135i-n55', avgFuelL100: 9.9, fuelPrice: 1.88, tax: 268, ins: 1080, service: 560 },
      'm135i-lci-n55-326': { group: 'm135i-n55', avgFuelL100: 9.8, fuelPrice: 1.88, tax: 268, ins: 1120, service: 560 },
      'm140i-b58-340': { group: 'm140i-b58', avgFuelL100: 9.5, fuelPrice: 1.88, tax: 274, ins: 1190, service: 540 }
    },
    groups: {
      'm135i-n55': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Core', note: 'Brakes & rear tyres wear quickly; body resists rust well.' },
            { source: 'Community Data', value: 'Chargepipe & Leaks', note: 'Aluminum chargepipe + oil gaskets make N55 very dependable.' },
            { source: 'Owner Survey', value: '88% Satisfaction', note: 'Unmatched smiles-per-Euro in the €19k–€25k hot-hatch bracket.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Gute Substanz', note: 'Bremsen & Hinterreifen verschleißen flott; Karosserie rostarm.' },
            { source: 'Szene-Erfahrung', value: 'Chargepipe & Öl', note: 'Mit Alu-Chargepipe & frischen Dichtungen sehr zuverlässig.' },
            { source: 'Käufer-Feedback', value: '88 % Zufriedenheit', note: 'Unschlagbarer Fahrspaß pro Euro im Bereich 19k–25k €.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкая база', note: 'Быстрый износ шин и тормозов; кузов отлично держит коррозию.' },
            { source: 'Опыт владельцев', value: 'Пайп и прокладки', note: 'После замены пайпа и прокладок N55 радует ресурсом.' },
            { source: 'Опрос владельцев', value: '88% довольны', note: 'Максимум эмоций за свои деньги в бюджете €19–25 тыс.' }
          ]
        },
        extendedChecks: {
          en: ['Check whether plastic chargepipe has been upgraded to aluminum.', 'Inspect oil filter housing gasket, valve cover & oil pan for oil seepage.', 'Look closely for undocumented Stage 1/2 remaps or crash repairs.'],
          de: ['Prüfen, ob bereits eine Alu-Chargepipe verbaut wurde.', 'Ölfiltergehäuse, Ventildeckel & Ölwanne auf Ölfeuchte prüfen.', 'Auf frühere Software-Tunings und Unfallfreiheit achten.'],
          ru: ['Проверьте наличие алюминиевого пайпа наддува.', 'Осмотрите корпус фильтра, крышку и поддон на течи масла.', 'Проверьте историю на предмет чип-тюнинга и ДТП.']
        },
        savingsNote: {
          en: 'Buying an M135i saves €8,000–€11,000 upfront over an M140i — reserve €1,500–€2,000 for preventive gaskets and chargepipe.',
          de: 'Der M135i spart 8.000–11.000 € gegenüber dem M140i — 1.500–2.000 € Puffer für Dichtungen & Chargepipe einplanen.',
          ru: 'M135i дешевле M140i на €8–11 тыс. — оставьте €1 500–2 000 на профилактику прокладок и пайпа.'
        },
        market: {
          supplyDemand: { en: 'Steady enthusiast supply; clean unmodified EU cars sell quickly.', de: 'Gutes Angebot, aber saubere unverbastelte Exemplare sind sofort weg.', ru: 'Выбор есть, но чистые стоковые экземпляры быстро уходят.' },
          sweetSpot: { en: '2014–2016 M135i (especially rare LCI) with clean history (€19,500–€24,500).', de: '2014–2016er M135i (besonders LCI) mit sauberer Historie (19.500–24.500 €).', ru: '2014–2016 M135i (особенно LCI) с чистой историей (€19 500–24 500).' },
          outlook3to5yr: { en: 'Strong collector floor (~€17,000–€21,500) as inline-6 hatches disappear.', de: 'Sehr stabile Untergrenze (ca. 17.000–21.500 €) durch Seltenheitswert.', ru: 'Высокий порог цены (€17 000–21 500) благодаря редкости формата.' }
        },
        watchoutExtra: {
          en: ['Check if optional BMW M Performance mechanical LSD is fitted (major bonus).', 'Inspect rear tyre wear and differential mounts for hard-launch stress.'],
          de: ['Nachfragen, ob die optionale M-Performance-Sperre verbaut ist (großes Plus).', 'Hinterreifen-Abrieb und Differenziallager auf harte Belastung prüfen.'],
          ru: ['Уточните наличие опциональной блокировки M Performance (большой плюс).', 'Проверьте износ задних шин и опоры редуктора.']
        }
      },
      'm140i-b58': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'High Score', note: 'Younger LCI2 chassis passes inspections with minimal defects.' },
            { source: 'Community Data', value: 'B58 Benchmark', note: 'Closed-deck block praised worldwide as BMW’s finest modern six.' },
            { source: 'Owner Survey', value: '95% Satisfaction', note: 'Blue-chip status with minimal depreciation and huge smiles.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Starkes Niveau', note: 'Junge LCI2-Fahrzeuge bestehen Prüfungen mit wenigen Mängeln.' },
            { source: 'Szene-Erfahrung', value: 'B58-Maßstab', note: 'Gilt weltweit als bester moderner Reihensechszylinder von BMW.' },
            { source: 'Käufer-Feedback', value: '95 % Zufriedenheit', note: 'Minimaler Wertverlust und einzigartiger Allround-Fahrspaß.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Высокие баллы', note: 'Свежие LCI2 проходят техосмотр почти без замечаний.' },
            { source: 'Опыт владельцев', value: 'Эталон B58', note: 'Считается лучшей современной рядной шестёркой BMW.' },
            { source: 'Опрос владельцев', value: '95% довольны', note: 'Минимум потери цены и максимум эмоций за рулём.' }
          ]
        },
        extendedChecks: {
          en: ['Verify coolant levels in both main and low-temperature intercooler tanks.', 'Inspect plastic oil filter housing and thin upper coolant vent hose.', 'Check whether car is pre-07/2018 non-OPF or 07/2018+ OPF and inspect prior tune logs.'],
          de: ['Kühlmittelstände in beiden Behältern (Motor & Ladeluft) prüfen.', 'Ölfiltergehäuse und dünne Entlüftungsleitung auf Rückstände checken.', 'Prüfen, ob Vor-OPF (bis 07/2018) oder OPF vorliegt und ob Tuning lief.'],
          ru: ['Проверьте уровень ОЖ в обоих бачках (мотор и интеркулер).', 'Осмотрите корпус маслофильтра и тонкий шланг вентиляции ОЖ.', 'Уточните наличие фильтра OPF (с 07/2018) и следы чип-тюнинга.']
        },
        savingsNote: {
          en: 'Near-zero depreciation and bulletproof B58 internals make the M140i cheaper to own long-term than rivals with heavier value loss.',
          de: 'Minimaler Wertverlust und standfester B58 machen den M140i langfristig oft günstiger als viele Konkurrenten.',
          ru: 'Минимальная потеря цены и крепкий B58 делают владение M140i выгоднее многих конкурентов.'
        },
        market: {
          supplyDemand: { en: 'Fierce German & European demand; clean non-OPF cars sell in days.', de: 'Riesige Nachfrage; unfallfreie Vor-OPF-Modelle sind extrem begehrt.', ru: 'Ажиотажный спрос; чистые до-OPF машины улетают за дни.' },
          sweetSpot: { en: '2017–06/2018 non-OPF M140i RWD with Adaptive M & HK audio (€29,500–€34,000).', de: '2017–06/2018 Vor-OPF M140i RWD mit Adaptiv-M & Harman Kardon (29.500–34.000 €).', ru: '2017–06/2018 без OPF, RWD с Adaptiv-M и Harman Kardon (€29 500–34 000).' },
          outlook3to5yr: { en: 'Blue-chip collector floor (~€27,000–€32,000+) with potential appreciation.', de: 'Sehr hoher Sammler-Restwert (ca. 27.000–32.000 €+) mit Potenzial nach oben.', ru: 'Коллекционный уровень (€27 000–32 000+) с потенциалом роста.' }
        },
        watchoutExtra: {
          en: ['Demand documented German/EU history — avoid salvaged US-spec imports.', 'Confirm whether Adaptive M suspension and M Performance LSD are equipped.'],
          de: ['Nachweisbare EU-Historie verlangen — Finger weg von Unfall-US-Importen.', 'Auf adaptives M-Fahrwerk und M-Performance-Sperre achten.'],
          ru: ['Требуйте чистую историю ЕС — избегайте битых импортов из США.', 'Проверьте наличие адаптивной подвески M и блокировки LSD.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: 'Mid-Cycle Facelift Upgrades (LCI · 2015 / LCI2 · 2017)', de: 'Facelift-Upgrades (LCI · 2015 / LCI2 · 2017)', ru: 'Обновления рестайлинга (LCI · 2015 / LCI2 · 2017)' },
      faceliftKicker: { en: 'LCI / Shadow Edition', de: 'LCI / Shadow Edition', ru: 'LCI / Shadow Edition' },
      trims: [
        {
          id: 'm-sport-base',
          tierClass: 'tier-6',
          tier: { en: 'Standard', de: 'Basis', ru: 'Стандарт' },
          name: 'M Sport Base',
          delta: { en: 'Baseline', de: 'Basispreis', ru: 'Базовая цена' },
          isSweetSpot: false,
          summary: {
            en: 'Includes full M aero kit, 4-piston M Sport brakes, Alcantara seats, and 18-inch 436M wheels.',
            de: 'Bereits ab Werk mit M-Aeropaket, 4-Kolben-M-Bremse, Alcantara-Sitzen und 18-Zoll-436M-Rädern.',
            ru: 'С завода аэропакет M, 4-поршневые тормоза, кресла алькантара и диски 18" 436M.'
          },
          highlights: {
            en: ['M Performance aero bumpers & dual exhaust', '18-inch Style 436M Orbit Grey wheels', 'Blue 4-piston M Sport brakes'],
            de: ['M-Performance-Aeropaket & Doppelrohr', '18-Zoll-Felgen Styling 436M Orbitgrau', 'Blaue 4-Kolben-M-Sportbremse'],
            ru: ['Аэропакет M Performance и двойной выхлоп', 'Диски 18" Style 436M', 'Синие 4-поршневые тормоза M Sport']
          }
        },
        {
          id: 'm-sport-track',
          tierClass: 'tier-8',
          tier: { en: 'Enthusiast Pick', de: 'Empfehlung', ru: 'Выбор' },
          name: 'M Sport + Adaptive & LSD',
          delta: { en: '+€2,200–€3,800', de: '+2.200–3.800 €', ru: '+€2 200–3 800' },
          isSweetSpot: true,
          summary: {
            en: 'The ideal driving spec: adds Adaptive M dampers, Harman Kardon audio, and the M Performance LSD.',
            de: 'Die perfekte Fahrer-Kombination: Adaptives M-Fahrwerk, Harman Kardon und M-Performance-Sperre.',
            ru: 'Идеальный конфиг: адаптивная подвеска M, аудио Harman Kardon и блокировка LSD.'
          },
          highlights: {
            en: ['Adaptive M Suspension (Comfort/Sport+)', 'Harman Kardon sound & Nav Professional', 'Optional M Performance mechanical LSD'],
            de: ['Adaptives M-Fahrwerk (Comfort/Sport+)', 'Harman Kardon & Navi Professional', 'Optionale M-Performance-Differenzialsperre'],
            ru: ['Адаптивная подвеска M', 'Аудио Harman Kardon и Navi Prof.', 'Опциональная блокировка M Performance']
          }
        },
        {
          id: 'shadow-edition',
          tierClass: 'tier-10',
          tier: { en: 'Collector', de: 'Sammler', ru: 'Коллекция' },
          name: 'M140i Shadow Edition',
          delta: { en: '+€3,200–€5,000', de: '+3.200–5.000 €', ru: '+€3 200–5 000' },
          isSweetSpot: false,
          summary: {
            en: 'Late LCI2 special with darkened LED lights, black kidney grilles, and the refreshed digital dash.',
            de: 'Spätes LCI2-Sondermodell mit abgedunkelten LED-Leuchten, schwarzer Niere und neuem Cockpit.',
            ru: 'Поздняя спецверсия LCI2 с затемнённой оптикой, чёрной решёткой и новой приборкой.'
          },
          highlights: {
            en: ['Smoked LED headlights & taillights', 'Gloss-black kidney grille & black chrome tips', 'Black panel digital instrument cluster'],
            de: ['Abgedunkelte LED-Scheinwerfer & Rückleuchten', 'Schwarze Niere & Schwarzchrom-Endrohre', 'Black-Panel-Kombiinstrument (LCI2)'],
            ru: ['Затемнённая оптика LED', 'Чёрная решётка и чёрный хром выхлопа', 'Цифровая приборка Black Panel']
          }
        }
      ],
      matrix: [
        { feature: { en: 'M Aerodynamics & 436M Wheels', de: 'M-Aeropaket & 436M-Räder', ru: 'Аэропакет M и диски 436M' }, vals: ['std', 'std', 'std'] },
        { feature: { en: '4-Piston M Sport Brakes', de: '4-Kolben-M-Sportbremse', ru: '4-поршн. тормоза M Sport' }, vals: ['std', 'std', 'std'] },
        { feature: { en: 'Adaptive M Suspension', de: 'Adaptives M-Fahrwerk', ru: 'Адаптивная подвеска M' }, vals: ['opt', 'std', 'opt'] },
        { feature: { en: 'Harman Kardon Audio', de: 'Harman Kardon Surround', ru: 'Аудио Harman Kardon' }, vals: ['opt', 'std', 'opt'] },
        { feature: { en: 'M Performance Mechanical LSD', de: 'M-Performance-Sperrdiff.', ru: 'Блокировка M Performance' }, vals: ['opt', 'std', 'opt'] },
        { feature: { en: 'Smoked LED Shadow Lights', de: 'Abgedunkelte LED-Leuchten', ru: 'Затемнённая оптика LED' }, vals: ['no', 'no', 'std'] },
        { feature: { en: 'Optional xDrive AWD', de: 'Optionaler xDrive-Allrad', ru: 'Опциональный xDrive' }, vals: ['opt', 'opt', 'opt'] }
      ],
      interiorNotes: {
        en: [
          'Factory Alcantara/cloth sport seats grip better in corners than Dakota leather; the thick M leather wheel and low hip point feel properly special.',
          'Harman Kardon surround audio and Navigation Professional are the most sought-after cabin options on the used market.'
        ],
        de: [
          'Die serienmäßigen Alcantara-Sportsitze bieten in Kurven mehr Seitenhalt als Dakota-Leder; das dicke M-Lenkrad und die tiefe Sitzposition sind klasse.',
          'Harman Kardon und Navigation Professional zählen gebraucht zu den gefragtesten Innenraum-Extras.'
        ],
        ru: [
          'Штатные кресла из алькантары лучше держат в поворотах, чем кожа Dakota; посадка и руль M дарят отличное чувство машины.',
          'Аудиосистема Harman Kardon и Navigation Professional — самые востребованные опции на вторичке.'
        ]
      },
      cabinByPowertrain: {
        default: {
          en: 'LCI2 (07/2017+) introduces the crisp Black Panel gauge cluster, updated NBT Evo touchscreen iDrive, and optional Apple CarPlay.',
          de: 'Ab dem zweiten Update (LCI2 ab 07/2017) gibt es den edlen Black-Panel-Tacho, NBT-Evo-Touchscreen und optionales Apple CarPlay.',
          ru: 'После LCI2 (с 07/2017) появились панель Black Panel, сенсорный экран NBT Evo и опциональный Apple CarPlay.'
        }
      },
      faceliftUpgrades: {
        en: [
          'LCI (03/2015): Redesigned LED front & rear lights, upgraded cabin trim, and N55 EWG bumped to 326 HP.',
          'M140i (07/2016): Replaced N55 with closed-deck B58 inline-six (340 HP / 500 Nm) and stronger ZF 8HP50.',
          'LCI2 (07/2017): Added Black Panel instrument cluster, NBT Evo touchscreen, and Shadow Edition package.'
        ],
        de: [
          'LCI (03/2015): Neue LED-Front und L-Rückleuchten, feinerer Innenraum und N55 EWG mit 326 PS.',
          'M140i (07/2016): Wechsel auf den legendären B58-Closed-Deck-Block (340 PS / 500 Nm) & ZF 8HP50.',
          'LCI2 (07/2017): Black-Panel-Tacho, NBT-Evo-Touchscreen und begehrte Shadow Edition.'
        ],
        ru: [
          'LCI (03/2015): Новая LED-оптика спереди и сзади, улучшенный салон и N55 EWG на 326 л.с.',
          'M140i (07/2016): Переход на закрытый блок B58 (340 л.с. / 500 Н·м) и усиленный ZF 8HP50.',
          'LCI2 (07/2017): Приборка Black Panel, тачскрин NBT Evo и спецверсия Shadow Edition.'
        ]
      }
    }
  }
});
