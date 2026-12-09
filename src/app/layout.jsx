import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import ClientShell from "@/components/ClientShell";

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
  title: {
    default: "Nova High Interiors | Luxury Interior Architecture & Design Studio",
    template: "%s | Nova High Interiors",
  },
  description:
    "Nova High Interiors is a luxury interior design and spatial architecture studio crafting timeless residences, villas, penthouses, and bespoke commercial environments.",
  keywords: [
    "luxury interior design studio",
    "interior architecture",
    "luxury villa design",
    "turnkey interior solutions",
    "residential interior design",
    "Nova High Interiors",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="bg-[#F5F2EC] text-[#25231F] font-sans antialiased selection:bg-[#A18A6B]/20">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
