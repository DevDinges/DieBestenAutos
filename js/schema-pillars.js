// AutoDuel Core Pillar & Type Schemas
const PILLAR_ICONS = {
  reliabilityQuality: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.2 16.2l-.7-.1-.7 1.1H7.9l-.6-1.3-1.2-.5-1.2.6-1.4-1.4.6-1.2-.5-1.2-1.3-.6V9.7l1.3-.6.5-1.2-.6-1.2 1.4-1.4 1.2.6 1.2-.5.6-1.3h1.9l.6 1.3 1.2.5 1.2-.6 1.4 1.4-.6 1.2.5 1.2 1.3.6v1.4"/><circle cx="8.9" cy="10.7" r="2.4"/><path d="M17 11.4l4.4 1.7v3.2c0 2.8-1.9 4.9-4.4 5.8-2.5-.9-4.4-3-4.4-5.8v-3.2l4.4-1.7z"/><path d="M15 16.7l1.4 1.4 2.8-2.9"/></svg>`,
  comfortCabin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.2" y="3.5" width="2.4" height="3" rx="1"/><path d="M2.6 8l1.7 9.2c.2.9 1 1.5 1.9 1.5h6.3"/><circle cx="10.2" cy="5.2" r="2.1" fill="currentColor" stroke="none"/><path d="M8.8 9.2l1.4 5.4h4.4l2.9 4.2" stroke-width="2.4"/><path d="M9.5 10.6l3.3 1.5 3.2-1.2" stroke-width="2"/><path d="M18.6 7.8l-1.3 5.2M18 10.4l2.8.7" stroke-width="1.8"/></svg>`,
  spacePracticality: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.2 4.6h3.2c2.1 0 3.7 1.1 4.8 3l1.4 2.3 4.8.7c1.4.2 2.4 1.2 2.4 2.6v2.2c0 .8-.5 1.3-1.3 1.3h-3.6"/><path d="M2.2 16.7h4.3"/><circle cx="10.2" cy="16.7" r="3.3"/><path d="M11.6 9.9c1.5-1.5 3.3-2.3 5.5-2.3"/><path d="M18.8 15.2h2.2a1.2 1.2 0 001.2-1.2v-1"/></svg>`,
  performanceDynamics: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.2 17.5a9 9 0 1115.6 0"/><path d="M12 4.5v2M5.6 7.6l1.4 1.4M18.4 7.6l-1.4 1.4M3.8 13.5h2M18.2 13.5h2"/><circle cx="12" cy="14.5" r="1.8"/><path d="M13.3 13.2L17 9.5"/></svg>`,
  runningCostsTco: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="9.2" cy="6.2" rx="6.2" ry="2.4"/><path d="M3 6.2v9.6M15.4 6.2v2.4"/><path d="M3 9.4a6.2 2.4 0 008.2 1.8M3 12.6a6.2 2.4 0 006.8 1.9M3 15.8a6.2 2.4 0 007.4 1.9"/><circle cx="15.2" cy="14.8" r="6.2"/><path d="M17.3 12.4a3.1 3.1 0 100 4.8M12.4 14h3.6M12.4 15.6h3.2"/></svg>`,
  enthPowertrain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.2 17.5a9 9 0 1115.6 0"/><path d="M12 4.5v2M5.6 7.6l1.4 1.4M18.4 7.6l-1.4 1.4M3.8 13.5h2M18.2 13.5h2"/><circle cx="12" cy="14.5" r="1.8"/><path d="M13.3 13.2L17 9.5"/></svg>`,
  enthChassisTrack: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 18c2-7 5-12 8-12s6 5 8 12"/><circle cx="12" cy="12" r="2.2"/><path d="M3 18h18"/></svg>`,
  enthEngagement: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M3.6 10h16.8M12 14.2V21"/></svg>`,
  enthTuning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 00-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 005.4-5.4l-2.5 2.5-2.2-2.2 2.7-3.3z"/></svg>`,
  enthOwnership: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3.5v5c0 4.8-3.4 8.5-8 9.5-4.6-1-8-4.7-8-9.5v-5L12 3z"/><path d="M9.5 12.2l1.8 1.8 3.4-3.6"/></svg>`
};

