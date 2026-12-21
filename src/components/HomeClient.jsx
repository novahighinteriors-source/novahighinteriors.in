"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Hammer,
  Layers,
  MapPin,
  PenTool,
  Ruler,
  Sparkles,
} from "lucide-react";
import {
  PROJECTS,
  EXPERTISE_SERVICES,
  PROCESS_STEPS,
  SAMPLE_TESTIMONIALS,
  NOIDA_LOCATIONS,
  DEFAULT_HERO_IMAGE,
  PHILOSOPHY_BANNER_IMAGE,
  resolveSafeImage,
} from "@/data/studioData";
import {
  EditorialReveal,
  ParallaxImage,
} from "@/components/MotionPrimitives";
import DesignGallerySection from "@/components/DesignGallerySection";
import HeroEnquiryForm from "@/components/HeroEnquiryForm";
import NoidaBudgetCalculator from "@/components/NoidaBudgetCalculator";
import FinalCta from "@/components/FinalCta";

const ROADMAP_ICONS = [Compass, PenTool, Layers, Ruler, Hammer, Sparkles];

export default function HomeClient({ banner }) {
  const activeBanner = banner
    ? {
        ...banner,
        image: resolveSafeImage(banner.image, DEFAULT_HERO_IMAGE),
      }
    : {
        eyebrow: "Nova High Interiors · Noida & Delhi NCR Design Studio",
        headlineLine1: "Spaces Designed",
        headlineItalic: "To Be Remembered.",
        supportingText:
          "We create timeless interiors where architecture, craftsmanship and everyday living come together.",
        ctaPrimaryText: "Explore Our Projects",
        ctaSecondaryText: "Start a Conversation",
        image: DEFAULT_HERO_IMAGE,
      };
  const prefersReduced = useReducedMotion();
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(
    heroScroll,
    [0, 1],
    prefersReduced ? [1, 1] : [1, 1.08]
  );
  const heroOpacity = useTransform(
    heroScroll,
    [0, 0.85],
    prefersReduced ? [1, 1] : [1, 0.35]
  );

  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const selectedProjects = PROJECTS.slice(0, 6);
  const activeService = EXPERTISE_SERVICES[activeServiceIdx];
  const activeTestimonial = SAMPLE_TESTIMONIALS[testimonialIdx];

  return (
    <div className="bg-white text-[#25231F]">
      {/* SECTION 2: CINEMATIC HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen items-end overflow-hidden bg-[#24231F] pb-14 pt-28 sm:pb-20 sm:pt-32"
      >
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src={resolveSafeImage(activeBanner.image, DEFAULT_HERO_IMAGE)}
            alt={`${activeBanner.headlineLine1} ${activeBanner.headlineItalic}`}
            fill
            priority
            unoptimized={Boolean(
              activeBanner.image?.startsWith("http") ||
                activeBanner.image?.startsWith("/uploads/") ||
                activeBanner.image?.startsWith("data:")
            )}
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#24231F]/85 via-[#24231F]/38 to-[#24231F]/45" />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.15 }}
                className="font-sans text-[11px] uppercase tracking-[0.34em] text-[#EAE5DC]/85"
              >
                {activeBanner.eyebrow}
              </motion.p>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 font-serif text-5xl sm:text-6xl lg:text-[68px] xl:text-[78px] font-light leading-[1.02] tracking-[-0.015em] text-white"
              >
                {activeBanner.headlineLine1}
                <br />
                <span className="italic font-light text-[#EAE5DC]">
                  {activeBanner.headlineItalic}
                </span>
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 max-w-xl font-sans text-base sm:text-lg font-light leading-relaxed text-[#EAE5DC]/90"
              >
                {activeBanner.supportingText}
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.55 }}
                className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5"
              >
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-3 bg-white px-7 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[#24231F] transition-all duration-300 hover:bg-[#A18A6B] hover:text-white"
                >
                  <span>{activeBanner.ctaPrimaryText || "Explore Our Projects"}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-white/45 px-7 py-4 font-sans text-xs uppercase tracking-[0.2em] text-white backdrop-blur-xs transition-all duration-300 hover:border-white hover:bg-white/10"
                >
                  <span>{activeBanner.ctaSecondaryText || "Start a Conversation"}</span>
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <HeroEnquiryForm />
            </motion.div>
          </div>

          {/* Subtle Scroll Indicator */}
          <div className="mt-12 hidden sm:flex items-center justify-between border-t border-white/15 pt-6">
            <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#EAE5DC]/70">
              Noida · Greater Noida · Noida Expressway · Delhi NCR
            </span>
            <a
              href="#studio-intro"
              className="group flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.28em] text-[#EAE5DC]/80 transition-colors hover:text-white"
            >
              <span>Scroll to Explore</span>
              <span className="relative block h-8 w-[1px] overflow-hidden bg-white/25">
                <motion.span
                  animate={prefersReduced ? {} : { y: ["-100%", "100%"] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                  className="absolute inset-x-0 top-0 h-1/2 bg-white"
                />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 3: STUDIO INTRODUCTION */}
      <section
        id="studio-intro"
        className="bg-white py-24 sm:py-32 lg:py-40"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Large Studio Photograph */}
            <div className="lg:col-span-6">
              <EditorialReveal>
                <div className="group relative aspect-[4/5] w-full overflow-hidden">
                  <ParallaxImage
                    src="/images/studio-atelier.jpg"
                    alt="Sunlit indoor conservatory lounge with cane leather seating, timber planters, and amber glass pendants by Nova High Interiors"
                    className="h-full w-full"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </EditorialReveal>
            </div>

            {/* Right: Editorial Narrative */}
            <div className="lg:col-span-6 lg:pl-8">
              <EditorialReveal>
                <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#A18A6B]">
                  01 · The Studio
                </p>
              </EditorialReveal>

              <EditorialReveal delay={0.1}>
                <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.08] tracking-tight text-[#25231F]">
                  Beyond Interiors.
                  <br />
                  <span className="italic font-normal text-[#000000]">
                    We Create Experiences.
                  </span>
                </h2>
              </EditorialReveal>

              <EditorialReveal delay={0.2}>
                <p className="mt-8 max-w-lg font-sans text-base sm:text-lg font-light leading-relaxed text-[#000000]">
                  Every space tells a story. Our approach combines thoughtful
                  planning, refined materials and timeless aesthetics to create
                  environments that feel personal, functional and extraordinary.
                </p>
              </EditorialReveal>

              <EditorialReveal delay={0.28}>
                <div className="mt-10 grid grid-cols-2 gap-8 border-y border-[#25231F]/10 py-6 max-w-lg">
                  <div>
                    <p className="font-serif text-3xl font-light text-[#25231F]">
                      Architectural
                    </p>
                    <p className="mt-1 font-sans text-xs uppercase tracking-[0.18em] text-[#000000]">
                      Proportion First
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-light text-[#25231F]">
                      Turnkey
                    </p>
                    <p className="mt-1 font-sans text-xs uppercase tracking-[0.18em] text-[#000000]">
                      Concept to Handover
                    </p>
                  </div>
                </div>
              </EditorialReveal>

              <EditorialReveal delay={0.34}>
                <div className="mt-10">
                  <Link
                    href="/studio"
                    className="group inline-flex items-center gap-3 border-b border-[#25231F]/35 pb-2 font-sans text-xs uppercase tracking-[0.22em] text-[#25231F] transition-colors hover:border-[#A18A6B] hover:text-[#A18A6B]"
                  >
                    <span>Discover Our Studio</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </Link>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3B: STUDIO ROADMAP (6 Rounded Steps in One Row) */}
      <section className="border-y border-[#25231F]/10 bg-[#F7F6F3] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mx-auto max-w-2xl text-center pb-14">
            <EditorialReveal>
              <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#A18A6B]">
                02 · Design Roadmap
              </p>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-light text-[#25231F]">
                From Vision to{" "}
                <span className="italic font-normal text-[#000000]">
                  Handover
                </span>
              </h2>
              <p className="mt-4 font-sans text-sm font-light leading-relaxed text-[#000000]">
                Six structured architectural stages guiding your space from
                initial consultation to turnkey completion.
              </p>
            </EditorialReveal>
          </div>

          <div className="relative">
            {/* Horizontal connecting line behind the 6 circles on desktop */}
            <div className="hidden lg:block absolute top-11 left-[8%] right-[8%] h-[1px] bg-[#25231F]/18" />

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-5">
              {PROCESS_STEPS.map((item, idx) => {
                const StepIcon = ROADMAP_ICONS[idx % ROADMAP_ICONS.length];
                return (
                  <EditorialReveal key={item.step} delay={idx * 0.05}>
                    <div className="group flex flex-col items-center text-center">
                      <div className="relative z-10 flex h-22 w-22 items-center justify-center rounded-full border border-[#25231F]/15 bg-white text-[#25231F] shadow-xs transition-all duration-300 group-hover:border-[#A18A6B] group-hover:bg-[#24231F] group-hover:text-white">
                        <StepIcon className="h-7 w-7" strokeWidth={1.35} />
                        <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#A18A6B] font-sans text-[10px] font-medium text-white">
                          {item.step}
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-xl font-normal leading-snug text-[#25231F] transition-colors group-hover:text-[#A18A6B]">
                        {item.title}
                      </h3>
                      <p className="mt-2 font-sans text-xs font-light leading-relaxed text-[#000000]">
                        {item.description}
                      </p>
                    </div>
                  </EditorialReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SELECTED PROJECTS */}
      <section className="bg-white py-24 sm:py-32 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#25231F]/12 pb-10">
            <div>
              <EditorialReveal>
                <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#A18A6B]">
                  03 · Selected Works
                </p>
                <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#25231F]">
                  Curated{" "}
                  <span className="italic font-normal text-[#000000]">
                    Commissions
                  </span>
                </h2>
              </EditorialReveal>
            </div>

            <EditorialReveal delay={0.1}>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.22em] text-[#25231F] transition-colors hover:text-[#A18A6B]"
              >
                <span>View All Projects</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </EditorialReveal>
          </div>

          {/* Asymmetrical Editorial Portfolio Grid */}
          <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-12">
            {selectedProjects.map((project, index) => {
              const isWide = index === 0 || index === 2 || index === 4;
              const colSpan = isWide ? "md:col-span-7" : "md:col-span-5";
              const aspectClass = isWide
                ? "aspect-[4/3] sm:aspect-[16/11]"
                : "aspect-[3/4]";
              const staggerOffset =
                index % 2 === 1 ? "md:mt-16" : "";

              return (
                <article
                  key={project.slug}
                  className={`${colSpan} ${staggerOffset}`}
                >
                  <EditorialReveal delay={0.05}>
                    <Link
                      href={`/projects/${project.slug}`}
                      data-cursor="view"
                      className="group block"
                    >
                      <div
                        className={`relative w-full overflow-hidden ${aspectClass}`}
                      >
                        <ParallaxImage
                          src={project.image}
                          alt={`${project.title} — ${project.location}`}
                          className="h-full w-full"
                          sizes={
                            isWide
                              ? "(max-width: 768px) 100vw, 58vw"
                              : "(max-width: 768px) 100vw, 42vw"
                          }
                        />
                      </div>

                      <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#25231F]/12 pb-5">
                        <div>
                          <div className="flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.22em] text-[#000000]">
                            <span>{project.category}</span>
                            <span className="h-1 w-1 rounded-full bg-[#A18A6B]" />
                            <span>{project.location}</span>
                          </div>
                          <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-light text-[#25231F] transition-colors group-hover:text-[#A18A6B]">
                            {project.title}
                          </h3>
                        </div>

                        <div className="flex flex-col items-end shrink-0 pt-1">
                          <span className="font-sans text-[11px] tracking-[0.18em] text-[#000000]">
                            {project.year}
                          </span>
                          <span className="mt-2 inline-flex items-center gap-1 font-sans text-[11px] uppercase tracking-[0.18em] text-[#25231F] group-hover:text-[#A18A6B]">
                            <span>View Project</span>
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </EditorialReveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR EXPERTISE */}
      <section className="border-t border-[#25231F]/10 bg-[#F7F6F3] py-24 sm:py-32 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <EditorialReveal>
                <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#A18A6B]">
                  04 · Our Expertise
                </p>
                <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-light leading-tight text-[#25231F]">
                  Disciplines of{" "}
                  <span className="italic font-normal text-[#000000]">
                    Spatial Craft
                  </span>
                </h2>
                <p className="mt-5 max-w-md font-sans text-sm sm:text-base font-light leading-relaxed text-[#000000]">
                  From early architectural space planning to bespoke furniture
                  and turnkey site delivery, our multidisciplinary practice guards
                  every detail.
                </p>
              </EditorialReveal>

              {/* Editorial Sticky Preview Image on Desktop */}
              <div className="mt-10 hidden lg:block">
                <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden bg-white">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeService.slug}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0.4, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0.4 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={activeService.image}
                        alt={activeService.title}
                        fill
                        sizes="440px"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Services Accordion / Index */}
            <div className="lg:col-span-7">
              <div className="border-t border-[#25231F]/15">
                {EXPERTISE_SERVICES.map((service, idx) => {
                  const isActive = idx === activeServiceIdx;
                  return (
                    <div
                      key={service.number}
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      className="group border-b border-[#25231F]/15 transition-colors"
                    >
                      <Link
                        href={service.href}
                        className="flex flex-col gap-3 py-7 sm:py-9 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-baseline gap-5 sm:gap-8">
                          <span className="font-sans text-xs tracking-[0.22em] text-[#A18A6B]">
                            {service.number}
                          </span>
                          <div>
                            <h3
                              className={`font-serif text-2xl sm:text-3xl lg:text-4xl font-light transition-colors duration-300 ${
                                isActive
                                  ? "text-[#25231F]"
                                  : "text-[#25231F]/80 group-hover:text-[#25231F]"
                              }`}
                            >
                              {service.title}
                            </h3>
                            <p className="mt-2 max-w-lg font-sans text-sm font-light leading-relaxed text-[#000000]">
                              {service.shortDesc}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#25231F]/15 text-[#25231F] transition-all duration-300 group-hover:border-[#A18A6B] group-hover:bg-[#A18A6B] group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                        </span>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: DESIGN PHILOSOPHY */}
      <section className="relative flex min-h-[75vh] items-center overflow-hidden bg-[#24231F] py-28 sm:py-36">
        <div className="absolute inset-0">
          <Image
            src={PHILOSOPHY_BANNER_IMAGE}
            alt="Sunlit dining room with custom matte glass crockery unit and garden French doors by Nova High Interiors"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#24231F]/58" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-3xl">
            <EditorialReveal>
              <p className="font-sans text-[11px] uppercase tracking-[0.32em] text-[#EAE5DC]/80">
                05 · Design Philosophy
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <h2 className="mt-6 font-serif text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.06] text-white">
                Timeless Design.
                <br />
                Thoughtful Details.
                <br />
                <span className="italic font-light text-[#EAE5DC]">
                  Exceptional Living.
                </span>
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.2}>
              <p className="mt-8 max-w-xl font-sans text-base sm:text-lg font-light leading-relaxed text-[#EAE5DC]/90">
                We believe luxury is not about excess. It is about proportion,
                materiality, craftsmanship and the beauty of every considered
                detail.
              </p>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* SECTION 8: CURATED ELEMENT ARCHIVE (11 Real Photo Folders) */}
      <DesignGallerySection />

      {/* SECTION 8B: QUICK NOIDA PRICE GUIDE */}
      <NoidaBudgetCalculator />

      {/* SECTION 8C: NOIDA LOCATION-WISE EXPERTISE */}
      <section className="border-t border-[#25231F]/10 bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#25231F]/12 pb-10">
            <EditorialReveal>
              <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#A18A6B]">
                07 · Noida &amp; NCR Local Presence
              </p>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-light text-[#25231F]">
                Location-Wise{" "}
                <span className="italic font-normal text-[#000000]">
                  Noida Expertise
                </span>
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <Link
                href="/locations"
                className="group inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.22em] text-[#25231F] transition-colors hover:text-[#A18A6B]"
              >
                <span>All Noida Corridors</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </EditorialReveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {NOIDA_LOCATIONS.map((loc, idx) => (
              <EditorialReveal key={loc.slug} delay={idx * 0.04}>
                <Link
                  href={`/locations/${loc.slug}`}
                  className="group flex h-full flex-col justify-between border border-[#25231F]/12 bg-[#F7F6F3] p-8 transition-colors duration-300 hover:border-[#A18A6B]"
                >
                  <div>
                    <div className="flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.22em] text-[#A18A6B]">
                      <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{loc.areaLabel}</span>
                    </div>
                    <p className="mt-2 font-sans text-[11px] tracking-[0.12em] text-[#000000]">
                      {loc.sectors}
                    </p>
                    <h3 className="mt-4 font-serif text-2xl font-light leading-snug text-[#25231F] transition-colors group-hover:text-[#A18A6B]">
                      {loc.headline}
                    </h3>
                    <p className="mt-3 font-sans text-sm font-light leading-relaxed text-[#000000]">
                      {loc.shortDesc}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F] group-hover:text-[#A18A6B]">
                    <span>View Area Guide</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </Link>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: TESTIMONIALS (Clearly marked sample placeholders) */}
      <section className="border-t border-[#25231F]/10 bg-[#F7F6F3] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mx-auto max-w-4xl text-center">
            <EditorialReveal>
              <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#A18A6B]">
                08 · Client Perspectives · Sample Placeholder Content
              </p>
            </EditorialReveal>

            <div className="mt-10 min-h-[210px] sm:min-h-[180px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialIdx}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <blockquote className="font-serif text-2xl sm:text-4xl font-light italic leading-[1.35] text-[#25231F]">
                    {activeTestimonial.quote}
                  </blockquote>
                  <div className="mt-8 space-y-1">
                    <p className="font-sans text-xs uppercase tracking-[0.22em] text-[#25231F]">
                      {activeTestimonial.attribution}
                    </p>
                    <p className="font-sans text-[11px] text-[#000000]">
                      {activeTestimonial.projectRef} — Illustrative sample text awaiting verified client reviews
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Previous sample perspective"
                onClick={() =>
                  setTestimonialIdx((prev) =>
                    prev === 0 ? SAMPLE_TESTIMONIALS.length - 1 : prev - 1
                  )
                }
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#25231F]/20 text-[#25231F] transition-colors hover:border-[#A18A6B] hover:bg-[#A18A6B] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <span className="font-sans text-xs tracking-[0.25em] text-[#000000]">
                0{testimonialIdx + 1} / 0{SAMPLE_TESTIMONIALS.length}
              </span>
              <button
                type="button"
                aria-label="Next sample perspective"
                onClick={() =>
                  setTestimonialIdx((prev) =>
                    (prev + 1) % SAMPLE_TESTIMONIALS.length
                  )
                }
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#25231F]/20 text-[#25231F] transition-colors hover:border-[#A18A6B] hover:bg-[#A18A6B] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: FINAL CTA */}
      <FinalCta />
    </div>
  );
}
