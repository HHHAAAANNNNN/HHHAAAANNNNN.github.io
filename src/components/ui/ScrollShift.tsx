"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

type ScrollShiftProps = {
  children: ReactNode;
  className?: string;
  xFrom?: number;
  xTo?: number;
  yFrom?: number;
  yTo?: number;
  opacityFrom?: number;
  opacityTo?: number;
  offset?: ["start end" | "start start" | "center end", "end start" | "end center" | "center start"];
};

/**
 * Spring-smoothed continuous scroll-linked translation/opacity drift.
 * Pure GPU transforms (`x`, `y`, `opacity`) — keeps zero layout shift
 * and automatically disables under prefers-reduced-motion.
 */
export default function ScrollShift({
  children,
  className,
  xFrom = 0,
  xTo = 0,
  yFrom = 0,
  yTo = 0,
  opacityFrom,
  opacityTo,
  offset = ["start end", "end start"],
}: ScrollShiftProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const x = useTransform(smooth, [0, 1], [xFrom, xTo]);
  const y = useTransform(smooth, [0, 1], [yFrom, yTo]);
  const opacity = useTransform(
    smooth,
    [0, 1],
    [opacityFrom ?? 1, opacityTo ?? 1],
  );

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{
          x: xFrom !== 0 || xTo !== 0 ? x : undefined,
          y: yFrom !== 0 || yTo !== 0 ? y : undefined,
          opacity:
            opacityFrom !== undefined || opacityTo !== undefined
              ? opacity
              : undefined,
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
