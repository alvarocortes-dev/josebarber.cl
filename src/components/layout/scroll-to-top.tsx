"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

/* ── Posición botón durante recorrido ── */
const BASE_BOTTOM_MOBILE = 72;
const BASE_BOTTOM_DESKTOP = 88;
/* ── Posición FINAL del botón fondo de página ── */
const FINAL_BOTTOM_MOBILE = 164;
const FINAL_BOTTOM_DESKTOP = 140;

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [bottomPx, setBottomPx] = useState(BASE_BOTTOM_MOBILE);
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > 300);

      if (!footerRef.current) {
        footerRef.current = document.querySelector("footer");
      }
      const footer = footerRef.current;
      if (!footer) return;

      const isDesktop = window.innerWidth >= 1024;
      const baseBottom = isDesktop ? BASE_BOTTOM_DESKTOP : BASE_BOTTOM_MOBILE;
      const footerTop = footer.getBoundingClientRect().top;
      const viewportH = window.innerHeight;

      // Cuántos px del footer son visibles
      const footerVisible = viewportH - footerTop;

      const finalBottom = isDesktop
        ? FINAL_BOTTOM_DESKTOP
        : FINAL_BOTTOM_MOBILE;
      const footerH = footer.offsetHeight;

      if (footerVisible > 0 && footerH > 0) {
        // Progreso de 0 a 1 según cuánto footer se ve
        const progress = Math.min(footerVisible / footerH, 1);
        // Interpola suavemente entre posición base y posición final
        setBottomPx(baseBottom + (finalBottom - baseBottom) * progress);
      } else {
        setBottomPx(baseBottom);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={scrollToTop}
          style={{ bottom: bottomPx }}
          className={cn(
            "fixed right-8 z-50 p-3",
            "bg-[var(--color-bg-dark)] text-white rounded-full shadow-lg border border-white/40",
            "hover:bg-[var(--color-accent)] transition-colors duration-300",
            "focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2",
          )}
          aria-label="Volver arriba"
        >
          <ArrowUp className="w-6 h-6" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
