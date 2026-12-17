"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { EditorialReveal } from "@/components/MotionPrimitives";

const PROPERTY_SIZES = [
  { id: "2bhk", label: "2 BHK Flat", contactType: "Penthouse / Luxury Apartment" },
  { id: "3bhk", label: "3 BHK Flat", contactType: "Penthouse / Luxury Apartment" },
  { id: "4bhk", label: "4 BHK Flat", contactType: "Private Residence" },
  { id: "villa", label: "Villa / Office", contactType: "Luxury Villa / Estate" },
];

const FINISH_TIERS = [
  {
    id: "essential",
    label: "Essential",
    subtitle: "Clean modular kitchen, wardrobes & matte laminates",
    inclusions: [
      "Modular Kitchen + Loft Storage",
      "Bedroom Wardrobes (MR Ply + Laminate)",
      "Basic False Ceiling & Painting",
    ],
  },
  {
    id: "premium",
    label: "Premium",
    subtitle: "BWP Marine Ply, acrylic finishes & Hettich soft-close",
    inclusions: [
      "BWP Marine Ply Kitchen + Quartz Counter",
      "Acrylic & Fluted Laminate Wardrobes (Hettich)",
      "Architectural Cove Lighting & Accent Panelling",
    ],
  },
  {
    id: "luxury",
    label: "Luxury",
    subtitle: "HDHMR, PU/Veneer paneling & Blum / Hafele hardware",
    inclusions: [
      "Custom Veneer & PU Kitchen (Blum / Hafele)",
      "Italian Stone Finishes & Walk-in Wardrobes",
      "Complete Turnkey Lighting, Millwork & Styling",
    ],
  },
];

const ESTIMATE_MATRIX = {
  "2bhk": {
    essential: { range: "₹5.8L – ₹7.4L", days: "Est. 25 — 35 Days" },
    premium: { range: "₹8.5L – ₹10.8L", days: "Est. 35 — 45 Days" },
    luxury: { range: "₹12.5L – ₹16.2L", days: "Est. 45 — 60 Days" },
  },
  "3bhk": {
    essential: { range: "₹8.4L – ₹10.5L", days: "Est. 30 — 40 Days" },
    premium: { range: "₹12.2L – ₹15.6L", days: "Est. 40 — 55 Days" },
    luxury: { range: "₹18.0L – ₹23.5L", days: "Est. 55 — 75 Days" },
  },
  "4bhk": {
    essential: { range: "₹11.7L – ₹14.6L", days: "Est. 35 — 45 Days" },
    premium: { range: "₹16.8L – ₹21.4L", days: "Est. 50 — 65 Days" },
    luxury: { range: "₹24.5L – ₹32.0L", days: "Est. 65 — 90 Days" },
  },
  villa: {
    essential: { range: "₹18.5L – ₹24.0L", days: "Est. 50 — 70 Days" },
    premium: { range: "₹28.0L – ₹38.0L", days: "Est. 70 — 95 Days" },
    luxury: { range: "₹42.0L – ₹65.0L+", days: "Est. 90 — 120 Days" },
  },
};

export default function NoidaBudgetCalculator() {
  const prefersReduced = useReducedMotion();
  const [selectedSizeId, setSelectedSizeId] = useState("4bhk");
  const [selectedFinishId, setSelectedFinishId] = useState("essential");

  const activeSize =
    PROPERTY_SIZES.find((s) => s.id === selectedSizeId) || PROPERTY_SIZES[2];
  const activeFinish =
    FINISH_TIERS.find((f) => f.id === selectedFinishId) || FINISH_TIERS[0];
  const estimate = ESTIMATE_MATRIX[activeSize.id][activeFinish.id];

  const quoteHref = `/contact?property=${encodeURIComponent(
    activeSize.contactType
  )}&size=${encodeURIComponent(activeSize.label)}&finish=${encodeURIComponent(
    activeFinish.label
  )}&estimate=${encodeURIComponent(estimate.range)}`;

  return (
    <section
      id="price-guide"
      className="border-t border-[#25231F]/10 bg-[#F7F6F3] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <EditorialReveal>
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#A18A6B]">
            Quick Noida Price Guide
          </p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl sm:text-5xl font-light leading-[1.1] text-[#25231F]">
            Check Your Estimated{" "}
            <span className="italic font-normal text-[#000000]">
              Interior Budget in 2 Clicks
            </span>
          </h2>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Selection Card */}
          <div className="lg:col-span-7 border border-[#25231F]/10 bg-white p-7 sm:p-10 shadow-[0_12px_40px_-24px_rgba(36,35,31,0.12)]">
            {/* Step 1: Property Size */}
            <div>
              <p className="font-sans text-sm font-medium text-[#25231F]">
                1. Choose Your Property Size
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {PROPERTY_SIZES.map((size) => {
                  const isActive = size.id === selectedSizeId;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSelectedSizeId(size.id)}
                      aria-pressed={isActive}
                      className={`border px-4 py-3.5 text-center font-sans text-xs sm:text-sm transition-all duration-200 ${
                        isActive
                          ? "border-[#24231F] bg-[#24231F] font-medium text-white"
                          : "border-[#25231F]/15 bg-white text-[#25231F] hover:border-[#24231F]"
                      }`}
                    >
                      {size.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Finish Quality */}
            <div className="mt-9">
              <p className="font-sans text-sm font-medium text-[#25231F]">
                2. Choose Finish Quality
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {FINISH_TIERS.map((tier) => {
                  const isActive = tier.id === selectedFinishId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedFinishId(tier.id)}
                      aria-pressed={isActive}
                      className={`flex flex-col items-start justify-between border p-5 text-left transition-all duration-200 ${
                        isActive
                          ? "border-[#24231F] bg-[#F7F6F3]/65 ring-1 ring-[#24231F]"
                          : "border-[#25231F]/15 bg-white hover:border-[#A18A6B]"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="font-serif text-xl font-medium text-[#25231F]">
                          {tier.label}
                        </span>
                        {isActive && (
                          <Check
                            className="h-4 w-4 text-[#24231F]"
                            strokeWidth={2}
                          />
                        )}
                      </div>
                      <p className="mt-2.5 font-sans text-xs font-light leading-relaxed text-[#000000]">
                        {tier.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Dark Estimate Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#24231F] p-8 sm:p-10 text-white">
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeSize.id}-${activeFinish.id}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="font-sans text-xs tracking-[0.06em] text-[#EAE5DC]/80">
                    {activeSize.label} · {activeFinish.label} Package ·{" "}
                    {estimate.days}
                  </p>
                  <p className="mt-3 font-serif text-4xl sm:text-5xl font-normal tracking-tight text-white">
                    {estimate.range}
                  </p>

                  <div className="my-7 h-[1px] bg-white/15" />

                  <ul className="space-y-3.5">
                    {activeFinish.inclusions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 font-sans text-sm font-light text-[#EAE5DC]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#A18A6B]"
                          strokeWidth={1.75}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-9">
              <Link
                href={quoteHref}
                className="group inline-flex w-full items-center justify-center gap-3 bg-white px-6 py-4 font-sans text-xs sm:text-sm font-medium tracking-[0.04em] text-[#24231F] transition-colors duration-300 hover:bg-[#A18A6B] hover:text-white"
              >
                <span>Get Exact Quote for This Budget</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
