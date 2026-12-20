// AutoDuel Vehicle Data — vw-golf-gti-5g
registerAutoDuelVehicle({
  roster: {
    id: 'vw-golf-gti-5g',
    number: '17',
    carType: 'hot-hatch',
    gridOrder: 17,
    gridLabel: 'VW Golf VII GTI / R (5G)',
    yearMake: '2013-2020 VOLKSWAGEN',
    shortTitle: 'GOLF VII GTI / R',
    fullName: '2013-2020 Volkswagen Golf VII GTI / R (Mk7/7.5)',
    rarityClass: 'rarity-legendary',
    rarityLabel: { en: 'HOT HATCH ICON', de: 'HOT-HATCH-IKONE', ru: 'ИКОНА ХОТ-ХЭТЧЕЙ' },
    drivetrain: 'FWD',
    image: 'assets/vw-golf-gti-5g.webp',
    defaultEngineId: 'gti-perf-245',
    productionSite: {
      country: 'DE',
      en: 'Germany (Wolfsburg)',
      de: 'Deutschland (Wolfsburg)',
      ru: 'Германия (Вольфсбург)'
    },

    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspSport',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: { en: 'Sport-Balanced (DCC Optional)', de: 'Straff-Ausgewogen (DCC opt.)', ru: 'Спорт-баланс (опц. DCC)' },
      highwayNoise: { en: '~68.5 dB · Refined MQB Cabin', de: '~68,5 dB · Ruhiger MQB-Innenraum', ru: '~68,5 дБ · Тихий салон MQB' },
      cabinMaterials: { en: 'Soft-Touch Dash · Clark Tartan / Alcantara', de: 'Soft-Touch-Cockpit · Karo-Stoff / Alcantara', ru: 'Мягкий пластик · Клетка Clark / Алькантара' },
      controls: '@physButtons',
      turningCircle: '10.9 m',
      visibility: { en: 'Clear Front · Classic C-Pillar', de: 'Gute Frontsicht · Breite C-Säule', ru: 'Хороший обзор вперёд · Широкая стойка C' },
      euroNcap: '★★★★★ (2012)',
      safetyTech: { en: '✓ ESP · ✓ 7 Airbags · ✓ Front Assist (Mk7.5)', de: '✓ ESP · ✓ 7 Airbags · ✓ Front Assist (7.5)', ru: '✓ ESP · ✓ 7 подушек · ✓ Front Assist (7.5)' },
      rearRoom: { en: 'Adult-Friendly Rear Bench', de: 'Erwachsenentauglicher Fond', ru: 'Полноценный задний ряд' },
      isofixEntry: { en: '✓ 2× ISOFIX · Wide 5-Door Entry', de: '✓ 2× ISOFIX · Weiter 5-Türer-Einstieg', ru: '✓ 2× ISOFIX · Удобные задние двери' },
      bootVolume: '380 L / 1,270 L',
      seatUtility: { en: '60/40 Split-Fold · Ski Hatch', de: '60/40 umklappbar · Durchlade', ru: 'Спинка 60/40 · Лючок для лыж' },
      payloadRoof: '485 kg · 75 kg Roof',
      driveline: 'FWD · XDS+ / VAQ Diff',
      chassisFeel: { en: 'Sharp, Composed & Daily-Usable', de: 'Präzise, Souverän & Alltagstauglich', ru: 'Точная, собранная и удобная каждый день' },
      tractionDiff: { en: 'FWD · VAQ Electro-Mech LSD', de: 'FWD · VAQ-Differenzialsperre', ru: 'FWD · Блокировка VAQ' },
      braking1000: '~34.2 m',
      brakeSetup: '@discsPerf',
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'VW MQ350 6-Speed Synchronized Manual', de: 'VW MQ350 6-Gang-Schaltgetriebe', ru: 'МКПП VW MQ350 (6 ступеней)' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
            { k: 'fluidService', v: { en: 'G 052 512 / 75W Gear Oil (~100,000–120,000 km)', de: 'G 052 512 / 75W Getriebeöl (~100.000–120.000 km)', ru: 'Масло G 052 512 / 75W (~100–120 тыс. км)' } }
          ],
          note: { en: 'Robust MQ350 manual handles 400+ Nm cleanly; check clutch bite on tuned examples.', de: 'Kräftiges MQ350-Schaltgetriebe verkraftet 400+ Nm; bei getunten Wagen Kupplung prüfen.', ru: 'Выносливая МКПП MQ350 держит 400+ Н·м; на чипованных авто проверяйте сцепление.' }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspMultiLink' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            { k: 'damperSetup', v: { en: 'Sport MacPherson / Multi-Link (−15 mm · DCC Optional)', de: 'Sportfahrwerk (−15 mm · DCC adaptiv opt.)', ru: 'Спортподвеска (−15 мм · опц. DCC)' } },
            { k: 'seatSupport', v: { en: 'Top Sport Bolstered Seats · Clark Tartan / Alcantara', de: 'Top-Sportsitze · Karo-Stoff / Alcantara', ru: 'Спортивные кресла · Клетка Clark / Алькантара' } }
          ],
          note: { en: 'Firm yet remarkably composed daily ride; DCC adaptive dampers soften rough urban cobbles noticeably.', de: 'Straff, aber im Alltag angenehm ausgewogen; mit DCC-Dämpfern spürbar komfortabler auf Kopfsteinpflaster.', ru: 'Плотная, но комфортная для города настройка; адаптивные амортизаторы DCC заметно смягчают стыки.' }
        },
        highwayNoise: {
          specs: [
            { k: 'cabinNoise130', v: { en: '~68.5 dB(A) at 130 km/h', de: '~68,5 dB(A) bei 130 km/h', ru: '~68,5 дБ(А) при 130 км/ч' } },
            { k: 'acousticGlass', v: { en: 'Acoustic Windscreen · Triple Door Seals', de: 'Akustik-Frontscheibe · Dreifache Türdichtungen', ru: 'Акустическое лобовое · Тройные уплотнители' } }
          ],
          note: { en: 'Quieter and more refined at motorway speeds than most hot-hatch rivals.', de: 'Auf der Autobahn ruhiger und kultivierter als die meisten Hot-Hatch-Konkurrenten.', ru: 'Тише и благороднее на трассе, чем большинство конкурентов среди хот-хэтчей.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Soft-Touch Upper Dash · Honeycomb / Piano Trim · Red Ambient', de: 'Soft-Touch-Cockpit · Waben-Dekor · Rote Ambientebeleuchtung', ru: 'Мягкий верх панели · Декор под соты · Красная подсветка' } },
            { k: 'buildFit', v: { en: 'Tight MQB Panel Gaps · Physical Climate Dials', de: 'Saubere Spaltmaße · Echte Klima-Drehregler', ru: 'Плотная сборка MQB · Физические крутилки климата' } }
          ],
          note: { en: 'Iconic Clark tartan cloth or Alcantara bolsters paired with intuitive VW physical switchgear.', de: 'Legendärer Karo-Stoff oder Alcantara kombiniert mit intuitiver physischer VW-Bedienung.', ru: 'Фирменная клетка Clark или алькантара в сочетании с эталонной эргономикой VW.' }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '10.9 m' },
            { k: 'bodyDimensions', v: '4,268 × 1,790 mm' }
          ],
          note: { en: 'Compact 4.27 m footprint with progressive variable-ratio rack makes city parking effortless.', de: 'Kompakte 4,27 m Länge und Progressivlenkung machen Einparken in der Stadt mühelos.', ru: 'Компактная длина 4,27 м и прогрессивная рейка упрощают парковку в городе.' }
        },
        visibility: {
          specs: [
            { k: 'sightlines', v: { en: 'Clean Glasshouse · Thin A-Pillars · Wide C-Pillar', de: 'Gute Rundumsicht · Schlanke A-Säulen · Breite C-Säule', ru: 'Хороший обзор · Тонкие передние стойки · Широкая стойка C' } },
            { k: 'parkingAids', v: { en: 'Front & Rear PDC Standard on Performance / R', de: 'PDC vorn/hinten Serie bei Performance / R', ru: 'Парктроники спереди и сзади в базе Performance / R' } }
          ],
          note: { en: 'Upright greenhouse and large mirrors give far better everyday visibility than coupe-like rivals.', de: 'Aufrechte Fensterlinie und große Spiegel bieten deutlich bessere Sicht als Coupé-Konkurrenten.', ru: 'Высокое остекление и крупные зеркала дают лучший обзор среди хот-хэтчей.' }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2012)' },
            { k: 'ncapBreakdown', v: { en: '94% Adult · 89% Child · 65% Pedestrian', de: '94 % Erwachsene · 89 % Kinder · 65 % Fußgänger', ru: '94% Взрослые · 89% Дети · 65% Пешеходы' } },
            { k: 'airbagsCount', v: { en: '7 Airbags (incl. Driver Knee Airbag)', de: '7 Airbags (inkl. Fahrer-Knieairbag)', ru: '7 подушек (вкл. коленную водителя)' } }
          ],
          note: { en: 'Strong 5-star MQB crash structure with standard Multi-Collision Brake and knee airbag.', de: 'Starke 5-Sterne-MQB-Zelle mit Multikollisionsbremse und Knieairbag serienmäßig.', ru: 'Крепкий 5-звёздочный кузов MQB с системой предотвращения вторичных столкновений.' }
        },
        safetyTech: {
          specs: [
            { k: 'activeAssists', v: { en: '✓ ESP · ✓ XDS+ · ✓ Front Assist AEB (Mk7.5)', de: '✓ ESP · ✓ XDS+ · ✓ Front Assist Notbrems (7.5)', ru: '✓ ESP · ✓ XDS+ · ✓ Автоторможение Front Assist (7.5)' } }
          ],
          note: { en: 'Mk7.5 facelift models (2017+) commonly carry Front Assist AEB and optional ACC.', de: 'Facelift-Modelle ab 2017 besitzen meist Front Assist und optionales ACC.', ru: 'Рестайлинг Mk7.5 (с 2017) обычно оснащён автоторможением Front Assist и ACC.' }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,631 mm' },
            { k: 'rearLegHead', v: { en: 'Adult-Friendly Rear Bench (up to ~1.86 m)', de: 'Erwachsenentauglicher Fond bis ca. 1,86 m', ru: 'Удобный задний ряд для взрослых до ~1,86 м' } }
          ],
          note: { en: 'Genuine 5-seat family usability in 5-door form (Clubsport S deletes rear seats).', de: 'Volle Alltagstauglichkeit als 5-Türer (Clubsport S ohne Rückbank als 2-Sitzer).', ru: 'Полноценный 5-местный салон (кроме 2-местного Clubsport S).' }
        },
        isofixEntry: {
          specs: [
            { k: 'isofixAccess', v: { en: '✓ 2× Outer ISOFIX · Wide Rear Doors', de: '✓ 2× ISOFIX außen · Große Türausschnitte', ru: '✓ 2× ISOFIX · Широкий дверной проём' } }
          ],
          note: { en: 'Exposed ISOFIX anchors on all standard 5-seat models.', de: 'Gut zugängliche ISOFIX-Ösen bei allen regulären 5-Sitzern.', ru: 'Удобные крепления ISOFIX на всех 5-местных версиях.' }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [
            { k: 'bootUpDown', v: '380 L / 1,270 L' },
            { k: 'loadSill', v: { en: '~665 mm · Dual-Height Floor (GTI/GTD)', de: '~665 mm · Variabler Ladeboden (GTI/GTD)', ru: '~665 мм · Двухуровневый пол (GTI/GTD)' } }
          ],
          note: { en: '380 L on GTI/GTD; Golf R drops to 343 L for Haldex rear axle, GTE drops to 272 L for battery.', de: '380 L bei GTI/GTD; Golf R bietet 343 L (Allrad), GTE 272 L (Akku).', ru: '380 л у GTI/GTD; у Golf R 343 л из-за полного привода, у GTE 272 л из-за батареи.' }
        },
        seatUtility: {
          specs: [
            { k: 'foldingMech', v: { en: '60/40 Split-Fold · Ski Pass-Through', de: '60/40 klappbar · Durchladeklappe', ru: 'Спинка 60/40 · Лючок для длинномеров' } }
          ],
          note: { en: 'Practical hatchback versatility even in high-output trim.', de: 'Volle Kombi-ähnliche Alltagsnutzung auch als starkes Sportmodell.', ru: 'Практичный кузов хэтчбек даже в заряженных версиях.' }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '485 kg' },
            { k: 'roofLoad', v: '75 kg' }
          ],
          note: { en: 'GTD/GTE/GTI allow 1,400–1,600 kg braked towing; Clubsport S & R360S are unrated for towing.', de: 'GTD/GTE/GTI ziehen 1.400–1.600 kg gebremst; Clubsport S & R360S ohne Anhängelast.', ru: 'GTD/GTE/GTI тянут 1 400–1 600 кг; у Clubsport S и R360S буксировка не сертифицирована.' }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [
            { k: 'kerbWeight', v: '1,351–1,540 kg' },
            { k: 'tyreSizes', v: '225/40 R18 · 235/35 R19' }
          ],
          note: { en: 'Neutral, confidence-inspiring MQB balance; VAQ e-LSD pulls the nose sharply out of apexes.', de: 'Neutrales, vertrauenerweckendes MQB-Chassis; die VAQ-Sperre zieht sauber aus Kurven.', ru: 'Понятное и точное шасси MQB; блокировка VAQ отлично ввинчивает передок в поворот.' }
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
        gtdCruiser: {
          en: 'You want GTI looks with diesel range: 380 Nm pulls effortlessly on the autobahn while burning ~5.4 L/100km.',
          de: 'Du willst GTI-Optik mit Diesel-Reichweite: 380 Nm ziehen souverän bei ca. 5,4 L/100km.',
          ru: 'Ты хочешь облик GTI с дизельным запасом хода: 380 Н·м уверенно тянут при расходе ~5,4 л/100 км.'
        },
        gteCommuter: {
          en: 'You can charge daily at home or work: Silent ~35 km EV commuting paired with 204 HP hybrid punch.',
          de: 'Du kannst täglich laden: Leises E-Pendeln (~35 km) plus 204 PS Systemleistung.',
          ru: 'У тебя есть ежедневная зарядка: Тихие поездки на электротяге (~35 км) и 204 л.с. на трассе.'
        },
        gteSmallBoot: {
          en: 'You need full 380 L luggage space: The GTE battery cuts boot volume down to just 272 L.',
          de: 'Du brauchst volle 380 L Kofferraum: Der GTE-Akku verkleinert den Stauraum auf 272 L.',
          ru: 'Тебе нужен полный багажник: Батарея GTE урезает объём до 272 л.'
        },
        gtiDailyAllRounder: {
          en: 'You want one car that does everything: Comfortable 5-door practicality, discreet cabin, and 6.2–6.4 s pace.',
          de: 'Du suchst einen echten Alleskönner: Bequemer 5-Türer, edler Innenraum und 6,2–6,4 s auf 100.',
          ru: 'Тебе нужен универсальный хот-хэтч: Удобный 5-дверный кузов, тихий салон и разгон 6,2–6,4 с.'
        },
        gtiVaqGrip: {
          en: 'You love spirited B-road cornering: The Performance/TCR VAQ mechanical e-LSD eliminates inside-wheel spin.',
          de: 'Du liebst kurvige Landstraßen: Die VAQ-Vorderachssperre verhindert Durchdrehen am Kurvenausgang.',
          ru: 'Ты любишь активную езду по извилистым дорогам: Блокировка VAQ убирает пробуксовку на выходе.'
        },
        gtiCollectorHold: {
          en: 'You value strong resale: Unmodified Mk7.5 GTI Performance, TCR, and Clubsport hold value exceptionally well.',
          de: 'Du achtest auf Werterhalt: Originale GTI Performance, TCR und Clubsport bleiben extrem wertstabil.',
          ru: 'Тебе важна ликвидность: Стоковые GTI Performance, TCR и Clubsport отлично держат цену.'
        },
        rAllWeather: {
          en: 'You want year-round all-wheel traction: Haldex 4Motion launches cleanly in rain or snow in 4.6–4.9 s.',
          de: 'Du willst Ganzjahres-Traktion: Haldex-Allrad sprintet bei Regen wie Schnee in 4,6–4,9 s.',
          ru: 'Тебе нужен всесезонный зацеп: Полный привод 4Motion выстреливает за 4,6–4,9 с в любую погоду.'
        },
        clubsportTrack: {
          en: 'You want pure motorsport focus: Bucket-seat/lightweight Clubsport S and R360S deliver sharpest track pace.',
          de: 'Du willst kompromisslose Performance: Clubsport S und R360S liefern maximale Fahrdynamik.',
          ru: 'Ты ищешь максимум драйва: Облегчённый Clubsport S и 360-сильный R360S созданы для скорости.'
        },
        watchTunedHistory: {
          en: 'You hate buying someone else’s project: Heavily tuned EA888 cars risk worn clutches, turbos, and voided histories.',
          de: 'Du willst kein Bastler-Auto: Stark gechippte EA888 bergen Risiken für Kupplung, Lader und Historie.',
          ru: 'Ты не хочешь чужой тюнинг-проект: После агрессивного чипа страдают сцепление, турбина и ресурс.'
        },
        twoSeaterCompromise: {
          en: 'You carry rear passengers: Clubsport S removes the rear bench completely (strict 2-seater) with zero towing.',
          de: 'Du brauchst Rücksitze: Der Clubsport S ist ein reiner 2-Sitzer ohne Rückbank und Anhängelast.',
          ru: 'Тебе нужны задние места: В Clubsport S полностью удалён задний диван — это строгий 2-местный авто.'
        }
      }
    },
    buyerFitGroups: {
      'gtd': {
        summary: { en: 'High-torque motorway GT diesel combining GTI chassis poise with ~5.4 L/100km long-distance economy.', de: 'Drehmomentstarker Langstrecken-GT-Diesel mit GTI-Chassis und ca. 5,4 L/100km Verbrauch.', ru: 'Тяговитый дизельный GT с шасси GTI и расходом ~5,4 л/100 км на трассе.' },
        ideal: ['gtdCruiser', 'globalDieselLongRange', 'gtiDailyAllRounder'],
        skip: ['globalDieselShortTripRisk', 'globalHotHatchRunningCosts', 'watchTunedHistory']
      },
      'gte': {
        summary: { en: '204 HP plug-in hybrid pairing silent urban EV commuting with low tax and punchy 350 Nm boost.', de: '204-PS-Plug-in-Hybrid für leises E-Pendeln, niedrige Steuer und 350 Nm Schub.', ru: '204-сильный гибрид PHEV для тихих городских поездок и бодрого разгона 350 Н·м.' },
        ideal: ['gteCommuter', 'globalPetrolCityZones', 'gtiDailyAllRounder'],
        skip: ['gteSmallBoot', 'globalHotHatchRunningCosts', 'watchTunedHistory']
      },
      'gti': {
        summary: { en: 'Benchmark everyday hot hatch balancing refined 5-door comfort, strong EA888 Gen3 pace, and top resale.', de: 'Maßstab der Hot-Hatch-Klasse: 5-Türer-Komfort, starker EA888 Gen3 und Top-Werterhalt.', ru: 'Эталонный повседневный хот-хэтч: комфорт, тяговитый EA888 Gen3 и высокая ликвидность.' },
        ideal: ['gtiDailyAllRounder', 'gtiVaqGrip', 'gtiCollectorHold'],
        skip: ['globalHotHatchStiff', 'globalHotHatchRunningCosts', 'watchTunedHistory']
      },
      'clubsport-tcr': {
        summary: { en: 'Focused limited-edition FWD icons with IS38 turbo punch, sharper aero, and collector-grade value.', de: 'Fokussierte Fronttriebler-Sondermodelle mit IS38-Turbo, schärferer Aero und Sammlerwert.', ru: 'Редкие переднеприводные спецверсии с турбиной IS38, острой рулёжкой и высоким спросом.' },
        ideal: ['gtiVaqGrip', 'gtiCollectorHold', 'clubsportTrack'],
        skip: ['globalHotHatchStiff', 'globalHotHatchRunningCosts', 'twoSeaterCompromise']
      },
      'r-awd': {
        summary: { en: 'All-weather 300–360 HP Haldex 4Motion flagship delivering supercar wet-weather traction in a Golf shell.', de: 'Allwetter-Flaggschiff mit 300–360 PS und Haldex-Allrad für maximale Traktion bei jedem Wetter.', ru: 'Всепогодный полноприводный флагман (300–360 л.с.) с ураганным стартом в любую погоду.' },
        ideal: ['rAllWeather', 'gtiDailyAllRounder', 'gtiCollectorHold'],
        skip: ['globalHotHatchStiff', 'globalHotHatchRunningCosts', 'watchTunedHistory']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid Galvanized MQB Shell — Watch Rear Subframe & Stone-Chipped Sills',
          strengths: ['Zinc-galvanized body resists outer panel rust well even after salted winters.'],
          watchouts: ['Inspect rear subframe mounts and front wishbone rear bushes on cars past 120,000 km.'],
          beforeYouBuy: ['Check lower front bumper, sills, and jacking points for kerb scrapes or lift damage.']
        },
        de: {
          headline: 'Verzinkte MQB-Karosserie — Hinterachsträger & Schweller prüfen',
          strengths: ['Verzinkte Außenbleche trotzen Streusalz sehr gut.'],
          watchouts: ['Hinterachsträger und hintere Querlenkerbuchsen ab 120.000 km auf Verschleiß prüfen.'],
          beforeYouBuy: ['Frontlippe, Schweller und Wagenheberaufnahmen auf Aufsetzer kontrollieren.']
        },
        ru: {
          headline: 'Оцинкованный кузов MQB — Осмотрите подрамник и пороги',
          strengths: ['Оцинкованные панели отлично держат зимние реагенты без сквозной ржавчины.'],
          watchouts: ['На пробеге 120+ тыс. км проверьте задний подрамник и сайлентблоки передних рычагов.'],
          beforeYouBuy: ['Осмотрите нижнюю губу бампера, пороги и места под домкрат на сколы и замятия.']
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Reliable MQB Electrics — Check Infotainment Screen & SOS/ACC Sensors',
          strengths: ['Physical climate dials and straightforward CAN modules age far better than Mk8 touch interiors.'],
          watchouts: ['Water ingress into rear tailgate emblem camera/latch or door-handle keyless antennas.'],
          beforeYouBuy: ['Test both keys, keyless entry on all doors, DCC modes (if fitted), and reverse camera.']
        },
        de: {
          headline: 'Solide MQB-Elektrik — Infotainment, Rückfahrkamera & Keyless testen',
          strengths: ['Echte Klima-Drehregler und ausgereifte Steuergeräte altern deutlich störungsfreier als im Nachfolger.'],
          watchouts: ['Feuchtigkeit am Heckklappen-Taster/Kamera-Modul und Keyless-Türgriffen.'],
          beforeYouBuy: ['Beide Schlüssel, Keyless-Sensoren, DCC-Modi (falls verbaut) und Kamera testen.']
        },
        ru: {
          headline: 'Надёжная электрика MQB — Проверьте камеру в значке VW и Keyless',
          strengths: ['Физические крутилки климата и зрелые блоки MQB намного стабильнее сенсорного Mk8.'],
          watchouts: ['Влага в механизме камеры в задней эмблеме и датчиках бесключевого доступа в ручках.'],
          beforeYouBuy: ['Проверьте оба ключа, датчики Keyless на дверях, режимы DCC и выдвижную камеру.']
        }
      }
    },
    dossierGroups: {
      'gtd': ['buildQualityRust', 'electronicsReliability'],
      'gte': ['buildQualityRust', 'electronicsReliability'],
      'gti': ['buildQualityRust', 'electronicsReliability'],
      'clubsport-tcr': ['buildQualityRust', 'electronicsReliability'],
      'r-awd': ['buildQualityRust', 'electronicsReliability']
    },

    sharedGearboxes: {
      'mq350-6mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'VW MQ350 · 6-Speed Synchronized Manual', de: 'VW MQ350 · 6-Gang-Schaltgetriebe', ru: 'VW MQ350 · 6-ст. Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      },
      'dq250-6dsg': {
        category: 'automatic',
        label: { en: '6-Speed Wet DSG', de: '6-Gang Nass-DSG', ru: '6-ст. Мокрая DSG' },
        shortLabel: { en: '6-DSG', de: '6-DSG', ru: '6-DSG' },
        subLabel: { en: 'VW DQ250 · Wet Dual-Clutch Automatic', de: 'VW DQ250 · Nasses Doppelkupplungsgetriebe', ru: 'VW DQ250 · Мокрый робот DSG' },
        specOverrides: { gearbox: '@dsg6Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ250 (02E) Wet 6-Speed Dual-Clutch', de: 'VW DQ250 (02E) Nasses 6-Gang-DSG', ru: 'VW DQ250 (02E) Мокрый 6-ст. робот DSG' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse · Paddle Shift', de: '6 Vorwärts + Rückwärts · Schaltwippen', ru: '6 вперёд + задняя · Лепестки' } },
                { k: 'fluidService', v: { en: 'G 052 182 DSG Fluid + Filter (Every 60,000 km)', de: 'G 052 182 DSG-Öl + Filter (alle 60.000 km)', ru: 'Масло G 052 182 + фильтр (каждые 60 000 км)' } }
              ],
              note: { en: 'Proven high-torque wet dual-clutch; crisp shifts and iconic DSG exhaust farts when serviced every 60,000 km.', de: 'Bewährtes nasses Doppelkupplungsgetriebe; hält hohe Drehmomente bei strengem 60.000-km-Ölwechsel.', ru: 'Проверенный мокрый робот под высокий момент; надёжен при замене масла каждые 60 000 км.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Tough Wet 6-DSG', '60k km Oil Service'], de: ['Robustes Nass-6-DSG', '60 Tkm Ölservice'], ru: ['Крепкая 6-DSG', 'ТО раз в 60 тыс.'] } }
        },
        dossier: {
          en: {
            headline: 'Tough Wet 6-Speed DSG (DQ250) — Strict 60,000 km Fluid & Filter Service',
            strengths: ['Handles 380–450+ Nm cleanly with rapid upshifts and launch control.'],
            watchouts: ['Skipped 60,000 km oil changes cause mechatronic solenoid wear and jerky low-speed creep.'],
            beforeYouBuy: ['Verify stamped 60,000 km DSG fluid changes and test smooth warm creep in D and R.']
          },
          de: {
            headline: 'Robustes nasses 6-DSG (DQ250) — Ölwechsel alle 60.000 km Pflicht',
            strengths: ['Verkraftet 380–450+ Nm souverän mit blitzschnellen Schaltvorgängen.'],
            watchouts: ['Überzogene 60.000-km-Intervalle schädigen Mechatronik und Anfahrkomfort.'],
            beforeYouBuy: ['Nachweise für 60.000-km-DSG-Ölwechsel prüfen und sanftes Anrollen in D/R testen.']
          },
          ru: {
            headline: 'Выносливая мокрая 6-DSG (DQ250) — Меняйте масло строго раз в 60 000 км',
            strengths: ['Уверенно переваривает 380–450+ Н·м и обеспечивает молниеносные переключения.'],
            watchouts: ['Пропущенные замены масла раз в 60 тыс. км ведут к износу соленоидов мехатроника.'],
            beforeYouBuy: ['Проверьте чеки на замену масла DSG каждые 60 тыс. км и плавность трогания в D/R.']
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: 'Every 60,000 km', de: 'Alle 60.000 km', ru: 'Каждые 60 000 км' }, action: { en: 'DQ250 wet DSG fluid & cartridge filter service', de: 'DQ250 Nass-DSG Öl- & Filterservice', ru: 'Замена масла и фильтра мокрой DSG DQ250' }, cost: '€260–€390' }
          ],
          critical: []
        }
      },
      'dq381-7dsg': {
        category: 'automatic',
        label: { en: '7-Speed Wet DSG', de: '7-Gang Nass-DSG', ru: '7-ст. Мокрая DSG' },
        shortLabel: { en: '7-DSG', de: '7-DSG', ru: '7-DSG' },
        subLabel: { en: 'VW DQ381 · 7-Speed Wet Dual-Clutch', de: 'VW DQ381 · Nasses 7-Gang-DSG', ru: 'VW DQ381 · Мокрый 7-ст. робот DSG' },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ381 (0GC) Wet 7-Speed Dual-Clutch', de: 'VW DQ381 (0GC) Nasses 7-Gang-DSG', ru: 'VW DQ381 (0GC) Мокрый 7-ст. робот DSG' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse · Taller Cruise Gear', de: '7 Vorwärts + Rückwärts · Lange 7. Fahrstufe', ru: '7 вперёд + задняя · Длинная 7-я передача' } },
                { k: 'fluidService', v: { en: 'G 055 529 DSG Fluid (60,000–120,000 km)', de: 'G 055 529 DSG-Öl (60.000–120.000 km)', ru: 'Масло G 055 529 (60–120 тыс. км)' } }
              ],
              note: { en: 'Facelift Mk7.5 wet 7-speed unit drops highway rpm and improves cruising economy over the 6-speed DQ250.', de: 'Das Facelift-7-Gang-Nass-DSG senkt die Autobahndrehzahl spürbar gegenüber dem DQ250.', ru: 'Рестайлинговый мокрый 7-DSG снижает обороты и расход на трассе по сравнению с DQ250.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.6, badges: { en: ['Refined Wet 7-DSG', 'Lower Highway RPM'], de: ['Feines Nass-7-DSG', 'Niedrige Drehzahl'], ru: ['Современная 7-DSG', 'Ниже обороты трассы'] } }
        },
        dossier: {
          en: {
            headline: 'Refined Wet 7-Speed DSG (DQ381) — Low-Friction Cruising & High Torque Capacity',
            strengths: ['7th gear lowers 130 km/h revs by ~350 rpm while handling 420+ Nm reliably.'],
            watchouts: ['Early 2017–2018 units can weep from the auxiliary electric oil pump seal; service every 60–80k km.'],
            beforeYouBuy: ['Check underside of bellhousing for oil mist and verify smooth 1–2–3 downshifts when hot.']
          },
          de: {
            headline: 'Ausgereiftes nasses 7-DSG (DQ381) — Ruhige Autobahn & hohe Belastbarkeit',
            strengths: ['Der 7. Gang senkt die Drehzahl bei 130 km/h deutlich und verkraftet 420+ Nm problemlos.'],
            watchouts: ['Frühe 2017–2018er Exemplare schwitzen teils an der elektrischen Zusatzölpumpe; Wechsel alle 60–80 Tkm ratsam.'],
            beforeYouBuy: ['Getriebeglocke unten auf Ölnebel prüfen und sanftes Herunterschalten 3–2–1 warm testen.']
          },
          ru: {
            headline: 'Современная мокрая 7-DSG (DQ381) — Тихая трасса и высокий запас прочности',
            strengths: ['7-я передача заметно снижает обороты на 130 км/ч и спокойно держит 420+ Н·м.'],
            watchouts: ['На ранних авто 2017–2018 гг. встречается запотевание по доп. электронасосу масла; меняйте масло раз в 60–80 тыс. км.'],
            beforeYouBuy: ['Осмотрите низ картера КПП на запотевания и проверьте плавность переключений вниз на горячую.']
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: 'Every 60,000–80,000 km', de: 'Alle 60.000–80.000 km', ru: 'Каждые 60–80 тыс. км' }, action: { en: 'DQ381 wet 7-DSG fluid & filter service', de: 'DQ381 Nass-7-DSG Öl- & Filterservice', ru: 'Замена масла и фильтра 7-DSG DQ381' }, cost: '€280–€420' }
          ],
          critical: []
        }
      },
      'dq400e-6dsg': {
        category: 'automatic',
        label: { en: '6-Speed Hybrid DSG', de: '6-Gang Hybrid-DSG', ru: '6-ст. Гибрид DSG' },
        shortLabel: { en: '6-DSG (PHEV)', de: '6-DSG (PHEV)', ru: '6-DSG (PHEV)' },
        subLabel: { en: 'VW DQ400E · Integrated E-Motor Wet 6-DSG', de: 'VW DQ400E · Hybrid-Nass-DSG', ru: 'VW DQ400E · Гибридный мокрый 6-DSG' },
        specOverrides: { gearbox: '@dsg6Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'VW DQ400E Wet 6-DSG + Integrated 75 kW E-Motor', de: 'VW DQ400E Nasses 6-DSG + 75 kW E-Motor', ru: 'VW DQ400E Мокрый 6-DSG + эл. мотор 75 кВт' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse · K0 Decoupling Clutch', de: '6 Vorwärts + Rückwärts · K0-Trennkupplung', ru: '6 вперёд + задняя · Муфта K0' } },
                { k: 'fluidService', v: { en: 'DSG Fluid + Filter (Strictly Every 60,000 km)', de: 'DSG-Öl + Filter (streng alle 60.000 km)', ru: 'Масло DSG + фильтр (строго раз в 60 тыс. км)' } }
              ],
              note: { en: 'Tough wet-clutch hybrid transmission; far stronger than dry-clutch DQ200 units when serviced every 60,000 km.', de: 'Kräftiges Nasskupplungs-Hybridgetriebe; bei 60.000-km-Ölwechsel deutlich haltbarer als Trocken-DSG.', ru: 'Крепкий мокрый гибридный робот — при замене масла раз в 60 тыс. км служит намного дольше сухого DQ200.' }
            }
          }
        }
      }
    },

    engines: [
      {
        id: 'gtd-184',
        engineRef: 'vag-2.0-tdi-184',
        defaultGearboxId: 'mq350-6mt',
        gearboxes: [
          { id: 'mq350-6mt', isDefault: true },
          {
            id: 'dq250-6dsg',
            estUsedPrice: '€15,400',
            specOverrides: { sprint0100: '7.5 s', topSpeed: '228 km/h', realWorldFuel: '5.2–6.0 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.1, badges: { en: ['0–100: 7.5 s', 'DSG Shift Speed'], de: ['0–100: 7,5 s', 'DSG-Schaltzeit'], ru: ['0–100: 7,5 с', 'Быстрая DSG'] } },
              efficiencyFuel: { score: 8.0, badges: { en: ['5.2–6.0 L/100km', 'Wet 6-DSG'], de: ['5,2–6,0 L/100km', 'Nass-6-DSG'], ru: ['5,2–6,0 л/100 км', 'Мокрая 6-DSG'] } }
            }
          },
          {
            id: 'dq381-7dsg',
            estUsedPrice: '€17,200',
            specOverrides: { sprint0100: '7.4 s', topSpeed: '230 km/h', realWorldFuel: '4.9–5.7 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.2, badges: { en: ['0–100: 7.4 s', 'Wet 7-DSG'], de: ['0–100: 7,4 s', 'Nass-7-DSG'], ru: ['0–100: 7,4 с', 'Мокрая 7-DSG'] } },
              efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km', '7th Cruise Gear'], de: ['4,9–5,7 L/100km', 'Langer 7. Gang'], ru: ['4,9–5,7 л/100 км', '7-я передача'] } }
            }
          }
        ],
        buyerFitGroup: 'gtd',
        dossierGroup: 'gtd',
        isDefault: false,
        fuelType: 'diesel',
        hp: 184,
        drivetrain: 'FWD',
        shortTitle: 'GOLF VII GTD (184)',
        fullName: '2013-2019 Volkswagen Golf VII GTD (5G)',
        engineBadge: 'GTD 2.0 TDI • 184 HP',
        engineSubLabel: {
          en: 'GTD 2.0 TDI Common-Rail (03/2013–02/2019) • FWD',
          de: 'GTD 2.0 TDI Common-Rail (03/2013–02/2019) • FWD',
          ru: 'GTD 2.0 TDI Common-Rail (03/2013–02/2019) • FWD'
        },
        rarityLabel: { en: 'AUTOBAHN GT DIESEL', de: 'LANGSTRECKEN-GT', ru: 'ДИЗЕЛЬНЫЙ GT' },
        originalMsrp: { en: '€31,200 New', de: '31.200 € Neu', ru: '€31 200 новый' },
        estUsedPrice: '€14,600',
        perkLabel: { en: '380 Nm Pull · ~5.4 L/100km · 1,600 kg Towing', de: '380 Nm · ca. 5,4 L/100km · 1.600 kg Zuglast', ru: '380 Н·м · ~5,4 л/100 км · Прицеп 1 600 кг' },
        remarkablePositives: {
          en: ['210,000 km timing belt & wet 6/7-DSG options', 'Effortless 380 Nm torque & 7.5 s autobahn pace', 'Full 380 L / 1,270 L boot & 1,600 kg towing', 'Tartan GTI seats, quiet cruise & 5★ safety', '5.0–5.8 L/100km (~925 km range) & strong resale'],
          de: ['210.000-km-Zahnriemen & robuste 6/7-DSG', 'Mühelose 380 Nm & 7,5 s Autobahn-Durchzug', 'Voller 380 L Kofferraum & 1.600 kg Anhängelast', 'Karo-Sportsitze, leiser Reisekomfort & 5★ Schutz', '5,0–5,8 L/100km (~925 km) & hoher Restwert'],
          ru: ['Ремень ГРМ 210 тыс. км и мокрые 6/7-DSG', 'Уверенные 380 Н·м и 7,5 с до 100 на трассе', 'Багажник 380 / 1 270 л и прицеп 1 600 кг', 'Клетчатые сиденья GTI, тишина и 5★ Euro NCAP', 'Расход 5,0–5,8 л/100 км (~925 км) и спрос']
        },
        notableNegatives: {
          en: ['Pre-2016 CUNA units can burn oil past 150k km', 'Heavier diesel nose dulls GTI turn-in agility', 'Raised centre tunnel cramps rear middle passenger', 'Soundaktor fake exhaust & firm GTD suspension', 'Higher diesel road tax & DPF/EGR city risk'],
          de: ['Frühe CUNA vor 2016 teils mit Ölverbrauch ab 150 Tkm', 'Schwerere Diesel-Front lenkt träger ein als GTI', 'Hoher Mitteltunnel engt Fond-Mitte ein', 'Künstlicher Soundaktor & straffes Sportfahrwerk', 'Höhere Diesel-Steuer & DPF/AGR-Kurzstreckenrisiko'],
          ru: ['Ранние CUNA до 2016 г. склонны к масложору', 'Тяжёлый дизельный нос менее остр, чем GTI', 'Высокий тоннель мешает среднему пассажиру', 'Искусственный звук Soundaktor и жёсткая подвеска', 'Выше налог на дизель и риск DPF/EGR в городе']
        },
        specOverrides: {
          engineName: { en: 'GTD 2.0 TDI (184 HP)', de: 'GTD 2.0 TDI (184 PS)', ru: 'GTD 2.0 TDI (184 л.с.)' },
          gearbox: '@manual6', clutchDmf: '@clutchDmf', towingBraked: '1,600 kg',
          sprint0100: '7.5 s', topSpeed: '230 km/h',
          realWorldFuel: '5.0–5.8 L/100km', tankRange: '50 L (~925 km)', euroNorm: 'Euro 6 (Diesel)', taxInsurance: '@tierModHigh', serviceWear: '@tierMod'
        },
        subStats: {
          transmissionDriveline: { score: 8.3, badges: { en: ['Tough MQ350 6-MT', 'Optional Wet DSG'], de: ['Robustes MQ350 6-Gang', 'Optional Nass-DSG'], ru: ['Крепкая 6-МКПП MQ350', 'Опц. мокрая DSG'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized MQB Body', 'Multi-Link Rear Axle'], de: ['Verzinkte MQB-Karosserie', 'Mehrlenker-Hinterachse'], ru: ['Оцинкованный кузов MQB', 'Многорычажка сзади'] } },
          electronicsReliability: { score: 7.9, badges: { en: ['Mature MQB Electronics', 'Physical Climate Controls'], de: ['Ausgereifte MQB-Elektrik', 'Echte Klima-Drehregler'], ru: ['Зрелая электрика MQB', 'Физические крутилки'] } },
          rideNoiseComfort: { score: 7.8, badges: { en: ['Sporty Yet Quiet Cabin', 'DCC Adaptive Optional'], de: ['Straff & leise auf Tour', 'DCC adaptiv optional'], ru: ['Упругий и тихий на трассе', 'Опц. адаптивная DCC'] } },
          interiorQualityFeatures: { score: 8.4, badges: { en: ['Clark Grey Tartan Cabin', 'Soft-Touch MQB Fit'], de: ['Grauer GTD-Karo-Stoff', 'Hochwertige Verarbeitung'], ru: ['Серая клетка GTD', 'Высокое качество салона'] } },
          visibilityManeuverability: { score: 7.9, badges: { en: ['10.9m Turning Circle', 'Clear Hatchback Glasshouse'], de: ['10,9m Wendekreis', 'Gute Rundumsicht'], ru: ['Разворот 10,9 м', 'Хороший обзор'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP (94%)', '7 Airbags + Front Assist'], de: ['5★ Euro NCAP (94%)', '7 Airbags + Front Assist'], ru: ['5★ Euro NCAP (94%)', '7 подушек + Front Assist'] } },
          passengerSpaceErgonomics: { score: 7.9, badges: { en: ['Full 5-Seat Practicality', '2× Exposed ISOFIX'], de: ['Voller 5-Sitzer', '2× ISOFIX hinten'], ru: ['Полноценный 5-местный салон', '2× ISOFIX сзади'] } },
          interiorBootSpace: { score: 6.5, badges: { en: ['380 L / 1,270 L Boot', 'Dual-Height Floor'], de: ['380 L / 1.270 L Kofferraum', 'Variabler Ladeboden'], ru: ['Багажник 380 / 1 270 л', 'Двухуровневый пол'] } },
          payloadTowing: { score: 7.6, badges: { en: ['485 kg Payload · 75 kg Roof', '1,600 kg Braked Towing'], de: ['485 kg Zuladung · 75 kg Dach', '1.600 kg Anhängelast'], ru: ['Нагрузка 485 кг · Крыша 75 кг', 'Прицеп 1 600 кг'] } },
          accelerationOvertaking: { score: 8.1, badges: { en: ['0–100 km/h: 7.5 s', '230 km/h Top Speed'], de: ['0–100 km/h: 7,5 s', '230 km/h Vmax'], ru: ['0–100 км/ч: 7,5 с', 'Макс. 230 км/ч'] } },
          handlingAgility: { score: 8.1, badges: { en: ['GTI-Derived Sport Chassis', 'XDS+ Electronic Diff'], de: ['Sportfahrwerk & XDS+', 'Präzise Lenkung'], ru: ['Спортподвеска и XDS+', 'Точная рулёжка'] } },
          brakingPerformance: { score: 9.3, badges: { en: ['312 mm Front Discs', '~35.0 m 100–0 km/h'], de: ['312-mm-Scheiben vorn', '~35,0 m Bremsweg'], ru: ['Передние диски 312 мм', 'Тормозной путь ~35,0 м'] } },
          efficiencyFuel: { score: 8.2, badges: { en: ['5.0–5.8 L/100km', '~925 km Range'], de: ['5,0–5,8 L/100km', '~925 km Reichweite'], ru: ['5,0–5,8 л/100 км', 'Запас хода ~925 км'] } },
          taxInsuranceNorm: { score: 6.4, badges: { en: ['Euro 6 Diesel', 'Higher Diesel Tax'], de: ['Euro 6 Diesel', 'Höhere Diesel-Steuer'], ru: ['Euro 6 Дизель', 'Повышенный налог'] } },
          maintenanceRepairCosts: {
            score: 7.8,
            badges: { en: ['210k km Timing Belt', 'Watch Water Pump & DPF'], de: ['210 Tkm Zahnriemen', 'Wasserpumpe & DPF prüfen'], ru: ['Ремень ГРМ 210 тыс.', 'Контроль помпы и DPF'] },
            repairGuide: {
              routine: [
                { when: { en: '15,000 km / 1 yr', de: '15.000 km / 1 Jahr', ru: '15 000 км / 1 год' }, action: { en: 'Short-interval 5W-30 oil service (skip 30k LongLife) & fuel filter every 30k', de: 'Kurzer 5W-30-Ölwechsel (statt 30 Tkm Longlife) & Dieselfilter alle 30 Tkm', ru: 'Замена масла 5W-30 раз в 15 тыс. км и топливного фильтра раз в 30 тыс.' }, cost: '€180–€260' },
                { when: { en: '210,000 km', de: '210.000 km', ru: '210 000 км' }, action: { en: 'Timing belt kit, idler pulleys & switchable water pump replacement', de: 'Zahnriemen-Satz inkl. Spannrollen & schaltbarer Wasserpumpe', ru: 'Замена комплекта ремня ГРМ, роликов и управляемой помпы' }, cost: '€650–€950' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Switchable coolant water pump sleeve sticking / weeping', de: 'Schaltbare Wasserpumpe klemmt oder leckt', ru: 'Клин или течь управляемой водяной помпы' }, cost: '€480–€780', risk: { en: 'Overheating & cylinder head gasket damage', de: 'Überhitzung & Kopfdichtungsschaden', ru: 'Перегрев и пробой прокладки ГБЦ' }, damage: '€1,800–€3,200' },
                { when: { en: '140,000–200,000 km', de: '140.000–200.000 km', ru: '140–200 тыс. км' }, action: { en: 'DPF cleaning & EGR cooler/valve replacement on city-used cars', de: 'DPF-Reinigung & AGR-Ventil/-Kühler bei Stadtverkehr', ru: 'Промывка сажевого фильтра DPF и чистка/замена клапана EGR' }, cost: '€550–€1,200', risk: { en: 'Limp mode, oil dilution, and turbo bearing wear', de: 'Notlauf, Ölverdünnung & Turboschaden', ru: 'Аварийный режим, разжижение масла и износ турбины' }, damage: '€2,000–€3,600' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Strong GTD Demand', 'Clean Resale Value'], de: ['Hohe GTD-Nachfrage', 'Guter Werterhalt'], ru: ['Высокий спрос на GTD', 'Хорошая ликвидность'] } }
        }
      },
      {
        id: 'gte-204',
        engineRef: 'vag-1.4-tsi-phev-204',
        defaultGearboxId: 'dq400e-6dsg',
        gearboxes: [{ id: 'dq400e-6dsg', isDefault: true }],
        buyerFitGroup: 'gte',
        dossierGroup: 'gte',
        isDefault: false,
        fuelType: 'hybrid',
        hp: 204,
        drivetrain: 'FWD',
        shortTitle: 'GOLF VII GTE (204)',
        fullName: '2014-2020 Volkswagen Golf VII GTE PHEV (5G)',
        engineBadge: 'GTE 1.4 PHEV • 204 HP',
        engineSubLabel: {
          en: 'GTE 1.4 TSI + Electric PHEV (08/2014–05/2020) • FWD',
          de: 'GTE 1.4 TSI + E-Motor PHEV (08/2014–05/2020) • FWD',
          ru: 'GTE 1.4 TSI + электромотор PHEV (08/2014–05/2020) • FWD'
        },
        rarityLabel: { en: 'PLUG-IN HYBRID GT', de: 'PLUG-IN-HYBRID GT', ru: 'ГИБРИД PHEV GT' },
        originalMsrp: { en: '€36,900 New', de: '36.900 € Neu', ru: '€36 900 новый' },
        estUsedPrice: '€15,200',
        perkLabel: { en: '204 HP / 350 Nm · ~35 km Real EV Range · Low Tax', de: '204 PS / 350 Nm · ~35 km E-Reichweite · Niedrige Steuer', ru: '204 л.с. / 350 Н·м · ~35 км на токе · Низкий налог' },
        remarkablePositives: {
          en: ['Wet DQ400e 6-DSG & proven 1.4 TSI hybrid', 'Instant 350 Nm e-boost hits 100 km/h in 7.6 s', '5-door cabin with 1,500 kg braked towing', 'Silent 30–38 km pure-EV commute & blue tartan', '2.5–4.5 L/100km (charged) & very low road tax'],
          de: ['Nasses DQ400e-6-DSG & bewährter 1.4-TSI-Hybrid', 'Sofortige 350 Nm Systemkraft in 7,6 s auf 100', '5-Türer-Kabine mit 1.500 kg Anhängelast', 'Leise 30–38 km E-Pendeln & blaues Karo-Interieur', '2,5–4,5 L/100km (geladen) & niedrige Steuer'],
          ru: ['Мокрая 6-DSG DQ400e и надёжный гибрид 1.4 TSI', 'Мгновенные 350 Н·м и 7,6 с до 100 км/ч', '5-дверный кузов и прицеп до 1 500 кг', 'Тихие 30–38 км на электротяге и синяя клетка', 'Расход 2,5–4,5 л/100 км и минимальный налог']
        },
        notableNegatives: {
          en: ['Out-of-warranty HV battery & valve repairs costly', 'Heavy ~1,520 kg kerb weight dulls corner agility', 'Boot shrinks from 380 L to 272 L for battery', 'Brake-pedal regen transition feels artificial', 'Dual petrol + hybrid upkeep adds complexity'],
          de: ['HV-Akku-/Kühlventil-Reparatur ohne Garantie teuer', 'Hohe ~1.520 kg Leergewicht dämpfen Kurvenagilität', 'Kofferraum schrumpft durch Akku auf 272 L', 'Übergang zwischen Rekuperation & Bremse unnatürlich', 'Doppelte Benzin-/Hybrid-Wartung erhöht Aufwand'],
          ru: ['Ремонт батареи HV и клапанов без гарантии дорог', 'Масса ~1 520 кг снижает остроту в поворотах', 'Багажник уменьшен до 272 л из-за батареи', 'Переход рекуперации в тормоза ощущается', 'Двойное ТО ДВС и гибрида усложняет сервис']
        },
        specOverrides: {
          engineName: { en: 'GTE 1.4 TSI PHEV (204 HP)', de: 'GTE 1.4 TSI Plug-in-Hybrid (204 PS)', ru: 'GTE 1.4 TSI PHEV (204 л.с.)' },
          gearbox: '@dsg6Wet', clutchDmf: '@dualClutchWet',
          bootVolume: '272 L / 1,162 L', towingBraked: '1,500 kg',
          sprint0100: '7.6 s', topSpeed: '222 km/h',
          realWorldFuel: '2.5–4.5 L/100km (Chg)', tankRange: '40 L + 8.8 kWh (~30–40 km EV)', euroNorm: 'Euro 6 (PHEV)', taxInsurance: '@tierVeryLow', serviceWear: '@tierModHigh'
        },
        subStats: {
          transmissionDriveline: { score: 8.0, badges: { en: ['Wet 6-DSG DQ400E', '60k km Oil Service'], de: ['Nasses 6-DSG DQ400E', '60 Tkm Ölservice'], ru: ['Мокрая 6-DSG DQ400E', 'ТО раз в 60 тыс.'] } },
          buildQualityRust: { score: 8.1, badges: { en: ['Galvanized MQB Body', 'Multi-Link Rear Axle'], de: ['Verzinkte MQB-Karosserie', 'Mehrlenker-Hinterachse'], ru: ['Оцинкованный кузов MQB', 'Многорычажка сзади'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Complex HV Charging System', 'Check Coolant 3-Way Valve'], de: ['Komplexe HV-Technik', '3-Wege-Ventil prüfen'], ru: ['Сложная HV-система', 'Проверка клапана HV'] } },
          rideNoiseComfort: { score: 8.1, badges: { en: ['Silent EV City Glide', 'Composed Comfort Ride'], de: ['Lautloses E-Gleiten', 'Komfortable Abstimmung'], ru: ['Бесшумный ход на EV', 'Комфортная подвеска'] } },
          interiorQualityFeatures: { score: 8.4, badges: { en: ['Blue Tartan GTE Cabin', 'Physical Climate Controls'], de: ['Blauer GTE-Karo-Stoff', 'Echte Klima-Drehregler'], ru: ['Синяя клетка GTE', 'Физические крутилки'] } },
          visibilityManeuverability: { score: 7.9, badges: { en: ['10.9m Turning Circle', 'Clear Hatchback Glasshouse'], de: ['10,9m Wendekreis', 'Gute Rundumsicht'], ru: ['Разворот 10,9 м', 'Хороший обзор'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP (94%)', '7 Airbags + Front Assist'], de: ['5★ Euro NCAP (94%)', '7 Airbags + Front Assist'], ru: ['5★ Euro NCAP (94%)', '7 подушек + Front Assist'] } },
          passengerSpaceErgonomics: { score: 7.9, badges: { en: ['Full 5-Seat Cabin', '2× Exposed ISOFIX'], de: ['Voller 5-Sitzer', '2× ISOFIX hinten'], ru: ['Полноценный 5-местный салон', '2× ISOFIX сзади'] } },
          interiorBootSpace: { score: 5.4, badges: { en: ['272 L Smaller Boot', 'HV Battery Under Floor'], de: ['Kleinerer 272-L-Kofferraum', 'HV-Akku unter Ladeboden'], ru: ['Уменьшенный багажник 272 л', 'Батарея под полом'] } },
          payloadTowing: { score: 7.4, badges: { en: ['450 kg Payload · 75 kg Roof', '1,500 kg Braked Towing'], de: ['450 kg Zuladung · 75 kg Dach', '1.500 kg Anhängelast'], ru: ['Нагрузка 450 кг · Крыша 75 кг', 'Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 7.9, badges: { en: ['0–100 km/h: 7.6 s', 'Instant E-Motor Launch'], de: ['0–100 km/h: 7,6 s', 'Spontaner E-Antritt'], ru: ['0–100 км/ч: 7,6 с', 'Мгновенный старт EV'] } },
          handlingAgility: { score: 7.6, badges: { en: ['~1,520 kg Hybrid Weight', 'Balanced Multi-Link Grip'], de: ['~1.520 kg Hybrid-Gewicht', 'Sichere Mehrlenkerachse'], ru: ['Масса ~1 520 кг', 'Надёжная многорычажка'] } },
          brakingPerformance: { score: 9.3, badges: { en: ['Regen + 312 mm Discs', '~35.5 m 100–0 km/h'], de: ['Rekuperation + 312-mm-Scheiben', '~35,5 m Bremsweg'], ru: ['Рекуперация + 312 мм диски', 'Тормозной путь ~35,5 м'] } },
          efficiencyFuel: { score: 9.6, badges: { en: ['2.5–4.5 L/100km (Charged)', '~35 km Pure EV'], de: ['2,5–4,5 L/100km (geladen)', '~35 km rein elektrisch'], ru: ['2,5–4,5 л/100 км (заряж.)', '~35 км на электротяге'] } },
          taxInsuranceNorm: { score: 8.4, badges: { en: ['Euro 6 PHEV · Low Tax', 'Urban Zero-Emission Ready'], de: ['Euro 6 PHEV · Niedrige Steuer', 'Umweltzonen-freundlich'], ru: ['Euro 6 PHEV · Низкий налог', 'Эко-зоны без ограничений'] } },
          maintenanceRepairCosts: {
            score: 6.9,
            badges: { en: ['Belt + DQ400E Service', 'Costly HV Components'], de: ['Zahnriemen + DQ400E', 'Teure HV-Bauteile'], ru: ['Ремень ГРМ + DQ400E', 'Дорогие HV-узлы'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 60,000 km', de: 'Alle 60.000 km', ru: 'Каждые 60 000 км' }, action: { en: 'DQ400E wet 6-DSG fluid & filter replacement', de: 'DQ400E Nass-6-DSG Öl- & Filterwechsel', ru: 'Замена масла и фильтра гибридной 6-DSG DQ400E' }, cost: '€280–€420' },
                { when: { en: '160,000–180,000 km / 7 yrs', de: '160.000–180.000 km / 7 J.', ru: '160–180 тыс. км / 7 лет' }, action: { en: '1.4 TSI timing belt kit & coolant pump inspection', de: '1.4 TSI Zahnriemen-Satz & Kühlmittelpumpen-Check', ru: 'Замена ремня ГРМ 1.4 TSI и проверка помпы' }, cost: '€520–€820' }
              ],
              critical: [
                { when: { en: '80,000–160,000 km', de: '80.000–160.000 km', ru: '80–160 тыс. км' }, action: { en: 'HV battery cooling 3-way valve & charging flap actuator', de: 'HV-Kühlungs-3-Wege-Ventil & Ladeklappen-Stellmotor', ru: '3-ходовой клапан охлаждения HV и привод лючка зарядки' }, cost: '€380–€850', risk: { en: 'Disabled EV mode or AC charging failure', de: 'Ausfall E-Modus oder AC-Ladevorgang blockiert', ru: 'Отключение электрорежима или отказ зарядки' }, damage: '€1,400–€2,600' },
                { when: { en: '150,000–220,000 km', de: '150.000–220.000 km', ru: '150–220 тыс. км' }, action: { en: '8.8 kWh HV battery cell module aging / moisture seal check', de: '8,8-kWh-HV-Akku-Alterung & Dichtungsprüfung', ru: 'Деградация ячеек батареи 8,8 кВт·ч и проверка герметичности' }, cost: '€500–€1,400', risk: { en: 'HV isolation fault immobilizing vehicle', de: 'HV-Isolationsfehler legt Fahrzeug still', ru: 'Ошибка изоляции HV блокирует запуск' }, damage: '€2,800–€6,000' }
              ]
            }
          },
          depreciationResale: { score: 9.4, badges: { en: ['Growing PHEV Interest', 'Battery Health Key'], de: ['Solide PHEV-Nachfrage', 'Akku-Zustand entscheidend'], ru: ['Спрос на PHEV', 'Важно состояние АКБ'] } }
        }
      },
      {
        id: 'gti-220-230',
        defaultGearboxId: 'mq350-6mt',
        gearboxes: [
          { id: 'mq350-6mt', isDefault: true },
          {
            id: 'dq250-6dsg',
            estUsedPrice: '€17,400',
            specOverrides: { sprint0100: '6.4 s', topSpeed: '248 km/h', realWorldFuel: '7.5–8.5 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.8, badges: { en: ['0–100: 6.4 s', 'Crisp 6-DSG Shifts'], de: ['0–100: 6,4 s', 'Schnelles 6-DSG'], ru: ['0–100: 6,4 с', 'Быстрая 6-DSG'] } },
              efficiencyFuel: { score: 5.6, badges: { en: ['7.5–8.5 L/100km', 'Wet 6-DSG'], de: ['7,5–8,5 L/100km', 'Nass-6-DSG'], ru: ['7,5–8,5 л/100 км', 'Мокрая 6-DSG'] } }
            }
          }
        ],
        buyerFitGroup: 'gti',
        dossierGroup: 'gti',
        isDefault: false,
        fuelType: 'petrol',
        hp: 230,
        drivetrain: 'FWD',
        shortTitle: 'GOLF VII GTI (220/230)',
        fullName: '2013-2018 Volkswagen Golf VII GTI (5G)',
        engineBadge: 'GTI 2.0 TSI • 220/230 HP',
        engineSubLabel: {
          en: 'GTI 2.0 TSI CHHB / CHHA (03/2013–05/2018) • FWD',
          de: 'GTI 2.0 TSI CHHB / CHHA (03/2013–05/2018) • FWD',
          ru: 'GTI 2.0 TSI CHHB / CHHA (03/2013–05/2018) • FWD'
        },
        rarityLabel: { en: 'CLASSIC GTI', de: 'KLASSISCHER GTI', ru: 'КЛАССИЧЕСКИЙ GTI' },
        originalMsrp: { en: '€29,975 New', de: '29.975 € Neu', ru: '€29 975 новый' },
        estUsedPrice: '€16,400',
        perkLabel: { en: 'EA888 Gen3 · Dual Injection · Pure Daily Hot Hatch', de: 'EA888 Gen3 · Dual-Einspritzung · Reiner Alltags-GTI', ru: 'EA888 Gen3 · Двойной впрыск · Эталонный GTI' },
        remarkablePositives: {
          en: ['EA888 Gen3 dual injection cuts intake carbon', '350 Nm from 1,500 rpm & 6.4–6.5 s sprint', 'Practical 380 L / 1,270 L boot & 1,600 kg tow', 'Refined daily ride, Clark tartan & 5★ safety', '€16,400 sweet-spot entry & strong resale'],
          de: ['EA888 Gen3 Dual-Einspritzung mindert Verkokung', '350 Nm ab 1.500/min & 6,4–6,5 s auf 100', 'Praktischer 380 L Kofferraum & 1.600 kg Anhängelast', 'Alltagstauglicher Komfort, Karo-Sitze & 5★ Schutz', 'Attraktiver 16.400-€-Einstieg & top Werterhalt'],
          ru: ['EA888 Gen3 с двойным впрыском снижает нагар', '350 Н·м с 1 500 об/мин и разгон 6,4–6,5 с', 'Практичный багажник 380 л и прицеп 1 600 кг', 'Комфортная подвеска, клетка Clark и 5★ защиты', 'Оптимальный вход €16 400 и высокая ликвидность']
        },
        notableNegatives: {
          en: ['Plastic water pump leaks at 80–130k km', 'Open XDS+ diff lacks VAQ corner-exit bite', 'Rear middle seat tight over centre tunnel', '18/19-inch tyres transmit roar on coarse tarmac', 'High insurance & many tuned used examples'],
          de: ['Kunststoff-Wasserpumpe leckt oft bei 80–130 Tkm', 'Offenes Diff (XDS+) ohne echte VAQ-Sperre', 'Mittelsitz hinten durch Tunnel eingeschränkt', '18/19-Zöller rollen auf Rauasphalt lauter ab', 'Hohe Steuer & Versicherung; oft getunte Vorbesitzer'],
          ru: ['Пластиковая помпа течёт на 80–130 тыс. км', 'Имитация XDS+ уступает механической VAQ', 'Заднее среднее место тесное из-за тоннеля', 'Шины 18/19" шумят на крупнозернистом асфальте', 'Дорогая страховка и много машин после чипа']
        },
        specOverrides: {
          engineName: { en: 'GTI 2.0 TSI (220/230 HP)', de: 'GTI 2.0 TSI (220/230 PS)', ru: 'GTI 2.0 TSI (220/230 л.с.)' },
          forcedInduction: '@turbo', injection: '@dualInj', timingDrive: '@chain',
          gearbox: '@manual6', clutchDmf: '@clutchDmf', towingBraked: '1,600 kg',
          sprint0100: '6.5 s', topSpeed: '246 km/h', peakTorque: '350 Nm @ 1,500 rpm',
          passingPunch: { en: 'Broad 350 Nm Turbo Pull', de: 'Breites 350-Nm-Turboband', ru: 'Эластичная тяга 350 Н·м' },
          realWorldFuel: '7.4–8.4 L/100km', tankRange: '50 L (~630 km)', euroNorm: 'Euro 6', taxInsurance: '@tierModHigh', serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['EA888 Gen3 Dual-Injection', 'Watch Water Pump Housing'], de: ['EA888 Gen3 Dual-Einspritzung', 'Thermostatgehäuse prüfen'], ru: ['EA888 Gen3 двойной впрыск', 'Контроль корпуса термостата'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TSI EA888 Gen3 (220/230 HP)', de: '2.0 TSI EA888 Gen3 (220/230 PS)', ru: '2.0 TSI EA888 Gen3 (220/230 л.с.)' } },
                  { k: 'engineCode', v: 'CHHB (220) / CHHA (230) · 1,984 cc' },
                  { k: 'output', v: { en: '162–169 kW (220–230 HP)', de: '162–169 kW (220–230 PS)', ru: '162–169 кВт (220–230 л.с.)' } }
                ],
                note: { en: 'Far tougher piston rings and chain tensioner than Mk6 EA888 Gen1/2; main weak spot is the plastic thermostat/water-pump assembly.', de: 'Deutlich haltbarere Kolbenringe und Steuerkette als beim Vorgänger; Hauptschwachstelle bleibt das Kunststoff-Thermostatgehäuse.', ru: 'Намного крепче по поршневой и цепи, чем ранний Gen1/Gen2; главная болячка — пластиковый термостат с помпой.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@dualInj'
            },
            dossier: {
              en: {
                headline: 'Proven EA888 Gen3 Hot-Hatch Workhorse — Budget for Thermostat Housing & Oil Discipline',
                strengths: ['Dual port + direct injection keeps intake valves far cleaner than direct-only rivals.', 'Forthright 350 Nm bottom-end pull with robust cast-iron block.'],
                watchouts: ['Plastic water-pump/thermostat housing weeps coolant around 80–130k km.', 'PCV oil separator and turbo diverter/wastegate linkage rattle on high-mile units.'],
                beforeYouBuy: [
                  'Inspect under the intake manifold with a torch for dried pink coolant crust from the thermostat housing.',
                  'Check exhaust tips and cold-start idle for smoke or wastegate actuator rattle.',
                  'Verify stock ECU status (no piggyback boxes or unrecorded stage tunes) and 10–15k km oil changes.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10,000–12,000 km 5W-40 / 0W-40 oil service & cabin filter', cost: '€170–€240', ifIgnored: 'Accelerated ring & turbo bearing wear', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '45,000–85,000 km / 3–6 yrs', action: 'Iridium spark plugs, ignition coils & brake fluid flush', cost: '€240–€360', ifIgnored: 'High-load misfires & coil pack failure', damageCost: '€700–€1,200' },
                  { tier: 'orange', km: '85,000–130,000 km / 5–8 yrs', action: 'Updated water-pump / thermostat housing & coolant flush', cost: '€650–€980', ifIgnored: 'Coolant loss & cylinder head overheat', damageCost: '€2,200–€3,800' },
                  { tier: 'orange', km: '130,000–170,000 km / 8–11 yrs', action: 'Manual clutch/DMF or DSG service, PCV valve & carbon check', cost: '€650–€1,350', ifIgnored: 'Clutch slip under 350 Nm boost or rough idle', damageCost: '€1,600+' },
                  { tier: 'orange', km: '170,000–210,000 km / 10–13 yrs', action: 'Timing chain stretch check, cam magnets & suspension bushes', cost: '€750–€1,350', ifIgnored: 'Timing drift or imprecise front turn-in', damageCost: '€2,400–€4,200' },
                  { tier: 'red', km: '210,000–250,000+ km / 12–16 yrs', action: 'IS20 turbo wastegate / bearing inspection & damper overhaul', cost: '€950–€1,750', ifIgnored: 'Underboost faults or worn chassis damping', damageCost: '€2,500–€4,000' }
                ]
              },
              de: {
                headline: 'Ausgereifter EA888 Gen3 — Thermostatgehäuse & kurze Ölwechsel einplanen',
                strengths: ['Dual-Einspritzung (Saugrohr + Direkt) hält Einlassventile deutlich sauberer.', 'Kräftiger Graugussblock mit breitem 350-Nm-Drehmomentband.'],
                watchouts: ['Kunststoff-Wasserpumpe/-Thermostatgehäuse wird zwischen 80 und 130 Tkm oft undicht.', 'Kurbelgehäuseentlüftung (KGE) und Turbo-Wastegate-Gestänge im Alter prüfen.'],
                beforeYouBuy: [
                  'Unter dem Ansaugkrümmer mit Taschenlampe nach rosa Kühlmittel-Krusten am Thermostat suchen.',
                  'Beim Kaltstart und Gaswegnehmen auf Wastegate-Rasseln und sauberen Auspuff achten.',
                  'Serienzustand (kein unkontrolliertes Chiptuning) und 10–15 Tkm Ölwechsel-Historie prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Kurzer Ölwechsel alle 10–12 Tkm (5W-40) & Luftfilter', cost: '170–240 €', ifIgnored: 'Höherer Verschleiß an Ringen und Turbolader', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '45.000–85.000 km / 3–6 J.', action: 'Zündkerzen, Zündspulen & Bremsflüssigkeit erneuern', cost: '240–360 €', ifIgnored: 'Zündaussetzer unter Ladedruck', damageCost: '700–1.200 €' },
                  { tier: 'orange', km: '85.000–130.000 km / 5–8 J.', action: 'Verbesserte Wasserpumpe / Thermostatgehäuse inkl. Kühlmittel', cost: '650–980 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '2.200–3.800 €' },
                  { tier: 'orange', km: '130.000–170.000 km / 8–11 J.', action: 'Kupplung/ZMS oder DSG-Ölservice & KGE-Ventil', cost: '650–1.350 €', ifIgnored: 'Rutschende Kupplung oder unrunder Leerlauf', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '170.000–210.000 km / 10–13 J.', action: 'Steuerketten-Längung prüfen, Nockenwellenversteller & Buchsen', cost: '750–1.350 €', ifIgnored: 'Steuerzeiten-Abweichung oder schwammige Achse', damageCost: '2.400–4.200 €' },
                  { tier: 'red', km: '210.000–250.000+ km / 12–16 J.', action: 'IS20-Turbolader / Wastegate prüfen & Fahrwerksdämpfer', cost: '950–1.750 €', ifIgnored: 'Ladedruckverlust oder verschlissenes Fahrwerk', damageCost: '2.500–4.000 €' }
                ]
              },
              ru: {
                headline: 'Крепкий EA888 Gen3 — Следите за термостатом и меняйте масло чаще',
                strengths: ['Комбинированный впрыск хорошо сдерживает нагар на впускных клапанах.', 'Выносливый чугунный блок с тягой 350 Н·м уже с 1 500 об/мин.'],
                watchouts: ['Пластиковый корпус помпы с термостатом часто подтекает к 80–130 тыс. км.', 'Возрастная мембрана ВКГ и люфт калитки вестгейта турбины IS20.'],
                beforeYouBuy: [
                  'Осмотрите пространство под впускным коллектором на розовые подтёки антифриза.',
                  'Послушайте сброс газа на предмет звона тяги вестгейта и проверьте выхлоп на сизый дым.',
                  'Убедитесь в отсутствии агрессивного чип-тюнинга и наличии замен масла раз в 7–10 тыс. км.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла раз в 7–10 тыс. км (5W-40) и фильтров', cost: '€170–€240', ifIgnored: 'Ускоренный износ колец и турбины', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '45–85 тыс. км / 3–6 лет', action: 'Свечи зажигания, катушки и тормозная жидкость', cost: '€240–€360', ifIgnored: 'Пропуски под бустом', damageCost: '€700–€1 200' },
                  { tier: 'orange', km: '85–130 тыс. км / 5–8 лет', action: 'Замена корпуса термостата / водяной помпы и антифриза', cost: '€650–€980', ifIgnored: 'Утечка антифриза и перегрев ГБЦ', damageCost: '€2 200–€3 800' },
                  { tier: 'orange', km: '130–170 тыс. км / 8–11 лет', action: 'Сцепление с маховиком или сервис DSG + клапан ВКГ', cost: '€650–€1 350', ifIgnored: 'Пробуксовка сцепления или подсос воздуха', damageCost: '€1 600+' },
                  { tier: 'orange', km: '170–210 тыс. км / 10–13 лет', action: 'Проверка растяжения цепи ГРМ, фазорегуляторов и рычагов', cost: '€750–€1 350', ifIgnored: 'Сбой фаз или люфт в передней подвеске', damageCost: '€2 400–€4 200' },
                  { tier: 'red', km: '210–250+ тыс. км / 12–16 лет', action: 'Ревизия турбины IS20 / вестгейта и амортизаторов', cost: '€950–€1 750', ifIgnored: 'Недодув турбины или пробои ходовой', damageCost: '€2 500–€4 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust MQ350 6-MT', 'Optional Wet 6-DSG'], de: ['Starkes MQ350 6-Gang', 'Optional Nass-6-DSG'], ru: ['Крепкая 6-МКПП MQ350', 'Опц. мокрая 6-DSG'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized MQB Body', 'Multi-Link Rear Axle'], de: ['Verzinkte MQB-Karosserie', 'Mehrlenker-Hinterachse'], ru: ['Оцинкованный кузов MQB', 'Многорычажка сзади'] } },
          electronicsReliability: { score: 7.9, badges: { en: ['Mature MQB Electronics', 'Physical Climate Controls'], de: ['Ausgereifte MQB-Elektrik', 'Echte Klima-Drehregler'], ru: ['Зрелая электрика MQB', 'Физические крутилки'] } },
          rideNoiseComfort: { score: 7.7, badges: { en: ['Composed −15mm Ride', 'Quiet Motorway Cabin'], de: ['Ausgewogenes −15mm-Fahrwerk', 'Leise auf Autobahn'], ru: ['Упругий ход −15 мм', 'Тихо на трассе'] } },
          interiorQualityFeatures: { score: 8.5, badges: { en: ['Iconic Clark Tartan', 'Soft-Touch MQB Cabin'], de: ['Legendärer Karo-Stoff', 'Hochwertiges Cockpit'], ru: ['Легендарная клетка Clark', 'Качественный салон'] } },
          visibilityManeuverability: { score: 7.9, badges: { en: ['10.9m Turning Circle', 'Clear Hatchback Glasshouse'], de: ['10,9m Wendekreis', 'Gute Rundumsicht'], ru: ['Разворот 10,9 м', 'Хороший обзор'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP (94%)', '7 Airbags + Front Assist'], de: ['5★ Euro NCAP (94%)', '7 Airbags + Front Assist'], ru: ['5★ Euro NCAP (94%)', '7 подушек + Front Assist'] } },
          passengerSpaceErgonomics: { score: 7.9, badges: { en: ['Full 5-Seat Practicality', '2× Exposed ISOFIX'], de: ['Voller 5-Sitzer', '2× ISOFIX hinten'], ru: ['Полноценный 5-местный салон', '2× ISOFIX сзади'] } },
          interiorBootSpace: { score: 6.5, badges: { en: ['380 L / 1,270 L Boot', 'Dual-Height Floor'], de: ['380 L / 1.270 L Kofferraum', 'Variabler Ladeboden'], ru: ['Багажник 380 / 1 270 л', 'Двухуровневый пол'] } },
          payloadTowing: { score: 7.6, badges: { en: ['485 kg Payload · 75 kg Roof', '1,600 kg Braked Towing'], de: ['485 kg Zuladung · 75 kg Dach', '1.600 kg Anhängelast'], ru: ['Нагрузка 485 кг · Крыша 75 кг', 'Прицеп 1 600 кг'] } },
          accelerationOvertaking: { score: 8.9, badges: { en: ['0–100 km/h: 6.5 s', '246 km/h Top Speed'], de: ['0–100 km/h: 6,5 s', '246 km/h Vmax'], ru: ['0–100 км/ч: 6,5 с', 'Макс. 246 км/ч'] } },
          midRangeTorquePassing: { score: 8.4, badges: { en: ['350 Nm @ 1,500', 'Broad Turbo Elasticity'], de: ['350 Nm @ 1.500', 'Breiter Durchzug'], ru: ['350 Н·м @ 1 500', 'Ровная тяга турбо'] } },
          handlingAgility: { score: 8.3, badges: { en: ['Sharp MQB Turn-In', 'XDS+ Brake-Based Diff'], de: ['Präzises Einlenken', 'XDS+ Differenzial'], ru: ['Острый руль MQB', 'Имитация XDS+'] } },
          brakingPerformance: { score: 9.3, badges: { en: ['312 mm Front Discs', '~34.8 m 100–0 km/h'], de: ['312-mm-Scheiben vorn', '~34,8 m Bremsweg'], ru: ['Передние диски 312 мм', 'Тормозной путь ~34,8 м'] } },
          efficiencyFuel: { score: 5.7, badges: { en: ['7.4–8.4 L/100km', '~630 km Range'], de: ['7,4–8,4 L/100km', '~630 km Reichweite'], ru: ['7,4–8,4 л/100 км', 'Запас хода ~630 км'] } },
          taxInsuranceNorm: { score: 6.1, badges: { en: ['Euro 6 Petrol', 'Higher Hot-Hatch Insurance'], de: ['Euro 6 Benziner', 'Höhere Sport-Tarife'], ru: ['Euro 6 Бензин', 'Дороже страховка'] } },
          maintenanceRepairCosts: {
            score: 7.2,
            badges: { en: ['Chain Timing · Cast Block', 'Watch Thermostat Housing'], de: ['Steuerkette · Grauguss', 'Thermostatgehäuse prüfen'], ru: ['Цепь ГРМ · Чугунный блок', 'Контроль термостата'] },
            repairGuide: {
              routine: [
                { when: { en: '10,000–12,000 km / 1 yr', de: '10.000–12.000 km / 1 J.', ru: '10–12 тыс. км / 1 год' }, action: { en: 'Full synthetic 5W-40 oil service & turbo-heat spark plugs every 60,000 km', de: 'Synthetik-Ölwechsel (5W-40) & Zündkerzen alle 60.000 km', ru: 'Замена синтетики 5W-40 и свечей каждые 60 000 км' }, cost: '€180–€260' },
                { when: { en: 'Every 2 yrs / 30,000 km', de: 'Alle 2 J. / 30.000 km', ru: 'Раз в 2 года / 30 тыс. км' }, action: { en: 'Coolant / thermostat housing check & brake fluid flush', de: 'Kühlmittel- / Thermostat-Check & Bremsflüssigkeitswechsel', ru: 'Проверка термостата и замена тормозной жидкости' }, cost: '€160–€240' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Plastic thermostat & water-pump housing replacement', de: 'Kunststoff-Thermostatgehäuse & Wasserpumpe erneuern', ru: 'Замена пластикового корпуса термостата с помпой' }, cost: '€650–€980', risk: { en: 'Sudden coolant leak & overheating', de: 'Plötzlicher Kühlmittelverlust & Überhitzung', ru: 'Течь антифриза и перегрев мотора' }, damage: '€2,200–€3,800' },
                { when: { en: '130,000–190,000 km', de: '130.000–190.000 km', ru: '130–190 тыс. км' }, action: { en: 'PCV oil separator & IS20 turbo wastegate actuator check', de: 'KGE-Ölabscheider & Turbo-Wastegate-Gestänge prüfen', ru: 'Маслоотделитель ВКГ и ревизия актуатора турбины IS20' }, cost: '€320–€750', risk: { en: 'High oil consumption or boost pressure faults', de: 'Erhöhter Ölverbrauch oder Ladedruckfehler', ru: 'Повышенный расход масла или ошибки недодува' }, damage: '€1,400–€2,400' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Iconic GTI Resale', 'High Unmodified Demand'], de: ['Legendärer GTI-Werterhalt', 'Stark gefragt im Originalzustand'], ru: ['Культовая ликвидность GTI', 'Спрос на сток'] } }
        }
      },
      {
        id: 'gti-perf-245',
        defaultGearboxId: 'dq381-7dsg',
        gearboxes: [
          {
            id: 'mq350-6mt',
            estUsedPrice: '€19,400',
            specOverrides: { sprint0100: '6.2 s', topSpeed: '250 km/h', realWorldFuel: '7.5–8.5 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.4, badges: { en: ['MQ350 6-MT + VAQ', 'Pure Driver Engagement'], de: ['MQ350 6-Gang + VAQ', 'Direktes Schaltgefühl'], ru: ['6-МКПП MQ350 + VAQ', 'Чистый драйв'] } },
              accelerationOvertaking: { score: 8.9, badges: { en: ['0–100: 6.2 s', 'Manual Control'], de: ['0–100: 6,2 s', 'Handschalter'], ru: ['0–100: 6,2 с', 'Механика'] } },
              efficiencyFuel: { score: 5.6, badges: { en: ['7.5–8.5 L/100km', '~625 km Range'], de: ['7,5–8,5 L/100km', '~625 km Reichweite'], ru: ['7,5–8,5 л/100 км', 'Запас хода ~625 км'] } }
            }
          },
          { id: 'dq381-7dsg', isDefault: true }
        ],
        buyerFitGroup: 'gti',
        dossierGroup: 'gti',
        isDefault: true,
        fuelType: 'petrol',
        hp: 245,
        drivetrain: 'FWD',
        shortTitle: 'GOLF VII GTI PERF (230/245)',
        fullName: '2013-2019 Volkswagen Golf VII GTI Performance (5G)',
        engineBadge: 'GTI Performance • 230/245 HP',
        engineSubLabel: {
          en: 'GTI Performance 2.0 TSI (03/2013–12/2019) • VAQ LSD · FWD',
          de: 'GTI Performance 2.0 TSI (03/2013–12/2019) • VAQ-Sperre · FWD',
          ru: 'GTI Performance 2.0 TSI (03/2013–12/2019) • VAQ · FWD'
        },
        rarityLabel: { en: 'SWEET-SPOT GTI', de: 'SWEET-SPOT GTI', ru: 'ОПТИМАЛЬНЫЙ GTI' },
        originalMsrp: { en: '€33,400 New', de: '33.400 € Neu', ru: '€33 400 новый' },
        estUsedPrice: '€20,800',
        perkLabel: { en: 'VAQ Electro-Mech LSD · 340 mm Brakes · Wet 7-DSG (7.5)', de: 'VAQ-Vorderachssperre · 340-mm-Bremse · Nass-7-DSG (7.5)', ru: 'Блокировка VAQ · Тормоза 340 мм · Мокрый 7-DSG (7.5)' },
        remarkablePositives: {
          en: ['Revised Mk7.5 EA888 Gen3 & wet 7-DSG (DQ381)', 'VAQ e-LSD & 340 mm brakes transform corner exit', 'Full 380 L / 1,270 L boot & 1,600 kg towing', 'Mk7.5 Digital Cockpit, Front Assist & daily comfort', 'Strong Mk7.5 resale & 7.5–8.5 L/100km burn'],
          de: ['Überarbeiteter Facelift-EA888 & nasses 7-DSG', 'VAQ-Sperre & 340-mm-Bremse für top Traktion', 'Voller 380 L Kofferraum & 1.600 kg Anhängelast', 'Digital Cockpit, Front Assist & Alltagskomfort', 'Hoher Restwert & faire 7,5–8,5 L/100km'],
          ru: ['Обновлённый EA888 Gen3 и мокрый 7-DSG (DQ381)', 'Блокировка VAQ и тормоза 340 мм в поворотах', 'Полноценный багажник 380 л и прицеп 1 600 кг', 'Цифровая приборка, Front Assist и комфорт', 'Высокая ликвидность и расход 7,5–8,5 л/100 км']
        },
        notableNegatives: {
          en: ['Plastic thermostat housing remains a leak point', 'Manual clutch slips quickly if tuned past 370 Nm', '50 L tank limits motorway range to ~625 km', 'Firm Performance ride on 19-inch optional wheels', '€20,800+ premium plus 3-year VAQ fluid service'],
          de: ['Kunststoff-Thermostatgehäuse bleibt Leckstelle', 'Schaltgetriebe-Kupplung rutscht über 370 Nm schnell', '50-L-Tank begrenzt Autobahnetappen auf ~625 km', 'Straffes Sportfahrwerk auf optionalen 19-Zöllern', 'Ab 20.800 € teurer plus 3-Jahres-VAQ-Service'],
          ru: ['Пластиковый термостат остаётся слабым местом', 'Сцепление МКПП буксует при тюнинге сверх 370 Н·м', 'Бак 50 л ограничивает запас хода (~625 км)', 'Жёсткий ход на опциональных 19-дюймовых дисках', 'Цена €20 800+ и отдельный сервис VAQ раз в 3 года']
        },
        specOverrides: {
          engineName: { en: 'GTI Performance 2.0 TSI (230/245 HP)', de: 'GTI Performance 2.0 TSI (230/245 PS)', ru: 'GTI Performance 2.0 TSI (230/245 л.с.)' },
          forcedInduction: '@turbo', injection: '@dualInj', timingDrive: '@chain',
          gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet', towingBraked: '1,600 kg',
          sprint0100: '6.0 s', topSpeed: '250 km/h', peakTorque: '370 Nm @ 1,600 rpm',
          passingPunch: { en: 'Crisp 370 Nm + 7-DSG Kickdown', de: 'Kräftige 370 Nm + 7-DSG', ru: 'Бодрые 370 Н·м + 7-DSG' },
          realWorldFuel: '7.5–8.5 L/100km', tankRange: '50 L (~625 km)', euroNorm: 'Euro 6d-TEMP', taxInsurance: '@tierModHigh', serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: { en: ['EA888 Gen3 (DLBA/DKTB)', 'Dual Injection · Chain'], de: ['EA888 Gen3 (DLBA/DKTB)', 'Dual-Einspritzung · Kette'], ru: ['EA888 Gen3 (DLBA/DKTB)', 'Двойной впрыск · Цепь'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TSI EA888 Gen3 Performance (230/245 HP)', de: '2.0 TSI EA888 Gen3 Performance (230/245 PS)', ru: '2.0 TSI EA888 Gen3 Performance (230/245 л.с.)' } },
                  { k: 'engineCode', v: 'CHHA (230) / DLBA / DKTB (245) · 1,984 cc' },
                  { k: 'output', v: { en: '169–180 kW (230–245 HP)', de: '169–180 kW (230–245 PS)', ru: '169–180 кВт (230–245 л.с.)' } }
                ],
                note: { en: 'Refined Mk7.5 DLBA/DKTB adds 370 Nm and 7-speed DQ381 DSG; late DKTB adds a clean gasoline particulate filter (OPF).', de: 'Das Facelift DLBA/DKTB liefert 370 Nm und 7-Gang DQ381; späte DKTB tragen einen wartungsarmen OPF.', ru: 'Рестайлинг DLBA/DKTB выдаёт 370 Н·м в паре с 7-DSG DQ381; поздний DKTB оснащён фильтром OPF.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@dualInj'
            },
            dossier: {
              en: {
                headline: 'The Definitive Mk7.5 GTI — Strong EA888 Gen3 + VAQ LSD + Wet 7-DSG',
                strengths: ['Refined 245 HP / 370 Nm tune with robust cast-iron block and dual injection.', '7-speed wet DQ381 DSG pairs brisk acceleration with relaxed motorway cruising.'],
                watchouts: ['Plastic water-pump/thermostat housing weeps around 80–130k km.', 'VAQ front differential pump/oil needs fresh fluid every 3 years or 50,000 km.'],
                beforeYouBuy: [
                  'Verify VAQ differential fluid service history and check for smooth cornering pull with no binding.',
                  'Inspect under the intake manifold for pink coolant residue from the thermostat housing.',
                  'Check for genuine VW service stamps and confirm the ECU has not been remapped.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10,000–12,000 km oil service & VAQ diff fluid every 3 yrs', cost: '€210–€290', ifIgnored: 'VAQ pump screen clogs; oil varnish builds', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '45,000–85,000 km / 3–6 yrs', action: 'Spark plugs, DQ381 7-DSG fluid & brake fluid flush', cost: '€380–€540', ifIgnored: 'Misfires or sluggish DSG shifts', damageCost: '€1,400+' },
                  { tier: 'orange', km: '85,000–130,000 km / 5–8 yrs', action: 'Water-pump / thermostat housing & coolant flush', cost: '€650–€980', ifIgnored: 'Coolant leak & cylinder head overheat', damageCost: '€2,200–€3,800' },
                  { tier: 'orange', km: '130,000–170,000 km / 8–11 yrs', action: '340 mm discs/pads, PCV separator & front wishbone bushes', cost: '€750–€1,250', ifIgnored: 'Brake judder or oil consumption', damageCost: '€1,600+' },
                  { tier: 'orange', km: '170,000–210,000 km / 10–13 yrs', action: 'Timing chain stretch check & adaptive/sport damper refresh', cost: '€850–€1,550', ifIgnored: 'Timing drift or wallowy handling', damageCost: '€2,400–€4,200' },
                  { tier: 'red', km: '210,000–250,000+ km / 12–16 yrs', action: 'Turbo wastegate / bearing inspection & engine mount set', cost: '€950–€1,750', ifIgnored: 'Boost loss or driveline vibration', damageCost: '€2,500–€4,000' }
                ]
              },
              de: {
                headline: 'Der beste Golf 7.5 GTI — Starker EA888 Gen3 + VAQ-Sperre + Nass-7-DSG',
                strengths: ['Ausgereifte 245 PS / 370 Nm Abstimmung mit robustem Block und Dual-Einspritzung.', 'Das nasse 7-Gang-DSG (DQ381) senkt die Autobahndrehzahl spürbar.'],
                watchouts: ['Kunststoff-Thermostatgehäuse wird bei 80–130 Tkm oft undicht.', 'VAQ-Differenzialsperre braucht alle 3 Jahre oder 50.000 km frisches Öl.'],
                beforeYouBuy: [
                  'Ölwechsel-Nachweis für die VAQ-Vorderachssperre prüfen und Traktion in Kurven testen.',
                  'Unter der Ansaugbrücke nach rosa Kühlmittel-Spuren am Thermostatgehäuse suchen.',
                  'Lückenlose Wartung und unverbastelten Serienzustand ohne Chiptuning bestätigen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel alle 10–12 Tkm & VAQ-Sperrenöl alle 3 Jahre', cost: '210–290 €', ifIgnored: 'VAQ-Pumpensieb verstopft; Ölschlamm', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '45.000–85.000 km / 3–6 J.', action: 'Zündkerzen, DQ381 7-DSG-Service & Bremsflüssigkeit', cost: '380–540 €', ifIgnored: 'Zündaussetzer oder ruppiges DSG', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '85.000–130.000 km / 5–8 J.', action: 'Wasserpumpe / Thermostatgehäuse & Kühlmittel erneuern', cost: '650–980 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '2.200–3.800 €' },
                  { tier: 'orange', km: '130.000–170.000 km / 8–11 J.', action: '340-mm-Bremsen, KGE-Abscheider & Querlenkerbuchsen', cost: '750–1.250 €', ifIgnored: 'Bremsrubbeln oder Ölverbrauch', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '170.000–210.000 km / 10–13 J.', action: 'Steuerkette prüfen & Stoßdämpfer überholen', cost: '850–1.550 €', ifIgnored: 'Steuerzeiten-Drift oder schwammiges Fahrwerk', damageCost: '2.400–4.200 €' },
                  { tier: 'red', km: '210.000–250.000+ km / 12–16 J.', action: 'Turbolader / Wastegate prüfen & Motorlager-Satz', cost: '950–1.750 €', ifIgnored: 'Ladedruckverlust oder Vibrationen', damageCost: '2.500–4.000 €' }
                ]
              },
              ru: {
                headline: 'Эталонный Golf 7.5 GTI — Мотор EA888 Gen3 + блокировка VAQ + мокрый 7-DSG',
                strengths: ['Удачная прошивка 245 л.с. / 370 Н·м, крепкий блок и двойной впрыск.', 'Мокрый 7-DSG (DQ381) обеспечивает быстрый разгон и экономичную трассу.'],
                watchouts: ['Пластиковый корпус термостата с помпой часто подтекает на 80–130 тыс. км.', 'Блокировка VAQ требует замены масла каждые 3 года или 50 000 км.'],
                beforeYouBuy: [
                  'Проверьте обслуживание блокировки VAQ и отсутствие толчков под тягой в повороте.',
                  'Осмотрите зону под впуском на следы розового антифриза вокруг термостата.',
                  'Убедитесь в наличии полной истории ТО и заводской прошивки без чип-тюнинга.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла раз в 10–12 тыс. км и масла VAQ раз в 3 года', cost: '€210–€290', ifIgnored: 'Засорение сетки насоса VAQ и нагар', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '45–85 тыс. км / 3–6 лет', action: 'Свечи, сервис 7-DSG DQ381 и тормозная жидкость', cost: '€380–€540', ifIgnored: 'Пропуски зажигания или толчки DSG', damageCost: '€1 400+' },
                  { tier: 'orange', km: '85–130 тыс. км / 5–8 лет', action: 'Замена корпуса термостата / помпы и антифриза', cost: '€650–€980', ifIgnored: 'Утечка антифриза и перегрев ГБЦ', damageCost: '€2 200–€3 800' },
                  { tier: 'orange', km: '130–170 тыс. км / 8–11 лет', action: 'Тормоза 340 мм, маслоотделитель ВКГ и сайлентблоки', cost: '€750–€1 250', ifIgnored: 'Биение тормозов или масложор', damageCost: '€1 600+' },
                  { tier: 'orange', km: '170–210 тыс. км / 10–13 лет', action: 'Проверка цепи ГРМ и обновление амортизаторов', cost: '€850–€1 550', ifIgnored: 'Сбой фаз или раскачка кузова', damageCost: '€2 400–€4 200' },
                  { tier: 'red', km: '210–250+ тыс. км / 12–16 лет', action: 'Ревизия турбины / вестгейта и опор двигателя', cost: '€950–€1 750', ifIgnored: 'Потеря наддува или вибрации', damageCost: '€2 500–€4 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.6, badges: { en: ['Wet 7-DSG (DQ381)', 'VAQ Electro-Mech LSD'], de: ['Nasses 7-DSG (DQ381)', 'VAQ-Differenzialsperre'], ru: ['Мокрая 7-DSG (DQ381)', 'Блокировка VAQ'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized MQB Body', 'Multi-Link Rear Axle'], de: ['Verzinkte MQB-Karosserie', 'Mehrlenker-Hinterachse'], ru: ['Оцинкованный кузов MQB', 'Многорычажка сзади'] } },
          electronicsReliability: { score: 7.9, badges: { en: ['Mature MQB Electronics', 'Virtual Cockpit (7.5)'], de: ['Ausgereifte MQB-Elektrik', 'Digital Cockpit (7.5)'], ru: ['Зрелая электрика MQB', 'Цифровая приборка (7.5)'] } },
          rideNoiseComfort: { score: 7.7, badges: { en: ['Composed −15mm Ride', 'DCC Adaptive Optional'], de: ['Ausgewogenes −15mm-Fahrwerk', 'DCC adaptiv opt.'], ru: ['Упругий ход −15 мм', 'Опц. адаптивная DCC'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Clark Tartan / Alcantara', 'Soft-Touch MQB Cabin'], de: ['Karo-Stoff / Alcantara', 'Hochwertiges Cockpit'], ru: ['Клетка Clark / Алькантара', 'Качественный салон'] } },
          visibilityManeuverability: { score: 7.9, badges: { en: ['10.9m Turning Circle', 'Front & Rear PDC Std.'], de: ['10,9m Wendekreis', 'PDC vorn/hinten Serie'], ru: ['Разворот 10,9 м', 'Парктроники в базе'] } },
          safetyProtection: { score: 8.7, badges: { en: ['5★ Euro NCAP (94%)', '7 Airbags + Front Assist'], de: ['5★ Euro NCAP (94%)', '7 Airbags + Front Assist'], ru: ['5★ Euro NCAP (94%)', '7 подушек + Front Assist'] } },
          passengerSpaceErgonomics: { score: 7.9, badges: { en: ['Full 5-Seat Practicality', '2× Exposed ISOFIX'], de: ['Voller 5-Sitzer', '2× ISOFIX hinten'], ru: ['Полноценный 5-местный салон', '2× ISOFIX сзади'] } },
          interiorBootSpace: { score: 6.5, badges: { en: ['380 L / 1,270 L Boot', 'Dual-Height Floor'], de: ['380 L / 1.270 L Kofferraum', 'Variabler Ladeboden'], ru: ['Багажник 380 / 1 270 л', 'Двухуровневый пол'] } },
          payloadTowing: { score: 7.6, badges: { en: ['485 kg Payload · 75 kg Roof', '1,600 kg Braked Towing'], de: ['485 kg Zuladung · 75 kg Dach', '1.600 kg Anhängelast'], ru: ['Нагрузка 485 кг · Крыша 75 кг', 'Прицеп 1 600 кг'] } },
          accelerationOvertaking: { score: 9.3, badges: { en: ['0–100 km/h: 6.0 s', '250 km/h Top Speed'], de: ['0–100 km/h: 6,0 s', '250 km/h Vmax'], ru: ['0–100 км/ч: 6,0 с', 'Макс. 250 км/ч'] } },
          midRangeTorquePassing: { score: 8.7, badges: { en: ['370 Nm @ 1,600', 'Rapid 7-DSG Passing'], de: ['370 Nm @ 1.600', 'Spontaner 7-DSG-Durchzug'], ru: ['370 Н·м @ 1 600', 'Быстрый обгон на 7-DSG'] } },
          handlingAgility: { score: 8.8, badges: { en: ['VAQ Mechanical e-LSD', 'Sharp Progressive Rack'], de: ['Mechanische VAQ-Sperre', 'Direkte Progressivlenkung'], ru: ['Мех. блокировка VAQ', 'Острый прогрессивный руль'] } },
          brakingPerformance: { score: 9.3, badges: { en: ['340 mm Front / 310 mm Rear', '~33.8 m 100–0 km/h'], de: ['340 mm vorn / 310 mm hinten', '~33,8 m Bremsweg'], ru: ['Диски 340 мм / 310 мм', 'Тормозной путь ~33,8 м'] } },
          efficiencyFuel: { score: 5.6, badges: { en: ['7.5–8.5 L/100km', '~625 km Range'], de: ['7,5–8,5 L/100km', '~625 km Reichweite'], ru: ['7,5–8,5 л/100 км', 'Запас хода ~625 км'] } },
          taxInsuranceNorm: { score: 6.1, badges: { en: ['Euro 6d-TEMP Petrol', 'Higher Hot-Hatch Insurance'], de: ['Euro 6d-TEMP Benziner', 'Höhere Sport-Tarife'], ru: ['Euro 6d-TEMP Бензин', 'Дороже страховка'] } },
          maintenanceRepairCosts: {
            score: 7.3,
            badges: { en: ['VAQ + 7-DSG Fluid Care', '340 mm Brake Consumables'], de: ['VAQ- & 7-DSG-Ölservice', '340-mm-Bremsen-Verschleiß'], ru: ['ТО VAQ и 7-DSG', 'Расходники 340 мм'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 3 yrs / 50,000 km', de: 'Alle 3 J. / 50.000 km', ru: 'Раз в 3 года / 50 тыс. км' }, action: { en: 'VAQ front differential oil service & pump strainer clean', de: 'VAQ-Sperrdifferenzial-Ölwechsel & Siebreinigung', ru: 'Замена масла блокировки VAQ и чистка сетки насоса' }, cost: '€140–€210' },
                { when: { en: '10,000–12,000 km / 1 yr', de: '10.000–12.000 km / 1 J.', ru: '10–12 тыс. км / 1 год' }, action: { en: '5W-40 synthetic oil service & spark plugs every 60,000 km', de: '5W-40-Ölwechsel & Zündkerzen alle 60.000 km', ru: 'Замена синтетики 5W-40 и свечей каждые 60 000 км' }, cost: '€180–€260' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Plastic thermostat & water-pump housing replacement', de: 'Kunststoff-Thermostatgehäuse & Wasserpumpe erneuern', ru: 'Замена пластикового корпуса термостата с помпой' }, cost: '€650–€980', risk: { en: 'Sudden coolant leak & overheating', de: 'Plötzlicher Kühlmittelverlust & Überhitzung', ru: 'Течь антифриза и перегрев мотора' }, damage: '€2,200–€3,800' },
                { when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' }, action: { en: 'VAQ electro-hydraulic lock pump failure if fluid neglected', de: 'Defekt der VAQ-Hydraulikpumpe bei Wartungsstau', ru: 'Отказ гидронасоса блокировки VAQ при пропуске ТО' }, cost: '€480–€820', risk: { en: 'Loss of mechanical front LSD lock', de: 'Ausfall der mechanischen Vorderachssperre', ru: 'Потеря механической блокировки передней оси' }, damage: '€1,500–€2,400' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Top GTI Resale Demand', 'Sweet-Spot Mk7.5 Trim'], de: ['Stärkster GTI-Werterhalt', 'Gesuchtes Mk7.5-Modell'], ru: ['Топовая ликвидность GTI', 'Самая желанная версия'] } }
        }
      },
      {
        id: 'gti-clubsport-265',
        defaultGearboxId: 'dq250-6dsg',
        gearboxes: [
          {
            id: 'mq350-6mt',
            estUsedPrice: '€24,500',
            specOverrides: { sprint0100: '5.9 s', topSpeed: '250 km/h', realWorldFuel: '7.8–8.8 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['MQ350 6-MT + VAQ', 'Pure Manual Shift'], de: ['MQ350 6-Gang + VAQ', 'Handschalter'], ru: ['6-МКПП MQ350 + VAQ', 'Механика'] } },
              accelerationOvertaking: { score: 9.1, badges: { en: ['0–100: 5.9 s', '6-Speed Manual'], de: ['0–100: 5,9 s', '6-Gang-Handschalter'], ru: ['0–100: 5,9 с', '6-МКПП'] } },
              efficiencyFuel: { score: 5.3, badges: { en: ['7.8–8.8 L/100km', '~600 km Range'], de: ['7,8–8,8 L/100km', '~600 km Reichweite'], ru: ['7,8–8,8 л/100 км', 'Запас хода ~600 км'] } }
            }
          },
          { id: 'dq250-6dsg', isDefault: true }
        ],
        buyerFitGroup: 'clubsport-tcr',
        dossierGroup: 'clubsport-tcr',
        isDefault: false,
        fuelType: 'petrol',
        hp: 265,
        drivetrain: 'FWD',
        shortTitle: 'GTI CLUBSPORT (265/290)',
        fullName: '2016-2017 Volkswagen Golf VII GTI Clubsport (5G)',
        engineBadge: 'GTI Clubsport • 265/290 HP',
        engineSubLabel: {
          en: 'GTI Clubsport 2.0 TSI CJXE (01/2016–02/2017) • Overboost 290 HP · FWD',
          de: 'GTI Clubsport 2.0 TSI CJXE (01/2016–02/2017) • Overboost 290 PS · FWD',
          ru: 'GTI Clubsport 2.0 TSI CJXE (01/2016–02/2017) • Overboost 290 л.с. · FWD'
        },
        rarityLabel: { en: '40TH ANNIVERSARY', de: 'JUBILÄUMS-GTI', ru: 'ЮБИЛЕЙНЫЙ GTI' },
        originalMsrp: { en: '€34,500 New', de: '34.500 € Neu', ru: '€34 500 новый' },
        estUsedPrice: '€25,900',
        perkLabel: { en: 'IS38 Turbo (290 HP Overboost) · Real Downforce Aero · VAQ LSD', de: 'IS38-Turbo (290 PS Overboost) · Echte Aero · VAQ-Sperre', ru: 'Турбина IS38 (290 л.с. Overboost) · Аэродинамика · VAQ' },
        remarkablePositives: {
          en: ['Reinforced Golf R internals & IS38 turbo headroom', '290 HP overboost, VAQ LSD & real downforce aero', 'Retains full 5-seat cabin & 380 L / 1,270 L boot', 'Alcantara wheel & optional Recaro bucket seats', 'Strong 40th-anniversary collector appreciation'],
          de: ['Verstärkte Golf-R-Technik & IS38-Turboreserve', '290 PS Overboost, VAQ-Sperre & echte Aero', 'Voller 5-Sitzer mit 380 L / 1.270 L Kofferraum', 'Alcantara-Lenkrad & optionale Recaro-Schalen', 'Starker Sammlerwert zum 40. GTI-Jubiläum'],
          ru: ['Усиленное железо Golf R и запас турбины IS38', '290 л.с. Overboost, VAQ и реальная аэродинамика', 'Полноценный 5-местный салон и багажник 380 л', 'Руль в алькантаре и опциональные ковши Recaro', 'Отличный рост коллекционной ценности']
        },
        notableNegatives: {
          en: ['Plastic thermostat housing leaks at 80–130k km', 'FWD traction struggles in wet launches vs. Golf R', '50 L tank (~600 km) & tow hitch rarely fitted', 'Firm suspension & fast-wearing Alcantara wheel', '€25,900+ used prices overlap Mk7.5 Golf R'],
          de: ['Kunststoff-Thermostatgehäuse leckt bei 80–130 Tkm', 'Frontantrieb bei Nässe traktionsschwächer als R', '50-L-Tank (~600 km) & kaum mit AHK zu finden', 'Straffes Sportfahrwerk & empfindliches Alcantara', 'Gebrauchtpreise ab 25.900 € auf Golf-R-Niveau'],
          ru: ['Пластиковый термостат течёт к 80–130 тыс. км', 'Передний привод буксует в дождь в отличие от R', 'Бак 50 л (~600 км) и фаркоп почти не ставят', 'Жёсткая подвеска и быстрый износ алькантары', 'Цены €25 900+ пересекаются с Mk7.5 Golf R']
        },
        specOverrides: {
          engineName: { en: 'GTI Clubsport 2.0 TSI (265/290 HP)', de: 'GTI Clubsport 2.0 TSI (265/290 PS)', ru: 'GTI Clubsport 2.0 TSI (265/290 л.с.)' },
          forcedInduction: '@turbo', injection: '@dualInj', timingDrive: '@chain',
          gearbox: '@dsg6Wet', clutchDmf: '@dualClutchWet', towingBraked: '1,600 kg',
          sprint0100: '5.9 s', topSpeed: '250 km/h', peakTorque: '380 Nm Overboost',
          passingPunch: { en: 'Fierce IS38 Overboost Pull', de: 'Bissiger IS38-Overboost', ru: 'Мощный подхват IS38' },
          realWorldFuel: '7.8–8.8 L/100km', tankRange: '50 L (~600 km)', euroNorm: 'Euro 6', taxInsurance: '@tierModHigh', serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['Detuned Golf R IS38 Block', 'Dual Injection · Chain'], de: ['Golf-R-IS38-Technik', 'Dual-Einspritzung · Kette'], ru: ['Железо Golf R (IS38)', 'Двойной впрыск · Цепь'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TSI CJXE (IS38 Turbo · 265/290 HP)', de: '2.0 TSI CJXE (IS38-Turbo · 265/290 PS)', ru: '2.0 TSI CJXE (Турбо IS38 · 265/290 л.с.)' } },
                  { k: 'engineCode', v: 'CJXE (EA888 Gen3) · 1,984 cc' },
                  { k: 'output', v: { en: '195 kW (265 HP) / 213 kW (290 HP OB)', de: '195 kW (265 PS) / 213 kW (290 PS OB)', ru: '195 кВт (265 л.с.) / 213 кВт (290 л.с.)' } }
                ],
                note: { en: 'Uses Golf R internal pistons, head, and IS38 turbo under conservative 265/290 HP boost — generous mechanical headroom.', de: 'Nutzt die verstärkten Innereien und den IS38-Turbolader des Golf R mit viel Sicherheitsreserve.', ru: 'Построен на усиленной поршневой и турбине IS38 от Golf R со значительным запасом прочности.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@dualInj'
            },
            dossier: {
              en: {
                headline: 'Golf R Hardware in Lighter FWD Form — Very Durable When Kept Stock',
                strengths: ['Reinforced Golf R internals & IS38 turbo operate well below peak stress.', 'Dual injection keeps intake ports cleaner over high mileage.'],
                watchouts: ['Plastic water-pump/thermostat housing leaks around 80–120k km.', 'IS38 turbo & DSG clutches suffer if pushed with aggressive stage tunes.'],
                beforeYouBuy: [
                  'Verify stock ECU tune and full 60k km DQ250 DSG + 3-year VAQ fluid history.',
                  'Inspect under intake manifold for coolant crust from the thermostat housing.',
                  'Check tyres, 340 mm discs, and Alcantara steering wheel for track-day abuse.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10,000 km 5W-40 oil service & VAQ diff fluid every 3 yrs', cost: '€220–€300', ifIgnored: 'VAQ pump screen clogs; oil varnish', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '45,000–85,000 km / 3–6 yrs', action: 'Spark plugs, DQ250 6-DSG fluid & brake fluid flush', cost: '€380–€520', ifIgnored: 'Misfires or jerky DSG shifts', damageCost: '€1,500+' },
                  { tier: 'orange', km: '85,000–130,000 km / 5–8 yrs', action: 'Thermostat / water-pump housing & coolant flush', cost: '€650–€980', ifIgnored: 'Coolant leak & head overheat', damageCost: '€2,200–€3,800' },
                  { tier: 'orange', km: '130,000–170,000 km / 8–11 yrs', action: '340 mm brake overhaul, PCV valve & wishbone bushes', cost: '€780–€1,280', ifIgnored: 'Brake fade or oil consumption', damageCost: '€1,600+' },
                  { tier: 'orange', km: '170,000–210,000 km / 10–13 yrs', action: 'Timing chain check & Clubsport damper/mount refresh', cost: '€850–€1,550', ifIgnored: 'Timing drift or imprecise front end', damageCost: '€2,400–€4,200' },
                  { tier: 'red', km: '210,000–250,000+ km / 12–16 yrs', action: 'IS38 turbo bearing/wastegate & clutch pack inspection', cost: '€1,100–€1,950', ifIgnored: 'Boost loss or clutch slip', damageCost: '€2,800–€4,500' }
                ]
              },
              de: {
                headline: 'Golf-R-Technik im leichteren Fronttriebler — Sehr standfest im Serienzustand',
                strengths: ['Verstärkte R-Kolben, Zylinderkopf & IS38-Turbo laufen mit viel Sicherheitsreserve.', 'Dual-Einspritzung hält die Einlassventile sauber.'],
                watchouts: ['Kunststoff-Thermostatgehäuse leckt häufig zwischen 80 und 130 Tkm.', 'IS38-Lader und Kupplung leiden bei aggressivem Chiptuning.'],
                beforeYouBuy: [
                  'Seriensoftware sowie 60-Tkm-DSG- und 3-Jahres-VAQ-Ölwechsel nachweisen lassen.',
                  'Unter dem Ansaugkrümmer nach Kühlmittelresten am Thermostat suchen.',
                  'Reifen, 340-mm-Bremsen und Alcantara-Lenkrad auf Rennstrecken-Einsatz prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel alle 10 Tkm (5W-40) & VAQ-Öl alle 3 Jahre', cost: '220–300 €', ifIgnored: 'VAQ-Sieb verstopft; Ölkohle', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '45.000–85.000 km / 3–6 J.', action: 'Zündkerzen, DQ250 6-DSG-Service & Bremsflüssigkeit', cost: '380–520 €', ifIgnored: 'Zündaussetzer oder DSG-Rucken', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '85.000–130.000 km / 5–8 J.', action: 'Thermostatgehäuse / Wasserpumpe & Kühlmittel', cost: '650–980 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '2.200–3.800 €' },
                  { tier: 'orange', km: '130.000–170.000 km / 8–11 J.', action: '340-mm-Bremse, KGE-Ventil & Querlenkerbuchsen', cost: '780–1.280 €', ifIgnored: 'Bremsfading oder Ölverbrauch', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '170.000–210.000 km / 10–13 J.', action: 'Steuerkette prüfen & Dämpfer/Lager erneuern', cost: '850–1.550 €', ifIgnored: 'Steuerzeiten-Drift oder poltriges Fahrwerk', damageCost: '2.400–4.200 €' },
                  { tier: 'red', km: '210.000–250.000+ km / 12–16 J.', action: 'IS38-Turbolader / Wastegate & Kupplungspaket prüfen', cost: '1.100–1.950 €', ifIgnored: 'Ladedruckverlust oder Kupplungsrutschen', damageCost: '2.800–4.500 €' }
                ]
              },
              ru: {
                headline: 'Усиленное железо Golf R в лёгком переднеприводном GTI — Отличный ресурс в стоке',
                strengths: ['Усиленная поршневая и турбина IS38 работают с большим запасом прочности.', 'Комбинированный впрыск защищает впуск от нагара.'],
                watchouts: ['Пластиковый термостат с помпой часто течёт на 80–130 тыс. км.', 'Турбина IS38 и сцепление не любят агрессивного чип-тюнинга.'],
                beforeYouBuy: [
                  'Проверьте заводскую прошивку, сервис 6-DSG каждые 60 тыс. км и обслуживание VAQ.',
                  'Осмотрите зону под впуском на подтёки антифриза вокруг термостата.',
                  'Оцените состояние шин, тормозов 340 мм и руля на следы жёсткой эксплуатации.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло 5W-40 раз в 10 тыс. км и масло VAQ раз в 3 года', cost: '€220–€300', ifIgnored: 'Засорение насоса VAQ и нагар', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '45–85 тыс. км / 3–6 лет', action: 'Свечи, сервис 6-DSG DQ250 и тормозная жидкость', cost: '€380–€520', ifIgnored: 'Пропуски или рывки DSG', damageCost: '€1 500+' },
                  { tier: 'orange', km: '85–130 тыс. км / 5–8 лет', action: 'Замена корпуса термостата / помпы и антифриза', cost: '€650–€980', ifIgnored: 'Утечка антифриза и перегрев', damageCost: '€2 200–€3 800' },
                  { tier: 'orange', km: '130–170 тыс. км / 8–11 лет', action: 'Тормоза 340 мм, клапан ВКГ и сайлентблоки', cost: '€780–€1 280', ifIgnored: 'Перегрев тормозов или масложор', damageCost: '€1 600+' },
                  { tier: 'orange', km: '170–210 тыс. км / 10–13 лет', action: 'Проверка цепи ГРМ и замена амортизаторов', cost: '€850–€1 550', ifIgnored: 'Сбой фаз или износ ходовой', damageCost: '€2 400–€4 200' },
                  { tier: 'red', km: '210–250+ тыс. км / 12–16 лет', action: 'Ревизия турбины IS38 и фрикционов сцепления', cost: '€1 100–€1 950', ifIgnored: 'Потеря буста или пробуксовка', damageCost: '€2 800–€4 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.4, badges: { en: ['Wet 6-DSG (DQ250)', 'VAQ Electro-Mech LSD'], de: ['Nasses 6-DSG (DQ250)', 'VAQ-Differenzialsperre'], ru: ['Мокрая 6-DSG (DQ250)', 'Блокировка VAQ'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized MQB Body', 'Multi-Link Rear Axle'], de: ['Verzinkte MQB-Karosserie', 'Mehrlenker-Hinterachse'], ru: ['Оцинкованный кузов MQB', 'Многорычажка сзади'] } },
          electronicsReliability: { score: 7.9, badges: { en: ['Mature MQB Electronics', 'Physical Climate Controls'], de: ['Ausgereifte MQB-Elektrik', 'Echte Klima-Drehregler'], ru: ['Зрелая электрика MQB', 'Физические крутилки'] } },
          rideNoiseComfort: { score: 7.3, badges: { en: ['Firm Clubsport Setup', 'Alcantara Trim'], de: ['Straffe Abstimmung', 'Alcantara-Details'], ru: ['Жёсткая настройка', 'Отделка алькантарой'] } },
          interiorQualityFeatures: { score: 8.6, badges: { en: ['Alcantara Sport Cabin', 'Optional Recaro Buckets'], de: ['Alcantara-Interieur', 'Optional Schalensitze'], ru: ['Салон с алькантарой', 'Опц. ковши Recaro'] } },
          visibilityManeuverability: { score: 7.9, badges: { en: ['10.9m Turning Circle', 'Clear Hatchback Glasshouse'], de: ['10,9m Wendekreis', 'Gute Rundumsicht'], ru: ['Разворот 10,9 м', 'Хороший обзор'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP (94%)', '7 Airbags + ESP'], de: ['5★ Euro NCAP (94%)', '7 Airbags + ESP'], ru: ['5★ Euro NCAP (94%)', '7 подушек + ESP'] } },
          passengerSpaceErgonomics: { score: 7.8, badges: { en: ['5-Seat Practicality', '2× Exposed ISOFIX'], de: ['5-Sitzer-Alltag', '2× ISOFIX hinten'], ru: ['5-местный салон', '2× ISOFIX сзади'] } },
          interiorBootSpace: { score: 6.5, badges: { en: ['380 L / 1,270 L Boot', 'Dual-Height Floor'], de: ['380 L / 1.270 L Kofferraum', 'Variabler Ladeboden'], ru: ['Багажник 380 / 1 270 л', 'Двухуровневый пол'] } },
          payloadTowing: { score: 7.6, badges: { en: ['485 kg Payload · 75 kg Roof', '1,600 kg Braked Towing'], de: ['485 kg Zuladung · 75 kg Dach', '1.600 kg Anhängelast'], ru: ['Нагрузка 485 кг · Крыша 75 кг', 'Прицеп 1 600 кг'] } },
          accelerationOvertaking: { score: 9.3, badges: { en: ['0–100 km/h: 5.9 s', '290 HP Overboost'], de: ['0–100 km/h: 5,9 s', '290 PS Overboost'], ru: ['0–100 км/ч: 5,9 с', '290 л.с. Overboost'] } },
          midRangeTorquePassing: { score: 8.3, badges: { en: ['380 Nm Overboost', 'Fierce IS38 Pull'], de: ['380 Nm Overboost', 'Bissiger IS38-Schub'], ru: ['380 Н·м Overboost', 'Мощный подхват IS38'] } },
          handlingAgility: { score: 9.1, badges: { en: ['Real Downforce Aero', 'VAQ Mechanical e-LSD'], de: ['Echter Abtrieb', 'Mechanische VAQ-Sperre'], ru: ['Прижимная аэродинамика', 'Блокировка VAQ'] } },
          brakingPerformance: { score: 9.3, badges: { en: ['340 mm Two-Piece Discs', '~33.5 m 100–0 km/h'], de: ['340-mm-Verbundscheiben', '~33,5 m Bremsweg'], ru: ['Составные диски 340 мм', 'Тормозной путь ~33,5 м'] } },
          efficiencyFuel: { score: 5.3, badges: { en: ['7.8–8.8 L/100km', '~600 km Range'], de: ['7,8–8,8 L/100km', '~600 km Reichweite'], ru: ['7,8–8,8 л/100 км', 'Запас хода ~600 км'] } },
          taxInsuranceNorm: { score: 5.9, badges: { en: ['Euro 6 Petrol', 'High Collector Insurance'], de: ['Euro 6 Benziner', 'Hohe Versicherung'], ru: ['Euro 6 Бензин', 'Высокая страховка'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['IS38 + VAQ Service', 'High-Wear Performance Tyres'], de: ['IS38 + VAQ Service', 'Sportreifen-Verschleiß'], ru: ['ТО IS38 + VAQ', 'Расход спортивных шин'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 3 yrs / 50,000 km', de: 'Alle 3 J. / 50.000 km', ru: 'Раз в 3 года / 50 тыс. км' }, action: { en: 'VAQ front differential oil service & pump strainer clean', de: 'VAQ-Sperrdifferenzial-Ölwechsel & Siebreinigung', ru: 'Замена масла блокировки VAQ и чистка сетки насоса' }, cost: '€140–€210' },
                { when: { en: 'Every 10,000 km', de: 'Alle 10.000 km', ru: 'Каждые 10 000 км' }, action: { en: 'High-shear 5W-40 synthetic oil & spark plugs at 45k km', de: 'Hochwertiges 5W-40-Öl & Zündkerzen alle 45 Tkm', ru: 'Синтетика 5W-40 и свечи каждые 45 тыс. км' }, cost: '€180–€260' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Thermostat & water-pump housing replacement', de: 'Thermostatgehäuse & Wasserpumpe erneuern', ru: 'Замена корпуса термостата и помпы' }, cost: '€650–€980', risk: { en: 'Coolant leak & cylinder head overheat', de: 'Kühlmittelverlust & Überhitzung', ru: 'Утечка антифриза и перегрев' }, damage: '€2,200–€3,800' },
                { when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' }, action: { en: 'IS38 turbocharger wastegate/bearing & 340 mm two-piece disc wear', de: 'IS38-Turbolader & 340-mm-Verbundbremsscheiben', ru: 'Ревизия турбины IS38 и составных дисков 340 мм' }, cost: '€950–€1,850', risk: { en: 'Boost pressure loss or cracked brake discs', de: 'Ladedruckverlust oder Risse an Bremsscheiben', ru: 'Потеря наддува или износ дисков' }, damage: '€2,400–€3,600' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Limited Anniversary Icon', 'Collector Appreciation'], de: ['Limitiertes Sondermodell', 'Starker Sammlerwert'], ru: ['Юбилейная серия', 'Коллекционная ценность'] } }
        }
      },
      {
        id: 'gti-tcr-290',
        defaultGearboxId: 'dq381-7dsg',
        gearboxes: [{ id: 'dq381-7dsg', isDefault: true }],
        buyerFitGroup: 'clubsport-tcr',
        dossierGroup: 'clubsport-tcr',
        isDefault: false,
        fuelType: 'petrol',
        hp: 290,
        drivetrain: 'FWD',
        shortTitle: 'GOLF VII GTI TCR (290)',
        fullName: '2019 Volkswagen Golf VII GTI TCR (5G)',
        engineBadge: 'GTI TCR • 290 HP',
        engineSubLabel: {
          en: 'GTI TCR 2.0 TSI DNUC (01/2019–12/2019) • 7-DSG · VAQ · FWD',
          de: 'GTI TCR 2.0 TSI DNUC (01/2019–12/2019) • 7-DSG · VAQ · FWD',
          ru: 'GTI TCR 2.0 TSI DNUC (01/2019–12/2019) • 7-DSG · VAQ · FWD'
        },
        rarityLabel: { en: 'MK7.5 FINALE', de: 'MK7.5 FINALE', ru: 'ФИНАЛ MK7.5' },
        originalMsrp: { en: '€38,950 New', de: '38.950 € Neu', ru: '€38 950 новый' },
        estUsedPrice: '€29,400',
        perkLabel: { en: 'Permanent 290 HP · Wet 7-DSG · Extra Radiators · Perforated 340 mm', de: 'Dauerhaft 290 PS · Nass-7-DSG · Zusatzkühler · Gelochte 340-mm-Bremse', ru: 'Постоянные 290 л.с. · Мокрый 7-DSG · Доп. радиаторы · Перфор. 340 мм' },
        remarkablePositives: {
          en: ['Golf R extra radiators & tough DQ381 wet 7-DSG', 'Full-time 290 HP, 5.6 s sprint & 260 km/h top', 'Full 5-door practicality with 380 L / 1,270 L boot', 'Digital Cockpit, perforated 340 mm discs & DCC', 'Blue-chip finale collector status holds value'],
          de: ['Golf-R-Zusatzkühler & robustes DQ381-7-DSG', 'Dauerhafte 290 PS, 5,6 s & 260 km/h Spitze', 'Voller 5-Türer mit 380 L / 1.270 L Kofferraum', 'Digital Cockpit, gelochte 340-mm-Scheiben & DCC', 'Gesuchtes Mk7.5-Finale mit top Wertstabilität'],
          ru: ['Доп. радиаторы Golf R и крепкий мокрый 7-DSG', 'Постоянные 290 л.с., 5,6 с и 260 км/ч макс.', 'Полноценный 5-дверный хэтч и багажник 380 л', 'Цифровая приборка, перфор. 340 мм диски и DCC', 'Статус финала Mk7.5 отлично держит цену']
        },
        notableNegatives: {
          en: ['Plastic thermostat housing still prone to leaks', 'OPF particulate filter mutes exhaust vs. Clubsport', '50 L tank (~610 km) & wide turning on 19s', '19-inch low-profile tyres ride firmly on bad roads', 'Steep ~€29,400 entry & high insurance/tyre bills'],
          de: ['Kunststoff-Thermostatgehäuse bleibt anfällig', 'OPF-Filter dämpft Klang gegenüber Clubsport', '50-L-Tank (~610 km) & großer Wendekreis auf 19"', '19-Zoll-Reifen rollen auf schlechten Straßen hart ab', 'Hoher Einstieg um 29.400 € & teure Reifen'],
          ru: ['Пластиковый термостат остаётся склонным к течи', 'Фильтр OPF глушит выхлоп по сравнению с Clubsport', 'Бак 50 л (~610 км) и крупный разворот на 19"', 'Жёсткая отработка ям на низкопрофильных 19" шинах', 'Высокий порог ~€29 400 и дорогие шины/КАСКО']
        },
        specOverrides: {
          engineName: { en: 'GTI TCR 2.0 TSI (290 HP)', de: 'GTI TCR 2.0 TSI (290 PS)', ru: 'GTI TCR 2.0 TSI (290 л.с.)' },
          forcedInduction: '@turbo', injection: '@dualInj', timingDrive: '@chain',
          gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet', towingBraked: '1,600 kg',
          sprint0100: '5.6 s', topSpeed: '260 km/h', peakTorque: '380 Nm @ 1,800 rpm',
          passingPunch: { en: 'Relentless 290 HP Top-End', de: 'Unbändiger 290-PS-Schub', ru: 'Ураганная тяга 290 л.с.' },
          realWorldFuel: '7.7–8.7 L/100km', tankRange: '50 L (~610 km)', euroNorm: 'Euro 6d-TEMP (OPF)', taxInsurance: '@tierModHigh', serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: { en: ['DNUC IS38 + Extra Radiators', 'Updated 2019 Revisions'], de: ['DNUC IS38 + Zusatzkühler', 'Letzte 2019er Revision'], ru: ['DNUC IS38 + доп. радиаторы', 'Финальная ревизия 2019'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TSI DNUC (IS38 + OPF · 290 HP)', de: '2.0 TSI DNUC (IS38 + OPF · 290 PS)', ru: '2.0 TSI DNUC (IS38 + OPF · 290 л.с.)' } },
                  { k: 'engineCode', v: 'DNUC (EA888 Gen3) · 1,984 cc' },
                  { k: 'output', v: { en: '213 kW (290 HP)', de: '213 kW (290 PS)', ru: '213 кВт (290 л.с.)' } }
                ],
                note: { en: 'Final-year 2019 EA888 Gen3 evolution featuring extra auxiliary radiators from the Golf R and standard DQ381 7-DSG.', de: 'Späte 2019er Ausbaustufe mit Golf-R-Zusatzkühlern und serienmäßigem DQ381 7-Gang-DSG.', ru: 'Финальная версия 2019 года с дополнительными радиаторами от Golf R и мокрым 7-DSG DQ381.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@dualInj'
            },
            dossier: {
              en: {
                headline: 'Final-Evolution Mk7.5 GTI — Best Cooling & Latest Revisions',
                strengths: ['Includes two extra wheel-arch radiators for strong thermal stability.', 'Late 2019 production benefits from every Mk7.5 mechanical revision.'],
                watchouts: ['Thermostat/water-pump housing still uses plastic construction.', 'OPF requires periodic brisk highway runs to stay clean.'],
                beforeYouBuy: [
                  'Verify unmodified ECU and confirm 60k km DQ381 DSG + 3-year VAQ fluid services.',
                  'Check perforated 340 mm brake discs for hairline heat cracks.',
                  'Inspect front splitter and rocker skirts for speed-bump scrapes.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10,000 km oil service & VAQ diff fluid every 3 yrs', cost: '€220–€300', ifIgnored: 'VAQ strainer clogs; oil varnish', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '45,000–85,000 km / 3–6 yrs', action: 'Spark plugs, DQ381 7-DSG fluid & brake fluid flush', cost: '€380–€540', ifIgnored: 'Misfires or sluggish shifts', damageCost: '€1,500+' },
                  { tier: 'orange', km: '85,000–130,000 km / 5–8 yrs', action: 'Thermostat / water-pump housing & coolant flush', cost: '€650–€980', ifIgnored: 'Coolant leak & overheat', damageCost: '€2,200–€3,800' },
                  { tier: 'orange', km: '130,000–170,000 km / 8–11 yrs', action: 'Perforated 340 mm discs, PCV valve & wishbone bushes', cost: '€820–€1,350', ifIgnored: 'Brake judder or oil burn', damageCost: '€1,600+' },
                  { tier: 'orange', km: '170,000–210,000 km / 10–13 yrs', action: 'Timing chain check & adaptive damper refresh', cost: '€850–€1,550', ifIgnored: 'Timing drift or tired damping', damageCost: '€2,400–€4,200' },
                  { tier: 'red', km: '210,000–250,000+ km / 12–16 yrs', action: 'IS38 turbo & OPF back-pressure inspection', cost: '€1,100–€1,950', ifIgnored: 'Boost loss or OPF clogging', damageCost: '€2,800–€4,500' }
                ]
              },
              de: {
                headline: 'Ausgereifte Mk7.5-Spitzenstufe — Mit Zusatzkühlern & finalen Revisionen',
                strengths: ['Zwei Zusatzkühler in den Radhäusern sorgen für hohe Temperaturfestigkeit.', 'Baujahr 2019 profitiert von allen späten Detailverbesserungen.'],
                watchouts: ['Kunststoff-Thermostatgehäuse bleibt Schwachstelle.', 'OPF mag regelmäßige flotte Autobahn-Etappen.'],
                beforeYouBuy: [
                  'Originalsoftware sowie 60-Tkm-DQ381- und 3-Jahres-VAQ-Service prüfen.',
                  'Gelochte 340-mm-Scheiben auf Hitzerisse kontrollieren.',
                  'Frontlippe und Seitenschweller auf Aufsetzer checken.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel alle 10 Tkm & VAQ-Öl alle 3 Jahre', cost: '220–300 €', ifIgnored: 'VAQ-Sieb verstopft; Ölkohle', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '45.000–85.000 km / 3–6 J.', action: 'Zündkerzen, DQ381 7-DSG-Service & Bremsflüssigkeit', cost: '380–540 €', ifIgnored: 'Zündaussetzer oder DSG-Rucken', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '85.000–130.000 km / 5–8 J.', action: 'Thermostatgehäuse / Wasserpumpe & Kühlmittel', cost: '650–980 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '2.200–3.800 €' },
                  { tier: 'orange', km: '130.000–170.000 km / 8–11 J.', action: 'Gelochte 340-mm-Bremse, KGE-Ventil & Buchsen', cost: '820–1.350 €', ifIgnored: 'Bremsrubbeln oder Ölverbrauch', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '170.000–210.000 km / 10–13 J.', action: 'Steuerkette prüfen & Dämpfer überholen', cost: '850–1.550 €', ifIgnored: 'Steuerzeiten-Drift oder schwammiges Fahrwerk', damageCost: '2.400–4.200 €' },
                  { tier: 'red', km: '210.000–250.000+ km / 12–16 J.', action: 'IS38-Turbolader & OPF-Gegendruck prüfen', cost: '1.100–1.950 €', ifIgnored: 'Ladedruckverlust oder OPF-Verstopfung', damageCost: '2.800–4.500 €' }
                ]
              },
              ru: {
                headline: 'Финальная эволюция Mk7.5 GTI — Лучшее охлаждение и зрелая конструкция',
                strengths: ['Два дополнительных радиатора в арках повышают термостойкость.', 'Выпуск 2019 года получил все заводские доработки поколения Mk7.5.'],
                watchouts: ['Пластиковый корпус термостата остаётся уязвимым.', 'Фильтру OPF полезны регулярные выезды на трассу.'],
                beforeYouBuy: [
                  'Проверьте стоковую прошивку, сервис 7-DSG DQ381 и обслуживание VAQ.',
                  'Осмотрите перфорированные диски 340 мм на микротрещины от перегрева.',
                  'Проверьте передний сплиттер и накладки порогов на притёртости.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло раз в 10 тыс. км и масло VAQ раз в 3 года', cost: '€220–€300', ifIgnored: 'Засорение насоса VAQ и нагар', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '45–85 тыс. км / 3–6 лет', action: 'Свечи, сервис 7-DSG DQ381 и тормозная жидкость', cost: '€380–€540', ifIgnored: 'Пропуски или толчки DSG', damageCost: '€1 500+' },
                  { tier: 'orange', km: '85–130 тыс. км / 5–8 лет', action: 'Замена корпуса термостата / помпы и антифриза', cost: '€650–€980', ifIgnored: 'Утечка антифриза и перегрев', damageCost: '€2 200–€3 800' },
                  { tier: 'orange', km: '130–170 тыс. км / 8–11 лет', action: 'Перфорированные диски 340 мм, ВКГ и сайлентблоки', cost: '€820–€1 350', ifIgnored: 'Биение тормозов или масложор', damageCost: '€1 600+' },
                  { tier: 'orange', km: '170–210 тыс. км / 10–13 лет', action: 'Проверка цепи ГРМ и обновление амортизаторов', cost: '€850–€1 550', ifIgnored: 'Сбой фаз или износ подвески', damageCost: '€2 400–€4 200' },
                  { tier: 'red', km: '210–250+ тыс. км / 12–16 лет', action: 'Ревизия турбины IS38 и противодавления OPF', cost: '€1 100–€1 950', ifIgnored: 'Потеря буста или засор OPF', damageCost: '€2 800–€4 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.7, badges: { en: ['Wet 7-DSG (DQ381)', 'VAQ Electro-Mech LSD'], de: ['Nasses 7-DSG (DQ381)', 'VAQ-Differenzialsperre'], ru: ['Мокрая 7-DSG (DQ381)', 'Блокировка VAQ'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Galvanized MQB Body', 'Extra Wheel-Arch Cooling'], de: ['Verzinkte MQB-Karosserie', 'Zusatzkühler Serie'], ru: ['Оцинкованный кузов MQB', 'Доп. охлаждение в базе'] } },
          electronicsReliability: { score: 8.0, badges: { en: ['Late 2019 MQB Revisions', 'Digital Cockpit Std.'], de: ['Späte 2019er Revisionen', 'Digital Cockpit Serie'], ru: ['Финальные ревизии 2019', 'Цифровая приборка'] } },
          rideNoiseComfort: { score: 7.4, badges: { en: ['Firm TCR Chassis', 'DCC Adaptive Optional'], de: ['Straffes TCR-Fahrwerk', 'DCC adaptiv opt.'], ru: ['Жёсткое шасси TCR', 'Опц. адаптивная DCC'] } },
          interiorQualityFeatures: { score: 8.7, badges: { en: ['Exclusive TCR Microfiber', 'Alcantara Wheel'], de: ['Exklusive TCR-Sitze', 'Alcantara-Lenkrad'], ru: ['Эксклюзивный салон TCR', 'Руль с алькантарой'] } },
          visibilityManeuverability: { score: 7.9, badges: { en: ['10.9m Turning Circle', 'Front & Rear PDC Std.'], de: ['10,9m Wendekreis', 'PDC vorn/hinten Serie'], ru: ['Разворот 10,9 м', 'Парктроники в базе'] } },
          safetyProtection: { score: 8.7, badges: { en: ['5★ Euro NCAP (94%)', '7 Airbags + Front Assist'], de: ['5★ Euro NCAP (94%)', '7 Airbags + Front Assist'], ru: ['5★ Euro NCAP (94%)', '7 подушек + Front Assist'] } },
          passengerSpaceErgonomics: { score: 7.8, badges: { en: ['5-Seat Practicality', '2× Exposed ISOFIX'], de: ['5-Sitzer-Alltag', '2× ISOFIX hinten'], ru: ['5-местный салон', '2× ISOFIX сзади'] } },
          interiorBootSpace: { score: 6.5, badges: { en: ['380 L / 1,270 L Boot', 'Dual-Height Floor'], de: ['380 L / 1.270 L Kofferraum', 'Variabler Ladeboden'], ru: ['Багажник 380 / 1 270 л', 'Двухуровневый пол'] } },
          payloadTowing: { score: 7.6, badges: { en: ['485 kg Payload · 75 kg Roof', '1,600 kg Braked Towing'], de: ['485 kg Zuladung · 75 kg Dach', '1.600 kg Anhängelast'], ru: ['Нагрузка 485 кг · Крыша 75 кг', 'Прицеп 1 600 кг'] } },
          accelerationOvertaking: { score: 9.7, badges: { en: ['0–100 km/h: 5.6 s', '260 km/h Vmax'], de: ['0–100 km/h: 5,6 s', '260 km/h Vmax'], ru: ['0–100 км/ч: 5,6 с', 'Макс. 260 км/ч'] } },
          midRangeTorquePassing: { score: 8.9, badges: { en: ['380 Nm @ 1,800', '7-DSG Rapid Punch'], de: ['380 Nm @ 1.800', 'Brutaler 7-DSG-Durchzug'], ru: ['380 Н·м @ 1 800', 'Мощный обгон на 7-DSG'] } },
          handlingAgility: { score: 9.0, badges: { en: ['VAQ Mechanical e-LSD', 'Sharpened TCR Aero'], de: ['Mechanische VAQ-Sperre', 'Geschärfte TCR-Aero'], ru: ['Мех. блокировка VAQ', 'Аэродинамика TCR'] } },
          brakingPerformance: { score: 9.3, badges: { en: ['Perforated 340 mm Discs', '~33.2 m 100–0 km/h'], de: ['Gelochte 340-mm-Scheiben', '~33,2 m Bremsweg'], ru: ['Перфорированные 340 мм', 'Тормозной путь ~33,2 м'] } },
          efficiencyFuel: { score: 5.4, badges: { en: ['7.7–8.7 L/100km', '~610 km Range'], de: ['7,7–8,7 L/100km', '~610 km Reichweite'], ru: ['7,7–8,7 л/100 км', 'Запас хода ~610 км'] } },
          taxInsuranceNorm: { score: 5.9, badges: { en: ['Euro 6d-TEMP (OPF)', 'High Hot-Hatch Insurance'], de: ['Euro 6d-TEMP (OPF)', 'Hohe Sport-Tarife'], ru: ['Euro 6d-TEMP (OPF)', 'Высокая страховка'] } },
          maintenanceRepairCosts: {
            score: 6.9,
            badges: { en: ['DQ381 + VAQ Oil Care', 'Perforated 340 mm Discs'], de: ['DQ381 + VAQ Service', 'Gelochte Bremsscheiben'], ru: ['ТО DQ381 + VAQ', 'Перфорированные диски'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 3 yrs / 50,000 km', de: 'Alle 3 J. / 50.000 km', ru: 'Раз в 3 года / 50 тыс. км' }, action: { en: 'VAQ front differential oil service & pump strainer clean', de: 'VAQ-Sperrdifferenzial-Ölwechsel & Siebreinigung', ru: 'Замена масла блокировки VAQ и чистка сетки насоса' }, cost: '€140–€210' },
                { when: { en: 'Every 10,000 km', de: 'Alle 10.000 km', ru: 'Каждые 10 000 км' }, action: { en: '5W-40 synthetic oil service & spark plugs every 45,000 km', de: '5W-40-Ölwechsel & Zündkerzen alle 45.000 km', ru: 'Синтетика 5W-40 и свечи каждые 45 тыс. км' }, cost: '€180–€260' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Plastic thermostat & water-pump housing replacement', de: 'Kunststoff-Thermostatgehäuse & Wasserpumpe erneuern', ru: 'Замена пластикового корпуса термостата с помпой' }, cost: '€650–€980', risk: { en: 'Coolant leak & overheating', de: 'Kühlmittelverlust & Überhitzung', ru: 'Утечка антифриза и перегрев' }, damage: '€2,200–€3,800' },
                { when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' }, action: { en: 'IS38 turbocharger & perforated 340 mm brake rotor replacement', de: 'IS38-Turbolader & gelochte 340-mm-Bremsscheiben', ru: 'Ревизия турбины IS38 и перфорированных дисков 340 мм' }, cost: '€950–€1,850', risk: { en: 'Boost loss or warped rotors', de: 'Ladedruckverlust oder verzogene Scheiben', ru: 'Потеря наддува или биение дисков' }, damage: '€2,400–€3,600' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Blue-Chip Mk7.5 Finale', 'Top Collector Demand'], de: ['Wertstabiles Finale', 'Hohe Sammlernachfrage'], ru: ['Коллекционный финал Mk7.5', 'Высокий спрос'] } }
        }
      },
      {
        id: 'gti-clubsport-s-310',
        defaultGearboxId: 'mq350-6mt',
        gearboxes: [{ id: 'mq350-6mt', isDefault: true }],
        buyerFitGroup: 'clubsport-tcr',
        dossierGroup: 'clubsport-tcr',
        isDefault: false,
        fuelType: 'petrol',
        hp: 310,
        drivetrain: 'FWD',
        shortTitle: 'GTI CLUBSPORT S (310)',
        fullName: '2016-2017 Volkswagen Golf VII GTI Clubsport S (5G)',
        engineBadge: 'Clubsport S • 310 HP',
        engineSubLabel: {
          en: 'GTI Clubsport S 2.0 TSI CJXG (09/2016–02/2017) • 400 Units · 2-Seater · FWD',
          de: 'GTI Clubsport S 2.0 TSI CJXG (09/2016–02/2017) • 400 Stück · 2-Sitzer · FWD',
          ru: 'GTI Clubsport S 2.0 TSI CJXG (09/2016–02/2017) • 400 шт. · 2-местный · FWD'
        },
        rarityLabel: { en: '400-UNIT COLLECTOR', de: '400ER SAMMLERSTÜCK', ru: 'ЛИМИТКА 400 ШТ.' },
        originalMsrp: { en: '€41,500 New', de: '41.500 € Neu', ru: '€41 500 новый' },
        estUsedPrice: '€46,500',
        perkLabel: { en: 'Nürburgring Record Edition · −30 kg Rear-Seat Delete · 310 HP', de: 'Nürburgring-Rekordmodell · −30 kg ohne Rückbank · 310 PS', ru: 'Рекордсмен Нюрбургринга · Без заднего ряда · 310 л.с.' },
        remarkablePositives: {
          en: ['Robust CJXG R-spec block & MQ350 6-speed manual', '310 HP, −30 kg alloy subframe & Nürburgring setup', '550 L flat 2-seat rear cargo bay', 'Standard Recaro buckets & Alcantara cockpit', '400-unit numbered icon appreciating past MSRP'],
          de: ['Standfester CJXG-R-Motor & MQ350 6-Gang-Schalter', '310 PS, Alu-Vorderachsträger (−30 kg) & Ring-Setup', '550 L ebener Laderaum ohne Rücksitzbank', 'Serien-Recaro-Schalen & Alcantara-Motorsport-Cockpit', '400er-Sammlerstück mit Wertzuwachs über Neupreis'],
          ru: ['Крепкий мотор CJXG от R и механика MQ350', '310 л.с., −30 кг алюминиевый подрамник и трек-шасси', 'Ровный грузовой отсек 550 л без задних кресел', 'Штатные ковши Recaro и салон в алькантаре', 'Тираж 400 шт. уже дороже цены нового авто']
        },
        notableNegatives: {
          en: ['Plastic thermostat ages; track use wears clutch', 'FWD 310 HP needs warm semi-slicks to launch', 'Rear seats deleted (strict 2-seater, 0 ISOFIX, 0 tow)', 'Stiff track suspension & semi-slicks hurt wet ride', '€46,500+ collector pricing & costly track wear'],
          de: ['Kunststoff-Thermostat altert; Rennstrecke fordert Kupplung', '310 PS Frontantrieb braucht warme Semislicks', 'Keine Rückbank (reiner 2-Sitzer, 0 ISOFIX, 0 kg Anhängelast)', 'Hartes Sportfahrwerk & Semislicks bei Nässe heikel', 'Sammlerpreis ab 46.500 € & teurer Verschleiß'],
          ru: ['Пластиковый термостат стареет; трек грузит сцепление', '310 л.с. на переднем приводе требуют прогретых полусликов', 'Удалён задний диван (строго 2 места, без ISOFIX и прицепа)', 'Жёсткая подвеска и полуслики не для дождя и ям', 'Коллекционная цена €46 500+ и дорогие расходники']
        },
        specOverrides: {
          engineName: { en: 'GTI Clubsport S 2.0 TSI (310 HP)', de: 'GTI Clubsport S 2.0 TSI (310 PS)', ru: 'GTI Clubsport S 2.0 TSI (310 л.с.)' },
          forcedInduction: '@turbo', injection: '@dualInj', timingDrive: '@chain',
          gearbox: '@manual6', clutchDmf: '@clutchDmf',
          rearRoom: { en: '✕ Deleted (Strict 2-Seater)', de: '✕ Entfernt (Reiner 2-Sitzer)', ru: '✕ Удалён (строго 2 места)' },
          isofixEntry: { en: '✕ None (Rear-Seat Delete)', de: '✕ Kein ISOFIX (2-Sitzer)', ru: '✕ Нет ISOFIX (2 места)' },
          bootVolume: '550 L (2-Seat Bay)', payloadRoof: '320 kg · 0 kg Roof', towingBraked: '0 kg',
          sprint0100: '5.8 s', topSpeed: '265 km/h', peakTorque: '380 Nm @ 1,850 rpm',
          passingPunch: { en: 'Razor-Sharp 310 HP Manual', de: 'Messerscharfer 310-PS-Handschalter', ru: 'Острая механика 310 л.с.' },
          realWorldFuel: '8.0–9.0 L/100km', tankRange: '50 L (~585 km)', euroNorm: 'Euro 6', taxInsurance: '@tierHigh', serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['CJXG 310 HP IS38', '6-MT Collector Spec'], de: ['CJXG 310 PS IS38', 'Handschalter-Sammler'], ru: ['CJXG 310 л.с. IS38', 'Только механика'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TSI CJXG Clubsport S (310 HP)', de: '2.0 TSI CJXG Clubsport S (310 PS)', ru: '2.0 TSI CJXG Clubsport S (310 л.с.)' } },
                  { k: 'engineCode', v: 'CJXG (EA888 Gen3) · 1,984 cc' },
                  { k: 'output', v: { en: '228 kW (310 HP)', de: '228 kW (310 PS)', ru: '228 кВт (310 л.с.)' } }
                ],
                note: { en: 'Track-calibrated 310 HP IS38 engine with uprated exhaust and zero speed limiter (265 km/h); nearly all surviving cars are pampered collector examples.', de: 'Rennstrecken-kalibrierter 310-PS-Motor ohne Vmax-Sperre (265 km/h); meist gepflegte Sammlerfahrzeuge.', ru: 'Калибровка 310 л.с. без ограничителя скорости (265 км/ч); большинство машин хранятся в коллекциях.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@dualInj'
            },
            dossier: {
              en: {
                headline: '400-Unit Collector Homologation Special — Inspect Provenance & Track History',
                strengths: ['Robust CJXG Golf-R-spec internals paired with durable MQ350 6-speed manual.', 'Lightweight aluminium front subframe and bespoke Nürburgring suspension geometry.'],
                watchouts: ['Clutch/DMF wear and front wheel-bearing heat if heavily tracked.', 'Plastic water-pump/thermostat housing aging even on low-mile collector cars.'],
                beforeYouBuy: [
                  'Verify numbered plaque authenticity, matching VIN documentation, and accident-free paint readings.',
                  'Inspect aluminium subframe, lower arms, and 340 mm two-piece rotors for track-day wear.',
                  'Check coolant thermostat housing for age-related seepage.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change regardless of low mileage & VAQ fluid every 3 yrs', cost: '€240–€320', ifIgnored: 'Moisture in oil & VAQ pump corrosion', damageCost: '€1,300+' },
                  { tier: 'yellow', km: '45,000–85,000 km / 3–6 yrs', action: 'Spark plugs, brake fluid & semi-slick tyre rotation/replacement', cost: '€320–€650', ifIgnored: 'Brake fluid boil or misfires', damageCost: '€1,200+' },
                  { tier: 'orange', km: '85,000–130,000 km / 5–8 yrs', action: 'Water-pump / thermostat housing & coolant flush', cost: '€650–€980', ifIgnored: 'Coolant loss & head overheat', damageCost: '€2,200–€3,800' },
                  { tier: 'orange', km: '130,000–170,000 km / 8–11 yrs', action: 'MQ350 clutch/DMF kit & two-piece 340 mm brake rotors', cost: '€1,250–€1,950', ifIgnored: 'Clutch slip or cracked rotors', damageCost: '€2,400+' },
                  { tier: 'orange', km: '170,000–210,000 km / 10–13 yrs', action: 'Timing chain check & bespoke Clubsport S damper rebuild', cost: '€950–€1,650', ifIgnored: 'Timing drift or degraded handling', damageCost: '€2,600–€4,200' },
                  { tier: 'red', km: '210,000–250,000+ km / 12–16 yrs', action: 'IS38 turbocharger & front hub bearing overhaul', cost: '€1,200–€2,100', ifIgnored: 'Boost loss or hub play', damageCost: '€3,000–€4,800' }
                ]
              },
              de: {
                headline: 'Limitiertes 400er Homologationsmodell — Historie & Rennstreckenspuren prüfen',
                strengths: ['Kräftige CJXG-Technik kombiniert mit direktem MQ350-6-Gang-Schaltgetriebe.', 'Alu-Vorderachsträger und eigene Nürburgring-Fahrwerksgeometrie.'],
                watchouts: ['Kupplung/ZMS und Radlager leiden bei häufigem Trackday-Einsatz.', 'Kunststoff-Thermostatgehäuse altert auch bei geringer Laufleistung.'],
                beforeYouBuy: [
                  'Limitierungsplakette, lückenlose Historie und Originallack-Schichtdicke prüfen.',
                  'Alu-Achsträger und 340-mm-Verbundscheiben auf Rennstrecken-Verschleiß checken.',
                  'Thermostatgehäuse auf altersbedingtes Schwitzen kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel trotz wenig km & VAQ-Öl alle 3 Jahre', cost: '240–320 €', ifIgnored: 'Kondenswasser im Öl & VAQ-Pumpe', damageCost: '1.300 €+' },
                  { tier: 'yellow', km: '45.000–85.000 km / 3–6 J.', action: 'Zündkerzen, Bremsflüssigkeit & Sportreifen', cost: '320–650 €', ifIgnored: 'Fading oder Zündaussetzer', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '85.000–130.000 km / 5–8 J.', action: 'Thermostatgehäuse / Wasserpumpe & Kühlmittel', cost: '650–980 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '2.200–3.800 €' },
                  { tier: 'orange', km: '130.000–170.000 km / 8–11 J.', action: 'MQ350-Kupplung/ZMS & 340-mm-Verbundbremsscheiben', cost: '1.250–1.950 €', ifIgnored: 'Kupplungsrutschen oder Risse', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '170.000–210.000 km / 10–13 J.', action: 'Steuerkette prüfen & Dämpfer-Revision', cost: '950–1.650 €', ifIgnored: 'Steuerzeiten-Drift oder Fahrwerksverlust', damageCost: '2.600–4.200 €' },
                  { tier: 'red', km: '210.000–250.000+ km / 12–16 J.', action: 'IS38-Turbolader & Radlager überholen', cost: '1.200–2.100 €', ifIgnored: 'Ladedruckverlust oder Lagerspiel', damageCost: '3.000–4.800 €' }
                ]
              },
              ru: {
                headline: 'Коллекционная серия 400 шт. — Проверьте подлинность и следы трека',
                strengths: ['Усиленный мотор CJXG в паре с выносливой 6-МКПП MQ350.', 'Алюминиевый подрамник и уникальная геометрия подвески под Нюрбургринг.'],
                watchouts: ['При частых выездах на трек изнашиваются сцепление/маховик и ступицы.', 'Пластиковый термостат стареет даже при малых пробегах.'],
                beforeYouBuy: [
                  'Проверьте номерную табличку, подлинность документов и толщиномер по кузову.',
                  'Осмотрите алюминиевый подрамник и составные диски 340 мм на следы трек-дней.',
                  'Проверьте корпус термостата на возрастные подтёки антифриза.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла даже при малом пробеге и масло VAQ', cost: '€240–€320', ifIgnored: 'Конденсат в масле и коррозия VAQ', damageCost: '€1 300+' },
                  { tier: 'yellow', km: '45–85 тыс. км / 3–6 лет', action: 'Свечи, тормозная жидкость и полуслики', cost: '€320–€650', ifIgnored: 'Кипение жидкости или пропуски', damageCost: '€1 200+' },
                  { tier: 'orange', km: '85–130 тыс. км / 5–8 лет', action: 'Замена корпуса термостата / помпы и антифриза', cost: '€650–€980', ifIgnored: 'Утечка антифриза и перегрев', damageCost: '€2 200–€3 800' },
                  { tier: 'orange', km: '130–170 тыс. км / 8–11 лет', action: 'Сцепление MQ350 / маховик и составные роторы 340 мм', cost: '€1 250–€1 950', ifIgnored: 'Пробуксовка или трещины дисков', damageCost: '€2 400+' },
                  { tier: 'orange', km: '170–210 тыс. км / 10–13 лет', action: 'Проверка цепи ГРМ и ребилд амортизаторов', cost: '€950–€1 650', ifIgnored: 'Сбой фаз или потеря точности', damageCost: '€2 600–€4 200' },
                  { tier: 'red', km: '210–250+ тыс. км / 12–16 лет', action: 'Ревизия турбины IS38 и ступичных подшипников', cost: '€1 200–€2 100', ifIgnored: 'Потеря буста или люфт ступиц', damageCost: '€3 000–€4 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.5, badges: { en: ['MQ350 6-MT Only', 'VAQ Electro-Mech LSD'], de: ['Nur MQ350 6-Gang', 'VAQ-Differenzialsperre'], ru: ['Только 6-МКПП MQ350', 'Блокировка VAQ'] } },
          buildQualityRust: { score: 8.3, badges: { en: ['Alu Front Subframe', 'Galvanized MQB Body'], de: ['Alu-Vorderachsträger', 'Verzinkte MQB-Karosserie'], ru: ['Алюм. подрамник', 'Оцинкованный кузов'] } },
          electronicsReliability: { score: 8.0, badges: { en: ['Minimalist Track Spec', 'Physical Controls'], de: ['Puristische Ausstattung', 'Echte Bedientasten'], ru: ['Минимализм для трека', 'Физ. кнопки'] } },
          rideNoiseComfort: { score: 6.1, badges: { en: ['Stiff Track Setup', 'Louder Exhaust & Tyres'], de: ['Hartes Sportfahrwerk', 'Lauter im Innenraum'], ru: ['Жёсткая подвеска', 'Громкий выхлоп и шины'] } },
          interiorQualityFeatures: { score: 8.1, badges: { en: ['Recaro Bucket Seats', 'Rear-Seat Delete'], de: ['Recaro-Schalensitze', 'Ohne Rückbank'], ru: ['Ковши Recaro', 'Без заднего дивана'] } },
          visibilityManeuverability: { score: 7.9, badges: { en: ['10.9m Turning Circle', '3-Door Long Doors'], de: ['10,9m Wendekreis', 'Lange 3-Türer-Türen'], ru: ['Разворот 10,9 м', 'Длинные двери 3D'] } },
          safetyProtection: { score: 8.4, badges: { en: ['5★ Euro NCAP Base', 'Roll-Net & Buckets'], de: ['5★ Euro NCAP Basis', 'Schalensitze & Netz'], ru: ['База 5★ Euro NCAP', 'Ковши и сетка'] } },
          passengerSpaceErgonomics: { score: 4.5, badges: { en: ['Strict 2-Seater Only', 'Zero ISOFIX / Rear Seats'], de: ['Reiner 2-Sitzer', 'Keine Rückbank/ISOFIX'], ru: ['Строго 2 места', 'Нет заднего ряда'] } },
          interiorBootSpace: { score: 7.4, badges: { en: ['550 L 2-Seat Cargo Bay', 'No Rear Folding Bench'], de: ['550 L Gepäckraum', 'Ohne Rückbank'], ru: ['Отсек 550 л (2 места)', 'Без задней спинки'] } },
          payloadTowing: { score: 2.0, badges: { en: ['320 kg Payload · 0 kg Roof', '0 kg Towing Limit'], de: ['320 kg Zuladung · 0 kg Dach', '0 kg Anhängelast'], ru: ['Нагрузка 320 кг · 0 кг крыша', 'Прицеп 0 кг'] } },
          accelerationOvertaking: { score: 9.6, badges: { en: ['0–100 km/h: 5.8 s', '265 km/h Uncapped'], de: ['0–100 km/h: 5,8 s', '265 km/h offen'], ru: ['0–100 км/ч: 5,8 с', '265 км/ч без лимита'] } },
          midRangeTorquePassing: { score: 8.9, badges: { en: ['380 Nm @ 1,850', '−30 kg Lightweight'], de: ['380 Nm @ 1.850', '−30 kg Leichtbau'], ru: ['380 Н·м @ 1 850', 'Облегчение −30 кг'] } },
          handlingAgility: { score: 9.5, badges: { en: ['Nürburgring FWD Record', 'Bespoke Camber & VAQ'], de: ['Nürburgring-Rekordler', 'Spezial-Sturz & VAQ'], ru: ['Рекорд Нюрбургринга', 'Развал и VAQ'] } },
          brakingPerformance: { score: 9.3, badges: { en: ['Two-Piece 340 mm Discs', '~32.8 m 100–0 km/h'], de: ['340-mm-Verbundscheiben', '~32,8 m Bremsweg'], ru: ['Составные диски 340 мм', 'Тормозной путь ~32,8 м'] } },
          efficiencyFuel: { score: 5.1, badges: { en: ['8.0–9.0 L/100km', '~585 km Range'], de: ['8,0–9,0 L/100km', '~585 km Reichweite'], ru: ['8,0–9,0 л/100 км', 'Запас хода ~585 км'] } },
          taxInsuranceNorm: { score: 5.5, badges: { en: ['Euro 6 Petrol', 'Collector / High Insurance'], de: ['Euro 6 Benziner', 'Sammler-Versicherung'], ru: ['Euro 6 Бензин', 'Дорогая страховка'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['Bespoke Track Parts', 'Semi-Slick Tyre Cost'], de: ['Spezielle Sport-Teile', 'Semislick-Reifenkosten'], ru: ['Спецдетали трек-версии', 'Цена полусликов'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 3 yrs / 50,000 km', de: 'Alle 3 J. / 50.000 km', ru: 'Раз в 3 года / 50 тыс. км' }, action: { en: 'VAQ diff fluid service & annual 5W-40 oil regardless of km', de: 'VAQ-Sperrenöl & jährlicher 5W-40-Ölwechsel unabhängig von km', ru: 'Масло VAQ и ежегодная замена 5W-40 даже при малом пробеге' }, cost: '€240–€320' },
                { when: { en: 'Every 2 yrs / 30,000 km', de: 'Alle 2 J. / 30.000 km', ru: 'Раз в 2 года / 30 тыс. км' }, action: { en: 'High-temp DOT 4 brake fluid flush & alignment check', de: 'Hochtemperatur-Bremsflüssigkeit & Achsvermessung', ru: 'Высокотемпературная тормозная жидкость и сход-развал' }, cost: '€160–€240' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Thermostat & water-pump housing replacement', de: 'Thermostatgehäuse & Wasserpumpe erneuern', ru: 'Замена корпуса термостата и помпы' }, cost: '€650–€980', risk: { en: 'Coolant leak & cylinder head overheat', de: 'Kühlmittelverlust & Überhitzung', ru: 'Утечка антифриза и перегрев' }, damage: '€2,200–€3,800' },
                { when: { en: '60,000–120,000 km', de: '60.000–120.000 km', ru: '60–120 тыс. км' }, action: { en: 'Two-piece 340 mm rotors & MQ350 clutch wear on tracked cars', de: '340-mm-Verbundscheiben & MQ350-Kupplung bei Rennstrecken-Nutzung', ru: 'Составные диски 340 мм и сцепление при езде по треку' }, cost: '€1,150–€1,850', risk: { en: 'Brake fade or slipping clutch', de: 'Bremsfading oder Kupplungsrutschen', ru: 'Перегрев тормозов или пробуксовка' }, damage: '€2,200–€3,200' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Appreciating Collector Icon', '400-Unit Rarity'], de: ['Wertsteigerndes Sammlerstück', 'Nur 400 Exemplare'], ru: ['Растущая в цене редкость', 'Тираж 400 шт.'] } }
        }
      },
      {
        id: 'r-300-310',
        defaultGearboxId: 'dq381-7dsg',
        gearboxes: [
          {
            id: 'mq350-6mt',
            estUsedPrice: '€23,900',
            specOverrides: { sprint0100: '5.1 s', topSpeed: '250 km/h', realWorldFuel: '8.4–9.4 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.3, badges: { en: ['MQ350 6-MT + 4Motion', 'Haldex Gen5 AWD'], de: ['MQ350 6-Gang + 4Motion', 'Haldex-Allrad Gen5'], ru: ['6-МКПП + 4Motion', 'Полный привод Haldex'] } },
              accelerationOvertaking: { score: 9.4, badges: { en: ['0–100: 5.1 s', 'Manual AWD Launch'], de: ['0–100: 5,1 s', 'Allrad-Handschalter'], ru: ['0–100: 5,1 с', 'Механика 4Motion'] } },
              efficiencyFuel: { score: 4.7, badges: { en: ['8.4–9.4 L/100km', '~610 km Range'], de: ['8,4–9,4 L/100km', '~610 km Reichweite'], ru: ['8,4–9,4 л/100 км', 'Запас хода ~610 км'] } }
            }
          },
          {
            id: 'dq250-6dsg',
            estUsedPrice: '€24,500',
            specOverrides: { sprint0100: '4.9 s', topSpeed: '250 km/h', realWorldFuel: '8.5–9.5 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.4, badges: { en: ['Wet 6-DSG + Haldex', '60k km Oil Service'], de: ['Nass-6-DSG + Haldex', '60 Tkm Ölservice'], ru: ['Мокрая 6-DSG + Haldex', 'ТО 60 тыс.'] } },
              accelerationOvertaking: { score: 9.5, badges: { en: ['0–100: 4.9 s', '6-DSG Launch Control'], de: ['0–100: 4,9 s', '6-DSG Launch Control'], ru: ['0–100: 4,9 с', 'Launch Control 6-DSG'] } },
              efficiencyFuel: { score: 4.6, badges: { en: ['8.5–9.5 L/100km', '~600 km Range'], de: ['8,5–9,5 L/100km', '~600 km Reichweite'], ru: ['8,5–9,5 л/100 км', 'Запас хода ~600 км'] } }
            }
          },
          { id: 'dq381-7dsg', isDefault: true }
        ],
        buyerFitGroup: 'r-awd',
        dossierGroup: 'r-awd',
        isDefault: false,
        fuelType: 'petrol',
        hp: 310,
        drivetrain: 'AWD',
        shortTitle: 'GOLF VII R (300/310)',
        fullName: '2013-2020 Volkswagen Golf VII R 4Motion (5G)',
        engineBadge: 'Golf R 4Motion • 300/310 HP',
        engineSubLabel: {
          en: 'Golf R 2.0 TSI CJXC / DJHA / DNUE (11/2013–02/2020) • AWD',
          de: 'Golf R 2.0 TSI CJXC / DJHA / DNUE (11/2013–02/2020) • AWD',
          ru: 'Golf R 2.0 TSI CJXC / DJHA / DNUE (11/2013–02/2020) • AWD'
        },
        rarityLabel: { en: 'ALL-WEATHER FLAGSHIP', de: 'ALLWETTER-FLAGGSCHIFF', ru: 'ВСЕПОГОДНЫЙ ФЛАГМАН' },
        originalMsrp: { en: '€41,175 New', de: '41.175 € Neu', ru: '€41 175 новый' },
        estUsedPrice: '€26,400',
        perkLabel: { en: 'Haldex 4Motion AWD · 4.6 s 0–100 · Quad Exhausts', de: 'Haldex-Allrad · 4,6 s auf 100 · 4-Rohr-Optik', ru: 'Полный привод 4Motion · 4,6 с до 100 · 4 патрубка' },
        remarkablePositives: {
          en: ['Reinforced EA888 Gen3 IS38 block & wet 6/7-DSG', 'Blistering 4.6 s 0–100 & all-weather 4Motion grip', 'Discreet 5-door family cabin with 2× ISOFIX', 'Refined daily cruiser with adaptive DCC option', 'Strong sleeper resale & huge OEM parts support'],
          de: ['Robuster EA888 Gen3 IS38 & nasse 6/7-DSG', 'Brutale 4,6 s auf 100 & Allrad-Traktion bei jedem Wetter', 'Dezenter 5-Türer mit familientauglichem Fond & 2× ISOFIX', 'Komfortabler Alltagssportler mit optionalem DCC', 'Hoher Werterhalt & riesiges Ersatzteil-Angebot'],
          ru: ['Усиленный EA888 Gen3 IS38 и мокрые 6/7-DSG', 'Ураганные 4,6 с до 100 и всепогодный 4Motion', 'Сдержанный 5-дверный кузов с 2× ISOFIX', 'Комфортный крейсер на каждый день с опцией DCC', 'Высокая ликвидность и море запчастей']
        },
        notableNegatives: {
          en: ['Haldex Gen5 pump gauze clogs without 3-yr fluid', 'Manual clutch slips under tunes; many cars chipped', 'Boot shrinks to 343 L (Haldex) & 0 kg towing', 'Quad-exhaust drone & firm 19-inch Cadiz/Pretoria ride', '8.2–9.5 L/100km burn, high tax & AWD servicing'],
          de: ['Haldex-Gen5-Sieb verstopft ohne 3-Jahres-Ölservice', 'Schaltgetriebe-Kupplung rutscht bei Tuning; oft gechippt', 'Kofferraum auf 343 L verkleinert & 0 kg Anhängelast', 'Vierrohr-Dröhnen & straffe 19-Zoll-Abrollhärte', '8,2–9,5 L/100km, hohe Steuer & Allrad-Wartung'],
          ru: ['Сетка насоса Haldex Gen5 забивается без ТО раз в 3 года', 'Сцепление МКПП не держит чип; много доработанных авто', 'Багажник 343 л (Haldex) и запрет на прицеп (0 кг)', 'Гул 4-трубного выхлопа и жёсткий ход на 19" дисках', 'Расход 8,2–9,5 л/100 км, высокий налог и ТО 4Motion']
        },
        specOverrides: {
          engineName: { en: 'Golf R 2.0 TSI 4Motion (300/310 HP)', de: 'Golf R 2.0 TSI 4Motion (300/310 PS)', ru: 'Golf R 2.0 TSI 4Motion (300/310 л.с.)' },
          forcedInduction: '@turbo', injection: '@dualInj', timingDrive: '@chain',
          gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet', driveline: '@awdHaldex',
          tractionDiff: { en: 'AWD · Haldex Gen5 + XDS+', de: 'Allrad · Haldex Gen5 + XDS+', ru: 'Полный привод · Haldex Gen5 + XDS+' },
          bootVolume: '343 L / 1,233 L', towingBraked: '0 kg',
          sprint0100: '4.6 s', topSpeed: '250 km/h', peakTorque: '400 Nm @ 2,000 rpm',
          passingPunch: { en: 'Explosive 400 Nm AWD Surge', de: 'Explosiver 400-Nm-Allrad-Schub', ru: 'Взрывная тяга 400 Н·м AWD' },
          realWorldFuel: '8.2–9.2 L/100km', tankRange: '55 L (~630 km)', euroNorm: 'Euro 6d-TEMP', taxInsurance: '@tierHigh', serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['EA888 Gen3 IS38 (300/310)', 'Watch Thermostat & Haldex'], de: ['EA888 Gen3 IS38 (300/310)', 'Thermostat & Haldex prüfen'], ru: ['EA888 Gen3 IS38 (300/310)', 'Термостат и Haldex'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TSI EA888 Gen3 IS38 (300/310 HP)', de: '2.0 TSI EA888 Gen3 IS38 (300/310 PS)', ru: '2.0 TSI EA888 Gen3 IS38 (300/310 л.с.)' } },
                  { k: 'engineCode', v: 'CJXC (300) / DJHA (310) / DNUE (300 OPF)' },
                  { k: 'output', v: { en: '221–228 kW (300–310 HP)', de: '221–228 kW (300–310 PS)', ru: '221–228 кВт (300–310 л.с.)' } }
                ],
                note: { en: 'Reinforced pistons, uprated cylinder head, and IS38 turbo; 2017+ DJHA/DNUE add DQ381 7-DSG and 400 Nm.', de: 'Verstärkte Kolben, Zylinderkopf & IS38-Lader; Facelift DJHA/DNUE mit 7-DSG DQ381 und 400 Nm.', ru: 'Усиленная поршневая, ГБЦ и турбина IS38; рестайлинг DJHA/DNUE получил 7-DSG DQ381 и 400 Н·м.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@dualInj'
            },
            dossier: {
              en: {
                headline: 'Supercar Launch Pace With Solid EA888 Gen3 Core — Maintain Haldex & Cooling',
                strengths: ['Reinforced R internals handle 300–310 HP easily in stock form.', 'Dual injection reduces intake carbon buildup vs. older direct-only engines.'],
                watchouts: ['Haldex Gen5 pump gauze clogs if fluid is not changed every 3 years / 50k km (leaving FWD only).', 'Plastic water-pump/thermostat housing weeps around 80–130k km.'],
                beforeYouBuy: [
                  'Test wet/gravel launch acceleration to verify Haldex rear-axle engagement works immediately without slip.',
                  'Inspect under intake manifold for pink coolant crust and verify stock ECU software.',
                  'Check stamped 60k DSG fluid and 3-year Haldex + bevel-box oil history.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10,000 km oil service & Haldex Gen5 fluid + pump screen clean every 3 yrs', cost: '€260–€360', ifIgnored: 'Haldex pump burns out; car becomes FWD-only', damageCost: '€950–€1,500' },
                  { tier: 'yellow', km: '45,000–85,000 km / 3–6 yrs', action: 'Spark plugs, DSG fluid & front/rear bevel-box / diff oil', cost: '€450–€650', ifIgnored: 'Driveline whine or sluggish DSG shifts', damageCost: '€1,800+' },
                  { tier: 'orange', km: '85,000–130,000 km / 5–8 yrs', action: 'Water-pump / thermostat housing & coolant flush', cost: '€650–€980', ifIgnored: 'Coolant leak & cylinder head overheat', damageCost: '€2,200–€3,800' },
                  { tier: 'orange', km: '130,000–170,000 km / 8–11 yrs', action: '340 mm discs/pads, PCV separator & wishbone bushes', cost: '€820–€1,350', ifIgnored: 'Brake judder or oil burn', damageCost: '€1,600+' },
                  { tier: 'orange', km: '170,000–210,000 km / 10–13 yrs', action: 'Timing chain check & damper/mount refresh', cost: '€850–€1,550', ifIgnored: 'Timing drift or imprecise chassis', damageCost: '€2,400–€4,200' },
                  { tier: 'red', km: '210,000–250,000+ km / 12–16 yrs', action: 'IS38 turbocharger & propshaft guibo / Haldex clutch inspection', cost: '€1,150–€2,050', ifIgnored: 'Boost loss or driveline vibration', damageCost: '€2,800–€4,600' }
                ]
              },
              de: {
                headline: 'Supersport-Antritt mit robustem EA888 Gen3 — Haldex & Kühlung pflegen',
                strengths: ['Verstärkte R-Innereien verkraften 300–310 PS im Serienzustand mühelos.', 'Dual-Einspritzung bremst Verkokungen am Einlass deutlich.'],
                watchouts: ['Haldex-Gen5-Pumpensieb verstopft ohne Ölwechsel alle 3 Jahre / 50 Tkm (Ausfall Allrad).', 'Kunststoff-Thermostatgehäuse leckt häufig zwischen 80 und 130 Tkm.'],
                beforeYouBuy: [
                  'Kraftvollen Start auf nassem Grund testen, ob die Haldex-Hinterachse sofort zupackt.',
                  'Unter dem Ansaugkrümmer nach Kühlmittelspuren suchen und Serien-Software prüfen.',
                  '60-Tkm-DSG-Service sowie 3-Jahres-Haldex- und Winkelgetriebe-Ölwechsel belegen lassen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel alle 10 Tkm & Haldex-Öl inkl. Siebreinigung alle 3 J.', cost: '260–360 €', ifIgnored: 'Haldex-Pumpe brennt durch (nur noch FWD)', damageCost: '950–1.500 €' },
                  { tier: 'yellow', km: '45.000–85.000 km / 3–6 J.', action: 'Zündkerzen, DSG-Service & Winkelgetriebe-/Hinterachsöl', cost: '450–650 €', ifIgnored: 'Heulende Achsen oder ruppiges DSG', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '85.000–130.000 km / 5–8 J.', action: 'Thermostatgehäuse / Wasserpumpe & Kühlmittel', cost: '650–980 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '2.200–3.800 €' },
                  { tier: 'orange', km: '130.000–170.000 km / 8–11 J.', action: '340-mm-Bremse, KGE-Abscheider & Querlenkerbuchsen', cost: '820–1.350 €', ifIgnored: 'Bremsrubbeln oder Ölverbrauch', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '170.000–210.000 km / 10–13 J.', action: 'Steuerkette prüfen & Dämpfer/Motorlager', cost: '850–1.550 €', ifIgnored: 'Steuerzeiten-Drift oder Poltern', damageCost: '2.400–4.200 €' },
                  { tier: 'red', km: '210.000–250.000+ km / 12–16 J.', action: 'IS38-Turbolader & Kardan-Hardyscheibe prüfen', cost: '1.150–2.050 €', ifIgnored: 'Ladedruckverlust oder Vibrationen', damageCost: '2.800–4.600 €' }
                ]
              },
              ru: {
                headline: 'Разгон суперкара на базе EA888 Gen3 — Следите за Haldex и охлаждением',
                strengths: ['Усиленная поршневая Golf R уверенно держит 300–310 л.с. в стоке.', 'Двойной впрыск заметно снижает нагар на клапанах.'],
                watchouts: ['Сетка насоса Haldex Gen5 забивается без ТО каждые 3 года / 50 тыс. км (отключается задняя ось).', 'Пластиковый термостат с помпой подтекает к 80–130 тыс. км.'],
                beforeYouBuy: [
                  'Проверьте резкий старт на скользком покрытии — задняя ось должна подключаться мгновенно.',
                  'Осмотрите зону под впуском на подтёки антифриза и убедитесь в отсутствии чип-тюнинга.',
                  'Сверьте чеки на сервис DSG (60 тыс. км), масла Haldex и углового редуктора.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло раз в 10 тыс. км + масло Haldex с чисткой сетки раз в 3 года', cost: '€260–€360', ifIgnored: 'Сгорает насос Haldex (остаётся передний привод)', damageCost: '€950–€1 500' },
                  { tier: 'yellow', km: '45–85 тыс. км / 3–6 лет', action: 'Свечи, сервис DSG и масло углового редуктора / заднего диффа', cost: '€450–€650', ifIgnored: 'Гул редукторов или рывки DSG', damageCost: '€1 800+' },
                  { tier: 'orange', km: '85–130 тыс. км / 5–8 лет', action: 'Замена корпуса термостата / помпы и антифриза', cost: '€650–€980', ifIgnored: 'Утечка антифриза и перегрев', damageCost: '€2 200–€3 800' },
                  { tier: 'orange', km: '130–170 тыс. км / 8–11 лет', action: 'Тормоза 340 мм, клапан ВКГ и сайлентблоки', cost: '€820–€1 350', ifIgnored: 'Биение тормозов или масложор', damageCost: '€1 600+' },
                  { tier: 'orange', km: '170–210 тыс. км / 10–13 лет', action: 'Проверка цепи ГРМ и обновление амортизаторов', cost: '€850–€1 550', ifIgnored: 'Сбой фаз или люфты шасси', damageCost: '€2 400–€4 200' },
                  { tier: 'red', km: '210–250+ тыс. км / 12–16 лет', action: 'Ревизия турбины IS38 и эластичной муфты кардана', cost: '€1 150–€2 050', ifIgnored: 'Потеря буста или вибрации', damageCost: '€2 800–€4 600' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.5, badges: { en: ['Wet 7-DSG (DQ381)', 'Haldex Gen5 4Motion'], de: ['Nasses 7-DSG (DQ381)', 'Haldex Gen5 Allrad'], ru: ['Мокрая 7-DSG (DQ381)', 'Полный привод Haldex'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized MQB Body', 'Multi-Link AWD Rear'], de: ['Verzinkte MQB-Karosserie', 'Allrad-Mehrlenkerachse'], ru: ['Оцинкованный кузов MQB', 'Многорычажка AWD'] } },
          electronicsReliability: { score: 7.9, badges: { en: ['Mature MQB Electronics', 'Virtual Cockpit (7.5)'], de: ['Ausgereifte MQB-Elektrik', 'Digital Cockpit (7.5)'], ru: ['Зрелая электрика MQB', 'Цифровая приборка (7.5)'] } },
          rideNoiseComfort: { score: 7.6, badges: { en: ['Composed −20mm Ride', 'DCC Adaptive Optional'], de: ['Ausgewogenes −20mm-Fahrwerk', 'DCC adaptiv opt.'], ru: ['Собранный ход −20 мм', 'Опц. адаптивная DCC'] } },
          interiorQualityFeatures: { score: 8.7, badges: { en: ['R Sports Cabin', 'Nappa / Alcantara Trim'], de: ['Sportliches R-Cockpit', 'Nappa / Alcantara'], ru: ['Спортивный салон R', 'Кожа Nappa / Алькантара'] } },
          visibilityManeuverability: { score: 7.9, badges: { en: ['10.9m Turning Circle', 'Front & Rear PDC Std.'], de: ['10,9m Wendekreis', 'PDC vorn/hinten Serie'], ru: ['Разворот 10,9 м', 'Парктроники в базе'] } },
          safetyProtection: { score: 8.7, badges: { en: ['5★ Euro NCAP (94%)', 'AWD Wet Stability'], de: ['5★ Euro NCAP (94%)', 'Allrad-Stabilität'], ru: ['5★ Euro NCAP (94%)', 'Стабильность AWD'] } },
          passengerSpaceErgonomics: { score: 7.9, badges: { en: ['Full 5-Seat Practicality', '2× Exposed ISOFIX'], de: ['Voller 5-Sitzer', '2× ISOFIX hinten'], ru: ['Полноценный 5-местный салон', '2× ISOFIX сзади'] } },
          interiorBootSpace: { score: 6.2, badges: { en: ['343 L / 1,233 L Boot', 'Raised Haldex Floor'], de: ['343 L / 1.233 L Kofferraum', 'Höherer Allrad-Boden'], ru: ['Багажник 343 / 1 233 л', 'Пол выше из-за AWD'] } },
          payloadTowing: { score: 3.6, badges: { en: ['465 kg Payload · 75 kg Roof', '0 kg Towing Limit'], de: ['465 kg Zuladung · 75 kg Dach', '0 kg Anhängelast'], ru: ['Нагрузка 465 кг · Крыша 75 кг', 'Прицеп 0 кг'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['0–100 km/h: 4.6 s', 'AWD Launch Control'], de: ['0–100 km/h: 4,6 s', 'Allrad-Launch-Control'], ru: ['0–100 км/ч: 4,6 с', 'Старт с 4Motion'] } },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm @ 2,000', 'Explosive AWD Passing'], de: ['400 Nm @ 2.000', 'Brachialer Allrad-Schub'], ru: ['400 Н·м @ 2 000', 'Взрывная тяга AWD'] } },
          handlingAgility: { score: 9.2, badges: { en: ['All-Weather AWD Grip', 'Neutral Progressive Rack'], de: ['Allwetter-Allrad-Traktion', 'Direkte Progressivlenkung'], ru: ['Всесезонный зацеп AWD', 'Точный прогрессивный руль'] } },
          brakingPerformance: { score: 9.3, badges: { en: ['340 mm Front / 310 mm Rear', '~33.6 m 100–0 km/h'], de: ['340 mm vorn / 310 mm hinten', '~33,6 m Bremsweg'], ru: ['Диски 340 мм / 310 мм', 'Тормозной путь ~33,6 м'] } },
          efficiencyFuel: { score: 4.9, badges: { en: ['8.2–9.2 L/100km', '~630 km Range'], de: ['8,2–9,2 L/100km', '~630 km Reichweite'], ru: ['8,2–9,2 л/100 км', 'Запас хода ~630 км'] } },
          taxInsuranceNorm: { score: 5.4, badges: { en: ['Euro 6d-TEMP AWD', 'High Insurance Group'], de: ['Euro 6d-TEMP Allrad', 'Hohe Versicherung'], ru: ['Euro 6d-TEMP AWD', 'Дорогая страховка'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['Haldex + Bevel-Box Care', '7-DSG & 340 mm Wear'], de: ['Haldex + Winkelgetriebe', '7-DSG & 340-mm-Bremse'], ru: ['ТО Haldex и редуктора', '7-DSG и тормоза 340 мм'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 3 yrs / 50,000 km', de: 'Alle 3 J. / 50.000 km', ru: 'Раз в 3 года / 50 тыс. км' }, action: { en: 'Haldex Gen5 AWD fluid + pump strainer clean & bevel-box/rear diff oil', de: 'Haldex-Gen5-Öl + Siebreinigung sowie Winkel-/Hinterachsgetriebeöl', ru: 'Масло Haldex Gen5 с чисткой сетки и масло редукторов' }, cost: '€240–€360' },
                { when: { en: 'Every 10,000 km / 45,000 km', de: 'Alle 10.000 / 45.000 km', ru: 'Каждые 10 / 45 тыс. км' }, action: { en: 'High-load 5W-40 synthetic oil (10k) & iridium spark plugs (45k)', de: '5W-40-Synthetiköl (10 Tkm) & Iridium-Zündkerzen (45 Tkm)', ru: 'Синтетика 5W-40 (10 тыс.) и иридиевые свечи (45 тыс.)' }, cost: '€220–€320' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Plastic thermostat & water-pump housing replacement', de: 'Kunststoff-Thermostatgehäuse & Wasserpumpe erneuern', ru: 'Замена пластикового корпуса термостата с помпой' }, cost: '€650–€980', risk: { en: 'Coolant leak & overheating', de: 'Kühlmittelverlust & Überhitzung', ru: 'Утечка антифриза и перегрев' }, damage: '€2,200–€3,800' },
                { when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' }, action: { en: 'Haldex AWD pump burn-out if strainer is clogged', de: 'Ausfall der Haldex-Ladepumpe bei verstopftem Sieb', ru: 'Выход из строя насоса Haldex при забитой сетке' }, cost: '€480–€850', risk: { en: 'Loss of all-wheel drive (FWD-only)', de: 'Allrad-Ausfall (nur noch Frontantrieb)', ru: 'Потеря полного привода (только передний)' }, damage: '€1,400–€2,400' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['Strong Golf R Demand', 'Benchmark AWD Resale'], de: ['Hohe Golf-R-Nachfrage', 'Top-Allrad-Werterhalt'], ru: ['Высокий спрос на Golf R', 'Ликвидность AWD'] } }
        }
      },
      {
        id: 'r360s-360',
        defaultGearboxId: 'dq250-6dsg',
        gearboxes: [
          {
            id: 'mq350-6mt',
            estUsedPrice: '€36,500',
            specOverrides: { sprint0100: '4.9 s', topSpeed: '265 km/h', realWorldFuel: '8.7–9.7 L/100km' },
            subStatDeltas: {
              transmissionDriveline: { score: 8.1, badges: { en: ['MQ350 6-MT + Haldex', '460 Nm Manual Load'], de: ['MQ350 6-Gang + Allrad', '460 Nm Handschalter'], ru: ['6-МКПП + Haldex', '460 Н·м на механике'] } },
              accelerationOvertaking: { score: 9.6, badges: { en: ['0–100: 4.9 s', '6-MT Collector'], de: ['0–100: 4,9 s', '6-Gang Handschalter'], ru: ['0–100: 4,9 с', '6-МКПП'] } },
              efficiencyFuel: { score: 4.4, badges: { en: ['8.7–9.7 L/100km', '98 RON Required'], de: ['8,7–9,7 L/100km', '98 Oktan Pflicht'], ru: ['8,7–9,7 л/100 км', 'Строго АИ-98'] } }
            }
          },
          { id: 'dq250-6dsg', isDefault: true }
        ],
        buyerFitGroup: 'r-awd',
        dossierGroup: 'r-awd',
        isDefault: false,
        fuelType: 'petrol',
        hp: 360,
        drivetrain: 'AWD',
        shortTitle: 'GOLF VII R360S (360)',
        fullName: '2016-2017 Volkswagen Golf VII R360S 4Motion ABT (5G)',
        engineBadge: 'Golf R360S • 360 HP',
        engineSubLabel: {
          en: 'Golf R360S 2.0 TSI CJXC-ABT (09/2016–02/2017) • 220 Units · AWD',
          de: 'Golf R360S 2.0 TSI CJXC-ABT (09/2016–02/2017) • 220 Stück · AWD',
          ru: 'Golf R360S 2.0 TSI CJXC-ABT (09/2016–02/2017) • 220 шт. · AWD'
        },
        rarityLabel: { en: '220-UNIT SWISS R', de: '220ER SCHWEIZ-R', ru: 'ЛИМИТКА 220 ШТ.' },
        originalMsrp: { en: '€50,500 New', de: '50.500 € Neu', ru: '€50 500 новый' },
        estUsedPrice: '€38,900',
        perkLabel: { en: 'Official VW/ABT 360 HP / 460 Nm · 265 km/h · 220 Units', de: 'Werks-ABT 360 PS / 460 Nm · 265 km/h · 220 Stück', ru: 'Заводской ABT 360 л.с. / 460 Н·м · 265 км/ч · 220 шт.' },
        remarkablePositives: {
          en: ['Factory-warranted VW Switzerland / ABT 360 HP tune', '460 Nm AWD punch: 4.7 s 0–100 & 265 km/h uncapped', 'Full 5-seat hatchback utility (plus 55 Variants)', 'High-spec Swiss trim with standard DCC & Alcantara', 'Ultra-rare 220-unit collector status preserves value'],
          de: ['Offizielles VW-Schweiz/ABT-Modell mit 360 PS ab Werk', '460 Nm Allrad-Schub: 4,7 s & 265 km/h offen', 'Volle 5-Sitzer-Alltagstauglichkeit (auch 55 Variant)', 'Top Schweizer Ausstattung samt DCC & Alcantara', 'Extrem seltene 220er Serie mit hohem Sammlerwert'],
          ru: ['Заводская спецверсия VW Швейцария / ABT на 360 л.с.', '460 Н·м и 4Motion: 4,7 с до 100 и 265 км/ч без лимита', 'Полноценный 5-местный хэтчбек (плюс 55 универсалов)', 'Богатая комплектация с DCC и алькантарой', 'Редкий тираж 220 шт. отлично сохраняет цену']
        },
        notableNegatives: {
          en: ['460 Nm stresses IS38 turbo, clutch & Haldex pump', 'Uses older 6-DSG (DQ250) instead of later 7-DSG', 'Reduced 343 L Haldex boot & 0 kg braked towing', 'Firm 19-inch ride & audible drone under load', '8.8–9.8 L/100km (98 RON), high tax & Swiss supply'],
          de: ['460 Nm belasten IS38-Lader, Kupplung & Haldex stark', 'Nutzt noch älteres 6-DSG (DQ250) statt 7-DSG', 'Nur 343 L Allrad-Kofferraum & 0 kg Anhängelast', 'Straffe 19-Zöller & hörbares Dröhnen unter Last', '8,8–9,8 L/100km (98 Oktan), hohe Steuer & selten'],
          ru: ['460 Н·м сильно грузят турбину IS38, сцепление и Haldex', 'Стоит прежняя 6-DSG (DQ250) вместо более новой 7-DSG', 'Багажник 343 л (Haldex) и запрет на прицеп (0 кг)', 'Жёсткий ход на 19" дисках и гул под нагрузкой', 'Расход 8,8–9,8 л (АИ-98), высокий налог и редкость']
        },
        specOverrides: {
          engineName: { en: 'Golf R360S ABT 2.0 TSI (360 HP)', de: 'Golf R360S ABT 2.0 TSI (360 PS)', ru: 'Golf R360S ABT 2.0 TSI (360 л.с.)' },
          forcedInduction: '@turbo', injection: '@dualInj', timingDrive: '@chain',
          gearbox: '@dsg6Wet', clutchDmf: '@dualClutchWet', driveline: '@awdHaldex',
          tractionDiff: { en: 'AWD · Haldex Gen5 + XDS+', de: 'Allrad · Haldex Gen5 + XDS+', ru: 'Полный привод · Haldex Gen5 + XDS+' },
          bootVolume: '343 L / 1,233 L', towingBraked: '0 kg',
          sprint0100: '4.7 s', topSpeed: '265 km/h', peakTorque: '460 Nm @ 2,200 rpm',
          passingPunch: { en: 'Relentless 460 Nm ABT Thrust', de: 'Brachiale 460 Nm ABT-Gewalt', ru: 'Ураганные 460 Н·м ABT' },
          realWorldFuel: '8.8–9.8 L/100km', tankRange: '55 L (~590 km)', euroNorm: 'Euro 6 (98 RON)', taxInsurance: '@tierHigh', serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['CJXC-ABT 360 HP Tune', 'Requires 98 RON & 8k Oil'], de: ['CJXC-ABT 360 PS', '98 Oktan & 8-Tkm-Ölwechsel'], ru: ['CJXC-ABT 360 л.с.', '98-й бензин и ТО 8 тыс.'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TSI CJXC-ABT 360S (360 HP)', de: '2.0 TSI CJXC-ABT 360S (360 PS)', ru: '2.0 TSI CJXC-ABT 360S (360 л.с.)' } },
                  { k: 'engineCode', v: 'CJXC-ABT (EA888 Gen3) · 1,984 cc' },
                  { k: 'output', v: { en: '265 kW (360 HP)', de: '265 kW (360 PS)', ru: '265 кВт (360 л.с.)' } }
                ],
                note: { en: 'Factory-sanctioned ABT Power S calibration pushing the IS38 turbo to 360 HP / 460 Nm; based on the pre-facelift Mk7 6-DSG (4.7 s vs. 4.6 s on the later 7-DSG Mk7.5 R, while pulling harder past 100 km/h to 265 km/h).', de: 'Offizielle ABT-Werksleistungssteigerung auf 360 PS / 460 Nm; basiert auf dem Vor-Facelift-6-DSG (4,7 s statt 4,6 s beim späteren 7-DSG Mk7.5 R, zieht ab 100 km/h bis 265 km/h aber spürbar stärker).', ru: 'Заводская калибровка ABT на 360 л.с. / 460 Н·м на базе дорестайлингового 6-DSG (4,7 с против 4,6 с у более позднего 7-DSG Mk7.5 R, но после 100 км/ч R360S ощутимо быстрее вплоть до 265 км/ч).' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@dualInj'
            },
            dossier: {
              en: {
                headline: 'Factory-Sanctioned 360 HP ABT Special — Short Oil & Haldex Intervals Mandatory',
                strengths: ['Official VW/ABT calibration with full homologation and 265 km/h top speed.', 'Strong cast-iron EA888 Gen3 block handles 360 HP when cooled and serviced diligently.'],
                watchouts: ['460 Nm stresses the IS38 turbo bearings, manual clutch, and DQ250 clutch packs.', 'Thermostat/water-pump housing and Haldex pump still require proactive swaps.'],
                beforeYouBuy: [
                  'Verify Swiss R360S ABT certificate/plaque and authentic OEM/ABT ECU module.',
                  'Check Haldex AWD engagement, DQ250/clutch slip under full boost, and 98 RON fuelling history.',
                  'Inspect thermostat housing for coolant weeping and listen for IS38 turbo shaft play.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '8,000 km 5W-40 oil service & Haldex fluid + screen every 2–3 yrs', cost: '€280–€380', ifIgnored: 'Turbo bearing wear or Haldex pump burnout', damageCost: '€1,600+' },
                  { tier: 'yellow', km: '45,000–85,000 km / 3–6 yrs', action: 'Colder-range spark plugs, DSG fluid & bevel-box / diff oil', cost: '€480–€680', ifIgnored: 'Detonation under 460 Nm boost', damageCost: '€2,400+' },
                  { tier: 'orange', km: '85,000–130,000 km / 5–8 yrs', action: 'Water-pump / thermostat housing & charge-pipe seal check', cost: '€680–€1,020', ifIgnored: 'Coolant loss & cylinder head overheat', damageCost: '€2,500–€4,200' },
                  { tier: 'orange', km: '130,000–170,000 km / 8–11 yrs', action: 'Uprated clutch / DQ250 clutch pack & 340 mm brake overhaul', cost: '€1,350–€2,150', ifIgnored: 'Clutch slip under 460 Nm torque', damageCost: '€2,600+' },
                  { tier: 'orange', km: '170,000–210,000 km / 10–13 yrs', action: 'Timing chain stretch check & damper/mount refresh', cost: '€850–€1,550', ifIgnored: 'Timing drift or tired chassis', damageCost: '€2,600–€4,400' },
                  { tier: 'red', km: '210,000–250,000+ km / 12–16 yrs', action: 'IS38 turbocharger rebuild & propshaft / Haldex overhaul', cost: '€1,450–€2,450', ifIgnored: 'Turbo failure or AWD loss', damageCost: '€3,400–€5,200' }
                ]
              },
              de: {
                headline: 'Offizielles 360-PS-ABT-Sondermodell — Kurze Öl- & Haldex-Intervalle Pflicht',
                strengths: ['Offizielle VW/ABT-Abstimmung mit Homologation und 265 km/h Vmax.', 'Robuster EA888-Gen3-Block verkraftet 360 PS bei konsequenter Pflege.'],
                watchouts: ['460 Nm fordern IS38-Lader, Kupplung und DQ250-Lamellenpaket spürbar stärker.', 'Thermostatgehäuse und Haldex-Pumpe vorbeugend warten.'],
                beforeYouBuy: [
                  'Schweizer R360S-Zertifikat, Plakette und originalen ABT-Steuergerätestand prüfen.',
                  'Allrad-Kraftschluss, Kupplung/DQ250 unter Volllast und 98-Oktan-Nutzung checken.',
                  'Thermostatgehäuse auf Kühlmittel-Spuren und IS38-Lader auf Geräusche prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel alle 8 Tkm (5W-40) & Haldex-Service alle 2–3 Jahre', cost: '280–380 €', ifIgnored: 'Laderschaden oder Haldex-Ausfall', damageCost: '1.600 €+' },
                  { tier: 'yellow', km: '45.000–85.000 km / 3–6 J.', action: 'Zündkerzen, DSG-Service & Winkelgetriebe-/Hinterachsöl', cost: '480–680 €', ifIgnored: 'Klopfen unter 460 Nm Ladedruck', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '85.000–130.000 km / 5–8 J.', action: 'Thermostatgehäuse / Wasserpumpe & Ladeluft-Dichtungen', cost: '680–1.020 €', ifIgnored: 'Kühlmittelverlust & Überhitzung', damageCost: '2.500–4.200 €' },
                  { tier: 'orange', km: '130.000–170.000 km / 8–11 J.', action: 'Kupplung / DQ250-Kupplungspaket & 340-mm-Bremse', cost: '1.350–2.150 €', ifIgnored: 'Kupplungsrutschen bei 460 Nm', damageCost: '2.600 €+' },
                  { tier: 'orange', km: '170.000–210.000 km / 10–13 J.', action: 'Steuerkette prüfen & Dämpfer/Lager erneuern', cost: '850–1.550 €', ifIgnored: 'Steuerzeiten-Drift oder Poltern', damageCost: '2.600–4.400 €' },
                  { tier: 'red', km: '210.000–250.000+ km / 12–16 J.', action: 'IS38-Turbolader-Revision & Kardan/Haldex überholen', cost: '1.450–2.450 €', ifIgnored: 'Turboschaden oder Allradverlust', damageCost: '3.400–5.200 €' }
                ]
              },
              ru: {
                headline: 'Заводская спецверсия ABT 360 л.с. — Строгий 98-й бензин и частая замена масел',
                strengths: ['Официальная омологация VW/ABT с максималкой 265 км/ч.', 'Чугунный блок EA888 Gen3 держит 360 л.с. при должном охлаждении и ТО.'],
                watchouts: ['460 Н·м нагружают турбину IS38, сцепление и пакеты DQ250.', 'Корпус термостата и насос Haldex требуют профилактической замены.'],
                beforeYouBuy: [
                  'Проверьте швейцарский сертификат R360S, табличку и подлинность блока ABT.',
                  'Проверьте работу полного привода и отсутствие пробуксовки сцепления под полным бустом.',
                  'Осмотрите термостат на течь антифриза и послушайте турбину IS38.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло 5W-40 раз в 8 тыс. км и Haldex с сеткой раз в 2–3 года', cost: '€280–€380', ifIgnored: 'Износ турбины или отказ Haldex', damageCost: '€1 600+' },
                  { tier: 'yellow', km: '45–85 тыс. км / 3–6 лет', action: 'Свечи, сервис DSG и масло углового редуктора / диффа', cost: '€480–€680', ifIgnored: 'Детонация под бустом 460 Н·м', damageCost: '€2 400+' },
                  { tier: 'orange', km: '85–130 тыс. км / 5–8 лет', action: 'Замена корпуса термостата / помпы и уплотнений впуска', cost: '€680–€1 020', ifIgnored: 'Утечка антифриза и перегрев', damageCost: '€2 500–€4 200' },
                  { tier: 'orange', km: '130–170 тыс. км / 8–11 лет', action: 'Усиленное сцепление / фрикционы DQ250 и тормоза 340 мм', cost: '€1 350–€2 150', ifIgnored: 'Пробуксовка под 460 Н·м', damageCost: '€2 600+' },
                  { tier: 'orange', km: '170–210 тыс. км / 10–13 лет', action: 'Проверка цепи ГРМ и обновление амортизаторов', cost: '€850–€1 550', ifIgnored: 'Сбой фаз или люфты ходовой', damageCost: '€2 600–€4 400' },
                  { tier: 'red', km: '210–250+ тыс. км / 12–16 лет', action: 'Ребилд турбины IS38 и кардана / Haldex', cost: '€1 450–€2 450', ifIgnored: 'Отказ турбины или полного привода', damageCost: '€3 400–€5 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['Wet 6-DSG / 6-MT', 'Haldex Gen5 4Motion'], de: ['Nass-6-DSG / 6-Gang', 'Haldex Gen5 Allrad'], ru: ['Мокрая 6-DSG / 6-МКПП', 'Полный привод Haldex'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['Galvanized MQB Body', 'Multi-Link AWD Rear'], de: ['Verzinkte MQB-Karosserie', 'Allrad-Mehrlenkerachse'], ru: ['Оцинкованный кузов MQB', 'Многорычажка AWD'] } },
          electronicsReliability: { score: 7.8, badges: { en: ['Factory ABT ECU Module', 'Mature MQB Electrics'], de: ['Werks-ABT-Steuergerät', 'Ausgereifte MQB-Elektrik'], ru: ['Заводской блок ABT', 'Зрелая электрика MQB'] } },
          rideNoiseComfort: { score: 7.2, badges: { en: ['Firm ABT-Tuned Ride', 'DCC Adaptive Standard'], de: ['Straffe ABT-Abstimmung', 'DCC adaptiv Serie'], ru: ['Жёсткая настройка ABT', 'DCC в базе'] } },
          interiorQualityFeatures: { score: 8.7, badges: { en: ['R360S Badged Cabin', 'Nappa / Alcantara Trim'], de: ['R360S-Sonderausstattung', 'Nappa / Alcantara'], ru: ['Салон R360S', 'Кожа Nappa / Алькантара'] } },
          visibilityManeuverability: { score: 7.9, badges: { en: ['10.9m Turning Circle', 'Front & Rear PDC Std.'], de: ['10,9m Wendekreis', 'PDC vorn/hinten Serie'], ru: ['Разворот 10,9 м', 'Парктроники в базе'] } },
          safetyProtection: { score: 8.7, badges: { en: ['5★ Euro NCAP (94%)', 'AWD High-Speed Stability'], de: ['5★ Euro NCAP (94%)', 'Allrad-Stabilität'], ru: ['5★ Euro NCAP (94%)', 'Стабильность AWD'] } },
          passengerSpaceErgonomics: { score: 7.9, badges: { en: ['Full 5-Seat Practicality', '2× Exposed ISOFIX'], de: ['Voller 5-Sitzer', '2× ISOFIX hinten'], ru: ['Полноценный 5-местный салон', '2× ISOFIX сзади'] } },
          interiorBootSpace: { score: 6.2, badges: { en: ['343 L / 1,233 L Boot', 'Raised Haldex Floor'], de: ['343 L / 1.233 L Kofferraum', 'Höherer Allrad-Boden'], ru: ['Багажник 343 / 1 233 л', 'Пол выше из-за AWD'] } },
          payloadTowing: { score: 3.6, badges: { en: ['465 kg Payload · 75 kg Roof', '0 kg Towing Limit'], de: ['465 kg Zuladung · 75 kg Dach', '0 kg Anhängelast'], ru: ['Нагрузка 465 кг · Крыша 75 кг', 'Прицеп 0 кг'] } },
          accelerationOvertaking: {
            score: 10.0,
            badges: { en: ['0–100 km/h: 4.7 s', '265 km/h Uncapped'], de: ['0–100 km/h: 4,7 s', '265 km/h offen'], ru: ['0–100 км/ч: 4,7 с', '265 км/ч без лимита'] },
            dossier: {
              en: {
                headline: '4.7 s Launch (Pre-Facelift 6-DSG) — Pulls Harder Past 100 km/h Than the 310 HP Mk7.5 R',
                strengths: ['360 HP / 460 Nm delivers stronger rolling acceleration (100–200 km/h) and an uncapped 265 km/h top speed.', '0.2 s quicker to 100 km/h than the 2016 pre-facelift 300 HP R (4.9 s) it was built on.'],
                watchouts: ['Uses the pre-facelift 6-speed DQ250 DSG; the 2017+ Mk7.5 R (310 HP) added the 7-speed DQ381 DSG with shorter launch ratios (4.6 s).'],
                beforeYouBuy: ['Verify launch-control engagement feels crisp with zero DQ250 clutch slip under 460 Nm load.']
              },
              de: {
                headline: '4,7 s (Vor-Facelift 6-DSG) — Ab 100 km/h spürbar stärker als der 310-PS-Mk7.5-R',
                strengths: ['360 PS / 460 Nm sorgen für deutlich stärkeren Durchzug (100–200 km/h) und offene 265 km/h Vmax.', '0,2 s schneller auf 100 km/h als der 2016er Vor-Facelift-R (300 PS, 4,9 s), auf dem er basiert.'],
                watchouts: ['Nutzt noch das Vor-Facelift-6-DSG (DQ250); erst der spätere Mk7.5 R (310 PS) erhielt das kürzer übersetzte 7-DSG (DQ381, 4,6 s).'],
                beforeYouBuy: ['Launch Control und Kraftschluss der DQ250-Kupplung unter voller 460-Nm-Last prüfen.']
              },
              ru: {
                headline: '4,7 с до 100 (дорест. 6-DSG) — Но после 100 км/ч тянет заметно сильнее 310-сильного Mk7.5 R',
                strengths: ['360 л.с. и 460 Н·м дают лучший разгон с ходу (100–200 км/ч) и 265 км/ч без ограничителя.', 'На 0,2 с быстрее базового дорестайлингового Golf R 2016 года (300 л.с., 4,9 с).'],
                watchouts: ['Построен на дорестайлинговом 6-DSG (DQ250); более поздний Mk7.5 R (310 л.с.) получил 7-DSG (DQ381) с короткими передачами (4,6 с).'],
                beforeYouBuy: ['Проверьте чёткость старта с Launch Control и отсутствие пробуксовки 6-DSG под 460 Н·м.']
              }
            }
          },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['460 Nm @ 2,200', 'Ferocious ABT Surge'], de: ['460 Nm @ 2.200', 'Brachialer ABT-Schub'], ru: ['460 Н·м @ 2 200', 'Ураганная тяга ABT'] } },
          handlingAgility: { score: 9.3, badges: { en: ['AWD Traction + DCC', 'Sharp Progressive Rack'], de: ['Allrad-Traktion + DCC', 'Direkte Progressivlenkung'], ru: ['Зацеп AWD + DCC', 'Точный прогрессивный руль'] } },
          brakingPerformance: { score: 9.3, badges: { en: ['340 mm Front / 310 mm Rear', '~33.4 m 100–0 km/h'], de: ['340 mm vorn / 310 mm hinten', '~33,4 m Bremsweg'], ru: ['Диски 340 мм / 310 мм', 'Тормозной путь ~33,4 м'] } },
          efficiencyFuel: { score: 4.3, badges: { en: ['8.8–9.8 L/100km', '98 RON Required'], de: ['8,8–9,8 L/100km', '98 Oktan Pflicht'], ru: ['8,8–9,8 л/100 км', 'Строго АИ-98'] } },
          taxInsuranceNorm: { score: 5.1, badges: { en: ['Euro 6 · 360 HP', 'Top Insurance Bracket'], de: ['Euro 6 · 360 PS', 'Höchste Tarifklasse'], ru: ['Euro 6 · 360 л.с.', 'Макс. страховка'] } },
          maintenanceRepairCosts: {
            score: 6.6,
            badges: { en: ['8k km Oil + Haldex Care', '460 Nm Drivetrain Load'], de: ['8-Tkm-Öl + Haldex-Service', 'Hohe 460-Nm-Belastung'], ru: ['ТО каждые 8 тыс. км', 'Нагрузка 460 Н·м'] },
            repairGuide: {
              routine: [
                { when: { en: 'Every 8,000 km / 1 yr', de: 'Alle 8.000 km / 1 J.', ru: 'Каждые 8 000 км / 1 год' }, action: { en: '5W-40 synthetic oil & Haldex fluid + strainer every 2–3 yrs', de: '5W-40-Ölwechsel & Haldex-Öl inkl. Sieb alle 2–3 Jahre', ru: 'Синтетика 5W-40 и масло Haldex с сеткой раз в 2–3 года' }, cost: '€280–€380' },
                { when: { en: 'Every 45,000 km / 2 yrs', de: 'Alle 45.000 km / 2 J.', ru: 'Каждые 45 тыс. км / 2 года' }, action: { en: 'Colder-range spark plugs & high-temp DOT 4 brake fluid flush', de: 'Kältere Zündkerzen & Hochtemperatur-DOT-4-Bremsflüssigkeit', ru: 'Холодные свечи зажигания и высокотемпературная жидкость DOT 4' }, cost: '€220–€320' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Plastic thermostat & water-pump housing replacement', de: 'Kunststoff-Thermostatgehäuse & Wasserpumpe erneuern', ru: 'Замена пластикового корпуса термостата с помпой' }, cost: '€680–€1,020', risk: { en: 'Coolant leak & overheating under 360 HP load', de: 'Kühlmittelverlust & Überhitzung bei 360 PS', ru: 'Утечка антифриза и перегрев' }, damage: '€2,500–€4,200' },
                { when: { en: '110,000–170,000 km', de: '110.000–170.000 km', ru: '110–170 тыс. км' }, action: { en: 'IS38 turbocharger & clutch pack wear under 460 Nm', de: 'IS38-Turbolader & Kupplungsverschleiß durch 460 Nm', ru: 'Износ турбины IS38 и сцепления от момента 460 Н·м' }, cost: '€1,350–€2,150', risk: { en: 'Boost loss or clutch slip', de: 'Ladedruckverlust oder Kupplungsrutschen', ru: 'Потеря наддува или пробуксовка' }, damage: '€2,800–€4,600' }
              ]
            }
          },
          depreciationResale: { score: 9.6, badges: { en: ['220-Unit Collector R', 'Strong Swiss/EU Value'], de: ['220er Sammler-Golf R', 'Extremer Werterhalt'], ru: ['Редкость 220 шт.', 'Максимальная ликвидность'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Pure White', code: '0Q0Q', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.2)', isDefault: true },
    { name: 'Tornado Red', code: 'G2G2', hex: '#c81d25', glow: 'rgba(200, 29, 37, 0.24)' },
    { name: 'Deep Black Pearl', code: '2T2T', hex: '#14171c', glow: 'rgba(65, 76, 92, 0.2)' },
    { name: 'Indium Grey Metallic', code: 'X3X3', hex: '#5b616a', glow: 'rgba(91, 97, 106, 0.2)' },
    { name: 'Reflex Silver Metallic', code: '8E8E', hex: '#b8c0c8', glow: 'rgba(184, 192, 200, 0.18)' },
    { name: 'Dark Iron Blue Metallic', code: '8P8P', hex: '#28364a', glow: 'rgba(40, 54, 74, 0.22)' },
    { name: 'Lapiz Blue Metallic', code: 'L9L9', hex: '#164ea8', glow: 'rgba(22, 78, 168, 0.24)' },
    { name: 'Oryx White Pearl', code: '0R0R', hex: '#eaecef', glow: 'rgba(234, 236, 239, 0.2)' },
    { name: 'White Silver Metallic', code: 'K8K8', hex: '#cfd6de', glow: 'rgba(207, 214, 222, 0.18)' },
    { name: 'Cornflower Blue', code: 'D7D7', hex: '#2f6fc4', glow: 'rgba(47, 111, 196, 0.22)' }
  ],
  engineDates: {
    'gtd-184': '03/2013–02/2019',
    'gte-204': '08/2014–05/2020',
    'gti-220-230': '03/2013–05/2018',
    'gti-perf-245': '03/2013–12/2019',
    'gti-clubsport-265': '01/2016–02/2017',
    'gti-tcr-290': '01/2019–12/2019',
    'gti-clubsport-s-310': '09/2016–02/2017',
    'r-300-310': '11/2013–02/2020',
    'r360s-360': '09/2016–02/2017'
  },
  inDepth: {
    defaultEngineId: 'gti-perf-245',
    defaultGroupKey: 'gti',
    verdict: {
      en: 'The **benchmark all-rounder of the hot-hatch class** — pairing genuine 5-door MQB practicality and physical ergonomics with an unusually broad performance lineup from **184 HP GTD** and **204 HP GTE** up to **310–360 HP 4Motion R** flagships. The **EA888 Gen3** 2.0 TSI fixes the early chain and oil-consumption issues of its predecessor while adding dual injection.\n\nIts main recurring watchout is the **plastic thermostat/water-pump housing** on 2.0 TSI units and neglected **VAQ / Haldex / DSG** fluid intervals. For the sharpest blend of daily comfort, mechanical grip, and resale value, target an unmodified **Mk7.5 GTI Performance (245 HP)** with documented 60,000 km DSG and 3-year VAQ oil changes.',
      de: 'Der **Allround-Maßstab der Hot-Hatch-Klasse** — verbindet volle 5-Türer-MQB-Alltagstauglichkeit und echte Drehregler-Ergonomie mit einer außergewöhnlich breiten Antriebspalette vom **184-PS-GTD** und **204-PS-GTE** bis zum **310–360-PS-Allrad-R**. Der **EA888 Gen3** behebt die Ketten- und Ölverbrauchsprobleme des Vorgängers dank Dual-Einspritzung weitgehend.\n\nTypische Prüfpunkte bleiben das **Kunststoff-Thermostatgehäuse** bei den 2.0 TSI sowie überzogene **VAQ- / Haldex- / DSG-Ölwechsel**. Die beste Mischung aus Alltag, Traktion und Werterhalt bietet ein unverbastelter **Golf 7.5 GTI Performance (245 PS)** mit sauberer Servicehistorie.',
      ru: '**Эталонный универсал среди хот-хэтчей** — сочетает полноценный 5-дверный кузов MQB и образцовую эргономику с широчайшей линейкой версий от **дизельного GTD (184 л.с.)** и **гибридного GTE (204 л.с.)** до **полноприводных Golf R / R360S (300–360 л.с.)**. Мотор **EA888 Gen3** избавился от главных болячек предшественника и получил комбинированный впрыск.\n\nГлавные точки внимания при покупке — **пластиковый корпус термостата/помпы** на 2.0 TSI и строгое соблюдение замен масла в **VAQ, Haldex и DSG**. Оптимальным выбором остаётся стоковый **Mk7.5 GTI Performance (245 л.с.)** с прозрачной историей ТО.'
    },
    engineCosts: {
      'gtd-184': { group: 'gtd', avgFuelL100: 5.4, fuelPrice: 1.66, tax: 235, ins: 790, service: 340 },
      'gte-204': { group: 'gte', avgFuelL100: 3.5, fuelPrice: 1.72, tax: 60, ins: 720, service: 350 },
      'gti-220-230': { group: 'gti', avgFuelL100: 7.9, fuelPrice: 1.78, tax: 185, ins: 920, service: 390 },
      'gti-perf-245': { group: 'gti', avgFuelL100: 8.0, fuelPrice: 1.78, tax: 195, ins: 960, service: 420 },
      'gti-clubsport-265': { group: 'clubsport-tcr', avgFuelL100: 8.3, fuelPrice: 1.82, tax: 215, ins: 1080, service: 470 },
      'gti-tcr-290': { group: 'clubsport-tcr', avgFuelL100: 8.2, fuelPrice: 1.82, tax: 225, ins: 1120, service: 480 },
      'gti-clubsport-s-310': { group: 'clubsport-tcr', avgFuelL100: 8.5, fuelPrice: 1.86, tax: 235, ins: 1280, service: 560 },
      'r-300-310': { group: 'r-awd', avgFuelL100: 8.7, fuelPrice: 1.86, tax: 245, ins: 1240, service: 540 },
      'r360s-360': { group: 'r-awd', avgFuelL100: 9.3, fuelPrice: 1.88, tax: 270, ins: 1420, service: 640 }
    },
    groups: {
      'gtd': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Chassis Score', note: 'Clean body & brakes; inspect rear bushes past 150k km.' },
            { source: 'ADAC Pannenstatistik', value: 'High Reliability', note: 'EA288 2.0 TDI proves dependable on long commutes.' },
            { source: 'WhatCar? Survey', value: 'Above-Average Diesel', note: 'Strong motorway durability with timely oil changes.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solide Prüfergebnisse', note: 'Saubere Karosserie & Bremsen; Buchsen ab 150 Tkm prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Hohe Zuverlässigkeit', note: 'EA288 2.0 TDI auf Langstrecken sehr ausdauernd.' },
            { source: 'Käufer-Feedback', value: 'Überdurchschnittlich', note: 'Hohe Laufleistung bei kurzen 15-Tkm-Ölwechseln.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Хорошие баллы', note: 'Крепкий кузов и тормоза; после 150 тыс. км проверьте сайлентблоки.' },
            { source: 'ADAC Pannenstatistik', value: 'Высокая надёжность', note: 'Дизель EA288 отлично держит длинные трассовые пробеги.' },
            { source: 'Опрос владельцев', value: 'Выше среднего', note: 'Большой ресурс при замене масла каждые 15 тыс. км.' }
          ]
        },
        extendedChecks: {
          en: ['Check coolant reservoir for pink crust around the switchable water pump.', 'Verify 15,000 km oil changes and regular motorway DPF regeneration runs.', 'Test cold start for smooth idle and check pre-2016 CUNA oil-consumption history.'],
          de: ['Kühlmittelstand und Bereich um die schaltbare Wasserpumpe prüfen.', '15.000-km-Ölwechsel und regelmäßige Langstrecken-Regeneration belegen lassen.', 'Kaltstart auf ruhigen Lauf testen und bei frühen CUNA Ölverbrauch erfragen.'],
          ru: ['Проверьте уровень антифриза и следы подтёков в районе управляемой помпы.', 'Сверьте замены масла раз в 15 тыс. км и регулярные выезды на трассу для DPF.', 'Оцените ровность холодного пуска и уточните расход масла на ранних CUNA.']
        },
        savingsNote: {
          en: 'Saves ~€650–€950/yr on fuel over 15,000 km vs. petrol GTI models while keeping GTI looks.',
          de: 'Spart ca. 650–950 €/Jahr Spritkosten auf 15.000 km gegenüber einem Benzin-GTI.',
          ru: 'Экономит ~€650–950 в год на топливе при 15 000 км относительно бензинового GTI.'
        },
        market: {
          supplyDemand: { en: 'Strong EU supply; clean facelift Mk7.5 GTDs with <120k km sell fast.', de: 'Breites Angebot; gepflegte Mk7.5 GTD unter 120 Tkm sind stark gefragt.', ru: 'Широкий выбор; ухоженные рестайлинговые GTD до 120 тыс. км быстро находят покупателя.' },
          sweetSpot: { en: '2017–2019 Mk7.5 GTD with DQ381 7-DSG and <110,000 km (€15,500–€18,500).', de: '2017–2019 Mk7.5 GTD mit 7-Gang-DSG unter 110 Tkm (15.500–18.500 €).', ru: '2017–2019 Mk7.5 GTD с 7-DSG и пробегом до 110 тыс. км (€15 500–18 500).' },
          outlook3to5yr: { en: 'Moderate depreciation (~€10,500–€12,500 in 3–5 yrs) backed by commuter demand.', de: 'Moderater Wertverlust (ca. 10.500–12.500 € in 3–5 J.) dank Pendler-Nachfrage.', ru: 'Умеренное снижение цены (€10 500–12 500 через 3–5 лет) за счёт спроса трассовых водителей.' }
        },
        watchoutExtra: {
          en: ['Inspect dual-mass flywheel for rattle at idle on manual GTDs.', 'Confirm zero pending emissions-recall software or AdBlue sensor faults.'],
          de: ['Bei Handschaltern auf ZMS-Klappern im Leerlauf achten.', 'Abgas-/AdBlue-Sensorik ohne Fehlermeldungen prüfen.'],
          ru: ['На механике проверьте двухмассовый маховик на стук на холостых.', 'Убедитесь в отсутствии ошибок по AdBlue и системе рециркуляции.']
        }
      },
      'gte': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Good Hybrid Score', note: 'Check rear brake discs for regen-related surface rust.' },
            { source: 'ADAC Pannenstatistik', value: 'Solid PHEV Record', note: 'EA211 1.4 TSI + DQ400E wet DSG perform reliably.' },
            { source: 'Owner Feedback', value: 'High Commuter Value', note: 'Best when charged daily at home or work.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solide Hybrid-Werte', note: 'Hintere Bremsscheiben auf Rekuperations-Rost prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Zuverlässiger PHEV', note: 'EA211 1.4 TSI & nasses DQ400E laufen stabil.' },
            { source: 'Käufer-Feedback', value: 'Ideal für Pendler', note: 'Spielt Stärken bei täglichem Laden voll aus.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Хороший балл PHEV', note: 'Проверьте задние тормозные диски на коррозию от рекуперации.' },
            { source: 'ADAC Pannenstatistik', value: 'Надёжный гибрид', note: 'Связка 1.4 EA211 и мокрой DQ400E работает стабильно.' },
            { source: 'Опрос владельцев', value: 'Выгодно с зарядкой', note: 'Раскрывается при ежедневной домашней зарядке.' }
          ]
        },
        extendedChecks: {
          en: ['Verify 100% EV charge shows ~35–42 km range on the cluster.', 'Test AC charging cable lock and charging flap actuator.', 'Check stamped 60,000 km DQ400E wet-DSG fluid changes.'],
          de: ['Bei 100 % Ladung ~35–42 km E-Reichweite im Display prüfen.', 'AC-Ladevorgang und Ladeklappen-Stellmotor testen.', 'Nachweis für 60.000-km-DQ400E-DSG-Ölwechsel kontrollieren.'],
          ru: ['При 100% заряде проверьте расчётный запас хода (~35–42 км).', 'Проверьте работу зарядки и привод лючка зарядного порта.', 'Сверьте сервисную замену масла в DQ400E каждые 60 000 км.']
        },
        savingsNote: {
          en: 'Daily home charging slashes urban fuel bills (~2.5–4.5 L/100km), offsetting higher HV component prices.',
          de: 'Tägliches Laden senkt den Verbrauch stark (~2,5–4,5 L/100km) und spart Steuer.',
          ru: 'Ежедневная зарядка снижает расход до ~2,5–4,5 л/100 км и экономит на налоге.'
        },
        market: {
          supplyDemand: { en: 'Healthy EU PHEV supply; buyers closely check HV battery state-of-health.', de: 'Gutes PHEV-Angebot; Käufer achten stark auf den HV-Akku-Zustand.', ru: 'Достаточный выбор на рынке; покупатели внимательно смотрят на остаток батареи.' },
          sweetSpot: { en: '2017–2020 Mk7.5 GTE with <100,000 km and documented DQ400E service (€15,500–€18,500).', de: '2017–2020 Mk7.5 GTE unter 100 Tkm mit DQ400E-Service (15.500–18.500 €).', ru: '2017–2020 Mk7.5 GTE до 100 тыс. км с историей ТО DQ400E (€15 500–18 500).' },
          outlook3to5yr: { en: 'Gradual depreciation (~€11,000–€13,000 in 3–5 yrs) tied to battery health.', de: 'Ruhiger Wertverlauf (ca. 11.000–13.000 € in 3–5 J.) abhängig vom Akku.', ru: 'Плавное снижение цены (€11 000–13 000 через 3–5 лет) при живой батарее.' }
        },
        watchoutExtra: {
          en: ['Inspect HV battery coolant expansion tank for low level or valve fault codes.', 'Confirm petrol engine warms smoothly when switching out of E-Mode.'],
          de: ['HV-Kühlmittelbehälter auf Füllstand und Ventil-Fehler prüfen.', 'Sauberes Zuschalten des Benziners aus dem E-Modus testen.'],
          ru: ['Проверьте уровень антифриза в контуре охлаждения высоковольтной батареи.', 'Убедитесь в плавном подключении ДВС при выходе из режима E-Mode.']
        }
      },
      'gti': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Strong MK7 Score', note: 'High pass rate on unmodified, regularly serviced cars.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Breakdown Rate', note: 'EA888 Gen3 fixes earlier Gen1/Gen2 chain issues.' },
            { source: 'WhatCar? Hot Hatch', value: 'Class Benchmark', note: 'Praised for daily usability, cabin quality, and resale.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Starke Mk7-Bilanz', note: 'Gute Quoten bei gepflegten, unverbastelten Fahrzeugen.' },
            { source: 'ADAC Pannenstatistik', value: 'Niedrige Pannenrate', note: 'EA888 Gen3 behebt alte Ketten- und Ölprobleme.' },
            { source: 'Käufer-Feedback', value: 'Klassen-Referenz', note: 'Gelobt für Alltagstauglichkeit, Innenraum und Werterhalt.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Отличный балл Mk7', note: 'Высокий процент прохождения техосмотра на стоковых авто.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие отказы', note: 'EA888 Gen3 избавлен от болезней цепи и поршневой прошлых лет.' },
            { source: 'Рейтинги хот-хэтчей', value: 'Эталон класса', note: 'Лидер по балансу комфорта, качества салона и ликвидности.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect under intake manifold for pink coolant crust from the thermostat housing.', 'Verify stock ECU software (check for aftermarket intakes, downpipes, or remaps).', 'Confirm stamped 60k km DSG and 3-year VAQ front-differential fluid changes.'],
          de: ['Unter dem Ansaugkrümmer nach rosa Kühlmittel-Spuren am Thermostat suchen.', 'Serienzustand der Software prüfen (kein Tuning-Ansaugtrakt oder Downpipe).', '60-Tkm-DSG-Service und 3-Jahres-VAQ-Sperrenölwechsel nachweisen lassen.'],
          ru: ['Осмотрите пространство под впуском на подтёки антифриза вокруг термостата.', 'Убедитесь в заводской прошивке ЭБУ (без нештатного впуска и даунпайпа).', 'Проверьте сервис масла DSG каждые 60 тыс. км и блокировки VAQ каждые 3 года.']
        },
        savingsNote: {
          en: 'Keeping the engine stock and refreshing oil every 10–12k km preserves both turbo life and top resale value.',
          de: 'Serienzustand und 10–12 Tkm Ölwechsel sichern Turbolader-Lebensdauer und höchsten Wiederverkaufswert.',
          ru: 'Заводская прошивка и замена масла раз в 10–12 тыс. км берегут турбину и максимальную цену при продаже.'
        },
        market: {
          supplyDemand: { en: 'Massive demand for clean, unmodified 5-door Mk7.5 GTI Performance examples.', de: 'Riesige Nachfrage nach unverbastelten 5-Türer Mk7.5 GTI Performance.', ru: 'Огромный спрос на ухоженные стоковые 5-дверные Mk7.5 GTI Performance.' },
          sweetSpot: { en: '2018–2019 Mk7.5 GTI Performance (245 HP, DQ381 7-DSG) with <90,000 km (€20,000–€24,500).', de: '2018–2019 Mk7.5 GTI Performance (245 PS, 7-DSG) unter 90 Tkm (20.000–24.500 €).', ru: '2018–2019 Mk7.5 GTI Performance (245 л.с., 7-DSG) до 90 тыс. км (€20 000–24 500).' },
          outlook3to5yr: { en: 'Exceptionally slow depreciation (~€15,500–€18,500 in 3–5 yrs) as the last physical-button GTI.', de: 'Sehr geringer Wertverlust (ca. 15.500–18.500 € in 3–5 J.) als letzter Tasten-GTI.', ru: 'Минимальная потеря цены (€15 500–18 500 через 3–5 лет) как последний GTI с кнопками.' }
        },
        watchoutExtra: {
          en: ['Listen for IS20 turbo wastegate linkage rattle on cold overrun.', 'Check 18"/19" diamond-cut alloys for kerb rash and white-worm corrosion.'],
          de: ['Auf Wastegate-Rasseln beim Gaswegnehmen im kalten Zustand achten.', 'Glanzgedrehte 18-/19-Zoll-Felgen auf Bordsteinschäden und Klarlackunterwanderung prüfen.'],
          ru: ['Послушайте звон тяги вестгейта при сбросе газа на холодную.', 'Осмотрите полированные диски R18/R19 на бордюрку и коррозию под лаком.']
        }
      },
      'clubsport-tcr': {
        stats: {
          en: [
            { source: 'Collector Index', value: 'Blue-Chip Mk7', note: 'Limited production numbers keep values near or above MSRP.' },
            { source: 'ADAC / TÜV', value: 'Pampered Fleet', note: 'Low average mileage, though check for prior track-day wear.' },
            { source: 'Enthusiast Rating', value: 'Peak FWD Golf', note: 'Celebrated for IS38 punch, VAQ grip, and bespoke aero.' }
          ],
          de: [
            { source: 'Sammler-Index', value: 'Wertstabiles Sondermodell', note: 'Limitierte Stückzahlen halten die Preise extrem hoch.' },
            { source: 'TÜV / Historie', value: 'Meist Zweitwagen', note: 'Wenig Kilometer, aber gezielt auf Trackday-Spuren prüfen.' },
            { source: 'Fachpresse', value: 'Bester Fronttriebler', note: 'Gelobt für IS38-Schub, VAQ-Sperre und echte Aerodynamik.' }
          ],
          ru: [
            { source: 'Рынок коллекционеров', value: 'Редкий Mk7', note: 'Ограниченный тираж удерживает цены на высоком уровне.' },
            { source: 'История эксплуатации', value: 'Малые пробеги', note: 'Обычно авто выходного дня, но важно исключить жёсткий трек.' },
            { source: 'Оценка энтузиастов', value: 'Лучший переднеприводный', note: 'Ценят за турбину IS38, блокировку VAQ и аэродинамику.' }
          ]
        },
        extendedChecks: {
          en: ['Verify original paint thickness across bumpers/bonnet and matching VIN/edition plaques.', 'Inspect two-piece 340 mm rotors, tyres, and Alcantara trim for track-day wear.', 'Confirm unmodified ECU and full VAQ + DSG service history.'],
          de: ['Originallack-Schichtdicke und Echtheit der Sondermodell-Plakette prüfen.', '340-mm-Verbundbremsscheiben, Reifen und Alcantara auf Rennstrecken-Verschleiß checken.', 'Seriensoftware sowie VAQ- und DSG-Servicehistorie belegen lassen.'],
          ru: ['Проверьте толщиномером заводской окрас и подлинность шильдиков спецсерии.', 'Осмотрите составные диски 340 мм, резину и алькантару на следы трек-дней.', 'Убедитесь в стоковой прошивке и наличии ТО по VAQ и DSG.']
        },
        savingsNote: {
          en: 'Higher insurance and brake/tyre bills are largely offset by ultra-low or positive collector depreciation.',
          de: 'Höhere Versicherungs- und Verschleißkosten werden durch extremen Werterhalt abgefedert.',
          ru: 'Более дорогие страховка и расходники компенсируются минимальной потерей стоимости.'
        },
        market: {
          supplyDemand: { en: 'Scarce collector supply; clean unmodified Clubsport, TCR, and Clubsport S sell rapidly.', de: 'Knappes Sammlerangebot; saubere Clubsport, TCR und Clubsport S erzielen Spitzenpreise.', ru: 'Редкое предложение; чистые стоковые Clubsport, TCR и Clubsport S раскупают быстро.' },
          sweetSpot: { en: '2019 GTI TCR or 2016–2017 GTI Clubsport with Recaro buckets and <75,000 km (€25,500–€31,500).', de: '2019 GTI TCR oder 2016–2017 Clubsport mit Schalensitzen unter 75 Tkm (25.500–31.500 €).', ru: '2019 GTI TCR или Clubsport с ковшами и пробегом до 75 тыс. км (€25 500–31 500).' },
          outlook3to5yr: { en: 'Flat to appreciating values (€24,500–€49,000+ depending on edition) over 3–5 years.', de: 'Stabil bis wertsteigernd (24.500–49.000+ € je nach Edition) über 3–5 Jahre.', ru: 'Стабильная или растущая стоимость (€24 500–49 000+ в зависимости от серии).' }
        },
        watchoutExtra: {
          en: ['Check thermostat housing for coolant seepage even on low-mile weekend cars.', 'Verify optional Akrapovic titanium exhaust (TCR) or Clubsport S rear strut bar are intact.'],
          de: ['Thermostatgehäuse auch bei wenig gefahrenen Sammlerautos auf Dichtigkeit prüfen.', 'Optionale Akrapovic-Anlage (TCR) bzw. Clubsport-S-Domstrebe auf Originalität prüfen.'],
          ru: ['Проверьте термостат на подтёки даже на машинах с малым пробегом.', 'На TCR проверьте оригинальность титанового выхлопа Akrapovic (если установлен).']
        }
      },
      'r-awd': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Dependable AWD', note: 'Strong chassis; watch Haldex pump maintenance.' },
            { source: 'ADAC Pannenstatistik', value: 'Solid Flagship', note: 'Stock EA888 IS38 units show low mechanical fault rates.' },
            { source: 'Used Buyer Rating', value: 'All-Weather Benchmark', note: 'Unmatched 4.6 s wet/winter usability in its class.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solider Allradler', note: 'Starkes Chassis; Haldex-Wartung entscheidend.' },
            { source: 'ADAC Pannenstatistik', value: 'Zuverlässiges Topmodell', note: 'Serienmäßige EA888 IS38 zeigen geringe Defektraten.' },
            { source: 'Käufer-Feedback', value: 'Allwetter-Maßstab', note: '4,6-s-Traktion bei Regen und Schnee im Kompaktformat.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Надёжный AWD', note: 'Крепкое шасси; ключевое внимание — обслуживанию Haldex.' },
            { source: 'ADAC Pannenstatistik', value: 'Стойкий флагман', note: 'Стоковые EA888 IS38 демонстрируют низкий процент поломок.' },
            { source: 'Опрос владельцев', value: 'Всепогодный эталон', note: 'Разгон 4,6 с на мокрой и зимней дороге вне конкуренции.' }
          ]
        },
        extendedChecks: {
          en: ['Launch briskly on wet/loose surface to confirm Haldex Gen5 engages the rear axle immediately.', 'Verify stock ECU calibration (TD1/flash counter check) and 3-year Haldex + bevel-box oil history.', 'Inspect plastic thermostat housing and quad exhaust valves for sticking.'],
          de: ['Kraftvollen Start auf nassem Grund testen, ob Haldex Gen5 sofort zupackt.', 'Seriensoftware (Flash-Counter) sowie 3-Jahres-Haldex- und Winkelgetriebe-Service prüfen.', 'Thermostatgehäuse und Auspuffklappen auf Gängigkeit checken.'],
          ru: ['Проверьте резкий старт на скользком покрытии — задняя ось Haldex Gen5 должна включаться без задержки.', 'Проверьте счётчик перепрошивок ЭБУ и историю замены масла Haldex и редукторов.', 'Осмотрите корпус термостата и заслонки четырёхствольного выхлопа.']
        },
        savingsNote: {
          en: 'Proactive €260 Haldex fluid & strainer cleaning every 3 years prevents €1,400+ AWD pump failures.',
          de: 'Vorbeugender Haldex-Service inkl. Siebreinigung (ca. 260 €) verhindert 1.400-€-Pumpenschäden.',
          ru: 'Профилактическая замена масла Haldex с чисткой сетки (€260) спасает от поломки насоса за €1 400+.'
        },
        market: {
          supplyDemand: { en: 'High demand for unmodified Mk7.5 Golf R (310 HP / DQ381); R360S is rare Swiss collector metal.', de: 'Starke Nachfrage nach originalen Mk7.5 Golf R (310 PS / 7-DSG); R360S extrem rar.', ru: 'Высокий спрос на стоковые Mk7.5 Golf R (310 л.с. / 7-DSG); R360S — штучный эксклюзив.' },
          sweetSpot: { en: '2017–2018 pre-OPF Mk7.5 Golf R (310 HP, DQ381 7-DSG) with <95,000 km (€25,500–€29,500).', de: '2017–2018 Mk7.5 Golf R ohne OPF (310 PS, 7-DSG) unter 95 Tkm (25.500–29.500 €).', ru: '2017–2018 Mk7.5 Golf R (310 л.с., 7-DSG, до OPF) с пробегом до 95 тыс. км (€25 500–29 500).' },
          outlook3to5yr: { en: 'Strong retention (~€19,500–€23,000 for R; €36,000+ for R360S in 3–5 yrs).', de: 'Hohe Wertstabilität (ca. 19.500–23.000 € beim R; 36.000+ € beim R360S in 3–5 J.).', ru: 'Отличная сохранность цены (€19 500–23 000 для R; €36 000+ для R360S через 3–5 лет).' }
        },
        watchoutExtra: {
          en: ['Check rear differential / propshaft guibo for vibration under hard acceleration.', 'Inspect front 340 mm discs and all 4 matching-tread tyres (Haldex dislikes mismatched tyre circumferences).'],
          de: ['Kardanwellen-Hardyscheibe unter Volllast auf Vibrationen prüfen.', 'Auf 4 gleichmäßig abgefahrene Reifen achten (Haldex reagiert empfindlich auf Abrollumfang-Differenzen).'],
          ru: ['Проверьте эластичную муфту кардана на вибрации под полной нагрузкой.', 'Все 4 шины должны быть одной модели и с равным износом (Haldex чувствителен к разнице диаметров).']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'Performance Lineup & Editions', de: 'Sport-Modellpalette & Editionen', ru: 'Линейка спортивных версий' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and unmodified stock condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & unverbastelten Originalzustand', ru: 'Разница в цене указана для сопоставимого пробега в оригинальном состоянии' },
      faceliftTitle: { en: 'Mk7.5 Facelift Upgrades (2017+)', de: 'Mk7.5 Facelift-Upgrades (ab 2017)', ru: 'Обновления рестайлинга Mk7.5 (с 2017)' },
      faceliftKicker: { en: 'Facelift Mk7.5', de: 'Facelift Mk7.5', ru: 'Рестайлинг Mk7.5' },
      trims: [
        {
          id: 'gtd',
          tierClass: 'tier-3',
          tier: { en: 'Diesel GT', de: 'Diesel-GT', ru: 'Дизельный GT' },
          name: { en: 'GTD (184)', de: 'GTD (184)', ru: 'GTD (184)' },
          delta: { en: '-€5,500 – €6,800', de: '-5.500 – 6.800 €', ru: '-€5 500 – €6 800' },
          isSweetSpot: false,
          summary: { en: '380 Nm 2.0 TDI motorway cruiser with GTI styling and ~5.4 L/100km economy.', de: '380 Nm 2.0 TDI Langstrecken-Sportler im GTI-Look mit ca. 5,4 L/100km.', ru: 'Трассовый дизель 380 Н·м в стиле GTI с расходом ~5,4 л/100 км.' },
          highlights: { en: ['380 Nm Common-Rail', '~925 km Tank Range', 'Grey Clark Tartan'], de: ['380 Nm Common-Rail', '~925 km Reichweite', 'Grauer Karo-Stoff'], ru: ['380 Н·м Common-Rail', 'Запас ~925 км', 'Серая клетка'] }
        },
        {
          id: 'gte',
          tierClass: 'tier-4',
          tier: { en: 'PHEV GT', de: 'PHEV-GT', ru: 'Гибрид GT' },
          name: { en: 'GTE (204)', de: 'GTE (204)', ru: 'GTE (204)' },
          delta: { en: '-€5,000 – €6,200', de: '-5.000 – 6.200 €', ru: '-€5 000 – €6 200' },
          isSweetSpot: false,
          summary: { en: '204 HP plug-in hybrid with ~35 km pure-electric commuting and wet 6-DSG.', de: '204 PS Plug-in-Hybrid für ca. 35 km elektrisches Pendeln mit nassem 6-DSG.', ru: 'Гибрид 204 л.с. с запасом ~35 км на электротяге и мокрой 6-DSG.' },
          highlights: { en: ['~35 km Pure EV', '350 Nm Instant Boost', 'Blue Clark Tartan'], de: ['~35 km rein elektrisch', '350 Nm Sofortschub', 'Blauer Karo-Stoff'], ru: ['~35 км на токе', 'Мгновенные 350 Н·м', 'Синяя клетка'] }
        },
        {
          id: 'gti',
          tierClass: 'tier-5',
          tier: { en: 'Core Icon', de: 'Basis-GTI', ru: 'Базовый GTI' },
          name: { en: 'GTI (220/230)', de: 'GTI (220/230)', ru: 'GTI (220/230)' },
          delta: { en: '-€3,500 – €4,800', de: '-3.500 – 4.800 €', ru: '-€3 500 – €4 800' },
          isSweetSpot: false,
          summary: { en: 'Classic EA888 Gen3 2.0 TSI with 312 mm brakes and XDS+ electronic diff.', de: 'Klassischer EA888 Gen3 2.0 TSI mit 312-mm-Bremse und XDS+.', ru: 'Классический 2.0 TSI EA888 Gen3 с тормозами 312 мм и XDS+.' },
          highlights: { en: ['Red Clark Tartan', '6-MT or Wet 6-DSG', '380 L Full Boot'], de: ['Roter Karo-Stoff', '6-Gang oder 6-DSG', '380 L Kofferraum'], ru: ['Красная клетка', '6-МКПП или 6-DSG', 'Багажник 380 л'] }
        },
        {
          id: 'gti-perf',
          tierClass: 'tier-6',
          tier: { en: 'Sweet Spot', de: 'Empfehlung', ru: 'Оптимальный' },
          name: { en: 'GTI Performance', de: 'GTI Performance', ru: 'GTI Performance' },
          delta: { en: 'Baseline (~€20.8k)', de: 'Preis-Basis (~20,8 T€)', ru: 'База (~€20,8k)' },
          isSweetSpot: true,
          summary: { en: 'Adds VAQ mechanical e-LSD, 340 mm brakes, and 245 HP / wet 7-DSG on Mk7.5.', de: 'Mit mechanischer VAQ-Sperre, 340-mm-Bremse sowie 245 PS / 7-DSG ab Mk7.5.', ru: 'Блокировка VAQ, тормоза 340 мм и связка 245 л.с. + 7-DSG в Mk7.5.' },
          highlights: { en: ['VAQ Mechanical LSD', '340 mm Front Brakes', 'Wet 7-DSG (Mk7.5)'], de: ['Mechanische VAQ-Sperre', '340-mm-Bremse vorn', 'Nass-7-DSG (Mk7.5)'], ru: ['Блокировка VAQ', 'Тормоза 340 мм', 'Мокрый 7-DSG (7.5)'] }
        },
        {
          id: 'clubsport',
          tierClass: 'tier-7',
          tier: { en: '40th Anniv.', de: 'Jubiläum', ru: 'Юбилейная' },
          name: { en: 'GTI Clubsport', de: 'GTI Clubsport', ru: 'GTI Clubsport' },
          delta: { en: '+€4,500 – €6,000', de: '+4.500 – 6.000 €', ru: '+€4 500 – €6 000' },
          isSweetSpot: false,
          summary: { en: 'Golf R IS38 turbo (290 HP overboost), functional downforce aero & Alcantara.', de: 'Golf-R-IS38-Lader (290 PS Overboost), echte Aero & Alcantara-Cockpit.', ru: 'Турбина IS38 от Golf R (290 л.с. Overboost), аэродинамика и алькантара.' },
          highlights: { en: ['290 HP Overboost', 'Two-Piece Wing', 'Opt. Recaro Buckets'], de: ['290 PS Overboost', 'Zweiteiliger Spoiler', 'Opt. Schalensitze'], ru: ['290 л.с. Overboost', 'Двойной спойлер', 'Опц. ковши'] }
        },
        {
          id: 'tcr',
          tierClass: 'tier-8',
          tier: { en: 'Mk7.5 Finale', de: 'Mk7.5 Finale', ru: 'Финал Mk7.5' },
          name: { en: 'GTI TCR (290)', de: 'GTI TCR (290)', ru: 'GTI TCR (290)' },
          delta: { en: '+€7,800 – €9,500', de: '+7.800 – 9.500 €', ru: '+€7 800 – €9 500' },
          isSweetSpot: false,
          summary: { en: 'Permanent 290 HP IS38 tune, wet 7-DSG, extra radiators & perforated 340 mm discs.', de: 'Dauerhafte 290 PS, 7-DSG, Zusatzkühler & gelochte 340-mm-Scheiben.', ru: 'Постоянные 290 л.с., 7-DSG, доп. радиаторы и перфорированные 340 мм диски.' },
          highlights: { en: ['290 HP + 7-DSG', 'Extra R Radiators', 'Opt. Akrapovic Exhaust'], de: ['290 PS + 7-DSG', 'R-Zusatzkühler', 'Opt. Akrapovic'], ru: ['290 л.с. + 7-DSG', 'Радиаторы от R', 'Опц. Akrapovic'] }
        },
        {
          id: 'golf-r',
          tierClass: 'tier-9',
          tier: { en: 'AWD Flagship', de: 'Allrad-Top', ru: 'Флагман AWD' },
          name: { en: 'Golf R (300/310)', de: 'Golf R (300/310)', ru: 'Golf R (300/310)' },
          delta: { en: '+€5,000 – €7,200', de: '+5.000 – 7.200 €', ru: '+€5 000 – €7 200' },
          isSweetSpot: false,
          summary: { en: 'Haldex 4Motion AWD, 4.6 s sprint, quad exhausts & discreet sleeper presence.', de: 'Haldex-Allrad, 4,6 s auf 100, 4-Rohr-Abgasanlage & dezentes Auftreten.', ru: 'Полный привод 4Motion, 4,6 с до 100 и 4 патрубка выхлопа.' },
          highlights: { en: ['Haldex 4Motion AWD', '4.6 s 0–100 km/h', 'Quad Exhausts'], de: ['Haldex-Allrad', '4,6 s 0–100 km/h', '4-Rohr-Optik'], ru: ['Полный привод AWD', '4,6 с до 100 км/ч', '4 патрубка'] }
        },
        {
          id: 'clubsport-s',
          tierClass: 'tier-10',
          tier: { en: '400-Unit Track', de: '400er Limitiert', ru: 'Лимитка 400' },
          name: { en: 'Clubsport S (310)', de: 'Clubsport S (310)', ru: 'Clubsport S (310)' },
          delta: { en: '+€24,000 – €28,000', de: '+24.000 – 28.000 €', ru: '+€24 000 – €28 000' },
          isSweetSpot: false,
          summary: { en: '400-unit 2-seater Nürburgring record car with 310 HP, 6-MT & −30 kg weight.', de: '400er 2-Sitzer-Rekordmodell mit 310 PS, 6-Gang-Handschalter & −30 kg.', ru: 'Тираж 400 шт.: 2 места, 310 л.с., механика и облегчение на 30 кг.' },
          highlights: { en: ['2-Seater Rear Delete', '310 HP 6-MT Only', '265 km/h Uncapped'], de: ['Ohne Rückbank (2-Sitzer)', '310 PS Handschalter', '265 km/h offen'], ru: ['Без заднего ряда', '310 л.с. на МКПП', '265 км/h без лимита'] }
        },
        {
          id: 'r360s',
          tierClass: 'tier-10',
          tier: { en: '220-Unit ABT', de: '220er ABT', ru: 'Лимитка 220' },
          name: { en: 'Golf R360S (360)', de: 'Golf R360S (360)', ru: 'Golf R360S (360)' },
          delta: { en: '+€17,000 – €20,000', de: '+17.000 – 20.000 €', ru: '+€17 000 – €20 000' },
          isSweetSpot: false,
          summary: { en: '220-unit Swiss VW/ABT factory special with 360 HP, 460 Nm & Haldex AWD.', de: '220er Schweizer VW/ABT-Werksedition mit 360 PS, 460 Nm & Allrad.', ru: 'Швейцарская серия VW/ABT (220 шт.) на 360 л.с. / 460 Н·м с 4Motion.' },
          highlights: { en: ['360 HP / 460 Nm ABT', '265 km/h Uncapped', '220 Units Worldwide'], de: ['360 PS / 460 Nm ABT', '265 km/h offen', 'Nur 220 Stück'], ru: ['360 л.с. / 460 Н·м ABT', '265 км/ч без лимита', 'Тираж 220 шт.'] }
        }
      ],
      matrix: [
        { feature: { en: 'VAQ Mechanical Front LSD', de: 'Mechanische VAQ-Sperre', ru: 'Блокировка VAQ' }, vals: ['no', 'no', 'no', 'std', 'std', 'std', 'no', 'std', 'no'] },
        { feature: { en: 'Haldex 4Motion AWD', de: 'Haldex-Allradantrieb', ru: 'Полный привод 4Motion' }, vals: ['no', 'no', 'no', 'no', 'no', 'no', 'std', 'no', 'std'] },
        { feature: { en: '340 mm Front Brakes', de: '340-mm-Bremsanlage vorn', ru: 'Передние тормоза 340 мм' }, vals: ['no', 'no', 'no', 'std', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'IS38 Larger Turbocharger', de: 'Großer IS38-Turbolader', ru: 'Крупная турбина IS38' }, vals: ['no', 'no', 'no', 'no', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Full 5-Seat / ISOFIX Bench', de: '5-Sitzer mit ISOFIX', ru: '5 мест с ISOFIX' }, vals: ['std', 'std', 'std', 'std', 'std', 'std', 'std', 'no', 'std'] },
        { feature: { en: 'DCC Adaptive Dampers', de: 'Adaptive DCC-Dämpfer', ru: 'Адаптивная подвеска DCC' }, vals: ['opt', 'opt', 'opt', 'opt', 'opt', 'opt', 'opt', 'std', 'std'] }
      ],
      interiorNotes: {
        en: ['Iconic Clark tartan cloth seats (GTI red, GTD grey, GTE blue) or Alcantara/Nappa leather in R/TCR.', 'Physical rotary climate dials and clean MQB ergonomics avoid the frustrating capacitive touch sliders of the Mk8.'],
        de: ['Legendärer Karo-Stoff (GTI rot, GTD grau, GTE blau) oder Alcantara/Nappa im R/TCR.', 'Echte Klima-Drehregler und klare MQB-Ergonomie ohne die fummeligen Touch-Leisten des Golf 8.'],
        ru: ['Фирменная клетка Clark (красная в GTI, серая в GTD, синяя в GTE) или алькантара/кожа Nappa в R/TCR.', 'Физические крутилки климата и понятная эргономика MQB без спорных сенсорных ползунков Mk8.']
      },
      cabinByPowertrain: {
        petrol: { en: 'Red GTI stitching (or blue R accents), flat-bottom leather/Alcantara wheel, and crisp golf-ball manual shifter.', de: 'Rote GTI-Nähte (bzw. blaue R-Akzente), abgeflachtes Sportlenkrad und legendärer Golfball-Schaltknauf.', ru: 'Красная прострочка GTI (или синие акценты R), скошенный руль и фирменный набалдашник МКПП.' },
        diesel: { en: 'Grey-stitched Clark tartan sports seats with subtle GTD badging and motorway-quiet refinement.', de: 'Grauer Karo-Stoff, dezente GTD-Plaketten und ruhige Langstrecken-Dämmung.', ru: 'Спортивные кресла в серой клетке GTD и тихий салон для дальних поездок.' },
        hybrid: { en: 'Blue GTE stitching, dedicated E-Mode button, and hybrid power/charge gauge cluster.', de: 'Blaue GTE-Kontrastnähte, eigene E-Mode-Taste und Hybrid-Leistungsanzeige im Tacho.', ru: 'Синяя строчка GTE, кнопка E-Mode и гибридная шкала мощности на приборной панели.' }
      },
      faceliftUpgrades: {
        en: ['2017 Mk7.5 refresh introduced full-LED headlights with twin angular DRLs, dynamic LED rear indicators, larger Discover Pro glass infotainment, and optional Virtual Cockpit.', 'Mechanical upgrades included the wet 7-speed DQ381 DSG, 245 HP Performance / 310 HP R calibrations, and Front Assist AEB.'],
        de: ['Das Facelift 2017 (Mk7.5) brachte Voll-LED-Scheinwerfer mit Doppel-Tagfahrlicht, dynamische Blinker hinten, größere Glas-Infotainments und optionales Digital Cockpit.', 'Technisch folgten das nasse 7-Gang-DSG (DQ381), 245 PS Performance / 310 PS R und Front Assist Notbremsassistent.'],
        ru: ['Рестайлинг Mk7.5 (2017) принёс полностью светодиодные фары с двойными ДХО, динамические поворотники сзади, стеклянную мультимедиа и цифровую приборку.', 'По технике появились мокрый 7-DSG (DQ381), версии GTI Performance 245 л.с. / Golf R 310 л.с. и автоторможение Front Assist.']
      }
    }
  }
});
