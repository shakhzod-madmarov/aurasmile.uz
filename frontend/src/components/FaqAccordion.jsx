import { useId, useState } from "react";
import { CLINIC_FAQS } from "../constants/faq";
import { useLanguage } from "../context/LanguageContext";
import { ChevronDownIcon } from "./MedicalIcons";

export const FaqAccordion = ({ items = CLINIC_FAQS, title }) => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();
  const headingId = `${baseId}-heading`;

  return (
    <section aria-labelledby={headingId} className="bg-surface-mist py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 id={headingId} className="section-title">
          {title || t({ uz: "Ko'p beriladigan savollar", ru: "Частые вопросы", en: "Frequently asked questions" })}
        </h2>

        <div className="aura-card mt-6 divide-y divide-brand-teal/15 px-5 sm:px-6">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `${baseId}-panel-${idx}`;
            const buttonId = `${baseId}-btn-${idx}`;
            return (
              <div key={item.id || idx}>
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-controls={panelId}
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left hover:text-brand-tealDark"
                  >
                    <span className="font-display text-base font-bold">{t(item.question)}</span>
                    <ChevronDownIcon
                      className={`h-5 w-5 shrink-0 text-brand-teal transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
                  <p className="pb-5 text-base leading-relaxed text-ink-muted">{t(item.answer)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