const STAT_PILLARS = [
  {
    id: 'performanceDynamics',
    number: '1',
    label: {
      en: 'Performance & Dynamics',
      de: 'Fahrleistung & Dynamik',
      ru: 'Динамика и управляемость'
    },
    subtitle: {
      en: 'Sprint, Torque, Handling, Brakes',
      de: 'Sprint, Durchzug, Kurven, Bremsen',
      ru: 'Разгон, тяга, шасси, тормоза'
    },
    unitHint: {
      en: 'Rates 0–100 sprint (30%), mid-range overtaking torque (30%), cornering composure (25%), and braking (15%) — weighted 100% total (max 10.0). Reflects both driving fun and highway reserves.',
      de: 'Bewertet Sprint 0–100 (30 %), Durchzug (30 %), Kurvenverhalten (25 %) und Bremsen (15 %) — gewichtete 100 %-Wertung (max. 10,0). Spiegelt Fahrspaß und Überholreserven wider.',
      ru: 'Оценивает разгон 0–100 (30%), тягу на обгонах (30%), управляемость (25%) и тормоза (15%) — взвешенные 100% (макс. 10.0). Показывает запас динамики и удовольствие от вождения.'
    },
    subRatings: [
      {
        key: 'accelerationOvertaking',
        weight: 0.3,
        label: {
          en: 'Acceleration & Top Speed (0–100)',
          de: 'Beschleunigung & Höchstgeschwindigkeit',
          ru: 'Разгон 0–100 км/ч и макс. скорость'
        },
        unitHint: {
          en: '0–100 km/h sprint & top speed (Road-car scale: 10 = ≤4.8 s / 270+ km/h)',
          de: '0–100 km/h Sprint & Höchstgeschwindigkeit (Pkw-Maßstab: 10 = ≤4,8 s / 270+ km/h)',
          ru: 'Разгон 0–100 км/ч и макс. скорость (Шкала для авто: 10 = ≤4,8 с / 270+ км/ч)'
        }
      },
      {
        key: 'midRangeTorquePassing',
        weight: 0.3,
        label: {
          en: 'Mid-Range Torque & Overtaking (Nm)',
          de: 'Durchzug & Überholkraft (Nm)',
          ru: 'Тяга и эластичность (80–120 км/ч)'
        },
        unitHint: {
          en: 'Peak torque (Nm), turbo/diesel passing punch & 80–120 km/h highway elasticity',
          de: 'Drehmoment (Nm), Elastizität bei 80–120 km/h & Überholreserve ohne Herunterschalten',
          ru: 'Крутящий момент (Н·м) и уверенность обгонов на трассе (80–120 км/ч)'
        }
      },
      {
        key: 'handlingAgility',
        weight: 0.25,
        label: {
          en: 'Handling, Steering & Traction',
          de: 'Kurvenverhalten, Lenkung & Traktion',
          ru: 'Управляемость, рулевое и зацеп'
        },
        unitHint: {
          en: 'Cornering composure, steering precision & FWD/RWD/AWD wet/winter traction',
          de: 'Kurvenstabilität, Lenkpräzision sowie Traktion bei Nässe und Winter (FWD/RWD/AWD)',
          ru: 'Точность руля, устойчивость в поворотах и зацеп (FWD/RWD/AWD)'
        }
      },
      {
        key: 'brakingPerformance',
        weight: 0.15,
        label: {
          en: 'Braking Performance & Fade Resistance',
          de: 'Bremsleistung & Standfestigkeit',
          ru: 'Тормозная динамика и выносливость'
        },
        unitHint: {
          en: '100–0 km/h stopping distance, pedal modulation & thermal fade resistance',
          de: 'Bremsweg 100–0 km/h, Pedaldosierbarkeit & Fading-Resistenz',
          ru: 'Тормозной путь 100–0 км/ч, информативность педали и стойкость к перегреву'
        }
      }
    ]
  },
  {
    id: 'reliabilityQuality',
    number: '2',
    label: {
      en: 'Reliability & Durability',
      de: 'Zuverlässigkeit & Haltbarkeit',
      ru: 'Надёжность и ресурс'
    },
    subtitle: {
      en: 'Engine, Gearbox, Rust, Electrics',
      de: 'Motor, Getriebe, Rost, Elektrik',
      ru: 'Мотор, КПП, кузов, электрика'
    },
    unitHint: {
      en: 'Measures long-term dependability weighted by real repair impact: engine (45%), gearbox/driveline (25%), rust/chassis (15%), and electronics (15%) — 100% total (max 10.0).',
      de: 'Bewertet Langzeit-Haltbarkeit nach realem Kostenrisiko: Motor (45 %), Getriebe/Antrieb (25 %), Rost/Fahrwerk (15 %) und Elektrik (15 %) — 100 % gesamt (max. 10,0).',
      ru: 'Оценивает надёжность с учётом цены ремонта: двигатель (45%), КПП и привод (25%), кузов/подвеска (15%) и электрика (15%) — 100% в сумме (макс. 10.0).'
    },
    subRatings: [
      {
        key: 'powertrainDurability',
        weight: 0.45,
        label: {
          en: 'Engine & Turbo/Injection',
          de: 'Motor, Turbo & Einspritzung',
          ru: 'Двигатель, турбина и впрыск'
        },
        unitHint: {
          en: 'TÜV / ADAC defect rate, internal engine wear, timing drive & injection longevity',
          de: 'TÜV-/ADAC-Mängelquote, Motorblock, Steuerkette/Zahnriemen, Turbo & Einspritzung',
          ru: 'Ресурс двигателя, ГРМ, турбины и топливной аппаратуры по рейтингам TÜV / ADAC'
        }
      },
      {
        key: 'transmissionDriveline',
        weight: 0.25,
        label: {
          en: 'Gearbox, Clutch & Driveline',
          de: 'Getriebe, Kupplung & Antrieb',
          ru: 'КПП, сцепление и привод'
        },
        unitHint: {
          en: 'Gearbox longevity, shift smoothness, clutch/DMF or automatic/e-CVT durability',
          de: 'Getriebehaltbarkeit, Schaltkomfort, Kupplung/ZMS bzw. Automatik-/e-CVT-Robustheit',
          ru: 'Ресурс коробки передач, сцепления/маховика или автомата и приводов'
        }
      },
      {
        key: 'buildQualityRust',
        weight: 0.15,
        label: {
          en: 'Rust Protection & Chassis Wear',
          de: 'Rostschutz & Fahrwerksverschleiß',
          ru: 'Защита от коррозии и подвеска'
        },
        unitHint: {
          en: 'Underbody & subframe corrosion protection plus suspension/axle TÜV wear rates',
          de: 'Unterboden- & Achsträger-Rostschutz sowie Fahrwerks-/Achs-Verschleiß (TÜV)',
          ru: 'Антикоррозийная стойкость днища/подрамника и ресурс элементов подвески'
        }
      },
      {
        key: 'electronicsReliability',
        weight: 0.15,
        label: {
          en: 'Electrical & Sensor Reliability',
          de: 'Elektrik- & Sensor-Zuverlässigkeit',
          ru: 'Надёжность электрики и датчиков'
        },
        unitHint: {
          en: 'Pure electrical fault resistance: sensors, ECUs, alternator, starter & wiring',
          de: 'Störungsfreiheit bei Sensorik, Steuergeräten, Lichtmaschine, Anlasser & Kabelbaum',
          ru: 'Безотказность датчиков, блоков ЭБУ, проводки, стартера и генератора'
        }
      }
    ]
  },
  {
    id: 'runningCostsTco',
    number: '3',
    label: {
      en: 'Running Costs & Value',
      de: 'Unterhaltskosten & Wert',
      ru: 'Расходы и ликвидность'
    },
    subtitle: {
      en: 'Fuel, Tax, Insurance, Service, Resale',
      de: 'Verbrauch, Steuer, Versicherung, Wartung, Wert',
      ru: 'Расход, налог, страховка, ТО, ликвидность'
    },
    unitHint: {
      en: 'Tracks ownership costs weighted by wallet impact: maintenance & repair risk (40%), real-world fuel economy (25%), resale retention (20%), and tax & insurance (15%) — 100% total (max 10.0).',
      de: 'Bewertet Unterhaltskosten nach Budget-Einfluss: Wartung & Reparaturrisiko (40 %), Praxisverbrauch (25 %), Werterhalt (20 %) sowie Steuer & Versicherung (15 %) — 100 % gesamt (max. 10,0).',
      ru: 'Оценивает стоимость владения: обслуживание и ремонт (40%), реальный расход топлива (25%), ликвидность (20%), налог и страховка (15%) — 100% в сумме (макс. 10.0).'
    },
    subRatings: [
      {
        key: 'efficiencyFuel',
        weight: 0.25,
        label: {
          en: 'Real-World Fuel Economy & Range',
          de: 'Praxisverbrauch & Reichweite',
          ru: 'Реальный расход топлива и запас хода'
        },
        unitHint: {
          en: 'Real-world mixed fuel consumption (L/100 km) & full-tank driving range',
          de: 'Realer Kraftstoffverbrauch im Alltag (L/100km) & Tankreichweite',
          ru: 'Реальный расход топлива в смешанном цикле (л/100 км) и запас хода'
        }
      },
      {
        key: 'taxInsuranceNorm',
        weight: 0.15,
        label: {
          en: 'Tax, Insurance & Euro Norm',
          de: 'Steuer, Versicherung & Umweltnorm',
          ru: 'Налог, страховка и эко-класс'
        },
        unitHint: {
          en: 'Annual road tax (CO2/displacement), insurance cost tier & Euro emissions zone status',
          de: 'Steuer & Versicherung (CO2/Hubraum, Tarifniveau) & Euro-Abgasnorm / Umweltzone',
          ru: 'Ежегодный налог, стоимость страховки и экологический класс Euro'
        }
      },
      {
        key: 'maintenanceRepairCosts',
        weight: 0.4,
        label: {
          en: 'Maintenance, Wear Parts & Repairs',
          de: 'Wartung, Verschleiß & Reparaturkosten',
          ru: 'Обслуживание, расходники и ремонт'
        },
        unitHint: {
          en: 'Routine service bills, tyres/brakes wear parts & potential major repair costs',
          de: 'Inspektionskosten, Verschleißteile (Bremsen/Reifen) & mögliche Reparaturrisiken',
          ru: 'Стоимость планового ТО, расходников и потенциального крупного ремонта'
        }
      },
      {
        key: 'depreciationResale',
        weight: 0.2,
        label: {
          en: 'Used Market & Depreciation',
          de: 'Gebrauchtmarkt & Wertstabilität',
          ru: 'Вторичный рынок и ликвидность'
        },
        unitHint: {
          en: 'Used market demand, value retention over 3/5+ years & resale liquidity',
          de: 'Werterhalt, Nachfrage auf dem Gebrauchtwagenmarkt & Wiederverkaufswert',
          ru: 'Спрос на вторичном рынке, сохранность остаточной стоимости и ликвидность'
        }
      }
    ]
  },
  {
    id: 'comfortCabin',
    number: '4',
    label: {
      en: 'Comfort, Cabin & Safety',
      de: 'Komfort, Innenraum & Sicherheit',
      ru: 'Комфорт, салон и безопасность'
    },
    subtitle: {
      en: 'Ride, Materials, Visibility, Safety',
      de: 'Federung, Material, Sicht, Sicherheit',
      ru: 'Плавность, салон, обзор, безопасность'
    },
    unitHint: {
      en: 'Covers ride & highway quietness (30%), cabin build & controls (25%), crash/assist safety (25%), and visibility & city ease (20%) — 100% total (max 10.0).',
      de: 'Bewertet Federungs- & Geräuschkomfort (30 %), Innenraum & Bedienung (25 %), Sicherheit (25 %) sowie Rundumsicht & Stadt-Wendigkeit (20 %) — 100 % gesamt (max. 10,0).',
      ru: 'Оценивает плавность и тишину (30%), качество салона (25%), безопасность (25%) и обзорность в городе (20%) — 100% в сумме (макс. 10.0).'
    },
    subRatings: [
      {
        key: 'rideNoiseComfort',
        weight: 0.3,
        label: {
          en: 'Ride, Seat & Noise Comfort (NVH)',
          de: 'Federungs-, Sitz- & Geräuschkomfort',
          ru: 'Плавность хода, сиденья и шумоизоляция'
        },
        unitHint: {
          en: 'Bump absorption, long-trip seat support & highway cabin quietness (NVH)',
          de: 'Abrollkomfort auf schlechten Straßen, Langstreckensitze & Geräuschdämmung',
          ru: 'Энергоёмкость подвески, удобство кресел на дальняке и тишина на трассе'
        }
      },
      {
        key: 'interiorQualityFeatures',
        weight: 0.25,
        label: {
          en: 'Interior Quality, Controls & Features',
          de: 'Materialqualität, Bedienung & Ausstattung',
          ru: 'Качество салона, эргономика и оснащение'
        },
        unitHint: {
          en: 'Cabin materials & switchgear feel, control ergonomics & comfort equipment',
          de: 'Haptik, Verarbeitung, Bedienbarkeit von Klima/Audio & Serienausstattung',
          ru: 'Качество отделки, удобство органов управления, климата и мультимедиа'
        }
      },
      {
        key: 'visibilityManeuverability',
        weight: 0.2,
        label: {
          en: 'Visibility & City Maneuverability',
          de: 'Rundumsicht & Wendigkeit (Stadt)',
          ru: 'Обзорность и манёвренность'
        },
        unitHint: {
          en: 'All-round visibility, blind spots, turning circle & urban parking ease',
          de: 'Übersichtlichkeit, tote Winkel, Wendekreis & Einparktauglichkeit im Alltag',
          ru: 'Обзорность с места водителя, радиус разворота и удобство парковки в городе'
        }
      },
      {
        key: 'safetyProtection',
        weight: 0.25,
        label: {
          en: 'Active & Passive Safety',
          de: 'Aktive & Passive Sicherheit',
          ru: 'Активная и пассивная безопасность'
        },
        unitHint: {
          en: 'Euro NCAP crash protection, airbags, ESP stability & driver-assistance systems',
          de: 'Euro-NCAP-Crashtest, Airbags, ESP-Stabilität & Assistenzsysteme',
          ru: 'Рейтинг краш-тестов Euro NCAP, подушки безопасности, ESP и ассистенты'
        }
      }
    ]
  },
  {
    id: 'spacePracticality',
    number: '5',
    label: {
      en: 'Space & Practicality',
      de: 'Platzangebot & Alltag',
      ru: 'Простор и практичность'
    },
    subtitle: {
      en: 'Passenger Room, Boot, Towing',
      de: 'Raumangebot, Kofferraum, Zuladung',
      ru: 'Салон, багажник, грузоподъёмность'
    },
    unitHint: {
      en: 'Evaluates passenger room & access (40%), boot volume & seat folding (40%), and payload/towing limits (20%) — 100% total (max 10.0).',
      de: 'Bewertet Platzangebot & Einstieg (40 %), Kofferraum & Klappkonzept (40 %) sowie Zuladung & Anhängelast (20 %) — 100 % gesamt (max. 10,0).',
      ru: 'Оценивает простор салона (40%), багажник и трансформацию (40%), а также грузоподъёмность и буксировку (20%) — 100% в сумме (макс. 10.0).'
    },
    subRatings: [
      {
        key: 'passengerSpaceErgonomics',
        weight: 0.4,
        label: {
          en: 'Passenger Room & Cabin Access',
          de: 'Platzangebot (Passagiere) & Einstieg',
          ru: 'Простор для пассажиров и посадка'
        },
        unitHint: {
          en: 'Front/rear knee and headroom, 3-across width, door access & ISOFIX ease',
          de: 'Kopf- und Beinfreiheit vorn/hinten, Einstiegskomfort & ISOFIX-Zugang',
          ru: 'Запас места для ног и над головой, удобство входа и креплений ISOFIX'
        }
      },
      {
        key: 'interiorBootSpace',
        weight: 0.4,
        label: {
          en: 'Boot Space & Loading',
          de: 'Kofferraum & Beladung',
          ru: 'Багажник и удобство погрузки'
        },
        unitHint: {
          en: 'Boot volume (VDA liters), folding seat geometry, opening width & load height',
          de: 'Kofferraumvolumen (Liter), Klappmechanik, Ladekante & Variabilität',
          ru: 'Объём багажника в литрах, трансформация сидений и удобство погрузки'
        }
      },
      {
        key: 'payloadTowing',
        weight: 0.2,
        label: {
          en: 'Payload, Roof Load & Towing',
          de: 'Zuladung, Dach- & Anhängelast',
          ru: 'Грузоподъёмность и буксировка'
        },
        unitHint: {
          en: 'Max payload (kg), roof load limit & unbraked/braked trailer towing capacity',
          de: 'Maximale Zuladung (kg), Dachlast sowie ungebremste/gebremste Anhängelast',
          ru: 'Полезная нагрузка (кг), нагрузка на крышу и масса буксируемого прицепа'
        }
      }
    ]
  }
];

