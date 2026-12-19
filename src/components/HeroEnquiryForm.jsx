"use client";

import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import {
  ENQUIRY_BUDGET_OPTIONS,
  ENQUIRY_CITIES,
  ENQUIRY_PROPERTY_TYPES,
  buildWhatsappLeadHref,
  isValidEmailAddress,
  isValidIndianMobile,
  normalizeTenDigitPhone,
  submitEnquiryRequest,
} from "@/lib/enquiryHelpers";

const INITIAL_STATE = {
  fullName: "",
  phone: "",
  email: "",
  city: "",
  propertyType: "",
  budget: "₹12L – ₹25L",
  whatsappUpdates: true,
};

export default function HeroEnquiryForm() {
  const [form, setForm] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Enter your full name";
    }
    if (!isValidIndianMobile(form.phone)) {
      nextErrors.phone = "Enter valid 10-digit mobile";
    }
    if (!isValidEmailAddress(form.email)) {
      nextErrors.email = "Enter valid email address";
    }
    if (!form.city) {
      nextErrors.city = "Select a city";
    }
    if (!form.propertyType) {
      nextErrors.propertyType = "Select property type";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    const cleanPhone = normalizeTenDigitPhone(form.phone);

    try {
      await submitEnquiryRequest({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: `+91 ${cleanPhone}`,
        location: form.city,
        propertyType: form.propertyType,
        budget: form.budget || "To Be Discussed",
        requirements: `Hero Quick Consultation · WhatsApp Updates: ${
          form.whatsappUpdates ? "Yes" : "No"
        }`,
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = buildWhatsappLeadHref(form);

  return (
    <div className="w-full max-w-[460px] lg:ml-auto border border-white/25 bg-white/95 backdrop-blur-md shadow-2xl">
      <div className="h-1 w-full bg-[#A18A6B]" />

      <div className="p-5 sm:p-7 text-[#25231F]">
        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <CheckCircle2
              className="mx-auto h-10 w-10 text-[#A18A6B]"
              strokeWidth={1.5}
            />
            <h2 className="font-serif text-3xl font-light text-[#25231F]">
              Enquiry <span className="italic text-[#A18A6B]">Received</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm font-light leading-relaxed text-[#000000]">
              Thank you, {form.fullName}. Our Noida design principal will reach
              out shortly on{" "}
              <span className="font-medium text-[#25231F]">{form.phone}</span>.
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 bg-[#24231F] px-5 py-3 font-sans text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#A18A6B]"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>Chat on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm(INITIAL_STATE);
                }}
                className="w-full border border-[#25231F]/20 px-4 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#25231F] hover:border-[#25231F]"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        ) : (
          <>
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#A18A6B]">
                Free Studio Consultation
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-normal leading-tight text-[#25231F]">
                Start Your{" "}
                <span className="italic text-[#A18A6B]">Interior Project</span>
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              {/* Name */}
              <div>
                <input
                  type="text"
                  aria-label="Full Name"
                  value={form.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  placeholder="Full Name *"
                  className={`w-full border bg-white px-3.5 py-2.5 font-sans text-xs sm:text-sm text-[#25231F] placeholder:text-[#77736B] focus:border-[#A18A6B] focus:outline-none ${
                    errors.fullName ? "border-[#9E4735]" : "border-[#25231F]/20"
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 font-sans text-[11px] text-[#9E4735]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <div
                    className={`flex items-center border bg-white ${
                      errors.phone
                        ? "border-[#9E4735]"
                        : "border-[#25231F]/20 focus-within:border-[#A18A6B]"
                    }`}
                  >
                    <span className="border-r border-[#25231F]/15 bg-[#F7F6F3] px-2.5 py-2.5 font-sans text-[11px] font-medium text-[#25231F]">
                      +91
                    </span>
                    <input
                      type="tel"
                      aria-label="Phone Number"
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      placeholder="Mobile *"
                      className="w-full bg-transparent px-2.5 py-2.5 font-sans text-xs sm:text-sm text-[#25231F] placeholder:text-[#77736B] focus:outline-none"
                    />
                    {errors.phone && (
                      <AlertCircle
                        className="mr-2 h-3.5 w-3.5 shrink-0 text-[#9E4735]"
                        strokeWidth={1.8}
                      />
                    )}
                  </div>
                  {errors.phone && (
                    <p className="mt-1 font-sans text-[11px] text-[#9E4735]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <input
                    type="email"
                    aria-label="Email Address"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="Email Address *"
                    className={`w-full border bg-white px-3.5 py-2.5 font-sans text-xs sm:text-sm text-[#25231F] placeholder:text-[#77736B] focus:border-[#A18A6B] focus:outline-none ${
                      errors.email ? "border-[#9E4735]" : "border-[#25231F]/20"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 font-sans text-[11px] text-[#9E4735]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* City & Property Type */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <select
                    aria-label="Select City"
                    value={form.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    className={`w-full border bg-white px-3 py-2.5 font-sans text-xs sm:text-sm focus:border-[#A18A6B] focus:outline-none ${
                      errors.city
                        ? "border-[#9E4735] text-[#25231F]"
                        : form.city
                        ? "border-[#25231F]/20 text-[#25231F]"
                        : "border-[#25231F]/20 text-[#77736B]"
                    }`}
                  >
                    <option value="">Select City *</option>
                    {ENQUIRY_CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                  {errors.city && (
                    <p className="mt-1 font-sans text-[11px] text-[#9E4735]">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div>
                  <select
                    aria-label="Property Type"
                    value={form.propertyType}
                    onChange={(e) =>
                      updateField("propertyType", e.target.value)
                    }
                    className={`w-full border bg-white px-3 py-2.5 font-sans text-xs sm:text-sm focus:border-[#A18A6B] focus:outline-none ${
                      errors.propertyType
                        ? "border-[#9E4735] text-[#25231F]"
                        : form.propertyType
                        ? "border-[#25231F]/20 text-[#25231F]"
                        : "border-[#25231F]/20 text-[#77736B]"
                    }`}
                  >
                    <option value="">Property Type *</option>
                    {ENQUIRY_PROPERTY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.propertyType && (
                    <p className="mt-1 font-sans text-[11px] text-[#9E4735]">
                      {errors.propertyType}
                    </p>
                  )}
                </div>
              </div>

              {/* Budget & WhatsApp Opt-in */}
              <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
                <select
                  aria-label="Approximate Budget"
                  value={form.budget}
                  onChange={(e) => updateField("budget", e.target.value)}
                  className="w-full border border-[#25231F]/20 bg-white px-3 py-2 font-sans text-xs text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                >
                  {ENQUIRY_BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      Budget: {opt}
                    </option>
                  ))}
                </select>

                <label className="flex cursor-pointer items-center gap-2">
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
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
                  <span className="font-sans text-[11px] text-[#000000]">
                    Updates on WhatsApp
                  </span>
                </label>
              </div>

              {submitError && (
                <div className="border border-[#A18A6B]/40 bg-[#F7F6F3] p-2.5 space-y-1.5">
                  <p className="font-sans text-[11px] text-[#9E4735]">
                    {submitError}
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.14em] text-[#25231F] underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#24231F] px-6 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#A18A6B] disabled:opacity-50"
              >
                <span>
                  {submitting ? "Submitting..." : "Get Free Consultation"}
                </span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
