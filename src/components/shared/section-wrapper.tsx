"use client";

import { motion, type HTMLMotionProps, useInView } from "framer-motion";
import { useRef } from "react";
import { fadeInUp } from "@/lib/motion";

interface SectionWrapperProps extends HTMLMotionProps<"section"> {
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export function SectionWrapper({
  children,
  id,
  className,
  ...props
}: SectionWrapperProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      id={id}
      initial="initial"
      animate={isInView ? "animate" : "initial"}
      variants={fadeInUp}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  );
}
