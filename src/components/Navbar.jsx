"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, STUDIO_INFO } from "@/data/studioData";

export default function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState(null);
  const mobileOpen = openForPath === pathname;

  const isDarkHeroPage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const useLightText = isDarkHeroPage && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#F5F2EC]/95 backdrop-blur-md border-b border-[#25231F]/10 py-4"
            : isDarkHeroPage
            ? "bg-gradient-to-b from-[#24231F]/55 via-[#24231F]/20 to-transparent py-6"
            : "bg-[#F5F2EC]/90 backdrop-blur-md border-b border-[#25231F]/8 py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Studio Wordmark */}
          <Link
            href="/"
            aria-label="Nova High Interiors Home"
            className="group flex flex-col leading-none focus:outline-none"
          >
            <span
              className={`font-serif text-[22px] sm:text-[24px] font-normal tracking-[0.18em] transition-colors duration-300 ${
                useLightText ? "text-white" : "text-[#25231F]"
              }`}
            >
              NOVAHIGH
            </span>
            <span
              className={`mt-1 font-sans text-[9px] uppercase tracking-[0.34em] transition-colors duration-300 ${
                useLightText ? "text-white/75" : "text-[#77736B]"
              }`}
            >
              Interiors
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 xl:gap-10"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative font-sans text-[12px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                    useLightText
                      ? active
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                      : active
                      ? "text-[#25231F]"
                      : "text-[#77736B] hover:text-[#25231F]"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-[1px] transition-all duration-300 ${
                      useLightText ? "bg-white" : "bg-[#A18A6B]"
                    } ${active ? "w-full" : "w-0"}`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className={`hidden sm:inline-flex items-center gap-2 border px-5 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] transition-all duration-300 ${
                useLightText
                  ? "border-white/50 text-white hover:bg-white hover:text-[#24231F]"
                  : "border-[#25231F]/25 text-[#25231F] hover:border-[#25231F] hover:bg-[#25231F] hover:text-[#F5F2EC]"
              }`}
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>

            <button
              type="button"
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className={`inline-flex lg:hidden items-center justify-center p-2 transition-colors ${
                useLightText ? "text-white" : "text-[#25231F]"
              }`}
            >
              {mobileOpen ? (
                <X className="h-6 w-6" strokeWidth={1.25} />
              ) : (
                <Menu className="h-6 w-6" strokeWidth={1.25} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#24231F] px-8 pt-28 pb-12 text-[#F5F2EC] lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.45 }}
                  >
                    <Link
                      href={link.href}
                      className={`block font-serif text-4xl font-light tracking-tight transition-colors ${
                        active ? "italic text-[#A18A6B]" : "text-[#F5F2EC] hover:text-[#A18A6B]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-12 border-t border-white/15 pt-8 space-y-6">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 border border-[#A18A6B] bg-[#A18A6B]/10 px-6 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[#F5F2EC] transition-colors hover:bg-[#A18A6B] hover:text-[#24231F]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <div className="flex flex-col gap-1 text-xs text-[#EAE5DC]/70">
                <a href={`mailto:${STUDIO_INFO.email}`} className="hover:text-white">
                  {STUDIO_INFO.email}
                </a>
                <span>{STUDIO_INFO.address}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
