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
      en: "We build robots and *help plants grow in Mangystau*",
      ru: "Мы строим роботов и *помогаем растениям Мангыстау*",
      kk: "Біз робот құрастырамыз және *Маңғыстау өсімдіктеріне көмектесеміз*"
    },
    lead: {
      en: "EightTeens is an FLL Challenge team from Aktau. This season we compete in BIOGLOW with a LEGO robot, Hydrogenix — hydrogel capsules and a robot that delivers them into dry soil — and a lot of Core Values.",
      ru: "EightTeens — команда FLL Challenge из Актау. В сезоне BIOGLOW мы выступаем с LEGO-роботом, проектом Hydrogenix — капсулами гидрогеля и роботом, который раскладывает их в сухую почву, — и командным духом.",
      kk: "EightTeens — Ақтаудан шыққан FLL Challenge командасы. BIOGLOW маусымында біз LEGO роботымен, Hydrogenix жобасымен — гидрогель капсулалары және оларды құрғақ топыраққа салатын робот — және командалық рухпен шығамыз."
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
      { title: { en: "A team of eight", ru: "Команда из восьми", kk: "Сегіз адамдық команда" }, text: { en: "Students of NIS Aktau who love engineering, code and the nature of our region.", ru: "Ученики НИШ Актау, которые любят инженерию, код и природу своего края.", kk: "Инженерияны, кодты және өлкесінің табиғатын жақсы көретін НЗМ Ақтау оқушылары." } },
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
    name: "Hydrogenix",
    lead: {
      en: "Hydrogenix is a hydrogel made of agar, glycerin and corn-leaf waste that holds water in the soil and breaks down naturally. We turn it into capsules of one size and build an ESP32 robot that delivers them into planting holes in the dry soil of Mangystau.",
      ru: "Hydrogenix — гидрогель из агар-агара, глицерина и отходов листьев кукурузы: он держит воду в почве и сам разлагается. Мы делаем из него капсулы одного размера и строим робота на ESP32, который раскладывает их в лунки в сухой почве Мангыстау.",
      kk: "Hydrogenix — агар-агар, глицерин және жүгері жапырағының қалдықтарынан жасалған гидрогель: ол топырақта суды ұстайды және өздігінен ыдырайды. Біз одан бірдей өлшемді капсулалар жасап, оларды Маңғыстаудың құрғақ топырағындағы шұңқырларға салатын ESP32 роботын құрастырамыз."
    },
    parts: [
      { icon: "problem", title: { en: "The problem", ru: "Проблема", kk: "Мәселе" }, text: { en: "Mangystau gets only 130–180 mm of rain a year, and its brown desert soils are poor in humus and often salty. Trees and plants survive only with frequent watering.", ru: "В Мангыстау выпадает всего 130–180 мм осадков в год, а бурые пустынные почвы бедны гумусом и часто засолены. Деревья и растения выживают только при частом поливе.", kk: "Маңғыстауда жылына небәрі 130–180 мм жауын-шашын түседі, ал қоңыр шөлді топырақта қарашірік аз және жиі тұзды. Ағаштар мен өсімдіктер тек жиі суарғанда ғана тіршілік етеді." } },
      { icon: "capsule", title: { en: "Hydrogel capsules", ru: "Капсулы гидрогеля", kk: "Гидрогель капсулалары" }, text: { en: "Dried 16 mm capsules made of agar, glycerin and corn-leaf fibre. In the soil a capsule swells after watering or rain and gives water to the roots for several days. In tests a dry tablet absorbed almost 9 times its own mass.", ru: "Сухие капсулы ⌀16 мм из агар-агара, глицерина и волокон листьев кукурузы. В почве капсула набухает после полива или дождя и несколько дней отдаёт воду корням. В опыте сухая таблетка впитала почти в 9 раз больше своей массы.", kk: "Агар-агар, глицерин және жүгері жапырағы талшықтарынан жасалған ⌀16 мм құрғақ капсулалар. Топырақта капсула суарудан не жаңбырдан кейін ісініп, бірнеше күн бойы тамырға су береді. Тәжірибеде құрғақ таблетка өз массасынан 9 есеге жуық су сіңірді." } },
      { icon: "wifi", title: { en: "Delivery robot", ru: "Робот-носитель", kk: "Тасымалдаушы робот" }, text: { en: "A 3D-printed ESP32 robot with a hopper for about 14 capsules. It is driven from a phone over its own Wi-Fi, stops when commands are lost and drops a capsule through a flap opened by an SG90 servo.", ru: "Робот на ESP32 с корпусом из 3D-принтера и бункером примерно на 14 капсул. Управляется с телефона через свою сеть Wi-Fi, останавливается при потере команд и сбрасывает капсулу через заслонку на сервоприводе SG90.", kk: "Корпусы 3D-принтерде басылған, шамамен 14 капсулаға арналған бункері бар ESP32 роботы. Өз Wi-Fi желісі арқылы телефоннан басқарылады, командалар келмей қалса тоқтайды және капсуланы SG90 сервоприводы ашатын қақпақ арқылы түсіреді." } },
      { icon: "impact", title: { en: "Next: a drone module", ru: "Дальше — модуль для дрона", kk: "Келесі қадам — дронға арналған модуль" }, text: { en: "The same hopper and flap can hang under a drone to treat large areas. For now it is a concept in our 3D model; first we test the capsules in salty water, local soil and drop tests.", ru: "Тот же бункер с заслонкой можно повесить под дрон, чтобы обрабатывать большие участки. Пока это концепт в 3D-модели: сначала проверяем капсулы в солёной воде, местной почве и при падении.", kk: "Сол бункер мен қақпақты үлкен аумақтарды өңдеу үшін дронның астына ілуге болады. Әзірге бұл 3D-модельдегі концепт: алдымен капсулаларды тұзды суда, жергілікті топырақта және құлату арқылы сынаймыз." } }
    ],
    facts: [
      { value: { en: "130–180 mm", ru: "130–180 мм", kk: "130–180 мм" }, label: { en: "of rain a year in Mangystau (Kazhydromet)", ru: "осадков в год в Мангыстау (Казгидромет)", kk: "Маңғыстаудағы жылдық жауын-шашын (Қазгидромет)" } },
      { value: { en: "≈ 8.8×", ru: "≈ 8,8×", kk: "≈ 8,8×" }, label: { en: "water absorbed by a dry gel tablet relative to its mass in 48 h", ru: "столько воды относительно своей массы впитала сухая таблетка геля за 48 ч", kk: "құрғақ гель таблеткасы 48 сағатта өз массасына қатысты сіңірген су" } },
      { value: { en: "≈ 14", ru: "≈ 14", kk: "≈ 14" }, label: { en: "capsules in the robot's hopper; it stops 0.5 s after commands are lost", ru: "капсул в бункере робота; через 0,5 с без команд он останавливается", kk: "робот бункеріндегі капсулалар; командасыз 0,5 с өткенде тоқтайды" } },
      { value: "≈ 24 300 ₸", label: { en: "estimated cost of the prototype", ru: "ориентировочная стоимость прототипа", kk: "прототиптің болжамды құны" } }
    ],
    rubricTitle: { en: "How we work on the project", ru: "Как мы работаем над проектом", kk: "Жобамен қалай жұмыс істейміз" },
    rubric: [
      { title: { en: "Identify", ru: "Identify", kk: "Identify" }, text: { en: "Study the climate and soils of Mangystau with Kazhydromet data and local experts.", ru: "Изучаем климат и почвы Мангыстау: данные Казгидромета, статьи, местные эксперты.", kk: "Маңғыстаудың климаты мен топырағын зерттейміз: Қазгидромет деректері, мақалалар, жергілікті сарапшылар." } },
      { title: { en: "Design", ru: "Design", kk: "Design" }, text: { en: "Build on the Hydrogenix gel research, design capsules, the robot and the drop flap.", ru: "Опираемся на исследование геля Hydrogenix, проектируем капсулы, робота и заслонку.", kk: "Hydrogenix гель зерттеуіне сүйеніп, капсулаларды, роботты және қақпақты жобалаймыз." } },
      { title: { en: "Create", ru: "Create", kk: "Create" }, text: { en: "Cast capsules, print the body, wire the ESP32 and write the phone remote.", ru: "Отливаем капсулы, печатаем корпус, собираем ESP32 и пишем пульт для телефона.", kk: "Капсулаларды құйып, корпусты басып, ESP32-ні жинап, телефон пультін жазамыз." } },
      { title: { en: "Iterate", ru: "Iterate", kk: "Iterate" }, text: { en: "Test capsules in salty water, local soil and drop tests; improve after expert feedback.", ru: "Проверяем капсулы в солёной воде, местной почве и при падении, улучшаем по отзывам экспертов.", kk: "Капсулаларды тұзды суда, жергілікті топырақта және құлату арқылы сынап, сарапшылар пікірімен жақсартамыз." } },
      { title: { en: "Communicate", ru: "Communicate", kk: "Communicate" }, text: { en: "Tell our story to judges, gardeners and the city greening service of Aktau.", ru: "Рассказываем о проекте судьям, садоводам и службе озеленения Актау.", kk: "Жоба туралы төрешілерге, бағбандарға және Ақтаудың көгалдандыру қызметіне айтамыз." } }
    ]
  },
  game: {
    title: { en: "Drive Hydrogenix yourself", ru: "Поуправляй Hydrogenix сам", kk: "Hydrogenix-ті өзің басқар" },
    lead: { en: "A mini-game with our 3D model and a phone-style remote: drive across the dry steppe, stop over the planting holes and drop capsules so seedlings take root.", ru: "Мини-игра с нашей 3D-моделью и пультом как в телефоне: проедь по сухой степи, встань над лункой и сбрось капсулу, чтобы саженец прижился.", kk: "3D-моделіміз бен телефондағыдай пульті бар шағын ойын: құрғақ дала бойымен жүріп, шұңқырдың үстіне тоқта да, көшет тамыр жаю үшін капсула таста." },
    url: "hydrogenix/game.html",
    robotUrl: "hydrogenix/robot.html",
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
    lead: { en: "Built from LEGO Education SPIKE Prime and programmed in Python with Pybricks. Every run is planned in our own app, FLL Route Studio, where a 3D model of this robot built from its photos already stands on the table.", ru: "Собран из LEGO Education SPIKE Prime и запрограммирован на Python (Pybricks). Каждый заезд мы планируем в своём приложении FLL Route Studio: там на столе уже стоит 3D-модель этого робота, собранная по фото.", kk: "LEGO Education SPIKE Prime-нан құрастырылып, Python (Pybricks) тілінде бағдарламаланған. Әр жүрісті өз қосымшамыз FLL Route Studio-да жоспарлаймыз: онда үстелде осы роботтың фото бойынша жасалған 3D-моделі тұр." },
    specs: [
      { k: { en: "Hub", ru: "Хаб", kk: "Хаб" }, v: { en: "SPIKE Prime", ru: "SPIKE Prime", kk: "SPIKE Prime" } },
      { k: { en: "Drive", ru: "Привод", kk: "Жетек" }, v: { en: "2 × large motor", ru: "2 × большой мотор", kk: "2 × үлкен мотор" } },
      { k: { en: "Attachments", ru: "Насадки", kk: "Қондырғылар" }, v: { en: "2 × medium motor, quick swap", ru: "2 × средний мотор, быстрая смена", kk: "2 × орта мотор, жылдам ауыстыру" } },
      { k: { en: "Sensors", ru: "Датчики", kk: "Датчиктер" }, v: { en: "Gyro + 2 colour sensors", ru: "Гироскоп + 2 датчика цвета", kk: "Гироскоп + 2 түс датчигі" } },
      { k: { en: "Code", ru: "Код", kk: "Код" }, v: { en: "Python · Pybricks", ru: "Python · Pybricks", kk: "Python · Pybricks" } },
      { k: { en: "Size", ru: "Размер", kk: "Өлшемі" }, v: { en: "≈ 160 × 180 × 95 mm", ru: "≈ 160 × 180 × 95 мм", kk: "≈ 160 × 180 × 95 мм" } },
      { k: { en: "Wheels", ru: "Колёса", kk: "Дөңгелектер" }, v: { en: "62.4 × 20 mm, track ≈ 144 mm", ru: "62,4 × 20 мм, колея ≈ 144 мм", kk: "62,4 × 20 мм, жол ені ≈ 144 мм" } },
      { k: { en: "Runs", ru: "Заезды", kk: "Жүрістер" }, v: { en: "6 runs in 2:30", ru: "6 заездов за 2:30", kk: "2:30 ішінде 6 жүріс" } }
    ],
    best: "300",
    bestLabel: { en: "our max Robot Game score", ru: "максимум очков по роботу", kk: "робот бойынша ең жоғары ұпай" },
    photo: "images/robot-top.jpg"
  },
  season: {
    title: { en: "Season 2026–2027", ru: "Сезон 2026–2027", kk: "2026–2027 маусымы" },
    note: { en: "Dates are local (Aktau, UTC+5).", ru: "Даты по местному времени (Актау, UTC+5).", kk: "Күндер жергілікті уақыт бойынша (Ақтау, UTC+5)." },
    events: [
      { id: "scrimmage", date: "2026-10-16", end: "", time: "10:00", name: { en: "Mangystau Scrimmage", ru: "Скримидж Мангистау", kk: "Маңғыстау скримиджі" }, place: { en: "Aktau", ru: "Актау", kk: "Ақтау" }, result: { en: "", ru: "", kk: "" }, schedule: null },
      { id: "regional", date: "2026-12-05", end: "2026-12-06", time: "09:00", name: { en: "Mangystau Regional", ru: "Региональный этап Мангистау", kk: "Маңғыстау облыстық кезеңі" }, place: { en: "Aktau", ru: "Актау", kk: "Ақтау" }, result: { en: "", ru: "", kk: "" }, schedule: { url: "docs/mangystau-regional-2026.pdf", name: "Mangystau FIRST Regional 2026 — расписание.pdf" },
        mine: { pit: "6", team: "8Teens", items: [
          { date: "2026-12-05", from: "09:00", to: "10:00", what: { en: "Registration and pit setup · pit 6", ru: "Регистрация и подготовка пита · пит №6", kk: "Тіркеу және питті дайындау · №6 пит" }, where: { en: "", ru: "", kk: "" } },
          { date: "2026-12-05", from: "10:00", to: "11:00", what: { en: "Opening ceremony", ru: "Открытие", kk: "Ашылу салтанаты" }, where: { en: "", ru: "", kk: "" } },
          { date: "2026-12-05", from: "11:20", to: "11:30", what: { en: "Practice match", ru: "Тренировочный матч", kk: "Дайындық матчы" }, where: { en: "Table 3", ru: "Поле 3", kk: "3-алаң" } },
          { date: "2026-12-05", from: "14:10", to: "14:20", what: { en: "Official match 1", ru: "1-й официальный матч", kk: "1-ресми матч" }, where: { en: "Table 4", ru: "Поле 4", kk: "4-алаң" } },
          { date: "2026-12-05", from: "16:00", to: "16:40", what: { en: "Judging: innovation project", ru: "Судейство: защита проекта", kk: "Төрешілер: жоба қорғау" }, where: { en: "Room 2", ru: "Комната 2", kk: "2-бөлме" } },
          { date: "2026-12-06", from: "11:50", to: "12:00", what: { en: "Official match 2", ru: "2-й официальный матч", kk: "2-ресми матч" }, where: { en: "Table 2", ru: "Поле 2", kk: "2-алаң" } },
          { date: "2026-12-06", from: "14:40", to: "14:50", what: { en: "Official match 3", ru: "3-й официальный матч", kk: "3-ресми матч" }, where: { en: "Table 1", ru: "Поле 1", kk: "1-алаң" } },
          { date: "2026-12-06", from: "17:00", to: "", what: { en: "Awards and closing ceremony", ru: "Награждение и закрытие", kk: "Марапаттау және жабылу" }, where: { en: "", ru: "", kk: "" } }
        ] } },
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
      { id: "hydrogenix-3d", cat: "model", digital: true, price: 3000, img: "", name: { en: "Hydrogenix 3D model", ru: "3D-модель Hydrogenix", kk: "Hydrogenix 3D-моделі" }, desc: { en: "GLB of our capsule delivery robot and the drone drop module.", ru: "GLB нашего робота-носителя капсул и модуля сброса для дрона.", kk: "Капсула тасымалдаушы роботымыз бен дронға арналған модульдің GLB файлы." }, file: null },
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
    { src: "images/robot-top.jpg", caption: { en: "Our SPIKE Prime robot, top view", ru: "Наш робот на SPIKE Prime, вид сверху", kk: "SPIKE Prime роботымыз, үстінен көрінісі" } },
    { src: "images/robot-bottom.jpg", caption: { en: "Bottom view: drive and attachment gears", ru: "Вид снизу: привод и механизмы насадок", kk: "Астынан көрінісі: жетек және қондырғы механизмдері" } },
    { src: "images/robot-side.jpg", caption: { en: "Side view", ru: "Вид сбоку", kk: "Бүйірінен көрінісі" } },
    { src: "images/hydrogenix-3d.jpg", caption: { en: "Hydrogenix delivery robot, 3D model", ru: "Робот-носитель Hydrogenix, 3D-модель", kk: "Hydrogenix тасымалдаушы роботы, 3D-модель" } },
    { src: "images/hydrogenix-gel.jpg", caption: { en: "Hydrogenix gel (photo from the original research by K. Zhapparov and N. Zhetpisbay)", ru: "Гель Hydrogenix (фото из исследования Қ. Жаппарова и Н. Жетпісбая)", kk: "Hydrogenix гелі (Қ. Жаппаров пен Н. Жетпісбайдың зерттеуінен фото)" } },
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
    en: ["FLL has three parts: Robot Game, Innovation Project and Robot Design. Core Values are in all of them.", "A Robot Game match lasts 2 minutes 30 seconds.", "Mangystau gets only 130–180 mm of rain a year — one of the driest regions of Kazakhstan.", "We plan every run in 3D before we touch the robot.", "Gracious Professionalism: compete hard, but help other teams."],
    ru: ["В FLL три части: Robot Game, инновационный проект и дизайн робота. Core Values есть во всех.", "Матч Robot Game длится 2 минуты 30 секунд.", "В Мангыстау выпадает всего 130–180 мм осадков в год — это один из самых сухих регионов Казахстана.", "Каждый заезд мы сначала планируем в 3D.", "Gracious Professionalism: соревнуйся честно и помогай другим командам."],
    kk: ["FLL үш бөліктен тұрады: Robot Game, инновациялық жоба және робот дизайны. Core Values барлығында бар.", "Robot Game матчы 2 минут 30 секундқа созылады.", "Маңғыстауда жылына небәрі 130–180 мм жауын-шашын түседі — бұл Қазақстанның ең құрғақ өңірлерінің бірі.", "Әр жүрісті алдымен 3D-де жоспарлаймыз.", "Gracious Professionalism: адал жарыс, басқа командаларға көмектес."]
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
