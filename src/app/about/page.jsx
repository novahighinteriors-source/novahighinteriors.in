import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import FinalCta from "@/components/FinalCta";
import { EditorialReveal, ParallaxImage } from "@/components/MotionPrimitives";
import { STUDIO_INFO } from "@/data/studioData";

export const metadata = {
  title: "About Us | Luxury Interior Design Studio in Sector 63, Noida",
  description:
    "Learn about Nova High Interiors—our Sector 63, Noida architectural design studio delivering bespoke residential interiors, luxury villas, executive spaces, and turnkey execution across Noida & Delhi NCR.",
  alternates: { canonical: "/about" },
};

const STUDIO_PILLARS = [
  {
    number: "01",
    title: "Thoughtful Space Planning",
    detail:
      "Every residence or commercial floor plate starts with balanced proportions, daylight orientation, Vastu harmony where requested, and intuitive daily circulation.",
  },
  {
    number: "02",
    title: "Honest Materiality & Joinery",
    detail:
      "From fluted oak paneling and Italian stone counters to CNC brass doors, custom wardrobes, and layered cove lighting, we build interiors made to age gracefully.",
  },
  {
    number: "03",
    title: "Transparent Turnkey Execution",
    detail:
      "Itemized BOQs, milestone-based schedules, disciplined site supervision across Noida & NCR, and white-glove styling under single-point accountability.",
  },
];

const CRAFT_HIGHLIGHTS = [
  {
    title: "Modular Kitchens & Dining",
    subtitle: "Quartz counters, tall units & fluted crockery cabinetry",
    image: "/images/Kitchen/5.jpg",
    href: "/gallery?category=kitchen",
  },
  {
    title: "Bedrooms & Wardrobes",
    subtitle: "Backlit bed back walls, custom vanities & walk-in closets",
    image: "/images/Bed Back Wall/242e162879177efb58120ba75c705a96.jpg",
    href: "/gallery?category=bed-back-wall",
  },
  {
    title: "Villas & Main Entrances",
    subtitle: "CNC steel main gates, teak doors & landscaped balconies",
    image:
      "/images/main gate  security gate/be1243b9003aa5e22a05ae53b224854f.jpg",
    href: "/gallery?category=main-gate-security-gate",
  },
  {
    title: "Living Lounges & Ceilings",
    subtitle: "Sculpted sofa suites, tray ceilings & architectural lighting",
    image: "/images/sofa set design/18eaa04c3a11878c349b2be4e30d5388.jpg",
    href: "/gallery?category=sofa-set-design",
  },
];

