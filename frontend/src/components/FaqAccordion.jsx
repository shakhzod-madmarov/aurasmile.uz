import { useState } from "react";
import { CLINIC_FAQS } from "../constants/faq";
import { useLanguage } from "../context/LanguageContext";
import { ChevronDownIcon } from "./MedicalIcons";

export const FaqAccordion = ({ items = CLINIC_FAQS, title }) => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="border-t border-[#478D8B]/15 bg-white py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="aura-pill-teal">FAQ</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-brand-ink sm:text-4xl">
            {title ||
              t({
                uz: "Ko'p beriladigan savollar",
                ru: "Частые вопросы пациентов",
                en: "Frequently Asked Questions",
              })}
          </h2>
        </div>

        <div className="divide-y divide-[#478D8B]/15 border-y border-[#478D8B]/15">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.id || idx} className="transition-colors hover:bg-[#F9FDFD]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-display text-sm font-bold text-brand-ink sm:text-base">
                    {t(item.question)}
                  </span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-[#478D8B] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 text-sm leading-relaxed text-ink-muted">
                    {t(item.answer)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
