"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";
import { cn } from "@/lib/cn";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  offset?: number;
  scaleFrom?: number;
  scaleTo?: number;
  clip?: boolean;
};

/**
 * Continuous scroll-linked parallax wrapper using GPU-composited transforms.
 * Wrap overflow-hidden media frames to add subtle editorial depth on scroll.
 */
export default function Parallax({
  children,
  className,
  innerClassName,
  offset = 36,
  scaleFrom = 1.08,
  scaleTo = 1.02,
  clip = true,
}: ParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 1], [scaleFrom, scaleTo]);

  if (shouldReduceMotion) {
    return (
      <div className={className}>
        <div className={cn("relative h-full w-full", innerClassName)}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn(clip ? "overflow-hidden" : "", className)}
    >
      <motion.div
        style={{ y, scale }}
        className={cn("relative h-full w-full will-change-transform", innerClassName)}
      >
        {children}
      </motion.div>
    </div>
  );
}
