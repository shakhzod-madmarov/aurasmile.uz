export const BOOKING_UI = {
  title: { uz: "Qabulga yozilish", ru: "Запись на приём", en: "Book a visit" },
  subtitle: {
    uz: "Xizmat, kun va vaqtni tanlang. Administrator qo'ng'iroq qilib, qabulni tasdiqlaydi va sizga mos shifokorni belgilaydi.",
    ru: "Выберите услугу, день и время. Администратор перезвонит, подтвердит запись и подберёт вам врача.",
    en: "Choose a treatment, day and time. Our administrator will call to confirm and match you with the right doctor.",
  },
  handoffSubtitle: {
    uz: "Xizmat, qulay kun va vaqtni tanlab so‘rov tayyorlang — Telegram (@Jizzaxstoma) yoki 24/7 telefon orqali tasdiqlab beramiz.",
    ru: "Выберите услугу, день и время и оформите заявку — подтвердим удобный приём через Telegram (@Jizzaxstoma) или по телефону 24/7.",
    en: "Choose a treatment, day and time to prepare your visit request — confirm directly via Telegram (@Jizzaxstoma) or our 24/7 phones.",
  },
  loading: {
    uz: "Bo'sh vaqtlar yuklanmoqda…",
    ru: "Загружаем свободное время…",
    en: "Loading available times…",
  },
  fields: {
    service: { uz: "Xizmat", ru: "Услуга", en: "Treatment" },
    date: { uz: "Kun", ru: "День", en: "Day" },
    time: { uz: "Vaqt", ru: "Время", en: "Time" },
    details: { uz: "Bemor ma'lumotlari", ru: "Данные пациента", en: "Patient details" },
    name: { uz: "Ism va familiya", ru: "Имя и фамилия", en: "Full name" },
    phone: { uz: "Telefon raqami", ru: "Номер телефона", en: "Phone number" },
    dob: { uz: "Tug'ilgan sana", ru: "Дата рождения", en: "Date of birth" },
    note: {
      uz: "Shikoyat yoki izoh (ixtiyoriy)",
      ru: "Жалоба или комментарий (необязательно)",
      en: "Symptoms or comment (optional)",
    },
  },
  placeholders: {
    name: { uz: "Azizbek Karimov", ru: "Азизбек Каримов", en: "Azizbek Karimov" },
    note: {
      uz: "Masalan: pastki o'ng tish sovuqdan og'riydi",
      ru: "Например: нижний зуб справа болит от холодного",
      en: "For example: lower right tooth hurts with cold drinks",
    },
  },
  moreDays: { uz: "Keyingi kunlarni ko'rsatish", ru: "Показать ещё дни", en: "Show more days" },
  chosen: { uz: "Tanlangan vaqt", ru: "Выбранное время", en: "Your time" },
  notChosen: { uz: "Vaqt hali tanlanmagan", ru: "Время ещё не выбрано", en: "No time chosen yet" },
  submit: { uz: "Qabulga yozilish", ru: "Записаться", en: "Book a visit" },
  submitHandoff: { uz: "Qabulga so'rov tayyorlash", ru: "Сформировать заявку", en: "Prepare appointment request" },
  submitting: { uz: "Yuborilmoqda…", ru: "Отправляем…", en: "Sending…" },
  privacy: {
    uz: "Ma'lumotlaringiz faqat klinikaga boradi.",
    ru: "Ваши данные получает только клиника.",
    en: "Your details go only to the clinic.",
  },
  privacyHandoff: {
    uz: "So'rov matni faqat Telegram (@Jizzaxstoma) yoki qo'ng'iroq orqali tasdiqlash uchun tayyorlanadi.",
    ru: "Готовая заявка остаётся у вас для подтверждения в Telegram (@Jizzaxstoma) или по телефону.",
    en: "Your request summary stays in your browser so you can send it on Telegram (@Jizzaxstoma) or confirm by call.",
  },
  urgent: {
    uz: "Tish qattiq og'riyaptimi? Navbat kutmang, qo'ng'iroq qiling. Kechasi ham ishlaymiz:",
    ru: "Сильно болит зуб? Не ждите записи, звоните. Мы работаем и ночью:",
    en: "Bad toothache? Don't wait for a slot, call us. We're open at night too:",
  },
  closed: {
    subtitle: {
      uz: "Qo'ng'iroq qiling, sizga qulay kun va vaqtni belgilaymiz.",
      ru: "Позвоните, и мы подберём удобные день и время.",
      en: "Call us and we'll find a day and time that suits you.",
    },
    title: {
      uz: "Aura Smile qabulxonasi",
      ru: "Регистратура Aura Smile",
      en: "Aura Smile reception",
    },
    text: {
      uz: "Asosiy raqamga tunu kun qo‘ng‘iroq qilishingiz mumkin. Agar liniya band bo‘lsa, ikkinchi raqamni sinab ko‘ring.",
      ru: "По основному номеру можно звонить круглосуточно. Если линия занята, попробуйте второй номер.",
      en: "Call the main number any time, day or night. If the line is busy, try our second number.",
    },
  },
  sent: {
    title: {
      uz: "So'rovingiz klinikaga yuborildi",
      ru: "Заявка отправлена в клинику",
      en: "Your request has been sent to the clinic",
    },
    text: {
      uz: "Administrator qo'ng'iroq qilib, vaqtni tasdiqlaydi.",
      ru: "Администратор перезвонит и подтвердит время.",
      en: "Our administrator will call you to confirm the time.",
    },
    telegram: {
      uz: "Eslatmani Telegramda olish",
      ru: "Получить напоминание в Telegram",
      en: "Get a reminder on Telegram",
    },
    again: { uz: "Yana bir kishini yozish", ru: "Записать ещё одного человека", en: "Book for someone else" },
  },
  handoff: {
    title: {
      uz: "So'rovingiz tayyor — vaqtni tasdiqlang",
      ru: "Заявка готова — подтвердите время",
      en: "Request prepared — confirm your slot",
    },
    text: {
      uz: "Avtomatik onlayn jadval hozircha yopiq, shuning uchun tayyor so‘rov matnini nusxalab Telegram (@Jizzaxstoma) ga yuboring yoki 24/7 raqamlarimizga qo‘ng‘iroq qiling.",
      ru: "Автоматическая онлайн-синхронизация расписания сейчас отключена — скопируйте текст заявки в Telegram (@Jizzaxstoma) или позвоните по круглосуточным номерам.",
      en: "Automatic online calendar sync is currently off, so copy your prepared summary to Telegram (@Jizzaxstoma) or call our 24/7 reception below.",
    },
    copyBtn: { uz: "Matnni nusxalash", ru: "Скопировать заявку", en: "Copy summary" },
    copiedBtn: { uz: "Nusxalandi!", ru: "Скопировано!", en: "Copied!" },
    telegramBtn: { uz: "Telegramga o'tish (@Jizzaxstoma)", ru: "Открыть Telegram (@Jizzaxstoma)", en: "Open Telegram (@Jizzaxstoma)" },
  },
  undelivered: {
    uz: "So'rov klinikaga yetib borganini tasdiqlay olmadik. Qo'ng'iroq qiling, vaqtni telefonda belgilaymiz:",
    ru: "Не удалось подтвердить, что заявка дошла до клиники. Позвоните, запишем по телефону:",
    en: "We couldn't confirm that the clinic got your request. Please call and we'll book you by phone:",
  },
  errors: {
    name: { uz: "Ism va familiyani yozing.", ru: "Укажите имя и фамилию.", en: "Enter the patient's full name." },
    phone: {
      uz: "Raqamni to'liq yozing: +998 (XX) XXX-XX-XX.",
      ru: "Введите номер полностью: +998 (XX) XXX-XX-XX.",
      en: "Enter the full number: +998 (XX) XXX-XX-XX.",
    },
    dob: {
      required: { uz: "Tug'ilgan sanani yozing.", ru: "Укажите дату рождения.", en: "Enter the date of birth." },
      incomplete: {
        uz: "Sanani to'liq yozing, masalan 05.04.1990.",
        ru: "Введите дату полностью, например 05.04.1990.",
        en: "Enter the full date, for example 05.04.1990.",
      },
      invalid: {
        uz: "Bunday sana yo'q. Kun, oy va yilni tekshiring.",
        ru: "Такой даты нет. Проверьте день, месяц и год.",
        en: "That date doesn't exist. Check the day, month and year.",
      },
      future: {
        uz: "Bu sana hali kelmagan. Yilni tekshiring.",
        ru: "Эта дата ещё не наступила. Проверьте год.",
        en: "That date is in the future. Check the year.",
      },
    },
    time: { uz: "Vaqtni tanlang.", ru: "Выберите время.", en: "Choose a time." },
    taken: {
      uz: "Bu vaqt hozirgina band bo'ldi. Boshqa vaqtni tanlang.",
      ru: "Это время только что заняли. Выберите другое.",
      en: "That time has just been taken. Choose another one.",
    },
  },
};
