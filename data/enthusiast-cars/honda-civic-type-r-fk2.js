// AutoDuel Enthusiast Vehicle Data — honda-civic-type-r-fk2
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'honda-civic-type-r-fk2',
    number: '01',
    carType: 'hot-hatch',
    gridOrder: 1,
    gridLabel: 'Civic Type-R',
    yearMake: '2015-2017 HONDA',
    shortTitle: 'CIVIC TYPE R (FK2)',
    fullName: '2015-2017 Honda Civic Type R (FK2)',
    rarityClass: 'rarity-epic',
    drivetrain: 'FWD',
    image: 'assets/honda-civic-type-r-fk2.webp',
    defaultEngineId: '2.0-vtec-turbo',
    productionSite: {
      country: 'UK',
      en: 'UK (Swindon)',
      de: 'Großbritannien (Swindon)',
      ru: 'Великобритания (Суиндон)'
    },
    sharedSpecs: {
      engineName: '2.0L VTEC Turbo (K20C1)',
      forcedInduction: '@turboPetrol',
      injection: '@injDirect',
      clutchDmf: '@clutchDmf',
      driveline: 'FWD · Helical LSD',
      timingDrive: '@chain',
      realWorldFuel: '8.8–10.5 L/100km',
      kerbWeight: '1,382 kg',
      powerToWeight: '4.46 kg/HP',
      sprint0100: '5.7 s',
      quarterMile: '13.9 s @ 172 km/h',
      sprint100200: '13.5 s',
      topSpeed: '270 km/h',
      peakTorque: '400 Nm',
      redlineRpm: '7,000 rpm · Mono-Scroll Turbo',
      gearbox: '6-Speed Manual',
      shiftFeel: { en: 'Mechanical Short-Throw · Alloy Ball', de: 'Knackige Kurzwege · Alu-Schaltknauf', ru: 'Эталонная короткоходная кулиса' },
      exhaustNote: { en: 'Quad-Exit · Turbo Induction Bark', de: '4-Rohr-Anlage · Kerniger Ansaugklang', ru: '4 патрубка · Сочный впуск и выхлоп' },
      chassisFeel: { en: 'Dual-Axis Strut · +R Adaptive', de: 'Dual-Axis-Achse · +R-Adaptivfahrwerk', ru: 'Передняя ось Dual-Axis · Режим +R' },
      steeringRack: { en: '2.25 Turns Lock-to-Lock · Dual-Pinion', de: '2,25 Umdrehungen · Direktes Ansprechen', ru: '2.25 оборота · Острая рейка' },
      braking1000: '~33.5 m',
      brakeSetup: { en: '350 mm Cross-Drilled Brembo 4-Pot', de: '350 mm gelochte Brembo 4-Kolben', ru: '350 мм перфорированные Brembo 4-поршн.' },
      tractionDiff: { en: 'FWD · Mechanical Helical LSD', de: 'FWD · Mechanische Torsen-Sperre', ru: 'FWD · Механическая блокировка LSD' },
      trackCooling: { en: 'Piston Oil Jets + Brake Ducts + Wing', de: 'Kolbenbodenkühlung + Bremskanäle + Flügel', ru: 'Маслофорсунки + обдув тормозов + крыло' },
      driverAidsOff: { en: 'Full VSA Off + +R Mode', de: 'VSA komplett abschaltbar + +R-Modus', ru: 'Полное отключение VSA + режим +R' },
      cabinMaterials: { en: 'Red Suede Type R Buckets', de: 'Rote Alcantara-Schalensitze', ru: 'Красные ковши Type R из замши' },
      bespokeHardware: { en: 'Dual-Axis Front · Functional Wing', de: 'Dual-Axis-Achse · Abtriebs-Flügel', ru: 'Ось Dual-Axis · Рабочее антикрыло' },
      stage1Gain: '360 HP · 480 Nm',
      maxStageHp: '560 HP (Stage 4)',
      internalsLimit: '~550–580 Nm Stock Rods',
      aftermarketSupport: { en: 'Huge Global K20C1 Ecosystem', de: 'Riesiges K20C1-Teileangebot', ru: 'Огромный мировой рынок под K20C1' },
      knownWeakPoints: { en: '2nd-Gear Synchro When Cold · Heat Soak', de: '2.-Gang-Synchronring kalt · Ladeluft-Hitze', ru: 'Синхронизатор 2-й на холодную · Нагрев' },
      trackConsumables: { en: '235/35 R19 · 350 mm Brembo', de: '235/35 R19 · 350 mm Brembo', ru: '235/35 R19 · 350 мм Brembo' },
      partsCostTier: { en: 'Moderate Hot-Hatch Sport Tier', de: 'Moderates Hot-Hatch-Sportniveau', ru: 'Умеренный спорт-уровень' },
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demNiche',
      rideTuning: { en: 'Very Firm (+R Adaptive)', de: 'Sehr straff (+R Adaptiv)', ru: 'Очень жёсткая (+R)' },
      bootVolume: '498 L / 1,427 L'
    },
    sharedDossierBreakdowns: {
      accelerationSpeed: {
        sprint0100: '@sprintDynamic',
        quarterMile: {
          specs: [
            { k: 'quarterMileVal', v: '13.9 s @ 172 km/h (Stock)' },
            { k: 'sprint100200Val', v: '13.5 s (Stock) / ~9.8 s (Stage 2)' }
          ],
          note: { en: 'Wheelspin limits 0–60 slightly in FWD, then 3rd and 4th gears pull relentlessly past 170 km/h.', de: 'Beim Frontantrieb kostet der Start etwas Zeit, doch im 3. und 4. Gang zieht der FK2 brutal bis über 170 km/h durch.', ru: 'На старте передний привод чуть буксует, но на 3-й и 4-й передачах FK2 уверенно уходит за 170 км/ч.' }
        },
        sprint100200: {
          specs: [{ k: 'sprint100200Val', v: '13.5 s (Stock)' }, { k: 'topSpeedVal', v: '270 km/h' }],
          note: { en: '270 km/h unrestricted top speed — rare among 2.0L hot hatches.', de: '270 km/h Vmax ohne Abregelung — eine Ansage unter 2.0L-Kompaktsportlern.', ru: 'Максималка 270 км/ч без электронного ошейника — редкость для 2.0-литровых хэтчей.' }
        }
      },
      throttlePowerband: {
        peakTorque: '@torqueDynamic',
        redlineRpm: {
          specs: [{ k: 'redlineVal', v: '7,000 rpm (VTEC + Turbo)' }, { k: 'boostType', v: 'Electronic Wastegate Turbo (1.4 bar)' }],
          note: { en: 'Pulls cleanly to 7,000 rpm with minimal drop-off compared to small-turbo rivals.', de: 'Dreht sauber bis 7.000/min ohne obenherum abzufallen.', ru: 'Уверенно крутится до 7000 об/мин без резкого спада тяги наверху.' }
        }
      },
      gearboxEngagement: {
        gearbox: '@gbManual6Honda',
        shiftFeel: {
          specs: [{ k: 'shiftQuality', v: { en: '40 mm Short-Throw Mechanical Linkage', de: '40 mm kurze Schaltwege · Alu-Kugel', ru: 'Короткий ход 40 мм · Металл' } }],
          note: { en: 'Widely regarded as one of the sharpest manual gearshifts ever fitted to a front-drive car.', de: 'Gilt als eine der präzisesten Handschaltungen im gesamten Frontantriebs-Segment.', ru: 'Считается одной из лучших механических КПП среди переднеприводных авто.' }
        }
      },
      corneringBalanceGrip: {
        kerbWeight: { specs: [{ k: 'kerbWeight', v: '1,382 kg' }], note: { en: 'Lighter than AWD rivals while packing 310 HP.', de: 'Spürbar leichter als Allrad-Konkurrenten bei 310 PS.', ru: 'Заметно легче полноприводных конкурентов при 310 л.с.' } },
        powerToWeight: { specs: [{ k: 'powerToWeightVal', v: '4.46 kg/HP (Stock) / 2.47 kg/HP (Stage 4)' }], note: { en: 'Strong power-to-weight out of the box and huge headroom when tuned.', de: 'Starkes Leistungsgewicht ab Werk und riesige Reserven per Tuning.', ru: 'Отличная удельная мощность в стоке и огромный запас под тюнинг.' } }
      },
      brakingTrackFade: {
        braking1000: '@brakingDistDynamic',
        brakeSetup: {
          specs: [{ k: 'discHardware', v: '350 mm Cross-Drilled Brembo 4-Piston' }],
          note: { en: 'Dedicated front cooling ducts keep pedal firmness consistent over hard stints.', de: 'Eigene Bremsenkühlung sorgt für konstanten Druckpunkt auf schnellen Runden.', ru: 'Штатный обдув тормозов держит стабильную педаль при серии торможений.' }
        }
      },
      powerGainsPotential: {
        stage1Gain: { specs: [{ k: 'stageCeiling', v: '360 HP / 480 Nm (ECU Only)' }], note: { en: 'Safe +50 HP / +80 Nm from software alone on 98+ RON.', de: 'Saubere +50 PS / +80 Nm allein per Software auf 98+ Oktan.', ru: 'Чистые +50 л.с. и +80 Н·м только прошивкой на АИ-98.' } },
        maxStageHp: { specs: [{ k: 'stageCeiling', v: '560+ HP (Stage 4 Big Turbo)' }], note: { en: 'Forged K20C1 crank and rods scale past 550 HP with fuel & turbo upgrades.', de: 'Mit Upgrade-Lader und Kraftstoff-System bis über 550 PS ausbaubar.', ru: 'С гибридной/большой турбиной и топливной системой легко переходит за 550 л.с.' } }
      },
      internalsHeadroom: {
        internalsLimit: { specs: [{ k: 'internalsLimitVal', v: '~550–580 Nm Stock Block & Clutch' }], note: { en: 'Stock clutch begins slipping above ~520 Nm; pistons/rods hold ~550+ Nm safely.', de: 'Serienkupplung rutscht ab ca. 520 Nm; Block und Pleuel halten ca. 550+ Nm.', ru: 'Сток-сцепление сдаётся после ~520 Н·м, а шатуны/поршни держат ~550+ Н·м.' } }
      }
    },
    engines: [
      {
        id: '2.0-vtec-turbo',
        isDefault: true,
        fuelType: 'petrol',
        hp: 310,
        fullName: '2015-2017 Honda Civic Type R (FK2) 2.0 VTEC Turbo',
        engineBadge: '2.0L VTEC Turbo • 310 HP',
        engineSubLabel: {
          en: 'K20C1 Forged Direct-Injection Turbo • 6-MT • 400 Nm',
          de: 'K20C1 Turbo (Geschmiedet) • 6-Gang-Schaltgetriebe • 400 Nm',
          ru: 'K20C1 Турбо (кованый низ) • 6-ст. МКПП • 400 Н·м'
        },
        originalMsrp: { en: '€36,500', de: '36.500 €', ru: '€36,500' },
        estUsedPrice: '€25,900',
        rarityLabel: { en: 'Future Classic', de: 'Sammler-Ikone', ru: 'Будущая классика' },
        perkLabel: { en: 'Dual-Axis Strut · Helical LSD · 350mm Brembo', de: 'Dual-Axis-Achse · Torsen-Sperre · Brembo', ru: 'Ось Dual-Axis · Блокировка LSD · Brembo' },
        remarkablePositives: {
          en: [
            '5.7s 0–100 km/h and 270 km/h unrestricted',
            'Dual-Axis strut and helical LSD grip',
            '350 mm Brembo 4-pot brakes with ducts',
            'K20C1 block scales past 560 HP Stage 4',
            'Piston oil jets resist hard lapping heat',
            '498 L boot and strong collector resale'
          ],
          de: [
            '5,7 s auf 100 und freie 270 km/h Spitze',
            'Dual-Axis-Achse und mechanische Torsen-Sperre',
            '350-mm-Brembo-4-Kolben mit Bremsenkühlung',
            'K20C1-Block trägt bis 560 PS im Stage 4',
            'Kolbenbodenkühlung schützt bei harter Kurvenhatz',
            '498 L Kofferraum und starker Sammlerwert'
          ],
          ru: [
            '5,7 с до 100 и честные 270 км/ч',
            'Ось Dual-Axis и механический самоблок LSD',
            '350-мм Brembo 4-поршня со штатным обдувом',
            'Блок K20C1 держит до 560+ л.с. на Stage 4',
            'Маслофорсунки поршней держат нагрузку на кольце',
            'Багажник 498 л и высокая ликвидность'
          ]
        },
        notableNegatives: {
          en: [
            'FWD wheelspin limits standing 0–60 launches',
            'Brutally stiff +R dampers on rough tarmac',
            'Stock clutch slips above 520 Nm torque',
            '2nd-gear synchro sensitive and heat soak',
            'Costly 235/35 R19 tyres and 350 mm discs',
            '73 dB cabin noise and 12.6 m turning circle'
          ],
          de: [
            'Frontantrieb verliert beim Start etwas Traktion',
            'Brutal straffes +R-Sportfahrwerk auf Bodenwellen',
            'Serienkupplung rutscht ab etwa 520 Nm Drehmoment',
            '2.-Gang-Synchronring empfindlich und Ladeluft-Hitze',
            'Teure 235/35-R19-Reifen und 350-mm-Scheiben',
            '73 dB Innenraumlautstärke und 12,6 m Wendekreis'
          ],
          ru: [
            'Передний привод буксует на старте с места',
            'Очень жёсткие амортизаторы +R на неровностях',
            'Сток-сцепление сдаётся после 520 Н·м момента',
            'Нежный синхронизатор 2-й и нагрев интеркулера',
            'Дорогие шины 235/35 R19 и диски 350 мм',
            'Шум в салоне 73 дБ и разворот 12,6 м'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 310,
            nm: 400,
            sprint0100: '5.7 s',
            sprint100200: '13.5 s',
            quarterMile: '13.9 s @ 172 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory K20C1 calibration, 350 mm Brembo, helical LSD', de: 'Werks-Abstimmung K20C1, 350-mm-Brembo, Sperre', ru: 'Заводская прошивка K20C1, тормоза Brembo, LSD' },
            notes: { en: 'Turn-key circuit capable from the factory.', de: 'Bereits ab Werk voll rundstreckentauglich.', ru: 'Готов к трек-дням прямо с завода.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 360,
            nm: 480,
            sprint0100: '5.3 s',
            sprint100200: '11.2 s',
            quarterMile: '13.3 s @ 181 km/h',
            estCost: '€750–€1,000',
            riskTier: 'safe',
            mods: { en: 'Hondata / ECU remap (98+ RON fuel)', de: 'Hondata / ECU-Softwareoptimierung (98+ Oktan)', ru: 'Прошивка ЭБУ / Hondata (АИ-98/100)' },
            notes: { en: 'Transforms mid-range pull safely on stock hardware.', de: 'Massiv mehr Durchzug ohne Hardware-Eingriff.', ru: 'Заметно усиливает тягу на стоковом железе.' }
          },
          {
            id: 'stage1Plus',
            label: { en: 'Stage 1+', de: 'Stage 1+', ru: 'Stage 1+' },
            hp: 385,
            nm: 510,
            sprint0100: '5.1 s',
            sprint100200: '10.4 s',
            quarterMile: '13.0 s @ 185 km/h',
            estCost: '€1,600–€2,200',
            riskTier: 'safe',
            mods: { en: 'Stage 1 remap + uprated front-mount intercooler + intake', de: 'Stage 1 + größerer Ladeluftkühler + Ansaugung', ru: 'Прошивка + увеличенный интеркулер + холодный впуск' },
            notes: { en: 'Eliminates heat soak on hot summer laps.', de: 'Verhindert Leistungsverlust durch Hitze im Sommer.', ru: 'Убирает перегрев наддува в жаркую погоду.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 410,
            nm: 540,
            sprint0100: '4.9 s',
            sprint100200: '9.6 s',
            quarterMile: '12.7 s @ 190 km/h',
            estCost: '€2,800–€3,800',
            riskTier: 'moderate',
            mods: { en: 'Intercooler + high-flow downpipe + cat-back + intake + Stage 2 map', de: 'Ladeluftkühler + Sport-Downpipe + Abgasanlage + Ansaugung + Map', ru: 'Интеркулер + даунпайп + выхлоп + впуск + прошивка Stage 2' },
            notes: { en: 'Sweet spot for street & fast circuit pace; uprated clutch advised.', de: 'Bester Kompromiss für Straße & schnelle Runden; stärkere Kupplung ratsam.', ru: 'Оптимум для улицы и трека; желательно усилить сцепление.' }
          },
          {
            id: 'stage2Plus',
            label: { en: 'Stage 2+', de: 'Stage 2+', ru: 'Stage 2+' },
            hp: 430,
            nm: 560,
            sprint0100: '4.8 s',
            sprint100200: '9.0 s',
            quarterMile: '12.5 s @ 194 km/h',
            estCost: '€4,200–€5,500',
            riskTier: 'moderate',
            mods: { en: 'Stage 2 hardware + uprated HPFP / injectors + organic sport clutch', de: 'Stage-2-Hardware + Hochdruckpumpe/Injektoren + Sportkupplung', ru: 'Железо Stage 2 + усиленный ТНВД/форсунки + спорт-сцепление' },
            notes: { en: 'Maxes out the factory Mitsubishi turbocharger.', de: 'Reizt den Serien-Turbolader komplett aus.', ru: 'Выжимает максимум из штатной турбины.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 480,
            nm: 600,
            sprint0100: '4.6 s',
            sprint100200: '7.8 s',
            quarterMile: '12.1 s @ 202 km/h',
            estCost: '€7,500–€10,000',
            riskTier: 'moderate',
            mods: { en: 'Hybrid turbo (e.g. MHI Stage 2 / PRL) + fuel system + Stage 2+ bolt-ons', de: 'Hybrid-Turbolader + Kraftstoff-Upgrade + Stage-2+-Hardware', ru: 'Гибридная турбина + топливная система + впуск/выпуск/охлаждение' },
            notes: { en: 'Supercar-hunting 100–200 pace; semi-slicks essential for traction.', de: 'Supersportwagen-Durchzug ab 100 km/h; Semi-Slicks dringend empfohlen.', ru: 'Динамика 100–200 уровня суперкаров; необходимы полуслики.' }
          },
          {
            id: 'stage4',
            label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' },
            hp: 560,
            nm: 650,
            sprint0100: '4.4 s',
            sprint100200: '6.6 s',
            quarterMile: '11.6 s @ 214 km/h',
            estCost: '€14,000–€20,000',
            riskTier: 'built',
            mods: { en: 'Forged rods/pistons + big-frame turbo kit + twin-plate clutch + aux fueling', de: 'Schmiedekolben/-Pleuel + Big-Turbo-Kit + Zweischeibenkupplung', ru: 'Кованые поршни/шатуны + биг-турбо кит + двухдисковое сцепление' },
            notes: { en: 'Dedicated roll-race weapon; torque-by-gear boost map required.', de: 'Brutaler Autobahn-Jäger; gangabhängige Ladedruck-Regelung Pflicht.', ru: 'Серьёзный проект для ролл-он заездов с настройкой буста по передачам.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 8.3, badges: { en: ['5.7s 0–100', '13.9s 1/4 Mile'], de: ['5,7s 0–100', '13,9s 1/4 Meile'], ru: ['5.7с 0–100', '13.9с квотер'] } },
          throttlePowerband: { score: 8.1, badges: { en: ['7,000 rpm Pull', '400 Nm'], de: ['7.000/min Drehfreude', '400 Nm'], ru: ['7000 об/мин', '400 Н·м'] } },
          gearboxEngagement: { score: 9.4, badges: { en: ['Benchmark 6-MT', 'Short Throw'], de: ['Referenz-6-MT', 'Kurzwege'], ru: ['Эталонная 6-МКПП'] } },
          exhaustSoundCharacter: { score: 7.4, badges: { en: ['Quad Exhaust', 'Turbo Whoosh'], de: ['4-Rohr-Sound', 'Turbo-Zischen'], ru: ['4 патрубка', 'Свист турбо'] } },
          corneringBalanceGrip: { score: 9.2, badges: { en: ['Dual-Axis FWD', 'Helical LSD'], de: ['Dual-Axis-Grip', 'Sperre'], ru: ['Ось Dual-Axis', 'Самоблок LSD'] } },
          steeringFeedback: { score: 8.8, badges: { en: ['Zero Torque Steer'], de: ['Keine Antriebseinflüsse'], ru: ['Минимум силового руления'] } },
          brakingTrackFade: { score: 9.0, badges: { en: ['350mm Brembo', 'Cooling Ducts'], de: ['350mm Brembo', 'Kühlkanäle'], ru: ['350мм Brembo', 'Обдув'] } },
          trackHardwareCooling: { score: 8.9, badges: { en: ['+R Mode', 'Functional Wing'], de: ['+R-Modus', 'Abtriebs-Flügel'], ru: ['Режим +R', 'Рабочее крыло'] } },
          rawnessAnalogFeel: { score: 8.6, badges: { en: ['Mechanical Focus'], de: ['Mechanisch direkt'], ru: ['Честная механика'] } },
          drivingPositionCockpit: { score: 9.1, badges: { en: ['Red Type R Buckets'], de: ['Rote Type-R-Schalen'], ru: ['Ковши Type R'] } },
          presenceSpecialness: { score: 8.9, badges: { en: ['Numbered Plaque', 'Widebody'], de: ['Limitierungs-Plakette'], ru: ['Номерная табличка'] } },
          powerGainsPotential: { score: 9.2, badges: { en: ['560 HP Stage 4', '+50 HP Stg 1'], de: ['560 PS Stage 4', '+50 PS Stg 1'], ru: ['560 л.с. Stage 4'] } },
          internalsHeadroom: { score: 8.8, badges: { en: ['Forged K20C1 Crank/Rods'], de: ['Geschmiedeter K20C1'], ru: ['Кованый низ K20C1'] } },
          aftermarketEcosystem: { score: 9.0, badges: { en: ['PRL / Hondata / Eventuri'], de: ['Riesige Tuning-Szene'], ru: ['Огромный тюнинг-рынок'] } },
          enthusiastReliability: {
            score: 8.7,
            badges: { en: ['Forged K20C1', '95.1% WhatCar'], de: ['Standfester K20C1'], ru: ['Выносливый K20C1'] },
            dossier: {
              en: {
                headline: 'Overbuilt forged K20C1 core with rare 2nd-gear synchro sensitivity',
                strengths: ['Sodium-filled exhaust valves, oil squirters & forged crank handle hard circuit abuse', 'Mechanical helical LSD requires zero clutch-pack rebuilds'],
                watchouts: ['2nd-gear synchro grinds if rushed when gearbox oil is cold', 'Stock intercooler heat-soaks after 3–4 hot summer laps'],
                beforeYouBuy: ['Test fast 1st-to-2nd and 3rd-to-2nd shifts for synchro crunch', 'Verify stock ECU calibration or documented Hondata tune', 'Check 350 mm Brembo disc thickness & front splitter scrapes'],
                trackAndTuningNotes: ['Flush gearbox with fresh Honda MTF-3 every 20,000 km if driven hard', 'Upgrade to an uprated front-mount intercooler before Stage 1+ or summer circuit days', 'Stock clutch slips past ~520 Nm — budget an organic uprated clutch for Stage 2+']
              },
              de: {
                headline: 'Überdimensionierter K20C1-Motor mit empfindlichem 2.-Gang-Synchronring',
                strengths: ['Geschmiedete Innereien & Kolbenbodenkühlung verkraften hohe Dauerlast', 'Mechanisches Torsen-Diff arbeitet komplett verschleißfrei'],
                watchouts: ['2. Gang kratzt bei kaltem Getriebeöl und schnellen Schaltvorgängen', 'Serien-Ladeluftkühler wird im Hochsommer nach 3–4 schnellen Runden warm'],
                beforeYouBuy: ['Schnelles Schalten in den 2. Gang (hoch & runter) warm und kalt testen', 'Motorsoftware auf Serienstand oder saubere Dokumentation prüfen', '350-mm-Brembo-Scheiben und tiefen Front-Splitter auf Schäden checken'],
                trackAndTuningNotes: ['Bei sportlicher Nutzung Honda MTF-3 Getriebeöl alle 20.000 km wechseln', 'Für Stage 1+ oder Sommer-Rennstrecke empfiehlt sich ein größerer Ladeluftkühler', 'Ab ca. 520 Nm rutscht die Serienkupplung — für Stage 2+ Sportkupplung einplanen']
              },
              ru: {
                headline: 'Усиленный мотор K20C1 с редкой чувствительностью синхронизатора 2-й передачи',
                strengths: ['Кованый коленвал, маслофорсунки и прочный блок выдерживают трековые нагрузки', 'Механический самоблок не требует замены фрикционов'],
                watchouts: ['Синхронизатор 2-й передачи не любит резких включений на холодном масле', 'Штатный интеркулер греется после 3–4 боевых кругов в жару'],
                beforeYouBuy: ['Проверить быстрые переключения на 2-ю передачу вверх и вниз', 'Убедиться в стоковой прошивке или грамотной настройке Hondata', 'Замерить толщину дисков Brembo 350 мм и осмотреть переднюю губу'],
                trackAndTuningNotes: ['Менять масло в КПП (Honda MTF-3) каждые 20 000 км при активной езде', 'Перед Stage 1+ или летним треком стоит поставить увеличенный интеркулер', 'Сток-сцепление держит до ~520 Н·м — для Stage 2+ нужен усиленный комплект']
              }
            }
          },
          consumablesPartsCost: {
            score: 6.9,
            badges: { en: ['19" UHP Rubber', '350mm Brembo'], de: ['19"-Sportreifen', 'Brembo-Teile'], ru: ['Шины 19"', 'Brembo 350мм'] },
            repairGuide: {
              routine: [
                { action: { en: 'Honda MTF-3 Gearbox Fluid', de: 'Honda MTF-3 Getriebeöl', ru: 'Масло в МКПП Honda MTF-3' }, when: { en: 'Every 20,000 km (hard use)', de: 'Alle 20.000 km (sportlich)', ru: 'Каждые 20 000 км' }, cost: '€90–€140' },
                { action: { en: '350 mm Brembo Front Discs + Pads', de: '350-mm-Brembo-Scheiben & Beläge', ru: 'Передние диски и колодки Brembo' }, when: { en: '30,000–50,000 km', de: '30.000–50.000 km', ru: '30–50 тыс. км' }, cost: '€650–€950' },
                { action: { en: '235/35 R19 UHP Tyres (Front Pair)', de: '235/35 R19 Sportreifen (Vorderachse)', ru: 'Шины 235/35 R19 UHP (передняя ось)' }, when: { en: '12,000–20,000 km', de: '12.000–20.000 km', ru: '12–20 тыс. км' }, cost: '€380–€520' }
              ],
              critical: [
                { action: { en: '2nd-Gear Synchro Refresh', de: '2.-Gang-Synchronring erneuern', ru: 'Замена синхронизатора 2-й' }, when: { en: 'If shifted aggressively cold', de: 'Bei hartem Kalt-Schalten', ru: 'При износе на холодную' }, cost: '€1,100–€1,600' },
                { action: { en: 'Adaptive Damper Strut Replacement (Pair)', de: 'Adaptive Stoßdämpfer (Paar)', ru: 'Замена адаптивных стоек (пара)' }, when: { en: '100,000–140,000 km', de: '100.000–140.000 km', ru: '100–140 тыс. км' }, cost: '€950–€1,400' }
              ]
            }
          },
          collectorResaleValue: { score: 8.8, badges: { en: ['Limited EU Run', 'Strong Floor'], de: ['Kurze Bauzeit', 'Wertstabil'], ru: ['Редкий тираж', 'Держит цену'] } },
          weekendDailyUsability: { score: 7.7, badges: { en: ['498L Boot', '5-Door Hatch'], de: ['498L Kofferraum', '5-Türer'], ru: ['Багажник 498л', '5 дверей'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Championship White', code: 'NH-0', hex: '#f3f1e8', glow: 'rgba(243, 241, 232, 0.18)', isDefault: true },
    { name: 'Milano Red', code: 'R-81', hex: '#ca1d24', glow: 'rgba(202, 29, 36, 0.22)' },
    { name: 'Crystal Black Pearl', code: 'NH-731P', hex: '#16181d', glow: 'rgba(64, 74, 88, 0.18)' },
    { name: 'Polished Metal Metallic', code: 'NH-737M', hex: '#5b6168', glow: 'rgba(91, 97, 104, 0.18)' },
    { name: 'Brilliant Sporty Blue', code: 'B-593M', hex: '#1c5db6', glow: 'rgba(28, 93, 182, 0.2)' }
  ],
  engineDates: {
    '2.0-vtec-turbo': '07/2015–03/2017'
  },
  inDepth: {
    defaultEngineId: '2.0-vtec-turbo',
    defaultGroupKey: 'petrol-turbo',
    verdict: {
      en: 'The FK2 Civic Type R is an uncompromising, circuit-bred hot hatch pairing Honda’s **forged K20C1 turbo engine** with a benchmark **6-speed manual** and helical LSD. It delivers **ferocious front-axle grip**, 270 km/h Autobahn pace, and huge Stage 1–4 tuning headroom.\n\nThe trade-off is a firm ride in +R mode and occasional 2nd-gear synchro wear on abused cars. Kept serviced every 6–8k km, it is one of the **strongest-performing and most durable** hot hatches in the €20k–€30k bracket.',
      de: 'Der Civic Type R (FK2) verbindet den **geschmiedeten K20C1-Turbomotor** mit einer herausragenden **6-Gang-Schaltung** und mechanischer Sperre. Er liefert **enormen Vorderachs-Grip**, 270 km/h Spitze und riesiges Tuning-Potenzial bis über 550 PS.\n\nIm Alltag verlangt er ein straffes Fahrwerk und Gefühl beim kalten Schalten in den 2. Gang. Mit kurzen Ölwechseln bleibt er einer der **schnellsten und standfestesten** Kompaktsportler seiner Preisklasse.',
      ru: 'Civic Type R (FK2) объединяет **кованый турбомотор K20C1** с эталонной **6-ступенчатой механикой** и самоблоком LSD. Он дарит **феноменальный зацеп**, 270 км/ч максималки и огромный потенциал доработок вплоть до Stage 4.\n\nОбратная сторона — жёсткость в режиме +R и внимание к синхронизатору 2-й передачи. При ТО каждые 6–8 тыс. км это один из самых **быстрых и надёжных** хот-хэтчей в бюджете €20k–€30k.'
    },
    engineCosts: {
      '2.0-vtec-turbo': { group: 'petrol-turbo', avgFuelL100: 9.6, fuelPrice: 1.75, tax: 176, ins: 980, service: 560 }
    },
    groups: {
      'petrol-turbo': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Strong Chassis', note: 'Overbuilt K20C1 drivetrain holds up well under hard use' },
            { source: 'WhatCar? Survey', value: '95.1% Reliability', note: 'Top-tier 300+ HP hot-hatch dependability with short oil intervals' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solide Basis', note: 'Überdimensionierter K20C1-Antrieb hält stark durch' },
            { source: 'WhatCar? Umfrage', value: '95,1 % Zuverlässigkeit', note: 'Top-Verlässlichkeit bei kurzen Ölwechseln' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкая база', note: 'Усиленный K20C1 отлично держит нагрузки' },
            { source: 'Рейтинг WhatCar?', value: '95,1% надёжности', note: 'Отличная надёжность при замене масла раз в 6–8 тыс. км' }
          ]
        },
        extendedChecks: {
          en: ['Test fast cold-to-warm upshifts into 2nd gear', 'Measure 350 mm Brembo rotor thickness', 'Verify stock ECU or documented Hondata tune'],
          de: ['Schnelles Schalten in den 2. Gang kalt & warm testen', 'Reststärke der 350-mm-Brembo-Scheiben messen', 'Serien-Software oder saubere Tuning-Doku prüfen'],
          ru: ['Проверить быстрое включение 2-й передачи', 'Замерить толщину дисков Brembo 350 мм', 'Проверить стоковую прошивку или историю Hondata']
        },
        savingsNote: {
          en: '19" UHP tyres and 350 mm Brembo consumables cost real money, but forged K20C1 durability avoids engine-rebuild bills.',
          de: '19"-Reifen und 350-mm-Brembo kosten sportlich, doch der K20C1 erspart teure Motorschäden.',
          ru: 'Шины 19" и тормоза Brembo стоят недёшево, но живучесть K20C1 избавляет от капремонта.'
        },
        market: {
          supplyDemand: { en: 'Scarce 2015–2017 EU run with strong collector demand.', de: 'Kleine EU-Stückzahl 2015–2017 mit starker Nachfrage.', ru: 'Малый тираж 2015–2017 гг. и высокий спрос.' },
          sweetSpot: { en: '2016–2017 Type R GT, 50–95k km (€23,500–€28,000).', de: '2016–2017 Type R GT, 50–95 Tkm (23.500–28.000 €).', ru: '2016–2017 Type R GT, 50–95 тыс. км (€23 500–28 000).' },
          outlook3to5yr: { en: 'High value floor (~€22,000–€24,500 in 3–5 yrs).', de: 'Hoher Restwert (ca. 22.000–24.500 € in 3–5 Jahren).', ru: 'Высокая остаточная цена (~€22 000–24 500 через 3–5 лет).' }
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels (Type R FK2)', de: 'EU / DE Ausstattungslinien (Type R FK2)', ru: 'Европейские комплектации (Type R FK2)' },
      sectionHint: { en: 'Two factory specs offered in Europe during 2015–2017', de: 'Zwei Werksvarianten in Europa (2015–2017)', ru: 'Две заводские версии в Европе (2015–2017)' },
      faceliftTitle: { en: '2015–2017 Halo Run & Cockpit', de: '2015–2017 Sonderserie & Cockpit', ru: 'Серия 2015–2017 и кокпит' },
      faceliftKicker: { en: '2015–2017 Run', de: 'Serie 2015–2017', ru: 'Серия 2015–2017' },
      trims: [
        {
          id: 'type-r',
          tierClass: 'tier-silver',
          tier: { en: 'Purist Base', de: 'Purist-Basis', ru: 'База пуриста' },
          name: { en: 'Type R', de: 'Type R', ru: 'Type R' },
          delta: { en: '-€1,500 – €2,200', de: '-1.500 – 2.200 €', ru: '-€1 500 – €2 200' },
          isSweetSpot: false,
          summary: { en: 'Identical 310 HP K20C1, LSD & Brembos without GT extras.', de: 'Identische 310-PS-Technik ohne GT-Komfortpaket.', ru: 'Та же техника 310 л.с., самоблок и Brembo без опций GT.' },
          highlights: { en: ['310 HP K20C1 + Helical LSD', '+R dampers & 350 mm Brembo'], de: ['310 PS K20C1 + Sperrdiff.', '+R-Fahrwerk & 350-mm-Brembo'], ru: ['310 л.с. + самоблок', 'Подвеска +R и Brembo 350 мм'] }
        },
        {
          id: 'type-r-gt',
          tierClass: 'tier-gold',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Type R GT', de: 'Type R GT', ru: 'Type R GT' },
          delta: { en: 'Baseline', de: 'Markt-Standard', ru: 'Стандарт рынка' },
          isSweetSpot: true,
          summary: { en: 'Adds dual-zone climate, sensors, camera, Garmin Navi & red accents.', de: 'Bringt 2-Zonen-Klima, Sensoren, Kamera, Navi & rote Akzente.', ru: 'Добавляет климат, парктроники, камеру, навигацию и декор.' },
          highlights: { en: ['Sensors + rear camera', 'Dual-zone climate & ADAS'], de: ['Parksensoren + Kamera', '2-Zonen-Klima & Assistenten'], ru: ['Парктроники + камера', 'Климат-контроль и ассистенты'] }
        }
      ],
      matrix: [
        { feature: { en: '+R Adaptive Dampers & Helical LSD', de: '+R-Adaptivfahrwerk & Sperrdiff.', ru: 'Адаптивная подвеска +R и LSD' }, vals: ['std', 'std'] },
        { feature: { en: 'Dual-Zone Climate & Parking Sensors', de: '2-Zonen-Klima & Parksensoren', ru: 'Климат-контроль и парктроники' }, vals: ['no', 'std'] }
      ],
      interiorNotes: {
        en: ['Pressing +R turns dash red, sharpens throttle, firms dampers by ~30% & unlocks boost/G-meter.'],
        de: ['Die +R-Taste färbt das Cockpit rot, strafft die Dämpfer und zeigt Ladedruck & G-Kräfte.'],
        ru: ['Кнопка +R переводит приборы в красный режим, зажимает стойки и выводит наддув с перегрузками.']
      },
      cabinByPowertrain: {
        petrol: { en: 'LED shift-light strip and crisp 40 mm short-throw alloy shifter.', de: 'LED-Schaltblitzleiste und gefräster Alu-Schaltknauf.', ru: 'Светодиодный блинкер и металлический рычаг КПП.' }
      },
      faceliftUpgrades: {
        en: ['Numbered center console plaque (R-00001+) & Dual-Axis front suspension.'],
        de: ['Nummerierte Plakette (R-00001+) und Dual-Axis-Vorderachse.'],
        ru: ['Номерная табличка (R-00001+) и передняя ось Dual-Axis.']
      }
    }
  }
});
