import type { Transition, Variants } from 'framer-motion';

export const MECHANICAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const MECHANICAL_TRANSITION: Transition = {
  duration: 0.5,
  ease: MECHANICAL_EASE,
};

export const REVEAL_VIEWPORT = {
  once: true,
  margin: '-48px',
} as const;

export const SECTION_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: MECHANICAL_TRANSITION,
  },
};

export const STAGGER_CONTAINER_VARIANTS: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const ITEM_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: MECHANICAL_EASE,
    },
  },
};
