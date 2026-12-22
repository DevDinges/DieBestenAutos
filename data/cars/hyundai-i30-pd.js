// AutoDuel Vehicle Definition — 2017-2024 Hyundai i30 (PD) 5-Door Hatchback (Non-N)
// Core non-N lineup: 1.4 T-GDI 140, 1.5 DPI 110, 1.0 T-GDI 120, 1.5 T-GDI 48V 160, 1.6 CRDi 115, 1.6 CRDi 48V 136
registerAutoDuelVehicle({
  roster: {
    id: 'hyundai-i30-pd',
    number: '32',
    carType: 'hatchback',
    gridOrder: 32,
    gridLabel: 'Hyundai i30 (PD)',
    yearMake: '2017-2024 HYUNDAI',
    shortTitle: 'i30 (PD)',
    fullName: '2017-2024 Hyundai i30 (PD)',
    rarityClass: 'rarity-dependable',
    rarityLabel: {
      en: 'ALL-ROUNDER',
      de: 'ALLROUNDER',
      ru: 'УНИВЕРСАЛЬНЫЙ ХЭТЧ'
    },
    drivetrain: 'FWD',
    image: 'assets/hyundai-i30-pd.webp',
    defaultEngineId: '1.4-tgdi-140',
    productionSite: {
      country: 'CZ',
      en: 'Czechia (Nošovice)',
      de: 'Tschechien (Nošovice)',
      ru: 'Чехия (Ношовице)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: {
        en: 'Balanced European Multi-Link Setup',
        de: 'Ausgewogenes Mehrlenker-Fahrwerk',
        ru: 'Сбалансированная многорычажка'
      },
      highwayNoise: {
        en: '~69 dB · Calm Motorway Cabin',
        de: '~69 dB · Ruhiger Innenraum',
        ru: '~69 дБ · Тихий салон'
      },
      cabinMaterials: {
        en: 'Soft-Touch Dash · Sturdy Switchgear',
        de: 'Soft-Touch-Cockpit · Robuste Schalter',
        ru: 'Мягкий верх панели · Крепкие кнопки'
      },
      controls: '@physButtons',
      turningCircle: '10.6 m',
      visibility: {
        en: 'Clear Front · Thick Rear Pillars',
        de: 'Gute Frontsicht · Breite C-Säule',
        ru: 'Хороший обзор вперёд · Широкие стойки'
      },
      euroNcap: '★★★★★ (2017)',
      safetyTech: {
        en: '✓ ESP · ✓ 7 Airbags · ✓ AEB & LKA',
        de: '✓ ESP · ✓ 7 Airbags · ✓ Notbrems & Spurhalte',
        ru: '✓ ESP · ✓ 7 подушек · ✓ AEB и полоса'
      },
      rearRoom: {
        en: 'Good Adult Legroom · Average Headroom',
        de: 'Gute Beinfreiheit · Faire Kopffreiheit',
        ru: 'Хорошо в ногах · Обычная высота'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Wide Rear Doors',
        de: '✓ 2× ISOFIX · Weiter Einstieg',
        ru: '✓ 2× ISOFIX · Широкие двери'
      },
      bootVolume: '395 L / 1,301 L',
      seatUtility: {
        en: '60/40 Split-Fold · Ski Pass-Through',
        de: '60/40 umklappbar · Durchladeklappe',
        ru: 'Спинка 60/40 · Лючок для лыж'
      },
      payloadRoof: '490 kg · 80 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: {
        en: 'Composed & Neutral · Light Steering',
        de: 'Sicher & Neutral · Leichte Lenkung',
        ru: 'Нейтральное и стабильное · Лёгкий руль'
      },
      tractionDiff: {
        en: 'FWD · Electronic Traction',
        de: 'FWD · Traktionskontrolle',
        ru: 'FWD · Электронная антипробуксовка'
      },
      braking1000: '~35.5 m',
      brakeSetup: '@discs4',
      valueRetention: '@retHigh',
      resaleDemand: '@demFast'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            {
              k: 'architecture',
              v: {
                en: 'Hyundai/Kia M6CF3-1 6-Speed Manual',
                de: 'Hyundai/Kia M6CF3-1 6-Gang-Schaltgetriebe',
                ru: 'Hyundai/Kia M6CF3-1 6-ст. МКПП'
              }
            },
            {
              k: 'gearsStages',
              v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' }
            },
            {
              k: 'fluidService',
              v: {
                en: '75W-85 API GL-4 (~100,000–120,000 km)',
                de: '75W-85 API GL-4 (~100.000–120.000 km)',
                ru: '75W-85 API GL-4 (~100–120 тыс. км)'
              }
            }
          ],
          note: {
            en: 'Crisp, light-action Hyundai/Kia 6-speed manual engineered in Europe with low long-term upkeep costs.',
            de: 'Präzises, leichtgängiges 6-Gang-Schaltgetriebe mit geringen Unterhaltskosten.',
            ru: 'Чёткая и лёгкая 6-ст. механика Hyundai/Kia с недорогим обслуживанием.'
          }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspMultiLink' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            {
              k: 'damperSetup',
              v: {
                en: 'McPherson Front / Multi-Link Rear',
                de: 'McPherson vorn / Mehrlenker hinten',
                ru: 'McPherson спереди / многорычажка сзади'
              }
            },
            {
              k: 'seatSupport',
              v: {
                en: 'Supportive European Seats · Heated Opt.',
                de: 'Gute Langstreckensitze · Heizung optional',
                ru: 'Удобные сиденья · Подогрев опционально'
              }
            }
          ],
          note: {
            en: 'Every PD hatchback uses independent multi-link rear suspension — noticeably calmer over rough roads than torsion-beam rivals.',
            de: 'Jeder i30 PD nutzt eine Mehrlenker-Hinterachse und federt damit spürbar ruhiger als Verbundlenker-Gegner.',
            ru: 'Каждый i30 PD оснащён независимой многорычажной подвеской сзади для лучшего комфорта на неровностях.'
          }
        },
        highwayNoise: {
          specs: [
            { k: 'cabinNoise130', v: { en: '~69 dB(A) at 130 km/h', de: '~69 dB(A) bei 130 km/h', ru: '~69 дБ(А) при 130 км/ч' } },
            { k: 'acousticGlass', v: { en: 'Good Wind Sealing · Mild Tyre Roar', de: 'Gute Winddämmung · Leichtes Abrollen', ru: 'Хорошая защита от ветра · Слышны шины' } }
          ],
          note: {
            en: 'Relaxed motorway sound insulation for the compact class; low-profile 17–18" tyres add slight coarse-asphalt hum.',
            de: 'Angenehm ruhiges Geräuschniveau in der Kompaktklasse; 17–18"-Reifen brummen auf rauem Belag leicht.',
            ru: 'Достойная шумоизоляция для гольф-класса; на шершавом асфальте немного слышны шины.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Soft-Touch Upper Dash · Hard Door Bottoms', de: 'Soft-Touch-Oberseite · Harte Türunterteile', ru: 'Мягкий верх · Жёсткий низ дверей' } },
            { k: 'buildFit', v: { en: 'Tight Panel Fit · Rattle-Free Build', de: 'Saubere Spaltmaße · Klapperfrei', ru: 'Плотная сборка · Без сверчков' } }
          ],
          note: {
            en: 'Sensible, distraction-free dashboard keeping real buttons and climate dials — refreshes well against touch-only rivals.',
            de: 'Aufgeräumtes Cockpit mit echten Tasten und Drehreglern — im Alltag klar besser als Touch-Leisten.',
            ru: 'Продуманная эргономика с физическими кнопками и крутилками климата без сенсорной путаницы.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [{ k: 'turningDiam', v: '10.6 m' }, { k: 'bodyDimensions', v: '4,340 × 1,795 mm' }],
          note: {
            en: 'Compact European hatchback footprint with a tight 10.6 m turning circle for effortless urban parking.',
            de: 'Handliche Kompaktmaße und kleiner 10,6-m-Wendekreis machen die Innenstadt leicht.',
            ru: 'Компактные габариты и разворот 10,6 м очень удобны в тесном городе.'
          }
        },
        visibility: {
          specs: [
            { k: 'sightlines', v: { en: 'Clear Front View · Thick C-Pillars', de: 'Klare Sicht vorn · Breite C-Säulen', ru: 'Хороший обзор вперёд · Широкие стойки' } },
            { k: 'parkingAids', v: { en: 'Rear Camera Standard on Trend/Prime', de: 'Rückfahrkamera ab Trend/Prime Serie', ru: 'Камера заднего вида с Trend/Prime' } }
          ],
          note: {
            en: 'Wide C-pillars narrow shoulder checks, so rear parking sensors or camera are well worth prioritizing.',
            de: 'Breite C-Säulen schränken den Schulterblick ein — Kamera oder Sensoren lohnen sich.',
            ru: 'Широкие задние стойки сужают обзор, поэтому камера или парктроники очень полезны.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2017)' },
            { k: 'ncapBreakdown', v: { en: '88% Adult / 84% Child', de: '88 % Erw. / 84 % Kinder', ru: '88% взр. / 84% дети' } },
            { k: 'airbagsCount', v: { en: '7 Airbags (incl. Driver Knee)', de: '7 Airbags (inkl. Knie-Airbag)', ru: '7 подушек (вкл. коленную)' } }
          ],
          note: {
            en: 'Strong Euro NCAP 5-star crash protection paired with Hyundai SmartSense active-safety tech from base trims.',
            de: 'Starke 5-Sterne-Sicherheit mit Hyundai-SmartSense-Assistenten schon ab den frühen Linien.',
            ru: 'Высокий рейтинг Euro NCAP и пакет ассистентов SmartSense уже в доступных версиях.'
          }
        },
        safetyTech: {
          specs: [
            { k: 'activeAssists', v: { en: '✓ ESP · ✓ AEB · ✓ Lane Keep Assist', de: '✓ ESP · ✓ Notbrems · ✓ Spurhalteassistent', ru: '✓ ESP · ✓ AEB · ✓ Удержание в полосе' } }
          ],
          note: {
            en: 'Verify front windshield camera calibration after glass replacement.',
            de: 'Nach einem Frontscheibentausch die Kamera-Kalibrierung prüfen lassen.',
            ru: 'После замены лобового стекла проверяйте калибровку камеры ассистентов.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,650 mm' },
            { k: 'rearLegHead', v: { en: 'Competitive Adult Legroom', de: 'Gute Beinfreiheit für Erwachsene', ru: 'Достойный запас для ног' } }
          ],
          note: {
            en: 'Comfortably seats four adults up to 1.85 m, matching the Golf VII/VIII benchmark closely.',
            de: 'Vier Erwachsene bis 1,85 m sitzen bequem — auf Augenhöhe mit dem Golf.',
            ru: 'Четверо взрослых ростом до 185 см размещаются с комфортом на уровне Golf.'
          }
        },
        isofixEntry: {
          specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Wide Rear Doors', de: '✓ 2× ISOFIX · Weiter Einstieg', ru: '✓ 2× ISOFIX · Широкий проём' } }],
          note: {
            en: 'Easy rear door opening angle makes fitting bulky child seats straightforward.',
            de: 'Großer Türöffnungswinkel erleichtert den Einbau großer Kindersitze.',
            ru: 'Широкое открытие задних дверей упрощает установку детских кресел.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '395 L / 1,301 L' }],
          note: {
            en: 'Clean square luggage bay with dual-level floor on non-48V cars; 48V mild-hybrid battery drops volume to 357 L.',
            de: 'Rechteckiger Kofferraum mit doppeltem Ladeboden; bei 48V-Mildhybriden sinkt das Volumen auf 357 L.',
            ru: 'Правильный багажник с двойным полом; у версий 48V объём уменьшается до 357 л.'
          }
        },
        seatUtility: {
          specs: [{ k: 'foldingMech', v: { en: '60/40 Split-Fold · Ski Pass-Through', de: '60/40 umklappbar · Durchladeklappe', ru: 'Складывание 60/40 · Лючок для лыж' } }],
          note: {
            en: 'Useful centre ski hatch on Trend and Prime trims lets you carry long items with four aboard.',
            de: 'Praktische Durchladeklappe ab Trend/Prime erlaubt lange Gegenstände bei vier Sitzplätzen.',
            ru: 'Удобный лючок для длинномеров позволяет возить лыжи вчетвером.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '490 kg' }, { k: 'roofLoad', v: '80 kg' }], note: { en: 'Healthy 80 kg roof-load rating for compact hatchbacks.', de: 'Gute 80 kg Dachlast für einen Kompaktwagen.', ru: 'Хороший запас 80 кг на крыше для хэтчбека.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '1,275 kg' }], note: { en: 'Well-damped, safe chassis tuned more for stability and ease than playful throttle-off rotation.', de: 'Sicher und sauber abgestimmtes Fahrwerk mit Fokus auf Stabilität und Komfort.', ru: 'Надёжное и собранное шасси с акцентом на стабильность и комфорт.' } },
        tractionDiff: '@tractionFwdOpen'
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: '@brakeSetupDiscs4' },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        i30AllRounder: {
          en: 'You want a Golf rival with real buttons & value: Multi-link ride, 5-year warranty pedigree, and sensible ergonomics.',
          de: 'Du suchst einen Golf-Gegner mit echten Tasten: Mehrlenker-Komfort, faire Preise und logische Bedienung.',
          ru: 'Ты ищешь конкурента Golf с реальными кнопками: Многорычажка, понятная эргономика и честная цена.'
        },
        i30LowStressNa: {
          en: 'You prefer zero turbo or 48V complexity: The 1.5 DPI uses dual-port injection and a chain for rock-solid simplicity.',
          de: 'Du willst weder Turbo noch 48V-Technik: Der 1.5 DPI läuft als simpler Saugrohreinspritzer mit Kette.',
          ru: 'Ты хочешь минимум сложности: 1.5 DPI без турбины и 48V с двойным распределённым впрыском.'
        },
        i30DctTraffic: {
          en: 'You sit in heavy stop-and-go traffic daily: The optional dry 7-DCT wears faster in slow crawling congestion.',
          de: 'Du stehst täglich im Stop-and-Go-Stau: Das trockene 7-DCT verschleißt bei Kriechverkehr spürbar schneller.',
          ru: 'Ты постоянно стоишь в пробках: Сухой робот 7-DCT быстрее изнашивается в плотном трафике.'
        },
        i30MhevBoot: {
          en: 'You need every litre of the 395 L boot: 48V mild-hybrid battery packs trim luggage capacity to 357 L.',
          de: 'Du brauchst die vollen 395 L Kofferraum: Der 48V-Akku reduziert das Volumen auf 357 L.',
          ru: 'Тебе важен полный багажник 395 л: Батарея 48V уменьшает объём до 357 л.'
        },
        i30SteeringNumb: {
          en: 'You crave sharp hot-hatch steering feel: Standard i30 trims feel light and safe rather than thrilling.',
          de: 'Du suchst direktes Sport-Feedback: Normale i30 lenken leicht und neutral statt spielerisch.',
          ru: 'Ты ждёшь острого драйверского руля: Обычные версии настроены спокойно и нейтрально.'
        },
        i30SlowBase: {
          en: 'You overtake regularly on steep Autobahn climbs: The 110 HP 1.5 DPI (12.3 s) needs patience and downshifts.',
          de: 'Du überholst oft auf der Autobahn: Der 1.5 DPI (12,3 s) braucht Geduld und Zurückschalten.',
          ru: 'Ты часто обгоняешь на трассе: 1.5 DPI (12,3 с) требует терпения и понижения передач.'
        },
        i30FourCylSweet: {
          en: 'You want smooth 4-cylinder punch without 48V: The 1.4 T-GDI (140 HP) delivers brisk 8.9 s pace with simple hardware.',
          de: 'Du willst kultivierte 4-Zylinder-Kraft ohne 48V: Der 1.4 T-GDI (140 PS) sprintet flott in 8,9 s.',
          ru: 'Ты хочешь бодрый 4-цил. турбо без 48V: 1.4 T-GDI (140 л.с.) едет 8,9 с без гибридной надстройки.'
        },
        i30DieselBelt: {
          en: 'You hate timing-belt & AdBlue upkeep: The Smartstream U3 1.6 CRDi adds both a belt interval and SCR hardware.',
          de: 'Du willst keinen Zahnriemen oder AdBlue: Der 1.6 CRDi (U3) bringt beides samt NOx-Sensoren mit.',
          ru: 'Ты не хочешь забот с ремнём и AdBlue: Дизель 1.6 CRDi (U3) имеет оба узла.'
        },
        i30ImtNote: {
          en: 'You love a classic cable-linked clutch feel: The 48V 6-iMT uses an electronically assisted clutch that feels lighter.',
          de: 'Du bevorzugst klassisches Kupplungsgefühl: Das 6-iMT arbeitet elektronisch entkoppelt mit leichterem Druckpunkt.',
          ru: 'Тебе важно классическое сцепление: В 6-iMT привод сцепления электронный и ощущается необычно.'
        }
      }
    },
    buyerFitGroups: {
      'petrol-14t': {
        summary: {
          en: 'The sweet-spot pre-facelift i30: refined 4-cylinder 140 HP turbo with brisk pace, 395 L boot, and zero 48V battery complexity.',
          de: 'Der Vorfacelift-Favorit: kultivierter 4-Zylinder-Turbo mit 140 PS, vollen 395 L Kofferraum und ohne 48V-Technik.',
          ru: 'Лучший дорестайл: плавный 4-цил. турбо 140 л.с., полный багажник 395 л и без системы 48V.'
        },
        ideal: ['i30AllRounder', 'i30FourCylSweet', 'globalPetrolCityZones'],
        skip: ['i30DctTraffic', 'i30SteeringNumb', 'globalDieselLongRange']
      },
      'petrol-dpi': {
        summary: {
          en: 'Rock-solid naturally aspirated 4-cylinder built for calm urban commuters who value simplicity over highway sprint pace.',
          de: 'Robuster 4-Zylinder-Sauger für entspannte Stadtfahrer, denen Einfachheit wichtiger ist als Sprintstärke.',
          ru: 'Простой 4-цил. атмосферник для спокойного города, где надёжность важнее разгона.'
        },
        ideal: ['i30AllRounder', 'i30LowStressNa', 'globalPetrolCityZones'],
        skip: ['i30SlowBase', 'i30SteeringNumb', 'globalDieselLongRange']
      },
      'petrol-10t': {
        summary: {
          en: 'Frugal 3-cylinder turbo offering lively urban punch, low tax, and full 395 L boot space at an approachable price.',
          de: 'Sparsamer Dreizylinder-Turbo mit spritzigem Stadt-Durchzug, niedriger Steuer und vollem 395-L-Kofferraum.',
          ru: 'Экономичный 3-цил. турбо с бодрым городским характером, низким налогом и багажником 395 л.'
        },
        ideal: ['i30AllRounder', 'globalPetrolCityZones', 'i30LowStressNa'],
        skip: ['i30DctTraffic', 'i30SteeringNumb', 'globalDieselLongRange']
      },
      'petrol-15t': {
        summary: {
          en: 'Punchiest non-N facelift i30 with 160 HP and 48V coasting assist — trade a smaller 357 L boot for effortless pace.',
          de: 'Stärkster Non-N-Facelift-i30 mit 160 PS und 48V-Segeln — starker Durchzug bei etwas kleinerem 357-L-Kofferraum.',
          ru: 'Самый быстрый не-N рестайлинг (160 л.с., 48V) — отличная динамика ценой багажника 357 л.'
        },
        ideal: ['i30AllRounder', 'globalPetrolCityZones', 'i30FourCylSweet'],
        skip: ['i30MhevBoot', 'i30DctTraffic', 'i30ImtNote']
      },
      'diesel-u3': {
        summary: {
          en: 'Quiet, ultra-frugal Euro 6d-TEMP motorway hatch achieving 4.5–5.4 L/100km — budget AdBlue and timing belt upkeep.',
          de: 'Sparsamer Euro-6d-TEMP-Langstreckendiesel mit 4,5–5,4 L/100km — Zahnriemen und AdBlue fest einplanen.',
          ru: 'Экономичный дизель Euro 6d-TEMP для трассы (4,5–5,4 л/100 км) с учётом ремня ГРМ и AdBlue.'
        },
        ideal: ['i30AllRounder', 'globalDieselLongRange', 'i30FourCylSweet'],
        skip: ['globalDieselShortTripRisk', 'i30DieselBelt', 'i30DctTraffic']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid Galvanized Czech Build — Inspect Rear Brakes & Suspension Bushes',
          strengths: [
            'Well-protected galvanized steel shell from Nošovice resists winter salt corrosion well.',
            'Tight interior fit with durable door panels and minimal rattles past 120,000 km.'
          ],
          watchouts: [
            'Rear brake discs corrode on lightly used cars, and front drop links/rear bushes wear over rough city streets.',
            'Check panoramic glass roof drains and rear camera seals on high-trim Prime models.'
          ],
          beforeYouBuy: [
            'Inspect rear brake disc faces for rust lipping or uneven pad contact.',
            'Listen for knocking from front anti-roll drop links over low-speed bumps.',
            'Check panoramic roof seal alignment if fitted.'
          ]
        },
        de: {
          headline: 'Solide verzinkte Basis aus Nošovice — Bremsen & Koppelstangen prüfen',
          strengths: [
            'Gut geschützte, verzinkte Karosserie aus Tschechien trotzt Winter-Streusalz zuverlässig.',
            'Saubere Verarbeitung im Innenraum mit wenig Klapperneigung auch über 120.000 km.'
          ],
          watchouts: [
            'Hintere Bremsscheiben neigen bei Wenigfahrern zu Rost; Koppelstangen vorn verschleißen auf schlechten Straßen.',
            'Bei Prime mit Panoramadach auf freie Wasserabläufe achten.'
          ],
          beforeYouBuy: [
            'Hintere Bremsscheiben auf Rostrand und sauberes Tragbild prüfen.',
            'Bei langsamer Fahrt über Bodenwellen auf Poltern der Koppelstangen achten.',
            'Schiebedach-Dichtung und Abläufe kontrollieren.'
          ]
        },
        ru: {
          headline: 'Крепкий оцинкованный кузов из Чехии — осмотрите задние тормоза',
          strengths: [
            'Хорошая оцинковка и защита днища успешно противостоят зимним реагентам.',
            'Плотная сборка салона без лишних сверчков даже после 120 тыс. км.'
          ],
          watchouts: [
            'Задние тормозные диски ржавеют при спокойной езде; стойки стабилизатора расходный элемент.',
            'На версиях с панорамой следите за чистотой дренажей.'
          ],
          beforeYouBuy: [
            'Оцените состояние задних тормозных дисков на коррозию.',
            'Проедьте по неровностям, чтобы исключить стук стоек стабилизатора.',
            'Проверьте работу и герметичность панорамной крыши при наличии.'
          ]
        }
      }
    },
    dossierGroups: { 'standard-chassis': ['buildQualityRust'] },

    sharedGearboxes: {
      '6-mt-sc': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'M6CF1 · Single-Clutch Manual', de: 'M6CF1 · Schaltgetriebe', ru: 'M6CF1 · Механика без ДММ' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@singleClutch' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Hyundai/Kia M6CF1 6-Speed Manual', de: 'Hyundai/Kia M6CF1 6-Gang-Schaltgetriebe', ru: 'Hyundai/Kia M6CF1 6-ст. МКПП' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: '75W-85 GL-4 (~100,000 km)', de: '75W-85 GL-4 (~100.000 km)', ru: '75W-85 GL-4 (~100 тыс. км)' } }
              ],
              note: { en: 'Light, durable manual with zero dual-mass flywheel replacement cost.', de: 'Leichtgängiges, robustes Schaltgetriebe ohne teures ZMS.', ru: 'Лёгкая и надёжная механика без дорогого двухмассового маховика.' }
            }
          }
        }
      },
      '6-mt-dmf': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'M6CF3-1 · 6-Speed Manual + DMF', de: 'M6CF3-1 · 6-Gang + ZMS', ru: 'M6CF3-1 · 6-ст. МКПП + ДММ' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Hyundai/Kia M6CF3-1 6-Speed Manual', de: 'Hyundai/Kia M6CF3-1 6-Gang-Schaltgetriebe', ru: 'Hyundai/Kia M6CF3-1 6-ст. МКПП' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: '75W-85 GL-4 (~100,000 km)', de: '75W-85 GL-4 (~100.000 km)', ru: '75W-85 GL-4 (~100 тыс. км)' } }
              ],
              note: { en: 'Higher-torque manual pairing with dual-mass flywheel damping.', de: 'Drehmomentfestes Schaltgetriebe mit Zweimassenschwungrad.', ru: 'Усиленная механика с двухмассовым маховиком.' }
            }
          }
        }
      },
      '6-imt': {
        category: 'manual',
        label: { en: '6-Speed iMT Manual', de: '6-Gang-iMT (E-Kupplung)', ru: '6-ст. iMT (электр. сцепл.)' },
        shortLabel: { en: '6-iMT', de: '6-iMT', ru: '6-iMT' },
        subLabel: { en: 'M6CF4 · Clutch-by-Wire iMT', de: 'M6CF4 · Elektronische Kupplung', ru: 'M6CF4 · Электронное сцепление' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Hyundai/Kia M6CF4 6-Speed iMT', de: 'Hyundai/Kia M6CF4 6-Gang-iMT', ru: 'Hyundai/Kia M6CF4 6-ст. iMT' } },
                { k: 'gearsStages', v: { en: '6 Forward + 48V Coasting', de: '6 Vorwärts + 48V-Segeln', ru: '6 вперёд + движение накатом 48V' } },
                { k: 'fluidService', v: { en: '75W-85 GL-4 (~100,000 km)', de: '75W-85 GL-4 (~100.000 km)', ru: '75W-85 GL-4 (~100 тыс. км)' } }
              ],
              note: { en: 'Electronically actuated clutch lets 48V mild hybrids decouple and coast engine-off at motorway speeds.', de: 'Elektronisch betätigte Kupplung erlaubt motorloses Segeln bei 48V-Mildhybriden.', ru: 'Электронный привод сцепления позволяет гибриду 48V двигаться накатом с выключенным ДВС.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.4,
            badges: { en: ['6-iMT Coasting', 'Check Actuator'], de: ['6-iMT Segeln', 'Aktuator prüfen'], ru: ['6-iMT накат', 'Проверить привод'] }
          }
        }
      },
      '7-dct-dry': {
        category: 'automatic',
        label: { en: '7-Speed Dry DCT', de: '7-Gang-DCT (Trocken)', ru: '7-ст. Робот DCT (сухой)' },
        shortLabel: { en: '7-DCT', de: '7-DCT', ru: '7-DCT' },
        subLabel: { en: 'D7UF1 · Dry Dual-Clutch Automatic', de: 'D7UF1 · Trockene Doppelkupplung', ru: 'D7UF1 · Сухой преселективный робот' },
        specOverrides: { gearbox: '@dsg7Dry', clutchDmf: '@dualClutchDry' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Hyundai/Kia D7UF1 7-Speed Dry Dual-Clutch', de: 'Hyundai/Kia D7UF1 7-Gang-Doppelkupplung (trocken)', ru: 'Hyundai/Kia D7UF1 7-ст. сухой робот' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse', de: '7 Vorwärts + Rückwärts', ru: '7 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'Dry Clutch Pack (Gear Oil ~90–120k km)', de: 'Trockenkupplung (Öl ~90–120 Tkm)', ru: 'Сухое сцепление (масло ~90–120 тыс. км)' } }
              ],
              note: { en: 'Snappy shifts on open roads; dry clutch discs wear faster in crawling city traffic and hill starts.', de: 'Flotte Gangwechsel außerorts; im Stop-and-Go verschleißt die Trockenkupplung schneller.', ru: 'Быстрые переключения на трассе; в пробках сухое сцепление изнашивается быстрее.' }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 6.4,
            badges: { en: ['Quick Dry 7-DCT', 'Check Judder'], de: ['Schnelles 7-DCT', 'Anfahren prüfen'], ru: ['Быстрый 7-DCT', 'Проверить рывки'] }
          }
        },
        dossier: {
          en: {
            headline: 'Fast 7-Speed Dry DCT — Inspect Hill Creep & Clutch Pack',
            strengths: ['Crisp shifts and strong motorway economy.'],
            watchouts: ['Shudder on uphill takeoffs points to worn dry clutch discs (€1,400–€2,100).'],
            beforeYouBuy: ['Creep up a mild incline without gas to check for judder.', 'Test repeated 1–2–3 shifts hot and cold.']
          },
          de: {
            headline: 'Flottes 7-Gang-DCT (trocken) — Anfahrruckeln am Berg prüfen',
            strengths: ['Knackige Schaltvorgänge und guter Autobahnverbrauch.'],
            watchouts: ['Rupfen beim Anfahren deutet auf verschlissene Trockenkupplung hin (1.400–2.100 €).'],
            beforeYouBuy: ['An leichter Steigung langsam anfahren und auf Vibrationen achten.', 'Kalt und warm 1–2–3 mehrfach sauber durchschalten.']
          },
          ru: {
            headline: 'Быстрый сухой 7-DCT — проверьте сцепление в подъём',
            strengths: ['Чёткие переключения и низкий расход на трассе.'],
            watchouts: ['Дрожь при старте в горку говорит об износе сухого сцепления (€1 400–2 100).'],
            beforeYouBuy: ['Плавно троньтесь в горку на холостых оборотах.', 'Проверьте переходы 1–2–3 на холодную и прогретую.']
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '90,000–120,000 km', de: '90.000–120.000 km', ru: '90–120 тыс. км' }, action: { en: 'DCT gear oil refresh & actuator adaptation check', de: 'DCT-Getriebeöl & Adaption prüfen', ru: 'Замена масла DCT и адаптация сцепления' }, cost: '€180–€280' }
          ],
          critical: [
            { when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' }, action: { en: 'Dry dual-clutch pack & actuator replacement', de: 'Trockenkupplungssatz & Ausrücklager erneuern', ru: 'Замена сухого сцепления и актуатора' }, cost: '€1,400–€2,100', risk: { en: 'Takeoff judder or overheating limp mode', de: 'Starkes Anfahrruckeln / Notlauf', ru: 'Сильная дрожь при старте и перегрев' }, damage: '€1,800–€2,600' }
          ]
        }
      }
    },

    engines: [
      {
        id: '1.4-tgdi-140',
        defaultGearboxId: '6-mt-dmf',
        gearboxes: [
          { id: '6-mt-dmf', isDefault: true },
          {
            id: '7-dct-dry',
            estUsedPrice: '€14,900',
            specOverrides: { sprint0100: '9.2 s', topSpeed: '205 km/h', realWorldFuel: '6.5–7.3 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.7, badges: { en: ['9.2s 0–100 km/h', '205 km/h Vmax'], de: ['9,2s 0–100 km/h', '205 km/h Vmax'], ru: ['9,2с до 100 км/ч', '205 км/ч макс.'] } },
              efficiencyFuel: { score: 6.7, badges: { en: ['6.5–7.3 L/100km', '50L Tank'], de: ['6,5–7,3 L/100km', '50L Tank'], ru: ['6,5–7,3 л/100 км', 'Бак 50 л'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-14t',
        dossierGroup: 'standard-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 140,
        drivetrain: 'FWD',
        engineBadge: '1.4L T-GDI • 140 HP',
        engineSubLabel: {
          en: '1.4L Kappa Turbo (01/2017–05/2020) • 6-MT • 242 Nm',
          de: '1.4L Kappa Turbo (01/2017–05/2020) • 6-Gang • 242 Nm',
          ru: '1.4L Kappa Турбо (01/2017–05/2020) • 6-МКПП • 242 Н·м'
        },
        originalMsrp: { en: '€23,450 New', de: '23.450 € Neu', ru: '€23 450 новый' },
        estUsedPrice: '€13,900',
        perkLabel: {
          en: 'Sweet-Spot 4-Cyl Turbo • No 48V',
          de: 'Bester 4-Zyl.-Turbo • Ohne 48V',
          ru: 'Лучший 4-цил. турбо • Без 48V'
        },
        remarkablePositives: {
          en: [
            'Refined 4-cylinder 1.4 turbo with no 48V battery',
            'Brisk 8.9s sprint and strong 242 Nm pull',
            'Full 395 L boot with 60/40 folding bench',
            'Calm multi-link ride and physical climate dials',
            'Strong German resale and 5-year warranty pedigree'
          ],
          de: [
            'Kultivierter 4-Zylinder-Turbo ohne 48V-Komplexität',
            'Flotter 8,9-s-Sprint und starke 242 Nm Durchzug',
            'Voller 395-L-Kofferraum mit 60/40-Rückbank',
            'Ruhige Mehrlenker-Achse und echte Drehregler',
            'Starker Werterhalt dank bewährter Hyundai-Technik'
          ],
          ru: [
            'Плавный 4-цил. турбо без сложной системы 48V',
            'Бодрый разгон 8,9 с и тяга 242 Н·м',
            'Полный багажник 395 л со спинкой 60/40',
            'Комфортная многорычажка и реальные кнопки',
            'Высокая ликвидность на вторичном рынке'
          ]
        },
        notableNegatives: {
          en: [
            'Direct injection risks mild valve carbon buildup',
            'Dry 7-DCT option dislikes slow city congestion',
            'Light steering lacks sporty enthusiast feedback',
            'Thick C-pillars narrow rear shoulder visibility',
            'Early 2017 models lack post-2020 LED facelift'
          ],
          de: [
            'Direkteinspritzung kann langfristig leicht verkoken',
            'Optionales trockenes 7-DCT leidet im Dauerstau',
            'Leichte Lenkung vermittelt wenig Sportlichkeit',
            'Breite C-Säulen schränken den Schulterblick ein',
            'Frühe 2017er noch ohne 2020er-LED-Facelift'
          ],
          ru: [
            'Прямой впрыск со временем копит нагар на клапанах',
            'Опциональный сухой 7-DCT не любит пробки',
            'Лёгкий руль не даёт спортивной обратной связи',
            'Широкие задние стойки сужают обзор',
            'Ранние 2017 г. без оптики рестайлинга 2020'
          ]
        },
        specOverrides: {
          engineName: { en: '1.4L I4 T-GDI Kappa (Chain)', de: '1.4L Reihenvierzylinder T-GDI (Kette)', ru: '1.4L R4 T-GDI Kappa (Цепь)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,400 kg',
          sprint0100: '8.9 s',
          topSpeed: '210 km/h',
          peakTorque: '242 Nm @ 1,500 rpm',
          passingPunch: { en: 'Strong · Low-Rev Plateau', de: 'Kräftig · Früh ab 1.500/min', ru: 'Уверенная · С 1 500 об/мин' },
          realWorldFuel: '6.3–7.1 L/100km',
          tankRange: '50 L (~745 km)',
          euroNorm: 'Euro 6 / 6d-TEMP',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.0,
            badges: { en: ['Chain 4-Cyl G4LD', 'No 48V Risk'], de: ['Ketten-4-Zyl. G4LD', 'Ohne 48V'], ru: ['Цепной G4LD', 'Без 48V'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4L Inline-4 Kappa T-GDI Turbo (G4LD)', de: '1.4L Reihenvierzylinder Kappa T-GDI Turbo (G4LD)', ru: '1.4L рядный 4-цил. Kappa T-GDI турбо (G4LD)' } },
                  { k: 'displacement', v: '1,353 cc' },
                  { k: 'output', v: { en: '103 kW (140 HP)', de: '103 kW (140 PS)', ru: '103 кВт (140 л.с.)' } },
                  { k: 'fuelTiming', v: { en: 'Petrol · Timing Chain', de: 'Benzin · Steuerkette', ru: 'Бензин · Цепь ГРМ' } }
                ],
                note: {
                  en: 'Well-regarded 4-cylinder turbo petrol with chain drive and strong durability compared with early downsizing rivals.',
                  de: 'Ausgereifter 4-Zylinder-Turbobenziner mit Steuerkette und überzeugender Alltagshaltbarkeit.',
                  ru: 'Удачный 4-цилиндровый турбомотор с цепным приводом ГРМ и хорошим ресурсом.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Proven Chain-Driven 1.4 T-GDI — Strongest Pre-Facelift Pick',
                strengths: ['Smooth 4-cylinder refinement and zero 48V battery complexity.', 'Timing chain eliminates costly belt replacement intervals.'],
                watchouts: ['Direct injection benefits from occasional highway runs and annual 10–12k km oil changes.', 'Check turbo wastegate actuator rattle on high-mileage cars.'],
                beforeYouBuy: [
                  'Listen cold for smooth idle without metallic wastegate or chain rattle.',
                  'Sniff oil filler cap for strong raw-fuel odor (short-trip dilution).',
                  'Test 7-DCT uphill creep if automatic.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual synthetic oil & filter service', cost: '€180–€250', ifIgnored: 'Fuel dilution & chain wear', damageCost: '€550+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & brake fluid', cost: '€190–€280', ifIgnored: 'Boost misfires', damageCost: '€550–€950' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Intake valve carbon check & coolant flush', cost: '€340–€520', ifIgnored: 'Rough idle & lost power', damageCost: '€850–€1,450' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Manual clutch + DMF or 7-DCT clutch pack', cost: '€820–€1,850', ifIgnored: 'Judder / slip', damageCost: '€2,100+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Turbo actuator check & rear multi-link bushes', cost: '€480–€820', ifIgnored: 'Boost leak / tyre wear', damageCost: '€1,300+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & high-pressure fuel pump', cost: '€880–€1,450', ifIgnored: 'Chain rattle / hard start', damageCost: '€2,400–€3,800' }
                ]
              },
              de: {
                headline: 'Bewährter 1.4 T-GDI mit Kette — Favorit ohne 48V-Technik',
                strengths: ['Kultivierter 4-Zylinder-Lauf ohne 48V-Akku oder iMT-Aktuator.', 'Steuerkette spart feste Zahnriemenwechsel.'],
                watchouts: ['Direkteinspritzung mag jährliche Ölwechsel (10–12 Tkm) und regelmäßige Autobahnfahrten.', 'Wastegate-Gestänge am Turbolader bei hohen Laufleistungen auf Rasseln prüfen.'],
                beforeYouBuy: [
                  'Kaltstart ohne metallisches Ketten- oder Wastegate-Rasseln abwarten.',
                  'Öldeckel kurz auf starken Benzingeruch prüfen.',
                  'Falls 7-DCT verbaut: Anfahren an leichter Steigung auf Ruckeln testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Filterwechsel', cost: '180–250 €', ifIgnored: 'Ölverdünnung & Kettenverschleiß', damageCost: '550 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '190–280 €', ifIgnored: 'Zündaussetzer unter Last', damageCost: '550–950 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Einlassventile prüfen & Kühlmittel', cost: '340–520 €', ifIgnored: 'Unrunder Lauf / Leistungsverlust', damageCost: '850–1.450 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung + ZMS oder 7-DCT-Paket', cost: '820–1.850 €', ifIgnored: 'Ruckeln / Rutschen', damageCost: '2.100 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Turbo-Steller & Hinterachsbuchsen', cost: '480–820 €', ifIgnored: 'Druckverlust / Reifenverschleiß', damageCost: '1.300 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerketten-Kit & Hochdruckpumpe', cost: '880–1.450 €', ifIgnored: 'Kettenrasseln / Startprobleme', damageCost: '2.400–3.800 €' }
                ]
              },
              ru: {
                headline: 'Удачный цепной 1.4 T-GDI — лучший вариант без 48V',
                strengths: ['Ровная работа 4 цилиндров без гибридной батареи 48V.', 'Цепь ГРМ экономит на замене ремня.'],
                watchouts: ['Прямой впрыск любит замену масла раз в 10–12 тыс. км и регулярную трассу.', 'На больших пробегах проверяйте тягу вестгейта турбины.'],
                beforeYouBuy: [
                  'Послушайте холодный запуск на отсутствие звона цепи и турбины.',
                  'Понюхайте маслозаливную горловину на запах бензина.',
                  'Если стоит 7-DCT — проверьте плавность старта в горку.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла и фильтров', cost: '€180–250', ifIgnored: 'Разжижение масла', damageCost: '€550+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Иридиевые свечи и тормозная жидкость', cost: '€190–280', ifIgnored: 'Пропуски под наддувом', damageCost: '€550–950' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Осмотр впуска на нагар и антифриз', cost: '€340–520', ifIgnored: 'Потеря тяги', damageCost: '€850–1 450' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление + ДММ или пакет 7-DCT', cost: '€820–1 850', ifIgnored: 'Рывки / пробуксовка', damageCost: '€2 100+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Актуатор турбины и задние рычаги', cost: '€480–820', ifIgnored: 'Утечка наддува', damageCost: '€1 300+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Комплект цепи ГРМ и ТНВД', cost: '€880–1 450', ifIgnored: 'Шум цепи / плохой пуск', damageCost: '€2 400–3 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['Crisp 6-MT', 'Optional 7-DCT'], de: ['Präzise 6-Gang', 'Optional 7-DCT'], ru: ['Чёткая 6-МКПП', 'Опц. 7-DCT'] } },
          buildQualityRust: { score: 7.6, badges: { en: ['Galvanized Czech', 'Check Rear Discs'], de: ['Verzinkter Aufbau', 'Bremsen prüfen'], ru: ['Оцинковка CZ', 'Задние диски'] } },
          electronicsReliability: { score: 7.7, badges: { en: ['No 48V Complexity', 'Low Fault Rate'], de: ['Ohne 48V-System', 'Wenig Störungen'], ru: ['Без 48V', 'Мало сбоев'] } },
          rideNoiseComfort: { score: 7.6, badges: { en: ['Multi-Link Rear', '~69 dB Highway'], de: ['Mehrlenker-HA', '~69 dB Autobahn'], ru: ['Многорычажка', '~69 дБ трасса'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Physical Dials', 'Soft-Touch Dash'], de: ['Echte Drehregler', 'Soft-Touch'], ru: ['Физ. крутилки', 'Мягкий пластик'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['4.34m Compact', '10.6m Turning'], de: ['4,34m kompakt', '10,6m Wendekreis'], ru: ['Компакт 4,34 м', 'Разворот 10,6 м'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', '7 Airbags + AEB'], de: ['5★ Euro NCAP', '7 Airbags + AEB'], ru: ['5★ Euro NCAP', '7 подушек + AEB'] } },
          passengerSpaceErgonomics: { score: 7.4, badges: { en: ['2.65m Wheelbase', 'Good Adult Room'], de: ['2,65m Radstand', 'Guter Fondplatz'], ru: ['База 2,65 м', 'Просторно сзади'] } },
          interiorBootSpace: { score: 6.7, badges: { en: ['395L / 1,301L', 'Full Non-48V Bay'], de: ['395L / 1.301L', 'Ohne 48V-Akku'], ru: ['395 / 1 301 л', 'Без АКБ 48V'] } },
          payloadTowing: { score: 7.2, badges: { en: ['1,400 kg Braked', '80 kg Roof'], de: ['1.400 kg Zuglast', '80 kg Dach'], ru: ['Прицеп 1 400 кг', 'Крыша 80 кг'] } },
          accelerationOvertaking: { score: 7.0, badges: { en: ['8.9s 0–100 km/h', '210 km/h Vmax'], de: ['8,9s 0–100 km/h', '210 km/h Vmax'], ru: ['8,9с до 100 км/ч', '210 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.6, badges: { en: ['242 Nm @ 1,500 rpm', 'Effortless Pull'], de: ['242 Nm ab 1.500/min', 'Starker Zug'], ru: ['242 Н·м с 1 500 об.', 'Ровная тяга'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Multi-Link Grip', 'Neutral Balance'], de: ['Mehrlenker-Grip', 'Neutral & Sicher'], ru: ['Хороший зацеп', 'Нейтральное шасси'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['~35.5m 100–0', '4× Disc Brakes'], de: ['~35,5m 100–0', '4× Scheiben'], ru: ['~35,5 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 6.9, badges: { en: ['6.3–7.1 L/100km', '745 km Range'], de: ['6,3–7,1 L/100km', '745 km Reichw.'], ru: ['6,3–7,1 л/100 км', 'Запас 745 км'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Low 1.4 Tax', 'Fair Insurance'], de: ['Günstige Steuer', 'Faire Klasse'], ru: ['Низкий налог', 'Доступная страх.'] } },
          maintenanceRepairCosts: {
            score: 7.8,
            badges: { en: ['Chain Durability', 'Affordable Parts'], de: ['Steuerkette', 'Faire Teile'], ru: ['Цепной ГРМ', 'Доступные детали'] },
            repairGuide: {
              routine: [
                { when: { en: '45,000–60,000 km / 4 yrs', de: '45.000–60.000 km / 4 Jahre', ru: '45–60 тыс. км / 4 года' }, action: { en: 'Iridium spark plugs & coolant inspection', de: 'Zündkerzen wechseln & Kühlmittel prüfen', ru: 'Замена свечей и проверка антифриза' }, cost: '€190–€280' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' }, action: { en: 'Accessory drive belt & tensioner refresh', de: 'Keilrippenriemen & Spanner erneuern', ru: 'Замена приводного ремня и натяжителя' }, cost: '€180–€260' }
              ],
              critical: [
                { when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' }, action: { en: 'Turbo wastegate actuator & intake carbon clean', de: 'Turbo-Wastegate & Einlassventile reinigen', ru: 'Ревизия вестгейта и чистка впуска' }, cost: '€380–€650', risk: { en: 'Boost rattle or rough cold idle', de: 'Ladedruck-Rasseln oder unrunder Lauf', ru: 'Дребезг тяги или неровный ход' }, damage: '€1,200–€2,100' },
                { when: { en: '130,000–180,000 km', de: '130.000–180.000 km', ru: '130–180 тыс. км' }, action: { en: 'Dual-mass flywheel & clutch kit (manual)', de: 'Zweimassenschwungrad & Kupplung (Schalter)', ru: 'Двухмассовый маховик и сцепление' }, cost: '€820–€1,280', risk: { en: 'Heavy idle knock & gearbox strain', de: 'Starkes Klappern & Getriebelast', ru: 'Стук на холостых и износ КПП' }, damage: '€1,700+' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Top Value Buy', 'Fast Seller'], de: ['Top Werterhalt', 'Sehr gefragt'], ru: ['Топ-ликвидность', 'Быстро уходит'] } }
        }
      },
      {
        id: '1.5-dpi-110',
        defaultGearboxId: '6-mt-sc',
        gearboxes: [{ id: '6-mt-sc', isDefault: true }],
        buyerFitGroup: 'petrol-dpi',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 110,
        drivetrain: 'FWD',
        engineBadge: '1.5L DPI • 110 HP',
        engineSubLabel: {
          en: '1.5L Smartstream DPI (06/2020–04/2024) • 6-MT • 144 Nm',
          de: '1.5L Smartstream DPI (06/2020–04/2024) • 6-Gang • 144 Nm',
          ru: '1.5L Smartstream DPI (06/2020–04/2024) • 6-МКПП • 144 Н·м'
        },
        originalMsrp: { en: '€22,490 New', de: '22.490 € Neu', ru: '€22 490 новый' },
        estUsedPrice: '€15,200',
        perkLabel: { en: 'Dual-Port NA Simplicity • No Turbo', de: 'Simpler Sauger • Ohne Turbo/48V', ru: 'Простой атмосферник • Без турбины' },
        remarkablePositives: {
          en: [
            'Ultra-simple dual-port injected 4-cylinder NA',
            'No turbocharger, 48V battery, or DMF costs',
            'Full 395 L boot with 60/40 folding bench',
            'Modern 2020+ facelift LED lights & safety',
            'Very low insurance, tax, and service bills'
          ],
          de: [
            'Extrem simpler 4-Zylinder-Sauger (Dual-Port)',
            'Weder Turbolader noch 48V-Akku oder ZMS',
            'Voller 395-L-Kofferraum mit 60/40-Rückbank',
            'Modernes Facelift ab 2020 mit LED & Assistenz',
            'Sehr günstige Steuer, Versicherung & Wartung'
          ],
          ru: [
            'Очень простой 4-цил. атмосферник Dual-Port',
            'Нет турбины, батареи 48V и ДММ',
            'Полный багажник 395 л и спинка 60/40',
            'Свежий рестайлинг 2020+ с LED и ассистентами',
            'Минимальные налоги, страховка и цена ТО'
          ]
        },
        notableNegatives: {
          en: [
            'Slowest i30 at 12.3s 0–100 km/h sprint',
            'Modest 144 Nm demands downshifts on hills',
            'Manual gearbox only (no automatic option)',
            'Thick C-pillars narrow rear shoulder checks',
            'Light steering feels purely commuter-tuned'
          ],
          de: [
            'Langsamster i30 mit 12,3 s auf 100 km/h',
            'Schmale 144 Nm verlangen Schalten am Berg',
            'Nur als Handschalter ohne Automatik erhältlich',
            'Breite C-Säulen schränken den Schulterblick ein',
            'Leichte Lenkung ohne sportlichen Ehrgeiz'
          ],
          ru: [
            'Самый медленный i30: 12,3 с до 100 км/ч',
            'Скромные 144 Н·м требуют оборотов в горку',
            'Только механика, автомата нет',
            'Широкие задние стойки сужают обзор',
            'Лёгкий руль без спортивной остроты'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5L I4 DPI Smartstream (Port)', de: '1.5L Reihenvierzylinder DPI Sauger', ru: '1.5L R4 DPI (Атмосф.)' },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          sprint0100: '12.3 s',
          topSpeed: '187 km/h',
          peakTorque: '144 Nm @ 3,500 rpm',
          passingPunch: { en: 'Calm · Needs Downshifts', de: 'Ruhig · Braucht Drehzahl', ru: 'Спокойная · Нужны обороты' },
          realWorldFuel: '6.0–6.8 L/100km',
          tankRange: '50 L (~780 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierVeryLow'
        },
        subStats: {
          powertrainDurability: {
            score: 8.9,
            badges: { en: ['Dual-Port G4LG', 'No Turbo / 48V'], de: ['Dual-Port G4LG', 'Ohne Turbo/48V'], ru: ['Dual-Port G4LG', 'Без турбины'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.5L Inline-4 Smartstream DPI (G4LG)', de: '1.5L Reihenvierzylinder Smartstream DPI (G4LG)', ru: '1.5L рядный 4-цил. Smartstream DPI (G4LG)' } },
                  { k: 'displacement', v: '1,498 cc' },
                  { k: 'output', v: { en: '81 kW (110 HP)', de: '81 kW (110 PS)', ru: '81 кВт (110 л.с.)' } },
                  { k: 'fuelTiming', v: { en: 'Petrol · Timing Chain · DPI', de: 'Benzin · Steuerkette · DPI', ru: 'Бензин · Цепь ГРМ · DPI' } }
                ],
                note: { en: 'Dual-port-injection naturally aspirated 1.5L keeps intake valves spotless and eliminates turbo/48V failures.', de: 'Doppel-Saugrohreinspritzer hält Einlassventile sauber und verzichtet komplett auf Turbo und 48V.', ru: 'Двойной распределённый впрыск сохраняет клапаны чистыми и исключает поломки турбины и 48V.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Ultra-Simple Smartstream 1.5 DPI Built for Long Trouble-Free Life',
                strengths: ['No turbocharger, dual-mass flywheel, or 48V battery.', 'Dual-port injection keeps intake valves clean over high mileage.'],
                watchouts: ['Modest 144 Nm torque requires patient planning on steep motorway climbs.'],
                beforeYouBuy: ['Start cold to verify quiet chain and hydraulic lifter operation.', 'Check annual oil changes and rear brake disc condition.', 'Test smooth clutch engagement and crisp 6-speed gear changes on a warm test drive.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual synthetic oil & air filter', cost: '€150–€210', ifIgnored: 'Varnish buildup', damageCost: '€450+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs & brake fluid flush', cost: '€160–€230', ifIgnored: 'Misfires & ABS wear', damageCost: '€500–€850' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Coolant flush & accessory belt check', cost: '€180–€270', ifIgnored: 'Belt wear / overheating', damageCost: '€850–€1,500' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Single-clutch manual kit (city use)', cost: '€480–€690', ifIgnored: 'Clutch slip', damageCost: '€800+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Drop links, rear bushes & exhaust flex', cost: '€420–€690', ifIgnored: 'MOT failure', damageCost: '€900+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain tensioner & cat check', cost: '€580–€960', ifIgnored: 'Emissions fail / slack', damageCost: '€1,900–€3,000' }
                ]
              },
              de: {
                headline: 'Extrem einfacher 1.5 DPI — maximale Haltbarkeit ohne Turbo',
                strengths: ['Weder Turbolader noch Zweimassenschwungrad oder 48V-Batterie.', 'Dual-Port-Einspritzung hält Einlassventile dauerhaft sauber.'],
                watchouts: ['Knappe 144 Nm erfordern bei voller Beladung häufigeres Zurückschalten.'],
                beforeYouBuy: ['Kaltstart auf ruhigen Kettenlauf prüfen.', 'Jährliche Ölwechsel und hintere Bremsscheiben kontrollieren.', 'Kupplungsdruckpunkt und sauberes Durchschalten aller sechs Gänge warm testen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Luftfilterservice', cost: '150–210 €', ifIgnored: 'Ölkohleablagerungen', damageCost: '450 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '160–230 €', ifIgnored: 'Zündaussetzer & ABS-Rost', damageCost: '500–850 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Kühlmittel & Keilrippenriemen prüfen', cost: '180–270 €', ifIgnored: 'Überhitzung / Riemenriss', damageCost: '850–1.500 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplungssatz (Stadtbetrieb)', cost: '480–690 €', ifIgnored: 'Rutschende Kupplung', damageCost: '800 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Koppelstangen, Buchsen & Flexrohr', cost: '420–690 €', ifIgnored: 'HU-Mangel', damageCost: '900 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Kettenspanner & Katalysator prüfen', cost: '580–960 €', ifIgnored: 'AU-Ausfall', damageCost: '1.900–3.000 €' }
                ]
              },
              ru: {
                headline: 'Простейший 1.5 DPI — максимум ресурса без турбины и 48V',
                strengths: ['Нет турбины, двухмассового маховика и батареи 48V.', 'Двойной впрыск держит клапаны чистыми весь срок службы.'],
                watchouts: ['Скромные 144 Н·м требуют терпения на обгонах и подъёмах.'],
                beforeYouBuy: ['Послушайте холодный запуск цепи ГРМ.', 'Проверьте историю масла и задние тормозные диски.', 'Проверьте плавность сцепления и чёткость переключения всех шести передач.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО: масло и фильтр', cost: '€150–210', ifIgnored: 'Отложения', damageCost: '€450+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи и тормозная жидкость', cost: '€160–230', ifIgnored: 'Пропуски и коррозия ABS', damageCost: '€500–850' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Антифриз и приводной ремень', cost: '€180–270', ifIgnored: 'Перегрев / обрыв', damageCost: '€850–1 500' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Комплект сцепления (без ДММ)', cost: '€480–690', ifIgnored: 'Пробуксовка', damageCost: '€800+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Стойки стаб., сайлентблоки, гофра', cost: '€420–690', ifIgnored: 'Отказ ТО', damageCost: '€900+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Натяжитель цепи и катализатор', cost: '€580–960', ifIgnored: 'Ошибки выхлопа', damageCost: '€1 900–3 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['Simple 6-MT', 'No DMF Cost'], de: ['Einfache 6-Gang', 'Ohne ZMS'], ru: ['Простая 6-МКПП', 'Без ДММ'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Czech', 'Facelift Polish'], de: ['Verzinkter Aufbau', 'Facelift'], ru: ['Оцинковка CZ', 'Рестайлинг'] } },
          electronicsReliability: { score: 8.3, badges: { en: ['No 48V Risk', 'Minimal Faults'], de: ['Ohne 48V', 'Wenig Fehler'], ru: ['Без 48V', 'Минимум сбоев'] } },
          rideNoiseComfort: { score: 7.6, badges: { en: ['Multi-Link Rear', '~69 dB Highway'], de: ['Mehrlenker-HA', '~69 dB Autobahn'], ru: ['Многорычажка', '~69 дБ трасса'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Facelift Trim', 'Physical Dials'], de: ['Facelift-Cockpit', 'Echte Regler'], ru: ['Салон FL', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['4.34m Compact', '10.6m Turning'], de: ['4,34m kompakt', '10,6m Wendekreis'], ru: ['Компакт 4,34 м', 'Разворот 10,6 м'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'SmartSense FL'], de: ['5★ Euro NCAP', 'SmartSense FL'], ru: ['5★ Euro NCAP', 'SmartSense FL'] } },
          passengerSpaceErgonomics: { score: 7.4, badges: { en: ['2.65m Wheelbase', 'Good Adult Room'], de: ['2,65m Radstand', 'Guter Fondplatz'], ru: ['База 2,65 м', 'Просторно сзади'] } },
          interiorBootSpace: { score: 6.7, badges: { en: ['395L / 1,301L', 'Full Non-48V Bay'], de: ['395L / 1.301L', 'Ohne 48V-Akku'], ru: ['395 / 1 301 л', 'Без АКБ 48V'] } },
          payloadTowing: { score: 6.8, badges: { en: ['1,200 kg Braked', '80 kg Roof'], de: ['1.200 kg Zuglast', '80 kg Dach'], ru: ['Прицеп 1 200 кг', 'Крыша 80 кг'] } },
          accelerationOvertaking: { score: 4.5, badges: { en: ['12.3s 0–100 km/h', '187 km/h Vmax'], de: ['12,3s 0–100 km/h', '187 km/h Vmax'], ru: ['12,3с до 100 км/ч', '187 км/ч макс.'] } },
          midRangeTorquePassing: { score: 4.4, badges: { en: ['144 Nm @ 3,500 rpm', 'Needs Downshifts'], de: ['144 Nm bei 3.500/min', 'Braucht Drehzahl'], ru: ['144 Н·м / 3 500 об.', 'Нужны обороты'] } },
          handlingAgility: { score: 7.1, badges: { en: ['Multi-Link Grip', 'Neutral Balance'], de: ['Mehrlenker-Grip', 'Neutral & Sicher'], ru: ['Хороший зацеп', 'Нейтральное шасси'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['~35.5m 100–0', '4× Disc Brakes'], de: ['~35,5m 100–0', '4× Scheiben'], ru: ['~35,5 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.8 L/100km', '780 km Range'], de: ['6,0–6,8 L/100km', '780 km Reichw.'], ru: ['6,0–6,8 л/100 км', 'Запас 780 км'] } },
          taxInsuranceNorm: { score: 7.9, badges: { en: ['Euro 6d NA', 'Very Low Tax'], de: ['Euro 6d Sauger', 'Günstige Steuer'], ru: ['Euro 6d атмосфер.', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 9.0,
            badges: { en: ['Very Low Bills', 'No Turbo / 48V'], de: ['Sehr günstig', 'Ohne Turbo/48V'], ru: ['Очень дёшево', 'Без турбины'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & coolant inspection', de: 'Zündkerzen wechseln & Kühlmittel prüfen', ru: 'Замена свечей и проверка антифриза' }, cost: '€160–€230' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' }, action: { en: 'Gearbox oil & accessory drive belt check', de: 'Getriebeöl & Keilrippenriemen prüfen', ru: 'Масло МКПП и приводной ремень' }, cost: '€170–€250' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Rear brake discs & caliper sliders (light use)', de: 'Hintere Bremsscheiben & Sättel (Rost)', ru: 'Задние тормозные диски и суппорты' }, cost: '€340–€540', risk: { en: 'Corroded disc faces / MOT fail', de: 'Rostrand / HU-Mangel', ru: 'Коррозия / отказ ТО' }, damage: '€750+' },
                { when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' }, action: { en: 'Front drop links & rear multi-link bushes', de: 'Koppelstangen vorn & Hinterachsbuchsen', ru: 'Стойки стабилизатора и задние сайлентблоки' }, cost: '€320–€560', risk: { en: 'Clunking & uneven tyre wear', de: 'Poltern & Sägezahn-Reifen', ru: 'Стук и износ шин' }, damage: '€900+' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['High Demand', 'Reliable Commuter'], de: ['Stark gefragt', 'Wertstabil'], ru: ['Высокий спрос', 'Надёжный хэтч'] } }
        }
      },
      {
        id: '1.0-tgdi-120',
        defaultGearboxId: '6-mt-sc',
        gearboxes: [
          { id: '6-mt-sc', isDefault: true },
          {
            id: '7-dct-dry',
            estUsedPrice: '€15,800',
            specOverrides: { sprint0100: '11.2 s', topSpeed: '190 km/h', realWorldFuel: '6.1–6.9 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.3, badges: { en: ['11.2s 0–100 km/h', '190 km/h Vmax'], de: ['11,2s 0–100 km/h', '190 km/h Vmax'], ru: ['11,2с до 100 км/ч', '190 км/ч макс.'] } },
              efficiencyFuel: { score: 7.1, badges: { en: ['6.1–6.9 L/100km', '50L Tank'], de: ['6,1–6,9 L/100km', '50L Tank'], ru: ['6,1–6,9 л/100 км', 'Бак 50 л'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-10t',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 120,
        drivetrain: 'FWD',
        engineBadge: '1.0L T-GDI • 120 HP',
        engineSubLabel: {
          en: '1.0L 3-Cyl Turbo (01/2017–04/2024) • 6-MT • 172 Nm',
          de: '1.0L 3-Zyl. Turbo (01/2017–04/2024) • 6-Gang • 172 Nm',
          ru: '1.0L 3-цил. Турбо (01/2017–04/2024) • 6-МКПП • 172 Н·м'
        },
        originalMsrp: { en: '€23,990 New', de: '23.990 € Neu', ru: '€23 990 новый' },
        estUsedPrice: '€14,600',
        perkLabel: { en: 'Frugal 3-Cyl Turbo • Low Tax', de: 'Sparsamer 3-Zyl.-Turbo • Wenig Steuer', ru: 'Экономичный 1.0 турбо • Низкий налог' },
        remarkablePositives: {
          en: [
            'Lively 172 Nm turbo pull around town',
            'Frugal 5.8–6.6 L/100km petrol use',
            'Full 395 L boot on non-48V models',
            'Low annual tax and insurance class',
            'Calm multi-link ride and physical controls'
          ],
          de: [
            'Lebhafte 172 Nm Durchzug im Stadtverkehr',
            'Sparsame 5,8–6,6 L/100km Praxisverbrauch',
            'Voller 395-L-Kofferraum (ohne 48V)',
            'Sehr günstige Kfz-Steuer und Versicherung',
            'Ruhige Mehrlenker-Achse und echte Tasten'
          ],
          ru: [
            'Бодрая городская тяга 172 Н·м с низов',
            'Экономичный расход 5,8–6,6 л/100 км',
            'Полный багажник 395 л без АКБ 48V',
            'Низкий налог и доступная страховка',
            'Мягкая многорычажка и удобные кнопки'
          ]
        },
        notableNegatives: {
          en: [
            'Mild 3-cylinder thrum under hard acceleration',
            'Modest 11.1s sprint at high Autobahn speeds',
            'Short trips promote oil dilution on GDI',
            'Dry 7-DCT option dislikes crawling congestion',
            'Thick C-pillars narrow rear shoulder view'
          ],
          de: [
            'Leichtes Dreizylinder-Brummen beim Beschleunigen',
            'Mäßige 11,1 s auf 100 km/h bei höherem Tempo',
            'Kurzstrecke begünstigt Ölverdünnung beim GDI',
            'Optionales trockenes 7-DCT mag keinen Stau',
            'Breite C-Säulen schränken den Schulterblick ein'
          ],
          ru: [
            'Характерный звук 3 цилиндров на разгоне',
            'Скромные 11,1 с до сотни на трассе',
            'Короткие поездки разжижают масло бензином',
            'Опциональный сухой 7-DCT не любит пробки',
            'Широкие задние стойки сужают обзор'
          ]
        },
        specOverrides: {
          engineName: { en: '1.0L I3 T-GDI Turbo (Chain)', de: '1.0L Dreizylinder T-GDI Turbo', ru: '1.0L R3 T-GDI Турбо (Цепь)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,200 kg',
          sprint0100: '11.1 s',
          topSpeed: '196 km/h',
          peakTorque: '172 Nm @ 1,500–4,000 rpm',
          passingPunch: { en: 'Lively · Broad Urban Band', de: 'Spritzig · Gut in der Stadt', ru: 'Бодрая · Хороша в городе' },
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '50 L (~805 km)',
          euroNorm: 'Euro 6 / 6d',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['Chain 3-Cyl G3LE', '10k Oil Best'], de: ['Ketten-3-Zyl. G3LE', '10-Tkm-Ölwechsel'], ru: ['Цепной G3LE', 'Масло раз в 10к'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.0L Inline-3 Smartstream T-GDI (G3LE)', de: '1.0L Dreizylinder Smartstream T-GDI (G3LE)', ru: '1.0L 3-цил. Smartstream T-GDI (G3LE)' } },
                  { k: 'displacement', v: '998 cc' },
                  { k: 'output', v: { en: '88 kW (120 HP)', de: '88 kW (120 PS)', ru: '88 кВт (120 л.с.)' } },
                  { k: 'fuelTiming', v: { en: 'Petrol · Timing Chain · Turbo', de: 'Benzin · Steuerkette · Turbo', ru: 'Бензин · Цепь ГРМ · Турбо' } }
                ],
                note: { en: 'Proven small-displacement turbo petrol; short 10,000–12,000 km oil changes protect timing chain and turbo bearings.', de: 'Bewährter Downsizing-Turbo; Ölwechsel alle 10–12 Tkm schützen Steuerkette und Turbolager.', ru: 'Удачный малообъёмный турбо; замена масла раз в 10–12 тыс. км бережёт цепь и турбину.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Punchy 1.0 T-GDI — Strict Annual Oil Changes Keep It Healthy',
                strengths: ['Timing chain avoids wet-belt headaches seen on some rivals.', 'Strong urban torque and very low tax.'],
                watchouts: ['Direct injection plus short trips cause fuel dilution and carbon buildup.'],
                beforeYouBuy: ['Listen dead cold for smooth 3-cylinder idle without chain slap.', 'Smell oil filler cap for fuel dilution.', 'Check annual oil-change stamps.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10,000–12,000 km synthetic oil service', cost: '€170–€230', ifIgnored: 'Dilution & chain wear', damageCost: '€550+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & brake fluid', cost: '€180–€260', ifIgnored: 'Misfires under boost', damageCost: '€550–€900' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Intake valve cleaning & boost pipe check', cost: '€340–€520', ifIgnored: 'Rough idle / lost pull', damageCost: '€850–€1,450' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Manual clutch kit or 7-DCT pack', cost: '€520–€1,850', ifIgnored: 'Slip / judder', damageCost: '€2,100+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Turbo actuator & rear multi-link bushes', cost: '€460–€780', ifIgnored: 'Boost leaks / tyre wear', damageCost: '€1,250+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & high-pressure pump', cost: '€850–€1,380', ifIgnored: 'Chain skip / hard starts', damageCost: '€2,300–€3,600' }
                ]
              },
              de: {
                headline: 'Spritziger 1.0 T-GDI — jährliche Ölwechsel sind entscheidend',
                strengths: ['Steuerkette vermeidet die Zahnriemen-im-Öl-Probleme mancher Gegner.', 'Gute Stadt-Elastizität und sehr niedrige Steuer.'],
                watchouts: ['Kurzstrecke fördert Ölverdünnung und Einlassventil-Verkokung.'],
                beforeYouBuy: ['Kaltstart auf ruhigen Kettenlauf prüfen.', 'Öldeckel auf Benzingeruch kontrollieren.', 'Jährliche Ölwechsel-Nachweise abgleichen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel alle 10–12 Tkm', cost: '170–230 €', ifIgnored: 'Ölverdünnung', damageCost: '550 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '180–260 €', ifIgnored: 'Zündaussetzer', damageCost: '550–900 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Einlassventile & Ladeluftstrecke prüfen', cost: '340–520 €', ifIgnored: 'Unrunder Lauf', damageCost: '850–1.450 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung oder 7-DCT-Paket', cost: '520–1.850 €', ifIgnored: 'Rutschen / Ruckeln', damageCost: '2.100 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Turbo-Steller & Hinterachsbuchsen', cost: '460–780 €', ifIgnored: 'Druckverlust', damageCost: '1.250 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerketten-Kit & Hochdruckpumpe', cost: '850–1.380 €', ifIgnored: 'Kettenriss / Startfehler', damageCost: '2.300–3.600 €' }
                ]
              },
              ru: {
                headline: 'Бодрый 1.0 T-GDI — берегите турбину частой заменой масла',
                strengths: ['Цепь ГРМ избавляет от проблем «мокрого» ремня.', 'Удобная тяга в городе и низкий налог.'],
                watchouts: ['Короткие поездки вызывают разжижение масла бензином и нагар.'],
                beforeYouBuy: ['Послушайте холодный запуск на отсутствие шума цепи.', 'Проверьте запах масла на наличие бензина.', 'Уточните ежегодную замену масла.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла каждые 10–12 тыс. км', cost: '€170–230', ifIgnored: 'Разжижение', damageCost: '€550+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи и тормозная жидкость', cost: '€180–260', ifIgnored: 'Пропуски под нагрузкой', damageCost: '€550–900' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка впуска и проверка наддува', cost: '€340–520', ifIgnored: 'Потеря тяги', damageCost: '€850–1 450' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление или пакет 7-DCT', cost: '€520–1 850', ifIgnored: 'Пробуксовка / рывки', damageCost: '€2 100+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Актуатор турбины и рычаги', cost: '€460–780', ifIgnored: 'Утечка наддува', damageCost: '€1 250+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Комплект цепи ГРМ и ТНВД', cost: '€850–1 380', ifIgnored: 'Перескок цепи', damageCost: '€2 300–3 600' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.9, badges: { en: ['Simple 6-MT', 'Optional 7-DCT'], de: ['Einfache 6-Gang', 'Optional 7-DCT'], ru: ['Простая 6-МКПП', 'Опц. 7-DCT'] } },
          buildQualityRust: { score: 7.6, badges: { en: ['Galvanized Czech', 'Check Rear Discs'], de: ['Verzinkter Aufbau', 'Bremsen prüfen'], ru: ['Оцинковка CZ', 'Задние диски'] } },
          electronicsReliability: { score: 7.8, badges: { en: ['Simple Bus', 'Low Fault Rate'], de: ['Einfache Elektrik', 'Wenig Fehler'], ru: ['Простая сеть', 'Мало сбоев'] } },
          rideNoiseComfort: { score: 7.3, badges: { en: ['3-Cyl Thrum', 'Multi-Link Rear'], de: ['3-Zyl.-Brummen', 'Mehrlenker-HA'], ru: ['Звук 3-цил.', 'Многорычажка'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Physical Dials', 'Soft-Touch Dash'], de: ['Echte Drehregler', 'Soft-Touch'], ru: ['Физ. крутилки', 'Мягкий пластик'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['4.34m Compact', '10.6m Turning'], de: ['4,34m kompakt', '10,6m Wendekreis'], ru: ['Компакт 4,34 м', 'Разворот 10,6 м'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', '7 Airbags + AEB'], de: ['5★ Euro NCAP', '7 Airbags + AEB'], ru: ['5★ Euro NCAP', '7 подушек + AEB'] } },
          passengerSpaceErgonomics: { score: 7.4, badges: { en: ['2.65m Wheelbase', 'Good Adult Room'], de: ['2,65m Radstand', 'Guter Fondplatz'], ru: ['База 2,65 м', 'Просторно сзади'] } },
          interiorBootSpace: { score: 6.7, badges: { en: ['395L / 1,301L', 'Full Non-48V Bay'], de: ['395L / 1.301L', 'Ohne 48V-Akku'], ru: ['395 / 1 301 л', 'Без АКБ 48V'] } },
          payloadTowing: { score: 6.8, badges: { en: ['1,200 kg Braked', '80 kg Roof'], de: ['1.200 kg Zuglast', '80 kg Dach'], ru: ['Прицеп 1 200 кг', 'Крыша 80 кг'] } },
          accelerationOvertaking: { score: 5.4, badges: { en: ['11.1s 0–100 km/h', '196 km/h Vmax'], de: ['11,1s 0–100 km/h', '196 km/h Vmax'], ru: ['11,1с до 100 км/ч', '196 км/ч макс.'] } },
          midRangeTorquePassing: { score: 5.5, badges: { en: ['172 Nm @ 1,500 rpm', 'Lively City Pull'], de: ['172 Nm ab 1.500/min', 'Flott in der Stadt'], ru: ['172 Н·м с 1 500 об.', 'Хорош в городе'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Lighter Nose', 'Multi-Link Grip'], de: ['Leichte Front', 'Mehrlenker-Grip'], ru: ['Лёгкий передок', 'Хороший зацеп'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['~35.5m 100–0', '4× Disc Brakes'], de: ['~35,5m 100–0', '4× Scheiben'], ru: ['~35,5 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '805 km Range'], de: ['5,8–6,6 L/100km', '805 km Reichw.'], ru: ['5,8–6,6 л/100 км', 'Запас 805 км'] } },
          taxInsuranceNorm: { score: 8.0, badges: { en: ['1.0L Low Tax', 'Cheap Insurance'], de: ['Niedrige Steuer', 'Günstige Klasse'], ru: ['Минимальный налог', 'Дешёвая страх.'] } },
          maintenanceRepairCosts: {
            score: 8.0,
            badges: { en: ['Chain Durability', 'Affordable Parts'], de: ['Steuerkette', 'Günstige Teile'], ru: ['Цепной ГРМ', 'Доступные детали'] },
            repairGuide: {
              routine: [
                { when: { en: '45,000–60,000 km / 4 yrs', de: '45.000–60.000 km / 4 Jahre', ru: '45–60 тыс. км / 4 года' }, action: { en: 'Iridium spark plugs & coolant check', de: 'Zündkerzen wechseln & Kühlmittel prüfen', ru: 'Замена свечей и проверка антифриза' }, cost: '€180–€260' },
                { when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' }, action: { en: 'Accessory drive belt & tensioner refresh', de: 'Keilrippenriemen & Spanner erneuern', ru: 'Замена приводного ремня и натяжителя' }, cost: '€170–€250' }
              ],
              critical: [
                { when: { en: '100,000–150,000 km', de: '100.000–150.000 km', ru: '100–150 тыс. км' }, action: { en: 'Intake valve carbon clean & boost pipe inspection', de: 'Einlassventile reinigen & Ladeluftstrecke', ru: 'Чистка впуска и патрубков наддува' }, cost: '€340–€520', risk: { en: 'Rough idle & misfires under load', de: 'Unrunder Lauf & Aussetzer', ru: 'Неровный ход и пропуски' }, damage: '€850–€1,400' },
                { when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' }, action: { en: 'Rear brake discs & front drop links', de: 'Hintere Bremsscheiben & Koppelstangen vorn', ru: 'Задние диски и стойки стабилизатора' }, cost: '€380–€620', risk: { en: 'Corrosion / clunking at MOT', de: 'Rost / Poltern bei HU', ru: 'Коррозия / стук на ТО' }, damage: '€900+' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['High Demand', 'Easy Resale'], de: ['Hohe Nachfrage', 'Wertstabil'], ru: ['Высокий спрос', 'Ликвидный'] } }
        }
      },
      {
        id: '1.5-tgdi-160',
        defaultGearboxId: '6-imt',
        gearboxes: [
          { id: '6-imt', isDefault: true },
          {
            id: '7-dct-dry',
            estUsedPrice: '€20,200',
            specOverrides: { sprint0100: '8.6 s', topSpeed: '210 km/h', realWorldFuel: '6.3–7.1 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.2, badges: { en: ['8.6s 0–100 km/h', '210 km/h Vmax'], de: ['8,6s 0–100 km/h', '210 km/h Vmax'], ru: ['8,6с до 100 км/ч', '210 км/ч макс.'] } },
              efficiencyFuel: { score: 6.9, badges: { en: ['6.3–7.1 L/100km', '50L Tank'], de: ['6,3–7,1 L/100km', '50L Tank'], ru: ['6,3–7,1 л/100 км', 'Бак 50 л'] } }
            }
          }
        ],
        buyerFitGroup: 'petrol-15t',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 160,
        drivetrain: 'FWD',
        engineBadge: '1.5L T-GDI 48V • 160 HP',
        engineSubLabel: {
          en: '1.5L Smartstream 48V (06/2020–04/2024) • 6-iMT • 253 Nm',
          de: '1.5L Smartstream 48V (06/2020–04/2024) • 6-iMT • 253 Nm',
          ru: '1.5L Smartstream 48V (06/2020–04/2024) • 6-iMT • 253 Н·м'
        },
        originalMsrp: { en: '€27,990 New', de: '27.990 € Neu', ru: '€27 990 новый' },
        estUsedPrice: '€18,900',
        perkLabel: { en: 'Fastest Non-N i30 • 48V Coasting', de: 'Stärkster Non-N • 48V-Segeln', ru: 'Самый быстрый не-N • 48V' },
        remarkablePositives: {
          en: [
            'Quickest non-N i30: 8.4s 0–100 km/h',
            'Strong 253 Nm turbo + 48V e-assist pull',
            'Modern 2020+ LED facelift & digital cluster',
            'Balanced multi-link ride and real buttons',
            'Strong resale value in German market'
          ],
          de: [
            'Schnellster Non-N-i30: 8,4 s auf 100 km/h',
            'Kräftige 253 Nm Turbo plus 48V-Schubhilfe',
            'Modernes 2020+-Facelift mit LED & Digitaltacho',
            'Ausgewogene Mehrlenker-Achse & echte Tasten',
            'Hoher Werterhalt auf dem deutschen Markt'
          ],
          ru: [
            'Самый быстрый не-N i30: 8,4 с до 100 км/ч',
            'Уверенные 253 Н·м с поддержкой 48V',
            'Свежий рестайлинг 2020+ с LED и приборкой',
            'Комфортная многорычажка и реальные кнопки',
            'Высокая ликвидность на вторичке'
          ]
        },
        notableNegatives: {
          en: [
            '48V battery cuts boot from 395 L to 357 L',
            '6-iMT electronic clutch feels slightly numb',
            'Extra 48V starter-generator repair complexity',
            'Dry 7-DCT option dislikes stop-and-go traffic',
            'Highest petrol purchase price in non-N range'
          ],
          de: [
            '48V-Akku schrumpft den Kofferraum auf 357 L',
            'Elektronische 6-iMT-Kupplung wirkt etwas synthetisch',
            '48V-Startergenerator erhöht Reparaturkomplexität',
            'Optionales trockenes 7-DCT leidet im Dauerstau',
            'Teuerster Non-N-Benziner auf dem Gebrauchtmarkt'
          ],
          ru: [
            'Батарея 48V уменьшает багажник до 357 л',
            'Электронное сцепление 6-iMT ощущается непривычно',
            'Усложнённый узел 48V-стартер-генератора',
            'Опциональный сухой 7-DCT не любит пробки',
            'Самый дорогой бензиновый не-N вариант'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5L I4 T-GDI 48V (Chain)', de: '1.5L Reihenvierzylinder T-GDI 48V', ru: '1.5L R4 T-GDI 48V (Цепь)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          bootVolume: '357 L / 1,263 L',
          towingBraked: '1,400 kg',
          sprint0100: '8.4 s',
          topSpeed: '210 km/h',
          peakTorque: '253 Nm @ 1,500–3,000 rpm',
          passingPunch: { en: 'Brisk · Instant 48V Fill', de: 'Flott · Spontaner 48V-Schub', ru: 'Бодрая · Подхват 48V' },
          realWorldFuel: '6.1–6.9 L/100km',
          tankRange: '50 L (~770 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.6,
            badges: { en: ['Chain G4LH 48V', 'Check 48V Belt'], de: ['Ketten-G4LH 48V', '48V-Riemen prüfen'], ru: ['Цепной G4LH 48V', 'Проверить 48V'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.5L Inline-4 Smartstream T-GDI 48V (G4LH)', de: '1.5L Reihenvierzylinder Smartstream T-GDI 48V (G4LH)', ru: '1.5L рядный 4-цил. Smartstream T-GDI 48V (G4LH)' } },
                  { k: 'displacement', v: '1,482 cc' },
                  { k: 'output', v: { en: '117 kW (160 HP)', de: '117 kW (160 PS)', ru: '117 кВт (160 л.с.)' } },
                  { k: 'fuelTiming', v: { en: 'Petrol 48V · Timing Chain · GPF', de: 'Benzin 48V · Steuerkette · OPF', ru: 'Бензин 48V · Цепь ГРМ · GPF' } }
                ],
                note: { en: 'Modern continuously-variable valve duration (CVVD) turbo with 48V belt-driven starter-generator for crisp stop-start and coasting.', de: 'Moderner CVVD-Turbo mit 48V-Riemenstartergenerator für schnelles Start-Stopp und Segeln.', ru: 'Современный турбомотор CVVD с 48V стартер-генератором для экономичного движения накатом.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Fastest Non-N i30 — Verify 48V Coasting & iMT Feel',
                strengths: ['Brisk 8.4 s sprint with refined 4-cylinder CVVD smoothness.', 'Chain-driven architecture avoids belt replacement.'],
                watchouts: ['48V belt-starter-generator and lithium battery add extra long-term cost versus the 1.4 T-GDI.'],
                beforeYouBuy: ['Test engine-off coasting transition and restart smoothness.', 'Check boot floor (357 L with 48V battery).', 'Test 6-iMT clutch feel or 7-DCT hill creep.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual synthetic oil & air filter', cost: '€190–€260', ifIgnored: 'Dilution & chain wear', damageCost: '€600+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & 48V belt check', cost: '€240–€360', ifIgnored: 'Belt squeal / 48V faults', damageCost: '€900+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Intake valve check & coolant flush', cost: '€360–€550', ifIgnored: 'Rough idle / lost boost', damageCost: '€950–€1,550' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'iMT actuator / DMF or 7-DCT clutch pack', cost: '€880–€2,050', ifIgnored: 'Engagement faults / judder', damageCost: '€2,300+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: '48V MHSG bearings & rear multi-link bushes', cost: '€580–€980', ifIgnored: 'Charging fault / tyre wear', damageCost: '€1,600+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: '48V battery module & timing chain kit', cost: '€1,150–€2,100', ifIgnored: 'MHEV lock-out / chain slack', damageCost: '€2,800–€4,200' }
                ]
              },
              de: {
                headline: 'Stärkster Non-N-i30 — 48V-System & iMT-Kupplung testen',
                strengths: ['Flotter 8,4-s-Sprint mit geschmeidiger 4-Zylinder-CVVD-Technik.', 'Steuerkette ohne festes Zahnriemenintervall.'],
                watchouts: ['48V-Riemenstartergenerator und Lithium-Akku sind teurer als der simple 1.4 T-GDI.'],
                beforeYouBuy: ['Übergang beim Segeln und Wiederstart testen.', 'Kleineren 357-L-Kofferraum auf Alltagstauglichkeit prüfen.', '6-iMT-Druckpunkt oder 7-DCT am Berg ausprobieren.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Filterservice', cost: '190–260 €', ifIgnored: 'Ölverdünnung', damageCost: '600 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & 48V-Riemen prüfen', cost: '240–360 €', ifIgnored: '48V-Ladefehler', damageCost: '900 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Einlassventile & Kühlmittel', cost: '360–550 €', ifIgnored: 'Unrunder Lauf', damageCost: '950–1.550 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'iMT-Aktuator / ZMS oder 7-DCT', cost: '880–2.050 €', ifIgnored: 'Schaltfehler / Ruckeln', damageCost: '2.300 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: '48V-MHSG & Hinterachsbuchsen', cost: '580–980 €', ifIgnored: 'Ladesystem-Ausfall', damageCost: '1.600 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: '48V-Akku & Steuerketten-Kit', cost: '1.150–2.100 €', ifIgnored: 'Hybridfehler / Kettenspiel', damageCost: '2.800–4.200 €' }
                ]
              },
              ru: {
                headline: 'Самый быстрый не-N i30 — проверьте 48V и работу 6-iMT',
                strengths: ['Быстрый разгон 8,4 с и плавная работа CVVD.', 'Цепь ГРМ без плановой замены ремня.'],
                watchouts: ['Стартер-генератор 48V и литиевая батарея дороже в ремонте, чем 1.4 T-GDI.'],
                beforeYouBuy: ['Проверьте плавность перезапуска двигателя в режиме наката.', 'Оцените уменьшенный багажник 357 л.', 'Попробуйте сцепление 6-iMT или 7-DCT в подъём.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО: масло и фильтры', cost: '€190–260', ifIgnored: 'Разжижение масла', damageCost: '€600+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи и приводной ремень 48V', cost: '€240–360', ifIgnored: 'Сбои 48V', damageCost: '€900+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка впуска и антифриз', cost: '€360–550', ifIgnored: 'Потеря тяги', damageCost: '€950–1 550' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Актуатор iMT / ДММ или 7-DCT', cost: '€880–2 050', ifIgnored: 'Ошибки / рывки', damageCost: '€2 300+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Стартер-генератор 48V и рычаги', cost: '€580–980', ifIgnored: 'Отказ зарядки', damageCost: '€1 600+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Батарея 48V и комплект цепи', cost: '€1 150–2 100', ifIgnored: 'Сбой MHEV / цепи', damageCost: '€2 800–4 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['6-iMT Coasting', 'Optional 7-DCT'], de: ['6-iMT Segeln', 'Optional 7-DCT'], ru: ['6-iMT накат', 'Опц. 7-DCT'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Czech', 'Facelift Polish'], de: ['Verzinkter Aufbau', 'Facelift'], ru: ['Оцинковка CZ', 'Рестайлинг'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['48V Extra Modules', 'Modern Assists'], de: ['48V-System', 'Gute Assistenz'], ru: ['Узлы 48V', 'Ассистенты'] } },
          rideNoiseComfort: { score: 7.7, badges: { en: ['Multi-Link Rear', '~69 dB Highway'], de: ['Mehrlenker-HA', '~69 dB Autobahn'], ru: ['Многорычажка', '~69 дБ трасса'] } },
          interiorQualityFeatures: { score: 7.7, badges: { en: ['Digital Cluster', 'Physical Dials'], de: ['Digitaltacho', 'Echte Regler'], ru: ['Цифр. приборка', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['4.34m Compact', '10.6m Turning'], de: ['4,34m kompakt', '10,6m Wendekreis'], ru: ['Компакт 4,34 м', 'Разворот 10,6 м'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'SmartSense FL'], de: ['5★ Euro NCAP', 'SmartSense FL'], ru: ['5★ Euro NCAP', 'SmartSense FL'] } },
          passengerSpaceErgonomics: { score: 7.4, badges: { en: ['2.65m Wheelbase', 'Good Adult Room'], de: ['2,65m Radstand', 'Guter Fondplatz'], ru: ['База 2,65 м', 'Просторно сзади'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['357L / 1,263L', '48V Raises Floor'], de: ['357L / 1.263L', '48V-Akku im Heck'], ru: ['357 / 1 263 л', 'Батарея 48V'] } },
          payloadTowing: { score: 7.2, badges: { en: ['1,400 kg Braked', '80 kg Roof'], de: ['1.400 kg Zuglast', '80 kg Dach'], ru: ['Прицеп 1 400 кг', 'Крыша 80 кг'] } },
          accelerationOvertaking: { score: 7.3, badges: { en: ['8.4s 0–100 km/h', '210 km/h Vmax'], de: ['8,4s 0–100 km/h', '210 km/h Vmax'], ru: ['8,4с до 100 км/ч', '210 км/ч макс.'] } },
          midRangeTorquePassing: { score: 6.8, badges: { en: ['253 Nm @ 1,500 rpm', '48V E-Assist'], de: ['253 Nm ab 1.500/min', '48V-Hilfe'], ru: ['253 Н·м с 1 500 об.', 'Подхват 48V'] } },
          handlingAgility: { score: 7.4, badges: { en: ['Multi-Link Grip', '160 HP Pace'], de: ['Mehrlenker-Grip', '160-PS-Tempo'], ru: ['Хороший зацеп', 'Темп 160 л.с.'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['~35.5m 100–0', '4× Disc Brakes'], de: ['~35,5m 100–0', '4× Scheiben'], ru: ['~35,5 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 7.1, badges: { en: ['6.1–6.9 L/100km', '770 km Range'], de: ['6,1–6,9 L/100km', '770 km Reichw.'], ru: ['6,1–6,9 л/100 км', 'Запас 770 км'] } },
          taxInsuranceNorm: { score: 7.3, badges: { en: ['Euro 6d MHEV', 'Fair Tax'], de: ['Euro 6d MHEV', 'Faire Steuer'], ru: ['Euro 6d MHEV', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.2,
            badges: { en: ['48V Belt Care', 'Higher Tech'], de: ['48V-Pflege', 'Mehr Technik'], ru: ['Уход за 48V', 'Сложнее база'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & 48V MHSG belt inspection', de: 'Zündkerzen & 48V-Riemen prüfen', ru: 'Свечи и проверка ремня 48V' }, cost: '€230–€350' },
                { when: { en: '90,000–120,000 km', de: '90.000–120.000 km', ru: '90–120 тыс. км' }, action: { en: 'Intake valve check & gearbox oil refresh', de: 'Einlassventile prüfen & Getriebeöl', ru: 'Осмотр впуска и масло КПП' }, cost: '€340–€520' }
              ],
              critical: [
                { when: { en: '110,000–170,000 km', de: '110.000–170.000 km', ru: '110–170 тыс. км' }, action: { en: '48V belt starter-generator (MHSG) bearing/unit', de: '48V-Riemenstartergenerator (MHSG)', ru: 'Стартер-генератор 48V (MHSG)' }, cost: '€650–€1,250', risk: { en: 'MHEV fault warning & disabled stop-start', de: 'Hybrid-Warnung & fehlendes Segeln', ru: 'Ошибки 48V и отказ наката' }, damage: '€1,600+' },
                { when: { en: '130,000–180,000 km', de: '130.000–180.000 km', ru: '130–180 тыс. км' }, action: { en: '6-iMT clutch actuator or 7-DCT clutch pack', de: '6-iMT-Aktuator oder 7-DCT-Paket', ru: 'Актуатор 6-iMT или пакет 7-DCT' }, cost: '€880–€2,050', risk: { en: 'Clutch engagement fault / judder', de: 'Kupplungsstörung / Ruckeln', ru: 'Ошибка сцепления / дрожь' }, damage: '€2,300+' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Strong Demand', 'Scarce 160 HP'], de: ['Sehr gefragt', 'Seltene 160 PS'], ru: ['Высокий спрос', 'Редкие 160 л.с.'] } }
        }
      },
      {
        id: '1.6-crdi-115',
        defaultGearboxId: '6-mt-dmf',
        gearboxes: [
          { id: '6-mt-dmf', isDefault: true },
          {
            id: '7-dct-dry',
            estUsedPrice: '€14,900',
            specOverrides: { sprint0100: '11.2 s', topSpeed: '192 km/h', realWorldFuel: '4.9–5.7 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.3, badges: { en: ['11.2s 0–100 km/h', '192 km/h Vmax'], de: ['11,2s 0–100 km/h', '192 km/h Vmax'], ru: ['11,2с до 100 км/ч', '192 км/ч макс.'] } },
              efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km', 'Euro 6d-TEMP'], de: ['4,9–5,7 L/100km', 'Euro 6d-TEMP'], ru: ['4,9–5,7 л/100 км', 'Euro 6d-TEMP'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-u3',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 115,
        drivetrain: 'FWD',
        engineBadge: '1.6L CRDi • 115 HP',
        engineSubLabel: {
          en: '1.6L Smartstream U3 (06/2018–05/2023) • 6-MT • 280 Nm',
          de: '1.6L Smartstream U3 (06/2018–05/2023) • 6-Gang • 280 Nm',
          ru: '1.6L Smartstream U3 (06/2018–05/2023) • 6-МКПП • 280 Н·м'
        },
        originalMsrp: { en: '€25,490 New', de: '25.490 € Neu', ru: '€25 490 новый' },
        estUsedPrice: '€13,800',
        perkLabel: { en: 'Frugal Euro 6d-TEMP • 1,000 km Range', de: 'Sparsamer Euro 6d-TEMP • 1.000 km', ru: 'Экономичный дизель • Запас 1 000 км' },
        remarkablePositives: {
          en: [
            'Real-world 4.6–5.4 L/100km fuel economy',
            'Full 395 L boot without 48V battery loss',
            'Strong 280 Nm pull and 1,500 kg tow rating',
            'Clean Euro 6d-TEMP with SCR AdBlue',
            'Quiet, refined aluminum-block diesel'
          ],
          de: [
            'Sparsame 4,6–5,4 L/100km Praxisverbrauch',
            'Voller 395-L-Kofferraum ohne 48V-Akku',
            'Kräftige 280 Nm und 1.500 kg Anhängelast',
            'Saubere Euro-6d-TEMP-Norm mit AdBlue',
            'Ruhiger, kultivierter Alu-Dieselmotor'
          ],
          ru: [
            'Низкий реальный расход 4,6–5,4 л/100 км',
            'Полный багажник 395 л без батареи 48V',
            'Тяга 280 Н·м и прицеп до 1 500 кг',
            'Чистый Euro 6d-TEMP с системой AdBlue',
            'Тихий и мягкий алюминиевый дизель'
          ]
        },
        notableNegatives: {
          en: [
            'Timing belt requires scheduled kit replacement',
            'AdBlue NOx sensors add extra fault risk',
            'Short city trips clog DPF and EGR valves',
            'Dry 7-DCT option dislikes slow congestion',
            'Modest 10.9s sprint lacks top-end urgency'
          ],
          de: [
            'Zahnriemen erfordert planmäßigen Wechsel',
            'AdBlue-NOx-Sensoren sind mögliche Fehlerquellen',
            'Kurzstrecken setzen DPF und AGR-Ventil zu',
            'Optionales trockenes 7-DCT mag keinen Stau',
            'Gemütliche 10,9 s bis 100 km/h ohne Biss'
          ],
          ru: [
            'Ремень ГРМ требует плановой замены',
            'Датчики NOx и AdBlue добавляют риски',
            'Короткие поездки забивают сажевый фильтр',
            'Опциональный сухой 7-DCT не любит пробки',
            'Спокойный разгон 10,9 с до сотни'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L I4 CRDi U3 (Belt)', de: '1.6L Reihenvierzylinder CRDi (Riemen)', ru: '1.6L R4 CRDi U3 (Ремень)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '10.9 s',
          topSpeed: '192 km/h',
          peakTorque: '280 Nm @ 1,500–2,750 rpm',
          passingPunch: { en: 'Strong · Low-Rev Pull', de: 'Kräftig · Guter Durchzug', ru: 'Уверенная · С низов' },
          realWorldFuel: '4.6–5.4 L/100km',
          tankRange: '50 L (~1,000 km)',
          euroNorm: 'Euro 6d-TEMP',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['Belt-Driven U3', 'Euro 6d-TEMP SCR'], de: ['Zahnriemen-U3', 'Euro 6d-TEMP SCR'], ru: ['Ременной U3', 'Euro 6d-TEMP SCR'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L Inline-4 Smartstream CRDi (D4FE)', de: '1.6L Reihenvierzylinder Smartstream CRDi (D4FE)', ru: '1.6L рядный 4-цил. Smartstream CRDi (D4FE)' } },
                  { k: 'displacement', v: '1,598 cc' },
                  { k: 'output', v: { en: '85 kW (115 HP)', de: '85 kW (115 PS)', ru: '85 кВт (115 л.с.)' } },
                  { k: 'fuelTiming', v: { en: 'Diesel · Timing Belt · SCR', de: 'Diesel · Zahnriemen · SCR', ru: 'Дизель · Ремень ГРМ · SCR' } }
                ],
                note: { en: 'Aluminum-block U3 diesel offers strong efficiency and low noise; budget timing belt kit and NOx/AdBlue maintenance.', de: 'Leiser, sparsamer Alu-Diesel; Zahnriemenintervall und AdBlue-Sensoren im Budget einplanen.', ru: 'Тихий и экономичный дизель U3; важно соблюдать регламент ремня ГРМ и следить за AdBlue.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Frugal Smartstream U3 Diesel — Budget Belt & AdBlue Care',
                strengths: ['Real 4.6–5.4 L/100km economy with 1,000 km range from a 50 L tank.', 'Quiet refinement for a compact diesel.'],
                watchouts: ['Uses a dry timing belt that must be replaced on schedule.', 'SCR/AdBlue NOx sensors can trigger warnings past 100,000 km.'],
                beforeYouBuy: ['Ask for timing belt proof past 120,000 km or 6–8 years.', 'Check dash for AdBlue warnings or engine lights.', 'Avoid short-trip city-only cars.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil service & AdBlue refills', cost: '€200–€280', ifIgnored: 'SCR lock-out warning', damageCost: '€500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Fuel filter & brake fluid flush', cost: '€200–€280', ifIgnored: 'Hard starts / ABS wear', damageCost: '€600–€1,000' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–8 yrs', action: 'Timing belt kit + water pump replacement', cost: '€560–€840', ifIgnored: 'Belt snap / valve damage', damageCost: '€2,800–€4,500' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'NOx sensor / AdBlue dosing & DMF check', cost: '€480–€1,150', ifIgnored: 'Emissions limp mode', damageCost: '€1,500+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'DPF cleaning & rear multi-link bushes', cost: '€480–€820', ifIgnored: 'Blocked DPF / MOT fail', damageCost: '€1,600–€2,400' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Injectors & turbo actuator overhaul', cost: '€1,050–€1,750', ifIgnored: 'Rough idle / lost boost', damageCost: '€2,600–€3,800' }
                ]
              },
              de: {
                headline: 'Sparsamer 1.6 CRDi (U3) — Zahnriemen & AdBlue fest einplanen',
                strengths: ['Echte 4,6–5,4 L/100km mit 1.000 km Reichweite.', 'Angenehm leiser Lauf auf der Autobahn.'],
                watchouts: ['Trockener Zahnriemen mit festem Wechselintervall.', 'NOx-Sensoren und AdBlue-Düse als mögliche Folgekosten ab 100 Tkm.'],
                beforeYouBuy: ['Ab 120 Tkm oder 6–8 Jahren nach dem Zahnriemen-Beleg fragen.', 'Kombiinstrument auf AdBlue-Warnungen kontrollieren.', 'Reine Kurzstrecken-Fahrzeuge meiden.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölservice & AdBlue', cost: '200–280 €', ifIgnored: 'SCR-Sperre', damageCost: '500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Dieselfilter & Bremsflüssigkeit', cost: '200–280 €', ifIgnored: 'Startschwäche / ABS', damageCost: '600–1.000 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–8 J.', action: 'Zahnriemen-Kit inkl. Wasserpumpe', cost: '560–840 €', ifIgnored: 'Riemenriss / Motorschaden', damageCost: '2.800–4.500 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'NOx-Sensor / AdBlue & ZMS prüfen', cost: '480–1.150 €', ifIgnored: 'Notlauf', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'DPF-Reinigung & Hinterachsbuchsen', cost: '480–820 €', ifIgnored: 'DPF-Stau / HU', damageCost: '1.600–2.400 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Injektoren & Turbo-Steller', cost: '1.050–1.750 €', ifIgnored: 'Leistungsverlust', damageCost: '2.600–3.800 €' }
                ]
              },
              ru: {
                headline: 'Экономичный 1.6 CRDi (U3) — следите за ремнём ГРМ и AdBlue',
                strengths: ['Реальные 4,6–5,4 л/100 км и запас хода около 1 000 км.', 'Тихая и мягкая работа на трассе.'],
                watchouts: ['Стоит сухой ремень ГРМ, требующий своевременной замены.', 'Датчики NOx и AdBlue могут напомнить о себе после 100 тыс. км.'],
                beforeYouBuy: ['На пробеге к 120 тыс. км требуйте чек о замене ремня ГРМ.', 'Проверьте отсутствие ошибок по AdBlue.', 'Избегайте исключительно городских экземпляров.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО и долив AdBlue', cost: '€200–280', ifIgnored: 'Блокировка SCR', damageCost: '€500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Топливный фильтр и тормозная жидкость', cost: '€200–280', ifIgnored: 'Трудный пуск', damageCost: '€600–1 000' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–8 лет', action: 'Замена комплекта ремня ГРМ с помпой', cost: '€560–840', ifIgnored: 'Обрыв ремня', damageCost: '€2 800–4 500' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Датчик NOx / форсунка AdBlue и ДММ', cost: '€480–1 150', ifIgnored: 'Аварийный режим', damageCost: '€1 500+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Чистка DPF и задние рычаги', cost: '€480–820', ifIgnored: 'Отказ ТО', damageCost: '€1 600–2 400' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Форсунки и актуатор турбины', cost: '€1 050–1 750', ifIgnored: 'Потеря тяги', damageCost: '€2 600–3 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['Durable 6-MT', 'Optional 7-DCT'], de: ['Robuste 6-Gang', 'Optional 7-DCT'], ru: ['Надёжная 6-МКПП', 'Опц. 7-DCT'] } },
          buildQualityRust: { score: 7.6, badges: { en: ['Galvanized Czech', 'Check Rear Discs'], de: ['Verzinkter Aufbau', 'Bremsen prüfen'], ru: ['Оцинковка CZ', 'Задние диски'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['SCR Sensors', 'Low Bus Faults'], de: ['SCR-Sensoren', 'Solide Elektrik'], ru: ['Датчики SCR', 'Надёжная сеть'] } },
          rideNoiseComfort: { score: 7.7, badges: { en: ['Quiet Alu Diesel', 'Multi-Link Rear'], de: ['Leiser Alu-Diesel', 'Mehrlenker-HA'], ru: ['Тихий дизель', 'Многорычажка'] } },
          interiorQualityFeatures: { score: 7.5, badges: { en: ['Physical Dials', 'Soft-Touch Dash'], de: ['Echte Drehregler', 'Soft-Touch'], ru: ['Физ. крутилки', 'Мягкий пластик'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['4.34m Compact', '10.6m Turning'], de: ['4,34m kompakt', '10,6m Wendekreis'], ru: ['Компакт 4,34 м', 'Разворот 10,6 м'] } },
          safetyProtection: { score: 8.1, badges: { en: ['5★ Euro NCAP', '7 Airbags + AEB'], de: ['5★ Euro NCAP', '7 Airbags + AEB'], ru: ['5★ Euro NCAP', '7 подушек + AEB'] } },
          passengerSpaceErgonomics: { score: 7.4, badges: { en: ['2.65m Wheelbase', 'Good Adult Room'], de: ['2,65m Radstand', 'Guter Fondplatz'], ru: ['База 2,65 м', 'Просторно сзади'] } },
          interiorBootSpace: { score: 6.7, badges: { en: ['395L / 1,301L', 'Full Non-48V Bay'], de: ['395L / 1.301L', 'Ohne 48V-Akku'], ru: ['395 / 1 301 л', 'Без АКБ 48V'] } },
          payloadTowing: { score: 7.4, badges: { en: ['1,500 kg Braked', '80 kg Roof'], de: ['1.500 kg Zuglast', '80 kg Dach'], ru: ['Прицеп 1 500 кг', 'Крыша 80 кг'] } },
          accelerationOvertaking: { score: 5.4, badges: { en: ['10.9s 0–100 km/h', '192 km/h Vmax'], de: ['10,9s 0–100 km/h', '192 km/h Vmax'], ru: ['10,9с до 100 км/ч', '192 км/ч макс.'] } },
          midRangeTorquePassing: { score: 7.2, badges: { en: ['280 Nm @ 1,500 rpm', 'Strong Pull'], de: ['280 Nm ab 1.500/min', 'Starker Zug'], ru: ['280 Н·м с 1 500 об.', 'Мощная тяга'] } },
          handlingAgility: { score: 7.1, badges: { en: ['Multi-Link Grip', 'Neutral Balance'], de: ['Mehrlenker-Grip', 'Neutral & Sicher'], ru: ['Хороший зацеп', 'Нейтральное шасси'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['~35.5m 100–0', '4× Disc Brakes'], de: ['~35,5m 100–0', '4× Scheiben'], ru: ['~35,5 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '1,000 km Range'], de: ['4,6–5,4 L/100km', '1.000 km Reichw.'], ru: ['4,6–5,4 л/100 км', 'Запас 1 000 км'] } },
          taxInsuranceNorm: { score: 6.9, badges: { en: ['Euro 6d-TEMP', 'Moderate Tax'], de: ['Euro 6d-TEMP', 'Mittlere Steuer'], ru: ['Euro 6d-TEMP', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.2,
            badges: { en: ['Timing Belt Kit', 'AdBlue Sensors'], de: ['Zahnriemen-Kit', 'AdBlue-Sensoren'], ru: ['Ремень ГРМ', 'Датчики AdBlue'] },
            repairGuide: {
              routine: [
                { when: { en: '120,000 km / 6–8 yrs', de: '120.000 km / 6–8 Jahre', ru: '120 000 км / 6–8 лет' }, action: { en: 'Timing belt kit, tensioner & water pump replacement', de: 'Zahnriemen-Kit inkl. Spannrolle & Wasserpumpe', ru: 'Замена комплекта ремня ГРМ, роликов и помпы' }, cost: '€560–€840' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Diesel fuel filter & gearbox oil inspection', de: 'Dieselfilter & Getriebeöl prüfen', ru: 'Топливный фильтр и проверка масла КПП' }, cost: '€170–€250' }
              ],
              critical: [
                { when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' }, action: { en: 'NOx sensor / AdBlue dosing injector service', de: 'NOx-Sensor / AdBlue-Dosierventil erneuern', ru: 'Датчик NOx и форсунка AdBlue' }, cost: '€480–€950', risk: { en: 'SCR lock-out warning preventing restart', de: 'SCR-Warnung bis Startblockade', ru: 'Блокировка запуска SCR' }, damage: '€1,200–€1,900' },
                { when: { en: '150,000–200,000 km', de: '150.000–200.000 km', ru: '150–200 тыс. км' }, action: { en: 'Dual-mass flywheel & clutch kit replacement', de: 'Zweimassenschwungrad & Kupplung erneuern', ru: 'Двухмассовый маховик и сцепление' }, cost: '€920–€1,420', risk: { en: 'Heavy idle rattle & gearbox strain', de: 'Starkes Klappern & Getriebelast', ru: 'Стук на холостых и износ КПП' }, damage: '€1,700+' }
              ]
            }
          },
          depreciationResale: { score: 9.1, badges: { en: ['Euro 6d Demand', 'Strong Resale'], de: ['Euro-6d-Bonus', 'Wertstabil'], ru: ['Спрос на 6d', 'Ликвидный'] } }
        }
      },
      {
        id: '1.6-crdi-136',
        defaultGearboxId: '6-imt',
        gearboxes: [
          { id: '6-imt', isDefault: true },
          {
            id: '7-dct-dry',
            estUsedPrice: '€18,100',
            specOverrides: { sprint0100: '10.1 s', topSpeed: '200 km/h', realWorldFuel: '4.8–5.6 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.1, badges: { en: ['10.1s 0–100 km/h', '200 km/h Vmax'], de: ['10,1s 0–100 km/h', '200 km/h Vmax'], ru: ['10,1с до 100 км/ч', '200 км/ч макс.'] } },
              efficiencyFuel: { score: 8.4, badges: { en: ['4.8–5.6 L/100km', 'Euro 6d MHEV'], de: ['4,8–5,6 L/100km', 'Euro 6d MHEV'], ru: ['4,8–5,6 л/100 км', 'Euro 6d MHEV'] } }
            }
          }
        ],
        buyerFitGroup: 'diesel-u3',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 136,
        drivetrain: 'FWD',
        engineBadge: '1.6L CRDi 48V • 136 HP',
        engineSubLabel: {
          en: '1.6L Smartstream 48V (06/2020–05/2023) • 6-iMT • 320 Nm',
          de: '1.6L Smartstream 48V (06/2020–05/2023) • 6-iMT • 320 Nm',
          ru: '1.6L Smartstream 48V (06/2020–05/2023) • 6-iMT • 320 Н·м'
        },
        originalMsrp: { en: '€28,990 New', de: '28.990 € Neu', ru: '€28 990 новый' },
        estUsedPrice: '€16,900',
        perkLabel: { en: '320 Nm MHEV Diesel • 1,020 km Range', de: '320 Nm MHEV-Diesel • 1.020 km', ru: 'Тяга 320 Н·м • Запас 1 020 км' },
        remarkablePositives: {
          en: [
            'Lowest fuel burn in i30: 4.5–5.3 L/100km',
            'Strong 320 Nm torque and 1,500 kg tow rating',
            'Refined 2020+ facelift with LED & SmartSense',
            'Clean Euro 6d emissions with SCR AdBlue',
            'Calm multi-link ride for long Autobahn trips'
          ],
          de: [
            'Sparsamster i30 mit 4,5–5,3 L/100km Praxiswert',
            'Kräftige 320 Nm und 1.500 kg Anhängelast',
            'Modernes 2020+-Facelift mit LED & SmartSense',
            'Saubere Euro-6d-Norm dank SCR-AdBlue',
            'Ruhiges Mehrlenker-Fahrwerk auf Langstrecken'
          ],
          ru: [
            'Минимальный расход в линейке: 4,5–5,3 л/100 км',
            'Тяга 320 Н·м и прицеп до 1 500 кг',
            'Свежий рестайлинг 2020+ с LED и SmartSense',
            'Чистый стандарт Euro 6d с AdBlue',
            'Комфортная многорычажка для трассы'
          ]
        },
        notableNegatives: {
          en: [
            '48V battery shrinks boot from 395 L to 357 L',
            'Timing belt requires scheduled kit replacement',
            'AdBlue NOx sensors & 48V unit add cost risk',
            'Short urban hops clog DPF and EGR valves',
            'Dry 7-DCT option dislikes crawling congestion'
          ],
          de: [
            '48V-Akku schrumpft den Kofferraum auf 357 L',
            'Zahnriemen erfordert planmäßigen Wechsel',
            'AdBlue-Sensoren & 48V-System erhöhen Komplexität',
            'Kurzstrecken setzen DPF und AGR-Ventil zu',
            'Optionales trockenes 7-DCT mag keinen Stau'
          ],
          ru: [
            'Батарея 48V уменьшает багажник до 357 л',
            'Ремень ГРМ требует плановой замены',
            'Датчики AdBlue и 48V усложняют обслуживание',
            'Короткие поездки забивают сажевый фильтр',
            'Опциональный сухой 7-DCT не любит пробки'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L I4 CRDi 48V U3 (Belt)', de: '1.6L Reihenvierzylinder CRDi 48V', ru: '1.6L R4 CRDi 48V (Ремень)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          bootVolume: '357 L / 1,263 L',
          towingBraked: '1,500 kg',
          sprint0100: '9.9 s',
          topSpeed: '200 km/h',
          peakTorque: '320 Nm @ 2,000–2,250 rpm',
          passingPunch: { en: 'Strong · 320 Nm + 48V Fill', de: 'Kräftig · 320 Nm + 48V', ru: 'Мощная · 320 Н·м + 48V' },
          realWorldFuel: '4.5–5.3 L/100km',
          tankRange: '50 L (~1,020 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.2,
            badges: { en: ['Belt U3 + 48V', 'SCR AdBlue'], de: ['Riemen-U3 + 48V', 'SCR AdBlue'], ru: ['Ремень U3 + 48V', 'SCR AdBlue'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.6L Inline-4 Smartstream CRDi 48V (D4FE)', de: '1.6L Reihenvierzylinder Smartstream CRDi 48V (D4FE)', ru: '1.6L рядный 4-цил. Smartstream CRDi 48V (D4FE)' } },
                  { k: 'displacement', v: '1,598 cc' },
                  { k: 'output', v: { en: '100 kW (136 HP)', de: '100 kW (136 PS)', ru: '100 кВт (136 л.с.)' } },
                  { k: 'fuelTiming', v: { en: 'Diesel 48V · Timing Belt · SCR', de: 'Diesel 48V · Zahnriemen · SCR', ru: 'Дизель 48V · Ремень ГРМ · SCR' } }
                ],
                note: { en: 'Top-output U3 diesel combines 320 Nm with 48V mild-hybrid coasting — great efficiency, highest maintenance complexity in the range.', de: 'Stärkster U3-Diesel mit 320 Nm und 48V-Segeln — top Sparsamkeit, aber komplexeste Technik.', ru: 'Самый тяговитый дизель U3 с 48V-системой: минимальный расход, но наиболее сложный в ремонте.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Top-Torque 1.6 CRDi 48V — Budget Belt, AdBlue & 48V Unit',
                strengths: ['Strongest mid-range pull (320 Nm) with 4.5–5.3 L/100km economy.', 'Quiet, refined Euro 6d motorway cruiser.'],
                watchouts: ['Combines three upkeep items: timing belt, SCR/AdBlue NOx sensors, and 48V belt-starter-generator.'],
                beforeYouBuy: ['Ask for timing belt proof past 120,000 km or 6–8 years.', 'Check dash for AdBlue or 48V charging warnings.', 'Test 6-iMT or 7-DCT smoothness.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil service & AdBlue refills', cost: '€210–€290', ifIgnored: 'SCR warning', damageCost: '€500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Fuel filter & 48V belt check', cost: '€240–€360', ifIgnored: '48V faults', damageCost: '€900+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–8 yrs', action: 'Timing belt kit + water pump replacement', cost: '€580–€860', ifIgnored: 'Belt snap destroys engine', damageCost: '€2,800–€4,500' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'NOx sensor / AdBlue & iMT or 7-DCT check', cost: '€650–€2,050', ifIgnored: 'Limp mode / judder', damageCost: '€2,300+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'DPF cleaning & 48V MHSG unit check', cost: '€650–€1,250', ifIgnored: 'Blocked DPF / no charge', damageCost: '€1,900+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Injectors, turbo & 48V battery module', cost: '€1,350–€2,400', ifIgnored: 'MHEV lock-out / smoke', damageCost: '€3,000–€4,600' }
                ]
              },
              de: {
                headline: 'Kräftiger 1.6 CRDi 48V — Zahnriemen, AdBlue & 48V beachten',
                strengths: ['Stärkster Durchzug (320 Nm) bei nur 4,5–5,3 L/100km.', 'Sehr ruhiger, moderner Langstrecken-Diesel.'],
                watchouts: ['Vereint Zahnriemen, SCR/AdBlue-Sensoren und 48V-Riemenstartergenerator.'],
                beforeYouBuy: ['Ab 120 Tkm nach Zahnriemen-Nachweis fragen.', 'Display auf AdBlue- oder 48V-Fehler prüfen.', '6-iMT oder 7-DCT sauber durchtesten.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölservice & AdBlue', cost: '210–290 €', ifIgnored: 'SCR-Sperre', damageCost: '500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Dieselfilter & 48V-Riemen', cost: '240–360 €', ifIgnored: '48V-Störung', damageCost: '900 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–8 J.', action: 'Zahnriemen-Kit inkl. Wasserpumpe', cost: '580–860 €', ifIgnored: 'Riemenriss / Motorschaden', damageCost: '2.800–4.500 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'NOx / AdBlue & iMT oder 7-DCT', cost: '650–2.050 €', ifIgnored: 'Notlauf / Ruckeln', damageCost: '2.300 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'DPF-Reinigung & 48V-MHSG', cost: '650–1.250 €', ifIgnored: 'DPF-Stau', damageCost: '1.900 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Injektoren, Turbo & 48V-Akku', cost: '1.350–2.400 €', ifIgnored: 'Hybrid-/Motorfehler', damageCost: '3.000–4.600 €' }
                ]
              },
              ru: {
                headline: 'Тяговитый 1.6 CRDi 48V — ремень ГРМ, AdBlue и система 48V',
                strengths: ['Максимальная тяга 320 Н·м при расходе 4,5–5,3 л/100 км.', 'Очень тихий и современный дизель для трассы.'],
                watchouts: ['Сочетает три статьи внимания: ремень ГРМ, датчики AdBlue и узел 48V.'],
                beforeYouBuy: ['Проверьте замену ремня ГРМ ближе к 120 тыс. км.', 'Убедитесь в отсутствии ошибок AdBlue и 48V.', 'Проверьте работу 6-iMT или 7-DCT.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО и долив AdBlue', cost: '€210–290', ifIgnored: 'Блокировка SCR', damageCost: '€500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Топливный фильтр и ремень 48V', cost: '€240–360', ifIgnored: 'Сбои 48V', damageCost: '€900+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–8 лет', action: 'Замена комплекта ремня ГРМ с помпой', cost: '€580–860', ifIgnored: 'Обрыв ремня', damageCost: '€2 800–4 500' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'NOx / AdBlue и iMT или 7-DCT', cost: '€650–2 050', ifIgnored: 'Аварийный режим', damageCost: '€2 300+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Чистка DPF и проверка MHSG', cost: '€650–1 250', ifIgnored: 'Забитый DPF', damageCost: '€1 900+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Форсунки, турбина и АКБ 48V', cost: '€1 350–2 400', ifIgnored: 'Сбой MHEV / дым', damageCost: '€3 000–4 600' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.4, badges: { en: ['6-iMT Coasting', 'Optional 7-DCT'], de: ['6-iMT Segeln', 'Optional 7-DCT'], ru: ['6-iMT накат', 'Опц. 7-DCT'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized Czech', 'Facelift Polish'], de: ['Verzinkter Aufbau', 'Facelift'], ru: ['Оцинковка CZ', 'Рестайлинг'] } },
          electronicsReliability: { score: 7.1, badges: { en: ['48V + SCR Tech', 'Modern Assists'], de: ['48V + SCR', 'Gute Assistenz'], ru: ['48V + SCR', 'Ассистенты'] } },
          rideNoiseComfort: { score: 7.8, badges: { en: ['Quiet Alu Diesel', 'Multi-Link Rear'], de: ['Leiser Alu-Diesel', 'Mehrlenker-HA'], ru: ['Тихий дизель', 'Многорычажка'] } },
          interiorQualityFeatures: { score: 7.7, badges: { en: ['Digital Cluster', 'Physical Dials'], de: ['Digitaltacho', 'Echte Regler'], ru: ['Цифр. приборка', 'Физ. крутилки'] } },
          visibilityManeuverability: { score: 7.4, badges: { en: ['4.34m Compact', '10.6m Turning'], de: ['4,34m kompakt', '10,6m Wendekreis'], ru: ['Компакт 4,34 м', 'Разворот 10,6 м'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'SmartSense FL'], de: ['5★ Euro NCAP', 'SmartSense FL'], ru: ['5★ Euro NCAP', 'SmartSense FL'] } },
          passengerSpaceErgonomics: { score: 7.4, badges: { en: ['2.65m Wheelbase', 'Good Adult Room'], de: ['2,65m Radstand', 'Guter Fondplatz'], ru: ['База 2,65 м', 'Просторно сзади'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['357L / 1,263L', '48V Raises Floor'], de: ['357L / 1.263L', '48V-Akku im Heck'], ru: ['357 / 1 263 л', 'Батарея 48V'] } },
          payloadTowing: { score: 7.4, badges: { en: ['1,500 kg Braked', '80 kg Roof'], de: ['1.500 kg Zuglast', '80 kg Dach'], ru: ['Прицеп 1 500 кг', 'Крыша 80 кг'] } },
          accelerationOvertaking: { score: 6.2, badges: { en: ['9.9s 0–100 km/h', '200 km/h Vmax'], de: ['9,9s 0–100 km/h', '200 km/h Vmax'], ru: ['9,9с до 100 км/ч', '200 км/ч макс.'] } },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm @ 2,000 rpm', '48V Torque Fill'], de: ['320 Nm ab 2.000/min', '48V-Schub'], ru: ['320 Н·м с 2 000 об.', 'Подхват 48V'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Multi-Link Grip', 'Neutral Balance'], de: ['Mehrlenker-Grip', 'Neutral & Sicher'], ru: ['Хороший зацеп', 'Нейтральное шасси'] } },
          brakingPerformance: { score: 8.0, badges: { en: ['~35.5m 100–0', '4× Disc Brakes'], de: ['~35,5m 100–0', '4× Scheiben'], ru: ['~35,5 м 100–0', '4× диски'] } },
          efficiencyFuel: { score: 8.7, badges: { en: ['4.5–5.3 L/100km', '1,020 km Range'], de: ['4,5–5,3 L/100km', '1.020 km Reichw.'], ru: ['4,5–5,3 л/100 км', 'Запас 1 020 км'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 6d MHEV', 'Moderate Tax'], de: ['Euro 6d MHEV', 'Mittlere Steuer'], ru: ['Euro 6d MHEV', 'Средний налог'] } },
          maintenanceRepairCosts: {
            score: 6.6,
            badges: { en: ['Belt + AdBlue + 48V', 'Highest Upkeep'], de: ['Riemen+AdBlue+48V', 'Komplexester i30'], ru: ['Ремень+AdBlue+48V', 'Сложное ТО'] },
            repairGuide: {
              routine: [
                { when: { en: '120,000 km / 6–8 yrs', de: '120.000 km / 6–8 Jahre', ru: '120 000 км / 6–8 лет' }, action: { en: 'Timing belt kit, tensioner & water pump replacement', de: 'Zahnriemen-Kit inkl. Spannrolle & Wasserpumpe', ru: 'Замена комплекта ремня ГРМ, роликов и помпы' }, cost: '€580–€860' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Fuel filter & 48V MHSG belt inspection', de: 'Dieselfilter & 48V-Riemen prüfen', ru: 'Топливный фильтр и ремень 48V' }, cost: '€240–€360' }
              ],
              critical: [
                { when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' }, action: { en: 'NOx sensor / AdBlue dosing injector replacement', de: 'NOx-Sensor / AdBlue-Dosierventil', ru: 'Датчик NOx и форсунка AdBlue' }, cost: '€480–€950', risk: { en: 'SCR lock-out warning preventing restart', de: 'SCR-Startblockade', ru: 'Блокировка запуска SCR' }, damage: '€1,200–€1,900' },
                { when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' }, action: { en: '48V starter-generator (MHSG) or iMT actuator', de: '48V-Startergenerator (MHSG) / iMT-Aktuator', ru: 'Стартер-генератор 48V или актуатор iMT' }, cost: '€650–€1,350', risk: { en: 'Disabled stop-start / clutch faults', de: 'Ausfall Segeln / Kupplungsfehler', ru: 'Отказ наката / сцепления' }, damage: '€1,800+' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Strong Demand', 'Euro 6d Diesel'], de: ['Sehr gefragt', 'Euro-6d-Diesel'], ru: ['Высокий спрос', 'Euro 6d дизель'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Amazon Grey Metallic', code: 'A5G', hex: '#5d615c', glow: 'rgba(93, 97, 92, 0.24)', isDefault: true },
    { name: 'Polar White', code: 'PYW', hex: '#f2f3f0', glow: 'rgba(242, 243, 240, 0.18)' },
    { name: 'Phantom Black Pearl', code: 'PAE', hex: '#15171c', glow: 'rgba(55, 65, 81, 0.22)' },
    { name: 'Dark Knight Grey', code: 'YG7', hex: '#464b50', glow: 'rgba(70, 75, 80, 0.22)' },
    { name: 'Shimmering Silver', code: 'R2T', hex: '#b9bfc4', glow: 'rgba(185, 191, 196, 0.18)' },
    { name: 'Engine Red', code: 'JHR', hex: '#b51f29', glow: 'rgba(181, 31, 41, 0.22)' },
    { name: 'Silky Bronze', code: 'B6S', hex: '#78695e', glow: 'rgba(120, 105, 94, 0.22)' }
  ],
  engineDates: {
    '1.4-tgdi-140': '01/2017–05/2020',
    '1.5-dpi-110': '06/2020–04/2024',
    '1.0-tgdi-120': '01/2017–04/2024',
    '1.5-tgdi-160': '06/2020–04/2024',
    '1.6-crdi-115': '06/2018–05/2023',
    '1.6-crdi-136': '06/2020–05/2023'
  },
  inDepth: {
    defaultEngineId: '1.4-tgdi-140',
    defaultGroupKey: 'petrol-14t',
    verdict: {
      en: 'The Hyundai i30 (PD) is one of Europe’s **smartest everyday Golf alternatives** — built in Czechia with standard multi-link rear suspension, physical climate controls, and strong reliability. Where newer rivals chased frustrating touch sliders and cost-cut torsion beams, the i30 kept **sensible ergonomics** and an honest, reassuring ride.\n\nThe pre-facelift **1.4 T-GDI (140 PS) manual** hits the sweet spot: smooth 4-cylinder punch, a full **395 L boot**, and zero 48V battery complexity. On 2020–2024 facelift cars, the **1.5 DPI (110 PS)** wins on simplicity while the **1.5 T-GDI 48V (160 PS)** brings brisk pace at the cost of a smaller **357 L boot**.\n\nMain watchouts are the **dry 7-speed DCT** in stop-and-go traffic, scheduled **timing belt changes** on the 1.6 CRDi, and the added **48V starter-generator** complexity on mild-hybrid models. Prioritize a clean **Trend or Prime manual** for effortless, low-stress daily ownership.',
      de: 'Der Hyundai i30 (PD) ist eine der **klügsten Golf-Alternativen** auf dem europäischen Markt — in Tschechien gefertigt, serienmäßig mit Mehrlenker-Hinterachse, echten Tasten und starker Zuverlässigkeit. Während viele Gegner auf nervige Touch-Leisten umstellten, behielt der i30 **logische Bedienung** und ein ruhiges Fahrwerk.\n\nDer Vorfacelift-**1.4 T-GDI (140 PS) Handschalter** trifft genau die Mitte: kultivierte 4-Zylinder-Kraft, voller **395-L-Kofferraum** und ohne 48V-Komplexität. Beim Facelift ab 2020 überzeugt der **1.5 DPI (110 PS)** durch Einfachheit, während der **1.5 T-GDI 48V (160 PS)** flott anschiebt, aber **357 L Kofferraum** kostet.\n\nPrüfpunkte sind das **trockene 7-Gang-DCT** im Dauerstau, der **Zahnriemenwechsel** beim 1.6 CRDi und der **48V-Riemenstartergenerator** bei Mildhybriden. Ein gepflegter **Trend- oder Prime-Handschalter** liefert langfristig den besten Gegenwert.',
      ru: 'Hyundai i30 (PD) — одна из **самых разумных альтернатив Golf** в Европе. Собранный в Чехии, он сохранил независимую многорычажку, физические кнопки климата и спокойный надёжный характер, тогда как многие конкуренты ушли в неудобные сенсоры.\n\nОптимальный выбор — дорестайлинговый **1.4 T-GDI (140 л.с.) на механике**: ровная тяга четырёх цилиндров, полный **багажник 395 л** и отсутствие системы 48V. Среди рестайлингов 2020–2024 гг. **1.5 DPI (110 л.с.)** берёт простотой, а **1.5 T-GDI 48V (160 л.с.)** даёт отличную динамику ценой багажника **357 л**.\n\nГлавные нюансы — **сухой робот 7-DCT** в пробках, регламент **ремня ГРМ** у дизеля 1.6 CRDi и более сложный узел **48V** у мягких гибридов. Лучшая покупка — ухоженный **Trend или Prime на механике**.'
    },
    engineCosts: {
      '1.4-tgdi-140': { group: 'petrol-14t', avgFuelL100: 6.7, fuelPrice: 1.72, tax: 108, ins: 590, service: 265 },
      '1.5-dpi-110': { group: 'petrol-dpi', avgFuelL100: 6.4, fuelPrice: 1.72, tax: 86, ins: 520, service: 220 },
      '1.0-tgdi-120': { group: 'petrol-10t', avgFuelL100: 6.2, fuelPrice: 1.72, tax: 78, ins: 540, service: 245 },
      '1.5-tgdi-160': { group: 'petrol-15t', avgFuelL100: 6.5, fuelPrice: 1.72, tax: 112, ins: 630, service: 285 },
      '1.6-crdi-115': { group: 'diesel-u3', avgFuelL100: 5.0, fuelPrice: 1.64, tax: 198, ins: 620, service: 310 },
      '1.6-crdi-136': { group: 'diesel-u3', avgFuelL100: 4.9, fuelPrice: 1.64, tax: 204, ins: 645, service: 335 }
    },
    groups: {
      'petrol-14t': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Strong Mid-Upper', note: 'Clean suspension & electrics; watch rear brake rust.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Breakdowns', note: 'Non-48V 1.4 T-GDI avoids mild-hybrid starter faults.' },
            { source: 'Owner Survey', value: 'High Satisfaction', note: 'Praised for refinement, physical dials, and warranty peace.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Starkes Mittelfeld', note: 'Gute Fahrwerks- & Elektrikwerte; hintere Bremsen prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Wenig Pannen', note: 'Der 1.4 T-GDI ohne 48V vermeidet Mildhybrid-Ausfälle.' },
            { source: 'Käufer-Feedback', value: 'Hohe Zufriedenheit', note: 'Viel Lob für Laufkultur, Tasten-Cockpit und Garantie.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Крепкая подвеска и электрика; следить за задними дисками.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие поломки', note: '1.4 T-GDI без 48V избавлен от отказов мягкого гибрида.' },
            { source: 'Опрос владельцев', value: 'Высокая оценка', note: 'Хвалят плавность, кнопки и гарантийную историю.' }
          ]
        },
        extendedChecks: {
          en: ['Listen cold for turbo wastegate or chain rattle.', 'Inspect rear brake discs for rust lipping.', 'Test optional 7-DCT uphill creep for clutch judder.'],
          de: ['Kaltstart auf Wastegate- oder Kettenrasseln prüfen.', 'Hintere Bremsscheiben auf Rostrand kontrollieren.', 'Optionales 7-DCT an Steigungen auf Ruckeln testen.'],
          ru: ['Послушайте холодный запуск на звон цепи и турбины.', 'Осмотрите задние диски на коррозию.', 'Проверьте опциональный 7-DCT в подъём.']
        },
        savingsNote: {
          en: 'Combines 4-cylinder punch and a full 395 L boot without 48V battery or timing-belt replacement bills.',
          de: 'Bietet 4-Zylinder-Kraft und volle 395 L Kofferraum ohne 48V-Akku oder Zahnriemenkosten.',
          ru: 'Сочетает 4-цил. динамику и 395 л багажника без затрат на 48V и ремень ГРМ.'
        },
        market: {
          supplyDemand: { en: 'Strong supply of 2017–2020 German Trend/Style hatches.', de: 'Breites Angebot an gepflegten 2017–2020er Trend-/Style-Modellen.', ru: 'Хороший выбор ухоженных машин 2017–2020 гг.' },
          sweetSpot: { en: '2018–2020 Trend manual with <85,000 km (€12,900–€15,600).', de: 'Baujahr 2018–2020 als Trend-Handschalter unter 85 Tkm (12.900–15.600 €).', ru: '2018–2020 г.в. Trend на механике до 85 тыс. км (€12 900–15 600).' },
          outlook3to5yr: { en: 'Very steady resale (~€9,800–€12,200 in 3–5 yrs).', de: 'Sehr stabiler Restwert (ca. 9.800–12.200 € in 3–5 Jahren).', ru: 'Плавное удержание цены (€9 800–12 200).' }
        },
        watchoutExtra: {
          en: ['Check oil filler cap for short-trip fuel odor.', 'Listen for front anti-roll drop-link clunks over speed bumps.'],
          de: ['Öldeckel auf Benzingeruch durch Kurzstrecke prüfen.', 'Vordere Koppelstangen auf Poltern testen.'],
          ru: ['Проверьте запах бензина под крышкой масла.', 'Послушайте передние стойки стабилизатора.']
        }
      },
      'petrol-dpi': {
        stats: {
          en: [
            { source: 'Hardware', value: 'No Turbo / No 48V', note: 'Dual-port injection keeps intake valves clean.' },
            { source: 'Running Costs', value: 'Lowest in i30', note: 'Modest tax, cheap insurance, simple servicing.' },
            { source: 'Trade-off', value: '12.3s Sprint', note: 'Calm commuter rather than fast highway cruiser.' }
          ],
          de: [
            { source: 'Technik', value: 'Ohne Turbo / 48V', note: 'Dual-Port-Einspritzung hält Ventile sauber.' },
            { source: 'Unterhalt', value: 'Günstigster i30', note: 'Niedrige Steuer, günstige Versicherung & Wartung.' },
            { source: 'Kompromiss', value: '12,3 s Sprint', note: 'Ideal für Stadt & Land, gemütlich auf der Autobahn.' }
          ],
          ru: [
            { source: 'Конструкция', value: 'Без турбины и 48V', note: 'Двойной впрыск держит клапаны чистыми.' },
            { source: 'Расходы', value: 'Самый дешёвый', note: 'Минимальный налог, страховка и ТО.' },
            { source: 'Компромисс', value: '12,3 с до 100', note: 'Для спокойного города и пригорода.' }
          ]
        },
        extendedChecks: {
          en: ['Confirm annual oil-change history.', 'Inspect rear brake discs for light-use rust.', 'Check facelift LED headlamp alignment.'],
          de: ['Jährliche Ölwechsel im Scheckheft prüfen.', 'Hintere Bremsscheiben auf Rost kontrollieren.', 'Einstellung der LED-Scheinwerfer kurz checken.'],
          ru: ['Сверьте ежегодные замены масла.', 'Проверьте задние тормозные диски.', 'Оцените свет LED-фар.']
        },
        savingsNote: {
          en: 'Avoids every expensive modern fault item (turbo, DPF, 48V, dual-mass flywheel, DCT).',
          de: 'Vermeidet sämtliche teuren Risiko-Bauteile (Turbo, DPF, 48V, ZMS, DCT).',
          ru: 'Исключает все дорогие узлы (турбину, DPF, 48V, ДММ и робот DCT).'
        },
        market: {
          supplyDemand: { en: 'Scarce but prized by reliability-focused private buyers.', de: 'Beliebt bei sicherheitsbewussten Privatkäufern.', ru: 'Ценится покупателями, ищущими простоту.' },
          sweetSpot: { en: '2021–2023 Select/Trend with <50,000 km (€14,200–€17,200).', de: 'Baujahr 2021–2023 unter 50 Tkm (14.200–17.200 €).', ru: '2021–2023 г.в. до 50 тыс. км (€14 200–17 200).' },
          outlook3to5yr: { en: 'Strong floor (~€11,200–€13,500 in 3–5 yrs).', de: 'Sehr stabil (ca. 11.200–13.500 € in 3–5 Jahren).', ru: 'Высокий остаток (€11 200–13 500).' }
        },
        watchoutExtra: {
          en: ['Verify clutch bite point on city-commuter cars.', 'Test infotainment Bluetooth/CarPlay stability.'],
          de: ['Kupplungsschleifpunkt bei Stadtfahrzeugen prüfen.', 'Infotainment kurz auf stabile Verbindung testen.'],
          ru: ['Проверьте сцепление на городских машинах.', 'Проверьте работу мультимедиа.']
        }
      },
      'petrol-10t': {
        stats: {
          en: [
            { source: 'Economy', value: '5.8–6.6 L/100km', note: 'Lowest fuel bill among non-48V petrols.' },
            { source: 'Tax Tier', value: '1.0L Displacement', note: 'Cheapest German annual road tax in the lineup.' },
            { source: 'Reliability', value: 'Chain-Driven', note: 'Avoids wet-belt issues seen on rival 1.0–1.2 engines.' }
          ],
          de: [
            { source: 'Verbrauch', value: '5,8–6,6 L/100km', note: 'Sparsamster Benziner ohne 48V-System.' },
            { source: 'Steuerklasse', value: '1.0L Hubraum', note: 'Günstigste Kfz-Steuer der gesamten Baureihe.' },
            { source: 'Zuverlässigkeit', value: 'Steuerkette', note: 'Kein Ölbad-Zahnriemen-Risiko wie bei manchem Gegner.' }
          ],
          ru: [
            { source: 'Расход', value: '5,8–6,6 л/100 км', note: 'Самый экономичный бензин без 48V.' },
            { source: 'Налог', value: 'Объём 1.0 л', note: 'Минимальная ставка в линейке.' },
            { source: 'Надёжность', value: 'Цепь ГРМ', note: 'Нет проблемного «мокрого» ремня.' }
          ]
        },
        extendedChecks: {
          en: ['Check oil filler cap for fuel smell.', 'Listen for smooth cold-start chain quietness.', 'Test optional 7-DCT on a gentle incline.'],
          de: ['Öldeckel auf Benzingeruch prüfen.', 'Kaltstart auf ruhigen Kettenlauf hören.', 'Optionales 7-DCT am Berg testen.'],
          ru: ['Проверьте запах бензина под крышкой масла.', 'Послушайте холодный запуск цепи.', 'Проверьте 7-DCT в подъём.']
        },
        savingsNote: {
          en: 'Combines low tax, 5.8–6.6 L/100km fuel spend, and full 395 L boot space.',
          de: 'Kombiniert niedrige Steuer, sparsamen Verbrauch und volle 395 L Kofferraum.',
          ru: 'Сочетает низкий налог, экономичность и полный багажник 395 л.'
        },
        market: {
          supplyDemand: { en: 'Highest-volume petrol i30 across Europe.', de: 'Volumenstärkster Benzin-i30 auf dem Gebrauchtmarkt.', ru: 'Самый массовый бензиновый i30.' },
          sweetSpot: { en: '2019–2022 Trend manual with <70,000 km (€13,500–€16,400).', de: 'Baujahr 2019–2022 als Trend-Schalter unter 70 Tkm (13.500–16.400 €).', ru: '2019–2022 г.в. Trend на механике до 70 тыс. км (€13 500–16 400).' },
          outlook3to5yr: { en: 'Gradual depreciation (~€10,200–€12,600 in 3–5 yrs).', de: 'Ruhiger Wertverlauf (ca. 10.200–12.600 € in 3–5 Jahren).', ru: 'Плавный спад (€10 200–12 600).' }
        },
        watchoutExtra: {
          en: ['Verify short 10–12k km oil intervals on city cars.', 'Check rear brake disc corrosion.'],
          de: ['Kurze Ölwechsel auf Kurzstrecke belegen lassen.', 'Hintere Bremsscheiben auf Rost prüfen.'],
          ru: ['Проверьте короткие интервалы замены масла.', 'Осмотрите задние диски.']
        }
      },
      'petrol-15t': {
        stats: {
          en: [
            { source: 'Performance', value: '8.4s / 210 km/h', note: 'Fastest non-N i30 with strong 253 Nm midrange.' },
            { source: 'Boot Trade-off', value: '357 L / 1,263 L', note: '48V battery raises floor vs 395 L non-hybrid.' },
            { source: 'Technology', value: '48V MHEV + CVVD', note: 'Engine-off coasting works cleanly on motorways.' }
          ],
          de: [
            { source: 'Leistung', value: '8,4s / 210 km/h', note: 'Schnellster Non-N-i30 mit kräftigen 253 Nm.' },
            { source: 'Kofferraum', value: '357 L / 1.263 L', note: '48V-Akku hebt den Ladeboden leicht an.' },
            { source: 'Technik', value: '48V MHEV + CVVD', note: 'Segelbetrieb spart auf der Autobahn spürbar.' }
          ],
          ru: [
            { source: 'Динамика', value: '8,4с / 210 км/ч', note: 'Самый быстрый не-N i30 с тягой 253 Н·м.' },
            { source: 'Багажник', value: '357 / 1 263 л', note: 'Батарея 48V поднимает пол.' },
            { source: 'Технологии', value: '48V MHEV + CVVD', note: 'Режим наката с отключением ДВС.' }
          ]
        },
        extendedChecks: {
          en: ['Test 48V engine-off coasting restart smoothness.', 'Inspect 48V starter-generator belt condition.', 'Confirm remaining factory 5-year warranty if applicable.'],
          de: ['Übergang beim 48V-Segeln und Neustart testen.', 'Zustand des 48V-Riemens kontrollieren.', 'Eventuelle Restlaufzeit der 5-Jahres-Garantie prüfen.'],
          ru: ['Проверьте плавность перезапуска в режиме 48V.', 'Осмотрите приводной ремень 48V.', 'Уточните остаток гарантии.']
        },
        savingsNote: {
          en: 'Delivers hot-hatch-adjacent everyday punch with much lower insurance than the i30 N.',
          de: 'Viel Alltagsdruck bei deutlich günstigerer Versicherung als ein i30 N.',
          ru: 'Отличная динамика без дорогой страховки i30 N.'
        },
        market: {
          supplyDemand: { en: 'Sought-after late facelift trim; N Line and Prime command premiums.', de: 'Beliebtes Facelift-Topmodell, besonders als N Line oder Prime.', ru: 'Популярный рестайлинг, особенно в Prime и N Line.' },
          sweetSpot: { en: '2021–2023 Trend/Prime 6-iMT with <55,000 km (€17,500–€21,200).', de: 'Baujahr 2021–2023 unter 55 Tkm (17.500–21.200 €).', ru: '2021–2023 г.в. до 55 тыс. км (€17 500–21 200).' },
          outlook3to5yr: { en: 'Firm residual (~€13,200–€16,200 in 3–5 yrs).', de: 'Starker Restwert (ca. 13.200–16.200 € in 3–5 Jahren).', ru: 'Крепкий остаток (€13 200–16 200).' }
        },
        watchoutExtra: {
          en: ['Check digital cluster for any 48V charging alerts.', 'Test optional 7-DCT uphill creep.'],
          de: ['Digitaltacho auf 48V-Meldungen kontrollieren.', 'Optionales 7-DCT an Steigungen testen.'],
          ru: ['Проверьте приборку на ошибки 48V.', 'Проверьте 7-DCT в подъём.']
        }
      },
      'diesel-u3': {
        stats: {
          en: [
            { source: 'Economy', value: '4.5–5.4 L/100km', note: 'Best highway range in the entire i30 range (~1,000 km).' },
            { source: 'Emissions', value: 'Euro 6d-TEMP / 6d', note: 'SCR/AdBlue keeps city-zone access open.' },
            { source: 'Key Service', value: 'Timing Belt Kit', note: 'Change every 120,000 km or 6–8 years.' }
          ],
          de: [
            { source: 'Verbrauch', value: '4,5–5,4 L/100km', note: 'Größte Langstrecken-Reichweite im i30 (~1.000 km).' },
            { source: 'Abgasnorm', value: 'Euro 6d-TEMP / 6d', note: 'SCR/AdBlue sichert Zugang zu Umweltzonen.' },
            { source: 'Pflichtservice', value: 'Zahnriemen-Kit', note: 'Wechsel alle 120.000 km oder 6–8 Jahre.' }
          ],
          ru: [
            { source: 'Расход', value: '4,5–5,4 л/100 км', note: 'Лучший запас хода по трассе (~1 000 км).' },
            { source: 'Эко-норма', value: 'Euro 6d-TEMP / 6d', note: 'Система AdBlue для европейских эко-зон.' },
            { source: 'Важное ТО', value: 'Ремень ГРМ', note: 'Замена каждые 120 тыс. км или 6–8 лет.' }
          ]
        },
        extendedChecks: {
          en: ['Verify timing belt & water pump replacement near 120,000 km.', 'Check dashboard for AdBlue or 48V warnings.', 'Test optional 7-DCT uphill creep.'],
          de: ['Ab 120.000 km den Zahnriemenwechsel nachweisen lassen.', 'Tacho auf AdBlue- oder 48V-Warnungen prüfen.', 'Optionales 7-DCT am Berg testen.'],
          ru: ['Подтвердите замену ремня ГРМ ближе к 120 тыс. км.', 'Проверьте отсутствие ошибок AdBlue и 48V.', 'Проверьте 7-DCT при старте в горку.']
        },
        savingsNote: {
          en: 'Huge fuel savings for commuters covering 25,000+ km/year on European motorways.',
          de: 'Starkes Sparpotenzial für Vielfahrer ab etwa 25.000 km Jahresfahrleistung.',
          ru: 'Отличная экономия для пробегов свыше 25 тыс. км в год по трассе.'
        },
        market: {
          supplyDemand: { en: 'Moderate supply of clean Euro 6d ex-lease hatchbacks.', de: 'Gute Auswahl an Euro-6d-Leasingrückläufern.', ru: 'Умеренный выбор свежих дизельных хэтчей.' },
          sweetSpot: { en: '2019–2022 115 PS manual (no 48V) with <95,000 km (€12,800–€15,800).', de: '2019–2022 als 115-PS-Schalter ohne 48V unter 95 Tkm (12.800–15.800 €).', ru: '2019–2022 г.в. 115 л.с. на механике без 48V (€12 800–15 800).' },
          outlook3to5yr: { en: 'Resilient late-diesel demand (~€9,500–€12,200 in 3–5 yrs).', de: 'Stabil dank Euro 6d (ca. 9.500–12.200 € in 3–5 Jahren).', ru: 'Устойчивый спрос (€9 500–12 200).' }
        },
        watchoutExtra: {
          en: ['Inspect AdBlue filler neck for white crystallization.', 'Avoid cars driven mostly on short city trips.'],
          de: ['AdBlue-Stutzen auf weiße Kristalle kontrollieren.', 'Reine Kurzstrecken-Diesel meiden.'],
          ru: ['Осмотрите горловину AdBlue на налёт.', 'Избегайте чисто городских экземпляров.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: 'First Facelift Upgrades (2020–2024)', de: 'Facelift-Upgrades (2020–2024)', ru: 'Обновления рестайлинга (2020–2024)' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'pure',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Pure', de: 'Pure', ru: 'Pure' },
          delta: { en: '-€1,800 – €2,500', de: '-1.800 – 2.500 €', ru: '-€1 800 – €2 500' },
          isSweetSpot: false,
          summary: { en: 'Manual AC, steel wheels, SmartSense AEB & lane keep.', de: 'Manuelle Klima, Stahlfelgen, Notbrems- & Spurhalteassistent.', ru: 'Кондиционер, стальные диски, AEB и удержание в полосе.' },
          highlights: { en: ['7 Airbags & AEB', 'Lane Keep Assist'], de: ['7 Airbags & Notbrems', 'Spurhalteassistent'], ru: ['7 подушек и AEB', 'Удержание в полосе'] }
        },
        {
          id: 'select',
          tierClass: 'tier-3',
          tier: { en: 'Mid', de: 'Mitte', ru: 'Средняя' },
          name: { en: 'Select', de: 'Select', ru: 'Select' },
          delta: { en: '-€700 – €1,100', de: '-700 – 1.100 €', ru: '-€700 – €1 100' },
          isSweetSpot: false,
          summary: { en: 'Adds 16" alloys, cruise control, 8" display & rear sensors.', de: 'Ergänzt 16"-Alus, Tempomat, 8"-Display & Parksensoren hinten.', ru: 'Добавляет диски 16", круиз, экран 8" и парктроники.' },
          highlights: { en: ['8" Touch Display', 'Rear Parking Sensors'], de: ['8"-Touchdisplay', 'Parksensoren hinten'], ru: ['Экран 8"', 'Задние парктроники'] }
        },
        {
          id: 'trend',
          tierClass: 'tier-5',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Trend', de: 'Trend', ru: 'Trend' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Sweet spot: dual-zone climate, rear camera, heated seats & steering wheel.', de: 'Preis-Leistungs-Sieger: Klimaautomatik, Rückfahrkamera, Sitz- & Lenkradheizung.', ru: 'Лучший выбор: климат-контроль, камера, подогрев сидений и руля.' },
          highlights: { en: ['Dual-Zone Climate', 'Rear Camera', 'Heated Seats & Wheel'], de: ['Klimaautomatik', 'Rückfahrkamera', 'Sitz-/Lenkradheizung'], ru: ['Климат-контроль', 'Камера', 'Подогрев сидений и руля'] }
        },
        {
          id: 'n-line',
          tierClass: 'tier-7',
          tier: { en: 'Sporty Look', de: 'Sport-Optik', ru: 'Спорт-стиль' },
          name: { en: 'N Line', de: 'N Line', ru: 'N Line' },
          delta: { en: '+€1,100 – €1,700', de: '+1.100 – 1.700 €', ru: '+€1 100 – €1 700' },
          isSweetSpot: false,
          summary: { en: 'N-style bumpers, 17–18" alloys, sport seats & tighter suspension.', de: 'N-Optik-Stoßfänger, 17–18"-Felgen, Sportsitze & strafferes Fahrwerk.', ru: 'Спорт-обвес N Line, диски 17–18", спортивные кресла.' },
          highlights: { en: ['N Line Body Kit', 'Sport Seats'], de: ['N-Line-Optikpaket', 'Sportsitze'], ru: ['Обвес N Line', 'Спорт-сиденья'] }
        },
        {
          id: 'prime',
          tierClass: 'tier-9',
          tier: { en: 'Flagship', de: 'Topmodell', ru: 'Флагман' },
          name: { en: 'Prime', de: 'Prime', ru: 'Prime' },
          delta: { en: '+€1,700 – €2,500', de: '+1.700 – 2.500 €', ru: '+€1 700 – €2 500' },
          isSweetSpot: false,
          summary: { en: 'Full-LED V-DRLs, 10.25" nav, digital cluster, keyless & leather/alcantara.', de: 'Voll-LED-Scheinwerfer, 10,25"-Navi, Digitaltacho, Keyless & Teilleder.', ru: 'LED-фары, экран 10,25", цифровая приборка, Keyless и комбинированный салон.' },
          highlights: { en: ['Full-LED Headlights', '10.25" Nav & Digital', 'Keyless Entry'], de: ['Voll-LED-Licht', '10,25"-Navi & Digital', 'Keyless'], ru: ['LED-оптика', 'Экран 10,25"', 'Бесключевой доступ'] }
        }
      ],
      matrix: [
        { feature: { en: 'SmartSense AEB & LKA', de: 'Notbrems & Spurhalte', ru: 'AEB и удержание в полосе' }, vals: ['std', 'std', 'std', 'std', 'std'] },
        { feature: { en: '16–17" Alloy Wheels', de: 'Alufelgen 16–17"', ru: 'Литые диски 16–17"' }, vals: ['no', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Dual-Zone Climate', de: '2-Zonen-Klimaautomatik', ru: '2-зонный климат' }, vals: ['no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Rear View Camera', de: 'Rückfahrkamera', ru: 'Камера заднего вида' }, vals: ['no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Heated Seats & Wheel', de: 'Sitz- & Lenkradheizung', ru: 'Подогрев сидений и руля' }, vals: ['no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Full-LED Headlights', de: 'Voll-LED-Scheinwerfer', ru: 'Полные LED-фары' }, vals: ['no', 'no', 'opt', 'std', 'std'] },
        { feature: { en: '10.25" Nav & Digital Cluster', de: '10,25"-Navi & Digitaltacho', ru: 'Экран 10,25" и цифр. приборка' }, vals: ['no', 'no', 'opt', 'opt', 'std'] },
        { feature: { en: 'Keyless Entry & Start', de: 'Keyless-System', ru: 'Бесключевой доступ' }, vals: ['no', 'no', 'no', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: ['Clean physical climate dials and heated-seat buttons make everyday use effortless.', 'Facelift 10.25" widescreen navigation and 7" digital cluster modernized the cabin significantly.'],
        de: ['Echte Klimadrehregler und Sitzheizungs-Tasten sorgen für blinde Bedienung.', 'Facelift-Navi (10,25") und Digitaltacho (7") werten das Cockpit deutlich auf.'],
        ru: ['Физические крутилки климата и кнопки подогрева очень удобны в дороге.', 'Рестайлинговые экраны 10,25" и 7" заметно освежили интерьер.']
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Near-silent idle on the 4-cylinder 1.4/1.5 engines; mild 3-cylinder thrum on the 1.0 T-GDI.',
          de: 'Flüsterleiser Leerlauf bei den 4-Zylindern; leichtes Brummen beim 1.0-Dreizylinder.',
          ru: 'Очень тихий холостой ход у 4 цилиндров; лёгкий рокот у 1.0 T-GDI.'
        },
        diesel: {
          en: 'Refined aluminum-block diesel hushes down cleanly once at motorway cruising speed.',
          de: 'Der moderne Alu-Diesel läuft bei Autobahntempo angenehm ruhig und kultiviert.',
          ru: 'Современный алюминиевый дизель тихо работает на трассовых скоростях.'
        }
      },
      faceliftUpgrades: {
        en: ['2020 First Facelift brought the wider 3D cascading grille, V-shaped LED DRLs and taillights, refreshed bumpers, and 17" two-tone alloys.', 'Introduced 48V mild-hybrid powertrains (1.0/1.5 T-GDI, 1.6 CRDi), 1.5 DPI NA, 10.25" infotainment, and Bluelink connected services.'],
        de: ['Das erste Facelift 2020 brachte den breiteren 3D-Kaskadengrill, V-förmige LED-Tagfahrlichter und -Rückleuchten sowie neue Stoßfänger.', 'Dazu kamen 48V-Mildhybride (1.0/1.5 T-GDI, 1.6 CRDi), der 1.5 DPI Sauger, 10,25"-Navi und Bluelink.'],
        ru: ['Первый рестайлинг 2020 г. принёс 3D-решётку, V-образные LED-ДХО и фонари, новые бамперы и диски 17".', 'Появились мягкие гибриды 48V (1.0/1.5 T-GDI, 1.6 CRDi), атмосферник 1.5 DPI и экран 10,25".']
      }
    }
  }
});
