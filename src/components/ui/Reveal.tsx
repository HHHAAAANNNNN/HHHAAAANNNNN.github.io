"use client";

import type { ReactNode } from "react";
import { motion, type TargetAndTransition } from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

export type RevealVariant = "fade-up" | "clip" | "scale" | "line";

type RevealProps = {
  children?: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  variant?: RevealVariant;
  distance?: number;
};

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

function getStates(
  variant: RevealVariant,
  distance: number,
): { initial: TargetAndTransition; visible: TargetAndTransition } {
  switch (variant) {
    case "clip":
      return {
        initial: {
          opacity: 0,
          y: Math.min(distance, 28),
          clipPath: "inset(-4% -4% 104% -4%)",
        },
        visible: {
          opacity: 1,
          y: 0,
          clipPath: "inset(-4% -4% -4% -4%)",
        },
      };
    case "scale":
      return {
        initial: { opacity: 0, scale: 1.045, y: 18 },
        visible: { opacity: 1, scale: 1, y: 0 },
      };
    case "line":
      return {
        initial: { scaleX: 0, originX: 0 },
        visible: { scaleX: 1, originX: 0 },
      };
    case "fade-up":
    default:
      return {
        initial: { opacity: 0, y: distance },
        visible: { opacity: 1, y: 0 },
      };
  }
}

/**
 * Editorial scroll reveal with expo-out settle curve and `amount: "some"`
 * so tall sections never stall offscreen. Respects prefers-reduced-motion.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.85,
  variant = "fade-up",
  distance = 32,
}: RevealProps) {
  const shouldReduceMotion = useHydratedReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const { initial, visible } = getStates(variant, distance);

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={visible}
      viewport={{ once: true, amount: "some", margin: "0px 0px -8% 0px" }}
      transition={{
        duration: variant === "line" ? Math.max(duration, 0.95) : duration,
        delay,
        ease: LUXURY_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