const SUB_STAT_SPEC_ROWS = {
  powertrainDurability: [
    { key: 'engineName', label: { en: 'Engine', de: 'Motor', ru: 'Двигатель' } },
    {
      key: 'forcedInduction',
      label: { en: 'Turbo / E-Assist', de: 'Turbo / E-Motor', ru: 'Турбо / Эл. мотор' }
    },
    { key: 'injection', label: { en: 'Injection', de: 'Einspritzung', ru: 'Впрыск' } }
  ],
  transmissionDriveline: [
    { key: 'gearbox', label: { en: 'Gearbox', de: 'Getriebe', ru: 'КПП' } },
    {
      key: 'clutchDmf',
      label: { en: 'Clutch / DMF', de: 'Kupplung / ZMS', ru: 'Сцепление / Мах.' }
    },
    { key: 'driveline', label: { en: 'Driveline', de: 'Antrieb', ru: 'Привод' } }
  ],
  buildQualityRust: [
    { key: 'rustProtection', label: { en: 'Rust Protection', de: 'Rostschutz', ru: 'Антикор' } },
    { key: 'suspensionWear', label: { en: 'Suspension', de: 'Fahrwerk', ru: 'Подвеска' } }
  ],
  electronicsReliability: [
    {
      key: 'starterAlternator',
      label: { en: 'Starter / Alt.', de: 'Anlasser / LiMa', ru: 'Стартер / Ген.' }
    },
    { key: 'electronicsRisk', label: { en: 'Electronics', de: 'Elektrik', ru: 'Электрика' } }
  ],
  rideNoiseComfort: [
    { key: 'rideTuning', label: { en: 'Ride Tuning', de: 'Federung', ru: 'Плавность' } },
    {
      key: 'highwayNoise',
      label: { en: 'Noise (130 km/h)', de: 'Lärm (130 km/h)', ru: 'Шум (130 км/ч)' }
    }
  ],
  interiorQualityFeatures: [
    { key: 'cabinMaterials', label: { en: 'Materials', de: 'Materialien', ru: 'Материалы' } },
    { key: 'controls', label: { en: 'Controls', de: 'Bedienung', ru: 'Управление' } }
  ],
  visibilityManeuverability: [
    { key: 'turningCircle', label: { en: 'Turning Circle', de: 'Wendekreis', ru: 'Разворот' } },
    { key: 'visibility', label: { en: 'Visibility', de: 'Rundumsicht', ru: 'Обзорность' } }
  ],
  safetyProtection: [
    { key: 'euroNcap', label: { en: 'Euro NCAP', de: 'Euro NCAP', ru: 'Euro NCAP' } },
    { key: 'safetyTech', label: { en: 'Safety Tech', de: 'Assistenten', ru: 'Ассистенты' } }
  ],
  passengerSpaceErgonomics: [
    { key: 'rearRoom', label: { en: 'Rear Space', de: 'Fond-Platz', ru: 'Места сзади' } },
    {
      key: 'isofixEntry',
      label: { en: 'ISOFIX / Entry', de: 'ISOFIX / Einstieg', ru: 'ISOFIX / Посадка' }
    }
  ],
  interiorBootSpace: [
    { key: 'bootVolume', label: { en: 'Boot Volume', de: 'Kofferraum', ru: 'Багажник' } },
    { key: 'seatUtility', label: { en: 'Seat Folding', de: 'Sitzkonzept', ru: 'Трансформация' } }
  ],
  payloadTowing: [
    {
      key: 'payloadRoof',
      label: { en: 'Payload / Roof', de: 'Zuladung / Dach', ru: 'Нагрузка / Крыша' }
    },
    {
      key: 'towingBraked',
      label: { en: 'Towing (Braked)', de: 'Anhängelast', ru: 'Прицеп (торм.)' }
    }
  ],
  accelerationOvertaking: [
    { key: 'sprint0100', label: { en: '0–100 km/h', de: '0–100 km/h', ru: '0–100 км/ч' } },
    { key: 'topSpeed', label: { en: 'Top Speed', de: 'Vmax', ru: 'Макс. скорость' } }
  ],
  midRangeTorquePassing: [
    { key: 'peakTorque', label: { en: 'Peak Torque', de: 'Drehmoment', ru: 'Момент' } },
    { key: 'passingPunch', label: { en: 'Passing Punch', de: 'Durchzug', ru: 'Эластичность' } }
  ],
  handlingAgility: [
    { key: 'chassisFeel', label: { en: 'Chassis Feel', de: 'Kurvenverhalten', ru: 'Шасси' } },
    {
      key: 'tractionDiff',
      label: { en: 'Traction / Diff', de: 'Traktion / Diff', ru: 'Зацеп / Дифф.' }
    }
  ],
  brakingPerformance: [
    { key: 'braking1000', label: { en: '100–0 km/h', de: '100–0 km/h', ru: '100–0 км/ч' } },
    { key: 'brakeSetup', label: { en: 'Brake Setup', de: 'Bremsanlage', ru: 'Тормоза' } }
  ],
  efficiencyFuel: [
    { key: 'realWorldFuel', label: { en: 'Real Fuel', de: 'Praxisverbrauch', ru: 'Реал. расход' } },
    { key: 'tankRange', label: { en: 'Tank / Range', de: 'Tank / Reichw.', ru: 'Бак / Запас' } }
  ],
  taxInsuranceNorm: [
    { key: 'euroNorm', label: { en: 'Euro Norm', de: 'Abgasnorm', ru: 'Эко-норма' } },
    {
      key: 'taxInsurance',
      label: { en: 'Tax & Insurance', de: 'Steuer & Vers.', ru: 'Налог и страх.' }
    }
  ],
  maintenanceRepairCosts: [
    { key: 'timingDrive', label: { en: 'Timing Drive', de: 'Steuerung', ru: 'Привод ГРМ' } },
    {
      key: 'serviceWear',
      label: { en: 'Service & Wear', de: 'Wartung & Teile', ru: 'ТО и расходн.' }
    }
  ],
  depreciationResale: [
    { key: 'valueRetention', label: { en: 'Value Retention', de: 'Werterhalt', ru: 'Сохр. цены' } },
    { key: 'resaleDemand', label: { en: 'Resale Demand', de: 'Nachfrage', ru: 'Ликвидность' } }
  ]
};

