"use client";

import type { ReactNode } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

type HeroMotionProps = {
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
  wordmark,
  taglineRow,
  metaGrid,
  scrollHint,
}: HeroMotionProps) {
  const shouldReduceMotion = useHydratedReducedMotion();
  const { scrollY } = useScroll();

  const smoothY = useSpring(scrollY, {
    stiffness: 140,
    damping: 30,
    mass: 0.3,
  });

  const stageScale = useTransform(smoothY, [0, 720], [1, 0.94]);
  const stageY = useTransform(smoothY, [0, 720], [0, -24]);
  const stageOpacity = useTransform(smoothY, [0, 620], [1, 0.08]);
  const wordmarkY = useTransform(smoothY, [0, 720], [0, -18]);
  const taglineY = useTransform(smoothY, [0, 720], [0, -8]);

  if (shouldReduceMotion) {
    return (
      <section className="relative flex min-h-[calc(100svh-72px)] flex-col justify-between overflow-x-clip py-3 sm:py-5">
        <div className="container-page flex flex-1 flex-col justify-between">
          {wordmark}
          <div>
            {taglineRow}
            {metaGrid}
            {scrollHint}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="sticky top-[72px] z-0 flex min-h-[calc(100svh-72px)] flex-col justify-between overflow-x-clip py-3 sm:py-5">
      <motion.div
        style={{ scale: stageScale, y: stageY, opacity: stageOpacity }}
        className="container-page flex flex-1 origin-top flex-col justify-between will-change-transform"
      >
        <motion.div style={{ y: wordmarkY }} className="my-auto will-change-transform">
          <motion.div
            initial={{ opacity: 0, y: 40, clipPath: "inset(-4% -4% 104% -4%)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(-4% -4% -4% -4%)" }}
            transition={{ duration: 1.0, delay: 0.06, ease: LUXURY_EASE }}
          >
            {wordmark}
          </motion.div>
        </motion.div>

        <div>
          <motion.div style={{ y: taglineY }} className="will-change-transform">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
            >
              {taglineRow}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: LUXURY_EASE }}
          >
            {metaGrid}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: LUXURY_EASE }}
          >
            {scrollHint}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
