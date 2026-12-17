"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export default function CustomCursor() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const prefersReduced = useReducedMotion();
  const [cursorMode, setCursorMode] = useState("default");
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 360, damping: 30, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 360, damping: 30, mass: 0.5 });

  useEffect(() => {
    if (isAdmin || prefersReduced || typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (target && typeof target.closest === "function") {
        if (target.closest("[data-cursor='view']")) {
          setCursorMode("view");
        } else if (target.closest("a, button, input, select, textarea")) {
          setCursorMode("interactive");
        } else {
          setCursorMode("default");
        }
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [isAdmin, prefersReduced, mouseX, mouseY]);

  if (isAdmin || prefersReduced || !visible) return null;

  const isView = cursorMode === "view";
  const isInteractive = cursorMode === "interactive";

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden md:flex items-center justify-center rounded-full"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        opacity: visible ? 1 : 0,
        width: isView ? 76 : isInteractive ? 36 : 14,
        height: isView ? 76 : isInteractive ? 36 : 14,
        backgroundColor: isView
          ? "rgba(36, 35, 31, 0.88)"
          : isInteractive
          ? "rgba(161, 138, 107, 0.16)"
          : "rgba(161, 138, 107, 0.45)",
        borderWidth: isView || isInteractive ? 1 : 0,
        borderColor: isView
          ? "rgba(245, 242, 236, 0.4)"
          : "rgba(161, 138, 107, 0.7)",
      }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      {isView && (
        <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#F5F2EC]">
          View
        </span>
      )}
    </motion.div>
  );
}
