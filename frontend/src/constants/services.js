export const SERVICE_CATEGORIES = [
  { id: "all", label: { uz: "Barcha xizmatlar", ru: "Все услуги", en: "All Services" } },
  { id: "therapy", label: { uz: "Davolash va restavratsiya", ru: "Лечение и реставрация", en: "Therapy & Restoration" } },
  { id: "surgery", label: { uz: "Implantatsiya", ru: "Имплантация", en: "Implantology" } },
  { id: "ortho", label: { uz: "Breketlar", ru: "Брекеты", en: "Orthodontics" } },
  { id: "prosthetics", label: { uz: "Protezlash", ru: "Протезирование", en: "Crowns & Bridges" } },
  { id: "aesthetics", label: { uz: "Estetika va gigiyena", ru: "Эстетика и гигиена", en: "Veneers & Hygiene" } },
];

export const SERVICES = [
  {
    slug: "implantatsiya",
    bookingId: "implantatsiya",
    category: "surgery",
    schemaProcedureType: "SurgicalProcedure",
    imageKey: "implant",
    posterKeys: ["implant3d", "warrantyContract"],
    iconName: "implant",
    badge: { uz: "Rentgen bilan rejalashtirish", ru: "Планирование по снимку", en: "X-ray planned" },
    stickerLabel: "Implant",
    title: {
      uz: "Tish implantatsiyasi",
      ru: "Имплантация зубов",
      en: "Dental Implantology",
    },
    shortDesc: {
      uz: "Yo'qolgan tish o'rniga implant: avval rentgenda joy va o'lcham aniqlanadi, so'ng o'rnatiladi va natija snimkada tekshiriladi.",
      ru: "Имплант вместо утраченного зуба: сначала по снимку подбираем место и размер, затем устанавливаем и проверяем результат на снимке.",
      en: "An implant to replace a lost tooth: we plan position and size on an X-ray, place it, then confirm the result on a control X-ray.",
    },
    overview: {
      uz: "Aura Smile klinikasida implant o'rnatishdan avval Eighteeth NanoPix RVG raqamli radiografiya va klinik ko'rik orqali suyak tuzilishi va implant o'rni aniqlik bilan baholanadi. Implant o'rnatilgach sifat nazorati rentgen tasviri bilan tasdiqlanadi va gigiyenist har 6 oyda kuzatuv olib boradi.",
      ru: "Перед установкой импланта в Aura Smile проводится клинический осмотр и цифровая визиография Eighteeth NanoPix RVG для точного выбора размера. Положение импланта проверяется контрольным снимком, а гигиенист каждые 6 месяцев следит за здоровьем дёсен.",
      en: "Before placing an implant at Aura Smile, clinical assessment and Eighteeth NanoPix RVG digital radiography measure placement dimensions precisely. Control radiographs confirm seating, and hygienist checkups every 6 months protect the restoration.",
    },
    duration: { uz: "45–90 daq (1-bosqich)", ru: "45–90 мин (1 этап)", en: "45–90 min (Stage 1)" },
    anesthesia: { uz: "Og'riqsiz mahalliy anesteziya", ru: "Безболезненная анестезия", en: "Painless local anesthesia" },
    warrantyNote: { uz: "Yuridik shartnoma kafolati + 6 oylik gigiyena", ru: "Договорная гарантия + гигиена раз в 6 мес.", en: "Written contract warranty + 6-mo hygiene" },
    protocols: [
      {
        title: { uz: "1. Diagnostika va aniq rejalashtirish", ru: "1. Диагностика и выбор импланта", en: "1. Digital Evaluation & Sizing" },
        desc: {
          uz: "Eighteeth NanoPix RVG tasvirlari va klinik o'lchov asosida bemorga mos implant turi hamda o'lchami tanlanadi.",
          ru: "По клиническим замерам и снимкам подбирается оптимальная система и размер имплантата.",
          en: "Exact implant length and diameter selected from clinical measurements and digital radiography.",
        },
      },
      {
        title: { uz: "2. Atravmatik o'rnatish va rentgen nazorati", ru: "2. Установка и рентген-контроль", en: "2. Guided Placement & X-ray Check" },
        desc: {
          uz: "Steril sharoitda o'rnatiladi va jarayon sifati raqamli rentgen tasviri orqali tekshiriladi.",
          ru: "Установка в стерильном пакете с обязательным контрольным рентген-снимком.",
          en: "Sterile placement immediately verified by digital radiograph.",
        },
      },
      {
        title: { uz: "3. 6 oylik gigiyenist kuzatuvi", ru: "3. Контроль гигиениста каждые 6 месяцев", en: "3. Every-6-Month Hygienist Care" },
        desc: {
          uz: "Implant atrofidagi to'qimalarni karash va mikroblardan himoyalash uchun muntazam professional tozalash olib boriladi.",
          ru: "Регулярная гигиена защищает ткани вокруг импланта от налёта и микробов.",
          en: "Scheduled hygienist visits protect surrounding bone and soft tissue from biofilm.",
        },
      },
    ],
    indications: [
      { uz: "Bitta yoki bir nechta tish yo'qolishi", ru: "Отсутствие одного или нескольких зубов", en: "Single or multiple missing teeth" },
      { uz: "Qo'shni sog'lom tishlarni charxlamasdan tiklash istagi", ru: "Желание не обтачивать здоровые соседние зубы", en: "Desire to avoid grinding healthy adjacent teeth" },
      { uz: "Olib qo'yiladigan protezlardan voz kechish", ru: "Отказ от съёмных протезов", en: "Replacing loose removable dentures" },
      { uz: "Chaynash funksiyasi va yuz simmetriyasini saqlash", ru: "Восстановление полноценного жевания", en: "Restoring natural bite force & facial support" },
    ],
    faqs: [
      {
        question: { uz: "Implant o'rnatish og'riqlimi?", ru: "Больно ли устанавливать имплант?", en: "Is dental implant placement painful?" },
        answer: {
          uz: "Zamonaviy anesteziya ostida muolaja mutlaqo og'riqsiz kechadi va suyak to'qimasida asab tolalari bo'lmagani sababli bemor bosimni minimal sezadi.",
          ru: "Под современной местной анестезией процедура полностью безболезненна.",
          en: "With modern local anesthesia, placement is completely comfortable and painless.",
        },
      },
      {
        question: { uz: "Implant uzoq yillar xizmat qilishi uchun nima zarur?", ru: "Что нужно для долгой службы импланта?", en: "How do I maintain my implant long-term?" },
        answer: {
          uz: "Shifokor tavsiyasiga ko'ra har 6 oyda professional gigiyena ko'rigidan o'tish implant atrofidagi milk va suyakni karashdan himoya qiladi.",
          ru: "Профессиональная гигиена каждые 6 месяцев сохраняет здоровье дёсен и кости вокруг импланта.",
          en: "Professional hygiene cleanings every 6 months keep tissues around the implant healthy.",
        },
      },
    ],
  },
  {
    slug: "breketlar",
    bookingId: "breketlar",
    category: "ortho",
    schemaProcedureType: "TherapeuticProcedure",
    imageKey: "braces",
    posterKeys: ["bracesDiagnostics", "bracesProgress", "warrantyContract"],
    iconName: "braces",
    badge: { uz: "Raqamli reja", ru: "Цифровой план", en: "Digital plan" },
    stickerLabel: "Breket",
    title: {
      uz: "Breketlar — tish qatori va jag'ni to'g'irlash",
      ru: "Брекеты — исправление прикуса",
      en: "Braces & Orthodontics",
    },
    shortDesc: {
      uz: "Qiyshiq tishlar va noto'g'ri prikusni breket yoki elaynerlar bilan to'g'irlash. Davolash muddati va natija oldindan raqamli tahlilda ko'rsatiladi.",
      ru: "Исправление кривых зубов и прикуса брекетами или элайнерами. Сроки и результат заранее показываем по цифровому расчёту.",
      en: "Straightening crooked teeth and bite with braces or aligners. Timeline and result are shown upfront from a digital analysis.",
    },
    overview: {
      uz: "Taxminiy yoki noto'g'ri o'rnatilgan breketlar teskari natija va ovoragarchilikka olib keladi. Ortodont mutaxassisimiz Dr. Abrorbek Usarov protokolida avval WebCeph tizimida jag' burchaklari o'lchanadi, har bir breket 4.5 mm / 4.0 mm kalibr bilan joylashtiriladi, tortish kuchi dinamometr bilan o'lchanadi va 2–3 oylik dinamika fotohisobotda nazorat qilinadi.",
      ru: "Установка брекетов без расчётов затягивает сроки лечения. По клиническому протоколу Dr. Abrorbek Usarov сначала проводится цефалометрия WebCeph, фиксация калибром 4.5 / 4.0 мм и контроль силы динамометром с фотофиксацией прогресса каждые 2–3 месяца.",
      en: "Guesswork bracket placement leads to delays and relapse. Following Dr. Abrorbek Usarov's structured protocol, our team starts with WebCeph skeletal tracing, seats brackets with 4.5mm/4.0mm gauges, verifies traction with a dynamometer, and tracks 2–3 month milestones.",
    },
    duration: { uz: "45–60 daq (o'rnatish)", ru: "45–60 мин (фиксация)", en: "45–60 min (bonding)" },
    anesthesia: { uz: "Og'riqsiz (anesteziya talab qilmaydi)", ru: "Без боли и анестезии", en: "No anesthesia needed" },
    warrantyNote: { uz: "WebCeph raqamli reja + muntazam aktivatsiya", ru: "Цифровой план WebCeph + контроль силы", en: "WebCeph plan + measured activations" },
    protocols: [
      {
        title: { uz: "1. WebCeph tsefalometrik tahlil", ru: "1. Расчёт в системе WebCeph", en: "1. WebCeph Tracing" },
        desc: {
          uz: "Jag'lararo burchak, ildiz yo'nalishi va yumshoq to'qima profili kompyuterda tahlil qilinadi.",
          ru: "Точный расчёт углов челюсти, наклона зубов и профиля лица.",
          en: "Computerized skeletal, dental, and facial profile angle measurement.",
        },
      },
      {
        title: { uz: "2. 4.5 mm / 4.0 mm kalibr bilan joylashtirish", ru: "2. Калиброванная фиксация 4.5 / 4.0 мм", en: "2. 4.5mm/4.0mm Gauge Bonding" },
        desc: {
          uz: "Har bir tishga maxsus millimetrik o'lchagich orqali aniq balandlikda breket qo'yiladi.",
          ru: "Каждый брекет фиксируется по точному миллиметровому калибру без перекосов.",
          en: "Each bracket height is measured precisely with intraoral positioning gauges.",
        },
      },
      {
        title: { uz: "3. Dinamometr orqali kuch o'lchovi", ru: "3. Контроль тяги динамометром", en: "3. Dynamometer Force Check" },
        desc: {
          uz: "Haddan tashqari bosim ildizga zarar bermasligi uchun tortish kuchi dinamometr bilan o'lchanadi.",
          ru: "Измерение силы дуги и эластиков динамометром защищает корни зубов.",
          en: "Measured elastic and archwire tension prevents root overload.",
        },
      },
    ],
    indications: [
      { uz: "Qiyshiq yoki zich joylashgan tishlar", ru: "Скученность или искривление зубов", en: "Crowded or rotated teeth" },
      { uz: "Tishlar orasidagi ochiq bo'shliqlar (diastema, trema)", ru: "Щели и промежутки между зубами", en: "Gaps and spacing issues" },
      { uz: "Noto'g'ri prikus (yuqori yoki pastki jag' chiqishi)", ru: "Нарушения прикуса (глубокий, дистальный, открытый)", en: "Overbite, underbite, or crossbite" },
      { uz: "Bo'g'im chirsillashi va chaynash yukining noto'g'ri taqsimlanishi", ru: "Щелчки в суставе ВНЧС и перегрузка зубов", en: "Uneven bite load & TMJ strain" },
    ],
    faqs: [
      {
        question: { uz: "Breket qo'yishdan oldin rentgen va hisob-kitob shartmi?", ru: "Обязательны ли снимки и расчёты до брекетов?", en: "Are X-rays and WebCeph tracing mandatory before braces?" },
        answer: {
          uz: "Ha. Maxsus tahlillarsiz boshlangan davolash muddatni cho'zib, tish qatori va bo'g'imga salbiy ta'sir ko'rsatishi mumkin.",
          ru: "Да, без точной диагностики невозможно прогнозировать безопасное движение зубов.",
          en: "Yes. Moving teeth without cephalometric diagnostics risks root overload and unstable results.",
        },
      },
    ],
  },
  {
    slug: "tish-davolash",
    bookingId: "tish-davolash",
    category: "therapy",
    schemaProcedureType: "TherapeuticProcedure",
    imageKey: "therapy",
    posterKeys: ["endoKofferdam", "endoActivator", "qualityLoupes"],
    iconName: "therapy",
    badge: { uz: "Og'riqsiz davolash", ru: "Лечение без боли", en: "Painless treatment" },
    stickerLabel: "Davolash",
    title: {
      uz: "Tish davolash va endodontiya",
      ru: "Лечение зубов и каналов",
      en: "Cavity & Root Canal Therapy",
    },
    shortDesc: {
      uz: "Karies va tish nervini (kanal) og'riqsiz davolash. Tish so'lakdan ajratiladi, kanallar to'liq tozalanadi — tish qayta og'rimaydi.",
      ru: "Безболезненное лечение кариеса и каналов. Зуб изолируется от слюны, каналы очищаются полностью — зуб не заболит снова.",
      en: "Painless treatment of decay and root canals. The tooth is isolated from saliva and canals are fully cleaned so it won't hurt again.",
    },
    overview: {
      uz: "Tish kanallarini sifatli davolashda so'lak va bakteriyalardan ajratish uchun Kofferdam izolyatsiyasi qo'llaniladi — bu tomoq va nafas yo'llarini ham dori-asboblardan himoya qiladi. Ildiz uzunligi maxsus elektron apparatda o'lchanib, mexanik-kimyoviy ishlov beriladi, dorilar Aktivator orqali faollashtiriladi va natija Eighteeth rentgeni bilan tasdiqlanadi.",
      ru: "При лечении и перелечивании каналов используется изоляция коффердамом для защиты от слюны и травм слизистой. Длина корня измеряется апекслокатором, растворы усиливаются ультразвуковым активатором, а пломбировка каналов проверяется контрольным рентгеном.",
      en: "Root canal therapy starts with Kofferdam rubber-dam isolation so zero saliva enters sterile canals and airways stay protected. Canal length is measured electronically before ultrasonic Aktivator irrigation and X-ray obturation verification.",
    },
    duration: { uz: "45–75 daq", ru: "45–75 мин", en: "45–75 min" },
    anesthesia: { uz: "Komfort mahalliy anesteziya", ru: "Комфортная анестезия", en: "Painless local numbing" },
    warrantyNote: { uz: "Kofferdam + Aktivator + rentgen nazorat", ru: "Коффердам + активатор + рентген", en: "Kofferdam + Aktivator + X-ray" },
    protocols: [
      {
        title: { uz: "1. Kofferdam izolyatsiya va steril paket", ru: "1. Коффердам и стерильный набор", en: "1. Kofferdam & Sterile Pack" },
        desc: {
          uz: "Tish og'iz bo'shlig'i va so'lakdan to'liq ajratiladi; har bemorga shaxsiy steril asboblar paketi ochiladi.",
          ru: "Зуб надёжно изолируется коффердамом, исключая попадание слюны и инфекций в канал.",
          en: "Latex/nitrile barrier isolates the tooth from saliva and protects the airway during irrigation.",
        },
      },
      {
        title: { uz: "2. Kanal o'lchovi, Karies indikator va Aktivator", ru: "2. Апекслокатор, индикатор и активатор", en: "2. Electronic Sizing & Aktivator" },
        desc: {
          uz: "Yashirin karies bo'yoq va 3.5x lupada tozalanadi; ildiz kanali uzunligi apparatda o'lchanib Aktivator bilan chuqur yuviladi.",
          ru: "Очистка кариес-индикатором под оптикой 3.5x и глубокая активация дезинфекции в каналах.",
          en: "Caries-indicator cleanup under 3.5x loupes paired with apex-located ultrasonic canal activation.",
        },
      },
      {
        title: { uz: "3. Germetik to'ldirish va rentgen nazorati", ru: "3. Герметичная обтурация и рентген", en: "3. Sealed Fill & X-ray Audit" },
        desc: {
          uz: "Oldingi bo'sh qolgan kanallar ham qayta ochilib sifatli to'ldiriladi va Eighteeth raqamli rentgenida tekshiriladi.",
          ru: "Проверка плотного заполнения каналов до верхушки корня на визиографе с сохранением фотоотчёта.",
          en: "Digital X-ray verifies full apical seal and archives the result in the patient's clinical chart.",
        },
      },
    ],
    indications: [
      { uz: "Yuzaki, o'rta va chuqur karies", ru: "Поверхностный, средний и глубокий кариес", en: "Early to deep tooth decay" },
      { uz: "O'tkir tungi tish og'rig'i (pulpit, periodontit)", ru: "Острая ночная боль, пульпит, периодонтит", en: "Acute toothache, pulpitis, apical infection" },
      { uz: "Eski plomba ostidagi ikkilamchi karies", ru: "Вторичный кариес под старой пломбой", en: "Decay beneath aging fillings" },
      { uz: "Ildiz kanallarini qayta davolash", ru: "Перелечивание корневых каналов", en: "Root canal retreatment" },
    ],
    faqs: [
      {
        question: { uz: "Nima uchun oddiy ko'z bilan tozalash yetarli emas?", ru: "Зачем нужен кариес-индикатор и бинокуляры?", en: "Why use caries indicator dye and loupes?" },
        answer: {
          uz: "Zararlangan dentin ko'pincha sog'lom to'qima bilan bir xil rangda bo'ladi. Karies indikator va 3.5x lupa bakteriyali sohani to'liq ajratib, ikkilamchi karies xavfini yo'qotadi.",
          ru: "Индикатор показывает микроскопический распад эмали и дентина, чтобы кариес не вернулся под пломбой.",
          en: "Infected dentin can look normal to the naked eye. Dye + 3.5x magnification ensures 100% clean removal.",
        },
      },
    ],
  },
  {
    slug: "restavratsiya-plomba",
    bookingId: "restavratsiya-plomba",
    category: "therapy",
    schemaProcedureType: "TherapeuticProcedure",
    imageKey: "restoration",
    posterKeys: ["databaseRestoration", "qualityLoupes"],
    iconName: "restoration",
    badge: { uz: "Tabiiy shakl", ru: "Естественная форма", en: "Natural shape" },
    stickerLabel: "Plomba",
    title: {
      uz: "Tish restavratsiyasi va badiiy plomba",
      ru: "Художественная реставрация зубов",
      en: "Anatomical Restoration & Fillings",
    },
    shortDesc: {
      uz: "Plomba tishning tabiiy shakli va rangida qo'yiladi: ovqat tiqilmaydi, chaynash qulay, plomba ko'rinmaydi.",
      ru: "Пломба повторяет естественную форму и цвет зуба: еда не застревает, жевать удобно, пломбу не видно.",
      en: "Fillings that match the tooth's natural shape and colour: no food trapping, comfortable chewing, invisible result.",
    },
    overview: {
      uz: "Talabga javob bermaydigan oddiy tekis plombada chaynash do'mboqlari shakllanmaydi, tishlar orasida bo'shliq qolib ovqat tiqiladi, qayta chirish va prikus muammolari yuzaga keladi. Aura Smile shifokorlari badiiy restavratsiyada tishning tabiiy do'mboqchalarini, rangi va zich kontaktini tiklaydi hamda natijani elektron bemor kartasida foto hisobot bilan saqlaydi.",
      ru: "Обычная плоская пломба не участвует полноценно в жевании: между зубами застревает пища и начинается новый кариес. В Aura Smile проводится анатомическая реставрация с воссозданием естественных бугров, точного прилегания и цифровой фотофиксацией.",
      en: "Flat, shapeless fillings reduce chewing efficiency and leave open food traps that cause recurrent decay and jaw strain. Our clinicians sculpt natural chewing cusps, lifelike translucency, and tight contacts—archived with digital clinical photos.",
    },
    duration: { uz: "50–75 daq", ru: "50–75 мин", en: "50–75 min" },
    anesthesia: { uz: "Og'riqsiz mahalliy anesteziya", ru: "Безболезненная анестезия", en: "Local comfort numbing" },
    warrantyNote: { uz: "Raqamli foto hisobot + shartnoma kafolati", ru: "Фотопротокол этапа + договор", en: "Photo archive + written warranty" },
    protocols: [
      {
        title: { uz: "1. To'liq izolyatsiya va tozalash", ru: "1. Изоляция и очистка по индикатору", en: "1. Isolation & Clean Prep" },
        desc: {
          uz: "Namlikdan himoyalash (koferdam) va karies indikator yordamida uzoq umrli adgeziya ta'minlanadi.",
          ru: "Изоляция коффердамом обеспечивает идеальное сцепление композита.",
          en: "Moisture isolation ensures high-strength bonding to enamel and dentin.",
        },
      },
      {
        title: { uz: "2. Chaynash do'mboqlari va kontakt qurish", ru: "2. Воссоздание бугров и контактов", en: "2. Cusp & Contact Sculpting" },
        desc: {
          uz: "Har bir chaynash yuzasi tabiiy tish shakliga mos qatlam-qatlam modellangan holda tiklanadi.",
          ru: "Послойное моделирование жевательной анатомии восстанавливает силу прикуса.",
          en: "Layered nano-hybrid composite rebuilds natural ridges, grooves, and interdental contacts.",
        },
      },
      {
        title: { uz: "3. Prikus tekshiruvi va jilolash", ru: "3. Проверка прикуса и полировка", en: "3. Bite Calibration & Gloss Polish" },
        desc: {
          uz: "Yaltiroq silliqlash tufayli plomba chegarasi sezilmaydi va rang o'zgarishiga chidamli bo'ladi.",
          ru: "Зеркальная полировка предотвращает потемнение и налёт на границе пломбы.",
          en: "Multi-stage polishing creates a stain-resistant enamel-like finish.",
        },
      },
    ],
    indications: [
      { uz: "Yassi va ovqat tiqiladigan eski plombalarni almashtirish", ru: "Замена старых плоских и негерметичных пломб", en: "Replacing flat or leaking fillings" },
      { uz: "Oldingi va chaynash tishlari yemirilishi / sinishi", ru: "Сколы и стираемость передних и жевательных зубов", en: "Chipped or worn front & back teeth" },
      { uz: "Tishlar orasidagi zich kontaktni tiklash", ru: "Устранение застревания пищи между зубами", en: "Closing food-trapping gaps between teeth" },
      { uz: "Tabiiy rang va emal shaffofligini qaytarish", ru: "Эстетическое восстановление оттенка и формы", en: "Restoring natural tooth shade & luster" },
    ],
    faqs: [
      {
        question: { uz: "Restavratsiya necha yil xizmat qiladi?", ru: "Сколько служит художественная реставрация?", en: "How long does an anatomical composite restoration last?" },
        answer: {
          uz: "To'g'ri izolyatsiya, karies indikator nazorati va 6 oylik professional jilolash bilan anatomik restavratsiyalar ko'p yillar davomida rangini va shaklini saqlaydi.",
          ru: "При соблюдении технологии и регулярной полировке раз в 6 месяцев реставрация служит долгие годы без потемнения.",
          en: "With proper isolation and 6-month polishing checkups, anatomical restorations retain form and shade for many years.",
        },
      },
    ],
  },
  {
    slug: "metalkeramika-sirkon",
    bookingId: "metalkeramika-sirkon",
    category: "prosthetics",
    schemaProcedureType: "TherapeuticProcedure",
    imageKey: "crowns",
    posterKeys: ["crownFit", "zirconiaMetal", "bridgePrep"],
    iconName: "crowns",
    badge: { uz: "Sirkon va metalkeramika", ru: "Цирконий и металлокерамика", en: "Zirconia & metal-ceramic" },
    stickerLabel: "Toj",
    title: {
      uz: "Metalkeramika va sirkon tishlar",
      ru: "Металлокерамика и циркониевые коронки",
      en: "Metal-Ceramic & Zirconia Crowns",
    },
    shortDesc: {
      uz: "Ko'p yemirilgan yoki yo'q tishlarni toj va ko'priklar bilan tiklash. Tish minimal charxlanadi, toj milkka zich o'tiradi.",
      ru: "Восстановление сильно разрушенных или отсутствующих зубов коронками и мостами. Минимальная обточка, коронка плотно прилегает к десне.",
      en: "Restoring badly damaged or missing teeth with crowns and bridges. Minimal reduction and a tight fit at the gum line.",
    },
    overview: {
      uz: "Aura Smile protezlash protokolida toj tishning minimal (0.5 mm chamfer) charxlanishi uchun silikon indeksi qo'llaniladi, VITA shkalasida rang tanlanadi va vaqtinchalik qoplama qo'yiladi. Toj cheti 20 µm aniqlikda milkni ezmasdan o'rnatiladi — bu qon aylanishi buzilishi, milk ko'karishi va yomon hidning oldini oladi. Bemor xohishiga ko'ra Metalkeramika yoki Dioksidsirkon tanlanadi.",
      ru: "В Aura Smile применяется силиконовый индекс для минимального препарирования (0.5 мм), подбор оттенка по шкале VITA и установка временных коронок. Прилегание с точностью до 20 мкм защищает десну от давления, посинения и запаха. Доступны металлокерамика, диоксид циркония, литые и стекловолоконные штифты.",
      en: "Our prosthetic workflow uses silicone depth guides (0.5mm minimal chamfer), VITA shade matching, and protective temporary crowns. Margins seat to 20 µm accuracy without crushing gingival circulation—preventing dark gums, bleeding, and odor—using metal-ceramic or biocompatible zirconia.",
    },
    duration: { uz: "2–3 tashrif (vaqtinchalik toj bilan)", ru: "2–3 визита (с временной коронкой)", en: "2–3 visits (with temporaries)" },
    anesthesia: { uz: "Komfort anesteziya", ru: "Местная анестезия", en: "Local comfort numbing" },
    warrantyNote: { uz: "Silikon indeksi + vaqtinchalik himoya toji", ru: "Силиконовый индекс + защита временной коронкой", en: "Minimal prep + temporary shield" },
    protocols: [
      {
        title: { uz: "1. Shtift tanlovi va tish asosini mustahkamlash", ru: "1. Укрепление корня (штифт / вкладка)", en: "1. Core Buildup (Cast or Fiber Post)" },
        desc: {
          uz: "Yemirilgan tish holatiga qarab steklovolokon shtift yoki individual quyma shtift yordamida mustahkam asos quriladi.",
          ru: "При сильном разрушении устанавливается стекловолоконный штифт или литая культевая вкладка.",
          en: "Severely broken teeth are reinforced with esthetic fiberglass posts or custom cast metal core inlays.",
        },
      },
      {
        title: { uz: "2. Silikon indeksi bilan avaylab charxlash + vaqtinchalik toj", ru: "2. Обточка по индексу и временная коронка", en: "2. Silicone-Indexed Prep & Temporary" },
        desc: {
          uz: "Ortiqcha to'qima yo'qotilmaydi va doimiy toj tayyor bo'lguncha bemor qulay vaqtinchalik toj kiyib yuradi.",
          ru: "Удаляется строго минимальный слой, а временные коронки защищают зубы до сдачи постоянных.",
          en: "Silicone thickness guides protect tooth vitality while temporary crowns preserve speech and comfort.",
        },
      },
      {
        title: { uz: "3. Milk va ikkilamchi kariesdan himoyalangan o'rnatish", ru: "3. Щадящее прилегание к десне", en: "3. Gum-Safe Precision Margin" },
        desc: {
          uz: "Aniq chet germetikligi milk yallig'lanishining hamda toj ostidan qayta karies tushishining oldini oladi.",
          ru: "Плотное прилегание защищает зуб от вторичного кариеса и сохраняет здоровье дёсен.",
          en: "Sealed marginal fit avoids gum recession, bleeding, and secondary decay.",
        },
      },
    ],
    indications: [
      { uz: "Katta qismi yemirilgan yoki ildiz davolangan tishni himoyalash", ru: "Защита сильно разрушенных и депульпированных зубов", en: "Protecting root-canal-treated or broken teeth" },
      { uz: "Yo'qolgan tish o'rnini ko'priksimon protez bilan tiklash", ru: "Восстановление отсутствующих зубов мостовидным протезом", en: "Replacing missing teeth with fixed bridges" },
      { uz: "Eski, milkni qoraytirgan metalkeramikani sirkonga almashtirish", ru: "Замена старых коронок с тёмной каймой на цирконий", en: "Upgrading old PFM crowns to translucent zirconia" },
      { uz: "Allergiyasiz va tabiiy nur o'tkazuvchi estetika istagi", ru: "Биосовместимость и естественная светопроницаемость", en: "Metal-free aesthetics & biocompatibility" },
    ],
    faqs: [
      {
        question: { uz: "Sirkon tish metalkeramikadan nimasi bilan ustun?", ru: "Чем цирконий лучше металлокерамики?", en: "How does zirconia differ from metal-ceramic?" },
        answer: {
          uz: "Sirkon dioksid tarkibida metall karkas yo'q — u tabiiy tish kabi yorug'lik o'tkazadi, milk chetida kulrang hoshiya hosil qilmaydi va yanada yupqa, mustahkam tayyorlanadi.",
          ru: "Диоксид циркония не имеет металлического каркаса: пропускает свет как натуральная эмаль и не окрашивает край десны.",
          en: "Zirconia contains zero dark metal core—it transmits light naturally like enamel and never leaves a dark gumline.",
        },
      },
    ],
  },
  {
    slug: "vinirlar",
    bookingId: "vinirlar",
    category: "aesthetics",
    schemaProcedureType: "NoninvasiveProcedure",
    imageKey: "veneers",
    posterKeys: ["veneers", "smileTransformation", "warrantyContract"],
    iconName: "veneers",
    badge: { uz: "Minimal charxlash", ru: "Минимальная обточка", en: "Minimal prep" },
    stickerLabel: "Vinir",
    title: {
      uz: "Estetik vinirlar",
      ru: "Керамические виниры",
      en: "Porcelain Veneers",
    },
    shortDesc: {
      uz: "Old tishlarning shakli va rangini yupqa vinirlar bilan chiroyli qilish. Faqat emalning yuza qismi minimal charxlanadi.",
      ru: "Красивая форма и цвет передних зубов с тонкими винирами. Обтачивается только поверхностный слой эмали.",
      en: "Beautiful shape and colour for front teeth with thin veneers. Only the outer enamel layer is minimally prepared.",
    },
    overview: {
      uz: "Aura Smile vinirlari tishlarni agressiv charxlamasdan, faqat ustki emal qatlamida juda nozik tayyorlash orqali o'rnatiladi. Ular nafaqat tabassum rangini va shaklini chiroyli qiladi, balki tishlarning chaynash va kesish funksiyasini ham to'g'ri saqlab beradi.",
      ru: "Виниры в Aura Smile устанавливаются с минимальным вмешательством — строго в пределах эмали. Они возвращают не только безупречный цвет и форму улыбки, но и правильную жевательную нагрузку.",
      en: "Our ceramic veneers use ultra-conservative enamel preparation so healthy underlying dentin stays untouched. The result blends natural brightness with balanced anterior guidance and comfortable bite contact.",
    },
    duration: { uz: "2–3 tashrif", ru: "2–3 визита", en: "2–3 visits" },
    anesthesia: { uz: "Yengil mahalliy anesteziya", ru: "Лёгкая анестезия", en: "Gentle numbing" },
    warrantyNote: { uz: "Emalni asrovchi minimal prep + kafolat", ru: "Щадящая эмалевая фиксация + гарантия", en: "Enamel-safe protocol + warranty" },
    protocols: [
      {
        title: { uz: "1. Tabassum dizayni va fotodiagnostika", ru: "1. Фотопротокол и дизайн улыбки", en: "1. Digital Smile Design" },
        desc: {
          uz: "Yuz tuzilishi va lab chizig'iga mos shakl va tabiiy oq rang tanlanadi.",
          ru: "Форма и оттенок подбираются индивидуально под черты лица и линию губ.",
          en: "Shade and tooth proportions tailored to lip dynamics and facial aesthetics.",
        },
      },
      {
        title: { uz: "2. Emal doirasida minimal tayyorlash", ru: "2. Препарирование в пределах эмали", en: "2. Minimal Enamel Prep" },
        desc: {
          uz: "Tishning sog'lom dentini saqlab qolinadi va vaqtinchalik vinirlar qo'yiladi.",
          ru: "Здоровый дентин остаётся нетронутым, на период работы ставятся временные накладки.",
          en: "Maximally preserves enamel for stronger adhesive bonding and zero sensitivity.",
        },
      },
      {
        title: { uz: "3. Adgeziv fiksatsiya va okklyuziya nazorati", ru: "3. Адгезивная фиксация и прикус", en: "3. Adhesive Bonding" },
        desc: {
          uz: "Kuchli adgeziv tizim bilan mahkamlanib, tishlar birlashuvi hamda estetika tekshiriladi.",
          ru: "Высокопрочная фиксация с точной проверкой контактов прикуса.",
          en: "Permanent resin-cement bonding checked for balanced anterior bite contact.",
        },
      },
    ],
    indications: [
      { uz: "Oldingi tishlar shakli, burchagi yoki uzunligi buzilganda", ru: "Сколы, неровный край и форма передних зубов", en: "Chipped, worn, or uneven front teeth" },
      { uz: "Oqartirish yordam bermaydigan emal rangi nuqsonlari", ru: "Стойкие пятна эмали и тетрациклиновые зубы", en: "Deep intrinsic stains unresponsive to bleaching" },
      { uz: "Oldingi tishlar orasidagi bo'shliqlar (diastema)", ru: "Щели и промежутки в зоне улыбки", en: "Unwanted gaps between front teeth" },
      { uz: "Uzoq yillar sarg'aymaydigan tabiiy tabassum istagi", ru: "Долговечная стабильность блеска и цвета", en: "Long-term stain-proof ceramic brightness" },
    ],
    faqs: [
      {
        question: { uz: "Vinir qo'yish uchun tishlar ko'p charxlanadimi?", ru: "Сильно ли обтачиваются зубы под виниры?", en: "Do teeth need heavy shaving for veneers?" },
        answer: {
          uz: "Yo'q. Bizning protokolimizda tayyorlash faqat tishning tashqi emal qatlamida juda minimal hajmda amalga oshiriladi.",
          ru: "Нет. Обработка минимальна и проводится исключительно в поверхностном слое эмали.",
          en: "No. Preparation stays ultra-conservative strictly within the outer enamel layer.",
        },
      },
    ],
  },
  {
    slug: "oqartirish",
    bookingId: "oqartirish",
    category: "aesthetics",
    schemaProcedureType: "NoninvasiveProcedure",
    imageKey: "whitening",
    posterKeys: ["hygieneAirflow", "sterile"],
    iconName: "whitening",
    badge: { uz: "Emalni asrab", ru: "Бережно к эмали", en: "Enamel-safe" },
    stickerLabel: "Oqartirish",
    title: {
      uz: "Tish oqartirish",
      ru: "Отбеливание зубов",
      en: "Teeth Whitening",
    },
    shortDesc: {
      uz: "Tishlarni bir necha tonga oqartirish. Avval chistka qilinadi, milk himoyalanadi, keyin emal mustahkamlanadi.",
      ru: "Отбеливание зубов на несколько тонов. Сначала чистка и защита дёсен, после — укрепление эмали.",
      en: "Whitening teeth by several shades. Cleaning and gum protection first, enamel strengthening after.",
    },
    overview: {
      uz: "Tish oqartirishdan oldin shifokor emal holati, yashirin karieslar va milk sog'lig'ini tekshiradi. Chistka bosqichidan so'ng milk maxsus himoya gellari bilan qoplanadi va pH-neytral klinik oqartiruvchi gel yordamida emal tuzilishiga zarar yetkazmasdan bir necha ton yorqinlik olinadi.",
      ru: "Перед отбеливанием обязательны осмотр и профессиональная гигиена. Десна изолируется жидким коффердамом, после чего щадящий клинический гель осветляет эмаль на несколько тонов с последующим укреплением минеральным составом.",
      en: "Before clinical whitening, we examine enamel integrity, seal away sensitive gum margins with protective barriers, and brighten tooth shade by multiple levels safely before applying a soothing remineralizing serum.",
    },
    duration: { uz: "45–60 daq", ru: "45–60 мин", en: "45–60 min" },
    anesthesia: { uz: "Talab etilmaydi (milk himoyasi bilan)", ru: "Не требуется", en: "None required" },
    warrantyNote: { uz: "VITA rang shkalasi nazorati + himoya", ru: "Контроль шкалой VITA + реминерализация", en: "VITA shade check + enamel care" },
    protocols: [
      {
        title: { uz: "1. Tashxis va tayyorgarlik chistkasi", ru: "1. Осмотр и предварительная гигиена", en: "1. Exam & Pre-Whitening Clean" },
        desc: {
          uz: "Qattiq tosh va qahva-choy pigmentlari olinib, VITA shkalasida boshlang'ich rang qayd etiladi.",
          ru: "Удаляется налёт, фиксируется исходный оттенок по шкале VITA.",
          en: "Surface stain removal and baseline shade logging under standardized light.",
        },
      },
      {
        title: { uz: "2. Milk izolyatsiyasi va oqartirish", ru: "2. Изоляция дёсен и осветление", en: "2. Gum Barrier & Brightening" },
        desc: {
          uz: "Yumshoq to'qimalar himoyalanib, nazorat ostida xavfsiz oqartiruvchi tarkib qo'llaniladi.",
          ru: "Дёсны надёжно закрываются защитным барьером перед нанесением активного геля.",
          en: "Soft tissues are shielded while clinical gel gently lifts deep pigments.",
        },
      },
      {
        title: { uz: "3. Remineralizatsiya va rangni saqlash", ru: "3. Реминерализация и рекомендации", en: "3. Enamel Shield & Guidance" },
        desc: {
          uz: "Sezgirlikni kamaytiruvchi kalsiy-ftorli himoya hamda 'oq parhez' yo'riqnomasi beriladi.",
          ru: "Укрепление эмали после сеанса и памятка по сохранению белизны.",
          en: "Soothing mineral gel minimizes sensitivity and locks in your brighter smile.",
        },
      },
    ],
    indications: [
      { uz: "Qahva, choy yoki yoshga bog'liq tish sarg'ayishi", ru: "Потемнение эмали от кофе, чая и возрастных изменений", en: "Coffee, tea, or age-related tooth yellowing" },
      { uz: "Muhim tadbir yoki to'ydan oldingi tabassum yangilanishi", ru: "Подготовка к важным мероприятиям и фотосессиям", en: "Pre-event or wedding smile refresh" },
      { uz: "Vinir yoki restavratsiyadan oldin umumiy rangni ochish", ru: "Выравнивание базового тона перед эстетической работой", en: "Pre-restoration base shade brightening" },
      { uz: "Sog'lom emal sharoitida bir necha ton oqroq natija olish", ru: "Осветление здоровой эмали на несколько оттенков", en: "Boosting healthy enamel brightness safely" },
    ],
    faqs: [
      {
        question: { uz: "Oqartirish tish emalini yupqalashtiradimi?", ru: "Портит ли отбеливание зубную эмаль?", en: "Does whitening thin or weaken enamel?" },
        answer: {
          uz: "Klinik protokolimizda abraziv kukunlar emas, nazoratli pH-balanslangan gel va jarayon so'nggida remineralizatsiya ishlatiladi — bu esa emal mustahkamligini saqlaydi.",
          ru: "При клиническом подходе с правильной диагностикой и реминерализацией структура эмали остаётся целой и крепкой.",
          en: "Clinical pH-balanced whitening followed by mineral sealing protects intact enamel strength.",
        },
      },
    ],
  },
  {
    slug: "chistka",
    bookingId: "chistka",
    category: "aesthetics",
    schemaProcedureType: "NoninvasiveProcedure",
    imageKey: "cleaning",
    posterKeys: ["hygieneProbing", "hygieneAirflow", "consultation"],
    iconName: "hygiene",
    badge: { uz: "AirFlow chistka", ru: "Чистка AirFlow", en: "AirFlow cleaning" },
    stickerLabel: "Chistka",
    title: {
      uz: "Professional chistka va AirFlow gigiyena",
      ru: "Профессиональная чистка AirFlow",
      en: "Professional Hygiene & AirFlow",
    },
    shortDesc: {
      uz: "Tish toshi va karashni olib tashlash, AirFlow va silliqlash. Milk qonashi kamayadi, nafas toza bo'ladi. Har 6 oyda tavsiya etiladi.",
      ru: "Удаление камня и налёта, AirFlow и полировка. Дёсны меньше кровоточат, дыхание свежее. Рекомендуется раз в 6 месяцев.",
      en: "Removing tartar and stains, AirFlow and polishing. Less gum bleeding, fresher breath. Recommended every 6 months.",
    },
    overview: {
      uz: "Har bir chistka tishning 6 tomonidan milk cho'ntaklarini o'lchab diagnostika qilishdan boshlanadi. Keyin yashirin karash maxsus binafsha indikator bilan bo'yab ko'rsatiladi, yumshoq karashlar AirFlowda yuviladi va oxirida qaytadan indikator bilan tekshirilib, yangi karash yopishmasligi uchun emal silliq Polirovka qilinadi.",
      ru: "Профгигиена начинается с замера десневых карманов с 6 сторон каждого зуба для выявления пародонтита. Затем налёт окрашивается фиолетовым индикатором, бережно смывается аппаратом AirFlow, повторно проверяется красителем и завершается гладкой полировкой (Polirovka).",
      en: "Hygiene starts by probing all 6 sides of each tooth to chart gum pockets. Violet plaque indicator exposes hidden biofilm, ultrasonic scaling + AirFlow lift tartar and pigments, and a second disclosing check precedes silky Polirovka so plaque cannot easily re-adhere.",
    },
    duration: { uz: "40–50 daq", ru: "40–50 мин", en: "40–50 min" },
    anesthesia: { uz: "Yumshoq / og'riqsiz (zaruratda applikatsion gel)", ru: "Безболезненно (при чувствительности — гель)", en: "Comfort-first (numbing gel if needed)" },
    warrantyNote: { uz: "Implant & breket kafolatini saqlovchi 6 oylik ko'rik", ru: "Поддержка гарантии раз в 6 месяцев", en: "Protects implant & crown warranty" },
    protocols: [
      {
        title: { uz: "1. 6 tomonlama milk cho'ntagi o'lchovi & Indikator", ru: "1. Замер карманов с 6 сторон и индикатор", en: "1. 6-Point Gum Check & Plaque Dye" },
        desc: {
          uz: "Milk cho'ntagi bor-yo'qligi tekshirilib davolash rejasi tuziladi va ko'rinmas karash maxsus bo'yoq bilan aniqlanadi.",
          ru: "Измерение карманов с 6 точек и окрашивание налёта для наглядного плана очистки.",
          en: "Full periodontal probing paired with disclosing solution to pinpoint hidden biofilm.",
        },
      },
      {
        title: { uz: "2. Ultratovush + AirFlow tozalash", ru: "2. Ультразвук и мягкий AirFlow", en: "2. Ultrasonic + AirFlow Spray" },
        desc: {
          uz: "Milk osti va usti toshlari olinadi, yumshoq karash hamda pigmentlar AirFlow oqimida emalni tirnamasdan yuviladi.",
          ru: "Удаление плотного камня и деликатное снятие тёмного пигмента без повреждения эмали.",
          en: "Removes mineralized tartar and lifts stubborn stains gently with fine AirFlow mist.",
        },
      },
      {
        title: { uz: "3. Qayta indikator nazorati va Polirovka (silliqlash)", ru: "3. Повторный контроль и Polirovka", en: "3. Second Dye QC & Polirovka" },
        desc: {
          uz: "Oxirida yana bo'yab sifat nazorati o'tkaziladi va tish yuzasi silliq Polirovka qilinib yangi karash yopishishi oldi olinadi.",
          ru: "Повторная проверка индикатором чистоты и зеркальная полировка, защищающая от повторного налёта.",
          en: "Verification dye confirms 100% clean surfaces followed by high-gloss Polirovka.",
        },
      },
    ],
    indications: [
      { uz: "Milk qonashi va og'izdan noxush hid kelishi", ru: "Кровоточивость дёсен и неприятный запах", en: "Bleeding gums or persistent bad breath" },
      { uz: "Breket, vinir, sirkon toj yoki implant o'rnatilgan bemorlar", ru: "Наличие брекетов, виниров, коронок или имплантов", en: "Braces, veneers, crowns, or implant maintenance" },
      { uz: "Qahva, choy va tamaki dog'lari", ru: "Тёмный налёт от кофе, чая и табака", en: "Coffee, tea, or smoking surface stains" },
      { uz: "Har 6 oylik rejali profilaktika va kafolatni saqlash", ru: "Плановая профилактика каждые 6 месяцев", en: "Routine every-6-month preventive hygiene" },
    ],
    faqs: [
      {
        question: { uz: "Chistkani har necha oyda qilish kerak?", ru: "Как часто нужно делать профгигиену?", en: "How often is professional AirFlow cleaning needed?" },
        answer: {
          uz: "Har 6 oyda bir marta professional gigiyena o'tkazish tish va implantlar umrini uzaytiradi hamda klinika kafolatini faol saqlaydi.",
          ru: "Оптимальный интервал — каждые 6 месяцев (при брекетах по рекомендации ортодонта раз в 3–4 месяца).",
          en: "Every 6 months for routine care and implant warranty protection (or 3–4 months during braces).",
        },
      },
    ],
  },
];

export const getServiceBySlug = (slug) => SERVICES.find((s) => s.slug === slug) || null;
