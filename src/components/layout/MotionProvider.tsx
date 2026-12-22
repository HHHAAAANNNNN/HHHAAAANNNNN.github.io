"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import SmoothScroll from "./SmoothScroll";

export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.85 }}
    >
      <SmoothScroll />
      {children}
    </MotionConfig>
  );
}
