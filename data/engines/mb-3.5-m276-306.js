// ============================================================================
// AUTO DUEL -- Shared Engine: mb-3.5-m276-306
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'mb-3.5-m276-306',
  definition: {
    engines: [
      {
        id: 'mb-3.5-m276-306',
        fuelType: 'petrol',
        hp: 306,
        specOverrides: {
          forcedInduction: '@na',
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '370 Nm @ 3,500 rpm',
          passingPunch: { en: 'Rapid 306 HP V6 Express', de: 'Souveräner 306-PS-Express', ru: 'Мощнейший 306-сильный V6' }
        },
        subStats: {
          powertrainDurability: {
            score: 9.3,
            badges: {
              en: ['Bulletproof Modern M276 V6', 'Check Tensioner Valves (2011–12)'],
              de: ['Sehr robuster M276-V6', 'Spanner-Ventile 2011–12 prüfen'],
              ru: ['Один из лучших V6 M276', 'Клапаны натяжителей (2011–12)']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M276 DE35 · 3,498 cc 60° V6' },
                  {
                    k: 'architecture',
                    v: {
                      en: '60° V6 Aluminium · 306 HP Direct Injection + 7G-Tronic Plus',
                      de: '60°-V6 Alu · 306 PS Direkteinspritzung + 7G-Tronic Plus',
                      ru: 'V6 60° алюминий · 306 л.с. DI + 7G-Tronic Plus'
                    }
                  }
                ],
                note: {
                  en: 'Crown jewel of the non-AMG Mercedes range: 6.0 s sprint, only 8.8 L/100km, and rock-solid M276 reliability once chain check-valves are updated.',
                  de: 'Krönung aller Nicht-AMG-Mercedes: 6,0 s auf 100, nur 8,8 L Verbrauch und sehr hoher M276-Langzeitqualität.',
                  ru: 'Жемчужина линейки Mercedes (кроме AMG): 6,0 с до 100, расход всего 8,8 л и отличный ресурс мотора M276.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol',
              timingDrive: '@timingDynamic'
            },
            dossier: {
              en: {
                headline: 'Mercedes’ Modern 60° M276 V6— 306 HP Muscle with Class-Leading Reliability & Economy',
                strengths: [
                  'True 60° V6 Architecture: Eliminates the M272’s balance shaft entirely, delivering smoother operation and vastly better durability.',
                  'Multi-spark ignition and BlueDirect injection cut consumption to ~8.8 L/100km despite 306 HP.',
                  'Expected to run 280,000–300,000+ km with basic scheduled maintenance.'
                ],
                watchouts: [
                  '2011–2012 builds can rattle for 2 seconds on cold start if early chain tensioners lack check-valves (straightforward Mercedes TSB update).',
                  'High-mileage piezo injectors and camshaft position sensors (oil wicking check) are worth inspecting.'
                ],
                beforeYouBuy: [
                  'Start the engine dead cold with the bonnet open: a sharp 2-second rattle points to missing upgraded timing chain check valves.',
                  'Listen to a stone-cold start for steady idle and zero metallic timing-chain rattle.',
                  'Check the oil dipstick and coolant expansion tank for clean fluids without milky residue.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50,000 km • 1–3 yrs',
                    action: 'Annual 8-litre synthetic oil change (every 10–15k / 1 yr) & 2-yr brake fluid flush',
                    cost: '€190–300',
                    ifIgnored: 'Stretched V6 oil intervals coat timing gears & gum up plastic intake flaps early',
                    damageCost: '€1,800–3,000'
                  },
                  {
                    tier: 'yellow',
                    km: '50,000–100,000 km • 4–7 yrs',
                    action: 'Change 7G-Tronic auto oil (60k / 4–5 yrs), plugs & check 6-yr aging belt, seals & cam-sensor oil blockers & 4MATIC oil',
                    cost: '€420–680',
                    ifIgnored: 'Aged "lifetime" gearbox fluid wears 7-speed plate & 6-yr plastic seals dry/weep',
                    damageCost: '€1,600–2,700'
                  },
                  {
                    tier: 'yellow',
                    km: '100,000–135,000 km • 7–9 yrs',
                    action: 'Fit protective oil-blocker pigtails on front cam sensors & fresh plugs',
                    cost: '€250–400',
                    ifIgnored: 'Creeping oil silently ruins sensors and main engine computer (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,600–2,800'
                  },
                  {
                    tier: 'orange',
                    km: '125,000–170,000 km • 9–11 yrs',
                    action: 'Install updated chain tensioners & check valves if cold rattle appears',
                    cost: '€700–1,200',
                    ifIgnored: 'Dry cold starts wear timing chains and cam gears prematurely (components & fluids also degrade over years)',
                    damageCost: '€2,800–4,600'
                  },
                  {
                    tier: 'orange',
                    km: '160,000–205,000 km • 11–13 yrs',
                    action: 'Reseal front timing covers & replace aging ignition coils / coolant hose',
                    cost: '€550–900',
                    ifIgnored: 'Oil dripping onto alternator & sudden highway misfires',
                    damageCost: '€1,400–2,300'
                  },
                  {
                    tier: 'orange',
                    km: '195,000–245,000 km • 13–15+ yrs',
                    action: 'Clean direct-injection intake carbon, change gearbox fluid & engine mounts',
                    cost: '€700–1,100',
                    ifIgnored: 'Rough idle, sluggish throttle & worn 7-speed gearbox clutches (rubber/plastic & seals also harden with age)',
                    damageCost: '€2,000–3,200'
                  }
                ]
              },
              de: {
                headline: 'Moderner 60°-V6 (M276, 306 PS)— die Krone der nicht-AMG Mercedes mit Top-Haltbarkeit',
                strengths: [
                  'Konstruktiv robuster als der alte M272 und extrem laufruhig.',
                  'Trotz 306 PS liegt der Realverbrauch dank BlueDirect bei rund 8,8 L/100km.',
                  'Läuft bei normaler Grundwartung zuverlässig 280.000–300.000+ km.'
                ],
                watchouts: [
                  'Frühe 2011–2012er M276 können beim Kaltstart kurz rasseln, falls noch keine Rückschlagventile an den Kettenspannern verbaut wurden (einfaches Update).',
                  'Stecker der Nockenwellensensoren auf Ölfeuchtigkeit kontrollieren.'
                ],
                beforeYouBuy: [
                  'Kaltstart bei offener Haube anhören: Ein kurzes, hartes Rasseln für 2 Sekunden deutet auf fehlende Rückschlagventile an den Kettenspannern hin.',
                  'Die vier vorderen Nockenwellen-Stecker auf Ölfeuchte prüfen, bevor Öl in den Kabelbaum kriecht.',
                  'Vordere Stirndeckel auf Schwitzöl prüfen und saubere Schaltvorgänge der 7G-Plus-Automatik testen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50.000 km • 1–3 J.',
                    action: 'Jährlich die 8 Liter Synthetiköl wechseln (10–15 Tkm) & alle 2 J. Bremsflüssigkeit erneuern',
                    cost: '190–300 €',
                    ifIgnored: 'Überzogenes V6-Altöl verschleißt Steuerketten-Zahnräder & verklebt Saugrohrklappen',
                    damageCost: '1.800–3.000 €'
                  },
                  {
                    tier: 'yellow',
                    km: '50.000–100.000 km • 4–7 J.',
                    action: '7G-Tronic-Öl (60 Tkm / 4–5 J.) & Kerzen wechseln sowie 6-J.-Riemen, Dichtungen & Ölstoppkabel & ggf. 4MATIC-Öl prüfen',
                    cost: '420–680 €',
                    ifIgnored: 'Alterndes Automatiköl ruiniert die Steuerplatte; Kunststoffdichtungen härten aus',
                    damageCost: '1.600–2.700 €'
                  },
                  {
                    tier: 'yellow',
                    km: '100.000–135.000 km • 7–9 J.',
                    action: 'Ölstoppkabel an den vorderen Sensoren nachrüsten & Zündkerzen wechseln',
                    cost: '250–400 €',
                    ifIgnored: 'Kriechöl wandert bis in Lambdasonden und Motorsteuergerät (Bauteile & Flüssigkeiten altern auch mit den Jahren)',
                    damageCost: '1.600–2.800 €'
                  },
                  {
                    tier: 'orange',
                    km: '125.000–170.000 km • 9–11 J.',
                    action: 'Verbesserte Kettenspanner & Rückschlagventile bei Kaltstartrasseln einbauen',
                    cost: '700–1.200 €',
                    ifIgnored: 'Trockene Kaltstarts verschleißen Kette und Nockenwellenversteller (Bauteile & Flüssigkeiten altern auch mit den Jahren)',
                    damageCost: '2.800–4.600 €'
                  },
                  {
                    tier: 'orange',
                    km: '160.000–205.000 km • 11–13 J.',
                    action: 'Vordere Stirndeckel abdichten sowie Zündspulen & Kühlschlauch erneuern',
                    cost: '550–900 €',
                    ifIgnored: 'Öl tropft auf die Lichtmaschine & plötzliche Zündaussetzer (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.400–2.300 €'
                  },
                  {
                    tier: 'orange',
                    km: '195.000–245.000 km • 13–15+ J.',
                    action: 'Einlasskanäle reinigen, Automatiköl wechseln & Motorlager tauschen',
                    cost: '700–1.100 €',
                    ifIgnored: 'Unruhiger Leerlauf, träge Gasannahme & Getriebeverschleiß (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '2.000–3.200 €'
                  }
                ]
              },
              ru: {
                headline: 'Современный 60° V6 (M276, 306 л.с.)— лучший не-AMG двигатель Mercedes с огромным ресурсом',
                strengths: [
                  'Лишён слабых мест предыдущего M272 и работает мягче.',
                  'При 306 л.с. реальный расход составляет около 8,8 л/100 км.',
                  'При регулярном базовом обслуживании ресурс составляет 280 000–300 000+ км.'
                ],
                watchouts: [
                  'На моторах 2011–2012 гг. возможен короткий треск при холодном пуске— лечится установкой обратных клапанов и новых натяжителей цепи.',
                  'Проверять разъёмы датчиков распредвала на сухость и следить за качеством бензина.'
                ],
                beforeYouBuy: [
                  'При открытом капоте на холодную послушайте первые 2 секунды: резкий треск говорит об износе натяжителей без обратных клапанов.',
                  'Осмотрите четыре передних разъёма датчиков распредвалов— масло не должно идти по проводам в проводку.',
                  'Послушать запуск на холодную— холостой ход должен быть ровным без металлического звона цепи.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50 000 км • 1–3 года',
                    action: 'Ежегодная замена 8 литров синтетики (раз в 10–15 тыс.) и смена тормозной раз в 2 года',
                    cost: '€190–300',
                    ifIgnored: 'Редкие ТО ускоряют износ звёзд V6 и закоксовывают пластиковые заслонки впуска',
                    damageCost: '€1 800–3 000'
                  },
                  {
                    tier: 'yellow',
                    km: '50 000–100 000 км • 4–7 лет',
                    action: 'Сменить масло 7G-Tronic (60 тыс. / 4–5 лет), свечи, осмотреть стареющий ремень и защиту проводки от масла',
                    cost: '€420–680',
                    ifIgnored: '«Вечное» масло АКПП стареет и бьёт по плате, а пластик и сальники к 6 годам текут',
                    damageCost: '€1 600–2 700'
                  },
                  {
                    tier: 'yellow',
                    km: '100 000–135 000 км • 7–9 лет',
                    action: 'Установить защитные переходники на передние датчики и заменить свечи',
                    cost: '€250–400',
                    ifIgnored: 'Масло по жгуту проводов выводит из строя блок управления (узлы и жидкости также стареют с годами)',
                    damageCost: '€1 600–2 800'
                  },
                  {
                    tier: 'orange',
                    km: '125 000–170 000 км • 9–11 лет',
                    action: 'Поставить обновлённые натяжители и обратные клапаны при шуме на запуске',
                    cost: '€700–1 200',
                    ifIgnored: 'Масляное голодание при пуске изнашивает цепи и фазорегуляторы (узлы и жидкости также стареют с годами)',
                    damageCost: '€2 800–4 600'
                  },
                  {
                    tier: 'orange',
                    km: '160 000–205 000 км • 11–13 лет',
                    action: 'Переуплотнить передние крышки, заменить катушки и шланг охлаждения',
                    cost: '€550–900',
                    ifIgnored: 'Масло попадает на генератор, возникают пропуски зажигания (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€1 400–2 300'
                  },
                  {
                    tier: 'orange',
                    km: '195 000–245 000 км • 13–15+ лет',
                    action: 'Очистить впуск от нагара, поменять масло в АКПП и опоры двигателя',
                    cost: '€700–1 100',
                    ifIgnored: 'Вибрация на холостых, вялый отклик и износ автомата (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€2 000–3 200'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 8.1,
            badges: {
              en: ['370 Nm Strong Mid-Range', 'No Downshift Needed To Pass'],
              de: ['370 Nm kräftiger Durchzug', 'Überholen ohne Herunterschalten'],
              ru: ['370 Н·м тяги в середине', 'Уверенный обгон без кикдауна']
            }
          }
        }
      }
    ]
  }
});
