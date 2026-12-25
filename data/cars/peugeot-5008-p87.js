// ============================================================================
// AUTO DUEL -- Vehicle Module: peugeot-5008-p87 (#59)
// ============================================================================
window.registerAutoDuelVehicle({
  roster: {
    id: 'peugeot-5008-p87',
    number: '59',
    carType: 'suv',
    gridOrder: 59,
    gridLabel: 'Peugeot 5008 (P87)',
    yearMake: '2017-2024 PEUGEOT',
    shortTitle: '5008 (P87)',
    fullName: '2017-2024 Peugeot 5008 (P87)',
    drivetrain: 'FWD',
    rarityLabel: { en: 'Popular 7-Seat SUV', de: 'Beliebter 7-Sitzer-SUV', ru: 'Популярный 7-местный SUV' },
    image: 'assets/peugeot-5008-p87.webp',
    defaultEngineId: '1.5-bluehdi-130',
    sharedGearboxes: {
      '6-mt': {
        category: 'manual',
        label: { en: '6-Speed Manual', de: '6-Gang-Schaltgetriebe', ru: '6-ст. Механика' },
        shortLabel: { en: '6-MT', de: '6-Gang', ru: '6-МКПП' },
        subLabel: { en: 'PSA BVM6 · Synchronized Manual', de: 'PSA BVM6 · Schaltgetriebe', ru: 'PSA BVM6 · Механика' },
        specOverrides: { gearbox: '@manual6', clutchDmf: '@clutchDmf' }
      },
      eat6: {
        category: 'automatic',
        label: { en: '6-Speed Torque Auto (EAT6)', de: '6-Stufen Wandler (EAT6)', ru: '6-ст. Автомат (EAT6)' },
        shortLabel: { en: 'EAT6', de: 'EAT6', ru: 'EAT6' },
        subLabel: {
          en: 'Aisin AT6 · Torque Converter',
          de: 'Aisin AT6 · Wandlerautomatik',
          ru: 'Aisin AT6 · Гидроавтомат'
        },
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
                {
                  k: 'architecture',
                  v: {
                    en: 'Aisin 6-Speed Torque Converter (EAT6)',
                    de: 'Aisin 6-Stufen-Wandlerautomatik (EAT6)',
                    ru: '6-ст. гидроавтомат Aisin (EAT6)'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: '6 Forward + Reverse', de: '6 Vorwärts + Rückwärts', ru: '6 вперёд + задняя' }
                },
                {
                  k: 'fluidService',
                  v: {
                    en: 'AW-1 ATF (~60,000 km recommended)',
                    de: 'AW-1 ATF (~60.000 km empfohlen)',
                    ru: 'AW-1 ATF (рек. раз в 60 000 км)'
                  }
                }
              ],
              note: {
                en: 'Proven Japanese torque converter — smooth in traffic and far lower risk than dry dual-clutch units.',
                de: 'Bewährter japanischer Wandler — sanft im Stau und deutlich haltbarer als trockene Doppelkuppler.',
                ru: 'Надёжный японский гидроавтомат — плавный в пробках и долговечнее сухих роботов.'
              }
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
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: {
                en: 'Aisin EAT6 ATF fluid drain & fill',
                de: 'EAT6-Getriebeölwechsel (ATF)',
                ru: 'Частичная замена ATF в EAT6'
              },
              cost: '€260–€380'
            }
          ],
          critical: []
        }
      },
      eat8: {
        category: 'automatic',
        label: { en: '8-Speed Torque Auto (EAT8)', de: '8-Stufen Wandler (EAT8)', ru: '8-ст. Автомат (EAT8)' },
        shortLabel: { en: 'EAT8', de: 'EAT8', ru: 'EAT8' },
        subLabel: {
          en: 'Aisin AWF8F35 · Torque Converter',
          de: 'Aisin AWF8F35 · Wandlerautomatik',
          ru: 'Aisin AWF8F35 · Гидроавтомат'
        },
        specOverrides: {
          gearbox: {
            en: '8-Speed Torque Auto (EAT8)',
            de: '8-Stufen Wandler-Automatik (EAT8)',
            ru: '8-ст. Автомат (EAT8)'
          },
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
                {
                  k: 'architecture',
                  v: {
                    en: 'Aisin 8-Speed Torque Converter (AWF8F35)',
                    de: 'Aisin 8-Stufen-Wandlerautomatik (AWF8F35)',
                    ru: '8-ст. гидроавтомат Aisin (AWF8F35)'
                  }
                },
                {
                  k: 'gearsStages',
                  v: { en: '8 Forward + Reverse', de: '8 Vorwärts + Rückwärts', ru: '8 вперёд + задняя' }
                },
                {
                  k: 'fluidService',
                  v: {
                    en: 'AW-2 ATF (~60,000 km recommended)',
                    de: 'AW-2 ATF (~60.000 km empfohlen)',
                    ru: 'AW-2 ATF (рек. раз в 60 000 км)'
                  }
                }
              ],
              note: {
                en: 'Modern shift-by-wire 8-speed converter — smooth, quiet, and notably more efficient than EAT6.',
                de: 'Moderne Shift-by-Wire 8-Stufen-Automatik — sanfter, leiser und sparsamer als die EAT6.',
                ru: 'Современный 8-ст. автомат — плавнее, тише и экономичнее старого EAT6.'
              }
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
          routine: [
            {
              when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
              action: {
                en: 'Aisin EAT8 ATF fluid drain & fill',
                de: 'EAT8-Getriebeölwechsel (ATF)',
                ru: 'Частичная замена ATF в EAT8'
              },
              cost: '€320–€460'
            }
          ],
          critical: []
        }
      },
      'e-dsc6': {
        id: 'e-dsc6',
        category: 'automatic',
        label: { en: '6-Speed e-DSC6 (48V)', de: '6-Gang e-DSC6 (48V)', ru: '6-ст. e-DSC6 (48V)' },
        shortLabel: { en: 'e-DSC6', de: 'e-DSC6', ru: 'e-DSC6' },
        subLabel: {
          en: 'Punch DT2 · 6-Speed Wet DCT + 48V Motor',
          de: 'Punch DT2 · 6-Gang-Nass-DKG + 48V-E-Motor',
          ru: 'Punch DT2 · 6-ст. мокрый робот DCT + 48V'
        },
        specOverrides: {
          transmission: { en: '6-Speed Wet DCT (48V)', de: '6-Gang-Nass-DKG (48V)', ru: '6-ст. мокрый DCT (48V)' },
          gearboxDurability: {
            en: 'Modern · Limited Long-Term Data',
            de: 'Neu · Wenig Langzeitdaten',
            ru: 'Новый · Мало долгих данных'
          }
        },
        subStatDeltas: {
          transmissionDriveline: {
            score: 7.4,
            badges: {
              en: ['Wet DCT + 48V', 'Smooth City EV'],
              de: ['Nass-DKG + 48V', 'Sanftes E-Rollen'],
              ru: ['Мокрый DCT + 48V', 'Плавный город']
            }
          }
        },
        dossierBreakdowns: {
          transmissionDriveline: {
            gearbox: {
              specs: [
                {
                  k: 'gearboxModel',
                  v: { en: 'e-DSC6 (Punch DT2)', de: 'e-DSC6 (Punch DT2)', ru: 'e-DSC6 (Punch DT2)' }
                },
                {
                  k: 'architecture',
                  v: {
                    en: '6-Speed Wet Dual-Clutch + 21 kW E-Motor',
                    de: '6-Gang-Nass-DKG + 21-kW-E-Motor',
                    ru: '6-ст. мокрый DCT + эл. мотор 21 кВт'
                  }
                },
                { k: 'torqueVal', v: '260 Nm (e-motor 55 Nm)' },
                {
                  k: 'fluidService',
                  v: {
                    en: 'Young design — follow factory fluid schedule',
                    de: 'Junge Technik — Werksintervalle strikt einhalten',
                    ru: 'Свежая коробка — соблюдать регламент ТО'
                  }
                }
              ],
              note: {
                en: 'New-generation 48V electrified dual-clutch gearbox enabling low-speed electric maneuvering and brisk regeneration without a plug.',
                de: 'Moderne 48V-Doppelkupplung mit integriertem E-Motor für elektrisches Rangieren und spürbare Verbrauchssenkung im Stadtverkehr.',
                ru: 'Современный 48V робот с интегрированным электромотором для тихих манёвров и экономии топлива в городе.'
              }
            }
          }
        }
      }
    },
    sharedSpecs: {
      rustProtection: '@rustVeryGood',
      suspensionWear: '@suspTorsion',
      starterAlternator: '@starter12v',
      electronicsRisk: '@elecMod',
      rideTuning: {
        en: 'Plush Long-Wheelbase SUV',
        de: 'Komfortables Langradstand-SUV',
        ru: 'Мягкая длиннобазная подвеска'
      },
      highwayNoise: {
        en: '~68 dB · Quiet Family Cabin',
        de: '~68 dB · Ruhiger Familienraum',
        ru: '~68 дБ · Тихий семейный салон'
      },
      cabinMaterials: {
        en: 'i-Cockpit Fabric/Chrome Trim',
        de: 'i-Cockpit Stoff-/Chrom-Optik',
        ru: 'Отделка i-Cockpit ткань/хром'
      },
      controls: {
        en: 'Piano Toggles + Touchscreen',
        de: 'Klaviertasten + Touchscreen',
        ru: 'Тумблеры + сенсорный экран'
      },
      turningCircle: '11.2 m',
      visibility: {
        en: 'Good Front · Long Rear Glass',
        de: 'Gute Frontsicht · Langes Heck',
        ru: 'Хороший обзор вперёд · Длинный кузов'
      },
      euroNcap: '★★★★★ (2016)',
      safetyTech: {
        en: '✓ ESP · ✓ AEB · ✓ Lane Assist',
        de: '✓ ESP · ✓ Notbrems · ✓ Spurhalte',
        ru: '✓ ESP · ✓ AEB · ✓ Полоса'
      },
      rearRoom: {
        en: '3 Separate Seats + 3rd Row',
        de: '3 Einzelsitze + 3. Sitzreihe',
        ru: '3 раздельных сиденья + 3-й ряд'
      },
      isofixEntry: {
        en: '✓ 3× ISOFIX · Wide Rear Doors',
        de: '✓ 3× ISOFIX · Breite Fondtüren',
        ru: '✓ 3× ISOFIX · Широкие двери'
      },
      bootVolume: '780 L / 1,940 L',
      seatUtility: {
        en: '7 Seats · Removable 3rd Row',
        de: '7 Sitze · Entnehmbare 3. Reihe',
        ru: '7 мест · Съёмный 3-й ряд'
      },
      payloadRoof: '585 kg · 80 kg Roof',
      driveline: 'FWD · Open Diff',
      chassisFeel: { en: 'Composed 7-Seat Cruiser', de: 'Souveräner 7-Sitzer-Cruiser', ru: 'Собранный 7-местный круизер' },
      tractionDiff: {
        en: 'FWD · Electronic Grip Control',
        de: 'FWD · Traktionskontrolle',
        ru: 'FWD · Электронная система Grip'
      },
      braking1000: '~36.5 m',
      brakeSetup: '@discs4',
      valueRetention: '@retHigh',
      resaleDemand: '@demFast'
    },
    sharedDossierBreakdowns: {
      transmissionDriveline: { gearbox: '@gbManual6Psa', clutchDmf: '@clutchDmf', driveline: '@driveFwd' },
      buildQualityRust: { rustProtection: '@rustGalvanized12y', suspensionWear: '@suspTorsionBeam' },
      electronicsReliability: { starterAlternator: '@starterStandard12v', electronicsRisk: '@elecSimpleEps' },
      rideNoiseComfort: {
        rideTuning: {
          specs: [
            {
              k: 'damperSetup',
              v: {
                en: 'Comfort-Tuned EMP2 SUV Suspension',
                de: 'Komfortables EMP2-SUV-Fahrwerk',
                ru: 'Комфортная подвеска EMP2 SUV'
              }
            }
          ],
          note: {
            en: 'Balances composed motorway cruising with supple city bump absorption.',
            de: 'Gute Balance aus ruhigem Autobahnlauf und sanftem Stadtkomfort.',
            ru: 'Хороший баланс трассовой устойчивости и городского комфорта.'
          }
        },
        highwayNoise: {
          specs: [
            {
              k: 'cabinNoise130',
              v: { en: '~68 dB(A) at 130 km/h', de: '~68 dB(A) bei 130 km/h', ru: '~68 дБ(А) при 130 км/ч' }
            }
          ],
          note: {
            en: 'Acoustic insulation keeps wind and tyre roar comfortably muted at cruising pace.',
            de: 'Gute Dämmung hält Wind- und Abrollgeräusche auf der Autobahn angenehm leise.',
            ru: 'Хорошая шумоизоляция приглушает ветер и шины на трассе.'
          }
        }
      },
      interiorQualityFeatures: {
        cabinMaterials: {
          specs: [
            {
              k: 'dashTrim',
              v: {
                en: 'Fabric-Wrapped Dash · Satin Piano Switches',
                de: 'Stoff-Cockpit · Metall-Klaviertasten',
                ru: 'Ткань на панели · Клавиши под металл'
              }
            }
          ],
          note: {
            en: 'One of the boldest cabins in the segment — holds up well visually after years of use.',
            de: 'Eines der markantesten Cockpits der Klasse — altert optisch sehr würdevoll.',
            ru: 'Один из самых стильных салонов в классе, отлично сохраняет вид.'
          }
        },
        controls: {
          specs: [
            {
              k: 'climateUi',
              v: {
                en: 'Toggle Shortcuts + Touchscreen Climate',
                de: 'Klaviertasten + Klima im Touchscreen',
                ru: 'Клавиши быстрого доступа + климат на экране'
              }
            }
          ],
          note: {
            en: 'Piano toggles speed up menu jumps, though fan and temp still live on screen.',
            de: 'Klaviertasten erleichtern Menüwechsel, Temperatur bleibt jedoch im Display.',
            ru: 'Клавиши ускоряют переход по меню, но температура на экране.'
          }
        }
      },
      visibilityManeuverability: {
        turningCircle: {
          specs: [{ k: 'turningDiam', v: '11.2 m' }, { k: 'bodyDimensions', v: '4,447 × 1,841 mm' }],
          note: {
            en: 'Impressively nimble U-turn radius for a compact family SUV.',
            de: 'Überraschend handlicher Wendekreis für ein kompaktes Familien-SUV.',
            ru: 'Очень удобный радиус разворота для компактного кроссовера.'
          }
        },
        visibility: {
          specs: [
            {
              k: 'sightlines',
              v: {
                en: 'Clear Front View · Thick Rear C-Pillars',
                de: 'Klare Sicht vorn · Breite C-Säulen',
                ru: 'Хороший обзор вперёд · Широкие стойки'
              }
            }
          ],
          note: {
            en: 'Rear camera and sensors are highly recommended for tight parallel parking.',
            de: 'Rückfahrkamera und Parksensoren sind im Alltag sehr empfehlenswert.',
            ru: 'Камера и парктроники очень полезны при парковке.'
          }
        }
      },
      safetyProtection: {
        euroNcap: {
          specs: [
            { k: 'ncapOverall', v: '★★★★★ (2016)' },
            { k: 'airbagsCount', v: { en: '6 Airbags', de: '6 Airbags', ru: '6 подушек' } }
          ],
          note: {
            en: 'Strong 86% adult occupant protection with solid EMP2 crash structure.',
            de: 'Starke 86 % Insassenschutz für Erwachsene auf solider EMP2-Struktur.',
            ru: 'Высокие 86% защиты взрослых на прочной платформе EMP2.'
          }
        },
        safetyTech: {
          specs: [
            {
              k: 'activeAssists',
              v: {
                en: '✓ ESP · ✓ AEB · ✓ Lane Assist',
                de: '✓ ESP · ✓ Notbrems · ✓ Spurhalte',
                ru: '✓ ESP · ✓ AEB · ✓ Контроль полосы'
              }
            }
          ],
          note: {
            en: 'Facelift Allure Pack adds solid everyday driver assists; check sensor calibration after glass swaps.',
            de: 'Das Facelift Allure Pack bietet gute Alltagsassistenten; nach Scheibentausch kalibrieren lassen.',
            ru: 'Рестайлинг Allure Pack хорошо оснащён ассистентами.'
          }
        }
      },
      passengerSpaceErgonomics: {
        rearRoom: {
          specs: [{ k: 'wheelbase', v: '2,675 mm' }],
          note: {
            en: 'Comfortable for kids and average adults; tall rear passengers may notice modest knee clearance.',
            de: 'Bequem für Kinder und Durchschnittsgröße; sehr Große merken hinten etwas knappen Knieraum.',
            ru: 'Удобно детям и взрослым среднего роста; высоким чуть тесновато.'
          }
        },
        isofixEntry: {
          specs: [
            {
              k: 'isofixAccess',
              v: {
                en: '✓ 3× ISOFIX · Raised SUV Doors',
                de: '✓ 3× ISOFIX · Hoher SUV-Einstieg',
                ru: '✓ 3× ISOFIX · Удобная высокая посадка'
              }
            }
          ],
          note: {
            en: 'High hip-point makes strapping in child seats very back-friendly.',
            de: 'Die erhöhte Sitzposition schont beim Anschnallen von Kindersitzen den Rücken.',
            ru: 'Высокая посадка очень удобна для установки детских кресел.'
          }
        }
      },
      interiorBootSpace: {
        bootVolume: {
          specs: [{ k: 'bootUpDown', v: '780 L / 1,940 L' }],
          note: {
            en: 'Wide, square luggage bay on ICE models (drops to 395 L on PHEV).',
            de: 'Breiter, rechteckiger Kofferraum bei Verbrennern (395 L beim PHEV).',
            ru: 'Широкий правильный багажник на ДВС (395 л на гибриде PHEV).'
          }
        },
        seatUtility: {
          specs: [
            {
              k: 'foldingMech',
              v: {
                en: 'Magic-Flat 60/40 Rear Bench',
                de: '60/40 umklappbare Rückbank (ebener Boden)',
                ru: 'Складывание 60/40 в ровный пол'
              }
            }
          ],
          note: {
            en: 'Remote boot-side release levers drop rear backrests flat cleanly.',
            de: 'Hebel im Kofferraum legen die Rückbank bequem zu einem ebenen Boden um.',
            ru: 'Рычаги в багажнике удобно складывают спинки в ровный пол.'
          }
        }
      },
      payloadTowing: {
        payloadRoof: {
          specs: [{ k: 'maxPayload', v: '585 kg' }, { k: 'roofLoad', v: '80 kg' }],
          note: {
            en: 'Generous 80 kg roof-load rating for family roof boxes.',
            de: 'Großzügige 80 kg Dachlast für Urlaubs-Dachboxen.',
            ru: 'Хороший запас 80 кг на крышу для автобокса.'
          }
        },
        towingBraked: '@towingDynamic'
      },
      accelerationOvertaking: { sprint0100: '@sprintDynamic', topSpeed: '@vmaxDynamic' },
      midRangeTorquePassing: { peakTorque: '@torqueDynamic', passingPunch: '@passingDynamic' },
      handlingAgility: {
        chassisFeel: {
          specs: [{ k: 'kerbWeight', v: '1,395–1,840 kg' }],
          note: {
            en: 'Light front end and compact steering wheel deliver surprisingly agile city turn-in.',
            de: 'Leichte Front und kleines Lenkrad sorgen für überraschend agiles Einlenken.',
            ru: 'Лёгкий передок и малый руль дают живую отзывчивость в городе.'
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
    dossierGroups: { 'standard-chassis': ['buildQualityRust'] },
    sharedBuyerFit: {
      cards: {
        p5008DesignComfort: {
          en: 'You love standout cabin design: The bold i-Cockpit, high seating, and plush long-wheelbase ride feel refined and modern.',
          de: 'Du liebst starkes Cockpit-Design: Das markante i-Cockpit, die hohe Sitzposition und der ruhige Langradstand wirken sehr modern.',
          ru: 'Ты ценишь яркий интерьер: i-Cockpit, высокая посадка и мягкий длиннобазный ход ощущаются на класс выше.'
        },
        p5008SevenSeatFlex: {
          en: 'You need true 7-seat family flexibility: Three sliding ISOFIX row-2 seats, two removable 11 kg rear seats, and a 780 L boot handle everything.',
          de: 'Du brauchst echte 7-Sitzer-Variabilität: Drei einzeln verschiebbare ISOFIX-Sitze, zwei entnehmbare 11-kg-Sitze und 780 L Kofferraum.',
          ru: 'Тебе нужна настоящая 7-местная практичность: Три сдвижных кресла ISOFIX, два съёмных сиденья по 11 кг и багажник 780 л.'
        },
        p5008TurboChain: {
          en: 'You prefer refined petrol performance without a wet belt: The 1.6L chain turbo delivers smooth power and strong overtaking.',
          de: 'Du willst kultivierten Benziner ohne Ölbad-Riemen: Der 1.6L-Ketten-Turbo bietet ruhigen Lauf und guten Durchzug.',
          ru: 'Тебе нужен плавный бензин без ремня в масле: Цепной 1.6L турбо радует тишиной и бодрым обгоном.'
        },
        p5008HybridChain: {
          en: 'You want city efficiency without wet-belt stress: The Gen3 1.2 Hybrid 136 switches to a timing chain with smooth 48V electric creep.',
          de: 'Du willst Stadt-Effizienz ohne Ölbad-Riemen-Risiko: Der Gen3 1.2 Hybrid 136 nutzt eine Steuerkette und sanftes 48V-E-Anfahren.',
          ru: 'Ты хочешь экономию в городе без ремня в масле: Gen3 1.2 Hybrid 136 перешёл на цепь ГРМ и мягкий электростарт 48V.'
        },
        p5008TowingTorque: {
          en: 'You tow caravans or cruise fully loaded: Strong 300–400 Nm diesel torque and up to 1,800 kg braked towing make long trips effortless.',
          de: 'Du ziehst Wohnwagen oder fährst voll beladen: 300–400 Nm Drehmoment und bis zu 1.800 kg Anhängelast machen Langstrecken entspannt.',
          ru: 'Ты возишь прицеп или ездишь всей семьёй: 300–400 Н·м тяги и до 1 800 кг буксировки делают трассу лёгкой.'
        },
        p5008WetBeltSkip: {
          en: 'You want low-risk long-term petrol ownership: The 1.2 PureTech wet timing belt demands strict maintenance and budget reserve.',
          de: 'Du willst risikoarmen Langzeit-Benzinbetrieb: Der Ölbad-Zahnriemen des 1.2 PureTech verlangt strikte Pflege und Reserve.',
          ru: 'Ты хочешь беспроблемный бензин: Ремень в масле на 1.2 PureTech требует строгого контроля и бюджета.'
        },
        p5008LongParking: {
          en: 'You park daily in tight city garages: At 4.64 m long with an 11.2 m turning circle, it feels noticeably bulkier than the 3008.',
          de: 'Du parkst täglich in engen Tiefgaragen: Mit 4,64 m Länge und 11,2 m Wendekreis ist der 5008 spürbar unhandlicher als der 3008.',
          ru: 'Ты часто паркуешься в тесных дворах: Длина 4,64 м и разворот 11,2 м ощущаются заметно крупнее, чем у 3008.'
        },
        p5008SmallWheelErgonomics: {
          en: 'You dislike unconventional cockpit layouts: The low compact steering wheel and touchscreen-only climate menu divide tall and short drivers.',
          de: 'Du bevorzugst klassische Cockpit-Bedienung: Das kleine tiefe Lenkrad und die reine Touchscreen-Klima sind nicht für jeden ideal.',
          ru: 'Ты любишь классическую эргономику: Маленький низкий руль и климат только через экран нравятся не всем.'
        },
        p5008NoAwd: {
          en: 'You need all-wheel drive for winter climbs: Every Peugeot 5008 (P87) is front-wheel drive only — AWD was never offered.',
          de: 'Du brauchst Allradantrieb im Winter: Alle Peugeot 5008 (P87) haben reinen Frontantrieb – Allrad wurde nie angeboten.',
          ru: 'Тебе нужен полный привод зимой: Все Peugeot 5008 (P87) только переднеприводные — AWD не предлагался.'
        },
        p5008HigherFuelDrink: {
          en: 'You cover heavy annual motorway mileage: The 1.6L turbo petrol drinks noticeably more when loaded at fast cruising speeds than diesels.',
          de: 'Du fährst sehr viele schnelle Autobahnkilometer: Der 1.6L-Turbobenziner verbraucht voll beladen spürbar mehr als die BlueHDi-Diesel.',
          ru: 'Ты много ездишь по трассе с загрузкой: 1.6L турбо заметно прожорливее дизелей BlueHDi на высокой скорости.'
        },
        p5008HybridTowLimit: {
          en: 'You tow heavy trailers or cruise fast: The 1.2 Hybrid 136 is capped at 1,000 kg towing and works harder above 130 km/h when full.',
          de: 'Du ziehst schwere Anhänger oder fährst schnell: Der 1.2 Hybrid 136 darf nur 1.000 kg ziehen und wird ab 130 km/h angestrengter.',
          ru: 'Ты тянешь тяжёлый прицеп или быстро ездишь: У 1.2 Hybrid 136 лимит буксировки 1 000 кг и скромный запас после 130 км/ч.'
        },
        p5008HybridYoungDct: {
          en: 'You demand proven 200,000 km durability data: Introduced in late 2023, the Punch e-DSC6 gearbox and 48V system are still young.',
          de: 'Du willst bewiesene 200.000-km-Langzeitwerte: Das späte e-DSC6-Getriebe und die 48V-Technik haben noch wenig Langzeithistorie.',
          ru: 'Тебе нужна проверенная статистика на 200 тыс. км: Коробка e-DSC6 и система 48V вышли лишь в конце 2023 года.'
        }
      }
    },
    buyerFitGroups: {
      'petrol-wetbelt': {
        summary: {
          en: 'Spacious, stylish 7-seat entry SUV — smart buy only with spotless wet-belt service documentation.',
          de: 'Geräumiger, stylisher 7-Sitzer — nur mit lückenlosem Ölbad-Riemen-Nachweis ratsam.',
          ru: 'Просторный и стильный 7-местный SUV — разумен только с идеальной историей ремня ГРМ.'
        },
        ideal: ['p5008DesignComfort', 'p5008SevenSeatFlex', 'globalPetrolCityZones'],
        skip: ['p5008WetBeltSkip', 'p5008LongParking', 'p5008SmallWheelErgonomics']
      },
      'petrol-turbo': {
        summary: {
          en: 'Balanced pure-petrol 7-seat family SUV combining chain durability with smooth Aisin automatic refinement.',
          de: 'Ausgewogener 7-Sitzer-Benziner mit Steuerkette und sanfter Aisin-Automatik.',
          ru: 'Сбалансированный бензиновый 7-местный SUV с цепным мотором и мягким автоматом Aisin.'
        },
        ideal: ['p5008DesignComfort', 'p5008SevenSeatFlex', 'p5008TurboChain'],
        skip: ['p5008HigherFuelDrink', 'p5008LongParking', 'p5008NoAwd']
      },
      'diesel-cruiser': {
        summary: {
          en: 'Long-haul 7-seat family cruiser — check AdBlue tank history and (on 1.5) the 8 mm cam chain.',
          de: 'Langstrecken-7-Sitzer mit großem Kofferraum — AdBlue-Historie und beim 1.5 die 8-mm-Kette prüfen.',
          ru: 'Трассовый 7-местный круизер — проверяйте бак AdBlue и цепь 8 мм на 1.5.'
        },
        ideal: ['p5008SevenSeatFlex', 'globalDieselLongRange', 'p5008TowingTorque'],
        skip: ['globalDieselShortTripRisk', 'p5008LongParking', 'p5008NoAwd']
      },
      'hybrid-48v': {
        summary: {
          en: 'Late-run 7-seat petrol hybrid replacing the wet belt with a timing chain and smooth 48V city assist.',
          de: 'Später 7-Sitzer-Mildhybrid mit Steuerkette statt Ölbad-Riemen und sanftem 48V-Stadtantrieb.',
          ru: 'Поздний 7-местный гибрид с цепью ГРМ вместо ремня в масле и мягкой тягой 48V в городе.'
        },
        ideal: ['p5008HybridChain', 'p5008SevenSeatFlex', 'globalPetrolCityZones'],
        skip: ['p5008HybridTowLimit', 'p5008HybridYoungDct', 'p5008LongParking']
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
          { id: '6-mt', isDefault: true, estUsedPrice: '€15,400' },
          {
            id: 'eat6',
            isDefault: false,
            estUsedPrice: '€16,400',
            specOverrides: { sprint0100: '11.3 s', topSpeed: '188 km/h', realWorldFuel: '7.1–7.9 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 5.1 }, efficiencyFuel: { score: 6.1 } }
          },
          {
            id: 'eat8',
            isDefault: false,
            estUsedPrice: '€17,800',
            specOverrides: { sprint0100: '10.2 s', topSpeed: '188 km/h', realWorldFuel: '6.8–7.6 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 5.8 }, efficiencyFuel: { score: 6.4 } }
          }
        ],
        buyerFitGroup: 'petrol-wetbelt',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        fullName: '2017–2023 Peugeot 5008 1.2 PureTech 130',
        engineBadge: '1.2L PureTech • 131 HP',
        engineSubLabel: {
          en: '1.2L Turbo 3-Cyl • 6-MT / EAT6 / EAT8',
          de: '1.2L Turbo 3-Zyl. • 6-Gang / EAT6 / EAT8',
          ru: '1.2L турбо 3-цил. • 6-МКПП / EAT6 / EAT8'
        },
        originalMsrp: '€28,900 New',
        estUsedPrice: '€15,400',
        perkLabel: {
          en: 'Low Entry Price · Watch Wet Belt',
          de: 'Günstiger Einstieg · Ölbad-Zahnriemen prüfen',
          ru: 'Доступная цена · Следить за ремнём в масле'
        },
        remarkablePositives: {
          en: [
            'Low entry price and broad EU supply for budget buyers',
            'Punchy 230 Nm low-end turbo pull for city driving',
            'Spacious 780 L family boot with flat load floor',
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
            'Вместительный багажник 780 л с ровным полом',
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
          sprint0100: '10.9 s',
          topSpeed: '188 km/h',
          braking1000: '~36.2 m',
          brakeSetup: '@discs4',
          realWorldFuel: '6.8–7.6 L/100km',
          tankRange: '56 L (~775 km)',
          euroNorm: 'Euro 6b / 6d (Petrol)',
          taxInsurance: {
            en: '~€78/yr Tax · Low-Mid Ins.',
            de: '~78 €/Jahr Steuer · Niedrig-Mittel',
            ru: '~78 €/год налог · Ниже среднего'
          },
          serviceWear: '@tierModHigh',
          valueRetention: '@retModLow',
          resaleDemand: '@demSteady',
          towingBraked: '1,100 kg (braked)'
        },
        subStats: {
          transmissionDriveline: {
            score: 7.6,
            badges: {
              en: ['Simple 6-MT', 'Aisin Auto Opt.'],
              de: ['Solides 6-Gang', 'Aisin-Autom. opt.'],
              ru: ['Простая 6-МКПП', 'Опц. Aisin АКПП']
            }
          },
          buildQualityRust: {
            score: 7.6,
            badges: {
              en: ['Galvanized Shell', 'Bold Build Fit'],
              de: ['Verzinkte Basis', 'Gute Verarbeitung'],
              ru: ['Оцинкованный кузов', 'Крепкая сборка']
            }
          },
          electronicsReliability: {
            score: 6.8,
            badges: {
              en: ['i-Cockpit Screens', 'Check Infotainment'],
              de: ['i-Cockpit-Displays', 'Infotainment prüfen'],
              ru: ['Экраны i-Cockpit', 'Проверить мультимедиа']
            }
          },
          rideNoiseComfort: {
            score: 7.9,
            badges: {
              en: ['Supple SUV Ride', 'Quiet @ 130 km/h'],
              de: ['Komfortables SUV', 'Leise bei 130 km/h'],
              ru: ['Мягкий ход SUV', 'Тихо на 130 км/ч']
            }
          },
          interiorQualityFeatures: {
            score: 8.2,
            badges: {
              en: ['Iconic i-Cockpit', 'Piano Toggle Keys'],
              de: ['Markantes Cockpit', 'Klaviertasten'],
              ru: ['Стильный i-Cockpit', 'Клавиши-тумблеры']
            }
          },
          visibilityManeuverability: {
            score: 6.7,
            badges: {
              en: ['11.2 m Turn Circle', 'Thick C-Pillars'],
              de: ['11,2 m Wendekreis', 'Breite C-Säulen'],
              ru: ['Разворот 11,2 м', 'Широкие стойки']
            }
          },
          safetyProtection: {
            score: 8.2,
            badges: {
              en: ['5★ Euro NCAP (2016)', 'Active Safety Pack'],
              de: ['5★ Euro NCAP (2016)', 'Assistenz-Paket'],
              ru: ['5★ Euro NCAP (2016)', 'Пакет ассистентов']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.8,
            badges: {
              en: ['3× ISOFIX Row 2', '7-Seat Flexibility'],
              de: ['3× ISOFIX Reihe 2', '7-Sitzer-Variabilität'],
              ru: ['3× ISOFIX 2-й ряд', '7-местный салон']
            }
          },
          interiorBootSpace: {
            score: 9.8,
            badges: {
              en: ['780 L Boot (5-Seat)', 'Removable 3rd Row'],
              de: ['780 L Kofferraum', 'Entnehmbare 3. Reihe'],
              ru: ['780 л багажник', 'Съёмный 3-й ряд']
            }
          },
          payloadTowing: {
            score: 7.3,
            badges: {
              en: ['1,100 kg (braked)', '585 kg Payload'],
              de: ['1.100 kg (braked)', '585 kg Zuladung'],
              ru: ['1 100 кг (braked)', '585 кг груза']
            }
          },
          accelerationOvertaking: {
            score: 5.4,
            badges: {
              en: ['9.5s 0–100 km/h', '188 km/h Top'],
              de: ['9,5s 0–100 km/h', '188 km/h Vmax'],
              ru: ['9,5с до 100 км/ч', '188 км/ч макс.']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light & Agile', 'Small Steering Wheel'],
              de: ['Leicht & agil', 'Kleines Lenkrad'],
              ru: ['Лёгкий и юркий', 'Малый руль']
            }
          },
          brakingPerformance: {
            score: 7.6,
            badges: {
              en: ['~36.2 m (100–0)', '4× Disc Brakes'],
              de: ['~36,2 m (100–0)', '4× Scheibenbremsen'],
              ru: ['~36,2 м (100–0)', '4× дисковые']
            }
          },
          efficiencyFuel: {
            score: 6.4,
            badges: {
              en: ['6.8–7.6 L/100km', 'Real-World Avg'],
              de: ['6,8–7,6 L/100km', 'Praxis-Schnitt'],
              ru: ['6,8–7,6 л/100 км', 'Реальный расход']
            }
          },
          taxInsuranceNorm: {
            score: 8.6,
            badges: {
              en: ['Euro 6b/6d', 'Low Tax Tier'],
              de: ['Euro 6b/6d', 'Niedrige Steuer'],
              ru: ['Euro 6b/6d', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 4.9,
            badges: {
              en: ['60k–100k Belt', 'Check Oil Screen'],
              de: ['60–100tkm Riemen', 'Ölsieb prüfen'],
              ru: ['Ремень 60–100 ткм', 'Чистка сетки']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '6 yrs / 80–100,000 km', de: '6 Jahre / 80–100.000 km', ru: '6 лет / 80–100 тыс. км' },
                  action: {
                    en: 'Wet timing belt kit + water pump + oil sump clean',
                    de: 'Ölbad-Zahnriemen-Satz + Wasserpumpe + Ölsieb reinigen',
                    ru: 'Комплект ремня ГРМ в масле + помпа + чистка поддона'
                  },
                  cost: '€750–€1,250'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Spark plugs & oil-separator inspection',
                    de: 'Zündkerzen & Ölabscheider-Prüfung',
                    ru: 'Свечи зажигания и проверка маслоотделителя'
                  },
                  cost: '€180–€290'
                }
              ],
              critical: [
                {
                  when: { en: '50,000–120,000 km', de: '50.000–120.000 km', ru: '50–120 тыс. км' },
                  action: {
                    en: 'Clogged oil pickup strainer & low oil pressure',
                    de: 'Verstopftes Ölsieb & Öldruckverlust',
                    ru: 'Забитая сетка маслоприёмника и падение давления'
                  },
                  cost: '€350–€950'
                },
                {
                  when: { en: '80,000–160,000 km', de: '80.000–160.000 km', ru: '80–160 тыс. км' },
                  action: {
                    en: 'Piston ring oil consumption / walnut blasting',
                    de: 'Ölverbrauch Kolbenringe / Ventilreinigung',
                    ru: 'Расход масла кольцами / чистка клапанов'
                  },
                  cost: '€500–€1,800'
                }
              ]
            }
          },
          depreciationResale: {
            score: 5.6,
            badges: {
              en: ['Budget Entry', 'Belt-Risk Discount'],
              de: ['Günstig gebraucht', 'Abschlag wegen Riemen'],
              ru: ['Доступный вход', 'Скидка за ремень']
            }
          }
        },
        isDefault: false,
        msrpPrice: '€27,950 New'
      },
      {
        id: '1.2-hybrid-136',
        defaultGearboxId: 'e-dsc6',
        gearboxes: [{ id: 'e-dsc6', isDefault: true, estUsedPrice: '€27,900' }],
        buyerFitGroup: 'hybrid-48v',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        fullName: '2023–2024 Peugeot 5008 1.2 Hybrid 136 e-DSC6',
        engineBadge: '1.2L Hybrid 48V • 136 HP',
        engineSubLabel: {
          en: 'EB2LTED Gen3 48V · Timing Chain · e-DSC6',
          de: 'EB2LTED Gen3 48V · Steuerkette · e-DSC6',
          ru: 'EB2LTED Gen3 48V · Цепь ГРМ · e-DSC6'
        },
        originalMsrp: '€28,900 New',
        estUsedPrice: '€27,900',
        perkLabel: {
          en: 'Low Entry Price · Watch Wet Belt',
          de: 'Günstiger Einstieg · Ölbad-Zahnriemen prüfen',
          ru: 'Доступная цена · Следить за ремнём в масле'
        },
        remarkablePositives: {
          en: [
            'Chain-driven Gen3 engine eliminates wet-belt risk',
            'Smooth 48V electric maneuvering cuts city fuel use',
            '780 L boot with 3 individual ISOFIX rear seats',
            'Two removable 11 kg third-row seats standard',
            'Supple long-wheelbase ride and quiet 68 dB cabin',
            'Lower annual tax than comparable 1.5–2.0L diesels'
          ],
          de: [
            'Gen3-Motor mit Steuerkette beendet Ölbad-Riemen-Risiko',
            'Sanftes 48V-E-Anfahren spart im Stadtverkehr spürbar',
            '780 L Kofferraum und 3× ISOFIX auf Einzelsitzen',
            'Zwei entnehmbare 11-kg-Sitze in Reihe 3 serienmäßig',
            'Ruhiger 68-dB-Innenraum und langer Radstand',
            'Günstigere Kfz-Steuer als 1.5–2.0L-Diesel'
          ],
          ru: [
            'Цепной мотор Gen3 без риска ремня в масле',
            'Плавный электростарт 48V экономит бензин в городе',
            'Багажник 780 л и 3 раздельных кресла с ISOFIX',
            'Два съёмных сиденья 3-го ряда по 11 кг',
            'Тихий салон 68 дБ и мягкая длинная база',
            'Низкий налог на фоне дизелей 1.5–2.0 л'
          ]
        },
        notableNegatives: {
          en: [
            'Only 1,000 kg braked towing capacity limit',
            'Young 2023 e-DSC6 gearbox lacks 200k km proof',
            'Modest punch above 130 km/h when fully loaded',
            'High late-model used prices (€27k–€33k)',
            'Long 11.2 m turning circle in tight garages',
            'Complex 48V electronics out of factory warranty'
          ],
          de: [
            'Nur 1.000 kg gebremste Anhängelast erlaubt',
            'Junges e-DSC6-Getriebe noch ohne 200.000-km-Beweis',
            'Wenig Reserven ab 130 km/h bei voller Besetzung',
            'Hohes Gebrauchtwagen-Preisniveau (27–33 T€)',
            'Großer Wendekreis von 11,2 m in engen Parkhäusern',
            'Komplexe 48V-Technik nach Ablauf der Garantie'
          ],
          ru: [
            'Ограничение буксировки всего 1 000 кг',
            'Мало статистики ресурса e-DSC6 свыше 200 тыс. км',
            'Скромный запас тяги после 130 км/ч с грузом',
            'Высокие цены на свежие авто (27–33 тыс. €)',
            'Большой радиус разворота — 11,2 м',
            'Сложная электрика 48V после гарантии'
          ]
        },
        specOverrides: {
          engineName: '1.2L PureTech 130 (EB2)',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: 'FWD · Open Diff',
          sprint0100: '10.4 s',
          topSpeed: '200 km/h',
          braking1000: '~36.2 m',
          brakeSetup: '@discs4',
          realWorldFuel: '5.8–6.6 L/100km',
          tankRange: '56 L (~900 km)',
          euroNorm: 'Euro 6b / 6d (Petrol)',
          taxInsurance: {
            en: '~€68/yr Tax · Mid Class',
            de: '~68 €/Jahr Steuer · Mittelklasse',
            ru: '~68 €/год налог · Средний класс'
          },
          serviceWear: '@tierLowMod',
          valueRetention: '@retHigh',
          resaleDemand: '@demFast',
          towingBraked: '1,000 kg (braked)',
          forcedInduction: {
            en: '✓ Turbo + 21 kW 48V E-Motor',
            de: '✓ Turbo + 21-kW-48V-E-Motor',
            ru: '✓ Турбо + эл. мотор 21 кВт 48V'
          },
          injection: '@direct',
          timingDrive: '@chain',
          peakTorque: '230 Nm @ 1,750 rpm (+55 Nm e-motor)',
          passingPunch: {
            en: 'Crisp 48V Launch · Mild at 130+',
            de: 'Flotter 48V-Start · Ruhig ab 130',
            ru: 'Бодрый старт 48V · Спокойный после 130'
          }
        },
        subStats: {
          transmissionDriveline: {
            score: 7.4,
            badges: {
              en: ['Wet DCT + 48V', 'Smooth City EV'],
              de: ['Nass-DKG + 48V', 'Sanftes E-Rollen'],
              ru: ['Мокрый DCT + 48V', 'Плавный город']
            }
          },
          buildQualityRust: {
            score: 7.6,
            badges: {
              en: ['Galvanized Shell', 'Bold Build Fit'],
              de: ['Verzinkte Basis', 'Gute Verarbeitung'],
              ru: ['Оцинкованный кузов', 'Крепкая сборка']
            }
          },
          electronicsReliability: {
            score: 6.8,
            badges: {
              en: ['i-Cockpit Screens', 'Check Infotainment'],
              de: ['i-Cockpit-Displays', 'Infotainment prüfen'],
              ru: ['Экраны i-Cockpit', 'Проверить мультимедиа']
            }
          },
          rideNoiseComfort: {
            score: 7.9,
            badges: {
              en: ['Supple SUV Ride', 'Quiet @ 130 km/h'],
              de: ['Komfortables SUV', 'Leise bei 130 km/h'],
              ru: ['Мягкий ход SUV', 'Тихо на 130 км/ч']
            }
          },
          interiorQualityFeatures: {
            score: 8.2,
            badges: {
              en: ['Iconic i-Cockpit', 'Piano Toggle Keys'],
              de: ['Markantes Cockpit', 'Klaviertasten'],
              ru: ['Стильный i-Cockpit', 'Клавиши-тумблеры']
            }
          },
          visibilityManeuverability: {
            score: 6.7,
            badges: {
              en: ['11.2 m Turn Circle', 'Thick C-Pillars'],
              de: ['11,2 m Wendekreis', 'Breite C-Säulen'],
              ru: ['Разворот 11,2 м', 'Широкие стойки']
            }
          },
          safetyProtection: {
            score: 8.2,
            badges: {
              en: ['5★ Euro NCAP (2016)', 'Active Safety Pack'],
              de: ['5★ Euro NCAP (2016)', 'Assistenz-Paket'],
              ru: ['5★ Euro NCAP (2016)', 'Пакет ассистентов']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.8,
            badges: {
              en: ['3× ISOFIX Row 2', '7-Seat Flexibility'],
              de: ['3× ISOFIX Reihe 2', '7-Sitzer-Variabilität'],
              ru: ['3× ISOFIX 2-й ряд', '7-местный салон']
            }
          },
          interiorBootSpace: {
            score: 9.8,
            badges: {
              en: ['780 L Boot (5-Seat)', 'Removable 3rd Row'],
              de: ['780 L Kofferraum', 'Entnehmbare 3. Reihe'],
              ru: ['780 л багажник', 'Съёмный 3-й ряд']
            }
          },
          payloadTowing: {
            score: 7.1,
            badges: {
              en: ['1,000 kg (braked)', '585 kg Payload'],
              de: ['1.000 kg (braked)', '585 kg Zuladung'],
              ru: ['1 000 кг (braked)', '585 кг груза']
            }
          },
          accelerationOvertaking: {
            score: 5.9,
            badges: {
              en: ['9.5s 0–100 km/h', '188 km/h Top'],
              de: ['9,5s 0–100 km/h', '188 km/h Vmax'],
              ru: ['9,5с до 100 км/ч', '188 км/ч макс.']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light & Agile', 'Small Steering Wheel'],
              de: ['Leicht & agil', 'Kleines Lenkrad'],
              ru: ['Лёгкий и юркий', 'Малый руль']
            }
          },
          brakingPerformance: {
            score: 7.6,
            badges: {
              en: ['~36.2 m (100–0)', '4× Disc Brakes'],
              de: ['~36,2 m (100–0)', '4× Scheibenbremsen'],
              ru: ['~36,2 м (100–0)', '4× дисковые']
            }
          },
          efficiencyFuel: {
            score: 7.4,
            badges: {
              en: ['5.8–6.6 L/100km', 'Real-World Avg'],
              de: ['5,8–6,6 L/100km', 'Praxis-Schnitt'],
              ru: ['5,8–6,6 л/100 км', 'Реальный расход']
            }
          },
          taxInsuranceNorm: {
            score: 8.6,
            badges: {
              en: ['Euro 6b/6d', 'Low Tax Tier'],
              de: ['Euro 6b/6d', 'Niedrige Steuer'],
              ru: ['Euro 6b/6d', 'Низкий налог']
            }
          },
          maintenanceRepairCosts: {
            score: 7.3,
            badges: {
              en: ['60k–100k Belt', 'Check Oil Screen'],
              de: ['60–100tkm Riemen', 'Ölsieb prüfen'],
              ru: ['Ремень 60–100 ткм', 'Чистка сетки']
            },
            repairGuide: {
              routine: [
                {
                  item: { en: 'e-DSC6 Gearbox Oil Service', de: 'e-DSC6-Getriebeöl-Service', ru: 'Замена масла e-DSC6' },
                  interval: '60,000–80,000 km',
                  cost: '€320–€480',
                  critical: false
                },
                {
                  item: { en: '48V Auxiliary Drive Belt', de: '48V-Nebenaggregat-Riemen', ru: 'Ремень 48V генератора' },
                  interval: '100,000–120,000 km',
                  cost: '€280–€450',
                  critical: false
                }
              ],
              critical: [
                {
                  item: {
                    en: '48V Integrated Starter-Generator / Battery',
                    de: '48V-Startergenerator / Akku',
                    ru: 'Стартер-генератор / батарея 48V'
                  },
                  interval: 'Check at 150,000+ km',
                  cost: '€1,400–€2,400',
                  critical: true
                },
                {
                  item: {
                    en: 'Dual-Clutch Actuator / Pack (e-DSC6)',
                    de: 'Doppelkupplungs-Paket (e-DSC6)',
                    ru: 'Пакет сцеплений e-DSC6'
                  },
                  interval: '150,000–200,000 km',
                  cost: '€1,200–€2,100',
                  critical: true
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Budget Entry', 'Belt-Risk Discount'],
              de: ['Günstig gebraucht', 'Abschlag wegen Riemen'],
              ru: ['Доступный вход', 'Скидка за ремень']
            }
          },
          midRangeTorquePassing: {
            score: 6.7,
            badges: {
              en: ['230 Nm + E-Boost', 'Strong City Pull'],
              de: ['230 Nm + E-Boost', 'Starker Stadt-Antritt'],
              ru: ['230 Н·м + e-boost', 'Бодрый в городе']
            }
          },
          powertrainDurability: {
            score: 7.1,
            badges: {
              en: ['Timing Chain (Gen3)', 'No Wet Belt Risk'],
              de: ['Steuerkette (Gen3)', 'Kein Ölbad-Riemen'],
              ru: ['Цепь ГРМ (Gen3)', 'Без ремня в масле']
            },
            specBreakdown: {
              engineName: {
                specs: [
                  { k: 'fullName', v: '2023–2024 Peugeot 5008 1.2 Hybrid 136 e-DSC6' },
                  { k: 'engineCode', v: 'EB2LTED (Gen3 48V)' },
                  { k: 'displacement', v: '1,199 cc' },
                  { k: 'cylinders', v: '3 / 12V' },
                  { k: 'output', v: '100 kW / 136 PS' },
                  {
                    k: 'fuelTiming',
                    v: { en: '48V Mild Hybrid · Timing Chain', de: '48V-Mildhybrid · Steuerkette', ru: '48V MHEV · Цепь ГРМ' }
                  }
                ],
                note: {
                  en: 'Substantially redesigned Gen3 1.2 PureTech with a steel timing chain instead of the infamous wet belt, paired with a 48V e-DSC6 dual-clutch hybrid gearbox.',
                  de: 'Stark überarbeiteter Gen3-1.2-PureTech mit solider Steuerkette statt des berüchtigten Ölbad-Zahnriemens, gekoppelt an das 48V-e-DSC6-Doppelkupplungsgetriebe.',
                  ru: 'Серьёзно переработанный Gen3 1.2 PureTech с цепью ГРМ вместо проблемного ремня в масле, в паре с роботом e-DSC6 48V.'
                }
              },
              forcedInduction: '@turboPetrol',
              injection: '@directInjPetrol'
            },
            dossier: {
              en: {
                headline: 'Gen3 Chain-Driven 48V Hybrid Solves the Old Wet-Belt Weakness',
                strengths: [
                  'Replaces the early PureTech wet timing belt with a durable steel timing chain.',
                  'Smooth electric low-speed creep cuts real-world city fuel consumption substantially.'
                ],
                watchouts: [
                  'Limited 200,000 km fleet history so far because production started in late 2023.',
                  'Complex 48V battery, belt-starter, and integrated e-DSC6 clutch electronics cost more out of warranty.'
                ],
                beforeYouBuy: [
                  'Confirm it is the 136 HP Hybrid e-DSC6 (timing chain) and not a late 131 HP PureTech stock car.',
                  'Test slow stop-and-go crawling to ensure seamless switching between electric motor and 3-cylinder engine.',
                  'Verify all Stellantis software recalls and annual dealer servicing are logged.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '30,000 km',
                    action: 'Annual Stellantis-spec oil & spark plug inspection',
                    cost: '€240–€360',
                    ifIgnored: 'Accelerated wear on direct-injection turbo',
                    damageCost: '€1,400–€2,600'
                  },
                  {
                    tier: 'yellow',
                    km: '60,000 km',
                    action: 'e-DSC6 gearbox oil & software calibration check',
                    cost: '€320–€480',
                    ifIgnored: 'Harsh low-speed engagement & clutch wear',
                    damageCost: '€1,800–€3,200'
                  },
                  {
                    tier: 'orange',
                    km: '100,000 km',
                    action: 'Intake valve carbon check & 48V belt-starter inspection',
                    cost: '€380–€650',
                    ifIgnored: 'Rough idle and degraded mild-hybrid assist',
                    damageCost: '€1,200–€2,400'
                  },
                  {
                    tier: 'orange',
                    km: '140,000 km',
                    action: 'Timing chain tensioner & 48V cooling pump check',
                    cost: '€450–€780',
                    ifIgnored: 'Chain rattle or 48V thermal derating',
                    damageCost: '€2,100–€3,800'
                  },
                  {
                    tier: 'red',
                    km: '180,000 km',
                    action: 'Dual-clutch pack & turbocharger bearing check',
                    cost: '€1,200–€2,100',
                    ifIgnored: 'Slipping gears or oil leak into intake',
                    damageCost: '€2,900–€4,800'
                  },
                  {
                    tier: 'red',
                    km: '230,000 km',
                    action: '48V lithium-ion battery state-of-health assessment',
                    cost: '€1,400–€2,400',
                    ifIgnored: 'Loss of electric city driving & higher fuel burn',
                    damageCost: '€2,400–€3,900'
                  }
                ]
              },
              de: {
                headline: 'Gen3-48V-Hybrid mit Steuerkette beendet das Ölbad-Riemen-Problem',
                strengths: [
                  'Ersetzt den anfälligen Ölbad-Zahnriemen durch eine wartungsarme Steuerkette.',
                  'Elektrisches Rangieren und Anfahren senken den Stadtverbrauch deutlich.'
                ],
                watchouts: [
                  'Noch wenig 200.000-km-Langzeiterfahrung durch den späten Marktstart Ende 2023.',
                  '48V-Akku, Riemenstarter und integrierter e-DSC6-E-Motor sind nach Garantieende komplexer.'
                ],
                beforeYouBuy: [
                  'Sicherstellen, dass es wirklich der 136-PS-Hybrid e-DSC6 (Kette) ist – kein später 131-PS-Lagerwagen.',
                  'Langsames Stop-and-Go probefahren: Übergang zwischen E-Antrieb und Benziner muss ruckfrei sein.',
                  'Alle Stellantis-Software-Updates und jährlichen Service-Nachweise prüfen.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '30.000 km',
                    action: 'Jährlicher Ölwechsel nach Herstellervorgabe & Kerzencheck',
                    cost: '€240–€360',
                    ifIgnored: 'Erhöhter Verschleiß am Direkteinspritzer-Turbo',
                    damageCost: '€1.400–€2.600'
                  },
                  {
                    tier: 'yellow',
                    km: '60.000 km',
                    action: 'e-DSC6-Getriebeöl prüfen & Softwarestand kontrollieren',
                    cost: '€320–€480',
                    ifIgnored: 'Ruppiges Anfahren & erhöhter Kupplungsverschleiß',
                    damageCost: '€1.800–€3.200'
                  },
                  {
                    tier: 'orange',
                    km: '100.000 km',
                    action: 'Einlassventile prüfen & 48V-Riemenstarter begutachten',
                    cost: '€380–€650',
                    ifIgnored: 'Unrunder Leerlauf und schwächere Rekuperation',
                    damageCost: '€1.200–€2.400'
                  },
                  {
                    tier: 'orange',
                    km: '140.000 km',
                    action: 'Steuerkettenspanner & 48V-Kühlmittelpumpe prüfen',
                    cost: '€450–€780',
                    ifIgnored: 'Kettengeräusche oder 48V-Temperaturbegrenzung',
                    damageCost: '€2.100–€3.800'
                  },
                  {
                    tier: 'red',
                    km: '180.000 km',
                    action: 'Doppelkupplungspaket & Turboladerlager prüfen',
                    cost: '€1.200–€2.100',
                    ifIgnored: 'Durchrutschende Gänge oder Öl im Ansaugtrakt',
                    damageCost: '€2.900–€4.800'
                  },
                  {
                    tier: 'red',
                    km: '230.000 km',
                    action: '48V-Batterie-Gesundheit (SoH) prüfen',
                    cost: '€1.400–€2.400',
                    ifIgnored: 'Kein elektrisches Rollen & höherer Verbrauch',
                    damageCost: '€2.400–€3.900'
                  }
                ]
              },
              ru: {
                headline: 'Гибрид 48V Gen3 с цепью ГРМ закрывает главную проблему PureTech',
                strengths: [
                  'Проблемный ремень в масле заменён на прочную стальную цепь ГРМ.',
                  'Электрический старт заметно снижает реальный расход в пробках.'
                ],
                watchouts: [
                  'Пока немного отзывов о ресурсе свыше 200 тыс. км (выпуск с конца 2023 года).',
                  'Узлы 48V, батарея и встроенный в e-DSC6 электромотор сложнее и дороже после гарантии.'
                ],
                beforeYouBuy: [
                  'Убедитесь, что это именно 136-сильный Hybrid e-DSC6 с цепью, а не поздний 131-сильный сток.',
                  'Проверьте плавность переходов между электротягой и ДВС в медленном потоке.',
                  'Проверьте историю отзывов ПО Stellantis и регулярное годовое ТО.'
                ],
                highMileage: [
                  {
                    tier: 'yellow',
                    km: '30 000 км',
                    action: 'Ежегодная замена масла по допуску и проверка свечей',
                    cost: '€240–€360',
                    ifIgnored: 'Ускоренный износ турбомотора',
                    damageCost: '€1 400–€2 600'
                  },
                  {
                    tier: 'yellow',
                    km: '60 000 км',
                    action: 'Проверка масла e-DSC6 и адаптации сцеплений',
                    cost: '€320–€480',
                    ifIgnored: 'Рывки при старте и износ сцеплений',
                    damageCost: '€1 800–€3 200'
                  },
                  {
                    tier: 'orange',
                    km: '100 000 км',
                    action: 'Осмотр впускных клапанов и стартер-генератора 48V',
                    cost: '€380–€650',
                    ifIgnored: 'Неровный холостой ход и слабая рекуперация',
                    damageCost: '€1 200–€2 400'
                  },
                  {
                    tier: 'orange',
                    km: '140 000 км',
                    action: 'Проверка натяжителя цепи и помпы охлаждения 48V',
                    cost: '€450–€780',
                    ifIgnored: 'Шум цепи или перегрев модуля 48V',
                    damageCost: '€2 100–€3 800'
                  },
                  {
                    tier: 'red',
                    km: '180 000 км',
                    action: 'Диагностика двойного сцепления и турбины',
                    cost: '€1 200–€2 100',
                    ifIgnored: 'Пробуксовка передач и угар масла',
                    damageCost: '€2 900–€4 800'
                  },
                  {
                    tier: 'red',
                    km: '230 000 км',
                    action: 'Оценка остаточной ёмкости батареи 48V (SoH)',
                    cost: '€1 400–€2 400',
                    ifIgnored: 'Потеря электротяги и рост расхода',
                    damageCost: '€2 400–€3 900'
                  }
                ]
              }
            }
          }
        },
        isDefault: false,
        msrpPrice: '€41,700 New',
        fuelType: 'hybrid',
        hp: 136
      },
      {
        id: '1.6-thp-165',
        engineRef: 'psa-1.6-thp-165',
        fuelType: 'petrol',
        hp: 165,
        defaultGearboxId: 'eat6',
        gearboxes: [{ id: 'eat6', isDefault: true, estUsedPrice: '€17,500' }],
        buyerFitGroup: 'petrol-turbo',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        fullName: '2017–2018 Peugeot 5008 1.6 THP 165 EAT6',
        engineBadge: '1.6L THP • 165 HP',
        engineSubLabel: {
          en: '1.6L Turbo 4-Cyl • Aisin EAT6',
          de: '1.6L Turbo 4-Zyl. • Aisin EAT6',
          ru: '1.6L турбо 4-цил. • Aisin EAT6'
        },
        originalMsrp: '€32,900 New',
        estUsedPrice: '€17,500',
        perkLabel: {
          en: 'Smooth 4-Cyl + EAT6 · Chain Base',
          de: 'Ruhiger 4-Zyl. + EAT6 · Steuerkette',
          ru: 'Тихий 4-цил. + EAT6 · Цепь ГРМ'
        },
        remarkablePositives: {
          en: [
            'Refined four-cylinder paired with smooth Aisin EAT6 automatic',
            'No wet timing belt worries unlike the 1.2 PureTech',
            'Brisk 8.9s 0–100 km/h pace with confident overtaking',
            'Spacious 780 L boot and upscale i-Cockpit interior',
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
            'Просторный багажник 780 л и эффектный салон i-Cockpit',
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
          sprint0100: '9.5 s',
          topSpeed: '206 km/h',
          braking1000: '~35.8 m',
          brakeSetup: '@discs4',
          realWorldFuel: '7.5–8.5 L/100km',
          tankRange: '56 L (~700 km)',
          euroNorm: 'Euro 6b (Petrol)',
          taxInsurance: {
            en: '~€118/yr Tax · Mid Class',
            de: '~118 €/Jahr Steuer · Mittelklasse',
            ru: '~118 €/год налог · Средний класс'
          },
          serviceWear: '@tierMod',
          valueRetention: '@retMod',
          resaleDemand: '@demSteady',
          towingBraked: '1,350 kg (braked)'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.2,
            badges: {
              en: ['Smooth Aisin EAT6', 'Fluid @ 60k km'],
              de: ['Sanftes Aisin EAT6', 'Öl bei 60tkm'],
              ru: ['Плавный Aisin EAT6', 'ATF раз в 60 ткм']
            }
          },
          buildQualityRust: {
            score: 7.6,
            badges: {
              en: ['Galvanized Shell', 'Bold Build Fit'],
              de: ['Verzinkte Basis', 'Gute Verarbeitung'],
              ru: ['Оцинкованный кузов', 'Крепкая сборка']
            }
          },
          electronicsReliability: {
            score: 6.8,
            badges: {
              en: ['i-Cockpit Screens', 'Check Infotainment'],
              de: ['i-Cockpit-Displays', 'Infotainment prüfen'],
              ru: ['Экраны i-Cockpit', 'Проверить мультимедиа']
            }
          },
          rideNoiseComfort: {
            score: 7.9,
            badges: {
              en: ['Supple SUV Ride', 'Quiet @ 130 km/h'],
              de: ['Komfortables SUV', 'Leise bei 130 km/h'],
              ru: ['Мягкий ход SUV', 'Тихо на 130 км/ч']
            }
          },
          interiorQualityFeatures: {
            score: 8.2,
            badges: {
              en: ['Iconic i-Cockpit', 'Piano Toggle Keys'],
              de: ['Markantes Cockpit', 'Klaviertasten'],
              ru: ['Стильный i-Cockpit', 'Клавиши-тумблеры']
            }
          },
          visibilityManeuverability: {
            score: 6.7,
            badges: {
              en: ['11.2 m Turn Circle', 'Thick C-Pillars'],
              de: ['11,2 m Wendekreis', 'Breite C-Säulen'],
              ru: ['Разворот 11,2 м', 'Широкие стойки']
            }
          },
          safetyProtection: {
            score: 8.2,
            badges: {
              en: ['5★ Euro NCAP (2016)', 'Active Safety Pack'],
              de: ['5★ Euro NCAP (2016)', 'Assistenz-Paket'],
              ru: ['5★ Euro NCAP (2016)', 'Пакет ассистентов']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.8,
            badges: {
              en: ['3× ISOFIX Row 2', '7-Seat Flexibility'],
              de: ['3× ISOFIX Reihe 2', '7-Sitzer-Variabilität'],
              ru: ['3× ISOFIX 2-й ряд', '7-местный салон']
            }
          },
          interiorBootSpace: {
            score: 9.8,
            badges: {
              en: ['780 L Boot (5-Seat)', 'Removable 3rd Row'],
              de: ['780 L Kofferraum', 'Entnehmbare 3. Reihe'],
              ru: ['780 л багажник', 'Съёмный 3-й ряд']
            }
          },
          payloadTowing: {
            score: 7.8,
            badges: {
              en: ['1,350 kg (braked)', '585 kg Payload'],
              de: ['1.350 kg (braked)', '585 kg Zuladung'],
              ru: ['1 350 кг (braked)', '585 кг груза']
            }
          },
          accelerationOvertaking: {
            score: 6.5,
            badges: {
              en: ['8.9s 0–100 km/h', '206 km/h Top'],
              de: ['8,9s 0–100 km/h', '206 km/h Vmax'],
              ru: ['8,9с до 100 км/ч', '206 км/ч макс.']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light & Agile', 'Small Steering Wheel'],
              de: ['Leicht & agil', 'Kleines Lenkrad'],
              ru: ['Лёгкий и юркий', 'Малый руль']
            }
          },
          brakingPerformance: {
            score: 7.9,
            badges: {
              en: ['~35.8 m (100–0)', '4× Disc Brakes'],
              de: ['~35,8 m (100–0)', '4× Scheibenbremsen'],
              ru: ['~35,8 м (100–0)', '4× дисковые']
            }
          },
          efficiencyFuel: {
            score: 5.6,
            badges: {
              en: ['7.5–8.5 L/100km', 'Real-World Avg'],
              de: ['7,5–8,5 L/100km', 'Praxis-Schnitt'],
              ru: ['7,5–8,5 л/100 км', 'Реальный расход']
            }
          },
          taxInsuranceNorm: {
            score: 7.6,
            badges: {
              en: ['Euro 6b', 'Low-Mod Tax'],
              de: ['Euro 6b', 'Mäßige Steuer'],
              ru: ['Euro 6b', 'Умеренный налог']
            }
          },
          maintenanceRepairCosts: {
            score: 6.9,
            badges: {
              en: ['Chain · Watch Oil', 'Direct-Inj Valves'],
              de: ['Kette · Ölpflege', 'DI-Verkokung'],
              ru: ['Цепь · Масло', 'Нагар GDI']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Aisin EAT6 ATF fluid drain & fill',
                    de: 'EAT6-Automatikgetriebeöl-Wechsel (ATF)',
                    ru: 'Частичная замена масла ATF в EAT6'
                  },
                  cost: '€260–€380'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Iridium spark plugs & coolant check',
                    de: 'Iridium-Zündkerzen & Kühlmittelprüfung',
                    ru: 'Иридиевые свечи и проверка антифриза'
                  },
                  cost: '€160–€240'
                }
              ],
              critical: [
                {
                  when: { en: '90,000–140,000 km', de: '90.000–140.000 km', ru: '90–140 тыс. км' },
                  action: {
                    en: 'High-pressure fuel pump (HPFP) failure',
                    de: 'Hochdruckpumpe (HPFP) Defekt',
                    ru: 'Отказ топливного насоса высокого давления (ТНВД)'
                  },
                  cost: '€480–€850'
                },
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: {
                    en: 'Thermostat housing leak / timing chain tensioner',
                    de: 'Thermostatgehäuse undicht / Kettenspanner',
                    ru: 'Течь корпуса термостата / натяжитель цепи'
                  },
                  cost: '€420–€1,400'
                }
              ]
            }
          },
          depreciationResale: {
            score: 7.0,
            badges: {
              en: ['Fair Value', 'Steady Demand'],
              de: ['Guter Restwert', 'Solide Nachfrage'],
              ru: ['Честная цена', 'Ровный спрос']
            }
          }
        },
        isDefault: false,
        msrpPrice: '€34,550 New'
      },
      {
        id: '1.6-puretech-180',
        engineRef: 'psa-1.6-puretech-180',
        fuelType: 'petrol',
        hp: 180,
        defaultGearboxId: 'eat8',
        gearboxes: [{ id: 'eat8', isDefault: true, estUsedPrice: '€21,800' }],
        buyerFitGroup: 'petrol-turbo',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        fullName: '2018–2021 Peugeot 5008 1.6 PureTech 180 EAT8',
        engineBadge: '1.6L PureTech • 181 HP',
        engineSubLabel: {
          en: '1.6L Turbo 4-Cyl • Aisin EAT8',
          de: '1.6L Turbo 4-Zyl. • Aisin EAT8',
          ru: '1.6L турбо 4-цил. • Aisin EAT8'
        },
        originalMsrp: '€36,900 New',
        estUsedPrice: '€21,800',
        perkLabel: {
          en: 'Best Pure-Petrol Choice · EAT8',
          de: 'Bester Benziner · Kette + EAT8',
          ru: 'Лучший бензин · Цепь + EAT8'
        },
        remarkablePositives: {
          en: [
            'Best pure-petrol 5008: chain-driven 4-cyl with zero wet-belt risk',
            'Silky 8-speed Aisin EAT8 keeps highway rpm low and calm',
            'Strong 8.0s 0–100 km/h sprint makes overtaking effortless',
            'Full 780 L boot without any hybrid battery intrusion',
            'Euro 6d-TEMP / 6d petrol future-proofs city access'
          ],
          de: [
            'Bester reiner Benziner: Ketten-Vierzylinder ohne Ölbad-Riemen',
            'Sanfte 8-Stufen-Aisin-EAT8 für ruhige Autobahnfahrten',
            'Starke 8,0s 0–100 km/h für souveräne Überholmanöver',
            'Volle 780 L Kofferraum ohne Hybrid-Akku-Verlust',
            'Zukunftssicherer Euro-6d-Benziner für Innenstädte'
          ],
          ru: [
            'Лучший чистый бензин: цепной 4-цил. без ремня в масле',
            'Плавный 8-ст. автомат Aisin EAT8 держит низкие обороты',
            'Бодрые 8,0 с до 100 км/ч для лёгких обгонов',
            'Полные 780 л багажника без потери места под батарею',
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
          gearbox: {
            en: '8-Speed Torque Auto (EAT8)',
            de: '8-Stufen Wandler-Automatik (EAT8)',
            ru: '8-ст. Автомат (EAT8)'
          },
          clutchDmf: '@torqueConv',
          driveline: 'FWD · Open Diff',
          sprint0100: '8.7 s',
          topSpeed: '218 km/h',
          braking1000: '~35.6 m',
          brakeSetup: '@discs4',
          realWorldFuel: '7.4–8.2 L/100km',
          tankRange: '56 L (~715 km)',
          euroNorm: 'Euro 6d-TEMP / 6d (Petrol)',
          taxInsurance: {
            en: '~€132/yr Tax · Mid Class',
            de: '~132 €/Jahr Steuer · Mittelklasse',
            ru: '~132 €/год налог · Средний класс'
          },
          serviceWear: '@tierMod',
          valueRetention: '@retHigh',
          resaleDemand: '@demFast',
          towingBraked: '1,400 kg (braked)'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.6,
            badges: {
              en: ['Silky Aisin EAT8', 'Low Autobahn RPM'],
              de: ['Sanftes Aisin EAT8', 'Niedrige Drehzahl'],
              ru: ['Мягкий Aisin EAT8', 'Тихо на трассе']
            }
          },
          buildQualityRust: {
            score: 7.6,
            badges: {
              en: ['Galvanized Shell', 'Bold Build Fit'],
              de: ['Verzinkte Basis', 'Gute Verarbeitung'],
              ru: ['Оцинкованный кузов', 'Крепкая сборка']
            }
          },
          electronicsReliability: {
            score: 6.8,
            badges: {
              en: ['i-Cockpit Screens', 'Check Infotainment'],
              de: ['i-Cockpit-Displays', 'Infotainment prüfen'],
              ru: ['Экраны i-Cockpit', 'Проверить мультимедиа']
            }
          },
          rideNoiseComfort: {
            score: 7.9,
            badges: {
              en: ['Supple SUV Ride', 'Quiet @ 130 km/h'],
              de: ['Komfortables SUV', 'Leise bei 130 km/h'],
              ru: ['Мягкий ход SUV', 'Тихо на 130 км/ч']
            }
          },
          interiorQualityFeatures: {
            score: 8.2,
            badges: {
              en: ['Iconic i-Cockpit', 'Piano Toggle Keys'],
              de: ['Markantes Cockpit', 'Klaviertasten'],
              ru: ['Стильный i-Cockpit', 'Клавиши-тумблеры']
            }
          },
          visibilityManeuverability: {
            score: 6.7,
            badges: {
              en: ['11.2 m Turn Circle', 'Thick C-Pillars'],
              de: ['11,2 m Wendekreis', 'Breite C-Säulen'],
              ru: ['Разворот 11,2 м', 'Широкие стойки']
            }
          },
          safetyProtection: {
            score: 8.2,
            badges: {
              en: ['5★ Euro NCAP (2016)', 'Active Safety Pack'],
              de: ['5★ Euro NCAP (2016)', 'Assistenz-Paket'],
              ru: ['5★ Euro NCAP (2016)', 'Пакет ассистентов']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.8,
            badges: {
              en: ['3× ISOFIX Row 2', '7-Seat Flexibility'],
              de: ['3× ISOFIX Reihe 2', '7-Sitzer-Variabilität'],
              ru: ['3× ISOFIX 2-й ряд', '7-местный салон']
            }
          },
          interiorBootSpace: {
            score: 9.8,
            badges: {
              en: ['780 L Boot (5-Seat)', 'Removable 3rd Row'],
              de: ['780 L Kofferraum', 'Entnehmbare 3. Reihe'],
              ru: ['780 л багажник', 'Съёмный 3-й ряд']
            }
          },
          payloadTowing: {
            score: 7.9,
            badges: {
              en: ['1,400 kg (braked)', '585 kg Payload'],
              de: ['1.400 kg (braked)', '585 kg Zuladung'],
              ru: ['1 400 кг (braked)', '585 кг груза']
            }
          },
          accelerationOvertaking: {
            score: 7.2,
            badges: {
              en: ['8.0s 0–100 km/h', '222 km/h Top'],
              de: ['8,0s 0–100 km/h', '222 km/h Vmax'],
              ru: ['8,0с до 100 км/ч', '222 км/ч макс.']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light & Agile', 'Small Steering Wheel'],
              de: ['Leicht & agil', 'Kleines Lenkrad'],
              ru: ['Лёгкий и юркий', 'Малый руль']
            }
          },
          brakingPerformance: {
            score: 8,
            badges: {
              en: ['~35.6 m (100–0)', '4× Disc Brakes'],
              de: ['~35,6 m (100–0)', '4× Scheibenbremsen'],
              ru: ['~35,6 м (100–0)', '4× дисковые']
            }
          },
          efficiencyFuel: {
            score: 5.8,
            badges: {
              en: ['7.4–8.2 L/100km', 'Real-World Avg'],
              de: ['7,4–8,2 L/100km', 'Praxis-Schnitt'],
              ru: ['7,4–8,2 л/100 км', 'Реальный расход']
            }
          },
          taxInsuranceNorm: {
            score: 7.3,
            badges: {
              en: ['Euro 6d Petrol', 'Moderate Tax'],
              de: ['Euro 6d Benziner', 'Mittlere Steuer'],
              ru: ['Euro 6d бензин', 'Средний налог']
            }
          },
          maintenanceRepairCosts: {
            score: 7.4,
            badges: {
              en: ['Clean Oil 10–15k', 'No Wet-Belt Bill'],
              de: ['Öl alle 10–15tkm', 'Kein Riemen-Risiko'],
              ru: ['Масло 10–15 ткм', 'Без замены ремня']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Aisin EAT8 ATF fluid drain & fill',
                    de: 'EAT8-Getriebeölwechsel (ATF)',
                    ru: 'Частичная замена ATF в EAT8'
                  },
                  cost: '€320–€460'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Spark plugs & ignition coil check',
                    de: 'Zündkerzen & Zündspulen prüfen',
                    ru: 'Свечи и проверка катушек зажигания'
                  },
                  cost: '€170–€260'
                }
              ],
              critical: [
                {
                  when: { en: '100,000–160,000 km', de: '100.000–160.000 km', ru: '100–160 тыс. км' },
                  action: {
                    en: 'Thermostat housing leak or HPFP wear',
                    de: 'Thermostatgehäuse undicht / HPFP-Verschleiß',
                    ru: 'Течь корпуса термостата / износ ТНВД'
                  },
                  cost: '€450–€880'
                },
                {
                  when: { en: '150,000+ km', de: '150.000+ km', ru: '150 000+ км' },
                  action: {
                    en: 'Timing chain & guide rail stretch',
                    de: 'Steuerkette & Führungsschienen gelängt',
                    ru: 'Растяжение цепи и износ направляющих'
                  },
                  cost: '€950–€1,450'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Strong Demand', 'Best Petrol Resale'],
              de: ['Hohe Nachfrage', 'Bester Benziner'],
              ru: ['Высокий спрос', 'Лучший бензин']
            }
          }
        },
        isDefault: false,
        msrpPrice: '€38,400 New'
      },
      {
        id: '1.6-bluehdi-120',
        engineRef: 'psa-1.6-bluehdi-120',
        fuelType: 'diesel',
        hp: 120,
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: true, estUsedPrice: '€16,200' },
          {
            id: 'eat6',
            isDefault: false,
            estUsedPrice: '€17,400',
            specOverrides: { sprint0100: '12.2 s', topSpeed: '184 km/h', realWorldFuel: '5.4–6.0 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 4.5 }, efficiencyFuel: { score: 7.9 } }
          }
        ],
        buyerFitGroup: 'diesel-cruiser',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        fullName: '2017–2018 Peugeot 5008 1.6 BlueHDi 120',
        engineBadge: '1.6L BlueHDi • 120 HP',
        engineSubLabel: {
          en: '1.6L Turbo Diesel • 6-MT / EAT6',
          de: '1.6L Turbodiesel • 6-Gang / EAT6',
          ru: '1.6L турбодизель • 6-МКПП / EAT6'
        },
        originalMsrp: '€31,400 New',
        estUsedPrice: '€16,200',
        perkLabel: {
          en: 'Proven DV6 Diesel · Watch AdBlue Tank',
          de: 'Bewährter DV6-Diesel · AdBlue-Tank prüfen',
          ru: 'Проверенный DV6 · Проверить бак AdBlue'
        },
        remarkablePositives: {
          en: [
            'Extremely frugal 4.8–5.6 L/100km highway cruising',
            'Dry timing belt (no wet-belt risk, no 7 mm cam chain)',
            'Stout 300 Nm torque handles family loads calmly',
            'Low used entry price with long 1,000+ km tank range',
            'Full 780 L boot with flat folding floor'
          ],
          de: [
            'Extrem sparsame 4,8–5,6 L/100km im Alltag',
            'Trockener Zahnriemen (kein Ölbad, keine 7-mm-Kette)',
            'Solide 300 Nm für entspannte Familienfahrten',
            'Günstiger Einstieg mit über 1.000 km Reichweite',
            'Volle 780 L Kofferraum mit ebenem Ladeboden'
          ],
          ru: [
            'Очень экономичный расход 4,8–5,6 л/100 км в жизни',
            'Сухой ремень ГРМ (без ремня в масле и 7-мм цепи)',
            'Тяговитые 300 Н·м для спокойных семейных поездок',
            'Доступная цена и свыше 1 000 км запаса хода',
            'Полный багажник 780 л с ровным полом'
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
          sprint0100: '11.8 s',
          topSpeed: '188 km/h',
          braking1000: '~36.2 m',
          brakeSetup: '@discs4',
          realWorldFuel: '5.1–5.7 L/100km',
          tankRange: '56 L (~1,035 km)',
          euroNorm: 'Euro 6b (Diesel · AdBlue)',
          taxInsurance: {
            en: '~€168/yr Tax · Mid Class',
            de: '~168 €/Jahr Steuer · Mittelklasse',
            ru: '~168 €/год налог · Средний класс'
          },
          serviceWear: '@tierLowMod',
          valueRetention: '@retMod',
          resaleDemand: '@demSteady',
          towingBraked: '1,200 kg (braked)'
        },
        subStats: {
          transmissionDriveline: {
            score: 7.9,
            badges: {
              en: ['Simple 6-MT', 'Aisin EAT6 Opt.'],
              de: ['Solides 6-Gang', 'Aisin EAT6 opt.'],
              ru: ['Простая 6-МКПП', 'Опц. Aisin EAT6']
            }
          },
          buildQualityRust: {
            score: 7.6,
            badges: {
              en: ['Galvanized Shell', 'Bold Build Fit'],
              de: ['Verzinkte Basis', 'Gute Verarbeitung'],
              ru: ['Оцинкованный кузов', 'Крепкая сборка']
            }
          },
          electronicsReliability: {
            score: 6.8,
            badges: {
              en: ['i-Cockpit Screens', 'Check Infotainment'],
              de: ['i-Cockpit-Displays', 'Infotainment prüfen'],
              ru: ['Экраны i-Cockpit', 'Проверить мультимедиа']
            }
          },
          rideNoiseComfort: {
            score: 7.9,
            badges: {
              en: ['Supple SUV Ride', 'Quiet @ 130 km/h'],
              de: ['Komfortables SUV', 'Leise bei 130 km/h'],
              ru: ['Мягкий ход SUV', 'Тихо на 130 км/ч']
            }
          },
          interiorQualityFeatures: {
            score: 8.2,
            badges: {
              en: ['Iconic i-Cockpit', 'Piano Toggle Keys'],
              de: ['Markantes Cockpit', 'Klaviertasten'],
              ru: ['Стильный i-Cockpit', 'Клавиши-тумблеры']
            }
          },
          visibilityManeuverability: {
            score: 6.7,
            badges: {
              en: ['11.2 m Turn Circle', 'Thick C-Pillars'],
              de: ['11,2 m Wendekreis', 'Breite C-Säulen'],
              ru: ['Разворот 11,2 м', 'Широкие стойки']
            }
          },
          safetyProtection: {
            score: 8.2,
            badges: {
              en: ['5★ Euro NCAP (2016)', 'Active Safety Pack'],
              de: ['5★ Euro NCAP (2016)', 'Assistenz-Paket'],
              ru: ['5★ Euro NCAP (2016)', 'Пакет ассистентов']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.8,
            badges: {
              en: ['3× ISOFIX Row 2', '7-Seat Flexibility'],
              de: ['3× ISOFIX Reihe 2', '7-Sitzer-Variabilität'],
              ru: ['3× ISOFIX 2-й ряд', '7-местный салон']
            }
          },
          interiorBootSpace: {
            score: 9.8,
            badges: {
              en: ['780 L Boot (5-Seat)', 'Removable 3rd Row'],
              de: ['780 L Kofferraum', 'Entnehmbare 3. Reihe'],
              ru: ['780 л багажник', 'Съёмный 3-й ряд']
            }
          },
          payloadTowing: {
            score: 7.5,
            badges: {
              en: ['1,200 kg (braked)', '585 kg Payload'],
              de: ['1.200 kg (braked)', '585 kg Zuladung'],
              ru: ['1 200 кг (braked)', '585 кг груза']
            }
          },
          accelerationOvertaking: {
            score: 4.8,
            badges: {
              en: ['11.2s 0–100 km/h', '189 km/h Top'],
              de: ['11,2s 0–100 km/h', '189 km/h Vmax'],
              ru: ['11,2с до 100 км/ч', '189 км/ч макс.']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light & Agile', 'Small Steering Wheel'],
              de: ['Leicht & agil', 'Kleines Lenkrad'],
              ru: ['Лёгкий и юркий', 'Малый руль']
            }
          },
          brakingPerformance: {
            score: 7.6,
            badges: {
              en: ['~36.2 m (100–0)', '4× Disc Brakes'],
              de: ['~36,2 m (100–0)', '4× Scheibenbremsen'],
              ru: ['~36,2 м (100–0)', '4× дисковые']
            }
          },
          efficiencyFuel: {
            score: 8.2,
            badges: {
              en: ['5.1–5.7 L/100km', 'Real-World Avg'],
              de: ['5,1–5,7 L/100km', 'Praxis-Schnitt'],
              ru: ['5,1–5,7 л/100 км', 'Реальный расход']
            }
          },
          taxInsuranceNorm: {
            score: 6.6,
            badges: {
              en: ['Euro 6b Diesel', 'Moderate Tax'],
              de: ['Euro 6b Diesel', 'Mittlere Steuer'],
              ru: ['Euro 6b дизель', 'Средний налог']
            }
          },
          maintenanceRepairCosts: {
            score: 7.5,
            badges: {
              en: ['Dry Timing Belt', 'AdBlue Watch'],
              de: ['Trockenriemen', 'AdBlue-Risiko'],
              ru: ['Сухой ремень ГРМ', 'Бак AdBlue']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '10 yrs / 160–180,000 km', de: '10 Jahre / 160–180.000 km', ru: '10 лет / 160–180 тыс. км' },
                  action: {
                    en: 'Timing belt kit + water pump replacement',
                    de: 'Zahnriemen-Satz + Wasserpumpe erneuern',
                    ru: 'Замена комплекта ремня ГРМ и помпы'
                  },
                  cost: '€650–€950'
                },
                {
                  when: { en: '120,000 km', de: '120.000 km', ru: '120 000 км' },
                  action: {
                    en: 'Eolys DPF fluid pouch refill/replacement',
                    de: 'Eolys-DPF-Additiv erneuern',
                    ru: 'Замена/доливка жидкости Eolys для DPF'
                  },
                  cost: '€240–€380'
                }
              ],
              critical: [
                {
                  when: { en: '70,000–160,000 km', de: '70.000–160.000 km', ru: '70–160 тыс. км' },
                  action: {
                    en: 'AdBlue tank / urea pump failure (crystallization)',
                    de: 'AdBlue-Tank / Förderpumpe Defekt',
                    ru: 'Отказ бака и насоса AdBlue (кристаллизация)'
                  },
                  cost: '€950–€1,400'
                },
                {
                  when: { en: '80,000–150,000 km', de: '80.000–150.000 km', ru: '80–150 тыс. км' },
                  action: {
                    en: 'AdBlue dosing injector clogging / NOx sensor',
                    de: 'AdBlue-Dosierdüse verstopft / NOx-Sensor',
                    ru: 'Засор форсунки AdBlue / датчик NOx'
                  },
                  cost: '€350–€680'
                }
              ]
            }
          },
          depreciationResale: {
            score: 7.0,
            badges: {
              en: ['Budget Diesel', 'Solid Value'],
              de: ['Günstiger Diesel', 'Stabiler Wert'],
              ru: ['Выгодный дизель', 'Хороший спрос']
            }
          }
        },
        isDefault: false,
        msrpPrice: '€31,150 New'
      },
      {
        id: '1.5-bluehdi-130',
        engineRef: 'psa-1.5-bluehdi-130',
        fuelType: 'diesel',
        hp: 130,
        defaultGearboxId: '6-mt',
        gearboxes: [
          { id: '6-mt', isDefault: false, estUsedPrice: '€18,700' },
          {
            id: 'eat8',
            isDefault: true,
            estUsedPrice: '€19,900',
            specOverrides: { sprint0100: '11.8 s', topSpeed: '190 km/h', realWorldFuel: '5.5–6.1 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 4.9 }, efficiencyFuel: { score: 7.8 } }
          }
        ],
        buyerFitGroup: 'diesel-cruiser',
        dossierGroup: 'standard-chassis',
        isDefault: true,
        drivetrain: 'FWD',
        fullName: '2018–2024 Peugeot 5008 1.5 BlueHDi 130',
        engineBadge: '1.5L BlueHDi • 131 HP',
        engineSubLabel: {
          en: '1.5L Turbo Diesel • 6-MT / EAT8',
          de: '1.5L Turbodiesel • 6-Gang / EAT8',
          ru: '1.5L турбодизель • 6-МКПП / EAT8'
        },
        originalMsrp: '€33,200 New',
        estUsedPrice: '€19,900',
        perkLabel: {
          en: 'German Market Sweet Spot · Check 7→8mm Chain',
          de: 'Markt-Bestseller · 7→8-mm-Kette prüfen',
          ru: 'Хит рынка · Проверить цепь 7→8 мм'
        },
        remarkablePositives: {
          en: [
            'Best-selling Euro 6d diesel with ~1,000 km real tank range',
            'Crisp 8-speed Aisin EAT8 option pairs effortlessly on motorways',
            'Broad EU/DE facelift Allure Pack supply at fair used prices',
            'Full 780 L boot with flat load floor & high seating',
            'Strong resale demand from European commuters'
          ],
          de: [
            'Beliebtester Euro-6d-Diesel mit ~1.000 km Praxisreichweite',
            'Sanfte 8-Stufen-Aisin-EAT8 perfekt für lange Autobahnfahrten',
            'Sehr breites Facelift-Allure-Pack-Angebot auf dem Markt',
            'Volle 780 L Kofferraum und bequeme hohe Sitzposition',
            'Starke Nachfrage und guter Wiederverkauf bei Pendlern'
          ],
          ru: [
            'Самый популярный дизель Euro 6d с запасом хода ~1 000 км',
            'Отличный опциональный 8-ст. автомат Aisin EAT8 для трассы',
            'Широкий выбор рестайлингов Allure Pack по честным ценам',
            'Полный багажник 780 л и удобная высокая посадка',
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
          sprint0100: '11.4 s',
          topSpeed: '191 km/h',
          braking1000: '~36.0 m',
          brakeSetup: '@discs4',
          realWorldFuel: '5.3–5.9 L/100km',
          tankRange: '56 L (~1,000 km)',
          euroNorm: 'Euro 6d-TEMP / 6d (Diesel)',
          taxInsurance: {
            en: '~€196/yr Tax · Mid Class',
            de: '~196 €/Jahr Steuer · Mittelklasse',
            ru: '~196 €/год налог · Средний класс'
          },
          serviceWear: '@tierMod',
          valueRetention: '@retHigh',
          resaleDemand: '@demFast',
          towingBraked: '1,400 kg (braked)'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.2,
            badges: {
              en: ['6-MT Standard', 'EAT8 Sweet Spot'],
              de: ['6-Gang Serie', 'EAT8 Empfehlung'],
              ru: ['6-МКПП база', 'Хит Aisin EAT8']
            }
          },
          buildQualityRust: {
            score: 7.6,
            badges: {
              en: ['Galvanized Shell', 'Bold Build Fit'],
              de: ['Verzinkte Basis', 'Gute Verarbeitung'],
              ru: ['Оцинкованный кузов', 'Крепкая сборка']
            }
          },
          electronicsReliability: {
            score: 6.8,
            badges: {
              en: ['i-Cockpit Screens', 'Check Infotainment'],
              de: ['i-Cockpit-Displays', 'Infotainment prüfen'],
              ru: ['Экраны i-Cockpit', 'Проверить мультимедиа']
            }
          },
          rideNoiseComfort: {
            score: 7.9,
            badges: {
              en: ['Supple SUV Ride', 'Quiet @ 130 km/h'],
              de: ['Komfortables SUV', 'Leise bei 130 km/h'],
              ru: ['Мягкий ход SUV', 'Тихо на 130 км/ч']
            }
          },
          interiorQualityFeatures: {
            score: 8.2,
            badges: {
              en: ['Iconic i-Cockpit', 'Piano Toggle Keys'],
              de: ['Markantes Cockpit', 'Klaviertasten'],
              ru: ['Стильный i-Cockpit', 'Клавиши-тумблеры']
            }
          },
          visibilityManeuverability: {
            score: 6.7,
            badges: {
              en: ['11.2 m Turn Circle', 'Thick C-Pillars'],
              de: ['11,2 m Wendekreis', 'Breite C-Säulen'],
              ru: ['Разворот 11,2 м', 'Широкие стойки']
            }
          },
          safetyProtection: {
            score: 8.2,
            badges: {
              en: ['5★ Euro NCAP (2016)', 'Active Safety Pack'],
              de: ['5★ Euro NCAP (2016)', 'Assistenz-Paket'],
              ru: ['5★ Euro NCAP (2016)', 'Пакет ассистентов']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.8,
            badges: {
              en: ['3× ISOFIX Row 2', '7-Seat Flexibility'],
              de: ['3× ISOFIX Reihe 2', '7-Sitzer-Variabilität'],
              ru: ['3× ISOFIX 2-й ряд', '7-местный салон']
            }
          },
          interiorBootSpace: {
            score: 9.8,
            badges: {
              en: ['780 L Boot (5-Seat)', 'Removable 3rd Row'],
              de: ['780 L Kofferraum', 'Entnehmbare 3. Reihe'],
              ru: ['780 л багажник', 'Съёмный 3-й ряд']
            }
          },
          payloadTowing: {
            score: 7.9,
            badges: {
              en: ['1,400 kg (braked)', '585 kg Payload'],
              de: ['1.400 kg (braked)', '585 kg Zuladung'],
              ru: ['1 400 кг (braked)', '585 кг груза']
            }
          },
          accelerationOvertaking: {
            score: 5.1,
            badges: {
              en: ['10.8s 0–100 km/h', '192 km/h Top'],
              de: ['10,8s 0–100 km/h', '192 km/h Vmax'],
              ru: ['10,8с до 100 км/ч', '192 км/ч макс.']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light & Agile', 'Small Steering Wheel'],
              de: ['Leicht & agil', 'Kleines Lenkrad'],
              ru: ['Лёгкий и юркий', 'Малый руль']
            }
          },
          brakingPerformance: {
            score: 7.7,
            badges: {
              en: ['~36.0 m (100–0)', '4× Disc Brakes'],
              de: ['~36,0 m (100–0)', '4× Scheibenbremsen'],
              ru: ['~36,0 м (100–0)', '4× дисковые']
            }
          },
          efficiencyFuel: {
            score: 8,
            badges: {
              en: ['5.3–5.9 L/100km', 'Real-World Avg'],
              de: ['5,3–5,9 L/100km', 'Praxis-Schnitt'],
              ru: ['5,3–5,9 л/100 км', 'Реальный расход']
            }
          },
          taxInsuranceNorm: {
            score: 6.7,
            badges: {
              en: ['Euro 6d Diesel', 'Moderate Tax'],
              de: ['Euro 6d Diesel', 'Mittlere Steuer'],
              ru: ['Euro 6d дизель', 'Средний налог']
            }
          },
          maintenanceRepairCosts: {
            score: 6.7,
            badges: {
              en: ['Dry Belt + Chain', 'Check AdBlue'],
              de: ['Riemen + Kette', 'AdBlue prüfen'],
              ru: ['Ремень + цепь', 'Проверить AdBlue']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '10 yrs / 160–180,000 km', de: '10 Jahre / 160–180.000 km', ru: '10 лет / 160–180 тыс. км' },
                  action: {
                    en: 'Dry timing belt kit + water pump replacement',
                    de: 'Zahnriemen-Satz + Wasserpumpe erneuern',
                    ru: 'Замена комплекта ремня ГРМ и помпы'
                  },
                  cost: '€650–€950'
                },
                {
                  when: { en: '60,000 km (EAT8)', de: '60.000 km (EAT8)', ru: '60 000 км (EAT8)' },
                  action: {
                    en: 'Aisin EAT8 ATF fluid drain & fill',
                    de: 'EAT8-Getriebeölwechsel (ATF)',
                    ru: 'Частичная замена масла ATF в EAT8'
                  },
                  cost: '€320–€460'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–130,000 km', de: '80.000–130.000 km', ru: '80–130 тыс. км' },
                  action: {
                    en: '7 mm → 8 mm camshaft chain retrofit (pre-02/2023)',
                    de: '7-mm- → 8-mm-Nockenwellenkette umrüsten',
                    ru: 'Замена 7-мм цепи распредвалов на 8-мм (до 02/2023)'
                  },
                  cost: '€1,400–€2,200'
                },
                {
                  when: { en: '70,000–150,000 km', de: '70.000–150.000 km', ru: '70–150 тыс. км' },
                  action: {
                    en: 'AdBlue tank / urea pump failure',
                    de: 'AdBlue-Tank / Förderpumpe Defekt',
                    ru: 'Отказ бака и насоса AdBlue'
                  },
                  cost: '€950–€1,400'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['Top Demand', 'Strong Resale'],
              de: ['Top-Nachfrage', 'Hoher Restwert'],
              ru: ['Высокий спрос', 'Отличная ликв.']
            }
          }
        },
        msrpPrice: '€35,900 New'
      },
      {
        id: '2.0-bluehdi-150',
        engineRef: 'psa-2.0-bluehdi-150',
        fuelType: 'diesel',
        hp: 150,
        defaultGearboxId: '6-mt',
        gearboxes: [{ id: '6-mt', isDefault: true, estUsedPrice: '€18,900' }],
        buyerFitGroup: 'diesel-cruiser',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        fullName: '2017–2018 Peugeot 5008 2.0 BlueHDi 150',
        engineBadge: '2.0L BlueHDi • 150 HP',
        engineSubLabel: {
          en: '2.0L Turbo Diesel • 6-Speed Manual',
          de: '2.0L Turbodiesel • 6-Gang-Schaltgetriebe',
          ru: '2.0L турбодизель • 6-ст. МКПП'
        },
        originalMsrp: '€34,200 New',
        estUsedPrice: '€18,900',
        perkLabel: {
          en: 'Long-Life 2.0L DW10 · 370 Nm',
          de: 'Langlebiger 2.0L DW10 · 370 Nm',
          ru: 'Неубиваемый 2.0L DW10 · 370 Н·м'
        },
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
            'Euro 6b only — pre-facelift model years (2017–2018)',
            'Heavier nose makes tight city turns feel slightly firmer'
          ],
          de: [
            'Höhere Diesel-Steuer & Versicherung als 1.5/1.6-Motoren',
            'Nur mit 6-Gang-Schaltgetriebe (keine Automatik beim 150er)',
            'AdBlue-Tank / Pumpe bleibt ein bekanntes Risiko',
            'Nur Euro 6b — ausschließlich Vor-Facelift (2017–2018)',
            'Schwerere Front wirkt in engen Kurven etwas behäbiger'
          ],
          ru: [
            'Выше налог и страховка, чем у 1.5/1.6 дизелей',
            'Только 6-ст. механика (автомат для 150 л.с. не предлагался)',
            'Бак/насос AdBlue остаётся потенциальной тратой',
            'Только Euro 6b — дорестайлинговые годы (2017–2018)',
            'Тяжелее передок в узких городских поворотах'
          ]
        },
        specOverrides: {
          engineName: '2.0L BlueHDi 150 (DW10FD)',
          gearbox: '@manual6',
          clutchDmf: '@clutchDmf',
          driveline: 'FWD · Open Diff',
          sprint0100: '10.0 s',
          topSpeed: '206 km/h',
          braking1000: '~35.8 m',
          brakeSetup: '@discs4',
          realWorldFuel: '5.6–6.4 L/100km',
          tankRange: '56 L (~930 km)',
          euroNorm: 'Euro 6b (Diesel · AdBlue)',
          taxInsurance: {
            en: '~€238/yr Tax · Mid-High Class',
            de: '~238 €/Jahr Steuer · Mittel-Hoch',
            ru: '~238 €/год налог · Выше среднего'
          },
          serviceWear: '@tierLowMod',
          valueRetention: '@retHigh',
          resaleDemand: '@demSteady',
          towingBraked: '1,800 kg (braked)'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.1,
            badges: {
              en: ['Robust 6-MT', 'Strong DMF Load'],
              de: ['Robustes 6-Gang', 'ZMS beachten'],
              ru: ['Крепкая 6-МКПП', 'Следить за ДММ']
            }
          },
          buildQualityRust: {
            score: 7.6,
            badges: {
              en: ['Galvanized Shell', 'Bold Build Fit'],
              de: ['Verzinkte Basis', 'Gute Verarbeitung'],
              ru: ['Оцинкованный кузов', 'Крепкая сборка']
            }
          },
          electronicsReliability: {
            score: 6.8,
            badges: {
              en: ['i-Cockpit Screens', 'Check Infotainment'],
              de: ['i-Cockpit-Displays', 'Infotainment prüfen'],
              ru: ['Экраны i-Cockpit', 'Проверить мультимедиа']
            }
          },
          rideNoiseComfort: {
            score: 7.9,
            badges: {
              en: ['Supple SUV Ride', 'Quiet @ 130 km/h'],
              de: ['Komfortables SUV', 'Leise bei 130 km/h'],
              ru: ['Мягкий ход SUV', 'Тихо на 130 км/ч']
            }
          },
          interiorQualityFeatures: {
            score: 8.2,
            badges: {
              en: ['Iconic i-Cockpit', 'Piano Toggle Keys'],
              de: ['Markantes Cockpit', 'Klaviertasten'],
              ru: ['Стильный i-Cockpit', 'Клавиши-тумблеры']
            }
          },
          visibilityManeuverability: {
            score: 6.7,
            badges: {
              en: ['11.2 m Turn Circle', 'Thick C-Pillars'],
              de: ['11,2 m Wendekreis', 'Breite C-Säulen'],
              ru: ['Разворот 11,2 м', 'Широкие стойки']
            }
          },
          safetyProtection: {
            score: 8.2,
            badges: {
              en: ['5★ Euro NCAP (2016)', 'Active Safety Pack'],
              de: ['5★ Euro NCAP (2016)', 'Assistenz-Paket'],
              ru: ['5★ Euro NCAP (2016)', 'Пакет ассистентов']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.8,
            badges: {
              en: ['3× ISOFIX Row 2', '7-Seat Flexibility'],
              de: ['3× ISOFIX Reihe 2', '7-Sitzer-Variabilität'],
              ru: ['3× ISOFIX 2-й ряд', '7-местный салон']
            }
          },
          interiorBootSpace: {
            score: 9.8,
            badges: {
              en: ['780 L Boot (5-Seat)', 'Removable 3rd Row'],
              de: ['780 L Kofferraum', 'Entnehmbare 3. Reihe'],
              ru: ['780 л багажник', 'Съёмный 3-й ряд']
            }
          },
          payloadTowing: {
            score: 8.7,
            badges: {
              en: ['1,800 kg (braked)', '585 kg Payload'],
              de: ['1.800 kg (braked)', '585 kg Zuladung'],
              ru: ['1 800 кг (braked)', '585 кг груза']
            }
          },
          accelerationOvertaking: {
            score: 6.2,
            badges: {
              en: ['9.6s 0–100 km/h', '207 km/h Top'],
              de: ['9,6s 0–100 km/h', '207 km/h Vmax'],
              ru: ['9,6с до 100 км/ч', '207 км/ч макс.']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light & Agile', 'Small Steering Wheel'],
              de: ['Leicht & agil', 'Kleines Lenkrad'],
              ru: ['Лёгкий и юркий', 'Малый руль']
            }
          },
          brakingPerformance: {
            score: 7.9,
            badges: {
              en: ['~35.8 m (100–0)', '4× Disc Brakes'],
              de: ['~35,8 m (100–0)', '4× Scheibenbremsen'],
              ru: ['~35,8 м (100–0)', '4× дисковые']
            }
          },
          efficiencyFuel: {
            score: 7.6,
            badges: {
              en: ['5.6–6.4 L/100km', 'Real-World Avg'],
              de: ['5,6–6,4 L/100km', 'Praxis-Schnitt'],
              ru: ['5,6–6,4 л/100 км', 'Реальный расход']
            }
          },
          taxInsuranceNorm: {
            score: 5.6,
            badges: {
              en: ['Euro 6b 2.0L', 'Higher Tax Tier'],
              de: ['Euro 6b 2.0L', 'Höhere Steuer'],
              ru: ['Euro 6b 2.0L', 'Выше налог']
            }
          },
          maintenanceRepairCosts: {
            score: 8,
            badges: {
              en: ['Dry Belt @ 180k', 'Low Core Faults'],
              de: ['Riemen bei 180tkm', 'Wenige Defekte'],
              ru: ['Ремень на 180 ткм', 'Надёжный блок']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '10 yrs / 160–180,000 km', de: '10 Jahre / 160–180.000 km', ru: '10 лет / 160–180 тыс. км' },
                  action: {
                    en: 'Timing belt kit + water pump replacement',
                    de: 'Zahnriemen-Satz + Wasserpumpe erneuern',
                    ru: 'Замена комплекта ремня ГРМ и помпы'
                  },
                  cost: '€680–€980'
                },
                {
                  when: { en: '120,000–140,000 km', de: '120.000–140.000 km', ru: '120–140 тыс. км' },
                  action: {
                    en: 'Eolys DPF fluid & glow plugs check',
                    de: 'Eolys-DPF-Additiv & Glühkerzen prüfen',
                    ru: 'Жидкость Eolys для DPF и свечи накала'
                  },
                  cost: '€280–€450'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–160,000 km', de: '80.000–160.000 km', ru: '80–160 тыс. км' },
                  action: {
                    en: 'AdBlue tank / urea pump crystallization',
                    de: 'AdBlue-Tank / Förderpumpe Defekt',
                    ru: 'Отказ бака и насоса AdBlue'
                  },
                  cost: '€950–€1,400'
                },
                {
                  when: { en: '160,000–210,000 km', de: '160.000–210.000 km', ru: '160–210 тыс. км' },
                  action: {
                    en: 'Dual-mass flywheel wear (6-MT high torque)',
                    de: 'Zweimassenschwungrad-Verschleiß (370 Nm)',
                    ru: 'Износ двухмассового маховика (370 Н·м)'
                  },
                  cost: '€1,200–€1,700'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.2,
            badges: {
              en: ['Enthusiast Diesel', 'High Retention'],
              de: ['Gesuchter Diesel', 'Hoher Werterhalt'],
              ru: ['Ценный дизель', 'Высокий остаток']
            }
          }
        },
        isDefault: false,
        msrpPrice: '€34,850 New'
      },
      {
        id: '2.0-bluehdi-180',
        engineRef: 'psa-2.0-bluehdi-180',
        fuelType: 'diesel',
        hp: 177,
        defaultGearboxId: 'eat8',
        gearboxes: [
          { id: 'eat8', isDefault: true, estUsedPrice: '€22,400' },
          {
            id: 'eat6',
            isDefault: false,
            estUsedPrice: '€20,900',
            specOverrides: { sprint0100: '9.8 s', topSpeed: '208 km/h', realWorldFuel: '6.2–7.0 L/100km' },
            subStatDeltas: { accelerationOvertaking: { score: 6.2 }, efficiencyFuel: { score: 7 } }
          }
        ],
        buyerFitGroup: 'diesel-cruiser',
        dossierGroup: 'standard-chassis',
        drivetrain: 'FWD',
        fullName: '2017–2020 Peugeot 5008 2.0 BlueHDi 180',
        engineBadge: '2.0L BlueHDi • 177 HP',
        engineSubLabel: {
          en: '2.0L Turbo Diesel • EAT8 / EAT6',
          de: '2.0L Turbodiesel • EAT8 / EAT6',
          ru: '2.0L турбодизель • EAT8 / EAT6'
        },
        originalMsrp: '€40,500 New',
        estUsedPrice: '€22,400',
        perkLabel: {
          en: 'King of Autobahn · 400 Nm + EAT8',
          de: 'Autobahn-König · 400 Nm + EAT8',
          ru: 'Король трассы · 400 Н·м + EAT8'
        },
        remarkablePositives: {
          en: [
            'Huge 400 Nm torque paired with silky Aisin EAT8 / EAT6 auto',
            'Bulletproof DW10FC 2.0L block built for high-mileage cruising',
            '1,800 kg braked towing capacity leads the entire P87 lineup',
            'No wet timing belt and zero fragile 7 mm cam chain risk',
            'Strong used desirability keeps resale values firmly anchored'
          ],
          de: [
            'Kräftige 400 Nm mit geschmeidiger Aisin-EAT8 / EAT6-Automatik',
            'Sehr robuster DW10FC-2.0L-Block für hohe Langstrecken-Laufleistungen',
            '1.800 kg gebremste Anhängelast — Bestwert aller 5008-Motoren',
            'Weder Ölbad-Zahnriemen noch anfällige 7-mm-Kette',
            'Hohe Nachfrage unter Vielfahrern stützt den Restwert'
          ],
          ru: [
            'Мощные 400 Н·м с плавным автоматом Aisin EAT8 / EAT6',
            'Неубиваемый блок 2.0L DW10FC для больших трассовых пробегов',
            '1 800 кг прицепа — лучший показатель в линейке 5008',
            'Нет ни ремня в масле, ни проблемной 7-мм цепи',
            'Высокий спрос у путешественников держит цену'
          ]
        },
        notableNegatives: {
          en: [
            'Highest annual road tax & insurance among non-hybrid 5008s',
            'AdBlue tank / urea pump failure still applies',
            'Discontinued at the late-2020 facelift (harder to find clean)',
            'Heavier front axle adds slight firmness over sharp bumps',
            'Unsuitable for short city-only commutes'
          ],
          de: [
            'Höchste Steuer & Versicherung aller reinen Verbrenner-5008',
            'AdBlue-Tank / Förderpumpe bleibt als Risiko erhalten',
            'Mit dem Facelift Ende 2020 eingestellt (seltener am Markt)',
            'Schwerere Vorderachse wirkt über harte Kanten etwas straffer',
            'Für reine Stadtkurzstrecken nicht sinnvoll'
          ],
          ru: [
            'Самый высокий налог и страховка среди негибридных 5008',
            'Риск поломки бака/насоса AdBlue сохраняется',
            'Снят с производства к рестайлингу 2020 года (редкий на рынке)',
            'Тяжёлый передок чуть жёстче проходит резкие стыки',
            'Не подходит для коротких городских поездок'
          ]
        },
        specOverrides: {
          engineName: '2.0L BlueHDi 180 (DW10FC)',
          gearbox: {
            en: '8-Speed Torque Auto (EAT8)',
            de: '8-Stufen Wandler-Automatik (EAT8)',
            ru: '8-ст. Автомат (EAT8)'
          },
          clutchDmf: '@torqueConv',
          driveline: 'FWD · Open Diff',
          sprint0100: '9.4 s',
          topSpeed: '211 km/h',
          braking1000: '~35.4 m',
          brakeSetup: '@discs4',
          realWorldFuel: '6.0–6.8 L/100km',
          tankRange: '56 L (~875 km)',
          euroNorm: 'Euro 6d-TEMP (Diesel)',
          taxInsurance: {
            en: '~€276/yr Tax · Mid-High Class',
            de: '~276 €/Jahr Steuer · Mittel-Hoch',
            ru: '~276 €/год налог · Выше среднего'
          },
          serviceWear: '@tierMod',
          valueRetention: '@retHigh',
          resaleDemand: '@demFast',
          towingBraked: '1,800 kg (braked)'
        },
        subStats: {
          transmissionDriveline: {
            score: 8.6,
            badges: {
              en: ['Silky Aisin EAT8', 'EAT6 Pre-Facelift'],
              de: ['Sanftes Aisin EAT8', 'EAT6 Vor-Facelift'],
              ru: ['Мягкий Aisin EAT8', 'EAT6 дорестайл']
            }
          },
          buildQualityRust: {
            score: 7.6,
            badges: {
              en: ['Galvanized Shell', 'Bold Build Fit'],
              de: ['Verzinkte Basis', 'Gute Verarbeitung'],
              ru: ['Оцинкованный кузов', 'Крепкая сборка']
            }
          },
          electronicsReliability: {
            score: 6.8,
            badges: {
              en: ['i-Cockpit Screens', 'Check Infotainment'],
              de: ['i-Cockpit-Displays', 'Infotainment prüfen'],
              ru: ['Экраны i-Cockpit', 'Проверить мультимедиа']
            }
          },
          rideNoiseComfort: {
            score: 7.9,
            badges: {
              en: ['Supple SUV Ride', 'Quiet @ 130 km/h'],
              de: ['Komfortables SUV', 'Leise bei 130 km/h'],
              ru: ['Мягкий ход SUV', 'Тихо на 130 км/ч']
            }
          },
          interiorQualityFeatures: {
            score: 8.2,
            badges: {
              en: ['Iconic i-Cockpit', 'Piano Toggle Keys'],
              de: ['Markantes Cockpit', 'Klaviertasten'],
              ru: ['Стильный i-Cockpit', 'Клавиши-тумблеры']
            }
          },
          visibilityManeuverability: {
            score: 6.7,
            badges: {
              en: ['11.2 m Turn Circle', 'Thick C-Pillars'],
              de: ['11,2 m Wendekreis', 'Breite C-Säulen'],
              ru: ['Разворот 11,2 м', 'Широкие стойки']
            }
          },
          safetyProtection: {
            score: 8.2,
            badges: {
              en: ['5★ Euro NCAP (2016)', 'Active Safety Pack'],
              de: ['5★ Euro NCAP (2016)', 'Assistenz-Paket'],
              ru: ['5★ Euro NCAP (2016)', 'Пакет ассистентов']
            }
          },
          passengerSpaceErgonomics: {
            score: 8.8,
            badges: {
              en: ['3× ISOFIX Row 2', '7-Seat Flexibility'],
              de: ['3× ISOFIX Reihe 2', '7-Sitzer-Variabilität'],
              ru: ['3× ISOFIX 2-й ряд', '7-местный салон']
            }
          },
          interiorBootSpace: {
            score: 9.8,
            badges: {
              en: ['780 L Boot (5-Seat)', 'Removable 3rd Row'],
              de: ['780 L Kofferraum', 'Entnehmbare 3. Reihe'],
              ru: ['780 л багажник', 'Съёмный 3-й ряд']
            }
          },
          payloadTowing: {
            score: 8.7,
            badges: {
              en: ['1,800 kg (braked)', '585 kg Payload'],
              de: ['1.800 kg (braked)', '585 kg Zuladung'],
              ru: ['1 800 кг (braked)', '585 кг груза']
            }
          },
          accelerationOvertaking: {
            score: 6.7,
            badges: {
              en: ['9.0s 0–100 km/h', '208 km/h Top'],
              de: ['9,0s 0–100 km/h', '208 km/h Vmax'],
              ru: ['9,0с до 100 км/ч', '208 км/ч макс.']
            }
          },
          handlingAgility: {
            score: 6.9,
            badges: {
              en: ['Light & Agile', 'Small Steering Wheel'],
              de: ['Leicht & agil', 'Kleines Lenkrad'],
              ru: ['Лёгкий и юркий', 'Малый руль']
            }
          },
          brakingPerformance: {
            score: 8.1,
            badges: {
              en: ['~35.4 m (100–0)', '4× Disc Brakes'],
              de: ['~35,4 m (100–0)', '4× Scheibenbremsen'],
              ru: ['~35,4 м (100–0)', '4× дисковые']
            }
          },
          efficiencyFuel: {
            score: 7.2,
            badges: {
              en: ['6.0–6.8 L/100km', 'Real-World Avg'],
              de: ['6,0–6,8 L/100km', 'Praxis-Schnitt'],
              ru: ['6,0–6,8 л/100 км', 'Реальный расход']
            }
          },
          taxInsuranceNorm: {
            score: 5,
            badges: {
              en: ['Euro 6d-TEMP', 'Higher Tax Tier'],
              de: ['Euro 6d-TEMP', 'Höhere Steuer'],
              ru: ['Euro 6d-TEMP', 'Выше налог']
            }
          },
          maintenanceRepairCosts: {
            score: 7.7,
            badges: {
              en: ['Dry Belt @ 180k', 'ATF @ 60k km'],
              de: ['Riemen bei 180tkm', 'ATF alle 60tkm'],
              ru: ['Ремень на 180 ткм', 'ATF раз в 60 ткм']
            },
            repairGuide: {
              routine: [
                {
                  when: { en: '10 yrs / 160–180,000 km', de: '10 Jahre / 160–180.000 km', ru: '10 лет / 160–180 тыс. км' },
                  action: {
                    en: 'Timing belt kit + water pump replacement',
                    de: 'Zahnriemen-Satz + Wasserpumpe erneuern',
                    ru: 'Замена комплекта ремня ГРМ и помпы'
                  },
                  cost: '€680–€980'
                },
                {
                  when: { en: '60,000 km / 4 yrs', de: '60.000 km / 4 Jahre', ru: '60 000 км / 4 года' },
                  action: {
                    en: 'Aisin EAT8 / EAT6 ATF fluid drain & fill',
                    de: 'Aisin-Getriebeölwechsel (ATF)',
                    ru: 'Частичная замена ATF в Aisin'
                  },
                  cost: '€320–€480'
                }
              ],
              critical: [
                {
                  when: { en: '80,000–160,000 km', de: '80.000–160.000 km', ru: '80–160 тыс. км' },
                  action: {
                    en: 'AdBlue tank / urea pump crystallization',
                    de: 'AdBlue-Tank / Förderpumpe Defekt',
                    ru: 'Отказ бака и насоса AdBlue'
                  },
                  cost: '€950–€1,400'
                },
                {
                  when: { en: '120,000–180,000 km', de: '120.000–180.000 km', ru: '120–180 тыс. км' },
                  action: {
                    en: 'NOx sensor / AdBlue dosing injector',
                    de: 'NOx-Sensor / AdBlue-Dosierdüse',
                    ru: 'Датчик NOx / форсунка AdBlue'
                  },
                  cost: '€380–€720'
                }
              ]
            }
          },
          depreciationResale: {
            score: 8.6,
            badges: {
              en: ['GT Flagship', 'Strong Demand'],
              de: ['GT-Flaggschiff', 'Hohe Nachfrage'],
              ru: ['Флагман GT', 'Высокий спрос']
            }
          }
        },
        isDefault: false,
        msrpPrice: '€41,950 New'
      }
    ]
  },
  angles: ['front', 'frontSide', 'side', 'sideRear', 'rear'],
  mirroredAngles: null,
  engineDates: {
    '1.2-puretech-130': '03/2017–07/2023',
    '1.2-hybrid-136': '07/2023–03/2024',
    '1.6-thp-165': '03/2017–06/2018',
    '1.6-puretech-180': '07/2018–06/2021',
    '1.6-bluehdi-120': '03/2017–05/2018',
    '1.5-bluehdi-130': '05/2018–03/2024',
    '2.0-bluehdi-150': '03/2017–05/2018',
    '2.0-bluehdi-180': '03/2017–09/2020'
  },
  paints: [
    {
      code: 'M06G',
      hex: '#2C4961',
      glow: 'rgba(44, 73, 97, 0.20)',
      finish: 'metallic',
      isDefault: true,
      name: {
        en: 'Bleu Bourrasque (Storm Blue)',
        de: 'Bleu Bourrasque (Sturmblau)',
        ru: 'Bleu Bourrasque (Штормовой синий)'
      },
      note: {
        en: 'Signature deep slate-blue metallic introduced with the P87 facelift.',
        de: 'Markantes tiefes Schieferblau-Metallic seit dem P87-Facelift.',
        ru: 'Фирменный глубокий серо-синий металлик рестайлинга P87.'
      }
    },
    {
      code: 'M6N9',
      hex: '#ECECE7',
      glow: 'rgba(236, 236, 231, 0.20)',
      finish: 'pearlescent',
      name: { en: 'Pearl White (Perlmutt Weiß)', de: 'Perlmutt Weiß', ru: 'Pearl White (Жемчужный белый)' },
      note: {
        en: 'Classic family-SUV bestseller highlighting the satin-chrome roof line.',
        de: 'Beliebtester Familien-SUV-Farbton mit starkem Kontrast zur Chrom-Linie.',
        ru: 'Самый популярный семейный цвет, подчёркивающий линию крыши.'
      }
    },
    {
      code: 'M09V',
      hex: '#191C21',
      glow: 'rgba(25, 28, 33, 0.20)',
      finish: 'metallic',
      name: { en: 'Perla Nera Black (Schwarz)', de: 'Perla Nera Schwarz', ru: 'Perla Nera (Чёрный металлик)' },
      note: {
        en: 'Deep metallic black that suits GT and Allure Pack trims well.',
        de: 'Tiefes Schwarz-Metallic, sehr stimmig auf GT und Allure Pack.',
        ru: 'Глубокий чёрный металлик, эффектный на GT и Allure Pack.'
      }
    },
    {
      code: 'M0F4',
      hex: '#A7AEB4',
      glow: 'rgba(167, 174, 180, 0.20)',
      finish: 'metallic',
      name: { en: 'Artense Grey (Artense Grau)', de: 'Artense Grau', ru: 'Artense Grey (Серебристо-серый)' },
      note: {
        en: 'Light low-maintenance silver-grey hiding road grime effortlessly.',
        de: 'Pflegeleichtes Hellgrau-Silber, unempfindlich gegen Straßenschmutz.',
        ru: 'Практичный светло-серый оттенок, скрывающий дорожную пыль.'
      }
    },
    {
      code: 'M0VL',
      hex: '#596066',
      glow: 'rgba(89, 96, 102, 0.20)',
      finish: 'metallic',
      name: { en: 'Platinum Grey (Platinum Grau)', de: 'Platinum Grau', ru: 'Platinum Grey (Платиновый серый)' },
      note: {
        en: 'Graphite grey metallic accentuating the squared-off 7-seat stance.',
        de: 'Dunkles Graphit-Metallic für einen ruhigen, edlen Auftritt.',
        ru: 'Графитовый металлик, подчёркивающий солидный силуэт.'
      }
    },
    {
      code: 'M0M6',
      hex: '#1A4B9C',
      glow: 'rgba(26, 75, 156, 0.20)',
      finish: 'metallic',
      name: { en: 'Celebes Blue (Celebes Blau)', de: 'Celebes Blau', ru: 'Celebes Blue (Синий металлик)' },
      note: {
        en: 'Vibrant sapphire metallic added during the 2020 facelift.',
        de: 'Kräftiges Saphirblau-Metallic aus der Facelift-Palette ab 2020.',
        ru: 'Насыщенный сапфировый металлик из палитры рестайлинга.'
      }
    },
    {
      code: 'M0D2',
      hex: '#315753',
      glow: 'rgba(49, 87, 83, 0.20)',
      finish: 'metallic',
      name: { en: 'Emerald Crystal (Smaragd Grün)', de: 'Smaragd Grün', ru: 'Emerald Crystal (Изумрудный)' },
      note: {
        en: 'Subtle teal-green metallic popular on early pre-facelift models.',
        de: 'Dezentes Blaugrün-Metallic der frühen Vor-Facelift-Jahrgänge.',
        ru: 'Благородный сине-зелёный металлик ранних годов выпуска.'
      }
    },
    {
      code: 'M01C',
      hex: '#926345',
      glow: 'rgba(146, 99, 69, 0.20)',
      finish: 'metallic',
      name: { en: 'Metallic Copper (Kupfer Braun)', de: 'Kupfer Braun', ru: 'Metallic Copper (Медный)' },
      note: {
        en: 'Warm bronze-copper launch hue from the 2017–2020 brochure.',
        de: 'Warmer Bronze-Kupfer-Ton der Launch-Jahrgänge 2017–2020.',
        ru: 'Тёплый медно-бронзовый цвет первых лет выпуска.'
      }
    },
    {
      code: 'M5PQ',
      hex: '#9D1D24',
      glow: 'rgba(157, 29, 36, 0.20)',
      finish: 'metallic',
      name: { en: 'Ultimate Red (Ultimate Rot)', de: 'Ultimate Rot', ru: 'Ultimate Red (Красный)' },
      note: {
        en: 'High-depth tri-coat crimson giving the 5008 real road presence.',
        de: 'Dreischicht-Tiefrot mit starkem Glanz und hoher Präsenz.',
        ru: 'Глубокий трёхслойный красный для яркого образа.'
      }
    }
  ],
  inDepth: {
    defaultEngineId: '1.5-bluehdi-130',
    verdict: {
      en: 'The second-generation **Peugeot 5008 (P87)** stretches the acclaimed 3008 platform by 194 mm to deliver one of the smartest **7-seat family cabins** in its class. Instead of a cramped bench, row two provides **three individual sliding seats with three Isofix anchors**, while the two 11 kg third-row seats fold completely flat or lift right out for a cavernous **780–1,940 L boot**.\n\n**Pick the 2.0 BlueHDi 150/180** for effortless 1,800 kg towing and long-term durability, **1.6 PureTech 180 EAT8** for the safest non-hybrid petrol, or the late **1.2 Hybrid 136 e-DSC6** if you want the updated chain-driven Gen3 engine. Be wary of early **1.2 PureTech 130 wet-belt** cars without spotless oil history, and budget for the **7 mm camshaft chain retrofit** on early 1.5 BlueHDi 130 diesels.',
      de: 'Der zweite **Peugeot 5008 (P87)** streckt die erfolgreiche 3008-Basis um 194 mm zu einem der durchdachtesten **7-Sitzer-Familien-SUV** seiner Klasse. Statt einer engen Rückbank bietet Reihe 2 **drei echte Einzelsitze mit 3× ISOFIX**, während die beiden 11-kg-Sitze im Heck komplett versenk- oder entnehmbar sind – für bis zu **780–1.940 L Kofferraum**.\n\n**Unsere Empfehlung:** **2.0 BlueHDi 150/180** für souveräne 1.800 kg Anhängelast und Langzeit-Haltbarkeit, **1.6 PureTech 180 EAT8** als bester reiner Benziner oder der späte **1.2 Hybrid 136 e-DSC6** mit neuer Steuerkette. Bei frühen **1.2 PureTech 130 (Ölbad-Zahnriemen)** sind lückenlose Ölrechnungen Pflicht, beim **1.5 BlueHDi 130** lohnt der Check auf die verstärkte 8-mm-Nockenwellenkette.',
      ru: 'Второе поколение **Peugeot 5008 (P87)** удлиняет платформу 3008 на 194 мм и предлагает один из самых продуманных **7-местных салонов** в классе. Во втором ряду стоят **три раздельных сдвижных кресла с 3× ISOFIX**, а два съёмных сиденья третьего ряда (по 11 кг) освобождают **780–1 940 л багажника**.\n\n**Выбор редакции:** **2.0 BlueHDi 150/180** для прицепа до 1 800 кг и ресурса, **1.6 PureTech 180 EAT8** как лучший чистый бензин или поздний **1.2 Hybrid 136 e-DSC6** с цепным приводом ГРМ. Избегайте ранних **1.2 PureTech 130** без безупречной истории масла и проверяйте цепь распредвалов у ранних **1.5 BlueHDi 130**.'
    },
    engineCosts: {
      '1.2-puretech-130': { group: 'petrol-wetbelt', avgFuelL100: 7.2, fuelPrice: 1.75, tax: 78, ins: 600, service: 450 },
      '1.2-hybrid-136': { group: 'hybrid-48v', avgFuelL100: 6.2, fuelPrice: 1.75, tax: 68, ins: 640, service: 465 },
      '1.6-thp-165': { group: 'petrol-turbo', avgFuelL100: 8.0, fuelPrice: 1.75, tax: 118, ins: 655, service: 500 },
      '1.6-puretech-180': { group: 'petrol-turbo', avgFuelL100: 7.8, fuelPrice: 1.75, tax: 132, ins: 690, service: 505 },
      '1.6-bluehdi-120': { group: 'diesel-cruiser', avgFuelL100: 5.4, fuelPrice: 1.65, tax: 168, ins: 620, service: 480 },
      '1.5-bluehdi-130': { group: 'diesel-cruiser', avgFuelL100: 5.6, fuelPrice: 1.65, tax: 196, ins: 640, service: 505 },
      '2.0-bluehdi-150': { group: 'diesel-cruiser', avgFuelL100: 6.0, fuelPrice: 1.65, tax: 238, ins: 700, service: 530 },
      '2.0-bluehdi-180': { group: 'diesel-cruiser', avgFuelL100: 6.4, fuelPrice: 1.65, tax: 276, ins: 745, service: 555 }
    },
    groups: {
      'petrol-wetbelt': {
        stats: {
          en: [
            {
              source: 'TÜV Report',
              value: 'Mid-Pack',
              note: 'Solid body & brakes; drivetrain issues dominate owner claims.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Watch Belt',
              note: 'Oil-pickup clogging & battery faults top callouts.'
            },
            {
              source: 'WhatCar? Survey',
              value: 'Mixed Score',
              note: 'Strong cabin satisfaction offset by wet-belt costs.'
            }
          ],
          de: [
            {
              source: 'TÜV-Report',
              value: 'Mittelfeld',
              note: 'Solide Karosserie & Bremsen; Antriebsprobleme prägen das Bild.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Riemen-Risiko',
              note: 'Ölsieb-Verstopfung & Batterie zählen zu Hauptursachen.'
            },
            {
              source: 'Käufer-Feedback',
              value: 'Durchwachsen',
              note: 'Hohe Innenraum-Zufriedenheit, Abzug beim Ölbad-Zahnriemen.'
            }
          ],
          ru: [
            {
              source: 'Отчёт TÜV',
              value: 'Середина класса',
              note: 'Крепкий кузов и тормоза; жалобы в основном на ремень.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Риск ремня',
              note: 'Забитая сетка масла и АКБ лидируют среди обращений.'
            },
            {
              source: 'Опрос WhatCar?',
              value: 'Смешанно',
              note: 'Салон хвалят, но ремень в масле портит рейтинг.'
            }
          ]
        },
        extendedChecks: {
          en: [
            'Inspect the wet timing belt directly through the oil filler cap.',
            'Verify every oil change invoice lists the exact Stellantis low-SAPS spec.',
            'Test AC cooling and touchscreen responsiveness on a cold start.'
          ],
          de: [
            'Ölbad-Zahnriemen direkt durch den Öleinfülldeckel auf Risse prüfen.',
            'Alle Ölwechsel-Belege auf exakte Stellantis-Freigabe kontrollieren.',
            'Klimaanlage und Touchscreen-Reaktion beim Kaltstart testen.'
          ],
          ru: [
            'Осмотрите ремень ГРМ в масле через маслозаливную горловину.',
            'Проверьте все чеки ТО на строгое соблюдение допуска масла Stellantis.',
            'Проверьте работу кондиционера и отклик мультимедиа.'
          ]
        },
        savingsNote: {
          en: 'Budget entry pricing saves €2k–€4k upfront — set aside €1,000 immediately for preventive wet-belt peace of mind.',
          de: 'Der günstige Kaufpreis spart 2–4 T€ — rund 1.000 € sofort für den vorsorglichen Riemenwechsel einplanen.',
          ru: 'Низкая цена покупки экономит €2–4 тыс. — сразу отложите €1 000 на профилактику ремня.'
        },
        market: {
          supplyDemand: {
            en: 'Very broad supply across Germany and France keeps entry prices competitive.',
            de: 'Sehr breites Angebot in Deutschland und Frankreich sorgt für faire Einstiegspreise.',
            ru: 'Огромный выбор в Германии и Франции удерживает доступные цены.'
          },
          sweetSpot: {
            en: '2019–2022 Allure Pack with fresh belt replacement invoice (<90,000 km, €14,500–€17,500).',
            de: '2019–2022 Allure Pack mit frischem Riemen-Beleg (<90.000 km, 14.500–17.500 €).',
            ru: '2019–2022 Allure Pack со свежей заменой ремня (<90 тыс. км, €14 500–17 500).'
          },
          outlook3to5yr: {
            en: 'Continued pressure from belt reputation softens resale toward €9,500–€12,000.',
            de: 'Der Ruf des Ölbad-Riemens drückt den Restwert in 3–5 Jahren auf ca. 9.500–12.000 €.',
            ru: 'Репутация ремня снизит цену через 3–5 лет до €9 500–12 000.'
          }
        },
        watchoutExtra: {
          en: [
            'Listen for brake-pedal stiffness caused by a belt-debris-clogged vacuum pump.',
            'Check front tyre inner edges for uneven alignment wear.'
          ],
          de: [
            'Auf hartes Bremspedal durch zugesetzte Unterdruckpumpe achten.',
            'Vorderreifen-Innenkanten auf einseitigen Verschleiß prüfen.'
          ],
          ru: [
            'Обратите внимание на жёсткость педали тормоза (вакуумный насос).',
            'Осмотрите внутреннюю кромку передних шин на износ.'
          ]
        }
      },
      'petrol-turbo': {
        stats: {
          en: [
            {
              source: 'TÜV Report',
              value: 'Above Avg',
              note: 'Clean suspension & corrosion scores; fewer drivetrain claims than 1.2.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Solid',
              note: 'Mature chain-driven 1.6L outperforms wet-belt siblings.'
            },
            { source: 'Owner Survey', value: 'Good Score', note: 'Praised for quiet Aisin EAT8/EAT6 refinement.' }
          ],
          de: [
            {
              source: 'TÜV-Report',
              value: 'Über Schnitt',
              note: 'Gute Fahrwerks- & Rostwerte; weniger Motorschäden als 1.2.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Solide',
              note: 'Reifer 1.6L-Kettenmotor klar besser als Ölbad-Brüder.'
            },
            {
              source: 'Käufer-Feedback',
              value: 'Gut bewertet',
              note: 'Gelobt für die ruhige Aisin-EAT8/EAT6-Automatik.'
            }
          ],
          ru: [
            {
              source: 'Отчёт TÜV',
              value: 'Выше среднего',
              note: 'Крепкий кузов и подвеска; меньше поломок ДВС, чем у 1.2.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Стабильно',
              note: 'Цепной 1.6L заметно надёжнее младшего 1.2 PureTech.'
            },
            { source: 'Опрос владельцев', value: 'Хорошо', note: 'Хвалят плавность автоматов Aisin EAT8 и EAT6.' }
          ]
        },
        extendedChecks: {
          en: [
            'Listen to a cold start for timing-chain rattle during the first 30 seconds.',
            'Inspect thermostat housing and coolant bottle for seepage.',
            'Verify smooth Aisin automatic upshifts when warm.'
          ],
          de: [
            'Kaltstart 30 Sekunden auf Steuerketten-Rasseln abhören.',
            'Thermostatgehäuse und Ausgleichsbehälter auf Lecks prüfen.',
            'Weiche Schaltvorgänge der Aisin-Automatik warm testen.'
          ],
          ru: [
            'Послушайте холодный пуск 30 секунд на звон цепи ГРМ.',
            'Осмотрите термостат и бачок охлаждающей жидкости.',
            'Проверьте мягкость переключений автомата Aisin на горячую.'
          ]
        },
        savingsNote: {
          en: 'Avoids wet-timing-belt bills entirely — spend the savings on fresh Aisin ATF every 60,000 km.',
          de: 'Spart teure Ölbad-Riemen-Wechsel komplett — lieber alle 60.000 km frisches Aisin-ATF investieren.',
          ru: 'Полностью избавляет от замены ремня в масле — лучше менять ATF в Aisin каждые 60 000 км.'
        },
        market: {
          supplyDemand: {
            en: 'Scarcer than 1.2 PureTech; clean 1.6 PureTech 180 EAT8 cars sell quickly.',
            de: 'Seltener als 1.2 PureTech; gepflegte 1.6 PureTech 180 EAT8 sind schnell weg.',
            ru: 'Реже 1.2 PureTech; живые 1.6 PureTech 180 EAT8 быстро уходят.'
          },
          sweetSpot: {
            en: '2019–2021 1.6 PureTech 180 Allure Pack or GT with <85,000 km (€18,000–€21,500).',
            de: '2019–2021 1.6 PureTech 180 Allure Pack / GT (<85.000 km, 18.000–21.500 €).',
            ru: '2019–2021 1.6 PureTech 180 Allure Pack / GT (<85 тыс. км, €18 000–21 500).'
          },
          outlook3to5yr: {
            en: 'Strongest pure-petrol value floor (€12,500–€15,500) thanks to chain-drive reputation.',
            de: 'Stabilster Benziner-Restwert (12.500–15.500 €) dank robustem Kettenruf.',
            ru: 'Самая стабильная цена среди бензинов (€12 500–15 500).'
          }
        },
        watchoutExtra: {
          en: [
            'Budget for high-pressure fuel pump check past 100,000 km.',
            'Verify i-Cockpit screen updates and rear camera clarity.'
          ],
          de: [
            'Ab 100.000 km Hochdruckpumpe im Blick behalten.',
            'i-Cockpit-Softwarestand und Rückfahrkamera-Bild prüfen.'
          ],
          ru: [
            'После 100 000 км следите за давлением ТНВД.',
            'Проверьте работу камеры заднего вида и экрана i-Cockpit.'
          ]
        }
      },
      'diesel-cruiser': {
        stats: {
          en: [
            {
              source: 'TÜV Report',
              value: 'Solid Chassis',
              note: 'High-mileage survivors score well on suspension & rust.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Watch AdBlue',
              note: 'Urea pump & pre-2023 1.5 cam chain lead claims.'
            },
            {
              source: 'Owner Survey',
              value: 'High MPG Love',
              note: 'Praised for 1,000 km tank range and highway calm.'
            }
          ],
          de: [
            {
              source: 'TÜV-Report',
              value: 'Solide Basis',
              note: 'Vielfahrer-Exemplare überzeugen bei Fahrwerk & Rost.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'AdBlue beachten',
              note: 'AdBlue-Pumpe & 7-mm-Kette (1.5 vor 2023) führen.'
            },
            {
              source: 'Käufer-Feedback',
              value: 'Top-Reichweite',
              note: 'Gelobt für 1.000 km Tankreichweite & Langstreckenruhe.'
            }
          ],
          ru: [
            {
              source: 'Отчёт TÜV',
              value: 'Крепкая база',
              note: 'Трассовые экземпляры отлично держат кузов и подвеску.'
            },
            {
              source: 'ADAC Pannenstatistik',
              value: 'Следить AdBlue',
              note: 'Насос мочевины и 7-мм цепь (1.5 до 2023) в лидерах.'
            },
            {
              source: 'Опрос владельцев',
              value: 'Хвалят расход',
              note: 'Ценят запас хода ~1 000 км и тишину на трассе.'
            }
          ]
        },
        extendedChecks: {
          en: [
            'On 1.5 BlueHDi pre-02/2023, verify 8 mm camshaft chain retrofit documentation.',
            'Ask for receipts covering AdBlue tank, urea injector, or NOx sensor repairs.',
            'Confirm dry timing belt kit schedule status (10 yrs / 160–180,000 km).'
          ],
          de: [
            'Beim 1.5 BlueHDi vor 02/2023 Nachweis für die 8-mm-Nockenwellenkette prüfen.',
            'Rechnungen zu AdBlue-Tank, Dosierdüse oder NOx-Sensor erfragen.',
            'Status des trockenen Zahnriemen-Wechsels (10 J. / 160–180 Tkm) klären.'
          ],
          ru: [
            'На 1.5 BlueHDi до 02/2023 проверьте документы о замене цепи на 8 мм.',
            'Спросите чеки по баку AdBlue, форсунке мочевины или датчику NOx.',
            'Уточните срок замены сухого ремня ГРМ (10 лет / 160–180 тыс. км).'
          ]
        },
        savingsNote: {
          en: 'Low ~5.2–5.9 L/100km cruising saves €700–€1,000 per year over petrol versions on 20,000+ km annual mileage.',
          de: '5,2–5,9 L/100km sparen bei 20.000+ km/Jahr rund 700–1.000 € Kraftstoff gegenüber Benzinern.',
          ru: 'Расход 5,2–5,9 л/100 км экономит €700–1 000 в год при пробегах от 20 000 км.'
        },
        market: {
          supplyDemand: {
            en: 'Strongest EU fleet supply; 1.5 BlueHDi EAT8 and 2.0 BlueHDi 180 hold top demand.',
            de: 'Größtes Flottenangebot; 1.5 BlueHDi EAT8 und 2.0 BlueHDi 180 sind top gefragt.',
            ru: 'Самый широкий выбор; особенно ценятся 1.5 EAT8 и 2.0 BlueHDi 180.'
          },
          sweetSpot: {
            en: 'Facelift 2021–2023 1.5 BlueHDi 130 EAT8 Allure Pack (<80k km) or 2.0 BlueHDi 180 GT.',
            de: 'Facelift 2021–2023 1.5 BlueHDi 130 EAT8 Allure Pack (<80 Tkm) oder 2.0 BlueHDi 180 GT.',
            ru: 'Рестайл 2021–2023 1.5 EAT8 Allure Pack или 2.0 BlueHDi 180 GT.'
          },
          outlook3to5yr: {
            en: 'Steady commuter demand keeps clean Euro 6d diesels around €12,500–€15,800.',
            de: 'Stabile Pendler-Nachfrage hält saubere Euro-6d-Diesel bei 12.500–15.800 €.',
            ru: 'Стабильный спрос удержит живые Euro 6d на уровне €12 500–15 800.'
          }
        },
        watchoutExtra: {
          en: [
            'Inspect DPF exhaust tailpipe for black soot residue indicating cracked filter.',
            'Verify Eolys additive pouch level on higher-mileage cars (>120,000 km).'
          ],
          de: [
            'Auspuffendrohr auf schwarzen Ruß als Zeichen für DPF-Riss prüfen.',
            'Eolys-Additivstand bei über 120.000 km kontrollieren lassen.'
          ],
          ru: [
            'Проверьте выхлопную трубу на чёрную сажу (признак трещины DPF).',
            'На пробеге свыше 120 тыс. км уточните остаток присадки Eolys.'
          ]
        }
      },
      'hybrid-48v': {
        stats: {
          en: [
            { label: 'TÜV Report', val: 'Strong Body', note: 'Solid suspension & corrosion protection' },
            { label: '48V System', val: 'Chain Gen3', note: 'Replaces early PureTech wet belt' },
            { label: 'ADAC Eco', val: '~6.2 L/100km', note: 'Notable city fuel savings vs 1.2 ICE' }
          ],
          de: [
            { label: 'TÜV-Report', val: 'Solide Karosse', note: 'Guter Rostschutz & stabiles Fahrwerk' },
            { label: '48V-Technik', val: 'Kette Gen3', note: 'Ersetzt den alten Ölbad-Zahnriemen' },
            { label: 'ADAC-Praxis', val: '~6,2 L/100km', note: 'Spürbare Ersparnis im Stadtverkehr' }
          ],
          ru: [
            { label: 'Отчёт TÜV', val: 'Крепкий кузов', note: 'Хорошая защита от коррозии' },
            { label: 'Система 48V', val: 'Цепь Gen3', note: 'Заменяет старый ремень в масле' },
            { label: 'Тест ADAC', val: '~6,2 л/100 км', note: 'Заметная экономия в городе' }
          ]
        },
        extendedChecks: {
          en: [
            'Verify 136 HP e-DSC6 build sheet to confirm steel timing chain',
            'Test gentle EV-only creep in stop-and-go traffic for smoothness',
            'Confirm all Stellantis 48V software recalls are marked complete'
          ],
          de: [
            'Fahrzeugdaten auf 136 PS e-DSC6 prüfen (sichert Steuerkette)',
            'Langsames elektrisches Anrollen im Stop-and-Go auf Ruckfreiheit testen',
            'Alle Stellantis-48V-Software-Updates im Serviceheft prüfen'
          ],
          ru: [
            'Проверьте версию 136 л.с. e-DSC6 (гарантия цепного привода)',
            'Протестируйте плавность электротяги в медленной пробке',
            'Убедитесь, что все обновления ПО 48V выполнены дилером'
          ]
        },
        savingsNote: {
          en: 'Saves roughly 1.0 L/100km in city driving compared with the non-hybrid 1.2 PureTech 130 while eliminating wet-belt replacement bills.',
          de: 'Spart im Stadtverkehr rund 1,0 L/100 km gegenüber dem 1.2 PureTech 130 und vermeidet teure Ölbad-Riemen-Wechsel.',
          ru: 'Экономит около 1,0 л/100 км в городе по сравнению с обычным 1.2 PureTech 130 и избавляет от замены ремня в масле.'
        },
        market: {
          supplyDemand: {
            en: 'Scarce late-run models · High family demand',
            de: 'Seltenes Spätmodell · Hohe Nachfrage',
            ru: 'Редкий поздний выпуск · Высокий спрос'
          },
          sweetSpot: {
            en: 'Allure Pack 1.2 Hybrid 136 (late 2023–2024)',
            de: 'Allure Pack 1.2 Hybrid 136 (Ende 2023–2024)',
            ru: 'Allure Pack 1.2 Hybrid 136 (2023–2024)'
          },
          outlook3to5yr: {
            en: 'Strong residual stability as chain-driven petrol 7-seater',
            de: 'Sehr wertstabil als Ketten-Benziner-7-Sitzer',
            ru: 'Высокая ликвидность как цепного 7-местного SUV'
          }
        },
        watchoutExtra: {
          en: [
            'Avoid confusing late 131 HP PureTech stock cars with the 136 HP chain hybrid',
            'Check 48V warranty coverage remaining from first registration'
          ],
          de: [
            'Späte 131-PS-Lagerwagen nicht mit dem 136-PS-Kettenhybrid verwechseln',
            'Verbleibende Werksgarantie auf 48V-Komponenten prüfen'
          ],
          ru: [
            'Не путайте поздний 131-сильный бензин со 136-сильным гибридом',
            'Уточните остаток заводской гарантии на узлы 48V'
          ]
        }
      }
    },
    trimsData: {
      sectionTitle: {
        en: 'European Trim Walk — Peugeot 5008 (P87)',
        de: 'Ausstattungslinien — Peugeot 5008 (P87)',
        ru: 'Комплектации — Peugeot 5008 (P87)'
      },
      sectionHint: {
        en: 'Used-market price gaps reflect comparable mileage and condition',
        de: 'Preisunterschiede beziehen sich auf vergleichbare Laufleistung & Zustand',
        ru: 'Разница в цене на вторичке указана при сопоставимом пробеге и состоянии'
      },
      faceliftTitle: {
        en: '2020 Facelift Upgrades',
        de: 'Facelift-Upgrades (ab Ende 2020)',
        ru: 'Обновления рестайлинга (с конца 2020)'
      },
      faceliftKicker: { en: 'Facelift', de: 'Facelift', ru: 'Рестайлинг' },
      trims: [
        {
          id: 'access',
          tierClass: 'tier-1',
          tier: { en: 'Entry', de: 'Basis', ru: 'Базовая' },
          name: { en: 'Access', de: 'Access', ru: 'Access' },
          delta: { en: '-€2,200 – €3,000', de: '-2.200 – 3.000 €', ru: '-€2 200 – €3 000' },
          isSweetSpot: false,
          summary: {
            en: 'Rare early base spec with manual AC and steel wheels.',
            de: 'Seltene frühe Basis mit manueller Klima und Stahlfelgen.',
            ru: 'Редкая базовая версия с кондиционером и стальными дисками.'
          },
          highlights: {
            en: ['Digital i-Cockpit', 'Manual AC'],
            de: ['Digitales i-Cockpit', 'Manuelle Klima'],
            ru: ['Цифровой i-Cockpit', 'Кондиционер']
          }
        },
        {
          id: 'active',
          tierClass: 'tier-2',
          tier: { en: 'Core', de: 'Standard', ru: 'Стандарт' },
          name: { en: 'Active', de: 'Active', ru: 'Active' },
          delta: { en: '-€1,400 – €2,000', de: '-1.400 – 2.000 €', ru: '-€1 400 – €2 000' },
          isSweetSpot: false,
          summary: {
            en: 'Dual-zone climate, 17" alloys, rear sensors & 8" touchscreen.',
            de: 'Klimaautomatik, 17"-Alus, Parksensoren hinten & 8"-Touchscreen.',
            ru: 'Климат-контроль, диски 17", парктроники и экран 8".'
          },
          highlights: {
            en: ['Dual-Zone Climate', '17" Alloys'],
            de: ['Klimaautomatik', '17"-Alufelgen'],
            ru: ['Климат-контроль', 'Диски 17"']
          }
        },
        {
          id: 'active-pack',
          tierClass: 'tier-3',
          tier: { en: 'Core+', de: 'Standard+', ru: 'Стандарт+' },
          name: { en: 'Active Pack', de: 'Active Pack', ru: 'Active Pack' },
          delta: { en: '-€900 – €1,400', de: '-900 – 1.400 €', ru: '-€900 – €1 400' },
          isSweetSpot: false,
          summary: {
            en: 'Facelift core trim adding rear camera & smartphone mirroring.',
            de: 'Facelift-Basis mit Rückfahrkamera & Apple CarPlay / Android Auto.',
            ru: 'Рестайлинговая база с камерой и Apple CarPlay / Android Auto.'
          },
          highlights: {
            en: ['Rear Camera', 'CarPlay / Android Auto'],
            de: ['Rückfahrkamera', 'CarPlay / Android Auto'],
            ru: ['Камера сзади', 'CarPlay / Android Auto']
          }
        },
        {
          id: 'allure',
          tierClass: 'tier-4',
          tier: { en: 'Mid-High', de: 'Mittelklasse', ru: 'Средняя' },
          name: { en: 'Allure', de: 'Allure', ru: 'Allure' },
          delta: { en: '-€400 – €700', de: '-400 – 700 €', ru: '-€400 – €700' },
          isSweetSpot: false,
          summary: {
            en: '18" Detroit alloys, privacy glass, front sensors & ambient lighting.',
            de: '18"-Detroit-Felgen, abgedunkelte Scheiben, Sensoren vorn & Ambiente.',
            ru: 'Диски 18" Detroit, тонировка, передние парктроники и подсветка.'
          },
          highlights: {
            en: ['18" Detroit Alloys', 'Ambient Lighting'],
            de: ['18"-Detroit-Felgen', 'Ambientebeleuchtung'],
            ru: ['Диски 18" Detroit', 'Атмосферная подсветка']
          }
        },
        {
          id: 'allure-pack',
          tierClass: 'tier-5',
          tier: { en: 'Recommended', de: 'Empfehlung', ru: 'Рекомендуем' },
          name: { en: 'Allure Pack', de: 'Allure Pack', ru: 'Allure Pack' },
          delta: { en: 'Baseline', de: 'Preis-Basis', ru: 'База цены' },
          isSweetSpot: true,
          summary: {
            en: 'Sweet spot: Keyless, 10" nav, 18" Detroit wheels, Black Diamond roof opt., LED fangs.',
            de: 'Preis-Leistungs-Sieger: Keyless, 10"-Navi, 18"-Detroit, LED-Tagfahrlicht.',
            ru: 'Лучший выбор: бесключевой доступ, 10" экран, диски 18" Detroit, LED.'
          },
          highlights: {
            en: ['18" Detroit Diamond-Cut', 'Keyless Entry & Start', '10" Touchscreen Nav'],
            de: ['18"-Detroit glanzgedreht', 'Keyless-System', '10"-Navigation'],
            ru: ['Диски 18" Detroit', 'Бесключевой доступ', 'Навигация 10"']
          }
        },
        {
          id: 'gt',
          tierClass: 'tier-6',
          tier: { en: 'Sporty', de: 'Sportlich', ru: 'Спортивная' },
          name: { en: 'GT', de: 'GT', ru: 'GT' },
          delta: { en: '+€1,200 – €1,900', de: '+1.200 – 1.900 €', ru: '+€1 200 – €1 900' },
          isSweetSpot: false,
          summary: {
            en: 'Full-LED headlights, Alcantara/leather trim, Black Diamond roof & adaptive cruise.',
            de: 'Voll-LED-Scheinwerfer, Alcantara/Leder, Black-Diamond-Dach & Abstandstempomat.',
            ru: 'Full-LED фары, алькантара/кожа, крыша Black Diamond и адаптивный круиз.'
          },
          highlights: {
            en: ['Full-LED Headlights', 'Alcantara Trim', 'Black Diamond Roof'],
            de: ['Voll-LED-Scheinwerfer', 'Alcantara-Sitze', 'Black-Diamond-Dach'],
            ru: ['Full-LED фары', 'Салон Alcantara', 'Крыша Black Diamond']
          }
        },
        {
          id: 'gt-pack',
          tierClass: 'tier-7',
          tier: { en: 'Flagship', de: 'Topmodell', ru: 'Флагман' },
          name: { en: 'GT Pack', de: 'GT Pack', ru: 'GT Pack' },
          delta: { en: '+€2,400 – €3,400', de: '+2.400 – 3.400 €', ru: '+€2 400 – €3 400' },
          isSweetSpot: false,
          summary: {
            en: 'Top spec: Focal Hi-Fi audio, 360° camera, powered tailgate & 19" alloys.',
            de: 'Vollausstattung: Focal-Hi-Fi, 360°-Kamera, E-Heckklappe & 19"-Felgen.',
            ru: 'Максимум: аудио Focal, камеры 360°, электропривод багажника и 19" диски.'
          },
          highlights: {
            en: ['Focal Hi-Fi Audio', '360° Visiopark', 'Hands-Free Tailgate'],
            de: ['Focal-Hi-Fi-Sound', '360°-Kamera', 'E-Heckklappe'],
            ru: ['Аудио Focal', 'Камеры 360°', 'Электро-багажник']
          }
        }
      ],
      matrix: [
        {
          feature: {
            en: '7 Individual Seats (3× ISOFIX Row 2)',
            de: '7 Einzelsitze (3× ISOFIX Reihe 2)',
            ru: '7 раздельных мест (3× ISOFIX)'
          },
          vals: ['std', 'std', 'std', 'std', 'std', 'std', 'std']
        },
        {
          feature: {
            en: 'Full-LED Headlights (Facelift)',
            de: 'Voll-LED-Scheinwerfer (Facelift)',
            ru: 'Полные LED-фары (рестайлинг)'
          },
          vals: ['no', 'opt', 'std', 'std', 'std', 'std', 'std']
        },
        {
          feature: {
            en: 'Fold-Flat Front Passenger Seat',
            de: 'Umklappbarer Beifahrersitz',
            ru: 'Складное сиденье пассажира'
          },
          vals: ['no', 'opt', 'opt', 'std', 'std', 'std', 'std']
        },
        {
          feature: {
            en: '18" Detroit Diamond-Cut Alloys',
            de: '18"-Alufelgen Detroit glanzgedreht',
            ru: '18" диски Detroit'
          },
          vals: ['no', 'no', 'no', 'std', 'std', 'std', 'std']
        },
        {
          feature: {
            en: '3D Navigation + Rear Camera',
            de: '3D-Navigation + Rückfahrkamera',
            ru: '3D-навигация + камера'
          },
          vals: ['no', 'opt', 'std', 'std', 'std', 'std', 'std']
        },
        {
          feature: {
            en: 'Hands-Free Electric Tailgate',
            de: 'Elektrische Heckklappe (Sensor)',
            ru: 'Электропривод крышки багажника'
          },
          vals: ['no', 'no', 'no', 'opt', 'std', 'opt', 'std']
        },
        {
          feature: {
            en: 'Adaptive Cruise (Stop & Go)',
            de: 'Abstandstempomat (Stop & Go)',
            ru: 'Адаптивный круиз (Stop & Go)'
          },
          vals: ['no', 'no', 'opt', 'opt', 'std', 'std', 'std']
        },
        {
          feature: {
            en: 'Focal Hi-Fi / 360° Visiopark',
            de: 'Focal Hi-Fi / 360°-Kamera',
            ru: 'Focal Hi-Fi / камера 360°'
          },
          vals: ['no', 'no', 'no', 'opt', 'opt', 'opt', 'std']
        }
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
