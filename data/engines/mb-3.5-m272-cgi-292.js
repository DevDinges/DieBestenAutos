// ============================================================================
// AUTO DUEL -- Shared Engine: mb-3.5-m272-cgi-292
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'mb-3.5-m272-cgi-292',
  definition: {
    engines: [
      {
        id: 'mb-3.5-m272-cgi-292',
        fuelType: 'petrol',
        hp: 292,
        specOverrides: {
          forcedInduction: '@na',
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '365 Nm @ 3,000 rpm',
          passingPunch: { en: 'Crisp 292 HP V6 Punch', de: 'Druckvoller 292-PS-V6', ru: 'Сочный подхват 292 л.с. V6' }
        },
        subStats: {
          powertrainDurability: {
            score: 6.9,
            badges: {
              en: ['No Balance-Shaft Risk', 'Watch Piezo Injectors & NOx'],
              de: ['Ohne Wellenproblem', 'Piezo-Injektoren & NOx beachten'],
              ru: ['Без дефекта балансира', 'Дорогие пьезофорсунки и NOx']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M272 DE35 (CGI) · 3,498 cc V6' },
                  {
                    k: 'architecture',
                    v: {
                      en: '90° V6 Aluminium · Piezo Direct Injection (Rare Spec)',
                      de: '90°-V6 Alu · Piezo-Direkteinspritzung (selten)',
                      ru: 'V6 90° алюминий · Пьезо-прямой впрыск (редкий)'
                    }
                  }
                ],
                note: {
                  en: 'Faster and ~1 L/100km thriftier than the port-injected C350, though piezo injectors and high-pressure pumps cost more if ever needed.',
                  de: 'Schneller und ~1 L sparsamer als der normale C350, allerdings sind Piezo-Injektoren im Ersatz teurer.',
                  ru: 'Быстрее и экономичнее обычного C350, но пьезофорсунки и ТНВД дороже при замене.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@directInjPetrol',
              timingDrive: '@timingDynamic'
            },
            dossier: {
              en: {
                headline: '292 HP Stratified-Charge V6— Faster & Cleaner Than Standard M272, With Piezo Injector Costs',
                strengths: [
                  'Introduced in late 2008, every C 350 CGI features the revised balance-shaft sprocket.',
                  'Lean-burn stratified direct injection trims real consumption to ~9.6 L/100km.',
                  'Reaches 200,000–250,000 km when oil, cooling, and timing care stay strictly on schedule.'
                ],
                watchouts: [
                  'Piezo direct-injection fuel injectors, high-pressure pump, and twin NOx exhaust sensors are expensive parts if they fault.',
                  'Follow annual 10,000–15,000 km synthetic oil intervals and inspect coolant hoses for age seepage.'
                ],
                beforeYouBuy: [
                  'Start the engine dead cold and sniff for unburnt fuel— leaking direct-injection fuel injectors are expensive on this rare model.',
                  'Check service bills for replaced exhaust gas sensors and high-pressure fuel pump work.',
                  'Verify the intake manifold flap linkage moves freely and the 7-speed automatic shifts cleanly.'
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
                    action: 'Change 7G-Tronic auto oil (60k / 4–5 yrs), plugs & check 6-yr aging belt, seals & early fuel injector check',
                    cost: '€420–680',
                    ifIgnored: 'Aged "lifetime" gearbox fluid wears 7-speed plate & 6-yr plastic seals dry/weep',
                    damageCost: '€1,600–2,700'
                  },
                  {
                    tier: 'yellow',
                    km: '100,000–135,000 km • 7–9 yrs',
                    action: 'Clean carbon from intake ports & replace spark plugs / rear oil seals',
                    cost: '€450–720',
                    ifIgnored: 'Shaky morning starts & oil dripping onto exhaust pipes (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,300–2,100'
                  },
                  {
                    tier: 'red',
                    km: '125,000–170,000 km • 9–11 yrs',
                    action: 'Test/replace aging high-pressure piezo fuel injectors & exhaust sensor',
                    cost: '€1,200–2,400',
                    ifIgnored: 'Raw fuel washes cylinder walls & wrecks costly catalytic converters',
                    damageCost: '€3,500–5,500'
                  },
                  {
                    tier: 'orange',
                    km: '155,000–200,000 km • 11–13 yrs',
                    action: 'Replace high-pressure fuel pump & intake manifold flap linkage',
                    cost: '€900–1,450',
                    ifIgnored: 'No-start conditions, check-engine lights & lost V6 power (rubber/plastic & seals also harden with age)',
                    damageCost: '€2,400–3,800'
                  },
                  {
                    tier: 'orange',
                    km: '195,000–245,000 km • 13–15+ yrs',
                    action: 'Service 7-speed gearbox sensor plate, fluid & engine mounts',
                    cost: '€750–1,150',
                    ifIgnored: 'Gearbox stuck in limp gear & heavy idle vibration (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,900–3,000'
                  }
                ]
              },
              de: {
                headline: '292-PS-V6-Direkteinspritzer — spürbar schneller und sparsamer, aber teure Injektortechnik',
                strengths: [
                  'Da erst ab 10/2008 gebaut, besitzen alle C 350 CGI das gehärtete Kettenrad.',
                  'Dank Mager-Schichtladung rund Durstig (9,6 L/100km) bei 292 PS.',
                  'Hält 200.000–250.000 km bei strikter Öl-, Kühlungs- und Steuerzeiten-Pflege.'
                ],
                watchouts: [
                  'Schwachstellen sind teure Piezo-Injektoren, Hochdruckpumpe und NOx-Sensoren im Abgasstrang.',
                  'Jährliche Ölwechsel (10.000–15.000 km) einhalten und Kühlerschläuche auf Alterungsrisse prüfen.'
                ],
                beforeYouBuy: [
                  'Kalt starten und auf Benzingeruch sowie unrunden Lauf achten– die Direkteinspritz-Injektoren dieses seltenen Modells sind teuer.',
                  'Nach Rechnungen für getauschte NOx-Abgassensoren und Arbeiten an der Hochdruckpumpe fragen.',
                  'Kunststoff-Hebel am Saugrohr auf freien Lauf prüfen und auf saubere Schaltvorgänge der 7-Gang-Automatik achten.'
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
                    action: '7G-Tronic-Öl (60 Tkm / 4–5 J.) & Kerzen wechseln sowie 6-J.-Riemen, Dichtungen & Injektor-Prüfung prüfen',
                    cost: '420–680 €',
                    ifIgnored: 'Alterndes Automatiköl ruiniert die Steuerplatte; Kunststoffdichtungen härten aus',
                    damageCost: '1.600–2.700 €'
                  },
                  {
                    tier: 'yellow',
                    km: '100.000–135.000 km • 7–9 J.',
                    action: 'Einlasskanäle entkoken sowie Zündkerzen & hintere Dichtstopfen wechseln',
                    cost: '450–720 €',
                    ifIgnored: 'Ruckelnder Kaltstart & verbrannter Ölgeruch am Auspuff (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.300–2.100 €'
                  },
                  {
                    tier: 'red',
                    km: '125.000–170.000 km • 9–11 J.',
                    action: 'Piezo-Hochdruckinjektoren & Abgassensor (NOx) prüfen/erneuern',
                    cost: '1.200–2.400 €',
                    ifIgnored: 'Tropfende Injektoren ruinieren Zylinderwände und teure Kats (Bauteile & Flüssigkeiten altern auch mit den Jahren)',
                    damageCost: '3.500–5.500 €'
                  },
                  {
                    tier: 'orange',
                    km: '155.000–200.000 km • 11–13 J.',
                    action: 'Hochdruck-Kraftstoffpumpe & Saugrohrklappen-Einheit ersetzen',
                    cost: '900–1.450 €',
                    ifIgnored: 'Startverweigerung, Notlauf & abgebrochene Saugrohrteile (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '2.400–3.800 €'
                  },
                  {
                    tier: 'orange',
                    km: '195.000–245.000 km • 13–15+ J.',
                    action: '7G-Steuerplatte, Getriebeöl & Motorlager erneuern',
                    cost: '750–1.150 €',
                    ifIgnored: 'Automatik blockiert im Notprogramm & spürbare Motorvibrationen (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.900–3.000 €'
                  }
                ]
              },
              ru: {
                headline: '292-сильный V6 с послойным впрыском— быстрее и экономичнее обычного 3.5, но сложнее в ремонте',
                strengths: [
                  'Выпускался с конца 2008 года, поэтому шестерня балансирного вала уже усиленная.',
                  'Послойный впрыск снижает расход до ~9,6 л/100 км при 292 л.с.',
                  'Проходит 200 000–250 000 км при строгом контроле масла, охлаждения и ГРМ.'
                ],
                watchouts: [
                  'Главный риск— дорогие пьезофорсунки, ТНВД и датчики оксидов азота NOx.',
                  'Соблюдайте замену масла раз в 10 000–15 000 км и проверяйте патрубки охлаждения на утечки.'
                ],
                beforeYouBuy: [
                  'На холодном запуске прислушайтесь к ровной работе без запаха бензина— пьезофорсунки на этой редкой версии дорогие.',
                  'Проверьте в истории замену датчика NOx и проверки топливного насоса высокого давления.',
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
                    action: 'Сменить масло 7G-Tronic (60 тыс. / 4–5 лет), свечи, осмотреть стареющий ремень и проверку форсунок',
                    cost: '€420–680',
                    ifIgnored: '«Вечное» масло АКПП стареет и бьёт по плате, а пластик и сальники к 6 годам текут',
                    damageCost: '€1 600–2 700'
                  },
                  {
                    tier: 'yellow',
                    km: '100 000–135 000 км • 7–9 лет',
                    action: 'Очистить нагар на впуске, заменить свечи и задние уплотнения',
                    cost: '€450–720',
                    ifIgnored: 'Тряска по утрам и дым от капель масла на выпуске',
                    damageCost: '€1 300–2 100'
                  },
                  {
                    tier: 'red',
                    km: '125 000–170 000 км • 9–11 лет',
                    action: 'Проверить/заменить пьезофорсунки прямого впрыска и датчик NOx',
                    cost: '€1 200–2 400',
                    ifIgnored: 'Текущие форсунки смывают масло со стенок и портят катализаторы (узлы и жидкости также стареют с годами)',
                    damageCost: '€3 500–5 500'
                  },
                  {
                    tier: 'orange',
                    km: '155 000–200 000 км • 11–13 лет',
                    action: 'Заменить ТНВД и впускной коллектор с механизмом заслонок',
                    cost: '€900–1 450',
                    ifIgnored: 'Проблемы с запуском, ошибки и риск обрыва заслонок',
                    damageCost: '€2 400–3 800'
                  },
                  {
                    tier: 'orange',
                    km: '195 000–245 000 км • 13–15+ лет',
                    action: 'Заменить плату датчиков 7-ступ. АКПП, масло и опоры двигателя',
                    cost: '€750–1 150',
                    ifIgnored: 'Аварийный режим автомата и сильная вибрация на холостых (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€1 900–3 000'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 8.3,
            badges: {
              en: ['365 Nm Strong Mid-Range', 'No Downshift Needed To Pass'],
              de: ['365 Nm kräftiger Durchzug', 'Überholen ohne Herunterschalten'],
              ru: ['365 Н·м тяги в середине', 'Уверенный обгон без кикдауна']
            }
          }
        }
      }
    ]
  }
});
