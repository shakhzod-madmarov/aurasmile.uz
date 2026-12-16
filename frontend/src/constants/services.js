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
    shortTitle: { uz: "Implant", ru: "Имплантация", en: "Implants" },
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
      uz: "Implant — bu yo'qolgan tish ildizi o'rniga suyakka qo'yiladigan titan vint, ustiga esa toj o'rnatiladi. U qo'shni tishlarni charxlamasdan, o'z tishingizdek chaynash imkonini beradi. O'rnatishdan oldin raqamli rentgenda suyak holati tekshiriladi, o'rnatilgandan keyin natija snimkada ko'rsatiladi.",
      ru: "Имплант — это титановый винт, который заменяет корень утраченного зуба; сверху на него ставится коронка. Соседние зубы не обтачиваются, и жевать можно как своим зубом. До установки проверяем кость на цифровом снимке, после — показываем результат на контрольном снимке.",
      en: "An implant is a titanium screw that replaces the root of a lost tooth, with a crown fitted on top. Neighbouring teeth aren't ground down, and you chew as with your own tooth. We check the bone on a digital X-ray before placing it and show you the result on a control X-ray afterwards.",
    },
    duration: { uz: "45–90 daq (1-bosqich)", ru: "45–90 мин (1 этап)", en: "45–90 min (Stage 1)" },
    anesthesia: { uz: "Og'riqsiz mahalliy anesteziya", ru: "Безболезненная анестезия", en: "Painless local anesthesia" },
    warrantyNote: { uz: "Shartnoma bo'yicha kafolat", ru: "Гарантия по договору", en: "Warranty in your contract" },
    protocols: [
      {
        title: { uz: "1. Ko'rik va rentgen", ru: "1. Осмотр и снимок", en: "1. Exam and X-ray" },
        desc: {
          uz: "Shifokor og'izni ko'radi, raqamli rentgen oladi va suyak implant uchun yetarlimi-yo'qligini aytadi. Shu yerda reja, muddat va narx kelishiladi.",
          ru: "Врач осматривает, делает цифровой снимок и говорит, достаточно ли кости для импланта. Здесь же согласуем план, сроки и цену.",
          en: "The doctor examines you, takes a digital X-ray and tells you whether there's enough bone for an implant. The plan, timeline and price are agreed here.",
        },
      },
      {
        title: { uz: "2. Implantni o'rnatish", ru: "2. Установка импланта", en: "2. Placing the implant" },
        desc: {
          uz: "Mahalliy og'riqsizlantirish ostida, steril sharoitda implant qo'yiladi. Keyin darhol nazorat snimkasi olinadi.",
          ru: "Имплант ставится под местной анестезией в стерильных условиях. Сразу после этого делаем контрольный снимок.",
          en: "The implant is placed under local anaesthetic in sterile conditions, followed straight away by a control X-ray.",
        },
      },
      {
        title: { uz: "3. Toj qo'yish va kuzatuv", ru: "3. Коронка и наблюдение", en: "3. Crown and follow-up" },
        desc: {
          uz: "Implant suyakka bitgach (odatda 3–6 oy), ustiga doimiy toj qo'yiladi. Keyin har 6 oyda chistka va ko'rik tavsiya etiladi.",
          ru: "Когда имплант приживётся (обычно 3–6 месяцев), ставится постоянная коронка. Дальше — чистка и осмотр раз в 6 месяцев.",
          en: "Once the implant has fused with the bone (usually 3–6 months), the permanent crown goes on. After that, a cleaning and check-up every 6 months.",
        },
      },
    ],
    indications: [
      { uz: "Bitta yoki bir nechta tish yo'q", ru: "Нет одного или нескольких зубов", en: "One or more missing teeth" },
      { uz: "Qo'shni sog'lom tishlarni charxlatishni xohlamaysiz", ru: "Не хотите обтачивать здоровые соседние зубы", en: "You don't want healthy neighbouring teeth ground down" },
      { uz: "Olib qo'yiladigan protezdan charchadingiz", ru: "Надоел съёмный протез", en: "You're tired of a removable denture" },
      { uz: "Bemalol chaynashni qaytarmoqchisiz", ru: "Хотите снова нормально жевать", en: "You want to chew normally again" },
    ],
    faqs: [
      {
        question: { uz: "Implant qo'yish og'riqlimi?", ru: "Больно ли ставить имплант?", en: "Does getting an implant hurt?" },
        answer: {
          uz: "Yo'q. Muolaja mahalliy og'riqsizlantirish ostida o'tadi, siz faqat bosimni sezasiz. Keyingi 1–2 kun yengil og'riq bo'lishi mumkin, uni oddiy og'riq qoldiruvchi bosadi.",
          ru: "Нет. Процедура идёт под местной анестезией, вы чувствуете только давление. 1–2 дня после может быть лёгкая боль, её снимает обычное обезболивающее.",
          en: "No. It's done under local anaesthetic, so you only feel pressure. There may be mild soreness for 1–2 days, which ordinary painkillers handle.",
        },
      },
      {
        question: { uz: "Implant uzoq xizmat qilishi uchun nima qilish kerak?", ru: "Что нужно, чтобы имплант служил долго?", en: "How do I make my implant last?" },
        answer: {
          uz: "Tishlarni har kuni yaxshi tozalang va har 6 oyda professional chistkaga keling. Implant atrofidagi milk sog'lom bo'lsa, u ko'p yillar xizmat qiladi.",
          ru: "Хорошо чистите зубы каждый день и раз в 6 месяцев приходите на профчистку. Если десна вокруг импланта здорова, он служит много лет.",
          en: "Brush well every day and come in for a professional cleaning every 6 months. If the gum around the implant stays healthy, it lasts for many years.",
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
    shortTitle: { uz: "Breket", ru: "Брекеты", en: "Braces" },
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
      uz: "Breket va elaynerlar qiyshiq tishlarni va noto'g'ri prikusni asta-sekin to'g'irlaydi. Ortodont Abrorbek Usarov davolashni boshlashdan oldin rentgen va raqamli tahlil qiladi: shunda qancha vaqt ketishi va natija qanday bo'lishi oldindan tushuntiriladi. Davolash davomida har oy ko'rikka kelasiz va o'zgarishlar suratga olinadi.",
      ru: "Брекеты и элайнеры постепенно выравнивают зубы и исправляют прикус. Ортодонт Аброрбек Усаров перед началом делает снимки и цифровой расчёт — поэтому сроки и результат объясняем заранее. Во время лечения вы приходите на осмотр раз в месяц, а изменения фиксируем на фото.",
      en: "Braces and aligners gradually straighten teeth and correct the bite. Before starting, orthodontist Abrorbek Usarov takes X-rays and does a digital analysis, so the timeline and expected result are explained upfront. During treatment you come in monthly and progress is photographed.",
    },
    duration: { uz: "45–60 daq (o'rnatish)", ru: "45–60 мин (фиксация)", en: "45–60 min (bonding)" },
    anesthesia: { uz: "Og'riqsiz (anesteziya talab qilmaydi)", ru: "Без боли и анестезии", en: "No anesthesia needed" },
    warrantyNote: { uz: "Natija oldindan rejalashtiriladi", ru: "Результат планируется заранее", en: "Result planned in advance" },
    protocols: [
      {
        title: { uz: "1. Rentgen va raqamli tahlil", ru: "1. Снимки и цифровой расчёт", en: "1. X-rays and digital analysis" },
        desc: {
          uz: "Jag' va tishlar rentgenda o'lchanadi. Siz bilan breket yoki elayner, muddat va narx kelishiladi.",
          ru: "По снимкам измеряем челюсти и зубы. Вместе выбираем брекеты или элайнеры, обсуждаем сроки и цену.",
          en: "Jaws and teeth are measured on X-rays. Together we choose braces or aligners and agree on the timeline and price.",
        },
      },
      {
        title: { uz: "2. Breketlarni qo'yish", ru: "2. Установка брекетов", en: "2. Fitting the braces" },
        desc: {
          uz: "Breketlar har bir tishga aniq bir xil balandlikda yopishtiriladi. Muolaja og'riqsiz, taxminan bir soat davom etadi.",
          ru: "Брекеты приклеиваются на каждый зуб на точно выверенной высоте. Это безболезненно и занимает около часа.",
          en: "Brackets are bonded to each tooth at a precisely measured height. It's painless and takes about an hour.",
        },
      },
      {
        title: { uz: "3. Oylik ko'riklar", ru: "3. Ежемесячные визиты", en: "3. Monthly check-ups" },
        desc: {
          uz: "Har oy simlar tekshirilib, kuch ehtiyotkorlik bilan sozlanadi — tishlar ildizga zarar yetkazmasdan siljiydi.",
          ru: "Каждый месяц проверяем дугу и аккуратно регулируем силу, чтобы зубы двигались без вреда для корней.",
          en: "Each month the wires are checked and the force carefully adjusted so teeth move without harming the roots.",
        },
      },
    ],
    indications: [
      { uz: "Qiyshiq yoki zich joylashgan tishlar", ru: "Кривые или скученные зубы", en: "Crooked or crowded teeth" },
      { uz: "Tishlar orasida bo'shliq bor", ru: "Щели между зубами", en: "Gaps between teeth" },
      { uz: "Yuqori yoki pastki jag' oldinga chiqqan", ru: "Неправильный прикус", en: "Overbite, underbite or crossbite" },
      { uz: "Jag' chirsillaydi yoki chaynash noqulay", ru: "Щёлкает челюсть или неудобно жевать", en: "Jaw clicking or uncomfortable chewing" },
    ],
    faqs: [
      {
        question: { uz: "Breketdan oldin rentgen shartmi?", ru: "Обязательны ли снимки перед брекетами?", en: "Do I need X-rays before braces?" },
        answer: {
          uz: "Ha. Rentgensiz tishlar qanday siljishini oldindan bilib bo'lmaydi: davolash cho'zilishi yoki natija qaytib ketishi mumkin.",
          ru: "Да. Без снимков нельзя предсказать, как будут двигаться зубы: лечение может затянуться, а результат — не удержаться.",
          en: "Yes. Without X-rays it's impossible to predict how teeth will move; treatment can drag on or the result may not hold.",
        },
      },
      {
        question: { uz: "Breket yoki elayner — qaysi biri yaxshi?", ru: "Брекеты или элайнеры — что лучше?", en: "Braces or aligners — which is better?" },
        answer: {
          uz: "Elaynerlar ko'rinmaydi va yechib qo'yiladi, breketlar esa murakkab holatlarda samaraliroq. Ko'rikdan keyin shifokor sizga qaysi biri mosligini aytadi.",
          ru: "Элайнеры незаметны и снимаются, а брекеты эффективнее в сложных случаях. После осмотра врач скажет, что подходит именно вам.",
          en: "Aligners are invisible and removable; braces work better in complex cases. After the exam, the doctor will tell you which suits you.",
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
    shortTitle: { uz: "Davolash", ru: "Лечение", en: "Treatment" },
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
      uz: "Tish og'riyotgan bo'lsa, sababi ko'pincha karies yoki tish nervining yallig'lanishi. Biz og'riqsizlantirib, chirigan joyni to'liq tozalaymiz; kerak bo'lsa tish kanallarini davolaymiz. Davolash paytida tish rezina to'siq bilan so'lakdan ajratiladi, kanallar to'liq to'ldirilgani esa rentgenda tekshiriladi — shuning uchun tish keyin qayta og'rimaydi.",
      ru: "Если зуб болит, причина чаще всего — кариес или воспаление нерва. Мы обезболиваем, полностью убираем кариес и при необходимости лечим каналы. Во время лечения зуб изолирован от слюны резиновым платком, а качество пломбировки каналов проверяем на снимке — поэтому зуб потом не болит снова.",
      en: "When a tooth hurts, the cause is usually decay or an inflamed nerve. We numb the area, remove all the decay and treat the root canals if needed. The tooth is kept away from saliva with a rubber dam, and an X-ray confirms the canals are fully filled, so the tooth doesn't hurt again.",
    },
    duration: { uz: "45–75 daq", ru: "45–75 мин", en: "45–75 min" },
    anesthesia: { uz: "Komfort mahalliy anesteziya", ru: "Комфортная анестезия", en: "Painless local numbing" },
    warrantyNote: { uz: "Natija rentgenda tekshiriladi", ru: "Результат проверяется на снимке", en: "Result checked on X-ray" },
    protocols: [
      {
        title: { uz: "1. Og'riqsizlantirish va tishni ajratish", ru: "1. Обезболивание и изоляция", en: "1. Numbing and isolation" },
        desc: {
          uz: "Avval og'riqsizlantiriladi. Keyin tishga rezina to'siq (kofferdam) qo'yiladi: so'lak va mikroblar tishga tushmaydi.",
          ru: "Сначала обезболиваем. Затем ставим резиновый платок (коффердам), чтобы в зуб не попали слюна и микробы.",
          en: "First the area is numbed. Then a rubber dam goes on so saliva and germs can't get into the tooth.",
        },
      },
      {
        title: { uz: "2. Kariesni to'liq tozalash", ru: "2. Полное удаление кариеса", en: "2. Removing all the decay" },
        desc: {
          uz: "Maxsus bo'yoq ko'zga ko'rinmaydigan chirigan joyni ko'rsatadi, lupa yordamida u to'liq tozalanadi. Kanal kerak bo'lsa, u tozalanib, dezinfeksiya qilinadi.",
          ru: "Специальный краситель показывает невидимый кариес, и под увеличением мы удаляем его полностью. Если нужно, каналы очищаются и дезинфицируются.",
          en: "A special dye shows decay the eye can't see, and we remove all of it under magnification. If needed, the canals are cleaned and disinfected.",
        },
      },
      {
        title: { uz: "3. Plomba va rentgen nazorati", ru: "3. Пломба и контрольный снимок", en: "3. Filling and X-ray check" },
        desc: {
          uz: "Kanallar zich to'ldiriladi va rentgenda tekshiriladi, so'ng tish plomba bilan tiklanadi.",
          ru: "Каналы плотно пломбируются и проверяются на снимке, затем зуб восстанавливается пломбой.",
          en: "The canals are sealed and checked on an X-ray, then the tooth is rebuilt with a filling.",
        },
      },
    ],
    indications: [
      { uz: "Tishda qora dog' yoki teshik paydo bo'lgan", ru: "На зубе появилось тёмное пятно или дырка", en: "A dark spot or hole has appeared on a tooth" },
      { uz: "Tish kechasi yoki issiq-sovuqdan og'riydi", ru: "Зуб болит ночью или от горячего и холодного", en: "The tooth hurts at night or with hot and cold" },
      { uz: "Eski plomba ostida tish qorayib, chiriyapti", ru: "Под старой пломбой зуб темнеет и разрушается", en: "The tooth is darkening or decaying under an old filling" },
      { uz: "Ilgari davolangan tish yana og'riyapti", ru: "Раньше леченный зуб снова болит", en: "A previously treated tooth hurts again" },
    ],
    faqs: [
      {
        question: { uz: "Kanal davolash og'riqlimi?", ru: "Больно ли лечить каналы?", en: "Is root canal treatment painful?" },
        answer: {
          uz: "Yo'q. Muolaja og'riqsizlantirish ostida o'tadi. Keyingi 1–2 kun tish bosganda biroz sezilishi mumkin — bu normal holat.",
          ru: "Нет, лечение идёт под анестезией. 1–2 дня после зуб может слегка ощущаться при накусывании — это нормально.",
          en: "No, it's done under anaesthetic. The tooth may feel a little tender when biting for 1–2 days afterwards, which is normal.",
        },
      },
      {
        question: { uz: "Nega maxsus bo'yoq va lupa ishlatiladi?", ru: "Зачем краситель и увеличение?", en: "Why use dye and magnification?" },
        answer: {
          uz: "Chirigan joy ko'pincha sog'lom tishdek ko'rinadi. Bo'yoq uni ko'rsatadi, lupa esa to'liq tozalashga yordam beradi — shunda plomba ostida karies qaytmaydi.",
          ru: "Кариес часто выглядит как здоровый зуб. Краситель его показывает, а увеличение помогает убрать полностью — и под пломбой он не возвращается.",
          en: "Decay often looks like healthy tooth. The dye reveals it and magnification helps remove all of it, so it doesn't come back under the filling.",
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
    shortTitle: { uz: "Plomba", ru: "Пломбы", en: "Fillings" },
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
      uz: "Oddiy tekis plomba tishning shaklini tiklamaydi: tishlar orasiga ovqat tiqiladi, chaynash noqulay bo'ladi va tish yana chiriydi. Biz plombani tishning tabiiy shakli va rangida, qavatma-qavat quramiz va qo'shni tish bilan zich tegib turishini tekshiramiz. Natija rasmga olinib, kartangizda saqlanadi.",
      ru: "Обычная плоская пломба не повторяет форму зуба: между зубами застревает еда, жевать неудобно, и зуб снова разрушается. Мы восстанавливаем зуб послойно, в его естественной форме и цвете, и проверяем плотный контакт с соседним зубом. Результат фотографируем и сохраняем в вашей карте.",
      en: "A flat, ordinary filling doesn't restore the tooth's shape: food gets stuck, chewing is uncomfortable and the tooth decays again. We rebuild the tooth layer by layer in its natural shape and colour, and check that it touches the neighbouring tooth properly. The result is photographed and kept in your chart.",
    },
    duration: { uz: "50–75 daq", ru: "50–75 мин", en: "50–75 min" },
    anesthesia: { uz: "Og'riqsiz mahalliy anesteziya", ru: "Безболезненная анестезия", en: "Local comfort numbing" },
    warrantyNote: { uz: "Natija suratga olinadi", ru: "Результат фиксируется на фото", en: "Result recorded in photos" },
    protocols: [
      {
        title: { uz: "1. Tozalash va tishni quruq saqlash", ru: "1. Очистка и сухое поле", en: "1. Cleaning and keeping it dry" },
        desc: {
          uz: "Karies to'liq olib tashlanadi, tish so'lakdan ajratiladi — plomba shunda mustahkam yopishadi.",
          ru: "Кариес удаляется полностью, зуб изолируется от слюны — так пломба держится надёжно.",
          en: "All decay is removed and the tooth is kept dry, so the filling bonds firmly.",
        },
      },
      {
        title: { uz: "2. Tabiiy shaklni tiklash", ru: "2. Восстановление формы", en: "2. Rebuilding the shape" },
        desc: {
          uz: "Plomba qavatma-qavat qo'yilib, chaynash yuzasidagi do'mboqchalar va tishlar orasidagi zich tegish qayta quriladi.",
          ru: "Пломба ставится слоями: восстанавливаем жевательные бугорки и плотный контакт между зубами.",
          en: "The filling goes in layers, rebuilding the chewing ridges and the tight contact between teeth.",
        },
      },
      {
        title: { uz: "3. Tishlashni tekshirish va silliqlash", ru: "3. Проверка прикуса и полировка", en: "3. Bite check and polishing" },
        desc: {
          uz: "Plomba tishlashga xalaqit bermasligi tekshiriladi va silliqlanadi — shunda u ko'zga ko'rinmaydi va dog' tushmaydi.",
          ru: "Проверяем, что пломба не мешает прикусу, и полируем — так её не видно и она не темнеет.",
          en: "We check the filling doesn't affect your bite and polish it, so it's invisible and doesn't stain.",
        },
      },
    ],
    indications: [
      { uz: "Eski plomba tekis yoki unga ovqat tiqiladi", ru: "Старая плоская пломба или застревает еда", en: "An old flat filling, or food keeps getting stuck" },
      { uz: "Old yoki chaynash tishi sinib ketgan", ru: "Скол переднего или жевательного зуба", en: "A chipped front or back tooth" },
      { uz: "Tishlar orasiga ovqat tiqilaveradi", ru: "Между зубами постоянно застревает еда", en: "Food keeps getting stuck between teeth" },
      { uz: "Plomba rangi tishdan farq qiladi", ru: "Пломба отличается по цвету от зуба", en: "A filling that doesn't match the tooth colour" },
    ],
    faqs: [
      {
        question: { uz: "Bunday plomba necha yil xizmat qiladi?", ru: "Сколько служит такая пломба?", en: "How long does this kind of filling last?" },
        answer: {
          uz: "To'g'ri qo'yilgan va har 6 oyda tekshirilib, silliqlanib turilgan plomba ko'p yillar shakli va rangini saqlaydi.",
          ru: "Правильно поставленная пломба, которую проверяют и полируют раз в 6 месяцев, много лет сохраняет форму и цвет.",
          en: "A properly placed filling that's checked and polished every 6 months keeps its shape and colour for many years.",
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
    shortTitle: { uz: "Toj va ko'prik", ru: "Коронки", en: "Crowns" },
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
      uz: "Toj (qoplama) ko'p yemirilgan tishni sinishdan saqlaydi, ko'prik esa yo'q tish o'rnini to'ldiradi. Tish iloji boricha kam charxlanadi, doimiy toj tayyor bo'lguncha vaqtinchalik toj kiyib yurasiz. Toj milkka zich, bosmasdan o'rnatiladi — shunda milk qorayib, yallig'lanmaydi. Metalkeramika yoki sirkonni ko'rikdan keyin birga tanlaymiz.",
      ru: "Коронка защищает сильно разрушенный зуб от поломки, а мост заменяет отсутствующий зуб. Зуб обтачивается как можно меньше, а пока делается постоянная коронка, вы ходите во временной. Коронка садится плотно, не давя на десну, — поэтому десна не темнеет и не воспаляется. Металлокерамику или цирконий выбираем вместе после осмотра.",
      en: "A crown protects a badly damaged tooth from breaking, and a bridge fills the gap of a missing tooth. The tooth is reduced as little as possible, and you wear a temporary crown while the permanent one is made. The crown fits snugly without pressing on the gum, so the gum doesn't darken or get inflamed. We choose metal-ceramic or zirconia together after the exam.",
    },
    duration: { uz: "2–3 tashrif (vaqtinchalik toj bilan)", ru: "2–3 визита (с временной коронкой)", en: "2–3 visits (with temporaries)" },
    anesthesia: { uz: "Komfort anesteziya", ru: "Местная анестезия", en: "Local comfort numbing" },
    warrantyNote: { uz: "Vaqtinchalik toj bilan himoya", ru: "Временная коронка на период работы", en: "Temporary crown in the meantime" },
    protocols: [
      {
        title: { uz: "1. Tishni mustahkamlash", ru: "1. Укрепление зуба", en: "1. Strengthening the tooth" },
        desc: {
          uz: "Tish juda yemirilgan bo'lsa, avval ichiga shtift qo'yilib, toj uchun mustahkam asos tiklanadi.",
          ru: "Если зуб сильно разрушен, сначала ставим штифт и восстанавливаем прочную основу под коронку.",
          en: "If the tooth is badly broken, a post is placed first to rebuild a strong base for the crown.",
        },
      },
      {
        title: { uz: "2. Charxlash va vaqtinchalik toj", ru: "2. Обточка и временная коронка", en: "2. Preparation and temporary crown" },
        desc: {
          uz: "Tish faqat kerakli darajada charxlanadi va o'lcham olinadi. Doimiy toj tayyor bo'lguncha vaqtinchalik toj qo'yiladi — tabassumingiz ochiq qolmaydi.",
          ru: "Зуб обтачивается ровно настолько, насколько нужно, и снимаются слепки. Пока делается постоянная коронка, ставим временную — улыбка не остаётся с пробелом.",
          en: "The tooth is reduced only as much as needed and impressions are taken. A temporary crown goes on until the permanent one is ready, so you're never left with a gap.",
        },
      },
      {
        title: { uz: "3. Doimiy tojni o'rnatish", ru: "3. Постоянная коронка", en: "3. Fitting the permanent crown" },
        desc: {
          uz: "Toj rang va tishlash bo'yicha tekshirilib, milkka zich o'tqaziladi — toj ostiga ovqat va mikrob kirmaydi.",
          ru: "Коронку проверяем по цвету и прикусу и плотно фиксируем у десны — под неё не попадают еда и микробы.",
          en: "The crown is checked for colour and bite, then fixed snugly at the gum line so food and germs can't get underneath.",
        },
      },
    ],
    indications: [
      { uz: "Tish ko'p yemirilgan yoki kanali davolangan", ru: "Зуб сильно разрушен или лечили каналы", en: "A badly damaged or root-canal-treated tooth" },
      { uz: "Bir yoki bir nechta tish yo'q (ko'prik)", ru: "Нет одного или нескольких зубов (мост)", en: "One or more missing teeth (bridge)" },
      { uz: "Eski tojlar milk chetida qoraygan", ru: "Старые коронки потемнели у десны", en: "Old crowns with a dark line at the gum" },
      { uz: "Metallsiz, tabiiy ko'rinadigan toj istaysiz", ru: "Хотите коронку без металла и естественного вида", en: "You want a natural-looking, metal-free crown" },
    ],
    faqs: [
      {
        question: { uz: "Sirkon metalkeramikadan nimasi bilan farq qiladi?", ru: "Чем цирконий отличается от металлокерамики?", en: "How is zirconia different from metal-ceramic?" },
        answer: {
          uz: "Sirkonning ichida metall yo'q: u tabiiy tishdek nur o'tkazadi va milk chetida kulrang hoshiya bermaydi. Metalkeramika arzonroq va chaynash tishlari uchun ham mustahkam.",
          ru: "В цирконии нет металла: он пропускает свет как живой зуб и не даёт серой каймы у десны. Металлокерамика дешевле и тоже прочна для жевательных зубов.",
          en: "Zirconia has no metal inside: it lets light through like a natural tooth and leaves no grey line at the gum. Metal-ceramic costs less and is also strong for back teeth.",
        },
      },
      {
        question: { uz: "Toj tayyor bo'lguncha tishsiz yurasizmi?", ru: "Придётся ходить без зуба, пока делают коронку?", en: "Will I be without a tooth while the crown is made?" },
        answer: {
          uz: "Yo'q. Shu kunning o'zida vaqtinchalik toj qo'yiladi, u bilan bemalol gapirasiz va ovqatlanasiz.",
          ru: "Нет. В тот же день ставим временную коронку — с ней можно спокойно говорить и есть.",
          en: "No. A temporary crown goes on the same day, so you can talk and eat normally.",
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
    shortTitle: { uz: "Vinir", ru: "Виниры", en: "Veneers" },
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
      uz: "Vinir — old tishlarning old yuzasiga yopishtiriladigan yupqa keramik plastinka. U tishlarning rangi, shakli va orasidagi bo'shliqlarni to'g'irlaydi. Tishning faqat yuza qatlami juda oz charxlanadi, ostidagi sog'lom qism saqlanib qoladi. Shakl va rang yuzingizga mos holda oldindan birga tanlanadi.",
      ru: "Винир — это тонкая керамическая пластинка, которая приклеивается на переднюю поверхность зуба. Он исправляет цвет, форму и щели между передними зубами. Обтачивается лишь тонкий поверхностный слой, а здоровая часть зуба сохраняется. Форму и цвет заранее подбираем вместе под ваше лицо.",
      en: "A veneer is a thin ceramic shell bonded to the front of a tooth. It fixes the colour, shape and gaps of front teeth. Only a very thin outer layer is removed, and the healthy part of the tooth is kept. We choose the shape and shade together in advance to suit your face.",
    },
    duration: { uz: "2–3 tashrif", ru: "2–3 визита", en: "2–3 visits" },
    anesthesia: { uz: "Yengil mahalliy anesteziya", ru: "Лёгкая анестезия", en: "Gentle numbing" },
    warrantyNote: { uz: "Tish minimal charxlanadi", ru: "Минимальная обточка", en: "Minimal tooth reduction" },
    protocols: [
      {
        title: { uz: "1. Tabassumni rejalashtirish", ru: "1. Планирование улыбки", en: "1. Planning your smile" },
        desc: {
          uz: "Rasm va o'lchamlar asosida yuzingiz va lab chizig'ingizga mos shakl hamda rang tanlanadi.",
          ru: "По фото и замерам подбираем форму и цвет под черты лица и линию губ.",
          en: "Using photos and measurements, we choose a shape and shade that suit your face and lip line.",
        },
      },
      {
        title: { uz: "2. Tishni tayyorlash", ru: "2. Подготовка зубов", en: "2. Preparing the teeth" },
        desc: {
          uz: "Tishning faqat yuza qatlami juda oz charxlanadi. Vinirlar tayyor bo'lguncha vaqtinchalik qoplama qo'yiladi.",
          ru: "Обтачивается только тонкий поверхностный слой. Пока изготавливаются виниры, ставим временные накладки.",
          en: "Only a very thin outer layer is removed. Temporary covers go on while the veneers are made.",
        },
      },
      {
        title: { uz: "3. Vinirlarni yopishtirish", ru: "3. Фиксация виниров", en: "3. Bonding the veneers" },
        desc: {
          uz: "Vinirlar mustahkam yopishtiriladi, so'ng tishlash va ko'rinish birga tekshiriladi.",
          ru: "Виниры надёжно фиксируются, затем вместе проверяем прикус и внешний вид.",
          en: "The veneers are bonded firmly, then we check your bite and the look together.",
        },
      },
    ],
    indications: [
      { uz: "Old tishlar siniq, qisqa yoki notekis", ru: "Сколы, неровные или короткие передние зубы", en: "Chipped, short or uneven front teeth" },
      { uz: "Oqartirish yordam bermaydigan dog'lar", ru: "Пятна, которые не убирает отбеливание", en: "Stains that whitening can't remove" },
      { uz: "Old tishlar orasida bo'shliq bor", ru: "Щели между передними зубами", en: "Gaps between front teeth" },
      { uz: "Uzoq vaqt rangini saqlaydigan tabassum istaysiz", ru: "Хотите улыбку, которая долго не темнеет", en: "You want a smile that stays bright for years" },
    ],
    faqs: [
      {
        question: { uz: "Vinir uchun tishlar ko'p charxlanadimi?", ru: "Сильно ли обтачивают зубы под виниры?", en: "Are teeth ground down a lot for veneers?" },
        answer: {
          uz: "Yo'q. Faqat tishning tashqi yuza qatlami juda oz olinadi, tishning o'zi saqlanib qoladi.",
          ru: "Нет. Снимается лишь очень тонкий наружный слой, сам зуб сохраняется.",
          en: "No. Only a very thin outer layer is removed; the tooth itself is preserved.",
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
    shortTitle: { uz: "Oqartirish", ru: "Отбеливание", en: "Whitening" },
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
      uz: "Oqartirishdan oldin shifokor tishlar va milkni tekshiradi: davolanmagan karies yoki yallig'langan milk bilan oqartirib bo'lmaydi. Avval chistka qilinadi, milk maxsus gel bilan himoyalanadi, so'ng klinik oqartiruvchi gel qo'yiladi. Oxirida emalni mustahkamlovchi vosita surtiladi — bu sezuvchanlikni kamaytiradi.",
      ru: "Перед отбеливанием врач осматривает зубы и дёсны: с нелеченым кариесом или воспалённой десной отбеливать нельзя. Сначала делаем чистку и защищаем дёсны специальным гелем, затем наносим клинический отбеливающий гель. В конце покрываем эмаль укрепляющим составом — это снижает чувствительность.",
      en: "Before whitening, the doctor checks your teeth and gums: whitening isn't done over untreated decay or inflamed gums. First a cleaning, then the gums are protected with a special gel and the clinical whitening gel is applied. Finally, a strengthening coat goes on the enamel to reduce sensitivity.",
    },
    duration: { uz: "45–60 daq", ru: "45–60 мин", en: "45–60 min" },
    anesthesia: { uz: "Talab etilmaydi (milk himoyasi bilan)", ru: "Не требуется", en: "None required" },
    warrantyNote: { uz: "Rang oldin va keyin taqqoslanadi", ru: "Цвет сравниваем до и после", en: "Shade compared before and after" },
    protocols: [
      {
        title: { uz: "1. Ko'rik va chistka", ru: "1. Осмотр и чистка", en: "1. Exam and cleaning" },
        desc: {
          uz: "Tosh va qahva-choy dog'lari olinadi, tishlarning boshlang'ich rangi rang shkalasida qayd etiladi.",
          ru: "Убираем камень и налёт от кофе и чая, фиксируем исходный цвет зубов по шкале.",
          en: "Tartar and coffee or tea stains are removed, and your starting shade is recorded on a shade guide.",
        },
      },
      {
        title: { uz: "2. Milkni himoyalash va oqartirish", ru: "2. Защита дёсен и отбеливание", en: "2. Gum protection and whitening" },
        desc: {
          uz: "Milk himoya qatlami bilan yopiladi, keyin oqartiruvchi gel shifokor nazoratida qo'llaniladi.",
          ru: "Дёсны закрываются защитным слоем, затем под контролем врача наносится отбеливающий гель.",
          en: "The gums are covered with a protective layer, then the whitening gel is applied under the doctor's supervision.",
        },
      },
      {
        title: { uz: "3. Emalni mustahkamlash va maslahat", ru: "3. Укрепление эмали и рекомендации", en: "3. Enamel care and advice" },
        desc: {
          uz: "Sezuvchanlikni kamaytiruvchi vosita surtiladi. Keyingi 48 soat nimani yemaslik kerakligi aytiladi.",
          ru: "Наносим средство от чувствительности и рассказываем, чего не есть ближайшие 48 часов.",
          en: "A desensitising coat is applied, and we tell you what to avoid eating for the next 48 hours.",
        },
      },
    ],
    indications: [
      { uz: "Qahva, choy yoki yosh tufayli sarg'aygan tishlar", ru: "Зубы потемнели от кофе, чая или с возрастом", en: "Teeth yellowed by coffee, tea or age" },
      { uz: "To'y yoki muhim tadbir oldidan", ru: "Перед свадьбой или важным событием", en: "Before a wedding or big event" },
      { uz: "Vinir yoki plombadan oldin umumiy rangni ochish", ru: "Осветлить зубы перед винирами или пломбами", en: "Lightening teeth before veneers or fillings" },
      { uz: "Tishlar sog'lom, faqat oqroq bo'lishini istaysiz", ru: "Зубы здоровы, хочется светлее", en: "Healthy teeth you'd like a few shades lighter" },
    ],
    faqs: [
      {
        question: { uz: "Oqartirish emalni buzadimi?", ru: "Портит ли отбеливание эмаль?", en: "Does whitening damage enamel?" },
        answer: {
          uz: "Yo'q, agar u klinikada, ko'rikdan keyin va to'g'ri gel bilan qilinsa. Oxirida emal mustahkamlanadi, shuning uchun u o'z kuchini saqlaydi.",
          ru: "Нет, если отбеливание делается в клинике, после осмотра и правильным гелем. В конце эмаль укрепляется, поэтому остаётся прочной.",
          en: "No, when it's done in a clinic, after an exam and with the right gel. The enamel is strengthened at the end, so it stays strong.",
        },
      },
      {
        question: { uz: "Natija qancha vaqt saqlanadi?", ru: "Сколько держится результат?", en: "How long does the result last?" },
        answer: {
          uz: "Bu odatlarga bog'liq. Qahva, choy va chekishni kamaytirib, har 6 oyda chistkaga kelsangiz, oq rang ancha uzoq saqlanadi.",
          ru: "Зависит от привычек. Если меньше пить кофе и чай, не курить и раз в 6 месяцев делать чистку, белизна держится значительно дольше.",
          en: "It depends on your habits. Cutting down on coffee, tea and smoking and having a cleaning every 6 months keeps teeth white much longer.",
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
    shortTitle: { uz: "Chistka", ru: "Чистка", en: "Cleaning" },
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
      uz: "Professional chistka tish cho'tkasi yetib bormaydigan tosh va karashni olib tashlaydi. Avval milk holati tekshiriladi, keyin tosh ultratovush bilan, dog'lar AirFlow bilan olinadi va tishlar silliqlanadi. Oxirida maxsus bo'yoq bilan tishlar toza qolganini ko'rsatib beramiz. Milk qonashi kamayadi, og'izdan hid yo'qoladi.",
      ru: "Профессиональная чистка убирает камень и налёт там, куда не достаёт щётка. Сначала проверяем дёсны, затем снимаем камень ультразвуком, налёт — аппаратом AirFlow, и полируем зубы. В конце показываем индикатором, что зубы чистые. Дёсны меньше кровоточат, неприятный запах уходит.",
      en: "A professional cleaning removes tartar and plaque where your toothbrush can't reach. First we check your gums, then remove tartar with ultrasound and stains with AirFlow, and polish the teeth. At the end, a plaque dye shows you the teeth are clean. Gums bleed less and bad breath goes away.",
    },
    duration: { uz: "40–50 daq", ru: "40–50 мин", en: "40–50 min" },
    anesthesia: { uz: "Yumshoq / og'riqsiz (zaruratda applikatsion gel)", ru: "Безболезненно (при чувствительности — гель)", en: "Comfort-first (numbing gel if needed)" },
    warrantyNote: { uz: "Natijani bo'yoq bilan ko'rsatamiz", ru: "Результат показываем индикатором", en: "Result shown with plaque dye" },
    protocols: [
      {
        title: { uz: "1. Milkni tekshirish", ru: "1. Проверка дёсен", en: "1. Gum check" },
        desc: {
          uz: "Har bir tish atrofida milk tekshiriladi, karash maxsus bo'yoq bilan ko'rsatiladi — qayerni yaxshiroq tozalash kerakligini ko'rasiz.",
          ru: "Проверяем десну вокруг каждого зуба и окрашиваем налёт — вы видите, где чистить тщательнее.",
          en: "We check the gum around each tooth and colour the plaque, so you can see where to brush better.",
        },
      },
      {
        title: { uz: "2. Tosh va dog'larni olib tashlash", ru: "2. Удаление камня и налёта", en: "2. Removing tartar and stains" },
        desc: {
          uz: "Ultratovush toshni olib tashlaydi, AirFlow esa qahva, choy va tamaki dog'larini emalni tirnamasdan yuvadi.",
          ru: "Ультразвук снимает камень, а AirFlow смывает налёт от кофе, чая и табака, не царапая эмаль.",
          en: "Ultrasound removes tartar, and AirFlow washes away coffee, tea and tobacco stains without scratching the enamel.",
        },
      },
      {
        title: { uz: "3. Tekshirish va silliqlash", ru: "3. Проверка и полировка", en: "3. Check and polish" },
        desc: {
          uz: "Tishlar yana bo'yoq bilan tekshiriladi va silliqlanadi — silliq yuzaga yangi karash qiyin yopishadi.",
          ru: "Ещё раз проверяем индикатором и полируем — к гладкой поверхности новый налёт прилипает хуже.",
          en: "Teeth are checked again with dye and polished; new plaque struggles to stick to a smooth surface.",
        },
      },
    ],
    indications: [
      { uz: "Milk qonaydi yoki og'izdan hid keladi", ru: "Кровоточат дёсны или есть неприятный запах", en: "Bleeding gums or bad breath" },
      { uz: "Breket, vinir, toj yoki implantingiz bor", ru: "У вас брекеты, виниры, коронки или импланты", en: "You have braces, veneers, crowns or implants" },
      { uz: "Qahva, choy yoki tamaki dog'lari", ru: "Налёт от кофе, чая или табака", en: "Coffee, tea or tobacco stains" },
      { uz: "Oxirgi chistkadan 6 oy o'tgan", ru: "С последней чистки прошло 6 месяцев", en: "It's been 6 months since your last cleaning" },
    ],
    faqs: [
      {
        question: { uz: "Chistkani necha oyda bir qilish kerak?", ru: "Как часто нужна профчистка?", en: "How often should I have a cleaning?" },
        answer: {
          uz: "Odatda har 6 oyda bir marta. Breket taqib yurganlar uchun — har 3–4 oyda.",
          ru: "Обычно раз в 6 месяцев. С брекетами — раз в 3–4 месяца.",
          en: "Usually every 6 months, or every 3–4 months if you wear braces.",
        },
      },
      {
        question: { uz: "Chistka og'riqlimi?", ru: "Больно ли делать чистку?", en: "Does a cleaning hurt?" },
        answer: {
          uz: "Yo'q. Tishlar sezuvchan bo'lsa, og'riqsizlantiruvchi gel surtamiz.",
          ru: "Нет. Если зубы чувствительные, наносим обезболивающий гель.",
          en: "No. If your teeth are sensitive, we apply a numbing gel.",
        },
      },
    ],
  },
];

export const getServiceBySlug = (slug) => SERVICES.find((s) => s.slug === slug) || null;
