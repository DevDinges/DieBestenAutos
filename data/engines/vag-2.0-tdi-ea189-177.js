// ============================================================================
// AUTO DUEL -- Shared Engine: vag-2.0-tdi-ea189-177
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-2.0-tdi-ea189-177',
  definition: {
    engines: [
      {
        id: 'vag-2.0-tdi-ea189-177',
        fuelType: 'diesel',
        hp: 177,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          peakTorque: '380 Nm @ 1,750 rpm',
          passingPunch: { en: 'Strong · 380 Nm Diesel Surge', de: 'Kräftige 380 Nm Durchzug', ru: 'Мощная тяга 380 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: {
              en: ['EA189 CFGC Common-Rail', '210k Belt · Mature Spec'],
              de: ['EA189 CFGC Common-Rail', '210 Tkm Riemen · Reif'],
              ru: ['EA189 CFGC Common-Rail', 'Ремень 210к · Зрелый']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TDI (177) EA189 I4', de: '2.0 TDI (177) EA189 R4', ru: '2.0 TDI (177) EA189 R4' } },
                  { k: 'engineCode', v: 'CFGC (EA189)' },
                  { k: 'displacement', v: '1,968 cc · I4 Turbo-Diesel' },
                  { k: 'output', v: { en: '130 kW (177 HP)', de: '130 kW (177 PS)', ru: '130 кВт (177 л.с.)' } }
                ],
                note: {
                  en: 'Final evolution of the EA189 diesel with 380 Nm torque and long-life timing belt; strong motorway runner when regularly serviced.',
                  de: 'Letzte Ausbaustufe des EA189 mit 380 Nm und langlebigem Zahnriemen; sehr souverän auf Langstrecken.',
                  ru: 'Финальная эволюция дизеля EA189 с тягой 380 Н·м и долговечным ремнём ГРМ.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Mature 380 Nm EA189 Flagship — Built For Long Runs & Towing',
                strengths: [
                  'Refined cast-iron block easily exceeds 250,000+ km with 15k oil changes.',
                  'Strong 380 Nm surge pairs ideally with wet DSG or 6-speed manual.'
                ],
                watchouts: [
                  'EGR cooler seepage and DPF clogging on short city runs.',
                  'Verify timing belt (210k km) and gearbox 60k service stamps.'
                ],
                beforeYouBuy: [
                  'Inspect EGR cooler area and coolant level for leaks.',
                  'Check gearbox (DSG/Haldex if fitted) oil change history.',
                  'Start dead cold for smooth idle and clean exhaust.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–4 yrs', action: 'Annual 15,000 km oil & filter service + brake fluid', cost: '€160–€240', ifIgnored: 'Stretched 30k oil intervals carbonize turbo feed', damageCost: '€1,100–€1,800' },
                  { tier: 'yellow', km: '60,000–120,000 km / 4–8 yrs', action: 'Thermostat, glow plugs & boost hose inspection', cost: '€260–€460', ifIgnored: 'Cold-running engine blocks DPF regeneration', damageCost: '€900–€1,600' },
                  { tier: 'orange', km: '120,000–170,000 km / 8–10 yrs', action: 'Dual-mass flywheel, clutch & EGR cooler/valve service', cost: '€950–€1,550', ifIgnored: 'Failing DMF damages gearbox bearing; EGR stalls car', damageCost: '€2,000–€3,000' },
                  { tier: 'orange', km: '170,000–210,000 km / 7–10 yrs', action: 'Full timing belt kit, water pump & auxiliary belt', cost: '€650–€950', ifIgnored: 'Belt snap bends valves and destroys cylinder head', damageCost: '€3,000–€5,000' },
                  { tier: 'red', km: '190,000–235,000 km / 10+ yrs', action: 'DPF cleaning/replacement & injector / HPFP check', cost: '€600–€1,400', ifIgnored: 'Fuel dilution or metal swarf ruins turbo and bearings', damageCost: '€2,500–€4,500' },
                  { tier: 'red', km: '215,000–250,000+ km / 12+ yrs', action: 'Suspension bushings, dampers & engine mounts refresh', cost: '€850–€1,450', ifIgnored: 'Uneven tyre wear and inspection failure', damageCost: '€1,500–€2,400' }
                ]
              },
              de: {
                headline: 'Ausgereifter 380-Nm-EA189 — Ideal für Zugbetrieb & Langstrecke',
                strengths: [
                  'Robuster Block schafft 250.000+ km bei 15.000-km-Ölwechseln.',
                  '380 Nm harmonieren ideal mit nassem DSG oder 6-Gang-Schalter.'
                ],
                watchouts: [
                  'AGR-Kühler und DPF leiden unter reiner Stadt-Kurzstrecke.',
                  'Zahnriemen (210 Tkm) sowie Getriebeöl-Service prüfen.'
                ],
                beforeYouBuy: [
                  'Kühlmittelstand und AGR-Kühler auf Leckagen prüfen.',
                  'Ölwechsel-Nachweise für Getriebe (ggf. DSG/Haldex) kontrollieren.',
                  'Beim Kaltstart auf ruhigen Lauf ohne Blaurauch achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–4 J.', action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Bremsflüssigkeit', cost: '160–240 €', ifIgnored: 'Longlife-Intervalle verkoken Turbo-Ölleitungen', damageCost: '1.100–1.800 €' },
                  { tier: 'yellow', km: '60.000–120.000 km / 4–8 J.', action: 'Thermostat, Glühkerzen & Ladedruckschläuche prüfen', cost: '260–460 €', ifIgnored: 'Offenes Thermostat verhindert DPF-Regeneration', damageCost: '900–1.600 €' },
                  { tier: 'orange', km: '120.000–170.000 km / 8–10 J.', action: 'ZMS, Kupplung & AGR-Ventil/-Kühler prüfen/tauschen', cost: '950–1.550 €', ifIgnored: 'Defektes ZMS schädigt Getriebe; AGR legt Motor lahm', damageCost: '2.000–3.000 €' },
                  { tier: 'orange', km: '170.000–210.000 km / 7–10 J.', action: 'Zahnriemen-Satz inkl. Wasserpumpe & Keilrippenriemen', cost: '650–950 €', ifIgnored: 'Riemenriss führt zum kapitalen Motorschaden', damageCost: '3.000–5.000 €' },
                  { tier: 'red', km: '190.000–235.000 km / 10+ J.', action: 'DPF-Reinigung/-Tausch & Injektor-/CP4-Prüfung', cost: '600–1.400 €', ifIgnored: 'Ölverdünnung oder Späne zerstören Turbo und Lager', damageCost: '2.500–4.500 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 12+ J.', action: 'Fahrwerkslager, Stoßdämpfer & Motorlager überholen', cost: '850–1.450 €', ifIgnored: 'Ungleicher Reifenabrieb & HU-Mängel', damageCost: '1.500–2.400 €' }
                ]
              },
              ru: {
                headline: 'Зрелый флагман EA189 на 380 Н·м — идеален для трассы и прицепа',
                strengths: [
                  'Чугунный блок проходит 250 000+ км при замене масла раз в 15 тыс. км.',
                  'Тяга 380 Н·м отлично сочетается с мокрой DSG и 6-МКПП.'
                ],
                watchouts: [
                  'Охладитель EGR и DPF не любят короткие городские поездки.',
                  'Проверьте историю замены ремня ГРМ и масла в КПП.'
                ],
                beforeYouBuy: [
                  'Осмотрите охладитель EGR и уровень антифриза.',
                  'Сверьте квитанции обслуживания КПП (DSG/Haldex при наличии).',
                  'На холодную проверьте ровный запуск без дыма.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–4 г.', action: 'Ежегодное ТО: масло (до 15 тыс. км) и тормозная жидкость', cost: '€160–240', ifIgnored: 'Интервалы 30 тыс. км закоксовывают маслоподачу турбины', damageCost: '€1 100–1 800' },
                  { tier: 'yellow', km: '60–120 тыс. км / 4–8 лет', action: 'Термостат, свечи накала и проверка патрубков наддува', cost: '€260–460', ifIgnored: 'Недогрев двигателя срывает прожиг сажевого фильтра', damageCost: '€900–1 600' },
                  { tier: 'orange', km: '120–170 тыс. км / 8–10 лет', action: 'Двухмассовый маховик, сцепление и клапан/охладитель EGR', cost: '€950–1 550', ifIgnored: 'Разбитый маховик губит КПП; клин EGR душит мотор', damageCost: '€2 000–3 000' },
                  { tier: 'orange', km: '170–210 тыс. км / 7–10 лет', action: 'Комплект ремня ГРМ, помпа и приводной ремень', cost: '€650–950', ifIgnored: 'Обрыв ремня загибает клапаны и ломает ГБЦ', damageCost: '€3 000–5 000' },
                  { tier: 'red', km: '190–235 тыс. км / 10+ лет', action: 'Промывка/замена DPF, проверка форсунок и ТНВД CP4', cost: '€600–1 400', ifIgnored: 'Стружка или топливо в масле убивают мотор', damageCost: '€2 500–4 500' },
                  { tier: 'red', km: '215–250+ тыс. км / 12+ лет', action: 'Переборка сайлентблоков, амортизаторов и опор двигателя', cost: '€850–1 450', ifIgnored: 'Износ шин и непрохождение техосмотра', damageCost: '€1 500–2 400' }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 8.9,
            badges: {
              en: ['380 Nm @ 1,750 rpm', 'Strong Towing Surge'],
              de: ['380 Nm @ 1.750 U/min', 'Starker Zugwagen'],
              ru: ['380 Н·м @ 1 750 об/мин', 'Мощный тягач']
            }
          }
        }
      }
    ]
  }
});
