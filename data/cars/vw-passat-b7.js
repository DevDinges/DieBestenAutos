// AutoDuel Vehicle Data — VW Passat B7 Variant (2010–2014)
// European Variant (Kombi) lineup: 9 engines incl. 3.6 V6 FSI 4MOTION. PQ47 platform.
registerAutoDuelVehicle({
  roster: {
    id: 'vw-passat-b7',
    number: '57',
    carType: 'sedan',
    gridOrder: 57,
    gridLabel: 'VW Passat (B7)',
    yearMake: '2010-2014 VOLKSWAGEN',
    shortTitle: 'PASSAT (B7)',
    fullName: '2010–2014 VW Passat B7 Variant',
    rarityClass: 'rarity-rare',
    rarityLabel: { en: 'BUSINESS CLASSIC', de: 'BUSINESS-KLASSIKER', ru: 'БИЗНЕС-КЛАССИКА' },
    drivetrain: 'FWD',
    image: 'assets/vw-passat-b7.webp',
    defaultEngineId: '2.0-tdi-140',
    productionSite: {
      country: 'DE',
      en: 'Germany (Emden / Zwickau)',
      de: 'Deutschland (Emden / Zwickau)',
      ru: 'Германия (Эмден / Цвиккау)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLow',
      rideTuning: {
        en: 'Calm PQ47 Comfort (DCC Adaptive Opt.)',
        de: 'Ruhiger PQ47-Komfort (DCC optional)',
        ru: 'Комфортная настройка PQ47 (опц. DCC)'
      },
      highwayNoise: {
        en: '~67 dB · Acoustic Windshield Standard',
        de: '~67 dB · Akustik-Frontscheibe Serie',
        ru: '~67 дБ · Акустическое лобовое стекло'
      },
      cabinMaterials: {
        en: 'Soft-Touch Dash · Analog Clock & Solid Trim',
        de: 'Soft-Touch-Cockpit · Analoguhr & solide Dekore',
        ru: 'Мягкий пластик · Аналоговые часы и крепкий салон'
      },
      controls: {
        en: 'Crisp Physical Climatronic Dials & Buttons',
        de: 'Klare physische Climatronic-Drehregler',
        ru: 'Удобные физические крутилки Climatronic'
      },
      turningCircle: '11.4 m',
      visibility: {
        en: 'Clear Front · Long 4.77m Estate Body',
        de: 'Gute Frontsicht · Langer 4,77-m-Kombi',
        ru: 'Хороший обзор вперёд · Длинный кузов 4,77 м'
      },
      euroNcap: '★★★★★ (2010)',
      safetyTech: {
        en: '✓ ESP · ✓ 6 Airbags · Fatigue Alert',
        de: '✓ ESP · ✓ 6 Airbags · Müdigkeitserkennung',
        ru: '✓ ESP · ✓ 6 подушек · Контроль усталости'
      },
      rearRoom: {
        en: 'Generous Adult Legroom & Upright Roof',
        de: 'Großzügige Beinfreiheit & hohe Kopffreiheit',
        ru: 'Просторный задний ряд и высокая крыша'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Wide Rear Door Opening',
        de: '✓ 2× ISOFIX · Große hintere Türöffnung',
        ru: '✓ 2× ISOFIX · Широкий задний проём'
      },
      bootVolume: '603 L / 1,731 L',
      seatUtility: {
        en: '60/40 Split + Boot Release Levers & Ski Hatch',
        de: '60/40 + Fernentriegelung & Durchladeklappe',
        ru: '60/40 + рычаги складывания и лючок для лыж'
      },
      payloadRoof: '585 kg · 100 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: {
        en: 'Plant-Stable & Predictable Autobahn Balance',
        de: 'Souverän, ruhig & spurtreu auf der Autobahn',
        ru: 'Уверенный, стабильный и понятный на трассе'
      },
      tractionDiff: {
        en: 'FWD · Electronic XDS Opt.',
        de: 'FWD · XDS optional',
        ru: 'FWD · Опциональный XDS'
      },
      braking1000: '~36.0 m',
      brakeSetup: '@discs4',
      valueRetention: '@retMod',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'VW MQ250 / MQ350 6-Speed Synchronized Manual', de: 'VW MQ250 / MQ350 6-Gang-Schaltgetriebe', ru: 'VW MQ250 / MQ350 6-ст. МКПП' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärtsgänge + Rückwärtsgang', ru: '6 вперёд + задняя' } },
            { k: 'fluidService', v: { en: '75W Gear Oil (~2.0–2.3 L · ~120,000 km)', de: '75W Getriebeöl (~2,0–2,3 L · ~120.000 km)', ru: 'Масло 75W (~2,0–2,3 л · ~120 000 км)' } }
          ],
          note: { en: 'Proven, durable manual gearbox with low upkeep costs and zero mechatronics risk.', de: 'Bewährtes, langlebiges Schaltgetriebe mit niedrigen Kosten ohne Mechatronik-Risiko.', ru: 'Надёжная механика с недорогим обслуживанием и без риска мехатроника.' }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspMultiLink' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'McPherson Front / Multi-Link Rear (DCC Opt.)', de: 'McPherson vorn / Mehrlenker-HA (DCC optional)', ru: 'McPherson спереди / Многорычажка сзади (опц. DCC)' } }],
          note: { en: 'Composure-focused PQ47 damping; Highline acoustic glass and optional DCC keep long Autobahn runs effortless.', de: 'Komfortbetonte PQ47-Abstimmung; Akustikglas und optionales DCC machen Langstrecken sehr entspannt.', ru: 'Комфортная настройка PQ47; акустическое остекление и опциональные стойки DCC делают трассу очень спокойной.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~67 dB(A) at 130 km/h', de: '~67 dB(A) bei 130 km/h', ru: '~67 дБ(А) при 130 км/ч' } }],
          note: { en: 'Standard acoustic windshield and improved B7 door seals cut wind rush noticeably versus the B6.', de: 'Serienmäßige Akustik-Frontscheibe und bessere Dichtungen senken Windgeräusche spürbar gegenüber dem B6.', ru: 'Штатное акустическое лобовое стекло и улучшенные уплотнители заметно тише, чем у B6.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Soft-Touch Upper Dash · Brushed Aluminum / Wood Trim', de: 'Soft-Touch-Cockpit · Dekor in Alu oder Holz', ru: 'Мягкая панель · Декор алюминий или дерево' } }],
          note: { en: 'Hard-wearing business interior with the signature analog dash clock; resists rattles well past 250,000 km.', de: 'Strapazierfähiges Business-Cockpit mit typischer Analoguhr; bleibt selbst über 250.000 km solide.', ru: 'Износостойкий бизнес-салон с фирменными часами; хорошо держится даже после 250 000 км.' }
        },
        controls: {
          specs: [{ k: 'climateUi', v: { en: 'Full Physical Climatronic Rotary Dials & Buttons', de: 'Echte physische Climatronic-Drehregler', ru: 'Физические крутилки и кнопки Climatronic' } }],
          note: { en: 'Much easier to operate blind than later touch-slider cabins.', de: 'Deutlich intuitiver blind zu bedienen als spätere Touch-Leisten.', ru: 'Гораздо удобнее на ощупь, чем более поздние сенсорные ползунки.' }
        }
      },
      visibilityManeuverability: {
        turningCircle: { specs: [{ k: 'turningDiam', v: '11.4 m' }, { k: 'bodyDimensions', v: '4,771 × 1,820 mm' }], note: { en: 'Slightly tighter turning circle than B8, though the long estate tail needs room in town.', de: 'Etwas handlicherer Wendekreis als beim B8, aber der lange Kombi braucht Platz.', ru: 'Радиус разворота чуть меньше, чем у B8, но длинная корма требует внимания.' } },
        visibility: { specs: [{ k: 'sightlines', v: { en: 'Boxy Square Glasshouse · Long Rear Overhang', de: 'Übersichtliche Fensterlinie · Langer Überhang', ru: 'Хорошая обзорность · Длинный свес' } }], note: { en: 'Square rear quarters make judging corners easier than modern sloped estates.', de: 'Die steile Heckklappe lässt sich beim Einparken leichter einschätzen als schräge Kombis.', ru: 'Прямоугольная корма проще в парковке, чем у современных покатых универсалов.' } }
      },
      safetyProtection: {
        euroNcap: { specs: [{ k: 'ncapOverall', v: '★★★★★ (2010)' }, { k: 'airbagsCount', v: { en: '6 Airbags (Front, Side, Curtain)', de: '6 Airbags (Front, Seite, Kopf)', ru: '6 подушек безопасности' } }], note: { en: 'Strong passive crash structure for its era; City Emergency Braking was optional.', de: 'Sehr solide Crash-Struktur seiner Zeit; City-Notbremsfunktion gab es optional.', ru: 'Крепкий кузов для своего времени; автоторможение City Emergency было опцией.' } },
        safetyTech: { specs: [{ k: 'activeAssists', v: { en: '✓ ESP · ✓ 6 Airbags · Fatigue Detection', de: '✓ ESP · ✓ 6 Airbags · Müdigkeitserkennung', ru: '✓ ESP · ✓ 6 подушек · Контроль усталости' } }], note: { en: 'Optional Lane Assist, Side Assist, and Dynamic Light Assist are worth seeking on Highline models.', de: 'Optionale Helfer wie Lane Assist, Side Assist & Dynamic Light Assist lohnen sich im Highline.', ru: 'Опциональные Lane Assist, Side Assist и Dynamic Light Assist ценятся на Highline.' } }
      },
      passengerSpaceErgonomics: {
        rearRoom: { specs: [{ k: 'wheelbase', v: '2,712 mm' }], note: { en: 'Generous adult knee and headroom in both front and rear rows.', de: 'Sehr gute Bein- und Kopffreiheit für Erwachsene vorn wie hinten.', ru: 'Запас места для ног и головы взрослых спереди и сзади.' } },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Wide Rear Doors', de: '✓ 2× ISOFIX · Große hintere Türöffnung', ru: '✓ 2× ISOFIX · Широкий проём дверей' } }], note: { en: 'Rear doors open wide for child seats and bulky family loading.', de: 'Weit öffnende Fondtüren erleichtern Kindersitz-Montage erheblich.', ru: 'Широко открывающиеся двери удобны для детских кресел.' } }
      },
      interiorBootSpace: {
        bootVolume: { specs: [{ k: 'bootUpDown', v: '603 L / 1,731 L' }], note: { en: 'Deep, boxy load bay with flat sides and low loading lip.', de: 'Tiefer, quaderförmiger Laderaum mit geraden Wänden und niedriger Ladekante.', ru: 'Глубокий квадратный багажник с ровными стенками и низким порогом.' } },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: '60/40 Split + Boot Release Levers & Ski Hatch', de: '60/40 + Fernentriegelung & Durchladeklappe', ru: '60/40 + рычаги складывания и лючок для лыж' } }], note: { en: 'Practical remote latches fold the backrest cleanly from the tailgate.', de: 'Praktische Fernentriegelung legt die Rückbank direkt vom Heck aus um.', ru: 'Удобные рычаги складывают спинку прямо от проёма багажника.' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '585 kg' }, { k: 'roofLoad', v: '100 kg' }], note: { en: 'Full 100 kg roof-load rating for family ski boxes or bike racks.', de: 'Volle 100 kg Dachlast für Dachboxen oder Fahrradträger.', ru: 'Честные 100 кг на крышу для автобокса или велосипедов.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '1,550 kg' }], note: { en: 'Predictable, planted motorway cruiser with calm steering weight.', de: 'Ruhiger, spurtreuer Autobahngleiter mit angenehmer Lenkkraft.', ru: 'Предсказуемый и устойчивый на трассе универсал с понятным рулём.' } },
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
        b7SpaceValue: {
          en: 'You want maximum estate space on a sensible budget: 603–1,731 L boot and adult-friendly seating cost far less than a B8.',
          de: 'Du willst maximalen Kombi-Platz zum fairen Preis: 603–1.731 L Kofferraum kosten spürbar weniger als beim B8.',
          ru: 'Нужен максимум универсала за разумные деньги: багажник 603–1 731 л заметно дешевле Passat B8.'
        },
        b7AutobahnCalm: {
          en: 'You drive long motorway trips: Standard acoustic glass, physical dials, and a 70 L tank make 1,100+ km cruising easy.',
          de: 'Du fährst häufig Langstrecke: Akustikscheibe, echte Regler und 70-L-Tank machen 1.100+ km entspannt.',
          ru: 'Ты часто ездишь по трассе: акустическое стекло, физические кнопки и бак 70 л дают комфорт на 1 100+ км.'
        },
        b7TowingReady: {
          en: 'You tow caravans or trailers: 1,500–2,200 kg braked rating and 100 kg roof load handle holiday gear confidently.',
          de: 'Du ziehst Anhänger oder nutzt Dachboxen: 1.500–2.200 kg Anhängelast und 100 kg Dachlast bieten Reserven.',
          ru: 'Ты возишь прицеп или автобокс: буксировка 1 500–2 200 кг и 100 кг на крыше дают отличный запас.'
        },
        b7Vr6Sleeper: {
          en: 'You crave discreet V6 Autobahn pace: The rare 3.6 VR6 pairs 300 HP sound with 4MOTION grip in a family estate shell.',
          de: 'Du suchst einen unauffälligen V6-Gleiter: Der seltene 3.6 VR6 vereint 300 PS mit 4MOTION im Familien-Kombi.',
          ru: 'Тебе нужен быстрый и незаметный универсал: редкий 3.6 VR6 сочетает 300 л.с. и полный привод 4MOTION.'
        },
        b7Ea111Ea888Risk: {
          en: 'You want zero-headache petrol reliability: Early EA111/EA888 chains and oil rings demand strict receipts before buying.',
          de: 'Du willst sorgenfreie Benziner-Technik: Frühe EA111/EA888 erfordern Belege zu Kette und Kolbenringen.',
          ru: 'Нужен максимально беспроблемный бензин: ранние EA111/EA888 требуют документов по цепи и кольцам.'
        },
        b7RustWatch: {
          en: 'You hate inspecting older bodywork: B7 doors, tailgate edges, and rear wheel arches need careful corrosion checks.',
          de: 'Du willst nicht nach Rost suchen: Türkanten, Heckklappe und hintere Radläufe beim B7 genau prüfen.',
          ru: 'Не хочешь искать следы коррозии: кромки дверей, крышку багажника и задние арки B7 нужно осматривать.'
        },
        b7DieselShort: {
          en: 'You only drive short 5–10 km urban hops: Euro 5 EA189 diesels clog DPF and EGR coolers quickly without motorway runs.',
          de: 'Du fährst nur kurze 5–10-km-Strecken: Euro-5-TDI setzen DPF und AGR-Kühler ohne Autobahn rasch zu.',
          ru: 'Короткие поездки по 5–10 км: дизели Euro 5 EA189 быстро забивают сажевый фильтр DPF и EGR.'
        },
        b7Vr6RunningCosts: {
          en: 'You prioritize low fuel and tax bills: The 3.6 VR6 drinks 10.5–12.2 L/100km and carries steep annual upkeep.',
          de: 'Du suchst niedrige Unterhaltskosten: Der 3.6 VR6 verbraucht 10,5–12,2 L/100km bei höheren Fixkosten.',
          ru: 'Нужны минимальные расходы: 3.6 VR6 тратит 10,5–12,2 л/100 км и заметно дороже по налогу и ТО.'
        },
        b7DsgWatch: {
          en: 'You skip gearbox service history: Dry DQ200 dislikes city jams, and wet DQ250 / Haldex need 60,000 km fluid changes.',
          de: 'Du ignorierst Getriebe-Service: Trockene DQ200 mögen keinen Stau, DQ250/Haldex brauchen 60-Tkm-Ölwechsel.',
          ru: 'Без проверки истории КПП: сухой DQ200 не любит пробки, а DQ250 и Haldex требуют масла раз в 60 тыс. км.'
        }
      }
    },

    buyerFitGroups: {
      'petrol-tsi': {
        summary: {
          en: 'Affordable, quiet estate for lower annual mileage — buy only with documented timing-chain and oil-consumption history.',
          de: 'Günstiger, leiser Kombi für Wenigfahrer — nur mit belegter Ketten- und Ölverbrauchs-Historie kaufen.',
          ru: 'Доступный и тихий универсал для небольших пробегов — берите только с документами по цепи и расходу масла.'
        },
        ideal: ['b7SpaceValue', 'b7AutobahnCalm', 'globalPetrolCityZones'],
        skip: ['b7Ea111Ea888Risk', 'b7RustWatch', 'b7DsgWatch']
      },
      'vr6-4motion': {
        summary: {
          en: 'Rare naturally aspirated 300 HP VR6 sleeper with Haldex 4MOTION grip — huge Autobahn charisma, higher fuel and tax bills.',
          de: 'Seltener 300-PS-VR6-Sauger mit 4MOTION-Allrad — enormes Autobahn-Flair, aber höhere Verbrauchs- und Fixkosten.',
          ru: 'Редкий атмосферный 300-сильный VR6 с полным приводом 4MOTION — харизма и скорость за повышенный расход.'
        },
        ideal: ['b7Vr6Sleeper', 'b7AutobahnCalm', 'b7TowingReady'],
        skip: ['b7Vr6RunningCosts', 'b7RustWatch', 'b7DsgWatch']
      },
      'diesel-tdi': {
        summary: {
          en: 'The definitive used B7 workhorse: durable EA189 Common-Rail efficiency, 1,100+ km range, and huge German parts supply.',
          de: 'Der typische B7-Dauerläufer: robuster EA189-Common-Rail, 1.100+ km Reichweite und beste Teileversorgung.',
          ru: 'Главный рабочий B7: надёжный EA189 Common-Rail, запас хода свыше 1 100 км и дешёвые запчасти.'
        },
        ideal: ['b7SpaceValue', 'b7AutobahnCalm', 'b7TowingReady'],
        skip: ['b7DieselShort', 'b7RustWatch', 'b7DsgWatch']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid PQ47 Build — Check Door Edges, Tailgate & Rear Subframe Rust',
          strengths: ['Heavy, rattle-free doors and durable Highline upholstery stand up well to high mileage.'],
          watchouts: ['Well-known B7 rust points: lower door seams, tailgate license-plate recess, wheel arches, and rear subframe.'],
          beforeYouBuy: ['Inspect lower door edges, tailgate seam, rear arches, and lift the car to check subframe surface corrosion.']
        },
        de: {
          headline: 'Solide PQ47-Basis — Türkanten, Heckklappe & Achsträger auf Rost prüfen',
          strengths: ['Satte Türgeräusche und strapazierfähige Highline-Bezüge überstehen auch hohe Laufleistungen gut.'],
          watchouts: ['Bekannte B7-Roststellen: untere Türkanten, Heckklappe um Kennzeichenleuchten, Radläufe und Hinterachsträger.'],
          beforeYouBuy: ['Türkanten, Heckklappe und hintere Radläufe gründlich prüfen sowie den Hinterachsträger auf der Bühne checken.']
        },
        ru: {
          headline: 'Крепкий кузов PQ47 — проверьте кромки дверей, багажник и подрамник',
          strengths: ['Тяжёлые двери и износостойкий салон Highline отлично переносят большие пробеги.'],
          watchouts: ['Известные очаги коррозии B7: низы дверей, крышка багажника у подсветки номера, задние арки и подрамник.'],
          beforeYouBuy: ['Тщательно осмотрите низы дверей, крышку багажника, задние арки и подрамник на подъёмнике.']
        }
      }
    },
    dossierGroups: {
      'b7-chassis': ['buildQualityRust']
    },

    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'MQ250 / MQ350 · 6-Speed Manual', de: 'MQ250 / MQ350 · 6-Gang-Schaltgetriebe', ru: 'MQ250 / MQ350 · Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      },
      '7-dsg-dry': {
        category: 'automatic',
        label: { en: '7-Speed Dry DSG', de: '7-Gang Trocken-DSG', ru: '7-ст. Сухой DSG' },
        shortLabel: { en: '7-DSG', de: '7-DSG', ru: '7-DSG' },
        subLabel: { en: 'DQ200 · Dry Dual-Clutch Automatic', de: 'DQ200 · Trockenes Doppelkupplungsgetriebe', ru: 'DQ200 · Сухой робот' },
        specOverrides: { gearbox: '@dsg7Dry', clutchDmf: '@dualClutchDry' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ200 7-Speed Dry Dual-Clutch', de: 'VW DQ200 7-Gang Trocken-DSG', ru: 'VW DQ200 7-ст. сухой робот DSG' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (250 Nm Rated)', de: '7 Vorwärts + Rückwärts (bis 250 Nm)', ru: '7 вперёд + задняя (до 250 Н·м)' } },
                { k: 'fluidService', v: { en: 'Mechatronics & Gear Oil (~1.9 L · Check ~80k km)', de: 'Mechatronik & Getriebeöl (~1,9 L · ab 80 Tkm)', ru: 'Масло мехатроника и коробки (~1,9 л)' } }
              ],
              note: { en: 'Fast shifts and low drag, but city traffic and 250 Nm torque accelerate dry clutch and mechatronics wear.', de: 'Schnelle Wechsel, aber Stop-and-Go und 250 Nm belasten Trockenkupplung und Mechatronik.', ru: 'Быстрые переключения, но пробки и 250 Н·м ускоряют износ сцеплений и мехатроника.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 5.9, badges: { en: ['Fast DQ200 DSG', 'Watch Urban Wear'], de: ['Schnelles DQ200 DSG', 'Stau-Verschleiß prüfen'], ru: ['Быстрый DQ200 DSG', 'Износ в пробках'] } }
        },
        dossier: {
          en: {
            headline: 'DQ200 7-Speed Dry DSG — Quick Shifts, Sensitive to Heavy Traffic',
            strengths: ['Crisp upshifts and minimal drag keep fuel economy close to the manual.'],
            watchouts: ['Dry clutch judder in 1st/2nd gear and hydraulic accumulator leaks in the mechatronics unit.'],
            beforeYouBuy: ['Creep slowly uphill in 2nd gear and feel for shudder, hesitation, or gear-indicator warnings.']
          },
          de: {
            headline: 'DQ200 7-Gang Trocken-DSG — Schnell, aber empfindlich im Stau',
            strengths: ['Flinke Gangwechsel und kaum Mehrverbrauch gegenüber dem Handschalter.'],
            watchouts: ['Rupfende Trockenkupplung beim Anfahren und Druckspeicher-Probleme in der Mechatronik.'],
            beforeYouBuy: ['Warmgefahren langsam bergauf im 2. Gang anfahren und auf Ruckeln oder Warnmeldungen achten.']
          },
          ru: {
            headline: 'DQ200 7-ст. сухой DSG — быстрый, но чувствителен к пробкам',
            strengths: ['Шустрые переключения и минимальный рост расхода топлива.'],
            watchouts: ['Вибрации сухого сцепления на 1–2 передаче и ошибки гидроаккумулятора мехатроника.'],
            beforeYouBuy: ['На прогретой машине плавно ускорьтесь на 2-й передаче в горку — не должно быть дрожи и рывков.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '80,000–120,000 km', de: '80.000–120.000 km', ru: '80–120 тыс. км' },
              action: { en: 'Preventive DQ200 gearbox oil & mechatronics inspection', de: 'Vorbeugender DQ200-Getriebeöl- & Mechatronik-Check', ru: 'Профилактика масла и осмотр мехатроника DQ200' },
              cost: '€180–€290'
            }
          ],
          critical: [
            {
              when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' },
              action: { en: 'Dry dual-clutch pack or mechatronics repair', de: 'Trockenkupplungssatz oder Mechatronik-Instandsetzung', ru: 'Замена сцепления или ремонт мехатроника' },
              cost: '€1,100–€1,900',
              risk: { en: 'Loss of odd/even gears or limp mode', de: 'Ausfall einzelner Gänge oder Notlauf', ru: 'Пропадание передач или аварийный режим' },
              damage: '€1,800–€2,600'
            }
          ]
        }
      },
      '6-dsg-wet': {
        category: 'automatic',
        label: { en: '6-Speed Wet DSG', de: '6-Gang Nass-DSG', ru: '6-ст. Мокрый DSG' },
        shortLabel: { en: '6-DSG', de: '6-DSG', ru: '6-DSG' },
        subLabel: { en: 'DQ250 · Wet Dual-Clutch Automatic', de: 'DQ250 · Nasses Doppelkupplungsgetriebe', ru: 'DQ250 · Мокрый робот' },
        specOverrides: { gearbox: '@dsg6Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ250 6-Speed Wet Dual-Clutch', de: 'VW DQ250 6-Gang Nass-DSG', ru: 'VW DQ250 6-ст. мокрый робот DSG' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse (380 Nm Rated)', de: '6 Vorwärts + Rückwärts (bis 380 Nm)', ru: '6 вперёд + задняя (до 380 Н·м)' } },
                { k: 'fluidService', v: { en: 'DSG Fluid + Filter (60,000 km Strict)', de: 'DSG-Öl + Filter (streng alle 60.000 km)', ru: 'Масло DSG + фильтр (строго 60 000 км)' } }
              ],
              note: { en: 'Robust oil-bathed dual-clutch gearbox; timely 60k km fluid changes keep it lasting past 250k km.', de: 'Robuste ölbad-gekühlte Doppelkupplung; pünktliche 60-Tkm-Ölwechsel sichern hohe Laufleistungen.', ru: 'Выносливый мокрый робот; замена масла каждые 60 тыс. км продлевает ресурс за 250 тыс. км.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Proven DQ250 Wet DSG', '60k km Oil Interval'], de: ['Robustes DQ250 Nass-DSG', '60-Tkm-Ölwechsel'], ru: ['Надёжный DQ250 DSG', 'Масло раз в 60 ткм'] } }
        },
        dossier: {
          en: {
            headline: 'DQ250 6-Speed Wet DSG — Proven High-Torque Workhorse',
            strengths: ['Oil-cooled clutches handle city traffic, V6 launches, and high diesel torque effortlessly.'],
            watchouts: ['Dual-mass flywheel rattle at cold idle and harsh shifts if 60,000 km fluid changes were skipped.'],
            beforeYouBuy: ['Verify stamped 60,000 km DSG oil changes and listen for metallic idle clatter from the flywheel.']
          },
          de: {
            headline: 'DQ250 6-Gang Nass-DSG — Bewährter Langstrecken-Dauerläufer',
            strengths: ['Ölbad-Kupplungen verkraften Stau, V6-Schub und hohes Diesel-Drehmoment souverän.'],
            watchouts: ['Rasselndes Zweimassenschwungrad im Kaltlauf und harte Schaltstöße bei überzogenem Ölwechsel.'],
            beforeYouBuy: ['60.000-km-DSG-Ölwechsel im Serviceheft prüfen und im Leerlauf auf ZMS-Klappern achten.']
          },
          ru: {
            headline: 'DQ250 6-ст. мокрый DSG — проверенный рабочий агрегат',
            strengths: ['Мокрые сцепления уверенно держат пробки, тягу V6 и высокий момент дизелей.'],
            watchouts: ['Стук двухмассового маховика на холодную и толчки при пропуске замены масла на 60 000 км.'],
            beforeYouBuy: ['Проверьте отметки о замене масла DSG каждые 60 000 км и послушайте маховик на холостом ходу.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'DQ250 wet DSG fluid & filter change', de: 'DQ250-DSG-Öl- & Filterwechsel', ru: 'Замена масла и фильтра DQ250 DSG' },
              cost: '€290–€420'
            }
          ],
          critical: [
            {
              when: { en: '150,000–210,000 km', de: '150.000–210.000 km', ru: '150–210 тыс. км' },
              action: { en: 'Dual-mass flywheel (DMF) replacement', de: 'Zweimassenschwungrad (ZMS) ersetzen', ru: 'Замена двухмассового маховика (ДММ)' },
              cost: '€850–€1,250',
              risk: { en: 'Vibration and gearbox input bearing stress', de: 'Vibrationen und Belastung der Getriebelager', ru: 'Вибрации и износ подшипников коробки' },
              damage: '€1,500–€2,400'
            }
          ]
        }
      }
    },

    engines: [
      {
        id: '1.4-tsi-122',
        engineRef: 'vag-1.4-tsi-ea111-122',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-dry',
            estUsedPrice: '€6,900',
            specOverrides: { sprint0100: '10.6 s', topSpeed: '202 km/h', realWorldFuel: '6.8–7.6 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.7, badges: { en: ['10.6 s 0–100 km/h'], de: ['10,6 s 0–100 km/h'], ru: ['10,6 с до 100 км/ч'] } },
              efficiencyFuel: { score: 6.4, badges: { en: ['6.8–7.6 L/100km'], de: ['6,8–7,6 L/100km'], ru: ['6,8–7,6 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-tsi',
        dossierGroup: 'b7-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 122,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B7 1.4 TSI (122)',
        fullName: '2010–2014 VW Passat B7 Variant 1.4 TSI (122)',
        engineBadge: '1.4L TSI • 122 HP',
        engineSubLabel: {
          en: 'EA111 CAXA (11/2010–10/2014) • FWD',
          de: 'EA111 CAXA (11/2010–10/2014) • FWD',
          ru: 'EA111 CAXA (11/2010–10/2014) • FWD'
        },
        originalMsrp: { en: '€26,150 New', de: '26.150 € Neu', ru: '€26 150 новый' },
        estUsedPrice: '€6,300',
        perkLabel: { en: 'Affordable Petrol Entry • Watch Chain', de: 'Günstiger Einstiegs-TSI • Kette prüfen', ru: 'Доступный вход • Проверка цепи' },
        remarkablePositives: {
          en: [
            'Simpler single-turbo CAXA avoids twincharger failures',
            '603 L / 1,731 L Variant boot and wide doors',
            'Quiet ~67 dB cabin with physical Climatronic dials',
            'Low annual tax and modest petrol insurance class',
            'Affordable entry price into mid-size estate class'
          ],
          de: [
            'Einfacher CAXA-Turbo ohne Twincharger-Kolbenrisiko',
            '603–1.731 L Kofferraum und weite Fondtüren',
            'Leiser ~67-dB-Innenraum mit echten Drehreglern',
            'Günstige Steuer & Versicherung im Alltag',
            'Sehr fairer Einstiegspreis in die Mittelklasse'
          ],
          ru: [
            'Простой турбо CAXA без проблем Twincharger',
            'Багажник 603–1 731 л и широкие двери',
            'Тихий салон ~67 дБ с удобными крутилками',
            'Низкий налог и доступная страховка',
            'Приятная входная цена в средний класс'
          ]
        },
        notableNegatives: {
          en: [
            'EA111 timing chain tensioner risks cold-start rattle',
            'Modest 10.6 s sprint feels strained fully loaded',
            'Optional dry DQ200 DSG dislikes heavy city jams',
            'Known B7 door, tailgate, and arch rust points',
            'Older Euro 5 petrol lacks modern assist systems'
          ],
          de: [
            'EA111-Steuerkettenspanner neigt zum Kaltstart-Rasseln',
            '10,6 s Sprint wirkt voll beladen spürbar zäh',
            'Optionales trockenes DQ200-DSG mag keinen Stau',
            'Bekannte B7-Roststellen an Türen, Klappe & Radläufen',
            'Ohne moderne Assistenzsysteme auf B8-Niveau'
          ],
          ru: [
            'Натяжитель цепи EA111 требует контроля на холодную',
            'Разгон 10,6 с скромноват при полной загрузке',
            'Опциональный сухой DQ200 DSG не любит пробки',
            'Возрастная коррозия дверей, арок и багажника',
            'Меньше современных систем помощи, чем в B8'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L I4 TSI 122 (EA111 Chain)', de: '1.4L Reihenvierzylinder TSI 122 (Kette)', ru: '1.4L R4 TSI 122 (Цепь)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,400 kg',
          sprint0100: '10.6 s',
          topSpeed: '202 km/h',
          realWorldFuel: '6.6–7.4 L/100km',
          tankRange: '70 L (~1,000 km)',
          euroNorm: 'Euro 5 (Petrol)',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 7.7, badges: { en: ['Robust MQ250 6-MT', 'Low Clutch Cost'], de: ['Solide MQ250 6-Gang', 'Günstige Kupplung'], ru: ['Крепкая МКПП MQ250', 'Недорогое сцепление'] } },
          buildQualityRust: { score: 6.4, badges: { en: ['Solid PQ47 Cabin', 'Check Door & Hatch Rust'], de: ['Solider Innenraum', 'Türen & Klappe prüfen'], ru: ['Крепкий салон', 'Проверить кромки кузова'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['Mature Electrics', 'Watch EPB Motors'], de: ['Ausgereifte Elektrik', 'EPB-Motoren prüfen'], ru: ['Зрелая электрика', 'Осмотр моторов EPB'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['~67 dB Highway', 'Acoustic Glass Std'], de: ['~67 dB Autobahn', 'Akustikscheibe Serie'], ru: ['~67 дБ трасса', 'Акустическое стекло'] } },
          interiorQualityFeatures: { score: 7.4, badges: { en: ['Physical Dials', 'Highline Polish'], de: ['Echte Drehregler', 'Highline-Optik'], ru: ['Физические кнопки', 'Отделка Highline'] } },
          visibilityManeuverability: { score: 6.8, badges: { en: ['4.77m Length', '11.4m Turning'], de: ['4,77 m Länge', '11,4 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,4 м'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5-Star NCAP 2010', '6 Airbags + ESP'], de: ['5 Sterne NCAP 2010', '6 Airbags + ESP'], ru: ['5 звёзд NCAP 2010', '6 подушек + ESP'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Adult Rear Room', 'Wide Rear Doors'], de: ['Großer Fond', 'Weite Fondtüren'], ru: ['Просторный ряд', 'Широкие двери'] } },
          interiorBootSpace: { score: 9.3, badges: { en: ['603 / 1,731 L Boot', 'Remote Fold Levers'], de: ['603 / 1.731 L', 'Fernentriegelung'], ru: ['603 / 1 731 л', 'Складывание из багажника'] } },
          payloadTowing: { score: 8.1, badges: { en: ['585 kg Payload', '1,400 kg Braked'], de: ['585 kg Zuladung', '1.400 kg Anhängelast'], ru: ['585 кг нагрузка', 'Прицеп 1 400 кг'] } },
          accelerationOvertaking: { score: 5.8, badges: { en: ['10.6 s 0–100 km/h', '202 km/h Top Speed'], de: ['10,6 s 0–100 km/h', '202 km/h Spitze'], ru: ['10,6 с до 100 км/ч', 'Макс. 202 км/ч'] } },
          handlingAgility: { score: 7.1, badges: { en: ['Planted Highway', 'Light Urban Feel'], de: ['Ruhig auf Autobahn', 'Leicht in der Stadt'], ru: ['Уверен на трассе', 'Лёгкий в городе'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~36.0 m 100–0', '4-Wheel Discs'], de: ['~36,0 m 100–0', '4× Scheibenbremse'], ru: ['~36,0 м 100–0', '4 дисковых тормоза'] } },
          efficiencyFuel: { score: 6.6, badges: { en: ['6.6–7.4 L/100km', '70 L Tank'], de: ['6,6–7,4 L/100km', '70 L Tank'], ru: ['6,6–7,4 л/100 км', 'Бак 70 л'] } },
          taxInsuranceNorm: { score: 7.9, badges: { en: ['Euro 5 Petrol', 'Low Fixed Costs'], de: ['Euro 5 Benziner', 'Günstige Fixkosten'], ru: ['Euro 5 бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.0,
            badges: { en: ['Chain Check Key', 'Cheap VW Parts'], de: ['Kette prüfen', 'Günstige Teile'], ru: ['Контроль цепи', 'Доступные запчасти'] },
            repairGuide: {
              routine: [
                { when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' }, action: { en: 'Switch off LongLife; use fresh 5W-30/5W-40 oil to protect chain tensioner', de: 'Festintervall statt Longlife schützt den Kettenspanner deutlich', ru: 'Частая замена масла продлевает ресурс натяжителя цепи' }, cost: '€150–€220' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & ignition coil inspection', de: 'Zündkerzen & Zündspulen prüfen/wechseln', ru: 'Свечи зажигания и проверка катушек' }, cost: '€140–€220' }
              ],
              critical: [
                { when: { en: '85,000–130,000 km', de: '85.000–130.000 km', ru: '85–130 тыс. км' }, action: { en: 'EA111 timing chain kit + updated tensioner', de: 'EA111-Steuerkettensatz inkl. neuem Spanner', ru: 'Комплект цепи ГРМ EA111 с новым натяжителем' }, cost: '€750–€1,150', risk: { en: 'Cold-start rattle can skip teeth', de: 'Rasseln kann zu Übersprung führen', ru: 'Треск грозит перескоком цепи' }, damage: '€2,800–€4,200' },
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Water pump seepage & turbo wastegate actuator', de: 'Wasserpumpe & Turbo-Wastegate-Gestänge', ru: 'Помпа и актуатор турбины' }, cost: '€380–€680', risk: { en: 'Coolant loss or boost limp mode', de: 'Kühlmittelverlust oder Ladedruckfehler', ru: 'Утечка антифриза или потеря тяги' }, damage: '€900–€1,500' }
              ]
            }
          },
          depreciationResale: { score: 6.8, badges: { en: ['Gentle Curve Now', 'Good Budget Estate'], de: ['Flacher Wertverlust', 'Gefragter Budget-Kombi'], ru: ['Ровная цена', 'Ликвидный универсал'] } }
        }
      },
      {
        id: '1.4-tsi-160',
        engineRef: 'vag-1.4-tsi-ea111-160',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-dry',
            estUsedPrice: '€6,700',
            specOverrides: { sprint0100: '8.7 s', topSpeed: '218 km/h', realWorldFuel: '7.4–8.4 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.2, badges: { en: ['8.7 s 0–100 km/h'], de: ['8,7 s 0–100 km/h'], ru: ['8,7 с до 100 км/ч'] } },
              efficiencyFuel: { score: 5.7, badges: { en: ['7.4–8.4 L/100km'], de: ['7,4–8,4 L/100km'], ru: ['7,4–8,4 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-tsi',
        dossierGroup: 'b7-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 160,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B7 1.4 TSI (160)',
        fullName: '2012–2014 VW Passat B7 Variant 1.4 TSI (160)',
        engineBadge: '1.4L TSI Twincharger • 160 HP',
        engineSubLabel: {
          en: 'EA111 CTHD (11/2012–10/2014) • FWD',
          de: 'EA111 CTHD (11/2012–10/2014) • FWD',
          ru: 'EA111 CTHD (11/2012–10/2014) • FWD'
        },
        originalMsrp: { en: '€29,450 New', de: '29.450 € Neu', ru: '€29 450 новый' },
        estUsedPrice: '€6,200',
        perkLabel: { en: '⚠ Revised CTHD Twincharger • Verify Compression', de: '⚠ CTHD-Twincharger • Kompression prüfen', ru: '⚠ CTHD Twincharger • Замер компрессии' },
        remarkablePositives: {
          en: [
            'Punchy 8.7 s sprint with instant twin-boost pull',
            'Post-2012 CTHD uses updated piston design',
            '603 L / 1,731 L Variant boot and quiet cabin',
            'Low displacement tax compared to 2.0 TSI',
            'Undercuts cleaner EA189 diesels significantly'
          ],
          de: [
            'Flotter 8,7-s-Sprint mit spontanem Doppel-Schub',
            'CTHD ab 2012 nutzt überarbeitete Kolben',
            '603–1.731 L Kofferraum und leiser Innenraum',
            'Niedrigere Hubraum-Steuer als der 2.0 TSI',
            'Deutlich günstiger als gepflegte 2.0 TDI'
          ],
          ru: [
            'Бодрые 8,7 с с мгновенным двойным наддувом',
            'Ревизия CTHD с 2012 г. получила новые поршни',
            'Багажник 603–1 731 л и тихий салон',
            'Ниже налог по объёму, чем у 2.0 TSI',
            'Заметно дешевле ухоженных 2.0 TDI'
          ]
        },
        notableNegatives: {
          en: [
            'Twincharger chain and piston risks stay costly',
            'Supercharger water-pump clutch repairs add up',
            'Prefers pricier RON 98 petrol under load',
            'Optional dry DQ200 DSG runs near 250 Nm limit',
            'Slower resale unless compression is proven'
          ],
          de: [
            'Twincharger-Risiko bei Kette und Kolben bleibt teuer',
            'Teure Magnetkupplung der Kompressor-Wasserpumpe',
            'Empfehlung für teureres Super Plus (ROZ 98)',
            'Optionales DQ200-DSG nah am 250-Nm-Limit',
            'Schwächerer Wiederverkauf ohne Prüfprotokoll'
          ],
          ru: [
            'Риски цепи и поршней Twincharger дороги в ремонте',
            'Дорогая магнитная муфта водяной помпы',
            'Под нагрузкой желателен бензин АИ-98',
            'Сухой DQ200 работает близко к лимиту 250 Н·м',
            'Тяжелее продать без замера компрессии'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L I4 TSI Twincharger 160', de: '1.4L Reihenvierzylinder Twincharger 160', ru: '1.4L R4 TSI Twincharger 160' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '8.7 s',
          topSpeed: '218 km/h',
          realWorldFuel: '7.2–8.2 L/100km',
          tankRange: '70 L (~910 km)',
          euroNorm: 'Euro 5 (Petrol)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierHigh'
        },
        subStats: {
          transmissionDriveline: { score: 7.4, badges: { en: ['Solid MQ250 6-MT', 'Optional Dry DQ200'], de: ['Solide 6-Gang', 'Opt. Trocken-DQ200'], ru: ['Крепкая 6-МКПП', 'Опц. сухой DQ200'] } },
          buildQualityRust: { score: 6.4, badges: { en: ['Solid PQ47 Cabin', 'Check Door & Hatch Rust'], de: ['Solider Innenraum', 'Türen & Klappe prüfen'], ru: ['Крепкий салон', 'Проверить кромки кузова'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['Mature Electrics', 'Extra Boost Sensors'], de: ['Ausgereifte Elektrik', 'Mehr Ladedruck-Sensorik'], ru: ['Зрелая электрика', 'Датчики наддува'] } },
          rideNoiseComfort: { score: 7.9, badges: { en: ['~67 dB Highway', 'Acoustic Glass Std'], de: ['~67 dB Autobahn', 'Akustikscheibe Serie'], ru: ['~67 дБ трасса', 'Акустическое стекло'] } },
          interiorQualityFeatures: { score: 7.4, badges: { en: ['Physical Dials', 'Highline Polish'], de: ['Echte Drehregler', 'Highline-Optik'], ru: ['Физические кнопки', 'Отделка Highline'] } },
          visibilityManeuverability: { score: 6.8, badges: { en: ['4.77m Length', '11.4m Turning'], de: ['4,77 m Länge', '11,4 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,4 м'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5-Star NCAP 2010', '6 Airbags + ESP'], de: ['5 Sterne NCAP 2010', '6 Airbags + ESP'], ru: ['5 звёзд NCAP 2010', '6 подушек + ESP'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Adult Rear Room', 'Wide Rear Doors'], de: ['Großer Fond', 'Weite Fondtüren'], ru: ['Просторный ряд', 'Широкие двери'] } },
          interiorBootSpace: { score: 9.3, badges: { en: ['603 / 1,731 L Boot', 'Remote Fold Levers'], de: ['603 / 1.731 L', 'Fernentriegelung'], ru: ['603 / 1 731 л', 'Складывание из багажника'] } },
          payloadTowing: { score: 8.3, badges: { en: ['585 kg Payload', '1,500 kg Braked'], de: ['585 kg Zuladung', '1.500 kg Anhängelast'], ru: ['585 кг нагрузка', 'Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 7.2, badges: { en: ['8.7 s 0–100 km/h', '218 km/h Top Speed'], de: ['8,7 s 0–100 km/h', '218 km/h Spitze'], ru: ['8,7 с до 100 км/ч', 'Макс. 218 км/ч'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Planted Highway', 'Light Nose'], de: ['Ruhig auf Autobahn', 'Leichte Vorderachse'], ru: ['Уверен на трассе', 'Лёгкий передок'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~36.0 m 100–0', '4-Wheel Discs'], de: ['~36,0 m 100–0', '4× Scheibenbremse'], ru: ['~36,0 м 100–0', '4 дисковых тормоза'] } },
          efficiencyFuel: { score: 5.9, badges: { en: ['7.2–8.2 L/100km', '70 L Tank'], de: ['7,2–8,2 L/100km', '70 L Tank'], ru: ['7,2–8,2 л/100 км', 'Бак 70 л'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Euro 5 Petrol', 'Low Displacement Tax'], de: ['Euro 5 Benziner', 'Kleine Hubraum-Steuer'], ru: ['Euro 5 бензин', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 4.8,
            badges: { en: ['High Engine Risk', 'Complex Twin-Boost'], de: ['Hohes Motor-Risiko', 'Komplexe Aufladung'], ru: ['Высокий риск', 'Сложный двойной наддув'] },
            repairGuide: {
              routine: [
                { when: { en: '10,000 km / 1 yr', de: '10.000 km / 1 Jahr', ru: '10 000 км / 1 год' }, action: { en: 'Strict short oil interval & RON 98 fuel under load', de: 'Kurzer Ölwechsel & Super Plus unter Last', ru: 'Короткий интервал масла и бензин АИ-98' }, cost: '€170–€240' },
                { when: { en: '50,000 km', de: '50.000 km', ru: '50 000 км' }, action: { en: 'Spark plugs, coil packs & compression check', de: 'Zündkerzen, Spulen & Kompressionstest', ru: 'Свечи, катушки и замер компрессии' }, cost: '€240–€390' }
              ],
              critical: [
                { when: { en: '70,000–115,000 km', de: '70.000–115.000 km', ru: '70–115 тыс. км' }, action: { en: 'Timing chain kit & magnetic water-pump clutch', de: 'Steuerketten-Satz & Magnetkupplung Wasserpumpe', ru: 'Цепь ГРМ и магнитная муфта помпы' }, cost: '€1,100–€1,650', risk: { en: 'Chain skip or supercharger failure', de: 'Kettenübersprung oder Ausfall', ru: 'Перескок цепи или отказ муфты' }, damage: '€3,500–€5,200' },
                { when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' }, action: { en: 'Piston ringland inspection / rebuild on oil burners', de: 'Kolbenprüfung / Überholung bei Ölverbrauch', ru: 'Проверка / замена поршневой' }, cost: '€2,800–€4,500', risk: { en: 'Sudden compression loss', de: 'Kompressionsverlust', ru: 'Потеря компрессии' }, damage: '€4,800–€6,500' }
              ]
            }
          },
          depreciationResale: { score: 6.8, badges: { en: ['Buyer Caution', 'Needs Clean Paperwork'], de: ['Käufer-Skepsis', 'Nur mit Belegen'], ru: ['Осторожный спрос', 'Нужны документы'] } }
        }
      },
      {
        id: '1.8-tsi-160',
        engineRef: 'vag-1.8-tsi-ea888-160',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-dsg-dry',
            estUsedPrice: '€6,900',
            specOverrides: { sprint0100: '8.7 s', topSpeed: '218 km/h', realWorldFuel: '7.8–8.8 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.2, badges: { en: ['8.7 s 0–100 km/h'], de: ['8,7 s 0–100 km/h'], ru: ['8,7 с до 100 км/ч'] } },
              efficiencyFuel: { score: 5.3, badges: { en: ['7.8–8.8 L/100km'], de: ['7,8–8,8 L/100km'], ru: ['7,8–8,8 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-tsi',
        dossierGroup: 'b7-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 160,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B7 1.8 TSI (160)',
        fullName: '2010–2014 VW Passat B7 Variant 1.8 TSI (160)',
        engineBadge: '1.8L TSI • 160 HP',
        engineSubLabel: {
          en: 'EA888 Gen2 CDAA (11/2010–10/2014) • FWD',
          de: 'EA888 Gen2 CDAA (11/2010–10/2014) • FWD',
          ru: 'EA888 Gen2 CDAA (11/2010–10/2014) • FWD'
        },
        originalMsrp: { en: '€29,950 New', de: '29.950 € Neu', ru: '€29 950 новый' },
        estUsedPrice: '€6,400',
        perkLabel: { en: '⚠ High Oil-Burn Risk • Only Buy Rebuilt', de: '⚠ Ölverbrauchs-Risiko • Nur überholt kaufen', ru: '⚠ Риск масложора • Только после ремонта' },
        remarkablePositives: {
          en: [
            'Smooth, refined 250 Nm pull from low revs',
            'Brisk 8.7 s sprint suits motorway passing',
            'Durable 6-MT handles 250 Nm comfortably',
            '603 L / 1,731 L boot with classic analog clock',
            'Strong value if piston rebuild is documented'
          ],
          de: [
            'Ruhige, kräftige 250 Nm schon ab Leerlauf',
            'Flotter 8,7-s-Sprint für souveräne Überholmanöver',
            'Robuste 6-Gang verkraftet 250 Nm problemlos',
            '603–1.731 L Kofferraum mit klassischer Analoguhr',
            'Starkes Preis-Leistung bei belegter Überholung'
          ],
          ru: [
            'Плавные 250 Н·м уверенно тянут с низов',
            'Бодрый разгон 8,7 с для трассовых обгонов',
            'Крепкая 6-МКПП спокойно держит 250 Н·м',
            'Багажник 603–1 731 л и аналоговые часы',
            'Выгодна только с уже перебранной поршневой'
          ]
        },
        notableNegatives: {
          en: [
            'Notorious CDAA oil-control ring oil burning',
            'Early ratchet timing-chain tensioner can slip',
            'Optional DQ200 dry DSG sits at 250 Nm limit',
            '7.6–8.6 L/100km petrol appetite in real use',
            'Hard to resell without piston-rebuild receipts'
          ],
          de: [
            'Berüchtigte CDAA-Kolbenringe mit starkem Ölverbrauch',
            'Früher Kettenspanner kann beim Kaltstart springen',
            'Optionales DQ200-DSG arbeitet am 250-Nm-Limit',
            '7,6–8,6 L/100km realer Benzinverbrauch',
            'Schwer verkäuflich ohne Kolben-Rechnung'
          ],
          ru: [
            'Печально известный масложор колец CDAA',
            'Ранний натяжитель цепи может перескочить',
            'Сухой DQ200 работает на пределе 250 Н·м',
            'Реальный расход 7,6–8,6 л/100 км',
            'Сложно продать без чеков на замену поршневой'
          ]
        },
        specOverrides: {
          engineName: { en: '1.8L I4 TSI 160 (EA888 Gen2)', de: '1.8L Reihenvierzylinder TSI 160 (EA888)', ru: '1.8L R4 TSI 160 (EA888 Gen2)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,600 kg',
          sprint0100: '8.7 s',
          topSpeed: '218 km/h',
          realWorldFuel: '7.6–8.6 L/100km',
          tankRange: '70 L (~865 km)',
          euroNorm: 'Euro 5 (Petrol)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierHigh'
        },
        subStats: {
          transmissionDriveline: { score: 7.5, badges: { en: ['Solid MQ250 6-MT', 'Optional Dry DQ200'], de: ['Solide 6-Gang', 'Opt. Trocken-DQ200'], ru: ['Крепкая 6-МКПП', 'Опц. сухой DQ200'] } },
          buildQualityRust: { score: 6.4, badges: { en: ['Solid PQ47 Cabin', 'Check Door & Hatch Rust'], de: ['Solider Innenraum', 'Türen & Klappe prüfen'], ru: ['Крепкий салон', 'Проверить кромки кузова'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['Mature Electrics', 'Watch Water Pump'], de: ['Ausgereifte Elektrik', 'Wasserpumpe prüfen'], ru: ['Зрелая электрика', 'Осмотр помпы'] } },
          rideNoiseComfort: { score: 8.0, badges: { en: ['~67 dB Highway', 'Smooth 1.8T Hum'], de: ['~67 dB Autobahn', 'Ruhiger 1.8T-Lauf'], ru: ['~67 дБ трасса', 'Тихий ход 1.8T'] } },
          interiorQualityFeatures: { score: 7.4, badges: { en: ['Physical Dials', 'Highline Polish'], de: ['Echte Drehregler', 'Highline-Optik'], ru: ['Физические кнопки', 'Отделка Highline'] } },
          visibilityManeuverability: { score: 6.8, badges: { en: ['4.77m Length', '11.4m Turning'], de: ['4,77 m Länge', '11,4 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,4 м'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5-Star NCAP 2010', '6 Airbags + ESP'], de: ['5 Sterne NCAP 2010', '6 Airbags + ESP'], ru: ['5 звёзд NCAP 2010', '6 подушек + ESP'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Adult Rear Room', 'Wide Rear Doors'], de: ['Großer Fond', 'Weite Fondtüren'], ru: ['Просторный ряд', 'Широкие двери'] } },
          interiorBootSpace: { score: 9.3, badges: { en: ['603 / 1,731 L Boot', 'Remote Fold Levers'], de: ['603 / 1.731 L', 'Fernentriegelung'], ru: ['603 / 1 731 л', 'Складывание из багажника'] } },
          payloadTowing: { score: 8.5, badges: { en: ['585 kg Payload', '1,600 kg Braked'], de: ['585 kg Zuladung', '1.600 kg Anhängelast'], ru: ['585 кг нагрузка', 'Прицеп 1 600 кг'] } },
          accelerationOvertaking: { score: 7.2, badges: { en: ['8.7 s 0–100 km/h', '218 km/h Top Speed'], de: ['8,7 s 0–100 km/h', '218 km/h Spitze'], ru: ['8,7 с до 100 км/ч', 'Макс. 218 км/ч'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Planted Highway', 'Balanced Steering'], de: ['Ruhig auf Autobahn', 'Ausgewogene Lenkung'], ru: ['Уверен на трассе', 'Понятный руль'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~36.0 m 100–0', '4-Wheel Discs'], de: ['~36,0 m 100–0', '4× Scheibenbremse'], ru: ['~36,0 м 100–0', '4 дисковых тормоза'] } },
          efficiencyFuel: { score: 5.5, badges: { en: ['7.6–8.6 L/100km', '70 L Tank'], de: ['7,6–8,6 L/100km', '70 L Tank'], ru: ['7,6–8,6 л/100 км', 'Бак 70 л'] } },
          taxInsuranceNorm: { score: 7.2, badges: { en: ['Euro 5 Petrol', 'Moderate Tax'], de: ['Euro 5 Benziner', 'Moderate Steuer'], ru: ['Euro 5 бензин', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 3.2,
            badges: { en: ['€2.5–3.8k Piston Risk', 'Chain Update Critical'], de: ['2.500–3.800 € Kolben', 'Spanner-Update Pflicht'], ru: ['Риск €2.5–3.8k', 'Нужен новый натяжитель'] },
            repairGuide: {
              routine: [
                { when: { en: '10,000 km / 1 yr', de: '10.000 km / 1 Jahr', ru: '10 000 км / 1 год' }, action: { en: 'Short oil interval & strict oil-level tracking', de: 'Kurzer Ölwechsel & Ölstand konsequent prüfen', ru: 'Частая замена масла и контроль уровня' }, cost: '€160–€230' },
                { when: { en: '60,000–90,000 km', de: '60.000–90.000 km', ru: '60–90 тыс. км' }, action: { en: 'PCV oil separator & plastic water pump check', de: 'Kurbelgehäuse-Entlüftung & Wasserpumpe prüfen', ru: 'Проверка ВКГ и пластиковой помпы' }, cost: '€280–€480' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Updated timing chain tensioner kit', de: 'Steuerketten-Satz mit neuem Spanner', ru: 'Комплект цепи с обновлённым натяжителем' }, cost: '€850–€1,450', risk: { en: 'Tooth skip bends valves', de: 'Übersprung zerstört Ventile', ru: 'Перескок гнёт клапаны' }, damage: '€2,800–€4,800' },
                { when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' }, action: { en: 'Modified pistons & connecting rods rebuild', de: 'Überholte Kolben & Pleuel gegen Ölverbrauch', ru: 'Замена поршней и шатунов от масложора' }, cost: '€2,500–€3,800', risk: { en: 'Extreme oil burn ruins cat', de: 'Ölverbrauch ruiniert Kat', ru: 'Масложор убивает катализатор' }, damage: '€3,500–€5,200' }
              ]
            }
          },
          depreciationResale: { score: 6.8, badges: { en: ['Steep Oil Discount', 'Needs Rebuild Proof'], de: ['Abschlag ohne Beleg', 'Überholung steigert Wert'], ru: ['Дисконт из-за масла', 'Ценятся перебранные'] } }
        }
      },
      {
        id: '2.0-tsi-211',
        engineRef: 'vag-2.0-tsi-ea888-210',
        defaultGearboxId: '6-dsg-wet',
        gearboxes: [
          { id: '6-dsg-wet', isDefault: true }
        ],
        buyerFitGroup: 'petrol-tsi',
        dossierGroup: 'b7-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 210,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B7 2.0 TSI (210)',
        fullName: '2010–2014 VW Passat B7 Variant 2.0 TSI (210)',
        engineBadge: '2.0L TSI • 210 HP',
        engineSubLabel: {
          en: 'EA888 Gen2 CCZB (11/2010–10/2014) • FWD',
          de: 'EA888 Gen2 CCZB (11/2010–10/2014) • FWD',
          ru: 'EA888 Gen2 CCZB (11/2010–10/2014) • FWD'
        },
        originalMsrp: { en: '€34,650 New', de: '34.650 € Neu', ru: '€34 650 новый' },
        estUsedPrice: '€8,900',
        perkLabel: { en: 'GTI-Powered Autobahn Estate • Wet 6-DSG', de: 'GTI-Technik im Kombi • Nasses 6-DSG', ru: 'Мотор от GTI в универсале • Мокрая 6-DSG' },
        remarkablePositives: {
          en: [
            'Strong 7.7 s sprint and 233 km/h Autobahn pace',
            'Robust wet 6-DSG DQ250 paired standard',
            'Refined, effortless overtaking with 280 Nm',
            'Discreet Highline looks hide genuine speed',
            'Full 603 L / 1,731 L Variant practicality'
          ],
          de: [
            'Kräftiger 7,7-s-Sprint und 233 km/h Spitze',
            'Robustes nasses 6-DSG (DQ250) serienmäßig',
            'Souveränes Überholen dank satter 280 Nm',
            'Dezente Highline-Optik trotz echter Power',
            'Volle 603–1.731 L Variant-Alltagstauglichkeit'
          ],
          ru: [
            'Быстрые 7,7 с и 233 км/ч на автобане',
            'Крепкая мокрая 6-DSG DQ250 в стандарте',
            'Уверенные обгоны благодаря 280 Н·м',
            'Сдержанный вид Highline скрывает скорость',
            'Полная практичность универсала 603–1 731 л'
          ]
        },
        notableNegatives: {
          en: [
            'EA888 Gen2 oil burning and tensioner risk',
            '8.5–9.6 L/100km petrol thirst in mixed use',
            'Front-wheel drive scrabbles in wet launches',
            'Higher insurance and 60k DSG oil upkeep',
            'Clean unmodified cars are rare and pricey'
          ],
          de: [
            'EA888-Gen2-Ölverbrauch und Kettenspanner-Risiko',
            '8,5–9,6 L/100km Benzinverbrauch im Alltag',
            'Frontantrieb ringt bei Nässe um Traktion',
            'Höhere Versicherung und 60-Tkm-DSG-Ölwechsel',
            'Unverbastelte Exemplare sind rar und teuer'
          ],
          ru: [
            'Риск масложора и натяжителя EA888 Gen2',
            'Расход 8,5–9,6 л/100 км в смешанном цикле',
            'Передний привод пробуксовывает на мокром',
            'Выше страховка и затраты на масло DSG',
            'Ухоженные стоковые машины редки и дороги'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 TSI 210 (EA888 Gen2)', de: '2.0L Reihenvierzylinder TSI 210 (EA888)', ru: '2.0L R4 TSI 210 (EA888 Gen2)' },
          gearbox: '@dsg6Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '1,800 kg',
          sprint0100: '7.7 s',
          topSpeed: '233 km/h',
          realWorldFuel: '8.5–9.6 L/100km',
          tankRange: '70 L (~770 km)',
          euroNorm: 'Euro 5 (Petrol)',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Proven DQ250 Wet DSG', '60k km Oil Interval'], de: ['Robustes DQ250 Nass-DSG', '60-Tkm-Ölwechsel'], ru: ['Надёжный DQ250 DSG', 'Масло раз в 60 ткм'] } },
          buildQualityRust: { score: 6.4, badges: { en: ['Solid PQ47 Cabin', 'Check Door & Hatch Rust'], de: ['Solider Innenraum', 'Türen & Klappe prüfen'], ru: ['Крепкий салон', 'Проверить кромки кузова'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['Mature Electrics', 'Watch Water Pump'], de: ['Ausgereifte Elektrik', 'Wasserpumpe prüfen'], ru: ['Зрелая электрика', 'Осмотр помпы'] } },
          rideNoiseComfort: { score: 8.0, badges: { en: ['~67 dB Highway', 'Composed Cruiser'], de: ['~67 dB Autobahn', 'Ruhiger Gleiter'], ru: ['~67 дБ трасса', 'Тихий крейсер'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Physical Dials', 'Upper-Trim Common'], de: ['Echte Drehregler', 'Meist gut ausgestattet'], ru: ['Физические кнопки', 'Богатое оснащение'] } },
          visibilityManeuverability: { score: 6.8, badges: { en: ['4.77m Length', '11.4m Turning'], de: ['4,77 m Länge', '11,4 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,4 м'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5-Star NCAP 2010', '6 Airbags + ESP'], de: ['5 Sterne NCAP 2010', '6 Airbags + ESP'], ru: ['5 звёзд NCAP 2010', '6 подушек + ESP'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Adult Rear Room', 'Wide Rear Doors'], de: ['Großer Fond', 'Weite Fondtüren'], ru: ['Просторный ряд', 'Широкие двери'] } },
          interiorBootSpace: { score: 9.3, badges: { en: ['603 / 1,731 L Boot', 'Remote Fold Levers'], de: ['603 / 1.731 L', 'Fernentriegelung'], ru: ['603 / 1 731 л', 'Складывание из багажника'] } },
          payloadTowing: { score: 8.9, badges: { en: ['585 kg Payload', '1,800 kg Braked'], de: ['585 kg Zuladung', '1.800 kg Anhängelast'], ru: ['585 кг нагрузка', 'Прицеп 1 800 кг'] } },
          accelerationOvertaking: { score: 8.0, badges: { en: ['7.7 s 0–100 km/h', '233 km/h Top Speed'], de: ['7,7 s 0–100 km/h', '233 km/h Spitze'], ru: ['7,7 с до 100 км/ч', 'Макс. 233 км/ч'] } },
          handlingAgility: { score: 7.4, badges: { en: ['Quick Autobahn Pace', 'FWD Torque Steer'], de: ['Flott auf Autobahn', 'Nässe-Traktion mäßig'], ru: ['Быстр на трассе', 'Зацеп на мокром'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~35.5 m 100–0', 'Upgraded 312 mm'], de: ['~35,5 m 100–0', '312-mm-Bremse'], ru: ['~35,5 м 100–0', 'Тормоза 312 мм'] } },
          efficiencyFuel: { score: 4.5, badges: { en: ['8.5–9.6 L/100km', '70 L Tank'], de: ['8,5–9,6 L/100km', '70 L Tank'], ru: ['8,5–9,6 л/100 км', 'Бак 70 л'] } },
          taxInsuranceNorm: { score: 6.4, badges: { en: ['Euro 5 Petrol', 'Higher Insurance'], de: ['Euro 5 Benziner', 'Höhere Versicherung'], ru: ['Euro 5 бензин', 'Выше страховка'] } },
          maintenanceRepairCosts: {
            score: 6.0,
            badges: { en: ['Chain & Oil Watch', '60k DSG Oil'], de: ['Kette & Öl prüfen', '60-Tkm-DSG-Öl'], ru: ['Цепь и масло', 'Масло DSG 60к'] },
            repairGuide: {
              routine: [
                { when: { en: '10,000 km / 1 yr', de: '10.000 km / 1 Jahr', ru: '10 000 км / 1 год' }, action: { en: 'Strict oil change & PCV check', de: 'Kurzer Ölwechsel & KGE-Kontrolle', ru: 'Частая замена масла и ВКГ' }, cost: '€180–€260' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'DQ250 wet DSG fluid & filter change', de: 'DQ250-DSG-Öl- & Filterwechsel', ru: 'Замена масла и фильтра DQ250 DSG' }, cost: '€290–€420' }
              ],
              critical: [
                { when: { en: '85,000–130,000 km', de: '85.000–130.000 km', ru: '85–130 тыс. км' }, action: { en: 'Updated timing chain tensioner kit & water pump', de: 'Steuerketten-Satz & Wasserpumpe', ru: 'Комплект цепи ГРМ и помпа' }, cost: '€950–€1,450', risk: { en: 'Tensioner slip bends valves', de: 'Spanner-Schaden an Ventilen', ru: 'Перескок гнёт клапаны' }, damage: '€3,500–€5,500' },
                { when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' }, action: { en: 'Intake carbon clean & piston ring check', de: 'Einlassventil-Reinigung & Kolbenprüfung', ru: 'Чистка впуска и проверка колец' }, cost: '€480–€900', risk: { en: 'Misfires or rising oil burn', de: 'Aussetzer oder Ölverbrauch', ru: 'Пропуски или рост масложора' }, damage: '€2,800–€4,400' }
              ]
            }
          },
          depreciationResale: { score: 6.8, badges: { en: ['Rare Fast Estate', 'Stock Examples Hold'], de: ['Seltener Flitzer', 'Serie wertstabil'], ru: ['Редкий универсал', 'Сток держит цену'] } }
        }
      },
      {
        id: '3.6-v6-fsi-300',
        defaultGearboxId: '6-dsg-wet',
        gearboxes: [
          { id: '6-dsg-wet', isDefault: true }
        ],
        buyerFitGroup: 'vr6-4motion',
        dossierGroup: 'b7-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 300,
        drivetrain: 'AWD',
        shortTitle: 'PASSAT B7 3.6 V6 (300)',
        fullName: '2011–2014 VW Passat B7 Variant 3.6 V6 FSI 4MOTION',
        engineBadge: '3.6L V6 FSI • 300 HP',
        engineSubLabel: {
          en: 'BWS VR6 (01/2011–10/2014) • 4MOTION',
          de: 'BWS VR6 (01/2011–10/2014) • 4MOTION',
          ru: 'BWS VR6 (01/2011–10/2014) • 4MOTION'
        },
        originalMsrp: { en: '€44,550 New', de: '44.550 € Neu', ru: '€44 550 новый' },
        estUsedPrice: '€15,800',
        perkLabel: { en: 'Iconic 300 HP VR6 Sleeper • 4MOTION AWD', de: 'Legendärer 300-PS-VR6 • 4MOTION-Allrad', ru: 'Легендарный 300-сильный VR6 • 4MOTION' },
        remarkablePositives: {
          en: [
            'Charismatic 300 HP naturally aspirated VR6 soundtrack',
            'Effortless 5.7 s sprint & 250 km/h limited vmax',
            'Haldex 4MOTION puts all power down year-round',
            'Full 2,200 kg towing & 603 L Variant boot',
            'Rare future classic holding steep collector value'
          ],
          de: [
            'Legendärer 300-PS-VR6-Sauger mit Gänsehaut-Klang',
            'Souveräne 5,7 s auf 100 & 250 km/h abgeregelt',
            'Haldex-4MOTION liefert Traktion bei jedem Wetter',
            '2.200 kg Anhängelast & 603 L Variant-Kofferraum',
            'Seltener Liebhaber-Kombi mit starkem Werterhalt'
          ],
          ru: [
            'Харизматичный атмосферный 300-сильный VR6',
            'Разгон 5,7 с и 250 км/ч (ограничено электроникой)',
            'Полный привод 4MOTION Haldex в любую погоду',
            'Прицеп 2 200 кг и багажник универсала 603 л',
            'Редкая будущая классика с отличной ценой'
          ]
        },
        notableNegatives: {
          en: [
            'Thirsty 10.5–12.2 L/100km demands RON 98 fuel',
            'High annual displacement tax and insurance class',
            'Complex rear-mounted VR6 timing chain access',
            'Heavy nose adds front brake & tyre wear',
            'Steep collector pricing for low-km clean cars'
          ],
          de: [
            'Durstige 10,5–12,2 L/100km mit Super Plus',
            'Hohe Hubraum-Steuer & anspruchsvolle Versicherung',
            'Aufwendige rückseitige VR6-Steuerkette im Ernstfall',
            'Schwerer Bug belastet Vorderreifen & Bremsen',
            'Hohe Sammlerpreise für gepflegte Exemplare'
          ],
          ru: [
            'Расход 10,5–12,2 л/100 км и бензин АИ-98',
            'Высокий налог на 3,6 л и дорогая страховка',
            'Заднее расположение цепи ГРМ VR6 дорого в работе',
            'Тяжёлый передок быстрее ест шины и тормоза',
            'Высокие цены на живые экземпляры'
          ]
        },
        specOverrides: {
          engineName: { en: '3.6L VR6 FSI (300 HP · BWS)', de: '3.6L VR6 FSI (300 PS · BWS)', ru: '3.6L VR6 FSI (300 л.с. · BWS)' },
          forcedInduction: '@na',
          injection: '@direct',
          timingDrive: '@chain',
          gearbox: '@dsg6Wet',
          clutchDmf: '@dualClutchWet',
          driveline: '@awdHaldex',
          towingBraked: '2,200 kg',
          sprint0100: '5.7 s',
          topSpeed: '250 km/h',
          peakTorque: '350 Nm @ 2,400 rpm',
          passingPunch: { en: 'Linear · Effortless V6 Rush', de: 'Souverän · Linearer V6-Schub', ru: 'Линейный · Мощный V6' },
          realWorldFuel: '10.5–12.2 L/100km',
          tankRange: '70 L (~615 km)',
          euroNorm: 'Euro 5 (Petrol)',
          taxInsurance: '@tierHigh',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: {
              en: ['BWS 3.6L VR6 FSI', 'Verify Chain & Haldex'],
              de: ['BWS 3.6L VR6 FSI', 'Kette & Haldex prüfen'],
              ru: ['BWS 3.6L VR6 FSI', 'Проверка цепи и Haldex']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.6 VR6 FSI (300) Narrow-Angle V6', de: '3.6 VR6 FSI (300) Sechszylinder', ru: '3.6 VR6 FSI (300) V6' } },
                  { k: 'engineCode', v: 'BWS (EA390)' },
                  { k: 'displacement', v: '3,597 cc · VR6 FSI' },
                  { k: 'output', v: { en: '220 kW (300 HP)', de: '220 kW (300 PS)', ru: '220 кВт (300 л.с.)' } }
                ],
                note: {
                  en: 'Iconic naturally aspirated 10.6° VR6 engine from the R36 lineage; robust cast-iron block that thrives on 10k km oil changes.',
                  de: 'Legendärer 10,6°-VR6-Saugmotor aus der R36-Familie; robuster Grauguss-Block mit großartigem Klang.',
                  ru: 'Легендарный атмосферный VR6 из линейки R36; крепкий чугунный блок с неповторимым звуком.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Charismatic 300 HP VR6 — Robust Block With Costly Rear Chain Job',
                strengths: [
                  'Cast-iron VR6 block and naturally aspirated design avoid turbocharger failures entirely.',
                  'Strong 350 Nm torque curve pairs smoothly with DQ250 wet DSG and Haldex Gen4 4MOTION.'
                ],
                watchouts: [
                  'Transmission-side timing chains require gearbox removal when stretch readings exceed spec.',
                  'Direct-injection intake carbon buildup and oil-cooler/PCV seepage on high-mileage cars.'
                ],
                beforeYouBuy: [
                  'Start the engine dead cold and listen behind the engine bay for any metallic chain rattle.',
                  'Confirm 60,000 km DQ250 DSG and Haldex AWD fluid service stamps with pump screen cleaning.',
                  'Check for stock exhaust/ECU history and smooth full-lock turns in a tight car park.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual 10,000 km oil service (5W-40) & RON 98 fuel', cost: '€210–€290', ifIgnored: 'Stretched oil intervals accelerate VR6 timing chain wear', damageCost: '€2,400–€3,800' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs, coil packs, DQ250 DSG & Haldex Gen4 fluid', cost: '€580–€860', ifIgnored: 'Dirty Haldex pump fails leaving FWD-only traction', damageCost: '€950–€1,550' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Thermostat housing, water pump & PCV valve assembly', cost: '€480–€780', ifIgnored: 'Coolant seepage or torn diaphragm causes vacuum leaks', damageCost: '€1,400–€2,200' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Intake valve carbon walnut blasting & DMF inspection', cost: '€750–€1,250', ifIgnored: 'Rough idle, misfires, and lost top-end punch', damageCost: '€1,900–€2,900' },
                  { tier: 'red', km: '180,000–225,000 km / 12–15 yrs', action: 'Rear-mounted timing chain kit, guides & tensioners', cost: '€2,400–€3,800', ifIgnored: 'Stretched chain jumps timing and bends valves', damageCost: '€4,500–€6,800' },
                  { tier: 'red', km: '225,000–250,000+ km / 14+ yrs', action: 'Front 345 mm brakes, DCC dampers & chassis bushings', cost: '€1,300–€2,200', ifIgnored: 'Heavy nose wears mounts and causes MOT/TÜV failure', damageCost: '€2,200–€3,400' }
                ]
              },
              de: {
                headline: 'Charakterstarker 300-PS-VR6 — Robuster Block, teure Steuerkette',
                strengths: [
                  'Grauguss-VR6-Block ohne Turbolader verzichtet auf anfällige Aufladungstechnik.',
                  '350 Nm harmonieren souverän mit dem nassen DQ250-DSG und Haldex-Allrad.'
                ],
                watchouts: [
                  'Die getriebeseitigen Steuerketten erfordern zum Tausch den Ausbau des Getriebes.',
                  'Einlassventil-Verkokung durch Direkteinspritzung und alternde Dichtungen.'
                ],
                beforeYouBuy: [
                  'Motor absolut kalt starten und auf Rasseln aus dem hinteren Motorraum achten.',
                  '60.000-km-Ölwechsel für DQ250-DSG und Haldex inkl. Siebreinigung belegen lassen.',
                  'Auf Serienzustand prüfen und bei vollem Lenkeinschlag langsam auf Geräusche achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher 10.000-km-Ölwechsel (5W-40) & Super Plus', cost: '210–290 €', ifIgnored: 'Longlife-Intervalle beschleunigen Kettenverschleiß', damageCost: '2.400–3.800 €' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen, Spulen, DQ250-DSG- & Haldex-Ölwechsel', cost: '580–860 €', ifIgnored: 'Verstopfte Haldex-Pumpe fällt aus (nur noch FWD)', damageCost: '950–1.550 €' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Thermostatgehäuse, Wasserpumpe & KGE-Ventil', cost: '480–780 €', ifIgnored: 'Kühlmittelverlust oder Falschluft im Leerlauf', damageCost: '1.400–2.200 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Einlassventil-Reinigung (Walnuss) & ZMS-Prüfung', cost: '750–1.250 €', ifIgnored: 'Unrunder Leerlauf und spürbarer Leistungsverlust', damageCost: '1.900–2.900 €' },
                  { tier: 'red', km: '180.000–225.000 km / 12–15 J.', action: 'Rückseitiger Steuerketten-Satz inkl. Spanner & Schienen', cost: '2.400–3.800 €', ifIgnored: 'Kettenübersprung führt zum kapitalen Motorschaden', damageCost: '4.500–6.800 €' },
                  { tier: 'red', km: '225.000–250.000+ km / 14+ J.', action: '345-mm-Bremse vorn, DCC-Dämpfer & Achslager überholen', cost: '1.300–2.200 €', ifIgnored: 'Hohes Vorderachsgewicht verschleißt Lager & HU-Mangel', damageCost: '2.200–3.400 €' }
                ]
              },
              ru: {
                headline: 'Харизматичный 300-сильный VR6 — крепкий блок, но дорогая цепь ГРМ',
                strengths: [
                  'Чугунный атмосферный VR6 лишён проблем с турбинами и интеркулерами.',
                  'Мощные 350 Н·м идеально сочетаются с мокрой 6-DSG DQ250 и 4MOTION.'
                ],
                watchouts: [
                  'Заднее расположение цепей ГРМ требует снятия коробки при замене.',
                  'Нагар на впускных клапанах и старение пластиковых патрубков охлаждения.'
                ],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и послушайте зону со стороны КПП на треск цепи.',
                  'Проверьте чеки обслуживания DQ250 и муфты Haldex (раз в 60 тыс. км).',
                  'Проверьте стоковое состояние и сделайте медленный разворот с вывернутым рулём.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла каждые 10 тыс. км (5W-40) и АИ-98', cost: '€210–290', ifIgnored: 'Редкие ТО ускоряют растяжение цепей VR6', damageCost: '€2 400–3 800' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи, катушки, масло DQ250 и муфты Haldex', cost: '€580–860', ifIgnored: 'Забитая сетка сжигает насос Haldex', damageCost: '€950–1 550' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Корпус термостата, помпа и клапан ВКГ', cost: '€480–780', ifIgnored: 'Утечка антифриза или подсос воздуха', damageCost: '€1 400–2 200' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Чистка впускных клапанов и осмотр маховика', cost: '€750–1 250', ifIgnored: 'Неровный холостой ход и потеря отдачи', damageCost: '€1 900–2 900' },
                  { tier: 'red', km: '180–225 тыс. км / 12–15 лет', action: 'Замена комплекта цепей ГРМ со стороны КПП', cost: '€2 400–3 800', ifIgnored: 'Перескок цепи ведёт к дорогому ремонту ГБЦ', damageCost: '€4 500–6 800' },
                  { tier: 'red', km: '225–250+ тыс. км / 14+ лет', action: 'Передние тормоза 345 мм, стойки DCC и сайлентблоки', cost: '€1 300–2 200', ifIgnored: 'Тяжёлая морда ускоряет износ подвески', damageCost: '€2 200–3 400' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['DQ250 + Haldex 4MOTION', '60k Fluid Interval'], de: ['DQ250 + Haldex-Allrad', '60-Tkm-Ölwechsel'], ru: ['DQ250 + Haldex 4MOTION', 'Масло раз в 60к'] } },
          buildQualityRust: { score: 6.4, badges: { en: ['Solid PQ47 Cabin', 'Check Door & Hatch Rust'], de: ['Solider Innenraum', 'Türen & Klappe prüfen'], ru: ['Крепкий салон', 'Проверить кромки кузова'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['Mature Electrics', 'Check Haldex Pump'], de: ['Ausgereifte Elektrik', 'Haldex-Pumpe prüfen'], ru: ['Зрелая электрика', 'Осмотр насоса Haldex'] } },
          rideNoiseComfort: { score: 8.2, badges: { en: ['Silky VR6 Cruise', 'Acoustic Glass Std'], de: ['Seidiger VR6-Lauf', 'Akustikscheibe Serie'], ru: ['Шёлковый VR6', 'Акустическое стекло'] } },
          interiorQualityFeatures: { score: 8.0, badges: { en: ['Flagship Highline Trim', 'Physical Dials'], de: ['Top-Ausstattung Highline', 'Echte Drehregler'], ru: ['Топовый Highline', 'Физические кнопки'] } },
          visibilityManeuverability: { score: 6.8, badges: { en: ['4.77m Length', '11.4m Turning'], de: ['4,77 m Länge', '11,4 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,4 м'] } },
          safetyProtection: { score: 7.5, badges: { en: ['5-Star NCAP 2010', '4MOTION Stability'], de: ['5 Sterne NCAP 2010', '4MOTION-Stabilität'], ru: ['5 звёзд NCAP 2010', 'Устойчивость 4MOTION'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Adult Rear Room', 'Wide Rear Doors'], de: ['Großer Fond', 'Weite Fondtüren'], ru: ['Просторный ряд', 'Широкие двери'] } },
          interiorBootSpace: { score: 9.3, badges: { en: ['603 / 1,731 L Boot', 'Remote Fold Levers'], de: ['603 / 1.731 L', 'Fernentriegelung'], ru: ['603 / 1 731 л', 'Складывание из багажника'] } },
          payloadTowing: { score: 9.3, badges: { en: ['585 kg Payload', '2,200 kg Braked'], de: ['585 kg Zuladung', '2.200 kg Anhängelast'], ru: ['585 кг нагрузка', 'Прицеп 2 200 кг'] } },
          accelerationOvertaking: { score: 9.5, badges: { en: ['5.7 s 0–100 km/h', '250 km/h Limited'], de: ['5,7 s 0–100 km/h', '250 km/h abgeregelt'], ru: ['5,7 с до 100 км/ч', '250 км/ч (огр.)'] } },
          midRangeTorquePassing: { score: 8.1, badges: { en: ['350 Nm @ 2,400 rpm', 'Linear VR6 Surge'], de: ['350 Nm @ 2.400 U/min', 'Linearer V6-Schub'], ru: ['350 Н·м @ 2 400 об/мин', 'Ровный напор V6'] } },
          handlingAgility: { score: 7.6, badges: { en: ['4MOTION All-Weather', 'Heavy VR6 Nose'], de: ['4MOTION-Traktion', 'Schwere Front'], ru: ['Зацеп 4MOTION', 'Тяжёлый передок'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~34.8 m 100–0', '345 mm R36 Brakes'], de: ['~34,8 m 100–0', '345-mm-Bremse'], ru: ['~34,8 м 100–0', 'Тормоза 345 мм'] } },
          efficiencyFuel: { score: 2.5, badges: { en: ['10.5–12.2 L/100km', '70 L Tank'], de: ['10,5–12,2 L/100km', '70 L Tank'], ru: ['10,5–12,2 л/100 км', 'Бак 70 л'] } },
          taxInsuranceNorm: { score: 4.1, badges: { en: ['3.6L Euro 5 Tax', 'High Insurance'], de: ['3,6-L-Steuer hoch', 'Teure Versicherung'], ru: ['Высокий налог 3,6 л', 'Дорогая страховка'] } },
          maintenanceRepairCosts: {
            score: 6.4,
            badges: { en: ['Costly VR6 Chain', '60k DSG + Haldex'], de: ['Teure VR6-Kette', 'DSG + Haldex 60 Tkm'], ru: ['Дорогая цепь VR6', 'DSG + Haldex 60к'] },
            repairGuide: {
              routine: [
                { when: { en: '10,000 km / 1 yr', de: '10.000 km / 1 Jahr', ru: '10 000 км / 1 год' }, action: { en: 'Full synthetic 5W-40 oil change & RON 98 fuel', de: '5W-40-Ölwechsel & Super Plus empfohlen', ru: 'Масло 5W-40 и бензин АИ-98' }, cost: '€210–€290' },
                { when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' }, action: { en: 'DQ250 DSG + Haldex Gen4 oil & screen service', de: 'DQ250-DSG- & Haldex-Öl inkl. Siebreinigung', ru: 'Масло DQ250 + Haldex с чисткой сетки' }, cost: '€420–€590' }
              ],
              critical: [
                { when: { en: '170,000–225,000 km', de: '170.000–225.000 km', ru: '170–225 тыс. км' }, action: { en: 'Rear-mounted VR6 timing chain kit (gearbox out)', de: 'Rückseitiger VR6-Steuerkettensatz', ru: 'Задний комплект цепей ГРМ VR6' }, cost: '€2,400–€3,800', risk: { en: 'Stretched chain jumps timing', de: 'Übersprung droht', ru: 'Перескок цепи' }, damage: '€4,500–€6,800' },
                { when: { en: '110,000–170,000 km', de: '110.000–170.000 km', ru: '110–170 тыс. км' }, action: { en: 'Haldex pump failure & thermostat seepage', de: 'Haldex-Pumpe & Thermostatgehäuse', ru: 'Насос Haldex и корпус термостата' }, cost: '€650–€1,150', risk: { en: 'Loss of AWD or overheating', de: 'Allradausfall oder Überhitzung', ru: 'Потеря 4MOTION или перегрев' }, damage: '€1,500–€2,400' }
              ]
            }
          },
          depreciationResale: { score: 7.1, badges: { en: ['Collector Sleeper', 'Values Holding Firm'], de: ['Sammler-Status', 'Sehr wertstabil'], ru: ['Редкий коллекционный', 'Отлично держит цену'] } }
        }
      },
      {
        id: '1.6-tdi-105',
        engineRef: 'vag-1.6-tdi-ea189-105',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true }
        ],
        buyerFitGroup: 'diesel-tdi',
        dossierGroup: 'b7-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 105,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B7 1.6 TDI (105)',
        fullName: '2010–2014 VW Passat B7 Variant 1.6 TDI (105)',
        engineBadge: '1.6L TDI • 105 HP',
        engineSubLabel: {
          en: 'EA189 CAYC (11/2010–10/2014) • FWD',
          de: 'EA189 CAYC (11/2010–10/2014) • FWD',
          ru: 'EA189 CAYC (11/2010–10/2014) • FWD'
        },
        originalMsrp: { en: '€27,450 New', de: '27.450 € Neu', ru: '€27 450 новый' },
        estUsedPrice: '€6,600',
        perkLabel: { en: 'Lowest Running Costs • 1,400 km Range', de: 'Günstigster TDI • 1.400 km Reichweite', ru: 'Самый экономичный • ~1 400 км' },
        remarkablePositives: {
          en: [
            'Ultra-frugal 4.6–5.4 L/100km (~1,400 km tank)',
            'Long-life 210,000 km timing belt interval',
            'Lower diesel tax than 2.0 TDI models',
            '603 L / 1,731 L Variant cargo flexibility',
            'Quiet, steady cruiser once up to speed'
          ],
          de: [
            'Sehr sparsame 4,6–5,4 L/100km (~1.400 km Tank)',
            'Langer 210.000-km-Zahnriemenintervall',
            'Günstigere Diesel-Steuer als beim 2.0 TDI',
            '603–1.731 L Variant-Kofferraum im Alltag',
            'Ruhiger Gleiter bei konstantem Reisetempo'
          ],
          ru: [
            'Экономичные 4,6–5,4 л/100 км (~1 400 км на баке)',
            'Ремень ГРМ рассчитан на 210 000 км',
            'Ниже налог на дизель, чем у 2.0 TDI',
            'Практичный багажник 603–1 731 л',
            'Тихий и спокойный на ровной трассе'
          ]
        },
        notableNegatives: {
          en: [
            'Slow 12.5 s sprint struggles on hilly overtakes',
            'EGR cooler and injector wear on high-km cars',
            'Euro 5 diesel faces some city restrictions',
            'Known B7 door, tailgate, and arch rust points',
            '2.0 TDI 140 costs little more and pulls harder'
          ],
          de: [
            'Träge 12,5 s Sprint erschweren Berg-Überholen',
            'AGR-Kühler und Injektoren bei hoher Laufleistung',
            'Euro-5-Diesel teils von Fahrverboten betroffen',
            'Bekannte B7-Roststellen an Türen, Klappe & Radläufen',
            '2.0 TDI 140 kostet kaum mehr und zieht deutlich besser'
          ],
          ru: [
            'Медленные 12,5 с тяжелы для обгонов в гору',
            'Износ EGR и форсунок на больших пробегах',
            'Стандарт Euro 5 ограничивает въезд в ряд зон ЕС',
            'Возрастная коррозия дверей, арок и багажника',
            '2.0 TDI 140 стоит почти столько же, но едет бодрее'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L I4 TDI 105 (EA189 Belt)', de: '1.6L Reihenvierzylinder TDI 105 (Riemen)', ru: '1.6L R4 TDI 105 (Ремень)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,400 kg',
          sprint0100: '12.5 s',
          topSpeed: '193 km/h',
          realWorldFuel: '4.6–5.4 L/100km',
          tankRange: '70 L (~1,400 km)',
          euroNorm: 'Euro 5 (Diesel)',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 7.9, badges: { en: ['Robust Manual', 'No DSG Risk'], de: ['Robuste Schaltung', 'Ohne DSG-Risiko'], ru: ['Крепкая механика', 'Без риска DSG'] } },
          buildQualityRust: { score: 6.4, badges: { en: ['Solid PQ47 Cabin', 'Check Door & Hatch Rust'], de: ['Solider Innenraum', 'Türen & Klappe prüfen'], ru: ['Крепкий салон', 'Проверить кромки кузова'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['Mature Electrics', 'Watch EGR Sensors'], de: ['Ausgereifte Elektrik', 'AGR-Sensorik prüfen'], ru: ['Зрелая электрика', 'Осмотр датчиков EGR'] } },
          rideNoiseComfort: { score: 7.8, badges: { en: ['~67 dB Highway', 'Acoustic Glass Std'], de: ['~67 dB Autobahn', 'Akustikscheibe Serie'], ru: ['~67 дБ трасса', 'Акустическое стекло'] } },
          interiorQualityFeatures: { score: 7.3, badges: { en: ['Physical Dials', 'Fleet Spec Common'], de: ['Echte Drehregler', 'Oft Flotten-Basis'], ru: ['Физические кнопки', 'Часто базовый салон'] } },
          visibilityManeuverability: { score: 6.8, badges: { en: ['4.77m Length', '11.4m Turning'], de: ['4,77 m Länge', '11,4 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,4 м'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5-Star NCAP 2010', '6 Airbags + ESP'], de: ['5 Sterne NCAP 2010', '6 Airbags + ESP'], ru: ['5 звёзд NCAP 2010', '6 подушек + ESP'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Adult Rear Room', 'Wide Rear Doors'], de: ['Großer Fond', 'Weite Fondtüren'], ru: ['Просторный ряд', 'Широкие двери'] } },
          interiorBootSpace: { score: 9.3, badges: { en: ['603 / 1,731 L Boot', 'Remote Fold Levers'], de: ['603 / 1.731 L', 'Fernentriegelung'], ru: ['603 / 1 731 л', 'Складывание из багажника'] } },
          payloadTowing: { score: 8.1, badges: { en: ['585 kg Payload', '1,400 kg Braked'], de: ['585 kg Zuladung', '1.400 kg Anhängelast'], ru: ['585 кг нагрузка', 'Прицеп 1 400 кг'] } },
          accelerationOvertaking: { score: 4.4, badges: { en: ['12.5 s 0–100 km/h', '193 km/h Top Speed'], de: ['12,5 s 0–100 km/h', '193 km/h Spitze'], ru: ['12,5 с до 100 км/ч', 'Макс. 193 км/ч'] } },
          handlingAgility: { score: 7.0, badges: { en: ['Planted Highway', 'Modest Pace'], de: ['Ruhig auf Autobahn', 'Gemächliches Tempo'], ru: ['Уверен на трассе', 'Спокойный ход'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~36.2 m 100–0', '4-Wheel Discs'], de: ['~36,2 m 100–0', '4× Scheibenbremse'], ru: ['~36,2 м 100–0', '4 дисковых тормоза'] } },
          efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '70 L Tank'], de: ['4,6–5,4 L/100km', '70 L Tank'], ru: ['4,6–5,4 л/100 км', 'Бак 70 л'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Euro 5 Diesel', 'Low 1.6L Tax'], de: ['Euro 5 Diesel', 'Niedrige 1.6-Steuer'], ru: ['Euro 5 дизель', 'Низкий налог 1,6'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['210k Timing Belt', 'Watch EGR & Injectors'], de: ['210 Tkm Riemen', 'AGR & Injektoren'], ru: ['Ремень 210 тыс.', 'EGR и форсунки'] },
            repairGuide: {
              routine: [
                { when: { en: '170,000–210,000 km', de: '170.000–210.000 km', ru: '170–210 тыс. км' }, action: { en: 'Timing belt kit, water pump & tensioners', de: 'Zahnriemen-Satz inkl. Wasserpumpe & Rollen', ru: 'Комплект ремня ГРМ, помпа и ролики' }, cost: '€600–€900' },
                { when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' }, action: { en: 'Short oil interval protects turbo & DPF health', de: 'Jährlicher Ölwechsel schützt Turbo & DPF', ru: 'Ежегодная замена масла бережёт турбину' }, cost: '€150–€220' }
              ],
              critical: [
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'EGR cooler / valve replacement (EA189)', de: 'AGR-Kühler / Ventil ersetzen (EA189)', ru: 'Замена охладителя / клапана EGR' }, cost: '€550–€950', risk: { en: 'Limp mode or coolant leak', de: 'Notlauf oder Kühlmittelverlust', ru: 'Аварийный режим или течь' }, damage: '€1,400–€2,200' },
                { when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' }, action: { en: 'Continental piezo injector check / replacement', de: 'Injektor-Prüfung / Austausch', ru: 'Проверка / замена форсунок' }, cost: '€450–€1,200', risk: { en: 'Knocking idle or rough running', de: 'Nageln oder unrunder Lauf', ru: 'Стук или неровная работа' }, damage: '€1,800–€2,800' }
              ]
            }
          },
          depreciationResale: { score: 6.8, badges: { en: ['Frugal Budget Hero', 'Steady Resale'], de: ['Sparfuchs-Kombi', 'Solider Wiederverkauf'], ru: ['Бюджетный хит', 'Стабильный спрос'] } }
        }
      },
      {
        id: '2.0-tdi-140',
        engineRef: 'vag-2.0-tdi-ea189-140',
        isDefault: true,
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-dsg-wet',
            estUsedPrice: '€8,200',
            specOverrides: { sprint0100: '9.8 s', topSpeed: '208 km/h', realWorldFuel: '5.5–6.3 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.3, badges: { en: ['9.8 s 0–100 km/h'], de: ['9,8 s 0–100 km/h'], ru: ['9,8 с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km'], de: ['5,5–6,3 L/100km'], ru: ['5,5–6,3 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-tdi',
        dossierGroup: 'b7-chassis',
        fuelType: 'diesel',
        hp: 140,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B7 2.0 TDI (140)',
        fullName: '2010–2014 VW Passat B7 Variant 2.0 TDI (140)',
        engineBadge: '2.0L TDI • 140 HP',
        engineSubLabel: {
          en: 'EA189 CFFB (11/2010–10/2014) • FWD',
          de: 'EA189 CFFB (11/2010–10/2014) • FWD',
          ru: 'EA189 CFFB (11/2010–10/2014) • FWD'
        },
        originalMsrp: { en: '€31,175 New', de: '31.175 € Neu', ru: '€31 175 новый' },
        estUsedPrice: '€7,600',
        perkLabel: { en: 'B7 Sweet Spot • Proven CFFB & 1,230 km Range', de: 'B7-Preis-Tipp • Robuster CFFB & 1.230 km', ru: 'Оптимум B7 • Надёжный CFFB и ~1 230 км' },
        remarkablePositives: {
          en: [
            'Proven EA189 CFFB easily surpasses 250–300k km',
            'Real 5.3–6.1 L/100km (~1,230 km per 70 L tank)',
            '603 L / 1,731 L Variant boot & 1,800 kg towing',
            'Physical Climatronic dials & ~67 dB acoustic glass',
            'Massive German parts supply keeps repairs cheap'
          ],
          de: [
            'Bewährter EA189 CFFB schafft locker 250–300 Tkm',
            'Echte 5,3–6,1 L/100km (~1.230 km Reichweite)',
            '603–1.731 L Kofferraum & 1.800 kg Anhängelast',
            'Echte Drehregler & ~67-dB-Akustikverglasung',
            'Riesige Teileversorgung hält Reparaturen günstig'
          ],
          ru: [
            'Проверенный EA189 CFFB легко ходит 250–300 тыс. км',
            'Реальные 5,3–6,1 л/100 км (~1 230 км на баке)',
            'Багажник 603–1 731 л и прицеп 1 800 кг',
            'Физические крутилки и акустическое стекло (~67 дБ)',
            'Огромный выбор дешёвых запчастей по Европе'
          ]
        },
        notableNegatives: {
          en: [
            'Euro 5 diesel faces some urban driving bans',
            'EGR cooler and DPF clog on short urban hops',
            'Known B7 door, tailgate, and arch rust points',
            'High-mileage ex-fleet cars need DMF & belt proof',
            'Modest 10.0 s sprint feels calm rather than fast'
          ],
          de: [
            'Euro-5-Diesel unterliegt teils Fahrverboten',
            'AGR-Kühler & DPF verrußen bei Kurzstrecken',
            'Bekannte B7-Roststellen an Türen, Klappe & Radläufen',
            'Ex-Flottenwagen brauchen ZMS- & Riemen-Beleg',
            '10,0 s Sprint wirkt eher souverän als sportlich'
          ],
          ru: [
            'Стандарт Euro 5 ограничивает въезд в ряд зон ЕС',
            'EGR и DPF не любят короткие городские поездки',
            'Возрастная коррозия дверей, арок и багажника',
            'Корпоративные машины требуют проверки ГРМ и маховика',
            'Разгон 10,0 с скорее спокойный, чем азартный'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 TDI 140 (EA189 Belt)', de: '2.0L Reihenvierzylinder TDI 140 (Riemen)', ru: '2.0L R4 TDI 140 (Ремень)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,800 kg',
          sprint0100: '10.0 s',
          topSpeed: '210 km/h',
          realWorldFuel: '5.3–6.1 L/100km',
          tankRange: '70 L (~1,230 km)',
          euroNorm: 'Euro 5 (Diesel)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust MQ350 6-MT', 'Optional Wet DQ250'], de: ['Solide MQ350 6-Gang', 'Opt. Nass-DQ250'], ru: ['Крепкая МКПП MQ350', 'Опц. мокрая DQ250'] } },
          buildQualityRust: { score: 6.4, badges: { en: ['Solid PQ47 Cabin', 'Check Door & Hatch Rust'], de: ['Solider Innenraum', 'Türen & Klappe prüfen'], ru: ['Крепкий салон', 'Проверить кромки кузова'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Mature Electrics', 'Watch EPB Motors'], de: ['Ausgereifte Elektrik', 'EPB-Motoren prüfen'], ru: ['Зрелая электрика', 'Осмотр моторов EPB'] } },
          rideNoiseComfort: { score: 8.0, badges: { en: ['~67 dB Highway', 'Acoustic Glass Std'], de: ['~67 dB Autobahn', 'Akustikscheibe Serie'], ru: ['~67 дБ трасса', 'Акустическое стекло'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Highline Spec Ideal', 'Physical Dials'], de: ['Highline ideal', 'Echte Drehregler'], ru: ['Идеал в Highline', 'Физические кнопки'] } },
          visibilityManeuverability: { score: 6.8, badges: { en: ['4.77m Length', '11.4m Turning'], de: ['4,77 m Länge', '11,4 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,4 м'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5-Star NCAP 2010', '6 Airbags + ESP'], de: ['5 Sterne NCAP 2010', '6 Airbags + ESP'], ru: ['5 звёзд NCAP 2010', '6 подушек + ESP'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Adult Rear Room', 'Wide Rear Doors'], de: ['Großer Fond', 'Weite Fondtüren'], ru: ['Просторный ряд', 'Широкие двери'] } },
          interiorBootSpace: { score: 9.3, badges: { en: ['603 / 1,731 L Boot', 'Remote Fold Levers'], de: ['603 / 1.731 L', 'Fernentriegelung'], ru: ['603 / 1 731 л', 'Складывание из багажника'] } },
          payloadTowing: { score: 8.9, badges: { en: ['585 kg Payload', '1,800 kg Braked'], de: ['585 kg Zuladung', '1.800 kg Anhängelast'], ru: ['585 кг нагрузка', 'Прицеп 1 800 кг'] } },
          accelerationOvertaking: { score: 6.3, badges: { en: ['10.0 s 0–100 km/h', '210 km/h Top Speed'], de: ['10,0 s 0–100 km/h', '210 km/h Spitze'], ru: ['10,0 с до 100 км/ч', 'Макс. 210 км/ч'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Planted Highway', 'Composed Balance'], de: ['Ruhig auf Autobahn', 'Souveräne Balance'], ru: ['Уверен на трассе', 'Собранный баланс'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~36.0 m 100–0', '4-Wheel Discs'], de: ['~36,0 m 100–0', '4× Scheibenbremse'], ru: ['~36,0 м 100–0', '4 дисковых тормоза'] } },
          efficiencyFuel: { score: 7.9, badges: { en: ['5.3–6.1 L/100km', '70 L Tank'], de: ['5,3–6,1 L/100km', '70 L Tank'], ru: ['5,3–6,1 л/100 км', 'Бак 70 л'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 5 Diesel', 'Standard 2.0L Tax'], de: ['Euro 5 Diesel', 'Normale 2.0-Steuer'], ru: ['Euro 5 дизель', 'Стандартный налог'] } },
          maintenanceRepairCosts: {
            score: 8.0,
            badges: { en: ['210k Timing Belt', 'Cheap Fleet Parts'], de: ['210 Tkm Riemen', 'Günstige Teile'], ru: ['Ремень 210 тыс.', 'Дешёвые запчасти'] },
            repairGuide: {
              routine: [
                { when: { en: '170,000–210,000 km', de: '170.000–210.000 km', ru: '170–210 тыс. км' }, action: { en: 'Full timing belt kit, water pump & auxiliary belt', de: 'Zahnriemen-Satz inkl. Wasserpumpe & Riemen', ru: 'Комплект ремня ГРМ, помпа и приводной ремень' }, cost: '€650–€950' },
                { when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' }, action: { en: 'Annual oil service (max 15k km) & fuel filter check', de: 'Jährlicher Ölwechsel & Dieselfilter prüfen', ru: 'Ежегодное ТО и замена топливного фильтра' }, cost: '€160–€240' }
              ],
              critical: [
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Dual-mass flywheel & EGR cooler/valve service', de: 'Zweimassenschwungrad & AGR-Kühler/-Ventil', ru: 'Двухмассовый маховик и EGR' }, cost: '€950–€1,550', risk: { en: 'Gearbox stress or limp mode', de: 'Getriebeschaden oder Notlauf', ru: 'Износ КПП или аварийный режим' }, damage: '€2,000–€3,000' },
                { when: { en: '190,000–235,000 km', de: '190.000–235.000 km', ru: '190–235 тыс. км' }, action: { en: 'DPF cleaning & CP4 fuel-pump inspection', de: 'DPF-Reinigung & CP4-Hochdruckpumpe prüfen', ru: 'Промывка DPF и осмотр ТНВД CP4' }, cost: '€600–€1,400', risk: { en: 'Fuel swarf ruins injectors', de: 'Späne zerstören Injektoren', ru: 'Стружка убивает форсунки' }, damage: '€2,500–€4,500' }
              ]
            }
          },
          depreciationResale: { score: 6.8, badges: { en: ['High DE Demand', 'Flat Depreciation'], de: ['Starke Nachfrage', 'Sehr wertstabil'], ru: ['Высокий спрос', 'Медленно дешевеет'] } }
        }
      },
      {
        id: '2.0-tdi-170',
        engineRef: 'vag-2.0-tdi-ea189-170',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-dsg-wet',
            estUsedPrice: '€8,500',
            specOverrides: { sprint0100: '8.8 s', topSpeed: '220 km/h', realWorldFuel: '5.7–6.5 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.1, badges: { en: ['8.8 s 0–100 km/h'], de: ['8,8 s 0–100 km/h'], ru: ['8,8 с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.5, badges: { en: ['5.7–6.5 L/100km'], de: ['5,7–6,5 L/100km'], ru: ['5,7–6,5 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-tdi',
        dossierGroup: 'b7-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 170,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B7 2.0 TDI (170)',
        fullName: '2010–2012 VW Passat B7 Variant 2.0 TDI (170)',
        engineBadge: '2.0L TDI • 170 HP',
        engineSubLabel: {
          en: 'EA189 CFGB (11/2010–11/2012) • FWD',
          de: 'EA189 CFGB (11/2010–11/2012) • FWD',
          ru: 'EA189 CFGB (11/2010–11/2012) • FWD'
        },
        originalMsrp: { en: '€33,450 New', de: '33.450 € Neu', ru: '€33 450 новый' },
        estUsedPrice: '€7,900',
        perkLabel: { en: 'Strong 350 Nm Highway Pull • 2.0 TDI', de: 'Kräftige 350 Nm • Souveräner Reisediesel', ru: 'Мощные 350 Н·м • Отличный трассовый дизель' },
        remarkablePositives: {
          en: [
            'Punchy 350 Nm torque for effortless overtaking',
            'Real 5.5–6.3 L/100km (~1,185 km tank range)',
            'Long-life 210,000 km timing belt interval',
            'Full 603 L / 1,731 L Variant boot & 1,800 kg tow',
            'Often paired with generous Highline options'
          ],
          de: [
            'Kräftige 350 Nm für souveräne Überholvorgänge',
            'Echte 5,5–6,3 L/100km (~1.185 km Reichweite)',
            'Langer 210.000-km-Zahnriemenintervall',
            '603–1.731 L Kofferraum & 1.800 kg Anhängelast',
            'Oft reichhaltig als Highline ausgestattet'
          ],
          ru: [
            'Тяговитые 350 Н·м для лёгких обгонов',
            'Реальные 5,5–6,3 л/100 км (~1 185 км на баке)',
            'Ремень ГРМ рассчитан на 210 000 км',
            'Багажник 603–1 731 л и прицеп 1 800 кг',
            'Часто встречается в богатой линии Highline'
          ]
        },
        notableNegatives: {
          en: [
            'Euro 5 diesel faces some urban driving bans',
            'Early 2010–2012 cars are now over 14 years old',
            'EGR cooler and DPF clog on short trips',
            'Known B7 door, tailgate, and arch rust points',
            'Later 177 HP CFGC offers slight refinement gains'
          ],
          de: [
            'Euro-5-Diesel unterliegt teils Fahrverboten',
            'Frühe 2010–2012er sind inzwischen über 14 Jahre alt',
            'AGR-Kühler & DPF verrußen bei Kurzstrecken',
            'Bekannte B7-Roststellen an Türen, Klappe & Radläufen',
            'Späterer 177-PS-CFGC läuft minimal ruhiger'
          ],
          ru: [
            'Стандарт Euro 5 ограничивает въезд в ряд зон ЕС',
            'Ранние 2010–2012 гг. уже старше 14 лет',
            'EGR и DPF не любят короткие поездки',
            'Возрастная коррозия дверей, арок и багажника',
            'Поздний CFGC 177 л.с. чуть свежее и мягче'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 TDI 170 (EA189 Belt)', de: '2.0L Reihenvierzylinder TDI 170 (Riemen)', ru: '2.0L R4 TDI 170 (Ремень)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,800 kg',
          sprint0100: '8.8 s',
          topSpeed: '220 km/h',
          realWorldFuel: '5.5–6.3 L/100km',
          tankRange: '70 L (~1,185 km)',
          euroNorm: 'Euro 5 (Diesel)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust MQ350 6-MT', 'Optional Wet DQ250'], de: ['Solide MQ350 6-Gang', 'Opt. Nass-DQ250'], ru: ['Крепкая МКПП MQ350', 'Опц. мокрая DQ250'] } },
          buildQualityRust: { score: 6.4, badges: { en: ['Solid PQ47 Cabin', 'Check Door & Hatch Rust'], de: ['Solider Innenraum', 'Türen & Klappe prüfen'], ru: ['Крепкий салон', 'Проверить кромки кузова'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Mature Electrics', 'Watch EPB Motors'], de: ['Ausgereifte Elektrik', 'EPB-Motoren prüfen'], ru: ['Зрелая электрика', 'Осмотр моторов EPB'] } },
          rideNoiseComfort: { score: 8.0, badges: { en: ['~67 dB Highway', 'Acoustic Glass Std'], de: ['~67 dB Autobahn', 'Akustikscheibe Serie'], ru: ['~67 дБ трасса', 'Акустическое стекло'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Highline Spec Common', 'Physical Dials'], de: ['Oft Highline', 'Echte Drehregler'], ru: ['Часто Highline', 'Физические кнопки'] } },
          visibilityManeuverability: { score: 6.8, badges: { en: ['4.77m Length', '11.4m Turning'], de: ['4,77 m Länge', '11,4 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,4 м'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5-Star NCAP 2010', '6 Airbags + ESP'], de: ['5 Sterne NCAP 2010', '6 Airbags + ESP'], ru: ['5 звёзд NCAP 2010', '6 подушек + ESP'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Adult Rear Room', 'Wide Rear Doors'], de: ['Großer Fond', 'Weite Fondtüren'], ru: ['Просторный ряд', 'Широкие двери'] } },
          interiorBootSpace: { score: 9.3, badges: { en: ['603 / 1,731 L Boot', 'Remote Fold Levers'], de: ['603 / 1.731 L', 'Fernentriegelung'], ru: ['603 / 1 731 л', 'Складывание из багажника'] } },
          payloadTowing: { score: 8.9, badges: { en: ['585 kg Payload', '1,800 kg Braked'], de: ['585 kg Zuladung', '1.800 kg Anhängelast'], ru: ['585 кг нагрузка', 'Прицеп 1 800 кг'] } },
          accelerationOvertaking: { score: 7.1, badges: { en: ['8.8 s 0–100 km/h', '220 km/h Top Speed'], de: ['8,8 s 0–100 km/h', '220 km/h Spitze'], ru: ['8,8 с до 100 км/ч', 'Макс. 220 км/ч'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Planted Highway', 'Calm Chassis'], de: ['Ruhig auf Autobahn', 'Souveränes Fahrwerk'], ru: ['Уверен на трассе', 'Собранное шасси'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~35.6 m 100–0', 'Upgraded 312 mm'], de: ['~35,6 m 100–0', '312-mm-Bremse'], ru: ['~35,6 м 100–0', 'Тормоза 312 мм'] } },
          efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km', '70 L Tank'], de: ['5,5–6,3 L/100km', '70 L Tank'], ru: ['5,5–6,3 л/100 км', 'Бак 70 л'] } },
          taxInsuranceNorm: { score: 6.7, badges: { en: ['Euro 5 Diesel', 'Standard 2.0L Tax'], de: ['Euro 5 Diesel', 'Normale 2.0-Steuer'], ru: ['Euro 5 дизель', 'Стандартный налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['210k Timing Belt', 'Cheap Fleet Parts'], de: ['210 Tkm Riemen', 'Günstige Teile'], ru: ['Ремень 210 тыс.', 'Дешёвые запчасти'] },
            repairGuide: {
              routine: [
                { when: { en: '170,000–210,000 km', de: '170.000–210.000 km', ru: '170–210 тыс. км' }, action: { en: 'Full timing belt kit, water pump & auxiliary belt', de: 'Zahnriemen-Satz inkl. Wasserpumpe & Riemen', ru: 'Комплект ремня ГРМ, помпа и приводной ремень' }, cost: '€650–€950' },
                { when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' }, action: { en: 'Annual oil service & fuel filter replacement', de: 'Jährlicher Ölwechsel & Dieselfilter', ru: 'Ежегодное ТО и топливный фильтр' }, cost: '€160–€240' }
              ],
              critical: [
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Dual-mass flywheel & EGR cooler/valve service', de: 'Zweimassenschwungrad & AGR-Kühler/-Ventil', ru: 'Двухмассовый маховик и EGR' }, cost: '€950–€1,550', risk: { en: 'Gearbox stress or limp mode', de: 'Getriebeschaden oder Notlauf', ru: 'Износ КПП или аварийный режим' }, damage: '€2,000–€3,000' },
                { when: { en: '190,000–235,000 km', de: '190.000–235.000 km', ru: '190–235 тыс. км' }, action: { en: 'DPF cleaning & CP4 fuel-pump check', de: 'DPF-Reinigung & CP4-Prüfung', ru: 'Промывка DPF и осмотр ТНВД CP4' }, cost: '€600–€1,400', risk: { en: 'Fuel swarf ruins injectors', de: 'Späne zerstören Injektoren', ru: 'Стружка убивает форсунки' }, damage: '€2,500–€4,500' }
              ]
            }
          },
          depreciationResale: { score: 6.8, badges: { en: ['Strong DE Demand', 'Good Resale Value'], de: ['Starke Nachfrage', 'Wertstabiler Kombi'], ru: ['Высокий спрос', 'Хорошая ликвидность'] } }
        }
      },
      {
        id: '2.0-tdi-177',
        engineRef: 'vag-2.0-tdi-ea189-177',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '6-dsg-wet',
            estUsedPrice: '€9,300',
            specOverrides: { sprint0100: '8.6 s', topSpeed: '224 km/h', realWorldFuel: '5.7–6.5 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.3, badges: { en: ['8.6 s 0–100 km/h'], de: ['8,6 s 0–100 km/h'], ru: ['8,6 с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.5, badges: { en: ['5.7–6.5 L/100km'], de: ['5,7–6,5 L/100km'], ru: ['5,7–6,5 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-tdi',
        dossierGroup: 'b7-chassis',
        isDefault: false,
        fuelType: 'diesel',
        hp: 177,
        drivetrain: 'FWD',
        shortTitle: 'PASSAT B7 2.0 TDI (177)',
        fullName: '2012–2014 VW Passat B7 Variant 2.0 TDI (177)',
        engineBadge: '2.0L TDI • 177 HP',
        engineSubLabel: {
          en: 'EA189 CFGC (12/2012–10/2014) • FWD',
          de: 'EA189 CFGC (12/2012–10/2014) • FWD',
          ru: 'EA189 CFGC (12/2012–10/2014) • FWD'
        },
        originalMsrp: { en: '€34,150 New', de: '34.150 € Neu', ru: '€34 150 новый' },
        estUsedPrice: '€8,700',
        perkLabel: { en: 'Peak Late-B7 Diesel • 380 Nm CFGC', de: 'Stärkster B7-Diesel • 380 Nm CFGC', ru: 'Топ-дизель B7 • 380 Н·м CFGC' },
        remarkablePositives: {
          en: [
            'Effortless 380 Nm torque — peak B7 diesel power',
            'Mature 2013–2014 CFGC builds avoid early bugs',
            'Real 5.5–6.3 L/100km (~1,185 km per 70 L tank)',
            'Full 603 L / 1,731 L boot & 1,800 kg towing',
            'High resale value on clean Highline cars'
          ],
          de: [
            'Souveräne 380 Nm — stärkster B7-Diesel',
            'Reife 2013–2014er CFGC ohne frühe Kinderkrankheiten',
            'Echte 5,5–6,3 L/100km (~1.185 km Reichweite)',
            '603–1.731 L Kofferraum & 1.800 kg Anhängelast',
            'Sehr hoher Werterhalt bei gepflegten Highline'
          ],
          ru: [
            'Могучие 380 Н·м — лучший дизель Passat B7',
            'Зрелые CFGC 2013–2014 без ранних болячек',
            'Реальные 5,5–6,3 л/100 км (~1 185 км на баке)',
            'Багажник 603–1 731 л и прицеп 1 800 кг',
            'Отличная ликвидность в версии Highline'
          ]
        },
        notableNegatives: {
          en: [
            'Euro 5 diesel faces some urban driving bans',
            'EGR cooler and DPF clog on short urban trips',
            'Known B7 door, tailgate, and arch rust points',
            'Clean low-km Highline cars carry B8-level asks',
            'Optional wet DQ250 needs stamped 60k oil care'
          ],
          de: [
            'Euro-5-Diesel unterliegt teils Fahrverboten',
            'AGR-Kühler & DPF verrußen bei Kurzstrecken',
            'Bekannte B7-Roststellen an Türen, Klappe & Radläufen',
            'Gepflegte Highline liegen teils nah am B8-Preis',
            'Optionales DQ250 braucht belegte 60-Tkm-Ölwechsel'
          ],
          ru: [
            'Стандарт Euro 5 ограничивает въезд в ряд зон ЕС',
            'EGR и DPF не любят короткие городские поездки',
            'Возрастная коррозия дверей, арок и багажника',
            'Живые Highline по цене приближаются к B8',
            'Опциональный DQ250 требует масла раз в 60 тыс. км'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 TDI 177 (EA189 Belt)', de: '2.0L Reihenvierzylinder TDI 177 (Riemen)', ru: '2.0L R4 TDI 177 (Ремень)' },
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,800 kg',
          sprint0100: '8.6 s',
          topSpeed: '224 km/h',
          realWorldFuel: '5.5–6.3 L/100km',
          tankRange: '70 L (~1,185 km)',
          euroNorm: 'Euro 5 (Diesel)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust MQ350 6-MT', 'Optional Wet DQ250'], de: ['Solide MQ350 6-Gang', 'Opt. Nass-DQ250'], ru: ['Крепкая МКПП MQ350', 'Опц. мокрая DQ250'] } },
          buildQualityRust: { score: 6.4, badges: { en: ['Solid PQ47 Cabin', 'Check Door & Hatch Rust'], de: ['Solider Innenraum', 'Türen & Klappe prüfen'], ru: ['Крепкий салон', 'Проверить кромки кузова'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Mature Late Electrics', 'Watch EPB Motors'], de: ['Reife späte Elektrik', 'EPB-Motoren prüfen'], ru: ['Зрелая электрика', 'Осмотр моторов EPB'] } },
          rideNoiseComfort: { score: 8.1, badges: { en: ['~67 dB Highway', 'Acoustic Glass Std'], de: ['~67 dB Autobahn', 'Akustikscheibe Serie'], ru: ['~67 дБ трасса', 'Акустическое стекло'] } },
          interiorQualityFeatures: { score: 7.7, badges: { en: ['Late Highline Spec', 'Physical Dials'], de: ['Später Highline', 'Echte Drehregler'], ru: ['Поздний Highline', 'Физические кнопки'] } },
          visibilityManeuverability: { score: 6.8, badges: { en: ['4.77m Length', '11.4m Turning'], de: ['4,77 m Länge', '11,4 m Wendekreis'], ru: ['Длина 4,77 м', 'Разворот 11,4 м'] } },
          safetyProtection: { score: 7.3, badges: { en: ['5-Star NCAP 2010', '6 Airbags + ESP'], de: ['5 Sterne NCAP 2010', '6 Airbags + ESP'], ru: ['5 звёзд NCAP 2010', '6 подушек + ESP'] } },
          passengerSpaceErgonomics: { score: 8.2, badges: { en: ['Adult Rear Room', 'Wide Rear Doors'], de: ['Großer Fond', 'Weite Fondtüren'], ru: ['Просторный ряд', 'Широкие двери'] } },
          interiorBootSpace: { score: 9.3, badges: { en: ['603 / 1,731 L Boot', 'Remote Fold Levers'], de: ['603 / 1.731 L', 'Fernentriegelung'], ru: ['603 / 1 731 л', 'Складывание из багажника'] } },
          payloadTowing: { score: 8.9, badges: { en: ['585 kg Payload', '1,800 kg Braked'], de: ['585 kg Zuladung', '1.800 kg Anhängelast'], ru: ['585 кг нагрузка', 'Прицеп 1 800 кг'] } },
          accelerationOvertaking: { score: 7.3, badges: { en: ['8.6 s 0–100 km/h', '224 km/h Top Speed'], de: ['8,6 s 0–100 km/h', '224 km/h Spitze'], ru: ['8,6 с до 100 км/ч', 'Макс. 224 км/ч'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Planted Highway', 'Composed Balance'], de: ['Ruhig auf Autobahn', 'Souveräne Balance'], ru: ['Уверен на трассе', 'Собранный баланс'] } },
          brakingPerformance: { score: 7.7, badges: { en: ['~35.6 m 100–0', 'Upgraded 312 mm'], de: ['~35,6 m 100–0', '312-mm-Bremse'], ru: ['~35,6 м 100–0', 'Тормоза 312 мм'] } },
          efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km', '70 L Tank'], de: ['5,5–6,3 L/100km', '70 L Tank'], ru: ['5,5–6,3 л/100 км', 'Бак 70 л'] } },
          taxInsuranceNorm: { score: 6.7, badges: { en: ['Euro 5 Diesel', 'Standard 2.0L Tax'], de: ['Euro 5 Diesel', 'Normale 2.0-Steuer'], ru: ['Euro 5 дизель', 'Стандартный налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['210k Timing Belt', 'Mature CFGC Spec'], de: ['210 Tkm Riemen', 'Reifer CFGC'], ru: ['Ремень 210 тыс.', 'Зрелый CFGC'] },
            repairGuide: {
              routine: [
                { when: { en: '170,000–210,000 km', de: '170.000–210.000 km', ru: '170–210 тыс. км' }, action: { en: 'Full timing belt kit, water pump & auxiliary belt', de: 'Zahnriemen-Satz inkl. Wasserpumpe & Riemen', ru: 'Комплект ремня ГРМ, помпа и приводной ремень' }, cost: '€650–€950' },
                { when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' }, action: { en: 'Annual oil service & fuel filter replacement', de: 'Jährlicher Ölwechsel & Dieselfilter', ru: 'Ежегодное ТО и топливный фильтр' }, cost: '€160–€240' }
              ],
              critical: [
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Dual-mass flywheel & EGR cooler/valve service', de: 'Zweimassenschwungrad & AGR-Kühler/-Ventil', ru: 'Двухмассовый маховик и EGR' }, cost: '€950–€1,550', risk: { en: 'Gearbox stress or limp mode', de: 'Getriebeschaden oder Notlauf', ru: 'Износ КПП или аварийный режим' }, damage: '€2,000–€3,000' },
                { when: { en: '190,000–235,000 km', de: '190.000–235.000 km', ru: '190–235 тыс. км' }, action: { en: 'DPF cleaning & CP4 fuel-pump inspection', de: 'DPF-Reinigung & CP4-Prüfung', ru: 'Промывка DPF и осмотр ТНВД CP4' }, cost: '€600–€1,400', risk: { en: 'Fuel swarf ruins injectors', de: 'Späne zerstören Injektoren', ru: 'Стружка убивает форсунки' }, damage: '€2,500–€4,500' }
              ]
            }
          },
          depreciationResale: { score: 6.8, badges: { en: ['Top Late B7 Demand', 'Strong Resale'], de: ['Sehr gefragt', 'Hoher Werterhalt'], ru: ['Высокий спрос', 'Хороший остаток'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Deep Black Perleffekt', code: 'LC9X', hex: '#141517', glow: 'rgba(42, 46, 52, 0.24)', isDefault: true },
    { name: 'Reflexsilber Metallic', code: 'LA7W', hex: '#B9BEC2', glow: 'rgba(185, 190, 194, 0.18)' },
    { name: 'Islandgrau Perleffekt', code: 'LK7X', hex: '#505559', glow: 'rgba(80, 85, 89, 0.22)' },
    { name: 'Candy-Weiß', code: 'LB9A', hex: '#EFEFED', glow: 'rgba(239, 239, 237, 0.16)' },
    { name: 'Night Blue Metallic', code: 'LH5X', hex: '#233852', glow: 'rgba(35, 56, 82, 0.24)' },
    { name: 'Mocca-Anthrazit Perleffekt', code: 'LC8Z', hex: '#3B3531', glow: 'rgba(59, 53, 49, 0.24)' },
    { name: 'Kaschmirbraun Metallic', code: 'LH8Z', hex: '#635346', glow: 'rgba(99, 83, 70, 0.22)' },
    { name: 'Tornadorot', code: 'LY3D', hex: '#A52023', glow: 'rgba(165, 32, 35, 0.24)' },
    { name: 'Urano Grau', code: 'LI7F', hex: '#4B5054', glow: 'rgba(75, 80, 84, 0.20)' }
  ],
  engineDates: {
    '1.4-tsi-122': '11/2010–10/2014',
    '1.4-tsi-160': '11/2012–10/2014',
    '1.8-tsi-160': '11/2010–10/2014',
    '2.0-tsi-211': '11/2010–10/2014',
    '3.6-v6-fsi-300': '01/2011–10/2014',
    '1.6-tdi-105': '11/2010–10/2014',
    '2.0-tdi-140': '11/2010–10/2014',
    '2.0-tdi-170': '11/2010–11/2012',
    '2.0-tdi-177': '12/2012–10/2014'
  },
  inDepth: {
    defaultEngineId: '2.0-tdi-140',
    defaultGroupKey: 'diesel-tdi',
    verdict: {
      en: 'The **VW Passat B7 Variant** is one of Europe’s most sensible used family estates: **603–1,731 L of luggage space**, an acoustic windshield as standard, classic physical Climatronic dials, and **proven EA189 2.0 TDI efficiency** at a sharp discount to the newer B8.\n\nSkip unverified early **EA111 Twincharger** and **EA888 Gen2 1.8 TSI** engines unless chain and piston-ring rebuilds are documented. Instead, focus on a **2013–2014 Highline 2.0 TDI (140 or 177 PS)** for effortless 1,200 km range — or hunt down the charismatic **3.6 V6 FSI 4MOTION**, a 300 HP sleeper estate with collector appeal. Always inspect **door edges, tailgate seams, and rear arches for rust** before buying.',
      de: 'Der **VW Passat B7 Variant** gehört zu den vernünftigsten gebrauchten Familien-Kombis überhaupt: **603–1.731 L Kofferraum**, serienmäßige Akustik-Frontscheibe, echte Climatronic-Drehregler und die **bewährten EA189 2.0 TDI** zu deutlich günstigeren Preisen als der jüngere B8.\n\nMeide ungeprüfte **EA111-Twincharger** und **EA888-Gen2-1.8-TSI**, sofern keine Belege für Steuerkette und Kolbenringe vorliegen. Die beste Wahl bleibt ein **2013–2014er Highline 2.0 TDI (140 oder 177 PS)** für rund 1.200 km Reichweite — oder der seltene **3.6 V6 FSI 4MOTION**, ein unauffälliger 300-PS-Sleeper mit Sammler-Potenzial. Prüfe vor dem Kauf immer **Türkanten, Heckklappe und hintere Radläufe auf Rost**.',
      ru: '**VW Passat B7 Variant** — один из самых рациональных подержанных универсалов Европы: **багажник 603–1 731 л**, штатное акустическое лобовое стекло, классические физические крутилки Climatronic и **проверенные дизели EA189 2.0 TDI** заметно дешевле более нового B8.\n\nИзбегайте непроверенных **EA111 Twincharger** и **EA888 Gen2 1.8 TSI** без документов о ремонте цепи и поршневой. Лучший выбор — **Highline 2.0 TDI (140 или 177 л.с.) 2013–2014 гг.** с запасом хода около 1 200 км — либо харизматичный **3.6 V6 FSI 4MOTION**, настоящий 300-сильный слипер. Перед покупкой обязательно осмотрите **низы дверей, крышку багажника и задние арки на коррозию**.'
    },
    engineCosts: {
      '1.4-tsi-122': { group: 'petrol-tsi', avgFuelL100: 7.0, fuelPrice: 1.72, tax: 108, ins: 510, service: 300 },
      '1.4-tsi-160': { group: 'petrol-tsi', avgFuelL100: 7.7, fuelPrice: 1.72, tax: 118, ins: 560, service: 360 },
      '1.8-tsi-160': { group: 'petrol-tsi', avgFuelL100: 8.1, fuelPrice: 1.72, tax: 174, ins: 610, service: 380 },
      '2.0-tsi-211': { group: 'petrol-tsi', avgFuelL100: 9.0, fuelPrice: 1.72, tax: 224, ins: 730, service: 430 },
      '3.6-v6-fsi-300': { group: 'vr6-4motion', avgFuelL100: 11.4, fuelPrice: 1.82, tax: 388, ins: 980, service: 590 },
      '1.6-tdi-105': { group: 'diesel-tdi', avgFuelL100: 5.0, fuelPrice: 1.62, tax: 184, ins: 540, service: 320 },
      '2.0-tdi-140': { group: 'diesel-tdi', avgFuelL100: 5.7, fuelPrice: 1.62, tax: 254, ins: 620, service: 350 },
      '2.0-tdi-170': { group: 'diesel-tdi', avgFuelL100: 5.9, fuelPrice: 1.62, tax: 268, ins: 660, service: 370 },
      '2.0-tdi-177': { group: 'diesel-tdi', avgFuelL100: 5.9, fuelPrice: 1.62, tax: 268, ins: 680, service: 380 }
    },
    groups: {
      'petrol-tsi': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Mid-Pack', note: 'Solid suspension basics; watch wishbone bushes, springs, and door rust.' },
            { source: 'ADAC Pannenstatistik', value: 'Chain Caution', note: 'Early EA111 & EA888 Gen2 petrol engines require documented chain updates.' },
            { source: 'Owner Survey', value: '86.5% Satisfaction', note: 'Praised for quiet acoustic cabin and classic physical controls.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Mittelfeld', note: 'Solide Basis; Querlenkerlager, Federn & Türkanten auf Rost prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Ketten-Vorsicht', note: 'Frühe EA111 & EA888 Gen2 verlangen belegte Ketten-/Spanner-Updates.' },
            { source: 'Käufer-Feedback', value: '86,5 % Zufriedenheit', note: 'Gelobt für ruhige Akustikscheibe und intuitive Drehregler.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Середина', note: 'Крепкая база; проверяйте сайлентблоки, пружины и коррозию дверей.' },
            { source: 'ADAC Pannenstatistik', value: 'Осторожно с цепью', note: 'Ранние EA111 и EA888 Gen2 требуют заменённой цепи и натяжителя.' },
            { source: 'Опрос владельцев', value: '86,5% довольны', note: 'Хвалят за тихое остекление и физические органы управления.' }
          ]
        },
        extendedChecks: {
          en: [
            'Start the petrol engine dead cold and listen 3 seconds for metallic timing-chain rattle.',
            'On 1.8 / 2.0 TSI, inspect the tailpipe for greasy black soot indicating oil-ring consumption.',
            'Test optional dry DQ200 DSG slow uphill creep for shudder or clunks.'
          ],
          de: [
            'Benziner absolut kalt starten und 3 Sekunden auf metallisches Kettenrasseln hören.',
            'Bei 1.8 / 2.0 TSI Auspuffendrohr innen auf öligen Ruß (Ölverbrauch) prüfen.',
            'Optionales trockenes DQ200-DSG langsam bergauf auf Rupfen testen.'
          ],
          ru: [
            'Запустите холодный мотор и послушайте 3 секунды, нет ли треска цепи ГРМ.',
            'На 1.8 / 2.0 TSI проверьте выхлопную трубу на жирный нагар (масложор).',
            'Проверьте сухой DQ200 в горку на отсутствие рывков и вибраций.'
          ]
        },
        savingsNote: {
          en: 'Avoids DPF/EGR diesel issues under 12,000 km/yr — budget extra for chain/piston verification.',
          de: 'Spart DPF-/AGR-Ärger unter 12.000 km/Jahr — aber Kauf-Check für Kette/Kolben einplanen.',
          ru: 'Избавляет от проблем с DPF/EGR при пробеге до 12 тыс. км/год, но важна проверка цепи.'
        },
        market: {
          supplyDemand: {
            en: 'Smaller supply than TDI; verified rebuilt 1.8 TSI and clean 2.0 TSI hold prices best.',
            de: 'Kleineres Angebot als TDI; belegt überholte 1.8 TSI & saubere 2.0 TSI bleiben stabil.',
            ru: 'Выбор меньше, чем у дизелей; ценятся перебранные 1.8 TSI и стоковые 2.0 TSI.'
          },
          sweetSpot: {
            en: '2013–2014 Highline 1.4 TSI (122) with chain receipt or clean 2.0 TSI (DQ250) (€6.5k–€10.5k).',
            de: '2013–2014 Highline 1.4 TSI (122) mit Ketten-Beleg oder gepflegter 2.0 TSI (€6.500–10.500).',
            ru: '2013–2014 Highline 1.4 TSI (122) с новой цепью или ухоженный 2.0 TSI (€6 500–10 500).'
          },
          outlook3to5yr: {
            en: 'Flat budget depreciation — condition and rust status now matter far more than model year.',
            de: 'Kaum noch Wertverlust — Zustand und Rostfreiheit zählen deutlich mehr als das Baujahr.',
            ru: 'Минимальная потеря цены — состояние и отсутствие ржавчины важнее года выпуска.'
          }
        },
        watchoutExtra: {
          en: [
            'Never buy an undocumented 1.4 TSI 160 Twincharger without a cold compression report.',
            'Inspect rear door lower seams and tailgate license-plate lights for bubbling paint.'
          ],
          de: [
            'Keinen ungeprüften 1.4 TSI 160 Twincharger ohne kalten Kompressionstest kaufen.',
            'Untere Türkanten und Kennzeichenleuchten der Heckklappe auf Blasenbildung prüfen.'
          ],
          ru: [
            'Не берите 1.4 TSI 160 Twincharger без холодного замера компрессии.',
            'Осмотрите низы дверей и зону подсветки номера на пузыри краски.'
          ]
        }
      },
      'vr6-4motion': {
        stats: {
          en: [
            { source: 'Powertrain Core', value: 'BWS VR6 Icon', note: 'Naturally aspirated 3.6L narrow-angle V6 with 300 HP.' },
            { source: 'Towing Rating', value: '2,200 kg Braked', note: 'Strongest pulling rating across the entire Passat B7 range.' },
            { source: 'Market Status', value: 'Rare Sleeper', note: 'Clean unmodified B7 3.6 V6 estates are becoming collectors.' }
          ],
          de: [
            { source: 'Technik-Kern', value: 'BWS VR6-Ikone', note: 'Legendärer 3,6-L-Sauger mit 300 PS ohne Turbolader.' },
            { source: 'Anhängelast', value: '2.200 kg gebremst', note: 'Stärkste Zugmaschine der gesamten Passat-B7-Baureihe.' },
            { source: 'Marktstatus', value: 'Seltener Sleeper', note: 'Unverbastelte B7 3.6 V6 Variant erzielen Sammlerpreise.' }
          ],
          ru: [
            { source: 'Двигатель', value: 'Легенда VR6', note: 'Атмосферный 3,6-литровый мотор BWS на 300 л.с.' },
            { source: 'Буксировка', value: '2 200 кг', note: 'Максимальная тяга среди всех Passat B7.' },
            { source: 'Статус', value: 'Редкий слипер', note: 'Стоковые B7 3.6 V6 Variant переходят в статус классики.' }
          ]
        },
        extendedChecks: {
          en: [
            'Listen dead cold behind the engine bay for rear-mounted VR6 timing-chain rattle.',
            'Verify DQ250 DSG and Haldex Gen4 4MOTION fluid service stamps every 60,000 km.',
            'Inspect 345 mm front brake discs and optional DCC adaptive dampers for oil misting.'
          ],
          de: [
            'Kaltstart genau auf Rasseln der rückseitigen VR6-Steuerkette abhören.',
            '60.000-km-Ölwechsel für DQ250-DSG und Haldex-Gen4 inkl. Siebreinigung prüfen.',
            '345-mm-Bremsen vorn und optionale DCC-Dämpfer auf Ölnebel kontrollieren.'
          ],
          ru: [
            'На холодном пуске внимательно послушайте задние цепи ГРМ VR6 со стороны КПП.',
            'Сверьте замену масла DQ250 и Haldex Gen4 каждые 60 000 км с чисткой сетки.',
            'Осмотрите передние диски 345 мм и опциональные стойки DCC на подтёки.'
          ]
        },
        savingsNote: {
          en: 'Definitely not a fuel saver — buy for authentic 6-cylinder sound, 4MOTION grip, and future value.',
          de: 'Kein Sparmodell — man kauft ihn für echten Sechszylinder-Klang, 4MOTION und Werterhalt.',
          ru: 'Не про экономию — выбор ради звука VR6, полного привода 4MOTION и будущей цены.'
        },
        market: {
          supplyDemand: {
            en: 'Very scarce European supply pushes clean unmodified Highline/Exclusive examples upward.',
            de: 'Sehr knappes Angebot treibt gepflegte, unverbastelte Highline/Exclusive stetig nach oben.',
            ru: 'Очень мало машин на рынке — ухоженные стоковые Highline/Exclusive стабильно дорожают.'
          },
          sweetSpot: {
            en: '2012–2014 unmodified Highline/Exclusive 3.6 V6 with Haldex & chain proof (€14k–€19k).',
            de: '2012–2014 unverbastelter Highline/Exclusive 3.6 V6 mit Haldex-Historie (14–19 T€).',
            ru: '2012–2014 стоковый Highline/Exclusive 3.6 V6 с историей Haldex (€14–19 тыс.).'
          },
          outlook3to5yr: {
            en: 'One of the last naturally aspirated VW VR6 estates — strong long-term appreciation outlook.',
            de: 'Einer der letzten VR6-Saug-Kombis von VW — hervorragende langfristige Wertprognose.',
            ru: 'Один из последних атмосферных VR6 универсалов VW — отличный потенциал роста цены.'
          }
        },
        watchoutExtra: {
          en: [
            'Avoid examples with missing Haldex service records — a dead pump leaves FWD only.',
            'Budget €2,400–€3,800 if rear timing-chain replacement is approaching past 180,000 km.'
          ],
          de: [
            'Ohne Haldex-Nachweis droht eine defekte Pumpe (nur noch Frontantrieb).',
            'Ab 180.000 km sicherheitshalber Budget für die rückseitige Steuerkette einplanen.'
          ],
          ru: [
            'Без обслуживания Haldex высокий риск отказа насоса (останется только передний привод).',
            'После 180 тыс. км закладывайте бюджет на замену задних цепей ГРМ.'
          ]
        }
      },
      'diesel-tdi': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Durable Cruiser', note: 'Handles 250,000+ km fleet duty when serviced on time.' },
            { source: 'ADAC Pannenstatistik', value: 'Strong Diesel Base', note: 'Mature EA189 Common-Rail rarely leaves drivers stranded.' },
            { source: 'Parts Ecosystem', value: 'Benchmark Supply', note: 'Immense German aftermarket keeps wear repairs affordable.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Dauerläufer-Basis', note: 'Verkraftet 250.000+ km Flotteneinsatz bei guter Wartung souverän.' },
            { source: 'ADAC Pannenstatistik', value: 'Solide EA189-Technik', note: 'Ausgereifte Common-Rail-Diesel gelten als sehr zuverlässig.' },
            { source: 'Teileversorgung', value: 'Klassen-Referenz', note: 'Riesige Auswahl im freien Handel hält Reparaturen günstig.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Высокий ресурс', note: 'Спокойно проходит 250 000+ км при своевременном ТО.' },
            { source: 'ADAC Pannenstatistik', value: 'Крепкий EA189', note: 'Зрелые дизели Common-Rail редко подводят в дороге.' },
            { source: 'Запчасти', value: 'Эталон рынка', note: 'Огромный выбор аналогов делает ремонт очень доступным.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify timing belt & water-pump replacement near 180–210k km or 8–10 years.',
            'Listen at cold idle for dual-mass flywheel rattle and check optional DQ250 oil stamps.',
            'Confirm smooth EGR/DPF behavior with no warning lights or soot buildup on test drive.'
          ],
          de: [
            'Zahnriemen- und Wasserpumpenwechsel nahe 180–210 Tkm oder 8–10 Jahren belegen.',
            'Im Kaltlauf auf ZMS-Klappern achten und DSG-Ölwechsel (alle 60 Tkm) prüfen.',
            'Auf sauberes AGR-/DPF-Verhalten ohne Kontrollleuchten bei der Probefahrt achten.'
          ],
          ru: [
            'Подтвердите замену ремня ГРМ и помпы к 180–210 тыс. км или 8–10 годам.',
            'Послушайте маховик на холодную и проверьте чеки масла DSG (раз в 60 тыс. км).',
            'Убедитесь в отсутствии ошибок EGR/DPF во время тест-драйва.'
          ]
        },
        savingsNote: {
          en: 'Unbeatable fuel-per-euro workhorse above 15,000 km/yr with ~1,180–1,400 km per fill-up.',
          de: 'Unschlagbarer Kilometerfresser ab 15.000 km/Jahr mit 1.180–1.400 km pro Tank.',
          ru: 'Отличный вариант при пробегах от 15 тыс. км в год с запасом 1 180–1 400 км на баке.'
        },
        market: {
          supplyDemand: {
            en: 'Huge German supply lets buyers prioritize clean bodywork, Highline trim, and full service books.',
            de: 'Großes Angebot erlaubt gezielte Suche nach Rostfreiheit, Highline & vollem Scheckheft.',
            ru: 'Огромный выбор позволяет придирчиво искать живой кузов, Highline и сервисную книгу.'
          },
          sweetSpot: {
            en: '2013–2014 Highline Variant 2.0 TDI 140 or 177 with belt done (€7.8k–€10.8k).',
            de: '2013–2014 Highline Variant 2.0 TDI 140 / 177 mit neuem Riemen (7.800–10.800 €).',
            ru: '2013–2014 Highline Variant 2.0 TDI 140 / 177 со свежим ГРМ (€7 800–10 800).'
          },
          outlook3to5yr: {
            en: 'Euro 5 caps top-end value, keeping well-kept cars affordable and cheap to hold.',
            de: 'Euro 5 deckelt die Spitzenpreise — ideal für preisbewusste Langstreckenfahrer.',
            ru: 'Euro 5 сдерживает цены, делая ухоженные экземпляры очень выгодной покупкой.'
          }
        },
        watchoutExtra: {
          en: [
            'Electronic parking brake (EPB) rear caliper motors can crack and seize — test engage/release several times.',
            'Inspect rear door lower seams and tailgate plate surround closely for rust bubbles.'
          ],
          de: [
            'Stellmotoren der elektrischen Parkbremse (EPB) hinten reißen gern ein — mehrfach beim Test betätigen.',
            'Türkanten und Heckklappe rund um die Kennzeichenleuchten genau auf Rost prüfen.'
          ],
          ru: [
            'Электромоторы заднего ручника (EPB) склонны к трещинам корпуса — проверьте срабатывание несколько раз.',
            'Тщательно осмотрите низы дверей и крышку багажника у подсветки номера на коррозию.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: 'B7 (2010–2014) vs B6 Upgrades', de: 'B7-Upgrades gegenüber B6', ru: 'Отличия B7 от Passat B6' },
      faceliftKicker: { en: 'B7 Generation 2010–2014', de: 'Generation B7 2010–2014', ru: 'Поколение B7 2010–2014' },
      trims: [
        {
          id: 'trendline',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Trendline', de: 'Trendline', ru: 'Trendline' },
          delta: { en: '-€1,200 – €1,800', de: '-1.200 – 1.800 €', ru: '-€1 200 – €1 800' },
          isSweetSpot: false,
          summary: { en: 'Sparse fleet entry: manual AC, steel/16" wheels, basic cloth seats.', de: 'Schlichte Basis: manuelle Klima, 16-Zoll-Räder, einfache Stoffsitze.', ru: 'Скромная база: кондиционер, колёса 16", базовый салон.' },
          highlights: { en: ['Acoustic Windshield', 'ESP + 6 Airbags'], de: ['Akustik-Frontscheibe', 'ESP + 6 Airbags'], ru: ['Акустическое стекло', 'ESP + 6 подушек'] }
        },
        {
          id: 'comfortline',
          tierClass: 'tier-3',
          tier: { en: 'Mid Core', de: 'Mitte', ru: 'Средняя' },
          name: { en: 'Comfortline', de: 'Comfortline', ru: 'Comfortline' },
          delta: { en: '-€500 – €900', de: '-500 – 900 €', ru: '-€500 – €900' },
          isSweetSpot: false,
          summary: { en: 'Balanced daily trim with chrome surrounds, power lumbar & fatigue alert.', de: 'Solide Mitte mit Chromrahmen, Lordosenstütze & Müdigkeitserkennung.', ru: 'Сбалансированная версия с хромом и контролем усталости.' },
          highlights: { en: ['16" Alloys', 'Chrome Window Trim'], de: ['16"-Alufelgen', 'Chrom-Fensterleisten'], ru: ['Диски 16"', 'Хром вокруг окон'] }
        },
        {
          id: 'highline',
          tierClass: 'tier-6',
          tier: { en: 'Sweet Spot', de: 'Preis-Tipp', ru: 'Оптимум' },
          name: { en: 'Highline', de: 'Highline', ru: 'Highline' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Iconic B7 sweet spot: Alcantara/leather, heated seats, silver rails, 17" Minneapolis & chrome strips.', de: 'Der klassische B7-Tipp: Alcantara/Leder, Sitzheizung, silberne Reling, 17" Minneapolis & Chromleisten.', ru: 'Лучший выбор B7: алькантара/кожа, подогревы, серебр. рейлинги, 17" Minneapolis и хром.' },
          highlights: { en: ['17" Minneapolis Alloys', 'Alcantara / Leather', 'Silver Roof Rails'], de: ['17" Minneapolis Alus', 'Alcantara / Leder', 'Silberne Dachreling'], ru: ['Диски 17" Minneapolis', 'Алькантара / кожа', 'Серебр. рейлинги'] }
        },
        {
          id: 'alltrack',
          tierClass: 'tier-7',
          tier: { en: 'Raised AWD', de: 'Offroad-Look', ru: 'Кросс-версия' },
          name: { en: 'Alltrack', de: 'Alltrack', ru: 'Alltrack' },
          delta: { en: '+€1,200 – €2,000', de: '+1.200 – 2.000 €', ru: '+€1 200 – €2 000' },
          isSweetSpot: false,
          summary: { en: 'Lifted +30 mm estate with protective cladding, skid plates & common 4MOTION.', de: '+30 mm höhergelegt mit Unterfahrschutz, Beplankung & meist 4MOTION.', ru: 'Клиренс +30 мм, защитный обвес и часто полный привод 4MOTION.' },
          highlights: { en: ['+30 mm Clearance', 'Body Cladding', 'Offroad Mode'], de: ['+30 mm Bodenfreiheit', 'Beplankung', 'Offroad-Modus'], ru: ['Клиренс +30 мм', 'Защитный пластик', 'Режим Offroad'] }
        },
        {
          id: 'exclusive',
          tierClass: 'tier-9',
          tier: { en: 'Flagship', de: 'Top-Linie', ru: 'Флагман' },
          name: { en: 'Exclusive', de: 'Exclusive', ru: 'Exclusive' },
          delta: { en: '+€1,600 – €2,600', de: '+1.600 – 2.600 €', ru: '+€1 600 – €2 600' },
          isSweetSpot: false,
          summary: { en: 'Nappa leather, Bi-Xenon + LED DRLs, 18" Vicenza alloys & lowered sport chassis.', de: 'Nappaleder, Bi-Xenon mit LED-Tagfahrlicht, 18" Vicenza & Sportfahrwerk.', ru: 'Кожа Nappa, биксенон с LED-ДХО, диски 18" Vicenza и спорт-подвеска.' },
          highlights: { en: ['Nappa Leather', 'Bi-Xenon + LED DRL', '18" Vicenza Alloys'], de: ['Nappaleder', 'Bi-Xenon + LED-TFL', '18" Vicenza Alus'], ru: ['Кожа Nappa', 'Биксенон + LED', 'Диски 18" Vicenza'] }
        }
      ],
      matrix: [
        { feature: { en: 'Acoustic Windshield', de: 'Akustik-Frontscheibe', ru: 'Акустическое стекло' }, vals: ['std', 'std', 'std', 'std', 'std'] },
        { feature: { en: '2-Zone Climatronic', de: '2-Zonen-Climatronic', ru: '2-зонный климат' }, vals: ['opt', 'opt', 'std', 'std', 'std'] },
        { feature: { en: '17" Alloy Wheels', de: '17-Zoll-Alufelgen', ru: 'Литые диски 17"' }, vals: ['no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Alcantara / Leather Seats', de: 'Alcantara / Leder', ru: 'Алькантара / кожа' }, vals: ['no', 'no', 'std', 'opt', 'std'] },
        { feature: { en: 'Silver Roof Rails & Chrome', de: 'Silberne Reling & Chrom', ru: 'Серебр. рейлинги и хром' }, vals: ['no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Bi-Xenon + LED DRLs', de: 'Bi-Xenon + LED-Tagfahrlicht', ru: 'Биксенон + LED-ДХО' }, vals: ['no', 'opt', 'opt', 'opt', 'std'] },
        { feature: { en: 'Heated Front Seats', de: 'Sitzheizung vorn', ru: 'Подогрев сидений' }, vals: ['opt', 'opt', 'std', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: [
          'The signature analog dash clock and full physical Climatronic rotary dials still feel classy and distraction-free.',
          'Optional Bi-Xenon headlights with the 15-LED DRL strip dramatically modernize Highline exterior presence.'
        ],
        de: [
          'Die typische Analoguhr und echte Climatronic-Drehregler wirken zeitlos und lassen sich blind bedienen.',
          'Optionale Bi-Xenon-Scheinwerfer mit 15-LED-Tagfahrlicht werten den Highline optisch enorm auf.'
        ],
        ru: [
          'Фирменные аналоговые часы и физические крутилки Climatronic удобны и не отвлекают в дороге.',
          'Опциональный биксенон с 15 светодиодами ДХО заметно освежает облик Highline.'
        ]
      },
      cabinByPowertrain: {
        diesel: {
          en: 'Acoustic windshield and long 6th gear keep the 2.0 TDI remarkably hushed at 130 km/h Autobahn cruise.',
          de: 'Akustikscheibe und langer 6. Gang halten den 2.0 TDI bei 130 km/h angenehm leise.',
          ru: 'Акустическое стекло и длинная 6-я передача хорошо приглушают 2.0 TDI при 130 км/ч.'
        },
        petrol: {
          en: 'Very quiet urban idle with low vibration; the 3.6 VR6 adds a deep, cultured 6-cylinder soundtrack.',
          de: 'Im Leerlauf und Stadtverkehr sehr ruhig; der 3.6 VR6 begeistert mit sattem Sechszylinder-Klang.',
          ru: 'Очень тихий на холостых и в городе; 3.6 VR6 добавляет благородный баритон шести цилиндров.'
        }
      },
      faceliftUpgrades: {
        en: [
          'B7 (11/2010) thoroughly reworked B6 styling with horizontal 4-slat chrome grille, squared LED tail lamps, and sharper creases.',
          'Added standard acoustic windshield, improved door/floor sound insulation, and the signature center analog clock.',
          'Introduced fatigue detection, optional Dynamic Light Assist, Lane Assist, Side Assist, and City Emergency Braking.'
        ],
        de: [
          'Der B7 (11/2010) modernisierte den B6 mit breitem 4-Lamellen-Chromgrill, neuen LED-Rückleuchten und schärferer Linie.',
          'Neu serienmäßig: Akustik-Frontscheibe, verbesserte Dämmung und die markante mittige Analoguhr.',
          'Zusätzlich verfügbar: Müdigkeitserkennung, Dynamic Light Assist, Lane/Side Assist und City-Notbremsfunktion.'
        ],
        ru: [
          'B7 (11/2010) серьёзно обновил B6: хромированная решётка, новые LED-фонари и более строгие грани кузова.',
          'В базе появились акустическое лобовое стекло, улучшенная шумоизоляция и аналоговые часы в центре.',
          'Стали доступны контроль усталости, Dynamic Light Assist, Lane/Side Assist и автоторможение в городе.'
        ]
      }
    }
  }
});
