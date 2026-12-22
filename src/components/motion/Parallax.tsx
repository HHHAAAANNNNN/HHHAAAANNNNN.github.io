"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/** Isi bergeser lebih lambat dari bingkainya. Induk harus relative + overflow-hidden. */
export default function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={ref} className="absolute inset-0">
      <motion.div
        className="absolute inset-0"
        style={reduce ? undefined : { y, scale: 1.18 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
