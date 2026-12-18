import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import FinalCta from "@/components/FinalCta";
import { EditorialReveal, ParallaxImage } from "@/components/MotionPrimitives";
import { PROCESS_STEPS } from "@/data/studioData";

export const metadata = {
  title: "About Studio in Noida",
  description:
    "Discover Nova High Interiors—our Noida-based architectural ethos, natural stone material library, and six-stage turnkey design-to-handover methodology across Noida & NCR.",
  alternates: { canonical: "/studio" },
};

const VALUES = [
  {
    number: "01",
    title: "Proportion & Restraint",
    desc: "We remove visual clutter so natural light, spatial volume, and architectural lines define the character of each room.",
  },
  {
    number: "02",
    title: "Honest Materiality",
    desc: "Roman travertine, European oak, lime plaster, and unlacquered bronze selected for how gracefully they age over decades.",
  },
  {
    number: "03",
    title: "Single-Point Stewardship",
    desc: "Design, technical engineering, custom fabrication, and site curation integrated seamlessly so intent survives construction.",
  },
];

export default function StudioPage() {
  return (
    <div className="bg-white text-[#25231F]">
      <PageHeader
        eyebrow="The Practice"
        title="Architecture Guided by"
        italicWord="Quiet Luxury."
        description="Nova High Interiors is a multidisciplinary interior architecture and spatial design studio dedicated to creating calm, enduring environments across private residences, villas, and boutique commercial spaces."
      />

      {/* Editorial Studio Narrative */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <EditorialReveal>
                <div className="group relative aspect-[3/4] w-full overflow-hidden">
                  <ParallaxImage
                    src="/images/studio-atelier.jpg"
                    alt="Nova High Interiors Atelier and Material Library"
                    className="h-full w-full"
                  />
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-6 lg:pl-10 space-y-8">
              <EditorialReveal>
                <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                  Our Philosophy
                </p>
                <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-light leading-[1.1] text-[#25231F]">
                  Beyond Interiors.{" "}
                  <span className="italic font-normal text-[#000000]">
                    We Create Experiences.
                  </span>
                </h2>
              </EditorialReveal>

              <EditorialReveal delay={0.1}>
                <p className="font-sans text-base font-light leading-relaxed text-[#000000]">
                  Every space tells a story. Our practice approaches interiors
                  from the inside out—beginning with volumetric proportion,
                  daylight choreography, and structural clarity before introducing
                  hand-selected stones, bespoke millwork, and tactile textiles.
                </p>
                <p className="mt-5 font-sans text-base font-light leading-relaxed text-[#000000]">
                  Rather than pursuing fleeting seasonal aesthetics, we partner
                  with discerning homeowners, architects, and founders to craft
                  environments that feel deeply grounded, calm, and unmistakably
                  yours.
                </p>
              </EditorialReveal>

              <EditorialReveal delay={0.18}>
                <div className="pt-4">
                  <Link
                    href="/projects"
                    className="group inline-flex items-center gap-3 border border-[#25231F]/25 px-7 py-4 font-sans text-xs uppercase tracking-[0.22em] text-[#25231F] transition-colors hover:bg-[#24231F] hover:text-[#F5F2EC]"
                  >
                    <span>Explore Selected Works</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Principles */}
      <section className="border-y border-[#25231F]/10 bg-[#F7F6F3] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <EditorialReveal>
            <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
              Core Tenets
            </p>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-light text-[#25231F]">
              How We{" "}
              <span className="italic font-normal text-[#000000]">Think</span>
            </h2>
          </EditorialReveal>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            {VALUES.map((val, idx) => (
              <EditorialReveal key={val.number} delay={idx * 0.08}>
                <div className="border-t border-[#25231F]/15 pt-8">
                  <span className="font-sans text-xs tracking-[0.22em] text-[#A18A6B]">
                    {val.number}
                  </span>
                  <h3 className="mt-4 font-serif text-3xl font-light text-[#25231F]">
                    {val.title}
                  </h3>
                  <p className="mt-4 font-sans text-sm font-light leading-relaxed text-[#000000]">
                    {val.desc}
                  </p>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Materiality Banner */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <EditorialReveal>
                <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                  Process & Craft
                </p>
                <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-light text-[#25231F]">
                  Six Stages of{" "}
                  <span className="italic font-normal text-[#000000]">
                    Precision
                  </span>
                </h2>
                <p className="mt-5 font-sans text-sm font-light leading-relaxed text-[#000000]">
                  Every commission follows our disciplined six-stage methodology,
                  protecting design integrity, schedule certainty, and artisan
                  detailing from concept sketch to final styling.
                </p>
              </EditorialReveal>
            </div>
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {PROCESS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="border border-[#25231F]/10 bg-[#F7F6F3] p-6"
                  >
                    <span className="font-sans text-[11px] tracking-[0.22em] text-[#A18A6B]">
                      {item.step}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-light text-[#25231F]">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-sans text-xs font-light leading-relaxed text-[#000000]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width Studio Atmosphere Image */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pb-24">
        <div className="relative aspect-[16/8] w-full overflow-hidden bg-[#F7F6F3]">
          <Image
            src="/images/Balcony Design/bl19-1721374901-yKveZ.jpg"
            alt="Sunlit teak-decked penthouse balcony overlooking green city views by Nova High Interiors Noida"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
