// AutoDuel Vehicle File — Abarth 595 (312) 2012–2024
registerAutoDuelVehicle({
  roster: {
    id: 'abarth-595-312',
    number: '56',
    carType: 'hot-hatch',
    gridOrder: 56,
    gridLabel: 'Abarth 595 (312)',
    yearMake: '2012-2024 ABARTH',
    shortTitle: '595 (312)',
    fullName: '2012-2024 Abarth 595 (312)',
    rarityClass: 'rarity-epic',
    rarityLabel: { en: 'POCKET ROCKET', de: 'TASCHENRAKETE', ru: 'КАРМАННАЯ РАКЕТА' },
    drivetrain: 'FWD',
    image: 'assets/abarth-595-312.webp',
    defaultEngineId: '1.4-tjet-180',
    productionSite: {
      country: 'PL',
      en: 'Poland (Tychy)',
      de: 'Polen (Tychy)',
      ru: 'Польша (Тыхы)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspSport',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: { en: 'Stiff Koni FSD Sport Ride', de: 'Straffes Koni-FSD-Sportfahrwerk', ru: 'Жёсткая спортподвеска Koni FSD' },
      highwayNoise: { en: '~74 dB · Loud Record Monza', de: '~74 dB · Kernige Record Monza', ru: '~74 дБ · Громкий выхлоп Monza' },
      cabinMaterials: { en: 'Sport Cockpit · Sabelt / Alcantara', de: 'Sport-Cockpit · Sabelt / Alcantara', ru: 'Спорт-кокпит · Sabelt / алькантара' },
      controls: '@physButtons',
      turningCircle: '9.8 m',
      visibility: { en: 'Upright Front · Thick Rear Pillars', de: 'Gute Frontsicht · Breite C-Säule', ru: 'Хороший обзор вперёд · Широкие стойки' },
      euroNcap: '★★★★★ (2007 base) · ★★★ (2017)',
      safetyTech: { en: '✓ ESP · ✓ 7 Airbags · ✕ AEB', de: '✓ ESP · ✓ 7 Airbags · ✕ Notbrems', ru: '✓ ESP · ✓ 7 подушек · ✕ AEB' },
      rearRoom: { en: 'Tight Adult Legroom (2+2)', de: 'Knapper Fond (2+2-Sitzer)', ru: 'Тесный задний ряд (2+2)' },
      isofixEntry: { en: '✓ 2× ISOFIX · 3-Door Access', de: '✓ 2× ISOFIX · 3-Türer-Einstieg', ru: '✓ 2× ISOFIX · 3-дверный доступ' },
      bootVolume: '185 L / 550 L',
      seatUtility: { en: '50/50 Split-Fold Rear Bench', de: '50/50 umklappbare Rückbank', ru: 'Спинка складывается 50/50' },
      payloadRoof: '375 kg · 0 kg Roof',
      driveline: 'FWD · Open / TTC Diff',
      chassisFeel: { en: 'Raw, darty Pocket-Rocket', de: 'Direkt & giftig im Kurvenmix', ru: 'Острый и азартный характер' },
      tractionDiff: { en: 'FWD · TTC Electronic Diff', de: 'FWD · TTC-Sperre (elektr.)', ru: 'FWD · Электронная имитация TTC' },
      braking1000: '~34.5 m',
      brakeSetup: '@discs4',
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Fiat C510 5-Speed Reinforced Manual', de: 'Fiat C510 5-Gang-Schaltgetriebe (verstärkt)', ru: 'Усиленная 5-ст. МКПП Fiat C510' } },
            { k: 'gearsStages', v: { en: '5 Forward + Reverse', de: '5 Vorwärtsgänge + Rückwärtsgang', ru: '5 передач вперёд + задняя' } },
            { k: 'fluidService', v: { en: 'Tutela 75W-85 (~2.0 L · ~60,000 km)', de: 'Tutela 75W-85 (~2,0 L · ~60.000 km)', ru: 'Tutela 75W-85 (~2.0 л · ~60 000 км)' } }
          ],
          note: { en: 'Tough C510 casing handles tuned turbo torque well; 5th gear spins high on the autobahn.', de: 'Sehr robustes C510-Getriebe; auf der Autobahn fehlt aber oft ein sechster Gang.', ru: 'Крепкая коробка C510 держит большой момент, но на трассе не хватает 6-й передачи.' }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspSportHotHatch' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'Koni FSD / Lowered Sport Springs + Short Base', de: 'Koni-FSD-Dämpfer / Tieferlegung + kurzer Radstand', ru: 'Амортизаторы Koni FSD / занижение + короткая база' } }],
          note: { en: 'Sharp on smooth B-roads, but decidedly firm and bouncy over broken urban tarmac.', de: 'Giftig auf guten Landstraßen, in der Stadt auf Kopfsteinpflaster aber sehr hart.', ru: 'Собран на хорошем асфальте, но очень жёсткий на городских ямах и стыках.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~74 dB(A) at 130 km/h', de: '~74 dB(A) bei 130 km/h', ru: '~74 дБ(А) при 130 км/ч' } }],
          note: { en: 'High 5th-gear rpm and loud exhaust drone make long autobahn trips tiring.', de: 'Hohe Drehzahl im 5. Gang und kerniger Auspuffklang ermüden auf langen Autobahnetappen.', ru: 'Высокие обороты на 5-й передаче и громкий выхлоп утомляют в дальних поездках.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Boost Gauge · Flat-Bottom Wheel · Sport Seats', de: 'Ladedruckanzeige · Sportlenkrad · Schalensitze', ru: 'Датчик наддува · Спорт-руль · Ковши' } }],
          note: { en: 'High seating position for a hot hatch, yet packed with unmistakable Italian theatre.', de: 'Relativ hohe Sitzposition für einen Hot-Hatch, aber voller italienischem Rennsport-Flair.', ru: 'Посадка высоковата для хот-хэтча, но атмосфера настоящего маленького спорткара.' }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: { specs: [{ k: 'turningDiam', v: '9.8 m' }, { k: 'bodyDimensions', v: '3,660 × 1,627 mm' }], note: { en: 'Still ultra-compact for tight city parking; slightly wider turning circle than standard 500 due to wider tyres.', de: 'Immer noch extrem handlich in der Stadt; etwas größerer Wendekreis durch breitere Räder.', ru: 'Очень компактный в городе; разворот чуть больше обычного 500 из-за широких колёс.' } },
        visibility: { specs: [{ k: 'sightlines', v: { en: 'Clear Upright Front · Thick C-Pillars', de: 'Gute Sicht vorn · Breite C-Säulen', ru: 'Хороший обзор вперёд · Широкие стойки' } }], note: { en: 'Rear parking sensors are very helpful in tight garages.', de: 'Parksensoren hinten sind in engen Parkhäusern Gold wert.', ru: 'Задние парктроники очень выручают на тесных парковках.' } }
      },
      safetyProtection: {
        euroNcap: { specs: [{ k: 'ncapOverall', v: '★★★★★ (2007 base) · ★★★ (2017)' }, { k: 'airbagsCount', v: { en: '7 Airbags (incl. Driver Knee)', de: '7 Airbags (inkl. Knieairbag)', ru: '7 подушек (вкл. коленную)' } }], note: { en: 'Solid passive shell for its size, but lacks modern AEB and active lane assist.', de: 'Solide Sicherheitszelle, aber ohne moderne Notbrems- oder Spurhalte-Assistenten.', ru: 'Крепкий кузов для своего класса, но без современных активных систем безопасности.' } },
        safetyTech: { specs: [{ k: 'activeAssists', v: { en: '✓ ESP · ✓ 7 Airbags · ✕ AEB', de: '✓ ESP · ✓ 7 Airbags · ✕ Notbrems', ru: '✓ ESP · ✓ 7 подушек · ✕ AEB' } }], note: { en: 'Strong Brembo brakes and crisp chassis stability inspire confidence on wet roads.', de: 'Starke Bremsen und direkte Abstimmung vermitteln viel Sicherheitsgefühl.', ru: 'Мощные тормоза и собранное шасси дают хороший контроль.' } }
      },
      passengerSpaceErgonomics: {
        rearRoom: { specs: [{ k: 'wheelbase', v: '2,300 mm' }], note: { en: 'Strictly a 2+2 hot hatch; optional Sabelt buckets eat even more rear knee room.', de: 'Reiner 2+2-Sitzer; optionale Sabelt-Schalen verringern die Kniefreiheit hinten weiter.', ru: 'Строго 2+2; опциональные ковши Sabelt дополнительно крадут место сзади.' } },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · 3-Door Tilt Entry', de: '✓ 2× ISOFIX · 3-Türer-Einstieg', ru: '✓ 2× ISOFIX · Откидные спинки' } }], note: { en: 'Same 3-door access as the standard Fiat 500 — best for couples or solo drivers.', de: 'Gleicher 3-Türer-Einstieg wie im Fiat 500 — ideal für Singles oder Paare.', ru: 'Тот же 3-дверный доступ, что у Fiat 500 — идеально для одного или пары.' } }
      },
      interiorBootSpace: {
        bootVolume: { specs: [{ k: 'bootUpDown', v: '185 L / 550 L' }], note: { en: 'Matches the standard 500: enough for weekend bags or a helmet, not family gear.', de: 'Identisch zum Fiat 500: Platz für Wochenendgepäck, aber nicht für Familienurlaube.', ru: 'Как у обычного 500: хватит на сумки выходного дня или шлем, но не больше.' } },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: '50/50 Split-Fold Rear Bench', de: '50/50 umklappbare Rückbank', ru: 'Складывание спинки 50/50' } }], note: { en: 'Rear backrest folds down flat enough for track-day wheels (Biposto deletes rear seats).', de: 'Rückbank umlegbar für Werkzeug oder Reifen (Biposto ohne Rückbank).', ru: 'Спинка складывается для колёс на трек-день (в Biposto заднего ряда нет).' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '375 kg' }, { k: 'roofLoad', v: '0 kg (Not Approved)' }], note: { en: 'No factory roof-rack or towing homologation — pure fun machine.', de: 'Keine Dachlast- oder Anhängelast-Freigabe ab Werk — reine Spaßmaschine.', ru: 'Нет допуска на багажник крыши и прицеп — чистая машина для драйва.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '1,110 kg' }], note: { en: 'Featherweight kerb weight makes direction changes instant and thrilling.', de: 'Geringes Leergewicht sorgt für blitzschnelle Richtungswechsel und puren Spaß.', ru: 'Малый вес делает перекладки мгновенными и очень азартными.' } },
        tractionDiff: '@tractionFwdOpen'
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: '@brakeSetupPerf' },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        abarth595Emotion: {
          en: 'You crave loud character and instant grins: Record Monza exhaust and punchy 1.4 T-Jet feel alive at any speed.',
          de: 'Du suchst maximale Emotionen: Record-Monza-Klang und bissiger 1.4 T-Jet begeistern auf jedem Meter.',
          ru: 'Ты ищешь максимум эмоций: выхлоп Record Monza и бодрый 1.4 T-Jet дарят улыбку на любой скорости.'
        },
        abarth595Collector: {
          en: 'You want rock-solid enthusiast resale: Clean, unmolested Abarth 595s hold their price remarkably well.',
          de: 'Du willst starken Sammler-Werterhalt: Gepflegte, unverbastelte Abarth 595 bleiben extrem preisstabil.',
          ru: 'Ты ценишь коллекционную ликвидность: ухоженные стоковые Abarth 595 отлично держат цену.'
        },
        abarth595TJetTough: {
          en: 'You love proven turbo durability: Cast-iron 1.4 T-Jet block and port injection avoid fragile direct-injection carbon.',
          de: 'Du schätzt robuste Turbo-Technik: Grauguss-Block und Saugrohreinspritzung sind extrem standfest.',
          ru: 'Ты любишь крепкое железо: чугунный блок 1.4 T-Jet и распределённый впрыск крайне живучи.'
        },
        abarth595TinySpace: {
          en: 'You need everyday family practicality: Tiny 185 L boot, tight rear bench, and zero towing rule out hauling.',
          de: 'Du brauchst Familientauglichkeit: 185 L Kofferraum, enger Fond und 0 kg Zuglast sind kompromisslos.',
          ru: 'Тебе нужна семейная практичность: багажник 185 л, тесный второй ряд и отсутствие прицепа ограничивают.'
        },
        abarth595HarshRide: {
          en: 'You prioritize quiet highway cruising: Firm Koni suspension, high 5th-gear revs, and exhaust drone tire you out.',
          de: 'Du willst ruhigen Autobahn-Komfort: Hartes Fahrwerk, hohe Drehzahl im 5. Gang und Dröhnen ermüden.',
          ru: 'Ты ценишь тишину на трассе: жёсткая подвеска, короткая 5-я передача и гул выхлопа утомляют.'
        },
        abarth595MtaSkip: {
          en: 'You want a sharp dual-clutch automatic: The robotized MTA single-clutch feels hesitant vs a crisp C510 manual.',
          de: 'Du erwartest ein schnelles DKG: Die robotisierte MTA-Schaltung schaltet spürbar träger als das Schaltgetriebe.',
          ru: 'Ты хочешь быстрый современный робот: однодисковая MTA уступает по азарту и скорости механике C510.'
        }
      }
    },
    buyerFitGroups: {
      'tjet-ihi': {
        summary: {
          en: 'Playful, snappy entry Abarth with fast low-end IHI turbo response and bulletproof T-Jet reliability.',
          de: 'Spritziger Einstiegs-Abarth mit spontanem IHI-Turbo und extrem robuster T-Jet-Basis.',
          ru: 'Живой и доступный Abarth с быстрым подхватом турбины IHI и надёжным блоком T-Jet.'
        },
        ideal: ['abarth595Emotion', 'abarth595TJetTough', 'abarth595Collector'],
        skip: ['abarth595TinySpace', 'abarth595HarshRide', 'globalNoTowingHotHatch']
      },
      'tjet-garrett': {
        summary: {
          en: 'The definitive Abarth 595 — bigger Garrett GT1446 turbo, booming top-end pull, and real collector status.',
          de: 'Der echte Abarth 595 — großer Garrett-GT1446-Lader, Druck bis oben raus und hoher Sammlerwert.',
          ru: 'Настоящий Abarth 595 — турбина Garrett GT1446, мощные верхи и статус будущего коллекционного авто.'
        },
        ideal: ['abarth595Emotion', 'abarth595Collector', 'abarth595TJetTough'],
        skip: ['abarth595TinySpace', 'abarth595HarshRide', 'globalHotHatchRunningCosts']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Galvanized Shell — Inspect Exhaust Valve, Door Handles & Rear Dampers',
          strengths: ['Sturdy Tychy body shell resists severe corrosion; performance hardware is widely supported.'],
          watchouts: ['Record Monza exhaust valves seize open or rattle if not greased regularly.', 'Outer door handle hinges and tailgate wiring loom wear just like the standard Fiat 500.'],
          beforeYouBuy: ['Cycle Sport mode and inspect Record Monza exhaust valve movement.', 'Check both door handles and tailgate boot-release switch.', 'Inspect front splitter and underbody for lowered curb scrapes.']
        },
        de: {
          headline: 'Verzinkte Basis — Auspuffklappe, Türgriffe & Fahrwerk prüfen',
          strengths: ['Verzinkte Karosserie ist gut geschützt; breite Szene für günstige Ersatz- und Tuningteile.'],
          watchouts: ['Die Klappe der Record-Monza-Anlage rostet ohne Pflege gerne fest oder klappert.', 'Türgriff-Scharniere und Heckklappen-Kabelbaum sind wie beim Fiat 500 bekannte Verschleißpunkte.'],
          beforeYouBuy: ['Sport-Taste testen und Record-Monza-Auspuffklappe auf Freigängigkeit prüfen.', 'Beide Türgriffe und Heckklappen-Elektrik checken.', 'Frontsplitter und Unterboden auf Aufsetzer untersuchen.']
        },
        ru: {
          headline: 'Оцинкованный кузов — проверьте заслонку выхлопа, дверные ручки и подвеску',
          strengths: ['Крепкий кузов и огромная доступность тюнинга и запчастей.', 'Спортивная подвеска и тормоза легко обслуживаются.'],
          watchouts: ['Клапан выхлопа Record Monza часто закисает или дребезжит без смазки.', 'Петли дверных ручек и жгут багажника аналогичны обычному Fiat 500.'],
          beforeYouBuy: ['Проверьте работу заслонки Record Monza.', 'Протестируйте обе дверные ручки и кнопку багажника.', 'Осмотрите переднюю губу и днище на следы ударов.']
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Simple Electronics — Watch Battery Health & Tailgate Loom',
          strengths: ['Straightforward bus layout with no air suspension or fragile active radar hardware.'],
          watchouts: ['Tailgate wiring cracks cause erratic rear wiper and lock glitches.', 'Weak 12V batteries trigger phantom ESP/ABS or MTA warnings.'],
          beforeYouBuy: ['Check dashboard for flashing mileage odometer or boost-gauge backlight defects.', 'Test Sport button steering/throttle change cleanly.']
        },
        de: {
          headline: 'Einfache Elektronik — Batterie & Heckklappen-Kabel im Blick behalten',
          strengths: ['Übersichtliches Bordnetz ohne anfälliges Luftfahrwerk oder komplexe Assistenz-Radare.'],
          watchouts: ['Gebrochene Leitungen in der Heckklappen-Tülle lösen Wischer- oder Schlossfehler aus.', 'Schwache 12V-Batterien provozieren oft falsche ESP-/ABS- oder MTA-Meldungen.'],
          beforeYouBuy: ['Tacho auf blinkende Kilometeranzeige und intakte Ladedruckanzeige prüfen.', 'Funktion der Sport-Taste testen.']
        },
        ru: {
          headline: 'Простая электрика — следите за АКБ и жгутом багажника',
          strengths: ['Простая архитектура без пневмоподвески и сложных радаров.'],
          watchouts: ['Перелом проводов в гофре багажника вызывает сбои замка и дворника.', 'Слабая 12В батарея часто даёт ложные ошибки ABS/ESP и робота MTA.'],
          beforeYouBuy: ['Проверьте, что пробег не мигает, а подсветка датчика наддува работает.', 'Убедитесь, что кнопка Sport меняет отклик руля и газа.']
        }
      }
    },
    dossierGroups: {
      'abarth-chassis': ['buildQualityRust', 'electronicsReliability']
    },

    sharedGearboxes: {
      '5-mt': {
        category: 'manual',
        label: { en: '5-Speed Manual', de: '5-Gang-Schaltgetriebe', ru: '5-ст. Механика' },
        shortLabel: { en: '5-MT', de: '5-Gang', ru: '5-МКПП' },
        subLabel: { en: 'Fiat C510 · Reinforced Manual', de: 'Fiat C510 · Verstärktes Schaltgetriebe', ru: 'Fiat C510 · Усиленная механика' },
        specOverrides: { gearbox: '@manual5', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Fiat C510 Reinforced 5-Speed Manual', de: 'Fiat C510 Verstärktes 5-Gang-Schaltgetriebe', ru: 'Усиленная 5-ст. МКПП Fiat C510' } },
                { k: 'gearsStages', v: { en: '5 Forward + Reverse', de: '5 Vorwärtsgänge + Rückwärtsgang', ru: '5 передач вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'Tutela 75W-85 (~2.0 L · ~60,000 km)', de: 'Tutela 75W-85 (~2,0 L · ~60.000 km)', ru: 'Tutela 75W-85 (~2.0 л · ~60 000 км)' } }
              ],
              note: { en: 'Strong, enthusiast-favorite manual box capable of 300+ Nm tuned torque; refresh gear oil regularly.', de: 'Sehr stabiles Schaltgetriebe, beliebt bei Tunern bis über 300 Nm; Öl regelmäßig wechseln.', ru: 'Очень крепкая механика, держащая 300+ Н·м после тюнинга; меняйте масло регулярно.' }
            }
          }
        }
      },
      '5-mta': {
        category: 'automatic',
        label: { en: '5-Speed MTA Robotized', de: '5-Gang MTA-Halbautomatik', ru: 'Робот 5-ст. MTA' },
        shortLabel: { en: 'MTA', de: 'MTA', ru: 'MTA' },
        subLabel: { en: 'C510 MTA · Paddle-Shift Automated', de: 'C510 MTA · Automatisiertes Schaltgetriebe', ru: 'C510 MTA · Однодисковый робот' },
        specOverrides: {
          gearbox: { en: '5-Speed MTA Automated Manual', de: '5-Gang MTA (Halbautomatik)', ru: '5-ст. робот MTA' },
          clutchDmf: '@clutchDmf'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'C510 MTA Hydraulic Paddle-Shift Single-Clutch', de: 'C510 MTA (Automatisiertes Schaltgetriebe mit Paddles)', ru: 'Однодисковый робот C510 MTA с лепестками' } },
                { k: 'gearsStages', v: { en: '5 Forward + Reverse (Hydraulic Actuator)', de: '5 Vorwärtsgänge + Rückwärtsgang (Hydraulik)', ru: '5 передач + задняя (гидроактуатор)' } },
                { k: 'fluidService', v: { en: 'CS Speed Hydraulic Fluid (~50,000 km)', de: 'CS-Speed-Hydrauliköl (~50.000 km)', ru: 'Жидкость CS Speed (~50 000 км)' } }
              ],
              note: { en: 'Fun steering-wheel paddles, but slower shifts and hydraulic pump/actuator wear make the manual the safer buy.', de: 'Schöne Schaltwippen, aber spürbar langsamer als DKG und mit Aktuator-Risiko.', ru: 'Удобные лепестки, но медленнее современных роботов и требует внимания к гидроактуатору.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 5.2, badges: { en: ['Paddle MTA Robot', 'Actuator Risk'], de: ['MTA mit Wippen', 'Aktuator-Risiko'], ru: ['Робот MTA', 'Риск актуатора'] } }
        },
        dossier: {
          en: {
            headline: 'Robotized MTA — Paddle Drama With Dualogic-Style Actuator Risk',
            strengths: ['Shares tough C510 internals and offers manual steering-wheel paddle shifts.'],
            watchouts: ['Hydraulic accumulator and pump age quickly on city-driven cars.', 'Slower shifts with noticeable throttle lift compared to modern DCTs.'],
            beforeYouBuy: ['Time the hydraulic pump prime on driver-door opening (<6 seconds).', 'Test both full-auto mode and rapid manual paddle shifts when hot.']
          },
          de: {
            headline: 'MTA-Halbautomatik — Schaltwippen mit teurem Aktuator-Risiko',
            strengths: ['Basiert auf dem stabilen C510-Getriebe und bietet echte Lenkrad-Schaltwippen.'],
            watchouts: ['Hydraulikpumpe und Druckspeicher verschleißen im Stadtverkehr spürbar.', 'Deutliche Zugkraftunterbrechung im Vergleich zu modernen Doppelkupplern.'],
            beforeYouBuy: ['Pumpen-Geräusch beim Öffnen der Fahrertür prüfen (max. 6 Sek.).', 'Automatik- und Wippenmodus warmgefahren auf ruckfreies Schalten testen.']
          },
          ru: {
            headline: 'Робот MTA — азартные лепестки с риском гидроактуатора',
            strengths: ['Крепкая база C510 и удобные подрулевые лепестки.'],
            watchouts: ['Насос и гидроактуатор не любят частые пробки.', 'Заметные паузы при переключениях на фоне современных роботов.'],
            beforeYouBuy: ['При открытии двери насос должен замолкать быстрее 6 секунд.', 'Проверьте работу в авто- и ручном режиме на прогретой машине.']
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '50,000 km / 3 yrs', de: '50.000 km / 3 Jahre', ru: '50 000 км / 3 года' }, action: { en: 'MTA hydraulic fluid refresh & clutch recalibration', de: 'MTA-Hydrauliköl wechseln & Kupplung anlernen', ru: 'Замена жидкости MTA и адаптация сцепления' }, cost: '€160–€260' }
          ],
          critical: [
            { when: { en: '75,000–125,000 km', de: '75.000–125.000 km', ru: '75–125 тыс. км' }, action: { en: 'MTA pressure accumulator & hydraulic pump', de: 'MTA-Druckspeicher & Hydraulikpumpe', ru: 'Гидроаккумулятор и насос робота MTA' }, cost: '€680–€1,300', risk: { en: 'Locks in neutral during driving', de: 'Schaltet in den Leerlauf und blockiert', ru: 'Уходит в нейтраль на ходу' }, damage: '€1,600–€2,500' }
          ]
        }
      },
      '5-dogring': {
        category: 'manual',
        label: { en: 'Bacci Romano Dog-Ring 5-MT', de: 'Bacci Romano Klauengetriebe', ru: 'Кулачковая 5-МКПП Bacci Romano' },
        shortLabel: { en: 'Dog-Ring', de: 'Klauen', ru: 'Кулачк.' },
        subLabel: { en: 'Bacci Romano · Mechanical LSD', de: 'Bacci Romano · Mechanische Sperre', ru: 'Bacci Romano · Механический LSD' },
        specOverrides: {
          gearbox: { en: '5-Speed Dog-Ring Manual + LSD', de: '5-Gang Klauengetriebe + Sperre', ru: '5-ст. кулачковая МКПП + LSD' },
          clutchDmf: '@clutchDmf'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Bacci Romano 5-Speed Dog-Ring + Mechanical LSD', de: 'Bacci Romano 5-Gang-Klauengetriebe + Sperre', ru: '5-ст. кулачковая Bacci Romano + LSD' } },
                { k: 'gearsStages', v: { en: '5 Forward + Reverse (Exposed H-Gate)', de: '5 Vorwärtsgänge + Rückwärts (Offene Kulisse)', ru: '5 передач + задняя (открытая кулиса)' } },
                { k: 'fluidService', v: { en: '75W-140 LSD Gear Oil (~20,000 km)', de: '75W-140 Sperrdiff-Öl (~20.000 km)', ru: 'Масло 75W-140 LSD (~20 000 км)' } }
              ],
              note: { en: 'Iconic exposed motorsport shifter with mechanical LSD — thrilling, loud, and ultra-rare collector option.', de: 'Legendäre offene Motorsport-Schaltkulisse mit mechanischer Sperre — selten, laut und extrem wertstabil.', ru: 'Культовая открытая кулиса с механическим самоблоком — громкая, редкая и дорогая опция.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.6, badges: { en: ['Bacci Dog-Ring', 'Mechanical LSD'], de: ['Bacci Klauengetriebe', 'Mech. Sperre'], ru: ['Кулачковая Bacci', 'Механ. самоблок'] } }
        }
      }
    },

    engines: [
      {
        id: '1.4-tjet-135',
        defaultGearboxId: '5-mt',
        gearboxes: [{ id: '5-mt', isDefault: true }],
        buyerFitGroup: 'tjet-ihi',
        dossierGroup: 'abarth-chassis',
        fuelType: 'petrol',
        hp: 135,
        drivetrain: 'FWD',
        engineBadge: '1.4 T-Jet • 135 HP',
        engineSubLabel: {
          en: '1.4L Turbo IHI (07/2008–05/2016) • 5-MT • 206 Nm',
          de: '1.4L Turbo IHI (07/2008–05/2016) • 5-Gang • 206 Nm',
          ru: '1.4L турбо IHI (07/2008–05/2016) • 5-МКПП • 206 Н·м'
        },
        originalMsrp: { en: '€18,500 New', de: '18.500 € Neu', ru: '€18 500 новый' },
        estUsedPrice: '€10,200',
        perkLabel: { en: 'Lowest Entry Abarth • Tough IHI T-Jet', de: 'Günstigster Abarth • Robuster T-Jet', ru: 'Самый доступный Abarth • Крепкий T-Jet' },
        remarkablePositives: {
          en: [
            'Most affordable route into genuine Abarth 1.4 T-Jet ownership',
            'Snappy 206 Nm low-end boost from compact IHI turbo',
            'Tough iron-block port-injected engine handles mileage well',
            'Reinforced C510 gearbox handles stock and tuned torque',
            'Tiny 9.8 m turning circle and rock-solid collector value'
          ],
          de: [
            'Günstigster Einstieg in die echte Abarth-1.4-T-Jet-Welt',
            'Spontaner 206-Nm-Antritt dank kleinem IHI-Turbolader',
            'Robuster Grauguss-Saugrohreinspritzer ohne Verkokungs-Drama',
            'Verstärktes C510-Getriebe hält Serie und Tuning locker aus',
            'Kompakter 9,8-m-Wendekreis und sehr starker Werterhalt'
          ],
          ru: [
            'Самый доступный вход в мир настоящего Abarth 1.4 T-Jet',
            'Мгновенный подхват 206 Н·м от компактной турбины IHI',
            'Крепкий чугунный блок с распределённым впрыском без нагара',
            'Усиленная коробка C510 отлично держит момент',
            'Разворот 9,8 м и отличная коллекционная ликвидность'
          ]
        },
        notableNegatives: {
          en: [
            'Early 2008–2016 cars show age wear on hoses and mounts',
            'Tiny 185 L boot and cramped 2+2 rear bench',
            'Firm ride and loud cabin drone without a 6th gear',
            'IHI turbo housings can develop hairline wastegate cracks',
            'Zero roof load and zero towing homologation'
          ],
          de: [
            'Ältere 2008–2016er zeigen Altersverschleiß an Schläuchen & Lagern',
            'Kleiner 185-L-Kofferraum und enger 2+2-Fond',
            'Hartes Fahrwerk und hohe Drehzahl ohne 6. Gang',
            'IHI-Turbolader neigen im Alter zu feinen Rissen am Gehäuse',
            'Keine Dachlast und keine Anhängelast zugelassen'
          ],
          ru: [
            'Ранние 2008–2016 требуют проверки патрубков и опор',
            'Багажник 185 л и тесный второй ряд 2+2',
            'Жёсткая подвеска и шум без 6-й передачи',
            'На корпусе турбины IHI иногда появляются трещины вестгейта',
            'Нет допуска на багажник крыши и прицеп'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L T-Jet IHI (312A1000)', de: '1.4L T-Jet IHI (312A1000)', ru: '1.4L T-Jet IHI (312A1000)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '0 kg',
          sprint0100: '7.9 s',
          topSpeed: '205 km/h',
          peakTorque: '206 Nm @ 3,000 rpm',
          passingPunch: { en: 'Snappy · Early IHI Spool', de: 'Bissig · Früher IHI-Ladedruck', ru: 'Резвый · Ранний спул IHI' },
          realWorldFuel: '6.8–7.6 L/100km',
          tankRange: '35 L (~490 km)',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.3,
            badges: { en: ['Iron-Block T-Jet', 'IHI RHF3-P Turbo'], de: ['Grauguss T-Jet', 'IHI RHF3-P Turbo'], ru: ['Чугунный T-Jet', 'Турбина IHI RHF3-P'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L 16V T-Jet Turbo (IHI RHF3-P)', de: '1.4L 16V T-Jet Turbo (IHI RHF3-P)', ru: '1.4L 16V T-Jet турбо (IHI RHF3-P)' } },
                  { k: 'engineCode', v: '312A1000' },
                  { k: 'displacement', v: '1,368 cc' },
                  { k: 'output', v: { en: '99 kW (135 HP)', de: '99 kW (135 PS)', ru: '99 кВт (135 л.с.)' } }
                ],
                note: { en: 'Cast-iron port-injected T-Jet block shared with higher Abarths — famously rugged and easy to service.', de: 'Robuster Grauguss-T-Jet mit Saugrohreinspritzung — sehr standfest und beliebt bei Tunern.', ru: 'Чугунный блок T-Jet с распределённым впрыском — крайне выносливый и простой в ремонте.' }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Bulletproof 1.4 T-Jet Entry Abarth — Just Keep 5-Year Belts & 10k Oil Fresh',
                strengths: ['Cast-iron block and port injection avoid modern carbon buildup and injector failures.', 'Compact IHI turbo delivers instant throttle snap on city and B-road hairpins.'],
                watchouts: ['Timing belt and water pump must be changed every 5 years / 120,000 km.', 'Inspect IHI exhaust housing for hairline cracks and diverter valve diaphragm wear.'],
                beforeYouBuy: [
                  'Verify documented timing belt & water pump replacement date (max 5 years).',
                  'Accelerate hard in 3rd gear checking for smooth boost without surge or flutter.',
                  'Check engine bay for cracked oil breather hoses or non-stock remap signs.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10,000 km synthetic oil & spark plugs', cost: '€180–€260', ifIgnored: 'Accelerated turbo bearing wear', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Timing belt kit, water pump & coolant (5 yrs)', cost: '€520–€740', ifIgnored: 'Belt snap destroys 16 valves', damageCost: '€2,400–€3,600' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Oil separator, breather hoses & gearbox oil', cost: '€260–€440', ifIgnored: 'Oil leaks or boost loss', damageCost: '€750+' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch, DMF & front control arms', cost: '€820–€1,250', ifIgnored: 'Slipping clutch under boost', damageCost: '€1,450+' },
                  { tier: 'red', km: '175,000–215,000 km / 12–15 yrs', action: 'IHI turbo housing check / Garrett upgrade', cost: '€950–€1,600', ifIgnored: 'Wastegate cracking / boost drop', damageCost: '€1,900+' },
                  { tier: 'red', km: '215,000–250,000+ km / 15+ yrs', action: 'Head gasket, radiator & second belt kit', cost: '€950–€1,550', ifIgnored: 'Overheating or valve damage', damageCost: '€2,800+' }
                ]
              },
              de: {
                headline: 'Standfester 1.4 T-Jet Einstiegs-Abarth — Zahnriemen & 10tkm-Öl einhalten',
                strengths: ['Grauguss-Block und Saugrohreinspritzung sind immun gegen klassische DI-Verkokung.', 'Kleiner IHI-Lader sorgt für sofortiges Ansprechen auf kurvigen Landstraßen.'],
                watchouts: ['Zahnriemen und Wasserpumpe strikt alle 5 Jahre / 120.000 km erneuern.', 'IHI-Abgasgehäuse im Alter auf feine Hitzerisse prüfen.'],
                beforeYouBuy: [
                  'Rechnung zum letzten Zahnriemenwechsel (max. 5 Jahre) prüfen.',
                  'Im 3. Gang voll durchbeschleunigen — Ladedruck muss sauber anliegen.',
                  'Motorraum auf spröde Kurbelgehäuse-Schläuche und Tuning-Spuren prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10.000-km-Ölwechsel & Zündkerzen', cost: '180–260 €', ifIgnored: 'Turbo-Lagerverschleiß', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zahnriemen, Wasserpumpe & Kühlmittel (5 J.)', cost: '520–740 €', ifIgnored: 'Riemenriss / Ventilschaden', damageCost: '2.400–3.600 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Ölabscheider, Schläuche & Getriebeöl', cost: '260–440 €', ifIgnored: 'Ölverlust oder Ladedruckleck', damageCost: '750 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplung, ZMS & Querlenker vorn', cost: '820–1.250 €', ifIgnored: 'Durchrutschende Kupplung', damageCost: '1.450 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 12–15 J.', action: 'IHI-Turbolader prüfen / Upgrade', cost: '950–1.600 €', ifIgnored: 'Risse / Ladedruckverlust', damageCost: '1.900 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 15+ J.', action: 'Kühler, Dichtungen & zweiter Zahnriemen', cost: '950–1.550 €', ifIgnored: 'Überhitzung / Motorschaden', damageCost: '2.800 €+' }
                ]
              },
              ru: {
                headline: 'Выносливый базовый Abarth 1.4 T-Jet — главное ремень раз в 5 лет',
                strengths: ['Чугунный блок и распределённый впрыск не страдают от нагара на клапанах.', 'Компактная турбина IHI даёт моментальный отклик на газ.'],
                watchouts: ['Меняйте ремень ГРМ и помпу строго каждые 5 лет / 120 000 км.', 'Осматривайте горячую часть турбины IHI на трещины от перегрева.'],
                beforeYouBuy: [
                  'Проверьте счёт за замену ремня ГРМ и помпы (не старше 5 лет).',
                  'Проверьте ровный разгон на 3-й передаче без провалов наддува.',
                  'Осмотрите патрубки вентиляции картера и следы чип-тюнинга.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло каждые 10 тыс. км и свечи', cost: '€180–260', ifIgnored: 'Износ подшипников турбины', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Ремень ГРМ, помпа и антифриз (5 лет)', cost: '€520–740', ifIgnored: 'Обрыв ремня и загиб клапанов', damageCost: '€2 400–3 600' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Маслоотделитель, шланги и масло КПП', cost: '€260–440', ifIgnored: 'Утечки масла и наддува', damageCost: '€750+' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Сцепление, маховик и передние рычаги', cost: '€820–1 250', ifIgnored: 'Пробуксовка сцепления', damageCost: '€1 450+' },
                  { tier: 'red', km: '175–215 тыс. км / 12–15 лет', action: 'Ревизия турбины IHI или апгрейд', cost: '€950–1 600', ifIgnored: 'Трещины / падение наддува', damageCost: '€1 900+' },
                  { tier: 'red', km: '215–250+ тыс. км / 15+ лет', action: 'Радиатор, прокладки и второй ГРМ', cost: '€950–1 550', ifIgnored: 'Перегрев и ремонт ГБЦ', damageCost: '€2 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Tough C510 5-MT', 'Tuning-Proof Box'], de: ['Robuste C510 5-Gang', 'Tuning-tauglich'], ru: ['Крепкая C510 5-МКПП', 'Держит тюнинг'] } },
          buildQualityRust: { score: 6.2, badges: { en: ['Pre-FL Age Wear', 'Door Handle Hinge'], de: ['Vor-Facelift Alter', 'Türgriff-Scharnier'], ru: ['Возраст дорестайла', 'Петли дверных ручек'] } },
          electronicsReliability: { score: 6.4, badges: { en: ['Simple CAN Bus', 'Tailgate Loom Risk'], de: ['Einfacher CAN-Bus', 'Heckklappen-Kabel'], ru: ['Простой CAN', 'Жгут багажника'] } },
          rideNoiseComfort: { score: 4.3, badges: { en: ['Firm Sport Ride', 'Loud 5th-Gear Drone'], de: ['Hartes Fahrwerk', 'Laut im 5. Gang'], ru: ['Жёсткая подвеска', 'Шум на 5-й передаче'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Boost Gauge Pod', 'Sport Bucket Cabin'], de: ['Ladedruck-Uhr', 'Sport-Cockpit'], ru: ['Датчик наддува', 'Спорт-кокпит'] } },
          visibilityManeuverability: { score: 8.3, badges: { en: ['9.8m Turning', 'Compact Footprint'], de: ['9,8m Wendekreis', 'Sehr kompakt'], ru: ['Разворот 9,8м', 'Компактный кузов'] } },
          safetyProtection: { score: 6.1, badges: { en: ['7 Airbags', 'No Modern AEB'], de: ['7 Airbags', 'Ohne Notbrems'], ru: ['7 подушек', 'Без автотормоза'] } },
          passengerSpaceErgonomics: { score: 4.4, badges: { en: ['Tight 2+2 Rear', 'High Seat Mount'], de: ['Enger 2+2-Fond', 'Hohe Sitzposition'], ru: ['Тесный 2+2', 'Высокая посадка'] } },
          interiorBootSpace: { score: 3.8, badges: { en: ['185L Tiny Boot', '50/50 Fold'], de: ['185L Kofferraum', '50/50 Rückbank'], ru: ['Багажник 185 л', 'Спинка 50/50'] } },
          payloadTowing: { score: 2.1, badges: { en: ['0 kg Roof Load', '0 kg Towing'], de: ['0 kg Dachlast', '0 kg Zuglast'], ru: ['0 кг крыша', '0 кг прицеп'] } },
          accelerationOvertaking: { score: 7.5, badges: { en: ['7.9s 0–100 km/h', '205 km/h Top Speed'], de: ['7,9s 0–100 km/h', '205 km/h Vmax'], ru: ['7,9с до 100 км/ч', '205 км/ч макс.'] } },
          midRangeTorquePassing: { score: 5.7, badges: { en: ['206 Nm Turbo', 'Snappy IHI Spool'], de: ['206 Nm Turbo', 'Früher IHI-Druck'], ru: ['206 Н·м турбо', 'Ранний спул IHI'] } },
          handlingAgility: { score: 8.0, badges: { en: ['Darty Turn-In', '1,110 kg Weight'], de: ['Giftiges Einlenken', '1.110 kg leicht'], ru: ['Острый вход', '1 110 кг масса'] } },
          brakingPerformance: { score: 8.7, badges: { en: ['4× Disc Brakes', '~35.0m Stop'], de: ['4× Scheibenbremse', '~35,0m Bremsweg'], ru: ['4× дисковые', '~35,0м путь'] } },
          efficiencyFuel: { score: 6.4, badges: { en: ['6.8–7.6 L/100km', '~490 km Range'], de: ['6,8–7,6 L/100km', '~490 km Reichweite'], ru: ['6,8–7,6 л/100 км', '~490 км запас'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 5/6 Petrol', 'Hot-Hatch Ins.'], de: ['Euro 5/6 Benziner', 'Sport-Versicherung'], ru: ['Euro 5/6 бензин', 'Спорт-страховка'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['Tough T-Jet Parts', '5-Yr Belt Kit'], de: ['Gute T-Jet-Teile', '5-J. Zahnriemen'], ru: ['Доступные детали', 'Ремень раз в 5 лет'] },
            repairGuide: {
              routine: [
                { when: { en: '120,000 km / 5 yrs', de: '120.000 km / 5 Jahre', ru: '120 000 км / 5 лет' }, action: { en: 'Timing belt kit & water pump replacement', de: 'Zahnriemen-Satz inkl. Wasserpumpe erneuern', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€520–€740' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'IHI turbo housing & breather hose inspection', de: 'IHI-Turbolader & Entlüftungsschläuche prüfen', ru: 'Проверка корпуса турбины IHI и патрубков' }, cost: '€320–€950', risk: { en: 'Hairline wastegate crack drops boost', de: 'Hitzeriss senkt Ladedruck spürbar', ru: 'Трещина снижает давление наддува' }, damage: '€1,500+' },
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'Outer door handle hinge & tailgate loom', de: 'Türgriff-Scharnier & Heckklappen-Kabel', ru: 'Петля ручки двери и жгут багажника' }, cost: '€150–€340', risk: { en: 'Broken handle or failed rear electrics', de: 'Griffbruch oder Elektrikausfall', ru: 'Сломанная ручка или сбой электрики' }, damage: '€450+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Strong Collector Floor', 'Fast Resale'], de: ['Hoher Sammlerwert', 'Schnell verkauft'], ru: ['Высокая ликвидность', 'Быстрая продажа'] } }
        }
      },
      {
        id: '1.4-tjet-140',
        defaultGearboxId: '5-mt',
        gearboxes: [
          { id: '5-mt', isDefault: true },
          {
            id: '5-mta',
            estUsedPrice: '€12,200',
            specOverrides: { sprint0100: '8.1 s', topSpeed: '205 km/h', realWorldFuel: '6.8–7.6 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.4, badges: { en: ['8.1s 0–100 km/h', '205 km/h Top Speed'], de: ['8,1s 0–100 km/h', '205 km/h Vmax'], ru: ['8,1с до 100 км/ч', '205 км/ч макс.'] } },
              efficiencyFuel: { score: 6.4, badges: { en: ['6.8–7.6 L/100km', 'MTA Paddle Shift'], de: ['6,8–7,6 L/100km', 'MTA mit Wippen'], ru: ['6,8–7,6 л/100 км', 'Робот MTA'] } }
            }
          }
        ],
        buyerFitGroup: 'tjet-ihi',
        dossierGroup: 'abarth-chassis',
        fuelType: 'petrol',
        hp: 140,
        drivetrain: 'FWD',
        engineBadge: '1.4 T-Jet • 140 HP',
        engineSubLabel: {
          en: '1.4L Turbo IHI (03/2012–05/2016) • 5-MT • 206 Nm',
          de: '1.4L Turbo IHI (03/2012–05/2016) • 5-Gang • 206 Nm',
          ru: '1.4L турбо IHI (03/2012–05/2016) • 5-МКПП • 206 Н·м'
        },
        originalMsrp: { en: '€19,500 New', de: '19.500 € Neu', ru: '€19 500 новый' },
        estUsedPrice: '€11,800',
        perkLabel: { en: 'Pre-FL 595 Custom • Classic IHI Punch', de: 'Vor-FL 595 Custom • Klassischer IHI-Druck', ru: 'Дорестайл 595 Custom • Бодрый IHI' },
        remarkablePositives: {
          en: [
            'Original pre-facelift 595 badge with sharp IHI response',
            'Tough iron-block 1.4 T-Jet loves regular 10k oil care',
            'Reinforced C510 gearbox handles stock and Stage 1 easily',
            'Compact 9.8 m turning circle and agile B-road poise',
            'High resale demand among hot-hatch enthusiasts'
          ],
          de: [
            'Echter Vor-Facelift-595 mit spontanem IHI-Ansprechverhalten',
            'Robuster 1.4 T-Jet Grauguss-Block hält sehr lange',
            'Verstärktes C510-Getriebe ideal für Serie & Stage 1',
            'Wendige 9,8 m und sehr agiles Landstraßen-Feeling',
            'Hohe Nachfrage unter Hot-Hatch-Fans'
          ],
          ru: [
            'Классический дорестайлинговый 595 с резвой турбиной IHI',
            'Крепкий чугунный блок 1.4 T-Jet любит частое ТО',
            'Коробка C510 легко переносит сток и Stage 1',
            'Юркий в городе и азартный на серпантине',
            'Отличный спрос среди любителей хот-хэтчей'
          ]
        },
        notableNegatives: {
          en: [
            'Pre-FL halogen lamps and older infotainment feel dated',
            'Tiny 185 L boot and cramped rear 2+2 seating',
            'Firm suspension and loud cabin without a 6th gear',
            'IHI turbo housings can crack with high mileage',
            'Zero roof load and zero towing homologation'
          ],
          de: [
            'Ältere Optik & Infotainment im Vergleich zum Facelift',
            'Kleiner 185-L-Kofferraum und enger 2+2-Fond',
            'Hartes Fahrwerk und lauter Innenraum ohne 6. Gang',
            'IHI-Ladergehäuse im Alter rissanfällig',
            'Keine Dachlast und keine Anhängelast zugelassen'
          ],
          ru: [
            'Старая мультимедиа и оптика на фоне рестайлинга',
            'Багажник 185 л и тесный второй ряд',
            'Жёсткая подвеска и отсутствие 6-й передачи',
            'Возможны трещины корпуса турбины IHI',
            'Нет допуска на багажник крыши и прицеп'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L T-Jet IHI (312A3000)', de: '1.4L T-Jet IHI (312A3000)', ru: '1.4L T-Jet IHI (312A3000)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '0 kg',
          sprint0100: '7.9 s',
          topSpeed: '205 km/h',
          peakTorque: '206 Nm @ 3,000 rpm',
          passingPunch: { en: 'Snappy · Quick City Surge', de: 'Bissig · Schneller Stadt-Punch', ru: 'Резвый · Быстрый подхват' },
          realWorldFuel: '6.8–7.6 L/100km',
          tankRange: '35 L (~490 km)',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.3,
            badges: { en: ['Iron-Block T-Jet', 'IHI RHF3-P Turbo'], de: ['Grauguss T-Jet', 'IHI RHF3-P Turbo'], ru: ['Чугунный T-Jet', 'Турбина IHI RHF3-P'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L 16V T-Jet Turbo (IHI RHF3-P)', de: '1.4L 16V T-Jet Turbo (IHI RHF3-P)', ru: '1.4L 16V T-Jet турбо (IHI RHF3-P)' } },
                  { k: 'engineCode', v: '312A3000' },
                  { k: 'displacement', v: '1,368 cc' },
                  { k: 'output', v: { en: '103 kW (140 HP)', de: '103 kW (140 PS)', ru: '103 кВт (140 л.с.)' } }
                ],
                note: { en: 'Pre-facelift 595 tune delivering instant spool and rock-solid cast-iron block durability.', de: 'Vor-Facelift-595-Abstimmung mit frühem Ladedruck und sehr robustem Block.', ru: 'Дорестайлинговая настройка 595 с ранним наддувом и крепким блоком.' }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Pre-FL 595 Custom — Pure Italian Fun With Proven T-Jet Hardware',
                strengths: ['Simple port injection and iron block resist expensive direct-injection faults.', 'Spools rapidly for lively everyday B-road overtaking.'],
                watchouts: ['Timing belt kit and water pump due every 5 years / 120,000 km.', 'Inspect IHI turbine housing and diverter valve for wear.'],
                beforeYouBuy: ['Confirm timing belt invoice under 5 years.', 'Check smooth boost pull in 3rd gear.', 'Verify unmolested stock intake/exhaust or TÜV papers.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10,000 km synthetic oil & spark plugs', cost: '€180–€260', ifIgnored: 'Turbo bearing wear', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Timing belt kit, water pump & coolant (5 yrs)', cost: '€520–€740', ifIgnored: 'Belt snap destroys 16 valves', damageCost: '€2,400–€3,600' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Oil separator, breather hoses & gearbox oil', cost: '€260–€440', ifIgnored: 'Oil leaks or boost loss', damageCost: '€750+' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch, DMF & front control arms', cost: '€820–€1,250', ifIgnored: 'Slipping clutch', damageCost: '€1,450+' },
                  { tier: 'red', km: '175,000–215,000 km / 12–15 yrs', action: 'IHI turbo housing check / Garrett upgrade', cost: '€950–€1,600', ifIgnored: 'Wastegate cracking', damageCost: '€1,900+' },
                  { tier: 'red', km: '215,000–250,000+ km / 15+ yrs', action: 'Head gasket, radiator & second belt kit', cost: '€950–€1,550', ifIgnored: 'Overheating or valve damage', damageCost: '€2,800+' }
                ]
              },
              de: {
                headline: 'Vor-FL 595 Custom — purer Fahrspaß auf robuster T-Jet-Basis',
                strengths: ['Saugrohreinspritzung und Grauguss-Block bleiben im Alter sehr zuverlässig.', 'Früher Ladedruck macht auf engen Landstraßen richtig Laune.'],
                watchouts: ['Zahnriemen und Wasserpumpe strikt alle 5 Jahre / 120.000 km wechseln.', 'IHI-Abgasgehäuse im Alter auf Hitzerisse prüfen.'],
                beforeYouBuy: ['Zahnriemen-Rechnung (max. 5 Jahre) prüfen.', 'Sauberen Ladedruckaufbau im 3. Gang testen.', 'Auf eingetragene Umbauten oder Serienzustand achten.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10.000-km-Ölwechsel & Zündkerzen', cost: '180–260 €', ifIgnored: 'Turbo-Lagerverschleiß', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zahnriemen, Wasserpumpe & Kühlmittel (5 J.)', cost: '520–740 €', ifIgnored: 'Riemenriss / Ventilschaden', damageCost: '2.400–3.600 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Ölabscheider, Schläuche & Getriebeöl', cost: '260–440 €', ifIgnored: 'Ölverlust oder Ladedruckleck', damageCost: '750 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplung, ZMS & Querlenker vorn', cost: '820–1.250 €', ifIgnored: 'Durchrutschende Kupplung', damageCost: '1.450 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 12–15 J.', action: 'IHI-Turbolader prüfen / Upgrade', cost: '950–1.600 €', ifIgnored: 'Risse / Ladedruckverlust', damageCost: '1.900 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 15+ J.', action: 'Kühler, Dichtungen & zweiter Zahnriemen', cost: '950–1.550 €', ifIgnored: 'Überhitzung / Motorschaden', damageCost: '2.800 €+' }
                ]
              },
              ru: {
                headline: 'Дорестайл 595 Custom — чистый азарт на крепком железе T-Jet',
                strengths: ['Распределённый впрыск и чугунный блок очень долговечны.', 'Быстрый отклик турбины IHI в городе и на серпантине.'],
                watchouts: ['Ремень ГРМ и помпу меняйте строго каждые 5 лет / 120 000 км.', 'Следите за состоянием горячей части турбины IHI.'],
                beforeYouBuy: ['Проверьте замену ремня ГРМ не старше 5 лет.', 'Убедитесь в ровном наддуве на 3-й передаче.', 'Проверьте документы на любые доработки.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло каждые 10 тыс. км и свечи', cost: '€180–260', ifIgnored: 'Износ подшипников турбины', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Ремень ГРМ, помпа и антифриз (5 лет)', cost: '€520–740', ifIgnored: 'Обрыв ремня и загиб клапанов', damageCost: '€2 400–3 600' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Маслоотделитель, шланги и масло КПП', cost: '€260–440', ifIgnored: 'Утечки масла и наддува', damageCost: '€750+' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Сцепление, маховик и передние рычаги', cost: '€820–1 250', ifIgnored: 'Пробуксовка сцепления', damageCost: '€1 450+' },
                  { tier: 'red', km: '175–215 тыс. км / 12–15 лет', action: 'Ревизия турбины IHI или апгрейд', cost: '€950–1 600', ifIgnored: 'Трещины / падение наддува', damageCost: '€1 900+' },
                  { tier: 'red', km: '215–250+ тыс. км / 15+ лет', action: 'Радиатор, прокладки и второй ГРМ', cost: '€950–1 550', ifIgnored: 'Перегрев и ремонт ГБЦ', damageCost: '€2 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Tough C510 5-MT', 'Tuning-Proof Box'], de: ['Robuste C510 5-Gang', 'Tuning-tauglich'], ru: ['Крепкая C510 5-МКПП', 'Держит тюнинг'] } },
          buildQualityRust: { score: 6.4, badges: { en: ['Galvanized Shell', 'Door Handle Hinge'], de: ['Verzinkte Basis', 'Türgriff-Scharnier'], ru: ['Оцинковка кузова', 'Петли дверных ручек'] } },
          electronicsReliability: { score: 6.5, badges: { en: ['Simple CAN Bus', 'Tailgate Loom Risk'], de: ['Einfacher CAN-Bus', 'Heckklappen-Kabel'], ru: ['Простой CAN', 'Жгут багажника'] } },
          rideNoiseComfort: { score: 4.3, badges: { en: ['Firm Sport Ride', 'Loud 5th-Gear Drone'], de: ['Hartes Fahrwerk', 'Laut im 5. Gang'], ru: ['Жёсткая подвеска', 'Шум на 5-й передаче'] } },
          interiorQualityFeatures: { score: 6.8, badges: { en: ['Boost Gauge Pod', 'Sport Bucket Cabin'], de: ['Ladedruck-Uhr', 'Sport-Cockpit'], ru: ['Датчик наддува', 'Спорт-кокпит'] } },
          visibilityManeuverability: { score: 8.3, badges: { en: ['9.8m Turning', 'Compact Footprint'], de: ['9,8m Wendekreis', 'Sehr kompakt'], ru: ['Разворот 9,8м', 'Компактный кузов'] } },
          safetyProtection: { score: 6.2, badges: { en: ['7 Airbags', 'No Modern AEB'], de: ['7 Airbags', 'Ohne Notbrems'], ru: ['7 подушек', 'Без автотормоза'] } },
          passengerSpaceErgonomics: { score: 4.4, badges: { en: ['Tight 2+2 Rear', 'High Seat Mount'], de: ['Enger 2+2-Fond', 'Hohe Sitzposition'], ru: ['Тесный 2+2', 'Высокая посадка'] } },
          interiorBootSpace: { score: 3.8, badges: { en: ['185L Tiny Boot', '50/50 Fold'], de: ['185L Kofferraum', '50/50 Rückbank'], ru: ['Багажник 185 л', 'Спинка 50/50'] } },
          payloadTowing: { score: 2.1, badges: { en: ['0 kg Roof Load', '0 kg Towing'], de: ['0 kg Dachlast', '0 kg Zuglast'], ru: ['0 кг крыша', '0 кг прицеп'] } },
          accelerationOvertaking: { score: 7.5, badges: { en: ['7.9s 0–100 km/h', '205 km/h Top Speed'], de: ['7,9s 0–100 km/h', '205 km/h Vmax'], ru: ['7,9с до 100 км/ч', '205 км/ч макс.'] } },
          midRangeTorquePassing: { score: 5.7, badges: { en: ['206 Nm Turbo', 'Snappy IHI Spool'], de: ['206 Nm Turbo', 'Früher IHI-Druck'], ru: ['206 Н·м турбо', 'Ранний спул IHI'] } },
          handlingAgility: { score: 8.0, badges: { en: ['Darty Turn-In', '1,110 kg Weight'], de: ['Giftiges Einlenken', '1.110 kg leicht'], ru: ['Острый вход', '1 110 кг масса'] } },
          brakingPerformance: { score: 8.7, badges: { en: ['4× Disc Brakes', '~35.0m Stop'], de: ['4× Scheibenbremse', '~35,0m Bremsweg'], ru: ['4× дисковые', '~35,0м путь'] } },
          efficiencyFuel: { score: 6.4, badges: { en: ['6.8–7.6 L/100km', '~490 km Range'], de: ['6,8–7,6 L/100km', '~490 km Reichweite'], ru: ['6,8–7,6 л/100 км', '~490 км запас'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 5/6 Petrol', 'Hot-Hatch Ins.'], de: ['Euro 5/6 Benziner', 'Sport-Versicherung'], ru: ['Euro 5/6 бензин', 'Спорт-страховка'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['Tough T-Jet Parts', '5-Yr Belt Kit'], de: ['Gute T-Jet-Teile', '5-J. Zahnriemen'], ru: ['Доступные детали', 'Ремень раз в 5 лет'] },
            repairGuide: {
              routine: [
                { when: { en: '120,000 km / 5 yrs', de: '120.000 km / 5 Jahre', ru: '120 000 км / 5 лет' }, action: { en: 'Timing belt kit & water pump replacement', de: 'Zahnriemen-Satz inkl. Wasserpumpe erneuern', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€520–€740' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'IHI turbo housing & breather hose inspection', de: 'IHI-Turbolader & Entlüftungsschläuche prüfen', ru: 'Проверка корпуса турбины IHI и патрубков' }, cost: '€320–€950', risk: { en: 'Hairline wastegate crack drops boost', de: 'Hitzeriss senkt Ladedruck spürbar', ru: 'Трещина снижает давление наддува' }, damage: '€1,500+' },
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'Outer door handle hinge & tailgate loom', de: 'Türgriff-Scharnier & Heckklappen-Kabel', ru: 'Петля ручки двери и жгут багажника' }, cost: '€150–€340', risk: { en: 'Broken handle or failed rear electrics', de: 'Griffbruch oder Elektrikausfall', ru: 'Сломанная ручка или сбой электрики' }, damage: '€450+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Strong Collector Floor', 'Fast Resale'], de: ['Hoher Sammlerwert', 'Schnell verkauft'], ru: ['Высокая ликвидность', 'Быстрая продажа'] } }
        }
      },
      {
        id: '1.4-tjet-145',
        defaultGearboxId: '5-mt',
        gearboxes: [
          { id: '5-mt', isDefault: true },
          {
            id: '5-mta',
            estUsedPrice: '€15,400',
            specOverrides: { sprint0100: '7.8 s', topSpeed: '210 km/h', realWorldFuel: '6.8–7.6 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.6, badges: { en: ['7.8s 0–100 km/h', '210 km/h Top Speed'], de: ['7,8s 0–100 km/h', '210 km/h Vmax'], ru: ['7,8с до 100 км/ч', '210 км/ч макс.'] } },
              efficiencyFuel: { score: 6.4, badges: { en: ['6.8–7.6 L/100km', 'MTA Paddle Shift'], de: ['6,8–7,6 L/100km', 'MTA mit Wippen'], ru: ['6,8–7,6 л/100 км', 'Робот MTA'] } }
            }
          }
        ],
        buyerFitGroup: 'tjet-ihi',
        dossierGroup: 'abarth-chassis',
        fuelType: 'petrol',
        hp: 145,
        drivetrain: 'FWD',
        engineBadge: '1.4 T-Jet • 145 HP',
        engineSubLabel: {
          en: '1.4L Turbo IHI (06/2016–12/2022) • 5-MT • 206 Nm',
          de: '1.4L Turbo IHI (06/2016–12/2022) • 5-Gang • 206 Nm',
          ru: '1.4L турбо IHI (06/2016–12/2022) • 5-МКПП • 206 Н·м'
        },
        originalMsrp: { en: '€21,200 New', de: '21.200 € Neu', ru: '€21 200 новый' },
        estUsedPrice: '€14,900',
        perkLabel: { en: 'Facelift Base 595 • Updated Uconnect', de: 'Facelift Basis-595 • Neues Uconnect', ru: 'Рестайл 595 • Свежий Uconnect' },
        remarkablePositives: {
          en: [
            'Facelift styling with LED ring taillights & sharper bumpers',
            'Modernized interior with Uconnect 5"/7" and flat-bottom wheel',
            'Tough 1.4 T-Jet iron block and sturdy C510 manual',
            'Euro 6 / 6d-Temp petrol compliance for city access',
            'Strong resale floor among younger used hot hatches'
          ],
          de: [
            'Facelift-Optik mit LED-Rückleuchten & aggressiven Schürzen',
            'Modernisiertes Cockpit mit Uconnect 5"/7" und Sportlenkrad',
            'Robuster 1.4 T-Jet Block und stabiles C510-Getriebe',
            'Euro 6 / 6d-Temp sichert freie Einfahrt in Umweltzonen',
            'Starker Werterhalt bei jungen gebrauchten Hot-Hatches'
          ],
          ru: [
            'Рестайлинг с LED-фонарями и агрессивными бамперами',
            'Обновлённый салон с Uconnect 5"/7" и спорт-рулём',
            'Крепкий блок 1.4 T-Jet и надёжная механика C510',
            'Нормы Euro 6 / 6d-Temp для любых эко-зон',
            'Высокая остаточная цена среди свежих хот-хэтчей'
          ]
        },
        notableNegatives: {
          en: [
            'Smaller IHI turbo lacks the Garrett top-end punch',
            'Tiny 185 L boot and cramped rear 2+2 seating',
            'Firm ride and loud 5th-gear rpm on the autobahn',
            'Higher purchase price than pre-facelift 135/140 cars',
            'Zero roof load and zero towing homologation'
          ],
          de: [
            'Kleiner IHI-Lader hat obenrum weniger Druck als der Garrett',
            'Kleiner 185-L-Kofferraum und enger 2+2-Fond',
            'Hartes Fahrwerk und hohe Drehzahl ohne 6. Gang',
            'Deutlich teurer als Vor-Facelift-Modelle mit 135/140 PS',
            'Keine Dachlast und keine Anhängelast zugelassen'
          ],
          ru: [
            'Турбина IHI слабее на верхах, чем старший Garrett',
            'Багажник 185 л и тесный второй ряд',
            'Жёсткая подвеска и шум без 6-й передачи',
            'Дороже дорестайлинговых версий 135/140 л.с.',
            'Нет допуска на багажник крыши и прицеп'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L T-Jet IHI (312A3000)', de: '1.4L T-Jet IHI (312A3000)', ru: '1.4L T-Jet IHI (312A3000)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '0 kg',
          sprint0100: '7.8 s',
          topSpeed: '210 km/h',
          peakTorque: '206 Nm @ 3,000 rpm',
          passingPunch: { en: 'Punchy · Crisp Daily Boost', de: 'Spritzig · Direkter Alltags-Druck', ru: 'Бодрый · Удобный в городе' },
          realWorldFuel: '6.8–7.6 L/100km',
          tankRange: '35 L (~490 km)',
          euroNorm: 'Euro 6 / 6d-Temp',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.4,
            badges: { en: ['Iron-Block T-Jet', 'IHI RHF3-P Turbo'], de: ['Grauguss T-Jet', 'IHI RHF3-P Turbo'], ru: ['Чугунный T-Jet', 'Турбина IHI RHF3-P'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L 16V T-Jet Turbo (IHI RHF3-P)', de: '1.4L 16V T-Jet Turbo (IHI RHF3-P)', ru: '1.4L 16V T-Jet турбо (IHI RHF3-P)' } },
                  { k: 'engineCode', v: '312A3000' },
                  { k: 'displacement', v: '1,368 cc' },
                  { k: 'output', v: { en: '107 kW (145 HP)', de: '107 kW (145 PS)', ru: '107 кВт (145 л.с.)' } }
                ],
                note: { en: 'Facelift base Abarth pairing modern Euro 6 electronics with the reliable IHI turbo T-Jet.', de: 'Facelift-Basis mit moderner Euro-6-Technik und zuverlässigem IHI-T-Jet.', ru: 'Рестайлинговая база с Euro 6 и проверенным T-Jet.' }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Modern Facelift Base 595 — Everyday Abarth With Strong Reliability',
                strengths: ['Updated cooling, Euro 6 compliance, and modern cabin make daily life easier.', 'Tough iron block keeps long-term repair risks low.'],
                watchouts: ['Timing belt and water pump due every 5 years / 120,000 km.', 'Check lower front bumper grille and Record Monza exhaust (if fitted).'],
                beforeYouBuy: ['Verify timing belt service date (5-year limit).', 'Test Uconnect touchscreen and CarPlay connectivity.', 'Check stock tune vs undocumented remaps.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10,000 km synthetic oil & spark plugs', cost: '€180–€260', ifIgnored: 'Turbo bearing wear', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Timing belt kit, water pump & coolant (5 yrs)', cost: '€520–€740', ifIgnored: 'Belt snap destroys 16 valves', damageCost: '€2,400–€3,600' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Oil separator, breather hoses & gearbox oil', cost: '€260–€440', ifIgnored: 'Oil leaks or boost loss', damageCost: '€750+' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch, DMF & front control arms', cost: '€820–€1,250', ifIgnored: 'Slipping clutch', damageCost: '€1,450+' },
                  { tier: 'red', km: '175,000–215,000 km / 12–15 yrs', action: 'IHI turbo housing check / Garrett upgrade', cost: '€950–€1,600', ifIgnored: 'Wastegate cracking', damageCost: '€1,900+' },
                  { tier: 'red', km: '215,000–250,000+ km / 15+ yrs', action: 'Head gasket, radiator & second belt kit', cost: '€950–€1,550', ifIgnored: 'Overheating or valve damage', damageCost: '€2,800+' }
                ]
              },
              de: {
                headline: 'Moderner Facelift-595 — unkomplizierter Spaß für jeden Tag',
                strengths: ['Euro 6, frisches Interieur und bewährter T-Jet machen den Einstieg entspannt.', 'Robuster Block hält langfristige Risiken klein.'],
                watchouts: ['Zahnriemen und Wasserpumpe strikt alle 5 Jahre wechseln.', 'Frontsplitter und ggf. nachgerüstete Klappenanlage prüfen.'],
                beforeYouBuy: ['Zahnriemen-Datum (max. 5 Jahre) prüfen.', 'Uconnect und Smartphone-Koppelung testen.', 'Auf Serienzustand oder eingetragene Software achten.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10.000-km-Ölwechsel & Zündkerzen', cost: '180–260 €', ifIgnored: 'Turbo-Lagerverschleiß', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zahnriemen, Wasserpumpe & Kühlmittel (5 J.)', cost: '520–740 €', ifIgnored: 'Riemenriss / Ventilschaden', damageCost: '2.400–3.600 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Ölabscheider, Schläuche & Getriebeöl', cost: '260–440 €', ifIgnored: 'Ölverlust oder Ladedruckleck', damageCost: '750 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplung, ZMS & Querlenker vorn', cost: '820–1.250 €', ifIgnored: 'Durchrutschende Kupplung', damageCost: '1.450 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 12–15 J.', action: 'IHI-Turbolader prüfen / Upgrade', cost: '950–1.600 €', ifIgnored: 'Risse / Ladedruckverlust', damageCost: '1.900 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 15+ J.', action: 'Kühler, Dichtungen & zweiter Zahnriemen', cost: '950–1.550 €', ifIgnored: 'Überhitzung / Motorschaden', damageCost: '2.800 €+' }
                ]
              },
              ru: {
                headline: 'Свежий рестайлинг 595 — надёжный Abarth на каждый день',
                strengths: ['Нормы Euro 6, свежий салон и проверенный T-Jet.', 'Крепкий блок снижает риски дорогих ремонтов.'],
                watchouts: ['Меняйте ремень ГРМ каждые 5 лет.', 'Проверяйте переднюю губу и выхлопную систему.'],
                beforeYouBuy: ['Проверьте дату замены ремня ГРМ (до 5 лет).', 'Протестируйте Uconnect и CarPlay.', 'Убедитесь в отсутствии скрытых прошивок.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло каждые 10 тыс. км и свечи', cost: '€180–260', ifIgnored: 'Износ подшипников турбины', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Ремень ГРМ, помпа и антифриз (5 лет)', cost: '€520–740', ifIgnored: 'Обрыв ремня и загиб клапанов', damageCost: '€2 400–3 600' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Маслоотделитель, шланги и масло КПП', cost: '€260–440', ifIgnored: 'Утечки масла и наддува', damageCost: '€750+' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Сцепление, маховик и передние рычаги', cost: '€820–1 250', ifIgnored: 'Пробуксовка сцепления', damageCost: '€1 450+' },
                  { tier: 'red', km: '175–215 тыс. км / 12–15 лет', action: 'Ревизия турбины IHI или апгрейд', cost: '€950–1 600', ifIgnored: 'Трещины / падение наддува', damageCost: '€1 900+' },
                  { tier: 'red', km: '215–250+ тыс. км / 15+ лет', action: 'Радиатор, прокладки и второй ГРМ', cost: '€950–1 550', ifIgnored: 'Перегрев и ремонт ГБЦ', damageCost: '€2 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Tough C510 5-MT', 'Tuning-Proof Box'], de: ['Robuste C510 5-Gang', 'Tuning-tauglich'], ru: ['Крепкая C510 5-МКПП', 'Держит тюнинг'] } },
          buildQualityRust: { score: 6.9, badges: { en: ['Newer Facelift Age', 'Door Handle Hinge'], de: ['Jüngeres Facelift', 'Türgriff-Scharnier'], ru: ['Свежий рестайл', 'Петли дверных ручек'] } },
          electronicsReliability: { score: 6.8, badges: { en: ['Modern Uconnect', 'Tailgate Loom Risk'], de: ['Neues Uconnect', 'Heckklappen-Kabel'], ru: ['Свежий Uconnect', 'Жгут багажника'] } },
          rideNoiseComfort: { score: 4.4, badges: { en: ['Firm Sport Ride', 'Loud 5th-Gear Drone'], de: ['Hartes Fahrwerk', 'Laut im 5. Gang'], ru: ['Жёсткая подвеска', 'Шум на 5-й передаче'] } },
          interiorQualityFeatures: { score: 7.1, badges: { en: ['Uconnect 5"/7"', 'Sport Cockpit'], de: ['Uconnect 5"/7"', 'Sport-Cockpit'], ru: ['Экран Uconnect', 'Спорт-кокпит'] } },
          visibilityManeuverability: { score: 8.3, badges: { en: ['9.8m Turning', 'Compact Footprint'], de: ['9,8m Wendekreis', 'Sehr kompakt'], ru: ['Разворот 9,8м', 'Компактный кузов'] } },
          safetyProtection: { score: 6.4, badges: { en: ['7 Airbags', 'No Modern AEB'], de: ['7 Airbags', 'Ohne Notbrems'], ru: ['7 подушек', 'Без автотормоза'] } },
          passengerSpaceErgonomics: { score: 4.4, badges: { en: ['Tight 2+2 Rear', 'High Seat Mount'], de: ['Enger 2+2-Fond', 'Hohe Sitzposition'], ru: ['Тесный 2+2', 'Высокая посадка'] } },
          interiorBootSpace: { score: 3.8, badges: { en: ['185L Tiny Boot', '50/50 Fold'], de: ['185L Kofferraum', '50/50 Rückbank'], ru: ['Багажник 185 л', 'Спинка 50/50'] } },
          payloadTowing: { score: 2.1, badges: { en: ['0 kg Roof Load', '0 kg Towing'], de: ['0 kg Dachlast', '0 kg Zuglast'], ru: ['0 кг крыша', '0 кг прицеп'] } },
          accelerationOvertaking: { score: 7.7, badges: { en: ['7.8s 0–100 km/h', '210 km/h Top Speed'], de: ['7,8s 0–100 km/h', '210 km/h Vmax'], ru: ['7,8с до 100 км/ч', '210 км/ч макс.'] } },
          midRangeTorquePassing: { score: 5.7, badges: { en: ['206 Nm Turbo', 'Snappy IHI Spool'], de: ['206 Nm Turbo', 'Früher IHI-Druck'], ru: ['206 Н·м турбо', 'Ранний спул IHI'] } },
          handlingAgility: { score: 8.0, badges: { en: ['Darty Turn-In', '1,110 kg Weight'], de: ['Giftiges Einlenken', '1.110 kg leicht'], ru: ['Острый вход', '1 110 кг масса'] } },
          brakingPerformance: { score: 8.7, badges: { en: ['4× Disc Brakes', '~35.0m Stop'], de: ['4× Scheibenbremse', '~35,0m Bremsweg'], ru: ['4× дисковые', '~35,0м путь'] } },
          efficiencyFuel: { score: 6.4, badges: { en: ['6.8–7.6 L/100km', '~490 km Range'], de: ['6,8–7,6 L/100km', '~490 km Reichweite'], ru: ['6,8–7,6 л/100 км', '~490 км запас'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 6d-Temp', 'Hot-Hatch Ins.'], de: ['Euro 6d-Temp', 'Sport-Versicherung'], ru: ['Euro 6d-Temp', 'Спорт-страховка'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['Tough T-Jet Parts', '5-Yr Belt Kit'], de: ['Gute T-Jet-Teile', '5-J. Zahnriemen'], ru: ['Доступные детали', 'Ремень раз в 5 лет'] },
            repairGuide: {
              routine: [
                { when: { en: '120,000 km / 5 yrs', de: '120.000 km / 5 Jahre', ru: '120 000 км / 5 лет' }, action: { en: 'Timing belt kit & water pump replacement', de: 'Zahnriemen-Satz inkl. Wasserpumpe erneuern', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€520–€740' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'IHI turbo housing & breather hose inspection', de: 'IHI-Turbolader & Entlüftungsschläuche prüfen', ru: 'Проверка корпуса турбины IHI и патрубков' }, cost: '€320–€950', risk: { en: 'Hairline wastegate crack drops boost', de: 'Hitzeriss senkt Ladedruck spürbar', ru: 'Трещина снижает давление наддува' }, damage: '€1,500+' },
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'Outer door handle hinge & tailgate loom', de: 'Türgriff-Scharnier & Heckklappen-Kabel', ru: 'Петля ручки двери и жгут багажника' }, cost: '€150–€340', risk: { en: 'Broken handle or failed rear electrics', de: 'Griffbruch oder Elektrikausfall', ru: 'Сломанная ручка или сбой электрики' }, damage: '€450+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['High Facelift Demand', 'Strong Floor'], de: ['Hohe Nachfrage', 'Starker Restwert'], ru: ['Высокий спрос', 'Отличная цена'] } }
        }
      },
      {
        id: '1.4-tjet-160',
        defaultGearboxId: '5-mt',
        gearboxes: [
          { id: '5-mt', isDefault: true },
          {
            id: '5-mta',
            estUsedPrice: '€14,100',
            specOverrides: { sprint0100: '7.6 s', topSpeed: '211 km/h', realWorldFuel: '7.0–7.8 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.8, badges: { en: ['7.6s 0–100 km/h', '211 km/h Top Speed'], de: ['7,6s 0–100 km/h', '211 km/h Vmax'], ru: ['7,6с до 100 км/ч', '211 км/ч макс.'] } },
              efficiencyFuel: { score: 6.2, badges: { en: ['7.0–7.8 L/100km', 'MTA Paddle Shift'], de: ['7,0–7,8 L/100km', 'MTA mit Wippen'], ru: ['7,0–7,8 л/100 км', 'Робот MTA'] } }
            }
          }
        ],
        buyerFitGroup: 'tjet-ihi',
        dossierGroup: 'abarth-chassis',
        fuelType: 'petrol',
        hp: 160,
        drivetrain: 'FWD',
        engineBadge: '1.4 T-Jet • 160 HP',
        engineSubLabel: {
          en: '1.4L Turbo IHI (03/2012–05/2016) • 5-MT • 230 Nm',
          de: '1.4L Turbo IHI (03/2012–05/2016) • 5-Gang • 230 Nm',
          ru: '1.4L турбо IHI (03/2012–05/2016) • 5-МКПП • 230 Н·м'
        },
        originalMsrp: { en: '€23,200 New', de: '23.200 € Neu', ru: '€23 200 новый' },
        estUsedPrice: '€13,600',
        perkLabel: { en: 'Pre-FL Turismo / Comp • 230 Nm IHI', de: 'Vor-FL Turismo / Comp • 230 Nm IHI', ru: 'Дорестайл Turismo/Comp • 230 Н·м' },
        remarkablePositives: {
          en: [
            'Punchy 230 Nm torque on the compact fast-spooling IHI turbo',
            'Often adds Koni FSD dampers, leather or Sabelt buckets',
            'Tough 1.4 T-Jet iron block and sturdy C510 gearbox',
            'Brisk 7.4s sprint with loud pre-OPF exhaust soundtrack',
            'Strong collector interest in clean Turismo/Competizione specs'
          ],
          de: [
            'Kräftige 230 Nm Drehmoment am spontan ansprechenden IHI-Lader',
            'Oft mit Koni-FSD-Dämpfern, Leder oder Sabelt-Schalen',
            'Robuster 1.4 T-Jet Grauguss-Block und stabiles C510',
            'Flotte 7,4 s und ungefilterter Vor-OPF-Auspuffklang',
            'Starke Nachfrage nach sauberen Turismo/Competizione'
          ],
          ru: [
            'Сочные 230 Н·м момента с быстрой турбиной IHI',
            'Часто оснащается Koni FSD, кожей или ковшами Sabelt',
            'Крепкий чугунный блок T-Jet и коробка C510',
            'Разгон 7,4 с и громкий выхлоп без фильтра OPF',
            'Высокий интерес к чистым версиям Turismo/Competizione'
          ]
        },
        notableNegatives: {
          en: [
            'Pushed IHI turbo runs hotter than 135/140 tunes',
            'Pre-facelift infotainment feels dated next to Uconnect',
            'Tiny 185 L boot and cramped rear 2+2 seating',
            'Firm Koni suspension punishes broken city streets',
            'Zero roof load and zero towing homologation'
          ],
          de: [
            'Hoch gedrückter IHI-Lader läuft heißer als bei 135/140 PS',
            'Vor-Facelift-Multimedia wirkt neben Uconnect veraltet',
            'Kleiner 185-L-Kofferraum und enger 2+2-Fond',
            'Straffes Koni-Fahrwerk auf schlechten Straßen sehr hart',
            'Keine Dachlast und keine Anhängelast zugelassen'
          ],
          ru: [
            'Форсированный IHI сильнее греется под нагрузкой',
            'Старая мультимедиа уступает рестайлинговому Uconnect',
            'Багажник 185 л и тесный второй ряд',
            'Жёсткие амортизаторы Koni на разбитом асфальте',
            'Нет допуска на багажник крыши и прицеп'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L T-Jet IHI (312A3000)', de: '1.4L T-Jet IHI (312A3000)', ru: '1.4L T-Jet IHI (312A3000)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '0 kg',
          sprint0100: '7.4 s',
          topSpeed: '211 km/h',
          peakTorque: '230 Nm @ 3,000 rpm',
          passingPunch: { en: 'Ferocious · Max IHI Tune', de: 'Bissig · Stärkste IHI-Stufe', ru: 'Злой · Максимум для IHI' },
          realWorldFuel: '7.0–7.8 L/100km',
          tankRange: '35 L (~475 km)',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['High-Tune IHI T-Jet', 'Pre-OPF Sound'], de: ['Starker IHI T-Jet', 'Ohne OPF'], ru: ['Форсир. IHI T-Jet', 'Без фильтра OPF'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L 16V T-Jet Turbo (IHI RHF3-P)', de: '1.4L 16V T-Jet Turbo (IHI RHF3-P)', ru: '1.4L 16V T-Jet турбо (IHI RHF3-P)' } },
                  { k: 'engineCode', v: '312A3000' },
                  { k: 'displacement', v: '1,368 cc' },
                  { k: 'output', v: { en: '118 kW (160 HP)', de: '118 kW (160 PS)', ru: '118 кВт (160 л.с.)' } }
                ],
                note: { en: 'Factory peak tune for the compact IHI turbo — punchy mid-range with unfiltered pre-OPF acoustics.', de: 'Werksseitiges Leistungsmaximum für den IHI-Lader — starker Durchzug ohne OPF.', ru: 'Заводской пик мощности для турбины IHI с живым звуком без OPF.' }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Max-Boost IHI 595 — Huge Mid-Range Punch Before Garrett Arrived',
                strengths: ['230 Nm makes it feel faster in town than many bigger hot hatches.', 'Cast-iron block remains very durable with 10,000 km oil changes.'],
                watchouts: ['Hard-pushed IHI housings develop wastegate cracks faster than 135/140 HP tunes.', 'Timing belt kit due every 5 years / 120,000 km.'],
                beforeYouBuy: ['Verify timing belt date (max 5 years).', 'Check smooth full-boost pull without hesitation.', 'Inspect Koni FSD dampers for oil misting.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10,000 km synthetic oil & spark plugs', cost: '€180–€260', ifIgnored: 'Turbo heat wear', damageCost: '€950+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Timing belt kit, water pump & coolant (5 yrs)', cost: '€520–€740', ifIgnored: 'Belt snap destroys 16 valves', damageCost: '€2,400–€3,600' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Oil separator, breather hoses & gearbox oil', cost: '€260–€440', ifIgnored: 'Oil leaks or boost loss', damageCost: '€750+' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch, DMF & Koni damper check', cost: '€850–€1,350', ifIgnored: 'Slipping clutch or worn ride', damageCost: '€1,650+' },
                  { tier: 'red', km: '175,000–215,000 km / 12–15 yrs', action: 'IHI turbo housing check / Garrett upgrade', cost: '€950–€1,650', ifIgnored: 'Wastegate cracking', damageCost: '€2,000+' },
                  { tier: 'red', km: '215,000–250,000+ km / 15+ yrs', action: 'Head gasket, radiator & second belt kit', cost: '€950–€1,550', ifIgnored: 'Overheating or valve damage', damageCost: '€2,800+' }
                ]
              },
              de: {
                headline: 'Stärkster IHI-595 — brachialer Druck in der Mitte',
                strengths: ['230 Nm fühlen sich im Alltag überraschend aggressiv an.', 'Grauguss-Block bleibt mit 10.000-km-Ölwechseln sehr langlebig.'],
                watchouts: ['IHI-Abgasgehäuse reißt unter Dauerlast eher als bei 135/140 PS.', 'Zahnriemen strikt alle 5 Jahre wechseln.'],
                beforeYouBuy: ['Zahnriemen-Datum prüfen (max. 5 Jahre).', 'Vollen Ladedruck im 3. Gang testen.', 'Koni-FSD-Dämpfer auf Ölschwitzen kontrollieren.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10.000-km-Ölwechsel & Zündkerzen', cost: '180–260 €', ifIgnored: 'Turbo-Verschleiß', damageCost: '950 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zahnriemen, Wasserpumpe & Kühlmittel (5 J.)', cost: '520–740 €', ifIgnored: 'Riemenriss / Ventilschaden', damageCost: '2.400–3.600 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Ölabscheider, Schläuche & Getriebeöl', cost: '260–440 €', ifIgnored: 'Ölverlust oder Ladedruckleck', damageCost: '750 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplung, ZMS & Koni-Dämpfer', cost: '850–1.350 €', ifIgnored: 'Rutschende Kupplung', damageCost: '1.650 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 12–15 J.', action: 'IHI-Turbolader prüfen / Garrett-Umbau', cost: '950–1.650 €', ifIgnored: 'Risse / Druckverlust', damageCost: '2.000 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 15+ J.', action: 'Kühler, Dichtungen & zweiter Zahnriemen', cost: '950–1.550 €', ifIgnored: 'Überhitzung / Motorschaden', damageCost: '2.800 €+' }
                ]
              },
              ru: {
                headline: 'Пиковый IHI 595 — злая середина до появления Garrett',
                strengths: ['Момент 230 Н·м в городе ощущается ярче многих старших хэтчбеков.', 'Чугунный блок вынослив при замене масла раз в 10 тыс. км.'],
                watchouts: ['Корпус IHI сильнее подвержен трещинам при активной езде.', 'Ремень ГРМ меняется строго каждые 5 лет.'],
                beforeYouBuy: ['Проверьте замену ремня ГРМ (до 5 лет).', 'Убедитесь в ровном наддуве под нагрузкой.', 'Осмотрите амортизаторы Koni FSD на подтёки.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло каждые 10 тыс. км и свечи', cost: '€180–260', ifIgnored: 'Износ турбины от перегрева', damageCost: '€950+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Ремень ГРМ, помпа и антифриз (5 лет)', cost: '€520–740', ifIgnored: 'Обрыв ремня и загиб клапанов', damageCost: '€2 400–3 600' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Маслоотделитель, шланги и масло КПП', cost: '€260–440', ifIgnored: 'Утечки масла и наддува', damageCost: '€750+' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Сцепление, маховик и проверка Koni', cost: '€850–1 350', ifIgnored: 'Пробуксовка сцепления', damageCost: '€1 650+' },
                  { tier: 'red', km: '175–215 тыс. км / 12–15 лет', action: 'Ревизия турбины IHI / переход на Garrett', cost: '€950–1 650', ifIgnored: 'Трещины / падение наддува', damageCost: '€2 000+' },
                  { tier: 'red', km: '215–250+ тыс. км / 15+ лет', action: 'Радиатор, прокладки и второй ГРМ', cost: '€950–1 550', ifIgnored: 'Перегрев и ремонт ГБЦ', damageCost: '€2 800+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Tough C510 5-MT', 'Tuning-Proof Box'], de: ['Robuste C510 5-Gang', 'Tuning-tauglich'], ru: ['Крепкая C510 5-МКПП', 'Держит тюнинг'] } },
          buildQualityRust: { score: 6.4, badges: { en: ['Galvanized Shell', 'Door Handle Hinge'], de: ['Verzinkte Basis', 'Türgriff-Scharnier'], ru: ['Оцинковка кузова', 'Петли дверных ручек'] } },
          electronicsReliability: { score: 6.5, badges: { en: ['Simple CAN Bus', 'Tailgate Loom Risk'], de: ['Einfacher CAN-Bus', 'Heckklappen-Kabel'], ru: ['Простой CAN', 'Жгут багажника'] } },
          rideNoiseComfort: { score: 4.1, badges: { en: ['Stiff Koni FSD', 'Loud Exhaust Drone'], de: ['Straffe Koni-FSD', 'Kerniger Klang'], ru: ['Жёсткие Koni FSD', 'Громкий выхлоп'] } },
          interiorQualityFeatures: { score: 6.9, badges: { en: ['Leather / Sabelt Opt.', 'Boost Gauge Pod'], de: ['Leder / Sabelt Opt.', 'Ladedruck-Uhr'], ru: ['Кожа / Sabelt', 'Датчик наддува'] } },
          visibilityManeuverability: { score: 8.3, badges: { en: ['9.8m Turning', 'Compact Footprint'], de: ['9,8m Wendekreis', 'Sehr kompakt'], ru: ['Разворот 9,8м', 'Компактный кузов'] } },
          safetyProtection: { score: 6.2, badges: { en: ['7 Airbags', 'No Modern AEB'], de: ['7 Airbags', 'Ohne Notbrems'], ru: ['7 подушек', 'Без автотормоза'] } },
          passengerSpaceErgonomics: { score: 4.3, badges: { en: ['Tight 2+2 Rear', 'Bucket Seat Tight'], de: ['Enger 2+2-Fond', 'Schalen brauchen Platz'], ru: ['Тесный 2+2', 'Ковши едят место'] } },
          interiorBootSpace: { score: 3.8, badges: { en: ['185L Tiny Boot', '50/50 Fold'], de: ['185L Kofferraum', '50/50 Rückbank'], ru: ['Багажник 185 л', 'Спинка 50/50'] } },
          payloadTowing: { score: 2.1, badges: { en: ['0 kg Roof Load', '0 kg Towing'], de: ['0 kg Dachlast', '0 kg Zuglast'], ru: ['0 кг крыша', '0 кг прицеп'] } },
          accelerationOvertaking: { score: 7.9, badges: { en: ['7.4s 0–100 km/h', '211 km/h Top Speed'], de: ['7,4s 0–100 km/h', '211 km/h Vmax'], ru: ['7,4с до 100 км/ч', '211 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.1, badges: { en: ['230 Nm Turbo', 'Strong Mid-Range'], de: ['230 Nm Turbo', 'Kräftige Mitte'], ru: ['230 Н·м турбо', 'Мощная середина'] } },
          handlingAgility: { score: 8.2, badges: { en: ['Koni FSD Balance', '1,110 kg Weight'], de: ['Koni-FSD-Balance', '1.110 kg leicht'], ru: ['Баланс Koni FSD', '1 110 кг масса'] } },
          brakingPerformance: { score: 8.7, badges: { en: ['4× Disc Brakes', '~34.8m Stop'], de: ['4× Scheibenbremse', '~34,8m Bremsweg'], ru: ['4× дисковые', '~34,8м путь'] } },
          efficiencyFuel: { score: 6.2, badges: { en: ['7.0–7.8 L/100km', '~475 km Range'], de: ['7,0–7,8 L/100km', '~475 km Reichweite'], ru: ['7,0–7,8 л/100 км', '~475 км запас'] } },
          taxInsuranceNorm: { score: 6.6, badges: { en: ['Euro 5/6 Petrol', 'Hot-Hatch Ins.'], de: ['Euro 5/6 Benziner', 'Sport-Versicherung'], ru: ['Euro 5/6 бензин', 'Спорт-страховка'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Tough T-Jet Parts', '5-Yr Belt Kit'], de: ['Gute T-Jet-Teile', '5-J. Zahnriemen'], ru: ['Доступные детали', 'Ремень раз в 5 лет'] },
            repairGuide: {
              routine: [
                { when: { en: '120,000 km / 5 yrs', de: '120.000 km / 5 Jahre', ru: '120 000 км / 5 лет' }, action: { en: 'Timing belt kit & water pump replacement', de: 'Zahnriemen-Satz inkl. Wasserpumpe erneuern', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€520–€740' }
              ],
              critical: [
                { when: { en: '85,000–130,000 km', de: '85.000–130.000 km', ru: '85–130 тыс. км' }, action: { en: 'IHI turbo housing & breather hose inspection', de: 'IHI-Turbolader & Entlüftungsschläuche prüfen', ru: 'Проверка корпуса турбины IHI и патрубков' }, cost: '€320–€950', risk: { en: 'Hairline wastegate crack drops boost', de: 'Hitzeriss senkt Ladedruck spürbar', ru: 'Трещина снижает давление наддува' }, damage: '€1,500+' },
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'Outer door handle hinge & tailgate loom', de: 'Türgriff-Scharnier & Heckklappen-Kabel', ru: 'Петля ручки двери и жгут багажника' }, cost: '€150–€340', risk: { en: 'Broken handle or failed rear electrics', de: 'Griffbruch oder Elektrikausfall', ru: 'Сломанная ручка или сбой электрики' }, damage: '€450+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Strong Collector Floor', 'Pre-OPF Appeal'], de: ['Hoher Sammlerwert', 'Vor-OPF gefragt'], ru: ['Высокая ликвидность', 'Ценятся без OPF'] } }
        }
      },
      {
        id: '1.4-tjet-165',
        defaultGearboxId: '5-mt',
        gearboxes: [
          { id: '5-mt', isDefault: true },
          {
            id: '5-mta',
            estUsedPrice: '€17,400',
            specOverrides: { sprint0100: '7.4 s', topSpeed: '218 km/h', realWorldFuel: '7.0–7.8 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.0, badges: { en: ['7.4s 0–100 km/h', '218 km/h Top Speed'], de: ['7,4s 0–100 km/h', '218 km/h Vmax'], ru: ['7,4с до 100 км/ч', '218 км/ч макс.'] } },
              efficiencyFuel: { score: 6.2, badges: { en: ['7.0–7.8 L/100km', 'MTA Paddle Shift'], de: ['7,0–7,8 L/100km', 'MTA mit Wippen'], ru: ['7,0–7,8 л/100 км', 'Робот MTA'] } }
            }
          }
        ],
        buyerFitGroup: 'tjet-garrett',
        dossierGroup: 'abarth-chassis',
        fuelType: 'petrol',
        hp: 165,
        drivetrain: 'FWD',
        engineBadge: '1.4 T-Jet • 165 HP',
        engineSubLabel: {
          en: '1.4L Turbo Garrett (06/2016–07/2024) • 5-MT • 230 Nm',
          de: '1.4L Turbo Garrett (06/2016–07/2024) • 5-Gang • 230 Nm',
          ru: '1.4L турбо Garrett (06/2016–07/2024) • 5-МКПП • 230 Н·м'
        },
        originalMsrp: { en: '€24,500 New', de: '24.500 € Neu', ru: '€24 500 новый' },
        estUsedPrice: '€16,900',
        perkLabel: { en: 'Garrett GT1446 • Best Value Sweet Spot', de: 'Garrett GT1446 • Bester Preis-Leistungs-Tipp', ru: 'Garrett GT1446 • Лучшая цена/качество' },
        remarkablePositives: {
          en: [
            'Larger Garrett GT1446 turbo transforms top-end pull and tuning ceiling',
            'Facelift Turismo/F595 styling with Uconnect 7" and Koni FSD',
            'Robust iron-block T-Jet with zero direct-injection carbon',
            '218 km/h capability with effortless Stage 1 upside (~200 HP)',
            'Exceptionally strong resale value across Europe'
          ],
          de: [
            'Großer Garrett-GT1446-Lader für echten Druck bis in den Begrenzer',
            'Facelift Turismo/F595 mit Uconnect 7" und Koni-FSD-Dämpfern',
            'Robuster T-Jet Grauguss-Block ohne Verkokungsprobleme',
            '218 km/h Vmax und enormes Stage-1-Potenzial (~200 PS)',
            'Extrem starker Werterhalt in ganz Europa'
          ],
          ru: [
            'Большая турбина Garrett GT1446 мощно тянет до отсечки',
            'Рестайл Turismo/F595 с Uconnect 7" и амортизаторами Koni FSD',
            'Надёжный чугунный блок T-Jet без нагара на клапанах',
            'Максималка 218 км/ч и огромный потенциал Stage 1 (~200 л.с.)',
            'Очень высокая остаточная стоимость в Европе'
          ]
        },
        notableNegatives: {
          en: [
            'Slightly more turbo lag below 2,500 rpm than IHI models',
            'Tiny 185 L boot and cramped rear 2+2 seating',
            'Firm suspension and loud cabin without a 6th gear',
            'Lacks Competizione Brembo 4-piston calipers on Turismo',
            'Zero roof load and zero towing homologation'
          ],
          de: [
            'Leicht verzögertes Ansprechen unter 2.500 U/min gegenüber IHI',
            'Kleiner 185-L-Kofferraum und enger 2+2-Fond',
            'Straffes Fahrwerk und hohe Drehzahl ohne 6. Gang',
            'Turismo hat nicht die 4-Kolben-Brembo-Anlage des Competizione',
            'Keine Dachlast und keine Anhängelast zugelassen'
          ],
          ru: [
            'Небольшой лаг ниже 2 500 об/мин на фоне IHI',
            'Багажник 185 л и тесный второй ряд',
            'Жёсткая подвеска и шум без 6-й передачи',
            'В Turismo нет 4-поршневых Brembo от Competizione',
            'Нет допуска на багажник крыши и прицеп'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L T-Jet Garrett (312A3000)', de: '1.4L T-Jet Garrett (312A3000)', ru: '1.4L T-Jet Garrett (312A3000)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '0 kg',
          sprint0100: '7.3 s',
          topSpeed: '218 km/h',
          peakTorque: '230 Nm @ 3,000 rpm',
          passingPunch: { en: 'Strong · Garrett Top-End Pull', de: 'Stark · Garrett-Druck obenrum', ru: 'Мощный · Отличные верхи Garrett' },
          realWorldFuel: '7.0–7.8 L/100km',
          tankRange: '35 L (~475 km)',
          euroNorm: 'Euro 6 / 6d',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.5,
            badges: { en: ['Garrett GT1446', 'Iron-Block T-Jet'], de: ['Garrett GT1446', 'Grauguss T-Jet'], ru: ['Garrett GT1446', 'Чугунный T-Jet'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L 16V T-Jet Turbo (Garrett GT1446)', de: '1.4L 16V T-Jet Turbo (Garrett GT1446)', ru: '1.4L 16V T-Jet турбо (Garrett GT1446)' } },
                  { k: 'engineCode', v: '312A3000' },
                  { k: 'displacement', v: '1,368 cc' },
                  { k: 'output', v: { en: '121 kW (165 HP)', de: '121 kW (165 PS)', ru: '121 кВт (165 л.с.)' } }
                ],
                note: { en: 'Upgraded Garrett GT1446 turbo resists cracking far better than the IHI and unlocks big top-end power.', de: 'Der größere Garrett-GT1446-Lader ist deutlich standfester als der IHI und zieht obenrum brutal durch.', ru: 'Более крупная турбина Garrett GT1446 надёжнее IHI и открывает отличный потенциал верхов.' }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Garrett GT1446 Sweet Spot — Same Strong Turbo as the 180 HP Competizione',
                strengths: ['Garrett GT1446 turbo runs cooler and lasts longer than the smaller IHI units.', 'Unlocks easy, reliable ~195–205 HP on Stage 1 software without changing hardware.'],
                watchouts: ['Timing belt and water pump remain a strict 5-year / 120,000 km service item.', 'Check for documented 10,000 km oil changes and cooled-down turbo care.'],
                beforeYouBuy: ['Confirm timing belt invoice under 5 years.', 'Check full-boost smoothness from 3,000 to 6,000 rpm.', 'Ask whether stock software is still loaded (or check TÜV paperwork).'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10,000 km synthetic oil & spark plugs', cost: '€190–€270', ifIgnored: 'Turbo bearing wear', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Timing belt kit, water pump & coolant (5 yrs)', cost: '€540–€760', ifIgnored: 'Belt snap destroys 16 valves', damageCost: '€2,400–€3,600' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Oil separator, breather hoses & gearbox oil', cost: '€260–€440', ifIgnored: 'Oil leaks or boost loss', damageCost: '€750+' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch, DMF & Koni FSD dampers', cost: '€880–€1,380', ifIgnored: 'Slipping clutch under boost', damageCost: '€1,650+' },
                  { tier: 'red', km: '175,000–215,000 km / 12–15 yrs', action: 'Garrett turbo oil line & wastegate check', cost: '€650–€1,250', ifIgnored: 'Oil seepage or boost surge', damageCost: '€1,850+' },
                  { tier: 'red', km: '215,000–250,000+ km / 15+ yrs', action: 'Head gasket, radiator & second belt kit', cost: '€980–€1,600', ifIgnored: 'Overheating or valve damage', damageCost: '€2,900+' }
                ]
              },
              de: {
                headline: 'Garrett-GT1446-Geheimtipp — derselbe starke Lader wie im Competizione',
                strengths: ['Garrett GT1446 ist deutlich hitzefester und haltbarer als der kleine IHI-Lader.', 'Enormes Software-Potenzial auf rund 195–205 PS ohne Hardware-Umbau.'],
                watchouts: ['Zahnriemen und Wasserpumpe bleiben strikt alle 5 Jahre / 120.000 km fällig.', 'Auf belegte 10.000-km-Ölwechsel achten.'],
                beforeYouBuy: ['Zahnriemen-Datum (max. 5 Jahre) prüfen.', 'Durchzug von 3.000 bis 6.000 U/min testen.', 'Prüfen, ob Serien-Software oder eingetragenes Tuning vorliegt.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10.000-km-Ölwechsel & Zündkerzen', cost: '190–270 €', ifIgnored: 'Turbo-Lagerverschleiß', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zahnriemen, Wasserpumpe & Kühlmittel (5 J.)', cost: '540–760 €', ifIgnored: 'Riemenriss / Ventilschaden', damageCost: '2.400–3.600 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Ölabscheider, Schläuche & Getriebeöl', cost: '260–440 €', ifIgnored: 'Ölverlust oder Ladedruckleck', damageCost: '750 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplung, ZMS & Koni-FSD-Dämpfer', cost: '880–1.380 €', ifIgnored: 'Rutschende Kupplung', damageCost: '1.650 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 12–15 J.', action: 'Garrett-Ölleitung & Wastegate prüfen', cost: '650–1.250 €', ifIgnored: 'Ölschwitzen oder Druckverlust', damageCost: '1.850 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 15+ J.', action: 'Kühler, Dichtungen & zweiter Zahnriemen', cost: '980–1.600 €', ifIgnored: 'Überhitzung / Motorschaden', damageCost: '2.900 €+' }
                ]
              },
              ru: {
                headline: 'Оптимальный Garrett GT1446 — та же турбина, что у 180-сильного Competizione',
                strengths: ['Турбина Garrett GT1446 выносливее IHI и отлично держит температуру.', 'Легко и безопасно раскрывается до 195–205 л.с. на прошивке Stage 1.'],
                watchouts: ['Ремень ГРМ и помпу меняйте строго раз в 5 лет.', 'Проверяйте историю частой замены масла каждые 10 тыс. км.'],
                beforeYouBuy: ['Проверьте замену ремня ГРМ (до 5 лет).', 'Протестируйте ровную тягу с 3 000 до 6 000 об/мин.', 'Уточните, залита ли заводская прошивка.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло каждые 10 тыс. км и свечи', cost: '€190–270', ifIgnored: 'Износ турбины', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Ремень ГРМ, помпа и антифриз (5 лет)', cost: '€540–760', ifIgnored: 'Обрыв ремня и загиб клапанов', damageCost: '€2 400–3 600' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Маслоотделитель, шланги и масло КПП', cost: '€260–440', ifIgnored: 'Утечки масла и наддува', damageCost: '€750+' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Сцепление, маховик и Koni FSD', cost: '€880–1 380', ifIgnored: 'Пробуксовка сцепления', damageCost: '€1 650+' },
                  { tier: 'red', km: '175–215 тыс. км / 12–15 лет', action: 'Масляная линия и вестгейт Garrett', cost: '€650–1 250', ifIgnored: 'Подтёки или потеря наддува', damageCost: '€1 850+' },
                  { tier: 'red', km: '215–250+ тыс. км / 15+ лет', action: 'Радиатор, прокладки и второй ГРМ', cost: '€980–1 600', ifIgnored: 'Перегрев и ремонт ГБЦ', damageCost: '€2 900+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Tough C510 5-MT', 'Tuning-Proof Box'], de: ['Robuste C510 5-Gang', 'Tuning-tauglich'], ru: ['Крепкая C510 5-МКПП', 'Держит тюнинг'] } },
          buildQualityRust: { score: 6.9, badges: { en: ['Newer Facelift Age', 'Door Handle Hinge'], de: ['Jüngeres Facelift', 'Türgriff-Scharnier'], ru: ['Свежий рестайл', 'Петли дверных ручек'] } },
          electronicsReliability: { score: 6.8, badges: { en: ['Modern Uconnect', 'Tailgate Loom Risk'], de: ['Neues Uconnect', 'Heckklappen-Kabel'], ru: ['Свежий Uconnect', 'Жгут багажника'] } },
          rideNoiseComfort: { score: 4.3, badges: { en: ['Koni FSD Ride', 'Loud 5th-Gear Drone'], de: ['Straffe Koni-FSD', 'Laut im 5. Gang'], ru: ['Жёсткие Koni FSD', 'Шум на 5-й передаче'] } },
          interiorQualityFeatures: { score: 7.2, badges: { en: ['Leather / Uconnect 7"', 'Sport Cockpit'], de: ['Leder / Uconnect 7"', 'Sport-Cockpit'], ru: ['Кожа / Uconnect 7"', 'Спорт-кокпит'] } },
          visibilityManeuverability: { score: 8.3, badges: { en: ['9.8m Turning', 'Compact Footprint'], de: ['9,8m Wendekreis', 'Sehr kompakt'], ru: ['Разворот 9,8м', 'Компактный кузов'] } },
          safetyProtection: { score: 6.4, badges: { en: ['7 Airbags', 'No Modern AEB'], de: ['7 Airbags', 'Ohne Notbrems'], ru: ['7 подушек', 'Без автотормоза'] } },
          passengerSpaceErgonomics: { score: 4.4, badges: { en: ['Tight 2+2 Rear', 'High Seat Mount'], de: ['Enger 2+2-Fond', 'Hohe Sitzposition'], ru: ['Тесный 2+2', 'Высокая посадка'] } },
          interiorBootSpace: { score: 3.8, badges: { en: ['185L Tiny Boot', '50/50 Fold'], de: ['185L Kofferraum', '50/50 Rückbank'], ru: ['Багажник 185 л', 'Спинка 50/50'] } },
          payloadTowing: { score: 2.1, badges: { en: ['0 kg Roof Load', '0 kg Towing'], de: ['0 kg Dachlast', '0 kg Zuglast'], ru: ['0 кг крыша', '0 кг прицеп'] } },
          accelerationOvertaking: { score: 8.1, badges: { en: ['7.3s 0–100 km/h', '218 km/h Top Speed'], de: ['7,3s 0–100 km/h', '218 km/h Vmax'], ru: ['7,3с до 100 км/ч', '218 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.1, badges: { en: ['230 Nm Garrett', 'Strong Top-End'], de: ['230 Nm Garrett', 'Druck obenrum'], ru: ['230 Н·м Garrett', 'Мощные верхи'] } },
          handlingAgility: { score: 8.2, badges: { en: ['Koni FSD Balance', '1,110 kg Weight'], de: ['Koni-FSD-Balance', '1.110 kg leicht'], ru: ['Баланс Koni FSD', '1 110 кг масса'] } },
          brakingPerformance: { score: 8.7, badges: { en: ['4× Disc Brakes', '~34.8m Stop'], de: ['4× Scheibenbremse', '~34,8m Bremsweg'], ru: ['4× дисковые', '~34,8м путь'] } },
          efficiencyFuel: { score: 6.2, badges: { en: ['7.0–7.8 L/100km', '~475 km Range'], de: ['7,0–7,8 L/100km', '~475 km Reichweite'], ru: ['7,0–7,8 л/100 км', '~475 км запас'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 6d Petrol', 'Hot-Hatch Ins.'], de: ['Euro 6d Benziner', 'Sport-Versicherung'], ru: ['Euro 6d бензин', 'Спорт-страховка'] } },
          maintenanceRepairCosts: {
            score: 7.8,
            badges: { en: ['Garrett Durability', '5-Yr Belt Kit'], de: ['Standfester Garrett', '5-J. Zahnriemen'], ru: ['Крепкий Garrett', 'Ремень раз в 5 лет'] },
            repairGuide: {
              routine: [
                { when: { en: '120,000 km / 5 yrs', de: '120.000 km / 5 Jahre', ru: '120 000 км / 5 лет' }, action: { en: 'Timing belt kit & water pump replacement', de: 'Zahnriemen-Satz inkl. Wasserpumpe erneuern', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€540–€760' }
              ],
              critical: [
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'Outer door handle hinge & tailgate loom', de: 'Türgriff-Scharnier & Heckklappen-Kabel', ru: 'Петля ручки двери и жгут багажника' }, cost: '€150–€340', risk: { en: 'Broken handle or failed rear electrics', de: 'Griffbruch oder Elektrikausfall', ru: 'Сломанная ручка или сбой электрики' }, damage: '€450+' },
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Breather hose & oil separator service', de: 'Ölabscheider & Entlüftungsschläuche prüfen', ru: 'Маслоотделитель и патрубки вентиляции' }, cost: '€190–€340', risk: { en: 'Oil weeping or boost leaks', de: 'Ölschwitzen oder Ladedruckverlust', ru: 'Течи масла и потеря наддува' }, damage: '€650+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Sweet-Spot Resale', 'Fast Private Sale'], de: ['Bestes Preis-Wert', 'Sehr gefragt'], ru: ['Лучшая ликвидность', 'Быстрая продажа'] } }
        }
      },
      {
        id: '1.4-tjet-180',
        defaultGearboxId: '5-mt',
        gearboxes: [
          { id: '5-mt', isDefault: true },
          {
            id: '5-mta',
            estUsedPrice: '€19,900',
            specOverrides: { sprint0100: '6.9 s', topSpeed: '225 km/h', realWorldFuel: '7.2–8.0 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.4, badges: { en: ['6.9s 0–100 km/h', '225 km/h Top Speed'], de: ['6,9s 0–100 km/h', '225 km/h Vmax'], ru: ['6,9с до 100 км/ч', '225 км/ч макс.'] } },
              efficiencyFuel: { score: 6.0, badges: { en: ['7.2–8.0 L/100km', 'MTA Paddle Shift'], de: ['7,2–8,0 L/100km', 'MTA mit Wippen'], ru: ['7,2–8,0 л/100 км', 'Робот MTA'] } }
            }
          }
        ],
        buyerFitGroup: 'tjet-garrett',
        dossierGroup: 'abarth-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 180,
        drivetrain: 'FWD',
        engineBadge: '1.4 T-Jet • 180 HP',
        engineSubLabel: {
          en: '1.4L Turbo Garrett (03/2015–07/2024) • 5-MT • 250 Nm',
          de: '1.4L Turbo Garrett (03/2015–07/2024) • 5-Gang • 250 Nm',
          ru: '1.4L турбо Garrett (03/2015–07/2024) • 5-МКПП • 250 Н·м'
        },
        originalMsrp: { en: '€27,900 New', de: '27.900 € Neu', ru: '€27 900 новый' },
        estUsedPrice: '€19,500',
        perkLabel: { en: 'Competizione Flagship • Brembo & Record Monza', de: 'Competizione · Brembo & Record Monza', ru: 'Флагман Competizione · Brembo и Monza' },
        remarkablePositives: {
          en: [
            'Blistering 6.7s sprint and 225 km/h from Garrett GT1446',
            '4-piston Brembo brakes, Koni FSD, and Sabelt buckets standard',
            'Iconic quad Record Monza exhaust delivers huge drama',
            'Tough iron-block 1.4 T-Jet and reinforced C510 manual',
            'Blue-chip future-classic resale demand across Europe'
          ],
          de: [
            'Brachiale 6,7 s auf 100 km/h und 225 km/h per Garrett GT1446',
            '4-Kolben-Brembo, Koni FSD und Sabelt-Schalen serienmäßig',
            'Legendäre 4-Rohr-Record-Monza mit unvergleichlichem Sound',
            'Robuster 1.4 T-Jet Grauguss-Block und stabiles C510',
            'Extrem wertstabiler künftiger Klassiker in ganz Europa'
          ],
          ru: [
            'Взрывные 6,7 с до 100 км/ч и 225 км/ч на турбине Garrett GT1446',
            '4-поршневые Brembo, Koni FSD и ковши Sabelt в базе',
            'Легендарный 4-трубный выхлоп Record Monza с ярким звуком',
            'Крепкий чугунный блок T-Jet и усиленная механика C510',
            'Коллекционный спрос и отличная сохранность цены'
          ]
        },
        notableNegatives: {
          en: [
            'Stiffest everyday ride — harsh on broken city cobbles',
            'Pricier 305 mm Brembo front rotors and 17" UHP tyres',
            'Tiny 185 L boot and cramped rear 2+2 seating',
            'Short 5th gear makes 130+ km/h motorway cruising loud',
            'Record Monza exhaust valves seize without periodic care'
          ],
          de: [
            'Sehr hartes Fahrwerk auf Kopfsteinpflaster und Querfugen',
            'Teurere 305-mm-Brembo-Scheiben und 17"-Sportreifen',
            'Kleiner 185-L-Kofferraum und enger 2+2-Fond',
            'Kurzer 5. Gang sorgt ab 130 km/h für hohe Drehzahl & Lärm',
            'Record-Monza-Auspuffklappe rostet ohne Pflege fest'
          ],
          ru: [
            'Самая жёсткая подвеска — не любит разбитый город',
            'Дороже передние диски Brembo 305 мм и шины 17"',
            'Багажник 185 л и тесный второй ряд',
            'Короткая 5-я передача шумит на скорости 130+ км/ч',
            'Клапан Record Monza закисает без регулярной смазки'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L T-Jet Garrett (312A3000)', de: '1.4L T-Jet Garrett (312A3000)', ru: '1.4L T-Jet Garrett (312A3000)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          brakeSetup: '@discsPerf',
          braking1000: '~33.8 m',
          towingBraked: '0 kg',
          sprint0100: '6.7 s',
          topSpeed: '225 km/h',
          peakTorque: '250 Nm @ 3,000 rpm',
          passingPunch: { en: 'Explosive · Full Garrett Punch', de: 'Explosiv · Voller Garrett-Druck', ru: 'Взрывной · Полный заряд Garrett' },
          realWorldFuel: '7.2–8.0 L/100km',
          tankRange: '35 L (~460 km)',
          euroNorm: 'Euro 6 / 6d',
          taxInsurance: '@tierModHigh',
          timingDrive: '@belt',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.4,
            badges: { en: ['Garrett GT1446', 'Iron-Block T-Jet'], de: ['Garrett GT1446', 'Grauguss T-Jet'], ru: ['Garrett GT1446', 'Чугунный T-Jet'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L 16V T-Jet Turbo (Garrett GT1446)', de: '1.4L 16V T-Jet Turbo (Garrett GT1446)', ru: '1.4L 16V T-Jet турбо (Garrett GT1446)' } },
                  { k: 'engineCode', v: '312A3000' },
                  { k: 'displacement', v: '1,368 cc' },
                  { k: 'output', v: { en: '132 kW (180 HP)', de: '132 kW (180 PS)', ru: '132 кВт (180 л.с.)' } }
                ],
                note: { en: 'Signature Competizione calibration pairing iron-block port injection with the big Garrett GT1446 turbo.', de: 'Competizione-Abstimmung mit robustem Grauguss-Block und großem Garrett-GT1446-Lader.', ru: 'Фирменная настройка Competizione: чугунный блок и крупная турбина Garrett GT1446.' }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Competizione 180 — Iconic Hardware & Iron-Block Turbo Reliability',
                strengths: ['Big Garrett GT1446 turbo, Brembo 4-piston calipers, and Sabelt seats come straight from the factory.', 'No direct-injection carbon buildup; iron block loves enthusiastic driving when oil is changed every 10k km.'],
                watchouts: ['Timing belt and water pump strictly every 5 years / 120,000 km.', 'Seized Record Monza exhaust valves and pricier floating Brembo rotors add upkeep cost.'],
                beforeYouBuy: ['Verify timing belt & water pump invoice is under 5 years old.', 'Test Record Monza exhaust valve movement and inspect Brembo rotor lips.', 'Check Sabelt seat bolsters and lower front bumper for track/curb wear.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10,000 km synthetic oil, spark plugs & valve grease', cost: '€210–€310', ifIgnored: 'Seized Monza valve & turbo wear', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Timing belt kit, water pump & Brembo pad check', cost: '€580–€880', ifIgnored: 'Belt snap destroys 16 valves', damageCost: '€2,400–€3,600' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Brembo 305 mm discs, oil separator & gearbox oil', cost: '€680–€1,150', ifIgnored: 'Warped discs or oil leaks', damageCost: '€1,450+' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch, DMF & Koni FSD dampers', cost: '€920–€1,450', ifIgnored: 'Slipping clutch under 250 Nm+', damageCost: '€1,800+' },
                  { tier: 'red', km: '175,000–215,000 km / 12–15 yrs', action: 'Garrett turbo oil line & Record Monza valve/box', cost: '€750–€1,450', ifIgnored: 'Boost loss or corroded exhaust', damageCost: '€2,100+' },
                  { tier: 'red', km: '215,000–250,000+ km / 15+ yrs', action: 'Head gasket, radiator & second belt kit', cost: '€980–€1,650', ifIgnored: 'Overheating or valve damage', damageCost: '€2,900+' }
                ]
              },
              de: {
                headline: 'Competizione 180 — Ikonen-Technik mit robuster Turbo-Substanz',
                strengths: ['Garrett GT1446, 4-Kolben-Brembo und Sabelt-Schalen ab Werk.', 'Keine DI-Verkokung; Grauguss-Block steckt sportliche Fahrweise bei 10tkm-Öl locker weg.'],
                watchouts: ['Zahnriemen und Wasserpumpe strikt alle 5 Jahre / 120.000 km wechseln.', 'Record-Monza-Klappe und teurere Brembo-Scheiben im Budget einplanen.'],
                beforeYouBuy: ['Zahnriemen-Rechnung (max. 5 Jahre) prüfen.', 'Record-Monza-Klappe und Brembo-Scheiben auf Verschleiß prüfen.', 'Sabelt-Wangen und Frontsplitter auf Gebrauchsspuren kontrollieren.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10.000-km-Ölwechsel, Kerzen & Klappe pflegen', cost: '210–310 €', ifIgnored: 'Feste Klappe / Turbo-Verschleiß', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zahnriemen, Wasserpumpe & Bremsbeläge', cost: '580–880 €', ifIgnored: 'Riemenriss / Ventilschaden', damageCost: '2.400–3.600 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Brembo 305-mm-Scheiben, Ölabscheider & Getriebeöl', cost: '680–1.150 €', ifIgnored: 'Verzogene Scheiben / Ölverlust', damageCost: '1.450 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplung, ZMS & Koni-FSD-Dämpfer', cost: '920–1.450 €', ifIgnored: 'Rutschende Kupplung', damageCost: '1.800 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 12–15 J.', action: 'Garrett-Ölleitung & Record Monza erneuern', cost: '750–1.450 €', ifIgnored: 'Ladedruckverlust / Rostauspuff', damageCost: '2.100 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 15+ J.', action: 'Kühler, Dichtungen & zweiter Zahnriemen', cost: '980–1.650 €', ifIgnored: 'Überhitzung / Motorschaden', damageCost: '2.900 €+' }
                ]
              },
              ru: {
                headline: 'Competizione 180 — культовое железо и неубиваемый чугунный блок',
                strengths: ['Garrett GT1446, 4-поршневые Brembo и ковши Sabelt прямо с завода.', 'Без нагара прямого впрыска; любит активную езду при замене масла раз в 10 тыс. км.'],
                watchouts: ['Ремень ГРМ и помпу меняйте строго каждые 5 лет.', 'Учитывайте цену дисков Brembo 305 мм и уход за клапаном Record Monza.'],
                beforeYouBuy: ['Проверьте замену ремня ГРМ (до 5 лет).', 'Осмотрите заслонку Record Monza и кромку дисков Brembo.', 'Проверьте боковины ковшей Sabelt и нижнюю губу бампера.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло 10 тыс. км, свечи и смазка клапана', cost: '€210–310', ifIgnored: 'Закисший клапан / износ турбины', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Ремень ГРМ, помпа и колодки Brembo', cost: '€580–880', ifIgnored: 'Обрыв ремня и загиб клапанов', damageCost: '€2 400–3 600' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Диски Brembo 305 мм, маслоотделитель и масло КПП', cost: '€680–1 150', ifIgnored: 'Перегрев дисков / течи масла', damageCost: '€1 450+' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Сцепление, маховик и Koni FSD', cost: '€920–1 450', ifIgnored: 'Пробуксовка сцепления', damageCost: '€1 800+' },
                  { tier: 'red', km: '175–215 тыс. км / 12–15 лет', action: 'Масляная линия Garrett и выхлоп Monza', cost: '€750–1 450', ifIgnored: 'Потеря наддува / коррозия выхлопа', damageCost: '€2 100+' },
                  { tier: 'red', km: '215–250+ тыс. км / 15+ лет', action: 'Радиатор, прокладки и второй ГРМ', cost: '€980–1 650', ifIgnored: 'Перегрев и ремонт ГБЦ', damageCost: '€2 900+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Tough C510 5-MT', 'Tuning-Proof Box'], de: ['Robuste C510 5-Gang', 'Tuning-tauglich'], ru: ['Крепкая C510 5-МКПП', 'Держит тюнинг'] } },
          buildQualityRust: { score: 6.9, badges: { en: ['Galvanized Shell', 'Monza Valve Rust'], de: ['Verzinkte Basis', 'Monza-Klappenrost'], ru: ['Оцинковка кузова', 'Клапан Monza'] } },
          electronicsReliability: { score: 6.8, badges: { en: ['Modern Uconnect', 'Tailgate Loom Risk'], de: ['Neues Uconnect', 'Heckklappen-Kabel'], ru: ['Свежий Uconnect', 'Жгут багажника'] } },
          rideNoiseComfort: { score: 3.8, badges: { en: ['Stiffest Koni Ride', 'Loud Quad Monza'], de: ['Sehr hartes Koni', 'Laute 4-Rohr-Monza'], ru: ['Очень жёсткий', 'Громкий Monza'] } },
          interiorQualityFeatures: { score: 7.4, badges: { en: ['Sabelt Buckets', 'Alcantara / Carbon'], de: ['Sabelt-Schalen', 'Alcantara / Carbon'], ru: ['Ковши Sabelt', 'Алькантара / карбон'] } },
          visibilityManeuverability: { score: 8.3, badges: { en: ['9.8m Turning', 'Compact Footprint'], de: ['9,8m Wendekreis', 'Sehr kompakt'], ru: ['Разворот 9,8м', 'Компактный кузов'] } },
          safetyProtection: { score: 6.5, badges: { en: ['7 Airbags', 'Brembo Stopping'], de: ['7 Airbags', 'Brembo-Sicherheit'], ru: ['7 подушек', 'Тормоза Brembo'] } },
          passengerSpaceErgonomics: { score: 4.1, badges: { en: ['Tight 2+2 Rear', 'Sabelt Eats Space'], de: ['Enger 2+2-Fond', 'Schalen eng hinten'], ru: ['Тесный 2+2', 'Ковши крадут место'] } },
          interiorBootSpace: { score: 3.8, badges: { en: ['185L Tiny Boot', '50/50 Fold'], de: ['185L Kofferraum', '50/50 Rückbank'], ru: ['Багажник 185 л', 'Спинка 50/50'] } },
          payloadTowing: { score: 2.1, badges: { en: ['0 kg Roof Load', '0 kg Towing'], de: ['0 kg Dachlast', '0 kg Zuglast'], ru: ['0 кг крыша', '0 кг прицеп'] } },
          accelerationOvertaking: { score: 8.6, badges: { en: ['6.7s 0–100 km/h', '225 km/h Top Speed'], de: ['6,7s 0–100 km/h', '225 km/h Vmax'], ru: ['6,7с до 100 км/ч', '225 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.4, badges: { en: ['250 Nm Garrett', 'Explosive Pull'], de: ['250 Nm Garrett', 'Explosiver Druck'], ru: ['250 Н·м Garrett', 'Взрывная тяга'] } },
          handlingAgility: { score: 8.4, badges: { en: ['Koni FSD + Grip', '1,110 kg Weight'], de: ['Koni FSD + Grip', '1.110 kg leicht'], ru: ['Koni FSD + зацеп', '1 110 кг масса'] } },
          brakingPerformance: { score: 9.6, badges: { en: ['4-Piston Brembo', '~33.8m Stop'], de: ['4-Kolben Brembo', '~33,8m Bremsweg'], ru: ['4-порш. Brembo', '~33,8м путь'] } },
          efficiencyFuel: { score: 6.0, badges: { en: ['7.2–8.0 L/100km', '~460 km Range'], de: ['7,2–8,0 L/100km', '~460 km Reichweite'], ru: ['7,2–8,0 л/100 км', '~460 км запас'] } },
          taxInsuranceNorm: { score: 6.4, badges: { en: ['Euro 6d Petrol', 'Higher Sport Ins.'], de: ['Euro 6d Benziner', 'Hohe Sport-Klasse'], ru: ['Euro 6d бензин', 'Высокая страховка'] } },
          maintenanceRepairCosts: {
            score: 7.3,
            badges: { en: ['Brembo Rotor Cost', '5-Yr Belt Kit'], de: ['Teure Brembo-Teile', '5-J. Zahnriemen'], ru: ['Дорогие Brembo', 'Ремень раз в 5 лет'] },
            repairGuide: {
              routine: [
                { when: { en: '120,000 km / 5 yrs', de: '120.000 km / 5 Jahre', ru: '120 000 км / 5 лет' }, action: { en: 'Timing belt kit & water pump replacement', de: 'Zahnriemen-Satz inkl. Wasserpumpe erneuern', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€540–€760' },
                { when: { en: '20,000 km / 1 yr', de: '20.000 km / 1 Jahr', ru: '20 000 км / 1 год' }, action: { en: 'Record Monza exhaust valve clean & grease', de: 'Record-Monza-Klappe reinigen & schmieren', ru: 'Чистка и смазка клапана Record Monza' }, cost: '€60–€120' }
              ],
              critical: [
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'Outer door handle hinge & tailgate loom', de: 'Türgriff-Scharnier & Heckklappen-Kabel', ru: 'Петля ручки двери и жгут багажника' }, cost: '€150–€340', risk: { en: 'Broken handle or failed rear electrics', de: 'Griffbruch oder Elektrikausfall', ru: 'Сломанная ручка или сбой электрики' }, damage: '€450+' },
                { when: { en: '50,000–90,000 km', de: '50.000–90.000 km', ru: '50–90 тыс. км' }, action: { en: '305 mm Brembo floating front rotors & pads', de: '305-mm-Brembo-Scheiben vorn & Beläge', ru: 'Передние диски Brembo 305 мм и колодки' }, cost: '€580–€950', risk: { en: 'Severe vibration under braking', de: 'Starkes Lenkradflattern beim Bremsen', ru: 'Вибрации и падение торможения' }, damage: '€1,150+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Future Classic Icon', 'Blue-Chip Floor'], de: ['Klassiker-Status', 'Top Werterhalt'], ru: ['Будущая классика', 'Топ-ликвидность'] } }
        }
      },
      {
        id: '1.4-tjet-190',
        defaultGearboxId: '5-mt',
        gearboxes: [
          { id: '5-mt', isDefault: true },
          {
            id: '5-dogring',
            estUsedPrice: '€44,500',
            specOverrides: { sprint0100: '5.9 s', topSpeed: '230 km/h', realWorldFuel: '7.6–8.6 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 9.1, badges: { en: ['5.9s 0–100 km/h', '230 km/h Top Speed'], de: ['5,9s 0–100 km/h', '230 km/h Vmax'], ru: ['5,9с до 100 км/ч', '230 км/ч макс.'] } },
              efficiencyFuel: { score: 5.5, badges: { en: ['7.6–8.6 L/100km', 'Dog-Ring + LSD'], de: ['7,6–8,6 L/100km', 'Klauen + Sperre'], ru: ['7,6–8,6 л/100 км', 'Кулачк. + LSD'] } }
            }
          }
        ],
        buyerFitGroup: 'tjet-garrett',
        dossierGroup: 'abarth-chassis',
        fuelType: 'petrol',
        hp: 190,
        drivetrain: 'FWD',
        engineBadge: '1.4 T-Jet • 190 HP',
        engineSubLabel: {
          en: '1.4L Turbo Garrett (06/2014–12/2017) • 5-MT • 250 Nm',
          de: '1.4L Turbo Garrett (06/2014–12/2017) • 5-Gang • 250 Nm',
          ru: '1.4L турбо Garrett (06/2014–12/2017) • 5-МКПП • 250 Н·м'
        },
        originalMsrp: { en: '€40,500 New', de: '40.500 € Neu', ru: '€40 500 новый' },
        estUsedPrice: '€34,500',
        perkLabel: { en: '695 Biposto • Stripped Collector Beast', de: '695 Biposto · Kompromissloser Sammler', ru: '695 Biposto · Редкий коллекционный зверь' },
        remarkablePositives: {
          en: [
            'Blistering 5.9s sprint in a stripped 997 kg featherweight shell',
            'Akrapovič titanium exhaust, OZ 18" wheels & extreme Brembo kit',
            'Optional exposed Bacci Romano dog-ring gearbox with LSD',
            'Rear seats deleted with titanium roll bar for pure focus',
            'Blue-chip limited collector appreciation across Europe'
          ],
          de: [
            'Brutale 5,9 s auf 100 km/h bei nur 997 kg Leergewicht',
            'Akrapovič-Titananlage, 18"-OZ-Felgen & große Brembo-Bremse',
            'Optionales offenes Bacci-Romano-Klauengetriebe mit Sperre',
            'Entfallene Rückbank mit Titan-Überrollbügel für puren Fokus',
            'Extrem wertbeständiges Sammler- und Liebhaberfahrzeug'
          ],
          ru: [
            'Безумные 5,9 с до 100 км/ч при массе всего 997 кг',
            'Титановый выхлоп Akrapovič, диски OZ 18" и тормоза Brembo',
            'Опциональная открытая кулиса Bacci Romano с LSD',
            'Демонтированный задний ряд и титановая дуга безопасности',
            'Коллекционная редкость с отличным ростом цены'
          ]
        },
        notableNegatives: {
          en: [
            'Strictly 2-seat cockpit — zero rear seats and fixed windows option',
            'Unforgiving race-grade coilover ride & extreme cabin noise',
            'Rare dog-ring gearbox requires skill and frequent oil swaps',
            'Steep €34k–€45k collector entry price and expensive parts',
            'Zero roof load, zero towing, minimal daily comfort'
          ],
          de: [
            'Reiner Zweisitzer — keine Rückbank, teils feste Makrolon-Scheiben',
            'Knüppelhartes Gewindefahrwerk und extremer Innenraum-Lärm',
            'Seltenes Klauengetriebe fordert Übung und häufiges Spezialöl',
            'Hohes Preisniveau (34–45 T€) und teure Spezialteile',
            'Keine Dach-/Anhängelast und kaum Alltagskomfort'
          ],
          ru: [
            'Строго 2 места — заднего ряда нет, бывают пластиковые окна',
            'Экстремально жёсткая подвеска и очень шумный салон',
            'Кулачковая КПП требует навыка и частой смены масла',
            'Высокая цена входа (€34–45 тыс.) и дорогие редкие детали',
            'Нет багажника крыши, прицепа и бытового комфорта'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L T-Jet 695 Biposto (312A3000)', de: '1.4L T-Jet 695 Biposto (312A3000)', ru: '1.4L T-Jet 695 Biposto (312A3000)' },
          forcedInduction: '@turbo',
          injection: '@port',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          brakeSetup: '@discsPerf',
          braking1000: '~33.2 m',
          towingBraked: '0 kg',
          sprint0100: '5.9 s',
          topSpeed: '230 km/h',
          peakTorque: '250 Nm @ 3,000 rpm',
          passingPunch: { en: 'Savage · 997 kg Featherweight', de: 'Brachial · 997 kg Leichtgewicht', ru: 'Дикий · Масса 997 кг' },
          realWorldFuel: '7.5–8.5 L/100km',
          tankRange: '35 L (~440 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@belt',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.3,
            badges: { en: ['Garrett GT1446', '997 kg 695 Spec'], de: ['Garrett GT1446', '997 kg 695-Spec'], ru: ['Garrett GT1446', '695 · 997 кг'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L 16V T-Jet Biposto (Garrett GT1446)', de: '1.4L 16V T-Jet Biposto (Garrett GT1446)', ru: '1.4L 16V T-Jet Biposto (Garrett GT1446)' } },
                  { k: 'engineCode', v: '312A3000' },
                  { k: 'displacement', v: '1,368 cc' },
                  { k: 'output', v: { en: '140 kW (190 HP)', de: '140 kW (190 PS)', ru: '140 кВт (190 л.с.)' } }
                ],
                note: { en: 'Highest factory 312 T-Jet tune with larger intercooler, titanium Akrapovič exhaust, and stripped 997 kg body.', de: 'Stärkste Werksstufe im 312 mit großem Ladeluftkühler, Titan-Auspuff und 997 kg Kampfgewicht.', ru: 'Пиковая заводская версия 312 с увеличенным интеркулером, титаном и весом 997 кг.' }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: '695 Biposto — Stripped Street-Legal Motorsport Collector Icon',
                strengths: ['997 kg weight with 190 HP delivers supercar-baiting B-road pace.', 'Same ultra-tough cast-iron T-Jet block and Garrett GT1446 turbo core.'],
                watchouts: ['Hard-used track cars wear Brembo discs, coilovers, and dog-ring synchronizer dogs.', 'Original carbon, Akrapovič, and Makrolon parts are extremely expensive to replace.'],
                beforeYouBuy: ['Verify original chassis numbers and undamaged carbon/titanium hardware.', 'Inspect complete service book including 5-year belt kit and dog-ring oil.', 'Check underbody and jacking points for heavy circuit kerbing.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10k oil, dog-ring oil & brake fluid flush', cost: '€280–€420', ifIgnored: 'Dog-ring / bearing wear', damageCost: '€1,800+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Timing belt kit, water pump & coilover check', cost: '€640–€980', ifIgnored: 'Belt snap destroys 16 valves', damageCost: '€2,600–€3,800' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Brembo floating rotors, hoses & gearbox oil', cost: '€850–€1,450', ifIgnored: 'Fade or oil leaks', damageCost: '€1,900+' },
                  { tier: 'orange', km: '130,000–175,000 km / 9–12 yrs', action: 'Clutch, DMF & Extreme Shox coilover rebuild', cost: '€1,400–€2,200', ifIgnored: 'Slipping clutch / worn damping', damageCost: '€2,800+' },
                  { tier: 'red', km: '175,000–215,000 km / 12–15 yrs', action: 'Dog-ring rebuild / Garrett turbo overhaul', cost: '€1,900–€3,400', ifIgnored: 'Gear pop-out or boost drop', damageCost: '€4,200+' },
                  { tier: 'red', km: '215,000–250,000+ km / 15+ yrs', action: 'Full top-end inspection & second belt kit', cost: '€1,200–€1,900', ifIgnored: 'Valve or cooling failure', damageCost: '€3,400+' }
                ]
              },
              de: {
                headline: '695 Biposto — straßenzugelassene Motorsport-Ikone',
                strengths: ['997 kg auf 190 PS liefern atemberaubende Landstraßen-Performance.', 'Gleicher unverwüstlicher Grauguss-T-Jet mit Garrett GT1446.'],
                watchouts: ['Hart genutzte Fahrzeuge auf der Rennstrecke verschleißen Brembo, Fahrwerk und Klauen.', 'Carbon-, Akrapovič- und Makrolon-Teile sind extrem teuer im Ersatz.'],
                beforeYouBuy: ['Echtheit und unbeschädigte Original-Carbon-/Titan-Teile prüfen.', '5-Jahres-Zahnriemen und häufige Getriebeölwechsel belegen lassen.', 'Unterboden und Schweller auf Aufsetzer checken.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10tkm-Öl, Klauen-Getriebeöl & Bremsflüssigkeit', cost: '280–420 €', ifIgnored: 'Klauen- / Lagerverschleiß', damageCost: '1.800 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zahnriemen, Wasserpumpe & Fahrwerks-Check', cost: '640–980 €', ifIgnored: 'Riemenriss / Ventilschaden', damageCost: '2.600–3.800 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Brembo-Scheiben, Schläuche & Getriebeöl', cost: '850–1.450 €', ifIgnored: 'Fading oder Ölverlust', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 9–12 J.', action: 'Kupplung, ZMS & Extreme-Shox-Revision', cost: '1.400–2.200 €', ifIgnored: 'Rutschende Kupplung', damageCost: '2.800 €+' },
                  { tier: 'red', km: '175.000–215.000 km / 12–15 J.', action: 'Klauen-Revision / Garrett-Überholung', cost: '1.900–3.400 €', ifIgnored: 'Getriebeschaden / Druckverlust', damageCost: '4.200 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 15+ J.', action: 'Zweiter Zahnriemen & Kühlungs-Check', cost: '1.200–1.900 €', ifIgnored: 'Überhitzung / Motorschaden', damageCost: '3.400 €+' }
                ]
              },
              ru: {
                headline: '695 Biposto — дорожный гоночный болид и коллекционная икона',
                strengths: ['Масса 997 кг и 190 л.с. дают ураганную динамику на серпантине.', 'Тот же сверхнадёжный чугунный T-Jet с Garrett GT1446.'],
                watchouts: ['Трековые экземпляры быстро расходуют Brembo, подвеску и кулачки КПП.', 'Оригинальный карбон, титан Akrapovič и окна Makrolon стоят очень дорого.'],
                beforeYouBuy: ['Проверьте оригинальность карбона и титана без повреждений.', 'Сверьте замену ремня ГРМ и масла КПП.', 'Осмотрите днище и пороги на следы поребриков.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло 10 тыс. км, масло КПП и тормозная жидкость', cost: '€280–420', ifIgnored: 'Износ кулачков / подшипников', damageCost: '€1 800+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Ремень ГРМ, помпа и проверка койловеров', cost: '€640–980', ifIgnored: 'Обрыв ремня и загиб клапанов', damageCost: '€2 600–3 800' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Составные диски Brembo, шланги и масло', cost: '€850–1 450', ifIgnored: 'Перегрев тормозов', damageCost: '€1 900+' },
                  { tier: 'orange', km: '130–175 тыс. км / 9–12 лет', action: 'Сцепление, маховик и ребилд подвески', cost: '€1 400–2 200', ifIgnored: 'Пробуксовка сцепления', damageCost: '€2 800+' },
                  { tier: 'red', km: '175–215 тыс. км / 12–15 лет', action: 'Ребилд кулачковой КПП и Garrett', cost: '€1 900–3 400', ifIgnored: 'Поломка КПП / потеря наддува', damageCost: '€4 200+' },
                  { tier: 'red', km: '215–250+ тыс. км / 15+ лет', action: 'Второй ремень ГРМ и ревизия охлаждения', cost: '€1 200–1 900', ifIgnored: 'Перегрев и ремонт ГБЦ', damageCost: '€3 400+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['C510 / Dog-Ring Opt.', 'LSD Available'], de: ['C510 / Klauen Opt.', 'Sperre verfügbar'], ru: ['C510 / Кулачковая', 'Опция LSD'] } },
          buildQualityRust: { score: 7.0, badges: { en: ['Stripped 997 kg', 'Carbon/Titan Trim'], de: ['997 kg Leichtbau', 'Carbon/Titan'], ru: ['997 кг вес', 'Карбон / титан'] } },
          electronicsReliability: { score: 7.0, badges: { en: ['Minimalist Spec', 'Simple CAN Bus'], de: ['Minimalistisch', 'Einfacher CAN'], ru: ['Минимум опций', 'Простой CAN'] } },
          rideNoiseComfort: { score: 2.8, badges: { en: ['Race Coilovers', 'No Sound Deadening'], de: ['Rennfahrwerk', 'Ohne Dämmung'], ru: ['Гоночная подвеска', 'Без шумоизоляции'] } },
          interiorQualityFeatures: { score: 7.2, badges: { en: ['Titanium Roll Bar', 'Sabelt Carbon Opt.'], de: ['Titan-Bügel', 'Sabelt Carbon'], ru: ['Титановая дуга', 'Ковши Sabelt'] } },
          visibilityManeuverability: { score: 8.2, badges: { en: ['9.8m Turning', 'Compact Footprint'], de: ['9,8m Wendekreis', 'Sehr kompakt'], ru: ['Разворот 9,8м', 'Компактный кузов'] } },
          safetyProtection: { score: 6.4, badges: { en: ['Roll Bar / 4-Pt Opt.', 'Brembo Stopping'], de: ['Bügel / 4-Punkt Opt.', 'Brembo-Anlage'], ru: ['Дуга / 4-точечн.', 'Тормоза Brembo'] } },
          passengerSpaceErgonomics: { score: 2.4, badges: { en: ['Strictly 2-Seater', 'Rear Seats Deleted'], de: ['Reiner Zweisitzer', 'Ohne Rückbank'], ru: ['Строго 2 места', 'Нет заднего ряда'] } },
          interiorBootSpace: { score: 3.8, badges: { en: ['Open Rear Bay', 'Zero Rear Bench'], de: ['Offener Fondraum', 'Keine Rückbank'], ru: ['Свободный тыл', 'Без сидений'] } },
          payloadTowing: { score: 2.1, badges: { en: ['0 kg Roof Load', '0 kg Towing'], de: ['0 kg Dachlast', '0 kg Zuglast'], ru: ['0 кг крыша', '0 кг прицеп'] } },
          accelerationOvertaking: { score: 9.1, badges: { en: ['5.9s 0–100 km/h', '230 km/h Top Speed'], de: ['5,9s 0–100 km/h', '230 km/h Vmax'], ru: ['5,9с до 100 км/ч', '230 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.4, badges: { en: ['250 Nm / 997 kg', 'Savage Pull'], de: ['250 Nm / 997 kg', 'Brachialer Druck'], ru: ['250 Н·м / 997 кг', 'Дикая тяга'] } },
          handlingAgility: { score: 9.0, badges: { en: ['997 kg Razor Edge', 'Extreme Shox'], de: ['997 kg messerscharf', 'Extreme Shox'], ru: ['997 кг острый', 'Extreme Shox'] } },
          brakingPerformance: { score: 9.9, badges: { en: ['Brembo + 997 kg', '~33.2m Stop'], de: ['Brembo + 997 kg', '~33,2m Bremsweg'], ru: ['Brembo + 997 кг', '~33,2м путь'] } },
          efficiencyFuel: { score: 5.6, badges: { en: ['7.5–8.5 L/100km', '~440 km Range'], de: ['7,5–8,5 L/100km', '~440 km Reichweite'], ru: ['7,5–8,5 л/100 км', '~440 км запас'] } },
          taxInsuranceNorm: { score: 5.4, badges: { en: ['Euro 6 Petrol', 'Collector Insurance'], de: ['Euro 6 Benziner', 'Sammler-Tarif'], ru: ['Euro 6 бензин', 'Спец-страховка'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['Rare Carbon Parts', '5-Yr Belt Kit'], de: ['Teure Spezialteile', '5-J. Zahnriemen'], ru: ['Редкие детали', 'Ремень раз в 5 лет'] },
            repairGuide: {
              routine: [
                { when: { en: '120,000 km / 5 yrs', de: '120.000 km / 5 Jahre', ru: '120 000 км / 5 лет' }, action: { en: 'Timing belt kit & water pump replacement', de: 'Zahnriemen-Satz inkl. Wasserpumpe erneuern', ru: 'Замена комплекта ремня ГРМ и помпы' }, cost: '€640–€980' }
              ],
              critical: [
                { when: { en: '40,000–80,000 km', de: '40.000–80.000 km', ru: '40–80 тыс. км' }, action: { en: 'Brembo floating rotors & coilover check', de: 'Brembo-Scheiben & Gewindefahrwerk prüfen', ru: 'Проверка дисков Brembo и койловеров' }, cost: '€850–€1,450', risk: { en: 'Brake fade or worn damper damping', de: 'Fading oder Dämpferverschleiß', ru: 'Потеря тормозов и работы подвески' }, damage: '€2,400+' },
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'Outer door handle hinge & Akrapovič mounts', de: 'Türgriff-Scharnier & Akrapovič-Halter prüfen', ru: 'Петля ручки двери и крепления Akrapovič' }, cost: '€180–€420', risk: { en: 'Broken handle or exhaust rattle', de: 'Griffbruch oder Auspuffklappern', ru: 'Сломанная ручка или стук выхлопа' }, damage: '€700+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Appreciating Icon', 'Ultra-Rare 695'], de: ['Wertsteigerung', 'Ultra-seltener 695'], ru: ['Рост цены', 'Ультра-редкий 695'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Grigio Campovolo', code: '676/A', hex: '#8b9094', glow: 'rgba(139, 144, 148, 0.22)', isDefault: true },
    { name: 'Bianco Gara', code: '268/A', hex: '#f4f5f0', glow: 'rgba(244, 245, 240, 0.22)' },
    { name: 'Rosso Abarth', code: '111/A', hex: '#b81d24', glow: 'rgba(184, 29, 36, 0.24)' },
    { name: 'Giallo Modena', code: '258/A', hex: '#e7c11e', glow: 'rgba(231, 193, 30, 0.24)' },
    { name: 'Nero Scorpione', code: '876/B', hex: '#16181d', glow: 'rgba(60, 68, 82, 0.22)' },
    { name: 'Grigio Record', code: '695/A', hex: '#50555c', glow: 'rgba(80, 85, 92, 0.2)' },
    { name: 'Blu Podio', code: '599/B', hex: '#1f497d', glow: 'rgba(31, 73, 125, 0.22)' },
    { name: 'Verde Adrenalina', code: '348/A', hex: '#94bf2a', glow: 'rgba(148, 191, 42, 0.22)' }
  ],
  engineDates: {
    '1.4-tjet-135': '07/2008–05/2016',
    '1.4-tjet-140': '03/2012–05/2016',
    '1.4-tjet-145': '06/2016–12/2022',
    '1.4-tjet-160': '03/2012–05/2016',
    '1.4-tjet-165': '06/2016–07/2024',
    '1.4-tjet-180': '03/2015–07/2024',
    '1.4-tjet-190': '06/2014–12/2017'
  },
  inDepth: {
    defaultEngineId: '1.4-tjet-180',
    defaultGroupKey: 'tjet-garrett',
    verdict: {
      en: 'The Abarth 595 (312) is one of Europe’s **most charismatic pocket rockets** — loud, compact, and built around the famously tough **cast-iron 1.4 T-Jet** turbo engine. With the **Garrett GT1446** turbo in 165 HP Turismo or 180 HP Competizione form, it delivers blistering acceleration, huge tuning potential, and **future-classic resale strength**.\n\nCompromises are unapologetic: a **stiff Koni ride**, **tiny 185 L boot**, no 6th gear, and loud motorway cabin noise make it tiring for long commutes. Skip the robotized **MTA**, verify **5-year timing belt records**, and check the **Record Monza valve**. Pick a clean **manual 165 or 180 HP** for pure Italian driving joy.',
      de: 'Der Abarth 595 (312) ist eine der **charismatischsten Taschenraketen** Europas — laut, winzig und aufgebaut rund um den extrem robusten **1.4-T-Jet-Graugussblock**. Mit **Garrett-GT1446-Turbolader** (165 PS Turismo oder 180 PS Competizione) liefert er starken Druck, enormes Tuning-Potenzial und **top Sammler-Werterhalt**.\n\nDie Kompromisse sind ehrlich: **Hartes Koni-Fahrwerk**, **185 L Kofferraum**, fehlender 6. Gang und hoher Autobahnlärm kosten Langstrecken-Komfort. Meide das träge **MTA-Getriebe**, prüfe den **5-Jahres-Zahnriemen** sowie die **Record-Monza-Klappe**. Ein sauberer **Handschalter mit 165 oder 180 PS** ist pures Fahrerlebnis.',
      ru: 'Abarth 595 (312) — одна из самых **харизматичных карманных ракет** Европы: громкая, компактная и построенная вокруг неубиваемого **чугунного блока 1.4 T-Jet**. С турбиной **Garrett GT1446** (165 л.с. Turismo или 180 л.с. Competizione) она дарит яркую динамику, огромный тюнинг-потенциал и **коллекционную ликвидность**.\n\nКомпромиссы честные: **жёсткая подвеска Koni**, **багажник 185 л**, отсутствие 6-й передачи и шум на трассе. Избегайте робота **MTA**, проверяйте **ремень ГРМ (раз в 5 лет)** и **клапан Record Monza**. Чистая **механика 165 или 180 л.с.** — лучший выбор для эмоций.'
    },
    engineCosts: {
      '1.4-tjet-135': { group: 'tjet-ihi', avgFuelL100: 7.2, fuelPrice: 1.85, tax: 132, ins: 720, service: 340 },
      '1.4-tjet-140': { group: 'tjet-ihi', avgFuelL100: 7.2, fuelPrice: 1.85, tax: 132, ins: 740, service: 340 },
      '1.4-tjet-145': { group: 'tjet-ihi', avgFuelL100: 7.2, fuelPrice: 1.85, tax: 138, ins: 760, service: 350 },
      '1.4-tjet-160': { group: 'tjet-ihi', avgFuelL100: 7.4, fuelPrice: 1.85, tax: 140, ins: 820, service: 360 },
      '1.4-tjet-165': { group: 'tjet-garrett', avgFuelL100: 7.4, fuelPrice: 1.85, tax: 142, ins: 840, service: 370 },
      '1.4-tjet-180': { group: 'tjet-garrett', avgFuelL100: 7.6, fuelPrice: 1.85, tax: 148, ins: 920, service: 410 },
      '1.4-tjet-190': { group: 'tjet-garrett', avgFuelL100: 8.0, fuelPrice: 1.85, tax: 158, ins: 1180, service: 580 }
    },
    groups: {
      'tjet-ihi': {
        stats: {
          en: [
            { source: 'Owner Survey', value: '94% Fun Rating', note: 'Beloved for instant spool, tiny size, and T-Jet durability.' },
            { source: 'Reliability Data', value: 'Very Solid', note: 'Iron-block T-Jet resists carbon; watch IHI turbo cracks.' },
            { source: 'TÜV Report', value: 'Mid-Pack', note: 'Exhaust valves, door handles, and dampers top checks.' }
          ],
          de: [
            { source: 'Käufer-Feedback', value: '94 % Fahrspaß', note: 'Geliebt für spontanen Druck, Größe und robuste Basis.' },
            { source: 'Zuverlässigkeit', value: 'Sehr solide', note: 'Grauguss-T-Jet ohne Verkokung; IHI-Lader im Blick behalten.' },
            { source: 'TÜV-Report', value: 'Mittelfeld', note: 'Auspuff, Türgriffe und Dämpfer stehen im Fokus.' }
          ],
          ru: [
            { source: 'Опрос владельцев', value: '94% драйва', note: 'Хвалят за моментальный отклик, габариты и крепкий T-Jet.' },
            { source: 'Надёжность', value: 'Очень высокая', note: 'Чугунный блок без нагара; следите за трещинами IHI.' },
            { source: 'Отчёт TÜV', value: 'Середина', note: 'Чаще проверяют выхлоп, ручки дверей и амортизаторы.' }
          ]
        },
        extendedChecks: {
          en: ['Verify timing belt & water pump date is under 5 years.', 'Check full-boost smoothness in 3rd gear for IHI crack symptoms.', 'Avoid MTA unless hydraulic actuator service is documented.'],
          de: ['Zahnriemen- und Wasserpumpen-Rechnung (max. 5 Jahre) prüfen.', 'Im 3. Gang sauberen Ladedruckaufbau ohne Aussetzer testen.', 'MTA nur mit belegter Aktuator-Wartung kaufen.'],
          ru: ['Проверьте замену ремня ГРМ и помпы (не старше 5 лет).', 'Убедитесь в ровном наддуве на 3-й передаче.', 'Избегайте робота MTA без истории его ремонта.']
        },
        savingsNote: {
          en: 'Lower entry price and cheaper standard brake discs keep running costs below Brembo-equipped Competizione models.',
          de: 'Günstigerer Einkauf und bezahlbare Serienbremsen senken die Kosten gegenüber dem Competizione.',
          ru: 'Более доступная цена покупки и обычные тормозные диски экономят бюджет против Competizione.'
        },
        market: {
          supplyDemand: {
            en: 'Healthy supply of clean 140/145 HP manuals; buyers strongly favor unmodified cars.',
            de: 'Gutes Angebot an 140/145-PS-Handschaltern; unverbastelte Autos sind klar gesucht.',
            ru: 'Хороший выбор версий 140/145 л.с. на механике; стоковые машины ценятся выше.'
          },
          sweetSpot: {
            en: '2017–2020 facelift 595 145 HP manual with <70,000 km (€13,900–€16,500).',
            de: 'Baujahr 2017–2020 Facelift 595 145 PS Handschalter unter 70 Tkm (13.900–16.500 €).',
            ru: 'Рестайл 2017–2020 595 145 л.с. на механике до 70 тыс. км (€13 900–16 500).'
          },
          outlook3to5yr: {
            en: 'Strong collector floor (~€11,500–€14,000 in 3–5 yrs) after ICE Abarth production ended.',
            de: 'Sehr hoher Restwert (ca. 11.500–14.000 € in 3–5 Jahren) nach Ende des Verbrenner-Abarth.',
            ru: 'Высокий уровень цен (€11 500–14 000 через 3–5 лет) после ухода бензинового Abarth.'
          }
        },
        watchoutExtra: {
          en: ['Check for undocumented Stage 1 remaps or missing TÜV exhaust papers.', 'Inspect door handle hinges and tailgate wiring loom just like Fiat 500.'],
          de: ['Auf nicht eingetragene Software oder Auspuffanlagen achten.', 'Türgriffe und Heckklappen-Kabel wie beim Fiat 500 prüfen.'],
          ru: ['Проверьте отсутствие нелегальных прошивок и сертификаты на выхлоп.', 'Осмотрите дверные ручки и жгут багажника.']
        }
      },
      'tjet-garrett': {
        stats: {
          en: [
            { source: 'Owner Survey', value: '97% Smile Factor', note: 'One of the highest emotional ratings of any EU hot hatch.' },
            { source: 'Tuning Scene', value: 'Benchmark 1.4T', note: 'Garrett GT1446 unlocks reliable 200+ HP with ease.' },
            { source: 'Market Data', value: 'Collector Tier', note: 'End of ICE Abarth drives soaring resale stability.' }
          ],
          de: [
            { source: 'Käufer-Feedback', value: '97 % Spaßfaktor', note: 'Einer der emotionalsten kompakten Sportler Europas.' },
            { source: 'Tuning-Szene', value: 'Benchmark 1.4T', note: 'Garrett GT1446 liefert mühelos standfeste 200+ PS.' },
            { source: 'Markt-Analyse', value: 'Sammler-Niveau', note: 'Ende des Verbrenner-595 sorgt für top Werterhalt.' }
          ],
          ru: [
            { source: 'Опрос владельцев', value: '97% эмоций', note: 'Один из самых харизматичных хот-хэтчей Европы.' },
            { source: 'Тюнинг-сцена', value: 'Эталон 1.4T', note: 'Garrett GT1446 легко и безопасно даёт 200+ л.с.' },
            { source: 'Рынок', value: 'Коллекционный', note: 'Конец эпохи бензинового Abarth держит цены.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect 305 mm Brembo floating rotors and Record Monza exhaust valve movement.', 'Verify timing belt & water pump replacement within 5 years.', 'Check Sabelt bucket seat bolsters and complete service book stamps.'],
          de: ['305-mm-Brembo-Scheiben und Record-Monza-Auspuffklappe genau prüfen.', 'Zahnriemen-Wechsel innerhalb von 5 Jahren belegen lassen.', 'Sabelt-Sitzwangen und lückenloses Scheckheft kontrollieren.'],
          ru: ['Проверьте диски Brembo 305 мм и подвижность клапана Record Monza.', 'Сверьте замену ремня ГРМ и помпы (не старше 5 лет).', 'Осмотрите боковины ковшей Sabelt и сервисную книжку.']
        },
        savingsNote: {
          en: 'Garrett GT1446 hardware avoids IHI wastegate cracking and offers stronger resale that offsets Brembo consumable costs.',
          de: 'Garrett GT1446 ist haltbarer als der IHI-Lader; der starke Werterhalt gleicht Brembo-Kosten aus.',
          ru: 'Турбина Garrett надёжнее IHI, а высокая ликвидность компенсирует траты на тормоза Brembo.'
        },
        market: {
          supplyDemand: {
            en: 'Intense demand for unmodified facelift 165/180 HP manuals, especially in Grigio Campovolo.',
            de: 'Extrem starke Nachfrage nach originalen 165/180-PS-Handschaltern in Grigio Campovolo.',
            ru: 'Огромный спрос на стоковые 165/180 л.с. на механике, особенно в Grigio Campovolo.'
          },
          sweetSpot: {
            en: '2018–2022 facelift Competizione 180 HP manual (<60,000 km, €18,900–€22,900).',
            de: 'Baujahr 2018–2022 Facelift Competizione 180 PS Handschalter (<60 Tkm, 18.900–22.900 €).',
            ru: 'Рестайл 2018–2022 Competizione 180 л.с. на механике до 60 тыс. км (€18 900–22 900).'
          },
          outlook3to5yr: {
            en: 'Virtually flat or appreciating curve (~€16,500–€21,000 in 3–5 yrs; Biposto rising).',
            de: 'Kaum Wertverlust bzw. steigend (ca. 16.500–21.000 € in 3–5 Jahren; Biposto steigend).',
            ru: 'Минимальное падение или рост (€16 500–21 000 через 3–5 лет; Biposto дорожает).'
          }
        },
        watchoutExtra: {
          en: ['Inspect wheel rims and lower splitter for track-day kerb damage.', 'Confirm genuine Sabelt/Brembo spec matches VIN on higher trims.'],
          de: ['Felgen und Frontsplitter auf Trackday- oder Bordsteinschäden prüfen.', 'Sabelt/Brembo-Ausstattung anhand der Fahrgestellnummer abgleichen.'],
          ru: ['Осмотрите диски и переднюю губу на следы поребриков.', 'Проверьте оригинальность опций Sabelt и Brembo по VIN.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2016 Mid-Cycle Facelift Upgrades', de: 'Facelift-Upgrades (ab 2016)', ru: 'Обновления рестайлинга 2016' },
      faceliftKicker: { en: 'Facelift 2016', de: 'Facelift 2016', ru: 'Рестайлинг 2016' },
      trims: [
        {
          id: 'base595',
          tierClass: 'tier-2',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: '595 (140 / 145 HP)', de: '595 (140 / 145 PS)', ru: '595 (140 / 145 л.с.)' },
          delta: { en: '-€3,800 – €4,800', de: '-3.800 – 4.800 €', ru: '-€3 800 – €4 800' },
          isSweetSpot: false,
          summary: { en: 'IHI turbo, 16" alloys, sport seats, and pure Abarth entry character.', de: 'IHI-Turbo, 16"-Felgen, Sportsitze und purer Abarth-Einstieg.', ru: 'Турбина IHI, диски 16", спорт-кресла и доступный вход в Abarth.' },
          highlights: { en: ['1.4 T-Jet IHI', '16" Alloys', 'Sport Button'], de: ['1.4 T-Jet IHI', '16"-Alufelgen', 'Sport-Taste'], ru: ['1.4 T-Jet IHI', 'Диски 16"', 'Кнопка Sport'] }
        },
        {
          id: 'pista',
          tierClass: 'tier-4',
          tier: { en: 'Dynamic', de: 'Dynamik', ru: 'Драйв' },
          name: { en: 'Pista / F595', de: 'Pista / F595', ru: 'Pista / F595' },
          delta: { en: '-€2,100 – €3,000', de: '-2.100 – 3.000 €', ru: '-€2 100 – €3 000' },
          isSweetSpot: false,
          summary: { en: 'Adds Record Monza exhaust, Koni rear shocks, and later Garrett turbo.', de: 'Bringt Record-Monza-Auspuff, Koni hinten und später Garrett-Lader.', ru: 'Выхлоп Record Monza, задние Koni и поздний Garrett.' },
          highlights: { en: ['Record Monza', 'Koni Rear Dampers', '17" Alloys'], de: ['Record Monza', 'Koni hinten', '17"-Alufelgen'], ru: ['Record Monza', 'Koni сзади', 'Диски 17"'] }
        },
        {
          id: 'turismo',
          tierClass: 'tier-5',
          tier: { en: 'GT Spec', de: 'GT-Linie', ru: 'Гран-туризмо' },
          name: { en: 'Turismo (165 HP)', de: 'Turismo (165 PS)', ru: 'Turismo (165 л.с.)' },
          delta: { en: '-€1,600 – €2,400', de: '-1.600 – 2.400 €', ru: '-€1 600 – €2 400' },
          isSweetSpot: false,
          summary: { en: 'Garrett GT1446 turbo, leather seats, satin chrome & Koni FSD.', de: 'Garrett GT1446, Ledersitze, Satin-Chrom & Koni-FSD-Dämpfer.', ru: 'Garrett GT1446, кожаный салон, сатиновый хром и Koni FSD.' },
          highlights: { en: ['Garrett GT1446', 'Leather Interior', 'Koni FSD'], de: ['Garrett GT1446', 'Leder-Innenraum', 'Koni FSD'], ru: ['Garrett GT1446', 'Кожаный салон', 'Koni FSD'] }
        },
        {
          id: 'competizione',
          tierClass: 'tier-7',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Competizione (180 HP)', de: 'Competizione (180 PS)', ru: 'Competizione (180 л.с.)' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'The iconic sweet spot: 180 HP Garrett, Brembo 4-piston, Sabelt & Record Monza.', de: 'Der Klassiker-Tipp: 180 PS Garrett, Brembo 4-Kolben, Sabelt & Record Monza.', ru: 'Лучший выбор: 180 л.с. Garrett, 4-поршн. Brembo, Sabelt и Record Monza.' },
          highlights: { en: ['4-Piston Brembo', 'Sabelt Buckets', 'Record Monza'], de: ['4-Kolben Brembo', 'Sabelt-Schalen', 'Record Monza'], ru: ['4-поршн. Brembo', 'Ковши Sabelt', 'Record Monza'] }
        },
        {
          id: 'esseesse',
          tierClass: 'tier-8',
          tier: { en: 'Special', de: 'Sondermodell', ru: 'Спецсерия' },
          name: { en: 'Esseesse (180 HP)', de: 'Esseesse (180 PS)', ru: 'Esseesse (180 л.с.)' },
          delta: { en: '+€2,200 – €3,800', de: '+2.200 – 3.800 €', ru: '+€2 200 – €3 800' },
          isSweetSpot: false,
          summary: { en: 'Akrapovič exhaust, white 17" Supersport rims, Brembo & Sabelt carbon.', de: 'Akrapovič-Auspuff, weiße 17"-Supersport-Felgen, Brembo & Sabelt Carbon.', ru: 'Выхлоп Akrapovič, белые диски 17", Brembo и карбон Sabelt.' },
          highlights: { en: ['Akrapovič Exhaust', 'White 17" Alloys', 'Brembo + Sabelt'], de: ['Akrapovič-Anlage', 'Weiße 17"-Felgen', 'Brembo + Sabelt'], ru: ['Akrapovič', 'Белые диски 17"', 'Brembo + Sabelt'] }
        },
        {
          id: 'biposto',
          tierClass: 'tier-10',
          tier: { en: 'Collector', de: 'Sammler', ru: 'Коллекционная' },
          name: { en: '695 Biposto (190 HP)', de: '695 Biposto (190 PS)', ru: '695 Biposto (190 л.с.)' },
          delta: { en: '+€14,000 – €24,000', de: '+14.000 – 24.000 €', ru: '+€14 000 – €24 000' },
          isSweetSpot: false,
          summary: { en: '997 kg stripped 2-seater with titanium roll bar & optional Bacci dog-ring.', de: '997 kg Zweisitzer mit Titan-Bügel & optionalem Bacci-Klauengetriebe.', ru: '997 кг 2-местный болид с титановой дугой и опцией Bacci Romano.' },
          highlights: { en: ['997 kg Lightweight', 'Titanium Roll Bar', 'Dog-Ring Opt.'], de: ['997 kg Leichtbau', 'Titan-Bügel', 'Klauengetriebe Opt.'], ru: ['997 кг масса', 'Титановая дуга', 'Опция кулачковой'] }
        }
      ],
      matrix: [
        { feature: { en: 'Garrett GT1446 Turbo', de: 'Garrett GT1446 Turbo', ru: 'Турбина Garrett GT1446' }, vals: ['no', 'opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: '17–18" Alloy Wheels', de: 'Alufelgen 17–18"', ru: 'Литые диски 17–18"' }, vals: ['opt', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Koni FSD Dampers', de: 'Koni-FSD-Dämpfer', ru: 'Амортизаторы Koni FSD' }, vals: ['no', 'opt', 'std', 'std', 'std', 'opt'] },
        { feature: { en: 'Record Monza / Akrapovič', de: 'Record Monza / Akrapovič', ru: 'Выхлоп Monza / Akrapovič' }, vals: ['opt', 'std', 'opt', 'std', 'std', 'std'] },
        { feature: { en: '4-Piston Brembo Brakes', de: '4-Kolben-Brembo', ru: '4-поршневые Brembo' }, vals: ['no', 'no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Sabelt Bucket Seats', de: 'Sabelt-Schalensitze', ru: 'Ковши Sabelt' }, vals: ['no', 'no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Uconnect 7" Display', de: 'Uconnect 7" Display', ru: 'Экран Uconnect 7"' }, vals: ['opt', 'std', 'std', 'std', 'std', 'no'] }
      ],
      interiorNotes: {
        en: ['Dedicated turbo boost gauge pod next to the digital TFT cluster defines the cockpit.', 'Sabelt bucket seats look incredible and hold tightly, though tall drivers sit relatively high.'],
        de: ['Die separate Ladedruckanzeige neben dem digitalen Tacho prägt das Cockpit.', 'Sabelt-Schalen bieten tollen Seitenhalt, große Fahrer sitzen aber relativ hoch.'],
        ru: ['Отдельный датчик наддува рядом с цифровой приборкой задаёт тон кокпиту.', 'Ковши Sabelt отлично держат в поворотах, но посадка высоковата.']
      },
      cabinByPowertrain: {
        petrol: {
          en: 'All Abarth 595 models share the punchy 1.4 T-Jet soundtrack — Record Monza adds sharp cracks on shifts.',
          de: 'Alle Abarth 595 teilen den kernigen 1.4-T-Jet-Klang — die Record Monza sorgt für Gänsehaut.',
          ru: 'Все Abarth 595 звучат ярко — выхлоп Record Monza добавляет фирменные прострелы.'
        }
      },
      faceliftUpgrades: {
        en: ['2016 facelift brought wider honeycomb front air intakes, LED ring taillights, Uconnect 5"/7", flat-bottom wheel, and Garrett GT1446 turbo across 165/180 HP models.', 'Optional mechanical limited-slip differential (D.A.M.) arrived for Competizione Performance Pack cars.'],
        de: ['Das Facelift 2016 brachte größere Lufteinlässe, LED-Rückleuchten, Uconnect 5"/7", Sportlenkrad und den Garrett GT1446 ab 165 PS.', 'Mit dem Performance-Paket gab es für den Competizione endlich eine mechanische Differenzialsperre (D.A.M.).'],
        ru: ['Рестайлинг 2016 принёс широкие воздухозаборники, LED-фонари, Uconnect 5"/7" и турбину Garrett GT1446 от 165 л.с.', 'В пакете Performance Pack для Competizione появилась механическая блокировка дифференциала (D.A.M.).']
      }
    }
  }
});
