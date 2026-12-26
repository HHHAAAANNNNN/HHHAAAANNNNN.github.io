"use client";

import { motion } from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

type SkillBarProps = {
  name: string;
  proficiency: number;
  ariaSuffix: string;
  delay?: number;
};

/**
 * Animated hairline proficiency bar that draws from left to right on scroll.
 */
export default function SkillBar({
  name,
  proficiency,
  ariaSuffix,
  delay = 0,
}: SkillBarProps) {
  const shouldReduceMotion = useHydratedReducedMotion();

  return (
    <div
      className="sm:col-span-6"
      role="progressbar"
      aria-label={`${name} ${ariaSuffix}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={proficiency}
    >
      <div className="h-[2px] w-full overflow-hidden bg-white/15">
        {shouldReduceMotion ? (
          <div className="h-full bg-white" style={{ width: `${proficiency}%` }} />
        ) : (
          <motion.div
            className="h-full origin-left bg-white will-change-transform"
            style={{ width: `${proficiency}%` }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: "some", margin: "0px 0px -6% 0px" }}
            transition={{
              duration: 1.05,
              delay,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        )}
      </div>
    </div>
  );
}
