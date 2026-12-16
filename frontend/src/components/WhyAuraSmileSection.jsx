import { useId } from "react";
import { Link } from "react-router-dom";
import { CLINIC_PHOTOS } from "../constants/clinicPhotos";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { DentalSticker } from "./DentalSticker";

/**
 * The four promises the clinic owner wants every visitor to remember:
 * responsibility & excellence, Tashkent-experienced specialists,
 * reliable services and multi-step quality control.
 */
const PILLARS = [
  {
    id: "responsibility",
    sticker: { icon: "crest", variant: "crest" },
    title: {
      uz: "Har bir ishda mas'uliyat va mukammallik",
      ru: "Ответственность и безупречность в каждой работе",
      en: "Responsibility and excellence in every case",
    },
    desc: {
      uz: "Kichik plombadan implantgacha — har bir ish oxirigacha, sabr bilan va «o'zimga qilgandek» bajariladi. Shoshilmaymiz, chala qoldirmaymiz.",
      ru: "От небольшой пломбы до импланта — каждая работа доводится до конца, без спешки и «как для себя».",
      en: "From a small filling to an implant, every case is finished properly, without rushing — as if it were our own.",
    },
  },
  {
    id: "tashkent",
    sticker: { icon: "sparkles", variant: "teal" },
    title: {
      uz: "Toshkentda ishlagan mutaxassislar",
      ru: "Специалисты с опытом работы в Ташкенте",
      en: "Specialists with Tashkent clinic experience",
    },
    desc: {
      uz: "Abrorbek Usarov va Sardor Sharafiddinov Toshkentda 8 yildan ortiq ishlagan, Malika Abduraximova ham Toshkent Davlat Stomatologiya Institutini tamomlagan. Poytaxt darajasidagi davolash uchun endi Toshkentga borish shart emas.",
      ru: "Аброрбек Усаров и Сардор Шарафиддинов более 8 лет работали в Ташкенте, Малика Абдурахимова окончила Ташкентский стоматологический институт. Лечение столичного уровня — без поездки в Ташкент.",
      en: "Abrorbek Usarov and Sardor Sharafiddinov have 8+ years of practice, including in Tashkent, and Malika Abduraximova graduated from the Tashkent State Dental Institute. Capital-level care without the trip.",
    },
  },
  {
    id: "reliable",
    sticker: { icon: "shield", variant: "sky" },
    title: {
      uz: "Ishonchli xizmatlar — shartnoma bilan",
      ru: "Надёжные услуги — по договору",
      en: "Reliable services — in writing",
    },
    desc: {
      uz: "Narx va davolash rejasi oldindan tushuntiriladi, «AURA SMILE» MChJ rasmiy shartnomasi va kafolati bilan mustahkamlanadi. Kutilmagan to'lovlar yo'q.",
      ru: "Цена и план лечения объясняются заранее и закрепляются официальным договором и гарантией «AURA SMILE» MChJ. Без скрытых доплат.",
      en: "Price and treatment plan are explained upfront and fixed in an official «AURA SMILE» MChJ contract with warranty. No surprise charges.",
    },
  },
  {
    id: "quality",
    sticker: { icon: "camera", variant: "gold" },
    title: {
      uz: "Sifat nazorati orqali natija",
      ru: "Результат через контроль качества",
      en: "Results secured by quality control",
    },
    desc: {
      uz: "Karies indikator, 2.5x / 3.5x binokulyar lupa, rentgen va bosqichma-bosqich fotohisobot — har bir bosqich tekshiriladi va kartangizda saqlanadi.",
      ru: "Кариес-индикатор, бинокуляры 2.5x / 3.5x, рентген и поэтапный фотоотчёт — каждый этап проверяется и сохраняется в вашей карте.",
      en: "Caries-indicator dye, 2.5x / 3.5x loupes, X-rays and stage-by-stage photos — every step is checked and saved in your chart.",
    },
  },
];

