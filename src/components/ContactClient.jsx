"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle, Phone } from "lucide-react";
import { STUDIO_INFO } from "@/data/studioData";
import { EditorialReveal } from "@/components/MotionPrimitives";

const PROPERTY_TYPES = [
  "Private Residence",
  "Luxury Villa / Estate",
  "Penthouse / Luxury Apartment",
  "Commercial / Executive Office",
  "Boutique Hospitality",
  "Architecture & Space Planning",
];

const BUDGET_RANGES = [
  "₹5L – ₹12L",
  "₹12L – ₹25L",
  "₹25L – ₹50L",
  "₹50L – ₹1 Cr",
  "₹1 Cr+",
  "To Be Discussed",
];

function mapEstimateToBudget(estimateText) {
  if (!estimateText) return "";
  if (estimateText.includes("5.8L") || estimateText.includes("8.4L") || estimateText.includes("8.5L")) {
    return "₹5L – ₹12L";
  }
  if (
    estimateText.includes("11.7L") ||
    estimateText.includes("12.2L") ||
    estimateText.includes("12.5L") ||
    estimateText.includes("16.8L") ||
    estimateText.includes("18.0L") ||
    estimateText.includes("18.5L")
  ) {
    return "₹12L – ₹25L";
  }
  if (estimateText.includes("24.5L") || estimateText.includes("28.0L") || estimateText.includes("42.0L")) {
    return "₹25L – ₹50L";
  }
  return "To Be Discussed";
}

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  propertyType: "",
  budget: "",
  requirements: "",
};

