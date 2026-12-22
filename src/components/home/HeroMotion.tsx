"use client";

import type { ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

type HeroMotionProps = {
  microBar: ReactNode;
  wordmark: ReactNode;
  taglineRow: ReactNode;
  metaGrid: ReactNode;
  scrollHint: ReactNode;
};

/**
 * Pins the hero inside the viewport as a calm stage while the next section
 * glides smoothly upward over it like a curtain.
 */
export default function HeroMotion({
  microBar,
  wordmark,
  taglineRow,
  metaGrid,
  scrollHint,
}: HeroMotionProps) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const smoothY = useSpring(scrollY, {
    stiffness: 140,
    damping: 30,
    mass: 0.3,
  });

  const stageScale = useTransform(smoothY, [0, 760], [1, 0.92]);
  const stageY = useTransform(smoothY, [0, 760], [0, -28]);
  const stageOpacity = useTransform(smoothY, [0, 680], [1, 0.08]);
  const wordmarkY = useTransform(smoothY, [0, 760], [0, 34]);
  const taglineY = useTransform(smoothY, [0, 760], [0, 14]);

  if (shouldReduceMotion) {
    return (
      <section className="relative overflow-x-clip pt-6 sm:pt-10">
        <div className="container-page">
          {microBar}
          {wordmark}
          {taglineRow}
          {metaGrid}
          {scrollHint}
        </div>
      </section>
    );
  }

  return (
    <section className="sticky top-[72px] z-0 overflow-x-clip pt-6 sm:pt-10">
      <motion.div
        style={{ scale: stageScale, y: stageY, opacity: stageOpacity }}
        className="container-page origin-top will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          {microBar}
        </motion.div>

        <motion.div style={{ y: wordmarkY }} className="will-change-transform">
          <motion.div
            initial={{ opacity: 0, y: 48, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 1.05, delay: 0.06, ease: LUXURY_EASE }}
          >
            {wordmark}
          </motion.div>
        </motion.div>

        <motion.div style={{ y: taglineY }} className="will-change-transform">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22, ease: LUXURY_EASE }}
          >
            {taglineRow}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.34, ease: LUXURY_EASE }}
        >
          {metaGrid}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.46, ease: LUXURY_EASE }}
        >
          {scrollHint}
        </motion.div>
      </motion.div>
    </section>
  );
}
