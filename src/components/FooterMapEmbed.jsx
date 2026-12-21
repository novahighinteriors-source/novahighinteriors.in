"use client";

import { usePathname } from "next/navigation";
import { STUDIO_INFO } from "@/data/studioData";

export default function FooterMapEmbed() {
  const pathname = usePathname();
  if (pathname !== "/contact") {
    return null;
  }

  return (
    <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-16">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#A18A6B]">
            Visit Our Noida Studio
          </p>
          <p className="mt-1 font-serif text-2xl sm:text-3xl font-light text-white">
            Novahighinteriors · Sector 63, Noida
          </p>
        </div>
        <p className="font-sans text-xs font-light text-[#EAE5DC]/75">
          {STUDIO_INFO.address}
        </p>
      </div>

      <div className="overflow-hidden border border-white/15 bg-[#1b1a17]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.449537749151!2d77.31967208095688!3d28.586287913007844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5b5b0ac8187%3A0xac8415ba1eda4cf7!2sNovahighinteriors!5e0!3m2!1sen!2sin!4v1797843569154!5m2!1sen!2sin"
          title="Novahighinteriors Sector 63 Noida Studio Map"
          width="600"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-[300px] w-full sm:h-[360px] lg:h-[400px]"
        />
      </div>
    </div>
  );
}
