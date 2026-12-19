"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { DESIGN_CATEGORIES } from "@/data/studioData";
import { EditorialReveal } from "@/components/MotionPrimitives";

export default function DesignGallerySection() {
  const [activeCategoryId, setActiveCategoryId] = useState("all");
  const [lightboxState, setLightboxState] = useState(null); // { items, index }
  const [loadedSrcs, setLoadedSrcs] = useState({});

  const markLoaded = (src) => {
    setLoadedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const galleryItems = useMemo(() => {
    if (activeCategoryId === "all") {
      // Show curated cover images + secondary highlights across all 11 folders
      return DESIGN_CATEGORIES.map((category) => ({
        category: category.name,
        subtitle: category.subtitle,
        src: category.images[0],
        categoryId: category.id,
        count: category.images.length,
      }));
    }

    const selected = DESIGN_CATEGORIES.find(
      (cat) => cat.id === activeCategoryId
    );
    if (!selected) return [];

    return selected.images.map((src, idx) => ({
      category: selected.name,
      subtitle: `${selected.subtitle} · Design ${String(idx + 1).padStart(2, "0")}`,
      src,
      categoryId: selected.id,
      count: selected.images.length,
    }));
  }, [activeCategoryId]);

  const activeCategoryObj = useMemo(
    () => DESIGN_CATEGORIES.find((cat) => cat.id === activeCategoryId) || null,
    [activeCategoryId]
  );

  const openLightbox = (index) => {
    setLightboxState({ items: galleryItems, index });
  };

  const navigateLightbox = (direction) => {
    if (!lightboxState) return;
    const total = lightboxState.items.length;
    const nextIndex = (lightboxState.index + direction + total) % total;
    setLightboxState({ ...lightboxState, index: nextIndex });
  };

  return (
    <section
      id="design-gallery"
      className="bg-white py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-10">
          <EditorialReveal>
            <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#A18A6B]">
              06 · Curated Element Archive
            </p>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-light text-[#25231F]">
              Real Residence{" "}
              <span className="italic font-normal text-[#000000]">
                Design Gallery
              </span>
            </h2>
          </EditorialReveal>
          <EditorialReveal delay={0.1}>
            <div className="flex flex-col gap-4 md:items-end">
              <p className="max-w-md font-sans text-sm font-light leading-relaxed text-[#000000]">
                Explore executed kitchens, wardrobes, false ceilings, bed back
                walls, crockery units, dining tables, doors, main gates,
                balconies, and custom seating crafted by Nova High Interiors.
              </p>
              <Link
                href="/gallery"
                className="group inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.22em] text-[#25231F] transition-colors hover:text-[#A18A6B]"
              >
                <span>Explore Full Gallery</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </EditorialReveal>
        </div>

        {/* Category Filter Tabs across all 11 real photo folders */}
        <div className="mb-12 flex flex-wrap gap-2 border-b border-[#25231F]/10 pb-6">
          <button
            type="button"
            onClick={() => setActiveCategoryId("all")}
            className={`px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] transition-colors ${
              activeCategoryId === "all"
                ? "bg-[#24231F] text-white"
                : "border border-[#25231F]/15 bg-[#F7F6F3] text-[#25231F] hover:border-[#A18A6B] hover:text-[#A18A6B]"
            }`}
          >
            All Categories ({DESIGN_CATEGORIES.length})
          </button>

          {DESIGN_CATEGORIES.map((category) => {
            const isActive = activeCategoryId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategoryId(category.id)}
                className={`px-4 py-2 font-sans text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? "bg-[#24231F] text-white"
                    : "border border-[#25231F]/15 bg-white text-[#25231F] hover:border-[#A18A6B] hover:text-[#A18A6B]"
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        {activeCategoryObj && (
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-l-2 border-[#A18A6B] pl-4">
            <div>
              <h3 className="font-serif text-2xl font-normal text-[#25231F]">
                {activeCategoryObj.name}
              </h3>
              <p className="font-sans text-xs text-[#000000]">
                {activeCategoryObj.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveCategoryId("all")}
              className="self-start font-sans text-[11px] uppercase tracking-[0.2em] text-[#A18A6B] hover:text-[#25231F]"
            >
              View All 11 Categories →
            </button>
          </div>
        )}

        {/* Photo Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {galleryItems.map((item, idx) => {
            const isLoaded = Boolean(loadedSrcs[item.src]);
            return (
              <motion.div
                key={`${item.categoryId}-${item.src}-${idx}`}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
                className="group relative aspect-[4/3] w-full overflow-hidden bg-[#F7F6F3] cursor-pointer"
                onClick={() =>
                  activeCategoryId === "all"
                    ? setActiveCategoryId(item.categoryId)
                    : openLightbox(idx)
                }
              >
                {!isLoaded && (
                  <div
                    aria-hidden="true"
                    className="nh-skeleton absolute inset-0"
                  />
                )}
                <Image
                  src={item.src}
                  alt={`${item.category} — ${item.subtitle}`}
                  fill
                  unoptimized
                  onLoad={() => markLoaded(item.src)}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={`object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
                    isLoaded ? "opacity-100" : "opacity-0"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#24231F]/80 via-[#24231F]/15 to-transparent opacity-90 transition-opacity duration-300" />

              <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#25231F] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
              </div>

                <div className="bottom-0 left-0 right-0 p-5 text-white absolute">
                  <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#EAE5DC]/90">
                    {activeCategoryId === "all"
                      ? `${item.count} Designs`
                      : item.category}
                  </p>
                  <p className="mt-1 font-serif text-xl font-light leading-snug">
                    {activeCategoryId === "all" ? item.category : item.subtitle}
                  </p>
                  {activeCategoryId === "all" && (
                    <p className="mt-1.5 font-sans text-[10px] uppercase tracking-[0.18em] text-[#A18A6B]">
                      Explore Folder →
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Lightbox Modal for zoomed photo inspection */}
      <AnimatePresence>
        {lightboxState && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#24231F]/95 p-4 sm:p-8"
            onClick={() => setLightboxState(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxState(null)}
              aria-label="Close image preview"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center border border-white/20 text-white hover:border-[#A18A6B] hover:text-[#A18A6B]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-4 sm:left-8 flex h-11 w-11 items-center justify-center border border-white/20 bg-[#24231F]/70 text-white hover:border-[#A18A6B]"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <div
              className="relative max-h-[82vh] w-full max-w-4xl overflow-hidden bg-[#1b1a17]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={lightboxState.items[lightboxState.index].src}
                  alt={lightboxState.items[lightboxState.index].subtitle}
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4 text-white">
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A18A6B]">
                    {lightboxState.items[lightboxState.index].category}
                  </p>
                  <p className="mt-1 font-serif text-lg font-light">
                    {lightboxState.items[lightboxState.index].subtitle}
                  </p>
                </div>
                <span className="font-sans text-xs text-[#EAE5DC]/75">
                  {lightboxState.index + 1} / {lightboxState.items.length}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(1);
              }}
              aria-label="Next photo"
              className="absolute right-4 sm:right-8 flex h-11 w-11 items-center justify-center border border-white/20 bg-[#24231F]/70 text-white hover:border-[#A18A6B]"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
