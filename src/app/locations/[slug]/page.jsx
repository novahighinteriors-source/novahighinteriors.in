import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, MapPin } from "lucide-react";
import {
  NOIDA_LOCATIONS,
  PROJECTS,
  SITE_URL,
  STUDIO_INFO,
} from "@/data/studioData";
import { EditorialReveal, ParallaxImage } from "@/components/MotionPrimitives";
import FinalCta from "@/components/FinalCta";
import JsonLd from "@/components/JsonLd";

export async function generateStaticParams() {
  return NOIDA_LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const loc = NOIDA_LOCATIONS.find((item) => item.slug === slug);
  if (!loc) return { title: "Location Not Found" };

  return {
    title: loc.seoTitle,
    description: loc.seoDescription,
    alternates: {
      canonical: `/locations/${loc.slug}`,
    },
    openGraph: {
      title: `${loc.seoTitle} | ${STUDIO_INFO.name}`,
      description: loc.seoDescription,
      url: `${SITE_URL}/locations/${loc.slug}`,
      images: [{ url: loc.heroImage, alt: loc.headline }],
    },
  };
}

export default async function NoidaLocationDetailPage({ params }) {
  const { slug } = await params;
  const loc = NOIDA_LOCATIONS.find((item) => item.slug === slug);
  if (!loc) notFound();

  const featuredProjects = PROJECTS.filter((p) =>
    loc.featuredProjectSlugs.includes(p.slug)
  );
  const otherLocations = NOIDA_LOCATIONS.filter((item) => item.slug !== slug);

  const locationSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: loc.headline,
    description: loc.seoDescription,
    areaServed: loc.sectors.split(" · ").map((s) => ({
      "@type": "Place",
      name: `${s}, Uttar Pradesh, India`,
    })),
    provider: {
      "@type": "InteriorDesigner",
      name: STUDIO_INFO.name,
      email: STUDIO_INFO.email,
      url: SITE_URL,
      address: {
        "@type": "PostalAddress",
        addressLocality: STUDIO_INFO.city,
        addressRegion: STUDIO_INFO.state,
        postalCode: STUDIO_INFO.postalCode,
        addressCountry: STUDIO_INFO.country,
      },
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: loc.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <article className="bg-white text-[#25231F]">
      <JsonLd data={locationSchema} />
      <JsonLd data={faqSchema} />

      {/* Header */}
      <header className="border-b border-[#25231F]/10 pt-36 pb-16 sm:pt-44 sm:pb-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-[#000000] transition-colors hover:text-[#A18A6B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>All Noida & NCR Locations</span>
          </Link>

          <div className="mt-8 flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
            <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>
              {loc.areaLabel} · {loc.sectors}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-serif text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.06] tracking-tight text-[#25231F]">
            {loc.headline}
          </h1>

          <p className="mt-6 max-w-2xl font-sans text-base sm:text-lg font-light leading-relaxed text-[#000000]">
            {loc.intro}
          </p>
        </div>
      </header>

      {/* Hero Photograph */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-12">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F7F6F3]">
          <Image
            src={loc.heroImage}
            alt={loc.headline}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Local Architectural Insights + Property Typologies */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-10">
            <EditorialReveal>
              <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                Local Architectural Context
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-[#25231F]">
                Tailored to{" "}
                <span className="italic font-normal text-[#000000]">
                  {loc.areaLabel}
                </span>
              </h2>
            </EditorialReveal>

            <div className="divide-y divide-[#25231F]/12 border-y border-[#25231F]/12">
              {loc.localInsights.map((insight, idx) => (
                <EditorialReveal key={idx} delay={idx * 0.06}>
                  <div className="flex items-baseline gap-5 py-7">
                    <span className="font-sans text-xs tracking-[0.22em] text-[#A18A6B]">
                      0{idx + 1}
                    </span>
                    <p className="font-sans text-base font-light leading-relaxed text-[#000000]">
                      {insight}
                    </p>
                  </div>
                </EditorialReveal>
              ))}
            </div>

            {/* Location FAQs */}
            <EditorialReveal delay={0.1}>
              <div className="pt-4">
                <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                  Frequently Asked Questions
                </p>
                <div className="mt-6 space-y-6">
                  {loc.faqs.map((faq) => (
                    <div
                      key={faq.q}
                      className="border border-[#25231F]/10 bg-[#F7F6F3] p-6 sm:p-8"
                    >
                      <h3 className="font-serif text-2xl font-light text-[#25231F]">
                        {faq.q}
                      </h3>
                      <p className="mt-3 font-sans text-sm font-light leading-relaxed text-[#000000]">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-5 lg:pl-8">
            <EditorialReveal>
              <div className="bg-[#F7F6F3] p-8 sm:p-10">
                <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                  Property Typologies Served
                </p>
                <h2 className="mt-3 font-serif text-3xl font-light text-[#25231F]">
                  Commission Scopes
                </h2>

                <ul className="mt-8 space-y-5">
                  {loc.propertyTypes.map((type) => (
                    <li
                      key={type}
                      className="flex items-start gap-3 font-sans text-sm font-light leading-relaxed text-[#000000]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#A18A6B]"
                        strokeWidth={1.75}
                      />
                      <span>{type}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-[#25231F]/12 pt-6 space-y-4">
                  <p className="font-sans text-xs font-light text-[#000000]">
                    Covered Sectors: {loc.sectors}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#24231F] px-6 py-4 font-sans text-xs uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#A18A6B]"
                  >
                    <span>Book a Noida Site Consultation</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </EditorialReveal>
          </aside>
        </div>
      </section>

      {/* Featured Local Projects */}
      {featuredProjects.length > 0 && (
        <section className="border-t border-[#25231F]/10 bg-[#F7F6F3] py-20 sm:py-28">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
            <div className="flex items-end justify-between border-b border-[#25231F]/12 pb-8">
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                  Selected Local Commissions
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-[#25231F]">
                  Featured{" "}
                  <span className="italic font-normal text-[#000000]">
                    Projects
                  </span>
                </h2>
              </div>
              <Link
                href="/projects"
                className="font-sans text-xs uppercase tracking-[0.2em] text-[#25231F] hover:text-[#A18A6B]"
              >
                All Projects
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  data-cursor="view"
                  className="group block"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                    <ParallaxImage
                      src={project.image}
                      alt={`${project.title} — ${project.location}`}
                      className="h-full w-full"
                    />
                  </div>
                  <p className="mt-4 font-sans text-[10px] uppercase tracking-[0.22em] text-[#000000]">
                    {project.location} · {project.year}
                  </p>
                  <h3 className="mt-1 font-serif text-3xl font-light text-[#25231F] group-hover:text-[#A18A6B]">
                    {project.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Nearby Noida & NCR Corridors */}
      <section className="border-t border-[#25231F]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
            Explore Other Noida & NCR Corridors
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {otherLocations.map((other) => (
              <Link
                key={other.slug}
                href={`/locations/${other.slug}`}
                className="border border-[#25231F]/18 px-5 py-3 font-sans text-xs tracking-[0.14em] text-[#25231F] transition-colors hover:border-[#25231F] hover:bg-[#24231F] hover:text-white"
              >
                {other.areaLabel} ({other.sectors.split(" · ")[0]})
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </article>
  );
}
