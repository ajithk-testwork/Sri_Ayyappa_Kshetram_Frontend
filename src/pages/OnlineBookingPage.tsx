import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  FileText,
  Flower2,
  Heart,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  UserRound,
  XCircle,
} from "lucide-react";

import {
  BOOKING_POOJA_OPTIONS,
  NAKSHATRAS,
  PoojaBookingRecord,
  TEMPLE_IMAGES,
} from "../data/templeData";

interface OnlineBookingPageProps {
  initialPoojaName?: string | null;
  onCompleteBooking: (
    booking: Omit<PoojaBookingRecord, "referenceId" | "createdAt">,
  ) => PoojaBookingRecord;
}

const STEP_LABELS = [
  { step: 1, label: "Select Pooja", icon: Flower2 },
  { step: 2, label: "Date & Time", icon: CalendarDays },
  { step: 3, label: "Your Details", icon: UserRound },
  { step: 4, label: "Review", icon: FileText },
  { step: 5, label: "Confirmation", icon: CheckCircle2 },
];

const TIME_SLOTS = [
  {
    value: "Morning (5:30 AM – 10:30 AM)",
    title: "Morning",
    hours: "5:30 AM – 10:30 AM",
    description: "Morning temple session",
  },
  {
    value: "Evening (5:00 PM – 8:30 PM)",
    title: "Evening",
    hours: "5:00 PM – 8:30 PM",
    description: "Evening temple session",
  },
];

const inputClass =
  "mt-2 w-full rounded-xl border border-[#DED3C0] bg-white px-4 py-3.5 text-sm text-[#292521] outline-none transition placeholder:text-[#A49A8B] focus:border-[#A77A23] focus:ring-2 focus:ring-[#C99A36]/20";

const labelClass = "text-sm font-semibold text-[#39080D]";

function getLocalDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDate(date: string) {
  if (!date) return "To be confirmed";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function OnlineBookingPage({
  initialPoojaName,
  onCompleteBooking,
}: OnlineBookingPageProps) {
  const [currentStep, setCurrentStep] = useState(1);

  const [selectedPoojaName, setSelectedPoojaName] = useState("Ganapathy Homam");

  const [poojaDate, setPoojaDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return getLocalDate(tomorrow);
  });

  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0].value);

  const [devoteeName, setDevoteeName] = useState("");
  const [devoteePhone, setDevoteePhone] = useState("");
  const [devoteeEmail, setDevoteeEmail] = useState("");
  const [devoteeCity, setDevoteeCity] = useState("K.K. Nagar, Chennai");

  const [gotra, setGotra] = useState("");
  const [nakshatra, setNakshatra] = useState("Not Specified");

  const [formError, setFormError] = useState<string | null>(null);

  const [confirmedRecord, setConfirmedRecord] =
    useState<PoojaBookingRecord | null>(null);

  const today = getLocalDate(new Date());

  useEffect(() => {
    if (!initialPoojaName) return;

    const match = BOOKING_POOJA_OPTIONS.find(
      (option) => option.name.toLowerCase() === initialPoojaName.toLowerCase(),
    );

    setSelectedPoojaName(match?.name ?? initialPoojaName);
    setCurrentStep(1);
  }, [initialPoojaName]);

  const activePoojaOption = BOOKING_POOJA_OPTIONS.find(
    (pooja) => pooja.name === selectedPoojaName,
  ) ?? {
    id: selectedPoojaName.toLowerCase().replace(/\s+/g, "-"),
    name: selectedPoojaName,
    categoryLabel: "Sacred Seva",
    price: null,
    priceLabel: "Contact Temple Office",
  };

  const sankalpamSummary =
    [gotra.trim(), nakshatra !== "Not Specified" ? nakshatra : ""]
      .filter(Boolean)
      .join(" • ") || "Not provided";

  const validateDate = () => {
    if (!poojaDate) {
      setFormError("Please select your preferred pooja date.");
      return false;
    }

    if (poojaDate < today) {
      setFormError("Please select today or a future date.");
      return false;
    }

    return true;
  };

  const validateDevotee = () => {
    if (!devoteeName.trim()) {
      setFormError("Please enter your full name.");
      return false;
    }

    const phone = devoteePhone.replace(/\D/g, "");

    if (phone.length !== 10) {
      setFormError("Please enter a valid 10-digit mobile number.");
      return false;
    }

    if (
      devoteeEmail.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(devoteeEmail.trim())
    ) {
      setFormError("Please enter a valid email address.");
      return false;
    }

    return true;
  };

  const handleGoToStep = (targetStep: number) => {
    setFormError(null);

    if (targetStep > 1 && !validateDate()) {
      setCurrentStep(2);
      return;
    }

    if (targetStep >= 4 && !validateDevotee()) {
      setCurrentStep(3);
      return;
    }

    setCurrentStep(targetStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleConfirmBooking = () => {
    setFormError(null);

    if (!validateDate()) {
      setCurrentStep(2);
      return;
    }

    if (!validateDevotee()) {
      setCurrentStep(3);
      return;
    }

    const saved = onCompleteBooking({
      poojaName: activePoojaOption.name,
      priceLabel: activePoojaOption.priceLabel,
      date: poojaDate || "To be confirmed",
      slot: timeSlot,
      devoteeName: devoteeName.trim(),
      phone: devoteePhone.trim(),
      email: devoteeEmail.trim(),
      city: devoteeCity.trim(),
      gotra: gotra.trim(),
      nakshatra,
    });

    setConfirmedRecord(saved);
    setCurrentStep(5);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setConfirmedRecord(null);
    setFormError(null);
    setCurrentStep(1);

    setSelectedPoojaName("Ganapathy Homam");

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setPoojaDate(getLocalDate(tomorrow));

    setTimeSlot(TIME_SLOTS[0].value);

    setDevoteeName("");
    setDevoteePhone("");
    setDevoteeEmail("");
    setDevoteeCity("K.K. Nagar, Chennai");

    setGotra("");
    setNakshatra("Not Specified");
  };

  const selectedStep = STEP_LABELS.find((step) => step.step === currentStep);

  return (
    <div className="flex mt-30 w-full flex-col bg-[#F8F3E9]">
      {/* HERO SECTION */}
      <section className="relative isolate min-h-[340px] overflow-hidden bg-[#39080D] md:min-h-[380px] lg:min-h-[420px]">
        {/* Background image */}
        <img
          src={TEMPLE_IMAGES.bookingHero}
          alt="Sri Ayyappa Kshetram temple"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center brightness-110"
        />

        {/* Overall light tint */}
        <div className="absolute inset-0 -z-10 bg-[#39080D]/10" />

        {/* Text readability - left side only */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#39080D]/75 via-[#39080D]/35 to-transparent" />

        {/* Subtle bottom gradient */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#39080D]/35 via-transparent to-transparent" />

        {/* Gold bottom border */}
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#C99A36] via-[#E9B949] to-transparent" />

        {/* Hero content */}
        <div className="relative z-10 mx-auto grid min-h-[340px] max-w-7xl grid-cols-1 items-center gap-8 px-5 py-12 sm:px-8 md:min-h-[380px] md:grid-cols-[1fr_auto] md:py-14 lg:min-h-[420px] lg:px-10">
          {/* Left content */}
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#E9B949]" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9B949]">
                Sri Ayyappa Kshetram • Est. 1973
              </span>
            </div>

            <h1 className="font-serif text-4xl font-bold leading-[1.15] text-[#FFF9ED] sm:text-5xl md:text-6xl lg:text-7xl">
              Online Pooja
              <span className="block text-[#E9B949]">Booking</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/95 sm:text-base md:text-lg">
              Reserve your preferred pooja and offer your prayers at Sri Ayyappa
              Kshetram.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <Flower2 size={19} className="text-[#E9B949]" />

              <span className="font-serif text-base italic text-[#F5D58A]">
                Swamiye Saranam Ayyappa
              </span>
            </div>
          </div>

          {/* Temple timings card */}
          <div className="w-full max-w-sm rounded-2xl border border-[#C99A36]/50 bg-[#F8F3E9]/95 p-5 shadow-2xl backdrop-blur-md md:w-[290px]">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#681018] text-[#E9B949]">
                <Clock3 size={24} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#A77A23]">
                  Temple Timings
                </p>

                <p className="mt-1 text-sm font-bold text-[#39080D]">
                  Daily Pooja Hours
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3 border-t border-[#DED3C0] pt-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-[#665D52]">Morning</span>
                <span className="text-sm font-bold text-[#39080D]">
                  5:30 AM – 10:30 AM
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-[#665D52]">Evening</span>
                <span className="text-sm font-bold text-[#39080D]">
                  5:00 PM – 8:30 PM
                </span>
              </div>
            </div>

            <p className="mt-4 text-[11px] leading-5 text-[#817466]">
              Please check with the temple office for special pooja timings.
            </p>
          </div>
        </div>
      </section>

      {/* BOOKING CONTENT */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-5 py-10 sm:px-8 md:py-14 lg:px-10">
        {/* SIMPLE PROGRESS */}
        <div className="rounded-2xl border border-[#E6DCC8] bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#A77A23]">
                Your booking journey
              </p>

              <p className="mt-1 text-sm font-semibold text-[#39080D]">
                Step {currentStep} of 5
                <span className="font-normal text-[#817466]">
                  {" "}
                  • {selectedStep?.label}
                </span>
              </p>
            </div>

            <span className="text-sm font-bold tabular-nums text-[#681018]">
              {Math.round((currentStep / 5) * 100)}%
            </span>
          </div>

          <div className="mb-5 h-2 overflow-hidden rounded-full bg-[#EEE7DA]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#681018] to-[#C99A36] transition-all duration-500"
              style={{ width: `${(currentStep / 5) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-5 gap-2">
            {STEP_LABELS.map((item) => {
              const Icon = item.icon;
              const isCurrent = currentStep === item.step;
              const isPast = currentStep > item.step;

              return (
                <button
                  key={item.step}
                  type="button"
                  disabled={item.step > currentStep || currentStep === 5}
                  onClick={() => handleGoToStep(item.step)}
                  className={`flex min-w-0 flex-col items-center gap-2 rounded-xl px-1 py-3 text-center transition-all sm:flex-row sm:justify-center sm:gap-2 ${
                    isCurrent
                      ? "bg-[#681018] text-white shadow-md"
                      : isPast
                        ? "bg-[#F4EBDD] text-[#681018]"
                        : "bg-[#F8F5EF] text-[#A49A8B]"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      isCurrent
                        ? "bg-[#E9B949] text-[#39080D]"
                        : isPast
                          ? "bg-[#681018] text-white"
                          : "bg-white text-[#817466]"
                    }`}
                  >
                    {isPast ? <Check size={16} /> : <Icon size={16} />}
                  </span>

                  <span className="min-w-0">
                    <span className="hidden text-[9px] font-bold uppercase tracking-wider sm:block">
                      Step {item.step}
                    </span>

                    <span className="block text-[10px] font-bold leading-tight sm:text-xs">
                      {item.label}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ERROR MESSAGE */}
        {formError && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-800"
          >
            <XCircle size={20} className="mt-0.5 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        {/* FORM + SUMMARY */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* MAIN FORM */}
          <div className="min-w-0 rounded-2xl border border-[#E6DCC8] bg-white p-5 shadow-sm sm:p-8 lg:col-span-8">
            {/* STEP 1 - POOJA */}
            {currentStep === 1 && (
              <div className="space-y-7">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#A77A23]">
                    Step 01
                  </span>

                  <h2 className="mt-2 font-serif text-2xl font-bold text-[#39080D] sm:text-3xl">
                    Choose Your Pooja
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#817466]">
                    Select the pooja or vazhipadu you wish to offer. You can
                    review your selection before submitting.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F8F3E9] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#681018] text-[#E9B949]">
                      <Flower2 size={20} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[#39080D]">
                        Sacred Pooja Offerings
                      </p>

                      <p className="text-xs text-[#817466]">
                        Choose one offering
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#681018]">
                    {BOOKING_POOJA_OPTIONS.length} Sevas
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {BOOKING_POOJA_OPTIONS.map((pooja) => {
                    const isSelected = selectedPoojaName === pooja.name;

                    return (
                      <button
                        key={pooja.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setSelectedPoojaName(pooja.name);
                          setFormError(null);
                        }}
                        className={`group rounded-xl border p-4 text-left transition-all ${
                          isSelected
                            ? "border-[#681018] bg-[#681018] text-white shadow-md ring-2 ring-[#681018]/10"
                            : "border-[#E6DCC8] bg-[#FFFEFC] text-[#39080D] hover:border-[#C99A36] hover:bg-[#F8F3E9]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wider ${
                                isSelected ? "text-[#E9B949]" : "text-[#A77A23]"
                              }`}
                            >
                              {pooja.categoryLabel}
                            </span>

                            <h3 className="mt-2 font-serif text-lg font-bold leading-snug">
                              {pooja.name}
                            </h3>
                          </div>

                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                              isSelected
                                ? "bg-[#E9B949] text-[#39080D]"
                                : "border border-[#DED3C0] text-[#A49A8B]"
                            }`}
                          >
                            {isSelected ? (
                              <Check size={16} />
                            ) : (
                              <span className="h-2 w-2 rounded-full bg-current" />
                            )}
                          </span>
                        </div>

                        <div
                          className={`mt-5 flex items-center justify-between border-t pt-3 ${
                            isSelected ? "border-white/20" : "border-[#E6DCC8]"
                          }`}
                        >
                          <span
                            className={`text-xs ${
                              isSelected ? "text-white/70" : "text-[#817466]"
                            }`}
                          >
                            Offering amount
                          </span>

                          <span
                            className={`text-sm font-bold ${
                              isSelected ? "text-[#E9B949]" : "text-[#681018]"
                            }`}
                          >
                            {pooja.priceLabel}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {!BOOKING_POOJA_OPTIONS.some(
                  (pooja) => pooja.name === selectedPoojaName,
                ) && (
                  <div className="rounded-xl border border-[#C99A36] bg-[#F8F3E9] p-4">
                    <p className="text-xs font-bold uppercase text-[#A77A23]">
                      Selected from services
                    </p>

                    <p className="mt-1 font-serif text-lg font-bold text-[#39080D]">
                      {selectedPoojaName}
                    </p>

                    <p className="mt-1 text-sm text-[#817466]">
                      {activePoojaOption.priceLabel}
                    </p>
                  </div>
                )}

                <div className="flex justify-end border-t border-[#E6DCC8] pt-5">
                  <button
                    type="button"
                    onClick={() => handleGoToStep(2)}
                    className="inline-flex items-center gap-3 rounded-xl bg-[#681018] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#39080D]"
                  >
                    Continue
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2 - DATE AND TIME */}
            {currentStep === 2 && (
              <div className="space-y-7">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#A77A23]">
                    Step 02
                  </span>

                  <h2 className="mt-2 font-serif text-2xl font-bold text-[#39080D] sm:text-3xl">
                    Choose Date & Time
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#817466]">
                    Select your preferred date and temple session. The temple
                    office will confirm the final schedule.
                  </p>
                </div>

                <div>
                  <label htmlFor="pooja-date" className={labelClass}>
                    Preferred Pooja Date
                  </label>

                  <div className="relative">
                    <CalendarDays
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A77A23]"
                    />

                    <input
                      id="pooja-date"
                      type="date"
                      min={today}
                      value={poojaDate}
                      onChange={(event) => {
                        setPoojaDate(event.target.value);
                        setFormError(null);
                      }}
                      className={`${inputClass} pl-12`}
                    />
                  </div>

                  <p className="mt-2 text-xs leading-5 text-[#817466]">
                    Your selected date is a preference and is subject to temple
                    schedule confirmation.
                  </p>
                </div>

                <div>
                  <h3 className={labelClass}>Preferred Time</h3>

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {TIME_SLOTS.map((slot) => {
                      const isSelected = timeSlot === slot.value;

                      return (
                        <button
                          key={slot.value}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setTimeSlot(slot.value)}
                          className={`rounded-xl border p-5 text-left transition-all ${
                            isSelected
                              ? "border-[#681018] bg-[#681018] text-white shadow-md"
                              : "border-[#E6DCC8] bg-[#FFFEFC] text-[#39080D] hover:border-[#C99A36]"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span
                                className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                                  isSelected
                                    ? "bg-white/10 text-[#E9B949]"
                                    : "bg-[#F8F3E9] text-[#A77A23]"
                                }`}
                              >
                                <Clock3 size={21} />
                              </span>

                              <span className="font-serif text-lg font-bold">
                                {slot.title}
                              </span>
                            </div>

                            {isSelected && (
                              <CheckCircle2
                                size={21}
                                className="text-[#E9B949]"
                              />
                            )}
                          </div>

                          <p
                            className={`mt-4 text-sm font-bold ${
                              isSelected ? "text-[#E9B949]" : "text-[#681018]"
                            }`}
                          >
                            {slot.hours}
                          </p>

                          <p
                            className={`mt-1 text-xs ${
                              isSelected ? "text-white/65" : "text-[#817466]"
                            }`}
                          >
                            {slot.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#E6DCC8] pt-5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleGoToStep(1)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DED3C0] px-6 py-3.5 text-sm font-bold text-[#681018] transition hover:bg-[#F8F3E9]"
                  >
                    <ArrowLeft size={17} />
                    Back
                  </button>

                  <button
                    type="button"
                    onClick={() => handleGoToStep(3)}
                    className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#681018] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#39080D]"
                  >
                    Continue
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3 - DEVOTEE DETAILS */}
            {currentStep === 3 && (
              <div className="space-y-7">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#A77A23]">
                    Step 03
                  </span>

                  <h2 className="mt-2 font-serif text-2xl font-bold text-[#39080D] sm:text-3xl">
                    Your Details
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#817466]">
                    Please provide your contact details so the temple office can
                    reach you about your booking.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="booking-name" className={labelClass}>
                      Full Name <span className="text-red-600">*</span>
                    </label>

                    <input
                      id="booking-name"
                      type="text"
                      autoComplete="name"
                      value={devoteeName}
                      onChange={(event) => setDevoteeName(event.target.value)}
                      placeholder="Enter your full name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-phone" className={labelClass}>
                      Mobile Number <span className="text-red-600">*</span>
                    </label>

                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#817466]">
                        +91
                      </span>

                      <input
                        id="booking-phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        maxLength={10}
                        value={devoteePhone}
                        onChange={(event) =>
                          setDevoteePhone(
                            event.target.value.replace(/\D/g, "").slice(0, 10),
                          )
                        }
                        placeholder="10-digit mobile number"
                        className={`${inputClass} pl-14`}
                      />
                    </div>

                    <p className="mt-1 text-xs text-[#817466]">
                      Enter your 10-digit Indian mobile number.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="booking-email" className={labelClass}>
                      Email Address
                      <span className="ml-1 font-normal text-[#817466]">
                        (Optional)
                      </span>
                    </label>

                    <input
                      id="booking-email"
                      type="email"
                      autoComplete="email"
                      value={devoteeEmail}
                      onChange={(event) => setDevoteeEmail(event.target.value)}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-city" className={labelClass}>
                      City / Locality
                    </label>

                    <input
                      id="booking-city"
                      type="text"
                      autoComplete="address-level2"
                      value={devoteeCity}
                      onChange={(event) => setDevoteeCity(event.target.value)}
                      placeholder="Enter your city"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* OPTIONAL SANKALPAM DETAILS */}
                <div className="rounded-xl border border-[#E6DCC8] bg-[#F8F3E9] p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#681018] text-[#E9B949]">
                      <Star size={20} />
                    </div>

                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#39080D]">
                        Sankalpam Details
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-[#817466]">
                        Gotra and birth star are optional. You may leave these
                        fields blank if you do not know them.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-gotra" className={labelClass}>
                        Gotra
                        <span className="ml-1 font-normal text-[#817466]">
                          (Optional)
                        </span>
                      </label>

                      <input
                        id="booking-gotra"
                        type="text"
                        value={gotra}
                        onChange={(event) => setGotra(event.target.value)}
                        placeholder="Enter your Gotra"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="booking-nakshatra" className={labelClass}>
                        Birth Star / Nakshatra
                      </label>

                      <select
                        id="booking-nakshatra"
                        value={nakshatra}
                        onChange={(event) => setNakshatra(event.target.value)}
                        className={inputClass}
                      >
                        <option value="Not Specified">
                          Select your birth star
                        </option>

                        {NAKSHATRAS.map((star) => (
                          <option key={star} value={star}>
                            {star}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#E6DCC8] pt-5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleGoToStep(2)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DED3C0] px-6 py-3.5 text-sm font-bold text-[#681018] transition hover:bg-[#F8F3E9]"
                  >
                    <ArrowLeft size={17} />
                    Back
                  </button>

                  <button
                    type="button"
                    onClick={() => handleGoToStep(4)}
                    className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#681018] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#39080D]"
                  >
                    Review Booking
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4 - REVIEW */}
            {currentStep === 4 && (
              <div className="space-y-7">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#A77A23]">
                    Step 04
                  </span>

                  <h2 className="mt-2 font-serif text-2xl font-bold text-[#39080D] sm:text-3xl">
                    Review Your Booking
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#817466]">
                    Please check your details carefully before submitting your
                    pooja request.
                  </p>
                </div>

                <div className="overflow-hidden rounded-xl border border-[#E6DCC8]">
                  <div className="bg-[#681018] p-5 text-white">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#E9B949]">
                      Selected Pooja
                    </p>

                    <h3 className="mt-2 font-serif text-2xl font-bold">
                      {activePoojaOption.name}
                    </h3>

                    <p className="mt-2 text-sm text-white/75">
                      {activePoojaOption.categoryLabel}
                    </p>

                    <p className="mt-3 text-lg font-bold text-[#E9B949]">
                      {activePoojaOption.priceLabel}
                    </p>
                  </div>

                  <div className="divide-y divide-[#E6DCC8]">
                    <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-semibold uppercase text-[#817466]">
                          Preferred Date
                        </p>

                        <p className="mt-1 text-sm font-bold text-[#39080D]">
                          {formatDate(poojaDate)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase text-[#817466]">
                          Preferred Time
                        </p>

                        <p className="mt-1 text-sm font-bold text-[#39080D]">
                          {timeSlot}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-semibold uppercase text-[#817466]">
                          Devotee Name
                        </p>

                        <p className="mt-1 text-sm font-bold text-[#39080D]">
                          {devoteeName}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase text-[#817466]">
                          Mobile Number
                        </p>

                        <p className="mt-1 text-sm font-bold text-[#39080D]">
                          +91 {devoteePhone}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase text-[#817466]">
                          Email Address
                        </p>

                        <p className="mt-1 break-all text-sm font-bold text-[#39080D]">
                          {devoteeEmail || "Not provided"}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase text-[#817466]">
                          City / Locality
                        </p>

                        <p className="mt-1 text-sm font-bold text-[#39080D]">
                          {devoteeCity || "Not provided"}
                        </p>
                      </div>

                      <div className="sm:col-span-2">
                        <p className="text-xs font-semibold uppercase text-[#817466]">
                          Gotra & Birth Star
                        </p>

                        <p className="mt-1 text-sm font-bold text-[#39080D]">
                          {sankalpamSummary}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-[#F8F3E9] p-4">
                  <ShieldCheck
                    size={21}
                    className="mt-0.5 shrink-0 text-[#A77A23]"
                  />

                  <p className="text-xs leading-6 text-[#665D52]">
                    By submitting, you are sending a booking request to the
                    temple office. The temple team will contact you to confirm
                    the schedule and offering details.
                  </p>
                </div>

                <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#E6DCC8] pt-5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleGoToStep(3)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DED3C0] px-6 py-3.5 text-sm font-bold text-[#681018] transition hover:bg-[#F8F3E9]"
                  >
                    <ArrowLeft size={17} />
                    Edit Details
                  </button>

                  <button
                    type="button"
                    onClick={handleConfirmBooking}
                    className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#681018] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#39080D]"
                  >
                    Submit Booking Request
                    <CheckCircle2 size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 5 - CONFIRMATION */}
            {currentStep === 5 && (
              <div className="flex flex-col items-center py-8 text-center sm:py-12">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E9F5E9] text-[#287A3D]">
                  <CheckCircle2 size={48} />
                </div>

                <span className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#A77A23]">
                  Booking Request Submitted
                </span>

                <h2 className="mt-3 font-serif text-3xl font-bold text-[#39080D] sm:text-4xl">
                  Swamiye Saranam Ayyappa
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-7 text-[#817466]">
                  Thank you, {confirmedRecord?.devoteeName || devoteeName}. Your
                  pooja booking request has been recorded. The temple office
                  will contact you to confirm the final schedule and offering
                  details.
                </p>

                <div className="mt-8 w-full max-w-md rounded-2xl border border-[#E6DCC8] bg-[#F8F3E9] p-6 text-left">
                  <div className="flex items-center justify-between gap-3 border-b border-[#DED3C0] pb-4">
                    <span className="text-xs font-semibold uppercase text-[#817466]">
                      Booking Reference
                    </span>

                    <span className="text-sm font-bold text-[#681018]">
                      {confirmedRecord?.referenceId ?? "Unavailable"}
                    </span>
                  </div>

                  <div className="mt-4 space-y-4">
                    <div>
                      <p className="text-xs text-[#817466]">Selected Pooja</p>

                      <p className="mt-1 text-sm font-bold text-[#39080D]">
                        {confirmedRecord?.poojaName ?? activePoojaOption.name}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#817466]">Preferred Date</p>

                      <p className="mt-1 text-sm font-bold text-[#39080D]">
                        {formatDate(confirmedRecord?.date ?? poojaDate)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#817466]">Preferred Time</p>

                      <p className="mt-1 text-sm font-bold text-[#39080D]">
                        {confirmedRecord?.slot ?? timeSlot}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex max-w-md items-start gap-3 rounded-xl border border-[#C99A36]/30 bg-white p-4 text-left">
                  <Phone size={19} className="mt-0.5 shrink-0 text-[#A77A23]" />

                  <p className="text-xs leading-6 text-[#665D52]">
                    Please wait for the temple office to contact you regarding
                    confirmation. Your request is not a confirmed appointment
                    until the temple office confirms it.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#681018] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#39080D]"
                >
                  <Heart size={17} />
                  Book Another Pooja
                </button>
              </div>
            )}
          </div>

          {/* BOOKING SUMMARY */}
          {currentStep !== 5 && (
            <aside className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-[140px] lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-[#E6DCC8] bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-[#E6DCC8] px-5 py-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#A77A23]">
                      Your Selection
                    </p>

                    <h3 className="mt-1 font-serif text-xl font-bold text-[#39080D]">
                      Booking Summary
                    </h3>
                  </div>

                  <FileText size={22} className="text-[#681018]" />
                </div>

                <div className="space-y-5 p-5">
                  <div className="rounded-xl bg-[#681018] p-5 text-white">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#E9B949]">
                      Selected Pooja
                    </p>

                    <h4 className="mt-2 font-serif text-xl font-bold">
                      {activePoojaOption.name}
                    </h4>

                    <p className="mt-2 text-sm text-white/70">
                      {activePoojaOption.categoryLabel}
                    </p>

                    <div className="mt-4 border-t border-white/20 pt-3">
                      <p className="text-xs text-white/70">Offering Amount</p>

                      <p className="mt-1 text-lg font-bold text-[#E9B949]">
                        {activePoojaOption.priceLabel}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CalendarDays
                        size={19}
                        className="mt-0.5 shrink-0 text-[#A77A23]"
                      />

                      <div>
                        <p className="text-xs text-[#817466]">Preferred Date</p>

                        <p className="mt-1 text-sm font-semibold text-[#39080D]">
                          {formatDate(poojaDate)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock3
                        size={19}
                        className="mt-0.5 shrink-0 text-[#A77A23]"
                      />

                      <div>
                        <p className="text-xs text-[#817466]">Preferred Time</p>

                        <p className="mt-1 text-sm font-semibold text-[#39080D]">
                          {timeSlot.split(" (")[0]}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <UserRound
                        size={19}
                        className="mt-0.5 shrink-0 text-[#A77A23]"
                      />

                      <div>
                        <p className="text-xs text-[#817466]">Devotee</p>

                        <p className="mt-1 text-sm font-semibold text-[#39080D]">
                          {devoteeName || "Not entered yet"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin
                        size={19}
                        className="mt-0.5 shrink-0 text-[#A77A23]"
                      />

                      <div>
                        <p className="text-xs text-[#817466]">
                          Temple Location
                        </p>

                        <p className="mt-1 text-sm font-semibold leading-5 text-[#39080D]">
                          C.P.W.D Quarters,
                          <br />
                          K.K. Nagar, Chennai – 78
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* HELP CARD */}
              <div className="rounded-2xl border border-[#E6DCC8] bg-[#F4EBDD] p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#681018] text-[#E9B949]">
                    <Phone size={19} />
                  </div>

                  <h3 className="font-serif text-lg font-bold text-[#39080D]">
                    Need Help?
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-6 text-[#665D52]">
                  For special pooja arrangements or booking-related questions,
                  please contact the temple office.
                </p>

                <p className="mt-3 text-xs leading-5 text-[#817466]">
                  Contact details should be verified with the temple before
                  publishing.
                </p>
              </div>

              {/* TRUST NOTE */}
              <div className="flex items-start gap-3 px-1">
                <ShieldCheck
                  size={19}
                  className="mt-0.5 shrink-0 text-[#A77A23]"
                />

                <p className="text-xs leading-5 text-[#817466]">
                  Your booking details are used to process your pooja request
                  and contact you regarding confirmation.
                </p>
              </div>
            </aside>
          )}
        </div>
      </section>
    </div>
  );
}
