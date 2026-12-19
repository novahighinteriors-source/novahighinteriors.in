"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import ConsultationPopup from "@/components/ConsultationPopup";

export default function ClientShell({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");
  const prefersReduced = useReducedMotion();
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    if (isAdminRoute || prefersReduced) return;
    const timer = setTimeout(() => setIntroDone(true), 650);
    return () => clearTimeout(timer);
  }, [isAdminRoute, prefersReduced]);

  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle architectural page-loading veil on public site */}
      <AnimatePresence>
        {!isAdminRoute && !introDone && !prefersReduced && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
            className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[#24231F]"
          >
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <p className="font-serif text-2xl sm:text-3xl tracking-[0.26em] text-[#F5F2EC] font-light">
                NOVAHIGH
              </p>
              <p className="mt-2 font-sans text-[9px] uppercase tracking-[0.4em] text-[#A18A6B]">
                Interiors
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isAdminRoute && <CustomCursor />}
      {!isAdminRoute && <Navbar />}
      <main className="min-h-screen">{children}</main>
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <ConsultationPopup />}
    </MotionConfig>
  );
}
