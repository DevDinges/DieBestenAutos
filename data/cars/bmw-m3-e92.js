// AutoDuel Vehicle Data — bmw-m3-e92
registerAutoDuelVehicle({
  roster: {
    id: 'bmw-m3-e92',
    number: '29',
    carType: 'coupe',
    gridOrder: 29,
    gridLabel: 'BMW M3 (E92)',
    yearMake: '2007-2013 BMW',
    shortTitle: 'M3 (E92)',
    fullName: '2007-2013 BMW M3 (E92)',
    rarityClass: 'rarity-legendary',
    rarityLabel: { en: 'V8 ICON', de: 'V8-IKONE', ru: 'ЛЕГЕНДА V8' },
    drivetrain: 'RWD',
    image: 'assets/bmw-m3-e92.webp',
    defaultEngineId: '4.0-v8-s65',
    productionSite: {
      country: 'DE',
      en: 'Germany (Regensburg)',
      de: 'Deutschland (Regensburg)',
      ru: 'Германия (Регенсбург)'
    },

    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspSport',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecMod',
      rideTuning: {
        en: 'Firm M Chassis (Adaptive EDC Opt.)',
        de: 'Straffes M-Fahrwerk (EDC optional)',
        ru: 'Плотная M-подвеска (EDC опция)'
      },
      highwayNoise: {
        en: '~72 dB · Raw V8 Soundtrack',
        de: '~72 dB · Markanter V8-Klang',
        ru: '~72 дБ · Выраженный звук V8'
      },
      cabinMaterials: {
        en: 'Novillo Leather · Driver-Focused M Cockpit',
        de: 'Novillo-Leder · M-Fahrer-Cockpit',
        ru: 'Кожа Novillo · Спортивный M-кокпит'
      },
      controls: '@physButtons',
      turningCircle: '11.7 m',
      visibility: {
        en: 'Low Seating · Power-Dome · Wide Haunches',
        de: 'Tiefe Sitze · Powerdome · Breite Schultern',
        ru: 'Низкая посадка · Горб капота · Широкая корма'
      },
      euroNcap: '★★★★★ (2005)',
      safetyTech: {
        en: '✓ M Dynamic Mode · ✓ 6 Airbags · ✓ ISOFIX',
        de: '✓ M Dynamic Mode · ✓ 6 Airbags · ✓ ISOFIX',
        ru: '✓ M Dynamic Mode · ✓ 6 подушек · ✓ ISOFIX'
      },
      rearRoom: {
        en: '2+2 Coupe Bench (Average Adults Only)',
        de: '2+2-Coupé-Fond (Für kurze Strecken)',
        ru: 'Купе 2+2 (для невысоких пассажиров)'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · 2-Door Folding Entry',
        de: '✓ 2× ISOFIX · 2-Türer-Einstieg',
        ru: '✓ 2× ISOFIX · Доступ через 2 двери'
      },
      bootVolume: '430 L',
      seatUtility: {
        en: '60/40 Split-Fold Rear Seat (GTS Fixed)',
        de: '60/40 klappbare Rückbank (GTS ohne)',
        ru: 'Складная спинка 60/40 (в GTS нет)'
      },
      payloadRoof: '425 kg · ✕ 0 kg Roof (CFRP)',
      gearbox: '@dsg7Wet',
      clutchDmf: '@dualClutchWet',
      driveline: 'RWD · Variable M LSD (0–100%)',
      chassisFeel: {
        en: 'Hydraulic M Steering · Wide Track',
        de: 'Hydraulische M-Lenkung · Breite Spur',
        ru: 'Гидравлический M-руль · Широкая колея'
      },
      tractionDiff: {
        en: 'RWD · Variable M Differential Lock',
        de: 'Heckantrieb · Variable M-Differenzialsperre',
        ru: 'Задний привод · Самоблок M Differential'
      },
      braking1000: '~34.2 m',
      brakeSetup: {
        en: '360 mm Cross-Drilled Front · 350 mm Rear',
        de: '360 mm gelochte Scheiben vorn · 350 mm hinten',
        ru: '360 мм перфор. спереди · 350 мм сзади'
      },
      valueRetention: '@retVeryHigh',
      resaleDemand: '@demNiche'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Getrag 7DCI600 7-Speed Wet Dual-Clutch (M DKG)', de: 'Getrag 7DCI600 7-Gang Nass-Doppelkupplung (M DKG)', ru: '7-ст. мокрый робот Getrag 7DCI600 (M DKG)' } },
            { k: 'gearsStages', v: { en: '7 Forward + Reverse (Drivelogic)', de: '7 Vorwärts + Rückwärts (Drivelogic)', ru: '7 вперёд + задняя (Drivelogic)' } },
            { k: 'fluidService', v: { en: 'Pentosin FFL-4 (~8.5 L · Every 60–80,000 km)', de: 'Pentosin FFL-4 (~8,5 L · alle 60–80.000 km)', ru: 'Pentosin FFL-4 (~8,5 л · раз в 60–80 тыс. км)' } }
          ],
          note: {
            en: 'Lightning-fast motorsport shifts matched to the 8,400 rpm V8; watch oil pan and side gasket weeping on aging cars.',
            de: 'Blitzschnelle Schaltwechsel passend zum 8.400/min-V8; Ölwanne und Seitendichtung auf Schwitzen prüfen.',
            ru: 'Молниеносные переключения под V8 (8 400 об/мин); следите за запотеванием поддона и боковой крышки.'
          }
        },
        clutchDmf: '@dualClutchWet',
        driveline: {
          specs: [
            { k: 'driveLayout', v: { en: 'Rear-Wheel Drive (Longitudinal M Layout)', de: 'Hinterradantrieb (M-Längslayout)', ru: 'Задний привод (продольное M-шасси)' } },
            { k: 'diffAxles', v: { en: 'Variable M Viscous-Locked LSD (0–100%)', de: 'Variable M-Differenzialsperre (0–100 %)', ru: 'Самоблокирующийся M-дифференциал (0–100%)' } }
          ],
          note: {
            en: 'Bespoke M rear subframe and locking diff; change diff fluid every 60,000 km to keep locks quiet.',
            de: 'Eigenständige M-Hinterachse mit Sperrdifferenzial — Sperröl alle 60.000 km wechseln.',
            ru: 'Усиленный M-подрамник и самоблок — меняйте масло в редукторе раз в 60 тыс. км.'
          }
        }
      },
      buildQualityRust: {
        rustProtection: {
          specs: [
            { k: 'bodyProtection', v: { en: 'Galvanized Steel + Alu Front Fenders & CFRP Roof', de: 'Verzinkter Stahl + Alu-Kotflügel & Carbon-Dach', ru: 'Оцинкованный кузов + алюм. крылья и карбон-крыша' } },
            { k: 'underbody', v: { en: 'Full Aero Undertrays · Inspect Diff Mounts', de: 'Aero-Unterboden · Diff-Lager prüfen', ru: 'Аэро-защита днища · осмотр опор редуктора' } },
            { k: 'rustWarranty', v: { en: '12 Years (Factory Perforation)', de: '12 Jahre (Werks-Durchrostungsgarantie)', ru: '12 лет (от сквозной коррозии)' } }
          ],
          note: {
            en: 'Most M3s are garage-kept, but inspect front bumper chin scrapes and clearcoat peeling on the exposed carbon roof.',
            de: 'Meist gepflegte Garagenwagen; trotzdem Frontlippe und Klarlack auf dem Sichtcarbon-Dach prüfen.',
            ru: 'Обычно гаражного хранения, но осмотрите нижнюю губу бампера и лак на карбоновой крыше.'
          }
        },
        suspensionWear: '@suspSportHotHatch'
      },
      electronicsReliability: {
        starterAlternator: '@starterStandard12v',
        electronicsRisk: {
          specs: [
            { k: 'elecArch', v: { en: 'CAN / MOST Optical Bus · M Drive + EDC', de: 'CAN- / MOST-Bus · M Drive + EDC', ru: 'Шина CAN / MOST · M Drive + EDC' } },
            { k: 'powerSteering', v: { en: 'Pure Hydraulic M Steering Rack', de: 'Rein hydraulische M-Servolenkung', ru: 'Классический гидроусилитель M' } },
            { k: 'highRiskModules', v: { en: 'Throttle Actuators ×2, FRM, EDC Dampers', de: '2× Drosselklappensteller, FRM, EDC-Dämpfer', ru: '2× актуатора дросселей, FRM, стойки EDC' } }
          ],
          note: {
            en: 'Dual electronic throttle actuators are a guaranteed wear item (upgraded rebuild kits fix them permanently).',
            de: 'Beide elektronischen Drosselklappensteller sind sichere Verschleißteile (überholte Sätze halten dauerhaft).',
            ru: 'Оба электронных актуатора дросселей — типичная болячка (усиленные ремкомплекты решают навсегда).'
          }
        }
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'M Aluminum Multi-Link (Optional 3-Mode EDC)', de: 'M-Alu-Mehrlenker (Optional 3-Stufen-EDC)', ru: 'Алюминиевая M-подвеска (опц. 3-реж. EDC)' } }],
          note: {
            en: 'Surprisingly supple in Comfort EDC mode for a 420 HP V8 coupe, tightening cleanly in Sport.',
            de: 'Im Komfort-EDC-Modus erstaunlich langstreckentauglich für ein 420-PS-V8-Coupé.',
            ru: 'В режиме Comfort EDC вполне комфортен для дальних поездок на 420-сильном V8.'
          }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~72 dB(A) at 130 km/h', de: '~72 dB(A) bei 130 km/h', ru: '~72 дБ(А) при 130 км/ч' } }],
          note: {
            en: 'Crisp V8 presence and wide 245/265 Michelin tyres create honest sports-coupe acoustics.',
            de: 'Markanter V8-Sound und breite 245/265-Bereifung sorgen für echte Sportwagen-Akustik.',
            ru: 'Сочный тембр V8 и широкие шины 245/265 создают настоящую атмосферу спорткупе.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Soft-Touch Dash · Carbon-Structure / Alu Trim', de: 'Soft-Touch-Cockpit · Carbon-Struktur / Alu', ru: 'Мягкая панель · Отделка карбон / алюминий' } },
            { k: 'seatUpholstery', v: { en: 'Novillo Leather M Sport Seats (Heated & Bolsters)', de: 'Novillo-Leder M-Sportsitze (Wangen verstellbar)', ru: 'Кожа Novillo с электроподкачкой боковин' } }
          ],
          note: {
            en: 'Ergonomic M steering wheel with shift lights inside the 8,400 rpm tachometer.',
            de: 'Dicke M-Lenkradkranz-Ergonomie mit integrierten Schaltblitz-LEDs im Drehzahlmesser.',
            ru: 'Фирменный толстый M-руль и светодиодные лампы отсечки прямо в тахометре.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '11.7 m' },
            { k: 'bodyDimensions', v: '4,615 × 1,804 mm' }
          ],
          note: {
            en: 'Wider M front track pushes the turning circle wider than the standard E90 sedan.',
            de: 'Breitere M-Spur vergrößert den Wendekreis leicht gegenüber der normalen Limousine.',
            ru: 'Расширенная M-колея делает разворот шире, чем у обычного седана E90.'
          }
        },
        visibility: {
          specs: [{ k: 'sightlines', v: { en: 'Hood Power-Dome · Wide Rear Pillars', de: 'Powerdome-Haube · Breite C-Säulen', ru: 'Горб капота · Широкие стойки' } }],
          note: {
            en: 'Front/rear PDC parking sensors protect the low carbon-friendly M front bumper.',
            de: 'PDC vorn und hinten schützt die tief liegende M-Frontschürze zuverlässig.',
            ru: 'Парктроники PDC спереди и сзади берегут низкий передний бампер.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2005)' },
            { k: 'airbagsCount', v: { en: '6 Airbags (Front, Side, Curtain)', de: '6 Airbags (Front, Seite, Kopf)', ru: '6 подушек безопасности' } }
          ],
          note: {
            en: 'Reinforced M3 shell shares the strong E9x crash cell.',
            de: 'Verstärkte M3-Struktur basiert auf der stabilen E9x-Sicherheitszelle.',
            ru: 'Усиленный кузов M3 сохраняет прочную силовую клетку E9x.'
          }
        },
        safetyTech: {
          specs: [{ k: 'activeAssists', v: { en: '✓ DSC / MDM · ✓ Brake Assist · ✓ Cornering Control', de: '✓ DSC / MDM · ✓ Bremsassistent · ✓ CBC', ru: '✓ DSC / MDM · ✓ CBC' } }],
          note: {
            en: 'M Dynamic Mode (MDM) allows controlled slip angles before intervening gently.',
            de: 'Der M Dynamic Mode (MDM) lässt kontrollierten Schlupf zu, bevor DSC sanft regelt.',
            ru: 'Режим MDM позволяет безопасно скользить на дуге до мягкого вмешательства электроники.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,761 mm' },
            { k: 'rearLegHead', v: { en: '2 Sculpted Rear Seats (Strict 4-Seater)', de: '2 ausgeformte Einzelsitze hinten', ru: '2 раздельных места сзади (строго 4-местный)' } }
          ],
          note: {
            en: 'More usable rear seats than a 911 or Mustang — average adults fit comfortably on short-to-medium trips.',
            de: 'Praxistauglicherer Fond als in vielen Konkurrenten — für zwei Erwachsene auf kürzeren Strecken absolut brauchbar.',
            ru: 'Сзади куда просторнее, чем в большинстве купе — двое взрослых помещаются на короткие поездки.'
          }
        },
        isofixEntry: {
          specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Front Seat Belt Presenters', de: '✓ 2× ISOFIX · Elektr. Gurtbringer vorn', ru: '✓ 2× ISOFIX · Податчики ремней спереди' } }],
          note: {
            en: 'Check electric seatbelt presenter arms in the 2-door coupe — a classic minor wear point.',
            de: 'Elektrische Gurtbringer im Coupé testen — ein typisches kleines Verschleißteil.',
            ru: 'Проверьте работу автоматических податчиков ремней безопасности.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '430 L (60/40 Fold Std. on M3)' }],
          note: {
            en: 'Generous 430 L trunk accommodates weekend luggage or track helmets with ease.',
            de: 'Großzügige 430 L Kofferraum bieten Platz für Wochenend-Gepäck oder Helm & Werkzeug.',
            ru: 'Вместительные 430 л легко вмещают багаж на выходные или экипировку для трека.'
          }
        },
        seatUtility: {
          specs: [{ k: 'foldingMech', v: { en: '60/40 Split-Fold (Deleted in M3 GTS)', de: '60/40 geteilt klappbar (im GTS entfallen)', ru: '60/40 складная (в GTS убрана)' } }],
          note: {
            en: 'Standard folding rear backrest boosts everyday grand-touring usability.',
            de: 'Die geteilt umklappbare Rückbank erhöht den Nutzwert im Alltag spürbar.',
            ru: 'Складная спинка делает купе практичным для дальних поездок.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '425 kg' },
            { k: 'roofLoad', v: '✕ 0 kg (CFRP Roof)' }
          ],
          note: {
            en: 'Exposed carbon-fiber roof carries zero roof-rack load rating (optional sunroof cars differ).',
            de: 'Das Carbon-Leichtbaudach ist nicht für Dachträger freigegeben (0 kg Dachlast).',
            ru: 'Карбоновая крыша не рассчитана на установку багажника (0 кг нагрузки).'
          }
        },
        towingBraked: {
          specs: [{ k: 'towingCap', v: '✕ 0 kg (No Towing Approved)' }],
          note: {
            en: 'Quad-exit exhaust and rear diffuser preclude factory trailer hitch approval.',
            de: 'Vierrohr-Auspuff und Heckdiffusor schließen eine Anhängerkupplung ab Werk aus.',
            ru: 'Компоновка диффузора и четырёхтрубного выхлопа исключает фаркоп.'
          }
        }
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [
            { k: 'kerbWeight', v: '1,655 kg (1,530 kg GTS)' },
            { k: 'handlingChar', v: { en: 'Wide Track · Razor-Sharp V8 Balance', de: 'Breite Spur · Messerscharfe Balance', ru: 'Широкая колея · Острейший баланс' } }
          ],
          note: {
            en: 'Widened M track, aluminum suspension arms, and 80% bespoke components separate the M3 sharply from a standard 3 Series.',
            de: 'Über 80 % eigenständige M-Komponenten trennen den M3 fahrdynamisch Welten vom normalen 3er.',
            ru: 'Свыше 80% оригинальных узлов M делают его совершенно другим автомобилем по сравнению с обычным E90/E92.'
          }
        },
        tractionDiff: {
          specs: [{ k: 'tractionSys', v: { en: 'RWD · Variable M LSD (0–100% Lock)', de: 'Heckantrieb · Variable M-Sperre (0–100 %)', ru: 'Задний привод · Самоблок M (0–100%)' } }],
          note: {
            en: 'Effortless corner-exit traction and controllable drift poise.',
            de: 'Souveräne Traktion am Kurvenausgang und wunderbar dosierbare Balance.',
            ru: 'Идеальный зацеп на выходе из поворота и предсказуемый контроль скольжений.'
          }
        }
      },
      brakingPerformance: {
        braking1000: '@brakingDistDynamic',
        brakeSetup: {
          specs: [{ k: 'discHardware', v: { en: '360/350 mm Compound Cross-Drilled (GTS: 6-Pot Brembo)', de: '360/350 mm Compound gelocht (GTS: 6-Kolben)', ru: '360/350 мм составные (GTS: 6-поршн. Brembo)' } }],
          note: {
            en: 'Great road bite; for repeated circuit sessions fit motorsport pads and DOT 4 Racing fluid.',
            de: 'Starke Verzögerung auf der Straße; für regelmäßige Trackdays Sportbeläge und Rennflüssigkeit einplanen.',
            ru: 'Хорошие тормоза для дороги; для трека обязательны спорт-колодки и высокотемпературная жидкость.'
          }
        }
      },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        m3V8Legend: {
          en: 'You crave the only V8 M3 ever built: Instant throttle from 8 individual throttle bodies screaming to 8,400 rpm.',
          de: 'Du willst den einzigen V8-M3 aller Zeiten: Acht Einzeldrosselklappen und Gänsehaut bis 8.400/min.',
          ru: 'Ты мечтаешь о единственном M3 с V8: 8 индивидуальных дросселей и отсечка 8 400 об/мин.'
        },
        m3AnalogSteering: {
          en: 'You value hydraulic steering & pure balance: Communicative feedback no modern electric-rack sports car matches.',
          de: 'Du liebst ehrliche Hydraulik-Lenkung: Präzise Rückmeldung, die kaum ein moderner Sportwagen noch erreicht.',
          ru: 'Ты ценишь чистый гидроусилитель: Живая связь с дорогой, недоступная современным электрорейкам.'
        },
        m3CollectorAsset: {
          en: 'You buy a blue-chip modern classic: Unmodified low-owner E92 M3s already command rock-solid collector values.',
          de: 'Du suchst einen wertstabilen Klassiker: Unverbastelte E92 M3 sind längst begehrte Sammlerobjekte.',
          ru: 'Ты покупаешь коллекционный актив: Стоковые E92 M3 с историей стабильно растут в цене.'
        },
        m3RodBearingsBudget: {
          en: 'You want low-cost everyday upkeep: Preventive rod bearings (€2.2k–€2.9k) and throttle actuators (€1.4k–€2k) are mandatory.',
          de: 'Du willst günstige Alltagskosten: Vorsorgliche Pleuellager (2.200–2.900 €) und Drosselklappensteller (1.400–2.000 €) sind Pflicht.',
          ru: 'Ты ждёшь дешёвого сервиса: Превентивная замена вкладышей (€2 200–2 900) и актуаторов обязательна.'
        },
        m3ThirstyV8: {
          en: 'You commute daily on a fuel budget: Real-world consumption averages 12.2–15.2 L/100km of 98+ RON petrol.',
          de: 'Du fährst viel mit kleinem Spritbudget: Real liegen 12,2–15,2 L/100km Super Plus an.',
          ru: 'Ты много ездишь и считаешь бензин: Реальный расход 12,2–15,2 л/100 км строго АИ-98/100.'
        },
        m3ZeroTowingRoof: {
          en: 'You need a roof box or trailer hitch: Exposed carbon roof and quad exhaust leave zero approved roof or towing load.',
          de: 'Du brauchst Dachbox oder Anhängerkupplung: Carbon-Dach und Vierrohr-Auspuff lassen 0 kg Dach- und Anhängelast zu.',
          ru: 'Тебе нужен бокс на крышу или фаркоп: Карбоновая крыша и выхлоп оставляют 0 кг нагрузки.'
        },
        m3GtsCollector: {
          en: 'You collect ultra-rare homologation icons: Only 138 M3 GTS units were ever built — built to preserve, not commute.',
          de: 'Du sammelst seltene Homologations-Ikonen: Nur 138 M3 GTS wurden gebaut — geschaffen für Sammlung und Rennstrecke.',
          ru: 'Ты коллекционируешь редчайшие омологации: Всего 138 экземпляров M3 GTS в мире.'
        }
      }
    },
    buyerFitGroups: {
      'm3-s65': {
        summary: {
          en: 'The only V8 M3 ever built — unforgettable 8,400 rpm soundtrack wrapped in a surprisingly usable coupe.',
          de: 'Der einzige V8-M3 aller Zeiten — unvergessliches 8.400/min-Orchester in einem erstaunlich alltagstauglichen Coupé.',
          ru: 'Единственный V8 в истории M3 — невероятный звук до 8 400 об/мин в удобном купе.'
        },
        ideal: ['m3V8Legend', 'm3AnalogSteering', 'm3CollectorAsset'],
        skip: ['m3RodBearingsBudget', 'm3ThirstyV8', 'm3ZeroTowingRoof']
      },
      'm3-gts': {
        summary: {
          en: 'Ultra-rare 138-unit factory club-sport icon with 4.4L V8, cage, KW Clubsport, and €180k+ collector status.',
          de: 'Extrem seltene 138-Stück-Clubsport-Ikone mit 4,4L-V8, Käfig, KW Clubsport und Sammlerstatus.',
          ru: 'Редчайший клуб-спорт (138 шт.) с 4.4L V8, каркасом, KW Clubsport и статусом суперколлекции.'
        },
        ideal: ['m3GtsCollector', 'm3V8Legend', 'm3AnalogSteering'],
        skip: ['m3RodBearingsBudget', 'm3ThirstyV8', 'm3ZeroTowingRoof']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid E92 Shell — Check Carbon Roof Clearcoat & Front Bumper',
          strengths: [
            'Aluminum hood/fenders and galvanized shell resist structural rust remarkably well.',
            'Exposed woven CFRP roof lowers center of gravity and never corrodes.'
          ],
          watchouts: [
            'UV clearcoat on the carbon roof turns cloudy/peels if parked outdoors without protection.',
            'Front lower bumper apron scrapes easily on steep ramps and curbs.'
          ],
          beforeYouBuy: [
            'Inspect the carbon-fiber roof clearcoat closely under bright daylight for hazing or bubbling.',
            'Check rear quarter paint depth for accident repairs — rare M3s attract heavy rebuilds.',
            'Look beneath the front bumper corners for cracked lower trays and curb rash.'
          ]
        },
        de: {
          headline: 'Solide E92-Karosserie — Sichtcarbon-Dach & Frontschürze prüfen',
          strengths: [
            'Alu-Motorhaube/-Kotflügel und verzinkter Stahl sind extrem rostresistent.',
            'Das Sichtcarbon-Dach senkt den Schwerpunkt und kann nicht rosten.'
          ],
          watchouts: [
            'Klarlack auf dem Carbon-Dach wird bei starker UV-Strahlung mit den Jahren trüb.',
            'Die tiefe M-Frontlippe leidet schnell an Rampen und hohen Bordsteinen.'
          ],
          beforeYouBuy: [
            'Carbon-Dach bei Tageslicht genau auf trüben oder ablösenden Klarlack prüfen.',
            'Lackschichtdicke und Unfallhistorie sorgfältig messen (M3 sind oft nachlackiert).',
            'Unterboden vorn und Frontlippe auf Aufsetzer kontrollieren.'
          ]
        },
        ru: {
          headline: 'Крепкий кузов E92 — осмотрите лак карбоновой крыши и бампер',
          strengths: [
            'Алюминиевые крылья/капот и оцинкованная сталь почти не боятся коррозии.',
            'Карбоновая крыша снижает центр тяжести и не ржавеет.'
          ],
          watchouts: [
            'Лак на карбоновой крыше мутнеет и облазит от долгого стояния под солнцем.',
            'Низкая передняя губа легко страдает на бордюрах и заездах.'
          ],
          beforeYouBuy: [
            'Осмотрите лак на карбоновой крыше при дневном свете на помутнения и сколы.',
            'Проверьте толщиномером все панели — M3 часто восстанавливают после ДТП.',
            'Загляните под передний бампер на предмет повреждений пыльников.'
          ]
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Two Throttle Actuators & FRM Module Are Known Weak Points',
          strengths: [
            'Later 2009–2013 cars feature the fast, reliable hard-drive CIC iDrive.',
            'Simple hydraulic steering rack avoids electric steering module failures.'
          ],
          watchouts: [
            'Both electronic throttle body actuators wear plastic gears and trigger limp mode.',
            'EDC adaptive dampers leak or throw sensor faults past 100,000–130,000 km.'
          ],
          beforeYouBuy: [
            'Ask for invoices proving both throttle actuators were rebuilt with metal gears.',
            'Cycle EDC damper modes (Comfort / Normal / Sport) and confirm noticeable stiffness changes.',
            'Check front seatbelt presenter arms and headlights/windows (FRM health).'
          ]
        },
        de: {
          headline: 'Zwei Drosselklappensteller & FRM-Modul sind bekannte Punkte',
          strengths: [
            'Ab 2009 überzeugt das schnelle und zuverlässige CIC-iDrive-System.',
            'Rein hydraulische Lenkung vermeidet teure E-Lenksäulen-Ausfälle.'
          ],
          watchouts: [
            'Beide Drosselklappensteller verschleißen am Kunststoff-Zahnrad und lösen Notlauf aus.',
            'EDC-Stoßdämpfer altern ab 100–130 Tkm merklich und sind teuer im Ersatz.'
          ],
          beforeYouBuy: [
            'Belege für überholte Drosselklappensteller (Metall-Zahnräder) prüfen.',
            'EDC-Stufen durchschalten und spürbaren Härte-Unterschied testen.',
            'Elektrische Gurtbringer und sämtliche FRM-Lichtfunktionen testen.'
          ]
        },
        ru: {
          headline: 'Два актуатора дросселей и блок FRM — главные слабые точки',
          strengths: [
            'С 2009 года ставится быстрая и надёжная система CIC iDrive.',
            'Классический гидроусилитель избавлен от сбоев электрореек.'
          ],
          watchouts: [
            'Пластиковые шестерни обоих актуаторов дросселей неизбежно стираются.',
            'Адаптивные стойки EDC после 100–130 тыс. км дороги в замене.'
          ],
          beforeYouBuy: [
            'Спросите чеки на замену/ремонт обоих актуаторов на металлические шестерни.',
            'Переключите режимы EDC (Comfort / Normal / Sport) и ощутите разницу жёсткости.',
            'Проверьте податчики ремней и работу света/стеклоподъёмников (блок FRM).'
          ]
        }
      }
    },
    dossierGroups: {
      'm3-chassis': ['buildQualityRust', 'electronicsReliability']
    },

    sharedGearboxes: {
      '7-dkg': {
        category: 'automatic',
        label: { en: '7-Speed M DKG', de: '7-Gang M DKG', ru: '7-ст. M DKG' },
        shortLabel: { en: '7-DKG', de: '7-DKG', ru: '7-DKG' },
        subLabel: {
          en: 'Getrag 7DCI600 · Wet Dual-Clutch M DKG',
          de: 'Getrag 7DCI600 · Nass-Doppelkupplung M DKG',
          ru: 'Getrag 7DCI600 · Мокрый робот M DKG'
        },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet' },
        dossier: {
          en: {
            headline: 'Ultra-Fast 7-Speed M DKG — Watch Pan & Side Gasket Seepage',
            strengths: ['Instant rev-matched downshifts match the 8,400 rpm V8 brilliantly.'],
            watchouts: ['Lower plastic pan and side housing gaskets weep fluid past 60–90k km.'],
            beforeYouBuy: ['Inspect transmission belly pan for pink/amber DCT fluid residue.']
          },
          de: {
            headline: 'Blitzschnelles 7-Gang M DKG — Ölwanne & Seitendichtung prüfen',
            strengths: ['Ultraschnelle Zwischengas-Rückschaltungen passen perfekt zum 8.400/min-V8.'],
            watchouts: ['Kunststoff-Ölwanne und Seitendichtung schwitzen oft ab 60–90 Tkm.'],
            beforeYouBuy: ['Unterboden-Verkleidung am Getriebe auf Ölfeuchte kontrollieren.']
          },
          ru: {
            headline: 'Молниеносный робот M DKG — проверьте течи поддона и крышки',
            strengths: ['Мгновенные переключения с перегазовкой идеально подходят под V8.'],
            watchouts: ['Пластиковый поддон и боковая крышка часто потеют к 60–90 тыс. км.'],
            beforeYouBuy: ['Осмотрите защиту КПП снизу на наличие масляных подтёков.']
          }
        },
        repairGuideExtra: {
          routine: [
            { when: { en: '60,000–80,000 km', de: '60.000–80.000 km', ru: '60–80 тыс. км' }, action: { en: 'M DKG fluid, filters & lower pan gasket refresh', de: 'M-DKG-Öl, Filter & Ölwannendichtung', ru: 'Масло, фильтры и прокладка поддона M DKG' }, cost: '€750–€1,150' }
          ],
          critical: []
        }
      },
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: {
          en: 'Getrag GS6-53BZ · 6-Speed Manual + DMF',
          de: 'Getrag GS6-53BZ · Schaltgetriebe + ZMS',
          ru: 'Getrag GS6-53BZ · Механика + ДММ'
        },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Getrag GS6-53BZ 6-Speed Heavy-Duty Manual', de: 'Getrag GS6-53BZ 6-Gang-Schaltgetriebe', ru: '6-ст. усиленная МКПП Getrag GS6-53BZ' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'MTF LT-2 / LT-3 (~1.7 L · ~60,000 km)', de: 'MTF LT-2 / LT-3 (~1,7 L · ~60.000 km)', ru: 'MTF LT-2 / LT-3 (~1,7 л · ~60 тыс. км)' } }
              ],
              note: {
                en: 'Highly prized by collectors — bulletproof mechanically, though slightly rubbery in 1–2 cold shifts.',
                de: 'Bei Sammlern extrem begehrt — mechanisch unverwüstlich, kalt zwischen 1. und 2. Gang leicht hakelig.',
                ru: 'Очень ценится коллекционерами — неубиваемая механика, слегка тугая на холодную 1–2.'
              }
            },
            clutchDmf: '@clutchDmf'
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 8.8,
            badges: {
              en: ['Collector 6-MT', 'Bulletproof Box'],
              de: ['Sammler-6-Gang', 'Extrem robust'],
              ru: ['Редкая 6-МКПП', 'Неубиваемая']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Bulletproof 6-Speed Manual — Collector Premium Option',
            strengths: ['Long-term simpler and cheaper to maintain than M DKG.'],
            watchouts: ['Cold 1–2 gear shift can feel notchy until warmed up.'],
            beforeYouBuy: ['Test cold 1–2 engagement and smooth clutch pedal travel.']
          },
          de: {
            headline: 'Extrem robustes 6-Gang-Getriebe — Begehrte Sammler-Option',
            strengths: ['Langfristig wartungsärmer und günstiger als das DKG.'],
            watchouts: ['Zwischen 1. und 2. Gang im kalten Zustand typisch etwas knöchern.'],
            beforeYouBuy: ['Kalten Gangwechsel 1–2 und sauberen Kupplungspunkt prüfen.']
          },
          ru: {
            headline: 'Неубиваемая 6-МКПП — главный фетиш коллекционеров',
            strengths: ['Надёжнее и дешевле в обслуживании вдолгую, чем робот DKG.'],
            watchouts: ['На холодную 1–2 передачи включаются чуть туговато.'],
            beforeYouBuy: ['Проверьте холодное включение 1–2 и лёгкость педали сцепления.']
          }
        }
      }
    },

    engines: [
      {
        id: '4.0-v8-s65',
        defaultGearboxId: '7-dkg',
        gearboxes: [
          { id: '7-dkg', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€48,500',
            specOverrides: { sprint0100: '4.8 s', topSpeed: '250 km/h', realWorldFuel: '12.6–15.2 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 10.0, badges: { en: ['4.8s 0–100 km/h', '250 km/h Vmax'], de: ['4,8s 0–100 km/h', '250 km/h Vmax'], ru: ['4,8с до 100 км/ч', '250 км/ч'] } },
              efficiencyFuel: { score: 2.5, badges: { en: ['12.6–15.2 L/100km', '450 km Range'], de: ['12,6–15,2 L/100km', '450 km Reichweite'], ru: ['12,6–15,2 л/100 км', 'Запас 450 км'] } }
            }
          }
        ],
        buyerFitGroup: 'm3-s65',
        dossierGroup: 'm3-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 420,
        drivetrain: 'RWD',
        engineBadge: '4.0L V8 (S65B40) • 420 HP',
        engineSubLabel: {
          en: 'S65B40 8,400 rpm V8 (09/2007–07/2013) • 7-DKG • 400 Nm',
          de: 'S65B40 8.400/min V8 (09/2007–07/2013) • 7-DKG • 400 Nm',
          ru: 'S65B40 8 400 об/мин V8 (09/2007–07/2013) • 7-DKG • 400 Н·м'
        },
        originalMsrp: { en: '€68,350 New', de: '68.350 € Neu', ru: '€68 350 новый' },
        estUsedPrice: '€43,900',
        perkLabel: { en: '8,400 rpm V8 • 8 Individual Throttle Bodies', de: '8.400/min V8 • 8 Einzeldrosselklappen', ru: 'V8 8 400 об/мин • 8 дросселей' },
        remarkablePositives: {
          en: [
            'Bespoke 8,400 rpm naturally aspirated V8 (8 ITBs)',
            '4.6s 0–100 km/h with rapid 7-speed M DKG shifts',
            'Hydraulic M steering and variable locking LSD',
            'Exposed carbon-fiber roof and wide flared arches',
            'Blue-chip collector demand holds €40k–€60k floor'
          ],
          de: [
            'Einzigartiger 8.400/min-Saug-V8 mit 8 Einzeldrosseln',
            '4,6 s auf 100 km/h dank blitzschnellem 7-Gang M DKG',
            'Hydraulische M-Lenkung und variable M-Sperre',
            'Sichtcarbon-Dach und kraftvoll ausgestellte Kotflügel',
            'Starke Sammler-Nachfrage sichert hohen Werterhalt'
          ],
          ru: [
            'Уникальный атмосферный V8 (8 400 об/мин, 8 дросселей)',
            '4,6 с до 100 км/ч с молниеносным роботом M DKG',
            'Гидравлический M-руль и честный самоблок',
            'Карбоновая крыша и мускулистые широкие арки',
            'Коллекционный статус надёжно держит цену'
          ]
        },
        notableNegatives: {
          en: [
            'Preventive rod bearings mandatory (~€2,200–€2,900)',
            'Both throttle actuators fail (~€1,400–€2,000 pair)',
            'Thirsty 12.2–14.8 L/100km of 98+ RON petrol',
            'Zero approved roof load or trailer towing capacity',
            'Steep 420 HP tax, insurance, and M consumables'
          ],
          de: [
            'Vorsorgliche Pleuellager Pflicht (ca. 2.200–2.900 €)',
            'Beide Drosselklappensteller fallen aus (1.400–2.000 €)',
            'Durstige 12,2–14,8 L/100km Super Plus',
            '0 kg Dachlast und 0 kg Anhängelast ab Werk',
            'Hohe Steuer, Versicherung und M-Verschleißkosten'
          ],
          ru: [
            'Обязательна превентивная замена вкладышей (€2 200–2 900)',
            'Неизбежный износ обоих актуаторов дросселей',
            'Расход 12,2–14,8 л/100 км строго АИ-98/100',
            'Ноль кг нагрузки на крышу и без фаркопа',
            'Дорогие налог, страховка и M-расходники'
          ]
        },
        specOverrides: {
          engineName: { en: '4.0L V8 Naturally Aspirated (S65B40)', de: '4.0L V8 Saugmotor (S65B40)', ru: '4.0L V8 Атмосферный (S65B40)' },
          forcedInduction: '@na',
          injection: '@port',
          towingBraked: '✕ 0 kg',
          sprint0100: '4.6 s',
          topSpeed: '250 km/h',
          peakTorque: '400 Nm @ 3,900 rpm',
          passingPunch: { en: 'Razor-Sharp · Screams to 8,400 rpm', de: 'Messerscharf · Dreht bis 8.400/min', ru: 'Бритвенная · Кричит до 8 400' },
          realWorldFuel: '12.2–14.8 L/100km',
          tankRange: '63 L (~460 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 6.1,
            badges: { en: ['Rod Bearings Key', 'Strict 10W-60 Oil'], de: ['Pleuellager Pflicht', 'Strikt 10W-60 Öl'], ru: ['Вкладыши — ключ', 'Строго 10W-60'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '4.0L 90° V8 Motorsport Engine (S65B40)', de: '4.0L 90°-V8 Hochdrehzahlmotor (S65B40)', ru: '4.0L 90° V8 (S65B40)' } },
                  { k: 'displacement', v: '3,999 cc' },
                  { k: 'output', v: { en: '309 kW (420 HP @ 8,300 rpm)', de: '309 kW (420 PS @ 8.300/min)', ru: '309 кВт (420 л.с. @ 8 300)' } }
                ],
                note: { en: 'Derived from BMW’s S85 V10 — an extraordinary engine that thrives once rod bearings and actuators are refreshed.', de: 'Abgeleitet vom S85-V10 — ein Ausnahmemotor, der nach gemachten Pleuellagern und Stellern hervorragend hält.', ru: 'Построен на базе V10 S85 — невероятный мотор, надёжный после замены вкладышей и актуаторов.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Motorsport 8,400 rpm V8 — Rod Bearings & Throttle Actuators Define Buying',
                strengths: [
                  'Individually throttled port-injected V8 has zero turbo, HPFP, or intake carbon issues.',
                  'With upgraded rod bearings and 10W-60 oil changes, core blocks pass 250,000+ km.'
                ],
                watchouts: [
                  'Tight factory rod-bearing clearances wear down around 80,000–120,000 km; ignore them and the V8 seizes.',
                  'Both throttle body actuators fail predictably, putting the car into limp mode.'
                ],
                beforeYouBuy: [
                  'Demand clear workshop invoices & photos proving preventive rod bearing replacement.',
                  'Verify documented throttle actuator rebuilds and strict 10W-60 synthetic oil history.',
                  'Confirm gentle warm-up discipline and inspect M DKG underside for fluid weeping.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Strict 7–10k km 10W-60 oil & gentle warm-up', cost: '€290–€420', ifIgnored: 'Premature bearing surface wear', damageCost: '€12,000+' },
                  { tier: 'orange', km: '50,000–85,000 km / 3–6 yrs', action: 'Spark plugs, coils & M DKG / diff fluid refresh', cost: '€1,100–€1,650', ifIgnored: 'Misfires & weeping DCT seals', damageCost: '€3,500+' },
                  { tier: 'red', km: '80,000–110,000 km / 5–9 yrs', action: 'Preventive rod bearings + ARP bolts & engine mounts', cost: '€2,200–€2,900', ifIgnored: 'Spun bearing destroys S65 V8', damageCost: '€14,000–€22,000' },
                  { tier: 'red', km: '85,000–130,000 km / 6–10 yrs', action: 'Rebuild both throttle body actuators (metal gears)', cost: '€1,400–€2,000', ifIgnored: 'Sudden limp mode in traffic', damageCost: '€2,200+' },
                  { tier: 'orange', km: '120,000–160,000 km / 8–13 yrs', action: 'Valve cover gaskets, injectors & VANOS cover caps', cost: '€1,300–€2,100', ifIgnored: 'Oil leaks & rough cold starts', damageCost: '€3,500+' },
                  { tier: 'orange', km: '160,000–220,000+ km / 11–16 yrs', action: 'Suspension arms, EDC dampers & differential bushings', cost: '€1,800–€3,200', ifIgnored: 'Vague steering & tyre wear', damageCost: '€4,000+' }
                ]
              },
              de: {
                headline: 'Motorsport-V8 (8.400/min) — Pleuellager & Drosselklappensteller entscheiden',
                strengths: [
                  'Saugrohreingespritzter V8 mit 8 Einzeldrosseln: Kein Turbo, keine HDP, keine Verkokung.',
                  'Mit erneuerten Pleuellagern und frischem 10W-60 sehr langlebiger Grundmotor.'
                ],
                watchouts: [
                  'Enge Werks-Pleuellagerspiele verschleißen ab 80–120 Tkm — Ignorieren führt zum Motorschaden.',
                  'Beide Drosselklappensteller fallen sicherheitskritisch irgendwann mit Notlauf aus.'
                ],
                beforeYouBuy: [
                  'Werkstattrechnung & Fotos zum vorsorglichen Pleuellagerwechsel zwingend verlangen.',
                  'Nachweise für überholte Drosselklappensteller und strikte 10W-60-Ölwechsel prüfen.',
                  'Getriebeunterboden des M DKG auf Ölfeuchte kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: '10W-60 Öl alle 7–10 Tkm & Warmfahren', cost: '290–420 €', ifIgnored: 'Vorzeitiger Lagerverschleiß', damageCost: '12.000 €+' },
                  { tier: 'orange', km: '50.000–85.000 km / 3–6 J.', action: 'Kerzen, Spulen & DKG-/Diff-Ölservice', cost: '1.100–1.650 €', ifIgnored: 'Aussetzer & undichte DKG-Wanne', damageCost: '3.500 €+' },
                  { tier: 'red', km: '80.000–110.000 km / 5–9 J.', action: 'Pleuellager + ARP-Schrauben & Motorlager', cost: '2.200–2.900 €', ifIgnored: 'Lagerschaden zerstört V8', damageCost: '14.000–22.000 €' },
                  { tier: 'red', km: '85.000–130.000 km / 6–10 J.', action: 'Beide Drosselklappensteller (Metallräder)', cost: '1.400–2.000 €', ifIgnored: 'Plötzlicher Notlauf', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '120.000–160.000 km / 8–13 J.', action: 'Ventildeckeldichtungen & VANOS-Deckel', cost: '1.300–2.100 €', ifIgnored: 'Öllecks & unrunder Lauf', damageCost: '3.500 €+' },
                  { tier: 'orange', km: '160.000–220.000+ km / 11–16 J.', action: 'Fahrwerkslenker, EDC-Dämpfer & Diff-Lager', cost: '1.800–3.200 €', ifIgnored: 'Schwammiges Lenkgefühl', damageCost: '4.000 €+' }
                ]
              },
              ru: {
                headline: 'Гоночный V8 (8 400 об/мин) — вкладыши и актуаторы решают всё',
                strengths: [
                  'Атмосферный впрыск и 8 дросселей: без турбин, ТНВД и нагара на клапанах.',
                  'После замены вкладышей и на свежем 10W-60 блок служит очень долго.'
                ],
                watchouts: [
                  'Тесные заводские зазоры шатунных вкладышей изнашиваются к 80–120 тыс. км.',
                  'Оба актуатора дроссельных заслонок гарантированно требуют ремонта.'
                ],
                beforeYouBuy: [
                  'Требуйте заказ-наряд и фото выполненной замены шатунных вкладышей.',
                  'Проверьте ремонт актуаторов дросселей и историю заливки 10W-60.',
                  'Осмотрите низ коробки M DKG на отсутствие течи масла.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Масло 10W-60 раз в 7–10 тыс. км и прогрев', cost: '€290–420', ifIgnored: 'Ускоренный износ вкладышей', damageCost: '€12 000+' },
                  { tier: 'orange', km: '50–85 тыс. км / 3–6 лет', action: 'Свечи, катушки, масло DKG и редуктора', cost: '€1 100–1 650', ifIgnored: 'Пропуски и течи поддона DKG', damageCost: '€3 500+' },
                  { tier: 'red', km: '80–110 тыс. км / 5–9 лет', action: 'Шатунные вкладыши + болты ARP и опоры', cost: '€2 200–2 900', ifIgnored: 'Проворот вкладышей V8', damageCost: '€14 000–22 000' },
                  { tier: 'red', km: '85–130 тыс. км / 6–10 лет', action: 'Оба актуатора дросселей (мет. шестерни)', cost: '€1 400–2 000', ifIgnored: 'Внезапный аварийный режим', damageCost: '€2 200+' },
                  { tier: 'orange', km: '120–160 тыс. км / 8–13 лет', action: 'Клапанные крышки и колпаки VANOS', cost: '€1 300–2 100', ifIgnored: 'Течи масла и неровный ход', damageCost: '€3 500+' },
                  { tier: 'orange', km: '160–220+ тыс. км / 11–16 лет', action: 'Рычаги, стойки EDC и сайленты редуктора', cost: '€1 800–3 200', ifIgnored: 'Потеря точности руля', damageCost: '€4 000+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.2, badges: { en: ['7-Speed M DKG', '6-MT Collector Opt.'], de: ['7-Gang M DKG', '6-Gang begehrt'], ru: ['7-ст. M DKG', 'Опция 6-МКПП'] } },
          buildQualityRust: { score: 8.0, badges: { en: ['CFRP Roof', 'Alu Front Fenders'], de: ['Carbon-Dach', 'Alu-Kotflügel'], ru: ['Карбон-крыша', 'Алюм. крылья'] } },
          electronicsReliability: { score: 6.0, badges: { en: ['Actuator Risk', 'EDC Damper Cost'], de: ['Steller-Risiko', 'EDC teuer'], ru: ['Риск актуаторов', 'Дорогие EDC'] } },
          rideNoiseComfort: { score: 6.3, badges: { en: ['Firm M Setup', 'Loud V8 Joy'], de: ['Straffes M-Setup', 'Lauter V8-Sound'], ru: ['Жёсткое M-шасси', 'Громкий V8'] } },
          interiorQualityFeatures: { score: 7.9, badges: { en: ['Novillo Leather', 'M Shift Lights'], de: ['Novillo-Leder', 'M-Schaltblitz'], ru: ['Кожа Novillo', 'LED отсечка'] } },
          visibilityManeuverability: { score: 6.2, badges: { en: ['11.7m Turning', 'Low Front Lip'], de: ['11,7m Wendekreis', 'Tiefe Lippe'], ru: ['Разворот 11,7м', 'Низкая губа'] } },
          safetyProtection: { score: 7.4, badges: { en: ['5★ Euro NCAP', 'M Dynamic Mode'], de: ['5★ Euro NCAP', 'M Dynamic Mode'], ru: ['5★ Euro NCAP', 'Режим MDM'] } },
          passengerSpaceErgonomics: { score: 5.8, badges: { en: ['2+2 Coupe Rear', '2-Door Entry'], de: ['2+2-Coupé-Fond', '2-Türer-Einstieg'], ru: ['Купе 2+2', '2 двери'] } },
          interiorBootSpace: { score: 6.3, badges: { en: ['430L Trunk', '60/40 Fold Std.'], de: ['430L Kofferraum', '60/40 Serie'], ru: ['Багажник 430 л', 'Спинка 60/40'] } },
          payloadTowing: { score: 2.4, badges: { en: ['✕ 0 kg Towing', '✕ 0 kg Roof'], de: ['✕ 0 kg Anhänger', '✕ 0 kg Dach'], ru: ['✕ 0 кг прицеп', '✕ 0 кг крыша'] } },
          accelerationOvertaking: { score: 9.8, badges: { en: ['4.6s 0–100 km/h', '250 km/h Vmax'], de: ['4,6s 0–100 km/h', '250 km/h Vmax'], ru: ['4,6с до 100 км/ч', '250 км/ч'] } },
          midRangeTorquePassing: { score: 8.6, badges: { en: ['400 Nm @ 3,900', '8,400 rpm Scream'], de: ['400 Nm bei 3.900', '8.400/min Sound'], ru: ['400 Н·м @ 3 900', 'Рёв 8 400'] } },
          handlingAgility: { score: 9.6, badges: { en: ['Hydraulic M Rack', 'Variable M LSD'], de: ['Hydraulik-M-Lenkung', 'Variable M-Sperre'], ru: ['Гидро M-руль', 'Самоблок M'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['360 mm Drilled', '~34.2m 100–0'], de: ['360 mm gelocht', '~34,2m 100–0'], ru: ['360 мм перфор.', '~34,2м 100–0'] } },
          efficiencyFuel: { score: 2.5, badges: { en: ['12.2–14.8 L/100km', '460 km Range'], de: ['12,2–14,8 L/100km', '460 km Reichweite'], ru: ['12,2–14,8 л/100 км', 'Запас 460 км'] } },
          taxInsuranceNorm: { score: 3.1, badges: { en: ['Euro 5 · 4.0L V8', 'Very High Ins.'], de: ['Euro 5 · 4,0L V8', 'Sehr hohe Vers.'], ru: ['Euro 5 · 4.0L V8', 'Дорогой налог'] } },
          maintenanceRepairCosts: {
            score: 5.8,
            badges: { en: ['Bearings Mandatory', 'M Parts Pricing'], de: ['Lager Pflicht', 'M-Teilepreise'], ru: ['Вкладыши — ключ', 'Цены M-серии'] },
            repairGuide: {
              routine: [
                { when: { en: '7,500–10,000 km / 1 yr', de: '7.500–10.000 km / 1 J.', ru: '7,5–10 тыс. км / 1 год' }, action: { en: '10W-60 ester oil & M filter plus diff fluid @ 60k', de: '10W-60-Öl & Diff-Öl alle 60 Tkm', ru: 'Масло 10W-60 и масло в редукторе раз в 60 тыс.' }, cost: '€320–€480' },
                { when: { en: '40,000–50,000 km', de: '40.000–50.000 km', ru: '40–50 тыс. км' }, action: { en: 'NGK LKR8AP spark plugs & air filter', de: 'Zündkerzen (NGK LKR8AP) & Luftfilter', ru: 'Свечи NGK LKR8AP и воздушный фильтр' }, cost: '€260–€420' }
              ],
              critical: [
                { when: { en: '80,000–110,000 km', de: '80.000–110.000 km', ru: '80–110 тыс. км' }, action: { en: 'Preventive S65 rod bearings + ARP bolts', de: 'Vorsorgliche S65-Pleuellager + ARP', ru: 'Превентивные вкладыши S65 + болты ARP' }, cost: '€2,200–€2,900', risk: { en: 'Spun bearing destroys V8 engine block', de: 'Lagerschaden zerstört den V8', ru: 'Проворот вкладышей убивает V8' }, damage: '€14,000–€22,000' },
                { when: { en: '85,000–130,000 km', de: '85.000–130.000 km', ru: '85–130 тыс. км' }, action: { en: 'Dual throttle body actuators (metal gears)', de: 'Beide Drosselklappensteller überholen', ru: 'Оба актуатора дросселей (металл)' }, cost: '€1,400–€2,000', risk: { en: 'Sudden limp mode & reduced power', de: 'Plötzlicher Notlauf & Ausfall', ru: 'Внезапный аварийный режим' }, damage: '€2,200+' }
              ]
            }
          },
          depreciationResale: { score: 9.3, badges: { en: ['Blue-Chip V8', 'Strong Collector'], de: ['Wertsteigerung', 'Kult-Klassiker'], ru: ['Коллекционный V8', 'Растёт в цене'] } }
        }
      },
      {
        id: '4.4-v8-gts',
        defaultGearboxId: '7-dkg',
        gearboxes: [{ id: '7-dkg', isDefault: true }],
        buyerFitGroup: 'm3-gts',
        dossierGroup: 'm3-chassis',
        isDefault: false,
        fuelType: 'petrol',
        hp: 450,
        drivetrain: 'RWD',
        engineBadge: '4.4L V8 GTS (S65B44) • 450 HP',
        engineSubLabel: {
          en: 'S65B44 4.4L Stroker V8 (07/2010–12/2010) • 7-DKG • 440 Nm',
          de: 'S65B44 4,4L-Stroker-V8 (07/2010–12/2010) • 7-DKG • 440 Nm',
          ru: 'S65B44 4.4L Строкер V8 (07/2010–12/2010) • 7-DKG • 440 Н·м'
        },
        originalMsrp: { en: '€136,850 New', de: '136.850 € Neu', ru: '€136 850 новый' },
        estUsedPrice: '€189,000',
        perkLabel: { en: '1 of 138 Worldwide • 1,530 kg • 305 km/h', de: '1 von 138 weltweit • 1.530 kg • 305 km/h', ru: '1 из 138 в мире • 1 530 кг • 305 км/ч' },
        remarkablePositives: {
          en: [
            'Ultra-rare 138-unit factory homologation collector icon',
            '4.4L stroker V8 (450 HP / 440 Nm) & titanium exhaust',
            '125 kg lighter (1,530 kg) with roll cage & polycarbonate glass',
            'KW Clubsport coilovers & 6-piston Brembo brakes standard',
            '4.4s 0–100 km/h and unrestricted 305 km/h top speed'
          ],
          de: [
            'Extrem seltene 138-Stück-Homologations-Ikone',
            '4,4L-Stroker-V8 (450 PS / 440 Nm) & Titan-Auspuff',
            '125 kg leichter (1.530 kg) mit Käfig & Makrolon-Scheiben',
            'KW Clubsport & 6-Kolben-Brembo ab Werk',
            '4,4 s auf 100 km/h und offene 305 km/h Vmax'
          ],
          ru: [
            'Редчайшая коллекционная икона (всего 138 шт.)',
            'Строкер V8 4.4L (450 л.с. / 440 Н·м) и титан-выхлоп',
            'На 125 кг легче (1 530 кг) с каркасом и поликарбонатом',
            'KW Clubsport и 6-поршневые Brembo с завода',
            '4,4 с до 100 км/ч и честные 305 км/ч'
          ]
        },
        notableNegatives: {
          en: [
            'Collector market price exceeds €180,000–€240,000',
            'No rear seats (roll cage) and stripped daily comfort',
            'Rare GTS-specific parts carry extreme OEM pricing',
            'Thirsty 13.4–16.2 L/100km of 98+ RON petrol',
            'Zero approved roof load or trailer towing capacity'
          ],
          de: [
            'Sammlerpreis liegt oft bei 180.000–240.000 €',
            'Keine Rückbank (Überrollkäfig), kaum Alltagskomfort',
            'Seltene GTS-Spezialteile extrem teuer bei BMW',
            'Durstige 13,4–16,2 L/100km Super Plus',
            '0 kg Dachlast und 0 kg Anhängelast ab Werk'
          ],
          ru: [
            'Рыночная цена превышает €180 000–240 000',
            'Нет задних сидений (каркас), жёсткий для города',
            'Редчайшие оригинальные детали GTS стоят запредельно',
            'Расход 13,4–16,2 л/100 км строго АИ-98/100',
            'Ноль кг нагрузки на крышу и без фаркопа'
          ]
        },
        specOverrides: {
          engineName: { en: '4.4L V8 Stroker GTS (S65B44)', de: '4.4L V8 Stroker GTS (S65B44)', ru: '4.4L V8 Строкер GTS (S65B44)' },
          forcedInduction: '@na',
          injection: '@port',
          towingBraked: '✕ 0 kg',
          sprint0100: '4.4 s',
          topSpeed: '305 km/h',
          peakTorque: '440 Nm @ 3,750 rpm',
          passingPunch: { en: 'Savage · Lightweight 4.4L V8', de: 'Brachial · Leichter 4,4L-V8', ru: 'Ураганная · Лёгкий 4.4L V8' },
          realWorldFuel: '13.4–16.2 L/100km',
          tankRange: '63 L (~420 km)',
          euroNorm: 'Euro 5',
          taxInsurance: '@tierHigh',
          timingDrive: '@chain',
          serviceWear: '@tierHigh',
          brakeSetup: { en: '6-Piston Brembo 378/380 mm', de: '6-Kolben-Brembo 378/380 mm', ru: '6-поршн. Brembo 378/380 мм' },
          seatUtility: { en: 'No Rear Seat (Factory Roll Cage)', de: 'Keine Rückbank (Überrollkäfig)', ru: 'Без задних сидений (каркас)' }
        },
        subStats: {
          powertrainDurability: {
            score: 6.4,
            badges: { en: ['1 of 138 S65B44', 'Same Bearing Care'], de: ['1 von 138 S65B44', 'Pleuellager prüfen'], ru: ['1 из 138 S65B44', 'Вкладыши — ключ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: { en: '4.4L 90° V8 Stroker (S65B44)', de: '4.4L 90°-V8 Stroker (S65B44)', ru: '4.4L 90° V8 строкер (S65B44)' } },
                  { k: 'displacement', v: '4,361 cc' },
                  { k: 'output', v: { en: '331 kW (450 HP @ 8,300 rpm)', de: '331 kW (450 PS @ 8.300/min)', ru: '331 кВт (450 л.с. @ 8 300)' } }
                ],
                note: { en: 'Hand-assembled 4.4L long-stroke evolution of the S65 — shares rod bearing & actuator care requirements.', de: 'Handgefertigte 4,4L-Ausbaustufe des S65 — identische Pflege bei Pleuellagern & Stellern nötig.', ru: 'Доработанный 4.4L строкер S65 — те же требования к вкладышам и актуаторам.' }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Ultra-Rare 4.4L M3 GTS — Blue-Chip Motorsport Collectible',
                strengths: ['Hand-built 450 HP stroker V8 with dry-sump-style dual oil pickup sump.', 'Factory KW Clubsport, roll cage, titanium exhaust, and 6-piston Brembo hardware.'],
                watchouts: ['Rod bearings and dual throttle actuators still apply despite low collector mileage.', 'GTS-specific body/glass/exhaust parts are nearly irreplaceable and extraordinarily costly.'],
                beforeYouBuy: [
                  'Authenticate matching chassis numbers and BMW Classic GTS registry provenance.',
                  'Verify documented 10W-60 oil changes regardless of tiny annual mileage.',
                  'Inspect original titanium muffler, front splitter, and polycarbonate rear windows.'
                ],
                highMileage: [
                  { tier: 'yellow', km: 'Annual / Collector', action: 'Annual 10W-60 oil & brake fluid flush', cost: '€480–€720', ifIgnored: 'Moisture degrades stored oil', damageCost: '€5,000+' },
                  { tier: 'orange', km: '20,000–40,000 km', action: 'M DKG fluid, diff oil & spark plug service', cost: '€1,300–€1,950', ifIgnored: 'Aged gaskets weep fluids', damageCost: '€4,500+' },
                  { tier: 'red', km: '40,000–70,000 km', action: 'Preventive rod bearing inspection / replacement', cost: '€2,800–€3,900', ifIgnored: 'Catastrophic matching-numbers loss', damageCost: '€35,000+' },
                  { tier: 'red', km: '50,000–80,000 km', action: 'Throttle body actuator rebuild (both banks)', cost: '€1,500–€2,100', ifIgnored: 'Limp mode interrupts event', damageCost: '€2,600+' },
                  { tier: 'orange', km: 'Circuit Use', action: 'Brembo 6-pot pads/rotors & KW Clubsport rebuild', cost: '€3,500–€6,000', ifIgnored: 'Brake fade & damper loss', damageCost: '€8,000+' },
                  { tier: 'yellow', km: 'Long-Term Storage', action: 'Tyre aging replacement & fuel stabilizer', cost: '€1,400–€2,000', ifIgnored: 'Hardened tyres endanger handling', damageCost: '€3,500+' }
                ]
              },
              de: {
                headline: 'Extrem seltener 4,4L M3 GTS — Blue-Chip-Sammlerobjekt',
                strengths: ['Handgefertigter 450-PS-Stroker-V8 mit optimierter Ölwanne für die Rennstrecke.', 'KW Clubsport, Käfig, Titan-Abgasanlage und 6-Kolben-Brembo ab Werk.'],
                watchouts: ['Pleuellager und Drosselklappensteller gelten trotz geringer Laufleistung ebenso.', 'Originale GTS-Anbauteile sind extrem rar und sehr teuer im Ersatz.'],
                beforeYouBuy: [
                  'Fahrgestellnummer und Echtheit über BMW Classic zweifelsfrei bestätigen lassen.',
                  'Jährliche 10W-60-Ölwechsel auch bei sehr geringer Fahrleistung prüfen.',
                  'Originalen Titan-Endschalldämpfer, Frontsplitter und Makrolon-Scheiben kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: 'Jährlich / Sammlung', action: 'Jährlicher 10W-60-Öl- & Bremsflüssigkeitswechsel', cost: '480–720 €', ifIgnored: 'Standschäden & Alterung', damageCost: '5.000 €+' },
                  { tier: 'orange', km: '20.000–40.000 km', action: 'DKG-, Diff-Öl & Zündkerzen erneuern', cost: '1.300–1.950 €', ifIgnored: 'Alternde Dichtungen lecken', damageCost: '4.500 €+' },
                  { tier: 'red', km: '40.000–70.000 km', action: 'Vorsorgliche Pleuellager-Prüfung / Tausch', cost: '2.800–3.900 €', ifIgnored: 'Verlust des Original-Motors', damageCost: '35.000 €+' },
                  { tier: 'red', km: '50.000–80.000 km', action: 'Beide Drosselklappensteller überholen', cost: '1.500–2.100 €', ifIgnored: 'Notlauf beim Einsatz', damageCost: '2.600 €+' },
                  { tier: 'orange', km: 'Rennstrecken-Betrieb', action: 'Brembo-Verschleiß & KW-Clubsport-Revision', cost: '3.500–6.000 €', ifIgnored: 'Fading & Dämpferverschleiß', damageCost: '8.000 €+' },
                  { tier: 'yellow', km: 'Langzeitlagerung', action: 'Reifen nach Alter tauschen & Batteriepflege', cost: '1.400–2.000 €', ifIgnored: 'Ausgehärtete Reifen gefährlich', damageCost: '3.500 €+' }
                ]
              },
              ru: {
                headline: 'Редчайший 4.4L M3 GTS — коллекционная инвестиция',
                strengths: ['Собранный вручную 450-сильный строкер V8 с усиленной системой смазки.', 'KW Clubsport, каркас, титановый выхлоп и 6-поршневые Brembo с завода.'],
                watchouts: ['Требует того же внимания к вкладышам и актуаторам, несмотря на малый пробег.', 'Оригинальные детали GTS почти не найти и стоят баснословно.'],
                beforeYouBuy: [
                  'Подтвердите подлинность VIN и историю в реестре BMW Classic.',
                  'Убедитесь в ежегодной смене 10W-60 независимо от малых пробегов.',
                  'Проверьте наличие родного титанового выхлопа, сплиттера и поликарбоната.'
                ],
                highMileage: [
                  { tier: 'yellow', km: 'Ежегодно / Коллекция', action: 'Смена 10W-60 и тормозной жидкости каждый год', cost: '€480–720', ifIgnored: 'Окисление масла при простое', damageCost: '€5 000+' },
                  { tier: 'orange', km: '20–40 тыс. км', action: 'Масло DKG, редуктора и свечи', cost: '€1 300–1 950', ifIgnored: 'Течи уплотнений от возраста', damageCost: '€4 500+' },
                  { tier: 'red', km: '40–70 тыс. км', action: 'Ревизия/замена вкладышей S65B44', cost: '€2 800–3 900', ifIgnored: 'Гибель оригинального мотора', damageCost: '€35 000+' },
                  { tier: 'red', km: '50–80 тыс. км', action: 'Оба актуатора дросселей (металл)', cost: '€1 500–2 100', ifIgnored: 'Аварийный режим', damageCost: '€2 600+' },
                  { tier: 'orange', km: 'Трек-сессии', action: 'Колодки/диски Brembo и ребилд KW Clubsport', cost: '€3 500–6 000', ifIgnored: 'Перегрев тормозов и стоек', damageCost: '€8 000+' },
                  { tier: 'yellow', km: 'Хранение', action: 'Замена шин по возрасту и заряд АКБ', cost: '€1 400–2 000', ifIgnored: 'Дубовая резина опасна', damageCost: '€3 500+' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.5, badges: { en: ['GTS-Tuned M DKG', 'Variable M LSD'], de: ['GTS-M-DKG', 'Variable M-Sperre'], ru: ['M DKG (GTS)', 'Самоблок M'] } },
          buildQualityRust: { score: 8.2, badges: { en: ['CFRP Roof', 'Polycarb Glass'], de: ['Carbon-Dach', 'Makrolon-Scheiben'], ru: ['Карбон-крыша', 'Поликарбонат'] } },
          electronicsReliability: { score: 6.4, badges: { en: ['No EDC Overhead', 'Actuator Risk'], de: ['Kein EDC-Risiko', 'Steller beachten'], ru: ['Без EDC', 'Актуаторы'] } },
          rideNoiseComfort: { score: 3.8, badges: { en: ['KW Clubsport Stiff', 'Titanium Roar'], de: ['KW-Clubsport hart', 'Titan-Orchester'], ru: ['Жёсткий Clubsport', 'Рёв титана'] } },
          interiorQualityFeatures: { score: 6.8, badges: { en: ['Buckets & Cage', 'No Rear Seat'], de: ['Schalen & Käfig', 'Ohne Rückbank'], ru: ['Ковши и каркас', 'Без зад. ряда'] } },
          visibilityManeuverability: { score: 5.5, badges: { en: ['Roll Cage View', 'Aero Splitter'], de: ['Käfig schränkt ein', 'Tiefer Splitter'], ru: ['Каркас в зеркале', 'Низкий сплиттер'] } },
          safetyProtection: { score: 8.2, badges: { en: ['Factory Roll Cage', '6-Pt Harness'], de: ['Werks-Käfig', '6-Punkt-Gurte'], ru: ['Заводской каркас', '6-точ. ремни'] } },
          passengerSpaceErgonomics: { score: 2.5, badges: { en: ['Strict 2-Seater', 'Hard Buckets'], de: ['Reiner 2-Sitzer', 'Rennschalen'], ru: ['Строго 2 места', 'Жёсткие ковши'] } },
          interiorBootSpace: { score: 4.5, badges: { en: ['430L + No Bench', 'Cage Pass-Through'], de: ['430L ohne Bank', 'Käfig-Durchgang'], ru: ['430 л, каркас', 'Без спинки'] } },
          payloadTowing: { score: 2.4, badges: { en: ['✕ 0 kg Towing', '✕ 0 kg Roof'], de: ['✕ 0 kg Anhänger', '✕ 0 kg Dach'], ru: ['✕ 0 кг прицеп', '✕ 0 кг крыша'] } },
          accelerationOvertaking: { score: 10.0, badges: { en: ['4.4s 0–100 km/h', '305 km/h Vmax'], de: ['4,4s 0–100 km/h', '305 km/h Vmax'], ru: ['4,4с до 100 км/ч', '305 км/ч'] } },
          midRangeTorquePassing: { score: 9.3, badges: { en: ['440 Nm @ 3,750', '4.4L Stroker'], de: ['440 Nm bei 3.750', '4,4L Stroker'], ru: ['440 Н·м @ 3 750', 'Строкер 4.4L'] } },
          handlingAgility: { score: 9.9, badges: { en: ['KW Clubsport', '1,530 kg Weight'], de: ['KW Clubsport', '1.530 kg leicht'], ru: ['KW Clubsport', '1 530 кг'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['6-Pot Brembo', '~33.2m 100–0'], de: ['6-Kolben-Brembo', '~33,2m 100–0'], ru: ['6-поршн. Brembo', '~33,2м 100–0'] } },
          efficiencyFuel: { score: 2.5, badges: { en: ['13.4–16.2 L/100km', '420 km Range'], de: ['13,4–16,2 L/100km', '420 km Reichweite'], ru: ['13,4–16,2 л/100 км', 'Запас 420 км'] } },
          taxInsuranceNorm: { score: 2.5, badges: { en: ['Euro 5 · 4.4L V8', 'Exotic Insurance'], de: ['Euro 5 · 4,4L V8', 'Exoten-Vers.'], ru: ['Euro 5 · 4.4L V8', 'Страховка топ'] } },
          maintenanceRepairCosts: {
            score: 6.0,
            badges: { en: ['Collector Parts', 'Rare GTS Spares'], de: ['Sammler-Preise', 'Seltene GTS-Teile'], ru: ['Цены коллекц.', 'Редкие детали'] },
            repairGuide: {
              routine: [
                { when: { en: 'Annual / 5,000 km', de: 'Jährlich / 5.000 km', ru: 'Ежегодно / 5 тыс. км' }, action: { en: '10W-60 ester oil & DOT 4 Racing brake fluid', de: '10W-60-Öl & DOT-4-Rennbremsflüssigkeit', ru: 'Масло 10W-60 и гоночная тормозная жидкость' }, cost: '€480–€720' },
                { when: { en: '25,000–40,000 km', de: '25.000–40.000 km', ru: '25–40 тыс. км' }, action: { en: 'M LSD diff fluid & NGK spark plugs', de: 'M-Diff-Öl & NGK-Zündkerzen', ru: 'Масло M-редуктора и свечи NGK' }, cost: '€480–€740' }
              ],
              critical: [
                { when: { en: '40,000–70,000 km', de: '40.000–70.000 km', ru: '40–70 тыс. км' }, action: { en: 'Preventive S65B44 rod bearing service', de: 'Vorsorglicher S65B44-Pleuellagerwechsel', ru: 'Превентивные вкладыши S65B44' }, cost: '€2,800–€3,900', risk: { en: 'Loss of matching-numbers GTS engine', de: 'Verlust des Original-GTS-Motors', ru: 'Утрата оригинального мотора' }, damage: '€35,000+' },
                { when: { en: '50,000–80,000 km', de: '50.000–80.000 km', ru: '50–80 тыс. км' }, action: { en: 'Dual throttle body actuators (metal gears)', de: 'Beide Drosselklappensteller überholen', ru: 'Оба актуатора дросселей' }, cost: '€1,500–€2,100', risk: { en: 'Sudden limp mode on circuit', de: 'Notlauf auf der Strecke', ru: 'Аварийный режим на треке' }, damage: '€2,600+' }
              ]
            }
          },
          depreciationResale: { score: 9.3, badges: { en: ['Appreciating Asset', '1 of 138 Icon'], de: ['Wertsteigerung', '1-von-138-Ikone'], ru: ['Растущий актив', '1 из 138'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Alpinweiß III', code: '300', hex: '#f2f3f0', glow: 'rgba(242, 243, 240, 0.22)', isDefault: true },
    { name: 'Jerezschwarz Metallic', code: 'A73', hex: '#141720', glow: 'rgba(40, 50, 72, 0.24)' },
    { name: 'Spacegrau Metallic', code: 'A52', hex: '#6c727a', glow: 'rgba(108, 114, 122, 0.2)' },
    { name: 'Silverstone II Metallic', code: 'A29', hex: '#b6c0cc', glow: 'rgba(182, 192, 204, 0.2)' },
    { name: 'Interlagos Blau Metallic', code: 'A30', hex: '#1c3e7d', glow: 'rgba(28, 62, 125, 0.26)' },
    { name: 'Melbourne Rot Metallic', code: 'A75', hex: '#9e1c24', glow: 'rgba(158, 28, 36, 0.24)' },
    { name: 'Mineralweiß Metallic', code: 'A96', hex: '#e9eaec', glow: 'rgba(233, 234, 236, 0.2)' },
    { name: 'Feuerorange II', code: 'U94', hex: '#e04f16', glow: 'rgba(224, 79, 22, 0.28)' },
    { name: 'Frozen Grey Metallic', code: 'U83', hex: '#62666b', glow: 'rgba(98, 102, 107, 0.22)' }
  ],
  engineDates: {
    '4.0-v8-s65': '09/2007–07/2013',
    '4.4-v8-gts': '07/2010–12/2010'
  },
  inDepth: {
    defaultEngineId: '4.0-v8-s65',
    defaultGroupKey: 'm3-s65',
    verdict: {
      en: 'The **E92 BMW M3** holds a singular place in automotive history as the **only V8-powered M3** ever produced. Its hand-built **4.0L S65 V8** spins cleanly to **8,400 rpm** via eight individual throttle bodies, paired with razor-sharp hydraulic steering, a variable M locking differential, and an exposed carbon-fiber roof.\n\nBuy with your head as well as your heart: documented **rod bearings** and rebuilt **throttle actuators** turn it into a rewarding, appreciating modern classic. For extreme collectors, the ultra-rare **138-unit M3 GTS (4.4L)** stands as the ultimate factory homologation icon.',
      de: 'Der **BMW M3 (E92)** nimmt als **einziger V8-M3 aller Zeiten** eine Sonderstellung in der Automobilgeschichte ein. Sein **4,0L-S65-V8** dreht über acht Einzeldrosselklappen frei bis **8.400/min**, begleitet von hydraulischer M-Lenkung, variabler M-Differenzialsperre und serienmäßigem Sichtcarbon-Dach.\n\nMit Köpfchen kaufen lohnt sich: Belegte **Pleuellager** und überholte **Drosselklappensteller** machen ihn zu einem zuverlässigen, wertstabilen Klassiker. Für Sammler krönt der extrem seltene **M3 GTS (4,4L, 138 Stück)** die Baureihe.',
      ru: '**BMW M3 (E92)** занимает особое место в истории как **единственный M3 с двигателем V8**. Его атмосферный **4.0L S65** раскручивается до **8 400 об/мин** через восемь дроссельных заслонок, дополняясь честным гидроусилителем, самоблоком M и карбоновой крышей.\n\nПодходите к выбору с холодной головой: подтверждённая замена **шатунных вкладышей** и ремонт **актуаторов дросселей** превращают его в надёжную коллекционную классику. А редчайший **M3 GTS (4.4L, 138 шт.)** венчает всю серию E92.'
    },
    engineCosts: {
      '4.0-v8-s65': { group: 'm3-s65', avgFuelL100: 13.5, fuelPrice: 1.88, tax: 410, ins: 1580, service: 980 },
      '4.4-v8-gts': { group: 'm3-gts', avgFuelL100: 14.8, fuelPrice: 1.92, tax: 460, ins: 2950, service: 1650 }
    },
    groups: {
      'm3-s65': {
        stats: {
          en: [
            { source: 'Owner / Club Data', value: 'Iconic V8', note: 'Solid core once rod bearings & actuators are done.' },
            { source: 'Collector Market', value: 'Strong Appreciation', note: 'Clean Competition & 6-MT cars lead demand.' },
            { source: 'ADAC / Inspection', value: 'Clean Chassis', note: 'Low rust; monitor EDC dampers & DKG seals.' }
          ],
          de: [
            { source: 'Club-Daten', value: 'Robuster Kern', note: 'Nach Pleuellagern & Stellern sehr standfest.' },
            { source: 'Sammler-Markt', value: 'Starke Wertkurve', note: 'Competition-Paket & 6-Gang führen die Nachfrage.' },
            { source: 'TÜV-Report', value: 'Rostarm', note: 'Kaum Rost; EDC-Dämpfer & DKG-Dichtung prüfen.' }
          ],
          ru: [
            { source: 'Клубные данные', value: 'Крепкий блок', note: 'Надёжен после замены вкладышей и актуаторов.' },
            { source: 'Рынок классики', value: 'Рост цены', note: 'Лидируют версии Competition и 6-МКПП.' },
            { source: 'Осмотры TÜV', value: 'Без коррозии', note: 'Следите за стойками EDC и поддоном DKG.' }
          ]
        },
        extendedChecks: {
          en: ['Demand invoice & photo proof of rod bearing replacement.', 'Confirm both throttle actuators rebuilt with metal gears.', 'Inspect CFRP roof clearcoat & full paint depth readings.'],
          de: ['Rechnung & Fotos des Pleuellagerwechsels verlangen.', 'Überholung beider Drosselklappensteller prüfen.', 'Klarlack des Carbon-Dachs & Lackschichtdicke messen.'],
          ru: ['Потребуйте чеки и фото замены шатунных вкладышей.', 'Проверьте ремонт обоих актуаторов дросселей.', 'Осмотрите лак карбоновой крыши и толщину ЛКП.']
        },
        savingsNote: {
          en: 'Buying an M3 with rod bearings and throttle actuators already completed saves €3,600–€4,900 on day one.',
          de: 'Ein M3 mit bereits erledigten Pleuellagern und Stellern spart ab Tag eins rund 3.600–4.900 €.',
          ru: 'Покупка M3 с уже заменёнными вкладышами и актуаторами экономит €3 600–4 900 сразу после покупки.'
        },
        market: {
          supplyDemand: { en: 'Scarce clean EU-spec examples; Competition Package and 6-speed manuals sell rapidly.', de: 'Gepflegte EU-Modelle sind rar; Competition-Paket und Handschalter sind sofort vergriffen.', ru: 'Чистые европейские экземпляры редки; Competition и механика уходят мгновенно.' },
          sweetSpot: { en: '2010–2013 LCI Competition-Paket (ZCP) with done bearings & actuators (€46,000–€62,000).', de: '2010–2013 LCI Competition-Paket (ZCP) mit gemachten Lagern (46.000–62.000 €).', ru: '2010–2013 LCI Competition (ZCP) с готовыми вкладышами (€46 000–62 000).' },
          outlook3to5yr: { en: 'Appreciating modern classic (€48,000–€68,000+) as the last naturally aspirated M3.', de: 'Wertsteigernder Klassiker (48.000–68.000 €+) als letzter Saugmotor-M3.', ru: 'Растущая классика (€48 000–68 000+) как последний атмосферный M3.' }
        },
        watchoutExtra: {
          en: ['Always warm the oil to 90 °C before crossing 4,000 rpm.', 'Avoid accident-repaired US-salvage imports masquerading as clean EU cars.'],
          de: ['Öl immer erst auf ~90 °C warmfahren, bevor es über 4.000/min geht.', 'Vor reparierten Unfall-Reimporten ohne Historie hüten.'],
          ru: ['Всегда прогревайте масло до ~90 °C перед раскруткой выше 4 000 об/мин.', 'Избегайте восстановленных битых импортных экземпляров без истории.']
        }
      },
      'm3-gts': {
        stats: {
          en: [
            { source: 'Rarity', value: '138 Units Worldwide', note: 'Immediate modern-classic investment status.' },
            { source: 'Nürburgring', value: '7:48 Lap Time', note: 'Factory KW Clubsport & semi-slick aero.' },
            { source: 'Collector Market', value: '€180k–€240k', note: 'Low-mileage Fire Orange cars lead auctions.' }
          ],
          de: [
            { source: 'Seltenheit', value: '138 Stück weltweit', note: 'Gesuchtes Investment-Sammlerfahrzeug.' },
            { source: 'Nürburgring', value: '7:48 Minuten', note: 'KW Clubsport & ab Werk auf Rundstrecke getrimmt.' },
            { source: 'Sammler-Markt', value: '180–240 Tsd. €', note: 'Unfallfreie Feuerorange-Wagen führen Auktionen an.' }
          ],
          ru: [
            { source: 'Редкость', value: '138 шт. в мире', note: 'Безусловный коллекционный актив.' },
            { source: 'Нюрбургринг', value: '7:48 круг', note: 'Заводская подвеска KW Clubsport и аэро.' },
            { source: 'Рынок', value: '€180–240 тыс.', note: 'Рекордные цены на экземпляры Fire Orange.' }
          ]
        },
        extendedChecks: {
          en: ['Verify BMW Classic authenticity & matching S65B44 serial.', 'Inspect original titanium muffler, cage & polycarbonate windows.', 'Check annual oil changes despite ultra-low mileage.'],
          de: ['Echtheit über BMW Classic & Matching-Numbers prüfen.', 'Original-Titan-Auspuff, Käfig & Makrolon-Scheiben kontrollieren.', 'Jährlichen Ölwechsel trotz minimaler Laufleistung belegen lassen.'],
          ru: ['Подтвердите подлинность VIN и мотора через BMW Classic.', 'Проверьте родной титан-выхлоп, каркас и поликарбонат.', 'Убедитесь в ежегодном обслуживании даже при простое.']
        },
        savingsNote: {
          en: 'Preserving matching-numbers originality protects far more value than any performance modification.',
          de: 'Strikt originale Historie sichert bei einem 138-Stück-GTS deutlich mehr Wert als jedes Tuning.',
          ru: 'Сохранение абсолютного стока важнее любых доработок для инвестиционной цены GTS.'
        },
        market: {
          supplyDemand: { en: 'Virtually zero public supply; most trade privately between collectors.', de: 'Kaum öffentliches Angebot; Wechsel erfolgen meist direkt unter Sammlern.', ru: 'Почти не появляется в открытой продаже — переходит из коллекции в коллекцию.' },
          sweetSpot: { en: 'Fully original EU-spec example with <25,000 km and complete documentation.', de: 'Vollständig originales EU-Exemplar unter 25.000 km mit lückenloser Mappe.', ru: 'Полностью оригинальный европейский GTS с пробегом до 25 000 км.' },
          outlook3to5yr: { en: 'Long-term blue-chip appreciation alongside Porsche 997 GT3 RS.', de: 'Langfristige Wertsteigerung auf Niveau des Porsche 997 GT3 RS.', ru: 'Стабильный долгосрочный рост на уровне Porsche 997 GT3 RS.' }
        },
        watchoutExtra: {
          en: ['Verify fire extinguisher & harness expiration dates if attending track events.', 'Confirm zero unauthorized aftermarket engine software.'],
          de: ['Bei Trackdays Gültigkeit von Feuerlöscher & Gurten prüfen.', 'Originalität der Motorsoftware bestätigen lassen.'],
          ru: ['На трек-днях проверяйте срок годности ремней и огнетушителя.', 'Убедитесь в заводской прошивке ЭБУ.']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'E92 M3 Editions & Packages', de: 'E92 M3 Editionen & Pakete', ru: 'Версии и пакеты E92 M3' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2010 LCI & Competition Updates', de: '2010 LCI- & Competition-Updates', ru: 'Обновления LCI 2010 и Competition' },
      faceliftKicker: { en: 'LCI / ZCP', de: 'LCI / ZCP', ru: 'LCI / ZCP' },
      trims: [
        {
          id: 'base',
          tierClass: 'tier-3',
          tier: { en: 'Pure', de: 'Pur', ru: 'База' },
          name: { en: 'M3 Basis', de: 'M3 Basis', ru: 'M3 Basis' },
          delta: { en: '-€3,500 – €5,000', de: '-3.500 – 5.000 €', ru: '-€3 500 – €5 000' },
          isSweetSpot: false,
          summary: { en: 'Carbon roof, 18" Styling 219M, cloth/leather speed seats, pure passive dampers.', de: 'Carbon-Dach, 18" Styling 219M, Stoff/Leder-Sitze, passives M-Fahrwerk.', ru: 'Карбон-крыша, 18" Styling 219M, пассивная M-подвеска.' },
          highlights: { en: ['CFRP Roof', '18" Forged 219M'], de: ['Carbon-Dach', '18"-Schmiederad 219M'], ru: ['Карбон-крыша', 'Ковка 18"'] }
        },
        {
          id: 'mdrive-edc',
          tierClass: 'tier-5',
          tier: { en: 'Balanced', de: 'Alltag', ru: 'Баланс' },
          name: { en: 'M Drive & EDC', de: 'M Drive & EDC', ru: 'M Drive & EDC' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: false,
          summary: { en: 'Adds adaptive 3-mode EDC dampers, M button presets, 19" 220M & Novillo leather.', de: 'Mit adaptivem EDC-Fahrwerk, M-Taste, 19"-Rädern 220M & Novillo-Leder.', ru: 'Адаптивные стойки EDC, кнопка M, 19" 220M и кожа Novillo.' },
          highlights: { en: ['Adaptive EDC', '19" 220M Forged', 'Novillo Leather'], de: ['EDC-Fahrwerk', '19" 220M', 'Novillo-Leder'], ru: ['Стойки EDC', 'Диски 19"', 'Кожа Novillo'] }
        },
        {
          id: 'competition',
          tierClass: 'tier-8',
          tier: { en: 'Sweet Spot', de: 'Empfehlung', ru: 'Лучший выбор' },
          name: { en: 'Competition-Paket (ZCP)', de: 'Competition-Paket (ZCP)', ru: 'Competition (ZCP)' },
          delta: { en: '+€5,000 – €9,000', de: '+5.000 – 9.000 €', ru: '+€5 000 – €9 000' },
          isSweetSpot: true,
          summary: { en: 'Gold standard: -10 mm ride height, wider 19" Styling 359M Y-spokes, Sport EDC & MDM tuning.', de: 'Goldstandard: -10 mm Tieferlegung, 19" Styling 359M Y-Speiche, Sport-EDC & MDM-Abstimmung.', ru: 'Золотой стандарт: занижение 10 мм, кованые 19" 359M, спорт-настройка EDC и MDM.' },
          highlights: { en: ['19" Styling 359M', '-10 mm Stance', 'ZCP EDC/MDM'], de: ['19" Styling 359M', '-10 mm tiefer', 'ZCP-Abstimmung'], ru: ['19" Styling 359M', '-10 мм клиренс', 'Настройка ZCP'] }
        },
        {
          id: 'frozen-edition',
          tierClass: 'tier-9',
          tier: { en: 'Limited', de: 'Limitiert', ru: 'Лимитированная' },
          name: { en: 'Frozen / Edition', de: 'Frozen / Edition', ru: 'Frozen / Edition' },
          delta: { en: '+€10,000 – €18,000', de: '+10.000 – 18.000 €', ru: '+€10 000 – €18 000' },
          isSweetSpot: false,
          summary: { en: 'Matte Frozen Individual paint, contrast-stitched Novillo, gloss black trim & ZCP pack.', de: 'Matte Frozen-Lackierung, Kontrastnähte, Schwarz-Glanz-Details & ZCP-Paket.', ru: 'Матовый окрас Frozen, контрастная строчка, чёрный глянец и ZCP.' },
          highlights: { en: ['Matte Frozen Paint', 'Contrast Leather', 'ZCP Included'], de: ['Frozen-Lackierung', 'Kontrast-Leder', 'Inkl. ZCP'], ru: ['Матовый Frozen', 'Контраст салон', 'Пакет ZCP'] }
        },
        {
          id: 'gts',
          tierClass: 'tier-10',
          tier: { en: 'Collector Icon', de: 'Sammler-Ikone', ru: 'Коллекционная' },
          name: { en: 'M3 GTS (4.4L)', de: 'M3 GTS (4,4L)', ru: 'M3 GTS (4.4L)' },
          delta: { en: '+€135,000+', de: '+135.000 €+', ru: '+€135 000+' },
          isSweetSpot: false,
          summary: { en: '1 of 138: 4.4L V8, Fire Orange, roll cage, KW Clubsport, 6-pot Brembo & titanium exhaust.', de: '1 von 138: 4,4L-V8, Feuerorange, Käfig, KW Clubsport, Brembo & Titan-Auspuff.', ru: '1 из 138: 4.4L V8, Fire Orange, каркас, KW Clubsport, Brembo и титан.' },
          highlights: { en: ['450 HP 4.4L V8', 'Roll Cage', '6-Pot Brembo'], de: ['450 PS 4,4L-V8', 'Überrollkäfig', '6-Kolben-Brembo'], ru: ['450 л.с. 4.4L', 'Каркас', 'Brembo 6-поршн.'] }
        }
      ],
      matrix: [
        { feature: { en: 'Exposed Carbon-Fiber Roof', de: 'Sichtcarbon-Dach', ru: 'Карбоновая крыша' }, vals: ['std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Variable M LSD (0–100%)', de: 'Variable M-Sperre', ru: 'Самоблок M Diff' }, vals: ['std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Adaptive 3-Mode EDC Dampers', de: 'Adaptives EDC-Fahrwerk', ru: 'Адаптивные стойки EDC' }, vals: ['no', 'std', 'std', 'std', 'no'] },
        { feature: { en: '19" Styling 359M Y-Spoke', de: '19" Styling 359M Y-Speiche', ru: 'Диски 19" 359M' }, vals: ['no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: '7-Speed M DKG Dual-Clutch', de: '7-Gang M DKG', ru: 'Робот M DKG' }, vals: ['opt', 'opt', 'opt', 'opt', 'std'] },
        { feature: { en: 'Factory Roll Cage & KW Clubsport', de: 'Käfig & KW Clubsport', ru: 'Каркас и KW Clubsport' }, vals: ['no', 'no', 'no', 'no', 'std'] }
      ],
      interiorNotes: {
        en: [
          'BMW Individual Audio (752) sounds dramatically richer than standard HiFi.',
          'Check side bolsters of the driver’s Novillo seat for entry wear.'
        ],
        de: [
          'Das BMW Individual High End Audio klingt deutlich besser als das Basis-HiFi.',
          'Einstiegswange des Fahrer-Novillo-Sitzes auf Abrieb prüfen.'
        ],
        ru: [
          'Аудиосистема BMW Individual звучит намного богаче базовой HiFi.',
          'Проверьте потёртость боковой поддержки водительского кресла Novillo.'
        ]
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Crisp shift-light LEDs around the 8,400 rpm tachometer glow orange-to-red as oil warms up.',
          de: 'Schaltblitz-LEDs im 8.400/min-Drehzahlmesser geben beim Warmfahren den optimalen Drehzahlbereich frei.',
          ru: 'Подсветка тахометра до 8 400 об/мин плавно сдвигает зону отсечки по мере прогрева масла.'
        }
      },
      faceliftUpgrades: {
        en: [
          '2010 LCI added crisp LED lightbar tail lights and faster hard-drive CIC iDrive.',
          'Competition Package (ZCP) launched with -10 mm springs, 19" Styling 359M wheels, and sharper EDC/MDM maps.'
        ],
        de: [
          'Das LCI-Update 2010 brachte markante LED-Lichtleiter-Rückleuchten und das schnelle CIC-iDrive.',
          'Das Competition-Paket (ZCP) führte -10 mm Fahrwerk, 19" Styling 359M und geschärftes EDC/MDM ein.'
        ],
        ru: [
          'Рестайлинг 2010 принёс LED-фонари со световодами и быструю систему CIC iDrive.',
          'Пакет Competition (ZCP) добавил занижение 10 мм, диски 19" 359M и спортивный софт EDC/MDM.'
        ]
      }
    }
  }
});
