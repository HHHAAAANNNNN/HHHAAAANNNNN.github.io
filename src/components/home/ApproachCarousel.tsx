"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "iconoir-react";
import { approach } from "@/content/approach";
import { approachCopy } from "@/content/home";
import { cn } from "@/lib/cn";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

const phases = approach.phases;
const ease = [0.22, 1, 0.36, 1] as const;

export default function ApproachCarousel() {
  const [active, setActive] = useState(0);
  const shouldReduceMotion = useHydratedReducedMotion();
  const phase = phases[active] ?? phases[0];

  if (!phase) return null;

  const goTo = (index: number) => {
    if (!phases.length) return;
    setActive((index + phases.length) % phases.length);
  };

  return (
    <div className="mt-10 border border-line bg-surface">
      <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
        <div className="flex flex-col justify-between gap-14 border-b border-line p-7 sm:p-9 lg:border-r lg:border-b-0 lg:p-12">
          <div className="flex items-start justify-between gap-4">
            <span className="text-[clamp(72px,9vw,128px)] leading-[0.78] font-semibold tracking-[-0.04em] text-white">
              {phase.number}
            </span>
            <span className="micro pt-2">
              {approachCopy.phaseWord} {active + 1} / {phases.length}
            </span>
          </div>

          <div
            className="flex items-center gap-3"
            role="group"
            aria-label={approachCopy.carouselAriaLabel}
          >
            {phases.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`${approachCopy.showPhaseLabel} ${item.number}: ${item.title}`}
                aria-pressed={index === active}
                className={cn(
                  "h-3 w-3 rounded-full border transition-all duration-300",
                  index === active
                    ? "scale-110 border-white bg-white"
                    : "border-white/40 bg-transparent hover:border-white",
                )}
              />
            ))}
          </div>
        </div>

        <div
          className="flex flex-col justify-between p-7 sm:p-9 lg:p-12"
          aria-live="polite"
        >
          <div>
            <ul className="flex flex-wrap gap-2">
              {phase.deliverables.map((deliverable) => (
                <li
                  key={deliverable}
                  className="micro border border-line px-3 py-1.5 text-white normal-case"
                >
                  {deliverable}
                </li>
              ))}
            </ul>

            {shouldReduceMotion ? (
              <div className="mt-10">
                <PhaseTitle title={phase.title} />
                <p className="body-copy mt-4">{phase.description}</p>
              </div>
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={phase.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease }}
                  className="mt-10"
                >
                  <PhaseTitle title={phase.title} />
                  <p className="body-copy mt-4">{phase.description}</p>
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-5">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              className="link-arrow link-arrow--back"
              aria-label={approachCopy.previousAria}
            >
              <ArrowLeft width={16} height={16} aria-hidden="true" />
              {approachCopy.previous}
            </button>
            <span className="micro hidden sm:inline">
              {approachCopy.footerNote}
            </span>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              className="link-arrow"
              aria-label={approachCopy.nextAria}
            >
              {approachCopy.next}
              <ArrowRight width={16} height={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhaseTitle({ title }: { title: string }) {
  return (
    <h3 className="max-w-[15ch] text-[clamp(30px,4.2vw,52px)] leading-[0.95] font-semibold tracking-[-0.025em] text-white">
      {title}
    </h3>
  );
}
