// AutoDuel Spec Hints & Value Glossary
const SPEC_ROW_HINTS = {
  engineName: {
    en: 'The core engine architecture. Simpler naturally aspirated and proven hybrid engines typically age with fewer costly surprises than complex high-output units.',
    de: 'Die grundlegende Motorbauart. Schlichte Saugmotoren und bewährte Hybride altern meist mit deutlich weniger teuren Überraschungen als komplexe Hochleistungsmotoren.',
    ru: 'Базовая конструкция двигателя. Простые атмосферники и проверенные гибриды обычно служат дольше и дешевле в ремонте, чем сложные форсированные моторы.'
  },
  forcedInduction: {
    en: 'Whether the engine uses a turbocharger, supercharger, or electric motor assist. Turbos add torque but introduce an extra high-heat wear component on high-mileage used cars.',
    de: 'Zeigt, ob ein Turbolader, Kompressor oder E-Motor verbaut ist. Turbos bringen Durchzug, sind bei hoher Laufleistung aber ein zusätzliches Verschleißteil.',
    ru: 'Наличие турбины, компрессора или электромотора. Турбина даёт тягу, но на больших пробегах становится дополнительным узлом риска.'
  },
  injection: {
    en: 'How fuel enters the engine. Port (indirect) injection washes intake valves clean; direct injection boosts efficiency/power but can build carbon deposits over time.',
    de: 'Art der Kraftstoffeinspritzung. Saugrohr-Einspritzung (indirekt) hält Einlassventile sauber; Direkteinspritzung ist effizienter, neigt aber eher zu Verkokung.',
    ru: 'Тип впрыска топлива. Распределённый (непрямой) впрыск омывает клапаны и не коксуется; прямой впрыск экономичнее, но склонен к нагару.'
  },
  gearbox: {
    en: 'Transmission design determines long-term shifting reliability and service costs. Planetary e-CVTs and proven manuals are typically the lowest-risk choices on used cars.',
    de: 'Die Getriebebauart entscheidet über Haltbarkeit und Wartungskosten. Planeten-e-CVTs und robuste Schaltgetriebe gelten gebraucht als besonders risikoarm.',
    ru: 'Конструкция КПП напрямую влияет на ресурс и стоимость ремонта. Планетарные e-CVT и проверенная механика — самые надёжные варианты с пробегом.'
  },
  transmissionType: {
    en: 'Plainly classifies whether this configuration uses a clutch-pedal Manual gearbox, a self-shifting Automatic (such as Torque Auto, CVT, e-CVT, or DSG), or offers both.',
    de: 'Zeigt klar, ob diese Motorisierung als Schaltgetriebe (mit Kupplungspedal), als selbstschaltende Automatik (z. B. Wandler, CVT, e-CVT, DSG) oder in beiden Varianten angeboten wird.',
    ru: 'Наглядно показывает, оснащена ли версия механической КПП с педалью сцепления, автоматической трансмиссией (автомат, вариатор CVT/e-CVT, робот DSG) или доступна с обоими вариантами.'
  },
  clutchDmf: {
    en: 'Clutch and Dual-Mass Flywheel (DMF) are major wear items on manual/diesel cars. Replacing a DMF + clutch typically costs €1,000–€1,800.',
    de: 'Kupplung und Zweimassenschwungrad (ZMS) sind typische Verschleißteile. Ein Tausch von Kupplung + ZMS kostet bei Gebrauchtwagen oft 1.000–1.800 €.',
    ru: 'Сцепление и двухмассовый маховик (ДММ) — дорогие расходники. Их замена на подержанном авто часто обходится в €1 000–1 800.'
  },
  driveline: {
    en: 'Which wheels are driven (FWD, RWD, AWD). Simpler 2WD layouts have fewer diffs, transfer cases, and axles to maintain than all-wheel drive.',
    de: 'Antriebskonzept (FWD, RWD, AWD). Reine Front- oder Hecktriebler haben weniger Achsen, Verteilergetriebe und Öle als Allradantriebe.',
    ru: 'Тип привода (FWD, RWD, AWD). Монопривод проще и дешевле в обслуживании, так как нет раздатки, муфты и лишних приводов.'
  },
  rustProtection: {
    en: 'Factory galvanizing and underbody sealing quality. Crucial on 10+ year old cars to avoid expensive welding work on sills, wheel arches, and subframes.',
    de: 'Qualität von Verzinkung und Unterbodenschutz ab Werk. Bei über 10 Jahre alten Autos entscheidend, um teure Schweißarbeiten an Schwellern und Achsträgern zu vermeiden.',
    ru: 'Качество заводской оцинковки и антикора днища. Критично для машин старше 10 лет, чтобы избежать дорогой сварки порогов и подрамника.'
  },
  suspensionWear: {
    en: 'Rear axle and suspension complexity. Torsion beams are cheap and simple to maintain; multi-link axles ride better but have more bushings and arms that eventually wear.',
    de: 'Bauart von Hinterachse und Fahrwerk. Verbundlenkerachsen sind simpel und günstig; Mehrlenkerachsen fahren komfortabler, haben aber mehr Lager und Lenker.',
    ru: 'Конструкция подвески. Балка проста и дешева в ремонте; многорычажка комфортнее, но имеет больше сайлентблоков и рычагов.'
  },
  starterAlternator: {
    en: 'Traditional 12V starter motors and alternators wear out around 150,000–220,000 km. Full hybrids replace both with brushless electric motor-generators.',
    de: 'Klassische 12V-Anlasser und Lichtmaschinen verschleißen oft bei 150.000–220.000 km. Vollhybride ersetzen beides durch bürstenlose E-Motorgeneratoren.',
    ru: 'Обычные стартер и генератор часто требуют ремонта к 150–220 тыс. км. В полных гибридах их заменяют бесщёточные электромоторы.'
  },
  electronicsRisk: {
    en: 'Overall wiring, ECU, and sensor fault likelihood. Simpler electrical architectures generally suffer far fewer random warning lights as cars age.',
    de: 'Allgemeine Störanfälligkeit von Kabelbaum, Steuergeräten und Sensoren. Schlichtere Bordelektronik produziert im Alter deutlich seltener Fehlermeldungen.',
    ru: 'Общий риск сбоев проводки, блоков ЭБУ и датчиков. Более простая электроника реже выдаёт случайные ошибки с возрастом.'
  },

  // Category 02 — Comfort, Cabin & Safety
  rideTuning: {
    en: 'How the suspension handles bumps, potholes, and expansion joints. Softer setups shine on rough city streets; firmer tuning trades cushion for cornering control.',
    de: 'Wie das Fahrwerk Bodenwellen, Schlaglöcher und Querfugen schluckt. Weichere Abstimmungen glänzen im Alltag; straffere bieten mehr Rückmeldung in Kurven.',
    ru: 'Как подвеска отрабатывает ямы и стыки. Мягкая настройка комфортнее в городе, жёсткая даёт лучшую собранность в поворотах.'
  },
  highwayNoise: {
    en: 'Cabin wind, tyre, and engine noise at ~130 km/h highway cruise. Every 3 dB reduction feels noticeably calmer and less tiring on long trips.',
    de: 'Wind-, Abroll- und Motorgeräusche bei ca. 130 km/h Autobahnfahrt. Jede 3 dB weniger wirken auf langen Strecken spürbar entspannter.',
    ru: 'Уровень шума ветра, шин и мотора на трассе при ~130 км/ч. Снижение на каждые 3 дБ делает дальние поездки заметно тише.'
  },
  cabinMaterials: {
    en: 'Dashboard, door-card, and trim quality plus resistance to squeaks and wear. Soft-touch trims feel upscale; durable hard plastics often resist scratches well.',
    de: 'Qualität von Armaturenbrett, Türverkleidungen und Verarbeitung. Soft-Touch wirkt wertiger; robuste Kunststoffe sind oft kratzresistenter.',
    ru: 'Качество отделки панели, дверей и сборки. Мягкий пластик выглядит солиднее, а жёсткий часто лучше держит царапины.'
  },
  controls: {
    en: 'How easy climate, audio, and driving functions are to use eyes-free. Physical dials and buttons are much safer and faster to operate while driving than touch-only menus.',
    de: 'Wie intuitiv Klima, Audio und Funktionen blind bedienbar sind. Echte Tasten und Drehregler sind während der Fahrt deutlich sicherer als reine Touch-Menüs.',
    ru: 'Удобство управления климатом и мультимедиа вслепую. Физические кнопки и крутилки намного безопаснее и быстрее сенсорных экранов.'
  },
  turningCircle: {
    en: 'Wall-to-wall U-turn diameter. Under 10.8 m feels nimble in tight garages and city streets; over 11.5 m requires more three-point turns.',
    de: 'Wendekreis von Bordstein zu Bordstein. Unter 10,8 m fährt sich in engen Parkhäusern und Innenstädten spürbar handlicher als über 11,5 m.',
    ru: 'Диаметр разворота от стены до стены. До 10.8 м машина ощущается очень юркой во дворах и паркингах, свыше 11.5 м — менее манёвренной.'
  },
  visibility: {
    en: 'Sightlines through the windshield, pillars, and rear window. Thin pillars and big glass make lane changes and parallel parking far less stressful.',
    de: 'Übersichtlichkeit durch Frontscheibe, Säulen und Heckfenster. Schlanke Säulen und große Glasflächen erleichtern Spurwechsel und Einparken enorm.',
    ru: 'Обзорность через стёкла и стойки кузова. Тонкие стойки и крупное заднее стекло сильно упрощают перестроения и парковку.'
  },
  euroNcap: {
    en: 'Official European crash-test star rating and test year. Note that newer test years apply stricter crash and assist criteria than older ones.',
    de: 'Offizielle Euro-NCAP-Crashtest-Sterne inklusive Testjahr. Neuere Testjahre legen deutlich strengere Maßstäbe an als ältere Jahrgänge.',
    ru: 'Официальный рейтинг краш-теста Euro NCAP и год испытаний. В более свежих годах требования к защите и ассистентам значительно строже.'
  },
  safetyTech: {
    en: 'Electronic stability control (ESP) and active crash-avoidance assists like Autonomous Emergency Braking (AEB). AEB cuts low-speed rear-end collisions dramatically.',
    de: 'Stabilitätskontrolle (ESP) und aktive Assistenten wie Notbremsassistent (AEB). Ein Notbremsassistent verhindert Auffahrunfälle im Stadtverkehr extrem zuverlässig.',
    ru: 'Система стабилизации (ESP) и активные ассистенты вроде автоторможения (AEB), которое резко снижает риск городских столкновений.'
  },

  // Category 03 — Space & Practicality
  rearRoom: {
    en: 'Back-seat knee room and headroom for full-size adults. Crucial if you regularly carry adult passengers or bulky rear-facing child seats.',
    de: 'Bein- und Kopffreiheit im Fond für Erwachsene. Entscheidend für Mitfahrer auf Langstrecken oder sperrige Reboarder-Kindersitze.',
    ru: 'Запас места для ног и над головой сзади для взрослых пассажиров и крупных детских кресел.'
  },
  isofixEntry: {
    en: 'ISOFIX child-seat anchor availability plus door opening angle and sill height — determines how easily kids, seniors, or car seats get in and out.',
    de: 'ISOFIX-Kindersitzanker sowie Türöffnungswinkel und Einstiegshöhe — entscheidend für komfortables Ein- und Aussteigen im Alltag.',
    ru: 'Наличие креплений ISOFIX, ширина проёма дверей и высота порога — от этого зависит удобство посадки семьи и установки кресел.'
  },
  bootVolume: {
    en: 'Usable luggage capacity with rear seats up vs. folded flat (VDA liters). Around 350–400 L suits weekly shopping; 450+ L handles family holiday luggage easily.',
    de: 'Nutzbares Kofferraumvolumen mit aufgestellter vs. umgeklappter Rückbank (Liter). Ab 450 L passen Kinderwagen und Urlaubsgepäck entspannt hinein.',
    ru: 'Полезный объём багажника в обычном и сложенном виде (литры). От 450 л легко помещаются коляска и багаж всей семьи.'
  },
  seatUtility: {
    en: 'How flexibly the rear bench folds (flat floor, 60/40 split, sliding bench, or Honda Magic Seats) for hauling long or tall items.',
    de: 'Flexibilität der Rückbank (ebener Ladeboden, verschiebbare Bank, Magic Seats) beim Transport sperriger oder hoher Gegenstände.',
    ru: 'Удобство трансформации заднего ряда (ровный пол, сдвижной диван, Magic Seats) для перевозки длинных или высоких грузов.'
  },
  payloadRoof: {
    en: 'Maximum legal weight the car can carry (passengers + luggage) and maximum roof-rack load for roof boxes or bikes.',
    de: 'Maximale Zuladung (Passagiere + Gepäck) sowie zulässige Dachlast für Dachboxen oder Fahrradträger.',
    ru: 'Максимальная полезная нагрузка (пассажиры + груз) и допустимая нагрузка на крышу для автобокса или велосипедов.'
  },
  towingBraked: {
    en: 'Maximum braked trailer weight allowed. Important for caravans, boat trailers, or heavy utility trailers (many hybrids have very low limits).',
    de: 'Maximale gebremste Anhängelast. Wichtig für Wohnwagen oder größere Anhänger (viele Hybride dürfen nur sehr wenig ziehen).',
    ru: 'Максимальная масса прицепа с тормозами. Важно для кемперов и тяжёлых прицепов (у многих гибридов лимит очень низкий).'
  },

  // Category 04 — Performance & Dynamics
  sprint0100: {
    en: 'Official 0–100 km/h acceleration time. Under 8.0 s feels genuinely quick; 9–11 s is comfortable daily pace; over 12 s feels relaxed.',
    de: 'Beschleunigung von 0 auf 100 km/h. Unter 8,0 s wirkt spürbar flott, 9–11 s sind solides Alltagstempo, über 12 s eher gemächlich.',
    ru: 'Разгон 0–100 км/ч. Быстрее 8.0 с — реально динамично, 9–11 с — уверенный городской темп, свыше 12 с — спокойно.'
  },
  topSpeed: {
    en: 'Factory maximum speed. Even if you never drive at Vmax, higher top speed usually reflects relaxed highway gearing and reserve power.',
    de: 'Werks-Höchstgeschwindigkeit. Auch abseits von Vollgas deutet eine höhere Vmax meist auf entspanntere Autobahn-Reserven hin.',
    ru: 'Максимальная скорость по паспорту. Более высокий показатель обычно означает лучшую динамику и запас мощности на трассе.'
  },
  peakTorque: {
    en: 'Maximum twisting force (Nm) and the rpm where it arrives. High torque below 2,000 rpm makes everyday acceleration feel effortless.',
    de: 'Maximales Drehmoment (Nm) und Drehzahlpunkt. Hohes Drehmoment unter 2.000 U/min sorgt für mühelosen Durchzug im Alltag.',
    ru: 'Пиковый крутящий момент (Н·м) и обороты его достижения. Высокая тяга до 2000 об/мин делает езду лёгкой без раскрутки мотора.'
  },
  passingPunch: {
    en: 'Real-world mid-range overtaking feel (e.g., 80–120 km/h). Turbocharged and diesel engines pull strongly in-gear; smaller naturally aspirated engines need a downshift.',
    de: 'Praxis-Durchzug beim Überholen (z. B. 80–120 km/h). Turbos und Diesel ziehen direkt an; kleinere Saugmotoren verlangen meist einen Gang tiefer.',
    ru: 'Реальная эластичность на обгонах (80–120 км/ч). Турбо и дизели тянут сразу; небольшим атмосферникам обычно нужно переключиться ниже.'
  },
  chassisFeel: {
    en: 'How composed, predictable, and engaging the car feels through corners and quick lane changes.',
    de: 'Wie stabil, präzise und agil sich das Auto in Kurven und bei schnellen Ausweichmanövern anfühlt.',
    ru: 'Насколько собранно, точно и предсказуемо автомобиль ведёт себя в поворотах и при перестроениях.'
  },
  tractionDiff: {
    en: 'Driven wheels and differential hardware. Mechanical LSDs put hot-hatch power down cleanly; AWD maximizes wet and winter launch grip.',
    de: 'Antriebsart und Differenzial. Mechanische Sperrdifferenziale bringen hohe Leistung sauber auf die Straße; Allrad maximiert Winter-Traktion.',
    ru: 'Привод и тип дифференциала. Механическая блокировка реализует мощность хот-хэтчей, а полный привод даёт максимум зацепа зимой.'
  },
  braking1000: {
    en: 'Emergency stopping distance from 100 km/h to standstill. Around 35–37 m is strong for road cars; under 35 m is sports-car territory.',
    de: 'Bremsweg aus 100 km/h bis zum Stillstand. Rund 35–37 m sind sehr gut für Alltagsautos; unter 35 m liegt auf Sportwagen-Niveau.',
    ru: 'Тормозной путь со 100 км/ч до полной остановки. 35–37 м — отличный показатель для обычного авто, короче 35 м — уровень спорткаров.'
  },
  brakeSetup: {
    en: 'Brake hardware and regenerative braking. Hybrids with regen braking often double brake-pad lifespan because the electric motor handles light stops.',
    de: 'Bremsanlage und Rekuperation. Hybride mit Rekuperation schonen Beläge und Scheiben enorm, da der E-Motor leichtes Bremsen übernimmt.',
    ru: 'Тип тормозной системы и наличие рекуперации. На гибридах рекуперация вдвое продлевает срок службы колодок и дисков.'
  },

  // Category 05 — Running Costs & Value
  realWorldFuel: {
    en: 'Realistic mixed everyday consumption (not optimistic lab figures) across city, country roads, and highway driving.',
    de: 'Realistischer Alltagsverbrauch im Mix aus Stadt, Landstraße und Autobahn — keine geschönten Werks-Normwerte.',
    ru: 'Реальный смешанный расход топлива в повседневной езде (город, трасса), без приукрашенных паспортных цифр.'
  },
  tankRange: {
    en: 'Fuel tank capacity and realistic driving distance per fill-up before the reserve light comes on.',
    de: 'Tankvolumen und realistische Praxis-Reichweite pro Tankfüllung im Alltag.',
    ru: 'Объём топливного бака и реальный запас хода на одной заправке.'
  },
  euroNorm: {
    en: 'European exhaust emissions standard. Determines access to urban low-emission zones — especially relevant for older Euro 4/5 diesels.',
    de: 'Europäische Abgasnorm — relevant für Umweltzonen und künftige Fahrverbote, besonders bei älteren Euro-4/5-Dieseln.',
    ru: 'Экологический стандарт выхлопа. Влияет на въезд в экологические зоны Европы, особенно важно для дизелей Euro 4/5.'
  },
  taxInsurance: {
    en: 'Universal annual ownership burden combining road tax (CO2/displacement) and typical insurance cost level — higher for diesels and hot hatches.',
    de: 'Allgemeines Kostenniveau für Steuer & Versicherung (CO2/Hubraum und typische Einstufung) — höher bei großen Dieseln und Sportmodellen.',
    ru: 'Общий уровень ежегодных расходов на налог и страховку — выше у мощных, дизельных и спортивных версий.'
  },
  timingDrive: {
    en: 'Timing chain vs. timing belt. Chains usually last the life of the engine if oil is changed on time; belts require scheduled replacement (~€500–€900).',
    de: 'Steuerkette vs. Zahnriemen. Ketten halten bei guter Ölpflege oft ein Autoleben lang; Zahnriemen brauchen planmäßige Wechsel (ca. 500–900 €).',
    ru: 'Цепь ГРМ против ремня ГРМ. Цепь при своевременной замене масла служит очень долго, а ремень требует плановой замены (€500–900).'
  },
  serviceWear: {
    en: 'Expected routine inspection costs plus wear items like tyres, brakes, and fluids compared to segment averages.',
    de: 'Typische Kosten für Inspektionen sowie Verschleißteile wie Reifen, Bremsen und Flüssigkeiten im Klassenvergleich.',
    ru: 'Средний уровень затрат на плановое ТО и расходники (шины, тормоза, масла) относительно класса авто.'
  },
  valueRetention: {
    en: 'How well the model holds its used-market price over 3–5 years of ownership. High retention lowers your true net cost of ownership.',
    de: 'Wie stabil das Modell seinen Gebrauchtwagenwert über 3–5 Jahre hält. Hoher Werterhalt senkt die echten Gesamtkosten deutlich.',
    ru: 'Насколько хорошо модель сохраняет остаточную стоимость за 3–5 лет владения. Высокая сохранность снижает реальные потери.'
  },
  resaleDemand: {
    en: 'How quickly clean examples sell on the used market when you eventually decide to move on to your next car.',
    de: 'Wie schnell gepflegte Exemplare auf dem Gebrauchtwagenmarkt wieder einen Käufer finden, wenn du das Auto weiterverkaufst.',
    ru: 'Насколько быстро ухоженный экземпляр продаётся на вторичном рынке, когда вы решите сменить автомобиль.'
  },
  quarterMile: {
    en: '400m standing-start elapsed time and trap speed — measures real launch traction plus high-rpm power delivery.',
    de: 'Zeit und Zielgeschwindigkeit über 400 m aus dem Stand — zeigt sowohl Traktion beim Start als auch Durchzug im oberen Drehzahlbereich.',
    ru: 'Время прохождения 400 м с места и скорость на выходе — отражает зацеп на старте и тягу на высоких оборотах.'
  },
  sprint100200: {
    en: '100–200 km/h rolling acceleration — isolates pure engine power and aerodynamic efficiency without launch-traction bias.',
    de: 'Durchzug von 100 auf 200 km/h — zeigt reine Motorleistung und Aerodynamik ohne Einfluss der Starttraktion.',
    ru: 'Разгон 100–200 км/ч с хода — показывает чистую мощность мотора и аэродинамику без влияния зацепа на старте.'
  },
  redlineRpm: {
    en: 'Maximum rev limit and forced-induction character — determines how eagerly the engine pulls to the top of the tach.',
    de: 'Maximaldrehzahl und Aufladungskonzept — bestimmt, wie drehfreudig der Motor bis zum Begrenzer durchzieht.',
    ru: 'Максимальные обороты и тип наддува — определяют характер тяги и азарт раскрутки до отсечки.'
  },
  shiftFeel: {
    en: 'Gate precision, throw length, clutch bite or paddle response, plus gear-ratio spacing for B-road and circuit pace.',
    de: 'Schaltpräzision, Schaltwege, Kupplungsgefühl bzw. Paddles sowie sportliche Gangabstufung.',
    ru: 'Чёткость ходов рычага, информативность сцепления или отклик лепестков и подбор передаточных чисел.'
  },
  exhaustNote: {
    en: 'Authentic engine, intake, and exhaust soundtrack — including valves, overrun pops, and absence of fake cabin speakers.',
    de: 'Echter Ansaug- und Abgasklang inklusive Klappensteuerung und Schubblubbern ohne künstlichen Soundgenerator.',
    ru: 'Натуральный звук впуска и выхлопа, работа заслонок и отстрелы без искусственной подзвучки.'
  },
  kerbWeight: {
    en: 'DIN/EU curb weight — lower mass improves braking distances, tyre wear, turn-in agility, and real-world pace.',
    de: 'Leergewicht nach DIN/EU — weniger Masse verbessert Bremsweg, Reifenverschleiß, Einlenkverhalten und Agilität spürbar.',
    ru: 'Снаряжённая масса — меньший вес напрямую улучшает торможение, износ шин, отзывчивость и управляемость.'
  },
  powerToWeight: {
    en: 'Kilograms per horsepower (kg/HP) — the lower the figure, the sharper the car feels in every gear.',
    de: 'Kilogramm pro PS (kg/PS) — je niedriger der Wert, desto spritziger und lebendiger fühlt sich das Auto an.',
    ru: 'Килограммов на одну л.с. (кг/л.с.) — чем ниже показатель, тем острее динамика на любой передаче.'
  },
  steeringRack: {
    en: 'Steering ratio, electric vs. hydraulic assist tuning, and how clearly front-axle grip loads up in corners.',
    de: 'Lenkübersetzung, Abstimmung der Servo-Unterstützung und Rückmeldung über das Gripniveau der Vorderachse.',
    ru: 'Передаточное отношение рейки, настройка усилителя и прозрачность обратной связи от передней оси.'
  },
  trackCooling: {
    en: 'Factory oil cooler, intercooler sizing, brake air ducts, and functional aero to survive repeated hard laps.',
    de: 'Ölkühler, Ladeluftkühler-Dimensionierung, Bremsenkühlung und funktionale Aero für konstante Rundenzeiten.',
    ru: 'Запас масляного и воздушного охлаждения, обдув тормозов и рабочая аэродинамика для стабильной езды на треке.'
  },
  driverAidsOff: {
    en: 'How cleanly stability control (ESC) can be set to Sport or fully disabled without cutting throttle mid-corner.',
    de: 'Wie sauber sich das ESP in einen Sport-Modus schalten oder komplett deaktivieren lässt, ohne Leistung wegzuregeln.',
    ru: 'Насколько корректно отключается система стабилизации (ESC) и есть ли спортивный режим без грубых вмешательств.'
  },
  bespokeHardware: {
    en: 'Enthusiast-specific chassis, suspension, widebody, or forged hardware that separates this model from standard trims.',
    de: 'Eigenständige Sport-Komponenten wie Sonderachsen, breite Kotflügel oder geschmiedete Bauteile gegenüber dem Basismodell.',
    ru: 'Уникальные спортивные решения (особая подвеска, расширенный кузов, кованые узлы), отличающие модель от базы.'
  },
  stage1Gain: {
    en: 'Expected horsepower and torque output from a safe ECU software remap alone (no major hardware changes).',
    de: 'Erwartbare Leistung und Drehmoment allein durch eine saubere Kennfeldoptimierung (Stage 1) ohne Hardware-Umbau.',
    ru: 'Ожидаемая мощность и момент только от безопасной прошивки ЭБУ (Stage 1) без замены железа.'
  },
  maxStageHp: {
    en: 'Realistic upper power ceiling with bolt-ons, upgraded turbo/supercharger, or built internals.',
    de: 'Reale Leistungsobergrenze mit Hardware-Upgrades, größerem Lader oder verstärkten Motorkomponenten.',
    ru: 'Реальный потолок мощности при установке впуска/выпуска, гибридной или большой турбины и усилении мотора.'
  },
  internalsLimit: {
    en: 'Maximum torque and horsepower the factory rods, pistons, head gasket, and clutch/gearbox reliably hold.',
    de: 'Maximales Drehmoment und Leistung, die Serienpleuel, Kolben, Kupplung und Getriebe dauerhaft verkraften.',
    ru: 'Предел момента и мощности, который надёжно держат заводские шатуны, поршни, сцепление и КПП.'
  },
  aftermarketSupport: {
    en: 'Breadth of proven tuners, off-the-shelf ECU flashes, coilovers, and big-brake kits available for this platform.',
    de: 'Angebot an erprobten Tunern, fertigen Software-Ständen, Gewindefahrwerken und Bremsanlagen für diese Plattform.',
    ru: 'Доступность проверенных прошивок, тюнеров, винтовых подвесок и тормозных систем для данной платформы.'
  },
  knownWeakPoints: {
    en: 'The primary mechanical or thermal weak spot to check before buying or pushing the car hard.',
    de: 'Die wichtigste mechanische oder thermische Schwachstelle, die vor Kauf oder sportlicher Nutzung geprüft werden sollte.',
    ru: 'Главное механическое или температурное слабое место, которое важно проверить до покупки и нагрузок.'
  },
  trackConsumables: {
    en: 'Typical tyre and brake disc/pad dimensions and replacement cost class under spirited driving.',
    de: 'Typische Dimensionen und Kostenklasse für Sportreifen, Bremsscheiben und Beläge bei flotter Fahrweise.',
    ru: 'Размерность спортивных шин и тормозов и уровень затрат на их замену при активной езде.'
  },
  partsCostTier: {
    en: 'Overall specialist maintenance, OEM sport-part pricing, and workshop labour cost level.',
    de: 'Gesamtniveau bei Fachwerkstatt-Wartung und spezifischen Sport-Ersatzteilen.',
    ru: 'Общий уровень цен на обслуживание и оригинальные спортивные запчасти.'
  }
};