const SHARED_BUYER_FIT_CARDS = {
  globalPetrolCityZones: {
    en: 'You drive in urban low-emission zones: Clean Euro 5/6 petrol status means zero diesel-ban headaches and predictable road tax.',
    de: 'Du fährst in Umweltzonen: Sauberer Euro-5/6-Benziner ohne Fahrverbots-Sorgen und mit überschaubarer Kfz-Steuer.',
    ru: 'Ты ездишь по крупным городам: Чистый бензиновый класс Euro 5/6 избавляет от дизельных ограничений и лишних налогов.'
  },
  globalSimpleNoTurbo: {
    en: 'You want simple mechanics: No turbocharger, no high-pressure diesel pump, and no costly dual-mass flywheel to fail on you.',
    de: 'Du willst simple Technik: Kein Turbolader, keine Hochdruck-Dieselpumpe und kein teures Zweimassenschwungrad, das kaputtgehen kann.',
    ru: 'Тебе нужна простая конструкция: Без турбины, дорогого ТНВД и двухмассового маховика, которым нечему ломаться.'
  },
  globalDieselShortTripRisk: {
    en: 'You only drive short city hops: DPF, EGR valve, and dual-mass flywheel suffer badly if the diesel rarely reaches full motorway temperature.',
    de: 'Du fährst meist nur Kurzstrecke in der Stadt: Partikelfilter, AGR-Ventil und Zweimassenschwungrad leiden stark, wenn der Diesel selten richtig warm wird.',
    ru: 'Ты ездишь в основном на короткие дистанции: Сажевый фильтр, клапан EGR и двухмассовый маховик быстро страдают без регулярных прогревов на трассе.'
  },
  globalDieselLongRange: {
    en: 'You cover regular motorway miles: Strong mid-range torque and low cruising consumption make long commutes effortless for you.',
    de: 'Du spulst regelmäßig Autobahn-Kilometer ab: Kräftiger Durchzug bei mittleren Drehzahlen und niedriger Verbrauch machen lange Strecken entspannt.',
    ru: 'Ты часто ездишь по трассе: Уверенная тяга в среднем диапазоне и скромный расход делают дальние поездки лёгкими.'
  },
  globalHotHatchStiff: {
    en: 'You want a soft daily commuter: Firm track-tuned suspension and low-profile tyres pass sharp bumps straight into the cabin.',
    de: 'Du suchst ein weiches Alltagsauto: Das straffe Sportfahrwerk und flache Reifen reichen Querfugen und Schlaglöcher direkt an dich weiter.',
    ru: 'Тебе нужна мягкая машина на каждый день: Жёсткая спортивная подвеска и низкопрофильные шины передают неровности прямо в салон.'
  },
  globalHotHatchRunningCosts: {
    en: 'You shop on a tight running-cost budget: Performance tyres, large brakes, and higher tax & insurance cost noticeably more than a standard hatch.',
    de: 'Du achtest streng aufs Budget: Sportreifen, große Bremsen sowie höhere Steuer & Versicherung kosten spürbar mehr als beim Standard-Kompakten.',
    ru: 'Ты строго считаешь расходы на содержание: Спортивная резина, крупные тормоза и повышенные налоги со страховкой обходятся заметно дороже обычного хэтчбека.'
  },
  globalNoTowingHotHatch: {
    en: 'You need to pull a trailer: Hot-hatch cooling and center-exit exhaust packaging leave zero approved towing capacity.',
    de: 'Du musst einen Anhänger ziehen: Kühlung und Sportauspuff-Führung lassen null kg Anhängelast zu.',
    ru: 'Тебе нужно таскать прицеп: Компоновка охлаждения и выхлопа горячего хэтча не допускает буксировку прицепа.'
  }
};

const CAR_TYPE_ORDER = [
  'subcompact',
  'hatchback',
  'hot-hatch',
  'sedan',
  'suv',
  'roadster',
  'coupe'
];
