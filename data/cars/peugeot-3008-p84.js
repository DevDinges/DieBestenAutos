// AutoDuel Vehicle Data — peugeot-3008-p84 (Slot #58)
registerAutoDuelVehicle({
  roster: {
    id: 'peugeot-3008-p84',
    number: '58',
    carType: 'suv',
    gridOrder: 58,
    gridLabel: 'Peugeot 3008 (P84)',
    yearMake: '2016-2023 PEUGEOT',
    shortTitle: '3008 (P84)',
    fullName: '2016-2023 Peugeot 3008 (P84)',
    rarityClass: 'rarity-dependable',
    rarityLabel: { en: 'DESIGN SUV', de: 'DESIGN-SUV', ru: 'ДИЗАЙН-КРОССОВЕР' },
    drivetrain: 'FWD',
    image: 'assets/peugeot-3008-p84.webp',
    defaultEngineId: '1.5-bluehdi-130',
    productionSite: {
      country: 'FR',
      en: 'France (Sochaux)',
      de: 'Frankreich (Sochaux)',
      ru: 'Франция (Сошо)'
    },
    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspTorsion',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecMod',
      rideTuning: { en: 'Supple Daily SUV', de: 'Komfortables SUV-Fahrwerk', ru: 'Комфортная подвеска SUV' },
      highwayNoise: { en: '~68 dB · Quiet Cabin', de: '~68 dB · Ruhiger Innenraum', ru: '~68 дБ · Тихий салон' },
      cabinMaterials: { en: 'i-Cockpit Fabric/Chrome Trim', de: 'i-Cockpit Stoff-/Chrom-Optik', ru: 'Отделка i-Cockpit ткань/хром' },
      controls: { en: 'Piano Toggles + Touchscreen', de: 'Klaviertasten + Touchscreen', ru: 'Тумблеры + сенсорный экран' },
      turningCircle: '10.4 m',
      visibility: { en: 'Good Front · Thick C-Pillars', de: 'Gute Frontsicht · Breite C-Säule', ru: 'Хороший обзор вперёд · Широкие стойки' },
      euroNcap: '★★★★★ (2016)',
      safetyTech: { en: '✓ ESP · ✓ AEB · ✓ Lane Assist', de: '✓ ESP · ✓ Notbrems · ✓ Spurhalte', ru: '✓ ESP · ✓ AEB · ✓ Полоса' },
      rearRoom: { en: 'Moderate Adult Legroom', de: 'Ordentliche Beinfreiheit', ru: 'Умеренный запас для ног' },
      isofixEntry: { en: '✓ 2× ISOFIX · High SUV Entry', de: '✓ 2× ISOFIX · Hoher Einstieg', ru: '✓ 2× ISOFIX · Высокая посадка' },
      bootVolume: '520 L / 1,482 L',
      seatUtility: { en: '60/40 Magic-Flat Floor', de: '60/40 ebener Ladeboden', ru: '60/40 ровный пол багажника' },
      payloadRoof: '495 kg · 80 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: { en: 'Light & Agile SUV', de: 'Leichtfüßiges, agiles SUV', ru: 'Лёгкий и собранный кроссовер' },
      tractionDiff: { en: 'FWD · Electronic Grip Control', de: 'FWD · Traktionskontrolle', ru: 'FWD · Электронная система Grip' },
      braking1000: '~36.0 m',
      brakeSetup: '@discs4',
      valueRetention: '@retHigh',
      resaleDemand: '@demFast'
    },
    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: '@gbManual6Psa',
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspTorsionBeam' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [{ k: 'damperSetup', v: { en: 'Comfort-Tuned EMP2 SUV Suspension', de: 'Komfortables EMP2-SUV-Fahrwerk', ru: 'Комфортная подвеска EMP2 SUV' } }],
          note: { en: 'Balances composed motorway cruising with supple city bump absorption.', de: 'Gute Balance aus ruhigem Autobahnlauf und sanftem Stadtkomfort.', ru: 'Хороший баланс трассовой устойчивости и городского комфорта.' }
        },
        highwayNoise: {
          specs: [{ k: 'cabinNoise130', v: { en: '~68 dB(A) at 130 km/h', de: '~68 dB(A) bei 130 km/h', ru: '~68 дБ(А) при 130 км/ч' } }],
          note: { en: 'Acoustic insulation keeps wind and tyre roar comfortably muted at cruising pace.', de: 'Gute Dämmung hält Wind- und Abrollgeräusche auf der Autobahn angenehm leise.', ru: 'Хорошая шумоизоляция приглушает ветер и шины на трассе.' }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [{ k: 'dashTrim', v: { en: 'Fabric-Wrapped Dash · Satin Piano Switches', de: 'Stoff-Cockpit · Metall-Klaviertasten', ru: 'Ткань на панели · Клавиши под металл' } }],
          note: { en: 'One of the boldest cabins in the segment — holds up well visually after years of use.', de: 'Eines der markantesten Cockpits der Klasse — altert optisch sehr würdevoll.', ru: 'Один из самых стильных салонов в классе, отлично сохраняет вид.' }
        },
        controls: {
          specs: [{ k: 'climateUi', v: { en: 'Toggle Shortcuts + Touchscreen Climate', de: 'Klaviertasten + Klima im Touchscreen', ru: 'Клавиши быстрого доступа + климат на экране' } }],
          note: { en: 'Piano toggles speed up menu jumps, though fan and temp still live on screen.', de: 'Klaviertasten erleichtern Menüwechsel, Temperatur bleibt jedoch im Display.', ru: 'Клавиши ускоряют переход по меню, но температура на экране.' }
        }
      },
      visibilityManeuverability: {
        turningCircle: { specs: [{ k: 'turningDiam', v: '10.4 m' }, { k: 'bodyDimensions', v: '4,447 × 1,841 mm' }], note: { en: 'Impressively nimble U-turn radius for a compact family SUV.', de: 'Überraschend handlicher Wendekreis für ein kompaktes Familien-SUV.', ru: 'Очень удобный радиус разворота для компактного кроссовера.' } },
        visibility: { specs: [{ k: 'sightlines', v: { en: 'Clear Front View · Thick Rear C-Pillars', de: 'Klare Sicht vorn · Breite C-Säulen', ru: 'Хороший обзор вперёд · Широкие стойки' } }], note: { en: 'Rear camera and sensors are highly recommended for tight parallel parking.', de: 'Rückfahrkamera und Parksensoren sind im Alltag sehr empfehlenswert.', ru: 'Камера и парктроники очень полезны при парковке.' } }
      },
      safetyProtection: {
        euroNcap: { specs: [{ k: 'ncapOverall', v: '★★★★★ (2016)' }, { k: 'airbagsCount', v: { en: '6 Airbags', de: '6 Airbags', ru: '6 подушек' } }], note: { en: 'Strong 86% adult occupant protection with solid EMP2 crash structure.', de: 'Starke 86 % Insassenschutz für Erwachsene auf solider EMP2-Struktur.', ru: 'Высокие 86% защиты взрослых на прочной платформе EMP2.' } },
        safetyTech: { specs: [{ k: 'activeAssists', v: { en: '✓ ESP · ✓ AEB · ✓ Lane Assist', de: '✓ ESP · ✓ Notbrems · ✓ Spurhalte', ru: '✓ ESP · ✓ AEB · ✓ Контроль полосы' } }], note: { en: 'Facelift Allure Pack adds solid everyday driver assists; check sensor calibration after glass swaps.', de: 'Das Facelift Allure Pack bietet gute Alltagsassistenten; nach Scheibentausch kalibrieren lassen.', ru: 'Рестайлинг Allure Pack хорошо оснащён ассистентами.' } }
      },
      passengerSpaceErgonomics: {
        rearRoom: { specs: [{ k: 'wheelbase', v: '2,675 mm' }], note: { en: 'Comfortable for kids and average adults; tall rear passengers may notice modest knee clearance.', de: 'Bequem für Kinder und Durchschnittsgröße; sehr Große merken hinten etwas knappen Knieraum.', ru: 'Удобно детям и взрослым среднего роста; высоким чуть тесновато.' } },
        isofixEntry: { specs: [{ k: 'isofixAccess', v: { en: '✓ 2× ISOFIX · Raised SUV Doors', de: '✓ 2× ISOFIX · Hoher SUV-Einstieg', ru: '✓ 2× ISOFIX · Удобная высокая посадка' } }], note: { en: 'High hip-point makes strapping in child seats very back-friendly.', de: 'Die erhöhte Sitzposition schont beim Anschnallen von Kindersitzen den Rücken.', ru: 'Высокая посадка очень удобна для установки детских кресел.' } }
      },
      interiorBootSpace: {
        bootVolume: { specs: [{ k: 'bootUpDown', v: '520 L / 1,482 L' }], note: { en: 'Wide, square luggage bay on ICE models (drops to 395 L on PHEV).', de: 'Breiter, rechteckiger Kofferraum bei Verbrennern (395 L beim PHEV).', ru: 'Широкий правильный багажник на ДВС (395 л на гибриде PHEV).' } },
        seatUtility: { specs: [{ k: 'foldingMech', v: { en: 'Magic-Flat 60/40 Rear Bench', de: '60/40 umklappbare Rückbank (ebener Boden)', ru: 'Складывание 60/40 в ровный пол' } }], note: { en: 'Remote boot-side release levers drop rear backrests flat cleanly.', de: 'Hebel im Kofferraum legen die Rückbank bequem zu einem ebenen Boden um.', ru: 'Рычаги в багажнике удобно складывают спинки в ровный пол.' } }
      },
      payloadTowing: {
        payloadRoof: { specs: [{ k: 'maxPayload', v: '495 kg' }, { k: 'roofLoad', v: '80 kg' }], note: { en: 'Generous 80 kg roof-load rating for family roof boxes.', de: 'Großzügige 80 kg Dachlast für Urlaubs-Dachboxen.', ru: 'Хороший запас 80 кг на крышу для автобокса.' } },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: { specs: [{ k: 'kerbWeight', v: '1,395–1,840 kg' }], note: { en: 'Light front end and compact steering wheel deliver surprisingly agile city turn-in.', de: 'Leichte Front und kleines Lenkrad sorgen für überraschend agiles Einlenken.', ru: 'Лёгкий передок и малый руль дают живую отзывчивость в городе.' } },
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
        p3008DesignComfort: {
          en: 'You love standout cabin design: The bold i-Cockpit, high seating, and quiet ride feel a class above typical compact SUVs.',
          de: 'Du liebst starkes Cockpit-Design: Das markante i-Cockpit, die hohe Sitzposition und der ruhige Lauf wirken klassenübergreifend modern.',
          ru: 'Ты ценишь яркий интерьер: i-Cockpit, высокая посадка и тихий ход ощущаются на класс выше.'
        },
        p3008PracticalBoot: {
          en: 'You need an easy everyday boot: The 520 L dual-level flat cargo floor and raised loading lip handle family errands effortlessly.',
          de: 'Du brauchst einen alltagstauglichen Kofferraum: 520 L Volumen, doppelter Ladeboden und hohe Ladekante erleichtern jeden Einkauf.',
          ru: 'Тебе нужен удобный багажник: 520 л, двойной пол и высокая загрузка отлично справляются с повседневными задачами.'
        },
        p3008TowingTorque: {
          en: 'You pull trailers or cruise fully loaded: Strong 300–400 Nm diesel torque and up to 2,000 kg towing (2.0 BlueHDi) make highways effortless.',
          de: 'Du ziehst Anhänger oder reist voll beladen: 300–400 Nm Drehmoment und bis zu 2.000 kg Anhängelast (2.0 BlueHDi) sorgen für Souveränität.',
          ru: 'Ты возишь прицеп или ездишь с полной загрузкой: 300–400 Н·м тяги и до 2 000 кг буксировки (2.0 BlueHDi) дают уверенный запас.'
        },
        p3008WetBeltSkip: {
          en: 'You want low-risk long-term petrol ownership: The 1.2 PureTech wet timing belt demands strict maintenance and budget reserve.',
          de: 'Du willst risikoarmen Langzeit-Benzinbetrieb: Der Ölbad-Zahnriemen des 1.2 PureTech verlangt strikte Pflege und Reserve.',
          ru: 'Ты хочешь беспроблемный бензин: Ремень в масле на 1.2 PureTech требует строгого контроля и бюджета.'
        },
        p3008SmallWheelErgonomics: {
          en: 'You dislike unconventional cockpit layouts: The low-set compact steering wheel can clip the bottom of the digital cluster for some drivers.',
          de: 'Du bevorzugst klassische Cockpit-Ergonomie: Das tief gesetzte kleine Lenkrad kann je nach Sitzhöhe den Tacho-Rand verdecken.',
          ru: 'Ты предпочитаешь классическую эргономику: Низкий маленький руль при некоторых посадках перекрывает край приборки.'
        },
        p3008HigherFuelDrink: {
          en: 'You cover heavy annual motorway mileage: The 1.6L turbo petrol drinks noticeably more at fast cruising speeds than the BlueHDi diesels.',
          de: 'Du fährst sehr viele schnelle Autobahnkilometer: Der 1.6L-Turbobenziner verbraucht bei höherem Tempo spürbar mehr als die BlueHDi-Diesel.',
          ru: 'Ты много ездишь по трассе на скорости: 1.6L турбо заметно прожорливее дизелей BlueHDi на высоких скоростях.'
        },
        p3008NoAwdIce: {
          en: 'You need true all-wheel drive traction: Pure petrol and diesel 3008 models are FWD only — AWD is reserved for the Hybrid4 300.',
          de: 'Du brauchst echten Allradantrieb: Reine Benziner und Diesel sind reine Fronttriebler – Allrad gibt es nur im Hybrid4 300.',
          ru: 'Тебе нужен настоящий полный привод: Бензиновые и дизельные 3008 только переднеприводные — AWD есть лишь у Hybrid4 300.'
        },
        p3008PhevCharge: {
          en: 'You can charge at home or work: Daily electric commutes slash weekly fuel bills and unlock near-zero CO2 road tax.',
          de: 'Du kannst daheim oder im Büro laden: Tägliches E-Pendeln drückt die Spritkosten und sichert niedrige Steuer.',
          ru: 'У тебя есть зарядка дома или на работе: Поездки на EV экономят топливо и дают минимальный налог.'
        },
        p3008PhevNoBoot: {
          en: 'You need maximum holiday luggage space: PHEV versions lose 125 L of boot capacity and shrink the fuel tank to 43 L.',
          de: 'Du brauchst maximalen Urlaubs-Kofferraum: PHEVs verlieren 125 L Volumen und schrumpfen den Tank auf 43 L.',
          ru: 'Тебе нужен максимум багажника: У гибридов меньше объём на 125 л и бак всего 43 л.'
        },
        p3008PhevHeavyCost: {
          en: 'You want simple out-of-warranty upkeep: Dual-powertrain PHEV electronics, HV battery, and on-board chargers cost more to repair.',
          de: 'Du willst einfache Wartung nach Garantieende: HV-Batterie, Bordlader und Doppelantrieb-Elektronik sind bei Defekten teurer.',
          ru: 'Ты хочешь простое обслуживание после гарантии: Высоковольтная батарея, бортовая зарядка и двойной привод дороже в ремонте.'
        },
        p3008RearRoom: {
          en: 'You regularly carry tall rear passengers: Rear knee clearance is decent for families, but tighter than boxy SUV rivals.',
          de: 'Du fährst oft mit sehr großen Fond-Passagieren: Knieraum ist okay für Familien, aber knapper als bei kastigen Rivalen.',
          ru: 'Ты часто возишь высоких пассажиров сзади: Места для ног меньше, чем у более просторных конкурентов.'
        },
        p3008TurboChain: {
          en: 'You prefer refined petrol performance without a wet belt: The 1.6L chain turbo delivers smooth power and strong overtaking.',
          de: 'Du willst kultivierten Benziner ohne Ölbad-Riemen: Der 1.6L-Ketten-Turbo bietet ruhigen Lauf und guten Durchzug.',
          ru: 'Тебе нужен плавный бензин без ремня в масле: Цепной 1.6L турбо радует тишиной и бодрым обгоном.'
        }
      }
    },
    buyerFitGroups: {
      'petrol-wetbelt': {
        summary: {
          en: 'Stylish, affordable entry SUV — smart buy only with spotless wet-belt service documentation.',
          de: 'Stylishes, günstiges Einstiegs-SUV — nur mit lückenlosem Ölbad-Riemen-Nachweis ratsam.',
          ru: 'Стильный и доступный кроссовер — разумен только с идеальной историей ремня ГРМ.'
        },
        ideal: ['p3008DesignComfort', 'p3008PracticalBoot', 'globalPetrolCityZones'],
        skip: ['p3008WetBeltSkip', 'p3008RearRoom', 'p3008SmallWheelErgonomics']
      },
      'petrol-turbo': {
        summary: {
          en: 'Balanced pure-petrol family SUV combining chain durability with smooth Aisin automatic refinement.',
          de: 'Ausgewogener reiner Benziner mit Steuerkette und sanfter Aisin-Automatik.',
          ru: 'Сбалансированный бензиновый кроссовер с цепным мотором и мягким автоматом Aisin.'
        },
        ideal: ['p3008DesignComfort', 'p3008TurboChain', 'globalPetrolCityZones'],
        skip: ['p3008HigherFuelDrink', 'p3008RearRoom', 'p3008SmallWheelErgonomics']
      },
      'diesel-cruiser': {
        summary: {
          en: 'Frugal, comfortable motorway family SUV — check AdBlue tank history and (on 1.5) the 8 mm cam chain.',
          de: 'Sparsames, bequemes Autobahn-SUV — AdBlue-Historie und beim 1.5 die 8-mm-Kette prüfen.',
          ru: 'Экономичный и удобный трассовый SUV — проверяйте бак AdBlue и цепь 8 мм на 1.5.'
        },
        ideal: ['p3008DesignComfort', 'globalDieselLongRange', 'p3008TowingTorque'],
        skip: ['globalDieselShortTripRisk', 'p3008RearRoom', 'p3008NoAwdIce']
      },
      'phev-commuter': {
        summary: {
          en: 'Quiet daily EV commuter with sleeper performance — best for drivers with regular home/office charging.',
          de: 'Leiser E-Pendler mit viel Reserve — ideal mit regelmäßiger Lademöglichkeit daheim oder im Büro.',
          ru: 'Тихий городской гибрид с запасом мощности — идеален при регулярной зарядке дома или в офисе.'
        },
        ideal: ['p3008DesignComfort', 'p3008PhevCharge', 'globalPetrolCityZones'],
        skip: ['p3008PhevNoBoot', 'p3008PhevHeavyCost', 'p3008RearRoom']
      }
    },
    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Well-Protected Galvanized EMP2 Shell — Check Lower Cladding & Suspension Bushes',
          strengths: ['Aluminum bonnet and galvanized EMP2 steel shell resist central European road salt well.'],
          watchouts: ['Inspect rear torsion-beam axle bushes, front drop-links, and exterior black trim clips for aging.'],
          beforeYouBuy: ['Inspect sills, rear beam mounts, and underside plastic shields for scrapes.']
        },
        de: {
          headline: 'Gut geschützte EMP2-Karosserie — Buchsen & Leisten prüfen',
          strengths: ['Aluminium-Haube und verzinkte EMP2-Basis trotzen Streusalz zuverlässig.'],
          watchouts: ['Hintere Achs-Buchsen, Koppelstangen vorn und schwarze Zierleisten auf Alterung prüfen.'],
          beforeYouBuy: ['Schweller, Hinterachslager und Unterbodenverkleidungen mit Taschenlampe kontrollieren.']
        },
        ru: {
          headline: 'Хорошо защищённый кузов EMP2 — проверьте сайлентблоки и пластик',
          strengths: ['Алюминиевый капот и оцинкованная платформа EMP2 отлично сопротивляются коррозии.'],
          watchouts: ['Осмотрите сайлентблоки задней балки, стойки стабилизатора и крепления молдингов.'],
          beforeYouBuy: ['Проверьте пороги, крепления оси и пластиковые щитки днища.']
        }
      }
    },
    dossierGroups: {
      'standard-chassis': ['buildQualityRust'],
      'phev-chassis': ['buildQualityRust']
    },
    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'PSA BVM6 · Synchronized Manual', de: 'PSA BVM6 · Schaltgetriebe', ru: 'PSA BVM6 · Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      },
      'eat6': {
        category: 'automatic',
        label: { en: '6-Speed Torque Auto (EAT6)', de: '6-Stufen Wandler (EAT6)', ru: '6-ст. Автомат (EAT6)' },
        shortLabel: { en: 'EAT6', de: 'EAT6', ru: 'EAT6' },
        subLabel: { en: 'Aisin AT6 · Torque Converter', de: 'Aisin AT6 · Wandlerautomatik', ru: 'Aisin AT6 · Гидроавтомат' },
        specOverrides: { gearbox: '@auto6', clutchDmf: '@torqueConv' },
        subStatDeltas: {
          transmissionDriveline: {
            score: 8.2,
            badges: {
              en: ['Smooth Aisin EAT6', 'Fluid @ 60k km'],
              de: ['Sanftes Aisin EAT6', 'Öl bei 60tkm'],
              ru: ['Плавный Aisin EAT6', 'ATF раз в 60 ткм']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Aisin 6-Speed Torque Converter (EAT6)', de: 'Aisin 6-Stufen-Wandlerautomatik (EAT6)', ru: '6-ст. гидроавтомат Aisin (EAT6)' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'AW-1 ATF (~60,000 km recommended)', de: 'AW-1 ATF (~60.000 km empfohlen)', ru: 'AW-1 ATF (рек. раз в 60 000 км)' } }
              ],
              note: { en: 'Proven Japanese torque converter — smooth in traffic and far lower risk than dry dual-clutch units.', de: 'Bewährter japanischer Wandler — sanft im Stau und deutlich haltbarer als trockene Doppelkuppler.', ru: 'Надёжный японский гидроавтомат — плавный в пробках и долговечнее сухих роботов.' }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Proven Aisin EAT6 Torque Converter — Refresh ATF Every 60,000 km',
            strengths: ['Smooth urban shifts with zero dual-clutch judder.'],
            watchouts: ['Delayed cold engagement points to aged ATF fluid.'],
            beforeYouBuy: ['Test warm Drive-to-Reverse shift smoothness.']
          },
          de: {
            headline: 'Bewährte Aisin-EAT6-Automatik — Ölwechsel alle 60.000 km',
            strengths: ['Sanftes Anfahren ohne Doppelkupplungs-Ruckeln im Stau.'],
            watchouts: ['Verzögertes Einlegen im kalten Zustand deutet auf altes ATF hin.'],
            beforeYouBuy: ['Warmgefahrenen Wechsel zwischen D und R auf Weichheit prüfen.']
          },
          ru: {
            headline: 'Проверенный автомат Aisin EAT6 — меняйте ATF каждые 60 000 км',
            strengths: ['Плавная работа в пробках без рывков сухого робота.'],
            watchouts: ['Задержки включения на холодную указывают на старую жидкость.'],
            beforeYouBuy: ['Проверьте плавность переключения D↔R на прогретой коробке.']
          }
        },
        repairGuideExtra: {
          routine: [{ when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Aisin EAT6 ATF fluid drain & fill', de: 'EAT6-Getriebeölwechsel (ATF)', ru: 'Частичная замена ATF в EAT6' }, cost: '€260–€380' }],
          critical: []
        }
      },
      'eat8': {
        category: 'automatic',
        label: { en: '8-Speed Torque Auto (EAT8)', de: '8-Stufen Wandler (EAT8)', ru: '8-ст. Автомат (EAT8)' },
        shortLabel: { en: 'EAT8', de: 'EAT8', ru: 'EAT8' },
        subLabel: { en: 'Aisin AWF8F35 · Torque Converter', de: 'Aisin AWF8F35 · Wandlerautomatik', ru: 'Aisin AWF8F35 · Гидроавтомат' },
        specOverrides: {
          gearbox: { en: '8-Speed Torque Auto (EAT8)', de: '8-Stufen Wandler-Automatik (EAT8)', ru: '8-ст. Автомат (EAT8)' },
          clutchDmf: '@torqueConv'
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 8.6,
            badges: {
              en: ['Silky Aisin EAT8', 'Low Autobahn RPM'],
              de: ['Sanftes Aisin EAT8', 'Niedrige Drehzahl'],
              ru: ['Мягкий Aisin EAT8', 'Тихо на трассе']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Aisin 8-Speed Torque Converter (AWF8F35)', de: 'Aisin 8-Stufen-Wandlerautomatik (AWF8F35)', ru: '8-ст. гидроавтомат Aisin (AWF8F35)' } },
                { k: 'gearsStages', v: { en: '8 Forward + Reverse', de: '8 Vorwärts + Rückwärts', ru: '8 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'AW-2 ATF (~60,000 km recommended)', de: 'AW-2 ATF (~60.000 km empfohlen)', ru: 'AW-2 ATF (рек. раз в 60 000 км)' } }
              ],
              note: { en: 'Modern shift-by-wire 8-speed converter — smooth, quiet, and notably more efficient than EAT6.', de: 'Moderne Shift-by-Wire 8-Stufen-Automatik — sanfter, leiser und sparsamer als die EAT6.', ru: 'Современный 8-ст. автомат — плавнее, тише и экономичнее старого EAT6.' }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Benchmark Aisin EAT8 Automatic — Smooth, Quiet & Low-Risk',
            strengths: ['Crisp shift-by-wire toggle selector and calm motorway rpm.'],
            watchouts: ['Stellantis labels fluid "lifetime" — refresh every 60,000 km for best life.'],
            beforeYouBuy: ['Test smooth 1-2-3 upshifts and quick kickdown response when warm.']
          },
          de: {
            headline: 'Referenz Aisin-EAT8-Automatik — Sanft, ruhig und langlebig',
            strengths: ['Moderne Shift-by-Wire-Bedienung und sehr niedrige Autobahndrehzahl.'],
            watchouts: ['Trotz „Lebensdauerfüllung“ alle 60.000 km frisches ATF wechseln.'],
            beforeYouBuy: ['Weiche 1-2-3-Schaltvorgänge und zügigen Kickdown warm testen.']
          },
          ru: {
            headline: 'Эталонный автомат Aisin EAT8 — мягкий, тихий и надёжный',
            strengths: ['Удобный электронный селектор и низкие обороты на трассе.'],
            watchouts: ['Вопреки «вечному» маслу меняйте ATF каждые 60 000 км.'],
            beforeYouBuy: ['Проверьте мягкость переключений 1-2-3 и кикдаун на прогретой КПП.']
          }
        },
        repairGuideExtra: {
          routine: [{ when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'Aisin EAT8 ATF fluid drain & fill', de: 'EAT8-Getriebeölwechsel (ATF)', ru: 'Частичная замена ATF в EAT8' }, cost: '€320–€460' }],
          critical: []
        }
      },
      'e-eat8': {
        category: 'automatic',
        label: { en: '8-Speed Hybrid Auto (e-EAT8)', de: '8-Stufen Hybrid (e-EAT8)', ru: '8-ст. Гибрид (e-EAT8)' },
        shortLabel: { en: 'e-EAT8', de: 'e-EAT8', ru: 'e-EAT8' },
        subLabel: { en: 'Aisin e-EAT8 · Integrated E-Motor', de: 'Aisin e-EAT8 · Integrierter E-Motor', ru: 'Aisin e-EAT8 · Встроенный эл. мотор' },
        specOverrides: {
          gearbox: { en: '8-Speed e-EAT8 Auto', de: '8-Stufen e-EAT8 Automatik', ru: '8-ст. Автомат e-EAT8' },
          clutchDmf: '@torqueConv'
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 8.2,
            badges: {
              en: ['Smooth e-EAT8', 'Instant E-Torque'],
              de: ['Sanftes e-EAT8', 'Sofort-Schub'],
              ru: ['Плавный e-EAT8', 'Мгновенная тяга']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Aisin e-EAT8 + 81 kW Wet-Clutch E-Motor', de: 'Aisin e-EAT8 + 81-kW-E-Motor (Nasskupplung)', ru: 'Aisin e-EAT8 + эл. мотор 81 кВт' } },
                { k: 'gearsStages', v: { en: '8 Forward + Reverse (EV/Hybrid)', de: '8 Vorwärts + Rückwärts (EV/Hybrid)', ru: '8 вперёд + задняя (EV/гибрид)' } },
                { k: 'fluidService', v: { en: 'AW-2 ATF (~60,000 km recommended)', de: 'AW-2 ATF (~60.000 km empfohlen)', ru: 'AW-2 ATF (рек. раз в 60 000 км)' } }
              ],
              note: { en: 'Replaces torque converter with a wet multi-plate clutch and 81 kW electric motor.', de: 'Ersetzt den Wandler durch eine Nasskupplung und den 81-kW-E-Motor.', ru: 'Гидротрансформатор заменён на мокрое сцепление и электромотор 81 кВт.' }
            }
          }
        },
        dossier: {
          en: {
            headline: 'Electrified Aisin e-EAT8 — Seamless EV-to-ICE Blending',
            strengths: ['Smooth electric creeping and silent launches in urban traffic.'],
            watchouts: ['More complex wet disconnect clutch than pure-ICE EAT8.'],
            beforeYouBuy: ['Test gentle acceleration transitions from Electric to Hybrid mode.']
          },
          de: {
            headline: 'Elektrifiziertes Aisin e-EAT8 — Nahtloser Wechsel E/Verbrenner',
            strengths: ['Sanftes elektrisches Kriechen und lautloses Anfahren in der Stadt.'],
            watchouts: ['Komplexere Trennkupplung als im reinen Verbrenner-EAT8.'],
            beforeYouBuy: ['Sanftes Umschalten von Electric auf Hybrid beim Beschleunigen testen.']
          },
          ru: {
            headline: 'Гибридный Aisin e-EAT8 — незаметный переход между EV и ДВС',
            strengths: ['Мягкое движение в пробках и бесшумный старт на электротяге.'],
            watchouts: ['Сложнее конструкция муфты отключения, чем у обычного EAT8.'],
            beforeYouBuy: ['Проверьте плавность подключения бензина при переходе из Electric в Hybrid.']
          }
        },
        repairGuideExtra: {
          routine: [{ when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' }, action: { en: 'e-EAT8 ATF fluid drain & fill', de: 'e-EAT8-Getriebeölwechsel (ATF)', ru: 'Частичная замена ATF в e-EAT8' }, cost: '€340–€520' }],
          critical: []
        }
      }
    },
    engines: [
      {
        id: '1.2-puretech-130',
      engineRef: 'psa-1.2-puretech-130',
      fuelType: 'petrol',
      hp: 130,
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          { id: 'eat6', estUsedPrice: '€14,900', specOverrides: { sprint0100: '10.5 s', topSpeed: '188 km/h', realWorldFuel: '7.0–7.8 L/100km' }, subStatDeltas: { accelerationOvertaking: { score: 5.7, badges: { en: ['10.5s 0–100 km/h', '188 km/h Top'], de: ['10,5s 0–100 km/h', '188 km/h Vmax'], ru: ['10,5с до 100 км/ч', '188 км/ч макс.'] } }, efficiencyFuel: { score: 6.2, badges: { en: ['7.0–7.8 L/100km', '53 L (~715 km)'], de: ['7,0–7,8 L/100km', '53 L (~715 km)'], ru: ['7,0–7,8 л/100 км', '53 л (~715 км)'] } } } },
          { id: 'eat8', estUsedPrice: '€17,900', specOverrides: { sprint0100: '9.7 s', topSpeed: '188 km/h', realWorldFuel: '6.6–7.4 L/100km' }, subStatDeltas: { accelerationOvertaking: { score: 6.2, badges: { en: ['9.7s 0–100 km/h', '188 km/h Top'], de: ['9,7s 0–100 km/h', '188 km/h Vmax'], ru: ['9,7с до 100 км/ч', '188 км/ч макс.'] } }, efficiencyFuel: { score: 6.6, badges: { en: ['6.6–7.4 L/100km', '53 L (~755 km)'], de: ['6,6–7,4 L/100km', '53 L (~755 km)'], ru: ['6,6–7,4 л/100 км', '53 л (~755 км)'] } } } }
        ],
        buyerFitGroup: 'petrol-wetbelt',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        fullName: '2016–2023 Peugeot 3008 1.2 PureTech 130',
        engineBadge: '1.2L PureTech • 131 HP',
        engineSubLabel: {"en":"1.2L Turbo 3-Cyl • 6-MT / EAT6 / EAT8","de":"1.2L Turbo 3-Zyl. • 6-Gang / EAT6 / EAT8","ru":"1.2L турбо 3-цил. • 6-МКПП / EAT6 / EAT8"},
        originalMsrp: '€28,900 New',
        estUsedPrice: '€14,200',
        perkLabel: {"en":"Low Entry Price · Watch Wet Belt","de":"Günstiger Einstieg · Ölbad-Zahnriemen prüfen","ru":"Доступная цена · Следить за ремнём в масле"},
        remarkablePositives: {
                  en: [
                            'Low entry price and broad EU supply for budget buyers',
                            'Punchy 230 Nm low-end turbo pull for city driving',
                            'Spacious 520 L family boot with flat load floor',
                            'Award-winning i-Cockpit cabin feels upscale and modern',
                            'Modest road tax and Euro 6 city-zone freedom'
                  ],
                  de: [
                            'Günstiger Einstieg und sehr großes Gebrauchtwagen-Angebot',
                            'Kräftige 230 Nm ab niedrigen Drehzahlen in der Stadt',
                            'Großer 520-L-Kofferraum mit ebenem Ladeboden',
                            'Hochwertiges i-Cockpit wirkt modern und eigenständig',
                            'Niedrige Kfz-Steuer und freie Fahrt in Umweltzonen'
                  ],
                  ru: [
                            'Доступная входная цена и огромный выбор на рынке',
                            'Бодрая тяга 230 Н·м с низов для городского ритма',
                            'Вместительный багажник 520 л с ровным полом',
                            'Стильный и современный салон Peugeot i-Cockpit',
                            'Низкий налог и свободный въезд в эко-зоны Европы'
                  ]
        },
        notableNegatives: {
                  en: [
                            'Wet timing belt degrades and risks oil-pickup clogging',
                            'Three-cylinder hum noticeable under hard acceleration',
                            'Rear seats feel snug for tall adult passengers',
                            'Slow highway acceleration when loaded with four adults',
                            'Weaker resale value due to well-known PureTech belt issues'
                  ],
                  de: [
                            'Ölbad-Zahnriemen franst aus und droht Ölsieb zu verstopfen',
                            'Dreizylinder-Klang beim starken Beschleunigen hörbar',
                            'Fond für sehr große Erwachsene etwas knapp bemessen',
                            'Zäher Autobahn-Durchzug bei voller Beladung',
                            'Gedrückter Restwert wegen bekannter PureTech-Riemenschäden'
                  ],
                  ru: [
                            'Ремень ГРМ в масле расслаивается и забивает маслоприёмник',
                            'Заметный звук 3-цилиндрового мотора при активном разгоне',
                            'Сзади тесновато для очень высоких пассажиров',
                            'Скромный запас тяги на трассе при полной загрузке',
                            'Сниженная ликвидность из-за известной проблемы ремня'
                  ]
        },
        specOverrides: {
          engineName: '1.2L PureTech 130 (EB2)',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: 'FWD · Open Diff',
          sprint0100: '9.5 s',
          topSpeed: '188 km/h',
          braking1000: '~36.2 m',
          brakeSetup: '@discs4',
          realWorldFuel: '6.4–7.2 L/100km',
          tankRange: '53 L (~780 km)',
          euroNorm: 'Euro 6b / 6d (Petrol)',
          taxInsurance: '@tierLow',
          serviceWear: '@tierModHigh',
          valueRetention: '@retModLow',
          resaleDemand: '@demSteady',
          towingBraked: '1,400 kg'
        },
        subStats: {
          transmissionDriveline: {
            "score": 7.6,
            "badges": {
              en: [
                "Simple 6-MT",
                "Aisin Auto Opt."
              ],
              de: [
                "Solides 6-Gang",
                "Aisin-Autom. opt."
              ],
              ru: [
                "Простая 6-МКПП",
                "Опц. Aisin АКПП"
              ]
            }
          },
          buildQualityRust: {
            "score": 7.6,
            "badges": {
              en: [
                "Galvanized Shell",
                "Bold Build Fit"
              ],
              de: [
                "Verzinkte Basis",
                "Gute Verarbeitung"
              ],
              ru: [
                "Оцинкованный кузов",
                "Крепкая сборка"
              ]
            }
          },
          electronicsReliability: {
            "score": 6.8,
            "badges": {
              en: [
                "i-Cockpit Screens",
                "Check Infotainment"
              ],
              de: [
                "i-Cockpit-Displays",
                "Infotainment prüfen"
              ],
              ru: [
                "Экраны i-Cockpit",
                "Проверить мультимедиа"
              ]
            }
          },
          rideNoiseComfort: {
            "score": 7.8,
            "badges": {
              en: [
                "Supple SUV Ride",
                "Quiet @ 130 km/h"
              ],
              de: [
                "Komfortables SUV",
                "Leise bei 130 km/h"
              ],
              ru: [
                "Мягкий ход SUV",
                "Тихо на 130 км/ч"
              ]
            }
          },
          interiorQualityFeatures: {
            "score": 8.2,
            "badges": {
              en: [
                "Iconic i-Cockpit",
                "Piano Toggle Keys"
              ],
              de: [
                "Markantes Cockpit",
                "Klaviertasten"
              ],
              ru: [
                "Стильный i-Cockpit",
                "Клавиши-тумблеры"
              ]
            }
          },
          visibilityManeuverability: {
            "score": 7,
            "badges": {
              en: [
                "10.4 m Turn Circle",
                "Thick C-Pillars"
              ],
              de: [
                "10,4 m Wendekreis",
                "Breite C-Säulen"
              ],
              ru: [
                "Разворот 10,4 м",
                "Широкие стойки"
              ]
            }
          },
          safetyProtection: {
            "score": 8.2,
            "badges": {
              en: [
                "5★ Euro NCAP (2016)",
                "Active Safety Pack"
              ],
              de: [
                "5★ Euro NCAP (2016)",
                "Assistenz-Paket"
              ],
              ru: [
                "5★ Euro NCAP (2016)",
                "Пакет ассистентов"
              ]
            }
          },
          passengerSpaceErgonomics: {
            "score": 7.7,
            "badges": {
              en: [
                "Good Family Room",
                "High SUV Entry"
              ],
              de: [
                "Guter Familienplatz",
                "Hoher Einstieg"
              ],
              ru: [
                "Удобно семье",
                "Высокая посадка"
              ]
            }
          },
          interiorBootSpace: {
            "score": 8.2,
            "badges": {
              en: [
                "520 L / 1,482 L",
                "Flat-Fold Floor"
              ],
              de: [
                "520 L / 1.482 L",
                "Ebener Boden"
              ],
              ru: [
                "520 л / 1 482 л",
                "Ровный пол"
              ]
            }
          },
          payloadTowing: {
            "score": 7.3,
            "badges": {
              en: [
                "495 kg Payload",
                "1,400 kg Tow"
              ],
              de: [
                "495 kg Zuladung",
                "1.400 kg Anh."
              ],
              ru: [
                "495 кг нагрузка",
                "1 400 кг прицеп"
              ]
            }
          },
          accelerationOvertaking: {
            "score": 6.3,
            "badges": {
              en: [
                "9.5s 0–100 km/h",
                "188 km/h Top"
              ],
              de: [
                "9,5s 0–100 km/h",
                "188 km/h Vmax"
              ],
              ru: [
                "9,5с до 100 км/ч",
                "188 км/ч макс."
              ]
            }
          },
          handlingAgility: {
            "score": 7.2,
            "badges": {
              en: [
                "Light & Agile",
                "Small Steering Wheel"
              ],
              de: [
                "Leicht & agil",
                "Kleines Lenkrad"
              ],
              ru: [
                "Лёгкий и юркий",
                "Малый руль"
              ]
            }
          },
          brakingPerformance: {
            "score": 7.6,
            "badges": {
              en: [
                "~36.2 m (100–0)",
                "4× Disc Brakes"
              ],
              de: [
                "~36,2 m (100–0)",
                "4× Scheibenbremsen"
              ],
              ru: [
                "~36,2 м (100–0)",
                "4× дисковые"
              ]
            }
          },
          efficiencyFuel: {
            "score": 6.8,
            "badges": {
              en: [
                "6.4–7.2 L/100km",
                "53 L (~780 km)"
              ],
              de: [
                "6,4–7,2 L/100km",
                "53 L (~780 km)"
              ],
              ru: [
                "6,4–7,2 л/100 км",
                "53 л (~780 км)"
              ]
            }
          },
          taxInsuranceNorm: {
            "score": 8.6,
            "badges": {
              en: [
                "Euro 6b/6d",
                "Low Tax Tier"
              ],
              de: [
                "Euro 6b/6d",
                "Niedrige Steuer"
              ],
              ru: [
                "Euro 6b/6d",
                "Низкий налог"
              ]
            }
          },
          maintenanceRepairCosts: {
            "score": 4.9,
            "badges": {
              en: [
                "60k–100k Belt",
                "Check Oil Screen"
              ],
              de: [
                "60–100tkm Riemen",
                "Ölsieb prüfen"
              ],
              ru: [
                "Ремень 60–100 ткм",
                "Чистка сетки"
              ]
            },
            "repairGuide": {
              "routine": [
                {
                  "when": {
                    "en": "6 yrs / 80–100,000 km",
                    "de": "6 Jahre / 80–100.000 km",
                    "ru": "6 лет / 80–100 тыс. км"
                  },
                  "action": {
                    "en": "Wet timing belt kit + water pump + oil sump clean",
                    "de": "Ölbad-Zahnriemen-Satz + Wasserpumpe + Ölsieb reinigen",
                    "ru": "Комплект ремня ГРМ в масле + помпа + чистка поддона"
                  },
                  "cost": "€750–€1,250"
                },
                {
                  "when": {
                    "en": "60,000 km / 4 yrs",
                    "de": "60.000 km / 4 Jahre",
                    "ru": "60 000 км / 4 года"
                  },
                  "action": {
                    "en": "Spark plugs & oil-separator inspection",
                    "de": "Zündkerzen & Ölabscheider-Prüfung",
                    "ru": "Свечи зажигания и проверка маслоотделителя"
                  },
                  "cost": "€180–€290"
                }
              ],
              "critical": [
                {
                  "when": {
                    "en": "50,000–120,000 km",
                    "de": "50.000–120.000 km",
                    "ru": "50–120 тыс. км"
                  },
                  "action": {
                    "en": "Clogged oil pickup strainer & low oil pressure",
                    "de": "Verstopftes Ölsieb & Öldruckverlust",
                    "ru": "Забитая сетка маслоприёмника и падение давления"
                  },
                  "cost": "€350–€950"
                },
                {
                  "when": {
                    "en": "80,000–160,000 km",
                    "de": "80.000–160.000 km",
                    "ru": "80–160 тыс. км"
                  },
                  "action": {
                    "en": "Piston ring oil consumption / walnut blasting",
                    "de": "Ölverbrauch Kolbenringe / Ventilreinigung",
                    "ru": "Расход масла кольцами / чистка клапанов"
                  },
                  "cost": "€500–€1,800"
                }
              ]
            }
          },
          depreciationResale: {
            "score": 5.9,
            "badges": {
              en: [
                "Budget Entry",
                "Belt-Risk Discount"
              ],
              de: [
                "Günstig gebraucht",
                "Abschlag wegen Riemen"
              ],
              ru: [
                "Доступный вход",
                "Скидка за ремень"
              ]
            }
          }
        }
      },
      {
        id: '1.6-thp-165',
      engineRef: 'psa-1.6-thp-165',
      fuelType: 'petrol',
      hp: 165,
        defaultGearboxId: 'eat6',
        gearboxes: [
          { id: 'eat6', isDefault: true }
        ],
        buyerFitGroup: 'petrol-turbo',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        fullName: '2016–2018 Peugeot 3008 1.6 THP 165 EAT6',
        engineBadge: '1.6L THP • 165 HP',
        engineSubLabel: {"en":"1.6L Turbo 4-Cyl • Aisin EAT6","de":"1.6L Turbo 4-Zyl. • Aisin EAT6","ru":"1.6L турбо 4-цил. • Aisin EAT6"},
        originalMsrp: '€32,900 New',
        estUsedPrice: '€15,600',
        perkLabel: {"en":"Smooth 4-Cyl + EAT6 · Chain Base","de":"Ruhiger 4-Zyl. + EAT6 · Steuerkette","ru":"Тихий 4-цил. + EAT6 · Цепь ГРМ"},
        remarkablePositives: {
                  en: [
                            'Refined four-cylinder paired with smooth Aisin EAT6 automatic',
                            'No wet timing belt worries unlike the 1.2 PureTech',
                            'Brisk 8.9s 0–100 km/h pace with confident overtaking',
                            'Spacious 520 L boot and upscale i-Cockpit interior',
                            'Euro 6b petrol stays welcome in urban low-emission zones'
                  ],
                  de: [
                            'Ruhiger Vierzylinder mit sanfter Aisin-EAT6-Automatik',
                            'Kein Ölbad-Zahnriemen wie beim 1.2 PureTech',
                            'Flotte 8,9s 0–100 km/h und souveränes Überholen',
                            'Großer 520-L-Kofferraum und edles i-Cockpit',
                            'Euro-6b-Benziner ohne Diesel-Fahrverbots-Sorgen'
                  ],
                  ru: [
                            'Плавный 4-цилиндровый мотор в паре с автоматом Aisin EAT6',
                            'Нет проблемного ремня в масле как у 1.2 PureTech',
                            'Бодрый разгон 8,9 с до 100 км/ч и уверенные обгоны',
                            'Просторный багажник 520 л и эффектный салон i-Cockpit',
                            'Бензиновый Euro 6b без ограничений в городах'
                  ]
        },
        notableNegatives: {
                  en: [
                            'Timing chain tensioner and high-pressure fuel pump still merit checks',
                            'Noticeably thirstier than diesels in town (7.4–8.2 L/100km)',
                            'Only offered pre-facelift with the older 6-speed EAT6',
                            'Intake valve carbon deposits can build up on short-trip cars',
                            'Tighter rear legroom than boxy SUV competitors'
                  ],
                  de: [
                            'Steuerkettenspanner und Hochdruckpumpe trotzdem prüfen',
                            'Spürbar höherer Verbrauch als Diesel (7,4–8,2 L/100km)',
                            'Nur vor dem Facelift mit älterer 6-Stufen-EAT6 erhältlich',
                            'Einlassventil-Verkokung bei reinem Kurzstreckenbetrieb möglich',
                            'Weniger Kniefreiheit im Fond als kastige SUV-Rivalen'
                  ],
                  ru: [
                            'Натяжитель цепи и ТНВД всё ещё требуют проверки при покупке',
                            'Заметно прожорливее дизелей (7,4–8,2 л/100 км)',
                            'Только дорестайлинг со старым 6-ст. автоматом EAT6',
                            'Возможен нагар на впускных клапанах при городских поездках',
                            'Чуть меньше места сзади, чем у более угловатых конкурентов'
                  ]
        },
        specOverrides: {
          engineName: '1.6L THP 165 (EP6FDT)',
          gearbox: '@auto6',
          clutchDmf: '@torqueConv',
          driveline: 'FWD · Open Diff',
          sprint0100: '8.9 s',
          topSpeed: '206 km/h',
          braking1000: '~35.8 m',
          brakeSetup: '@discs4',
          realWorldFuel: '7.4–8.2 L/100km',
          tankRange: '53 L (~680 km)',
          euroNorm: 'Euro 6b (Petrol)',
          taxInsurance: '@tierLowMod',
          serviceWear: '@tierMod',
          valueRetention: '@retMod',
          resaleDemand: '@demSteady',
          towingBraked: '1,550 kg'
        },
        subStats: {
          transmissionDriveline: {
            "score": 8.2,
            "badges": {
              en: [
                "Smooth Aisin EAT6",
                "Fluid @ 60k km"
              ],
              de: [
                "Sanftes Aisin EAT6",
                "Öl bei 60tkm"
              ],
              ru: [
                "Плавный Aisin EAT6",
                "ATF раз в 60 ткм"
              ]
            }
          },
          buildQualityRust: {
            "score": 7.6,
            "badges": {
              en: [
                "Galvanized Shell",
                "Bold Build Fit"
              ],
              de: [
                "Verzinkte Basis",
                "Gute Verarbeitung"
              ],
              ru: [
                "Оцинкованный кузов",
                "Крепкая сборка"
              ]
            }
          },
          electronicsReliability: {
            "score": 6.8,
            "badges": {
              en: [
                "i-Cockpit Screens",
                "Check Infotainment"
              ],
              de: [
                "i-Cockpit-Displays",
                "Infotainment prüfen"
              ],
              ru: [
                "Экраны i-Cockpit",
                "Проверить мультимедиа"
              ]
            }
          },
          rideNoiseComfort: {
            "score": 7.8,
            "badges": {
              en: [
                "Supple SUV Ride",
                "Quiet @ 130 km/h"
              ],
              de: [
                "Komfortables SUV",
                "Leise bei 130 km/h"
              ],
              ru: [
                "Мягкий ход SUV",
                "Тихо на 130 км/ч"
              ]
            }
          },
          interiorQualityFeatures: {
            "score": 8.2,
            "badges": {
              en: [
                "Iconic i-Cockpit",
                "Piano Toggle Keys"
              ],
              de: [
                "Markantes Cockpit",
                "Klaviertasten"
              ],
              ru: [
                "Стильный i-Cockpit",
                "Клавиши-тумблеры"
              ]
            }
          },
          visibilityManeuverability: {
            "score": 7,
            "badges": {
              en: [
                "10.4 m Turn Circle",
                "Thick C-Pillars"
              ],
              de: [
                "10,4 m Wendekreis",
                "Breite C-Säulen"
              ],
              ru: [
                "Разворот 10,4 м",
                "Широкие стойки"
              ]
            }
          },
          safetyProtection: {
            "score": 8.2,
            "badges": {
              en: [
                "5★ Euro NCAP (2016)",
                "Active Safety Pack"
              ],
              de: [
                "5★ Euro NCAP (2016)",
                "Assistenz-Paket"
              ],
              ru: [
                "5★ Euro NCAP (2016)",
                "Пакет ассистентов"
              ]
            }
          },
          passengerSpaceErgonomics: {
            "score": 7.7,
            "badges": {
              en: [
                "Good Family Room",
                "High SUV Entry"
              ],
              de: [
                "Guter Familienplatz",
                "Hoher Einstieg"
              ],
              ru: [
                "Удобно семье",
                "Высокая посадка"
              ]
            }
          },
          interiorBootSpace: {
            "score": 8.2,
            "badges": {
              en: [
                "520 L / 1,482 L",
                "Flat-Fold Floor"
              ],
              de: [
                "520 L / 1.482 L",
                "Ebener Boden"
              ],
              ru: [
                "520 л / 1 482 л",
                "Ровный пол"
              ]
            }
          },
          payloadTowing: {
            "score": 7.6,
            "badges": {
              en: [
                "495 kg Payload",
                "1,550 kg Tow"
              ],
              de: [
                "495 kg Zuladung",
                "1.550 kg Anh."
              ],
              ru: [
                "495 кг нагрузка",
                "1 550 кг прицеп"
              ]
            }
          },
          accelerationOvertaking: {
            "score": 6.9,
            "badges": {
              en: [
                "8.9s 0–100 km/h",
                "206 km/h Top"
              ],
              de: [
                "8,9s 0–100 km/h",
                "206 km/h Vmax"
              ],
              ru: [
                "8,9с до 100 км/ч",
                "206 км/ч макс."
              ]
            }
          },
          handlingAgility: {
            "score": 7.2,
            "badges": {
              en: [
                "Light & Agile",
                "Small Steering Wheel"
              ],
              de: [
                "Leicht & agil",
                "Kleines Lenkrad"
              ],
              ru: [
                "Лёгкий и юркий",
                "Малый руль"
              ]
            }
          },
          brakingPerformance: {
            "score": 7.9,
            "badges": {
              en: [
                "~35.8 m (100–0)",
                "4× Disc Brakes"
              ],
              de: [
                "~35,8 m (100–0)",
                "4× Scheibenbremsen"
              ],
              ru: [
                "~35,8 м (100–0)",
                "4× дисковые"
              ]
            }
          },
          efficiencyFuel: {
            "score": 5.8,
            "badges": {
              en: [
                "7.4–8.2 L/100km",
                "53 L (~680 km)"
              ],
              de: [
                "7,4–8,2 L/100km",
                "53 L (~680 km)"
              ],
              ru: [
                "7,4–8,2 л/100 км",
                "53 л (~680 км)"
              ]
            }
          },
          taxInsuranceNorm: {
            "score": 7.6,
            "badges": {
              en: [
                "Euro 6b",
                "Low-Mod Tax"
              ],
              de: [
                "Euro 6b",
                "Mäßige Steuer"
              ],
              ru: [
                "Euro 6b",
                "Умеренный налог"
              ]
            }
          },
          maintenanceRepairCosts: {
            "score": 6.9,
            "badges": {
              en: [
                "Chain · Watch Oil",
                "Direct-Inj Valves"
              ],
              de: [
                "Kette · Ölpflege",
                "DI-Verkokung"
              ],
              ru: [
                "Цепь · Масло",
                "Нагар GDI"
              ]
            },
            "repairGuide": {
              "routine": [
                {
                  "when": {
                    "en": "60,000 km / 4 yrs",
                    "de": "60.000 km / 4 Jahre",
                    "ru": "60 000 км / 4 года"
                  },
                  "action": {
                    "en": "Aisin EAT6 ATF fluid drain & fill",
                    "de": "EAT6-Automatikgetriebeöl-Wechsel (ATF)",
                    "ru": "Частичная замена масла ATF в EAT6"
                  },
                  "cost": "€260–€380"
                },
                {
                  "when": {
                    "en": "60,000 km / 4 yrs",
                    "de": "60.000 km / 4 Jahre",
                    "ru": "60 000 км / 4 года"
                  },
                  "action": {
                    "en": "Iridium spark plugs & coolant check",
                    "de": "Iridium-Zündkerzen & Kühlmittelprüfung",
                    "ru": "Иридиевые свечи и проверка антифриза"
                  },
                  "cost": "€160–€240"
                }
              ],
              "critical": [
                {
                  "when": {
                    "en": "90,000–140,000 km",
                    "de": "90.000–140.000 km",
                    "ru": "90–140 тыс. км"
                  },
                  "action": {
                    "en": "High-pressure fuel pump (HPFP) failure",
                    "de": "Hochdruckpumpe (HPFP) Defekt",
                    "ru": "Отказ топливного насоса высокого давления (ТНВД)"
                  },
                  "cost": "€480–€850"
                },
                {
                  "when": {
                    "en": "100,000–160,000 km",
                    "de": "100.000–160.000 km",
                    "ru": "100–160 тыс. км"
                  },
                  "action": {
                    "en": "Thermostat housing leak / timing chain tensioner",
                    "de": "Thermostatgehäuse undicht / Kettenspanner",
                    "ru": "Течь корпуса термостата / натяжитель цепи"
                  },
                  "cost": "€420–€1,400"
                }
              ]
            }
          },
          depreciationResale: {
            "score": 7.2,
            "badges": {
              en: [
                "Fair Value",
                "Steady Demand"
              ],
              de: [
                "Guter Restwert",
                "Solide Nachfrage"
              ],
              ru: [
                "Честная цена",
                "Ровный спрос"
              ]
            }
          }
        }
      },
      {
        id: '1.6-puretech-180',
      engineRef: 'psa-1.6-puretech-180',
      fuelType: 'petrol',
      hp: 180,
        defaultGearboxId: 'eat8',
        gearboxes: [
          { id: 'eat8', isDefault: true }
        ],
        buyerFitGroup: 'petrol-turbo',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        fullName: '2018–2021 Peugeot 3008 1.6 PureTech 180 EAT8',
        engineBadge: '1.6L PureTech • 181 HP',
        engineSubLabel: {"en":"1.6L Turbo 4-Cyl • Aisin EAT8","de":"1.6L Turbo 4-Zyl. • Aisin EAT8","ru":"1.6L турбо 4-цил. • Aisin EAT8"},
        originalMsrp: '€36,900 New',
        estUsedPrice: '€18,900',
        perkLabel: {"en":"Best Pure-Petrol Choice · EAT8","de":"Bester Benziner · Kette + EAT8","ru":"Лучший бензин · Цепь + EAT8"},
        remarkablePositives: {
                  en: [
                            'Best pure-petrol 3008: chain-driven 4-cyl with zero wet-belt risk',
                            'Silky 8-speed Aisin EAT8 keeps highway rpm low and calm',
                            'Strong 8.0s 0–100 km/h sprint makes overtaking effortless',
                            'Full 520 L boot without any hybrid battery intrusion',
                            'Euro 6d-TEMP / 6d petrol future-proofs city access'
                  ],
                  de: [
                            'Bester reiner Benziner: Ketten-Vierzylinder ohne Ölbad-Riemen',
                            'Sanfte 8-Stufen-Aisin-EAT8 für ruhige Autobahnfahrten',
                            'Starke 8,0s 0–100 km/h für souveräne Überholmanöver',
                            'Volle 520 L Kofferraum ohne Hybrid-Akku-Verlust',
                            'Zukunftssicherer Euro-6d-Benziner für Innenstädte'
                  ],
                  ru: [
                            'Лучший чистый бензин: цепной 4-цил. без ремня в масле',
                            'Плавный 8-ст. автомат Aisin EAT8 держит низкие обороты',
                            'Бодрые 8,0 с до 100 км/ч для лёгких обгонов',
                            'Полные 520 л багажника без потери места под батарею',
                            'Чистый Euro 6d для въезда в любые города Европы'
                  ]
        },
        notableNegatives: {
                  en: [
                            'Harder to find on the used market than 1.2 PureTech or diesels',
                            'Higher fuel consumption than BlueHDi on long motorway runs',
                            'Timing chain and HPFP still need attentive oil-change records',
                            'Higher used price than older 1.6 THP 165 siblings',
                            'Modest rear knee room for tall adults'
                  ],
                  de: [
                            'Gebraucht seltener zu finden als 1.2 PureTech oder Diesel',
                            'Auf Langstrecken durstiger als die BlueHDi-Diesel',
                            'Steuerkette und HPFP profitieren von jährlicher Ölpflege',
                            'Gebraucht teurer als ältere 1.6 THP 165',
                            'Eher knappe Kniefreiheit im Fond für Große'
                  ],
                  ru: [
                            'Реже встречается на вторичке, чем 1.2 PureTech и дизели',
                            'Выше расход на трассе, чем у дизелей BlueHDi',
                            'Цепь и ТНВД любят своевременную ежегодную замену масла',
                            'Дороже на вторичном рынке, чем ранний 1.6 THP 165',
                            'Умеренный запас места для ног сзади'
                  ]
        },
        specOverrides: {
          engineName: '1.6L PureTech 180 (EP6FADTXD)',
          gearbox: {"en":"8-Speed Torque Auto (EAT8)","de":"8-Stufen Wandler-Automatik (EAT8)","ru":"8-ст. Автомат (EAT8)"},
          clutchDmf: '@torqueConv',
          driveline: 'FWD · Open Diff',
          sprint0100: '8.0 s',
          topSpeed: '222 km/h',
          braking1000: '~35.6 m',
          brakeSetup: '@discs4',
          realWorldFuel: '7.0–7.8 L/100km',
          tankRange: '53 L (~715 km)',
          euroNorm: 'Euro 6d-TEMP / 6d (Petrol)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod',
          valueRetention: '@retHigh',
          resaleDemand: '@demFast',
          towingBraked: '1,550 kg'
        },
        subStats: {
          transmissionDriveline: {
            "score": 8.6,
            "badges": {
              en: [
                "Silky Aisin EAT8",
                "Low Autobahn RPM"
              ],
              de: [
                "Sanftes Aisin EAT8",
                "Niedrige Drehzahl"
              ],
              ru: [
                "Мягкий Aisin EAT8",
                "Тихо на трассе"
              ]
            }
          },
          buildQualityRust: {
            "score": 7.6,
            "badges": {
              en: [
                "Galvanized Shell",
                "Bold Build Fit"
              ],
              de: [
                "Verzinkte Basis",
                "Gute Verarbeitung"
              ],
              ru: [
                "Оцинкованный кузов",
                "Крепкая сборка"
              ]
            }
          },
          electronicsReliability: {
            "score": 6.8,
            "badges": {
              en: [
                "i-Cockpit Screens",
                "Check Infotainment"
              ],
              de: [
                "i-Cockpit-Displays",
                "Infotainment prüfen"
              ],
              ru: [
                "Экраны i-Cockpit",
                "Проверить мультимедиа"
              ]
            }
          },
          rideNoiseComfort: {
            "score": 7.8,
            "badges": {
              en: [
                "Supple SUV Ride",
                "Quiet @ 130 km/h"
              ],
              de: [
                "Komfortables SUV",
                "Leise bei 130 km/h"
              ],
              ru: [
                "Мягкий ход SUV",
                "Тихо на 130 км/ч"
              ]
            }
          },
          interiorQualityFeatures: {
            "score": 8.2,
            "badges": {
              en: [
                "Iconic i-Cockpit",
                "Piano Toggle Keys"
              ],
              de: [
                "Markantes Cockpit",
                "Klaviertasten"
              ],
              ru: [
                "Стильный i-Cockpit",
                "Клавиши-тумблеры"
              ]
            }
          },
          visibilityManeuverability: {
            "score": 7,
            "badges": {
              en: [
                "10.4 m Turn Circle",
                "Thick C-Pillars"
              ],
              de: [
                "10,4 m Wendekreis",
                "Breite C-Säulen"
              ],
              ru: [
                "Разворот 10,4 м",
                "Широкие стойки"
              ]
            }
          },
          safetyProtection: {
            "score": 8.2,
            "badges": {
              en: [
                "5★ Euro NCAP (2016)",
                "Active Safety Pack"
              ],
              de: [
                "5★ Euro NCAP (2016)",
                "Assistenz-Paket"
              ],
              ru: [
                "5★ Euro NCAP (2016)",
                "Пакет ассистентов"
              ]
            }
          },
          passengerSpaceErgonomics: {
            "score": 7.7,
            "badges": {
              en: [
                "Good Family Room",
                "High SUV Entry"
              ],
              de: [
                "Guter Familienplatz",
                "Hoher Einstieg"
              ],
              ru: [
                "Удобно семье",
                "Высокая посадка"
              ]
            }
          },
          interiorBootSpace: {
            "score": 8.2,
            "badges": {
              en: [
                "520 L / 1,482 L",
                "Flat-Fold Floor"
              ],
              de: [
                "520 L / 1.482 L",
                "Ebener Boden"
              ],
              ru: [
                "520 л / 1 482 л",
                "Ровный пол"
              ]
            }
          },
          payloadTowing: {
            "score": 7.6,
            "badges": {
              en: [
                "495 kg Payload",
                "1,550 kg Tow"
              ],
              de: [
                "495 kg Zuladung",
                "1.550 kg Anh."
              ],
              ru: [
                "495 кг нагрузка",
                "1 550 кг прицеп"
              ]
            }
          },
          accelerationOvertaking: {
            "score": 7.7,
            "badges": {
              en: [
                "8.0s 0–100 km/h",
                "222 km/h Top"
              ],
              de: [
                "8,0s 0–100 km/h",
                "222 km/h Vmax"
              ],
              ru: [
                "8,0с до 100 км/ч",
                "222 км/ч макс."
              ]
            }
          },
          handlingAgility: {
            "score": 7.2,
            "badges": {
              en: [
                "Light & Agile",
                "Small Steering Wheel"
              ],
              de: [
                "Leicht & agil",
                "Kleines Lenkrad"
              ],
              ru: [
                "Лёгкий и юркий",
                "Малый руль"
              ]
            }
          },
          brakingPerformance: {
            "score": 8,
            "badges": {
              en: [
                "~35.6 m (100–0)",
                "4× Disc Brakes"
              ],
              de: [
                "~35,6 m (100–0)",
                "4× Scheibenbremsen"
              ],
              ru: [
                "~35,6 м (100–0)",
                "4× дисковые"
              ]
            }
          },
          efficiencyFuel: {
            "score": 6.2,
            "badges": {
              en: [
                "7.0–7.8 L/100km",
                "53 L (~715 km)"
              ],
              de: [
                "7,0–7,8 L/100km",
                "53 L (~715 km)"
              ],
              ru: [
                "7,0–7,8 л/100 км",
                "53 л (~715 км)"
              ]
            }
          },
          taxInsuranceNorm: {
            "score": 7.3,
            "badges": {
              en: [
                "Euro 6d Petrol",
                "Moderate Tax"
              ],
              de: [
                "Euro 6d Benziner",
                "Mittlere Steuer"
              ],
              ru: [
                "Euro 6d бензин",
                "Средний налог"
              ]
            }
          },
          maintenanceRepairCosts: {
            "score": 7.4,
            "badges": {
              en: [
                "Clean Oil 10–15k",
                "No Wet-Belt Bill"
              ],
              de: [
                "Öl alle 10–15tkm",
                "Kein Riemen-Risiko"
              ],
              ru: [
                "Масло 10–15 ткм",
                "Без замены ремня"
              ]
            },
            "repairGuide": {
              "routine": [
                {
                  "when": {
                    "en": "60,000 km / 4 yrs",
                    "de": "60.000 km / 4 Jahre",
                    "ru": "60 000 км / 4 года"
                  },
                  "action": {
                    "en": "Aisin EAT8 ATF fluid drain & fill",
                    "de": "EAT8-Getriebeölwechsel (ATF)",
                    "ru": "Частичная замена ATF в EAT8"
                  },
                  "cost": "€320–€460"
                },
                {
                  "when": {
                    "en": "60,000 km / 4 yrs",
                    "de": "60.000 km / 4 Jahre",
                    "ru": "60 000 км / 4 года"
                  },
                  "action": {
                    "en": "Spark plugs & ignition coil check",
                    "de": "Zündkerzen & Zündspulen prüfen",
                    "ru": "Свечи и проверка катушек зажигания"
                  },
                  "cost": "€170–€260"
                }
              ],
              "critical": [
                {
                  "when": {
                    "en": "100,000–160,000 km",
                    "de": "100.000–160.000 km",
                    "ru": "100–160 тыс. км"
                  },
                  "action": {
                    "en": "Thermostat housing leak or HPFP wear",
                    "de": "Thermostatgehäuse undicht / HPFP-Verschleiß",
                    "ru": "Течь корпуса термостата / износ ТНВД"
                  },
                  "cost": "€450–€880"
                },
                {
                  "when": {
                    "en": "150,000+ km",
                    "de": "150.000+ km",
                    "ru": "150 000+ км"
                  },
                  "action": {
                    "en": "Timing chain & guide rail stretch",
                    "de": "Steuerkette & Führungsschienen gelängt",
                    "ru": "Растяжение цепи и износ направляющих"
                  },
                  "cost": "€950–€1,450"
                }
              ]
            }
          },
          depreciationResale: {
            "score": 9,
            "badges": {
              en: [
                "Strong Demand",
                "Best Petrol Resale"
              ],
              de: [
                "Hohe Nachfrage",
                "Bester Benziner"
              ],
              ru: [
                "Высокий спрос",
                "Лучший бензин"
              ]
            }
          }
        }
      },
      {
        id: '1.6-bluehdi-120',
      engineRef: 'psa-1.6-bluehdi-120',
      fuelType: 'diesel',
      hp: 120,
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          { id: 'eat6', estUsedPrice: '€15,200', specOverrides: { sprint0100: '11.6 s', topSpeed: '185 km/h', realWorldFuel: '5.1–5.9 L/100km' }, subStatDeltas: { accelerationOvertaking: { score: 5.0, badges: { en: ['11.6s 0–100 km/h', '185 km/h Top'], de: ['11,6s 0–100 km/h', '185 km/h Vmax'], ru: ['11,6с до 100 км/ч', '185 км/ч макс.'] } }, efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km', '53 L (~960 km)'], de: ['5,1–5,9 L/100km', '53 L (~960 km)'], ru: ['5,1–5,9 л/100 км', '53 л (~960 км)'] } } } }
        ],
        buyerFitGroup: 'diesel-cruiser',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        fullName: '2016–2018 Peugeot 3008 1.6 BlueHDi 120',
        engineBadge: '1.6L BlueHDi • 120 HP',
        engineSubLabel: {"en":"1.6L Turbo Diesel • 6-MT / EAT6","de":"1.6L Turbodiesel • 6-Gang / EAT6","ru":"1.6L турбодизель • 6-МКПП / EAT6"},
        originalMsrp: '€31,400 New',
        estUsedPrice: '€14,100',
        perkLabel: {"en":"Proven DV6 Diesel · Watch AdBlue Tank","de":"Bewährter DV6-Diesel · AdBlue-Tank prüfen","ru":"Проверенный DV6 · Проверить бак AdBlue"},
        remarkablePositives: {
                  en: [
                            'Extremely frugal 4.8–5.6 L/100km highway cruising',
                            'Dry timing belt (no wet-belt risk, no 7 mm cam chain)',
                            'Stout 300 Nm torque handles family loads calmly',
                            'Low used entry price with long 1,000+ km tank range',
                            'Full 520 L boot with flat folding floor'
                  ],
                  de: [
                            'Extrem sparsame 4,8–5,6 L/100km im Alltag',
                            'Trockener Zahnriemen (kein Ölbad, keine 7-mm-Kette)',
                            'Solide 300 Nm für entspannte Familienfahrten',
                            'Günstiger Einstieg mit über 1.000 km Reichweite',
                            'Volle 520 L Kofferraum mit ebenem Ladeboden'
                  ],
                  ru: [
                            'Очень экономичный расход 4,8–5,6 л/100 км в жизни',
                            'Сухой ремень ГРМ (без ремня в масле и 7-мм цепи)',
                            'Тяговитые 300 Н·м для спокойных семейных поездок',
                            'Доступная цена и свыше 1 000 км запаса хода',
                            'Полный багажник 520 л с ровным полом'
                  ]
        },
        notableNegatives: {
                  en: [
                            'AdBlue tank / urea pump failure is a notorious PSA weak spot',
                            'Modest 11.2s sprint feels calm on steep motorway climbs',
                            'Euro 6b diesel lacks the newest Euro 6d emissions badge',
                            'Pre-facelift only — older infotainment and headlamps',
                            'Unsuitable for short urban-only trips (DPF/EGR soot)'
                  ],
                  de: [
                            'AdBlue-Tank / Förderpumpe ist eine bekannte PSA-Schwachstelle',
                            'Gemächliche 11,2s wirken an Steigungen eher ruhig',
                            'Euro-6b-Diesel ohne die neueste Euro-6d-Einstufung',
                            'Nur vor dem Facelift mit älterem Infotainment erhältlich',
                            'Ungeeignet für reine Stadtkurzstrecken (DPF/AGR)'
                  ],
                  ru: [
                            'Бак AdBlue и насос мочевины — известное слабое место PSA',
                            'Спокойные 11,2 с до 100 км/ч ощущаются скромно на подъёмах',
                            'Дизель Euro 6b без новейшего стандарта Euro 6d',
                            'Только дорестайлинг с ранней мультимедиа',
                            'Плохо подходит для коротких городских поездок (DPF/EGR)'
                  ]
        },
        specOverrides: {
          engineName: '1.6L BlueHDi 120 (DV6FC)',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: 'FWD · Open Diff',
          sprint0100: '11.2 s',
          topSpeed: '189 km/h',
          braking1000: '~36.2 m',
          brakeSetup: '@discs4',
          realWorldFuel: '4.8–5.6 L/100km',
          tankRange: '53 L (~1,020 km)',
          euroNorm: 'Euro 6b (Diesel · AdBlue)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierLowMod',
          valueRetention: '@retMod',
          resaleDemand: '@demSteady',
          towingBraked: '1,300 kg'
        },
        subStats: {
          transmissionDriveline: {
            "score": 7.9,
            "badges": {
              en: [
                "Simple 6-MT",
                "Aisin EAT6 Opt."
              ],
              de: [
                "Solides 6-Gang",
                "Aisin EAT6 opt."
              ],
              ru: [
                "Простая 6-МКПП",
                "Опц. Aisin EAT6"
              ]
            }
          },
          buildQualityRust: {
            "score": 7.6,
            "badges": {
              en: [
                "Galvanized Shell",
                "Bold Build Fit"
              ],
              de: [
                "Verzinkte Basis",
                "Gute Verarbeitung"
              ],
              ru: [
                "Оцинкованный кузов",
                "Крепкая сборка"
              ]
            }
          },
          electronicsReliability: {
            "score": 6.8,
            "badges": {
              en: [
                "i-Cockpit Screens",
                "Check Infotainment"
              ],
              de: [
                "i-Cockpit-Displays",
                "Infotainment prüfen"
              ],
              ru: [
                "Экраны i-Cockpit",
                "Проверить мультимедиа"
              ]
            }
          },
          rideNoiseComfort: {
            "score": 7.8,
            "badges": {
              en: [
                "Supple SUV Ride",
                "Quiet @ 130 km/h"
              ],
              de: [
                "Komfortables SUV",
                "Leise bei 130 km/h"
              ],
              ru: [
                "Мягкий ход SUV",
                "Тихо на 130 км/ч"
              ]
            }
          },
          interiorQualityFeatures: {
            "score": 8.2,
            "badges": {
              en: [
                "Iconic i-Cockpit",
                "Piano Toggle Keys"
              ],
              de: [
                "Markantes Cockpit",
                "Klaviertasten"
              ],
              ru: [
                "Стильный i-Cockpit",
                "Клавиши-тумблеры"
              ]
            }
          },
          visibilityManeuverability: {
            "score": 7,
            "badges": {
              en: [
                "10.4 m Turn Circle",
                "Thick C-Pillars"
              ],
              de: [
                "10,4 m Wendekreis",
                "Breite C-Säulen"
              ],
              ru: [
                "Разворот 10,4 м",
                "Широкие стойки"
              ]
            }
          },
          safetyProtection: {
            "score": 8.2,
            "badges": {
              en: [
                "5★ Euro NCAP (2016)",
                "Active Safety Pack"
              ],
              de: [
                "5★ Euro NCAP (2016)",
                "Assistenz-Paket"
              ],
              ru: [
                "5★ Euro NCAP (2016)",
                "Пакет ассистентов"
              ]
            }
          },
          passengerSpaceErgonomics: {
            "score": 7.7,
            "badges": {
              en: [
                "Good Family Room",
                "High SUV Entry"
              ],
              de: [
                "Guter Familienplatz",
                "Hoher Einstieg"
              ],
              ru: [
                "Удобно семье",
                "Высокая посадка"
              ]
            }
          },
          interiorBootSpace: {
            "score": 8.2,
            "badges": {
              en: [
                "520 L / 1,482 L",
                "Flat-Fold Floor"
              ],
              de: [
                "520 L / 1.482 L",
                "Ebener Boden"
              ],
              ru: [
                "520 л / 1 482 л",
                "Ровный пол"
              ]
            }
          },
          payloadTowing: {
            "score": 7,
            "badges": {
              en: [
                "495 kg Payload",
                "1,300 kg Tow"
              ],
              de: [
                "495 kg Zuladung",
                "1.300 kg Anh."
              ],
              ru: [
                "495 кг нагрузка",
                "1 300 кг прицеп"
              ]
            }
          },
          accelerationOvertaking: {
            "score": 5.3,
            "badges": {
              en: [
                "11.2s 0–100 km/h",
                "189 km/h Top"
              ],
              de: [
                "11,2s 0–100 km/h",
                "189 km/h Vmax"
              ],
              ru: [
                "11,2с до 100 км/ч",
                "189 км/ч макс."
              ]
            }
          },
          handlingAgility: {
            "score": 7.2,
            "badges": {
              en: [
                "Light & Agile",
                "Small Steering Wheel"
              ],
              de: [
                "Leicht & agil",
                "Kleines Lenkrad"
              ],
              ru: [
                "Лёгкий и юркий",
                "Малый руль"
              ]
            }
          },
          brakingPerformance: {
            "score": 7.6,
            "badges": {
              en: [
                "~36.2 m (100–0)",
                "4× Disc Brakes"
              ],
              de: [
                "~36,2 m (100–0)",
                "4× Scheibenbremsen"
              ],
              ru: [
                "~36,2 м (100–0)",
                "4× дисковые"
              ]
            }
          },
          efficiencyFuel: {
            "score": 8.4,
            "badges": {
              en: [
                "4.8–5.6 L/100km",
                "53 L (~1,020 km)"
              ],
              de: [
                "4,8–5,6 L/100km",
                "53 L (~1.020 km)"
              ],
              ru: [
                "4,8–5,6 л/100 км",
                "53 л (~1 020 км)"
              ]
            }
          },
          taxInsuranceNorm: {
            "score": 6.6,
            "badges": {
              en: [
                "Euro 6b Diesel",
                "Moderate Tax"
              ],
              de: [
                "Euro 6b Diesel",
                "Mittlere Steuer"
              ],
              ru: [
                "Euro 6b дизель",
                "Средний налог"
              ]
            }
          },
          maintenanceRepairCosts: {
            "score": 7.5,
            "badges": {
              en: [
                "Dry Timing Belt",
                "AdBlue Watch"
              ],
              de: [
                "Trockenriemen",
                "AdBlue-Risiko"
              ],
              ru: [
                "Сухой ремень ГРМ",
                "Бак AdBlue"
              ]
            },
            "repairGuide": {
              "routine": [
                {
                  "when": {
                    "en": "10 yrs / 160–180,000 km",
                    "de": "10 Jahre / 160–180.000 km",
                    "ru": "10 лет / 160–180 тыс. км"
                  },
                  "action": {
                    "en": "Timing belt kit + water pump replacement",
                    "de": "Zahnriemen-Satz + Wasserpumpe erneuern",
                    "ru": "Замена комплекта ремня ГРМ и помпы"
                  },
                  "cost": "€650–€950"
                },
                {
                  "when": {
                    "en": "120,000 km",
                    "de": "120.000 km",
                    "ru": "120 000 км"
                  },
                  "action": {
                    "en": "Eolys DPF fluid pouch refill/replacement",
                    "de": "Eolys-DPF-Additiv erneuern",
                    "ru": "Замена/доливка жидкости Eolys для DPF"
                  },
                  "cost": "€240–€380"
                }
              ],
              "critical": [
                {
                  "when": {
                    "en": "70,000–160,000 km",
                    "de": "70.000–160.000 km",
                    "ru": "70–160 тыс. км"
                  },
                  "action": {
                    "en": "AdBlue tank / urea pump failure (crystallization)",
                    "de": "AdBlue-Tank / Förderpumpe Defekt",
                    "ru": "Отказ бака и насоса AdBlue (кристаллизация)"
                  },
                  "cost": "€950–€1,400"
                },
                {
                  "when": {
                    "en": "80,000–150,000 km",
                    "de": "80.000–150.000 km",
                    "ru": "80–150 тыс. км"
                  },
                  "action": {
                    "en": "AdBlue dosing injector clogging / NOx sensor",
                    "de": "AdBlue-Dosierdüse verstopft / NOx-Sensor",
                    "ru": "Засор форсунки AdBlue / датчик NOx"
                  },
                  "cost": "€350–€680"
                }
              ]
            }
          },
          depreciationResale: {
            "score": 7.1,
            "badges": {
              en: [
                "Budget Diesel",
                "Solid Value"
              ],
              de: [
                "Günstiger Diesel",
                "Stabiler Wert"
              ],
              ru: [
                "Выгодный дизель",
                "Хороший спрос"
              ]
            }
          }
        }
      },
      {
        id: '1.5-bluehdi-130',
      engineRef: 'psa-1.5-bluehdi-130',
      fuelType: 'diesel',
      hp: 130,
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true },
          { id: 'eat8', estUsedPrice: '€20,400', specOverrides: { sprint0100: '11.5 s', topSpeed: '189 km/h', realWorldFuel: '5.1–5.9 L/100km' }, subStatDeltas: { accelerationOvertaking: { score: 5.0, badges: { en: ['11.5s 0–100 km/h', '189 km/h Top'], de: ['11,5s 0–100 km/h', '189 km/h Vmax'], ru: ['11,5с до 100 км/ч', '189 км/ч макс.'] } }, efficiencyFuel: { score: 8.1, badges: { en: ['5.1–5.9 L/100km', '53 L (~960 km)'], de: ['5,1–5,9 L/100km', '53 L (~960 km)'], ru: ['5,1–5,9 л/100 км', '53 л (~960 км)'] } } } }
        ],
        buyerFitGroup: 'diesel-cruiser',
        dossierGroup: 'standard-chassis',
        isDefault: true,
        drivetrain: 'FWD',
        fullName: '2018–2023 Peugeot 3008 1.5 BlueHDi 130',
        engineBadge: '1.5L BlueHDi • 131 HP',
        engineSubLabel: {"en":"1.5L Turbo Diesel • 6-MT / EAT8","de":"1.5L Turbodiesel • 6-Gang / EAT8","ru":"1.5L турбодизель • 6-МКПП / EAT8"},
        originalMsrp: '€33,200 New',
        estUsedPrice: '€18,200',
        perkLabel: {"en":"German Market Sweet Spot · Check 7→8mm Chain","de":"Markt-Bestseller · 7→8-mm-Kette prüfen","ru":"Хит рынка · Проверить цепь 7→8 мм"},
        remarkablePositives: {
                  en: [
                            'Best-selling Euro 6d diesel with ~1,000 km real tank range',
                            'Crisp 8-speed Aisin EAT8 option pairs effortlessly on motorways',
                            'Broad EU/DE facelift Allure Pack supply at fair used prices',
                            'Full 520 L boot with flat load floor & high seating',
                            'Strong resale demand from European commuters'
                  ],
                  de: [
                            'Beliebtester Euro-6d-Diesel mit ~1.000 km Praxisreichweite',
                            'Sanfte 8-Stufen-Aisin-EAT8 perfekt für lange Autobahnfahrten',
                            'Sehr breites Facelift-Allure-Pack-Angebot auf dem Markt',
                            'Volle 520 L Kofferraum und bequeme hohe Sitzposition',
                            'Starke Nachfrage und guter Wiederverkauf bei Pendlern'
                  ],
                  ru: [
                            'Самый популярный дизель Euro 6d с запасом хода ~1 000 км',
                            'Отличный опциональный 8-ст. автомат Aisin EAT8 для трассы',
                            'Широкий выбор рестайлингов Allure Pack по честным ценам',
                            'Полный багажник 520 л и удобная высокая посадка',
                            'Высокая ликвидность среди европейских путешественников'
                  ]
        },
        notableNegatives: {
                  en: [
                            'Pre-02/2023 7 mm camshaft chain can stretch or snap (upgrade to 8 mm)',
                            'AdBlue tank / urea pump remains a recurring PSA weak spot',
                            'Modest 10.8–11.5s 0–100 km/h sprint for steep overtaking',
                            'Unsuitable for short city-only commutes (DPF soot)',
                            'Rear knee room feels snug for very tall adults'
                  ],
                  de: [
                            '7-mm-Nockenwellenkette (vor 02/2023) kann sich längen oder reißen',
                            'AdBlue-Tank / Förderpumpe bleibt eine typische PSA-Schwachstelle',
                            'Ruhiger 10,8–11,5s Sprint für flotte Überholmanöver',
                            'Nicht ideal für reine Stadtkurzstrecken (DPF-Beladung)',
                            'Beinfreiheit im Fond für sehr Große eher knapp'
                  ],
                  ru: [
                            '7-мм цепь распредвалов (до 02/2023) склонна к растяжению и обрыву',
                            'Бак AdBlue и насос остаются типичной слабостью PSA',
                            'Спокойный разгон 10,8–11,5 с на затяжных обгонах',
                            'Не подходит для коротких поездок по городу (DPF)',
                            'Умеренный запас места для ног сзади'
                  ]
        },
        specOverrides: {
          engineName: '1.5L BlueHDi 130 (DV5RC)',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: 'FWD · Open Diff',
          sprint0100: '10.8 s',
          topSpeed: '192 km/h',
          braking1000: '~36.0 m',
          brakeSetup: '@discs4',
          realWorldFuel: '4.9–5.7 L/100km',
          tankRange: '53 L (~1,000 km)',
          euroNorm: 'Euro 6d-TEMP / 6d (Diesel)',
          taxInsurance: '@tierMod',
          serviceWear: '@tierMod',
          valueRetention: '@retHigh',
          resaleDemand: '@demFast',
          towingBraked: '1,500 kg'
        },
        subStats: {
          transmissionDriveline: {
            "score": 8.2,
            "badges": {
              en: [
                "6-MT Standard",
                "EAT8 Sweet Spot"
              ],
              de: [
                "6-Gang Serie",
                "EAT8 Empfehlung"
              ],
              ru: [
                "6-МКПП база",
                "Хит Aisin EAT8"
              ]
            }
          },
          buildQualityRust: {
            "score": 7.6,
            "badges": {
              en: [
                "Galvanized Shell",
                "Bold Build Fit"
              ],
              de: [
                "Verzinkte Basis",
                "Gute Verarbeitung"
              ],
              ru: [
                "Оцинкованный кузов",
                "Крепкая сборка"
              ]
            }
          },
          electronicsReliability: {
            "score": 6.8,
            "badges": {
              en: [
                "i-Cockpit Screens",
                "Check Infotainment"
              ],
              de: [
                "i-Cockpit-Displays",
                "Infotainment prüfen"
              ],
              ru: [
                "Экраны i-Cockpit",
                "Проверить мультимедиа"
              ]
            }
          },
          rideNoiseComfort: {
            "score": 7.8,
            "badges": {
              en: [
                "Supple SUV Ride",
                "Quiet @ 130 km/h"
              ],
              de: [
                "Komfortables SUV",
                "Leise bei 130 km/h"
              ],
              ru: [
                "Мягкий ход SUV",
                "Тихо на 130 км/ч"
              ]
            }
          },
          interiorQualityFeatures: {
            "score": 8.2,
            "badges": {
              en: [
                "Iconic i-Cockpit",
                "Piano Toggle Keys"
              ],
              de: [
                "Markantes Cockpit",
                "Klaviertasten"
              ],
              ru: [
                "Стильный i-Cockpit",
                "Клавиши-тумблеры"
              ]
            }
          },
          visibilityManeuverability: {
            "score": 7,
            "badges": {
              en: [
                "10.4 m Turn Circle",
                "Thick C-Pillars"
              ],
              de: [
                "10,4 m Wendekreis",
                "Breite C-Säulen"
              ],
              ru: [
                "Разворот 10,4 м",
                "Широкие стойки"
              ]
            }
          },
          safetyProtection: {
            "score": 8.2,
            "badges": {
              en: [
                "5★ Euro NCAP (2016)",
                "Active Safety Pack"
              ],
              de: [
                "5★ Euro NCAP (2016)",
                "Assistenz-Paket"
              ],
              ru: [
                "5★ Euro NCAP (2016)",
                "Пакет ассистентов"
              ]
            }
          },
          passengerSpaceErgonomics: {
            "score": 7.7,
            "badges": {
              en: [
                "Good Family Room",
                "High SUV Entry"
              ],
              de: [
                "Guter Familienplatz",
                "Hoher Einstieg"
              ],
              ru: [
                "Удобно семье",
                "Высокая посадка"
              ]
            }
          },
          interiorBootSpace: {
            "score": 8.2,
            "badges": {
              en: [
                "520 L / 1,482 L",
                "Flat-Fold Floor"
              ],
              de: [
                "520 L / 1.482 L",
                "Ebener Boden"
              ],
              ru: [
                "520 л / 1 482 л",
                "Ровный пол"
              ]
            }
          },
          payloadTowing: {
            "score": 7.5,
            "badges": {
              en: [
                "495 kg Payload",
                "1,500 kg Tow"
              ],
              de: [
                "495 kg Zuladung",
                "1.500 kg Anh."
              ],
              ru: [
                "495 кг нагрузка",
                "1 500 кг прицеп"
              ]
            }
          },
          accelerationOvertaking: {
            "score": 5.5,
            "badges": {
              en: [
                "10.8s 0–100 km/h",
                "192 km/h Top"
              ],
              de: [
                "10,8s 0–100 km/h",
                "192 km/h Vmax"
              ],
              ru: [
                "10,8с до 100 км/ч",
                "192 км/ч макс."
              ]
            }
          },
          handlingAgility: {
            "score": 7.2,
            "badges": {
              en: [
                "Light & Agile",
                "Small Steering Wheel"
              ],
              de: [
                "Leicht & agil",
                "Kleines Lenkrad"
              ],
              ru: [
                "Лёгкий и юркий",
                "Малый руль"
              ]
            }
          },
          brakingPerformance: {
            "score": 7.7,
            "badges": {
              en: [
                "~36.0 m (100–0)",
                "4× Disc Brakes"
              ],
              de: [
                "~36,0 m (100–0)",
                "4× Scheibenbremsen"
              ],
              ru: [
                "~36,0 м (100–0)",
                "4× дисковые"
              ]
            }
          },
          efficiencyFuel: {
            "score": 8.3,
            "badges": {
              en: [
                "4.9–5.7 L/100km",
                "53 L (~1,000 km)"
              ],
              de: [
                "4,9–5,7 L/100km",
                "53 L (~1.000 km)"
              ],
              ru: [
                "4,9–5,7 л/100 км",
                "53 л (~1 000 км)"
              ]
            }
          },
          taxInsuranceNorm: {
            "score": 6.7,
            "badges": {
              en: [
                "Euro 6d Diesel",
                "Moderate Tax"
              ],
              de: [
                "Euro 6d Diesel",
                "Mittlere Steuer"
              ],
              ru: [
                "Euro 6d дизель",
                "Средний налог"
              ]
            }
          },
          maintenanceRepairCosts: {
            "score": 6.7,
            "badges": {
              en: [
                "Dry Belt + Chain",
                "Check AdBlue"
              ],
              de: [
                "Riemen + Kette",
                "AdBlue prüfen"
              ],
              ru: [
                "Ремень + цепь",
                "Проверить AdBlue"
              ]
            },
            "repairGuide": {
              "routine": [
                {
                  "when": {
                    "en": "10 yrs / 160–180,000 km",
                    "de": "10 Jahre / 160–180.000 km",
                    "ru": "10 лет / 160–180 тыс. км"
                  },
                  "action": {
                    "en": "Dry timing belt kit + water pump replacement",
                    "de": "Zahnriemen-Satz + Wasserpumpe erneuern",
                    "ru": "Замена комплекта ремня ГРМ и помпы"
                  },
                  "cost": "€650–€950"
                },
                {
                  "when": {
                    "en": "60,000 km (EAT8)",
                    "de": "60.000 km (EAT8)",
                    "ru": "60 000 км (EAT8)"
                  },
                  "action": {
                    "en": "Aisin EAT8 ATF fluid drain & fill",
                    "de": "EAT8-Getriebeölwechsel (ATF)",
                    "ru": "Частичная замена масла ATF в EAT8"
                  },
                  "cost": "€320–€460"
                }
              ],
              "critical": [
                {
                  "when": {
                    "en": "80,000–130,000 km",
                    "de": "80.000–130.000 km",
                    "ru": "80–130 тыс. км"
                  },
                  "action": {
                    "en": "7 mm → 8 mm camshaft chain retrofit (pre-02/2023)",
                    "de": "7-mm- → 8-mm-Nockenwellenkette umrüsten",
                    "ru": "Замена 7-мм цепи распредвалов на 8-мм (до 02/2023)"
                  },
                  "cost": "€1,400–€2,200"
                },
                {
                  "when": {
                    "en": "70,000–150,000 km",
                    "de": "70.000–150.000 km",
                    "ru": "70–150 тыс. км"
                  },
                  "action": {
                    "en": "AdBlue tank / urea pump failure",
                    "de": "AdBlue-Tank / Förderpumpe Defekt",
                    "ru": "Отказ бака и насоса AdBlue"
                  },
                  "cost": "€950–€1,400"
                }
              ]
            }
          },
          depreciationResale: {
            "score": 9.1,
            "badges": {
              en: [
                "Top Demand",
                "Strong Resale"
              ],
              de: [
                "Top-Nachfrage",
                "Hoher Restwert"
              ],
              ru: [
                "Высокий спрос",
                "Отличная ликв."
              ]
            }
          }
        }
      },
      {
        id: '2.0-bluehdi-150',
      engineRef: 'psa-2.0-bluehdi-150',
      fuelType: 'diesel',
      hp: 150,
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true }
        ],
        buyerFitGroup: 'diesel-cruiser',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        fullName: '2016–2018 Peugeot 3008 2.0 BlueHDi 150',
        engineBadge: '2.0L BlueHDi • 150 HP',
        engineSubLabel: {"en":"2.0L Turbo Diesel • 6-Speed Manual","de":"2.0L Turbodiesel • 6-Gang-Schaltgetriebe","ru":"2.0L турбодизель • 6-ст. МКПП"},
        originalMsrp: '€34,200 New',
        estUsedPrice: '€16,200',
        perkLabel: {"en":"Long-Life 2.0L DW10 · 370 Nm","de":"Langlebiger 2.0L DW10 · 370 Nm","ru":"Неубиваемый 2.0L DW10 · 370 Н·м"},
        remarkablePositives: {
                  en: [
                            'Bulletproof DW10FD 2.0L block easily clears 300,000+ km',
                            'Effortless 370 Nm towing and motorway overtaking grunt',
                            'Class-leading 1,800 kg braked towing capacity',
                            'No wet timing belt and no fragile 7 mm cam chain',
                            'Frugal 5.3–6.1 L/100km on high-speed cruises'
                  ],
                  de: [
                            'Extrem robuster DW10FD-2.0L-Block für 300.000+ km',
                            'Souveräne 370 Nm für Anhänger und Autobahn-Überholungen',
                            'Starke 1.800 kg gebremste Anhängelast',
                            'Weder Ölbad-Zahnriemen noch anfällige 7-mm-Kette',
                            'Sparsame 5,3–6,1 L/100km bei flotter Langstrecke'
                  ],
                  ru: [
                            'Сверхнадёжный блок 2.0L DW10FD с ресурсом 300 000+ км',
                            'Уверенные 370 Н·м для прицепа и быстрых обгонов',
                            'Внушительные 1 800 кг буксируемого прицепа',
                            'Нет ни ремня в масле, ни слабой 7-мм цепи',
                            'Скромные 5,3–6,1 л/100 км на высокой скорости'
                  ]
        },
        notableNegatives: {
                  en: [
                            'Higher diesel road tax and insurance than 1.5/1.6 engines',
                            'Manual 6-speed only (no automatic option on the 150)',
                            'AdBlue tank / pump remains a potential PSA repair item',
                            'Euro 6b only — pre-facelift model years (2016–2018)',
                            'Heavier nose makes tight city turns feel slightly firmer'
                  ],
                  de: [
                            'Höhere Diesel-Steuer & Versicherung als 1.5/1.6-Motoren',
                            'Nur mit 6-Gang-Schaltgetriebe (keine Automatik beim 150er)',
                            'AdBlue-Tank / Pumpe bleibt ein bekanntes Risiko',
                            'Nur Euro 6b — ausschließlich Vor-Facelift (2016–2018)',
                            'Schwerere Front wirkt in engen Kurven etwas behäbiger'
                  ],
                  ru: [
                            'Выше налог и страховка, чем у 1.5/1.6 дизелей',
                            'Только 6-ст. механика (автомат для 150 л.с. не предлагался)',
                            'Бак/насос AdBlue остаётся потенциальной тратой',
                            'Только Euro 6b — дорестайлинговые годы (2016–2018)',
                            'Тяжелее передок в узких городских поворотах'
                  ]
        },
        specOverrides: {
          engineName: '2.0L BlueHDi 150 (DW10FD)',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: 'FWD · Open Diff',
          sprint0100: '9.6 s',
          topSpeed: '207 km/h',
          braking1000: '~35.8 m',
          brakeSetup: '@discs4',
          realWorldFuel: '5.3–6.1 L/100km',
          tankRange: '53 L (~930 km)',
          euroNorm: 'Euro 6b (Diesel · AdBlue)',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierLowMod',
          valueRetention: '@retHigh',
          resaleDemand: '@demSteady',
          towingBraked: '1,800 kg'
        },
        subStats: {
          transmissionDriveline: {
            "score": 8.1,
            "badges": {
              en: [
                "Robust 6-MT",
                "Strong DMF Load"
              ],
              de: [
                "Robustes 6-Gang",
                "ZMS beachten"
              ],
              ru: [
                "Крепкая 6-МКПП",
                "Следить за ДММ"
              ]
            }
          },
          buildQualityRust: {
            "score": 7.6,
            "badges": {
              en: [
                "Galvanized Shell",
                "Bold Build Fit"
              ],
              de: [
                "Verzinkte Basis",
                "Gute Verarbeitung"
              ],
              ru: [
                "Оцинкованный кузов",
                "Крепкая сборка"
              ]
            }
          },
          electronicsReliability: {
            "score": 6.8,
            "badges": {
              en: [
                "i-Cockpit Screens",
                "Check Infotainment"
              ],
              de: [
                "i-Cockpit-Displays",
                "Infotainment prüfen"
              ],
              ru: [
                "Экраны i-Cockpit",
                "Проверить мультимедиа"
              ]
            }
          },
          rideNoiseComfort: {
            "score": 7.8,
            "badges": {
              en: [
                "Supple SUV Ride",
                "Quiet @ 130 km/h"
              ],
              de: [
                "Komfortables SUV",
                "Leise bei 130 km/h"
              ],
              ru: [
                "Мягкий ход SUV",
                "Тихо на 130 км/ч"
              ]
            }
          },
          interiorQualityFeatures: {
            "score": 8.2,
            "badges": {
              en: [
                "Iconic i-Cockpit",
                "Piano Toggle Keys"
              ],
              de: [
                "Markantes Cockpit",
                "Klaviertasten"
              ],
              ru: [
                "Стильный i-Cockpit",
                "Клавиши-тумблеры"
              ]
            }
          },
          visibilityManeuverability: {
            "score": 7,
            "badges": {
              en: [
                "10.4 m Turn Circle",
                "Thick C-Pillars"
              ],
              de: [
                "10,4 m Wendekreis",
                "Breite C-Säulen"
              ],
              ru: [
                "Разворот 10,4 м",
                "Широкие стойки"
              ]
            }
          },
          safetyProtection: {
            "score": 8.2,
            "badges": {
              en: [
                "5★ Euro NCAP (2016)",
                "Active Safety Pack"
              ],
              de: [
                "5★ Euro NCAP (2016)",
                "Assistenz-Paket"
              ],
              ru: [
                "5★ Euro NCAP (2016)",
                "Пакет ассистентов"
              ]
            }
          },
          passengerSpaceErgonomics: {
            "score": 7.7,
            "badges": {
              en: [
                "Good Family Room",
                "High SUV Entry"
              ],
              de: [
                "Guter Familienplatz",
                "Hoher Einstieg"
              ],
              ru: [
                "Удобно семье",
                "Высокая посадка"
              ]
            }
          },
          interiorBootSpace: {
            "score": 8.2,
            "badges": {
              en: [
                "520 L / 1,482 L",
                "Flat-Fold Floor"
              ],
              de: [
                "520 L / 1.482 L",
                "Ebener Boden"
              ],
              ru: [
                "520 л / 1 482 л",
                "Ровный пол"
              ]
            }
          },
          payloadTowing: {
            "score": 8.2,
            "badges": {
              en: [
                "510 kg Payload",
                "1,800 kg Tow"
              ],
              de: [
                "510 kg Zuladung",
                "1.800 kg Anh."
              ],
              ru: [
                "510 кг нагрузка",
                "1 800 кг прицеп"
              ]
            }
          },
          accelerationOvertaking: {
            "score": 6.5,
            "badges": {
              en: [
                "9.6s 0–100 km/h",
                "207 km/h Top"
              ],
              de: [
                "9,6s 0–100 km/h",
                "207 km/h Vmax"
              ],
              ru: [
                "9,6с до 100 км/ч",
                "207 км/ч макс."
              ]
            }
          },
          handlingAgility: {
            "score": 7.2,
            "badges": {
              en: [
                "Light & Agile",
                "Small Steering Wheel"
              ],
              de: [
                "Leicht & agil",
                "Kleines Lenkrad"
              ],
              ru: [
                "Лёгкий и юркий",
                "Малый руль"
              ]
            }
          },
          brakingPerformance: {
            "score": 7.9,
            "badges": {
              en: [
                "~35.8 m (100–0)",
                "4× Disc Brakes"
              ],
              de: [
                "~35,8 m (100–0)",
                "4× Scheibenbremsen"
              ],
              ru: [
                "~35,8 м (100–0)",
                "4× дисковые"
              ]
            }
          },
          efficiencyFuel: {
            "score": 7.9,
            "badges": {
              en: [
                "5.3–6.1 L/100km",
                "53 L (~930 km)"
              ],
              de: [
                "5,3–6,1 L/100km",
                "53 L (~930 km)"
              ],
              ru: [
                "5,3–6,1 л/100 км",
                "53 л (~930 км)"
              ]
            }
          },
          taxInsuranceNorm: {
            "score": 5.6,
            "badges": {
              en: [
                "Euro 6b 2.0L",
                "Higher Tax Tier"
              ],
              de: [
                "Euro 6b 2.0L",
                "Höhere Steuer"
              ],
              ru: [
                "Euro 6b 2.0L",
                "Выше налог"
              ]
            }
          },
          maintenanceRepairCosts: {
            "score": 8,
            "badges": {
              en: [
                "Dry Belt @ 180k",
                "Low Core Faults"
              ],
              de: [
                "Riemen bei 180tkm",
                "Wenige Defekte"
              ],
              ru: [
                "Ремень на 180 ткм",
                "Надёжный блок"
              ]
            },
            "repairGuide": {
              "routine": [
                {
                  "when": {
                    "en": "10 yrs / 160–180,000 km",
                    "de": "10 Jahre / 160–180.000 km",
                    "ru": "10 лет / 160–180 тыс. км"
                  },
                  "action": {
                    "en": "Timing belt kit + water pump replacement",
                    "de": "Zahnriemen-Satz + Wasserpumpe erneuern",
                    "ru": "Замена комплекта ремня ГРМ и помпы"
                  },
                  "cost": "€680–€980"
                },
                {
                  "when": {
                    "en": "120,000–140,000 km",
                    "de": "120.000–140.000 km",
                    "ru": "120–140 тыс. км"
                  },
                  "action": {
                    "en": "Eolys DPF fluid & glow plugs check",
                    "de": "Eolys-DPF-Additiv & Glühkerzen prüfen",
                    "ru": "Жидкость Eolys для DPF и свечи накала"
                  },
                  "cost": "€280–€450"
                }
              ],
              "critical": [
                {
                  "when": {
                    "en": "80,000–160,000 km",
                    "de": "80.000–160.000 km",
                    "ru": "80–160 тыс. км"
                  },
                  "action": {
                    "en": "AdBlue tank / urea pump crystallization",
                    "de": "AdBlue-Tank / Förderpumpe Defekt",
                    "ru": "Отказ бака и насоса AdBlue"
                  },
                  "cost": "€950–€1,400"
                },
                {
                  "when": {
                    "en": "160,000–210,000 km",
                    "de": "160.000–210.000 km",
                    "ru": "160–210 тыс. км"
                  },
                  "action": {
                    "en": "Dual-mass flywheel wear (6-MT high torque)",
                    "de": "Zweimassenschwungrad-Verschleiß (370 Nm)",
                    "ru": "Износ двухмассового маховика (370 Н·м)"
                  },
                  "cost": "€1,200–€1,700"
                }
              ]
            }
          },
          depreciationResale: {
            "score": 8.4,
            "badges": {
              en: [
                "Enthusiast Diesel",
                "High Retention"
              ],
              de: [
                "Gesuchter Diesel",
                "Hoher Werterhalt"
              ],
              ru: [
                "Ценный дизель",
                "Высокий остаток"
              ]
            }
          }
        }
      },
      {
        id: '2.0-bluehdi-180',
      engineRef: 'psa-2.0-bluehdi-180',
      fuelType: 'diesel',
      hp: 177,
        defaultGearboxId: 'eat8',
        gearboxes: [
          { id: 'eat8', isDefault: true },
          { id: 'eat6', estUsedPrice: '€18,400', specOverrides: { sprint0100: '8.9 s', topSpeed: '211 km/h', realWorldFuel: '5.9–6.7 L/100km' }, subStatDeltas: { accelerationOvertaking: { score: 7.0, badges: { en: ['8.9s 0–100 km/h', '211 km/h Top'], de: ['8,9s 0–100 km/h', '211 km/h Vmax'], ru: ['8,9с до 100 км/ч', '211 км/ч макс.'] } }, efficiencyFuel: { score: 7.3, badges: { en: ['5.9–6.7 L/100km', '53 L (~840 km)'], de: ['5,9–6,7 L/100km', '53 L (~840 km)'], ru: ['5,9–6,7 л/100 км', '53 л (~840 км)'] } } } }
        ],
        buyerFitGroup: 'diesel-cruiser',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        fullName: '2016–2020 Peugeot 3008 2.0 BlueHDi 180',
        engineBadge: '2.0L BlueHDi • 177 HP',
        engineSubLabel: {"en":"2.0L Turbo Diesel • EAT8 / EAT6","de":"2.0L Turbodiesel • EAT8 / EAT6","ru":"2.0L турбодизель • EAT8 / EAT6"},
        originalMsrp: '€40,500 New',
        estUsedPrice: '€19,800',
        perkLabel: {"en":"King of Autobahn · 400 Nm + EAT8","de":"Autobahn-König · 400 Nm + EAT8","ru":"Король трассы · 400 Н·м + EAT8"},
        remarkablePositives: {
                  en: [
                            'Huge 400 Nm torque paired with silky Aisin EAT8 / EAT6 auto',
                            'Bulletproof DW10FC 2.0L block built for high-mileage cruising',
                            '2,000 kg braked towing capacity leads the entire P84 lineup',
                            'No wet timing belt and zero fragile 7 mm cam chain risk',
                            'Strong used desirability keeps resale values firmly anchored'
                  ],
                  de: [
                            'Kräftige 400 Nm mit geschmeidiger Aisin-EAT8 / EAT6-Automatik',
                            'Sehr robuster DW10FC-2.0L-Block für hohe Langstrecken-Laufleistungen',
                            '2.000 kg gebremste Anhängelast — Bestwert aller 3008-Motoren',
                            'Weder Ölbad-Zahnriemen noch anfällige 7-mm-Kette',
                            'Hohe Nachfrage unter Vielfahrern stützt den Restwert'
                  ],
                  ru: [
                            'Мощные 400 Н·м с плавным автоматом Aisin EAT8 / EAT6',
                            'Неубиваемый блок 2.0L DW10FC для больших трассовых пробегов',
                            '2 000 кг прицепа — лучший показатель в линейке 3008',
                            'Нет ни ремня в масле, ни проблемной 7-мм цепи',
                            'Высокий спрос у путешественников держит цену'
                  ]
        },
        notableNegatives: {
                  en: [
                            'Highest annual road tax & insurance among non-hybrid 3008s',
                            'AdBlue tank / urea pump failure still applies',
                            'Discontinued at the late-2020 facelift (harder to find clean)',
                            'Heavier front axle adds slight firmness over sharp bumps',
                            'Unsuitable for short city-only commutes'
                  ],
                  de: [
                            'Höchste Steuer & Versicherung aller reinen Verbrenner-3008',
                            'AdBlue-Tank / Förderpumpe bleibt als Risiko erhalten',
                            'Mit dem Facelift Ende 2020 eingestellt (seltener am Markt)',
                            'Schwerere Vorderachse wirkt über harte Kanten etwas straffer',
                            'Für reine Stadtkurzstrecken nicht sinnvoll'
                  ],
                  ru: [
                            'Самый высокий налог и страховка среди негибридных 3008',
                            'Риск поломки бака/насоса AdBlue сохраняется',
                            'Снят с производства к рестайлингу 2020 года (редкий на рынке)',
                            'Тяжёлый передок чуть жёстче проходит резкие стыки',
                            'Не подходит для коротких городских поездок'
                  ]
        },
        specOverrides: {
          engineName: '2.0L BlueHDi 180 (DW10FC)',
          gearbox: {"en":"8-Speed Torque Auto (EAT8)","de":"8-Stufen Wandler-Automatik (EAT8)","ru":"8-ст. Автомат (EAT8)"},
          clutchDmf: '@torqueConv',
          driveline: 'FWD · Open Diff',
          sprint0100: '9.0 s',
          topSpeed: '208 km/h',
          braking1000: '~35.4 m',
          brakeSetup: '@discs4',
          realWorldFuel: '5.5–6.3 L/100km',
          tankRange: '53 L (~895 km)',
          euroNorm: 'Euro 6d-TEMP (Diesel)',
          taxInsurance: '@tierHigh',
          serviceWear: '@tierMod',
          valueRetention: '@retHigh',
          resaleDemand: '@demFast',
          towingBraked: '2,000 kg'
        },
        subStats: {
          transmissionDriveline: {
            "score": 8.6,
            "badges": {
              en: [
                "Silky Aisin EAT8",
                "EAT6 Pre-Facelift"
              ],
              de: [
                "Sanftes Aisin EAT8",
                "EAT6 Vor-Facelift"
              ],
              ru: [
                "Мягкий Aisin EAT8",
                "EAT6 дорестайл"
              ]
            }
          },
          buildQualityRust: {
            "score": 7.6,
            "badges": {
              en: [
                "Galvanized Shell",
                "Bold Build Fit"
              ],
              de: [
                "Verzinkte Basis",
                "Gute Verarbeitung"
              ],
              ru: [
                "Оцинкованный кузов",
                "Крепкая сборка"
              ]
            }
          },
          electronicsReliability: {
            "score": 6.8,
            "badges": {
              en: [
                "i-Cockpit Screens",
                "Check Infotainment"
              ],
              de: [
                "i-Cockpit-Displays",
                "Infotainment prüfen"
              ],
              ru: [
                "Экраны i-Cockpit",
                "Проверить мультимедиа"
              ]
            }
          },
          rideNoiseComfort: {
            "score": 7.8,
            "badges": {
              en: [
                "Supple SUV Ride",
                "Quiet @ 130 km/h"
              ],
              de: [
                "Komfortables SUV",
                "Leise bei 130 km/h"
              ],
              ru: [
                "Мягкий ход SUV",
                "Тихо на 130 км/ч"
              ]
            }
          },
          interiorQualityFeatures: {
            "score": 8.2,
            "badges": {
              en: [
                "Iconic i-Cockpit",
                "Piano Toggle Keys"
              ],
              de: [
                "Markantes Cockpit",
                "Klaviertasten"
              ],
              ru: [
                "Стильный i-Cockpit",
                "Клавиши-тумблеры"
              ]
            }
          },
          visibilityManeuverability: {
            "score": 7,
            "badges": {
              en: [
                "10.4 m Turn Circle",
                "Thick C-Pillars"
              ],
              de: [
                "10,4 m Wendekreis",
                "Breite C-Säulen"
              ],
              ru: [
                "Разворот 10,4 м",
                "Широкие стойки"
              ]
            }
          },
          safetyProtection: {
            "score": 8.2,
            "badges": {
              en: [
                "5★ Euro NCAP (2016)",
                "Active Safety Pack"
              ],
              de: [
                "5★ Euro NCAP (2016)",
                "Assistenz-Paket"
              ],
              ru: [
                "5★ Euro NCAP (2016)",
                "Пакет ассистентов"
              ]
            }
          },
          passengerSpaceErgonomics: {
            "score": 7.7,
            "badges": {
              en: [
                "Good Family Room",
                "High SUV Entry"
              ],
              de: [
                "Guter Familienplatz",
                "Hoher Einstieg"
              ],
              ru: [
                "Удобно семье",
                "Высокая посадка"
              ]
            }
          },
          interiorBootSpace: {
            "score": 8.2,
            "badges": {
              en: [
                "520 L / 1,482 L",
                "Flat-Fold Floor"
              ],
              de: [
                "520 L / 1.482 L",
                "Ebener Boden"
              ],
              ru: [
                "520 л / 1 482 л",
                "Ровный пол"
              ]
            }
          },
          payloadTowing: {
            "score": 8.7,
            "badges": {
              en: [
                "515 kg Payload",
                "2,000 kg Tow"
              ],
              de: [
                "515 kg Zuladung",
                "2.000 kg Anh."
              ],
              ru: [
                "515 кг нагрузка",
                "2 000 кг прицеп"
              ]
            }
          },
          accelerationOvertaking: {
            "score": 6.9,
            "badges": {
              en: [
                "9.0s 0–100 km/h",
                "208 km/h Top"
              ],
              de: [
                "9,0s 0–100 km/h",
                "208 km/h Vmax"
              ],
              ru: [
                "9,0с до 100 км/ч",
                "208 км/ч макс."
              ]
            }
          },
          handlingAgility: {
            "score": 7.2,
            "badges": {
              en: [
                "Light & Agile",
                "Small Steering Wheel"
              ],
              de: [
                "Leicht & agil",
                "Kleines Lenkrad"
              ],
              ru: [
                "Лёгкий и юркий",
                "Малый руль"
              ]
            }
          },
          brakingPerformance: {
            "score": 8.1,
            "badges": {
              en: [
                "~35.4 m (100–0)",
                "4× Disc Brakes"
              ],
              de: [
                "~35,4 m (100–0)",
                "4× Scheibenbremsen"
              ],
              ru: [
                "~35,4 м (100–0)",
                "4× дисковые"
              ]
            }
          },
          efficiencyFuel: {
            "score": 7.7,
            "badges": {
              en: [
                "5.5–6.3 L/100km",
                "53 L (~895 km)"
              ],
              de: [
                "5,5–6,3 L/100km",
                "53 L (~895 km)"
              ],
              ru: [
                "5,5–6,3 л/100 км",
                "53 л (~895 км)"
              ]
            }
          },
          taxInsuranceNorm: {
            "score": 5,
            "badges": {
              en: [
                "Euro 6d-TEMP",
                "Higher Tax Tier"
              ],
              de: [
                "Euro 6d-TEMP",
                "Höhere Steuer"
              ],
              ru: [
                "Euro 6d-TEMP",
                "Выше налог"
              ]
            }
          },
          maintenanceRepairCosts: {
            "score": 7.7,
            "badges": {
              en: [
                "Dry Belt @ 180k",
                "ATF @ 60k km"
              ],
              de: [
                "Riemen bei 180tkm",
                "ATF alle 60tkm"
              ],
              ru: [
                "Ремень на 180 ткм",
                "ATF раз в 60 ткм"
              ]
            },
            "repairGuide": {
              "routine": [
                {
                  "when": {
                    "en": "10 yrs / 160–180,000 km",
                    "de": "10 Jahre / 160–180.000 km",
                    "ru": "10 лет / 160–180 тыс. км"
                  },
                  "action": {
                    "en": "Timing belt kit + water pump replacement",
                    "de": "Zahnriemen-Satz + Wasserpumpe erneuern",
                    "ru": "Замена комплекта ремня ГРМ и помпы"
                  },
                  "cost": "€680–€980"
                },
                {
                  "when": {
                    "en": "60,000 km / 4 yrs",
                    "de": "60.000 km / 4 Jahre",
                    "ru": "60 000 км / 4 года"
                  },
                  "action": {
                    "en": "Aisin EAT8 / EAT6 ATF fluid drain & fill",
                    "de": "Aisin-Getriebeölwechsel (ATF)",
                    "ru": "Частичная замена ATF в Aisin"
                  },
                  "cost": "€320–€480"
                }
              ],
              "critical": [
                {
                  "when": {
                    "en": "80,000–160,000 km",
                    "de": "80.000–160.000 km",
                    "ru": "80–160 тыс. км"
                  },
                  "action": {
                    "en": "AdBlue tank / urea pump crystallization",
                    "de": "AdBlue-Tank / Förderpumpe Defekt",
                    "ru": "Отказ бака и насоса AdBlue"
                  },
                  "cost": "€950–€1,400"
                },
                {
                  "when": {
                    "en": "120,000–180,000 km",
                    "de": "120.000–180.000 km",
                    "ru": "120–180 тыс. км"
                  },
                  "action": {
                    "en": "NOx sensor / AdBlue dosing injector",
                    "de": "NOx-Sensor / AdBlue-Dosierdüse",
                    "ru": "Датчик NOx / форсунка AdBlue"
                  },
                  "cost": "€380–€720"
                }
              ]
            }
          },
          depreciationResale: {
            "score": 8.9,
            "badges": {
              en: [
                "GT Flagship",
                "Strong Demand"
              ],
              de: [
                "GT-Flaggschiff",
                "Hohe Nachfrage"
              ],
              ru: [
                "Флагман GT",
                "Высокий спрос"
              ]
            }
          }
        }
      },
      {
        id: 'hybrid-225',
        defaultGearboxId: 'e-eat8',
        gearboxes: [
          { id: 'e-eat8', isDefault: true }
        ],
        buyerFitGroup: 'phev-commuter',
        dossierGroup: 'phev-chassis',
        fuelType: 'hybrid',
        hp: 225,
        drivetrain: 'FWD',
        fullName: '2019–2023 Peugeot 3008 Hybrid 225 e-EAT8',
        engineBadge: '1.6L Hybrid • 225 HP',
        engineSubLabel: {"en":"1.6L PureTech + E-Motor • e-EAT8","de":"1.6L PureTech + E-Motor • e-EAT8","ru":"1.6L PureTech + эл. мотор • e-EAT8"},
        originalMsrp: '€44,900 New',
        estUsedPrice: '€21,900',
        perkLabel: {"en":"55 km EV Commute · Low Tax","de":"55 km E-Pendeln · Niedrige Steuer","ru":"55 км на EV · Низкий налог"},
        remarkablePositives: {
                  en: [
                            'Silent ~55 km WLTP electric range handles daily city commutes',
                            'Very low CO2 road tax & green urban access across Europe',
                            'Brisk 8.7s sprint with instant electric torque fill',
                            'Independent multi-link rear axle rides smoother than ICE models',
                            'Heavy used depreciation creates strong value around €22k'
                  ],
                  de: [
                            'Leise ~55 km WLTP E-Reichweite für den täglichen Arbeitsweg',
                            'Sehr niedrige Kfz-Steuer & freie Fahrt in Umweltzonen',
                            'Flotte 8,7s 0–100 km/h dank sofortiger E-Unterstützung',
                            'Mehrlenker-Hinterachse federt spürbar feiner als Verbrenner',
                            'Starker Wertverlust bietet gebraucht viel Auto für ~22.000 €'
                  ],
                  ru: [
                            'Тихий запас хода ~55 км WLTP на электротяге для города',
                            'Минимальный налог и свободный въезд в эко-зоны Европы',
                            'Бодрые 8,7 с до 100 км/ч с мгновенной эл. подмогой',
                            'Задняя многорычажка мягче и собраннее обычной балки',
                            'Сильная уценка делает б/у версию выгодной около €22 000'
                  ]
        },
        notableNegatives: {
                  en: [
                            'Smaller 395 L boot loses 125 L to the battery & rear axle',
                            'Fuel tank shrinks to 43 L (shorter autobahn range when empty)',
                            'High-voltage electronics & onboard charger add repair complexity',
                            'Heavier ~1,760 kg kerb weight dulls sharp cornering agility',
                            'Worth buying mainly if you can charge at home or work'
                  ],
                  de: [
                            'Kleinerer 395-L-Kofferraum verliert 125 L durch Akku & Achse',
                            'Tank schrumpft auf 43 L (kürzere Reichweite bei leerem Akku)',
                            'HV-Elektronik & Bordlader erhöhen die Reparatur-Komplexität',
                            'Höheres Gewicht (~1.760 kg) dämpft die Kurven-Agilität',
                            'Lohnt sich vor allem mit Lademöglichkeit daheim oder im Büro'
                  ],
                  ru: [
                            'Меньший багажник 395 л теряет 125 л из-за батареи',
                            'Бак уменьшен до 43 л (меньше ход на трассе с пустой ВВБ)',
                            'Высоковольтная электроника и зарядник сложнее в ремонте',
                            'Масса ~1 760 кг снижает лёгкость в поворотах',
                            'Выгоден прежде всего при зарядке дома или на работе'
                  ]
        },
        specOverrides: {
          engineName: '1.6L PureTech PHEV (225 HP)',
          forcedInduction: {"en":"✓ Turbo + 81 kW E-Motor","de":"✓ Turbo + 81-kW-E-Motor","ru":"✓ Турбо + эл. мотор 81 кВт"},
          injection: '@direct',
          gearbox: {"en":"8-Speed e-EAT8 Auto","de":"8-Stufen e-EAT8 Automatik","ru":"8-ст. Автомат e-EAT8"},
          clutchDmf: '@torqueConv',
          driveline: 'FWD · Multi-Link Rear',
          sprint0100: '8.7 s',
          topSpeed: '225 km/h',
          peakTorque: '360 Nm @ 1,500 rpm (sys)',
          passingPunch: {"en":"Instant E-Boost Overtake","de":"Sofortiger E-Boost Durchzug","ru":"Мгновенный электро-подхват"},
          braking1000: '~35.8 m',
          brakeSetup: '@discsRegen',
          realWorldFuel: '2.2–5.8 L/100km (Chg)',
          tankRange: '43 L + 13.2 kWh (~55 km EV)',
          euroNorm: 'Euro 6d (PHEV)',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@chain',
          serviceWear: '@tierMod',
          valueRetention: '@retMod',
          resaleDemand: '@demSteady',
          towingBraked: '1,250 kg',
          suspensionWear: '@suspMultiLink',
          bootVolume: '395 L / 1,357 L',
          payloadRoof: '465 kg · 80 kg Roof',
          starterAlternator: '@starterHybrid'
        },
        subStats: {
          powertrainDurability: {
            "score": 6.7,
            "badges": {
              en: [
                "Chain 1.6L + EV",
                "Check OBC & SoH"
              ],
              de: [
                "Ketten-1.6L + EV",
                "OBC & SoH prüfen"
              ],
              ru: [
                "Цепь 1.6L + EV",
                "Проверить SoH/OBC"
              ]
            },
            "specBreakdown": {
              "engineName": {
                "specs": [
                  {
                    "k": "fullName",
                    "v": "2019–2023 Peugeot 3008 Hybrid 225 e-EAT8"
                  },
                  {
                    "k": "engineCode",
                    "v": "EP6FADTXHPD + E-Motor"
                  },
                  {
                    "k": "displacement",
                    "v": "1,598 cc + 81 kW EV"
                  },
                  {
                    "k": "cylinders",
                    "v": {
                      "en": "4-Cyl Inline + AC E-Motor",
                      "de": "4-Zyl. Reihe + AC-E-Motor",
                      "ru": "4-цил. + AC-электромотор"
                    }
                  },
                  {
                    "k": "output",
                    "v": "165 kW / 225 HP"
                  },
                  {
                    "k": "fuelTiming",
                    "v": {
                      "en": "PHEV Petrol · Timing Chain",
                      "de": "PHEV Benzin · Steuerkette",
                      "ru": "PHEV бензин · Цепь ГРМ"
                    }
                  }
                ],
                "note": {
                  "en": "Combines the matured 180 HP 1.6L chain engine with an 81 kW e-motor inside the Aisin e-EAT8 gearbox.",
                  "de": "Kombiniert den ausgereiften 180-PS-Kettenmotor mit einem 81-kW-E-Motor im Aisin-e-EAT8-Getriebe.",
                  "ru": "Сочетает доработанный цепной 1.6L (180 л.с.) с электромотором 81 кВт внутри автомата e-EAT8."
                }
              },
              "forcedInduction": {
                "specs": [
                  {
                    "k": "forcedInduction",
                    "v": {
                      "en": "Twin-Scroll Turbo + 81 kW Front E-Motor",
                      "de": "Twin-Scroll-Turbo + 81-kW-E-Motor vorn",
                      "ru": "Twin-Scroll турбо + эл. мотор 81 кВт спереди"
                    }
                  },
                  {
                    "k": "hybridBattery",
                    "v": {
                      "en": "13.2 kWh Li-Ion (~55 km WLTP EV)",
                      "de": "13,2 kWh Li-Ion (~55 km WLTP E-Modus)",
                      "ru": "13,2 кВт·ч Li-Ion (~55 км WLTP EV)"
                    }
                  }
                ],
                "note": {
                  "en": "Electric motor masks turbo lag and enables silent urban commutes; verify battery SoH before purchase.",
                  "de": "E-Motor überbrückt das Turboloch und ermöglicht leises E-Pendeln; Akku-SoH vor dem Kauf prüfen.",
                  "ru": "Электромотор убирает турбояму и даёт тихий ход в городе; проверяйте SoH батареи перед покупкой."
                }
              },
              "injection": {
                "specs": [
                  {
                    "k": "injectionSystem",
                    "v": {
                      "en": "High-Pressure Direct Petrol Injection (GDI)",
                      "de": "Hochdruck-Benzin-Direkteinspritzung",
                      "ru": "Прямой впрыск бензина высокого давления"
                    }
                  },
                  {
                    "k": "valveWash",
                    "v": {
                      "en": "✕ Bypassed (Periodic walnut-blast check)",
                      "de": "✕ Keine Ventilspülung (Verkokung prüfen)",
                      "ru": "✕ Не омываются (проверять нагар)"
                    }
                  }
                ],
                "note": {
                  "en": "Direct injection sharpens efficiency, though short-trip engines can accumulate intake-valve carbon over 80–120k km.",
                  "de": "Direkteinspritzung steigert die Effizienz; bei Kurzstrecke droht nach 80–120 Tkm Ventilverkokung.",
                  "ru": "Прямой впрыск улучшает экономичность, но при коротких поездках к 80–120 тыс. км возможен нагар."
                }
              }
            },
            "dossier": {
              "en": {
                "headline": "Refined 225 HP Plug-In Hybrid — Check HV Battery SoH & Onboard Charger",
                "strengths": [
                  "Silent ~55 km electric range cuts city fuel consumption dramatically if charged daily",
                  "Matured 1.6L chain turbo and independent multi-link rear axle improve ride refinement"
                ],
                "watchouts": [
                  "Onboard AC charger (OBC) and HV cooling valves can be costly repairs outside warranty",
                  "When battery is empty on motorways, the 43 L tank limits range to ~600 km"
                ],
                "beforeYouBuy": [
                  "Request a State-of-Health (SoH) battery report and test a full charge on a public wallbox",
                  "Check that both Mode 2/3 charging cables are included and inspect the port seal",
                  "Listen for smooth transition between silent EV drive and 1.6L petrol start"
                ],
                "highMileage": [
                  {
                    "tier": "yellow",
                    "km": "15,000 km",
                    "action": "Annual 1.6L oil change (even on high-EV duty)",
                    "cost": "€180–€250",
                    "ifIgnored": "Condensation & fuel dilution in oil",
                    "damageCost": "€1,100–€2,400"
                  },
                  {
                    "tier": "orange",
                    "km": "60,000 km",
                    "action": "e-EAT8 ATF drain & fill + HV coolant check",
                    "cost": "€340–€520",
                    "ifIgnored": "Rough hybrid clutch engagement",
                    "damageCost": "€1,200–€2,800"
                  },
                  {
                    "tier": "orange",
                    "km": "90,000 km",
                    "action": "AC onboard charger (OBC) & HV valve inspection",
                    "cost": "€150–€280",
                    "ifIgnored": "Failed home/wallbox AC charging",
                    "damageCost": "€1,200–€2,400"
                  },
                  {
                    "tier": "yellow",
                    "km": "120,000 km",
                    "action": "Auxiliary 12V battery & rear multi-link bushes",
                    "cost": "€280–€560",
                    "ifIgnored": "Hybrid warning lights & uneven tyre wear",
                    "damageCost": "€650–€1,200"
                  },
                  {
                    "tier": "red",
                    "km": "160,000 km",
                    "action": "1.6L timing chain & HV battery health test",
                    "cost": "€950–€1,650",
                    "ifIgnored": "Chain stretch or sharp EV range drop",
                    "damageCost": "€3,500–€6,000"
                  },
                  {
                    "tier": "red",
                    "km": "220,000 km",
                    "action": "HV pack module diagnostics & thermostat check",
                    "cost": "€450–€950",
                    "ifIgnored": "Reduced electric assist & limp alerts",
                    "damageCost": "€3,500–€7,500"
                  }
                ]
              },
              "de": {
                "headline": "Ruhiger 225-PS-Plug-in-Hybrid — Akku-SoH & Bordlader genau prüfen",
                "strengths": [
                  "Leise ~55 km E-Reichweite senken den Stadtverbrauch beim täglichen Laden drastisch",
                  "Reifer 1.6L-Kettenmotor und Mehrlenker-Hinterachse steigern den Fahrkomfort"
                ],
                "watchouts": [
                  "Bordlader (OBC) und HV-Kühlventile können außerhalb der Garantie teuer werden",
                  "Mit leerem Akku begrenzt der 43-L-Tank die Autobahnreichweite auf ~600 km"
                ],
                "beforeYouBuy": [
                  "Batteriezustands-Zertifikat (SoH) anfordern und Ladevorgang an einer Wallbox testen",
                  "Prüfen, ob Ladekabel dabei sind und die Ladeklappe sauber schließt",
                  "Flüssigen Übergang zwischen lautlosem E-Betrieb und Benziner-Start testen"
                ],
                "highMileage": [
                  {
                    "tier": "yellow",
                    "km": "15.000 km",
                    "action": "Jährlicher Ölwechsel 1.6L (auch bei viel E-Anteil)",
                    "cost": "180–250 €",
                    "ifIgnored": "Kondenswasser & Kraftstoffeintrag im Öl",
                    "damageCost": "1.100–2.400 €"
                  },
                  {
                    "tier": "orange",
                    "km": "60.000 km",
                    "action": "e-EAT8-Getriebeölwechsel & HV-Kühlmittel prüfen",
                    "cost": "340–520 €",
                    "ifIgnored": "Ruppiger Übergang im Hybrid-Antrieb",
                    "damageCost": "1.200–2.800 €"
                  },
                  {
                    "tier": "orange",
                    "km": "90.000 km",
                    "action": "AC-Bordlader (OBC) & HV-Ventile prüfen",
                    "cost": "150–280 €",
                    "ifIgnored": "Ausfall des AC-Ladens daheim",
                    "damageCost": "1.200–2.400 €"
                  },
                  {
                    "tier": "yellow",
                    "km": "120.000 km",
                    "action": "12V-Hilfsbatterie & Mehrlenker-Buchsen prüfen",
                    "cost": "280–560 €",
                    "ifIgnored": "Hybrid-Fehlermeldungen & Reifenverschleiß",
                    "damageCost": "650–1.200 €"
                  },
                  {
                    "tier": "red",
                    "km": "160.000 km",
                    "action": "1.6L-Steuerkette & HV-Akku-Test",
                    "cost": "950–1.650 €",
                    "ifIgnored": "Kettenlängung oder starker E-Reichweitenverlust",
                    "damageCost": "3.500–6.000 €"
                  },
                  {
                    "tier": "red",
                    "km": "220.000 km",
                    "action": "HV-Moduldiagnose & Thermostatprüfung",
                    "cost": "450–950 €",
                    "ifIgnored": "Eingeschränkte E-Unterstützung",
                    "damageCost": "3.500–7.500 €"
                  }
                ]
              },
              "ru": {
                "headline": "Комфортный гибрид 225 л.с. — проверьте SoH батареи и зарядник OBC",
                "strengths": [
                  "Тихие ~55 км на электротяге резко снижают расход в городе при зарядке дома",
                  "Доработанный цепной 1.6L и задняя многорычажка улучшают плавность хода"
                ],
                "watchouts": [
                  "Бортовой зарядник (OBC) и клапаны охлаждения ВВБ дороги после гарантии",
                  "С разряженной батареей бак 43 л даёт около ~600 км на трассе"
                ],
                "beforeYouBuy": [
                  "Запросите отчёт о здоровье батареи (SoH) и проверьте зарядку на станции",
                  "Убедитесь в наличии зарядного кабеля и чистоте разъёма",
                  "Оцените плавность подключения ДВС после езды в тихом EV-режиме"
                ],
                "highMileage": [
                  {
                    "tier": "yellow",
                    "km": "15 000 км",
                    "action": "Ежегодная замена масла в 1.6L (даже при частой езде на EV)",
                    "cost": "€180–€250",
                    "ifIgnored": "Конденсат и разжижение масла бензином",
                    "damageCost": "€1 100–€2 400"
                  },
                  {
                    "tier": "orange",
                    "km": "60 000 км",
                    "action": "Замена ATF в e-EAT8 и проверка охлаждения ВВБ",
                    "cost": "€340–€520",
                    "ifIgnored": "Толчки при подключении гибрида",
                    "damageCost": "€1 200–€2 800"
                  },
                  {
                    "tier": "orange",
                    "km": "90 000 км",
                    "action": "Диагностика бортового зарядника (OBC)",
                    "cost": "€150–€280",
                    "ifIgnored": "Отказ AC-зарядки от розетки/wallbox",
                    "damageCost": "€1 200–€2 400"
                  },
                  {
                    "tier": "yellow",
                    "km": "120 000 км",
                    "action": "АКБ 12В и сайлентблоки задней многорычажки",
                    "cost": "€280–€560",
                    "ifIgnored": "Ошибки гибридной системы",
                    "damageCost": "€650–€1 200"
                  },
                  {
                    "tier": "red",
                    "km": "160 000 км",
                    "action": "Проверка цепи ГРМ 1.6L и тест ёмкости ВВБ",
                    "cost": "€950–€1 650",
                    "ifIgnored": "Растяжение цепи или просадка EV-хода",
                    "damageCost": "€3 500–€6 000"
                  },
                  {
                    "tier": "red",
                    "km": "220 000 км",
                    "action": "Диагностика модулей ВВБ и термостата",
                    "cost": "€450–€950",
                    "ifIgnored": "Снижение электропомощи",
                    "damageCost": "€3 500–€7 500"
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            "score": 8.2,
            "badges": {
              en: [
                "Smooth e-EAT8",
                "Instant Torque"
              ],
              de: [
                "Sanftes e-EAT8",
                "Sofort-Schub"
              ],
              ru: [
                "Плавный e-EAT8",
                "Мгновенная тяга"
              ]
            }
          },
          buildQualityRust: {
            "score": 7.6,
            "badges": {
              en: [
                "Galvanized Shell",
                "Bold Build Fit"
              ],
              de: [
                "Verzinkte Basis",
                "Gute Verarbeitung"
              ],
              ru: [
                "Оцинкованный кузов",
                "Крепкая сборка"
              ]
            }
          },
          electronicsReliability: {
            "score": 6.8,
            "badges": {
              en: [
                "i-Cockpit Screens",
                "Check Infotainment"
              ],
              de: [
                "i-Cockpit-Displays",
                "Infotainment prüfen"
              ],
              ru: [
                "Экраны i-Cockpit",
                "Проверить мультимедиа"
              ]
            }
          },
          rideNoiseComfort: {
            "score": 8.2,
            "badges": {
              en: [
                "Multi-Link Rear",
                "Silent EV Glide"
              ],
              de: [
                "Mehrlenker-HA",
                "Lautloses E-Gleiten"
              ],
              ru: [
                "Многорычажка",
                "Тихий EV-ход"
              ]
            }
          },
          interiorQualityFeatures: {
            "score": 8.2,
            "badges": {
              en: [
                "Iconic i-Cockpit",
                "Piano Toggle Keys"
              ],
              de: [
                "Markantes Cockpit",
                "Klaviertasten"
              ],
              ru: [
                "Стильный i-Cockpit",
                "Клавиши-тумблеры"
              ]
            }
          },
          visibilityManeuverability: {
            "score": 7,
            "badges": {
              en: [
                "10.4 m Turn Circle",
                "Thick C-Pillars"
              ],
              de: [
                "10,4 m Wendekreis",
                "Breite C-Säulen"
              ],
              ru: [
                "Разворот 10,4 м",
                "Широкие стойки"
              ]
            }
          },
          safetyProtection: {
            "score": 8.2,
            "badges": {
              en: [
                "5★ Euro NCAP (2016)",
                "Active Safety Pack"
              ],
              de: [
                "5★ Euro NCAP (2016)",
                "Assistenz-Paket"
              ],
              ru: [
                "5★ Euro NCAP (2016)",
                "Пакет ассистентов"
              ]
            }
          },
          passengerSpaceErgonomics: {
            "score": 7.7,
            "badges": {
              en: [
                "Good Family Room",
                "High SUV Entry"
              ],
              de: [
                "Guter Familienplatz",
                "Hoher Einstieg"
              ],
              ru: [
                "Удобно семье",
                "Высокая посадка"
              ]
            }
          },
          interiorBootSpace: {
            "score": 6.8,
            "badges": {
              en: [
                "395 L / 1,357 L",
                "Smaller PHEV Boot"
              ],
              de: [
                "395 L / 1.357 L",
                "Kleiner PHEV-Koff."
              ],
              ru: [
                "395 л / 1 357 л",
                "Уменьшенный PHEV"
              ]
            }
          },
          payloadTowing: {
            "score": 6.8,
            "badges": {
              en: [
                "465 kg Payload",
                "1,250 kg Tow"
              ],
              de: [
                "465 kg Zuladung",
                "1.250 kg Anh."
              ],
              ru: [
                "465 кг нагрузка",
                "1 250 кг прицеп"
              ]
            }
          },
          accelerationOvertaking: {
            "score": 7.3,
            "badges": {
              en: [
                "8.7s 0–100 km/h",
                "225 km/h Top"
              ],
              de: [
                "8,7s 0–100 km/h",
                "225 km/h Vmax"
              ],
              ru: [
                "8,7с до 100 км/ч",
                "225 км/ч макс."
              ]
            }
          },
          midRangeTorquePassing: {
            "score": 8.9,
            "badges": {
              en: [
                "360 Nm System",
                "Zero Turbo Lag"
              ],
              de: [
                "360 Nm System",
                "Kein Turboloch"
              ],
              ru: [
                "360 Н·м система",
                "Без турбоямы"
              ]
            }
          },
          handlingAgility: {
            "score": 6.9,
            "badges": {
              en: [
                "Composed Rear",
                "1,760 kg Mass"
              ],
              de: [
                "Ruhiges Heck",
                "1.760 kg Masse"
              ],
              ru: [
                "Собранная корма",
                "Масса 1 760 кг"
              ]
            }
          },
          brakingPerformance: {
            "score": 8,
            "badges": {
              en: [
                "~35.8 m (100–0)",
                "Regen + 4× Discs"
              ],
              de: [
                "~35,8 m (100–0)",
                "Rekup. + 4× Scheibe"
              ],
              ru: [
                "~35,8 м (100–0)",
                "Рекуп. + 4× диски"
              ]
            }
          },
          efficiencyFuel: {
            "score": 9.6,
            "badges": {
              en: [
                "2.2–5.8 L/100km",
                "55 km EV Range"
              ],
              de: [
                "2,2–5,8 L/100km",
                "55 km E-Reichw."
              ],
              ru: [
                "2,2–5,8 л/100 км",
                "55 км на EV"
              ]
            }
          },
          taxInsuranceNorm: {
            "score": 9.2,
            "badges": {
              en: [
                "Euro 6d PHEV",
                "Very Low Tax"
              ],
              de: [
                "Euro 6d PHEV",
                "Sehr niedr. Steuer"
              ],
              ru: [
                "Euro 6d PHEV",
                "Мин. налог"
              ]
            }
          },
          maintenanceRepairCosts: {
            "score": 7,
            "badges": {
              en: [
                "Regen Saves Pads",
                "HV Parts Pricier"
              ],
              de: [
                "Rekup. schont Belag",
                "HV-Teile teurer"
              ],
              ru: [
                "Рекуп. бережёт",
                "Узлы ВВБ дороже"
              ]
            },
            "repairGuide": {
              "routine": [
                {
                  "when": {
                    "en": "60,000 km / 4 yrs",
                    "de": "60.000 km / 4 Jahre",
                    "ru": "60 000 км / 4 года"
                  },
                  "action": {
                    "en": "e-EAT8 ATF fluid drain & fill + HV coolant check",
                    "de": "e-EAT8-Getriebeölwechsel + HV-Kühlmittel",
                    "ru": "Частичная замена ATF в e-EAT8 + проверка ОЖ ВВБ"
                  },
                  "cost": "€340–€520"
                },
                {
                  "when": {
                    "en": "60,000 km / 4 yrs",
                    "de": "60.000 km / 4 Jahre",
                    "ru": "60 000 км / 4 года"
                  },
                  "action": {
                    "en": "1.6L spark plugs & brake fluid service",
                    "de": "Zündkerzen 1.6L & Bremsflüssigkeit",
                    "ru": "Свечи 1.6L и тормозная жидкость"
                  },
                  "cost": "€190–€290"
                }
              ],
              "critical": [
                {
                  "when": {
                    "en": "Out-of-warranty risk",
                    "de": "Risiko nach Garantie",
                    "ru": "Риск после гарантии"
                  },
                  "action": {
                    "en": "Onboard AC charger (OBC) module failure",
                    "de": "Bordlader (OBC) Defekt",
                    "ru": "Отказ бортового зарядного устройства (OBC)"
                  },
                  "cost": "€1,200–€2,400"
                },
                {
                  "when": {
                    "en": "90,000–160,000 km",
                    "de": "90.000–160.000 km",
                    "ru": "90–160 тыс. км"
                  },
                  "action": {
                    "en": "HV coolant valve / rear multi-link bush wear",
                    "de": "HV-Kühlventil / Mehrlenker-Lager",
                    "ru": "Клапан охлаждения ВВБ / сайлентблоки"
                  },
                  "cost": "€520–€1,100"
                }
              ]
            }
          },
          depreciationResale: {
            "score": 7.3,
            "badges": {
              en: [
                "Heavy Discount",
                "Value Used Buy"
              ],
              de: [
                "Hoher Abschlag",
                "Starker Gebrauchtkauf"
              ],
              ru: [
                "Сильная уценка",
                "Выгодно б/у"
              ]
            }
          }
        }
      },
      {
        id: 'hybrid4-300',
        defaultGearboxId: 'e-eat8',
        gearboxes: [
          { id: 'e-eat8', isDefault: true }
        ],
        buyerFitGroup: 'phev-commuter',
        dossierGroup: 'phev-chassis',
        fuelType: 'hybrid',
        hp: 300,
        drivetrain: 'AWD',
        fullName: '2019–2023 Peugeot 3008 Hybrid4 300 e-EAT8',
        engineBadge: '1.6L Hybrid4 • 300 HP',
        engineSubLabel: {"en":"1.6L PureTech + Dual E-Motors • AWD e-EAT8","de":"1.6L PureTech + 2× E-Motor • Allrad e-EAT8","ru":"1.6L PureTech + 2 эл. мотора • AWD e-EAT8"},
        originalMsrp: '€50,750 New',
        estUsedPrice: '€24,900',
        perkLabel: {"en":"5.9s Sleeper AWD · 520 Nm","de":"5,9s Allrad-Sleeper · 520 Nm","ru":"5,9с полный привод · 520 Н·м"},
        remarkablePositives: {
                  en: [
                            'Blistering 5.9s 0–100 km/h sprint with 520 Nm instant thrust',
                            'Only Peugeot 3008 P84 offered with true all-wheel drive (e-AWD)',
                            'Silent ~59 km WLTP electric range slashes city commuting bills',
                            'Ultra-low CO2 road tax & green urban access across Europe',
                            'Independent multi-link rear axle sharpens ride composure'
                  ],
                  de: [
                            'Blitzschnelle 5,9s 0–100 km/h dank 520 Nm Sofortschub',
                            'Einziger Peugeot 3008 (P84) mit echtem Allradantrieb (e-AWD)',
                            'Leise ~59 km WLTP E-Reichweite senken die Pendelkosten',
                            'Sehr niedrige CO2-Steuer & freie Fahrt in Umweltzonen',
                            'Mehrlenker-Hinterachse steigert Fahrkomfort und Spurtreue'
                  ],
                  ru: [
                            'Стремительные 5,9 с до 100 км/ч с 520 Н·м мгновенной тяги',
                            'Единственный 3008 (P84) с настоящим полным приводом (e-AWD)',
                            'Тихий ход ~59 км WLTP на электротяге экономит топливо в городе',
                            'Минимальный налог и свободный въезд в эко-зоны Европы',
                            'Задняя многорычажка улучшает плавность и устойчивость'
                  ]
        },
        notableNegatives: {
                  en: [
                            'Heavy 1,840 kg kerb weight limits fast-corner agility',
                            'Reduced 395 L boot & smaller 43 L tank for long trips',
                            'Complex dual e-motor & HV hardware adds out-of-warranty risk',
                            'Peak 300 HP softens once the 13.2 kWh battery runs flat',
                            '18–19\' SUV tyres & higher insurance vs base 3008 trims'
                  ],
                  de: [
                            'Hohes Leergewicht von 1.840 kg bremst in engen Wechselkurven',
                            'Kleinerer 395-L-Kofferraum & 43-L-Tank für lange Reisen',
                            'Komplexe Doppel-E-Technik erhöht das Reparaturrisiko nach Garantie',
                            'Spitzenleistung sinkt, sobald der 13,2-kWh-Akku leer ist',
                            'Teurere 18–19\'-Reifen & höhere Versicherung als Basis-3008'
                  ],
                  ru: [
                            'Большая масса 1 840 кг снижает лёгкость в быстрых поворотах',
                            'Багажник 395 л и бак 43 л ограничивают дальние поездки',
                            'Сложный двойной электропривод дороже в ремонте после гарантии',
                            'Пиковые 300 л.с. слабеют после разряда батареи 13,2 кВт·ч',
                            'Дороже шины 18–19\" и страховка относительно базовых версий'
                  ]
        },
        specOverrides: {
          engineName: '1.6L Hybrid4 PHEV (300 HP)',
          forcedInduction: {"en":"✓ Turbo + 2× E-Motors (AWD)","de":"✓ Turbo + 2× E-Motor (Allrad)","ru":"✓ Турбо + 2 эл. мотора (AWD)"},
          injection: '@direct',
          gearbox: {"en":"8-Speed e-EAT8 Auto","de":"8-Stufen e-EAT8 Automatik","ru":"8-ст. Автомат e-EAT8"},
          clutchDmf: '@torqueConv',
          driveline: 'AWD (Dual E-Motor)',
          sprint0100: '5.9 s',
          topSpeed: '235 km/h',
          peakTorque: '520 Nm @ 1,500 rpm (sys)',
          passingPunch: {"en":"Brutal Instant AWD Surge","de":"Brutaler Allrad-Sofortschub","ru":"Мощный подхват e-AWD"},
          braking1000: '~35.6 m',
          brakeSetup: '@discsRegen',
          realWorldFuel: '2.5–6.2 L/100km (Chg)',
          tankRange: '43 L + 13.2 kWh (~59 km EV)',
          euroNorm: 'Euro 6d (PHEV AWD)',
          taxInsurance: '@tierVeryLow',
          timingDrive: '@chain',
          serviceWear: '@tierModHigh',
          valueRetention: '@retMod',
          resaleDemand: '@demNiche',
          towingBraked: '1,250 kg',
          suspensionWear: '@suspMultiLink',
          bootVolume: '395 L / 1,357 L',
          payloadRoof: '465 kg · 80 kg Roof',
          starterAlternator: '@starterHybrid',
          tractionDiff: {"en":"AWD · Electronic Torque Vector","de":"Allrad · E-Momentverteilung","ru":"AWD · Эл. распределение тяги"}
        },
        subStats: {
          powertrainDurability: {
            "score": 6.5,
            "badges": {
              en: [
                "300 HP Dual-EV",
                "Check OBC & SoH"
              ],
              de: [
                "300 PS Doppel-E",
                "OBC & SoH prüfen"
              ],
              ru: [
                "300 л.с. 2×EV",
                "Проверить SoH/OBC"
              ]
            },
            "specBreakdown": {
              "engineName": {
                "specs": [
                  {
                    "k": "fullName",
                    "v": "2019–2023 Peugeot 3008 Hybrid4 300 e-EAT8"
                  },
                  {
                    "k": "engineCode",
                    "v": "EP6FADTXHP + 2× E-Motor"
                  },
                  {
                    "k": "displacement",
                    "v": "1,598 cc + 81/83 kW EV"
                  },
                  {
                    "k": "cylinders",
                    "v": {
                      "en": "4-Cyl Inline + 2× AC EV",
                      "de": "4-Zyl. Reihe + 2× E-Motor",
                      "ru": "4-цил. + 2× эл. мотора"
                    }
                  },
                  {
                    "k": "output",
                    "v": "221 kW / 300 HP"
                  },
                  {
                    "k": "fuelTiming",
                    "v": {
                      "en": "PHEV AWD · Timing Chain",
                      "de": "PHEV Allrad · Steuerkette",
                      "ru": "PHEV AWD · Цепь ГРМ"
                    }
                  }
                ],
                "note": {
                  "en": "Flagship AWD PHEV pairing the 200 HP 1.6L chain turbo with front and rear e-motors — featured in AutoDuel Enthusiast Showdown.",
                  "de": "Flaggschiff-Allrad-PHEV mit 200-PS-Kettenmotor und E-Motoren vorn/hinten — auch im Enthusiasten-Showdown vertreten.",
                  "ru": "Флагманский полноприводный PHEV (200 л.с. ДВС + 2 электромотора) — также представлен в режиме энтузиастов."
                }
              },
              "forcedInduction": {
                "specs": [
                  {
                    "k": "forcedInduction",
                    "v": {
                      "en": "Twin-Scroll Turbo + 2× E-Motors (81 + 83 kW)",
                      "de": "Twin-Scroll-Turbo + 2× E-Motor (81 + 83 kW)",
                      "ru": "Twin-Scroll турбо + 2 эл. мотора (81 + 83 кВт)"
                    }
                  },
                  {
                    "k": "hybridBattery",
                    "v": {
                      "en": "13.2 kWh Li-Ion (~59 km WLTP EV)",
                      "de": "13,2 kWh Li-Ion (~59 km WLTP E-Modus)",
                      "ru": "13,2 кВт·ч Li-Ion (~59 км WLTP EV)"
                    }
                  }
                ],
                "note": {
                  "en": "Independent rear e-motor adds instant AWD traction without a mechanical prop shaft.",
                  "de": "Unabhängiger Heck-E-Motor sorgt für sofortigen Allrad ohne Kardanwelle.",
                  "ru": "Задний электромотор даёт мгновенный полный привод без карданного вала."
                }
              },
              "injection": {
                "specs": [
                  {
                    "k": "injectionSystem",
                    "v": {
                      "en": "High-Pressure Direct Petrol Injection (GDI)",
                      "de": "Hochdruck-Benzin-Direkteinspritzung",
                      "ru": "Прямой впрыск бензина высокого давления"
                    }
                  },
                  {
                    "k": "valveWash",
                    "v": {
                      "en": "✕ Bypassed (Periodic walnut-blast check)",
                      "de": "✕ Keine Ventilspülung (Verkokung prüfen)",
                      "ru": "✕ Не омываются (проверять нагар)"
                    }
                  }
                ],
                "note": {
                  "en": "Direct injection sharpens efficiency, though short-trip engines can accumulate intake-valve carbon over 80–120k km.",
                  "de": "Direkteinspritzung steigert die Effizienz; bei Kurzstrecke droht nach 80–120 Tkm Ventilverkokung.",
                  "ru": "Прямой впрыск улучшает экономичность, но при коротких поездках к 80–120 тыс. км возможен нагар."
                }
              }
            },
            "dossier": {
              "en": {
                "headline": "Flagship 300 HP Dual-Motor AWD PHEV — Fast Sleeper With Complex Hardware",
                "strengths": [
                  "Effortless 5.9s 0–100 km/h sprint with true all-wheel traction in rain and snow",
                  "Matured 200 HP 1.6L chain base paired with smooth Aisin e-EAT8 torque converter"
                ],
                "watchouts": [
                  "Two e-motors, onboard charger (OBC), and HV cooling circuits raise specialist repair cost post-warranty",
                  "Sustained full-throttle autobahn pulls deplete the 13.2 kWh battery rapidly"
                ],
                "beforeYouBuy": [
                  "Request HV battery SoH report and test wallbox AC charging before committing",
                  "Test Electric, Hybrid, 4WD, and Sport modes for seamless rear e-axle engagement",
                  "Listen for a quiet cold start on the 1.6L petrol engine and inspect tyre wear evenly across all 4 wheels"
                ],
                "highMileage": [
                  {
                    "tier": "yellow",
                    "km": "15,000 km",
                    "action": "Annual 1.6L oil change (mandatory on PHEV duty)",
                    "cost": "€190–€260",
                    "ifIgnored": "Fuel dilution & chain tensioner wear",
                    "damageCost": "€1,200–€2,600"
                  },
                  {
                    "tier": "orange",
                    "km": "60,000 km",
                    "action": "e-EAT8 ATF drain & fill + rear e-axle fluid check",
                    "cost": "€380–€580",
                    "ifIgnored": "Rough hybrid clutch or rear diff noise",
                    "damageCost": "€1,400–€3,200"
                  },
                  {
                    "tier": "orange",
                    "km": "90,000 km",
                    "action": "AC onboard charger (OBC) & HV cooling check",
                    "cost": "€180–€320",
                    "ifIgnored": "No wallbox charging capability",
                    "damageCost": "€1,200–€2,400"
                  },
                  {
                    "tier": "yellow",
                    "km": "120,000 km",
                    "action": "12V aux battery & multi-link rear bushes",
                    "cost": "€300–€590",
                    "ifIgnored": "Hybrid fault lights & uneven tyre wear",
                    "damageCost": "€700–€1,300"
                  },
                  {
                    "tier": "red",
                    "km": "160,000 km",
                    "action": "1.6L timing chain & HV battery health test",
                    "cost": "€980–€1,700",
                    "ifIgnored": "Chain stretch or reduced EV range",
                    "damageCost": "€3,500–€6,000"
                  },
                  {
                    "tier": "red",
                    "km": "220,000 km",
                    "action": "HV pack module diagnostics & inverter coolant check",
                    "cost": "€480–€990",
                    "ifIgnored": "Degraded AWD hybrid boost",
                    "damageCost": "€3,500–€8,000"
                  }
                ]
              },
              "de": {
                "headline": "Flaggschiff 300-PS-Allrad-PHEV — Schneller Sleeper mit komplexer Technik",
                "strengths": [
                  "Beeindruckende 5,9s 0–100 km/h und echter Allrad-Grip bei Nässe und Schnee",
                  "Reife 200-PS-Kettenbasis kombiniert mit sanfter Aisin-e-EAT8-Automatik"
                ],
                "watchouts": [
                  "Zwei E-Motoren, Bordlader (OBC) und HV-Kühlung erhöhen Spezialistenkosten nach Garantie",
                  "Zügige Vollgaspassagen entleeren den 13,2-kWh-Akku spürbar schnell"
                ],
                "beforeYouBuy": [
                  "HV-Batterie-SoH prüfen und AC-Ladung an einer Wallbox testen",
                  "Electric-, Hybrid-, 4WD- und Sport-Modus auf saubere Heck-E-Zuschaltung prüfen",
                  "Ruhigen Kaltstart des 1.6L-Benziners und gleichmäßigen Reifenverschleiß prüfen"
                ],
                "highMileage": [
                  {
                    "tier": "yellow",
                    "km": "15.000 km",
                    "action": "Jährlicher Ölwechsel 1.6L (Pflicht im PHEV-Alltag)",
                    "cost": "190–260 €",
                    "ifIgnored": "Ölverdünnung & Kettenverschleiß",
                    "damageCost": "1.200–2.600 €"
                  },
                  {
                    "tier": "orange",
                    "km": "60.000 km",
                    "action": "e-EAT8-Getriebeölwechsel & E-Heckachsen-Öl prüfen",
                    "cost": "380–580 €",
                    "ifIgnored": "Ruppige Kupplung oder Heulen hinten",
                    "damageCost": "1.400–3.200 €"
                  },
                  {
                    "tier": "orange",
                    "km": "90.000 km",
                    "action": "AC-Bordlader (OBC) & HV-Kühlung prüfen",
                    "cost": "180–320 €",
                    "ifIgnored": "Kein Laden an der Wallbox möglich",
                    "damageCost": "1.200–2.400 €"
                  },
                  {
                    "tier": "yellow",
                    "km": "120.000 km",
                    "action": "12V-Hilfsbatterie & Mehrlenker-Buchsen prüfen",
                    "cost": "300–590 €",
                    "ifIgnored": "Hybrid-Fehlermeldungen & Reifenverschleiß",
                    "damageCost": "700–1.300 €"
                  },
                  {
                    "tier": "red",
                    "km": "160.000 km",
                    "action": "1.6L-Steuerkette & HV-Akku-Test",
                    "cost": "980–1.700 €",
                    "ifIgnored": "Kettenlängung oder Reichweitenverlust",
                    "damageCost": "3.500–6.000 €"
                  },
                  {
                    "tier": "red",
                    "km": "220.000 km",
                    "action": "HV-Moduldiagnose & Inverter-Kühlung prüfen",
                    "cost": "480–990 €",
                    "ifIgnored": "Reduzierter Allrad-E-Boost",
                    "damageCost": "3.500–8.000 €"
                  }
                ]
              },
              "ru": {
                "headline": "Флагман 300 л.с. AWD PHEV — быстрый слипер со сложной начинкой",
                "strengths": [
                  "Впечатляющие 5,9 с до 100 км/ч и настоящий полный привод зимой и в дождь",
                  "Доработанный цепной 1.6L (200 л.с.) в паре с мягким автоматом Aisin e-EAT8"
                ],
                "watchouts": [
                  "Два электромотора, бортовой зарядник (OBC) и охлаждение ВВБ дороги после гарантии",
                  "Быстрая езда по автобану быстро разряжает батарею 13,2 кВт·ч"
                ],
                "beforeYouBuy": [
                  "Запросите отчёт SoH батареи и проверьте AC-зарядку на станции",
                  "Протестируйте режимы Electric, Hybrid, 4WD и Sport на плавность заднего эл. моста",
                  "Проверьте тихий холодный пуск 1.6L и равномерность износа всех 4 шин"
                ],
                "highMileage": [
                  {
                    "tier": "yellow",
                    "km": "15 000 км",
                    "action": "Ежегодная замена масла в 1.6L",
                    "cost": "€190–€260",
                    "ifIgnored": "Разжижение масла и износ цепи",
                    "damageCost": "€1 200–€2 600"
                  },
                  {
                    "tier": "orange",
                    "km": "60 000 км",
                    "action": "Масло ATF в e-EAT8 и проверка заднего редуктора",
                    "cost": "€380–€580",
                    "ifIgnored": "Рывки гибрида или шум заднего моста",
                    "damageCost": "€1 400–€3 200"
                  },
                  {
                    "tier": "orange",
                    "km": "90 000 км",
                    "action": "Диагностика бортового зарядника (OBC)",
                    "cost": "€180–€320",
                    "ifIgnored": "Отказ AC-зарядки",
                    "damageCost": "€1 200–€2 400"
                  },
                  {
                    "tier": "yellow",
                    "km": "120 000 км",
                    "action": "АКБ 12В и сайлентблоки задней многорычажки",
                    "cost": "€300–€590",
                    "ifIgnored": "Ошибки гибридной системы",
                    "damageCost": "€700–€1 300"
                  },
                  {
                    "tier": "red",
                    "km": "160 000 км",
                    "action": "Проверка цепи ГРМ 1.6L и тест ВВБ",
                    "cost": "€980–€1 700",
                    "ifIgnored": "Растяжение цепи / падение EV-хода",
                    "damageCost": "€3 500–€6 000"
                  },
                  {
                    "tier": "red",
                    "km": "220 000 км",
                    "action": "Диагностика модулей ВВБ и инвертора",
                    "cost": "€480–€990",
                    "ifIgnored": "Снижение тяги e-AWD",
                    "damageCost": "€3 500–€8 000"
                  }
                ]
              }
            }
          },
          transmissionDriveline: {
            "score": 8.1,
            "badges": {
              en: [
                "Smooth e-EAT8",
                "Rear E-Axle AWD"
              ],
              de: [
                "Sanftes e-EAT8",
                "E-Hinterachse"
              ],
              ru: [
                "Плавный e-EAT8",
                "Задний эл. мост"
              ]
            }
          },
          buildQualityRust: {
            "score": 7.6,
            "badges": {
              en: [
                "Galvanized Shell",
                "Bold Build Fit"
              ],
              de: [
                "Verzinkte Basis",
                "Gute Verarbeitung"
              ],
              ru: [
                "Оцинкованный кузов",
                "Крепкая сборка"
              ]
            }
          },
          electronicsReliability: {
            "score": 6.8,
            "badges": {
              en: [
                "i-Cockpit Screens",
                "Check Infotainment"
              ],
              de: [
                "i-Cockpit-Displays",
                "Infotainment prüfen"
              ],
              ru: [
                "Экраны i-Cockpit",
                "Проверить мультимедиа"
              ]
            }
          },
          rideNoiseComfort: {
            "score": 8.2,
            "badges": {
              en: [
                "Multi-Link Rear",
                "Silent EV Glide"
              ],
              de: [
                "Mehrlenker-HA",
                "Lautloses E-Gleiten"
              ],
              ru: [
                "Многорычажка",
                "Тихий EV-ход"
              ]
            }
          },
          interiorQualityFeatures: {
            "score": 8.2,
            "badges": {
              en: [
                "Iconic i-Cockpit",
                "Piano Toggle Keys"
              ],
              de: [
                "Markantes Cockpit",
                "Klaviertasten"
              ],
              ru: [
                "Стильный i-Cockpit",
                "Клавиши-тумблеры"
              ]
            }
          },
          visibilityManeuverability: {
            "score": 7,
            "badges": {
              en: [
                "10.4 m Turn Circle",
                "Thick C-Pillars"
              ],
              de: [
                "10,4 m Wendekreis",
                "Breite C-Säulen"
              ],
              ru: [
                "Разворот 10,4 м",
                "Широкие стойки"
              ]
            }
          },
          safetyProtection: {
            "score": 8.2,
            "badges": {
              en: [
                "5★ Euro NCAP (2016)",
                "Active Safety Pack"
              ],
              de: [
                "5★ Euro NCAP (2016)",
                "Assistenz-Paket"
              ],
              ru: [
                "5★ Euro NCAP (2016)",
                "Пакет ассистентов"
              ]
            }
          },
          passengerSpaceErgonomics: {
            "score": 7.7,
            "badges": {
              en: [
                "Good Family Room",
                "High SUV Entry"
              ],
              de: [
                "Guter Familienplatz",
                "Hoher Einstieg"
              ],
              ru: [
                "Удобно семье",
                "Высокая посадка"
              ]
            }
          },
          interiorBootSpace: {
            "score": 6.8,
            "badges": {
              en: [
                "395 L / 1,357 L",
                "Smaller PHEV Boot"
              ],
              de: [
                "395 L / 1.357 L",
                "Kleiner PHEV-Koff."
              ],
              ru: [
                "395 л / 1 357 л",
                "Уменьшенный PHEV"
              ]
            }
          },
          payloadTowing: {
            "score": 6.8,
            "badges": {
              en: [
                "465 kg Payload",
                "1,250 kg Tow"
              ],
              de: [
                "465 kg Zuladung",
                "1.250 kg Anh."
              ],
              ru: [
                "465 кг нагрузка",
                "1 250 кг прицеп"
              ]
            }
          },
          accelerationOvertaking: {
            "score": 9.2,
            "badges": {
              en: [
                "5.9s 0–100 km/h",
                "235 km/h Top"
              ],
              de: [
                "5,9s 0–100 km/h",
                "235 km/h Vmax"
              ],
              ru: [
                "5,9с до 100 км/ч",
                "235 км/ч макс."
              ]
            }
          },
          midRangeTorquePassing: {
            "score": 9.9,
            "badges": {
              en: [
                "520 Nm System",
                "5.9s AWD Launch"
              ],
              de: [
                "520 Nm System",
                "5,9s Allrad-Start"
              ],
              ru: [
                "520 Н·м система",
                "5,9с старт AWD"
              ]
            }
          },
          handlingAgility: {
            "score": 7.4,
            "badges": {
              en: [
                "e-AWD Traction",
                "1,840 kg Mass"
              ],
              de: [
                "e-Allrad-Traktion",
                "1.840 kg Masse"
              ],
              ru: [
                "Зацеп e-AWD",
                "Масса 1 840 кг"
              ]
            }
          },
          brakingPerformance: {
            "score": 8.1,
            "badges": {
              en: [
                "~35.6 m (100–0)",
                "Regen + 4× Discs"
              ],
              de: [
                "~35,6 m (100–0)",
                "Rekup. + 4× Scheibe"
              ],
              ru: [
                "~35,6 м (100–0)",
                "Рекуп. + 4× диски"
              ]
            }
          },
          efficiencyFuel: {
            "score": 9.4,
            "badges": {
              en: [
                "2.5–6.2 L/100km",
                "59 km EV Range"
              ],
              de: [
                "2,5–6,2 L/100km",
                "59 km E-Reichw."
              ],
              ru: [
                "2,5–6,2 л/100 км",
                "59 км на EV"
              ]
            }
          },
          taxInsuranceNorm: {
            "score": 8.8,
            "badges": {
              en: [
                "Euro 6d PHEV",
                "Very Low Tax"
              ],
              de: [
                "Euro 6d PHEV",
                "Sehr niedr. Steuer"
              ],
              ru: [
                "Euro 6d PHEV",
                "Мин. налог"
              ]
            }
          },
          maintenanceRepairCosts: {
            "score": 6.4,
            "badges": {
              en: [
                "Regen Saves Pads",
                "Dual-EV Complex"
              ],
              de: [
                "Rekup. schont Belag",
                "Komplexe Technik"
              ],
              ru: [
                "Рекуп. бережёт",
                "Сложный привод"
              ]
            },
            "repairGuide": {
              "routine": [
                {
                  "when": {
                    "en": "60,000 km / 4 yrs",
                    "de": "60.000 km / 4 Jahre",
                    "ru": "60 000 км / 4 года"
                  },
                  "action": {
                    "en": "e-EAT8 ATF drain & fill + rear e-axle fluid check",
                    "de": "e-EAT8-Getriebeöl + E-Hinterachsen-Öl prüfen",
                    "ru": "Частичная замена ATF в e-EAT8 + масло заднего эл. моста"
                  },
                  "cost": "€380–€580"
                },
                {
                  "when": {
                    "en": "60,000 km / 4 yrs",
                    "de": "60.000 km / 4 Jahre",
                    "ru": "60 000 км / 4 года"
                  },
                  "action": {
                    "en": "1.6L spark plugs & brake fluid service",
                    "de": "Zündkerzen 1.6L & Bremsflüssigkeit",
                    "ru": "Свечи 1.6L и тормозная жидкость"
                  },
                  "cost": "€190–€290"
                }
              ],
              "critical": [
                {
                  "when": {
                    "en": "Out-of-warranty risk",
                    "de": "Risiko nach Garantie",
                    "ru": "Риск после гарантии"
                  },
                  "action": {
                    "en": "Onboard AC charger (OBC) module replacement",
                    "de": "Bordlader (OBC) Defekt",
                    "ru": "Замена бортового зарядника (OBC)"
                  },
                  "cost": "€1,200–€2,400"
                },
                {
                  "when": {
                    "en": "90,000–160,000 km",
                    "de": "90.000–160.000 km",
                    "ru": "90–160 тыс. км"
                  },
                  "action": {
                    "en": "HV coolant valve / rear e-motor sensor fault",
                    "de": "HV-Kühlventil / Sensor E-Hinterachse",
                    "ru": "Клапан охлаждения ВВБ / датчик заднего эл. мотора"
                  },
                  "cost": "€580–€1,400"
                }
              ]
            }
          },
          depreciationResale: {
            "score": 7,
            "badges": {
              en: [
                "Steep Initial Drop",
                "Sleeper Value"
              ],
              de: [
                "Hoher Erstverlust",
                "Sleeper-Tipp"
              ],
              ru: [
                "Большая уценка",
                "Выгодный слипер"
              ]
            }
          }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  engineDates: {
    '1.2-puretech-130': '10/2016–11/2023',
    '1.6-thp-165': '10/2016–06/2018',
    '1.6-puretech-180': '07/2018–06/2021',
    '1.6-bluehdi-120': '10/2016–05/2018',
    '1.5-bluehdi-130': '05/2018–11/2023',
    '2.0-bluehdi-150': '10/2016–05/2018',
    '2.0-bluehdi-180': '10/2016–09/2020',
    'hybrid-225': '11/2019–11/2023',
    'hybrid4-300': '11/2019–11/2023'
  },
  paints: [
    { name: 'Metallic Copper (Kupfer Braun)', code: 'M0PY', hex: '#9c5a2c', glow: 'rgba(156, 90, 44, 0.35)', isDefault: true },
    { name: 'Pearl White (Perlmutt Weiß)', code: 'M6N9', hex: '#eeede8', glow: 'rgba(238, 237, 232, 0.25)' },
    { name: 'Perla Nera Black (Perla Nera Schwarz)', code: 'M09V', hex: '#191a1d', glow: 'rgba(120, 125, 138, 0.25)' },
    { name: 'Artense Grey (Artense Grau)', code: 'M0F4', hex: '#9fa5ab', glow: 'rgba(159, 165, 171, 0.25)' },
    { name: 'Platinum Grey (Platinum Grau)', code: 'M0VL', hex: '#5c6168', glow: 'rgba(92, 97, 104, 0.25)' },
    { name: 'Ultimate Red (Ultimate Rot)', code: 'M5F3', hex: '#b01c24', glow: 'rgba(176, 28, 36, 0.35)' },
    { name: 'Vertigo Blue (Vertigo Blau)', code: 'M0SM', hex: '#184b8c', glow: 'rgba(24, 75, 140, 0.35)' },
    { name: 'Celebes Blue (Celebes Blau)', code: 'M0SY', hex: '#2d465c', glow: 'rgba(45, 70, 92, 0.30)' }
  ],
  inDepth: {
    defaultEngineId: '1.5-bluehdi-130',
    verdict: {
      en: 'The **Peugeot 3008 II (P84)** transformed the compact SUV class with its dramatic i-Cockpit cabin, European Car of the Year award (2017), and sharp facelift styling — particularly in **Allure Pack** trim with contrasting Black Diamond roof.\n\nChoose your engine carefully: the **1.6 PureTech 180** (chain) and **2.0 BlueHDi 150/180** are the mechanical sweet spots, while early **1.2 PureTech 130** wet-belt and pre-2023 **1.5 BlueHDi 130** 7 mm camshaft-chain cars require ironclad service proof before buying.',
      de: 'Der **Peugeot 3008 II (P84)** prägte das Kompakt-SUV-Segment mit dem mutigen i-Cockpit, dem Titel „Auto des Jahres 2017“ und dem scharfen Facelift — besonders als **Allure Pack** mit schwarzem Black-Diamond-Dach.\n\nEntscheidend ist der richtige Motor: **1.6 PureTech 180** (Steuerkette) und **2.0 BlueHDi 150/180** sind mechanisch erste Wahl, während beim **1.2 PureTech 130** (Ölbad-Zahnriemen) und frühen **1.5 BlueHDi 130** (7-mm-Kette vor 02/2023) lückenlose Nachweise Pflicht sind.',
      ru: '**Peugeot 3008 II (P84)** задал новую планку дизайна в классе компактных кроссоверов, завоевал титул «Автомобиль года 2017» и особенно эффектно смотрится в рестайлинге **Allure Pack** с чёрной крышей Black Diamond.\n\nГлавное — выбрать правильный мотор: цепной **1.6 PureTech 180** и **2.0 BlueHDi 150/180** — лучшие по ресурсу, тогда как **1.2 PureTech 130** (ремень в масле) и ранний **1.5 BlueHDi 130** (7-мм цепь до 02/2023) требуют безупречной истории обслуживания.'
    },
    engineCosts: {
      '1.2-puretech-130': { group: 'petrol-wetbelt', avgFuelL100: 6.8, fuelPrice: 1.85, tax: 108, ins: 680, service: 440 },
      '1.6-thp-165': { group: 'petrol-turbo', avgFuelL100: 7.8, fuelPrice: 1.85, tax: 146, ins: 730, service: 430 },
      '1.6-puretech-180': { group: 'petrol-turbo', avgFuelL100: 7.4, fuelPrice: 1.85, tax: 162, ins: 760, service: 450 },
      '1.6-bluehdi-120': { group: 'diesel-cruiser', avgFuelL100: 5.2, fuelPrice: 1.72, tax: 204, ins: 720, service: 410 },
      '1.5-bluehdi-130': { group: 'diesel-cruiser', avgFuelL100: 5.3, fuelPrice: 1.72, tax: 212, ins: 740, service: 440 },
      '2.0-bluehdi-150': { group: 'diesel-cruiser', avgFuelL100: 5.7, fuelPrice: 1.72, tax: 274, ins: 790, service: 450 },
      '2.0-bluehdi-180': { group: 'diesel-cruiser', avgFuelL100: 5.9, fuelPrice: 1.72, tax: 312, ins: 840, service: 490 },
      'hybrid-225': { group: 'phev-commuter', avgFuelL100: 4.0, fuelPrice: 1.85, tax: 66, ins: 780, service: 480 },
      'hybrid4-300': { group: 'phev-commuter', avgFuelL100: 4.4, fuelPrice: 1.85, tax: 72, ins: 820, service: 520 }
    },
    groups: {
      'petrol-wetbelt': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Mid-Pack', note: 'Solid body & brakes; drivetrain issues dominate owner claims.' },
            { source: 'ADAC Pannenstatistik', value: 'Watch Belt', note: 'Oil-pickup clogging & battery faults top callouts.' },
            { source: 'WhatCar? Survey', value: 'Mixed Score', note: 'Strong cabin satisfaction offset by wet-belt costs.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Mittelfeld', note: 'Solide Karosserie & Bremsen; Antriebsprobleme prägen das Bild.' },
            { source: 'ADAC Pannenstatistik', value: 'Riemen-Risiko', note: 'Ölsieb-Verstopfung & Batterie zählen zu Hauptursachen.' },
            { source: 'Käufer-Feedback', value: 'Durchwachsen', note: 'Hohe Innenraum-Zufriedenheit, Abzug beim Ölbad-Zahnriemen.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Середина класса', note: 'Крепкий кузов и тормоза; жалобы в основном на ремень.' },
            { source: 'ADAC Pannenstatistik', value: 'Риск ремня', note: 'Забитая сетка масла и АКБ лидируют среди обращений.' },
            { source: 'Опрос WhatCar?', value: 'Смешанно', note: 'Салон хвалят, но ремень в масле портит рейтинг.' }
          ]
        },
        extendedChecks: {
          en: ['Inspect the wet timing belt directly through the oil filler cap.', 'Verify every oil change invoice lists the exact Stellantis low-SAPS spec.', 'Test AC cooling and touchscreen responsiveness on a cold start.'],
          de: ['Ölbad-Zahnriemen direkt durch den Öleinfülldeckel auf Risse prüfen.', 'Alle Ölwechsel-Belege auf exakte Stellantis-Freigabe kontrollieren.', 'Klimaanlage und Touchscreen-Reaktion beim Kaltstart testen.'],
          ru: ['Осмотрите ремень ГРМ в масле через маслозаливную горловину.', 'Проверьте все чеки ТО на строгое соблюдение допуска масла Stellantis.', 'Проверьте работу кондиционера и отклик мультимедиа.']
        },
        savingsNote: {
          en: 'Budget entry pricing saves €2k–€4k upfront — set aside €1,000 immediately for preventive wet-belt peace of mind.',
          de: 'Der günstige Kaufpreis spart 2–4 T€ — rund 1.000 € sofort für den vorsorglichen Riemenwechsel einplanen.',
          ru: 'Низкая цена покупки экономит €2–4 тыс. — сразу отложите €1 000 на профилактику ремня.'
        },
        market: {
          supplyDemand: { en: 'Very broad supply across Germany and France keeps entry prices competitive.', de: 'Sehr breites Angebot in Deutschland und Frankreich sorgt für faire Einstiegspreise.', ru: 'Огромный выбор в Германии и Франции удерживает доступные цены.' },
          sweetSpot: { en: '2019–2022 Allure Pack with fresh belt replacement invoice (<90,000 km, €14,500–€17,500).', de: '2019–2022 Allure Pack mit frischem Riemen-Beleg (<90.000 km, 14.500–17.500 €).', ru: '2019–2022 Allure Pack со свежей заменой ремня (<90 тыс. км, €14 500–17 500).' },
          outlook3to5yr: { en: 'Continued pressure from belt reputation softens resale toward €9,500–€12,000.', de: 'Der Ruf des Ölbad-Riemens drückt den Restwert in 3–5 Jahren auf ca. 9.500–12.000 €.', ru: 'Репутация ремня снизит цену через 3–5 лет до €9 500–12 000.' }
        },
        watchoutExtra: {
          en: ['Listen for brake-pedal stiffness caused by a belt-debris-clogged vacuum pump.', 'Check front tyre inner edges for uneven alignment wear.'],
          de: ['Auf hartes Bremspedal durch zugesetzte Unterdruckpumpe achten.', 'Vorderreifen-Innenkanten auf einseitigen Verschleiß prüfen.'],
          ru: ['Обратите внимание на жёсткость педали тормоза (вакуумный насос).', 'Осмотрите внутреннюю кромку передних шин на износ.']
        }
      },
      'petrol-turbo': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Above Avg', note: 'Clean suspension & corrosion scores; fewer drivetrain claims than 1.2.' },
            { source: 'ADAC Pannenstatistik', value: 'Solid', note: 'Mature chain-driven 1.6L outperforms wet-belt siblings.' },
            { source: 'Owner Survey', value: 'Good Score', note: 'Praised for quiet Aisin EAT8/EAT6 refinement.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Über Schnitt', note: 'Gute Fahrwerks- & Rostwerte; weniger Motorschäden als 1.2.' },
            { source: 'ADAC Pannenstatistik', value: 'Solide', note: 'Reifer 1.6L-Kettenmotor klar besser als Ölbad-Brüder.' },
            { source: 'Käufer-Feedback', value: 'Gut bewertet', note: 'Gelobt für die ruhige Aisin-EAT8/EAT6-Automatik.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Выше среднего', note: 'Крепкий кузов и подвеска; меньше поломок ДВС, чем у 1.2.' },
            { source: 'ADAC Pannenstatistik', value: 'Стабильно', note: 'Цепной 1.6L заметно надёжнее младшего 1.2 PureTech.' },
            { source: 'Опрос владельцев', value: 'Хорошо', note: 'Хвалят плавность автоматов Aisin EAT8 и EAT6.' }
          ]
        },
        extendedChecks: {
          en: ['Listen to a cold start for timing-chain rattle during the first 30 seconds.', 'Inspect thermostat housing and coolant bottle for seepage.', 'Verify smooth Aisin automatic upshifts when warm.'],
          de: ['Kaltstart 30 Sekunden auf Steuerketten-Rasseln abhören.', 'Thermostatgehäuse und Ausgleichsbehälter auf Lecks prüfen.', 'Weiche Schaltvorgänge der Aisin-Automatik warm testen.'],
          ru: ['Послушайте холодный пуск 30 секунд на звон цепи ГРМ.', 'Осмотрите термостат и бачок охлаждающей жидкости.', 'Проверьте мягкость переключений автомата Aisin на горячую.']
        },
        savingsNote: {
          en: 'Avoids wet-timing-belt bills entirely — spend the savings on fresh Aisin ATF every 60,000 km.',
          de: 'Spart teure Ölbad-Riemen-Wechsel komplett — lieber alle 60.000 km frisches Aisin-ATF investieren.',
          ru: 'Полностью избавляет от замены ремня в масле — лучше менять ATF в Aisin каждые 60 000 км.'
        },
        market: {
          supplyDemand: { en: 'Scarcer than 1.2 PureTech; clean 1.6 PureTech 180 EAT8 cars sell quickly.', de: 'Seltener als 1.2 PureTech; gepflegte 1.6 PureTech 180 EAT8 sind schnell weg.', ru: 'Реже 1.2 PureTech; живые 1.6 PureTech 180 EAT8 быстро уходят.' },
          sweetSpot: { en: '2019–2021 1.6 PureTech 180 Allure Pack or GT with <85,000 km (€18,000–€21,500).', de: '2019–2021 1.6 PureTech 180 Allure Pack / GT (<85.000 km, 18.000–21.500 €).', ru: '2019–2021 1.6 PureTech 180 Allure Pack / GT (<85 тыс. км, €18 000–21 500).' },
          outlook3to5yr: { en: 'Strongest pure-petrol value floor (€12,500–€15,500) thanks to chain-drive reputation.', de: 'Stabilster Benziner-Restwert (12.500–15.500 €) dank robustem Kettenruf.', ru: 'Самая стабильная цена среди бензинов (€12 500–15 500).' }
        },
        watchoutExtra: {
          en: ['Budget for high-pressure fuel pump check past 100,000 km.', 'Verify i-Cockpit screen updates and rear camera clarity.'],
          de: ['Ab 100.000 km Hochdruckpumpe im Blick behalten.', 'i-Cockpit-Softwarestand und Rückfahrkamera-Bild prüfen.'],
          ru: ['После 100 000 км следите за давлением ТНВД.', 'Проверьте работу камеры заднего вида и экрана i-Cockpit.']
        }
      },
      'diesel-cruiser': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Solid Chassis', note: 'High-mileage survivors score well on suspension & rust.' },
            { source: 'ADAC Pannenstatistik', value: 'Watch AdBlue', note: 'Urea pump & pre-2023 1.5 cam chain lead claims.' },
            { source: 'Owner Survey', value: 'High MPG Love', note: 'Praised for 1,000 km tank range and highway calm.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Solide Basis', note: 'Vielfahrer-Exemplare überzeugen bei Fahrwerk & Rost.' },
            { source: 'ADAC Pannenstatistik', value: 'AdBlue beachten', note: 'AdBlue-Pumpe & 7-mm-Kette (1.5 vor 2023) führen.' },
            { source: 'Käufer-Feedback', value: 'Top-Reichweite', note: 'Gelobt für 1.000 km Tankreichweite & Langstreckenruhe.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Крепкая база', note: 'Трассовые экземпляры отлично держат кузов и подвеску.' },
            { source: 'ADAC Pannenstatistik', value: 'Следить AdBlue', note: 'Насос мочевины и 7-мм цепь (1.5 до 2023) в лидерах.' },
            { source: 'Опрос владельцев', value: 'Хвалят расход', note: 'Ценят запас хода ~1 000 км и тишину на трассе.' }
          ]
        },
        extendedChecks: {
          en: ['On 1.5 BlueHDi pre-02/2023, verify 8 mm camshaft chain retrofit documentation.', 'Ask for receipts covering AdBlue tank, urea injector, or NOx sensor repairs.', 'Confirm dry timing belt kit schedule status (10 yrs / 160–180,000 km).'],
          de: ['Beim 1.5 BlueHDi vor 02/2023 Nachweis für die 8-mm-Nockenwellenkette prüfen.', 'Rechnungen zu AdBlue-Tank, Dosierdüse oder NOx-Sensor erfragen.', 'Status des trockenen Zahnriemen-Wechsels (10 J. / 160–180 Tkm) klären.'],
          ru: ['На 1.5 BlueHDi до 02/2023 проверьте документы о замене цепи на 8 мм.', 'Спросите чеки по баку AdBlue, форсунке мочевины или датчику NOx.', 'Уточните срок замены сухого ремня ГРМ (10 лет / 160–180 тыс. км).']
        },
        savingsNote: {
          en: 'Low ~5.2–5.9 L/100km cruising saves €700–€1,000 per year over petrol versions on 20,000+ km annual mileage.',
          de: '5,2–5,9 L/100km sparen bei 20.000+ km/Jahr rund 700–1.000 € Kraftstoff gegenüber Benzinern.',
          ru: 'Расход 5,2–5,9 л/100 км экономит €700–1 000 в год при пробегах от 20 000 км.'
        },
        market: {
          supplyDemand: { en: 'Strongest EU fleet supply; 1.5 BlueHDi EAT8 and 2.0 BlueHDi 180 hold top demand.', de: 'Größtes Flottenangebot; 1.5 BlueHDi EAT8 und 2.0 BlueHDi 180 sind top gefragt.', ru: 'Самый широкий выбор; особенно ценятся 1.5 EAT8 и 2.0 BlueHDi 180.' },
          sweetSpot: { en: 'Facelift 2021–2023 1.5 BlueHDi 130 EAT8 Allure Pack (<80k km) or 2.0 BlueHDi 180 GT.', de: 'Facelift 2021–2023 1.5 BlueHDi 130 EAT8 Allure Pack (<80 Tkm) oder 2.0 BlueHDi 180 GT.', ru: 'Рестайл 2021–2023 1.5 EAT8 Allure Pack или 2.0 BlueHDi 180 GT.' },
          outlook3to5yr: { en: 'Steady commuter demand keeps clean Euro 6d diesels around €12,500–€15,800.', de: 'Stabile Pendler-Nachfrage hält saubere Euro-6d-Diesel bei 12.500–15.800 €.', ru: 'Стабильный спрос удержит живые Euro 6d на уровне €12 500–15 800.' }
        },
        watchoutExtra: {
          en: ['Inspect DPF exhaust tailpipe for black soot residue indicating cracked filter.', 'Verify Eolys additive pouch level on higher-mileage cars (>120,000 km).'],
          de: ['Auspuffendrohr auf schwarzen Ruß als Zeichen für DPF-Riss prüfen.', 'Eolys-Additivstand bei über 120.000 km kontrollieren lassen.'],
          ru: ['Проверьте выхлопную трубу на чёрную сажу (признак трещины DPF).', 'На пробеге свыше 120 тыс. км уточните остаток присадки Eolys.']
        }
      },
      'phev-commuter': {
        stats: {
          en: [
            { source: 'TÜV Report', value: 'Good Body', note: 'Regen keeps brake discs lightly worn; watch rear multi-link bushes.' },
            { source: 'ADAC Pannenstatistik', value: 'Check 12V/OBC', note: 'Onboard charger & auxiliary 12V battery lead PHEV faults.' },
            { source: 'Owner Survey', value: 'EV Commute Fan', note: 'Praised for quiet 55 km range & strong Hybrid4 pace.' }
          ],
          de: [
            { source: 'TÜV-Report', value: 'Gute Substanz', note: 'Rekuperation schont Bremsen; Mehrlenker-Lager prüfen.' },
            { source: 'ADAC Pannenstatistik', value: '12V / OBC prüfen', note: 'Bordlader & 12V-Hilfsbatterie führen PHEV-Ausfälle.' },
            { source: 'Käufer-Feedback', value: 'E-Alltags-Tipp', note: 'Gelobt für ruhige 55 km E-Modus & starken Hybrid4-Schub.' }
          ],
          ru: [
            { source: 'Отчёт TÜV', value: 'Хорошая база', note: 'Рекуперация бережёт тормоза; следить за сайлентблоками.' },
            { source: 'ADAC Pannenstatistik', value: '12В и OBC', note: 'Бортовой зарядник и АКБ 12В лидируют по жалобам PHEV.' },
            { source: 'Опрос владельцев', value: 'Хвалят EV-ход', note: 'Ценят тихие ~55 км и мощный разгон Hybrid4.' }
          ]
        },
        extendedChecks: {
          en: ['Demand a HV battery State-of-Health (SoH) readout before purchase.', 'Test AC charging at a wallbox to confirm the onboard charger works cleanly.', 'Check that both Mode 2/3 cables are included and inspect the rear floor compartment.'],
          de: ['HV-Batteriezustand (SoH) vor dem Kauf auslesen lassen.', 'AC-Ladevorgang an einer Wallbox testen (Bordlader-Funktion).', 'Prüfen, ob Mode-2/3-Ladekabel komplett vorhanden sind.'],
          ru: ['Запросите диагностику остаточной ёмкости (SoH) батареи.', 'Проверьте зарядку на AC-станции (исправность OBC).', 'Убедитесь в наличии штатных зарядных кабелей.']
        },
        savingsNote: {
          en: 'Charging at home turns 80% of daily commutes into cheap EV miles — and slashes CO2 road tax to near zero.',
          de: 'Heimladen macht 80 % des Alltags zu günstigen E-Kilometern und senkt die Kfz-Steuer drastisch.',
          ru: 'Домашняя зарядка переводит 80% поездок на дешёвое электричество и снижает налог до минимума.'
        },
        market: {
          supplyDemand: { en: 'Post-lease PHEV wave created deep discounts versus original €45k–€51k sticker prices.', de: 'Ex-Leasing-Rückläufer sorgen für starke Abschläge gegenüber 45–51 T€ Neupreis.', ru: 'Поток лизинговых машин сильно снизил цену относительно €45–51 тыс. за новый.' },
          sweetSpot: { en: 'Facelift 2021–2022 Allure Pack or GT (<70,000 km) with verified SoH >90% (€21,500–€25,500).', de: 'Facelift 2021–2022 Allure Pack / GT (<70 Tkm) mit >90 % SoH (21.500–25.500 €).', ru: 'Рестайл 2021–2022 Allure Pack / GT (<70 тыс. км) с SoH >90% (€21 500–25 500).' },
          outlook3to5yr: { en: 'Depreciation moderates strongly once initial €20k+ lease drop is absorbed (€15k–€19k floor).', de: 'Nach dem großen Erstverlust stabilisiert sich der Restwert bei etwa 15.000–19.000 €.', ru: 'После первичной уценки цена стабилизируется в диапазоне €15 000–19 000.' }
        },
        watchoutExtra: {
          en: ['Verify smooth switching between Electric, Hybrid, and Sport modes under load.', 'Check 12V auxiliary battery age (weak 12V triggers random PHEV alerts).'],
          de: ['Nahtlosen Wechsel zwischen Electric, Hybrid und Sport unter Last testen.', 'Alter der 12V-Hilfsbatterie prüfen (löst oft Fehlermeldungen aus).'],
          ru: ['Проверьте плавность переключения режимов Electric, Hybrid и Sport.', 'Проверьте возраст 12В АКБ (слабая батарея вызывает ошибки гибрида).']
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: { en: 'Used-market price gaps reflect comparable mileage and condition', de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand', ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии' },
      faceliftTitle: { en: '2020 Facelift Upgrades', de: 'Facelift-Upgrades (ab Ende 2020)', ru: 'Обновления рестайлинга (с конца 2020)' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'access',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Access', de: 'Access', ru: 'Access' },
          delta: { en: '-€2,200 – €3,000', de: '-2.200 – 3.000 €', ru: '-€2 200 – €3 000' },
          isSweetSpot: false,
          summary: { en: 'Rare early base spec with manual AC and steel wheels.', de: 'Seltene frühe Basis mit manueller Klima und Stahlfelgen.', ru: 'Редкая базовая версия с кондиционером и стальными дисками.' },
          highlights: { en: ['Digital i-Cockpit', 'Manual AC'], de: ['Digitales i-Cockpit', 'Manuelle Klima'], ru: ['Цифровой i-Cockpit', 'Кондиционер'] }
        },
        {
          id: 'active',
          tierClass: 'tier-2',
          tier: { en: 'Core', de: 'Standard', ru: 'Стандарт' },
          name: { en: 'Active', de: 'Active', ru: 'Active' },
          delta: { en: '-€1,400 – €2,000', de: '-1.400 – 2.000 €', ru: '-€1 400 – €2 000' },
          isSweetSpot: false,
          summary: { en: 'Dual-zone climate, 17" alloys, rear sensors & 8" touchscreen.', de: 'Klimaautomatik, 17"-Alus, Parksensoren hinten & 8"-Touchscreen.', ru: 'Климат-контроль, диски 17", парктроники и экран 8".' },
          highlights: { en: ['Dual-Zone Climate', '17" Alloys'], de: ['Klimaautomatik', '17"-Alufelgen'], ru: ['Климат-контроль', 'Диски 17"'] }
        },
        {
          id: 'active-pack',
          tierClass: 'tier-3',
          tier: { en: 'Core+', de: 'Standard+', ru: 'Стандарт+' },
          name: { en: 'Active Pack', de: 'Active Pack', ru: 'Active Pack' },
          delta: { en: '-€900 – €1,400', de: '-900 – 1.400 €', ru: '-€900 – €1 400' },
          isSweetSpot: false,
          summary: { en: 'Facelift core trim adding rear camera & smartphone mirroring.', de: 'Facelift-Basis mit Rückfahrkamera & Apple CarPlay / Android Auto.', ru: 'Рестайлинговая база с камерой и Apple CarPlay / Android Auto.' },
          highlights: { en: ['Rear Camera', 'CarPlay / Android Auto'], de: ['Rückfahrkamera', 'CarPlay / Android Auto'], ru: ['Камера сзади', 'CarPlay / Android Auto'] }
        },
        {
          id: 'allure',
          tierClass: 'tier-4',
          tier: { en: 'Mid-High', de: 'Mittelklasse', ru: 'Средняя' },
          name: { en: 'Allure', de: 'Allure', ru: 'Allure' },
          delta: { en: '-€400 – €700', de: '-400 – 700 €', ru: '-€400 – €700' },
          isSweetSpot: false,
          summary: { en: '18" Detroit alloys, privacy glass, front sensors & ambient lighting.', de: '18"-Detroit-Felgen, abgedunkelte Scheiben, Sensoren vorn & Ambiente.', ru: 'Диски 18" Detroit, тонировка, передние парктроники и подсветка.' },
          highlights: { en: ['18" Detroit Alloys', 'Ambient Lighting'], de: ['18"-Detroit-Felgen', 'Ambientebeleuchtung'], ru: ['Диски 18" Detroit', 'Атмосферная подсветка'] }
        },
        {
          id: 'allure-pack',
          tierClass: 'tier-5',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Allure Pack', de: 'Allure Pack', ru: 'Allure Pack' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: { en: 'Sweet spot: Keyless, 10" nav, 18" Detroit wheels, Black Diamond roof opt., LED fangs.', de: 'Preis-Leistungs-Sieger: Keyless, 10"-Navi, 18"-Detroit, LED-Tagfahrlicht.', ru: 'Лучший выбор: бесключевой доступ, 10" экран, диски 18" Detroit, LED.' },
          highlights: { en: ['18" Detroit Diamond-Cut', 'Keyless Entry & Start', '10" Touchscreen Nav'], de: ['18"-Detroit glanzgedreht', 'Keyless-System', '10"-Navigation'], ru: ['Диски 18" Detroit', 'Бесключевой доступ', 'Навигация 10"'] }
        },
        {
          id: 'gt',
          tierClass: 'tier-6',
          tier: { en: 'Sporty', de: 'Sportlich', ru: 'Спортивная' },
          name: { en: 'GT', de: 'GT', ru: 'GT' },
          delta: { en: '+€1,200 – €1,900', de: '+1.200 – 1.900 €', ru: '+€1 200 – €1 900' },
          isSweetSpot: false,
          summary: { en: 'Full-LED headlights, Alcantara/leather trim, Black Diamond roof & adaptive cruise.', de: 'Voll-LED-Scheinwerfer, Alcantara/Leder, Black-Diamond-Dach & Abstandstempomat.', ru: 'Full-LED фары, алькантара/кожа, крыша Black Diamond и адаптивный круиз.' },
          highlights: { en: ['Full-LED Headlights', 'Alcantara Trim', 'Black Diamond Roof'], de: ['Voll-LED-Scheinwerfer', 'Alcantara-Sitze', 'Black-Diamond-Dach'], ru: ['Full-LED фары', 'Салон Alcantara', 'Крыша Black Diamond'] }
        },
        {
          id: 'gt-pack',
          tierClass: 'tier-7',
          tier: { en: 'Flagship', de: 'Topmodell', ru: 'Флагман' },
          name: { en: 'GT Pack', de: 'GT Pack', ru: 'GT Pack' },
          delta: { en: '+€2,400 – €3,400', de: '+2.400 – 3.400 €', ru: '+€2 400 – €3 400' },
          isSweetSpot: false,
          summary: { en: 'Top spec: Focal Hi-Fi audio, 360° camera, powered tailgate & 19" alloys.', de: 'Vollausstattung: Focal-Hi-Fi, 360°-Kamera, E-Heckklappe & 19"-Felgen.', ru: 'Максимум: аудио Focal, камеры 360°, электропривод багажника и 19" диски.' },
          highlights: { en: ['Focal Hi-Fi Audio', '360° Visiopark', 'Hands-Free Tailgate'], de: ['Focal-Hi-Fi-Sound', '360°-Kamera', 'E-Heckklappe'], ru: ['Аудио Focal', 'Камеры 360°', 'Электро-багажник'] }
        }
      ],
      matrix: [
        { feature: { en: 'Dual-Zone Climate', de: '2-Zonen-Klimaautomatik', ru: '2-зонный климат' }, vals: ['no', 'std', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: 'Rear View Camera', de: 'Rückfahrkamera', ru: 'Камера заднего вида' }, vals: ['no', 'opt', 'std', 'std', 'std', 'std', 'std'] },
        { feature: { en: '18" Detroit Alloy Wheels', de: '18"-Detroit-Leichtmetall', ru: 'Диски 18" Detroit' }, vals: ['no', 'no', 'no', 'std', 'std', 'std', 'std'] },
        { feature: { en: '10" Touchscreen Navigation', de: '10"-Touchscreen-Navi', ru: 'Навигация 10"' }, vals: ['no', 'no', 'opt', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Keyless Entry & Start', de: 'Keyless-Entry & Start', ru: 'Бесключевой доступ' }, vals: ['no', 'no', 'no', 'opt', 'std', 'std', 'std'] },
        { feature: { en: 'Full-LED Headlights', de: 'Voll-LED-Scheinwerfer', ru: 'Full-LED фары' }, vals: ['no', 'no', 'no', 'opt', 'opt', 'std', 'std'] },
        { feature: { en: 'Black Diamond Roof', de: 'Black-Diamond-Dach', ru: 'Крыша Black Diamond' }, vals: ['no', 'no', 'opt', 'opt', 'opt', 'std', 'std'] },
        { feature: { en: 'Focal Hi-Fi Audio', de: 'Focal-Hi-Fi-Soundsystem', ru: 'Аудиосистема Focal' }, vals: ['no', 'no', 'no', 'no', 'opt', 'opt', 'std'] },
        { feature: { en: '360° Visiopark Cameras', de: '360°-Visiopark-Kamera', ru: 'Камеры кругового обзора' }, vals: ['no', 'no', 'no', 'no', 'opt', 'opt', 'std'] }
      ],
      interiorNotes: {
        en: [
          'Peugeot i-Cockpit pairs a compact steering wheel with a high 12.3" digital cluster — test your seating position first.',
          'Toggle-style piano keys make menu jumps crisp, though climate temperature still lives inside the touchscreen.'
        ],
        de: [
          'Das i-Cockpit kombiniert ein kleines Lenkrad mit hohem 12,3"-Display — Sitzposition unbedingt Probe sitzen.',
          'Klaviertasten erleichtern Menüwechsel, die Temperatur bleibt aber im Touchscreen.'
        ],
        ru: [
          'i-Cockpit сочетает маленький руль и высокую цифровую приборку 12,3" — обязательно примерьте посадку.',
          'Клавиши-тумблеры удобны для меню, но температура климата регулируется через экран.'
        ]
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Quiet 4-cylinder 1.6L cruises effortlessly; 1.2L 3-cylinder has a faint thrum under hard acceleration.',
          de: 'Ruhiger 1.6L-Vierzylinder gleitet leise; der 1.2L-Dreizylinder knurrt unter Last leicht hörbar.',
          ru: '4-цилиндровый 1.6L работает тихо; 3-цилиндровый 1.2L слегка слышен при разгоне.'
        },
        diesel: {
          en: 'Well-insulated diesel hum vanishes at 130 km/h cruising, especially paired with 8-speed Aisin EAT8.',
          de: 'Gut gedämmtes Diesel-Brummen tritt bei 130 km/h völlig in den Hintergrund (besonders mit EAT8).',
          ru: 'Дизельный гул отлично приглушён на 130 км/ч, особенно с 8-ст. автоматом EAT8.'
        },
        hybrid: {
          en: 'Near-silent urban electric driving plus a refined multi-link rear axle elevate cabin calm.',
          de: 'Nahezu lautloses E-Fahren in der Stadt und die Mehrlenker-Hinterachse steigern die Ruhe deutlich.',
          ru: 'Почти бесшумный ход на EV в городе и задняя многорычажка заметно повышают комфорт.'
        }
      },
      faceliftUpgrades: {
        en: [
          'Frameless 3D grille with vertical LED lion-fang daytime running lights and smoked 3D claw taillights.',
          'Upgraded 10" HD central touchscreen and sharper higher-contrast 12.3" digital instrument cluster.',
          'Restructured trim lineup into Active / Allure / GT plus matching "Pack" tiers.'
        ],
        de: [
          'Rahmenloser 3D-Kühlergrill mit vertikalen LED-Löwenzahn-Tagfahrlichtern und abgedunkelten 3D-Rückleuchten.',
          'Neuer 10"-HD-Touchscreen und kontraststärkeres 12,3"-Digitalcockpit.',
          'Klare Ausstattungslinien Active / Allure / GT jeweils plus „Pack“-Variante.'
        ],
        ru: [
          'Безрамочная 3D-решётка с вертикальными ДХО «клыками» и тонированными 3D-фонарями.',
          'Обновлённый 10" HD-экран мультимедиа и более контрастная 12,3" приборка.',
          'Новая структура комплектаций Active / Allure / GT плюс версии «Pack».'
        ]
      }
    }
  }
});
