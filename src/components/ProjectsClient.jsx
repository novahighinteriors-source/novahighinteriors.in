"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/studioData";
import { ParallaxImage } from "@/components/MotionPrimitives";

const FILTER_CATEGORIES = [
  "All Projects",
  "Residential",
  "Commercial",
  "Villas",
  "Apartments",
  "Hospitality",
];

export default function ProjectsClient() {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState("All Projects");

  const filteredProjects =
    selectedCategory === "All Projects"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section className="bg-[#F5F2EC] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-3 sm:gap-5 border-b border-[#25231F]/12 pb-8"
        >
          {FILTER_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 font-sans text-[11px] uppercase tracking-[0.22em] transition-all duration-300 ${
                  active
                    ? "bg-[#24231F] text-[#F5F2EC]"
                    : "border border-[#25231F]/15 bg-transparent text-[#77736B] hover:border-[#25231F] hover:text-[#25231F]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Filtered Portfolio Grid */}
        <motion.div
          layout={!prefersReduced}
          className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  data-cursor="view"
                  className="group block"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE5DC]">
                    <ParallaxImage
                      src={project.image}
                      alt={`${project.title} in ${project.location}`}
                      className="h-full w-full"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#25231F]/12 pb-6">
                    <div>
                      <div className="flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.22em] text-[#77736B]">
                        <span>{project.category}</span>
                        <span className="h-1 w-1 rounded-full bg-[#A18A6B]" />
                        <span>{project.location}</span>
                      </div>
                      <h2 className="mt-2 font-serif text-3xl font-light text-[#25231F] transition-colors group-hover:text-[#A18A6B]">
                        {project.title}
                      </h2>
                      <p className="mt-2 max-w-lg font-sans text-sm font-light leading-relaxed text-[#77736B]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="shrink-0 text-right pt-1">
                      <span className="font-sans text-xs tracking-[0.18em] text-[#77736B]">
                        {project.year}
                      </span>
                      <div className="mt-3 inline-flex items-center gap-1 font-sans text-[11px] uppercase tracking-[0.18em] text-[#25231F] group-hover:text-[#A18A6B]">
                        <span>Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
