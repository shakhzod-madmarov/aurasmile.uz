import { Link } from "react-router-dom";
import { MapPinIcon, PhoneIcon } from "../components/MedicalIcons";
import { PageHeader } from "../components/PageHeader";
import { Seo } from "../components/Seo";
import { CLINIC } from "../constants/clinic";
import { UI_COPY, navLabel } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { buildDentistSchemaGraph } from "../utils/structuredData";

const pathname = "/jizzaxga-safar";
const origins = [
  { uz: "G‘allaorol", ru: "Галляарал", en: "Gallaorol", local: true },
  { uz: "Zomin", ru: "Заамин", en: "Zaamin", local: true },
  { uz: "Paxtakor", ru: "Пахтакор", en: "Pakhtakor", local: true },
  { uz: "Dashtobod", ru: "Даштабад", en: "Dashtobod", local: true },
  { uz: "Navoiy", ru: "Навои", en: "Navoi" },
  { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" },
  { uz: "Samarqand", ru: "Самарканд", en: "Samarkand" },
  { uz: "Guliston", ru: "Гулистан", en: "Gulistan" },
];

function directions(city) {
  const params = new URLSearchParams({
    api: "1",
    origin: city.en + (city.local ? ", Jizzakh Region, Uzbekistan" : ", Uzbekistan"),
    destination: CLINIC.geo.lat + "," + CLINIC.geo.lng,
  });
  return "https://www.google.com/maps/dir/?" + params.toString();
}

const topics = [
  ["/xizmatlar/implantatsiya", { uz: "Tish implantlari", ru: "Имплантация зубов", en: "Dental implants" }],
  ["/xizmatlar/breketlar", { uz: "Breket va elaynerlar", ru: "Брекеты и элайнеры", en: "Braces and aligners" }],
  ["/xizmatlar/metalkeramika-sirkon", { uz: "Tish qoplamalari", ru: "Зубные коронки", en: "Dental crowns" }],
  ["/tish-muammolari", { uz: "Tish va milk muammolari", ru: "Проблемы с зубами и дёснами", en: "Tooth and gum problems" }],
  ["/xizmatlar#narxlar", { uz: "Davolash narxlari", ru: "Стоимость лечения", en: "Treatment costs" }],
  ["/shifokorlar", navLabel("/shifokorlar")],
];

export default function VisitGuide() {
  const { t, lang } = useLanguage();
  const meta = getSeoMeta(pathname, lang);
  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(UI_COPY.visitGuide), path: pathname },
  ];
  const jsonLd = buildDentistSchemaGraph({
    lang, pathname, pageTitle: meta.title, pageDescription: meta.description, breadcrumbs,
  });

  return (
    <>
      <Seo title={meta.title} description={meta.description} keywords={meta.keywords}
        pathname={pathname} lang={lang} jsonLd={jsonLd} />
      <PageHeader breadcrumbs={breadcrumbs}
        title={t({
          uz: "Tish davolatish uchun Jizzaxga kelyapsizmi?",
          ru: "Планируете поездку в Джизак для лечения зубов?",
          en: "Planning a dental visit to Jizzakh, Uzbekistan?",
        })}
        lead={t({
          uz: "Aura Smile Jizzaxda har kuni 24 soat ishlaydi. Yo‘lga chiqishdan oldin bizga kelish va qaytish sanalaringizni ayting. Kerakli shifokor qachon qabul qilishini aniqlab olasiz.",
          ru: "Aura Smile в Джизаке открыта круглосуточно. До покупки билетов сообщите нам даты приезда и отъезда, чтобы уточнить время приёма нужного врача.",
          en: "Aura Smile is open 24 hours a day in Jizzakh. Before booking tickets, tell us when you arrive and leave so we can check when your dentist is available.",
        })}>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={localizePath("/qabul", lang)} className="btn-aura-primary">{t(UI_COPY.nav.bookBtn)}</Link>
          <a href={CLINIC.maps.yandexRouteUrl} className="btn-aura-secondary">
            <MapPinIcon />{t({ uz: "Yo‘lni ko‘rish", ru: "Построить маршрут", en: "Get directions" })}
          </a>
        </div>
      </PageHeader>

      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8 lg:py-16">
        <article className="space-y-10 lg:col-span-2">
          <section>
            <h2 className="section-title">{t({
              uz: "Jizzax viloyati va qo‘shni viloyatlardan kelish",
              ru: "Из Джизакской области и соседних регионов",
              en: "Directions from Jizzakh Region and nearby cities",
            })}</h2>
            <p className="section-lead">{t({
              uz: "Quyidagi ro‘yxatdan yo‘lga chiqadigan shahringizni tanlang. Google Maps klinikagacha bo‘lgan yo‘lni ko‘rsatadi. Vokzaldan taksida kelsangiz, haydovchiga Gavhar ko‘chasi, 85-uy manzilini ko‘rsating.",
              ru: "Выберите город отправления, чтобы посмотреть маршрут до клиники в Google Картах. Если берёте такси от вокзала, покажите водителю адрес — улица Гавхар, 85.",
              en: "Select a starting city to see the route to the clinic on Google Maps. If you take a taxi from the station, show the driver the address, Gavhar ko‘chasi 85.",
            })}</p>
            <ul className="mt-4 grid gap-x-5 sm:grid-cols-2">
              {origins.map((city) => (
                <li key={city.en} className="border-b border-brand-teal/20">
                  <a href={directions(city)} className="link-action w-full justify-between gap-2">
                    {t(city)} → {t(CLINIC.city)} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="section-title">{t({ uz: "Chet eldan kelish", ru: "Если вы едете из-за рубежа", en: "Visiting from abroad" })}</h2>
            <p className="section-lead">{t({
              uz: "Jizzax viloyati Qozog‘iston va Tojikiston bilan chegaradosh. Shu ikki davlatdan, Qirg‘iziston, Turkmaniston, Afg‘oniston yoki boshqa mamlakatlardan kelayotgan bo‘lsangiz, qabul vaqtini O‘zbekiston vaqti bilan tasdiqlang. Qabul o‘zbek va rus tillarida. Tarjimon kerak bo‘lsa, oldindan ayting.",
              ru: "Джизакская область граничит с Казахстаном и Таджикистаном. Если вы едете из этих стран, Кыргызстана, Туркменистана, Афганистана или из другой страны, уточните время приёма по времени Узбекистана. Приём ведётся на узбекском и русском языках. Заранее сообщите, если вам нужен переводчик.",
              en: "Jizzakh Region borders Kazakhstan and Tajikistan. Whether you’re travelling from either country, Kyrgyzstan, Turkmenistan, Afghanistan or elsewhere, confirm your appointment in Uzbekistan local time. Consultations are in Uzbek and Russian. Let us know in advance if you need an interpreter.",
            })}</p>
          </section>
          <section>
            <h2 className="section-title">{t({
              uz: "Necha marta kelish kerak?",
              ru: "Сколько поездок понадобится?",
              en: "How many trips will I need?",
            })}</h2>
            <p className="section-lead">{t({
              uz: "Implant, breket yoki qoplama uchun yozilayotganda bosqichlar orasida qancha vaqt o‘tishi va nazoratga qachon kelish kerakligini so‘rang. Oldingi rentgen suratlaringiz bo‘lsa, olib keling. Ko‘rikdan so‘ng shifokor reja va narxni siz bilan kelishadi va ular shartnomaga yoziladi.",
              ru: "Если планируете имплантацию, установку брекетов или коронок, уточните интервалы между этапами и сроки контрольных визитов. Возьмите с собой имеющиеся снимки. После осмотра врач согласует с вами план и цену, которые зафиксируют в договоре.",
              en: "For implants, braces or crowns, ask how far apart the appointments may be and when to return for follow-up. Bring any previous X-rays. After your exam, the dentist will discuss the plan and cost with you and record them in a written agreement.",
            })}</p>
            <ul className="mt-4 flex flex-wrap gap-x-6">
              {topics.map(([path, label]) => (
                <li key={path}><Link to={localizePath(path, lang)} className="link-action">{t(label)}</Link></li>
              ))}
            </ul>
          </section>
        </article>
        <aside className="rounded-2xl bg-[#084638] p-6 text-white sm:p-8">
          <h2 className="font-display text-xl font-bold">Aura Smile · {t(CLINIC.city)}</h2>
          <address className="mt-4 not-italic">
            <p>{t(CLINIC.address)}</p>
            <p className="mt-2 text-sm leading-relaxed text-emerald-100">{t(CLINIC.landmarks)}</p>
            <div className="my-5 grid gap-3 border-y border-white/25 py-4">
              {CLINIC.phones.map((phone) => (
                <a key={phone.raw} href={phone.href} className="block hover:underline">
                  <span className="text-sm text-emerald-100">{t(phone.label)}</span>
                  <span className="mt-1 flex items-center gap-2 font-bold"><PhoneIcon />{phone.display}</span>
                </a>
              ))}
            </div>
            <a href={CLINIC.social.telegram} className="inline-flex min-h-11 items-center font-bold hover:underline">
              Telegram · {CLINIC.social.telegramHandle}
            </a>
          </address>
        </aside>
      </div>
    </>
  );
}
