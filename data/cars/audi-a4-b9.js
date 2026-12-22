// AutoDuel Vehicle Data — Audi A4 (B9) (2015–2024)
// Avant-focused European lineup (18 engines, no S4/RS4). Longitudinal MLB Evo platform.
registerAutoDuelVehicle({
  roster: {
    id: 'audi-a4-b9',
    number: '34',
    carType: 'sedan',
    gridOrder: 34,
    gridLabel: 'Audi A4 (B9)',
    yearMake: '2015–2024 AUDI',
    shortTitle: 'A4 (B9)',
    fullName: '2015–2024 Audi A4 (B9)',
    rarityClass: 'rarity-epic',
    rarityLabel: { en: 'EXECUTIVE ALL-ROUNDER', de: 'PREMIUM-ALLROUNDER', ru: 'ПРЕМИУМ-УНИВЕРСАЛ' },
    drivetrain: 'FWD',
    image: 'assets/audi-a4-b9.webp',
    defaultEngineId: '2.0-tdi-190',
    productionSite: {
      country: 'DE',
      en: 'Germany (Ingolstadt / Neckarsulm)',
      de: 'Deutschland (Ingolstadt / Neckarsulm)',
      ru: 'Германия (Ингольштадт / Неккарзульм)'
    },

    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecMod',
      rideTuning: {
        en: 'Composed 5-Link Aluminum MLB Evo',
        de: 'Souveränes 5-Lenker-Alufahrwerk (MLB Evo)',
        ru: 'Собранная 5-рычажная подвеска MLB Evo'
      },
      highwayNoise: {
        en: '~65 dB · Quiet Acoustic Cabin',
        de: '~65 dB · Sehr leiser Innenraum',
        ru: '~65 дБ · Очень тихий салон'
      },
      cabinMaterials: {
        en: 'Soft-Touch Dash · Brushed Aluminum Trim',
        de: 'Soft-Touch-Cockpit · Gebürstetes Aluminium',
        ru: 'Мягкий пластик · Шлифованный алюминий'
      },
      controls: {
        en: 'MMI Rotary Dial (pre-FL) / Touch (FL)',
        de: 'MMI-Drehdrücksteller (VFL) / Touch (FL)',
        ru: 'Шайба MMI (дорест.) / Экран MIB3 (рест.)'
      },
      turningCircle: '11.6 m',
      visibility: {
        en: 'Clear Front · Thick D-Pillars (Avant)',
        de: 'Gute Frontsicht · Breite D-Säulen (Avant)',
        ru: 'Хороший обзор вперёд · Широкие стойки D'
      },
      euroNcap: '★★★★★ (2015)',
      safetyTech: {
        en: '✓ ESP · ✓ 6 Airbags · ✓ Pre Sense City',
        de: '✓ ESP · ✓ 6 Airbags · ✓ Pre Sense City',
        ru: '✓ ESP · ✓ 6 подушек · ✓ Pre Sense City'
      },
      rearRoom: {
        en: 'Generous Legroom · Tall Centre Tunnel',
        de: 'Gute Beinfreiheit · Hoher Mitteltunnel',
        ru: 'Хороший запас в ногах · Высокий тоннель'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Wide Rear Doors',
        de: '✓ 2× ISOFIX · Weiter Einstieg hinten',
        ru: '✓ 2× ISOFIX · Широкий задний проём'
      },
      bootVolume: '495 L / 1,495 L',
      seatUtility: {
        en: '40/20/40 Split-Fold · Electric Cover',
        de: '40/20/40 teilbar · Elektrisches Rollo',
        ru: 'Спинка 40/20/40 · Электрошторка'
      },
      payloadRoof: '545 kg · 90 kg Roof',
      gearbox: '@manual6',
      clutchDmf: '@clutchDmf',
      driveline: 'FWD · Open Diff',
      chassisFeel: {
        en: 'Planted & Precise MLB Evo Balance',
        de: 'Satt & präzise dank MLB-Evo-Achse',
        ru: 'Уверенный и точный баланс MLB Evo'
      },
      tractionDiff: {
        en: 'FWD · Electronic Traction Control',
        de: 'FWD · Elektronische Traktionskontrolle',
        ru: 'FWD · Электронная антипробуксовка'
      },
      braking1000: '~34.2 m',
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
                en: 'Audi 0CS / 0DJ 6-Speed Longitudinal Manual',
                de: 'Audi 0CS / 0DJ 6-Gang-Längs-Schaltgetriebe',
                ru: 'Audi 0CS / 0DJ 6-ст. продольная МКПП'
              }
            },
            {
              k: 'gearsStages',
              v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' }
            },
            {
              k: 'fluidService',
              v: {
                en: '75W Gear Oil (~100,000–120,000 km)',
                de: '75W Getriebeöl (~100.000–120.000 km)',
                ru: 'Масло 75W (~100–120 тыс. км)'
              }
            }
          ],
          note: {
            en: 'Clean-shifting longitudinal manual paired with a dual-mass flywheel for low motorway RPM.',
            de: 'Präzises Längs-Schaltgetriebe mit Zweimassenschwungrad für niedrige Autobahndrehzahlen.',
            ru: 'Чёткая продольная механика с двухмассовым маховиком для тихой езды по трассе.'
          }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: {
        rustProtection: {
          specs: [
            { k: 'bodyProtection', v: { en: 'Fully Galvanized Steel + Aluminum Hybrid Shell', de: 'Vollverzinkter Stahl-Aluminium-Hybridaufbau', ru: 'Полностью оцинкованная сталь + алюминий' } },
            { k: 'underbody', v: { en: 'Full Aerodynamic Underbody Cladding', de: 'Vollflächige Unterbodenverkleidung', ru: 'Полная аэродинамическая защита днища' } },
            { k: 'rustWarranty', v: { en: '12 Years Anti-Perforation', de: '12 Jahre Durchrostungsgarantie', ru: '12 лет от сквозной коррозии' } }
          ],
          note: {
            en: 'Excellent corrosion protection; inspect rear subframe bolts and aluminum suspension mounts on heavily salted roads.',
            de: 'Exzellenter Rostschutz; bei Streusalzbetrieb Hinterachsschrauben und Alu-Querlenker prüfen.',
            ru: 'Отличная защита от коррозии; на зимних дорогах стоит осмотреть болты подрамника и алюминиевые рычаги.'
          }
        },
        suspensionWear: {
          specs: [
            { k: 'frontAxle', v: { en: '5-Link Aluminum Multi-Link', de: '5-Lenker-Aluminium-Vorderachse', ru: '5-рычажная алюминиевая передняя ось' } },
            { k: 'rearAxle', v: { en: '5-Link Aluminum Multi-Link', de: '5-Lenker-Aluminium-Hinterachse', ru: '5-рычажная алюминиевая задняя ось' } },
            { k: 'wearComplexity', v: { en: 'Higher (Multiple Ball Joints & Bushes)', de: 'Höher (Viele Alu-Lenker & Lager)', ru: 'Выше среднего (много рычагов и сайлентблоков)' } }
          ],
          note: {
            en: 'Upper front control arm bushes typically need refreshing between 120,000 and 160,000 km.',
            de: 'Obere vordere Querlenkerbuchsen zeigen meist zwischen 120.000 und 160.000 km Spiel.',
            ru: 'Сайлентблоки верхних передних рычагов обычно требуют замены к 120–160 тыс. км.'
          }
        }
      },
      electronicsReliability: {
        starterAlternator: {
          specs: [
            { k: 'startingSystem', v: { en: '12V Starter (12V/48V Belt-ISG on MHEV)', de: '12V-Anlasser (12V/48V-Riemen-ISG bei MHEV)', ru: '12В стартер (ISG 12В/48В на MHEV)' } },
            { k: 'chargingSystem', v: { en: 'Smart Alternator / DC-DC Converter', de: 'Intelligente Lima / DC-DC-Wandler', ru: 'Умный генератор / DC-DC преобразователь' } },
            { k: 'auxBattery', v: { en: 'AGM 12V Battery (Boot Floor)', de: 'AGM-12V-Batterie (Kofferraumboden)', ru: 'AGM АКБ 12В (под полом багажника)' } }
          ],
          note: {
            en: 'MHEV models add mild-hybrid belt starter-generators; verify smooth start-stop restarts on test drives.',
            de: 'MHEV-Versionen nutzen einen Riemenstartergenerator; sanfte Start-Stopp-Vorgänge testen.',
            ru: 'На версиях MHEV установлен ременной стартер-генератор — проверьте плавность старт-стоп.'
          }
        },
        electronicsRisk: {
          specs: [
            { k: 'elecArch', v: { en: 'MLB Evo FlexRay / CAN Bus', de: 'MLB-Evo FlexRay- / CAN-Bordnetz', ru: 'Шина MLB Evo FlexRay / CAN' } },
            { k: 'powerSteering', v: { en: 'Electromechanical Rack (EPS)', de: 'Elektromechanische Lenkung (EPS)', ru: 'Электроусилитель руля (EPS)' } },
            { k: 'highRiskModules', v: { en: 'MMI / MIB3, Radar Sensors, Matrix LED', de: 'MMI / MIB3, Radarsensoren, Matrix-LED', ru: 'MMI / MIB3, радары, фары Matrix LED' } }
          ],
          note: {
            en: 'Generally robust, though Virtual Cockpit, Pre Sense radar calibration, and panoramic roof drains warrant checks.',
            de: 'Grundsolide, jedoch Virtual Cockpit, Radarkalibrierung und Schiebedach-Abläufe prüfen.',
            ru: 'В целом надёжна, но проверьте Virtual Cockpit, калибровку радаров и дренажи панорамной крыши.'
          }
        }
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: '5-Link Comfort / Sport / Adaptive Dampers', de: '5-Lenker Komfort / Sportfahrwerk / Dämpferregelung', ru: '5-рычажка: комфорт / спорт / адаптивные амортизаторы' } }],
          note: {
            en: 'One of the smoothest long-distance chassis in its segment; S-Line sport suspension is noticeably firmer on 19" wheels.',
            de: 'Eines der souveränsten Langstrecken-Fahrwerke der Klasse; S-Line-Sportfahrwerk mit 19 Zoll spürbar straffer.',
            ru: 'Одно из самых комфортных шасси для трассы в классе; подвеска S-Line на 19-дюймовых дисках заметно жёстче.'
          }
        },
        highwayNoise: {
          specs: [
            { k: 'cabinNoise130', v: { en: '~65 dB(A) at 130 km/h', de: '~65 dB(A) bei 130 km/h', ru: '~65 дБ(А) при 130 км/ч' } },
            { k: 'acousticGlass', v: { en: 'Optional Double-Glazed Front Windows', de: 'Optionales Akustikglas vorn', ru: 'Опциональные двойные передние стёкла' } }
          ],
          note: {
            en: 'Class-leading motorway quietness, especially on examples fitted with factory acoustic side glass.',
            de: 'Klassenbestes Autobahntempo-Geräuschniveau, besonders mit optionalem Akustikglas vorn.',
            ru: 'Лидирующая тишина на трассе в классе, особенно с заводским акустическим остеклением.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Soft-Touch Dash · Real Aluminum / Oak Inlays', de: 'Soft-Touch-Armaturenbrett · Alu- / Eichen-Dekor', ru: 'Мягкая панель · Вставки алюминий / дуб' } },
            { k: 'buildFit', v: { en: 'Tight Panel Gaps · Low Rattle Rate', de: 'Sehr enge Spaltmaße · Kaum Klappern', ru: 'Точная подгонка · Минимум сверчков' } }
          ],
          note: {
            en: 'Benchmark tactile switchgear quality for the D-segment; check S-Line seat bolsters for entry wear.',
            de: 'Maßstab bei Haptik und Spaltmaßen in der Mittelklasse; S-Line-Sitzwangen auf Abnutzung prüfen.',
            ru: 'Эталон качества материалов и сборки в классе D; осмотрите боковины сидений S-Line.'
          }
        },
        controls: {
          specs: [{ k: 'climateUi', v: { en: 'Physical Tri-Zone Climate + MMI Dial (pre-FL) / Touch (FL)', de: 'Echte Klima-Tasten + MMI-Rad (VFL) / Touch (FL)', ru: 'Физ. блок климата + шайба MMI (дорест.) / тач (рест.)' } }],
          note: {
            en: 'Pre-facelift retains the loved rotary MMI controller; 2019+ facelift moves to a 10.1" MIB3 touchscreen.',
            de: 'Vorfacelift bietet den beliebten Dreh-Drücksteller; ab Facelift 2019 mit 10,1"-MIB3-Touchscreen.',
            ru: 'Дорестайлинг сохраняет удобную шайбу MMI; рестайлинг 2019+ перешёл на 10,1" экран MIB3.'
          }
        }
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [{ k: 'turningDiam', v: '11.6 m' }, { k: 'bodyDimensions', v: '4,762 × 1,847 mm' }],
          note: { en: 'Predictable midsize footprint; noticeably wider turning circle than compact hatchbacks.', de: 'Typischer Mittelklasse-Wendekreis; merklich größer als bei Kompaktwagen.', ru: 'Типичный радиус разворота для класса D; заметно больше, чем у компактных хэтчбеков.' }
        },
        visibility: {
          specs: [
            { k: 'sightlines', v: { en: 'Clear Front · Sloped Avant D-Pillars', de: 'Gute Sicht vorn · Schräge Avant-D-Säule', ru: 'Хороший обзор вперёд · Скошенные стойки D' } },
            { k: 'parkingAids', v: { en: 'Front/Rear Sensors + Optional 360° Camera', de: 'PDC vorn/hinten + optionale 360°-Kamera', ru: 'Парктроники + опциональные камеры 360°' } }
          ],
          note: { en: 'Reversing camera or 360° top-view strongly recommended in tight urban garages.', de: 'Rückfahr- oder 360°-Kamera für enge Tiefgaragen sehr empfehlenswert.', ru: 'Камера заднего вида или круговой обзор сильно облегчают парковку в городе.' }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [{ k: 'ncapOverall', v: '★★★★★ (2015)' }, { k: 'airbagsCount', v: { en: '6 Airbags (8 Optional)', de: '6 Airbags (8 optional)', ru: '6 подушек (8 опц.)' } }],
          note: { en: 'Strong crash cell with standard Pre Sense City autonomous emergency braking.', de: 'Sehr stabile Sicherheitszelle mit serienmäßigem Pre Sense City Notbremsassistenten.', ru: 'Высокая пассивная безопасность и серийное автоторможение Pre Sense City.' }
        },
        safetyTech: {
          specs: [{ k: 'activeAssists', v: { en: '✓ ESP · ✓ Pre Sense City · Optional ACC / Lane', de: '✓ ESP · ✓ Pre Sense City · Opt. ACC / Spurhalte', ru: '✓ ESP · ✓ Pre Sense City · Опц. ACC / удержание' } }],
          note: { en: 'Verify radar calibration after any windshield replacement or front bumper repair.', de: 'Nach Scheibentausch oder Frontreparatur Radar-/Kamerakalibrierung prüfen.', ru: 'Проверяйте калибровку радаров после замены стекла или ремонта бампера.' }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [{ k: 'wheelbase', v: '2,820 mm' }, { k: 'rearLegHead', v: { en: 'Comfortable for 4 Adults · Tall Tunnel', de: 'Bequem für 4 Erwachsene · Hoher Tunnel', ru: 'Удобно для 4 взрослых · Высокий тоннель' } }],
          note: { en: 'Generous outer rear seats, but the prominent longitudinal drivetrain tunnel limits middle-seat comfort.', de: 'Großzügige äußere Fondsitze, der hohe Mitteltunnel schränkt den Mittelplatz aber ein.', ru: 'Просторные крайние места сзади, но высокий тоннель мешает третьему пассажиру.' }
        },
        isofixEntry: {
          specs: [{ k: 'isofixAccess', v: { en: '✓ 2× Rear ISOFIX + Optional Front ISOFIX', de: '✓ 2× ISOFIX hinten + opt. Beifahrer-ISOFIX', ru: '✓ 2× ISOFIX сзади + опц. спереди' } }],
          note: { en: 'Wide rear door openings make installing bulky child seats straightforward.', de: 'Weit öffnende Fondtüren erleichtern die Montage großer Kindersitze.', ru: 'Широкий проём задних дверей упрощает установку детских кресел.' }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '495 L / 1,495 L (Avant)' }],
          note: { en: 'Avant offers a practical 495–1,495 L bay (Limousine: 460 / 965 L).', de: 'Der Avant bietet 495–1.495 L Kofferraum (Limousine: 460 / 965 L).', ru: 'Универсал Avant предлагает 495–1 495 л багажника (седан: 460 / 965 л).' }
        },
        seatUtility: {
          specs: [{ k: 'foldingMech', v: { en: '40/20/40 Split-Fold · Power Tailgate', de: '40/20/40 geteilt · Elektr. Heckklappe', ru: 'Складывание 40/20/40 · Электропривод крышки' } }],
          note: { en: 'Standard electric luggage cover rises automatically with the tailgate on Avant models.', de: 'Elektrisches Laderaumrollo fährt beim Avant automatisch mit der Heckklappe hoch.', ru: 'На Avant электрошторка автоматически поднимается вместе с пятой дверью.' }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [{ k: 'maxPayload', v: '545 kg' }, { k: 'roofLoad', v: '90 kg' }],
          note: { en: 'Generous roof load (90 kg) suits ski boxes and rooftop tents.', de: 'Hohe Dachlast (90 kg) ideal für Dachboxen und Fahrradträger.', ru: 'Высокая нагрузка на крышу (90 кг) отлично подходит для бокса.' }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [{ k: 'kerbWeight', v: '1,480–1,750 kg' }],
          note: { en: 'Refined, neutral balance with crisp turn-in; quattro adds effortless wet-weather grip.', de: 'Präzise, neutrale Balance; quattro ergänzt souveräne Traktion bei Nässe.', ru: 'Собранный нейтральный баланс; quattro добавляет уверенности на мокрой дороге.' }
        },
        tractionDiff: {
          specs: [{ k: 'tractionSys', v: { en: 'FWD Electronic Traction / quattro ultra / Torsen', de: 'FWD / quattro ultra / Torsen-Allrad', ru: 'FWD / quattro ultra / полный Torsen' } }],
          note: { en: '4-cyl AWD models use efficient quattro ultra; V6 TDI models retain permanent Torsen quattro.', de: 'Vierzylinder-Allrad nutzt quattro ultra; V6 TDI setzen auf permanenten Torsen-Allrad.', ru: '4-цилиндровые версии используют quattro ultra; V6 TDI — постоянный Torsen.' }
        }
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: '@brakeSetupDiscs4' },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        a4AutobahnKing: {
          en: 'You cover long motorway miles: Class-leading cabin quietness and 5-link stability make 500 km trips effortless.',
          de: 'Du fährst viel Autobahn: Klassenbeste Geräuschdämmung und das 5-Lenker-Fahrwerk machen Langstrecken mühelos.',
          ru: 'Ты много ездишь по трассе: Эталонная тишина и 5-рычажная подвеска делают дальние поездки лёгкими.'
        },
        a4AvantUtility: {
          en: 'You need polished everyday space: The 495–1,495 L Avant boot with 40/20/40 folding swallows family gear cleanly.',
          de: 'Du brauchst edlen Alltagsnutzen: 495–1.495 L Avant-Kofferraum mit 40/20/40-Teilung schlucken Familiengepäck locker.',
          ru: 'Тебе нужен стильный универсал: Багажник Avant 495–1 495 л со спинкой 40/20/40 легко вмещает семейный груз.'
        },
        a4PremiumParts: {
          en: 'You want rock-bottom parts prices: Aluminum 5-link arms, Matrix LED lights, and Audi servicing cost more than volume compacts.',
          de: 'Du erwartest günstige Kompaktwagen-Preise: Alu-Querlenker, Matrix-LED und Audi-Service kosten spürbar mehr.',
          ru: 'Ты ждёшь дешёвого ремонта: Алюминиевые рычаги, фары Matrix LED и сервис Audi дороже массовых моделей.'
        },
        a4ShortTripDiesel: {
          en: 'You mostly drive short city trips: Modern Euro 6 / AdBlue diesels suffer EGR and DPF buildup without warm highway runs.',
          de: 'Du fährst fast nur Kurzstrecke: Moderne Euro-6-Diesel mit AdBlue vertragen reine Stadtfahrten schlecht (AGR/DPF).',
          ru: 'Ты ездишь только по городу: Современные дизели Euro 6 с AdBlue не любят короткие поездки без трассы.'
        },
        a4QuattroGrip: {
          en: 'You drive in alpine winters or rain: quattro traction puts down high torque smoothly without wheelspin.',
          de: 'Du fährst oft bei Nässe oder im Winter: quattro bringt die Leistung souverän und ohne Durchdrehen auf die Straße.',
          ru: 'Ты ездишь зимой и в дождь: Полный привод quattro реализует момент уверенно и без пробуксовки.'
        },
        a4HighTorqueV6: {
          en: 'You love effortless V6 cruising: Smooth six-cylinder refinement and ZF 8HP torque converter shrug off heavy loads.',
          de: 'Du schätzt souveräne V6-Kultur: Seidenweicher Sechszylinder und ZF-8HP-Automatik ziehen auch vollbeladen entspannt.',
          ru: 'Ты ценишь тягу V6: Плавный шестицилиндровый мотор и автомат ZF 8HP легко тянут даже с полной загрузкой.'
        },
        a4TallTunnel: {
          en: 'You regularly carry five adults: The tall longitudinal transmission tunnel cramps the rear middle seat.',
          de: 'Du transportierst oft fünf Erwachsene: Der hohe Mitteltunnel schränkt den mittleren Fondplatz deutlich ein.',
          ru: 'Ты часто возишь пятерых: Высокий центральный тоннель мешает среднему пассажиру сзади.'
        },
        a4CngInfra: {
          en: 'You live far from CNG stations: The g-tron needs regular natural-gas access to unlock its fuel savings.',
          de: 'Du hast keine Erdgas-Tankstelle in der Nähe: Der g-tron lohnt sich nur mit gut erreichbarem CNG-Netz.',
          ru: 'У тебя нет заправок CNG рядом: g-tron выгоден только при доступности метана.'
        },
        a4HigherFuelUse: {
          en: 'You prioritize low fuel bills: Turbo petrol thirst climbs quickly at brisk Autobahn speeds.',
          de: 'Du achtest stark auf den Verbrauch: Bei zügigem Autobahntempo steigt der Benzinbedarf spürbar.',
          ru: 'Тебе важен минимальный расход: На высокой скорости турбобензин заметно прибавляет в аппетите.'
        },
        a4ModestBasePower: {
          en: 'You enjoy brisk overtaking: Entry 122–136 HP tunes feel restrained in a 1.5-tonne Avant at motorway speeds.',
          de: 'Du willst zügig überholen: 122–136 PS wirken im 1,5-Tonnen-Avant auf der Autobahn spürbar zurückhaltend.',
          ru: 'Ты любишь быстрые обгоны: Базовые 122–136 л.с. скромны для полуторатонного универсала на трассе.'
        }
      }
    },
    buyerFitGroups: {
      'tfsi-14': {
        summary: {
          en: 'Smooth, quiet entry petrol well suited to mixed commuting without diesel AdBlue complexity.',
          de: 'Ruhiger, sparsamer Einstiegs-Benziner für gemischte Strecken ohne Diesel-AdBlue-Technik.',
          ru: 'Тихий базовый бензиновый мотор для города и смешанного цикла без сложностей дизеля.'
        },
        ideal: ['a4AvantUtility', 'globalPetrolCityZones', 'a4AutobahnKing'],
        skip: ['a4PremiumParts', 'a4TallTunnel', 'a4ModestBasePower']
      },
      'tfsi-20': {
        summary: {
          en: 'Refined 2.0-liter turbo petrol combining quiet commuting, crisp mid-range pull, and strong long-term balance.',
          de: 'Ausgewogener 2.0-Liter-Turbobenziner mit ruhiger Laufkultur, gutem Durchzug und starkem Gesamtpaket.',
          ru: 'Сбалансированный 2.0-литровый турбобензин с тихой работой и уверенной тягой.'
        },
        ideal: ['a4AutobahnKing', 'a4AvantUtility', 'globalPetrolCityZones'],
        skip: ['a4PremiumParts', 'a4TallTunnel', 'a4HigherFuelUse']
      },
      'tfsi-quattro': {
        summary: {
          en: 'Fast all-weather executive wagon delivering near-hot-hatch pace with composed Audi cabin luxury.',
          de: 'Schneller Allwetter-Avant mit kräftigem Durchzug und souveräner quattro-Traktion.',
          ru: 'Быстрый всепогодный универсал с отличной динамикой и полным приводом quattro.'
        },
        ideal: ['a4QuattroGrip', 'a4AutobahnKing', 'a4AvantUtility'],
        skip: ['a4PremiumParts', 'a4HigherFuelUse', 'a4TallTunnel']
      },
      gtron: {
        summary: {
          en: 'Ultra-low-cost natural-gas cruiser for drivers with reliable CNG fueling access, trading 80 L of boot height.',
          de: 'Sehr günstiger Erdgas-Avant für Vielfahrer mit CNG-Netz, bei leicht kleinerem Kofferraum.',
          ru: 'Очень экономичный газовый универсал для тех, у кого есть заправки CNG, с уменьшенным багажником.'
        },
        ideal: ['a4AutobahnKing', 'a4AvantUtility', 'globalPetrolCityZones'],
        skip: ['a4CngInfra', 'a4PremiumParts', 'a4TallTunnel']
      },
      'tdi-20': {
        summary: {
          en: 'The quintessential German Autobahn wagon: frugal, torquey, durable, and effortless over high annual mileage.',
          de: 'Der klassische deutsche Autobahn-Avant: sparsam, durchzugsstark, standfest und ideal für Vielfahrer.',
          ru: 'Классический немецкий универсал для трассы: экономичный, тяговитый и надёжный на больших пробегах.'
        },
        ideal: ['a4AutobahnKing', 'a4AvantUtility', 'globalDieselLongRange'],
        skip: ['a4ShortTripDiesel', 'a4PremiumParts', 'a4TallTunnel']
      },
      'tdi-v6': {
        summary: {
          en: 'Effortless V6 diesel grand tourer with Torsen quattro grip, commanding towing ability, and serene Autobahn pace.',
          de: 'Souveräner V6-Diesel-Reisewagen mit Torsen-quattro, hoher Zuglast und überlegener Laufkultur.',
          ru: 'Мощный V6-дизель с постоянным полным приводом quattro и отличной тягой для трассы и прицепа.'
        },
        ideal: ['a4HighTorqueV6', 'a4QuattroGrip', 'a4AutobahnKing'],
        skip: ['a4ShortTripDiesel', 'a4PremiumParts', 'a4TallTunnel']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Benchmark Galvanized/Aluminum Shell — Watch 5-Link Front Bushes',
          strengths: ['Galvanized steel and aluminum hybrid panels resist rust extremely well across Europe.', 'Full underbody cladding protects brake and fuel lines from winter grit.'],
          watchouts: ['Aluminum front control-arm bushes wear around 120–160k km and require proper alignment.', 'Inspect rear coil springs and subframe bolts on cars from heavily salted regions.'],
          beforeYouBuy: ['Listen for sharp clunks over speed bumps during the test drive.', 'Check lower door seams, wheel arches, and rear tailgate trim for stone chips.', 'Verify straight-line stability and even inner tyre shoulder wear.']
        },
        de: {
          headline: 'Sehr guter Rostschutz — Alu-Querlenkerbuchsen prüfen',
          strengths: ['Vollverzinkter Stahl-Alu-Hybridbau zeigt im Alltag kaum Korrosion.', 'Vollflächige Unterbodenverkleidung schützt Leitungen vor Streusalz.'],
          watchouts: ['Vordere Alu-Querlenkerbuchsen verschleißen meist zwischen 120–160 Tkm.', 'Bei Winterfahrzeugen Hinterachsfedern und Unterbodenschrauben kontrollieren.'],
          beforeYouBuy: ['Auf Bodenwellen auf trockene Poltergeräusche der Vorderachse achten.', 'Türkanten, Radläufe und Heckklappenleiste auf Lackschäden prüfen.', 'Reifeninnenschultern auf einseitigen Verschleiß kontrollieren.']
        },
        ru: {
          headline: 'Отличная защита от коррозии — следите за рычагами',
          strengths: ['Оцинкованный кузов с алюминиевыми элементами отлично держит зиму.', 'Сплошная защита днища прикрывает трубки от реагентов.'],
          watchouts: ['Сайлентблоки передних алюминиевых рычагов изнашиваются к 120–160 тыс. км.', 'Осмотрите задние пружины и болты подрамника на машинах из снежных регионов.'],
          beforeYouBuy: ['Прислушайтесь к стукам передней подвески на лежачих полицейских.', 'Проверьте кромки дверей, арки и накладку крышки багажника.', 'Оцените равномерность износа внутренних плеч шин.']
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Mature MLB Evo Electronics — Check Radar, Matrix LED & Roof Drains',
          strengths: ['Virtual Cockpit and infotainment hardware are durable and well-supported.', 'Clean CAN/FlexRay wiring harness suffers far fewer random glitches than earlier generations.'],
          watchouts: ['Front bumper radar misalignment or dirty cameras can disable Pre Sense / ACC.', 'Panoramic sunroof drains (if fitted) must stay clear to prevent damp footwells.'],
          beforeYouBuy: ['Test every steering-wheel button, Virtual Cockpit screen, and MMI control.', 'Verify ACC, lane assist, and parking cameras operate without dashboard warnings.', 'Check carpets underneath floor mats for dampness on sunroof-equipped cars.']
        },
        de: {
          headline: 'Ausgereifte MLB-Evo-Elektronik — Radar, LED & Abläufe prüfen',
          strengths: ['Virtual Cockpit und MMI-Hardware gelten als zuverlässig und langlebig.', 'Saubere Bordnetz-Architektur mit deutlich weniger Fehlalarmen als frühere Generationen.'],
          watchouts: ['Dejustierte Frontradarsensoren legen ACC oder Pre Sense lahm.', 'Verstopfte Abläufe beim Panoramadach können zu Feuchtigkeit im Fußraum führen.'],
          beforeYouBuy: ['Alle Lenkradtasten, Virtual Cockpit und MMI-Funktionen vollständig testen.', 'ACC, Spurhalteassistent und Kameras ohne Warnmeldungen prüfen.', 'Bei Panoramadach die Fußraumteppiche auf Trockenheit abtasten.']
        },
        ru: {
          headline: 'Зрелая электроника MLB Evo — проверьте радары и дренажи',
          strengths: ['Приборная панель Virtual Cockpit и мультимедиа надёжны и долговечны.', 'Электропроводка заметно стабильнее предыдущих поколений модели.'],
          watchouts: ['Сбитая калибровка передних радаров отключает ACC и Pre Sense.', 'Забитые дренажи панорамной крыши грозят влагой в салоне.'],
          beforeYouBuy: ['Проверьте все кнопки на руле, экран приборной панели и блок MMI.', 'Убедитесь, что круиз, камеры и ассистенты работают без ошибок.', 'Ощупайте коврики в ногах на сухость, если есть панорамная крыша.']
        }
      }
    },
    dossierGroups: {
      'b9-chassis': ['buildQualityRust', 'electronicsReliability']
    },

    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: '0CS / 0DJ · 6-Speed Manual', de: '0CS / 0DJ · 6-Gang-Schaltgetriebe', ru: '0CS / 0DJ · 6-ст. механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        subStatDeltas: {
          transmissionDriveline: { score: 8.0, badges: { en: ['Crisp 6-MT', 'Low Complexity'], de: ['Präzise 6-Gang', 'Ohne DSG-Risiko'], ru: ['Чёткая 6-МКПП', 'Без робота'] } }
        }
      },
      '7-stronic': {
        category: 'automatic',
        label: { en: '7-Speed S tronic (DSG)', de: '7-Gang S tronic (DKG)', ru: '7-ст. S tronic (робот)' },
        shortLabel: { en: 'S tronic', de: 'S tronic', ru: 'S tronic' },
        subLabel: { en: 'DL382 · 7-Speed Wet Dual-Clutch', de: 'DL382 · 7-Gang Nass-DKG', ru: 'DL382 · 7-ст. мокрый робот' },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Audi DL382 7-Speed Wet Dual-Clutch', de: 'Audi DL382 7-Gang Nass-Doppelkupplung', ru: 'Audi DL382 7-ст. мокрый робот' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse', de: '7 Vorwärts + Rückwärts', ru: '7 вперёд + задняя' } },
                { k: 'fluidService', v: { en: '60,000 km Hydraulic ATF Change', de: '60.000 km Hydrauliköl-Wechsel', ru: 'Замена масла раз в 60 000 км' } }
              ],
              note: {
                en: 'Lightning-fast shifts and high efficiency; regular 60,000 km oil changes protect the mechatronic unit.',
                de: 'Sehr schnelle Gangwechsel und hohe Effizienz; Ölwechsel alle 60.000 km schützt die Mechatronik.',
                ru: 'Очень быстрые переключения и экономичность; замена масла каждые 60 000 км бережёт мехатроник.'
              }
            },
            clutchDmf: '@dualClutchWet'
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.3, badges: { en: ['DL382 Wet S tronic', '60k km Oil Service'], de: ['DL382 Nass-S tronic', '60-Tkm-Ölwechsel'], ru: ['Мокрый DL382', 'ТО раз в 60 тыс. км'] } }
        },
        dossier: {
          en: {
            headline: 'Crisp DL382 Wet S tronic — Stick to 60,000 km Oil Changes',
            strengths: ['Rapid, seamless shifts enhance both overtaking speed and motorway fuel economy.', 'Wet clutch packs handle heat far better than older dry-clutch units.'],
            watchouts: ['Mechatronic pressure accumulators and dual-mass flywheels age past 140–180k km.', 'Missed 60,000 km ATF services cause harsh low-speed crawling.'],
            beforeYouBuy: ['Test cold reverse-to-drive engagement and crawling smoothly up a slight incline.', 'Confirm stamped 60,000 km S tronic fluid service in the history.']
          },
          de: {
            headline: 'Schnelle DL382 S tronic — 60.000-km-Ölwechsel einhalten',
            strengths: ['Extrem schnelle Schaltvorgänge bei hoher Effizienz auf der Autobahn.', 'Nasse Doppelkupplung ist deutlich robuster als ältere Trockenkupplungen.'],
            watchouts: ['Mechatronik-Druckspeicher und Zweimassenschwungrad altern ab ca. 140–180 Tkm.', 'Verpasste 60-Tkm-Ölwechsel führen zu ruckeligem Rangieren.'],
            beforeYouBuy: ['Kaltes Rangieren zwischen R und D sowie langsames Anfahren am Berg testen.', 'Dokumentierten S-tronic-Ölwechsel alle 60.000 km prüfen.']
          },
          ru: {
            headline: 'Быстрый робот DL382 S tronic — меняйте масло каждые 60 000 км',
            strengths: ['Молниеносные переключения улучшают динамику и снижают расход на трассе.', 'Мокрые сцепления гораздо выносливее старых сухих роботов.'],
            watchouts: ['Мехатроник и двухмассовый маховик требуют внимания после 140–180 тыс. км.', 'Пропуски замены масла вызывают толчки при трогании.'],
            beforeYouBuy: ['Проверьте плавность переключения D/R на холодную и ползущий ход в горку.', 'Убедитесь в наличии отметок о замене масла S tronic каждые 60 тыс. км.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: { en: 'DL382 S tronic hydraulic oil & filter service', de: 'DL382 S-tronic-Ölwechsel inkl. Filter', ru: 'Замена масла и фильтра в роботе DL382' },
              cost: '€320–€480'
            }
          ],
          critical: []
        }
      },
      '8-tiptronic': {
        category: 'automatic',
        label: { en: '8-Speed tiptronic (ZF 8HP)', de: '8-Gang tiptronic (ZF 8HP)', ru: '8-ст. tiptronic (ZF 8HP)' },
        shortLabel: { en: 'ZF 8HP', de: 'tiptronic', ru: 'ZF 8HP' },
        subLabel: { en: 'ZF 8HP · 8-Speed Torque Converter', de: 'ZF 8HP · 8-Gang-Wandlerautomatik', ru: 'ZF 8HP · 8-ст. гидроавтомат' },
        specOverrides: {
          gearbox: { en: '8-Speed Torque Auto (tiptronic)', de: '8-Stufen-Wandlerautomatik (tiptronic)', ru: '8-ст. гидроавтомат (tiptronic)' },
          clutchDmf: '@torqueConv'
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'ZF 8HP65A 8-Speed Hydraulic Torque Converter', de: 'ZF 8HP65A 8-Gang-Hydraulikwandler', ru: 'ZF 8HP65A 8-ст. гидроавтомат' } },
                { k: 'gearsStages', v: { en: '8 Forward + Reverse', de: '8 Vorwärts + Rückwärts', ru: '8 вперёд + задняя' } },
                { k: 'fluidService', v: { en: '80,000–100,000 km ZF Lifeguard ATF Flush', de: '80.000–100.000 km ATF-Wechsel / Spülung', ru: 'Замена масла ATF раз в 80–100 тыс. км' } }
              ],
              note: {
                en: 'Gold-standard torque converter built effortlessly for 600+ Nm V6 TDI torque and heavy towing.',
                de: 'Referenz-Wandlerautomatik für über 600 Nm V6-Drehmoment und hohe Anhängelasten.',
                ru: 'Эталонный гидроавтомат, легко переваривающий 600+ Н·м от V6 TDI и тяжёлый прицеп.'
              }
            },
            clutchDmf: '@torqueConv'
          }
        },
        subStatDeltas: {
          transmissionDriveline: { score: 8.8, badges: { en: ['Benchmark ZF 8HP', 'Heavy-Duty Towing'], de: ['Referenz ZF 8HP', 'Zuglast-fest'], ru: ['Эталон ZF 8HP', 'Для тяжёлой тяги'] } }
        },
        dossier: {
          en: {
            headline: 'Benchmark ZF 8HP tiptronic — Built for 600+ Nm V6 Torque',
            strengths: ['Silky-smooth urban creeping with virtually zero clutch wear even under heavy trailer loads.', 'Proven long-term durability when fluid is refreshed every 80–100k km.'],
            watchouts: ['High-mileage hard towing without an oil change eventually softens shift quality.'],
            beforeYouBuy: ['Check smooth upshifts at light throttle between 2nd, 3rd, and 4th gears.', 'Look for evidence of a ZF ATF service if mileage exceeds 90,000 km.']
          },
          de: {
            headline: 'Referenz-Wandler ZF 8HP — Gebaut für über 600 Nm',
            strengths: ['Seidenweiches Anfahren praktisch ohne Kupplungsverschleiß selbst mit schwerem Anhänger.', 'Sehr hohe Langzeitstandfestigkeit bei Ölservice alle 80–100 Tkm.'],
            watchouts: ['Sehr hohe Laufleistungen ohne Getriebeöl-Wechsel lassen Schaltvorgänge härter werden.'],
            beforeYouBuy: ['Sanfte Hochschaltvorgänge zwischen 2., 3. und 4. Gang bei Teillast prüfen.', 'Ab 90.000 km idealerweise Nachweis über ZF-Ölservice oder Spülung.']
          },
          ru: {
            headline: 'Эталонный автомат ZF 8HP — создан под момент V6',
            strengths: ['Плавная езда в пробках без износа сцепления даже с тяжёлым прицепом.', 'Высокий ресурс при замене жидкости каждые 80–100 тыс. км.'],
            watchouts: ['Без обновления масла при больших пробегах переключения становятся жёстче.'],
            beforeYouBuy: ['Оцените мягкость переключений 2–3–4 при лёгком газе.', 'При пробеге свыше 90 тыс. км ищите историю замены масла ZF ATF.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '80,000–100,000 km', de: '80.000–100.000 km', ru: '80–100 тыс. км' },
              action: { en: 'ZF 8HP transmission oil pan & ATF flush', de: 'ZF-8HP-Getriebeölwanne & ATF-Spülung', ru: 'Замена поддона и масла ATF в ZF 8HP' },
              cost: '€450–€680'
            }
          ],
          critical: []
        }
      }
    },

    engines: [
      {
        id: '1.4-tfsi-150',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7-stronic',
            estUsedPrice: '€17,400',
            specOverrides: { sprint0100: '8.7 s', topSpeed: '210 km/h', realWorldFuel: '6.3–7.1 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.5, badges: { en: ['8.7s 0–100 km/h'], de: ['8,7s 0–100 km/h'], ru: ['8,7с до 100 км/ч'] } },
              efficiencyFuel: { score: 6.9, badges: { en: ['6.3–7.1 L/100km'], de: ['6,3–7,1 L/100km'], ru: ['6,3–7,1 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'tfsi-14',
        dossierGroup: 'b9-chassis',
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '1.4L TFSI • 150 HP',
        engineSubLabel: {
          en: '1.4L Turbo (11/2015–06/2018) • 6-MT / S tronic',
          de: '1.4L Turbo (11/2015–06/2018) • 6-Gang / S tronic',
          ru: '1.4L Турбо (11/2015–06/2018) • 6-МКПП / S tronic'
        },
        originalMsrp: { en: '€32,350 New', de: '32.350 € Neu', ru: '€32 350 новый' },
        estUsedPrice: '€16,200',
        perkLabel: { en: 'Quiet Belt EA211 • Low Tax', de: 'Ruhiger EA211-Riemen • Niedrige Steuer', ru: 'Тихий ременной EA211 • Низкий налог' },
        remarkablePositives: {
          en: ['Proven EA211 timing-belt engine resists chain stretch', 'Whisper-quiet 65 dB cabin insulation at speed', '495–1,495 L Avant boot with 40/20/40 folding', 'Crisp 150 HP response for daily city commuting', 'Low road tax and simple non-hybrid servicing'],
          de: ['Bewährter EA211-Zahnriemenmotor ohne Kettenprobleme', 'Sehr leiser 65-dB-Innenraum auf der Autobahn', '495–1.495 L Avant-Kofferraum mit 40/20/40-Teilung', 'Munteres Ansprechen für entspannten Alltag', 'Niedrige Steuer & Versicherung ohne Mild-Hybrid'],
          ru: ['Надёжный ременной EA211 без проблем с цепью', 'Очень тихий салон (~65 дБ) на трассе', 'Багажник Avant 495–1 495 л со спинкой 40/20/40', 'Бодрый отклик 150 л.с. в городском потоке', 'Низкие налоги и простое ТО без гибрида']
        },
        notableNegatives: {
          en: ['Runs out of breath above 150 km/h when loaded', 'Plastic water-pump housing can seep over time', 'Tall centre tunnel cramps rear middle seat', 'Firm S-Line setup jolts over broken tarmac', 'Premium Audi parts cost more than Golf VII'],
          de: ['Ab 150 km/h vollbeladen spürbar angestrengt', 'Kunststoff-Wasserpumpengehäuse kann undicht werden', 'Hoher Mitteltunnel schränkt mittleren Fondplatz ein', 'S-Line-Sportfahrwerk poltert auf schlechtem Asphalt', 'Audi-Ersatzteile teurer als bei Kompaktwagen'],
          ru: ['Теряет запас тяги после 150 км/ч с грузом', 'Пластиковый корпус помпы может подтекать', 'Высокий тоннель мешает третьему пассажиру сзади', 'Жёсткая подвеска S-Line на разбитой дороге', 'Запчасти Audi дороже массовых конкурентов']
        },
        specOverrides: {
          engineName: { en: '1.4L I4 Turbo TFSI (EA211)', de: '1.4L Reihenvierzylinder Turbo TFSI (EA211)', ru: '1.4L R4 Турбо TFSI (EA211)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '1,500 kg',
          sprint0100: '8.9 s',
          topSpeed: '210 km/h',
          peakTorque: '250 Nm @ 1,500 rpm',
          passingPunch: { en: 'Brisk Low-End · Modest Top-End', de: 'Spritzig untenrum · Mäßig obenraus', ru: 'Бодро снизу · Скромно на высокой скорости' },
          realWorldFuel: '6.2–7.0 L/100km',
          tankRange: '54 L (~810 km)',
          euroNorm: 'Euro 6b',
          taxInsurance: '@tierLowMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['CVNA EA211 Belt', 'Check Water Pump'], de: ['CVNA EA211 Riemen', 'Wasserpumpe prüfen'], ru: ['Ременной CVNA EA211', 'Проверить помпу'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '1.4 TFSI (150) EA211', de: '1.4 TFSI (150) EA211', ru: '1.4 TFSI (150) EA211' } },
                  { k: 'engineCode', v: 'CVNA · 1,395 cc' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } }
                ],
                note: { en: 'Updated belt-driven EA211 banished the oil-burning and chain problems of older 1.4 TFSI engines.', de: 'Der Zahnriemen-EA211 behebt die Ketten- und Ölprobleme früherer 1.4 TFSI.', ru: 'Ременной EA211 избавлен от болезней цепи и масложора старых 1.4 TFSI.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Dependable Belt-Driven EA211 1.4 TFSI — Watch Coolant Module',
                strengths: ['Timing belt lasts well past 180,000 km with zero chain-stretch drama.', 'Smooth, quiet everyday runner with modest fuel bills and low tax.'],
                watchouts: ['Plastic water-pump/thermostat module is the main seepage point after 80–120k km.', 'Turbo wastegate actuator rod can rattle or stick on short-trip cars.'],
                beforeYouBuy: ['Inspect coolant level and pink crust around the rear water-pump module.', 'Listen on cold start for steady idle and zero turbo wastegate buzz.', 'Confirm annual 15,000 km oil changes in the service record.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual synthetic oil change & cabin filter', cost: '€190–€270', ifIgnored: 'Ring varnish & turbo wear', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs & brake fluid flush', cost: '€240–€360', ifIgnored: 'Misfires under boost', damageCost: '€650–€1,100' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water-pump housing / thermostat check & replacement', cost: '€480–€780', ifIgnored: 'Coolant loss & overheating', damageCost: '€2,000–€3,400' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: '5-link front upper control arm bushes & clutch check', cost: '€650–€1,250', ifIgnored: 'Clunking axle & uneven tyres', damageCost: '€1,400+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + tensioner & water pump', cost: '€680–€1,050', ifIgnored: 'Belt snap & bent valves', damageCost: '€3,000–€4,500' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Intake valve clean & turbo actuator service', cost: '€650–€1,250', ifIgnored: 'Boost loss & rough idle', damageCost: '€1,800–€3,000' }
                ]
              },
              de: {
                headline: 'Zuverlässiger EA211 1.4 TFSI — Wasserpumpe im Blick behalten',
                strengths: ['Langlebiger Zahnriemen ohne die Kettenprobleme alter TFSI-Motoren.', 'Ruhiger Alltagsläufer mit günstiger Steuer und niedrigem Verbrauch.'],
                watchouts: ['Kunststoff-Wasserpumpe schwitzt teils zwischen 80–120 Tkm.', 'Turbolader-Gestänge kann bei Kurzstrecke leicht rasseln oder klemmen.'],
                beforeYouBuy: ['Kühlmittelstand und rosa Spuren am Wasserpumpengehäuse prüfen.', 'Kaltstart auf ruhigen Lauf ohne Rasseln am Turbolader abhören.', 'Jährliche 15.000-km-Ölwechsel im Scheckheft bevorzugen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & Innenraumfilter', cost: '190–270 €', ifIgnored: 'Verkokung & Turboverschleiß', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '240–360 €', ifIgnored: 'Zündaussetzer unter Last', damageCost: '650–1.100 €' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostatgehäuse tauschen', cost: '480–780 €', ifIgnored: 'Überhitzungsgefahr', damageCost: '2.000–3.400 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Obere 5-Lenker-Buchsen & Kupplung prüfen', cost: '650–1.250 €', ifIgnored: 'Polternde Achse & Sägezahn', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemen-Satz inkl. Spannrolle & Pumpe', cost: '680–1.050 €', ifIgnored: 'Riemenriss / Motorschaden', damageCost: '3.000–4.500 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Einlassventile reinigen & Turbo-Gestänge prüfen', cost: '650–1.250 €', ifIgnored: 'Ladedruckverlust', damageCost: '1.800–3.000 €' }
                ]
              },
              ru: {
                headline: 'Надёжный EA211 1.4 TFSI — следите за помпой',
                strengths: ['Ремень ГРМ служит долго и не доставляет проблем ранних цепных моторов.', 'Тихий и экономичный вариант для города с низким налогом.'],
                watchouts: ['Пластиковый модуль помпы может подтекать к 80–120 тыс. км.', 'Актуатор турбины иногда закисает при редких выездах на трассу.'],
                beforeYouBuy: ['Проверьте уровень антифриза и розовые следы у корпуса помпы.', 'Послушайте холодный запуск на отсутствие дребезга турбины.', 'Предпочитайте замену масла раз в 10–15 тыс. км.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное масло и фильтры', cost: '€190–270', ifIgnored: 'Износ колец и турбины', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи зажигания и тормозная жидкость', cost: '€240–360', ifIgnored: 'Пропуски зажигания', damageCost: '€650–1 100' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена модуля помпы и термостата', cost: '€480–780', ifIgnored: 'Утечка антифриза и перегрев', damageCost: '€2 000–3 400' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Верхние рычаги подвески и проверка сцепления', cost: '€650–1 250', ifIgnored: 'Стуки и износ шин', damageCost: '€1 400+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ и роликов', cost: '€680–1 050', ifIgnored: 'Обрыв ремня ГРМ', damageCost: '€3 000–4 500' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Чистка впуска и ревизия актуатора турбины', cost: '€650–1 250', ifIgnored: 'Потеря тяги', damageCost: '€1 800–3 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.0, badges: { en: ['Smooth 6-MT', 'Long Highway Gear'], de: ['Präzise 6-Gang', 'Langer 6. Gang'], ru: ['Чёткая 6-МКПП', 'Длинная 6-я'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MLB Evo', 'Check Radar'], de: ['Reife Elektronik', 'Radar prüfen'], ru: ['Зрелая сеть', 'Проверить радар'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['~65 dB Quiet Cabin', '5-Link Comfort'], de: ['~65 dB Sehr leise', '5-Lenker-Komfort'], ru: ['~65 дБ Очень тихо', 'Мягкая 5-рычажка'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', 'Physical MMI Dial'], de: ['Top-Verarbeitung', 'MMI-Drehrad'], ru: ['Эталон сборки', 'Шайба MMI'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', 'Pre Sense City'], de: ['5★ Euro NCAP', 'Pre Sense City'], ru: ['5★ Euro NCAP', 'Pre Sense City'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 7.9, badges: { en: ['1,500 kg Braked', '90 kg Roof'], de: ['1.500 kg Zuglast', '90 kg Dachlast'], ru: ['1 500 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 7.0, badges: { en: ['8.9s 0–100 km/h', '210 km/h Vmax'], de: ['8,9s 0–100 km/h', '210 km/h Spitze'], ru: ['8,9с до 100', '210 км/ч'] } },
          midRangeTorquePassing: { score: 6.7, badges: { en: ['250 Nm @ 1,500', 'Brisk Low-End'], de: ['250 Nm ab 1.500', 'Spritzig untenrum'], ru: ['250 Н·м с 1 500', 'Бодро снизу'] } },
          handlingAgility: { score: 7.8, badges: { en: ['Planted Balance', 'Crisp Turn-In'], de: ['Satte Balance', 'Präzises Einlenken'], ru: ['Точный баланс', 'Чёткий вход'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['~34.2m Stop', '4× Disc Brakes'], de: ['~34,2m Bremsweg', '4× Scheiben'], ru: ['~34,2м тормоз', '4× диски'] } },
          efficiencyFuel: { score: 7.0, badges: { en: ['6.2–7.0 L/100km', '54L Tank'], de: ['6,2–7,0 L/100km', '54L Tank'], ru: ['6,2–7,0 л/100 км', 'Бак 54 л'] } },
          taxInsuranceNorm: { score: 7.5, badges: { en: ['Euro 6b · Low Tax', 'Small Displacement'], de: ['Euro 6b · Günstig', '1.4L Hubraum'], ru: ['Euro 6b · Низкий', 'Объём 1.4 л'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Belt Service 210k', 'Audi Parts Tier'], de: ['Zahnriemen 210k', 'Audi-Teilepreis'], ru: ['Ремень 210 тыс.', 'Цены Audi'] },
            repairGuide: {
              routine: [
                { when: { en: '210,000 km / 10 yrs', de: '210.000 km / 10 Jahre', ru: '210 000 км / 10 лет' }, action: { en: 'Timing belt kit + tensioner replacement', de: 'Zahnriemen-Satz inkl. Spannrolle wechseln', ru: 'Замена комплекта ремня ГРМ с роликами' }, cost: '€680–€1,050' },
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & coolant inspection', de: 'Zündkerzen & Kühlmittel prüfen', ru: 'Свечи зажигания и проверка антифриза' }, cost: '€240–€360' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Water-pump / thermostat housing module', de: 'Wasserpumpen- / Thermostatgehäuse', ru: 'Модуль помпы и термостата' }, cost: '€480–€780', risk: { en: 'Coolant seepage and overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев' }, damage: '€2,000–€3,400' },
                { when: { en: '120,000–160,000 km', de: '120.000–160.000 km', ru: '120–160 тыс. км' }, action: { en: 'Upper 5-link front control-arm bushes', de: 'Obere 5-Lenker-Querlenkerbuchsen vorn', ru: 'Верхние передние рычаги 5-рычажки' }, cost: '€580–€950', risk: { en: 'Clunking front axle & uneven tyre wear', de: 'Poltern & einseitiger Reifenverschleiß', ru: 'Стуки и износ шин' }, damage: '€1,300+' }
              ]
            }
          },
          depreciationResale: { score: 8.9, badges: { en: ['Strong Brand Demand', 'Low Entry Price'], de: ['Starke Nachfrage', 'Günstiger Einstieg'], ru: ['Высокий спрос', 'Доступный вход'] } }
        }
      },
      {
        id: '2.0-tfsi-150',
        defaultGearboxId: '7-stronic',
        gearboxes: [
          {
            id: '6-mt',
            estUsedPrice: '€21,800',
            specOverrides: { sprint0100: '9.2 s', topSpeed: '210 km/h', realWorldFuel: '6.4–7.2 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.2, badges: { en: ['9.2s 0–100 km/h'], de: ['9,2s 0–100 km/h'], ru: ['9,2с до 100 км/ч'] } },
              efficiencyFuel: { score: 6.8, badges: { en: ['6.4–7.2 L/100km'], de: ['6,4–7,2 L/100km'], ru: ['6,4–7,2 л/100 км'] } }
            }
          },
          { id: '7-stronic', isDefault: true }
        ],
        buyerFitGroup: 'tfsi-20',
        dossierGroup: 'b9-chassis',
        fuelType: 'petrol',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '35 TFSI 2.0 • 150 HP',
        engineSubLabel: {
          en: '2.0L Turbo MHEV (07/2018–06/2024) • 6-MT / S tronic',
          de: '2.0L Turbo MHEV (07/2018–06/2024) • 6-Gang / S tronic',
          ru: '2.0L Турбо MHEV (07/2018–06/2024) • 6-МКПП / S tronic'
        },
        originalMsrp: { en: '€37,200 New', de: '37.200 € Neu', ru: '€37 200 новый' },
        estUsedPrice: '€23,400',
        perkLabel: { en: 'Detuned 2.0L EA888 • Euro 6d', de: 'Gedrosselter 2.0L EA888 • Euro 6d', ru: 'Дефорс. 2.0L EA888 • Euro 6d' },
        remarkablePositives: {
          en: ['Detuned 2.0L EA888 runs relaxed and unstressed', 'Whisper-quiet cabin with refined 12V mild-hybrid', '495–1,495 L Avant boot with 40/20/40 split', 'Crisp wet DL382 7-speed S tronic gearbox', 'Euro 6d emissions for future urban access'],
          de: ['Gedrosselter 2.0L EA888 läuft entspannt und robust', 'Sehr ruhiger Innenraum mit 12V-Mild-Hybrid', '495–1.495 L Avant-Kofferraum mit 40/20/40-Teilung', 'Schnelles, nasses DL382-7-Gang-S-tronic-Getriebe', 'Euro 6d für langfristige Innenstadt-Zufahrt'],
          ru: ['Дефорсированный 2.0L EA888 работает без перегруза', 'Очень тихий салон с мягким гибридом 12В', 'Багажник Avant 495–1 495 л со спинкой 40/20/40', 'Быстрый мокрый робот DL382 S tronic', 'Экокласс Euro 6d для любых городов Европы']
        },
        notableNegatives: {
          en: ['Plastic water-pump housing still prone to seepage', 'Higher tax than old 1.4 TFSI (2.0L displacement)', 'Tall centre tunnel cramps rear middle seat', '12V belt starter-generator adds repair complexity', 'Modest top-end punch compared to 40 TFSI'],
          de: ['Kunststoff-Wasserpumpe bleibt bekannte Schwachstelle', 'Höhere Steuer durch 2.0L Hubraum als 1.4 TFSI', 'Hoher Mitteltunnel schränkt mittleren Fondplatz ein', '12V-Riemenstartergenerator als zusätzliches Bauteil', 'Weniger Autobahn-Reserven als der 40 TFSI'],
          ru: ['Пластиковая помпа остаётся слабым местом', 'Выше налог из-за объёма 2.0 л против 1.4 TFSI', 'Высокий тоннель мешает третьему пассажиру сзади', 'Стартер-генератор 12В усложняет ремонт', 'Скромнее запас мощности на трассе, чем у 40 TFSI']
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo TFSI MHEV (EA888)', de: '2.0L Reihenvierzylinder Turbo MHEV (EA888)', ru: '2.0L R4 Турбо MHEV (EA888)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '1,500 kg',
          sprint0100: '8.9 s',
          topSpeed: '210 km/h',
          peakTorque: '270 Nm @ 1,350 rpm',
          passingPunch: { en: 'Effortless Low-End · Relaxed', de: 'Souverän untenrum · Entspannt', ru: 'Уверенно снизу · Спокойно' },
          realWorldFuel: '6.3–7.1 L/100km',
          tankRange: '54 L (~805 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['DLVA / DMSA Chain', 'Detuned 2.0L'], de: ['DLVA / DMSA Kette', 'Gedrosselter 2.0L'], ru: ['Цепь DLVA / DMSA', 'Дефорс. 2.0L'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '35 TFSI 2.0 (150) EA888 Gen3B/evo4', de: '35 TFSI 2.0 (150) EA888 Gen3B/evo4', ru: '35 TFSI 2.0 (150) EA888 Gen3B/evo4' } },
                  { k: 'engineCode', v: 'DLVA / DMSA · 1,984 cc' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } }
                ],
                note: { en: 'Under-stressed Miller-cycle 2.0L with timing chain and 12V mild-hybrid coasting.', de: 'Unangestrengter Miller-Cycle-2.0L mit Steuerkette und 12V-Mild-Hybrid-Segeln.', ru: 'Спокойный 2.0L с циклом Миллера, цепью ГРМ и мягким гибридом 12В.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Under-Stressed EA888 35 TFSI — Watch Coolant Housing & 12V MHEV',
                strengths: ['Detuned 2.0-liter block works effortlessly and handles high mileage calmly.', 'Updated chain tensioners avoid the failures of early EA888 generations.'],
                watchouts: ['Plastic water-pump/thermostat housing still tends to seep around 90–140k km.', 'OPF filter prefers occasional warm motorway trips over pure short hops.'],
                beforeYouBuy: ['Inspect coolant level and pink crust beneath the intake manifold.', 'Check smooth start-stop restarts from the 12V mild-hybrid system.', 'Verify 10–15k km oil changes rather than stretched LongLife gaps.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (15k km max) & cabin filter', cost: '€210–€290', ifIgnored: 'Chain tensioner varnish', damageCost: '€950+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'S tronic oil (60k km) & spark plugs', cost: '€480–€680', ifIgnored: 'Mechatronic wear & misfires', damageCost: '€1,600+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water-pump / thermostat housing & coolant', cost: '€650–€980', ifIgnored: 'Coolant loss & overheat', damageCost: '€2,200–€3,600' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Upper 5-link front bushes & PCV separator', cost: '€650–€1,150', ifIgnored: 'Clunking axle & oil mist', damageCost: '€1,400+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing chain stretch check & intake clean', cost: '€780–€1,350', ifIgnored: 'Rough idle & chain rattle', damageCost: '€2,600–€4,000' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Full timing chain kit & OPF/turbo check', cost: '€1,200–€1,950', ifIgnored: 'Chain skip or boost loss', damageCost: '€3,500–€5,500' }
                ]
              },
              de: {
                headline: 'Entspannter 2.0L EA888 35 TFSI — Wasserpumpe & MHEV prüfen',
                strengths: ['Gedrosselter 2.0-Liter-Block läuft thermisch entspannt und langlebig.', 'Überarbeitete Kettenspanner deutlich haltbarer als bei frühen EA888.'],
                watchouts: ['Kunststoff-Thermostatgehäuse neigt zwischen 90–140 Tkm zu Undichtigkeit.', 'OPF-Partikelfilter braucht gelegentliche warme Autobahnfahrten.'],
                beforeYouBuy: ['Unter der Ansaugbrücke nach rosa Kühlmittelspuren suchen.', 'Sanftes Wiederanlassen des 12V-Mild-Hybrids testen.', 'Kurze Ölwechsel (10–15 Tkm) im Serviceheft prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel (max. 15 Tkm) & Innenraumfilter', cost: '210–290 €', ifIgnored: 'Kettenspanner-Verschleiß', damageCost: '950 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'S-tronic-Öl (60 Tkm) & Zündkerzen', cost: '480–680 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostatgehäuse wechseln', cost: '650–980 €', ifIgnored: 'Überhitzung', damageCost: '2.200–3.600 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Obere 5-Lenker-Buchsen & Kurbelgehäuseentlüftung', cost: '650–1.150 €', ifIgnored: 'Poltern & Ölverlust', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Steuerkette prüfen & Einlassventile reinigen', cost: '780–1.350 €', ifIgnored: 'Ruckeln & Kettenrasseln', damageCost: '2.600–4.000 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz & OPF-/Turbo-Check', cost: '1.200–1.950 €', ifIgnored: 'Kettenübersprung', damageCost: '3.500–5.500 €' }
                ]
              },
              ru: {
                headline: 'Спокойный 2.0L EA888 35 TFSI — проверьте помпу и MHEV',
                strengths: ['Дефорсированный блок 2.0 л работает с большим запасом ресурса.', 'Доработанные натяжители цепи надёжнее ранних поколений EA888.'],
                watchouts: ['Пластиковый корпус термостата и помпы может подтекать к 90–140 тыс. км.', 'Фильтр OPF требует периодических поездок по трассе.'],
                beforeYouBuy: ['Осмотрите пространство под впуском на следы розового антифриза.', 'Проверьте плавность перезапуска системы 12V MHEV.', 'Ищите историю замены масла каждые 10–15 тыс. км.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла (15 тыс. км) и фильтров', cost: '€210–290', ifIgnored: 'Износ натяжителя', damageCost: '€950+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло S tronic (60 тыс.) и свечи', cost: '€480–680', ifIgnored: 'Износ мехатроника', damageCost: '€1 600+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена корпуса помпы и термостата', cost: '€650–980', ifIgnored: 'Перегрев мотора', damageCost: '€2 200–3 600' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Передние верхние рычаги и ВКГ', cost: '€650–1 150', ifIgnored: 'Стуки и течи масла', damageCost: '€1 400+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Проверка цепи ГРМ и чистка впуска', cost: '€780–1 350', ifIgnored: 'Неровная работа', damageCost: '€2 600–4 000' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Комплект цепи ГРМ и проверка OPF', cost: '€1 200–1 950', ifIgnored: 'Перескок цепи', damageCost: '€3 500–5 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['DL382 Wet S tronic', '60k km Oil Service'], de: ['DL382 Nass-S tronic', '60-Tkm-Ölwechsel'], ru: ['Мокрый DL382', 'ТО раз в 60 тыс. км'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['12V MHEV / MIB3', 'Check Radar'], de: ['12V MHEV / MIB3', 'Radar prüfen'], ru: ['12В MHEV / MIB3', 'Проверить радар'] } },
          rideNoiseComfort: { score: 8.8, badges: { en: ['~65 dB Quiet Cabin', '5-Link Comfort'], de: ['~65 dB Sehr leise', '5-Lenker-Komfort'], ru: ['~65 дБ Очень тихо', 'Мягкая 5-рычажка'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', '10.1" Touch (FL)'], de: ['Top-Verarbeitung', '10,1"-Touch (FL)'], ru: ['Эталон сборки', 'Экран 10,1" (рест.)'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP', 'Pre Sense City'], de: ['5★ Euro NCAP', 'Pre Sense City'], ru: ['5★ Euro NCAP', 'Pre Sense City'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 7.9, badges: { en: ['1,500 kg Braked', '90 kg Roof'], de: ['1.500 kg Zuglast', '90 kg Dachlast'], ru: ['1 500 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 7.0, badges: { en: ['8.9s 0–100 km/h', '210 km/h Vmax'], de: ['8,9s 0–100 km/h', '210 km/h Spitze'], ru: ['8,9с до 100', '210 км/ч'] } },
          midRangeTorquePassing: { score: 7.1, badges: { en: ['270 Nm @ 1,350', 'Relaxed Pull'], de: ['270 Nm ab 1.350', 'Ruhiger Durchzug'], ru: ['270 Н·м с 1 350', 'Ровная тяга'] } },
          handlingAgility: { score: 7.8, badges: { en: ['Planted Balance', 'Crisp Turn-In'], de: ['Satte Balance', 'Präzises Einlenken'], ru: ['Точный баланс', 'Чёткий вход'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['~34.2m Stop', '4× Disc Brakes'], de: ['~34,2m Bremsweg', '4× Scheiben'], ru: ['~34,2м тормоз', '4× диски'] } },
          efficiencyFuel: { score: 6.9, badges: { en: ['6.3–7.1 L/100km', '54L Tank'], de: ['6,3–7,1 L/100km', '54L Tank'], ru: ['6,3–7,1 л/100 км', 'Бак 54 л'] } },
          taxInsuranceNorm: { score: 7.1, badges: { en: ['Euro 6d · 2.0L Tax', 'Clean Zone Ready'], de: ['Euro 6d · 2.0L Steuer', 'Zukunftssicher'], ru: ['Euro 6d · Налог 2.0', 'Чистый въезд'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Chain · 10–15k Oil', 'S tronic Service'], de: ['Kette · 10–15k Öl', 'S-tronic-Service'], ru: ['Цепь · масло 10–15к', 'ТО S tronic'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & PCV breather inspection', de: 'Zündkerzen & Kurbelgehäuseentlüftung prüfen', ru: 'Свечи зажигания и проверка ВКГ' }, cost: '€240–€360' },
                { when: { en: '120,000 km', de: '120.000 km', ru: '120 000 км' }, action: { en: 'Coolant flush & accessory belt check', de: 'Kühlmittel & Keilrippenriemen prüfen', ru: 'Антифриз и приводной ремень' }, cost: '€260–€420' }
              ],
              critical: [
                { when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' }, action: { en: 'Water-pump / thermostat housing module', de: 'Wasserpumpen- / Thermostatgehäuse', ru: 'Модуль помпы и термостата' }, cost: '€650–€980', risk: { en: 'Coolant leak and overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев' }, damage: '€2,200–€3,600' },
                { when: { en: '120,000–160,000 km', de: '120.000–160.000 km', ru: '120–160 тыс. км' }, action: { en: 'Upper 5-link front control-arm bushes', de: 'Obere 5-Lenker-Querlenkerbuchsen vorn', ru: 'Верхние передние рычаги 5-рычажки' }, cost: '€580–€950', risk: { en: 'Clunking axle & uneven tyre wear', de: 'Poltern & einseitiger Reifenverschleiß', ru: 'Стуки и износ шин' }, damage: '€1,300+' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Strong FL Demand', 'Clean Euro 6d'], de: ['Starke FL-Nachfrage', 'Sauberes Euro 6d'], ru: ['Спрос на рест.', 'Чистый Euro 6d'] } }
        }
      },
      {
        id: '2.0-tfsi-190',
        defaultGearboxId: '7-stronic',
        gearboxes: [
          {
            id: '6-mt',
            estUsedPrice: '€18,600',
            specOverrides: { sprint0100: '7.5 s', topSpeed: '238 km/h', realWorldFuel: '6.8–7.6 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.3, badges: { en: ['7.5s 0–100 km/h'], de: ['7,5s 0–100 km/h'], ru: ['7,5с до 100 км/ч'] } },
              efficiencyFuel: { score: 6.4, badges: { en: ['6.8–7.6 L/100km'], de: ['6,8–7,6 L/100km'], ru: ['6,8–7,6 л/100 км'] } }
            }
          },
          { id: '7-stronic', isDefault: true }
        ],
        buyerFitGroup: 'tfsi-20',
        dossierGroup: 'b9-chassis',
        fuelType: 'petrol',
        hp: 190,
        drivetrain: 'FWD',
        engineBadge: '40 TFSI 2.0 • 190 HP',
        engineSubLabel: {
          en: '2.0L Turbo (11/2015–06/2020) • 6-MT / S tronic',
          de: '2.0L Turbo (11/2015–06/2020) • 6-Gang / S tronic',
          ru: '2.0L Турбо (11/2015–06/2020) • 6-МКПП / S tronic'
        },
        originalMsrp: { en: '€39,400 New', de: '39.400 € Neu', ru: '€39 400 новый' },
        estUsedPrice: '€20,200',
        perkLabel: { en: 'Dual-Injection EA888 • Sweet Spot', de: 'Dual-Einspritzung EA888 • Sweet Spot', ru: 'Комбин. впрыск EA888 • Оптимум' },
        remarkablePositives: {
          en: ['Dual port+direct injection keeps valves cleaner', 'Punchy 7.3s sprint and 238 km/h Autobahn pace', 'Whisper-quiet 65 dB acoustic cabin insulation', '495–1,495 L Avant boot with 40/20/40 folding', 'Strong value retention on used market'],
          de: ['Dual-Einspritzung hält Einlassventile sauberer', 'Kräftige 7,3 s und 238 km/h Autobahntempo', 'Sehr leiser 65-dB-Innenraum bei hohem Tempo', '495–1.495 L Avant-Kofferraum mit 40/20/40-Teilung', 'Hoher Werterhalt als beliebter Benzin-Allrounder'],
          ru: ['Комбинированный впрыск снижает нагар на клапанах', 'Динамика 7,3 с и 238 км/ч на трассе', 'Очень тихий салон (~65 дБ) на высокой скорости', 'Багажник Avant 495–1 495 л со спинкой 40/20/40', 'Отличная ликвидность на вторичном рынке']
        },
        notableNegatives: {
          en: ['Plastic water-pump housing remains seepage risk', 'FWD traction struggles slightly on wet launches', 'Tall centre tunnel cramps rear middle seat', 'DL382 S tronic needs 60,000 km oil changes', 'Premium Audi parts cost more than volume rivals'],
          de: ['Kunststoff-Wasserpumpe bleibt typisches Risiko', 'Frontantrieb hat bei Nässe leichte Traktionsgrenzen', 'Hoher Mitteltunnel schränkt mittleren Fondplatz ein', 'DL382 S tronic braucht 60.000-km-Ölwechsel', 'Audi-Ersatzteile teurer als bei Kompaktwagen'],
          ru: ['Пластиковый корпус помпы может подтекать', 'Передний привод буксует на мокром старте', 'Высокий тоннель мешает третьему пассажиру сзади', 'Робот DL382 требует замены масла раз в 60 тыс. км', 'Обслуживание дороже массовых брендов']
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo TFSI (EA888 Gen3B)', de: '2.0L Reihenvierzylinder Turbo TFSI (Gen3B)', ru: '2.0L R4 Турбо TFSI (EA888 Gen3B)' },
          forcedInduction: '@turbo',
          injection: '@dualInj',
          towingBraked: '1,700 kg',
          sprint0100: '7.3 s',
          topSpeed: '238 km/h',
          peakTorque: '320 Nm @ 1,450 rpm',
          passingPunch: { en: 'Strong · Effortless Autobahn Pull', de: 'Kräftig · Souveräner Durchzug', ru: 'Мощная тяга на трассе' },
          realWorldFuel: '6.6–7.4 L/100km',
          tankRange: '54 L (~770 km)',
          euroNorm: 'Euro 6 / 6d-TEMP',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.0,
            badges: { en: ['CVKB / DEMA Chain', 'Dual Injection'], de: ['CVKB / DEMA Kette', 'Dual-Einspritzung'], ru: ['Цепь CVKB / DEMA', 'Комб. впрыск'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '40 TFSI 2.0 (190) EA888 Gen3B', de: '40 TFSI 2.0 (190) EA888 Gen3B', ru: '40 TFSI 2.0 (190) EA888 Gen3B' } },
                  { k: 'engineCode', v: 'CVKB / DEMA · 1,984 cc' },
                  { k: 'output', v: { en: '140 kW (190 HP)', de: '140 kW (190 PS)', ru: '140 кВт (190 л.с.)' } }
                ],
                note: { en: 'Miller-B-cycle 190 HP longitudinal EA888 combining clean dual injection with strong mid-range pull.', de: 'Miller-B-Zyklus (190 PS) mit sauberer Dual-Einspritzung und kräftigem Durchzug.', ru: 'Цикл Миллера (190 л.с.) с двойным впрыском и отличной эластичностью.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Sweet-Spot EA888 Gen3B 190 HP — Watch Water Pump Housing',
                strengths: ['Early pre-OPF models feature dual port+direct injection to minimize valve carbon.', 'Crisp 320 Nm torque while remaining calm and frugal on motorway trips.'],
                watchouts: ['Plastic water-pump/thermostat housing seepage between 80–135k km is very common.', 'Delayed oil changes shorten timing-chain tensioner life.'],
                beforeYouBuy: ['Inspect beneath the intake manifold for dried pink coolant crust.', 'Check documented 10–15k km oil changes and 60k km S tronic service.', 'Listen at cold start for quiet timing-chain tensioning.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (10–15k km) & cabin filter', cost: '€210–€290', ifIgnored: 'Chain tensioner wear', damageCost: '€950+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'S tronic oil (60k km) & spark plugs', cost: '€480–€680', ifIgnored: 'Mechatronic wear & misfires', damageCost: '€1,600+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water-pump / thermostat housing & coolant', cost: '€650–€980', ifIgnored: 'Coolant loss & overheat', damageCost: '€2,200–€3,600' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: '5-link front bushes & PCV oil separator', cost: '€650–€1,150', ifIgnored: 'Clunking axle & oil leaks', damageCost: '€1,400+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing chain stretch check & damper refresh', cost: '€820–€1,450', ifIgnored: 'Chain rattle & poor handling', damageCost: '€2,800–€4,500' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & turbo actuator check', cost: '€1,200–€1,950', ifIgnored: 'Chain skip or boost loss', damageCost: '€3,500–€5,500' }
                ]
              },
              de: {
                headline: 'Sweet-Spot EA888 Gen3B (190 PS) — Wasserpumpe prüfen',
                strengths: ['Frühe Versionen mit Dual-Einspritzung halten die Einlassventile sauber.', 'Starke 320 Nm bei gleichzeitig entspanntem Reiseverbrauch.'],
                watchouts: ['Undichtes Kunststoff-Thermostatgehäuse zwischen 80–135 Tkm ist häufig.', 'Lange LongLife-Intervalle belasten Steuerkette und Spanner.'],
                beforeYouBuy: ['Unter der Ansaugbrücke nach rosa Kühlmittelkrusten suchen.', 'Ölwechsel alle 10–15 Tkm und S-tronic-Service (60 Tkm) prüfen.', 'Kaltstart auf ruhigen Kettenlauf abhören.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel (10–15 Tkm) & Innenraumfilter', cost: '210–290 €', ifIgnored: 'Kettenspanner-Verschleiß', damageCost: '950 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'S-tronic-Öl (60 Tkm) & Zündkerzen', cost: '480–680 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostatgehäuse wechseln', cost: '650–980 €', ifIgnored: 'Überhitzung', damageCost: '2.200–3.600 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Obere 5-Lenker-Buchsen & Kurbelgehäuseentlüftung', cost: '650–1.150 €', ifIgnored: 'Poltern & Ölverlust', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Steuerkettenlängung & Stoßdämpfer prüfen', cost: '820–1.450 €', ifIgnored: 'Kettenrasseln', damageCost: '2.800–4.500 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz & Turbo-Gestänge prüfen', cost: '1.200–1.950 €', ifIgnored: 'Kettenübersprung', damageCost: '3.500–5.500 €' }
                ]
              },
              ru: {
                headline: 'Оптимальный EA888 Gen3B (190 л.с.) — следите за помпой',
                strengths: ['Ранние версии оснащены комбинированным впрыском против нагара.', 'Отличные 320 Н·м сочетаются с умеренным расходом на трассе.'],
                watchouts: ['Течь пластикового корпуса термостата и помпы к 80–135 тыс. км — частая болезнь.', 'Редкая замена масла сокращает ресурс натяжителя цепи.'],
                beforeYouBuy: ['Осмотрите зону под впуском на розовый налёт антифриза.', 'Проверьте замену масла раз в 10–15 тыс. км и ТО S tronic.', 'Послушайте холодный пуск на тишину цепи ГРМ.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла (10–15 тыс. км)', cost: '€210–290', ifIgnored: 'Износ натяжителя', damageCost: '€950+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло S tronic и свечи зажигания', cost: '€480–680', ifIgnored: 'Износ мехатроника', damageCost: '€1 600+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена корпуса помпы и термостата', cost: '€650–980', ifIgnored: 'Перегрев мотора', damageCost: '€2 200–3 600' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Верхние рычаги и маслоотделитель ВКГ', cost: '€650–1 150', ifIgnored: 'Стуки и течи масла', damageCost: '€1 400+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Проверка цепи ГРМ и амортизаторов', cost: '€820–1 450', ifIgnored: 'Шум цепи', damageCost: '€2 800–4 500' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Комплект цепи ГРМ и актуатор турбины', cost: '€1 200–1 950', ifIgnored: 'Перескок цепи', damageCost: '€3 500–5 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['DL382 Wet S tronic', '60k km Oil Service'], de: ['DL382 Nass-S tronic', '60-Tkm-Ölwechsel'], ru: ['Мокрый DL382', 'ТО раз в 60 тыс. км'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MLB Evo', 'Check Radar'], de: ['Reife Elektronik', 'Radar prüfen'], ru: ['Зрелая сеть', 'Проверить радар'] } },
          rideNoiseComfort: { score: 8.8, badges: { en: ['~65 dB Quiet Cabin', '5-Link Comfort'], de: ['~65 dB Sehr leise', '5-Lenker-Komfort'], ru: ['~65 дБ Очень тихо', 'Мягкая 5-рычажка'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', 'Physical MMI Dial'], de: ['Top-Verarbeitung', 'MMI-Drehrad'], ru: ['Эталон сборки', 'Шайба MMI'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', 'Pre Sense City'], de: ['5★ Euro NCAP', 'Pre Sense City'], ru: ['5★ Euro NCAP', 'Pre Sense City'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.3, badges: { en: ['1,700 kg Braked', '90 kg Roof'], de: ['1.700 kg Zuglast', '90 kg Dachlast'], ru: ['1 700 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 8.3, badges: { en: ['7.3s 0–100 km/h', '238 km/h Vmax'], de: ['7,3s 0–100 km/h', '238 km/h Spitze'], ru: ['7,3с до 100', '238 км/ч'] } },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm @ 1,450', 'Strong Pull'], de: ['320 Nm ab 1.450', 'Kräftiger Zug'], ru: ['320 Н·м с 1 450', 'Мощный подхват'] } },
          handlingAgility: { score: 7.9, badges: { en: ['Planted Balance', 'Crisp Turn-In'], de: ['Satte Balance', 'Präzises Einlenken'], ru: ['Точный баланс', 'Чёткий вход'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['~34.2m Stop', '4× Disc Brakes'], de: ['~34,2m Bremsweg', '4× Scheiben'], ru: ['~34,2м тормоз', '4× диски'] } },
          efficiencyFuel: { score: 6.6, badges: { en: ['6.6–7.4 L/100km', '54L Tank'], de: ['6,6–7,4 L/100km', '54L Tank'], ru: ['6,6–7,4 л/100 км', 'Бак 54 л'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 6 / 6d-TEMP', '2.0L Tax Class'], de: ['Euro 6 / 6d-TEMP', '2.0L Steuer'], ru: ['Euro 6 / 6d-TEMP', 'Налог 2.0'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Chain · 10–15k Oil', 'S tronic Service'], de: ['Kette · 10–15k Öl', 'S-tronic-Service'], ru: ['Цепь · масло 10–15к', 'ТО S tronic'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & PCV valve check', de: 'Zündkerzen & Kurbelgehäuseentlüftung prüfen', ru: 'Свечи и проверка ВКГ' }, cost: '€240–€360' },
                { when: { en: '120,000 km', de: '120.000 km', ru: '120 000 км' }, action: { en: 'Coolant flush & drive belt check', de: 'Kühlmittel & Keilrippenriemen', ru: 'Антифриз и приводной ремень' }, cost: '€260–€420' }
              ],
              critical: [
                { when: { en: '85,000–135,000 km', de: '85.000–135.000 km', ru: '85–135 тыс. км' }, action: { en: 'Water-pump / thermostat housing module', de: 'Wasserpumpen- / Thermostatgehäuse', ru: 'Модуль помпы и термостата' }, cost: '€650–€980', risk: { en: 'Coolant leak and overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка антифриза и перегрев' }, damage: '€2,200–€3,600' },
                { when: { en: '120,000–160,000 km', de: '120.000–160.000 km', ru: '120–160 тыс. км' }, action: { en: 'Upper 5-link front control-arm bushes', de: 'Obere 5-Lenker-Querlenkerbuchsen vorn', ru: 'Верхние передние рычаги 5-рычажки' }, cost: '€580–€950', risk: { en: 'Clunking axle & uneven tyre wear', de: 'Poltern & einseitiger Reifenverschleiß', ru: 'Стуки и износ шин' }, damage: '€1,300+' }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: { en: ['Sweet-Spot Petrol', 'Fast Resale'], de: ['Beliebter Benziner', 'Schneller Verkauf'], ru: ['Хит бензин', 'Быстрая продажа'] } }
        }
      },
      {
        id: '2.0-tfsi-204',
        defaultGearboxId: '7-stronic',
        gearboxes: [{ id: '7-stronic', isDefault: true }],
        buyerFitGroup: 'tfsi-20',
        dossierGroup: 'b9-chassis',
        fuelType: 'petrol',
        hp: 204,
        drivetrain: 'FWD',
        engineBadge: '40 TFSI MHEV • 204 HP',
        engineSubLabel: {
          en: '2.0L Turbo MHEV (07/2020–06/2024) • 7-S tronic',
          de: '2.0L Turbo MHEV (07/2020–06/2024) • 7-S tronic',
          ru: '2.0L Турбо MHEV (07/2020–06/2024) • 7-S tronic'
        },
        originalMsrp: { en: '€43,400 New', de: '43.400 € Neu', ru: '€43 400 новый' },
        estUsedPrice: '€27,800',
        perkLabel: { en: 'EA888 evo4 MHEV • 7.1s Pace', de: 'EA888 evo4 MHEV • 7,1s Sprint', ru: 'EA888 evo4 MHEV • 7,1с' },
        remarkablePositives: {
          en: ['Refined EA888 evo4 with 350 bar injection', 'Brisk 7.1s sprint and 241 km/h top speed', 'Whisper-quiet 65 dB Facelift cabin', '495–1,495 L Avant boot with 40/20/40 split', 'Euro 6d compliance with strong resale'],
          de: ['Moderner EA888 evo4 mit 350-bar-Einspritzung', 'Flotte 7,1 s und 241 km/h Spitze', 'Sehr leiser 65-dB-Facelift-Innenraum', '495–1.495 L Avant-Kofferraum mit 40/20/40-Teilung', 'Euro 6d mit hohem Werterhalt'],
          ru: ['Современный EA888 evo4 со впрыском 350 бар', 'Разгон 7,1 с и максималка 241 км/ч', 'Очень тихий салон рестайлинга (~65 дБ)', 'Багажник Avant 495–1 495 л со спинкой 40/20/40', 'Нормы Euro 6d и высокая ликвидность']
        },
        notableNegatives: {
          en: ['Plastic water-pump housing remains a watch item', '12V MHEV starter-generator adds complexity', 'No manual gearbox option on Facelift 40 TFSI', 'Tall centre tunnel cramps rear middle seat', 'Higher used purchase price than pre-FL 190 HP'],
          de: ['Kunststoff-Wasserpumpe bleibt typischer Prüfpunkt', '12V-MHEV-Riemenstartergenerator als Zusatzbauteil', 'Kein Schaltgetriebe beim Facelift 40 TFSI', 'Hoher Mitteltunnel schränkt mittleren Fondplatz ein', 'Deutlich teurer als der Vorfacelift mit 190 PS'],
          ru: ['Пластиковая помпа требует внимания', 'Стартер-генератор 12В усложняет узел', 'Нет механики на рестайлинговом 40 TFSI', 'Высокий тоннель мешает третьему пассажиру сзади', 'Заметно дороже дорестайлингового 190 л.с.']
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo TFSI MHEV (evo4)', de: '2.0L Reihenvierzylinder Turbo MHEV (evo4)', ru: '2.0L R4 Турбо MHEV (evo4)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          towingBraked: '1,700 kg',
          sprint0100: '7.1 s',
          topSpeed: '241 km/h',
          peakTorque: '320 Nm @ 1,450 rpm',
          passingPunch: { en: 'Strong · Effortless Autobahn Pull', de: 'Kräftig · Souveräner Durchzug', ru: 'Мощный подхват на трассе' },
          realWorldFuel: '6.5–7.3 L/100km',
          tankRange: '54 L (~780 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['DMSA / DMTC evo4', 'Chain Drive'], de: ['DMSA / DMTC evo4', 'Steuerkette'], ru: ['Цепной DMSA evo4', 'Впрыск 350 бар'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '40 TFSI MHEV (204) EA888 evo4', de: '40 TFSI MHEV (204) EA888 evo4', ru: '40 TFSI MHEV (204) EA888 evo4' } },
                  { k: 'engineCode', v: 'DMSA / DMTC · 1,984 cc' },
                  { k: 'output', v: { en: '150 kW (204 HP)', de: '150 kW (204 PS)', ru: '150 кВт (204 л.с.)' } }
                ],
                note: { en: 'Latest evo4 2.0 TFSI with 12V mild-hybrid coasting and quick wet DL382 S tronic.', de: 'Aktueller EA888 evo4 mit 12V-Mild-Hybrid und nassem DL382 S tronic.', ru: 'Свежий EA888 evo4 с мягким гибридом 12В и мокрым роботом DL382.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Modern EA888 evo4 204 HP — Refined & Quick, Check Coolant Housing',
                strengths: ['Smooth 12V mild-hybrid coasting trims motorway fuel burn.', 'Robust bottom end and crisp DL382 wet dual-clutch pairing.'],
                watchouts: ['Thermostat/water-pump housing remains a known wear item around 85–130k km.', 'OPF filter dislikes exclusively short cold city journeys.'],
                beforeYouBuy: ['Inspect under the intake manifold for pink coolant crust.', 'Verify smooth 12V mild-hybrid restart during start-stop.', 'Check 10–15k km oil intervals and 60k km S tronic service.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (10–15k km) & cabin filter', cost: '€210–€290', ifIgnored: 'Chain tensioner wear', damageCost: '€950+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'S tronic oil (60k km) & spark plugs', cost: '€480–€680', ifIgnored: 'Mechatronic wear & misfires', damageCost: '€1,600+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water-pump / thermostat housing & coolant', cost: '€650–€980', ifIgnored: 'Coolant loss & overheat', damageCost: '€2,200–€3,600' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: '5-link front bushes & PCV separator', cost: '€650–€1,150', ifIgnored: 'Clunking axle & oil mist', damageCost: '€1,400+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Intake valve clean & chain stretch check', cost: '€800–€1,400', ifIgnored: 'Rough idle & chain rattle', damageCost: '€2,800–€4,200' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & turbo inspection', cost: '€1,200–€1,950', ifIgnored: 'Chain skip or boost loss', damageCost: '€3,500–€5,500' }
                ]
              },
              de: {
                headline: 'Moderner EA888 evo4 (204 PS) — Schnell & kultiviert, Pumpe prüfen',
                strengths: ['12V-Mild-Hybrid ermöglicht segelndes Gleiten und senkt Verbrauch.', 'Stabile Basis kombiniert mit nassem DL382-S-tronic.'],
                watchouts: ['Thermostat-/Wasserpumpengehäuse bleibt zwischen 85–130 Tkm ein Prüfpunkt.', 'OPF mag gelegentliche warme Landstraßen- oder Autobahnfahrten.'],
                beforeYouBuy: ['Unter der Ansaugbrücke nach rosa Kühlmittelspuren schauen.', 'Sanftes Start-Stopp-Verhalten des 12V-MHEV testen.', 'Ölwechsel (10–15 Tkm) und S-tronic-Service (60 Tkm) prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel (10–15 Tkm) & Innenraumfilter', cost: '210–290 €', ifIgnored: 'Kettenspanner-Verschleiß', damageCost: '950 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'S-tronic-Öl (60 Tkm) & Zündkerzen', cost: '480–680 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostatgehäuse wechseln', cost: '650–980 €', ifIgnored: 'Überhitzung', damageCost: '2.200–3.600 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Obere 5-Lenker-Buchsen & Kurbelgehäuseentlüftung', cost: '650–1.150 €', ifIgnored: 'Poltern & Ölverlust', damageCost: '1.400 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Einlassventile reinigen & Kette prüfen', cost: '800–1.400 €', ifIgnored: 'Ruckeln & Kettenrasseln', damageCost: '2.800–4.200 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz & Turbo prüfen', cost: '1.200–1.950 €', ifIgnored: 'Kettenübersprung', damageCost: '3.500–5.500 €' }
                ]
              },
              ru: {
                headline: 'Свежий EA888 evo4 (204 л.с.) — быстрый и тихий, следите за помпой',
                strengths: ['Движение накатом MHEV 12В снижает расход на трассе.', 'Крепкий блок в паре с мокрым роботом DL382.'],
                watchouts: ['Корпус термостата и помпы может подтекать к 85–130 тыс. км.', 'OPF не любит исключительно короткие городские поездки.'],
                beforeYouBuy: ['Осмотрите зону под впуском на розовый налёт антифриза.', 'Проверьте плавность перезапуска 12V MHEV.', 'Убедитесь в замене масла раз в 10–15 тыс. км и ТО S tronic.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла (10–15 тыс. км)', cost: '€210–290', ifIgnored: 'Износ натяжителя', damageCost: '€950+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло S tronic и свечи', cost: '€480–680', ifIgnored: 'Износ мехатроника', damageCost: '€1 600+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена корпуса помпы и термостата', cost: '€650–980', ifIgnored: 'Перегрев', damageCost: '€2 200–3 600' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Верхние рычаги и ВКГ', cost: '€650–1 150', ifIgnored: 'Стуки и течи', damageCost: '€1 400+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Чистка впуска и проверка цепи', cost: '€800–1 400', ifIgnored: 'Неровный ход', damageCost: '€2 800–4 200' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Комплект цепи ГРМ и ревизия турбины', cost: '€1 200–1 950', ifIgnored: 'Перескок цепи', damageCost: '€3 500–5 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['DL382 Wet S tronic', '60k km Oil Service'], de: ['DL382 Nass-S tronic', '60-Tkm-Ölwechsel'], ru: ['Мокрый DL382', 'ТО раз в 60 тыс. км'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['12V MHEV / MIB3', 'Check Radar'], de: ['12V MHEV / MIB3', 'Radar prüfen'], ru: ['12В MHEV / MIB3', 'Проверить радар'] } },
          rideNoiseComfort: { score: 8.8, badges: { en: ['~65 dB Quiet Cabin', '5-Link Comfort'], de: ['~65 dB Sehr leise', '5-Lenker-Komfort'], ru: ['~65 дБ Очень тихо', 'Мягкая 5-рычажка'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', '10.1" Touch (FL)'], de: ['Top-Verarbeitung', '10,1"-Touch (FL)'], ru: ['Эталон сборки', 'Экран 10,1" (рест.)'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP', 'Pre Sense City'], de: ['5★ Euro NCAP', 'Pre Sense City'], ru: ['5★ Euro NCAP', 'Pre Sense City'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.3, badges: { en: ['1,700 kg Braked', '90 kg Roof'], de: ['1.700 kg Zuglast', '90 kg Dachlast'], ru: ['1 700 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 8.4, badges: { en: ['7.1s 0–100 km/h', '241 km/h Vmax'], de: ['7,1s 0–100 km/h', '241 km/h Spitze'], ru: ['7,1с до 100', '241 км/ч'] } },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm @ 1,450', 'Strong Pull'], de: ['320 Nm ab 1.450', 'Kräftiger Zug'], ru: ['320 Н·м с 1 450', 'Мощный подхват'] } },
          handlingAgility: { score: 7.9, badges: { en: ['Planted Balance', 'Crisp Turn-In'], de: ['Satte Balance', 'Präzises Einlenken'], ru: ['Точный баланс', 'Чёткий вход'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['~34.2m Stop', '4× Disc Brakes'], de: ['~34,2m Bremsweg', '4× Scheiben'], ru: ['~34,2м тормоз', '4× диски'] } },
          efficiencyFuel: { score: 6.7, badges: { en: ['6.5–7.3 L/100km', '54L Tank'], de: ['6,5–7,3 L/100km', '54L Tank'], ru: ['6,5–7,3 л/100 км', 'Бак 54 л'] } },
          taxInsuranceNorm: { score: 7.1, badges: { en: ['Euro 6d · 2.0L Tax', 'Clean Zone Ready'], de: ['Euro 6d · 2.0L Steuer', 'Zukunftssicher'], ru: ['Euro 6d · Налог 2.0', 'Чистый въезд'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Chain · 10–15k Oil', 'S tronic Service'], de: ['Kette · 10–15k Öl', 'S-tronic-Service'], ru: ['Цепь · масло 10–15к', 'ТО S tronic'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & PCV check', de: 'Zündkerzen & Kurbelgehäuseentlüftung', ru: 'Свечи и проверка ВКГ' }, cost: '€240–€360' },
                { when: { en: '120,000 km', de: '120.000 km', ru: '120 000 км' }, action: { en: 'Coolant flush & drive belt check', de: 'Kühlmittel & Keilrippenriemen', ru: 'Антифриз и ремень' }, cost: '€260–€420' }
              ],
              critical: [
                { when: { en: '85,000–130,000 km', de: '85.000–130.000 km', ru: '85–130 тыс. км' }, action: { en: 'Water-pump / thermostat housing module', de: 'Wasserpumpen- / Thermostatgehäuse', ru: 'Модуль помпы и термостата' }, cost: '€650–€980', risk: { en: 'Coolant leak and overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка и перегрев' }, damage: '€2,200–€3,600' },
                { when: { en: '120,000–160,000 km', de: '120.000–160.000 km', ru: '120–160 тыс. км' }, action: { en: 'Upper 5-link front control-arm bushes', de: 'Obere 5-Lenker-Querlenkerbuchsen vorn', ru: 'Верхние передние рычаги 5-рычажки' }, cost: '€580–€950', risk: { en: 'Clunking axle & uneven tyre wear', de: 'Poltern & einseitiger Reifenverschleiß', ru: 'Стуки и износ шин' }, damage: '€1,300+' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Facelift Appeal', 'Euro 6d Demand'], de: ['Facelift gefragt', 'Euro-6d-Bonus'], ru: ['Спрос на рест.', 'Бонус Euro 6d'] } }
        }
      },
      {
        id: '2.0-tfsi-252',
        defaultGearboxId: '7-stronic',
        gearboxes: [{ id: '7-stronic', isDefault: true }],
        buyerFitGroup: 'tfsi-quattro',
        dossierGroup: 'b9-chassis',
        fuelType: 'petrol',
        hp: 252,
        drivetrain: 'AWD',
        engineBadge: '2.0 TFSI quattro • 252 HP',
        engineSubLabel: {
          en: '2.0L Turbo AWD (11/2015–06/2018) • 7-S tronic',
          de: '2.0L Turbo Allrad (11/2015–06/2018) • 7-S tronic',
          ru: '2.0L Турбо AWD (11/2015–06/2018) • 7-S tronic'
        },
        originalMsrp: { en: '€45,600 New', de: '45.600 € Neu', ru: '€45 600 новый' },
        estUsedPrice: '€23,900',
        perkLabel: { en: '5.8s Sprint • quattro Grip', de: '5,8s Sprint • quattro-Traktion', ru: '5,8с разгон • Зацеп quattro' },
        remarkablePositives: {
          en: ['Effortless 5.8s 0–100 km/h and 250 km/h limiter', 'All-weather quattro grip with zero wheelspin', 'Pre-OPF dual injection keeps valves cleaner', 'Refined 65 dB cabin with executive trim', '495–1,495 L Avant practicality'],
          de: ['Souveräne 5,8 s auf 100 und 250 km/h Spitze', 'Allwetter-quattro ohne Traktionsverlust', 'Vor-OPF Dual-Einspritzung gegen Verkokung', 'Sehr ruhiger 65-dB-Innenraum', 'Voller 495–1.495 L Avant-Nutzen'],
          ru: ['Уверенные 5,8 с до 100 и 250 км/ч', 'Полный привод quattro без пробуксовки', 'Комбин. впрыск без фильтра OPF', 'Тихий премиальный салон (~65 дБ)', 'Практичность Avant 495–1 495 л']
        },
        notableNegatives: {
          en: ['Thirsty 8.0–9.2 L/100km under spirited driving', 'Plastic water-pump housing seepage risk', 'Higher insurance & brake/tyre wear costs', 'Tall centre tunnel cramps rear middle seat', 'S tronic fluid & AWD coupling require servicing'],
          de: ['Durstiger bei flotter Fahrt (8,0–9,2 L/100km)', 'Kunststoff-Wasserpumpe bleibt Schwachstelle', 'Höhere Versicherungs- & Verschleißkosten', 'Hoher Mitteltunnel schränkt mittleren Fondplatz ein', 'S tronic & Allrad brauchen regelmäßigen Ölservice'],
          ru: ['Повышенный расход (8,0–9,2 л/100 км)', 'Пластиковый корпус помпы может подтекать', 'Выше страховка и расходники', 'Высокий тоннель мешает сзади по центру', 'S tronic и полный привод требуют ТО']
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo TFSI (EA888 Gen3)', de: '2.0L Reihenvierzylinder Turbo TFSI (Gen3)', ru: '2.0L R4 Турбо TFSI (EA888 Gen3)' },
          forcedInduction: '@turbo',
          injection: '@dualInj',
          driveline: '@awdOnDemand',
          tractionDiff: { en: 'AWD · quattro ultra', de: 'Allrad · quattro ultra', ru: 'Полный · quattro ultra' },
          braking1000: '~33.8 m',
          towingBraked: '1,900 kg',
          sprint0100: '5.8 s',
          topSpeed: '250 km/h',
          peakTorque: '370 Nm @ 1,600 rpm',
          passingPunch: { en: 'Rapid · Near-Hot-Hatch Surge', de: 'Sehr stark · Souveräner Antritt', ru: 'Мощный спурт на обгонах' },
          realWorldFuel: '8.0–9.2 L/100km',
          tankRange: '58 L (~675 km)',
          euroNorm: 'Euro 6b',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['CYRB EA888 Gen3', 'No OPF Filter'], de: ['CYRB EA888 Gen3', 'Ohne OPF'], ru: ['CYRB EA888 Gen3', 'Без OPF'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '2.0 TFSI quattro (252) EA888 Gen3', de: '2.0 TFSI quattro (252) EA888 Gen3', ru: '2.0 TFSI quattro (252) EA888 Gen3' } },
                  { k: 'engineCode', v: 'CYRB · 1,984 cc' },
                  { k: 'output', v: { en: '185 kW (252 HP)', de: '185 kW (252 PS)', ru: '185 кВт (252 л.с.)' } }
                ],
                note: { en: 'Potent pre-OPF EA888 Gen3 with 370 Nm and wet DL382 quattro drivetrain.', de: 'Kräftiger Vor-OPF EA888 Gen3 mit 370 Nm und nassem DL382-quattro.', ru: 'Бодрый дорестайлинговый EA888 Gen3 на 370 Н·м с мокрым DL382.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Fast EA888 Gen3 (252 HP) — Tough Block, Watch Water Pump & Tuning',
                strengths: ['Pre-OPF sound and dual injection resist intake carbon deposits.', 'Strong 370 Nm with effortless quattro wet-weather launch traction.'],
                watchouts: ['Water-pump/thermostat housing leaks are very common past 80,000 km.', 'Avoid heavily tuned examples with unknown software or missed DSG oil changes.'],
                beforeYouBuy: ['Inspect coolant level and crust around the water-pump housing.', 'Verify stock ECU status and 60,000 km S tronic service stamps.', 'Listen for cold-start chain quietness and check tyre tread uniformity (AWD).'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Strict 10–12k km synthetic oil changes', cost: '€220–€310', ifIgnored: 'Turbo & chain wear', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'S tronic oil (60k km), spark plugs & AWD check', cost: '€520–€740', ifIgnored: 'Mechatronic & misfire risk', damageCost: '€1,800+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water-pump / thermostat housing & coolant', cost: '€680–€1,020', ifIgnored: 'Sudden overheating', damageCost: '€2,400–€3,800' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: '5-link bushes, PCV & turbo actuator inspection', cost: '€720–€1,280', ifIgnored: 'Oil leaks & boost loss', damageCost: '€1,900+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing chain stretch check & big brake refresh', cost: '€950–€1,650', ifIgnored: 'Chain rattle & fading brakes', damageCost: '€3,000–€4,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & turbocharger rebuild', cost: '€1,350–€2,250', ifIgnored: 'Chain skip or turbo failure', damageCost: '€4,000–€6,000' }
                ]
              },
              de: {
                headline: 'Kräftiger EA888 Gen3 (252 PS) — Wasserpumpe & Historie prüfen',
                strengths: ['Vor-OPF-Klang und Dual-Einspritzung halten die Ventile sauberer.', '370 Nm mit souveränem quattro-Allrad bei jedem Wetter.'],
                watchouts: ['Undichtes Wasserpumpengehäuse ab ca. 80.000 km sehr häufig.', 'Unklare Leistungssteigerungen (Chiptuning) und verpasste DSG-Ölwechsel meiden.'],
                beforeYouBuy: ['Kühlmittelreste rund um die Wasserpumpe kontrollieren.', 'Serienzustand sowie 60.000-km-S-tronic-Service prüfen.', 'Auf gleichmäßige Profiltiefe aller vier Reifen (Allrad) achten.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Strikte 10–12-Tkm-Ölwechsel', cost: '220–310 €', ifIgnored: 'Turbo- & Kettenverschleiß', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'S-tronic-Öl (60 Tkm) & Zündkerzen', cost: '520–740 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostatgehäuse wechseln', cost: '680–1.020 €', ifIgnored: 'Überhitzung', damageCost: '2.400–3.800 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: '5-Lenker-Buchsen, KGE & Turbolader prüfen', cost: '720–1.280 €', ifIgnored: 'Ölverlust & Ladedruckverlust', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Steuerkette prüfen & Bremsen überholen', cost: '950–1.650 €', ifIgnored: 'Kettenrasseln', damageCost: '3.000–4.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz & Turbolader-Revision', cost: '1.350–2.250 €', ifIgnored: 'Motorschaden', damageCost: '4.000–6.000 €' }
                ]
              },
              ru: {
                headline: 'Бодрый EA888 Gen3 (252 л.с.) — проверьте помпу и отсутствие чипа',
                strengths: ['Нет фильтра OPF, комбинированный впрыск снижает нагар.', 'Момент 370 Н·м уверенно реализуется полным приводом quattro.'],
                watchouts: ['Помпа и термостат часто текут после 80 тыс. км.', 'Остерегайтесь машин с чип-тюнингом и пропусками ТО S tronic.'],
                beforeYouBuy: ['Осмотрите корпус помпы на розовые подтёки антифриза.', 'Проверьте сток-прошивку и замену масла в S tronic каждые 60 тыс. км.', 'Сверьте одинаковый износ всех четырёх шин (AWD).'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла каждые 10–12 тыс. км', cost: '€220–310', ifIgnored: 'Износ турбины и цепи', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло S tronic и свечи', cost: '€520–740', ifIgnored: 'Износ мехатроника', damageCost: '€1 800+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена корпуса помпы и термостата', cost: '€680–1 020', ifIgnored: 'Перегрев', damageCost: '€2 400–3 800' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Рычаги подвески, ВКГ и турбина', cost: '€720–1 280', ifIgnored: 'Течи масла и потеря тяги', damageCost: '€1 900+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Проверка цепи ГРМ и тормозов', cost: '€950–1 650', ifIgnored: 'Шум цепи', damageCost: '€3 000–4 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Комплект цепи ГРМ и ремонт турбины', cost: '€1 350–2 250', ifIgnored: 'Серьёзный ремонт мотора', damageCost: '€4 000–6 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['DL382 Wet S tronic', '60k km Oil Service'], de: ['DL382 Nass-S tronic', '60-Tkm-Ölwechsel'], ru: ['Мокрый DL382', 'ТО раз в 60 тыс. км'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Mature MLB Evo', 'Check Radar'], de: ['Reife Elektronik', 'Radar prüfen'], ru: ['Зрелая сеть', 'Проверить радар'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['~65 dB Quiet Cabin', 'Firm w/ 19"'], de: ['~65 dB Sehr leise', 'Straff mit 19"'], ru: ['~65 дБ Очень тихо', 'Жёстче на 19"'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', 'Physical MMI Dial'], de: ['Top-Verarbeitung', 'MMI-Drehrad'], ru: ['Эталон сборки', 'Шайба MMI'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP', 'quattro Stability'], de: ['5★ Euro NCAP', 'quattro-Stabilität'], ru: ['5★ Euro NCAP', 'Стабильность AWD'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.7, badges: { en: ['1,900 kg Braked', '90 kg Roof'], de: ['1.900 kg Zuglast', '90 kg Dachlast'], ru: ['1 900 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 9.4, badges: { en: ['5.8s 0–100 km/h', '250 km/h Vmax'], de: ['5,8s 0–100 km/h', '250 km/h Spitze'], ru: ['5,8с до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 8.7, badges: { en: ['370 Nm @ 1,600', 'Rapid Passing'], de: ['370 Nm ab 1.600', 'Sehr stark'], ru: ['370 Н·м с 1 600', 'Быстрый обгон'] } },
          handlingAgility: { score: 8.3, badges: { en: ['quattro Grip', 'Composed Cornering'], de: ['quattro-Traktion', 'Satt in Kurven'], ru: ['Зацеп quattro', 'Уверенно в дуге'] } },
          brakingPerformance: { score: 9.2, badges: { en: ['~33.8m Stop', 'Upgraded Discs'], de: ['~33,8m Bremsweg', 'Größere Scheiben'], ru: ['~33,8м тормоз', 'Усиленные диски'] } },
          efficiencyFuel: { score: 5.0, badges: { en: ['8.0–9.2 L/100km', '58L Tank'], de: ['8,0–9,2 L/100km', '58L Tank'], ru: ['8,0–9,2 л/100 км', 'Бак 58 л'] } },
          taxInsuranceNorm: { score: 6.1, badges: { en: ['Euro 6b · 252 HP', 'Higher Insurance'], de: ['Euro 6b · 252 PS', 'Höhere Klasse'], ru: ['Euro 6b · 252 л.с.', 'Выше страховка'] } },
          maintenanceRepairCosts: {
            score: 7.0,
            badges: { en: ['Chain · 10–12k Oil', 'quattro Service'], de: ['Kette · 10–12k Öl', 'quattro-Service'], ru: ['Цепь · масло 10–12к', 'ТО quattro'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & AWD fluid check', de: 'Zündkerzen & Allrad-Öl prüfen', ru: 'Свечи и масло полного привода' }, cost: '€320–€480' },
                { when: { en: '120,000 km', de: '120.000 km', ru: '120 000 км' }, action: { en: 'Coolant flush & drive belt check', de: 'Kühlmittel & Keilrippenriemen', ru: 'Антифриз и ремень' }, cost: '€280–€440' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Water-pump / thermostat housing module', de: 'Wasserpumpen- / Thermostatgehäuse', ru: 'Модуль помпы и термостата' }, cost: '€680–€1,020', risk: { en: 'Coolant leak and overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка и перегрев' }, damage: '€2,400–€3,800' },
                { when: { en: '120,000–160,000 km', de: '120.000–160.000 km', ru: '120–160 тыс. км' }, action: { en: 'Upper 5-link front control-arm bushes', de: 'Obere 5-Lenker-Querlenkerbuchsen vorn', ru: 'Верхние передние рычаги 5-рычажки' }, cost: '€620–€980', risk: { en: 'Clunking axle & uneven tyre wear', de: 'Poltern & einseitiger Reifenverschleiß', ru: 'Стуки и износ шин' }, damage: '€1,400+' }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: { en: ['Fast Petrol Demand', 'Rare Clean Stock'], de: ['Stark gefragt', 'Selten unverbastelt'], ru: ['Спрос на сток', 'Ликвидный AWD'] } }
        }
      },
      {
        id: '2.0-tfsi-245',
        defaultGearboxId: '7-stronic',
        gearboxes: [{ id: '7-stronic', isDefault: true }],
        buyerFitGroup: 'tfsi-quattro',
        dossierGroup: 'b9-chassis',
        fuelType: 'petrol',
        hp: 245,
        drivetrain: 'AWD',
        engineBadge: '45 TFSI quattro • 245 HP',
        engineSubLabel: {
          en: '2.0L Turbo OPF AWD (07/2018–06/2020) • 7-S tronic',
          de: '2.0L Turbo OPF Allrad (07/2018–06/2020) • 7-S tronic',
          ru: '2.0L Турбо OPF AWD (07/2018–06/2020) • 7-S tronic'
        },
        originalMsrp: { en: '€48,800 New', de: '48.800 € Neu', ru: '€48 800 новый' },
        estUsedPrice: '€27,400',
        perkLabel: { en: '5.8s Sprint • Euro 6d-TEMP OPF', de: '5,8s Sprint • Euro 6d-TEMP OPF', ru: '5,8с разгон • Euro 6d-TEMP' },
        remarkablePositives: {
          en: ['5.8s 0–100 km/h with effortless 250 km/h cruise', 'All-weather quattro grip & composed 5-link chassis', 'Updated Euro 6d-TEMP emissions with OPF filter', 'Whisper-quiet 65 dB executive cabin', '495–1,495 L Avant boot practicality'],
          de: ['5,8 s auf 100 mit souveränen 250 km/h Spitze', 'Allwetter-quattro und präzise 5-Lenker-Achse', 'Euro 6d-TEMP mit OPF für gute Umweltbilanz', 'Sehr ruhiger 65-dB-Innenraum', 'Voller 495–1.495 L Avant-Nutzen'],
          ru: ['5,8 с до 100 км/ч и уверенные 250 км/ч', 'Полный привод quattro и 5-рычажное шасси', 'Свежие нормы Euro 6d-TEMP с OPF', 'Тихий премиальный салон (~65 дБ)', 'Практичный багажник Avant 495–1 495 л']
        },
        notableNegatives: {
          en: ['Thirsty 7.9–9.1 L/100km in spirited driving', 'Plastic water-pump housing seepage risk', 'OPF prefers regular warm motorway drives', 'Tall centre tunnel cramps rear middle seat', 'Higher Audi insurance & brake/tyre costs'],
          de: ['Hoher Verbrauch (7,9–9,1 L/100km) bei zügiger Fahrt', 'Kunststoff-Wasserpumpe bleibt Prüfpunkt', 'OPF mag regelmäßige warme Langstrecken', 'Hoher Mitteltunnel schränkt mittleren Fondplatz ein', 'Höhere Versicherungs- & Verschleißkosten'],
          ru: ['Расход 7,9–9,1 л/100 км при активной езде', 'Пластиковая помпа требует проверки', 'Фильтр OPF не любит короткие поездки', 'Высокий тоннель мешает сзади по центру', 'Выше страховка и расходники']
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo TFSI OPF (DKNA)', de: '2.0L Reihenvierzylinder Turbo OPF (DKNA)', ru: '2.0L R4 Турбо OPF (DKNA)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          driveline: '@awdOnDemand',
          tractionDiff: { en: 'AWD · quattro ultra', de: 'Allrad · quattro ultra', ru: 'Полный · quattro ultra' },
          braking1000: '~33.8 m',
          towingBraked: '1,900 kg',
          sprint0100: '5.8 s',
          topSpeed: '250 km/h',
          peakTorque: '370 Nm @ 1,600 rpm',
          passingPunch: { en: 'Rapid · Effortless Overtaking', de: 'Sehr stark · Souveräner Durchzug', ru: 'Мощный подхват при обгонах' },
          realWorldFuel: '7.9–9.1 L/100km',
          tankRange: '58 L (~680 km)',
          euroNorm: 'Euro 6d-TEMP',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.8,
            badges: { en: ['DKNA Chain + OPF', 'Check Water Pump'], de: ['DKNA Kette + OPF', 'Wasserpumpe prüfen'], ru: ['Цепь DKNA + OPF', 'Проверить помпу'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '45 TFSI quattro (245) EA888 Gen3', de: '45 TFSI quattro (245) EA888 Gen3', ru: '45 TFSI quattro (245) EA888 Gen3' } },
                  { k: 'engineCode', v: 'DKNA · 1,984 cc' },
                  { k: 'output', v: { en: '180 kW (245 HP)', de: '180 kW (245 PS)', ru: '180 кВт (245 л.с.)' } }
                ],
                note: { en: 'OPF-equipped 245 HP evolution bridging pre-facelift 252 HP and facelift 265 HP MHEV.', de: 'OPF-Variante mit 245 PS als Brücke zwischen 252 PS (VFL) und 265 PS (FL).', ru: 'Версия на 245 л.с. с фильтром OPF между 252 л.с. и рестайлингом 265 л.с.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Refined 45 TFSI (245 HP) — Watch Coolant Housing & OPF Drives',
                strengths: ['Sturdy EA888 bottom end paired with crisp DL382 wet S tronic.', 'Effortless 370 Nm mid-range in all weather conditions.'],
                watchouts: ['Water-pump/thermostat housing seepage past 80–130k km.', 'Short-trip cars can accumulate OPF soot if never driven warm on motorways.'],
                beforeYouBuy: ['Inspect coolant level and pink crust around thermostat housing.', 'Check 10–15k km oil intervals and 60k km S tronic service.', 'Verify equal tyre tread wear across both axles (quattro).'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10–12k km synthetic oil changes', cost: '€220–€310', ifIgnored: 'Turbo & chain wear', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'S tronic oil (60k km) & spark plugs', cost: '€520–€740', ifIgnored: 'Mechatronic wear', damageCost: '€1,800+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water-pump / thermostat housing module', cost: '€680–€1,020', ifIgnored: 'Sudden overheating', damageCost: '€2,400–€3,800' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: '5-link bushes, PCV & intake clean', cost: '€750–€1,300', ifIgnored: 'Rough idle & oil leaks', damageCost: '€1,900+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing chain check & OPF inspection', cost: '€950–€1,650', ifIgnored: 'Chain rattle & backpressure', damageCost: '€3,000–€4,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & turbo inspection', cost: '€1,350–€2,250', ifIgnored: 'Chain skip', damageCost: '€4,000–€6,000' }
                ]
              },
              de: {
                headline: 'Kultivierter 45 TFSI (245 PS) — Wasserpumpe & OPF beachten',
                strengths: ['Robuste EA888-Basis gepaart mit nassem DL382-S-tronic.', 'Souveräne 370 Nm mit sicherer quattro-Traktion bei jedem Wetter.'],
                watchouts: ['Wasserpumpengehäuse schwitzt oft ab 80–130 Tkm.', 'Reine Kurzstrecke kann den OPF-Partikelfilter belasten.'],
                beforeYouBuy: ['Kühlmittelspuren am Thermostatgehäuse prüfen.', 'Kurze Ölwechsel und 60-Tkm-S-tronic-Service kontrollieren.', 'Reifenprofil an Vorder- und Hinterachse auf Gleichmäßigkeit prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10–12-Tkm-Ölwechsel', cost: '220–310 €', ifIgnored: 'Turbo- & Kettenverschleiß', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'S-tronic-Öl & Zündkerzen', cost: '520–740 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostatgehäuse', cost: '680–1.020 €', ifIgnored: 'Überhitzung', damageCost: '2.400–3.800 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: '5-Lenker-Buchsen, KGE & Einlass', cost: '750–1.300 €', ifIgnored: 'Ölverlust & Ruckeln', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Steuerkette & OPF prüfen', cost: '950–1.650 €', ifIgnored: 'Kettenrasseln', damageCost: '3.000–4.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz & Turbo prüfen', cost: '1.350–2.250 €', ifIgnored: 'Motorschaden', damageCost: '4.000–6.000 €' }
                ]
              },
              ru: {
                headline: 'Сбалансированный 45 TFSI (245 л.с.) — помпа и режим OPF',
                strengths: ['Крепкий EA888 в паре с мокрым DL382 S tronic.', '370 Н·м и полный привод quattro круглый год.'],
                watchouts: ['Корпус термостата и помпы может течь к 80–130 тыс. км.', 'Короткие поездки вредят фильтру OPF.'],
                beforeYouBuy: ['Проверьте следы антифриза у корпуса термостата.', 'Уточните замену масла раз в 10–15 тыс. км и ТО S tronic.', 'Оцените равномерность износа шин по осям.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла каждые 10–12 тыс. км', cost: '€220–310', ifIgnored: 'Износ турбины и цепи', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло S tronic и свечи', cost: '€520–740', ifIgnored: 'Износ мехатроника', damageCost: '€1 800+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена помпы и термостата', cost: '€680–1 020', ifIgnored: 'Перегрев', damageCost: '€2 400–3 800' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Рычаги, ВКГ и чистка впуска', cost: '€750–1 300', ifIgnored: 'Течи масла', damageCost: '€1 900+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Проверка цепи и OPF', cost: '€950–1 650', ifIgnored: 'Шум цепи', damageCost: '€3 000–4 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Комплект цепи и турбина', cost: '€1 350–2 250', ifIgnored: 'Перескок цепи', damageCost: '€4 000–6 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['DL382 Wet S tronic', '60k km Oil Service'], de: ['DL382 Nass-S tronic', '60-Tkm-Ölwechsel'], ru: ['Мокрый DL382', 'ТО раз в 60 тыс. км'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Mature MLB Evo', 'Check Radar'], de: ['Reife Elektronik', 'Radar prüfen'], ru: ['Зрелая сеть', 'Проверить радар'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['~65 dB Quiet Cabin', 'Firm w/ 19"'], de: ['~65 dB Sehr leise', 'Straff mit 19"'], ru: ['~65 дБ Очень тихо', 'Жёстче на 19"'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', 'Physical MMI Dial'], de: ['Top-Verarbeitung', 'MMI-Drehrad'], ru: ['Эталон сборки', 'Шайба MMI'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP', 'quattro Stability'], de: ['5★ Euro NCAP', 'quattro-Stabilität'], ru: ['5★ Euro NCAP', 'Стабильность AWD'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.7, badges: { en: ['1,900 kg Braked', '90 kg Roof'], de: ['1.900 kg Zuglast', '90 kg Dachlast'], ru: ['1 900 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 9.4, badges: { en: ['5.8s 0–100 km/h', '250 km/h Vmax'], de: ['5,8s 0–100 km/h', '250 km/h Spitze'], ru: ['5,8с до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 8.7, badges: { en: ['370 Nm @ 1,600', 'Rapid Passing'], de: ['370 Nm ab 1.600', 'Sehr stark'], ru: ['370 Н·м с 1 600', 'Быстрый обгон'] } },
          handlingAgility: { score: 8.3, badges: { en: ['quattro Grip', 'Composed Cornering'], de: ['quattro-Traktion', 'Satt in Kurven'], ru: ['Зацеп quattro', 'Уверенно в дуге'] } },
          brakingPerformance: { score: 9.2, badges: { en: ['~33.8m Stop', 'Upgraded Discs'], de: ['~33,8m Bremsweg', 'Größere Scheiben'], ru: ['~33,8м тормоз', 'Усиленные диски'] } },
          efficiencyFuel: { score: 5.1, badges: { en: ['7.9–9.1 L/100km', '58L Tank'], de: ['7,9–9,1 L/100km', '58L Tank'], ru: ['7,9–9,1 л/100 км', 'Бак 58 л'] } },
          taxInsuranceNorm: { score: 6.3, badges: { en: ['Euro 6d-TEMP', '245 HP Class'], de: ['Euro 6d-TEMP', '245 PS Klasse'], ru: ['Euro 6d-TEMP', 'Класс 245 л.с.'] } },
          maintenanceRepairCosts: {
            score: 7.1,
            badges: { en: ['Chain · 10–12k Oil', 'quattro Service'], de: ['Kette · 10–12k Öl', 'quattro-Service'], ru: ['Цепь · масло 10–12к', 'ТО quattro'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & AWD fluid check', de: 'Zündkerzen & Allrad-Öl prüfen', ru: 'Свечи и масло AWD' }, cost: '€320–€480' },
                { when: { en: '120,000 km', de: '120.000 km', ru: '120 000 км' }, action: { en: 'Coolant flush & drive belt check', de: 'Kühlmittel & Keilrippenriemen', ru: 'Антифриз и ремень' }, cost: '€280–€440' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Water-pump / thermostat housing module', de: 'Wasserpumpen- / Thermostatgehäuse', ru: 'Модуль помпы и термостата' }, cost: '€680–€1,020', risk: { en: 'Coolant leak and overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка и перегрев' }, damage: '€2,400–€3,800' },
                { when: { en: '120,000–160,000 km', de: '120.000–160.000 km', ru: '120–160 тыс. км' }, action: { en: 'Upper 5-link front control-arm bushes', de: 'Obere 5-Lenker-Querlenkerbuchsen vorn', ru: 'Верхние передние рычаги 5-рычажки' }, cost: '€620–€980', risk: { en: 'Clunking axle & uneven tyre wear', de: 'Poltern & einseitiger Reifenverschleiß', ru: 'Стуки и износ шин' }, damage: '€1,400+' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Strong Demand', 'Euro 6d-TEMP'], de: ['Stark gefragt', 'Euro 6d-TEMP'], ru: ['Хороший спрос', 'Euro 6d-TEMP'] } }
        }
      },
      {
        id: '2.0-tfsi-265',
        defaultGearboxId: '7-stronic',
        gearboxes: [{ id: '7-stronic', isDefault: true }],
        buyerFitGroup: 'tfsi-quattro',
        dossierGroup: 'b9-chassis',
        fuelType: 'petrol',
        hp: 265,
        drivetrain: 'AWD',
        engineBadge: '45 TFSI MHEV quattro • 265 HP',
        engineSubLabel: {
          en: '2.0L Turbo MHEV AWD (07/2020–06/2024) • 7-S tronic',
          de: '2.0L Turbo MHEV Allrad (07/2020–06/2024) • 7-S tronic',
          ru: '2.0L Турбо MHEV AWD (07/2020–06/2024) • 7-S tronic'
        },
        originalMsrp: { en: '€51,200 New', de: '51.200 € Neu', ru: '€51 200 новый' },
        estUsedPrice: '€31,800',
        perkLabel: { en: '5.5s Sprint • Flagship 4-Cyl', de: '5,5s Sprint • Top-Vierzylinder', ru: '5,5с разгон • Топ 4-цил.' },
        remarkablePositives: {
          en: ['Blistering 5.5s 0–100 km/h non-S4 flagship pace', 'All-weather quattro ultra grip & 370 Nm punch', 'Refined EA888 evo4 with 12V mild-hybrid coasting', 'Whisper-quiet 65 dB Facelift cabin', 'Euro 6d compliance & 495 L Avant boot'],
          de: ['Sehr schnelle 5,5 s auf 100 km/h (Top-Vierzylinder)', 'Allwetter-quattro-ultra und 370 Nm Durchzug', 'Moderner EA888 evo4 mit 12V-Mild-Hybrid', 'Sehr ruhiger 65-dB-Facelift-Innenraum', 'Euro 6d und voller 495 L Avant-Nutzen'],
          ru: ['Мощные 5,5 с до 100 км/ч (флагман среди R4)', 'Полный привод quattro ultra и 370 Н·м', 'Свежий EA888 evo4 с мягким гибридом 12В', 'Тихий салон рестайлинга (~65 дБ)', 'Нормы Euro 6d и багажник Avant 495 л']
        },
        notableNegatives: {
          en: ['Highest purchase price among non-S4 petrol A4s', 'Fuel burn reaches 8.0–9.2 L/100km under load', 'Plastic water-pump housing remains watch item', 'Tall centre tunnel cramps rear middle seat', 'Higher insurance, tyre & brake maintenance'],
          de: ['Teuerster Nicht-S4-Benziner auf dem Gebrauchtmarkt', 'Verbrauch bei flotter Fahrt 8,0–9,2 L/100km', 'Kunststoff-Wasserpumpe bleibt Prüfpunkt', 'Hoher Mitteltunnel schränkt mittleren Fondplatz ein', 'Höhere Versicherungs- & Verschleißkosten'],
          ru: ['Самый дорогой бензиновый A4 без учёта S4', 'Расход под нагрузкой 8,0–9,2 л/100 км', 'Пластиковая помпа требует внимания', 'Высокий тоннель мешает сзади по центру', 'Выше страховка и стоимость расходников']
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo TFSI MHEV (evo4)', de: '2.0L Reihenvierzylinder Turbo MHEV (evo4)', ru: '2.0L R4 Турбо MHEV (evo4)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          driveline: '@awdOnDemand',
          tractionDiff: { en: 'AWD · quattro ultra', de: 'Allrad · quattro ultra', ru: 'Полный · quattro ultra' },
          braking1000: '~33.8 m',
          towingBraked: '1,900 kg',
          sprint0100: '5.5 s',
          topSpeed: '250 km/h',
          peakTorque: '370 Nm @ 1,600 rpm',
          passingPunch: { en: 'Explosive · Near-S4 Effortlessness', de: 'Brachial · Fast auf S4-Niveau', ru: 'Мощнейший разгон почти как у S4' },
          realWorldFuel: '8.0–9.2 L/100km',
          tankRange: '58 L (~675 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.8,
            badges: { en: ['DMTA evo4 Chain', 'Check Water Pump'], de: ['DMTA evo4 Kette', 'Wasserpumpe prüfen'], ru: ['Цепной DMTA evo4', 'Проверить помпу'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '45 TFSI MHEV quattro (265) evo4', de: '45 TFSI MHEV quattro (265) evo4', ru: '45 TFSI MHEV quattro (265) evo4' } },
                  { k: 'engineCode', v: 'DMTA · 1,984 cc' },
                  { k: 'output', v: { en: '195 kW (265 HP)', de: '195 kW (265 PS)', ru: '195 кВт (265 л.с.)' } }
                ],
                note: { en: 'Flagship non-S4 4-cylinder EA888 evo4 with 265 HP, 12V MHEV, and quattro ultra.', de: 'Top-Vierzylinder EA888 evo4 mit 265 PS, 12V-MHEV und quattro ultra.', ru: 'Флагманский 4-цилиндровый EA888 evo4 на 265 л.с. с MHEV 12В и quattro ultra.' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Flagship 4-Cyl EA888 evo4 (265 HP) — Fast, Check Pump & History',
                strengths: ['Delivers near-S4 sprint performance with lighter front-end weight.', 'Latest evo4 internals and wet DL382 handle daily commuting smoothly.'],
                watchouts: ['Water-pump/thermostat housing seepage remains a known EA888 weak spot.', 'Verify stock ECU — 265 HP cars are popular tuning candidates.'],
                beforeYouBuy: ['Inspect beneath the intake manifold for pink coolant crust.', 'Verify 10–12k km oil changes, 60k km S tronic service, and stock tune.', 'Check matching tyre depths across front and rear axles.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10–12k km synthetic oil changes', cost: '€220–€310', ifIgnored: 'Turbo & chain wear', damageCost: '€1,200+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'S tronic oil (60k km) & spark plugs', cost: '€520–€740', ifIgnored: 'Mechatronic wear', damageCost: '€1,800+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water-pump / thermostat housing module', cost: '€680–€1,020', ifIgnored: 'Overheating', damageCost: '€2,400–€3,800' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: '5-link bushes, PCV & intake clean', cost: '€750–€1,300', ifIgnored: 'Oil leaks & rough idle', damageCost: '€1,900+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing chain check & brake discs', cost: '€980–€1,680', ifIgnored: 'Chain rattle', damageCost: '€3,000–€4,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & turbo rebuild', cost: '€1,350–€2,250', ifIgnored: 'Chain skip', damageCost: '€4,000–€6,000' }
                ]
              },
              de: {
                headline: 'Top-Vierzylinder EA888 evo4 (265 PS) — Pumpe & Tuning prüfen',
                strengths: ['Fast auf S4-Niveau beim Sprint, aber leichter auf der Vorderachse.', 'Moderne evo4-Technik und nasses DL382 sind alltagstauglich und robust.'],
                watchouts: ['Wasserpumpengehäuse bleibt auch beim evo4 ein bekannter Prüfpunkt.', 'Serienzustand prüfen, da der 265-PS-Motor oft gechipt wird.'],
                beforeYouBuy: ['Unter der Ansaugbrücke nach rosa Kühlmittelspuren suchen.', 'Kurze Ölwechsel, 60-Tkm-S-tronic-Service und Serienzustand prüfen.', 'Auf gleichmäßige Profiltiefe aller vier Reifen achten.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10–12-Tkm-Ölwechsel', cost: '220–310 €', ifIgnored: 'Turbo- & Kettenverschleiß', damageCost: '1.200 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'S-tronic-Öl & Zündkerzen', cost: '520–740 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostatgehäuse', cost: '680–1.020 €', ifIgnored: 'Überhitzung', damageCost: '2.400–3.800 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: '5-Lenker-Buchsen, KGE & Einlass', cost: '750–1.300 €', ifIgnored: 'Ölverlust & Ruckeln', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Steuerkette & Bremsscheiben prüfen', cost: '980–1.680 €', ifIgnored: 'Kettenrasseln', damageCost: '3.000–4.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz & Turbo-Revision', cost: '1.350–2.250 €', ifIgnored: 'Motorschaden', damageCost: '4.000–6.000 €' }
                ]
              },
              ru: {
                headline: 'Флагманский 4-цил. EA888 evo4 (265 л.с.) — помпа и история',
                strengths: ['Разгон почти как у S4 при более лёгкой передней оси.', 'Современное железо evo4 и мокрый робот DL382.'],
                watchouts: ['Корпус помпы и термостата остаётся слабым местом.', 'Проверяйте отсутствие чип-тюнинга — мотор популярен у тюнеров.'],
                beforeYouBuy: ['Осмотрите зону под впуском на розовый налёт антифриза.', 'Проверьте масло раз в 10–12 тыс. км, ТО S tronic и сток-прошивку.', 'Сверьте одинаковый износ шин на обеих осях.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла каждые 10–12 тыс. км', cost: '€220–310', ifIgnored: 'Износ турбины', damageCost: '€1 200+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло S tronic и свечи', cost: '€520–740', ifIgnored: 'Износ мехатроника', damageCost: '€1 800+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена помпы и термостата', cost: '€680–1 020', ifIgnored: 'Перегрев', damageCost: '€2 400–3 800' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Рычаги, ВКГ и впуск', cost: '€750–1 300', ifIgnored: 'Течи масла', damageCost: '€1 900+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Проверка цепи и тормозов', cost: '€980–1 680', ifIgnored: 'Шум цепи', damageCost: '€3 000–4 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Комплект цепи и турбина', cost: '€1 350–2 250', ifIgnored: 'Перескок цепи', damageCost: '€4 000–6 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['DL382 Wet S tronic', '60k km Oil Service'], de: ['DL382 Nass-S tronic', '60-Tkm-Ölwechsel'], ru: ['Мокрый DL382', 'ТО раз в 60 тыс. км'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['12V MHEV / MIB3', 'Check Radar'], de: ['12V MHEV / MIB3', 'Radar prüfen'], ru: ['12В MHEV / MIB3', 'Проверить радар'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['~65 dB Quiet Cabin', 'Firm w/ 19"'], de: ['~65 dB Sehr leise', 'Straff mit 19"'], ru: ['~65 дБ Очень тихо', 'Жёстче на 19"'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', '10.1" Touch (FL)'], de: ['Top-Verarbeitung', '10,1"-Touch (FL)'], ru: ['Эталон сборки', 'Экран 10,1" (рест.)'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP', 'quattro Stability'], de: ['5★ Euro NCAP', 'quattro-Stabilität'], ru: ['5★ Euro NCAP', 'Стабильность AWD'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.7, badges: { en: ['1,900 kg Braked', '90 kg Roof'], de: ['1.900 kg Zuglast', '90 kg Dachlast'], ru: ['1 900 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 9.6, badges: { en: ['5.5s 0–100 km/h', '250 km/h Vmax'], de: ['5,5s 0–100 km/h', '250 km/h Spitze'], ru: ['5,5с до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 8.7, badges: { en: ['370 Nm @ 1,600', 'Rapid Passing'], de: ['370 Nm ab 1.600', 'Sehr stark'], ru: ['370 Н·м с 1 600', 'Быстрый обгон'] } },
          handlingAgility: { score: 8.4, badges: { en: ['quattro Grip', 'Sharp Balance'], de: ['quattro-Traktion', 'Scharfe Balance'], ru: ['Зацеп quattro', 'Острый баланс'] } },
          brakingPerformance: { score: 9.2, badges: { en: ['~33.8m Stop', 'Upgraded Discs'], de: ['~33,8m Bremsweg', 'Größere Scheiben'], ru: ['~33,8м тормоз', 'Усиленные диски'] } },
          efficiencyFuel: { score: 5.0, badges: { en: ['8.0–9.2 L/100km', '58L Tank'], de: ['8,0–9,2 L/100km', '58L Tank'], ru: ['8,0–9,2 л/100 км', 'Бак 58 л'] } },
          taxInsuranceNorm: { score: 5.8, badges: { en: ['Euro 6d · 265 HP', 'High Insurance'], de: ['Euro 6d · 265 PS', 'Hohe Klasse'], ru: ['Euro 6d · 265 л.с.', 'Дорогая страховка'] } },
          maintenanceRepairCosts: {
            score: 7.1,
            badges: { en: ['Chain · 10–12k Oil', 'quattro Service'], de: ['Kette · 10–12k Öl', 'quattro-Service'], ru: ['Цепь · масло 10–12к', 'ТО quattro'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & AWD fluid check', de: 'Zündkerzen & Allrad-Öl prüfen', ru: 'Свечи и масло AWD' }, cost: '€320–€480' },
                { when: { en: '120,000 km', de: '120.000 km', ru: '120 000 км' }, action: { en: 'Coolant flush & drive belt check', de: 'Kühlmittel & Keilrippenriemen', ru: 'Антифриз и ремень' }, cost: '€280–€440' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Water-pump / thermostat housing module', de: 'Wasserpumpen- / Thermostatgehäuse', ru: 'Модуль помпы и термостата' }, cost: '€680–€1,020', risk: { en: 'Coolant leak and overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка и перегрев' }, damage: '€2,400–€3,800' },
                { when: { en: '120,000–160,000 km', de: '120.000–160.000 km', ru: '120–160 тыс. км' }, action: { en: 'Upper 5-link front control-arm bushes', de: 'Obere 5-Lenker-Querlenkerbuchsen vorn', ru: 'Верхние передние рычаги 5-рычажки' }, cost: '€620–€980', risk: { en: 'Clunking axle & uneven tyre wear', de: 'Poltern & einseitiger Reifenverschleiß', ru: 'Стуки и износ шин' }, damage: '€1,400+' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Flagship Appeal', 'Euro 6d Demand'], de: ['Top-Modell gefragt', 'Euro-6d-Bonus'], ru: ['Спрос на топ', 'Бонус Euro 6d'] } }
        }
      },
      {
        id: '2.0-gtron-170',
        defaultGearboxId: '7-stronic',
        gearboxes: [
          {
            id: '6-mt',
            estUsedPrice: '€18,200',
            specOverrides: { sprint0100: '8.5 s', topSpeed: '223 km/h', realWorldFuel: '6.0–6.8 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.7, badges: { en: ['8.5s 0–100 km/h'], de: ['8,5s 0–100 km/h'], ru: ['8,5с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.8 L/100km'], de: ['6,0–6,8 L/100km'], ru: ['6,0–6,8 л/100 км'] } }
            }
          },
          { id: '7-stronic', isDefault: true }
        ],
        buyerFitGroup: 'gtron',
        dossierGroup: 'b9-chassis',
        fuelType: 'petrol',
        hp: 170,
        drivetrain: 'FWD',
        engineBadge: '40 g-tron CNG • 170 HP',
        engineSubLabel: {
          en: '2.0L Turbo CNG (08/2017–07/2022) • 6-MT / S tronic',
          de: '2.0L Turbo Erdgas (08/2017–07/2022) • 6-Gang / S tronic',
          ru: '2.0L Турбо CNG (08/2017–07/2022) • 6-МКПП / S tronic'
        },
        originalMsrp: { en: '€41,600 New', de: '41.600 € Neu', ru: '€41 600 новый' },
        estUsedPrice: '€19,500',
        perkLabel: { en: 'Ultra-Low CNG Costs • 170 HP', de: 'Günstige CNG-Kosten • 170 PS', ru: 'Дешёвый газ CNG • 170 л.с.' },
        remarkablePositives: {
          en: ['Very low fuel cost on natural gas (~4.2–4.8 kg/100km)', 'Smooth 170 HP EA888 refinement without diesel smell', 'Whisper-quiet 65 dB executive cabin', 'Clean CNG combustion yields low emissions', 'Still carries a 415–1,415 L Avant boot'],
          de: ['Sehr günstige Gaskosten (~4,2–4,8 kg CNG/100 km)', 'Ruhiger 170-PS-EA888 ohne Dieselgeruch', 'Sehr leiser 65-dB-Innenraum auf Langstrecke', 'Saubere Verbrennung mit niedrigen Emissionen', 'Weiterhin brauchbare 415–1.415 L Avant-Kofferraum'],
          ru: ['Очень низкие расходы на газ (~4,2–4,8 кг CNG/100 км)', 'Тихий 170-сильный EA888 без дизельного запаха', 'Очень тихий салон (~65 дБ) на трассе', 'Чистое сгорание метана', 'Сохраняет 415–1 415 л багажника Avant']
        },
        notableNegatives: {
          en: ['Smaller 415 L boot due to rear CNG tanks', 'Shrinking CNG station network limits touring', 'Mandatory periodic CNG tank visual inspections', 'Small reserve petrol tank limits gas-free range', 'Niche resale pool outside urban CNG hubs'],
          de: ['Kleinerer 415-L-Kofferraum wegen CNG-Tanks', 'Schrumpfendes Erdgas-Tankstellennetz in Europa', 'Regelmäßige CNG-Tankprüfung beim TÜV Pflicht', 'Kleiner Benzin-Reservetank (kurze Notreichweite)', 'Kleinerer Käuferkreis beim Wiederverkauf'],
          ru: ['Уменьшенный багажник 415 л из-за баллонов CNG', 'Сокращающаяся сеть газовых заправок', 'Обязательная периодическая проверка баллонов', 'Малый резервный бензобак', 'Узкий круг покупателей при перепродаже']
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo g-tron CNG (EA888)', de: '2.0L Reihenvierzylinder Turbo g-tron (CNG)', ru: '2.0L R4 Турбо g-tron CNG (EA888)' },
          forcedInduction: '@turbo',
          injection: '@dualInj',
          bootVolume: '415 L / 1,415 L',
          towingBraked: '1,500 kg',
          sprint0100: '8.4 s',
          topSpeed: '223 km/h',
          peakTorque: '270 Nm @ 1,650 rpm',
          passingPunch: { en: 'Smooth · Clean Mid-Range Pull', de: 'Gleichmäßig · Solider Durchzug', ru: 'Ровная тяга в середине' },
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '17.3 kg CNG + 25 L (~650 km)',
          euroNorm: 'Euro 6 / 6d',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod',
          resaleDemand: '@demNiche'
        },
        subStats: {
          powertrainDurability: {
            score: 7.9,
            badges: { en: ['CVLA / DRXA CNG', 'Hardened Valves'], de: ['CVLA / DRXA CNG', 'Gehärtete Ventile'], ru: ['CVLA / DRXA CNG', 'Усиленные клапаны'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '40 g-tron CNG (170) EA888 Gen3B', de: '40 g-tron CNG (170) EA888 Gen3B', ru: '40 g-tron CNG (170) EA888 Gen3B' } },
                  { k: 'engineCode', v: 'CVLA / DRXA · 1,984 cc' },
                  { k: 'output', v: { en: '125 kW (170 HP)', de: '125 kW (170 PS)', ru: '125 кВт (170 л.с.)' } }
                ],
                note: { en: 'Bivalent CNG/petrol EA888 using ~4.2–4.8 kg/100km CNG (shown as petrol-equiv. L/100km for comparison).', de: 'Bivalenter CNG-/Benzin-EA888 (~4,2–4,8 kg CNG/100 km, hier als Benzin-Äquivalent vergleichbar).', ru: 'Бивалентный CNG/бензин EA888 (~4,2–4,8 кг CNG/100 км, в шкале показан бенз. эквивалент).' }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Clean EA888 g-tron CNG — Verify Tank Inspection & Water Pump',
                strengths: ['Hardened valve seats and clean natural-gas combustion keep oil cleaner longer.', 'Dramatically lowers fuel bills where CNG stations are convenient.'],
                watchouts: ['Composite CNG cylinders must be checked for damage and pass inspection every 2 years.', 'Water-pump/thermostat housing seepage still applies around 90–140k km.'],
                beforeYouBuy: ['Confirm valid CNG tank inspection certificate with zero corrosion/impact marks.', 'Test smooth switching between CNG and petrol modes under load.', 'Check under-intake water-pump area for dried pink coolant crust.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change & CNG system leak check', cost: '€220–€310', ifIgnored: 'Valve/injector wear', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'S tronic oil (60k km), spark plugs & tank visual check', cost: '€520–€740', ifIgnored: 'Failed inspection & misfires', damageCost: '€1,600+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water-pump / thermostat housing & gas regulator check', cost: '€680–€1,080', ifIgnored: 'Coolant loss or gas pressure fault', damageCost: '€2,200–€3,600' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: '5-link front bushes & CNG injector inspection', cost: '€680–€1,220', ifIgnored: 'Clunking axle & rough gas idle', damageCost: '€1,500+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing chain check & tank strap inspection', cost: '€820–€1,450', ifIgnored: 'Chain rattle or MOT fail', damageCost: '€2,800–€4,200' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & full CNG pressure test', cost: '€1,250–€2,050', ifIgnored: 'Chain skip or tank certification fail', damageCost: '€3,500–€5,500' }
                ]
              },
              de: {
                headline: 'Sauberer EA888 g-tron CNG — Tankprüfung & Wasserpumpe prüfen',
                strengths: ['Gehärtete Ventilsitze und saubere Gasverbrennung halten das Öl lange klar.', 'Sehr günstige Kraftstoffkosten bei guter CNG-Infrastruktur.'],
                watchouts: ['CNG-Gastanks brauchen alle 2 Jahre eine Sichtprüfung ohne Beschädigungen.', 'Wasserpumpengehäuse neigt wie beim normalen EA888 zu Lecks.'],
                beforeYouBuy: ['Gültige CNG-Tankprüfung und schadfreie Unterböden prüfen.', 'Sauberen Wechsel zwischen Gas- und Benzinbetrieb unter Last testen.', 'Unter der Ansaugbrücke nach rosa Kühlmittelspuren schauen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel & CNG-Dichtheitsprüfung', cost: '220–310 €', ifIgnored: 'Ventilverschleiß', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'S-tronic-Öl, Kerzen & Tank-Sichtprüfung', cost: '520–740 €', ifIgnored: 'HU-Mangel / Aussetzer', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostat & Gasregler', cost: '680–1.080 €', ifIgnored: 'Überhitzung / Gasdruckfehler', damageCost: '2.200–3.600 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: '5-Lenker-Buchsen & CNG-Injektoren', cost: '680–1.220 €', ifIgnored: 'Poltern & unrunder Lauf', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Steuerkette & Tankbänder prüfen', cost: '820–1.450 €', ifIgnored: 'Kettenrasseln / HU-Mangel', damageCost: '2.800–4.200 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz & CNG-Druckprüfung', cost: '1.250–2.050 €', ifIgnored: 'Motorschaden', damageCost: '3.500–5.500 €' }
                ]
              },
              ru: {
                headline: 'Чистый EA888 g-tron CNG — проверьте баллоны и помпу',
                strengths: ['Усиленные сёдла клапанов и чистое сгорание метана берегут масло.', 'Очень низкая стоимость километра при наличии заправок CNG.'],
                watchouts: ['Баллоны CNG требуют регулярной инспекции на отсутствие повреждений.', 'Корпус помпы и термостата остаётся слабым местом EA888.'],
                beforeYouBuy: ['Проверьте сертификат осмотра баллонов CNG и состояние защиты.', 'Протестируйте плавный переход между газом и бензином.', 'Осмотрите зону под впуском на розовый налёт антифриза.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла и проверка герметичности CNG', cost: '€220–310', ifIgnored: 'Износ форсунок', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло S tronic, свечи и осмотр баллонов', cost: '€520–740', ifIgnored: 'Провал ТО', damageCost: '€1 600+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Помпа, термостат и газовый редуктор', cost: '€680–1 080', ifIgnored: 'Перегрев', damageCost: '€2 200–3 600' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Верхние рычаги и форсунки CNG', cost: '€680–1 220', ifIgnored: 'Стуки и вибрации', damageCost: '€1 500+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Цепь ГРМ и крепления баллонов', cost: '€820–1 450', ifIgnored: 'Шум цепи', damageCost: '€2 800–4 200' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Комплект цепи и опрессовка CNG', cost: '€1 250–2 050', ifIgnored: 'Перескок цепи', damageCost: '€3 500–5 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['DL382 Wet S tronic', '60k km Oil Service'], de: ['DL382 Nass-S tronic', '60-Tkm-Ölwechsel'], ru: ['Мокрый DL382', 'ТО раз в 60 тыс. км'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Mature MLB Evo', 'CNG Sensors'], de: ['Reife Elektronik', 'CNG-Sensoren'], ru: ['Зрелая сеть', 'Датчики CNG'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['~65 dB Quiet Cabin', '5-Link Comfort'], de: ['~65 dB Sehr leise', '5-Lenker-Komfort'], ru: ['~65 дБ Очень тихо', 'Мягкая 5-рычажка'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', 'Physical MMI Dial'], de: ['Top-Verarbeitung', 'MMI-Drehrad'], ru: ['Эталон сборки', 'Шайба MMI'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', 'Composite Tanks'], de: ['5★ Euro NCAP', 'CFK-Tanks'], ru: ['5★ Euro NCAP', 'Баллоны CFK'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.1, badges: { en: ['415L Boot (Tanks)', '40/20/40 Split'], de: ['415L Kofferraum', 'CNG-Tanks im Boden'], ru: ['415 л (баллоны)', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 7.9, badges: { en: ['1,500 kg Braked', '90 kg Roof'], de: ['1.500 kg Zuglast', '90 kg Dachlast'], ru: ['1 500 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 7.4, badges: { en: ['8.4s 0–100 km/h', '223 km/h Vmax'], de: ['8,4s 0–100 km/h', '223 km/h Spitze'], ru: ['8,4с до 100', '223 км/ч'] } },
          midRangeTorquePassing: { score: 7.1, badges: { en: ['270 Nm @ 1,650', 'Clean Pull'], de: ['270 Nm ab 1.650', 'Solider Zug'], ru: ['270 Н·м с 1 650', 'Ровная тяга'] } },
          handlingAgility: { score: 7.6, badges: { en: ['Planted Balance', 'Extra Rear Mass'], de: ['Satte Balance', 'Mehr Heckmasse'], ru: ['Точный баланс', 'Тяжелее корма'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['~34.2m Stop', '4× Disc Brakes'], de: ['~34,2m Bremsweg', '4× Scheiben'], ru: ['~34,2м тормоз', '4× диски'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '4.2–4.8 kg CNG'], de: ['5,8–6,6 L/100km', '4,2–4,8 kg CNG'], ru: ['5,8–6,6 л/100 км', '4,2–4,8 кг CNG'] } },
          taxInsuranceNorm: { score: 7.5, badges: { en: ['Euro 6 / 6d · Low', 'CNG Tax Break'], de: ['Euro 6 / 6d · Günstig', 'Niedrige CO₂-Steuer'], ru: ['Euro 6 / 6d', 'Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.5,
            badges: { en: ['CNG Inspection', 'Chain · 10–15k Oil'], de: ['CNG-Prüfung', 'Kette · 10–15k Öl'], ru: ['Осмотр CNG', 'Цепь · масло'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Spark plugs & CNG tank visual check', de: 'Zündkerzen & CNG-Tank-Sichtprüfung', ru: 'Свечи и осмотр баллонов CNG' }, cost: '€290–€420' },
                { when: { en: '24 months', de: 'Alle 24 Monate', ru: 'Каждые 24 мес.' }, action: { en: 'Gas system leak & regulator test', de: 'Gasanlagen-Dichtheitsprüfung', ru: 'Проверка герметичности ГБО' }, cost: '€90–€160' }
              ],
              critical: [
                { when: { en: '90,000–135,000 km', de: '90.000–135.000 km', ru: '90–135 тыс. км' }, action: { en: 'Water-pump / thermostat housing module', de: 'Wasserpumpen- / Thermostatgehäuse', ru: 'Модуль помпы и термостата' }, cost: '€680–€1,020', risk: { en: 'Coolant leak and overheating', de: 'Kühlmittelverlust und Überhitzung', ru: 'Утечка и перегрев' }, damage: '€2,200–€3,600' },
                { when: { en: '120,000–170,000 km', de: '120.000–170.000 km', ru: '120–170 тыс. км' }, action: { en: 'CNG pressure regulator or injector set', de: 'CNG-Druckregler oder Gasinjektoren', ru: 'Редуктор CNG или газовые форсунки' }, cost: '€480–€920', risk: { en: 'Stuck in petrol-only backup mode', de: 'Ausfall des Erdgasbetriebs', ru: 'Отказ работы на газе' }, damage: '€1,200+' }
              ]
            }
          },
          depreciationResale: { score: 8.1, badges: { en: ['Niche CNG Market', 'Smaller Buyer Pool'], de: ['Nischenmarkt CNG', 'Kleinerer Kreis'], ru: ['Ниша CNG', 'Узкий спрос'] } }
        }
      },
      {
        id: '2.0-tdi-122',
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true }],
        buyerFitGroup: 'tdi-20',
        dossierGroup: 'b9-chassis',
        fuelType: 'diesel',
        hp: 122,
        drivetrain: 'FWD',
        engineBadge: '30 TDI 2.0 • 122 HP',
        engineSubLabel: {
          en: '2.0L Turbo-Diesel (05/2016–06/2019) • 6-MT',
          de: '2.0L Turbodiesel (05/2016–06/2019) • 6-Gang',
          ru: '2.0L Турбодизель (05/2016–06/2019) • 6-МКПП'
        },
        originalMsrp: { en: '€34,500 New', de: '34.500 € Neu', ru: '€34 500 новый' },
        estUsedPrice: '€15,400',
        perkLabel: { en: 'Fleet Economy Champion • 1,050+ km', de: 'Flotten-Sparmeister • 1.050+ km', ru: 'Экономичный дизель • 1 050+ км' },
        remarkablePositives: {
          en: ['Exceptionally frugal 4.6–5.4 L/100km burn', 'Detuned EA288 block enjoys huge longevity', 'No dual-clutch complexity (6-speed manual)', 'Whisper-quiet 65 dB acoustic cabin insulation', '495–1,495 L Avant boot practicality'],
          de: ['Extrem sparsame 4,6–5,4 L/100km im Alltag', 'Gedrosselter EA288 mit sehr hoher Lebensdauer', 'Keine DSG-Komplexität dank 6-Gang-Schalter', 'Sehr leiser 65-dB-Innenraum', 'Voller 495–1.495 L Avant-Kofferraum'],
          ru: ['Очень низкий расход 4,6–5,4 л/100 км', 'Дефорсированный EA288 с большим ресурсом', 'Простая 6-ст. механика без робота', 'Очень тихий салон (~65 дБ)', 'Практичный багажник Avant 495–1 495 л']
        },
        notableNegatives: {
          en: ['Leisurely 10.5s sprint limits brisk overtaking', 'EGR/DPF dislike repeated short urban trips', 'Water-pump sleeve can stick at 110–160k km', 'No automatic option paired with 122 HP', 'Smaller used demand than 150/190 HP diesels'],
          de: ['Gemächliche 10,5 s kosten Überhol-Reserven', 'AGR/DPF vertragen reine Kurzstrecke schlecht', 'Wasserpumpe klemmt teils bei 110–160 Tkm', 'Kein Automatikgetriebe mit 122 PS erhältlich', 'Geringere Nachfrage als 150/190-PS-Diesel'],
          ru: ['Неспешный разгон 10,5 с до 100 км/ч', 'EGR и DPF не любят короткие поездки', 'Управляемая помпа может заклинить', 'Нет автомата в версии на 122 л.с.', 'Ниже спрос, чем на 150/190 л.с.']
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel (EA288)', de: '2.0L Reihenvierzylinder Turbodiesel (EA288)', ru: '2.0L R4 Турбодизель (EA288)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,600 kg',
          sprint0100: '10.5 s',
          topSpeed: '205 km/h',
          peakTorque: '270 Nm @ 1,500 rpm',
          passingPunch: { en: 'Calm · Downshifts Needed Loaded', de: 'Ruhig · Braucht Schalten bei Last', ru: 'Спокойно · Нужны переключения' },
          realWorldFuel: '4.6–5.4 L/100km',
          tankRange: '54 L (~1,080 km)',
          euroNorm: 'Euro 6b / 6d-TEMP',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod',
          resaleDemand: '@demSteady'
        },
        subStats: {
          powertrainDurability: {
            score: 8.3,
            badges: { en: ['DEUC EA288 Belt', 'Under-Stressed'], de: ['DEUC EA288 Riemen', 'Unangestrengt'], ru: ['DEUC EA288 Ремень', 'Большой запас'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '30 TDI 2.0 (122) EA288', de: '30 TDI 2.0 (122) EA288', ru: '30 TDI 2.0 (122) EA288' } },
                  { k: 'engineCode', v: 'DEUC · 1,968 cc' },
                  { k: 'output', v: { en: '90 kW (122 HP)', de: '90 kW (122 PS)', ru: '90 кВт (122 л.с.)' } }
                ],
                note: { en: 'Fleet-spec detuned 2.0 TDI with long-life 210,000 km timing belt and durable manual box.', de: 'Flotten-TDI mit langlebigem 210.000-km-Zahnriemen und robustem Schaltgetriebe.', ru: 'Флит-версия 2.0 TDI с долговечным ремнём (210 тыс. км) и надёжной механикой.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Frugal EA288 122 HP Diesel — Built for High Mileage, Check Water Pump',
                strengths: ['Detuned internals and 210,000 km timing belt shrug off 300k+ km motorway use.', 'Delivers over 1,000 km per fill-up at relaxed speeds.'],
                watchouts: ['Switchable water-pump sleeve can stick around 110–160k km.', 'Short city hops clog the EGR cooler and DPF faster.'],
                beforeYouBuy: ['Inspect coolant level and pink crust around thermostat housing.', 'Check cold start idle smoothness and verify highway usage history.', 'Prefer 15,000 km oil changes over stretched LongLife gaps.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (15k km) & fuel filter', cost: '€210–€290', ifIgnored: 'Injector & ring wear', damageCost: '€800+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Brake fluid, glow plugs & EGR check', cost: '€240–€360', ifIgnored: 'Slow cold starts', damageCost: '€750+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water pump / thermostat & coolant flush', cost: '€580–€880', ifIgnored: 'Overheating risk', damageCost: '€2,000–€3,400' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Clutch/DMF & 5-link upper front bushes', cost: '€950–€1,480', ifIgnored: 'Driveline judder', damageCost: '€1,600+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + tensioner & water pump', cost: '€680–€1,050', ifIgnored: 'Timing belt snap', damageCost: '€3,000–€4,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF ash check & turbocharger inspection', cost: '€750–€1,450', ifIgnored: 'Failed emissions / boost loss', damageCost: '€2,200–€3,800' }
                ]
              },
              de: {
                headline: 'Sparsamer EA288 (122 PS) — Langlebig, Wasserpumpe prüfen',
                strengths: ['Gedrosselte Technik und 210.000-km-Zahnriemen für hohe Langstreckenleistung.', 'Über 1.000 km Reichweite pro Tankfüllung problemlos möglich.'],
                watchouts: ['Schaltbare Wasserpumpe klemmt teils zwischen 110–160 Tkm.', 'Viel Kurzstrecke belastet AGR-Kühler und Partikelfilter.'],
                beforeYouBuy: ['Kühlmittelstand und rosa Spuren an Pumpe/Thermostat prüfen.', 'Ruhigen Kaltstart und Langstrecken-Nutzung prüfen.', 'Kurze 15.000-km-Ölwechsel bevorzugen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel (15 Tkm) & Kraftstofffilter', cost: '210–290 €', ifIgnored: 'Injektorverschleiß', damageCost: '800 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Glühkerzen, Bremsflüssigkeit & AGR', cost: '240–360 €', ifIgnored: 'Schlechter Kaltstart', damageCost: '750 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostat wechseln', cost: '580–880 €', ifIgnored: 'Überhitzung', damageCost: '2.000–3.400 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Kupplung/ZMS & obere 5-Lenker-Buchsen', cost: '950–1.480 €', ifIgnored: 'Rupfen / Poltern', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemen-Satz inkl. Spannrolle & Pumpe', cost: '680–1.050 €', ifIgnored: 'Riemenriss', damageCost: '3.000–4.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Asche & Turbolader prüfen', cost: '750–1.450 €', ifIgnored: 'AU-Mangel', damageCost: '2.200–3.800 €' }
                ]
              },
              ru: {
                headline: 'Экономичный EA288 (122 л.с.) — огромный ресурс, следите за помпой',
                strengths: ['Дефорсированный мотор и ремень на 210 тыс. км любят трассу.', 'Более 1 000 км на одном баке при спокойной езде.'],
                watchouts: ['Управляемая помпа может заклинить к 110–160 тыс. км.', 'Короткие поездки забивают EGR и сажевый фильтр DPF.'],
                beforeYouBuy: ['Проверьте уровень антифриза и следы у помпы и термостата.', 'Оцените ровность холодного запуска и трассовую историю.', 'Предпочитайте замену масла каждые 15 тыс. км.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла (15 тыс. км) и топливного фильтра', cost: '€210–290', ifIgnored: 'Износ форсунок', damageCost: '€800+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи накала и проверка EGR', cost: '€240–360', ifIgnored: 'Трудный холодный пуск', damageCost: '€750+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена помпы и термостата', cost: '€580–880', ifIgnored: 'Перегрев', damageCost: '€2 000–3 400' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Сцепление/ДММ и верхние рычаги', cost: '€950–1 480', ifIgnored: 'Рывки и стуки', damageCost: '€1 600+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ с помпой', cost: '€680–1 050', ifIgnored: 'Обрыв ремня', damageCost: '€3 000–4 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Проверка DPF и турбины', cost: '€750–1 450', ifIgnored: 'Провал ТО / потеря тяги', damageCost: '€2 200–3 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Durable 6-MT', 'Low Complexity'], de: ['Robuste 6-Gang', 'Ohne DSG-Risiko'], ru: ['Надёжная 6-МКПП', 'Без робота'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MLB Evo', 'Check AdBlue'], de: ['Reife Elektronik', 'AdBlue prüfen'], ru: ['Зрелая сеть', 'Проверить AdBlue'] } },
          rideNoiseComfort: { score: 8.6, badges: { en: ['~65 dB Quiet Cabin', 'Diesel Hum Cold'], de: ['~65 dB Sehr leise', 'Kalt etwas kernig'], ru: ['~65 дБ Тихо', 'Шумнее холодным'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', 'Physical MMI Dial'], de: ['Top-Verarbeitung', 'MMI-Drehrad'], ru: ['Эталон сборки', 'Шайба MMI'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', 'Pre Sense City'], de: ['5★ Euro NCAP', 'Pre Sense City'], ru: ['5★ Euro NCAP', 'Pre Sense City'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.1, badges: { en: ['1,600 kg Braked', '90 kg Roof'], de: ['1.600 kg Zuglast', '90 kg Dachlast'], ru: ['1 600 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 5.9, badges: { en: ['10.5s 0–100 km/h', '205 km/h Vmax'], de: ['10,5s 0–100 km/h', '205 km/h Spitze'], ru: ['10,5с до 100', '205 км/ч'] } },
          midRangeTorquePassing: { score: 7.1, badges: { en: ['270 Nm @ 1,500', 'Calm Cruiser'], de: ['270 Nm ab 1.500', 'Ruhiger Gleiter'], ru: ['270 Н·м с 1 500', 'Спокойный крейсер'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Planted Balance', 'Predictable Grip'], de: ['Satte Balance', 'Sichere Achse'], ru: ['Точный баланс', 'Понятное шасси'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['~34.2m Stop', '4× Disc Brakes'], de: ['~34,2m Bremsweg', '4× Scheiben'], ru: ['~34,2м тормоз', '4× диски'] } },
          efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '1,050+ km Range'], de: ['4,6–5,4 L/100km', '1.050+ km'], ru: ['4,6–5,4 л/100 км', '1 050+ км'] } },
          taxInsuranceNorm: { score: 6.6, badges: { en: ['Euro 6b · 2.0D Tax', 'Fleet Class'], de: ['Euro 6b · 2.0D Steuer', 'Flottenklasse'], ru: ['Euro 6b · Дизель 2.0', 'Флит-класс'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['Belt Service 210k', 'No DSG Oil Cost'], de: ['Zahnriemen 210k', 'Kein DSG-Öl'], ru: ['Ремень 210 тыс.', 'Без ТО робота'] },
            repairGuide: {
              routine: [
                { when: { en: '210,000 km / 10 yrs', de: '210.000 km / 10 Jahre', ru: '210 000 км / 10 лет' }, action: { en: 'Timing belt kit + tensioner & water pump', de: 'Zahnriemen-Satz inkl. Spannrolle & Pumpe', ru: 'Комплект ремня ГРМ с помпой' }, cost: '€680–€1,050' },
                { when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' }, action: { en: 'Fuel filter & glow-plug check', de: 'Kraftstofffilter & Glühkerzen prüfen', ru: 'Топливный фильтр и свечи накала' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Switchable water pump & thermostat', de: 'Schaltbare Wasserpumpe & Thermostat', ru: 'Управляемая помпа и термостат' }, cost: '€580–€880', risk: { en: 'Coolant overheating risk', de: 'Überhitzungsgefahr', ru: 'Риск перегрева' }, damage: '€2,000–€3,400' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'EGR cooler / DPF cleaning', de: 'AGR-Kühler / DPF-Reinigung', ru: 'Охладитель EGR / чистка DPF' }, cost: '€650–€1,200', risk: { en: 'Limp mode & emissions fail', de: 'Notlauf & AU-Mangel', ru: 'Аварийный режим и провал ТО' }, damage: '€1,800+' }
              ]
            }
          },
          depreciationResale: { score: 8.3, badges: { en: ['Steady Fleet Demand', 'Budget Entry'], de: ['Stabile Nachfrage', 'Günstiger Diesel'], ru: ['Ровный спрос', 'Доступный дизель'] } }
        }
      },
      {
        id: '2.0-tdi-136',
        defaultGearboxId: '7-stronic',
        gearboxes: [
          {
            id: '6-mt',
            estUsedPrice: '€20,600',
            specOverrides: { sprint0100: '9.8 s', topSpeed: '211 km/h', realWorldFuel: '4.5–5.3 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.6, badges: { en: ['9.8s 0–100 km/h'], de: ['9,8s 0–100 km/h'], ru: ['9,8с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.7, badges: { en: ['4.5–5.3 L/100km'], de: ['4,5–5,3 L/100km'], ru: ['4,5–5,3 л/100 км'] } }
            }
          },
          { id: '7-stronic', isDefault: true }
        ],
        buyerFitGroup: 'tdi-20',
        dossierGroup: 'b9-chassis',
        fuelType: 'diesel',
        hp: 136,
        drivetrain: 'FWD',
        engineBadge: '30 TDI MHEV • 136 HP',
        engineSubLabel: {
          en: '2.0L Turbo-Diesel MHEV (07/2019–06/2024) • 6-MT / S tronic',
          de: '2.0L Turbodiesel MHEV (07/2019–06/2024) • 6-Gang / S tronic',
          ru: '2.0L Турбодизель MHEV (07/2019–06/2024) • 6-МКПП / S tronic'
        },
        originalMsrp: { en: '€38,400 New', de: '38.400 € Neu', ru: '€38 400 новый' },
        estUsedPrice: '€21,900',
        perkLabel: { en: 'Ultra-Frugal Euro 6d • 320 Nm', de: 'Sparsames Euro 6d • 320 Nm', ru: 'Сверхэкономный Euro 6d • 320 Н·м' },
        remarkablePositives: {
          en: ['Exceptional 4.6–5.4 L/100km fuel economy', 'Stronger 320 Nm than old 122 HP base diesel', 'Euro 6d twin-dosing AdBlue emissions standard', 'Whisper-quiet 65 dB Facelift cabin', '495–1,495 L Avant boot practicality'],
          de: ['Extrem sparsame 4,6–5,4 L/100km Praxisverbrauch', 'Kräftigere 320 Nm als alter 122-PS-Basisdiesel', 'Sauberes Euro 6d mit Twin-Dosing-AdBlue', 'Sehr ruhiger 65-dB-Facelift-Innenraum', 'Voller 495–1.495 L Avant-Kofferraum'],
          ru: ['Очень низкий расход 4,6–5,4 л/100 км', 'Тяга 320 Н·м заметно лучше старых 122 л.с.', 'Чистый Euro 6d с двойным впрыском AdBlue', 'Тихий салон рестайлинга (~65 дБ)', 'Практичный багажник Avant 495–1 495 л']
        },
        notableNegatives: {
          en: ['Restrained 9.5s acceleration above 120 km/h', 'Twin-dosing AdBlue system adds sensor complexity', 'EGR/DPF dislike repeated short city trips', 'Tall centre tunnel cramps rear middle seat', '12V belt starter-generator adds repair item'],
          de: ['Zurückhaltender Durchzug oberhalb von 120 km/h', 'Twin-Dosing-AdBlue erhöht Sensor-Komplexität', 'AGR/DPF vertragen reine Kurzstrecke schlecht', 'Hoher Mitteltunnel schränkt mittleren Fondplatz ein', '12V-Riemenstartergenerator als Zusatzbauteil'],
          ru: ['Скромное ускорение после 120 км/ч', 'Двойной AdBlue добавляет датчики', 'EGR/DPF не любят короткие поездки', 'Высокий тоннель мешает сзади по центру', 'Стартер-генератор 12В как лишний узел']
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel MHEV (EA288 evo)', de: '2.0L Reihenvierzylinder Turbodiesel MHEV (evo)', ru: '2.0L R4 Турбодизель MHEV (EA288 evo)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,600 kg',
          sprint0100: '9.5 s',
          topSpeed: '211 km/h',
          peakTorque: '320 Nm @ 1,500 rpm',
          passingPunch: { en: 'Smooth · Frugal Autobahn Pace', de: 'Souverän · Sparsames Reisetempo', ru: 'Ровная экономичная тяга' },
          realWorldFuel: '4.6–5.4 L/100km',
          tankRange: '54 L (~1,080 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: { en: ['DEZF / DTNB Belt', 'EA288 evo'], de: ['DEZF / DTNB Riemen', 'EA288 evo'], ru: ['DEZF / DTNB Ремень', 'EA288 evo'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '30 TDI MHEV (136) EA288 evo', de: '30 TDI MHEV (136) EA288 evo', ru: '30 TDI MHEV (136) EA288 evo' } },
                  { k: 'engineCode', v: 'DEZF / DTNB · 1,968 cc' },
                  { k: 'output', v: { en: '100 kW (136 HP)', de: '100 kW (136 PS)', ru: '100 кВт (136 л.с.)' } }
                ],
                note: { en: 'Updated EA288 evo with 12V mild-hybrid coasting, 320 Nm torque, and 210k km timing belt.', de: 'Überarbeiteter EA288 evo mit 12V-Mild-Hybrid, 320 Nm und 210-Tkm-Zahnriemen.', ru: 'Обновлённый EA288 evo с MHEV 12В, 320 Н·м и ремнём на 210 тыс. км.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Modern EA288 evo (136 HP) — Frugal Cruiser, Watch Water Pump & AdBlue',
                strengths: ['320 Nm feels much stronger than 136 HP suggests around town.', 'Clean Euro 6d emissions and 1,000+ km practical tank range.'],
                watchouts: ['Water pump and twin-dosing AdBlue/NOx sensors are typical later-life items.', 'Requires warm motorway runs to keep DPF healthy.'],
                beforeYouBuy: ['Check coolant level and thermostat area for pink crust.', 'Verify clean dashboard with zero AdBlue or DPF warnings.', 'Confirm 15,000 km oil changes and 60,000 km S tronic service.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (15k km) & fuel filter', cost: '€210–€290', ifIgnored: 'Ring & injector wear', damageCost: '€800+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'S tronic oil (60k km) & AdBlue check', cost: '€460–€650', ifIgnored: 'Mechatronic wear', damageCost: '€1,600+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water pump / thermostat & coolant flush', cost: '€580–€880', ifIgnored: 'Overheating risk', damageCost: '€2,000–€3,400' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: '5-link bushes & AdBlue/NOx sensor check', cost: '€750–€1,350', ifIgnored: 'Emissions limp mode', damageCost: '€1,600+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + tensioner & water pump', cost: '€680–€1,050', ifIgnored: 'Timing belt snap', damageCost: '€3,000–€4,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF ash & turbocharger inspection', cost: '€750–€1,450', ifIgnored: 'Emissions fail / boost loss', damageCost: '€2,200–€3,800' }
                ]
              },
              de: {
                headline: 'Sparsamer EA288 evo (136 PS) — Wasserpumpe & AdBlue prüfen',
                strengths: ['320 Nm wirken im Alltag kräftiger als die Papierleistung vermuten lässt.', 'Euro 6d und über 1.000 km reale Reichweite pro Tankfüllung.'],
                watchouts: ['Wasserpumpe und AdBlue-/NOx-Sensoren sind typische Langzeit-Punkte.', 'Braucht regelmäßige warme Autobahnfahrten für den Partikelfilter.'],
                beforeYouBuy: ['Kühlmittelstand und Thermostatbereich auf rosa Spuren prüfen.', 'Keine aktiven AdBlue- oder DPF-Warnmeldungen im Cockpit.', '15.000-km-Ölwechsel und 60-Tkm-S-tronic-Service prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel (15 Tkm) & Kraftstofffilter', cost: '210–290 €', ifIgnored: 'Injektorverschleiß', damageCost: '800 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'S-tronic-Öl (60 Tkm) & AdBlue-Check', cost: '460–650 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostat wechseln', cost: '580–880 €', ifIgnored: 'Überhitzung', damageCost: '2.000–3.400 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: '5-Lenker-Buchsen & NOx-/AdBlue-Sensorik', cost: '750–1.350 €', ifIgnored: 'Notlauf', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemen-Satz inkl. Spannrolle & Pumpe', cost: '680–1.050 €', ifIgnored: 'Riemenriss', damageCost: '3.000–4.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Asche & Turbolader prüfen', cost: '750–1.450 €', ifIgnored: 'AU-Mangel', damageCost: '2.200–3.800 €' }
                ]
              },
              ru: {
                headline: 'Свежий EA288 evo (136 л.с.) — помпа и датчики AdBlue',
                strengths: ['Тяга 320 Н·м ощущается в городе очень уверенно.', 'Чистый Euro 6d и запас хода более 1 000 км.'],
                watchouts: ['Помпа и датчики AdBlue/NOx требуют внимания на пробегах.', 'Сажевому фильтру нужны регулярные выезды на трассу.'],
                beforeYouBuy: ['Проверьте уровень антифриза и следы у термостата.', 'Убедитесь в отсутствии ошибок по AdBlue и DPF.', 'Проверьте замену масла раз в 15 тыс. км и ТО S tronic.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла и топливного фильтра', cost: '€210–290', ifIgnored: 'Износ форсунок', damageCost: '€800+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло S tronic и проверка AdBlue', cost: '€460–650', ifIgnored: 'Износ мехатроника', damageCost: '€1 600+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена помпы и термостата', cost: '€580–880', ifIgnored: 'Перегрев', damageCost: '€2 000–3 400' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Рычаги и датчики NOx/AdBlue', cost: '€750–1 350', ifIgnored: 'Аварийный режим', damageCost: '€1 600+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ с помпой', cost: '€680–1 050', ifIgnored: 'Обрыв ремня', damageCost: '€3 000–4 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Проверка DPF и турбины', cost: '€750–1 450', ifIgnored: 'Провал ТО', damageCost: '€2 200–3 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['DL382 Wet S tronic', '60k km Oil Service'], de: ['DL382 Nass-S tronic', '60-Tkm-Ölwechsel'], ru: ['Мокрый DL382', 'ТО раз в 60 тыс. км'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['12V MHEV / MIB3', 'Twin AdBlue'], de: ['12V MHEV / MIB3', 'Twin-AdBlue'], ru: ['12В MHEV / MIB3', 'Двойной AdBlue'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['~65 dB Quiet Cabin', '5-Link Comfort'], de: ['~65 dB Sehr leise', '5-Lenker-Komfort'], ru: ['~65 дБ Тихо', 'Мягкая 5-рычажка'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', '10.1" Touch (FL)'], de: ['Top-Verarbeitung', '10,1"-Touch (FL)'], ru: ['Эталон сборки', 'Экран 10,1" (рест.)'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP', 'Pre Sense City'], de: ['5★ Euro NCAP', 'Pre Sense City'], ru: ['5★ Euro NCAP', 'Pre Sense City'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.1, badges: { en: ['1,600 kg Braked', '90 kg Roof'], de: ['1.600 kg Zuglast', '90 kg Dachlast'], ru: ['1 600 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 6.6, badges: { en: ['9.5s 0–100 km/h', '211 km/h Vmax'], de: ['9,5s 0–100 km/h', '211 km/h Spitze'], ru: ['9,5с до 100', '211 км/ч'] } },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm @ 1,500', 'Frugal Pull'], de: ['320 Nm ab 1.500', 'Guter Durchzug'], ru: ['320 Н·м с 1 500', 'Ровная тяга'] } },
          handlingAgility: { score: 7.7, badges: { en: ['Planted Balance', 'Predictable Grip'], de: ['Satte Balance', 'Sichere Achse'], ru: ['Точный баланс', 'Понятное шасси'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['~34.2m Stop', '4× Disc Brakes'], de: ['~34,2m Bremsweg', '4× Scheiben'], ru: ['~34,2м тормоз', '4× диски'] } },
          efficiencyFuel: { score: 8.6, badges: { en: ['4.6–5.4 L/100km', '1,050+ km Range'], de: ['4,6–5,4 L/100km', '1.050+ km'], ru: ['4,6–5,4 л/100 км', '1 050+ км'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 6d · 2.0D', 'Twin-Dosing'], de: ['Euro 6d · 2.0D', 'Twin-Dosing'], ru: ['Euro 6d · 2.0D', 'Twin-Dosing'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['Belt Service 210k', 'S tronic Service'], de: ['Zahnriemen 210k', 'S-tronic-Service'], ru: ['Ремень 210 тыс.', 'ТО S tronic'] },
            repairGuide: {
              routine: [
                { when: { en: '210,000 km / 10 yrs', de: '210.000 km / 10 Jahre', ru: '210 000 км / 10 лет' }, action: { en: 'Timing belt kit + tensioner & water pump', de: 'Zahnriemen-Satz inkl. Spannrolle & Pumpe', ru: 'Комплект ремня ГРМ с помпой' }, cost: '€680–€1,050' },
                { when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' }, action: { en: 'Fuel filter & glow-plug check', de: 'Kraftstofffilter & Glühkerzen prüfen', ru: 'Топливный фильтр и свечи накала' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Water pump & thermostat housing', de: 'Wasserpumpe & Thermostatgehäuse', ru: 'Помпа и корпус термостата' }, cost: '€580–€880', risk: { en: 'Coolant overheating risk', de: 'Überhitzungsgefahr', ru: 'Риск перегрева' }, damage: '€2,000–€3,400' },
                { when: { en: '135,000–185,000 km', de: '135.000–185.000 km', ru: '135–185 тыс. км' }, action: { en: 'AdBlue injector or NOx sensor', de: 'AdBlue-Injektor oder NOx-Sensor', ru: 'Форсунка AdBlue или датчик NOx' }, cost: '€420–€850', risk: { en: 'Emissions warning & limp mode', de: 'Abgasmeldung & Notlauf', ru: 'Ограничение мощности' }, damage: '€1,400+' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Strong FL Demand', 'Clean Euro 6d'], de: ['Starke FL-Nachfrage', 'Sauberes Euro 6d'], ru: ['Спрос на рест.', 'Чистый Euro 6d'] } }
        }
      },
      {
        id: '2.0-tdi-150',
        defaultGearboxId: '7-stronic',
        gearboxes: [
          {
            id: '6-mt',
            estUsedPrice: '€17,400',
            specOverrides: { sprint0100: '9.2 s', topSpeed: '215 km/h', realWorldFuel: '4.8–5.6 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.2, badges: { en: ['9.2s 0–100 km/h'], de: ['9,2s 0–100 km/h'], ru: ['9,2с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.4, badges: { en: ['4.8–5.6 L/100km'], de: ['4,8–5,6 L/100km'], ru: ['4,8–5,6 л/100 км'] } }
            }
          },
          { id: '7-stronic', isDefault: true }
        ],
        buyerFitGroup: 'tdi-20',
        dossierGroup: 'b9-chassis',
        fuelType: 'diesel',
        hp: 150,
        drivetrain: 'FWD',
        engineBadge: '35 TDI 2.0 • 150 HP',
        engineSubLabel: {
          en: '2.0L Turbo-Diesel (11/2015–06/2019) • 6-MT / S tronic',
          de: '2.0L Turbodiesel (11/2015–06/2019) • 6-Gang / S tronic',
          ru: '2.0L Турбодизель (11/2015–06/2019) • 6-МКПП / S tronic'
        },
        originalMsrp: { en: '€37,150 New', de: '37.150 € Neu', ru: '€37 150 новый' },
        estUsedPrice: '€18,900',
        perkLabel: { en: 'Proven EA288 All-Rounder • 320 Nm', de: 'Bewährter EA288-Allrounder • 320 Nm', ru: 'Проверенный EA288 • 320 Н·м' },
        remarkablePositives: {
          en: ['Proven EA288 diesel with 210,000 km belt life', 'Strong 4.8–5.6 L/100km motorway economy', '1,000+ km range per tank for easy touring', 'Whisper-quiet 65 dB acoustic cabin insulation', '495–1,495 L Avant boot with 40/20/40 folding'],
          de: ['Bewährter EA288 mit 210.000-km-Zahnriemen', 'Sparsame 4,8–5,6 L/100km auf Langstrecke', 'Rund 1.000 km Reichweite pro Tankfüllung', 'Sehr leiser 65-dB-Innenraum', '495–1.495 L Avant-Kofferraum mit 40/20/40-Teilung'],
          ru: ['Надёжный EA288 с ремнём на 210 тыс. км', 'Экономичный расход 4,8–5,6 л/100 км', 'Около 1 000 км запаса хода на баке', 'Очень тихий салон (~65 дБ)', 'Багажник Avant 495–1 495 л со спинкой 40/20/40']
        },
        notableNegatives: {
          en: ['Switchable water pump can stick at 110–160k km', 'EGR/DPF dislike repeated short urban trips', 'Less effortless than 190 HP above 140 km/h', 'Tall centre tunnel cramps rear middle seat', 'DL382 S tronic needs 60,000 km oil changes'],
          de: ['Schaltbare Wasserpumpe klemmt teils bei 110–160 Tkm', 'AGR/DPF vertragen reine Kurzstrecke schlecht', 'Ab 140 km/h deutlich zahmer als der 190-PS-TDI', 'Hoher Mitteltunnel schränkt mittleren Fondplatz ein', 'DL382 S tronic braucht 60.000-km-Ölwechsel'],
          ru: ['Управляемая помпа может заклинить', 'EGR/DPF не любят короткие поездки', 'После 140 км/ч скромнее версии на 190 л.с.', 'Высокий тоннель мешает сзади по центру', 'Робот DL382 требует замены масла раз в 60 тыс. км']
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel (EA288)', de: '2.0L Reihenvierzylinder Turbodiesel (EA288)', ru: '2.0L R4 Турбодизель (EA288)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,700 kg',
          sprint0100: '8.9 s',
          topSpeed: '215 km/h',
          peakTorque: '320 Nm @ 1,500 rpm',
          passingPunch: { en: 'Strong · Clean Mid-Range Pull', de: 'Kräftig · Souveräner Durchzug', ru: 'Уверенная тяга в середине' },
          realWorldFuel: '4.8–5.6 L/100km',
          tankRange: '54 L (~1,040 km)',
          euroNorm: 'Euro 6b / 6d-TEMP',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: { en: ['DEUA EA288 Belt', 'High Mileage Proven'], de: ['DEUA EA288 Riemen', 'Langstrecken-fest'], ru: ['DEUA EA288 Ремень', 'Проверен трассой'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '35 TDI 2.0 (150) EA288', de: '35 TDI 2.0 (150) EA288', ru: '35 TDI 2.0 (150) EA288' } },
                  { k: 'engineCode', v: 'DEUA · 1,968 cc' },
                  { k: 'output', v: { en: '110 kW (150 HP)', de: '110 kW (150 PS)', ru: '110 кВт (150 л.с.)' } }
                ],
                note: { en: 'Germany’s highest-volume balanced 2.0 TDI combining 320 Nm pull with frugal motorway economy.', de: 'Sehr beliebter Allround-TDI mit 320 Nm und niedrigem Autobahnverbrauch.', ru: 'Популярный сбалансированный 2.0 TDI с моментом 320 Н·м и низким расходом.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Durable EA288 150 HP Diesel — Watch Water Pump & DPF History',
                strengths: ['Long-life 210,000 km timing belt and proven 300k+ km motorway endurance.', 'Ideal balance of performance, economy, and resale liquidity.'],
                watchouts: ['Switchable water-pump sleeve can stick and cause overheating around 110–160k km.', 'Short-trip urban use accelerates EGR cooler and DPF soot buildup.'],
                beforeYouBuy: ['Inspect coolant level and pink residue near the thermostat/water pump.', 'Verify clean cold-start idle and stamped 60,000 km S tronic oil changes.', 'Prefer 15,000 km oil changes over stretched LongLife intervals.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (15k km) & fuel filter', cost: '€210–€290', ifIgnored: 'Injector & ring wear', damageCost: '€800+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'S tronic oil (60k km) & glow plugs', cost: '€460–€650', ifIgnored: 'Mechatronic wear', damageCost: '€1,600+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water pump / thermostat & coolant flush', cost: '€580–€880', ifIgnored: 'Overheating risk', damageCost: '€2,000–€3,400' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: '5-link upper bushes & EGR cooler check', cost: '€680–€1,250', ifIgnored: 'Clunking axle & limp mode', damageCost: '€1,600+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + tensioner & water pump', cost: '€680–€1,050', ifIgnored: 'Timing belt snap', damageCost: '€3,000–€4,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF ash & turbocharger inspection', cost: '€750–€1,450', ifIgnored: 'Emissions fail / boost loss', damageCost: '€2,200–€3,800' }
                ]
              },
              de: {
                headline: 'Langlebiger EA288 (150 PS) — Wasserpumpe & DPF prüfen',
                strengths: ['210.000-km-Zahnriemen und hohe Langstrecken-Standfestigkeit.', 'Ideale Mischung aus Durchzug, Verbrauch und Wiederverkauf.'],
                watchouts: ['Schaltbare Wasserpumpe klemmt teils bei 110–160 Tkm.', 'Viel Kurzstrecke belastet AGR-Kühler und DPF spürbar.'],
                beforeYouBuy: ['Kühlmittelstand und rosa Spuren an der Wasserpumpe prüfen.', 'Ruhigen Kaltstart und 60.000-km-S-tronic-Service kontrollieren.', 'Kurze 15.000-km-Ölwechsel bevorzugen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel (15 Tkm) & Kraftstofffilter', cost: '210–290 €', ifIgnored: 'Injektorverschleiß', damageCost: '800 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'S-tronic-Öl (60 Tkm) & Glühkerzen', cost: '460–650 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostat wechseln', cost: '580–880 €', ifIgnored: 'Überhitzung', damageCost: '2.000–3.400 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: '5-Lenker-Buchsen & AGR-Kühler prüfen', cost: '680–1.250 €', ifIgnored: 'Poltern / Notlauf', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemen-Satz inkl. Spannrolle & Pumpe', cost: '680–1.050 €', ifIgnored: 'Riemenriss', damageCost: '3.000–4.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Asche & Turbolader prüfen', cost: '750–1.450 €', ifIgnored: 'AU-Mangel', damageCost: '2.200–3.800 €' }
                ]
              },
              ru: {
                headline: 'Ресурсный EA288 (150 л.с.) — следите за помпой и DPF',
                strengths: ['Ремень ГРМ на 210 тыс. км и отличная выносливость на трассе.', 'Баланс тяги, экономичности и ликвидности.'],
                watchouts: ['Управляемая помпа может заклинить на 110–160 тыс. км.', 'Короткие поездки забивают EGR и DPF.'],
                beforeYouBuy: ['Проверьте уровень антифриза и следы у помпы.', 'Убедитесь в ровном холодном пуске и ТО S tronic.', 'Выбирайте замену масла каждые 15 тыс. км.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла и топливного фильтра', cost: '€210–290', ifIgnored: 'Износ форсунок', damageCost: '€800+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло S tronic и свечи накала', cost: '€460–650', ifIgnored: 'Износ мехатроника', damageCost: '€1 600+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена помпы и термостата', cost: '€580–880', ifIgnored: 'Перегрев', damageCost: '€2 000–3 400' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Рычаги и проверка EGR', cost: '€680–1 250', ifIgnored: 'Стуки / аварийный режим', damageCost: '€1 600+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ с помпой', cost: '€680–1 050', ifIgnored: 'Обрыв ремня', damageCost: '€3 000–4 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Проверка DPF и турбины', cost: '€750–1 450', ifIgnored: 'Провал ТО', damageCost: '€2 200–3 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['DL382 Wet S tronic', '60k km Oil Service'], de: ['DL382 Nass-S tronic', '60-Tkm-Ölwechsel'], ru: ['Мокрый DL382', 'ТО раз в 60 тыс. км'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MLB Evo', 'Check AdBlue'], de: ['Reife Elektronik', 'AdBlue prüfen'], ru: ['Зрелая сеть', 'Проверить AdBlue'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['~65 dB Quiet Cabin', '5-Link Comfort'], de: ['~65 dB Sehr leise', '5-Lenker-Komfort'], ru: ['~65 дБ Тихо', 'Мягкая 5-рычажка'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', 'Physical MMI Dial'], de: ['Top-Verarbeitung', 'MMI-Drehrad'], ru: ['Эталон сборки', 'Шайба MMI'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.5, badges: { en: ['5★ Euro NCAP', 'Pre Sense City'], de: ['5★ Euro NCAP', 'Pre Sense City'], ru: ['5★ Euro NCAP', 'Pre Sense City'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.3, badges: { en: ['1,700 kg Braked', '90 kg Roof'], de: ['1.700 kg Zuglast', '90 kg Dachlast'], ru: ['1 700 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 7.0, badges: { en: ['8.9s 0–100 km/h', '215 km/h Vmax'], de: ['8,9s 0–100 km/h', '215 km/h Spitze'], ru: ['8,9с до 100', '215 км/ч'] } },
          midRangeTorquePassing: { score: 7.9, badges: { en: ['320 Nm @ 1,500', 'Clean Pull'], de: ['320 Nm ab 1.500', 'Guter Durchzug'], ru: ['320 Н·м с 1 500', 'Уверенный ход'] } },
          handlingAgility: { score: 7.8, badges: { en: ['Planted Balance', 'Crisp Turn-In'], de: ['Satte Balance', 'Präzises Einlenken'], ru: ['Точный баланс', 'Чёткий вход'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['~34.2m Stop', '4× Disc Brakes'], de: ['~34,2m Bremsweg', '4× Scheiben'], ru: ['~34,2м тормоз', '4× диски'] } },
          efficiencyFuel: { score: 8.4, badges: { en: ['4.8–5.6 L/100km', '1,000+ km Range'], de: ['4,8–5,6 L/100km', '1.000+ km'], ru: ['4,8–5,6 л/100 км', '1 000+ км'] } },
          taxInsuranceNorm: { score: 6.7, badges: { en: ['Euro 6b · 2.0D', 'Fleet Favorite'], de: ['Euro 6b · 2.0D', 'Flotten-Standard'], ru: ['Euro 6b · 2.0D', 'Стандарт флота'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['Belt Service 210k', 'S tronic Service'], de: ['Zahnriemen 210k', 'S-tronic-Service'], ru: ['Ремень 210 тыс.', 'ТО S tronic'] },
            repairGuide: {
              routine: [
                { when: { en: '210,000 km / 10 yrs', de: '210.000 km / 10 Jahre', ru: '210 000 км / 10 лет' }, action: { en: 'Timing belt kit + tensioner & water pump', de: 'Zahnriemen-Satz inkl. Spannrolle & Pumpe', ru: 'Комплект ремня ГРМ с помпой' }, cost: '€680–€1,050' },
                { when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' }, action: { en: 'Fuel filter & glow-plug check', de: 'Kraftstofffilter & Glühkerzen prüfen', ru: 'Топливный фильтр и свечи накала' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Switchable water pump & thermostat', de: 'Schaltbare Wasserpumpe & Thermostat', ru: 'Управляемая помпа и термостат' }, cost: '€580–€880', risk: { en: 'Coolant overheating risk', de: 'Überhitzungsgefahr', ru: 'Риск перегрева' }, damage: '€2,000–€3,400' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'EGR cooler / DPF cleaning', de: 'AGR-Kühler / DPF-Reinigung', ru: 'Охладитель EGR / чистка DPF' }, cost: '€650–€1,200', risk: { en: 'Limp mode & emissions fail', de: 'Notlauf & AU-Mangel', ru: 'Аварийный режим' }, damage: '€1,800+' }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: { en: ['High Liquidity', 'Fast Resale'], de: ['Hohe Nachfrage', 'Schneller Verkauf'], ru: ['Высокий спрос', 'Быстрая продажа'] } }
        }
      },
      {
        id: '2.0-tdi-163',
        defaultGearboxId: '7-stronic',
        gearboxes: [{ id: '7-stronic', isDefault: true }],
        buyerFitGroup: 'tdi-20',
        dossierGroup: 'b9-chassis',
        fuelType: 'diesel',
        hp: 163,
        drivetrain: 'FWD',
        engineBadge: '35 TDI MHEV • 163 HP',
        engineSubLabel: {
          en: '2.0L Turbo-Diesel MHEV (07/2019–06/2024) • 7-S tronic',
          de: '2.0L Turbodiesel MHEV (07/2019–06/2024) • 7-S tronic',
          ru: '2.0L Турбодизель MHEV (07/2019–06/2024) • 7-S tronic'
        },
        originalMsrp: { en: '€41,800 New', de: '41.800 € Neu', ru: '€41 800 новый' },
        estUsedPrice: '€24,900',
        perkLabel: { en: 'Facelift Sweet Spot • 380 Nm', de: 'Facelift-Sweet-Spot • 380 Nm', ru: 'Оптимум рестайлинга • 380 Н·м' },
        remarkablePositives: {
          en: ['Generous 380 Nm torque pulls effortlessly', 'Frugal 4.8–5.6 L/100km with 12V MHEV coasting', 'Euro 6d twin-dosing AdBlue for clean zones', 'Whisper-quiet 65 dB Facelift cabin', '495–1,495 L Avant boot practicality'],
          de: ['Kräftige 380 Nm für souveränen Durchzug', 'Sparsame 4,8–5,6 L/100km dank 12V-Mild-Hybrid', 'Sauberes Euro 6d mit Twin-Dosing-AdBlue', 'Sehr ruhiger 65-dB-Facelift-Innenraum', 'Voller 495–1.495 L Avant-Kofferraum'],
          ru: ['Уверенные 380 Н·м тяги на обгонах', 'Экономичный расход 4,8–5,6 л/100 км', 'Чистый Euro 6d с двойным AdBlue', 'Тихий салон рестайлинга (~65 дБ)', 'Практичный багажник Avant 495–1 495 л']
        },
        notableNegatives: {
          en: ['Twin-dosing AdBlue adds sensor complexity', 'Water pump can still seep at 110–160k km', 'EGR/DPF dislike repeated short city trips', 'No manual gearbox option on 163 HP', 'Tall centre tunnel cramps rear middle seat'],
          de: ['Twin-Dosing-AdBlue erhöht Sensor-Komplexität', 'Wasserpumpe bleibt bei 110–160 Tkm Prüfpunkt', 'AGR/DPF vertragen reine Kurzstrecke schlecht', 'Kein Schaltgetriebe mit 163 PS erhältlich', 'Hoher Mitteltunnel schränkt mittleren Fondplatz ein'],
          ru: ['Двойной AdBlue добавляет датчики', 'Помпа требует контроля к 110–160 тыс. км', 'EGR/DPF не любят короткие поездки', 'Нет механики на версии 163 л.с.', 'Высокий тоннель мешает сзади по центру']
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel MHEV (EA288 evo)', de: '2.0L Reihenvierzylinder Turbodiesel MHEV (evo)', ru: '2.0L R4 Турбодизель MHEV (EA288 evo)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,700 kg',
          sprint0100: '8.5 s',
          topSpeed: '220 km/h',
          peakTorque: '380 Nm @ 1,500 rpm',
          passingPunch: { en: 'Strong · Effortless 380 Nm Pull', de: 'Kräftig · Souveräne 380 Nm', ru: 'Уверенная тяга 380 Н·м' },
          realWorldFuel: '4.8–5.6 L/100km',
          tankRange: '54 L (~1,040 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: { en: ['DEZE / DTPA Belt', '380 Nm EA288 evo'], de: ['DEZE / DTPA Riemen', '380 Nm EA288 evo'], ru: ['DEZE / DTPA Ремень', '380 Н·м evo'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '35 TDI MHEV (163) EA288 evo', de: '35 TDI MHEV (163) EA288 evo', ru: '35 TDI MHEV (163) EA288 evo' } },
                  { k: 'engineCode', v: 'DEZE / DTPA · 1,968 cc' },
                  { k: 'output', v: { en: '120 kW (163 HP)', de: '120 kW (163 PS)', ru: '120 кВт (163 л.с.)' } }
                ],
                note: { en: 'Facelift fleet sweet spot pairing 380 Nm torque with clean Euro 6d and DL382 S tronic.', de: 'Facelift-Favorit mit kräftigen 380 Nm, sauberem Euro 6d und DL382 S tronic.', ru: 'Хит рестайлинга: 380 Н·м, чистый Euro 6d и быстрый DL382 S tronic.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Facelift Sweet-Spot 35 TDI (163 HP) — Watch Water Pump & AdBlue',
                strengths: ['380 Nm delivers almost 190 HP-like mid-range pull with low fuel bills.', 'Long-life 210,000 km timing belt and crisp wet S tronic pairing.'],
                watchouts: ['Water pump and twin-dosing AdBlue/NOx sensors are typical later-life items.', 'Needs regular warm motorway runs to prevent DPF clogging.'],
                beforeYouBuy: ['Inspect coolant level and pink crust near thermostat housing.', 'Verify zero AdBlue or DPF dashboard warnings on cold start.', 'Confirm 15k km oil intervals and 60k km S tronic service.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (15k km) & fuel filter', cost: '€210–€290', ifIgnored: 'Injector wear', damageCost: '€800+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'S tronic oil (60k km) & AdBlue check', cost: '€460–€650', ifIgnored: 'Mechatronic wear', damageCost: '€1,600+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water pump / thermostat & coolant flush', cost: '€580–€880', ifIgnored: 'Overheating risk', damageCost: '€2,000–€3,400' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: '5-link bushes & AdBlue/NOx sensor check', cost: '€750–€1,350', ifIgnored: 'Emissions limp mode', damageCost: '€1,600+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + tensioner & water pump', cost: '€680–€1,050', ifIgnored: 'Timing belt snap', damageCost: '€3,000–€4,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF ash & turbocharger inspection', cost: '€750–€1,450', ifIgnored: 'Emissions fail / boost loss', damageCost: '€2,200–€3,800' }
                ]
              },
              de: {
                headline: 'Facelift-Sweet-Spot 35 TDI (163 PS) — Wasserpumpe & AdBlue prüfen',
                strengths: ['380 Nm liefern fast 190-PS-Durchzug bei sehr niedrigem Verbrauch.', '210.000-km-Zahnriemen und geschmeidiges DL382 S tronic.'],
                watchouts: ['Wasserpumpe und Twin-Dosing-AdBlue/NOx-Sensoren prüfen.', 'Braucht regelmäßige warme Langstrecke für den Partikelfilter.'],
                beforeYouBuy: ['Kühlmittelstand und rosa Spuren am Thermostat prüfen.', 'Keine AdBlue- oder DPF-Warnungen beim Kaltstart.', '15-Tkm-Ölwechsel und 60-Tkm-S-tronic-Service kontrollieren.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel (15 Tkm) & Kraftstofffilter', cost: '210–290 €', ifIgnored: 'Injektorverschleiß', damageCost: '800 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'S-tronic-Öl (60 Tkm) & AdBlue-Check', cost: '460–650 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostat wechseln', cost: '580–880 €', ifIgnored: 'Überhitzung', damageCost: '2.000–3.400 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: '5-Lenker-Buchsen & NOx-/AdBlue-Sensorik', cost: '750–1.350 €', ifIgnored: 'Notlauf', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemen-Satz inkl. Spannrolle & Pumpe', cost: '680–1.050 €', ifIgnored: 'Riemenriss', damageCost: '3.000–4.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Asche & Turbolader prüfen', cost: '750–1.450 €', ifIgnored: 'AU-Mangel', damageCost: '2.200–3.800 €' }
                ]
              },
              ru: {
                headline: 'Оптимум рестайлинга 35 TDI (163 л.с.) — помпа и AdBlue',
                strengths: ['Момент 380 Н·м почти не уступает старому 190-сильному на ходу.', 'Ремень на 210 тыс. км и плавный робот DL382 S tronic.'],
                watchouts: ['Помпа и датчики AdBlue/NOx требуют внимания на пробегах.', 'Сажевому фильтру DPF нужны выезды на трассу.'],
                beforeYouBuy: ['Проверьте уровень антифриза и следы у термостата.', 'Убедитесь в отсутствии ошибок AdBlue/DPF.', 'Проверьте масло раз в 15 тыс. км и ТО S tronic.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла и топливного фильтра', cost: '€210–290', ifIgnored: 'Износ форсунок', damageCost: '€800+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло S tronic и проверка AdBlue', cost: '€460–650', ifIgnored: 'Износ мехатроника', damageCost: '€1 600+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена помпы и термостата', cost: '€580–880', ifIgnored: 'Перегрев', damageCost: '€2 000–3 400' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Рычаги и датчики NOx/AdBlue', cost: '€750–1 350', ifIgnored: 'Аварийный режим', damageCost: '€1 600+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ с помпой', cost: '€680–1 050', ifIgnored: 'Обрыв ремня', damageCost: '€3 000–4 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Проверка DPF и турбины', cost: '€750–1 450', ifIgnored: 'Провал ТО', damageCost: '€2 200–3 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['DL382 Wet S tronic', '60k km Oil Service'], de: ['DL382 Nass-S tronic', '60-Tkm-Ölwechsel'], ru: ['Мокрый DL382', 'ТО раз в 60 тыс. км'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['12V MHEV / MIB3', 'Twin AdBlue'], de: ['12V MHEV / MIB3', 'Twin-AdBlue'], ru: ['12В MHEV / MIB3', 'Двойной AdBlue'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['~65 dB Quiet Cabin', '5-Link Comfort'], de: ['~65 dB Sehr leise', '5-Lenker-Komfort'], ru: ['~65 дБ Тихо', 'Мягкая 5-рычажка'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', '10.1" Touch (FL)'], de: ['Top-Verarbeitung', '10,1"-Touch (FL)'], ru: ['Эталон сборки', 'Экран 10,1" (рест.)'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP', 'Pre Sense City'], de: ['5★ Euro NCAP', 'Pre Sense City'], ru: ['5★ Euro NCAP', 'Pre Sense City'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.3, badges: { en: ['1,700 kg Braked', '90 kg Roof'], de: ['1.700 kg Zuglast', '90 kg Dachlast'], ru: ['1 700 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 7.3, badges: { en: ['8.5s 0–100 km/h', '220 km/h Vmax'], de: ['8,5s 0–100 km/h', '220 km/h Spitze'], ru: ['8,5с до 100', '220 км/ч'] } },
          midRangeTorquePassing: { score: 8.9, badges: { en: ['380 Nm @ 1,500', 'Strong Pull'], de: ['380 Nm ab 1.500', 'Kräftiger Zug'], ru: ['380 Н·м с 1 500', 'Мощный подхват'] } },
          handlingAgility: { score: 7.8, badges: { en: ['Planted Balance', 'Crisp Turn-In'], de: ['Satte Balance', 'Präzises Einlenken'], ru: ['Точный баланс', 'Чёткий вход'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['~34.2m Stop', '4× Disc Brakes'], de: ['~34,2m Bremsweg', '4× Scheiben'], ru: ['~34,2м тормоз', '4× диски'] } },
          efficiencyFuel: { score: 8.4, badges: { en: ['4.8–5.6 L/100km', '1,000+ km Range'], de: ['4,8–5,6 L/100km', '1.000+ km'], ru: ['4,8–5,6 л/100 км', '1 000+ км'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 6d · 2.0D', 'Twin-Dosing'], de: ['Euro 6d · 2.0D', 'Twin-Dosing'], ru: ['Euro 6d · 2.0D', 'Twin-Dosing'] } },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: { en: ['Belt Service 210k', 'S tronic Service'], de: ['Zahnriemen 210k', 'S-tronic-Service'], ru: ['Ремень 210 тыс.', 'ТО S tronic'] },
            repairGuide: {
              routine: [
                { when: { en: '210,000 km / 10 yrs', de: '210.000 km / 10 Jahre', ru: '210 000 км / 10 лет' }, action: { en: 'Timing belt kit + tensioner & water pump', de: 'Zahnriemen-Satz inkl. Spannrolle & Pumpe', ru: 'Комплект ремня ГРМ с помпой' }, cost: '€680–€1,050' },
                { when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' }, action: { en: 'Fuel filter & glow-plug check', de: 'Kraftstofffilter & Glühkerzen prüfen', ru: 'Топливный фильтр и свечи накала' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Water pump & thermostat housing', de: 'Wasserpumpe & Thermostatgehäuse', ru: 'Помпа и корпус термостата' }, cost: '€580–€880', risk: { en: 'Coolant overheating risk', de: 'Überhitzungsgefahr', ru: 'Риск перегрева' }, damage: '€2,000–€3,400' },
                { when: { en: '135,000–185,000 km', de: '135.000–185.000 km', ru: '135–185 тыс. км' }, action: { en: 'AdBlue injector or NOx sensor', de: 'AdBlue-Injektor oder NOx-Sensor', ru: 'Форсунка AdBlue или датчик NOx' }, cost: '€420–€850', risk: { en: 'Emissions warning & limp mode', de: 'Abgasmeldung & Notlauf', ru: 'Ограничение мощности' }, damage: '€1,400+' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Facelift Benchmark', 'Fast Resale'], de: ['Facelift-Bestseller', 'Schneller Verkauf'], ru: ['Хит рестайлинга', 'Быстрая продажа'] } }
        }
      },
      {
        id: '2.0-tdi-190',
        isDefault: true,
        defaultGearboxId: '7-stronic',
        gearboxes: [
          {
            id: '6-mt',
            estUsedPrice: '€19,200',
            specOverrides: { sprint0100: '7.9 s', topSpeed: '235 km/h', realWorldFuel: '5.1–5.9 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 8.1, badges: { en: ['7.9s 0–100 km/h'], de: ['7,9s 0–100 km/h'], ru: ['7,9с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km'], de: ['5,1–5,9 L/100km'], ru: ['5,1–5,9 л/100 км'] } }
            }
          },
          { id: '7-stronic', isDefault: true }
        ],
        buyerFitGroup: 'tdi-20',
        dossierGroup: 'b9-chassis',
        fuelType: 'diesel',
        hp: 190,
        drivetrain: 'FWD',
        engineBadge: '40 TDI 2.0 • 190 HP',
        engineSubLabel: {
          en: '2.0L Turbo-Diesel (11/2015–06/2020) • 6-MT / S tronic',
          de: '2.0L Turbodiesel (11/2015–06/2020) • 6-Gang / S tronic',
          ru: '2.0L Турбодизель (11/2015–06/2020) • 6-МКПП / S tronic'
        },
        originalMsrp: { en: '€41,950 New', de: '41.950 € Neu', ru: '€41 950 новый' },
        estUsedPrice: '€20,800',
        perkLabel: { en: 'Autobahn Benchmark • 400 Nm', de: 'Autobahn-Klassiker • 400 Nm', ru: 'Эталон трассы • 400 Н·м' },
        remarkablePositives: {
          en: ['Effortless 400 Nm pull and 7.7s 0–100 km/h', 'Proven EA288 diesel with 210,000 km belt life', 'Strong 5.2–6.0 L/100km Autobahn economy', 'Whisper-quiet 65 dB acoustic cabin insulation', '495–1,495 L Avant boot with 40/20/40 folding'],
          de: ['Souveräne 400 Nm und flotte 7,7 s auf 100 km/h', 'Bewährter EA288 mit 210.000-km-Zahnriemen', 'Sparsame 5,2–6,0 L/100km bei flottem Reisetempo', 'Sehr leiser 65-dB-Innenraum', '495–1.495 L Avant-Kofferraum mit 40/20/40-Teilung'],
          ru: ['Мощные 400 Н·м и разгон 7,7 с до 100 км/ч', 'Надёжный EA288 с ремнём на 210 тыс. км', 'Экономичные 5,2–6,0 л/100 км на трассе', 'Очень тихий салон (~65 дБ)', 'Багажник Avant 495–1 495 л со спинкой 40/20/40']
        },
        notableNegatives: {
          en: ['Switchable water pump can stick at 110–160k km', 'EGR/DPF dislike repeated short city trips', 'FWD struggles slightly launching 400 Nm in rain', 'Tall centre tunnel cramps rear middle seat', 'DL382 S tronic needs 60,000 km oil changes'],
          de: ['Schaltbare Wasserpumpe klemmt teils bei 110–160 Tkm', 'AGR/DPF vertragen reine Kurzstrecke schlecht', 'FWD ringt bei Nässe kurz mit 400 Nm', 'Hoher Mitteltunnel schränkt mittleren Fondplatz ein', 'DL382 S tronic braucht 60.000-km-Ölwechsel'],
          ru: ['Управляемая помпа может заклинить', 'EGR/DPF не любят короткие поездки', 'FWD буксует в дождь с моментом 400 Н·м', 'Высокий тоннель мешает сзади по центру', 'Робот DL382 требует замены масла раз в 60 тыс. км']
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel (EA288)', de: '2.0L Reihenvierzylinder Turbodiesel (EA288)', ru: '2.0L R4 Турбодизель (EA288)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          towingBraked: '1,800 kg',
          sprint0100: '7.7 s',
          topSpeed: '235 km/h',
          peakTorque: '400 Nm @ 1,750 rpm',
          passingPunch: { en: 'Strong · Effortless Autobahn Surge', de: 'Kräftig · Souveräne 400 Nm', ru: 'Мощная тяга 400 Н·м' },
          realWorldFuel: '5.2–6.0 L/100km',
          tankRange: '54 L (~960 km)',
          euroNorm: 'Euro 6b / 6d-TEMP',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['DETA EA288 Belt', '400 Nm Workhorse'], de: ['DETA EA288 Riemen', '400 Nm Dauerläufer'], ru: ['DETA EA288 Ремень', '400 Н·м трудяга'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '40 TDI 2.0 (190) EA288', de: '40 TDI 2.0 (190) EA288', ru: '40 TDI 2.0 (190) EA288' } },
                  { k: 'engineCode', v: 'DETA · 1,968 cc' },
                  { k: 'output', v: { en: '140 kW (190 HP)', de: '140 kW (190 PS)', ru: '140 кВт (190 л.с.)' } }
                ],
                note: { en: 'The iconic German Autobahn A4 diesel — 400 Nm punch, long-life belt, and 5–6 L/100km cruising.', de: 'Der klassische deutsche Dienstwagen-A4: 400 Nm, 210-Tkm-Riemen und 5–6 L/100 km.', ru: 'Легендарный немецкий 2.0 TDI на 400 Н·м с ремнём на 210 тыс. км и расходом 5–6 л.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Iconic EA288 190 HP Diesel — Watch Water Pump & DPF History',
                strengths: ['Effortless 400 Nm torque delivers rapid overtaking while staying frugal.', 'Proven 210,000 km timing belt and strong 300k+ km motorway durability.'],
                watchouts: ['Switchable water-pump sleeve can stick around 110–160k km.', 'Higher torque wears front tyres and S tronic DMF slightly faster than 150 HP.'],
                beforeYouBuy: ['Inspect coolant reservoir and pink residue around the water pump.', 'Verify stamped 60,000 km S tronic oil changes and smooth cold crawling.', 'Prefer 15,000 km annual oil changes over stretched LongLife intervals.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (15k km) & fuel filter', cost: '€210–€290', ifIgnored: 'Injector & ring wear', damageCost: '€800+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'S tronic oil (60k km) & glow plugs', cost: '€480–€680', ifIgnored: 'Mechatronic wear', damageCost: '€1,600+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water pump / thermostat & coolant flush', cost: '€580–€880', ifIgnored: 'Overheating risk', damageCost: '€2,000–€3,400' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'DMF / 5-link upper bushes & EGR check', cost: '€980–€1,550', ifIgnored: 'Driveline rattle & clunks', damageCost: '€1,900+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + tensioner & water pump', cost: '€680–€1,050', ifIgnored: 'Timing belt snap', damageCost: '€3,000–€4,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF ash & turbocharger inspection', cost: '€780–€1,480', ifIgnored: 'Emissions fail / boost loss', damageCost: '€2,200–€3,800' }
                ]
              },
              de: {
                headline: 'Klassischer EA288 (190 PS) — Wasserpumpe & S tronic prüfen',
                strengths: ['Souveräne 400 Nm verbinden starken Durchzug mit niedrigem Reiseverbrauch.', '210.000-km-Zahnriemen und hohe Langstrecken-Standfestigkeit.'],
                watchouts: ['Schaltbare Wasserpumpe klemmt teils zwischen 110–160 Tkm.', 'Hohes Drehmoment belastet Vorderreifen und ZMS etwas stärker.'],
                beforeYouBuy: ['Kühlmittelstand und rosa Spuren an der Wasserpumpe prüfen.', 'Dokumentierten 60.000-km-S-tronic-Ölwechsel kontrollieren.', 'Kurze 15.000-km-Ölwechsel statt LongLife bevorzugen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel (15 Tkm) & Kraftstofffilter', cost: '210–290 €', ifIgnored: 'Injektorverschleiß', damageCost: '800 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'S-tronic-Öl (60 Tkm) & Glühkerzen', cost: '480–680 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostat wechseln', cost: '580–880 €', ifIgnored: 'Überhitzung', damageCost: '2.000–3.400 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'ZMS / 5-Lenker-Buchsen & AGR prüfen', cost: '980–1.550 €', ifIgnored: 'Rasseln / Poltern', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemen-Satz inkl. Spannrolle & Pumpe', cost: '680–1.050 €', ifIgnored: 'Riemenriss', damageCost: '3.000–4.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Asche & Turbolader prüfen', cost: '780–1.480 €', ifIgnored: 'AU-Mangel', damageCost: '2.200–3.800 €' }
                ]
              },
              ru: {
                headline: 'Легендарный EA288 (190 л.с.) — следите за помпой и S tronic',
                strengths: ['400 Н·м дают отличную динамику при расходе 5–6 л на трассе.', 'Ремень ГРМ на 210 тыс. км и большой ресурс.'],
                watchouts: ['Управляемая помпа может заклинить к 110–160 тыс. км.', 'Высокий момент быстрее изнашивает передние шины и ДММ.'],
                beforeYouBuy: ['Проверьте уровень антифриза и следы у помпы.', 'Убедитесь в замене масла S tronic каждые 60 тыс. км.', 'Ищите обслуживание раз в 15 тыс. км.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла и топливного фильтра', cost: '€210–290', ifIgnored: 'Износ форсунок', damageCost: '€800+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло S tronic и свечи накала', cost: '€480–680', ifIgnored: 'Износ мехатроника', damageCost: '€1 600+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена помпы и термостата', cost: '€580–880', ifIgnored: 'Перегрев', damageCost: '€2 000–3 400' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'ДММ, верхние рычаги и EGR', cost: '€980–1 550', ifIgnored: 'Шумы и стуки', damageCost: '€1 900+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ с помпой', cost: '€680–1 050', ifIgnored: 'Обрыв ремня', damageCost: '€3 000–4 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Проверка DPF и турбины', cost: '€780–1 480', ifIgnored: 'Провал ТО', damageCost: '€2 200–3 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['DL382 Wet S tronic', '60k km Oil Service'], de: ['DL382 Nass-S tronic', '60-Tkm-Ölwechsel'], ru: ['Мокрый DL382', 'ТО раз в 60 тыс. км'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MLB Evo', 'Check AdBlue'], de: ['Reife Elektronik', 'AdBlue prüfen'], ru: ['Зрелая сеть', 'Проверить AdBlue'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['~65 dB Quiet Cabin', '5-Link Comfort'], de: ['~65 dB Sehr leise', '5-Lenker-Komfort'], ru: ['~65 дБ Тихо', 'Мягкая 5-рычажка'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', 'Physical MMI Dial'], de: ['Top-Verarbeitung', 'MMI-Drehrad'], ru: ['Эталон сборки', 'Шайба MMI'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP', 'Pre Sense City'], de: ['5★ Euro NCAP', 'Pre Sense City'], ru: ['5★ Euro NCAP', 'Pre Sense City'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.5, badges: { en: ['1,800 kg Braked', '90 kg Roof'], de: ['1.800 kg Zuglast', '90 kg Dachlast'], ru: ['1 800 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 8.1, badges: { en: ['7.7s 0–100 km/h', '235 km/h Vmax'], de: ['7,7s 0–100 km/h', '235 km/h Spitze'], ru: ['7,7с до 100', '235 км/ч'] } },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm @ 1,750', 'Autobahn Surge'], de: ['400 Nm ab 1.750', 'Starker Durchzug'], ru: ['400 Н·м с 1 750', 'Мощный подхват'] } },
          handlingAgility: { score: 7.9, badges: { en: ['Planted Balance', 'Crisp Turn-In'], de: ['Satte Balance', 'Präzises Einlenken'], ru: ['Точный баланс', 'Чёткий вход'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['~34.2m Stop', '4× Disc Brakes'], de: ['~34,2m Bremsweg', '4× Scheiben'], ru: ['~34,2м тормоз', '4× диски'] } },
          efficiencyFuel: { score: 8.0, badges: { en: ['5.2–6.0 L/100km', '960 km Range'], de: ['5,2–6,0 L/100km', '960 km Reichweite'], ru: ['5,2–6,0 л/100 км', '960 км запас'] } },
          taxInsuranceNorm: { score: 6.5, badges: { en: ['Euro 6b · 2.0D', '190 HP Class'], de: ['Euro 6b · 2.0D', '190 PS Klasse'], ru: ['Euro 6b · 2.0D', 'Класс 190 л.с.'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Belt Service 210k', 'S tronic Service'], de: ['Zahnriemen 210k', 'S-tronic-Service'], ru: ['Ремень 210 тыс.', 'ТО S tronic'] },
            repairGuide: {
              routine: [
                { when: { en: '210,000 km / 10 yrs', de: '210.000 km / 10 Jahre', ru: '210 000 км / 10 лет' }, action: { en: 'Timing belt kit + tensioner & water pump', de: 'Zahnriemen-Satz inkl. Spannrolle & Pumpe', ru: 'Комплект ремня ГРМ с помпой' }, cost: '€680–€1,050' },
                { when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' }, action: { en: 'Fuel filter & glow-plug check', de: 'Kraftstofffilter & Glühkerzen prüfen', ru: 'Топливный фильтр и свечи накала' }, cost: '€180–€290' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Switchable water pump & thermostat', de: 'Schaltbare Wasserpumpe & Thermostat', ru: 'Управляемая помпа и термостат' }, cost: '€580–€880', risk: { en: 'Coolant overheating risk', de: 'Überhitzungsgefahr', ru: 'Риск перегрева' }, damage: '€2,000–€3,400' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'EGR cooler / DPF cleaning', de: 'AGR-Kühler / DPF-Reinigung', ru: 'Охладитель EGR / чистка DPF' }, cost: '€650–€1,200', risk: { en: 'Limp mode & emissions fail', de: 'Notlauf & AU-Mangel', ru: 'Аварийный режим' }, damage: '€1,800+' }
              ]
            }
          },
          depreciationResale: { score: 8.9, badges: { en: ['Benchmark Seller', 'Highest Demand'], de: ['Bestseller-Motor', 'Top-Nachfrage'], ru: ['Хит рынка', 'Лучший спрос'] } }
        }
      },
      {
        id: '2.0-tdi-204',
        defaultGearboxId: '7-stronic',
        gearboxes: [{ id: '7-stronic', isDefault: true }],
        buyerFitGroup: 'tdi-20',
        dossierGroup: 'b9-chassis',
        fuelType: 'diesel',
        hp: 204,
        drivetrain: 'AWD',
        engineBadge: '40 TDI MHEV • 204 HP',
        engineSubLabel: {
          en: '2.0L Turbo-Diesel MHEV AWD (07/2020–06/2024) • 7-S tronic',
          de: '2.0L Turbodiesel MHEV Allrad (07/2020–06/2024) • 7-S tronic',
          ru: '2.0L Турбодизель MHEV AWD (07/2020–06/2024) • 7-S tronic'
        },
        originalMsrp: { en: '€48,900 New', de: '48.900 € Neu', ru: '€48 900 новый' },
        estUsedPrice: '€29,400',
        perkLabel: { en: 'Flagship 4-Cyl TDI • quattro', de: 'Top-Vierzylinder-TDI • quattro', ru: 'Топ R4 дизель • quattro' },
        remarkablePositives: {
          en: ['Punchy 400 Nm with zero wheelspin via quattro', 'Swift 7.1s sprint and 241 km/h Autobahn pace', 'Euro 6d twin-dosing AdBlue with 12V MHEV', 'Whisper-quiet 65 dB Facelift cabin', 'Strong 1,900 kg towing & 495 L Avant boot'],
          de: ['Kräftige 400 Nm ohne Schlupf dank quattro', 'Flotte 7,1 s und 241 km/h Autobahntempo', 'Euro 6d Twin-Dosing-AdBlue mit 12V-MHEV', 'Sehr ruhiger 65-dB-Facelift-Innenraum', 'Starke 1.900 kg Zuglast & 495 L Kofferraum'],
          ru: ['400 Н·м без пробуксовки с quattro', 'Быстрые 7,1 с и 241 км/ч на трассе', 'Euro 6d двойной AdBlue + 12V MHEV', 'Тихий салон рестайлинга (~65 дБ)', 'Прицеп 1 900 кг и багажник 495 л']
        },
        notableNegatives: {
          en: ['Expensive used buy among 4-cylinder A4s', 'Twin-dosing AdBlue adds sensor complexity', 'EGR/DPF dislike repeated short city trips', 'Water pump can still seep at 110–160k km', 'Tall centre tunnel cramps rear middle seat'],
          de: ['Teuerster Vierzylinder-Diesel auf dem Markt', 'Twin-Dosing-AdBlue erhöht Sensor-Komplexität', 'AGR/DPF vertragen reine Kurzstrecke schlecht', 'Wasserpumpe bleibt bei 110–160 Tkm Prüfpunkt', 'Hoher Mitteltunnel schränkt mittleren Fondplatz ein'],
          ru: ['Самый дорогой 4-цилиндровый дизель A4', 'Двойной AdBlue добавляет датчики', 'EGR/DPF не любят короткие поездки', 'Помпа требует контроля к 110–160 тыс. км', 'Высокий тоннель мешает сзади по центру']
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo-Diesel MHEV (EA288 evo)', de: '2.0L Reihenvierzylinder Turbodiesel MHEV (evo)', ru: '2.0L R4 Турбодизель MHEV (EA288 evo)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          driveline: '@awdOnDemand',
          tractionDiff: { en: 'AWD · quattro ultra', de: 'Allrad · quattro ultra', ru: 'Полный · quattro ultra' },
          towingBraked: '1,900 kg',
          sprint0100: '7.1 s',
          topSpeed: '241 km/h',
          peakTorque: '400 Nm @ 1,750 rpm',
          passingPunch: { en: 'Strong · All-Weather 400 Nm', de: 'Kräftig · Allwetter-400-Nm', ru: 'Мощные 400 Н·м круглый год' },
          realWorldFuel: '5.5–6.3 L/100km',
          tankRange: '58 L (~980 km)',
          euroNorm: 'Euro 6d',
          taxInsurance: '@tierModHigh',
          timingDrive: '@belt',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['DTNA EA288 evo', '210k km Belt'], de: ['DTNA EA288 evo', '210-Tkm-Riemen'], ru: ['DTNA EA288 evo', 'Ремень 210 тыс.'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '40 TDI MHEV quattro (204) evo', de: '40 TDI MHEV quattro (204) evo', ru: '40 TDI MHEV quattro (204) evo' } },
                  { k: 'engineCode', v: 'DTNA · 1,968 cc' },
                  { k: 'output', v: { en: '150 kW (204 HP)', de: '150 kW (204 PS)', ru: '150 кВт (204 л.с.)' } }
                ],
                note: { en: 'Facelift flagship 4-cylinder diesel with 400 Nm, quattro ultra, and Euro 6d emissions.', de: 'Facelift-Top-Vierzylinder mit 400 Nm, quattro ultra und sauberem Euro 6d.', ru: 'Флагманский 4-цил. дизель рестайлинга: 400 Н·м, quattro ultra и Euro 6d.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Flagship Facelift 4-Cyl 40 TDI (204 HP) — Watch Water Pump & AdBlue',
                strengths: ['Replaces earlier V6 218 HP efficiency slot with lighter front-end balance.', 'quattro ultra puts 400 Nm down cleanly in winter and rain.'],
                watchouts: ['Water pump and twin-dosing AdBlue/NOx sensors are typical later-life items.', 'Needs regular warm motorway runs to keep DPF healthy.'],
                beforeYouBuy: ['Inspect coolant level and pink crust near thermostat housing.', 'Verify zero AdBlue/DPF warnings and uniform tyre tread depths.', 'Confirm 15k km oil changes and 60k km S tronic service.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change (15k km) & fuel filter', cost: '€210–€290', ifIgnored: 'Injector wear', damageCost: '€800+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'S tronic oil (60k km) & AWD fluid check', cost: '€520–€740', ifIgnored: 'Mechatronic wear', damageCost: '€1,800+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'Water pump / thermostat & coolant flush', cost: '€580–€880', ifIgnored: 'Overheating risk', damageCost: '€2,000–€3,400' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: '5-link bushes & AdBlue/NOx sensor check', cost: '€780–€1,380', ifIgnored: 'Emissions limp mode', damageCost: '€1,600+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing belt kit + tensioner & water pump', cost: '€680–€1,050', ifIgnored: 'Timing belt snap', damageCost: '€3,000–€4,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'DPF ash & turbocharger inspection', cost: '€780–€1,480', ifIgnored: 'Emissions fail / boost loss', damageCost: '€2,200–€3,800' }
                ]
              },
              de: {
                headline: 'Top-Vierzylinder 40 TDI (204 PS) — Wasserpumpe & AdBlue prüfen',
                strengths: ['Ersetzt den früheren V6 218 PS mit leichterer Vorderachse und weniger Verbrauch.', 'quattro ultra bringt 400 Nm souverän bei Regen und Schnee auf die Straße.'],
                watchouts: ['Wasserpumpe und Twin-Dosing-AdBlue/NOx-Sensoren im Blick behalten.', 'Braucht regelmäßige warme Langstrecke für den Partikelfilter.'],
                beforeYouBuy: ['Kühlmittelstand und rosa Spuren am Thermostat prüfen.', 'Keine AdBlue-/DPF-Warnungen und gleichmäßiges Reifenprofil prüfen.', '15-Tkm-Ölwechsel und 60-Tkm-S-tronic-Service kontrollieren.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel (15 Tkm) & Kraftstofffilter', cost: '210–290 €', ifIgnored: 'Injektorverschleiß', damageCost: '800 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'S-tronic-Öl (60 Tkm) & Allrad-Check', cost: '520–740 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Wasserpumpe / Thermostat wechseln', cost: '580–880 €', ifIgnored: 'Überhitzung', damageCost: '2.000–3.400 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: '5-Lenker-Buchsen & NOx-/AdBlue-Sensorik', cost: '780–1.380 €', ifIgnored: 'Notlauf', damageCost: '1.600 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Zahnriemen-Satz inkl. Spannrolle & Pumpe', cost: '680–1.050 €', ifIgnored: 'Riemenriss', damageCost: '3.000–4.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'DPF-Asche & Turbolader prüfen', cost: '780–1.480 €', ifIgnored: 'AU-Mangel', damageCost: '2.200–3.800 €' }
                ]
              },
              ru: {
                headline: 'Топ-4-цил. 40 TDI (204 л.с.) — помпа и датчики AdBlue',
                strengths: ['Заменил базовый V6 218 л.с. с более лёгким передом и меньшим расходом.', 'quattro ultra уверенно реализует 400 Н·м зимой и в дождь.'],
                watchouts: ['Помпа и датчики AdBlue/NOx требуют внимания на пробегах.', 'Сажевому фильтру DPF нужна регулярная трасса.'],
                beforeYouBuy: ['Проверьте уровень антифриза и следы у термостата.', 'Убедитесь в отсутствии ошибок AdBlue/DPF и равном износе шин.', 'Проверьте масло раз в 15 тыс. км и ТО S tronic.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла и топливного фильтра', cost: '€210–290', ifIgnored: 'Износ форсунок', damageCost: '€800+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло S tronic и проверка AWD', cost: '€520–740', ifIgnored: 'Износ мехатроника', damageCost: '€1 800+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Замена помпы и термостата', cost: '€580–880', ifIgnored: 'Перегрев', damageCost: '€2 000–3 400' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Рычаги и датчики NOx/AdBlue', cost: '€780–1 380', ifIgnored: 'Аварийный режим', damageCost: '€1 600+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Комплект ремня ГРМ с помпой', cost: '€680–1 050', ifIgnored: 'Обрыв ремня', damageCost: '€3 000–4 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Проверка DPF и турбины', cost: '€780–1 480', ifIgnored: 'Провал ТО', damageCost: '€2 200–3 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['DL382 Wet S tronic', '60k km Oil Service'], de: ['DL382 Nass-S tronic', '60-Tkm-Ölwechsel'], ru: ['Мокрый DL382', 'ТО раз в 60 тыс. км'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['12V MHEV / MIB3', 'Twin AdBlue'], de: ['12V MHEV / MIB3', 'Twin-AdBlue'], ru: ['12В MHEV / MIB3', 'Двойной AdBlue'] } },
          rideNoiseComfort: { score: 8.7, badges: { en: ['~65 dB Quiet Cabin', '5-Link Comfort'], de: ['~65 dB Sehr leise', '5-Lenker-Komfort'], ru: ['~65 дБ Тихо', 'Мягкая 5-рычажка'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', '10.1" Touch (FL)'], de: ['Top-Verarbeitung', '10,1"-Touch (FL)'], ru: ['Эталон сборки', 'Экран 10,1" (рест.)'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP', 'quattro Stability'], de: ['5★ Euro NCAP', 'quattro-Stabilität'], ru: ['5★ Euro NCAP', 'Стабильность AWD'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 8.7, badges: { en: ['1,900 kg Braked', '90 kg Roof'], de: ['1.900 kg Zuglast', '90 kg Dachlast'], ru: ['1 900 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 8.4, badges: { en: ['7.1s 0–100 km/h', '241 km/h Vmax'], de: ['7,1s 0–100 km/h', '241 km/h Spitze'], ru: ['7,1с до 100', '241 км/ч'] } },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm @ 1,750', 'All-Weather Pull'], de: ['400 Nm ab 1.750', 'Allwetter-Zug'], ru: ['400 Н·м с 1 750', 'Уверенная тяга'] } },
          handlingAgility: { score: 8.2, badges: { en: ['quattro Grip', 'Crisp Turn-In'], de: ['quattro-Traktion', 'Präzises Einlenken'], ru: ['Зацеп quattro', 'Чёткий вход'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['~34.2m Stop', '4× Disc Brakes'], de: ['~34,2m Bremsweg', '4× Scheiben'], ru: ['~34,2м тормоз', '4× диски'] } },
          efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km', '980 km Range'], de: ['5,5–6,3 L/100km', '980 km Reichweite'], ru: ['5,5–6,3 л/100 км', '980 км запас'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 6d · 2.0D', 'Twin-Dosing'], de: ['Euro 6d · 2.0D', 'Twin-Dosing'], ru: ['Euro 6d · 2.0D', 'Twin-Dosing'] } },
          maintenanceRepairCosts: {
            score: 7.2,
            badges: { en: ['Belt Service 210k', 'quattro + S tronic'], de: ['Zahnriemen 210k', 'quattro + S tronic'], ru: ['Ремень 210 тыс.', 'quattro + S tronic'] },
            repairGuide: {
              routine: [
                { when: { en: '210,000 km / 10 yrs', de: '210.000 km / 10 Jahre', ru: '210 000 км / 10 лет' }, action: { en: 'Timing belt kit + tensioner & water pump', de: 'Zahnriemen-Satz inkl. Spannrolle & Pumpe', ru: 'Комплект ремня ГРМ с помпой' }, cost: '€680–€1,050' },
                { when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' }, action: { en: 'Fuel filter & AWD coupling inspection', de: 'Kraftstofffilter & Allrad-Check', ru: 'Топливный фильтр и проверка AWD' }, cost: '€240–€380' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'Water pump & thermostat housing', de: 'Wasserpumpe & Thermostatgehäuse', ru: 'Помпа и корпус термостата' }, cost: '€580–€880', risk: { en: 'Coolant overheating risk', de: 'Überhitzungsgefahr', ru: 'Риск перегрева' }, damage: '€2,000–€3,400' },
                { when: { en: '135,000–185,000 km', de: '135.000–185.000 km', ru: '135–185 тыс. км' }, action: { en: 'AdBlue injector or NOx sensor', de: 'AdBlue-Injektor oder NOx-Sensor', ru: 'Форсунка AdBlue или датчик NOx' }, cost: '€420–€850', risk: { en: 'Emissions warning & limp mode', de: 'Abgasmeldung & Notlauf', ru: 'Ограничение мощности' }, damage: '€1,400+' }
              ]
            }
          },
          depreciationResale: { score: 9.2, badges: { en: ['Facelift Flagship', 'Strong Demand'], de: ['Facelift-Topmodell', 'Top-Nachfrage'], ru: ['Топ рестайлинга', 'Высокий спрос'] } }
        }
      },
      {
        id: '3.0-tdi-218',
        defaultGearboxId: '7-stronic',
        gearboxes: [{ id: '7-stronic', isDefault: true }],
        buyerFitGroup: 'tdi-v6',
        dossierGroup: 'b9-chassis',
        fuelType: 'diesel',
        hp: 218,
        drivetrain: 'AWD',
        engineBadge: '3.0 TDI V6 • 218 HP',
        engineSubLabel: {
          en: '3.0L V6 Turbo-Diesel (11/2015–06/2018) • 7-S tronic',
          de: '3.0L V6 Turbodiesel (11/2015–06/2018) • 7-S tronic',
          ru: '3.0L V6 Турбодизель (11/2015–06/2018) • 7-S tronic'
        },
        originalMsrp: { en: '€48,200 New', de: '48.200 € Neu', ru: '€48 200 новый' },
        estUsedPrice: '€23,600',
        perkLabel: { en: 'Silky V6 Refinement • Torsen', de: 'Seidiger V6-Klang • Torsen-Allrad', ru: 'Бархатный V6 • Torsen quattro' },
        remarkablePositives: {
          en: ['Silky six-cylinder smoothness far above 4-cyl TDI', 'Permanent Torsen quattro grip in all seasons', 'Strong 2,000 kg towing & effortless Autobahn cruise', 'Whisper-quiet 65 dB acoustic cabin', '495–1,495 L Avant boot practicality'],
          de: ['Seidenweiche V6-Laufkultur deutlich über Vierzylinder', 'Permanenter Torsen-quattro bei jedem Wetter', 'Starke 2.000 kg Zuglast & entspanntes Reisetempo', 'Sehr ruhiger 65-dB-Innenraum', 'Voller 495–1.495 L Avant-Kofferraum'],
          ru: ['Плавность и звук V6 на голову выше R4', 'Постоянный полный привод Torsen quattro', 'Прицеп до 2 000 кг и комфорт на трассе', 'Очень тихий салон (~65 дБ)', 'Практичный багажник Avant 495–1 495 л']
        },
        notableNegatives: {
          en: ['Rear-mounted timing chains are costly if worn', 'Coolant valve leaks inside the V6 valley', 'Higher 3.0L displacement road tax & insurance', 'Nose-heavy feel versus lighter 4-cyl engines', 'Euro 6b emissions without twin-dosing AdBlue'],
          de: ['Hinten liegende Steuerketten bei Verschleiß sehr teuer', 'Kühlmittelverlust im V6-Innen-V möglich', 'Höhere Kfz-Steuer & Versicherung durch 3.0L Hubraum', 'Kopflastiger als leichtere Vierzylinder', 'Ältere Euro-6b-Norm ohne Twin-Dosing-AdBlue'],
          ru: ['Задние цепи ГРМ дороги при ремонте', 'Течи антифриза в развале блока V6', 'Высокий налог и страховка за объём 3.0 л', 'Тяжелее нос по сравнению с 2.0 TDI', 'Старый Euro 6b без двойного AdBlue']
        },
        specOverrides: {
          engineName: { en: '3.0L V6 Turbo-Diesel (EA897evo)', de: '3.0L V6 Turbodiesel (EA897evo)', ru: '3.0L V6 Турбодизель (EA897evo)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          driveline: '@awdFull',
          tractionDiff: { en: 'AWD · Permanent Torsen quattro', de: 'Allrad · Permanenter Torsen-quattro', ru: 'Полный · Постоянный Torsen' },
          braking1000: '~33.8 m',
          towingBraked: '2,000 kg',
          sprint0100: '6.6 s',
          topSpeed: '250 km/h',
          peakTorque: '400 Nm @ 1,250 rpm',
          passingPunch: { en: 'Silky · Instant Low-RPM Torque', de: 'Seidig · Sofortiger Druck untenrum', ru: 'Бархатная тяга с самых низов' },
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '58 L (~935 km)',
          euroNorm: 'Euro 6b',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.5,
            badges: { en: ['CSWB V6 Chain', 'Check V-Valley'], de: ['CSWB V6 Kette', 'Innen-V prüfen'], ru: ['Цепь CSWB V6', 'Осмотр развала'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0 TDI V6 (218) EA897evo', de: '3.0 TDI V6 (218) EA897evo', ru: '3.0 TDI V6 (218) EA897evo' } },
                  { k: 'engineCode', v: 'CSWB · 2,967 cc' },
                  { k: 'output', v: { en: '160 kW (218 HP)', de: '160 kW (218 PS)', ru: '160 кВт (218 л.с.)' } }
                ],
                note: { en: 'Detuned 3.0L V6 diesel with permanent Torsen quattro and DL382 wet S tronic.', de: 'Gedrosselter 3.0L V6 mit permanentem Torsen-quattro und DL382 S tronic.', ru: 'Дефорсированный 3.0L V6 с постоянным Torsen quattro и DL382 S tronic.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Smooth EA897evo V6 (218 HP) — Inspect V-Valley Leaks & Chain Rattle',
                strengths: ['Under-stressed 218 HP tune delivers serene six-cylinder torque from 1,250 rpm.', 'Permanent Torsen quattro hardware is rock-solid in snow and heavy towing.'],
                watchouts: ['Coolant regulating valve inside the V-valley commonly leaks around 120–160k km.', 'Rear-mounted timing chains require gearbox removal if tensioners rattle (€2,800+).'],
                beforeYouBuy: ['Listen to a dead-cold start for 2–3 seconds of metallic chain rattle.', 'Inspect between the cylinder banks with a torch for dried coolant residue.', 'Confirm 10–15k km oil changes and 60k km S tronic service.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10–15k km oil changes & fuel filter', cost: '€260–€380', ifIgnored: 'Chain tensioner wear', damageCost: '€2,500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'S tronic oil (60k km) & glow plugs', cost: '€540–€780', ifIgnored: 'Mechatronic wear', damageCost: '€1,800+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'V-valley coolant valve & oil-cooler seals', cost: '€950–€1,550', ifIgnored: 'Coolant/oil mixing & overheat', damageCost: '€2,800–€4,500' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Injector copper washers & 5-link bushes', cost: '€850–€1,450', ifIgnored: 'Combustion leaks & clunks', damageCost: '€2,100+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing chain tensioner check & DPF service', cost: '€1,450–€2,650', ifIgnored: 'Chain rattle / limp mode', damageCost: '€4,200–€6,500' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Full rear timing chain kit & turbo rebuild', cost: '€2,800–€4,200', ifIgnored: 'Engine timing failure', damageCost: '€6,000+' }
                ]
              },
              de: {
                headline: 'Kultivierter V6 EA897evo (218 PS) — Innen-V & Kette prüfen',
                strengths: ['Gedrosselte 218 PS mit souveränem Drehmoment ab 1.250 U/min.', 'Permanenter Torsen-quattro ist extrem robust bei Nässe und Anhängerbetrieb.'],
                watchouts: ['Kühlmittelventil im V6-Innen-V neigt zwischen 120–160 Tkm zu Undichtigkeit.', 'Hinten liegende Steuerketten kosten bei Austausch rund 2.800 €+.'],
                beforeYouBuy: ['Absoluten Kaltstart 2–3 Sekunden auf kurzes Kettenrasseln abhören.', 'Mit Taschenlampe ins V6-Innen-V auf Kühlmittelspuren leuchten.', '10–15-Tkm-Ölwechsel und 60-Tkm-S-tronic-Service prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10–15-Tkm-Ölwechsel & Kraftstofffilter', cost: '260–380 €', ifIgnored: 'Kettenspanner-Verschleiß', damageCost: '2.500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'S-tronic-Öl (60 Tkm) & Glühkerzen', cost: '540–780 €', ifIgnored: 'Mechatronik-Verschleiß', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Kühlmittelventil & Ölkühlerdichtung im Innen-V', cost: '950–1.550 €', ifIgnored: 'Überhitzung', damageCost: '2.800–4.500 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Injektor-Kupferringe & 5-Lenker-Buchsen', cost: '850–1.450 €', ifIgnored: 'Ruß / Poltern', damageCost: '2.100 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Steuerketten-Check & DPF-Service', cost: '1.450–2.650 €', ifIgnored: 'Kettenrasseln', damageCost: '4.200–6.500 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz hinten & Turbo-Check', cost: '2.800–4.200 €', ifIgnored: 'Motorschaden', damageCost: '6.000 €+' }
                ]
              },
              ru: {
                headline: 'Плавный V6 EA897evo (218 л.с.) — развал блока и цепи',
                strengths: ['Дефорсированные 218 л.с. дают ровную тягу уже с 1 250 об/мин.', 'Постоянный Torsen quattro надёжен зимой и с тяжёлым прицепом.'],
                watchouts: ['Течи клапана антифриза в развале V6 к 120–160 тыс. км.', 'Замена задних цепей ГРМ стоит дорого (€2 800+).'],
                beforeYouBuy: ['Послушайте холодный запуск на 2–3 секунды звона цепей.', 'Осмотрите фонариком развал V6 на следы антифриза.', 'Проверьте масло раз в 10–15 тыс. км и ТО S tronic.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла (10–15 тыс. км)', cost: '€260–380', ifIgnored: 'Износ натяжителей', damageCost: '€2 500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло S tronic и свечи накала', cost: '€540–780', ifIgnored: 'Износ мехатроника', damageCost: '€1 800+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Клапан и прокладки в развале V6', cost: '€950–1 550', ifIgnored: 'Перегрев', damageCost: '€2 800–4 500' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Шайбы форсунок и верхние рычаги', cost: '€850–1 450', ifIgnored: 'Прогар и стуки', damageCost: '€2 100+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Ревизия цепей и DPF', cost: '€1 450–2 650', ifIgnored: 'Звон цепей', damageCost: '€4 200–6 500' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Замена задних цепей и турбина', cost: '€2 800–4 200', ifIgnored: 'Капремонт мотора', damageCost: '€6 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.3, badges: { en: ['DL382 Wet S tronic', 'Torsen quattro'], de: ['DL382 Nass-S tronic', 'Torsen-Allrad'], ru: ['Мокрый DL382', 'Torsen quattro'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Mature MLB Evo', 'Check AdBlue'], de: ['Reife Elektronik', 'AdBlue prüfen'], ru: ['Зрелая сеть', 'Проверить AdBlue'] } },
          rideNoiseComfort: { score: 9.0, badges: { en: ['Silky V6 · ~65 dB', 'Serene Cruiser'], de: ['Seidiger V6 · 65 dB', 'Reiselimousine'], ru: ['Бархатный V6 · 65 дБ', 'Тишина бизнес-класса'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', 'Physical MMI Dial'], de: ['Top-Verarbeitung', 'MMI-Drehrad'], ru: ['Эталон сборки', 'Шайба MMI'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP', 'Torsen Stability'], de: ['5★ Euro NCAP', 'Torsen-Stabilität'], ru: ['5★ Euro NCAP', 'Стабильность AWD'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 9.0, badges: { en: ['2,000 kg Braked', '90 kg Roof'], de: ['2.000 kg Zuglast', '90 kg Dachlast'], ru: ['2 000 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 8.9, badges: { en: ['6.6s 0–100 km/h', '250 km/h Vmax'], de: ['6,6s 0–100 km/h', '250 km/h Spitze'], ru: ['6,6с до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm @ 1,250', 'V6 Smoothness'], de: ['400 Nm ab 1.250', 'V6-Souveränität'], ru: ['400 Н·м с 1 250', 'Тяга V6'] } },
          handlingAgility: { score: 7.8, badges: { en: ['Torsen Grip', 'Heavier Nose'], de: ['Torsen-Traktion', 'Kopflastiger'], ru: ['Зацеп Torsen', 'Тяжелее нос'] } },
          brakingPerformance: { score: 9.2, badges: { en: ['~33.8m Stop', 'Upgraded Discs'], de: ['~33,8m Bremsweg', 'Größere Scheiben'], ru: ['~33,8м тормоз', 'Усиленные диски'] } },
          efficiencyFuel: { score: 7.4, badges: { en: ['5.8–6.6 L/100km', '935 km Range'], de: ['5,8–6,6 L/100km', '935 km Reichweite'], ru: ['5,8–6,6 л/100 км', '935 км запас'] } },
          taxInsuranceNorm: { score: 5.7, badges: { en: ['Euro 6b · 3.0L Tax', 'Higher Insurance'], de: ['Euro 6b · 3.0L Steuer', 'Höhere Klasse'], ru: ['Euro 6b · 3.0L', 'Высокий налог'] } },
          maintenanceRepairCosts: {
            score: 6.5,
            badges: { en: ['V6 Service Tier', 'Rear Chains'], de: ['V6-Kostenklasse', 'Ketten hinten'], ru: ['Цены V6', 'Цепи сзади'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' }, action: { en: 'Fuel filter, glow plugs & AWD oil check', de: 'Kraftstofffilter, Glühkerzen & Allrad-Öl', ru: 'Топливный фильтр, свечи и масло AWD' }, cost: '€320–€490' },
                { when: { en: '120,000 km', de: '120.000 km', ru: '120 000 км' }, action: { en: 'Coolant flush & accessory belt kit', de: 'Kühlmittel & Keilrippenriemen-Satz', ru: 'Антифриз и комплект приводного ремня' }, cost: '€380–€580' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'V-valley coolant valve & oil-cooler seals', de: 'Kühlmittelventil & Ölkühlerdichtung im Innen-V', ru: 'Клапан и прокладки в развале V6' }, cost: '€950–€1,550', risk: { en: 'Coolant leak & oil mixing', de: 'Kühlmittel- & Ölverlust', ru: 'Утечка антифриза и масла' }, damage: '€2,800–€4,500' },
                { when: { en: '180,000–240,000 km', de: '180.000–240.000 km', ru: '180–240 тыс. км' }, action: { en: 'Rear-mounted timing chain kit', de: 'Steuerkettensatz hinten (Getriebe raus)', ru: 'Комплект задних цепей ГРМ' }, cost: '€2,800–€4,200', risk: { en: 'Chain skip & engine damage', de: 'Kettenriss / Motorschaden', ru: 'Капитальный ремонт мотора' }, damage: '€6,000+' }
              ]
            }
          },
          depreciationResale: { score: 8.9, badges: { en: ['V6 Diesel Appeal', 'Towing Favorite'], de: ['V6 sehr gefragt', 'Zugfahrzeug-Tipp'], ru: ['Спрос на V6', 'Для прицепа'] } }
        }
      },
      {
        id: '3.0-tdi-231',
        defaultGearboxId: '8-tiptronic',
        gearboxes: [{ id: '8-tiptronic', isDefault: true }],
        buyerFitGroup: 'tdi-v6',
        dossierGroup: 'b9-chassis',
        fuelType: 'diesel',
        hp: 231,
        drivetrain: 'AWD',
        engineBadge: '45 TDI V6 quattro • 231 HP',
        engineSubLabel: {
          en: '3.0L V6 Turbo-Diesel (07/2018–06/2020) • ZF 8HP',
          de: '3.0L V6 Turbodiesel (07/2018–06/2020) • ZF 8HP',
          ru: '3.0L V6 Турбодизель (07/2018–06/2020) • ZF 8HP'
        },
        originalMsrp: { en: '€52,900 New', de: '52.900 € Neu', ru: '€52 900 новый' },
        estUsedPrice: '€26,800',
        perkLabel: { en: '500 Nm V6 • Benchmark ZF 8HP', de: '500 Nm V6 • Referenz ZF 8HP', ru: '500 Н·м V6 • Эталон ZF 8HP' },
        remarkablePositives: {
          en: ['Benchmark ZF 8HP torque converter handles 500 Nm', 'Permanent Torsen quattro grip in all seasons', 'Euro 6d-TEMP emissions with crisp 6.0s sprint', 'Whisper-quiet 65 dB V6 executive cabin', 'Strong 2,000 kg towing & 495 L Avant boot'],
          de: ['Referenz-Wandler ZF 8HP verdaut 500 Nm spielend', 'Permanenter Torsen-quattro bei jedem Wetter', 'Euro 6d-TEMP mit souveränen 6,0 s auf 100 km/h', 'Sehr ruhiger 65-dB-V6-Innenraum', 'Starke 2.000 kg Zuglast & 495 L Kofferraum'],
          ru: ['Эталонный автомат ZF 8HP под 500 Н·м', 'Постоянный полный привод Torsen quattro', 'Нормы Euro 6d-TEMP и разгон 6,0 с', 'Очень тихий салон (~65 дБ) с V6', 'Прицеп 2 000 кг и багажник 495 л']
        },
        notableNegatives: {
          en: ['Coolant valve leaks inside the V6 valley', 'Rear-mounted timing chains are expensive if worn', 'Higher 3.0L tax, insurance & ZF service costs', 'Mild throttle hesitation on early Euro 6d-TEMP tunes', 'Nose-heavy feel compared to 2.0 TDI'],
          de: ['Kühlmittelventil im V6-Innen-V kann lecken', 'Hinten liegende Steuerketten bei Tausch teuer', 'Höhere 3.0L-Steuer, Versicherung & Wartung', 'Leicht verzögerte Gasannahme ab Werk möglich', 'Kopflastiger als leichtere 2.0-TDI-Modelle'],
          ru: ['Течи клапана антифриза в развале V6', 'Дорогая замена задних цепей ГРМ', 'Высокий налог, страховка и ТО 3.0 л', 'Задумчивость газа на ранних прошивках', 'Тяжелее нос по сравнению с 2.0 TDI']
        },
        specOverrides: {
          engineName: { en: '3.0L V6 Turbo-Diesel (EA897evo2)', de: '3.0L V6 Turbodiesel (EA897evo2)', ru: '3.0L V6 Турбодизель (EA897evo2)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          driveline: '@awdFull',
          tractionDiff: { en: 'AWD · Permanent Torsen quattro', de: 'Allrad · Permanenter Torsen-quattro', ru: 'Полный · Постоянный Torsen' },
          braking1000: '~33.8 m',
          towingBraked: '2,000 kg',
          sprint0100: '6.0 s',
          topSpeed: '250 km/h',
          peakTorque: '500 Nm @ 1,750 rpm',
          passingPunch: { en: 'Commanding · Effortless 500 Nm', de: 'Souverän · Mühelose 500 Nm', ru: 'Уверенная тяга 500 Н·м' },
          realWorldFuel: '6.0–6.9 L/100km',
          tankRange: '58 L (~900 km)',
          euroNorm: 'Euro 6d-TEMP',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.5,
            badges: { en: ['DDVE V6 Chain', 'Check V-Valley'], de: ['DDVE V6 Kette', 'Innen-V prüfen'], ru: ['Цепь DDVE V6', 'Осмотр развала'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '45 TDI V6 quattro (231) evo2', de: '45 TDI V6 quattro (231) evo2', ru: '45 TDI V6 quattro (231) evo2' } },
                  { k: 'engineCode', v: 'DDVE · 2,967 cc' },
                  { k: 'output', v: { en: '170 kW (231 HP)', de: '170 kW (231 PS)', ru: '170 кВт (231 л.с.)' } }
                ],
                note: { en: 'Sweet-spot V6 pairing 500 Nm torque with the ultra-durable ZF 8HP torque converter.', de: 'Sehr stimmiger V6 mit 500 Nm und robuster ZF-8HP-Wandlerautomatik.', ru: 'Сбалансированный V6: 500 Н·м и неубиваемый гидроавтомат ZF 8HP.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'EA897evo2 45 TDI (231 HP) — Great ZF 8HP, Watch V-Valley Leaks',
                strengths: ['Replaces S tronic with the bombproof ZF 8HP torque converter.', 'Effortless 500 Nm with silky V6 refinement and Euro 6d-TEMP compliance.'],
                watchouts: ['V-valley coolant valve leaks and oil-cooler seals remain common past 110k km.', 'Rear-mounted timing chains are expensive if neglected on LongLife oil.'],
                beforeYouBuy: ['Listen to a dead-cold start for 2–3 seconds of timing-chain rattle.', 'Inspect inside the V6 valley with a torch for dried coolant crust.', 'Verify 10–15k km oil changes and smooth light-throttle ZF 8HP shifts.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10–15k km oil changes & fuel filter', cost: '€260–€380', ifIgnored: 'Chain tensioner wear', damageCost: '€2,500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'ZF 8HP ATF flush (80–100k km) & glow plugs', cost: '€540–€780', ifIgnored: 'Harsh shifting', damageCost: '€2,200+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'V-valley coolant valve & oil-cooler seals', cost: '€950–€1,550', ifIgnored: 'Coolant/oil mixing', damageCost: '€2,800–€4,500' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Injector washers & 5-link bushes', cost: '€850–€1,450', ifIgnored: 'Combustion leaks & clunks', damageCost: '€2,100+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing chain tensioner check & DPF service', cost: '€1,450–€2,650', ifIgnored: 'Chain rattle / limp mode', damageCost: '€4,200–€6,500' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Full rear timing chain kit & turbo rebuild', cost: '€2,800–€4,200', ifIgnored: 'Engine timing failure', damageCost: '€6,000+' }
                ]
              },
              de: {
                headline: 'EA897evo2 45 TDI (231 PS) — Starke ZF 8HP, Innen-V prüfen',
                strengths: ['Robuste ZF-8HP-Wandlerautomatik statt S tronic.', 'Souveräne 500 Nm mit ruhigem V6-Klang und Euro 6d-TEMP.'],
                watchouts: ['Kühlmittelventil im V6-Innen-V wird ab ca. 110 Tkm öfter undicht.', 'Hinten liegende Steuerketten bei LongLife-Öl teuer.'],
                beforeYouBuy: ['Kaltstart 2–3 Sekunden auf Kettenrasseln prüfen.', 'Mit Taschenlampe ins V6-Innen-V auf Kühlmittelreste schauen.', '10–15-Tkm-Ölwechsel und weiche ZF-8HP-Schaltvorgänge prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10–15-Tkm-Ölwechsel & Kraftstofffilter', cost: '260–380 €', ifIgnored: 'Kettenspanner-Verschleiß', damageCost: '2.500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'ZF-8HP-ATF-Wechsel & Glühkerzen', cost: '540–780 €', ifIgnored: 'Hartes Schalten', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Kühlmittelventil & Ölkühlerdichtung im Innen-V', cost: '950–1.550 €', ifIgnored: 'Überhitzung', damageCost: '2.800–4.500 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Injektorringe & 5-Lenker-Buchsen', cost: '850–1.450 €', ifIgnored: 'Ruß / Poltern', damageCost: '2.100 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Steuerketten-Check & DPF-Service', cost: '1.450–2.650 €', ifIgnored: 'Kettenrasseln', damageCost: '4.200–6.500 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz hinten & Turbo', cost: '2.800–4.200 €', ifIgnored: 'Motorschaden', damageCost: '6.000 €+' }
                ]
              },
              ru: {
                headline: 'EA897evo2 45 TDI (231 л.с.) — автомат ZF 8HP и развал V6',
                strengths: ['Надёжный гидроавтомат ZF 8HP вместо робота S tronic.', '500 Н·м тяги с плавным звуком V6 и нормами Euro 6d-TEMP.'],
                watchouts: ['Клапан антифриза в развале V6 часто течёт после 110 тыс. км.', 'Задние цепи ГРМ дороги при замене.'],
                beforeYouBuy: ['Послушайте холодный запуск на звон цепей.', 'Осмотрите развал V6 на подтёки антифриза.', 'Проверьте масло раз в 10–15 тыс. км и плавность ZF 8HP.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла (10–15 тыс. км)', cost: '€260–380', ifIgnored: 'Износ натяжителей', damageCost: '€2 500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло ZF 8HP и свечи накала', cost: '€540–780', ifIgnored: 'Толчки АКПП', damageCost: '€2 200+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Клапан и прокладки в развале V6', cost: '€950–1 550', ifIgnored: 'Перегрев', damageCost: '€2 800–4 500' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Шайбы форсунок и верхние рычаги', cost: '€850–1 450', ifIgnored: 'Прогар и стуки', damageCost: '€2 100+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Ревизия цепей и DPF', cost: '€1 450–2 650', ifIgnored: 'Звон цепей', damageCost: '€4 200–6 500' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Замена задних цепей и турбина', cost: '€2 800–4 200', ifIgnored: 'Капремонт мотора', damageCost: '€6 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['Benchmark ZF 8HP', 'Torsen quattro'], de: ['Referenz ZF 8HP', 'Torsen-Allrad'], ru: ['Эталон ZF 8HP', 'Torsen quattro'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Mature MLB Evo', 'Check AdBlue'], de: ['Reife Elektronik', 'AdBlue prüfen'], ru: ['Зрелая сеть', 'Проверить AdBlue'] } },
          rideNoiseComfort: { score: 9.0, badges: { en: ['Silky V6 · ~65 dB', 'Serene Cruiser'], de: ['Seidiger V6 · 65 dB', 'Reiselimousine'], ru: ['Бархатный V6 · 65 дБ', 'Тишина бизнес-класса'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', 'Physical MMI Dial'], de: ['Top-Verarbeitung', 'MMI-Drehrad'], ru: ['Эталон сборки', 'Шайба MMI'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP', 'Torsen Stability'], de: ['5★ Euro NCAP', 'Torsen-Stabilität'], ru: ['5★ Euro NCAP', 'Стабильность AWD'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 9.0, badges: { en: ['2,000 kg Braked', '90 kg Roof'], de: ['2.000 kg Zuglast', '90 kg Dachlast'], ru: ['2 000 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 9.3, badges: { en: ['6.0s 0–100 km/h', '250 km/h Vmax'], de: ['6,0s 0–100 km/h', '250 km/h Spitze'], ru: ['6,0с до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['500 Nm @ 1,750', 'Commanding V6'], de: ['500 Nm ab 1.750', 'Souveräner V6'], ru: ['500 Н·м с 1 750', 'Мощный V6'] } },
          handlingAgility: { score: 7.9, badges: { en: ['Torsen Grip', 'Heavier Nose'], de: ['Torsen-Traktion', 'Kopflastiger'], ru: ['Зацеп Torsen', 'Тяжелее нос'] } },
          brakingPerformance: { score: 9.2, badges: { en: ['~33.8m Stop', 'Upgraded Discs'], de: ['~33,8m Bremsweg', 'Größere Scheiben'], ru: ['~33,8м тормоз', 'Усиленные диски'] } },
          efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.9 L/100km', '900 km Range'], de: ['6,0–6,9 L/100km', '900 km Reichweite'], ru: ['6,0–6,9 л/100 км', '900 км запас'] } },
          taxInsuranceNorm: { score: 5.5, badges: { en: ['Euro 6d-TEMP', '3.0L Tax Class'], de: ['Euro 6d-TEMP', '3.0L Steuer'], ru: ['Euro 6d-TEMP', 'Налог 3.0L'] } },
          maintenanceRepairCosts: {
            score: 6.6,
            badges: { en: ['V6 Service Tier', 'ZF 8HP ATF'], de: ['V6-Kostenklasse', 'ZF-8HP-Service'], ru: ['Цены V6', 'ТО ZF 8HP'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' }, action: { en: 'Fuel filter, glow plugs & AWD oil check', de: 'Kraftstofffilter, Glühkerzen & Allrad-Öl', ru: 'Топливный фильтр, свечи и масло AWD' }, cost: '€320–€490' },
                { when: { en: '120,000 km', de: '120.000 km', ru: '120 000 км' }, action: { en: 'Coolant flush & accessory belt kit', de: 'Kühlmittel & Keilrippenriemen-Satz', ru: 'Антифриз и приводной ремень' }, cost: '€380–€580' }
              ],
              critical: [
                { when: { en: '110,000–160,000 km', de: '110.000–160.000 km', ru: '110–160 тыс. км' }, action: { en: 'V-valley coolant valve & oil-cooler seals', de: 'Kühlmittelventil & Ölkühlerdichtung im Innen-V', ru: 'Клапан и прокладки в развале V6' }, cost: '€950–€1,550', risk: { en: 'Coolant leak & oil mixing', de: 'Kühlmittel- & Ölverlust', ru: 'Утечка антифриза и масла' }, damage: '€2,800–€4,500' },
                { when: { en: '180,000–240,000 km', de: '180.000–240.000 km', ru: '180–240 тыс. км' }, action: { en: 'Rear-mounted timing chain kit', de: 'Steuerkettensatz hinten (Getriebe raus)', ru: 'Комплект задних цепей ГРМ' }, cost: '€2,800–€4,200', risk: { en: 'Chain skip & engine damage', de: 'Kettenriss / Motorschaden', ru: 'Капитальный ремонт мотора' }, damage: '€6,000+' }
              ]
            }
          },
          depreciationResale: { score: 8.9, badges: { en: ['Sought-After V6', 'Strong Retention'], de: ['Gesuchter V6', 'Hoher Werterhalt'], ru: ['Редкий V6', 'Отличный остаток'] } }
        }
      },
      {
        id: '3.0-tdi-272',
        defaultGearboxId: '8-tiptronic',
        gearboxes: [{ id: '8-tiptronic', isDefault: true }],
        buyerFitGroup: 'tdi-v6',
        dossierGroup: 'b9-chassis',
        fuelType: 'diesel',
        hp: 272,
        drivetrain: 'AWD',
        engineBadge: '3.0 TDI V6 quattro • 272 HP',
        engineSubLabel: {
          en: '3.0L V6 Turbo-Diesel (11/2015–06/2018) • ZF 8HP',
          de: '3.0L V6 Turbodiesel (11/2015–06/2018) • ZF 8HP',
          ru: '3.0L V6 Турбодизель (11/2015–06/2018) • ZF 8HP'
        },
        originalMsrp: { en: '€54,400 New', de: '54.400 € Neu', ru: '€54 400 новый' },
        estUsedPrice: '€25,900',
        perkLabel: { en: '600 Nm Autobahn Rocket • 5.4s', de: '600 Nm Autobahn-Express • 5,4s', ru: '600 Н·м экспресс • 5,4с' },
        remarkablePositives: {
          en: ['Tremendous 600 Nm torque & 5.4s 0–100 km/h', 'Benchmark ZF 8HP + permanent Torsen quattro', 'Effortless 2,100 kg braked towing capacity', 'Silky V6 smoothness in 65 dB executive cabin', 'Remarkably frugal 6.2–7.1 L/100km for its pace'],
          de: ['Gewaltige 600 Nm und 5,4 s auf 100 km/h', 'Referenz ZF 8HP + permanenter Torsen-quattro', 'Souveräne 2.100 kg Anhängelast', 'Seidiger V6 im leisen 65-dB-Innenraum', 'Sparsame 6,2–7,1 L/100km trotz Sportwagen-Durchzug'],
          ru: ['Огромные 600 Н·м и 5,4 с до 100 км/ч', 'Эталон ZF 8HP + постоянный Torsen quattro', 'Прицеп до 2 100 кг без напряга', 'Бархатный V6 в тихом салоне (~65 дБ)', 'Умеренные 6,2–7,1 л/100 км для такой динамики']
        },
        notableNegatives: {
          en: ['High running costs (3.0L tax, insurance, brakes)', 'V-valley coolant valve leaks are common', 'Rear-mounted timing chains are costly if worn', 'Nose-heavy balance in tight mountain hairpins', 'Euro 6b emissions without twin-dosing AdBlue'],
          de: ['Hoher Unterhalt (3.0L Steuer, Versicherung, Bremsen)', 'Kühlmittelventil im V6-Innen-V wird oft undicht', 'Hinten liegende Steuerketten bei Tausch teuer', 'Kopflastig in engen Kehren', 'Ältere Euro-6b-Norm ohne Twin-Dosing-AdBlue'],
          ru: ['Высокие расходы (налог 3.0 л, страховка, тормоза)', 'Частые течи в развале V6', 'Дорогая замена задних цепей ГРМ', 'Тяжёлый передок в узких поворотах', 'Старый Euro 6b без двойного AdBlue']
        },
        specOverrides: {
          engineName: { en: '3.0L V6 Turbo-Diesel (EA897evo)', de: '3.0L V6 Turbodiesel (EA897evo)', ru: '3.0L V6 Турбодизель (EA897evo)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          driveline: '@awdFull',
          tractionDiff: { en: 'AWD · Permanent Torsen quattro', de: 'Allrad · Permanenter Torsen-quattro', ru: 'Полный · Постоянный Torsen' },
          braking1000: '~33.8 m',
          towingBraked: '2,100 kg',
          sprint0100: '5.4 s',
          topSpeed: '250 km/h',
          peakTorque: '600 Nm @ 1,500 rpm',
          passingPunch: { en: 'Immense · 600 Nm Freight-Train Pull', de: 'Brachial · 600 Nm Dampfhammer', ru: 'Колоссальная тяга 600 Н·м' },
          realWorldFuel: '6.2–7.1 L/100km',
          tankRange: '58 L (~870 km)',
          euroNorm: 'Euro 6b',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['CRTC V6 Chain', '600 Nm Beast'], de: ['CRTC V6 Kette', '600 Nm Kraftpaket'], ru: ['Цепь CRTC V6', '600 Н·м тяги'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '3.0 TDI V6 quattro (272) evo', de: '3.0 TDI V6 quattro (272) evo', ru: '3.0 TDI V6 quattro (272) evo' } },
                  { k: 'engineCode', v: 'CRTC · 2,967 cc' },
                  { k: 'output', v: { en: '200 kW (272 HP)', de: '200 kW (272 PS)', ru: '200 кВт (272 л.с.)' } }
                ],
                note: { en: 'Pre-facelift flagship diesel combining 600 Nm, ZF 8HP, and permanent Torsen quattro.', de: 'Vorfacelift-Topdiesel mit gewaltigen 600 Nm, ZF 8HP und Torsen-quattro.', ru: 'Флагманский дорестайлинговый дизель: 600 Н·м, ZF 8HP и Torsen quattro.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Autobahn Express CRTC V6 (272 HP) — Respect Cooling & Oil Changes',
                strengths: ['600 Nm freight-train pull with near-S4 sprint pace and 6–7 L/100km cruising.', 'ZF 8HP + Torsen quattro is one of Audi’s toughest high-torque drivelines.'],
                watchouts: ['V-valley coolant valve leaks and oil-cooler seals are very common past 100k km.', 'Strict 10–12k km oil changes are critical for rear timing-chain longevity.'],
                beforeYouBuy: ['Listen to a dead-cold start for 2–3 seconds of timing-chain rattle.', 'Inspect the V6 valley for dried pink coolant crust.', 'Verify ZF 8HP oil service history and front brake disc wear.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Strict 10–12k km oil changes & fuel filter', cost: '€270–€390', ifIgnored: 'Chain tensioner wear', damageCost: '€2,600+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'ZF 8HP ATF flush & heavy-duty brake check', cost: '€580–€860', ifIgnored: 'Harsh shifts & faded brakes', damageCost: '€2,400+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: 'V-valley coolant valve & oil-cooler seals', cost: '€980–€1,580', ifIgnored: 'Coolant/oil mixing', damageCost: '€2,800–€4,500' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Injector washers & 5-link bushes', cost: '€880–€1,480', ifIgnored: 'Combustion leaks & clunks', damageCost: '€2,100+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing chain tensioner check & DPF service', cost: '€1,500–€2,700', ifIgnored: 'Chain rattle / limp mode', damageCost: '€4,200–€6,500' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Full rear timing chain kit & turbo rebuild', cost: '€2,800–€4,400', ifIgnored: 'Engine failure', damageCost: '€6,000+' }
                ]
              },
              de: {
                headline: 'Autobahn-Express CRTC V6 (272 PS) — Kühlung & Öl pflegen',
                strengths: ['600 Nm mit fast S4-Tempo bei nur 6–7 L/100km Reiseverbrauch.', 'ZF 8HP + Torsen-quattro zählt zu den stärksten Audi-Antrieben.'],
                watchouts: ['Kühlmittelventil im Innen-V leckt ab ca. 100 Tkm sehr häufig.', 'Kurze 10–12-Tkm-Ölwechsel sind Pflicht für die hinteren Steuerketten.'],
                beforeYouBuy: ['Kaltstart 2–3 Sekunden auf Kettenrasseln abhören.', 'V6-Innen-V mit Taschenlampe auf rosa Kühlmittelreste prüfen.', 'ZF-8HP-Ölservice und vordere Bremsscheiben kontrollieren.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Strikte 10–12-Tkm-Ölwechsel', cost: '270–390 €', ifIgnored: 'Kettenspanner-Verschleiß', damageCost: '2.600 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'ZF-8HP-ATF-Wechsel & Bremsen-Check', cost: '580–860 €', ifIgnored: 'Hartes Schalten', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: 'Kühlmittelventil & Ölkühlerdichtung im Innen-V', cost: '980–1.580 €', ifIgnored: 'Überhitzung', damageCost: '2.800–4.500 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Injektorringe & 5-Lenker-Buchsen', cost: '880–1.480 €', ifIgnored: 'Ruß / Poltern', damageCost: '2.100 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Steuerketten-Check & DPF-Service', cost: '1.500–2.700 €', ifIgnored: 'Kettenrasseln', damageCost: '4.200–6.500 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz hinten & Turbo', cost: '2.800–4.400 €', ifIgnored: 'Motorschaden', damageCost: '6.000 €+' }
                ]
              },
              ru: {
                headline: 'Экспресс CRTC V6 (272 л.с.) — берегите цепи и охлаждение',
                strengths: ['600 Н·м дают динамику почти как у S4 при расходе 6–7 л.', 'Связка ZF 8HP + Torsen quattro одна из самых крепких у Audi.'],
                watchouts: ['Течи клапана антифриза в развале V6 после 100 тыс. км.', 'Короткие интервалы масла (10–12 тыс. км) критичны для цепей.'],
                beforeYouBuy: ['Послушайте холодный запуск на звон цепей.', 'Осмотрите развал V6 на розовые подтёки антифриза.', 'Проверьте историю замены масла ZF 8HP и износ тормозов.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла каждые 10–12 тыс. км', cost: '€270–390', ifIgnored: 'Износ натяжителей', damageCost: '€2 600+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло ZF 8HP и тормоза', cost: '€580–860', ifIgnored: 'Толчки АКПП', damageCost: '€2 400+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: 'Клапан и прокладки в развале V6', cost: '€980–1 580', ifIgnored: 'Перегрев', damageCost: '€2 800–4 500' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Шайбы форсунок и верхние рычаги', cost: '€880–1 480', ifIgnored: 'Прогар и стуки', damageCost: '€2 100+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Ревизия цепей и DPF', cost: '€1 500–2 700', ifIgnored: 'Звон цепей', damageCost: '€4 200–6 500' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Замена задних цепей и турбина', cost: '€2 800–4 400', ifIgnored: 'Капремонт мотора', damageCost: '€6 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['Benchmark ZF 8HP', 'Torsen quattro'], de: ['Referenz ZF 8HP', 'Torsen-Allrad'], ru: ['Эталон ZF 8HP', 'Torsen quattro'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 7.3, badges: { en: ['Mature MLB Evo', 'Check AdBlue'], de: ['Reife Elektronik', 'AdBlue prüfen'], ru: ['Зрелая сеть', 'Проверить AdBlue'] } },
          rideNoiseComfort: { score: 9.0, badges: { en: ['Silky V6 · ~65 dB', 'Autobahn King'], de: ['Seidiger V6 · 65 dB', 'Autobahn-König'], ru: ['Бархатный V6 · 65 дБ', 'Король трассы'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', 'Physical MMI Dial'], de: ['Top-Verarbeitung', 'MMI-Drehrad'], ru: ['Эталон сборки', 'Шайба MMI'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP', 'Torsen Stability'], de: ['5★ Euro NCAP', 'Torsen-Stabilität'], ru: ['5★ Euro NCAP', 'Стабильность AWD'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 9.0, badges: { en: ['2,100 kg Braked', '90 kg Roof'], de: ['2.100 kg Zuglast', '90 kg Dachlast'], ru: ['2 100 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 9.6, badges: { en: ['5.4s 0–100 km/h', '250 km/h Vmax'], de: ['5,4s 0–100 km/h', '250 km/h Spitze'], ru: ['5,4с до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['600 Nm @ 1,500', 'Freight-Train Pull'], de: ['600 Nm ab 1.500', 'Brachialer Zug'], ru: ['600 Н·м с 1 500', 'Мощнейшая тяга'] } },
          handlingAgility: { score: 8.0, badges: { en: ['Torsen Grip', 'Heavy Front End'], de: ['Torsen-Traktion', 'Kopflastig'], ru: ['Зацеп Torsen', 'Тяжёлый передок'] } },
          brakingPerformance: { score: 9.2, badges: { en: ['~33.8m Stop', 'Large Discs'], de: ['~33,8m Bremsweg', 'Große Scheiben'], ru: ['~33,8м тормоз', 'Большие диски'] } },
          efficiencyFuel: { score: 7.0, badges: { en: ['6.2–7.1 L/100km', '870 km Range'], de: ['6,2–7,1 L/100km', '870 km Reichweite'], ru: ['6,2–7,1 л/100 км', '870 км запас'] } },
          taxInsuranceNorm: { score: 5.3, badges: { en: ['Euro 6b · 272 HP', 'High Tax/Ins.'], de: ['Euro 6b · 272 PS', 'Hohe Steuer'], ru: ['Euro 6b · 272 л.с.', 'Высокий налог'] } },
          maintenanceRepairCosts: {
            score: 6.6,
            badges: { en: ['V6 Service Tier', 'ZF 8HP ATF'], de: ['V6-Kostenklasse', 'ZF-8HP-Service'], ru: ['Цены V6', 'ТО ZF 8HP'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' }, action: { en: 'Fuel filter, glow plugs & AWD oil check', de: 'Kraftstofffilter, Glühkerzen & Allrad-Öl', ru: 'Топливный фильтр, свечи и масло AWD' }, cost: '€320–€490' },
                { when: { en: '120,000 km', de: '120.000 km', ru: '120 000 км' }, action: { en: 'Coolant flush & accessory belt kit', de: 'Kühlmittel & Keilrippenriemen-Satz', ru: 'Антифриз и приводной ремень' }, cost: '€380–€580' }
              ],
              critical: [
                { when: { en: '100,000–155,000 km', de: '100.000–155.000 km', ru: '100–155 тыс. км' }, action: { en: 'V-valley coolant valve & oil-cooler seals', de: 'Kühlmittelventil & Ölkühlerdichtung im Innen-V', ru: 'Клапан и прокладки в развале V6' }, cost: '€980–€1,580', risk: { en: 'Coolant leak & oil mixing', de: 'Kühlmittel- & Ölverlust', ru: 'Утечка антифриза и масла' }, damage: '€2,800–€4,500' },
                { when: { en: '180,000–240,000 km', de: '180.000–240.000 km', ru: '180–240 тыс. км' }, action: { en: 'Rear-mounted timing chain kit', de: 'Steuerkettensatz hinten (Getriebe raus)', ru: 'Комплект задних цепей ГРМ' }, cost: '€2,800–€4,400', risk: { en: 'Chain skip & engine damage', de: 'Kettenriss / Motorschaden', ru: 'Капитальный ремонт мотора' }, damage: '€6,000+' }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: { en: ['Cult V6 Diesel', 'Strong Retention'], de: ['Kult-V6-Diesel', 'Hoher Werterhalt'], ru: ['Культовый V6', 'Отличный остаток'] } }
        }
      },
      {
        id: '3.0-tdi-286',
        defaultGearboxId: '8-tiptronic',
        gearboxes: [{ id: '8-tiptronic', isDefault: true }],
        buyerFitGroup: 'tdi-v6',
        dossierGroup: 'b9-chassis',
        fuelType: 'diesel',
        hp: 286,
        drivetrain: 'AWD',
        engineBadge: '50 TDI V6 quattro • 286 HP',
        engineSubLabel: {
          en: '3.0L V6 Turbo-Diesel MHEV (07/2018–06/2020) • ZF 8HP',
          de: '3.0L V6 Turbodiesel MHEV (07/2018–06/2020) • ZF 8HP',
          ru: '3.0L V6 Турбодизель MHEV (07/2018–06/2020) • ZF 8HP'
        },
        originalMsrp: { en: '€58,900 New', de: '58.900 € Neu', ru: '€58 900 новый' },
        estUsedPrice: '€29,900',
        perkLabel: { en: '620 Nm Flagship V6 • 5.2s', de: '620 Nm Top-V6 • 5,2s Sprint', ru: '620 Н·м флагман V6 • 5,2с' },
        remarkablePositives: {
          en: ['Colossal 620 Nm torque & 5.2s 0–100 km/h', 'Benchmark ZF 8HP + permanent Torsen quattro', '48V mild-hybrid coasting & Euro 6d-TEMP', 'Effortless 2,100 kg braked towing capacity', 'Last non-S4 V6 diesel ever offered in the A4'],
          de: ['Gewaltige 620 Nm und 5,2 s auf 100 km/h', 'Referenz ZF 8HP + permanenter Torsen-quattro', '48V-Mild-Hybrid-Segeln & Euro 6d-TEMP', 'Souveräne 2.100 kg Anhängelast', 'Letzter Nicht-S4-V6-Diesel im Audi A4'],
          ru: ['Колоссальные 620 Н·м и 5,2 с до 100 км/ч', 'Эталон ZF 8HP + постоянный Torsen quattro', 'Мягкий гибрид 48В и Euro 6d-TEMP', 'Прицеп до 2 100 кг без усилий', 'Последний V6-дизель без шильдика S4']
        },
        notableNegatives: {
          en: ['48V belt starter-generator is a known failure item', 'Highest tax, insurance & servicing in B9 lineup', 'V-valley coolant valve leaks are common', 'Rear-mounted timing chains are costly if worn', 'Nose-heavy feel versus lighter 4-cyl models'],
          de: ['48V-Riemenstartergenerator teils fehleranfällig', 'Höchste Steuer, Versicherung & Wartung im B9', 'Kühlmittelventil im V6-Innen-V wird oft undicht', 'Hinten liegende Steuerketten bei Tausch teuer', 'Kopflastig gegenüber leichteren Vierzylindern'],
          ru: ['Стартер-генератор 48В склонен к отказам', 'Самые высокие налоги и ТО в линейке B9', 'Частые течи в развале блока V6', 'Дорогая замена задних цепей ГРМ', 'Тяжелее нос по сравнению с 2.0 TDI']
        },
        specOverrides: {
          engineName: { en: '3.0L V6 Turbo-Diesel 48V MHEV (evo2)', de: '3.0L V6 Turbodiesel 48V MHEV (evo2)', ru: '3.0L V6 Турбодизель 48V MHEV (evo2)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          driveline: '@awdFull',
          tractionDiff: { en: 'AWD · Permanent Torsen quattro', de: 'Allrad · Permanenter Torsen-quattro', ru: 'Полный · Постоянный Torsen' },
          braking1000: '~33.8 m',
          towingBraked: '2,100 kg',
          sprint0100: '5.2 s',
          topSpeed: '250 km/h',
          peakTorque: '620 Nm @ 1,750 rpm',
          passingPunch: { en: 'Immense · 620 Nm Flagship Thrust', de: 'Brachial · 620 Nm Top-Schub', ru: 'Ураганная тяга 620 Н·м' },
          realWorldFuel: '6.3–7.2 L/100km',
          tankRange: '58 L (~860 km)',
          euroNorm: 'Euro 6d-TEMP',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.2,
            badges: { en: ['DCPC V6 + 48V', 'Check BSG / Valley'], de: ['DCPC V6 + 48V', 'BSG & Innen-V'], ru: ['DCPC V6 + 48В', 'Проверить BSG'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '50 TDI V6 quattro (286) 48V MHEV', de: '50 TDI V6 quattro (286) 48V MHEV', ru: '50 TDI V6 quattro (286) 48V MHEV' } },
                  { k: 'engineCode', v: 'DCPC · 2,967 cc' },
                  { k: 'output', v: { en: '210 kW (286 HP)', de: '210 kW (286 PS)', ru: '210 кВт (286 л.с.)' } }
                ],
                note: { en: 'The pinnacle non-S4 A4 diesel — 620 Nm, 48V MHEV, ZF 8HP, and permanent Torsen quattro.', de: 'Der stärkste Nicht-S4-Diesel im A4: 620 Nm, 48V-MHEV, ZF 8HP und Torsen.', ru: 'Вершина дизельной гаммы без S4: 620 Н·м, 48V MHEV, ZF 8HP и Torsen.' }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Flagship 50 TDI V6 (286 HP) — Watch 48V Starter-Generator & V-Valley',
                strengths: ['620 Nm and 5.2s acceleration rival true sports sedans while towing 2.1 tonnes.', 'ZF 8HP torque converter and Torsen quattro remain rock-solid.'],
                watchouts: ['48V belt starter-generator (BSG) failures cause costly electrical warnings.', 'V-valley coolant valve leaks and rear timing-chain costs apply at high mileage.'],
                beforeYouBuy: ['Confirm the 48V belt starter-generator has been updated/replaced under recall or service.', 'Listen cold for 2–3 seconds of timing-chain rattle and inspect the V-valley.', 'Check ZF 8HP fluid service history and uniform AWD tyre wear.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10–12k km oil changes & 48V software check', cost: '€280–€420', ifIgnored: 'Chain tensioner wear', damageCost: '€2,600+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'ZF 8HP ATF flush & heavy-duty brake check', cost: '€580–€860', ifIgnored: 'Harsh shifts & faded brakes', damageCost: '€2,400+' },
                  { tier: 'orange', km: '90,000–135,000 km / 6–9 yrs', action: '48V BSG check & V-valley coolant valve seals', cost: '€1,400–€2,600', ifIgnored: 'Sudden 48V electrical lockout', damageCost: '€3,500–€5,200' },
                  { tier: 'orange', km: '135,000–180,000 km / 9–12 yrs', action: 'Injector washers & 5-link bushes', cost: '€920–€1,520', ifIgnored: 'Combustion leaks & clunks', damageCost: '€2,200+' },
                  { tier: 'orange', km: '180,000–215,000 km / 11–14 yrs', action: 'Timing chain tensioner check & DPF service', cost: '€1,550–€2,750', ifIgnored: 'Chain rattle / limp mode', damageCost: '€4,200–€6,500' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Full rear timing chain kit & turbo rebuild', cost: '€2,800–€4,400', ifIgnored: 'Engine failure', damageCost: '€6,000+' }
                ]
              },
              de: {
                headline: 'Top-Modell 50 TDI V6 (286 PS) — 48V-BSG & Innen-V prüfen',
                strengths: ['620 Nm und 5,2 s auf Sportwagen-Niveau bei 2,1 t Anhängelast.', 'ZF 8HP und Torsen-quattro sind extrem belastbar.'],
                watchouts: ['48V-Riemenstartergenerator (BSG) ist eine bekannte, teure Schwachstelle.', 'Kühlmittelventil im Innen-V und hintere Steuerketten im Blick behalten.'],
                beforeYouBuy: ['Prüfen, ob der 48V-Riemenstartergenerator bereits aktualisiert/getauscht wurde.', 'Kaltstart auf Kettenrasseln abhören und V6-Innen-V ausleuchten.', 'ZF-8HP-Ölservice und gleichmäßigen Reifenverschleiß prüfen.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10–12-Tkm-Ölwechsel & 48V-Software prüfen', cost: '280–420 €', ifIgnored: 'Kettenspanner-Verschleiß', damageCost: '2.600 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'ZF-8HP-ATF-Wechsel & Bremsen-Check', cost: '580–860 €', ifIgnored: 'Hartes Schalten', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '90.000–135.000 km / 6–9 J.', action: '48V-BSG prüfen & Innen-V-Dichtungen', cost: '1.400–2.600 €', ifIgnored: '48V-Bordnetzausfall', damageCost: '3.500–5.200 €' },
                  { tier: 'orange', km: '135.000–180.000 km / 9–12 J.', action: 'Injektorringe & 5-Lenker-Buchsen', cost: '920–1.520 €', ifIgnored: 'Ruß / Poltern', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '180.000–215.000 km / 11–14 J.', action: 'Steuerketten-Check & DPF-Service', cost: '1.550–2.750 €', ifIgnored: 'Kettenrasseln', damageCost: '4.200–6.500 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkettensatz hinten & Turbo', cost: '2.800–4.400 €', ifIgnored: 'Motorschaden', damageCost: '6.000 €+' }
                ]
              },
              ru: {
                headline: 'Флагман 50 TDI V6 (286 л.с.) — проверьте 48V BSG и развал',
                strengths: ['620 Н·м и 5,2 с до 100 км/ч с буксировкой до 2,1 тонны.', 'Связка ZF 8HP и Torsen quattro держит огромный момент.'],
                watchouts: ['Стартер-генератор 48V BSG — дорогая типовая поломка.', 'Клапан антифриза в развале V6 и задние цепи ГРМ требуют внимания.'],
                beforeYouBuy: ['Узнайте, менялся ли 48V стартер-генератор по отзывной или сервису.', 'Послушайте холодный запуск на звон цепей и осмотрите развал V6.', 'Проверьте историю замены масла ZF 8HP и шины AWD.'],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла (10–12 тыс. км) и проверка 48В', cost: '€280–420', ifIgnored: 'Износ натяжителей', damageCost: '€2 600+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Масло ZF 8HP и тормоза', cost: '€580–860', ifIgnored: 'Толчки АКПП', damageCost: '€2 400+' },
                  { tier: 'orange', km: '90–135 тыс. км / 6–9 лет', action: '48V BSG и прокладки в развале V6', cost: '€1 400–2 600', ifIgnored: 'Отказ бортсети 48В', damageCost: '€3 500–5 200' },
                  { tier: 'orange', km: '135–180 тыс. км / 9–12 лет', action: 'Шайбы форсунок и верхние рычаги', cost: '€920–1 520', ifIgnored: 'Прогар и стуки', damageCost: '€2 200+' },
                  { tier: 'orange', km: '180–215 тыс. км / 11–14 лет', action: 'Ревизия цепей и DPF', cost: '€1 550–2 750', ifIgnored: 'Звон цепей', damageCost: '€4 200–6 500' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Замена задних цепей и турбина', cost: '€2 800–4 400', ifIgnored: 'Капремонт мотора', damageCost: '€6 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.8, badges: { en: ['Benchmark ZF 8HP', 'Torsen quattro'], de: ['Referenz ZF 8HP', 'Torsen-Allrad'], ru: ['Эталон ZF 8HP', 'Torsen quattro'] } },
          buildQualityRust: { score: 8.5, badges: { en: ['Galvanized + Alu', '5-Link Chassis'], de: ['Verzinkt + Alu', '5-Lenker-Achse'], ru: ['Оцинковка + алюм.', '5-рычажная ось'] } },
          electronicsReliability: { score: 6.9, badges: { en: ['48V MHEV Risk', 'Check BSG History'], de: ['48V-BSG prüfen', 'Komplexe Elektrik'], ru: ['Риск 48V BSG', 'Сложная электрика'] } },
          rideNoiseComfort: { score: 9.0, badges: { en: ['Silky V6 · ~65 dB', 'Autobahn Flagship'], de: ['Seidiger V6 · 65 dB', 'Top-Reisewagen'], ru: ['Бархатный V6 · 65 дБ', 'Флагман трассы'] } },
          interiorQualityFeatures: { score: 8.8, badges: { en: ['Class-Leading Fit', 'Physical MMI Dial'], de: ['Top-Verarbeitung', 'MMI-Drehrad'], ru: ['Эталон сборки', 'Шайба MMI'] } },
          visibilityManeuverability: { score: 7.1, badges: { en: ['11.6m Turning', 'Thick D-Pillars'], de: ['11,6m Wendekreis', 'Breite D-Säule'], ru: ['Разворот 11,6м', 'Широкие стойки D'] } },
          safetyProtection: { score: 8.6, badges: { en: ['5★ Euro NCAP', 'Torsen Stability'], de: ['5★ Euro NCAP', 'Torsen-Stabilität'], ru: ['5★ Euro NCAP', 'Стабильность AWD'] } },
          passengerSpaceErgonomics: { score: 7.7, badges: { en: ['2,820mm Wheelbase', 'Tall Tunnel'], de: ['2.820mm Radstand', 'Hoher Tunnel'], ru: ['База 2 820 мм', 'Высокий тоннель'] } },
          interiorBootSpace: { score: 7.9, badges: { en: ['495L Avant Boot', '40/20/40 Split'], de: ['495L Kofferraum', '40/20/40 Teilung'], ru: ['495 л Avant', 'Спинка 40/20/40'] } },
          payloadTowing: { score: 9.0, badges: { en: ['2,100 kg Braked', '90 kg Roof'], de: ['2.100 kg Zuglast', '90 kg Dachlast'], ru: ['2 100 кг прицеп', '90 кг на крышу'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['5.2s 0–100 km/h', '250 km/h Vmax'], de: ['5,2s 0–100 km/h', '250 km/h Spitze'], ru: ['5,2с до 100', '250 км/ч'] } },
          midRangeTorquePassing: { score: 9.9, badges: { en: ['620 Nm @ 1,750', 'Flagship Thrust'], de: ['620 Nm ab 1.750', 'Top-Schub'], ru: ['620 Н·м с 1 750', 'Флагманская тяга'] } },
          handlingAgility: { score: 8.0, badges: { en: ['Torsen Grip', 'Heavy Front End'], de: ['Torsen-Traktion', 'Kopflastig'], ru: ['Зацеп Torsen', 'Тяжёлый передок'] } },
          brakingPerformance: { score: 9.2, badges: { en: ['~33.8m Stop', 'Large Discs'], de: ['~33,8m Bremsweg', 'Große Scheiben'], ru: ['~33,8м тормоз', 'Большие диски'] } },
          efficiencyFuel: { score: 6.8, badges: { en: ['6.3–7.2 L/100km', '860 km Range'], de: ['6,3–7,2 L/100km', '860 km Reichweite'], ru: ['6,3–7,2 л/100 км', '860 км запас'] } },
          taxInsuranceNorm: { score: 5.2, badges: { en: ['Euro 6d-TEMP', '286 HP Class'], de: ['Euro 6d-TEMP', '286 PS Klasse'], ru: ['Euro 6d-TEMP', 'Класс 286 л.с.'] } },
          maintenanceRepairCosts: {
            score: 6.5,
            badges: { en: ['V6 + 48V Tier', 'ZF 8HP ATF'], de: ['V6 + 48V Kosten', 'ZF-8HP-Service'], ru: ['Цены V6 + 48В', 'ТО ZF 8HP'] },
            repairGuide: {
              routine: [
                { when: { en: '60,000 km', de: '60.000 km', ru: '60 000 км' }, action: { en: 'Fuel filter, glow plugs & AWD oil check', de: 'Kraftstofffilter, Glühkerzen & Allrad-Öl', ru: 'Топливный фильтр, свечи и масло AWD' }, cost: '€320–€490' },
                { when: { en: '120,000 km', de: '120.000 km', ru: '120 000 км' }, action: { en: 'Coolant flush & accessory belt kit', de: 'Kühlmittel & Keilrippenriemen-Satz', ru: 'Антифриз и приводной ремень' }, cost: '€380–€580' }
              ],
              critical: [
                { when: { en: '90,000–145,000 km', de: '90.000–145.000 km', ru: '90–145 тыс. км' }, action: { en: '48V belt starter-generator (BSG)', de: '48V-Riemenstartergenerator (BSG)', ru: 'Стартер-генератор 48V BSG' }, cost: '€1,400–€2,600', risk: { en: 'Sudden electrical shutdown', de: 'Plötzlicher Bordnetzausfall', ru: 'Отказ бортсети 48В' }, damage: '€3,500–€5,200' },
                { when: { en: '100,000–155,000 km', de: '100.000–155.000 km', ru: '100–155 тыс. км' }, action: { en: 'V-valley coolant valve & oil-cooler seals', de: 'Kühlmittelventil & Ölkühlerdichtung im Innen-V', ru: 'Клапан и прокладки в развале V6' }, cost: '€980–€1,580', risk: { en: 'Coolant leak & oil mixing', de: 'Kühlmittel- & Ölverlust', ru: 'Утечка антифриза и масла' }, damage: '€2,800–€4,500' }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: { en: ['Last A4 V6 Diesel', 'Collector Appeal'], de: ['Letzter A4 V6', 'Hoher Werterhalt'], ru: ['Последний V6', 'Высокий остаток'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Daytonagrau Perleffekt', code: 'LZ7S', hex: '#5f6368', glow: 'rgba(95, 99, 104, 0.22)', isDefault: true },
    { name: 'Ibisweiß', code: 'LY9C', hex: '#f4f6f9', glow: 'rgba(244, 246, 249, 0.16)' },
    { name: 'Gletscherweiß Metallic', code: 'LS9R', hex: '#e7ebf0', glow: 'rgba(231, 235, 240, 0.18)' },
    { name: 'Florettsilber Metallic', code: 'LZ7G', hex: '#c0c6cd', glow: 'rgba(192, 198, 205, 0.18)' },
    { name: 'Mythosschwarz Metallic', code: 'LY9T', hex: '#14171c', glow: 'rgba(55, 65, 81, 0.2)' },
    { name: 'Navarrablau Metallic', code: 'LX5H', hex: '#1b3a63', glow: 'rgba(27, 58, 99, 0.24)' },
    { name: 'Tangorot Metallic', code: 'LY3U', hex: '#9e1b24', glow: 'rgba(158, 27, 36, 0.24)' },
    { name: 'Manhattangrau Metallic', code: 'LX7L', hex: '#43484f', glow: 'rgba(67, 72, 79, 0.2)' },
    { name: 'Distriktgrün Metallic', code: 'LX6M', hex: '#394c42', glow: 'rgba(57, 76, 66, 0.22)' }
  ],
  engineDates: {
    '1.4-tfsi-150': '11/2015–06/2018',
    '2.0-tfsi-150': '07/2018–06/2024',
    '2.0-tfsi-190': '11/2015–06/2020',
    '2.0-tfsi-204': '07/2020–06/2024',
    '2.0-tfsi-252': '11/2015–06/2018',
    '2.0-tfsi-245': '07/2018–06/2020',
    '2.0-tfsi-265': '07/2020–06/2024',
    '2.0-gtron-170': '08/2017–07/2022',
    '2.0-tdi-122': '05/2016–06/2019',
    '2.0-tdi-136': '07/2019–06/2024',
    '2.0-tdi-150': '11/2015–06/2019',
    '2.0-tdi-163': '07/2019–06/2024',
    '2.0-tdi-190': '11/2015–06/2020',
    '2.0-tdi-204': '07/2020–06/2024',
    '3.0-tdi-218': '11/2015–06/2018',
    '3.0-tdi-231': '07/2018–06/2020',
    '3.0-tdi-272': '11/2015–06/2018',
    '3.0-tdi-286': '07/2018–06/2020'
  },
  inDepth: {
    defaultEngineId: '2.0-tdi-190',
    defaultGroupKey: 'tdi-20',
    verdict: {
      en: 'The **Audi A4 (B9)** sets the **refinement benchmark** in the midsize estate class with whisper-quiet **65 dB insulation**, crisp aluminum 5-link composure, and tactile cabin quality that rivals higher segments. As an **Avant**, the 495–1,495 L luggage bay with 40/20/40 folding delivers effortless family and motorway versatility (Limousine: 460 / 965 L).\n\nPowertrain choice defines ownership costs: **EA288 2.0 TDI (150/163/190/204 HP)** engines are Germany’s quintessential long-distance workhorses, while **EA888 2.0 TFSI** units suit mixed commuters — just watch **water-pump housings** on both. The **V6 TDI** delivers commanding refinement with **ZF 8HP** and **Torsen quattro**, though rear timing chains and **48V BSG units** (on 50 TDI) demand a higher maintenance buffer.',
      de: 'Der **Audi A4 (B9)** setzt in der Mittelklasse den **Maßstab bei Laufkultur und Innenraumqualität**: Rund **65 dB** bei Autobahntempo, ein souveränes 5-Lenker-Alufahrwerk und erstklassige Haptik machen ihn zum idealen Reisewagen. Als **Avant** bietet er zudem einen edlen **495–1.495 L Kofferraum** mit 40/20/40-Teilung (Limousine: 460 / 965 L).\n\nBei der Motorwahl zählt das Fahrprofil: Die **EA288 2.0 TDI (150/163/190/204 PS)** sind der klassische Autobahn-Standard, während die **EA888 2.0 TFSI** gemischte Strecken ohne AdBlue abdecken — bei beiden gehören **Wasserpumpengehäuse** zu den wichtigsten Prüfpunkten. Die **V6 TDI** glänzen mit **ZF 8HP** und **Torsen-quattro**, verlangen aber größere Reserven für **Innen-V-Dichtungen**, Ketten und den **48V-Riemenstartergenerator** (50 TDI).',
      ru: '**Audi A4 (B9)** задаёт **эталон комфорта и качества сборки** в классе D: тишина **~65 дБ** на трассе, собранная 5-рычажная подвеска и безупречные материалы салона. В кузове **Avant** универсал предлагает удобный багажник **495–1 495 л** со спинкой 40/20/40 (седан: 460 / 965 л).\n\nВыбор мотора определяет расходы: **EA288 2.0 TDI (150/163/190/204 л.с.)** — лучший вариант для больших пробегов по трассе, а **EA888 2.0 TFSI** подойдёт для смешанного режима без AdBlue (на обоих следите за **корпусом помпы**). **V6 TDI** дарит роскошную тягу с **ZF 8HP** и **Torsen quattro**, но требует бюджета на **течи в развале**, цепи и **48V BSG** (на 50 TDI).'
    },
    engineCosts: {
      '1.4-tfsi-150': { group: 'tfsi-14', avgFuelL100: 6.6, fuelPrice: 1.72, tax: 112, ins: 680, service: 390 },
      '2.0-tfsi-150': { group: 'tfsi-20', avgFuelL100: 6.7, fuelPrice: 1.72, tax: 156, ins: 710, service: 430 },
      '2.0-tfsi-190': { group: 'tfsi-20', avgFuelL100: 7.0, fuelPrice: 1.72, tax: 162, ins: 760, service: 440 },
      '2.0-tfsi-204': { group: 'tfsi-20', avgFuelL100: 6.9, fuelPrice: 1.72, tax: 168, ins: 780, service: 450 },
      '2.0-tfsi-252': { group: 'tfsi-quattro', avgFuelL100: 8.6, fuelPrice: 1.72, tax: 190, ins: 890, service: 490 },
      '2.0-tfsi-245': { group: 'tfsi-quattro', avgFuelL100: 8.5, fuelPrice: 1.72, tax: 198, ins: 880, service: 490 },
      '2.0-tfsi-265': { group: 'tfsi-quattro', avgFuelL100: 8.6, fuelPrice: 1.72, tax: 212, ins: 930, service: 510 },
      '2.0-gtron-170': { group: 'gtron', avgFuelL100: 6.2, fuelPrice: 1.15, tax: 108, ins: 720, service: 470 },
      '2.0-tdi-122': { group: 'tdi-20', avgFuelL100: 5.0, fuelPrice: 1.62, tax: 220, ins: 720, service: 410 },
      '2.0-tdi-136': { group: 'tdi-20', avgFuelL100: 5.0, fuelPrice: 1.62, tax: 238, ins: 740, service: 430 },
      '2.0-tdi-150': { group: 'tdi-20', avgFuelL100: 5.2, fuelPrice: 1.62, tax: 226, ins: 760, service: 440 },
      '2.0-tdi-163': { group: 'tdi-20', avgFuelL100: 5.2, fuelPrice: 1.62, tax: 242, ins: 780, service: 450 },
      '2.0-tdi-190': { group: 'tdi-20', avgFuelL100: 5.6, fuelPrice: 1.62, tax: 248, ins: 820, service: 460 },
      '2.0-tdi-204': { group: 'tdi-20', avgFuelL100: 5.9, fuelPrice: 1.62, tax: 268, ins: 860, service: 490 },
      '3.0-tdi-218': { group: 'tdi-v6', avgFuelL100: 6.2, fuelPrice: 1.62, tax: 372, ins: 940, service: 590 },
      '3.0-tdi-231': { group: 'tdi-v6', avgFuelL100: 6.5, fuelPrice: 1.62, tax: 415, ins: 980, service: 610 },
      '3.0-tdi-272': { group: 'tdi-v6', avgFuelL100: 6.7, fuelPrice: 1.62, tax: 405, ins: 1040, service: 630 },
      '3.0-tdi-286': { group: 'tdi-v6', avgFuelL100: 6.8, fuelPrice: 1.62, tax: 442, ins: 1090, service: 660 }
    },
    groups: {
      'tfsi-14': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Top-Tier Class', note: 'Very low corrosion and strong emissions pass rates.' },
            { source: 'ADAC Pannenstatistik', value: 'Reliable', note: 'Belt-driven EA211 avoids chain-stretch callouts.' },
            { source: 'Owner Survey', value: 'Low Tax Entry', note: 'Lowest annual petrol tax in the non-CNG B9 range.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Überdurchschnittlich', note: 'Sehr wenig Rost und gute Abgaswerte.' },
            { source: 'ADAC Pannenstatistik', value: 'Zuverlässig', note: 'Zahnriemen-EA211 ohne Kettenlängung.' },
            { source: 'Käufer-Feedback', value: 'Günstiger Einstieg', note: 'Niedrigste Benziner-Steuer im B9-Programm.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Отличная стойкость к коррозии.' },
            { source: 'ADAC Pannenstatistik', value: 'Надёжный', note: 'Ременной EA211 без растяжения цепи.' },
            { source: 'Опрос владельцев', value: 'Выгодный вход', note: 'Минимальный налог среди бензиновых B9.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect coolant level and rear water-pump module for pink crust.', 'Listen cold for smooth idle without wastegate actuator buzz.', 'Test upper 5-link front control arm bushes over speed bumps.'],
          de: ['Kühlmittelstand und Wasserpumpe auf rosa Spuren prüfen.', 'Kaltstart auf ruhigen Lauf ohne Turbo-Rasseln abhören.', 'Vordere 5-Lenker-Querlenkerbuchsen auf Bodenwellen testen.'],
          ru: ['Проверьте уровень антифриза и следы у помпы.', 'Послушайте холодный запуск без дребезга актуатора турбины.', 'Оцените тишину передней 5-рычажной подвески на кочках.']
        },
        savingsNote: {
          en: 'Avoids AdBlue/DPF diesel complexity and uses a long-life EA211 timing belt.',
          de: 'Spart AdBlue-/DPF-Risiken und nutzt den langlebigen EA211-Zahnriemen.',
          ru: 'Избавляет от сложностей AdBlue/DPF и оснащён ресурсным ремнём EA211.'
        },
        market: {
          supplyDemand: { en: 'Moderate supply of private 2016–2018 entry cars.', de: 'Solides Angebot an gepflegten Privatwagen (2016–2018).', ru: 'Умеренный выбор ухоженных машин 2016–2018 годов.' },
          sweetSpot: { en: '2017–2018 S line or sport trim under 110,000 km (€15,500–€18,200).', de: '2017–2018 sport / S line unter 110 Tkm (15.500–18.200 €).', ru: '2017–2018 S line до 110 тыс. км (€15 500–18 200).' },
          outlook3to5yr: { en: 'Gradual depreciation thanks to affordable entry pricing.', de: 'Ruhiger Wertverlauf dank günstigem Einstiegspreis.', ru: 'Плавная потеря цены за счёт доступного порога входа.' }
        },
        watchoutExtra: {
          en: ['Check S tronic 60,000 km oil change stamps if equipped.', 'Verify Virtual Cockpit and radar calibration show zero warnings.'],
          de: ['Bei S tronic den 60.000-km-Ölwechsel im Scheckheft prüfen.', 'Virtual Cockpit und Radarsensoren auf Fehlerfreiheit testen.'],
          ru: ['Проверьте ТО робота S tronic каждые 60 тыс. км.', 'Убедитесь в отсутствии ошибок Virtual Cockpit и радаров.']
        }
      },
      'tfsi-20': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Strong Pass Rate', note: 'Solid suspension and body scores across B9 fleet.' },
            { source: 'ADAC Pannenstatistik', value: 'Rare Breakdowns', note: 'Updated EA888 Gen3B/evo4 resolved early oil burn.' },
            { source: 'Owner Survey', value: 'Refined All-Rounder', note: 'Praised for cabin quietness and smooth S tronic shifts.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Starke Quote', note: 'Gute Werte bei Karosserie und Bremsen.' },
            { source: 'ADAC Pannenstatistik', value: 'Selten Pannen', note: 'EA888 Gen3B/evo4 ohne früheren Ölverbrauch.' },
            { source: 'Käufer-Feedback', value: 'Ruhiger Allrounder', note: 'Viel Lob für Geräuschdämmung und S tronic.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Высокий балл', note: 'Хорошие показатели по кузову и тормозам.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие отказы', note: 'Новый EA888 избавлен от старого масложора.' },
            { source: 'Опрос владельцев', value: 'Тихий универсал', note: 'Хвалят шумоизоляцию и плавность S tronic.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect beneath intake manifold for pink coolant crust.', 'Verify 10–15k km oil changes and 60k km S tronic service.', 'Test 12V MHEV start-stop smoothness on facelift cars.'],
          de: ['Unter der Ansaugbrücke nach rosa Kühlmittelspuren suchen.', '10–15-Tkm-Ölwechsel und 60-Tkm-S-tronic-Service prüfen.', 'Beim Facelift sanftes 12V-MHEV-Start-Stopp testen.'],
          ru: ['Осмотрите зону под впуском на розовый налёт антифриза.', 'Проверьте масло 10–15 тыс. км и ТО S tronic.', 'На рестайлинге проверьте работу старт-стоп 12V MHEV.']
        },
        savingsNote: {
          en: 'Lower tax than 2.0 TDI and strong all-round efficiency for under 15,000 km/yr drivers.',
          de: 'Niedrigere Steuer als 2.0 TDI — ideal für Fahrer unter 15.000 km/Jahr.',
          ru: 'Ниже налог, чем у 2.0 TDI — выгодно при пробеге до 15 тыс. км в год.'
        },
        market: {
          supplyDemand: { en: 'High buyer demand for clean 40 TFSI (190/204 HP) Avants.', de: 'Hohe Nachfrage nach gepflegten 40 TFSI (190/204 PS) Avants.', ru: 'Высокий спрос на ухоженные 40 TFSI (190/204 л.с.).' },
          sweetSpot: { en: '2018–2021 40 TFSI S line with <95,000 km (€20,500–€28,500).', de: '2018–2021 40 TFSI S line unter 95 Tkm (20.500–28.500 €).', ru: '2018–2021 40 TFSI S line до 95 тыс. км (€20 500–28 500).' },
          outlook3to5yr: { en: 'Strong retention fueled by urban petrol preference.', de: 'Sehr stabiler Restwert durch hohe Benziner-Nachfrage.', ru: 'Высокая остаточная стоимость на рынке.' }
        },
        watchoutExtra: {
          en: ['Budget €650–€980 for preventative water-pump housing replacement.', 'Listen for front upper control arm clunks on speed bumps.'],
          de: ['Rund 650–980 € für ein neues Wasserpumpengehäuse einplanen.', 'Auf Poltern der oberen Alu-Querlenker achten.'],
          ru: ['Закладывайте €650–980 на замену модуля помпы.', 'Слушайте верхние передние рычаги на неровностях.']
        }
      },
      'tfsi-quattro': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Chassis', note: 'Watch brake discs and front bushes on faster examples.' },
            { source: 'ADAC Pannenstatistik', value: 'Good', note: 'Stock EA888 hardware holds up well with regular oil.' },
            { source: 'Owner Survey', value: 'Near-S4 Pace', note: 'Loved as a discreet all-weather executive wagon.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Fahrwerk', note: 'Bei schnellen Modellen Bremsen und Buchsen prüfen.' },
            { source: 'ADAC Pannenstatistik', value: 'Gut', note: 'Im Serienzustand robust bei regelmäßigen Ölwechseln.' },
            { source: 'Käufer-Feedback', value: 'Fast S4-Niveau', note: 'Beliebt als dezenter Allwetter-Reisewagen.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкое шасси', note: 'На мощных версиях проверяйте тормоза и сайлентблоки.' },
            { source: 'ADAC Pannenstatistik', value: 'Хорошо', note: 'В стоке мотор надёжен при частой замене масла.' },
            { source: 'Опрос владельцев', value: 'Почти S4', note: 'Ценят как быстрый всепогодный универсал.' }
          ]
        },
        extendedChecks: {
          en: ['Confirm stock ECU software — avoid unverified chip tunes.', 'Inspect all four tyres for matching tread depths (quattro).', 'Check coolant crust under the intake manifold.'],
          de: ['Serienzustand der Motorsoftware prüfen (Chiptuning meiden).', 'Gleichmäßige Profiltiefe aller vier Reifen kontrollieren.', 'Unter der Ansaugbrücke auf Kühlmittelspuren achten.'],
          ru: ['Проверьте отсутствие чип-тюнинга.', 'Сверьте одинаковый износ всех четырёх шин.', 'Осмотрите зону под впуском на следы антифриза.']
        },
        savingsNote: {
          en: 'Delivers near-S4 acceleration without S4 brakes, insurance, or purchase price.',
          de: 'Fast S4-Beschleunigung ohne S4-Versicherungs- und Bremskosten.',
          ru: 'Динамика близка к S4 при заметно меньших расходах на содержание.'
        },
        market: {
          supplyDemand: { en: 'Scarce clean stock cars command quick sales.', de: 'Unverbastelte Exemplare sind rar und schnell verkauft.', ru: 'Ухоженные стоковые машины быстро находят покупателя.' },
          sweetSpot: { en: '2019–2022 45 TFSI quattro S line under 85,000 km (€27,000–€33,500).', de: '2019–2022 45 TFSI quattro S line unter 85 Tkm (27.000–33.500 €).', ru: '2019–2022 45 TFSI quattro до 85 тыс. км (€27 000–33 500).' },
          outlook3to5yr: { en: 'Strong enthusiast appeal cushions depreciation.', de: 'Hohe Liebhaber-Nachfrage stützt den Restwert.', ru: 'Стабильный спрос удерживает цену.' }
        },
        watchoutExtra: {
          en: ['Expect higher fuel, tyre, and brake wear than FWD models.', 'Verify 60,000 km DL382 S tronic oil change receipts.'],
          de: ['Mehr Reifen-, Bremsen- und Spritverschleiß als beim Fronttriebler.', 'Nachweise über 60.000-km-S-tronic-Ölwechsel verlangen.'],
          ru: ['Выше расход топлива, шин и тормозов, чем у FWD.', 'Требуйте чеки за замену масла в S tronic каждые 60 тыс. км.']
        }
      },
      gtron: {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Tank Check Key', note: 'Requires clean CNG tank visual inspection every 2 yrs.' },
            { source: 'ADAC Pannenstatistik', value: 'Good', note: 'EA888 CNG runs cleanly with hardened valve seats.' },
            { source: 'Owner Survey', value: 'Fuel-Bill Champ', note: 'Lowest cost per km where CNG stations are available.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Tankprüfung Pflicht', note: 'Alle 2 Jahre Sichtprüfung der CNG-Tanks.' },
            { source: 'ADAC Pannenstatistik', value: 'Gut', note: 'EA888 g-tron läuft mit gehärteten Ventilsitzen sauber.' },
            { source: 'Käufer-Feedback', value: 'Spar-Weltmeister', note: 'Niedrigste Kilometerkosten bei vorhandenem CNG-Netz.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Осмотр баллонов', note: 'Обязательная проверка CNG раз в 2 года.' },
            { source: 'ADAC Pannenstatistik', value: 'Хорошо', note: 'Усиленные клапаны хорошо держат газ.' },
            { source: 'Опрос владельцев', value: 'Рекорд экономии', note: 'Минимальная цена километра при наличии метана.' }
          ]
        },
        extendedChecks: {
          en: ['Check CNG cylinder inspection certificate and underbody shields.', 'Test seamless switching between CNG and petrol modes.', 'Inspect water-pump housing for coolant residue.'],
          de: ['CNG-Tankprüfprotokoll und Unterbodenschutz kontrollieren.', 'Reibungslosen Wechsel zwischen Gas und Benzin testen.', 'Wasserpumpengehäuse auf Kühlmittelspuren prüfen.'],
          ru: ['Проверьте сертификат осмотра баллонов CNG.', 'Протестируйте переход между газом и бензином.', 'Осмотрите помпу на следы антифриза.']
        },
        savingsNote: {
          en: 'Low CO₂ road tax and cheap CNG fuel cut annual bills substantially near gas hubs.',
          de: 'Niedrige CO₂-Steuer und günstiges Erdgas senken die Jahreskosten spürbar.',
          ru: 'Низкий налог и дешёвый газ существенно экономят бюджет.'
        },
        market: {
          supplyDemand: { en: 'Niche demand tied closely to regional CNG availability.', de: 'Nischenmarkt stark abhängig vom regionalen CNG-Netz.', ru: 'Узкий спрос, зависящий от сети газовых заправок.' },
          sweetSpot: { en: '2018–2020 g-tron under 110,000 km with fresh tank check (€17,500–€21,000).', de: '2018–2020 g-tron unter 110 Tkm mit frischer Prüfung (17.500–21.000 €).', ru: '2018–2020 g-tron до 110 тыс. км (€17 500–21 000).' },
          outlook3to5yr: { en: 'More price-sensitive resale as CNG stations decline.', de: 'Stärkerer Wertverlust durch schrumpfendes CNG-Netz.', ru: 'Более заметное снижение цены из-за сокращения АГНКС.' }
        },
        watchoutExtra: {
          en: ['Remember boot drops from 495 L to 415 L underfloor.', 'Small 25 L reserve petrol tank limits emergency range.'],
          de: ['Kofferraum sinkt durch Tanks von 495 L auf 415 L.', 'Kleiner 25-L-Benzintank begrenzt die Notreichweite.'],
          ru: ['Багажник меньше: 415 л вместо 495 л.', 'Малый бензобак на 25 л ограничивает запас хода.']
        }
      },
      'tdi-20': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'High-Mileage King', note: 'Regularly tops D-segment reliability at 150k+ km.' },
            { source: 'ADAC Pannenstatistik', value: 'Very Reliable', note: 'EA288 timing belt & internals handle Autobahn miles.' },
            { source: 'Owner Survey', value: '950–1,080 km Tank', note: 'Unbeatable executive touring range and quietness.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Langstrecken-Ass', note: 'Oft sehr solide auch jenseits von 150.000 km.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'EA288-Zahnriemen und Block sind dauerhaft robust.' },
            { source: 'Käufer-Feedback', value: '1.000 km Reichweite', note: 'Kaum schlagbare Kombination aus Ruhe und Effizienz.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Лидер пробегов', note: 'Отлично держится даже после 150 тыс. км.' },
            { source: 'ADAC Pannenstatistik', value: 'Очень надёжный', note: 'Ременной EA288 создан для долгих трассовых поездок.' },
            { source: 'Опрос владельцев', value: '1 000 км на баке', note: 'Лучшее сочетание тишины и экономичности.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect coolant level and pink crust around water-pump housing.', 'Verify zero AdBlue/DPF dashboard warnings from cold start.', 'Confirm stamped 60,000 km DL382 S tronic oil services.'],
          de: ['Kühlmittelstand und rosa Spuren am Wasserpumpengehäuse prüfen.', 'Keine AdBlue-/DPF-Warnungen beim Kaltstart akzeptieren.', 'Dokumentierte 60.000-km-S-tronic-Ölwechsel kontrollieren.'],
          ru: ['Проверьте уровень антифриза и следы у помпы.', 'Убедитесь в отсутствии ошибок AdBlue и DPF.', 'Проверьте замену масла S tronic каждые 60 тыс. км.']
        },
        savingsNote: {
          en: 'Best fuel cost per km over 20,000+ km/yr — 210,000 km timing belt keeps long-term bills low.',
          de: 'Günstigste Kilometerkosten ab ca. 20.000 km/Jahr dank 210.000-km-Zahnriemen.',
          ru: 'Минимальная стоимость километра при пробегах от 20 тыс. км в год.'
        },
        market: {
          supplyDemand: { en: 'Broad German fleet supply makes clean examples easy to compare.', de: 'Riesiges Dienstwagen-Angebot erleichtert die Auswahl.', ru: 'Огромный выбор бывших корпоративных машин из Германии.' },
          sweetSpot: { en: '2018–2021 35/40 TDI S line with <120,000 km (€19,500–€27,500).', de: '2018–2021 35/40 TDI S line unter 120 Tkm (19.500–27.500 €).', ru: '2018–2021 35/40 TDI S line до 120 тыс. км (€19 500–27 500).' },
          outlook3to5yr: { en: 'Steady resale led by Euro 6d twin-dosing facelift cars.', de: 'Stabiler Restwert, besonders bei Euro-6d-Facelift-Modellen.', ru: 'Стабильная цена, особенно у рестайлинга Euro 6d.' }
        },
        watchoutExtra: {
          en: ['Prioritize 15,000 km oil changes over 30,000 km LongLife gaps.', 'Verify genuine motorway mileage vs heavy city stop-go wear.'],
          de: ['15.000-km-Ölwechsel gegenüber 30.000-km-LongLife bevorzugen.', 'Echte Langstrecken-Historie statt Kurzstrecken-Einsatz suchen.'],
          ru: ['Выбирайте замену масла раз в 15 тыс. км вместо LongLife.', 'Отдавайте предпочтение машинам с трассовым пробегом.']
        }
      },
      'tdi-v6': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Strong Bodywork', note: 'Chassis wears faster due to extra V6 nose weight.' },
            { source: 'ADAC Pannenstatistik', value: 'Watch 48V BSG', note: '50 TDI (286 HP) adds 48V starter-generator risk.' },
            { source: 'Owner Survey', value: 'Autobahn Legend', note: 'Unmatched V6 torque and ZF 8HP towing serenity.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Starke Substanz', note: 'Vorderachsbuchsen verschleißen wegen V6-Gewicht schneller.' },
            { source: 'ADAC Pannenstatistik', value: '48V-BSG prüfen', note: '50 TDI (286 PS) trägt Risiko beim 48V-Generator.' },
            { source: 'Käufer-Feedback', value: 'Autobahn-Traum', note: 'Überragende V6-Kraft und ZF-8HP-Komfort.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкий кузов', note: 'Передняя подвеска изнашивается быстрее из-за веса V6.' },
            { source: 'ADAC Pannenstatistik', value: 'Риск 48V BSG', note: 'На 50 TDI (286 л.с.) стоит проверить генератор 48В.' },
            { source: 'Опрос владельцев', value: 'Легенда трассы', note: 'Непревзойдённая тяга V6 и плавность ZF 8HP.' }
          ]
        },
        extendedChecks: {
          en: ['Listen dead-cold for 2–3 seconds of rear timing-chain rattle.', 'Inspect the V6 valley with a torch for coolant/oil leaks.', 'On 50 TDI, verify 48V BSG replacement/update history.'],
          de: ['Absoluten Kaltstart 2–3 Sekunden auf Kettenrasseln abhören.', 'V6-Innen-V mit Taschenlampe auf Kühlmittelspuren prüfen.', 'Beim 50 TDI nach getauschtem 48V-BSG fragen.'],
          ru: ['Послушайте холодный пуск на звон задних цепей.', 'Осмотрите фонариком развал V6 на течи.', 'На 50 TDI уточните замену стартер-генератора 48V BSG.']
        },
        savingsNote: {
          en: 'Commands near-sports-sedan pace at 6–7 L/100km, though tax and chain upkeep are premium.',
          de: 'Sportwagen-Durchzug bei 6–7 L/100km — jedoch teure Steuer und V6-Wartung.',
          ru: 'Динамика спортседана при расходе 6–7 л, но налоги и ремонт дорогие.'
        },
        market: {
          supplyDemand: { en: 'Scarce, sought-after V6 diesels — the last non-S4 A4 six-cylinders.', de: 'Rar und sehr begehrt — die letzten Nicht-S4-Sechszylinder im A4.', ru: 'Редкие и востребованные V6 — последние 6-цил. A4 без S4.' },
          sweetSpot: { en: '2019–2020 45 TDI (231 HP) ZF 8HP under 115,000 km (€25,000–€29,500).', de: '2019–2020 45 TDI (231 PS) ZF 8HP unter 115 Tkm (25.000–29.500 €).', ru: '2019–2020 45 TDI (231 л.с.) ZF 8HP до 115 тыс. км (€25 000–29 500).' },
          outlook3to5yr: { en: 'Firm collector-grade floor for well-documented examples.', de: 'Sehr wertstabil für lückenlos gepflegte Exemplare.', ru: 'Отличная сохранность цены для ухоженных экземпляров.' }
        },
        watchoutExtra: {
          en: ['Always budget a reserve for V-valley seals (€950–€1,550).', 'Verify ZF 8HP ATF flush history past 90,000 km.'],
          de: ['Immer eine Rücklage für Innen-V-Dichtungen (950–1.550 €) einplanen.', 'Ab 90.000 km idealerweise Nachweis über ZF-8HP-Ölwechsel.'],
          ru: ['Держите резерв €950–1 550 на прокладки в развале V6.', 'После 90 тыс. км ищите историю замены масла ZF 8HP.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2019 Facelift (B9.5) Upgrades', de: '2019 Facelift-Upgrades (B9.5)', ru: 'Обновления рестайлинга 2019 (B9.5)' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'basis',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Basis', de: 'Basis', ru: 'Basis' },
          delta: { en: '-€1,800 – €2,800', de: '-1.800 – 2.800 €', ru: '-€1 800 – €2 800' },
          isSweetSpot: false,
          summary: { en: 'Xenon (pre-FL) or basic LED (FL), 16–17" wheels, cloth seats, Pre Sense City.', de: 'Xenon (VFL) bzw. Basis-LED (FL), 16–17" Felgen, Stoffsitze, Pre Sense City.', ru: 'Ксенон/LED, диски 16–17", тканевые сиденья, Pre Sense City.' },
          highlights: { en: ['Pre Sense City AEB', 'Basic LED / Xenon'], de: ['Pre Sense City', 'Basis-LED / Xenon'], ru: ['Pre Sense City', 'Базовый LED'] }
        },
        {
          id: 'design-advanced',
          tierClass: 'tier-3',
          tier: { en: 'Comfort', de: 'Komfort', ru: 'Комфорт' },
          name: { en: 'design / advanced', de: 'design / advanced', ru: 'design / advanced' },
          delta: { en: '-€800 – €1,400', de: '-800 – 1.400 €', ru: '-€800 – €1 400' },
          isSweetSpot: false,
          summary: { en: 'Comfort-tuned chassis, chrome exterior accents, aluminum trim, softer ride.', de: 'Komfortfahrwerk, Chrom-Akzente, Alu-Dekor, weichere Abstimmung.', ru: 'Комфортная подвеска, хромированный декор, мягкий ход.' },
          highlights: { en: ['Comfort Suspension', 'Chrome Exterior Trim'], de: ['Komfortfahrwerk', 'Chrom-Optik'], ru: ['Комфортное шасси', 'Хром-пакет'] }
        },
        {
          id: 'sport',
          tierClass: 'tier-5',
          tier: { en: 'Dynamic', de: 'Sportlich', ru: 'Динамичная' },
          name: { en: 'sport', de: 'sport', ru: 'sport' },
          delta: { en: '-€400 – €900', de: '-400 – 900 €', ru: '-€400 – €900' },
          isSweetSpot: false,
          summary: { en: 'Sport seats, firmer suspension, 17–18" alloys, sport steering wheel.', de: 'Sportsitze, strafferes Fahrwerk, 17–18" Alufelgen, Sportlenkrad.', ru: 'Спортсиденья, упругая подвеска, диски 17–18", спорт-руль.' },
          highlights: { en: ['Front Sport Seats', 'Sport Steering Wheel'], de: ['Sportsitze vorn', 'Sportlenkrad'], ru: ['Спортсиденья', 'Спорт-руль'] }
        },
        {
          id: 's-line',
          tierClass: 'tier-7',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'S line', de: 'S line', ru: 'S line' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Best resale & look: S line bumpers, sport seats, brushed aluminum, 18–19" wheels & Matrix LED.', de: 'Bester Look & Werterhalt: S-line-Schürzen, Sportsitze, Alu-Dekor, 18–19" & Matrix-LED.', ru: 'Лучшая ликвидность: обвес S line, спортсиденья, алюминий, 18–19" и Matrix LED.' },
          highlights: { en: ['S line Exterior & Seats', '18–19" Audi Sport Wheels', 'Best Resale Value'], de: ['S-line-Paket & Sitze', '18–19" Audi-Sport-Felgen', 'Bester Werterhalt'], ru: ['Пакет S line', 'Диски 18–19"', 'Лучшая ликвидность'] }
        },
        {
          id: 'edition-one',
          tierClass: 'tier-9',
          tier: { en: 'Flagship', de: 'Topmodell', ru: 'Флагман' },
          name: { en: 'edition one / competition', de: 'edition one / competition', ru: 'edition one / competition' },
          delta: { en: '+€1,600 – €2,800', de: '+1.600 – 2.800 €', ru: '+€1 600 – €2 800' },
          isSweetSpot: false,
          summary: { en: 'Loaded launch/final edition: Matrix LED, black styling, Bang & Olufsen, adaptive dampers.', de: 'Vollausstattung: Matrix-LED, Optik schwarz, Bang & Olufsen, adaptives Fahrwerk.', ru: 'Топ-исполнение: Matrix LED, чёрный пакет, Bang & Olufsen, адаптивные амортизаторы.' },
          highlights: { en: ['Matrix LED Standard', 'Bang & Olufsen Audio', 'Black Styling Package'], de: ['Matrix-LED Serie', 'Bang & Olufsen', 'Optikpaket Schwarz'], ru: ['Matrix LED в базе', 'Аудио Bang & Olufsen', 'Чёрный пакет'] }
        }
      ],
      matrix: [
        { feature: { en: 'Pre Sense City AEB', de: 'Pre Sense City Notbrems', ru: 'Автоторможение Pre Sense' }, vals: ['std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'LED / Matrix Headlights', de: 'LED- / Matrix-Scheinwerfer', ru: 'LED / Matrix фары' }, vals: ['opt', 'opt', 'opt', 'std', 'std'] },
        { feature: { en: 'Front Sport Seats', de: 'Sportsitze vorn', ru: 'Передние спортсиденья' }, vals: ['no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'S line Exterior Bodykit', de: 'S-line-Exterieurpaket', ru: 'Обвес S line' }, vals: ['no', 'no', 'opt', 'std', 'std'] },
        { feature: { en: '18–19" Alloy Wheels', de: '18–19" Alufelgen', ru: 'Литые диски 18–19"' }, vals: ['no', 'opt', 'opt', 'std', 'std'] },
        { feature: { en: 'Audi Virtual Cockpit', de: 'Audi Virtual Cockpit', ru: 'Приборка Virtual Cockpit' }, vals: ['opt', 'opt', 'opt', 'opt', 'std'] },
        { feature: { en: 'Bang & Olufsen 3D Audio', de: 'Bang & Olufsen 3D-Sound', ru: 'Аудио Bang & Olufsen 3D' }, vals: ['no', 'opt', 'opt', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: ['Benchmark panel fit and brushed aluminum inlays; check S line seat side bolsters for entry wear.', 'Avant offers 495 / 1,495 L cargo (Limousine: 460 / 965 L) with standard power tailgate & electric cover.'],
        de: ['Referenz bei Spaltmaßen und Alu-Dekor; S-line-Sitzwangen auf Abnutzung prüfen.', 'Avant bietet 495 / 1.495 L Kofferraum (Limousine: 460 / 965 L) mit elektr. Klappe & Rollo.'],
        ru: ['Эталонная подгонка панелей; проверьте боковины сидений S line на износ.', 'Avant предлагает 495 / 1 495 л багажника (седан: 460 / 965 л) с электроприводом крышки.']
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Near-silent idle with refined four-cylinder smoothness and crisp acoustic glass insulation.',
          de: 'Nahezu lautloser Leerlauf mit kultivierter Laufruhe und erstklassiger Akustikdämmung.',
          ru: 'Почти бесшумный холостой ход и отличная акустическая изоляция.'
        },
        diesel: {
          en: 'Slight diesel clatter only when stone-cold; settles into a hushed 65 dB hum at Autobahn speeds.',
          de: 'Leicht kernig nur im Kaltstart; auf der Autobahn angenehm ruhig bei rund 65 dB.',
          ru: 'Лёгкий рокот слышен только на холодную; на трассе тихие ~65 дБ.'
        }
      },
      faceliftUpgrades: {
        en: ['Redesigned honeycomb Singleframe grille, segmented LED lights, and sharper side creases.', 'New 10.1" MIB3 touchscreen (replacing rotary MMI dial) plus standard LED headlights and 12V MHEV.'],
        de: ['Neuer Waben-Singleframe, segmentierte LED-Leuchten und geschärfte Seitenlinie.', 'Neuer 10,1"-MIB3-Touchscreen (ersetzt Dreh-Drücksteller), Serien-LED und 12V-Mild-Hybrid.'],
        ru: ['Новая сотовая решётка Singleframe, сегментированная LED-оптика и обновлённые бамперы.', 'Новый 10,1" экран MIB3 (вместо шайбы MMI), серийные LED-фары и мягкий гибрид 12V MHEV.']
      }
    }
  }
});
