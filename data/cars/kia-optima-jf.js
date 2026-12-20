// AutoDuel Vehicle Definition — 2015-2020 Kia Optima (JF) Sportswagon (Non-GT)
// Non-GT European lineup: 1.7 CRDi 141, 1.6 CRDi 136, 2.0 CVVL 163, 1.6 T-GDI 180, 2.0 GDI PHEV 205
registerAutoDuelVehicle({
  roster: {
    id: 'kia-optima-jf',
    number: '30',
    carType: 'sedan',
    gridOrder: 30,
    gridLabel: 'Kia Optima (JF)',
    yearMake: '2015-2020 KIA',
    shortTitle: 'OPTIMA (JF)',
    fullName: '2015-2020 Kia Optima (JF)',
    rarityClass: 'rarity-dependable',
    rarityLabel: {
      en: 'VALUE CRUISER',
      de: 'PREIS-LEISTUNG',
      ru: 'ВЫГОДНЫЙ УНИВЕРСАЛ'
    },
    drivetrain: 'FWD',
    image: 'assets/kia-optima-jf.webp',
    defaultEngineId: '1.7-crdi-141',
    productionSite: {
      country: 'KR',
      en: 'South Korea (Hwaseong)',
      de: 'Südkorea (Hwaseong)',
      ru: 'Южная Корея (Хвасон)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspMultiLink',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: {
        en: 'Calm Highway-Biased Estate',
        de: 'Ruhiger Langstrecken-Kombi',
        ru: 'Спокойный трассовый универсал'
      },
      highwayNoise: {
        en: '~68 dB · Quiet Motorway Cabin',
        de: '~68 dB · Ruhiger Innenraum',
        ru: '~68 дБ · Тихий салон'
      },
      cabinMaterials: {
        en: 'Soft-Touch Dash · Durable Trim',
        de: 'Soft-Touch-Cockpit · Solide Haptik',
        ru: 'Мягкий пластик · Износостойкая отделка'
      },
      controls: '@physButtons',
      turningCircle: '10.9 m',
      visibility: {
        en: 'Long Rear · Camera Helps',
        de: 'Langes Heck · Kamera hilfreich',
        ru: 'Длинная корма · Помогает камера'
      },
      euroNcap: '★★★★★ (2015)',
      safetyTech: {
        en: '✓ ESP · ✓ 7 Airbags · ✓ AEB (Opt/FL)',
        de: '✓ ESP · ✓ 7 Airbags · ✓ Notbrems (Opt/FL)',
        ru: '✓ ESP · ✓ 7 подушек · ✓ AEB (опц./FL)'
      },
      rearRoom: {
        en: 'Generous D-Segment Legroom',
        de: 'Großzügige Beinfreiheit im Fond',
        ru: 'Просторный второй ряд D-класса'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · Wide Estate Doors',
        de: '✓ 2× ISOFIX · Weiter Einstieg',
        ru: '✓ 2× ISOFIX · Широкие двери'
      },
      bootVolume: '552 L / 1,686 L',
      seatUtility: {
        en: '40/20/40 Split-Fold · Cargo Rails',
        de: '40/20/40 umklappbar · Schienensystem',
        ru: 'Спинка 40/20/40 · Рельсы багажника'
      },
      payloadRoof: '510 kg · 100 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: {
        en: 'Composed & Safe · Light Steering',
        de: 'Souverän & Sicher · Leichte Lenkung',
        ru: 'Спокойное и надёжное · Лёгкий руль'
      },
      tractionDiff: {
        en: 'FWD · Electronic Traction',
        de: 'FWD · Traktionskontrolle',
        ru: 'FWD · Электронная антипробуксовка'
      },
      braking1000: '~36.2 m',
      brakeSetup: '@discs4',
      valueRetention: '@retMod',
      resaleDemand: '@demSteady'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            {
              k: 'architecture',
              v: {
                en: 'Hyundai/Kia M6CF3-1 / M6GF2 6-Speed Manual',
                de: 'Hyundai/Kia M6CF3-1 / M6GF2 6-Gang-Schaltgetriebe',
                ru: 'Hyundai/Kia M6CF3-1 / M6GF2 6-ст. МКПП'
              }
            },
            {
              k: 'gearsStages',
              v: {
                en: '6 Forward + Reverse',
                de: '6 Vorwärts + Rückwärts',
                ru: '6 вперёд + задняя'
              }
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
            en: 'Durable Hyundai/Kia manual gearbox with light shift action and predictable upkeep costs.',
            de: 'Robustes Hyundai/Kia-Schaltgetriebe mit leichter Schaltführung und planbaren Wartungskosten.',
            ru: 'Надёжная механика Hyundai/Kia с лёгким переключением и недорогим обслуживанием.'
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
            {
              k: 'damperSetup',
              v: {
                en: 'Comfort-Tuned McPherson / Multi-Link',
                de: 'Komfortables McPherson- / Mehrlenkerfahrwerk',
                ru: 'Комфортный McPherson / многорычажка'
              }
            },
            {
              k: 'seatSupport',
              v: {
                en: 'Wide Supportive D-Segment Seats (Ventilated on Top Trims)',
                de: 'Breite D-Segment-Sitze (Belüftung in Top-Linien)',
                ru: 'Широкие кресла D-класса (вентиляция в топе)'
              }
            }
          ],
          note: {
            en: 'Tuned for calm Autobahn cruising rather than sharp corner carving; 18-inch wheels add mild crispness over expansion joints.',
            de: 'Auf entspanntes Autobahncruisen statt Kurvenjagd abgestimmt; 18-Zoll-Räder wirken über Querfugen etwas straffer.',
            ru: 'Настроен на спокойный трассовый ход; 18-дюймовые диски чуть жёстче на стыках.'
          }
        },
        highwayNoise: {
          specs: [
            {
              k: 'cabinNoise130',
              v: {
                en: '~68 dB(A) at 130 km/h',
                de: '~68 dB(A) bei 130 km/h',
                ru: '~68 дБ(А) при 130 км/ч'
              }
            },
            {
              k: 'acousticGlass',
              v: {
                en: 'Acoustic Windshield · Good Wind Sealing',
                de: 'Akustik-Frontscheibe · Gute Winddämmung',
                ru: 'Акустическое лобовое стекло · Хорошая изоляция'
              }
            }
          ],
          note: {
            en: 'Low wind noise on long trips; tyre roar is the main cabin sound on coarse motorway asphalt.',
            de: 'Geringe Windgeräusche auf Langstrecken; auf rauem Asphalt dominieren vor allem Abrollgeräusche.',
            ru: 'Минимум шума ветра на трассе; на шершавом асфальте слышны преимущественно шины.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            {
              k: 'dashTrim',
              v: {
                en: 'Soft-Touch Upper Dash · Satin-Chrome Trim',
                de: 'Soft-Touch-Armaturenbrett · Satin-Chrom-Zierleisten',
                ru: 'Мягкий верх панели · Матовый хром'
              }
            },
            {
              k: 'buildFit',
              v: {
                en: 'Solid Panel Fit · Hard Plastics Low Down',
                de: 'Saubere Spaltmaße · Hartplastik im unteren Bereich',
                ru: 'Аккуратная сборка · Жёсткий пластик снизу'
              }
            }
          ],
          note: {
            en: 'Mature, uncluttered cabin layout built for long-distance use with durable buttons and sturdy door cards.',
            de: 'Aufgeräumtes, langstreckentaugliches Cockpit mit haltbaren Tasten und stabilen Türverkleidungen.',
            ru: 'Спокойный и практичный интерьер для дальних поездок с долговечными кнопками.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '10.9 m' },
            { k: 'bodyDimensions', v: '4,855 × 1,860 mm' }
          ],
          note: {
            en: 'Manageable turning circle for a 4.86 m estate, though narrow older parking garages require care.',
            de: 'Für einen 4,86 m langen Kombi fairer Wendekreis; in engen Parkhäusern hilft die Kamera deutlich.',
            ru: 'Неплохой разворот для универсала 4,86 м, но в тесных паркингах нужна аккуратность.'
          }
        },
        visibility: {
          specs: [
            {
              k: 'sightlines',
              v: {
                en: 'Clear Front View · Thick Estate D-Pillars',
                de: 'Klare Sicht vorn · Breite Kombi-D-Säulen',
                ru: 'Хороший обзор вперёд · Широкие задние стойки'
              }
            },
            {
              k: 'parkingAids',
              v: {
                en: 'Rear Camera Standard on Most Trims · 360° Opt.',
                de: 'Rückfahrkamera meist Serie · 360°-Kamera optional',
                ru: 'Камера заднего вида в большинстве версий · 360° опц.'
              }
            }
          ],
          note: {
            en: 'Sweeping rear pillar design favors style over shoulder checks, making parking sensors and cameras very valuable.',
            de: 'Die flache D-Säule betont das Design zulasten der Rundumsicht — Sensoren und Kamera lohnen sich.',
            ru: 'Наклонная задняя стойка сужает обзор через плечо, поэтому парктроники и камера очень полезны.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2015)' },
            {
              k: 'ncapBreakdown',
              v: { en: '89% Adult / 86% Child', de: '89 % Erw. / 86 % Kinder', ru: '89% взр. / 86% дети' }
            },
            {
              k: 'airbagsCount',
              v: { en: '7 Airbags (incl. Driver Knee)', de: '7 Airbags (inkl. Knie-Airbag)', ru: '7 подушек (вкл. коленную)' }
            }
          ],
          note: {
            en: 'Strong Euro NCAP crash protection across adult and child occupants with standard knee airbag.',
            de: 'Starker Euro-NCAP-Insassenschutz für Erwachsene und Kinder inklusive Knie-Airbag ab Serie.',
            ru: 'Высокий рейтинг Euro NCAP для взрослых и детей, включая коленную подушку водителя.'
          }
        },
        safetyTech: {
          specs: [
            {
              k: 'activeAssists',
              v: {
                en: '✓ ESP · ✓ Lane Keep · ✓ AEB (Spirit/Facelift)',
                de: '✓ ESP · ✓ Spurhalte · ✓ Notbrems (Spirit/FL)',
                ru: '✓ ESP · ✓ Удержание в полосе · ✓ AEB (Spirit/FL)'
              }
            }
          ],
          note: {
            en: 'Check windshields with driver-assist cameras for proper calibration after stone-chip glass replacement.',
            de: 'Nach einem Frontscheibentausch sollte die Kamera der Assistenzsysteme sauber kalibriert sein.',
            ru: 'После замены лобового стекла проверяйте калибровку камеры ассистентов.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [
            { k: 'wheelbase', v: '2,805 mm' },
            {
              k: 'rearLegHead',
              v: {
                en: 'Executive Legroom · Good Estate Headroom',
                de: 'Sehr viel Beinfreiheit · Gute Kopffreiheit',
                ru: 'Королевский запас в ногах · Хорошо по высоте'
              }
            }
          ],
          note: {
            en: 'One of the roomiest rear benches in its price bracket — adults over 1.85 m sit comfortably behind tall drivers.',
            de: 'Eine der geräumigsten Rückbänke in dieser Preisklasse — auch über 1,85 m sitzt man hinten entspannt.',
            ru: 'Один из самых просторных вторых рядов за свои деньги: взрослые выше 185 см сидят свободно.'
          }
        },
        isofixEntry: {
          specs: [
            {
              k: 'isofixAccess',
              v: {
                en: '✓ 2× ISOFIX · Wide Rear Door Opening',
                de: '✓ 2× ISOFIX · Große hintere Türöffnung',
                ru: '✓ 2× ISOFIX · Широкий задний проём'
              }
            }
          ],
          note: {
            en: 'Long wheelbase makes rear-facing child seats fit without sacrificing front passenger knee space.',
            de: 'Der lange Radstand bietet reichlich Platz für rückwärtsgerichtete Kindersitze ohne Enge vorn.',
            ru: 'Длинная колёсная база позволяет ставить детские кресла против хода без ущерба передним.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '552 L / 1,686 L' }],
          note: {
            en: 'Practical flat-floored Sportswagon bay with low sill; smaller than a Superb/Passat, larger than many rivals.',
            de: 'Praktischer Kombi-Kofferraum mit ebener Fläche und niedriger Ladekante; größer als viele Klassengegner.',
            ru: 'Удобный багажник универсала с ровным полом и низким порогом; меньше Superb/Passat, но просторный.'
          }
        },
        seatUtility: {
          specs: [
            {
              k: 'foldingMech',
              v: {
                en: '40/20/40 Split-Fold · Remote Boot Levers · Rails',
                de: '40/20/40 umklappbar · Fernentriegelung · Schienen',
                ru: 'Складывание 40/20/40 · Рычаги в багажнике · Рельсы'
              }
            }
          ],
          note: {
            en: 'Three-way folding bench handles skis cleanly while keeping both outer rear seats usable.',
            de: 'Die dreigeteilte Rückbank nimmt Ski problemlos auf, während zwei Außensitze nutzbar bleiben.',
            ru: 'Трёхсекционная спинка позволяет возить лыжи между двумя задними пассажирами.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '510 kg' },
            { k: 'roofLoad', v: '100 kg' }
          ],
          note: {
            en: 'Strong 100 kg roof-load rating suits large holiday roof boxes and bike racks comfortably.',
            de: 'Hohe 100 kg Dachlast bieten reichlich Reserve für große Dachboxen oder Fahrradträger.',
            ru: 'Допустимые 100 кг на крыше удобны для вместительного автобокса или багажника.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: {
        sprint0100: '@sprintDynamic',
        topSpeed: '@vmaxDynamic'
      },
      midRangeTorquePassing: {
        peakTorque: '@torqueDynamic',
        passingPunch: '@passingDynamic'
      },
      handlingAgility: {
        chassisFeel: {
          specs: [{ k: 'kerbWeight', v: '1,555 kg' }],
          note: {
            en: 'Stable, predictable front-drive chassis prioritizing motorway composure over sporty turn-in.',
            de: 'Stabiles, berechenbares Frontantriebs-Fahrwerk mit Fokus auf Geradeauslauf statt Sportlichkeit.',
            ru: 'Устойчивое и понятное переднеприводное шасси с акцентом на стабильность по прямой.'
          }
        },
        tractionDiff: '@tractionFwdOpen'
      },
      brakingPerformance: {
        braking1000: '@brakingDistDynamic',
        brakeSetup: '@brakeSetupDiscs4'
      },
      efficiencyFuel: {
        realWorldFuel: '@fuelDynamic',
        tankRange: '@tankDynamic'
      },
      taxInsuranceNorm: {
        euroNorm: '@euroDynamic',
        taxInsurance: '@taxInsDynamic'
      },
      maintenanceRepairCosts: {
        timingDrive: '@timingDynamic',
        serviceWear: '@serviceDynamic'
      },
      depreciationResale: {
        valueRetention: '@retentionDynamic',
        resaleDemand: '@demandDynamic'
      }
    },

    sharedBuyerFit: {
      cards: {
        optimaSpaceValue: {
          en: 'You want maximum D-segment space per Euro: Huge rear legroom, high standard equipment, and lower used prices than VW Passat or Škoda Superb.',
          de: 'Du suchst maximalen D-Segment-Platz fürs Geld: Riesiger Fond, viel Ausstattung und deutlich günstigere Gebrauchtwagenpreise als Passat oder Superb.',
          ru: 'Ты ищешь максимум места D-класса за свои деньги: Просторный задний ряд, богатое оснащение и цена ниже Passat и Superb.'
        },
        optimaCruiserFeel: {
          en: 'You prefer calm highway comfort: Soft-edged tuning and quiet cabin excel on long motorway commutes.',
          de: 'Du schätzt ruhigen Langstreckenkomfort: Entspannte Abstimmung und leiser Innenraum passen ideal zu Vielfahrern.',
          ru: 'Ты ценишь спокойный комфорт на трассе: Мягкая настройка и тихий салон отлично подходят для дальних поездок.'
        },
        optimaSizeBulk: {
          en: 'You park in tight city streets daily: At 4.86 m long with thick rear pillars, urban parallel parking takes patience.',
          de: 'Du parkst täglich in engen Innenstädten: Mit 4,86 m Länge und breiter D-Säule ist die Optima kein Parklückenwunder.',
          ru: 'Ты каждый день паркуешься в тесном центре: Длина 4,86 м и широкие стойки требуют привычки.'
        },
        optimaSportyMiss: {
          en: 'You want sharp, playful steering: Non-GT Optimas feel light, neutral, and comfort-first rather than athletic.',
          de: 'Du erwartest sportlich-direktes Handling: Die Non-GT-Versionen lenken leicht und komfortbetont statt agil.',
          ru: 'Ты ждёшь азартного руля и драйва: Не-GT версии настроены спокойно и нейтрально.'
        },
        optimaDctStopGo: {
          en: 'You sit in heavy stop-and-go traffic daily: The dry 7-DCT clutch pack wears faster in slow crawling congestion.',
          de: 'Du stehst täglich im Stop-and-Go-Stau: Das trockene 7-Gang-DCT verschleißt bei kriechendem Verkehr spürbar schneller.',
          ru: 'Ты постоянно стоишь в пробках: Сухое сцепление 7-DCT быстрее изнашивается при ползании в трафике.'
        },
        optimaPhevCharging: {
          en: 'You can charge at home or work daily: Short electric commutes slash fuel bills while petrol handles holiday trips.',
          de: 'Du kannst zuhause oder im Büro laden: Kurze E-Pendelstrecken senken den Verbrauch deutlich, Benzin deckt Urlaubsfahrten ab.',
          ru: 'У тебя есть зарядка дома или на работе: Ежедневные поездки на токе экономят бензин, а ДВС закрывает трассу.'
        },
        optimaPhevBoot: {
          en: 'You need the full 552 L flat estate floor: The PHEV battery raises the boot floor to 440 L.',
          de: 'Du brauchst den vollen 552-L-Kofferraum: Der PHEV-Akku hebt den Ladeboden spürbar an und reduziert auf 440 L.',
          ru: 'Тебе нужен полный багажник 552 л: Батарея PHEV поднимает пол и уменьшает объём до 440 л.'
        },
        optimaNaRevvy: {
          en: 'You hate downshifting to overtake on highways: The naturally aspirated 2.0 CVVL needs revs for brisk merges.',
          de: 'Du willst kraftvollen Durchzug ohne Zurückschalten: Der 2.0 CVVL-Sauger braucht spürbar Drehzahl beim Überholen.',
          ru: 'Ты не любишь крутить мотор на обгонах: Атмосферному 2.0 CVVL нужны обороты для ускорения.'
        },
        optimaAdBlueCheck: {
          en: 'You want zero SCR/AdBlue complexity: Post-2018 1.6 CRDi adds AdBlue dosing hardware and a scheduled timing belt.',
          de: 'Du willst keine AdBlue- oder Zahnriemen-Technik: Der 1.6 CRDi ab 2018 bringt SCR-System und Zahnriemenintervall mit.',
          ru: 'Ты не хочешь забот с AdBlue и ремнём ГРМ: Дизель 1.6 CRDi с 2018 года оснащён системой SCR и ремнём.'
        },
        optimaTgdiPunch: {
          en: 'You want effortless petrol overtaking: The 1.6 T-GDI delivers 265 Nm from low revs and brisk 8.7 s sprints.',
          de: 'Du willst souveränen Benziner-Durchzug: Der 1.6 T-GDI liefert 265 Nm früh und spurtet flott in 8,7 s auf 100 km/h.',
          ru: 'Ты хочешь уверенный бензиновый разгон: 1.6 T-GDI даёт 265 Н·м с низов и едет 8,7 с до сотни.'
        }
      }
    },
    buyerFitGroups: {
      'diesel-u2': {
        summary: {
          en: 'High-mileage value cruiser combining strong 340 Nm mid-range torque, timing-chain durability, and generous estate space.',
          de: 'Langstrecken-Preis-Leistungssieger mit kräftigen 340 Nm Durchzug, langlebiger Steuerkette und viel Kombi-Platz.',
          ru: 'Выгодный трассовый универсал с тяговитыми 340 Н·м, цепным приводом ГРМ и просторным салоном.'
        },
        ideal: ['optimaSpaceValue', 'optimaCruiserFeel', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'optimaSizeBulk', 'optimaSportyMiss']
      },
      'diesel-u3': {
        summary: {
          en: 'Updated Euro 6d-TEMP diesel ideal for German low-emission zones and long commutes, with AdBlue and belt upkeep to budget.',
          de: 'Moderner Euro-6d-TEMP-Diesel für Umweltzonen und Vielfahrer — AdBlue-Technik und Zahnriemenwechsel einplanen.',
          ru: 'Обновлённый дизель Euro 6d-TEMP для дальних поездок и эко-зон с учётом затрат на AdBlue и ремень ГРМ.'
        },
        ideal: ['optimaSpaceValue', 'optimaCruiserFeel', 'globalDieselLongRange'],
        skip: ['globalDieselShortTripRisk', 'optimaAdBlueCheck', 'optimaSizeBulk']
      },
      'petrol-na': {
        summary: {
          en: 'Simple, belt-free naturally aspirated estate best suited for calm drivers prioritizing mechanical simplicity over sprint pace.',
          de: 'Schlichter Sauger-Kombi für ruhige Fahrer, denen überschaubare Technik wichtiger ist als schneller Durchzug.',
          ru: 'Простой атмосферный универсал для спокойной езды, где надёжность важнее резкой динамики.'
        },
        ideal: ['optimaSpaceValue', 'globalSimpleNoTurbo', 'globalPetrolCityZones'],
        skip: ['optimaNaRevvy', 'optimaSizeBulk', 'optimaSportyMiss']
      },
      'petrol-turbo': {
        summary: {
          en: 'Quickest non-GT Optima with refined turbo petrol punch and modern facelift tech, paired exclusively with the 7-speed dry DCT.',
          de: 'Stärkste Non-GT-Optima mit souveränem Turbobenziner und Facelift-Ausstattung — ausschließlich mit trockenem 7-DCT.',
          ru: 'Самая быстрая не-GT Optima с бодрым турбомотором и оснащением рестайлинга, только с сухим роботом 7-DCT.'
        },
        ideal: ['optimaSpaceValue', 'optimaTgdiPunch', 'globalPetrolCityZones'],
        skip: ['optimaDctStopGo', 'optimaSizeBulk', 'optimaSportyMiss']
      },
      'phev': {
        summary: {
          en: 'Plug-in estate built for daily home/work chargers seeking very low commuter fuel spend at the cost of a smaller 440 L boot.',
          de: 'Plug-in-Kombi für Pendler mit Lademöglichkeit und niedrigem Verbrauch — auf Kosten eines kleineren 440-L-Kofferraums.',
          ru: 'Плагин-гибридный универсал для владельцев с зарядкой: минимальный расход в городе ценой багажника 440 л.'
        },
        ideal: ['optimaPhevCharging', 'optimaCruiserFeel', 'optimaSpaceValue'],
        skip: ['optimaPhevBoot', 'optimaSizeBulk', 'optimaSportyMiss']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid Galvanized Shell — Inspect Lower Suspension Bushes & Brakes',
          strengths: [
            'Galvanized steel body and tidy plastic underbody trays resist winter road salt well across Europe.',
            'Strong cabin assembly with minimal squeaks even past 150,000 km on motorway examples.'
          ],
          watchouts: [
            'Rear multi-link control arm bushes, drop links, and rear brake discs corrode on lightly used or winter-driven cars.',
            'Check panoramic glass roof drains and rear tailgate wiring grommets for moisture ingress on high-trim wagons.'
          ],
          beforeYouBuy: [
            'Inspect sills, rear subframe, and brake dust shields underneath with a flashlight.',
            'Check panoramic roof seal alignment and listen for wind whistles above 100 km/h.',
            'Look at rear brake disc faces for rust lipping from regenerative or light commuting use.'
          ]
        },
        de: {
          headline: 'Solide verzinkte Basis — Hinterachslager & Bremsen prüfen',
          strengths: [
            'Verzinkte Karosserie und saubere Unterbodenverkleidungen schützen gut gegen Winter-Streusalz.',
            'Solide Innenraum-Verarbeitung mit wenig Klappergeräuschen auch jenseits von 150.000 km.'
          ],
          watchouts: [
            'Hintere Mehrlenker-Buchsen, Koppelstangen und hintere Bremsscheiben zeigen bei Kurzstrecke oder Salz oft Verschleiß/Rost.',
            'Bei Panoramadach auf freie Wasserabläufe und an der Heckklappe auf Kabeldurchführungen achten.'
          ],
          beforeYouBuy: [
            'Schweller, Hinterachsträger und Bremsankerbleche auf der Bühne oder mit Taschenlampe kontrollieren.',
            'Panoramadach-Dichtung bei Probefahrt über 100 km/h auf Windgeräusche prüfen.',
            'Hintere Bremsscheiben auf Rostrand oder ungleichmäßiges Tragbild begutachten.'
          ]
        },
        ru: {
          headline: 'Крепкий оцинкованный кузов — осмотрите задние сайлентблоки и тормоза',
          strengths: [
            'Оцинкованный кузов и пластиковые щитки днища хорошо защищают от зимних реагентов.',
            'Качественная сборка салона без лишних сверчков даже после 150 000 км пробега.'
          ],
          watchouts: [
            'Сайлентблоки задней многорычажки, стойки стабилизатора и задние диски чувствительны к соли и малым пробегам.',
            'На версиях с панорамной крышей следите за дренажами и гофрами проводки крышки багажника.'
          ],
          beforeYouBuy: [
            'Осмотрите пороги, задний подрамник и защитные щитки тормозов с фонариком.',
            'Проверьте герметичность панорамной крыши на скорости выше 100 км/ч.',
            'Оцените состояние задних тормозных дисков на предмет коррозии.'
          ]
        }
      }
    },
    dossierGroups: {
      'standard-chassis': ['buildQualityRust']
    },

    sharedGearboxes: {
      '6-mt-dmf': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: {
          en: 'M6GF2 · 6-Speed Manual + DMF',
          de: 'M6GF2 · 6-Gang-Schaltgetriebe + ZMS',
          ru: 'M6GF2 · 6-ст. МКПП + ДММ'
        },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'Hyundai/Kia M6GF2 6-Speed Manual',
                    de: 'Hyundai/Kia M6GF2 6-Gang-Schaltgetriebe',
                    ru: 'Hyundai/Kia M6GF2 6-ст. МКПП'
                  }
                },
                {
                  k: 'gearsStages',
                  v: {
                    en: '6 Forward + Reverse',
                    de: '6 Vorwärts + Rückwärts',
                    ru: '6 вперёд + задняя'
                  }
                },
                {
                  k: 'fluidService',
                  v: {
                    en: '75W-85 GL-4 (~100,000–120,000 km)',
                    de: '75W-85 GL-4 (~100.000–120.000 km)',
                    ru: '75W-85 GL-4 (~100–120 тыс. км)'
                  }
                }
              ],
              note: {
                en: 'Strong diesel-rated manual gearbox with long 6th gear for relaxed motorway cruising.',
                de: 'Robustes Diesel-Schaltgetriebe mit lang übersetztem 6. Gang für ruhige Autobahnfahrten.',
                ru: 'Прочная дизельная механика с длинной 6-й передачей для спокойного хода по трассе.'
              }
            }
          }
        }
      },
      '6-mt-sc': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: {
          en: 'M6CF3-1 · Single-Clutch Manual',
          de: 'M6CF3-1 · Schaltgetriebe',
          ru: 'M6CF3-1 · Механика без ДММ'
        },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@singleClutch' },
        dossierBreakdowns: {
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
                  v: {
                    en: '6 Forward + Reverse',
                    de: '6 Vorwärts + Rückwärts',
                    ru: '6 вперёд + задняя'
                  }
                },
                {
                  k: 'fluidService',
                  v: {
                    en: '75W-85 GL-4 (~100,000–120,000 km)',
                    de: '75W-85 GL-4 (~100.000–120.000 km)',
                    ru: '75W-85 GL-4 (~100–120 тыс. км)'
                  }
                }
              ],
              note: {
                en: 'Simple single-clutch manual pairing with no dual-mass flywheel replacement expense.',
                de: 'Einfaches Schaltgetriebe ohne teures Zweimassenschwungrad.',
                ru: 'Простая механика без дорогого двухмассового маховика.'
              }
            }
          }
        }
      },
      '7-dct-dry': {
        category: 'automatic',
        label: {
          en: '7-Speed Dry DCT',
          de: '7-Gang-DCT (Trocken)',
          ru: '7-ст. Робот DCT (сухой)'
        },
        shortLabel: { en: '7-DCT', de: '7-DCT', ru: '7-DCT' },
        subLabel: {
          en: 'D7UF1 · Dry Dual-Clutch Automatic',
          de: 'D7UF1 · Trockene Doppelkupplung',
          ru: 'D7UF1 · Сухой преселективный робот'
        },
        specOverrides: { gearbox: '@dsg7Dry', clutchDmf: '@dualClutchDry' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'Hyundai/Kia D7UF1 7-Speed Dry Dual-Clutch',
                    de: 'Hyundai/Kia D7UF1 7-Gang-Doppelkupplung (trocken)',
                    ru: 'Hyundai/Kia D7UF1 7-ст. сухой робот'
                  }
                },
                {
                  k: 'gearsStages',
                  v: {
                    en: '7 Forward + Reverse',
                    de: '7 Vorwärts + Rückwärts',
                    ru: '7 вперёд + задняя'
                  }
                },
                {
                  k: 'fluidService',
                  v: {
                    en: 'Dry Clutch Pack (Gear Oil ~90,000–120,000 km)',
                    de: 'Trockenkupplung (Getriebeöl ~90.000–120.000 km)',
                    ru: 'Сухое сцепление (масло ~90–120 тыс. км)'
                  }
                }
              ],
              note: {
                en: 'Quick shifts on open roads, but dry clutch packs wear faster in creeping traffic and hill starts.',
                de: 'Schnelle Schaltvorgänge außerorts; im Stop-and-Go und am Berg verschleißt die Trockenkupplung schneller.',
                ru: 'Быстрые переключения на ходу, но в пробках и на подъёмах сухое сцепление изнашивается быстрее.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 6.4,
            badges: {
              en: ['Quick Dry 7-DCT', 'Check Judder'],
              de: ['Schnelles 7-DCT', 'Anfahren prüfen'],
              ru: ['Быстрый 7-DCT', 'Проверить рывки']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Fast-Shifting 7-Speed Dry DCT — Inspect Creep & Clutch Wear',
            strengths: [
              'Crisp motorway shifts with good cruising fuel economy.',
              'Electric actuator design avoids hydraulic mechatronic oil leaks.'
            ],
            watchouts: [
              'Shuddering on uphill takeoffs or 1st-to-2nd shifts points to worn dry clutch discs.',
              'Replacement dual-clutch pack and actuator recalibration cost €1,400–€2,100.'
            ],
            beforeYouBuy: [
              'Creep slowly up a mild incline without gas to check for clutch judder.',
              'Test repeated 1-2-3 shifts both cold and hot for hesitation or clunks.',
              'Verify software updates and any past clutch replacement invoices.'
            ]
          },
          de: {
            headline: 'Flottes 7-Gang-DCT (trocken) — Anfahrruckeln genau prüfen',
            strengths: [
              'Knackige Schaltvorgänge auf der Autobahn bei gutem Verbrauch.',
              'Elektrische Aktuatorik ohne hydraulische Mechatronik-Undichtigkeiten.'
            ],
            watchouts: [
              'Ruckeln beim Anfahren am Berg oder im 1./2. Gang deutet auf verschlissene Trockenkupplung hin.',
              'Ein kompletter Kupplungssatz inklusive Kalibrierung kostet etwa 1.400–2.100 €.'
            ],
            beforeYouBuy: [
              'An leichter Steigung langsam anfahren und auf Rupfen oder Vibrieren achten.',
              'Kalt und warm mehrfach die Gänge 1–2–3 auf saubere Übergänge testen.',
              'Rechnungen zu Software-Updates oder früherem Kupplungstausch prüfen.'
            ]
          },
          ru: {
            headline: 'Быстрый сухой 7-DCT — проверьте сцепление в движении внатяг',
            strengths: [
              'Чёткие переключения на трассе и низкий расход топлива.',
              'Электропривод вилок исключает течи гидравлического мехатроника.'
            ],
            watchouts: [
              'Вибрации при старте в горку или переходе 1–2 указывают на износ сухого сцепления.',
              'Замена комплекта сцепления и адаптация обходятся в €1 400–2 100.'
            ],
            beforeYouBuy: [
              'Плавно троньтесь в лёгкий подъём, чтобы поймать возможную дрожь.',
              'Проверьте переключения 1–2–3 на холодную и прогретую коробку.',
              'Уточните наличие обновлений ПО и историю замены сцепления.'
            ]
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: {
                en: '90,000–120,000 km',
                de: '90.000–120.000 km',
                ru: '90–120 тыс. км'
              },
              action: {
                en: 'Gearbox oil refresh & clutch wear calibration check',
                de: 'Getriebeölwechsel & Kupplungs-Adaption prüfen',
                ru: 'Замена масла КПП и проверка адаптации сцепления'
              },
              cost: '€180–€280'
            }
          ],
          critical: [
            {
              when: {
                en: '100,000–160,000 km',
                de: '100.000–160.000 km',
                ru: '100–160 тыс. км'
              },
              action: {
                en: 'Dry dual-clutch pack & actuator bearing replacement',
                de: 'Trockenkupplungssatz & Ausrücklager erneuern',
                ru: 'Замена сухого комплекта сцепления и актуатора'
              },
              cost: '€1,400–€2,100',
              risk: {
                en: 'Severe takeoff judder or limp-mode overheating in traffic',
                de: 'Starkes Anfahrruckeln oder Notlauf durch Überhitzung',
                ru: 'Сильная дрожь при старте или перегрев в пробках'
              },
              damage: '€1,800–€2,600'
            }
          ]
        }
      },
      '6-at': {
        category: 'automatic',
        label: {
          en: '6-Speed Torque Auto',
          de: '6-Stufen-Wandlerautomatik',
          ru: '6-ст. Автомат'
        },
        shortLabel: { en: '6-AT', de: '6-AT', ru: '6-АКПП' },
        subLabel: {
          en: 'A6MF1 · Hydraulic Torque Converter',
          de: 'A6MF1 · Wandlerautomatik',
          ru: 'A6MF1 · Классический гидроавтомат'
        },
        specOverrides: { gearbox: '@auto6', clutchDmf: '@torqueConv' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'Hyundai/Kia A6MF1 6-Speed Torque Converter',
                    de: 'Hyundai/Kia A6MF1 6-Stufen-Wandlerautomatik',
                    ru: 'Hyundai/Kia A6MF1 6-ст. гидроавтомат'
                  }
                },
                {
                  k: 'gearsStages',
                  v: {
                    en: '6 Forward + Reverse',
                    de: '6 Vorwärts + Rückwärts',
                    ru: '6 вперёд + задняя'
                  }
                },
                {
                  k: 'fluidService',
                  v: {
                    en: 'SP-IV ATF (~60,000–80,000 km)',
                    de: 'SP-IV ATF (~60.000–80.000 km)',
                    ru: 'SP-IV ATF (~60–80 тыс. км)'
                  }
                }
              ],
              note: {
                en: 'Conventional hydraulic torque converter offering smooth urban crawling and strong long-term reliability.',
                de: 'Klassische Wandlerautomatik mit sanftem Anfahren im Stau und hoher Dauerhaltbarkeit.',
                ru: 'Классический гидротрансформатор с плавным ходом в пробках и высоким ресурсом.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 8.1,
            badges: {
              en: ['Smooth 6-AT', 'High Reliability'],
              de: ['Sanfte Wandler-AT', 'Sehr robust'],
              ru: ['Плавный 6-АКПП', 'Высокий ресурс']
            }
          }
        },
        dossier: {
          en: {
            headline: 'Durable A6MF1 6-Speed Torque Converter — Refresh SP-IV Fluid',
            strengths: [
              'Butter-smooth city crawling with zero dual-clutch shudder.',
              'Proven Hyundai/Kia hydraulic gearbox routinely exceeding 250,000 km.'
            ],
            watchouts: [
              'Slight fuel consumption and sprint penalty compared to the manual.',
              'Delayed warm D-to-R engagement suggests neglected SP-IV ATF fluid.'
            ],
            beforeYouBuy: [
              'Test warm Drive-to-Reverse engagement for smooth, prompt lock-up.',
              'Confirm ATF fluid change history if mileage exceeds 80,000 km.'
            ]
          },
          de: {
            headline: 'Robuste A6MF1-Wandlerautomatik — SP-IV-Öl regelmäßig wechseln',
            strengths: [
              'Sehr sanftes Rangieren und Staufahren ohne Doppelkupplungs-Ruckeln.',
              'Bewährter Hyundai/Kia-Wandler, der bei Pflege problemlos 250.000+ km schafft.'
            ],
            watchouts: [
              'Spürbar höherer Verbrauch und etwas langsamerer Sprint als mit Handschalter.',
              'Verzögertes Einlegen zwischen D und R warm deutet auf altes SP-IV-Öl hin.'
            ],
            beforeYouBuy: [
              'Warmgefahrenen Wechsel zwischen D und R auf weiche Schaltung testen.',
              'Ab 80.000 km nach Belegen für einen ATF-Ölwechsel fragen.'
            ]
          },
          ru: {
            headline: 'Надёжный 6-ст. гидроавтомат A6MF1 — меняйте жидкость SP-IV',
            strengths: [
              'Очень плавная езда в городе и пробках без рывков сухого робота.',
              'Проверенный автомат Hyundai/Kia, спокойно проходящий 250 000+ км.'
            ],
            watchouts: [
              'Чуть выше расход и медленнее разгон по сравнению с механикой.',
              'Задержки включения D/R на горячую говорят о старом масле SP-IV.'
            ],
            beforeYouBuy: [
              'Проверьте плавность переключения между D и R на прогретой машине.',
              'На пробеге выше 80 тыс. км уточните историю замены ATF.'
            ]
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: {
                en: '60,000–80,000 km / 4 yrs',
                de: '60.000–80.000 km / 4 Jahre',
                ru: '60–80 тыс. км / 4 года'
              },
              action: {
                en: 'SP-IV automatic transmission fluid (ATF) refresh',
                de: 'SP-IV Automatikgetriebeöl-Wechsel (ATF)',
                ru: 'Замена жидкости АКПП SP-IV'
              },
              cost: '€240–€380'
            }
          ],
          critical: []
        }
      },
      '6-at-phev': {
        category: 'automatic',
        label: {
          en: '6-Speed Hybrid Auto',
          de: '6-Stufen-Hybridautomatik',
          ru: '6-ст. Гибридный автомат'
        },
        shortLabel: { en: '6-AT', de: '6-AT', ru: '6-АКПП' },
        subLabel: {
          en: 'A6MF2H · Hybrid Auto w/ E-Motor',
          de: 'A6MF2H · Hybrid-Automatik mit E-Motor',
          ru: 'A6MF2H · Гибридная АКПП с эл. мотором'
        },
        specOverrides: { gearbox: '@auto6', clutchDmf: '@torqueConv' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'architecture',
                  v: {
                    en: 'Hyundai/Kia A6MF2H 6-Speed Hybrid Auto',
                    de: 'Hyundai/Kia A6MF2H 6-Stufen-Hybridautomatik',
                    ru: 'Hyundai/Kia A6MF2H 6-ст. гибридный автомат'
                  }
                },
                {
                  k: 'gearsStages',
                  v: {
                    en: '6 Forward + Integrated 50 kW E-Motor',
                    de: '6 Vorwärts + integrierter 50-kW-E-Motor',
                    ru: '6 вперёд + встроенный 50 кВт эл. мотор'
                  }
                },
                {
                  k: 'fluidService',
                  v: {
                    en: 'SP-IV ATF (~60,000–90,000 km)',
                    de: 'SP-IV ATF (~60.000–90.000 km)',
                    ru: 'SP-IV ATF (~60–90 тыс. км)'
                  }
                }
              ],
              note: {
                en: 'Integrated 50 kW traction motor replaces a conventional torque converter for smooth, stepped hybrid acceleration.',
                de: 'Ein integrierter 50-kW-E-Motor ersetzt den klassischen Wandler für sanftes, gestuftes Hybrid-Fahren.',
                ru: 'Встроенный электромотор 50 кВт заменяет классический гидротрансформатор, давая привычные переключения.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.9,
            badges: {
              en: ['6-AT Hybrid Drive', 'No CVT Drone'],
              de: ['6-AT Hybridantrieb', 'Kein CVT-Heulen'],
              ru: ['Гибридный 6-АКПП', 'Без воя вариатора']
            }
          }
        }
      }
    },

    engines: [
      {
        id: '1.7-crdi-141',
        defaultGearboxId: '6-mt-dmf',
        gearboxes: [
          { id: '6-mt-dmf', isDefault: true },
          {
            id: '7-dct-dry',
            estUsedPrice: '€13,600',
            specOverrides: {
              sprint0100: '11.1 s',
              topSpeed: '200 km/h',
              realWorldFuel: '5.6–6.4 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 5.5,
                badges: {
                  en: ['11.1s 0–100 km/h', '200 km/h Vmax'],
                  de: ['11,1s 0–100 km/h', '200 km/h Vmax'],
                  ru: ['11,1с до 100 км/ч', '200 км/ч макс.']
                }
              },
              efficiencyFuel: {
                score: 7.6,
                badges: {
                  en: ['5.6–6.4 L/100km', '70L Tank'],
                  de: ['5,6–6,4 L/100km', '70L Tank'],
                  ru: ['5,6–6,4 л/100 км', 'Бак 70 л']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'diesel-u2',
        dossierGroup: 'standard-chassis',
        isDefault: true,
        fuelType: 'diesel',
        hp: 141,
        drivetrain: 'FWD',
        engineBadge: '1.7L CRDi • 141 HP',
        engineSubLabel: {
          en: '1.7L U2 Diesel (11/2015–06/2018) • 6-MT • 340 Nm',
          de: '1.7L U2-Diesel (11/2015–06/2018) • 6-Gang • 340 Nm',
          ru: '1.7L U2 Дизель (11/2015–06/2018) • 6-МКПП • 340 Н·м'
        },
        originalMsrp: { en: '€28,990 New', de: '28.990 € Neu', ru: '€28 990 новый' },
        estUsedPrice: '€12,800',
        perkLabel: {
          en: 'Chain-Driven Workhorse • Huge Range',
          de: 'Robuster Ketten-Diesel • Große Reichweite',
          ru: 'Цепной дизель • Большой запас хода'
        },
        remarkablePositives: {
          en: [
            'Durable chain-driven 1.7 CRDi diesel engine',
            'Strong 340 Nm mid-range torque for highways',
            'Generous 552 L boot with 40/20/40 seats',
            'Quiet, relaxed cabin on long motorway trips',
            'Low real-world 5.3–6.1 L/100km consumption'
          ],
          de: [
            'Robuster 1.7-CRDi-Diesel mit langlebiger Steuerkette',
            'Kräftige 340 Nm Durchzug auf der Autobahn',
            'Großer 552-L-Kofferraum mit 40/20/40-Rückbank',
            'Ruhiges, entspanntes Cockpit auf Langstrecken',
            'Niedriger Praxisverbrauch von 5,3–6,1 L/100km'
          ],
          ru: [
            'Надёжный цепной дизель 1.7 CRDi без ремня',
            'Уверенная тяга 340 Н·м для трассы',
            'Просторный багажник 552 л со спинкой 40/20/40',
            'Тихий и спокойный салон в дальних поездках',
            'Низкий реальный расход 5,3–6,1 л/100 км'
          ]
        },
        notableNegatives: {
          en: [
            'Short urban trips clog DPF and EGR valves',
            'Dry 7-DCT option wears faster in traffic',
            'Firm 18-inch ride over sharp road joints',
            'Long 4.86 m body complicates tight parking',
            'Heavier Euro 6 diesel tax than petrol'
          ],
          de: [
            'Kurzstrecken setzen DPF und AGR-Ventil zu',
            'Optionales trockenes 7-DCT verschleißt im Stau schneller',
            '18-Zoll-Räder poltern über kurze Querfugen',
            '4,86 m Länge erschweren enge Parklücken',
            'Höhere Kfz-Steuer als bei den Benzinern'
          ],
          ru: [
            'Короткие поездки забивают сажевый фильтр и ЕГР',
            'Опциональный сухой 7-DCT не любит пробки',
            '18-дюймовые диски жестковаты на стыках',
            'Длина 4,86 м мешает на тесных парковках',
            'Налог и страховка выше бензиновых версий'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.7L I4 CRDi U2 (Chain)',
            de: '1.7L Reihenvierzylinder CRDi (Kette)',
            ru: '1.7L R4 CRDi U2 (Цепь)'
          },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '10.2 s',
          topSpeed: '200 km/h',
          peakTorque: '340 Nm @ 1,750–2,500 rpm',
          passingPunch: {
            en: 'Strong · Effortless 6th Gear',
            de: 'Kräftig · Souverän im 6. Gang',
            ru: 'Мощная · Уверенно на 6-й'
          },
          realWorldFuel: '5.3–6.1 L/100km',
          tankRange: '70 L (~1,220 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierLowMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.9,
            badges: {
              en: ['Chain U2 Diesel', 'Proven High-Miler'],
              de: ['Ketten-U2-Diesel', 'Langstreckenfest'],
              ru: ['Цепной дизель U2', 'Выносливый мотор']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.7L Inline-4 CRDi Turbo Diesel (D4FD)',
                      de: '1.7L Reihenvierzylinder CRDi Turbodiesel (D4FD)',
                      ru: '1.7L рядный 4-цил. CRDi турбодизель (D4FD)'
                    }
                  },
                  { k: 'displacement', v: '1,685 cc' },
                  {
                    k: 'output',
                    v: { en: '104 kW (141 HP)', de: '104 kW (141 PS)', ru: '104 кВт (141 л.с.)' }
                  },
                  {
                    k: 'fuelTiming',
                    v: {
                      en: 'Diesel · Timing Chain',
                      de: 'Diesel · Steuerkette',
                      ru: 'Дизель · Цепь ГРМ'
                    }
                  }
                ],
                note: {
                  en: 'Revised U2 1.7 CRDi delivers reliable high-mileage service when fed regular oil changes and motorway DPF regeneration.',
                  de: 'Der überarbeitete U2-1.7-CRDi läuft bei regelmäßigen Ölwechseln und Langstrecken sehr zuverlässig.',
                  ru: 'Обновлённый U2 1.7 CRDi отлично переносит большие пробеги при регулярном ТО и трассе.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Proven Chain-Driven 1.7 CRDi Built for High Motorway Mileage',
                strengths: [
                  'Robust iron-block U2 architecture with durable timing chain.',
                  'Strong 340 Nm torque and 1,200+ km tank range suit long-distance drivers.'
                ],
                watchouts: [
                  'Short city drives cause DPF soot buildup and sticking EGR valves.',
                  'Dual-mass flywheel wear begins appearing between 150,000 and 200,000 km.'
                ],
                beforeYouBuy: [
                  'Start completely cold and listen for metallic rattle from the chain or dual-mass flywheel.',
                  'Check engine bay and intake hoses for oily boost seepage.',
                  'Verify documented oil changes every 15,000 km and clean exhaust tailpipe interior.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil, oil filter & fuel filter checks', cost: '€210–€290', ifIgnored: 'Injector wear & fuel waxing', damageCost: '€750+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Fuel filter replacement & brake fluid flush', cost: '€200–€280', ifIgnored: 'Hard starts & ABS corrosion', damageCost: '€600–€1,100' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'EGR intake cleaning & serpentine belt kit', cost: '€320–€480', ifIgnored: 'Soot restriction & limp mode', damageCost: '€900–€1,600' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Clutch + dual-mass flywheel (manual) or DCT check', cost: '€950–€1,550', ifIgnored: 'Severe judder & gearbox stress', damageCost: '€1,800+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'DPF ash load cleaning & rear multi-link bushes', cost: '€480–€850', ifIgnored: 'DPF blockage & failed inspection', damageCost: '€1,600–€2,400' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Injectors, turbo oil lines & timing chain tensioner', cost: '€1,100–€1,850', ifIgnored: 'Poor starting or chain rattle', damageCost: '€2,800–€4,200' }
                ]
              },
              de: {
                headline: 'Bewährter Ketten-Diesel 1.7 CRDi für echte Langstreckenfahrer',
                strengths: [
                  'Solide U2-Motorkonstruktion mit robuster Steuerkette.',
                  'Kräftige 340 Nm und über 1.200 km Praxisreichweite dank 70-L-Tank.'
                ],
                watchouts: [
                  'Häufiger Kurzstreckenbetrieb führt zu DPF-Beladung und verkoktem AGR-Ventil.',
                  'Zweimassenschwungrad meldet sich typischerweise zwischen 150.000 und 200.000 km.'
                ],
                beforeYouBuy: [
                  'Kaltstart abwarten und auf Klappern von Steuerkette oder Zweimassenschwungrad achten.',
                  'Ladeluftschläuche im Motorraum auf ölige Undichtigkeiten prüfen.',
                  'Ölwechsel-Nachweise und saubere Auspuff-Innenseite kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Filterservice', cost: '210–290 €', ifIgnored: 'Injektorverschleiß', damageCost: '750 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Dieselfilter & Bremsflüssigkeit wechseln', cost: '200–280 €', ifIgnored: 'Startprobleme & ABS-Korrosion', damageCost: '600–1.100 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'AGR-Reinigung & Keilrippenriemen-Satz', cost: '320–480 €', ifIgnored: 'Leistungsverlust / Notlauf', damageCost: '900–1.600 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplung + ZMS (Schalter) oder DCT-Prüfung', cost: '950–1.550 €', ifIgnored: 'Starkes Ruckeln & Getriebeschaden', damageCost: '1.800 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'DPF-Asche-Reinigung & Hinterachsbuchsen', cost: '480–850 €', ifIgnored: 'DPF-Stau & HU-Mangel', damageCost: '1.600–2.400 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Injektoren, Turboleitungen & Kettenspanner', cost: '1.100–1.850 €', ifIgnored: 'Startschwäche oder Kettenrasseln', damageCost: '2.800–4.200 €' }
                ]
              },
              ru: {
                headline: 'Проверенный цепной 1.7 CRDi — удачный выбор для трассы',
                strengths: [
                  'Крепкая архитектура U2 с долговечной цепью ГРМ.',
                  'Тяга 340 Н·м и запас хода более 1 200 км с баком 70 л.'
                ],
                watchouts: [
                  'Короткие городские поездки забивают сажевый фильтр и клапан ЕГР.',
                  'Двухмассовый маховик обычно просит замены на 150–200 тыс. км.'
                ],
                beforeYouBuy: [
                  'Запустите мотор полностью холодным и послушайте цепь и маховик.',
                  'Осмотрите патрубки наддува на предмет масляного запотевания.',
                  'Проверьте регулярность замены масла и чистоту выхлопной трубы.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО: масло и фильтры', cost: '€210–290', ifIgnored: 'Износ топливной аппаратуры', damageCost: '€750+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Топливный фильтр и тормозная жидкость', cost: '€200–280', ifIgnored: 'Трудный пуск и коррозия ABS', damageCost: '€600–1 100' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка ЕГР и комплект приводного ремня', cost: '€320–480', ifIgnored: 'Закоксовка и аварийный режим', damageCost: '€900–1 600' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление + ДММ (МКПП) или ревизия DCT', cost: '€950–1 550', ifIgnored: 'Сильные вибрации и износ КПП', damageCost: '€1 800+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Мойка DPF и задние сайлентблоки', cost: '€480–850', ifIgnored: 'Забитый фильтр и отказ ТО', damageCost: '€1 600–2 400' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Форсунки, трубки турбины и натяжитель цепи', cost: '€1 100–1 850', ifIgnored: 'Плохой пуск или треск цепи', damageCost: '€2 800–4 200' }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 7.7,
            badges: {
              en: ['Durable 6-MT', 'Long 6th Gear'],
              de: ['Robuste 6-Gang', 'Langer 6. Gang'],
              ru: ['Надёжная 6-МКПП', 'Длинная 6-я']
            }
          },
          buildQualityRust: {
            score: 7.5,
            badges: {
              en: ['Galvanized Body', 'Check Rear Bushes'],
              de: ['Verzinkter Aufbau', 'Buchsen prüfen'],
              ru: ['Оцинкованный кузов', 'Осмотреть рычаги']
            }
          },
          electronicsReliability: {
            score: 7.6,
            badges: {
              en: ['Low Fault Rate', 'Simple Switchgear'],
              de: ['Wenig Störungen', 'Klare Technik'],
              ru: ['Минимум сбоев', 'Простая сеть']
            }
          },
          rideNoiseComfort: {
            score: 7.6,
            badges: {
              en: ['~68 dB Highway', 'Supple Cruiser'],
              de: ['~68 dB Autobahn', 'Ruhiger Gleiter'],
              ru: ['~68 дБ трасса', 'Мягкий ход']
            }
          },
          interiorQualityFeatures: {
            score: 7.4,
            badges: {
              en: ['Soft-Touch Dash', 'Physical Buttons'],
              de: ['Soft-Touch-Cockpit', 'Echte Tasten'],
              ru: ['Мягкий пластик', 'Физ. кнопки']
            }
          },
          visibilityManeuverability: {
            score: 6.3,
            badges: {
              en: ['4.86m Length', '10.9m Turning'],
              de: ['4,86m Länge', '10,9m Wendekreis'],
              ru: ['Длина 4,86 м', 'Разворот 10,9 м']
            }
          },
          safetyProtection: {
            score: 7.9,
            badges: {
              en: ['5★ Euro NCAP', '7 Airbags'],
              de: ['5★ Euro NCAP', '7 Airbags'],
              ru: ['5★ Euro NCAP', '7 подушек']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.6,
            badges: {
              en: ['Huge Rear Room', '2.81m Wheelbase'],
              de: ['Riesiger Fond', '2,81m Radstand'],
              ru: ['Огромный ряд', 'База 2,81 м']
            }
          },
          interiorBootSpace: {
            score: 8.7,
            badges: {
              en: ['552L / 1,686L', '40/20/40 Fold'],
              de: ['552L / 1.686L', '40/20/40 klappbar'],
              ru: ['552 / 1 686 л', 'Спинка 40/20/40']
            }
          },
          payloadTowing: {
            score: 7.7,
            badges: {
              en: ['1,500 kg Braked', '100 kg Roof'],
              de: ['1.500 kg Zuglast', '100 kg Dach'],
              ru: ['Прицеп 1 500 кг', 'Крыша 100 кг']
            }
          },
          accelerationOvertaking: {
            score: 6.0,
            badges: {
              en: ['10.2s 0–100 km/h', '200 km/h Vmax'],
              de: ['10,2s 0–100 km/h', '200 km/h Vmax'],
              ru: ['10,2с до 100 км/ч', '200 км/ч макс.']
            }
          },
          midRangeTorquePassing: {
            score: 8.2,
            badges: {
              en: ['340 Nm @ 1,750 rpm', 'Strong Pull'],
              de: ['340 Nm ab 1.750/min', 'Starker Durchzug'],
              ru: ['340 Н·м с 1 750 об.', 'Мощная тяга']
            }
          },
          handlingAgility: {
            score: 6.7,
            badges: {
              en: ['Safe & Neutral', 'Light Steering'],
              de: ['Sicher & Neutral', 'Leichte Lenkung'],
              ru: ['Стабильное шасси', 'Лёгкий руль']
            }
          },
          brakingPerformance: {
            score: 7.6,
            badges: {
              en: ['~36.2m 100–0', '4× Disc Brakes'],
              de: ['~36,2m 100–0', '4× Scheiben'],
              ru: ['~36,2 м 100–0', '4× диски']
            }
          },
          efficiencyFuel: {
            score: 7.9,
            badges: {
              en: ['5.3–6.1 L/100km', '1,220 km Range'],
              de: ['5,3–6,1 L/100km', '1.220 km Reichw.'],
              ru: ['5,3–6,1 л/100 км', 'Запас 1 220 км']
            }
          },
          taxInsuranceNorm: {
            score: 6.4,
            badges: {
              en: ['Euro 6 Diesel', 'Moderate Tax'],
              de: ['Euro 6 Diesel', 'Mittlere Steuer'],
              ru: ['Euro 6 дизель', 'Средний налог']
            }
          },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: {
              en: ['Chain Durability', 'Affordable Parts'],
              de: ['Steuerkette', 'Faire Teile'],
              ru: ['Цепной ГРМ', 'Доступные детали']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Diesel fuel filter & gearbox oil inspection', de: 'Dieselfilter-Wechsel & Getriebeöl prüfen', ru: 'Замена топливного фильтра и проверка масла КПП' },
                  cost: '€160–€240'
                },
                {
                  when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' },
                  action: { en: 'Serpentine belt & idler pulley refresh', de: 'Keilrippenriemen & Umlenkrollen erneuern', ru: 'Замена приводного ремня и роликов' },
                  cost: '€190–€290'
                }
              ],
              critical: [
                {
                  when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' },
                  action: { en: 'EGR valve & intake manifold carbon cleaning', de: 'AGR-Ventil & Ansaugbrücke reinigen', ru: 'Чистка клапана ЕГР и впускного коллектора' },
                  cost: '€320–€520',
                  risk: { en: 'Restricted airflow and check-engine limp mode', de: 'Luftmangel und Notlauf bei Vollgas', ru: 'Потеря тяги и аварийный режим' },
                  damage: '€850–€1,400'
                },
                {
                  when: { en: '150,000–200,000 km', de: '150.000–200.000 km', ru: '150–200 тыс. км' },
                  action: { en: 'Dual-mass flywheel & clutch kit replacement', de: 'Zweimassenschwungrad & Kupplung erneuern', ru: 'Замена двухмассового маховика и сцепления' },
                  cost: '€950–€1,450',
                  risk: { en: 'Heavy idle rattle and gearbox input shaft wear', de: 'Starkes Klappern im Leerlauf & Getriebelast', ru: 'Грохот на холостых и нагрузка на КПП' },
                  damage: '€1,800–€2,600'
                }
              ]
            }
          },
          depreciationResale: {
            score: 7.1,
            badges: {
              en: ['Strong Value Buy', 'Steady Demand'],
              de: ['Preis-Leistung', 'Stabile Nachfrage'],
              ru: ['Выгодная цена', 'Ровный спрос']
            }
          }
        }
      },
      {
        id: '1.6-crdi-136',
        defaultGearboxId: '6-mt-dmf',
        gearboxes: [
          { id: '6-mt-dmf', isDefault: true },
          {
            id: '7-dct-dry',
            estUsedPrice: '€16,300',
            specOverrides: {
              sprint0100: '11.8 s',
              topSpeed: '192 km/h',
              realWorldFuel: '5.4–6.2 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 5.0,
                badges: {
                  en: ['11.8s 0–100 km/h', '192 km/h Vmax'],
                  de: ['11,8s 0–100 km/h', '192 km/h Vmax'],
                  ru: ['11,8с до 100 км/ч', '192 км/ч макс.']
                }
              },
              efficiencyFuel: {
                score: 7.8,
                badges: {
                  en: ['5.4–6.2 L/100km', 'Euro 6d-TEMP'],
                  de: ['5,4–6,2 L/100km', 'Euro 6d-TEMP'],
                  ru: ['5,4–6,2 л/100 км', 'Euro 6d-TEMP']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'diesel-u3',
        dossierGroup: 'standard-chassis',
        fuelType: 'diesel',
        hp: 136,
        drivetrain: 'FWD',
        engineBadge: '1.6L CRDi • 136 HP',
        engineSubLabel: {
          en: '1.6L Smartstream U3 (07/2018–06/2020) • 6-MT • 320 Nm',
          de: '1.6L Smartstream U3 (07/2018–06/2020) • 6-Gang • 320 Nm',
          ru: '1.6L Smartstream U3 (07/2018–06/2020) • 6-МКПП • 320 Н·м'
        },
        originalMsrp: { en: '€31,190 New', de: '31.190 € Neu', ru: '€31 190 новый' },
        estUsedPrice: '€15,400',
        perkLabel: {
          en: 'Euro 6d-TEMP AdBlue • Quiet Facelift',
          de: 'Euro 6d-TEMP AdBlue • Ruhiges Facelift',
          ru: 'Euro 6d-TEMP AdBlue • Тихий рестайлинг'
        },
        remarkablePositives: {
          en: [
            'Clean Euro 6d-TEMP emissions with SCR AdBlue',
            'Low real-world 5.1–5.9 L/100km fuel consumption',
            'Massive 552 L boot with 40/20/40 seats',
            'Refined facelift insulation and modern tech',
            'Strong 320 Nm mid-range torque for cruising'
          ],
          de: [
            'Saubere Euro-6d-TEMP-Einstufung dank SCR-AdBlue',
            'Sparsamer Praxisverbrauch von 5,1–5,9 L/100km',
            'Großer 552-L-Kofferraum mit 40/20/40-Rückbank',
            'Feinere Facelift-Dämmung und moderne Assistenz',
            'Souveräne 320 Nm Durchzug auf der Autobahn'
          ],
          ru: [
            'Экологичный Euro 6d-TEMP с системой AdBlue',
            'Низкий реальный расход 5,1–5,9 л/100 км',
            'Вместительный багажник 552 л и 40/20/40',
            'Улучшенная шумоизоляция рестайлинга',
            'Уверенная тяга 320 Н·м на трассе'
          ]
        },
        notableNegatives: {
          en: [
            'Timing belt requires scheduled interval replacement',
            'AdBlue NOx sensors add extra fault points',
            'Dry 7-DCT option dislikes slow city traffic',
            'Long 4.86 m body makes tight garages tricky',
            'Modest 11.0s sprint trails turbo rivals'
          ],
          de: [
            'Zahnriemen erfordert planmäßigen Wechselintervall',
            'AdBlue-NOx-Sensoren sind mögliche Fehlerquellen',
            'Optionales trockenes 7-DCT mag keinen Stau',
            '4,86 m Länge fordern Platz in Parkhäusern',
            'Gemütliche 11,0 s bis 100 km/h ohne Reserve'
          ],
          ru: [
            'Ремень ГРМ требует плановой замены по регламенту',
            'Датчики NOx и AdBlue добавляют риски ремонта',
            'Опциональный сухой 7-DCT не любит пробки',
            'Длина 4,86 м неудобна в тесных дворах',
            'Спокойный разгон 11,0 с до сотни'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.6L I4 CRDi U3 (Belt)',
            de: '1.6L Reihenvierzylinder CRDi (Riemen)',
            ru: '1.6L R4 CRDi U3 (Ремень)'
          },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '1,500 kg',
          sprint0100: '11.0 s',
          topSpeed: '195 km/h',
          peakTorque: '320 Nm @ 2,000–2,250 rpm',
          passingPunch: {
            en: 'Smooth · Good Cruise Pull',
            de: 'Ruhig · Guter Durchzug',
            ru: 'Ровная · Уверенный ход'
          },
          realWorldFuel: '5.1–5.9 L/100km',
          tankRange: '70 L (~1,270 km)',
          euroNorm: 'Euro 6d-TEMP',
          taxInsurance: '@tierMod',
          timingDrive: '@belt',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: {
              en: ['Belt-Driven U3', 'Euro 6d-TEMP SCR'],
              de: ['Zahnriemen-U3', 'Euro 6d-TEMP SCR'],
              ru: ['Ременной U3', 'Euro 6d-TEMP SCR']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.6L Inline-4 Smartstream CRDi (D4FE)',
                      de: '1.6L Reihenvierzylinder Smartstream CRDi (D4FE)',
                      ru: '1.6L рядный 4-цил. Smartstream CRDi (D4FE)'
                    }
                  },
                  { k: 'displacement', v: '1,598 cc' },
                  {
                    k: 'output',
                    v: { en: '100 kW (136 HP)', de: '100 kW (136 PS)', ru: '100 кВт (136 л.с.)' }
                  },
                  {
                    k: 'fuelTiming',
                    v: {
                      en: 'Diesel · Timing Belt',
                      de: 'Diesel · Zahnriemen',
                      ru: 'Дизель · Ремень ГРМ'
                    }
                  }
                ],
                note: {
                  en: 'Lighter aluminum-block facelift diesel with quieter operation, SCR AdBlue, and a scheduled timing belt.',
                  de: 'Leichterer Alu-Facelift-Diesel mit ruhigem Lauf, SCR-AdBlue und festem Zahnriemenintervall.',
                  ru: 'Более лёгкий алюминиевый дизель рестайлинга с тихой работой, AdBlue и ремнём ГРМ.'
                }
              },
              forcedInduction: '@turboDiesel',
              injection: '@commonRailDi'
            },
            dossier: {
              en: {
                headline: 'Modern Aluminum-Block 1.6 CRDi — Budget Belt & AdBlue Care',
                strengths: [
                  'Very quiet and efficient for a D-segment estate with Euro 6d-TEMP compliance.',
                  'Strong 1,270 km highway tank range keeps fuel stops rare.'
                ],
                watchouts: [
                  'Unlike the older 1.7 CRDi chain, the D4FE uses a dry timing belt that must be changed on schedule.',
                  'NOx sensors and AdBlue injectors can trigger warning messages past 100,000 km.'
                ],
                beforeYouBuy: [
                  'Ask for timing belt and water pump replacement proof on cars approaching 120,000 km or 6–8 years.',
                  'Check dashboard for AdBlue countdown warnings or check-engine lights.',
                  'Inspect oil level and verify clean annual service history.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil service & AdBlue top-ups', cost: '€220–€300', ifIgnored: 'SCR lock-out warning', damageCost: '€500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Fuel filter & brake fluid flush', cost: '€210–€290', ifIgnored: 'Hard cold starts & ABS wear', damageCost: '€650–€1,100' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–8 yrs', action: 'Timing belt kit + water pump replacement', cost: '€580–€860', ifIgnored: 'Belt snap destroys valvetrain', damageCost: '€2,800–€4,500' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'NOx sensor / AdBlue injector service & DMF check', cost: '€480–€1,100', ifIgnored: 'Emissions limp mode', damageCost: '€1,500+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'DPF cleaning & rear suspension bushes', cost: '€480–€850', ifIgnored: 'DPF blockage & failed MOT', damageCost: '€1,600–€2,400' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Injectors & turbocharger actuator overhaul', cost: '€1,100–€1,800', ifIgnored: 'Loss of boost or rough idle', damageCost: '€2,600–€3,800' }
                ]
              },
              de: {
                headline: 'Moderner 1.6 CRDi (U3) — Zahnriemen & AdBlue einplanen',
                strengths: [
                  'Sehr leise und sparsam mit moderner Euro-6d-TEMP-Abgasnorm.',
                  'Über 1.250 km Praxisreichweite dank 70-L-Tank.'
                ],
                watchouts: [
                  'Im Gegensatz zum 1.7 CRDi arbeitet der D4FE mit Zahnriemen — Wechselintervall strikt einhalten.',
                  'NOx-Sensoren und AdBlue-Dosierventil können jenseits von 100.000 km Probleme machen.'
                ],
                beforeYouBuy: [
                  'Bei 120.000 km oder 6–8 Jahren nach dem Beleg für den Zahnriemenwechsel fragen.',
                  'Kombiinstrument auf AdBlue-Restreichweite oder Warnmeldungen kontrollieren.',
                  'Ölstand und jährliches Serviceheft gegenprüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & AdBlue nachfüllen', cost: '220–300 €', ifIgnored: 'SCR-Startblockade', damageCost: '500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Dieselfilter & Bremsflüssigkeit', cost: '210–290 €', ifIgnored: 'Startprobleme & ABS-Verschleiß', damageCost: '650–1.100 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–8 J.', action: 'Zahnriemen-Kit inkl. Wasserpumpe wechseln', cost: '580–860 €', ifIgnored: 'Riemenriss / Motorschaden', damageCost: '2.800–4.500 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'NOx-Sensor / AdBlue-Düse & ZMS prüfen', cost: '480–1.100 €', ifIgnored: 'Notlauf durch Abgasfehler', damageCost: '1.500 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'DPF-Reinigung & Hinterachsbuchsen', cost: '480–850 €', ifIgnored: 'DPF-Stau & HU-Mangel', damageCost: '1.600–2.400 €' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Injektoren & Turbolader-Steller überholen', cost: '1.100–1.800 €', ifIgnored: 'Leistungsverlust / unrunder Lauf', damageCost: '2.600–3.800 €' }
                ]
              },
              ru: {
                headline: 'Современный 1.6 CRDi (U3) — следите за ремнём ГРМ и AdBlue',
                strengths: [
                  'Тихий и экономичный дизель стандарта Euro 6d-TEMP.',
                  'Огромный запас хода около 1 270 км на одном баке 70 л.'
                ],
                watchouts: [
                  'В отличие от цепного 1.7 CRDi, в D4FE стоит ремень ГРМ — важно менять его вовремя.',
                  'Датчики NOx и форсунка AdBlue могут потребовать ремонта после 100 тыс. км.'
                ],
                beforeYouBuy: [
                  'На машинах к 120 тыс. км или 6–8 годам требуйте подтверждение замены ремня ГРМ.',
                  'Проверьте отсутствие предупреждений по системе AdBlue на панели.',
                  'Осмотрите уровень масла и регулярность ТО.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла и долив AdBlue', cost: '€220–300', ifIgnored: 'Блокировка запуска SCR', damageCost: '€500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Топливный фильтр и тормозная жидкость', cost: '€210–290', ifIgnored: 'Трудный пуск и коррозия ABS', damageCost: '€650–1 100' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–8 лет', action: 'Замена комплекта ремня ГРМ с помпой', cost: '€580–860', ifIgnored: 'Обрыв ремня и удар клапанов', damageCost: '€2 800–4 500' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Датчик NOx / форсунка AdBlue и ДММ', cost: '€480–1 100', ifIgnored: 'Аварийный режим двигателя', damageCost: '€1 500+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Чистка DPF и задние сайлентблоки', cost: '€480–850', ifIgnored: 'Забитый DPF и провал ТО', damageCost: '€1 600–2 400' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Форсунки и актуатор турбокомпрессора', cost: '€1 100–1 800', ifIgnored: 'Потеря тяги и дымность', damageCost: '€2 600–3 800' }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 7.7,
            badges: { en: ['Durable 6-MT', 'Long 6th Gear'], de: ['Robuste 6-Gang', 'Langer 6. Gang'], ru: ['Надёжная 6-МКПП', 'Длинная 6-я'] }
          },
          buildQualityRust: {
            score: 7.6,
            badges: { en: ['Galvanized Body', 'Facelift Polish'], de: ['Verzinkter Aufbau', 'Facelift-Schliff'], ru: ['Оцинковка', 'Рестайлинг'] }
          },
          electronicsReliability: {
            score: 7.4,
            badges: { en: ['Extra SCR Sensors', 'Modern Assists'], de: ['Mehr SCR-Sensoren', 'Gute Assistenz'], ru: ['Датчики SCR', 'Ассистенты'] }
          },
          rideNoiseComfort: {
            score: 7.8,
            badges: { en: ['Quieter U3 Block', '~68 dB Highway'], de: ['Leiserer U3-Block', '~68 dB Autobahn'], ru: ['Тихий блок U3', '~68 дБ трасса'] }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: { en: ['Updated Trim', 'Physical Buttons'], de: ['Facelift-Cockpit', 'Echte Tasten'], ru: ['Обновл. салон', 'Физ. кнопки'] }
          },
          visibilityManeuverability: {
            score: 6.3,
            badges: { en: ['4.86m Length', '10.9m Turning'], de: ['4,86m Länge', '10,9m Wendekreis'], ru: ['Длина 4,86 м', 'Разворот 10,9 м'] }
          },
          safetyProtection: {
            score: 8.1,
            badges: { en: ['5★ Euro NCAP', 'Facelift Assists'], de: ['5★ Euro NCAP', 'FL-Assistenten'], ru: ['5★ Euro NCAP', 'Ассистенты FL'] }
          },
          passengerSpaceErgonomics: {
            score: 8.6,
            badges: { en: ['Huge Rear Room', '2.81m Wheelbase'], de: ['Riesiger Fond', '2,81m Radstand'], ru: ['Огромный ряд', 'База 2,81 м'] }
          },
          interiorBootSpace: {
            score: 8.7,
            badges: { en: ['552L / 1,686L', '40/20/40 Fold'], de: ['552L / 1.686L', '40/20/40 klappbar'], ru: ['552 / 1 686 л', 'Спинка 40/20/40'] }
          },
          payloadTowing: {
            score: 7.7,
            badges: { en: ['1,500 kg Braked', '100 kg Roof'], de: ['1.500 kg Zuglast', '100 kg Dach'], ru: ['Прицеп 1 500 кг', 'Крыша 100 кг'] }
          },
          accelerationOvertaking: {
            score: 5.4,
            badges: { en: ['11.0s 0–100 km/h', '195 km/h Vmax'], de: ['11,0s 0–100 km/h', '195 km/h Vmax'], ru: ['11,0с до 100 км/ч', '195 км/ч макс.'] }
          },
          midRangeTorquePassing: {
            score: 7.9,
            badges: { en: ['320 Nm @ 2,000 rpm', 'Smooth Pull'], de: ['320 Nm ab 2.000/min', 'Ruhiger Zug'], ru: ['320 Н·м с 2 000 об.', 'Ровная тяга'] }
          },
          handlingAgility: {
            score: 6.7,
            badges: { en: ['Safe & Neutral', 'Light Steering'], de: ['Sicher & Neutral', 'Leichte Lenkung'], ru: ['Стабильное шасси', 'Лёгкий руль'] }
          },
          brakingPerformance: {
            score: 7.6,
            badges: { en: ['~36.2m 100–0', '4× Disc Brakes'], de: ['~36,2m 100–0', '4× Scheiben'], ru: ['~36,2 м 100–0', '4× диски'] }
          },
          efficiencyFuel: {
            score: 8.1,
            badges: { en: ['5.1–5.9 L/100km', '1,270 km Range'], de: ['5,1–5,9 L/100km', '1.270 km Reichw.'], ru: ['5,1–5,9 л/100 км', 'Запас 1 270 км'] }
          },
          taxInsuranceNorm: {
            score: 6.9,
            badges: { en: ['Euro 6d-TEMP', 'Moderate Tax'], de: ['Euro 6d-TEMP', 'Faire Steuer'], ru: ['Euro 6d-TEMP', 'Средний налог'] }
          },
          maintenanceRepairCosts: {
            score: 7.2,
            badges: { en: ['Timing Belt Kit', 'AdBlue Sensors'], de: ['Zahnriemen-Kit', 'AdBlue-Sensoren'], ru: ['Ремень ГРМ', 'Датчики AdBlue'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '120,000 km / 6–8 yrs', de: '120.000 km / 6–8 Jahre', ru: '120 000 км / 6–8 лет' },
                  action: { en: 'Timing belt kit, tensioner & water pump replacement', de: 'Zahnriemen-Kit inkl. Spannrolle & Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ, роликов и помпы' },
                  cost: '€580–€860'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Diesel fuel filter & gearbox oil inspection', de: 'Dieselfilter-Wechsel & Getriebeöl prüfen', ru: 'Замена топливного фильтра и проверка масла КПП' },
                  cost: '€170–€250'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'NOx sensor / AdBlue dosing injector replacement', de: 'NOx-Sensor / AdBlue-Dosierventil erneuern', ru: 'Замена датчика NOx и форсунки AdBlue' },
                  cost: '€480–€950',
                  risk: { en: 'SCR countdown lock-out preventing restart', de: 'SCR-Warnung bis zur Startblockade', ru: 'Ограничение запуска по системе SCR' },
                  damage: '€1,200–€1,900'
                },
                {
                  when: { en: '150,000–200,000 km', de: '150.000–200.000 km', ru: '150–200 тыс. км' },
                  action: { en: 'Dual-mass flywheel & clutch kit replacement', de: 'Zweimassenschwungrad & Kupplung erneuern', ru: 'Замена двухмассового маховика и сцепления' },
                  cost: '€950–€1,450',
                  risk: { en: 'Heavy idle rattle and gearbox input shaft wear', de: 'Starkes Klappern & Getriebebelastung', ru: 'Грохот на холостых и износ КПП' },
                  damage: '€1,800–€2,600'
                }
              ]
            }
          },
          depreciationResale: {
            score: 7.3,
            badges: { en: ['Euro 6d Demand', 'Fair Resale'], de: ['Euro-6d-Bonus', 'Solider Restwert'], ru: ['Спрос на 6d', 'Ровная цена'] }
          }
        }
      },
      {
        id: '2.0-cvvl-163',
        defaultGearboxId: '6-mt-sc',
        gearboxes: [
          { id: '6-mt-sc', isDefault: true },
          {
            id: '6-at',
            estUsedPrice: '€14,100',
            specOverrides: {
              sprint0100: '10.5 s',
              topSpeed: '202 km/h',
              realWorldFuel: '7.8–8.8 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: {
                score: 5.9,
                badges: {
                  en: ['10.5s 0–100 km/h', '202 km/h Vmax'],
                  de: ['10,5s 0–100 km/h', '202 km/h Vmax'],
                  ru: ['10,5с до 100 км/ч', '202 км/ч макс.']
                }
              },
              efficiencyFuel: {
                score: 5.3,
                badges: {
                  en: ['7.8–8.8 L/100km', 'Smooth 6-AT'],
                  de: ['7,8–8,8 L/100km', 'Sanfte 6-AT'],
                  ru: ['7,8–8,8 л/100 км', 'Плавный 6-АКПП']
                }
              }
            }
          }
        ],
        buyerFitGroup: 'petrol-na',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 163,
        drivetrain: 'FWD',
        engineBadge: '2.0L CVVL • 163 HP',
        engineSubLabel: {
          en: '2.0L Nu Naturally Aspirated (09/2016–06/2018) • 6-MT • 196 Nm',
          de: '2.0L Nu Sauger (09/2016–06/2018) • 6-Gang • 196 Nm',
          ru: '2.0L Nu Атмосферник (09/2016–06/2018) • 6-МКПП • 196 Н·м'
        },
        originalMsrp: { en: '€26,990 New', de: '26.990 € Neu', ru: '€26 990 новый' },
        estUsedPrice: '€13,200',
        perkLabel: {
          en: 'No Turbo • Port Injection Simplicity',
          de: 'Ohne Turbo • Saugrohreinspritzung',
          ru: 'Без турбины • Простой впрыск'
        },
        remarkablePositives: {
          en: [
            'Simple naturally aspirated engine without turbo',
            'Optional smooth 6-speed torque-converter auto',
            'Massive 552 L boot with 40/20/40 seats',
            'Quiet, refined cabin suited for calm cruising',
            'No DPF, DMF, or direct-injection carbon risk'
          ],
          de: [
            'Schlichter Sauger ohne Turbolader-Komplexität',
            'Optional sanfte 6-Stufen-Wandlerautomatik',
            'Großer 552-L-Kofferraum mit 40/20/40-Rückbank',
            'Ruhiges Cockpit für entspanntes Reisen',
            'Kein DPF-, ZMS- oder Verkokungsrisiko'
          ],
          ru: [
            'Простой атмосферный мотор без турбины',
            'Опциональный плавный 6-ст. гидроавтомат',
            'Огромный багажник 552 л и 40/20/40',
            'Тихий салон для спокойных поездок',
            'Нет DPF, ДММ и нагара на впускных клапанах'
          ]
        },
        notableNegatives: {
          en: [
            'Modest 196 Nm needs revs for highway overtakes',
            'Higher real-world 7.4–8.4 L/100km petrol use',
            'Early Nu engines need oil-consumption checks',
            'Long 4.86 m body complicates tight parking',
            'Feels less effortless than diesel at speed'
          ],
          de: [
            'Schmale 196 Nm brauchen beim Überholen Drehzahl',
            'Höherer Verbrauch von 7,4–8,4 L/100km Benzin',
            'Bei Nu-Motoren Ölverbrauch und Kaltstart prüfen',
            '4,86 m Länge erschweren enge Parklücken',
            'Auf der Autobahn weniger souverän als Diesel'
          ],
          ru: [
            'Скромные 196 Н·м требуют оборотов на обгоне',
            'Повышенный расход 7,4–8,4 л/100 км',
            'Стоит проверить расход масла и задиры на холодную',
            'Длина 4,86 м мешает в тесных паркингах',
            'На трассе уступает дизелю в эластичности'
          ]
        },
        specOverrides: {
          engineName: {
            en: '2.0L I4 CVVL Nu (Port)',
            de: '2.0L Reihenvierzylinder CVVL Sauger',
            ru: '2.0L R4 CVVL Nu (Атмосф.)'
          },
          forcedInduction: '@na',
          injection: '@port',
          gearbox: '@manual6',
          clutchDmf: '@singleClutch',
          towingBraked: '1,500 kg',
          sprint0100: '9.4 s',
          topSpeed: '208 km/h',
          peakTorque: '196 Nm @ 4,800 rpm',
          passingPunch: {
            en: 'Linear · Needs Downshifts',
            de: 'Linear · Braucht Drehzahl',
            ru: 'Линейная · Нужны обороты'
          },
          realWorldFuel: '7.4–8.4 L/100km',
          tankRange: '70 L (~885 km)',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierLowMod',
          timingDrive: '@chain',
          serviceWear: '@tierLow'
        },
        subStats: {
          powertrainDurability: {
            score: 7.8,
            badges: {
              en: ['No Turbo / No DPF', 'Port Injection'],
              de: ['Ohne Turbo/DPF', 'Saugrohreinspritzung'],
              ru: ['Без турбины и DPF', 'Простой впрыск']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '2.0L Inline-4 Nu CVVL Naturally Aspirated (G4ND)',
                      de: '2.0L Reihenvierzylinder Nu CVVL Sauger (G4ND)',
                      ru: '2.0L рядный 4-цил. Nu CVVL атмосферный (G4ND)'
                    }
                  },
                  { k: 'displacement', v: '1,999 cc' },
                  {
                    k: 'output',
                    v: { en: '120 kW (163 HP)', de: '120 kW (163 PS)', ru: '120 кВт (163 л.с.)' }
                  },
                  {
                    k: 'fuelTiming',
                    v: {
                      en: 'Petrol · Timing Chain',
                      de: 'Benzin · Steuerkette',
                      ru: 'Бензин · Цепь ГРМ'
                    }
                  }
                ],
                note: {
                  en: 'Port-injected Nu 2.0 avoids direct-injection carbon buildup and turbo repairs; listen carefully for cold-start piston slap.',
                  de: 'Der Saugrohreinspritzer vermeidet Verkokung und Turboschäden; beim Kaltstart auf Kolbenkipper-Geräusche achten.',
                  ru: 'Простой атмосферник с распределённым впрыском; на холодную стоит послушать работу поршневой.'
                }
              },
              forcedInduction: '@naNoTurbo',
              injection: '@portInj'
            },
            dossier: {
              en: {
                headline: 'Uncomplicated Port-Injected 2.0 — Check Cold Start & Oil History',
                strengths: [
                  'No turbocharger, dual-mass flywheel, or particulate filter failures.',
                  'Port injection keeps intake valves clean over long ownership.'
                ],
                watchouts: [
                  'Some Nu-family 2.0 blocks can develop mild piston-skirt ticking or oil consumption on neglected examples.',
                  'Higher fuel consumption than diesel or 1.6 T-GDI on fast autobahn trips.'
                ],
                beforeYouBuy: [
                  'Listen dead cold for rhythmic ticking that does not fade after 15 seconds.',
                  'Pull the dipstick to verify clean, full oil level and check service stamps.',
                  'Verify cooling fan operation and radiator seams for weeping.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual synthetic oil & air filter changes', cost: '€170–€230', ifIgnored: 'Varnish & ring wear', damageCost: '€500+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Spark plugs & brake fluid flush', cost: '€180–€260', ifIgnored: 'Misfires & ABS wear', damageCost: '€550–€950' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Coolant flush & accessory belt check', cost: '€200–€310', ifIgnored: 'Overheating or belt snap', damageCost: '€950–€1,700' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Manual clutch kit or ATF refresh', cost: '€480–€780', ifIgnored: 'Clutch slip / harsh shifts', damageCost: '€1,100+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Rear multi-link bushes & dampers', cost: '€460–€760', ifIgnored: 'Tyre wear & MOT failure', damageCost: '€1,000+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain tensioner & catalytic converter', cost: '€680–€1,200', ifIgnored: 'Chain rattle or emissions failure', damageCost: '€2,200–€3,600' }
                ]
              },
              de: {
                headline: 'Unkomplizierter 2.0-Sauger — Kaltstart und Ölhistorie prüfen',
                strengths: [
                  'Kein Turbolader, kein Zweimassenschwungrad und kein DPF-Risiko.',
                  'Saugrohreinspritzung hält Einlassventile dauerhaft sauber.'
                ],
                watchouts: [
                  'Einzelne Nu-2.0-Motoren neigen bei Wartungsstau zu Tickern im Kaltlauf oder leichtem Ölverbrauch.',
                  'Auf schnellen Autobahn-Etappen deutlich durstiger als Diesel oder 1.6 T-GDI.'
                ],
                beforeYouBuy: [
                  'Motor absolut kalt starten und auf deutliches Tickern achten, das nach 15 s nicht abklingt.',
                  'Ölstand und Ölfarbe am Peilstab kontrollieren und jährliche Wechsel belegen lassen.',
                  'Kühlmittelschläuche und Kühler auf Feuchtigkeitssspuren prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Öl- & Luftfilterwechsel', cost: '170–230 €', ifIgnored: 'Ölkohle & Ringverschleiß', damageCost: '500 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '180–260 €', ifIgnored: 'Zündaussetzer & ABS-Verschleiß', damageCost: '550–950 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Kühlmittel & Keilrippenriemen prüfen', cost: '200–310 €', ifIgnored: 'Überhitzung oder Riemenriss', damageCost: '950–1.700 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Kupplungssatz (Schalter) oder ATF-Service', cost: '480–780 €', ifIgnored: 'Rutschen / ruppige Schaltung', damageCost: '1.100 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Hinterachsbuchsen & Stoßdämpfer', cost: '460–760 €', ifIgnored: 'Reifenverschleiß & HU-Mangel', damageCost: '1.000 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Kettenspanner & Katalysator prüfen', cost: '680–1.200 €', ifIgnored: 'Kettenrasseln oder AU-Ausfall', damageCost: '2.200–3.600 €' }
                ]
              },
              ru: {
                headline: 'Простой атмосферный 2.0 — проверьте холодный пуск и масло',
                strengths: [
                  'Нет турбины, двухмассового маховика и сажевого фильтра.',
                  'Распределённый впрыск сохраняет впускные клапаны чистыми.'
                ],
                watchouts: [
                  'Отдельные моторы Nu 2.0 без должного ухода склонны к расходу масла и стуку на холодную.',
                  'На высокой скорости заметно прожорливее дизеля и 1.6 T-GDI.'
                ],
                beforeYouBuy: [
                  'Послушайте холодный запуск: посторонний стук не должен сохраняться дольше 15 секунд.',
                  'Проверьте уровень масла на щупе и регулярность его замены.',
                  'Осмотрите радиатор и патрубки охлаждения на следы подтёков.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодная замена масла и фильтров', cost: '€170–230', ifIgnored: 'Коксование колец', damageCost: '€500+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Свечи зажигания и тормозная жидкость', cost: '€180–260', ifIgnored: 'Пропуски и коррозия ABS', damageCost: '€550–950' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Антифриз и проверка приводного ремня', cost: '€200–310', ifIgnored: 'Перегрев или обрыв ремня', damageCost: '€950–1 700' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Сцепление (МКПП) или масло АКПП', cost: '€480–780', ifIgnored: 'Пробуксовка или толчки', damageCost: '€1 100+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Задние сайлентблоки и амортизаторы', cost: '€460–760', ifIgnored: 'Износ шин и провал ТО', damageCost: '€1 000+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Натяжитель цепи и катализатор', cost: '€680–1 200', ifIgnored: 'Треск цепи или ошибки выхлопа', damageCost: '€2 200–3 600' }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 7.9,
            badges: { en: ['Simple 6-MT', 'Optional 6-AT'], de: ['Einfache 6-Gang', 'Optional 6-AT'], ru: ['Простая 6-МКПП', 'Опц. 6-АКПП'] }
          },
          buildQualityRust: {
            score: 7.5,
            badges: { en: ['Galvanized Body', 'Check Rear Bushes'], de: ['Verzinkter Aufbau', 'Buchsen prüfen'], ru: ['Оцинкованный кузов', 'Осмотреть рычаги'] }
          },
          electronicsReliability: {
            score: 7.8,
            badges: { en: ['Fewest Sensors', 'Simple Layout'], de: ['Wenig Sensoren', 'Robuste Elektrik'], ru: ['Минимум датчиков', 'Простая электрика'] }
          },
          rideNoiseComfort: {
            score: 7.5,
            badges: { en: ['Smooth Idle', 'Quiet Cruiser'], de: ['Ruhiger Leerlauf', 'Leiser Gleiter'], ru: ['Тихий холостой', 'Комфортный ход'] }
          },
          interiorQualityFeatures: {
            score: 7.4,
            badges: { en: ['Soft-Touch Dash', 'Physical Buttons'], de: ['Soft-Touch-Cockpit', 'Echte Tasten'], ru: ['Мягкий пластик', 'Физ. кнопки'] }
          },
          visibilityManeuverability: {
            score: 6.3,
            badges: { en: ['4.86m Length', '10.9m Turning'], de: ['4,86m Länge', '10,9m Wendekreis'], ru: ['Длина 4,86 м', 'Разворот 10,9 м'] }
          },
          safetyProtection: {
            score: 7.9,
            badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] }
          },
          passengerSpaceErgonomics: {
            score: 8.6,
            badges: { en: ['Huge Rear Room', '2.81m Wheelbase'], de: ['Riesiger Fond', '2,81m Radstand'], ru: ['Огромный ряд', 'База 2,81 м'] }
          },
          interiorBootSpace: {
            score: 8.7,
            badges: { en: ['552L / 1,686L', '40/20/40 Fold'], de: ['552L / 1.686L', '40/20/40 klappbar'], ru: ['552 / 1 686 л', 'Спинка 40/20/40'] }
          },
          payloadTowing: {
            score: 7.7,
            badges: { en: ['1,500 kg Braked', '100 kg Roof'], de: ['1.500 kg Zuglast', '100 kg Dach'], ru: ['Прицеп 1 500 кг', 'Крыша 100 кг'] }
          },
          accelerationOvertaking: {
            score: 6.6,
            badges: { en: ['9.4s 0–100 km/h', '208 km/h Vmax'], de: ['9,4s 0–100 km/h', '208 km/h Vmax'], ru: ['9,4с до 100 км/ч', '208 км/ч макс.'] }
          },
          midRangeTorquePassing: {
            score: 5.1,
            badges: { en: ['196 Nm @ 4,800 rpm', 'Needs Revs'], de: ['196 Nm bei 4.800/min', 'Braucht Drehzahl'], ru: ['196 Н·м / 4 800 об.', 'Любит обороты'] }
          },
          handlingAgility: {
            score: 6.8,
            badges: { en: ['Lighter Nose', 'Neutral Balance'], de: ['Leichtere Front', 'Neutral & Sicher'], ru: ['Лёгкий передок', 'Нейтральное шасси'] }
          },
          brakingPerformance: {
            score: 7.6,
            badges: { en: ['~36.2m 100–0', '4× Disc Brakes'], de: ['~36,2m 100–0', '4× Scheiben'], ru: ['~36,2 м 100–0', '4× диски'] }
          },
          efficiencyFuel: {
            score: 5.7,
            badges: { en: ['7.4–8.4 L/100km', '70L Tank'], de: ['7,4–8,4 L/100km', '70L Tank'], ru: ['7,4–8,4 л/100 км', 'Бак 70 л'] }
          },
          taxInsuranceNorm: {
            score: 6.8,
            badges: { en: ['Euro 6 Petrol', 'Lower Tax'], de: ['Euro 6 Benziner', 'Günstige Steuer'], ru: ['Euro 6 бензин', 'Низкий налог'] }
          },
          maintenanceRepairCosts: {
            score: 8.1,
            badges: { en: ['No Turbo / No DPF', 'Low Parts Cost'], de: ['Kein Turbo / DPF', 'Günstige Teile'], ru: ['Без турбины и DPF', 'Дёшево в ТО'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: { en: 'Iridium spark plugs & coolant inspection', de: 'Zündkerzen wechseln & Kühlmittel prüfen', ru: 'Замена свечей и проверка антифриза' },
                  cost: '€170–€250'
                },
                {
                  when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' },
                  action: { en: 'Accessory drive belt & tensioner refresh', de: 'Keilrippenriemen & Spanner erneuern', ru: 'Замена приводного ремня и натяжителя' },
                  cost: '€180–€260'
                }
              ],
              critical: [
                {
                  when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' },
                  action: { en: 'Catalytic converter inspection (if oil consumption rises)', de: 'Katalysator prüfen (bei erhöhtem Ölverbrauch)', ru: 'Осмотр катализатора при росте расхода масла' },
                  cost: '€650–€1,150',
                  risk: { en: 'Ceramic dust entering cylinders / emissions fail', de: 'Keramikstaub im Brennraum / AU-Ausfall', ru: 'Разрушение сот / провал техосмотра' },
                  damage: '€2,200–€3,800'
                },
                {
                  when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' },
                  action: { en: 'Rear multi-link bushes & shock absorbers', de: 'Hinterachsbuchsen & Stoßdämpfer', ru: 'Сайлентблоки задней многорычажки и амортизаторы' },
                  cost: '€460–€760',
                  risk: { en: 'Uneven tyre wear & imprecise rear tracking', de: 'Sägezahn-Reifen & unruhiges Heck', ru: 'Износ шин и рыскание кормы' },
                  damage: '€1,000+'
                }
              ]
            }
          },
          depreciationResale: {
            score: 7.3,
            badges: { en: ['Affordable Entry', 'City Buyer Demand'], de: ['Günstiger Einstieg', 'Gefragt in Städten'], ru: ['Доступный вход', 'Спрос в городе'] }
          }
        }
      },
      {
        id: '1.6-tgdi-180',
        defaultGearboxId: '7-dct-dry',
        gearboxes: [{ id: '7-dct-dry', isDefault: true }],
        buyerFitGroup: 'petrol-turbo',
        dossierGroup: 'standard-chassis',
        fuelType: 'petrol',
        hp: 180,
        drivetrain: 'FWD',
        engineBadge: '1.6L T-GDI • 180 HP',
        engineSubLabel: {
          en: '1.6L Gamma Turbo (07/2018–06/2020) • 7-DCT • 265 Nm',
          de: '1.6L Gamma Turbo (07/2018–06/2020) • 7-DCT • 265 Nm',
          ru: '1.6L Gamma Турбо (07/2018–06/2020) • 7-DCT • 265 Н·м'
        },
        originalMsrp: { en: '€32,990 New', de: '32.990 € Neu', ru: '€32 990 новый' },
        estUsedPrice: '€16,800',
        perkLabel: {
          en: 'Brisk 180 HP Turbo • Facelift Flagship',
          de: 'Flotter 180-PS-Turbo • Facelift-Topmodell',
          ru: 'Бодрый турбо 180 л.с. • Топ рестайлинга'
        },
        remarkablePositives: {
          en: [
            'Strong 265 Nm turbo petrol punch from low revs',
            'Brisk 8.7s sprint and 210 km/h top speed',
            'Massive 552 L boot with 40/20/40 seats',
            'Euro 6d-TEMP with refined facelift cabin',
            'Chain-driven Gamma engine with no belt cost'
          ],
          de: [
            'Kräftiger 265-Nm-Turbobenziner schon ab niedrigen Touren',
            'Flotter 8,7-s-Sprint und 210 km/h Spitze',
            'Großer 552-L-Kofferraum mit 40/20/40-Rückbank',
            'Euro 6d-TEMP und feines Facelift-Cockpit',
            'Steuerkette ohne Zahnriemen-Wechselkosten'
          ],
          ru: [
            'Бодрая тяга 265 Н·м уже с низких оборотов',
            'Быстрый разгон 8,7 с и 210 км/ч макс.',
            'Просторный багажник 552 л и 40/20/40',
            'Euro 6d-TEMP и оснащение рестайлинга',
            'Цепной привод ГРМ без замены ремня'
          ]
        },
        notableNegatives: {
          en: [
            'Mandatory dry 7-DCT dislikes heavy stop-and-go',
            'Direct injection risks intake-valve carbon over time',
            'Noticeable 7.2–8.2 L/100km real fuel use',
            'Long 4.86 m body complicates tight parking',
            'Higher purchase price than older 1.7 CRDi'
          ],
          de: [
            'Zwingendes trockenes 7-DCT leidet im Dauerstau',
            'Direkteinspritzung kann langfristig verkoken',
            'Spürbarer Praxisverbrauch von 7,2–8,2 L/100km',
            '4,86 m Länge erschweren enge Parklücken',
            'Höherer Gebrauchtpreis als der 1.7 CRDi'
          ],
          ru: [
            'Обязательный сухой 7-DCT не любит пробки',
            'Прямой впрыск со временем копит нагар на клапанах',
            'Заметный расход 7,2–8,2 л/100 км',
            'Длина 4,86 м мешает на тесных парковках',
            'Заметно дороже дорестайлового 1.7 CRDi'
          ]
        },
        specOverrides: {
          engineName: {
            en: '1.6L I4 T-GDI Gamma (Chain)',
            de: '1.6L Reihenvierzylinder T-GDI (Kette)',
            ru: '1.6L R4 T-GDI Gamma (Цепь)'
          },
          forcedInduction: '@turbo',
          injection: '@direct',
          gearbox: '@dsg7Dry',
          clutchDmf: '@dualClutchDry',
          towingBraked: '1,500 kg',
          sprint0100: '8.7 s',
          topSpeed: '210 km/h',
          peakTorque: '265 Nm @ 1,500–4,500 rpm',
          passingPunch: {
            en: 'Brisk · Broad Torque Band',
            de: 'Flott · Breites Drehzahlband',
            ru: 'Бодрая · Широкая полка момента'
          },
          realWorldFuel: '7.2–8.2 L/100km',
          tankRange: '70 L (~910 km)',
          euroNorm: 'Euro 6d-TEMP',
          taxInsurance: '@tierMod',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.3,
            badges: {
              en: ['Gamma Turbo Chain', 'Check Short Trips'],
              de: ['Gamma-Turbo (Kette)', 'Kurzstrecke prüfen'],
              ru: ['Турбо Gamma (цепь)', 'Провер. прогрев']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '1.6L Inline-4 Gamma T-GDI Turbo (G4FJ)',
                      de: '1.6L Reihenvierzylinder Gamma T-GDI Turbo (G4FJ)',
                      ru: '1.6L рядный 4-цил. Gamma T-GDI турбо (G4FJ)'
                    }
                  },
                  { k: 'displacement', v: '1,591 cc' },
                  {
                    k: 'output',
                    v: { en: '132 kW (180 HP)', de: '132 kW (180 PS)', ru: '132 кВт (180 л.с.)' }
                  },
                  {
                    k: 'fuelTiming',
                    v: {
                      en: 'Petrol · Timing Chain · GPF',
                      de: 'Benzin · Steuerkette · OPF',
                      ru: 'Бензин · Цепь ГРМ · GPF'
                    }
                  }
                ],
                note: {
                  en: 'Well-proven 1.6 turbo petrol with broad torque band; frequent short trips can cause mild oil dilution and intake deposits.',
                  de: 'Bewährter 1.6-Turbobenziner mit breitem Drehzahlband; viel Kurzstrecke begünstigt Ölverdünnung und Verkokung.',
                  ru: 'Проверенный турбомотор 1.6 с ровной тягой; короткие поездки ускоряют разжижение масла и нагар.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Punchy 1.6 T-GDI — Watch Oil Dilution & Dry 7-DCT Pairing',
                strengths: [
                  'Strong everyday performance with 265 Nm plateau from 1,500 to 4,500 rpm.',
                  'Timing chain eliminates costly belt intervals.'
                ],
                watchouts: [
                  'Direct injection plus frequent short trips can cause oil fuel dilution and carbon buildup on intake valves.',
                  'Mandatory D7UF1 7-speed dry DCT clutch pack needs smooth driving in stop-and-go congestion.'
                ],
                beforeYouBuy: [
                  'Test cold-to-warm 7-DCT uphill takeoffs for any clutch judder.',
                  'Sniff the oil filler cap for strong raw-fuel odor (short-trip dilution).',
                  'Confirm annual oil changes every 10,000–12,000 km.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Short 10,000–12,000 km oil changes', cost: '€190–€260', ifIgnored: 'Fuel dilution & chain wear', damageCost: '€600+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Iridium spark plugs & brake fluid', cost: '€210–€310', ifIgnored: 'High-load misfires', damageCost: '€600–€1,000' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Intake valve cleaning & boost pipe inspection', cost: '€380–€580', ifIgnored: 'Rough idle & lost power', damageCost: '€900–€1,600' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Dry 7-DCT dual-clutch pack replacement', cost: '€1,400–€2,100', ifIgnored: 'Takeoff judder & limp mode', damageCost: '€2,400+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'Turbo wastegate / oil feed check & rear bushes', cost: '€520–€880', ifIgnored: 'Boost leaks & tyre wear', damageCost: '€1,400+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'Timing chain kit & high-pressure fuel pump', cost: '€950–€1,550', ifIgnored: 'Chain skip or hard starts', damageCost: '€2,600–€4,000' }
                ]
              },
              de: {
                headline: 'Kräftiger 1.6 T-GDI — Ölverdünnung & trockenes 7-DCT beachten',
                strengths: [
                  'Souveräne Alltagsleistung mit 265 Nm Plateau von 1.500 bis 4.500/min.',
                  'Steuerkette spart feste Zahnriemen-Wechselkosten.'
                ],
                watchouts: [
                  'Direkteinspritzung und Kurzstrecke können Ölverdünnung und Einlassventil-Verkokung fördern.',
                  'Das serienmäßige trockene 7-DCT verschleißt bei häufigem Stau schneller.'
                ],
                beforeYouBuy: [
                  'Anfahrverhalten des 7-DCT an leichter Steigung auf Ruckeln prüfen.',
                  'Öldeckel kurz auf starken Benzingeruch (Kurzstrecken-Ölverdünnung) prüfen.',
                  'Regelmäßige Ölwechsel alle 10–12 Tkm kontrollieren.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Kurze Ölwechsel alle 10–12 Tkm', cost: '190–260 €', ifIgnored: 'Ölverdünnung & Kettenverschleiß', damageCost: '600 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Zündkerzen & Bremsflüssigkeit', cost: '210–310 €', ifIgnored: 'Zündaussetzer unter Last', damageCost: '600–1.000 €' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Einlassventil-Reinigung & Ladeluftstrecke prüfen', cost: '380–580 €', ifIgnored: 'Unrunder Lauf & Leistungsverlust', damageCost: '900–1.600 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Trockenes 7-DCT Kupplungspaket erneuern', cost: '1.400–2.100 €', ifIgnored: 'Anfahrruckeln & Notlauf', damageCost: '2.400 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'Turbolader-Wastegate & Hinterachsbuchsen', cost: '520–880 €', ifIgnored: 'Ladedruckverlust & Reifenverschleiß', damageCost: '1.400 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'Steuerketten-Kit & Hochdruckpumpe', cost: '950–1.550 €', ifIgnored: 'Steuerzeiten-Sprung / Startprobleme', damageCost: '2.600–4.000 €' }
                ]
              },
              ru: {
                headline: 'Бодрый 1.6 T-GDI — следите за маслом и сухим 7-DCT',
                strengths: [
                  'Уверенная динамика с полкой 265 Н·м от 1 500 до 4 500 об/мин.',
                  'Цепь ГРМ избавляет от плановой замены ремня.'
                ],
                watchouts: [
                  'Прямой впрыск и частые короткие поездки вызывают разжижение масла бензином и нагар.',
                  'Обязательный сухой робот 7-DCT чувствителен к пробкам.'
                ],
                beforeYouBuy: [
                  'Проверьте старт в горку на отсутствие вибраций 7-DCT.',
                  'Понюхайте маслозаливную горловину на запах бензина.',
                  'Убедитесь в замене масла каждые 10–12 тыс. км.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Замена масла каждые 10–12 тыс. км', cost: '€190–260', ifIgnored: 'Разжижение масла и износ цепи', damageCost: '€600+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Иридиевые свечи и тормозная жидкость', cost: '€210–310', ifIgnored: 'Пропуски под нагрузкой', damageCost: '€600–1 000' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка впускных клапанов и патрубков наддува', cost: '€380–580', ifIgnored: 'Неровный ход и потеря тяги', damageCost: '€900–1 600' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Замена сухого комплекта сцепления 7-DCT', cost: '€1 400–2 100', ifIgnored: 'Дрожь при старте и перегрев', damageCost: '€2 400+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Проверка вестгейта турбины и задних рычагов', cost: '€520–880', ifIgnored: 'Потеря наддува и износ шин', damageCost: '€1 400+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Комплект цепи ГРМ и ТНВД', cost: '€950–1 550', ifIgnored: 'Перескок цепи или плохой пуск', damageCost: '€2 600–4 000' }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 6.4,
            badges: { en: ['Quick Dry 7-DCT', 'Check Judder'], de: ['Schnelles 7-DCT', 'Anfahren prüfen'], ru: ['Быстрый 7-DCT', 'Проверить рывки'] }
          },
          buildQualityRust: {
            score: 7.6,
            badges: { en: ['Galvanized Body', 'Facelift Polish'], de: ['Verzinkter Aufbau', 'Facelift-Schliff'], ru: ['Оцинковка', 'Рестайлинг'] }
          },
          electronicsReliability: {
            score: 7.4,
            badges: { en: ['Facelift Assists', 'Mod. Complexity'], de: ['FL-Assistenten', 'Mittlere Technik'], ru: ['Ассистенты FL', 'Средняя сеть'] }
          },
          rideNoiseComfort: {
            score: 7.7,
            badges: { en: ['Quiet Turbo Block', '~68 dB Highway'], de: ['Leiser Turbo', '~68 dB Autobahn'], ru: ['Тихий турбо', '~68 дБ трасса'] }
          },
          interiorQualityFeatures: {
            score: 7.5,
            badges: { en: ['Updated Trim', 'Physical Buttons'], de: ['Facelift-Cockpit', 'Echte Tasten'], ru: ['Обновл. салон', 'Физ. кнопки'] }
          },
          visibilityManeuverability: {
            score: 6.3,
            badges: { en: ['4.86m Length', '10.9m Turning'], de: ['4,86m Länge', '10,9m Wendekreis'], ru: ['Длина 4,86 м', 'Разворот 10,9 м'] }
          },
          safetyProtection: {
            score: 8.1,
            badges: { en: ['5★ Euro NCAP', 'Facelift Assists'], de: ['5★ Euro NCAP', 'FL-Assistenten'], ru: ['5★ Euro NCAP', 'Ассистенты FL'] }
          },
          passengerSpaceErgonomics: {
            score: 8.6,
            badges: { en: ['Huge Rear Room', '2.81m Wheelbase'], de: ['Riesiger Fond', '2,81m Radstand'], ru: ['Огромный ряд', 'База 2,81 м'] }
          },
          interiorBootSpace: {
            score: 8.7,
            badges: { en: ['552L / 1,686L', '40/20/40 Fold'], de: ['552L / 1.686L', '40/20/40 klappbar'], ru: ['552 / 1 686 л', 'Спинка 40/20/40'] }
          },
          payloadTowing: {
            score: 7.7,
            badges: { en: ['1,500 kg Braked', '100 kg Roof'], de: ['1.500 kg Zuglast', '100 kg Dach'], ru: ['Прицеп 1 500 кг', 'Крыша 100 кг'] }
          },
          accelerationOvertaking: {
            score: 7.1,
            badges: { en: ['8.7s 0–100 km/h', '210 km/h Vmax'], de: ['8,7s 0–100 km/h', '210 km/h Vmax'], ru: ['8,7с до 100 км/ч', '210 км/ч макс.'] }
          },
          midRangeTorquePassing: {
            score: 7.0,
            badges: { en: ['265 Nm @ 1,500 rpm', 'Broad Plateau'], de: ['265 Nm ab 1.500/min', 'Breites Band'], ru: ['265 Н·м с 1 500 об.', 'Широкая полка'] }
          },
          handlingAgility: {
            score: 7.0,
            badges: { en: ['Neutral & Safe', '180 HP Pace'], de: ['Neutral & Sicher', '180-PS-Temperament'], ru: ['Нейтральное шасси', 'Темп 180 л.с.'] }
          },
          brakingPerformance: {
            score: 7.6,
            badges: { en: ['~36.2m 100–0', '4× Disc Brakes'], de: ['~36,2m 100–0', '4× Scheiben'], ru: ['~36,2 м 100–0', '4× диски'] }
          },
          efficiencyFuel: {
            score: 5.9,
            badges: { en: ['7.2–8.2 L/100km', '910 km Range'], de: ['7,2–8,2 L/100km', '910 km Reichw.'], ru: ['7,2–8,2 л/100 км', 'Запас 910 км'] }
          },
          taxInsuranceNorm: {
            score: 6.7,
            badges: { en: ['Euro 6d-TEMP', 'Moderate Tax'], de: ['Euro 6d-TEMP', 'Faire Steuer'], ru: ['Euro 6d-TEMP', 'Средний налог'] }
          },
          maintenanceRepairCosts: {
            score: 6.9,
            badges: { en: ['Direct-Inj. Care', 'Dry DCT Budget'], de: ['DI-Pflege', '7-DCT einplanen'], ru: ['Уход за DI', 'Бюджет на DCT'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '45,000–60,000 km / 4 yrs', de: '45.000–60.000 km / 4 Jahre', ru: '45–60 тыс. км / 4 года' },
                  action: { en: 'Iridium spark plugs & coolant inspection', de: 'Zündkerzen wechseln & Kühlmittel prüfen', ru: 'Замена свечей и проверка антифриза' },
                  cost: '€210–€310'
                },
                {
                  when: { en: '90,000–120,000 km', de: '90.000–120.000 km', ru: '90–120 тыс. км' },
                  action: { en: 'Intake valve carbon check & DCT gear oil', de: 'Einlassventile prüfen & DCT-Getriebeöl', ru: 'Осмотр впуска на нагар и масло DCT' },
                  cost: '€320–€520'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Dry 7-DCT clutch pack & actuator replacement', de: 'Trockenes 7-DCT Kupplungspaket erneuern', ru: 'Замена сухого сцепления 7-DCT и актуатора' },
                  cost: '€1,400–€2,100',
                  risk: { en: 'Takeoff judder or overheating limp mode', de: 'Starkes Anfahrruckeln / Überhitzung', ru: 'Дрожь при старте и перегрев' },
                  damage: '€1,800–€2,600'
                },
                {
                  when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' },
                  action: { en: 'Turbocharger wastegate / oil feed line service', de: 'Turbolader-Wastegate & Ölleitung prüfen', ru: 'Ревизия вестгейта и маслоподачи турбины' },
                  cost: '€550–€980',
                  risk: { en: 'Rattling boost control or oil weeping', de: 'Ladedruckverlust oder Ölverlust', ru: 'Потеря наддува или течь масла' },
                  damage: '€1,600–€2,500'
                }
              ]
            }
          },
          depreciationResale: {
            score: 7.4,
            badges: { en: ['Scarce Facelift', 'Solid Demand'], de: ['Seltenes Facelift', 'Gute Nachfrage'], ru: ['Редкий рестайл', 'Хороший спрос'] }
          }
        }
      },
      {
        id: '2.0-gdi-phev-205',
        defaultGearboxId: '6-at-phev',
        gearboxes: [{ id: '6-at-phev', isDefault: true }],
        buyerFitGroup: 'phev',
        dossierGroup: 'standard-chassis',
        fuelType: 'hybrid',
        hp: 205,
        drivetrain: 'FWD',
        engineBadge: '2.0L GDI PHEV • 205 HP',
        engineSubLabel: {
          en: '2.0L Plug-In Hybrid (09/2016–06/2020) • 6-AT • 375 Nm',
          de: '2.0L Plug-in-Hybrid (09/2016–06/2020) • 6-AT • 375 Nm',
          ru: '2.0L Плагин-гибрид (09/2016–06/2020) • 6-АКПП • 375 Н·м'
        },
        originalMsrp: { en: '€41,990 New', de: '41.990 € Neu', ru: '€41 990 новый' },
        estUsedPrice: '€16,500',
        perkLabel: {
          en: 'Plug-In Electric Commute • 6-AT Smoothness',
          de: 'Elektrisch pendeln • Sanfte 6-AT',
          ru: 'Электроход в городе • Плавный 6-АКПП'
        },
        remarkablePositives: {
          en: [
            'Smooth 205 HP hybrid drive with 6-speed auto',
            'Up to 45–55 km real electric city range',
            'Huge 375 Nm system torque for effortless pulls',
            'Low tax and strong used-price depreciation drop',
            'Generous D-segment rear cabin legroom'
          ],
          de: [
            'Geschmeidiger 205-PS-Hybrid mit 6-Stufen-Automatik',
            'Etwa 45–55 km echte E-Reichweite im Alltag',
            'Kräftige 375 Nm Systemdrehmoment im Durchzug',
            'Günstige Steuer & starker Wertverlust beim Erstkäufer',
            'Großzügige Beinfreiheit im D-Segment-Fond'
          ],
          ru: [
            'Плавный гибрид 205 л.с. с обычным 6-АКПП',
            'Около 45–55 км реального пробега на электричестве',
            'Мощные 375 Н·м суммарного крутящего момента',
            'Низкий налог и выгодная цена на вторичке',
            'Просторный задний ряд D-класса'
          ]
        },
        notableNegatives: {
          en: [
            'Battery cuts estate boot from 552 L to 440 L',
            'Extra hybrid weight blunts cornering agility',
            'Slow 3.3 kW AC onboard charging (no fast charge)',
            'Higher HV repair risk outside factory warranty',
            'Smaller 55 L fuel tank on depleted highway trips'
          ],
          de: [
            'Akku schrumpft den Kofferraum von 552 auf 440 L',
            'Hohes Zusatzgewicht mindert Kurvenagilität',
            'Nur langsames 3,3-kW-AC-Laden (kein Schnellladen)',
            'Teurere HV-Komponenten außerhalb der Garantie',
            'Kleinerer 55-L-Tank auf leeren Autobahn-Etappen'
          ],
          ru: [
            'Батарея уменьшает багажник с 552 до 440 л',
            'Лишняя масса снижает собранность в поворотах',
            'Медленная зарядка AC 3,3 кВт (нет быстрой)',
            'Дорогие высоковольтные узлы вне гарантии',
            'Уменьшенный бак 55 л на пустой трассе'
          ]
        },
        specOverrides: {
          engineName: {
            en: '2.0L GDI PHEV + 50 kW E-Motor',
            de: '2.0L GDI PHEV + 50-kW-E-Motor',
            ru: '2.0L GDI PHEV + эл. мотор 50 кВт'
          },
          forcedInduction: '@hybridEMotor',
          injection: '@direct',
          gearbox: '@auto6',
          clutchDmf: '@torqueConv',
          bootVolume: '440 L / 1,574 L',
          towingBraked: '1,500 kg',
          sprint0100: '9.7 s',
          topSpeed: '192 km/h',
          peakTorque: '375 Nm (System)',
          passingPunch: {
            en: 'Strong · Instant E-Assist',
            de: 'Kräftig · Sofortiger E-Schub',
            ru: 'Мощная · Мгновенный эл. отклик'
          },
          realWorldFuel: '4.2–5.4 L/100km',
          tankRange: '55 L + 11.3 kWh (~900 km)',
          euroNorm: 'Euro 6 / 6d-TEMP',
          taxInsurance: '@tierLow',
          timingDrive: '@chain',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.6,
            badges: {
              en: ['Nu GDI + E-Motor', 'Check HV Battery'],
              de: ['Nu-GDI + E-Motor', 'HV-Akku prüfen'],
              ru: ['Nu GDI + эл. мотор', 'Проверить батарею']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  {
                    k: 'fullName',
                    v: {
                      en: '2.0L Inline-4 GDI Plug-In Hybrid (G4NG)',
                      de: '2.0L Reihenvierzylinder GDI Plug-in-Hybrid (G4NG)',
                      ru: '2.0L рядный 4-цил. GDI плагин-гибрид (G4NG)'
                    }
                  },
                  { k: 'displacement', v: '1,999 cc' },
                  {
                    k: 'output',
                    v: {
                      en: '151 kW (205 HP) System',
                      de: '151 kW (205 PS) System',
                      ru: '151 кВт (205 л.с.) система'
                    }
                  },
                  {
                    k: 'hybridBattery',
                    v: {
                      en: '9.8–11.26 kWh Li-Po · 3.3 kW AC',
                      de: '9,8–11,26 kWh Li-Po · 3,3 kW AC',
                      ru: '9,8–11,26 кВт·ч Li-Po · 3,3 кВт AC'
                    }
                  }
                ],
                note: {
                  en: 'Combines an Atkinson-cycle 2.0 GDI petrol unit with a 50 kW electric motor and stepped 6-speed auto for smooth daily commuting.',
                  de: 'Kombiniert einen 2.0-GDI-Benziner im Atkinson-Zyklus mit 50-kW-E-Motor und gestufter 6-Stufen-Automatik.',
                  ru: 'Сочетает бензиновый 2.0 GDI (Аткинсон) с электромотором 50 кВт и классическим 6-АКПП.'
                }
              },
              forcedInduction: '@hybridEMotor',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Smooth Plug-In Cruiser — Test Charge Port & Battery Health',
                strengths: [
                  'Stepped 6-speed automatic avoids CVT drone while delivering instant electric torque.',
                  'Strong used-market value after heavy first-owner depreciation.'
                ],
                watchouts: [
                  'Onboard 3.3 kW AC charger takes ~3.5 hours for a full charge; check charge-port locking pins.',
                  'High-voltage clutch actuator fluid and battery cooling intake must stay clean.'
                ],
                beforeYouBuy: [
                  'Verify full charge shows realistic ~45–55 km indicated electric range.',
                  'Check rear brake discs for heavy rust from regenerative braking.',
                  'Confirm charging cable is present and charge-port door locks cleanly.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45,000 km / 1–3 yrs', action: 'Annual oil change & brake disc wipe-down', cost: '€190–€260', ifIgnored: 'Corroded rear discs', damageCost: '€450+' },
                  { tier: 'yellow', km: '45,000–90,000 km / 3–6 yrs', action: 'Hybrid clutch actuator fluid & SP-IV check', cost: '€240–€350', ifIgnored: 'Jerky EV-to-ICE transitions', damageCost: '€900+' },
                  { tier: 'orange', km: '90,000–130,000 km / 6–9 yrs', action: 'Battery cooling fan clean & spark plugs', cost: '€260–€390', ifIgnored: 'Battery derating in summer', damageCost: '€1,100–€1,800' },
                  { tier: 'orange', km: '130,000–175,000 km / 8–12 yrs', action: 'Rear brake discs/calipers & multi-link bushes', cost: '€580–€920', ifIgnored: 'Seized rear caliper / MOT fail', damageCost: '€1,200+' },
                  { tier: 'orange', km: '175,000–215,000 km / 11–14 yrs', action: 'A6MF2H hybrid oil & onboard charger check', cost: '€420–€780', ifIgnored: 'Charging faults / harsh shifts', damageCost: '€1,900+' },
                  { tier: 'red', km: '215,000–250,000+ km / 13–16 yrs', action: 'HV battery cell health & inverter cooling pump', cost: '€950–€2,600', ifIgnored: 'Reduced EV range / HV fault', damageCost: '€3,500–€6,000' }
                ]
              },
              de: {
                headline: 'Geschmeidiger Plug-in-Kombi — Ladebuchse & Akku genau testen',
                strengths: [
                  'Gestufte 6-Stufen-Automatik vermeidet CVT-Aufheulen bei direktem E-Schub.',
                  'Sehr attraktive Gebrauchtpreise nach hohem Wertverlust des Erstbesitzers.'
                ],
                watchouts: [
                  '3,3-kW-Bordlader braucht ca. 3,5 Std. für eine volle Ladung; Verriegelung der Ladeklappe prüfen.',
                  'Hydraulikflüssigkeit des Hybrid-Trennkupplungsaktuators regelmäßig prüfen lassen.'
                ],
                beforeYouBuy: [
                  'Bei vollem Akku auf realistische ca. 45–55 km E-Reichweitenanzeige achten.',
                  'Hintere Bremsscheiben auf Rost durch Rekuperation prüfen.',
                  'Ladekabel und saubere Funktion der Ladeklappen-Verriegelung testen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45.000 km / 1–3 J.', action: 'Jährlicher Ölwechsel & Bremsen freibremsen', cost: '190–260 €', ifIgnored: 'Rostige Bremsscheiben hinten', damageCost: '450 €+' },
                  { tier: 'yellow', km: '45.000–90.000 km / 3–6 J.', action: 'Hybrid-Aktuatoröl & SP-IV-Getriebeöl prüfen', cost: '240–350 €', ifIgnored: 'Ruppiger Übergang E/Benzin', damageCost: '900 €+' },
                  { tier: 'orange', km: '90.000–130.000 km / 6–9 J.', action: 'Akku-Lüfter reinigen & Zündkerzen', cost: '260–390 €', ifIgnored: 'Leistungsdrosselung im Sommer', damageCost: '1.100–1.800 €' },
                  { tier: 'orange', km: '130.000–175.000 km / 8–12 J.', action: 'Hintere Bremsen & Mehrlenker-Buchsen', cost: '580–920 €', ifIgnored: 'Fester Bremssattel / HU-Mangel', damageCost: '1.200 €+' },
                  { tier: 'orange', km: '175.000–215.000 km / 11–14 J.', action: 'A6MF2H-Ölwechsel & Bordlader prüfen', cost: '420–780 €', ifIgnored: 'Ladefehler / harte Schaltungen', damageCost: '1.900 €+' },
                  { tier: 'red', km: '215.000–250.000+ km / 13–16 J.', action: 'HV-Zellcheck & Inverter-Kühlpumpe', cost: '950–2.600 €', ifIgnored: 'Reichweitenverlust / HV-Fehler', damageCost: '3.500–6.000 €' }
                ]
              },
              ru: {
                headline: 'Плавный плагин-гибрид — проверьте зарядку и состояние батареи',
                strengths: [
                  'Классический 6-АКПП без воя вариатора с мгновенной электротягой.',
                  'Выгодная цена на вторичке после падения от высокого прайса нового авто.'
                ],
                watchouts: [
                  'Зарядка AC 3,3 кВт занимает около 3,5 часов; проверьте фиксатор лючка зарядки.',
                  'Следите за чистотой охлаждения батареи и жидкостью актуатора гибридной муфты.'
                ],
                beforeYouBuy: [
                  'На полностью заряженном авто проверьте запас хода (ориентир 45–55 км).',
                  'Осмотрите задние тормозные диски на коррозию от редкого торможения.',
                  'Проверьте наличие зарядного кабеля и фиксацию пистолета.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '0–45 тыс. км / 1–3 г.', action: 'Ежегодное ТО и профилактика задних тормозов', cost: '€190–260', ifIgnored: 'Коррозия задних дисков', damageCost: '€450+' },
                  { tier: 'yellow', km: '45–90 тыс. км / 3–6 лет', action: 'Жидкость актуатора и проверка SP-IV', cost: '€240–350', ifIgnored: 'Толчки при подключении ДВС', damageCost: '€900+' },
                  { tier: 'orange', km: '90–130 тыс. км / 6–9 лет', action: 'Чистка вентилятора ВВБ и замена свечей', cost: '€260–390', ifIgnored: 'Снижение отдачи в жару', damageCost: '€1 100–1 800' },
                  { tier: 'orange', km: '130–175 тыс. км / 8–12 лет', action: 'Задние тормоза и сайлентблоки подвески', cost: '€580–920', ifIgnored: 'Закисший суппорт / отказ ТО', damageCost: '€1 200+' },
                  { tier: 'orange', km: '175–215 тыс. км / 11–14 лет', action: 'Замена масла A6MF2H и диагностика OBC', cost: '€420–780', ifIgnored: 'Отказ зарядки / толчки КПП', damageCost: '€1 900+' },
                  { tier: 'red', km: '215–250+ тыс. км / 13–16 лет', action: 'Диагностика ячеек ВВБ и помпы инвертора', cost: '€950–2 600', ifIgnored: 'Падение запаса хода / сбой ВВБ', damageCost: '€3 500–6 000' }
                ]
              }
            }
          },
          transmissionDriveline: {
            score: 7.9,
            badges: { en: ['6-AT Hybrid Drive', 'No CVT Drone'], de: ['6-AT Hybridantrieb', 'Kein CVT-Heulen'], ru: ['Гибридный 6-АКПП', 'Без воя вариатора'] }
          },
          buildQualityRust: {
            score: 7.5,
            badges: { en: ['Galvanized Body', 'Check Rear Discs'], de: ['Verzinkter Aufbau', 'Bremsen prüfen'], ru: ['Оцинковка', 'Проверить диски'] }
          },
          electronicsReliability: {
            score: 7.2,
            badges: { en: ['HV Modules', 'Check Charge Port'], de: ['HV-Module', 'Ladeport prüfen'], ru: ['Блоки ВВБ', 'Проверить порт'] }
          },
          rideNoiseComfort: {
            score: 8.1,
            badges: { en: ['Silent EV Mode', 'Calm Cruiser'], de: ['Lautlos im E-Modus', 'Ruhiger Gleiter'], ru: ['Тихий электроход', 'Мягкий ход'] }
          },
          interiorQualityFeatures: {
            score: 7.6,
            badges: { en: ['High Base Spec', 'Physical Buttons'], de: ['Top-Ausstattung', 'Echte Tasten'], ru: ['Богатая база', 'Физ. кнопки'] }
          },
          visibilityManeuverability: {
            score: 6.3,
            badges: { en: ['4.86m Length', '10.9m Turning'], de: ['4,86m Länge', '10,9m Wendekreis'], ru: ['Длина 4,86 м', 'Разворот 10,9 м'] }
          },
          safetyProtection: {
            score: 8.0,
            badges: { en: ['5★ Euro NCAP', '7 Airbags'], de: ['5★ Euro NCAP', '7 Airbags'], ru: ['5★ Euro NCAP', '7 подушек'] }
          },
          passengerSpaceErgonomics: {
            score: 8.5,
            badges: { en: ['Huge Rear Room', '2.81m Wheelbase'], de: ['Riesiger Fond', '2,81m Radstand'], ru: ['Огромный ряд', 'База 2,81 м'] }
          },
          interiorBootSpace: {
            score: 7.4,
            badges: { en: ['440L / 1,574L', 'Raised Floor'], de: ['440L / 1.574L', 'Hoher Boden'], ru: ['440 / 1 574 л', 'Поднятый пол'] }
          },
          payloadTowing: {
            score: 7.7,
            badges: { en: ['1,500 kg Braked', '100 kg Roof'], de: ['1.500 kg Zuglast', '100 kg Dach'], ru: ['Прицеп 1 500 кг', 'Крыша 100 кг'] }
          },
          accelerationOvertaking: {
            score: 6.2,
            badges: { en: ['9.7s 0–100 km/h', '192 km/h Vmax'], de: ['9,7s 0–100 km/h', '192 km/h Vmax'], ru: ['9,7с до 100 км/ч', '192 км/ч макс.'] }
          },
          midRangeTorquePassing: {
            score: 9.1,
            badges: { en: ['375 Nm System', 'Instant E-Assist'], de: ['375 Nm System', 'Sofort-E-Schub'], ru: ['375 Н·м система', 'Мгновенный отклик'] }
          },
          handlingAgility: {
            score: 6.2,
            badges: { en: ['Heavier HV Curb', 'Comfort-First'], de: ['Höheres Gewicht', 'Komfortbetont'], ru: ['Тяжелее на ходу', 'Акцент на комфорт'] }
          },
          brakingPerformance: {
            score: 7.6,
            badges: { en: ['~36.2m 100–0', 'Regen + Discs'], de: ['~36,2m 100–0', 'Rekup. + Scheibe'], ru: ['~36,2 м 100–0', 'Рекуп. + диски'] }
          },
          efficiencyFuel: {
            score: 9.1,
            badges: { en: ['4.2–5.4 L/100km', '45–55 km EV'], de: ['4,2–5,4 L/100km', '45–55 km E'], ru: ['4,2–5,4 л/100 км', '45–55 км EV'] }
          },
          taxInsuranceNorm: {
            score: 8.1,
            badges: { en: ['PHEV Tax Benefit', 'Low Fuel Bill'], de: ['PHEV-Steuerbonus', 'Niedrige Kosten'], ru: ['Льготный налог', 'Экономия топлива'] }
          },
          maintenanceRepairCosts: {
            score: 7.3,
            badges: { en: ['Regen Brakes Last', 'HV Check Smart'], de: ['Lange Bremse', 'HV prüfen'], ru: ['Долгие тормоза', 'Осмотр ВВБ'] },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000–80,000 km / 4 yrs', de: '60.000–80.000 km / 4 Jahre', ru: '60–80 тыс. км / 4 года' },
                  action: { en: 'Hybrid clutch actuator fluid & SP-IV ATF check', de: 'Hybrid-Aktuatoröl & SP-IV-ATF prüfen', ru: 'Проверка жидкости актуатора и SP-IV ATF' },
                  cost: '€240–€350'
                },
                {
                  when: { en: '90,000 km / 6 yrs', de: '90.000 km / 6 Jahre', ru: '90 000 км / 6 лет' },
                  action: { en: 'HV battery cooling intake & inverter coolant check', de: 'HV-Akku-Lüftung & Inverter-Kühlmittel prüfen', ru: 'Очистка вентиляции ВВБ и антифриз инвертора' },
                  cost: '€180–€290'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: { en: 'Onboard AC charger (OBC) / charge-port actuator', de: 'Bordlader (OBC) / Ladeport-Verriegelung', ru: 'Бортовое зарядное (OBC) / замок порта' },
                  cost: '€650–€1,450',
                  risk: { en: 'Vehicle refuses to AC charge from wallbox', de: 'Fahrzeug lädt nicht mehr an Wallbox/Steckdose', ru: 'Автомобиль перестаёт заряжаться от сети' },
                  damage: '€1,600–€2,600'
                },
                {
                  when: { en: '130,000–200,000 km', de: '130.000–200.000 km', ru: '130–200 тыс. км' },
                  action: { en: 'Corroded rear brake discs & seized caliper sliders', de: 'Verrostete hintere Bremsscheiben & Sättel', ru: 'Коррозия задних дисков и закисшие суппорты' },
                  cost: '€420–€680',
                  risk: { en: 'Drag, uneven braking & MOT failure', de: 'Schleifende Bremse & HU-Mangel', ru: 'Подклинивание и провал техосмотра' },
                  damage: '€950+'
                }
              ]
            }
          },
          depreciationResale: {
            score: 6.9,
            badges: { en: ['Steep Initial Drop', 'Used Value Play'], de: ['Hoher Erstverlust', 'Günstig gebraucht'], ru: ['Сильно подешевел', 'Выгодная покупка'] }
          }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Auroraschwarz Metallic', code: 'ABP', hex: '#14161a', glow: 'rgba(55, 65, 81, 0.22)', isDefault: true },
    { name: 'Snow White Pearl', code: 'SWP', hex: '#f1f2ee', glow: 'rgba(241, 242, 238, 0.18)' },
    { name: 'Platinum Graphite', code: 'ABT', hex: '#4c5157', glow: 'rgba(76, 81, 87, 0.20)' },
    { name: 'Silky Silver', code: '4SS', hex: '#b6bcc2', glow: 'rgba(182, 188, 194, 0.18)' },
    { name: 'Gravity Blue Metallic', code: 'B4U', hex: '#233349', glow: 'rgba(35, 51, 73, 0.22)' },
    { name: 'Runway Red', code: 'CR5', hex: '#8e1b24', glow: 'rgba(142, 27, 36, 0.22)' },
    { name: 'Steel Gray', code: 'KLG', hex: '#6d747b', glow: 'rgba(109, 116, 123, 0.20)' }
  ],
  engineDates: {
    '1.7-crdi-141': '11/2015–06/2018',
    '1.6-crdi-136': '07/2018–06/2020',
    '2.0-cvvl-163': '09/2016–06/2018',
    '1.6-tgdi-180': '07/2018–06/2020',
    '2.0-gdi-phev-205': '09/2016–06/2020'
  },
  inDepth: {
    defaultEngineId: '1.7-crdi-141',
    defaultGroupKey: 'diesel-u2',
    verdict: {
      en: 'The Kia Optima (JF) Sportswagon is one of Europe’s **quietest value bargains** in the D-segment estate market. Compared with a similarly aged VW Passat or Škoda Superb, it undercuts rivals on used price while delivering **executive rear legroom**, crisp exterior styling, and generous standard equipment including heated seats, cameras, and navigation.\n\nIts character is firmly **calm motorway cruiser** rather than driver’s car: steering is light and neutral, and non-GT engines prioritize smoothness over punch. The chain-driven **1.7 CRDi (141 PS) manual** is the standout high-mileage buy, while post-2018 facelift models add refined sound insulation, **1.6 CRDi (Euro 6d-TEMP)**, and the punchy **1.6 T-GDI (180 PS)**.\n\nWatchouts center on the **dry 7-speed DCT** in heavy urban traffic, scheduled **timing belt changes** on the 1.6 CRDi, and the smaller **440 L boot** on the Plug-in Hybrid. Buy a **Spirit-trim manual** with clean annual oil history for maximum space and equipment per Euro.',
      de: 'Der Kia Optima (JF) Sportswagon gehört zu den **stärksten Preis-Leistungs-Tipps** unter den Mittelklasse-Kombis. Im Vergleich zu gleich alten VW Passat oder Škoda Superb bietet er spürbar **günstigere Gebrauchtwagenpreise** bei riesiger Beinfreiheit im Fond, elegantem Design und üppiger Serienausstattung.\n\nSein Charakter ist klar auf **ruhiges Langstrecken-Cruisen** ausgelegt: Die Lenkung arbeitet leicht und neutral, die Non-GT-Motoren setzen auf Komfort statt Sportlichkeit. Der kettengetriebene **1.7 CRDi (141 PS) als Handschalter** ist der souveräne Vielfahrer-Tipp, während das Facelift ab 2018 bessere Dämmung, den **1.6 CRDi (Euro 6d-TEMP)** und den flotten **1.6 T-GDI (180 PS)** brachte.\n\nPrüfpunkte sind vor allem das **trockene 7-Gang-DCT** im Stadtstau, der **Zahnriemenwechsel** beim 1.6 CRDi sowie der kleinere **440-L-Kofferraum** beim Plug-in-Hybrid. Ein gepflegter **Spirit-Handschalter** mit lückenlosem Scheckheft liefert maximalen Gegenwert pro Euro.',
      ru: 'Kia Optima (JF) Sportswagon — один из **самых выгодных универсалов D-класса** на европейском вторичном рынке. По сравнению с VW Passat или Škoda Superb он заметно **доступнее по цене**, но предлагает огромный задний ряд, выразительный дизайн и богатое оснащение.\n\nПо характеру это **спокойный трассовый круизер**: руль лёгкий и нейтральный, а версии без GT делают ставку на плавность и комфорт. Цепной **1.7 CRDi (141 л.с.) на механике** остаётся самым удачным выбором для больших пробегов, а рестайлинг 2018 года добавил улучшенную шумоизоляцию, **1.6 CRDi (Euro 6d-TEMP)** и бодрый **1.6 T-GDI (180 л.с.)**.\n\nПри покупке стоит внимательно проверить **сухой робот 7-DCT** в пробках, регламент **ремня ГРМ** у 1.6 CRDi и учитывать уменьшенный до **440 л багажник** у плагин-гибрида. Оптимальная находка — ухоженная версия **Spirit** с прозрачной историей обслуживания.'
    },
    engineCosts: {
      '1.7-crdi-141': { group: 'diesel-u2', avgFuelL100: 5.7, fuelPrice: 1.64, tax: 230, ins: 680, service: 310 },
      '1.6-crdi-136': { group: 'diesel-u3', avgFuelL100: 5.5, fuelPrice: 1.64, tax: 210, ins: 690, service: 340 },
      '2.0-cvvl-163': { group: 'petrol-na', avgFuelL100: 7.9, fuelPrice: 1.72, tax: 168, ins: 620, service: 270 },
      '1.6-tgdi-180': { group: 'petrol-turbo', avgFuelL100: 7.7, fuelPrice: 1.72, tax: 164, ins: 670, service: 320 },
      '2.0-gdi-phev-205': { group: 'phev', avgFuelL100: 4.8, fuelPrice: 1.72, tax: 40, ins: 710, service: 330 }
    },
    groups: {
      'diesel-u2': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Mid-Field', note: 'Strong chassis and lighting results; watch rear brake corrosion.' },
            { source: 'ADAC Pannenstatistik', value: 'Low Breakdowns', note: 'Proven U2 chain diesel rarely strands highway commuters.' },
            { source: 'Owner Survey', value: 'Strong Value Score', note: 'Praise for rear room, warranty legacy, and quiet cruising.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solides Mittelfeld', note: 'Gute Werte bei Fahrwerk und Licht; hintere Bremsen beobachten.' },
            { source: 'ADAC Pannenstatistik', value: 'Wenig Pannen', note: 'Bewährter U2-Ketten-Diesel bleibt auf Langstrecken zuverlässig.' },
            { source: 'Käufer-Feedback', value: 'Starkes Preis-Leistung', note: 'Viel Lob für Platzangebot, Ausstattung und ruhigen Lauf.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкий середняк', note: 'Хорошие оценки по свету и кузову; проверять задние тормоза.' },
            { source: 'ADAC Pannenstatistik', value: 'Редкие поломки', note: 'Цепной дизель U2 надёжен при регулярных поездках по трассе.' },
            { source: 'Опрос владельцев', value: 'Выгодный выбор', note: 'Хвалят просторный салон, оснащение и тишину на ходу.' }
          ]
        },
        extendedChecks: {
          en: [
            'Listen to cold idle for timing-chain rattle or dual-mass flywheel knock.',
            'Inspect rear brake discs and rear multi-link bushes for rust/play.',
            'Test optional dry 7-DCT on an incline for shudder before buying.'
          ],
          de: [
            'Kaltstart auf Kettenrasseln oder Klopfen vom Zweimassenschwungrad prüfen.',
            'Hintere Bremsscheiben und Mehrlenker-Buchsen auf Rost oder Spiel checken.',
            'Optionales trockenes 7-DCT an einer Steigung auf Anfahrruckeln testen.'
          ],
          ru: [
            'Послушайте холодный пуск на предмет шума цепи и маховика.',
            'Осмотрите задние диски и сайлентблоки многорычажки.',
            'Проверьте опциональный сухой 7-DCT при старте в подъём.'
          ]
        },
        savingsNote: {
          en: 'Avoids costly timing-belt intervals while undercutting German D-segment rivals by thousands on the used market.',
          de: 'Spart feste Zahnriemenwechsel und liegt gebraucht spürbar unter vergleichbaren Passat- oder Superb-Preisen.',
          ru: 'Экономит на замене ремня ГРМ и стоит на вторичке заметно дешевле Passat и Superb.'
        },
        market: {
          supplyDemand: {
            en: 'Highest-volume JF variant in Germany and Europe with wide choice of ex-lease estates.',
            de: 'Häufigste JF-Variante in Deutschland mit breitem Angebot an gepflegten Leasing-Rückläufern.',
            ru: 'Самая массовая версия JF в Европе с большим выбором ухоженных универсалов.'
          },
          sweetSpot: {
            en: '2016–2018 Spirit manual with <120,000 km and full Kia history (€11,500–€13,800).',
            de: 'Baujahr 2016–2018 als Spirit-Handschalter unter 120 Tkm mit Scheckheft (11.500–13.800 €).',
            ru: '2016–2018 г.в. Spirit на механике до 120 тыс. км с историей (€11 500–13 800).'
          },
          outlook3to5yr: {
            en: 'Gradual depreciation (~€8,500–€10,200 in 3–5 yrs) anchored by practical family appeal.',
            de: 'Ruhiger Wertverlauf (ca. 8.500–10.200 € in 3–5 Jahren) dank hohem Familiennutzen.',
            ru: 'Плавная потеря цены (€8 500–10 200 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Check panoramic glass roof drains and rear tailgate camera for moisture.',
            'Verify clean DPF regeneration history if previously driven mostly in town.'
          ],
          de: [
            'Abläufe des Panoramadachs und die Rückfahrkamera auf Feuchtigkeit prüfen.',
            'Bei früherem Stadtbetrieb die DPF-Regenerationshistorie erfragen.'
          ],
          ru: [
            'Проверьте дренажи панорамной крыши и герметичность камеры заднего вида.',
            'При городской эксплуатации уточните состояние сажевого фильтра DPF.'
          ]
        }
      },
      'diesel-u3': {
        stats: {
          en: [
            { source: 'Emissions Class', value: 'Euro 6d-TEMP', note: 'SCR/AdBlue system suits German city low-emission zones.' },
            { source: 'Fuel Economy', value: '5.1–5.9 L/100km', note: 'Quieter aluminum U3 diesel with 1,270 km tank range.' },
            { source: 'Facelift Value', value: 'Updated Cabin', note: 'Improved noise insulation and standard active assists.' }
          ],
          de: [
            { source: 'Abgasnorm', value: 'Euro 6d-TEMP', note: 'SCR/AdBlue macht den Kombi fit für Umweltzonen.' },
            { source: 'Praxisverbrauch', value: '5,1–5,9 L/100km', note: 'Leiser Alu-Diesel mit bis zu 1.270 km Reichweite.' },
            { source: 'Facelift-Wert', value: 'Feineres Cockpit', note: 'Bessere Dämmung und erweiterte Assistenzsysteme.' }
          ],
          ru: [
            { source: 'Эко-стандарт', value: 'Euro 6d-TEMP', note: 'Система AdBlue открывает доступ в европейские эко-зоны.' },
            { source: 'Расход топлива', value: '5,1–5,9 л/100 км', note: 'Тихий алюминиевый дизель с запасом хода 1 270 км.' },
            { source: 'Рестайлинг', value: 'Улучшенный салон', note: 'Лучшая шумоизоляция и обновлённые ассистенты.' }
          ]
        },
        extendedChecks: {
          en: [
            'Confirm timing belt kit replacement if approaching 120,000 km or 6–8 years.',
            'Check dashboard for AdBlue countdown warnings or check-engine faults.',
            'Test optional dry 7-DCT for smooth uphill creep.'
          ],
          de: [
            'Bei Nähe zu 120.000 km oder 6–8 Jahren den Zahnriemenwechsel belegen lassen.',
            'Tacho auf AdBlue-Restreichweite oder MKL-Warnungen kontrollieren.',
            'Optionales 7-DCT beim Anfahren an Steigungen auf Ruckeln testen.'
          ],
          ru: [
            'Проверьте замену ремня ГРМ на пробегах к 120 тыс. км или 6–8 годам.',
            'Убедитесь в отсутствии ошибок по AdBlue и системе SCR.',
            'Проверьте сухой 7-DCT при старте в подъём.'
          ]
        },
        savingsNote: {
          en: 'Low fuel bills and Euro 6d-TEMP eligibility offset the scheduled timing-belt service.',
          de: 'Niedriger Verbrauch und Euro 6d-TEMP gleichen den planmäßigen Zahnriemenwechsel aus.',
          ru: 'Низкий расход и Euro 6d-TEMP компенсируют плановую замену ремня ГРМ.'
        },
        market: {
          supplyDemand: {
            en: 'Popular late-model fleet estates with clean Euro 6d-TEMP credentials.',
            de: 'Gefragte späte Dienstwagen-Kombis mit sauberer Euro-6d-TEMP-Norm.',
            ru: 'Популярные свежие универсалы стандарта Euro 6d-TEMP.'
          },
          sweetSpot: {
            en: '2019 Spirit manual with <95,000 km and clean service stamps (€14,200–€16,600).',
            de: 'Baujahr 2019 als Spirit-Handschalter unter 95 Tkm (14.200–16.600 €).',
            ru: '2019 г.в. Spirit на механике до 95 тыс. км (€14 200–16 600).'
          },
          outlook3to5yr: {
            en: 'Resilient late-diesel residual value (~€10,500–€12,400 in 3–5 yrs).',
            de: 'Stabiler Restwert dank Euro 6d-TEMP (ca. 10.500–12.400 € in 3–5 Jahren).',
            ru: 'Стабильный остаточный ценник (€10 500–12 400 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Check AdBlue tank filler neck for dried white crystallization.',
            'Inspect rear brake discs on low-mileage highway cruisers.'
          ],
          de: [
            'AdBlue-Einfüllstutzen auf weiße Kristallisation kontrollieren.',
            'Hintere Bremsscheiben auf Rostansatz bei Wenigfahrern prüfen.'
          ],
          ru: [
            'Осмотрите горловину бака AdBlue на следы кристаллизации.',
            'Проверьте задние тормозные диски на коррозию.'
          ]
        }
      },
      'petrol-na': {
        stats: {
          en: [
            { source: 'Hardware', value: 'No Turbo / No DPF', note: 'Simple port-injected 2.0L avoids costly boost repairs.' },
            { source: 'Gearbox Option', value: '6-MT or 6-AT', note: 'Torque-converter automatic avoids dry dual-clutch wear.' },
            { source: 'Owner Profile', value: 'Low-Mileage Buy', note: 'Best suited for calm drivers under 15,000 km/year.' }
          ],
          de: [
            { source: 'Technik', value: 'Ohne Turbo / DPF', note: 'Schlichter Saugrohreinspritzer spart komplexe Reparaturen.' },
            { source: 'Getriebe', value: '6-Gang oder 6-AT', note: 'Klassische Wandlerautomatik statt trockenem DCT.' },
            { source: 'Zielgruppe', value: 'Wenigfahrer-Tipp', note: 'Ideal für ruhige Fahrer unter 15.000 km pro Jahr.' }
          ],
          ru: [
            { source: 'Конструкция', value: 'Без турбины и DPF', note: 'Простой атмосферник избавляет от дорогих узлов.' },
            { source: 'Коробка', value: '6-МКПП или 6-АКПП', note: 'Классический гидроавтомат вместо сухого робота.' },
            { source: 'Профиль', value: 'Для спокойной езды', note: 'Лучший выбор при пробегах до 15 тыс. км в год.' }
          ]
        },
        extendedChecks: {
          en: [
            'Listen dead cold for persistent piston-skirt ticking.',
            'Check dipstick for clean, full oil level and oil-consumption history.',
            'Test warm D-to-R lockup smoothness on optional 6-AT models.'
          ],
          de: [
            'Beim Kaltstart auf anhaltendes Tickern aus dem Kurbeltrieb achten.',
            'Ölstand prüfen und nach Ölverbrauch zwischen den Intervallen fragen.',
            'Bei 6-AT-Modellen den warmen Wechsel zwischen D und R testen.'
          ],
          ru: [
            'Послушайте холодный запуск на наличие стойкого стука поршневой.',
            'Проверьте уровень масла и уточните расход между ТО.',
            'На версиях с 6-АКПП проверьте плавность включения D/R.'
          ]
        },
        savingsNote: {
          en: 'Lowest routine service and parts bills in the JF lineup thanks to port injection and no turbo.',
          de: 'Günstigste Wartungs- und Teilekosten in der JF-Baureihe dank Sauger-Technik.',
          ru: 'Самое доступное обслуживание в линейке JF благодаря простому атмосфернику.'
        },
        market: {
          supplyDemand: {
            en: 'Smaller supply than diesel; favored by city drivers avoiding DPF rules.',
            de: 'Kleineres Angebot als Diesel; beliebt bei Stadtfahrern ohne DPF-Risiko.',
            ru: 'Встречается реже дизеля; ценится городскими водителями.'
          },
          sweetSpot: {
            en: '2017–2018 Vision/Spirit with <90,000 km (€12,200–€14,800).',
            de: 'Baujahr 2017–2018 als Vision/Spirit unter 90 Tkm (12.200–14.800 €).',
            ru: '2017–2018 г.в. Vision/Spirit до 90 тыс. км (€12 200–14 800).'
          },
          outlook3to5yr: {
            en: 'Steady petrol demand (~€9,200–€10,900 in 3–5 yrs).',
            de: 'Stabile Benziner-Nachfrage (ca. 9.200–10.900 € in 3–5 Jahren).',
            ru: 'Устойчивый спрос на бензиновую версию (€9 200–10 900).'
          }
        },
        watchoutExtra: {
          en: [
            'Confirm catalytic converter health during emissions test.',
            'Check rear multi-link bushes for clunks over speed bumps.'
          ],
          de: [
            'Katalysatorwerte bei der Abgasuntersuchung prüfen.',
            'Hinterachsbuchsen auf Poltern über Bodenwellen achten.'
          ],
          ru: [
            'Проверьте состояние катализатора по диагностике выхлопа.',
            'Прислушайтесь к задней подвеске на неровностях.'
          ]
        }
      },
      'petrol-turbo': {
        stats: {
          en: [
            { source: 'Performance', value: '8.7s / 210 km/h', note: 'Quickest non-GT Optima with effortless 265 Nm pull.' },
            { source: 'Emissions', value: 'Euro 6d-TEMP', note: 'Updated facelift petrol with GPF particulate filter.' },
            { source: 'Transmission', value: '7-DCT Mandatory', note: 'Crisp on highways; inspect clutch wear in traffic.' }
          ],
          de: [
            { source: 'Fahrleistungen', value: '8,7s / 210 km/h', note: 'Flotteste Non-GT-Optima mit souveränen 265 Nm.' },
            { source: 'Abgasnorm', value: 'Euro 6d-TEMP', note: 'Facelift-Benziner mit Ottopartikelfilter (OPF).' },
            { source: 'Getriebe', value: '7-DCT Serie', note: 'Schnell auf der Autobahn; Kupplung im Stau beachten.' }
          ],
          ru: [
            { source: 'Динамика', value: '8,7с / 210 км/ч', note: 'Самая быстрая не-GT версия с тягой 265 Н·м.' },
            { source: 'Эко-норма', value: 'Euro 6d-TEMP', note: 'Рестайлинговый турбомотор с фильтром GPF.' },
            { source: 'Трансмиссия', value: 'Только 7-DCT', note: 'Быстрый на трассе; следите за сцеплением в пробках.' }
          ]
        },
        extendedChecks: {
          en: [
            'Test uphill creep from rest to detect dry 7-DCT clutch judder.',
            'Check oil filler cap for raw-fuel odor from short-trip dilution.',
            'Verify clean service intervals every 10,000–12,000 km.'
          ],
          de: [
            'Anfahren am Berg testen, um Ruckeln des trockenen 7-DCT auszuschließen.',
            'Öldeckel auf Benzingeruch durch Kurzstrecken-Ölverdünnung prüfen.',
            'Ölwechselintervalle alle 10–12 Tkm nachweisen lassen.'
          ],
          ru: [
            'Проверьте старт в подъём на отсутствие дрожи 7-DCT.',
            'Понюхайте крышку масла на запах бензина.',
            'Подтвердите интервал замены масла 10–12 тыс. км.'
          ]
        },
        savingsNote: {
          en: 'Avoids diesel DPF/AdBlue upkeep while delivering brisk performance well below Optima GT insurance costs.',
          de: 'Spart Diesel-DPF/AdBlue und bietet flotte Leistung deutlich günstiger im Unterhalt als der Optima GT.',
          ru: 'Нет затрат на DPF и AdBlue, а страховка заметно дешевле Optima GT.'
        },
        market: {
          supplyDemand: {
            en: 'Relatively scarce facelift petrol estate; clean Spirit/GT Line examples sell quickly.',
            de: 'Relativ seltenes Facelift-Modell; gepflegte Spirit-/GT-Line-Wagen sind schnell vergriffen.',
            ru: 'Редкий рестайлинговый вариант; ухоженные машины быстро уходят.'
          },
          sweetSpot: {
            en: '2019 Spirit 7-DCT with <85,000 km (€15,500–€18,200).',
            de: 'Baujahr 2019 als Spirit 7-DCT unter 85 Tkm (15.500–18.200 €).',
            ru: '2019 г.в. Spirit 7-DCT до 85 тыс. км (€15 500–18 200).'
          },
          outlook3to5yr: {
            en: 'Well-supported residual value (~€11,500–€13,500 in 3–5 yrs).',
            de: 'Guter Werterhalt (ca. 11.500–13.500 € in 3–5 Jahren).',
            ru: 'Хорошее удержание цены (€11 500–13 500 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Inspect turbocharger boost hoses for oil sweating.',
            'Check front tyre inner shoulders from enthusiastic torque launches.'
          ],
          de: [
            'Ladeluftschläuche auf Ölnebel kontrollieren.',
            'Vorderreifen auf einseitigen Verschleiß prüfen.'
          ],
          ru: [
            'Осмотрите патрубки наддува на предмет запотевания.',
            'Проверьте износ передних шин.'
          ]
        }
      },
      'phev': {
        stats: {
          en: [
            { source: 'Electric Range', value: '45–55 km Real', note: 'Covers typical daily European commutes on cheap electricity.' },
            { source: 'Boot Impact', value: '440 L / 1,574 L', note: 'Battery pack raises the floor vs 552 L ICE estates.' },
            { source: 'Charging Speed', value: '3.3 kW AC', note: 'Full wallbox or socket charge takes ~3.5–5 hours.' }
          ],
          de: [
            { source: 'E-Reichweite', value: '45–55 km real', note: 'Deckt typische Pendelstrecken günstig elektrisch ab.' },
            { source: 'Kofferraum', value: '440 L / 1.574 L', note: 'Akku hebt den Ladeboden gegenüber 552 L bei Verbrennern.' },
            { source: 'Ladeleistung', value: '3,3 kW AC', note: 'Vollladung dauert etwa 3,5 bis 5 Stunden.' }
          ],
          ru: [
            { source: 'Запас на токе', value: '45–55 км реал.', note: 'Закрывает обычные городские поездки на дешёвом электричестве.' },
            { source: 'Багажник', value: '440 / 1 574 л', note: 'Батарея поднимает пол относительно 552 л у обычных версий.' },
            { source: 'Зарядка', value: '3,3 кВт AC', note: 'Полный заряд занимает около 3,5–5 часов.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check full-charge EV range readout (~45–55 km).',
            'Inspect rear brake discs for heavy regen-related rust.',
            'Confirm Type-2 charging cable and charge-port lock function.'
          ],
          de: [
            'Volle E-Reichweitenanzeige prüfen (Richtwert 45–55 km).',
            'Hintere Bremsscheiben auf starken Rost durch Rekuperation prüfen.',
            'Typ-2-Ladekabel und Verriegelung der Ladeklappe testen.'
          ],
          ru: [
            'Проверьте показания запаса хода при полном заряде (45–55 км).',
            'Осмотрите задние диски на коррозию от рекуперации.',
            'Проверьте кабель Type-2 и фиксатор порта зарядки.'
          ]
        },
        savingsNote: {
          en: 'Huge fuel and tax savings if charged daily at home, plus steep first-owner depreciation already absorbed.',
          de: 'Große Sparvorteile bei täglichem Laden zuhause — und der hohe Erstverlust ist bereits eingepreist.',
          ru: 'Ощутимая экономия топлива и налога при ежедневной зарядке дома.'
        },
        market: {
          supplyDemand: {
            en: 'Good choice of ex-company plug-in estates offering strong equipment per Euro.',
            de: 'Gute Auswahl an früheren Dienstwagen mit sehr viel Ausstattung fürs Geld.',
            ru: 'Хороший выбор бывших корпоративных машин в богатых комплектациях.'
          },
          sweetSpot: {
            en: '2018–2020 Spirit/Platinum PHEV with <100,000 km (€15,200–€18,500).',
            de: 'Baujahr 2018–2020 als Spirit/Platinum unter 100 Tkm (15.200–18.500 €).',
            ru: '2018–2020 г.в. Spirit/Platinum до 100 тыс. км (€15 200–18 500).'
          },
          outlook3to5yr: {
            en: 'Moderate depreciation (~€10,800–€13,200 in 3–5 yrs) as HV warranty matures.',
            de: 'Mittlerer Wertverlust (ca. 10.800–13.200 € in 3–5 Jahren).',
            ru: 'Умеренное снижение цены (€10 800–13 200 через 3–5 лет).'
          }
        },
        watchoutExtra: {
          en: [
            'Verify remaining HV battery warranty status if under 7 years old.',
            'Test pure-EV heating and cabin pre-conditioning functions.'
          ],
          de: [
            'Laufzeit einer eventuellen Rest-Garantie auf die HV-Batterie prüfen.',
            'Heizung im reinen E-Modus und Vorklimatisierung testen.'
          ],
          ru: [
            'Уточните остаток гарантии на высоковольтную батарею.',
            'Проверьте работу обогрева и климата в электрорежиме.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: 'Mid-Cycle Facelift Upgrades (2018)', de: 'Facelift-Upgrades (2018)', ru: 'Обновления рестайлинга (2018)' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'edition7',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Edition 7', de: 'Edition 7', ru: 'Edition 7' },
          delta: { en: '-€1,800 – €2,400', de: '-1.800 – 2.400 €', ru: '-€1 800 – €2 400' },
          isSweetSpot: false,
          summary: { en: 'Dual-zone climate, cruise control, 16" alloys, basic cloth cabin.', de: 'Klimaautomatik, Tempomat, 16-Zoll-Alus, schlichtes Stoff-Interieur.', ru: 'Климат-контроль, круиз, 16" диски, тканевый салон.' },
          highlights: { en: ['7 Airbags & ESP', 'Dual-Zone Climate'], de: ['7 Airbags & ESP', 'Klimaautomatik'], ru: ['7 подушек и ESP', 'Климат-контроль'] }
        },
        {
          id: 'vision',
          tierClass: 'tier-3',
          tier: { en: 'Mid', de: 'Mitte', ru: 'Средняя' },
          name: { en: 'Vision', de: 'Vision', ru: 'Vision' },
          delta: { en: '-€700 – €1,100', de: '-700 – 1.100 €', ru: '-€700 – €1 100' },
          isSweetSpot: false,
          summary: { en: 'Adds navigation, rear camera, heated seats & steering wheel.', de: 'Ergänzt Navi, Rückfahrkamera, Sitz- und Lenkradheizung.', ru: 'Добавляет навигацию, камеру, подогрев кресел и руля.' },
          highlights: { en: ['Rear Camera & Nav', 'Heated Seats & Wheel'], de: ['Kamera & Navi', 'Sitz-/Lenkradheizung'], ru: ['Камера и навигация', 'Подогрев сидений и руля'] }
        },
        {
          id: 'spirit',
          tierClass: 'tier-5',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Spirit', de: 'Spirit', ru: 'Spirit' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Best value: LED headlights, Harman Kardon audio, keyless & power tailgate.', de: 'Preis-Leistungs-Sieger: LED-Licht, Harman Kardon, Keyless & E-Heckklappe.', ru: 'Лучший выбор: LED-фары, Harman Kardon, бесключевой доступ и электробагажник.' },
          highlights: { en: ['LED Headlights', 'Harman Kardon Audio', 'Smart Power Tailgate'], de: ['LED-Scheinwerfer', 'Harman-Kardon-Audio', 'E-Heckklappe'], ru: ['LED-оптика', 'Harman Kardon', 'Электропривод багажника'] }
        },
        {
          id: 'gt-line',
          tierClass: 'tier-7',
          tier: { en: 'Sporty Look', de: 'Sport-Optik', ru: 'Спорт-стиль' },
          name: { en: 'GT Line', de: 'GT Line', ru: 'GT Line' },
          delta: { en: '+€900 – €1,500', de: '+900 – 1.500 €', ru: '+€900 – €1 500' },
          isSweetSpot: false,
          summary: { en: 'Sportier bumpers, dual exhaust tips, black headliner & flat-bottom wheel.', de: 'Sportstoßfänger, Doppelauspuff, schwarzer Dachhimmel & Sportlenkrad.', ru: 'Спортивный обвес, двойной выхлоп, чёрный потолок и скошенный руль.' },
          highlights: { en: ['GT Styling Kit', '18" Alloys', 'Black Headliner'], de: ['GT-Optikpaket', '18-Zoll-Alus', 'Schwarzer Himmel'], ru: ['Обвес GT', 'Диски 18"', 'Чёрный потолок'] }
        },
        {
          id: 'platinum',
          tierClass: 'tier-9',
          tier: { en: 'Flagship', de: 'Topmodell', ru: 'Флагман' },
          name: { en: 'Platinum Edition', de: 'Platinum Edition', ru: 'Platinum Edition' },
          delta: { en: '+€1,600 – €2,400', de: '+1.600 – 2.400 €', ru: '+€1 600 – €2 400' },
          isSweetSpot: false,
          summary: { en: 'Full-spec luxury: leather, ventilated seats, panoramic roof & 360° camera.', de: 'Vollausstattung: Leder, Sitzbelüftung, Panoramadach & 360°-Kamera.', ru: 'Максималка: кожа, вентиляция кресел, панорама и камеры 360°.' },
          highlights: { en: ['Ventilated Leather', 'Panoramic Roof', '360° Camera'], de: ['Belüftetes Leder', 'Panoramadach', '360°-Kamera'], ru: ['Вентилируемая кожа', 'Панорамная крыша', 'Камеры 360°'] }
        }
      ],
      matrix: [
        { feature: { en: 'Dual-Zone Climate', de: '2-Zonen-Klimaautomatik', ru: '2-зонный климат' }, vals: ['std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Rear Camera & Nav', de: 'Rückfahrkamera & Navi', ru: 'Камера и навигация' }, vals: ['opt', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Heated Seats & Wheel', de: 'Sitz- & Lenkradheizung', ru: 'Подогрев кресел и руля' }, vals: ['no', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'LED Headlights', de: 'LED-Scheinwerfer', ru: 'LED-фары' }, vals: ['no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Harman Kardon Audio', de: 'Harman-Kardon-Audio', ru: 'Аудио Harman Kardon' }, vals: ['no', 'no', 'std', 'std', 'std'] },
        { feature: { en: 'Smart Power Tailgate', de: 'Elektrische Heckklappe', ru: 'Электропривод багажника' }, vals: ['no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: '360° Surround Camera', de: '360°-Rundumsichtkamera', ru: 'Камеры кругового обзора' }, vals: ['no', 'no', 'opt', 'opt', 'std'] },
        { feature: { en: 'Ventilated Leather & Roof', de: 'Sitzbelüftung & Panorama', ru: 'Вентиляция кожи и панорама' }, vals: ['no', 'no', 'opt', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: [
          'Clear analog gauges with crisp central TFT display and physical climate dials.',
          'Harman Kardon audio and ventilated front seats feel a class above the used price.'
        ],
        de: [
          'Klar ablesbare Analoginstrumente mit scharfem Farbdisplay und echten Drehreglern.',
          'Harman-Kardon-Anlage und Sitzbelüftung wirken eine Klasse über dem Gebrauchtpreis.'
        ],
        ru: [
          'Читаемые приборы с цветным экраном и удобные физические крутилки климата.',
          'Музыка Harman Kardon и вентиляция сидений воспринимаются классом выше цены.'
        ]
      },
      cabinByPowertrain: {
        diesel: {
          en: 'Well-muted diesel clatter at motorway speeds; mild vibration only at cold idle.',
          de: 'Gut gedämmter Diesel auf der Autobahn; leichtes Brummen nur im kalten Leerlauf.',
          ru: 'Хорошо приглушённый дизель на трассе; лёгкая вибрация лишь на холодную.'
        },
        petrol: {
          en: 'Near-silent idle on the 2.0 CVVL; brisk 1.6 T-GDI stays refined under moderate boost.',
          de: 'Flüsterleiser Leerlauf im 2.0 CVVL; der 1.6 T-GDI bleibt angenehm kultiviert.',
          ru: 'Очень тихий холостой ход у 2.0 CVVL; 1.6 T-GDI приятно звучит под нагрузкой.'
        },
        hybrid: {
          en: 'Silent electric starts around town with seamless blending from the 6-speed auto.',
          de: 'Lautloses elektrisches Anfahren in der Stadt mit weichem Übergang der 6-AT.',
          ru: 'Бесшумные старты на электричестве с плавным подключением 6-АКПП.'
        }
      },
      faceliftUpgrades: {
        en: [
          'Redesigned vertical-bar Tiger Nose grille, full-LED headlights, and refreshed rear bumper.',
          'Updated Euro 6d-TEMP engines (1.6 CRDi & 1.6 T-GDI), driver attention alert, and improved infotainment.'
        ],
        de: [
          'Neuer Tiger-Nose-Grill mit vertikalen Streben, Voll-LED-Scheinwerfer und frische Heckstoßstange.',
          'Euro-6d-TEMP-Motoren (1.6 CRDi & 1.6 T-GDI), Müdigkeitswarner und modernes Infotainment.'
        ],
        ru: [
          'Обновлённая решётка Tiger Nose с вертикальными планками, LED-фары и новый задний бампер.',
          'Моторы Euro 6d-TEMP (1.6 CRDi и 1.6 T-GDI), контроль усталости и обновлённая мультимедиа.'
        ]
      }
    }
  }
});
