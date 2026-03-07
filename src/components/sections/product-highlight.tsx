"use client";

import { SectionWrapper } from "@/components/shared/section-wrapper";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const AMBASSADOR_IMAGES = [
  "/media/ambassador/1.png",
  "/media/ambassador/2.png",
  "/media/ambassador/3.jpeg",
  "/media/ambassador/4.jpeg",
];

export function ProductHighlight() {
  const [isActive, setIsActive] = useState(false);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    if (!isActive) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => {
        if (prev === 0 || prev >= AMBASSADOR_IMAGES.length - 1) {
          return 1;
        }
        return prev + 1;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isActive]);

  const handleMouseEnter = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setIsActive(true);
      setCurrentSlideIndex((prev) => (prev === 0 ? 1 : prev));
    }
  };

  const handleMouseLeave = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setIsActive(false);
      setCurrentSlideIndex(0);
    }
  };

  const handleClick = () => {
    if (window.matchMedia("(max-width: 1023px)").matches) {
      setIsActive((prev) => {
        const next = !prev;
        setCurrentSlideIndex(next ? 1 : 0);
        return next;
      });
    }
  };

  return (
    <SectionWrapper
      id="producto"
      className="py-24 lg:py-32 bg-[var(--color-accent)]"
    >
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Text Content */}
          <div className="order-1 lg:order-1 text-center lg:text-left">
            <h2 className="text-display-lg font-bold mb-2">
              EMBAJADOR BLACK RABBIT
            </h2>
            <p className="font-serif text-body-lg mb-8 leading-relaxed text-justify">
              La calidad de un gran corte también depende de los productos que
              lo acompañan. Por eso trabajamos con Black Rabbit, una marca
              chilena especializada en cuidado masculino, creada a partir de
              ingredientes naturales provenientes del sur de Chile.
            </p>
            <p className="font-serif text-body-lg mb-8 leading-relaxed text-justify">
              Sus productos están desarrollados para ofrecer resultados
              profesionales en el cuidado del cabello y la barba, combinando
              formulaciones de origen natural con altos estándares de calidad.
            </p>
            <p className="font-serif text-body-lg mb-8 leading-relaxed text-justify">
              Como barbero, es un orgullo representar a la marca como embajador
              de Black Rabbit, integrando sus productos en cada servicio para
              garantizar la mejor experiencia posible para nuestros clientes.
            </p>
          </div>

          {/* Image */}
          <div
            className="order-2 lg:order-2 relative w-full aspect-[8/5] overflow-hidden cursor-pointer group"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
          >
            <AnimatePresence mode="popLayout">
              <motion.span
                key={currentSlideIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 block h-full w-full"
              >
                <Image
                  src={AMBASSADOR_IMAGES[currentSlideIndex]}
                  alt="Embajador Black Rabbit"
                  fill
                  className={cn(
                    "object-cover transition-[filter] duration-800 grayscale-0",
                    currentSlideIndex === 0 ? "object-contain" : "",
                  )}
                />
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
