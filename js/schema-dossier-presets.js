// AutoDuel Spec Dossier Presets (Part 1)
const SPEC_DOSSIER_PRESETS = {
  '@hybridEMotor': {
    specs: [
      {
        k: 'forcedInduction',
        v: {
          en: 'None (Naturally Aspirated)',
          de: 'Keine (Saugmotor)',
          ru: 'Нет (атмосферный)'
        }
      },
      {
        k: 'electricMotors',
        v: {
          en: '2× AC Synchronous (MG1 + MG2 · 60 kW / 207 Nm)',
          de: '2× AC-Synchron (MG1 + MG2 · 60 kW / 207 Nm)',
          ru: '2× AC-синхр. (MG1 + MG2 · 60 кВт / 207 Н·м)'
        }
      },
      {
        k: 'hybridBattery',
        v: {
          en: '1.31 kWh NiMH (201.6 V · Air-Cooled)',
          de: '1,31 kWh NiMH (201,6 V · Luftgekühlt)',
          ru: '1.31 кВт·ч NiMH (201.6 В · возд. охл.)'
        }
      }
    ],
    note: {
      en: 'Zero turbo heat stress; brushless electric motors replace starter, alternator, and drive belts.',
      de: 'Keine Turbo-Hitze; bürstenlose E-Motoren ersetzen Anlasser, Lichtmaschine und Keilriemen.',
      ru: 'Нет перегрева турбины; бесщёточные электромоторы заменяют стартер, генератор и ремни.'
    }
  },
  '@naNoTurbo': {
    specs: [
      {
        k: 'forcedInduction',
        v: {
          en: 'None (Naturally Aspirated)',
          de: 'Keine (Saugmotor)',
          ru: 'Нет (атмосферный)'
        }
      },
      {
        k: 'electricMotors',
        v: {
          en: 'None (Pure ICE)',
          de: 'Keine (Reiner Verbrenner)',
          ru: 'Нет (чистый ДВС)'
        }
      }
    ],
    note: {
      en: 'Maximum mechanical simplicity — zero turbocharger, intercooler, or boost plumbing to wear out.',
      de: 'Maximale mechanische Schlichtheit — kein Turbolader, kein Ladeluftkühler, keine Ladedruck-Lecks.',
      ru: 'Максимальная простота — нет турбины, интеркулера и магистралей наддува.'
    }
  },
  '@turboPetrol': {
    specs: [
      {
        k: 'forcedInduction',
        v: {
          en: 'Single-Scroll Exhaust Turbocharger',
          de: 'Abgasturbolader (Single-Scroll)',
          ru: 'Турбокомпрессор (Single-Scroll)'
        }
      },
      {
        k: 'boostCooling',
        v: {
          en: 'Water-to-Air Intercooler + Water-Cooled Manifold',
          de: 'Wasser-Ladeluftkühler + gekühlter Krümmer',
          ru: 'Водяной интеркулер + охл. коллектор'
        }
      }
    ],
    note: {
      en: 'Water-cooled turbo housing protects bearings well when paired with timely 10–15k km oil changes.',
      de: 'Wassergekühltes Turbogehäuse schützt die Lagerung zuverlässig bei pünktlichen 10–15tkm-Ölwechseln.',
      ru: 'Водяное охлаждение турбины хорошо бережёт подшипники при замене масла каждые 10–15 тыс. км.'
    }
  },
  '@turboDiesel': {
    specs: [
      {
        k: 'forcedInduction',
        v: {
          en: 'Variable-Geometry Diesel Turbo (VGT)',
          de: 'VTG-Dieselturbolader (variable Geometrie)',
          ru: 'Дизельная турбина с изменяемой геометрией (VGT)'
        }
      },
      {
        k: 'boostCooling',
        v: {
          en: 'Air-to-Air Intercooler',
          de: 'Luft-Ladeluftkühler',
          ru: 'Воздушный интеркулер'
        }
      }
    ],
    note: {
      en: 'High motorway longevity when warmed up regularly; benefits from clean oil and highway runs.',
      de: 'Hohe Langstrecken-Standfestigkeit bei regelmäßigem Warmfahren und frischem Öl.',
      ru: 'Отличный ресурс на трассе при регулярном прогреве и своевременной замене масла.'
    }
  },
  '@portInj': {
    specs: [
      {
        k: 'injectionSystem',
        v: {
          en: 'Multi-Point Port Fuel Injection (Indirect EFI)',
          de: 'Multi-Point Saugrohreinspritzung (Indirekt)',
          ru: 'Распределённый впрыск во впуск (EFI)'
        }
      },
      {
        k: 'valveWash',
        v: {
          en: '✓ Continuous valve wash (Low carbon buildup)',
          de: '✓ Dauerhafte Ventilspülung (Kaum Verkokung)',
          ru: '✓ Постоянное омывание клапанов (без нагара)'
        }
      }
    ],
    note: {
      en: 'Low-pressure injectors rarely fail and keep intake valves naturally clean over 300,000+ km.',
      de: 'Niederdruck-Injektoren fallen extrem selten aus und halten die Einlassventile über 300.000+ km sauber.',
      ru: 'Форсунки низкого давления почти не ломаются и сохраняют впускные клапаны чистыми 300 000+ км.'
    }
  },
  '@directInjPetrol': {
    specs: [
      {
        k: 'injectionSystem',
        v: {
          en: 'High-Pressure Direct Petrol Injection (D-4T)',
          de: 'Hochdruck-Benzin-Direkteinspritzung (D-4T)',
          ru: 'Прямой впрыск бензина высокого давления (D-4T)'
        }
      },
      {
        k: 'valveWash',
        v: {
          en: '✕ Bypassed (No fuel wash on intake valves)',
          de: '✕ Keine Ventilspülung (Direkt in Brennraum)',
          ru: '✕ Не омываются (впрыск прямо в цилиндр)'
        }
      }
    ],
    note: {
      en: 'Sharp efficiency and cooling under boost; quality petrol and highway drives help limit intake deposits.',
      de: 'Hoher Wirkungsgrad unter Turbolast; guter Kraftstoff und Langstrecken bremsen Ablagerungen.',
      ru: 'Высокий КПД под наддувом; качественный бензин и трасса помогают сдерживать нагар.'
    }
  },
  '@commonRailDi': {
    specs: [
      {
        k: 'injectionSystem',
        v: {
          en: 'High-Pressure Common-Rail Direct Injection',
          de: 'Hochdruck-Common-Rail-Direkteinspritzung',
          ru: 'Дизельный прямой впрыск Common-Rail'
        }
      },
      {
        k: 'valveWash',
        v: {
          en: 'Direct in-cylinder (Multi-pulse spray)',
          de: 'Direkt im Brennraum (Mehrfacheinspritzung)',
          ru: 'Прямой в цилиндр (многофазный впрыск)'
        }
      }
    ],
    note: {
      en: 'Very frugal and durable on clean diesel with timely fuel-filter replacements.',
      de: 'Sehr sparsam und langlebig bei sauberem Diesel und pünktlichem Kraftstofffilter-Wechsel.',
      ru: 'Очень экономичен и надёжен на чистом дизеле при регулярной замене топливного фильтра.'
    }
  },
  '@gbECvt': {
    specs: [
      {
        k: 'architecture',
        v: {
          en: 'Toyota PSD Planetary Gearset (P410)',
          de: 'Toyota PSD Planetenradsatz (P410)',
          ru: 'Планетарная передача Toyota PSD (P410)'
        }
      },
      {
        k: 'gearsStages',
        v: {
          en: '1 Planetary Stage (Stepless · No Belts)',
          de: '1 Planetenstufe (Stufenlos · Ohne Riemen)',
          ru: '1 планетарная ступень (без ремней)'
        }
      },
      {
        k: 'fluidService',
        v: {
          en: 'ATF-WS (~3.8 L · Advised @ 90,000 km)',
          de: 'ATF-WS (~3,8 L · Empfohlen bei 90.000 km)',
          ru: 'ATF-WS (~3.8 л · рек. раз в 90 000 км)'
        }
      }
    ],
    note: {
      en: 'No belts, no shift solenoids, and no hydraulic clutch packs — one of the longest-lasting transmissions ever made.',
      de: 'Keine Riemen, keine Schaltventile, keine Lamellenkupplungen — eines der haltbarsten Getriebe auf dem Markt.',
      ru: 'Без ремней, соленоидов и пакетов фрикционов — одна из самых долговечных трансмиссий в истории.'
    }
  },
  '@gbManual6Toyota': {
    specs: [
      {
        k: 'architecture',
        v: {
          en: 'Toyota 6-Speed Synchronized Manual (EC60)',
          de: 'Toyota 6-Gang-Schaltgetriebe (EC60)',
          ru: '6-ст. синхронизированная МКПП Toyota'
        }
      },
      {
        k: 'gearsStages',
        v: {
          en: '6 Forward + Reverse',
          de: '6 Vorwärtsgänge + Rückwärtsgang',
          ru: '6 передач вперёд + задняя'
        }
      },
      {
        k: 'fluidService',
        v: {
          en: '75W LV Gear Oil (~2.4 L · ~120,000 km)',
          de: '75W LV Getriebeöl (~2,4 L · ~120.000 km)',
          ru: 'Масло 75W LV (~2.4 л · ~120 000 км)'
        }
      }
    ],
    note: {
      en: 'Simple, proven manual gearbox with low upkeep costs and far lower failure risk than dual-clutch automatics.',
      de: 'Schlichtes, bewährtes Schaltgetriebe mit geringen Kosten und deutlich niedrigerem Risiko als Doppelkuppler.',
      ru: 'Простая и надёжная механика с минимальным риском дорогого ремонта по сравнению с роботами.'
    }
  },
  '@gbManual6Honda': {
    specs: [
      {
        k: 'architecture',
        v: {
          en: 'Honda 6-Speed Short-Throw Synchronized Manual',
          de: 'Honda 6-Gang-Schaltgetriebe (Kurze Schaltwege)',
          ru: '6-ст. короткоходная МКПП Honda'
        }
      },
      {
        k: 'gearsStages',
        v: {
          en: '6 Forward + Reverse',
          de: '6 Vorwärtsgänge + Rückwärtsgang',
          ru: '6 передач вперёд + задняя'
        }
      },
      {
        k: 'fluidService',
        v: {
          en: 'Honda MTF-3 (~1.9 L · ~120,000 km)',
          de: 'Honda MTF-3 (~1,9 L · ~120.000 km)',
          ru: 'Honda MTF-3 (~1.9 л · ~120 000 км)'
        }
      }
    ],
    note: {
      en: 'Famous for crisp shift feel and long-life brass/carbon synchros that routinely exceed 300,000 km.',
      de: 'Bekannt für knackiges Schaltgefühl und sehr langlebige Synchronringe jenseits der 300.000 km.',
      ru: 'Славится чётким переключением и износостойкими синхронизаторами с ресурсом 300 000+ км.'
    }
  },
  '@clutchNone': {
    specs: [
      {
        k: 'clutchType',
        v: {
          en: 'None (Electric Motor Torque Split)',
          de: 'Keine (Elektrische Drehmomentverteilung)',
          ru: 'Отсутствует (электро-распределение)'
        }
      },
      {
        k: 'flywheel',
        v: {
          en: 'Solid Torsional Damper (✕ No DMF)',
          de: 'Fester Torsionsdämpfer (✕ Kein ZMS)',
          ru: 'Жёсткий демпфер (✕ Без ДММ)'
        }
      },
      {
        k: 'lifespan',
        v: {
          en: 'Lifetime (Zero friction wear)',
          de: 'Fahrzeugleben (Kein Reibverschleiß)',
          ru: 'На весь срок службы (нет трения)'
        }
      }
    ],
    note: {
      en: 'Completely eliminates the €1,000–€1,800 clutch and dual-mass flywheel replacement bill on used cars.',
      de: 'Spart komplett die typische 1.000–1.800 € Rechnung für Kupplung und Zweimassenschwungrad.',
      ru: 'Полностью исключает типичную замену сцепления и двухмассового маховика на €1 000–1 800.'
    }
  },
  '@clutchSingle': {
    specs: [
      {
        k: 'clutchType',
        v: {
          en: 'Dry Single-Plate Hydraulic Clutch',
          de: 'Trockene Einscheiben-Hydraulikkupplung',
          ru: 'Сухое однодисковое с гидроприводом'
        }
      },
      {
        k: 'flywheel',
        v: {
          en: 'Solid Single-Mass Flywheel (✕ No DMF)',
          de: 'Einmassenschwungrad (✕ Kein ZMS)',
          ru: 'Одномассовый маховик (✕ Без ДММ)'
        }
      },
      {
        k: 'lifespan',
        v: {
          en: '180,000–250,000+ km (Driver-dependent)',
          de: '180.000–250.000+ km (Fahrprofilabhängig)',
          ru: '180 000–250 000+ км (зависит от стиля)'
        }
      }
    ],
    note: {
      en: 'Solid single-mass flywheel never rattles or fails — replacement clutch kits stay inexpensive.',
      de: 'Robustes Einmassenschwungrad kennt kein ZMS-Rasseln — ein späterer Kupplungswechsel bleibt günstig.',
      ru: 'Простой одномассовый маховик не стучит и служит вечно — замена комплекта сцепления стоит недорого.'
    }
  },
  '@clutchDmf': {
    specs: [
      {
        k: 'clutchType',
        v: {
          en: 'Dry Single-Plate Hydraulic Clutch',
          de: 'Trockene Einscheiben-Hydraulikkupplung',
          ru: 'Сухое однодисковое с гидроприводом'
        }
      },
      {
        k: 'flywheel',
        v: {
          en: '✓ Dual-Mass Flywheel (DMF · Vibration Damper)',
          de: '✓ Zweimassenschwungrad (ZMS · Schwingungsdämpfer)',
          ru: '✓ Двухмассовый маховик (ДММ)'
        }
      },
      {
        k: 'lifespan',
        v: {
          en: '140,000–200,000 km (Typical DMF window)',
          de: '140.000–200.000 km (Typischer ZMS-Bereich)',
          ru: '140 000–200 000 км (типичный ресурс ДММ)'
        }
      }
    ],
    note: {
      en: 'Smooths out high turbo/diesel torque pulses cleanly; budget for DMF + clutch together on high-mileage cars.',
      de: 'Dämpft hohe Turbo-/Diesel-Drehmomente sauber; bei hoher Laufleistung ZMS + Kupplung zusammen einplanen.',
      ru: 'Хорошо гасит вибрации турбо/дизеля; на больших пробегах обычно меняется в паре со сцеплением.'
    }
  },
  '@driveFwd': {
    specs: [
      {
        k: 'driveLayout',
        v: {
          en: 'Front-Wheel Drive (Transverse)',
          de: 'Frontantrieb (Quermotor)',
          ru: 'Передний привод (поперечный)'
        }
      },
      {
        k: 'diffAxles',
        v: {
          en: 'Open Front Differential · 2× CV Half-Shafts',
          de: 'Offenes Frontdifferenzial · 2× Antriebswellen',
          ru: 'Открытый дифференциал · 2 ШРУС-привода'
        }
      }
    ],
    note: {
      en: 'Simple 2-axle layout with no transfer case, rear differential, or AWD coupling fluids to service.',
      de: 'Schlichter Frontantrieb ohne Verteilergetriebe, Hinterachs-Differenzial oder Allrad-Kupplungsöl.',
      ru: 'Простая схема без раздатки, заднего редуктора и муфты полного привода.'
    }
  },
  '@rustGalvanized12y': {
    specs: [
      {
        k: 'bodyProtection',
        v: {
          en: 'Zinc-Galvanized Steel Panels + Cavity Wax',
          de: 'Verzinkte Karosseriebleche + Hohlraumwachs',
          ru: 'Оцинкованные панели + восковая обработка'
        }
      },
      {
        k: 'underbody',
        v: {
          en: 'PVC Underbody Coating + Aero Undertrays',
          de: 'PVC-Unterbodenschutz + Aero-Verkleidung',
          ru: 'ПВХ-покрытие днища + пластиковые экраны'
        }
      },
      {
        k: 'rustWarranty',
        v: {
          en: '12 Years (Factory Perforation)',
          de: '12 Jahre (Werks-Durchrostungsgarantie)',
          ru: '12 лет (заводская от сквозной коррозии)'
        }
      }
    ],
    note: {
      en: 'Outer body panels resist rust well; in salted winters inspect rear subframe and brake lines first.',
      de: 'Außenbleche sind gut geschützt; bei Winterautos zuerst Hinterachsträger und Bremsleitungen prüfen.',
      ru: 'Внешние панели стойки к коррозии; в регионах с реагентами в первую очередь осматривайте подрамник.'
    }
  },
  '@suspMultiLink': {
    specs: [
      {
        k: 'frontAxle',
        v: {
          en: 'MacPherson Strut + Stabilizer Bar',
          de: 'MacPherson-Federbein + Stabilisator',
          ru: 'Стойки McPherson + стабилизатор'
        }
      },
      {
        k: 'rearAxle',
        v: {
          en: 'Independent Double-Wishbone / Multi-Link',
          de: 'Einzelrad-Doppelquerlenker / Mehrlenker',
          ru: 'Независимая многорычажная сзади'
        }
      },
      {
        k: 'wearComplexity',
        v: {
          en: 'Medium (More Rear Bushings & Links)',
          de: 'Mittel (Mehr Lager & Querlenker hinten)',
          ru: 'Средняя (больше сайлентблоков сзади)'
        }
      }
    ],
    note: {
      en: 'Delivers refined ride and stability; rear bushings and drop-links are normal wear items past 150,000 km.',
      de: 'Bietet hohen Fahrkomfort und Stabilität; hintere Buchsen und Koppelstangen sind ab 150.000 km normale Verschleißteile.',
      ru: 'Отличная плавность и устойчивость; после 150 000 км планово проверяются задние сайлентблоки и стойки.'
    }
  },
  '@suspTorsionBeam': {
    specs: [
      {
        k: 'frontAxle',
        v: {
          en: 'MacPherson Strut + Stabilizer Bar',
          de: 'MacPherson-Federbein + Stabilisator',
          ru: 'Стойки McPherson + стабилизатор'
        }
      },
      {
        k: 'rearAxle',
        v: {
          en: 'Semi-Independent Torsion-Beam Axle',
          de: 'Verbundlenker-Hinterachse',
          ru: 'Полузависимая торсионная балка'
        }
      },
      {
        k: 'wearComplexity',
        v: {
          en: 'Low (2 Main Bushings · Minimal Alignment Drift)',
          de: 'Gering (2 Hauptlager · Kaum Spurverstellung)',
          ru: 'Низкая (2 основных сайлентблока)'
        }
      }
    ],
    note: {
      en: 'Rugged, low-maintenance rear axle with very few joints — rarely fails inspections and cheap to refresh.',
      de: 'Robuste, wartungsarme Hinterachse mit wenigen Gelenken — selten TÜV-auffällig und günstig instand zu halten.',
      ru: 'Крепкая и неприхотливая балка с минимумом шарниров — редко требует вложений и дёшево ремонтируется.'
    }
  },
  '@starterHybridMg': {
    specs: [
      {
        k: 'startingSystem',
        v: {
          en: 'High-Voltage MG1 Motor-Generator (✕ No 12V Starter)',
          de: 'Hochvolt-MG1-Motorgenerator (✕ Kein 12V-Anlasser)',
          ru: 'Высоковольтный MG1 (✕ Без стартера 12В)'
        }
      },
      {
        k: 'chargingSystem',
        v: {
          en: 'Solid-State DC-DC Inverter (✕ No Alternator)',
          de: 'DC-DC-Wandler im Inverter (✕ Keine Lichtmaschine)',
          ru: 'DC-DC инвертор (✕ Без генератора)'
        }
      },
      {
        k: 'auxBattery',
        v: {
          en: 'Compact 12V AGM Aux Battery (Boot · Powers ECUs)',
          de: 'Kompakte 12V-AGM-Batterie (Kofferraum · Bordnetz)',
          ru: 'Компактная 12В AGM в багажнике (питание ЭБУ)'
        }
      }
    ],
    note: {
      en: 'Brushless hybrid motor-generators remove classic starter/alternator failures entirely.',
      de: 'Bürstenlose Hybrid-E-Motoren schließen klassische Anlasser- und Lichtmaschinendefekte komplett aus.',
      ru: 'Бесщёточные электромоторы полностью исключают поломки классического стартера и генератора.'
    }
  },
  '@starterStandard12v': {
    specs: [
      {
        k: 'startingSystem',
        v: {
          en: '12V Electric Pinion Starter Motor',
          de: '12V-Elektro-Anlasser',
          ru: 'Классический стартер 12В'
        }
      },
      {
        k: 'chargingSystem',
        v: {
          en: 'Belt-Driven 12V Alternator',
          de: 'Riemengetriebene 12V-Lichtmaschine',
          ru: 'Ременной генератор 12В'
        }
      },
      {
        k: 'auxBattery',
        v: {
          en: 'Standard Engine-Bay 12V Lead-Acid / EFB',
          de: 'Standard 12V-Starterbatterie (Motorraum)',
          ru: 'Стандартная 12В АКБ под капотом'
        }
      }
    ],
    note: {
      en: 'Proven standard 12V starter and alternator hardware — reliable everyday service life and affordable to replace if worn.',
      de: 'Bewährte Standard-12V-Komponenten — solide Lebensdauer und im Verschleißfall günstig zu ersetzen.',
      ru: 'Проверенные стандартные узлы 12В — хороший ресурс и недорогая замена при износе.'
    }
  },
  '@elecSimpleEps': {
    specs: [
      {
        k: 'elecArch',
        v: {
          en: 'Conservative CAN-Bus · Dedicated Physical Controls',
          de: 'Konservativer CAN-Bus · Echte Bedienmodule',
          ru: 'Простая шина CAN · отдельные физические блоки'
        }
      },
      {
        k: 'powerSteering',
        v: {
          en: 'Electric Power Steering (EPS · No Hydraulic Leaks)',
          de: 'Elektrische Servolenkung (EPS · Keine Hydraulik)',
          ru: 'Электроусилитель руля (ЭУР · без жидкости)'
        }
      },
      {
        k: 'highRiskModules',
        v: {
          en: 'None (No Air Suspension or Complex Active Dampers)',
          de: 'Keine (Kein Luftfahrwerk / Komplexe Dämpfer)',
          ru: 'Нет (без пневмоподвески и сложных блоков)'
        }
      }
    ],
    note: {
      en: 'Straightforward wiring and conservative sensor architecture keep random warning lights rare as the car ages.',
      de: 'Übersichtliche Elektrik und konservative Sensorik sorgen für wenige Fehlermeldungen im Alter.',
      ru: 'Простая проводка и консервативная электроника редко беспокоят ложными ошибками с возрастом.'
    }
  },
  '@controlsPhys': {
    specs: [
      {
        k: 'climateUi',
        v: {
          en: '✓ Dedicated Physical Buttons & Dials',
          de: '✓ Echte Tasten & Drehregler (Klima/Audio)',
          ru: '✓ Отдельные физические кнопки и крутилки'
        }
      }
    ],
    note: {
      en: 'Eyes-free climate and audio operation without digging through laggy touchscreens.',
      de: 'Blind bedienbare Klima- und Audio-Tasten ohne Ablenkung durch verschachtelte Touchmenüs.',
      ru: 'Удобное управление климатом и аудио вслепую без отвлечения на сенсорные меню.'
    }
  },
  '@towingDynamic': {
    specs: [
      {
        k: 'towingCap',
        v: '{specs.towingBraked}'
      }
    ],
    note: {
      en: 'Braked trailer capacity depends on powertrain cooling and transmission torque limits.',
      de: 'Gebremste Anhängelast richtet sich nach Kühlleistung und Getriebe-Auslegung der jeweiligen Motorisierung.',
      ru: 'Допустимая масса прицепа зависит от системы охлаждения и конструкции трансмиссии версии.'
    }
  },
  '@sprintDynamic': {
    specs: [
      {
        k: 'sprintTime',
        v: '{specs.sprint0100}'
      },
      {
        k: 'engineOutput',
        v: '{car.hp}'
      }
    ],
    note: {
      en: 'Measured 0–100 km/h sprint for this engine variant; everyday responsiveness also depends on gearing.',
      de: 'Werks-Sprintwert 0–100 km/h dieser Motorisierung; gefühlter Antritt hängt zusätzlich von der Übersetzung ab.',
      ru: 'Паспортный разгон 0–100 км/ч данной версии; реальная живость зависит также от настроек КПП.'
    }
  },
  '@vmaxDynamic': {
    specs: [
      {
        k: 'topSpeedVal',
        v: '{specs.topSpeed}'
      }
    ],
    note: {
      en: 'Higher top speed reflects taller highway gearing and calmer cruising revs at 130 km/h.',
      de: 'Höhere Höchstgeschwindigkeit steht meist für entspanntere Drehzahlreserven bei 130 km/h Richtgeschwindigkeit.',
      ru: 'Более высокая максимальная скорость обычно означает спокойные обороты и запас мощности на трассе.'
    }
  },
  '@torqueDynamic': {
    specs: [
      {
        k: 'torqueVal',
        v: '{specs.peakTorque}'
      }
    ],
    note: {
      en: 'Peak torque and delivery rpm govern how effortlessly the car pulls away from low speeds.',
      de: 'Maximales Drehmoment und Drehzahlpunkt bestimmen, wie mühelos der Wagen aus niedrigen Drehzahlen anzieht.',
      ru: 'Пиковый момент и обороты его полки определяют, насколько легко машина ускоряется с малых скоростей.'
    }
  },
  '@passingDynamic': {
    specs: [
      {
        k: 'elasticityFeel',
        v: '{specs.passingPunch}'
      }
    ],
    note: {
      en: 'Shows whether highway overtaking happens effortlessly in-gear or rewards a quick downshift.',
      de: 'Zeigt, ob Überholmanöver souverän im hohen Gang gelingen oder ein gezieltes Herunterschalten erfordern.',
      ru: 'Показывает, хватает ли тяги на обгоне без переключений или мотор любит пониженную передачу.'
    }
  },
  '@tractionFwdOpen': {
    specs: [
      {
        k: 'tractionSys',
        v: {
          en: 'FWD · Open Differential + Electronic Stability (ESP)',
          de: 'Frontantrieb · Offenes Differenzial + ESP',
          ru: 'Передний привод · Свободный дифф. + ESP'
        }
      }
    ],
    note: {
      en: 'Predictable wet and winter grip with gentle, safe understeer at the limit.',
      de: 'Gutmütige Traktion bei Nässe und Winter mit sicherem, berechenbarem Untersteuern im Grenzbereich.',
      ru: 'Предсказуемое поведение в дождь и снег с безопасной недостаточной поворачиваемостью на пределе.'
    }
  }
};