export default function AboutUsPage() {
  return (
    <div className="bg-white text-[#25231F]">
      <PageHeader
        eyebrow="About Nova High Interiors"
        title="Designing Timeless"
        italicWord="Spaces in Noida"
        description="Based in Sector 63, Noida, Nova High Interiors unites architectural clarity, refined natural materials, and turnkey site execution across Noida, Greater Noida, and Delhi NCR."
        backgroundImage="/images/Crockery Unit Design/3-1727265631-BpoM0.jpg"
        backgroundAlt="Luxury residence doorway, fluted ceiling slats, and backlit vitrine cabinetry by Nova High Interiors"
      />

      {/* Section 1: Who We Are */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <EditorialReveal>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F7F6F3]">
                  <ParallaxImage
                    src="/images/studio-atelier.jpg"
                    alt="Sunlit architectural lounge designed by Nova High Interiors in Noida"
                    className="h-full w-full"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-6 lg:pl-6 space-y-6">
              <EditorialReveal>
                <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                  Our Story &amp; Practice
                </p>
                <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-light leading-[1.1] text-[#25231F]">
                  Architecture, Craft &amp;{" "}
                  <span className="italic font-normal text-[#000000]">
                    Everyday Living.
                  </span>
                </h2>
              </EditorialReveal>

              <EditorialReveal delay={0.1}>
                <p className="font-sans text-base font-light leading-relaxed text-[#000000]">
                  Nova High Interiors was founded with a focused vision: to
                  bring quiet, magazine-caliber architecture and honest
                  craftsmanship into private homes, luxury villas, and executive
                  workspaces across Noida and Delhi NCR.
                </p>
                <p className="mt-4 font-sans text-base font-light leading-relaxed text-[#000000]">
                  From our studio in Sector 63, Noida, our designers, project
                  engineers, and specialist artisans oversee every detail—from
                  spatial layouts, electrical and false-ceiling plans, and
                  modular kitchen engineering to custom wardrobes, bespoke sofa
                  ensembles, and final handover.
                </p>
              </EditorialReveal>

              <EditorialReveal delay={0.18}>
                <div className="flex flex-wrap gap-4 pt-4">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-3 bg-[#24231F] px-7 py-4 font-sans text-xs uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#A18A6B]"
                  >
                    <span>Explore Portfolio</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                  <Link
                    href="/gallery"
                    className="inline-flex items-center gap-3 border border-[#25231F]/25 px-7 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[#25231F] transition-colors hover:border-[#25231F]"
                  >
                    <span>Browse Design Gallery</span>
                  </Link>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Three Studio Pillars */}
      <section className="border-y border-[#25231F]/10 bg-[#F7F6F3] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <EditorialReveal>
            <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
              Why Choose Nova High Interiors
            </p>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-light text-[#25231F]">
              Built on{" "}
              <span className="italic font-normal text-[#000000]">
                Precision &amp; Trust
              </span>
            </h2>
          </EditorialReveal>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            {STUDIO_PILLARS.map((pillar, idx) => (
              <EditorialReveal key={pillar.number} delay={idx * 0.08}>
                <div className="border-t border-[#25231F]/15 pt-8">
                  <span className="font-sans text-xs tracking-[0.22em] text-[#A18A6B]">
                    {pillar.number}
                  </span>
                  <h3 className="mt-4 font-serif text-3xl font-light text-[#25231F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 font-sans text-sm font-light leading-relaxed text-[#000000]">
                    {pillar.detail}
                  </p>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: What We Craft */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between pb-12">
            <EditorialReveal>
              <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                Craftsmanship Disciplines
              </p>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-light text-[#25231F]">
                Every Detail{" "}
                <span className="italic font-normal text-[#000000]">
                  Considered
                </span>
              </h2>
            </EditorialReveal>
            <EditorialReveal delay={0.08}>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-[#25231F] hover:text-[#A18A6B]"
              >
                <span>View All Services</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </EditorialReveal>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CRAFT_HIGHLIGHTS.map((item, idx) => (
              <EditorialReveal key={item.title} delay={idx * 0.05}>
                <Link
                  href={item.href}
                  className="group block overflow-hidden border border-[#25231F]/10 bg-[#F7F6F3]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-2xl font-light text-[#25231F] transition-colors group-hover:text-[#A18A6B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-sans text-xs font-light leading-relaxed text-[#000000]">
                      {item.subtitle}
                    </p>
                  </div>
                </Link>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Visit Our Studio in Sector 63 Noida */}
      <section className="border-t border-[#25231F]/10 bg-[#F7F6F3] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                Visit Our Studio
              </p>
              <h2 className="font-serif text-4xl font-light text-[#25231F]">
                Sector 63,{" "}
                <span className="italic font-normal text-[#000000]">
                  Noida Studio
                </span>
              </h2>
              <p className="max-w-lg font-sans text-sm font-light leading-relaxed text-[#000000]">
                Meet our interior architecture team to review stone samples,
                millwork finishes, lighting fixtures, and turnkey budgets for your
                residence or commercial space.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-6 sm:grid-cols-2 border border-[#25231F]/12 bg-white p-8">
              <div className="space-y-2">
                <p className="flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.22em] text-[#A18A6B]">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>Studio Address</span>
                </p>
                <p className="font-sans text-sm font-light leading-relaxed text-[#000000]">
                  {STUDIO_INFO.address}
                </p>
              </div>

              <div className="space-y-2">
                <p className="flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.22em] text-[#A18A6B]">
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>Direct Enquiries</span>
                </p>
                <p className="font-sans text-sm font-light text-[#25231F]">
                  <a
                    href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, "")}`}
                    className="hover:text-[#A18A6B]"
                  >
                    {STUDIO_INFO.phone}
                  </a>
                </p>
                <p className="flex items-center gap-1.5 font-sans text-xs font-light text-[#000000]">
                  <Mail className="h-3 w-3 text-[#A18A6B]" strokeWidth={1.6} />
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="hover:text-[#A18A6B]"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </p>
                <p className="font-sans text-xs font-light text-[#77736B]">
                  {STUDIO_INFO.hours}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
