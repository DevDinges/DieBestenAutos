// AutoDuel Enthusiast Vehicle Data — peugeot-308-gti-t9
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'peugeot-308-gti-t9',
    number: '02',
    carType: 'hot-hatch',
    gridOrder: 2,
    gridLabel: '308 GTi',
    yearMake: '2015-2020 PEUGEOT',
    shortTitle: '308 GTi (T9)',
    fullName: '2015-2020 Peugeot 308 GTi (T9)',
    rarityClass: 'rarity-rare',
    drivetrain: 'FWD',
    image: 'assets/peugeot-308-gti-t9.webp',
    defaultEngineId: '1.6-thp-272',
    productionSite: {
      country: 'FR',
      en: 'France (Sochaux)',
      de: 'Frankreich (Sochaux)',
      ru: 'Франция (Сошо)'
    },
    sharedSpecs: {
      engineName: '1.6L THP 270 (EP6FDTR)',
      forcedInduction: '@turboPetrol',
      injection: '@injDirect',
      clutchDmf: '@clutchDmf',
      driveline: 'FWD · Torsen LSD',
      timingDrive: '@chain',
      realWorldFuel: '7.6–9.0 L/100km',
      kerbWeight: '1,205 kg',
      powerToWeight: '4.43 kg/HP',
      sprint0100: '6.0 s',
      quarterMile: '14.2 s @ 166 km/h',
      sprint100200: '15.2 s',
      topSpeed: '250 km/h',
      peakTorque: '330 Nm',
      redlineRpm: '6,800 rpm · Twin-Scroll Turbo',
      gearbox: '6-Speed Manual',
      shiftFeel: { en: 'Light Throw · Needs Smooth Gate', de: 'Leichte Gasse · Saubere Führung', ru: 'Лёгкий ход · Чёткое включение' },
      exhaustNote: { en: 'Twin-Exit · Crisp Pre-OPF Bark', de: 'Duplex-Anlage · Kernig (vor OPF)', ru: 'Раздвоенный выхлоп · Бодрый тембр' },
      chassisFeel: { en: 'Nimble & Supple Peugeot Sport', de: 'Agil & feinfühlig (Peugeot Sport)', ru: 'Лёгкое и собранное шасси Peugeot Sport' },
      steeringRack: { en: 'Compact 350 mm Wheel · Quick Rack', de: 'Kleines i-Cockpit-Lenkrad · Direkte Ratio', ru: 'Компактный руль 350 мм · Острая рейка' },
      braking1000: '~33.2 m',
      brakeSetup: { en: '380 mm Two-Piece Alcon 4-Pot', de: '380 mm zweiteilige Alcon 4-Kolben', ru: '380 мм составные Alcon 4-поршн.' },
      tractionDiff: { en: 'FWD · Mechanical Torsen LSD', de: 'FWD · Mechanische Torsen-Sperre', ru: 'FWD · Механическая блокировка Torsen' },
      trackCooling: { en: 'Forged Mahle Pistons + Oil Cooler', de: 'Mahle-Schmiedekolben + Ölkühler', ru: 'Кованые поршни Mahle + маслоохладитель' },
      driverAidsOff: { en: 'Full ESP Off Button', de: 'ESP komplett abschaltbar', ru: 'Полное отключение ESP' },
      cabinMaterials: { en: 'Alcantara Peugeot Sport Buckets', de: 'Alcantara-Schalensitze (Peugeot Sport)', ru: 'Ковши Alcantara Peugeot Sport' },
      bespokeHardware: { en: 'Torsen LSD · 380 mm Alcons · 1,205 kg', de: 'Torsen-Sperre · 380-mm-Alcon · 1.205 kg', ru: 'Torsen · Тормоза Alcon 380 мм · 1 205 кг' },
      stage1Gain: '300 HP · 390 Nm',
      maxStageHp: '360 HP (Stage 3)',
      internalsLimit: '~430–450 Nm Stock Rods (1.6L)',
      aftermarketSupport: { en: 'Focused EU Specialist Scene', de: 'Fokussierte EU-Spezialisten-Szene', ru: 'Узкий круг европейских тюнеров' },
      knownWeakPoints: { en: '380 mm Alcon Pistons · Carbon Valves', de: 'Alcon-Bremskolben · Einlass-Verkokung', ru: 'Закисание Alcon · Нагар на клапанах' },
      trackConsumables: { en: '235/35 R19 · 380 mm 2-Piece Alcon', de: '235/35 R19 · 380 mm Alcon', ru: '235/35 R19 · 380 мм Alcon' },
      partsCostTier: { en: 'High Front-Brake Consumable Cost', de: 'Hohe Vorderbrems-Kosten (Alcon)', ru: 'Дорогие передние тормоза Alcon' },
      valueRetention: '@retHigh',
      resaleDemand: '@demNiche',
      rideTuning: { en: 'Supple B-Road Compliance', de: 'Agil mit überraschendem Restkomfort', ru: 'Упругая и комфортная на серпантине' },
      bootVolume: '420 L / 1,228 L'
    },
    sharedDossierBreakdowns: {
      accelerationSpeed: {
        sprint0100: '@sprintDynamic',
        quarterMile: {
          specs: [
            { k: 'quarterMileVal', v: '14.2 s @ 166 km/h (Stock)' },
            { k: 'sprint100200Val', v: '15.2 s (Stock) / ~11.8 s (Stage 2)' }
          ],
          note: { en: 'Featherweight 1,205 kg mass gives strong low-gear punch despite 1.6L displacement.', de: 'Geringe 1.205 kg Leergewicht sorgen trotz 1,6 L Hubraum für spritzigen Antritt.', ru: 'Малая масса 1205 кг даёт резвый старт вопреки объёму 1.6 л.' }
        },
        sprint100200: {
          specs: [{ k: 'sprint100200Val', v: '15.2 s (Stock)' }, { k: 'topSpeedVal', v: '250 km/h' }],
          note: { en: 'Pulls briskly to 250 km/h limiter; 1.6L runs out of top-end breath earlier than 2.0L rivals.', de: 'Rennt flott in die 250-km/h-Begrenzung; obenherum etwas weniger Hubraum-Druck als 2.0L.', ru: 'Бодро упирается в 250 км/ч, но после 160 уступает 2.0-литровым конкурентам.' }
        }
      },
      corneringBalanceGrip: {
        kerbWeight: { specs: [{ k: 'kerbWeight', v: '1,205 kg' }], note: { en: 'Nearly 180 kg lighter than the Civic Type R FK2 — dances through tight B-road switchbacks.', de: 'Fast 180 kg leichter als der Civic Type R — extrem agil auf engen Kurven.', ru: 'Почти на 180 кг легче FK2 — невероятно лёгкий и живой в связках поворотов.' } },
        powerToWeight: { specs: [{ k: 'powerToWeightVal', v: '4.43 kg/HP (Stock) / 3.35 kg/HP (Stage 3)' }], note: { en: 'Matches 310 HP rivals in power-to-weight purely through low mass.', de: 'Erreicht dank Leichtbau das Leistungsgewicht von 310-PS-Rivalen.', ru: 'По удельной мощности в стоке не уступает 310-сильным соперникам.' } }
      },
      brakingTrackFade: {
        braking1000: '@brakingDistDynamic',
        brakeSetup: { specs: [{ k: 'discHardware', v: '380 mm Two-Piece Alcon 4-Piston' }], note: { en: 'Massive 380 mm discs stop like a supercar, though winter salt can seize caliper pistons.', de: 'Riesige 380-mm-Scheiben verzögern brachial, brauchen im Winter aber Bremskolben-Pflege.', ru: 'Огромные 380-мм диски тормозят феноменально, но требуют ухода после зимы.' } }
      },
      powerGainsPotential: {
        stage1Gain: { specs: [{ k: 'stageCeiling', v: '300 HP / 390 Nm (ECU Only)' }], note: { en: 'Solid +28 HP / +60 Nm from Stage 1 software.', de: 'Solide +28 PS / +60 Nm per Stage-1-Software.', ru: 'Уверенные +28 л.с. и +60 Н·м от Stage 1.' } },
        maxStageHp: { specs: [{ k: 'stageCeiling', v: '360 HP (Stage 3 Hybrid Turbo)' }], note: { en: '1.6L displacement caps realistic street builds around 350–360 HP.', de: '1,6 L Hubraum begrenzen sinnvolle Umbauten bei ca. 350–360 PS.', ru: 'Объём 1.6 л ограничивает разумный потолок на уровне 350–360 л.с.' } }
      },
      internalsHeadroom: {
        internalsLimit: { specs: [{ k: 'internalsLimitVal', v: '~430–450 Nm Stock Rods (1.6L)' }], note: { en: 'Forged Mahle pistons are strong, but 1.6L rods and clutch cap safe torque around 430 Nm.', de: 'Mahle-Schmiedekolben sind robust, aber Pleuel & Kupplung limitieren bei ca. 430 Nm.', ru: 'Кованые поршни Mahle крепкие, но шатуны и сцепление ограничивают момент около 430 Н·м.' } }
      }
    },
    engines: [
      {
        id: '1.6-thp-272',
        isDefault: true,
        fuelType: 'petrol',
        hp: 272,
        fullName: '2015-2018 Peugeot 308 GTi 270 (EP6FDTR)',
        engineBadge: '1.6L THP 270 • 272 HP',
        engineSubLabel: {
          en: 'EP6FDTR Forged Mahle Turbo • 6-MT • 330 Nm',
          de: 'EP6FDTR Turbo (Mahle-Kolben) • 6-Gang-Schaltgetriebe • 330 Nm',
          ru: 'EP6FDTR Турбо (поршни Mahle) • 6-ст. МКПП • 330 Н·м'
        },
        originalMsrp: { en: '€34,950', de: '34.950 €', ru: '€34,950' },
        estUsedPrice: '€18,400',
        rarityLabel: { en: 'Sleeper Hero', de: 'Geheimtipp', ru: 'Скрытый хит' },
        perkLabel: { en: '1,205 kg · Torsen LSD · 380mm Alcons', de: '1.205 kg · Torsen-Sperre · 380mm Alcon', ru: '1205 кг · Torsen · 380мм Alcon' },
        remarkablePositives: {
          en: [
            '1,205 kg kerb weight and 6.0s 0–100',
            'Torsen LSD and nimble Peugeot Sport chassis',
            '380 mm two-piece Alcon 4-pot brakes',
            'Stage 1 ECU adds 28 HP and 60 Nm',
            'Forged Mahle pistons with factory oil cooler',
            'Supple B-road ride and 420 L boot'
          ],
          de: [
            '1.205 kg Leergewicht und 6,0 s auf 100',
            'Torsen-Sperre und agiles Peugeot-Sport-Fahrwerk',
            'Zweiteilige 380-mm-Alcon-4-Kolben-Bremse',
            'Stage-1-Software bringt 300 PS und 390 Nm',
            'Mahle-Schmiedekolben samt eigenem Ölkühler',
            'Feinfühlig auf Landstraßen, 420 L Kofferraum'
          ],
          ru: [
            'Масса 1 205 кг и 6,0 с до 100 км/ч',
            'Самоблок Torsen и острое шасси Peugeot Sport',
            'Составные 380-мм тормоза Alcon 4-поршня',
            'Прошивка Stage 1 даёт 300 л.с. и 390 Н·м',
            'Кованые поршни Mahle и штатный маслокулер',
            'Комфорт на серпантине и багажник 420 л'
          ]
        },
        notableNegatives: {
          en: [
            '1.6L loses top-end punch above 160 km/h',
            'Tiny i-Cockpit wheel obscures instrument dials',
            '1.6L rods and clutch cap torque at 430 Nm',
            'Intake carbon buildup and seizing Alcon pistons',
            'Costly 380 mm Alcon rotors and 19-inch tyres',
            'Touchscreen-only climate and tight rear legroom'
          ],
          de: [
            '1,6-Liter-Motor verliert über 160 km/h Luft',
            'Kleines i-Cockpit-Lenkrad verdeckt den Tacho',
            '1,6L-Pleuel und Kupplung begrenzen bei 430 Nm',
            'Einlass-Verkokung und festfressende Alcon-Kolben',
            'Teure 380-mm-Alcon-Scheiben und 19-Zoll-Reifen',
            'Klima nur per Touchscreen und knapper Fond'
          ],
          ru: [
            'Мотор 1.6 сдувается на высокой скорости за 160',
            'Маленький руль i-Cockpit перекрывает приборы',
            'Шатуны 1.6 и сцепление держат до 430 Н·м',
            'Нагар на клапанах и закисание поршней Alcon',
            'Дорогие роторы Alcon 380 мм и шины R19',
            'Климат только с экрана и тесный задний ряд'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 272,
            nm: 330,
            sprint0100: '6.0 s',
            sprint100200: '15.2 s',
            quarterMile: '14.2 s @ 166 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory Peugeot Sport calibration, Torsen LSD, 380 mm Alcons', de: 'Serien-Abstimmung Peugeot Sport, Torsen, 380-mm-Alcon', ru: 'Заводская настройка Peugeot Sport, Torsen, Alcon 380 мм' },
            notes: { en: 'Already runs 1.5 bar boost from factory.', de: 'Läuft bereits ab Werk mit hohem 1,5-bar-Ladedruck.', ru: 'С завода уже настроен на высокий наддув 1.5 бар.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 300,
            nm: 390,
            sprint0100: '5.7 s',
            sprint100200: '13.2 s',
            quarterMile: '13.7 s @ 173 km/h',
            estCost: '€650–€900',
            riskTier: 'safe',
            mods: { en: 'ECU remap (98+ RON mandatory)', de: 'ECU-Softwareoptimierung (98+ Oktan Pflicht)', ru: 'Прошивка ЭБУ (строго АИ-98/100)' },
            notes: { en: 'Noticeable mid-range torque bump with stock reliability.', de: 'Spürbar mehr Drehmoment in der Mitte auf Serien-Hardware.', ru: 'Приятная прибавка тяги в середине на стоке.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 325,
            nm: 420,
            sprint0100: '5.4 s',
            sprint100200: '11.8 s',
            quarterMile: '13.4 s @ 178 km/h',
            estCost: '€2,400–€3,200',
            riskTier: 'moderate',
            mods: { en: 'Larger intercooler + 200-cell downpipe + intake + Stage 2 map', de: 'Größerer Ladeluftkühler + 200-Zeller-Downpipe + Ansaugung + Map', ru: 'Интеркулер + спорт-даунпайп + впуск + прошивка Stage 2' },
            notes: { en: 'Practical upper limit for the stock EP6FDTR turbo & rods.', de: 'Sinnvolle Obergrenze für Serienlader und Serienpleuel.', ru: 'Разумный предел для штатной турбины и шатунов.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 360,
            nm: 450,
            sprint0100: '5.1 s',
            sprint100200: '10.3 s',
            quarterMile: '12.9 s @ 186 km/h',
            estCost: '€6,000–€8,500',
            riskTier: 'built',
            mods: { en: 'Hybrid turbo + forged connecting rods + uprated clutch + Stage 2 bolt-ons', de: 'Hybrid-Lader + Schmiedepleuel + Sportkupplung + Hardware', ru: 'Гибридная турбина + кованые шатуны + спорт-сцепление' },
            notes: { en: 'Requires forged rods; Stage 4 big-turbo builds are rare on 1.6L.', de: 'Erfordert Schmiedepleuel; Stage-4-Umbauten sind beim 1,6L selten.', ru: 'Требует кованых шатунов; Stage 4 на базе 1.6 л почти не строят.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 7.7, badges: { en: ['6.0s 0–100', '14.2s 1/4 Mile'], de: ['6,0s 0–100', '14,2s 1/4 Meile'], ru: ['6.0с 0–100', '14.2с квотер'] } },
          throttlePowerband: { score: 7.6, badges: { en: ['Twin-Scroll', '330 Nm'], de: ['Twin-Scroll', '330 Nm'], ru: ['Твин-скролл', '330 Н·м'] } },
          gearboxEngagement: { score: 7.4, badges: { en: ['6-MT', 'Longer Throw'], de: ['6-MT', 'Längerer Weg'], ru: ['6-МКПП', 'Средний ход'] } },
          exhaustSoundCharacter: { score: 7.3, badges: { en: ['Pre-OPF Bark'], de: ['Kerniger Klang'], ru: ['Бодрый выхлоп'] } },
          corneringBalanceGrip: { score: 8.8, badges: { en: ['1,205 kg', 'Torsen LSD'], de: ['1.205 kg', 'Torsen-Sperre'], ru: ['1205 кг', 'Самоблок Torsen'] } },
          steeringFeedback: { score: 8.3, badges: { en: ['Agile Front End'], de: ['Sehr agil vorn'], ru: ['Острый передок'] } },
          brakingTrackFade: { score: 8.7, badges: { en: ['380mm Alcon 4-Pot'], de: ['380mm Alcon 4-Kolben'], ru: ['380мм Alcon 4-поршня'] } },
          trackHardwareCooling: { score: 8.0, badges: { en: ['Torsen LSD', 'Forged Pistons'], de: ['Torsen', 'Schmiedekolben'], ru: ['Torsen', 'Кованые поршни'] } },
          rawnessAnalogFeel: { score: 8.1, badges: { en: ['Light & Playful'], de: ['Leicht & verspielt'], ru: ['Лёгкий и живой'] } },
          drivingPositionCockpit: { score: 7.9, badges: { en: ['i-Cockpit + Buckets'], de: ['i-Cockpit + Schalen'], ru: ['i-Cockpit + ковши'] } },
          presenceSpecialness: { score: 7.8, badges: { en: ['Sleeper Stance'], de: ['Dezenter Wolf'], ru: ['Скрытый спорткар'] } },
          powerGainsPotential: { score: 6.8, badges: { en: ['360 HP Max Stg 3'], de: ['360 PS Max Stg 3'], ru: ['Потолок 360 л.с.'] } },
          internalsHeadroom: { score: 6.4, badges: { en: ['1.6L ~430 Nm Limit'], de: ['1,6L ~430 Nm Limit'], ru: ['Лимит 1.6л ~430 Н·м'] } },
          aftermarketEcosystem: { score: 6.6, badges: { en: ['Niche EU Tuners'], de: ['Kleine Szene'], ru: ['Узкий рынок'] } },
          enthusiastReliability: {
            score: 7.4,
            badges: { en: ['Mahle Pistons', 'Oil Every 10k'], de: ['Mahle-Kolben', '10-Tkm-Öl'], ru: ['Поршни Mahle', 'ТО 10 тыс.'] },
            dossier: {
              en: {
                headline: 'Forged Mahle internals hold up well when fed 98 RON & 10,000 km oil changes',
                strengths: ['Late EP6FDTR fixes early Prince timing-chain flaws', 'Light 1,205 kg weight reduces stress on suspension & tyres'],
                watchouts: ['380 mm Alcon pistons seize if winter road salt is ignored', 'Direct-injection carbon buildup around 80–100k km'],
                beforeYouBuy: ['Check 380 mm Alcon rotors for thickness & free-moving pistons', 'Verify 8,000–10,000 km oil service stamps', 'Test i-Cockpit driving position & wheel sightlines'],
                trackAndTuningNotes: ['Never run 95 RON fuel — high 1.5-bar factory boost demands 98+ RON', 'Stage 2 (~325 HP) is the sweet spot before 1.6L rods need upgrading']
              },
              de: {
                headline: 'Geschmiedete Mahle-Kolben mit Pflicht zu 98 Oktan & 10.000-km-Ölwechseln',
                strengths: ['Später EP6FDTR behebt frühe THP-Steuerkettenprobleme', 'Geringe 1.205 kg Masse schont Reifen und Fahrwerk'],
                watchouts: ['380-mm-Alcon-Kolben neigen im Winter zu Korrosion', 'Direkteinspritzer-Verkokung ab ca. 80–100 Tkm'],
                beforeYouBuy: ['380-mm-Alcon-Scheiben und Freigängigkeit der Sättel prüfen', 'Kurze 8–10-Tkm-Ölwechsel im Scheckheft bestätigen', 'i-Cockpit-Sitzposition und Tacho-Ablesbarkeit testen'],
                trackAndTuningNotes: ['Ausschließlich 98+ Oktan tanken — der hohe Serien-Ladedruck verzeiht kein 95er Benzin', 'Stage 2 (~325 PS) bildet die vernünftige Grenze vor Pleuel-Umbauten']
              },
              ru: {
                headline: 'Кованые поршни Mahle при условии АИ-98 и замены масла каждые 10 тыс. км',
                strengths: ['Поздний EP6FDTR избавился от ранних проблем цепи ГРМ', 'Малая масса 1205 кг бережёт шины и подвеску'],
                watchouts: ['Поршни суппортов Alcon 380 мм закисают от зимних реагентов', 'К 80–100 тыс. км требуется чистка впускных клапанов'],
                beforeYouBuy: ['Проверить остаток дисков Alcon 380 мм и подвижность поршней', 'Убедиться в замене масла каждые 8–10 тыс. км', 'Примерить посадку i-Cockpit под свой рост'],
                trackAndTuningNotes: ['Заливать строго АИ-98/100 — высокий штатный наддув критичен к октану', 'Stage 2 (~325 л.с.) — оптимальный предел без замены шатунов']
              }
            }
          },
          consumablesPartsCost: {
            score: 6.4,
            badges: { en: ['€1,100+ Alcon Discs'], de: ['1.100+ € Alcon-Scheiben'], ru: ['Alcon €1100+'] },
            repairGuide: {
              routine: [
                { action: { en: 'Alcon Caliper Clean & Pin Service', de: 'Alcon-Sattel reinigen & pflegen', ru: 'Чистка и смазка суппортов Alcon' }, when: { en: 'Yearly / post-winter', de: 'Jährlich / nach Winter', ru: 'Раз в год после зимы' }, cost: '€120–€200' },
                { action: { en: '380 mm Two-Piece Alcon Rotors + Pads', de: '380-mm-Alcon-Scheiben & Beläge', ru: 'Диски Alcon 380 мм и колодки' }, when: { en: '40,000–60,000 km', de: '40.000–60.000 km', ru: '40–60 тыс. км' }, cost: '€1,050–€1,400' },
                { action: { en: '235/35 R19 Michelin Sport Tyres (Front)', de: '235/35 R19 Michelin-Reifen (vorn)', ru: 'Шины 235/35 R19 Michelin (перед)' }, when: { en: '15,000–25,000 km', de: '15.000–25.000 km', ru: '15–25 тыс. км' }, cost: '€360–€480' }
              ],
              critical: [
                { action: { en: 'Intake Valve Walnut Blasting', de: 'Einlassventil-Reinigung (Walnuss)', ru: 'Чистка клапанов орехоструем' }, when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' }, cost: '€350–€550' },
                { action: { en: 'High-Pressure Fuel Pump (HPFP)', de: 'Hochdruckpumpe (Benzin)', ru: 'ТНВД (топливный насос)' }, when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' }, cost: '€600–€900' }
              ]
            }
          },
          collectorResaleValue: { score: 8.1, badges: { en: ['Final Petrol GTi'], de: ['Letzter Benzin-GTi'], ru: ['Последний бензин GTi'] } },
          weekendDailyUsability: { score: 8.4, badges: { en: ['420L Boot', 'Civil Ride'], de: ['420L Kofferraum', 'Alltagstauglich'], ru: ['Багажник 420л', 'Комфортный'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Pearlescent White', code: 'KWE', hex: '#eef1f5', glow: 'rgba(238, 241, 245, 0.16)' },
    { name: 'Perla Nera Black', code: 'KTV', hex: '#17191e', glow: 'rgba(64, 74, 88, 0.18)' },
    { name: 'Bianca White', code: 'EWP', hex: '#f5f6f8', glow: 'rgba(245, 246, 248, 0.16)' },
    { name: 'Artense Grey', code: 'KCA', hex: '#9ea5ad', glow: 'rgba(158, 165, 173, 0.16)' },
    { name: 'Hurricane Grey', code: 'VL', hex: '#4f555c', glow: 'rgba(79, 85, 92, 0.18)' },
    { name: 'Ultimate Red', code: 'EGD', hex: '#c71d28', glow: 'rgba(199, 29, 40, 0.22)', isDefault: true },
    { name: 'Magnetic Blue', code: 'EGQ', hex: '#1c539e', glow: 'rgba(28, 83, 158, 0.2)' },
    { name: 'Coupe Franche (Red / Black)', code: 'KTV-EGD', hex: '#961923', glow: 'rgba(199, 29, 40, 0.22)' }
  ],
  engineDates: {
    '1.6-thp-272': '09/2015–06/2018'
  },
  inDepth: {
    defaultEngineId: '1.6-thp-272',
    defaultGroupKey: 'petrol-turbo',
    verdict: {
      en: 'The 308 GTi (T9) is a **featherweight sleeper** at just 1,205 kg, pairing a genuine **Torsen LSD** and **380 mm Alcon brakes** with supple B-road composure. Its 1.6L engine hits its tuning ceiling earlier than 2.0L rivals, but its agility-per-Euro is unmatched under €20,000.',
      de: 'Der 308 GTi (T9) ist mit nur 1.205 kg ein **Leichtbau-Geheimtipp**, der **Torsen-Sperre** und **380-mm-Alcon-Bremsen** mit überraschend feinfühligem Fahrwerk verbindet. Das 1,6L-Tuning-Potenzial endet früher als bei 2.0L-Rivalen, doch unter 20.000 € bietet kaum ein Auto mehr Agilität.',
      ru: '308 GTi (T9) — **лёгкий драйверский хэтч** массой всего 1205 кг с честным **самоблоком Torsen** и тормозами **Alcon 380 мм**. Потенциал тюнинга 1.6 л скромнее, чем у 2.0-литровых конкурентов, но по управляемости до €20 000 ему почти нет равных.'
    },
    engineCosts: {
      '1.6-thp-272': { group: 'petrol-turbo', avgFuelL100: 8.3, fuelPrice: 1.75, tax: 168, ins: 920, service: 490 }
    },
    groups: {
      'petrol-turbo': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Chassis', note: 'Galvanized shell resists rust well; watch front bushes & brakes' },
            { source: 'WhatCar? Survey', value: '91.8% Reliability', note: 'Reliable when fed 98 RON and 10k km oil changes' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solide Karosserie', note: 'Vollverzinkte T9-Karosserie rostresistent; auf Vorderachse achten' },
            { source: 'WhatCar? Umfrage', value: '91,8 % Zuverlässigkeit', note: 'Verlässlich bei 98 Oktan und 10-Tkm-Ölwechseln' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкий кузов', note: 'Оцинкованный кузов не ржавеет; следите за тормозами' },
            { source: 'Рейтинг WhatCar?', value: '91,8% надёжности', note: 'Надёжен при АИ-98 и замене масла раз в 10 тыс. км' }
          ]
        },
        extendedChecks: {
          en: ['Check 380 mm Alcon discs & caliper pistons', 'Inspect front wishbone bushes', 'Verify 98 RON usage & oil intervals'],
          de: ['380-mm-Alcon-Scheiben & Kolben prüfen', 'Querlenkerlager vorn testen', '98 Oktan & kurze Ölwechsel bestätigen'],
          ru: ['Проверить диски и суппорты Alcon 380 мм', 'Осмотреть передние рычаги', 'Убедиться в частой замене масла']
        },
        savingsNote: {
          en: 'Light weight keeps fuel (~8.3 L/100 km) and tyre wear modest, but budget for 380 mm Alcon front rotors.',
          de: 'Geringes Gewicht hält Verbrauch (~8,3 L/100 km) niedrig; 380-mm-Alcon-Scheiben einplanen.',
          ru: 'Малая масса экономит топливо (~8,3 л/100 км), но диски Alcon 380 мм требуют бюджета.'
        },
        market: {
          supplyDemand: { en: 'Low EU supply; clean 270 cars sell fast.', de: 'Geringes Angebot; saubere 270er sind gesucht.', ru: 'Небольшой выбор; чистые 270 быстро находят покупателя.' },
          sweetSpot: { en: '2016–2018 GTi 270 pre-OPF (€16,500–€20,500).', de: '2016–2018 GTi 270 vor OPF (16.500–20.500 €).', ru: '2016–2018 GTi 270 до OPF (€16 500–20 500).' },
          outlook3to5yr: { en: 'Strong floor (€14,500–€17,500) as final petrol GTi.', de: 'Stabiler Restwert (14.500–17.500 €) als letzter Benzin-GTi.', ru: 'Устойчивая цена (€14 500–17 500) как последний бензиновый GTi.' }
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE GTi Lineup (T9)', de: 'EU / DE GTi-Varianten (T9)', ru: 'Европейские версии GTi (T9)' },
      sectionHint: { en: '270 adds Torsen LSD and 380 mm Alcon brakes over 250', de: '270 bringt Torsen-Sperre und 380-mm-Alcon-Bremse', ru: '270 получил Torsen и тормоза Alcon 380 мм' },
      faceliftTitle: { en: '2017/2018 Facelift (T9 II)', de: 'Facelift 2017/2018 (T9 II)', ru: 'Рестайлинг 2017/2018 (T9 II)' },
      faceliftKicker: { en: '2017/2018 Refresh', de: 'Facelift 2017/2018', ru: 'Рестайлинг 2017/2018' },
      trims: [
        {
          id: 'gti-250',
          tierClass: 'tier-bronze',
          tier: { en: 'Entry GTi', de: 'Einstiegs-GTi', ru: 'Базовый GTi' },
          name: { en: 'GTi 250', de: 'GTi 250', ru: 'GTi 250' },
          delta: { en: '-€2,500', de: '-2.500 €', ru: '-€2 500' },
          isSweetSpot: false,
          summary: { en: 'Open diff & 330 mm brakes.', de: 'Ohne Torsen-Sperre & mit 330-mm-Bremse.', ru: 'Без Torsen и с тормозами 330 мм.' },
          highlights: { en: ['18" wheels', 'Lower brake cost'], de: ['18"-Räder', 'Günstigere Bremse'], ru: ['Диски 18"', 'Дешевле в тормозах'] }
        },
        {
          id: 'gti-270',
          tierClass: 'tier-gold',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'GTi 270 by Peugeot Sport', de: 'GTi 270 by Peugeot Sport', ru: 'GTi 270 by Peugeot Sport' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База' },
          isSweetSpot: true,
          summary: { en: 'Torsen LSD, 380 mm Alcon brakes & buckets.', de: 'Torsen-Sperre, 380-mm-Alcon & Schalensitze.', ru: 'Torsen, тормоза Alcon 380 мм и ковши.' },
          highlights: { en: ['Torsen helical LSD', '380 mm Alcon 4-pot'], de: ['Torsen-Sperre', '380-mm-Alcon-4-Kolben'], ru: ['Самоблок Torsen', 'Alcon 380 мм'] }
        }
      ],
      matrix: [
        { feature: { en: 'Torsen Helical LSD', de: 'Torsen-Sperrdifferenzial', ru: 'Самоблок Torsen' }, vals: ['no', 'std'] },
        { feature: { en: '380 mm Alcon 4-Pot Brakes', de: '380-mm-Alcon-Bremse', ru: 'Тормоза Alcon 380 мм' }, vals: ['no', 'std'] }
      ],
      interiorNotes: {
        en: ['Compact 350 mm wheel & Alcantara Peugeot Sport buckets.'],
        de: ['Kleines i-Cockpit-Lenkrad und Alcantara-Schalensitze.'],
        ru: ['Компактный руль 350 мм и ковши из алькантары.']
      },
      cabinByPowertrain: {
        petrol: { en: 'Sport button switches gauges red and sharpens throttle map.', de: 'Sport-Taste färbt den Tacho rot und schärft das Gaspedal.', ru: 'Кнопка Sport делает приборы красными и обостряет отклик газа.' }
      },
      faceliftUpgrades: {
        en: ['2017 facelift added capacitive NAC screen with CarPlay.'],
        de: ['Facelift 2017 brachte kapazitives NAC-Display mit CarPlay.'],
        ru: ['Рестайлинг 2017 получил экран NAC с CarPlay.']
      }
    }
  }
});
