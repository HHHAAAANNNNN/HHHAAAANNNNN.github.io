"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

/**
 * Hairline scroll progress bar pinned to the bottom edge of the sticky header.
 */
export default function ScrollProgress() {
  const shouldReduceMotion = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute right-0 -bottom-px left-0 h-px origin-left bg-white/75"
      style={{ scaleX }}
    />
  );
}
