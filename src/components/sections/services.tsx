"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SERVICES } from "@/data/services";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/motion";
import { MediaColorToggle } from "@/components/shared/media-color-toggle";

interface ServicesProps {
  onReady?: () => void;
}

export function Services({ onReady }: ServicesProps) {
  const mid = Math.ceil(SERVICES.length / 2);
  const leftColumn = SERVICES.slice(0, mid);
  const rightColumn = SERVICES.slice(mid);
  const [iconReady, setIconReady] = useState(false);

  useEffect(() => {
    if (!iconReady) return;
    onReady?.();
  }, [iconReady, onReady]);

  return (
    <SectionWrapper id="servicios" className="py-16 lg:py-24 bg-[#EEE]">
      <div className="container-main">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-stretch"
        >
          <div className="flex flex-col items-center justify-center text-center gap-4">
            <MediaColorToggle className="w-16 h-16 overflow-hidden">
              <Image
                src="/trimmer.png"
                alt="Trimmer"
                width={72}
                height={72}
                className="w-16 h-16 object-contain grayscale transition-[filter] duration-800 lg:group-hover:grayscale-0 group-data-[mobile-color=true]:grayscale-0"
                onLoad={() => setIconReady(true)}
              />
            </MediaColorToggle>
            <h2 className="text-display-xl font-semibold tracking-tight">
              SERVICIOS
            </h2>
          </div>

          <div className="flex flex-col gap-12 lg:gap-16">
            {leftColumn.map((service) => (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                className="flex flex-col gap-4 items-center text-center lg:items-start lg:text-left"
              >
                <h3 className="text-2xl font-display font-bold tracking-wide">
                  {service.name}
                </h3>
                <p className="font-serif text-body-lg text-[var(--color-text)] leading-[1.35] max-w-md mx-auto lg:mx-0">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col gap-12 lg:gap-16">
            {rightColumn.map((service) => (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                className="flex flex-col gap-4 items-center text-center lg:items-start lg:text-left"
              >
                <h3 className="text-2xl font-display font-bold tracking-wide">
                  {service.name}
                </h3>
                <p className="font-serif text-body-lg text-[var(--color-text)] leading-[1.35] max-w-md mx-auto lg:mx-0">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 lg:mt-24 text-center max-w-3xl xl:max-w-none mx-auto px-4"
        >
          <p className="font-serif italic text-lg lg:text-xl text-[var(--color-text)]/80 xl:whitespace-nowrap">
            Cada servicio incluye asesoría profesional para encontrar el estilo
            que mejor se adapte a tu imagen.
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
