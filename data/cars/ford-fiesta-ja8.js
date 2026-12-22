// AutoDuel Everyday Vehicle Data — ford-fiesta-ja8
registerAutoDuelVehicle({
  roster: {
    id: 'ford-fiesta-ja8',
    number: '50',
    carType: 'subcompact',
    gridOrder: 50,
    gridLabel: 'Ford Fiesta (JA8)',
    yearMake: '2008-2017 FORD',
    shortTitle: 'FIESTA (JA8)',
    fullName: '2008-2017 Ford Fiesta (JA8)',
    rarityClass: 'rarity-common',
    rarityLabel: { en: 'SUBCOMPACT', de: 'KLEINWAGEN', ru: 'СУБКОМПАКТ' },
    drivetrain: 'FWD',
    image: 'assets/ford-fiesta-ja8.webp',
    defaultEngineId: '1.25-duratec-82',
    productionSite: {
      country: 'DE',
      en: 'Germany (Cologne)',
      de: 'Deutschland (Köln)',
      ru: 'Германия (Кёльн)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspTorsion',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLow',
      rideTuning: { en: 'Agile & Supple B-Segment Chassis', de: 'Agiles & ausgewogenes Fahrwerk', ru: 'Живая и собранная подвеска' },
      highwayNoise: { en: '~71 dB · Typical Supermini', de: '~71 dB · Klassenüblich', ru: '~71 дБ · Типично для B-класса' },
      cabinMaterials: { en: 'Soft-Touch Upper Dash · Cloth Seats', de: 'Soft-Touch-Oberteil · Stoffsitze', ru: 'Мягкий верх панели · Ткань' },
      controls: '@physButtons',
      turningCircle: '10.1 m',
      visibility: { en: 'Clear Front · Wide Rear Pillars', de: 'Gute Frontsicht · Breite C-Säulen', ru: 'Хороший обзор вперёд · Широкие стойки' },
      euroNcap: '★★★★★ (2008 / 2012 FL)',
      safetyTech: { en: '✓ ESP · ✓ 7 Airbags · ✓ City AEB Opt.', de: '✓ ESP · ✓ 7 Airbags · ✓ City-Notbrems opt.', ru: '✓ ESP · ✓ 7 подушек · ✓ City AEB опц.' },
      rearRoom: { en: 'Tight Rear Knee Room for Adults', de: 'Knappe Beinfreiheit im Fond', ru: 'Тесновато в коленях сзади' },
      isofixEntry: { en: '✓ 2× ISOFIX · 5-Door Access', de: '✓ 2× ISOFIX · 5-Türer-Einstieg', ru: '✓ 2× ISOFIX · Удобный вход (5 дв.)' },
      bootVolume: '290 L / 974 L',
      seatUtility: { en: '60/40 Split-Fold Rear Bench', de: '60/40 umklappbare Rückbank', ru: 'Спинка складывается 60/40' },
      payloadRoof: '460 kg · 50 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: { en: 'Playful, Direct & Class-Leading', de: 'Direkt, agil & klassenbestes Gefühl', ru: 'Азартное и точное шасси' },
      tractionDiff: { en: 'FWD · Electronic Traction', de: 'FWD · Traktionskontrolle', ru: 'FWD · Электронная антипробуксовка' },
      braking1000: '~36.5 m',
      brakeSetup: { en: 'Front Discs · Rear Drums', de: 'Scheiben vorn · Trommeln hinten', ru: 'Диски спереди · Барабаны сзади' },
      valueRetention: '@retMod',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Ford iB5 5-Speed Synchronized Manual', de: 'Ford iB5 5-Gang-Schaltgetriebe', ru: 'Ford iB5 5-ст. синхрон. МКПП' } },
            { k: 'gearsStages', v: { en: '5 Forward + Reverse', de: '5 Vorwärts + Rückwärts', ru: '5 вперёд + задняя' } },
            { k: 'fluidService', v: { en: '75W FE Gear Oil (~100,000–120,000 km)', de: '75W FE Getriebeöl (~100.000–120.000 km)', ru: 'Масло 75W FE (~100–120 тыс. км)' } }
          ],
          note: { en: 'Lightweight, proven 5-speed manual with cheap rebuild parts; reverse can occasionally baulk when cold.', de: 'Leichtes, bewährtes 5-Gang-Schaltgetriebe mit günstigen Teilen; Rückwärtsgang hakt kalt gelegentlich.', ru: 'Лёгкая и надёжная 5-ст. механика с дешёвыми запчастями; задняя передача иногда включается со второй попытки.' }
        },
        clutchDmf: '@clutchSingle',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspTorsion' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: { specs: [{ k: 'damperSetup', v: { en: 'McPherson Front · Torsion Beam Rear', de: 'McPherson vorn · Verbundlenker hinten', ru: 'McPherson спереди · Балка сзади' } }], note: { en: 'Tuned for sharp turn-in yet stays remarkably supple over everyday city bumps.', de: 'Auf agiles Einlenken abgestimmt, bleibt im Stadtverkehr dennoch angenehm geschmeidig.', ru: 'Настроена на острый вход в поворот, но остаётся комфортной на неровностях.' } },
        highwayNoise: { specs: [{ k: 'cabinNoise130', v: { en: '~71 dB(A) at 130 km/h', de: '~71 dB(A) bei 130 km/h', ru: '~71 дБ(А) при 130 км/ч' } }], note: { en: 'Wind and tyre roar are typical for a subcompact; 5-speed revs sit high on motorways.', de: 'Wind- und Abrollgeräusche klassentypisch; 5-Gang dreht auf der Autobahn recht hoch.', ru: 'Шум ветра и шин типичен для B-класса; на 5-й передаче высокие обороты.' } }
      },
      interiorQualityFeatures: {
        cabinMaterials: { specs: [{ k: 'dashTrim', v: { en: 'Soft-Touch Upper Dash · Hard Door Plastics', de: 'Soft-Touch-Armaturenbrett · Hartplastik-Türen', ru: 'Мягкий верх панели · Жёсткий пластик дверей' } }], note: { en: 'Busy pre-SYNC button keypad takes getting used to, though facelift trim feels sharper.', de: 'Die tastenreiche Mittelkonsole erfordert Eingewöhnung, wirkt im Facelift aber wertiger.', ru: 'Кнопочная панель требует привыкания, но рестайлинг выглядит свежее.' } },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: { specs: [{ k: 'turningDiam', v: '10.1 m' }, { k: 'bodyDimensions', v: '3,969 × 1,722 mm' }], note: { en: 'Tiny footprint and quick electric steering make tight city parking effortless.', de: 'Kompakte Maße und direkte Lenkung machen Parken in der Stadt mühelos.', ru: 'Компактные габариты и острый руль идеальны для городской парковки.' } },
        visibility: { specs: [{ k: 'sightlines', v: { en: 'Good Forward View · Thick C-Pillars', de: 'Gute Sicht vorn · Breite C-Säulen', ru: 'Хороший обзор вперёд · Широкие стойки' } }], note: { en: 'Rear parking sensors help offset the rising beltline and narrow rear glass.', de: 'Parksensoren hinten gleichen die schmale Heckscheibe gut aus.', ru: 'Задние парктроники компенсируют узкое заднее стекло.' } }
      },
      safetyProtection: {
        euroNcap: { specs: [{ k: 'ncapOverall', v: '★★★★★ (2008 / 2012 FL)' }, { k: 'airbagsCount', v: { en: '7 Airbags (incl. Driver Knee)', de: '7 Airbags (inkl. Knieairbag)', ru: '7 подушек (вкл. коленную)' } }], note: { en: 'Five-star crash rating with rare driver knee airbag in the small-car class.', de: 'Fünf-Sterne-Crashwertung inklusive seltenem Knieairbag in der Kleinwagenklasse.', ru: '5 звёзд безопасности и редкая для класса коленная подушка водителя.' } },
        safetyTech: { specs: [{ k: 'activeAssists', v: { en: '✓ ESP · ✓ Optional Active City Stop', de: '✓ ESP · ✓ City-Notbremsassistent opt.', ru: '✓ ESP · ✓ Опц. автоторможение' } }], note: { en: 'Check windscreen sensor calibration on facelift cars fitted with Active City Stop.', de: 'Bei Facelift-Modellen mit City-Notbremsassistent die Frontkamera prüfen.', ru: 'На рестайлинге с City Stop проверяйте работу камеры за лобовым стеклом.' } }
      },
      passengerSpaceErgonomics: {
        rearRoom: { specs: [{ k: 'wheelbase', v: '2,489 mm' }], note: { en: 'Comfortable up front for tall drivers; rear bench suits kids or shorter adult trips.', de: 'Vorn bequem für Große; im Fond eher für Kinder oder kürzere Strecken.', ru: 'Спереди просторно; задний ряд лучше подходит для детей или коротких поездок.' } },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · 5-Door Hatch', de: '✓ 2× ISOFIX · 5-Türer', ru: '✓ 2× ISOFIX · 5-дверка' } }], note: { en: 'Always pick the 5-door hatchback if fitting rear child seats regularly.', de: 'Für regelmäßigen Kindersitz-Einsatz unbedingt den 5-Türer wählen.', ru: 'Для регулярной перевозки детских кресел берите именно 5-дверную версию.' } }
      },
      interiorBootSpace: {
        bootVolume: { specs: [{ k: 'bootUpDown', v: '290 L / 974 L' }], note: { en: 'Practical enough for weekly groceries; slightly tighter than a Skoda Fabia or Honda Jazz.', de: 'Ausreichend für den Wocheneinkauf; etwas kleiner als Skoda Fabia oder Honda Jazz.', ru: 'Хватает для покупок, но меньше, чем у Skoda Fabia или Honda Jazz.' } },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: '60/40 Split-Fold Rear Bench', de: '60/40 umklappbare Rückbank', ru: 'Складывание 60/40' } }], note: { en: 'Two-level boot floor available on Titanium trims creates a flatter load deck.', de: 'Doppelter Ladeboden ab Titanium sorgt für eine ebene Ladefläche.', ru: 'Двойной пол багажника в Titanium выравнивает площадку при складывании.' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '460 kg' }, { k: 'roofLoad', v: '50 kg' }], note: { en: 'Modest subcompact payload and 50 kg roof load limit suit light luggage.', de: 'Klassentypische Zuladung und 50 kg Dachlast für leichtes Gepäck.', ru: 'Типичная для B-класса грузоподъёмность и 50 кг на крышу.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '1,055 kg' }], note: { en: 'Widely praised as the sharpest-handling mainstream supermini of its era.', de: 'Gilt als der fahraktivste Großserien-Kleinwagen seiner Generation.', ru: 'Считается самым азартным массовым субкомпактом своего поколения.' } },
        tractionDiff: '@tractionFwdOpen'
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: { specs: [{ k: 'discHardware', v: { en: 'Ventilated Front Discs · Rear Drums', de: 'Belüftete Scheiben vorn · Trommeln hinten', ru: 'Вент. диски спереди · Барабаны сзади' } }], note: { en: 'Strong initial bite and cheap rear drum longevity; discs fitted on 140 HP/ST models.', de: 'Guter Druckpunkt und günstige Haltbarkeit der Trommeln hinten.', ru: 'Хорошее торможение и большой ресурс недорогих задних барабанов.' } } },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        fiestaFunChassis: {
          en: 'You enjoy nimble city driving: Best-in-class steering precision and a light 1.05-tonne shell make every corner fun.',
          de: 'Du liebst handliches Fahren: Direkte Lenkung und gut 1.050 kg Gewicht machen selbst Alltagswege spaßig.',
          ru: 'Ты любишь живую управляемость: Точный руль и малый вес делают каждую поездку приятной.'
        },
        fiestaSafeDuratec: {
          en: 'You want bulletproof simplicity: Classic dry-belt Duratec petrol engines skip turbo, DPF, and wet-belt headaches.',
          de: 'Du willst maximale Robustheit: Die klassischen Duratec-Sauger verzichten auf Turbo, DPF und Ölbad-Riemen.',
          ru: 'Тебе нужна максимальная простота: Атмосферники Duratec с сухим ремнём без турбин и DPF.'
        },
        fiestaLowTax10: {
          en: 'You prioritize low tax and light fuel burn: Well-maintained 1.0 EcoBoost models sip 5.1–6.1 L/100km with tiny tax.',
          de: 'Du willst niedrige Steuer & Verbrauch: Gepflegte 1.0 EcoBoost fahren mit 5,1–6,1 L/100km bei winziger Steuer.',
          ru: 'Тебе важны низкий налог и расход: Ухоженный 1.0 EcoBoost тратит 5,1–6,1 л/100 км.'
        },
        fiestaTightRear: {
          en: 'You regularly carry tall adults in back: Rear legroom and the 290 L boot lag behind Skoda Fabia and Honda Jazz.',
          de: 'Du nimmst oft Erwachsene im Fond mit: Beinfreiheit und 290-L-Kofferraum sind kleiner als bei Fabia oder Jazz.',
          ru: 'Ты часто возишь взрослых сзади: Запас места и багажник 290 л меньше, чем у Fabia и Jazz.'
        },
        fiestaWetBeltRisk: {
          en: 'You skip verifying oil-change invoices: 1.0 Ti-VCT and EcoBoost wet timing belts fail expensively if neglected.',
          de: 'Du willst keine Ölbelege prüfen: Der Ölbad-Zahnriemen im 1.0 Ti-VCT/EcoBoost rächt falsches Öl sehr teuer.',
          ru: 'Ты не проверяешь историю масла: Мокрый ремень на 1.0 Ti-VCT/EcoBoost крайне чувствителен к маслу.'
        },
        fiestaSlowBase: {
          en: 'You drive fast motorway stretches daily: Base 80–82 HP engines rev high at 130 km/h and need downshifts to pass.',
          de: 'Du fährst täglich viel Autobahn: Die 80–82-PS-Basis dreht bei 130 km/h hoch und braucht beim Überholen Drehzahl.',
          ru: 'Ты часто ездишь по трассе: Базовые 80–82 л.с. шумят на 130 км/ч и требуют пониженных при обгоне.'
        },
        fiestaPowershiftWarn: {
          en: 'You must have an automatic: Optional dry PowerShift (DPS6) on 1.0 EcoBoost suffers judder and TCM repair bills.',
          de: 'Du willst zwingend Automatik: Das trockene PowerShift (DPS6) neigt zu Ruckeln und teuren TCM-Defekten.',
          ru: 'Тебе обязательно нужен автомат: Сухой робот PowerShift (DPS6) склонен к рывкам и поломкам TCM.'
        },
        fiestaDieselRange: {
          en: 'You commute 20,000+ km per year: Frugal 1.5/1.6 TDCi diesels deliver 4.2–5.0 L/100km and over 850 km per tank.',
          de: 'Du fährst 20.000+ km pro Jahr: Die sparsamen 1.5/1.6 TDCi schaffen 4,2–5,0 L/100km und über 850 km Reichweite.',
          ru: 'Ты проезжаешь 20 000+ км в год: Дизели 1.5/1.6 TDCi тратят 4,2–5,0 л/100 км и проезжают 850+ км.'
        },
        fiestaWarmHatch: {
          en: 'You want pocket-rocket pace on a budget: The 140 HP EcoBoost pulls strongly in a light 1,090 kg shell.',
          de: 'Du suchst viel Fahrspaß günstig: Der 140-PS-EcoBoost schiebt im knapp 1.090 kg leichten Fiesta kräftig an.',
          ru: 'Тебе нужен динамичный хэтч за разумные деньги: 140-сильный EcoBoost отлично тянет лёгкий кузов.'
        }
      }
    },
    buyerFitGroups: {
      'duratec-na': {
        summary: {
          en: 'Honest, ultra-affordable city supermini with proven dry-belt petrol reliability and crisp handling.',
          de: 'Ehrlicher, bezahlbarer Kleinwagen mit robuster Duratec-Technik und klassenbestem Fahrgefühl.',
          ru: 'Честный и доступный городской хэтчбек с надёжным атмосферником и живым шасси.'
        },
        ideal: ['fiestaSafeDuratec', 'fiestaFunChassis', 'globalPetrolCityZones'],
        skip: ['fiestaSlowBase', 'fiestaTightRear', 'globalHotHatchRunningCosts']
      },
      'tivct-10': {
        summary: {
          en: 'Low-tax city commuter with frugal consumption — wet timing belt oil proof is mandatory before buying.',
          de: 'Steuergünstiger Stadtflitzer mit niedrigem Verbrauch — Ölbad-Riemen-Nachweis vor dem Kauf Pflicht.',
          ru: 'Экономичный городской хэтчбек с малым налогом — проверка истории масла под мокрый ремень обязательна.'
        },
        ideal: ['fiestaLowTax10', 'fiestaFunChassis', 'globalPetrolCityZones'],
        skip: ['fiestaWetBeltRisk', 'fiestaSlowBase', 'fiestaTightRear']
      },
      'ecoboost-10': {
        summary: {
          en: 'Punchy, fun 3-cylinder turbo supermini — only buy with documented WSS-M2C948-B 5W-20 oil changes.',
          de: 'Spritziger Dreizylinder-Turbo mit tollem Fahrspaß — nur mit lückenlosem 5W-20-Ölnachweis kaufen.',
          ru: 'Бодрый 3-цилиндровый турбо-хэтчбек — брать строго с подтверждённой историей масла 5W-20.'
        },
        ideal: ['fiestaLowTax10', 'fiestaFunChassis', 'globalPetrolCityZones'],
        skip: ['fiestaWetBeltRisk', 'fiestaPowershiftWarn', 'fiestaTightRear']
      },
      'ecoboost-140': {
        summary: {
          en: 'Warm-hatch 140 HP Fiesta Edition / ST-Line bridging everyday economy with spirited B-road pace.',
          de: 'Sportlicher 140-PS-Fiesta (Red/Black Edition & ST-Line) zwischen Alltagstauglichkeit und Kurvenspaß.',
          ru: 'Задорный 140-сильный Fiesta Edition / ST-Line на стыке экономичности и динамики.'
        },
        ideal: ['fiestaWarmHatch', 'fiestaFunChassis', 'fiestaLowTax10'],
        skip: ['fiestaWetBeltRisk', 'fiestaTightRear', 'globalHotHatchStiff']
      },
      'tdci-diesel': {
        summary: {
          en: 'High-mileage commuter supermini combining 4.5 L/100km economy with agile handling and low parts prices.',
          de: 'Langstrecken-Kleinwagen mit 4,5 L/100km Praxisverbrauch, agilem Fahrwerk und günstigen Teilen.',
          ru: 'Экономичный дизельный субкомпакт для трассы: ~4,5 л/100 км и дешёвое обслуживание.'
        },
        ideal: ['fiestaDieselRange', 'fiestaFunChassis', 'globalSimpleNoTurbo'],
        skip: ['fiestaTightRear', 'globalPetrolCityZones', 'globalHotHatchRunningCosts']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Well-Protected Shell — Check Front Spring Coils & Rear Axle Bushes',
          strengths: ['Galvanized body panels hold up well against winter salt in central Europe.'],
          watchouts: ['Snapped front coil springs and worn steering column joint knocks are classic TÜV notes.', 'Check lower tailgate seam and wheel arch edges for stone-chip rust on early 2008–2011 cars.'],
          beforeYouBuy: ['Inspect front springs and listen for steering column clunks over bumps.', 'Check tailgate bottom edge and sill jacking points with a flashlight.']
        },
        de: {
          headline: 'Gute Rostvorsorge — Federn vorn & Lenkspindel-Gelenk prüfen',
          strengths: ['Verzinkte Karosserie trotzt Streusalz im Alltag überdurchschnittlich gut.'],
          watchouts: ['Gebrochene Vorderachsfedern und Spiel im Lenkspindel-Gelenk sind typische HU-Punkte.', 'Bei frühen 2008–2011ern die untere Heckklappenkante auf Steinschlagrost prüfen.'],
          beforeYouBuy: ['Vorderfedern auf Bruch prüfen und über Bodenwellen auf Klacken in der Lenkung achten.', 'Heckklappenunterkante und Wagenheberaufnahmen mit Taschenlampe ableuchten.']
        },
        ru: {
          headline: 'Хороший антикор — проверьте передние пружины и рулевой вал',
          strengths: ['Оцинкованный кузов достойно сопротивляется зимним реагентам.'],
          watchouts: ['Лопнувшие передние пружины и стук карданчика рулевого вала — частые замечания техосмотра.', 'На машинах 2008–2011 гг. осмотрите нижнюю кромку двери багажника.'],
          beforeYouBuy: ['Проверьте целостность пружин и отсутствие стука в рулевой колонке на кочках.', 'Осмотрите кромку багажника и поддомкратники с фонариком.']
        }
      }
    },
    dossierGroups: {
      'ja8-chassis': ['buildQualityRust']
    },

    sharedGearboxes: {
      '5-mt-ib5': {
        category: 'manual',
        label: { en: '5-Speed Manual', de: '5-Gang-Schaltgetriebe', ru: '5-ст. Механика' },
        shortLabel: { en: '5-MT', de: '5-Gang', ru: '5-МКПП' },
        subLabel: { en: 'Ford iB5 · Single-Clutch Manual', de: 'Ford iB5 · Schaltgetriebe', ru: 'Ford iB5 · Механика' },
        specOverrides: { gearbox: '@manual5', clutchDmf: '@singleClutch' }
      },
      '4-at-4f27e': {
        category: 'automatic',
        label: { en: '4-Speed Torque Auto', de: '4-Stufen-Wandlerautomatik', ru: '4-ст. Автомат' },
        shortLabel: { en: '4-AT', de: '4-AT', ru: '4-АКПП' },
        subLabel: { en: 'Ford 4F27E · Hydraulic Torque Converter', de: 'Ford 4F27E · Wandlerautomatik', ru: 'Ford 4F27E · Гидроавтомат' },
        specOverrides: { gearbox: { en: '4-Speed Torque Auto', de: '4-Gang Wandler-Automatik', ru: '4-ст. Автомат' }, clutchDmf: '@torqueConv' },
        subStatDeltas: {
          transmissionDriveline: { score: 7.4, badges: { en: ['Durable 4-AT', 'High Motorway Revs'], de: ['Robuste 4-AT', 'Kurze Übersetzung'], ru: ['Надёжная 4-АКПП', 'Высокие обороты'] } }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Ford 4F27E 4-Speed Torque Converter', de: 'Ford 4F27E 4-Stufen-Wandlerautomatik', ru: 'Ford 4F27E 4-ст. гидроавтомат' } },
                { k: 'gearsStages', v: { en: '4 Forward + Reverse', de: '4 Vorwärts + Rückwärts', ru: '4 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'ATF Mercon V (~60,000 km)', de: 'ATF Mercon V (~60.000 km)', ru: 'ATF Mercon V (~60 000 км)' } }
              ],
              note: { en: 'Old-school but robust hydraulic automatic; lacks modern efficiency and sits noisy on motorways.', de: 'Betagte, aber robuste Wandlerautomatik; weniger sparsam und auf der Autobahn recht laut.', ru: 'Простой и живучий гидроавтомат, но с повышенным расходом и шумом на трассе.' }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Old-School 4-Speed Torque Auto — Durable If ATF Refreshed',
            strengths: ['Smooth urban shifts with zero dual-clutch judder or TCM failure risk.'],
            watchouts: ['Only 4 ratios means noticeably higher fuel burn and cabin noise above 110 km/h.'],
            beforeYouBuy: ['Test cold-to-warm 1–2 and 2–3 shifts for any flare or thump.']
          },
          de: {
            headline: 'Robuste 4-Stufen-Wandlerautomatik — langlebig mit Ölwechsel',
            strengths: ['Weiches Anfahren ohne Doppelkupplungs-Ruckeln in der Stadt.'],
            watchouts: ['Nur 4 Gänge sorgen ab 110 km/h für spürbar höheren Verbrauch und Lautstärke.'],
            beforeYouBuy: ['Schaltvorgänge 1–2 und 2–3 warm wie kalt auf Ruckfreiheit testen.']
          },
          ru: {
            headline: 'Надёжный 4-ст. гидроавтомат — берегите жидкость ATF',
            strengths: ['Плавное переключение в пробках без проблем сухого робота.'],
            watchouts: ['Всего 4 ступени дают повышенный расход и обороты выше 110 км/ч.'],
            beforeYouBuy: ['Проверьте плавность переключений 1–2 и 2–3 на холодную и на горячую.']
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: '4F27E automatic transmission fluid drain & fill', de: '4F27E Automatikgetriebeöl-Wechsel (ATF)', ru: 'Частичная замена ATF в коробке 4F27E' }, cost: '€220–€340' }
          ],
          critical: []
        }
      },
      '6-dct-dps6': {
        category: 'automatic',
        label: { en: '6-Speed PowerShift DCT', de: '6-Gang PowerShift (DCT)', ru: '6-ст. PowerShift (DCT)' },
        shortLabel: { en: '6-DCT', de: '6-DCT', ru: '6-DCT' },
        subLabel: { en: 'Getrag DPS6 · Dry Dual-Clutch', de: 'Getrag DPS6 · Trocken-DKG', ru: 'Getrag DPS6 · Сухой робот' },
        specOverrides: { gearbox: { en: '6-Speed Dry DCT (Automatic)', de: '6-Gang Trocken-DKG (Automatik)', ru: '6-ст. Сухой робот (Автомат)' }, clutchDmf: '@dualClutchDry' },
        subStatDeltas: {
          transmissionDriveline: { score: 3.4, badges: { en: ['Dry DCT Risk', 'TCM Failures'], de: ['Trocken-DKG Risiko', 'TCM-Schäden'], ru: ['Сухой робот', 'Риск блока TCM'] } }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Getrag 6DCT250 (DPS6) Dry Dual-Clutch', de: 'Getrag 6DCT250 (DPS6) Trocken-DKG', ru: 'Getrag 6DCT250 (DPS6) сухой робот' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'Dry Clutches · Gear Oil Check Only', de: 'Trockenkupplungen · Ölprüfung', ru: 'Сухие сцепления · Контроль масла' } }
              ],
              note: { en: 'Notorious for low-speed shudder, clutch actuator fork wear, and expensive TCM module failures.', de: 'Bekannt für Anfahrruckeln, verschlissene Schaltgabeln und teure Steuergerät-Ausfälle (TCM).', ru: 'Известен рывками при трогании, износом вилок и дорогими поломками блока TCM.' }
            }
          }
        },
        dossier: {
          en: {
            headline: 'High-Risk Dry PowerShift (DPS6) — Budget For Clutch & TCM Repairs',
            strengths: ['Quick shifts and modest fuel consumption when healthy.'],
            watchouts: ['Frequent shudder in traffic, worn dry-clutch forks, and sudden TCM failures (€1,200–€2,400).'],
            beforeYouBuy: ['Crawl gently up a slight hill in 1st–2nd gear to feel for any vibration or slip.']
          },
          de: {
            headline: 'Risikoreiches Trocken-PowerShift (DPS6) — Reparatur-Budget einplanen',
            strengths: ['Flotte Gangwechsel und moderater Verbrauch im intakten Zustand.'],
            watchouts: ['Häufiges Anfahrruckeln, verschleißende Kupplungsgabeln und teure TCM-Defekte (1.200–2.400 €).'],
            beforeYouBuy: ['Langsam bergauf im 1.–2. Gang anfahren und genau auf Rupfen oder Rutschen achten.']
          },
          ru: {
            headline: 'Рискованный сухой робот PowerShift (DPS6) — держите резерв на ремонт',
            strengths: ['Быстрые переключения и умеренный расход, пока коробка исправна.'],
            watchouts: ['Частые рывки в пробках, износ вилок сцепления и отказы блока TCM (€1 200–2 400).'],
            beforeYouBuy: ['Медленно троньтесь в лёгкую горку на 1–2 передаче и проверьте отсутствие вибраций.']
          }
        },
        repairGuideExtra: {
          routine: [],
          critical: [
            { when: { en: '60,000–130,000 km', de: '60.000–130.000 km', ru: '60–130 тыс. км' }, action: { en: 'DPS6 dry clutch pack, forks & TCM module failure', de: 'DPS6 Trockenkupplung, Schaltgabeln & TCM-Steuergerät', ru: 'Сухое сцепление DPS6, вилки и блок управления TCM' }, cost: '€1,200–€2,400', risk: { en: 'Sudden loss of drive or severe shudder', de: 'Plötzlicher Vortriebsverlust oder starkes Rupfen', ru: 'Пропадание передач или сильная дрожь' }, damage: '€2,400–€3,600' }
          ]
        }
      }
    },

    engines: [
      {
        id: '1.25-duratec-82',
        isDefault: true,
        defaultGearboxId: '5-mt-ib5',
        gearboxes: [{ id: '5-mt-ib5', isDefault: true }],
        buyerFitGroup: 'duratec-na',
        dossierGroup: 'ja8-chassis',
        fuelType: 'petrol',
        hp: 82,
        drivetrain: 'FWD',
        engineBadge: '1.25L Duratec • 82 HP',
        engineSubLabel: { en: '1.25L 4-Cyl NA (10/2008–04/2017) • 5-MT • 114 Nm', de: '1.25L 4-Zyl. Sauger (10/2008–04/2017) • 5-Gang • 114 Nm', ru: '1.25L 4-цил. Атмосферник (10/2008–04/2017) • 5-МКПП • 114 Н·м' },
        originalMsrp: { en: '€14,450 New', de: '14.450 € Neu', ru: '€14 450 новый' },
        estUsedPrice: '€4,900',
        perkLabel: { en: 'Bulletproof Base Petrol • Dry Belt', de: 'Unkaputtbarer Basis-Sauger • Trockenriemen', ru: 'Неубиваемый базовый атмосферник' },
        remarkablePositives: {
          en: [
            'Proven Yamaha-derived Duratec engine lasts 250,000+ km',
            'Simple dry timing belt avoids wet-belt oil risks',
            'Sharpest steering and chassis agility in the class',
            'Ultra-low insurance, tax, and cheap spare parts',
            'Five-star Euro NCAP safety with 7 airbags'
          ],
          de: [
            'Bewährter Duratec-Sauger erreicht problemlos 250.000+ km',
            'Trockener Zahnriemen ohne Ölbad-Risiko',
            'Klassenbestes Handling und sehr direkte Lenkung',
            'Sehr günstige Steuer & Versicherung sowie Ersatzteile',
            '5-Sterne-Euro-NCAP-Wertung mit 7 Airbags'
          ],
          ru: [
            'Проверенный атмосферник Duratec легко ходит 250 000+ км',
            'Классический сухой ремень ГРМ без масляного риска',
            'Эталонная управляемость и острый руль в B-классе',
            'Минимальные налоги, страховка и дешёвые запчасти',
            '5 звёзд Euro NCAP и 7 подушек безопасности'
          ]
        },
        notableNegatives: {
          en: [
            'Leisurely 13.3s sprint requires revs to overtake',
            'Busy cabin noise above 120 km/h in 5th gear',
            'Tight rear legroom compared with Skoda Fabia',
            'Modest 290 L boot limits family holiday cargo',
            'Front coil springs and steering joints wear early'
          ],
          de: [
            'Gemütliche 13,3 s auf 100 km/h erfordern Drehzahl',
            'Hörbare Drehzahl im 5. Gang oberhalb von 120 km/h',
            'Knappe Beinfreiheit hinten im Vergleich zum Fabia',
            'Mit 290 L recht kleiner Kofferraum für Urlaube',
            'Vorderachsfedern und Lenkspindel-Gelenk verschleißen gern'
          ],
          ru: [
            'Медлительный разгон 13,3 с требует крутить мотор',
            'Высокий шум двигателя на скорости выше 120 км/ч',
            'Теснее в коленях сзади, чем у Skoda Fabia',
            'Небольшой багажник 290 л для дальних поездок',
            'Быстрый износ передних пружин и карданчика руля'
          ]
        },
        specOverrides: {
          engineName: { en: '1.25L Duratec (SNJA / SNJB)', de: '1.25L Duratec (SNJA / SNJB)', ru: '1.25L Duratec (SNJA / SNJB)' },
          forcedInduction: '@na',
          injection: '@port',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '0 kg',
          sprint0100: '13.3 s',
          topSpeed: '168 km/h',
          peakTorque: '114 Nm @ 4,200 rpm',
          passingPunch: { en: 'Rev-Happy · Needs Downshifts', de: 'Drehfreudig · Braucht Gänge', ru: 'Крутильный · Нужны пониженные' },
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '42 L · ~680 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierVeryLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.7,
            badges: { en: ['Dry Belt NA', 'Ultra-Simple'], de: ['Trockener Riemen', 'Extrem robust'], ru: ['Сухой ремень', 'Простой блок'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.25L Duratec Zetec-SE I4', de: '1.25L Duratec Zetec-SE R4', ru: '1.25L Duratec Zetec-SE R4' } },
                  { k: 'engineCode', v: 'SNJA / SNJB / SNJC' },
                  { k: 'displacement', v: '1,242 cc' },
                  { k: 'cylinders', v: '4 / 16V' },
                  { k: 'output', v: '60 kW / 82 PS' },
                  { k: 'fuelTiming', v: { en: 'Petrol · Dry Timing Belt', de: 'Benzin · Trockener Zahnriemen', ru: 'Бензин · Сухой ремень ГРМ' } }
                ],
                note: { en: 'Classic aluminum-block port-injected 4-cylinder with zero turbo or direct-injection faults.', de: 'Bewährter Alu-Vierzylinder mit Saugrohreinspritzung ohne Turbo- oder Direkteinspritz-Risiko.', ru: 'Проверенный алюминиевый 4-цил. атмосферник без турбины и прямого впрыска.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Ultra-Reliable 1.25L Duratec — The Safest Used Fiesta JA8 Engine',
                strengths: ['Zero turbo, DMF, or wet timing belt risks; cheap routine servicing.', 'Rev-happy 4-cylinder stays smooth and tolerates short city commutes well.'],
                watchouts: ['Dry timing belt and water pump must be changed every 160,000 km or 8–10 years.', 'Coil pack and spark plug wells can misfire if water drips past washer jets.'],
                beforeYouBuy: ['Ask for receipt proof of the last dry timing belt + water pump change.', 'Check coolant tank and oil cap for any white sludge on short-trip cars.', 'Test cold start and steady idle without misfire hesitation.'],
                highMileage: [
                  { tier: 'yellow', km: '45,000 km', action: 'Spark plugs, air filter & annual 5W-30 oil change', cost: '€150–€210', ifIgnored: 'Misfires & sluggish pickup', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '80,000 km', action: 'Washer-jet seals check & ignition coil pack inspection', cost: '€80–€160', ifIgnored: 'Water enters plug wells causing misfires', damageCost: '€250–€450' },
                  { tier: 'orange', km: '120,000 km', action: 'Dry timing belt, tensioner & water pump kit (8–10 yrs)', cost: '€480–€690', ifIgnored: 'Snapped belt bends valves', damageCost: '€1,800–€2,900' },
                  { tier: 'orange', km: '150,000 km', action: 'Front coil springs, wishbone bushes & steering joint', cost: '€390–€620', ifIgnored: 'Clunks & failed inspection', damageCost: '€800–€1,200' },
                  { tier: 'red', km: '180,000 km', action: 'Single-mass clutch kit & rear drum brake refresh', cost: '€520–€780', ifIgnored: 'Clutch slip or uneven braking', damageCost: '€950–€1,400' },
                  { tier: 'red', km: '220,000 km', action: 'Catalytic converter, flex pipe & damper overhaul', cost: '€650–€1,050', ifIgnored: 'Emissions fail & wallowy ride', damageCost: '€1,200–€1,900' }
                ]
              },
              de: {
                headline: 'Extrem robuster 1.25L Duratec — der sicherste Fiesta-JA8-Motor',
                strengths: ['Kein Turbo, kein Zweimassenschwungrad und kein Ölbad-Riemen.', 'Laufruhiger Vierzylinder, der auch reine Kurzstrecke klaglos wegsteckt.'],
                watchouts: ['Trockener Zahnriemen samt Wasserpumpe alle 160.000 km oder 8–10 Jahre fällig.', 'Spritzwasser-Düsen können bei Undichtigkeit Zündkerzenschächte fluten.'],
                beforeYouBuy: ['Nachweis über letzten Zahnriemen- und Wasserpumpenwechsel prüfen.', 'Öldeckel und Kühlmittelbehälter bei Kurzstrecken-Wagen auf Schlamm checken.', 'Ruhigen Kaltstart und ruckfreie Gasannahme testen.'],
                highMileage: [
                  { tier: 'yellow', km: '45.000 km', action: 'Zündkerzen, Luftfilter & jährlicher 5W-30 Ölwechsel', cost: '€150–€210', ifIgnored: 'Zündaussetzer & zäher Durchzug', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '80.000 km', action: 'Waschdüsen-Dichtungen & Zündspule prüfen', cost: '€80–€160', ifIgnored: 'Wasser in Kerzenschächten verursacht Aussetzer', damageCost: '€250–€450' },
                  { tier: 'orange', km: '120.000 km', action: 'Zahnriemen, Spannrolle & Wasserpumpe wechseln', cost: '€480–€690', ifIgnored: 'Riemenriss verbiegt Ventile', damageCost: '€1.800–€2.900' },
                  { tier: 'orange', km: '150.000 km', action: 'Vorderfedern, Querlenkerbuchsen & Lenkspindel', cost: '€390–€620', ifIgnored: 'Poltern & HU-Mangel', damageCost: '€800–€1.200' },
                  { tier: 'red', km: '180.000 km', action: 'Kupplungssatz & Trommelbremsen hinten erneuern', cost: '€520–€780', ifIgnored: 'Kupplungsrutschen / Bremsleistung', damageCost: '€950–€1.400' },
                  { tier: 'red', km: '220.000 km', action: 'Katalysator, Flexrohr & Dämpfer-Revision', cost: '€650–€1.050', ifIgnored: 'AU-Mangel & schwammiges Fahrwerk', damageCost: '€1.200–€1.900' }
                ]
              },
              ru: {
                headline: 'Сверхнадёжный 1.25L Duratec — лучший выбор среди Fiesta JA8',
                strengths: ['Нет турбины, двухмассового маховика и мокрого ремня ГРМ.', 'Ровный 4-цилиндровый мотор отлично переносит короткие городские поездки.'],
                watchouts: ['Сухой ремень ГРМ с помпой требует замены раз в 160 000 км или 8–10 лет.', 'Протекающие форсунки омывателя могут заливать свечные колодцы.'],
                beforeYouBuy: ['Убедитесь, что есть документы о замене сухого ремня ГРМ и помпы.', 'Осмотрите маслозаливную крышку и бачок антифриза.', 'Проверьте ровный холодный запуск без троения.'],
                highMileage: [
                  { tier: 'yellow', km: '45 000 км', action: 'Свечи зажигания, фильтр и ежегодная замена масла 5W-30', cost: '€150–€210', ifIgnored: 'Пропуски зажигания и вялая тяга', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '80 000 км', action: 'Проверка уплотнений форсунок омывателя и катушки', cost: '€80–€160', ifIgnored: 'Вода в свечных колодцах', damageCost: '€250–€450' },
                  { tier: 'orange', km: '120 000 км', action: 'Замена сухого ремня ГРМ, ролика и помпы', cost: '€480–€690', ifIgnored: 'Обрыв ремня и загиб клапанов', damageCost: '€1 800–€2 900' },
                  { tier: 'orange', km: '150 000 км', action: 'Передние пружины, сайлентблоки и карданчик руля', cost: '€390–€620', ifIgnored: 'Стуки и провал техосмотра', damageCost: '€800–€1 200' },
                  { tier: 'red', km: '180 000 км', action: 'Комплект сцепления и ревизия задних барабанов', cost: '€520–€780', ifIgnored: 'Пробуксовка сцепления', damageCost: '€950–€1 400' },
                  { tier: 'red', km: '220 000 км', action: 'Катализатор, гофра выхлопа и амортизаторы', cost: '€650–€1 050', ifIgnored: 'Ошибка экологии и раскачка', damageCost: '€1 200–€1 900' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Simple iB5', '5-Speed Manual'], de: ['Einfache iB5', '5-Gang-Schalter'], ru: ['Простая iB5', '5-ст. МКПП'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Galvanized Shell', 'Watch Springs'], de: ['Verzinkte Basis', 'Federn prüfen'], ru: ['Оцинкованный кузов', 'Пружины'] } },
          electronicsReliability: { score: 7.9, badges: { en: ['Simple Bus', 'Low Fault Rate'], de: ['Einfaches Bordnetz', 'Wenig Fehler'], ru: ['Простая сеть', 'Минимум сбоев'] } },
          rideNoiseComfort: { score: 6.4, badges: { en: ['Supple Chassis', 'High Hwy Revs'], de: ['Geschmeidig', 'Hohe Drehzahl'], ru: ['Мягкое шасси', 'Шум на трассе'] } },
          interiorQualityFeatures: { score: 6.5, badges: { en: ['Soft-Touch Dash', 'Busy Keypad'], de: ['Soft-Touch oben', 'Viele Tasten'], ru: ['Мягкий верх', 'Много кнопок'] } },
          visibilityManeuverability: { score: 7.6, badges: { en: ['10.1 m Circle', 'Compact 3.97 m'], de: ['10,1 m Wendekreis', 'Kompakte 3,97 m'], ru: ['Разворот 10,1 м', 'Длина 3,97 м'] } },
          safetyProtection: { score: 7.6, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Knee', '2× ISOFIX'], de: ['Knapper Fond', '2× ISOFIX'], ru: ['Тесный ряд', '2× ISOFIX'] } },
          interiorBootSpace: { score: 5.3, badges: { en: ['290 L Boot', '974 L Folded'], de: ['290 L Kofferraum', '974 L geklappt'], ru: ['Багажник 290 л', '974 л слож.'] } },
          payloadTowing: { score: 3.2, badges: { en: ['460 kg Payload', '0 kg Towing'], de: ['460 kg Zuladung', '0 kg Anhängelast'], ru: ['460 кг нагр.', 'Без прицепа'] } },
          accelerationOvertaking: { score: 3.7, badges: { en: ['13.3s 0–100', '168 km/h Top'], de: ['13,3s 0–100', '168 km/h Spitze'], ru: ['13,3с до 100', '168 км/ч'] } },
          midRangeTorquePassing: { score: 3.7, badges: { en: ['114 Nm @ 4,200', 'Needs Revs'], de: ['114 Nm @ 4.200', 'Braucht Drehzahl'], ru: ['114 Н·м @ 4 200', 'Любит обороты'] } },
          handlingAgility: { score: 8.3, badges: { en: ['Class-Best Feel', 'Light 1,055 kg'], de: ['Top-Handling', 'Leicht 1.055 kg'], ru: ['Лучшее шасси', 'Вес 1 055 кг'] } },
          brakingPerformance: { score: 7.4, badges: { en: ['~36.5 m Stop', 'Drum Rear'], de: ['~36,5 m Bremsweg', 'Trommel hinten'], ru: ['~36,5 м стоп', 'Барабаны сзади'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '42 L · ~680 km'], de: ['5,8–6,6 L/100km', '42 L · ~680 km'], ru: ['5,8–6,6 л/100 км', '42 л · ~680 км'] } },
          taxInsuranceNorm: { score: 8.6, badges: { en: ['Euro 5/6 · 1.25L', 'Very Low Tax'], de: ['Euro 5/6 · 1.25L', 'Sehr günstig'], ru: ['Euro 5/6 · 1.25L', 'Минимум налога'] } },
          maintenanceRepairCosts: {
            score: 8.9,
            badges: { en: ['€480–690 Belt', 'Cheap Parts'], de: ['480–690 € Riemen', 'Günstige Teile'], ru: ['Ремень €480–690', 'Дешёвые части'] },
            repairGuide: {
              routine: [
                { when: { en: '160,000 km / 8–10 yrs', de: '160.000 km / 8–10 Jahre', ru: '160 000 км / 8–10 лет' }, action: { en: 'Dry timing belt kit, tensioner & water pump', de: 'Trockener Zahnriemen, Spannrolle & Wasserpumpe', ru: 'Комплект сухого ремня ГРМ, ролик и помпа' }, cost: '€480–€690' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Coolant flush & brake fluid replacement', de: 'Kühlmittel & Bremsflüssigkeit wechseln', ru: 'Замена антифриза и тормозной жидкости' }, cost: '€130–€190' }
              ],
              critical: [
                { when: { en: '80,000–140,000 km', de: '80.000–140.000 km', ru: '80–140 тыс. км' }, action: { en: 'Leaking windscreen washer jets flood spark plug wells', de: 'Undichte Spritzdüsen fluten Zündkerzenschächte', ru: 'Протекающие форсунки омывателя заливают колодцы' }, cost: '€120–€260', risk: { en: 'Corroded coils & misfires', de: 'Korrodierte Zündspulen & Aussetzer', ru: 'Окисление катушек и троение' }, damage: '€350–€550' },
                { when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' }, action: { en: 'Snapped front coil spring or worn steering shaft joint', de: 'Bruch Vorderachsfeder / Spiel Lenkspindel-Gelenk', ru: 'Лопнувшая пружина или люфт карданчика руля' }, cost: '€240–€420', risk: { en: 'Failed inspection & tyre damage', de: 'HU-Mangel & Reifenschaden', ru: 'Провал ТО и повреждение шины' }, damage: '€500–€850' }
              ]
            }
          },
          depreciationResale: { score: 7.1, badges: { en: ['High Demand', 'Safe Floor'], de: ['Hohe Nachfrage', 'Wertstabil'], ru: ['Высокий спрос', 'Стабильная цена'] } }
        }
      },
      {
        id: '1.4-duratec-96',
        defaultGearboxId: '5-mt-ib5',
        gearboxes: [
          { id: '5-mt-ib5', isDefault: true },
          {
            id: '4-at-4f27e',
            estUsedPrice: '€5,900',
            specOverrides: { sprint0100: '13.9 s', topSpeed: '166 km/h', realWorldFuel: '6.8–7.8 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 3.4, badges: { en: ['13.9s 0–100'], de: ['13,9s 0–100'], ru: ['13,9с до 100'] } }, efficiencyFuel: { score: 6.3, badges: { en: ['6.8–7.8 L/100km'], de: ['6,8–7,8 L/100km'], ru: ['6,8–7,8 л/100 км'] } } }
          }
        ],
        buyerFitGroup: 'duratec-na',
        dossierGroup: 'ja8-chassis',
        fuelType: 'petrol',
        hp: 96,
        drivetrain: 'FWD',
        engineBadge: '1.4L Duratec • 96 HP',
        engineSubLabel: { en: '1.4L 4-Cyl NA (10/2008–10/2012) • 5-MT / 4-AT • 128 Nm', de: '1.4L 4-Zyl. Sauger (10/2008–10/2012) • 5-Gang / 4-AT • 128 Nm', ru: '1.4L 4-цил. Атмосферник (10/2008–10/2012) • 5-МКПП / 4-АКПП • 128 Н·м' },
        originalMsrp: { en: '€15,400 New', de: '15.400 € Neu', ru: '€15 400 новый' },
        estUsedPrice: '€5,200',
        perkLabel: { en: 'Reliable Pre-FL • Optional 4-AT', de: 'Robuster Sauger • Optional 4-AT', ru: 'Надёжный дорест • Опция 4-АКПП' },
        remarkablePositives: {
          en: [
            'Proven dry-belt Duratec 4-cylinder lasts high mileage',
            'Optional 4F27E torque auto avoids dry-clutch faults',
            'Noticeably livelier than the 82 HP base unit',
            'Agile, fun supermini handling with low parts costs',
            'Five-star Euro NCAP safety with 7 airbags'
          ],
          de: [
            'Bewährter Duratec-Sauger mit trockenem Zahnriemen',
            'Optionale 4-AT-Wandlerautomatik ohne DKG-Probleme',
            'Spürbar agiler als der 82-PS-Basismotor',
            'Tolles Fahrgefühl bei sehr günstigen Teilekosten',
            '5-Sterne-Euro-NCAP-Wertung mit 7 Airbags'
          ],
          ru: [
            'Надёжный атмосферник Duratec с сухим ремнём ГРМ',
            'Опциональный гидроавтомат 4F27E без проблем робота',
            'Заметно бодрее базового 82-сильного мотора',
            'Азартная управляемость и недорогие запчасти',
            '5 звёзд Euro NCAP и 7 подушек безопасности'
          ]
        },
        notableNegatives: {
          en: [
            'Pre-facelift only — older SYNC-free cabin buttons',
            'Higher fuel burn than later 1.0L EcoBoost turbos',
            '4-speed auto raises motorway revs and consumption',
            'Tight rear knee room and compact 290 L boot',
            'Front springs and steering shaft joint wear early'
          ],
          de: [
            'Nur Vor-Facelift mit älterem Cockpit-Layout',
            'Höherer Verbrauch als spätere 1.0L EcoBoost',
            '4-Stufen-Automatik kostet auf der Autobahn Sprit',
            'Knapper Fond und kleiner 290-L-Kofferraum',
            'Vorderfedern und Lenkspindel-Gelenk anfällig'
          ],
          ru: [
            'Только дорестайлинг со старой мультимедиа',
            'Расход выше, чем у поздних турбомоторов 1.0 EcoBoost',
            '4-ст. автомат повышает расход и шум на трассе',
            'Тесный второй ряд и багажник 290 л',
            'Быстрый износ пружин и карданчика руля'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L Duratec (SPJA / SPJC)', de: '1.4L Duratec (SPJA / SPJC)', ru: '1.4L Duratec (SPJA / SPJC)' },
          forcedInduction: '@na',
          injection: '@port',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '900 kg',
          sprint0100: '12.2 s',
          topSpeed: '175 km/h',
          peakTorque: '128 Nm @ 4,200 rpm',
          passingPunch: { en: 'Smooth · Likes Mid-High Revs', de: 'Linear · Braucht Drehzahl', ru: 'Ровная · Любит обороты' },
          realWorldFuel: '6.2–7.1 L/100km',
          tankRange: '42 L · ~630 km',
          euroNorm: 'Euro 4 / 5',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierVeryLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.6,
            badges: { en: ['Dry Belt NA', 'Proven Block'], de: ['Trockener Riemen', 'Bewährter Block'], ru: ['Сухой ремень', 'Проверенный блок'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L Duratec Zetec-SE I4', de: '1.4L Duratec Zetec-SE R4', ru: '1.4L Duratec Zetec-SE R4' } },
                  { k: 'engineCode', v: 'SPJA / SPJC' },
                  { k: 'displacement', v: '1,388 cc' },
                  { k: 'cylinders', v: '4 / 16V' },
                  { k: 'output', v: '71 kW / 96 PS' },
                  { k: 'fuelTiming', v: { en: 'Petrol · Dry Timing Belt', de: 'Benzin · Trockener Zahnriemen', ru: 'Бензин · Сухой ремень ГРМ' } }
                ],
                note: { en: 'Same rock-solid Zetec-SE family as the 1.25L with extra displacement and torque.', de: 'Gleiche robuste Zetec-SE-Familie wie der 1.25er mit etwas mehr Hubraum und Zugkraft.', ru: 'Та же надёжная серия Zetec-SE, что и 1.25L, но с дополнительным моментом.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Robust 1.4L Duratec — Ideal If You Want A Simple Automatic Fiesta',
                strengths: ['Proven port-injected 4-cylinder with zero turbo or wet-belt risks.', 'Only JA8 engine offering a durable hydraulic torque-converter automatic.'],
                watchouts: ['Dry timing belt and water pump due every 160,000 km or 8–10 years.', 'Washer-jet leaks can drip water into the spark plug wells.'],
                beforeYouBuy: ['Confirm timing belt and water pump replacement date.', 'Inspect plug wells and ignition coil for moisture.', 'If buying the 4-AT, check smooth warm shifting between gears.'],
                highMileage: [
                  { tier: 'yellow', km: '45,000 km', action: 'Spark plugs & annual 5W-30 oil service', cost: '€150–€210', ifIgnored: 'Rough idle & higher consumption', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '80,000 km', action: 'Washer-jet seals & coil pack check', cost: '€80–€160', ifIgnored: 'Misfires from damp plug wells', damageCost: '€250–€450' },
                  { tier: 'orange', km: '120,000 km', action: 'Dry timing belt + tensioner + water pump kit', cost: '€480–€690', ifIgnored: 'Snapped belt ruins cylinder head', damageCost: '€1,800–€2,900' },
                  { tier: 'orange', km: '150,000 km', action: 'Front coil springs & steering column joint', cost: '€390–€620', ifIgnored: 'Clunks & failed inspection', damageCost: '€800–€1,200' },
                  { tier: 'red', km: '180,000 km', action: 'Clutch kit (5-MT) or ATF flush (4-AT)', cost: '€520–€780', ifIgnored: 'Slipping or harsh shifts', damageCost: '€950–€1,600' },
                  { tier: 'red', km: '220,000 km', action: 'Catalytic converter & damper overhaul', cost: '€650–€1,050', ifIgnored: 'Emissions fail & loose ride', damageCost: '€1,200–€1,900' }
                ]
              },
              de: {
                headline: 'Robuster 1.4L Duratec — beste Wahl für eine einfache Automatik-Fiesta',
                strengths: ['Bewährter Saugrohreinspritzer ohne Turbo- oder Ölbad-Riemen-Risiko.', 'Einziger JA8-Motor mit klassischer, haltbarer Wandlerautomatik (4-AT).'],
                watchouts: ['Trockener Zahnriemen und Wasserpumpe alle 160.000 km / 8–10 Jahre fällig.', 'Undichte Spritzdüsen können Zündkerzenschächte befeuchten.'],
                beforeYouBuy: ['Datum des letzten Zahnriemen- und Wasserpumpenwechsels prüfen.', 'Zündkerzenschächte auf Feuchtigkeit checken.', 'Bei der 4-AT auf weiche Schaltvorgänge im warmen Zustand achten.'],
                highMileage: [
                  { tier: 'yellow', km: '45.000 km', action: 'Zündkerzen & jährlicher 5W-30 Ölwechsel', cost: '€150–€210', ifIgnored: 'Unrunder Lauf & Mehrverbrauch', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '80.000 km', action: 'Waschdüsen-Dichtungen & Zündspule prüfen', cost: '€80–€160', ifIgnored: 'Feuchtigkeit sorgt für Aussetzer', damageCost: '€250–€450' },
                  { tier: 'orange', km: '120.000 km', action: 'Zahnriemen, Spannrolle & Wasserpumpe wechseln', cost: '€480–€690', ifIgnored: 'Riemenriss zerstört Ventile', damageCost: '€1.800–€2.900' },
                  { tier: 'orange', km: '150.000 km', action: 'Vorderfedern & Lenkspindel-Gelenk prüfen', cost: '€390–€620', ifIgnored: 'Poltern & HU-Mangel', damageCost: '€800–€1.200' },
                  { tier: 'red', km: '180.000 km', action: 'Kupplungssatz (5-Gang) / ATF-Service (4-AT)', cost: '€520–€780', ifIgnored: 'Schlupf oder ruppiges Schalten', damageCost: '€950–€1.600' },
                  { tier: 'red', km: '220.000 km', action: 'Katalysator & Dämpfer-Revision', cost: '€650–€1.050', ifIgnored: 'AU-Mangel & schwammiges Fahrwerk', damageCost: '€1.200–€1.900' }
                ]
              },
              ru: {
                headline: 'Надёжный 1.4L Duratec — лучший вариант с простым автоматом',
                strengths: ['Простой атмосферник с сухим ремнём без турбин.', 'Единственный мотор JA8 с классическим гидроавтоматом 4-АКПП.'],
                watchouts: ['Сухой ремень ГРМ и помпа меняются раз в 160 000 км / 8–10 лет.', 'Течь форсунок омывателя заливает свечные колодцы.'],
                beforeYouBuy: ['Проверьте дату замены ремня ГРМ и помпы.', 'Осмотрите свечные колодцы на следы влаги.', 'На версии 4-АКПП проверьте плавность переключений на горячую.'],
                highMileage: [
                  { tier: 'yellow', km: '45 000 км', action: 'Свечи и ежегодное масло 5W-30', cost: '€150–€210', ifIgnored: 'Неровный холостой ход', damageCost: '€350–€600' },
                  { tier: 'yellow', km: '80 000 км', action: 'Уплотнения омывателей и катушка', cost: '€80–€160', ifIgnored: 'Пропуски зажигания от влаги', damageCost: '€250–€450' },
                  { tier: 'orange', km: '120 000 км', action: 'Замена ремня ГРМ, ролика и помпы', cost: '€480–€690', ifIgnored: 'Обрыв ремня и загиб клапанов', damageCost: '€1 800–€2 900' },
                  { tier: 'orange', km: '150 000 км', action: 'Передние пружины и карданчик руля', cost: '€390–€620', ifIgnored: 'Стуки и провал ТО', damageCost: '€800–€1 200' },
                  { tier: 'red', km: '180 000 км', action: 'Сцепление (5-МКПП) или ATF (4-АКПП)', cost: '€520–€780', ifIgnored: 'Рывки или пробуксовка', damageCost: '€950–€1 600' },
                  { tier: 'red', km: '220 000 км', action: 'Катализатор и амортизаторы', cost: '€650–€1 050', ifIgnored: 'Ошибка экологии и износ', damageCost: '€1 200–€1 900' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Simple iB5', 'Optional 4-AT'], de: ['Einfache iB5', 'Optional 4-AT'], ru: ['Простая iB5', 'Опция 4-АКПП'] } },
          buildQualityRust: { score: 7.3, badges: { en: ['Galvanized Shell', 'Watch Springs'], de: ['Verzinkte Basis', 'Federn prüfen'], ru: ['Оцинкованный кузов', 'Пружины'] } },
          electronicsReliability: { score: 7.8, badges: { en: ['Simple Bus', 'Low Fault Rate'], de: ['Einfaches Bordnetz', 'Wenig Fehler'], ru: ['Простая сеть', 'Минимум сбоев'] } },
          rideNoiseComfort: { score: 6.4, badges: { en: ['Supple Chassis', '5-MT Hwy Revs'], de: ['Geschmeidig', 'Kurze 5-Gang'], ru: ['Мягкое шасси', 'Шум на трассе'] } },
          interiorQualityFeatures: { score: 6.3, badges: { en: ['Pre-FL Cabin', 'Busy Keypad'], de: ['Vor-Facelift', 'Viele Tasten'], ru: ['Дорест салон', 'Много кнопок'] } },
          visibilityManeuverability: { score: 7.6, badges: { en: ['10.1 m Circle', 'Compact 3.97 m'], de: ['10,1 m Wendekreis', 'Kompakte 3,97 m'], ru: ['Разворот 10,1 м', 'Длина 3,97 м'] } },
          safetyProtection: { score: 7.5, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Knee', '2× ISOFIX'], de: ['Knapper Fond', '2× ISOFIX'], ru: ['Тесный ряд', '2× ISOFIX'] } },
          interiorBootSpace: { score: 5.3, badges: { en: ['290 L Boot', '974 L Folded'], de: ['290 L Kofferraum', '974 L geklappt'], ru: ['Багажник 290 л', '974 л слож.'] } },
          payloadTowing: { score: 5.7, badges: { en: ['460 kg Payload', '900 kg Tow'], de: ['460 kg Zuladung', '900 kg Anhängelast'], ru: ['460 кг нагр.', '900 кг прицеп'] } },
          accelerationOvertaking: { score: 4.5, badges: { en: ['12.2s 0–100', '175 km/h Top'], de: ['12,2s 0–100', '175 km/h Spitze'], ru: ['12,2с до 100', '175 км/ч'] } },
          midRangeTorquePassing: { score: 3.9, badges: { en: ['128 Nm @ 4,200', 'Smooth Pull'], de: ['128 Nm @ 4.200', 'Linearer Zug'], ru: ['128 Н·м @ 4 200', 'Ровная тяга'] } },
          handlingAgility: { score: 8.3, badges: { en: ['Class-Best Feel', 'Light 1,060 kg'], de: ['Top-Handling', 'Leicht 1.060 kg'], ru: ['Лучшее шасси', 'Вес 1 060 кг'] } },
          brakingPerformance: { score: 7.4, badges: { en: ['~36.5 m Stop', 'Drum Rear'], de: ['~36,5 m Bremsweg', 'Trommel hinten'], ru: ['~36,5 м стоп', 'Барабаны сзади'] } },
          efficiencyFuel: { score: 7.0, badges: { en: ['6.2–7.1 L/100km', '42 L · ~630 km'], de: ['6,2–7,1 L/100km', '42 L · ~630 km'], ru: ['6,2–7,1 л/100 км', '42 л · ~630 км'] } },
          taxInsuranceNorm: { score: 8.2, badges: { en: ['Euro 4/5 · 1.4L', 'Low Tax'], de: ['Euro 4/5 · 1.4L', 'Günstige Steuer'], ru: ['Euro 4/5 · 1.4L', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 8.8,
            badges: { en: ['€480–690 Belt', 'Cheap Parts'], de: ['480–690 € Riemen', 'Günstige Teile'], ru: ['Ремень €480–690', 'Дешёвые части'] },
            repairGuide: {
              routine: [
                { when: { en: '160,000 km / 8–10 yrs', de: '160.000 km / 8–10 Jahre', ru: '160 000 км / 8–10 лет' }, action: { en: 'Dry timing belt kit, tensioner & water pump', de: 'Trockener Zahnriemen, Spannrolle & Wasserpumpe', ru: 'Комплект сухого ремня ГРМ, ролик и помпа' }, cost: '€480–€690' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Coolant flush & brake fluid replacement', de: 'Kühlmittel & Bremsflüssigkeit wechseln', ru: 'Замена антифриза и тормозной жидкости' }, cost: '€130–€190' }
              ],
              critical: [
                { when: { en: '80,000–140,000 km', de: '80.000–140.000 km', ru: '80–140 тыс. км' }, action: { en: 'Leaking windscreen washer jets flood spark plug wells', de: 'Undichte Spritzdüsen fluten Zündkerzenschächte', ru: 'Протекающие форсунки омывателя заливают колодцы' }, cost: '€120–€260', risk: { en: 'Corroded coils & misfires', de: 'Korrodierte Zündspulen & Aussetzer', ru: 'Окисление катушек и троение' }, damage: '€350–€550' }
              ]
            }
          },
          depreciationResale: { score: 7.1, badges: { en: ['Pre-FL Age', 'Steady Value'], de: ['Älteres Modell', 'Solider Restwert'], ru: ['Возраст дорест', 'Стабильная цена'] } }
        }
      },
      {
        id: '1.6-tivct-120',
        defaultGearboxId: '5-mt-ib5',
        gearboxes: [{ id: '5-mt-ib5', isDefault: true }],
        buyerFitGroup: 'duratec-na',
        dossierGroup: 'ja8-chassis',
        fuelType: 'petrol',
        hp: 120,
        drivetrain: 'FWD',
        engineBadge: '1.6L Ti-VCT • 120 HP',
        engineSubLabel: { en: '1.6L 4-Cyl NA (10/2008–10/2012) • 5-MT • 152 Nm', de: '1.6L 4-Zyl. Sauger (10/2008–10/2012) • 5-Gang • 152 Nm', ru: '1.6L 4-цил. Атмосферник (10/2008–10/2012) • 5-МКПП • 152 Н·м' },
        originalMsrp: { en: '€17,200 New', de: '17.200 € Neu', ru: '€17 200 новый' },
        estUsedPrice: '€6,100',
        perkLabel: { en: 'Lively NA Sport • Dry Timing Belt', de: 'Drehfreudiger Sport-Sauger • Trockenriemen', ru: 'Живой атмосферник • Сухой ремень' },
        remarkablePositives: {
          en: [
            'Eager 9.9s sprint from a reliable naturally aspirated 1.6',
            'Simple dry timing belt avoids wet-belt oil anxiety',
            'Sport trim pairing delivers standout B-road agility',
            'Zero turbo, DMF, or direct-injection carbon buildup',
            'Five-star Euro NCAP safety with 7 airbags'
          ],
          de: [
            'Spritzige 9,9 s auf 100 km/h ohne Turbo-Komplexität',
            'Trockener Zahnriemen ohne Ölbad-Risiko',
            'Sport-Abstimmung bietet starkes Kurvenhandling',
            'Kein Turbo, kein ZMS und keine Einlassventil-Verkokung',
            '5-Sterne-Euro-NCAP-Wertung mit 7 Airbags'
          ],
          ru: [
            'Бодрый разгон 9,9 с до 100 км/ч без турбины',
            'Сухой ремень ГРМ без проблем мокрого ремня',
            'Отличная управляемость в версии Sport',
            'Нет турбины, двухмассового маховика и нагара клапанов',
            '5 звёзд Euro NCAP и 7 подушек безопасности'
          ]
        },
        notableNegatives: {
          en: [
            'High fuel consumption (~6.9 L/100km) for a small car',
            'Pre-facelift only — rarer on the German used market',
            '5-speed manual revs busy on autobahn cruises',
            'Tight rear legroom and compact 290 L boot',
            'Ti-VCT cam phasers can rattle on high-mile cold starts'
          ],
          de: [
            'Hoher Verbrauch (~6,9 L/100km) für einen Kleinwagen',
            'Nur Vor-Facelift und seltener am Gebrauchtmarkt',
            'Hohe Drehzahl im 5. Gang auf der Autobahn',
            'Knappe Kniefreiheit hinten und 290-L-Kofferraum',
            'Ti-VCT-Nockenwellenversteller klappern kalt gelegentlich'
          ],
          ru: [
            'Повышенный расход (~6,9 л/100 км) для субкомпакта',
            'Только дорестайлинг и редкий гость на рынке',
            'Высокие обороты на 5-й передаче по трассе',
            'Тесно сзади и скромный багажник 290 л',
            'Фазовращатели Ti-VCT иногда стучат на холодную'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L Ti-VCT (HXJA / HXJB)', de: '1.6L Ti-VCT (HXJA / HXJB)', ru: '1.6L Ti-VCT (HXJA / HXJB)' },
          forcedInduction: '@na',
          injection: '@port',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '900 kg',
          sprint0100: '9.9 s',
          topSpeed: '193 km/h',
          peakTorque: '152 Nm @ 4,050 rpm',
          passingPunch: { en: 'Eager Top-End Pull', de: 'Drehfreudig obenherum', ru: 'Бодрый на верхах' },
          realWorldFuel: '6.5–7.4 L/100km',
          tankRange: '42 L · ~600 km',
          euroNorm: 'Euro 4 / 5',
          taxInsurance: '@tierLow',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.3,
            badges: { en: ['Dry Belt NA', 'Ti-VCT Phasers'], de: ['Trockener Riemen', 'Ti-VCT Versteller'], ru: ['Сухой ремень', 'Фазовращатели'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L Ti-VCT Sigma I4', de: '1.6L Ti-VCT Sigma R4', ru: '1.6L Ti-VCT Sigma R4' } },
                  { k: 'engineCode', v: 'HXJA / HXJB / RVJA' },
                  { k: 'displacement', v: '1,596 cc' },
                  { k: 'cylinders', v: '4 / 16V' },
                  { k: 'output', v: '88 kW / 120 PS' },
                  { k: 'fuelTiming', v: { en: 'Petrol · Dry Timing Belt', de: 'Benzin · Trockener Zahnriemen', ru: 'Бензин · Сухой ремень ГРМ' } }
                ],
                note: { en: 'Variable cam timing boosts mid-range and top-end power without adding a turbocharger.', de: 'Variable Nockenwellensteuerung für agilere Leistungsabgabe ohne Turbolader.', ru: 'Двойной фазорегулятор Ti-VCT даёт хороший отклик без турбины.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Fun Old-School 1.6L Ti-VCT — Reliable With Fresh Timing Belt',
                strengths: ['Strong durability with zero turbo or wet-belt failure risks.', 'Engaging free-revving character suits the Fiesta chassis beautifully.'],
                watchouts: ['Listen for a brief diesel-like rattle from Ti-VCT cam phasers on cold start.', 'Dry timing belt and water pump due every 160,000 km or 8–10 years.'],
                beforeYouBuy: ['Start dead cold and listen for cam-phaser chatter during the first 3 seconds.', 'Confirm dry timing belt + water pump receipt.', 'Check for oil sweating around the valve cover gasket.'],
                highMileage: [
                  { tier: 'yellow', km: '45,000 km', action: 'Spark plugs & annual 5W-30 oil service', cost: '€160–€220', ifIgnored: 'Sluggish response & varnish', damageCost: '€400–€650' },
                  { tier: 'yellow', km: '90,000 km', action: 'VCT solenoid & valve cover gasket check', cost: '€140–€260', ifIgnored: 'Oil leaks & check-engine light', damageCost: '€380–€650' },
                  { tier: 'orange', km: '120,000 km', action: 'Dry timing belt + tensioner + water pump kit', cost: '€520–€740', ifIgnored: 'Snapped belt bends valves', damageCost: '€1,900–€3,100' },
                  { tier: 'orange', km: '150,000 km', action: 'Ti-VCT cam phasers if rattling on cold start', cost: '€550–€880', ifIgnored: 'Noisy idle & power loss', damageCost: '€950–€1,400' },
                  { tier: 'red', km: '180,000 km', action: 'Clutch kit & front wishbone bushes', cost: '€560–€840', ifIgnored: 'Slip or sloppy turn-in', damageCost: '€1,000–€1,500' },
                  { tier: 'red', km: '220,000 km', action: 'Catalytic converter & sport dampers', cost: '€680–€1,100', ifIgnored: 'Emissions fail & harsh ride', damageCost: '€1,300–€2,000' }
                ]
              },
              de: {
                headline: 'Lebendiger 1.6L Ti-VCT — robust bei gepflegtem Zahnriemen',
                strengths: ['Hohe Zuverlässigkeit ohne Turbo- oder Ölbad-Riemen-Risiko.', 'Drehfreudiger Charakter passt hervorragend zum agilen Fahrwerk.'],
                watchouts: ['Beim Kaltstart auf kurzes Rasseln der Ti-VCT-Nockenwellenversteller achten.', 'Trockener Zahnriemen und Wasserpumpe alle 160.000 km / 8–10 Jahre fällig.'],
                beforeYouBuy: ['Kaltstart auf 2–3 Sekunden langes Versteller-Klackern prüfen.', 'Nachweis über letzten Zahnriemenwechsel kontrollieren.', 'Ventildeckeldichtung auf Ölfeuchtigkeit prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '45.000 km', action: 'Zündkerzen & jährlicher 5W-30 Ölwechsel', cost: '€160–€220', ifIgnored: 'Träge Gasannahme & Ablagerungen', damageCost: '€400–€650' },
                  { tier: 'yellow', km: '90.000 km', action: 'VCT-Steuerventile & Ventildeckeldichtung prüfen', cost: '€140–€260', ifIgnored: 'Ölaustritt & Motorkontrollleuchte', damageCost: '€380–€650' },
                  { tier: 'orange', km: '120.000 km', action: 'Zahnriemen, Spannrolle & Wasserpumpe wechseln', cost: '€520–€740', ifIgnored: 'Riemenriss zerstört Ventile', damageCost: '€1.900–€3.100' },
                  { tier: 'orange', km: '150.000 km', action: 'Ti-VCT-Versteller bei Kaltstart-Rasseln erneuern', cost: '€550–€880', ifIgnored: 'Leistungsverlust & lauter Lauf', damageCost: '€950–€1.400' },
                  { tier: 'red', km: '180.000 km', action: 'Kupplungssatz & Querlenkerlager vorn', cost: '€560–€840', ifIgnored: 'Schlupf & schwammige Lenkung', damageCost: '€1.000–€1.500' },
                  { tier: 'red', km: '220.000 km', action: 'Katalysator & Sportdämpfer erneuern', cost: '€680–€1.100', ifIgnored: 'AU-Mangel & poltriges Fahrwerk', damageCost: '€1.300–€2.000' }
                ]
              },
              ru: {
                headline: 'Живой 1.6L Ti-VCT — надёжный вариант со свежим ремнём ГРМ',
                strengths: ['Высокий ресурс без турбины и мокрого ремня.', 'Крутильный характер отлично раскрывает шасси Fiesta.'],
                watchouts: ['При холодном пуске прислушайтесь к треску фазовращателей Ti-VCT.', 'Сухой ремень ГРМ с помпой меняется раз в 160 000 км / 8–10 лет.'],
                beforeYouBuy: ['Запустите холодный мотор и послушайте первые 3 секунды.', 'Проверьте документы о замене ремня ГРМ.', 'Осмотрите прокладку клапанной крышки на подтёки.'],
                highMileage: [
                  { tier: 'yellow', km: '45 000 км', action: 'Свечи и ежегодное масло 5W-30', cost: '€160–€220', ifIgnored: 'Потеря отклика и отложения', damageCost: '€400–€650' },
                  { tier: 'yellow', km: '90 000 км', action: 'Клапаны VCT и прокладка клапанной крышки', cost: '€140–€260', ifIgnored: 'Течи масла и ошибка двигателя', damageCost: '€380–€650' },
                  { tier: 'orange', km: '120 000 км', action: 'Комплект сухого ремня ГРМ и помпа', cost: '€520–€740', ifIgnored: 'Обрыв ремня и загиб клапанов', damageCost: '€1 900–€3 100' },
                  { tier: 'orange', km: '150 000 км', action: 'Фазовращатели Ti-VCT при стуке на холодную', cost: '€550–€880', ifIgnored: 'Потеря мощности и шум', damageCost: '€950–€1 400' },
                  { tier: 'red', km: '180 000 км', action: 'Сцепление и сайлентблоки передних рычагов', cost: '€560–€840', ifIgnored: 'Пробуксовка и люфты', damageCost: '€1 000–€1 500' },
                  { tier: 'red', km: '220 000 км', action: 'Катализатор и амортизаторы', cost: '€680–€1 100', ifIgnored: 'Ошибка экологии и жёсткость', damageCost: '€1 300–€2 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['Simple iB5', '5-Speed Manual'], de: ['Einfache iB5', '5-Gang-Schalter'], ru: ['Простая iB5', '5-ст. МКПП'] } },
          buildQualityRust: { score: 7.3, badges: { en: ['Galvanized Shell', 'Watch Springs'], de: ['Verzinkte Basis', 'Federn prüfen'], ru: ['Оцинкованный кузов', 'Пружины'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Simple Bus', 'Low Fault Rate'], de: ['Einfaches Bordnetz', 'Wenig Fehler'], ru: ['Простая сеть', 'Минимум сбоев'] } },
          rideNoiseComfort: { score: 6.2, badges: { en: ['Sport Bias', '5-MT Hwy Revs'], de: ['Straffer abgestimmt', 'Kurze 5-Gang'], ru: ['Спорт-настройка', 'Шум на трассе'] } },
          interiorQualityFeatures: { score: 6.4, badges: { en: ['Pre-FL Cabin', 'Sport Trim'], de: ['Vor-Facelift', 'Sport-Ausstattung'], ru: ['Дорест салон', 'Версия Sport'] } },
          visibilityManeuverability: { score: 7.6, badges: { en: ['10.1 m Circle', 'Compact 3.97 m'], de: ['10,1 m Wendekreis', 'Kompakte 3,97 m'], ru: ['Разворот 10,1 м', 'Длина 3,97 м'] } },
          safetyProtection: { score: 7.5, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Knee', '2× ISOFIX'], de: ['Knapper Fond', '2× ISOFIX'], ru: ['Тесный ряд', '2× ISOFIX'] } },
          interiorBootSpace: { score: 5.3, badges: { en: ['290 L Boot', '974 L Folded'], de: ['290 L Kofferraum', '974 L geklappt'], ru: ['Багажник 290 л', '974 л слож.'] } },
          payloadTowing: { score: 5.7, badges: { en: ['460 kg Payload', '900 kg Tow'], de: ['460 kg Zuladung', '900 kg Anhängelast'], ru: ['460 кг нагр.', '900 кг прицеп'] } },
          accelerationOvertaking: { score: 6.1, badges: { en: ['9.9s 0–100', '193 km/h Top'], de: ['9,9s 0–100', '193 km/h Spitze'], ru: ['9,9с до 100', '193 км/ч'] } },
          midRangeTorquePassing: { score: 4.3, badges: { en: ['152 Nm @ 4,050', 'Free-Revving'], de: ['152 Nm @ 4.050', 'Drehfreudig'], ru: ['152 Н·м @ 4 050', 'Любит обороты'] } },
          handlingAgility: { score: 8.5, badges: { en: ['Sport Chassis', 'Direct EPAS'], de: ['Sport-Abstimmung', 'Direkte Lenkung'], ru: ['Спорт-шасси', 'Точный руль'] } },
          brakingPerformance: { score: 7.4, badges: { en: ['~36.0 m Stop', 'Drum Rear'], de: ['~36,0 m Bremsweg', 'Trommel hinten'], ru: ['~36,0 м стоп', 'Барабаны сзади'] } },
          efficiencyFuel: { score: 6.6, badges: { en: ['6.5–7.4 L/100km', '42 L · ~600 km'], de: ['6,5–7,4 L/100km', '42 L · ~600 km'], ru: ['6,5–7,4 л/100 км', '42 л · ~600 км'] } },
          taxInsuranceNorm: { score: 7.7, badges: { en: ['Euro 4/5 · 1.6L', 'Moderate Class'], de: ['Euro 4/5 · 1.6L', 'Mäßige Klasse'], ru: ['Euro 4/5 · 1.6L', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 8.3,
            badges: { en: ['€520–740 Belt', 'Simple NA'], de: ['520–740 € Riemen', 'Einfacher Sauger'], ru: ['Ремень €520–740', 'Простой ДВС'] },
            repairGuide: {
              routine: [
                { when: { en: '160,000 km / 8–10 yrs', de: '160.000 km / 8–10 Jahre', ru: '160 000 км / 8–10 лет' }, action: { en: 'Dry timing belt kit, tensioner & water pump', de: 'Trockener Zahnriemen, Spannrolle & Wasserpumpe', ru: 'Комплект сухого ремня ГРМ, ролик и помпа' }, cost: '€520–€740' }
              ],
              critical: [
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'Ti-VCT intake/exhaust cam phaser rattle on cold start', de: 'Ti-VCT-Nockenwellenversteller klappern beim Kaltstart', ru: 'Стук фазовращателей Ti-VCT при холодном пуске' }, cost: '€550–€880', risk: { en: 'Power loss & check-engine light', de: 'Leistungsverlust & Kontrollleuchte', ru: 'Потеря тяги и ошибка двигателя' }, damage: '€950–€1,400' }
              ]
            }
          },
          depreciationResale: { score: 7.1, badges: { en: ['Rare Sport NA', 'Enthusiast Bid'], de: ['Seltener Sauger', 'Gute Nachfrage'], ru: ['Редкий атмосферник', 'Стойкая цена'] } }
        }
      },
      {
        id: '1.0-tivct-80',
        defaultGearboxId: '5-mt-ib5',
        gearboxes: [{ id: '5-mt-ib5', isDefault: true }],
        buyerFitGroup: 'tivct-10',
        dossierGroup: 'ja8-chassis',
        fuelType: 'petrol',
        hp: 80,
        drivetrain: 'FWD',
        engineBadge: '1.0L Ti-VCT • 80 HP',
        engineSubLabel: { en: '1.0L 3-Cyl NA (11/2012–04/2017) • 5-MT • 105 Nm', de: '1.0L 3-Zyl. Sauger (11/2012–04/2017) • 5-Gang • 105 Nm', ru: '1.0L 3-цил. Атмосферник (11/2012–04/2017) • 5-МКПП • 105 Н·м' },
        originalMsrp: { en: '€14,950 New', de: '14.950 € Neu', ru: '€14 950 новый' },
        estUsedPrice: '€5,800',
        perkLabel: { en: 'Frugal Facelift City • Wet Belt Check', de: 'Sparsamer Facelift-Sauger • Ölbad-Riemen', ru: 'Экономичный рестайлинг • Мокрый ремень' },
        remarkablePositives: {
          en: [
            'Very low Euro 5/6 road tax and cheap insurance',
            'Light 5.0–5.9 L/100km urban fuel consumption',
            'Facelift exterior refresh with sharper grille & trim',
            'Agile city steering and 10.1 m turning circle',
            'Five-star Euro NCAP safety with 7 airbags'
          ],
          de: [
            'Sehr günstige Euro-5/6-Kfz-Steuer und Versicherung',
            'Sparsame 5,0–5,9 L/100km im ruhigen Stadtbetrieb',
            'Modernes Facelift mit frischer Front und Optik',
            'Handlicher 10,1-m-Wendekreis und direkte Lenkung',
            '5-Sterne-Euro-NCAP-Wertung mit 7 Airbags'
          ],
          ru: [
            'Очень низкий налог Euro 5/6 и дешёвая страховка',
            'Скромный расход 5,0–5,9 л/100 км в городе',
            'Обновлённый дизайн рестайлинга с новой решёткой',
            'Юркий разворот 10,1 м и точный руль',
            '5 звёзд Euro NCAP и 7 подушек безопасности'
          ]
        },
        notableNegatives: {
          en: [
            'Shares the oil-bathed wet timing belt of the EcoBoost',
            'Slow 14.9s sprint struggles on fast motorway merges',
            'Mandatory WSS-M2C948-B 5W-20 oil raises service risk',
            'Wet belt replacement costs €1,100–€1,650 on a base car',
            'Tight rear legroom and compact 290 L boot'
          ],
          de: [
            'Hat ebenfalls den Ölbad-Zahnriemen des 1.0 EcoBoost',
            'Träge 14,9 s auf 100 km/h bei Autobahn-Auffahrten',
            'Strikte 5W-20-Ölvorgabe verzeiht keine Fehler',
            'Riemenwechsel kostet teure 1.100–1.650 € am Basis-Fiesta',
            'Knapper Fond und kleiner 290-L-Kofferraum'
          ],
          ru: [
            'Оснащён тем же мокрым ремнём ГРМ, что и EcoBoost',
            'Медлительные 14,9 с до 100 км/ч на обгонах',
            'Строгий допуск 5W-20 не прощает экономии на масле',
            'Замена ремня стоит €1 100–1 650 на базовой машине',
            'Тесный задний ряд и багажник 290 л'
          ]
        },
        specOverrides: {
          engineName: { en: '1.0L Ti-VCT (P4JA / P4JB)', de: '1.0L Ti-VCT (P4JA / P4JB)', ru: '1.0L Ti-VCT (P4JA / P4JB)' },
          forcedInduction: '@na',
          injection: '@direct',
          timingDrive: '@wetBelt',
          gearbox: '@manual5',
          clutchDmf: '@singleClutch',
          towingBraked: '0 kg',
          sprint0100: '14.9 s',
          topSpeed: '165 km/h',
          peakTorque: '105 Nm @ 4,100 rpm',
          passingPunch: { en: 'Pure City Pace Only', de: 'Rein für die Stadt', ru: 'Только для города' },
          realWorldFuel: '5.0–5.9 L/100km',
          tankRange: '42 L · ~770 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 5.0,
            badges: { en: ['Wet Timing Belt', 'Strict 5W-20'], de: ['Ölbad-Zahnriemen', 'Strikt 5W-20'], ru: ['Ремень в масле', 'Строго 5W-20'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.0L Ti-VCT Fox I3 NA', de: '1.0L Ti-VCT Fox R3 Sauger', ru: '1.0L Ti-VCT Fox R3 Атмо' } },
                  { k: 'engineCode', v: 'P4JA / P4JB / P4JC' },
                  { k: 'displacement', v: '999 cc' },
                  { k: 'cylinders', v: '3 / 12V' },
                  { k: 'output', v: '59 kW / 80 PS' },
                  { k: 'fuelTiming', v: { en: 'Petrol · Wet Timing Belt', de: 'Benzin · Ölbad-Zahnriemen', ru: 'Бензин · Ремень в масле' } }
                ],
                note: { en: 'Non-turbo Fox 3-cylinder keeps the EcoBoost wet timing belt — far pricier to service than the older 1.25L Duratec.', de: 'Saugvariante des Fox-Dreizylinders mit gleichem Ölbad-Zahnriemen wie der EcoBoost — deutlich teurer im Service als der 1.25 Duratec.', ru: 'Атмосферная версия Fox сохраняет мокрый ремень ГРМ — обслуживание дороже старого 1.25 Duratec.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Frugal 1.0L Ti-VCT — Watch The Hidden Wet Timing Belt Bill',
                strengths: ['Minimal tax and frugal urban fuel economy without a turbocharger.'],
                watchouts: ['Still uses the oil-bathed wet timing belt requiring strict 5W-20 WSS-M2C948-B oil.', 'Replacement costs €1,100–€1,650 — often better to buy the simpler dry-belt 1.25L Duratec.'],
                beforeYouBuy: ['Verify every oil invoice specifies Ford WSS-M2C948-B 5W-20.', 'Ask if the wet timing belt and oil pump belt were already replaced.', 'Compare price against a dry-belt 1.25L Duratec example.'],
                highMileage: [
                  { tier: 'yellow', km: '45,000 km', action: 'Spark plugs & strict 5W-20 WSS-M2C948-B oil', cost: '€170–€240', ifIgnored: 'Wet belt starts swelling/shedding', damageCost: '€2,400–€4,200' },
                  { tier: 'yellow', km: '75,000 km', action: 'Coolant hoses & thermostat housing inspection', cost: '€120–€220', ifIgnored: 'Slow leak & overheating', damageCost: '€1,800–€3,500' },
                  { tier: 'orange', km: '100,000 km', action: 'Oil sump pickup strainer check for belt rubber', cost: '€260–€400', ifIgnored: 'Oil starvation damages engine', damageCost: '€3,200–€5,200' },
                  { tier: 'orange', km: '120,000 km', action: 'Proactive wet timing belt + oil pump belt kit', cost: '€1,100–€1,650', ifIgnored: 'Snapped belt destroys engine', damageCost: '€3,800–€5,800' },
                  { tier: 'red', km: '160,000 km', action: 'Clutch kit & front coil springs refresh', cost: '€540–€820', ifIgnored: 'Slip or inspection failure', damageCost: '€1,000–€1,500' },
                  { tier: 'red', km: '200,000 km', action: 'Injectors & intake valve walnut blasting', cost: '€650–€1,100', ifIgnored: 'Rough running & misfires', damageCost: '€1,400–€2,400' }
                ]
              },
              de: {
                headline: 'Sparsamer 1.0L Ti-VCT — Ölbad-Zahnriemen kostet wie beim Turbo',
                strengths: ['Winzige Kfz-Steuer und sehr sparsam in der Stadt ohne Turbolader.'],
                watchouts: ['Nutzt denselben Ölbad-Zahnriemen mit strikter 5W-20-Pflicht wie der EcoBoost.', 'Wechsel kostet 1.100–1.650 € — oft ist der ältere 1.25L Duratec die klügere Wahl.'],
                beforeYouBuy: ['Jede Ölrechnung auf Freigabe Ford WSS-M2C948-B 5W-20 prüfen.', 'Nach bereits getauschtem Zahn- und Ölpumpenriemen fragen.', 'Preislich direkt mit einem 1.25L Duratec (Trockenriemen) vergleichen.'],
                highMileage: [
                  { tier: 'yellow', km: '45.000 km', action: 'Zündkerzen & strikt 5W-20 nach WSS-M2C948-B', cost: '€170–€240', ifIgnored: 'Ölbad-Riemen löst sich vorzeitig auf', damageCost: '€2.400–€4.200' },
                  { tier: 'yellow', km: '75.000 km', action: 'Kühlschläuche & Thermostatgehäuse prüfen', cost: '€120–€220', ifIgnored: 'Kühlwasserverlust & Überhitzung', damageCost: '€1.800–€3.500' },
                  { tier: 'orange', km: '100.000 km', action: 'Ölsieb auf Riemenabrieb kontrollieren', cost: '€260–€400', ifIgnored: 'Ölmangel zerstört Lager', damageCost: '€3.200–€5.200' },
                  { tier: 'orange', km: '120.000 km', action: 'Ölbad-Zahnriemen + Ölpumpenriemen wechseln', cost: '€1.100–€1.650', ifIgnored: 'Riemenriss verursacht Motorschaden', damageCost: '€3.800–€5.800' },
                  { tier: 'red', km: '160.000 km', action: 'Kupplungssatz & Vorderfedern erneuern', cost: '€540–€820', ifIgnored: 'Schlupf oder HU-Mangel', damageCost: '€1.000–€1.500' },
                  { tier: 'red', km: '200.000 km', action: 'Injektoren & Einlassventil-Reinigung', cost: '€650–€1.100', ifIgnored: 'Unrunder Lauf & Aussetzer', damageCost: '€1.400–€2.400' }
                ]
              },
              ru: {
                headline: 'Экономичный 1.0L Ti-VCT — скрытый риск мокрого ремня ГРМ',
                strengths: ['Минимальный налог и очень скромный расход в городе без турбины.'],
                watchouts: ['Сохраняет ремень ГРМ в масле со строгим допуском 5W-20 WSS-M2C948-B.', 'Замена ремня стоит €1 100–1 650 — старый 1.25L Duratec зачастую выгоднее.'],
                beforeYouBuy: ['Проверьте все чеки на масло 5W-20 WSS-M2C948-B.', 'Уточните, менялся ли ремень ГРМ и маслонасоса.', 'Сравните цену с более простым 1.25L Duratec с сухим ремнём.'],
                highMileage: [
                  { tier: 'yellow', km: '45 000 км', action: 'Свечи и строго масло 5W-20 WSS-M2C948-B', cost: '€170–€240', ifIgnored: 'Разрушение ремня в масле', damageCost: '€2 400–€4 200' },
                  { tier: 'yellow', km: '75 000 км', action: 'Проверка шлангов охлаждения и термостата', cost: '€120–€220', ifIgnored: 'Утечка и перегрев', damageCost: '€1 800–€3 500' },
                  { tier: 'orange', km: '100 000 км', action: 'Проверка маслоприёмника на крошку ремня', cost: '€260–€400', ifIgnored: 'Масляное голодание', damageCost: '€3 200–€5 200' },
                  { tier: 'orange', km: '120 000 км', action: 'Досрочная замена мокрого ремня ГРМ', cost: '€1 100–€1 650', ifIgnored: 'Обрыв ремня и капремонт', damageCost: '€3 800–€5 800' },
                  { tier: 'red', km: '160 000 км', action: 'Сцепление и передние пружины', cost: '€540–€820', ifIgnored: 'Букс или провал ТО', damageCost: '€1 000–€1 500' },
                  { tier: 'red', km: '200 000 км', action: 'Форсунки и чистка впускных клапанов', cost: '€650–€1 100', ifIgnored: 'Неровная работа мотора', damageCost: '€1 400–€2 400' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Simple iB5', '5-Speed Manual'], de: ['Einfache iB5', '5-Gang-Schalter'], ru: ['Простая iB5', '5-ст. МКПП'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Facelift Trim'], de: ['Verzinkte Basis', 'Facelift-Optik'], ru: ['Оцинкованный кузов', 'Рестайлинг'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['Solid Bus', 'SYNC Opt.'], de: ['Stabiles Bordnetz', 'SYNC opt.'], ru: ['Надёжная сеть', 'SYNC опц.'] } },
          rideNoiseComfort: { score: 6.5, badges: { en: ['Supple Chassis', '3-Cyl Hum'], de: ['Geschmeidig', '3-Zyl.-Ton'], ru: ['Мягкое шасси', 'Гул 3 цил.'] } },
          interiorQualityFeatures: { score: 6.6, badges: { en: ['Facelift Trim', 'Physical Buttons'], de: ['Facelift-Cockpit', 'Echte Tasten'], ru: ['Рест салон', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.6, badges: { en: ['10.1 m Circle', 'Compact 3.97 m'], de: ['10,1 m Wendekreis', 'Kompakte 3,97 m'], ru: ['Разворот 10,1 м', 'Длина 3,97 м'] } },
          safetyProtection: { score: 7.7, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Knee', '2× ISOFIX'], de: ['Knapper Fond', '2× ISOFIX'], ru: ['Тесный ряд', '2× ISOFIX'] } },
          interiorBootSpace: { score: 5.3, badges: { en: ['290 L Boot', '974 L Folded'], de: ['290 L Kofferraum', '974 L geklappt'], ru: ['Багажник 290 л', '974 л слож.'] } },
          payloadTowing: { score: 3.2, badges: { en: ['460 kg Payload', '0 kg Towing'], de: ['460 kg Zuladung', '0 kg Anhängelast'], ru: ['460 кг нагр.', 'Без прицепа'] } },
          accelerationOvertaking: { score: 2.5, badges: { en: ['14.9s 0–100', '165 km/h Top'], de: ['14,9s 0–100', '165 km/h Spitze'], ru: ['14,9с до 100', '165 км/ч'] } },
          midRangeTorquePassing: { score: 3.6, badges: { en: ['105 Nm @ 4,100', 'City Only'], de: ['105 Nm @ 4.100', 'Für die Stadt'], ru: ['105 Н·м @ 4 100', 'Для города'] } },
          handlingAgility: { score: 8.3, badges: { en: ['Class-Best Feel', 'Light 1,045 kg'], de: ['Top-Handling', 'Leicht 1.045 kg'], ru: ['Лучшее шасси', 'Вес 1 045 кг'] } },
          brakingPerformance: { score: 7.4, badges: { en: ['~36.5 m Stop', 'Drum Rear'], de: ['~36,5 m Bremsweg', 'Trommel hinten'], ru: ['~36,5 м стоп', 'Барабаны сзади'] } },
          efficiencyFuel: { score: 8.1, badges: { en: ['5.0–5.9 L/100km', '42 L · ~770 km'], de: ['5,0–5,9 L/100km', '42 L · ~770 km'], ru: ['5,0–5,9 л/100 км', '42 л · ~770 км'] } },
          taxInsuranceNorm: { score: 8.9, badges: { en: ['Euro 5/6 · 1.0L', 'Minimal Tax'], de: ['Euro 5/6 · 1.0L', 'Winzige Steuer'], ru: ['Euro 5/6 · 1.0L', 'Минимум налога'] } },
          maintenanceRepairCosts: {
            score: 6.2,
            badges: { en: ['€1.1–1.6k Belt', '5W-20 Spec'], de: ['1.100–1.650 € Riemen', '5W-20 Pflicht'], ru: ['Ремень €1.1–1.6к', 'Допуск 5W-20'] },
            repairGuide: {
              routine: [
                { when: { en: '100,000–120,000 km / 8 yrs', de: '100.000–120.000 km / 8 Jahre', ru: '100–120 тыс. км / 8 лет' }, action: { en: 'Oil-bathed wet timing belt + oil pump belt kit', de: 'Ölbad-Zahnriemen + Ölpumpenriemen wechseln', ru: 'Замена мокрого ремня ГРМ и маслонасоса' }, cost: '€1,100–€1,650' }
              ],
              critical: [
                { when: { en: '80,000–150,000 km', de: '80.000–150.000 km', ru: '80–150 тыс. км' }, action: { en: 'Wet belt debris clogs oil pickup strainer', de: 'Riemenabrieb verstopft Ölsieb', ru: 'Крошка ремня забивает маслоприёмник' }, cost: '€1,100–€1,650', risk: { en: 'Oil starvation kills engine', de: 'Ölmangel zerstört Motor', ru: 'Масляное голодание' }, damage: '€3,800–€5,800' }
              ]
            }
          },
          depreciationResale: { score: 7.3, badges: { en: ['Wet-Belt Fear', 'Discounted'], de: ['Riemen-Sorge', 'Preisabschlag'], ru: ['Страх ремня', 'Дисконт'] } }
        }
      },
      {
        id: '1.0-ecoboost-100',
        engineRef: 'ford-1.0-ecoboost-100',
        defaultGearboxId: '5-mt-ib5',
        gearboxes: [
          { id: '5-mt-ib5', isDefault: true },
          {
            id: '6-dct-dps6',
            estUsedPrice: '€6,700',
            specOverrides: { sprint0100: '10.8 s', topSpeed: '180 km/h', realWorldFuel: '5.6–6.6 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 5.5, badges: { en: ['10.8s 0–100'], de: ['10,8s 0–100'], ru: ['10,8с до 100'] } }, efficiencyFuel: { score: 7.5, badges: { en: ['5.6–6.6 L/100km'], de: ['5,6–6,6 L/100km'], ru: ['5,6–6,6 л/100 км'] } } }
          }
        ],
        buyerFitGroup: 'ecoboost-10',
        dossierGroup: 'ja8-chassis',
        fuelType: 'petrol',
        hp: 100,
        drivetrain: 'FWD',
        engineBadge: '1.0L EcoBoost • 100 HP',
        engineSubLabel: { en: '1.0L 3-Cyl Turbo (11/2012–04/2017) • 5-MT / 6-DCT • 170 Nm', de: '1.0L 3-Zyl. Turbo (11/2012–04/2017) • 5-Gang / 6-DCT • 170 Nm', ru: '1.0L 3-цил. Турбо (11/2012–04/2017) • 5-МКПП / 6-DCT • 170 Н·м' },
        originalMsrp: { en: '€17,150 New', de: '17.150 € Neu', ru: '€17 150 новый' },
        estUsedPrice: '€6,400',
        perkLabel: { en: 'Punchy Facelift Turbo • Watch Wet Belt', de: 'Spritziger Turbo • Ölbad-Riemen prüfen', ru: 'Бодрый турбо • Ремень в масле' },
        remarkablePositives: {
          en: [
            'Punchy 170 Nm turbo torque pulls effortlessly in city',
            'Frugal 5.1–6.1 L/100km everyday fuel consumption',
            'Agile, light-nosed handling leads the supermini class',
            'Minimal Euro 5/6 road tax and affordable insurance',
            'Five-star Euro NCAP safety with 7 airbags'
          ],
          de: [
            'Kräftige 170 Nm Turbo-Schub im leichten Kleinwagen',
            'Sparsame 5,1–6,1 L/100km im ruhigen Alltagsbetrieb',
            'Sehr agiles Handling dank leichtem Dreizylinder-Bug',
            'Minimale Euro-5/6-Steuer und günstige Versicherung',
            '5-Sterne-Euro-NCAP-Wertung mit 7 Airbags'
          ],
          ru: [
            'Бодрая тяга 170 Н·м в лёгком городском кузове',
            'Экономичный расход 5,1–6,1 л/100 км в спокойной езде',
            'Азартная управляемость благодаря лёгкому передку',
            'Минимальный налог Euro 5/6 и дешёвая страховка',
            '5 звёзд Euro NCAP и 7 подушек безопасности'
          ]
        },
        notableNegatives: {
          en: [
            'Oil-bathed wet timing belt carries expensive failure risk',
            'Optional dry PowerShift (DPS6) suffers shudder & TCM',
            'Mandatory WSS-M2C948-B 5W-20 oil spec strictly required',
            'Early 2012–2014 coolant degas hose overheat hazard',
            'Tight rear knee room and compact 290 L boot'
          ],
          de: [
            'Ölbad-Zahnriemen birgt hohes Motorschaden-Risiko',
            'Optionales PowerShift (DPS6) neigt zu Rupfen & TCM',
            'Strikte 5W-20-Ölvorgabe verzeiht keinen Wartungsstau',
            'Frühe Kühlmittelleitungen (2012–2014) neigen zu Rissen',
            'Knapper Fond und kleiner 290-L-Kofferraum'
          ],
          ru: [
            'Ремень ГРМ в масле грозит дорогим ремонтом мотора',
            'Опциональный робот PowerShift (DPS6) боится пробок',
            'Строгий допуск масла 5W-20 требует дисциплины ТО',
            'Трубки охлаждения 2012–2014 подвержены трещинам',
            'Тесный задний ряд и багажник 290 л'
          ]
        },
        specOverrides: {
          engineName: { en: '1.0L EcoBoost (SFJA / SFJB)', de: '1.0L EcoBoost (SFJA / SFJB)', ru: '1.0L EcoBoost (SFJA / SFJB)' },
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '900 kg',
          sprint0100: '11.2 s',
          topSpeed: '180 km/h',
          realWorldFuel: '5.1–6.1 L/100km',
          tankRange: '42 L · ~750 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 7.9, badges: { en: ['Simple iB5', 'Avoid DPS6 Auto'], de: ['Einfache iB5', 'DPS6 meiden'], ru: ['Простая iB5', 'Избегать DPS6'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Facelift Trim'], de: ['Verzinkte Basis', 'Facelift-Optik'], ru: ['Оцинкованный кузов', 'Рестайлинг'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Solid Bus', 'SYNC Opt.'], de: ['Stabiles Bordnetz', 'SYNC opt.'], ru: ['Надёжная сеть', 'SYNC опц.'] } },
          rideNoiseComfort: { score: 6.7, badges: { en: ['Light 3-Cyl Nose', 'Supple Ride'], de: ['Leichte Front', 'Komfortabel'], ru: ['Лёгкий нос', 'Мягкий ход'] } },
          interiorQualityFeatures: { score: 6.7, badges: { en: ['Facelift Trim', 'Physical Buttons'], de: ['Facelift-Cockpit', 'Echte Tasten'], ru: ['Рест салон', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.6, badges: { en: ['10.1 m Circle', 'Rear Sensor Opt.'], de: ['10,1 m Wendekreis', 'Sensoren opt.'], ru: ['Разворот 10,1 м', 'Парктроник опц.'] } },
          safetyProtection: { score: 7.7, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Knee', '2× ISOFIX'], de: ['Knapper Fond', '2× ISOFIX'], ru: ['Тесный ряд', '2× ISOFIX'] } },
          interiorBootSpace: { score: 5.3, badges: { en: ['290 L Boot', '974 L Folded'], de: ['290 L Kofferraum', '974 L geklappt'], ru: ['Багажник 290 л', '974 л слож.'] } },
          payloadTowing: { score: 5.7, badges: { en: ['460 kg Payload', '900 kg Tow'], de: ['460 kg Zuladung', '900 kg Anhängelast'], ru: ['460 кг нагр.', '900 кг прицеп'] } },
          accelerationOvertaking: { score: 5.1, badges: { en: ['11.2s 0–100', '180 km/h Top'], de: ['11,2s 0–100', '180 km/h Spitze'], ru: ['11,2с до 100', '180 км/ч'] } },
          handlingAgility: { score: 8.4, badges: { en: ['Class-Best Feel', 'Light 1,091 kg'], de: ['Top-Handling', 'Leicht 1.091 kg'], ru: ['Лучшее шасси', 'Вес 1 091 кг'] } },
          brakingPerformance: { score: 7.4, badges: { en: ['~36.2 m Stop', 'Drum Rear'], de: ['~36,2 m Bremsweg', 'Trommel hinten'], ru: ['~36,2 м стоп', 'Барабаны сзади'] } },
          efficiencyFuel: { score: 8.0, badges: { en: ['5.1–6.1 L/100km', '42 L · ~750 km'], de: ['5,1–6,1 L/100km', '42 L · ~750 km'], ru: ['5,1–6,1 л/100 км', '42 л · ~750 км'] } },
          taxInsuranceNorm: { score: 8.8, badges: { en: ['Euro 5/6 · 1.0L', 'Very Low Tax'], de: ['Euro 5/6 · 1.0L', 'Sehr günstig'], ru: ['Euro 5/6 · 1.0L', 'Минимум налога'] } },
          maintenanceRepairCosts: {
            score: 6.1,
            badges: { en: ['€1.1–1.6k Belt', '5W-20 Spec'], de: ['1.100–1.650 € Riemen', '5W-20 Pflicht'], ru: ['Ремень €1.1–1.6к', 'Допуск 5W-20'] },
            repairGuide: {
              routine: [
                { when: { en: '100,000–120,000 km / 8 yrs', de: '100.000–120.000 km / 8 Jahre', ru: '100–120 тыс. км / 8 лет' }, action: { en: 'Oil-bathed wet timing belt + oil pump belt kit', de: 'Ölbad-Zahnriemen + Ölpumpenriemen wechseln', ru: 'Замена мокрого ремня ГРМ и маслонасоса' }, cost: '€1,100–€1,650' }
              ],
              critical: [
                { when: { en: '80,000–150,000 km', de: '80.000–150.000 km', ru: '80–150 тыс. км' }, action: { en: 'Wet belt debris clogs oil pickup strainer', de: 'Ölbad-Riemenabrieb verstopft Ölsieb', ru: 'Крошка ремня забивает маслоприёмник' }, cost: '€1,100–€1,650', risk: { en: 'Low oil pressure kills turbo & engine', de: 'Ölmangel zerstört Turbo & Motor', ru: 'Масляное голодание' }, damage: '€4,200–€6,500' }
              ]
            }
          },
          depreciationResale: { score: 7.2, badges: { en: ['Wet-Belt Fear', 'Huge Supply'], de: ['Riemen-Sorge', 'Großes Angebot'], ru: ['Страх ремня', 'Много на рынке'] } }
        }
      },
      {
        id: '1.0-ecoboost-125',
        engineRef: 'ford-1.0-ecoboost-125',
        defaultGearboxId: '5-mt-ib5',
        gearboxes: [{ id: '5-mt-ib5', isDefault: true }],
        buyerFitGroup: 'ecoboost-10',
        dossierGroup: 'ja8-chassis',
        fuelType: 'petrol',
        hp: 125,
        drivetrain: 'FWD',
        engineBadge: '1.0L EcoBoost • 125 HP',
        engineSubLabel: { en: '1.0L 3-Cyl Turbo (11/2012–04/2017) • 5-MT • 170 Nm', de: '1.0L 3-Zyl. Turbo (11/2012–04/2017) • 5-Gang • 170 Nm', ru: '1.0L 3-цил. Турбо (11/2012–04/2017) • 5-МКПП • 170 Н·м' },
        originalMsrp: { en: '€18,300 New', de: '18.300 € Neu', ru: '€18 300 новый' },
        estUsedPrice: '€7,100',
        perkLabel: { en: 'Sweet-Spot Performance • Watch Wet Belt', de: 'Top-Fahrleistung • Ölbad-Riemen prüfen', ru: 'Лучший баланс тяги • Ремень в масле' },
        remarkablePositives: {
          en: [
            'Lively 9.4s sprint with 200 Nm overboost in a light hatch',
            'Frugal 5.3–6.3 L/100km when cruising calmly',
            'Sharp, playful steering leads the supermini segment',
            'Very low Euro 5/6 road tax and affordable insurance',
            'Five-star Euro NCAP safety with 7 airbags'
          ],
          de: [
            'Flotte 9,4 s auf 100 km/h dank 200 Nm Overboost',
            'Sparsame 5,3–6,3 L/100km bei ruhiger Fahrweise',
            'Sehr agiles, spaßiges Handling im Kleinwagen-Segment',
            'Sehr niedrige Euro-5/6-Steuer und Versicherung',
            '5-Sterne-Euro-NCAP-Wertung mit 7 Airbags'
          ],
          ru: [
            'Бодрые 9,4 с до 100 км/ч с овербустом 200 Н·м',
            'Экономичный расход 5,3–6,3 л/100 км при спокойной езде',
            'Эталонное шасси и лёгкий, точный руль',
            'Минимальный налог Euro 5/6 и дешёвая страховка',
            '5 звёзд Euro NCAP и 7 подушек безопасности'
          ]
        },
        notableNegatives: {
          en: [
            'Oil-bathed wet timing belt carries expensive failure risk',
            'Mandatory WSS-M2C948-B 5W-20 oil spec strictly required',
            'Early 2012–2014 coolant degas hose overheat hazard',
            'Only 5 forward gears keeps motorway revs slightly busy',
            'Tight rear knee room and compact 290 L boot'
          ],
          de: [
            'Ölbad-Zahnriemen birgt hohes Motorschaden-Risiko',
            'Strikte 5W-20-Ölvorgabe verzeiht keinen Wartungsstau',
            'Frühe Kühlmittelleitungen (2012–2014) neigen zu Rissen',
            'Nur 5 Gänge sorgen auf der Autobahn für höhere Drehzahl',
            'Knapper Fond und kleiner 290-L-Kofferraum'
          ],
          ru: [
            'Ремень ГРМ в масле грозит дорогим ремонтом мотора',
            'Строгий допуск масла 5W-20 требует дисциплины ТО',
            'Трубки охлаждения 2012–2014 подвержены трещинам',
            'Всего 5 передач повышают обороты на магистрали',
            'Тесный задний ряд и багажник 290 л'
          ]
        },
        specOverrides: {
          engineName: { en: '1.0L EcoBoost (M1JE / M1JH)', de: '1.0L EcoBoost (M1JE / M1JH)', ru: '1.0L EcoBoost (M1JE / M1JH)' },
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '900 kg',
          sprint0100: '9.4 s',
          topSpeed: '196 km/h',
          realWorldFuel: '5.3–6.3 L/100km',
          tankRange: '42 L · ~720 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.0, badges: { en: ['Simple iB5', '5-Speed Manual'], de: ['Einfache iB5', '5-Gang-Schalter'], ru: ['Простая iB5', '5-ст. МКПП'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Facelift Trim'], de: ['Verzinkte Basis', 'Facelift-Optik'], ru: ['Оцинкованный кузов', 'Рестайлинг'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Solid Bus', 'SYNC Opt.'], de: ['Stabiles Bordnetz', 'SYNC opt.'], ru: ['Надёжная сеть', 'SYNC опц.'] } },
          rideNoiseComfort: { score: 6.7, badges: { en: ['Light 3-Cyl Nose', 'Supple Ride'], de: ['Leichte Front', 'Komfortabel'], ru: ['Лёгкий нос', 'Мягкий ход'] } },
          interiorQualityFeatures: { score: 6.8, badges: { en: ['Facelift Trim', 'Titanium Common'], de: ['Facelift-Cockpit', 'Oft Titanium'], ru: ['Рест салон', 'Часто Titanium'] } },
          visibilityManeuverability: { score: 7.6, badges: { en: ['10.1 m Circle', 'Rear Sensor Opt.'], de: ['10,1 m Wendekreis', 'Sensoren opt.'], ru: ['Разворот 10,1 м', 'Парктроник опц.'] } },
          safetyProtection: { score: 7.7, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Knee', '2× ISOFIX'], de: ['Knapper Fond', '2× ISOFIX'], ru: ['Тесный ряд', '2× ISOFIX'] } },
          interiorBootSpace: { score: 5.3, badges: { en: ['290 L Boot', '974 L Folded'], de: ['290 L Kofferraum', '974 L geklappt'], ru: ['Багажник 290 л', '974 л слож.'] } },
          payloadTowing: { score: 5.7, badges: { en: ['460 kg Payload', '900 kg Tow'], de: ['460 kg Zuladung', '900 kg Anhängelast'], ru: ['460 кг нагр.', '900 кг прицеп'] } },
          accelerationOvertaking: { score: 6.5, badges: { en: ['9.4s 0–100', '196 km/h Top'], de: ['9,4s 0–100', '196 km/h Spitze'], ru: ['9,4с до 100', '196 км/ч'] } },
          handlingAgility: { score: 8.5, badges: { en: ['Class-Best Feel', 'Light 1,091 kg'], de: ['Top-Handling', 'Leicht 1.091 kg'], ru: ['Лучшее шасси', 'Вес 1 091 кг'] } },
          brakingPerformance: { score: 7.4, badges: { en: ['~36.0 m Stop', 'Drum Rear'], de: ['~36,0 m Bremsweg', 'Trommel hinten'], ru: ['~36,0 м стоп', 'Барабаны сзади'] } },
          efficiencyFuel: { score: 7.8, badges: { en: ['5.3–6.3 L/100km', '42 L · ~720 km'], de: ['5,3–6,3 L/100km', '42 L · ~720 km'], ru: ['5,3–6,3 л/100 км', '42 л · ~720 км'] } },
          taxInsuranceNorm: { score: 8.7, badges: { en: ['Euro 5/6 · 1.0L', 'Very Low Tax'], de: ['Euro 5/6 · 1.0L', 'Sehr günstig'], ru: ['Euro 5/6 · 1.0L', 'Минимум налога'] } },
          maintenanceRepairCosts: {
            score: 6.1,
            badges: { en: ['€1.1–1.6k Belt', '5W-20 Spec'], de: ['1.100–1.650 € Riemen', '5W-20 Pflicht'], ru: ['Ремень €1.1–1.6к', 'Допуск 5W-20'] },
            repairGuide: {
              routine: [
                { when: { en: '100,000–120,000 km / 8 yrs', de: '100.000–120.000 km / 8 Jahre', ru: '100–120 тыс. км / 8 лет' }, action: { en: 'Oil-bathed wet timing belt + oil pump belt kit', de: 'Ölbad-Zahnriemen + Ölpumpenriemen wechseln', ru: 'Замена мокрого ремня ГРМ и маслонасоса' }, cost: '€1,100–€1,650' }
              ],
              critical: [
                { when: { en: '80,000–150,000 km', de: '80.000–150.000 km', ru: '80–150 тыс. км' }, action: { en: 'Wet belt debris clogs oil pickup strainer', de: 'Ölbad-Riemenabrieb verstopft Ölsieb', ru: 'Крошка ремня забивает маслоприёмник' }, cost: '€1,100–€1,650', risk: { en: 'Low oil pressure kills turbo & engine', de: 'Ölmangel zerstört Turbo & Motor', ru: 'Масляное голодание' }, damage: '€4,200–€6,500' }
              ]
            }
          },
          depreciationResale: { score: 7.3, badges: { en: ['Best-Seller Spec', 'Wet-Belt Fear'], de: ['Bestseller', 'Riemen-Abschlag'], ru: ['Хит продаж', 'Дисконт за ремень'] } }
        }
      },
      {
        id: '1.0-ecoboost-140',
        defaultGearboxId: '5-mt-ib5',
        gearboxes: [{ id: '5-mt-ib5', isDefault: true }],
        buyerFitGroup: 'ecoboost-140',
        dossierGroup: 'ja8-chassis',
        fuelType: 'petrol',
        hp: 140,
        drivetrain: 'FWD',
        engineBadge: '1.0L EcoBoost • 140 HP',
        engineSubLabel: { en: '1.0L 3-Cyl Turbo (07/2014–04/2017) • 5-MT • 180 Nm', de: '1.0L 3-Zyl. Turbo (07/2014–04/2017) • 5-Gang • 180 Nm', ru: '1.0L 3-цил. Турбо (07/2014–04/2017) • 5-МКПП • 180 Н·м' },
        originalMsrp: { en: '€19,450 New', de: '19.450 € Neu', ru: '€19 450 новый' },
        estUsedPrice: '€8,200',
        perkLabel: { en: 'Warm-Hatch 140 HP • Edition / ST-Line', de: '140 PS Warm-Hatch • Edition / ST-Line', ru: 'Заряженная 140 л.с. • Edition / ST-Line' },
        remarkablePositives: {
          en: [
            'Punchy 9.0s sprint & 201 km/h from just 1.0L displacement',
            'Sport suspension, ST-Line aero & upgraded rear disc feel',
            'Minimal Euro 6 road tax despite warm-hatch pace',
            'Agile, light-nosed balance shines on twisty B-roads',
            'Strong 5.6–6.6 L/100km economy when driven smoothly'
          ],
          de: [
            'Starke 9,0 s & 201 km/h aus nur 1,0 Liter Hubraum',
            'Sportfahrwerk & ST-Line-Optik für knackiges Handling',
            'Minimale Euro-6-Steuer trotz Warm-Hatch-Tempo',
            'Agiles Einlenken glänzt auf kurvigen Landstraßen',
            'Sparsame 5,6–6,6 L/100km bei ruhiger Fahrweise'
          ],
          ru: [
            'Динамичные 9,0 с и 201 км/ч с объёма всего 1.0 л',
            'Спортивная подвеска и обвес ST-Line / Edition',
            'Копеечный налог Euro 6 при почти хот-хэтч темпе',
            'Азартный характер на извилистых дорогах',
            'Умеренные 5,6–6,6 л/100 км при спокойной езде'
          ]
        },
        notableNegatives: {
          en: [
            'High-strung 140 HP/L tune stresses wet timing belt more',
            'Mandatory strict 5W-20 oil & short 10k km intervals',
            'Firm sport suspension rides choppier over city potholes',
            'Wet belt replacement costs €1,100–€1,650 proactively',
            'Tight rear legroom and compact 290 L boot'
          ],
          de: [
            'Hohe Literleistung (140 PS/L) belastet Ölbad-Riemen stärker',
            'Strikte 5W-20-Pflicht und kurze 10-Tkm-Intervalle ratsam',
            'Straffes Sportfahrwerk poltert über schlechte Stadtstraßen',
            'Riemenwechsel kostet vorsorglich 1.100–1.650 €',
            'Knapper Fond und kleiner 290-L-Kofferraum'
          ],
          ru: [
            'Высокая форсировка 140 л.с./л нагружает мокрый ремень',
            'Строго масло 5W-20 и замена раз в 10 тыс. км',
            'Жёсткая подвеска трясёт на разбитом асфальте',
            'Профилактическая замена ремня стоит €1 100–1 650',
            'Тесный второй ряд и багажник 290 л'
          ]
        },
        specOverrides: {
          engineName: { en: '1.0L EcoBoost (YYJA / YYJB)', de: '1.0L EcoBoost (YYJA / YYJB)', ru: '1.0L EcoBoost (YYJA / YYJB)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@wetBelt',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          suspensionWear: '@suspSport',
          towingBraked: '900 kg',
          sprint0100: '9.0 s',
          topSpeed: '201 km/h',
          peakTorque: '180 Nm (210 Nm OB) @ 1,400 rpm',
          passingPunch: { en: 'Punchy Warm-Hatch Surge', de: 'Kräftiger Turbo-Druck', ru: 'Яркий турбо-подхват' },
          realWorldFuel: '5.6–6.6 L/100km',
          tankRange: '42 L · ~690 km',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierVeryLow',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 4.5,
            badges: { en: ['Wet Timing Belt', '140 HP/L Tune'], de: ['Ölbad-Zahnriemen', '140 PS/L'], ru: ['Ремень в масле', '140 л.с./л'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.0L EcoBoost (140) I3 Turbo', de: '1.0L EcoBoost (140) R3 Turbo', ru: '1.0L EcoBoost (140) R3 Турбо' } },
                  { k: 'engineCode', v: 'YYJA / YYJB' },
                  { k: 'displacement', v: '999 cc' },
                  { k: 'cylinders', v: '3 / 12V' },
                  { k: 'output', v: '103 kW / 140 PS' },
                  { k: 'fuelTiming', v: { en: 'Petrol · Wet Timing Belt', de: 'Benzin · Ölbad-Zahnriemen', ru: 'Бензин · Ремень в масле' } }
                ],
                note: { en: 'Highest-output factory Fiesta JA8 1.0L turbo (Black/Red Edition & ST-Line). Demands spotless 5W-20 oil proof and early wet-belt replacement.', de: 'Stärkster 1.0L EcoBoost ab Werk (Black/Red Edition & ST-Line). Erfordert tadellose 5W-20-Historie und frühen Riemenwechsel.', ru: 'Самая форсированная версия 1.0L EcoBoost (Edition / ST-Line). Требует идеальной истории масла и ранней замены ремня.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Thrilling 140 HP 1.0L — High Output Raises Wet-Belt Discipline',
                strengths: ['Warm-hatch pace with miniature road tax and crisp ST-Line chassis.'],
                watchouts: ['High 140 HP/L specific output increases thermal stress on oil and wet belt.', 'Avoid tuned/remapped examples without documented forged/wet-belt upkeep.'],
                beforeYouBuy: ['Demand complete WSS-M2C948-B 5W-20 annual oil invoices.', 'Check whether the wet belt kit has already been changed.', 'Confirm stock ECU calibration and smooth boost delivery.'],
                highMileage: [
                  { tier: 'yellow', km: '40,000 km', action: 'Iridium plugs & strict 5W-20 WSS-M2C948-B oil', cost: '€200–€290', ifIgnored: 'Thermal oil breakdown harms wet belt', damageCost: '€2,600–€4,500' },
                  { tier: 'yellow', km: '70,000 km', action: 'Coolant degas hoses & expansion tank check', cost: '€140–€260', ifIgnored: 'Coolant loss & rapid overheat', damageCost: '€3,400–€5,600' },
                  { tier: 'orange', km: '90,000 km', action: 'Oil sump pickup strainer check for belt debris', cost: '€260–€410', ifIgnored: 'Oil starvation destroys turbo/bearings', damageCost: '€3,600–€5,800' },
                  { tier: 'orange', km: '105,000 km', action: 'Proactive wet timing belt + oil pump belt kit', cost: '€1,100–€1,650', ifIgnored: 'Snapped belt destroys engine', damageCost: '€4,200–€6,500' },
                  { tier: 'red', km: '150,000 km', action: 'Turbo wastegate actuator & vacuum pump check', cost: '€580–€1,050', ifIgnored: 'Boost fault or hard brake pedal', damageCost: '€1,500–€2,600' },
                  { tier: 'red', km: '190,000 km', action: 'Injectors, clutch/DMF & intake valve walnut blast', cost: '€1,200–€1,950', ifIgnored: 'Misfires & power drop', damageCost: '€2,600–€4,200' }
                ]
              },
              de: {
                headline: 'Lebendiger 140-PS-EcoBoost — hohe Literleistung verlangt Top-Pflege',
                strengths: ['Warm-Hatch-Tempo bei winziger Steuer und knackigem ST-Line-Fahrwerk.'],
                watchouts: ['Hohe 140 PS/L belasten Öl und Ölbad-Zahnriemen thermisch stärker.', 'Keine getunten Exemplare ohne belegte Riemen- und Ölpflege kaufen.'],
                beforeYouBuy: ['Lückenlose WSS-M2C948-B-5W-20-Ölrechnungen einfordern.', 'Nach bereits gewechseltem Ölbad-Zahnriemen fragen.', 'Auf Serienzustand und ruckfreien Ladedruckaufbau achten.'],
                highMileage: [
                  { tier: 'yellow', km: '40.000 km', action: 'Iridium-Kerzen & strikt 5W-20 nach WSS-M2C948-B', cost: '€200–€290', ifIgnored: 'Ölalterung greift Ölbad-Riemen an', damageCost: '€2.600–€4.500' },
                  { tier: 'yellow', km: '70.000 km', action: 'Kühlmittelleitungen & Behälter prüfen', cost: '€140–€260', ifIgnored: 'Kühlwasserverlust & Überhitzung', damageCost: '€3.400–€5.600' },
                  { tier: 'orange', km: '90.000 km', action: 'Ölsieb in Ölwanne auf Riemenabrieb prüfen', cost: '€260–€410', ifIgnored: 'Ölmangel zerstört Turbo/Lager', damageCost: '€3.600–€5.800' },
                  { tier: 'orange', km: '105.000 km', action: 'Ölbad-Zahnriemen + Ölpumpenriemen wechseln', cost: '€1.100–€1.650', ifIgnored: 'Riemenriss zerstört Motor', damageCost: '€4.200–€6.500' },
                  { tier: 'red', km: '150.000 km', action: 'Turbo-Wastegate & Vakuumpumpe prüfen', cost: '€580–€1.050', ifIgnored: 'Ladedruckfehler / hartes Pedal', damageCost: '€1.500–€2.600' },
                  { tier: 'red', km: '190.000 km', action: 'Injektoren, Kupplung/ZMS & Ventilreinigung', cost: '€1.200–€1.950', ifIgnored: 'Aussetzer & Leistungsverlust', damageCost: '€2.600–€4.200' }
                ]
              },
              ru: {
                headline: 'Бодрый 140-сильный 1.0L — высокая форсировка требует строжайшего ТО',
                strengths: ['Почти хот-хэтч динамика при копеечном налоге и шасси ST-Line.'],
                watchouts: ['Отдача 140 л.с./л усиливает тепловую нагрузку на масло и мокрый ремень.', 'Избегайте чипованных машин без подтверждённого обслуживания.'],
                beforeYouBuy: ['Требуйте все чеки на масло 5W-20 WSS-M2C948-B.', 'Уточните дату замены мокрого ремня ГРМ и маслонасоса.', 'Проверьте, что прошивка заводская и наддув ровный.'],
                highMileage: [
                  { tier: 'yellow', km: '40 000 км', action: 'Иридиевые свечи и строго масло 5W-20', cost: '€200–€290', ifIgnored: 'Деградация масла разрушает ремень', damageCost: '€2 600–€4 500' },
                  { tier: 'yellow', km: '70 000 км', action: 'Патрубки охлаждения и бачок антифриза', cost: '€140–€260', ifIgnored: 'Потеря антифриза и перегрев', damageCost: '€3 400–€5 600' },
                  { tier: 'orange', km: '90 000 км', action: 'Осмотр маслоприёмника на крошку ремня', cost: '€260–€410', ifIgnored: 'Масляное голодание', damageCost: '€3 600–€5 800' },
                  { tier: 'orange', km: '105 000 км', action: 'Замена мокрого ремня ГРМ и маслонасоса', cost: '€1 100–€1 650', ifIgnored: 'Обрыв ремня и капремонт', damageCost: '€4 200–€6 500' },
                  { tier: 'red', km: '150 000 км', action: 'Актуатор турбины и вакуумный насос', cost: '€580–€1 050', ifIgnored: 'Ошибка наддува / тугой тормоз', damageCost: '€1 500–€2 600' },
                  { tier: 'red', km: '190 000 км', action: 'Форсунки, сцепление/ДММ и чистка клапанов', cost: '€1 200–€1 950', ifIgnored: 'Троение и потеря тяги', damageCost: '€2 600–€4 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.9, badges: { en: ['Simple iB5', 'Short 5-MT'], de: ['Einfache iB5', 'Kurze 5-Gang'], ru: ['Простая iB5', 'Короткая 5-МКПП'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'ST-Line Aero'], de: ['Verzinkte Basis', 'ST-Line-Optik'], ru: ['Оцинкованный кузов', 'ST-Line обвес'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Solid Bus', 'SYNC Opt.'], de: ['Stabiles Bordnetz', 'SYNC opt.'], ru: ['Надёжная сеть', 'SYNC опц.'] } },
          rideNoiseComfort: { score: 6.0, badges: { en: ['Firm Sport Ride', '3-Cyl Note'], de: ['Straff abgestimmt', 'Kerniger Ton'], ru: ['Жёсткий ход', 'Звучный 3 цил.'] } },
          interiorQualityFeatures: { score: 7.0, badges: { en: ['Sport Seats', 'Red Stitching'], de: ['Sportsitze', 'Rote Nähte'], ru: ['Спорт-кресла', 'Красная строчка'] } },
          visibilityManeuverability: { score: 7.5, badges: { en: ['10.1 m Circle', 'Rear Sensor Opt.'], de: ['10,1 m Wendekreis', 'Sensoren opt.'], ru: ['Разворот 10,1 м', 'Парктроник опц.'] } },
          safetyProtection: { score: 7.7, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Knee', '2× ISOFIX'], de: ['Knapper Fond', '2× ISOFIX'], ru: ['Тесный ряд', '2× ISOFIX'] } },
          interiorBootSpace: { score: 5.3, badges: { en: ['290 L Boot', '974 L Folded'], de: ['290 L Kofferraum', '974 L geklappt'], ru: ['Багажник 290 л', '974 л слож.'] } },
          payloadTowing: { score: 5.7, badges: { en: ['460 kg Payload', '900 kg Tow'], de: ['460 kg Zuladung', '900 kg Anhängelast'], ru: ['460 кг нагр.', '900 кг прицеп'] } },
          accelerationOvertaking: { score: 6.8, badges: { en: ['9.0s 0–100', '201 km/h Top'], de: ['9,0s 0–100', '201 km/h Spitze'], ru: ['9,0с до 100', '201 км/ч'] } },
          midRangeTorquePassing: { score: 5.6, badges: { en: ['180 Nm (210 OB)', 'Strong Mid-Range'], de: ['180 Nm (210 OB)', 'Starkes Drehmoment'], ru: ['180 Н·м (210 OB)', 'Бодрая тяга'] } },
          handlingAgility: { score: 8.7, badges: { en: ['Sport Chassis', 'Direct EPAS'], de: ['Sportfahrwerk', 'Direkte Lenkung'], ru: ['Спортподвеска', 'Точный руль'] } },
          brakingPerformance: { score: 7.4, badges: { en: ['~35.6 m Stop', 'Sport Setup'], de: ['~35,6 m Bremsweg', 'Sport-Setup'], ru: ['~35,6 м стоп', 'Спорт-настройка'] } },
          efficiencyFuel: { score: 7.5, badges: { en: ['5.6–6.6 L/100km', '42 L · ~690 km'], de: ['5,6–6,6 L/100km', '42 L · ~690 km'], ru: ['5,6–6,6 л/100 км', '42 л · ~690 км'] } },
          taxInsuranceNorm: { score: 8.5, badges: { en: ['Euro 6 · 1.0L', 'Low Tax'], de: ['Euro 6 · 1.0L', 'Niedrige Steuer'], ru: ['Euro 6 · 1.0L', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 5.9,
            badges: { en: ['€1.1–1.6k Belt', 'Strict 5W-20'], de: ['1.100–1.650 € Riemen', 'Strikt 5W-20'], ru: ['Ремень €1.1–1.6к', 'Строго 5W-20'] },
            repairGuide: {
              routine: [
                { when: { en: '95,000–105,000 km / 7 yrs', de: '95.000–105.000 km / 7 Jahre', ru: '95–105 тыс. км / 7 лет' }, action: { en: 'Oil-bathed wet timing belt + oil pump belt kit', de: 'Ölbad-Zahnriemen + Ölpumpenriemen wechseln', ru: 'Замена мокрого ремня ГРМ и маслонасоса' }, cost: '€1,100–€1,650' }
              ],
              critical: [
                { when: { en: '75,000–140,000 km', de: '75.000–140.000 km', ru: '75–140 тыс. км' }, action: { en: 'Wet belt debris clogs oil pickup strainer', de: 'Ölbad-Riemenabrieb verstopft Ölsieb', ru: 'Крошка ремня забивает маслоприёмник' }, cost: '€1,100–€1,650', risk: { en: 'Low oil pressure kills turbo & engine', de: 'Ölmangel zerstört Turbo & Motor', ru: 'Масляное голодание' }, damage: '€4,200–€6,500' }
              ]
            }
          },
          depreciationResale: { score: 7.4, badges: { en: ['Edition Demand', 'ST Alternative'], de: ['Edition gefragt', 'ST-Alternative'], ru: ['Спрос на Edition', 'Альтернатива ST'] } }
        }
      },
      {
        id: '1.6-tdci-95',
        defaultGearboxId: '5-mt-ib5',
        gearboxes: [{ id: '5-mt-ib5', isDefault: true }],
        buyerFitGroup: 'tdci-diesel',
        dossierGroup: 'ja8-chassis',
        fuelType: 'diesel',
        hp: 95,
        drivetrain: 'FWD',
        engineBadge: '1.6L TDCi • 95 HP',
        engineSubLabel: { en: '1.6L Turbo Diesel (02/2010–04/2015) • 5-MT • 200 Nm', de: '1.6L Turbodiesel (02/2010–04/2015) • 5-Gang • 200 Nm', ru: '1.6L Турбодизель (02/2010–04/2015) • 5-МКПП • 200 Н·м' },
        originalMsrp: { en: '€18,900 New', de: '18.900 € Neu', ru: '€18 900 новый' },
        estUsedPrice: '€5,700',
        perkLabel: { en: 'Ultra-Frugal Commuter • Dry Belt', de: 'Extrem sparsamer Pendler • Trockenriemen', ru: 'Очень экономичный • Сухой ремень' },
        remarkablePositives: {
          en: [
            'Ultra-frugal 4.1–4.9 L/100km everyday diesel economy',
            'Proven 8-valve PSA DV6D dry-belt durability',
            'Strong 200 Nm low-end torque makes hills effortless',
            'Agile light chassis handles long commutes confidently',
            'Affordable parts shared across Ford and PSA models'
          ],
          de: [
            'Sehr sparsame 4,1–4,9 L/100km im echten Alltag',
            'Bewährter 8-Ventiler (DV6D) mit trockenem Zahnriemen',
            'Kräftige 200 Nm Drehmoment für entspanntes Pendeln',
            'Agiles Fahrwerk fährt auch auf Langstrecke sicher',
            'Günstige Ersatzteile durch Ford/PSA-Großserie'
          ],
          ru: [
            'Сверхэкономичный расход 4,1–4,9 л/100 км в реальности',
            'Проверенный 8-клапанный DV6D с сухим ремнём ГРМ',
            'Уверенные 200 Н·м тяги с самых низов',
            'Собранное шасси отлично держит загородную трассу',
            'Доступные запчасти от массовой серии Ford/PSA'
          ]
        },
        notableNegatives: {
          en: [
            'Euro 5 diesel faces restrictions in older city zones',
            'Short city trips clog the DPF particulate filter fast',
            'Diesel injector copper seals weep on higher mileage',
            'Coarser cold-start clatter than petrol Fiesta trims',
            'Tight rear legroom and compact 290 L boot'
          ],
          de: [
            'Euro-5-Diesel unterliegt teils Fahrverboten in Innenstädten',
            'Reine Kurzstrecke verstopft den DPF-Partikelfilter rasch',
            'Kupferdichtungen der Injektoren neigen im Alter zu Undichtheit',
            'Rauerer Kaltstartklang als die Benziner',
            'Knapper Fond und kleiner 290-L-Kofferraum'
          ],
          ru: [
            'Дизель Euro 5 ограничен в ряде европейских эко-зон',
            'Короткие поездки быстро забивают сажевый фильтр DPF',
            'Медные шайбы форсунок иногда подтекают с пробегом',
            'Более жёсткий звук на холодную, чем у бензина',
            'Тесный второй ряд и багажник 290 л'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L TDCi (TZJA / TZJB / T3JA)', de: '1.6L TDCi (TZJA / TZJB / T3JA)', ru: '1.6L TDCi (TZJA / TZJB / T3JA)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '900 kg',
          sprint0100: '11.9 s',
          topSpeed: '181 km/h',
          peakTorque: '200 Nm @ 1,750 rpm',
          passingPunch: { en: 'Effortless Low-End Diesel', de: 'Satter Diesel-Durchzug', ru: 'Уверенная дизельная тяга' },
          realWorldFuel: '4.1–4.9 L/100km',
          tankRange: '40.5 L · ~900 km',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['8V DV6D Dry Belt', 'Watch DPF/Seals'], de: ['8V Trockenriemen', 'DPF/Dichtungen'], ru: ['Сухой ремень 8V', 'DPF/шайбы'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L TDCi 8V (DV6D) I4', de: '1.6L TDCi 8V (DV6D) R4', ru: '1.6L TDCi 8V (DV6D) R4' } },
                  { k: 'engineCode', v: 'TZJA / TZJB / T3JA' },
                  { k: 'displacement', v: '1,560 cc' },
                  { k: 'cylinders', v: '4 / 8V' },
                  { k: 'output', v: '70 kW / 95 PS' },
                  { k: 'fuelTiming', v: { en: 'Diesel · Dry Timing Belt', de: 'Diesel · Trockener Zahnriemen', ru: 'Дизель · Сухой ремень ГРМ' } }
                ],
                note: { en: 'Updated 8-valve DV6D diesel dropped the problematic twin-cam chain and delivers strong longevity when driven regularly on highways.', de: 'Überarbeiteter 8-Ventiler (DV6D) ohne empfindliche Nockenwellenkette — bei Langstrecke sehr langlebig.', ru: 'Обновлённый 8-клапанный дизель DV6D избавился от капризной цепи распредвалов и очень живуч на трассе.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Frugal 8V 1.6L TDCi — Great Commuter If Kept Away From Short Trips',
                strengths: ['4.5 L/100km economy and solid 250,000+ km longevity on motorway commutes.', 'Simpler 8-valve cylinder head with dry timing belt.'],
                watchouts: ['Copper injector seals can leak black tar-like residue if ignored.', 'DPF requires regular warm highway runs; short city driving clogs it quickly.'],
                beforeYouBuy: ['Remove the engine cover and check around all 4 injectors for black soot/tar.', 'Confirm recent dry timing belt + water pump service.', 'Verify smooth cold idle with no excessive exhaust smoke.'],
                highMileage: [
                  { tier: 'yellow', km: '60,000 km', action: 'Fuel filter, 5W-30 low-SAPS oil & DPF check', cost: '€210–€290', ifIgnored: 'Injector wear & DPF loading', damageCost: '€750–€1,400' },
                  { tier: 'yellow', km: '100,000 km', action: 'Injector copper seal check for blow-by tar', cost: '€180–€320', ifIgnored: 'Seized injectors & turbo oil feed sludge', damageCost: '€1,400–€2,600' },
                  { tier: 'orange', km: '150,000 km', action: 'Dry timing belt kit, tensioner & water pump', cost: '€540–€780', ifIgnored: 'Snapped belt destroys head', damageCost: '€2,400–€3,800' },
                  { tier: 'orange', km: '170,000 km', action: 'DPF ash cleaning or Eolys fluid refill', cost: '€380–€650', ifIgnored: 'Limp mode & turbo backpressure', damageCost: '€1,200–€2,200' },
                  { tier: 'red', km: '200,000 km', action: 'Clutch/DMF kit & EGR valve cleaning', cost: '€820–€1,250', ifIgnored: 'Vibration & limp mode', damageCost: '€1,500–€2,300' },
                  { tier: 'red', km: '240,000 km', action: 'Turbocharger core & injector bench test', cost: '€780–€1,300', ifIgnored: 'Boost loss & heavy smoke', damageCost: '€1,800–€2,900' }
                ]
              },
              de: {
                headline: 'Sparsamer 8V 1.6L TDCi — ideal für Pendler mit Langstrecke',
                strengths: ['~4,5 L/100km Praxisverbrauch und hohe Laufleistung bei regelmäßigem Warmfahren.', 'Robuster 8-Ventiler mit klassischem trockenem Zahnriemen.'],
                watchouts: ['Kupferdichtungen der Injektoren neigen im Alter zu Verkokung.', 'DPF verstopft bei reinem Kurzstreckenbetrieb rasch.'],
                beforeYouBuy: ['Motorabdeckung abnehmen und rund um alle 4 Injektoren auf schwarzen Ruß prüfen.', 'Nachweis über letzten Zahnriemen- und Wasserpumpenwechsel prüfen.', 'Kaltstart auf sauberen Lauf ohne starken Rauch testen.'],
                highMileage: [
                  { tier: 'yellow', km: '60.000 km', action: 'Kraftstofffilter, 5W-30 Low-SAPS-Öl & DPF-Check', cost: '€210–€290', ifIgnored: 'Injektorverschleiß & DPF-Beladung', damageCost: '€750–€1.400' },
                  { tier: 'yellow', km: '100.000 km', action: 'Injektor-Kupferdichtungen auf Undichtheit prüfen', cost: '€180–€320', ifIgnored: 'Verkokte Injektoren & Turboschaden', damageCost: '€1.400–€2.600' },
                  { tier: 'orange', km: '150.000 km', action: 'Zahnriemen, Spannrolle & Wasserpumpe wechseln', cost: '€540–€780', ifIgnored: 'Riemenriss zerstört Kopf', damageCost: '€2.400–€3.800' },
                  { tier: 'orange', km: '170.000 km', action: 'DPF-Reinigung oder Additiv-Nachfüllung', cost: '€380–€650', ifIgnored: 'Notlauf & Abgasgegendruck', damageCost: '€1.200–€2.200' },
                  { tier: 'red', km: '200.000 km', action: 'Kupplung/ZMS & AGR-Ventil reinigen', cost: '€820–€1.250', ifIgnored: 'Vibrationen & Notlauf', damageCost: '€1.500–€2.300' },
                  { tier: 'red', km: '240.000 km', action: 'Turbolader & Injektoren-Prüfstand', cost: '€780–€1.300', ifIgnored: 'Ladedruckverlust & Rauch', damageCost: '€1.800–€2.900' }
                ]
              },
              ru: {
                headline: 'Экономичный 8V 1.6L TDCi — отличный дизель для трассы',
                strengths: ['Расход ~4,5 л/100 км и ресурс 250 000+ км при регулярных поездках.', 'Простая 8-клапанная головка и сухой ремень ГРМ.'],
                watchouts: ['Медные шайбы форсунок со временем пропускают газы с нагаром.', 'Сажевый фильтр DPF быстро забивается в коротких поездках.'],
                beforeYouBuy: ['Снимите крышку двигателя и проверьте форсунки на чёрную смолу.', 'Уточните дату замены сухого ремня ГРМ и помпы.', 'Проверьте холодный пуск без густого дыма.'],
                highMileage: [
                  { tier: 'yellow', km: '60 000 км', action: 'Топливный фильтр, масло 5W-30 Low-SAPS и DPF', cost: '€210–€290', ifIgnored: 'Износ форсунок и забитый DPF', damageCost: '€750–€1 400' },
                  { tier: 'yellow', km: '100 000 км', action: 'Проверка медных шайб форсунок', cost: '€180–€320', ifIgnored: 'Закисшие форсунки и нагар', damageCost: '€1 400–€2 600' },
                  { tier: 'orange', km: '150 000 км', action: 'Комплект сухого ремня ГРМ и помпа', cost: '€540–€780', ifIgnored: 'Обрыв ремня и ремонт ГБЦ', damageCost: '€2 400–€3 800' },
                  { tier: 'orange', km: '170 000 км', action: 'Чистка DPF или заправка присадки', cost: '€380–€650', ifIgnored: 'Аварийный режим', damageCost: '€1 200–€2 200' },
                  { tier: 'red', km: '200 000 км', action: 'Сцепление/ДММ и чистка клапана EGR', cost: '€820–€1 250', ifIgnored: 'Вибрации и ошибки', damageCost: '€1 500–€2 300' },
                  { tier: 'red', km: '240 000 км', action: 'Ревизия турбины и стенд форсунок', cost: '€780–€1 300', ifIgnored: 'Потеря тяги и дымность', damageCost: '€1 800–€2 900' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['Simple iB5', '5-Speed Manual'], de: ['Einfache iB5', '5-Gang-Schalter'], ru: ['Простая iB5', '5-ст. МКПП'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Galvanized Shell', 'Watch Springs'], de: ['Verzinkte Basis', 'Federn prüfen'], ru: ['Оцинкованный кузов', 'Пружины'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'DPF Sensors'], de: ['Stabiles Bordnetz', 'DPF-Sensoren'], ru: ['Надёжная сеть', 'Датчики DPF'] } },
          rideNoiseComfort: { score: 6.4, badges: { en: ['Supple Chassis', 'Diesel Clatter'], de: ['Geschmeidig', 'Diesel-Klang'], ru: ['Мягкое шасси', 'Рокот дизеля'] } },
          interiorQualityFeatures: { score: 6.6, badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch oben', 'Echte Tasten'], ru: ['Мягкий верх', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.6, badges: { en: ['10.1 m Circle', 'Compact 3.97 m'], de: ['10,1 m Wendekreis', 'Kompakte 3,97 m'], ru: ['Разворот 10,1 м', 'Длина 3,97 м'] } },
          safetyProtection: { score: 7.6, badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Knee', '2× ISOFIX'], de: ['Knapper Fond', '2× ISOFIX'], ru: ['Тесный ряд', '2× ISOFIX'] } },
          interiorBootSpace: { score: 5.3, badges: { en: ['290 L Boot', '974 L Folded'], de: ['290 L Kofferraum', '974 L geklappt'], ru: ['Багажник 290 л', '974 л слож.'] } },
          payloadTowing: { score: 5.7, badges: { en: ['460 kg Payload', '900 kg Tow'], de: ['460 kg Zuladung', '900 kg Anhängelast'], ru: ['460 кг нагр.', '900 кг прицеп'] } },
          accelerationOvertaking: { score: 4.7, badges: { en: ['11.9s 0–100', '181 km/h Top'], de: ['11,9s 0–100', '181 km/h Spitze'], ru: ['11,9с до 100', '181 км/ч'] } },
          midRangeTorquePassing: { score: 5.9, badges: { en: ['200 Nm @ 1,750', 'Diesel Grunt'], de: ['200 Nm @ 1.750', 'Starke Mitte'], ru: ['200 Н·м @ 1 750', 'Тяга снизу'] } },
          handlingAgility: { score: 8.1, badges: { en: ['Direct EPAS', 'Heavier Nose'], de: ['Direkte Lenkung', 'Schwerere Front'], ru: ['Точный руль', 'Тяжёлый нос'] } },
          brakingPerformance: { score: 7.4, badges: { en: ['~36.5 m Stop', 'Drum Rear'], de: ['~36,5 m Bremsweg', 'Trommel hinten'], ru: ['~36,5 м стоп', 'Барабаны сзади'] } },
          efficiencyFuel: { score: 9.1, badges: { en: ['4.1–4.9 L/100km', '40.5 L · ~900 km'], de: ['4,1–4,9 L/100km', '40,5 L · ~900 km'], ru: ['4,1–4,9 л/100 км', '40,5 л · ~900 км'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Euro 5 · 1.6L', 'Diesel Tax'], de: ['Euro 5 · 1.6L', 'Diesel-Steuer'], ru: ['Euro 5 · 1.6L', 'Диз. налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['€540–780 Belt', 'DPF Check'], de: ['540–780 € Riemen', 'DPF prüfen'], ru: ['Ремень €540–780', 'Проверка DPF'] },
            repairGuide: {
              routine: [
                { when: { en: '150,000–180,000 km / 10 yrs', de: '150.000–180.000 km / 10 Jahre', ru: '150–180 тыс. км / 10 лет' }, action: { en: 'Dry timing belt kit, tensioner & water pump', de: 'Trockener Zahnriemen, Spannrolle & Wasserpumpe', ru: 'Комплект сухого ремня ГРМ, ролик и помпа' }, cost: '€540–€780' }
              ],
              critical: [
                { when: { en: '100,000–170,000 km', de: '100.000–170.000 km', ru: '100–170 тыс. км' }, action: { en: 'Leaking injector copper seals & DPF clogging', de: 'Undichte Injektor-Kupferdichtungen & DPF', ru: 'Течь медных шайб форсунок и засор DPF' }, cost: '€280–€650', risk: { en: 'Seized injectors or limp mode', de: 'Verkokung oder Notlauf', ru: 'Нагар или аварийный режим' }, damage: '€1,400–€2,600' }
              ]
            }
          },
          depreciationResale: { score: 6.9, badges: { en: ['Euro 5 Discount', 'Commuter Bid'], de: ['Euro-5-Abschlag', 'Pendler gefragt'], ru: ['Дисконт Euro 5', 'Для трассы'] } }
        }
      },
      {
        id: '1.5-tdci-95',
        defaultGearboxId: '5-mt-ib5',
        gearboxes: [{ id: '5-mt-ib5', isDefault: true }],
        buyerFitGroup: 'tdci-diesel',
        dossierGroup: 'ja8-chassis',
        fuelType: 'diesel',
        hp: 95,
        drivetrain: 'FWD',
        engineBadge: '1.5L TDCi • 95 HP',
        engineSubLabel: { en: '1.5L Turbo Diesel (05/2015–04/2017) • 5-MT • 215 Nm', de: '1.5L Turbodiesel (05/2015–04/2017) • 5-Gang • 215 Nm', ru: '1.5L Турбодизель (05/2015–04/2017) • 5-МКПП • 215 Н·м' },
        originalMsrp: { en: '€19,500 New', de: '19.500 € Neu', ru: '€19 500 новый' },
        estUsedPrice: '€7,400',
        perkLabel: { en: 'Euro 6 Diesel • Best Commuter Choice', de: 'Euro-6-Diesel • Bester Pendler-Fiesta', ru: 'Дизель Euro 6 • Лучший для трассы' },
        remarkablePositives: {
          en: [
            'Euro 6 emissions clear European low-emission city zones',
            'Ultra-low 4.0–4.7 L/100km everyday fuel economy',
            'Strong 215 Nm torque pulls easily on motorway grades',
            'Proven dry timing belt with no wet-belt risk',
            'Late 2015–2017 facelift cabin feels freshest'
          ],
          de: [
            'Euro-6-Norm sichert freie Fahrt in Umweltzonen',
            'Extrem sparsame 4,0–4,7 L/100km im Alltagsbetrieb',
            'Starke 215 Nm Drehmoment ziehen souverän am Berg',
            'Bewährter trockener Zahnriemen ohne Ölbad-Risiko',
            'Späte 2015–2017er Baujahre bieten modernste Ausstattung'
          ],
          ru: [
            'Эко-стандарт Euro 6 без ограничений в городах',
            'Сверхнизкий расход 4,0–4,7 л/100 км в реальности',
            'Отличные 215 Н·м крутящего момента на подъёмах',
            'Классический сухой ремень ГРМ без риска мокрого ремня',
            'Свежие рестайлинговые годы выпуска 2015–2017'
          ]
        },
        notableNegatives: {
          en: [
            'DPF particulate filter dislikes short city-only trips',
            'Rarer and pricier than 1.0 EcoBoost petrol examples',
            'Diesel clatter remains noticeable when cold',
            '5-speed manual feels slightly busy above 130 km/h',
            'Tight rear legroom and compact 290 L boot'
          ],
          de: [
            'DPF-Partikelfilter mag keine reinen Kurzstrecken',
            'Seltener und teurer als vergleichbare 1.0 EcoBoost',
            'Kaltstart klingt hörbar rauer als Benziner',
            '5-Gang-Getriebe dreht über 130 km/h spürbar hoch',
            'Knapper Fond und kleiner 290-L-Kofferraum'
          ],
          ru: [
            'Сажевый фильтр DPF не любит короткие городские поездки',
            'Реже и дороже на вторичке, чем бензиновые 1.0 EcoBoost',
            'На холодную слышен характерный дизельный звук',
            '5-ступка ощущается короткой выше 130 км/ч',
            'Тесный второй ряд и багажник 290 л'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5L TDCi (XVJB / XVJC)', de: '1.5L TDCi (XVJB / XVJC)', ru: '1.5L TDCi (XVJB / XVJC)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual5',
          clutchDmf: '@clutchDmf',
          towingBraked: '900 kg',
          sprint0100: '10.9 s',
          topSpeed: '183 km/h',
          peakTorque: '215 Nm @ 1,750 rpm',
          passingPunch: { en: 'Crisp Euro 6 Diesel Pull', de: 'Satter Euro-6-Durchzug', ru: 'Бодрая тяга Euro 6' },
          realWorldFuel: '4.0–4.7 L/100km',
          tankRange: '40.5 L · ~930 km',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['Euro 6 Dry Belt', 'Proven 8V Base'], de: ['Euro-6 Trockenriemen', 'Bewährter 8V'], ru: ['Сухой ремень E6', 'Проверенный 8V'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.5L TDCi 8V (DV5) I4', de: '1.5L TDCi 8V (DV5) R4', ru: '1.5L TDCi 8V (DV5) R4' } },
                  { k: 'engineCode', v: 'XVJB / XVJC' },
                  { k: 'displacement', v: '1,499 cc' },
                  { k: 'cylinders', v: '4 / 8V' },
                  { k: 'output', v: '70 kW / 95 PS' },
                  { k: 'fuelTiming', v: { en: 'Diesel · Dry Timing Belt', de: 'Diesel · Trockener Zahnriemen', ru: 'Дизель · Сухой ремень ГРМ' } }
                ],
                note: { en: 'Later Euro 6 evolution of Ford/PSA 8-valve diesel family — combines dry-belt reliability with 930+ km real-world range.', de: 'Euro-6-Weiterentwicklung des 8V-Diesels — verbindet trockenen Zahnriemen mit über 930 km Praxisreichweite.', ru: 'Эволюция 8-клапанного дизеля под Euro 6 — сухой ремень ГРМ и запас хода более 930 км.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Efficient Euro 6 1.5L TDCi — Smartest High-Mileage Fiesta JA8',
                strengths: ['4.3 L/100km economy, 215 Nm torque, and Euro 6 city-zone freedom.', 'Dry timing belt keeps long-term repair costs predictable.'],
                watchouts: ['Needs regular motorway runs to keep the DPF clean.', 'Watch injector seals and EGR valve buildup past 150,000 km.'],
                beforeYouBuy: ['Inspect injector wells for weeping soot/tar.', 'Confirm recent dry timing belt + water pump interval.', 'Take a warm test drive ensuring clean turbo boost with no limp-mode warnings.'],
                highMileage: [
                  { tier: 'yellow', km: '60,000 km', action: 'Fuel filter & low-SAPS 5W-30 oil service', cost: '€210–€290', ifIgnored: 'Injector wear & soot buildup', damageCost: '€750–€1,400' },
                  { tier: 'yellow', km: '100,000 km', action: 'Injector seal & intercooler pipe inspection', cost: '€170–€290', ifIgnored: 'Boost leaks & carbon build-up', damageCost: '€900–€1,800' },
                  { tier: 'orange', km: '150,000 km', action: 'Dry timing belt kit, tensioner & water pump', cost: '€540–€780', ifIgnored: 'Snapped belt destroys head', damageCost: '€2,400–€3,800' },
                  { tier: 'orange', km: '170,000 km', action: 'DPF ash load check & EGR cleaning', cost: '€340–€590', ifIgnored: 'Limp mode & backpressure', damageCost: '€1,200–€2,200' },
                  { tier: 'red', km: '200,000 km', action: 'Clutch/DMF kit & front suspension bushes', cost: '€820–€1,250', ifIgnored: 'Vibration & loose steering', damageCost: '€1,500–€2,300' },
                  { tier: 'red', km: '240,000 km', action: 'Turbocharger core & injector bench check', cost: '€780–€1,300', ifIgnored: 'Boost loss & heavy smoke', damageCost: '€1,800–€2,900' }
                ]
              },
              de: {
                headline: 'Sparsamer Euro-6 1.5L TDCi — klügster Vielfahrer-Fiesta',
                strengths: ['~4,3 L/100km, 215 Nm und freie Fahrt in Euro-6-Umweltzonen.', 'Trockener Zahnriemen hält Reparaturkosten gut kalkulierbar.'],
                watchouts: ['Braucht regelmäßige Autobahnfahrten für sauberen DPF.', 'Ab 150.000 km Injektordichtungen und AGR-Ventil prüfen.'],
                beforeYouBuy: ['Injektorschächte auf Ruß/Undichtheit kontrollieren.', 'Zahnriemen- und Wasserpumpen-Intervall belegen lassen.', 'Warmgefahren auf ruckfreien Ladedruck ohne Fehlermeldung achten.'],
                highMileage: [
                  { tier: 'yellow', km: '60.000 km', action: 'Kraftstofffilter & Low-SAPS 5W-30 Ölwechsel', cost: '€210–€290', ifIgnored: 'Injektorverschleiß & Ruß', damageCost: '€750–€1.400' },
                  { tier: 'yellow', km: '100.000 km', action: 'Injektordichtungen & Ladeluftschläuche prüfen', cost: '€170–€290', ifIgnored: 'Ladedruckverlust & Verkokung', damageCost: '€900–€1.800' },
                  { tier: 'orange', km: '150.000 km', action: 'Zahnriemen, Spannrolle & Wasserpumpe wechseln', cost: '€540–€780', ifIgnored: 'Riemenriss zerstört Kopf', damageCost: '€2.400–€3.800' },
                  { tier: 'orange', km: '170.000 km', action: 'DPF-Aschebeladung & AGR reinigen', cost: '€340–€590', ifIgnored: 'Notlauf & Abgasgegendruck', damageCost: '€1.200–€2.200' },
                  { tier: 'red', km: '200.000 km', action: 'Kupplung/ZMS & Querlenker vorn', cost: '€820–€1.250', ifIgnored: 'Vibrationen & Spiel', damageCost: '€1.500–€2.300' },
                  { tier: 'red', km: '240.000 km', action: 'Turbolader & Injektoren-Prüfung', cost: '€780–€1.300', ifIgnored: 'Leistungsverlust & Rauch', damageCost: '€1.800–€2.900' }
                ]
              },
              ru: {
                headline: 'Экономичный Euro 6 1.5L TDCi — лучший Fiesta для больших пробегов',
                strengths: ['~4,3 л/100 км, 215 Н·м и свободный въезд в города Euro 6.', 'Сухой ремень ГРМ держит обслуживание в разумных рамках.'],
                watchouts: ['Требует регулярных выездов на трассу для очистки DPF.', 'После 150 000 км проверять шайбы форсунок и клапан EGR.'],
                beforeYouBuy: ['Осмотрите колодцы форсунок на нагар.', 'Уточните замену ремня ГРМ и помпы.', 'На прогретой машине проверьте ровный разгон без ошибок.'],
                highMileage: [
                  { tier: 'yellow', km: '60 000 км', action: 'Топливный фильтр и масло Low-SAPS 5W-30', cost: '€210–€290', ifIgnored: 'Износ форсунок и сажа', damageCost: '€750–€1 400' },
                  { tier: 'yellow', km: '100 000 км', action: 'Шайбы форсунок и патрубки интеркулера', cost: '€170–€290', ifIgnored: 'Утечки наддува и нагар', damageCost: '€900–€1 800' },
                  { tier: 'orange', km: '150 000 км', action: 'Комплект сухого ремня ГРМ и помпа', cost: '€540–€780', ifIgnored: 'Обрыв ремня и ремонт ГБЦ', damageCost: '€2 400–€3 800' },
                  { tier: 'orange', km: '170 000 км', action: 'Проверка зольности DPF и чистка EGR', cost: '€340–€590', ifIgnored: 'Аварийный режим', damageCost: '€1 200–€2 200' },
                  { tier: 'red', km: '200 000 км', action: 'Сцепление/ДММ и рычаги подвески', cost: '€820–€1 250', ifIgnored: 'Вибрации и люфты', damageCost: '€1 500–€2 300' },
                  { tier: 'red', km: '240 000 км', action: 'Турбина и проверка форсунок', cost: '€780–€1 300', ifIgnored: 'Потеря тяги и дымность', damageCost: '€1 800–€2 900' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['Simple iB5', '5-Speed Manual'], de: ['Einfache iB5', '5-Gang-Schalter'], ru: ['Простая iB5', '5-ст. МКПП'] } },
          buildQualityRust: { score: 7.5, badges: { en: ['Galvanized Shell', 'Facelift Trim'], de: ['Verzinkte Basis', 'Facelift-Optik'], ru: ['Оцинкованный кузов', 'Рестайлинг'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Solid Bus', 'SYNC Opt.'], de: ['Stabiles Bordnetz', 'SYNC opt.'], ru: ['Надёжная сеть', 'SYNC опц.'] } },
          rideNoiseComfort: { score: 6.5, badges: { en: ['Supple Chassis', 'Diesel Tone'], de: ['Geschmeidig', 'Diesel-Klang'], ru: ['Мягкое шасси', 'Рокот дизеля'] } },
          interiorQualityFeatures: { score: 6.8, badges: { en: ['Facelift Trim', 'Physical Buttons'], de: ['Facelift-Cockpit', 'Echte Tasten'], ru: ['Рест салон', 'Физ. кнопки'] } },
          visibilityManeuverability: { score: 7.6, badges: { en: ['10.1 m Circle', 'Rear Sensor Opt.'], de: ['10,1 m Wendekreis', 'Sensoren opt.'], ru: ['Разворот 10,1 м', 'Парктроник опц.'] } },
          safetyProtection: { score: 7.7, badges: { en: ['5★ Euro NCAP', 'City AEB Opt.'], de: ['5★ Euro NCAP', 'Notbrems opt.'], ru: ['5★ Euro NCAP', 'City AEB опц.'] } },
          passengerSpaceErgonomics: { score: 6.1, badges: { en: ['Tight Rear Knee', '2× ISOFIX'], de: ['Knapper Fond', '2× ISOFIX'], ru: ['Тесный ряд', '2× ISOFIX'] } },
          interiorBootSpace: { score: 5.3, badges: { en: ['290 L Boot', '974 L Folded'], de: ['290 L Kofferraum', '974 L geklappt'], ru: ['Багажник 290 л', '974 л слож.'] } },
          payloadTowing: { score: 5.7, badges: { en: ['460 kg Payload', '900 kg Tow'], de: ['460 kg Zuladung', '900 kg Anhängelast'], ru: ['460 кг нагр.', '900 кг прицеп'] } },
          accelerationOvertaking: { score: 5.3, badges: { en: ['10.9s 0–100', '183 km/h Top'], de: ['10,9s 0–100', '183 km/h Spitze'], ru: ['10,9с до 100', '183 км/ч'] } },
          midRangeTorquePassing: { score: 6.2, badges: { en: ['215 Nm @ 1,750', 'Effortless Pull'], de: ['215 Nm @ 1.750', 'Kräftige Mitte'], ru: ['215 Н·м @ 1 750', 'Отличная тяга'] } },
          handlingAgility: { score: 8.2, badges: { en: ['Direct EPAS', 'Balanced Chassis'], de: ['Direkte Lenkung', 'Agiles Fahrwerk'], ru: ['Точный руль', 'Собранное шасси'] } },
          brakingPerformance: { score: 7.4, badges: { en: ['~36.2 m Stop', 'Drum Rear'], de: ['~36,2 m Bremsweg', 'Trommel hinten'], ru: ['~36,2 м стоп', 'Барабаны сзади'] } },
          efficiencyFuel: { score: 9.2, badges: { en: ['4.0–4.7 L/100km', '40.5 L · ~930 km'], de: ['4,0–4,7 L/100km', '40,5 L · ~930 km'], ru: ['4,0–4,7 л/100 км', '40,5 л · ~930 км'] } },
          taxInsuranceNorm: { score: 7.8, badges: { en: ['Euro 6 · 1.5L', 'Low Diesel Tax'], de: ['Euro 6 · 1.5L', 'Günstiger Diesel'], ru: ['Euro 6 · 1.5L', 'Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['€540–780 Belt', 'Euro 6 DPF'], de: ['540–780 € Riemen', 'Euro-6 DPF'], ru: ['Ремень €540–780', 'Euro 6 DPF'] },
            repairGuide: {
              routine: [
                { when: { en: '150,000–180,000 km / 10 yrs', de: '150.000–180.000 km / 10 Jahre', ru: '150–180 тыс. км / 10 лет' }, action: { en: 'Dry timing belt kit, tensioner & water pump', de: 'Trockener Zahnriemen, Spannrolle & Wasserpumpe', ru: 'Комплект сухого ремня ГРМ, ролик и помпа' }, cost: '€540–€780' }
              ],
              critical: [
                { when: { en: '100,000–170,000 km', de: '100.000–170.000 km', ru: '100–170 тыс. км' }, action: { en: 'DPF ash loading & EGR valve carbon buildup', de: 'DPF-Aschebeladung & AGR-Verkokung', ru: 'Зольность DPF и нагар в клапане EGR' }, cost: '€340–€590', risk: { en: 'Limp mode & turbo backpressure', de: 'Notlauf & Abgasgegendruck', ru: 'Аварийный режим' }, damage: '€1,200–€2,200' }
              ]
            }
          },
          depreciationResale: { score: 7.2, badges: { en: ['Euro 6 Demand', 'Commuter Star'], de: ['Euro 6 gefragt', 'Pendler-Tipp'], ru: ['Спрос Euro 6', 'Хит трассы'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Blue Candy Metallic', code: 'OEM-FB', hex: '#1478b8', glow: 'rgba(20, 120, 184, 0.22)', isDefault: true },
    { name: 'Frozen White', code: 'OEM-FW', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.16)' },
    { name: 'Panther Black Metallic', code: 'OEM-PB', hex: '#191c22', glow: 'rgba(55, 65, 81, 0.20)' },
    { name: 'Moondust Silver', code: 'OEM-MS', hex: '#bfc6ce', glow: 'rgba(191, 198, 206, 0.16)' },
    { name: 'Magnetic Grey Metallic', code: 'OEM-MG', hex: '#4f555c', glow: 'rgba(79, 85, 92, 0.18)' },
    { name: 'Race Red', code: 'OEM-RR', hex: '#b51e28', glow: 'rgba(181, 30, 40, 0.22)' },
    { name: 'Hot Magenta Metallic', code: 'OEM-HM', hex: '#a31c58', glow: 'rgba(163, 28, 88, 0.22)' },
    { name: 'Deep Impact Blue', code: 'OEM-DI', hex: '#1a3b73', glow: 'rgba(26, 59, 115, 0.22)' }
  ],
  engineDates: {
    '1.25-duratec-82': '10/2008–04/2017',
    '1.4-duratec-96': '10/2008–10/2012',
    '1.6-tivct-120': '10/2008–10/2012',
    '1.0-tivct-80': '11/2012–04/2017',
    '1.0-ecoboost-100': '11/2012–04/2017',
    '1.0-ecoboost-125': '11/2012–04/2017',
    '1.0-ecoboost-140': '07/2014–04/2017',
    '1.6-tdci-95': '02/2010–04/2015',
    '1.5-tdci-95': '05/2015–04/2017'
  },
  inDepth: {
    defaultEngineId: '1.25-duratec-82',
    defaultGroupKey: 'duratec-na',
    verdict: {
      en: 'The seventh-generation **Ford Fiesta (JA8)** remains the **driver’s choice** of affordable European superminis, pairing sharp, communicative steering with low purchase prices and strong parts availability. For pure peace of mind, the **dry-belt 1.25L Duratec (82 HP)** is the standout used buy, avoiding turbo and wet-belt bills altogether while returning easy city reliability.\n\nIf you want stronger pace from the 2013–2017 facelift, the **1.0L EcoBoost (100/125 HP)** drives brilliantly — just never buy one without **documented WSS-M2C948-B 5W-20 oil invoices**, and avoid the **dry PowerShift (DPS6)** automatic. High-mileage commuters should target the **Euro 6 1.5L TDCi (95 HP)** for effortless 930 km tank range.',
      de: 'Der **Ford Fiesta (JA8)** gilt als der **fahraktivste Kleinwagen** seiner Generation und verbindet direkte Lenkung, günstige Anschaffungspreise und enorme Ersatzteil-Verfügbarkeit. Wer maximale Sorgenfreiheit sucht, greift zum **1.25L Duratec (82 PS)** mit klassischem trockenem Zahnriemen — komplett ohne Turbo- oder Ölbad-Riemen-Risiko.\n\nFür mehr Durchzug im Facelift ab 2013 überzeugt der **1.0L EcoBoost (100/125 PS)** spielerisch — allerdings **nur mit lückenlosen 5W-20-Ölrechnungen (WSS-M2C948-B)** und niemals mit dem **trockenen PowerShift (DPS6)**. Vielfahrer fahren mit dem **Euro-6-1.5L TDCi (95 PS)** am sparsamsten über 900 km pro Tankfüllung.',
      ru: '**Ford Fiesta (JA8)** остаётся **эталоном управляемости** среди доступных европейских субкомпактов, сочетая точный руль, низкую цену входа и огромный выбор запчастей. Для максимального спокойствия лучшим выбором является **1.25L Duratec (82 л.с.)** с сухим ремнём ГРМ — без турбины и риска мокрого ремня.\n\nЕсли нужна динамика рестайлинга 2013–2017, отлично едет **1.0L EcoBoost (100/125 л.с.)**, но покупать его стоит **только с чеками на масло 5W-20 (WSS-M2C948-B)** и без **сухого робота PowerShift (DPS6)**. Для трассы оптимален дизель **Euro 6 1.5L TDCi (95 л.с.)** с запасом хода свыше 900 км.'
    },
    engineCosts: {
      '1.25-duratec-82': { group: 'duratec-na', avgFuelL100: 6.2, fuelPrice: 1.72, tax: 78, ins: 470, service: 230 },
      '1.4-duratec-96': { group: 'duratec-na', avgFuelL100: 6.7, fuelPrice: 1.72, tax: 92, ins: 490, service: 230 },
      '1.6-tivct-120': { group: 'duratec-na', avgFuelL100: 7.0, fuelPrice: 1.72, tax: 112, ins: 550, service: 250 },
      '1.0-tivct-80': { group: 'tivct-10', avgFuelL100: 5.5, fuelPrice: 1.72, tax: 32, ins: 460, service: 280 },
      '1.0-ecoboost-100': { group: 'ecoboost-10', avgFuelL100: 5.6, fuelPrice: 1.72, tax: 36, ins: 490, service: 320 },
      '1.0-ecoboost-125': { group: 'ecoboost-10', avgFuelL100: 5.8, fuelPrice: 1.72, tax: 42, ins: 520, service: 320 },
      '1.0-ecoboost-140': { group: 'ecoboost-140', avgFuelL100: 6.1, fuelPrice: 1.72, tax: 56, ins: 590, service: 340 },
      '1.6-tdci-95': { group: 'tdci-diesel', avgFuelL100: 4.5, fuelPrice: 1.62, tax: 152, ins: 540, service: 290 },
      '1.5-tdci-95': { group: 'tdci-diesel', avgFuelL100: 4.3, fuelPrice: 1.62, tax: 142, ins: 550, service: 290 }
    },
    groups: {
      'duratec-na': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Low Engine Faults', note: 'Dry-belt Duratec units age reliably past 150,000 km.' },
            { source: 'ADAC Pannenstatistik', value: 'Minimal Breakdowns', note: 'Simple port injection avoids turbo & DPF callouts.' },
            { source: 'Owner Feedback', value: '92% Satisfaction', note: 'Praised for low bills and best-in-class steering.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Robuste Motoren', note: 'Duratec-Sauger laufen meist unauffällig über 150.000 km.' },
            { source: 'ADAC Pannenstatistik', value: 'Wenig Pannen', note: 'Schlichte Technik ohne Turbo- oder DPF-Ausfälle.' },
            { source: 'Käufer-Feedback', value: '92 % Zufriedenheit', note: 'Gelobt für niedrige Kosten und tolles Handling.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Надёжные моторы', note: 'Атмосферники Duratec уверенно ходят за 150 000 км.' },
            { source: 'ADAC Pannenstatistik', value: 'Мало поломок', note: 'Простой впрыск без турбины и DPF.' },
            { source: 'Опрос владельцев', value: '92% довольны', note: 'Хвалят за дешёвое ТО и острый руль.' }
          ]
        },
        extendedChecks: {
          en: ['Verify dry timing belt + water pump replacement receipt.', 'Check front coil springs and steering shaft joint over speed bumps.', 'Inspect tailgate bottom edge for early rust bubbling.'],
          de: ['Nachweis über Zahnriemen- und Wasserpumpenwechsel prüfen.', 'Vorderachsfedern und Lenkspindel-Gelenk über Bodenwellen testen.', 'Untere Heckklappenkante auf frühen Rost untersuchen.'],
          ru: ['Проверьте чек о замене сухого ремня ГРМ и помпы.', 'Проверьте пружины и карданчик руля на неровностях.', 'Осмотрите нижнюю кромку багажника на коррозию.']
        },
        savingsNote: {
          en: 'Avoids both EcoBoost wet timing belt bills (€1,100–€1,650) and dual-mass flywheel replacements.',
          de: 'Spart teure Ölbad-Zahnriemen-Wechsel (1.100–1.650 €) sowie Zweimassenschwungrad-Kosten.',
          ru: 'Экономит на замене мокрого ремня (€1 100–1 650) и двухмассовом маховике.'
        },
        market: {
          supplyDemand: { en: 'Massive German supply with fast resale for clean 5-door examples.', de: 'Sehr großes Angebot in Deutschland; gepflegte 5-Türer verkaufen sich schnell.', ru: 'Огромный выбор в Германии; ухоженные 5-дверки быстро уходят.' },
          sweetSpot: { en: '2014–2016 1.25L Duratec Titanium 5-door under 100,000 km (€5,800–€7,200).', de: '2014–2016er 1.25L Duratec Titanium 5-Türer unter 100 Tkm (5.800–7.200 €).', ru: '2014–2016 1.25L Duratec Titanium 5-дв. до 100 тыс. км (€5 800–7 200).' },
          outlook3to5yr: { en: 'Low depreciation floor (~€3,800–€4,900) backed by first-time buyer demand.', de: 'Sehr flacher Wertverlust (~3.800–4.900 €) dank hoher Fahranfänger-Nachfrage.', ru: 'Минимальное падение цены (€3 800–4 900) благодаря спросу на первые авто.' }
        },
        watchoutExtra: {
          en: ['Inspect spark plug wells for dampness from leaking washer jets.', 'Check reverse gear engagement when cold.'],
          de: ['Zündkerzenschächte auf Feuchtigkeit durch undichte Waschdüsen prüfen.', 'Rückwärtsgang im kalten Zustand testen.'],
          ru: ['Проверьте свечные колодцы на влагу от омывателей.', 'Проверьте включение задней передачи на холодную.']
        }
      },
      'tivct-10': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Good Chassis', note: 'Watch front springs and rear axle bushes.' },
            { source: 'Workshop Data', value: 'Wet-Belt Critical', note: 'Wrong oil ruins timing belt well before 150,000 km.' },
            { source: 'Tax Tier', value: 'Euro 5/6 Minimal', note: 'Very low annual road tax in Germany.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Gutes Fahrwerk', note: 'Vorderfedern und Buchsen im Blick behalten.' },
            { source: 'Werkstatt-Daten', value: 'Ölbad-Riemen kritisch', note: 'Falsches Öl zerstört Riemen deutlich vor 150.000 km.' },
            { source: 'Steuerklasse', value: 'Minimal (Euro 5/6)', note: 'Sehr günstige jährliche Kfz-Steuer.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Хорошее шасси', note: 'Следить за передними пружинами и втулками.' },
            { source: 'Сервисные данные', value: 'Риск мокрого ремня', note: 'Плохое масло убивает ремень до 150 000 км.' },
            { source: 'Налог', value: 'Минимальный', note: 'Очень низкий годовой налог Euro 5/6.' }
          ]
        },
        extendedChecks: {
          en: ['Audit every oil-change stamp for Ford WSS-M2C948-B 5W-20.', 'Ask for wet timing belt + oil pump belt replacement invoice.', 'Check coolant tank level and hoses for weeping.'],
          de: ['Jeden Ölwechsel auf Ford WSS-M2C948-B 5W-20 prüfen.', 'Rechnung für Ölbad-Zahnriemen-Wechsel einfordern.', 'Kühlmittelstand und Schläuche auf Spuren checken.'],
          ru: ['Проверьте допуск 5W-20 WSS-M2C948-B во всех записях ТО.', 'Запросите чек о замене мокрого ремня ГРМ.', 'Осмотрите бачок антифриза и шланги.']
        },
        savingsNote: {
          en: 'Saves on annual road tax, though the wet timing belt service erases much of that advantage over a 1.25L Duratec.',
          de: 'Spart Kfz-Steuer, doch der teure Ölbad-Riemen frisst diesen Vorteil gegenüber dem 1.25L Duratec oft wieder auf.',
          ru: 'Экономит на налоге, но дорогая замена мокрого ремня съедает выгоду по сравнению с 1.25L Duratec.'
        },
        market: {
          supplyDemand: { en: 'Common entry-level facelift cars, often discounted for wet-belt concerns.', de: 'Häufige Facelift-Einsteiger, teils mit Abschlag wegen Riemen-Sorge.', ru: 'Много базовых рестайлингов с дисконтом из-за страха ремня.' },
          sweetSpot: { en: 'Only buy with wet belt already replaced (€5,500–€6,900).', de: 'Nur mit bereits getauschtem Ölbad-Riemen kaufen (5.500–6.900 €).', ru: 'Покупать только с уже заменённым ремнём (€5 500–6 900).' },
          outlook3to5yr: { en: 'Value lags slightly behind dry-belt 1.25L Duratec peers.', de: 'Wertentwicklung liegt etwas hinter dem 1.25L Duratec.', ru: 'Ликвидность чуть ниже версии 1.25L Duratec.' }
        },
        watchoutExtra: {
          en: ['Listen for rough cold idle or low oil pressure warnings.', 'Confirm oil sump strainer was inspected if over 100,000 km.'],
          de: ['Auf unruhigen Kaltstart oder Öldruck-Warnungen achten.', 'Über 100.000 km prüfen, ob das Ölsieb kontrolliert wurde.'],
          ru: ['Прислушайтесь к ровному холодному пуску без ламп давления.', 'Свыше 100 000 км проверьте чистку маслоприёмника.']
        }
      },
      'ecoboost-10': {
        stats: {
          en: [
            { source: 'Engine Award', value: 'Punchy 1.0L Turbo', note: 'Strong low-end torque in a light 1,091 kg body.' },
            { source: 'Workshop Alert', value: 'Wet Belt Watch', note: 'Strict 5W-20 oil & early belt change essential.' },
            { source: 'TÜV Report', value: 'Solid Facelift', note: 'Typical Fiesta spring & steering joint checks apply.' }
          ],
          de: [
            { source: 'Antrieb', value: 'Spritziger Turbo', note: 'Kräftiger Durchzug im leichten 1.091-kg-Kleinwagen.' },
            { source: 'Werkstatt-Warnung', value: 'Ölbad-Riemen', note: 'Strikt 5W-20 und vorzeitiger Wechsel Pflicht.' },
            { source: 'TÜV-Report', value: 'Solides Facelift', note: 'Übliche Fiesta-Checks bei Federn und Lenkung.' }
          ],
          ru: [
            { source: 'Двигатель', value: 'Бодрый турбо 1.0', note: 'Отличная тяга для лёгкого кузова 1 091 кг.' },
            { source: 'Сервисный риск', value: 'Мокрый ремень', note: 'Строго масло 5W-20 и ранняя замена ремня.' },
            { source: 'Отчёт TÜV', value: 'Крепкий рестайл', note: 'Типичные проверки пружин и рулевой.' }
          ]
        },
        extendedChecks: {
          en: ['Verify every oil invoice lists Ford WSS-M2C948-B 5W-20.', 'Check coolant degas hose condition on 2012–2014 cars.', 'Avoid the dry PowerShift (DPS6) automatic in city traffic.'],
          de: ['Jede Ölrechnung auf Ford WSS-M2C948-B 5W-20 prüfen.', 'Kühlmittel-Entlüftungsleitung bei 2012–2014ern kontrollieren.', 'Trockenes PowerShift-Getriebe (DPS6) im Alltag meiden.'],
          ru: ['Проверьте все чеки на масло WSS-M2C948-B 5W-20.', 'Осмотрите трубку охлаждения на авто 2012–2014 гг.', 'Избегайте сухого робота PowerShift (DPS6).']
        },
        savingsNote: {
          en: 'Low fuel and tax bills shine only when budgeting proactively for the wet timing belt service.',
          de: 'Niedrige Steuer und Verbrauch lohnen sich vor allem bei eingeplantem Budget für den Ölbad-Riemen.',
          ru: 'Экономия на налоге и бензине оправдана лишь с резервом на замену мокрого ремня.'
        },
        market: {
          supplyDemand: { en: 'Most popular facelift Fiesta engine; huge selection across Germany.', de: 'Beliebtester Facelift-Motor; riesiges Angebot in Deutschland.', ru: 'Самый популярный мотор рестайлинга; огромный выбор.' },
          sweetSpot: { en: '2015–2017 125 HP Titanium manual with documented wet belt change (€7,200–€8,800).', de: '2015–2017er 125 PS Titanium Schalter mit belegtem Riemenwechsel (7.200–8.800 €).', ru: '2015–2017 125 л.с. Titanium МКПП со свежим ремнём (€7 200–8 800).' },
          outlook3to5yr: { en: 'Resale depends heavily on documented oil & wet-belt proof.', de: 'Wiederverkauf hängt stark an lückenloser Öl- und Riemenhistorie.', ru: 'Цена перепродажи напрямую зависит от истории масла и ремня.' }
        },
        watchoutExtra: {
          en: ['Listen for turbo wastegate rattle during cold-start deceleration.', 'Budget €1,100–€1,650 immediately if wet belt history is missing.'],
          de: ['Auf Rasseln am Turbo-Gestänge beim Kaltstart achten.', 'Bei fehlendem Riemen-Nachweis direkt 1.100–1.650 € einplanen.'],
          ru: ['Слушайте люфт актуатора турбины на холодную.', 'Если истории ремня нет — сразу заложите €1 100–1 650.']
        }
      },
      'ecoboost-140': {
        stats: {
          en: [
            { source: 'Performance', value: '9.0s Warm Hatch', note: 'Lively 140 HP Edition / ST-Line bridges gap to ST.' },
            { source: 'Workshop Alert', value: 'High Specific Load', note: 'Strict 10k km 5W-20 intervals protect the wet belt.' },
            { source: 'Owner Rating', value: '90% Fun Factor', note: 'Praised as affordable fun with tiny road tax.' }
          ],
          de: [
            { source: 'Fahrleistung', value: '9,0 s Warm-Hatch', note: 'Brücke zwischen Alltags-Fiesta und ST.' },
            { source: 'Werkstatt-Warnung', value: 'Hohe Literleistung', note: '10-Tkm-Ölwechsel mit 5W-20 schützen den Riemen.' },
            { source: 'Käufer-Feedback', value: '90 % Fahrspaß', note: 'Viel Agilität bei minimaler Kfz-Steuer.' }
          ],
          ru: [
            { source: 'Динамика', value: '9,0 с до 100', note: 'Мостик между обычной Fiesta и ST.' },
            { source: 'Сервисный риск', value: 'Форсировка 140 л.с./л', note: 'Замена масла 5W-20 каждые 10 тыс. км.' },
            { source: 'Отзывы', value: '90% за драйв', note: 'Много удовольствия за малый налог.' }
          ]
        },
        extendedChecks: {
          en: ['Verify stock ECU calibration (avoid cheap remaps).', 'Audit every oil change for Ford WSS-M2C948-B 5W-20.', 'Check front tyre inner edges and sport damper leaks.'],
          de: ['Serienzustand der Software prüfen (kein Billig-Tuning).', 'Alle Ölwechsel auf Ford WSS-M2C948-B 5W-20 prüfen.', 'Reifeninnenseiten und Sportdämpfer auf Ölverlust prüfen.'],
          ru: ['Проверьте заводскую прошивку без кустарного чипа.', 'Сверьте все замены масла 5W-20 WSS-M2C948-B.', 'Осмотрите износ шин и подтёки стоек.']
        },
        savingsNote: {
          en: 'Lower tax and insurance than a full Fiesta ST while offering crisp everyday pace.',
          de: 'Günstigere Steuer und Versicherung als der Fiesta ST bei sehr flottem Alltagstempo.',
          ru: 'Дешевле в налоге и страховке, чем Fiesta ST, при бодрой динамике.'
        },
        market: {
          supplyDemand: { en: 'Scarcer special-edition cars (Red/Black Edition, ST-Line) draw steady interest.', de: 'Seltenere Edition-Modelle (Red/Black, ST-Line) bleiben stabil gefragt.', ru: 'Редкие версии Edition и ST-Line стабильно интересны.' },
          sweetSpot: { en: '2015–2017 Black/Red Edition or ST-Line with wet belt done (€8,200–€9,800).', de: '2015–2017 Black/Red Edition oder ST-Line mit gemachtem Riemen (8.200–9.800 €).', ru: '2015–2017 Edition / ST-Line со свежим ремнём (€8 200–9 800).' },
          outlook3to5yr: { en: 'Clean unmolested Editions hold stronger resale than base trims.', de: 'Unverbastelte Editions halten ihren Wert besser als Standard-Trims.', ru: 'Стоковые спецверсии держат цену лучше обычных.' }
        },
        watchoutExtra: {
          en: ['Inspect coolant hoses carefully for swelling or heat cracks.', 'Budget proactively for wet timing belt past 95,000 km.'],
          de: ['Kühlschläuche genau auf Risse oder Aufquellen prüfen.', 'Ab 95.000 km vorsorglich Ölbad-Zahnriemen budgetieren.'],
          ru: ['Осмотрите патрубки охлаждения на трещины.', 'Свыше 95 000 км планируйте замену мокрого ремня.']
        }
      },
      'tdci-diesel': {
        stats: {
          en: [
            { source: 'Economy', value: '4.3 L/100km', note: '900+ km tank range suits long-distance commuters.' },
            { source: 'TÜV Report', value: 'Strong Engine Base', note: 'Dry-belt 8-valve diesels avoid wet-belt headaches.' },
            { source: 'ADAC Rating', value: 'Commuter Champion', note: 'Low running cost per km past 20,000 km/yr.' }
          ],
          de: [
            { source: 'Verbrauch', value: '4,3 L/100km Praxis', note: '900+ km Reichweite ideal für Pendler.' },
            { source: 'TÜV-Report', value: 'Robuste Basis', note: '8V-Diesel mit trockenem Zahnriemen.' },
            { source: 'ADAC-Wertung', value: 'Pendler-Tipp', note: 'Sehr geringe Kilometerkosten ab 20.000 km/Jahr.' }
          ],
          ru: [
            { source: 'Расход', value: '4,3 л/100 км', note: 'Запас хода 900+ км для трассы.' },
            { source: 'Отчёт TÜV', value: 'Крепкий мотор', note: '8-клапанный дизель с сухим ремнём ГРМ.' },
            { source: 'ADAC', value: 'Хит для трассы', note: 'Низкая цена километра при пробеге 20+ тыс. км/год.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect under engine cover around all 4 injectors for black soot/tar.', 'Confirm dry timing belt + water pump service receipt.', 'Check DPF regeneration history via warm test drive.'],
          de: ['Unter der Motorabdeckung alle 4 Injektoren auf Ruß prüfen.', 'Nachweis über Zahnriemen- und Wasserpumpenwechsel prüfen.', 'Warme Probefahrt für sauberen Ladedruck und DPF-Lauf.'],
          ru: ['Снимите крышку и проверьте форсунки на чёрный нагар.', 'Запросите чек о замене ремня ГРМ и помпы.', 'Прокатитесь на прогретой машине, проверяя тягу и DPF.']
        },
        savingsNote: {
          en: 'Huge fuel savings on high-mileage commutes while avoiding wet timing belt service bills.',
          de: 'Enorme Spritersparnis auf Langstrecke ohne teure Ölbad-Riemen-Rechnungen.',
          ru: 'Отличная экономия топлива на трассе без затрат на мокрый ремень.'
        },
        market: {
          supplyDemand: { en: 'Modest German supply; Euro 6 1.5 TDCi units sell noticeably faster.', de: 'Überschaubares Angebot; Euro-6-1.5 TDCi verkaufen sich spürbar schneller.', ru: 'Выбор скромный; Euro 6 1.5 TDCi уходят заметно быстрее.' },
          sweetSpot: { en: '2015–2017 1.5 TDCi Titanium Euro 6 under 130,000 km (€6,800–€8,400).', de: '2015–2017er 1.5 TDCi Titanium Euro 6 unter 130 Tkm (6.800–8.400 €).', ru: '2015–2017 1.5 TDCi Titanium Euro 6 до 130 тыс. км (€6 800–8 400).' },
          outlook3to5yr: { en: 'Euro 6 diesels retain solid commuter demand (~€4,500–€5,800).', de: 'Euro-6-Diesel bleiben für Pendler wertstabil (4.500–5.800 €).', ru: 'Дизели Euro 6 сохраняют спрос среди трассовых водителей (€4 500–5 800).' }
        },
        watchoutExtra: {
          en: ['Skip high-mileage diesels used exclusively for short city hops.', 'Check clutch bite point for dual-mass flywheel rattle on 1.6/1.5 TDCi.'],
          de: ['Keine Kurzstrecken-Diesel mit verstopftem DPF kaufen.', 'Kupplung und ZMS beim Anfahren auf Rasseln prüfen.'],
          ru: ['Не берите дизель из чисто городского режима.', 'Проверьте сцепление и маховик на посторонние стуки.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2013 Facelift Upgrades', de: 'Facelift-Upgrades ab 2013', ru: 'Обновления рестайлинга 2013' },
      trims: [
        { id: 'ambiente', tierClass: 'tier-1', tier: { en: 'Base Fleet Trim', de: 'Basis-Linie', ru: 'Базовая' }, name: 'Ambiente', delta: 'Base', isSweetSpot: false, summary: { en: 'No-frills urban starter often missing air conditioning.', de: 'Schlichtes Basismodell, teils ohne Klimaanlage.', ru: 'Простейшая версия, часто без кондиционера.' }, highlights: { en: ['14" steel wheels', 'ESP & 7 airbags', 'Power front windows'], de: ['14"-Stahlfelgen', 'ESP & 7 Airbags', 'E-Fenster vorn'], ru: ['Штамповки 14"', 'ESP и 7 подушек', 'ЭСП спереди'] } },
        { id: 'trend', tierClass: 'tier-2', tier: { en: 'Everyday Core', de: 'Alltags-Standard', ru: 'Стандарт' }, name: 'Trend', delta: '+€450', isSweetSpot: false, summary: { en: 'Adds everyday essentials like manual AC and body-colored trim.', de: 'Ergänzt wichtige Alltagsextras wie manuelle Klimaanlage.', ru: 'Добавляет кондиционер и окрашенные элементы кузова.' }, highlights: { en: ['Manual AC', 'Split rear bench', 'Radio/USB audio'], de: ['Manuelle Klima', '60/40-Rückbank', 'Radio/USB'], ru: ['Кондиционер', 'Спинка 60/40', 'Радио/USB'] } },
        { id: 'cool-sound', tierClass: 'tier-3', tier: { en: 'Popular Value', de: 'Beliebtes Paket', ru: 'Популярная' }, name: 'Cool & Sound', delta: '+€750', isSweetSpot: false, summary: { en: 'German best-seller package with AC, Bluetooth, and heated screen opt.', de: 'Deutscher Bestseller mit Klima, Bluetooth und günstigerem Paketpreis.', ru: 'Немецкий хит продаж с кондиционером и Bluetooth.' }, highlights: { en: ['Air conditioning', 'CD/Bluetooth audio', 'Multi-function wheel'], de: ['Klimaanlage', 'Bluetooth-Audio', 'Multifunktionslenkrad'], ru: ['Кондиционер', 'Bluetooth-аудио', 'Мультируль'] } },
        { id: 'titanium', tierClass: 'tier-5', tier: { en: 'Top Comfort Trim', de: 'Komfort-Topmodell', ru: 'Топ-комфорт' }, name: 'Titanium', delta: '+€1,200', isSweetSpot: true, summary: { en: 'Best used-market balance: alloys, LED DRLs, chrome trim & ambient cabin.', de: 'Bester Kauf-Tipp: Alus, LED-Tagfahrlicht, Chrom-Optik und wohnlicher Innenraum.', ru: 'Лучший выбор: литые диски, ДХО, хром и улучшенный салон.' }, highlights: { en: ['15"/16" alloys', 'LED DRL & fog lights', 'Auto climate / SYNC opt.'], de: ['15"/16"-Alufelgen', 'LED-Tagfahrlicht & Nebel', 'Klimaautomatik / SYNC opt.'], ru: ['Диски 15"/16"', 'LED ДХО и ПТФ', 'Климат / SYNC опц.'] } },
        { id: 'st-line', tierClass: 'tier-7', tier: { en: 'Sport Styling', de: 'Sport-Optik', ru: 'Спорт-линия' }, name: 'Sport / ST-Line', delta: '+€1,900', isSweetSpot: false, summary: { en: 'Lowered sport suspension, honeycomb grille & bolstered seats without ST running costs.', de: 'Sportfahrwerk, Wabengrill und Sportsitze ohne hohe ST-Unterhaltskosten.', ru: 'Спортивная подвеска, решётка соты и кресла без цены содержания ST.' }, highlights: { en: ['Sport body kit', '16"/17" dark alloys', 'Sport suspension & seats'], de: ['Sport-Bodykit', '16"/17"-Alufelgen', 'Sportfahrwerk & -sitze'], ru: ['Спорт-обвес', 'Диски 16"/17"', 'Спортподвеска и кресла'] } }
      ],
      matrix: [
        { feature: { en: '7 Airbags & ESP', de: '7 Airbags & ESP', ru: '7 подушек и ESP' }, vals: ['std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Air Conditioning', de: 'Klimaanlage', ru: 'Кондиционер' }, vals: ['opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Alloy Wheels', de: 'Leichtmetallfelgen', ru: 'Литые диски' }, vals: ['no', 'opt', 'opt', 'std', 'std'] },
        { feature: { en: 'LED DRL / Fog Lights', de: 'LED-Tagfahrlicht / Nebel', ru: 'LED ДХО / ПТФ' }, vals: ['no', 'no', 'opt', 'std', 'std'] },
        { feature: { en: 'SYNC / Bluetooth Audio', de: 'SYNC / Bluetooth', ru: 'SYNC / Bluetooth' }, vals: ['no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Sport Suspension & Kit', de: 'Sportfahrwerk & Optik', ru: 'Спортподвеска и обвес' }, vals: ['no', 'no', 'no', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: ['Facelift models swap shiny silver dash trim for cleaner dark-matte switchgear.', 'Heated Quickclear windscreen is a prized winter option in Germany.', 'Two-position adjustable boot floor (Titanium+) eliminates the loading lip step.'],
        de: ['Facelift-Modelle bieten eine edlere, dunkler gehaltene Mittelkonsole.', 'Beheizbare Frontscheibe (Quickclear) ist ein großer Pluspunkt im Winter.', 'Doppelter Ladeboden (ab Titanium) verhindert die Stufe im Kofferraum.'],
        ru: ['Рестайлинг получил более аккуратную тёмную отделку консоли.', 'Обогрев лобового стекла Quickclear — огромный плюс зимой.', 'Двойной пол багажника (с Titanium) убирает ступеньку.']
      },
      cabinByPowertrain: {
        default: {
          en: 'Driver-focused cockpit with low seating position and responsive physical controls.',
          de: 'Fahrerorientiertes Cockpit mit tiefer Sitzposition und echten Tasten.',
          ru: 'Кокпит с акцентом на водителя, низкой посадкой и физическими кнопками.'
        }
      },
      faceliftUpgrades: {
        en: ['Signature trapezoidal chrome grille with projector headlights & LED DRLs.', 'Introduction of 1.0L EcoBoost turbos and later Euro 6 1.5L TDCi diesel.', 'Ford SYNC connectivity, MyKey, and optional Active City Stop emergency braking.'],
        de: ['Markanter trapezförmiger Grill mit Projektorscheinwerfern & LED-Tagfahrlicht.', 'Einführung der 1.0L EcoBoost-Turbos und später des Euro-6 1.5L TDCi.', 'Ford SYNC, MyKey und optionaler Active City Stop Notbremsassistent.'],
        ru: ['Фирменная трапециевидная решётка, линзованная оптика и LED ДХО.', 'Появление турбомоторов 1.0 EcoBoost и дизеля Euro 6 1.5 TDCi.', 'Мультимедиа Ford SYNC, MyKey и опция автоторможения City Stop.']
      }
    }
  }
});
