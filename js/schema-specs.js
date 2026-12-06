// AutoDuel Spec Tokens & Dossier Presets
const SPEC_TOKENS = {
  // Forced Induction / E-Assist
  '@na': { en: '✕ Turbo / E-Motor', de: '✕ Turbo / E-Motor', ru: '✕ Турбо / Эл. мотор' },
  '@turbo': { en: '✓ Turbo · ✕ E-Motor', de: '✓ Turbo · ✕ E-Motor', ru: '✓ Турбо · ✕ Эл. мотор' },
  '@twinTurbo': {
    en: '✓ Twin-Turbo · ✕ E-Motor',
    de: '✓ Biturbo · ✕ E-Motor',
    ru: '✓ Битурбо · ✕ Эл. мотор'
  },
  '@supercharger': {
    en: '✓ Supercharger · ✕ E-Motor',
    de: '✓ Kompressor · ✕ E-Motor',
    ru: '✓ Компрессор · ✕ Эл. мотор'
  },
  '@hybridEMotor': {
    en: '✓ E-Motor · ✕ Turbo',
    de: '✓ E-Motor · ✕ Turbo',
    ru: '✓ Эл. мотор · ✕ Турбо'
  },
  '@evOnly': { en: '✓ E-Motor Only', de: '✓ Reiner E-Antrieb', ru: '✓ Только электромотор' },

  // Fuel Injection
  '@port': { en: '✓ Port (Indirect)', de: '✓ Saugrohr (Indirekt)', ru: '✓ Распред. (непрямой)' },
  '@direct': { en: '✓ Direct Injection', de: '✓ Direkteinspritzung', ru: '✓ Прямой впрыск' },
  '@dualInj': {
    en: '✓ Dual (Port + Direct)',
    de: '✓ Dual (Saugrohr + Direkt)',
    ru: '✓ Комбин. (прям.+распр.)'
  },
  '@commonRail': { en: '✓ Common-Rail DI', de: '✓ Common-Rail Direkt', ru: '✓ Common-Rail прямой' },
  '@pumpDuse': { en: '✓ Pumpe-Düse (PD)', de: '✓ Pumpe-Düse (PD)', ru: '✓ Насос-форсунки (PD)' },
  '@noInjEv': { en: '✕ None (EV)', de: '✕ Keine (E-Auto)', ru: '✕ Нет (электро)' },

  // Gearboxes
  '@manual5': { en: '5-Speed Manual', de: '5-Gang Schaltgetriebe', ru: '5-ст. Механика' },
  '@manual6': { en: '6-Speed Manual', de: '6-Gang Schaltgetriebe', ru: '6-ст. Механика' },
  '@eCvt': {
    en: 'Planetary e-CVT (Automatic)',
    de: 'Planeten-e-CVT (Automatik)',
    ru: 'Планетарный e-CVT (Автомат)'
  },
  '@cvt': { en: 'CVT Automatic', de: 'CVT-Automatik', ru: 'Вариатор CVT (Автомат)' },
  '@auto5': { en: '5-Speed Torque Auto', de: '5-Gang Wandler-Automatik', ru: '5-ст. Автомат' },
  '@auto6': { en: '6-Speed Torque Auto', de: '6-Gang Wandler-Automatik', ru: '6-ст. Автомат' },
  '@auto7': { en: '7-Speed Torque Auto', de: '7-Gang Wandler-Automatik', ru: '7-ст. Автомат' },
  '@dsg6Wet': {
    en: '6-Speed Wet DSG (Automatic)',
    de: '6-Gang Nass-DSG (Automatik)',
    ru: '6-ст. Мокрый DSG (Автомат)'
  },
  '@dsg7Dry': {
    en: '7-Speed Dry DSG (Automatic)',
    de: '7-Gang Trocken-DSG (Automatik)',
    ru: '7-ст. Сухой DSG (Автомат)'
  },
  '@dsg7Wet': {
    en: '7-Speed Wet DSG (Automatic)',
    de: '7-Gang Nass-DSG (Automatik)',
    ru: '7-ст. Мокрый DSG (Автомат)'
  },

  // Clutch / DMF
  '@noClutch': { en: '✕ No Clutch / DMF', de: '✕ Ohne Kupplung/ZMS', ru: '✕ Без сцепл. и мах.' },
  '@singleClutch': {
    en: '✓ Single Clutch (✕ DMF)',
    de: '✓ Kupplung (✕ ZMS)',
    ru: '✓ Сцепление (✕ ДММ)'
  },
  '@clutchDmf': { en: '✓ Clutch + DMF', de: '✓ Kupplung + ZMS', ru: '✓ Сцепление + ДММ' },
  '@torqueConv': {
    en: '✓ Torque Converter',
    de: '✓ Drehmomentwandler',
    ru: '✓ Гидротрансформатор'
  },
  '@dualClutchWet': {
    en: '✓ Wet Dual-Clutch + DMF',
    de: '✓ Nass-DKG + ZMS',
    ru: '✓ Мокрый робот + ДММ'
  },
  '@dualClutchDry': { en: '✓ Dry Dual-Clutch', de: '✓ Trocken-DKG', ru: '✓ Сухой робот' },

  // Driveline
  '@awdHaldex': { en: 'AWD (Haldex)', de: 'Allrad (Haldex)', ru: 'Полный (Haldex)' },
  '@awdDualPump': { en: 'AWD (Dual-Pump)', de: 'Allrad (Dual-Pump)', ru: 'Полный (Dual-Pump)' },
  '@awdOnDemand': { en: 'AWD (On-Demand)', de: 'Allrad (Zuschaltbar)', ru: 'Полный (подключ.)' },
  '@awdFull': { en: 'AWD (Permanent)', de: 'Allrad (Permanent)', ru: 'Полный (постоянный)' },

  // Rust / Suspension / Electrics
  '@rustVeryGood': {
    en: 'Very Good (Galvanized)',
    de: 'Sehr gut (Verzinkt)',
    ru: 'Отличная (оцинковка)'
  },
  '@rustGood': { en: 'Good (Galvanized)', de: 'Gut (Verzinkt)', ru: 'Хорошая (оцинковка)' },
  '@rustWatch': {
    en: 'Average (Check Underbody)',
    de: 'Mittel (Unterboden prüfen)',
    ru: 'Средняя (провер. днище)'
  },
  '@suspMultiLink': { en: 'Multi-Link Rear', de: 'Mehrlenker-HA', ru: 'Многорычажка сзади' },
  '@suspTorsion': {
    en: 'Torsion Beam (Simple)',
    de: 'Verbundlenker (Simpel)',
    ru: 'Балка (простая)'
  },
  '@suspDoubleWishbone': { en: 'Double Wishbone', de: 'Doppelquerlenker', ru: 'Двухрычажная' },
  '@suspSport': {
    en: 'Sport Suspension (Firm)',
    de: 'Sportfahrwerk (Straff)',
    ru: 'Спортподвеска (жёсткая)'
  },
  '@starter12v': { en: '✓ Standard 12V', de: '✓ Klassisch 12V', ru: '✓ Обычные 12В' },
  '@starterHybrid': {
    en: '✕ None (Hybrid MG)',
    de: '✕ Keine (Hybrid-MG)',
    ru: '✕ Нет (гибрид MG)'
  },
  '@elecLow': { en: 'Low (Simple Bus)', de: 'Gering (Robust)', ru: 'Низкий риск' },
  '@elecLowMod': { en: 'Low–Moderate', de: 'Gering–Mittel', ru: 'Низкий–Средний' },
  '@elecMod': { en: 'Moderate (Complex)', de: 'Mittel (Komplexer)', ru: 'Средний (сложнее)' },

  // Controls / Brakes / Timing
  '@physButtons': { en: '✓ Physical Buttons', de: '✓ Echte Tasten', ru: '✓ Физ. кнопки' },
  '@discs4': { en: '4× Disc Brakes', de: '4× Scheibenbremsen', ru: '4× Дисковые' },
  '@discsRegen': {
    en: '✓ Regen + 4× Discs',
    de: '✓ Rekup. + 4× Scheibe',
    ru: '✓ Рекуп. + 4× Диски'
  },
  '@discsPerf': {
    en: 'Large Perf. Discs (Brembo/Alcon)',
    de: 'Große Sport-Bremsanlage',
    ru: 'Усиленные спорт-тормоза'
  },
  '@chain': { en: '✓ Timing Chain', de: '✓ Steuerkette', ru: '✓ Цепь ГРМ' },
  '@belt': {
    en: 'Timing Belt (Interval)',
    de: 'Zahnriemen (Intervall)',
    ru: 'Ремень ГРМ (регламент)'
  },
  '@wetBelt': {
    en: 'Wet Timing Belt (Check)',
    de: 'Ölbad-Zahnriemen (Prüfen)',
    ru: 'Ремень в масле (риск)'
  },

  // Universal Cost & Value Tiers
  '@tierVeryLow': { en: 'Very Low', de: 'Sehr niedrig', ru: 'Очень низкие' },
  '@tierLow': { en: 'Low', de: 'Niedrig', ru: 'Низкие' },
  '@tierLowMod': { en: 'Low–Moderate', de: 'Niedrig–Mittel', ru: 'Низкие–Средние' },
  '@tierMod': { en: 'Moderate', de: 'Mittel', ru: 'Средние' },
  '@tierModHigh': { en: 'Moderate–High', de: 'Mittel–Hoch', ru: 'Средние–Высокие' },
  '@tierHigh': { en: 'High', de: 'Hoch', ru: 'Высокие' },
  '@retVeryHigh': { en: 'Very High', de: 'Sehr hoch', ru: 'Очень высокий' },
  '@retHigh': { en: 'High', de: 'Hoch', ru: 'Высокий' },
  '@retMod': { en: 'Moderate', de: 'Mittel', ru: 'Средний' },
  '@retModLow': { en: 'Below Average', de: 'Unter Durchschnitt', ru: 'Ниже среднего' },
  '@demFast': { en: 'Fast Seller', de: 'Sehr gefragt', ru: 'Быстрая продажа' },
  '@demSteady': { en: 'Steady Demand', de: 'Stabile Nachfrage', ru: 'Стабильный спрос' },
  '@demNiche': { en: 'Enthusiast / Niche', de: 'Liebhaber / Nische', ru: 'Для энтузиастов' }
};

