import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import ClientShell from "@/components/ClientShell";
import JsonLd from "@/components/JsonLd";
import {
  DEFAULT_HERO_IMAGE,
  NOIDA_LOCATIONS,
  SITE_URL,
  STUDIO_INFO,
} from "@/data/studioData";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Nova High Interiors | Luxury Interior Designer in Noida & Delhi NCR",
    template: "%s | Nova High Interiors Noida",
  },
  description:
    "Nova High Interiors is a luxury interior design and spatial architecture studio in Noida crafting residences, Sector 150 & 128 villas, penthouses, and turnkey commercial spaces across Noida, Greater Noida & Delhi NCR.",
  keywords: [
    "luxury interior designer in Noida",
    "interior design studio Noida",
    "turnkey interior designers Noida",
    "luxury villa interior design Noida Expressway",
    "Sector 15A Noida interior designer",
    "Sector 44 Noida interior architect",
    "Sector 150 Noida penthouse interiors",
    "Sector 62 Noida office interior design",
    "Greater Noida luxury interior designer",
    "Nova High Interiors",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: STUDIO_INFO.name,
    title: "Nova High Interiors | Luxury Interior Designer in Noida",
    description:
      "Timeless residential, villa, penthouse, and turnkey commercial interior architecture across Noida, Greater Noida, and Delhi NCR.",
    images: [
      {
        url: DEFAULT_HERO_IMAGE,
        width: 1200,
        height: 799,
        alt: "Nova High Interiors — Luxury Interior Architecture in Noida",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "InteriorDesigner",
    name: STUDIO_INFO.name,
    url: SITE_URL,
    image: `${SITE_URL}${DEFAULT_HERO_IMAGE}`,
    email: STUDIO_INFO.email,
    telephone: STUDIO_INFO.phone,
    description: STUDIO_INFO.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: "B-04, H-136, Sector 63",
      addressLocality: STUDIO_INFO.city,
      addressRegion: STUDIO_INFO.state,
      postalCode: STUDIO_INFO.postalCode,
      addressCountry: STUDIO_INFO.country,
    },
    areaServed: NOIDA_LOCATIONS.map((loc) => ({
      "@type": "Place",
      name: `${loc.areaLabel} (${loc.sectors})`,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    sameAs: [STUDIO_INFO.instagram, STUDIO_INFO.pinterest],
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${manrope.variable}`}
    >
      <body className="bg-white text-[#25231F] font-sans antialiased selection:bg-[#A18A6B]/20">
        <JsonLd data={localBusinessSchema} />
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
