// ============================================================================
// AUTO DUEL -- Shared Engine: bmw-3.0-n55-306
// Single source of truth for engine-owned data (durability dossier, torque,
// induction, injection, timing drive). Cars reference it via engineRef and keep
// only car-owned values (0-100, top speed, braking, towing, prices, tax, resale).
// ============================================================================
window.registerAutoDuelEngine({
  id: 'bmw-3.0-n55-306',
  definition: {
    engines: [
      {
        id: 'bmw-3.0-n55-306',
        fuelType: 'petrol',
        hp: 306,
        specOverrides: {
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '400 Nm @ 1,200 rpm',
          passingPunch: { en: 'Effortless · Instant 1,200 rpm Torque', de: 'Souverän · 400 Nm ab 1.200/min', ru: 'Ураганная · 400 Н·м с 1 200' }
        },
        subStats: {
          powertrainDurability: {
            score: 6.7,
            badges: { en: ['Solenoid Injectors', 'Upgrade Charge Pipe'], de: ['Magnet-Injektoren', 'Alu-Chargepipe'], ru: ['Надёжней N54', 'Смени чарджпайп'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0L Inline-6 Twin-Scroll Turbo (N55B30)', de: '3.0L R6 Twin-Scroll Turbo (N55B30)', ru: '3.0L R6 Twin-Scroll турбо (N55B30)' } },
                  { k: 'displacement', v: '2,979 cc' },
                  { k: 'output', v: { en: '225 kW (306 HP)', de: '225 kW (306 PS)', ru: '225 кВт (306 л.с.)' } }
                ],
                note: { en: 'The smarter everyday turbo inline-6 — swaps fragile piezo injectors and twin turbos for reliable solenoid injectors and a single twin-scroll unit.', de: 'Der vernünftigere Alltags-Turbo-R6 mit robusteren Magnet-Injektoren und einem einzigen Twin-Scroll-Lader.', ru: 'Более спокойный турбо-R6 на каждый день: соленоидные форсунки и одна турбина Twin-Scroll.' }
              },
              forcedInduction: {
                specs: [
                  { k: 'forcedInduction', v: { en: 'Single Twin-Scroll BorgWarner Turbo', de: 'Einzelner Twin-Scroll-Turbolader', ru: 'Одна турбина Twin-Scroll' } },
                  { k: 'boostCooling', v: { en: 'Front-Mount Air-to-Air Intercooler', de: 'Front-Ladeluftkühler', ru: 'Фронтальный интеркулер' } }
                ],
                note: { en: 'Eliminates N54 dual wastegate rattle; fit an aluminum charge pipe preventively to prevent roadside splits.', de: 'Kein Biturbo-Wastegate-Rasseln; vorsorgliche Alu-Chargepipe verhindert geplatzte Ladeluftrohre.', ru: 'Без звона двойных вестгейтов; поставьте алюминиевый чарджпайп для спокойствия.' }
              },
              injection: {
                specs: [
                  { k: 'injectionSystem', v: { en: 'High-Pressure Solenoid Direct Injection', de: 'Hochdruck-Magnetventil-Direkteinspritzung', ru: 'Прямой впрыск (электромагнитные форсунки)' } },
                  { k: 'valveWash', v: { en: '✕ Bypassed (Carbon Cleaning @ 100k)', de: '✕ Keine Spülung (Strahlen ab 100 Tkm)', ru: '✕ Не омываются (чистка к 100 тыс.)' } }
                ],
                note: { en: 'Far cheaper and more reliable long-term than N54/N53 piezo injectors.', de: 'Deutlich günstiger und haltbarer als die Piezo-Injektoren in N54 und N53.', ru: 'Заметно дешевле и долговечнее пьезофорсунок N54/N53.' }
              }
            },
            dossier: {
              en: {
                headline: 'The Smarter Daily 3.0T I6 — Upgrade Plastic Charge Pipe & Watch OFHG',
                strengths: ['Replaces costly N54 piezo injectors and twin wastegates with simpler hardware.', 'Seamless 400 Nm punch from 1,200 rpm with classic straight-six soundtrack.'],
                watchouts: ['Factory plastic charge pipe cracks at the throttle body flange even on stock cars.', 'Leaking oil filter housing gasket can soften the drive belt and pull it past the front crank seal.'],
                beforeYouBuy: [
                  'Check if an aluminum charge pipe and oil filter housing gasket have already been fitted.',
                  'Inspect the serpentine belt area for any oil mist or fraying edges.',
                  'Ask for electric water pump receipts and strict 10,000 km oil-change stamps.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60,000 km / 1–3 yrs', action: '10,000 km oil changes & aluminum charge pipe', cost: '€320–€480', ifIgnored: 'Split boost pipe leaves car limping', damageCost: '€550+' },
                  { tier: 'orange', km: '60,000–100,000 km / 3–6 yrs', action: 'OFHG seal, spark plugs & ignition coils', cost: '€520–€820', ifIgnored: 'Belt shredded & ingested into oil pan', damageCost: '€4,500+' },
                  { tier: 'red', km: '100,000–145,000 km / 6–9 yrs', action: 'Electric water pump & thermostat', cost: '€620–€920', ifIgnored: 'Sudden overheating on motorway', damageCost: '€2,500+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Valve cover gasket & walnut-blast intake valves', cost: '€750–€1,200', ifIgnored: 'Oil leaks & boost misfires', damageCost: '€1,800+' },
                  { tier: 'orange', km: '160,000–210,000 km / 10–14 yrs', action: 'Oil pan gasket & ZF automatic fluid/pan service', cost: '€1,050–€1,650', ifIgnored: 'Harsh shifts & persistent drips', damageCost: '€2,400+' },
                  { tier: 'red', km: '210,000–260,000+ km / 13–17 yrs', action: 'Rod bearing check on tuned/tracked cars & turbo seals', cost: '€1,600–€2,600', ifIgnored: 'Spun bearing under heavy oil starvation', damageCost: '€5,500+' }
                ]
              },
              de: {
                headline: 'Der klügere Alltags-3.0T-R6 — Alu-Chargepipe & Ölfiltergehäuse prüfen',
                strengths: ['Ersetzt anfällige N54-Piezo-Injektoren und Doppelturbos durch solidere Technik.', 'Druckvolle 400 Nm ab 1.200/min mit tollem Sechszylinder-Klang.'],
                watchouts: ['Serienmäßiges Plastik-Ladeluftrohr reißt selbst bei Seriendruck.', 'Ölfiltergehäuse-Leck kann den Keilrippenriemen in den Motor ziehen.'],
                beforeYouBuy: [
                  'Prüfen, ob bereits eine Alu-Chargepipe und eine neue OFHG-Dichtung verbaut wurden.',
                  'Keilrippenriemen-Bereich auf Ölnebel oder ausgefranste Kanten kontrollieren.',
                  'Belege für Wasserpumpe und kurze 10.000-km-Ölwechsel einsehen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60.000 km / 1–3 J.', action: 'Öl alle 10 Tkm & Alu-Chargepipe', cost: '320–480 €', ifIgnored: 'Geplatztes Rohr → Notlauf', damageCost: '550 €+' },
                  { tier: 'orange', km: '60.000–100.000 km / 3–6 J.', action: 'OFHG-Dichtung, Kerzen & Zündspulen', cost: '520–820 €', ifIgnored: 'Riemen gerissen & eingesaugt', damageCost: '4.500 €+' },
                  { tier: 'red', km: '100.000–145.000 km / 6–9 J.', action: 'Elektrische Wasserpumpe & Thermostat', cost: '620–920 €', ifIgnored: 'Plötzliche Überhitzung', damageCost: '2.500 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Ventildeckel & Walnussstrahlen', cost: '750–1.200 €', ifIgnored: 'Ölverlust & Aussetzer', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '160.000–210.000 km / 10–14 J.', action: 'Ölwannendichtung & ZF-Getriebeölwechsel', cost: '1.050–1.650 €', ifIgnored: 'Schaltstöße & Ölflecken', damageCost: '2.400 €+' },
                  { tier: 'red', km: '210.000–260.000+ km / 13–17 J.', action: 'Pleuellager bei Tuning prüfen & Turbo-Dichtungen', cost: '1.600–2.600 €', ifIgnored: 'Lagerschaden bei Ölmangel', damageCost: '5.500 €+' }
                ]
              },
              ru: {
                headline: 'Более умный 3.0T R6 на каждый день — проверьте чарджпайп и стакан фильтра',
                strengths: ['Надёжнее N54 благодаря соленоидным форсункам и одной турбине Twin-Scroll.', 'Мощнейшие 400 Н·м уже с 1 200 об/мин и породистый звук R6.'],
                watchouts: ['Заводской пластиковый чарджпайп трескается даже на стоковом давлении.', 'Течь прокладки стакана фильтра грозит затягиванием ремня в двигатель.'],
                beforeYouBuy: [
                  'Проверьте, установлен ли алюминиевый чарджпайп и менялась ли прокладка стакана фильтра.',
                  'Осмотрите приводной ремень на наличие масла и бахромы.',
                  'Спросите чеки на электропомпу и интервалы замены масла (10 тыс. км).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–60 тыс. км / 1–3 г.', action: 'Масло каждые 10 тыс. км и алюм. чарджпайп', cost: '€320–480', ifIgnored: 'Лопнет пайп и уйдёт в аварию', damageCost: '€550+' },
                  { tier: 'orange', km: '60–100 тыс. км / 3–6 лет', action: 'Прокладка стакана фильтра, свечи и катушки', cost: '€520–820', ifIgnored: 'Ремень затянет внутрь мотора', damageCost: '€4 500+' },
                  { tier: 'red', km: '100–145 тыс. км / 6–9 лет', action: 'Электропомпа и термостат', cost: '€620–920', ifIgnored: 'Внезапный перегрев', damageCost: '€2 500+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Прокладка крышки и чистка впуска орехом', cost: '€750–1 200', ifIgnored: 'Течи масла и пропуски', damageCost: '€1 800+' },
                  { tier: 'orange', km: '160–210 тыс. км / 10–14 лет', action: 'Прокладка поддона и масло с поддоном ZF', cost: '€1 050–1 650', ifIgnored: 'Толчки АКПП и течи', damageCost: '€2 400+' },
                  { tier: 'red', km: '210–260+ тыс. км / 13–17 лет', action: 'Проверка вкладышей (после тюнинга) и турбины', cost: '€1 600–2 600', ifIgnored: 'Проворот вкладышей', damageCost: '€5 500+' }
                ]
              }
            }
          },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm @ 1,200', 'Zero-Lag Surge'], de: ['400 Nm ab 1.200', 'Sofort-Schub'], ru: ['400 Н·м с 1 200', 'Без турбоямы'] } }
        }
      }
    ]
  }
});
