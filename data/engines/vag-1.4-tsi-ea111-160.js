// ============================================================================
// AUTO DUEL -- Shared Engine: vag-1.4-tsi-ea111-160
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-1.4-tsi-ea111-160',
  definition: {
    engines: [
      {
        id: 'vag-1.4-tsi-ea111-160',
        fuelType: 'petrol',
        hp: 160,
        specOverrides: {
          forcedInduction: '@supercharger',
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '240 Nm @ 1,500 rpm',
          passingPunch: { en: 'Instant · Supercharger + Turbo', de: 'Spontan · Kompressor + Turbo', ru: 'Мгновенная · Компрессор + Турбо' }
        },
        subStats: {
          powertrainDurability: {
            score: 4.2,
            badges: {
              en: ['CAVD / CTHD / CKMA Twincharger', 'Prefer Revised CTHD'],
              de: ['CAVD / CTHD / CKMA Twincharger', 'CTHD bevorzugen'],
              ru: ['CAVD / CTHD / CKMA Twincharger', 'Лучше ревизия CTHD']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4 TSI Twincharger (160) I4', de: '1.4 TSI Twincharger (160) Reihenvierzylinder', ru: '1.4 TSI Twincharger (160) R4' } },
                  { k: 'engineCode', v: 'CAVD / CTHD / CKMA (EA111)' },
                  { k: 'displacement', v: '1,390 cc · Supercharger + Turbo' },
                  { k: 'output', v: { en: '118 kW (160 HP)', de: '118 kW (160 PS)', ru: '118 кВт (160 л.с.)' } }
                ],
                note: {
                  en: 'Dual-boosted EA111 twincharger: post-2012 CTHD received revised pistons, though complexity and timing-chain upkeep remain high.',
                  de: 'Doppelt aufgeladener EA111-Twincharger: CTHD ab 2012 erhielt überarbeitete Kolben, Komplexität und Kettenrisiko bleiben aber hoch.',
                  ru: 'Двухнаддувный EA111 Twincharger: версия CTHD с 2012 г. получила доработанные поршни, но сложность осталась высокой.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Quick Twincharger — Seek Post-2012 CTHD With Compression Proof',
                strengths: [
                  'Lag-free 240 Nm torque across the rev range with strong low-end pull.',
                  'Later CTHD revision slightly improves piston durability over early CAVD.'
                ],
                watchouts: [
                  'Early CAVD pistons remain vulnerable to ringland cracking.',
                  'Timing chain stretch and expensive magnetic supercharger water-pump clutch.'
                ],
                beforeYouBuy: [
                  'Verify the exact engine code sticker (CTHD preferred over CAVD).',
                  'Insist on a cold compression test before buying.',
                  'Confirm smooth idle and chain quietness on cold start.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–35,000 km / 1–2 yrs', action: 'Strict 10,000 km high-grade oil & RON 98 fuel', cost: '€180–€250', ifIgnored: 'Detonation and piston ringland cracking risk', damageCost: '€3,500–€5,500' },
                  { tier: 'yellow', km: '35,000–70,000 km / 3–5 yrs', action: 'Spark plugs, coil packs & cylinder compression check', cost: '€260–€420', ifIgnored: 'Misfires rapidly damage pistons and catalyst', damageCost: '€3,800–€5,800' },
                  { tier: 'orange', km: '70,000–105,000 km / 5–8 yrs', action: 'Preventive timing chain kit + magnetic water pump clutch', cost: '€1,100–€1,650', ifIgnored: 'Chain jump or failed supercharger coolant clutch', damageCost: '€3,500–€5,200' },
                  { tier: 'orange', km: '105,000–145,000 km / 7–10 yrs', action: 'Injector test, intake carbon clean & clutch / DSG service', cost: '€850–€1,450', ifIgnored: 'Lean misfire melts piston crowns under boost', damageCost: '€4,000–€6,000' },
                  { tier: 'red', km: '145,000–190,000 km / 9–12 yrs', action: 'Engine teardown / forged piston refresh if oil use climbs', cost: '€2,800–€4,600', ifIgnored: 'Cracked ringlands cause sudden loss of compression', damageCost: '€5,000–€6,800' },
                  { tier: 'red', km: '190,000–250,000+ km / 12–16 yrs', action: 'Turbocharger rebuild, supercharger belt & suspension overhaul', cost: '€1,400–€2,400', ifIgnored: 'Compounded boost, oil and chassis failures', damageCost: '€3,500–€5,500' }
                ]
              },
              de: {
                headline: 'Flotter Twincharger — Nur als CTHD ab 2012 mit Kompressionstest',
                strengths: [
                  'Spontane 240 Nm ohne Turboloch über ein breites Drehzahlband.',
                  'Spätere CTHD-Version mit überarbeiteten Kolben gegenüber frühem CAVD.'
                ],
                watchouts: [
                  'Frühe CAVD-Kolben bleiben anfällig für Stegbrüche.',
                  'Steuerketten-Längung und teure Magnetkupplung der Wasserpumpe.'
                ],
                beforeYouBuy: [
                  'Exakten Motorcode prüfen (CTHD deutlich besser als CAVD).',
                  'Vor Kauf einen kalten Kompressionstest durchführen lassen.',
                  'Ruhigen Leerlauf und fehlendes Kettenrasseln beim Kaltstart prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–35.000 km / 1–2 J.', action: 'Strikte 10.000-km-Ölwechsel & Super Plus (ROZ 98)', cost: '180–250 €', ifIgnored: 'Klopfende Verbrennung fördert Kolbenstegbruch', damageCost: '3.500–5.500 €' },
                  { tier: 'yellow', km: '35.000–70.000 km / 3–5 J.', action: 'Zündkerzen, Zündspulen & Kompressionstest', cost: '260–420 €', ifIgnored: 'Aussetzer beschädigen Kolben und Katalysator', damageCost: '3.800–5.800 €' },
                  { tier: 'orange', km: '70.000–105.000 km / 5–8 J.', action: 'Steuerketten-Satz & Magnetkupplung der Wasserpumpe', cost: '1.100–1.650 €', ifIgnored: 'Kettenübersprung oder Ausfall des Kompressor-Antriebs', damageCost: '3.500–5.200 €' },
                  { tier: 'orange', km: '105.000–145.000 km / 7–10 J.', action: 'Injektoren prüfen, Einlass reinigen & Kupplung/DSG', cost: '850–1.450 €', ifIgnored: 'Abmagern zerstört Kolbenboden unter Last', damageCost: '4.000–6.000 €' },
                  { tier: 'red', km: '145.000–190.000 km / 9–12 J.', action: 'Motorrevision / verstärkte Kolben bei hohem Ölverbrauch', cost: '2.800–4.600 €', ifIgnored: 'Kolbenstegbruch mit plötzlichem Kompressionsverlust', damageCost: '5.000–6.800 €' },
                  { tier: 'red', km: '190.000–250.000+ km / 12–16 J.', action: 'Turbolader-Revision, Kompressorriemen & Fahrwerk', cost: '1.400–2.400 €', ifIgnored: 'Folgeschäden an Aufladung und Motorblock', damageCost: '3.500–5.500 €' }
                ]
              },
              ru: {
                headline: 'Быстрый Twincharger — ищите ревизию CTHD с замером компрессии',
                strengths: [
                  'Отличная тяга 240 Н·м без турбоямы во всём диапазоне оборотов.',
                  'Поздняя ревизия CTHD получила доработанные поршни.'
                ],
                watchouts: [
                  'Ранние CAVD склонны к разрушению перегородок поршней.',
                  'Растяжение цепи ГРМ и дорогая магнитная муфта помпы.'
                ],
                beforeYouBuy: [
                  'Проверьте код мотора на наклейке (CTHD предпочтительнее CAVD).',
                  'Сделайте замер компрессии на холодном двигателе.',
                  'Слушайте тишину цепи и ровность работы при холодном пуске.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–35 тыс. км / 1–2 г.', action: 'Замена масла каждые 10 тыс. км и бензин АИ-98', cost: '€180–250', ifIgnored: 'Детонация ведёт к разрушению перегородок поршней', damageCost: '€3 500–5 500' },
                  { tier: 'yellow', km: '35–70 тыс. км / 3–5 лет', action: 'Свечи, катушки и замер компрессии в цилиндрах', cost: '€260–420', ifIgnored: 'Пропуски зажигания быстро убивают поршни', damageCost: '€3 800–5 800' },
                  { tier: 'orange', km: '70–105 тыс. км / 5–8 лет', action: 'Комплект цепи ГРМ и помпа с магнитной муфтой', cost: '€1 100–1 650', ifIgnored: 'Перескок цепи или отказ привода компрессора', damageCost: '€3 500–5 200' },
                  { tier: 'orange', km: '105–145 тыс. км / 7–10 лет', action: 'Проверка форсунок, чистка впуска и сцепление/DSG', cost: '€850–1 450', ifIgnored: 'Бедная смесь прогорает поршень под наддувом', damageCost: '€4 000–6 000' },
                  { tier: 'red', km: '145–190 тыс. км / 9–12 лет', action: 'Капремонт / замена поршневой при росте расхода масла', cost: '€2 800–4 600', ifIgnored: 'Разрушение поршневых колец и потеря компрессии', damageCost: '€5 000–6 800' },
                  { tier: 'red', km: '190–250+ тыс. км / 12–16 лет', action: 'Ремонт турбины, ремня компрессора и подвески', cost: '€1 400–2 400', ifIgnored: 'Комплексные поломки наддува и мотора', damageCost: '€3 500–5 500' }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 6.6,
            badges: {
              en: ['240 Nm @ 1,500 rpm', 'Brisk Twin-Boost'],
              de: ['240 Nm @ 1.500 U/min', 'Kräftiger Doppel-Schub'],
              ru: ['240 Н·м @ 1 500 об/мин', 'Бодрый двойной наддув']
            }
          }
        }
      }
    ]
  }
});
