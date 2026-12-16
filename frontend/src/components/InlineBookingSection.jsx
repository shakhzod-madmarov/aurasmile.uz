import { useCallback, useEffect, useMemo, useState } from "react";
import { BOOKING_UI } from "../constants/booking";
import { BOOKING_SERVICES } from "../constants/bookingServices";
import { CLINIC } from "../constants/clinic";
import { DOCTOR_BY_ID, DOCTOR_UI, DOCTORS, getDoctorsForService } from "../constants/doctors";
import { BOOKING_PREFILL_EVENT, useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { fetchDentistAvailability, submitDentistBooking } from "../lib/medinsonBooking";
import { formatReadableDate } from "../utils/date";
import { notify } from "../utils/notify";
import { formatUzbekPhone, handleUzbekPhoneKeyDown, isValidUzbekPhone } from "../utils/phone";
import { isHoneypotTriggered, isRateLimited, sanitizeInput } from "../utils/security";
import { ClockIcon, PhoneIcon, ShieldCheckIcon, TelegramIcon } from "./MedicalIcons";

export const InlineBookingSection = ({ defaultServiceId = BOOKING_SERVICES[0].id }) => {
  const { lang, t } = useLanguage();
  const { consumePendingPrefill } = useBooking();

  const [schedule, setSchedule] = useState([]);
  const [publicKeyPem, setPublicKeyPem] = useState(null);
  const [loadingSlots, setLoadingSlots] = useState(true);

  const [selectedServiceId, setSelectedServiceId] = useState(defaultServiceId);
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("+998 ");
  const [notes, setNotes] = useState("");
  const [hpTrap, setHpTrap] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [resultReceipt, setResultReceipt] = useState(null);
  const [copied, setCopied] = useState(false);

  const loadSchedule = useCallback(async () => {
    setLoadingSlots(true);
    const data = await fetchDentistAvailability(14);
    const days = data.dates || [];
    setSchedule(days);
    setPublicKeyPem(data.publicKeyPem || null);
    if (days.length > 0) {
      setSelectedDate((prev) => (prev && days.some((d) => d.date === prev) ? prev : days[0].date));
      const firstDay = days[0];
      if (firstDay?.slots?.length > 0) {
        setSelectedTime((prev) => (prev && firstDay.slots.includes(prev) ? prev : firstDay.slots[0]));
      }
    }
    setLoadingSlots(false);
  }, []);

  useEffect(() => {
    loadSchedule();
  }, [loadSchedule]);

  useEffect(() => {
    const applyPrefill = (detail) => {
      if (!detail) return;
      if (detail.serviceId && BOOKING_SERVICES.some((s) => s.id === detail.serviceId)) {
        setSelectedServiceId(detail.serviceId);
      }
      if (detail.doctorId && DOCTOR_BY_ID[detail.doctorId]) {
        setSelectedDoctorId(detail.doctorId);
      }
      if (detail.notes) setNotes(detail.notes);
      setResultReceipt(null);
    };

    const initialPrefill = consumePendingPrefill();
    if (initialPrefill) applyPrefill(initialPrefill);

    const onPrefillEvent = (event) => applyPrefill(event.detail);
    window.addEventListener(BOOKING_PREFILL_EVENT, onPrefillEvent);
    return () => window.removeEventListener(BOOKING_PREFILL_EVENT, onPrefillEvent);
  }, [consumePendingPrefill]);

  const activeDaySlots = useMemo(() => {
    const found = schedule.find((d) => d.date === selectedDate);
    return found ? found.slots : [];
  }, [schedule, selectedDate]);

  useEffect(() => {
    if (activeDaySlots.length > 0 && !activeDaySlots.includes(selectedTime)) {
      setSelectedTime(activeDaySlots[0]);
    }
  }, [activeDaySlots, selectedTime]);

  const activeService = useMemo(
    () => BOOKING_SERVICES.find((s) => s.id === selectedServiceId) || BOOKING_SERVICES[0],
    [selectedServiceId],
  );

  // Doctors who perform the chosen service (a general consultation can go to anyone).
  const serviceDoctors = useMemo(() => {
    const list = getDoctorsForService(selectedServiceId);
    return list.length > 0 ? list : DOCTORS;
  }, [selectedServiceId]);

  useEffect(() => {
    if (selectedDoctorId && !serviceDoctors.some((d) => d.id === selectedDoctorId)) {
      setSelectedDoctorId("");
    }
  }, [serviceDoctors, selectedDoctorId]);

  const activeDoctor = selectedDoctorId ? DOCTOR_BY_ID[selectedDoctorId] : null;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isHoneypotTriggered(hpTrap)) return;

    const cleanName = sanitizeInput(patientName, 80);
    if (cleanName.length < 2) {
      notify.error(t(BOOKING_UI.errors.name));
      return;
    }
    if (!isValidUzbekPhone(patientPhone)) {
      notify.error(t(BOOKING_UI.errors.phone));
      return;
    }
    if (!selectedDate || !selectedTime) {
      notify.error(t(BOOKING_UI.errors.slot));
      return;
    }
    if (isRateLimited("booking_submit", 12000)) {
      notify.error(t(BOOKING_UI.errors.rateLimit));
      return;
    }

    setSubmitting(true);
    try {
      const receipt = await submitDentistBooking({
        name: cleanName,
        phone: patientPhone,
        serviceId: activeService.id,
        serviceLabel: t(activeService.title),
        doctorId: activeDoctor?.id || "",
        doctorName: activeDoctor?.name || "",
        date: selectedDate,
        time: selectedTime,
        notes,
        lang,
        publicKeyPem,
      });
      setResultReceipt(receipt);
      setCopied(false);
      await loadSchedule();
      notify.success(
        receipt.mode === "relay" ? t(BOOKING_UI.success.title) : t(BOOKING_UI.success.directTitle),
      );
      try {
        const { default: fireConfetti } = await import("canvas-confetti");
        fireConfetti({
          particleCount: 55,
          spread: 55,
          origin: { y: 0.72 },
          colors: ["#E2852E", "#F5C857", "#FFEE91", "#ABE0F0"],
        });
      } catch {
        // Ignore confetti failures in headless environments.
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!resultReceipt?.summaryText) return;
    try {
      await navigator.clipboard.writeText(resultReceipt.summaryText);
      setCopied(true);
      notify.success(t(BOOKING_UI.success.copiedMsg));
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="uchrashuv-vaqti"
      aria-labelledby="uchrashuv-vaqti-title"
      className="relative overflow-hidden border-t border-[#478D8B]/15 bg-surface-warm py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#478D8B]/15 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="aura-pill-teal">{t(BOOKING_UI.eyebrow)}</span>
            <h2 id="uchrashuv-vaqti-title" className="mt-4 font-display text-3xl font-bold text-brand-ink sm:text-4xl">
              {t(BOOKING_UI.title)}
            </h2>
            <p className="mt-3 text-base text-ink-muted">{t(BOOKING_UI.subtitle)}</p>
          </div>

          <a href={CLINIC.phones[0].href} className="btn-aura-gold self-start">
            <PhoneIcon className="h-4 w-4 text-brand-orangeDark" />
            <span>24/7: {CLINIC.phones[0].display}</span>
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Service + Date + Time Picker */}
          <div className="aura-card min-w-0 p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-7">
              <div>
                <label
                  htmlFor="booking-service"
                  className="mb-2.5 block font-display text-sm font-bold text-brand-ink"
                >
                  <span className="mr-1.5 text-[#478D8B]">01.</span>
                  {t(BOOKING_UI.fields.service)}
                </label>
                <select
                  id="booking-service"
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full rounded-xl border border-[#478D8B]/25 bg-white px-4 py-3.5 text-sm font-semibold text-brand-ink focus:border-[#478D8B] focus:outline-none"
                >
                  {BOOKING_SERVICES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {t(item.title)} — ~{item.durationMin} {t({ uz: "daqiqa", ru: "мин", en: "min" })}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-doctor"
                  className="mb-2.5 block font-display text-sm font-bold text-brand-ink"
                >
                  <span className="mr-1.5 text-[#478D8B]">02.</span>
                  {t(DOCTOR_UI.doctorField)}
                </label>
                <select
                  id="booking-doctor"
                  value={selectedDoctorId}
                  onChange={(e) => setSelectedDoctorId(e.target.value)}
                  className="w-full rounded-xl border border-[#478D8B]/25 bg-white px-4 py-3.5 text-sm font-semibold text-brand-ink focus:border-[#478D8B] focus:outline-none"
                >
                  <option value="">{t(DOCTOR_UI.anyDoctor)}</option>
                  {serviceDoctors.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.name} — {t(doc.role)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0">
                <p className="mb-2.5 font-display text-sm font-bold text-brand-ink">
                  <span className="mr-1.5 text-[#478D8B]">03.</span>
                  {t(BOOKING_UI.fields.date)}
                </p>
                <div className="no-scrollbar flex max-w-full gap-2.5 overflow-x-auto pb-2">
                  {loadingSlots ? (
                    <div className="h-12 w-full animate-pulse rounded-xl bg-[#EEF9F9]" />
                  ) : (
                    schedule.slice(0, 10).map((day) => {
                      const active = day.date === selectedDate;
                      return (
                        <button
                          key={day.date}
                          type="button"
                          onClick={() => setSelectedDate(day.date)}
                          className={`shrink-0 rounded-2xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                            active
                              ? "border-[#377270] bg-[#478D8B] text-white shadow-sm"
                              : "border-[#478D8B]/20 bg-white text-brand-ink hover:border-[#478D8B]"
                          }`}
                        >
                          <time dateTime={day.date} className="block">
                            {formatReadableDate(day.date, lang)}
                          </time>
                          <div className={`mt-0.5 text-[11px] ${active ? "text-[#D9F2F1]" : "text-ink-muted"}`}>
                            {day.slots.length} {t({ uz: "bo'sh vaqt", ru: "слотов", en: "slots" })}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              <div>
                <p className="mb-2.5 font-display text-sm font-bold text-brand-ink">
                  <span className="mr-1.5 text-[#478D8B]">04.</span>
                  {t(BOOKING_UI.fields.time)}
                </p>
                <div className="grid grid-cols-2 gap-2 min-[360px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-6">
                  {activeDaySlots.map((slot) => {
                    const active = slot === selectedTime;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`min-h-[44px] rounded-xl border py-2.5 text-xs font-bold transition-all ${
                          active
                            ? "border-[#478D8B] bg-[#FFEE91] text-brand-ink shadow-sm ring-2 ring-[#478D8B]/25"
                            : "border-[#478D8B]/15 bg-white text-brand-ink hover:border-[#8BBFBD] hover:bg-[#F1F9F8]"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#8BBFBD]/40 bg-[#F1F9F8] p-4 text-xs text-slate-800">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#377270]" />
                <p className="font-medium leading-relaxed">{t(BOOKING_UI.nightBanner)}</p>
              </div>
            </div>
          </div>

          {/* Right: Patient Details or Confirmed Ticket */}
          <div className="aura-card min-w-0 p-6 sm:p-8 lg:col-span-5">
            {resultReceipt ? (
              <div className="flex h-full flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-900">
                    <ShieldCheckIcon className="h-4 w-4" />
                    <span>Ref: {resultReceipt.bookingRef}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-brand-ink">
                    {resultReceipt.mode === "relay"
                      ? t(BOOKING_UI.success.title)
                      : t(BOOKING_UI.success.directTitle)}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {resultReceipt.mode === "relay"
                      ? t(BOOKING_UI.success.hint)
                      : t(BOOKING_UI.success.directHint)}
                  </p>

                  <pre className="overflow-x-auto whitespace-pre-wrap rounded-2xl border border-amber-900/10 bg-surface-warm p-4 font-sans text-xs font-medium leading-relaxed text-brand-ink">
                    {resultReceipt.summaryText}
                  </pre>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="btn-aura-gold w-full justify-center"
                  >
                    {copied ? t(BOOKING_UI.success.copiedMsg) : t(BOOKING_UI.success.copyBtn)}
                  </button>

                  <div className="grid gap-2 sm:grid-cols-2">
                    <a
                      href={resultReceipt.telegramChannelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-aura-primary w-full justify-center text-xs"
                    >
                      <TelegramIcon className="h-4 w-4" />
                      <span>{t(BOOKING_UI.success.telegramBtn)}</span>
                    </a>
                    <a
                      href={CLINIC.phones[0].href}
                      className="btn-aura-sky w-full justify-center text-xs"
                    >
                      <PhoneIcon className="h-4 w-4" />
                      <span>{CLINIC.phones[0].display}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setResultReceipt(null)}
                    className="w-full pt-2 text-center text-xs font-semibold text-ink-muted underline hover:text-brand-orangeDark"
                  >
                    {t(BOOKING_UI.success.newBooking)}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="rounded-2xl border border-[#478D8B]/25 bg-[#F1F9F8] px-4 py-3 text-xs">
                  <div className="font-semibold text-brand-ink">
                    {t(activeService.title)}
                    {activeDoctor ? <span className="font-normal text-ink-muted"> • {activeDoctor.name}</span> : null}
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-[#377270]">
                    {selectedDate ? formatReadableDate(selectedDate, lang) : "—"} • {selectedTime || "—"}
                  </div>
                </div>

                <input
                  type="text"
                  name="company_website"
                  value={hpTrap}
                  onChange={(e) => setHpTrap(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div>
                  <label htmlFor="patient-name" className="mb-1.5 block text-xs font-semibold text-brand-ink">
                    {t(BOOKING_UI.fields.name)} *
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder={t(BOOKING_UI.placeholders.name)}
                    className="w-full rounded-xl border border-[#478D8B]/20 bg-surface-warm px-4 py-3 text-sm font-medium text-brand-ink focus:border-[#478D8B] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="patient-phone" className="mb-1.5 block text-xs font-semibold text-brand-ink">
                    {t(BOOKING_UI.fields.phone)} *
                  </label>
                  <input
                    id="patient-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(formatUzbekPhone(e.target.value))}
                    onKeyDown={(e) => handleUzbekPhoneKeyDown(e, patientPhone, setPatientPhone)}
                    placeholder="+998 (95) 338-99-88"
                    className="w-full rounded-xl border border-[#478D8B]/20 bg-surface-warm px-4 py-3 text-sm font-semibold text-brand-ink focus:border-[#478D8B] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="patient-notes" className="mb-1.5 block text-xs font-semibold text-brand-ink">
                    {t(BOOKING_UI.fields.notes)}
                  </label>
                  <textarea
                    id="patient-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t(BOOKING_UI.placeholders.notes)}
                    className="w-full rounded-xl border border-[#478D8B]/20 bg-surface-warm px-4 py-3 text-sm text-brand-ink focus:border-[#478D8B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-aura-primary w-full justify-center py-4 disabled:opacity-60"
                >
                  {submitting ? t(BOOKING_UI.submitting) : t(BOOKING_UI.submit)}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
