// EightTeens — содержимое сайта по умолчанию.
// Тексты на трёх языках: { en, ru, kk }. Если в config.js указан SCRIPT_URL и в админке нажали
// «Опубликовать», сайт берёт содержимое из Google Drive, а этот файл служит запасным вариантом.
window.SITE_DEFAULT = {
  brand: {
    name: "EightTeens",
    number: "#00000",
    city: { en: "Aktau, Kazakhstan", ru: "Актау, Казахстан", kk: "Ақтау, Қазақстан" },
    school: { en: "NIS Aktau", ru: "НИШ Актау", kk: "НЗМ Ақтау" },
    instagram: "@eightteens_fll", instagramUrl: "https://www.instagram.com/eightteens_fll/",
    telegram: "@eightteensfll", telegramUrl: "https://t.me/eightteensfll",
    tiktok: "", tiktokUrl: "",
    email: "eightteensfll@gmail.com"
  },
  hero: {
    bg: "",
    credit: "",
    eyebrow: { en: "FIRST LEGO League Challenge · 2026–2027", ru: "FIRST LEGO League Challenge · 2026–2027", kk: "FIRST LEGO League Challenge · 2026–2027" },
    title: {
      en: "We build robots and *clean the Caspian Sea*",
      ru: "Мы строим роботов и *очищаем воды Каспия*",
      kk: "Біз робот құрастырамыз және *Каспий суын тазартамыз*"
    },
    lead: {
      en: "EightTeens is an FLL Challenge team from Aktau. This season we compete in BIOGLOW with a robot, TazaSu — a floating robot that cleans the sea — and a lot of Core Values.",
      ru: "EightTeens — команда FLL Challenge из Актау. В сезоне BIOGLOW мы выступаем с роботом, плавучим роботом-уборщиком TazaSu и командным духом.",
      kk: "EightTeens — Ақтаудан шыққан FLL Challenge командасы. BIOGLOW маусымында біз робот, теңізді тазалайтын жүзгіш TazaSu роботы және командалық рухпен шығамыз."
    },
    bubble: { en: "Hi! I'm Segiz, the EightTeens robot. Scroll down!", ru: "Привет! Я Сегиз, робот EightTeens. Листай вниз!", kk: "Сәлем! Мен Сегізбін, EightTeens роботы. Төмен түс!" }
  },
  stats: [
    { value: "8", label: { en: "team members", ru: "участников", kk: "қатысушы" } },
    { value: "300", label: { en: "our max Robot Game score", ru: "наш максимум очков по роботу", kk: "робот бойынша ең жоғары ұпайымыз" } },
    { value: "4", label: { en: "stages this season", ru: "этапа в сезоне", kk: "маусым кезеңі" } },
    { value: "1", label: { en: "goal: Nationals", ru: "цель: республика", kk: "мақсат: республика" } }
  ],
  about: {
    title: { en: "Who we are", ru: "Кто мы", kk: "Біз кімбіз" },
    items: [
      { title: { en: "A team of eight", ru: "Команда из восьми", kk: "Сегіз адамдық команда" }, text: { en: "Students of NIS Aktau who love engineering, code and the Caspian Sea.", ru: "Ученики НИШ Актау, которые любят инженерию, код и природу своего края.", kk: "Инженерияны, кодты және өлкесінің табиғатын жақсы көретін НЗМ Ақтау оқушылары." } },
      { title: { en: "One season, three goals", ru: "Один сезон, три цели", kk: "Бір маусым, үш мақсат" }, text: { en: "A reliable robot for the Robot Game, a real Innovation Project and Core Values in every step.", ru: "Надёжный робот для Robot Game, настоящий инновационный проект и Core Values в каждом шаге.", kk: "Robot Game үшін сенімді робот, нақты инновациялық жоба және әр қадамда Core Values." } },
      { title: { en: "Why “EightTeens”", ru: "Почему «EightTeens»", kk: "Неге «EightTeens»" }, text: { en: "Eight teenagers, one table, one mission. The name is our promise to work as one.", ru: "Восемь подростков, один стол, одна миссия. Название — наше обещание работать как одно целое.", kk: "Сегіз жасөспірім, бір үстел, бір миссия. Атауымыз — бір болып жұмыс істеуге берген уәдеміз." } }
    ]
  },
  team: {
    title: { en: "Meet the team", ru: "Наша команда", kk: "Біздің команда" },
    lead: { en: "Every member has a main role, but at the table we all help each other.", ru: "У каждого своя главная роль, но у стола мы все помогаем друг другу.", kk: "Әркімнің өз рөлі бар, бірақ үстел басында бәріміз бір-бірімізге көмектесеміз." },
    groups: [
      { id: "robot", color: "robo", name: { en: "Robot · engineering & code", ru: "Робот · конструкция и код", kk: "Робот · құрастыру және код" } },
      { id: "project", color: "bio", name: { en: "Innovation Project", ru: "Проект", kk: "Жоба" } },
      { id: "cv", color: "media", name: { en: "Core Values", ru: "Core Values", kk: "Core Values" } },
      { id: "coach", color: "coach", name: { en: "Mentor", ru: "Ментор", kk: "Тәлімгер" } }
    ],
    members: [
      { name: "Мансур Серикбаев", nameEn: "Mansur Serikbayev", group: "cv", photo: "", role: { en: "Team captain · Core Values", ru: "Капитан команды · Core Values", kk: "Команда капитаны · Core Values" }, bio: { en: "", ru: "", kk: "" } },
      { name: "Шамиль Богежанулы", nameEn: "Shamil Bogezhanuly", group: "project", photo: "", role: { en: "Innovation Project", ru: "Инновационный проект", kk: "Инновациялық жоба" }, bio: { en: "", ru: "", kk: "" } },
      { name: "Рахат Жолдаскалиев", nameEn: "Rakhat Zholdaskaliyev", group: "project", photo: "", role: { en: "Innovation Project", ru: "Инновационный проект", kk: "Инновациялық жоба" }, bio: { en: "", ru: "", kk: "" } },
      { name: "Азат Пирли", nameEn: "Azat Pirli", group: "robot", photo: "", role: { en: "Robot engineer & coder", ru: "Инженер робота и программист", kk: "Робот инженері және бағдарламашы" }, bio: { en: "", ru: "", kk: "" } },
      { name: "Нуртилек Серик", nameEn: "Nurtilek Serik", group: "robot", photo: "", role: { en: "Engineer & coder", ru: "Инженер и программист", kk: "Инженер және бағдарламашы" }, bio: { en: "", ru: "", kk: "" } },
      { name: "Ерназар Отар", nameEn: "Yernazar Otar", group: "robot", photo: "", role: { en: "Engineer & coder", ru: "Инженер и программист", kk: "Инженер және бағдарламашы" }, bio: { en: "", ru: "", kk: "" } },
      { name: "Даниал Булатбек", nameEn: "Danial Bulatbek", group: "project", also: "cv", photo: "", role: { en: "Innovation Project · Core Values", ru: "Инновационный проект · Core Values", kk: "Инновациялық жоба · Core Values" }, bio: { en: "", ru: "", kk: "" } },
      { name: "Ибрахим Хыдыркул", nameEn: "Ibrakhim Khydyrkul", group: "cv", photo: "", role: { en: "Core Values", ru: "Core Values", kk: "Core Values" }, bio: { en: "", ru: "", kk: "" } },
      { name: "Казбек Калиев", nameEn: "Kazbek Kaliyev", group: "coach", photo: "", role: { en: "Team mentor", ru: "Ментор команды", kk: "Команда тәлімгері" }, bio: { en: "", ru: "", kk: "" } }
    ]
  },
  project: {
    docOriginal: null,
    title: { en: "Innovation Project", ru: "Инновационный проект", kk: "Инновациялық жоба" },
    name: "TazaSu",
    lead: {
      en: "TazaSu (“clean water” in Kazakh) is a floating ESP32 catamaran that collects plastic from the water surface in Aktau harbours before it breaks down into microplastic that harms Caspian seals and fish.",
      ru: "TazaSu («таза су» — чистая вода) — плавучий робот-катамаран на ESP32. Он собирает пластик с поверхности воды в гаванях Актау, пока тот не раскрошился в микропластик, опасный для каспийских тюленей и рыб.",
      kk: "TazaSu («таза су») — ESP32 негізіндегі жүзгіш катамаран-робот. Ол Ақтау айлақтарында су бетіндегі пластикті Каспий итбалығы мен балықтарына қауіпті микропластикке ыдырамай тұрып жинайды."
    },
    parts: [
      { icon: "problem", title: { en: "The problem", ru: "Проблема", kk: "Мәселе" }, text: { en: "Bottles, bags and packaging float in harbours and near piers. Over time they turn into microplastic that ends up in seals and fish.", ru: "Бутылки, пакеты и упаковка плавают в гаванях и у пирсов. Со временем они превращаются в микропластик, который попадает в тюленей и рыб.", kk: "Бөтелкелер, пакеттер мен қаптамалар айлақтар мен айлақ маңында жүзіп жүреді. Уақыт өте олар итбалық пен балыққа түсетін микропластикке айналады." } },
      { icon: "boat", title: { en: "Catamaran + conveyor", ru: "Катамаран и конвейер", kk: "Катамаран және конвейер" }, text: { en: "Two PVC pontoons, two side paddle wheels and a mesh conveyor at 35° that lifts floating waste into a removable 15-litre bin.", ru: "Два понтона из труб ПВХ, два гребных колеса по бокам и сетчатый конвейер под углом 35°: он поднимает плавающий мусор в съёмный бункер на 15 литров.", kk: "ПВХ құбырларынан жасалған екі понтон, екі бүйір ескекті дөңгелек және 35° бұрыштағы торлы конвейер: ол жүзіп жүрген қоқысты 15 литрлік алынбалы бункерге көтереді." } },
      { icon: "wifi", title: { en: "ESP32 · IoT · solar", ru: "ESP32 · IoT · солнце", kk: "ESP32 · IoT · күн" }, text: { en: "Controlled from a phone over Wi-Fi or Bluetooth and charged by a 20 W solar panel. Stops before obstacles and when the link is lost. Sensors for pH, salinity, turbidity and temperature put water quality on a live satellite map.", ru: "Управляется с телефона по Wi-Fi или Bluetooth, подзаряжается от солнечной панели 20 Вт. Сам останавливается перед препятствием и при потере связи. Датчики pH, солёности, мутности и температуры наносят качество воды на живую спутниковую карту.", kk: "Телефоннан Wi-Fi немесе Bluetooth арқылы басқарылады, 20 Вт күн панелінен зарядталады. Кедергі алдында және байланыс үзілгенде өзі тоқтайды. pH, тұздылық, лайлылық және температура датчиктері су сапасын тірі спутниктік картаға түсіреді." } },
      { icon: "impact", title: { en: "Affordable", ru: "Доступность", kk: "Қолжетімділік" }, text: { en: "A commercial WasteShark drone costs about €23,500. TazaSu is built for about 203,100 tenge from parts sold in Kazakhstan.", ru: "Готовый дрон WasteShark стоит около €23 500. TazaSu собирается примерно за 203 100 тг из деталей, которые продаются в Казахстане.", kk: "Дайын WasteShark дроны шамамен €23 500 тұрады. TazaSu Қазақстанда сатылатын бөлшектерден шамамен 203 100 теңгеге құрастырылады." } }
    ],
    facts: [
      { value: { en: "12 t", ru: "12 т", kk: "12 т" }, label: { en: "of waste removed from one beach near Aktau in a day (24.kz, 2025)", ru: "мусора вывезли с одного пляжа под Актау за день (24.kz, 2025)", kk: "қоқыс Ақтау маңындағы бір жағажайдан бір күнде шығарылды (24.kz, 2025)" } },
      { value: { en: "10.2", ru: "10,2", kk: "10,2" }, label: { en: "microplastic particles on average in each of 17 Caspian seals studied (2026)", ru: "частицы микропластика в среднем у каждого из 17 изученных каспийских тюленей (2026)", kk: "микропластик бөлшегі зерттелген 17 Каспий итбалығының әрқайсысында орта есеппен (2026)" } },
      { value: { en: "15 L", ru: "15 л", kk: "15 л" }, label: { en: "bin, 890 × 600 mm hull, ≈ 8.5 kg, ≈ 3.5 h on battery plus solar", ru: "бункер, корпус 890 × 600 мм, ≈ 8,5 кг, ≈ 3,5 ч от батареи плюс солнце", kk: "бункер, корпус 890 × 600 мм, ≈ 8,5 кг, батареядан ≈ 3,5 сағ және күн" } },
      { value: "≈ 203 100 ₸", label: { en: "estimated cost of all parts", ru: "ориентировочная стоимость всех деталей", kk: "барлық бөлшектердің болжамды құны" } }
    ],
    rubricTitle: { en: "How we work on the project", ru: "Как мы работаем над проектом", kk: "Жобамен қалай жұмыс істейміз" },
    rubric: [
      { title: { en: "Identify", ru: "Identify", kk: "Identify" }, text: { en: "Research plastic in the Caspian with data, articles and local experts.", ru: "Изучаем пластик в Каспии: данные, статьи, местные эксперты.", kk: "Каспийдегі пластикті зерттейміз: деректер, мақалалар, жергілікті сарапшылар." } },
      { title: { en: "Design", ru: "Design", kk: "Design" }, text: { en: "Compare existing solutions, calculate buoyancy, plan the work.", ru: "Сравниваем готовые решения, считаем плавучесть, планируем работу.", kk: "Дайын шешімдерді салыстырып, қалқымалылықты есептеп, жұмысты жоспарлаймыз." } },
      { title: { en: "Create", ru: "Create", kk: "Create" }, text: { en: "Build the hull and conveyor, wire the ESP32, write the firmware.", ru: "Собираем корпус и конвейер, подключаем ESP32, пишем прошивку.", kk: "Корпус пен конвейерді құрастырып, ESP32-ні қосып, бағдарлама жазамыз." } },
      { title: { en: "Iterate", ru: "Iterate", kk: "Iterate" }, text: { en: "Test on water, show experts, improve after feedback.", ru: "Испытываем на воде, показываем экспертам, улучшаем по отзывам.", kk: "Суда сынаймыз, сарапшыларға көрсетеміз, пікір бойынша жақсартамыз." } },
      { title: { en: "Communicate", ru: "Communicate", kk: "Communicate" }, text: { en: "Tell our story to judges, the port and people of Aktau.", ru: "Рассказываем о проекте судьям, порту и жителям Актау.", kk: "Жоба туралы төрешілерге, портқа және Ақтау тұрғындарына айтамыз." } }
    ]
  },
  game: {
    title: { en: "Drive TazaSu yourself", ru: "Поуправляй TazaSu сам", kk: "TazaSu-ды өзің басқар" },
    lead: { en: "A mini-game with our real 3D model from Blender and the remote from the TazaSu app: turn on the conveyor, collect floating waste in the harbour and unload it at the pier.", ru: "Мини-игра с нашей настоящей 3D-моделью из Blender и пультом из приложения TazaSu: включи конвейер, собери плавающий мусор в гавани и сдай его у причала.", kk: "Blender-дегі нағыз 3D моделіміз бен TazaSu қосымшасының пульті бар шағын ойын: конвейерді қос, айлақтағы жүзіп жүрген қоқысты жина да, айлақ жанында тапсыр." },
    url: "tazasu/game.html",
    robotUrl: "tazasu/robot.html",
    cta: { en: "Open the full 3D model, parts and documentation", ru: "Открыть полную 3D-модель, детали и документацию", kk: "Толық 3D модельді, бөлшектер мен құжаттаманы ашу" },
    note: { en: "The game and the robot page are in Russian.", ru: "", kk: "Ойын мен робот беті орыс тілінде." }
  },
  studio: {
    title: { en: "Route Studio — our robot software", ru: "Route Studio — наша программа для робота", kk: "Route Studio — роботқа арналған бағдарламамыз" },
    lead: { en: "We plan every run on a 3D BIOGLOW table with all 15 missions before the robot touches the real mat. The app is free for any FLL team.", ru: "Каждый заезд мы сначала прогоняем на 3D-столе BIOGLOW со всеми 15 миссиями, а уже потом на настоящем мате. Приложением может пользоваться любая команда FLL.", kk: "Әр жүрісті алдымен барлық 15 миссиясы бар BIOGLOW 3D-үстелінде сынаймыз, содан кейін ғана нағыз матта. Қосымшаны кез келген FLL командасы пайдалана алады." },
    url: "route-studio/index.html",
    features: [
      { t: { en: "3D table with missions", ru: "3D-стол с миссиями", kk: "Миссиялары бар 3D-үстел" }, d: { en: "BIOGLOW mat and LEGO models of M01–M15 with scoring points.", ru: "Мат BIOGLOW и LEGO-модели миссий M01–M15 с точками счёта.", kk: "BIOGLOW маты және ұпай нүктелері бар M01–M15 LEGO модельдері." } },
      { t: { en: "Routes and code", ru: "Маршруты и код", kk: "Маршрут және код" }, d: { en: "Click points, add actions, get Python for Pybricks or SPIKE App 3.", ru: "Ставишь точки и действия — получаешь Python для Pybricks или SPIKE App 3.", kk: "Нүкте мен әрекет қойсаң — Pybricks не SPIKE App 3 үшін Python аласың." } },
      { t: { en: "Match strategy", ru: "Стратегия матча", kk: "Матч стратегиясы" }, d: { en: "Run order, changeover time, auto-scoring and a training log.", ru: "Порядок заездов, время на смену насадок, автосчёт и журнал тренировок.", kk: "Жүрістер реті, қондырғы ауыстыру уақыты, автоесеп және жаттығу журналы." } },
      { t: { en: "LEGO robot from a photo", ru: "LEGO-робот по фото", kk: "Суреттен LEGO-робот" }, d: { en: "Take 1–3 photos of your robot and AI builds its LEGO 3D model for the table.", ru: "Сфотографируй робота — ИИ соберёт его 3D-модель из LEGO для стола.", kk: "Роботты суретке түсір — ЖИ үстелге арналған LEGO 3D моделін құрастырады." } },
      { t: { en: "Upload over Bluetooth", ru: "Загрузка по Bluetooth", kk: "Bluetooth арқылы жүктеу" }, d: { en: "Send the program to a Pybricks hub straight from Chrome or Edge.", ru: "Программа отправляется в хаб Pybricks прямо из Chrome или Edge.", kk: "Бағдарлама Chrome не Edge-тен тікелей Pybricks хабына жіберіледі." } }
    ]
  },
  robot: {
    title: { en: "Our robot", ru: "Наш робот", kk: "Біздің робот" },
    name: "Robot name",
    lead: { en: "Built from LEGO Education SPIKE Prime and programmed in Python with Pybricks. Every run is planned in our own app, FLL Route Studio.", ru: "Собран из LEGO Education SPIKE Prime и запрограммирован на Python (Pybricks). Каждый заезд мы планируем в своём приложении FLL Route Studio.", kk: "LEGO Education SPIKE Prime-нан құрастырылып, Python (Pybricks) тілінде бағдарламаланған. Әр жүрісті өз қосымшамыз FLL Route Studio-да жоспарлаймыз." },
    specs: [
      { k: { en: "Hub", ru: "Хаб", kk: "Хаб" }, v: { en: "SPIKE Prime", ru: "SPIKE Prime", kk: "SPIKE Prime" } },
      { k: { en: "Drive", ru: "Привод", kk: "Жетек" }, v: { en: "2 × large motor", ru: "2 × большой мотор", kk: "2 × үлкен мотор" } },
      { k: { en: "Attachments", ru: "Насадки", kk: "Қондырғылар" }, v: { en: "2 × medium motor, quick swap", ru: "2 × средний мотор, быстрая смена", kk: "2 × орта мотор, жылдам ауыстыру" } },
      { k: { en: "Sensors", ru: "Датчики", kk: "Датчиктер" }, v: { en: "Gyro + 2 colour sensors", ru: "Гироскоп + 2 датчика цвета", kk: "Гироскоп + 2 түс датчигі" } },
      { k: { en: "Code", ru: "Код", kk: "Код" }, v: { en: "Python · Pybricks", ru: "Python · Pybricks", kk: "Python · Pybricks" } },
      { k: { en: "Runs", ru: "Заезды", kk: "Жүрістер" }, v: { en: "6 runs in 2:30", ru: "6 заездов за 2:30", kk: "2:30 ішінде 6 жүріс" } }
    ],
    best: "300",
    bestLabel: { en: "our max Robot Game score", ru: "максимум очков по роботу", kk: "робот бойынша ең жоғары ұпай" },
    photo: ""
  },
  season: {
    title: { en: "Season 2026–2027", ru: "Сезон 2026–2027", kk: "2026–2027 маусымы" },
    note: { en: "Dates are local (Aktau, UTC+5).", ru: "Даты по местному времени (Актау, UTC+5).", kk: "Күндер жергілікті уақыт бойынша (Ақтау, UTC+5)." },
    events: [
      { id: "scrimmage", date: "2026-10-16", end: "", time: "10:00", name: { en: "Mangystau Scrimmage", ru: "Скримидж Мангистау", kk: "Маңғыстау скримиджі" }, place: { en: "Aktau", ru: "Актау", kk: "Ақтау" }, result: { en: "", ru: "", kk: "" }, schedule: null },
      { id: "regional", date: "2026-12-05", end: "2026-12-06", time: "09:00", name: { en: "Mangystau Regional", ru: "Региональный этап Мангистау", kk: "Маңғыстау облыстық кезеңі" }, place: { en: "Aktau", ru: "Актау", kk: "Ақтау" }, result: { en: "", ru: "", kk: "" }, schedule: null },
      { id: "batys", date: "2027-01-16", end: "2027-01-17", time: "09:00", name: { en: "Batys Qualifier", ru: "Квалификация Batys", kk: "Batys іріктеуі" }, place: { en: "Aktobe", ru: "Актобе", kk: "Ақтөбе" }, result: { en: "", ru: "", kk: "" }, schedule: null },
      { id: "national", date: "2027-02-01", end: "", time: "09:00", approx: true, name: { en: "National Championship", ru: "Республиканский этап", kk: "Республикалық кезең" }, place: { en: "Astana", ru: "Астана", kk: "Астана" }, result: { en: "", ru: "", kk: "" }, schedule: null }
    ]
  },
  shop: {
    title: { en: "Shop", ru: "Магазин", kk: "Дүкен" },
    lead: { en: "Robot models, build guides, stickers and FLL merch from our team. Digital files arrive by email.", ru: "Модели роботов, инструкции, стикеры и мерч от нашей команды. Цифровые файлы приходят на почту.", kk: "Робот модельдері, нұсқаулықтар, стикерлер және командамыздың мерчі. Цифрлық файлдар поштаға келеді." },
    currency: "₸",
    payUrl: "",
    payNote: { en: "We will send payment details to your email. After payment, the files come in a separate email.", ru: "Реквизиты для оплаты пришлём на почту. После оплаты файлы придут отдельным письмом.", kk: "Төлем деректемелерін поштаға жібереміз. Төлемнен кейін файлдар бөлек хатпен келеді." },
    products: [
      { id: "tazasu-3d", cat: "model", digital: true, price: 3000, img: "", name: { en: "TazaSu 3D model", ru: "3D-модель TazaSu", kk: "TazaSu 3D-моделі" }, desc: { en: "Blender file and GLB of our floating trash-collector robot.", ru: "Файл Blender и GLB нашего робота-уборщика для воды.", kk: "Судағы қоқыс жинайтын роботымыздың Blender және GLB файлы." }, file: null },
      { id: "robot-guide", cat: "guide", digital: true, price: 2500, img: "", name: { en: "Robot build guide", ru: "Инструкция по сборке робота", kk: "Робот құрастыру нұсқаулығы" }, desc: { en: "Step-by-step PDF for our SPIKE Prime base robot.", ru: "Пошаговый PDF для нашей базы на SPIKE Prime.", kk: "SPIKE Prime базамызға арналған қадамдық PDF." }, file: null },
      { id: "route-pack", cat: "guide", digital: true, price: 0, img: "", name: { en: "Route Studio starter pack", ru: "Стартовый набор Route Studio", kk: "Route Studio бастапқы жинағы" }, desc: { en: "Example routes and a quick guide. Free.", ru: "Примеры маршрутов и короткая инструкция. Бесплатно.", kk: "Маршрут мысалдары мен қысқа нұсқаулық. Тегін." }, file: null },
      { id: "stickers", cat: "stickers", digital: true, price: 990, img: "", name: { en: "EightTeens sticker pack", ru: "Стикерпак EightTeens", kk: "EightTeens стикерпагы" }, desc: { en: "Telegram stickers and print-ready PNGs.", ru: "Стикеры для Telegram и PNG для печати.", kk: "Telegram стикерлері және басып шығаруға арналған PNG." }, file: null },
      { id: "tshirt", cat: "merch", digital: false, price: 7000, img: "", name: { en: "EightTeens T-shirt", ru: "Футболка EightTeens", kk: "EightTeens футболкасы" }, desc: { en: "Navy T-shirt with the ET logo. Pick-up in Aktau.", ru: "Тёмно-синяя футболка с логотипом ET. Самовывоз в Актау.", kk: "ET логотипі бар қою көк футболка. Ақтауда өзі алып кету." }, file: null }
    ]
  },
  first: {
    title: { en: "Other FIRST categories", ru: "Другие категории FIRST", kk: "Басқа FIRST санаттары" },
    lead: { en: "This site is about our FLL Challenge team. We are building a separate site about all FIRST programs.", ru: "Этот сайт — про нашу команду FLL Challenge. Мы готовим отдельный сайт обо всех программах FIRST.", kk: "Бұл сайт — FLL Challenge командамыз туралы. Барлық FIRST бағдарламалары туралы жеке сайт дайындап жатырмыз." },
    url: "",
    items: [
      { code: "FLL Explore", name: { en: "Ages 6–10", ru: "6–10 лет", kk: "6–10 жас" }, text: { en: "Learning through play with LEGO models.", ru: "Знакомство с инженерией через игру и модели LEGO.", kk: "LEGO модельдерімен ойын арқылы инженерияға кіріспе." } },
      { code: "FLL Challenge", name: { en: "Ages 9–16", ru: "9–16 лет", kk: "9–16 жас" }, text: { en: "Our category: robot game, innovation project and Core Values.", ru: "Наша категория: робот, инновационный проект и Core Values.", kk: "Біздің санат: робот, инновациялық жоба және Core Values." }, current: true },
      { code: "FTC", name: { en: "FIRST Tech Challenge", ru: "FIRST Tech Challenge", kk: "FIRST Tech Challenge" }, text: { en: "Ages 12–18. Bigger robots built from metal kits and coded in Java.", ru: "12–18 лет. Большие роботы из металлических наборов, код на Java.", kk: "12–18 жас. Металл жинақтардан жасалған үлкен роботтар, Java коды." } },
      { code: "FRC", name: { en: "FIRST Robotics Competition", ru: "FIRST Robotics Competition", kk: "FIRST Robotics Competition" }, text: { en: "Ages 14–18. Industrial-size robots and a real engineering team.", ru: "14–18 лет. Роботы промышленного размера и настоящая инженерная команда.", kk: "14–18 жас. Өнеркәсіптік көлемдегі роботтар және нағыз инженерлік команда." } }
    ]
  },
  gallery: [
    { src: "", caption: { en: "Team photo", ru: "Фото команды", kk: "Команда суреті" } },
    { src: "", caption: { en: "Robot on the BIOGLOW table", ru: "Робот на поле BIOGLOW", kk: "BIOGLOW алаңындағы робот" } },
    { src: "", caption: { en: "TazaSu water test", ru: "Испытание TazaSu на воде", kk: "TazaSu суда сынағы" } },
    { src: "", caption: { en: "Mangystau Scrimmage", ru: "Скримидж Мангистау", kk: "Маңғыстау скримиджі" } }
  ],
  faq: {
    title: { en: "Questions about us", ru: "Вопросы о нас", kk: "Біз туралы сұрақтар" },
    items: [
      { q: { en: "What is FIRST LEGO League Challenge?", ru: "Что такое FIRST LEGO League Challenge?", kk: "FIRST LEGO League Challenge деген не?" }, a: { en: "An international robotics program for students aged 9–16. Teams build and code a LEGO robot, solve a real-world problem and are judged on Core Values.", ru: "Международная программа по робототехнике для школьников 9–16 лет. Команды строят и программируют LEGO-робота, решают реальную проблему, а судьи оценивают и Core Values.", kk: "9–16 жастағы оқушыларға арналған халықаралық робототехника бағдарламасы. Командалар LEGO роботын құрастырып, бағдарламалайды, нақты мәселені шешеді, төрешілер Core Values-ты да бағалайды." } },
      { q: { en: "What is this season about?", ru: "О чём этот сезон?", kk: "Бұл маусым не туралы?" }, a: { en: "BIOGLOW is about biodiversity: protecting living things and the ecosystems they depend on.", ru: "BIOGLOW — про биоразнообразие: как сохранить живые организмы и экосистемы, от которых они зависят.", kk: "BIOGLOW — биоәртүрлілік туралы: тіршілік иелері мен олар тәуелді экожүйелерді қалай сақтау керек." } },
      { q: { en: "How can I help the team?", ru: "Как помочь команде?", kk: "Командаға қалай көмектесуге болады?" }, a: { en: "Become a sponsor, share expert feedback on our project or just follow us. Write to us with the form below.", ru: "Станьте спонсором, дайте экспертный отзыв о проекте или просто подпишитесь на нас. Напишите через форму ниже.", kk: "Демеуші болыңыз, жобамызға сарапшы ретінде пікір беріңіз немесе бізге жазылыңыз. Төмендегі форма арқылы жазыңыз." } },
      { q: { en: "Can other teams use FLL Route Studio?", ru: "Могут ли другие команды пользоваться FLL Route Studio?", kk: "Басқа командалар FLL Route Studio-ны қолдана ала ма?" }, a: { en: "Yes. Write to us and we will share the app and help you set it up.", ru: "Да. Напишите нам, и мы поделимся приложением и поможем его настроить.", kk: "Иә. Бізге жазыңыз, қосымшаны бөлісіп, баптауға көмектесеміз." } }
    ]
  },
  tips: {
    en: ["FLL has three parts: Robot Game, Innovation Project and Robot Design. Core Values are in all of them.", "A Robot Game match lasts 2 minutes 30 seconds.", "On average, each of 17 Caspian seals studied had 10 microplastic particles inside.", "We plan every run in 3D before we touch the robot.", "Gracious Professionalism: compete hard, but help other teams."],
    ru: ["В FLL три части: Robot Game, инновационный проект и дизайн робота. Core Values есть во всех.", "Матч Robot Game длится 2 минуты 30 секунд.", "В среднем у каждого из 17 изученных каспийских тюленей нашли по 10 частиц микропластика.", "Каждый заезд мы сначала планируем в 3D.", "Gracious Professionalism: соревнуйся честно и помогай другим командам."],
    kk: ["FLL үш бөліктен тұрады: Robot Game, инновациялық жоба және робот дизайны. Core Values барлығында бар.", "Robot Game матчы 2 минут 30 секундқа созылады.", "Зерттелген 17 Каспий итбалығының әрқайсысынан орта есеппен 10 микропластик бөлшегі табылды.", "Әр жүрісті алдымен 3D-де жоспарлаймыз.", "Gracious Professionalism: адал жарыс, басқа командаларға көмектес."]
  },
  reviews: {
    title: { en: "Feedback wall", ru: "Стена отзывов", kk: "Пікірлер қабырғасы" },
    lead: { en: "Saw our robot or project? Leave feedback: experts, judges and other teams are welcome. Reviews appear after moderation.", ru: "Видели нашего робота или проект? Оставьте отзыв: рады экспертам, судьям и другим командам. Отзывы появляются после проверки.", kk: "Роботымызды не жобамызды көрдіңіз бе? Пікір қалдырыңыз: сарапшыларға, төрешілерге және басқа командаларға қуаныштымыз. Пікірлер тексерілгеннен кейін шығады." }
  },
  contact: {
    title: { en: "Write to us", ru: "Напишите нам", kk: "Бізге жазыңыз" },
    lead: { en: "Sponsorship, expert help, a friendly scrimmage or just a question — we read everything.", ru: "Спонсорство, помощь эксперта, товарищеская тренировка или просто вопрос — мы читаем всё.", kk: "Демеушілік, сарапшы көмегі, достық жаттығу немесе жай сұрақ — бәрін оқимыз." }
  },
  footer: {
    line1: { en: "Team EightTeens · FIRST LEGO League Challenge", ru: "Команда EightTeens · FIRST LEGO League Challenge", kk: "EightTeens командасы · FIRST LEGO League Challenge" },
    line2: { en: "NIS Aktau, Mangystau region, Kazakhstan", ru: "НИШ Актау, Мангистауская область, Казахстан", kk: "НЗМ Ақтау, Маңғыстау облысы, Қазақстан" }
  }
};
