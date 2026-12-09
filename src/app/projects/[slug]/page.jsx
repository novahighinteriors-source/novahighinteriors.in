import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/studioData";
import { EditorialReveal } from "@/components/MotionPrimitives";
import FinalCta from "@/components/FinalCta";

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) notFound();

  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <article className="bg-[#F5F2EC] text-[#25231F]">
      {/* Header & Metadata */}
      <header className="border-b border-[#25231F]/10 pt-36 pb-14 sm:pt-44 sm:pb-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-[#77736B] transition-colors hover:text-[#25231F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Back to Portfolio</span>
          </Link>

          <h1 className="mt-8 font-serif text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.05] tracking-tight text-[#25231F]">
            {project.title}
          </h1>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#25231F]/12 pt-8 sm:grid-cols-4">
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#A18A6B]">
                Location
              </p>
              <p className="mt-2 font-sans text-sm font-light text-[#25231F]">
                {project.location}
              </p>
            </div>
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#A18A6B]">
                Category
              </p>
              <p className="mt-2 font-sans text-sm font-light text-[#25231F]">
                {project.category}
              </p>
            </div>
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#A18A6B]">
                Completion
              </p>
              <p className="mt-2 font-sans text-sm font-light text-[#25231F]">
                {project.year}
              </p>
            </div>
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#A18A6B]">
                Scale
              </p>
              <p className="mt-2 font-sans text-sm font-light text-[#25231F]">
                {project.area}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Lead Image */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-12">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EAE5DC]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Project Introduction, Design Concept & Challenges */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-14">
            <EditorialReveal>
              <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                01 · Project Introduction
              </p>
              <p className="mt-4 font-serif text-2xl sm:text-3xl font-light leading-[1.4] text-[#25231F]">
                {project.introduction}
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.08}>
              <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                02 · Design Concept
              </p>
              <p className="mt-4 font-sans text-base font-light leading-relaxed text-[#77736B]">
                {project.concept}
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.14}>
              <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                03 · Architectural & Technical Challenges
              </p>
              <p className="mt-4 font-sans text-base font-light leading-relaxed text-[#77736B]">
                {project.challenges}
              </p>
            </EditorialReveal>
          </div>

          {/* Material Palette Sidebar */}
          <aside className="lg:col-span-5 lg:pl-8">
            <EditorialReveal>
              <div className="bg-[#EAE5DC] p-8 sm:p-10">
                <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
                  Material Palette
                </p>
                <h2 className="mt-3 font-serif text-3xl font-light text-[#25231F]">
                  Tactile Specification
                </h2>

                <div className="mt-8 divide-y divide-[#25231F]/12">
                  {project.materials.map((mat) => (
                    <div
                      key={mat.name}
                      className="flex items-center gap-4 py-4"
                    >
                      <span
                        aria-hidden="true"
                        className="h-11 w-11 shrink-0 border border-[#25231F]/15"
                        style={{ backgroundColor: mat.swatch }}
                      />
                      <div>
                        <p className="font-sans text-sm font-medium text-[#25231F]">
                          {mat.name}
                        </p>
                        <p className="font-sans text-xs font-light text-[#77736B]">
                          {mat.finish}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-t border-[#25231F]/12 pt-6">
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#24231F] px-6 py-4 font-sans text-xs uppercase tracking-[0.22em] text-[#F5F2EC] transition-colors hover:bg-[#A18A6B]"
                  >
                    <span>Enquire About a Similar Scope</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </EditorialReveal>
          </aside>
        </div>
      </section>

      {/* Final Photography Gallery */}
      <section className="border-t border-[#25231F]/10 bg-[#EAE5DC] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A18A6B]">
            04 · Final Photography Gallery
          </p>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12">
            {project.gallery.map((imgSrc, idx) => (
              <div
                key={`${imgSrc}-${idx}`}
                className={
                  idx === 0
                    ? "md:col-span-12 aspect-[16/9]"
                    : "md:col-span-6 aspect-[4/3]"
                }
              >
                <div className="relative h-full w-full overflow-hidden bg-[#F5F2EC]">
                  <Image
                    src={imgSrc}
                    alt={`${project.title} gallery view ${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 80vw"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project Strip */}
      <section className="border-t border-[#25231F]/10 bg-[#F5F2EC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#A18A6B]">
                Next Commission
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-light text-[#25231F]">
                {nextProject.title}
              </h2>
              <p className="mt-1 font-sans text-xs uppercase tracking-[0.2em] text-[#77736B]">
                {nextProject.location} · {nextProject.category}
              </p>
            </div>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group inline-flex items-center gap-3 border border-[#25231F]/25 px-7 py-4 font-sans text-xs uppercase tracking-[0.22em] text-[#25231F] transition-colors hover:border-[#25231F] hover:bg-[#25231F] hover:text-[#F5F2EC]"
            >
              <span>View Project</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      <FinalCta />
    </article>
  );
}
