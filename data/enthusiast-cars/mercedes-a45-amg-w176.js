// AutoDuel Enthusiast Vehicle Definition — 2013-2018 Mercedes-AMG A 45 (W176)
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'mercedes-a45-amg-w176',
    number: '09',
    carType: 'hot-hatch',
    gridOrder: 9,
    gridLabel: 'Mercedes-AMG A 45 (W176)',
    yearMake: '2013-2018 MERCEDES-BENZ',
    shortTitle: 'A 45 AMG (W176)',
    fullName: '2013-2018 Mercedes-AMG A 45 (W176)',
    rarityClass: 'rarity-epic',
    drivetrain: 'AWD',
    image: 'assets/mercedes-a45-amg-w176.webp',
    defaultEngineId: 'a45-amg-m133-381',
    productionSite: {
      country: 'DE',
      en: 'Germany (Rastatt · Engine: Affalterbach)',
      de: 'Deutschland (Rastatt · Motor: Affalterbach)',
      ru: 'Германия (Раштатт · Двигатель: Аффальтербах)'
    },
    sharedSpecs: {
      engineName: '2.0L Hand-Built Turbo (M133)',
      forcedInduction: '@twinTurbo',
      injection: '@direct',
      clutchDmf: '@dualClutchWet',
      driveline: 'AWD · AMG 4MATIC (Mech. Front LSD Opt.)',
      timingDrive: '@chain',
      realWorldFuel: '9.2–10.4 L/100km',
      kerbWeight: '1,555 kg',
      powerToWeight: '4.08 kg/HP',
      sprint0100: '4.2 s',
      quarterMile: '12.5 s @ 179 km/h',
      sprint100200: '10.8 s',
      topSpeed: '250 km/h',
      peakTorque: '475 Nm',
      redlineRpm: '6,700 rpm · Turbo',
      gearbox: 'AMG SPEEDSHIFT DCT-7',
      shiftFeel: { en: 'Instant Dual-Clutch Paddles', de: 'Blitzschnelle Schaltwippen', ru: 'Молниеносные лепестки DCT-7' },
      exhaustNote: { en: 'Deep Valved Turbo Bark', de: 'Kerniger Klappenauspuff', ru: 'Глубокий басовитый выхлоп AMG' },
      chassisFeel: { en: 'All-Weather Hyper-Hatch Grip', de: 'Sattes Allwetter-Sportfahrwerk', ru: 'Цепкое всепогодное шасси' },
      steeringRack: { en: 'Direct AMG Speed-Sensitive', de: 'Direkte AMG-Sportlenkung', ru: 'Острая рейка AMG' },
      braking1000: '~34.0 m',
      brakeSetup: { en: '350 mm 4-Piston AMG Perforated', de: '350 mm 4-Kolben AMG gelocht', ru: '350 мм 4-поршневые AMG' },
      tractionDiff: { en: '4MATIC + Mech. Front LSD (Opt. FL)', de: '4MATIC + Vorderachs-Sperre (opt. FL)', ru: '4MATIC + блокировка спереди (опц. FL)' },
      trackCooling: { en: 'Auxiliary Oil & Charge Coolers', de: 'Zusatz-Öl- & Ladeluftkühler', ru: 'Доп. охлаждение масла и наддува' },
      driverAidsOff: { en: '3-Stage ESP w/ Full Off', de: '3-Stufen-ESP komplett aus', ru: '3-режимная ESP (полное откл.)' },
      cabinMaterials: { en: 'Recaro AMG Buckets (Opt.) / Dinamica', de: 'AMG-Schalensitze (opt.) / Dinamica', ru: 'Ковши AMG (опц.) / Dinamica' },
      bespokeHardware: { en: 'Closed-Deck Block · Forged Internals', de: 'Closed-Deck-Block · Schmiedekolben', ru: 'Блок closed-deck · Ковка с завода' },
      stage1Gain: '425 HP · 530 Nm',
      maxStageHp: '560+ HP (Stage 4)',
      internalsLimit: '~550 Nm Stock Clutch / ~600 Nm Rods',
      aftermarketSupport: { en: 'Huge EU & UK AMG Ecosystem', de: 'Starkes EU- & UK-Tuningangebot', ru: 'Большой рынок тюнинга AMG' },
      knownWeakPoints: { en: 'Early 2013–14 turbo & DCT-7 heat', de: 'Früher Turbo (13–14) & DCT-Hitze', ru: 'Ранняя турбина (13–14) и нагрев DCT' },
      trackConsumables: { en: '19" UHP Tyres · 350 mm Pads', de: '19"-Sportreifen · 350-mm-Beläge', ru: 'Шины 19" UHP · Колодки 350 мм' },
      partsCostTier: { en: 'High AMG Running Tier', de: 'Hohes AMG-Kostenniveau', ru: 'Высокий уровень расходов AMG' },
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demNiche',
      rideTuning: { en: 'Firm AMG Ride Control (Opt. FL)', de: 'Straffes Ride Control (opt. FL)', ru: 'Жёсткий Ride Control (опц. FL)' },
      bootVolume: '341 L / 1,157 L'
    },
    engines: [
      {
        id: 'a45-amg-m133-381',
        isDefault: true,
        fuelType: 'petrol',
        hp: 381,
        fullName: '2015-2018 Mercedes-AMG A 45 4MATIC MoPf 2.0T',
        engineBadge: 'A 45 AMG • 381 HP',
        engineSubLabel: {
          en: 'M133 Closed-Deck FL • DCT-7 • 475 Nm',
          de: 'M133 Closed-Deck MoPf • DCT-7 • 475 Nm',
          ru: 'M133 Closed-Deck Рест. • DCT-7 • 475 Н·м'
        },
        originalMsrp: { en: '€51,050', de: '51.050 €', ru: '€51,050' },
        estUsedPrice: '€31,500',
        rarityLabel: { en: 'Hyper-Hatch Icon', de: 'Hyper-Hatch-Ikone', ru: 'Икона гипер-хэтчей' },
        perkLabel: { en: '4MATIC · 4.2 s · Mech. LSD Opt.', de: '4MATIC · 4,2 s · Sperre opt.', ru: '4MATIC · 4,2 с · Блокировка опц.' },
        remarkablePositives: {
          en: [
            'Blistering 4.2 s AWD launch grip in wet or dry conditions',
            'Hand-built closed-deck M133 with forged factory internals',
            'Shorter facelift DCT-7 gears transform 100–200 pace',
            'Optional mechanical front LSD sharpens corner exits',
            'Strong collector demand for unmodified facelift cars'
          ],
          de: [
            'Brachiale 4,2 s Allrad-Traktion bei jedem Wetter',
            'Handgebauter Closed-Deck-M133 mit Schmiede-Innereien',
            'Kürzeres Facelift-DCT-7 stärkt 100–200-Durchzug',
            'Optionale mechanische Vorderachs-Sperre am Kurvenausgang',
            'Hohe Sammler-Nachfrage nach originalen Facelift-Autos'
          ],
          ru: [
            'Ураганный старт 4,2 с на полном приводе в любую погоду',
            'Ручной closed-deck M133 с кованой поршневой с завода',
            'Короткие передачи DCT-7 рестайлинга улучшают 100–200',
            'Опциональная блокировка спереди ускоряет выход из поворота',
            'Высокий спрос на стоковые рестайлинговые машины'
          ]
        },
        notableNegatives: {
          en: [
            'High-cost AMG brakes, 19" tyres, and 50k DCT/4MATIC fluids',
            'Less playful rear-bias than later W177 A 45 S',
            'Understeers at the limit without mechanical front LSD',
            'Firm suspension and exhaust drone on long trips',
            'Abused or remapped examples demand strict pre-buy checks'
          ],
          de: [
            'Teure AMG-Bremsen, 19"-Reifen & 50-Tkm-DCT/4MATIC-Öle',
            'Weniger heckbetont als der spätere W177 A 45 S',
            'Untersteuert am Limit ohne mechanische Vorderachs-Sperre',
            'Straffes Sportfahrwerk und Auspuff-Dröhnen auf Langstrecke',
            'Hohes Risiko bei unklar gechippten Gebrauchtwagen'
          ],
          ru: [
            'Дорогие тормоза AMG, шины 19" и масла DCT/4MATIC раз в 50к',
            'Менее азартный задний баланс, чем у нового W177 A 45 S',
            'Склонность к сносу без передней механической блокировки',
            'Жёсткая подвеска и гул выхлопа на дальняке',
            'Много машин после чипа — нужна тщательная диагностика'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 381,
            nm: 475,
            sprint0100: '4.2 s',
            sprint100200: '10.8 s',
            quarterMile: '12.5 s @ 179 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory MoPf M133 calibration, 1.8 bar twin-scroll turbo, DCT-7', de: 'Serienstand MoPf M133, 1,8 bar Twin-Scroll-Turbo, DCT-7', ru: 'Сток M133 рестайлинг, турбина 1,8 бар, DCT-7' },
            notes: { en: 'Supercar-quick out of the box with full Mercedes warranty pedigree.', de: 'Ab Werk auf Supersport-Niveau und voll alltagstauglich.', ru: 'Готов к быстрому темпу прямо с завода.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 425,
            nm: 530,
            sprint0100: '3.9 s',
            sprint100200: '9.4 s',
            quarterMile: '12.0 s @ 186 km/h',
            estCost: '€950–€1,400',
            riskTier: 'safe',
            mods: { en: 'ECU + TCU software remap (98+ RON fuel)', de: 'ECU- + DCT-Getriebesoftware (98+ Oktan)', ru: 'Прошивка ЭБУ и DCT-7 (АИ-98/100)' },
            notes: { en: 'Best value upgrade — unlocks sub-4 s launches with stock hardware.', de: 'Bestes Preis-Leistungs-Plus — unter 4 s mit Serienteilen.', ru: 'Лучшее соотношение цены и прироста — быстрее 4 с на стоке.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 455,
            nm: 560,
            sprint0100: '3.7 s',
            sprint100200: '8.5 s',
            quarterMile: '11.7 s @ 192 km/h',
            estCost: '€3,200–€4,800',
            riskTier: 'moderate',
            mods: { en: 'High-flow downpipe + intake + charge-cooler upgrade + Stage 2 map', de: 'Sport-Downpipe + Ansaugung + Ladeluftkühler + Stage 2', ru: 'Даунпайп + впуск + охлаждение наддува + Stage 2' },
            notes: { en: 'Strong Autobahn pace; stay gentle on torque spike to preserve DCT clutches.', de: 'Starker Autobahn-Durchzug; Drehmoment sauber für DCT begrenzen.', ru: 'Мощная тяга на трассе; важно беречь сцепления DCT.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 505,
            nm: 600,
            sprint0100: '3.5 s',
            sprint100200: '7.4 s',
            quarterMile: '11.2 s @ 201 km/h',
            estCost: '€8,500–€12,000',
            riskTier: 'high',
            mods: { en: 'Hybrid turbo + uprated HPFP/injectors + Stage 3 DCT clutch pack', de: 'Hybrid-Turbo + HPFP/Injektoren + verstärkte DCT-Kupplung', ru: 'Гибридная турбина + ТНВД/форсунки + усиленное сцепление DCT' },
            notes: { en: 'Approaches stock engine limit; upgraded cooling and 5k oil changes mandatory.', de: 'Nahe am Serienblock-Limit; Zusatzkühlung und 5-Tkm-Ölwechsel Pflicht.', ru: 'Предел стокового блока; нужно доп. охлаждение и масло раз в 5к.' }
          },
          {
            id: 'stage4',
            label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' },
            hp: 560,
            nm: 640,
            sprint0100: '3.3 s',
            sprint100200: '6.6 s',
            quarterMile: '10.8 s @ 210 km/h',
            estCost: '€16,000–€24,000',
            riskTier: 'extreme',
            mods: { en: 'Forged pistons/rods + big turbo kit + built DCT-7 + coilovers & BBK', de: 'Schmiedemotor + Big-Turbo + DCT-7-Aufbau + Gewinde & BBK', ru: 'Ковка + биг-турбо + усиленная DCT-7 + подвеска и тормоза' },
            notes: { en: '10-second street weapon built strictly by specialist AMG tuners.', de: '10-Sekunden-Projekt ausschließlich für erfahrene AMG-Spezialisten.', ru: 'Проект из 10 секунд только от профильных AMG-мастерских.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 9.2, badges: { en: ['4.2s 0–100 km/h', '12.5s 1/4 Mile'], de: ['4,2s 0–100 km/h', '12,5s 1/4 Meile'], ru: ['4,2с до 100', '12,5с квотер'] } },
          throttlePowerband: { score: 8.6, badges: { en: ['475 Nm Twin-Scroll'], de: ['475 Nm Twin-Scroll'], ru: ['475 Н·м Twin-Scroll'] } },
          gearboxEngagement: { score: 8.4, badges: { en: ['Faster FL DCT-7'], de: ['Schnelles FL DCT-7'], ru: ['Быстрый DCT-7 FL'] } },
          exhaustSoundCharacter: { score: 8.7, badges: { en: ['Deep Turbo Bark'], de: ['Satter Turbo-Klang'], ru: ['Сочный выхлоп'] } },
          corneringBalanceGrip: { score: 8.8, badges: { en: ['4MATIC + LSD Opt.'], de: ['4MATIC + Sperre'], ru: ['4MATIC + блок'] } },
          steeringFeedback: { score: 7.9, badges: { en: ['Direct AMG Rack'], de: ['Direkte Lenkung'], ru: ['Острый руль'] } },
          brakingTrackFade: { score: 8.5, badges: { en: ['350mm AMG Discs'], de: ['350mm AMG-Bremse'], ru: ['Диски 350 мм AMG'] } },
          trackHardwareCooling: { score: 8.2, badges: { en: ['Aux Oil Cooler'], de: ['Zusatz-Ölkühler'], ru: ['Доп. маслокулер'] } },
          rawnessAnalogFeel: { score: 7.6, badges: { en: ['Brutal Boost Punch'], de: ['Brachialer Schub'], ru: ['Резкий подхват'] } },
          drivingPositionCockpit: { score: 8.4, badges: { en: ['Recaro Buckets Opt.'], de: ['AMG-Sitze opt.'], ru: ['Ковши AMG опц.'] } },
          presenceSpecialness: { score: 8.9, badges: { en: ['Hand-Built M133'], de: ['Affalterbach-Plakette'], ru: ['Ручная сборка'] } },
          powerGainsPotential: { score: 8.7, badges: { en: ['+44 HP Stage 1'], de: ['+44 PS Stage 1'], ru: ['+44 л.с. Stage 1'] } },
          internalsHeadroom: { score: 8.5, badges: { en: ['Closed-Deck Forge'], de: ['Closed-Deck Serie'], ru: ['Ковка с завода'] } },
          aftermarketEcosystem: { score: 8.3, badges: { en: ['Strong EU Support'], de: ['Großer EU-Markt'], ru: ['Широкий рынок'] } },
          enthusiastReliability: {
            score: 7.4,
            badges: { en: ['Stout / 10k Oil Rule'], de: ['Robust / 10-Tkm-Öl'], ru: ['Крепкий / масло 10к'] },
            dossier: {
              en: {
                headline: 'Affalterbach Closed-Deck M133 — Thrives on Stock Maps & 10k Oil Intervals',
                strengths: ['Sand-cast closed-deck block and forged internals handle serious boost when properly warmed up.'],
                watchouts: ['High specific output punishes skipped oil changes, cheap fuel, and aggressive uncooled launches.'],
                beforeYouBuy: ['Verify unmodified ECU and 10,000 km 5W-40 oil records', 'Check 50,000 km DCT-7 dual-filter and 4MATIC rear diff oil invoices', 'Inspect turbo oil lines and front brake rotors for track heat'],
                trackAndTuningNotes: ['Flush brake fluid to DOT 4 Racing and upgrade pads before spirited circuit laps', 'Keep DCT-7 oil fresh every 35k–45k km on tuned or tracked examples']
              },
              de: {
                headline: 'Affalterbach Closed-Deck-M133 — braucht Serien-Software & 10-Tkm-Öl',
                strengths: ['Closed-Deck-Block und Schmiede-Innereien stecken hohen Ladedruck souverän weg.'],
                watchouts: ['191 PS/Liter verzeihen weder überzogene Ölwechsel noch Billig-Sprit oder häufige Kalt-Starts.'],
                beforeYouBuy: ['Serienzustand und 10-Tkm-Ölwechsel (5W-40) belegen lassen', 'Belege für DCT-7-Öl/Doppelfilter und 4MATIC-Hinterachsöl prüfen', 'Turbo-Ölleitungen und Bremsscheiben auf Hitzerisse checken'],
                trackAndTuningNotes: ['Vor Fahrten auf der Rennstrecke auf DOT 4 Racing und Sportbeläge wechseln', 'Bei Tuning-Fahrzeugen DCT-7-Öl alle 35–45 Tkm erneuern']
              },
              ru: {
                headline: 'Блок closed-deck M133 — любит сток и замену масла каждые 10к',
                strengths: ['Закрытая рубашка блока и ковка уверенно держат высокий наддув.'],
                watchouts: ['191 л.с. с литра не прощают пропусков масла, плохого бензина и частых стартов на холодную.'],
                beforeYouBuy: ['Сверить заводскую прошивку и масло 5W-40 каждые 10 тыс. км', 'Проверить счета за масло/2 фильтра DCT-7 и 4MATIC', 'Осмотреть маслоподачу турбины и тормозные диски'],
                trackAndTuningNotes: ['Перед выездом на трек залить DOT 4 Racing и поставить спорт-колодки', 'На тюнинге менять масло DCT-7 каждые 35–45 тыс. км']
              }
            }
          },
          consumablesPartsCost: {
            score: 5.2,
            badges: { en: ['High AMG Bills'], de: ['Hohe AMG-Kosten'], ru: ['Дорогие запчасти'] },
            repairGuide: {
              routine: [{ action: { en: '10k oil (5W-40) & 50k DCT-7/4MATIC fluid', de: '10-Tkm-Öl & 50-Tkm-DCT/4MATIC-Service', ru: 'Масло 10к и жидкости DCT-7/4MATIC' }, when: { en: '10,000 / 50,000 km', de: '10.000 / 50.000 km', ru: '10 000 / 50 000 км' }, cost: '€620–€880' }],
              critical: [{ action: { en: 'Turbo wastegate / water pump & thermostat', de: 'Turbo-Wastegate / Wasserpumpe & Thermostat', ru: 'Вестгейт турбины / помпа и термостат' }, when: { en: '80,000–140,000 km', de: '80.000–140.000 km', ru: '80–140 тыс. км' }, cost: '€1,200–€2,600', risk: { en: 'Boost loss or overheating', de: 'Druckverlust oder Überhitzung', ru: 'Потеря наддува или перегрев' }, damage: '€4,500+' }]
            }
          },
          collectorResaleValue: { score: 8.9, badges: { en: ['Original Hyper-Hatch'], de: ['Ur-Hyper-Hatch'], ru: ['Первый гипер-хэтч'] } },
          weekendDailyUsability: { score: 7.7, badges: { en: ['5-Door AWD Hatch'], de: ['5-Türer Allrad'], ru: ['5-дверный AWD'] } }
        }
      },
      {
        id: 'a45-amg-m133-360',
        isDefault: false,
        fuelType: 'petrol',
        hp: 360,
        fullName: '2013-2015 Mercedes-AMG A 45 4MATIC 2.0T',
        engineBadge: 'A 45 AMG • 360 HP',
        engineSubLabel: {
          en: 'M133 Closed-Deck Pre-FL • DCT-7 • 450 Nm',
          de: 'M133 Closed-Deck Vor-MoPf • DCT-7 • 450 Nm',
          ru: 'M133 Closed-Deck Дорест. • DCT-7 • 450 Н·м'
        },
        originalMsrp: { en: '€49,680', de: '49.680 €', ru: '€49,680' },
        estUsedPrice: '€25,900',
        rarityLabel: { en: 'Original A 45', de: 'Ur-A-45', ru: 'Первый A 45' },
        perkLabel: { en: 'Lower Entry • 4.6 s AWD', de: 'Günstiger Einstieg · 4,6 s', ru: 'Доступный вход · 4,6 с' },
        remarkablePositives: {
          en: [
            'Significantly lower purchase price than facelift 381 HP',
            'Still blasts 0–100 km/h in 4.6 s with AWD traction',
            'Same hand-built closed-deck M133 core as later MoPf',
            'Raw exhaust tone with optional Performance exhaust',
            'Huge Stage 1 gain closes gap to facelift immediately'
          ],
          de: [
            'Deutlich günstiger als das 381-PS-Facelift',
            'Sprintet in starken 4,6 s auf 100 km/h mit 4MATIC',
            'Identischer handgebauter Closed-Deck-M133-Block',
            'Rauer Sound mit Performance-Abgasanlage',
            'Stage 1 schließt die Lücke zum Facelift sofort'
          ],
          ru: [
            'Заметно дешевле рестайлинга на 381 л.с.',
            'Разгон 4,6 с до 100 км/ч на полном приводе',
            'Тот же ручной блок closed-deck M133',
            'Грубый живой звук с выхлопом Performance',
            'Stage 1 сразу догоняет рестайлинг'
          ]
        },
        notableNegatives: {
          en: [
            'Early 2013–2014 turbo bearings are a known watch-out',
            'Harsher non-adaptive suspension over broken roads',
            'No mechanical front LSD option or shorter FL gears',
            'Older NTG 4.5 infotainment without CarPlay/Android Auto',
            'Same high AMG fuel, brake, and 19" tyre costs'
          ],
          de: [
            'Frühe Turbolader-Lager (2013–2014) genau prüfen',
            'Härteres Serienfahrwerk ohne adaptives Ride Control',
            'Ohne mechanische Sperre und kürzere FL-Übersetzung',
            'Älteres NTG 4.5 ohne CarPlay / Android Auto',
            'Gleiche hohe AMG-Kosten für Sprit, Bremse & Reifen'
          ],
          ru: [
            'Ранние турбины 2013–2014 гг. требуют проверки',
            'Жёстче на плохих дорогах без Ride Control',
            'Нет опции передней блокировки и коротких передач FL',
            'Старая NTG 4.5 без CarPlay / Android Auto',
            'Такие же высокие расходы на АИ-98, тормоза и шины'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 360,
            nm: 450,
            sprint0100: '4.6 s',
            sprint100200: '11.8 s',
            quarterMile: '12.9 s @ 174 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory pre-FL M133, 1.8 bar twin-scroll turbo, DCT-7', de: 'Serienstand Vor-MoPf M133, 1,8 bar Turbo, DCT-7', ru: 'Сток дорестайлинг M133, турбина 1,8 бар, DCT-7' },
            notes: { en: 'Historic launch model that started the modern 400 HP hatch wars.', de: 'Historischer Ur-A-45 — starker Einstieg in die Hyper-Hatch-Welt.', ru: 'Исторический первый A 45, начавший гонку гипер-хэтчей.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 410,
            nm: 515,
            sprint0100: '4.1 s',
            sprint100200: '9.8 s',
            quarterMile: '12.2 s @ 183 km/h',
            estCost: '€950–€1,400',
            riskTier: 'safe',
            mods: { en: 'ECU + TCU software remap (98+ RON fuel)', de: 'ECU- + DCT-Software (98+ Oktan)', ru: 'Прошивка ЭБУ и DCT-7 (АИ-98/100)' },
            notes: { en: 'Inspect early turbocharger health before flashing Stage 1.', de: 'Vor Stage 1 Zustand des frühen Turboladers prüfen.', ru: 'Перед чипом проверьте состояние ранней турбины.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 445,
            nm: 550,
            sprint0100: '3.9 s',
            sprint100200: '8.8 s',
            quarterMile: '11.9 s @ 190 km/h',
            estCost: '€3,400–€5,000',
            riskTier: 'moderate',
            mods: { en: 'High-flow downpipe + intake + cooling + Stage 2 map', de: 'Downpipe + Ansaugung + Kühlung + Stage 2', ru: 'Даунпайп + впуск + охлаждение + Stage 2' },
            notes: { en: 'Strong upgrade path; many owners retrofit the updated facelift turbo.', de: 'Viele Fahrer rüsten dabei auf den haltbareren Facelift-Lader um.', ru: 'Многие владельцы сразу ставят обновлённую турбину FL.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 500,
            nm: 590,
            sprint0100: '3.6 s',
            sprint100200: '7.6 s',
            quarterMile: '11.3 s @ 199 km/h',
            estCost: '€9,000–€12,500',
            riskTier: 'high',
            mods: { en: 'Hybrid turbo + uprated fueling + reinforced DCT clutches', de: 'Hybrid-Turbo + Kraftstoffsystem + DCT-Kupplung', ru: 'Гибридная турбина + топливная + усиленная DCT' },
            notes: { en: 'Requires updated turbo core and disciplined 5k oil changes.', de: 'Überarbeiteter Lader und 5-Tkm-Ölwechsel zwingend nötig.', ru: 'Требует обновлённой турбины и замены масла раз в 5к.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 8.9, badges: { en: ['4.6s 0–100 km/h', '12.9s 1/4 Mile'], de: ['4,6s 0–100 km/h', '12,9s 1/4 Meile'], ru: ['4,6с до 100', '12,9с квотер'] } },
          throttlePowerband: { score: 8.3, badges: { en: ['450 Nm Twin-Scroll'], de: ['450 Nm Twin-Scroll'], ru: ['450 Н·м Twin-Scroll'] } },
          gearboxEngagement: { score: 8.0, badges: { en: ['DCT-7 Paddles'], de: ['DCT-7 Wippen'], ru: ['DCT-7 лепестки'] } },
          exhaustSoundCharacter: { score: 8.8, badges: { en: ['Raw Pre-FL Bark'], de: ['Rauer Vor-FL-Klang'], ru: ['Живой звук дорест.'] } },
          corneringBalanceGrip: { score: 8.4, badges: { en: ['4MATIC Grip'], de: ['4MATIC-Grip'], ru: ['Зацеп 4MATIC'] } },
          steeringFeedback: { score: 7.7, badges: { en: ['Direct AMG Rack'], de: ['Direkte Lenkung'], ru: ['Острый руль'] } },
          brakingTrackFade: { score: 8.4, badges: { en: ['350mm AMG Discs'], de: ['350mm AMG-Bremse'], ru: ['Диски 350 мм AMG'] } },
          trackHardwareCooling: { score: 7.9, badges: { en: ['Good Base Cooling'], de: ['Gute Kühlung'], ru: ['Хорошее охлаждение'] } },
          rawnessAnalogFeel: { score: 7.8, badges: { en: ['Raw Stiff Setup'], de: ['Ungefiltert straff'], ru: ['Жёсткий характер'] } },
          drivingPositionCockpit: { score: 8.2, badges: { en: ['Recaro Buckets Opt.'], de: ['AMG-Sitze opt.'], ru: ['Ковши AMG опц.'] } },
          presenceSpecialness: { score: 8.6, badges: { en: ['Original 2013 A 45'], de: ['Ur-A-45 2013'], ru: ['Первый A 45 2013'] } },
          powerGainsPotential: { score: 8.8, badges: { en: ['+50 HP Stage 1'], de: ['+50 PS Stage 1'], ru: ['+50 л.с. Stage 1'] } },
          internalsHeadroom: { score: 8.4, badges: { en: ['Closed-Deck Forge'], de: ['Closed-Deck Serie'], ru: ['Ковка с завода'] } },
          aftermarketEcosystem: { score: 8.3, badges: { en: ['Strong EU Support'], de: ['Großer EU-Markt'], ru: ['Широкий рынок'] } },
          enthusiastReliability: {
            score: 7.1,
            badges: { en: ['Check Early Turbo'], de: ['Turbo prüfen'], ru: ['Проверить турбину'] },
            dossier: {
              en: {
                headline: 'Original 360 HP M133 — Verify Early Turbo & DCT-7 Service Invoices',
                strengths: ['Same stout closed-deck aluminum core as the later 381 HP facelift.'],
                watchouts: ['Early 2013–2014 twin-scroll turbo bearings wore faster than updated facelift cores.'],
                beforeYouBuy: ['Ask for documented turbo inspection/replacement proof', 'Verify 10k oil and 50k DCT-7/4MATIC fluid records', 'Inspect exhaust tips and intake pipes for oil film'],
                trackAndTuningNotes: ['Upgrade to DOT 4 Racing fluid and endurance pads before circuit sessions', 'Consider fitting the revised facelift turbo core before Stage 2+']
              },
              de: {
                headline: 'Ur-A-45 mit 360 PS — frühen Turbo & DCT-7 genau belegen lassen',
                strengths: ['Identischer stabiler Closed-Deck-Block wie im späteren 381-PS-Facelift.'],
                watchouts: ['Frühe Turbolader (2013–2014) zeigten häufiger Lagerspiel als überarbeitete Lader.'],
                beforeYouBuy: ['Belege zu Turbo-Check oder -Tausch anfordern', '10-Tkm-Öl und 50-Tkm-DCT/4MATIC-Service prüfen', 'Endrohre und Ladeluftrohre auf Ölfilm kontrollieren'],
                trackAndTuningNotes: ['Vor Fahrten auf der Rennstrecke DOT 4 Racing und Sportbeläge montieren', 'Vor Stage 2+ empfiehlt sich der haltbarere Facelift-Turbolader']
              },
              ru: {
                headline: 'Первый A 45 (360 л.с.) — проверьте раннюю турбину и сервис DCT-7',
                strengths: ['Тот же прочный блок closed-deck, что и на рестайлинге 381 л.с.'],
                watchouts: ['Ранние турбины 2013–2014 гг. чаще страдали люфтом подшипников.'],
                beforeYouBuy: ['Запросите документы о проверке или замене турбины', 'Проверьте масло 10к и сервис DCT-7/4MATIC раз в 50к', 'Осмотрите выхлоп и патрубки на следы масла'],
                trackAndTuningNotes: ['Перед трек-днями залейте DOT 4 Racing и поставьте спорт-колодки', 'Для Stage 2+ лучше установить обновлённую турбину FL']
              }
            }
          },
          consumablesPartsCost: {
            score: 5.0,
            badges: { en: ['High AMG Bills'], de: ['Hohe AMG-Kosten'], ru: ['Дорогие запчасти'] },
            repairGuide: {
              routine: [{ action: { en: '10k oil (5W-40) & 50k DCT-7/4MATIC fluid', de: '10-Tkm-Öl & 50-Tkm-DCT/4MATIC-Service', ru: 'Масло 10к и жидкости DCT-7/4MATIC' }, when: { en: '10,000 / 50,000 km', de: '10.000 / 50.000 km', ru: '10 000 / 50 000 км' }, cost: '€620–€880' }],
              critical: [{ action: { en: 'Early twin-scroll turbo bearing rebuild', de: 'Frühen Twin-Scroll-Turbo überholen', ru: 'Ремонт ранней турбины twin-scroll' }, when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, cost: '€1,600–€2,900', risk: { en: 'Shaft play or turbo failure', de: 'Wellenspiel oder Laderschaden', ru: 'Люфт вала или поломка турбины' }, damage: '€4,500+' }]
            }
          },
          collectorResaleValue: { score: 8.6, badges: { en: ['Original Launch Car'], de: ['Erster A 45'], ru: ['Первый выпуск'] } },
          weekendDailyUsability: { score: 7.4, badges: { en: ['5-Door AWD Hatch'], de: ['5-Türer Allrad'], ru: ['5-дверный AWD'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  paints: [
    { name: 'Mountaingrau Metallic', code: '787', hex: '#5a6168', glow: 'rgba(90, 97, 104, 0.24)', isDefault: true },
    { name: 'Kosmosschwarz Metallic', code: '191', hex: '#121418', glow: 'rgba(60, 68, 82, 0.22)' },
    { name: 'Polarweiß', code: '149', hex: '#f2f3f0', glow: 'rgba(242, 243, 240, 0.16)' },
    { name: 'Polarsilber Metallic', code: '761', hex: '#b8bfc7', glow: 'rgba(184, 191, 199, 0.18)' },
    { name: 'Jupiterrot', code: '589', hex: '#b31f24', glow: 'rgba(179, 31, 36, 0.22)' },
    { name: 'Südseeblau Metallic', code: '162', hex: '#1e6e9c', glow: 'rgba(30, 110, 156, 0.22)' },
    { name: 'Elbaitgrün Metallic', code: '175', hex: '#7ba62a', glow: 'rgba(123, 166, 42, 0.22)' },
    { name: 'Designo Mountaingrau Magno', code: '662', hex: '#4c5258', glow: 'rgba(76, 82, 88, 0.24)' }
  ],
  inDepth: {
    defaultEngineId: 'a45-amg-m133-381',
    defaultGroupKey: 'main',
    groups: {
      main: {
        verdict: {
          en: 'The original 4MATIC hyper-hatch that stunned the world in 2013 — closed-deck M133 engineering, blistering sub-4.2 s grip, and massive Stage 1–4 potential.',
          de: 'Der erste 4MATIC-Hyper-Hatch aus Affalterbach — Closed-Deck-M133, brachiale 4,2 s Allrad-Traktion und starkes Stage-1–4-Potenzial.',
          ru: 'Первый полноприводный гипер-хэтч из Аффальтербаха — блок closed-deck M133, 4,2 с до 100 и огромный потенциал Stage 1–4.'
        },
        stats: [{ source: 'AMG Community', value: 'Strong Block', note: 'Closed-deck M133 thrives on stock maps and 10k oil intervals.', tone: 'great' }],
        extendedChecks: {
          en: ['Verify unmodified ECU & 10k 5W-40 oil history', 'Check 50k DCT-7 dual-filter & 4MATIC diff oil invoices', 'Inspect early 2013–14 turbo & 350 mm brake rotors'],
          de: ['Serien-Software & 10-Tkm-Ölwechsel prüfen', '50-Tkm-DCT-7-Öl/Filter & 4MATIC-Öl checken', 'Frühen Turbo (13–14) & 350-mm-Bremsen kontrollieren'],
          ru: ['Сверить стоковую прошивку и масло раз в 10к', 'Проверить счета за DCT-7 и 4MATIC раз в 50к', 'Осмотреть турбину (13–14) и диски 350 мм']
        }
      }
    },
    engineCosts: {
      'a45-amg-m133-381': { group: 'main', avgFuelL100: 9.8, fuelPrice: 1.88, tax: 198, ins: 1390, service: 720 },
      'a45-amg-m133-360': { group: 'main', avgFuelL100: 9.6, fuelPrice: 1.88, tax: 194, ins: 1340, service: 700 }
    },
    trimsData: { trims: [], matrix: [] },
    marketData: {
      supplyDemand: { en: 'Scarce unmodified facelift supply in Germany.', de: 'Knappes Angebot an originalen Facelift-Autos in Deutschland.', ru: 'Дефицит стоковых рестайлингов на рынке Германии.' },
      sweetSpot: { en: 'Unmodified 2016–2018 MoPf with Dynamic Plus (front LSD + Ride Control) in Mountaingrau Metallic.', de: 'Originaler 2016–2018 MoPf mit Dynamic Plus in Mountaingrau Metallic.', ru: 'Стоковый рестайлинг 2016–2018 с Dynamic Plus в Mountaingrau Metallic.' },
      outlook3to5yr: { en: 'Firm collector floor as the first Affalterbach compact AMG.', de: 'Sehr stabiler Sammler-Restwert als erster Kompakt-AMG.', ru: 'Крепкий коллекционный уровень как первый компактный AMG.' }
    }
  }
});
