import { useState, useEffect } from "react";

export const SECTION_IDS = ["inicio", "servicios", "cta", "sucursal"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState<SectionId | "">("");

  useEffect(() => {
    const observed = new Set<SectionId>();
    const sections = new Map<SectionId, HTMLElement>();
    let frameId = 0;

    const computeActiveSection = () => {
      if (sections.size === 0) return;
      const probeY = Math.max(120, window.innerHeight * 0.38);
      let bestId: SectionId | null = null;
      let bestDistance = Number.POSITIVE_INFINITY;

      sections.forEach((element, id) => {
        const rect = element.getBoundingClientRect();
        const distance =
          probeY < rect.top
            ? rect.top - probeY
            : probeY > rect.bottom
              ? probeY - rect.bottom
              : 0;

        if (distance < bestDistance) {
          bestDistance = distance;
          bestId = id;
        }
      });

      if (bestId) {
        setActiveSection(bestId);
      }
    };

    const requestCompute = () => {
      if (frameId !== 0) return;
      frameId = requestAnimationFrame(() => {
        frameId = 0;
        computeActiveSection();
      });
    };

    const observeAvailableSections = () => {
      SECTION_IDS.forEach((id) => {
        const element = document.getElementById(id);
        if (!element || observed.has(id)) return;
        sections.set(id, element);
        observed.add(id);
      });
      requestCompute();
    };

    observeAvailableSections();
    window.addEventListener("scroll", requestCompute, { passive: true });
    window.addEventListener("resize", requestCompute);

    const mutationObserver = new MutationObserver(() => {
      observeAvailableSections();
    });
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.removeEventListener("scroll", requestCompute);
      window.removeEventListener("resize", requestCompute);
      mutationObserver.disconnect();
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return activeSection;
}
