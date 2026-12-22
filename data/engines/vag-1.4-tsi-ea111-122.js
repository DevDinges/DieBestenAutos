// ============================================================================
// AUTO DUEL -- Shared Engine: vag-1.4-tsi-ea111-122
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-1.4-tsi-ea111-122',
  definition: {
    engines: [
      {
        id: 'vag-1.4-tsi-ea111-122',
        fuelType: 'petrol',
        hp: 122,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '200 Nm @ 1,500 rpm',
          passingPunch: { en: 'Adequate · Modest Load Reserve', de: 'Ausreichend · Mäßige Reserve', ru: 'Достаточная · Малый запас под грузом' }
        },
        subStats: {
          powertrainDurability: {
            score: 6.3,
            badges: {
              en: ['EA111 CAXA Single-Turbo', 'Verify Timing Chain Update'],
              de: ['EA111 CAXA Einzel-Turbo', 'Steuerkette prüfen'],
              ru: ['EA111 CAXA монотурбо', 'Проверить цепь ГРМ']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4 TSI (122) I4 Turbo', de: '1.4 TSI (122) Reihenvierzylinder Turbo', ru: '1.4 TSI (122) R4 Турбо' } },
                  { k: 'engineCode', v: 'CAXA (EA111)' },
                  { k: 'displacement', v: '1,390 cc · I4 Turbo' },
                  { k: 'output', v: { en: '90 kW (122 HP)', de: '90 kW (122 PS)', ru: '90 кВт (122 л.с.)' } }
                ],
                note: {
                  en: 'Simpler single-turbo EA111 without the twincharger supercharger; still requires cold-start timing-chain verification.',
                  de: 'Einfacherer EA111 ohne Kompressor; Steuerketten-Zustand beim Kaltstart trotzdem zwingend prüfen.',
                  ru: 'Более простой EA111 без компрессора, но требует проверки цепи ГРМ при холодном запуске.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Sensible Single-Turbo Entry — Check Timing Chain History',
                strengths: [
                  'Far more reliable than the twincharged 150/160 HP EA111 variants.',
                  'Quiet, smooth urban manners with affordable routine parts.'
                ],
                watchouts: [
                  'Timing chain stretch and tensioner wear can cause rattle on cold start.',
                  'Plastic water-pump seepage and wastegate actuator play past 120,000 km.'
                ],
                beforeYouBuy: [
                  'Start dead cold and listen 3 seconds for metallic timing-chain rattle.',
                  'Confirm receipt for updated chain and tensioner replacement.',
                  'Check coolant level and oil cap for clean maintenance history.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (max 15,000 km) & cabin filter', cost: '€170–€240', ifIgnored: 'Stretched LongLife oil accelerates chain tensioner wear', damageCost: '€1,100–€1,800' },
                  { tier: 'yellow', km: '45,000–85,000 km / 3–6 yrs', action: 'Spark plugs, brake fluid & cold-start chain rattle check', cost: '€190–€290', ifIgnored: 'Misfires or skipped timing check risks bent valves', damageCost: '€2,400–€3,800' },
                  { tier: 'orange', km: '85,000–125,000 km / 6–9 yrs', action: 'Timing chain kit + updated tensioner & water pump', cost: '€750–€1,150', ifIgnored: 'Chain skip causes severe piston-to-valve contact', damageCost: '€3,000–€4,500' },
                  { tier: 'orange', km: '125,000–165,000 km / 8–11 yrs', action: 'Clutch kit, ignition coils & front wishbone bushes', cost: '€580–€920', ifIgnored: 'Clutch slip or uneven front tyre wear', damageCost: '€1,200+' },
                  { tier: 'orange', km: '165,000–205,000 km / 10–13 yrs', action: 'Turbo wastegate inspection, rear dampers & coolant hoses', cost: '€480–€850', ifIgnored: 'Boost leaks or weak rear damping stability', damageCost: '€1,400+' },
                  { tier: 'red', km: '205,000–250,000+ km / 12–16 yrs', action: 'Intake valve carbon cleaning & chain/cam adjuster check', cost: '€650–€1,250', ifIgnored: 'Rough idle, boost loss or failed emissions', damageCost: '€2,000–€3,200' }
                ]
              },
              de: {
                headline: 'Solider Basis-Turbo — Steuerketten-Historie zwingend prüfen',
                strengths: [
                  'Deutlich robuster als die Twincharger-Varianten mit 150/160 PS.',
                  'Ruhiger, kultivierter Lauf mit günstigen Verschleißteilen.'
                ],
                watchouts: [
                  'Steuerketten-Längung und Kettenspanner führen teils zu Kaltstart-Rasseln.',
                  'Schwitzende Wasserpumpe und Spiel am Turbo-Gestänge ab 120 Tkm.'
                ],
                beforeYouBuy: [
                  'Motor absolut kalt starten und 3 Sekunden auf Kettenrasseln achten.',
                  'Beleg über gewechselte Steuerkette samt Spanner prüfen.',
                  'Kühlmittelstand und regelmäßige 15.000-km-Ölwechsel kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel (max. 15 Tkm) & Innenraumfilter', cost: '170–240 €', ifIgnored: 'Longlife-Intervalle beschleunigen Kettenspanner-Verschleiß', damageCost: '1.100–1.800 €' },
                  { tier: 'yellow', km: '45.000–85.000 km / 3–6 J.', action: 'Zündkerzen, Bremsflüssigkeit & Kaltstart-Kettenprüfung', cost: '190–290 €', ifIgnored: 'Zündaussetzer oder übersehenes Kettenrasseln', damageCost: '2.400–3.800 €' },
                  { tier: 'orange', km: '85.000–125.000 km / 6–9 J.', action: 'Steuerketten-Satz inkl. neuem Spanner & Wasserpumpe', cost: '750–1.150 €', ifIgnored: 'Kettenübersprung führt zu massivem Motorschaden', damageCost: '3.000–4.500 €' },
                  { tier: 'orange', km: '125.000–165.000 km / 8–11 J.', action: 'Kupplungssatz, Zündspulen & Querlenkerbuchsen', cost: '580–920 €', ifIgnored: 'Durchrutschende Kupplung oder Reifenverschleiß', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '165.000–205.000 km / 10–13 J.', action: 'Turbo-Wastegate prüfen, Dämpfer hinten & Kühlerschläuche', cost: '480–850 €', ifIgnored: 'Ladedruckverlust oder schwammiges Fahrverhalten', damageCost: '1.400 €+' },
                  { tier: 'red', km: '205.000–250.000+ km / 12–16 J.', action: 'Einlassventil-Reinigung & Ketten-/Nockenwellenversteller', cost: '650–1.250 €', ifIgnored: 'Unrunder Lauf, Leistungsverlust oder AU-Mangel', damageCost: '2.000–3.200 €' }
                ]
              },
              ru: {
                headline: 'Разумный базовый турбо — проверьте историю цепи ГРМ',
                strengths: [
                  'Значительно надёжнее двухнаддувных EA111 на 150/160 л.с.',
                  'Тихая, плавная работа и доступные расходники.'
                ],
                watchouts: [
                  'Растяжение цепи и износ натяжителя вызывают треск на холодную.',
                  'Течи помпы и люфт тяги турбины после 120 тыс. км.'
                ],
                beforeYouBuy: [
                  'Запустите полностью холодный мотор и послушайте, нет ли треска цепи.',
                  'Проверьте заказ-наряд на замену цепи и натяжителя.',
                  'Оцените уровень антифриза и частоту замены масла (до 15 тыс. км).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО: масло (до 15 тыс. км) и фильтр салона', cost: '€170–240', ifIgnored: 'Интервалы LongLife ускоряют износ натяжителя цепи', damageCost: '€1 100–1 800' },
                  { tier: 'yellow', km: '45–85 тыс. км / 3–6 лет', action: 'Свечи, тормозная жидкость и проверка цепи на холодную', cost: '€190–290', ifIgnored: 'Пропуски зажигания или пропущенный стук цепи', damageCost: '€2 400–3 800' },
                  { tier: 'orange', km: '85–125 тыс. км / 6–9 лет', action: 'Комплект цепи ГРМ с новым натяжителем и помпа', cost: '€750–1 150', ifIgnored: 'Перескок цепи гнёт клапаны и ломает ГБЦ', damageCost: '€3 000–4 500' },
                  { tier: 'orange', km: '125–165 тыс. км / 8–11 лет', action: 'Сцепление, катушки зажигания и сайлентблоки рычагов', cost: '€580–920', ifIgnored: 'Пробуксовка сцепления и износ шин', damageCost: '€1 200+' },
                  { tier: 'orange', km: '165–205 тыс. км / 10–13 лет', action: 'Проверка актуатора турбины, задних амортизаторов и патрубков', cost: '€480–850', ifIgnored: 'Утечки наддува и раскачка кормы', damageCost: '€1 400+' },
                  { tier: 'red', km: '205–250+ тыс. км / 12–16 лет', action: 'Чистка впускных клапанов и ревизия фазорегулятора', cost: '€650–1 250', ifIgnored: 'Неровный холостой ход и потеря мощности', damageCost: '€2 000–3 200' }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 5.9,
            badges: {
              en: ['200 Nm @ 1,500 rpm', 'Adequate Urban Pull'],
              de: ['200 Nm @ 1.500 U/min', 'Ordentlich im Alltag'],
              ru: ['200 Н·м @ 1 500 об/мин', 'Достаточно для города']
            }
          }
        }
      }
    ]
  }
});
