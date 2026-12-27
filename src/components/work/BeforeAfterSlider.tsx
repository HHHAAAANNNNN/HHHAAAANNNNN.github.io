"use client";

import { useState } from "react";
import { workFeatureCopy } from "@/content/home";
import type { BeforeAfter } from "@/types";
import { asset } from "@/lib/asset";

/**
 * Comparison slider for a before/after pair.
 * The range input handles mouse, touch and keyboard input, and the visible
 * handle only follows the value, so there is a single source of truth.
 */
export default function BeforeAfterSlider({ pair }: { pair: BeforeAfter }) {
  const [position, setPosition] = useState(50);

  // The slider needs both images; incomplete pairs are not shown.
  if (!pair.beforeImage || !pair.afterImage) return null;

  return (
    <section
      aria-label={workFeatureCopy.beforeAfterLabel}
      className="container-page mt-12 sm:mt-16"
    >
      <div className="mx-auto max-w-[880px] border-t border-line pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="micro">{workFeatureCopy.beforeAfterLabel}</p>
          <p className="micro normal-case text-muted">
            {workFeatureCopy.beforeAfterHint}
          </p>
        </div>

        <figure className="mt-5">
          <div
            className="relative select-none overflow-hidden border border-line bg-surface touch-pan-y"
            style={{ touchAction: "pan-y" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(pair.afterImage)}
              alt={pair.afterAlt}
              draggable={false}
              decoding="async"
              className="block h-auto w-full"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(pair.beforeImage)}
                alt=""
                draggable={false}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            <span
              aria-hidden="true"
              className="micro pointer-events-none absolute top-3 left-3 border border-line bg-background/85 px-2.5 py-1 text-white normal-case backdrop-blur-sm"
            >
              {pair.beforeLabel}
            </span>
            <span
              aria-hidden="true"
              className="micro pointer-events-none absolute top-3 right-3 border border-line bg-background/85 px-2.5 py-1 text-white normal-case backdrop-blur-sm"
            >
              {pair.afterLabel}
            </span>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-px bg-white/85"
              style={{ left: `${position}%` }}
            >
              <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-white/70 bg-background/80 text-[10px] font-semibold tracking-[0.08em] text-white backdrop-blur-sm">
                ↔
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={position}
              onChange={(event) => setPosition(Number(event.target.value))}
              aria-label={workFeatureCopy.beforeAfterAriaLabel}
              aria-valuetext={`${position}% ${pair.beforeLabel}`}
              className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
            />
          </div>

          <figcaption className="micro mt-3 flex items-center justify-between gap-4 normal-case">
            <span>{pair.beforeLabel}</span>
            <span>{pair.afterLabel}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
