/**
 * Dental problems, written in the words patients search with. Each page says
 * what the problem looks like, what to do right now, when it can't wait, and
 * which Aura Smile treatment fixes it. Advice here is general first aid only.
 */

const L = (uz, ru, en) => ({ uz, ru, en });

export const PROBLEMS = [
  {
    slug: "tish-ogrigi",
    serviceSlug: "tish-davolash",
    bookingId: "konsultatsiya-24-7",
    urgent: true,
    title: L("Tish og'rig'i", "Зубная боль", "Toothache"),
    seoTitle: L(
      "Tish og'riyapti: nima qilish kerak — 24/7 stomatolog Jizzaxda | Aura Smile",
      "Болит зуб: что делать — стоматолог 24/7 в Джизаке | Aura Smile",
      "Toothache: what to do — 24/7 dentist in Jizzakh | Aura Smile"
    ),
    description: L(
      "Tish og'risa, ayniqsa kechasi: sababi, hozir nima qilish mumkin va qachon kutib bo'lmaydi. Aura Smile Jizzaxda tunu-kun qabul qiladi: +998 (95) 338-99-88.",
      "Болит зуб, особенно ночью: причины, что сделать прямо сейчас и когда нельзя ждать. Aura Smile в Джизаке принимает круглосуточно: +998 (95) 338-99-88.",
      "Toothache, especially at night: causes, what to do right now and when it can't wait. Aura Smile in Jizzakh is open 24/7: +998 (95) 338-99-88."
    ),
    keywords: L(
      "tish og'rig'i, tish og'riyapti nima qilish kerak, tunda tish og'rig'i, tish zirqirayapti, pulpit, navbatchi stomatolog Jizzax, 24 soat stomatolog Jizzax",
      "болит зуб что делать, зубная боль ночью, острая зубная боль, пульпит, дежурный стоматолог Джизак, круглосуточная стоматология Джизак",
      "toothache what to do, toothache at night, severe tooth pain, pulpitis, emergency dentist Jizzakh, 24 hour dentist Jizzakh"
    ),
    intro: L(
      "Tish og'rig'i deyarli har doim ichkarida yallig'lanish borligini bildiradi: karies tish nerviga yetgan, plomba ostida infeksiya yoki tish yorilgan. Og'riq qoldiruvchi dori vaqtincha yordam beradi, lekin sababni faqat shifokor yo'qotadi. Aura Smile kechasi ham ishlaydi, shuning uchun ertalabgacha chidash shart emas.",
      "Зубная боль почти всегда означает воспаление внутри: кариес дошёл до нерва, инфекция под пломбой или трещина в зубе. Обезболивающее помогает на время, но убрать причину может только врач. Aura Smile работает и ночью, поэтому терпеть до утра не нужно.",
      "Toothache almost always means inflammation inside the tooth: decay has reached the nerve, infection under a filling, or a crack. A painkiller helps for a while, but only a dentist can remove the cause. Aura Smile is open at night too, so there's no need to wait until morning."
    ),
    signs: [
      L("Sovuq yoki issiqdan keyin uzoq zirqirash", "Долгая ноющая боль после холодного или горячего", "Lingering ache after hot or cold"),
      L("Kechasi yotganda kuchayadigan og'riq", "Боль усиливается ночью, в положении лёжа", "Pain that gets worse at night when lying down"),
      L("Tishga bosganda yoki chaynaganda og'riq", "Больно накусывать или жевать", "Pain when biting or chewing"),
      L("Og'riq quloq, chakka yoki jag'ga tarqaladi", "Боль отдаёт в ухо, висок или челюсть", "Pain spreading to the ear, temple or jaw"),
    ],
    causes: [
      L("Chuqur karies va pulpit (tish nervi yallig'lanishi)", "Глубокий кариес и пульпит (воспаление нерва)", "Deep decay and pulpitis (an inflamed nerve)"),
      L("Eski plomba ostidagi karies yoki infeksiya", "Кариес или инфекция под старой пломбой", "Decay or infection under an old filling"),
      L("Tish ildizi uchidagi yallig'lanish (periodontit)", "Воспаление у корня зуба (периодонтит)", "Inflammation at the root tip (periodontitis)"),
      L("Tishning yorilishi yoki sinishi", "Трещина или скол зуба", "A cracked or broken tooth"),
    ],
    firstAid: [
      L("Og'izni iliq tuzli suv bilan chayqang (bir stakan suvga yarim choy qoshiq tuz).", "Прополощите рот тёплой солёной водой (полчайной ложки соли на стакан).", "Rinse with warm salt water (half a teaspoon of salt in a glass)."),
      L("Qo'lingizda bor og'riq qoldiruvchini qadoqdagi ko'rsatma bo'yicha iching.", "Примите обезболивающее, которое есть дома, строго по инструкции на упаковке.", "Take a painkiller you have at home, exactly as the package says."),
      L("Yuzga tashqaridan 10–15 daqiqa sovuq narsa qo'ying. Isitmang.", "Приложите холод к щеке снаружи на 10–15 минут. Не грейте.", "Hold something cold to the outside of your cheek for 10–15 minutes. Don't apply heat."),
      L("Tish yoki milkka aspirin, aroq yoki sarimsoq qo'ymang: milkni kuydiradi.", "Не кладите на зуб или десну аспирин, водку или чеснок: они обжигают десну.", "Don't put aspirin, alcohol or garlic on the tooth or gum: they burn the gum."),
    ],
    urgentSigns: [
      L("Yuz yoki milk shishgan", "Опухла щека или десна", "Your face or gum is swollen"),
      L("Harorat ko'tarilgan", "Поднялась температура", "You have a fever"),
      L("Og'riq dori ichgandan keyin ham to'xtamayapti", "Боль не проходит даже после обезболивающего", "Painkillers don't stop the pain"),
    ],
    treatment: L(
      "Avval rentgen snimkasi olinadi va og'riq manbasi aniqlanadi. Ko'pincha tish saqlab qolinadi: karies tozalanadi, kerak bo'lsa kanallar davolanadi va tish plomba yoki toj bilan tiklanadi. Og'riqsizlantirish ostida ishlaymiz.",
      "Сначала делаем рентген и находим источник боли. Чаще всего зуб удаётся сохранить: убираем кариес, при необходимости лечим каналы и восстанавливаем зуб пломбой или коронкой. Работаем под анестезией.",
      "First we take an X-ray and find the source of the pain. Most of the time the tooth can be saved: we remove the decay, treat the canals if needed and rebuild the tooth with a filling or crown. We work under local anaesthetic."
    ),
    faqs: [
      {
        question: L("Kechasi tish og'risa qayerga borish kerak?", "Куда обратиться, если зуб болит ночью?", "Where can I go if my tooth hurts at night?"),
        answer: L(
          "Aura Smile Jizzaxda 24/7 ishlaydi. Kelishdan oldin +998 (95) 338-99-88 raqamiga qo'ng'iroq qiling, shifokor sizni kutib turadi.",
          "Aura Smile в Джизаке работает круглосуточно. Перед приходом позвоните по номеру +998 (95) 338-99-88, и врач будет вас ждать.",
          "Aura Smile in Jizzakh is open 24/7. Call +998 (95) 338-99-88 before you come and a dentist will be ready for you."
        ),
      },
      {
        question: L("Og'riq o'tib ketdi, endi borish shartmi?", "Боль прошла, можно не идти к врачу?", "The pain went away. Do I still need to come in?"),
        answer: L(
          "Ha. Og'riq to'satdan to'xtashi ko'pincha nerv nobud bo'lganini bildiradi, infeksiya esa ildiz atrofida davom etadi va keyinchalik shish beradi.",
          "Да. Если боль внезапно прошла, часто это значит, что нерв погиб, а инфекция продолжается у корня и позже даст отёк.",
          "Yes. Pain that suddenly stops often means the nerve has died, while the infection carries on around the root and can cause swelling later."
        ),
      },
      {
        question: L("Og'rigan tishni olib tashlash kerakmi?", "Больной зуб обязательно удалять?", "Does an aching tooth have to come out?"),
        answer: L(
          "Ko'p hollarda yo'q. Kanal davolash va tiklash bilan tishni saqlab qolish mumkin. Olib tashlash faqat tishni qutqarib bo'lmasa taklif qilinadi.",
          "Чаще всего нет. Лечение каналов и восстановление позволяют сохранить зуб. Удаление предлагаем только если зуб спасти нельзя.",
          "Usually not. Root canal treatment and a restoration can save the tooth. We only suggest removing it when it can't be saved."
        ),
      },
    ],
  },
  {
    slug: "bolada-tish-ogrigi",
    serviceSlug: "bolalar-stomatologiyasi",
    bookingId: "bolalar-stomatologiyasi",
    urgent: true,
    title: L("Bolada tish og'rig'i", "Зубная боль у ребёнка", "Toothache in a child"),
    seoTitle: L(
      "Bolaning tishi og'riyapti: nima qilish kerak — bolalar stomatologi Jizzax | Aura Smile",
      "Болит зуб у ребёнка: что делать — детский стоматолог в Джизаке | Aura Smile",
      "Child's toothache: what to do — children's dentist in Jizzakh | Aura Smile"
    ),
    description: L(
      "Bolaning tishi og'riyaptimi? Sabablari, hozir nima qilish mumkin va qachon darhol shifokorga borish kerak. Aura Smile Jizzax: +998 (95) 338-99-88.",
      "У ребёнка болит зуб? Причины, что можно сделать сейчас и когда нужно сразу к врачу. Aura Smile, Джизак: +998 (95) 338-99-88.",
      "Does your child have a toothache? Causes, what you can do right now and when to see a dentist straight away. Aura Smile, Jizzakh: +998 (95) 338-99-88."
    ),
    keywords: L(
      "bolaning tishi og'riyapti, bolada tish og'rig'i, sut tishi og'riydi, bola tishi og'riganda nima qilish kerak, bolalar stomatologi Jizzax, bolalar stomatologiyasi Jizzax",
      "болит зуб у ребёнка, зубная боль у ребёнка что делать, болит молочный зуб, детский стоматолог Джизак, детская стоматология Джизак",
      "child toothache, baby tooth pain, what to do when a child has toothache, children's dentist Jizzakh, pediatric dentist Jizzakh"
    ),
    intro: L(
      "Bolada tish og'rig'i ko'pincha sut tishidagi karies sabab bo'ladi. Bolalarning tish emali yupqaroq, shuning uchun karies tez chuqurlashadi. Og'riq o'tib ketsa ham, sabab yo'qolmaydi, shuning uchun tishni shifokorga ko'rsatish kerak.",
      "Зубная боль у детей чаще всего вызвана кариесом молочного зуба. Эмаль у детей тоньше, поэтому кариес углубляется быстро. Даже если боль прошла, причина не исчезла, поэтому зуб нужно показать врачу.",
      "Toothache in children is most often caused by decay in a baby tooth. Children's enamel is thinner, so decay gets deep quickly. Even if the pain goes away, the cause doesn't, so the tooth should be seen by a dentist."
    ),
    signs: [
      L("Bola tishini ushlaydi yoki bir tomonda chaynamaydi", "Ребёнок держится за щёку или не жуёт на одной стороне", "Your child holds their cheek or won't chew on one side"),
      L("Sovuq, issiq yoki shirindan yig'laydi", "Плачет от холодного, горячего или сладкого", "Cries with cold, hot or sweet food"),
      L("Tishda qora dog' yoki teshik ko'rinadi", "На зубе видно тёмное пятно или дырку", "A dark spot or hole is visible on the tooth"),
      L("Kechasi uyg'onib yig'laydi", "Просыпается и плачет ночью", "Wakes up crying at night"),
    ],
    causes: [
      L("Sut tishidagi karies", "Кариес молочного зуба", "Decay in a baby tooth"),
      L("Tishlar orasiga tiqilib qolgan ovqat", "Еда, застрявшая между зубами", "Food stuck between the teeth"),
      L("Tish urilishi yoki sinishi", "Ушиб или скол зуба", "A knock or a chipped tooth"),
      L("Doimiy tish chiqishi yoki sut tishi tushishi", "Прорезывание постоянного зуба или выпадение молочного", "A permanent tooth coming through or a baby tooth loosening"),
    ],
    firstAid: [
      L("Bolaga iliq suv bilan og'zini chayqatib bering (yutib yubormasligini kuzating).", "Дайте ребёнку прополоскать рот тёплой водой (следите, чтобы он не глотал).", "Let your child rinse with warm water (make sure they don't swallow it)."),
      L("Tishlar orasiga ovqat tiqilgan bo'lsa, ehtiyotkorlik bilan ip yoki yumshoq cho'tka bilan tozalang.", "Если между зубами застряла еда, аккуратно уберите её нитью или мягкой щёткой.", "If food is stuck between the teeth, gently remove it with floss or a soft brush."),
      L("Yuzga tashqaridan 10 daqiqa sovuq narsa qo'ying. Isitmang.", "Приложите холод к щеке снаружи на 10 минут. Не грейте.", "Hold something cold to the outside of the cheek for 10 minutes. Don't apply heat."),
      L("Og'riq qoldiruvchi dori berishdan oldin dorixonachi yoki shifokor bilan maslahatlashing: bolaning yoshi va vazniga mos doza kerak. Kattalar dorisini bermang.", "Прежде чем давать обезболивающее, посоветуйтесь с врачом или фармацевтом: нужна доза по возрасту и весу ребёнка. Не давайте взрослые лекарства.", "Before giving a painkiller, check with a dentist or pharmacist: the dose depends on your child's age and weight. Don't give adult medicines."),
    ],
    urgentSigns: [
      L("Yuz yoki milk shishgan", "Опухла щека или десна", "The face or gum is swollen"),
      L("Harorat ko'tarilgan", "Поднялась температура", "There's a fever"),
      L("Zarbadan keyin doimiy tish qimirlayapti yoki tushib ketdi", "После удара постоянный зуб шатается или выбит", "After a knock a permanent tooth is loose or knocked out"),
    ],
    treatment: L(
      "Shifokor bolani ko'radi va og'riq manbasini topadi, kerak bo'lsa rentgen snimkasi olinadi. Karies tozalanib, tish plomba bilan tiklanadi. Og'riqsizlantirish usuli bolaning yoshi va holatiga qarab tanlanadi. Qabulga yozilayotganda bolaning yoshini ayting, administrator mos shifokorni belgilaydi.",
      "Врач осматривает ребёнка и находит источник боли, при необходимости делает рентгеновский снимок. Кариес убирают, зуб восстанавливают пломбой. Способ обезболивания выбирают по возрасту и состоянию ребёнка. При записи назовите возраст, и администратор подберёт подходящего врача.",
      "The dentist examines your child and finds the source of the pain, with an X-ray if needed. The decay is removed and the tooth is rebuilt with a filling. The pain relief is chosen to suit your child's age and condition. When you book, tell us your child's age and the administrator will match the right dentist."
    ),
    faqs: [
      {
        question: L("Sut tishi og'riyapti, baribir tushib ketadi. Davolash shartmi?", "Молочный зуб болит, он всё равно выпадет. Лечить обязательно?", "A baby tooth hurts and will fall out anyway. Does it need treating?"),
        answer: L(
          "Ha. Infeksiya ostidagi doimiy tishga zarar yetkazishi mumkin, og'riq esa bolaning ovqatlanishi va uyqusiga xalaqit beradi.",
          "Да. Инфекция может повредить постоянный зуб под ним, а боль мешает ребёнку есть и спать.",
          "Yes. The infection can damage the permanent tooth underneath, and the pain gets in the way of eating and sleeping."
        ),
      },
      {
        question: L("Bolaning tishi kechasi og'risa nima qilish kerak?", "Что делать, если у ребёнка зуб болит ночью?", "What if my child's tooth hurts at night?"),
        answer: L(
          "Yuqoridagi birinchi yordam qadamlarini bajaring va +998 (95) 338-99-88 raqamiga qo'ng'iroq qiling. Klinika 24/7 ishlaydi, qo'ng'iroqda bolaning yoshi va shikoyatini ayting.",
          "Выполните шаги первой помощи выше и позвоните по номеру +998 (95) 338-99-88. Клиника работает круглосуточно, по телефону назовите возраст ребёнка и жалобу.",
          "Follow the first-aid steps above and call +998 (95) 338-99-88. The clinic is open 24/7; on the phone, give your child's age and the complaint."
        ),
      },
      {
        question: L("Bola og'riqdan keyin shifokorga bormay qo'ysa nima bo'ladi?", "Что будет, если после боли не вести ребёнка к врачу?", "What happens if I don't take my child to a dentist after the pain?"),
        answer: L(
          "Og'riq o'tib ketishi mumkin, lekin karies davom etadi. Keyinroq tish yallig'lanib, yuz shishishi mumkin va davolash murakkablashadi.",
          "Боль может пройти, но кариес продолжится. Позже зуб воспалится, может опухнуть щека, и лечение станет сложнее.",
          "The pain may stop, but the decay carries on. Later the tooth can get inflamed, the cheek may swell, and treatment becomes harder."
        ),
      },
    ],
  },
  {
    slug: "milk-shishi-flyus",
    serviceSlug: "tish-davolash",
    bookingId: "konsultatsiya-24-7",
    urgent: true,
    title: L("Milk shishi va flyus", "Флюс и опухшая десна", "Swollen gum and dental abscess"),
    seoTitle: L(
      "Milk shishdi, flyus: nima qilish kerak — shoshilinch stomatolog Jizzax | Aura Smile",
      "Флюс, опухла десна или щека: что делать — срочный стоматолог Джизак | Aura Smile",
      "Swollen gum or face (dental abscess): what to do — urgent dentist Jizzakh | Aura Smile"
    ),
    description: L(
      "Milk yoki yuz shishdi, tish atrofida yiring: bu infeksiya va kutib bo'lmaydi. Hozir nima qilish kerak va nima mumkin emas. Aura Smile Jizzax, 24/7.",
      "Опухла десна или щека, гной у зуба: это инфекция, ждать нельзя. Что делать сейчас и чего делать нельзя. Aura Smile, Джизак, круглосуточно.",
      "A swollen gum or face, or pus near a tooth, is an infection that can't wait. What to do now and what to avoid. Aura Smile, Jizzakh, open 24/7."
    ),
    keywords: L(
      "flyus, milk shishdi, yuz shishdi tish, tish yiringladi, milkda yiring, flyus nima qilish kerak, shoshilinch stomatolog Jizzax",
      "флюс, опухла десна, опухла щека из-за зуба, гной в десне, флюс что делать, срочный стоматолог Джизак",
      "dental abscess, swollen gum, swollen face tooth, pus in gum, gumboil, urgent dentist Jizzakh"
    ),
    intro: L(
      "Flyus — tish ildizi yoki milkdagi infeksiya natijasida paydo bo'lgan shish. U o'z-o'zidan o'tmaydi: yiring chiqib ketsa ham, manba tish ichida qoladi. Infeksiya tarqalmasligi uchun tishni imkon qadar tezroq ko'rsatish kerak.",
      "Флюс — это отёк из-за инфекции у корня зуба или в десне. Сам он не проходит: даже если гной вышел, источник остаётся внутри зуба. Чтобы инфекция не распространилась, зуб нужно показать врачу как можно скорее.",
      "A dental abscess is swelling caused by infection at the root of a tooth or in the gum. It doesn't go away on its own: even if the pus drains, the source stays inside the tooth. See a dentist as soon as possible so the infection doesn't spread."
    ),
    signs: [
      L("Milkda shish yoki yiringli pufakcha", "Отёк или гнойный пузырёк на десне", "A swelling or pus-filled bump on the gum"),
      L("Lunj yoki jag' shishgan", "Опухла щека или челюсть", "A swollen cheek or jaw"),
      L("Tishga tegsa qattiq og'riydi, tish 'uzunroq' tuyuladi", "Больно дотронуться до зуба, он будто «вырос»", "The tooth hurts to touch and feels 'too tall'"),
      L("Og'izda noxush ta'm, harorat", "Неприятный привкус во рту, температура", "A bad taste in the mouth, fever"),
    ],
    causes: [
      L("Davolanmagan chuqur karies yoki pulpit", "Невылеченный глубокий кариес или пульпит", "Untreated deep decay or pulpitis"),
      L("Ilgari yomon davolangan kanallar", "Плохо пролеченные ранее каналы", "Root canals that were poorly treated before"),
      L("Chiqib kelayotgan aql tishi atrofidagi yallig'lanish", "Воспаление вокруг прорезающегося зуба мудрости", "Inflammation around an erupting wisdom tooth"),
      L("Chuqur milk cho'ntaklari (parodontit)", "Глубокие пародонтальные карманы", "Deep gum pockets (periodontitis)"),
    ],
    firstAid: [
      L("Iliq tuzli suv bilan tez-tez chayqang.", "Часто полощите рот тёплой солёной водой.", "Rinse often with warm salt water."),
      L("Yuzga tashqaridan sovuq qo'ying, hech qachon isitmang.", "Прикладывайте холод снаружи и никогда не грейте.", "Apply cold to the outside of the face, and never heat it."),
      L("Shishni o'zingiz teshmang va siqmang.", "Не прокалывайте и не выдавливайте отёк сами.", "Don't pierce or squeeze the swelling yourself."),
      L("Shifokor tayinlamagan antibiotik ichmang: u faqat vaqtincha bosadi.", "Не пейте антибиотики без назначения врача: они лишь на время притупляют процесс.", "Don't take antibiotics a doctor didn't prescribe: they only hold it back for a while."),
    ],
    urgentSigns: [
      L("Shish ko'z yoki bo'yinga tarqalyapti", "Отёк переходит на глаз или шею", "The swelling is spreading to the eye or neck"),
      L("Yutish yoki og'iz ochish qiyin", "Трудно глотать или открыть рот", "It's hard to swallow or open your mouth"),
      L("Nafas olish qiyin bo'lsa, darhol 103 ga qo'ng'iroq qiling", "Если трудно дышать, сразу звоните 103", "If breathing is difficult, call 103 straight away"),
    ],
    treatment: L(
      "Rentgenda infeksiya manbasi aniqlanadi. Yiring chiqishi uchun yo'l ochiladi, kanallar tozalanib davolanadi, kerak bo'lsa shifokor dori yozib beradi. Tishni saqlab bo'lmasa, jarroh-stomatolog uni ehtiyotkorlik bilan olib tashlaydi.",
      "На рентгене находим источник инфекции. Открываем отток гною, очищаем и лечим каналы, при необходимости врач назначает лекарства. Если зуб сохранить нельзя, хирург-стоматолог бережно его удалит.",
      "An X-ray shows the source of the infection. We let the pus drain, clean and treat the canals, and the dentist prescribes medicine if needed. If the tooth can't be saved, our oral surgeon removes it carefully."
    ),
    faqs: [
      {
        question: L("Flyusda isitish mumkinmi?", "Можно ли греть флюс?", "Can I put heat on an abscess?"),
        answer: L(
          "Yo'q. Issiqlik infeksiyani tezlashtiradi va shish kattalashadi. Faqat tashqaridan sovuq qo'ying.",
          "Нет. Тепло ускоряет инфекцию, и отёк увеличивается. Только холод снаружи.",
          "No. Heat speeds up the infection and makes the swelling bigger. Use only cold, on the outside."
        ),
      },
      {
        question: L("Antibiotik ichsam o'tib ketadimi?", "Пройдёт ли флюс от антибиотика?", "Will antibiotics make it go away?"),
        answer: L(
          "Antibiotik shishni vaqtincha kamaytirishi mumkin, lekin infeksiya manbasi tish ichida qoladi. Tishni davolamasdan flyus qaytadi.",
          "Антибиотик может на время уменьшить отёк, но источник инфекции остаётся в зубе. Без лечения зуба флюс вернётся.",
          "Antibiotics can reduce the swelling for a while, but the source stays inside the tooth. Without treating the tooth, the abscess comes back."
        ),
      },
      {
        question: L("Kechasi flyus bo'lsa qabul qilasizlarmi?", "Принимаете ли вы с флюсом ночью?", "Will you see me at night with an abscess?"),
        answer: L(
          "Ha, klinika 24/7 ishlaydi. Kelishdan oldin +998 (95) 338-99-88 raqamiga qo'ng'iroq qiling.",
          "Да, клиника работает круглосуточно. Позвоните перед приходом: +998 (95) 338-99-88.",
          "Yes, the clinic is open 24/7. Call before you come: +998 (95) 338-99-88."
        ),
      },
    ],
  },
  {
    slug: "milk-qonashi",
    serviceSlug: "chistka",
    bookingId: "chistka",
    urgent: false,
    title: L("Milk qonashi", "Кровоточивость дёсен", "Bleeding gums"),
    seoTitle: L(
      "Milk qonaydi: sababi va davolash Jizzaxda | Aura Smile",
      "Кровоточат дёсны: причины и лечение в Джизаке | Aura Smile",
      "Bleeding gums: causes and treatment in Jizzakh | Aura Smile"
    ),
    description: L(
      "Tish yuvganda milk qonaydimi? Ko'pincha sababi tish toshi va milk yallig'lanishi. Professional chistka va to'g'ri parvarish bilan qonash to'xtaydi. Aura Smile, Jizzax.",
      "Кровоточат дёсны при чистке? Чаще всего причина — зубной камень и воспаление дёсен. Профессиональная чистка и правильный уход останавливают кровоточивость. Aura Smile, Джизак.",
      "Do your gums bleed when you brush? It's usually tartar and gum inflammation. A professional cleaning and the right home care stop the bleeding. Aura Smile, Jizzakh."
    ),
    keywords: L(
      "milk qonashi, milk qonaydi, tish yuvganda qon, gingivit, parodontit, milk yallig'lanishi, tish toshi, chistka Jizzax",
      "кровоточат дёсны, кровь при чистке зубов, гингивит, пародонтит, воспаление дёсен, зубной камень, чистка зубов Джизак",
      "bleeding gums, blood when brushing, gingivitis, periodontitis, gum inflammation, tartar, teeth cleaning Jizzakh"
    ),
    intro: L(
      "Sog'lom milk tish yuvganda qonamaydi. Qonash — milk yallig'langanining birinchi belgisi. Erta bosqichda (gingivit) bu to'liq tuzaladi, e'tiborsiz qolsa esa suyakka o'tib, tishlar qimirlay boshlaydi.",
      "Здоровая десна не кровоточит при чистке. Кровь — первый признак воспаления. На раннем этапе (гингивит) это полностью обратимо, а без лечения воспаление переходит на кость, и зубы начинают шататься.",
      "Healthy gums don't bleed when you brush. Bleeding is the first sign of inflammation. At the early stage (gingivitis) it's fully reversible; left alone, it reaches the bone and teeth start to loosen."
    ),
    signs: [
      L("Tish yuvganda yoki ip ishlatganda qon", "Кровь при чистке зубов или использовании нити", "Blood when brushing or flossing"),
      L("Milk qizargan va shishgan", "Покрасневшие, отёчные дёсны", "Red, puffy gums"),
      L("Og'izdan noxush hid", "Неприятный запах изо рта", "Bad breath"),
      L("Tish bo'yinlari ochilib, tishlar 'uzayib' ko'rinadi", "Оголяются шейки зубов, зубы кажутся «длиннее»", "Exposed tooth necks, teeth look 'longer'"),
    ],
    causes: [
      L("Tish toshi va karash", "Зубной камень и налёт", "Tartar and plaque"),
      L("Noto'g'ri yoki kam tish yuvish", "Неправильная или редкая чистка зубов", "Brushing too little or the wrong way"),
      L("Chekish, homiladorlik, qandli diabet", "Курение, беременность, диабет", "Smoking, pregnancy, diabetes"),
      L("Milkka botib turgan eski plomba yoki toj", "Старая пломба или коронка, которая травмирует десну", "An old filling or crown that irritates the gum"),
    ],
    firstAid: [
      L("Tish yuvishni to'xtatmang: yumshoq cho'tka bilan kuniga 2 marta, 2 daqiqadan yuving.", "Не бросайте чистку: мягкой щёткой 2 раза в день по 2 минуты.", "Keep brushing: a soft brush, twice a day, for 2 minutes."),
      L("Tishlar orasini kuniga bir marta ip bilan tozalang.", "Раз в день очищайте промежутки нитью.", "Clean between your teeth once a day with floss."),
      L("Iliq tuzli suv yoki dorixonadagi chayqash vositasidan foydalaning.", "Полощите рот тёплой солёной водой или аптечным ополаскивателем.", "Rinse with warm salt water or a pharmacy mouthwash."),
    ],
    urgentSigns: [
      L("Milk o'z-o'zidan, tegmasa ham qonaydi", "Дёсны кровоточат сами, без прикосновения", "Gums bleed on their own, without being touched"),
      L("Tishlar qimirlay boshladi", "Зубы начали шататься", "Teeth have started to loosen"),
      L("Milkda yiring yoki shish bor", "На десне гной или отёк", "There's pus or swelling on the gum"),
    ],
    treatment: L(
      "Avval milk holati tekshiriladi. Keyin ultratovush bilan tish toshi, AirFlow bilan karash olinadi va tishlar silliqlanadi. Uyda qanday parvarish qilishni ko'rsatib beramiz. Ko'pincha qonash 1–2 hafta ichida to'xtaydi.",
      "Сначала оцениваем состояние дёсен. Затем ультразвуком снимаем камень, AirFlow убирает налёт, зубы полируются. Показываем, как ухаживать дома. Обычно кровоточивость проходит за 1–2 недели.",
      "We check your gums first. Then ultrasound removes the tartar, AirFlow removes stains and plaque, and the teeth are polished. We show you how to care for them at home. Bleeding usually stops within 1–2 weeks."
    ),
    faqs: [
      {
        question: L("Milk qonasa tish yuvishni to'xtatish kerakmi?", "Если дёсны кровоточат, перестать чистить зубы?", "Should I stop brushing if my gums bleed?"),
        answer: L(
          "Yo'q. Karash qolsa, yallig'lanish kuchayadi. Yumshoq cho'tka bilan ehtiyotkorlik bilan yuvishda davom eting.",
          "Нет. Если налёт остаётся, воспаление усиливается. Продолжайте аккуратно чистить мягкой щёткой.",
          "No. If plaque stays on the teeth, the inflammation gets worse. Keep brushing gently with a soft brush."
        ),
      },
      {
        question: L("Homiladorlikda milk qonashi normalmi?", "Нормально ли, что дёсны кровоточат при беременности?", "Is it normal for gums to bleed during pregnancy?"),
        answer: L(
          "Gormonlar sababli ko'p uchraydi, lekin e'tiborsiz qoldirmang. Professional chistka homiladorlikda xavfsiz va foydali. Shifokorga muddatingizni ayting.",
          "Из-за гормонов это частое явление, но оставлять его без внимания нельзя. Профессиональная чистка при беременности безопасна и полезна. Сообщите врачу срок.",
          "It's common because of hormones, but don't ignore it. A professional cleaning is safe and helpful during pregnancy. Tell the dentist how far along you are."
        ),
      },
      {
        question: L("Chistkani qanchada bir marta qilish kerak?", "Как часто нужна профессиональная чистка?", "How often should I have a professional cleaning?"),
        answer: L(
          "Odatda har 6 oyda. Milk muammosi bo'lsa, shifokor tez-tezroq tavsiya qilishi mumkin.",
          "Обычно раз в 6 месяцев. При проблемах с дёснами врач может рекомендовать чаще.",
          "Usually every 6 months. With gum problems the dentist may suggest more often."
        ),
      },
    ],
  },
  {
    slug: "tish-sindi",
    serviceSlug: "restavratsiya-plomba",
    bookingId: "restavratsiya-plomba",
    urgent: false,
    title: L("Tish sindi yoki plomba tushdi", "Скол зуба или выпала пломба", "Broken tooth or lost filling"),
    seoTitle: L(
      "Tish sindi, ushaldi yoki plomba tushdi — tiklash Jizzaxda | Aura Smile",
      "Откололся зуб или выпала пломба — восстановление в Джизаке | Aura Smile",
      "Chipped or broken tooth, lost filling — repair in Jizzakh | Aura Smile"
    ),
    description: L(
      "Tishning bir qismi sindi yoki plomba tushib ketdimi? Nima qilish kerak va tishni qanday tiklaymiz: plomba, restavratsiya yoki toj. Aura Smile, Jizzax.",
      "Откололся кусочек зуба или выпала пломба? Что делать и как мы восстановим зуб: пломба, реставрация или коронка. Aura Smile, Джизак.",
      "Chipped a tooth or lost a filling? What to do and how we repair it: a filling, a restoration or a crown. Aura Smile, Jizzakh."
    ),
    keywords: L(
      "tish sindi, tish ushaldi, old tish sindi, plomba tushdi, plomba tushib ketdi nima qilish kerak, tish restavratsiyasi Jizzax",
      "откололся зуб, скол переднего зуба, сломался зуб, выпала пломба что делать, реставрация зуба Джизак",
      "chipped tooth, broken front tooth, cracked tooth, lost filling what to do, tooth restoration Jizzakh"
    ),
    intro: L(
      "Tish qattiq narsani chaynaganda, zarbadan yoki ichidan karies yemirganda sinadi. Og'rimasa ham, ochiq qolgan tish tez yemiriladi va infeksiya ichkariga kiradi. Qancha erta kelsangiz, tiklash shuncha oddiy bo'ladi.",
      "Зуб ломается от твёрдой пищи, удара или когда кариес разрушил его изнутри. Даже если не болит, открытый зуб быстро разрушается, и инфекция проникает внутрь. Чем раньше вы придёте, тем проще восстановление.",
      "Teeth break on hard food, from a knock, or when decay has weakened them from inside. Even if it doesn't hurt, an exposed tooth breaks down fast and lets infection in. The sooner you come, the simpler the repair."
    ),
    signs: [
      L("Tishda o'tkir qirra yoki chuqurcha seziladi", "Острый край или ямка на зубе", "A sharp edge or a hole in the tooth"),
      L("Tish sovuq-issiqqa sezgir bo'lib qoldi", "Зуб стал реагировать на холодное и горячее", "The tooth has become sensitive to hot and cold"),
      L("Ovqat tiqiladi", "Застревает еда", "Food gets stuck"),
      L("Old tishda ko'rinadigan nuqson", "Заметный дефект переднего зуба", "A visible gap in a front tooth"),
    ],
    causes: [
      L("Eski plomba ostidagi karies", "Кариес под старой пломбой", "Decay under an old filling"),
      L("Qattiq ovqat: yong'oq, suyak, muz", "Твёрдая еда: орехи, кости, лёд", "Hard food: nuts, bones, ice"),
      L("Zarba yoki yiqilish", "Удар или падение", "A knock or a fall"),
      L("Kechasi tish g'ijirlatish", "Скрежет зубами по ночам", "Grinding your teeth at night"),
    ],
    firstAid: [
      L("Sinib tushgan bo'lakni saqlang va o'zingiz bilan olib keling.", "Сохраните отколовшийся кусочек и принесите с собой.", "Keep the broken piece and bring it with you."),
      L("O'sha tomonda chaynamang, qattiq va yopishqoq ovqatdan saqlaning.", "Не жуйте на этой стороне, избегайте твёрдого и липкого.", "Don't chew on that side, and avoid hard and sticky food."),
      L("O'tkir qirra tilni tirnasa, ustiga toza mum yoki saqich yopishtirib turing.", "Если острый край царапает язык, прикройте его воском или жвачкой без сахара.", "If a sharp edge scratches your tongue, cover it with dental wax or sugar-free gum."),
    ],
    urgentSigns: [
      L("Tish ichidagi qizil nuqta (nerv) ko'rinib qoldi", "Виден красный участок внутри зуба (нерв)", "You can see a red spot inside the tooth (the nerve)"),
      L("Kuchli og'riq yoki qon ketyapti", "Сильная боль или кровотечение", "Strong pain or bleeding"),
      L("Zarbadan keyin tish qimirlayapti yoki joyidan chiqdi", "После удара зуб шатается или выбит", "After a knock the tooth is loose or knocked out"),
    ],
    treatment: L(
      "Kichik sinish zamonaviy kompozit bilan bir tashrifda tiklanadi, rangi tishga moslanadi. Tish yarmidan ko'pi yemirilgan bo'lsa, uni mustahkam toj bilan yopish tavsiya qilinadi. Avval rentgenda nerv zararlanmaganini tekshiramiz.",
      "Небольшой скол восстанавливаем композитом за один визит, цвет подбирается под зуб. Если разрушено больше половины зуба, надёжнее закрыть его коронкой. Сначала проверяем на рентгене, не задет ли нерв.",
      "A small chip is rebuilt with tooth-coloured composite in one visit. If more than half the tooth is gone, a crown protects it better. We check the nerve on an X-ray first."
    ),
    faqs: [
      {
        question: L("Sinib tushgan bo'lakni yopishtirish mumkinmi?", "Можно ли приклеить отколовшийся кусочек?", "Can the broken piece be glued back?"),
        answer: L(
          "Ba'zan mumkin, ayniqsa old tishlarda. Bo'lakni toza, nam idishda olib keling, shifokor baholaydi.",
          "Иногда да, особенно на передних зубах. Принесите кусочек в чистом влажном контейнере, врач оценит.",
          "Sometimes, especially on front teeth. Bring the piece in a clean, moist container and the dentist will check."
        ),
      },
      {
        question: L("Plomba tushdi, lekin og'rimayapti. Shoshilish kerakmi?", "Выпала пломба, но не болит. Нужно спешить?", "My filling fell out but it doesn't hurt. Is it urgent?"),
        answer: L(
          "Bir-ikki kun ichida keling. Ochiq bo'shliqqa ovqat va bakteriyalar kiradi, karies chuqurlashib, og'riq va kanal davolashga olib kelishi mumkin.",
          "Приходите в ближайшие день-два. В открытую полость попадают еда и бактерии, кариес углубляется и может дойти до нерва.",
          "Come within a day or two. Food and bacteria get into the open cavity, and decay can go deeper and reach the nerve."
        ),
      },
    ],
  },
  {
    slug: "tish-sezuvchanligi",
    serviceSlug: "tish-davolash",
    bookingId: "tish-davolash",
    urgent: false,
    title: L("Sovuq-issiqqa sezuvchanlik", "Чувствительность зубов", "Sensitive teeth"),
    seoTitle: L(
      "Tish sovuq-issiqdan zirqiraydi: sababi va davolash | Aura Smile Jizzax",
      "Зубы реагируют на холодное и горячее: причины и лечение | Aura Smile Джизак",
      "Teeth sensitive to cold and hot: causes and treatment | Aura Smile Jizzakh"
    ),
    description: L(
      "Sovuq suv yoki shirinlikdan tish qisqa zirqiraydimi? Sabablari: karies, emal yupqalashuvi, milk tushishi. Qanday davolanadi va uyda nima qilish mumkin. Aura Smile, Jizzax.",
      "Зубы ноют от холодной воды или сладкого? Причины: кариес, истончение эмали, оголение шеек. Как лечим и что делать дома. Aura Smile, Джизак.",
      "Do your teeth twinge with cold water or sweets? Causes include decay, thin enamel and receding gums. How we treat it and what helps at home. Aura Smile, Jizzakh."
    ),
    keywords: L(
      "tish sezuvchanligi, tish sovuqdan og'riydi, tish issiqdan og'riydi, emal yupqalashgan, giperesteziya, tish shirinlikdan og'riydi",
      "чувствительность зубов, зуб болит от холодного, зуб реагирует на горячее, гиперестезия, истончение эмали",
      "sensitive teeth, tooth hurts with cold, tooth hurts with hot, dentin hypersensitivity, thin enamel"
    ),
    intro: L(
      "Sovuq, issiq yoki shirindan bir necha soniya zirqirash ko'pincha emal ostidagi dentin ochilganini bildiradi. Agar og'riq uzoq davom etsa yoki o'z-o'zidan boshlansa, bu endi sezuvchanlik emas, karies yoki pulpit bo'lishi mumkin.",
      "Короткая резкая боль от холодного, горячего или сладкого чаще всего значит, что под эмалью открылся дентин. Если боль долгая или возникает сама, это уже не чувствительность, а кариес или пульпит.",
      "A short, sharp twinge from cold, hot or sweet usually means the dentin under the enamel is exposed. If the pain lingers or starts on its own, it's probably decay or pulpitis rather than sensitivity."
    ),
    signs: [
      L("Sovuq suv yoki havodan qisqa o'tkir og'riq", "Короткая резкая боль от холодной воды или воздуха", "A short, sharp pain from cold water or air"),
      L("Shirin yoki nordon ovqatdan zirqirash", "Ноет от сладкого или кислого", "A twinge from sweet or sour food"),
      L("Tish yuvganda noqulaylik", "Неприятно чистить зубы", "Discomfort when brushing"),
    ],
    causes: [
      L("Boshlang'ich karies", "Начальный кариес", "Early decay"),
      L("Milk tushib, tish bo'yni ochilgan", "Оголились шейки зубов", "Gums have receded and exposed the tooth neck"),
      L("Qattiq cho'tka yoki abraziv pasta", "Жёсткая щётка или абразивная паста", "A hard toothbrush or abrasive toothpaste"),
      L("Nordon ichimliklar va tish g'ijirlatish", "Кислые напитки и скрежет зубами", "Acidic drinks and teeth grinding"),
    ],
    firstAid: [
      L("Sezgir tishlar uchun pasta ishlating, bir necha hafta muntazam.", "Пользуйтесь пастой для чувствительных зубов несколько недель подряд.", "Use a toothpaste for sensitive teeth every day for a few weeks."),
      L("Yumshoq cho'tkaga o'ting, tishni ishqalamasdan yuving.", "Перейдите на мягкую щётку и не трите зубы с силой.", "Switch to a soft brush and don't scrub hard."),
      L("Nordon ichimlikdan keyin darhol tish yuvmang, 30 daqiqa kuting.", "Не чистите зубы сразу после кислых напитков, подождите 30 минут.", "Don't brush straight after acidic drinks: wait 30 minutes."),
    ],
    urgentSigns: [
      L("Og'riq bir daqiqadan uzoq davom etadi", "Боль длится дольше минуты", "The pain lasts longer than a minute"),
      L("Tish o'z-o'zidan yoki kechasi og'riydi", "Зуб болит сам по себе или ночью", "The tooth hurts on its own or at night"),
    ],
    treatment: L(
      "Avval sababni aniqlaymiz: karies bo'lsa, u davolanadi va plomba qo'yiladi. Emal yoki tish bo'yni sezgir bo'lsa, maxsus himoya laklari va remineralizatsiya qo'llanadi, kerak bo'lsa ochiq bo'yin yopiladi. Tish g'ijirlatganlarga kechki kapa tavsiya qilinadi.",
      "Сначала находим причину: если это кариес, лечим и ставим пломбу. Если чувствительны эмаль или шейки, применяем защитные лаки и реминерализацию, при необходимости закрываем оголённую шейку. Тем, кто скрипит зубами, рекомендуем ночную капу.",
      "We find the cause first: decay is treated and filled. For sensitive enamel or exposed necks we use protective varnishes and remineralisation, and cover the exposed area if needed. If you grind your teeth, we recommend a night guard."
    ),
    faqs: [
      {
        question: L("Sezuvchanlik o'z-o'zidan o'tadimi?", "Пройдёт ли чувствительность сама?", "Will sensitivity go away on its own?"),
        answer: L(
          "Yengil holatda maxsus pasta yordam beradi. Agar 2–3 haftada yaxshilanmasa yoki kuchaysa, karies bor-yo'qligini tekshirish kerak.",
          "В лёгких случаях помогает специальная паста. Если за 2–3 недели не стало лучше или стало хуже, нужно проверить зуб на кариес.",
          "In mild cases a special toothpaste helps. If it doesn't improve in 2–3 weeks, or gets worse, have the tooth checked for decay."
        ),
      },
      {
        question: L("Oqartirishdan keyin tishlar sezgir bo'ladimi?", "Бывает ли чувствительность после отбеливания?", "Do teeth get sensitive after whitening?"),
        answer: L(
          "Ba'zan bir-ikki kun yengil sezuvchanlik bo'ladi va o'tib ketadi. Oqartirishdan oldin shifokor tishlarni tekshiradi.",
          "Иногда день-два бывает лёгкая чувствительность, и она проходит. Перед отбеливанием врач осматривает зубы.",
          "Sometimes there's mild sensitivity for a day or two, and it passes. The dentist checks your teeth before whitening."
        ),
      },
    ],
  },
  {
    slug: "aql-tishi",
    serviceSlug: "tish-davolash",
    bookingId: "konsultatsiya-24-7",
    urgent: false,
    title: L("Aql tishi og'rig'i", "Боль от зуба мудрости", "Wisdom tooth pain"),
    seoTitle: L(
      "Aql tishi og'riyapti yoki chiqyapti: nima qilish kerak | Aura Smile Jizzax",
      "Болит зуб мудрости: что делать, лечение или удаление | Aura Smile Джизак",
      "Wisdom tooth pain: what to do, treat or remove | Aura Smile Jizzakh"
    ),
    description: L(
      "Aql tishi chiqayotganda milk shishadi, og'riydi, og'iz ochish qiyinlashadi. Qachon davolanadi, qachon olib tashlanadi. Rentgen va jarroh-stomatolog Aura Smile, Jizzaxda.",
      "Когда режется зуб мудрости, опухает десна, больно открывать рот. Когда его лечат, а когда удаляют. Рентген и хирург-стоматолог в Aura Smile, Джизак.",
      "When a wisdom tooth comes through, the gum swells and it can hurt to open your mouth. When it's treated and when it's removed. X-ray and oral surgeon at Aura Smile, Jizzakh."
    ),
    keywords: L(
      "aql tishi, aql tishi og'riyapti, aql tishi chiqyapti, aql tishini olish Jizzax, aql tishi milki shishdi, perikoronarit",
      "зуб мудрости болит, режется зуб мудрости, удаление зуба мудрости Джизак, опухла десна у зуба мудрости, перикоронарит",
      "wisdom tooth pain, wisdom tooth coming in, wisdom tooth removal Jizzakh, swollen gum wisdom tooth, pericoronitis"
    ),
    intro: L(
      "Aql tishlari odatda 17–25 yoshda chiqadi va ko'pincha jag'da joy yetmaydi. Shunda tish yarim chiqib qoladi, ustidagi milk yallig'lanadi yoki tish qo'shni tishga tirab o'sadi. Rentgen snimkasi tishni qoldirish yoki olish kerakligini ko'rsatadi.",
      "Зубы мудрости обычно прорезаются в 17–25 лет, и им часто не хватает места. Тогда зуб прорезается частично, десна над ним воспаляется, или он упирается в соседний зуб. Рентген показывает, оставить зуб или удалить.",
      "Wisdom teeth usually come through between 17 and 25, and there's often not enough room. The tooth only half erupts, the gum over it gets inflamed, or it pushes against the next tooth. An X-ray shows whether to keep it or take it out."
    ),
    signs: [
      L("Eng orqa tish atrofida milk shishgan va og'riydi", "Отёк и боль десны за последним зубом", "A swollen, painful gum behind your last tooth"),
      L("Og'iz ochish yoki yutish qiyin", "Трудно открывать рот или глотать", "It's hard to open your mouth or swallow"),
      L("Og'riq quloq yoki tomoqqa tarqaladi", "Боль отдаёт в ухо или горло", "Pain spreading to the ear or throat"),
      L("Noxush ta'm yoki hid", "Неприятный привкус или запах", "A bad taste or smell"),
    ],
    causes: [
      L("Jag'da joy yetishmasligi", "Не хватает места в челюсти", "Not enough room in the jaw"),
      L("Tish ustidagi milk 'qalpoq'i ostida ovqat to'planishi", "Под «капюшоном» десны скапливается еда", "Food collecting under the flap of gum over the tooth"),
      L("Aql tishida yoki qo'shni tishda karies", "Кариес зуба мудрости или соседнего зуба", "Decay in the wisdom tooth or the tooth next to it"),
    ],
    firstAid: [
      L("Ovqatdan keyin iliq tuzli suv bilan yaxshilab chayqang.", "После еды тщательно полощите рот тёплой солёной водой.", "Rinse well with warm salt water after eating."),
      L("Og'riq qoldiruvchini qadoqdagi ko'rsatma bo'yicha iching.", "Примите обезболивающее по инструкции на упаковке.", "Take a painkiller as the package directs."),
      L("Yuzni isitmang, tashqaridan sovuq qo'ying.", "Не грейте щёку, прикладывайте холод снаружи.", "Don't heat your cheek; apply cold to the outside."),
    ],
    urgentSigns: [
      L("Og'iz deyarli ochilmayapti", "Рот почти не открывается", "You can barely open your mouth"),
      L("Shish lunj yoki bo'yinga tarqalyapti, harorat bor", "Отёк переходит на щёку или шею, есть температура", "Swelling spreading to the cheek or neck, or a fever"),
    ],
    treatment: L(
      "Rentgen snimkasida tishning holati va ildizlari ko'riladi. Tish to'g'ri o'sayotgan bo'lsa, milk yallig'lanishi davolanadi va tish qoldiriladi. Joy bo'lmasa yoki qo'shni tishga zarar bersa, jarroh-stomatolog uni og'riqsizlantirish ostida olib tashlaydi va parvarish bo'yicha tavsiya beradi.",
      "На рентгене смотрим положение зуба и корней. Если зуб растёт правильно, лечим воспаление десны и зуб оставляем. Если места нет или он вредит соседнему зубу, хирург-стоматолог удаляет его под анестезией и объясняет, как ухаживать после удаления.",
      "The X-ray shows the tooth's position and roots. If it's growing straight, we treat the gum inflammation and keep the tooth. If there's no room or it's harming the next tooth, our oral surgeon removes it under local anaesthetic and explains the aftercare."
    ),
    faqs: [
      {
        question: L("Aql tishini albatta olish kerakmi?", "Зуб мудрости обязательно удалять?", "Do wisdom teeth always have to come out?"),
        answer: L(
          "Yo'q. To'g'ri chiqqan, tozalanadigan va qo'shni tishga xalaqit bermaydigan aql tishi qoldiriladi. Qarorni rentgen ko'rib shifokor qabul qiladi.",
          "Нет. Если зуб прорезался правильно, его можно чистить и он не мешает соседним, его оставляют. Решение врач принимает по рентгену.",
          "No. A wisdom tooth that came through straight, can be cleaned and doesn't harm its neighbour is kept. The dentist decides from the X-ray."
        ),
      },
      {
        question: L("Shish bor paytda tishni olish mumkinmi?", "Можно ли удалять зуб мудрости при отёке?", "Can it be removed while it's swollen?"),
        answer: L(
          "Ba'zan avval yallig'lanish bosiladi, keyin tish olinadi. Shifokor ko'rib, xavfsiz yo'lni tanlaydi.",
          "Иногда сначала снимают воспаление, а потом удаляют зуб. Врач осмотрит и выберет безопасный вариант.",
          "Sometimes the inflammation is calmed first and the tooth is removed afterwards. The dentist will check and choose the safe option."
        ),
      },
    ],
  },
  {
    slug: "ogiz-hidi",
    serviceSlug: "chistka",
    bookingId: "chistka",
    urgent: false,
    title: L("Og'izdan noxush hid", "Неприятный запах изо рта", "Bad breath"),
    seoTitle: L(
      "Og'izdan noxush hid: sababi va qanday yo'qotiladi | Aura Smile Jizzax",
      "Неприятный запах изо рта: причины и как избавиться | Aura Smile Джизак",
      "Bad breath: causes and how to get rid of it | Aura Smile Jizzakh"
    ),
    description: L(
      "Og'izdan doimiy noxush hid ko'pincha tish toshi, milk yallig'lanishi yoki karies sababli bo'ladi. Professional chistka va davolash bilan qanday yo'qotiladi. Aura Smile, Jizzax.",
      "Постоянный неприятный запах изо рта чаще всего связан с зубным камнем, воспалением дёсен или кариесом. Как избавиться с помощью чистки и лечения. Aura Smile, Джизак.",
      "Persistent bad breath usually comes from tartar, gum inflammation or decay. How a professional cleaning and treatment get rid of it. Aura Smile, Jizzakh."
    ),
    keywords: L(
      "og'izdan hid, og'iz hidi, og'izdan noxush hid sababi, galitoz, tish toshi, chistka Jizzax",
      "запах изо рта, неприятный запах изо рта причины, галитоз, зубной камень, чистка зубов Джизак",
      "bad breath, halitosis, bad breath causes, tartar, teeth cleaning Jizzakh"
    ),
    intro: L(
      "Ko'p hollarda og'iz hidi og'izning o'zida paydo bo'ladi: tish toshi, milk cho'ntaklari, karies yoki til ustidagi karashda bakteriyalar ko'payadi. Saqich va chayqash vositalari hidni faqat qisqa vaqtga yashiradi.",
      "В большинстве случаев запах возникает в самом рту: бактерии размножаются в зубном камне, карманах дёсен, кариозных полостях и налёте на языке. Жвачка и ополаскиватели лишь ненадолго маскируют запах.",
      "Most bad breath starts in the mouth itself: bacteria grow in tartar, gum pockets, cavities and the coating on the tongue. Gum and mouthwash only hide the smell for a short time."
    ),
    signs: [
      L("Hid tish yuvgandan keyin ham tez qaytadi", "Запах быстро возвращается даже после чистки", "The smell comes back soon after brushing"),
      L("Og'izda noxush ta'm", "Неприятный привкус во рту", "A bad taste in the mouth"),
      L("Til ustida oq yoki sarg'ish karash", "Белый или желтоватый налёт на языке", "A white or yellowish coating on the tongue"),
    ],
    causes: [
      L("Tish toshi va milk yallig'lanishi", "Зубной камень и воспаление дёсен", "Tartar and gum inflammation"),
      L("Karies va eski plombalar ostida qolgan ovqat", "Кариес и еда под старыми пломбами", "Decay and food trapped under old fillings"),
      L("Til karashi, og'iz qurishi", "Налёт на языке, сухость во рту", "A coated tongue, dry mouth"),
      L("Ba'zan oshqozon yoki LOR kasalliklari", "Иногда заболевания желудка или ЛОР-органов", "Sometimes stomach, nose or throat conditions"),
    ],
    firstAid: [
      L("Kuniga 2 marta tish yuving va tilni ham tozalang.", "Чистите зубы 2 раза в день и очищайте язык.", "Brush twice a day and clean your tongue too."),
      L("Tishlar orasini ip bilan tozalang.", "Очищайте промежутки между зубами нитью.", "Floss between your teeth."),
      L("Ko'proq suv iching.", "Пейте больше воды.", "Drink more water."),
    ],
    urgentSigns: [
      L("Hid bilan birga milk qonaydi yoki tishlar qimirlaydi", "Вместе с запахом кровоточат дёсны или шатаются зубы", "Along with the smell, gums bleed or teeth feel loose"),
    ],
    treatment: L(
      "Shifokor og'izni ko'rib, hid manbasini topadi. Tish toshi va karash professional chistka bilan olinadi, karies va eskirgan plombalar davolanadi. Sabab og'izda bo'lmasa, qaysi mutaxassisga borishni aytamiz.",
      "Врач осматривает рот и находит источник запаха. Камень и налёт снимаем профессиональной чисткой, кариес и старые пломбы лечим. Если причина не во рту, подскажем, к какому специалисту обратиться.",
      "The dentist examines your mouth and finds the source. Tartar and plaque are removed with a professional cleaning, and decay and worn fillings are treated. If the cause isn't in the mouth, we'll tell you which specialist to see."
    ),
    faqs: [
      {
        question: L("Chistkadan keyin hid yo'qoladimi?", "Пройдёт ли запах после чистки?", "Will the smell go after a cleaning?"),
        answer: L(
          "Sabab tish toshi va milk bo'lsa, ko'pincha ha. Karies yoki eski plomba bo'lsa, ular ham davolanishi kerak.",
          "Если причина в камне и дёснах, чаще всего да. Если есть кариес или старые пломбы, их тоже нужно вылечить.",
          "If tartar and gums are the cause, usually yes. If there's decay or old fillings, those need treating too."
        ),
      },
    ],
  },
];

