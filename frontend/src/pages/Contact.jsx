import { ClinicLocationMap } from "../components/ClinicLocationMap";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { ClockIcon, InstagramIcon, MapPinIcon, PhoneIcon, TelegramIcon } from "../components/MedicalIcons";
import { Seo } from "../components/Seo";
import { CLINIC } from "../constants/clinic";
import { UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const Contact = () => {
  const { lang, t } = useLanguage();
  const meta = getSeoMeta("/aloqa", lang);

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/aloqa",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs: [
      { name: t(UI_COPY.nav.links[0].label), path: "/" },
      { name: t(UI_COPY.nav.links[4].label), path: "/aloqa" },
    ],
  });

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname="/aloqa"
        lang={lang}
        jsonLd={jsonLd}
      />

      <section className="aura-mesh-bg py-14 sm:py-20 border-b border-[#478D8B]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="aura-pill-teal">{t(CLINIC.hours.badge)}</span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-brand-ink sm:text-5xl">
            {t({
              uz: "Aura Smile bilan",
              ru: "Свяжитесь с",
              en: "Connect with Aura Smile",
            })}{" "}
            <span className="font-highlight-teal">
              {t({
                uz: "24/7 bog'laning",
                ru: "Aura Smile 24/7",
                en: "anytime 24/7",
              })}
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-ink-muted">
            {t({
              uz: "Favqulodda tungi tish og'rig'i yoki rejalashtirilgan ko'rik uchun telefon qiling, Telegram kanalimizga yozing yoki onlayn navbat oling.",
              ru: "Позвоните по любому из круглосуточных номеров, напишите в Telegram или забронируйте слот онлайн.",
              en: "Call our 24/7 reception lines, connect via Telegram/Instagram, or schedule a visit online.",
            })}
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLINIC.phones.map((phone) => (
              <a key={phone.raw} href={phone.href} className="aura-card flex flex-col justify-between p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#478D8B]/20 bg-[#F1F9F8] text-[#377270]">
                  <PhoneIcon className="h-4 w-4" />
                </span>
                <div className="mt-4">
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                    {t(phone.label)}
                  </div>
                  <div className="mt-1 font-display text-lg font-bold text-brand-ink">
                    {phone.display}
                  </div>
                </div>
              </a>
            ))}

            <a
              href={CLINIC.social.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="aura-card flex flex-col justify-between p-6"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8BBFBD]/60 bg-brand-skySoft text-[#244E4D]">
                <TelegramIcon className="h-4 w-4" />
              </span>
              <div className="mt-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">Telegram</div>
                <div className="mt-1 font-display text-lg font-bold text-brand-ink">
                  {CLINIC.social.telegramHandle}
                </div>
              </div>
            </a>

            <a
              href={CLINIC.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="aura-card flex flex-col justify-between p-6"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-orange/25 bg-[#FFF8E6] text-brand-orangeDark">
                <InstagramIcon className="h-4 w-4" />
              </span>
              <div className="mt-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">Instagram</div>
                <div className="mt-1 font-display text-lg font-bold text-brand-ink">
                  {CLINIC.social.instagramHandle}
                </div>
              </div>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-6 rounded-2xl border border-[#478D8B]/20 bg-white p-5 text-sm font-semibold text-brand-ink shadow-sm">
            <span className="inline-flex items-center gap-2">
              <ClockIcon className="h-4 w-4 text-[#478D8B]" />
              <span>{t(CLINIC.hours.schedule)}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 text-brand-orangeDark" />
              <span>{t(CLINIC.address)}</span>
            </span>
          </div>
        </div>
      </section>

      <ClinicLocationMap />
      <InlineBookingSection />
    </>
  );
};
