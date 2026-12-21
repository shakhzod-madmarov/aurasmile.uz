import { useCallback, useEffect, useId, useRef, useState } from "react";
import { BOOKING_UI } from "../constants/booking";
import { BOOKING_SERVICES } from "../constants/bookingServices";
import { CLINIC } from "../constants/clinic";
import { BOOKING_PREFILL_EVENT, useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { fetchAvailability, getFallbackAvailability, submitBooking } from "../lib/medinsonBooking";
import { DMY_PLACEHOLDER, dmyToIso, formatDmyInput, getBirthDateError } from "../utils/birthDate";
import { formatReadableDate, getLocalizedWeekday } from "../utils/date";
import { formatUzbekPhone, handleUzbekPhoneKeyDown, isValidUzbekPhone } from "../utils/phone";
import { isHoneypotTriggered, sanitizeInput } from "../utils/security";
import { CheckIcon, PhoneIcon, TelegramIcon } from "./MedicalIcons";

const DAYS_SHOWN = 14;
const PHONE = CLINIC.phones[0];
const EMPTY_PATIENT = { name: "", phone: "+998 ", dob: "", note: "" };

const groupTitle = "font-display text-base font-bold text-brand-ink";
const inputClass =
  "w-full rounded-xl border bg-white px-4 py-3 text-base text-brand-ink placeholder:text-ink-muted/60 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/25";
const choiceClass =
  "flex h-full min-h-[44px] cursor-pointer items-center justify-center rounded-xl border border-brand-teal/25 bg-white px-2 py-1.5 text-center text-sm font-semibold text-brand-ink transition-colors hover:border-brand-teal peer-checked:border-brand-tealDark peer-checked:bg-brand-tealDark peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-teal";

const Choice = ({ name, value, checked, onChange, children }) => (
  <label className="relative block h-full">
    <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="peer sr-only" />
    <span className={choiceClass}>{children}</span>
  </label>
);

const Field = ({ id, label, error, className = "", children }) => (
  <div className={className}>
    <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-brand-ink">
      {label}
    </label>
    {children}
    {error ? (
      <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-700">
        {error}
      </p>
    ) : null}
  </div>
);

/**
 * Interactive appointment booking planner wired to FuTib Stomatolog (`RSA-OAEP-256`
 * + `A256GCM` end-to-end encryption when live scheduling is active) with a 24/7
 * Telegram & phone handoff planner whenever FuTib public booking is turned off.
 */
export const InlineBookingSection = ({
  defaultServiceId = BOOKING_SERVICES[0].id,
  headingLevel: Heading = "h2",
  breadcrumb = null,
}) => {
  const { lang, t } = useLanguage();
  const { consumePendingPrefill } = useBooking();
  const uid = useId();
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const timesRef = useRef(null);
  const sentTitleRef = useRef(null);

  // Populated after mount to match client's Asia/Tashkent clock with zero SSR mismatch.
  const [availability, setAvailability] = useState(null);
  const [serviceId, setServiceId] = useState(defaultServiceId);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [showAllDays, setShowAllDays] = useState(false);
  const [patient, setPatient] = useState(EMPTY_PATIENT);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [undelivered, setUndelivered] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [copied, setCopied] = useState(false);

  const applySchedule = useCallback((next) => {
    setAvailability(next);
    setDate((prev) => (next.days.some((d) => d.date === prev) ? prev : next.days[0]?.date || ""));
  }, []);

  const loadAvailability = useCallback(async () => {
    const next = await fetchAvailability();
    applySchedule(next);
  }, [applySchedule]);

  useEffect(() => {
    // Seed client schedule immediately without network wait so the planner renders cleanly,
    // then upgrade to live FuTib times when /qabul/ opens or when scrolled near on other pages.
    applySchedule(getFallbackAvailability());

    if (!window.IntersectionObserver || Heading === "h1") {
      loadAvailability();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          loadAvailability();
        }
      },
      { rootMargin: "600px 0px" },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [Heading, applySchedule, loadAvailability]);

  // Moving from one service page to another keeps this component mounted.
  useEffect(() => {
    setServiceId(defaultServiceId);
  }, [defaultServiceId]);

  useEffect(() => {
    const applyPrefill = (detail) => {
      if (!detail) return;
      if (BOOKING_SERVICES.some((s) => s.id === detail.serviceId)) setServiceId(detail.serviceId);
      setPatient((prev) => ({
        ...prev,
        note: detail.notes || prev.note,
      }));
      setReceipt(null);
    };
    applyPrefill(consumePendingPrefill());
    const onPrefill = (event) => applyPrefill(event.detail);
    window.addEventListener(BOOKING_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(BOOKING_PREFILL_EVENT, onPrefill);
  }, [consumePendingPrefill]);

  useEffect(() => {
    if (receipt) sentTitleRef.current?.focus();
  }, [receipt]);

  const service = BOOKING_SERVICES.find((s) => s.id === serviceId) || BOOKING_SERVICES[0];

  const days = availability?.days || [];
  const visibleDays = showAllDays ? days : days.slice(0, DAYS_SHOWN);
  const times = days.find((d) => d.date === date)?.times || [];
  const chosenTime = times.includes(time) ? time : "";
  const isFallbackMode = Boolean(availability?.fallbackMode);

  const updatePatient = (key, value) => {
    setPatient((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const found = {};
    const dobError = getBirthDateError(patient.dob);
    if (!chosenTime) found.time = t(BOOKING_UI.errors.time);
    if (sanitizeInput(patient.name).length < 2) found.name = t(BOOKING_UI.errors.name);
    if (!isValidUzbekPhone(patient.phone)) found.phone = t(BOOKING_UI.errors.phone);
    if (dobError) found.dob = t(BOOKING_UI.errors.dob[dobError]);
    return found;
  };

  const focusFirstError = (found) => {
    if (found.time) {
      timesRef.current?.querySelector("input")?.focus({ preventScroll: true });
      timesRef.current?.scrollIntoView({ block: "center" });
      return;
    }
    const key = ["name", "phone", "dob"].find((k) => found[k]);
    formRef.current?.querySelector(`[data-field='${key}']`)?.focus();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting || isHoneypotTriggered(trap) || !availability) return;

    const found = validate();
    setErrors(found);
    setUndelivered(false);
    if (Object.keys(found).length > 0) {
      focusFirstError(found);
      return;
    }

    setSubmitting(true);
    setCopied(false);
    const result = await submitBooking({
      name: patient.name,
      phone: patient.phone,
      dob: dmyToIso(patient.dob),
      note: patient.note,
      // FuTib receives Uzbek service label cleanly while UI summary uses patient language.
      service: service.title.uz,
      serviceLabel: t(service.title),
      lang,
      date,
      time: chosenTime,
      publicKey: availability.publicKey,
      botUsername: availability.botUsername,
      fallbackMode: isFallbackMode,
    });

    if (result.status === "sent" || result.status === "handoff") {
      setReceipt({
        mode: result.status,
        bookingRef: result.bookingRef,
        summaryText: result.summaryText,
        date,
        time: chosenTime,
        service,
        name: patient.name.trim(),
        telegramUrl: result.telegramUrl,
      });
      setPatient(EMPTY_PATIENT);
      setTime("");
      loadAvailability();
    } else if (result.status === "taken") {
      setTime("");
      await loadAvailability();
      setErrors({ time: t(BOOKING_UI.errors.taken) });
      timesRef.current?.scrollIntoView({ block: "center" });
    } else {
      setUndelivered(true);
    }
    setSubmitting(false);
  };

  const handleCopySummary = async () => {
    if (!receipt?.summaryText) return;
    try {
      await navigator.clipboard.writeText(receipt.summaryText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const fieldProps = (key) => ({
    id: `${uid}-${key}`,
    "data-field": key,
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${uid}-${key}-error` : undefined,
    className: `${inputClass} ${errors[key] ? "border-red-600" : "border-brand-teal/30"}`,
  });

  const renderSent = () => {
    const isHandoff = receipt.mode === "handoff";
    return (
      <div className="mx-auto max-w-lg py-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface-mist text-brand-tealDark">
          <CheckIcon className="h-7 w-7" />
        </span>
        {receipt.bookingRef ? (
          <p className="mt-3 text-xs font-bold tracking-wider text-brand-tealDark">#{receipt.bookingRef}</p>
        ) : null}
        <h3
          ref={sentTitleRef}
          tabIndex={-1}
          className="mt-2 font-display text-2xl font-bold text-brand-ink focus:outline-none"
        >
          {t(isHandoff ? BOOKING_UI.handoff.title : BOOKING_UI.sent.title)}
        </h3>
        <p className="mt-2 text-base text-ink-muted">{t(isHandoff ? BOOKING_UI.handoff.text : BOOKING_UI.sent.text)}</p>
        <div className="mt-5 rounded-xl bg-surface-mist px-5 py-4 text-left">
          <p className="font-display text-lg font-bold text-brand-ink">
            {formatReadableDate(receipt.date, lang)}, {receipt.time}
          </p>
          <p className="mt-1 text-sm text-ink-muted">{t(receipt.service.title)}</p>
          <p className="text-sm text-ink-muted">{receipt.name}</p>
          {isHandoff && receipt.summaryText ? (
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-brand-teal/15 bg-white p-3 font-sans text-xs leading-relaxed text-brand-ink">
              {receipt.summaryText}
            </pre>
          ) : null}
        </div>
        <div className="mt-6 flex flex-col items-center gap-3">
          {isHandoff ? (
            <div className="flex w-full flex-wrap justify-center gap-2.5">
              <button type="button" onClick={handleCopySummary} className="btn-aura-secondary">
                {copied ? t(BOOKING_UI.handoff.copiedBtn) : t(BOOKING_UI.handoff.copyBtn)}
              </button>
              <a
                href={receipt.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCopySummary}
                className="btn-aura-primary"
              >
                <TelegramIcon className="h-4 w-4" />
                <span>{t(BOOKING_UI.handoff.telegramBtn)}</span>
              </a>
            </div>
          ) : receipt.telegramUrl ? (
            <a href={receipt.telegramUrl} target="_blank" rel="noopener noreferrer" className="btn-aura-primary">
              <TelegramIcon className="h-4 w-4" />
              <span>{t(BOOKING_UI.sent.telegram)}</span>
            </a>
          ) : null}

          <div className="flex flex-wrap justify-center gap-2 pt-1">
            {CLINIC.phones.map((phone) => (
              <a key={phone.raw} href={phone.href} className="btn-aura-secondary text-xs">
                <PhoneIcon className="h-4 w-4" />
                <span>{phone.display}</span>
              </a>
            ))}
          </div>

          <button type="button" onClick={() => setReceipt(null)} className="link-action">
            {t(BOOKING_UI.sent.again)}
          </button>
        </div>
      </div>
    );
  };

  const renderDaysAndTimes = () => {
    if (availability === null) {
      return (
        <div role="status" className="min-h-[168px] space-y-3 rounded-xl border border-brand-teal/15 bg-surface-mist/60 p-4">
          <p className="text-sm font-medium text-ink-muted">{t(BOOKING_UI.loading)}</p>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="h-12 rounded-xl bg-white/80" />
            ))}
          </div>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-11 rounded-xl bg-white/80" />
            ))}
          </div>
        </div>
      );
    }

    return (
      <>
        <fieldset>
          <legend className={groupTitle}>{t(BOOKING_UI.fields.date)}</legend>
          <div className="mt-3 grid grid-cols-3 gap-2 min-[380px]:grid-cols-4 sm:grid-cols-7">
            {visibleDays.map((day) => (
              <Choice
                key={day.date}
                name={`${uid}-date`}
                value={day.date}
                checked={day.date === date}
                onChange={() => setDate(day.date)}
              >
                <time dateTime={day.date} className="py-2 leading-tight">
                  <span className="block text-xs font-semibold opacity-95">{getLocalizedWeekday(day.date, lang)}</span>
                  <span className="block tabular-nums">
                    {day.date.slice(8)}.{day.date.slice(5, 7)}
                  </span>
                </time>
              </Choice>
            ))}
          </div>
          {days.length > visibleDays.length ? (
            <button type="button" onClick={() => setShowAllDays(true)} className="link-action mt-1">
              {t(BOOKING_UI.moreDays)}
            </button>
          ) : null}
        </fieldset>

        <fieldset ref={timesRef} aria-describedby={errors.time ? `${uid}-time-error` : undefined}>
          <legend className={groupTitle}>{t(BOOKING_UI.fields.time)}</legend>
          <div className="mt-3 grid grid-cols-3 gap-2 min-[380px]:grid-cols-4 sm:grid-cols-6 lg:grid-cols-8">
            {times.map((slot) => (
              <Choice
                key={slot}
                name={`${uid}-time`}
                value={slot}
                checked={slot === chosenTime}
                onChange={() => {
                  setTime(slot);
                  setErrors((prev) => ({ ...prev, time: undefined }));
                }}
              >
                <span className="tabular-nums">{slot}</span>
              </Choice>
            ))}
          </div>
          {errors.time ? (
            <p id={`${uid}-time-error`} role="alert" className="mt-2 text-sm font-medium text-red-700">
              {errors.time}
            </p>
          ) : null}
        </fieldset>
      </>
    );
  };

  const renderPatientDetails = () => (
    <fieldset>
      <legend className={groupTitle}>{t(BOOKING_UI.fields.details)}</legend>
      <input
        type="text"
        name="company_website"
        value={trap}
        onChange={(e) => setTrap(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="mt-3 grid gap-4 sm:grid-cols-2 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <Field id={`${uid}-name`} label={t(BOOKING_UI.fields.name)} error={errors.name} className="sm:col-span-2 md:col-span-1">
          <input
            {...fieldProps("name")}
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            value={patient.name}
            onChange={(e) => updatePatient("name", e.target.value)}
            placeholder={t(BOOKING_UI.placeholders.name)}
          />
        </Field>
        <Field id={`${uid}-phone`} label={t(BOOKING_UI.fields.phone)} error={errors.phone}>
          <input
            {...fieldProps("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={patient.phone}
            onChange={(e) => updatePatient("phone", formatUzbekPhone(e.target.value))}
            onKeyDown={(e) => handleUzbekPhoneKeyDown(e, patient.phone, (v) => updatePatient("phone", v))}
          />
        </Field>
        <Field id={`${uid}-dob`} label={t(BOOKING_UI.fields.dob)} error={errors.dob}>
          <input
            {...fieldProps("dob")}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            required
            value={patient.dob}
            onChange={(e) => updatePatient("dob", formatDmyInput(e.target.value, patient.dob))}
            placeholder={DMY_PLACEHOLDER[lang]}
          />
        </Field>
        <Field id={`${uid}-note`} label={t(BOOKING_UI.fields.note)} className="sm:col-span-2 md:col-span-3">
          <textarea
            {...fieldProps("note")}
            rows={2}
            maxLength={240}
            value={patient.note}
            onChange={(e) => updatePatient("note", e.target.value)}
            placeholder={t(BOOKING_UI.placeholders.note)}
          />
        </Field>
      </div>
    </fieldset>
  );

  const renderForm = () => (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="min-w-0 space-y-8">
      <fieldset>
        <legend className={groupTitle}>{t(BOOKING_UI.fields.service)}</legend>
        <div className="mt-3 grid gap-2 min-[410px]:grid-cols-2 lg:grid-cols-3">
          {BOOKING_SERVICES.map((item) => (
            <Choice
              key={item.id}
              name={`${uid}-service`}
              value={item.id}
              checked={item.id === service.id}
              onChange={() => setServiceId(item.id)}
            >
              <span className="py-2 leading-snug">{t(item.title)}</span>
            </Choice>
          ))}
        </div>
      </fieldset>

      {renderDaysAndTimes()}

      {renderPatientDetails()}

      {undelivered ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-900">
          {t(BOOKING_UI.undelivered)}{" "}
          <a href={PHONE.href} className="whitespace-nowrap font-bold underline">
            {PHONE.display}
          </a>
        </div>
      ) : null}

      <div className="flex flex-col gap-4 border-t border-brand-teal/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div aria-live="polite">
          {chosenTime ? (
            <>
              <p className="text-sm text-ink-muted">{t(BOOKING_UI.chosen)}</p>
              <p className="font-display text-lg font-bold text-brand-ink">
                {formatReadableDate(date, lang)}, {chosenTime}
              </p>
            </>
          ) : (
            <p className="text-sm text-ink-muted">{t(BOOKING_UI.notChosen)}</p>
          )}
        </div>
        <div className="sm:text-right">
          <button
            type="submit"
            disabled={submitting || availability === null}
            className="btn-aura-primary w-full text-base disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {submitting
              ? t(BOOKING_UI.submitting)
              : t(isFallbackMode ? BOOKING_UI.submitHandoff : BOOKING_UI.submit)}
          </button>
          <p className="mt-2 text-xs text-ink-muted">
            {t(isFallbackMode ? BOOKING_UI.privacyHandoff : BOOKING_UI.privacy)}
          </p>
        </div>
      </div>
    </form>
  );

  return (
    <section
      ref={sectionRef}
      id="uchrashuv-vaqti"
      aria-labelledby="uchrashuv-vaqti-title"
      className="scroll-mt-20 bg-surface-mist py-14 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {breadcrumb}
        <Heading id="uchrashuv-vaqti-title" className={Heading === "h1" ? "page-title" : "section-title"}>
          {t(BOOKING_UI.title)}
        </Heading>
        {receipt ? null : (
          <p className="section-lead">{t(isFallbackMode ? BOOKING_UI.handoffSubtitle : BOOKING_UI.subtitle)}</p>
        )}

        <div className="mt-8 rounded-2xl border border-brand-teal/20 bg-white p-3 shadow-card min-[380px]:p-5 sm:p-8">
          {receipt ? renderSent() : renderForm()}
        </div>

        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-ink-muted">
          <span>{t(BOOKING_UI.urgent)}</span>
          {CLINIC.phones.map((phone) => (
            <a
              key={phone.raw}
              href={phone.href}
              className="whitespace-nowrap font-bold text-brand-tealDark hover:underline"
            >
              {phone.display}
            </a>
          ))}
        </p>
      </div>
    </section>
  );
};
