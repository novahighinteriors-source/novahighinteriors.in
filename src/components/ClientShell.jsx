"use client";

import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import ConsultationPopup from "@/components/ConsultationPopup";

export default function ClientShell({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  return (
    <MotionConfig reducedMotion="user">
      {!isAdminRoute && <CustomCursor />}
      {!isAdminRoute && <Navbar />}
      <main className="min-h-screen">{children}</main>
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <ConsultationPopup />}
    </MotionConfig>
  );
}
