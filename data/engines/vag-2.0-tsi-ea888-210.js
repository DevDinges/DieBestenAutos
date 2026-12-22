// ============================================================================
// AUTO DUEL -- Shared Engine: vag-2.0-tsi-ea888-210
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'vag-2.0-tsi-ea888-210',
  definition: {
    engines: [
      {
        id: 'vag-2.0-tsi-ea888-210',
        fuelType: 'petrol',
        hp: 210,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '280 Nm @ 1,700 rpm',
          passingPunch: { en: 'Fast · Hot-Hatch-Like Surge', de: 'Sehr stark · Souveräner Schub', ru: 'Быстрая · Задорный разгон' }
        },
        subStats: {
          powertrainDurability: {
            score: 5.5,
            badges: {
              en: ['EA888 Gen2 CCZB', 'Watch Oil Burn & Chain'],
              de: ['EA888 Gen2 CCZB', 'Ölverbrauch & Kette prüfen'],
              ru: ['EA888 Gen2 CCZB', 'Контроль масла и цепи']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TSI (210) EA888 Gen2 I4', de: '2.0 TSI (210) EA888 Gen2 R4', ru: '2.0 TSI (210) EA888 Gen2 R4' } },
                  { k: 'engineCode', v: 'CCZB (EA888 Gen2)' },
                  { k: 'displacement', v: '1,984 cc · I4 Turbo' },
                  { k: 'output', v: { en: '155 kW (210 HP)', de: '155 kW (210 PS)', ru: '155 кВт (210 л.с.)' } }
                ],
                note: {
                  en: 'Punchy EA888 Gen2 turbo petrol delivering 280 Nm; thrilling pace once oil-ring and chain-tensioner updates are verified.',
                  de: 'Kraftvoller EA888-Gen2-Turbobenziner mit 280 Nm; sehr souverän, wenn Ölverbrauch und Kettenspanner belegt sind.',
                  ru: 'Бодрый турбомотор EA888 Gen2 на 280 Н·м; радует динамикой при проверенной цепи и расходе масла.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Punchy EA888 Gen2 Turbo — Check Oil History & Updated Tensioner',
                strengths: [
                  'Strong top-end pull with flat 280 Nm mid-range torque.',
                  'High-output EA888 responds well to strict 10,000 km oil changes.'
                ],
                watchouts: [
                  'Oil-control ring coking and early timing chain tensioner risk.',
                  'Avoid heavily tuned examples with unknown DSG/service history.'
                ],
                beforeYouBuy: [
                  'Ask for documented oil consumption and tensioner replacement.',
                  'Check for stock ECU software and smooth full-throttle pull.',
                  'Inspect gearbox oil change history and plastic water pump housing.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Oil change every 10,000 km & oil-level monitoring', cost: '€190–€270', ifIgnored: 'Clogged piston oil-control rings cause heavy oil burn', damageCost: '€3,000–€4,800' },
                  { tier: 'yellow', km: '45,000–85,000 km / 3–6 yrs', action: 'PCV oil separator, spark plugs & cooling system check', cost: '€320–€480', ifIgnored: 'Torn PCV diaphragm blows rear main crankshaft seal', damageCost: '€900–€1,400' },
                  { tier: 'orange', km: '85,000–125,000 km / 6–9 yrs', action: 'Updated timing chain tensioner kit & water pump module', cost: '€950–€1,450', ifIgnored: 'Early tensioner tooth slip bends all intake valves', damageCost: '€3,500–€5,500' },
                  { tier: 'orange', km: '125,000–165,000 km / 8–11 yrs', action: 'Intake valve carbon clean, DSG oil & suspension bushes', cost: '€750–€1,250', ifIgnored: 'Rough cold misfires and gearbox mechatronic wear', damageCost: '€1,800–€2,800' },
                  { tier: 'red', km: '165,000–210,000 km / 10–13 yrs', action: 'Piston/ring revision if oil use exceeds 0.5 L/1,000 km', cost: '€2,800–€4,400', ifIgnored: 'Fouled catalysts and starved bearings under boost', damageCost: '€4,500–€6,200' },
                  { tier: 'red', km: '210,000–250,000+ km / 13–16 yrs', action: 'Turbo wastegate/cartridge & intake manifold flaps', cost: '€1,200–€1,950', ifIgnored: 'Loss of boost and failed emissions inspection', damageCost: '€2,500–€3,800' }
                ]
              },
              de: {
                headline: 'Kräftiger EA888-Gen2-Turbo — Öl-Historie & Kettenspanner prüfen',
                strengths: [
                  'Drehfreudiger Top-Antrieb mit satten 280 Nm schon ab 1.700 U/min.',
                  'Reagiert sehr positiv auf kurze 10.000-km-Ölwechsel.'
                ],
                watchouts: [
                  'Risiko für verkokte Kolbenringe und frühen Kettenspanner.',
                  'Stark getunte Exemplare ohne lückenlose Wartung meiden.'
                ],
                beforeYouBuy: [
                  'Belege für Kettenspanner-Update und realen Ölverbrauch erfragen.',
                  'Auf Serien-Software und sauberen Durchzug unter Vollast prüfen.',
                  'Getriebeöl-Service und Kunststoff-Wasserpumpe kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel alle 10.000 km & Ölstand regelmäßig prüfen', cost: '190–270 €', ifIgnored: 'Verkokte Ölabstreifringe führen zu starkem Ölverbrauch', damageCost: '3.000–4.800 €' },
                  { tier: 'yellow', km: '45.000–85.000 km / 3–6 J.', action: 'Kurbelgehäuse-Entlüftung, Zündkerzen & Kühlsystem prüfen', cost: '320–480 €', ifIgnored: 'Defekte KGE zerstört den Kurbelwellen-Simmerring', damageCost: '900–1.400 €' },
                  { tier: 'orange', km: '85.000–125.000 km / 6–9 J.', action: 'Steuerketten-Satz (neuer Spanner) & Wasserpumpe', cost: '950–1.450 €', ifIgnored: 'Spanner-Versagen zerstört Ventile und Zylinderkopf', damageCost: '3.500–5.500 €' },
                  { tier: 'orange', km: '125.000–165.000 km / 8–11 J.', action: 'Einlassventil-Strahlen, DSG-Öl & Achslager', cost: '750–1.250 €', ifIgnored: 'Kaltstart-Aussetzer und Mechatronik-Verschleiß', damageCost: '1.800–2.800 €' },
                  { tier: 'red', km: '165.000–210.000 km / 10–13 J.', action: 'Kolben-/Abstreifring-Revision bei >0,5 L Öl/1.000 km', cost: '2.800–4.400 €', ifIgnored: 'Katalysator-Schaden oder Lagerschaden unter Last', damageCost: '4.500–6.200 €' },
                  { tier: 'red', km: '210.000–250.000+ km / 13–16 J.', action: 'Turbolader-Wastegate & Saugrohrklappen-Modul', cost: '1.200–1.950 €', ifIgnored: 'Ladedruckverlust und AU-Mangel', damageCost: '2.500–3.800 €' }
                ]
              },
              ru: {
                headline: 'Бодрый EA888 Gen2 — проверьте расход масла и натяжитель цепи',
                strengths: [
                  'Отличная динамика и ровные 280 Н·м уже с 1 700 об/мин.',
                  'Любит частую замену масла каждые 10 000 км.'
                ],
                watchouts: [
                  'Риск закоксовывания колец и раннего натяжителя цепи.',
                  'Избегайте агрессивно чипованных машин без истории ТО.'
                ],
                beforeYouBuy: [
                  'Уточните расход масла и наличие замены натяжителя цепи.',
                  'Проверьте ровный разгон в пол и отсутствие колхозного тюнинга.',
                  'Сверьте историю замены масла в КПП и состояние помпы.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла каждые 10 тыс. км и контроль уровня', cost: '€190–270', ifIgnored: 'Закоксовывание маслосъёмных колец и масложор', damageCost: '€3 000–4 800' },
                  { tier: 'yellow', km: '45–85 тыс. км / 3–6 лет', action: 'Маслоотделитель ВКГ, свечи и проверка системы охлаждения', cost: '€320–480', ifIgnored: 'Порванная мембрана ВКГ выдавливает задний сальник', damageCost: '€900–1 400' },
                  { tier: 'orange', km: '85–125 тыс. км / 6–9 лет', action: 'Цепь ГРМ с обновлённым натяжителем и помпа', cost: '€950–1 450', ifIgnored: 'Перескок цепи загибает клапаны ГБЦ', damageCost: '€3 500–5 500' },
                  { tier: 'orange', km: '125–165 тыс. км / 8–11 лет', action: 'Чистка впуска, масло DSG и сайлентблоки', cost: '€750–1 250', ifIgnored: 'Троение на холодную и износ мехатроника', damageCost: '€1 800–2 800' },
                  { tier: 'red', km: '165–210 тыс. км / 10–13 лет', action: 'Замена поршневой при расходе масла >0,5 л/1 000 км', cost: '€2 800–4 400', ifIgnored: 'Выход из строя катализатора и вкладышей', damageCost: '€4 500–6 200' },
                  { tier: 'red', km: '210–250+ тыс. км / 13–16 лет', action: 'Ремонт турбины и заслонок впускного коллектора', cost: '€1 200–1 950', ifIgnored: 'Потеря наддува и ошибки экологии', damageCost: '€2 500–3 800' }
                ]
              }
            }
          },
          midRangeTorquePassing: {
            score: 7.2,
            badges: {
              en: ['280 Nm @ 1,700 rpm', 'Fast Overtaking'],
              de: ['280 Nm @ 1.700 U/min', 'Schneller Durchzug'],
              ru: ['280 Н·м @ 1 700 об/мин', 'Быстрый обгон']
            }
          }
        }
      }
    ]
  }
});
