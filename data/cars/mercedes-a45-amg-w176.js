// AutoDuel Vehicle Data — mercedes-a45-amg-w176
registerAutoDuelVehicle({
  roster: {
    id: 'mercedes-a45-amg-w176',
    number: '46',
    carType: 'hot-hatch',
    gridOrder: 46,
    gridLabel: 'Mercedes-AMG A 45 (W176)',
    yearMake: '2013-2018 MERCEDES-BENZ',
    shortTitle: 'A 45 AMG (W176)',
    fullName: '2013-2018 Mercedes-AMG A 45 (W176)',
    rarityClass: 'rarity-epic',
    rarityLabel: { en: 'HYPER-HATCH', de: 'HYPER-HATCH', ru: 'ГИПЕР-ХЭТЧ' },
    drivetrain: 'AWD',
    image: 'assets/mercedes-a45-amg-w176.webp',
    defaultEngineId: 'a45-amg-m133-381',
    productionSite: {
      country: 'DE',
      en: 'Germany (Rastatt · Engine: Affalterbach)',
      de: 'Deutschland (Rastatt · Motor: Affalterbach)',
      ru: 'Германия (Раштатт · Двигатель: Аффальтербах)'
    },
    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspSport',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecMod',
      rideTuning: {
        en: 'Firm AMG Sport Suspension (Adaptive Optional on FL)',
        de: 'Straffes AMG-Sportfahrwerk (Adaptiv opt. ab FL)',
        ru: 'Жёсткое спортшасси AMG (адаптивное опц. на FL)'
      },
      highwayNoise: {
        en: '~72 dB · Valved AMG Exhaust Drone',
        de: '~72 dB · Kerniger Klappenauspuff',
        ru: '~72 дБ · Громкий выхлоп AMG'
      },
      cabinMaterials: {
        en: 'Dinamica/Artico Sport Trim · Optional Recaro Buckets',
        de: 'Dinamica/Artico-Sport · Optional Performance-Sitze',
        ru: 'Dinamica/Artico · Опциональные ковши AMG'
      },
      controls: '@physButtons',
      turningCircle: '11.4 m',
      visibility: {
        en: 'Low Sleek Roofline · Thick C-Pillars',
        de: 'Flache Dachlinie · Breite C-Säulen',
        ru: 'Низкая крыша · Широкие задние стойки'
      },
      euroNcap: '★★★★★ (2012)',
      safetyTech: {
        en: '✓ 3-Stage ESP · ✓ 7 Airbags · ✓ CPA Plus',
        de: '✓ 3-Stufen-ESP · ✓ 7 Airbags · ✓ CPA Plus',
        ru: '✓ 3-реж. ESP · ✓ 7 подушек · ✓ CPA Plus'
      },
      rearRoom: {
        en: 'Compact Rear Headroom · Cozy 4-Adult Cabin',
        de: 'Knappe Kopffreiheit hinten · Kompakter Fond',
        ru: 'Небольшой запас над головой сзади'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Narrower Rear Door Cutout',
        de: '✓ 2× ISOFIX · Schmalerer Einstieg hinten',
        ru: '✓ 2× ISOFIX · Узковатый проём задней двери'
      },
      bootVolume: '341 L / 1,157 L',
      seatUtility: {
        en: '60/40 Split-Fold Rear Bench · Deep Floor',
        de: '60/40 geteilt umklappbare Bank · Hohe Ladekante',
        ru: 'Спинка 60/40 · Высокий порог багажника'
      },
      payloadRoof: '515 kg · 75 kg Roof',
      driveline: 'AWD (AMG 4MATIC)',
      chassisFeel: {
        en: 'Razor-Sharp All-Weather Hyper-Hatch',
        de: 'Messerscharfer Allwetter-Sportler',
        ru: 'Острый всепогодный гипер-хэтч'
      },
      tractionDiff: {
        en: 'AWD · AMG 4MATIC (Mech. Front LSD Opt.)',
        de: 'AWD · AMG 4MATIC (Vorderachs-Sperre opt.)',
        ru: 'AWD · AMG 4MATIC (блокировка спереди опц.)'
      },
      braking1000: '~34.0 m',
      brakeSetup: '@discsPerf',
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demNiche'
    },
    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'AMG SPEEDSHIFT DCT-7 (724.015 Wet)', de: 'AMG SPEEDSHIFT DCT-7 (724.015 Nass)', ru: 'AMG SPEEDSHIFT DCT-7 (724.015 мокрый)' } },
            { k: 'gearsStages', v: { en: '7 Forward + Reverse (Race Start)', de: '7 Vorwärts + Rückwärts (Race Start)', ru: '7 вперёд + задняя (Race Start)' } },
            { k: 'fluidService', v: { en: 'DCTF Oil & Dual Filters (~50,000–60,000 km)', de: 'DCTF-Öl & Doppelfilter (~50.000–60.000 km)', ru: 'Масло DCTF и 2 фильтра (~50–60 тыс. км)' } }
          ],
          note: {
            en: 'Reinforced wet dual-clutch gearbox; frequent fluid changes and verified stock launch history are essential for longevity.',
            de: 'Verstärktes Nass-Doppelkupplungsgetriebe; häufiger Ölwechsel und schonende Race-Start-Historie sind entscheidend.',
            ru: 'Усиленный мокрый робот; частая замена масла и аккуратное обращение с Race Start продлевают ресурс.'
          }
        },
        clutchDmf: '@dualClutchWet',
        driveline: {
          specs: [
            { k: 'driveLayout', v: { en: 'AMG Performance 4MATIC (up to 50:50)', de: 'AMG Performance 4MATIC (bis 50:50)', ru: 'AMG Performance 4MATIC (до 50:50)' } },
            { k: 'diffAxles', v: { en: 'Rear Electro-Hydraulic Coupling + Mech. Front LSD (Opt. FL)', de: 'Elektrohydr. Kupplung + Mech. Vorderachs-Sperre (opt. FL)', ru: 'Электрогидравл. муфта + блокировка спереди (опц. FL)' } }
          ],
          note: {
            en: 'Rapidly shifts up to 50% torque rearward under slip; change rear diff and transfer-case oils every 50,000 km.',
            de: 'Leitet bis zu 50 % Kraft blitzschnell nach hinten; Öl im Verteiler- und Hinterachsgetriebe alle 50 Tkm wechseln.',
            ru: 'Мгновенно перебрасывает до 50% тяги назад; меняйте масло в раздатке и заднем редукторе каждые 50 тыс. км.'
          }
        }
      },
      buildQualityRust: {
        rustProtection: '@rustGalvanized12y',
        suspensionWear: '@suspSportHotHatch'
      },
      electronicsReliability: {
        starterAlternator: '@starterStandard12v',
        electronicsRisk: '@elecSimpleEps'
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            { k: 'damperSetup', v: { en: 'AMG Stiffened McPherson / 4-Link (Ride Control Opt.)', de: 'AMG-Sportfahrwerk (Ride Control opt.)', ru: 'Спортподвеска AMG (Ride Control опц.)' } }
          ],
          note: {
            en: 'Early pre-facelift cars ride harshly over broken city tarmac; facelift adaptive AMG Ride Control softens daily driving noticeably.',
            de: 'Vorfacelift federt auf schlechten Straßen sehr hart; das optionale Ride-Control-Fahrwerk ab Facelift glättet den Alltag deutlich.',
            ru: 'Дорестайлинг жёсткий на разбитом асфальте; адаптивная подвеска Ride Control на рестайлинге заметно комфортнее.'
          }
        },
        highwayNoise: {
          specs: [
            { k: 'cabinNoise130', v: { en: '~72 dB(A) at 130 km/h', de: '~72 dB(A) bei 130 km/h', ru: '~72 дБ(А) при 130 км/ч' } }
          ],
          note: {
            en: 'Wide 19-inch tyres and optional AMG Performance exhaust create lively cabin soundtrack on Autobahn trips.',
            de: 'Breite 19-Zoll-Reifen und optionale AMG-Performance-Abgasanlage sorgen für kernige Akustik.',
            ru: 'Широкие шины 19" и опциональный выхлоп AMG Performance создают яркий звуковой фон.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Carbon-Look Dash · Red Belts · AMG Drive Unit', de: 'Carbon-Optik · Rote Gurte · AMG-Wählhebel', ru: 'Отделка под карбон · Красные ремни · Селектор AMG' } }
          ],
          note: {
            en: 'Optional AMG Performance bucket seats hug tightly in corners while looking special inside the cabin.',
            de: 'Optionale AMG-Performance-Schalensitze bieten überragenden Seitenhalt und echten Motorsport-Look.',
            ru: 'Опциональные ковши AMG Performance отлично держат в поворотах.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '11.4 m' },
            { k: 'bodyDimensions', v: '4,355 × 1,780 mm' }
          ],
          note: {
            en: 'Slightly wider turning circle than standard A-Class due to bigger 19-inch wheels and front axle geometry.',
            de: 'Etwas größerer Wendekreis durch 19-Zoll-Räder und verstärkte Vorderachs-Geometrie.',
            ru: 'Радиус разворота чуть больше базового A-Class из-за колёс 19" и геометрии передней оси.'
          }
        },
        visibility: {
          specs: [
            { k: 'sightlines', v: { en: 'Low Rear Window · Wide C-Pillars', de: 'Schmale Heckscheibe · Breite C-Säulen', ru: 'Узкое заднее стекло · Широкие стойки' } }
          ],
          note: {
            en: 'Always verify reversing camera and front/rear sensors when parking low AMG splitters near kerbs.',
            de: 'Rückfahrkamera und Sensoren schützen den tiefen AMG-Frontsplitter im Alltag.',
            ru: 'Камера и парктроники необходимы для защиты низкого переднего сплиттера AMG.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2012)' },
            { k: 'airbagsCount', v: { en: '7 Airbags (incl. Driver Knee)', de: '7 Airbags (inkl. Knieairbag)', ru: '7 подушек (вкл. коленную)' } }
          ],
          note: {
            en: 'Combines 5-star crash safety with tenacious all-wheel-drive traction and massive 350 mm brakes.',
            de: 'Verbindet 5-Sterne-Crashsicherheit mit überlegener Allrad-Traktion und großer 350-mm-Bremse.',
            ru: 'Сочетает 5 звёзд безопасности с цепким полным приводом и тормозами 350 мм.'
          }
        },
        safetyTech: {
          specs: [
            { k: 'activeAssists', v: { en: '✓ 3-Stage ESP · ✓ CPA Plus · ✓ Attention Assist', de: '✓ 3-Stufen-ESP · ✓ CPA Plus · ✓ Attention Assist', ru: '✓ 3-реж. ESP · ✓ CPA Plus · ✓ Attention Assist' } }
          ],
          note: {
            en: 'Full ESP-Off mode is available for experienced drivers on closed circuits.',
            de: 'Komplett abschaltbares ESP für erfahrene Fahrer auf abgesperrter Strecke.',
            ru: 'Полное отключение ESP для опытных водителей на закрытых трассах.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [{ k: 'wheelbase', v: '2,699 mm' }],
          note: {
            en: 'Practical 5-door layout fits four adults for weekend trips, though rear headroom remains snug.',
            de: 'Praktischer 5-Türer für vier Personen auf Wochenendtrips, bei knapper Kopffreiheit hinten.',
            ru: 'Практичный 5-дверный кузов для поездок вчетвером с умеренным запасом над головой.'
          }
        },
        isofixEntry: {
          specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Standard W176 Rear Doors', de: '✓ 2× ISOFIX · Normale W176-Türen', ru: '✓ 2× ISOFIX · Обычные задние двери' } }],
          note: {
            en: 'Everyday child-seat capability paired with supercar acceleration.',
            de: 'Echte Alltagstauglichkeit mit Kindersitzen trotz Supersport-Fahrleistungen.',
            ru: 'Повседневная практичность с креплениями ISOFIX при динамике суперкара.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '341 L / 1,157 L' }],
          note: {
            en: 'Identical cargo volume to regular A-Class despite 4MATIC rear hardware.',
            de: 'Identisches Ladevolumen wie die normale A-Klasse trotz 4MATIC-Technik.',
            ru: 'Такой же объём багажника, как у обычного A-Class, несмотря на 4MATIC.'
          }
        },
        seatUtility: {
          specs: [{ k: 'foldingMech', v: { en: '60/40 Split-Fold Rear Bench', de: '60/40 umklappbare Rückbank', ru: 'Складывание спинки 60/40' } }],
          note: {
            en: 'Folds flat enough for a spare set of track-day tyres or weekend bags.',
            de: 'Bietet umgeklappt genug Platz für einen zusätzlichen Satz Räder oder Reisegepäck.',
            ru: 'В сложенном виде хватает места под комплект колёс или сумки.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '515 kg' },
            { k: 'roofLoad', v: '75 kg' }
          ],
          note: {
            en: 'AMG homologation prohibits trailer towing (0 kg), though roof-box mounting up to 75 kg is permitted.',
            de: 'Keine Anhängelast homologiert (0 kg), eine Dachbox bis 75 kg ist jedoch zulässig.',
            ru: 'Буксировка прицепа запрещена омологацией (0 кг), но багажник на крышу до 75 кг разрешён.'
          }
        },
        towingBraked: {
          specs: [{ k: 'towingCap', v: '0 kg' }],
          note: {
            en: 'Diffuser, exhaust, and AMG cooling hardware preclude tow-bar fitment.',
            de: 'Diffusor, Abgasanlage und Kühlung schließen eine Anhängerkupplung aus.',
            ru: 'Диффузор, выхлоп и охлаждение AMG не предусматривают фаркоп.'
          }
        }
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [{ k: 'kerbWeight', v: '1,555 kg' }],
          note: {
            en: 'Point-and-shoot AWD grip makes fast alpine roads effortless even in wet weather.',
            de: 'Extrem sicherer Allrad-Grip macht schnelle Passstraßen selbst bei Nässe mühelos.',
            ru: 'Мёртвый зацеп полного привода делает горные серпантины быстрыми даже в дождь.'
          }
        },
        tractionDiff: '@tractionAwd'
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: '@brakeSetupPerf' },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },
    sharedBuyerFit: {
      cards: {
        a45RocketPace: {
          en: 'You want supercar-baiting AWD acceleration: 4.2–4.6 s to 100 km/h puts bigger sports cars on notice in any weather.',
          de: 'Du willst Allrad-Beschleunigung auf Supersport-Niveau: 4,2–4,6 s auf 100 km/h funktionieren bei jedem Wetter.',
          ru: 'Тебе нужен ураганный всепогодный разгон: 4,2–4,6 с до 100 км/ч ставят в тупик спорткары.'
        },
        a45HandBuiltM133: {
          en: 'You love bespoke AMG engineering: Hand-assembled Affalterbach M133 carries the builder’s signed plaque on the engine.',
          de: 'Du schätzt echte Affalterbach-Manufaktur: Jeder M133 trägt die signierte Plakette seines Motorenbauers.',
          ru: 'Ты ценишь ручную сборку AMG: Каждый M133 носит именную табличку мастера из Аффальтербаха.'
        },
        a45CollectorFloor: {
          en: 'You care about modern-classic value: Unmodified W176 A 45s already hold a firm enthusiast price floor.',
          de: 'Du achtest auf Wertstabilität: Unverbastelte W176 A 45 halten ihr Liebhaber-Preisniveau sehr stabil.',
          ru: 'Тебе важна остаточная стоимость: Стоковые W176 A 45 уже держат крепкий коллекционный уровень.'
        },
        a45HighRunningCosts: {
          en: 'You expect compact-car service bills: 98 RON fuel, 350 mm AMG brakes, 19" tyres, and frequent DCT fluids cost serious money.',
          de: 'Du erwartest normale Kompaktwagen-Kosten: Super Plus, AMG-Bremsen, 19"-Reifen und DCT-Ölwechsel kosten spürbar Geld.',
          ru: 'Ты ждёшь расходов обычного хэтча: АИ-98, тормоза AMG, шины 19" и частые ТО стоят дорого.'
        },
        a45FirmRide: {
          en: 'You prioritize soft urban comfort: Even with adaptive dampers, the A 45 rides sharply over broken city roads.',
          de: 'Du willst weichen Stadtkomfort: Selbst mit adaptiven Dämpfern bleibt der A 45 spürbar straff.',
          ru: 'Тебе нужен мягкий городской ход: Даже с адаптивными амортизаторами A 45 остаётся жёстким.'
        },
        a45NoTowAbuse: {
          en: 'You need towing or fear abused ex-tuned cars: 0 kg tow limit and many used examples carry harsh remaps.',
          de: 'Du brauchst eine Anhängerkupplung oder meidest Tuning-Risiken: 0 kg Zuglast und viele hart gefahrene Exemplare.',
          ru: 'Тебе нужен прицеп или пугает риск тюнинга: 0 кг буксировки и много машин после чипа.'
        }
      }
    },
    buyerFitGroups: {
      'm133-amg': {
        summary: {
          en: 'Wild, hand-built 4MATIC hyper-hatch blending explosive 2.0L turbo pace with everyday 5-door practicality.',
          de: 'Kompromissloser 4MATIC-Hyper-Hatch mit handgebautem Affalterbach-Turbo und 5-Türer-Alltag.',
          ru: 'Взрывной полноприводный гипер-хэтч ручной сборки с практичностью 5-дверного кузова.'
        },
        ideal: ['a45RocketPace', 'a45HandBuiltM133', 'a45CollectorFloor'],
        skip: ['a45HighRunningCosts', 'a45FirmRide', 'a45NoTowAbuse']
      }
    },
    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid Galvanized W176 Shell — Inspect Track Wear & Splitter Scuffs',
          strengths: [
            'Good Mercedes galvanized corrosion protection across doors, bonnet, and main body panels.',
            'Reinforced AMG front knuckles and cross-bracing keep the shell feeling vault-tight.'
          ],
          watchouts: [
            'Inspect rear coil springs, undertray fasteners, and front splitter for kerb or speed-bump scrapes.',
            'Watch perforated 350 mm discs for heat cracks on spirited examples.'
          ],
          beforeYouBuy: [
            'Check panel gaps and paint depth evenly around front bumper and wings for accident history.',
            'Inspect brake rotor edges, underbody shields, and rear springs with a flashlight.'
          ]
        },
        de: {
          headline: 'Solide verzinkte W176-Karosserie — Splitter & Bremsen prüfen',
          strengths: [
            'Guter Rostschutz an Türen, Haube und Hauptkarosserie.',
            'Verstärkte AMG-Achskomponenten halten das Fahrwerk verwindungssteif.'
          ],
          watchouts: [
            'Hintere Federn, Unterbodenverkleidung und Frontsplitter auf Aufsetzer prüfen.',
            'Gelochte 350-mm-Scheiben auf Hitzerisse und starke Riefen kontrollieren.'
          ],
          beforeYouBuy: [
            'Spaltmaße und Lackdicke rund um Frontstoßstange und Kotflügel auf Unfallfreiheit prüfen.',
            'Bremsscheiben, Unterboden und hintere Federn sorgfältig inspizieren.'
          ]
        },
        ru: {
          headline: 'Крепкий оцинкованный кузов — проверьте сплиттер и диски',
          strengths: [
            'Хорошая заводская оцинковка дверей, капота и основных панелей.',
            'Усиленные элементы шасси AMG сохраняют жёсткость кузова.'
          ],
          watchouts: [
            'Осмотрите задние пружины, защиту днища и передний сплиттер на следы бордюров.',
            'Проверьте перфорированные диски 350 мм на микротрещины от перегрева.'
          ],
          beforeYouBuy: [
            'Измерьте толщину ЛКП на бамперах и крыльях, проверьте зазоры.',
            'Осмотрите края тормозных дисков, днище и задние пружины.'
          ]
        }
      },
      electronicsReliability: {
        en: {
          headline: 'High-Output AMG Sensors — Verify Launch History & Ride Control',
          strengths: [
            'Mature MFA base architecture avoids flagship air-suspension headaches.',
            'Facelift NTG 5*1 infotainment adds crisp optional Apple CarPlay/Android Auto.'
          ],
          watchouts: [
            'Auxiliary battery under passenger footwell triggers Eco Start/Stop warnings when weak.',
            'Exhaust flap actuator motor can seize from winter road salt and heat cycles.'
          ],
          beforeYouBuy: [
            'Cycle Comfort / Sport / Sport+ modes and verify exhaust valve opens smoothly.',
            'Check dashboard for auxiliary battery, ESP, or adaptive damper warnings.'
          ]
        },
        de: {
          headline: 'Hochleistungs-Sensorik — Auspuffklappe & Dämpfer testen',
          strengths: [
            'Überschaubare MFA-Plattform ohne komplexe Luftfederungs-Probleme.',
            'Facelift-NTG-5*1 bietet optionales Apple CarPlay / Android Auto.'
          ],
          watchouts: [
            'Zusatzbatterie im Beifahrerfußraum meldet nach Jahren oft Start-Stopp-Fehler.',
            'Abgasklappen-Stellmotor gammelt durch Streusalz und Hitze gelegentlich fest.'
          ],
          beforeYouBuy: [
            'Fahrmodi durchschalten und sauberes Öffnen der Abgasklappe prüfen.',
            'Kombiinstrument auf Meldungen zu Zusatzbatterie, ESP oder Ride Control prüfen.'
          ]
        },
        ru: {
          headline: 'Электроника AMG — проверьте заслонку выхлопа и режимы',
          strengths: [
            'Зрелая платформа MFA без сложной пневмоподвески.',
            'Рестайлинг NTG 5*1 поддерживает опциональный Apple CarPlay / Android Auto.'
          ],
          watchouts: [
            'Малая доп. АКБ в ногах пассажира со временем вызывает ошибку Start/Stop.',
            'Привод заслонки выхлопа может закисать от соли и перегрева.'
          ],
          beforeYouBuy: [
            'Переключите режимы движения и проверьте работу заслонки выхлопа.',
            'Убедитесь в отсутствии ошибок по доп. АКБ, ESP и подвеске Ride Control.'
          ]
        }
      }
    },
    dossierGroups: {
      'a45-chassis': ['buildQualityRust', 'electronicsReliability']
    },
    sharedGearboxes: {
      'amg-dct-7': {
        category: 'automatic',
        label: { en: 'AMG SPEEDSHIFT DCT-7', de: 'AMG SPEEDSHIFT DCT-7', ru: 'AMG SPEEDSHIFT DCT-7' },
        shortLabel: { en: 'DCT-7', de: 'DCT-7', ru: 'DCT-7' },
        subLabel: {
          en: '724.015 · 7-Speed Wet Dual-Clutch',
          de: '724.015 · 7-Gang-Nass-Doppelkupplung',
          ru: '724.015 · 7-ст. Мокрый робот'
        },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet' },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.4,
            badges: {
              en: ['DCT-7 · 50k Oil Rule', 'Check Race Start'],
              de: ['DCT-7 · 50 Tkm Öl', 'Race Start prüfen'],
              ru: ['DCT-7 · Масло 50к', 'Проверить Race Start']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'AMG SPEEDSHIFT 724.015 Wet DCT', de: 'AMG SPEEDSHIFT 724.015 Nass-DKG', ru: 'AMG SPEEDSHIFT 724.015 Мокрый DCT' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (Race Start)', de: '7 Vorwärts + Rückwärts (Race Start)', ru: '7 вперёд + задняя (Race Start)' } },
                { k: 'fluidService', v: { en: 'DCTF Fluid & Dual Filters (~50,000–60,000 km)', de: 'DCTF-Öl & Doppelfilter (~50.000–60.000 km)', ru: 'Масло DCTF и 2 фильтра (~50–60 тыс. км)' } }
              ],
              note: {
                en: 'Brutally fast shifts in Sport+/Race; shorten fluid changes to 45,000–50,000 km if driven enthusiastically.',
                de: 'Extrem schnelle Gangwechsel in Sport+/Race; bei sportlicher Nutzung Öl alle 45–50 Tkm wechseln.',
                ru: 'Молниеносные переключения в Sport+/Race; при активной езде меняйте масло каждые 45–50 тыс. км.'
              }
            }
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '50,000 km / 3 yrs', de: '50.000 km / 3 Jahre', ru: '50 000 км / 3 года' },
              action: { en: 'AMG DCT-7 fluid & dual-filter + 4MATIC rear diff oil', de: 'AMG DCT-7 Öl/Doppelfilter & 4MATIC-Hinterachsöl', ru: 'Масло/2 фильтра DCT-7 и масло редуктора 4MATIC' },
              cost: '€620–€880'
            }
          ],
          critical: []
        }
      }
    },
    engines: [
      {
        id: 'a45-amg-m133-381',
        defaultGearboxId: 'amg-dct-7',
        gearboxes: [{ id: 'amg-dct-7', isDefault: true }],
        buyerFitGroup: 'm133-amg',
        dossierGroup: 'a45-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 381,
        drivetrain: 'AWD',
        engineBadge: 'A 45 AMG • 381 HP',
        engineSubLabel: {
          en: '2.0L Turbo M133 MoPf (09/2015–05/2018) • DCT-7 • 475 Nm',
          de: '2.0L Turbo M133 MoPf (09/2015–05/2018) • DCT-7 • 475 Nm',
          ru: '2.0L Турбо M133 MoPf (09/2015–05/2018) • DCT-7 • 475 Н·м'
        },
        originalMsrp: { en: '€51,050 New', de: '51.050 € Neu', ru: '€51 050 новый' },
        estUsedPrice: '€31,500',
        perkLabel: { en: 'Facelift 381 HP • 4.2 s 0–100', de: 'Facelift 381 PS • 4,2 s 0–100', ru: 'Рестайлинг 381 л.с. • 4,2 с' },
        remarkablePositives: {
          en: [
            'Blistering 4.2 s 0–100 km/h sprint with 4MATIC launch grip',
            'Hand-built 381 HP / 475 Nm M133 with closed-deck block',
            'Revised facelift DCT-7 ratios & optional mechanical front LSD',
            'Optional adaptive AMG Ride Control softens daily driving',
            'Strong collector value retention for clean stock facelift cars'
          ],
          de: [
            'Brachiale 4,2 s auf 100 km/h dank 4MATIC-Traktion',
            'Handgebauter 381-PS-/475-Nm-M133 mit Closed-Deck-Block',
            'Kürzeres Facelift-DCT-7 & optionale mechanische Vorderachs-Sperre',
            'Optionales Ride Control macht den Alltag deutlich angenehmer',
            'Sehr stabiler Sammler-Restwert für originale Facelift-Modelle'
          ],
          ru: [
            'Ураганные 4,2 с до 100 км/ч благодаря полному приводу 4MATIC',
            'Ручной мотор M133 (381 л.с. / 475 Н·м) с блоком closed-deck',
            'Улучшенный DCT-7 рестайлинга и опциональная блокировка спереди',
            'Адаптивная подвеска Ride Control заметно мягче в городе',
            'Высокая коллекционная ценность стоковых рестайлинговых машин'
          ]
        },
        notableNegatives: {
          en: [
            'Stiff suspension and loud exhaust drone on long trips',
            'Frequent 10k oil, 50k DCT/4MATIC fluids & 98 RON fuel costs',
            'Expensive 350 mm perforated AMG brakes and 19" UHP tyres',
            'Zero towing rating (0 kg) and compact 341 L boot',
            'High risk of abused or heavily remapped used examples'
          ],
          de: [
            'Straffes Fahrwerk und kernige Auspuff-Akustik auf Langstrecke',
            'Teurer Unterhalt: 10-Tkm-Öl, 50-Tkm-DCT/4MATIC & Super Plus',
            'Kostspielige 350-mm-AMG-Bremsen und 19"-Sportreifen',
            'Keine Anhängelast (0 kg) und kleiner 341-L-Kofferraum',
            'Hohes Risiko für hart gefahrene oder gechippte Gebrauchtwagen'
          ],
          ru: [
            'Жёсткая подвеска и громкий выхлоп на дальних перегонах',
            'Дорогое ТО: масло 10к, DCT/4MATIC 50к и бензин АИ-98',
            'Дорогие тормоза 350 мм AMG и шины 19" UHP',
            'Нет буксировки (0 кг) и небольшой багажник 341 л',
            'Высокий риск встретить машину после жёсткого чипа'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Hand-Built Turbo (M133)', de: '2.0L Reihenvierzylinder Turbo (M133)', ru: '2.0L R4 Турбо AMG (M133)' },
          forcedInduction: '@twinTurbo',
          injection: '@direct',
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '0 kg',
          sprint0100: '4.2 s',
          topSpeed: '250 km/h',
          peakTorque: '475 Nm @ 2,250 rpm',
          passingPunch: { en: 'Explosive 475 Nm Hyper-Hatch', de: 'Brachiale 475 Nm Hyper-Hatch', ru: 'Взрывные 475 Н·м гипер-хэтча' },
          realWorldFuel: '9.2–10.4 L/100km',
          tankRange: '56 L (~570 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['Closed-Deck M133', 'Check Remap/Fluids'], de: ['Closed-Deck M133', 'Tuning/Öle prüfen'], ru: ['Блок closed-deck', 'Проверить чип/ТО'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M133 DE20 AL (MoPf) · 1,991 cc' },
                  { k: 'output', v: { en: '280 kW (381 HP)', de: '280 kW (381 PS)', ru: '280 кВт (381 л.с.)' } }
                ],
                note: {
                  en: 'Facelift M133 runs 1.8 bar boost on a sand-cast closed-deck aluminum block with forged crankshaft & pistons — remarkably tough when kept stock and oiled every 10k km.',
                  de: 'Facelift-M133 mit 1,8 bar Ladedruck auf Closed-Deck-Alublock samt Schmiedekolben — sehr robust im Serienzustand mit 10-Tkm-Ölwechsel.',
                  ru: 'Рестайлинговый M133 с наддувом 1,8 бар, закрытой рубашкой блока и кованой поршневой — крепок в стоке при замене масла раз в 10 тыс. км.'
                }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Affalterbach 381 HP Showcase — Stout Closed-Deck Core Demands Strict Maintenance',
                strengths: [
                  'Closed-deck aluminum block, forged internals, and 1.8 bar twin-scroll turbo deliver benchmark 2.0L engineering.',
                  'Facelift (2015+) refined cooling, shorter gear ratios, and turbo durability over early 2013 cars.'
                ],
                watchouts: [
                  'Extreme specific output (191 HP/L) leaves zero margin for skipped 10k oil changes or cheap fuel.',
                  'Rear differential coupling, DCT-7 clutches, and water pump/thermostat require attentive upkeep.'
                ],
                beforeYouBuy: [
                  'Demand unmodified factory ECU history and stamped annual/10,000 km 5W-40 oil records.',
                  'Verify DCT-7 dual-filter fluid and rear diff/transfer-case oil changes.',
                  'Test cold-start idle, full-boost pull, and inspect turbo oil-feed lines for weeping.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10k km oil (5W-40) & 98 RON fuel', cost: '€340–€480', ifIgnored: 'Thermal oil breakdown', damageCost: '€2,500+' },
                  { tier: 'yellow', km: '45,000–60,000 km / 3–4 yrs', action: 'DCT-7 fluid/dual filters & 4MATIC diff oil', cost: '€620–€880', ifIgnored: 'Clutch slip or coupling failure', damageCost: '€3,500–€5,500' },
                  { tier: 'orange', km: '60,000–100,000 km / 4–7 yrs', action: 'Spark plugs, coils & 350 mm AMG front brakes', cost: '€1,100–€1,750', ifIgnored: 'Boost misfires or brake fade', damageCost: '€2,400+' },
                  { tier: 'orange', km: '100,000–140,000 km / 7–10 yrs', action: 'Thermostat, water pump & intercooler hoses', cost: '€750–€1,250', ifIgnored: 'Overheating or boost leaks', damageCost: '€3,000–€4,800' },
                  { tier: 'orange', km: '140,000–190,000 km / 10–13 yrs', action: 'Turbo wastegate / cartridge & engine mounts', cost: '€1,800–€3,200', ifIgnored: 'Oil burning or boost drop', damageCost: '€4,500–€6,500' },
                  { tier: 'red', km: '190,000–250,000+ km / 13–16 yrs', action: 'Timing chain, injectors & DCT clutch pack', cost: '€2,800–€4,600', ifIgnored: 'Catastrophic engine/box bill', damageCost: '€8,000+' }
                ]
              },
              de: {
                headline: 'Affalterbach 381-PS-Kraftpaket — stabiler Closed-Deck-Block braucht strikte Pflege',
                strengths: [
                  'Closed-Deck-Alublock, Schmiedekolben und 1,8 bar Twin-Scroll-Turbo setzen Maßstäbe.',
                  'Facelift (2015+) verbesserte Kühlung, Getriebeabstufung und Haltbarkeit.'
                ],
                watchouts: [
                  '191 PS pro Liter verzeihen keine überzogenen Ölwechsel oder Billig-Sprit.',
                  'Hinterachs-Kupplung, DCT-7 und Thermostat/Wasserpumpe benötigen konsequente Wartung.'
                ],
                beforeYouBuy: [
                  'Serienzustand und jährliche 10-Tkm-Ölwechsel (5W-40) lückenlos belegen lassen.',
                  'Nachweise für DCT-7-Öl/Doppelfilter und 4MATIC-Hinterachsöl prüfen.',
                  'Kaltstart, Vollgas-Durchzug und Turbo-Ölleitungen auf Dichtheit testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10-Tkm-Ölwechsel (5W-40) & Super Plus', cost: '340–480 €', ifIgnored: 'Ölalterung unter Hitze', damageCost: '2.500 €+' },
                  { tier: 'yellow', km: '45.000–60.000 km / 3–4 J.', action: 'DCT-7 Öl/Doppelfilter & 4MATIC-Öl', cost: '620–880 €', ifIgnored: 'Kupplungs-/Allrad-Schaden', damageCost: '3.500–5.500 €' },
                  { tier: 'orange', km: '60.000–100.000 km / 4–7 J.', action: 'Kerzen, Spulen & 350-mm-AMG-Bremse', cost: '1.100–1.750 €', ifIgnored: 'Aussetzer oder Fading', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '100.000–140.000 km / 7–10 J.', action: 'Thermostat, Wasserpumpe & Ladeluftschläuche', cost: '750–1.250 €', ifIgnored: 'Überhitzung / Druckverlust', damageCost: '3.000–4.800 €' },
                  { tier: 'orange', km: '140.000–190.000 km / 10–13 J.', action: 'Turbolader-Revision & Motorlager', cost: '1.800–3.200 €', ifIgnored: 'Ölverbrauch / Leistungsverlust', damageCost: '4.500–6.500 €' },
                  { tier: 'red', km: '190.000–250.000+ km / 13–16 J.', action: 'Kette, Injektoren & DCT-Kupplungspaket', cost: '2.800–4.600 €', ifIgnored: 'Kapitaler Schaden', damageCost: '8.000 €+' }
                ]
              },
              ru: {
                headline: 'Шедевр Аффальтербаха (381 л.с.) — крепкий блок, строгий регламент ТО',
                strengths: [
                  'Закрытая рубашка блока, кованые детали и турбина twin-scroll на 1,8 бар.',
                  'Рестайлинг (2015+) получил улучшенное охлаждение и короткие передачи DCT-7.'
                ],
                watchouts: [
                  '191 л.с. с литра не прощают пропусков замены масла (раз в 10к) и плохого топлива.',
                  'Муфта 4MATIC, сцепления DCT-7 и помпа/термостат требуют внимания.'
                ],
                beforeYouBuy: [
                  'Ищите стоковый экземпляр с заменой масла 5W-40 каждые 10 тыс. км.',
                  'Проверьте чеки за масло/2 фильтра DCT-7 и масло редуктора 4MATIC.',
                  'Оцените холодный пуск, разгон в пол и сухость маслоподачи турбины.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло 5W-40 раз в 10к и АИ-98', cost: '€340–480', ifIgnored: 'Перегрев и нагар масла', damageCost: '€2 500+' },
                  { tier: 'yellow', km: '45–60 тыс. км / 3–4 г.', action: 'Масло/фильтры DCT-7 и 4MATIC', cost: '€620–880', ifIgnored: 'Износ сцеплений / муфты', damageCost: '€3 500–5 500' },
                  { tier: 'orange', km: '60–100 тыс. км / 4–7 лет', action: 'Свечи, катушки и тормоза AMG 350 мм', cost: '€1 100–1 750', ifIgnored: 'Пропуски или перегрев тормозов', damageCost: '€2 400+' },
                  { tier: 'orange', km: '100–140 тыс. км / 7–10 лет', action: 'Термостат, помпа и патрубки', cost: '€750–1 250', ifIgnored: 'Перегрев / утечка наддува', damageCost: '€3 000–4 800' },
                  { tier: 'orange', km: '140–190 тыс. км / 10–13 лет', action: 'Ревизия турбины и опоры ДВС', cost: '€1 800–3 200', ifIgnored: 'Расход масла и потеря тяги', damageCost: '€4 500–6 500' },
                  { tier: 'red', km: '190–250+ тыс. км / 13–16 лет', action: 'Цепь, форсунки и пакет сцеплений DCT', cost: '€2 800–4 600', ifIgnored: 'Капитальный ремонт', damageCost: '€8 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Wet DCT-7 + 4MATIC'], de: ['DCT-7 + 4MATIC'], ru: ['DCT-7 + 4MATIC'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized W176'], de: ['Verzinkter Aufbau'], ru: ['Оцинкованный кузов'] } },
          electronicsReliability: { score: 7.2, badges: { en: ['Check Exhaust Flap'], de: ['Klappe prüfen'], ru: ['Проверить заслонку'] } },
          rideNoiseComfort: { score: 5.5, badges: { en: ['Firm AMG Setup'], de: ['Straffes Fahrwerk'], ru: ['Жёсткое шасси'] } },
          interiorQualityFeatures: { score: 8.1, badges: { en: ['AMG Performance Trim'], de: ['AMG-Sport-Cockpit'], ru: ['Салон AMG'] } },
          visibilityManeuverability: { score: 6.3, badges: { en: ['11.4m · Thick Pillars'], de: ['11,4m · Breite Säulen'], ru: ['11,4м · Широкие стойки'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ + 4MATIC + BBK'], de: ['5★ + 4MATIC'], ru: ['5★ + 4MATIC'] } },
          passengerSpaceErgonomics: { score: 6.2, badges: { en: ['Cozy Rear Headroom'], de: ['Knappe Kopffreiheit'], ru: ['Тесно над головой'] } },
          interiorBootSpace: { score: 6.0, badges: { en: ['341L Boot'], de: ['341L Kofferraum'], ru: ['Багажник 341 л'] } },
          payloadTowing: { score: 3.8, badges: { en: ['0 kg Tow Rating'], de: ['0 kg Zuglast'], ru: ['0 кг прицеп'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['4.2s 0–100 km/h'], de: ['4,2s 0–100 km/h'], ru: ['4,2с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['475 Nm Twin-Scroll'], de: ['475 Nm Twin-Scroll'], ru: ['475 Н·м Twin-Scroll'] } },
          handlingAgility: { score: 8.8, badges: { en: ['All-Weather Grip'], de: ['Allwetter-Grip'], ru: ['Всепогодный зацеп'] } },
          brakingPerformance: { score: 9.4, badges: { en: ['350mm AMG · ~34m'], de: ['350mm AMG · ~34m'], ru: ['350мм AMG · ~34м'] } },
          efficiencyFuel: { score: 3.8, badges: { en: ['9.2–10.4 L/100km'], de: ['9,2–10,4 L/100km'], ru: ['9,2–10,4 л/100 км'] } },
          taxInsuranceNorm: { score: 4.5, badges: { en: ['Euro 6 · AMG Ins.'], de: ['Euro 6 · AMG-Tarif'], ru: ['Euro 6 · Тариф AMG'] } },
          maintenanceRepairCosts: {
            score: 6.3,
            badges: { en: ['AMG Consumables'], de: ['AMG-Verschleiß'], ru: ['Расходники AMG'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '50,000 km / 3 yrs', de: '50.000 km / 3 Jahre', ru: '50 000 км / 3 года' },
                  action: { en: 'AMG DCT-7 fluid & dual filters + 4MATIC rear diff oil', de: 'AMG DCT-7 Öl/Doppelfilter & 4MATIC-Öl', ru: 'Масло/2 фильтра DCT-7 и масло 4MATIC' },
                  cost: '€620–€880'
                },
                {
                  when: { en: '40,000 km / 3 yrs', de: '40.000 km / 3 Jahre', ru: '40 000 км / 3 года' },
                  action: { en: 'Spark plugs & DOT 4 brake fluid flush', de: 'Zündkerzen & Bremsflüssigkeit', ru: 'Свечи зажигания и тормозная жидкость' },
                  cost: '€320–€460'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' },
                  action: { en: 'Water pump & thermostat housing', de: 'Wasserpumpe & Thermostatgehäuse', ru: 'Водяная помпа и термостат' },
                  cost: '€680–€1,100',
                  risk: { en: 'Overheating high-boost turbo block', de: 'Überhitzung am hochbelasteten Block', ru: 'Перегрев высоконагруженного мотора' },
                  damage: '€3,500–€5,500'
                },
                {
                  when: { en: '100,000–170,000 km', de: '100.000–170.000 km', ru: '100–170 тыс. км' },
                  action: { en: 'Turbo wastegate / oil-line seals', de: 'Turbo-Wastegate / Ölleitungen', ru: 'Вестгейт турбины / маслоподача' },
                  cost: '€1,200–€2,600',
                  risk: { en: 'Boost loss or oil starvation', de: 'Druckverlust oder Ölmangel', ru: 'Потеря наддува или масляное голодание' },
                  damage: '€4,500+'
                }
              ]
            }
          },
          depreciationResale: { score: 9.3, badges: { en: ['Strong Collector Floor'], de: ['Starker Sammlerwert'], ru: ['Высокая ликвидность'] } }
        }
      },
      {
        id: 'a45-amg-m133-360',
        defaultGearboxId: 'amg-dct-7',
        gearboxes: [{ id: 'amg-dct-7', isDefault: true }],
        buyerFitGroup: 'm133-amg',
        dossierGroup: 'a45-chassis',
        fuelType: 'petrol',
        hp: 360,
        drivetrain: 'AWD',
        engineBadge: 'A 45 AMG • 360 HP',
        engineSubLabel: {
          en: '2.0L Turbo M133 (06/2013–08/2015) • DCT-7 • 450 Nm',
          de: '2.0L Turbo M133 (06/2013–08/2015) • DCT-7 • 450 Nm',
          ru: '2.0L Турбо M133 (06/2013–08/2015) • DCT-7 • 450 Н·м'
        },
        originalMsrp: { en: '€49,680 New', de: '49.680 € Neu', ru: '€49 680 новый' },
        estUsedPrice: '€25,900',
        perkLabel: { en: 'Original Vor-MoPf • Lower Entry Price', de: 'Ur-A-45 · Günstigerer Einstieg', ru: 'Дорестайлинг · Доступнее вход' },
        remarkablePositives: {
          en: [
            'Substantially cheaper entry than facelift 381 HP models',
            'Still blisters 0–100 km/h in 4.6 s with 4MATIC launch grip',
            'Hand-built Affalterbach M133 with closed-deck block',
            'Distinctive raw burble with AMG Performance exhaust',
            'Strong future classic appeal as the original A 45 AMG'
          ],
          de: [
            'Spürbar günstiger als das 381-PS-Facelift-Modell',
            'Sprintet in starken 4,6 s auf 100 km/h mit 4MATIC-Grip',
            'Handgebauter Affalterbach-M133 mit Closed-Deck-Block',
            'Sehr rauer Klang mit optionaler Performance-Abgasanlage',
            'Attraktiver Youngtimer als allererster A 45 AMG'
          ],
          ru: [
            'Заметно дешевле рестайлинговой версии на 381 л.с.',
            'Разгон 4,6 с до 100 км/ч с цепким стартом 4MATIC',
            'Ручной мотор M133 из Аффальтербаха (closed-deck)',
            'Яркий звук с опциональным выхлопом AMG Performance',
            'Интересен как первый в истории A 45 AMG'
          ]
        },
        notableNegatives: {
          en: [
            'Harsher non-adaptive ride than facelift Ride Control cars',
            'Early 2013–2014 turbocharger bearings require inspection',
            'No mechanical front differential lock or shorter FL ratios',
            'High 98 RON fuel, AMG brake & 19" tyre upkeep',
            'Older NTG 4.5 screen lacks Apple CarPlay / Android Auto'
          ],
          de: [
            'Spürbar härteres Fahrwerk ohne adaptives Ride Control',
            'Frühe Turbolader-Lager (2013–2014) aufmerksam prüfen',
            'Ohne mechanische Vorderachs-Sperre und kürzere Übersetzung',
            'Hohe Kosten für Super Plus, AMG-Bremsen & 19"-Reifen',
            'Älteres NTG 4.5 ohne Apple CarPlay / Android Auto'
          ],
          ru: [
            'Более жёсткая подвеска без адаптивного Ride Control',
            'Ранние турбины (2013–2014) требуют внимательного осмотра',
            'Нет механической блокировки спереди и коротких передач FL',
            'Дорогие АИ-98, тормоза AMG и шины 19"',
            'Устаревшая NTG 4.5 без Apple CarPlay / Android Auto'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Hand-Built Turbo (M133)', de: '2.0L Reihenvierzylinder Turbo (M133)', ru: '2.0L R4 Турбо AMG (M133)' },
          forcedInduction: '@twinTurbo',
          injection: '@direct',
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '0 kg',
          sprint0100: '4.6 s',
          topSpeed: '250 km/h',
          peakTorque: '450 Nm @ 2,250 rpm',
          passingPunch: { en: 'Ferocious 450 Nm Turbo Surge', de: 'Heftiger 450 Nm Turbo-Schub', ru: 'Яростный подхват 450 Н·м' },
          realWorldFuel: '9.0–10.2 L/100km',
          tankRange: '56 L (~580 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.1,
            badges: { en: ['Early M133 (360 HP)', 'Check Early Turbo'], de: ['Früher M133 (360 PS)', 'Turbo prüfen'], ru: ['Ранний M133 (360)', 'Проверить турбину'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M133 DE20 AL (Pre-FL) · 1,991 cc' },
                  { k: 'output', v: { en: '265 kW (360 HP)', de: '265 kW (360 PS)', ru: '265 кВт (360 л.с.)' } }
                ],
                note: {
                  en: 'The original 2013 hyper-hatch engine — check whether early turbocharger updates and DCT-7 fluid services are documented.',
                  de: 'Der Ur-A-45 von 2013 — auf überarbeiteten Turbolader und regelmäßige DCT-7-Ölwechsel achten.',
                  ru: 'Первый A 45 2013 года — важно проверить состояние турбины и регулярность сервиса DCT-7.'
                }
              },
              forcedInduction: '@turboHotHatch',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Original 360 HP Hyper-Hatch — Verify Early Turbo & DCT-7 Service History',
                strengths: [
                  'Closed-deck aluminum M133 block holds up well when properly warmed up and kept on 10k oil intervals.',
                  'Significant used-price discount versus facelift 381 HP examples.'
                ],
                watchouts: [
                  'Early 2013–2014 twin-scroll turbochargers experienced bearing failures more often than revised facelift units.',
                  'Harsh non-adaptive dampers wear top mounts and bushes faster on broken roads.'
                ],
                beforeYouBuy: [
                  'Verify documented turbocharger replacement/inspection and annual 5W-40 oil records.',
                  'Check DCT-7 fluid/dual-filter service receipts and test smooth crawl.',
                  'Listen closely on cold start and check exhaust tips for heavy oily soot.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10k km oil (5W-40) & 98 RON fuel', cost: '€340–€480', ifIgnored: 'Thermal oil breakdown', damageCost: '€2,500+' },
                  { tier: 'yellow', km: '45,000–60,000 km / 3–4 yrs', action: 'DCT-7 fluid/dual filters & 4MATIC diff oil', cost: '€620–€880', ifIgnored: 'Clutch slip or coupling failure', damageCost: '€3,500–€5,500' },
                  { tier: 'orange', km: '60,000–100,000 km / 4–7 yrs', action: 'Spark plugs, coils & 350 mm AMG front brakes', cost: '€1,100–€1,750', ifIgnored: 'Boost misfires or brake fade', damageCost: '€2,400+' },
                  { tier: 'orange', km: '100,000–140,000 km / 7–10 yrs', action: 'Early turbo inspection + water pump/thermostat', cost: '€1,600–€2,900', ifIgnored: 'Turbo shaft failure', damageCost: '€4,500–€6,500' },
                  { tier: 'orange', km: '140,000–190,000 km / 10–13 yrs', action: 'Suspension top mounts, bushes & dampers', cost: '€1,200–€2,100', ifIgnored: 'Knocks & uneven tyre wear', damageCost: '€2,400+' },
                  { tier: 'red', km: '190,000–250,000+ km / 13–16 yrs', action: 'Timing chain, injectors & DCT clutch pack', cost: '€2,800–€4,600', ifIgnored: 'Major powertrain overhaul', damageCost: '€8,000+' }
                ]
              },
              de: {
                headline: 'Originaler 360-PS-Hyper-Hatch — frühen Turbo & DCT-7 prüfen',
                strengths: [
                  'Closed-Deck-M133 ist bei warmem Fahren und 10-Tkm-Ölwechseln mechanisch sehr kräftig.',
                  'Spürbar günstigerer Einstieg als beim 381-PS-Facelift.'
                ],
                watchouts: [
                  'Frühe Turbolader (2013–2014) zeigten häufiger Lagerschäden als überarbeitete Facelift-Lader.',
                  'Harte Seriendämpfer belasten Domlager und Buchsen stärker.'
                ],
                beforeYouBuy: [
                  'Nachweise zu Turbolader-Check/-Tausch und 10-Tkm-Ölwechseln (5W-40) prüfen.',
                  'DCT-7-Ölservice (inkl. Doppelfilter) und weiches Anrollen testen.',
                  'Kaltstartgeräusche und ölige Endrohre kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10-Tkm-Ölwechsel (5W-40) & Super Plus', cost: '340–480 €', ifIgnored: 'Ölalterung unter Hitze', damageCost: '2.500 €+' },
                  { tier: 'yellow', km: '45.000–60.000 km / 3–4 J.', action: 'DCT-7 Öl/Doppelfilter & 4MATIC-Öl', cost: '620–880 €', ifIgnored: 'Kupplungs-/Allrad-Schaden', damageCost: '3.500–5.500 €' },
                  { tier: 'orange', km: '60.000–100.000 km / 4–7 J.', action: 'Kerzen, Spulen & 350-mm-AMG-Bremse', cost: '1.100–1.750 €', ifIgnored: 'Aussetzer oder Fading', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '100.000–140.000 km / 7–10 J.', action: 'Turbo-Prüfung + Wasserpumpe/Thermostat', cost: '1.600–2.900 €', ifIgnored: 'Turboladerschaden', damageCost: '4.500–6.500 €' },
                  { tier: 'orange', km: '140.000–190.000 km / 10–13 J.', action: 'Domlager, Buchsen & Dämpfer', cost: '1.200–2.100 €', ifIgnored: 'Poltern & Reifenverschleiß', damageCost: '2.400 €+' },
                  { tier: 'red', km: '190.000–250.000+ km / 13–16 J.', action: 'Kette, Injektoren & DCT-Kupplungspaket', cost: '2.800–4.600 €', ifIgnored: 'Große Überholung', damageCost: '8.000 €+' }
                ]
              },
              ru: {
                headline: 'Первый A 45 (360 л.с.) — проверьте раннюю турбину и DCT-7',
                strengths: [
                  'Блок closed-deck M133 вынослив при прогреве и масле раз в 10 тыс. км.',
                  'Заметно выгоднее при покупке, чем рестайлинг 381 л.с.'
                ],
                watchouts: [
                  'Ранние турбины 2013–2014 гг. чаще страдали износом подшипников.',
                  'Жёсткая подвеска быстрее изнашивает опоры и сайлентблоки.'
                ],
                beforeYouBuy: [
                  'Проверьте историю замены/ревизии турбины и масла 5W-40 каждые 10 тыс. км.',
                  'Убедитесь в замене масла и обоих фильтров DCT-7.',
                  'Оцените холодный пуск и отсутствие жирного нагара на трубах.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло 5W-40 раз в 10к и АИ-98', cost: '€340–480', ifIgnored: 'Перегрев масла', damageCost: '€2 500+' },
                  { tier: 'yellow', km: '45–60 тыс. км / 3–4 г.', action: 'Масло/фильтры DCT-7 и 4MATIC', cost: '€620–880', ifIgnored: 'Износ сцеплений / муфты', damageCost: '€3 500–5 500' },
                  { tier: 'orange', km: '60–100 тыс. км / 4–7 лет', action: 'Свечи, катушки и тормоза AMG 350 мм', cost: '€1 100–1 750', ifIgnored: 'Пропуски или перегрев', damageCost: '€2 400+' },
                  { tier: 'orange', km: '100–140 тыс. км / 7–10 лет', action: 'Ревизия турбины + помпа/термостат', cost: '€1 600–2 900', ifIgnored: 'Заклинивание турбины', damageCost: '€4 500–6 500' },
                  { tier: 'orange', km: '140–190 тыс. км / 10–13 лет', action: 'Опоры стоек, сайлентблоки, амортизаторы', cost: '€1 200–2 100', ifIgnored: 'Стуки и износ шин', damageCost: '€2 400+' },
                  { tier: 'red', km: '190–250+ тыс. км / 13–16 лет', action: 'Цепь, форсунки и сцепления DCT', cost: '€2 800–4 600', ifIgnored: 'Капитальный ремонт', damageCost: '€8 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['Wet DCT-7 + 4MATIC'], de: ['DCT-7 + 4MATIC'], ru: ['DCT-7 + 4MATIC'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized W176'], de: ['Verzinkter Aufbau'], ru: ['Оцинкованный кузов'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['Older NTG 4.5'], de: ['Älteres NTG 4.5'], ru: ['Старая NTG 4.5'] } },
          rideNoiseComfort: { score: 5.0, badges: { en: ['Very Firm Pre-FL'], de: ['Sehr straffes Fahrwerk'], ru: ['Очень жёсткий'] } },
          interiorQualityFeatures: { score: 7.7, badges: { en: ['AMG Sport Trim'], de: ['AMG-Sport-Cockpit'], ru: ['Салон AMG'] } },
          visibilityManeuverability: { score: 6.3, badges: { en: ['11.4m · Thick Pillars'], de: ['11,4m · Breite Säulen'], ru: ['11,4м · Широкие стойки'] } },
          safetyProtection: { score: 8.0, badges: { en: ['5★ + 4MATIC + BBK'], de: ['5★ + 4MATIC'], ru: ['5★ + 4MATIC'] } },
          passengerSpaceErgonomics: { score: 6.2, badges: { en: ['Cozy Rear Headroom'], de: ['Knappe Kopffreiheit'], ru: ['Тесно над головой'] } },
          interiorBootSpace: { score: 6.0, badges: { en: ['341L Boot'], de: ['341L Kofferraum'], ru: ['Багажник 341 л'] } },
          payloadTowing: { score: 3.8, badges: { en: ['0 kg Tow Rating'], de: ['0 kg Zuglast'], ru: ['0 кг прицеп'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['4.6s 0–100 km/h'], de: ['4,6s 0–100 km/h'], ru: ['4,6с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 9.7, badges: { en: ['450 Nm Twin-Scroll'], de: ['450 Nm Twin-Scroll'], ru: ['450 Н·м Twin-Scroll'] } },
          handlingAgility: { score: 8.5, badges: { en: ['All-Weather Grip'], de: ['Allwetter-Grip'], ru: ['Всепогодный зацеп'] } },
          brakingPerformance: { score: 9.4, badges: { en: ['350mm AMG · ~34.2m'], de: ['350mm AMG · ~34,2m'], ru: ['350мм AMG · ~34,2м'] } },
          efficiencyFuel: { score: 4.0, badges: { en: ['9.0–10.2 L/100km'], de: ['9,0–10,2 L/100km'], ru: ['9,0–10,2 л/100 км'] } },
          taxInsuranceNorm: { score: 4.5, badges: { en: ['Euro 6 · AMG Ins.'], de: ['Euro 6 · AMG-Tarif'], ru: ['Euro 6 · Тариф AMG'] } },
          maintenanceRepairCosts: {
            score: 6.1,
            badges: { en: ['AMG + Early Turbo'], de: ['AMG + Turbo-Check'], ru: ['AMG + турбина'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '50,000 km / 3 yrs', de: '50.000 km / 3 Jahre', ru: '50 000 км / 3 года' },
                  action: { en: 'AMG DCT-7 fluid & dual filters + 4MATIC rear diff oil', de: 'AMG DCT-7 Öl/Doppelfilter & 4MATIC-Öl', ru: 'Масло/2 фильтра DCT-7 и масло 4MATIC' },
                  cost: '€620–€880'
                },
                {
                  when: { en: '40,000 km / 3 yrs', de: '40.000 km / 3 Jahre', ru: '40 000 км / 3 года' },
                  action: { en: 'Spark plugs & DOT 4 brake fluid flush', de: 'Zündkerzen & Bremsflüssigkeit', ru: 'Свечи зажигания и тормозная жидкость' },
                  cost: '€320–€460'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' },
                  action: { en: 'Early twin-scroll turbocharger bearing check/rebuild', de: 'Frühen Twin-Scroll-Turbo prüfen / überholen', ru: 'Проверка/ремонт ранней турбины twin-scroll' },
                  cost: '€1,600–€2,900',
                  risk: { en: 'Shaft play or catastrophic compressor failure', de: 'Wellenspiel oder Lader-Totalausfall', ru: 'Люфт вала или разрушение крыльчатки' },
                  damage: '€4,500–€6,500'
                },
                {
                  when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' },
                  action: { en: 'Water pump & thermostat housing', de: 'Wasserpumpe & Thermostatgehäuse', ru: 'Водяная помпа и термостат' },
                  cost: '€680–€1,100',
                  risk: { en: 'Overheating high-boost turbo block', de: 'Überhitzung am hochbelasteten Block', ru: 'Перегрев высоконагруженного мотора' },
                  damage: '€3,500–€5,500'
                }
              ]
            }
          },
          depreciationResale: { score: 9.1, badges: { en: ['Original A 45 Value'], de: ['Ur-A-45-Wert'], ru: ['Ценность первого A 45'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Mountaingrau Metallic', code: '787', hex: '#5a6168', glow: 'rgba(90, 97, 104, 0.24)', isDefault: true },
    { name: 'Kosmosschwarz Metallic', code: '191', hex: '#121418', glow: 'rgba(60, 68, 82, 0.22)' },
    { name: 'Polarweiß', code: '149', hex: '#f2f3f0', glow: 'rgba(242, 243, 240, 0.16)' },
    { name: 'Polarsilber Metallic', code: '761', hex: '#b8bfc7', glow: 'rgba(184, 191, 199, 0.18)' },
    { name: 'Jupiterrot', code: '589', hex: '#b31f24', glow: 'rgba(179, 31, 36, 0.22)' },
    { name: 'Südseeblau Metallic', code: '162', hex: '#1e6e9c', glow: 'rgba(30, 110, 156, 0.22)' },
    { name: 'Elbaitgrün Metallic', code: '175', hex: '#7ba62a', glow: 'rgba(123, 166, 42, 0.22)' },
    { name: 'Designo Mountaingrau Magno', code: '662', hex: '#4c5258', glow: 'rgba(76, 82, 88, 0.24)' }
  ],
  engineDates: {
    'a45-amg-m133-381': '09/2015–05/2018',
    'a45-amg-m133-360': '06/2013–08/2015'
  },
  inDepth: {
    defaultEngineId: 'a45-amg-m133-381',
    defaultGroupKey: 'm133-amg',
    verdict: {
      en: 'When it arrived in 2013, the Mercedes-AMG A 45 (W176) rewrote the hot-hatch rulebook with a **hand-built 2.0L turbo** pumping out 360 HP — and **381 HP / 475 Nm** after the 2015 facelift. Paired with 4MATIC and Race Start, its **4.2 s 0–100 km/h sprint** still embarrasses much pricier sports cars in wet or dry weather.\n\nBuyers should treat it like a miniature supercar: **10,000 km oil changes**, **50,000 km DCT-7 & 4MATIC fluid services**, and stock ECU history matter far more than mileage alone. Pay the extra for a **clean facelift (2015–2018)** with AMG Ride Control and Dynamic Plus if you plan to drive it year-round.',
      de: 'Mit dem Mercedes-AMG A 45 (W176) schrieb Affalterbach 2013 die Hot-Hatch-Regeln neu: ein **handgebauter 2,0-Liter-Turbo** mit 360 PS — ab dem Facelift 2015 sogar **381 PS / 475 Nm**. Dank 4MATIC und Race Start erledigt er **0–100 km/h in 4,2 s** bei jedem Wetter.\n\nBeim Kauf zählt die Historie mehr als der Tachostand: **Ölwechsel alle 10.000 km**, **DCT-7- & 4MATIC-Ölservice alle 50.000 km** und ein unverbastelter Serienzustand sind Pflicht. Der Aufpreis für ein **gepflegtes Facelift (2015–2018)** mit Ride Control und Dynamic-Plus-Sperre lohnt sich dauerhaft.',
      ru: 'В 2013 году Mercedes-AMG A 45 (W176) переписал правила класса хот-хэтчей: **турбомотор 2.0 л ручной сборки** на 360 л.с. — а после рестайлинга 2015 года целых **381 л.с. / 475 Н·м**. С 4MATIC и Race Start он выстреливает **до 100 км/ч за 4,2 с** в любую погоду.\n\nПокупать его нужно как компактный суперкар: важнее всего **масло каждые 10 000 км**, **обслуживание DCT-7 и 4MATIC раз в 50 000 км** и стоковый софт. Доплата за **ухоженный рестайлинг (2015–2018)** с подвеской Ride Control и блокировкой полностью оправдана.'
    },
    engineCosts: {
      'a45-amg-m133-381': { group: 'm133-amg', avgFuelL100: 9.8, fuelPrice: 1.88, tax: 198, ins: 1390, service: 720 },
      'a45-amg-m133-360': { group: 'm133-amg', avgFuelL100: 9.6, fuelPrice: 1.88, tax: 194, ins: 1340, service: 700 }
    },
    groups: {
      'm133-amg': {
        stats: {
          en: [
            { source: 'AMG Community', value: 'Stout Closed-Deck', note: 'Facelift M133 holds up strongly when serviced every 10,000 km.' },
            { source: 'TÜV Report', value: 'Check Brakes/Tyres', note: 'Main wear items reflect serious 381 HP performance capability.' },
            { source: 'Used Market', value: 'Firm Collector Floor', note: 'Clean unmodified facelift examples command steady premiums.' }
          ],
          de: [
            { source: 'AMG-Community', value: 'Stabiler Block', note: 'Facelift-M133 ist bei 10-Tkm-Ölwechsel sehr standfest.' },
            { source: 'TÜV-Report', value: 'Bremsen/Reifen prüfen', note: 'Hoher Verschleiß spiegelt das 381-PS-Leistungsniveau wider.' },
            { source: 'Gebrauchtmarkt', value: 'Starker Restwert', note: 'Originale Facelift-Modelle halten ihr Preisniveau souverän.' }
          ],
          ru: [
            { source: 'Сообщество AMG', value: 'Крепкий блок', note: 'Рестайлинг M133 надёжен при замене масла раз в 10 000 км.' },
            { source: 'Отчёт TÜV', value: 'Тормоза и шины', note: 'Повышенный износ соответствует динамике 381 л.с.' },
            { source: 'Вторичный рынок', value: 'Твёрдая цена', note: 'Чистые стоковые рестайлинги уверенно держат стоимость.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify unmodified stock ECU software — avoid unknown Stage 2/3 remaps.',
            'Inspect documented 50,000 km DCT-7 dual-filter and 4MATIC rear diff oil changes.',
            'Check 350 mm perforated rotors, turbo oil-feed lines, and exhaust flap operation.'
          ],
          de: [
            'Serien-Software prüfen — unklare Stage-2/3-Umbauten meiden.',
            'Nachweise über 50-Tkm-DCT-7-Öl/Doppelfilter und 4MATIC-Öl prüfen.',
            'Gelochte 350-mm-Scheiben, Turbo-Ölleitungen und Abgasklappe kontrollieren.'
          ],
          ru: [
            'Проверьте заводскую прошивку — избегайте сомнительных Stage 2/3.',
            'Сверьте чеки на замену масла/2 фильтров DCT-7 и масла 4MATIC.',
            'Осмотрите диски 350 мм, маслоподачу турбины и работу заслонки выхлопа.'
          ]
        },
        savingsNote: {
          en: 'A stock facelift with fresh DCT/4MATIC fluids and non-track brake pads avoids €4k+ surprise catch-up bills.',
          de: 'Ein gepflegtes Facelift mit frischen DCT-/4MATIC-Ölen spart schnell 4.000 €+ an Folgereparaturen.',
          ru: 'Ухоженный стоковый рестайлинг со свежими маслами DCT/4MATIC сбережёт €4 000+.'
        },
        market: {
          supplyDemand: {
            en: 'Limited clean stock supply — enthusiast buyers snap up unmodified facelift cars quickly.',
            de: 'Knappes Angebot an unverbastelten Autos — originale Facelift-Modelle sind schnell vergriffen.',
            ru: 'Небольшой выбор стоковых машин — живые рестайлинги быстро раскупают.'
          },
          sweetSpot: {
            en: '2016–2018 facelift A 45 with AMG Dynamic Plus & full Mercedes history (€29,500–€34,500).',
            de: 'Facelift 2016–2018 mit Dynamic Plus & Scheckheft (29.500–34.500 €).',
            ru: 'Рестайлинг 2016–2018 с Dynamic Plus и полной историей (€29 500–34 500).'
          },
          outlook3to5yr: {
            en: 'Very firm collector floor (~€24,500–€30,000 in 3–5 yrs) as the original AMG hyper-hatch.',
            de: 'Sehr stabiler Liebhaber-Restwert (ca. 24.500–30.000 € in 3–5 J.) als erster A 45.',
            ru: 'Очень крепкий коллекционный пол (€24 500–30 000 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Check front bumper and splitter for track debris or kerb damage.',
            'Inspect rear diff/transfer case seals for any fresh oil weeping.'
          ],
          de: [
            'Frontsplitter und Stoßfänger auf Bordstein- oder Steinschlag-Schäden prüfen.',
            'Winkelgetriebe und Hinterachs-Dichtungen auf frischen Ölverlust prüfen.'
          ],
          ru: [
            'Осмотрите передний сплиттер на следы бордюров и гравия.',
            'Проверьте сальники раздатки и заднего редуктора на подтёки.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim & AMG Packages', de: 'EU / DE AMG-Pakete & Sondermodelle', ru: 'Пакеты AMG и спецсерии' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: 'Mid-Cycle Facelift Upgrades (2015–2018)', de: 'Facelift-Upgrades (MoPf 2015–2018)', ru: 'Обновления рестайлинга (2015–2018)' },
      faceliftKicker: { en: 'MoPf 09/2015', de: 'MoPf 09/2015', ru: 'Рестайлинг 09/2015' },
      trims: [
        {
          id: 'a45-basis',
          tierClass: 'tier-2',
          tier: { en: 'Standard', de: 'Serie', ru: 'Базовая' },
          name: { en: 'A 45 Basis', de: 'A 45 Basis', ru: 'A 45 Basis' },
          delta: { en: '-€1,800 – €2,800', de: '-1.800 – 2.800 €', ru: '-€1 800 – €2 800' },
          isSweetSpot: false,
          summary: { en: '18" AMG wheels, sport seats, fixed suspension, subtle chrome accents.', de: '18"-AMG-Felgen, Sportsitze, festes Sportfahrwerk, dezenter Chrom-Look.', ru: 'Диски 18" AMG, спорт-сиденья, обычная подвеска, хром.' },
          highlights: { en: ['M133 + 4MATIC', '350 mm Brakes'], de: ['M133 + 4MATIC', '350-mm-Bremse'], ru: ['M133 + 4MATIC', 'Тормоза 350 мм'] }
        },
        {
          id: 'amg-night',
          tierClass: 'tier-4',
          tier: { en: 'Style', de: 'Optik', ru: 'Стиль' },
          name: { en: 'AMG Night-Paket', de: 'AMG Night-Paket', ru: 'AMG Night Package' },
          delta: { en: '-€600 – €1,200', de: '-600 – 1.200 €', ru: '-€600 – €1 200' },
          isSweetSpot: false,
          summary: { en: 'Gloss-black mirrors, window trim, diffuser & dark exhaust finishers.', de: 'Schwarz glänzende Spiegel, Zierleisten, Diffusor & dunkle Endrohre.', ru: 'Чёрные глянцевые зеркала, рамки, диффузор и насадки выхлопа.' },
          highlights: { en: ['Black Exterior Trim', 'Privacy Glass'], de: ['Schwarzes Styling', 'Dunkle Scheiben'], ru: ['Чёрный декор', 'Тонировка'] }
        },
        {
          id: 'amg-dynamic-plus',
          tierClass: 'tier-6',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'AMG Dynamic Plus', de: 'AMG Dynamic Plus', ru: 'AMG Dynamic Plus' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Must-have facelift package: mechanical front LSD, adaptive Ride Control & Race mode.', de: 'Pflicht-Paket ab Facelift: mechanische Vorderachs-Sperre, Ride Control & Race-Modus.', ru: 'Лучший пакет рестайлинга: передняя блокировка, Ride Control и режим Race.' },
          highlights: { en: ['Mech. Front LSD', 'Ride Control Dampers', 'Race Mode'], de: ['Vorderachs-Sperre', 'Ride Control', 'Race-Modus'], ru: ['Блокировка спереди', 'Ride Control', 'Режим Race'] }
        },
        {
          id: 'amg-aero',
          tierClass: 'tier-8',
          tier: { en: 'Aero', de: 'Aero', ru: 'Аэро' },
          name: { en: 'AMG Aerodynamik-Paket', de: 'AMG Aerodynamik-Paket', ru: 'AMG Aero Package' },
          delta: { en: '+€1,200 – €2,200', de: '+1.200 – 2.200 €', ru: '+€1 200 – €2 200' },
          isSweetSpot: false,
          summary: { en: 'Large gloss-black rear roof wing, front bumper flics & larger splitter.', de: 'Großer Heckflügel, Front-Flics & erweiterter Frontsplitter in Schwarz.', ru: 'Большой задний спойлер, канарды и увеличенный сплиттер.' },
          highlights: { en: ['Large Rear Wing', 'Front Flics'], de: ['Großer Flügel', 'Front-Flics'], ru: ['Большое крыло', 'Канарды спереди'] }
        },
        {
          id: 'edition-1',
          tierClass: 'tier-10',
          tier: { en: 'Collector', de: 'Sammler', ru: 'Коллекция' },
          name: { en: 'Edition 1 / Yellow Night', de: 'Edition 1 / Yellow Night', ru: 'Edition 1 / Yellow Night' },
          delta: { en: '+€2,800 – €4,800', de: '+2.800 – 4.800 €', ru: '+€2 800 – €4 800' },
          isSweetSpot: false,
          summary: { en: 'Limited launch & finale editions with Recaro buckets, Aero kit & bespoke decals.', de: 'Limitierte Sondermodelle mit Schalensitzen, Aero-Paket & exklusiven Folierungen.', ru: 'Лимитированные серии с ковшами Recaro, Aero и спецдекором.' },
          highlights: { en: ['Recaro Buckets', 'Limited Spec'], de: ['Performance-Sitze', 'Limitierte Serie'], ru: ['Ковши Recaro', 'Лимитированная серия'] }
        }
      ],
      matrix: [
        { feature: { en: '19" AMG Multi-Spoke Wheels', de: '19"-AMG-Vielspeichenfelgen', ru: 'Диски 19" AMG' }, vals: ['opt', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'AMG Performance Exhaust', de: 'AMG-Performance-Auspuff', ru: 'Выхлоп AMG Performance' }, vals: ['opt', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Mech. Front Diff Lock (FL)', de: 'Mech. Vorderachs-Sperre (FL)', ru: 'Передняя блокировка (FL)' }, vals: ['no', 'no', 'std', 'opt', 'std'] },
        { feature: { en: 'Adaptive Ride Control (FL)', de: 'Adaptives Ride Control (FL)', ru: 'Адаптивный Ride Control (FL)' }, vals: ['no', 'opt', 'std', 'opt', 'std'] },
        { feature: { en: 'Large Rear Aero Wing', de: 'Großer Heckflügel', ru: 'Большой задний спойлер' }, vals: ['no', 'no', 'no', 'std', 'std'] },
        { feature: { en: 'Recaro Performance Buckets', de: 'AMG-Performance-Sitze', ru: 'Ковши AMG Performance' }, vals: ['opt', 'opt', 'opt', 'opt', 'std'] },
        { feature: { en: 'Apple CarPlay / 8" Screen (FL)', de: 'CarPlay / 8"-Display (FL)', ru: 'CarPlay / экран 8" (FL)' }, vals: ['opt', 'opt', 'opt', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: ['Optional AMG Performance seats and Alcantara-trimmed flat-bottom steering wheel dramatically elevate cockpit feel over regular W176 models.'],
        de: ['Optionale AMG-Performance-Sitze und Alcantara-Sportlenkrad werten den Innenraum spürbar gegenüber dem Standard-W176 auf.'],
        ru: ['Опциональные ковши AMG и руль с алькантарой заметно выделяют салон среди обычных W176.']
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Deep turbocharged exhaust bark with pops and bangs on full-throttle DCT upshifts in Sport+/Race.',
          de: 'Satter Turbo-Klang mit charakteristischem Ploppen beim Hochschalten in Sport+/Race.',
          ru: 'Сочный басовитый выхлоп с прострелами при переключениях в Sport+/Race.'
        }
      },
      faceliftUpgrades: {
        en: ['September 2015 MoPf boosted output from 360 to 381 HP, added shorter 3rd–7th DCT ratios, Race mode, optional Ride Control, and mechanical front differential lock.'],
        de: ['Die MoPf 09/2015 hob die Leistung von 360 auf 381 PS, kürzte die Gänge 3–7 und brachte Race-Modus, optionales Ride Control sowie die mechanische Vorderachs-Sperre.'],
        ru: ['Рестайлинг 09/2015 поднял мощность с 360 до 381 л.с., укоротил передачи 3–7, добавил режим Race, Ride Control и переднюю блокировку.']
      }
    }
  }
});
