// ============================================================================
// AUTO DUEL -- Shared Engine: vag-1.8-tsi-ea888-160
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-1.8-tsi-ea888-160',
  definition: {
    engines: [
      {
        id: 'vag-1.8-tsi-ea888-160',
        fuelType: 'petrol',
        hp: 160,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '250 Nm @ 1,500 rpm',
          passingPunch: { en: 'Instant 250 Nm Surge', de: 'Sofortiger 250-Nm-Schub', ru: 'Мгновенный подхват 250 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 2.6,
            badges: {
              en: ['Piston Ring Oil Consumption Risk', 'Verify Rebuild Invoice Before Buying'],
              de: ['Kolbenring-Ölverbrauch-Risiko', 'Nur mit überholten Kolben kaufen'],
              ru: ['Риск масложора (кольца поршней)', 'Брать только после замены поршневой']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'CDAA / BZB (EA888) · 1,798 cc' },
                  { k: 'architecture', v: { en: 'Inline-4 Cast-Iron Block · Turbo + Chain (Oil-Ring Watchout)', de: 'Reihenvierzylinder Grauguss · Turbo + Kette (Kolbenring-Risiko)', ru: 'Рядный 4-цил. чугунный блок · Турбо + цепь (риск масложора)' } }
                ],
                note: {
                  en: 'Quick and refined, but 2009–2011 CDAA engines are infamous for clogged oil-control rings burning 1L/1,000 km and jumping chain tensioners.',
                  de: 'Flott und kultiviert, aber 2009–2011er CDAA-Motoren sind berüchtigt für Ölverbrauch (Kolbenringe) und überspringende Kettenspanner.',
                  ru: 'Быстрый и тихий, но моторы CDAA 2009–2011 печально известны масложором (кольца) и перескоком цепи ГРМ.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol',
              timingDrive: '@timingDynamic'
            },
            dossier: {
              en: {
                headline: 'Fast and Refined, but Infamous for Severe Oil Burning & Chain Tensioner Failure',
                lowScoreReasons: [
                  'Defective Piston Oil Rings (2008–2011 EA888 Gen 2): Factory 1.5 mm oil scraper rings clog with carbon, causing extreme oil consumption of 1L every 300–800 km. Permanent repair requires modified pistons and connecting rods (€2,500–€3,800).',
                  'Ratchet Timing Chain Tensioner Failure: Early hydraulic tensioner locking teeth can slip on a cold start, letting the chain jump timing and bend the intake valves (€2,000–€3,500+ engine damage).'
                ],
                strengths: [
                  'Strong 250 Nm low-end turbo pull and refined 4-cylinder delivery.',
                  'Can reach 200,000–240,000+ km only once upgraded pistons and the revised chain tensioner are fitted.'
                ],
                watchouts: [
                  'Plastic water pump and thermostat housing mounted on the block are prone to cracking and leaking coolant.',
                  'Direct-injection intake valves build up carbon deposits past 100,000 km, causing rough cold idle.'
                ],
                beforeYouBuy: [
                  'Demand workshop invoices proving the piston & connecting-rod oil-consumption rebuild was completed.',
                  'Verify the revised timing chain & tensioner kit was installed and listen to a dead-cold start for rattle.',
                  'Wipe inside the tailpipe — thick, greasy black soot warns that the engine is actively burning oil.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50,000 km / 3–4 yrs', action: 'Strict 10,000–12,000 km full-synthetic oil changes & spark plugs', cost: '€150–€230', ifIgnored: 'Extended oil intervals accelerate timing chain and turbo wear', damageCost: '€1,300–€2,400' },
                  { tier: 'yellow', km: '60,000–90,000 km / 5–7 yrs', action: 'Inspect plastic coolant pump housing, hoses & PCV valve diaphragm', cost: '€280–€480', ifIgnored: 'Cracked plastic cooling parts cause sudden overheating', damageCost: '€1,000–€2,000' },
                  { tier: 'orange', km: '80,000–120,000 km / 6–9 yrs', action: 'Timing chain tensioner & piston ring failure — full timing chain & guide rail kit', cost: '€850–€1,450', ifIgnored: 'Jumped timing chain bends valves and wrecks top end', damageCost: '€2,800–€4,800' },
                  { tier: 'orange', km: '120,000–160,000 km / 8–10 yrs', action: 'Intake valve walnut blasting (direct injection) & turbo wastegate check', cost: '€380–€750', ifIgnored: 'Carbon buildup causes misfires; seized wastegate cuts boost', damageCost: '€1,100–€1,900' },
                  { tier: 'red', km: '160,000–200,000 km / 10–12 yrs', action: 'Replace clutch / DSG mechatronic service & piston ring / oil seal check', cost: '€800–€1,600', ifIgnored: 'Heavy oil consumption destroys catalytic converter', damageCost: '€2,200–€3,800' },
                  { tier: 'red', km: '200,000–250,000 km / 12+ yrs', action: 'Refresh suspension wishbones, dampers, wheel bearings & engine mounts', cost: '€800–€1,400', ifIgnored: 'Clunking front axle and uneven tire wear', damageCost: '€1,400–€2,200' }
                ]
              },
              de: {
                headline: 'Spritzig & kultiviert, aber berüchtigt für extremen Ölverbrauch & Kettenspanner-Schäden',
                lowScoreReasons: [
                  'Fehlerhafte Kolbenringe (2008–2011 EA888 Gen 2): Zu kleine Ölabstreifbohrungen verkoken und führen zu massivem Ölverbrauch von bis zu 1 Liter auf 300–800 km. Dauerhafte Abhilfe schaffen nur geänderte Kolben & Pleuel (2.500–3.800 €).',
                  'Versagender Steuerkettenspanner: Der frühe Ratschen-Kettenspanner kann beim Kaltstart überspringen und zu einem kapitalen Motorschaden durch krumme Ventile führen (2.000–3.500 €+).'
                ],
                strengths: [
                  'Kräftige 250 Nm schon ab niedriger Drehzahl und sehr kultivierter Motorlauf.',
                  'Erreicht 200.000–240.000+ km erst dann zuverlässig, wenn geänderte Kolben und der neue Kettenspanner verbaut wurden.'
                ],
                watchouts: [
                  'Das am Block montierte Kunststoff-Wasserpumpen- und Thermostatgehäuse neigt zu Rissen und Kühlmittelverlust.',
                  'Direkteinspritzung führt ab ca. 100.000 km zu verkokten Einlassventilen und unruhigem Kaltleerlauf.'
                ],
                beforeYouBuy: [
                  'Unbedingt Werkstattrechnungen über eine vollständige Kolben-/Pleuel-Überholung gegen Ölverbrauch verlangen.',
                  'Nachweis für den geänderten Steuerketten- & Spannersatz prüfen und beim Kaltstart genau auf Rasseln achten.',
                  'Auspuffendrohr innen auswischen — dicker, öliger Ruß verrät akuten Ölverbrauch.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50.000 km / 3–4 J.', action: 'Strikter 10.000–12.000 km Ölwechsel & Zündkerzen-Service', cost: '150–230 €', ifIgnored: 'Lange Intervalle beschleunigen Ketten- & Turboverschleiß', damageCost: '1.300–2.400 €' },
                  { tier: 'yellow', km: '60.000–90.000 km / 5–7 J.', action: 'Kunststoff-Wasserpumpe, Schläuche & Kurbelgehäuseentlüftung prüfen', cost: '280–480 €', ifIgnored: 'Spröde Kunststoffteile führen zu plötzlichem Kühlmittelverlust', damageCost: '1.000–2.000 €' },
                  { tier: 'orange', km: '80.000–120.000 km / 6–9 J.', action: 'Kettenspanner- & Kolbenring-Versagen — Steuerkettensatz inkl. Spanner & Schienen', cost: '850–1.450 €', ifIgnored: 'Übersprungene Kette verursacht kapitalen Motorschaden', damageCost: '2.800–4.800 €' },
                  { tier: 'orange', km: '120.000–160.000 km / 8–10 J.', action: 'Einlassventile reinigen (Verkokung) & Turbolader-Gestänge prüfen', cost: '380–750 €', ifIgnored: 'Zündaussetzer durch Ruß; klemmendes Gestänge kostet Ladedruck', damageCost: '1.100–1.900 €' },
                  { tier: 'red', km: '160.000–200.000 km / 10–12 J.', action: 'Kupplung / DSG-Service & Kolbenringe / Dichtungen auf Ölverbrauch prüfen', cost: '800–1.600 €', ifIgnored: 'Hoher Ölverbrauch ruiniert den Katalysator', damageCost: '2.200–3.800 €' },
                  { tier: 'red', km: '200.000–250.000 km / 12+ J.', action: 'Querlenker, Stoßdämpfer, Radlager & Motorlager überholen', cost: '800–1.400 €', ifIgnored: 'Polternde Vorderachse & TÜV-Durchfall', damageCost: '1.400–2.200 €' }
                ]
              },
              ru: {
                headline: 'Быстрый и тихий, но печально известен масложором и перескоком цепи',
                lowScoreReasons: [
                  'Дефектные маслосъёмные кольца (2008–2011 EA888 Gen 2): Узкие дренажные отверстия закоксовываются и вызывают расход масла до 1 л на 300–800 км. Надёжно лечится только заменой поршневой (€2 500–3 800).',
                  'Отказ натяжителя цепи ГРМ: Фиксатор старого гидронатяжителя срывается при холодном пуске, что ведёт к перескоку цепи и загибу клапанов (ремонт от €2 000–3 500+).'
                ],
                strengths: [
                  'Уверенная тяга 250 Н·м с низов и тихая, благородная работа двигателя.',
                  'Способен пройти 200 000–240 000+ км только после замены поршневой группы и обновлённого натяжителя цепи.'
                ],
                watchouts: [
                  'Пластиковый корпус помпы и термостата на блоке часто трескается и подтекает антифризом.',
                  'Прямой впрыск после 100 000 км даёт нагар на впускных клапанах и неровный холостой ход.'
                ],
                beforeYouBuy: [
                  'Требовать заказ-наряды на капремонт с заменой поршней и шатунов под толстые кольца.',
                  'Проверить документы о замене цепи с новым натяжителем и послушать пуск на полностью холодном моторе.',
                  'Провести пальцем внутри выхлопной трубы — жирный чёрный нагар говорит о сильном угаре масла.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–50 000 км / 3–4 года', action: 'Строгая замена масла каждые 10–12 тыс. км и свечей зажигания', cost: '€150–€230', ifIgnored: 'Редкие ТО ускоряют износ цепи ГРМ и турбины', damageCost: '€1 300–€2 400' },
                  { tier: 'yellow', km: '60 000–90 000 км / 5–7 лет', action: 'Проверка пластиковой помпы, патрубков и мембраны ВКГ', cost: '€280–€480', ifIgnored: 'Трещины пластика вызывают утечку антифриза и перегрев', damageCost: '€1 000–€2 000' },
                  { tier: 'orange', km: '80 000–120 000 км / 6–9 лет', action: 'Отказ натяжителя цепи и залегание колец — замена комплекта цепи и натяжителя', cost: '€850–€1 450', ifIgnored: 'Перескок цепи ведёт к встрече клапанов с поршнями', damageCost: '€2 800–€4 800' },
                  { tier: 'orange', km: '120 000–160 000 км / 8–10 лет', action: 'Чистка впускных клапанов от нагара и проверка актуатора турбины', cost: '€380–€750', ifIgnored: 'Пропуски зажигания и потеря наддува', damageCost: '€1 100–€1 900' },
                  { tier: 'red', km: '160 000–200 000 км / 10–12 лет', action: 'Замена сцепления / сервис DSG и контроль масложора (кольца/сальники)', cost: '€800–€1 600', ifIgnored: 'Высокий расход масла выводит из строя катализатор', damageCost: '€2 200–€3 800' },
                  { tier: 'red', km: '200 000–250 000 км / 12+ лет', action: 'Обновление рычагов подвески, амортизаторов, ступиц и опор мотора', cost: '€800–€1 400', ifIgnored: 'Стуки в подвеске и неравномерный износ шин', damageCost: '€1 400–€2 200' }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 6.7,
            badges: {
              en: ['250 Nm @ 1,500 rpm', 'Instant Mid-Range Surge'],
              de: ['250 Nm ab 1.500 U/min', 'Kräftiger Durchzug'],
              ru: ['250 Н·м с 1500 об/мин', 'Мощный подхват с низов']
            }
          }
        }
      }
    ]
  }
});
