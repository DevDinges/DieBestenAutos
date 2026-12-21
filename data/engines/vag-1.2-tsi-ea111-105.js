// ============================================================================
// AUTO DUEL -- Shared Engine: vag-1.2-tsi-ea111-105
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-1.2-tsi-ea111-105',
  definition: {
    engines: [
      {
        id: 'vag-1.2-tsi-ea111-105',
        fuelType: 'petrol',
        hp: 105,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '175 Nm @ 1,550 rpm',
          passingPunch: {
            en: 'Lively Low-End City Pull',
            de: 'Spritzig in der Stadt',
            ru: 'Бодрый подхват в городе'
          }
        },
        subStats: {
          powertrainDurability: {
            score: 4.3,
            badges: {
              en: ['Updated Chain Kit Fixes Stretch', 'Watch Cold-Start Rattle'],
              de: ['Verstärkter Kettensatz löst Problem', 'Kaltstart-Rasseln prüfen'],
              ru: ['Усиленный комплект цепи решает вопрос', 'Слушать треск на холодную']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'engineCode',
                    v: 'CBZB (EA111) · 1,197 cc'
                  },
                  {
                    k: 'architecture',
                    v: {
                      en: 'Inline-4 8V Aluminium · Small Turbo + Simplex Chain',
                      de: 'Reihenvierzylinder 8V Alu · Kleiner Turbo + Simplex-Kette',
                      ru: 'Рядный 4-цил. 8V алюминий · Турбо + тонкая цепь EA111'
                    }
                  }
                ],
                note: {
                  en: 'Frugal and punchy around town, but notorious for stretched EA111 simplex timing chains — verify updated chain kit receipt before buying.',
                  de: 'Sparsam und spritzig in der Stadt, aber berüchtigt für gelängte EA111-Simplex-Steuerketten — Nachweis über Kettentausch zwingend prüfen.',
                  ru: 'Экономичный и живой в городе, но известен растяжением тонкой цепи ГРМ EA111 — проверяйте историю её замены.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol',
              timingDrive: '@timingDynamic'
            },
            dossier: {
              en: {
                headline: 'Thrifty Small Turbo — Early Timing Chain Stretch Pulls Reliability Down',
                lowScoreReasons: [
                  'Premature Timing Chain Stretch (Pre-2012): Narrow single-row chain and early tensioners often rattle and stretch between 60,000 and 110,000 km (€850–€1,200 repair; fatal if skipped).',
                  'Turbo Wastegate Actuator & Oil Dilution: Sticking wastegate linkages cause limp mode, while short-trip fuel dilution accelerates chain wear.'
                ],
                strengths: [
                  'Very light fuel consumption and low annual road tax in city/commuter use.',
                  'Can reach 180,000–220,000+ km once the updated VAG chain kit is fitted and oil is changed every 10,000–12,000 km.'
                ],
                watchouts: [
                  'Ignition coil/spark-plug lead corrosion and direct-injection valve carbon buildup past 100,000 km.',
                  'Strict 10,000–12,000 km synthetic oil intervals are essential; avoid 30,000 km LongLife schedules.'
                ],
                beforeYouBuy: [
                  'Listen to a stone-cold start for a 2–3 second metallic chain rattle at startup.',
                  'Ask for invoices proving the upgraded VAG timing chain and tensioner kit were already installed.',
                  'Test smooth acceleration up to highway speed to verify zero wastegate hesitation or misfires.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50,000 km / 3–4 yrs',
                    action: 'Strict 10,000–12,000 km full-synthetic oil changes & spark plugs',
                    cost: '€150–€230',
                    ifIgnored: 'Extended oil intervals accelerate timing chain and turbo wear',
                    damageCost: '€1,300–€2,400'
                  },
                  {
                    tier: 'yellow',
                    km: '60,000–90,000 km / 5–7 yrs',
                    action: 'Inspect plastic coolant pump housing, hoses & PCV valve diaphragm',
                    cost: '€280–€480',
                    ifIgnored: 'Cracked plastic cooling parts cause sudden overheating',
                    damageCost: '€1,000–€2,000'
                  },
                  {
                    tier: 'orange',
                    km: '80,000–120,000 km / 6–9 yrs',
                    action: 'Timing chain stretch & tensioner failure — full timing chain & guide rail kit',
                    cost: '€850–€1,450',
                    ifIgnored: 'Jumped timing chain bends valves and wrecks top end',
                    damageCost: '€2,800–€4,800'
                  },
                  {
                    tier: 'orange',
                    km: '120,000–160,000 km / 8–10 yrs',
                    action: 'Intake valve walnut blasting (direct injection) & turbo wastegate check',
                    cost: '€380–€750',
                    ifIgnored: 'Carbon buildup causes misfires; seized wastegate cuts boost',
                    damageCost: '€1,100–€1,900'
                  },
                  {
                    tier: 'red',
                    km: '160,000–200,000 km / 10–12 yrs',
                    action: 'Replace clutch / DSG mechatronic service & piston ring / oil seal check',
                    cost: '€800–€1,600',
                    ifIgnored: 'Heavy oil consumption destroys catalytic converter',
                    damageCost: '€2,200–€3,800'
                  },
                  {
                    tier: 'red',
                    km: '200,000–250,000 km / 12+ yrs',
                    action: 'Refresh suspension wishbones, dampers, wheel bearings & engine mounts',
                    cost: '€800–€1,400',
                    ifIgnored: 'Clunking front axle and uneven tire wear',
                    damageCost: '€1,400–€2,200'
                  }
                ]
              },
              de: {
                headline: 'Sparsamer Mini-Turbo — frühe Steuerketten-Längung drückt die Zuverlässigkeit',
                lowScoreReasons: [
                  'Vorzeitige Steuerketten-Längung (bis 2012): Die schmale Einfachkette längt sich oft schon bei 60.000–110.000 km (850–1.200 € Wechselkosten; sonst droht Motorschaden).',
                  'Klemmendes Turbo-Wastegate & Ölverdünnung: Festsitzende Gestänge lösen Notlauf aus, und Kurzstrecken-Sprit im Öl beschleunigt den Kettenverschleiß.'
                ],
                strengths: [
                  'Sehr niedriger Verbrauch und geringe Kfz-Steuer im Stadt- und Pendelbetrieb.',
                  'Erreicht 180.000–220.000+ km, sobald der verstärkte Steuerkettensatz verbaut ist und Öl alle 10.000–12.000 km gewechselt wird.'
                ],
                watchouts: [
                  'Zündkabel/Zündspulen sowie Verkokung der Einlassventile durch Direkteinspritzung ab 100.000 km beachten.',
                  '30.000er-LongLife-Intervalle unbedingt meiden — jährliche Ölwechsel sind Pflicht.'
                ],
                beforeYouBuy: [
                  'Beim völlig kalten Motorstart genau auf ein 2–3 Sekunden langes Kettenrasseln achten.',
                  'Rechnung für den bereits verbauten verstärkten VAG-Steuerkettensatz vorlegen lassen.',
                  'Sauber bis 120 km/h durchbeschleunigen, um klemmendes Turbo-Wastegate oder Zündaussetzer auszuschließen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50.000 km / 3–4 J.',
                    action: 'Strikter 10.000–12.000 km Ölwechsel & Zündkerzen-Service',
                    cost: '150–230 €',
                    ifIgnored: 'Lange Intervalle beschleunigen Ketten- & Turboverschleiß',
                    damageCost: '1.300–2.400 €'
                  },
                  {
                    tier: 'yellow',
                    km: '60.000–90.000 km / 5–7 J.',
                    action: 'Kunststoff-Wasserpumpe, Schläuche & Kurbelgehäuseentlüftung prüfen',
                    cost: '280–480 €',
                    ifIgnored: 'Spröde Kunststoffteile führen zu plötzlichem Kühlmittelverlust',
                    damageCost: '1.000–2.000 €'
                  },
                  {
                    tier: 'orange',
                    km: '80.000–120.000 km / 6–9 J.',
                    action: 'Steuerkettenlängung & Spanner-Versagen — Steuerkettensatz inkl. Spanner & Schienen',
                    cost: '850–1.450 €',
                    ifIgnored: 'Übersprungene Kette verursacht kapitalen Motorschaden',
                    damageCost: '2.800–4.800 €'
                  },
                  {
                    tier: 'orange',
                    km: '120.000–160.000 km / 8–10 J.',
                    action: 'Einlassventile reinigen (Verkokung) & Turbolader-Gestänge prüfen',
                    cost: '380–750 €',
                    ifIgnored: 'Zündaussetzer durch Ruß; klemmendes Gestänge kostet Ladedruck',
                    damageCost: '1.100–1.900 €'
                  },
                  {
                    tier: 'red',
                    km: '160.000–200.000 km / 10–12 J.',
                    action: 'Kupplung / DSG-Service & Kolbenringe / Dichtungen auf Ölverbrauch prüfen',
                    cost: '800–1.600 €',
                    ifIgnored: 'Hoher Ölverbrauch ruiniert den Katalysator',
                    damageCost: '2.200–3.800 €'
                  },
                  {
                    tier: 'red',
                    km: '200.000–250.000 km / 12+ J.',
                    action: 'Querlenker, Stoßdämpfer, Radlager & Motorlager überholen',
                    cost: '800–1.400 €',
                    ifIgnored: 'Polternde Vorderachse & TÜV-Durchfall',
                    damageCost: '1.400–2.200 €'
                  }
                ]
              },
              ru: {
                headline: 'Экономичный турбомотор 1.2 — раннее растяжение цепи снижает оценку',
                lowScoreReasons: [
                  'Быстрое растяжение цепи ГРМ (до 2012 г.): Тонкая цепь и старый натяжитель часто вытягиваются уже к 60–110 тыс. км (замена €850–1 200; обрыв губит мотор).',
                  'Подклинивание актуатора турбины и разжижение масла: Закисание тяги вестгейта вызывает сброс тяги, а короткие поездки ускоряют износ цепи.'
                ],
                strengths: [
                  'Низкий расход топлива и минимальный налог в городском режиме.',
                  'Проходит 180 000–220 000+ км после установки усиленного комплекта цепи и при замене масла раз в 10–12 тыс. км.'
                ],
                watchouts: [
                  'Проверяйте высоковольтные провода, катушку и нагар на клапанах после 100 000 км.',
                  'Откажитесь от интервалов LongLife по 30 000 км в пользу ежегодной смены масла.'
                ],
                beforeYouBuy: [
                  'Послушать полностью холодный пуск — металлический треск первые 2–3 секунды говорит о растянутой цепи.',
                  'Попросить чеки на замену цепи обновлённым ремкомплектом VAG.',
                  'Проверить уверенный разгон без провалов и ошибок по наддуву или пропускам зажигания.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50 000 км / 3–4 года',
                    action: 'Строгая замена масла каждые 10–12 тыс. км и свечей зажигания',
                    cost: '€150–€230',
                    ifIgnored: 'Редкие ТО ускоряют износ цепи ГРМ и турбины',
                    damageCost: '€1 300–€2 400'
                  },
                  {
                    tier: 'yellow',
                    km: '60 000–90 000 км / 5–7 лет',
                    action: 'Проверка пластиковой помпы, патрубков и мембраны ВКГ',
                    cost: '€280–€480',
                    ifIgnored: 'Трещины пластика вызывают утечку антифриза и перегрев',
                    damageCost: '€1 000–€2 000'
                  },
                  {
                    tier: 'orange',
                    km: '80 000–120 000 km / 6–9 лет',
                    action: 'Растяжение цепи ГРМ и отказ натяжителя — замена комплекта цепи и натяжителя',
                    cost: '€850–€1 450',
                    ifIgnored: 'Перескок цепи ведёт к встрече клапанов с поршнями',
                    damageCost: '€2 800–€4 800'
                  },
                  {
                    tier: 'orange',
                    km: '120 000–160 000 км / 8–10 лет',
                    action: 'Чистка впускных клапанов от нагара и проверка актуатора турбины',
                    cost: '€380–€750',
                    ifIgnored: 'Пропуски зажигания и потеря наддува',
                    damageCost: '€1 100–€1 900'
                  },
                  {
                    tier: 'red',
                    km: '160 000–200 000 км / 10–12 лет',
                    action: 'Замена сцепления / сервис DSG и контроль масложора (кольца/сальники)',
                    cost: '€800–€1 600',
                    ifIgnored: 'Высокий расход масла выводит из строя катализатор',
                    damageCost: '€2 200–€3 800'
                  },
                  {
                    tier: 'red',
                    km: '200 000–250 000 км / 12+ лет',
                    action: 'Обновление рычагов подвески, амортизаторов, ступиц и опор мотора',
                    cost: '€800–€1 400',
                    ifIgnored: 'Стуки в подвеске и неравномерный износ шин',
                    damageCost: '€1 400–€2 200'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 5.5,
            badges: {
              en: ['175 Nm @ 1,550 rpm', 'Good Low-End City Pull'],
              de: ['175 Nm ab 1.550 U/min', 'Guter Durchzug im Stadtverkehr'],
              ru: ['175 Н·м с 1550 об/мин', 'Уверенная тяга в городе']
            }
          }
        }
      }
    ]
  }
});
