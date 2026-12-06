// AutoDuel Spec Dossier Presets (Part 2)
Object.assign(SPEC_DOSSIER_PRESETS, {
  '@brakingDistDynamic': {
    specs: [
      {
        k: 'stopDist',
        v: '{specs.braking1000}'
      }
    ],
    note: {
      en: 'Warm emergency stopping distance on quality tyres — solid, consistent road-car performance.',
      de: 'Vollbremsweg aus 100 km/h auf guten Reifen — verlässliches, standfestes Alltags-Niveau.',
      ru: 'Тормозной путь со 100 км/ч на качественных шинах — стабильный и предсказуемый результат.'
    }
  },
  '@brakeSetupRegen': {
    specs: [
      {
        k: 'discHardware',
        v: {
          en: 'Regenerative E-Motor Braking + 4× Disc Brakes',
          de: 'Rekuperation (E-Motor) + 4× Scheibenbremsen',
          ru: 'Рекуперация электромотором + 4× дисковые тормоза'
        }
      }
    ],
    note: {
      en: 'Electric regeneration handles most daily slowing, often doubling brake-pad life past 100,000+ km.',
      de: 'Rekuperation übernimmt den Großteil der Alltagsbremsungen — Bremsbeläge halten oft über 100.000+ km.',
      ru: 'Рекуперация берёт на себя основное замедление, часто удваивая ресурс колодок свыше 100 000 км.'
    }
  },
  '@brakeSetupDiscs4': {
    specs: [
      {
        k: 'discHardware',
        v: {
          en: 'Ventilated Front Discs + Solid Rear Discs (ABS/EBD)',
          de: 'Innenbelüftete Scheiben vorn + Scheiben hinten (ABS/EBD)',
          ru: 'Вентилируемые диски спереди + диски сзади (ABS/EBD)'
        }
      }
    ],
    note: {
      en: 'Clean pedal modulation and straightforward, affordable disc/pad replacements.',
      de: 'Gut dosierbares Bremspedal sowie unkomplizierter, günstiger Scheiben- und Belagwechsel.',
      ru: 'Информативная педаль тормоза и недорогая замена дисков и колодок.'
    }
  },
  '@fuelDynamic': {
    specs: [
      {
        k: 'realFuelVal',
        v: '{specs.realWorldFuel}'
      }
    ],
    note: {
      en: 'Realistic mixed everyday consumption across city, country roads, and highway cruising.',
      de: 'Realistischer Praxisverbrauch im Mix aus Stadt, Landstraße und Autobahn.',
      ru: 'Реальный смешанный расход топлива в повседневном цикле город/трасса.'
    }
  },
  '@tankDynamic': {
    specs: [
      {
        k: 'tankRangeVal',
        v: '{specs.tankRange}'
      }
    ],
    note: {
      en: 'Practical distance per fill-up before reserve under normal everyday driving.',
      de: 'Praxisnahe Reichweite pro Tankfüllung bei normaler Alltagsfahrweise.',
      ru: 'Реальный запас хода на одном баке при обычной повседневной езде.'
    }
  },
  '@euroDynamic': {
    specs: [
      {
        k: 'emissionsClass',
        v: '{specs.euroNorm}'
      }
    ],
    note: {
      en: 'Determines urban low-emission zone access and future regulatory peace of mind.',
      de: 'Relevant für grüne Umweltplakette, Innenstadt-Umweltzonen und langfristige Planungssicherheit.',
      ru: 'Определяет допуск в экологические зоны городов и перспективные ограничения.'
    }
  },
  '@taxInsDynamic': {
    specs: [
      {
        k: 'taxInsTier',
        v: '{specs.taxInsurance}'
      }
    ],
    note: {
      en: 'Combined annual road tax and typical insurance burden relative to similar used cars.',
      de: 'Kombiniertes Jahresniveau für Steuer & Versicherung im Vergleich zu ähnlichen Gebrauchtwagen.',
      ru: 'Совокупный уровень ежегодных расходов на налог и страховку относительно класса.'
    }
  },
  '@timingDynamic': {
    specs: [
      {
        k: 'timingSystem',
        v: '{specs.timingDrive}'
      }
    ],
    note: {
      en: 'Check timing drive above: belt-driven engines need scheduled kit replacement (typically 120–210k km / 8–10 yrs), while chain-driven units depend on regular 10–15k km oil changes.',
      de: 'Steuerungsart oben beachten: Zahnriemen-Motoren benötigen planmäßige Wechsel (meist 120–210 Tkm / 8–10 Jahre), Steuerketten brauchen konsequente 10–15 Tkm Ölwechsel.',
      ru: 'Учитывайте тип привода ГРМ выше: ременные моторы требуют плановой замены комплекта (120–210 тыс. км / 8–10 лет), а цепные зависят от частой замены масла каждые 10–15 тыс. км.'
    }
  },
  '@serviceDynamic': {
    specs: [
      {
        k: 'serviceLevel',
        v: '{specs.serviceWear}'
      }
    ],
    note: {
      en: 'Open the 15-Year / 250,000 km Service & Repair Guide below for model-specific maintenance and known weak spots.',
      de: 'Öffne den 15-Jahre / 250.000 km Wartungs- & Reparaturplan unten für modellspezifische Arbeiten und bekannte Schwachstellen.',
      ru: 'Откройте план обслуживания и ремонтов (15 лет / 250 000 км) ниже — там собраны специфические работы и слабые места.'
    }
  },
  '@retentionDynamic': {
    specs: [
      {
        k: 'retainedVal',
        v: '{price.retainedPct}'
      },
      {
        k: 'annualLossVal',
        v: '{price.annualLoss}'
      }
    ],
    note: {
      en: 'Stronger value retention directly reduces your real net cost over 3–5 years of ownership.',
      de: 'Hoher Werterhalt senkt deine realen Gesamtkosten über 3–5 Jahre Haltedauer spürbar.',
      ru: 'Высокая сохранность стоимости напрямую снижает реальные потери за 3–5 лет владения.'
    }
  },
  '@demandDynamic': {
    specs: [
      {
        k: 'marketLiquidity',
        v: '{specs.resaleDemand}'
      },
      {
        k: 'resaleOutlook',
        v: '{price.outlook}'
      }
    ],
    note: {
      en: 'Reflects how quickly well-maintained examples find buyers when you resell.',
      de: 'Zeigt, wie zügig gepflegte Exemplare beim Weiterverkauf wieder einen Käufer finden.',
      ru: 'Показывает, насколько быстро ухоженные экземпляры продаются на вторичном рынке.'
    }
  },
  '@hybridIma': {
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
          en: '1× Thin DC Brushless IMA Assist (10 kW / 78 Nm)',
          de: '1× IMA-E-Motor zwischen Motor & Getriebe (10 kW / 78 Nm)',
          ru: '1× электромотор IMA (10 кВт / 78 Н·м)'
        }
      },
      {
        k: 'hybridBattery',
        v: {
          en: '0.6 kWh NiMH (100.8 V · Under Boot Floor)',
          de: '0,6 kWh NiMH (100,8 V · Unter Kofferraumboden)',
          ru: '0.6 кВт·ч NiMH (100.8 В · под полом багажника)'
        }
      }
    ],
    note: {
      en: 'Simple parallel mild-hybrid assist; car still drives normally on the petrol engine even if the IMA pack ages.',
      de: 'Simpler Parallel-Hybrid; selbst bei gealtertem Akku bleibt der Benziner voll fahrbereit.',
      ru: 'Простая параллельная схема IMA — машина остаётся на ходу на бензине даже при старении батареи.'
    }
  },
  '@turboHotHatch': {
    specs: [
      {
        k: 'forcedInduction',
        v: {
          en: 'High-Output Twin-Scroll Exhaust Turbocharger',
          de: 'Hochleistungs-Twin-Scroll-Abgasturbolader',
          ru: 'Высокопроизводительная турбина Twin-Scroll'
        }
      },
      {
        k: 'boostCooling',
        v: {
          en: 'Large Front-Mount Air-to-Air Intercooler',
          de: 'Großer Front-Ladeluftkühler',
          ru: 'Крупный фронтальный интеркулер'
        }
      }
    ],
    note: {
      en: 'Engineered for high boost and track heat — demands strict 10,000 km full-synthetic oil changes and cool-down laps.',
      de: 'Ausgelegt für hohen Ladedruck — verlangt strikte 10.000-km-Ölwechsel und konsequentes Warm-/Kaltfahren.',
      ru: 'Рассчитана на высокое давление наддува — обязательна замена масла раз в 10 тыс. км и бережное охлаждение.'
    }
  },
  '@gbManual5Honda': {
    specs: [
      {
        k: 'architecture',
        v: {
          en: 'Honda 5-Speed Synchronized Manual',
          de: 'Honda 5-Gang-Schaltgetriebe',
          ru: '5-ст. МКПП Honda'
        }
      },
      {
        k: 'gearsStages',
        v: {
          en: '5 Forward + Reverse',
          de: '5 Vorwärtsgänge + Rückwärtsgang',
          ru: '5 передач вперёд + задняя'
        }
      },
      {
        k: 'fluidService',
        v: {
          en: 'Honda MTF-3 (~1.5 L · ~100,000 km)',
          de: 'Honda MTF-3 (~1,5 L · ~100.000 km)',
          ru: 'Honda MTF-3 (~1.5 л · ~100 000 км)'
        }
      }
    ],
    note: {
      en: 'Light, crisp urban gearbox; check input-shaft bearing noise on high-mileage Jazz examples.',
      de: 'Leichtgängiges Stadtgetriebe; bei hohen Laufleistungen auf ruhiges Getriebeeingangslager achten.',
      ru: 'Лёгкая и чёткая коробка; на больших пробегах проверяйте шум подшипника первичного вала.'
    }
  },
  '@gbCvtHonda': {
    specs: [
      {
        k: 'architecture',
        v: {
          en: 'Honda Steel-Belt CVT Automatic',
          de: 'Honda Schubgliederband-CVT-Automatik',
          ru: 'Вариатор Honda CVT со стальным ремнём'
        }
      },
      {
        k: 'gearsStages',
        v: {
          en: 'Continuously Variable (Stepless)',
          de: 'Stufenlos variabel',
          ru: 'Бесступенчатый'
        }
      },
      {
        k: 'fluidService',
        v: {
          en: 'Honda HMMF / CVTF (~3.2 L · Strictly @ 40,000 km)',
          de: 'Honda HMMF / CVTF (~3,2 L · Strikt alle 40.000 km)',
          ru: 'Honda HMMF / CVTF (~3.2 л · строго раз в 40 000 км)'
        }
      }
    ],
    note: {
      en: 'Smooth and durable in city driving when CVT fluid is changed strictly every 40,000 km.',
      de: 'Sanft und langlebig im Stadtverkehr, solange das CVT-Öl strikt alle 40.000 km gewechselt wird.',
      ru: 'Плавный и надёжный в городе при строгой замене масла каждые 40 000 км.'
    }
  },
  '@gbManual6Ford': {
    specs: [
      {
        k: 'architecture',
        v: {
          en: 'Ford / Getrag 6-Speed Manual (MMT6 / M66)',
          de: 'Ford / Getrag 6-Gang-Schaltgetriebe (MMT6 / M66)',
          ru: '6-ст. МКПП Ford / Getrag (MMT6 / M66)'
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
          en: '75W FE Gear Oil (~2.0 L · ~120,000 km)',
          de: '75W FE Getriebeöl (~2,0 L · ~120.000 km)',
          ru: 'Масло 75W FE (~2.0 л · ~120 000 км)'
        }
      }
    ],
    note: {
      en: 'Sturdy manual box well matched to highway torque — noticeably safer long-term than Ford PowerShift DCT.',
      de: 'Robustes Schaltgetriebe für hohe Drehmomente — langfristig deutlich risikoärmer als das PowerShift-DKG.',
      ru: 'Крепкая механика — гораздо надёжнее и дешевле в эксплуатации, чем робот PowerShift.'
    }
  },
  '@gbManual5Ford': {
    specs: [
      {
        k: 'architecture',
        v: {
          en: 'Ford 5-Speed Manual (IB5 / MTX-75)',
          de: 'Ford 5-Gang-Schaltgetriebe (IB5 / MTX-75)',
          ru: '5-ст. МКПП Ford (IB5 / MTX-75)'
        }
      },
      {
        k: 'gearsStages',
        v: {
          en: '5 Forward + Reverse',
          de: '5 Vorwärtsgänge + Rückwärtsgang',
          ru: '5 передач вперёд + задняя'
        }
      },
      {
        k: 'fluidService',
        v: {
          en: '75W-90 Gear Oil (~2.0 L · ~120,000 km)',
          de: '75W-90 Getriebeöl (~2,0 L · ~120.000 km)',
          ru: 'Масло 75W-90 (~2.0 л · ~120 000 км)'
        }
      }
    ],
    note: {
      en: 'Simple, proven 5-speed manual with low repair costs and easy parts availability.',
      de: 'Schlichtes, bewährtes 5-Gang-Getriebe mit günstigen Ersatzteilen und geringem Defektrisiko.',
      ru: 'Простая и проверенная 5-ступенчатая механика с недорогими запчастями.'
    }
  },
  '@gbAuto6Ford': {
    specs: [
      {
        k: 'architecture',
        v: {
          en: 'Aisin 6-Speed Hydraulic Torque-Converter Auto (TF-80SC)',
          de: 'Aisin 6-Gang-Wandlerautomatik (TF-80SC)',
          ru: '6-ст. классический автомат Aisin (TF-80SC)'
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
          en: 'ATF (~7.0 L · Advised @ 60–80,000 km)',
          de: 'ATF (~7,0 L · Empfohlen alle 60–80.000 km)',
          ru: 'ATF (~7.0 л · рек. раз в 60–80 тыс. км)'
        }
      }
    ],
    note: {
      en: 'Classic Japanese Aisin torque-converter automatic — far more durable in traffic than dual-clutch units.',
      de: 'Klassische japanische Aisin-Wandlerautomatik — im Stop-and-Go deutlich robuster als Doppelkuppler.',
      ru: 'Классический японский автомат Aisin — намного выносливее в пробках, чем роботы.'
    }
  },
  '@gbManual6Psa': {
    specs: [
      {
        k: 'architecture',
        v: {
          en: 'Reinforced 6-Speed Manual (MCM) + Torsen LSD',
          de: 'Verstärktes 6-Gang-Schaltgetriebe (MCM) + Torsen-Sperre',
          ru: 'Усиленная 6-ст. МКПП (MCM) + блокировка Torsen'
        }
      },
      {
        k: 'gearsStages',
        v: {
          en: '6 Forward + Reverse (Close-Ratio)',
          de: '6 Vorwärtsgänge + Rückwärtsgang (Kurz übersetzt)',
          ru: '6 сближенных передач + задняя'
        }
      },
      {
        k: 'fluidService',
        v: {
          en: '75W-80 Gear Oil (~2.1 L · ~60,000 km)',
          de: '75W-80 Getriebeöl (~2,1 L · ~60.000 km)',
          ru: 'Масло 75W-80 (~2.1 л · ~60 000 км)'
        }
      }
    ],
    note: {
      en: 'Reinforced shafts and integrated Torsen differential built specifically for 263 HP GTi duty.',
      de: 'Verstärkte Wellen und integriertes Torsen-Differenzial speziell für 263 PS GTi-Belastung.',
      ru: 'Усиленные валы и встроенный дифференциал Torsen рассчитаны на 263 л.с.'
    }
  },
  '@clutchTorqueConv': {
    specs: [
      {
        k: 'clutchType',
        v: {
          en: 'Hydraulic Torque Converter (✕ No Dry Friction Clutch)',
          de: 'Hydraulischer Drehmomentwandler (✕ Keine Trockenkupplung)',
          ru: 'Гидротрансформатор (✕ Без сухого сцепления)'
        }
      },
      {
        k: 'flywheel',
        v: {
          en: 'Flexplate (✕ No Dual-Mass Flywheel)',
          de: 'Mitnehmerscheibe (✕ Kein ZMS)',
          ru: 'Ведущий диск (✕ Без ДММ)'
        }
      },
      {
        k: 'lifespan',
        v: {
          en: '250,000+ km with periodic ATF refreshes',
          de: '250.000+ km bei regelmäßigem ATF-Wechsel',
          ru: '250 000+ км при регулярной замене ATF'
        }
      }
    ],
    note: {
      en: 'Smooth stop-and-go launches with zero dry-clutch wear or DMF rattle.',
      de: 'Sanftes Anfahren im Stau ohne Trockenkupplungs-Verschleiß oder ZMS-Rasseln.',
      ru: 'Плавный старт в пробках без износа сухого сцепления и стуков маховика.'
    }
  },
  '@driveAwdDualPump': {
    specs: [
      {
        k: 'driveLayout',
        v: {
          en: 'On-Demand All-Wheel Drive (Honda Dual-Pump)',
          de: 'Zuschaltbarer Allradantrieb (Honda Dual-Pump)',
          ru: 'Подключаемый полный привод (Honda Dual-Pump)'
        }
      },
      {
        k: 'diffAxles',
        v: {
          en: 'Mechanical Dual-Pump Rear Coupling · 4× Half-Shafts',
          de: 'Mechanische Dual-Pump-Hinterachskupplung · 4× Wellen',
          ru: 'Механическая муфта Dual-Pump · 4 привода'
        }
      }
    ],
    note: {
      en: 'Simple mechanical AWD with no fragile electronics — change rear DPSF fluid every 60,000 km to keep it silent.',
      de: 'Simpler mechanischer Allrad ohne anfällige Elektronik — Hinterachsöl (DPSF) alle 60.000 km wechseln.',
      ru: 'Простой механический полный привод — меняйте масло DPSF в редукторе раз в 60 тыс. км.'
    }
  },
  '@driveFwdLsd': {
    specs: [
      {
        k: 'driveLayout',
        v: {
          en: 'Front-Wheel Drive (Performance Geometry)',
          de: 'Frontantrieb (Performance-Vorderachse)',
          ru: 'Передний привод (спортивная геометрия)'
        }
      },
      {
        k: 'diffAxles',
        v: {
          en: '✓ Mechanical Helical / Torsen Limited-Slip Diff',
          de: '✓ Mechanisches Torsen-Sperrdifferenzial',
          ru: '✓ Механическая блокировка дифференциала (LSD)'
        }
      }
    ],
    note: {
      en: 'Pure mechanical gear-type LSD requires zero clutch-pack rebuilds and transforms corner-exit traction.',
      de: 'Rein mechanische Torsen-Sperre arbeitet verschleißarm und bringt hohe Leistung sauber auf den Asphalt.',
      ru: 'Чисто механическая блокировка не требует замены фрикционов и отлично реализует мощность.'
    }
  },
  '@suspDoubleWishbone': {
    specs: [
      {
        k: 'frontAxle',
        v: {
          en: 'Double-Wishbone Independent Front',
          de: 'Doppelquerlenker-Vorderachse',
          ru: 'Двухрычажная независимая спереди'
        }
      },
      {
        k: 'rearAxle',
        v: {
          en: 'Multi-Link Independent Rear',
          de: 'Mehrlenker-Hinterachse',
          ru: 'Многорычажная независимая сзади'
        }
      },
      {
        k: 'wearComplexity',
        v: {
          en: 'Medium–High (Premium Alignment & Bushings)',
          de: 'Mittel–Hoch (Mehr Lenker & Buchsen)',
          ru: 'Средне-высокая (больше рычагов и сайлентблоков)'
        }
      }
    ],
    note: {
      en: 'BMW-rivaling double-wishbone chassis delivers superb composure; upper ball joints & bushings age normally past 160k km.',
      de: 'Hochwertiges Doppelquerlenker-Fahrwerk mit top Stabilität; obere Traggelenke & Buchsen ab 160tkm prüfen.',
      ru: 'Породистая двухрычажная подвеска дарит отличную управляемость; шаровые и сайлентблоки планово проверяются после 160 тыс. км.'
    }
  },
  '@suspSportHotHatch': {
    specs: [
      {
        k: 'frontAxle',
        v: {
          en: 'Reinforced Performance Front Struts + Heavy Stabilizer',
          de: 'Verstärktes Sportfahrwerk vorn + dicker Stabilisator',
          ru: 'Усиленная спортподвеска спереди + мощный стабилизатор'
        }
      },
      {
        k: 'rearAxle',
        v: {
          en: 'Stiffened Performance Rear Axle + Sport Dampers',
          de: 'Abgestimmtes Sportfahrwerk hinten + Sportdämpfer',
          ru: 'Жёсткая задняя ось + спортивные амортизаторы'
        }
      },
      {
        k: 'wearComplexity',
        v: {
          en: 'Medium (Higher Tyre & Damper Load)',
          de: 'Mittel (Höhere Belastung für Reifen & Dämpfer)',
          ru: 'Средняя (повышенная нагрузка на шины и амортизаторы)'
        }
      }
    ],
    note: {
      en: 'Track-capable sport suspension stays tight and predictable; inspect front ball joints and damper leaks on driven examples.',
      de: 'Präzises Sportfahrwerk mit hoher Kurvenstabilität; bei sportlich gefahrenen Exemplaren Dämpfer & Lager prüfen.',
      ru: 'Точная спортподвеска для активной езды; на динамичных авто проверяйте амортизаторы и шаровые.'
    }
  },
  '@tractionFwdLsd': {
    specs: [
      {
        k: 'tractionSys',
        v: {
          en: 'FWD · ✓ Mechanical Torsen / Helical LSD + Sport ESP',
          de: 'Frontantrieb · ✓ Mechanische Differenzialsperre + Sport-ESP',
          ru: 'Передний привод · ✓ Механическая блокировка LSD + Sport ESP'
        }
      }
    ],
    note: {
      en: 'Pulls cleanly out of tight apexes under full throttle with minimal torque steer.',
      de: 'Zieht unter Volllast sauber aus engen Kurven ohne störendes Zerren in der Lenkung.',
      ru: 'Уверенно вытягивает из поворотов под полным газом с минимальной пробуксовкой.'
    }
  },
  '@tractionAwd': {
    specs: [
      {
        k: 'tractionSys',
        v: {
          en: 'All-Wheel Drive (On-Demand) + Electronic Stability (ESP)',
          de: 'Allradantrieb (Zuschaltbar) + ESP',
          ru: 'Полный привод (подключаемый) + ESP'
        }
      }
    ],
    note: {
      en: 'Confident traction on wet, snowy, or gravel roads and when pulling trailers.',
      de: 'Sichere Traktion bei Nässe, Schnee, Schotter und im Anhängerbetrieb.',
      ru: 'Уверенный зацеп в дождь, снег, на грунтовке и при буксировке прицепа.'
    }
  },
  '@brakeSetupPerf': {
    specs: [
      {
        k: 'discHardware',
        v: {
          en: 'Large Ventilated Front Discs (350–380 mm) + 4-Piston Fixed Calipers',
          de: 'Große Sport-Bremsscheiben (350–380 mm) + 4-Kolben-Festsättel',
          ru: 'Крупные спорт-диски (350–380 мм) + 4-поршневые суппорты'
        }
      }
    ],
    note: {
      en: 'Immense stopping power and fade resistance; replacement two-piece front discs are noticeably pricier than standard hatches.',
      de: 'Enorme Verzögerung und Fading-Resistenz; Ersatz-Bremsscheiben vorn sind spürbar teurer als bei Serienmodellen.',
      ru: 'Мощнейшее замедление и стойкость к перегреву, но передние составные диски заметно дороже обычных.'
    }
  }
});