// Reusable Plain-Language Value Glossary for Category 01 Hardware Terms
const SPEC_VALUE_GLOSSARY = [
  {
    rows: ['engineName'],
    match: /hybrid/i,
    tip: {
      en: 'Atkinson-cycle naturally aspirated petrol engine paired with an electric motor. Very low mechanical stress and proven 300,000+ km longevity.',
      de: 'Atkinson-Saugbenziner kombiniert mit E-Motor. Sehr geringe mechanische Belastung und bewährte Laufleistungen über 300.000 km.',
      ru: 'Атмосферный бензиновый мотор по циклу Аткинсона в паре с электромотором. Минимальная нагрузка и проверенный ресурс 300 000+ км.'
    }
  },
  {
    rows: ['engineName'],
    match: /i-vtec/i,
    tip: {
      en: 'Honda naturally aspirated petrol engine with variable valve timing and a durable timing chain — famous for long, trouble-free service.',
      de: 'Honda-Saugbenziner mit variabler Ventilsteuerung und langlebiger Steuerkette — bekannt für extrem hohe Zuverlässigkeit.',
      ru: 'Атмосферный бензиновый мотор Honda с системой i-VTEC и надёжной цепью ГРМ — славится большим ресурсом без капризов.'
    }
  },
  {
    rows: ['engineName'],
    match: /valvematic|dual vvt-i/i,
    tip: {
      en: 'Simple Toyota naturally aspirated petrol engine with timing chain and no turbo. Very forgiving on short trips and cheap to maintain.',
      de: 'Schlichter Toyota-Saugbenziner mit Steuerkette und ohne Turbo. Sehr kurzstreckentauglich und günstig im Unterhalt.',
      ru: 'Простой атмосферный мотор Toyota с цепью ГРМ и без турбины. Отлично переносит короткие поездки и дёшев в сервисе.'
    }
  },
  {
    rows: ['engineName'],
    match: /turbo/i,
    tip: {
      en: 'Small-displacement turbocharged petrol engine. Delivers strong low-end torque, but benefits from strict oil-change intervals and proper warm-up.',
      de: 'Kleiner Turbobenziner mit kräftigem Durchzug von unten. Mag strikte Ölwechselintervalle sowie behutsames Warm- und Kaltfahren.',
      ru: 'Малообъёмный турбобензин. Отличная тяга с низов, но требует частой замены масла и бережного прогрева/охлаждения.'
    }
  },
  {
    rows: ['engineName'],
    match: /d-4d|i-dtec|diesel/i,
    tip: {
      en: 'Turbocharged diesel built for high-mileage highway cruising. Very economical on long trips, but short city trips can clog the particulate filter (DPF).',
      de: 'Turbodiesel für lange Autobahn-Etappen. Auf Langstrecken sehr sparsam, häufige Kurzstrecken belasten jedoch Partikelfilter (DPF) und AGR.',
      ru: 'Турбодизель для трассы и больших пробегов. Очень экономичен на дальних дистанциях, но короткие городские поездки вредят сажевому фильтру (DPF).'
    }
  },
  {
    rows: ['forcedInduction'],
    match: /e-motor.*turbo/i,
    tip: {
      en: 'Uses an electric motor for instant city pull with no turbocharger to overheat or fail.',
      de: 'Nutzt einen E-Motor für direkten Antritt im Stadtverkehr — ganz ohne anfälligen Turbolader.',
      ru: 'Электромотор даёт мгновенный подхват в городе, при этом отсутствует турбина как потенциальный узел риска.'
    }
  },
  {
    rows: ['forcedInduction'],
    match: /✕\s*turbo\s*\/\s*e-motor/i,
    tip: {
      en: 'Pure naturally aspirated engine — no turbo, supercharger, or hybrid battery. Less low-end punch, but maximum mechanical simplicity.',
      de: 'Reiner Saugmotor — kein Turbo, kein Kompressor, kein E-Antrieb. Weniger Schub untenrum, dafür maximale mechanische Schlichtheit.',
      ru: 'Чистый атмосферник — без турбины и гибридной части. Меньше тяги на низах, зато максимальная механическая простота.'
    }
  },
  {
    rows: ['forcedInduction'],
    match: /✓\s*turbo/i,
    tip: {
      en: 'Exhaust-driven turbocharger boosts mid-range torque and overtaking ease, while adding a high-heat component to inspect on used cars.',
      de: 'Abgasturbolader sorgt für kräftigen Durchzug beim Überholen, ist bei Gebrauchtwagen aber ein wichtiges Prüfteil.',
      ru: 'Турбокомпрессор даёт мощную тягу на обгонах, но при покупке авто с пробегом требует проверки состояния.'
    }
  },
  {
    rows: ['injection'],
    match: /port|indirect/i,
    tip: {
      en: 'Fuel sprays ahead of the intake valves, naturally washing them clean — avoids the intake carbon buildup common on direct-injection engines.',
      de: 'Kraftstoff wird vor die Einlassventile gespritzt und spült diese sauber — verhindert die bei Direkteinspritzern typische Verkokung.',
      ru: 'Топливо подаётся перед впускными клапанами и постоянно их очищает — нет проблемы нагара, типичной для прямого впрыска.'
    }
  },
  {
    rows: ['injection'],
    match: /common-rail/i,
    tip: {
      en: 'High-pressure diesel direct injection. Very fuel-efficient, though injectors and the high-pressure pump dislike poor fuel quality at high mileage.',
      de: 'Hochdruck-Diesel-Direkteinspritzung. Sehr sparsam, allerdings sind Injektoren und Hochdruckpumpe bei hoher Laufleistung empfindlich gegen schlechten Kraftstoff.',
      ru: 'Дизельный прямой впрыск высокого давления. Очень экономичен, но форсунки и ТНВД требовательны к качеству топлива на больших пробегах.'
    }
  },
  {
    rows: ['injection'],
    match: /direct/i,
    tip: {
      en: 'Sprays petrol directly into the cylinder for sharper response and lower consumption, though intake valves can slowly collect carbon over high mileage.',
      de: 'Spritzt Benzin direkt in den Brennraum für Effizienz und Ansprechverhalten; Einlassventile können bei hoher Laufleistung langsam verkoken.',
      ru: 'Прямой впрыск бензина в цилиндры улучшает экономичность и отклик, но на больших пробегах возможен нагар на впускных клапанах.'
    }
  },
  {
    rows: ['gearbox'],
    match: /e-cvt/i,
    tip: {
      en: 'Toyota planetary gearset hybrid transmission — no belts, no clutches, and no shift shocks. One of the most durable transmissions ever built.',
      de: 'Toyota Planetenrad-Hybridgetriebe — keine Riemen, keine Kupplung, keine Schaltrucke. Eines der haltbarsten Getriebe auf dem Markt.',
      ru: 'Планетарная гибридная трансмиссия Toyota — без ремней, сцеплений и рывков. Одна из самых надёжных КПП в истории.'
    }
  },
  {
    rows: ['gearbox'],
    match: /6-speed manual/i,
    tip: {
      en: 'Proven 6-speed manual gearbox. Low maintenance, crisp control, and far cheaper to repair than complex dual-clutch automatics.',
      de: 'Bewährtes 6-Gang-Schaltgetriebe. Wartungsarm, direktes Schaltgefühl und deutlich günstiger zu reparieren als komplexe Doppelkuppler.',
      ru: 'Проверенная 6-ступенчатая механика. Недорога в обслуживании и гораздо проще в ремонте, чем сложные роботы.'
    }
  },
  {
    rows: ['clutchDmf'],
    match: /no clutch/i,
    tip: {
      en: 'No friction clutch and no Dual-Mass Flywheel at all — completely eliminates a €1,000–€1,800 used-car wear bill.',
      de: 'Weder Reibungskupplung noch Zweimassenschwungrad verbaut — eine typische 1.000–1.800 € Verschleißrechnung entfällt komplett.',
      ru: 'Сцепления и двухмассового маховика нет вообще — полностью исключает типичный ремонт на €1 000–1 800.'
    }
  },
  {
    rows: ['clutchDmf'],
    match: /single clutch/i,
    tip: {
      en: 'Uses a simple single-mass flywheel with a standard clutch — much cheaper and longer-lasting than a Dual-Mass Flywheel (DMF).',
      de: 'Einfaches Einmassenschwungrad mit klassischer Kupplung — deutlich langlebiger und günstiger als ein Zweimassenschwungrad (ZMS).',
      ru: 'Обычное сцепление с простым одномассовым маховиком — служит долго и стоит значительно дешевле двухмассового.'
    }
  },
  {
    rows: ['clutchDmf'],
    match: /clutch \+ dmf/i,
    tip: {
      en: 'Equipped with a Dual-Mass Flywheel to smooth out turbo/diesel torque pulses. Listen for rattling at idle on high-mileage cars.',
      de: 'Zweimassenschwungrad dämpft die Drehmomentspitzen von Turbo/Diesel. Bei hoher Laufleistung im Leerlauf auf Rasselgeräusche achten.',
      ru: 'Оснащён двухмассовым маховиком для гашения вибраций турбо/дизеля. На больших пробегах проверяйте на стуки на холостом ходу.'
    }
  },
  {
    rows: ['driveline'],
    match: /^fwd$/i,
    tip: {
      en: 'Front-wheel drive: simple, lightweight, predictable in wet/winter weather, and low maintenance with no rear differential.',
      de: 'Frontantrieb: leicht, gutmütig bei Nässe/Schnee und wartungsarm ohne Hinterachs-Differenzial.',
      ru: 'Передний привод: лёгкий, предсказуемый зимой и в дождь, минимум узлов для обслуживания.'
    }
  },
  {
    rows: ['rustProtection'],
    match: /galvanized/i,
    tip: {
      en: 'Zinc-galvanized body panels resist surface rust well; still inspect underbody seams and rear suspension arms on cars driven in salted winters.',
      de: 'Verzinkte Karosserie schützt gut vor Flächenrost; bei Winterautos dennoch Unterboden-Falze und Hinterachsteile prüfen.',
      ru: 'Оцинкованный кузов хорошо сопротивляется коррозии, но в регионах с реагентами всё равно стоит осмотреть днище и заднюю подвеску.'
    }
  },
  {
    rows: ['suspensionWear'],
    match: /multi-link/i,
    tip: {
      en: 'Independent multi-link rear suspension improves ride smoothness and cornering composure, with slightly more bushings to check over 150,000 km.',
      de: 'Einzelrad-Mehrlenkerachse verbessert Federungskomfort und Kurvenlage; über 150.000 km gibt es etwas mehr Buchsen zu prüfen.',
      ru: 'Независимая многорычажка улучшает плавность хода и управляемость, но после 150 тыс. км требует осмотра большего числа сайлентблоков.'
    }
  },
  {
    rows: ['suspensionWear'],
    match: /torsion beam/i,
    tip: {
      en: 'Simple, rugged torsion-beam rear axle with very few moving joints — cheap to maintain and rarely fails inspections.',
      de: 'Robuste, simple Verbundlenker-Hinterachse mit wenigen Lagern — sehr günstig im Unterhalt und selten TÜV-auffällig.',
      ru: 'Простая и крепкая полузависимая балка с минимумом шарниров — дешёвая в обслуживании и очень долговечная.'
    }
  },
  {
    rows: ['starterAlternator'],
    match: /hybrid mg/i,
    tip: {
      en: 'No 12V starter motor, no belt-driven alternator, and no serpentine belt — the hybrid electric motors handle starting and charging seamlessly.',
      de: 'Kein 12V-Anlasser, keine Keilriemen-Lichtmaschine — die Hybrid-E-Motoren übernehmen Starten und Laden verschleißfrei.',
      ru: 'Нет 12В стартера, генератора и приводных ремней — запуск и зарядку выполняют бесщёточные электромоторы гибрида.'
    }
  },
  {
    rows: ['starterAlternator'],
    match: /standard 12v/i,
    tip: {
      en: 'Conventional 12V starter motor and belt-driven alternator — reliable and inexpensive to replace if they eventually wear out.',
      de: 'Klassischer 12V-Anlasser und riemengetriebene Lichtmaschine — bewährt und im Verschleißfall günstig zu ersetzen.',
      ru: 'Классический стартер 12В и генератор с ремнём — проверенная и недорогая в замене схема.'
    }
  },
  {
    rows: ['electronicsRisk'],
    match: /low/i,
    tip: {
      en: 'Conservative, well-proven electronics with far fewer touchscreens, air-suspension sensors, or flaky modules than luxury rivals.',
      de: 'Konservative, ausgereifte Elektronik mit deutlich weniger anfälligen Modulen und Sensoren als komplexe Oberklasse-Fahrzeuge.',
      ru: 'Проверенная и не перегруженная электроника — гораздо меньше капризных блоков и датчиков, чем у сложных премиум-моделей.'
    }
  },
  {
    rows: ['gearbox'],
    match: /wet dsg/i,
    tip: {
      en: 'Oil-cooled dual-clutch automatic with crisp shifts. Very durable as long as the gearbox oil is changed strictly every 60,000 km.',
      de: 'Ölgekühltes Doppelkupplungsgetriebe mit schnellen Schaltvorgängen. Sehr haltbar, wenn das DSG-Öl strikt alle 60.000 km gewechselt wird.',
      ru: 'Мокрый робот с двойным сцеплением. Переключает очень быстро и служит долго при строгой замене масла каждые 60 000 км.'
    }
  },
  {
    rows: ['gearbox'],
    match: /dry dsg/i,
    tip: {
      en: 'Dry-clutch 7-speed dual-clutch automatic. Very fuel-efficient, but stop-and-go city traffic wears clutches and mechatronics faster than wet-clutch units.',
      de: 'Trockenes 7-Gang-DSG. Sehr sparsam, aber häufiger Stop-and-Go-Verkehr belastet Kupplungspaket und Mechatronik stärker als Nass-DSGs.',
      ru: 'Сухой 7-ступенчатый робот. Очень экономичен, но в частых пробках сцепление и мехатроник изнашиваются быстрее, чем у мокрого DSG.'
    }
  },
  {
    rows: ['gearbox'],
    match: /torque auto/i,
    tip: {
      en: 'Classic hydraulic torque-converter automatic. Smooth in traffic and far more robust in stop-and-go driving than dry dual-clutch gearboxes.',
      de: 'Klassische Wandlerautomatik. Sehr sanft im Stop-and-Go und deutlich robuster im Stadtverkehr als trockene Doppelkupplungsgetriebe.',
      ru: 'Классический гидротрансформаторный автомат. Плавно едет в пробках и намного выносливее сухих роботов.'
    }
  },
  {
    rows: ['driveline'],
    match: /^rwd$/i,
    tip: {
      en: 'Rear-wheel drive: balanced weight distribution and crisp steering feel, though good winter tyres are essential on snow and ice.',
      de: 'Hinterradantrieb: ausgewogene Gewichtsverteilung und feines Lenkgefühl, im Winter sind gute Winterreifen jedoch Pflicht.',
      ru: 'Задний привод: отличная развесовка и чистый руль, но зимой обязательна качественная зимняя резина.'
    }
  },
  {
    rows: ['driveline'],
    match: /awd/i,
    tip: {
      en: 'All-wheel drive boosts traction in rain, snow, and towing, while adding slightly higher fuel use and occasional rear-diff/coupling fluid service.',
      de: 'Allradantrieb maximiert Traktion bei Regen, Schnee und Anhängerbetrieb — erfordert etwas mehr Verbrauch und gelegentlichen Ölwechsel an Kupplung/Differenzial.',
      ru: 'Полный привод даёт отличный зацеп в дождь, снег и с прицепом, но чуть повышает расход и требует обслуживания муфты/редуктора.'
    }
  },
  {
    rows: ['controls'],
    match: /physical buttons/i,
    tip: {
      en: 'Dedicated physical buttons and dials for climate and audio — easy to operate without taking your eyes off the road.',
      de: 'Echte Tasten und Drehregler für Klima und Audio — sicher und blind bedienbar, ohne den Blick von der Straße zu nehmen.',
      ru: 'Отдельные физические кнопки и регуляторы климата и аудио — удобно нажимать вслепую, не отвлекаясь от дороги.'
    }
  },
  {
    rows: ['seatUtility'],
    match: /magic seats/i,
    tip: {
      en: 'Honda Magic Seats flip upward like cinema chairs so you can stand tall plants, bikes, or boxes right behind the front seats.',
      de: 'Hondas Magic Seats klappen wie Kinositze hoch — perfekt für hohe Pflanzen, Fahrräder oder sperrige Kartons im Fond.',
      ru: 'Сиденья Honda Magic Seats поднимаются вертикально, как кресла в кинотеатре, позволяя перевозить высокие грузы и велосипеды.'
    }
  },
  {
    rows: ['tractionDiff'],
    match: /lsd|torsen/i,
    tip: {
      en: 'Mechanical Limited-Slip Differential pulls the nose cleanly through corners under full throttle without wasting power in inside-wheel spin.',
      de: 'Mechanische Differenzialsperre zieht das Auto unter Volllast sauber aus Kurven, statt Leistung im durchdrehenden Innenrad zu verpuffen.',
      ru: 'Механическая блокировка дифференциала позволяет уверенно разгоняться на выходе из поворота без пробуксовки внутреннего колеса.'
    }
  },
  {
    rows: ['brakeSetup'],
    match: /regen/i,
    tip: {
      en: 'Regenerative braking uses the electric motor to slow the car and recharge the battery — brake pads often last 100,000+ km.',
      de: 'Rekuperation bremst überwiegend über den E-Motor und lädt den Akku — Bremsbeläge halten dadurch oft über 100.000 km.',
      ru: 'Рекуперация замедляет авто электромотором и заряжает батарею — тормозные колодки часто служат более 100 000 км.'
    }
  },
  {
    rows: ['timingDrive'],
    match: /timing chain/i,
    tip: {
      en: 'Metal timing chain with no fixed replacement interval — keep oil changes fresh (every 10,000–15,000 km) for maximum longevity.',
      de: 'Metall-Steuerkette ohne festes Wechselintervall — regelmäßige Ölwechsel (alle 10.000–15.000 km) sichern maximale Lebensdauer.',
      ru: 'Металлическая цепь ГРМ без жёсткого регламента замены — для долгой службы важно вовремя менять масло (раз в 10–15 тыс. км).'
    }
  },
  {
    rows: ['timingDrive'],
    match: /wet timing belt/i,
    tip: {
      en: 'Rubber timing belt running in engine oil — sensitive to wrong oil specs or overdue changes. Verify belt condition and service history.',
      de: 'Im Öl laufender Zahnriemen — empfindlich gegen falsche Ölspezifikation oder überzogene Intervalle. Zustand und Historie genau prüfen.',
      ru: 'Ремень ГРМ в масляной ванне — чувствителен к допуску и интервалу замены масла. Обязательно проверьте историю обслуживания.'
    }
  },
  {
    rows: ['timingDrive'],
    match: /timing belt/i,
    tip: {
      en: 'Rubber timing belt with a scheduled replacement interval (typically every 5–10 years or 120,000–210,000 km). Check invoice proof before buying.',
      de: 'Zahnriemen mit festem Wechselintervall (meist alle 5–10 Jahre bzw. 120.000–210.000 km). Vor dem Kauf Nachweis über den letzten Wechsel prüfen.',
      ru: 'Ремень ГРМ требует плановой замены (обычно раз в 5–10 лет или 120–210 тыс. км). Перед покупкой проверьте документы о замене.'
    }
  }
];
