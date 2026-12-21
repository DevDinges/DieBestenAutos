// ============================================================================
// AUTO DUEL -- Shared Engine: mb-2.1-om651-204
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'mb-2.1-om651-204',
  definition: {
    engines: [
      {
        id: 'mb-2.1-om651-204',
        fuelType: 'diesel',
        hp: 204,
        specOverrides: {
          forcedInduction: '@twinTurbo',
          injection: '@commonRail',
          timingDrive: '@chain',
          peakTorque: '500 Nm @ 1,600 rpm',
          passingPunch: { en: 'Ferocious 500 Nm 4-Cyl Surge', de: 'Brachiale 500 Nm (4-Zyl.)', ru: 'Ураганные 500 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: {
              en: ['500 Nm High-Output OM651', 'Post-2012 Units Strongly Preferred'],
              de: ['500 Nm Top-OM651', 'Ab 2012 (überarbeitet) bevorzugt'],
              ru: ['Мощный OM651 (500 Н·м)', 'Предпочтительнее версии 2012+']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'OM651 DE22 LA (204 HP) · 2,143 cc' },
                  {
                    k: 'architecture',
                    v: {
                      en: 'Inline-4 Sequential Twin-Turbo · 500 Nm High-Output',
                      de: 'Reihenvierzylinder Bi-Turbo · 500 Nm Top-Ausbaustufe',
                      ru: 'Рядный 4-цил. би-турбо · 500 Н·м форсированная версия'
                    }
                  }
                ],
                note: {
                  en: 'V6-rivaling 500 Nm and 7.0 s pace with 4-cylinder 5.9 L/100km economy; change oil every 15,000 km to keep the high-boost chain and turbos happy.',
                  de: 'V6-Drehmoment (500 Nm) und 7,0 s bei nur 5,9 L Verbrauch; bei dieser Literleistung Öl strikt alle 15.000 km wechseln.',
                  ru: 'Тяга как у V6 (500 Н·м, 7,0 с) при расходе 5,9 л; из-за высокой форсировки меняйте масло каждые 15 000 км.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi',
              timingDrive: '@timingDynamic'
            },
            dossier: {
              en: {
                headline: '500 Nm From 2.1 Liters — Effortless Bi-Turbo Thrust With Frugal Economy (Choose 2012+ Facelift)',
                strengths: [
                  '500 Nm Sequential Bi-Turbo: Delivers huge mid-range overtaking thrust while sipping under 6.0 L/100km.',
                  'Lower 2.1L Tax & Weight: Keeps displacement-based road tax reasonable and reduces weight over the front wheels.',
                  'Reaches 200,000–250,000 km when oil, cooling, and timing care stay strictly on schedule.'
                ],
                watchouts: [
                  '2008–2011 C 250 CDIs were the worst affected by the original Delphi piezo injector failures— confirm full solenoid replacement.',
                  'Keep oil changes under 15,000 km and take regular highway runs to protect the DPF and turbo.'
                ],
                beforeYouBuy: [
                  'Verify recall history for the piezo injectors— 204 hp twin-turbo models work injectors hard and need updated units.',
                  'Check under the bonnet for split boost hoses, coolant crust near the water pump, and smooth twin-turbo surge without black smoke.',
                  'Start the engine cold and verify smooth idle with no injector knock or blue-grey smoke.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50,000 km • 1–3 yrs',
                    action: 'Annual 10–15,000 km low-ash oil (never 25k!), diesel fuel filter & regular highway runs',
                    cost: '€190–310',
                    ifIgnored: 'Diluted 25k oil wears chain/turbos early & city commutes choke soot filter',
                    damageCost: '€1,600–2,800'
                  },
                  {
                    tier: 'yellow',
                    km: '50,000–100,000 km • 4–7 yrs',
                    action: 'Change 5-AT/7G auto oil (60–80k / 5 yrs) & check 6-yr aging rubber belt, hoses & twin-turbo boost hoses & plastic pump housing',
                    cost: '€380–620',
                    ifIgnored: 'Aged automatic oil shifts hard & 6-yr heat-aged plastic/rubber leaks coolant/boost',
                    damageCost: '€1,400–2,400'
                  },
                  {
                    tier: 'yellow',
                    km: '100,000–135,000 km • 7–9 yrs',
                    action: 'Replace leaking plastic coolant neck, water pump & split boost hoses',
                    cost: '€420–680',
                    ifIgnored: 'High twin-turbo heat leaks coolant or dumps car into limp mode (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,600–2,700'
                  },
                  {
                    tier: 'orange',
                    km: '135,000–180,000 km • 9–11 yrs',
                    action: 'Clean soot filter + exhaust cooler & swap oil cooler housing seal',
                    cost: '€580–950',
                    ifIgnored: 'Blocked exhaust overheats twin turbos & oil drips onto belt (rubber/plastic & seals also harden with age)',
                    damageCost: '€1,900–3,100'
                  },
                  {
                    tier: 'red',
                    km: '155,000–205,000 km • 11–13 yrs',
                    action: 'Replace rear timing chain & tensioner (gearbox removal needed)',
                    cost: '€1,400–2,150',
                    ifIgnored: '500 Nm torque snaps worn chain & wrecks valves (components & fluids also degrade over years)',
                    damageCost: '€4,200–6,400'
                  },
                  {
                    tier: 'orange',
                    km: '195,000–245,000 km • 13–15+ yrs',
                    action: 'Test injectors, turbo changeover valves & service 7-speed / clutch',
                    cost: '€950–1,550',
                    ifIgnored: 'Twin-turbo lag/hesitation & slipping drivetrain under load (components & fluids also degrade over years)',
                    damageCost: '€2,400–3,600'
                  }
                ]
              },
              de: {
                headline: '500 Nm aus 2,1 Litern — Bi-Turbo-Durchzug bei niedrigem Verbrauch (Mopf ab 2012 empfohlen)',
                strengths: [
                  '204 PS / 500 Nm sprinten in 7,0 Sekunden bei unter 6 L/100km Realverbrauch.',
                  'Moderater 2,1-Liter-Steuersatz und angenehm geringes Gewicht auf der Vorderachse.',
                  'Hält 200.000–250.000 km bei strikter Öl-, Kühlungs- und Steuerzeiten-Pflege.'
                ],
                watchouts: [
                  'Frühe C 250 CDI (2008–2011) waren am stärksten vom Delphi-Piezo-Injektor-Problem betroffen— Umrüstungs-Nachweis prüfen!',
                  'Ölwechsel unter 15.000 km einhalten und regelmäßig Autobahn fahren, um DPF und Turbo zu schonen.'
                ],
                beforeYouBuy: [
                  'Rückruf-Belege zu den Piezo-Injektoren prüfen– der 204-PS-Biturbo fordert die Einspritzung stark und braucht den neueren Stand.',
                  'Nach Kühlwasserresten an der Wasserpumpe sowie Rissen in Ladedruckschläuchen schauen und vollen Durchzug testen.',
                  'Kalten Motor starten und auf ruhigen Leerlauf ohne Injektor-Nageln oder blauen Rauch achten.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50.000 km • 1–3 J.',
                    action: 'Jährlich alle 10–15 Tkm Low-Ash-Öl (nie 25 Tkm!), Dieselfilter & regelmäßige Autobahnfahrten',
                    cost: '190–310 €',
                    ifIgnored: 'Mit Diesel verdünntes 25.000er-Öl verschleißt Kette/Lader; Stadtbetrieb verrußt DPF',
                    damageCost: '1.600–2.800 €'
                  },
                  {
                    tier: 'yellow',
                    km: '50.000–100.000 km • 4–7 J.',
                    action: 'Automatiköl (60–80 Tkm / 5 J.) wechseln sowie 6-J.-Keilriemen, Schläuche & Biturbo-Schläuche & Pumpengehäuse prüfen',
                    cost: '380–620 €',
                    ifIgnored: 'Altes Getriebeöl ruckt & gealterte Kunststoff-/Gummiteile verlieren Wasser oder Druck',
                    damageCost: '1.400–2.400 €'
                  },
                  {
                    tier: 'yellow',
                    km: '100.000–135.000 km • 7–9 J.',
                    action: 'Kunststoff-Kühlstutzen, Wasserpumpe & Ladedruckschläuche erneuern',
                    cost: '420–680 €',
                    ifIgnored: 'Hohe Biturbo-Hitze verursacht Wasserverlust oder sofortigen Notlauf (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.600–2.700 €'
                  },
                  {
                    tier: 'orange',
                    km: '135.000–180.000 km • 9–11 J.',
                    action: 'Partikelfilter samt Abgaskühler reinigen & Ölkühlerdichtung erneuern',
                    cost: '580–950 €',
                    ifIgnored: 'Abgasstau überhitzt beide Turbolader & Öl verdirbt den Riemen (Gummi, Kunststoff & Dichtungen altern auch zeitlich)',
                    damageCost: '1.900–3.100 €'
                  },
                  {
                    tier: 'red',
                    km: '155.000–205.000 km • 11–13 J.',
                    action: 'Hintere Steuerkette & Spanner tauschen (Getriebe muss heraus)',
                    cost: '1.400–2.150 €',
                    ifIgnored: '500 Nm Drehmoment lassen alte Kette reißen – Motorschaden (Bauteile & Flüssigkeiten altern auch mit den Jahren)',
                    damageCost: '4.200–6.400 €'
                  },
                  {
                    tier: 'orange',
                    km: '195.000–245.000 km • 13–15+ J.',
                    action: 'Injektoren, Turboumschalt-Ventile & Automatiköl / Kupplung warten',
                    cost: '950–1.550 €',
                    ifIgnored: 'Leistungslöcher beim Beschleunigen & rutschendes Getriebe (Bauteile & Flüssigkeiten altern auch mit den Jahren)',
                    damageCost: '2.400–3.600 €'
                  }
                ]
              },
              ru: {
                headline: '500 Н·м с 2,1 литра — мощная би-турбо тяга при скромном расходе (рекомендуется с 2012 г.)',
                strengths: [
                  'Мощный подхват 500 Н·м на обгонах при реальном расходе ~5,9 л/100 км.',
                  'Легче на переднюю ось и заметно дешевле в содержании и налоге в Европе.',
                  'Проходит 200 000–250 000 км при строгом контроле масла, охлаждения и ГРМ.'
                ],
                watchouts: [
                  'Ранние C 250 CDI (2008–2011) больше всех страдали от брака пьезофорсунок Delphi— обязательна проверка замены.',
                  'Меняйте масло чаще 15 000 км и регулярно выезжайте на трассу для защиты DPF и турбины.'
                ],
                beforeYouBuy: [
                  'Проверьте замену пьезофорсунок по отзыву— 204-сильный битурбо сильно нагружает топливную систему.',
                  'Проверьте помпу на следы антифриза, шланги наддува на трещины и убедитесь в ровной мощной тяге без дыма.',
                  'Запустить дизель на холодную— работа должна быть ровной без стука форсунок и дыма.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '0–50 000 км • 1–3 года',
                    action: 'Масло Low-Ash строго раз в 10–15 тыс. (не 25 тыс.!), топливный фильтр и выезд на трассу',
                    cost: '€190–310',
                    ifIgnored: 'Разжиженное масло изнашивает цепь и турбину, а пробки рано забивают фильтр сажи',
                    damageCost: '€1 600–2 800'
                  },
                  {
                    tier: 'yellow',
                    km: '50 000–100 000 км • 4–7 лет',
                    action: 'Сменить масло АКПП (60–80 тыс. / 5 лет), проверить старые к 6 годам ремень, шланги и патрубки битурбо и корпус помпы',
                    cost: '€380–620',
                    ifIgnored: 'Старая жидкость портит автомат, а пластик и резина к 6 годам теряют герметичность',
                    damageCost: '€1 400–2 400'
                  },
                  {
                    tier: 'yellow',
                    km: '100 000–135 000 км • 7–9 лет',
                    action: 'Заменить пластиковые патрубки охлаждения, помпу и шланги наддува',
                    cost: '€420–680',
                    ifIgnored: 'Высокий нагрев битурбо ведёт к утечке антифриза и аварийному режиму (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€1 600–2 700'
                  },
                  {
                    tier: 'orange',
                    km: '135 000–180 000 км • 9–11 лет',
                    action: 'Почистить сажевый фильтр с теплообменником ЕГР и сменить прокладку маслоохладителя',
                    cost: '€580–950',
                    ifIgnored: 'Забитый выхлоп перегревает турбины, а масло заливает ремень (резина, пластик и уплотнения стареют и по годам)',
                    damageCost: '€1 900–3 100'
                  },
                  {
                    tier: 'red',
                    km: '155 000–205 000 км • 11–13 лет',
                    action: 'Заменить заднюю цепь ГРМ и натяжитель (со снятием КПП)',
                    cost: '€1 400–2 150',
                    ifIgnored: 'Крутящий момент в 500 Нм рвёт изношенную цепь и ломает клапаны (узлы и жидкости также стареют с годами)',
                    damageCost: '€4 200–6 400'
                  },
                  {
                    tier: 'orange',
                    km: '195 000–245 000 км • 13–15+ лет',
                    action: 'Проверить форсунки, клапаны переключения турбин и обслужить АКПП/сцепление',
                    cost: '€950–1 550',
                    ifIgnored: 'Провалы при разгоне и износ сцепления или гидротрансформатора (узлы и жидкости также стареют с годами)',
                    damageCost: '€2 400–3 600'
                  }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 9.9,
            badges: {
              en: ['500 Nm Low-RPM Surge', 'Effortless 80–120 Passing'],
              de: ['500 Nm ab 1.400/min', 'Müheloses Überholen im 6.'],
              ru: ['500 Н·м с низов', 'Молниеносный обгон на трассе']
            }
          }
        }
      }
    ]
  }
});
