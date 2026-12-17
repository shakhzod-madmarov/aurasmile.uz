import { ClinicLocationMap } from "../components/ClinicLocationMap";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { InstagramIcon, PhoneIcon, TelegramIcon } from "../components/MedicalIcons";
import { PageHeader } from "../components/PageHeader";
import { Seo } from "../components/Seo";
import { CLINIC } from "../constants/clinic";
import { navLabel } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const Contact = () => {
  const { lang, t } = useLanguage();
  const meta = getSeoMeta("/aloqa", lang);

  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(navLabel("/aloqa")), path: "/aloqa" },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/aloqa",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs,
  });

  const [phone] = CLINIC.phones;
  const { telegram, telegramHandle, instagram, instagramHandle } = CLINIC.social;
  const channels = [
    { label: t({ uz: "Telefon", ru: "Телефон", en: "Phone" }), value: phone.display, href: phone.href, Icon: PhoneIcon },
    { label: "Telegram", value: telegramHandle, href: telegram, Icon: TelegramIcon, external: true },
    { label: "Instagram", value: instagramHandle, href: instagram, Icon: InstagramIcon, external: true },
  ];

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

      <PageHeader
        breadcrumbs={breadcrumbs}
        title={t({ uz: "Aloqa", ru: "Контакты", en: "Contact" })}
        lead={t({
          uz: "Tish og'risa yoki ko'rikka yozilmoqchi bo'lsangiz, qo'ng'iroq qiling. Kechasi ham javob beramiz.",
          ru: "Если болит зуб или нужен осмотр, позвоните. Отвечаем и ночью.",
          en: "If a tooth hurts or you need a check-up, give us a call. We answer at night too.",
        })}
      >
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {channels.map(({ label, value, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="aura-card flex h-full items-center gap-4 p-5 transition-colors hover:border-brand-tealDark"
              >
                <Icon className="h-6 w-6 shrink-0 text-brand-tealDark" />
                <span>
                  <span className="block text-sm text-ink-muted">{label}</span>
                  <span className="block font-display text-lg font-bold text-brand-ink">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>

      <ClinicLocationMap />
      <InlineBookingSection />
    </>
  );
};
