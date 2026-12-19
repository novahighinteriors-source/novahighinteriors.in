"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

export default function GalleryClient({ categories, initialCategory = "all" }) {
  const prefersReduced = useReducedMotion();
  const [activeCategoryId, setActiveCategoryId] = useState(
    categories.some((c) => c.id === initialCategory) ? initialCategory : "all"
  );
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [loadedSrcs, setLoadedSrcs] = useState({});

  const markLoaded = useCallback((src) => {
    setLoadedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  }, []);

  const totalPhotoCount = useMemo(
    () => categories.reduce((sum, cat) => sum + cat.images.length, 0),
    [categories]
  );

  const visiblePhotos = useMemo(() => {
    if (activeCategoryId === "all") {
      return categories.flatMap((cat) =>
        cat.images.map((src, idx) => ({
          id: `${cat.id}-${idx}`,
          categoryId: cat.id,
          categoryName: cat.name,
          subtitle: cat.subtitle,
          caption: `${cat.name} · Design ${String(idx + 1).padStart(2, "0")}`,
          src,
        }))
      );
    }

    const selected = categories.find((cat) => cat.id === activeCategoryId);
    if (!selected) return [];
    return selected.images.map((src, idx) => ({
      id: `${selected.id}-${idx}`,
      categoryId: selected.id,
      categoryName: selected.name,
      subtitle: selected.subtitle,
      caption: `${selected.name} · Design ${String(idx + 1).padStart(2, "0")}`,
      src,
    }));
  }, [categories, activeCategoryId]);

  const activeCategoryObj = useMemo(
    () => categories.find((c) => c.id === activeCategoryId) || null,
    [categories, activeCategoryId]
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const stepLightbox = useCallback(
    (delta) => {
      setLightboxIndex((prev) => {
        if (prev === null || visiblePhotos.length === 0) return null;
        return (prev + delta + visiblePhotos.length) % visiblePhotos.length;
      });
    },
    [visiblePhotos.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox, stepLightbox]);

  const handleSelectCategory = (id) => {
    setLightboxIndex(null);
    setActiveCategoryId(id);
  };

  const activePhoto =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Category Filter Tabs */}
        <div className="border-b border-[#25231F]/12 pb-6">
          <p className="mb-4 font-sans text-[10px] uppercase tracking-[0.26em] text-[#A18A6B]">
            Filter by Space &amp; Craft Category
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => handleSelectCategory("all")}
              className={`px-4 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] transition-colors ${
                activeCategoryId === "all"
                  ? "bg-[#24231F] text-white"
                  : "border border-[#25231F]/15 bg-[#F7F6F3] text-[#25231F] hover:border-[#A18A6B] hover:text-[#A18A6B]"
              }`}
            >
              All Spaces ({totalPhotoCount})
            </button>

            {categories.map((cat) => {
              const isActive = activeCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`px-4 py-2.5 font-sans text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? "bg-[#24231F] text-white"
                      : "border border-[#25231F]/15 bg-white text-[#25231F] hover:border-[#A18A6B] hover:text-[#A18A6B]"
                  }`}
                >
                  {cat.name} ({cat.images.length})
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Collection Header */}
        <div className="mt-10 mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-l-2 border-[#A18A6B] pl-5">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#A18A6B]">
              {activeCategoryObj
                ? `${activeCategoryObj.images.length} Curated Photographs`
                : `${categories.length} Categories · ${totalPhotoCount} Curated Photographs`}
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-light text-[#25231F]">
              {activeCategoryObj
                ? activeCategoryObj.name
                : "Complete Studio Visual Archive"}
            </h2>
            <p className="mt-1 font-sans text-sm font-light text-[#000000]">
              {activeCategoryObj
                ? activeCategoryObj.subtitle
                : "Browse every interior detail across kitchens, wardrobes, balconies, ceilings, doors, main gates, dining, and living spaces."}
            </p>
          </div>

          {activeCategoryObj && (
            <button
              type="button"
              onClick={() => handleSelectCategory("all")}
              className="self-start font-sans text-[11px] uppercase tracking-[0.2em] text-[#A18A6B] transition-colors hover:text-[#25231F]"
            >
              Show All Categories →
            </button>
          )}
        </div>

        {/* Editorial Responsive Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visiblePhotos.map((photo, idx) => {
            const isLoaded = Boolean(loadedSrcs[photo.src]);
            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min((idx % 12) * 0.03, 0.25),
                }}
                className="group relative aspect-[4/3] w-full overflow-hidden bg-[#F7F6F3] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A18A6B]"
              >
                {!isLoaded && (
                  <div
                    aria-hidden="true"
                    className="nh-skeleton absolute inset-0"
                  />
                )}
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  unoptimized
                  onLoad={() => markLoaded(photo.src)}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={`object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
                    isLoaded ? "opacity-100" : "opacity-0"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#24231F]/80 via-[#24231F]/10 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#25231F] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>

                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#EAE5DC]/90">
                    {photo.categoryName}
                  </p>
                  <p className="mt-1 font-serif text-lg font-light leading-snug">
                    {photo.caption}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#24231F]/95 p-4 sm:p-8"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery preview"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#A18A6B] hover:text-[#A18A6B]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepLightbox(-1);
              }}
              aria-label="Previous design photo"
              className="absolute left-3 sm:left-8 flex h-11 w-11 items-center justify-center border border-white/20 bg-[#24231F]/80 text-white transition-colors hover:border-[#A18A6B]"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <div
              className="relative w-full max-w-4xl overflow-hidden bg-[#1b1a17]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] max-h-[75vh] w-full">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-white/10 px-6 py-4 text-white">
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A18A6B]">
                    {activePhoto.categoryName} · {lightboxIndex + 1} /{" "}
                    {visiblePhotos.length}
                  </p>
                  <p className="mt-1 font-serif text-lg font-light">
                    {activePhoto.caption}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-white/25 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:border-[#A18A6B] hover:bg-[#A18A6B]"
                >
                  <span>Enquire About This Look</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepLightbox(1);
              }}
              aria-label="Next design photo"
              className="absolute right-3 sm:right-8 flex h-11 w-11 items-center justify-center border border-white/20 bg-[#24231F]/80 text-white transition-colors hover:border-[#A18A6B]"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