export const getProblemBySlug = (slug) => PROBLEMS.find((p) => p.slug === slug);

export const PROBLEM_SLUGS = PROBLEMS.map((p) => p.slug);

export const PROBLEMS_HUB = {
  title: L("Tish muammolari", "Проблемы с зубами", "Dental problems"),
  seoTitle: L(
    "Tish og'rig'i va boshqa tish muammolari: nima qilish kerak | Aura Smile Jizzax",
    "Зубная боль и другие проблемы с зубами: что делать | Aura Smile Джизак",
    "Toothache and other dental problems: what to do | Aura Smile Jizzakh"
  ),
  description: L(
    "Tish og'rig'i, bolada tish og'rig'i, flyus, milk qonashi, singan tish, sezuvchanlik, aql tishi va og'iz hidi: belgilar, birinchi yordam va davolash. Aura Smile Jizzaxda 24/7.",
    "Зубная боль, боль у ребёнка, флюс, кровоточивость дёсен, скол зуба, чувствительность, зуб мудрости и запах изо рта: признаки, первая помощь и лечение. Aura Smile в Джизаке, 24/7.",
    "Toothache, a child's toothache, abscess, bleeding gums, broken teeth, sensitivity, wisdom teeth and bad breath: signs, first aid and treatment. Aura Smile in Jizzakh, open 24/7."
  ),
  keywords: L(
    "tish og'rig'i, bolada tish og'rig'i, tish muammolari, flyus, milk qonashi, tish sindi, aql tishi, og'iz hidi, stomatolog Jizzax",
    "зубная боль, зубная боль у ребёнка, проблемы с зубами, флюс, кровоточат дёсны, скол зуба, зуб мудрости, запах изо рта, стоматолог Джизак",
    "toothache, child toothache, dental problems, abscess, bleeding gums, broken tooth, wisdom tooth, bad breath, dentist Jizzakh"
  ),
  lead: L(
    "Muammoingizni tanlang: belgilari, hozir nima qilish mumkinligi va qanday davolanishini ko'rasiz. Shoshilinch holatda kechasi ham qo'ng'iroq qiling.",
    "Выберите свою проблему: узнаете признаки, что можно сделать прямо сейчас и как это лечится. В срочном случае звоните даже ночью.",
    "Pick your problem to see the signs, what you can do right now and how it's treated. If it's urgent, call us, even at night."
  ),
};
