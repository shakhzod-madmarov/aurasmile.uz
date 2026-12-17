import { Link, useLocation } from "react-router-dom";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { CLINIC } from "../constants/clinic";
import { UI_COPY } from "../constants/nav";
import { SERVICES } from "../constants/services";
import { useLanguage } from "../context/LanguageContext";
import { localizePath, stripLangPrefix } from "../utils/language";
import { LazyYandexMap } from "./LazyYandexMap";
import { Logo } from "./Logo";
import { ClockIcon, InstagramIcon, MapPinIcon, PhoneIcon, TelegramIcon } from "./MedicalIcons";

export const Footer = () => {
  const { lang, t } = useLanguage();
  const { pathname } = useLocation();
  const cleanRoute = stripLangPrefix(pathname);
  const isContactPage = cleanRoute === "/aloqa" || cleanRoute === "/contact";

  return (
    <footer id="footer-manzil" className="bg-[#132929] pb-16 sm:pb-0 text-[#E6F4F3]">

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="sr-only">{t(UI_COPY.footer.navHeading)}</h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="min-w-0 space-y-4 lg:col-span-3">
            <Logo variant="dark" />
            <p className="text-sm leading-relaxed text-[#CDE2E1]/80">{t(UI_COPY.footer.aboutText)}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={CLINIC.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#8BBFBD]/25 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-white"
              >
                <TelegramIcon className="h-3.5 w-3.5" />
                <span>{CLINIC.social.telegramHandle}</span>
              </a>
              <a
                href={CLINIC.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#8BBFBD]/25 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-white"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>{CLINIC.social.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <nav aria-label={t(A11Y_LABELS.footerQuickNav)} className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">
              {t(UI_COPY.footer.quickLinks)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {UI_COPY.nav.links.map((item) => (
                <li key={item.path}>
                  <Link
                    to={localizePath(item.path, lang)}
                    className="text-[#CDE2E1]/85 transition-colors hover:text-white"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={localizePath("/qabul", lang)}
                  className="text-[#CDE2E1]/85 transition-colors hover:text-white"
                >
                  {t(UI_COPY.nav.bookBtn)}
                </Link>
              </li>
              <li>
                <Link
                  to={localizePath("/baho", lang)}
                  className="text-[#CDE2E1]/85 transition-colors hover:text-white"
                >
                  {t(UI_COPY.footer.leaveReview)}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label={t(A11Y_LABELS.footerServicesNav)} className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-white">
              {t(UI_COPY.footer.coreServices)}
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to={localizePath(`/xizmatlar/${svc.slug}`, lang)}
                    className="text-[#CDE2E1]/85 transition-colors hover:text-white"
                  >
                    {t(svc.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact details and map */}
          <div className="min-w-0 space-y-4 lg:col-span-4">
            <h3 className="font-display text-base font-bold text-white">
              {t(UI_COPY.footer.contactTitle)}
            </h3>

            <address className="not-italic space-y-2.5 text-sm">
              <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                {CLINIC.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={phone.href}
                    className="inline-flex items-center gap-2 font-bold text-white transition-colors hover:text-white"
                  >
                    <PhoneIcon className="h-4 w-4 shrink-0" />
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>

              <div className="flex items-start gap-2 text-sm text-[#CDE2E1]/85">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <time dateTime="Mo-Su 00:00-24:00">{t(CLINIC.hours.schedule)}</time>
              </div>

              <a
                href={CLINIC.maps.yandexOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-sm text-[#CDE2E1]/85 transition-colors hover:text-white"
              >
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{t(CLINIC.address)}</span>
              </a>
            </address>

            {!isContactPage ? (
              <div className="overflow-hidden rounded-2xl border border-[#8BBFBD]/25 bg-white/5">
                <div className="h-48 w-full">
                  <LazyYandexMap compact />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0E2020]/60 px-4 py-3 text-sm">
                  <a
                    href={CLINIC.maps.yandexRouteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-white hover:underline"
                  >
                    {t(UI_COPY.footer.yandexDirections)}
                  </a>
                  <Link
                    to={localizePath("/aloqa", lang)}
                    className="font-semibold text-white hover:underline"
                  >
                    {t(UI_COPY.footer.fullMapBtn)}
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                <a
                  href={CLINIC.maps.yandexRouteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#8BBFBD]/40 bg-[#8BBFBD]/15 px-4 py-2 text-xs font-semibold text-[#ABE0F0] transition-colors hover:bg-[#ABE0F0] hover:text-[#132929]"
                >
                  <MapPinIcon className="h-3.5 w-3.5" />
                  <span>{t(UI_COPY.footer.openRouteBtn)}</span>
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-[#CDE2E1]/70 sm:flex-row">
          <p>© {t(UI_COPY.footer.copyrightPrefix)}</p>
          <p>{CLINIC.legalEntity}</p>
        </div>
      </div>
    </footer>
  );
};
