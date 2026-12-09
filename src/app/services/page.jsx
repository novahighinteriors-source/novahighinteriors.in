import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import FinalCta from "@/components/FinalCta";
import { EXPERTISE_SERVICES } from "@/data/studioData";
import { EditorialReveal, ParallaxImage } from "@/components/MotionPrimitives";

export const metadata = {
  title: "Interior Design & Turnkey Services in Noida",
  description:
    "Explore Nova High Interiors services in Noida & NCR: Residential Interior Design, Luxury Villa Design, Commercial Interiors, Architecture & Space Planning, and Turnkey Solutions.",
  alternates: { canonical: "/services" },
};

export default function ServicesOverviewPage() {
  return (
    <div className="bg-white text-[#25231F]">
      <PageHeader
        eyebrow="Our Expertise"
        title="Multidisciplinary"
        italicWord="Design Services"
        description="Whether reimagining a private sky residence, sculpting a coastal villa, or delivering a turnkey executive headquarters, our practice unites architectural rigor with tactile craft."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 space-y-24">
          {EXPERTISE_SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <EditorialReveal key={service.number}>
                <div
                  id={service.slug === "bespoke-furniture-styling" ? "bespoke-furniture" : undefined}
                  className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 border-b border-[#25231F]/10 pb-20"
                >
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="group relative aspect-[4/3] w-full overflow-hidden">
                      <ParallaxImage
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1 lg:pr-10" : "lg:order-2 lg:pl-10"
                    }`}
                  >
                    <span className="font-sans text-xs tracking-[0.26em] text-[#A18A6B]">
                      {service.number}
                    </span>
                    <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-[#25231F]">
                      {service.title}
                    </h2>
                    <p className="mt-5 max-w-lg font-sans text-base font-light leading-relaxed text-[#000000]">
                      {service.shortDesc}
                    </p>
                    <div className="mt-8">
                      <Link
                        href={
                          service.slug === "bespoke-furniture-styling"
                            ? "/contact"
                            : service.href
                        }
                        className="group inline-flex items-center gap-3 border border-[#25231F]/25 px-7 py-3.5 font-sans text-xs uppercase tracking-[0.22em] text-[#25231F] transition-colors hover:bg-[#24231F] hover:text-[#F5F2EC]"
                      >
                        <span>
                          {service.slug === "bespoke-furniture-styling"
                            ? "Commission Custom Pieces"
                            : "Explore Service"}
                        </span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      </Link>
                    </div>
                  </div>
                </div>
              </EditorialReveal>
            );
          })}
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