export const WhyAuraSmileSection = () => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const headingId = useId();
  const team = CLINIC_PHOTOS.team;

  const teamAlt = t({
    uz: "Aura Smile Jizzax stomatologiya klinikasi shifokorlar jamoasi",
    ru: "Команда врачей стоматологии Aura Smile в Джизаке",
    en: "The Aura Smile dental team in Jizzakh",
  });

  return (
    <section aria-labelledby={headingId} className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">

        <div className="min-w-0 pt-4 lg:col-span-7 lg:pt-0">
          <span className="aura-pill-teal">
            {t({ uz: "Nega Aura Smile?", ru: "Почему Aura Smile?", en: "Why Aura Smile?" })}
          </span>
          <h2 id={headingId} className="mt-4 font-display text-3xl font-extrabold leading-tight text-brand-ink sm:text-4xl">
            {t({ uz: "Har bir ishda", ru: "В каждой работе —", en: "In every case:" })}{" "}
            <span className="font-editorial text-[#2E6A68]">
              {t({
                uz: "mas'uliyat va mukammallik",
                ru: "ответственность и безупречность",
                en: "responsibility and excellence",
              })}
            </span>
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
            {t({
              uz: "Biz uchun stomatologiya — bu to'rtta oddiy qoida. Ular har bir bemorga, har bir tishga taalluqli.",
              ru: "Для нас стоматология — это четыре простых правила. Они касаются каждого пациента и каждого зуба.",
              en: "For us, dentistry comes down to four simple rules. They apply to every patient and every tooth.",
            })}
          </p>

          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {PILLARS.map((p, idx) => (
              <li
                key={p.id}
                className="flex gap-3.5 rounded-2xl border border-[#478D8B]/15 bg-gradient-to-br from-[#FFFCF6] to-[#F4FBFB] p-4 sm:flex-col sm:gap-3 sm:p-5"
              >
                <DentalSticker icon={p.sticker.icon} variant={p.sticker.variant} size={44} />
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold leading-snug text-brand-ink">
                    <span className="sr-only">{idx + 1}. </span>
                    {t(p.title)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{t(p.desc)}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
            <button type="button" onClick={() => openBooking({ source: "why-us" })} className="btn-aura-primary">
              {t({ uz: "Maslahatga yozilish", ru: "Записаться на консультацию", en: "Book a consultation" })}
              <span aria-hidden="true">→</span>
            </button>
            <Link to={localizePath("/biz-haqimizda", lang)} className="btn-aura-gold">
              {t({ uz: "Klinika haqida batafsil", ru: "Подробнее о клинике", en: "More about the clinic" })}
            </Link>
          </div>
        </div>
        <figure className="relative m-0 min-w-0 -order-1 lg:sticky lg:top-28 lg:order-none lg:col-span-5">
          <div className="aura-photo-frame">
            <img
              src={team.src}
              srcSet={team.srcSet}
              sizes="(min-width: 1024px) 480px, 100vw"
              width={team.width}
              height={team.height}
              alt={teamAlt}
              loading="lazy"
              decoding="async"
              className="aura-photo-img aspect-[954/756] w-full rounded-[1.1rem] object-cover"
            />
          </div>
          <figcaption className="absolute -bottom-5 left-4 right-4 flex items-center gap-3 rounded-2xl border border-[#478D8B]/20 bg-white/95 px-4 py-3 shadow-card sm:left-auto sm:right-6 sm:max-w-xs">
            <DentalSticker icon="shield" variant="teal" size={40} />
            <span className="text-xs font-semibold leading-snug text-brand-ink sm:text-[13px]">
              {t({
                uz: "Aura Smile jamoasi — har bir yo'nalishda o'z mutaxassisi",
                ru: "Команда Aura Smile — свой специалист в каждом направлении",
                en: "The Aura Smile team — a specialist for every field",
              })}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};
