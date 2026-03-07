"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GalleryDotsProps {
  count: number;
  current: number;
  onChange: (index: number) => void;
}

export function GalleryDots({ count, current, onChange }: GalleryDotsProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, idx) => (
        <button
          key={idx}
          onClick={() => onChange(idx)}
          className="group relative flex items-center justify-center w-4 h-4"
          aria-label={`Go to slide ${idx + 1}`}
          aria-current={current === idx}
        >
          <motion.div
            className={cn(
              "w-2 h-2 rounded-full transition-colors duration-300",
              current === idx ? "bg-[var(--color-accent)]" : "bg-gray-300 group-hover:bg-gray-400"
            )}
            animate={{
              scale: current === idx ? 1.5 : 1,
            }}
          />
        </button>
      ))}
    </>
  );
}
