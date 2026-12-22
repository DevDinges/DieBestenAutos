// AutoDuel Enthusiast Vehicle Data — VW Passat B7 Variant 3.6 V6 4MOTION (Slot #14)
registerAutoDuelEnthusiastVehicle({
  roster: {
    id: 'vw-passat-b7',
    number: '14',
    carType: 'sports-sedan',
    gridOrder: 14,
    gridLabel: 'VW Passat 3.6 V6 (B7)',
    yearMake: '2010-2014 VOLKSWAGEN',
    shortTitle: 'PASSAT 3.6 (B7)',
    fullName: '2010–2014 VW Passat B7 Variant 3.6 V6 4MOTION',
    rarityClass: 'rarity-epic',
    drivetrain: 'AWD',
    image: 'assets/vw-passat-b7.webp',
    defaultEngineId: '3.6-v6-fsi-300',
    productionSite: {
      country: 'DE',
      en: 'Germany (Emden / Zwickau)',
      de: 'Deutschland (Emden / Zwickau)',
      ru: 'Германия (Эмден / Цвиккау)'
    },
    sharedSpecs: {
      engineName: '3.6L VR6 FSI (BWS)',
      forcedInduction: '@na',
      injection: '@direct',
      clutchDmf: '@dualClutchWet',
      driveline: '@awdHaldex',
      timingDrive: '@chain',
      realWorldFuel: '10.5–12.2 L/100km',
      kerbWeight: '1,750 kg',
      powerToWeight: '5.83 kg/HP',
      sprint0100: '5.7 s',
      quarterMile: '14.0 s @ 162 km/h',
      sprint100200: '15.8 s',
      topSpeed: '250 km/h',
      peakTorque: '350 Nm',
      redlineRpm: '6,800 rpm · VR6 NA',
      gearbox: '@dsg6Wet',
      shiftFeel: { en: 'Crisp Paddle-Shift Wet DSG', de: 'Schnelle Schaltwippen (Nass-DSG)', ru: 'Быстрые подрулевые лепестки DSG' },
      exhaustNote: { en: 'Iconic 10.6° VR6 Howl (Valved Opt.)', de: 'Legendärer 10,6°-VR6-Klang', ru: 'Культовый рёв 10,6° VR6' },
      chassisFeel: { en: 'Plant-Stable AWD Autobahn Cruiser', de: 'Souveräner Allrad-Autobahngleiter', ru: 'Устойчивый полноприводный крейсер' },
      steeringRack: { en: 'Electromechanical EPS (Calm, Weighted)', de: 'Elektromechanische Lenkung (ruhig)', ru: 'Электроусилитель EPS (спокойный)' },
      braking1000: '~34.8 m',
      brakeSetup: { en: '345 mm Ventilated Front (R36 Spec)', de: '345 mm innenbelüftet vorn (R36-Spec)', ru: '345 мм вент. спереди (от R36)' },
      tractionDiff: { en: 'Haldex Gen4 AWD · Electronic XDS', de: 'Haldex-Gen4-Allrad · Elektronisches XDS', ru: 'Полный привод Haldex Gen4 · XDS' },
      trackCooling: { en: 'Adequate Street · Upgrade Oil Cooler', de: 'Gut für Straße · Ölkühler für Rennstrecke', ru: 'Норма для города · Нужен маслокулер' },
      driverAidsOff: { en: 'Partial ESC Sport (Full Off via Coding)', de: 'ESP-Sportmodus (Voll-Aus codierbar)', ru: 'Режим ESC Sport (полное кодировкой)' },
      cabinMaterials: { en: 'Highline Alcantara/Leather · Analog Clock', de: 'Highline Alcantara/Leder · Analoguhr', ru: 'Алькантара/кожа Highline · Часы' },
      bespokeHardware: { en: 'Dual Exhaust · 345 mm Brakes · Highline', de: 'Doppelauspuff · 345-mm-Bremse · Highline', ru: 'Двойной выхлоп · Тормоза 345 мм' },
      stage1Gain: '320 HP · 375 Nm',
      maxStageHp: '700+ HP (Turbo VR6 Built)',
      internalsLimit: '~500 HP Cast / ~600+ Nm DQ250 Build',
      aftermarketSupport: { en: 'Iconic VAG VR6 Turbo & Exhaust Scene', de: 'Legendäre VR6-Turbo- & Auspuff-Szene', ru: 'Огромное сообщество VR6 Turbo' },
      knownWeakPoints: { en: 'Rear VR6 chains, Haldex pump & carbon', de: 'Rückseitige Steuerkette, Haldex & Verkokung', ru: 'Задние цепи ГРМ, насос Haldex, нагар' },
      trackConsumables: { en: '18–19" UHP Tyres · 345 mm Pads', de: '18–19"-UHP-Reifen · 345-mm-Beläge', ru: 'Шины 18–19" UHP · Колодки 345 мм' },
      partsCostTier: { en: 'High (VR6 Specialist Parts)', de: 'Hoch (VR6-Spezialteile)', ru: 'Высокий (детали VR6)' },
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demNiche',
      rideTuning: { en: 'Comfort PQ47 / Optional DCC Adaptive', de: 'Komfort-PQ47 / Optional DCC', ru: 'Комфорт PQ47 / Опц. DCC' },
      bootVolume: '603 L / 1,731 L'
    },
    engines: [
      {
        id: '3.6-v6-fsi-300',
        isDefault: true,
        fuelType: 'petrol',
        hp: 300,
        fullName: '2011–2014 VW Passat B7 Variant 3.6 V6 4MOTION',
        engineBadge: '3.6L VR6 FSI • 300 HP',
        engineSubLabel: {
          en: '3.6L VR6 NA (BWS) • 6-DSG DQ250 • 350 Nm',
          de: '3,6L VR6 Sauger (BWS) • 6-DSG DQ250 • 350 Nm',
          ru: '3,6L VR6 Атмо (BWS) • 6-DSG DQ250 • 350 Н·м'
        },
        originalMsrp: { en: '€44,550', de: '44.550 €', ru: '€44 550' },
        estUsedPrice: '€15,800',
        rarityLabel: { en: 'Ultimate Sleeper Estate', de: 'Ultimativer V6-Sleeper', ru: 'Абсолютный слипер' },
        perkLabel: { en: '300 HP VR6 Sound · Haldex AWD · 603 L Boot', de: '300-PS-VR6-Klang · 4MOTION · 603 L', ru: 'Звук 300-сильного VR6 · 4MOTION' },
        remarkablePositives: {
          en: [
            'One of the last naturally aspirated 300 HP VR6 estates',
            'Discreet Highline estate shell hides 5.7 s launch pace',
            'Haldex 4MOTION + DQ250 delivers all-weather grip',
            'Legendary turbo-VR6 headroom (600–700+ HP built)',
            'Massive 603 L / 1,731 L family practicality & 2,200 kg tow'
          ],
          de: [
            'Einer der letzten 300-PS-VR6-Saug-Kombis überhaupt',
            'Dezente Highline-Optik tarnt echte 5,7-s-Sprintkraft',
            '4MOTION + DQ250 liefern Allwetter-Traktion ab Stand',
            'Legendäres Turbo-VR6-Potenzial (600–700+ PS gebaut)',
            'Volle 603–1.731 L Alltag & 2.200 kg Anhängelast'
          ],
          ru: [
            'Один из последних атмосферных VR6 на 300 л.с.',
            'Скромный кузов Highline скрывает разгон 5,7 с',
            '4MOTION и мокрая DQ250 дают зацеп круглый год',
            'Легендарный потенциал VR6 Turbo (600–700+ л.с.)',
            'Полные 603–1 731 л багажника и прицеп 2 200 кг'
          ]
        },
        notableNegatives: {
          en: [
            'Heavy 1,750 kg kerb weight dulls tight circuit agility',
            'Rear-mounted VR6 timing chains require gearbox out',
            'Thirsty 10.5–12.2 L/100km of 98 RON fuel',
            'Naturally aspirated Stage 1–2 gains stay modest',
            'High tax, insurance, and front brake/tyre wear'
          ],
          de: [
            'Hohes Gewicht (1.750 kg) bremst enge Kurvenagilität',
            'Rückseitige VR6-Steuerkette erfordert Getriebeausbau',
            'Durstige 10,5–12,2 L/100km Super Plus (ROZ 98)',
            'Sauger-Stage-1–2 bringt nur moderate Mehrleistung',
            'Hohe Steuer, Versicherung & Vorderachs-Verschleiß'
          ],
          ru: [
            'Большая масса 1 750 кг снижает юркость на треке',
            'Задние цепи VR6 требуют снятия коробки передач',
            'Высокий расход 10,5–12,2 л/100 км бензина АИ-98',
            'Атмосферные Stage 1–2 дают скромную прибавку',
            'Высокий налог, страховка и износ передних тормозов'
          ]
        },
        tuningStages: [
          {
            id: 'stock',
            label: { en: 'Stock', de: 'Serie', ru: 'Сток' },
            hp: 300,
            nm: 350,
            sprint0100: '5.7 s',
            sprint100200: '15.8 s',
            quarterMile: '14.0 s @ 162 km/h',
            estCost: '€0',
            riskTier: 'stock',
            mods: { en: 'Factory BWS 3.6L VR6 FSI & DQ250 wet DSG', de: 'Serien-BWS-3.6L-VR6 & DQ250 Nass-DSG', ru: 'Заводской BWS 3.6 VR6 и DQ250 DSG' },
            notes: { en: 'Iconic smooth NA baseline.', de: 'Kultivierte Serien-Saugmotor-Basis.', ru: 'Харизматичный атмосферный эталон.' }
          },
          {
            id: 'stage1',
            label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' },
            hp: 320,
            nm: 375,
            sprint0100: '5.4 s',
            sprint100200: '14.4 s',
            quarterMile: '13.7 s @ 166 km/h',
            estCost: '€800–€1,200',
            riskTier: 'safe',
            mods: { en: 'ECU + DQ250 DSG remap (98+ RON) & cat-back exhaust', de: 'ECU- + DQ250-Optimierung & Abgasanlage ab Kat', ru: 'Чип ЭБУ + DQ250 (АИ-98) и выхлоп cat-back' },
            notes: { en: 'Sharper throttle, raised limiter & fuller VR6 soundtrack.', de: 'Schärferes Ansprechen & satterer VR6-Klang.', ru: 'Острее отклик и ярче звук VR6.' }
          },
          {
            id: 'stage2',
            label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' },
            hp: 340,
            nm: 395,
            sprint0100: '5.1 s',
            sprint100200: '13.1 s',
            quarterMile: '13.4 s @ 170 km/h',
            estCost: '€2,800–€4,500',
            riskTier: 'moderate',
            mods: { en: 'Sport headers/cats, intake, cams & custom NA tune', de: 'Fächerkrümmer/Sportkats, Ansaugung, Nockenwellen', ru: 'Коллектор, спорткаты, впуск и распредвалы' },
            notes: { en: 'Max natural-aspiration response while staying streetable.', de: 'Maximale Sauger-Agilität bei voller Alltagstauglichkeit.', ru: 'Максимум атмосферного потенциала на каждый день.' }
          },
          {
            id: 'stage3',
            label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' },
            hp: 480,
            nm: 540,
            sprint0100: '4.1 s',
            sprint100200: '8.9 s',
            quarterMile: '12.2 s @ 188 km/h',
            estCost: '€10,000–€15,000',
            riskTier: 'high',
            mods: { en: 'Centrifugal supercharger or single-turbo kit + DQ250 clutch', de: 'Kompressor- oder Single-Turbo-Kit + DQ250-Kupplung', ru: 'Компрессор или турбо-кит + усиленная DQ250' },
            notes: { en: 'Transforms the estate into a 290+ km/h Autobahn weapon.', de: 'Macht den Kombi zum 290+ km/h Autobahn-Schreck.', ru: 'Превращает универсал в автобанного монстра.' }
          },
          {
            id: 'stage4',
            label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' },
            hp: 650,
            nm: 720,
            sprint0100: '3.4 s',
            sprint100200: '6.3 s',
            quarterMile: '11.2 s @ 206 km/h',
            estCost: '€20,000–€32,000',
            riskTier: 'extreme',
            mods: { en: 'Forged VR6 internals, billet turbo, built DQ500 swap', de: 'Schmiedemotor, großer Turbo, DQ500-Umbau', ru: 'Кованый VR6, большой турбо и свап DQ500' },
            notes: { en: 'Supercar-slaying German sleeper estate.', de: 'Legendärer VR6-Turbo-Sleeper auf Supersport-Niveau.', ru: 'Легендарный слипер уровня суперкаров.' }
          }
        ],
        subStats: {
          accelerationSpeed: { score: 8.1, badges: { en: ['5.7s 0–100', '14.0s 1/4 Mile'], de: ['5,7s 0–100', '14,0s 1/4 Meile'], ru: ['5,7с 0–100', '14,0с квотер'] } },
          throttlePowerband: { score: 8.5, badges: { en: ['Instant NA VR6'], de: ['Direkter Sauger'], ru: ['Мгновенный атмо'] } },
          gearboxEngagement: { score: 7.4, badges: { en: ['Crisp DQ250 DSG'], de: ['Flottes DQ250'], ru: ['Быстрая DQ250'] } },
          exhaustSoundCharacter: { score: 9.4, badges: { en: ['Iconic VR6 Howl'], de: ['Legendärer VR6-Sound'], ru: ['Культовый звук VR6'] } },
          corneringBalanceGrip: { score: 7.3, badges: { en: ['Haldex 4MOTION'], de: ['4MOTION-Traktion'], ru: ['Зацеп 4MOTION'] } },
          steeringFeedback: { score: 6.4, badges: { en: ['Calm Highway EPS'], de: ['Ruhige EPS-Lenkung'], ru: ['Спокойный EPS'] } },
          brakingTrackFade: { score: 7.8, badges: { en: ['345 mm R36 Brakes'], de: ['345 mm R36-Bremse'], ru: ['345 мм от R36'] } },
          trackHardwareCooling: { score: 6.8, badges: { en: ['Add Oil Cooler'], de: ['Ölkühler ratsam'], ru: ['Нужен маслокулер'] } },
          rawnessAnalogFeel: { score: 7.9, badges: { en: ['Pure NA Character'], de: ['Echter Sauger'], ru: ['Честный характер'] } },
          drivingPositionCockpit: { score: 7.4, badges: { en: ['Supportive Highline'], de: ['Gute Highline-Sitze'], ru: ['Удобный Highline'] } },
          presenceSpecialness: { score: 9.0, badges: { en: ['Stealth V6 Sleeper'], de: ['Dezenter V6-Sleeper'], ru: ['Скрытый V6-слипер'] } },
          powerGainsPotential: { score: 7.2, badges: { en: ['Huge Turbo Potential'], de: ['Turbo-VR6-Basis'], ru: ['База VR6 Turbo'] } },
          internalsHeadroom: { score: 8.6, badges: { en: ['Stout Cast-Iron Block'], de: ['Robuster Grauguss'], ru: ['Крепкий чугун'] } },
          aftermarketEcosystem: { score: 8.2, badges: { en: ['Huge VR6 Scene'], de: ['Große VR6-Szene'], ru: ['Огромная база VR6'] } },
          enthusiastReliability: {
            score: 7.3,
            badges: { en: ['Check Rear Chain'], de: ['Kette prüfen'], ru: ['Контроль цепей'] },
            dossier: {
              en: {
                headline: 'Robust Cast-Iron BWS VR6 — Respect Rear Timing Chains & Haldex Fluids',
                strengths: ['Naturally aspirated iron block avoids turbo wear and handles high mileage well.'],
                watchouts: ['Transmission-side timing chain stretch and clogged Haldex Gen4 pump screens.'],
                beforeYouBuy: ['Dead-cold listen behind engine bay for chain rattle', 'Verify 60k km DQ250 + Haldex fluid stamps', 'Inspect 345 mm brakes and DCC dampers'],
                trackAndTuningNotes: ['Add an upgraded oil cooler and fresh brake fluid before repeated Autobahn or circuit sessions.']
              },
              de: {
                headline: 'Robuster BWS-VR6-Block — Rückseitige Kette & Haldex-Öl beachten',
                strengths: ['Saugmotor aus Grauguss ohne anfällige Turbolader-Technik.'],
                watchouts: ['Getriebeseitige Steuerketten und verstopfte Haldex-Gen4-Siebe.'],
                beforeYouBuy: ['Kaltstart auf Rasseln aus dem hinteren Motorraum prüfen', '60-Tkm-Service für DQ250 & Haldex checken', '345-mm-Bremse und DCC-Dämpfer prüfen'],
                trackAndTuningNotes: ['Vor wiederholten Vollgas- oder Track-Stints zusätzlichen Ölkühler und frische Bremsflüssigkeit verbauen.']
              },
              ru: {
                headline: 'Крепкий чугунный BWS VR6 — следите за цепями и маслом Haldex',
                strengths: ['Атмосферный чугунный блок лишён проблем с турбинами.'],
                watchouts: ['Растяжение задних цепей ГРМ и засорение сетки насоса Haldex Gen4.'],
                beforeYouBuy: ['Послушать холодный пуск со стороны КПП на треск цепи', 'Проверить чеки масла DQ250 и Haldex раз в 60к', 'Осмотреть тормоза 345 мм и стойки DCC'],
                trackAndTuningNotes: ['Перед активной ездой на трассе или треке установите дополнительный маслокулер.']
              }
            }
          },
          consumablesPartsCost: {
            score: 4.8,
            badges: { en: ['VR6 Chain & Fuel'], de: ['Kette & Super Plus'], ru: ['Цепи и АИ-98'] },
            repairGuide: {
              routine: [
                { action: { en: 'DQ250 DSG + Haldex Gen4 oil & screen service', de: 'DQ250-DSG- & Haldex-Öl inkl. Siebreinigung', ru: 'Масло DQ250 и Haldex с чисткой сетки' }, when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' }, cost: '€420–€590' }
              ],
              critical: [
                { action: { en: 'Rear-mounted VR6 timing chain kit (gearbox out)', de: 'Rückseitiger VR6-Steuerkettensatz', ru: 'Задний комплект цепей ГРМ VR6' }, when: { en: '170,000–225,000 km', de: '170.000–225.000 km', ru: '170–225 тыс. км' }, cost: '€2,400–€3,800', risk: { en: 'Bent valves', de: 'Ventilschaden', ru: 'Загиб клапанов' }, damage: '€4,500–€6,800' }
              ]
            }
          },
          collectorResaleValue: { score: 8.8, badges: { en: ['Future Classic VR6'], de: ['Kommender Klassiker'], ru: ['Будущая классика'] } },
          weekendDailyUsability: { score: 9.1, badges: { en: ['Full 603 L Estate'], de: ['Voller 603-L-Kombi'], ru: ['Полный универсал'] } }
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
  inDepth: {
    defaultEngineId: '3.6-v6-fsi-300',
    verdict: {
      en: 'The **VW Passat B7 Variant 3.6 V6 FSI 4MOTION** is the ultimate German Q-car estate: **300 HP**, an unmistakable narrow-angle VR6 soundtrack, **Haldex 4MOTION traction**, and a discreet Highline body with **603–1,731 L of luggage space**.\n\nWhile **1,750 kg** keeps it from being a nimble circuit toy, its **DQ250 wet DSG**, **345 mm R36-spec brakes**, and stout cast-iron block make it a thrilling Autobahn weapon and a legendary **turbo-VR6 tuning platform**. Prioritize unmodified cars with documented **Haldex Gen4** and **rear timing-chain** care.',
      de: 'Der **VW Passat B7 Variant 3.6 V6 FSI 4MOTION** ist der ultimative deutsche Understatement-Kombi: **300 PS**, unverwechselbarer VR6-Sound, **Haldex-4MOTION-Allrad** und dezente Highline-Optik mit **603–1.731 L Kofferraum**.\n\nMit **1.750 kg** ist er kein leichtfüßiges Rennstrecken-Tool, doch **DQ250-Nass-DSG**, **345-mm-Bremse** und der robuste Grauguss-Block machen ihn zum souveränen Autobahngleiter und zur legendären **Turbo-VR6-Basis**. Setze auf unverbastelte Exemplare mit belegtem **Haldex-** und **Steuerketten-Service**.',
      ru: '**VW Passat B7 Variant 3.6 V6 FSI 4MOTION** — эталонный немецкий слипер: **300 л.с.**, неповторимый голос VR6, **полный привод Haldex 4MOTION** и скромный кузов Highline с багажником **603–1 731 л**.\n\nМасса **1 750 кг** не делает его лёгким трек-каром, но **мокрая DSG DQ250**, **тормоза 345 мм** и крепкий чугунный блок превращают его в быстрый автобанный крейсер и культовую базу под **VR6 Turbo**. Ищите стоковые машины с историей обслуживания **Haldex** и **цепей ГРМ**.'
    }
  }
});
