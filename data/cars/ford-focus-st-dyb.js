// AutoDuel Everyday Vehicle Data — ford-focus-st-dyb
registerAutoDuelVehicle({
  roster: {
    id: 'ford-focus-st-dyb',
    number: '49',
    carType: 'hot-hatch',
    gridOrder: 49,
    gridLabel: 'Ford Focus ST (DYB)',
    yearMake: '2012-2018 FORD',
    shortTitle: 'FOCUS ST (DYB)',
    fullName: '2012-2018 Ford Focus ST (DYB)',
    rarityClass: 'rarity-rare',
    rarityLabel: { en: 'HOT HATCH', de: 'KOMPAKTSPORTLER', ru: 'ХОТ-ХЭТЧ' },
    drivetrain: 'FWD',
    image: 'assets/ford-focus-st-dyb.webp',
    defaultEngineId: '2.0-ecoboost-st',
    productionSite: {
      country: 'DE',
      en: 'Germany (Saarlouis)',
      de: 'Deutschland (Saarlouis)',
      ru: 'Германия (Зарлуи)'
    },

    sharedSpecs: {
      rustProtection: '@rustGood',
      suspensionWear: '@suspSport',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecLowMod',
      rideTuning: {
        en: 'Firm ST Sport Suspension (Revised 2015)',
        de: 'Straffes ST-Sportfahrwerk (ab 2015 feiner)',
        ru: 'Жёсткая спортподвеска ST (обновл. 2015)'
      },
      highwayNoise: {
        en: '~71 dB · Sound Symposer & Tyres',
        de: '~71 dB · Sound-Symposer & Abrollgeräusch',
        ru: '~71 дБ · Звук симпозера и шин'
      },
      cabinMaterials: {
        en: 'Recaro Sport Seats · ST Gauge Pod',
        de: 'Recaro-Sportsitze · ST-Zusatzanzeigen',
        ru: 'Кресла Recaro · Приборы наддува ST'
      },
      controls: '@physButtons',
      turningCircle: '11.4 m',
      visibility: {
        en: 'High Beltline · Thick C-Pillars',
        de: 'Hohe Gürtellinie · Breite C-Säulen',
        ru: 'Высокая линия окон · Широкие стойки'
      },
      euroNcap: '★★★★★ (2012)',
      safetyTech: {
        en: '✓ Sport ESP · ✓ 6 Airbags · ✓ City AEB Opt.',
        de: '✓ Sport-ESP · ✓ 6 Airbags · ✓ City-Notbrems opt.',
        ru: '✓ Спорт ESP · ✓ 6 подушек · ✓ City AEB опц.'
      },
      rearRoom: {
        en: 'Average Adult Legroom (Compact Hatch)',
        de: 'Klassentypische Beinfreiheit im Fond',
        ru: 'Обычный для класса запас места сзади'
      },
      isofixEntry: {
        en: '✓ 2× ISOFIX · 5-Door Practical Access',
        de: '✓ 2× ISOFIX · Praktischer 5-Türer-Zugang',
        ru: '✓ 2× ISOFIX · Удобный 5-дверный кузов'
      },
      bootVolume: '316 L / 1,101 L',
      seatUtility: {
        en: '60/40 Split-Fold Rear Bench',
        de: '60/40 geteilt umklappbare Rückbank',
        ru: 'Спинка складывается 60/40'
      },
      payloadRoof: '465 kg · 0 kg Roof',
      driveline: 'FWD · eTV Brake Torque Vectoring',
      chassisFeel: {
        en: 'Playful Tail · Direct Variable-Ratio EPAS',
        de: 'Agiles Heck · Sehr direkte Lenkung',
        ru: 'Живой зад · Острая переменная рейка'
      },
      tractionDiff: {
        en: 'FWD · Electronic Torque Vectoring (eTV)',
        de: 'FWD · Elektronisches Torque Vectoring',
        ru: 'FWD · Электронная имитация блокировки eTV'
      },
      braking1000: '~34.8 m',
      brakeSetup: '@discsPerf',
      valueRetention: '@retHigh',
      resaleDemand: '@demSteady'
    },

    sharedDossierBreakdowns: {
      transmissionDriveline: {
        gearbox: {
          specs: [
            { k: 'architecture', v: { en: 'Ford MMT6 6-Speed Synchronized Manual', de: 'Ford MMT6 6-Gang-Schaltgetriebe', ru: 'Ford MMT6 6-ст. синхрон. МКПП' } },
            { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
            { k: 'fluidService', v: { en: '75W FE Gear Oil (~100,000 km)', de: '75W FE Getriebeöl (~100.000 km)', ru: 'Масло 75W FE (~100 тыс. км)' } }
          ],
          note: {
            en: 'Robust heavy-duty manual handling high turbo torque; check 2nd/3rd gear synchros under fast shifts.',
            de: 'Robustes Getriebe für hohes Drehmoment; bei Probefahrt Synchronringe von 2./3. Gang prüfen.',
            ru: 'Крепкая механика под высокий момент; при покупке проверьте синхронизаторы 2-й и 3-й передач.'
          }
        },
        clutchDmf: '@clutchDmf',
        driveline: '@driveFwd'
      },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspSportHotHatch' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            {
              k: 'damperSetup',
              v: {
                en: 'Passive ST Sport Dampers (Softened Slightly on 2015 FL)',
                de: 'Passive ST-Sportdämpfer (ab Facelift 2015 etwas feiner)',
                ru: 'Пассивные спорт-стойки ST (чуть мягче с 2015 года)'
              }
            }
          ],
          note: {
            en: 'Clearly firmer than a standard Focus, especially on 18"/19" wheels, yet livable for daily commuting.',
            de: 'Deutlich straffer als der Standard-Focus, mit 18-/19-Zoll spürbar knackig, aber noch alltagstauglich.',
            ru: 'Заметно жёстче обычного Focus, особенно на 18"/19" дисках, но вполне терпимо для города.'
          }
        },
        highwayNoise: {
          specs: [
            {
              k: 'cabinNoise130',
              v: {
                en: '~71 dB(A) at 130 km/h (235/40 R18 Tyres)',
                de: '~71 dB(A) bei 130 km/h (235/40 R18)',
                ru: '~71 дБ(А) при 130 км/ч (шины 235/40 R18)'
              }
            }
          ],
          note: {
            en: 'Tyre roar is noticeable on coarse tarmac; petrol ST adds artificial Sound Symposer rumble under throttle.',
            de: 'Abrollgeräusche auf rauem Asphalt hörbar; der Benziner leitet über den Sound-Symposer Klang in den Innenraum.',
            ru: 'Шум шин ощутим на грубом асфальте; бензиновый ST добавляет звук мотора через симпозер.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            {
              k: 'dashTrim',
              v: {
                en: 'Focus Mk3 Dash · Oil/Boost/Temp Gauge Pod · SYNC 1/2/3',
                de: 'Focus-Mk3-Cockpit · 3 Zusatzinstrumente · SYNC 1/2/3',
                ru: 'Панель Focus Mk3 · Козырёк приборов · SYNC 1/2/3'
              }
            },
            {
              k: 'seatSupport',
              v: {
                en: 'Recaro Sport Front Seats (Cloth, Partial or Full Leather)',
                de: 'Recaro-Sportsitze (Stoff, Teil- oder Vollleder)',
                ru: 'Спортивные кресла Recaro (ткань, комби или кожа)'
              }
            }
          ],
          note: {
            en: 'Bolstered Recaro seats excel on B-roads but feel narrow for broad-shouldered drivers.',
            de: 'Die Recaro-Sitze bieten starken Seitenhalt, fallen für sehr breite Fahrer aber recht eng aus.',
            ru: 'Кресла Recaro отлично держат в поворотах, но могут быть узковаты для крупных водителей.'
          }
        },
        controls: '@controlsPhys'
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [
            { k: 'turningDiam', v: '11.4 m' },
            { k: 'bodyDimensions', v: '4,362 × 1,823 mm' }
          ],
          note: {
            en: 'Quick-ratio rack feels darting on backroads, though wider 18"/19" ST wheels slightly enlarge the turning circle.',
            de: 'Sehr direkte Lenkung auf der Landstraße, durch breite 18-/19-Zoll-Räder aber größerer Wendekreis.',
            ru: 'Очень острая рейка на извилистых дорогах, но из-за широких колёс увеличен радиус разворота.'
          }
        },
        visibility: {
          specs: [
            {
              k: 'sightlines',
              v: {
                en: 'Thick C-Pillars · Small Rear Window',
                de: 'Breite C-Säulen · Flaches Heckfenster',
                ru: 'Широкие задние стойки · Небольшое стекло'
              }
            }
          ],
          note: {
            en: 'Rear parking sensors or camera are strongly recommended for tight urban spaces.',
            de: 'Parksensoren oder Rückfahrkamera sind im Stadtverkehr sehr empfehlenswert.',
            ru: 'Задние парктроники или камера сильно облегчают парковку в тесных дворах.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2012 Focus Mk3)' },
            { k: 'airbagsCount', v: { en: '6 Airbags', de: '6 Airbags', ru: '6 подушек' } }
          ],
          note: {
            en: 'Strong Focus Mk3 crash structure with optional Active City Stop.',
            de: 'Stabile Focus-Mk3-Sicherheitszelle mit optionalem City-Notbremsassistenten.',
            ru: 'Крепкий силовой каркас Focus Mk3 с опциональным автоторможением.'
          }
        },
        safetyTech: {
          specs: [
            {
              k: 'activeAssists',
              v: {
                en: '✓ 3-Mode Sport ESP · ✓ Optional Active City Stop',
                de: '✓ 3-Stufen-Sport-ESP · ✓ City-Notbremsassistent opt.',
                ru: '✓ 3-режимная ESP · ✓ Опц. Active City Stop'
              }
            }
          ],
          note: {
            en: 'Verify Active City Stop camera calibration and bi-xenon cornering light operation on facelift builds.',
            de: 'Bei Facelift-Modellen Kurvenlicht der Bi-Xenons und Kamera-Kalibrierung prüfen.',
            ru: 'На рестайлинге проверьте работу поворотного биксенона и камеры ассистентов.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [{ k: 'wheelbase', v: '2,648 mm' }],
          note: {
            en: 'Usable rear bench for kids or medium-height adults; Recaro seatbacks reduce knee room slightly.',
            de: 'Für Kinder und mittelgroße Erwachsene okay; dicke Recaro-Lehnen kosten etwas Kniefreiheit.',
            ru: 'Второй ряд удобен для детей и пассажиров среднего роста; спинки Recaro съедают пару сантиметров.'
          }
        },
        isofixEntry: {
          specs: [
            {
              k: 'isofixAccess',
              v: {
                en: '✓ 2× ISOFIX · Practical 5-Door Layout',
                de: '✓ 2× ISOFIX · Praktischer 5-Türer',
                ru: '✓ 2× ISOFIX · Практичный 5-дверный кузов'
              }
            }
          ],
          note: {
            en: '5-door body makes daily child-seat access far easier than 3-door hot-hatch rivals.',
            de: 'Der 5-Türer erleichtert den Alltag mit Kindersitz spürbar gegenüber 3-Türer-Rivalen.',
            ru: 'Пятидверный кузов намного удобнее для семьи, чем трёхдверные конкуренты.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '316 L / 1,101 L' }],
          note: {
            en: 'Modest 316 L boot (with mini-spare) trails VW Golf GTI (380 L) but handles daily errands easily.',
            de: 'Mit 316 L spürbar kleiner als der Golf GTI (380 L), für den Alltag aber ordentlich nutzbar.',
            ru: 'Объём 316 л меньше, чем у Golf GTI (380 л), но для повседневных задач его хватает.'
          }
        },
        seatUtility: {
          specs: [
            {
              k: 'foldingMech',
              v: {
                en: '60/40 Split-Fold Rear Bench',
                de: '60/40 umklappbare Rückbank',
                ru: 'Спинка складывается 60/40'
              }
            }
          ],
          note: {
            en: 'Center-exit ST exhaust limits spare-wheel depth; check under-floor kit completeness.',
            de: 'Der mittige ST-Auspuff begrenzt die Kofferraumtiefe; Reserverad-Einsatz prüfen.',
            ru: 'Центральный выхлоп ST уменьшает глубину подполья; проверьте комплект запаски.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [
            { k: 'maxPayload', v: '465 kg' },
            { k: 'roofLoad', v: '0 kg' }
          ],
          note: {
            en: 'ST center-exit exhaust packaging excludes factory tow bars and roof-load approval on standard hatches.',
            de: 'Wegen des mittigen Auspuffs sind weder Anhängerkupplung noch Dachlast ab Werk freigegeben.',
            ru: 'Из-за центрального выхлопа фаркоп и нагрузка на крышу заводом не предусмотрены.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [{ k: 'kerbWeight', v: '1,437 kg' }],
          note: {
            en: 'Lift-off-adjustable rear axle and rapid variable steering make the ST one of the liveliest FWD hatches.',
            de: 'Lebendiges Heck und blitzschnelle variable Lenkung machen den ST zu einem der agilsten Fronttriebler.',
            ru: 'Игривый характер задней оси и острая переменная рейка делают ST одним из самых живых переднеприводных хот-хэтчей.'
          }
        },
        tractionDiff: '@tractionFwdOpen'
      },
      brakingPerformance: { braking1000: '@brakingDistDynamic', brakeSetup: '@brakeSetupPerf' },
      efficiencyFuel: { realWorldFuel: '@fuelDynamic', tankRange: '@tankDynamic' },
      taxInsuranceNorm: { euroNorm: '@euroDynamic', taxInsurance: '@taxInsDynamic' },
      maintenanceRepairCosts: { timingDrive: '@timingDynamic', serviceWear: '@serviceDynamic' },
      depreciationResale: { valueRetention: '@retentionDynamic', resaleDemand: '@demandDynamic' }
    },

    sharedBuyerFit: {
      cards: {
        stPlayfulChassis: {
          en: 'You love lively backroad handling: Quick variable steering and an agile rear end make every twisty road feel engaging.',
          de: 'Du liebst agiles Kurvenhandling: Direkte Lenkung und ein mitlenkendes Heck sorgen auf jeder Landstraße für Spaß.',
          ru: 'Ты любишь живую управляемость: Острая рейка и подвижная задняя ось дарят азарт в каждом повороте.'
        },
        stTorqueSteer: {
          en: 'You hate torque steer on bumpy roads: Strong front-wheel boost without a mechanical LSD tugs at the steering wheel.',
          de: 'Du magst kein Zerren im Lenkrad: Ohne mechanische Sperre zerrt das hohe Drehmoment spürbar an der Vorderachse.',
          ru: 'Тебе не нравится силовое подруливание: Высокий момент без механической блокировки ощутимо тянет руль на неровностях.'
        },
        stSmallBoot: {
          en: 'You haul bulky family luggage often: The 316 L hatchback boot trails estate models and even the VW Golf GTI.',
          de: 'Du transportierst oft großes Familiengepäck: Der 316-L-Kofferraum liegt spürbar unter dem Golf GTI.',
          ru: 'Ты часто возишь крупный багаж: Объём багажника 316 л уступает даже обычному Golf GTI.'
        },
        stPetrolDrink: {
          en: 'You cover 25,000+ km/year cheaply: Real-world 8.4–9.8 L/100km petrol thirst makes long commutes noticeably pricier than the ST Diesel.',
          de: 'Du fährst 25.000+ km/Jahr sparsam: Mit 8,4–9,8 L/100km ist der Benziner spürbar durstiger als der ST Diesel.',
          ru: 'Ты проезжаешь 25+ тыс. км в год: Реальный расход 8,4–9,8 л/100 км заметно дороже, чем у дизельного ST.'
        },
        stDieselTorque: {
          en: 'You want hot-hatch looks with low fuel bills: 400 Nm diesel torque and ~5.7 L/100km economy cover big annual mileage effortlessly.',
          de: 'Du willst ST-Optik bei geringem Verbrauch: 400 Nm Drehmoment und rund 5,7 L/100km sparen auf langen Strecken kräftig.',
          ru: 'Ты хочешь облик ST и низкий расход: 400 Н·м тяги и ~5,7 л/100 км идеально подходят для больших пробегов.'
        },
        stDieselSound: {
          en: 'You crave a high-revving exhaust note: The 185 HP TDCi delivers strong pull but lacks the revs and character of the EcoBoost.',
          de: 'Du erwartest echten Sportklang und Drehfreude: Der 185-PS-TDCi zieht stark, klingt aber sachlich nach Diesel.',
          ru: 'Ты ждёшь звонкого спортивного звука: 185-сильный дизель отлично тянет, но звучит и крутится скромнее бензинового ST.'
        },
        stValueVsGti: {
          en: 'You want maximum thrill per euro: 250 HP, Recaro seats, and crisp steering cost noticeably less than a comparable Golf GTI.',
          de: 'Du willst maximalen Fahrspaß fürs Geld: 250 PS, Recaro-Sitze und scharfe Lenkung liegen spürbar unter Golf-GTI-Preisen.',
          ru: 'Ты хочешь максимум драйва за свои деньги: 250 л.с., Recaro и острый руль заметно дешевле схожего Golf GTI.'
        }
      }
    },
    buyerFitGroups: {
      'st-petrol': {
        summary: {
          en: 'Engaging 250 HP FWD hot hatch offering sharper steering and far lower prices than a Golf GTI — with classic torque steer.',
          de: 'Lebendiger 250-PS-Kompaktsportler mit direkter Lenkung und attraktivem Preis unter Golf-GTI-Niveau.',
          ru: 'Азартный 250-сильный хот-хэтч с острым рулём и более доступной ценой, чем у Golf GTI.'
        },
        ideal: ['stPlayfulChassis', 'stValueVsGti', 'globalPetrolCityZones'],
        skip: ['stTorqueSteer', 'globalHotHatchStiff', 'globalNoTowingHotHatch']
      },
      'st-diesel': {
        summary: {
          en: 'Rare 185 HP diesel hot hatch blending ST chassis/Recaro seats with ~5.7 L/100km everyday efficiency for high-mileage drivers.',
          de: 'Seltener 185-PS-Sportdiesel mit ST-Fahrwerk und Recaro-Sitzen — ideal für Vielfahrer mit ~5,7 L/100km.',
          ru: 'Редкий спортивный дизель на 185 л.с. с шасси и креслами Recaro — отличный выбор для трассы (~5,7 л/100 км).'
        },
        ideal: ['stDieselTorque', 'globalDieselLongRange', 'stPlayfulChassis'],
        skip: ['globalDieselShortTripRisk', 'stDieselSound', 'globalHotHatchStiff']
      }
    },

    sharedDossiers: {
      buildQualityRust: {
        en: {
          headline: 'Solid Galvanized Shell — Check Alloy Curb Damage & Suspension Bushes',
          strengths: ['Galvanized steel body resists structural rust well in German climates.'],
          watchouts: ['Inspect 18"/19" ST alloys for kerb rash, front lower arm bushes, and rear anti-roll bar links.'],
          beforeYouBuy: ['Check uneven front inner tyre wear (tracking) and listen for clunks over speed bumps.']
        },
        de: {
          headline: 'Solide verzinkte Basis — Querlenkerbuchsen & Felgen prüfen',
          strengths: ['Verzinkte Karosserie zeigt bei normaler Pflege kaum Rostprobleme.'],
          watchouts: ['18-/19-Zoll-Felgen auf Bordsteinschäden sowie vordere Querlenkerbuchsen und Koppelstangen prüfen.'],
          beforeYouBuy: ['Auf ungleichmäßigen Reifenabrieb vorn innen und Poltern über Bodenwellen achten.']
        },
        ru: {
          headline: 'Крепкий оцинкованный кузов — осмотрите подвеску и диски',
          strengths: ['Оцинкованные панели хорошо сопротивляются коррозии при регулярной мойке.'],
          watchouts: ['Осмотрите 18"/19" диски на следы бордюров, а также сайлентблоки рычагов и стойки стабилизатора.'],
          beforeYouBuy: ['Проверьте внутренний износ передних шин и отсутствие стуков на кочках.']
        }
      }
    },
    dossierGroups: {
      'st-chassis': ['buildQualityRust']
    },

    sharedGearboxes: {
      '6-mt-mmt6': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'Ford MMT6 · Manual + DMF', de: 'Ford MMT6 · Schaltgetriebe + ZMS', ru: 'Ford MMT6 · Механика + ДММ' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      },
      'powershift-6wet': {
        category: 'automatic',
        label: { en: '6-Speed PowerShift (Wet)', de: '6-Gang PowerShift (Nass)', ru: '6-ст. PowerShift (мокрый)' },
        shortLabel: { en: '6-DCT', de: 'PowerShift', ru: 'PowerShift' },
        subLabel: { en: 'Getrag 6DCT450 · Wet Dual-Clutch + DMF', de: 'Getrag 6DCT450 · Nass-DKG + ZMS', ru: 'Getrag 6DCT450 · Мокрая РКПП + ДММ' },
        specOverrides: { gearbox: '@dsg6Wet', clutchDmf: '@dualClutchWet' },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                { k: 'architecture', v: { en: 'Getrag 6DCT450 Wet Dual-Clutch', de: 'Getrag 6DCT450 Nass-Doppelkupplung', ru: 'Getrag 6DCT450 мокрый робот' } },
                { k: 'gearsStages', v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' } },
                { k: 'fluidService', v: { en: 'Dual-Clutch Oil & Filter Strictly @ 60,000 km', de: 'DKG-Öl & Filter strikt alle 60.000 km', ru: 'Масло и фильтр РКПП строго каждые 60 тыс. км' } }
              ],
              note: {
                en: 'Quick shifts with strong diesel pairing, but skipped 60,000 km fluid services quickly damage the damper cage and mechatronics.',
                de: 'Schaltet flott im ST Diesel; überzogene 60.000-km-Ölwechsel führen jedoch zu teuren Schäden an Dämpferkäfig und Mechatronik.',
                ru: 'Быстро переключает передачи, но пропуск замены масла раз в 60 000 км приводит к дорогому ремонту демпфера и мехатроника.'
              }
            }
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 6.4,
            badges: { en: ['Wet 6-DCT', '60k Oil Service'], de: ['Nass-DKG', '60-Tkm-Ölwechsel'], ru: ['Мокрая 6-DCT', 'ТО раз в 60к'] }
          }
        },
        dossier: {
          en: {
            headline: 'Fast Wet PowerShift — Mandatory 60,000 km Fluid & Filter Proof',
            strengths: ['Smooth, rapid upshifts that actually shave 0.4 s off the diesel ST 0–100 km/h sprint.'],
            watchouts: ['Broken clutch-damper plastic springs and oil leaks cause harsh jerking if oil service is neglected.'],
            beforeYouBuy: ['Demand documented invoices for every 60,000 km / 3-year PowerShift oil + filter change.']
          },
          de: {
            headline: 'Flottes Nass-PowerShift — Ölwechsel alle 60.000 km Pflicht',
            strengths: ['Schnelle Gangwechsel, die dem ST Diesel 0,4 s beim Sprint auf 100 km/h abnehmen.'],
            watchouts: ['Verschlissene Dämpferfedern und Undichtigkeiten führen bei Wartungsstau zu heftigem Ruckeln.'],
            beforeYouBuy: ['Lückenlose Rechnungen für jeden 60.000-km-Öl- und Filterwechsel vorlegen lassen.']
          },
          ru: {
            headline: 'Быстрый мокрый PowerShift — обязательна замена масла раз в 60 000 км',
            strengths: ['Быстрые переключения ускоряют дизельный ST на 0,4 с до 100 км/ч.'],
            watchouts: ['Пружины демпфера и сальники выходят из строя при пропуске замены масла.'],
            beforeYouBuy: ['Требуйте чеки на каждую замену масла и фильтра каждые 60 тыс. км или 3 года.']
          }
        },
        repairGuideExtra: {
          routine: [
            {
              when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' },
              action: { en: 'PowerShift wet dual-clutch oil & filter replacement', de: 'PowerShift Nass-DKG Öl- und Filterwechsel', ru: 'Замена масла и фильтра в роботе PowerShift' },
              cost: '€320–€480'
            }
          ],
          critical: []
        }
      }
    },

    engines: [
      {
        id: '2.0-ecoboost-st',
        defaultGearboxId: '6-mt-mmt6',
        gearboxes: [{ id: '6-mt-mmt6', isDefault: true }],
        buyerFitGroup: 'st-petrol',
        dossierGroup: 'st-chassis',
        isDefault: true,
        fuelType: 'petrol',
        hp: 250,
        drivetrain: 'FWD',
        engineBadge: '2.0L EcoBoost • 250 HP',
        engineSubLabel: {
          en: '2.0L Turbo Direct Inj. (07/2012–02/2018) • 6-MT • 340 Nm',
          de: '2.0L Turbo Direkteinspr. (07/2012–02/2018) • 6-Gang • 340 Nm',
          ru: '2.0L Турбо прямой впрыск (07/2012–02/2018) • 6-МКПП • 340 Н·м'
        },
        originalMsrp: { en: '€29,400 New', de: '29.400 € Neu', ru: '€29 400 новый' },
        estUsedPrice: '€14,500',
        perkLabel: { en: '250 HP Punch • Playful Chassis • Strong Value', de: '250-PS-Turbo • Agiles Heck • Fairer Preis', ru: '250 л.с. • Азартное шасси • Выгодная цена' },
        remarkablePositives: {
          en: [
            'Strong 250 HP EcoBoost with durable timing chain',
            'Sharp variable steering and lively backroad balance',
            'Practical 5-door access with supportive Recaro seats',
            'Crisp 6-speed MMT6 manual and strong 340 Nm pull',
            'Significantly cheaper to buy than comparable Golf GTI'
          ],
          de: [
            'Kräftiger 250-PS-EcoBoost mit robuster Steuerkette',
            'Sehr direkte Lenkung und agiles Kurvenverhalten',
            'Praktischer 5-Türer mit haltstarken Recaro-Sitzen',
            'Knackige 6-Gang-Schaltung mit satten 340 Nm Druck',
            'Gebraucht deutlich günstiger als vergleichbare Golf GTI'
          ],
          ru: [
            'Мощный 250-сильный EcoBoost с надёжной цепью ГРМ',
            'Острая переменная рейка и азартный баланс в поворотах',
            'Практичный 5-дверный кузов и цепкие кресла Recaro',
            'Чёткая 6-ст. механика и уверенные 340 Н·м тяги',
            'Заметно дешевле на вторичке, чем схожий Golf GTI'
          ]
        },
        notableNegatives: {
          en: [
            'LSPI piston risk if lugged cold or poorly oiled',
            'Noticeable torque steer under full boost on bumps',
            'Small 316 L boot and zero approved towing load',
            'Firm ST suspension and coarse 18" tyre roar',
            'Thirsty 8.4–9.8 L/100km petrol use under pace'
          ],
          de: [
            'LSPI-Kolbenrisiko bei falschem Öl oder untertourigem Vollgas',
            'Deutliches Lenkzerren bei Vollgas ohne mechanische Sperre',
            'Kleiner 316-L-Kofferraum und null kg Anhängelast',
            'Straffes Sportfahrwerk und spürbares 18"-Abrollgeräusch',
            'Durstiger Alltag mit 8,4–9,8 L/100km Super-Verbrauch'
          ],
          ru: [
            'Риск детонации LSPI при плохом масле и езде внатяг',
            'Заметное силовое подруливание без механической блокировки',
            'Скромный багажник 316 л и запрет на буксировку прицепа',
            'Жёсткая подвеска и шум широких 18-дюймовых шин',
            'Высокий расход 8,4–9,8 л/100 км в активном темпе'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L EcoBoost Turbo (R9DA)', de: '2.0L EcoBoost Turbo (R9DA)', ru: '2.0L EcoBoost турбо (R9DA)' },
          forcedInduction: '@turbo',
          injection: '@direct',
          timingDrive: '@chain',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '0 kg',
          sprint0100: '6.5 s',
          topSpeed: '248 km/h',
          peakTorque: '340 Nm (360 Nm Overboost) @ 2,000 rpm',
          passingPunch: { en: 'Explosive Mid-Range Surge', de: 'Sehr druckvoller Durchzug', ru: 'Взрывной подхват в середине' },
          realWorldFuel: '8.4–9.8 L/100km',
          tankRange: '62 L · ~680 km',
          euroNorm: 'Euro 5 / 6',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 7.4,
            badges: { en: ['Timing Chain', 'Watch LSPI / Oil'], de: ['Steuerkette', 'LSPI-Öl beachten'], ru: ['Цепь ГРМ', 'Контроль LSPI'] },
            specBreakdown: {
              engineCode: 'R9DA / R9DB / R9DC (2.0L EcoBoost)',
              displacement: '1,999 cc',
              cylinders: '4 / 16V',
              output: '184 kW / 250 PS',
              fuelTiming: { en: 'Petrol · Timing Chain', de: 'Benzin · Steuerkette', ru: 'Бензин · Цепь ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Robust 2.0L EcoBoost Block — Strict LSPI-Safe Oil Intervals Crucial',
                strengths: [
                  'Closed-deck-style sturdy block with timing chain handles spirited stock driving well.',
                  'Far fewer head-gasket issues than the 2.3L Focus RS unit.'
                ],
                watchouts: [
                  'Low-speed pre-ignition (LSPI) can crack piston ringlands if lugged in 5th/6th gear below 2,500 rpm.',
                  'Intake valves build carbon deposits over 100,000 km; intercooler heat-soaks quickly in summer.'
                ],
                beforeYouBuy: [
                  'Check cold-start smoothness, exhaust smoke under load, and coolant expansion tank clarity.',
                  'Verify API SP / Ford WSS-M2C948-B or 5W-30 LSPI-compliant oil invoices every 10,000–15,000 km.',
                  'Inspect turbo boost pipes and sound symposer hose for oil film or leaks.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '45,000 km', action: 'Replace spark plugs (check gap) & brake fluid flush', cost: '€210–€320', ifIgnored: 'Misfires under high boost', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '75,000 km', action: 'Rear engine mount (RMM) & front suspension drop links', cost: '€260–€420', ifIgnored: 'Wheel hop & shifter bang on launches', damageCost: '€600–€950' },
                  { tier: 'orange', km: '100,000 km', action: 'Intake valve walnut blasting & MMT6 gear oil change', cost: '€520–€780', ifIgnored: 'Rough idle & power loss', damageCost: '€1,100–€1,600' },
                  { tier: 'orange', km: '130,000 km', action: 'Clutch + dual-mass flywheel replacement (if slipping)', cost: '€1,300–€1,850', ifIgnored: 'Slipping clutch & gearbox input vibration', damageCost: '€2,100–€2,900' },
                  { tier: 'red', km: '160,000 km', action: 'High-pressure fuel pump cam follower & injector check', cost: '€480–€890', ifIgnored: 'Fuel starvation & lean knock risk', damageCost: '€2,500–€4,200' },
                  { tier: 'red', km: '200,000 km', action: 'Turbocharger wear check, timing chain tensioner & coolant hoses', cost: '€1,200–€1,950', ifIgnored: 'Boost loss or coolant overheat failure', damageCost: '€3,800–€6,000' }
                ]
              },
              de: {
                headline: 'Robuster 2.0L-EcoBoost — LSPI-sicheres Öl und kurze Intervalle entscheidend',
                strengths: [
                  'Standfester Reihenvierzylinder mit langlebiger Steuerkette für sportliche Serienleistung.',
                  'Deutlich weniger Kopfdichtungs-Probleme als der 2.3L im Focus RS.'
                ],
                watchouts: [
                  'Untertouriges Vollgas (LSPI) unter 2.500 U/min kann Kolbenstege schädigen.',
                  'Einlassventile verkoken über 100.000 km; Serien-Ladeluftkühler baut im Sommer schnell Hitze auf.'
                ],
                beforeYouBuy: [
                  'Kaltstart, Rauch unter Last und klaren Kühlmittelstand im Ausgleichsbehälter prüfen.',
                  'Ölwechsel-Belege alle 10.000–15.000 km mit LSPI-freigegebenem Öl kontrollieren.',
                  'Ladeluftschläuche und Sound-Symposer auf Ölnebel oder Risse prüfen.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '45.000 km', action: 'Zündkerzen prüfen/wechseln & Bremsflüssigkeit spülen', cost: '€210–€320', ifIgnored: 'Zündaussetzer unter vollem Ladedruck', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '75.000 km', action: 'Drehmomentstütze (Motorlager) & Koppelstangen vorn', cost: '€260–€420', ifIgnored: 'Starkes Stempeln und Schlagen beim Anfahren', damageCost: '€600–€950' },
                  { tier: 'orange', km: '100.000 km', action: 'Einlassventile reinigen (Walnuss) & MMT6-Getriebeöl', cost: '€520–€780', ifIgnored: 'Unrunder Leerlauf und Leistungsverlust', damageCost: '€1.100–€1.600' },
                  { tier: 'orange', km: '130.000 km', action: 'Kupplung + Zweimassenschwungrad erneuern', cost: '€1.300–€1.850', ifIgnored: 'Rutschen und Vibrationen im Antriebsstrang', damageCost: '€2.100–€2.900' },
                  { tier: 'red', km: '160.000 km', action: 'Hochdruckpumpe & Einspritzdüsen prüfen lassen', cost: '€480–€890', ifIgnored: 'Magerlauf-Risiko unter Volllast', damageCost: '€2.500–€4.200' },
                  { tier: 'red', km: '200.000 km', action: 'Turbolader-Spiel, Kettenspanner & Kühlerschläuche prüfen', cost: '€1.200–€1.950', ifIgnored: 'Ladedruckverlust oder Kühlwasser-Überhitzung', damageCost: '€3.800–€6.000' }
                ]
              },
              ru: {
                headline: 'Крепкий 2.0L EcoBoost — критичны короткие интервалы замены масла против LSPI',
                strengths: [
                  'Надёжный рядный турбомотор с долговечной цепью ГРМ.',
                  'Значительно меньше проблем с прокладкой ГБЦ, чем у 2.3L Focus RS.'
                ],
                watchouts: [
                  'Разгон внатяг до 2500 об/мин вызывает LSPI с риском трещин перегородок поршней.',
                  'Нагар на впускных клапанах к 100 тыс. км и слабый штатный интеркулер в жару.'
                ],
                beforeYouBuy: [
                  'Проверьте ровный холодный пуск, отсутствие дыма под нагрузкой и чистоту антифриза.',
                  'Изучите чеки на замену масла каждые 10–15 тыс. км с допуском против LSPI.',
                  'Осмотрите пайпы наддува и трубку симпозера на запотевание маслом.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '45 000 км', action: 'Замена свечей зажигания и тормозной жидкости', cost: '€210–€320', ifIgnored: 'Пропуски зажигания под полным бустом', damageCost: '€450–€800' },
                  { tier: 'yellow', km: '75 000 км', action: 'Нижняя опора двигателя и стойки стабилизатора', cost: '€260–€420', ifIgnored: 'Удары мотора и прыжки колёс на старте', damageCost: '€600–€950' },
                  { tier: 'orange', km: '100 000 км', action: 'Чистка впускных клапанов орехом и масло МКПП MMT6', cost: '€520–€780', ifIgnored: 'Неровный холостой ход и потеря мощности', damageCost: '€1 100–€1 600' },
                  { tier: 'orange', km: '130 000 км', action: 'Комплект сцепления и двухмассовый маховик', cost: '€1 300–€1 850', ifIgnored: 'Пробуксовка и вибрации трансмиссии', damageCost: '€2 100–€2 900' },
                  { tier: 'red', km: '160 000 км', action: 'Проверка ТНВД и топливных форсунок', cost: '€480–€890', ifIgnored: 'Риск бедной смеси и детонации', damageCost: '€2 500–€4 200' },
                  { tier: 'red', km: '200 000 км', action: 'Ревизия турбины, натяжителя цепи и патрубков', cost: '€1 200–€1 950', ifIgnored: 'Потеря наддува или перегрев', damageCost: '€3 800–€6 000' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust MMT6', '6-Speed Manual'], de: ['Robuste MMT6', '6-Gang-Schalter'], ru: ['Крепкая MMT6', '6-ст. МКПП'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Galvanized Shell', 'Firm Sport Bushes'], de: ['Verzinkte Basis', 'Sport-Fahrwerkslager'], ru: ['Оцинкованный кузов', 'Жёсткие сайлентблоки'] } },
          electronicsReliability: { score: 7.5, badges: { en: ['Solid Bus', 'SYNC 1/2/3'], de: ['Stabiles Bordnetz', 'SYNC 1/2/3'], ru: ['Надёжная сеть', 'SYNC 1/2/3'] } },
          rideNoiseComfort: { score: 5.8, badges: { en: ['Firm ST Dampers', '~71 dB Cabin'], de: ['Straffes Fahrwerk', '~71 dB Pegel'], ru: ['Жёсткие стойки', '~71 дБ шум'] } },
          interiorQualityFeatures: { score: 7.2, badges: { en: ['Recaro Seats', 'Gauge Pod'], de: ['Recaro-Sitze', 'Zusatzanzeigen'], ru: ['Кресла Recaro', 'Приборы ST'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.4 m Circle', 'Thick C-Pillars'], de: ['11,4 m Wendekreis', 'Breite C-Säulen'], ru: ['Разворот 11,4 м', 'Широкие стойки'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'Sport ESP'], de: ['5★ Euro NCAP', 'Sport-ESP'], ru: ['5★ Euro NCAP', 'Спорт ESP'] } },
          passengerSpaceErgonomics: { score: 6.6, badges: { en: ['5-Door Access', 'Recaro Bulky'], de: ['5-Türer-Zugang', 'Dicke Lehnen'], ru: ['5 дверей', 'Плотные кресла'] } },
          interiorBootSpace: { score: 5.7, badges: { en: ['316 L Boot', '1,101 L Folded'], de: ['316 L Kofferraum', '1.101 L geklappt'], ru: ['Багажник 316 л', '1 101 л слож.'] } },
          payloadTowing: { score: 2.7, badges: { en: ['465 kg Payload', '0 kg Towing'], de: ['465 kg Zuladung', '0 kg Anhängelast'], ru: ['465 кг нагрузка', '0 кг прицеп'] } },
          accelerationOvertaking: { score: 8.9, badges: { en: ['6.5s 0–100', '248 km/h Top'], de: ['6,5s 0–100', '248 km/h Spitze'], ru: ['6,5с до 100', '248 км/ч'] } },
          midRangeTorquePassing: { score: 8.2, badges: { en: ['340 Nm (360 OB)', 'Strong Surge'], de: ['340 Nm (360 OB)', 'Starker Druck'], ru: ['340 Н·м (360 OB)', 'Мощный подхват'] } },
          handlingAgility: { score: 8.6, badges: { en: ['Lively Rear Axle', 'Quick Steering'], de: ['Agiles Heck', 'Direkte Lenkung'], ru: ['Живой зад', 'Острый руль'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['~34.8 m Stop', 'ST Large Discs'], de: ['~34,8 m Bremsweg', 'Große ST-Bremse'], ru: ['~34,8 м стоп', 'Тормоза ST'] } },
          efficiencyFuel: { score: 4.5, badges: { en: ['8.4–9.8 L/100km', '62 L · ~680 km'], de: ['8,4–9,8 L/100km', '62 L · ~680 km'], ru: ['8,4–9,8 л/100 км', '62 л · ~680 км'] } },
          taxInsuranceNorm: { score: 5.5, badges: { en: ['Euro 5/6 · 250 HP', 'Hot-Hatch Tier'], de: ['Euro 5/6 · 250 PS', 'Sportler-Tarif'], ru: ['Euro 5/6 · 250 л.с.', 'Спорт-тариф'] } },
          maintenanceRepairCosts: {
            score: 7.3,
            badges: { en: ['Timing Chain', '18" Sport Tyres'], de: ['Steuerkette', '18"-Sportreifen'], ru: ['Цепь ГРМ', 'Шины 18"'] },
            repairGuide: {
              routine: [
                { when: { en: '45,000 km / 3 yrs', de: '45.000 km / 3 Jahre', ru: '45 000 км / 3 года' }, action: { en: 'Iridium spark plugs & brake fluid flush', de: 'Iridium-Zündkerzen & Bremsflüssigkeitswechsel', ru: 'Иридиевые свечи и замена тормозной жидкости' }, cost: '€210–€320' },
                { when: { en: '100,000 km', de: '100.000 km', ru: '100 000 км' }, action: { en: 'MMT6 manual gearbox oil & coolant flush', de: 'MMT6-Getriebeöl- & Kühlmittelwechsel', ru: 'Замена масла МКПП MMT6 и антифриза' }, cost: '€240–€360' }
              ],
              critical: [
                { when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' }, action: { en: 'Rear motor mount tear & boost solenoid / hose leak', de: 'Drehmomentstütze gerissen & Ladedruckschlauch undicht', ru: 'Разрыв нижней опоры и утечки патрубков наддува' }, cost: '€260–€520', risk: { en: 'Severe wheel hop, missed gears & erratic boost', de: 'Starkes Stempeln und Ladedruckverlust', ru: 'Удары при разгоне и потеря наддува' }, damage: '€900–€1,500' },
                { when: { en: 'Remapped / lugged', de: 'Tuning / untertourig', ru: 'Чип / езда внатяг' }, action: { en: 'LSPI piston ringland damage check (compression test)', de: 'LSPI-Kolbenstegschaden prüfen (Kompressionstest)', ru: 'Проверка компрессии на трещины перегородок поршней' }, cost: '€1,800–€3,200', risk: { en: 'Heavy oil consumption, misfire & loss of cylinder', de: 'Hoher Ölverbrauch und kapitaler Motorschaden', ru: 'Жор масла и капитальный ремонт мотора' }, damage: '€4,200–€6,500' }
              ]
            }
          },
          depreciationResale: { score: 8.5, badges: { en: ['Strong Demand', 'Fair Floor'], de: ['Hohe Nachfrage', 'Stabiler Wert'], ru: ['Высокий спрос', 'Хороший остаток'] } }
        }
      },
      {
        id: '2.0-tdci-st',
        defaultGearboxId: '6-mt-mmt6',
        gearboxes: [
          { id: '6-mt-mmt6', isDefault: true },
          {
            id: 'powershift-6wet',
            estUsedPrice: '€14,900',
            specOverrides: {
              sprint0100: '7.7 s',
              topSpeed: '217 km/h',
              realWorldFuel: '5.5–6.3 L/100km'
            },
            subStatDeltas: {
              accelerationOvertaking: { score: 6.9, badges: { en: ['7.7s 0–100', '217 km/h Top'], de: ['7,7s 0–100', '217 km/h Spitze'], ru: ['7,7с до 100', '217 км/ч'] } },
              efficiencyFuel: { score: 7.7, badges: { en: ['5.5–6.3 L/100km', '60 L · ~1,010 km'], de: ['5,5–6,3 L/100km', '60 L · ~1.010 km'], ru: ['5,5–6,3 л/100 км', '60 л · ~1 010 км'] } }
            }
          }
        ],
        buyerFitGroup: 'st-diesel',
        dossierGroup: 'st-chassis',
        fuelType: 'diesel',
        hp: 185,
        drivetrain: 'FWD',
        engineBadge: '2.0L TDCi • 185 HP',
        engineSubLabel: {
          en: '2.0L Turbo Diesel (11/2014–02/2018) • 6-MT / DCT • 400 Nm',
          de: '2.0L Turbodiesel (11/2014–02/2018) • 6-Gang / DCT • 400 Nm',
          ru: '2.0L Турбодизель (11/2014–02/2018) • 6-МКПП / DCT • 400 Н·м'
        },
        originalMsrp: { en: '€30,400 New', de: '30.400 € Neu', ru: '€30 400 новый' },
        estUsedPrice: '€13,900',
        perkLabel: { en: '400 Nm Torque • 5.7 L Economy • Euro 6', de: '400 Nm Durchzug • 5,7 L Verbrauch • Euro 6', ru: '400 Н·м • 5,7 л/100 км • Euro 6' },
        remarkablePositives: {
          en: [
            'Strong 400 Nm diesel torque for effortless highway passing',
            'Low real-world 5.3–6.1 L/100km fuel consumption',
            'Full ST suspension, quick steering, and Recaro seats',
            'Euro 6 emissions standard with durable 2.0 TDCi block',
            'Optional 6-speed wet PowerShift cuts sprint to 7.7 s'
          ],
          de: [
            'Kräftige 400 Nm Drehmoment für müheloses Überholen',
            'Sparsame 5,3–6,1 L/100km im echten Alltagsbetrieb',
            'Volles ST-Fahrwerk, direkte Lenkung und Recaro-Sitze',
            'Saubere Euro-6-Einstufung und robuster 2.0-TDCi-Block',
            'Optionales Nass-PowerShift sprintet in flotten 7,7 s'
          ],
          ru: [
            'Мощные 400 Н·м для лёгких обгонов на трассе',
            'Реальный расход всего 5,3–6,1 л/100 км',
            'Полноценное шасси ST, острая рейка и кресла Recaro',
            'Стандарт Euro 6 и выносливый блок 2.0 TDCi',
            'Опциональный мокрый PowerShift едет 0–100 за 7,7 с'
          ]
        },
        notableNegatives: {
          en: [
            'Short city trips quickly clog DPF and EGR valve',
            'Lacks the rev range and exhaust note of petrol ST',
            'Firm sport suspension feels stiff on broken tarmac',
            'Modest 316 L boot and zero approved towing load',
            'Timing belt + water pump due at 200,000 km / 10 yrs'
          ],
          de: [
            'Reine Kurzstrecken setzen DPF und AGR-Ventil rasch zu',
            'Weniger Drehfreude und Sportklang als beim Benziner',
            'Straffes ST-Fahrwerk poltert auf schlechtem Asphalt',
            'Kleiner 316-L-Kofferraum und null kg Anhängelast',
            'Zahnriemen mit Wasserpumpe bei 200.000 km / 10 Jahren'
          ],
          ru: [
            'Короткие поездки быстро забивают DPF и клапан EGR',
            'Меньше азарта и звука, чем у бензинового ST',
            'Жёсткая подвеска ощутима на плохом асфальте',
            'Багажник всего 316 л и запрет на буксировку',
            'Замена ремня ГРМ с помпой к 200 тыс. км / 10 годам'
          ]
        },
        specOverrides: {
          engineName: { en: '2.0L TDCi Duratorq (T9DA)', de: '2.0L TDCi Duratorq (T9DA)', ru: '2.0L TDCi Duratorq (T9DA)' },
          forcedInduction: '@turbo',
          injection: '@commonRail',
          timingDrive: '@belt',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          towingBraked: '0 kg',
          sprint0100: '8.1 s',
          topSpeed: '217 km/h',
          peakTorque: '400 Nm @ 2,000 rpm',
          passingPunch: { en: 'Effortless Autobahn Pull', de: 'Souveräner Autobahn-Durchzug', ru: 'Уверенная тяга на трассе' },
          realWorldFuel: '5.3–6.1 L/100km',
          tankRange: '60 L · ~1,050 km',
          euroNorm: 'Euro 6',
          taxInsurance: '@tierModHigh',
          serviceWear: '@tierMod'
        },
        subStats: {
          powertrainDurability: {
            score: 8.1,
            badges: { en: ['Robust 2.0 TDCi', '200k Belt'], de: ['Robuster TDCi', '200k Zahnriemen'], ru: ['Крепкий TDCi', 'Ремень 200к'] },
            specBreakdown: {
              engineCode: 'T9DA (2.0L TDCi 185)',
              displacement: '1,997 cc',
              cylinders: '4 / 16V',
              output: '136 kW / 185 PS',
              fuelTiming: { en: 'Diesel · Timing Belt', de: 'Diesel · Zahnriemen', ru: 'Дизель · Ремень ГРМ' }
            },
            dossier: {
              en: {
                headline: 'Proven DW10-Derived 2.0 TDCi — Built for High-Mileage Autobahn Duty',
                strengths: [
                  'Iron-block architecture regularly exceeds 300,000 km with timely oil changes.',
                  'Zero wet-belt or early-timing-chain failures; clean Euro 6 emissions without early AdBlue issues.'
                ],
                watchouts: [
                  'DPF differential pressure sensors and EGR coolers suffer on short-trip city-only cars.',
                  'PowerShift wet dual-clutch (optional from 10/2015) demands strict 60,000 km oil changes.'
                ],
                beforeYouBuy: [
                  'Check timing belt replacement age (10 yrs / 200,000 km) and DPF soot load via test drive.',
                  'Inspect injector copper-seal bases for black tar residue ("black death") and diesel smell.',
                  'Verify warm-start smoothness and clean idle without DMF rattle.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '60,000 km', action: 'Fuel filter replacement & PowerShift oil (if equipped)', cost: '€320–€480', ifIgnored: 'Injector wear or DCT judder', damageCost: '€1,400–€2,600' },
                  { tier: 'yellow', km: '100,000 km', action: 'DPF pressure hoses & glow plug inspection', cost: '€240–€410', ifIgnored: 'Failed regeneration & limp mode', damageCost: '€900–€1,600' },
                  { tier: 'orange', km: '150,000 km', action: 'Timing belt kit + water pump (or at 10 yrs)', cost: '€650–€950', ifIgnored: 'Snapped belt destroys valvetrain', damageCost: '€3,500–€5,500' },
                  { tier: 'orange', km: '170,000 km', action: 'Dual-mass flywheel + clutch kit (manual)', cost: '€1,300–€1,850', ifIgnored: 'Transmission vibration & slipping', damageCost: '€2,100–€2,900' },
                  { tier: 'red', km: '200,000 km', action: 'DPF professional cleaning / replacement & EGR valve', cost: '€650–€1,350', ifIgnored: 'High backpressure damages turbocharger', damageCost: '€2,200–€3,600' },
                  { tier: 'red', km: '240,000 km', action: 'Delphi/Bosch injector overhaul & turbo actuator check', cost: '€950–€1,750', ifIgnored: 'Smoky running or uneven fueling', damageCost: '€2,500–€4,200' }
                ]
              },
              de: {
                headline: 'Bewährter 2.0L TDCi — gebaut für lange Autobahn-Etappen',
                strengths: [
                  'Standfester Graugussblock erreicht bei guter Pflege regelmäßig über 300.000 km.',
                  'Trockener Zahnriemen ohne Steuerketten-Risiko; Euro 6 ohne frühe AdBlue-Probleme.'
                ],
                watchouts: [
                  'Kurzstrecken-Nutzung setzt DPF-Differenzdrucksensor und AGR-Kühler zu.',
                  'Optionales PowerShift-DKG (ab 10/2015) verlangt strikte 60.000-km-Ölwechsel.'
                ],
                beforeYouBuy: [
                  'Alter des Zahnriemens (10 Jahre / 200.000 km) und sauberen Lauf unter Last prüfen.',
                  'Injektorschächte auf Dieselgeruch oder schwarze Verkokungsspuren absuchen.',
                  'Im Stand auf Klappern des Zweimassenschwungrads achten.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '60.000 km', action: 'Kraftstofffilter & PowerShift-Ölwechsel (falls Automatik)', cost: '€320–€480', ifIgnored: 'Düsenverschleiß oder DKG-Ruckeln', damageCost: '€1.400–€2.600' },
                  { tier: 'yellow', km: '100.000 km', action: 'DPF-Sensorleitungen & Glühkerzen prüfen', cost: '€240–€410', ifIgnored: 'Abgebrochene Regeneration & Notlauf', damageCost: '€900–€1.600' },
                  { tier: 'orange', km: '150.000 km', action: 'Zahnriemensatz + Wasserpumpe (spätestens 10 Jahre)', cost: '€650–€950', ifIgnored: 'Riemenriss führt zu kapitalem Motorschaden', damageCost: '€3.500–€5.500' },
                  { tier: 'orange', km: '170.000 km', action: 'Kupplung + Zweimassenschwungrad (Schalter)', cost: '€1.300–€1.850', ifIgnored: 'Vibrationen und rutschende Kupplung', damageCost: '€2.100–€2.900' },
                  { tier: 'red', km: '200.000 km', action: 'DPF-Reinigung/-Tausch & AGR-Ventil prüfen', cost: '€650–€1.350', ifIgnored: 'Abgasgegendruck schädigt Turbolader', damageCost: '€2.200–€3.600' },
                  { tier: 'red', km: '240.000 km', action: 'Injektoren prüfen/überholen & Turbo-Steller', cost: '€950–€1.750', ifIgnored: 'Rußbildung und unrunder Motorlauf', damageCost: '€2.500–€4.200' }
                ]
              },
              ru: {
                headline: 'Проверенный 2.0L TDCi — создан для больших трассовых пробегов',
                strengths: [
                  'Чугунный блок при своевременном ТО спокойно проходит свыше 300 тыс. км.',
                  'Надёжный сухой ремень ГРМ без растяжения цепей; Euro 6 без ранних проблем с AdBlue.'
                ],
                watchouts: [
                  'Короткие поездки быстро выводят из строя датчик DPF и охладитель EGR.',
                  'Опциональный мокрый PowerShift (с 10/2015) требует замены масла строго раз в 60 тыс. км.'
                ],
                beforeYouBuy: [
                  'Проверьте возраст ремня ГРМ (10 лет / 200 тыс. км) и отсутствие ошибок по сажевому фильтру.',
                  'Осмотрите колодцы форсунок на нагар и запах солярки.',
                  'Прислушайтесь к стуку двухмассового маховика на холостых и при глушении.'
                ],
                highMileage: [
                  { tier: 'yellow', km: '60 000 км', action: 'Топливный фильтр и масло PowerShift (для АКПП)', cost: '€320–€480', ifIgnored: 'Износ форсунок или рывки робота', damageCost: '€1 400–€2 600' },
                  { tier: 'yellow', km: '100 000 км', action: 'Трубки датчика DPF и свечи накала', cost: '€240–€410', ifIgnored: 'Срыв прожига и аварийный режим', damageCost: '€900–€1 600' },
                  { tier: 'orange', km: '150 000 км', action: 'Комплект ремня ГРМ + помпа (или раз в 10 лет)', cost: '€650–€950', ifIgnored: 'Обрыв ремня и встреча клапанов', damageCost: '€3 500–€5 500' },
                  { tier: 'orange', km: '170 000 км', action: 'Сцепление и двухмассовый маховик (МКПП)', cost: '€1 300–€1 850', ifIgnored: 'Вибрации и пробуксовка', damageCost: '€2 100–€2 900' },
                  { tier: 'red', km: '200 000 км', action: 'Чистка/замена сажевого фильтра и клапан EGR', cost: '€650–€1 350', ifIgnored: 'Противодавление убивает турбину', damageCost: '€2 200–€3 600' },
                  { tier: 'red', km: '240 000 км', action: 'Проверка/ремонт форсунок и актуатора турбины', cost: '€950–€1 750', ifIgnored: 'Дымность и перелив топлива', damageCost: '€2 500–€4 200' }
                ]
              }
            }
          },
          transmissionDriveline: { score: 8.1, badges: { en: ['Robust MMT6', '6-Speed Manual'], de: ['Robuste MMT6', '6-Gang-Schalter'], ru: ['Крепкая MMT6', '6-ст. МКПП'] } },
          buildQualityRust: { score: 7.4, badges: { en: ['Galvanized Shell', 'Firm Sport Bushes'], de: ['Verzinkte Basis', 'Sport-Fahrwerkslager'], ru: ['Оцинкованный кузов', 'Жёсткие сайлентблоки'] } },
          electronicsReliability: { score: 7.4, badges: { en: ['Solid Bus', 'SYNC 2/3'], de: ['Stabiles Bordnetz', 'SYNC 2/3'], ru: ['Надёжная сеть', 'SYNC 2/3'] } },
          rideNoiseComfort: { score: 5.9, badges: { en: ['Firm ST Dampers', 'Diesel Clatter'], de: ['Straffes Fahrwerk', 'Diesel-Klang'], ru: ['Жёсткие стойки', 'Дизельный фон'] } },
          interiorQualityFeatures: { score: 7.2, badges: { en: ['Recaro Seats', 'Gauge Pod'], de: ['Recaro-Sitze', 'Zusatzanzeigen'], ru: ['Кресла Recaro', 'Приборы ST'] } },
          visibilityManeuverability: { score: 6.4, badges: { en: ['11.4 m Circle', 'Thick C-Pillars'], de: ['11,4 m Wendekreis', 'Breite C-Säulen'], ru: ['Разворот 11,4 м', 'Широкие стойки'] } },
          safetyProtection: { score: 8.2, badges: { en: ['5★ Euro NCAP', 'Sport ESP'], de: ['5★ Euro NCAP', 'Sport-ESP'], ru: ['5★ Euro NCAP', 'Спорт ESP'] } },
          passengerSpaceErgonomics: { score: 6.6, badges: { en: ['5-Door Access', 'Recaro Bulky'], de: ['5-Türer-Zugang', 'Dicke Lehnen'], ru: ['5 дверей', 'Плотные кресла'] } },
          interiorBootSpace: { score: 5.7, badges: { en: ['316 L Boot', '1,101 L Folded'], de: ['316 L Kofferraum', '1.101 L geklappt'], ru: ['Багажник 316 л', '1 101 л слож.'] } },
          payloadTowing: { score: 2.7, badges: { en: ['465 kg Payload', '0 kg Towing'], de: ['465 kg Zuladung', '0 kg Anhängelast'], ru: ['465 кг нагрузка', '0 кг прицеп'] } },
          accelerationOvertaking: { score: 7.5, badges: { en: ['8.1s 0–100', '217 km/h Top'], de: ['8,1s 0–100', '217 km/h Spitze'], ru: ['8,1с до 100', '217 км/ч'] } },
          midRangeTorquePassing: { score: 9.2, badges: { en: ['400 Nm @ 2,000', 'Effortless Pull'], de: ['400 Nm @ 2.000', 'Starker Durchzug'], ru: ['400 Н·м @ 2 000', 'Лёгкий обгон'] } },
          handlingAgility: { score: 8.2, badges: { en: ['ST Chassis', 'Heavier Nose'], de: ['ST-Fahrwerk', 'Schwerere Front'], ru: ['Шасси ST', 'Тяжелее нос'] } },
          brakingPerformance: { score: 8.9, badges: { en: ['~35.0 m Stop', 'ST Large Discs'], de: ['~35,0 m Bremsweg', 'Große ST-Bremse'], ru: ['~35,0 м стоп', 'Тормоза ST'] } },
          efficiencyFuel: { score: 7.9, badges: { en: ['5.3–6.1 L/100km', '60 L · ~1,050 km'], de: ['5,3–6,1 L/100km', '60 L · ~1.050 km'], ru: ['5,3–6,1 л/100 км', '60 л · ~1 050 км'] } },
          taxInsuranceNorm: { score: 5.1, badges: { en: ['Euro 6 · Diesel', 'Higher Tax'], de: ['Euro 6 · Diesel', 'Höhere Steuer'], ru: ['Euro 6 · Дизель', 'Выше налог'] } },
          maintenanceRepairCosts: {
            score: 7.6,
            badges: { en: ['200k Timing Belt', 'DPF / DMF Wear'], de: ['200k Zahnriemen', 'DPF / ZMS'], ru: ['Ремень 200к', 'DPF / ДММ'] },
            repairGuide: {
              routine: [
                { when: { en: '200,000 km / 10 yrs', de: '200.000 km / 10 Jahre', ru: '200 000 км / 10 лет' }, action: { en: 'Timing belt kit + water pump replacement', de: 'Zahnriemensatz inkl. Wasserpumpe wechseln', ru: 'Замена комплекта ремня ГРМ и водяной помпы' }, cost: '€650–€950' },
                { when: { en: '60,000 km / 3 yrs', de: '60.000 km / 3 Jahre', ru: '60 000 км / 3 года' }, action: { en: 'Diesel fuel filter & coolant check', de: 'Kraftstofffilter & Kühlmittel prüfen', ru: 'Топливный фильтр и проверка антифриза' }, cost: '€140–€220' }
              ],
              critical: [
                { when: { en: '120,000–200,000 km', de: '120.000–200.000 km', ru: '120–200 тыс. км' }, action: { en: 'DPF differential sensor, EGR cooler & soot load', de: 'DPF-Differenzdrucksensor, AGR-Kühler & Beladung', ru: 'Датчик давления DPF, охладитель EGR и зола' }, cost: '€480–€1,250', risk: { en: 'Limp mode, failed regeneration & turbo backpressure', de: 'Notlauf und hoher Abgasgegendruck', ru: 'Аварийный режим и перегрузка турбины' }, damage: '€2,100–€3,500' },
                { when: { en: '140,000–190,000 km', de: '140.000–190.000 km', ru: '140–190 тыс. км' }, action: { en: 'Dual-mass flywheel rattle & injector copper seals', de: 'Zweimassenschwungrad & Injektor-Kupferdichtringe', ru: 'Двухмассовый маховик и шайбы форсунок' }, cost: '€1,300–€1,900', risk: { en: 'Gearbox vibration or black carbon buildup in bay', de: 'Vibrationen im Antrieb oder Verkokung am Kopf', ru: 'Вибрации КПП или закоксовка форсунок' }, damage: '€2,400–€3,800' }
              ]
            }
          },
          depreciationResale: { score: 8.3, badges: { en: ['Niche ST Diesel', 'Good Value Floor'], de: ['Seltener ST Diesel', 'Wertstabil'], ru: ['Редкий ST дизель', 'Держит цену'] } }
        }
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  paints: [
    { name: 'Tangerine Scream Metallic', code: 'H8', hex: '#d98a1c', glow: 'rgba(217, 138, 28, 0.28)', isDefault: true },
    { name: 'Frozen White', code: '7V', hex: '#f2f4f7', glow: 'rgba(242, 244, 247, 0.18)' },
    { name: 'Panther Black Metallic', code: 'G1', hex: '#181a1f', glow: 'rgba(56, 64, 78, 0.18)' },
    { name: 'Performance Blue Metallic', code: '6D', hex: '#1754a4', glow: 'rgba(23, 84, 164, 0.24)' },
    { name: 'Stealth Grey', code: 'G3', hex: '#6c757d', glow: 'rgba(108, 117, 125, 0.20)' },
    { name: 'Race Red', code: 'PQ', hex: '#c81d25', glow: 'rgba(200, 29, 37, 0.22)' },
    { name: 'Magnetic Grey Metallic', code: 'J7', hex: '#4a4f55', glow: 'rgba(74, 79, 85, 0.18)' }
  ],
  engineDates: {
    '2.0-ecoboost-st': '07/2012–02/2018',
    '2.0-tdci-st': '11/2014–02/2018'
  },
  inDepth: {
    defaultEngineId: '2.0-ecoboost-st',
    defaultGroupKey: 'petrol-turbo',
    verdict: {
      en: 'The 2012–2018 Ford Focus ST (DYB) is one of the best **value-per-thrill hot hatches** of its generation, pairing Recaro sports seats, razor-sharp variable steering, and a lively rear axle. Choose the **250 HP 2.0 EcoBoost** for authentic hot-hatch punch and tuning headroom, or the **185 HP 2.0 TDCi ST** for effortless 400 Nm motorway cruising at ~5.7 L/100km.\n\nBuyers should accept **noticeable torque steer**, a modest **316 L boot**, and firm damping over broken city roads. Prioritize **facelift 2015+ cars** with revised suspension calibration, SYNC 2/3 infotainment, clean LSPI-compliant oil invoices (petrol), or documented 60,000 km PowerShift services (diesel).',
      de: 'Der Ford Focus ST (DYB, 2012–2018) zählt zu den **preiswertesten Spaßmachern seiner Klasse** — mit Recaro-Sitzen, messerscharfer Lenkung und lebendigem Heck. Der **250 PS starke 2.0 EcoBoost** liefert echten Kompaktsportler-Druck, während der **185-PS-TDCi** mit 400 Nm und rund 5,7 L/100km Vielfahrer begeistert.\n\nAlltagskompromisse bleiben das **Lenkzerren beim Beschleunigen**, der knappe **316-L-Kofferraum** und das straffe Sportfahrwerk. Suche bevorzugt nach **Facelift-Modellen ab 2015** mit verfeinerter Abstimmung, SYNC 2/3 sowie belegten Ölwechseln (LSPI-Schutz beim Benziner bzw. 60.000-km-Getriebeservice beim PowerShift-Diesel).',
      ru: 'Ford Focus ST (DYB, 2012–2018) — один из самых **выгодных по драйву хот-хэтчей** своего времени с креслами Recaro, острой переменной рейкой и живым шасси. **2.0 EcoBoost (250 л.с.)** даёт настоящий спортивный напор, а **2.0 TDCi (185 л.с.)** сочетает 400 Н·м тяги с расходом ~5,7 л/100 км.\n\nИз компромиссов стоит учитывать **силовое подруливание**, скромный **багажник 316 л** и жёсткую подвеску. Оптимальный выбор — **рестайлинг с 2015 года** с обновлённым шасси, SYNC 2/3 и чистой историей замены масла (защита от LSPI на бензине или ТО PowerShift каждые 60 тыс. км на дизеле).'
    },
    engineCosts: {
      '2.0-ecoboost-st': { group: 'petrol-turbo', avgFuelL100: 9.1, fuelPrice: 1.82, tax: 214, ins: 980, service: 520 },
      '2.0-tdci-st': { group: 'diesel-turbo', avgFuelL100: 5.7, fuelPrice: 1.68, tax: 266, ins: 920, service: 490 }
    },
    groups: {
      'petrol-turbo': {
        stats: {
          en: [
            { source: 'TÜV / Owner Data', value: 'Solid Stock Block', note: 'Chain-driven 2.0 EcoBoost ages well with strict LSPI-safe oil changes.' },
            { source: 'Handling Rating', value: 'Top FWD Agility', note: 'Quick steering and lift-off balance rival Megane RS at lower used prices.' },
            { source: 'Running Costs', value: 'Moderate Hot Hatch', note: 'Fuel (8.4–9.8 L/100km) and 18" tyres dominate annual budgets.' }
          ],
          de: [
            { source: 'TÜV / Halterdaten', value: 'Solide Serienbasis', note: 'Ketten-EcoBoost hält bei LSPI-gerechtem Öl und Warmfahren sehr gut.' },
            { source: 'Fahrdynamik', value: 'Top-Agilität', note: 'Direkte Lenkung und agiles Heck auf hohem Niveau zum fairen Preis.' },
            { source: 'Unterhalt', value: 'Sportler-Niveau', note: 'Verbrauch (8,4–9,8 L/100km) und 18"-Reifen bestimmen das Budget.' }
          ],
          ru: [
            { source: 'TÜV / Владельцы', value: 'Крепкий блок', note: 'Цепной EcoBoost надёжен при своевременной замене масла против LSPI.' },
            { source: 'Управляемость', value: 'Лидер по азарту', note: 'Острая рейка и подвижный зад на уровне лучших конкурентов.' },
            { source: 'Расходы', value: 'Умеренный спорт', note: 'Топливо (8,4–9,8 л/100 км) и шины 18" — главные статьи затрат.' }
          ]
        },
        extendedChecks: {
          en: [
            'Check for unauthorized remaps, boost leaks, or worn rear motor mount causing heavy shifter movement.',
            'Inspect 18"/19" alloy rims for kerb damage and uneven front inner shoulder tyre wear.',
            'Verify smooth 2nd/3rd gear synchro engagement during brisk shifts and check Recaro bolster condition.'
          ],
          de: [
            'Auf Tuning-Spuren, Ladedrucklecks oder eine verschlissene Drehmomentstütze achten.',
            '18-/19-Zoll-Felgen auf Bordsteinschäden und Reifen vorn innen auf Sägezahn prüfen.',
            'Synchronringe von 2./3. Gang bei zügigem Schalten testen und Recaro-Wangen begutachten.'
          ],
          ru: [
            'Проверьте следы прошивок, утечки наддува и состояние нижней опоры двигателя.',
            'Осмотрите диски 18"/19" на сколы и внутренний износ передней резины.',
            'Проверьте чёткость включения 2-й и 3-й передач и износ боковин кресел Recaro.'
          ]
        },
        savingsNote: {
          en: 'A stock, well-documented 2015–2018 facelift ST with partial-leather Recaros delivers peak value and lower surprise bills than heavily tuned pre-facelift cars.',
          de: 'Ein unverbasteltes Facelift ab 2015 mit Teilleder-Recaros bietet das beste Verhältnis aus Fahrspaß, Optik und kalkulierbaren Folgekosten.',
          ru: 'Стоковый рестайлинг 2015–2018 с комбинированными креслами Recaro даёт лучший баланс драйва и надёжности.'
        },
        market: {
          supplyDemand: {
            en: 'Healthy European supply; unmodified Tangerine Scream and Performance Blue cars sell fastest.',
            de: 'Gutes Angebot in Deutschland; unverbastelte Tangerine-Scream- und Performance-Blau-Exemplare sind am gefragtesten.',
            ru: 'Хороший выбор на рынке; стоковые авто в цветах Tangerine Scream и Performance Blue уходят быстрее всего.'
          },
          sweetSpot: {
            en: '2015–2018 Facelift ST-2 / Leder-Sport-Paket with SYNC 2/3 & <110,000 km (€13,500–€17,500).',
            de: '2015–2018 Facelift mit Leder-Sport-Paket, SYNC 2/3 & unter 110 Tkm (13.500–17.500 €).',
            ru: 'Рестайлинг 2015–2018, пакет Leder-Sport, SYNC 2/3 и пробег до 110 тыс. км (€13 500–17 500).'
          },
          outlook3to5yr: {
            en: 'Steady residual floor (~€11,000–€13,500) as affordable manual 250 HP hatches thin out.',
            de: 'Stabiler Restwert (ca. 11.000–13.500 €), da bezahlbare 250-PS-Handschalter seltener werden.',
            ru: 'Устойчивый остаток (€11 000–13 500) на фоне ухода доступных 250-сильных механик.'
          }
        },
        watchoutExtra: {
          en: [
            'Check whether the original coolant tank hose and rear engine mount have been upgraded.',
            'Confirm SYNC 3 availability on late-2016+ models for native Apple CarPlay and Android Auto.'
          ],
          de: [
            'Prüfen, ob Ausgleichsbehälter-Schlauch und Drehmomentstütze bereits erneuert wurden.',
            'Ab Ende 2016 auf SYNC 3 achten — bringt Apple CarPlay und Android Auto ab Werk.'
          ],
          ru: [
            'Уточните, менялись ли патрубок расширительного бачка и нижняя опора мотора.',
            'На авто с конца 2016 года ищите SYNC 3 с поддержкой CarPlay и Android Auto.'
          ]
        }
      },
      'diesel-turbo': {
        stats: {
          en: [
            { source: 'Fuel Efficiency', value: '5.3–6.1 L/100km', note: 'Nearly 40% lower fuel spend than the 250 HP petrol ST on long trips.' },
            { source: 'ADAC / Owner Data', value: 'High-Mileage Ready', note: '2.0 TDCi iron block easily passes 250,000 km on regular highway duty.' },
            { source: 'Watch-Out', value: 'PowerShift Service', note: 'Automatic models strictly need 60,000 km wet-clutch oil & filter invoices.' }
          ],
          de: [
            { source: 'Verbrauch', value: '5,3–6,1 L/100km', note: 'Fast 40 % geringere Spritkosten als der 250-PS-Benziner auf Langstrecke.' },
            { source: 'ADAC / Halterdaten', value: 'Langstrecken-Profi', note: 'Robuster 2.0-TDCi-Block schafft bei Autobahnprofil locker 250.000+ km.' },
            { source: 'Prüfpunkt', value: 'PowerShift-Service', note: 'Automatik braucht lückenlose 60.000-km-Belege für Öl- und Filterwechsel.' }
          ],
          ru: [
            { source: 'Экономичность', value: '5,3–6,1 л/100 км', note: 'Почти на 40% ниже затраты на топливо по сравнению с бензиновым ST.' },
            { source: 'ADAC / Владельцы', value: 'Ресурс на трассе', note: 'Чугунный блок 2.0 TDCi спокойно проходит свыше 250 тыс. км.' },
            { source: 'Риск', value: 'Сервис PowerShift', note: 'Для версий с автоматом строго обязательны чеки ТО каждые 60 тыс. км.' }
          ]
        },
        extendedChecks: {
          en: [
            'Demand documented 60,000 km / 3-year PowerShift fluid + filter changes if buying automatic.',
            'Verify clean DPF regeneration behavior and inspect injector seats for diesel weeping.',
            'Check timing belt replacement sticker or invoice (due every 200,000 km or 10 years).'
          ],
          de: [
            'Bei Automatik lückenlose 60.000-km-/3-Jahres-Belege für das PowerShift-Getriebe einfordern.',
            'Saubere DPF-Regeneration prüfen und Injektorschächte auf Diesel-Undichtigkeiten checken.',
            'Zahnriemen-Aufkleber bzw. Rechnung prüfen (spätestens alle 200.000 km oder 10 Jahre).'
          ],
          ru: [
            'При выборе автомата требуйте документы на замену масла PowerShift каждые 60 тыс. км.',
            'Проверьте корректный прожиг DPF и сухость колодцев топливных форсунок.',
            'Уточните замену ремня ГРМ с помпой (регламент 200 тыс. км или 10 лет).'
          ]
        },
        savingsNote: {
          en: 'The manual 2.0 TDCi ST eliminates PowerShift service risk while keeping 400 Nm punch and ~1,050 km tank range.',
          de: 'Als 6-Gang-Handschalter entfällt jedes PowerShift-Risiko bei vollen 400 Nm und rund 1.050 km Reichweite.',
          ru: 'Дизельный ST на 6-ст. механике избавляет от рисков PowerShift и проезжает до 1 050 км на баке.'
        },
        market: {
          supplyDemand: {
            en: 'Smaller supply than petrol ST; popular with commuters wanting Recaro seats and low fuel costs.',
            de: 'Kleineres Angebot als beim Benziner; beliebt bei Pendlern, die Recaro-Sitze und sparsamen Verbrauch suchen.',
            ru: 'Предложение меньше, чем у бензинового ST; ценится водителями с большими пробегами.'
          },
          sweetSpot: {
            en: '2016–2018 2.0 TDCi ST Manual with Leder-Sport-Paket & <130,000 km (€12,500–€16,000).',
            de: '2016–2018 2.0 TDCi ST Schalter mit Leder-Sport-Paket & unter 130 Tkm (12.500–16.000 €).',
            ru: '2016–2018 2.0 TDCi ST на механике, пакет Leder-Sport и до 130 тыс. км (€12 500–16 000).'
          },
          outlook3to5yr: {
            en: 'Steady niche floor (~€9,500–€12,000) supported by Euro 6 status and low fuel burn.',
            de: 'Stabiler Nischenwert (ca. 9.500–12.000 €) dank Euro 6 und geringem Verbrauch.',
            ru: 'Ровная остаточная стоимость (€9 500–12 000) благодаря Euro 6 и экономичности.'
          }
        },
        watchoutExtra: {
          en: [
            'Avoid low-mileage city-only diesel STs prone to DPF soot saturation.',
            'Listen for dual-mass flywheel knocking when turning off the engine.'
          ],
          de: [
            'Kurzstrecken-Diesel mit extrem wenig Kilometern meiden (DPF-Beladungsrisiko).',
            'Beim Abstellen des Motors auf dumpfes Klackern des Zweimassenschwungrads achten.'
          ],
          ru: [
            'Избегайте городских дизелей с малыми пробегами из-за риска забитого сажевого фильтра.',
            'При глушении мотора прислушайтесь к стуку двухмассового маховика.'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: { en: 'EU / DE Trim Levels', de: 'EU / DE Ausstattungslinien', ru: 'Европейские комплектации' },
      sectionHint: {
        en: 'Used-market price gaps reflect comparable mileage and condition',
        de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand',
        ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии'
      },
      faceliftTitle: { en: '2015–2018 Facelift Updates', de: '2015–2018 Facelift-Neuerungen', ru: 'Обновления рестайлинга 2015–2018' },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'st-base',
          tierClass: 'tier-2',
          tier: { en: 'Entry ST', de: 'Basis-ST', ru: 'Базовый ST' },
          name: { en: 'Focus ST (Cloth)', de: 'Focus ST (Stoff)', ru: 'Focus ST (ткань)' },
          delta: { en: '-€1,000 – €1,600', de: '-1.000 – 1.600 €', ru: '-€1 000 – €1 600' },
          isSweetSpot: false,
          summary: {
            en: 'Cloth Recaro seats, 18" ST alloys, manual A/C, and standard halogen headlights.',
            de: 'Stoff-Recaro-Sitze, 18"-ST-Felgen, manuelle Klima und Halogen-Scheinwerfer.',
            ru: 'Тканевые Recaro, диски 18", обычный кондиционер и галогеновые фары.'
          },
          highlights: {
            en: ['Cloth Recaro Sport Seats', '18" Rock Metallic Alloys', 'ST Sport Suspension'],
            de: ['Stoff-Recaro-Sportsitze', '18"-Rock-Metallic-Felgen', 'ST-Sportfahrwerk'],
            ru: ['Тканевые кресла Recaro', 'Диски 18" Rock Metallic', 'Спортподвеска ST']
          }
        },
        {
          id: 'st-leder-sport',
          tierClass: 'tier-6',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'ST Leder-Sport-Paket', de: 'ST Leder-Sport-Paket', ru: 'ST Leder-Sport-Paket' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: {
            en: 'Adds partial-leather heated Recaros, dual-zone climate, Bi-Xenon & keyless start.',
            de: 'Mit Teilleder-Recaros (beheizt), 2-Zonen-Klimaautomatik, Bi-Xenon & Keyless.',
            ru: 'Добавляет комбинированные Recaro с подогревом, 2-зонный климат и биксенон.'
          },
          highlights: {
            en: ['Partial-Leather Heated Recaro', 'Dual-Zone Climate Control', 'Adaptive Bi-Xenon Lights'],
            de: ['Teilleder-Recaro beheizt', '2-Zonen-Klimaautomatik', 'Bi-Xenon-Kurvenlicht'],
            ru: ['Recaro (комби + подогрев)', '2-зонный климат-контроль', 'Адаптивный биксенон']
          }
        },
        {
          id: 'st-leder-exklusiv',
          tierClass: 'tier-9',
          tier: { en: 'Top Spec', de: 'Top-Ausstattung', ru: 'Топ-версия' },
          name: { en: 'ST Leder-Exklusiv-Paket', de: 'ST Leder-Exklusiv-Paket', ru: 'ST Leder-Exklusiv-Paket' },
          delta: { en: '+€900 – €1,500', de: '+900 – 1.500 €', ru: '+€900 – €1 500' },
          isSweetSpot: false,
          summary: {
            en: 'Full-leather power Recaro seats, illuminated sill plates & full Winter/Tech packs.',
            de: 'Vollleder-Recaros (elektrisch), beleuchtete Einstiegsleisten & Komfortpakete.',
            ru: 'Кожаные кресла Recaro с электроприводом, подсветка порогов и зимний пакет.'
          },
          highlights: {
            en: ['Full-Leather Power Recaros', 'Rear Camera & Park Assist', 'Heated Wheel & Windscreen'],
            de: ['Vollleder-Recaros elektrisch', 'Kamera & Parkpilot', 'Lenkrad- & Frontscheibenheizung'],
            ru: ['Кожаные Recaro с приводом', 'Камера и парктроники', 'Подогрев руля и лобового']
          }
        }
      ],
      matrix: [
        { feature: { en: 'Recaro Sport Front Seats & 18" Alloys', de: 'Recaro-Sportsitze & 18"-ST-Felgen', ru: 'Кресла Recaro и диски 18" ST' }, vals: ['std', 'std', 'std'] },
        { feature: { en: 'Partial-Leather Heated Recaros', de: 'Teilleder-Recaros beheizt', ru: 'Комбинированные Recaro с подогревом' }, vals: ['no', 'std', 'std'] },
        { feature: { en: 'Dual-Zone Automatic Climate', de: '2-Zonen-Klimaautomatik', ru: '2-зонный климат-контроль' }, vals: ['opt', 'std', 'std'] },
        { feature: { en: 'Bi-Xenon Headlights with LED DRL', de: 'Bi-Xenon-Scheinwerfer mit LED-Tagfahrlicht', ru: 'Биксенон со светодиодными ДХО' }, vals: ['opt', 'std', 'std'] },
        { feature: { en: 'Full-Leather Power Recaro Seats', de: 'Vollleder-Recaros elektrisch verstellbar', ru: 'Кожаные Recaro с электроприводом' }, vals: ['no', 'no', 'std'] },
        { feature: { en: '19" Performance Pack (Red Calipers)', de: '19"-Performance-Paket (rote Sättel)', ru: 'Пакет Performance 19" (красные суппорты)' }, vals: ['opt', 'opt', 'opt'] }
      ],
      interiorNotes: {
        en: ['Facelift ST replaced the cluttered pre-2015 center button grid with a much cleaner SYNC 2/3 touchscreen and flat-bottom leather steering wheel.'],
        de: ['Das Facelift ersetzte die überladene Tastenflut vor 2015 durch ein aufgeräumtes SYNC-2/3-System und ein unten abgeflachtes Sportlenkrad.'],
        ru: ['Рестайлинг убрал перегруженную россыпь кнопок, добавив удобную SYNC 2/3 и усечённый снизу спортивный руль.']
      },
      cabinByPowertrain: {
        petrol: {
          en: 'Boost, oil temp, and oil pressure gauges sit in a driver-angled pod atop the dashboard.',
          de: 'Ladedruck-, Öltemperatur- und Öldruckanzeige sitzen gut ablesbar im Zusatzinstrumenten-Pod.',
          ru: 'Дополнительные приборы наддува, температуры и давления масла удобно повёрнуты к водителю.'
        },
        diesel: {
          en: 'Same ST cockpit and gauge pod, tuned for diesel boost pressure alongside a crisp 6-speed or PowerShift shifter.',
          de: 'Gleiches ST-Cockpit mit Zusatzanzeigen, abgestimmt auf den Diesel-Ladedruck.',
          ru: 'То же спортивное оформление ST с приборами, настроенными под давление турбодизеля.'
        }
      },
      faceliftUpgrades: {
        en: ['2015 facelift brought sharper front springs, revised rear damper bushings, quicker EPAS steering rack, cleaner interior, and the 185 HP 2.0 TDCi diesel option (PowerShift from 10/2015); SYNC 3 arrived in late 2016.'],
        de: ['Das Facelift 2015 brachte straffere Vorderachsfedern, feinere Dämpferbuchsen, direktere Lenkung, aufgeräumtes Cockpit und den 185-PS-TDCi (PowerShift ab 10/2015); SYNC 3 folgte Ende 2016.'],
        ru: ['Рестайлинг 2015 года принёс обновлённые пружины и сайлентблоки, более острую рейку, чистый интерьер и дизель 2.0 TDCi на 185 л.с. (PowerShift с 10/2015); SYNC 3 появилась в конце 2016 года.']
      }
    }
  }
});
