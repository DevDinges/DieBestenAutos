// ============================================================================
// AUTO DUEL -- Shared Engine: vag-2.0-tdi-ea189-170
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-2.0-tdi-ea189-170',
  definition: {
    engines: [
      {
        id: 'vag-2.0-tdi-ea189-170',
        fuelType: 'diesel',
        hp: 170,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          peakTorque: '350 Nm @ 1,750 rpm',
          passingPunch: { en: 'Strong 350 Nm Mid-Range Pull', de: 'Kräftiger 350-Nm-Durchzug', ru: 'Мощная тяга 350 Н·м' }
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: {
              en: ['CBBB / CFGB Common-Rail', '180–210k Belt · Watch EGR'],
              de: ['CBBB / CFGB Common-Rail', '180–210 Tkm Riemen · AGR prüfen'],
              ru: ['CBBB / CFGB Common-Rail', 'Ремень 180–210 тыс. · Контроль EGR']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TDI CR (170) I4 Turbo-Diesel', de: '2.0 TDI CR (170) Reihenvierzylinder Turbodiesel', ru: '2.0 TDI CR (170) R4 Турбодизель' } },
                  { k: 'engineCode', v: 'CBBB / CFGB (EA189)' },
                  { k: 'displacement', v: '1,968 cc · I4 Turbo-Diesel' },
                  { k: 'output', v: { en: '125 kW (170 HP)', de: '125 kW (170 PS)', ru: '125 кВт (170 л.с.)' } }
                ],
                note: {
                  en: 'High-output EA189 Common-Rail diesel with 350 Nm torque; solves earlier Pumpe-Düse piezo-injector headaches while keeping strong highway economy.',
                  de: 'Starker EA189-Common-Rail-Diesel mit 350 Nm; löst die früheren Pumpe-Düse-Piezo-Probleme und bleibt auf Langstrecken sehr sparsam.',
                  ru: 'Форсированный дизель EA189 Common-Rail (350 Н·м): лишён проблем старых пьезофорсунок Pumpe-Düse и экономичен на трассе.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Punchy EA189 2.0 TDI (170) — Strong Torque Without Old PD Weak Spots',
                strengths: [
                  'Smooth Common-Rail injection replaces fragile earlier Pumpe-Düse piezo injectors.',
                  'Strong 350 Nm torque and 240,000–280,000+ km block endurance with timely 10–15k km oil changes.'
                ],
                watchouts: [
                  'EGR cooler leaks and intake swirl-flap actuator wear on higher-mileage cars.',
                  'CP4 high-pressure fuel pump requires clean fuel filters and regular highway runs to protect the DPF.'
                ],
                beforeYouBuy: [
                  'Check coolant level and inspect the EGR cooler area for seepage or fault codes.',
                  'Confirm timing belt and water pump service history (180–210k km or 7–10 yrs).',
                  'Start the engine dead cold and verify smooth idle with no injector knock or blue-grey smoke.'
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
                headline: 'Kräftiger EA189 2.0 TDI (170) — Viel Durchzug ohne PD-Schwachstellen',
                strengths: [
                  'Ruhige Common-Rail-Einspritzung ersetzt die empfindlichen Pumpe-Düse-Piezo-Injektoren.',
                  'Souveräne 350 Nm Drehmoment und 240.000–280.000+ km Standfestigkeit bei 10–15 Tkm Ölwechsel.'
                ],
                watchouts: [
                  'AGR-Kühler-Undichtigkeiten und Verschleiß an der Drallklappen-Verstellung bei hoher Laufleistung.',
                  'CP4-Hochdruckpumpe benötigt saubere Dieselfilter und regelmäßige Langstrecken für den DPF.'
                ],
                beforeYouBuy: [
                  'Kühlmittelstand sowie den Bereich um den AGR-Kühler auf Leckagen prüfen.',
                  'Nachweis über Zahnriemen- und Wasserpumpen-Wechsel prüfen (180–210 Tkm).',
                  'Kalten Motor starten und auf ruhigen Leerlauf ohne Injektor-Nageln oder Blaurauch achten.'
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
                headline: 'Тяговитый дизель EA189 2.0 TDI (170) — Высокая динамика без болезней PD',
                strengths: [
                  'Тихий Common-Rail заменил капризные пьезофорсунки ранних Pumpe-Düse.',
                  'Мощные 350 Н·м и ресурс блока 240–280+ тыс. км при замене масла раз в 10–15 тыс. км.'
                ],
                watchouts: [
                  'Утечки охладителя EGR и износ актуатора вихревых заслонок на больших пробегах.',
                  'ТНВД CP4 требует регулярной замены топливного фильтра и трассовых пробегов для прожига DPF.'
                ],
                beforeYouBuy: [
                  'Проверить уровень антифриза и охладитель EGR на следы подтёков.',
                  'Подтвердить дату замены ремня ГРМ и помпы (регламент 180–210 тыс. км).',
                  'Запустить холодный мотор — работа должна быть ровной без стука форсунок и дыма.'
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
            score: 8.4,
            badges: {
              en: ['350 Nm @ 1,750 rpm', 'Strong 350 Nm Mid-Range Pull'],
              de: ['350 Nm @ 1.750 U/min', 'Kräftiger 350-Nm-Durchzug'],
              ru: ['350 Н·м @ 1 750 об/мин', 'Мощная тяга 350 Н·м']
            }
          }
        }
      }
    ]
  }
});
