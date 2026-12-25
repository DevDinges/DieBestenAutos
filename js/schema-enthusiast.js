// AutoDuel Enthusiast Mode Schemas
const ENTHUSIAST_STAT_PILLARS = [
  {
    id: 'enthPowertrain',
    number: '1',
    label: {
      en: 'Powertrain & Character',
      de: 'Antrieb & Charakter',
      ru: 'Мотор и характер'
    },
    subtitle: {
      en: 'Speed, 1/4 Mile, Gearbox, Sound',
      de: 'Sprint, 1/4 Meile, Schaltung, Sound',
      ru: 'Разгон, квотер, КПП, звук'
    },
    unitHint: {
      en: 'Scores straight-line pace & 1/4 mile (30%), throttle response & powerband (25%), gearbox engagement (25%), and exhaust character (20%) — calibrated to €10k–€80k enthusiast cars.',
      de: 'Bewertet Längsdynamik & 1/4 Meile (30 %), Ansprechverhalten & Drehfreude (25 %), Schaltgefühl (25 %) und Klangbild (20 %) — kalibriert auf Enthusiasten-Autos (10k–80k €).',
      ru: 'Оценивает разгон и квотер (30%), отклик на газ и характер полки (25%), чёткость КПП (25%) и звучание выхлопа (20%) — по шкале спорткаров €10k–€80k.'
    },
    subRatings: [
      {
        key: 'accelerationSpeed',
        weight: 0.3,
        label: {
          en: 'Acceleration, 1/4 Mile & Top Speed',
          de: 'Sprint, 1/4 Meile & Vmax',
          ru: 'Разгон, 1/4 мили и максималка'
        },
        unitHint: {
          en: '0–100 km/h, 1/4 mile (400m) ET & trap speed, 100–200 km/h & top speed',
          de: '0–100 km/h, 1/4 Meile (400 m) & Zieltempo, 100–200 km/h & Höchstgeschwindigkeit',
          ru: 'Разгон 0–100, время на 1/4 мили (400 м) и скорость на выходе, 100–200 км/ч и макс. скорость'
        }
      },
      {
        key: 'throttlePowerband',
        weight: 0.25,
        label: {
          en: 'Throttle Response & Powerband',
          de: 'Ansprechverhalten & Drehfreude',
          ru: 'Отклик на газ и полка тяги'
        },
        unitHint: {
          en: 'Boost lag vs. instantaneous NA/twin-scroll response, redline eagerness & top-end pull',
          de: 'Turboloch vs. spontanes Ansprechen, Drehfreude bis zum Begrenzer & Leistungsentfaltung',
          ru: 'Отсутствие турбоямы, линейность отклика, крутильность до отсечки и тяга на верхах'
        }
      },
      {
        key: 'gearboxEngagement',
        weight: 0.25,
        label: {
          en: 'Gearbox Feel & Ratio Spacing',
          de: 'Schaltgefühl & Übersetzung',
          ru: 'Чёткость КПП и передаточные числа'
        },
        unitHint: {
          en: 'Mechanical gate precision, rev-match / paddle speed & short enthusiast gear ratios',
          de: 'Mechanische Schaltpräzision, Schaltwege, Zwischengas/Paddles & sportliche Übersetzung',
          ru: 'Механическая чёткость кулисы, скорость переключений и удачность подбора передач'
        }
      },
      {
        key: 'exhaustSoundCharacter',
        weight: 0.2,
        label: {
          en: 'Engine & Exhaust Soundtrack',
          de: 'Motor- & Auspuffklang',
          ru: 'Звук двигателя и выхлопа'
        },
        unitHint: {
          en: 'Authentic induction roar, exhaust tone, overrun character & zero fake cabin sound',
          de: 'Echter Ansaug- und Abgasklang, Charakter beim Gaswegnehmen & authentische Akustik',
          ru: 'Натуральный звук впуска и выхлопа, тембр на оборотах и отсутствие синтетики в салоне'
        }
      }
    ]
  },
  {
    id: 'enthChassisTrack',
    number: '2',
    label: {
      en: 'Chassis, Handling & Track',
      de: 'Fahrwerk, Kurve & Rennstrecke',
      ru: 'Шасси, рулёжка и трек'
    },
    subtitle: {
      en: 'Grip, Steering, Brakes, LSD & Cooling',
      de: 'Grip, Lenkung, Bremse, Sperre & Kühlung',
      ru: 'Зацеп, руль, тормоза, блокировка'
    },
    unitHint: {
      en: 'Evaluates cornering balance & grip (30%), steering feedback (25%), braking & fade resistance (25%), and track hardware & cooling (20%) — 100% total.',
      de: 'Bewertet Kurvenbalance & Grip (30 %), Lenkfeedback (25 %), Bremskraft & Standfestigkeit (25 %) sowie Rennstrecken-Hardware & Kühlung (20 %) — 100 % gesamt.',
      ru: 'Оценивает баланс и зацеп в поворотах (30%), обратную связь руля (25%), тормоза и стойкость к перегреву (25%) и трековую технику/охлаждение (20%).'
    },
    subRatings: [
      {
        key: 'corneringBalanceGrip',
        weight: 0.3,
        label: {
          en: 'Cornering Balance & Turn-In Grip',
          de: 'Kurvenbalance & Einlenk-Grip',
          ru: 'Баланс в поворотах и зацеп'
        },
        unitHint: {
          en: 'Front-end bite, mid-corner poise, body roll control & throttle-adjustable balance',
          de: 'Einlenkpräzision, Seitenneigung, Traktion am Kurvenausgang & kontrollierbare Balance',
          ru: 'Острота входа в поворот, собранность на дуге, минимум кренов и управляемость тягой'
        }
      },
      {
        key: 'steeringFeedback',
        weight: 0.25,
        label: {
          en: 'Steering Feel & Chassis Feedback',
          de: 'Lenkgefühl & Rückmeldung',
          ru: 'Информативность руля и шасси'
        },
        unitHint: {
          en: 'Road-surface communication, rack speed, weighting progression & mid-corner load feel',
          de: 'Rückmeldung von Vorderachse & Asphalt, Lenkübersetzung und progressive Rückstellkraft',
          ru: 'Прозрачность связи с передними колёсами, точность рейки и понимание предела зацепа'
        }
      },
      {
        key: 'brakingTrackFade',
        weight: 0.25,
        label: {
          en: 'Braking Bite & Fade Resistance',
          de: 'Bremskraft & Standfestigkeit',
          ru: 'Тормозная динамика и выносливость'
        },
        unitHint: {
          en: '100–0 km/h stopping power, heel-toe pedal feel & thermal stamina over repeated laps',
          de: '100–0 km/h Verzögerung, Pedaldosierbarkeit (Spitze-Hacke) & Hitzebeständigkeit auf Runden',
          ru: 'Остановка 100–0 км/ч, информативность педали и стойкость к перегреву на серии кругов'
        }
      },
      {
        key: 'trackHardwareCooling',
        weight: 0.2,
        label: {
          en: 'LSD, Aero & Track Cooling',
          de: 'Sperre, Aero & Rennstrecken-Kühlung',
          ru: 'Блокировка, аэро и охлаждение'
        },
        unitHint: {
          en: 'Mechanical LSD / diff lock, oil & coolant thermal headroom, brake ducts & curb weight',
          de: 'Mechanisches Sperrdifferenzial, Öl-/Wassertemperatur-Reserven, Bremsenkühlung & Gewicht',
          ru: 'Механическая блокировка дифференциала, запас охлаждения масла/ОЖ и обдув тормозов'
        }
      }
    ]
  },
  {
    id: 'enthEngagement',
    number: '3',
    label: {
      en: 'Driver Engagement & Emotion',
      de: 'Fahrerlebnis & Emotion',
      ru: 'Драйв и эмоции'
    },
    subtitle: {
      en: 'Rawness, Cockpit, Specialness',
      de: 'Purismus, Cockpit, Besonderheit',
      ru: 'Аналоговость, посадка, харизма'
    },
    unitHint: {
      en: 'Measures analog rawness (40%), driving position & cockpit focus (30%), and sense of occasion (30%) — 100% total.',
      de: 'Bewertet puristisches Fahrgefühl (40 %), Sitzposition & Cockpit-Fokus (30 %) sowie Charakter & Besonderheit (30 %) — 100 % gesamt.',
      ru: 'Оценивает честность и аналоговость ощущений (40%), посадку и кокпит (30%), а также харизму и ощущение особенного авто (30%).'
    },
    subRatings: [
      {
        key: 'rawnessAnalogFeel',
        weight: 0.4,
        label: {
          en: 'Rawness & Analog Connection',
          de: 'Purismus & ungefiltertes Gefühl',
          ru: 'Честность и аналоговость'
        },
        unitHint: {
          en: 'How connected and unfiltered the car feels without electronic nannies dulling the drive',
          de: 'Wie direkt und ungefiltert das Auto fährt, ohne dass Elektronik alles glattbügelt',
          ru: 'Насколько живым и нефильтрованным ощущается автомобиль без вмешательства электроники'
        }
      },
      {
        key: 'drivingPositionCockpit',
        weight: 0.3,
        label: {
          en: 'Driving Position & Cockpit Focus',
          de: 'Sitzposition & Cockpit-Ergonomie',
          ru: 'Посадка и эргономика кокпита'
        },
        unitHint: {
          en: 'Low hip point, bucket seat bolstering, wheel-to-shifter reach & pedal placement',
          de: 'Tiefe Sitzposition, Seitenhalt der Schalen, Abstand Lenkrad–Schalthebel & Pedalerie',
          ru: 'Низкая посадка, боковая поддержка ковшей, близость руля к рычагу КПП и педальный узел'
        }
      },
      {
        key: 'presenceSpecialness',
        weight: 0.3,
        label: {
          en: 'Visual Presence & Sense of Occasion',
          de: 'Präsenz & Besonderheitsfaktor',
          ru: 'Харизма и ощущение события'
        },
        unitHint: {
          en: 'Wide arches, bespoke hardware, rarity & how special every drive feels',
          de: 'Breite Kotflügel, eigenständige Technik, Seltenheit & wie besonders sich jede Fahrt anfühlt',
          ru: 'Уникальность облика, редкая техника и чувство праздника от каждой поездки'
        }
      }
    ]
  },
  {
    id: 'enthTuning',
    number: '4',
    label: {
      en: 'Tuning & Mod Potential',
      de: 'Tuning & Umbau-Potenzial',
      ru: 'Тюнинг и потенциал'
    },
    subtitle: {
      en: 'Power Ceiling, Internals, Aftermarket',
      de: 'Leistungsplus, Reserven, Teilemarkt',
      ru: 'Потенциал Stage, запас, тюнинг-рынок'
    },
    unitHint: {
      en: 'Scores Stage 1–4 power gains ceiling (40%), stock internals & drivetrain headroom (35%), and aftermarket parts support & cost-per-HP (25%) — 100% total.',
      de: 'Bewertet Leistungsplus Stage 1–4 (40 %), Reserven von Block, Kupplung & Getriebe (35 %) sowie Teileangebot & Preis pro PS (25 %) — 100 % gesamt.',
      ru: 'Оценивает потолок мощности Stage 1–4 (40%), запас прочности блока/КПП/сцепления (35%) и развитость тюнинг-рынка с ценой за л.с. (25%).'
    },
    subRatings: [
      {
        key: 'powerGainsPotential',
        weight: 0.4,
        label: {
          en: 'Power Gains Ceiling (Stage 1–4)',
          de: 'Leistungspotenzial (Stage 1–4)',
          ru: 'Потенциал роста мощности (Stage 1–4)'
        },
        unitHint: {
          en: 'Realistic HP/Nm gains from ECU remap, bolt-ons (Stage 2) & hybrid/big-turbo builds (Stage 3–4)',
          de: 'Realer Leistungszuwachs per Software (Stage 1), Hardware (Stage 2) & Upgrade-Lader (Stage 3–4)',
          ru: 'Реальный прирост л.с./Н·м от прошивки Stage 1, впуска/выпуска Stage 2 и гибридных/больших турбин Stage 3–4'
        }
      },
      {
        key: 'internalsHeadroom',
        weight: 0.35,
        label: {
          en: 'Stock Internals & Gearbox Limits',
          de: 'Block-, Kupplungs- & Getriebereserven',
          ru: 'Запас прочности поршневой и КПП'
        },
        unitHint: {
          en: 'How much torque/HP stock rods, pistons, head gasket, clutch & gearbox handle before upgrades',
          de: 'Wie viel Drehmoment/PS Serien-Pleuel, Kolben, Kupplung & Getriebe sicher verkraften',
          ru: 'Сколько момента и сил выдерживают заводские шатуны, поршни, сцепление и КПП до доработок'
        }
      },
      {
        key: 'aftermarketEcosystem',
        weight: 0.25,
        label: {
          en: 'Aftermarket Support & Cost-per-HP',
          de: 'Teilemarkt & Preis pro PS',
          ru: 'Тюнинг-рынок и цена за л.с.'
        },
        unitHint: {
          en: 'Availability of proven off-the-shelf maps, coilovers, BBKs & Euro-per-HP value',
          de: 'Verfügbarkeit fertiger Software-Maps, Gewindefahrwerke, Bremskits & Kosten pro Mehr-PS',
          ru: 'Доступность готовых прошивок, винтовых подвесок, тормозных китов и цена одной добавленной л.с.'
        }
      }
    ]
  },
  {
    id: 'enthOwnership',
    number: '5',
    label: {
      en: 'Enthusiast Ownership & Value',
      de: 'Haltung, Substanz & Werterhalt',
      ru: 'Владение, надёжность и цена'
    },
    subtitle: {
      en: 'Reliability, Consumables, Resale, Usability',
      de: 'Substanz, Verschleiß, Wert, Alltag',
      ru: 'Надёжность, расходники, ликвидность'
    },
    unitHint: {
      en: 'Tracks mechanical durability under spirited use (35%), track consumables & parts cost (25%), collector resale retention (20%), and weekend/daily usability (20%).',
      de: 'Bewertet Haltbarkeit bei sportlicher Nutzung (35 %), Verschleißteile-Kosten (25 %), Sammler-Werterhalt (20 %) & Wochenend-Alltagstauglichkeit (20 %).',
      ru: 'Оценивает надёжность при активной езде (35%), стоимость спортивных расходников (25%), коллекционную ликвидность (20%) и удобство выходного дня (20%).'
    },
    subRatings: [
      {
        key: 'enthusiastReliability',
        weight: 0.35,
        label: {
          en: 'Hard-Use Mechanical Reliability',
          de: 'Haltbarkeit bei sportlicher Nutzung',
          ru: 'Надёжность при активной езде'
        },
        unitHint: {
          en: 'Engine, gearbox & cooling dependability when driven hard on B-roads or circuits',
          de: 'Standfestigkeit von Motor, Getriebe & Kühlung auf Landstraße und Rundstrecke',
          ru: 'Выносливость мотора, КПП и охлаждения при быстрой езде по серпантинам и треку'
        }
      },
      {
        key: 'consumablesPartsCost',
        weight: 0.25,
        label: {
          en: 'Consumables & Specialist Parts Cost',
          de: 'Verschleiß- & Ersatzteilkosten',
          ru: 'Стоимость расходников и запчастей'
        },
        unitHint: {
          en: 'Cost of performance tyres, two-piece brake discs, pads, clutches & specialist servicing',
          de: 'Kosten für Sportreifen, Bremsscheiben/Beläge, Kupplung & Fachwerkstatt-Wartung',
          ru: 'Цена спортивной резины, составных тормозных дисков, колодок, сцепления и сервиса'
        }
      },
      {
        key: 'collectorResaleValue',
        weight: 0.2,
        label: {
          en: 'Collector Demand & Resale Curve',
          de: 'Sammler-Nachfrage & Werterhalt',
          ru: 'Коллекционный спрос и ликвидность'
        },
        unitHint: {
          en: 'Enthusiast desirability, limited-run appeal & long-term value stability',
          de: 'Begehrlichkeit unter Enthusiasten, Limitierungs-Bonus & langfristige Wertstabilität',
          ru: 'Спрос среди энтузиастов, редкость версии и долгосрочное сохранение цены'
        }
      },
      {
        key: 'weekendDailyUsability',
        weight: 0.2,
        label: {
          en: 'Weekend & Daily Usability',
          de: 'Wochenend- & Alltagstauglichkeit',
          ru: 'Удобство в поездках и на каждый день'
        },
        unitHint: {
          en: 'Boot space for weekend bags/track tyres, adaptive damper comfort & cruising civility',
          de: 'Kofferraum für Wochenend-Gepäck, adaptive Dämpfer-Spreizung & Reisetauglichkeit',
          ru: 'Багажник для поездок на трек/выходные, адекватность подвески и комфорт на трассе'
        }
      }
    ]
  }
];

