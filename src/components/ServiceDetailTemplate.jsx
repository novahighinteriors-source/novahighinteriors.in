import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PROJECTS, SERVICE_PAGES } from "@/data/studioData";
import { EditorialReveal, ParallaxImage } from "@/components/MotionPrimitives";
import FinalCta from "@/components/FinalCta";

export default function ServiceDetailTemplate({ slug }) {
  const service = SERVICE_PAGES[slug];
  if (!service) return null;

  const relatedProjects = PROJECTS.filter((p) =>
    service.relatedSlugs.includes(p.slug)
  );

  return (
    <div className="bg-[#F5F2EC] text-[#25231F]">
      {/* Editorial Hero */}
      <section className="border-b border-[#25231F]/10 pt-36 pb-16 sm:pt-44 sm:pb-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <EditorialReveal>
            <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#A18A6B]">
              {service.eyebrow}
            </p>
            <h1 className="mt-5 max-w-4xl font-serif text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.06] tracking-tight text-[#25231F]">
              {service.title}
            </h1>
            <p className="mt-4 font-serif text-2xl sm:text-3xl font-light italic text-[#77736B]">
              {service.italicSubtitle}
            </p>
            <p className="mt-6 max-w-2xl font-sans text-base sm:text-lg font-light leading-relaxed text-[#77736B]">
              {service.intro}
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* Lead Image */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-12">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EAE5DC]">
          <Image
            src={service.heroImage}
            alt={service.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Architectural Pillars & Deliverables */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-10">
            <EditorialReveal>
              <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                Approach & Craft
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-[#25231F]">
                Disciplined{" "}
                <span className="italic font-normal text-[#77736B]">
                  Execution
                </span>
              </h2>
            </EditorialReveal>

            <div className="divide-y divide-[#25231F]/12 border-y border-[#25231F]/12">
              {service.pillars.map((pillar, idx) => (
                <EditorialReveal key={pillar.title} delay={idx * 0.06}>
                  <div className="py-8">
                    <div className="flex items-baseline gap-4">
                      <span className="font-sans text-xs tracking-[0.22em] text-[#A18A6B]">
                        0{idx + 1}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#25231F]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-3 pl-8 font-sans text-sm sm:text-base font-light leading-relaxed text-[#77736B]">
                      {pillar.detail}
                    </p>
                  </div>
                </EditorialReveal>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 lg:pl-8">
            <EditorialReveal>
              <div className="bg-[#EAE5DC] p-8 sm:p-10">
                <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                  Scope of Work
                </p>
                <h2 className="mt-3 font-serif text-3xl font-light text-[#25231F]">
                  Key Deliverables
                </h2>

                <ul className="mt-8 space-y-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-sans text-sm font-light leading-relaxed text-[#25231F]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#A18A6B]"
                        strokeWidth={1.75}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 border-t border-[#25231F]/12 pt-6">
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#24231F] px-6 py-4 font-sans text-xs uppercase tracking-[0.22em] text-[#F5F2EC] transition-colors hover:bg-[#A18A6B]"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </EditorialReveal>
          </aside>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="border-t border-[#25231F]/10 bg-[#EAE5DC] py-20 sm:py-28">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
            <div className="flex items-end justify-between border-b border-[#25231F]/12 pb-8">
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                  Selected Commissions
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-[#25231F]">
                  Related{" "}
                  <span className="italic font-normal text-[#77736B]">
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

            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  data-cursor="view"
                  className="group block"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F2EC]">
                    <ParallaxImage
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full"
                    />
                  </div>
                  <p className="mt-4 font-sans text-[10px] uppercase tracking-[0.22em] text-[#77736B]">
                    {project.location} · {project.year}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-light text-[#25231F] group-hover:text-[#A18A6B]">
                    {project.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCta />
    </div>
  );
}
