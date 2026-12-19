import { STUDIO_INFO } from "@/data/studioData";

export const ENQUIRY_CITIES = [
  "Noida (Sector 15A, 44, 50, 75–79)",
  "Noida Expressway (Sector 128, 137, 150)",
  "Greater Noida / Yamuna Expressway",
  "South Delhi",
  "Gurgaon / Delhi NCR",
  "Other Location",
];

export const ENQUIRY_PROPERTY_TYPES = [
  "Private Residence",
  "Luxury Villa / Estate",
  "Penthouse / Luxury Apartment",
  "Commercial / Executive Office",
  "Modular Kitchen & Wardrobes",
];

export const ENQUIRY_BUDGET_OPTIONS = [
  "₹5L – ₹12L",
  "₹12L – ₹25L",
  "₹25L – ₹50L",
  "₹50L – ₹1 Cr",
  "₹1 Cr+",
  "To Be Discussed",
];

/** Normalize an Indian mobile number to its 10-digit national form when present. */
export function normalizeTenDigitPhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(raw) {
  return /^[6-9]\d{9}$/.test(normalizeTenDigitPhone(raw));
}

export function isValidEmailAddress(raw) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(raw || "").trim());
}

export function buildWhatsappLeadHref({
  fullName,
  phone,
  city,
  propertyType,
  budget,
}) {
  const text = [
    "Hello Nova High Interiors, I would like to book a free consultation.",
    fullName ? `Name: ${fullName}` : "",
    phone ? `Phone: ${phone}` : "",
    city ? `City: ${city}` : "",
    propertyType ? `Property: ${propertyType}` : "",
    budget ? `Budget: ${budget}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    text
  )}`;
}

/** Submit a structured project enquiry to /api/enquiries. */
export async function submitEnquiryRequest(payload) {
  const res = await fetch("/api/enquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(
      json.error || "Unable to submit consultation request right now."
    );
  }
  return json.enquiry;
}
