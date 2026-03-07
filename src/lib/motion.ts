export const EASE_PREMIUM = [0.76, 0, 0.24, 1] as const;
export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;
export const EASE_BOUNCE = [0.34, 1.56, 0.64, 1] as const;

export const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: EASE_SMOOTH },
};

export const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.1 },
  },
};
