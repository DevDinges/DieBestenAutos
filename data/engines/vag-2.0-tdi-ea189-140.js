// ============================================================================
// AUTO DUEL -- Shared Engine: vag-2.0-tdi-ea189-140
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-2.0-tdi-ea189-140',
  definition: {
    engines: [
      {
        id: 'vag-2.0-tdi-ea189-140',
        fuelType: 'diesel',
        hp: 140,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          peakTorque: '320 Nm @ 1,750 rpm',
          passingPunch: { en: 'Effortless 6th-Gear Passing', de: 'Souverän im 6. Gang', ru: 'Лёгкий обгон на 6-й передаче' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.4,
            badges: {
              en: ['CBAB / CFFB Common-Rail', '210k Belt · Watch EGR & DPF'],
              de: ['CBAB / CFFB Common-Rail', '210 Tkm Riemen · AGR & DPF prüfen'],
              ru: ['CBAB / CFFB Common-Rail', 'Ремень 210 тыс. · Контроль EGR/DPF']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TDI CR (140) I4 Turbo-Diesel', de: '2.0 TDI CR (140) Reihenvierzylinder Turbodiesel', ru: '2.0 TDI CR (140) R4 Турбодизель' } },
                  { k: 'engineCode', v: 'CBAB / CFFB (EA189)' },
                  { k: 'displacement', v: '1,968 cc · I4 Turbo-Diesel' },
                  { k: 'output', v: { en: '103 kW (140 HP)', de: '103 kW (140 PS)', ru: '103 кВт (140 л.с.)' } }
                ],
                note: {
                  en: 'Quiet, cast-iron EA189 Common-Rail diesel that replaces earlier Pumpe-Düse cylinder-head and injector weaknesses; long-life 210,000 km timing belt.',
                  de: 'Ruhiger EA189-Common-Rail-Diesel, der die früheren Pumpe-Düse-Schwächen an Kopf und Injektoren beseitigt; langlebiger 210.000-km-Zahnriemen.',
                  ru: 'Тихий чугунный дизель EA189 Common-Rail без прежних проблем Pumpe-Düse с ГБЦ и форсунками; ремень ГРМ рассчитан на 210 тыс. км.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Proven EA189 Common-Rail Workhorse — Quiet, Frugal & Long-Lived',
                strengths: [
                  'Common-Rail injection eliminates earlier Pumpe-Düse cylinder-head and piezo-injector failures.',
                  'Strong 320 Nm mid-range torque and 250,000–300,000+ km block durability with regular 10–15k km oil changes.'
                ],
                watchouts: [
                  'EGR cooler/valve and DPF clogging if driven mainly on short urban trips.',
                  'High-pressure fuel pump (CP4) dislikes contaminated fuel; verify clean filter intervals and EA189 software update history.'
                ],
                beforeYouBuy: [
                  'Check DPF ash load, highway usage history, and whether the EGR valve or cooler has been replaced.',
                  'Confirm the timing belt and water pump replacement date (180–210k km or 7–10 yrs).',
                  'Start the engine dead cold and verify smooth idle with no injector knock, rattling flywheel, or blue-grey smoke.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–4 yrs', action: 'Annual 15,000 km oil & filter service plus brake fluid every 2 yrs', cost: '€160–€240', ifIgnored: 'Long-life 30,000 km intervals carbonize turbo oil feed lines', damageCost: '€1,100–€1,800' },
                  { tier: 'yellow', km: '60,000–120,000 km / 4–8 yrs', action: 'Replace coolant thermostat, glow plugs & inspect rubber boost hoses', cost: '€250–€450', ifIgnored: 'Cracked hoses or stuck thermostat block DPF regeneration', damageCost: '€900–€1,600' },
                  { tier: 'orange', km: '120,000–170,000 km / 8–10 yrs', action: 'Dual-mass flywheel, clutch & EGR cooler / valve clean or replace', cost: '€950–€1,550', ifIgnored: 'Failing flywheel damages gearbox bearing; clogged EGR stalls car', damageCost: '€2,000–€3,000' },
                  { tier: 'orange', km: '170,000–210,000 km / 7–10 yrs', action: 'Full timing belt, water pump & auxiliary belt kit replacement', cost: '€650–€950', ifIgnored: 'Belt snap bends valves and destroys cylinder head', damageCost: '€3,000–€5,000' },
                  { tier: 'red', km: '190,000–235,000 km / 10+ yrs', action: 'Professional DPF cleaning/replacement & injector / HPFP check', cost: '€600–€1,400', ifIgnored: 'Fuel dilution or metal swarf destroys turbocharger and bearings', damageCost: '€2,500–€4,500' },
                  { tier: 'red', km: '215,000–250,000+ km / 12+ yrs', action: 'Overhaul suspension bushings, dampers & engine mounts', cost: '€850–€1,450', ifIgnored: 'Worn bushings ruin tyres and cause inspection failure', damageCost: '€1,500–€2,400' }
                ]
              },
              de: {
                headline: 'Bewährter EA189-Common-Rail — Sparsam, leise und sehr langlebig',
                strengths: [
                  'Common-Rail-Einspritzung behebt frühere Pumpe-Düse-Schwächen an Zylinderkopf und Injektoren.',
                  'Kräftige 320 Nm und 250.000–300.000+ km Motor-Standfestigkeit bei 10–15 Tkm Ölwechsel.'
                ],
                watchouts: [
                  'AGR-Kühler/-Ventil und DPF verrußen bei häufiger Kurzstrecken-Nutzung.',
                  'CP4-Hochdruckpumpe reagiert empfindlich auf verschmutzten Kraftstoff; regelmäßige Dieselfilter-Wechsel und Software-Historie prüfen.'
                ],
                beforeYouBuy: [
                  'DPF-Aschebeladung, Langstrecken-Profil und eventuellen AGR-Wechsel prüfen.',
                  'Datum des Zahnriemen- und Wasserpumpen-Tauschs belegen lassen (180–210 Tkm).',
                  'Kalten Motor starten und auf ruhigen Leerlauf ohne Injektor-Nageln, ZMS-Klappern oder Blaurauch achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–4 J.', action: 'Jährlicher Öl- & Filterwechsel (max. 15.000 km) + Bremsflüssigkeit alle 2 J.', cost: '160–240 €', ifIgnored: 'Longlife-30.000-km-Intervalle verkoken Turbo-Ölleitungen', damageCost: '1.100–1.800 €' },
                  { tier: 'yellow', km: '60.000–120.000 km / 4–8 J.', action: 'Thermostat, Glühkerzen & Ladedruckschläuche prüfen/tauschen', cost: '250–450 €', ifIgnored: 'Offenes Thermostat verhindert DPF-Regeneration', damageCost: '900–1.600 €' },
                  { tier: 'orange', km: '120.000–170.000 km / 8–10 J.', action: 'Zweimassenschwungrad, Kupplung & AGR-Ventil/-Kühler erneuern', cost: '950–1.550 €', ifIgnored: 'Defektes ZMS schädigt Getriebelager; verstopftes AGR legt Motor lahm', damageCost: '2.000–3.000 €' },
                  { tier: 'orange', km: '170.000–210.000 km / 7–10 J.', action: 'Zahnriemen-Satz inkl. Wasserpumpe & Keilrippenriemen wechseln', cost: '650–950 €', ifIgnored: 'Riemenriss führt zum kapitalen Motorschaden', damageCost: '3.000–5.000 €' },
                  { tier: 'red', km: '190.000–235.000 km / 10+ J.', action: 'DPF-Reinigung/-Tausch, Injektor- & Hochdruckpumpen-Prüfung', cost: '600–1.400 €', ifIgnored: 'Ölverdünnung oder Späne zerstören Turbo und Lager', damageCost: '2.500–4.500 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 12+ J.', action: 'Fahrwerkslager, Stoßdämpfer & Motorlager überholen', cost: '850–1.450 €', ifIgnored: 'Ausgeschlagene Achsen, ungleicher Reifenabrieb & HU-Mängel', damageCost: '1.500–2.400 €' }
                ]
              },
              ru: {
                headline: 'Проверенный дизель EA189 Common-Rail — Тихий, экономичный и ресурсный',
                strengths: [
                  'Система Common-Rail избавила от старых болезней Pumpe-Düse с ГБЦ и пьезофорсунками.',
                  'Уверенная тяга 320 Н·м и ресурс блока 250–300+ тыс. км при замене масла раз в 10–15 тыс. км.'
                ],
                watchouts: [
                  'Клапан/охладитель EGR и сажевый фильтр DPF забиваются при частой городской езде.',
                  'ТНВД CP4 чувствителен к качеству топлива; важно вовремя менять топливный фильтр.'
                ],
                beforeYouBuy: [
                  'Проверить загрузку DPF, историю трассовой эксплуатации и замену клапана/охладителя EGR.',
                  'Убедиться в замене ремня ГРМ и водяной помпы (регламент 180–210 тыс. км).',
                  'Запустить холодный мотор — работа должна быть ровной без стука форсунок, маховика и дыма.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–4 г.', action: 'Ежегодная замена масла (раз в 10–15 тыс. км) и тормозной жидкости раз в 2 года', cost: '€160–€240', ifIgnored: 'Интервалы 30 тыс. км закоксовывают маслоподачу турбины', damageCost: '€1 100–€1 800' },
                  { tier: 'yellow', km: '60–120 тыс. км / 4–8 лет', action: 'Замена термостата, свечей накала и проверка патрубков наддува', cost: '€250–€450', ifIgnored: 'Недогрев двигателя срывает прожиг сажевого фильтра', damageCost: '€900–€1 600' },
                  { tier: 'orange', km: '120–170 тыс. км / 8–10 лет', action: 'Замена двухмассового маховика, сцепления и чистка/замена EGR', cost: '€950–€1 550', ifIgnored: 'Разбитый маховик губит подшипник КПП; клин EGR душит мотор', damageCost: '€2 000–€3 000' },
                  { tier: 'orange', km: '170–210 тыс. км / 7–10 лет', action: 'Замена комплекта ремня ГРМ, помпы и приводного ремня', cost: '€650–€950', ifIgnored: 'Обрыв ремня загибает клапаны и ломает ГБЦ', damageCost: '€3 000–€5 000' },
                  { tier: 'red', km: '190–235 тыс. км / 10+ лет', action: 'Промывка/замена DPF, проверка форсунок и ТНВД на стружку', cost: '€600–€1 400', ifIgnored: 'Разжижение масла топливом или стружка убивают мотор', damageCost: '€2 500–€4 500' },
                  { tier: 'red', km: '215–250+ тыс. км / 12+ лет', action: 'Переборка сайлентблоков подвески, амортизаторов и опор двигателя', cost: '€850–€1 450', ifIgnored: 'Люфты в шасси, износ шин и непрохождение ТО', damageCost: '€1 500–€2 400' }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 7.9,
            badges: {
              en: ['320 Nm @ 1,750 rpm', 'Effortless 6th-Gear Passing'],
              de: ['320 Nm @ 1.750 U/min', 'Souverän im 6. Gang'],
              ru: ['320 Н·м @ 1 750 об/мин', 'Лёгкий обгон на 6-й передаче']
            }
          }
        }
      }
    ]
  }
});
