"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { STUDIO_INFO } from "@/data/studioData";

const CITIES = [
  "Noida (Sector 15A, 44, 50, 75–79)",
  "Noida Expressway (Sector 128, 137, 150)",
  "Greater Noida / Yamuna Expressway",
  "South Delhi",
  "Gurgaon / Delhi NCR",
  "Other Location",
];

const PROPERTY_TYPES = [
  "Private Residence",
  "Luxury Villa / Estate",
  "Penthouse / Luxury Apartment",
  "Commercial / Executive Office",
  "Modular Kitchen & Wardrobes",
];

const BUDGET_OPTIONS = [
  "₹5L – ₹12L",
  "₹12L – ₹25L",
  "₹25L – ₹50L",
  "₹50L – ₹1 Cr",
  "₹1 Cr+",
  "To Be Discussed",
];

const SESSION_KEY = "nh_consultation_popup_seen";

function normalizeTenDigitPhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

function StepRing({ step }) {
  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const progress = step === 1 ? 0.5 : 1;
  const offset = circumference * (1 - progress);

  return (
    <div
      className="relative flex h-12 w-12 shrink-0 items-center justify-center"
      aria-label={`Step ${step} of 2`}
    >
      <svg className="h-12 w-12 -rotate-90" viewBox="0 0 44 44">
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#EAE5DC"
          strokeWidth="3"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#A18A6B"
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute font-sans text-[11px] font-medium text-[#25231F]">
        {step}/2
      </span>
    </div>
  );
}

export default function ConsultationPopup() {
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    whatsappUpdates: true,
    city: "",
    email: "",
    propertyType: "",
    budget: "",
    notes: "",
  });

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      return;
    }

    const timer = setTimeout(() => {
      setOpen(true);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage restriction
      }
    }, 5500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const dismissPopup = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage restriction
    }
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError("");
  };

  const handleStepOneNext = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const cleanPhone = normalizeTenDigitPhone(form.phone);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.phone = "Please enter a valid mobile number.";
    }
    if (!form.city) {
      nextErrors.city = "Please select a city to proceed.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.propertyType) {
      nextErrors.propertyType = "Please select a property type.";
    }
    if (!form.budget) {
      nextErrors.budget = "Please choose an approximate budget.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    const cleanPhone = normalizeTenDigitPhone(form.phone);
    const compiledRequirements = [
      `Consultation Popup Lead`,
      `WhatsApp Updates: ${form.whatsappUpdates ? "Yes" : "No"}`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join(" · ");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: `+91 ${cleanPhone}`,
          location: form.city,
          propertyType: form.propertyType,
          budget: form.budget,
          requirements: compiledRequirements,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setSubmitError(
          json.error || "Unable to submit consultation request right now."
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError(
        "Unable to connect right now. Please connect directly via WhatsApp below."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    [
      "Hello Nova High Interiors, I would like to book a free consultation.",
      form.fullName ? `Name: ${form.fullName}` : "",
      form.phone ? `Phone: ${form.phone}` : "",
      form.city ? `City: ${form.city}` : "",
      form.propertyType ? `Property: ${form.propertyType}` : "",
      form.budget ? `Budget: ${form.budget}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  )}`;

  return (
    <>
      {/* Persistent Consultation Trigger Button (Hidden when Modal is Open) */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Schedule free interior consultation"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 border border-[#A18A6B]/50 bg-[#24231F] px-4 py-3 font-sans text-[11px] uppercase tracking-[0.18em] text-[#F5F2EC] shadow-xl transition-all duration-300 hover:border-[#A18A6B] hover:bg-[#A18A6B] hover:text-white"
        >
          <Calendar className="h-3.5 w-3.5" strokeWidth={1.6} />
          <span>Book Consultation</span>
        </button>
      )}

      {/* Modal Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#24231F]/70 p-4 backdrop-blur-xs"
            onClick={dismissPopup}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="consultation-popup-title"
              initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-[460px] overflow-y-auto border border-[#25231F]/12 bg-white shadow-2xl"
            >
              {/* Bronze Top Accent Line */}
              <div className="h-1 w-full bg-[#A18A6B]" />

              {/* Close Button */}
              <button
                type="button"
                onClick={dismissPopup}
                aria-label="Close consultation popup"
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center border border-[#25231F]/15 text-[#25231F] transition-colors hover:border-[#25231F] hover:bg-[#24231F] hover:text-white"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <div className="p-6 sm:p-8">
                {submitted ? (
                  <div className="py-6 text-center space-y-5">
                    <CheckCircle2
                      className="mx-auto h-10 w-10 text-[#A18A6B]"
                      strokeWidth={1.5}
                    />
                    <h2
                      id="consultation-popup-title"
                      className="font-serif text-3xl font-light text-[#25231F]"
                    >
                      Consultation{" "}
                      <span className="italic text-[#A18A6B]">Scheduled</span>
                    </h2>
                    <p className="font-sans text-sm font-light leading-relaxed text-[#000000]">
                      Thank you, {form.fullName}. Our Noida studio principal
                      team will contact you shortly on{" "}
                      <span className="font-medium text-[#25231F]">
                        {form.phone}
                      </span>{" "}
                      to confirm your consultation slot.
                    </p>
                    <div className="flex flex-col gap-3 pt-2">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 bg-[#24231F] px-5 py-3.5 font-sans text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#A18A6B]"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                        <span>Connect on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={dismissPopup}
                        className="w-full border border-[#25231F]/20 px-5 py-3 font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F] hover:border-[#25231F]"
                      >
                        Continue Browsing
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Header Row + Progress Ring */}
                    <div className="flex items-start justify-between gap-4 pr-8">
                      <div>
                        <h2
                          id="consultation-popup-title"
                          className="font-serif text-2xl sm:text-3xl font-normal leading-tight text-[#25231F]"
                        >
                          Let&apos;s get you started
                        </h2>
                        <p className="mt-1.5 font-sans text-xs sm:text-sm font-light leading-relaxed text-[#000000]">
                          Share your details and our team will reach out to
                          schedule your free consultation
                        </p>
                      </div>
                      <StepRing step={step} />
                    </div>

                    {/* Authentic Studio Trust Pills */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded bg-[#F7F6F3] px-2.5 py-1 font-sans text-[11px] text-[#25231F]">
                        <ShieldCheck
                          className="h-3.5 w-3.5 text-[#A18A6B]"
                          strokeWidth={1.8}
                        />
                        <span>Turnkey Execution</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded bg-[#F7F6F3] px-2.5 py-1 font-sans text-[11px] text-[#25231F]">
                        <MapPin
                          className="h-3.5 w-3.5 text-[#A18A6B]"
                          strokeWidth={1.8}
                        />
                        <span>Noida &amp; Delhi NCR</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded bg-[#F7F6F3] px-2.5 py-1 font-sans text-[11px] text-[#25231F]">
                        <Sparkles
                          className="h-3.5 w-3.5 text-[#A18A6B]"
                          strokeWidth={1.8}
                        />
                        <span>Bespoke Craft</span>
                      </span>
                    </div>

                    {step === 1 ? (
                      <form onSubmit={handleStepOneNext} className="mt-5 space-y-4">
                        {/* Name */}
                        <div>
                          <label
                            htmlFor="popup-name"
                            className="block font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#25231F]"
                          >
                            Name <span className="text-[#9E4735]">*</span>
                          </label>
                          <input
                            id="popup-name"
                            type="text"
                            value={form.fullName}
                            onChange={(e) =>
                              updateField("fullName", e.target.value)
                            }
                            placeholder="Enter your full name"
                            className="mt-1.5 w-full border border-[#25231F]/25 bg-white px-3.5 py-2.5 font-sans text-sm text-[#25231F] placeholder:text-[#77736B] focus:border-[#A18A6B] focus:outline-none"
                          />
                          {errors.fullName && (
                            <p className="mt-1 font-sans text-xs text-[#9E4735]">
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        {/* Phone Number */}
                        <div>
                          <label
                            htmlFor="popup-phone"
                            className="block font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#25231F]"
                          >
                            Phone Number{" "}
                            <span className="text-[#9E4735]">*</span>
                          </label>
                          <div
                            className={`mt-1.5 flex items-center border bg-white ${
                              errors.phone
                                ? "border-[#9E4735]"
                                : "border-[#25231F]/25 focus-within:border-[#A18A6B]"
                            }`}
                          >
                            <span className="flex items-center gap-1.5 border-r border-[#25231F]/15 bg-[#F7F6F3] px-3 py-2.5 font-sans text-xs font-medium text-[#25231F]">
                              <span aria-hidden="true">IN</span>
                              <span>+91</span>
                            </span>
                            <input
                              id="popup-phone"
                              type="tel"
                              value={form.phone}
                              onChange={(e) =>
                                updateField("phone", e.target.value)
                              }
                              placeholder="10-digit mobile number"
                              className="w-full bg-transparent px-3 py-2.5 font-sans text-sm text-[#25231F] placeholder:text-[#77736B] focus:outline-none"
                            />
                            {errors.phone && (
                              <AlertCircle
                                className="mr-3 h-4 w-4 shrink-0 text-[#9E4735]"
                                strokeWidth={1.8}
                              />
                            )}
                          </div>
                          {errors.phone && (
                            <p className="mt-1 font-sans text-xs text-[#9E4735]">
                              {errors.phone}
                            </p>
                          )}
                        </div>

                        {/* WhatsApp Consent Checkbox */}
                        <label className="flex cursor-pointer items-center gap-2.5 pt-0.5">
                          <span
                            className={`flex h-4 w-4 items-center justify-center border transition-colors ${
                              form.whatsappUpdates
                                ? "border-[#A18A6B] bg-[#A18A6B] text-white"
                                : "border-[#25231F]/35 bg-white"
                            }`}
                          >
                            {form.whatsappUpdates && (
                              <Check className="h-3 w-3" strokeWidth={2.5} />
                            )}
                          </span>
                          <input
                            type="checkbox"
                            checked={form.whatsappUpdates}
                            onChange={(e) =>
                              updateField("whatsappUpdates", e.target.checked)
                            }
                            className="sr-only"
                          />
                          <span className="font-sans text-xs text-[#000000]">
                            Send me updates on WhatsApp
                          </span>
                        </label>

                        {/* City Select */}
                        <div>
                          <select
                            id="popup-city"
                            aria-label="Select City"
                            value={form.city}
                            onChange={(e) => updateField("city", e.target.value)}
                            className={`w-full border bg-white px-3.5 py-2.5 font-sans text-sm focus:border-[#A18A6B] focus:outline-none ${
                              errors.city
                                ? "border-[#9E4735] text-[#25231F]"
                                : form.city
                                ? "border-[#25231F]/25 text-[#25231F]"
                                : "border-[#25231F]/25 text-[#77736B]"
                            }`}
                          >
                            <option value="">Select City</option>
                            {CITIES.map((city) => (
                              <option key={city} value={city}>
                                {city}
                              </option>
                            ))}
                          </select>
                          {errors.city && (
                            <p className="mt-1 font-sans text-xs text-[#9E4735]">
                              {errors.city}
                            </p>
                          )}
                        </div>

                        <button
                          type="submit"
                          className="mt-2 inline-flex w-full items-center justify-center gap-2 bg-[#24231F] px-6 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#A18A6B]"
                        >
                          <span>Next</span>
                          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                        </button>
                      </form>
                    ) : (
                      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#A18A6B] hover:text-[#25231F]"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>Edit Name &amp; Phone</span>
                        </button>

                        <div>
                          <label
                            htmlFor="popup-email"
                            className="block font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#25231F]"
                          >
                            Email Address{" "}
                            <span className="text-[#9E4735]">*</span>
                          </label>
                          <input
                            id="popup-email"
                            type="email"
                            value={form.email}
                            onChange={(e) =>
                              updateField("email", e.target.value)
                            }
                            placeholder="name@example.com"
                            className="mt-1.5 w-full border border-[#25231F]/25 bg-white px-3.5 py-2.5 font-sans text-sm text-[#25231F] placeholder:text-[#77736B] focus:border-[#A18A6B] focus:outline-none"
                          />
                          {errors.email && (
                            <p className="mt-1 font-sans text-xs text-[#9E4735]">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="popup-property"
                              className="block font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#25231F]"
                            >
                              Property Type{" "}
                              <span className="text-[#9E4735]">*</span>
                            </label>
                            <select
                              id="popup-property"
                              value={form.propertyType}
                              onChange={(e) =>
                                updateField("propertyType", e.target.value)
                              }
                              className="mt-1.5 w-full border border-[#25231F]/25 bg-white px-3 py-2.5 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                            >
                              <option value="">Select type</option>
                              {PROPERTY_TYPES.map((type) => (
                                <option key={type} value={type}>
                                  {type}
                                </option>
                              ))}
                            </select>
                            {errors.propertyType && (
                              <p className="mt-1 font-sans text-xs text-[#9E4735]">
                                {errors.propertyType}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="popup-budget"
                              className="block font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#25231F]"
                            >
                              Budget <span className="text-[#9E4735]">*</span>
                            </label>
                            <select
                              id="popup-budget"
                              value={form.budget}
                              onChange={(e) =>
                                updateField("budget", e.target.value)
                              }
                              className="mt-1.5 w-full border border-[#25231F]/25 bg-white px-3 py-2.5 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                            >
                              <option value="">Select budget</option>
                              {BUDGET_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                            {errors.budget && (
                              <p className="mt-1 font-sans text-xs text-[#9E4735]">
                                {errors.budget}
                              </p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="popup-notes"
                            className="block font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#25231F]"
                          >
                            Project Details (Optional)
                          </label>
                          <textarea
                            id="popup-notes"
                            rows={2}
                            value={form.notes}
                            onChange={(e) =>
                              updateField("notes", e.target.value)
                            }
                            placeholder="e.g., 3BHK Sector 75 Noida, kitchen + wardrobes..."
                            className="mt-1.5 w-full border border-[#25231F]/25 bg-[#F7F6F3]/60 px-3.5 py-2.5 font-sans text-sm text-[#25231F] placeholder:text-[#77736B] focus:border-[#A18A6B] focus:outline-none"
                          />
                        </div>

                        {submitError && (
                          <div className="border border-[#A18A6B]/40 bg-[#F7F6F3] p-3 space-y-2">
                            <p className="font-sans text-xs text-[#9E4735]">
                              {submitError}
                            </p>
                            <a
                              href={whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.16em] text-[#25231F] underline"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              <span>Chat on WhatsApp Instead</span>
                            </a>
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex w-full items-center justify-center gap-2 bg-[#24231F] px-6 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#A18A6B] disabled:opacity-50"
                        >
                          <span>
                            {submitting
                              ? "Submitting Request..."
                              : "Book Free Consultation"}
                          </span>
                          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                        </button>
                      </form>
                    )}

                    <p className="mt-4 text-center font-sans text-[11px] leading-relaxed text-[#77736B]">
                      By submitting this form, you agree to connect with our
                      studio team. View our{" "}
                      <Link
                        href="/contact"
                        onClick={dismissPopup}
                        className="text-[#A18A6B] underline"
                      >
                        full consultation page
                      </Link>
                      .
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
