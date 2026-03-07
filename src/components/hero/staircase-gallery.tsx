"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { GallerySlide } from "@/types/gallery";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { GalleryDots } from "./gallery-dots";
import { BookingModal } from "@/components/features/booking-modal";
import { MediaColorToggle } from "@/components/shared/media-color-toggle";

interface StaircaseGalleryProps {
  slides: GallerySlide[];
  autoplayInterval?: number;
  onInitialMediaReady?: () => void;
}

export function StaircaseGallery({
  slides,
  autoplayInterval = 6000,
  onInitialMediaReady,
}: StaircaseGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [leftReady, setLeftReady] = useState(false);
  const [rightReady, setRightReady] = useState(false);
  const readyNotified = useRef(false);
  const hydrated = useMediaQuery("(min-width: 0px)");
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  useEffect(() => {
    if (autoplayInterval === 0) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, autoplayInterval);
    return () => clearInterval(timer);
  }, [autoplayInterval, slides.length]);

  useEffect(() => {
    if (!hydrated || readyNotified.current) return;
    if (isDesktop && leftReady && rightReady) {
      readyNotified.current = true;
      onInitialMediaReady?.();
      return;
    }
    if (!isDesktop && leftReady) {
      readyNotified.current = true;
      onInitialMediaReady?.();
    }
  }, [hydrated, isDesktop, leftReady, onInitialMediaReady, rightReady]);

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const currentSlide = slides[currentIndex];

  const leftVariants = {
    enter: (dir: number) => ({ y: dir * 100 + "%" }),
    center: { y: "0%" },
    exit: (dir: number) => ({ y: dir * -100 + "%" }),
  };

  const rightVariants = {
    enter: (dir: number) => ({ y: dir * -100 + "%" }),
    center: { y: "0%" },
    exit: (dir: number) => ({ y: dir * 100 + "%" }),
  };

  const transition = {
    y: {
      type: "tween" as const,
      duration: 0.8,
      ease: [0.76, 0, 0.24, 1] as const,
    },
  };

  if (!hydrated) {
    return (
      <div className="w-full container-main min-h-[780px] grid grid-cols-1 lg:grid-cols-2 items-center">
        <div className="w-full h-[620px] border border-[var(--color-border)] bg-[var(--color-bg)]" />
        <div className="hidden lg:block w-full h-[620px]" />
      </div>
    );
  }

  if (!isDesktop) {
    return (
      <div className="relative w-full min-h-[calc(100svh-5rem)] overflow-hidden bg-[var(--color-bg)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex flex-col"
          >
            <MediaColorToggle className="relative w-full flex-1 overflow-hidden">
              <Image
                src={currentSlide.leftImage.src}
                alt={currentSlide.leftImage.alt}
                fill
                className="object-cover grayscale transition-[filter] duration-800 lg:group-hover:grayscale-0 group-data-[mobile-color=true]:grayscale-0"
                priority={currentIndex === 0}
                onLoad={() => {
                  if (currentIndex === 0) {
                    setLeftReady(true);
                  }
                }}
              />
              <div className="absolute inset-0 bg-black/10" />
            </MediaColorToggle>
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-x-0 bottom-24 px-6 flex flex-col items-center text-center gap-8 z-10">
          <h1 className="text-5xl font-display font-bold text-[var(--color-accent)] leading-none">
            JOSÉ
            <span className="block">BOSCÁN</span>
          </h1>
          <BookingModal
            trigger={
              <button className="bg-[var(--color-bg)] text-[var(--color-text)] font-display uppercase text-sm px-7 py-3 tracking-wide border border-[var(--color-border)]">
                Agenda aquí
              </button>
            }
          />
        </div>

        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={cn(
                "w-2 h-2 rounded-full transition-colors",
                idx === currentIndex
                  ? "bg-[var(--color-accent)]"
                  : "bg-gray-300",
              )}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full container-main min-h-[780px] grid grid-cols-2 items-center">
      <div className="relative w-full h-[620px] overflow-hidden border border-[var(--color-border)]">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={leftVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={transition}
            className="absolute inset-0"
          >
            <MediaColorToggle className="relative h-full w-full overflow-hidden">
              <Image
                src={currentSlide.leftImage.src}
                alt={currentSlide.leftImage.alt}
                fill
                className="object-cover object-center grayscale transition-[filter] duration-800 lg:group-hover:grayscale-0 group-data-[mobile-color=true]:grayscale-0"
                priority={currentIndex === 0}
                onLoad={() => {
                  if (currentIndex === 0) {
                    setLeftReady(true);
                  }
                }}
              />
            </MediaColorToggle>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative w-full h-[620px] flex items-end justify-center">
        <div className="absolute inset-x-0 top-0 h-1/2 flex items-center justify-center z-10 pointer-events-none">
          <h1 className="w-[332px] text-[7.5rem] leading-none font-display font-semi-bold tracking-tight text-[var(--color-accent)] text-left whitespace-nowrap">
            JOSÉ
            <span className="block">BOSCÁN</span>
          </h1>
        </div>
        <div className="flex flex-col items-center">
          <div className="relative w-[332px] h-[332px] overflow-hidden border border-[var(--color-border)]">
            <AnimatePresence
              initial={false}
              custom={direction}
              mode="popLayout"
            >
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={rightVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={transition}
                className="absolute inset-0"
              >
                <MediaColorToggle className="relative h-full w-full overflow-hidden">
                  <Image
                    src={currentSlide.rightImage.src}
                    alt={currentSlide.rightImage.alt}
                    fill
                    className="object-cover object-top grayscale transition-[filter] duration-800 lg:group-hover:grayscale-0 group-data-[mobile-color=true]:grayscale-0"
                    priority={currentIndex === 0}
                    onLoad={() => {
                      if (currentIndex === 0) {
                        setRightReady(true);
                      }
                    }}
                  />
                </MediaColorToggle>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4">
        <GalleryDots
          count={slides.length}
          current={currentIndex}
          onChange={handleDotClick}
        />
      </div>
    </div>
  );
}