export default function ContactClient() {
  const searchParams = useSearchParams();
  const initialProperty = searchParams.get("property") || "";
  const initialSize = searchParams.get("size") || "";
  const initialFinish = searchParams.get("finish") || "";
  const initialEstimate = searchParams.get("estimate") || "";

  const prefilledRequirements =
    initialSize && initialFinish && initialEstimate
      ? `Interested in a ${initialSize} interior project with the ${initialFinish} package (estimated guide: ${initialEstimate}). Please share a detailed quote and consultation slots.`
      : "";

  const [form, setForm] = useState({
    ...INITIAL_FORM,
    propertyType: PROPERTY_TYPES.includes(initialProperty) ? initialProperty : "",
    budget: mapEstimateToBudget(initialEstimate),
    requirements: prefilledRequirements,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      nextErrors.phone = "Please provide a valid phone number.";
    }
    if (!form.location.trim()) {
      nextErrors.location = "Please share your project city or location.";
    }
    if (!form.propertyType) {
      nextErrors.propertyType = "Please select a property type.";
    }
    if (!form.budget) {
      nextErrors.budget = "Please select an approximate project budget.";
    }
    if (!form.requirements.trim() || form.requirements.trim().length < 15) {
      nextErrors.requirements =
        "Please share a few details about your space, timeline, and scope (minimum 15 characters).";
    }
    return nextErrors;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const json = await res.json();
        setSubmitError(json.error || "Unable to submit enquiry right now.");
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Network error while submitting your enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappText = encodeURIComponent(
    [
      "Hello Nova High Interiors, I would like to discuss a project.",
      form.fullName ? `Name: ${form.fullName}` : "",
      form.phone ? `Phone: ${form.phone}` : "",
      form.location ? `Location: ${form.location}` : "",
      form.propertyType ? `Property Type: ${form.propertyType}` : "",
      form.budget ? `Budget: ${form.budget}` : "",
      form.requirements ? `Brief: ${form.requirements}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  );
  const whatsappHref = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${whatsappText}`;

  const mailtoHref = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `Project Enquiry — ${form.fullName || "New Commission"}`
  )}&body=${encodeURIComponent(
    `Full Name: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nLocation: ${form.location}\nProperty Type: ${form.propertyType}\nBudget: ${form.budget}\n\nProject Requirements:\n${form.requirements}`
  )}`;

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left: Direct Channels & WhatsApp */}
          <div className="lg:col-span-5 space-y-10">
            <EditorialReveal>
              <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                Private Consultation
              </p>
              <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-light leading-tight text-[#25231F]">
                Begin a{" "}
                <span className="italic font-normal text-[#000000]">
                  Dialogue
                </span>
              </h2>
              <p className="mt-5 font-sans text-sm sm:text-base font-light leading-relaxed text-[#000000]">
                We accept a select number of residential, villa, and commercial
                commissions each year to ensure principal-level creative
                stewardship throughout every phase.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.08}>
              <div className="space-y-6 border-y border-[#25231F]/12 py-8">
                <div className="flex items-start gap-4">
                  <Mail
                    className="mt-0.5 h-4 w-4 text-[#A18A6B]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#000000]">
                      Studio Email
                    </p>
                    <a
                      href={`mailto:${STUDIO_INFO.email}`}
                      className="mt-1 block font-sans text-base font-light text-[#25231F] hover:text-[#A18A6B]"
                    >
                      {STUDIO_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone
                    className="mt-0.5 h-4 w-4 text-[#A18A6B]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#000000]">
                      Studio Phone &amp; Address
                    </p>
                    <a
                      href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, "")}`}
                      className="mt-1 block font-sans text-base font-light text-[#25231F] hover:text-[#A18A6B]"
                    >
                      {STUDIO_INFO.phone}
                    </a>
                    <p className="mt-1 font-sans text-sm font-light text-[#25231F]">
                      {STUDIO_INFO.hours}
                    </p>
                    <p className="mt-0.5 font-sans text-xs font-light text-[#000000]">
                      {STUDIO_INFO.address}
                    </p>
                    <p className="mt-0.5 font-sans text-xs font-light text-[#000000]">
                      Serving: {STUDIO_INFO.serviceAreaLabel}
                    </p>
                  </div>
                </div>
              </div>
            </EditorialReveal>

            {/* WhatsApp Direct Option */}
            <EditorialReveal delay={0.14}>
              <div className="bg-[#F7F6F3] p-8">
                <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#A18A6B]">
                  Instant Concierge
                </p>
                <h3 className="mt-2 font-serif text-2xl font-light text-[#25231F]">
                  Prefer WhatsApp?
                </h3>
                <p className="mt-2 font-sans text-sm font-light leading-relaxed text-[#000000]">
                  Share floor plans, site photographs, or your initial project
                  brief directly with our studio team on WhatsApp.
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-3 bg-[#24231F] px-6 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[#F5F2EC] transition-colors hover:bg-[#A18A6B]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  <span>Enquire via WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </EditorialReveal>
          </div>

          {/* Right: Editorial Project Enquiry Form */}
          <div className="lg:col-span-7 lg:pl-6">
            <EditorialReveal>
              {submitted ? (
                <div className="border border-[#25231F]/12 bg-[#F7F6F3] p-10 sm:p-14">
                  <CheckCircle2
                    className="h-10 w-10 text-[#A18A6B]"
                    strokeWidth={1.25}
                  />
                  <h3 className="mt-6 font-serif text-4xl font-light text-[#25231F]">
                    Thank You,{" "}
                    <span className="italic">{form.fullName}.</span>
                  </h3>
                  <p className="mt-4 max-w-xl font-sans text-base font-light leading-relaxed text-[#000000]">
                    Your project brief for{" "}
                    <strong className="font-normal text-[#25231F]">
                      {form.propertyType}
                    </strong>{" "}
                    in{" "}
                    <strong className="font-normal text-[#25231F]">
                      {form.location}
                    </strong>{" "}
                    has been prepared. Our senior design team reviews all
                    enquiries within one business day.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 bg-[#24231F] px-7 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[#F5F2EC] transition-colors hover:bg-[#A18A6B]"
                    >
                      <span>Send Directly via Email Client</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#25231F]/25 px-7 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[#25231F] transition-colors hover:bg-[#24231F] hover:text-[#F5F2EC]"
                    >
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="px-4 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[#000000] underline underline-offset-4 hover:text-[#25231F]"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  noValidate
                  onSubmit={handleSubmit}
                  className="border border-[#25231F]/12 bg-white p-8 sm:p-12 space-y-8"
                >
                  <div className="border-b border-[#25231F]/10 pb-6">
                    <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#A18A6B]">
                      Project Enquiry Form
                    </p>
                    <h3 className="mt-2 font-serif text-3xl font-light text-[#25231F]">
                      Tell Us About Your Space
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => handleChange("fullName", e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        className="mt-2 w-full border-b border-[#25231F]/25 bg-transparent py-3 font-sans text-sm text-[#25231F] placeholder:text-[#000000]/60 focus:border-[#A18A6B] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 font-sans text-xs text-[#9E4735]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="you@domain.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 w-full border-b border-[#25231F]/25 bg-transparent py-3 font-sans text-sm text-[#25231F] placeholder:text-[#000000]/60 focus:border-[#A18A6B] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 font-sans text-xs text-[#9E4735]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        className="mt-2 w-full border-b border-[#25231F]/25 bg-transparent py-3 font-sans text-sm text-[#25231F] placeholder:text-[#000000]/60 focus:border-[#A18A6B] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 font-sans text-xs text-[#9E4735]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Project Location */}
                    <div>
                      <label
                        htmlFor="location"
                        className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]"
                      >
                        Project Location *
                      </label>
                      <input
                        id="location"
                        name="location"
                        type="text"
                        value={form.location}
                        onChange={(e) => handleChange("location", e.target.value)}
                        placeholder="e.g., Sector 44 / Sector 150, Noida"
                        aria-invalid={Boolean(errors.location)}
                        className="mt-2 w-full border-b border-[#25231F]/25 bg-transparent py-3 font-sans text-sm text-[#25231F] placeholder:text-[#000000]/60 focus:border-[#A18A6B] focus:outline-none"
                      />
                      {errors.location && (
                        <p className="mt-1.5 font-sans text-xs text-[#9E4735]">
                          {errors.location}
                        </p>
                      )}
                    </div>

                    {/* Property Type */}
                    <div>
                      <label
                        htmlFor="propertyType"
                        className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]"
                      >
                        Property Type *
                      </label>
                      <select
                        id="propertyType"
                        name="propertyType"
                        value={form.propertyType}
                        onChange={(e) =>
                          handleChange("propertyType", e.target.value)
                        }
                        aria-invalid={Boolean(errors.propertyType)}
                        className="mt-2 w-full border-b border-[#25231F]/25 bg-transparent py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                      >
                        <option value="">Select property type</option>
                        {PROPERTY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.propertyType && (
                        <p className="mt-1.5 font-sans text-xs text-[#9E4735]">
                          {errors.propertyType}
                        </p>
                      )}
                    </div>

                    {/* Approximate Project Budget */}
                    <div>
                      <label
                        htmlFor="budget"
                        className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]"
                      >
                        Approximate Project Budget *
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={form.budget}
                        onChange={(e) => handleChange("budget", e.target.value)}
                        aria-invalid={Boolean(errors.budget)}
                        className="mt-2 w-full border-b border-[#25231F]/25 bg-transparent py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                      >
                        <option value="">Select budget range</option>
                        {BUDGET_RANGES.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p className="mt-1.5 font-sans text-xs text-[#9E4735]">
                          {errors.budget}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Project Requirements */}
                  <div>
                    <label
                      htmlFor="requirements"
                      className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]"
                    >
                      Project Requirements *
                    </label>
                    <textarea
                      id="requirements"
                      name="requirements"
                      rows={5}
                      value={form.requirements}
                      onChange={(e) =>
                        handleChange("requirements", e.target.value)
                      }
                      placeholder="Share approximate square footage, desired architectural aesthetic, current construction stage, and target timeline..."
                      aria-invalid={Boolean(errors.requirements)}
                      className="mt-2 w-full border border-[#25231F]/20 bg-[#F7F6F3]/60 p-4 font-sans text-sm text-[#25231F] placeholder:text-[#000000]/60 focus:border-[#A18A6B] focus:outline-none"
                    />
                    {errors.requirements && (
                      <p className="mt-1.5 font-sans text-xs text-[#9E4735]">
                        {errors.requirements}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div className="border border-[#A18A6B]/45 bg-[#F7F6F3] p-5">
                      <p className="font-sans text-xs leading-relaxed text-[#9E4735]">
                        {submitError}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-[#24231F] px-5 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#F5F2EC] transition-colors hover:bg-[#A18A6B]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>Send Brief via WhatsApp</span>
                        </a>
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-2 border border-[#25231F]/25 px-5 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#25231F] transition-colors hover:border-[#25231F]"
                        >
                          <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>Send Brief via Email</span>
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex items-center justify-center gap-3 bg-[#24231F] px-9 py-4 font-sans text-xs uppercase tracking-[0.22em] text-[#F5F2EC] transition-colors duration-300 hover:bg-[#A18A6B] disabled:opacity-50"
                    >
                      <span>
                        {submitting
                          ? "Submitting Enquiry..."
                          : "Submit Project Enquiry"}
                      </span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <p className="font-sans text-xs font-light text-[#000000]">
                      Confidential consultation · Response within 24 hours
                    </p>
                  </div>
                </form>
              )}
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
