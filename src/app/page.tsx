"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Cta } from "@/components/sections/cta";
import { ProductHighlight } from "@/components/sections/product-highlight";
import { BlogPreview } from "@/components/sections/blog-preview";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  const [heroVisible, setHeroVisible] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [servicesReady, setServicesReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHeroVisible(true);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const servicesVisible = heroVisible && heroReady;

  const mainContentVisible = useMemo(
    () => servicesVisible && servicesReady,
    [servicesReady, servicesVisible],
  );

  return (
    <main className="relative min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <Navbar className="opacity-100 translate-y-0" />
      </motion.div>

      {heroVisible ? (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Hero onReady={() => setHeroReady(true)} />
        </motion.div>
      ) : null}

      {servicesVisible ? (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Services onReady={() => setServicesReady(true)} />
        </motion.div>
      ) : null}

      <div
        className={
          mainContentVisible ? "opacity-100" : "opacity-0 pointer-events-none"
        }
      >
        <div className="[content-visibility:auto] [contain-intrinsic-size:1px_980px]">
          <Cta />
        </div>
        <div className="[content-visibility:auto] [contain-intrinsic-size:1px_920px]">
          <ProductHighlight />
        </div>
        <div className="[content-visibility:auto] [contain-intrinsic-size:1px_860px]">
          <BlogPreview />
        </div>
        <Footer />
      </div>
    </main>
  );
}
