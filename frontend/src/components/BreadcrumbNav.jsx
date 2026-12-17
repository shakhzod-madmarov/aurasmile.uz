import { Link } from "react-router-dom";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

/**
 * Semantic `<ol>` breadcrumb trail matching Schema.org `BreadcrumbList` per subpage.
 */
export const BreadcrumbNav = ({ items = [], className = "mb-6" }) => {
  const { lang, t } = useLanguage();
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <nav aria-label={t(A11Y_LABELS.breadcrumb)} className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path || idx} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {isLast ? (
                <span aria-current="page" className="font-semibold text-brand-ink">
                  {item.name}
                </span>
              ) : (
                <Link to={localizePath(item.path, lang)} className="transition-colors hover:text-brand-tealDark">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