// Trilingual Technical Datasheet Row Labels (Single Source of Truth)
const DOSSIER_TECH_LABELS = {
  fullName: { en: 'Full Designation', de: 'Vollbezeichnung', ru: 'Полное название' },
  engineCode: { en: 'Engine Code', de: 'Motorcode', ru: 'Код двигателя' },
  boostType: { en: 'Forced Induction', de: 'Aufladung', ru: 'Тип наддува' },
  injectionType: { en: 'Injection System', de: 'Einspritzsystem', ru: 'Система впрыска' },
  gearboxModel: { en: 'Gearbox Model', de: 'Getriebetyp', ru: 'Коробка передач' },
  shiftQuality: {
    en: 'Shift & Durability',
    de: 'Schaltverhalten & Haltbarkeit',
    ru: 'Работа и ресурс'
  },
  drivelineArch: { en: 'Driveline Layout', de: 'Antriebslayout', ru: 'Схема привода' },
  transferCase: {
    en: 'Transfer / Diff',
    de: 'Verteilergetriebe / Diff',
    ru: 'Раздатка / Редуктор'
  },
  antiCorrosion: { en: 'Anti-Corrosion', de: 'Korrosionsschutz', ru: 'Антикоррозийная защита' },
  watchAreas: { en: 'Inspection Points', de: 'Prüfpunkte', ru: 'Зоны осмотра' },
  busArch: { en: 'Bus Architecture', de: 'Bordnetz-Architektur', ru: 'Архитектура сети' },
  knownWatchout: {
    en: 'Known Watch-Out',
    de: 'Typische Schwachstelle',
    ru: 'Известное слабое место'
  },
  dashboardTrim: { en: 'Dashboard & Trim', de: 'Cockpit & Materialien', ru: 'Отделка панели' },
  seatUpholstery: { en: 'Seat Upholstery', de: 'Sitzbezüge', ru: 'Обивка сидений' },
  turnDiameter: { en: 'Turning Circle', de: 'Wendekreis', ru: 'Диаметр разворота' },
  steeringType: { en: 'Steering System', de: 'Lenkungssystem', ru: 'Рулевое управление' },
  allRoundView: { en: 'All-Round View', de: 'Rundumsicht', ru: 'Круговой обзор' },
  rearView: { en: 'Rear Visibility', de: 'Sicht nach hinten', ru: 'Обзор назад' },
  crashRating: { en: 'Euro NCAP Rating', de: 'Euro-NCAP-Wertung', ru: 'Рейтинг Euro NCAP' },
  bodyStructure: { en: 'Safety Structure', de: 'Sicherheitsstruktur', ru: 'Силовая структура' },
  activeSafety: { en: 'Active Safety', de: 'Aktive Sicherheit', ru: 'Активная безопасность' },
  driverAssists: { en: 'Driver Assists', de: 'Fahrassistenten', ru: 'Ассистенты водителя' },
  rearSpace: { en: 'Rear Seating', de: 'Fond-Platzangebot', ru: 'Задний ряд' },
  frontErgo: { en: 'Front Ergonomics', de: 'Ergonomie vorn', ru: 'Эргономика спереди' },
  childSeats: {
    en: 'Child Seats (ISOFIX)',
    de: 'Kindersitze (ISOFIX)',
    ru: 'Детские кресла (ISOFIX)'
  },
  doorAccess: { en: 'Door Access', de: 'Einstieg & Türen', ru: 'Удобство посадки' },
  bootCapacity: {
    en: 'Volume (Up / Folded)',
    de: 'Volumen (Normal / Geklappt)',
    ru: 'Объём (обычн. / слож.)'
  },
  loadingLip: { en: 'Loading Bay', de: 'Laderaum & Ladekante', ru: 'Погрузка и проём' },
  foldingSystem: { en: 'Seat Folding System', de: 'Klappmechanik', ru: 'Складывание сидений' },
  steeringFeel: { en: 'Steering & Balance', de: 'Lenkung & Balance', ru: 'Руль и баланс' },
  cornering: { en: 'Cornering Behavior', de: 'Kurvenverhalten', ru: 'Поведение в поворотах' },
  tractionSystem: { en: 'Traction & Drive', de: 'Traktion & Antrieb', ru: 'Зацеп и привод' },
  displacement: { en: 'Displacement', de: 'Hubraum', ru: 'Объём двигателя' },
  cylinders: { en: 'Cylinders / Valves', de: 'Zylinder / Ventile', ru: 'Цилиндры / Клапаны' },
  output: { en: 'Power Output', de: 'Leistung (kW / PS)', ru: 'Мощность (кВт / л.с.)' },
  fuelTiming: {
    en: 'Fuel / Timing Drive',
    de: 'Kraftstoff / Steuerung',
    ru: 'Топливо / Привод ГРМ'
  },
  forcedInduction: { en: 'Forced Induction', de: 'Aufladung', ru: 'Наддув' },
  electricMotors: { en: 'Electric Motors', de: 'E-Motoren', ru: 'Электромоторы' },
  hybridBattery: { en: 'Hybrid Battery', de: 'Hybridbatterie', ru: 'Гибридная батарея' },
  boostCooling: { en: 'Charge Cooling', de: 'Ladeluftkühlung', ru: 'Охлаждение наддува' },
  injectionSystem: { en: 'Injection System', de: 'Einspritzsystem', ru: 'Система впрыска' },
  valveWash: { en: 'Intake Valve Wash', de: 'Einlassventil-Spülung', ru: 'Омывание клапанов' },
  // 1.2 Gearbox, Clutch & Driveline
  architecture: { en: 'Architecture', de: 'Bauart', ru: 'Конструкция' },
  gearsStages: { en: 'Gears / Stages', de: 'Gänge / Stufen', ru: 'Передачи / Ступени' },
  fluidService: { en: 'Fluid Service', de: 'Getriebeöl-Service', ru: 'Обслуживание масла' },
  clutchType: { en: 'Clutch Type', de: 'Kupplungstyp', ru: 'Тип сцепления' },
  flywheel: { en: 'Flywheel', de: 'Schwungrad', ru: 'Маховик' },
  lifespan: { en: 'Typical Lifespan', de: 'Typische Lebensdauer', ru: 'Типичный ресурс' },
  driveLayout: { en: 'Drive Layout', de: 'Antriebslayout', ru: 'Схема привода' },
  diffAxles: {
    en: 'Differential / Axles',
    de: 'Differenzial / Wellen',
    ru: 'Дифференциал / Приводы'
  },
  // 1.3 Rust Protection & Chassis Wear
  bodyProtection: { en: 'Body Protection', de: 'Karosserieschutz', ru: 'Защита кузова' },
  underbody: { en: 'Underbody Shielding', de: 'Unterbodenschutz', ru: 'Защита днища' },
  rustWarranty: {
    en: 'Corrosion Warranty',
    de: 'Durchrostungsgarantie',
    ru: 'Гарантия от коррозии'
  },
  frontAxle: { en: 'Front Axle', de: 'Vorderachse', ru: 'Передняя ось' },
  rearAxle: { en: 'Rear Axle', de: 'Hinterachse', ru: 'Задняя ось' },
  wearComplexity: {
    en: 'Wear Complexity',
    de: 'Verschleiß-Komplexität',
    ru: 'Сложность обслуживания'
  },
  // 1.4 Electrical & Sensor Reliability
  startingSystem: { en: 'Starting System', de: 'Startsystem', ru: 'Система запуска' },
  chargingSystem: { en: 'Charging System', de: 'Ladesystem', ru: 'Система зарядки' },
  auxBattery: { en: '12V Aux Battery', de: '12V-Bordbatterie', ru: 'АКБ 12В' },
  elecArch: { en: 'Bus Architecture', de: 'Bordnetz-Architektur', ru: 'Архитектура сети' },
  powerSteering: { en: 'Power Steering', de: 'Servolenkung', ru: 'Усилитель руля' },
  highRiskModules: {
    en: 'High-Risk Modules',
    de: 'Risiko-Steuergeräte',
    ru: 'Сложные модули риска'
  },
  // 2.1 Ride, Seat & Noise Comfort (NVH)
  damperSetup: { en: 'Suspension Bias', de: 'Fahrwerksabstimmung', ru: 'Настройка подвески' },
  seatSupport: { en: 'Seat Ergonomics', de: 'Sitzergonomie', ru: 'Эргономика сидений' },
  cabinNoise130: {
    en: 'Cabin Noise (130 km/h)',
    de: 'Innenraumpegel (130 km/h)',
    ru: 'Шум в салоне (130 км/ч)'
  },
  acousticGlass: { en: 'Sound Insulation', de: 'Geräuschdämmung', ru: 'Шумоизоляция' },
  // 2.2 Interior Quality, Controls & Features
  dashTrim: { en: 'Dashboard & Trim', de: 'Cockpit & Materialien', ru: 'Отделка панели' },
  buildFit: {
    en: 'Build & Rattle Resistance',
    de: 'Verarbeitung & Klapperfreiheit',
    ru: 'Качество сборки'
  },
  climateUi: {
    en: 'Climate & Audio UI',
    de: 'Klima- & Audio-Bedienung',
    ru: 'Климат и мультимедиа'
  },
  // 2.3 Visibility & City Maneuverability
  turningDiam: { en: 'Turning Circle (Wall)', de: 'Wendekreis', ru: 'Диаметр разворота' },
  bodyDimensions: { en: 'Length × Width', de: 'Länge × Breite', ru: 'Длина × Ширина' },
  sightlines: { en: 'All-Round Sightlines', de: 'Rundumsicht', ru: 'Обзорность' },
  parkingAids: { en: 'Parking Aids', de: 'Einparkhilfen', ru: 'Помощь при парковке' },
  // 2.4 Active & Passive Safety
  ncapOverall: { en: 'Euro NCAP Rating', de: 'Euro-NCAP-Wertung', ru: 'Рейтинг Euro NCAP' },
  ncapBreakdown: {
    en: 'Adult / Child Protection',
    de: 'Erwachsene / Kinder',
    ru: 'Защита взр. / детей'
  },
  airbagsCount: { en: 'Airbags', de: 'Airbags', ru: 'Подушки безопасности' },
  activeAssists: { en: 'ESP & Driver Assists', de: 'ESP & Assistenten', ru: 'ESP и ассистенты' },
  // 3.1 Passenger Room & Cabin Access
  wheelbase: { en: 'Wheelbase', de: 'Radstand', ru: 'Колёсная база' },
  rearLegHead: {
    en: 'Rear Leg / Headroom',
    de: 'Fond Bein- / Kopffreiheit',
    ru: 'Сзади (ноги / голова)'
  },
  isofixAccess: { en: 'ISOFIX & Door Access', de: 'ISOFIX & Einstieg', ru: 'ISOFIX и посадка' },
  // 3.2 Boot Space & Loading
  bootUpDown: {
    en: 'Volume (Up / Folded)',
    de: 'Volumen (Normal / Geklappt)',
    ru: 'Объём (обычн. / слож.)'
  },
  loadSill: { en: 'Load Sill Height', de: 'Ladekantenhöhe', ru: 'Высота погрузки' },
  foldingMech: { en: 'Seat Folding System', de: 'Klappmechanik', ru: 'Складывание сидений' },
  // 3.3 Payload, Roof Load & Towing
  maxPayload: { en: 'Max Payload', de: 'Max. Zuladung', ru: 'Макс. грузоподъёмность' },
  roofLoad: { en: 'Max Roof Load', de: 'Max. Dachlast', ru: 'Нагрузка на крышу' },
  towingCap: { en: 'Towing (Braked)', de: 'Anhängelast (gebremst)', ru: 'Прицеп (с тормозами)' },
  // 4.1 Acceleration & Top Speed
  sprintTime: { en: '0–100 km/h Sprint', de: '0–100 km/h Sprint', ru: 'Разгон 0–100 км/ч' },
  engineOutput: { en: 'Rated Power', de: 'Nennleistung', ru: 'Мощность' },
  topSpeedVal: { en: 'Factory Top Speed', de: 'Höchstgeschwindigkeit', ru: 'Макс. скорость' },
  // 4.2 Mid-Range Torque & Overtaking
  torqueVal: { en: 'Peak Torque', de: 'Max. Drehmoment', ru: 'Пиковый момент' },
  elasticityFeel: { en: 'Overtaking Behavior', de: 'Überholverhalten', ru: 'Поведение на обгоне' },
  // 4.3 Handling, Steering & Traction
  kerbWeight: { en: 'Kerb Weight', de: 'Leergewicht', ru: 'Снаряжённая масса' },
  handlingChar: { en: 'Cornering & Steering', de: 'Kurven & Lenkung', ru: 'Повороты и руль' },
  tyreSizes: { en: 'Typical Tyre Sizes', de: 'Typische Reifengrößen', ru: 'Типичные шины' },
  tractionSys: {
    en: 'Traction & Differential',
    de: 'Traktion & Differenzial',
    ru: 'Зацеп и дифференциал'
  },
  // 4.4 Braking Performance & Fade Resistance
  stopDist: { en: '100–0 km/h Braking', de: 'Bremsweg 100–0 km/h', ru: 'Тормозной путь 100–0' },
  discHardware: {
    en: 'Brake Disc Hardware',
    de: 'Bremsscheiben-Aufbau',
    ru: 'Конструкция тормозов'
  },
  // 5.1 Real-World Fuel Economy & Range
  realFuelVal: {
    en: 'Real-World Mixed',
    de: 'Praxisverbrauch (Mix)',
    ru: 'Реальный расход (смеш.)'
  },
  tankRangeVal: {
    en: 'Tank & Practical Range',
    de: 'Tank & Praxisreichweite',
    ru: 'Бак и реальный запас'
  },
  // 5.2 Tax, Insurance & Euro Norm
  emissionsClass: { en: 'Emissions Standard', de: 'Abgasnorm', ru: 'Эко-стандарт' },
  taxInsTier: { en: 'Tax & Insurance Level', de: 'Steuer & Versicherung', ru: 'Налог и страховка' },
  // 5.3 Maintenance, Wear Parts & Repairs
  timingSystem: { en: 'Timing Drive', de: 'Ventilsteuerung', ru: 'Привод ГРМ' },
  serviceLevel: {
    en: 'Routine Service Cost',
    de: 'Wartungs- & Teilekosten',
    ru: 'Стоимость ТО и расходн.'
  },
  // 5.4 Used Market & Depreciation
  retainedVal: { en: 'Value Retained', de: 'Restwert-Anteil', ru: 'Остаточная стоимость' },
  annualLossVal: { en: 'Avg. Loss / Year', de: 'Wertverlust / Jahr', ru: 'Потеря цены / год' },
  marketLiquidity: { en: 'Market Demand', de: 'Marktnachfrage', ru: 'Спрос на рынке' },
  resaleOutlook: { en: 'Value Expectation', de: 'Wertentwicklung', ru: 'Прогноз цены' },
  // Enthusiast & Tuning Tech Labels
  quarterMileVal: { en: '1/4 Mile (400m)', de: '1/4 Meile (400 m)', ru: '1/4 мили (400 м)' },
  sprint100200Val: { en: '100–200 km/h', de: '100–200 km/h', ru: '100–200 км/ч' },
  redlineVal: { en: 'Redline / Limiter', de: 'Drehzahllimit', ru: 'Отсечка' },
  powerToWeightVal: { en: 'Power-to-Weight', de: 'Leistungsgewicht', ru: 'Удельная масса' },
  lsdHardware: { en: 'Differential / Lock', de: 'Differenzial / Sperre', ru: 'Дифференциал' },
  coolingHardware: { en: 'Track Cooling & Aero', de: 'Kühlung & Aero', ru: 'Охлаждение и аэро' },
  stageCeiling: { en: 'Stage 1–4 Ceiling', de: 'Stage 1–4 Potenzial', ru: 'Потолок Stage 1–4' },
  internalsLimitVal: {
    en: 'Stock Block / Clutch Limit',
    de: 'Serienblock- / Kupplungslimit',
    ru: 'Предел сток-железа'
  }
};

// Reusable Trilingual Technical Datasheet Presets (DRY Hardware Blocks)
