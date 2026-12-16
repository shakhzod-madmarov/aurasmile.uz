import { useId } from "react";
import { Link } from "react-router-dom";
import { CLINIC } from "../constants/clinic";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { ClockIcon, MapPinIcon, PhoneIcon, TelegramIcon } from "./MedicalIcons";

/**
 * For patients coming from other regions of Uzbekistan (Tashkent, Samarkand, the
 * Fergana Valley) and from neighbouring countries: what to expect and how to plan.
 */
const POINTS = [
  {
    icon: ClockIcon,
    title: { uz: "Istalgan soatda yetib keling", ru: "Приезжайте в любое время", en: "Arrive at any hour" },
    text: {
      uz: "Klinika 24/7 ochiq. Yo'lda kechikib, kechqurun yoki tunda yetib kelsangiz ham qabul qilamiz.",
      ru: "Клиника работает 24/7. Даже если вы приедете вечером или ночью, вас примут.",
      en: "We're open 24/7, so even if you arrive late in the evening or at night, we'll see you.",
    },
  },
  {
    icon: TelegramIcon,
    title: { uz: "Kelishdan oldin yozing", ru: "Напишите заранее", en: "Message us before you travel" },
    text: {
      uz: "Qo'ng'iroq qiling yoki Telegramda muammoingizni yozing — kelish kuningizga qabulni oldindan belgilaymiz.",
      ru: "Позвоните или опишите проблему в Telegram — запишем вас заранее на день приезда.",
      en: "Call or describe the problem on Telegram, and we'll book you in for the day you arrive.",
    },
  },
  {
    icon: PhoneIcon,
    title: { uz: "O'zbek va rus tilida", ru: "На узбекском и русском", en: "In Uzbek and Russian" },
    text: {
      uz: "Shifokorlarimiz bemorlar bilan o'zbek va rus tilida bemalol gaplashadi. Jamoada ayol shifokor ham bor.",
      ru: "Врачи свободно общаются на узбекском и русском. В команде есть и женщина-врач.",
      en: "Our doctors speak Uzbek and Russian with patients. There's a female dentist on the team too.",
    },
  },
  {
    icon: MapPinIcon,
    title: { uz: "Topish oson", ru: "Легко найти", en: "Easy to find" },
    text: {
      uz: "Jizzax shahri, Gavhar ko'chasi, 85 — Markaziy apteka yonida. Yandex Xaritada «Aura Smile» deb qidiring.",
      ru: "г. Джизак, ул. Гавхар, 85 — рядом с Центральной аптекой. В Яндекс Картах ищите «Aura Smile».",
      en: "85 Gavhar Street, Jizzakh, next to the Central Pharmacy. Search for “Aura Smile” in Yandex Maps.",
    },
  },
];

export const TravelingPatientsSection = ({ className = "bg-surface-warm" }) => {
  const { lang, t } = useLanguage();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={`py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <header className="lg:col-span-5">
            <span className="aura-pill-teal">
              {t({ uz: "Boshqa shahardan kelasizmi?", ru: "Едете из другого города?", en: "Coming from out of town?" })}
            </span>
            <h2 id={headingId} className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
              {t({
                uz: "Uzoqdan kelayotgan bemorlar uchun",
                ru: "Для пациентов из других городов",
                en: "For patients travelling to Jizzakh",
              })}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {t({
                uz: "Jizzax Toshkent va Samarqand o'rtasidagi katta yo'l ustida joylashgan. Toshkent, Samarqand, Sirdaryo, Farg'ona vodiysi (Andijon, Farg'ona, Namangan) va qo'shni Tojikiston hamda Qozog'istondan kelayotgan bemorlarni ham kutib olamiz.",
                ru: "Джизак стоит на трассе между Ташкентом и Самаркандом. Ждём пациентов из Ташкента, Самарканда, Сырдарьи, Ферганской долины (Андижан, Фергана, Наманган), а также из соседних Таджикистана и Казахстана.",
                en: "Jizzakh sits on the main road between Tashkent and Samarkand. We welcome patients from Tashkent, Samarkand, Syrdarya and the Fergana Valley (Andijan, Fergana, Namangan), and from neighbouring Tajikistan and Kazakhstan.",
              })}
            </p>
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={t({ uz: "Kelish qulay hududlar", ru: "Откуда удобно приехать", en: "Nearby regions" })}>
              {CLINIC.regionsServed.map((r) => (
                <li
                  key={r.en}
                  className="rounded-full border border-[#478D8B]/20 bg-white px-2.5 py-1 text-xs font-semibold text-[#244E4D]"
                >
                  {t(r)}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href={CLINIC.social.telegram} target="_blank" rel="noopener noreferrer" className="btn-aura-primary text-sm">
                <TelegramIcon className="h-4 w-4" />
                <span>{t({ uz: "Telegramga yozish", ru: "Написать в Telegram", en: "Message on Telegram" })}</span>
              </a>
              <Link to={`${localizePath("/aloqa", lang)}#manzil`} className="btn-aura-gold text-sm">
                <MapPinIcon className="h-4 w-4" />
                <span>{t({ uz: "Xarita va yo'l", ru: "Карта и маршрут", en: "Map & directions" })}</span>
              </Link>
            </div>
          </header>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {POINTS.map((p) => {
              const Icon = p.icon;
              return (
                <li key={p.title.en} className="aura-card flex flex-col gap-3 bg-white p-5 sm:p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8BBFBD]/40 bg-[#EEF9F9] text-[#377270]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-base font-bold text-brand-ink">{t(p.title)}</h3>
                  <p className="text-sm leading-relaxed text-ink-muted">{t(p.text)}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
