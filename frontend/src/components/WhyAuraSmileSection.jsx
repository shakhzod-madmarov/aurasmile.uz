import { useId } from "react";
import { Link } from "react-router-dom";
import { CLINIC_PHOTOS } from "../constants/clinicPhotos";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

const REASONS = [
  {
    id: "open-24-7",
    title: { uz: "Kechayu kunduz ochiq", ru: "Открыто днём и ночью", en: "Open day and night" },
    desc: {
      uz: "Dam olish kunlarisiz ishlaymiz. Tunda tish og'risa ham kelishingiz mumkin.",
      ru: "Работаем без выходных. Если зуб заболел ночью, можно приехать сразу.",
      en: "We work every day of the week. If a tooth hurts at night, you can come straight in.",
    },
  },
  {
    id: "contract",
    title: { uz: "Narx davolashdan oldin aytiladi", ru: "Цену называем до лечения", en: "You know the price before treatment" },
    desc: {
      uz: "Ko'rikdan keyin reja va narxni tushuntiramiz. Ikkalasi ham kafolat bilan birga shartnomaga yoziladi.",
      ru: "После осмотра объясняем план и цену. И то и другое вместе с гарантией записываем в договор.",
      en: "After the exam we explain the plan and the price. Both go into a written contract, together with the warranty.",
    },
  },
  {
    id: "specialists",
    title: { uz: "Har bir ishni o'z shifokori qiladi", ru: "Каждым делом занимается свой врач", en: "The right doctor for each treatment" },
    desc: {
      uz: "Har bir shifokor o'z yo'nalishida ishlaydi. Abrorbek Usarov va Sardor Sharafiddinov 8 yildan beri ishlaydi, ilgari Toshkentda ham qabul qilgan.",
      ru: "Каждый врач работает в своём направлении. Аброрбек Усаров и Сардор Шарафиддинов работают 8 лет, раньше принимали и в Ташкенте.",
      en: "Each doctor works in their own field. Abrorbek Usarov and Sardor Sharafiddinov have 8 years of experience and have also practised in Tashkent.",
    },
  },
  {
    id: "sterile",
    title: { uz: "Asboblar ko'z oldingizda ochiladi", ru: "Инструменты вскрываем при вас", en: "Instruments are opened in front of you" },
    desc: {
      uz: "Har bir bemorga alohida steril paket. Bir martalik buyumlar qayta ishlatilmaydi.",
      ru: "Для каждого пациента отдельный стерильный пакет. Одноразовое не используем повторно.",
      en: "Every patient gets a separate sterile pack. Single-use items are never reused.",
    },
  },
  {
    id: "checked",
    title: { uz: "Natijani o'zingiz ham ko'rasiz", ru: "Результат видите и вы", en: "You see the result yourself" },
    desc: {
      uz: "Jizzaxdagi klinikamizda raqamli rentgen va stomatologik lupalar bor. Shifokor rentgen va fotosuratlarni sizga ko‘rsatib, davolash natijasini tushuntiradi.",
      ru: "В клинике в Джизаке есть цифровой рентген и стоматологические бинокуляры. Врач покажет вам снимки и фотографии и объяснит результат лечения.",
      en: "Our Jizzakh clinic uses digital X-rays and magnifying loupes. Your dentist can show you the images and explain what changed during treatment.",
    },
  },
];

export const WhyAuraSmileSection = () => {
  const { lang, t } = useLanguage();
  const headingId = useId();
  const team = CLINIC_PHOTOS.team;

  return (
    <section aria-labelledby={headingId} className="bg-white py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <figure className="m-0 lg:sticky lg:top-24">
          <img
            src={team.src}
            srcSet={team.srcSet}
            sizes="(min-width: 1280px) 576px, (min-width: 1024px) 45vw, calc(100vw - 32px)"
            width={team.width}
            height={team.height}
            alt={t({
              uz: "Aura Smile Jizzax stomatologiya klinikasi shifokorlari",
              ru: "Врачи стоматологии Aura Smile в Джизаке",
              en: "The Aura Smile dental team in Jizzakh",
            })}
            loading="lazy"
            decoding="async"
            className="w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-3 text-sm text-ink-muted">
            {t({ uz: "Aura Smile jamoasi", ru: "Команда Aura Smile", en: "The Aura Smile team" })}
          </figcaption>
        </figure>

        <div>
          <h2 id={headingId} className="section-title">
            {t({ uz: "Nega bizni tanlashadi", ru: "Почему выбирают нас", en: "Why patients choose us" })}
          </h2>
          <dl className="mt-4 divide-y divide-brand-teal/15">
            {REASONS.map((reason) => (
              <div key={reason.id} className="py-5">
                <dt className="font-display text-lg font-bold text-brand-ink">{t(reason.title)}</dt>
                <dd className="mt-1 text-base leading-relaxed text-ink-muted">{t(reason.desc)}</dd>
              </div>
            ))}
          </dl>
          <Link to={localizePath("/biz-haqimizda", lang)} className="link-action">
            {t({ uz: "Klinika haqida batafsil", ru: "Подробнее о клинике", en: "More about the clinic" })}
          </Link>
        </div>
      </div>
    </section>
  );
};
