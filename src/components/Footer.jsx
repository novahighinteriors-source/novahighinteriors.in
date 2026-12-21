import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import {
  NAV_LINKS,
  NOIDA_LOCATIONS,
  SERVICE_PAGES,
  STUDIO_INFO,
} from "@/data/studioData";

export default function Footer() {
  const serviceEntries = Object.entries(SERVICE_PAGES);

  return (
    <footer className="bg-[#24231F] text-[#F5F2EC] border-t border-white/10">
      {/* Studio Google Map Embed (Top of Footer) */}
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

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 pb-16 border-b border-white/10">
          {/* Studio Identity */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block focus:outline-none">
              <Image
                src="/images/footerlogo.svg"
                alt="Nova High Interiors"
                width={788}
                height={618}
                unoptimized
                className="h-24 sm:h-28 w-auto object-contain"
              />
            </Link>

            <div className="space-y-2.5 pt-1 font-sans text-xs font-light text-[#EAE5DC]/85">
              <a
                href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#A18A6B] "
              >
                <Phone
                  className="h-3.5 w-3.5 shrink-0 text-[#A18A6B] "
                  strokeWidth={1.6}
                />
                <span>{STUDIO_INFO.phone}</span>
              </a>
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A18A6B]"
                  strokeWidth={1.6}
                />
                <span>{STUDIO_INFO.address}</span>
              </p>
            </div>
            <div className="flex items-center gap-6 pt-2">
              <a
                href={STUDIO_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.2em] text-[#EAE5DC]/80 transition-colors hover:text-[#A18A6B]"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
              </a>
              <a
                href={STUDIO_INFO.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.2em] text-[#EAE5DC]/80 transition-colors hover:text-[#A18A6B]"
              >
                <span>Pinterest</span>
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#A18A6B]">
              Studio
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-sans text-sm font-light text-[#EAE5DC]/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#A18A6B]">
              Expertise
            </h3>
            <ul className="space-y-3">
              {serviceEntries.map(([slug, svc]) => (
                <li key={slug}>
                  <Link
                    href={`/services/${slug}`}
                    className="font-sans text-sm font-light text-[#EAE5DC]/75 transition-colors hover:text-white"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#A18A6B]">
              Enquiries
            </h3>
            <div className="space-y-3 font-sans text-sm font-light text-[#EAE5DC]/75">
              <p>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="transition-colors hover:text-white"
                >
                  {STUDIO_INFO.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, "")}`}
                  className="transition-colors hover:text-white"
                >
                  {STUDIO_INFO.phone}
                </a>
              </p>
              <p>{STUDIO_INFO.address}</p>
              <p className="text-xs text-[#EAE5DC]/70">
                {STUDIO_INFO.serviceAreaLabel}
              </p>
              <p className="text-xs text-[#EAE5DC]/55">{STUDIO_INFO.hours}</p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border-b border-[#A18A6B] pb-1 font-sans text-[11px] uppercase tracking-[0.2em] text-[#F5F2EC] transition-colors hover:text-[#A18A6B]"
                >
                  <span>Schedule Consultation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Noida Location Links Strip for Local SEO */}
        <div className="border-b border-white/10 py-6">
          <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#A18A6B]">
            Noida &amp; NCR Service Corridors
          </p>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {NOIDA_LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="font-sans text-xs font-light text-[#EAE5DC]/70 transition-colors hover:text-white"
              >
                {loc.areaLabel}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col gap-4 pt-8 text-xs font-light text-[#EAE5DC]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {STUDIO_INFO.name}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/admin"
              className="uppercase tracking-wider text-[10px] text-[#EAE5DC]/50 transition-colors hover:text-[#A18A6B]"
            >
              Studio CMS
            </Link>
            <p className="tracking-wider uppercase text-[10px]">
              Architecture · Interiors · Turnkey Craftsmanship
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
