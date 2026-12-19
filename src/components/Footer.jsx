import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { NAV_LINKS, NOIDA_LOCATIONS, SERVICE_PAGES, STUDIO_INFO } from "@/data/studioData";

export default function Footer() {
  const serviceEntries = Object.entries(SERVICE_PAGES);

  return (
    <footer className="bg-[#24231F] text-[#F5F2EC] border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-20 pb-12">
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
            <p className="max-w-sm font-sans text-sm font-light leading-relaxed text-[#EAE5DC]/70">
              An architectural and luxury interior design studio in Noida
              crafting serene residences, Sector 128–150 villas, penthouses,
              and gallery-grade commercial spaces across Delhi NCR.
            </p>
            <div className="space-y-2.5 pt-1 font-sans text-xs font-light text-[#EAE5DC]/85">
              <a
                href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#A18A6B]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#A18A6B]" strokeWidth={1.6} />
                <span>{STUDIO_INFO.phone}</span>
              </a>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A18A6B]" strokeWidth={1.6} />
                <span>B-04 H 136 Sector 63, Noida 201301</span>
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
              <p className="text-xs text-[#EAE5DC]/70">{STUDIO_INFO.serviceAreaLabel}</p>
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
          <p>© {new Date().getFullYear()} {STUDIO_INFO.name}. All rights reserved.</p>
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
