"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import SmoothScroll from "./SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";

export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.85 }}
    >
      <SmoothScroll />
      <CustomCursor />
      {children}
    </MotionConfig>
  );
}