const ENTHUSIAST_SPEC_ROWS = {
  accelerationSpeed: [
    { key: 'sprint0100', label: { en: '0–100 km/h', de: '0–100 km/h', ru: '0–100 км/ч' } },
    {
      key: 'quarterMile',
      label: { en: '1/4 Mile (400m)', de: '1/4 Meile (400 m)', ru: '1/4 мили (400 м)' }
    },
    { key: 'sprint100200', label: { en: '100–200 km/h', de: '100–200 km/h', ru: '100–200 км/ч' } },
    { key: 'topSpeed', label: { en: 'Top Speed', de: 'Vmax', ru: 'Макс. скорость' } }
  ],
  throttlePowerband: [
    { key: 'peakTorque', label: { en: 'Peak Torque', de: 'Drehmoment', ru: 'Момент' } },
    {
      key: 'redlineRpm',
      label: {
        en: 'Redline / Forced Ind.',
        de: 'Drehzahllimit / Aufladung',
        ru: 'Отсечка / Наддув'
      }
    }
  ],
  gearboxEngagement: [
    { key: 'gearbox', label: { en: 'Gearbox', de: 'Getriebe', ru: 'КПП' } },
    {
      key: 'shiftFeel',
      label: { en: 'Shift Feel / Ratios', de: 'Schaltgefühl / Übersetzung', ru: 'Чёткость / Ряд' }
    }
  ],
  exhaustSoundCharacter: [
    {
      key: 'exhaustNote',
      label: { en: 'Exhaust & Sound', de: 'Klang & Abgasanlage', ru: 'Звук и выхлоп' }
    }
  ],
  corneringBalanceGrip: [
    { key: 'kerbWeight', label: { en: 'Curb Weight', de: 'Leergewicht', ru: 'Масса' } },
    {
      key: 'powerToWeight',
      label: { en: 'Power-to-Weight', de: 'Leistungsgewicht', ru: 'Удельная масса' }
    }
  ],
  steeringFeedback: [
    {
      key: 'chassisFeel',
      label: { en: 'Chassis & Steering', de: 'Fahrwerk & Lenkung', ru: 'Шасси и руль' }
    },
    { key: 'steeringRack', label: { en: 'Steering Rack', de: 'Lenksystem', ru: 'Рулевая рейка' } }
  ],
  brakingTrackFade: [
    { key: 'braking1000', label: { en: '100–0 km/h', de: '100–0 km/h', ru: '100–0 км/ч' } },
    { key: 'brakeSetup', label: { en: 'Brake Hardware', de: 'Bremsanlage', ru: 'Тормоза' } }
  ],
  trackHardwareCooling: [
    {
      key: 'tractionDiff',
      label: { en: 'Differential / AWD', de: 'Sperre / Antrieb', ru: 'Дифференциал / Привод' }
    },
    {
      key: 'trackCooling',
      label: { en: 'Cooling & Aero', de: 'Kühlung & Aero', ru: 'Охлаждение и аэро' }
    }
  ],
  rawnessAnalogFeel: [
    {
      key: 'driverAidsOff',
      label: { en: 'ESC / Driver Aids', de: 'ESP / Eingriffe', ru: 'ESP / Электроника' }
    }
  ],
  drivingPositionCockpit: [
    {
      key: 'cabinMaterials',
      label: { en: 'Seats & Cockpit', de: 'Sitze & Cockpit', ru: 'Ковши и кокпит' }
    }
  ],
  presenceSpecialness: [
    {
      key: 'bespokeHardware',
      label: { en: 'Special Hardware', de: 'Besondere Technik', ru: 'Уникальная техника' }
    }
  ],
  powerGainsPotential: [
    {
      key: 'stage1Gain',
      label: { en: 'Stage 1 Output', de: 'Stage 1 Leistung', ru: 'Выход Stage 1' }
    },
    {
      key: 'maxStageHp',
      label: { en: 'Max Stage Ceiling', de: 'Max. Stage-Potenzial', ru: 'Потолок Stage' }
    }
  ],
  internalsHeadroom: [
    {
      key: 'internalsLimit',
      label: { en: 'Stock Internals Limit', de: 'Serienblock-Limit', ru: 'Запас сток-мотора' }
    }
  ],
  aftermarketEcosystem: [
    {
      key: 'aftermarketSupport',
      label: { en: 'Aftermarket Support', de: 'Teilemarkt', ru: 'Тюнинг-рынок' }
    }
  ],
  enthusiastReliability: [
    { key: 'engineName', label: { en: 'Engine Code', de: 'Motorcode', ru: 'Код мотора' } },
    {
      key: 'knownWeakPoints',
      label: { en: 'Key Watch-Out', de: 'Haupt-Schwachstelle', ru: 'Главный риск' }
    }
  ],
  consumablesPartsCost: [
    {
      key: 'trackConsumables',
      label: { en: 'Tyres & Brakes', de: 'Reifen & Bremsen', ru: 'Шины и тормоза' }
    },
    {
      key: 'partsCostTier',
      label: { en: 'Parts Cost Tier', de: 'Teilepreis-Niveau', ru: 'Цена запчастей' }
    }
  ],
  collectorResaleValue: [
    { key: 'valueRetention', label: { en: 'Value Retention', de: 'Werterhalt', ru: 'Сохр. цены' } },
    { key: 'resaleDemand', label: { en: 'Collector Demand', de: 'Sammler-Nachfrage', ru: 'Спрос' } }
  ],
  weekendDailyUsability: [
    {
      key: 'rideTuning',
      label: { en: 'Damper Spread', de: 'Fahrwerks-Spreizung', ru: 'Жёсткость' }
    },
    { key: 'bootVolume', label: { en: 'Boot Volume', de: 'Kofferraum', ru: 'Багажник' } }
  ]
};

const TUNING_STAGE_ORDER = [
  { id: 'stock', label: { en: 'Stock', de: 'Serie', ru: 'Сток' } },
  { id: 'stage1', label: { en: 'Stage 1', de: 'Stage 1', ru: 'Stage 1' } },
  { id: 'stage1Plus', label: { en: 'Stage 1+', de: 'Stage 1+', ru: 'Stage 1+' } },
  { id: 'stage2', label: { en: 'Stage 2', de: 'Stage 2', ru: 'Stage 2' } },
  { id: 'stage2Plus', label: { en: 'Stage 2+', de: 'Stage 2+', ru: 'Stage 2+' } },
  { id: 'stage3', label: { en: 'Stage 3', de: 'Stage 3', ru: 'Stage 3' } },
  { id: 'stage3Plus', label: { en: 'Stage 3+', de: 'Stage 3+', ru: 'Stage 3+' } },
  { id: 'stage4', label: { en: 'Stage 4', de: 'Stage 4', ru: 'Stage 4' } }
];

// Reusable Trilingual Spec Tokens (@token) for DRY cars-data.js entries

const ENTHUSIAST_CAR_TYPE_ORDER = ['hot-hatch', 'roadster', 'coupe', 'sports-sedan', 'suv'];
