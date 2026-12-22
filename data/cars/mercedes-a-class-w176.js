// AutoDuel Vehicle Data — mercedes-a-class-w176
registerAutoDuelVehicle({
  roster: {
    id: 'mercedes-a-class-w176',
    number: '45',
    carType: 'hatchback',
    gridOrder: 45,
    gridLabel: 'Mercedes A-Class (W176)',
    yearMake: '2012-2018 MERCEDES-BENZ',
    shortTitle: 'A-CLASS (W176)',
    fullName: '2012-2018 Mercedes-Benz A-Class (W176)',
    rarityClass: 'rarity-dependable',
    rarityLabel: { en: 'PREMIUM COMPACT', de: 'PREMIUM-KOMPAKT', ru: 'ПРЕМИУМ-КОМПАКТ' },
    drivetrain: 'FWD',
    image: 'assets/mercedes-a-class-w176.webp',
    defaultEngineId: 'a180-1.6-m270',
    productionSite: {
      country: 'DE',
      en: 'Germany (Rastatt) / Finland (Uusikaupunki)',
      de: 'Deutschland (Rastatt) / Finnland (Uusikaupunki)',
      ru: 'Германия (Раштатт) / Финляндия (Уусикаупунки)'
    },
    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: {
        en: 'Firm-Sporty Compact Setup (Urban/Comfort Softest)',
        de: 'Straff-sportliches Kompaktfahrwerk (Urban/Komfort am sanftesten)',
        ru: 'Плотная настройка шасси (Urban мягче AMG Line)'
      },
      highwayNoise: {
        en: '~68 dB · Quiet Wind Sealing',
        de: '~68 dB · Ruhige Windgeräusche',
        ru: '~68 дБ · Тихий на ветру'
      },
      cabinMaterials: {
        en: 'Soft-Touch Dash · Jet-Vent Trim · Floating Screen',
        de: 'Soft-Touch-Cockpit · Turbinendüsen · Freistehendes Display',
        ru: 'Мягкая панель · Дефлекторы-турбины · Отдельный экран'
      },
      controls: '@physButtons',
      turningCircle: '11.0 m',
      visibility: {
        en: 'Low Sleek Roofline · Thick C-Pillars',
        de: 'Flache Dachlinie · Breite C-Säulen',
        ru: 'Низкая крыша · Широкие задние стойки'
      },
      euroNcap: '★★★★★ (2012)',
      safetyTech: {
        en: '✓ ESP · ✓ 7 Airbags · ✓ Collision Prevention Assist',
        de: '✓ ESP · ✓ 7 Airbags · ✓ Collision Prevention Assist',
        ru: '✓ ESP · ✓ 7 подушек · ✓ Система предотвращения столкновений'
      },
      rearRoom: {
        en: 'Compact Rear Headroom · Cozy 4-Adult Cabin',
        de: 'Knappe Kopffreiheit hinten · Kompakter 4-Sitzer-Fond',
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
        ru: 'Спинка 60/40 · Высокая погрузочная кромка'
      },
      payloadRoof: '535 kg · 75 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: {
        en: 'Taut & Planted Autobahn Stability',
        de: 'Straff & spurtreu auf der Autobahn',
        ru: 'Собранный и устойчивый на трассе'
      },
      tractionDiff: {
        en: 'FWD · Electronic Stability & Traction',
        de: 'FWD · Elektronische Traktionskontrolle',
        ru: 'FWD · Электронная система тяги'
      },
      braking1000: '~35.8 m',
      brakeSetup: '@discs4',
      valueRetention: '@retHigh',
      resaleDemand: '@demFast'
    },
    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'FSG 310 6-Speed Synchronized Manual', de: 'FSG 310 6-Gang-Schaltgetriebe', ru: 'FSG 310 6-ст. МКПП' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
            { k: 'fluidService', v: { en: '75W Gear Oil (~100,000–120,000 km)', de: '75W Getriebeöl (~100.000–120.000 km)', ru: 'Масло 75W (~100–120 тыс. км)' } }
          ],
          note: {
            en: 'Durable manual box with low upkeep; occasional notchy 1st-to-2nd shift when cold.',
            de: 'Robustes Schaltgetriebe mit niedrigen Kosten; im kalten Zustand teils hakeliger Wechsel 1→2.',
            ru: 'Надёжная механика с недорогим обслуживанием; на холодную бывает жёсткий переход с 1 на 2 передачу.'
          }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: {
        rustProtection: '@rustGalvanized12y',
        suspensionWear: '@suspMultiLink'
      },
      electronicsReliability: {
        starterAlternator: '@starterStandard12v',
        electronicsRisk: '@elecSimpleEps'
      },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            { k: 'damperSetup', v: { en: 'McPherson Front · 4-Link Rear Axle', de: 'McPherson vorn · Vierlenker-Hinterachse', ru: 'McPherson спереди · 4-рычажная сзади' } }
          ],
          note: {
            en: 'Much firmer than a Golf VII, especially on 18-inch run-flat tyres or AMG Line sports suspension; Urban on 17-inch non-run-flats rides noticeably calmer.',
            de: 'Deutlich straffer als ein Golf VII, besonders mit 18-Zoll-Runflat oder AMG-Line-Sportfahrwerk; Urban mit 17-Zoll-Serienreifen federt spürbar harmonischer.',
            ru: 'Заметно жёстче Golf VII, особенно на шинах run-flat 18" и подвеске AMG Line; комплектация Urban на 17" комфортнее.'
          }
        },
        highwayNoise: {
          specs: [
            { k: 'cabinNoise130', v: { en: '~68 dB(A) at 130 km/h', de: '~68 dB(A) bei 130 km/h', ru: '~68 дБ(А) при 130 км/ч' } }
          ],
          note: {
            en: 'Low drag coefficient (0.27) keeps wind noise subdued; tyre roar depends heavily on run-flat sidewalls.',
            de: 'Guter cW-Wert (0,27) hält Windgeräusche gering; Abrollgeräusche hängen stark von Runflat-Reifen ab.',
            ru: 'Низкий коэффициент аэродинамики (0,27) глушит шум ветра; гул от дороги зависит от шин.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            { k: 'dashTrim', v: { en: 'Soft-Touch Upper Dash · Turbine Air Vents', de: 'Soft-Touch-Armaturenbrett · Turbinen-Düsen', ru: 'Мягкая панель · Дефлекторы-турбины' } }
          ],
          note: {
            en: 'Facelift (2015–2018) improved switchgear feel and added optional Apple CarPlay/Android Auto with larger 8-inch display.',
            de: 'Das Facelift (2015–2018) verbesserte Schalterhaptik und brachte optional CarPlay/Android Auto mit 8-Zoll-Display.',
            ru: 'Рестайлинг (2015–2018) улучшил качество кнопок и добавил опциональный CarPlay/Android Auto с экраном 8".'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '11.0 m' },
            { k: 'bodyDimensions', v: '4,299 × 1,780 mm' }
          ],
          note: {
            en: 'Compact outer footprint makes city parking straightforward once you learn the long bonnet.',
            de: 'Kompakte Außenmaße erleichtern die Parkplatzsuche, trotz langer Motorhaube.',
            ru: 'Компактные габариты удобны в городе, нужно лишь привыкнуть к длинному капоту.'
          }
        },
        visibility: {
          specs: [
            { k: 'sightlines', v: { en: 'Low Rear Window · Wide C-Pillars', de: 'Schmale Heckscheibe · Breite C-Säulen', ru: 'Узкое заднее стекло · Широкие стойки' } }
          ],
          note: {
            en: 'Rear parking sensors and the pop-out reversing camera are strongly recommended on W176.',
            de: 'Parksensoren und die versenkbare Rückfahrkamera sind beim W176 klar empfehlenswert.',
            ru: 'Задние парктроники и камера заднего вида крайне желательны для W176.'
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
            en: 'Strong adult protection (93%) and standard Attention Assist plus radar-based collision warning.',
            de: 'Sehr guter Erwachsenenschutz (93 %) plus Attention Assist und Kollisionswarner serienmäßig.',
            ru: 'Высокая защита взрослых (93%), система контроля усталости и радар сближения в базе.'
          }
        },
        safetyTech: {
          specs: [
            { k: 'activeAssists', v: { en: '✓ ESP · ✓ CPA Plus · ✓ Attention Assist', de: '✓ ESP · ✓ CPA Plus · ✓ Attention Assist', ru: '✓ ESP · ✓ CPA Plus · ✓ Attention Assist' } }
          ],
          note: {
            en: 'Facelift models upgraded Collision Prevention Assist Plus to automatic partial braking.',
            de: 'Ab dem Facelift bremst Collision Prevention Assist Plus automatisch teilverzögert mit.',
            ru: 'На рестайлинге система предотвращения столкновений получила автоматическое подтормаживание.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,699 mm' }
          ],
          note: {
            en: 'Front sports-style seats sit comfortably low; rear legroom is usable but sloped roofline pinches tall adults.',
            de: 'Vorn tiefe, bequeme Sitzposition; hinten ordentlich Beinfreiheit, aber für Große knappe Kopffreiheit.',
            ru: 'Спереди низкая удобная посадка; сзади места в ногах хватает, но крыша ограничивает высоких пассажиров.'
          }
        },
        isofixEntry: {
          specs: [
            { k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Angled Rear Doors', de: '✓ 2× ISOFIX · Schmalerer Türwinkel', ru: '✓ 2× ISOFIX · Умеренный проём дверей' } }
          ],
          note: {
            en: 'Standard child seats fit securely, though bulky rear-facing capsules tighten front passenger legroom.',
            de: 'Normale Kindersitze passen sicher, große Reboarder engen den Beifahrerplatz jedoch ein.',
            ru: 'Стандартные кресла встают надёжно, но крупные люльки против хода сдвигают переднее кресло.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [
            { k: 'bootUpDown', v: '341 L / 1,157 L' }
          ],
          note: {
            en: 'Smaller and narrower opening than Golf VII or Audi A3 8V; adequate for couples and daily groceries.',
            de: 'Kleiner und schmalere Luke als bei Golf VII oder Audi A3 8V; ausreichend für Alltag und Wochenendtrip.',
            ru: 'Меньше и уже, чем у Golf VII и Audi A3 8V; для города и поездок вдвоём достаточно.'
          }
        },
        seatUtility: {
          specs: [
            { k: 'foldingMech', v: { en: '60/40 Split-Fold Rear Bench', de: '60/40 umklappbare Rückbank', ru: 'Складывание спинки 60/40' } }
          ],
          note: {
            en: 'Folding the bench expands length cleanly, though the lip remains noticeably elevated.',
            de: 'Umgeklappt entsteht ordentliche Tiefe, die Ladekante bleibt aber spürbar hoch.',
            ru: 'При сложенных сиденьях объём растёт до 1 157 л, но порог остаётся высоким.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '535 kg' },
            { k: 'roofLoad', v: '75 kg' }
          ],
          note: {
            en: 'Strong payload reserve for four occupants and roof-box holiday luggage.',
            de: 'Gute Zuladungsreserve für vier Personen samt Dachbox-Urlaubsgepäck.',
            ru: 'Хороший запас по грузоподъёмности и нагрузке на крышу.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [
            { k: 'kerbWeight', v: '1,370 kg' }
          ],
          note: {
            en: 'Sharp turn-in and high-speed stability stand out in the compact segment.',
            de: 'Präzises Einlenken und hohe Autobahnstabilität zählen zu den Stärken.',
            ru: 'Точный вход в поворот и высокая стабильность на трассе — сильные стороны.'
          }
        },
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
        w176StarImage: {
          en: 'You want modern Mercedes badge appeal and cabin design: Facelift LED lights, turbine vents, and Urban chrome look far newer than rivals.',
          de: 'Du willst modernen Mercedes-Auftritt und Cockpit-Design: Facelift-LED, Turbinendüsen und Urban-Chrom wirken zeitlos edel.',
          ru: 'Ты ценишь стиль и имидж Mercedes: LED-фары рестайлинга, турбинные дефлекторы и отделка Urban выглядят свежо.'
        },
        w176AutobahnChassis: {
          en: 'You enjoy planted high-speed stability: The low-slung W176 tracks straight and handles brisk backroads confidently.',
          de: 'Du schätzt ruhige Autobahn-Stabilität: Der tiefe W176 liegt satt auf der Straße und lenkt präzise ein.',
          ru: 'Тебе нужна уверенная устойчивость на трассе: Низкий W176 отлично держит курс и точно рулится.'
        },
        w176M270Reliable: {
          en: 'You want clean Euro 6 petrol motoring: The chain-driven M270 avoids diesel DPF issues while delivering brisk low-rev torque.',
          de: 'Du willst sauberen Euro-6-Benzinbetrieb: Der Ketten-M270 meidet DPF-Probleme und zieht dank Turbo früh an.',
          ru: 'Ты выбираешь чистый бензиновый мотор: Цепной M270 избавляет от забот с сажевым фильтром и бодро тянет с низов.'
        },
        w176Om607Economy: {
          en: 'You prioritize ultra-low fuel bills: The 1.5L diesel sips 4.2–5.1 L/100km and regularly clears 950+ km per tank.',
          de: 'Du willst extrem niedrige Spritkosten: Der 1,5L-Diesel begnügt sich mit 4,2–5,1 L und schafft leicht 950+ km.',
          ru: 'Ты хочешь минимальный расход: Дизель 1.5 л укладывается в 4,2–5,1 л и легко проезжает 950+ км на баке.'
        },
        w176Om651Torque: {
          en: 'You commute long highway distances: The robust 2.1L diesel combines 300–350 Nm effortlessness with 1,000 km tank range.',
          de: 'Du pendelst oft auf der Autobahn: Der kräftige 2,1L-Diesel bietet souveräne 300–350 Nm und rund 1.000 km Reichweite.',
          ru: 'Ты часто ездишь по трассе: Крепкий дизель 2.1 л сочетает тягу 300–350 Н·м и запас хода до 1 000 км.'
        },
        w176TightRearBoot: {
          en: 'You need generous rear space or a huge boot: A 341 L luggage bay and tight roofline trail Golf VII and A3 8V.',
          de: 'Du brauchst viel Fond- und Kofferraum: 341 L Volumen und die flache Dachlinie liegen hinter Golf VII und A3 8V.',
          ru: 'Тебе нужен большой багажник и просторный задний ряд: Объём 341 л и низкая крыша уступают Golf VII и A3 8V.'
        },
        w176FirmRide: {
          en: 'You prioritize plush pothole comfort: Stiff damping and run-flat tyres transmit sharper bumps than mainstream hatches.',
          de: 'Du bevorzugst weichen Abrollkomfort: Das straffe Fahrwerk und Runflat-Reifen geben kurze Stöße deutlich weiter.',
          ru: 'Ты любишь мягкую подвеску: Плотные амортизаторы и шины run-flat жёстче передают неровности.'
        },
        w176ServiceCost: {
          en: 'You expect budget hatchback servicing: Mercedes hourly rates, DCT fluid changes, and sensor costs exceed VW/Ford levels.',
          de: 'Du erwartest Kleinwagen-Wartungskosten: Mercedes-Stundensätze, DCT-Ölwechsel und Sensoren sind spürbar teurer.',
          ru: 'Ты ждёшь цен обслуживания бюджетного хэтча: Сервис Mercedes, масло DCT и запчасти дороже массовых марок.'
        },
        w176PoorRearView: {
          en: 'You hate tight city reversing without aids: Thick C-pillars and a narrow tailgate window demand camera or sensors.',
          de: 'Du parkst ungern ohne gute Rundumsicht: Breite C-Säulen und die kleine Heckscheibe erfordern Kamera oder Sensoren.',
          ru: 'Тебе важен хороший обзор назад: Широкие стойки и узкое окно требуют камеры или парктроников.'
        }
      }
    },
    buyerFitGroups: {
      'm270-petrol': {
        summary: {
          en: 'Stylish, agile German compact hatchback pairing turbo petrol refinement with premium cabin appeal.',
          de: 'Stilvoller, agiler Premium-Kompaktwagen mit kultiviertem Turbo-Benziner und edlem Innenraum.',
          ru: 'Стильный и юркий премиум-хэтчбек с бодрым турбобензином и выразительным салоном.'
        },
        ideal: ['w176StarImage', 'w176AutobahnChassis', 'w176M270Reliable'],
        skip: ['w176TightRearBoot', 'w176FirmRide', 'w176ServiceCost']
      },
      'm270-perf': {
        summary: {
          en: 'Fast, planted warm-hatchback offering 184–218 HP punch and confident all-weather grip without full AMG costs.',
          de: 'Schneller, satter Kompaktwagen mit 184–218 PS Druck und souveräner Traktion unterhalb der AMG-Kosten.',
          ru: 'Быстрый и собранный хэтчбек с тягой 184–218 л.с. и отличным зацепом без расходов уровня AMG.'
        },
        ideal: ['w176StarImage', 'w176AutobahnChassis', 'w176M270Reliable'],
        skip: ['w176TightRearBoot', 'w176FirmRide', 'w176ServiceCost']
      },
      'om607-diesel': {
        summary: {
          en: 'Frugal everyday diesel compact with ultra-low fuel burn and low tax — ideal for calm highway commuters.',
          de: 'Sparsamer Alltags-Diesel mit minimalem Verbrauch und niedriger Steuer — ideal für ruhige Pendler.',
          ru: 'Экономичный дизельный компакт с минимальным расходом и налогом для спокойных поездок по трассе.'
        },
        ideal: ['w176StarImage', 'w176Om607Economy', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'w176TightRearBoot', 'w176PoorRearView']
      },
      'om651-diesel': {
        summary: {
          en: 'Effortless long-distance Mercedes cruiser powered by the durable 2.1L chain-driven diesel and wide torque plateau.',
          de: 'Souveräner Langstrecken-Mercedes mit langlebigem 2,1L-Ketten-Diesel und kräftigem Durchzug.',
          ru: 'Надёжный трассовый круизёр с долговечным цепным дизелем 2.1 л и мощной полкой момента.'
        },
        ideal: ['w176StarImage', 'w176Om651Torque', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'w176TightRearBoot', 'w176ServiceCost']
      }
    },
    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid Galvanized Shell — Inspect Rear Subframe & Brake Pipes',
          strengths: [
            'Substantially better rust protection than older W168/W169 A-Classes; body panels age cleanly in Europe.',
            'Cabin trim feels rigid with tight exterior panel gaps and durable paint finishes.'
          ],
          watchouts: [
            'Check rear spring perches, coil springs (occasional snaps), and brake lines for road-salt corrosion.',
            'Panoramic sunroof drains require periodic cleaning to avoid damp boot carpets.'
          ],
          beforeYouBuy: [
            'Inspect rear coil springs and rear subframe mounting points for rust or flaking paint.',
            'Test panoramic sunroof operation and check spare-wheel well for moisture.'
          ]
        },
        de: {
          headline: 'Solide verzinkte Karosserie — Hinterachse & Federn prüfen',
          strengths: [
            'Deutlich besserer Rostschutz als alte A-Klassen (W168/W169); Lack und Bleche altern sauber.',
            'Verwindungssteife Karosserie mit engen Spaltmaßen und langlebigem Innenraumfinish.'
          ],
          watchouts: [
            'Hintere Schraubenfedern (gelegentlicher Federbruch) und Bremsleitungen auf Streusalz prüfen.',
            'Abläufe des optionalen Panorama-Schiebedachs frei halten, sonst droht Feuchtigkeit.'
          ],
          beforeYouBuy: [
            'Hintere Federn und Hinterachsträger auf Rostansätze oder gebrochene Windungen kontrollieren.',
            'Panorama-Dach komplett öffnen/schließen und Kofferraumwanne auf Trockenheit prüfen.'
          ]
        },
        ru: {
          headline: 'Крепкий оцинкованный кузов — проверьте пружины и подрамник',
          strengths: [
            'Намного лучшая защита от коррозии по сравнению с прошлыми поколениями A-Class.',
            'Жёсткий кузов с ровными зазорами и стойким лакокрасочным покрытием.'
          ],
          watchouts: [
            'Осмотрите задние пружины (бывают поломки витка) и тормозные трубки на следы реагентов.',
            'Дренажи панорамной крыши нужно чистить, чтобы не допустить влаги в багажнике.'
          ],
          beforeYouBuy: [
            'Проверьте задние пружины и точки крепления подрамника на коррозию.',
            'Проверьте работу панорамной крыши и сухость ниши под полом багажника.'
          ]
        }
      },
      electronicsReliability: {
        en: {
          headline: 'Mature Compact Architecture — Verify Thermostat, NOx & Infotainment',
          strengths: [
            'Proven MFA platform electronics hold up well compared to larger flagship Mercedes sedans.',
            'Standard Collision Prevention Assist Plus and electric steering rarely trigger catastrophic bills.'
          ],
          watchouts: [
            'Early NTG 4.5 infotainment screens can glitch or freeze; facelift NTG 5*1 units are notably crisper.',
            'Auxiliary battery under passenger footwell triggers Eco Start/Stop warnings when weak after 5–7 years.'
          ],
          beforeYouBuy: [
            'Verify Eco Start/Stop activates once warm and check dashboard for auxiliary battery faults.',
            'Test Bluetooth pairing, reversing camera pop-out mechanism, and LED headlight levelling.'
          ]
        },
        de: {
          headline: 'Reife Kompakt-Elektronik — Zusatzbatterie & Infotainment testen',
          strengths: [
            'Überschaubare MFA-Bordnetzarchitektur arbeitet zuverlässiger als große Oberklasse-Baureihen.',
            'Serien-Assistenzsysteme und elektrische Lenkung fallen vergleichsweise selten aus.'
          ],
          watchouts: [
            'Frühe NTG-4.5-Displays hängen gelegentlich; das Facelift-NTG-5*1 läuft spürbar flüssiger.',
            'Die kleine Zusatzbatterie im Beifahrerfußraum meldet nach 5–7 Jahren oft Störungen im Start-Stopp-System.'
          ],
          beforeYouBuy: [
            'Im warmen Zustand prüfen, ob Eco Start-Stopp arbeitet und keine Batteriemeldung erscheint.',
            'Bluetooth, ausfahrbare Rückfahrkamera und LED-Scheinwerfer-Leuchtweitenregulierung testen.'
          ]
        },
        ru: {
          headline: 'Зрелая электроника MFA — проверьте доп. АКБ и мультимедиа',
          strengths: [
            'Проще и надёжнее электрики старших моделей Mercedes.',
            'Электроусилитель руля и базовые ассистенты редко требуют дорогого ремонта.'
          ],
          watchouts: [
            'Ранние системы NTG 4.5 иногда подвисают; рестайлинг NTG 5*1 работает заметно быстрее.',
            'Малая дополнительная АКБ в ногах пассажира через 5–7 лет вызывает ошибки Start/Stop.'
          ],
          beforeYouBuy: [
            'Убедитесь, что на прогретой машине нет ошибок Start/Stop и дополнительной батареи.',
            'Проверьте Bluetooth, выдвижную камеру заднего вида и корректор LED-фар.'
          ]
        }
      }
    },
    dossierGroups: {
      'w176-chassis': ['buildQualityRust', 'electronicsReliability']
    },
    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: {
          en: 'FSG 310 · 6-Speed Manual',
          de: 'FSG 310 · 6-Gang-Schaltgetriebe',
          ru: 'FSG 310 · 6-ст. Механика'
        },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Mercedes FSG 310 6-Speed Manual', de: 'Mercedes FSG 310 6-Gang-Schaltgetriebe', ru: 'Mercedes FSG 310 6-ст. МКПП' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: '75W Gear Oil (~100,000–120,000 km)', de: '75W Getriebeöl (~100.000–120.000 km)', ru: 'Масло 75W (~100–120 тыс. км)' } }
              ],
              note: {
                en: 'Simple, robust manual gearbox with predictable maintenance and zero dual-clutch mechatronics risk.',
                de: 'Schlichtes, robustes Schaltgetriebe mit planbarer Wartung ohne DKG-Mechatronik-Risiko.',
                ru: 'Простая и надёжная механика без риска ремонта мехатроника робота.'
              }
            }
          }
        }
      },
      '7g-dct': {
        category: 'automatic',
        label: { en: '7G-DCT Dual-Clutch', de: '7G-DCT Doppelkupplung', ru: '7G-DCT Робот' },
        shortLabel: { en: '7G-DCT', de: '7G-DCT', ru: '7G-DCT' },
        subLabel: {
          en: '724.0 · 7-Speed Wet Dual-Clutch',
          de: '724.0 · 7-Gang-Nass-Doppelkupplung',
          ru: '724.0 · 7-ст. Мокрый робот'
        },
        specOverrides: { gearbox: '@dsg7Wet', clutchDmf: '@dualClutchWet' },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.7,
            badges: {
              en: ['Wet 7G-DCT · 100k Fluid', 'Check Cold Creep'],
              de: ['Nasses 7G-DCT · 100 Tkm Öl', 'Kaltes Kriechen prüfen'],
              ru: ['Мокрый 7G-DCT · Масло 100к', 'Проверить старт на холодную']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Mercedes 724.0 Wet Dual-Clutch (DCT)', de: 'Mercedes 724.0 Nass-Doppelkupplung (DCT)', ru: 'Mercedes 724.0 Мокрый робот (DCT)' } },
                { k: 'gearsStages', v: { en: '7 Forward + Reverse (Wet Multi-Plate)', de: '7 Vorwärts + Rückwärts (Nasskupplung)', ru: '7 вперёд + задняя (мокрые диски)' } },
                { k: 'fluidService', v: { en: 'DCTF Fluid & Dual Filters (~100,000 km / 5 yrs)', de: 'DCTF-Öl & Doppelfilter (~100.000 km / 5 J.)', ru: 'Масло DCTF и 2 фильтра (~100 тыс. км / 5 лет)' } }
              ],
              note: {
                en: 'Smooth, fast-shifting wet dual-clutch developed in-house by Mercedes; strictly keep fluid & both filters changed on time.',
                de: 'Schnelles, sanftes Nass-Doppelkupplungsgetriebe von Mercedes; Öl- und Doppelfilter-Wechsel unbedingt einhalten.',
                ru: 'Быстрый и плавный мокрый робот собственной разработки Mercedes; важно вовремя менять масло и оба фильтра.'
              }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Mercedes 7G-DCT Wet Dual-Clutch — Reliable When Serviced Every 100,000 km',
            strengths: [
              'Oil-bathed dual clutches tolerate European city traffic far better than dry-clutch rivals.',
              'Crisp steering-column selector and quick paddle shifts suit both daily cruising and brisk pace.'
            ],
            watchouts: [
              'Delayed Drive/Reverse engagement or light shudder at crawling speed often indicates overdue fluid or worn speed sensor.',
              'Replace both the internal and external transmission filters during every DCTF service.'
            ],
            beforeYouBuy: [
              'Test slow crawl up a slight incline without throttle to verify smooth clutch engagement.',
              'Verify invoices showing DCTF oil and both filter replacements around 100,000 km / 5 years.'
            ]
          },
          de: {
            headline: 'Mercedes 7G-DCT Nass-DKG — standfest mit Ölservice alle 100.000 km',
            strengths: [
              'Im Ölbad laufende Doppelkupplung verträgt Stadtverkehr deutlich besser als Trocken-DKG.',
              'Schnelle Gangwechsel und praktischer Direct-Select-Wählhebel am Lenkrad.'
            ],
            watchouts: [
              'Verzögertes Einlegen (D/R) oder leichtes Ruckeln beim Anrollen deutet auf altes Öl oder Drehzahlsensor hin.',
              'Beim Service müssen zwingend Öl und beide Getriebefilter erneuert werden.'
            ],
            beforeYouBuy: [
              'Kaltstart und langsames Anrollen am leichten Hang auf ruckfreies Einkuppeln testen.',
              'Nachweise über DCTF-Ölwechsel inklusive beider Filter prüfen.'
            ]
          },
          ru: {
            headline: 'Мокрый робот Mercedes 7G-DCT — ресурс зависит от замены масла',
            strengths: [
              'Мокрые пакеты сцеплений переносят пробки заметно лучше сухих роботов.',
              'Быстрые переключения и удобный селектор на рулевой колонке.'
            ],
            watchouts: [
              'Задержки включения D/R и лёгкая дрожь на малой скорости говорят о старом масле или датчике скорости.',
              'При обслуживании обязательно меняются оба фильтра вместе с жидкостью DCTF.'
            ],
            beforeYouBuy: [
              'Проверьте плавность трогания в лёгкую горку без газа.',
              'Убедитесь в наличии счетов на замену масла DCTF и двух фильтров.'
            ]
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '100,000 km / 5 yrs', de: '100.000 km / 5 Jahre', ru: '100 000 км / 5 лет' },
              action: { en: '7G-DCT fluid & dual-filter service', de: '7G-DCT Getriebeöl- & Doppelfilter-Service', ru: 'Замена масла и двух фильтров 7G-DCT' },
              cost: '€420–€580'
            }
          ],
          critical: []
        }
      }
    },
    engines: [
      {
        id: 'a160-1.6-m270',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7g-dct',
            estUsedPrice: '€12,700',
            specOverrides: { sprint0100: '10.4 s', topSpeed: '190 km/h', realWorldFuel: '6.2–7.0 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.0, badges: { en: ['10.4s 0–100 km/h'], de: ['10,4s 0–100 km/h'], ru: ['10,4с до 100 км/ч'] } },
              efficiencyFuel: { score: 7.0, badges: { en: ['6.2–7.0 L/100km'], de: ['6,2–7,0 L/100km'], ru: ['6,2–7,0 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'm270-petrol',
        dossierGroup: 'w176-chassis',
        fuelType: 'petrol',
        hp: 102,
        drivetrain: 'FWD',
        engineBadge: 'A 160 • 102 HP',
        engineSubLabel: {
          en: '1.6L Turbo M270 (09/2015–05/2018) • 6-MT / 7G-DCT • 180 Nm',
          de: '1.6L Turbo M270 (09/2015–05/2018) • 6-Gang / 7G-DCT • 180 Nm',
          ru: '1.6L Турбо M270 (09/2015–05/2018) • 6-МКПП / 7G-DCT • 180 Н·м'
        },
        originalMsrp: { en: '€24,500 New', de: '24.500 € Neu', ru: '€24 500 новый' },
        estUsedPrice: '€11,800',
        perkLabel: { en: 'Lowest Entry Price • Facelift Only', de: 'Günstigster Einstieg • Nur Facelift', ru: 'Самый доступный • Только рестайлинг' },
        remarkablePositives: {
          en: [
            'Reliable detuned 1.6L M270 turbo with low thermal stress',
            'Smooth 180 Nm torque from just 1,200 rpm for city driving',
            'Planted W176 chassis and facelift LED lighting appeal',
            'Low annual tax, insurance, and Euro 6 city compliance',
            'Strong used demand holds A 160 resale steady'
          ],
          de: [
            'Entspannter, thermisch geschonter 1.6L-M270-Turbo',
            'Geschmeidige 180 Nm schon ab 1.200/min im Stadtverkehr',
            'Sattes W176-Fahrwerk und modernes Facelift-Design',
            'Günstige Steuer & Versicherung sowie Euro-6-Freiheit',
            'Hohe Marktnachfrage stützt den Restwert stabil'
          ],
          ru: [
            'Дефорсированный 1.6L M270 работает с большим запасом',
            'Ровные 180 Н·м уже с 1 200 об/мин удобны в городе',
            'Собранное шасси W176 и свежий дизайн рестайлинга',
            'Низкие налоги, страховка и допуск Euro 6',
            'Стабильный спрос удерживает цену на вторичке'
          ]
        },
        notableNegatives: {
          en: [
            'Modest 102 HP requires planning for Autobahn overtakes',
            'Thermostat and crankcase vent valve age on older cars',
            'Tight 341 L boot and sloped rear roofline',
            'Firm suspension over broken city tarmac',
            'Only slight fuel savings compared to stronger A 180'
          ],
          de: [
            'Knappe 102 PS erfordern Weitsicht beim Überholen',
            'Thermostat und Kurbelgehäuseentlüftung altern gelegentlich',
            'Knapper 341-L-Kofferraum und flaches Dach hinten',
            'Straffes Fahrwerk über schlechte Stadtstraßen',
            'Kaum sparsamer als der spürbar stärkere A 180'
          ],
          ru: [
            'Скромные 102 л.с. требуют запаса при обгонах на трассе',
            'Термостат и вентиляция картера требуют внимания с возрастом',
            'Небольшой багажник 341 л и низкий потолок сзади',
            'Жёсткая подвеска на разбитом городском асфальте',
            'Расход почти как у заметно более бодрого A 180'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L I4 Turbo Petrol (M270)', de: '1.6L Reihenvierzylinder Turbo (M270)', ru: '1.6L R4 Турбо бензин (M270)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,200 kg',
          sprint0100: '10.6 s',
          topSpeed: '190 km/h',
          peakTorque: '180 Nm @ 1,200 rpm',
          passingPunch: { en: 'Calm City Pull · Modest Above 110', de: 'Ruhiger Stadt-Durchzug · Gemütlich über 110', ru: 'Спокойная тяга в городе · Скромно выше 110' },
          realWorldFuel: '6.0–6.8 L/100km',
          tankRange: '50 L (~780 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.9,
            badges: { en: ['Detuned M270 Core', 'Watch Thermostat'], de: ['Schonender M270', 'Thermostat prüfen'], ru: ['Ресурсный M270', 'Термостат'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M270 DE16 AL red. · 1,595 cc' },
                  { k: 'output', v: { en: '75 kW (102 HP)', de: '75 kW (102 PS)', ru: '75 кВт (102 л.с.)' } }
                ],
                note: {
                  en: 'Facelift entry engine sharing the same 1.6L M270 hardware as A 180 and A 200 with conservative boost.',
                  de: 'Facelift-Einstiegsmotor auf Basis des bewährten 1.6L-M270 mit besonders sanftem Ladedruck.',
                  ru: 'Базовый мотор рестайлинга на основе 1.6L M270 с щадящим наддувом.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Gentle 102 HP M270 Turbo — Long-Lived Hardware with Minor Thermostat Quirks',
                strengths: [
                  'Low boost output keeps pistons, turbocharger, and clutch well inside their mechanical margins.',
                  'Timing chain is far more durable than older M271 units when serviced with clean annual oil.'
                ],
                watchouts: [
                  'Thermostat housing can stick open (slow warm-up and higher fuel use) around 80,000–130,000 km.',
                  'Crankcase breather valve and coolant water pump seals occasionally weep on older examples.'
                ],
                beforeYouBuy: [
                  'Check engine reaches 90°C coolant temperature smoothly within 10 minutes of city driving.',
                  'Start dead cold and listen briefly for unusual timing chain rattle.',
                  'Inspect oil filler cap and coolant reservoir for clean fluids.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change & cabin/air filter', cost: '€240–€340', ifIgnored: 'Early oil sludge', damageCost: '€700+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs & brake fluid flush', cost: '€260–€380', ifIgnored: 'Misfires & coil strain', damageCost: '€650–€950' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Thermostat housing & coolant refresh', cost: '€380–€580', ifIgnored: 'Overheating or cold-running wear', damageCost: '€1,200+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Water pump & crankcase breather valve', cost: '€480–€740', ifIgnored: 'Coolant loss or oil leaks', damageCost: '€1,400–€2,200' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Front wishbone bushes, springs & clutch check', cost: '€680–€1,100', ifIgnored: 'Uneven tyre wear & MOT failure', damageCost: '€1,300+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain & cam-adjuster inspection', cost: '€1,200–€1,900', ifIgnored: 'Chain stretch / valve contact', damageCost: '€3,500–€5,500' }
                ]
              },
              de: {
                headline: 'Schonender 102-PS-M270-Turbo — langlebig mit kleiner Thermostat-Schwäche',
                strengths: [
                  'Geringer Ladedruck schont Kolben, Turbolader und Kupplung dauerhaft.',
                  'Steuerkette arbeitet bei jährlichem Ölwechsel deutlich unauffälliger als beim alten M271.'
                ],
                watchouts: [
                  'Thermostatgehäuse hängt teils offen (langsames Aufwärmen) ab ca. 80.000–130.000 km.',
                  'Kurbelgehäuseentlüftung und Wasserpumpe können im Alter leicht schwitzen.'
                ],
                beforeYouBuy: [
                  'Prüfen, ob die Kühlmitteltemperatur im Alltag zügig und stabil 90 °C erreicht.',
                  'Beim Kaltstart kurz auf ungewöhnliches Kettenrasseln achten.',
                  'Öldeckel und Ausgleichsbehälter auf saubere Flüssigkeiten kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & Filter-Service', cost: '240–340 €', ifIgnored: 'Ölalterung & Ablagerungen', damageCost: '700 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '260–380 €', ifIgnored: 'Aussetzer & Zündspulen-Verschleiß', damageCost: '650–950 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Thermostatgehäuse & Kühlmittel wechseln', cost: '380–580 €', ifIgnored: 'Dauer-Kaltlauf oder Überhitzung', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Wasserpumpe & Kurbelgehäuseentlüftung', cost: '480–740 €', ifIgnored: 'Kühlmittelverlust oder Ölnebel', damageCost: '1.400–2.200 €' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Querlenker, Federn & Kupplungs-Check', cost: '680–1.100 €', ifIgnored: 'Reifenverschleiß & HU-Mangel', damageCost: '1.300 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkette & Nockenwellenversteller prüfen', cost: '1.200–1.900 €', ifIgnored: 'Kettenlängung / Motorschaden', damageCost: '3.500–5.500 €' }
                ]
              },
              ru: {
                headline: 'Спокойный турбомотор M270 (102 л.с.) — высокий ресурс при слежении за термостатом',
                strengths: [
                  'Низкое давление наддува бережёт поршневую, турбину и сцепление.',
                  'Цепь ГРМ служит долго при ежегодной замене масла.'
                ],
                watchouts: [
                  'Термостат иногда заклинивает открытым (долгий прогрев) на 80–130 тыс. км.',
                  'Вентиляция картера и помпа со временем могут подтекать.'
                ],
                beforeYouBuy: [
                  'Убедитесь, что мотор уверенно выходит на 90 °C за 10 минут езды.',
                  'При холодном пуске прислушайтесь к звуку цепи ГРМ.',
                  'Проверьте чистоту масла и антифриза в бачке.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла и фильтров', cost: '€240–340', ifIgnored: 'Отложения в моторе', damageCost: '€700+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи и тормозная жидкость', cost: '€260–380', ifIgnored: 'Пропуски зажигания', damageCost: '€650–950' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Корпус термостата и антифриз', cost: '€380–580', ifIgnored: 'Недогрев или перегрев', damageCost: '€1 200+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Помпа и вентиляция картера', cost: '€480–740', ifIgnored: 'Утечка антифриза или масла', damageCost: '€1 400–2 200' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Рычаги, пружины и проверка сцепления', cost: '€680–1 100', ifIgnored: 'Износ шин и провал ТО', damageCost: '€1 300+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Ревизия цепи ГРМ и фазорегуляторов', cost: '€1 200–1 900', ifIgnored: 'Растяжение цепи', damageCost: '€3 500–5 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.9, badges: { en: ['Robust 6-MT'], de: ['Robuste 6-Gang'], ru: ['Надёжная 6-МКПП'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized MFA'], de: ['Verzinkter Aufbau'], ru: ['Оцинкованный кузов'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MFA Bus'], de: ['Reifes Bordnetz'], ru: ['Зрелая электрика'] } },
          rideNoiseComfort: { score: 6.9, badges: { en: ['Firm Compact Ride'], de: ['Straffes Fahrwerk'], ru: ['Плотное шасси'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Turbine Vents'], de: ['Turbinendüsen'], ru: ['Дефлекторы-турбины'] } },
          visibilityManeuverability: { score: 6.5, badges: { en: ['Thick C-Pillars'], de: ['Breite C-Säulen'], ru: ['Широкие стойки'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 6.3, badges: { en: ['Cozy Rear Headroom'], de: ['Knappe Kopffreiheit'], ru: ['Тесно над головой'] } },
          interiorBootSpace: { score: 6.0, badges: { en: ['341L Boot'], de: ['341L Kofferraum'], ru: ['Багажник 341 л'] } },
          payloadTowing: { score: 7.1, badges: { en: ['1,200 kg Braked'], de: ['1.200 kg Zuglast'], ru: ['Прицеп 1 200 кг'] } },
          accelerationOvertaking: { score: 5.6, badges: { en: ['10.6s 0–100 km/h'], de: ['10,6s 0–100 km/h'], ru: ['10,6с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 5.6, badges: { en: ['180 Nm @ 1,200'], de: ['180 Nm ab 1.200'], ru: ['180 Н·м с 1 200'] } },
          handlingAgility: { score: 7.4, badges: { en: ['Planted Balance'], de: ['Sattes Fahrverhalten'], ru: ['Уверенное шасси'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.8m'], de: ['4× Scheiben · ~35,8m'], ru: ['4× диски · ~35,8м'] } },
          efficiencyFuel: { score: 7.2, badges: { en: ['6.0–6.8 L/100km'], de: ['6,0–6,8 L/100km'], ru: ['6,0–6,8 л/100 км'] } },
          taxInsuranceNorm: { score: 7.4, badges: { en: ['Euro 6 · Low Tax'], de: ['Euro 6 · Niedrige Steuer'], ru: ['Euro 6 · Низкий налог'] } },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: { en: ['Mercedes Labor Rates'], de: ['Mercedes-Tarif'], ru: ['Тарифы Mercedes'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Spark plugs & coolant circuit inspection', de: 'Zündkerzen & Kühlsystem-Check', ru: 'Свечи зажигания и осмотр системы охлаждения' },
                  cost: '€240–€360'
                },
                {
                  when: { en: '90,000 km / 5 yrs', de: '90.000 km / 5 Jahre', ru: '90 000 км / 5 лет' },
                  action: { en: 'Accessory serpentine belt & tensioner', de: 'Keilrippenriemen & Spannrolle', ru: 'Приводной ремень и натяжитель' },
                  cost: '€260–€390'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' },
                  action: { en: 'Thermostat housing replacement', de: 'Thermostatgehäuse erneuern', ru: 'Замена корпуса термостата' },
                  cost: '€380–€580',
                  risk: { en: 'Overheating or slow warm-up fuel spike', de: 'Überhitzung oder Mehrverbrauch im Kaltlauf', ru: 'Перегрев или повышенный расход' },
                  damage: '€1,200–€2,000'
                },
                {
                  when: { en: '120,000–175,000 km', de: '120.000–175.000 km', ru: '120–175 тыс. км' },
                  action: { en: 'Crankcase breather valve & water pump', de: 'Kurbelgehäuseentlüftung & Wasserpumpe', ru: 'Вентиляция картера и водяная помпа' },
                  cost: '€480–€740',
                  risk: { en: 'Coolant seepage or rough idle', de: 'Kühlmittelverlust oder unruhiger Leerlauf', ru: 'Утечка антифриза или неровный холостой ход' },
                  damage: '€1,400+'
                }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: { en: ['Strong Star Resale'], de: ['Starker Restwert'], ru: ['Высокая ликвидность'] } }
        }
      },
      {
        id: 'a180-1.6-m270',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7g-dct',
            estUsedPrice: '€13,900',
            specOverrides: { sprint0100: '8.6 s', topSpeed: '202 km/h', realWorldFuel: '6.3–7.1 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.0, badges: { en: ['8.6s 0–100 km/h'], de: ['8,6s 0–100 km/h'], ru: ['8,6с до 100 км/ч'] } },
              efficiencyFuel: { score: 6.9, badges: { en: ['6.3–7.1 L/100km'], de: ['6,3–7,1 L/100km'], ru: ['6,3–7,1 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'm270-petrol',
        dossierGroup: 'w176-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 122,
        drivetrain: 'FWD',
        engineBadge: 'A 180 • 122 HP',
        engineSubLabel: {
          en: '1.6L Turbo M270 (09/2012–05/2018) • 6-MT / 7G-DCT • 200 Nm',
          de: '1.6L Turbo M270 (09/2012–05/2018) • 6-Gang / 7G-DCT • 200 Nm',
          ru: '1.6L Турбо M270 (09/2012–05/2018) • 6-МКПП / 7G-DCT • 200 Н·м'
        },
        originalMsrp: { en: '€25,900 New', de: '25.900 € Neu', ru: '€25 900 новый' },
        estUsedPrice: '€12,900',
        perkLabel: { en: 'Lineup Sweet Spot • Broadest Supply', de: 'Preis-Leistungs-Tipp • Größtes Angebot', ru: 'Оптимум линейки • Широкий выбор' },
        remarkablePositives: {
          en: [
            'Ideal sweet-spot balance of 122 HP punch and efficiency',
            'Smooth 200 Nm torque from just 1,250 rpm',
            'Widest European selection of clean Urban & AMG Line cars',
            'Planted Autobahn chassis and crisp facelift LED style',
            'Strong resale demand and predictable Euro 6 taxes'
          ],
          de: [
            'Ideale Balance aus 122 PS Spritzigkeit und Verbrauch',
            'Souveräne 200 Nm schon ab 1.250/min',
            'Größte Auswahl gepflegter Urban- & AMG-Line-Modelle',
            'Sattes Autobahn-Fahrwerk und edle Facelift-LED-Optik',
            'Sehr hohe Nachfrage und günstige Euro-6-Steuer'
          ],
          ru: [
            'Идеальный баланс динамики 122 л.с. и расхода',
            'Уверенные 200 Н·м уже с 1 250 об/мин',
            'Самый широкий выбор ухоженных Urban и AMG Line',
            'Устойчивое шасси на трассе и стильные LED-фары',
            'Отличная ликвидность и умеренный налог Euro 6'
          ]
        },
        notableNegatives: {
          en: [
            'Thermostat housing can stick open past 90,000 km',
            'Smaller 341 L boot than Golf VII or Audi A3',
            'Firm suspension over rough patches, worse on run-flats',
            'Limited rear visibility without camera or sensors',
            'Higher Mercedes workshop rates than VW/Ford peers'
          ],
          de: [
            'Thermostatgehäuse hängt gelegentlich ab ca. 90 Tkm',
            'Kleinerer 341-L-Kofferraum als Golf VII oder Audi A3',
            'Straffes Fahrwerk auf Schlaglöchern (besonders Runflat)',
            'Eingeschränkte Sicht nach hinten ohne Kamera',
            'Höhere Mercedes-Werkstattkosten als VW/Ford'
          ],
          ru: [
            'Термостат может заклинить после 90 тыс. км',
            'Багажник 341 л меньше, чем у Golf VII и A3',
            'Жёсткая подвеска на стыках, особенно на run-flat',
            'Слабый обзор назад без камеры и парктроников',
            'Обслуживание Mercedes дороже массовых брендов'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L I4 Turbo Petrol (M270)', de: '1.6L Reihenvierzylinder Turbo (M270)', ru: '1.6L R4 Турбо бензин (M270)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,200 kg',
          sprint0100: '8.9 s',
          topSpeed: '202 km/h',
          peakTorque: '200 Nm @ 1,250 rpm',
          passingPunch: { en: 'Brisk Low-Rev Turbo · Effortless Daily', de: 'Spritziger Turbo · Mühelos im Alltag', ru: 'Живой турбо-подхват с низов' },
          realWorldFuel: '6.1–6.9 L/100km',
          tankRange: '50 L (~770 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.9,
            badges: { en: ['Proven M270 Core', 'Watch Thermostat'], de: ['Bewährter M270', 'Thermostat prüfen'], ru: ['Проверенный M270', 'Термостат'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M270 DE16 AL · 1,595 cc' },
                  { k: 'output', v: { en: '90 kW (122 HP)', de: '90 kW (122 PS)', ru: '90 кВт (122 л.с.)' } }
                ],
                note: {
                  en: 'Best-selling W176 petrol unit — smooth, chain-driven, and brisk enough for German Autobahn cruising.',
                  de: 'Meistverkaufter W176-Benziner — kultiviert, kettengetrieben und souverän auf der Autobahn.',
                  ru: 'Самый популярный бензиновый мотор W176 — плавный, цепной и достаточный для трассы.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'The W176 Sweet Spot — Smooth 1.6L Turbo Built for Balanced Everyday Use',
                strengths: [
                  'Wide 200 Nm plateau from 1,250 rpm makes the A 180 feel noticeably livelier than naturally aspirated rivals.',
                  'Mature direct-injection M270 core delivers low oil consumption when serviced annually.'
                ],
                watchouts: [
                  'Thermostat module and water pump are the most common 80,000–140,000 km repairs.',
                  'Crankcase ventilation valve can weep oil or trigger minor idle fluctuation on higher-mileage units.'
                ],
                beforeYouBuy: [
                  'Confirm coolant settles cleanly at 90°C during the test drive.',
                  'Listen for brief cold-start chain rattle and check annual oil invoices.',
                  'Check for smooth 2nd-gear engagement when cold on manual models.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change & filter service', cost: '€240–€340', ifIgnored: 'Early varnish buildup', damageCost: '€700+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs & brake fluid flush', cost: '€260–€380', ifIgnored: 'Misfires under boost', damageCost: '€650–€950' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Thermostat housing & coolant flush', cost: '€380–€580', ifIgnored: 'Cold-running wear or overheating', damageCost: '€1,200+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Water pump & crankcase breather valve', cost: '€480–€740', ifIgnored: 'Coolant leak or rough idle', damageCost: '€1,400–€2,200' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Clutch/DMF check & rear springs/bushes', cost: '€850–€1,400', ifIgnored: 'Driveline vibration & MOT fail', damageCost: '€1,700+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain & cam-adjuster check', cost: '€1,200–€1,900', ifIgnored: 'Timing jump', damageCost: '€3,500–€5,500' }
                ]
              },
              de: {
                headline: 'Der W176-Sweetspot — geschmeidiger 1.6L-Turbo für entspannten Alltag',
                strengths: [
                  'Breites 200-Nm-Plateau ab 1.250/min wirkt spürbar kräftiger als Saugmotor-Konkurrenten.',
                  'Ausgereifter M270-Motor zeigt bei jährlichem Ölwechsel kaum Ölverbrauch.'
                ],
                watchouts: [
                  'Thermostat und Wasserpumpe sind die häufigsten Reparaturen zwischen 80 und 140 Tkm.',
                  'Kurbelgehäuseentlüftung kann bei hohen Laufleistungen leicht schwitzen.'
                ],
                beforeYouBuy: [
                  'Auf der Probefahrt prüfen, ob die Temperatur sauber bei 90 °C bleibt.',
                  'Kaltstart auf Kettenrasseln prüfen und jährliche Ölwechsel belegen lassen.',
                  'Bei Handschaltern das kalte Schalten in den 2. Gang testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Filterservice', cost: '240–340 €', ifIgnored: 'Ablagerungen im Motor', damageCost: '700 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '260–380 €', ifIgnored: 'Zündaussetzer unter Last', damageCost: '650–950 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Thermostatgehäuse & Kühlmittel', cost: '380–580 €', ifIgnored: 'Kaltlauf-Verschleiß oder Überhitzung', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Wasserpumpe & Kurbelgehäuseentlüftung', cost: '480–740 €', ifIgnored: 'Kühlmittelverlust oder Ruckeln', damageCost: '1.400–2.200 €' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Kupplung/ZMS & Hinterachsfedern', cost: '850–1.400 €', ifIgnored: 'Vibrationen & HU-Mangel', damageCost: '1.700 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkette & Versteller prüfen', cost: '1.200–1.900 €', ifIgnored: 'Steuerzeiten-Sprung', damageCost: '3.500–5.500 €' }
                ]
              },
              ru: {
                headline: 'Золотая середина W176 — бодрый и уравновешенный 1.6L турбо',
                strengths: [
                  'Полка 200 Н·м с 1 250 об/мин делает A 180 заметно живее атмосферных конкурентов.',
                  'Доработанный блок M270 почти не расходует масло при регулярном ТО.'
                ],
                watchouts: [
                  'Термостат и помпа — самые частые вложения на пробеге 80–140 тыс. км.',
                  'Клапан вентиляции картера может запотевать на больших пробегах.'
                ],
                beforeYouBuy: [
                  'Проконтролируйте стабильный выход температуры на 90 °C.',
                  'Послушайте цепь при холодном запуске и проверьте чеки на масло.',
                  'На МКПП оцените мягкость включения 2-й передачи на холодную.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО: масло и фильтры', cost: '€240–340', ifIgnored: 'Нагар и отложения', damageCost: '€700+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи и тормозная жидкость', cost: '€260–380', ifIgnored: 'Пропуски под наддувом', damageCost: '€650–950' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Термостат и антифриз', cost: '€380–580', ifIgnored: 'Недогрев или перегрев', damageCost: '€1 200+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Помпа и вентиляция картера', cost: '€480–740', ifIgnored: 'Течь ОЖ или неровный ход', damageCost: '€1 400–2 200' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Сцепление/ДММ и задние пружины', cost: '€850–1 400', ifIgnored: 'Вибрации и отказ ТО', damageCost: '€1 700+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Проверка цепи ГРМ и муфт', cost: '€1 200–1 900', ifIgnored: 'Перескок цепи', damageCost: '€3 500–5 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.9, badges: { en: ['Robust 6-MT'], de: ['Robuste 6-Gang'], ru: ['Надёжная 6-МКПП'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized MFA'], de: ['Verzinkter Aufbau'], ru: ['Оцинкованный кузов'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MFA Bus'], de: ['Reifes Bordnetz'], ru: ['Зрелая электрика'] } },
          rideNoiseComfort: { score: 6.9, badges: { en: ['Firm Compact Ride'], de: ['Straffes Fahrwerk'], ru: ['Плотное шасси'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Turbine Vents'], de: ['Turbinendüsen'], ru: ['Дефлекторы-турбины'] } },
          visibilityManeuverability: { score: 6.5, badges: { en: ['Thick C-Pillars'], de: ['Breite C-Säulen'], ru: ['Широкие стойки'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 6.3, badges: { en: ['Cozy Rear Headroom'], de: ['Knappe Kopffreiheit'], ru: ['Тесно над головой'] } },
          interiorBootSpace: { score: 6.0, badges: { en: ['341L Boot'], de: ['341L Kofferraum'], ru: ['Багажник 341 л'] } },
          payloadTowing: { score: 7.1, badges: { en: ['1,200 kg Braked'], de: ['1.200 kg Zuglast'], ru: ['Прицеп 1 200 кг'] } },
          accelerationOvertaking: { score: 6.9, badges: { en: ['8.9s 0–100 km/h'], de: ['8,9s 0–100 km/h'], ru: ['8,9с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 5.9, badges: { en: ['200 Nm @ 1,250'], de: ['200 Nm ab 1.250'], ru: ['200 Н·м с 1 250'] } },
          handlingAgility: { score: 7.5, badges: { en: ['Planted Balance'], de: ['Sattes Fahrverhalten'], ru: ['Уверенное шасси'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.8m'], de: ['4× Scheiben · ~35,8m'], ru: ['4× диски · ~35,8м'] } },
          efficiencyFuel: { score: 7.1, badges: { en: ['6.1–6.9 L/100km'], de: ['6,1–6,9 L/100km'], ru: ['6,1–6,9 л/100 км'] } },
          taxInsuranceNorm: { score: 7.3, badges: { en: ['Euro 6 · Moderate Class'], de: ['Euro 6 · Moderate Klasse'], ru: ['Euro 6 · Умеренный налог'] } },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: { en: ['Mercedes Labor Rates'], de: ['Mercedes-Tarif'], ru: ['Тарифы Mercedes'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Spark plugs & coolant circuit inspection', de: 'Zündkerzen & Kühlsystem-Check', ru: 'Свечи зажигания и осмотр системы охлаждения' },
                  cost: '€240–€360'
                },
                {
                  when: { en: '90,000 km / 5 yrs', de: '90.000 km / 5 Jahre', ru: '90 000 км / 5 лет' },
                  action: { en: 'Accessory serpentine belt & tensioner', de: 'Keilrippenriemen & Spannrolle', ru: 'Приводной ремень и натяжитель' },
                  cost: '€260–€390'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' },
                  action: { en: 'Thermostat housing replacement', de: 'Thermostatgehäuse erneuern', ru: 'Замена корпуса термостата' },
                  cost: '€380–€580',
                  risk: { en: 'Overheating or cold-running fuel spike', de: 'Überhitzung oder Mehrverbrauch', ru: 'Перегрев или лишний расход' },
                  damage: '€1,200–€2,000'
                },
                {
                  when: { en: '120,000–175,000 km', de: '120.000–175.000 km', ru: '120–175 тыс. км' },
                  action: { en: 'Crankcase breather valve & water pump', de: 'Kurbelgehäuseentlüftung & Wasserpumpe', ru: 'Вентиляция картера и водяная помпа' },
                  cost: '€480–€740',
                  risk: { en: 'Coolant seepage or rough idle', de: 'Kühlmittelverlust oder Ruckeln', ru: 'Утечка антифриза или неровный ход' },
                  damage: '€1,400+'
                }
              ]
            }
          },
          depreciationResale: { score: 8.9, badges: { en: ['Top W176 Demand'], de: ['Höchste Nachfrage'], ru: ['Макс. спрос W176'] } }
        }
      },
      {
        id: 'a200-1.6-m270',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7g-dct',
            estUsedPrice: '€15,400',
            specOverrides: { sprint0100: '7.8 s', topSpeed: '224 km/h', realWorldFuel: '6.5–7.3 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 7.4, badges: { en: ['7.8s 0–100 km/h'], de: ['7,8s 0–100 km/h'], ru: ['7,8с до 100 км/ч'] } },
              efficiencyFuel: { score: 6.7, badges: { en: ['6.5–7.3 L/100km'], de: ['6,5–7,3 L/100km'], ru: ['6,5–7,3 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'm270-petrol',
        dossierGroup: 'w176-chassis',
        fuelType: 'petrol',
        hp: 156,
        drivetrain: 'FWD',
        engineBadge: 'A 200 • 156 HP',
        engineSubLabel: {
          en: '1.6L Turbo M270 (09/2012–05/2018) • 6-MT / 7G-DCT • 250 Nm',
          de: '1.6L Turbo M270 (09/2012–05/2018) • 6-Gang / 7G-DCT • 250 Nm',
          ru: '1.6L Турбо M270 (09/2012–05/2018) • 6-МКПП / 7G-DCT • 250 Н·м'
        },
        originalMsrp: { en: '€28,600 New', de: '28.600 € Neu', ru: '€28 600 новый' },
        estUsedPrice: '€14,400',
        perkLabel: { en: 'Punchy 156 HP • Still Light & Frugal', de: 'Spritzige 156 PS • Leicht & sparsam', ru: 'Бодрые 156 л.с. • Лёгкий и экономный' },
        remarkablePositives: {
          en: [
            'Lively 156 HP & 250 Nm deliver effortless Autobahn pace',
            'Near-identical fuel economy to the weaker A 180',
            'Sharp turn-in and strong high-speed composure',
            'Clean Euro 6 compliance with low 1.6L displacement tax',
            'Strong resale value in Urban and AMG Line trims'
          ],
          de: [
            'Lebhafte 156 PS & 250 Nm sorgen für müheloses Tempo',
            'Fast gleicher Verbrauch wie der schwächere A 180',
            'Präzises Einlenken und hohe Autobahnruhe',
            'Euro 6 mit niedriger 1,6-Liter-Hubraumsteuer',
            'Starker Restwert als Urban oder AMG Line'
          ],
          ru: [
            'Бодрые 156 л.с. и 250 Н·м обеспечивают лёгкие обгоны',
            'Расход почти не отличается от A 180',
            'Острый руль и уверенное поведение на трассе',
            'Низкий налог за объём 1.6 л и стандарт Euro 6',
            'Высокая ликвидность в комплектациях Urban и AMG Line'
          ]
        },
        notableNegatives: {
          en: [
            'Higher boost puts extra wear on thermostat & ignition coils',
            'Tight 341 L boot and limited rear headroom',
            'Firm suspension over rough patches, worse on run-flats',
            'Narrow rear visibility requires parking sensors/camera',
            'Higher purchase & insurance cost than A 180'
          ],
          de: [
            'Höherer Ladedruck belastet Thermostat & Zündspulen mehr',
            'Kleiner 341-L-Kofferraum und knappe Kopffreiheit',
            'Straffes Fahrwerk auf Schlaglöchern (besonders Runflat)',
            'Eingeschränkte Sicht hinten ohne Kamera/Sensoren',
            'Höherer Kaufpreis & Versicherung als A 180'
          ],
          ru: [
            'Выше наддув — быстрее стареют термостат и катушки',
            'Небольшой багажник 341 л и низкий потолок сзади',
            'Жёсткая подвеска на плохих дорогах и run-flat',
            'Слабый обзор назад без камеры и парктроников',
            'Дороже A 180 при покупке и в страховке'
          ]
        },
        specOverrides: {
          engineName: { en: '1.6L I4 Turbo Petrol (M270)', de: '1.6L Reihenvierzylinder Turbo (M270)', ru: '1.6L R4 Турбо бензин (M270)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,400 kg',
          sprint0100: '8.1 s',
          topSpeed: '224 km/h',
          peakTorque: '250 Nm @ 1,250 rpm',
          passingPunch: { en: 'Punchy 250 Nm Mid-Range', de: 'Kräftige 250 Nm Durchzug', ru: 'Уверенные 250 Н·м' },
          realWorldFuel: '6.3–7.1 L/100km',
          tankRange: '50 L (~745 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['Strong M270 Tune', 'Watch Coils/Thermo'], de: ['Starker M270', 'Spulen/Thermostat'], ru: ['Бодрый M270', 'Катушки/термостат'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M270 DE16 AL · 1,595 cc' },
                  { k: 'output', v: { en: '115 kW (156 HP)', de: '115 kW (156 PS)', ru: '115 кВт (156 л.с.)' } }
                ],
                note: {
                  en: 'High-output 1.6L M270 with 250 Nm — brisk performer while keeping compact fuel bills and tax class.',
                  de: 'Starker 1.6L-M270 mit 250 Nm — spürbar souveräner bei weiterhin kleinem Hubraum.',
                  ru: 'Форсированный 1.6L M270 на 250 Н·м — отличная динамика при малом объёме.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Punchy 156 HP M270 — Quick Everyday Hatch with Manageable Quirks',
                strengths: [
                  'Effortless 250 Nm makes highway merging far more relaxed than A 160 / A 180.',
                  'Same low displacement tax with nearly identical mixed consumption.'
                ],
                watchouts: [
                  'Ignition coils and thermostat housing are common wear items past 90,000 km.',
                  'Use quality 95/98 RON fuel and 10,000–12,000 km oil changes to keep the turbo clean.'
                ],
                beforeYouBuy: [
                  'Pull cleanly from 2,000 rpm in 3rd gear to check for misfires or boost hesitation.',
                  'Verify coolant reaches 90°C steadily without wandering down on highway descents.',
                  'Check invoices for spark plugs and thermostat replacement.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change & filter service', cost: '€240–€350', ifIgnored: 'Carbon varnish', damageCost: '€750+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs & brake fluid flush', cost: '€270–€390', ifIgnored: 'Coil failures under boost', damageCost: '€700–€1,100' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Thermostat housing & ignition coils', cost: '€480–€740', ifIgnored: 'Overheating or misfire damage', damageCost: '€1,500+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Water pump & crankcase breather valve', cost: '€480–€760', ifIgnored: 'Coolant leak or oil mist', damageCost: '€1,500–€2,300' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Clutch/DMF & rear springs/bushes', cost: '€900–€1,450', ifIgnored: 'Vibration & MOT fail', damageCost: '€1,800+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain & turbo bearing inspection', cost: '€1,300–€2,100', ifIgnored: 'Chain jump or turbo failure', damageCost: '€3,500–€5,800' }
                ]
              },
              de: {
                headline: 'Spritziger 156-PS-M270 — schneller Alltags-Kompakter mit typischen Verschleißpunkten',
                strengths: [
                  'Mühelose 250 Nm machen Überholen spürbar souveräner als im A 160 / A 180.',
                  'Kleine Hubraumsteuer und kaum höherer Praxisverbrauch.'
                ],
                watchouts: [
                  'Zündspulen und Thermostatgehäuse zählen ab ca. 90.000 km zu den typischen Punkten.',
                  'Guter Kraftstoff und Ölwechsel alle 10–12 Tkm schützen Lader und Steuerkette.'
                ],
                beforeYouBuy: [
                  'Im 3. Gang ab 2.000/min voll beschleunigen, um Ruckeln oder Aussetzer auszuschließen.',
                  'Prüfen, ob die Kühlmitteltemperatur bergab stabil bei 90 °C bleibt.',
                  'Nachweise für Zündkerzen und Thermostat kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Filterservice', cost: '240–350 €', ifIgnored: 'Ablagerungen im Motor', damageCost: '750 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '270–390 €', ifIgnored: 'Spulen-Defekt unter Ladedruck', damageCost: '700–1.100 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Thermostatgehäuse & Zündspulen', cost: '480–740 €', ifIgnored: 'Überhitzung oder Katalysator-Schaden', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Wasserpumpe & Kurbelgehäuseentlüftung', cost: '480–760 €', ifIgnored: 'Kühlmittelverlust oder Ölnebel', damageCost: '1.500–2.300 €' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Kupplung/ZMS & Hinterachsfedern', cost: '900–1.450 €', ifIgnored: 'Vibrationen & HU-Mangel', damageCost: '1.800 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkette & Turbolader prüfen', cost: '1.300–2.100 €', ifIgnored: 'Ketten- oder Laderschaden', damageCost: '3.500–5.800 €' }
                ]
              },
              ru: {
                headline: 'Бодрый 156-сильный M270 — динамичный хэтчбек с понятными болячками',
                strengths: [
                  'Тяга 250 Н·м заметно увереннее на обгонах, чем у A 160 / A 180.',
                  'Малый налог и почти такой же расход топлива.'
                ],
                watchouts: [
                  'Катушки зажигания и термостат часто требуют замены после 90 тыс. км.',
                  'Качественный бензин и масло раз в 10–12 тыс. км берегут турбину.'
                ],
                beforeYouBuy: [
                  'Разгонитесь в пол на 3-й передаче с 2 000 об/мин — не должно быть рывков.',
                  'Убедитесь, что температура ОЖ не падает ниже 90 °C на спуске.',
                  'Проверьте историю замены свечей и термостата.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО: масло и фильтры', cost: '€240–350', ifIgnored: 'Отложения', damageCost: '€750+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи и тормозная жидкость', cost: '€270–390', ifIgnored: 'Пробой катушек', damageCost: '€700–1 100' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Термостат и катушки зажигания', cost: '€480–740', ifIgnored: 'Перегрев или вред катализатору', damageCost: '€1 500+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Помпа и вентиляция картера', cost: '€480–760', ifIgnored: 'Течь ОЖ или запотевания', damageCost: '€1 500–2 300' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Сцепление/ДММ и задние пружины', cost: '€900–1 450', ifIgnored: 'Вибрации и отказ ТО', damageCost: '€1 800+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Ревизия цепи ГРМ и турбины', cost: '€1 300–2 100', ifIgnored: 'Перескок цепи или поломка турбины', damageCost: '€3 500–5 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.9, badges: { en: ['Robust 6-MT'], de: ['Robuste 6-Gang'], ru: ['Надёжная 6-МКПП'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized MFA'], de: ['Verzinkter Aufbau'], ru: ['Оцинкованный кузов'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MFA Bus'], de: ['Reifes Bordnetz'], ru: ['Зрелая электрика'] } },
          rideNoiseComfort: { score: 6.9, badges: { en: ['Firm Compact Ride'], de: ['Straffes Fahrwerk'], ru: ['Плотное шасси'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Turbine Vents'], de: ['Turbinendüsen'], ru: ['Дефлекторы-турбины'] } },
          visibilityManeuverability: { score: 6.5, badges: { en: ['Thick C-Pillars'], de: ['Breite C-Säulen'], ru: ['Широкие стойки'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 6.3, badges: { en: ['Cozy Rear Headroom'], de: ['Knappe Kopffreiheit'], ru: ['Тесно над головой'] } },
          interiorBootSpace: { score: 6.0, badges: { en: ['341L Boot'], de: ['341L Kofferraum'], ru: ['Багажник 341 л'] } },
          payloadTowing: { score: 7.5, badges: { en: ['1,400 kg Braked'], de: ['1.400 kg Zuglast'], ru: ['Прицеп 1 400 кг'] } },
          accelerationOvertaking: { score: 7.6, badges: { en: ['8.1s 0–100 km/h'], de: ['8,1s 0–100 km/h'], ru: ['8,1с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 6.7, badges: { en: ['250 Nm @ 1,250'], de: ['250 Nm ab 1.250'], ru: ['250 Н·м с 1 250'] } },
          handlingAgility: { score: 7.6, badges: { en: ['Crisp Turn-In'], de: ['Präzises Einlenken'], ru: ['Острый вход'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.5m'], de: ['4× Scheiben · ~35,5m'], ru: ['4× диски · ~35,5м'] } },
          efficiencyFuel: { score: 6.9, badges: { en: ['6.3–7.1 L/100km'], de: ['6,3–7,1 L/100km'], ru: ['6,3–7,1 л/100 км'] } },
          taxInsuranceNorm: { score: 7.0, badges: { en: ['Euro 6 · Mid Class'], de: ['Euro 6 · Mittlere Klasse'], ru: ['Euro 6 · Средний налог'] } },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: { en: ['Mercedes Labor Rates'], de: ['Mercedes-Tarif'], ru: ['Тарифы Mercedes'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Spark plugs & coolant circuit inspection', de: 'Zündkerzen & Kühlsystem-Check', ru: 'Свечи зажигания и осмотр системы охлаждения' },
                  cost: '€250–€380'
                },
                {
                  when: { en: '90,000 km / 5 yrs', de: '90.000 km / 5 Jahre', ru: '90 000 км / 5 лет' },
                  action: { en: 'Accessory serpentine belt & tensioner', de: 'Keilrippenriemen & Spannrolle', ru: 'Приводной ремень и натяжитель' },
                  cost: '€260–€390'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' },
                  action: { en: 'Thermostat housing & ignition coils', de: 'Thermostatgehäuse & Zündspulen', ru: 'Термостат и катушки зажигания' },
                  cost: '€480–€740',
                  risk: { en: 'Overheating or misfire catalyst damage', de: 'Überhitzung oder Katalysator-Schaden', ru: 'Перегрев или выход катализатора из строя' },
                  damage: '€1,500–€2,200'
                },
                {
                  when: { en: '120,000–175,000 km', de: '120.000–175.000 km', ru: '120–175 тыс. км' },
                  action: { en: 'Crankcase breather valve & water pump', de: 'Kurbelgehäuseentlüftung & Wasserpumpe', ru: 'Вентиляция картера и водяная помпа' },
                  cost: '€480–€760',
                  risk: { en: 'Coolant seepage or rough idle', de: 'Kühlmittelverlust oder Ruckeln', ru: 'Утечка антифриза или неровный ход' },
                  damage: '€1,500+'
                }
              ]
            }
          },
          depreciationResale: { score: 8.9, badges: { en: ['Strong Resale'], de: ['Starker Restwert'], ru: ['Высокая ликвидность'] } }
        }
      },
      {
        id: 'a220-2.0-m270-4matic',
        defaultGearboxId: '7g-dct',
        gearboxes: [
          { id: '7g-dct', isDefault: true }
        ],
        buyerFitGroup: 'm270-perf',
        dossierGroup: 'w176-chassis',
        fuelType: 'petrol',
        hp: 184,
        drivetrain: 'AWD',
        engineBadge: 'A 220 4MATIC • 184 HP',
        engineSubLabel: {
          en: '2.0L Turbo M270 (05/2014–05/2018) • 7G-DCT • 300 Nm',
          de: '2.0L Turbo M270 (05/2014–05/2018) • 7G-DCT • 300 Nm',
          ru: '2.0L Турбо M270 (05/2014–05/2018) • 7G-DCT • 300 Н·м'
        },
        originalMsrp: { en: '€34,900 New', de: '34.900 € Neu', ru: '€34 900 новый' },
        estUsedPrice: '€17,200',
        perkLabel: { en: 'Standard 4MATIC • Smooth 2.0T', de: 'Serien-4MATIC • Kräftiger 2.0T', ru: '4MATIC в базе • Плавный 2.0T' },
        remarkablePositives: {
          en: [
            'Standard 4MATIC all-wheel drive ensures confident winter grip',
            'Understressed 2.0L M270 delivers smooth 300 Nm punch',
            'Fast-shifting 7G-DCT wet dual-clutch fitted as standard',
            'Effortless Autobahn cruising up to 228 km/h',
            'Lower insurance and milder stance than A 250 / A 45'
          ],
          de: [
            'Serienmäßiger 4MATIC-Allrad sorgt für top Wintertraktion',
            'Entspannter 2.0L-M270 liefert souveräne 300 Nm Durchzug',
            'Schnelles 7G-DCT Nass-Doppelkupplungsgetriebe serienmäßig',
            'Souveränes Autobahn-Tempo bis 228 km/h',
            'Günstigere Versicherung und dezenter als A 250 / A 45'
          ],
          ru: [
            'Полный привод 4MATIC в базе даёт уверенность зимой',
            'Спокойный 2.0L M270 с ровной тягой 300 Н·м',
            'Мокрый робот 7G-DCT уже в стандартном оснащении',
            'Лёгкий разгон и крейсерская скорость до 228 км/ч',
            'Дешевле в страховке и мягче, чем A 250 / A 45'
          ]
        },
        notableNegatives: {
          en: [
            'AWD weight raises fuel use to 7.2–8.2 L/100km',
            'Extra 4MATIC and 7G-DCT fluid services add upkeep cost',
            'Compact 341 L boot and limited rear headroom remain',
            'Firm suspension over rough city surfaces',
            'Thermostat and breather valve still age on M270 blocks'
          ],
          de: [
            'Allrad-Mehrgewicht hebt Verbrauch auf 7,2–8,2 L/100km',
            'Zusätzliche Ölservices für 4MATIC & 7G-DCT nötig',
            'Knapper 341-L-Kofferraum und flaches Dach bleiben',
            'Straffes Fahrwerk über schlechte Stadtstraßen',
            'Thermostat & Entlüftung altern auch am 2.0L-M270'
          ],
          ru: [
            'Масса полного привода поднимает расход до 7,2–8,2 л',
            'Нужны доп. замены масла в 4MATIC и 7G-DCT',
            'Тесный багажник 341 л и низкий потолок сзади',
            'Плотная подвеска на разбитых городских дорогах',
            'Термостат и вентиляция картера также стареют'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo 4MATIC (M270)', de: '2.0L Reihenvierzylinder Turbo 4MATIC (M270)', ru: '2.0L R4 Турбо 4MATIC (M270)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          driveline: 'AWD (4MATIC)',
          tractionDiff: { en: 'AWD · Variable 4MATIC Coupling', de: 'AWD · Variabler 4MATIC-Allrad', ru: 'AWD · Подключаемый 4MATIC' },
          towingBraked: '1,500 kg',
          sprint0100: '6.9 s',
          topSpeed: '228 km/h',
          peakTorque: '300 Nm @ 1,200 rpm',
          passingPunch: { en: 'Effortless 300 Nm + AWD Grip', de: 'Souveräne 300 Nm + Allrad-Traktion', ru: 'Уверенные 300 Н·м + полный привод' },
          realWorldFuel: '7.2–8.2 L/100km',
          tankRange: '56 L (~725 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.7,
            badges: { en: ['Detuned 2.0T M270', 'Watch Thermo/4MATIC'], de: ['Schonender 2.0T', 'Thermostat/4MATIC'], ru: ['Спокойный 2.0T', 'Термостат/4MATIC'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M270 DE20 AL · 1,991 cc' },
                  { k: 'output', v: { en: '135 kW (184 HP)', de: '135 kW (184 PS)', ru: '135 кВт (184 л.с.)' } }
                ],
                note: {
                  en: 'Larger 2.0L M270 block paired exclusively with 7G-DCT and variable 4MATIC — strong torque reserve with mild tuning.',
                  de: 'Größerer 2.0L-M270 ausschließlich mit 7G-DCT und variablem 4MATIC — souveräne Reserve bei entspannter Auslegung.',
                  ru: 'Крупный 2.0L M270 только с 7G-DCT и 4MATIC — большой запас тяги без форсировки.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Rare All-Weather W176 — Smooth 2.0T Reserve with 4MATIC Traction',
                strengths: [
                  'Understressed 184 HP output from the 2.0L M270 hardware gives relaxed highway pace and good longevity.',
                  'Standard 4MATIC puts 300 Nm down cleanly in rain and alpine snow without wheelspin.'
                ],
                watchouts: [
                  'Thermostat, water pump, and rear differential/transfer-case oil neglect are the main cost risks.',
                  'Higher tyre and brake wear than front-drive A 180 / A 200.'
                ],
                beforeYouBuy: [
                  'Verify documented 7G-DCT fluid/filter and 4MATIC coupling oil services.',
                  'Turn full lock at low speed to check for rear axle binding or shudder.',
                  'Confirm coolant settles steadily at 90°C on the test drive.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change & filter service', cost: '€260–€370', ifIgnored: 'Early varnish buildup', damageCost: '€800+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs & brake fluid flush', cost: '€290–€420', ifIgnored: 'Ignition coil strain', damageCost: '€750–€1,100' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: '7G-DCT oil + dual filters & 4MATIC diff oil', cost: '€580–€820', ifIgnored: 'Clutch judder or coupling wear', damageCost: '€2,400–€3,800' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Thermostat housing & water pump', cost: '€520–€820', ifIgnored: 'Overheating or coolant loss', damageCost: '€1,600–€2,500' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Rear springs, wishbone bushes & driveshaft boots', cost: '€820–€1,300', ifIgnored: 'CV joint damage & MOT fail', damageCost: '€1,800+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain & cam-adjuster inspection', cost: '€1,400–€2,100', ifIgnored: 'Timing jump', damageCost: '€3,800–€6,000' }
                ]
              },
              de: {
                headline: 'Seltener Allwetter-W176 — souveräner 2.0T mit 4MATIC-Traktion',
                strengths: [
                  'Entspannte 184 PS aus dem 2.0L-M270 bieten große Reserven und ruhigen Autobahn-Lauf.',
                  'Serien-4MATIC bringt 300 Nm auch bei Nässe und Schnee mühelos auf die Straße.'
                ],
                watchouts: [
                  'Thermostat, Wasserpumpe sowie versäumte 4MATIC-/DCT-Ölwechsel sind die Hauptkostenrisiken.',
                  'Höherer Reifen- und Bremsenverschleiß als bei Frontantriebs-Versionen.'
                ],
                beforeYouBuy: [
                  'Belege für 7G-DCT-Ölservice (inkl. Doppelfilter) und Hinterachs-Öl prüfen.',
                  'Im Schritt-Tempo voll einschlagen, um Verspannungen am Allrad auszuschließen.',
                  'Prüfen, ob die Kühlmitteltemperatur stabil bei 90 °C bleibt.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Filterservice', cost: '260–370 €', ifIgnored: 'Ablagerungen im Motor', damageCost: '800 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '290–420 €', ifIgnored: 'Spulen-Verschleiß', damageCost: '750–1.100 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: '7G-DCT Öl/Filter & 4MATIC-Ölwechsel', cost: '580–820 €', ifIgnored: 'Kupplungsruckeln oder Allrad-Schaden', damageCost: '2.400–3.800 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Thermostatgehäuse & Wasserpumpe', cost: '520–820 €', ifIgnored: 'Überhitzung oder Wasserverlust', damageCost: '1.600–2.500 €' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Federn, Querlenker & Achsmanschetten', cost: '820–1.300 €', ifIgnored: 'Gelenkschaden & HU-Mangel', damageCost: '1.800 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerkette & Versteller prüfen', cost: '1.400–2.100 €', ifIgnored: 'Ketten-Sprung', damageCost: '3.800–6.000 €' }
                ]
              },
              ru: {
                headline: 'Редкий всепогодный W176 — тяговитый 2.0T с полным приводом 4MATIC',
                strengths: [
                  'Спокойная отдача 184 л.с. на базе 2.0L M270 даёт солидный ресурс.',
                  '4MATIC уверенно реализует 300 Н·м в дождь и снег.'
                ],
                watchouts: [
                  'Основные риски — термостат, помпа и пропущенные замены масла в 7G-DCT/4MATIC.',
                  'Расход шин и тормозов выше, чем у переднеприводных версий.'
                ],
                beforeYouBuy: [
                  'Проверьте историю замены масла в 7G-DCT (2 фильтра) и редукторе 4MATIC.',
                  'Покатайтесь на малом ходу с вывернутым рулём — не должно быть рывков.',
                  'Убедитесь в стабильной температуре ОЖ 90 °C.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла и фильтров', cost: '€260–370', ifIgnored: 'Отложения', damageCost: '€800+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи и тормозная жидкость', cost: '€290–420', ifIgnored: 'Нагрузка на катушки', damageCost: '€750–1 100' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Масло/фильтры 7G-DCT и масло 4MATIC', cost: '€580–820', ifIgnored: 'Рывки сцепления или износ муфты', damageCost: '€2 400–3 800' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Термостат и помпа', cost: '€520–820', ifIgnored: 'Перегрев или течь ОЖ', damageCost: '€1 600–2 500' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Пружины, рычаги и пыльники ШРУСов', cost: '€820–1 300', ifIgnored: 'Износ приводов и провал ТО', damageCost: '€1 800+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Проверка цепи ГРМ и муфт', cost: '€1 400–2 100', ifIgnored: 'Перескок цепи', damageCost: '€3 800–6 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['Wet 7G-DCT + AWD'], de: ['7G-DCT + 4MATIC'], ru: ['7G-DCT + 4MATIC'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized MFA'], de: ['Verzinkter Aufbau'], ru: ['Оцинкованный кузов'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MFA Bus'], de: ['Reifes Bordnetz'], ru: ['Зрелая электрика'] } },
          rideNoiseComfort: { score: 6.9, badges: { en: ['Firm Compact Ride'], de: ['Straffes Fahrwerk'], ru: ['Плотное шасси'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Turbine Vents'], de: ['Turbinendüsen'], ru: ['Дефлекторы-турбины'] } },
          visibilityManeuverability: { score: 6.5, badges: { en: ['Thick C-Pillars'], de: ['Breite C-Säulen'], ru: ['Широкие стойки'] } },
          safetyProtection: { score: 7.9, badges: { en: ['5★ + 4MATIC Grip'], de: ['5★ + 4MATIC'], ru: ['5★ + 4MATIC'] } },
          passengerSpaceErgonomics: { score: 6.3, badges: { en: ['Cozy Rear Headroom'], de: ['Knappe Kopffreiheit'], ru: ['Тесно над головой'] } },
          interiorBootSpace: { score: 6.0, badges: { en: ['341L Boot'], de: ['341L Kofferraum'], ru: ['Багажник 341 л'] } },
          payloadTowing: { score: 7.7, badges: { en: ['1,500 kg Braked'], de: ['1.500 kg Zuglast'], ru: ['Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 8.4, badges: { en: ['6.9s 0–100 km/h'], de: ['6,9s 0–100 km/h'], ru: ['6,9с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 7.6, badges: { en: ['300 Nm @ 1,200'], de: ['300 Nm ab 1.200'], ru: ['300 Н·м с 1 200'] } },
          handlingAgility: { score: 7.9, badges: { en: ['4MATIC Stability'], de: ['4MATIC-Grip'], ru: ['Зацеп 4MATIC'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.2m'], de: ['4× Scheiben · ~35,2m'], ru: ['4× диски · ~35,2м'] } },
          efficiencyFuel: { score: 5.9, badges: { en: ['7.2–8.2 L/100km'], de: ['7,2–8,2 L/100km'], ru: ['7,2–8,2 л/100 км'] } },
          taxInsuranceNorm: { score: 6.2, badges: { en: ['Euro 6 · 2.0L AWD'], de: ['Euro 6 · 2.0L Allrad'], ru: ['Euro 6 · 2.0L AWD'] } },
          maintenanceRepairCosts: {
            score: 6.9,
            badges: { en: ['AWD + DCT Fluids'], de: ['Allrad + DCT Service'], ru: ['ТО 4MATIC + DCT'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '100,000 km / 5 yrs', de: '100.000 km / 5 Jahre', ru: '100 000 км / 5 лет' },
                  action: { en: '7G-DCT fluid & dual-filter + 4MATIC rear diff oil', de: '7G-DCT Öl/Doppelfilter & 4MATIC-Hinterachsöl', ru: 'Масло/2 фильтра 7G-DCT и масло редуктора 4MATIC' },
                  cost: '€580–€820'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Spark plugs & coolant check', de: 'Zündkerzen & Kühlsystem-Check', ru: 'Свечи и осмотр охлаждения' },
                  cost: '€280–€420'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' },
                  action: { en: 'Thermostat housing & water pump', de: 'Thermostatgehäuse & Wasserpumpe', ru: 'Термостат и помпа' },
                  cost: '€520–€820',
                  risk: { en: 'Overheating or coolant leak', de: 'Überhitzung oder Wasserverlust', ru: 'Перегрев или течь антифриза' },
                  damage: '€1,600–€2,500'
                },
                {
                  when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' },
                  action: { en: '4MATIC coupling / transfer oil leak seals', de: '4MATIC-Dichtringe / Winkelgetriebe', ru: 'Сальники муфты и раздатки 4MATIC' },
                  cost: '€480–€950',
                  risk: { en: 'Dry transfer case / AWD failure', de: 'Trockenlauf / Allrad-Ausfall', ru: 'Износ раздатки / отказ полного привода' },
                  damage: '€2,800–€4,500'
                }
              ]
            }
          },
          depreciationResale: { score: 8.9, badges: { en: ['Scarce 4MATIC Spec'], de: ['Gefragter Allrad'], ru: ['Редкий 4MATIC'] } }
        }
      },
      {
        id: 'a250-2.0-m270',
        defaultGearboxId: '7g-dct',
        gearboxes: [
          { id: '7g-dct', isDefault: true },
          {
            id: '6-mt',
            estUsedPrice: '€17,500',
            specOverrides: { sprint0100: '6.4 s', topSpeed: '240 km/h', realWorldFuel: '7.1–8.1 L/100km' },
            subStatDeltas: {
              transmissionDriveline: {
                score: 7.9,
                badges: {
                  en: ['Robust 6-MT'],
                  de: ['Robuste 6-Gang'],
                  ru: ['Надёжная 6-МКПП']
                }
              },
              accelerationOvertaking: { score: 8.3, badges: { en: ['6.4s 0–100 km/h'], de: ['6,4s 0–100 km/h'], ru: ['6,4с до 100 км/ч'] } },
              efficiencyFuel: { score: 6.0, badges: { en: ['7.1–8.1 L/100km'], de: ['7,1–8,1 L/100km'], ru: ['7,1–8,1 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'm270-perf',
        dossierGroup: 'w176-chassis',
        fuelType: 'petrol',
        hp: 218,
        drivetrain: 'FWD',
        engineBadge: 'A 250 • 218 HP',
        engineSubLabel: {
          en: '2.0L Turbo M270 (09/2012–05/2018 · 211/218 HP) • 7G-DCT / 6-MT • 350 Nm',
          de: '2.0L Turbo M270 (09/2012–05/2018 · 211/218 PS) • 7G-DCT / 6-Gang • 350 Nm',
          ru: '2.0L Турбо M270 (09/2012–05/2018 · 211/218 л.с.) • 7G-DCT / 6-МКПП • 350 Н·м'
        },
        originalMsrp: { en: '€35,700 New', de: '35.700 € Neu', ru: '€35 700 новый' },
        estUsedPrice: '€18,600',
        perkLabel: { en: 'Golf GTI Rival • Fast & Subtle', de: 'GTI-Gegner • Schnell & dezent', ru: 'Конкурент GTI • Быстрый и строгий' },
        remarkablePositives: {
          en: [
            'Strong 218 HP & 350 Nm match classic hot-hatch pace (6.3 s)',
            'Crisp AMG-tuned suspension option on A 250 Sport',
            'Much lower running & insurance bills than full A 45 AMG',
            'Fast 7G-DCT shifts and strong Autobahn top speed (240 km/h)',
            'Optional 4MATIC traction available on facelift models'
          ],
          de: [
            'Starke 218 PS & 350 Nm auf Hot-Hatch-Niveau (6,3 s)',
            'Scharfes Fahrwerk (besonders als A 250 Sport)',
            'Deutlich günstiger im Unterhalt als der A 45 AMG',
            'Schnelles 7G-DCT und 240 km/h Autobahn-Spitze',
            'Optional als 4MATIC mit extra Traktion erhältlich'
          ],
          ru: [
            '218 л.с. и 350 Н·м едут на уровне классических хот-хэтчей (6,3 с)',
            'Точное шасси (особенно в версии Sport)',
            'Существенно дешевле в содержании, чем A 45 AMG',
            'Быстрый робот 7G-DCT и максималка 240 км/ч',
            'Опционально доступен полный привод 4MATIC'
          ]
        },
        notableNegatives: {
          en: [
            'Front-drive traction struggles on wet full-throttle starts',
            'Firm suspension compromises daily city comfort',
            'Higher fuel burn (7.0–8.0 L/100km) & 98 RON preferred',
            'Watch thermostat, ignition coils & tuned examples',
            'Compact 341 L boot and tight rear headroom'
          ],
          de: [
            'Frontantrieb kämpft bei Nässe mit 350 Nm Traktion',
            'Straffes Fahrwerk mindert Komfort in der Stadt',
            'Höherer Verbrauch (7,0–8,0 L/100km), teils Super Plus',
            'Auf Thermostat, Zündspulen & Chiptuning achten',
            'Kleiner 341-L-Kofferraum und knappe Kopffreiheit'
          ],
          ru: [
            'Передний привод буксует с 350 Н·м на мокром асфальте',
            'Жёсткая подвеска снижает комфорт в городе',
            'Выше расход (7,0–8,0 л) и желателен АИ-98',
            'Проверяйте термостат, катушки и следы чип-тюнинга',
            'Небольшой багажник 341 л и низкий потолок сзади'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L I4 Turbo Petrol (M270)', de: '2.0L Reihenvierzylinder Turbo (M270)', ru: '2.0L R4 Турбо бензин (M270)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '1,500 kg',
          sprint0100: '6.3 s',
          topSpeed: '240 km/h',
          peakTorque: '350 Nm @ 1,200 rpm',
          passingPunch: { en: 'Strong 350 Nm Warm-Hatch Surge', de: 'Kräftiger 350 Nm Durchzug', ru: 'Мощный подхват 350 Н·м' },
          realWorldFuel: '7.0–8.0 L/100km',
          tankRange: '50 L (~665 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 7.5,
            badges: { en: ['Strong 2.0T Core', 'Check Tuning/Thermo'], de: ['Starker 2.0T', 'Tuning/Thermostat'], ru: ['Крепкий 2.0T', 'Чип/термостат'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'M270 DE20 AL · 1,991 cc' },
                  { k: 'output', v: { en: '160 kW (218 HP)', de: '160 kW (218 PS)', ru: '160 кВт (218 л.с.)' } }
                ],
                note: {
                  en: 'Pre-facelift delivered 211 HP; facelift (09/2015+) bumped output to 218 HP with sharper exhaust note on Sport models.',
                  de: 'Vorfacelift mit 211 PS; ab Facelift (09/2015+) 218 PS, als A 250 Sport mit kernigerem Sound.',
                  ru: 'Дорестайлинг выдавал 211 л.с., рестайлинг (с 09/2015) получил 218 л.с. и более яркий выхлоп в версии Sport.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Fast Warm-Hatch Heart — Keep Oil Fresh & Avoid Heavily Tuned Examples',
                strengths: [
                  'Punchy 350 Nm from 1,200 rpm delivers genuine Golf GTI performance with refined Mercedes comfort.',
                  'Sturdy chain-driven 2.0L M270 avoids the extreme maintenance costs of the hand-built A 45 M133.'
                ],
                watchouts: [
                  'Many used A 250s carry aggressive software remaps that stress pistons, coils, and 7G-DCT clutches.',
                  'Thermostat housing, water pump, and front tyres wear faster under spirited driving.'
                ],
                beforeYouBuy: [
                  'Confirm the ECU is stock and inspect service invoices for timely 7G-DCT oil and dual-filter changes.',
                  'Check front brake disc lip and uneven inner-edge tyre wear.',
                  'Listen for smooth cold start and watch for blue smoke under full throttle.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10k–12k km oil & filter service', cost: '€260–€380', ifIgnored: 'Thermal oil breakdown', damageCost: '€900+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs, coils check & brake fluid', cost: '€310–€460', ifIgnored: 'Boost misfires', damageCost: '€800–€1,200' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: '7G-DCT fluid + dual filters & thermostat', cost: '€650–€960', ifIgnored: 'Clutch judder or overheating', damageCost: '€2,400–€3,800' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Water pump, breather valve & front brakes', cost: '€780–€1,250', ifIgnored: 'Coolant loss or brake fade', damageCost: '€1,800–€2,600' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Dampers, rear springs & wishbone bushes', cost: '€920–€1,450', ifIgnored: 'Vague handling & MOT fail', damageCost: '€1,800+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain, turbo & injector inspection', cost: '€1,600–€2,500', ifIgnored: 'Chain/turbo failure', damageCost: '€4,200–€6,500' }
                ]
              },
              de: {
                headline: 'Schneller Warm-Hatch — frisches Öl halten & verbastelte Tuning-Wagen meiden',
                strengths: [
                  'Kräftige 350 Nm ab 1.200/min liefern echtes GTI-Tempo bei edlem Mercedes-Flair.',
                  'Deutlich günstigere Technik als der hochgezüchtete A 45 AMG (M133).'
                ],
                watchouts: [
                  'Viele gebrauchte A 250 fahren mit aggressiven Software-Tuning, was Kolben & 7G-DCT stresst.',
                  'Thermostat, Wasserpumpe und Vorderreifen verschleißen bei sportlicher Nutzung schneller.'
                ],
                beforeYouBuy: [
                  'Auf Serienzustand achten und Belege für 7G-DCT-Öl- sowie Doppelfilter-Wechsel prüfen.',
                  'Vordere Bremsscheiben und einseitigen Reifenverschleiß innen kontrollieren.',
                  'Kaltstart und Vollgas auf ruckelfreien Lauf sowie blauen Rauch prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Ölwechsel alle 10–12 Tkm', cost: '260–380 €', ifIgnored: 'Thermische Ölalterung', damageCost: '900 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen, Spulen & Bremsflüssigkeit', cost: '310–460 €', ifIgnored: 'Aussetzer unter Ladedruck', damageCost: '800–1.200 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: '7G-DCT Öl/Filter & Thermostat', cost: '650–960 €', ifIgnored: 'Kupplungsruckeln oder Überhitzung', damageCost: '2.400–3.800 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Wasserpumpe, Entlüftung & Bremse vorn', cost: '780–1.250 €', ifIgnored: 'Wasserverlust oder Fading', damageCost: '1.800–2.600 €' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Dämpfer, Federn & Querlenker', cost: '920–1.450 €', ifIgnored: 'Schwammiges Fahrwerk & HU-Mangel', damageCost: '1.800 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Kette, Turbo & Injektoren prüfen', cost: '1.600–2.500 €', ifIgnored: 'Ketten- oder Laderschaden', damageCost: '4.200–6.500 €' }
                ]
              },
              ru: {
                headline: 'Быстрый хэтчбек — следите за маслом и избегайте сомнительного чипа',
                strengths: [
                  '350 Н·м с 1 200 об/мин дают динамику уровня Golf GTI с комфортом Mercedes.',
                  'Значительно дешевле в обслуживании, чем экстремальный A 45 AMG (M133).'
                ],
                watchouts: [
                  'Многие A 250 на рынке прошиты, что ускоряет износ поршневой и 7G-DCT.',
                  'Термостат, помпа и передние шины расходуются быстрее при активной езде.'
                ],
                beforeYouBuy: [
                  'Ищите стоковый экземпляр с подтверждённой заменой масла и 2 фильтров 7G-DCT.',
                  'Проверьте выработку передних дисков и износ внутренних краёв шин.',
                  'Оцените холодный пуск и отсутствие синего дыма под нагрузкой.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла каждые 10–12 тыс. км', cost: '€260–380', ifIgnored: 'Старение масла', damageCost: '€900+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи, катушки и тормозная жидкость', cost: '€310–460', ifIgnored: 'Пропуски под наддувом', damageCost: '€800–1 200' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Масло/фильтры 7G-DCT и термостат', cost: '€650–960', ifIgnored: 'Рывки сцепления или перегрев', damageCost: '€2 400–3 800' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Помпа, вентиляция картера и тормоза', cost: '€780–1 250', ifIgnored: 'Течь ОЖ или перегрев тормозов', damageCost: '€1 800–2 600' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Амортизаторы, пружины и рычаги', cost: '€920–1 450', ifIgnored: 'Ухудшение рулёжки', damageCost: '€1 800+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Ревизия цепи, турбины и форсунок', cost: '€1 600–2 500', ifIgnored: 'Поломка цепи/турбины', damageCost: '€4 200–6 500' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['Wet 7G-DCT'], de: ['Nasses 7G-DCT'], ru: ['Мокрый 7G-DCT'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized MFA'], de: ['Verzinkter Aufbau'], ru: ['Оцинкованный кузов'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MFA Bus'], de: ['Reifes Bordnetz'], ru: ['Зрелая электрика'] } },
          rideNoiseComfort: { score: 6.6, badges: { en: ['Sporty Firmness'], de: ['Straff abgestimmt'], ru: ['Спортивная жёсткость'] } },
          interiorQualityFeatures: { score: 7.8, badges: { en: ['Sport Trim Touch'], de: ['Sport-Optik'], ru: ['Спортивный салон'] } },
          visibilityManeuverability: { score: 6.5, badges: { en: ['Thick C-Pillars'], de: ['Breite C-Säulen'], ru: ['Широкие стойки'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 6.3, badges: { en: ['Cozy Rear Headroom'], de: ['Knappe Kopffreiheit'], ru: ['Тесно над головой'] } },
          interiorBootSpace: { score: 6.0, badges: { en: ['341L Boot'], de: ['341L Kofferraum'], ru: ['Багажник 341 л'] } },
          payloadTowing: { score: 7.7, badges: { en: ['1,500 kg Braked'], de: ['1.500 kg Zuglast'], ru: ['Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 9.0, badges: { en: ['6.3s 0–100 km/h'], de: ['6,3s 0–100 km/h'], ru: ['6,3с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 8.4, badges: { en: ['350 Nm @ 1,200'], de: ['350 Nm ab 1.200'], ru: ['350 Н·м с 1 200'] } },
          handlingAgility: { score: 8.1, badges: { en: ['Sharp Warm-Hatch'], de: ['Agiles Fahrwerk'], ru: ['Острое шасси'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['Perforated Front Discs'], de: ['Gelochte Scheiben'], ru: ['Перфорированные диски'] } },
          efficiencyFuel: { score: 6.1, badges: { en: ['7.0–8.0 L/100km'], de: ['7,0–8,0 L/100km'], ru: ['7,0–8,0 л/100 км'] } },
          taxInsuranceNorm: { score: 6.1, badges: { en: ['Euro 6 · Higher Class'], de: ['Euro 6 · Höhere Klasse'], ru: ['Euro 6 · Выше налог'] } },
          maintenanceRepairCosts: {
            score: 6.8,
            badges: { en: ['Higher Wear Rate'], de: ['Mehr Verschleiß'], ru: ['Выше износ'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '100,000 km / 5 yrs', de: '100.000 km / 5 Jahre', ru: '100 000 км / 5 лет' },
                  action: { en: '7G-DCT fluid & dual-filter service', de: '7G-DCT Getriebeöl- & Doppelfilter-Service', ru: 'Замена масла и двух фильтров 7G-DCT' },
                  cost: '€420–€580'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Spark plugs & ignition coil inspection', de: 'Zündkerzen & Zündspulen-Prüfung', ru: 'Свечи и проверка катушек' },
                  cost: '€280–€420'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' },
                  action: { en: 'Thermostat housing & water pump', de: 'Thermostatgehäuse & Wasserpumpe', ru: 'Термостат и помпа' },
                  cost: '€520–€820',
                  risk: { en: 'Overheating or coolant loss', de: 'Überhitzung oder Wasserverlust', ru: 'Перегрев или течь антифриза' },
                  damage: '€1,600–€2,500'
                },
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Crankcase breather valve & boost pipes', de: 'Kurbelgehäuseentlüftung & Ladeluftschläuche', ru: 'Вентиляция картера и патрубки наддува' },
                  cost: '€420–€680',
                  risk: { en: 'Boost leak or oil consumption', de: 'Ladedruckverlust oder Ölverbrauch', ru: 'Утечка наддува или расход масла' },
                  damage: '€1,400+'
                }
              ]
            }
          },
          depreciationResale: { score: 9.0, badges: { en: ['Enthusiast Demand'], de: ['Beliebter Sportler'], ru: ['Спрос у фанатов'] } }
        }
      },
      {
        id: 'a160-d-1.5-om607',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7g-dct',
            estUsedPrice: '€11,900',
            specOverrides: { sprint0100: '13.4 s', topSpeed: '180 km/h', realWorldFuel: '4.4–5.2 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 4.3, badges: { en: ['13.4s 0–100 km/h'], de: ['13,4s 0–100 km/h'], ru: ['13,4с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.8, badges: { en: ['4.4–5.2 L/100km'], de: ['4,4–5,2 L/100km'], ru: ['4,4–5,2 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'om607-diesel',
        dossierGroup: 'w176-chassis',
        fuelType: 'diesel',
        hp: 90,
        drivetrain: 'FWD',
        engineBadge: 'A 160 d • 90 HP',
        engineSubLabel: {
          en: '1.5L Diesel OM607 (09/2013–05/2018) • 6-MT / 7G-DCT • 240 Nm',
          de: '1.5L Diesel OM607 (09/2013–05/2018) • 6-Gang / 7G-DCT • 240 Nm',
          ru: '1.5L Дизель OM607 (09/2013–05/2018) • 6-МКПП / 7G-DCT • 240 Н·м'
        },
        originalMsrp: { en: '€26,400 New', de: '26.400 € Neu', ru: '€26 400 новый' },
        estUsedPrice: '€11,000',
        perkLabel: { en: 'Ultra-Frugal Diesel • Low Tax', de: 'Extrem sparsam • Niedrige Steuer', ru: 'Сверхэкономный • Низкий налог' },
        remarkablePositives: {
          en: [
            'Ultra-low 4.2–5.0 L/100km diesel consumption (~1,080 km range)',
            'Proven Renault-derived 1.5L dCi core with low parts prices',
            'Lowest tax and insurance bracket among W176 diesels',
            'Timing belt service avoids expensive chain replacements',
            'Smooth 240 Nm low-rev torque suits relaxed commuting'
          ],
          de: [
            'Extrem sparsame 4,2–5,0 L/100km (~1.080 km Reichweite)',
            'Bewährte 1.5L-dCi-Basis mit günstigen Ersatzteilen',
            'Günstigste Steuer & Versicherung aller W176-Diesel',
            'Zahnriemen-Wechsel statt teurer Ketten-Operationen',
            'Geschmeidige 240 Nm untenherum für ruhiges Pendeln'
          ],
          ru: [
            'Сверхнизкий расход 4,2–5,0 л (~1 080 км на баке)',
            'Проверенная база 1.5L dCi с доступными запчастями',
            'Минимальный налог и страховка среди дизелей W176',
            'Регламентный ремень ГРМ проще и дешевле цепи',
            'Мягкая тяга 240 Н·м удобна для спокойной езды'
          ]
        },
        notableNegatives: {
          en: [
            'Slow 13.8 s 0–100 km/h sprint hurts highway overtaking',
            'Timing belt + water pump kit required every 100k–120k km',
            'Short city trips clog DPF and EGR valves quickly',
            'Compact 341 L boot and limited rear headroom',
            'Some buyers frown on non-Mercedes diesel origin'
          ],
          de: [
            'Träge 13,8 s auf 100 km/h kosten Überhol-Reserve',
            'Zahnriemen inkl. Wasserpumpe alle 100–120 Tkm fällig',
            'Kurzstrecken setzen DPF und AGR-Ventil schnell zu',
            'Kleiner 341-L-Kofferraum und knappe Kopffreiheit',
            'Renault-Motorbasis nicht bei allen Stern-Fans beliebt'
          ],
          ru: [
            'Медленный разгон 13,8 с ограничивает обгоны на трассе',
            'Замена ремня ГРМ с помпой каждые 100–120 тыс. км',
            'Короткие поездки быстро забивают DPF и EGR',
            'Небольшой багажник 341 л и низкий потолок сзади',
            'Французское происхождение мотора нравится не всем'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5L I4 Turbo Diesel (OM607)', de: '1.5L Reihenvierzylinder Diesel (OM607)', ru: '1.5L R4 Турбодизель (OM607)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,200 kg',
          sprint0100: '13.8 s',
          topSpeed: '180 km/h',
          peakTorque: '240 Nm @ 1,750 rpm',
          passingPunch: { en: 'Relaxed Commuter · Slow Above 100', de: 'Gemütlicher Pendler · Zäh über 100', ru: 'Спокойный · Медленно выше 100' },
          realWorldFuel: '4.2–5.0 L/100km',
          tankRange: '50 L (~1,085 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLow',
          timingDrive: '@belt',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['Proven OM607 (K9K)', 'Belt Interval'], de: ['Bewährter OM607', 'Zahnriemen-Intervall'], ru: ['Надёжный OM607', 'Ремень ГРМ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'OM607 DE15 LA · 1,461 cc' },
                  { k: 'output', v: { en: '66 kW (90 HP)', de: '66 kW (90 PS)', ru: '66 кВт (90 л.с.)' } }
                ],
                note: {
                  en: 'Co-developed with Renault (late updated K9K family) — extremely durable, low-stress diesel when timing belt and oil stay fresh.',
                  de: 'Kooperation mit Renault (späte K9K-Generation) — sehr langlebiger, günstiger Diesel bei pünktlichem Riemen- und Ölwechsel.',
                  ru: 'Совместная разработка с Renault (доработанный K9K) — очень живучий и экономичный дизель.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Ultra-Frugal OM607 Diesel — Proven Longevity with Simple Timing-Belt Care',
                strengths: [
                  'Updated late-series 1.5L diesel fixes early bearing issues and regularly exceeds 280,000 km on highways.',
                  'Cheapest W176 to fuel, tax, and service on long-distance European commutes.'
                ],
                watchouts: [
                  'Never stretch timing belt & water pump replacement beyond 100,000–120,000 km or 6–8 years.',
                  'EGR valve and DPF clog if used solely on short urban trips.'
                ],
                beforeYouBuy: [
                  'Confirm invoice proof for timing belt, tensioner, and water pump replacement.',
                  'Verify warm-engine highway responsiveness with no limp-mode or smoke.',
                  'Check glow plug cold-start smoothness on brisk mornings.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10k–15k km oil & fuel filter service', cost: '€240–€330', ifIgnored: 'Injector wear', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'EGR cleaning check & brake fluid flush', cost: '€220–€340', ifIgnored: 'Soot buildup & rough idle', damageCost: '€650–€950' },
                  { tier: 'orange', km: '90,000–120,000 km / 6–8 yrs', action: 'Timing belt kit + water pump replacement', cost: '€580–€820', ifIgnored: 'Belt snap destroys valves', damageCost: '€3,500–€5,000' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Glow plugs, thermostat & clutch check', cost: '€480–€850', ifIgnored: 'Hard cold starts or slip', damageCost: '€1,200+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'DPF ash check, EGR valve & dampers', cost: '€680–€1,200', ifIgnored: 'Limp mode & MOT fail', damageCost: '€1,800–€2,600' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Second timing belt + injector seal test', cost: '€850–€1,400', ifIgnored: 'Severe engine damage', damageCost: '€3,500–€5,000' }
                ]
              },
              de: {
                headline: 'Ultra-sparsamer OM607-Diesel — langlebige Technik mit klarem Riemen-Intervall',
                strengths: [
                  'Späte, überarbeitete 1.5L-Generation läuft auf Langstrecke problemlos 280.000+ km.',
                  'Günstigster W176 bei Sprit, Steuer und Ersatzteilen.'
                ],
                watchouts: [
                  'Zahnriemen inkl. Wasserpumpe nicht über 100–120 Tkm bzw. 6–8 Jahre überziehen.',
                  'AGR-Ventil und DPF mögen keine dauerhaften Kurzstrecken.'
                ],
                beforeYouBuy: [
                  'Rechnung für Zahnriemen, Spannrolle und Wasserpumpe zeigen lassen.',
                  'Auf der Autobahn prüfen, ob Leistung sauber anliegt ohne Notlauf.',
                  'Kaltstart der Glühkerzen testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Öl- & Kraftstofffilter-Service', cost: '240–330 €', ifIgnored: 'Injektor-Verschleiß', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'AGR-Check & Bremsflüssigkeit', cost: '220–340 €', ifIgnored: 'Verkokung & Ruckeln', damageCost: '650–950 €' },
                  { tier: 'orange', km: '90.000–120.000 km / 6–8 J.', action: 'Zahnriemen-Satz + Wasserpumpe', cost: '580–820 €', ifIgnored: 'Riemenriss / Motorschaden', damageCost: '3.500–5.000 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Glühkerzen, Thermostat & Kupplung', cost: '480–850 €', ifIgnored: 'Kaltstartprobleme', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'DPF-Aschewert, AGR & Dämpfer', cost: '680–1.200 €', ifIgnored: 'Notlauf & HU-Mangel', damageCost: '1.800–2.600 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Zweiter Zahnriemen + Injektoren', cost: '850–1.400 €', ifIgnored: 'Kapitaler Motorschaden', damageCost: '3.500–5.000 €' }
                ]
              },
              ru: {
                headline: 'Сверхэкономный дизель OM607 — большой ресурс при своевременной замене ремня',
                strengths: [
                  'Обновлённая серия 1.5L легко проходит 280 000+ км при трассовой эксплуатации.',
                  'Самый дешёвый W176 по топливу, налогу и запчастям.'
                ],
                watchouts: [
                  'Не затягивайте замену ремня ГРМ и помпы дольше 100–120 тыс. км или 6–8 лет.',
                  'Короткие поездки быстро засоряют EGR и сажевый фильтр DPF.'
                ],
                beforeYouBuy: [
                  'Потребуйте подтверждение замены ремня ГРМ и водяной помпы.',
                  'Проверьте разгон на трассе — не должно быть дыма и аварийного режима.',
                  'Оцените уверенность холодного пуска (свечи накала).'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла и топливного фильтра', cost: '€240–330', ifIgnored: 'Износ форсунок', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Осмотр EGR и тормозная жидкость', cost: '€220–340', ifIgnored: 'Нагар и неровный ход', damageCost: '€650–950' },
                  { tier: 'orange', km: '90–120 тыс. км / 6–8 лет', action: 'Комплект ремня ГРМ + помпа', cost: '€580–820', ifIgnored: 'Обрыв ремня и загиб клапанов', damageCost: '€3 500–5 000' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Свечи накала, термостат, сцепление', cost: '€480–850', ifIgnored: 'Тяжёлый пуск зимой', damageCost: '€1 200+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Проверка DPF, EGR и амортизаторов', cost: '€680–1 200', ifIgnored: 'Аварийный режим', damageCost: '€1 800–2 600' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Второй ремень ГРМ и форсунки', cost: '€850–1 400', ifIgnored: 'Капремонт двигателя', damageCost: '€3 500–5 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.9, badges: { en: ['Robust 6-MT'], de: ['Robuste 6-Gang'], ru: ['Надёжная 6-МКПП'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized MFA'], de: ['Verzinkter Aufbau'], ru: ['Оцинкованный кузов'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MFA Bus'], de: ['Reifes Bordnetz'], ru: ['Зрелая электрика'] } },
          rideNoiseComfort: { score: 6.7, badges: { en: ['Audible Diesel Cold'], de: ['Kalt hörbar'], ru: ['Шумноват на холодную'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Turbine Vents'], de: ['Turbinendüsen'], ru: ['Дефлекторы-турбины'] } },
          visibilityManeuverability: { score: 6.5, badges: { en: ['Thick C-Pillars'], de: ['Breite C-Säulen'], ru: ['Широкие стойки'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 6.3, badges: { en: ['Cozy Rear Headroom'], de: ['Knappe Kopffreiheit'], ru: ['Тесно над головой'] } },
          interiorBootSpace: { score: 6.0, badges: { en: ['341L Boot'], de: ['341L Kofferraum'], ru: ['Багажник 341 л'] } },
          payloadTowing: { score: 7.1, badges: { en: ['1,200 kg Braked'], de: ['1.200 kg Zuglast'], ru: ['Прицеп 1 200 кг'] } },
          accelerationOvertaking: { score: 3.4, badges: { en: ['13.8s 0–100 km/h'], de: ['13,8s 0–100 km/h'], ru: ['13,8с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 6.6, badges: { en: ['240 Nm @ 1,750'], de: ['240 Nm ab 1.750'], ru: ['240 Н·м с 1 750'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Light Front End'], de: ['Leichte Front'], ru: ['Лёгкий передок'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.8m'], de: ['4× Scheiben · ~35,8m'], ru: ['4× диски · ~35,8м'] } },
          efficiencyFuel: { score: 9.0, badges: { en: ['4.2–5.0 L/100km'], de: ['4,2–5,0 L/100km'], ru: ['4,2–5,0 л/100 км'] } },
          taxInsuranceNorm: { score: 7.7, badges: { en: ['Euro 6 · Lowest Diesel'], de: ['Euro 6 · Günst. Diesel'], ru: ['Euro 6 · Мин. дизель'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['Affordable Parts'], de: ['Günstige Teile'], ru: ['Доступные запчасти'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '100,000–120,000 km / 6–8 yrs', de: '100.000–120.000 km / 6–8 J.', ru: '100–120 тыс. км / 6–8 лет' },
                  action: { en: 'Timing belt kit & water pump replacement', de: 'Zahnriemen-Satz & Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и помпы' },
                  cost: '€580–€820'
                },
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: { en: 'Fuel filter & glow plug check', de: 'Kraftstofffilter & Glühkerzen prüfen', ru: 'Топливный фильтр и проверка свечей накала' },
                  cost: '€180–€280'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' },
                  action: { en: 'EGR valve cleaning / replacement', de: 'AGR-Ventil reinigen / ersetzen', ru: 'Чистка или замена клапана EGR' },
                  cost: '€340–€580',
                  risk: { en: 'Limp mode or soot clogging', de: 'Notlauf oder Verkokung', ru: 'Аварийный режим или нагар' },
                  damage: '€1,100+'
                },
                {
                  when: { en: '150,000–220,000 km', de: '150.000–220.000 km', ru: '150–220 тыс. км' },
                  action: { en: 'DPF ash cleaning / differential pressure sensor', de: 'DPF-Reinigung / Differenzdrucksensor', ru: 'Чистка DPF / датчик перепада давления' },
                  cost: '€420–€780',
                  risk: { en: 'Forced regeneration failure & MOT fail', de: 'Notlauf & AU nicht bestanden', ru: 'Ошибка экологии и провал ТО' },
                  damage: '€1,600–€2,400'
                }
              ]
            }
          },
          depreciationResale: { score: 8.6, badges: { en: ['Frugal Commuter Pick'], de: ['Beliebter Pendler'], ru: ['Выбор экономных'] } }
        }
      },
      {
        id: 'a180-d-1.5-om607',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7g-dct',
            estUsedPrice: '€13,100',
            specOverrides: { sprint0100: '11.3 s', topSpeed: '190 km/h', realWorldFuel: '4.5–5.3 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 5.4, badges: { en: ['11.3s 0–100 km/h'], de: ['11,3s 0–100 km/h'], ru: ['11,3с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.7, badges: { en: ['4.5–5.3 L/100km'], de: ['4,5–5,3 L/100km'], ru: ['4,5–5,3 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'om607-diesel',
        dossierGroup: 'w176-chassis',
        fuelType: 'diesel',
        hp: 109,
        drivetrain: 'FWD',
        engineBadge: 'A 180 d • 109 HP',
        engineSubLabel: {
          en: '1.5L Diesel OM607 (09/2012–05/2018) • 6-MT / 7G-DCT • 260 Nm',
          de: '1.5L Diesel OM607 (09/2012–05/2018) • 6-Gang / 7G-DCT • 260 Nm',
          ru: '1.5L Дизель OM607 (09/2012–05/2018) • 6-МКПП / 7G-DCT • 260 Н·м'
        },
        originalMsrp: { en: '€27,900 New', de: '27.900 € Neu', ru: '€27 900 новый' },
        estUsedPrice: '€12,100',
        perkLabel: { en: 'Best-Selling Diesel • 4.3–5.1 L/100km', de: 'Meistverkaufter Diesel • 4,3–5,1 L', ru: 'Хит-дизель • 4,3–5,1 л/100 км' },
        remarkablePositives: {
          en: [
            'Class-leading 4.3–5.1 L/100km fuel economy (~1,060 km range)',
            'Noticeably punchier than A 160 d thanks to 260 Nm torque',
            'Proven late-series 1.5L dCi core with affordable parts',
            'Low Euro 6 diesel tax and strong German commuter demand',
            'Predictable timing belt service instead of costly chain jobs'
          ],
          de: [
            'Hervorragende 4,3–5,1 L/100km (~1.060 km Reichweite)',
            'Spürbar flotter als der A 160 d dank 260 Nm Drehmoment',
            'Ausgereifte 1.5L-dCi-Basis mit günstigen Ersatzteilen',
            'Günstige Euro-6-Steuer und hohe Pendler-Nachfrage',
            'Planbarer Zahnriemen-Wechsel statt teurer Ketten-Reparatur'
          ],
          ru: [
            'Отличный расход 4,3–5,1 л/100 км (~1 060 км на баке)',
            'Заметно живее A 160 d благодаря тяге 260 Н·м',
            'Доработанная база 1.5L dCi с недорогими деталями',
            'Низкий налог Euro 6 и высокий спрос на вторичке',
            'Предсказуемая замена ремня ГРМ вместо дорогой цепи'
          ]
        },
        notableNegatives: {
          en: [
            'Timing belt + water pump kit required every 100k–120k km',
            'Short city trips quickly clog EGR valve and DPF',
            'Modest high-speed passing above 130 km/h',
            'Compact 341 L boot and tight rear headroom',
            'Coarser diesel idle noise when cold than petrol M270'
          ],
          de: [
            'Zahnriemen inkl. Wasserpumpe alle 100–120 Tkm fällig',
            'Kurzstrecken setzen AGR-Ventil und DPF rasch zu',
            'Mäßige Reserven für Überholmanöver ab 130 km/h',
            'Kleiner 341-L-Kofferraum und knappe Kopffreiheit',
            'Kalt spürbar rauerer Diesel-Lauf als der M270'
          ],
          ru: [
            'Замена ремня ГРМ с помпой каждые 100–120 тыс. км',
            'Короткие поездки быстро забивают EGR и сажевый DPF',
            'Скромный запас при обгонах выше 130 км/ч',
            'Небольшой багажник 341 л и низкий потолок сзади',
            'Более жёсткий звук на холодную, чем у бензинового M270'
          ]
        },
        specOverrides: {
          engineName: { en: '1.5L I4 Turbo Diesel (OM607)', de: '1.5L Reihenvierzylinder Diesel (OM607)', ru: '1.5L R4 Турбодизель (OM607)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,200 kg',
          sprint0100: '11.3 s',
          topSpeed: '190 km/h',
          peakTorque: '260 Nm @ 1,750 rpm',
          passingPunch: { en: 'Steady 260 Nm Efficiency Cruiser', de: 'Solide 260 Nm für Pendler', ru: 'Уверенные 260 Н·м для трассы' },
          realWorldFuel: '4.3–5.1 L/100km',
          tankRange: '50 L (~1,060 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLow',
          timingDrive: '@belt',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['Proven OM607 (K9K)', 'Belt Interval'], de: ['Bewährter OM607', 'Zahnriemen-Intervall'], ru: ['Надёжный OM607', 'Ремень ГРМ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'OM607 DE15 LA · 1,461 cc' },
                  { k: 'output', v: { en: '80 kW (109 HP)', de: '80 kW (109 PS)', ru: '80 кВт (109 л.с.)' } }
                ],
                note: {
                  en: 'Europe’s top-selling W176 diesel — updated 1.5L Renault-Mercedes block delivering unbeatable cost per kilometre.',
                  de: 'Meistverkaufter W176-Diesel — überarbeiteter 1.5L-Block mit unschlagbaren Kilometerkosten.',
                  ru: 'Самый массовый дизель W176 — доработанный 1.5L с лучшей ценой километра.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Best-Selling W176 Commuter — Legendary Fuel Economy & Durable Core',
                strengths: [
                  'Routinely delivers 4.3–5.1 L/100km and over 1,000 km per fill-up in mixed German driving.',
                  'Late-revision OM607 shares widely available, affordable parts across Europe.'
                ],
                watchouts: [
                  'Replace timing belt, tensioner, and water pump strictly every 100,000–120,000 km or 6–8 years.',
                  'EGR valve and DPF soot accumulation punish city-only short trips.'
                ],
                beforeYouBuy: [
                  'Verify documented timing belt and water pump replacement receipts.',
                  'Check for smooth acceleration in 3rd/4th gear with no warning lights or black smoke.',
                  'Ensure regular 10k–15k km oil changes with low-SAPS diesel oil.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10k–15k km oil & fuel filter service', cost: '€240–€340', ifIgnored: 'Injector wear', damageCost: '€1,100+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'EGR inspection & brake fluid flush', cost: '€230–€350', ifIgnored: 'Soot buildup & rough idle', damageCost: '€650–€950' },
                  { tier: 'orange', km: '90,000–120,000 km / 6–8 yrs', action: 'Timing belt kit + water pump replacement', cost: '€580–€820', ifIgnored: 'Belt snap destroys engine', damageCost: '€3,500–€5,000' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Glow plugs, thermostat & clutch check', cost: '€500–€880', ifIgnored: 'Hard cold starts or slip', damageCost: '€1,300+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'DPF ash check, EGR valve & dampers', cost: '€680–€1,200', ifIgnored: 'Limp mode & MOT fail', damageCost: '€1,800–€2,600' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Second timing belt + injector check', cost: '€850–€1,400', ifIgnored: 'Major engine damage', damageCost: '€3,500–€5,000' }
                ]
              },
              de: {
                headline: 'Meistverkaufter W176-Pendler — unschlagbar sparsam & dauerhaft',
                strengths: [
                  'Schafft im Mix mühelos 4,3–5,1 L/100km und über 1.000 km Reichweite pro Tankfüllung.',
                  'Weit verbreitete, günstige Verschleißteile in ganz Europa.'
                ],
                watchouts: [
                  'Zahnriemen, Spannrolle und Wasserpumpe strikt alle 100–120 Tkm bzw. 6–8 Jahre wechseln.',
                  'AGR-Ventil und DPF leiden unter dauerhaften Kurzstrecken.'
                ],
                beforeYouBuy: [
                  'Rechnungsnachweis für Zahnriemen und Wasserpumpe prüfen.',
                  'Im 3./4. Gang sauber durchbeschleunigen — kein Ruß, kein Notlauf.',
                  'Regelmäßige Ölwechsel mit aschearmem Diesel-Öl bestätigen lassen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Öl- & Kraftstofffilter-Service', cost: '240–340 €', ifIgnored: 'Injektor-Verschleiß', damageCost: '1.100 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'AGR-Check & Bremsflüssigkeit', cost: '230–350 €', ifIgnored: 'Verkokung & Ruckeln', damageCost: '650–950 €' },
                  { tier: 'orange', km: '90.000–120.000 km / 6–8 J.', action: 'Zahnriemen-Satz + Wasserpumpe', cost: '580–820 €', ifIgnored: 'Riemenriss / Motorschaden', damageCost: '3.500–5.000 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Glühkerzen, Thermostat & Kupplung', cost: '500–880 €', ifIgnored: 'Kaltstartprobleme', damageCost: '1.300 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'DPF-Aschewert, AGR & Dämpfer', cost: '680–1.200 €', ifIgnored: 'Notlauf & HU-Mangel', damageCost: '1.800–2.600 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Zweiter Zahnriemen + Injektoren', cost: '850–1.400 €', ifIgnored: 'Motorschaden', damageCost: '3.500–5.000 €' }
                ]
              },
              ru: {
                headline: 'Хит для трассы — рекордная экономичность и живучий мотор',
                strengths: [
                  'Реально укладывается в 4,3–5,1 л и проезжает более 1 000 км на баке.',
                  'Широко распространённые и недорогие запчасти по всей Европе.'
                ],
                watchouts: [
                  'Меняйте ремень ГРМ, ролик и помпу строго каждые 100–120 тыс. км или 6–8 лет.',
                  'Чисто городская эксплуатация быстро забивает EGR и DPF.'
                ],
                beforeYouBuy: [
                  'Проверьте документы о замене ремня ГРМ и водяной помпы.',
                  'Оцените разгон на 3/4 передачах без дыма и ошибок.',
                  'Убедитесь в регулярной замене масла с допуском для DPF.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла и топливного фильтра', cost: '€240–340', ifIgnored: 'Износ форсунок', damageCost: '€1 100+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Осмотр EGR и тормозная жидкость', cost: '€230–350', ifIgnored: 'Нагар и неровный ход', damageCost: '€650–950' },
                  { tier: 'orange', km: '90–120 тыс. км / 6–8 лет', action: 'Комплект ремня ГРМ + помпа', cost: '€580–820', ifIgnored: 'Обрыв ремня', damageCost: '€3 500–5 000' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Свечи накала, термостат, сцепление', cost: '€500–880', ifIgnored: 'Тяжёлый пуск', damageCost: '€1 300+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Проверка DPF, EGR и амортизаторов', cost: '€680–1 200', ifIgnored: 'Аварийный режим', damageCost: '€1 800–2 600' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Второй ремень ГРМ и форсунки', cost: '€850–1 400', ifIgnored: 'Капремонт двигателя', damageCost: '€3 500–5 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.9, badges: { en: ['Robust 6-MT'], de: ['Robuste 6-Gang'], ru: ['Надёжная 6-МКПП'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized MFA'], de: ['Verzinkter Aufbau'], ru: ['Оцинкованный кузов'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MFA Bus'], de: ['Reifes Bordnetz'], ru: ['Зрелая электрика'] } },
          rideNoiseComfort: { score: 6.7, badges: { en: ['Audible Diesel Cold'], de: ['Kalt hörbar'], ru: ['Шумноват на холодную'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Turbine Vents'], de: ['Turbinendüsen'], ru: ['Дефлекторы-турбины'] } },
          visibilityManeuverability: { score: 6.5, badges: { en: ['Thick C-Pillars'], de: ['Breite C-Säulen'], ru: ['Широкие стойки'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 6.3, badges: { en: ['Cozy Rear Headroom'], de: ['Knappe Kopffreiheit'], ru: ['Тесно над головой'] } },
          interiorBootSpace: { score: 6.0, badges: { en: ['341L Boot'], de: ['341L Kofferraum'], ru: ['Багажник 341 л'] } },
          payloadTowing: { score: 7.1, badges: { en: ['1,200 kg Braked'], de: ['1.200 kg Zuglast'], ru: ['Прицеп 1 200 кг'] } },
          accelerationOvertaking: { score: 5.2, badges: { en: ['11.3s 0–100 km/h'], de: ['11,3s 0–100 km/h'], ru: ['11,3с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 6.9, badges: { en: ['260 Nm @ 1,750'], de: ['260 Nm ab 1.750'], ru: ['260 Н·м с 1 750'] } },
          handlingAgility: { score: 7.2, badges: { en: ['Light Front End'], de: ['Leichte Front'], ru: ['Лёгкий передок'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.8m'], de: ['4× Scheiben · ~35,8m'], ru: ['4× диски · ~35,8м'] } },
          efficiencyFuel: { score: 8.9, badges: { en: ['4.3–5.1 L/100km'], de: ['4,3–5,1 L/100km'], ru: ['4,3–5,1 л/100 км'] } },
          taxInsuranceNorm: { score: 7.6, badges: { en: ['Euro 6 · Low Diesel'], de: ['Euro 6 · Günst. Diesel'], ru: ['Euro 6 · Низкий дизель'] } },
          maintenanceRepairCosts: {
            score: 7.9,
            badges: { en: ['Affordable Parts'], de: ['Günstige Teile'], ru: ['Доступные запчасти'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '100,000–120,000 km / 6–8 yrs', de: '100.000–120.000 km / 6–8 J.', ru: '100–120 тыс. км / 6–8 лет' },
                  action: { en: 'Timing belt kit & water pump replacement', de: 'Zahnriemen-Satz & Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и помпы' },
                  cost: '€580–€820'
                },
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: { en: 'Fuel filter & glow plug check', de: 'Kraftstofffilter & Glühkerzen prüfen', ru: 'Топливный фильтр и проверка свечей накала' },
                  cost: '€180–€280'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–150,000 km', de: '90.000–150.000 km', ru: '90–150 тыс. км' },
                  action: { en: 'EGR valve cleaning / replacement', de: 'AGR-Ventil reinigen / ersetzen', ru: 'Чистка или замена клапана EGR' },
                  cost: '€340–€580',
                  risk: { en: 'Limp mode or soot clogging', de: 'Notlauf oder Verkokung', ru: 'Аварийный режим или нагар' },
                  damage: '€1,100+'
                },
                {
                  when: { en: '150,000–220,000 km', de: '150.000–220.000 km', ru: '150–220 тыс. км' },
                  action: { en: 'DPF ash cleaning / differential pressure sensor', de: 'DPF-Reinigung / Differenzdrucksensor', ru: 'Чистка DPF / датчик перепада давления' },
                  cost: '€420–€780',
                  risk: { en: 'Regeneration failure & MOT fail', de: 'Notlauf & AU nicht bestanden', ru: 'Ошибка экологии и провал ТО' },
                  damage: '€1,600–€2,400'
                }
              ]
            }
          },
          depreciationResale: { score: 8.7, badges: { en: ['Strong Diesel Demand'], de: ['Hohe Nachfrage'], ru: ['Высокий спрос'] } }
        }
      },
      {
        id: 'a200-d-2.1-om651',
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          {
            id: '7g-dct',
            estUsedPrice: '€14,900',
            specOverrides: { sprint0100: '8.8 s', topSpeed: '210 km/h', realWorldFuel: '4.9–5.7 L/100km' },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.8, badges: { en: ['8.8s 0–100 km/h'], de: ['8,8s 0–100 km/h'], ru: ['8,8с до 100 км/ч'] } },
              efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km'], de: ['4,9–5,7 L/100km'], ru: ['4,9–5,7 л/100 км'] } }
            }
          }
        ],
        buyerFitGroup: 'om651-diesel',
        dossierGroup: 'w176-chassis',
        fuelType: 'diesel',
        hp: 136,
        drivetrain: 'FWD',
        engineBadge: 'A 200 d • 136 HP',
        engineSubLabel: {
          en: '2.1L Diesel OM651 (09/2012–05/2018) • 6-MT / 7G-DCT • 300 Nm',
          de: '2.1L Diesel OM651 (09/2012–05/2018) • 6-Gang / 7G-DCT • 300 Nm',
          ru: '2.1L Дизель OM651 (09/2012–05/2018) • 6-МКПП / 7G-DCT • 300 Н·м'
        },
        originalMsrp: { en: '€30,900 New', de: '30.900 € Neu', ru: '€30 900 новый' },
        estUsedPrice: '€13,900',
        perkLabel: { en: 'Authentic Mercedes 2.1L • 300 Nm', de: 'Echter Mercedes-2.1L • 300 Nm', ru: 'Фирменный 2.1L • 300 Н·м' },
        remarkablePositives: {
          en: [
            'In-house Mercedes 2.1L diesel built for 300,000+ km',
            'Effortless 300 Nm torque delivers strong highway overtaking',
            'Impressive 4.7–5.5 L/100km mixed economy (~980 km range)',
            'Higher 1,500 kg braked towing capacity than 1.5L diesels',
            'Optional 4MATIC available on facelift models'
          ],
          de: [
            'Echter Mercedes-2.1L-Diesel für 300.000+ km ausgelegt',
            'Souveräne 300 Nm sorgen für starken Autobahn-Durchzug',
            'Sparsame 4,7–5,5 L/100km Praxisverbrauch (~980 km)',
            'Höhere 1.500 kg Anhängelast als die 1.5L-Diesel',
            'Optional als 4MATIC mit extra Winter-Traktion'
          ],
          ru: [
            'Фирменный дизель Mercedes 2.1 л с ресурсом 300 000+ км',
            'Мощные 300 Н·м обеспечивают уверенные обгоны',
            'Низкий реальный расход 4,7–5,5 л (~980 км на баке)',
            'Буксировка до 1 500 кг против 1 200 кг у 1.5L',
            'Опционально доступен полный привод 4MATIC'
          ]
        },
        notableNegatives: {
          en: [
            'Higher 2.1L German displacement tax than 1.5L OM607',
            'Coolant flange & water pump leaks are known OM651 checks',
            'Audible diesel clatter under cold acceleration',
            'Heavy cast-iron block makes front nose slightly firmer',
            'Short city trips still risk DPF and EGR clogging'
          ],
          de: [
            'Höhere 2,1L-Hubraumsteuer als beim 1.5L-OM607',
            'Kühlwasserflansch & Wasserpumpe sind typische OM651-Punkte',
            'Hörbares Diesel-Geräusch beim kalten Beschleunigen',
            'Schwererer Block lässt die Vorderachse etwas straffer wirken',
            'Kurzstrecken belasten DPF und AGR-Ventil weiterhin'
          ],
          ru: [
            'Выше налог за объём 2.1 л по сравнению с 1.5L OM607',
            'Фланец охлаждения и помпа — типовые проверки OM651',
            'Заметный дизельный рокот при разгоне на холодную',
            'Более тяжёлый мотор загружает переднюю ось',
            'Короткие поездки по-прежнему вредят DPF и EGR'
          ]
        },
        specOverrides: {
          engineName: { en: '2.1L I4 Turbo Diesel (OM651)', de: '2.1L Reihenvierzylinder Diesel (OM651)', ru: '2.1L R4 Турбодизель (OM651)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '9.3 s',
          topSpeed: '210 km/h',
          peakTorque: '300 Nm @ 1,400 rpm',
          passingPunch: { en: 'Strong 300 Nm Autobahn Pull', de: 'Kräftige 300 Nm Durchzug', ru: 'Уверенная тяга 300 Н·м' },
          realWorldFuel: '4.7–5.5 L/100km',
          tankRange: '50 L (~980 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.3,
            badges: { en: ['300 Nm OM651 Core', 'Check Coolant Flange'], de: ['300 Nm OM651', 'Kühlflansch prüfen'], ru: ['Ресурсный OM651', 'Фланец ОЖ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'OM651 DE22 LA red. · 2,143 cc' },
                  { k: 'output', v: { en: '100 kW (136 HP)', de: '100 kW (136 PS)', ru: '100 кВт (136 л.с.)' } }
                ],
                note: {
                  en: 'Transverse-mounted Mercedes 2.1L cast-iron diesel tuned conservatively to 300 Nm — legendary longevity on Autobahn commutes.',
                  de: 'Quereingebauter Mercedes-2.1L-Graugussdiesel mit schonenden 300 Nm — legendärer Dauerläufer für Langstrecken.',
                  ru: 'Поперечный чугунный дизель Mercedes 2.1 л с щадящей настройкой 300 Н·м — знаменитый ресурс на трассе.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'High-Mileage Mercedes 2.1L Diesel — Built for Effortless Autobahn Miles',
                strengths: [
                  'Cast-iron OM651 block detuned to 136 HP / 300 Nm comfortably exceeds 300,000–400,000 km.',
                  'Strong overtaking flexibility while sipping under 5.5 L/100km at European highway speeds.'
                ],
                watchouts: [
                  'Plastic coolant flange and vacuum-switched water pump can weep coolant after 100,000 km.',
                  'Cold-start chain tensioner rattle (1–2 seconds) should be monitored closely.'
                ],
                beforeYouBuy: [
                  'Check around the plastic coolant flange and water pump for dried pink/blue residue.',
                  'Start completely cold and listen for prolonged timing-chain rattle.',
                  'Confirm Euro 6 emissions software updates and clean DPF regeneration history.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10k–15k km oil & fuel filter service', cost: '€260–€370', ifIgnored: 'Injector/chain wear', damageCost: '€1,400+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Coolant flange inspection & brake fluid', cost: '€220–€340', ifIgnored: 'Hidden coolant leak', damageCost: '€900–€1,600' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Water pump & plastic coolant flange upgrade', cost: '€480–€780', ifIgnored: 'Overheating damage', damageCost: '€2,200+' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch/DMF check & EGR cleaning', cost: '€950–€1,550', ifIgnored: 'Judder or limp mode', damageCost: '€2,000+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'DPF ash cleaning & NOx/pressure sensor', cost: '€580–€980', ifIgnored: 'MOT emissions failure', damageCost: '€1,900–€2,800' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain tensioner & injector seal test', cost: '€1,100–€1,850', ifIgnored: 'Chain jump or blow-by', damageCost: '€3,800–€5,800' }
                ]
              },
              de: {
                headline: 'Dauerläufer-Mercedes-2.1L — gebaut für entspannte Langstrecken-Kilometer',
                strengths: [
                  'Grauguss-OM651 mit schonenden 136 PS / 300 Nm erreicht häufig 300.000–400.000 km.',
                  'Souveräner Autobahn-Durchzug bei unter 5,5 L/100km Praxisverbrauch.'
                ],
                watchouts: [
                  'Kunststoff-Kühlwasserflansch und Wasserpumpe neigen ab ca. 100 Tkm zu Undichtigkeiten.',
                  'Kaltstart-Kettenrasseln (länger als 1–2 Sek.) aufmerksam prüfen.'
                ],
                beforeYouBuy: [
                  'Bereich um Kühlwasserflansch und Wasserpumpe auf getrocknete Frostschutz-Spuren prüfen.',
                  'Komplett kalt starten und auf anhaltendes Rasseln des Kettenspanners achten.',
                  'Lückenlose Ölwechsel und saubere DPF-Regeneration bestätigen lassen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Öl- & Kraftstofffilter-Service', cost: '260–370 €', ifIgnored: 'Ketten-/Injektor-Verschleiß', damageCost: '1.400 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Kühlflansch-Check & Bremsflüssigkeit', cost: '220–340 €', ifIgnored: 'Schleichender Wasserverlust', damageCost: '900–1.600 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Wasserpumpe & Kühlwasserflansch erneuern', cost: '480–780 €', ifIgnored: 'Überhitzungsschaden', damageCost: '2.200 €+' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung/ZMS & AGR-Reinigung', cost: '950–1.550 €', ifIgnored: 'Ruckeln oder Notlauf', damageCost: '2.000 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'DPF-Reinigung & Differenzdrucksensor', cost: '580–980 €', ifIgnored: 'HU/AU nicht bestanden', damageCost: '1.900–2.800 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Kettenspanner & Injektor-Dichtungen', cost: '1.100–1.850 €', ifIgnored: 'Steuerzeiten-Sprung', damageCost: '3.800–5.800 €' }
                ]
              },
              ru: {
                headline: 'Выносливый Mercedes 2.1 л — создан для долгих трассовых пробегов',
                strengths: [
                  'Чугунный OM651 на 136 л.с. / 300 Н·м уверенно проходит 300 000–400 000 км.',
                  'Отличная тяга на обгонах при расходе до 5,5 л/100 км.'
                ],
                watchouts: [
                  'Пластиковый фланец охлаждения и помпа могут потечь после 100 тыс. км.',
                  'Долгий стук цепи при холодном запуске требует проверки натяжителя.'
                ],
                beforeYouBuy: [
                  'Осмотрите пластиковый фланец ОЖ и помпу на следы высохшего антифриза.',
                  'Послушайте полностью холодный запуск — не должно быть долгого звона цепи.',
                  'Убедитесь в чистоте истории обслуживания и регенераций DPF.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла и топливного фильтра', cost: '€260–370', ifIgnored: 'Износ цепи/форсунок', damageCost: '€1 400+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Осмотр фланца ОЖ и тормозная жидкость', cost: '€220–340', ifIgnored: 'Скрытая течь антифриза', damageCost: '€900–1 600' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Помпа и фланец системы охлаждения', cost: '€480–780', ifIgnored: 'Перегрев', damageCost: '€2 200+' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление/ДММ и чистка EGR', cost: '€950–1 550', ifIgnored: 'Рывки или аварийный режим', damageCost: '€2 000+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Чистка DPF и датчик давления', cost: '€580–980', ifIgnored: 'Провал техосмотра', damageCost: '€1 900–2 800' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Натяжитель цепи и шайбы форсунок', cost: '€1 100–1 850', ifIgnored: 'Перескок цепи', damageCost: '€3 800–5 800' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.9, badges: { en: ['Robust 6-MT'], de: ['Robuste 6-Gang'], ru: ['Надёжная 6-МКПП'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized MFA'], de: ['Verzinkter Aufbau'], ru: ['Оцинкованный кузов'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MFA Bus'], de: ['Reifes Bordnetz'], ru: ['Зрелая электрика'] } },
          rideNoiseComfort: { score: 6.7, badges: { en: ['Audible Diesel Cold'], de: ['Kalt hörbar'], ru: ['Шумноват на холодную'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Turbine Vents'], de: ['Turbinendüsen'], ru: ['Дефлекторы-турбины'] } },
          visibilityManeuverability: { score: 6.5, badges: { en: ['Thick C-Pillars'], de: ['Breite C-Säulen'], ru: ['Широкие стойки'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 6.3, badges: { en: ['Cozy Rear Headroom'], de: ['Knappe Kopffreiheit'], ru: ['Тесно над головой'] } },
          interiorBootSpace: { score: 6.0, badges: { en: ['341L Boot'], de: ['341L Kofferraum'], ru: ['Багажник 341 л'] } },
          payloadTowing: { score: 7.7, badges: { en: ['1,500 kg Braked'], de: ['1.500 kg Zuglast'], ru: ['Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 6.7, badges: { en: ['9.3s 0–100 km/h'], de: ['9,3s 0–100 km/h'], ru: ['9,3с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 7.6, badges: { en: ['300 Nm @ 1,400'], de: ['300 Nm ab 1.400'], ru: ['300 Н·м с 1 400'] } },
          handlingAgility: { score: 7.3, badges: { en: ['Planted Highway'], de: ['Satt auf Autobahn'], ru: ['Устойчивый на трассе'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.5m'], de: ['4× Scheiben · ~35,5m'], ru: ['4× диски · ~35,5м'] } },
          efficiencyFuel: { score: 8.5, badges: { en: ['4.7–5.5 L/100km'], de: ['4,7–5,5 L/100km'], ru: ['4,7–5,5 л/100 км'] } },
          taxInsuranceNorm: { score: 6.8, badges: { en: ['Euro 6 · 2.1L Tax'], de: ['Euro 6 · 2,1L Steuer'], ru: ['Euro 6 · Налог 2.1 л'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['Proven OM651 Parts'], de: ['OM651-Teilemarkt'], ru: ['Доступный OM651'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: { en: 'Fuel filter & glow plug check', de: 'Kraftstofffilter & Glühkerzen prüfen', ru: 'Топливный фильтр и свечи накала' },
                  cost: '€210–€310'
                },
                {
                  when: { en: '100,000 km / 5 yrs', de: '100.000 km / 5 Jahre', ru: '100 000 км / 5 лет' },
                  action: { en: 'Coolant flush & drive belt/pulley check', de: 'Kühlmittel & Keilrippenriemen prüfen', ru: 'Антифриз и осмотр приводного ремня' },
                  cost: '€260–€390'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: { en: 'Water pump & plastic coolant flange', de: 'Wasserpumpe & Kühlwasserflansch', ru: 'Водяная помпа и фланец охлаждения' },
                  cost: '€480–€780',
                  risk: { en: 'Overheating or hidden coolant loss', de: 'Überhitzung oder Wasserverlust', ru: 'Перегрев или утечка антифриза' },
                  damage: '€2,200+'
                },
                {
                  when: { en: '150,000–220,000 km', de: '150.000–220.000 km', ru: '150–220 тыс. км' },
                  action: { en: 'DPF ash cleaning & differential sensor', de: 'DPF-Reinigung & Differenzdrucksensor', ru: 'Чистка DPF и датчик перепада давления' },
                  cost: '€580–€980',
                  risk: { en: 'Limp mode & emissions failure', de: 'Notlauf & AU-Mangel', ru: 'Аварийный режим и провал ТО' },
                  damage: '€1,900–€2,800'
                }
              ]
            }
          },
          depreciationResale: { score: 8.7, badges: { en: ['Strong Diesel Resale'], de: ['Starker Restwert'], ru: ['Высокий спрос'] } }
        }
      },
      {
        id: 'a220-d-2.1-om651',
        defaultGearboxId: '7g-dct',
        gearboxes: [
          { id: '7g-dct', isDefault: true }
        ],
        buyerFitGroup: 'om651-diesel',
        dossierGroup: 'w176-chassis',
        fuelType: 'diesel',
        hp: 177,
        drivetrain: 'FWD',
        engineBadge: 'A 220 d • 177 HP',
        engineSubLabel: {
          en: '2.1L Diesel OM651 (09/2012–05/2018 · 170/177 HP) • 7G-DCT • 350 Nm',
          de: '2.1L Diesel OM651 (09/2012–05/2018 · 170/177 PS) • 7G-DCT • 350 Nm',
          ru: '2.1L Дизель OM651 (09/2012–05/2018 · 170/177 л.с.) • 7G-DCT • 350 Н·м'
        },
        originalMsrp: { en: '€34,600 New', de: '34.600 € Neu', ru: '€34 600 новый' },
        estUsedPrice: '€16,400',
        perkLabel: { en: 'Flagship Diesel • 350 Nm + 7G-DCT', de: 'Top-Diesel • 350 Nm + 7G-DCT', ru: 'Флагман-дизель • 350 Н·м + 7G-DCT' },
        remarkablePositives: {
          en: [
            'Strong 177 HP & 350 Nm deliver effortless 7.5 s sprint',
            'Fast-shifting 7G-DCT wet dual-clutch fitted as standard',
            'Real-world 4.9–5.7 L/100km economy with 940+ km range',
            'Built for high-speed German Autobahn cruising (224 km/h)',
            'Optional 4MATIC all-wheel drive available on facelift cars'
          ],
          de: [
            'Starke 177 PS & 350 Nm sprinten mühelos in 7,5 s',
            'Schnelles 7G-DCT Nass-Doppelkupplungsgetriebe ab Werk',
            'Praxisnahe 4,9–5,7 L/100km bei über 940 km Reichweite',
            'Souveränes Autobahn-Reisetempo bis 224 km/h',
            'Optional mit 4MATIC-Allrad für volle Traktion'
          ],
          ru: [
            '177 л.с. и 350 Н·м разгоняют до 100 км/ч за 7,5 с',
            'Мокрый робот 7G-DCT входит в базовое оснащение',
            'Реальный расход 4,9–5,7 л и запас хода более 940 км',
            'Отличный крейсер для автобанов до 224 км/ч',
            'Опционально доступен полный привод 4MATIC'
          ]
        },
        notableNegatives: {
          en: [
            'Higher 2.1L diesel tax and insurance than A 180 d',
            'Mandatory 7G-DCT fluid & dual-filter service every 100k km',
            'Coolant flange & water pump leaks remain OM651 checks',
            'Firm suspension over broken city pavement',
            'Compact 341 L boot and tight rear headroom'
          ],
          de: [
            'Höhere 2,1L-Steuer und Versicherung als A 180 d',
            '7G-DCT Öl- und Doppelfilter-Service alle 100 Tkm Pflicht',
            'Kühlwasserflansch & Wasserpumpe bleiben OM651-Prüfpunkte',
            'Straffes Fahrwerk über schlechte Stadtstraßen',
            'Kleiner 341-L-Kofferraum und knappe Kopffreiheit'
          ],
          ru: [
            'Выше налог и страховка за 2.1 л, чем у A 180 d',
            'Обязательна замена масла и 2 фильтров 7G-DCT каждые 100к',
            'Фланец ОЖ и помпа остаются типовой проверкой OM651',
            'Плотная подвеска на разбитом городском асфальте',
            'Небольшой багажник 341 л и низкий потолок сзади'
          ]
        },
        specOverrides: {
          engineName: { en: '2.1L I4 Turbo Diesel (OM651)', de: '2.1L Reihenvierzylinder Diesel (OM651)', ru: '2.1L R4 Турбодизель (OM651)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@dsg7Wet',
          clutchDmf: '@dualClutchWet',
          towingBraked: '1,500 kg',
          sprint0100: '7.5 s',
          topSpeed: '224 km/h',
          peakTorque: '350 Nm @ 1,400 rpm',
          passingPunch: { en: 'Effortless 350 Nm Diesel Surge', de: 'Souveräne 350 Nm Diesel-Power', ru: 'Мощная тяга 350 Н·м' },
          realWorldFuel: '4.9–5.7 L/100km',
          tankRange: '50 L (~945 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierModHigh',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh'
        },
        subStats: {
          powertrainDurability: {
            score: 8.2,
            badges: { en: ['350 Nm OM651 Core', 'Check Coolant Flange'], de: ['350 Nm OM651', 'Kühlflansch prüfen'], ru: ['Тяговитый OM651', 'Фланец ОЖ'] },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'engineCode', v: 'OM651 DE22 LA · 2,143 cc' },
                  { k: 'output', v: { en: '130 kW (177 HP)', de: '130 kW (177 PS)', ru: '130 кВт (177 л.с.)' } }
                ],
                note: {
                  en: 'Pre-facelift delivered 170 HP; facelift (09/2015+) bumped output to 177 HP with smooth standard 7G-DCT.',
                  de: 'Vorfacelift mit 170 PS; ab Facelift (09/2015+) 177 PS mit serienmäßigem 7G-DCT.',
                  ru: 'Дорестайлинг выдавал 170 л.с., рестайлинг (с 09/2015) — 177 л.с. со стандартным 7G-DCT.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Fast Long-Range Mercedes Diesel — 350 Nm Punch Meets Proven OM651 Toughness',
                strengths: [
                  'Combines GTD-rivalling 7.5 s acceleration with real-world 4.9–5.7 L/100km economy.',
                  'Proven cast-iron OM651 engine easily clears 280,000+ km with timely oil and coolant maintenance.'
                ],
                watchouts: [
                  'Coolant flange and water pump are known seepage spots past 90,000–130,000 km.',
                  'Keep 7G-DCT fluid and both filters strictly serviced every 100,000 km.'
                ],
                beforeYouBuy: [
                  'Verify documented 7G-DCT fluid and dual-filter service receipts.',
                  'Inspect plastic coolant flange and water pump for dried coolant crust.',
                  'Test cold-start timing chain noise and smooth D-to-R engagement.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: '10k–15k km oil & fuel filter service', cost: '€270–€380', ifIgnored: 'Chain/injector wear', damageCost: '€1,500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Coolant flange check & brake fluid flush', cost: '€240–€360', ifIgnored: 'Hidden coolant leak', damageCost: '€1,000–€1,700' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: '7G-DCT fluid/filters & water pump/flange', cost: '€880–€1,280', ifIgnored: 'Clutch judder or overheating', damageCost: '€2,800–€4,200' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'EGR cleaning & front brake discs/pads', cost: '€650–€1,050', ifIgnored: 'Limp mode or brake fade', damageCost: '€1,900+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'DPF ash cleaning & differential sensor', cost: '€580–€980', ifIgnored: 'MOT emissions failure', damageCost: '€2,000–€2,900' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain tensioner & injector seal test', cost: '€1,200–€1,950', ifIgnored: 'Chain jump or blow-by', damageCost: '€4,000–€6,000' }
                ]
              },
              de: {
                headline: 'Schneller Langstrecken-Diesel — 350 Nm treffen auf robusten OM651',
                strengths: [
                  'Verbindet starke 7,5 s Sprintzeit mit realen 4,9–5,7 L/100km Verbrauch.',
                  'Grauguss-OM651 erreicht bei sauberer Pflege problemlos 280.000+ km.'
                ],
                watchouts: [
                  'Kühlwasserflansch und Wasserpumpe neigen ab 90–130 Tkm zu Undichtigkeiten.',
                  '7G-DCT-Öl samt beider Filter strikt alle 100.000 km wechseln.'
                ],
                beforeYouBuy: [
                  'Nachweise über 7G-DCT-Ölservice inklusive Doppelfilter zeigen lassen.',
                  'Kühlwasserflansch und Wasserpumpe auf getrocknete Frostschutz-Spuren prüfen.',
                  'Kaltstart-Kettenlauf und sanftes Einlegen von D/R testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Öl- & Kraftstofffilter-Service', cost: '270–380 €', ifIgnored: 'Ketten-/Injektor-Verschleiß', damageCost: '1.500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Kühlflansch-Check & Bremsflüssigkeit', cost: '240–360 €', ifIgnored: 'Wasserverlust', damageCost: '1.000–1.700 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: '7G-DCT Öl/Filter & Wasserpumpe/Flansch', cost: '880–1.280 €', ifIgnored: 'Ruckeln oder Überhitzung', damageCost: '2.800–4.200 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'AGR-Reinigung & Bremse vorn', cost: '650–1.050 €', ifIgnored: 'Notlauf oder Fading', damageCost: '1.900 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'DPF-Reinigung & Differenzdrucksensor', cost: '580–980 €', ifIgnored: 'HU/AU-Mangel', damageCost: '2.000–2.900 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Kettenspanner & Injektor-Dichtungen', cost: '1.200–1.950 €', ifIgnored: 'Steuerzeiten-Sprung', damageCost: '4.000–6.000 €' }
                ]
              },
              ru: {
                headline: 'Быстрый трассовый дизель — 350 Н·м и знаменитая выносливость OM651',
                strengths: [
                  'Сочетает разгон 7,5 с до 100 км/ч с расходом 4,9–5,7 л/100 км.',
                  'Чугунный OM651 спокойно проходит 280 000+ км при должном уходе.'
                ],
                watchouts: [
                  'Фланец ОЖ и помпа могут подтекать после 90–130 тыс. км.',
                  'Меняйте масло и 2 фильтра 7G-DCT строго каждые 100 000 км.'
                ],
                beforeYouBuy: [
                  'Проверьте чеки о замене масла и обоих фильтров в коробке 7G-DCT.',
                  'Осмотрите фланец ОЖ и помпу на следы высохшего антифриза.',
                  'Послушайте холодный пуск и проверьте плавность D/R.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла и топливного фильтра', cost: '€270–380', ifIgnored: 'Износ цепи/форсунок', damageCost: '€1 500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Осмотр фланца ОЖ и тормозная жидкость', cost: '€240–360', ifIgnored: 'Течь антифриза', damageCost: '€1 000–1 700' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Масло/фильтры 7G-DCT и помпа/фланец', cost: '€880–1 280', ifIgnored: 'Рывки или перегрев', damageCost: '€2 800–4 200' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Чистка EGR и передние тормоза', cost: '€650–1 050', ifIgnored: 'Аварийный режим', damageCost: '€1 900+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Чистка DPF и датчик давления', cost: '€580–980', ifIgnored: 'Провал ТО', damageCost: '€2 000–2 900' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Натяжитель цепи и шайбы форсунок', cost: '€1 200–1 950', ifIgnored: 'Перескок цепи', damageCost: '€4 000–6 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 7.7, badges: { en: ['Wet 7G-DCT'], de: ['Nasses 7G-DCT'], ru: ['Мокрый 7G-DCT'] } },
          buildQualityRust: { score: 7.7, badges: { en: ['Galvanized MFA'], de: ['Verzinkter Aufbau'], ru: ['Оцинкованный кузов'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Mature MFA Bus'], de: ['Reifes Bordnetz'], ru: ['Зрелая электрика'] } },
          rideNoiseComfort: { score: 6.7, badges: { en: ['Audible Diesel Cold'], de: ['Kalt hörbar'], ru: ['Шумноват на холодную'] } },
          interiorQualityFeatures: { score: 7.6, badges: { en: ['Turbine Vents'], de: ['Turbinendüsen'], ru: ['Дефлекторы-турбины'] } },
          visibilityManeuverability: { score: 6.5, badges: { en: ['Thick C-Pillars'], de: ['Breite C-Säulen'], ru: ['Широкие стойки'] } },
          safetyProtection: { score: 7.8, badges: { en: ['5★ Euro NCAP'], de: ['5★ Euro NCAP'], ru: ['5★ Euro NCAP'] } },
          passengerSpaceErgonomics: { score: 6.3, badges: { en: ['Cozy Rear Headroom'], de: ['Knappe Kopffreiheit'], ru: ['Тесно над головой'] } },
          interiorBootSpace: { score: 6.0, badges: { en: ['341L Boot'], de: ['341L Kofferraum'], ru: ['Багажник 341 л'] } },
          payloadTowing: { score: 7.7, badges: { en: ['1,500 kg Braked'], de: ['1.500 kg Zuglast'], ru: ['Прицеп 1 500 кг'] } },
          accelerationOvertaking: { score: 8.0, badges: { en: ['7.5s 0–100 km/h'], de: ['7,5s 0–100 km/h'], ru: ['7,5с до 100 км/ч'] } },
          midRangeTorquePassing: { score: 8.4, badges: { en: ['350 Nm @ 1,400'], de: ['350 Nm ab 1.400'], ru: ['350 Н·м с 1 400'] } },
          handlingAgility: { score: 7.5, badges: { en: ['Planted Highway'], de: ['Satt auf Autobahn'], ru: ['Устойчивый на трассе'] } },
          brakingPerformance: { score: 7.9, badges: { en: ['4× Discs · ~35.2m'], de: ['4× Scheiben · ~35,2m'], ru: ['4× диски · ~35,2м'] } },
          efficiencyFuel: { score: 8.3, badges: { en: ['4.9–5.7 L/100km'], de: ['4,9–5,7 L/100km'], ru: ['4,9–5,7 л/100 км'] } },
          taxInsuranceNorm: { score: 6.5, badges: { en: ['Euro 6 · 2.1L Tax'], de: ['Euro 6 · 2,1L Steuer'], ru: ['Euro 6 · Налог 2.1 л'] } },
          maintenanceRepairCosts: {
            score: 7.1,
            badges: { en: ['7G-DCT + OM651'], de: ['7G-DCT + OM651'], ru: ['7G-DCT + OM651'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '100,000 km / 5 yrs', de: '100.000 km / 5 Jahre', ru: '100 000 км / 5 лет' },
                  action: { en: '7G-DCT fluid & dual-filter service', de: '7G-DCT Getriebeöl- & Doppelfilter-Service', ru: 'Замена масла и двух фильтров 7G-DCT' },
                  cost: '€420–€580'
                },
                {
                  when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
                  action: { en: 'Fuel filter & glow plug check', de: 'Kraftstofffilter & Glühkerzen prüfen', ru: 'Топливный фильтр и свечи накала' },
                  cost: '€210–€310'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: { en: 'Water pump & plastic coolant flange', de: 'Wasserpumpe & Kühlwasserflansch', ru: 'Водяная помпа и фланец охлаждения' },
                  cost: '€480–€780',
                  risk: { en: 'Overheating or hidden coolant loss', de: 'Überhitzung oder Wasserverlust', ru: 'Перегрев или утечка антифриза' },
                  damage: '€2,200+'
                },
                {
                  when: { en: '150,000–220,000 km', de: '150.000–220.000 km', ru: '150–220 тыс. км' },
                  action: { en: 'DPF ash cleaning & differential sensor', de: 'DPF-Reinigung & Differenzdrucksensor', ru: 'Чистка DPF и датчик перепада давления' },
                  cost: '€580–€980',
                  risk: { en: 'Limp mode & emissions failure', de: 'Notlauf & AU-Mangel', ru: 'Аварийный режим и провал ТО' },
                  damage: '€1,900–€2,800'
                }
              ]
            }
          },
          depreciationResale: { score: 8.8, badges: { en: ['Strong Top Diesel'], de: ['Beliebter Top-Diesel'], ru: ['Спрос на топ-дизель'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Kosmosschwarz Metallic', code: '191', hex: '#121418', glow: 'rgba(60, 68, 82, 0.22)', isDefault: true },
    { name: 'Polarweiß', code: '149', hex: '#f2f3f0', glow: 'rgba(242, 243, 240, 0.16)' },
    { name: 'Nachtschwarz', code: '696', hex: '#0d0e11', glow: 'rgba(45, 50, 60, 0.2)' },
    { name: 'Polarsilber Metallic', code: '761', hex: '#b8bfc7', glow: 'rgba(184, 191, 199, 0.18)' },
    { name: 'Mountaingrau Metallic', code: '787', hex: '#5a6168', glow: 'rgba(90, 97, 104, 0.2)' },
    { name: 'Jupiterrot', code: '589', hex: '#b31f24', glow: 'rgba(179, 31, 36, 0.22)' },
    { name: 'Südseeblau Metallic', code: '162', hex: '#1e6e9c', glow: 'rgba(30, 110, 156, 0.22)' },
    { name: 'Cavansitblau Metallic', code: '890', hex: '#1c2f4f', glow: 'rgba(28, 47, 79, 0.22)' },
    { name: 'Elbaitgrün Metallic', code: '175', hex: '#7ba62a', glow: 'rgba(123, 166, 42, 0.22)' },
    { name: 'Orientbraun Metallic', code: '990', hex: '#4a3529', glow: 'rgba(74, 53, 41, 0.2)' }
  ],
  engineDates: {
    'a160-1.6-m270': '09/2015–05/2018',
    'a180-1.6-m270': '09/2012–05/2018',
    'a200-1.6-m270': '09/2012–05/2018',
    'a220-2.0-m270-4matic': '05/2014–05/2018',
    'a250-2.0-m270': '09/2012–05/2018',
    'a160-d-1.5-om607': '09/2013–05/2018',
    'a180-d-1.5-om607': '09/2012–05/2018',
    'a200-d-2.1-om651': '09/2012–05/2018',
    'a220-d-2.1-om651': '09/2012–05/2018'
  },
  inDepth: {
    defaultEngineId: 'a180-1.6-m270',
    defaultGroupKey: 'm270-petrol',
    verdict: {
      en: 'The third-generation Mercedes-Benz A-Class (W176) completely transformed the badge from a tall city box into a **sleek, low-slung premium hatchback** that rivalled the VW Golf VII and Audi A3 (8V). The **2015 facelift (MoPf)** sharpened LED headlights, upgraded switchgear, and introduced optional CarPlay/Android Auto — making **Urban** trim in clean OEM paint the standout everyday sweet spot.\n\nPracticality trails mainstream rivals: its **341 L boot**, thick C-pillars, and firm ride (especially on run-flats) demand honest compromise. Choose an **A 180 or A 200** for balanced urban agility, an **A 180 d** for unbeatable fuel economy, or an **A 200 d / A 220 d** if you want authentic 2.1L Mercedes diesel longevity on the Autobahn.',
      de: 'Mit der dritten Generation (W176) verwandelte Mercedes-Benz die A-Klasse vom hohen Stadtvan in einen **flachen, sportlichen Premium-Kompaktwagen** auf Augenhöhe mit VW Golf VII und Audi A3 (8V). Das **Facelift 2015 (MoPf)** schärfte LED-Optik, Haptik sowie Infotainment (optional mit CarPlay/Android Auto) und macht die Linie **Urban** zum idealen Alltags-Tipp.\n\nBei der Alltagsnutzung fordert das Design Kompromisse: **341 L Kofferraum**, breite C-Säulen und ein straffes Fahrwerk (besonders mit Runflat) liegen spürbar unter Golf-Niveau. Für den Alltag überzeugen **A 180 / A 200**, für Vielfahrer der extrem sparsame **A 180 d** oder die robusten **2,1L-OM651-Diesel (A 200 d / A 220 d)**.',
      ru: 'Третье поколение Mercedes-Benz A-Class (W176) превратило высокий городской компакт в **низкий и стильный премиум-хэтчбек**, напрямую конкурирующий с VW Golf VII и Audi A3 (8V). **Рестайлинг 2015 года (MoPf)** освежил LED-оптику, улучшил материалы и добавил CarPlay/Android Auto, сделав линию **Urban** лучшим выбором на каждый день.\n\nПо практичности модель уступает лидерам класса: **багажник 341 л**, широкие задние стойки и плотная подвеска (особенно на run-flat). Для города оптимальны **A 180 / A 200**, для экономии — **A 180 d**, а для трассы — фирменные дизели **2.1L OM651 (A 200 d / A 220 d)**.'
    },
    engineCosts: {
      'a160-1.6-m270': { group: 'm270-petrol', avgFuelL100: 6.4, fuelPrice: 1.72, tax: 108, ins: 590, service: 340 },
      'a180-1.6-m270': { group: 'm270-petrol', avgFuelL100: 6.5, fuelPrice: 1.72, tax: 112, ins: 620, service: 350 },
      'a200-1.6-m270': { group: 'm270-petrol', avgFuelL100: 6.7, fuelPrice: 1.72, tax: 118, ins: 680, service: 365 },
      'a220-2.0-m270-4matic': { group: 'm270-perf', avgFuelL100: 7.7, fuelPrice: 1.76, tax: 168, ins: 780, service: 440 },
      'a250-2.0-m270': { group: 'm270-perf', avgFuelL100: 7.5, fuelPrice: 1.78, tax: 172, ins: 860, service: 460 },
      'a160-d-1.5-om607': { group: 'om607-diesel', avgFuelL100: 4.6, fuelPrice: 1.66, tax: 142, ins: 610, service: 340 },
      'a180-d-1.5-om607': { group: 'om607-diesel', avgFuelL100: 4.7, fuelPrice: 1.66, tax: 148, ins: 640, service: 350 },
      'a200-d-2.1-om651': { group: 'om651-diesel', avgFuelL100: 5.1, fuelPrice: 1.66, tax: 238, ins: 710, service: 390 },
      'a220-d-2.1-om651': { group: 'om651-diesel', avgFuelL100: 5.3, fuelPrice: 1.66, tax: 248, ins: 780, service: 440 }
    },
    groups: {
      'm270-petrol': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Top-Tier Finish', note: 'Strong corrosion & brake results across 6–11 yr inspections.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Fault Rate', note: 'Chain-driven M270 rarely causes roadside breakdowns.' },
            { source: 'Owner Feedback', value: 'High Satisfaction', note: 'Praised for facelift design, resale value, and Urban comfort.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Starkes Ergebnis', note: 'Gute Rost- und Bremsenwerte in den Jahrgängen 2013–2018.' },
            { source: 'ADAC Pannenstatistik', value: 'Wenig Ausfälle', note: 'Ketten-M270 sorgt im Alltag selten für Pannen.' },
            { source: 'Käufer-Feedback', value: 'Hohe Zufriedenheit', note: 'Gelobt für Facelift-Optik, Wertstabilität und Urban-Linie.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Высокие баллы', note: 'Хорошие показатели по кузову и тормозам для 6–11 лет.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие поломки', note: 'Цепной M270 редко подводит на дороге.' },
            { source: 'Опрос владельцев', value: 'Высокая оценка', note: 'Хвалят дизайн рестайлинга, ликвидность и версию Urban.' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify coolant warms smoothly to 90°C (stuck thermostat is the #1 M270 issue).',
            'Check 7G-DCT fluid and dual-filter service invoice if equipped with automatic.',
            'Inspect rear coil springs and brake lines for road-salt corrosion.'
          ],
          de: [
            'Prüfen, ob die Temperatur sauber 90 °C erreicht (Thermostat ist typischer M270-Punkt).',
            'Bei Automatik den Beleg für 7G-DCT-Öl und beide Filter kontrollieren.',
            'Hintere Schraubenfedern und Bremsleitungen auf Streusalz-Rost prüfen.'
          ],
          ru: [
            'Проверьте стабильный прогрев до 90 °C (термостат — частая болячка M270).',
            'При наличии 7G-DCT проверьте счета на масло и оба фильтра.',
            'Осмотрите задние пружины и тормозные трубки на коррозию.'
          ]
        },
        savingsNote: {
          en: 'Avoids diesel DPF, EGR, and NOx hardware while keeping Euro 6 urban access secure.',
          de: 'Erspart teure DPF-, AGR- und NOx-Reparaturen bei voller Euro-6-Freiheit.',
          ru: 'Избавляет от затрат на DPF, EGR и датчики NOx.'
        },
        market: {
          supplyDemand: {
            en: 'Very broad German supply — A 180 and A 200 Urban/AMG Line sell quickly.',
            de: 'Sehr breites Angebot in Deutschland — A 180/A 200 Urban und AMG Line sind stark gefragt.',
            ru: 'Очень широкий выбор — версии A 180 и A 200 Urban быстро находят покупателей.'
          },
          sweetSpot: {
            en: '2016–2018 facelift A 180 / A 200 Urban with LED lights & <95,000 km (€13,500–€16,800).',
            de: 'Facelift 2016–2018 A 180 / A 200 Urban mit LED & unter 95 Tkm (13.500–16.800 €).',
            ru: 'Рестайлинг 2016–2018 A 180 / A 200 Urban с LED и пробегом до 95 тыс. км (€13 500–16 800).'
          },
          outlook3to5yr: {
            en: 'Firm Mercedes badge floor (~€9,500–€12,200 in 3–5 yrs) with steady private demand.',
            de: 'Stabiles Mercedes-Preisniveau (ca. 9.500–12.200 € in 3–5 J.) dank konstanter Nachfrage.',
            ru: 'Уверенное удержание цены (€9 500–12 200 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Check auxiliary battery behind passenger footwell if Eco Start/Stop refuses to engage.',
            'Test NTG infotainment Bluetooth/CarPlay stability on pre-purchase drive.'
          ],
          de: [
            'Zusatzbatterie im Beifahrerfußraum prüfen, falls Start-Stopp nicht arbeitet.',
            'Bluetooth/CarPlay-Funktion des Infotainments bei der Probefahrt testen.'
          ],
          ru: [
            'Проверьте дополнительную АКБ, если не работает Start/Stop.',
            'Протестируйте Bluetooth и CarPlay/Android Auto на тест-драйве.'
          ]
        }
      },
      'm270-perf': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Chassis', note: 'Check brakes & tyres more closely on spirited A 250 examples.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Fault Rate', note: 'Stock M270 2.0T proves reliable; tuned cars vary.' },
            { source: 'Owner Feedback', value: 'Strong Pace', note: 'Praised as a mature, fast alternative to Golf GTI.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Fahrwerk', note: 'Bei zügigen A 250 genauer auf Bremsen & Reifen achten.' },
            { source: 'ADAC Pannenstatistik', value: 'Wenig Ausfälle', note: 'Serien-M270-2.0T ist robust; Chiptuning erhöht Risiko.' },
            { source: 'Käufer-Feedback', value: 'Hoher Fahrspaß', note: 'Geschätzt als erwachsene Alternative zum Golf GTI.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкое шасси', note: 'На A 250 внимательнее проверяйте тормоза и шины.' },
            { source: 'ADAC Pannenstatistik', value: 'Надёжный мотор', note: 'Стоковый 2.0T M270 долговечен, чип-тюнинг повышает риск.' },
            { source: 'Опрос владельцев', value: 'Высокий драйв', note: 'Ценят как более строгую альтернативу Golf GTI.' }
          ]
        },
        extendedChecks: {
          en: [
            'Confirm unmodified stock ECU software — avoid aggressive Stage 1/2 remaps without receipts.',
            'Verify 7G-DCT fluid and dual-filter change plus 4MATIC rear diff oil if AWD.',
            'Inspect front perforated brake discs and inner tyre shoulders for uneven wear.'
          ],
          de: [
            'Serien-Softwarestand prüfen — unklare Tuning-Files meiden.',
            '7G-DCT-Öl inkl. Doppelfilter sowie (bei 4MATIC) Hinterachs-Öl prüfen.',
            'Gelochte Bremsscheiben vorn und innere Reifenflanken kontrollieren.'
          ],
          ru: [
            'Убедитесь в отсутствии сомнительного чип-тюнинга.',
            'Проверьте сервис 7G-DCT (2 фильтра) и масло 4MATIC при полном приводе.',
            'Осмотрите перфорированные диски и внутренние края шин.'
          ]
        },
        savingsNote: {
          en: 'Delivers 80% of A 45 pace in daily traffic at roughly half the insurance and brake upkeep cost.',
          de: 'Bietet im Alltag fast A-45-Tempo bei rund halben Kosten für Versicherung und Bremsen.',
          ru: 'Даёт большую часть динамики A 45 при вдвое более доступном содержании.'
        },
        market: {
          supplyDemand: {
            en: 'Smaller supply of clean, unmodified A 220 4MATIC & A 250 facelift cars.',
            de: 'Knappes Angebot an unverbastelten A 220 4MATIC & A 250 Facelift-Wagen.',
            ru: 'Небольшой выбор ухоженных стоковых A 220 4MATIC и A 250.'
          },
          sweetSpot: {
            en: 'Stock 2016–2018 facelift A 250 Sport / A 220 4MATIC under 100,000 km (€17,500–€21,500).',
            de: 'Seriennaher Facelift 2016–2018 A 250 / A 220 4MATIC unter 100 Tkm (17.500–21.500 €).',
            ru: 'Стоковый рестайлинг 2016–2018 до 100 тыс. км (€17 500–21 500).'
          },
          outlook3to5yr: {
            en: 'Very resilient warm-hatch value retention (~€12,800–€16,200 in 3–5 yrs).',
            de: 'Sehr stabiler Restwert für gepflegte Top-Benziner (ca. 12.800–16.200 €).',
            ru: 'Отличное сохранение стоимости (€12 800–16 200 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Listen for rear axle binding on tight parking turns on 4MATIC models.',
            'Inspect engine mounts and boost pipes for oil misting.'
          ],
          de: [
            'Bei 4MATIC in engen Parkkurven auf Verspannungen der Hinterachse achten.',
            'Motorlager und Ladeluftschläuche auf Ölnebel prüfen.'
          ],
          ru: [
            'На 4MATIC проверьте отсутствие рывков в крутых поворотах на парковке.',
            'Осмотрите опоры двигателя и патрубки наддува.'
          ]
        }
      },
      'om607-diesel': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Durable Commuter', note: 'Clean long-term mechanical reliability with low repair bills.' },
            { source: 'ADAC Pannenstatistik', value: 'Very Reliable', note: 'Late-series 1.5L diesel rarely strands owners.' },
            { source: 'Owner Feedback', value: '4.6 L/100km Avg', note: 'Praised for 1,000+ km tank range and low tax.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solider Pendler', note: 'Unauffällige Dauerhaltbarkeit und geringe Reparaturkosten.' },
            { source: 'ADAC Pannenstatistik', value: 'Sehr zuverlässig', note: 'Später 1.5L-Diesel fällt äußerst selten aus.' },
            { source: 'Käufer-Feedback', value: '4,6 L/100km Ø', note: 'Gelobt für 1.000+ km Reichweite und günstige Steuer.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Надёжный мотор', note: 'Хорошие показатели на длинных пробегах.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие отказы', note: 'Поздний дизель 1.5L крайне редко подводит.' },
            { source: 'Опрос владельцев', value: '4,6 л расход', note: 'Хвалят за запас хода 1 000+ км и низкий налог.' }
          ]
        },
        extendedChecks: {
          en: [
            'Timing belt + water pump invoice is mandatory on cars past 100,000 km or 6 years.',
            'Check EGR valve cleanliness and DPF regeneration status on diagnostic check.',
            'Confirm smooth cold start with zero glow-plug warning lights.'
          ],
          de: [
            'Zahnriemen- und Wasserpumpen-Beleg ist ab 100 Tkm oder 6 Jahren Pflicht.',
            'AGR-Verschmutzung und DPF-Beladung bei der Besichtigung prüfen.',
            'Kaltstart ohne Glühkerzen-Warnleuchte testen.'
          ],
          ru: [
            'На пробеге от 100 тыс. км или возрасте от 6 лет обязателен чек на ГРМ и помпу.',
            'Проверьте чистоту EGR и состояние сажевого фильтра DPF.',
            'Оцените холодный пуск без ошибок по свечам накала.'
          ]
        },
        savingsNote: {
          en: 'Lowest total cost per kilometre in the W176 lineup if you drive 18,000+ km/year.',
          de: 'Günstigste Kilometerkosten im gesamten W176-Angebot ab ca. 18.000 km/Jahr.',
          ru: 'Минимальная стоимость километра в линейке W176 при пробегах от 18 000 км/год.'
        },
        market: {
          supplyDemand: {
            en: 'Large supply of former lease and commuter A 180 d hatchbacks.',
            de: 'Großes Angebot ehemaliger Pendler- und Leasingfahrzeuge (vor allem A 180 d).',
            ru: 'Большой выбор бывших корпоративных и трассовых A 180 d.'
          },
          sweetSpot: {
            en: '2016–2018 facelift A 180 d Urban with fresh timing belt (<120,000 km, €11,500–€14,200).',
            de: 'Facelift 2016–2018 A 180 d Urban mit gemachtem Zahnriemen (11.500–14.200 €).',
            ru: 'Рестайлинг 2016–2018 A 180 d Urban со свежим ГРМ (€11 500–14 200).'
          },
          outlook3to5yr: {
            en: 'Gradual diesel depreciation (~€7,800–€10,200 in 3–5 yrs) backed by low fuel cost.',
            de: 'Moderater Wertverlust (ca. 7.800–10.200 € in 3–5 J.) dank Sparpotenzial.',
            ru: 'Плавная потеря цены (€7 800–10 200 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Avoid cars with unverified odometer history on ex-fleet diesels.',
            'Inspect rear springs and brake lines for winter salt wear.'
          ],
          de: [
            'Bei Ex-Flottenfahrzeugen Service- und Kilometer-Historie genau prüfen.',
            'Hintere Federn und Bremsleitungen auf Winter-Korrosion kontrollieren.'
          ],
          ru: [
            'У бывших корпоративных машин тщательно сверяйте историю пробега.',
            'Проверьте задние пружины и тормозные трубки на коррозию.'
          ]
        }
      },
      'om651-diesel': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Autobahn Tough', note: 'Strong drivetrain resilience on high-mileage EU examples.' },
            { source: 'ADAC Pannenstatistik', value: 'Dependable', note: 'Late-series OM651 avoids early injector recall headaches.' },
            { source: 'Owner Feedback', value: '300k+ km Proven', note: 'Favoured by long-distance German drivers.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Autobahn-Fest', note: 'Hohe Standfestigkeit auch bei hohen Laufleistungen.' },
            { source: 'ADAC Pannenstatistik', value: 'Zuverlässig', note: 'Späte OM651 vermeiden die frühen Injektor-Probleme.' },
            { source: 'Käufer-Feedback', value: '300 Tkm+ erprobt', note: 'Beliebt bei deutschen Vielfahrern.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Трассовый ресурс', note: 'Высокая выносливость на больших пробегах.' },
            { source: 'ADAC Pannenstatistik', value: 'Надёжный', note: 'Поздний OM651 избавлен от ранних проблем с форсунками.' },
            { source: 'Опрос владельцев', value: '300+ тыс. км', note: 'Выбор немецких водителей для дальних поездок.' }
          ]
        },
        extendedChecks: {
          en: [
            'Inspect plastic coolant flange and water pump for pink/blue dried residue.',
            'Listen dead cold for timing chain tensioner rattle lasting more than 2 seconds.',
            'Confirm 7G-DCT fluid & dual-filter service invoice on A 220 d and automatic A 200 d.'
          ],
          de: [
            'Kühlwasserflansch und Wasserpumpe auf eingetrocknete Kühlmittel-Spuren prüfen.',
            'Kaltstart auf Kettenrasseln länger als 2 Sekunden kontrollieren.',
            'Bei A 220 d und Automatik den Beleg für 7G-DCT-Öl/Filter prüfen.'
          ],
          ru: [
            'Осмотрите пластиковый фланец ОЖ и помпу на следы антифриза.',
            'При холодном пуске проверьте отсутствие долгого стука цепи.',
            'На A 220 d и автоматах проверьте замену масла и 2 фильтров 7G-DCT.'
          ]
        },
        savingsNote: {
          en: 'Costs slightly more in tax than 1.5L OM607, but rewards highway drivers with timing chain durability and 350 Nm.',
          de: 'Etwas höhere Steuer als 1.5L OM607, belohnt Vielfahrer aber mit Ketten-Laufleistung und 350 Nm.',
          ru: 'Чуть выше налог, чем у 1.5L, но даёт цепной ресурс и до 350 Н·м.'
        },
        market: {
          supplyDemand: {
            en: 'Healthy demand for clean, low-mileage facelift A 200 d / A 220 d Urban & AMG Line.',
            de: 'Gute Nachfrage nach gepflegten Facelift A 200 d / A 220 d.',
            ru: 'Стабильный спрос на ухоженные рестайлинговые A 200 d / A 220 d.'
          },
          sweetSpot: {
            en: '2016–2018 facelift A 200 d or A 220 d with full Mercedes history (<130,000 km, €14,200–€17,800).',
            de: 'Facelift 2016–2018 A 200 d / A 220 d mit Scheckheft unter 130 Tkm (14.200–17.800 €).',
            ru: 'Рестайлинг 2016–2018 с историей до 130 тыс. км (€14 200–17 800).'
          },
          outlook3to5yr: {
            en: 'Strong Autobahn diesel floor (~€9,500–€12,800 in 3–5 yrs).',
            de: 'Solider Restwert für Langstrecken-Diesel (ca. 9.500–12.800 €).',
            ru: 'Уверенный остаточный уровень (€9 500–12 800 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Check injector seals for faint diesel smell or black carbon buildup under engine cover.',
            'Test A/C compressor and auxiliary battery warning status.'
          ],
          de: [
            'Injektor-Dichtungen auf Dieselgeruch oder Ölkohle unter der Abdeckung prüfen.',
            'Klimaanlage und Zusatzbatterie-Status testen.'
          ],
          ru: [
            'Проверьте шайбы форсунок на запах дизеля или нагар под крышкой.',
            'Протестируйте кондиционер и статус доп. АКБ.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: 'Mid-Cycle Facelift Upgrades (2015–2018)', de: 'Facelift-Upgrades (MoPf 2015–2018)', ru: 'Обновления рестайлинга (2015–2018)' },
      faceliftKicker: { en: 'MoPf 09/2015', de: 'MoPf 09/2015', ru: 'Рестайлинг 09/2015' },
      trims: [
        {
          id: 'basis',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Serie / Basis', de: 'Serie / Basis', ru: 'Serie / Basis' },
          delta: { en: '-€1,100 – €1,600', de: '-1.100 – 1.600 €', ru: '-€1 100 – €1 600' },
          isSweetSpot: false,
          summary: { en: 'Steel wheels, fabric seats, manual AC, simple matte grille.', de: 'Stahlfelgen, Stoffsitze, manuelle Klima, schlichter Grill.', ru: 'Стальные диски, ткань, кондиционер, простая решётка.' },
          highlights: { en: ['7 Airbags & CPA Plus', 'Audio 20 Radio'], de: ['7 Airbags & CPA Plus', 'Audio-20-Radio'], ru: ['7 подушек и CPA Plus', 'Радио Audio 20'] }
        },
        {
          id: 'style',
          tierClass: 'tier-3',
          tier: { en: 'Comfort', de: 'Komfort', ru: 'Комфорт' },
          name: { en: 'Style', de: 'Style', ru: 'Style' },
          delta: { en: '-€500 – €800', de: '-500 – 800 €', ru: '-€500 – €800' },
          isSweetSpot: false,
          summary: { en: '16" alloys, chrome accents, Artico/cloth comfort seats.', de: '16"-Alufelgen, Chromakzente, Artico/Stoff-Komfortsitze.', ru: 'Диски 16", хром-декор, сиденья Artico/ткань.' },
          highlights: { en: ['16" Alloys', 'Artico/Cloth Trim'], de: ['16"-Alufelgen', 'Artico/Stoff-Sitze'], ru: ['Диски 16"', 'Обивка Artico/ткань'] }
        },
        {
          id: 'urban',
          tierClass: 'tier-5',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Urban', de: 'Urban', ru: 'Urban' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Best everyday balance: diamond grille, 17" 5-twin-spoke alloys, twin chrome exhausts & softer ride than AMG Line.', de: 'Bester Alltags-Kompromiss: Diamantgrill, 17"-Alus, verchromte Doppelendrohre & komfortabler als AMG Line.', ru: 'Лучший баланс: решётка-бриллиант, диски 17", хром-патрубки и мягче AMG Line.' },
          highlights: { en: ['Diamond Grille', '17" Urban Alloys', 'Dual Chrome Tailpipes'], de: ['Diamantgrill', '17"-Urban-Felgen', 'Chrom-Endrohre'], ru: ['Решётка-бриллиант', 'Диски 17" Urban', 'Хром-выхлоп'] }
        },
        {
          id: 'amg-line',
          tierClass: 'tier-7',
          tier: { en: 'Sport', de: 'Sport', ru: 'Спорт' },
          name: { en: 'AMG Line', de: 'AMG Line', ru: 'AMG Line' },
          delta: { en: '+€1,200 – €2,000', de: '+1.200 – 2.000 €', ru: '+€1 200 – €2 000' },
          isSweetSpot: false,
          summary: { en: 'Aggressive AMG bodykit, 18" wheels, red stitching, flat-bottom wheel & lowered sport suspension.', de: 'AMG-Styling, 18"-Felgen, rote Ziernähte, Sportlenkrad & tiefergelegtes Sportfahrwerk.', ru: 'Обвес AMG, диски 18", красная строчка и заниженное спортшасси.' },
          highlights: { en: ['AMG Bodykit', '18" Wheels', 'Lowered Sport Chassis'], de: ['AMG-Bodykit', '18"-Felgen', 'Sportfahrwerk'], ru: ['Обвес AMG', 'Диски 18"', 'Спортподвеска'] }
        },
        {
          id: 'motorsport-edition',
          tierClass: 'tier-9',
          tier: { en: 'Special', de: 'Sondermodell', ru: 'Спецсерия' },
          name: { en: 'Motorsport Edition', de: 'Motorsport Edition', ru: 'Motorsport Edition' },
          delta: { en: '+€2,000 – €3,200', de: '+2.000 – 3.200 €', ru: '+€2 000 – €3 200' },
          isSweetSpot: false,
          summary: { en: 'Rare F1-inspired petrol-green accents, AMG Line kit, sport seats & loaded options.', de: 'Seltenes F1-Sondermodell mit petrolgrünen Akzenten, AMG-Styling & Top-Ausstattung.', ru: 'Редкая спецсерия в стиле F1 с зелёными акцентами и богатым оснащением.' },
          highlights: { en: ['Petrol-Green Accents', 'AMG Line Base', 'Loaded Spec'], de: ['Petrolgrüne Akzente', 'AMG-Line-Basis', 'Vollausstattung'], ru: ['Зелёные акценты', 'База AMG Line', 'Топ-комплектация'] }
        }
      ],
      matrix: [
        { feature: { en: 'Diamond Radiator Grille', de: 'Diamantgrill', ru: 'Решётка-бриллиант' }, vals: ['no', 'no', 'std', 'std', 'std'] },
        { feature: { en: '17–18" Alloy Wheels', de: 'Alufelgen 17–18"', ru: 'Литые диски 17–18"' }, vals: ['no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Dual Chrome Tailpipes', de: 'Doppel-Chromendrohre', ru: 'Двойной хром-выхлоп' }, vals: ['no', 'no', 'std', 'std', 'std'] },
        { feature: { en: 'Sport Seats (Artico)', de: 'Sportsitze (Artico)', ru: 'Спорт-сиденья Artico' }, vals: ['opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'AMG Bumpers & Skirts', de: 'AMG-Stylingpaket', ru: 'Обвес AMG' }, vals: ['no', 'no', 'no', 'std', 'std'] },
        { feature: { en: 'Lowered Sport Suspension', de: 'Sportfahrwerk tiefer', ru: 'Заниженная подвеска' }, vals: ['no', 'no', 'opt', 'std', 'std'] },
        { feature: { en: 'LED High Perf. Headlights', de: 'LED-Scheinwerfer', ru: 'LED-фары' }, vals: ['opt', 'opt', 'opt', 'opt', 'std'] },
        { feature: { en: 'Apple CarPlay / 8" Screen', de: 'CarPlay / 8"-Display', ru: 'CarPlay / экран 8"' }, vals: ['opt', 'opt', 'opt', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: ['Facelift (2015+) updated instrument graphics, nicer rotary switches, and optional 8-inch display with CarPlay/Android Auto.'],
        de: ['Das Facelift (2015+) brachte neue Tacho-Grafik, bessere Drehschalter und optional 8-Zoll-Display mit CarPlay/Android Auto.'],
        ru: ['Рестайлинг (2015+) обновил приборы, кнопки и добавил опциональный экран 8" с CarPlay/Android Auto.']
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Smooth idle and light clutch action make petrol models noticeably calmer in urban traffic.',
          de: 'Ruhiger Leerlauf und leichte Kupplung machen die Benziner im Stadtverkehr spürbar angenehmer.',
          ru: 'Тихий холостой ход и лёгкое сцепление делают бензиновые версии комфортнее в городе.'
        },
        diesel: {
          en: 'Audible diesel thrum at cold idle settles down quietly once cruising at 120–130 km/h.',
          de: 'Kalt hörbares Diesel-Geräusch beruhigt sich bei 120–130 km/h angenehm im Innenraum.',
          ru: 'Заметный звук дизеля на холодную стихает на трассовой скорости 120–130 км/ч.'
        }
      },
      faceliftUpgrades: {
        en: ['September 2015 MoPf introduced optional LED High Performance headlights, revised bumpers, Dynamic Select drive modes, and CarPlay/Android Auto integration.'],
        de: ['Die MoPf ab September 2015 brachte optionale LED-High-Performance-Scheinwerfer, neue Stoßfänger, Dynamic Select und CarPlay/Android Auto.'],
        ru: ['Рестайлинг 09/2015 добавил опциональные LED-фары, обновлённые бамперы, режимы Dynamic Select и поддержку CarPlay/Android Auto.']
      }
    }
  }
});
