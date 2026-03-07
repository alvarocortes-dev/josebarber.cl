"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/motion";
import React from "react";

const motionTagMap = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  h5: motion.h5,
  h6: motion.h6,
  p: motion.p,
  span: motion.span,
  div: motion.div,
} as const;

interface AnimatedTextProps {
  text: string;
  className?: string;
  tag?: keyof typeof motionTagMap;
}

export function AnimatedText({
  text,
  className,
  tag = "p",
}: AnimatedTextProps) {
  const Tag = motionTagMap[tag] ?? motion.p;

  return (
    <Tag
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      className={className}
    >
      {text}
    </Tag>
  );
}
