"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  number: string;
  label: string;
  tagline?: string;
  title: ReactNode;
  description?: string;
  className?: string;
  id?: string;
};

export default function SectionHeader({
  number,
  label,
  tagline,
  title,
  description,
  className,
  id,
}: SectionHeaderProps) {
  return (
    <header id={id} className={cn("scroll-mt-28", className)}>
      <div className="flex items-center justify-between gap-6 pb-4 border-b border-line">
        <p className="section-label flex items-center gap-3">
          <span className="text-white">{number}</span>
          <span aria-hidden="true">{"//"}</span>
          <span>{label}</span>
        </p>
        {tagline ? <p className="section-label text-right">{tagline}</p> : null}
      </div>
      <div
        className={cn(
          "mt-8 grid gap-6 md:gap-10",
          description ? "md:grid-cols-12 md:items-end" : "",
        )}
      >
        <motion.div
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.4 }}
          className={cn(
            "-my-[0.2em] overflow-hidden py-[0.2em] text-[clamp(44px,7vw,80px)]",
            description ? "md:col-span-7" : "",
          )}
        >
          <motion.h2
            className="h2-display text-balance"
            variants={{ hidden: { y: "130%" }, shown: { y: "0%" } }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {title}
          </motion.h2>
        </motion.div>
        {description ? (
          <p className="body-copy md:col-span-5">{description}</p>
        ) : null}
      </div>
    </header>
  );
}
