// AutoDuel Enthusiast Vehicle Template — copy to data/enthusiast-cars/<brand>-<model>-<chassis>.js
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: '<brand>-<model>-<chassis>',
    number: '00',
    carType: 'hot-hatch', // 'hot-hatch' | 'roadster' | 'coupe' | 'sports-sedan'
    gridOrder: 0,
    gridLabel: '<Make Model>',
    yearMake: '2016-2020 BRAND',
    shortTitle: 'MODEL (CHASSIS)',
    fullName: '2016-2020 Brand Model (Chassis)',
    rarityClass: 'rarity-epic',
    drivetrain: 'FWD', // 'FWD' | 'RWD' | 'AWD'
    image: 'assets/<brand>-<model>-<chassis>.webp',
    defaultEngineId: '<engine-id>',
    productionSite: {
      country: 'DE',
      en: 'Germany (City)',
      de: 'Deutschland (Stadt)',
      ru: 'Германия (Город)'
    },
    sharedSpecs: {
      engineName: '2.0L Turbo (CODE)',
      forcedInduction: '@turboPetrol',
      injection: '@injDirect',
      clutchDmf: '@clutchDmf',
      driveline: 'FWD · Helical LSD',
      timingDrive: '@chain',
      realWorldFuel: '9.2–9.8 L/100km',
      kerbWeight: '1,350 kg',
      powerToWeight: '4.50 kg/HP',
      sprint0100: '5.7 s',
      quarterMile: '13.9 s @ 170 km/h',
      sprint100200: '13.5 s',
      topSpeed: '260 km/h',
      peakTorque: '400 Nm',
      redlineRpm: '7,000 rpm · Turbo',
      gearbox: '6-Speed Manual',
      shiftFeel: { en: 'Crisp Short-Throw Gate', de: 'Präzise Schaltgasse', ru: 'Чёткая короткоходная кулиса' },
      exhaustNote: { en: 'Sport Valved Exhaust', de: 'Klappen-Abgasanlage', ru: 'Спортивный выхлоп с заслонками' },
      chassisFeel: { en: 'Track-Focused Balance', de: 'Präzise Kurvenbalance', ru: 'Собранное трековое шасси' },
      steeringRack: { en: 'Quick Direct Rack', de: 'Direkte Lenkübersetzung', ru: 'Острая прямая рейка' },
      braking1000: '~33.5 m',
      brakeSetup: { en: '350 mm 4-Piston Brembo', de: '350 mm 4-Kolben Brembo', ru: '350 мм 4-поршневые Brembo' },
      tractionDiff: { en: 'Mechanical Helical LSD', de: 'Mechanische Differenzialsperre', ru: 'Механическая блокировка LSD' },
      trackCooling: { en: 'Aux Oil & Brake Ducts', de: 'Ölkühler & Bremsenkühlung', ru: 'Доп. охлаждение масла и тормозов' },
      driverAidsOff: { en: 'Full ESC Off Available', de: 'ESP komplett abschaltbar', ru: 'Полное отключение ESC' },
      cabinMaterials: { en: 'Sport Bucket Seats', de: 'Sport-Schalensitze', ru: 'Спортивные ковши' },
      bespokeHardware: { en: 'Widened Track & Aero', de: 'Breite Spur & Aero-Paket', ru: 'Расширенная колея и аэродинамика' },
      stage1Gain: '355 HP · 470 Nm',
      maxStageHp: '500+ HP (Stage 4)',
      internalsLimit: '~550 Nm Stock Block',
      aftermarketSupport: { en: 'Extensive Global Ecosystem', de: 'Sehr breites Teileangebot', ru: 'Огромный рынок тюнинга' },
      knownWeakPoints: { en: 'Heat soak under extended laps', de: 'Hitzeentwicklung bei langen Stints', ru: 'Нагрев при длинных сессиях' },
      trackConsumables: { en: '19" UHP Tyres · 2-Piece Pads', de: '19"-Sportreifen · Sportbeläge', ru: 'Шины 19" UHP · Спортивные колодки' },
      partsCostTier: { en: 'Moderate Enthusiast Tier', de: 'Moderates Sport-Kostenniveau', ru: 'Умеренный спорт-уровень' },
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demNiche',
      rideTuning: { en: 'Firm Adaptive Dampers', de: 'Straffe adaptive Dämpfer', ru: 'Жёсткие адаптивные амортизаторы' },
      bootVolume: '420 L / 1,200 L'
    },
    engines: [
      {
        id: '<engine-id>',
        isDefault: true,
        fuelType: 'petrol',
        hp: 300,
        fullName: '2018 Brand Model 2.0T',
        engineBadge: '2.0L Turbo • 300 HP',
        engineSubLabel: {
          en: '2.0T Direct Injection • 6-MT • 400 Nm',
          de: '2.0T Direkteinspritzer • 6-Gang-Schaltgetriebe • 400 Nm',
          ru: '2.0T Прямой впрыск • 6-ст. МКПП • 400 Н·м'
        },
        originalMsrp: { en: '€38,000', de: '38.000 €', ru: '€38,000' },
        estUsedPrice: '€24,500',
        rarityLabel: { en: 'Collector Favorite', de: 'Enthusiasten-Liebling', ru: 'Выбор энтузиастов' },
        perkLabel: { en: 'Mechanical LSD · High-Revving Turbo', de: 'Mechanische Sperre · Drehfreudiger Turbo', ru: 'Блокировка LSD · Крутильный турбо' },
        remarkablePositives: {
          en: [
            'Sharp turn-in and communicative steering feedback',
            'Strong Stage 1–3 tuning headroom on stock internals',
            'Mechanical limited-slip differential puts power down cleanly',
            'Supportive sport bucket seats with everyday ergonomics',
            'Strong aftermarket parts supply and community support'
          ],
          de: [
            'Präzises Einlenken und direkte Lenkungsrückmeldung',
            'Starkes Stage-1–3-Potenzial mit Serien-Innereien',
            'Mechanische Differenzialsperre für maximale Traktion',
            'Haltstarke Sportschalensitze mit guter Alltagsergonomie',
            'Großes Teileangebot und starke Tuning-Community'
          ],
          ru: [
            'Острый вход в поворот и информативный руль',
            'Большой запас под Stage 1–3 на стоковом железе',
            'Механическая блокировка уверенно реализует тягу',
            'Цепкие спортивные кресла с удобной посадкой',
            'Огромный выбор тюнинга и запчастей на рынке'
          ]
        },
        notableNegatives: {
          en: [
            'Firm suspension compromises comfort on broken city roads',
            'High front tyre and brake pad wear on track days',
            'Oil and coolant temps climb fast under sustained lapping',
            'Tighter rear boot practicality than standard hatchback',
            'Steeper insurance, fuel, and consumable running costs'
          ],
          de: [
            'Straffes Sportfahrwerk mindert Komfort auf schlechten Straßen',
            'Hoher Reifen- und Bremsbelagverschleiß auf der Rennstrecke',
            'Öl- und Wassertemperatur steigen bei Trackdays schnell an',
            'Eingeschränkte Alltagsnutzung durch straffe Auslegung',
            'Höhere Kosten für Versicherung, Kraftstoff und Verschleiß'
          ],
          ru: [
            'Жёсткая подвеска снижает комфорт на разбитом асфальте',
            'Быстрый износ передних шин и колодок на трек-днях',
            'Температуры масла и антифриза растут под нагрузкой',
            'Меньше практичности, чем у обычного хэтчбека',
            'Повышенные траты на страховку, топливо и расходники'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 300,
            nm: 400,
            sprint0100: '5.7 s',
            sprint100200: '13.5 s',
            quarterMile: '13.9 s @ 170 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory ECU calibration & OEM hardware', de: 'Serien-Software & Werks-Hardware', ru: 'Заводская прошивка и железо' },
            notes: { en: 'Factory warranty baseline.', de: 'Werkszustand als Referenz.', ru: 'Заводской эталон.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 355,
            nm: 470,
            sprint0100: '5.3 s',
            sprint100200: '11.4 s',
            quarterMile: '13.3 s @ 180 km/h',
            estCost: '€650–€950',
            riskTier: 'safe',
            mods: { en: 'ECU software remap (98+ RON fuel)', de: 'ECU-Softwareoptimierung (98+ Oktan)', ru: 'Прошивка ЭБУ (АИ-98/100)' },
            notes: { en: 'Best Euro-per-HP gain on stock hardware.', de: 'Bestes Preis-Leistungs-Plus ohne Hardware-Umbau.', ru: 'Оптимальная прибавка без замены железа.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 8.0, badges: { en: ['5.7s 0–100', '13.9s 1/4 Mile'], de: ['5,7s 0–100', '13,9s 1/4 Meile'], ru: ['5.7с 0–100', '13.9с квотер'] } },
          throttlePowerband: { score: 7.8, badges: { en: ['Strong Mid-Range'], de: ['Kräftige Mitte'], ru: ['Мощная середина'] } },
          gearboxEngagement: { score: 8.6, badges: { en: ['Crisp 6-MT'], de: ['Präzise 6-MT'], ru: ['Чёткая 6-МКПП'] } },
          exhaustSoundCharacter: { score: 7.2, badges: { en: ['Sport Exhaust'], de: ['Sportauspuff'], ru: ['Спорт-выхлоп'] } },
          corneringBalanceGrip: { score: 8.5, badges: { en: ['High Apex Grip'], de: ['Hoher Kurvengrip'], ru: ['Высокий зацеп'] } },
          steeringFeedback: { score: 8.2, badges: { en: ['Direct Rack'], de: ['Direkte Lenkung'], ru: ['Информативный руль'] } },
          brakingTrackFade: { score: 8.3, badges: { en: ['350mm Brembo'], de: ['350mm Brembo'], ru: ['350мм Brembo'] } },
          trackHardwareCooling: { score: 8.0, badges: { en: ['Helical LSD'], de: ['Sperrdifferenzial'], ru: ['Блокировка LSD'] } },
          rawnessAnalogFeel: { score: 7.9, badges: { en: ['Connected Feel'], de: ['Direktes Gefühl'], ru: ['Живая обратная связь'] } },
          drivingPositionCockpit: { score: 8.4, badges: { en: ['Deep Buckets'], de: ['Schalensitze'], ru: ['Спорт-ковши'] } },
          presenceSpecialness: { score: 8.0, badges: { en: ['Widebody Stance'], de: ['Breite Optik'], ru: ['Широкий обвес'] } },
          powerGainsPotential: { score: 8.2, badges: { en: ['+55 HP Stage 1'], de: ['+55 PS Stage 1'], ru: ['+55 л.с. Stage 1'] } },
          internalsHeadroom: { score: 7.8, badges: { en: ['Strong Block'], de: ['Robuster Block'], ru: ['Крепкий блок'] } },
          aftermarketEcosystem: { score: 8.0, badges: { en: ['Wide Support'], de: ['Großer Markt'], ru: ['Много тюнинга'] } },
          enthusiastReliability: {
            score: 8.1,
            badges: { en: ['Solid Under Load'], de: ['Standfest'], ru: ['Выносливый'] },
            dossier: {
              en: {
                headline: 'Proven performance powertrain with strong thermal headroom',
                strengths: ['Robust internals for spirited driving'],
                watchouts: ['Keep up with shortened oil intervals'],
                beforeYouBuy: ['Check service history and cold start', 'Inspect clutch bite and synchros', 'Check for prior remap traces'],
                trackAndTuningNotes: ['Upgrade brake fluid to DOT 4 Racing before circuit days']
              },
              de: {
                headline: 'Standfester Sportantrieb mit guten Reserven',
                strengths: ['Robuste Basis für sportliche Nutzung'],
                watchouts: ['Kurze Ölwechsel-Intervalle einhalten'],
                beforeYouBuy: ['Servicehistorie und Kaltstart prüfen', 'Kupplung und Synchronringe testen', 'Auf frühere Software-Eingriffe achten'],
                trackAndTuningNotes: ['Vor dem ersten Einsatz auf der Rennstrecke Bremsflüssigkeit auf DOT 4 Racing wechseln']
              },
              ru: {
                headline: 'Выносливый спортивный агрегат с хорошим запасом',
                strengths: ['Крепкая поршневая для активной езды'],
                watchouts: ['Сокращённые интервалы замены масла'],
                beforeYouBuy: ['Проверить историю ТО и холодный пуск', 'Оценить сцепление и синхронизаторы', 'Проверить наличие следов прошивок'],
                trackAndTuningNotes: ['Перед выездом на трек залить высокотемпературную тормозную жидкость DOT 4 Racing']
              }
            }
          },
          consumablesPartsCost: {
            score: 7.2,
            badges: { en: ['19" UHP Tyres'], de: ['19"-Sportreifen'], ru: ['Шины 19" UHP'] },
            repairGuide: {
              routine: [{ action: { en: 'High-temp brake fluid & pads', de: 'Sport-Bremsflüssigkeit & Beläge', ru: 'Спорт-жидкость и колодки' }, when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' }, cost: '€250–€450' }],
              critical: []
            }
          },
          collectorResaleValue: { score: 8.3, badges: { en: ['Strong Demand'], de: ['Hohe Nachfrage'], ru: ['Высокий спрос'] } },
          weekendDailyUsability: { score: 7.6, badges: { en: ['Practical Hatch'], de: ['Alltagstauglich'], ru: ['Удобный хэтч'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  paints: [
    { name: 'Championship White', code: 'NH-0', hex: '#f4f3ee', glow: 'rgba(255, 255, 255, 0.2)', isDefault: true }
  ],
  inDepth: {
    defaultEngineId: '<engine-id>',
    defaultGroupKey: 'main',
    groups: {
      main: {
        verdict: { en: 'Enthusiast verdict.', de: 'Enthusiasten-Fazit.', ru: 'Вердикт для энтузиастов.' },
        stats: [{ source: 'Club / Owner Data', value: 'Solid', note: 'Reliable when maintained.', tone: 'great' }],
        extendedChecks: { en: ['Check alignment & tyres'], de: ['Spur & Reifen prüfen'], ru: ['Проверить сход-развал и шины'] }
      }
    },
    engineCosts: {
      '<engine-id>': { group: 'main', avgFuelL100: 9.2, fuelPrice: 1.85, tax: 220, ins: 900, service: 550 }
    },
    trimsData: { trims: [], matrix: [] },
    marketData: {
      supplyDemand: { en: 'Steady enthusiast demand.', de: 'Stabile Nachfrage.', ru: 'Стабильный спрос.' },
      sweetSpot: { en: 'Unmodified examples with full history.', de: 'Unverbastelte Exemplare mit Historie.', ru: 'Стоковые экземпляры с историей.' },
      outlook3to5yr: { en: 'Strong value floor.', de: 'Stabiler Restwert.', ru: 'Высокая остаточная цена.' }
    }
  }
});
