import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import FinalCta from "@/components/FinalCta";
import { NOIDA_LOCATIONS } from "@/data/studioData";
import { EditorialReveal, ParallaxImage } from "@/components/MotionPrimitives";

export const metadata = {
  title: "Interior Designer in Noida — Location-Wise Studio Expertise",
  description:
    "Explore Nova High Interiors location-wise interior design and turnkey architecture services across Sector 15A, Sector 44, Sector 50, Sector 62, Sector 128, Sector 150 Noida Expressway, and Greater Noida.",
  alternates: {
    canonical: "/locations",
  },
};

export default function LocationsIndexPage() {
  return (
    <div className="bg-white text-[#25231F]">
      <PageHeader
        eyebrow="Noida & Delhi NCR Presence"
        title="Location-Wise"
        italicWord="Spatial Expertise"
        description="From independent plot residences in Sector 15A and Sector 44 to golf-facing penthouses along the Noida Expressway and corporate headquarters in Sector 62, explore how we tailor design and turnkey execution to each neighborhood."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-14 md:grid-cols-2 lg:grid-cols-3">
            {NOIDA_LOCATIONS.map((loc, idx) => (
              <EditorialReveal key={loc.slug} delay={idx * 0.05}>
                <article className="group flex h-full flex-col justify-between border border-[#25231F]/12 bg-[#F7F6F3] transition-colors hover:border-[#A18A6B]">
                  <Link
                    href={`/locations/${loc.slug}`}
                    data-cursor="view"
                    className="block"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                      <ParallaxImage
                        src={loc.heroImage}
                        alt={loc.headline}
                        className="h-full w-full"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-8">
                      <div className="flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.22em] text-[#A18A6B]">
                        <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>{loc.areaLabel}</span>
                      </div>
                      <p className="mt-2 font-sans text-[11px] tracking-[0.16em] text-[#000000]">
                        {loc.sectors}
                      </p>
                      <h2 className="mt-4 font-serif text-2xl sm:text-3xl font-light leading-snug text-[#25231F] transition-colors group-hover:text-[#A18A6B]">
                        {loc.headline}
                      </h2>
                      <p className="mt-3 font-sans text-sm font-light leading-relaxed text-[#000000]">
                        {loc.shortDesc}
                      </p>
                    </div>
                  </Link>

                  <div className="border-t border-[#25231F]/10 px-8 py-5">
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-[#25231F] transition-colors hover:text-[#A18A6B]"
                    >
                      <span>Explore Area Guide</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                  </div>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
