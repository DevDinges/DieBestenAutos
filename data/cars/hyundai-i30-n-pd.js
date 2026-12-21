// AutoDuel Vehicle Definition — 2017-2024 Hyundai i30 N (PD)
// European variants: 2.0 T-GDI Performance FL (280 PS), 2.0 T-GDI Performance (275 PS), 2.0 T-GDI Base (250 PS)
registerAutoDuelVehicle({
  roster: {
    id: 'hyundai-i30-n-pd',
    number: '33',
    carType: 'hot-hatch',
    gridOrder: 33,
    gridLabel: 'Hyundai i30 N (PD)',
    yearMake: '2017-2024 HYUNDAI',
    shortTitle: 'i30 N (PD)',
    fullName: '2017-2024 Hyundai i30 N (PD)',
    rarityClass: 'rarity-epic',
    rarityLabel: {
      en: 'HOT HATCH',
      de: 'HOT HATCH',
      ru: 'ХОТ-ХЭТЧ'
    },
    drivetrain: 'FWD',
    image: 'assets/hyundai-i30-n-pd.webp',
    defaultEngineId: '2.0-tgdi-280',
    productionSite: {
      country: 'CZ',
      en: 'Czechia (Nošovice)',
      de: 'Tschechien (Nošovice)',
      ru: 'Чехия (Ношовице)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspSport',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: {
        en: 'Adaptive ECS · Firm Even in Normal',
        de: 'Adaptives Sportfahrwerk · Straff abgestimmt',
        ru: 'Адаптивная подвеска ECS · Жёсткая'
      },
      highwayNoise: {
        en: '~72 dB · Valved Exhaust & Tyre Hum',
        de: '~72 dB · Klappenauspuff & Abrollgeräusch',
        ru: '~72 дБ · Выхлоп с заслонкой и шины'
      },
      cabinMaterials: {
        en: 'Alcantara/Leather N Seats · Red Trim',
        de: 'Alcantara/Leder N-Sitze · Rote Nähte',
        ru: 'Алькантара/кожа N-кресла · Красный декор'
      },
      controls: '@physButtons',
      turningCircle: '11.6 m',
      visibility: {
        en: 'Low Stance · Thick C-Pillars',
        de: 'Tiefe Sitzposition · Breite C-Säule',
        ru: 'Низкая посадка · Широкие стойки'
      },
      euroNcap: '★★★★★ (2017)',
      safetyTech: {
        en: '✓ ESP (Off Mode) · ✓ 7 Airbags · ✓ AEB',
        de: '✓ ESP (abschaltbar) · ✓ 7 Airbags · ✓ Notbrems',
        ru: '✓ ESP (отключаемая) · ✓ 7 подушек · ✓ AEB'
      },
      rearRoom: {
        en: 'Good Adult Legroom · Rear Strut Brace',
        de: 'Guter Fondplatz · Domstrebe im Kofferraum',
        ru: 'Хороший запас сзади · Распорка сзади'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Wide 5-Door Access',
        de: '✓ 2× ISOFIX · 5-Türer-Alltagszugang',
        ru: '✓ 2× ISOFIX · Удобный 5-дв. кузов'
      },
      bootVolume: '381 L / 1,287 L',
      seatUtility: {
        en: '60/40 Split-Fold · Rear Strut Bar',
        de: '60/40 umklappbar · Querstrebe hinten',
        ru: 'Спинка 60/40 · Задняя распорка'
      },
      payloadRoof: '440 kg · 80 kg Roof',
      towingBraked: '0 kg',
      chassisFeel: {
        en: 'Playful, Sharp & Communicative',
        de: 'Direkt, Agil & Mitteilungsfreudig',
        ru: 'Азартное, острое и собранное'
      },
      braking1000: '~34.0 m',
      brakeSetup: '@discsPerf',
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Hyundai M6GF2-N Reinforced 6-Speed Manual', de: 'Hyundai M6GF2-N Verstärktes 6-Gang-Schaltgetriebe', ru: 'Hyundai M6GF2-N Усиленная 6-ст. МКПП' } },
            { k: 'gearsStages', v: { en: '6 Forward + Auto Rev-Match', de: '6 Vorwärts + Zwischengas-Funktion', ru: '6 вперёд + автоперегазовка' } },
            { k: 'fluidService', v: { en: '75W-85 GL-4 (~60,000–80,000 km spirited)', de: '75W-85 GL-4 (~60.000–80.000 km)', ru: '75W-85 GL-4 (~60–80 тыс. км)' } }
          ],
          note: { en: 'Short-throw 6-speed manual with selectable rev-matching; inspect 5th/6th gear synchro smoothness on early 2017–2019 cars.', de: 'Knackige 6-Gang-Schaltung mit schaltbarem Zwischengas; bei frühen 2017–2019ern Synchronringe 5./6. Gang prüfen.', ru: 'Короткоходная 6-МКПП с автоперегазовкой; на ранних авто 2017–2019 гг. проверьте синхронизаторы 5/6 передач.' }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwdLsd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspSportHotHatch' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            { k: 'damperSetup', v: { en: 'Electronically Controlled Sport Suspension (ECS)', de: 'Elektronisches Sportfahrwerk (ECS)', ru: 'Адаптивное спорт-шасси (ECS)' } },
            { k: 'seatSupport', v: { en: 'Deep N Sport Seats (Bucket Option on FL)', de: 'N-Sportsitze (Schalensitze optional ab FL)', ru: 'Спорт-сиденья N (ковши опц. на FL)' } }
          ],
          note: { en: 'Even Normal mode rides noticeably firmer than a Golf GTI; N Custom lets you soften dampers while keeping exhaust flaps open.', de: 'Selbst im Normal-Modus spürbar straffer als ein Golf GTI; im N-Custom-Modus lassen sich Dämpfer weich und Klappe offen wählen.', ru: 'Даже в режиме Normal заметно жёстче Golf GTI; режим N Custom позволяет отдельно настроить демпферы и выхлоп.' }
        },
        highwayNoise: {
          specs: [
            { k: 'cabinNoise130', v: { en: '~72 dB(A) at 130 km/h', de: '~72 dB(A) bei 130 km/h', ru: '~72 дБ(А) при 130 км/ч' } },
            { k: 'acousticGlass', v: { en: '19" UHP Tyre Hum · Valved Exhaust', de: '19"-Sportreifen · Klappen-Auspuff', ru: 'Шины 19" UHP · Выхлоп с заслонками' } }
          ],
          note: { en: 'Quiet enough with valves closed in Normal, though 19-inch performance tyres generate audible roar on coarse motorways.', de: 'Mit geschlossener Klappe langstreckentauglich, 19"-Sportreifen bleiben auf rauem Asphalt aber hörbar.', ru: 'С закрытыми заслонками вполне терпимо на трассе, но 19" спортшины ощутимо гудят.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Hard-Wearing Dark Trim · N Performance Wheel', de: 'Robustes Cockpit · N-Sportlenkrad', ru: 'Износостойкий салон · Руль N' } },
            { k: 'buildFit', v: { en: 'Solid Build · Minor Creaks Over Firm Bumps', de: 'Solide Montage · Leichtes Knistern auf Kopfsteinpflaster', ru: 'Крепкая сборка · Жёсткий ход на стыках' } }
          ],
          note: { en: 'Purposeful driver cockpit with physical drive-mode buttons directly on the steering wheel and real climate dials.', de: 'Fahrerorientiertes Cockpit mit echten N-Modus-Tasten am Lenkrad und klassischen Klimadrehreglern.', ru: 'Спортивный кокпит с физическими кнопками режимов N на руле и удобным климатом.' }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [{ k: 'turningDiam', v: '11.6 m' }, { k: 'bodyDimensions', v: '4,340 × 1,795 mm' }],
          note: { en: 'Wide 19-inch front geometry pushes turning circle up to 11.6 m — notably wider than a standard i30 (10.6 m).', de: 'Die breite 19"-Vorderachse vergrößert den Wendekreis auf 11,6 m — deutlich mehr als beim normalen i30 (10,6 m).', ru: 'Широкая колея и диски 19" увеличивают разворот до 11,6 м против 10,6 м у обычного i30.' }
        },
        visibility: {
          specs: [
            { k: 'sightlines', v: { en: 'Clear Front · Wide C-Pillars', de: 'Klare Sicht vorn · Breite C-Säulen', ru: 'Хороший обзор вперёд · Широкие стойки' } },
            { k: 'parkingAids', v: { en: 'Rear Camera & Sensors Standard', de: 'Rückfahrkamera & Sensoren Serie', ru: 'Камера и парктроники в базе' } }
          ],
          note: { en: 'Standard rear camera and sensors compensate well for thick rear pillars during urban parking.', de: 'Serienmäßige Kamera und Sensoren gleichen die breiten C-Säulen gut aus.', ru: 'Штатная камера и парктроники отлично помогают при парковке.' }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2017)' },
            { k: 'ncapBreakdown', v: { en: '88% Adult / 84% Child', de: '88 % Erw. / 84 % Kinder', ru: '88% взр. / 84% дети' } },
            { k: 'airbagsCount', v: { en: '7 Airbags (incl. Driver Knee)', de: '7 Airbags (inkl. Knie-Airbag)', ru: '7 подушек (вкл. коленную)' } }
          ],
          note: { en: 'Full 5-star crash structure paired with fully defeatable ESC and modern active safety assists.', de: 'Volle 5-Sterne-Struktur kombiniert mit voll abschaltbarem ESP und modernen Assistenten.', ru: 'Высокая пассивная безопасность и полностью отключаемая система стабилизации.' }
        },
        safetyTech: {
          specs: [{ k: 'activeAssists', v: { en: '✓ ESP (Off) · ✓ AEB · ✓ Lane Keep', de: '✓ ESP (abschaltbar) · ✓ Notbrems · ✓ Spurhalte', ru: '✓ ESP (откл.) · ✓ AEB · ✓ Полоса' } }],
          note: { en: 'Check front assist camera calibration after windshield repairs.', de: 'Nach Scheibentausch Kamera-Kalibrierung prüfen.', ru: 'После замены стекла проверяйте калибровку камеры.' }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [{ k: 'wheelbase', v: '2,650 mm' }, { k: 'rearLegHead', v: { en: 'Full 5-Door Adult Seating', de: 'Vollwertiger 5-Türer-Fond', ru: 'Полноценный задний ряд' } }],
          note: { en: 'Genuine everyday family practicality inside a genuine circuit-ready hot hatch.', de: 'Echte Alltagstauglichkeit mit vier vollwertigen Plätzen in einem echten Hot Hatch.', ru: 'Настоящая практичность пятидверного хэтчбека при характере трек-кара.' }
        },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Wide Rear Doors', de: '✓ 2× ISOFIX · Weiter Einstieg', ru: '✓ 2× ISOFIX · Широкий проём' } }], note: { en: 'Easy rear-door child seat installation.', de: 'Einfacher Kindersitzeinbau durch fünf Türen.', ru: 'Удобная установка детских кресел.' } }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '381 L / 1,287 L' }],
          note: { en: 'Performance rear strut bar runs behind the rear seats — removable for bulky cargo.', de: 'Die Domstrebe im Kofferraum (Performance) lässt sich für sperriges Gut bei Bedarf ausbauen.', ru: 'Распорка жёсткости за спинкой съёмная при перевозке крупного груза.' }
        },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: '60/40 Split-Fold Rear Bench', de: '60/40 umklappbare Rückbank', ru: 'Складывание спинки 60/40' } }], note: { en: 'Practical hatchback folding layout once the strut brace is removed.', de: 'Praktische Ladefläche, wenn die hintere Strebe entfernt wird.', ru: 'Удобный багажник после снятия задней распорки.' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '440 kg' }, { k: 'roofLoad', v: '80 kg' }], note: { en: 'Roof load rated for 80 kg; not homologated for trailer towing.', de: '80 kg Dachlast zulässig; keine Anhängelast freigegeben.', ru: 'Допустимо 80 кг на крыше; буксировка прицепа не предусмотрена.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '1,429 kg' }], note: { en: 'Engineered at the Nürburgring by Albert Biermann’s team with crisp turn-in and lift-off playfulness.', de: 'Auf der Nordschleife abgestimmt — präzises Einlenken und lebendiges Heck bei Lastwechsel.', ru: 'Настроен на Нюрбургринге: острый вход в поворот и живой баланс.' } },
        tractionDiff: '@tractionFwdLsd'
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: '@brakeSetupPerf' },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        i30nPureFun: {
          en: 'You want maximum grins per Euro: Dramatic valved exhaust, mechanical/e-LSD bite, and playful Nürburgring chassis.',
          de: 'Du willst maximalen Fahrspaß fürs Geld: Charakterstarker Klappenauspuff, Sperre und agiles Nordschleifen-Fahrwerk.',
          ru: 'Ты хочешь максимум эмоций за свои деньги: Выхлоп с прострелами, блокировка LSD и азартное шасси.'
        },
        i30nDailyHatch: {
          en: 'You need one car for weekday errands & weekend fun: 5 doors, 381 L boot, heated seats, and real buttons.',
          de: 'Du brauchst ein Auto für Alltag und Spaß: 5 Türen, 381 L Kofferraum, Sitzheizung und echte Tasten.',
          ru: 'Тебе нужна одна машина на каждый день и выходные: 5 дверей, 381 л и физические кнопки.'
        },
        i30nFirmRide: {
          en: 'You want a soft motorway cruiser: Even Normal mode rides noticeably firmer than a VW Golf GTI.',
          de: 'Du suchst einen weichen Langstrecken-Gleiter: Selbst im Normal-Modus spürbar straffer als ein Golf GTI.',
          ru: 'Ты ищешь мягкий комфорт на каждый день: Даже в Normal i30 N жёстче Golf GTI.'
        },
        i30nFuelTax: {
          en: 'You hate high fuel, tyre, and insurance bills: Expect 8.8–10.0 L/100km (98 RON preferred) and costly 19" UHP tyres.',
          de: 'Du willst günstige Unterhaltskosten: Plane 8,8–10,0 L/100km (Super Plus) und teure 19"-Sportreifen ein.',
          ru: 'Ты не хочешь высоких трат на содержание: Расход 8,8–10,0 л/100 км и дорогие шины 19" UHP.'
        },
        i30nNoTowing: {
          en: 'You need to tow a trailer or bike rack on a towbar: The i30 N is not rated for trailer towing (0 kg).',
          de: 'Du brauchst eine Anhängerkupplung: Der i30 N besitzt keine freigegebene Anhängelast (0 kg).',
          ru: 'Тебе нужен фаркоп для прицепа: i30 N не сертифицирован для буксировки (0 кг).'
        },
        i30nDctPunch: {
          en: 'You want the fastest launch & shift pops: The facelift 8-speed wet N DCT hits 0–100 km/h in 5.4 s cleanly.',
          de: 'Du willst den schnellsten Sprint: Das Facelift mit 8-Gang-Nass-DCT schafft 0–100 km/h in 5,4 s.',
          ru: 'Ты хочешь самый быстрый разгон: Рестайлинг с мокрым 8-DCT едет 5,4 с до 100 км/ч.'
        },
        i30nBaseNoLsd: {
          en: 'You plan to drive hard on tight mountain passes: Skip the 250 PS Base — it lacks the electronic LSD and bigger brakes.',
          de: 'Du willst es auf Passstraßen krachen lassen: Der 250-PS-Basis fehlt die Sperre und die größere Bremse.',
          ru: 'Ты планируешь активную езду по серпантинам: В базе 250 л.с. нет блокировки LSD и больших тормозов.'
        }
      }
    },
    buyerFitGroups: {
      'perf-fl': {
        summary: {
          en: 'The definitive i30 N: 280 HP / 392 Nm, forged 19" wheels, 360 mm brakes, e-LSD, and optional wet 8-speed N DCT.',
          de: 'Der beste i30 N: 280 PS / 392 Nm, geschmiedete 19"-Felgen, 360-mm-Bremse, Sperre und optionales 8-Gang-Nass-DCT.',
          ru: 'Эталонный i30 N: 280 л.с. / 392 Н·м, ковка 19", тормоза 360 мм, e-LSD и опциональный мокрый 8-DCT.'
        },
        ideal: ['i30nPureFun', 'i30nDctPunch', 'i30nDailyHatch'],
        skip: ['i30nFirmRide', 'i30nFuelTax', 'i30nNoTowing']
      },
      'perf-pre': {
        summary: {
          en: 'Best used-budget i30 N: iconic loud pre-GPF/early exhaust, e-LSD, 275 HP, and sharp 6-speed manual under €26k.',
          de: 'Preis-Leistungs-Tipp: legendärer Sound, Sperre, 275 PS und knackige 6-Gang-Schaltung meist unter 26.000 €.',
          ru: 'Лучший по цене: громкий выхлоп, блокировка e-LSD, 275 л.с. и честная 6-МКПП.'
        },
        ideal: ['i30nPureFun', 'i30nDailyHatch', 'globalPetrolCityZones'],
        skip: ['i30nFirmRide', 'i30nFuelTax', 'i30nNoTowing']
      },
      'base-250': {
        summary: {
          en: 'Stealthier entry N with identical engine code and fun character, but lacks the LSD and larger brakes of Performance models.',
          de: 'Günstigerer Einstieg mit gleichem 2.0T-Block, jedoch ohne Differenzialsperre und große Performance-Bremse.',
          ru: 'Доступный вход в серию N с тем же мотором, но без блокировки LSD и усиленных тормозов.'
        },
        ideal: ['i30nPureFun', 'i30nDailyHatch', 'globalPetrolCityZones'],
        skip: ['i30nBaseNoLsd', 'i30nFirmRide', 'i30nNoTowing']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Reinforced Galvanized Chassis — Check Prior Track Abuse & Tyres',
          strengths: ['Galvanized Czech body shell strengthened with extra spot welds and rear strut brace.'],
          watchouts: ['Check for aftermarket coilover/downpipe scars, stone chips on the front bumper, and uneven inner tyre wear.'],
          beforeYouBuy: ['Inspect front splitter and underbody trays for curb scrapes.', 'Check red brake caliper clearcoat for heat peeling (heavy circuit use).', 'Verify wheel alignment and tyre brand consistency.']
        },
        de: {
          headline: 'Verstärkte verzinkte Karosserie — auf Rennstrecken-Spuren prüfen',
          strengths: ['Verzinkte Rohkarosse aus Nošovice mit zusätzlicher Versteifung und hinterer Domstrebe.'],
          watchouts: ['Auf Umbauspuren, Steinschlag vorn und einseitig abgefahrene Vorderreifen achten.'],
          beforeYouBuy: ['Frontsplitter und Unterboden auf Aufsetzer prüfen.', 'Rote Bremssättel auf Hitzeschäden/Klarlack-Abplatzer checken.', 'Reifenbild und Markenqualität begutachten.']
        },
        ru: {
          headline: 'Усиленный оцинкованный кузов — ищите следы трек-дней',
          strengths: ['Усиленный кузов из Чехии с дополнительными точками сварки и задней распоркой.'],
          watchouts: ['Проверьте следы нештатных доработок, сколы на бампере и неравномерный износ шин.'],
          beforeYouBuy: ['Осмотрите передний сплиттер и защиту снизу.', 'Проверьте лак на красных суппортах (перегрев на треке).', 'Оцените состояние и марку шин.']
        }
      }
    },
    dossierGroups: { 'standard-chassis': ['buildQualityRust'] },

    sharedGearboxes: {
      '6-mt-n': {
        category: 'manual',
        label: { en: '6-Speed N Manual', de: '6-Gang-N-Schaltgetriebe', ru: '6-ст. МКПП N' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'M6GF2-N · Reinforced 6-MT + Rev-Match', de: 'M6GF2-N · Sport-6-Gang + Zwischengas', ru: 'M6GF2-N · Спорт-МКПП + перегазовка' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      },
      '8-dct-wet': {
        category: 'automatic',
        label: { en: '8-Speed Wet N DCT', de: '8-Gang-Nass-DCT (N DCT)', ru: '8-ст. Мокрый N DCT' },
        shortLabel: { en: '8-DCT', de: '8-DCT', ru: '8-DCT' },
        subLabel: { en: 'D8F48W · Wet Dual-Clutch N DCT', de: 'D8F48W · Nasse Doppelkupplung', ru: 'D8F48W · Мокрый робот N DCT' },
        specOverrides: {
          gearbox: { en: '8-Speed Wet N DCT (Automatic)', de: '8-Gang Nass-DCT (Automatik)', ru: '8-ст. Мокрый DCT (Автомат)' },
          clutchDmf: '@dualClutchWet'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Hyundai D8F48W 8-Speed Wet Dual-Clutch', de: 'Hyundai D8F48W 8-Gang-Nass-Doppelkupplung', ru: 'Hyundai D8F48W 8-ст. мокрый робот' } },
                { k: 'gearsStages', v: { en: '8 Forward + N Grin Shift (NGS)', de: '8 Vorwärts + N Grin Shift (NGS)', ru: '8 вперёд + режим NGS' } },
                { k: 'fluidService', v: { en: 'Wet DCT Oil (~60,000 km spirited)', de: 'DCT-Öl (~60.000 km sportlich)', ru: 'Масло DCT (~60 тыс. км)' } }
              ],
              note: { en: 'Dramatically stronger and quicker than Hyundai’s dry 7-DCT — oil-cooled wet clutches handle 392 Nm and launch control repeatedly.', de: 'Deutlich robuster und schneller als das trockene 7-DCT — ölgekühlte Nasskupplungen vertragen Launch Control souverän.', ru: 'Намного крепче и быстрее сухого 7-DCT: мокрые сцепления спокойно держат 392 Н·м и лаунч-контроль.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 8.6,
            badges: { en: ['Wet 8-Speed DCT', 'N Grin Shift'], de: ['Nasses 8-DCT', 'N Grin Shift'], ru: ['Мокрый 8-DCT', 'Режим NGS'] }
          }
        }
      }
    },

    engines: [
      {
        id: '2.0-tgdi-280',
        defaultGearboxId: '6-mt-n',
        gearboxes: [
          { id: '6-mt-n', isDefault: true },
          {
            id: '8-dct-wet',
            estUsedPrice: '€33,200',
            specOverrides: { sprint0100: '5.4 s', topSpeed: '250 km/h', realWorldFuel: '9.0–10.0 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 9.7, badges: { en: ['5.4s 0–100 km/h', '250 km/h Vmax'], de: ['5,4s 0–100 km/h', '250 km/h Vmax'], ru: ['5,4с до 100 км/ч', '250 км/ч макс.'] } },
              efficiencyFuel: { score: 4.1, badges: { en: ['9.0–10.0 L/100km', '98 RON Best'], de: ['9,0–10,0 L/100km', 'Super Plus'], ru: ['9,0–10,0 л/100 км', 'АИ-98/100'] } }
            }
          }
        ],
        buyerFitGroup: 'perf-fl',
        dossierGroup: 'standard-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 280,
        drivetrain: 'FWD',
        engineBadge: '2.0L T-GDI Perf. FL • 280 HP',
        engineSubLabel: {
          en: '2.0L Theta II Facelift (04/2021–02/2024) • 6-MT • 392 Nm',
          de: '2.0L Theta II Facelift (04/2021–02/2024) • 6-Gang • 392 Nm',
          ru: '2.0L Theta II Рестайлинг (04/2021–02/2024) • 6-МКПП • 392 Н·м'
        },
        originalMsrp: { en: '€38,400 New', de: '38.400 € Neu', ru: '€38 400 новый' },
        estUsedPrice: '€31,500',
        perkLabel: { en: 'e-LSD • Forged 19" • 360mm Brakes', de: 'e-LSD • Schmiede-19" • 360mm Bremse', ru: 'e-LSD • Ковка 19" • Тормоза 360 мм' },
        remarkablePositives: {
          en: [
            'Upgraded 280 HP / 392 Nm turbo powertrain',
            'Razor-sharp chassis with e-LSD and forged 19"',
            'Practical 5-door cabin with 381 L boot',
            'Strong 360 mm front brakes (~34.0m stop)',
            'Benchmark hot-hatch resale value in Germany'
          ],
          de: [
            'Überarbeiteter 280-PS- / 392-Nm-Turbomotor',
            'Präzises Sportfahrwerk mit e-LSD & Schmiede-19"',
            'Alltagstauglicher 5-Türer mit 381 L Kofferraum',
            'Standfeste 360-mm-Bremse (~34,0m Bremsweg)',
            'Herausragender Werterhalt in Deutschland'
          ],
          ru: [
            'Модернизированный 2.0 турбо (280 л.с. / 392 Н·м)',
            'Острое шасси с e-LSD и ковкой 19"',
            'Практичный 5-дверный кузов с багажником 381 л',
            'Мощные тормоза 360 мм (~34,0 м со 100)',
            'Отличная ликвидность среди хот-хэтчей'
          ]
        },
        notableNegatives: {
          en: [
            'High-pressure fuel pump is a known failure',
            'Firm ride even in softest Normal mode',
            'Thirsty 8.8–9.8 L/100km (98 RON preferred)',
            'Wide 11.6 m turning circle in tight towns',
            'Not rated for trailer towing (0 kg)'
          ],
          de: [
            'Hochdruckpumpe (HPFP) gilt als Schwachpunkt',
            'Straffes Sportfahrwerk selbst im Normal-Modus',
            'Hoher Verbrauch: 8,8–9,8 L/100km (Super Plus)',
            'Großer 11,6-m-Wendekreis im Stadtverkehr',
            'Keine Anhängelast freigegeben (0 kg)'
          ],
          ru: [
            'ТНВД является известным слабым местом',
            'Жёсткая подвеска даже в режиме Normal',
            'Высокий расход 8,8–9,8 л/100 км (АИ-98)',
            'Большой разворот 11,6 м для хэтчбека',
            'Нет допуска на буксировку прицепа (0 кг)'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Theta II T-GDI FL', de: '2.0L Reihenvierzylinder Theta II FL', ru: '2.0L R4 Theta II T-GDI FL' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: 'FWD · e-LSD',
          tractionDiff: '@tractionFwdLsd',
          towingBraked: '0 kg',
          sprint0100: '5.9 s',
          topSpeed: '250 km/h',
          peakTorque: '392 Nm @ 2,100–4,700 rpm',
          passingPunch: { en: 'Explosive · Broad 392 Nm Band', de: 'Wuchtig · Breite 392 Nm', ru: 'Мощная · Широкая полка 392 Н·м' },
          realWorldFuel: '8.8–9.8 L/100km',
          tankRange: '50 L (~535 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.8,
            badges: { en: ['Chain G4KH FL', 'Watch HPFP'], de: ['Ketten-G4KH FL', 'HPFP prüfen'], ru: ['Цепной G4KH FL', 'Следить за ТНВД'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Theta II T-GDI FL (G4KH)', de: '2.0L Reihenvierzylinder Theta II T-GDI FL (G4KH)', ru: '2.0L рядный 4-цил. Theta II T-GDI FL (G4KH)' } },
                  { k: 'displacement', v: '1,998 cc' },
                  { k: 'output', v: { en: '206 kW (280 HP)', de: '206 kW (280 PS)', ru: '206 кВт (280 л.с.)' } },
                  { k: 'fuelTiming', v: { en: 'Petrol · Timing Chain · GPF', de: 'Benzin · Steuerkette · OPF', ru: 'Бензин · Цепь ГРМ · GPF' } }
                ],
                note: { en: 'Revised facelift turbo and intercooler raise torque to 392 Nm across a wide plateau; robust core with known HPFP wear.', de: 'Größerer Facelift-Turbolader und Ladeluftkühler liefern 392 Nm; robuster Block, Hochdruckpumpe im Blick behalten.', ru: 'Увеличенная турбина и интеркулер рестайлинга дают 392 Н·м; крепкий низ, слабое место — ТНВД.' }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Tough Facelift 2.0 T-GDI — Monitor High-Pressure Fuel Pump',
                strengths: ['Sturdy chain-driven Theta II bottom end revised for European hot-hatch punishment.', 'Improved facelift turbo and cooling handle spirited road use cleanly.'],
                watchouts: ['High-pressure fuel pump (HPFP) and fuel injectors are known weak points on tuned or heavily used cars.', 'Short 10,000 km oil changes are required (especially after circuit days).'],
                beforeYouBuy: ['Start dead cold and confirm prompt ignition with zero stalling or fuel-cut hesitation.', 'Check service stamps for 10,000 km oil intervals and verify no aftermarket remap.', 'Inspect front tyres and brake caliper paint for heavy circuit wear.'],
                highMileage: [
                  { tier: 'yellow', km: '0–40,000 km / 1–3 yrs', action: 'Frequent 10,000 km oil changes (0W-30/5W-30)', cost: '€220–€310', ifIgnored: 'Dilution & turbo bearing wear', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '40,000–80,000 km / 3–6 yrs', action: 'Spark plugs, DOT 4 brake fluid & gearbox oil', cost: '€320–€480', ifIgnored: 'Misfires & brake fade', damageCost: '€850+' },
                  { tier: 'orange', km: '80,000–120,000 km / 5–8 yrs', action: 'High-pressure fuel pump (HPFP) & injector check', cost: '€580–€980', ifIgnored: 'Hard start / lean misfire', damageCost: '€2,200+' },
                  { tier: 'orange', km: '120,000–160,000 km / 7–10 yrs', action: 'Clutch + DMF (manual) or wet 8-DCT oil/filter', cost: '€980–€1,650', ifIgnored: 'Slip / harsh shifts', damageCost: '€2,400+' },
                  { tier: 'orange', km: '160,000–200,000 km / 10–13 yrs', action: 'Intake valve clean & ECS damper overhaul', cost: '€950–€1,650', ifIgnored: 'Lost boost / bouncy ride', damageCost: '€2,200+' },
                  { tier: 'red', km: '200,000–240,000+ km / 12–16 yrs', action: 'Turbocharger, exhaust valve & timing chain kit', cost: '€1,600–€2,800', ifIgnored: 'Boost loss / chain slack', damageCost: '€3,500–€5,500' }
                ]
              },
              de: {
                headline: 'Standfester Facelift-2.0T — Hochdruckpumpe (HPFP) im Blick behalten',
                strengths: ['Robuster Ketten-Theta-II-Block für sportliche Belastung.', 'Verbesserter Turbolader und Ladeluftkühler ab Facelift.'],
                watchouts: ['Hochdruckpumpe (HPFP) und Injektoren sind bekannte Schwachpunkte.', 'Kurze Ölwechsel alle 10.000 km sind Pflicht.'],
                beforeYouBuy: ['Kaltstart auf sauberes Anspringen ohne Aussetzer prüfen.', 'Scheckheft auf 10-Tkm-Ölwechsel und fehlendes Chiptuning checken.', 'Bremssättel und Reifen auf Rennstrecken-Spuren prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–40.000 km / 1–3 J.', action: 'Ölwechsel alle 10.000 km', cost: '220–310 €', ifIgnored: 'Ölverdünnung', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '40.000–80.000 km / 3–6 J.', action: 'Zündkerzen, Brems- & Getriebeöl', cost: '320–480 €', ifIgnored: 'Aussetzer / Fading', damageCost: '850 €+' },
                  { tier: 'orange', km: '80.000–120.000 km / 5–8 J.', action: 'Hochdruckpumpe (HPFP) & Injektoren prüfen', cost: '580–980 €', ifIgnored: 'Startprobleme / Magerlauf', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '120.000–160.000 km / 7–10 J.', action: 'Kupplung + ZMS oder 8-DCT-Ölservice', cost: '980–1.650 €', ifIgnored: 'Rutschen / Schaltrucke', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '160.000–200.000 km / 10–13 J.', action: 'Einlassventile reinigen & ECS-Dämpfer', cost: '950–1.650 €', ifIgnored: 'Leistungsverlust / Poltern', damageCost: '2.200 €+' },
                  { tier: 'red', km: '200.000–240.000+ km / 12–16 J.', action: 'Turbolader, Klappe & Steuerketten-Kit', cost: '1.600–2.800 €', ifIgnored: 'Ladedruckverlust / Kettenriss', damageCost: '3.500–5.500 €' }
                ]
              },
              ru: {
                headline: 'Крепкий рестайлинг 2.0 T-GDI — следите за ТНВД (HPFP)',
                strengths: ['Выносливый цепной блок Theta II под активную езду.', 'Усиленные турбина и интеркулер рестайлинга.'],
                watchouts: ['Известная слабость — топливный насос высокого давления (ТНВД).', 'Обязательна замена масла каждые 10 тыс. км.'],
                beforeYouBuy: ['Проверьте быстрый холодный запуск без провалов тяги.', 'Убедитесь в замене масла раз в 10 тыс. км и отсутствии чипа.', 'Осмотрите суппорты и шины на следы трек-дней.'],
                highMileage: [
                  { tier: 'yellow', km: '0–40 тыс. км / 1–3 г.', action: 'Замена масла каждые 10 тыс. км', cost: '€220–310', ifIgnored: 'Разжижение масла', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '40–80 тыс. км / 3–6 лет', action: 'Свечи, DOT 4 и масло КПП', cost: '€320–480', ifIgnored: 'Пропуски / перегрев', damageCost: '€850+' },
                  { tier: 'orange', km: '80–120 тыс. км / 5–8 лет', action: 'Проверка ТНВД (HPFP) и форсунок', cost: '€580–980', ifIgnored: 'Провалы / бедная смесь', damageCost: '€2 200+' },
                  { tier: 'orange', km: '120–160 тыс. км / 7–10 лет', action: 'Сцепление + ДММ или масло 8-DCT', cost: '€980–1 650', ifIgnored: 'Пробуксовка / толчки', damageCost: '€2 400+' },
                  { tier: 'orange', km: '160–200 тыс. км / 10–13 лет', action: 'Чистка впуска и ревизия амортизаторов ECS', cost: '€950–1 650', ifIgnored: 'Потеря тяги / стуки', damageCost: '€2 200+' },
                  { tier: 'red', km: '200–240+ тыс. км / 12–16 лет', action: 'Турбина, заслонка выхлопа и цепь ГРМ', cost: '€1 600–2 800', ifIgnored: 'Утечка наддува / цепь', damageCost: '€3 500–5 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['6-MT Rev-Match', 'e-LSD Included'], de: ['6-Gang + Zwischengas', 'e-LSD Serie'], ru: ['6-МКПП перегазовка', 'e-LSD в базе'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Reinforced Shell', 'Check Splitters'], de: ['Verstärkter Aufbau', 'Splitter prüfen'], ru: ['Усиленный кузов', 'Осмотр сплиттера'] } },
          electronicsReliability: { score: 7.8, badges: { en: ['Solid Bus', 'Check HPFP Code'], de: ['Stabile Elektrik', 'HPFP prüfen'], ru: ['Надёжная сеть', 'Контроль ТНВД'] } },
          rideNoiseComfort: { score: 6.1, badges: { en: ['Firm ECS Ride', '~72 dB Highway'], de: ['Straffes ECS', '~72 dB Autobahn'], ru: ['Жёсткое ECS', '~72 дБ трасса'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['N Sport Seats', 'Physical Dials'], de: ['N-Sportsitze', 'Echte Tasten'], ru: ['N-сиденья', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.5, badges: { en: ['11.6m Turning', 'Rear Camera Std'], de: ['11,6m Wendekreis', 'Kamera Serie'], ru: ['Разворот 11,6 м', 'Камера в базе'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'ESC Off Mode'], de: ['5★ Euro NCAP', 'ESP abschaltbar'], ru: ['5★ Euro NCAP', 'ESC отключаемая'] } },
          passengerSpaceErgonomics: { score: 7.4, badges: { en: ['5-Door Practical', '2.65m Wheelbase'], de: ['5-Türer-Alltag', '2,65m Radstand'], ru: ['5-дверный', 'База 2,65 м'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['381L / 1,287L', 'Rear Strut Bar'], de: ['381L / 1.287L', 'Domstrebe hinten'], ru: ['381 / 1 287 л', 'Задняя распорка'] } },
          payloadTowing: { score: 3.3, badges: { en: ['0 kg Towing', '440 kg Payload'], de: ['0 kg Anhängelast', '440 kg Zuladung'], ru: ['Прицеп 0 кг', 'Нагрузка 440 кг'] } },
          accelerationOvertaking: { score: 9.3, badges: { en: ['5.9s 0–100 km/h', '250 km/h Vmax'], de: ['5,9s 0–100 km/h', '250 km/h Vmax'], ru: ['5,9с до 100 км/ч', '250 км/ч макс.'] } },
          midRangeTorquePassing: { score: 8.8, badges: { en: ['392 Nm @ 2,100 rpm', 'Huge Pull'], de: ['392 Nm ab 2.100/min', 'Brachialer Zug'], ru: ['392 Н·м с 2 100 об.', 'Мощный подхват'] } },
          handlingAgility: { score: 9.1, badges: { en: ['e-LSD Cornering', 'Forged 19"'], de: ['e-LSD Kurven', 'Schmiede-19"'], ru: ['Зацеп e-LSD', 'Ковка 19"'] } },
          brakingPerformance: { score: 9.4, badges: { en: ['360mm Front Discs', '~34.0m 100–0'], de: ['360mm Bremse', '~34,0m 100–0'], ru: ['Диски 360 мм', '~34,0 м 100–0'] } },
          efficiencyFuel: { score: 4.3, badges: { en: ['8.8–9.8 L/100km', '98 RON Best'], de: ['8,8–9,8 L/100km', 'Super Plus'], ru: ['8,8–9,8 л/100 км', 'АИ-98/100'] } },
          taxInsuranceNorm: { score: 4.4, badges: { en: ['Hot-Hatch Ins.', 'Euro 6d Tax'], de: ['Sport-Versicherung', 'Euro-6d-Steuer'], ru: ['Дорогая страх.', 'Euro 6d налог'] } },
          maintenanceRepairCosts: {
            score: 7.0,
            badges: { en: ['10k Oil Service', '19" UHP Tyres'], de: ['10-Tkm-Ölwechsel', '19"-Sportreifen'], ru: ['Масло раз в 10к', 'Шины 19" UHP'] },
            repairGuide: {
              routine: [
                { when: { en: '10,000 km / 1 yr', de: '10.000 km / 1 Jahr', ru: '10 000 км / 1 год' }, action: { en: 'Engine oil & filter + inspection (circuit duty)', de: 'Öl- & Filterwechsel (sportliches Intervall)', ru: 'Замена масла (спортивный интервал)' }, cost: '€220–€310' },
                { when: { en: '40,000–60,000 km', de: '40.000–60.000 km', ru: '40–60 тыс. км' }, action: { en: 'Spark plugs, gearbox oil & high-temp brake fluid', de: 'Zündkerzen, Getriebeöl & DOT-4-Bremsflüssigkeit', ru: 'Свечи, масло КПП и тормозная жидкость' }, cost: '€340–€490' }
              ],
              critical: [
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'High-pressure fuel pump (HPFP) replacement', de: 'Hochdruckpumpe (HPFP) erneuern', ru: 'Замена ТНВД (HPFP)' }, cost: '€580–€980', risk: { en: 'Fuel cut under load or limp mode', de: 'Aussetzer unter Last / Notlauf', ru: 'Провалы тяги и аварийный режим' }, damage: '€2,000+' },
                { when: { en: '50,000–110,000 km', de: '50.000–110.000 km', ru: '50–110 тыс. км' }, action: { en: 'Valved exhaust spring & actuator check', de: 'Auspuffklappen-Feder & Steller erneuern', ru: 'Пружина и привод заслонки выхлопа' }, cost: '€180–€380', risk: { en: 'Persistent rear rattle / stuck closed valve', de: 'Klappern hinten / feste Klappe', ru: 'Дребезг или заклинившая заслонка' }, damage: '€650+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Iconic Blue', 'High Resale'], de: ['Kult-Status', 'Extrem wertstabil'], ru: ['Культовый N', 'Топ-ликвидность'] } }
        }
      },
      {
        id: '2.0-tgdi-275',
        defaultGearboxId: '6-mt-n',
        gearboxes: [{ id: '6-mt-n', isDefault: true }],
        buyerFitGroup: 'perf-pre',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 275,
        drivetrain: 'FWD',
        engineBadge: '2.0L T-GDI Perf. • 275 HP',
        engineSubLabel: {
          en: '2.0L Theta II Perf. (10/2017–03/2021) • 6-MT • 353 Nm',
          de: '2.0L Theta II Perf. (10/2017–03/2021) • 6-Gang • 353 Nm',
          ru: '2.0L Theta II Perf. (10/2017–03/2021) • 6-МКПП • 353 Н·м'
        },
        originalMsrp: { en: '€33,100 New', de: '33.100 € Neu', ru: '€33 100 новый' },
        estUsedPrice: '€24,800',
        perkLabel: { en: 'e-LSD • Loud Exhaust • Manual Only', de: 'e-LSD • Kerniger Sound • Nur 6-Gang', ru: 'e-LSD • Громкий выхлоп • 6-МКПП' },
        remarkablePositives: {
          en: [
            'Iconic loud valved exhaust (pre-GPF loudest)',
            'Sharp chassis with e-LSD and 345 mm brakes',
            'Lower used price than facelift 280 HP models',
            'Practical 5-door body with 381 L boot',
            'Strong resale value across Europe'
          ],
          de: [
            'Legendärer kerniger Klappenauspuff (vor OPF)',
            'Agiles Sportfahrwerk mit e-LSD & 345-mm-Bremse',
            'Spürbar günstiger gebraucht als das 280-PS-FL',
            'Alltagstauglicher 5-Türer mit 381 L Kofferraum',
            'Sehr stabiler Werterhalt in ganz Europa'
          ],
          ru: [
            'Знаменитый громкий выхлоп с прострелами',
            'Острое шасси с e-LSD и тормозами 345 мм',
            'Заметно дешевле рестайлинга 280 л.с.',
            'Практичный 5-дв. кузов с багажником 381 л',
            'Высокая ликвидность в Европе'
          ]
        },
        notableNegatives: {
          en: [
            'Early 5th/6th gear synchro wear on 2017–2019 cars',
            'High-pressure fuel pump failure risk',
            'Firm ride even in softest Normal mode',
            'Thirsty 8.9–9.9 L/100km (98 RON preferred)',
            'Not rated for trailer towing (0 kg)'
          ],
          de: [
            'Frühe 2017–2019er: Synchronringe 5./6. Gang prüfen',
            'Hochdruckpumpe (HPFP) als bekannte Schwachstelle',
            'Straffes Sportfahrwerk selbst im Normal-Modus',
            'Hoher Verbrauch: 8,9–9,9 L/100km (Super Plus)',
            'Keine Anhängelast freigegeben (0 kg)'
          ],
          ru: [
            'Ранние 2017–2019 гг.: слабые синхронизаторы 5/6',
            'Риск выхода из строя ТНВД (HPFP)',
            'Жёсткая подвеска даже в Normal',
            'Высокий расход 8,9–9,9 л/100 км',
            'Нет допуска на прицеп (0 кг)'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Theta II T-GDI', de: '2.0L Reihenvierzylinder Theta II', ru: '2.0L R4 Theta II T-GDI' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: 'FWD · e-LSD',
          tractionDiff: '@tractionFwdLsd',
          towingBraked: '0 kg',
          sprint0100: '6.1 s',
          topSpeed: '250 km/h',
          peakTorque: '353 Nm @ 1,450–4,700 rpm',
          passingPunch: { en: 'Strong · Instant Mid-Range', de: 'Kräftig · Sofortiger Schub', ru: 'Мощная · Ранний подхват' },
          realWorldFuel: '8.9–9.9 L/100km',
          tankRange: '50 L (~530 km)',
          euroNorm: 'Euro 6 / 6d-TEMP',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.6,
            badges: { en: ['Chain G4KH', 'Watch HPFP'], de: ['Ketten-G4KH', 'HPFP prüfen'], ru: ['Цепной G4KH', 'Следить за ТНВД'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Theta II T-GDI (G4KH)', de: '2.0L Reihenvierzylinder Theta II T-GDI (G4KH)', ru: '2.0L рядный 4-цил. Theta II T-GDI (G4KH)' } },
                  { k: 'displacement', v: '1,998 cc' },
                  { k: 'output', v: { en: '202 kW (275 HP)', de: '202 kW (275 PS)', ru: '202 кВт (275 л.с.)' } },
                  { k: 'fuelTiming', v: { en: 'Petrol · Timing Chain', de: 'Benzin · Steuerkette', ru: 'Бензин · Цепь ГРМ' } }
                ],
                note: { en: 'Original Performance spec famous for its exuberant exhaust crackle; shares the facelift’s sturdy block and HPFP watchout.', de: 'Ursprüngliche Performance-Version mit berühmtem Auspuffsound; robuster Block, HPFP beachten.', ru: 'Первая версия Performance с культовым звуком выхлопа; крепкий мотор, проверять ТНВД.' }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Original 275 HP i30 N — Check 5th/6th Synchros & HPFP',
                strengths: ['Strong chain-driven 2.0T block and exuberant factory sound.', 'Great value compared with higher-priced 280 HP facelift models.'],
                watchouts: ['Early 2017–2019 manual gearboxes had known 5th/6th gear synchro crunch.', 'High-pressure fuel pump (HPFP) wear causes hesitation under load.'],
                beforeYouBuy: ['Shift briskly into 5th and 6th at warm temps to confirm zero synchro crunch.', 'Check cold start and full-throttle pull for fuel-cut hesitation.', 'Verify 10,000 km oil history and stock ECU.'],
                highMileage: [
                  { tier: 'yellow', km: '0–40,000 km / 1–3 yrs', action: '10,000 km synthetic oil changes', cost: '€220–€310', ifIgnored: 'Dilution & turbo wear', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '40,000–80,000 km / 3–6 yrs', action: 'Spark plugs, DOT 4 fluid & gearbox oil', cost: '€320–€480', ifIgnored: 'Misfires & brake fade', damageCost: '€850+' },
                  { tier: 'orange', km: '80,000–120,000 km / 5–8 yrs', action: 'HPFP fuel pump & synchro inspection', cost: '€580–€1,200', ifIgnored: 'Fuel cut / gear grind', damageCost: '€2,400+' },
                  { tier: 'orange', km: '120,000–160,000 km / 7–10 yrs', action: 'Manual clutch kit + dual-mass flywheel', cost: '€980–€1,550', ifIgnored: 'Clutch slip', damageCost: '€1,900+' },
                  { tier: 'orange', km: '160,000–200,000 km / 10–13 yrs', action: 'Intake clean & ECS dampers', cost: '€950–€1,650', ifIgnored: 'Lost boost / ride wear', damageCost: '€2,200+' },
                  { tier: 'red', km: '200,000–240,000+ km / 12–16 yrs', action: 'Turbocharger & timing chain kit', cost: '€1,550–€2,600', ifIgnored: 'Boost loss / chain slack', damageCost: '€3,500–€5,500' }
                ]
              },
              de: {
                headline: 'Erster 275-PS-i30-N — Synchronringe 5./6. Gang & HPFP prüfen',
                strengths: ['Starker Ketten-2.0T und begeisternder Seriensound.', 'Attraktiver Gebrauchtwagenpreis gegenüber dem Facelift.'],
                watchouts: ['Frühe 2017–2019er-Schaltgetriebe hatten Probleme mit 5./6.-Gang-Synchronringen.', 'Hochdruckpumpe (HPFP) kann unter Last aussetzen.'],
                beforeYouBuy: ['Warm zügig in den 5. und 6. Gang schalten und auf Kratzen achten.', 'Vollgas-Durchzug auf Aussetzer testen.', '10-Tkm-Ölwechsel und Serienzustand prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–40.000 km / 1–3 J.', action: 'Ölwechsel alle 10.000 km', cost: '220–310 €', ifIgnored: 'Ölverdünnung', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '40.000–80.000 km / 3–6 J.', action: 'Zündkerzen, DOT 4 & Getriebeöl', cost: '320–480 €', ifIgnored: 'Aussetzer / Fading', damageCost: '850 €+' },
                  { tier: 'orange', km: '80.000–120.000 km / 5–8 J.', action: 'HPFP & Synchronringe prüfen', cost: '580–1.200 €', ifIgnored: 'Notlauf / Gang-Kratzen', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '120.000–160.000 km / 7–10 J.', action: 'Kupplungssatz + ZMS erneuern', cost: '980–1.550 €', ifIgnored: 'Rutschen', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '160.000–200.000 km / 10–13 J.', action: 'Einlassventile & ECS-Dämpfer', cost: '950–1.650 €', ifIgnored: 'Leistungsverlust', damageCost: '2.200 €+' },
                  { tier: 'red', km: '200.000–240.000+ km / 12–16 J.', action: 'Turbolader & Steuerketten-Kit', cost: '1.550–2.600 €', ifIgnored: 'Kettenriss / Druckverlust', damageCost: '3.500–5.500 €' }
                ]
              },
              ru: {
                headline: 'Первый i30 N (275 л.с.) — проверьте 5/6 передачи и ТНВД',
                strengths: ['Крепкий цепной блок и яркий заводской звук.', 'Выгоднее рестайлинга на вторичном рынке.'],
                watchouts: ['На ранних 2017–2019 гг. возможен хруст синхронизаторов 5/6 передач.', 'ТНВД (HPFP) склонен к износу под нагрузкой.'],
                beforeYouBuy: ['На прогретом авто резко включите 5-ю и 6-ю передачи.', 'Проверьте разгон в пол на отсутствие провалов.', 'Убедитесь в замене масла каждые 10 тыс. км.'],
                highMileage: [
                  { tier: 'yellow', km: '0–40 тыс. км / 1–3 г.', action: 'Замена масла каждые 10 тыс. км', cost: '€220–310', ifIgnored: 'Разжижение', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '40–80 тыс. км / 3–6 лет', action: 'Свечи, DOT 4 и масло КПП', cost: '€320–480', ifIgnored: 'Пропуски / перегрев', damageCost: '€850+' },
                  { tier: 'orange', km: '80–120 тыс. км / 5–8 лет', action: 'ТНВД и проверка синхронизаторов', cost: '€580–1 200', ifIgnored: 'Провалы / хруст', damageCost: '€2 400+' },
                  { tier: 'orange', km: '120–160 тыс. км / 7–10 лет', action: 'Сцепление + ДММ', cost: '€980–1 550', ifIgnored: 'Пробуксовка', damageCost: '€1 900+' },
                  { tier: 'orange', km: '160–200 тыс. км / 10–13 лет', action: 'Чистка впуска и ECS', cost: '€950–1 650', ifIgnored: 'Потеря тяги', damageCost: '€2 200+' },
                  { tier: 'red', km: '200–240+ тыс. км / 12–16 лет', action: 'Турбина и цепь ГРМ', cost: '€1 550–2 600', ifIgnored: 'Утечка наддува / цепь', damageCost: '€3 500–5 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['Check 5/6 Synchro', 'e-LSD Included'], de: ['5./6. Gang prüfen', 'e-LSD Serie'], ru: ['Проверить 5/6', 'e-LSD в базе'] } },
          buildQualityRust: { score: 7.6, badges: { en: ['Reinforced Shell', 'Check Splitters'], de: ['Verstärkter Aufbau', 'Splitter prüfen'], ru: ['Усиленный кузов', 'Осмотр сплиттера'] } },
          electronicsReliability: { score: 7.8, badges: { en: ['Solid Bus', 'Check HPFP'], de: ['Stabile Elektrik', 'HPFP prüfen'], ru: ['Надёжная сеть', 'Контроль ТНВД'] } },
          rideNoiseComfort: { score: 6.0, badges: { en: ['Loudest Exhaust', 'Firm ECS Ride'], de: ['Kerniger Sound', 'Straffes ECS'], ru: ['Громкий выхлоп', 'Жёсткое ECS'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['N Sport Seats', 'Physical Dials'], de: ['N-Sportsitze', 'Echte Tasten'], ru: ['N-сиденья', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.5, badges: { en: ['11.6m Turning', 'Rear Camera Std'], de: ['11,6m Wendekreis', 'Kamera Serie'], ru: ['Разворот 11,6 м', 'Камера в базе'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'ESC Off Mode'], de: ['5★ Euro NCAP', 'ESP abschaltbar'], ru: ['5★ Euro NCAP', 'ESC отключаемая'] } },
          passengerSpaceErgonomics: { score: 7.4, badges: { en: ['5-Door Practical', '2.65m Wheelbase'], de: ['5-Türer-Alltag', '2,65m Radstand'], ru: ['5-дверный', 'База 2,65 м'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['381L / 1,287L', 'Rear Strut Bar'], de: ['381L / 1.287L', 'Domstrebe hinten'], ru: ['381 / 1 287 л', 'Задняя распорка'] } },
          payloadTowing: { score: 3.3, badges: { en: ['0 kg Towing', '440 kg Payload'], de: ['0 kg Anhängelast', '440 kg Zuladung'], ru: ['Прицеп 0 кг', 'Нагрузка 440 кг'] } },
          accelerationOvertaking: { score: 9.3, badges: { en: ['6.1s 0–100 km/h', '250 km/h Vmax'], de: ['6,1s 0–100 km/h', '250 km/h Vmax'], ru: ['6,1с до 100 км/ч', '250 км/ч макс.'] } },
          midRangeTorquePassing: { score: 8.4, badges: { en: ['353 Nm @ 1,450 rpm', 'Instant Pull'], de: ['353 Nm ab 1.450/min', 'Direkter Schub'], ru: ['353 Н·м с 1 450 об.', 'Ранний подхват'] } },
          handlingAgility: { score: 9.0, badges: { en: ['e-LSD Cornering', 'Playful Rear'], de: ['e-LSD Kurven', 'Lebendiges Heck'], ru: ['Зацеп e-LSD', 'Живой баланс'] } },
          brakingPerformance: { score: 9.4, badges: { en: ['345mm Front Discs', '~34.0m 100–0'], de: ['345mm Bremse', '~34,0m 100–0'], ru: ['Диски 345 мм', '~34,0 м 100–0'] } },
          efficiencyFuel: { score: 4.2, badges: { en: ['8.9–9.9 L/100km', '98 RON Best'], de: ['8,9–9,9 L/100km', 'Super Plus'], ru: ['8,9–9,9 л/100 км', 'АИ-98/100'] } },
          taxInsuranceNorm: { score: 4.5, badges: { en: ['Hot-Hatch Ins.', 'Euro 6 Tax'], de: ['Sport-Versicherung', 'Euro-6-Steuer'], ru: ['Дорогая страх.', 'Euro 6 налог'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['10k Oil Service', '19" UHP Tyres'], de: ['10-Tkm-Ölwechsel', '19"-Sportreifen'], ru: ['Масло раз в 10к', 'Шины 19" UHP'] },
            repairGuide: {
              routine: [
                { when: { en: '10,000 km / 1 yr', de: '10.000 km / 1 Jahr', ru: '10 000 км / 1 год' }, action: { en: 'Engine oil & filter service', de: 'Öl- & Filterwechsel (Sportintervall)', ru: 'Замена масла и фильтра' }, cost: '€220–€310' },
                { when: { en: '40,000–60,000 km', de: '40.000–60.000 km', ru: '40–60 тыс. км' }, action: { en: 'Spark plugs, gearbox oil & brake fluid', de: 'Zündkerzen, Getriebeöl & DOT 4', ru: 'Свечи, масло КПП и DOT 4' }, cost: '€340–€490' }
              ],
              critical: [
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'High-pressure fuel pump (HPFP)', de: 'Hochdruckpumpe (HPFP)', ru: 'Замена ТНВД (HPFP)' }, cost: '€580–€980', risk: { en: 'Fuel cut under load', de: 'Aussetzer unter Last', ru: 'Провалы тяги' }, damage: '€2,000+' },
                { when: { en: '60,000–140,000 km', de: '60.000–140.000 km', ru: '60–140 тыс. км' }, action: { en: '5th/6th gear synchro refresh (2017–2019)', de: 'Synchronringe 5./6. Gang (2017–2019)', ru: 'Синхронизаторы 5/6 передач' }, cost: '€950–€1,650', risk: { en: 'Crunching shifts / gear pop-out', de: 'Kratzen / herausspringender Gang', ru: 'Хруст / вылетание передачи' }, damage: '€2,400+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Pre-FL Value', 'High Resale'], de: ['Stark gefragt', 'Hoher Restwert'], ru: ['Выгодный N', 'Топ-ликвидность'] } }
        }
      },
      {
        id: '2.0-tgdi-250',
        defaultGearboxId: '6-mt-n',
        gearboxes: [{ id: '6-mt-n', isDefault: true }],
        buyerFitGroup: 'base-250',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 250,
        drivetrain: 'FWD',
        engineBadge: '2.0L T-GDI Base • 250 HP',
        engineSubLabel: {
          en: '2.0L Theta II Base (10/2017–02/2024) • 6-MT • 353 Nm',
          de: '2.0L Theta II Basis (10/2017–02/2024) • 6-Gang • 353 Nm',
          ru: '2.0L Theta II База (10/2017–02/2024) • 6-МКПП • 353 Н·м'
        },
        originalMsrp: { en: '€30,900 New', de: '30.900 € Neu', ru: '€30 900 новый' },
        estUsedPrice: '€22,400',
        perkLabel: { en: 'Entry 250 HP N • 18" Comfort Ride', de: 'Einstiegs-N • 18"-Felgen etwas sanfter', ru: 'Базовый N • Диски 18" мягче' },
        remarkablePositives: {
          en: [
            'Same tough 2.0T block & 353 Nm torque',
            'Slightly softer 18" wheel ride for daily roads',
            'Lowest purchase price in the i30 N lineup',
            'Practical 5-door cabin with 381 L boot',
            'Strong resale value across Germany'
          ],
          de: [
            'Gleicher robuster 2.0T-Block mit 353 Nm',
            'Auf 18"-Felgen minimal komfortabler im Alltag',
            'Günstigster Einstieg in die i30-N-Familie',
            'Praktischer 5-Türer mit 381 L Kofferraum',
            'Hoher Werterhalt auf dem deutschen Markt'
          ],
          ru: [
            'Тот же крепкий 2.0T с моментом 353 Н·м',
            'Чуть мягче на 18" дисках для плохих дорог',
            'Самая доступная цена в линейке i30 N',
            'Практичный 5-дверный кузов (381 л)',
            'Хорошая ликвидность на вторичке'
          ]
        },
        notableNegatives: {
          en: [
            'Lacks Performance electronic LSD (open diff)',
            'Smaller 330 mm brakes & no valved exhaust',
            'Harder to resell than Performance models',
            'Thirsty 8.6–9.6 L/100km petrol usage',
            'Not rated for trailer towing (0 kg)'
          ],
          de: [
            'Ohne elektronische Differenzialsperre (offenes Diff)',
            'Kleinere 330-mm-Bremse & ohne Klappenauspuff',
            'Schwerer wiederverkäuflich als Performance-Modelle',
            'Hoher Verbrauch: 8,6–9,6 L/100km',
            'Keine Anhängelast freigegeben (0 kg)'
          ],
          ru: [
            'Нет электронной блокировки e-LSD',
            'Меньшие тормоза 330 мм и выхлоп без заслонок',
            'Сложнее продать, чем версию Performance',
            'Расход 8,6–9,6 л/100 км',
            'Нет допуска на прицеп (0 кг)'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Theta II T-GDI (250)', de: '2.0L Reihenvierzylinder Theta II (250)', ru: '2.0L R4 Theta II T-GDI (250)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: 'FWD · Open Diff',
          tractionDiff: '@tractionFwdOpen',
          towingBraked: '0 kg',
          sprint0100: '6.4 s',
          topSpeed: '250 km/h',
          peakTorque: '353 Nm @ 1,450–4,000 rpm',
          passingPunch: { en: 'Strong · Broad 353 Nm Pull', de: 'Kräftig · 353 Nm ab 1.450/min', ru: 'Мощная · Тяга 353 Н·м' },
          realWorldFuel: '8.6–9.6 L/100km',
          tankRange: '50 L (~545 km)',
          euroNorm: 'Euro 6 / 6d',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['Chain G4KH', 'Watch HPFP'], de: ['Ketten-G4KH', 'HPFP prüfen'], ru: ['Цепной G4KH', 'Следить за ТНВД'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0L Inline-4 Theta II T-GDI Base (G4KH)', de: '2.0L Reihenvierzylinder Theta II T-GDI Basis (G4KH)', ru: '2.0L рядный 4-цил. Theta II T-GDI база (G4KH)' } },
                  { k: 'displacement', v: '1,998 cc' },
                  { k: 'output', v: { en: '184 kW (250 HP)', de: '184 kW (250 PS)', ru: '184 кВт (250 л.с.)' } },
                  { k: 'fuelTiming', v: { en: 'Petrol · Timing Chain', de: 'Benzin · Steuerkette', ru: 'Бензин · Цепь ГРМ' } }
                ],
                note: { en: 'Same core 2.0T block as Performance, tuned slightly softer without the e-LSD or active exhaust.', de: 'Identischer 2.0T-Block wie im Performance, jedoch ohne Sperre und Klappenauspuff.', ru: 'Тот же мотор 2.0T, что у Performance, но без блокировки e-LSD и заслонок выхлопа.' }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Entry 250 HP i30 N — Same Engine, Open Diff & Softer 18" Wheels',
                strengths: ['Shares the Performance model’s stout chain-driven 2.0T engine and 353 Nm torque.', 'Cheaper 18-inch tyres and softer everyday compliance.'],
                watchouts: ['No electronic LSD, smaller 330 mm brakes, and no valved exhaust limit resale appeal versus Performance trims.'],
                beforeYouBuy: ['Verify stock ECU and 10,000 km oil changes.', 'Check cold start and 5th/6th gear shift smoothness on pre-2020 cars.', 'Inspect brake calipers, tyres, and full-throttle pull for fuel-cut hesitation or hard circuit wear.'],
                highMileage: [
                  { tier: 'yellow', km: '0–40,000 km / 1–3 yrs', action: '10,000 km oil service', cost: '€210–€290', ifIgnored: 'Dilution', damageCost: '€1,000+' },
                  { tier: 'yellow', km: '40,000–80,000 km / 3–6 yrs', action: 'Spark plugs, DOT 4 & gearbox oil', cost: '€310–€460', ifIgnored: 'Misfires', damageCost: '€800+' },
                  { tier: 'orange', km: '80,000–120,000 km / 5–8 yrs', action: 'HPFP fuel pump check', cost: '€580–€980', ifIgnored: 'Fuel cut', damageCost: '€2,000+' },
                  { tier: 'orange', km: '120,000–160,000 km / 7–10 yrs', action: 'Clutch + DMF replacement', cost: '€950–€1,480', ifIgnored: 'Clutch slip', damageCost: '€1,850+' },
                  { tier: 'orange', km: '160,000–200,000 km / 10–13 yrs', action: 'Intake clean & ECS dampers', cost: '€920–€1,600', ifIgnored: 'Lost power', damageCost: '€2,100+' },
                  { tier: 'red', km: '200,000–240,000+ km / 12–16 yrs', action: 'Turbo & timing chain kit', cost: '€1,500–€2,500', ifIgnored: 'Boost loss / chain', damageCost: '€3,400–€5,200' }
                ]
              },
              de: {
                headline: 'Einstiegs-i30-N (250 PS) — gleicher Motor ohne Sperre',
                strengths: ['Identischer 2.0T-Block mit 353 Nm.', 'Günstigere 18"-Reifen und etwas sanfterer Alltagskomfort.'],
                watchouts: ['Ohne e-LSD, ohne Klappenauspuff und mit kleinerer Bremse — gebraucht weniger gefragt als Performance.'],
                beforeYouBuy: ['Serienzustand und 10-Tkm-Ölwechsel prüfen.', 'Bei frühen Baujahren 5./6. Gang sauber schalten testen.', 'Bremssättel, Reifen und Vollgas-Durchzug auf Aussetzer oder harte Rennstrecken-Spuren prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–40.000 km / 1–3 J.', action: 'Ölwechsel alle 10.000 km', cost: '210–290 €', ifIgnored: 'Ölverdünnung', damageCost: '1.000 €+' },
                  { tier: 'yellow', km: '40.000–80.000 km / 3–6 J.', action: 'Zündkerzen, DOT 4 & Getriebeöl', cost: '310–460 €', ifIgnored: 'Aussetzer', damageCost: '800 €+' },
                  { tier: 'orange', km: '80.000–120.000 km / 5–8 J.', action: 'Hochdruckpumpe (HPFP) prüfen', cost: '580–980 €', ifIgnored: 'Aussetzer', damageCost: '2.000 €+' },
                  { tier: 'orange', km: '120.000–160.000 km / 7–10 J.', action: 'Kupplung + ZMS erneuern', cost: '950–1.480 €', ifIgnored: 'Rutschen', damageCost: '1.850 €+' },
                  { tier: 'orange', km: '160.000–200.000 km / 10–13 J.', action: 'Einlassventile & ECS-Dämpfer', cost: '920–1.600 €', ifIgnored: 'Leistungsverlust', damageCost: '2.100 €+' },
                  { tier: 'red', km: '200.000–240.000+ km / 12–16 J.', action: 'Turbo & Steuerketten-Kit', cost: '1.500–2.500 €', ifIgnored: 'Kettenriss', damageCost: '3.400–5.200 €' }
                ]
              },
              ru: {
                headline: 'Базовый i30 N (250 л.с.) — тот же мотор без блокировки',
                strengths: ['Тот же крепкий 2.0T с моментом 353 Н·м.', 'Дешевле шины 18" и чуть мягче ход.'],
                watchouts: ['Нет e-LSD, меньше тормоза и нет заслонок выхлопа — слабее спрос на вторичке.'],
                beforeYouBuy: ['Проверьте отсутствие чипа и замену масла раз в 10 тыс. км.', 'На ранних авто проверьте 5/6 передачи.', 'Осмотрите тормоза, шины и проверьте разгон в пол на отсутствие провалов тяги.'],
                highMileage: [
                  { tier: 'yellow', km: '0–40 тыс. км / 1–3 г.', action: 'Замена масла каждые 10 тыс. км', cost: '€210–290', ifIgnored: 'Разжижение', damageCost: '€1 000+' },
                  { tier: 'yellow', km: '40–80 тыс. км / 3–6 лет', action: 'Свечи, DOT 4 и масло КПП', cost: '€310–460', ifIgnored: 'Пропуски', damageCost: '€800+' },
                  { tier: 'orange', km: '80–120 тыс. км / 5–8 лет', action: 'Проверка ТНВД (HPFP)', cost: '€580–980', ifIgnored: 'Провалы', damageCost: '€2 000+' },
                  { tier: 'orange', km: '120–160 тыс. км / 7–10 лет', action: 'Сцепление + ДММ', cost: '€950–1 480', ifIgnored: 'Пробуксовка', damageCost: '€1 850+' },
                  { tier: 'orange', km: '160–200 тыс. км / 10–13 лет', action: 'Чистка впуска и ECS', cost: '€920–1 600', ifIgnored: 'Потеря тяги', damageCost: '€2 100+' },
                  { tier: 'red', km: '200–240+ тыс. км / 12–16 лет', action: 'Турбина и цепь ГРМ', cost: '€1 500–2 500', ifIgnored: 'Утечка наддува', damageCost: '€3 400–5 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['6-MT Rev-Match', 'Open Diff Only'], de: ['6-Gang + Zwischengas', 'Ohne Sperre'], ru: ['6-МКПП перегазовка', 'Без e-LSD'] } },
          buildQualityRust: { score: 7.6, badges: { en: ['Reinforced Shell', 'No Strut Brace'], de: ['Verstärkter Aufbau', 'Ohne Domstrebe'], ru: ['Усиленный кузов', 'Без распорки'] } },
          electronicsReliability: { score: 7.8, badges: { en: ['Solid Bus', 'Check HPFP'], de: ['Stabile Elektrik', 'HPFP prüfen'], ru: ['Надёжная сеть', 'Контроль ТНВД'] } },
          rideNoiseComfort: { score: 6.5, badges: { en: ['18" Softer Ride', 'Quieter Exhaust'], de: ['18"-Räder sanfter', 'Leiserer Auspuff'], ru: ['Мягче на 18"', 'Тише выхлоп'] } },
          interiorQualityFeatures: { score: 7.4, badges: { en: ['N Sport Seats', 'Physical Dials'], de: ['N-Sportsitze', 'Echte Tasten'], ru: ['N-сиденья', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 6.7, badges: { en: ['18" Slightly Nimbler', 'Rear Camera Std'], de: ['Etwas handlicher', 'Kamera Serie'], ru: ['Чуть манёвреннее', 'Камера в базе'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', 'ESC Off Mode'], de: ['5★ Euro NCAP', 'ESP abschaltbar'], ru: ['5★ Euro NCAP', 'ESC отключаемая'] } },
          passengerSpaceErgonomics: { score: 7.4, badges: { en: ['5-Door Practical', '2.65m Wheelbase'], de: ['5-Türer-Alltag', '2,65m Radstand'], ru: ['5-дверный', 'База 2,65 м'] } },
          interiorBootSpace: { score: 6.6, badges: { en: ['395L / 1,301L', 'No Rear Bar'], de: ['395L / 1.301L', 'Ohne Strebe'], ru: ['395 / 1 301 л', 'Без распорки'] } },
          payloadTowing: { score: 3.3, badges: { en: ['0 kg Towing', '440 kg Payload'], de: ['0 kg Anhängelast', '440 kg Zuladung'], ru: ['Прицеп 0 кг', 'Нагрузка 440 кг'] } },
          accelerationOvertaking: { score: 9.0, badges: { en: ['6.4s 0–100 km/h', '250 km/h Vmax'], de: ['6,4s 0–100 km/h', '250 km/h Vmax'], ru: ['6,4с до 100 км/ч', '250 км/ч макс.'] } },
          midRangeTorquePassing: { score: 8.4, badges: { en: ['353 Nm @ 1,450 rpm', 'Strong Pull'], de: ['353 Nm ab 1.450/min', 'Starker Zug'], ru: ['353 Н·м с 1 450 об.', 'Хороший подхват'] } },
          handlingAgility: { score: 8.3, badges: { en: ['Sharp Turn-In', 'No e-LSD Lock'], de: ['Agil & Präzise', 'Ohne Sperre'], ru: ['Острый руль', 'Без e-LSD'] } },
          brakingPerformance: { score: 9.4, badges: { en: ['330mm Front Discs', '~34.5m 100–0'], de: ['330mm Bremse', '~34,5m 100–0'], ru: ['Диски 330 мм', '~34,5 м 100–0'] } },
          efficiencyFuel: { score: 4.5, badges: { en: ['8.6–9.6 L/100km', '98 RON Best'], de: ['8,6–9,6 L/100km', 'Super Plus'], ru: ['8,6–9,6 л/100 км', 'АИ-98/100'] } },
          taxInsuranceNorm: { score: 4.8, badges: { en: ['Hot-Hatch Ins.', 'Euro 6 Tax'], de: ['Sport-Versicherung', 'Euro-6-Steuer'], ru: ['Дорогая страх.', 'Euro 6 налог'] } },
          maintenanceRepairCosts: {
            score: 7.3,
            badges: { en: ['Cheaper 18" Tyres', '10k Oil Service'], de: ['Günstigere 18"-Reifen', '10-Tkm-Öl'], ru: ['Дешевле 18" шины', 'Масло раз в 10к'] },
            repairGuide: {
              routine: [
                { when: { en: '10,000 km / 1 yr', de: '10.000 km / 1 Jahr', ru: '10 000 км / 1 год' }, action: { en: 'Engine oil & filter service', de: 'Öl- & Filterwechsel', ru: 'Замена масла и фильтра' }, cost: '€210–€290' },
                { when: { en: '40,000–60,000 km', de: '40.000–60.000 km', ru: '40–60 тыс. км' }, action: { en: 'Spark plugs, gearbox oil & brake fluid', de: 'Zündkerzen, Getriebeöl & DOT 4', ru: 'Свечи, масло КПП и DOT 4' }, cost: '€320–€470' }
              ],
              critical: [
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'High-pressure fuel pump (HPFP)', de: 'Hochdruckpumpe (HPFP)', ru: 'Замена ТНВД (HPFP)' }, cost: '€580–€980', risk: { en: 'Fuel cut under load', de: 'Aussetzer unter Last', ru: 'Провалы тяги' }, damage: '€2,000+' },
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Front drop links & suspension bushes', de: 'Koppelstangen & Querlenkerbuchsen', ru: 'Стойки стаб. и сайлентблоки' }, cost: '€360–€620', risk: { en: 'Clunking & tyre wear', de: 'Poltern & Reifenverschleiß', ru: 'Стук и износ шин' }, damage: '€950+' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Strong Floor', 'Entry N Value'], de: ['Hoher Restwert', 'Einstiegs-N'], ru: ['Высокий остаток', 'Вход в N'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Performance Blue', code: 'XFB', hex: '#78b7d9', glow: 'rgba(120, 183, 217, 0.28)', isDefault: true },
    { name: 'Polar White', code: 'PYW', hex: '#f2f3f0', glow: 'rgba(242, 243, 240, 0.18)' },
    { name: 'Phantom Black Pearl', code: 'PAE', hex: '#15171c', glow: 'rgba(55, 65, 81, 0.22)' },
    { name: 'Shadow Grey', code: 'T2G', hex: '#6e757a', glow: 'rgba(110, 117, 122, 0.22)' },
    { name: 'Dark Knight Grey', code: 'YG7', hex: '#464b50', glow: 'rgba(70, 75, 80, 0.22)' },
    { name: 'Engine Red', code: 'JHR', hex: '#b51f29', glow: 'rgba(181, 31, 41, 0.22)' },
    { name: 'Sunset Red', code: 'WR6', hex: '#9e252e', glow: 'rgba(158, 37, 46, 0.22)' }
  ],
  engineDates: {
    '2.0-tgdi-280': '04/2021–02/2024',
    '2.0-tgdi-275': '10/2017–03/2021',
    '2.0-tgdi-250': '10/2017–02/2024'
  },
  inDepth: {
    defaultEngineId: '2.0-tgdi-280',
    defaultGroupKey: 'perf-fl',
    verdict: {
      en: 'The Hyundai i30 N (PD) is one of the **most entertaining hot hatches** ever built in Europe — engineered under Albert Biermann to deliver raw steering feel, a **dramatic valved exhaust**, and genuine Nürburgring toughness at a lower entry price than a Honda Civic Type R or VW Golf R.\n\nThe **2021–2024 Facelift Performance (280 PS)** is the definitive version: upgraded turbo yielding **392 Nm**, forged 19-inch wheels, **360 mm front brakes**, and the brilliant optional **8-speed wet N DCT**. Pre-facelift **275 PS** cars remain a used bargain with an even rowdier pre-GPF soundtrack.\n\nExpect a **firm ride even in Normal mode**, 98 RON thirst (**8.8–10.0 L/100km**), and watchouts around the **high-pressure fuel pump (HPFP)** plus early 5th/6th gear synchros. Buy an unmodified **Performance in Performance Blue** with strict 10,000 km oil records.',
      de: 'Der Hyundai i30 N (PD) zählt zu den **unterhaltsamsten Hot Hatches** Europas — entwickelt unter Albert Biermann für direktes Fahrgefühl, **kernigen Klappenauspuff** und echte Nordschleifen-Haltbarkeit zu faireren Preisen als Civic Type R oder Golf R.\n\nDas **Facelift Performance (280 PS)** ist die reifste Ausbaustufe: größerer Turbo mit **392 Nm**, geschmiedete 19"-Felgen, **360-mm-Bremse** und optional das starke **8-Gang-Nass-DCT**. Der frühe **275-PS-Performance** bleibt gebraucht ein heißer Tipp mit legendärem Klang.\n\nTypische Kompromisse sind das **straffe Sportfahrwerk selbst in Normal**, **8,8–10,0 L/100km (Super Plus)** sowie die **Hochdruckpumpe (HPFP)** und Synchronringe bei frühen Baujahren. Ein unverbastelter **Performance in Performance Blue** mit 10-Tkm-Ölwechseln ist ein Volltreffer.',
      ru: 'Hyundai i30 N (PD) — один из **самых ярких хот-хэтчей** Европы, созданный командой Альберта Бирманна ради живого руля, **громкого выхлопа с заслонками** и выносливости на Нюрбургринге за более разумные деньги, чем Civic Type R или Golf R.\n\n**Рестайлинг Performance (280 л.с.)** — лучшая версия: усиленная турбина и **392 Н·м**, ковка 19", тормоза **360 мм** и отличный опциональный **мокрый 8-DCT**. Дорестайлинговый **275 л.с.** подкупает ценой и ещё более дерзким звуком.\n\nИз компромиссов — **жёсткая подвеска даже в Normal**, расход **8,8–10,0 л/100 км (АИ-98)** и известные вопросы по **ТНВД (HPFP)** и синхронизаторам 5/6 передач на ранних машинах. Ищите стоковый **Performance в цвете Performance Blue** с заменой масла раз в 10 тыс. км.'
    },
    engineCosts: {
      '2.0-tgdi-280': { group: 'perf-fl', avgFuelL100: 9.3, fuelPrice: 1.86, tax: 218, ins: 1180, service: 520 },
      '2.0-tgdi-275': { group: 'perf-pre', avgFuelL100: 9.4, fuelPrice: 1.86, tax: 206, ins: 1120, service: 510 },
      '2.0-tgdi-250': { group: 'base-250', avgFuelL100: 9.1, fuelPrice: 1.86, tax: 198, ins: 980, service: 440 }
    },
    groups: {
      'perf-fl': {
        stats: {
          en: [
            { source: 'Performance', value: '5.4s (DCT) / 5.9s (MT)', note: '392 Nm plateau with N Grin Shift overboost on DCT.' },
            { source: 'Brakes & Wheels', value: '360 mm / Forged 19"', note: 'Saves ~14.4 kg unsprung mass over pre-facelift.' },
            { source: 'Resale', value: 'Very High', note: 'Discontinued in Europe in 2024 — collector floor rising.' }
          ],
          de: [
            { source: 'Fahrleistungen', value: '5,4s (DCT) / 5,9s (MT)', note: '392 Nm Plateau mit N-Grin-Shift-Overboost beim DCT.' },
            { source: 'Bremse & Felgen', value: '360 mm / Schmiede-19"', note: 'Spart ~14,4 kg ungefederte Masse gegenüber Vorfacelift.' },
            { source: 'Werterhalt', value: 'Sehr hoch', note: '2024 in Europa eingestellt — extrem preisstabil.' }
          ],
          ru: [
            { source: 'Динамика', value: '5,4с (DCT) / 5,9с (MT)', note: 'Полка 392 Н·м и режим N Grin Shift на 8-DCT.' },
            { source: 'Тормоза и диски', value: '360 мм / ковка 19"', note: 'Минус ~14,4 кг неподрессоренных масс.' },
            { source: 'Ликвидность', value: 'Очень высокая', note: 'Снят с продаж в ЕС в 2024 г. — цены держатся крепко.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect cold-start fuel-pump pressure feel and stock ECU.', 'Check red caliper clearcoat for circuit-day overheating.', 'Verify 10,000 km oil changes and front tyre inner wear.'],
          de: ['Kaltstart, HPFP-Durchzug und Serienzustand prüfen.', 'Rote Bremssättel auf Hitzeschäden kontrollieren.', '10-Tkm-Ölwechsel und Innenkanten der Vorderreifen prüfen.'],
          ru: ['Проверьте холодный пуск, ТНВД и отсутствие чипа.', 'Осмотрите лак на красных суппортах.', 'Сверьте интервал масла 10 тыс. км и износ шин.']
        },
        savingsNote: { en: 'Discontinued European hot hatch with strong residual support offsetting higher fuel and tyre bills.', de: 'Nach dem EU-Produktionsende 2024 extrem wertstabil — fängt höhere Sprit- und Reifenkosten gut ab.', ru: 'После ухода с рынка ЕС в 2024 г. отлично держит цену, компенсируя расходники.' },
        market: {
          supplyDemand: { en: 'Strong German demand; Performance Blue DCT cars sell fastest.', de: 'Hohe Nachfrage; besonders Performance Blue mit 8-DCT ist schnell weg.', ru: 'Высокий спрос; особенно быстро уходят синие 8-DCT.' },
          sweetSpot: { en: '2021–2023 Performance FL with <45,000 km (€29,500–€34,500).', de: 'Baujahr 2021–2023 Performance FL unter 45 Tkm (29.500–34.500 €).', ru: '2021–2023 г.в. Performance FL до 45 тыс. км (€29 500–34 500).' },
          outlook3to5yr: { en: 'Strong collector floor (~€25,500–€30,000 in 3–5 yrs).', de: 'Starker Liebhaber-Restwert (ca. 25.500–30.000 € in 3–5 Jahren).', ru: 'Высокая остаточная цена (€25 500–30 000).' }
        },
        watchoutExtra: { en: ['Check front splitter for curb scrapes.', 'Test valved exhaust flap actuation in N mode.'], de: ['Frontsplitter auf Bordsteinschäden prüfen.', 'Auspuffklappe im N-Modus auf sauberes Öffnen testen.'], ru: ['Осмотрите передний сплиттер.', 'Проверьте работу заслонки выхлопа в режиме N.'] }
      },
      'perf-pre': {
        stats: {
          en: [
            { source: 'Sound', value: 'Loudest Factory N', note: 'Early pre-GPF models pop dramatically in N mode.' },
            { source: 'Value', value: 'Under €26k', note: 'Undercuts Civic Type R FK8 and Golf R sharply.' },
            { source: 'Watchout', value: '5/6 Synchros', note: 'Test brisk warm shifts on 2017–2019 gearboxes.' }
          ],
          de: [
            { source: 'Sound', value: 'Lautester Serien-N', note: 'Frühe Modelle vor OPF knallen im N-Modus legendär.' },
            { source: 'Preis', value: 'Unter 26.000 €', note: 'Deutlich günstiger als Civic Type R oder Golf R.' },
            { source: 'Prüfpunkt', value: '5./6. Gang', note: 'Bei 2017–2019er-Modellen warm zügig schalten testen.' }
          ],
          ru: [
            { source: 'Звук', value: 'Самый громкий N', note: 'Ранние версии до OPF/GPF звучат особенно ярко.' },
            { source: 'Цена', value: 'До €26 000', note: 'Заметно доступнее Civic Type R и Golf R.' },
            { source: 'Нюанс', value: '5/6 передачи', note: 'Проверяйте синхронизаторы на авто 2017–2019 гг.' }
          ]
        },
        extendedChecks: {
          en: ['Shift briskly into 5th/6th gear to verify clean synchros.', 'Check HPFP fuel cut under full throttle.', 'Inspect front bumper and splitter for track stone chips.'],
          de: ['5./6. Gang warm zügig auf Kratzen prüfen.', 'Vollgas auf HPFP-Aussetzer testen.', 'Frontstoßstange auf Steinschlag und Trackday-Spuren prüfen.'],
          ru: ['Резко включите 5/6 передачи на прогретом авто.', 'Проверьте разгон в пол на провалы ТНВД.', 'Осмотрите передний бампер на сколы.']
        },
        savingsNote: { en: 'Best used-market performance-per-Euro in modern FWD hot hatches.', de: 'Eines der besten Preis-Leistungs-Verhältnisse aller modernen Fronttriebs-Hot-Hatches.', ru: 'Одно из лучших соотношений эмоций и цены среди переднеприводных хот-хэтчей.' },
        market: {
          supplyDemand: { en: 'Good choice of enthusiast-owned cars; avoid heavily modified examples.', de: 'Gute Auswahl; unverbastelte Exemplare mit Historie sind am besten.', ru: 'Хороший выбор; избегайте сильно переделанных экземпляров.' },
          sweetSpot: { en: '2019–2020 Performance (updated synchros) <70,000 km (€23,500–€27,500).', de: '2019–2020 Performance (bessere Synchronringe) unter 70 Tkm (23.500–27.500 €).', ru: '2019–2020 г.в. Performance до 70 тыс. км (€23 500–27 500).' },
          outlook3to5yr: { en: 'Firm floor (~€20,000–€24,000 in 3–5 yrs).', de: 'Sehr stabil (ca. 20.000–24.000 € in 3–5 Jahren).', ru: 'Крепкая цена (€20 000–24 000).' }
        },
        watchoutExtra: { en: ['Check rear exhaust valve spring for rattling.', 'Verify 5-year Hyundai warranty service stamps.'], de: ['Klappenfeder hinten auf Rasseln prüfen.', 'Serviceheft auf vollständige Wartungen checken.'], ru: ['Проверьте пружину заслонки выхлопа.', 'Сверьте историю обслуживания.'] }
      },
      'base-250': {
        stats: {
          en: [
            { source: 'Entry Price', value: 'Lowest N Cost', note: 'Cheapest way into the genuine N chassis & 2.0T.' },
            { source: 'Missing Gear', value: 'No e-LSD / Valve', note: 'Open diff, 330 mm brakes, and 18" wheels.' },
            { source: 'Comfort', value: 'Slightly Softer', note: 'Higher 18" tyre sidewalls cushion daily bumps.' }
          ],
          de: [
            { source: 'Einstieg', value: 'Günstigster N', note: 'Preiswertester Weg zum echten N-Fahrwerk & 2.0T.' },
            { source: 'Unterschied', value: 'Ohne e-LSD', note: 'Offenes Diff, 330-mm-Bremse & ohne Klappenauspuff.' },
            { source: 'Komfort', value: 'Etwas sanfter', note: 'Höhere 18"-Reifenflanke federt Alltagswellen besser ab.' }
          ],
          ru: [
            { source: 'Вход', value: 'Самый дешёвый N', note: 'Доступный способ получить шасси N и 2.0T.' },
            { source: 'Упрощения', value: 'Нет e-LSD', note: 'Свободный дифф, 330 мм и выхлоп без заслонок.' },
            { source: 'Комфорт', value: 'Чуть мягче', note: '18" шины лучше гасят мелкие неровности.' }
          ]
        },
        extendedChecks: {
          en: ['Check cold start and HPFP pressure stability.', 'Verify unmodified ECU and regular 10k oil service.', 'Inspect clutch bite and 5th/6th synchros.'],
          de: ['Kaltstart und HPFP-Verhalten prüfen.', 'Serien-Software und 10-Tkm-Ölwechsel kontrollieren.', 'Kupplung und 5./6. Gang sauber testen.'],
          ru: ['Проверьте холодный пуск и ТНВД.', 'Убедитесь в отсутствии чипа и частой замене масла.', 'Проверьте сцепление и 5/6 передачи.']
        },
        savingsNote: { en: 'Lower tyre and brake replacement bills thanks to 18-inch wheels and 330 mm discs.', de: 'Günstigere 18"-Reifen und 330-mm-Bremsen senken die laufenden Kosten leicht.', ru: 'Более доступные 18" шины и тормоза 330 мм экономят на расходниках.' },
        market: {
          supplyDemand: { en: 'Niche entry model; most German buyers still pay extra for Performance.', de: 'Nischenmodell; die meisten Käufer greifen direkt zum Performance.', ru: 'Нишевая версия; большинство доплачивают за Performance.' },
          sweetSpot: { en: '2018–2021 Base 6-MT with <70,000 km (€20,500–€24,000).', de: '2018–2021 Basis unter 70 Tkm (20.500–24.000 €).', ru: '2018–2021 г.в. Base до 70 тыс. км (€20 500–24 000).' },
          outlook3to5yr: { en: 'Steady floor (~€17,500–€20,800 in 3–5 yrs).', de: 'Stabiler Restwert (ca. 17.500–20.800 € in 3–5 Jahren).', ru: 'Ровная цена (€17 500–20 800).' }
        },
        watchoutExtra: { en: ['Ensure price gap vs Performance is at least €2,500–€3,500.', 'Check front tyre shoulder wear from open-diff wheelspin.'], de: ['Preisabstand zum Performance sollte mind. 2.500–3.500 € betragen.', 'Vorderreifen auf Schlupf-Verschleiß prüfen.'], ru: ['Разница в цене с Performance должна быть ощутимой.', 'Проверьте износ передних шин.'] }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Modellvarianten', ru: 'Европейские версии' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: 'First Facelift Upgrades (2021–2024)', de: 'Facelift-Upgrades (2021–2024)', ru: 'Обновления рестайлинга (2021–2024)' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'base-250',
          tierClass: 'tier-2',
          tier: { en: 'Entry N', de: 'Basis-N', ru: 'База N' },
          name: { en: 'Base (250 PS)', de: 'Basis (250 PS)', ru: 'Base (250 л.с.)' },
          delta: { en: '-€8,500 – €10,500', de: '-8.500 – 10.500 €', ru: '-€8 500 – €10 500' },
          isSweetSpot: false,
          summary: { en: '250 HP, open diff, 18" wheels, 330 mm brakes, standard exhaust.', de: '250 PS, offenes Diff, 18"-Alus, 330-mm-Bremse, ohne Klappe.', ru: '250 л.с., свободный дифф, 18" диски, 330 мм.' },
          highlights: { en: ['2.0T 250 HP', 'Adaptive ECS Dampers'], de: ['2.0T 250 PS', 'Adaptives ECS'], ru: ['2.0T 250 л.с.', 'Адаптивная ECS'] }
        },
        {
          id: 'perf-275',
          tierClass: 'tier-5',
          tier: { en: 'Value Pick', de: 'Preis-Tipp', ru: 'Выгодный' },
          name: { en: 'Performance (275 PS)', de: 'Performance (275 PS)', ru: 'Performance (275 л.с.)' },
          delta: { en: '-€5,500 – €7,500', de: '-5.500 – 7.500 €', ru: '-€5 500 – €7 500' },
          isSweetSpot: false,
          summary: { en: 'Adds e-LSD, valved exhaust, 19" wheels & 345 mm brakes.', de: 'Mit e-LSD, Klappenauspuff, 19"-Alus & 345-mm-Bremse.', ru: 'Добавляет e-LSD, выхлоп с заслонками, 19" и 345 мм.' },
          highlights: { en: ['e-LSD Diff', 'Valved Exhaust', '345 mm Brakes'], de: ['e-LSD-Sperre', 'Klappenauspuff', '345-mm-Bremse'], ru: ['Блокировка e-LSD', 'Выхлоп с заслонкой', 'Тормоза 345 мм'] }
        },
        {
          id: 'perf-280',
          tierClass: 'tier-8',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Performance FL (280 PS)', de: 'Performance FL (280 PS)', ru: 'Performance FL (280 л.с.)' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Best all-around N: 392 Nm, forged 19", 360 mm brakes, 8-DCT option & V-LEDs.', de: 'Bester i30 N: 392 Nm, Schmiede-19", 360-mm-Bremse, 8-DCT-Option & V-LED.', ru: 'Лучший i30 N: 392 Н·м, ковка 19", 360 мм, опция 8-DCT.' },
          highlights: { en: ['Forged 19" (-14.4 kg)', '360 mm Brakes', 'Optional 8-DCT'], de: ['Schmiede-19"', '360-mm-Bremse', 'Optional 8-DCT'], ru: ['Ковка 19"', 'Тормоза 360 мм', 'Опция 8-DCT'] }
        },
        {
          id: 'drive-n',
          tierClass: 'tier-10',
          tier: { en: 'Limited', de: 'Limitiert', ru: 'Лимитированная' },
          name: { en: 'Drive-N Limited', de: 'Drive-N Limited', ru: 'Drive-N Limited' },
          delta: { en: '+€2,500 – €4,200', de: '+2.500 – 4.200 €', ru: '+€2 500 – €4 200' },
          isSweetSpot: false,
          summary: { en: 'Numbered 800-unit collector edition with dark bronze forged wheels & Alcantara.', de: 'Auf 800 Stück limitiert mit bronze-matten Schmiedefelgen & Alcantara.', ru: 'Лимит 800 шт. с бронзовыми коваными дисками и алькантарой.' },
          highlights: { en: ['Numbered Plaque', 'Bronze Forged 19"'], de: ['Limitierungs-Plakette', 'Bronze-Schmiede-19"'], ru: ['Номерная табличка', 'Бронзовая ковка 19"'] }
        }
      ],
      matrix: [
        { feature: { en: 'Adaptive ECS Dampers', de: 'Adaptives Sportfahrwerk', ru: 'Адаптивная подвеска ECS' }, vals: ['std', 'std', 'std', 'std'] },
        { feature: { en: 'Electronic LSD (e-LSD)', de: 'Differenzialsperre e-LSD', ru: 'Блокировка e-LSD' }, vals: ['no', 'std', 'std', 'std'] },
        { feature: { en: 'Valved Sport Exhaust', de: 'Klappen-Sportauspuff', ru: 'Выхлоп с заслонками' }, vals: ['no', 'std', 'std', 'std'] },
        { feature: { en: 'Forged 19" Alloys', de: 'Schmiedefelgen 19"', ru: 'Кованые диски 19"' }, vals: ['no', 'no', 'std', 'std'] },
        { feature: { en: '360 mm Front Brakes', de: '360-mm-Bremse vorn', ru: 'Тормоза 360 мм спереди' }, vals: ['no', 'no', 'std', 'std'] },
        { feature: { en: '8-Speed Wet N DCT', de: '8-Gang-Nass-DCT', ru: 'Мокрый 8-DCT' }, vals: ['no', 'no', 'opt', 'opt'] },
        { feature: { en: 'N Light Bucket Seats', de: 'N-Schalensitze', ru: 'Лёгкие ковши N' }, vals: ['no', 'no', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: ['Optional N Light Bucket seats save 2.2 kg each and illuminate the N logo on startup.', 'Two blue steering-wheel N paddles switch instantly to N / N Custom modes.'],
        de: ['Optionale N-Schalensitze sparen je 2,2 kg und bieten beleuchtetes N-Logo.', 'Zwei blaue N-Tasten am Lenkrad wechseln sofort in N- / Custom-Modi.'],
        ru: ['Опциональные ковши N экономят по 2,2 кг и имеют подсветку логотипа.', 'Две синие кнопки N на руле мгновенно включают спортивные режимы.']
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Quiet in Normal mode with exhaust flaps shut; loud pops, crackles, and throttle bark in N mode.',
          de: 'Im Normal-Modus angenehm ruhig, im N-Modus mit markantem Knallen und kernigem Sound.',
          ru: 'Спокоен в режиме Normal с закрытой заслонкой и очень ярок в режиме N.'
        }
      },
      faceliftUpgrades: {
        en: ['2021 facelift added 280 HP / 392 Nm, forged 19" wheels (-14.4 kg), 360 mm front discs, 8-speed wet DCT, and V-shaped LED lights.', 'New wider twin exhaust tips, gloss-black rear diffuser, and optional N Light Bucket seats.'],
        de: ['Das Facelift 2021 brachte 280 PS / 392 Nm, Schmiede-19" (-14,4 kg), 360-mm-Bremse, 8-Gang-Nass-DCT und V-LED-Optik.', 'Dazu kamen größere Doppelendrohre, sportlicher Heckdiffusor und optionale N-Schalensitze.'],
        ru: ['Рестайлинг 2021 г. дал 280 л.с. / 392 Н·м, ковку 19" (-14,4 кг), тормоза 360 мм, мокрый 8-DCT и V-LED оптику.', 'Добавлены увеличенные трубы выхлопа, новый диффузор и опциональные ковши N.']
      }
    }
  }
});
