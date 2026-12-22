"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  Eye,
  Xmark,
} from "iconoir-react";
import { aboutCopy } from "@/content/home";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

const sheetVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 72 : -72,
    rotateY: direction > 0 ? 18 : -18,
    scale: 0.96,
  }),
  center: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -72 : 72,
    rotateY: direction > 0 ? -18 : 18,
    scale: 0.96,
  }),
};

/**
 * Interactive dark-editorial resume preview modal with sheet-style page turning.
 * Renders pre-rendered high-DPI page sheets with Download & Open PDF actions.
 */
export default function ResumePreview() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const shouldReduceMotion = useReducedMotion();

  const pages = site.resumePages;
  const total = pages.length;

  const close = useCallback(() => setOpen(false), []);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (nextIndex === active || nextIndex < 0 || nextIndex >= total) return;
      setDirection(nextIndex > active ? 1 : -1);
      setActive(nextIndex);
    },
    [active, total],
  );

  const prev = useCallback(() => goTo(active - 1), [active, goTo]);
  const next = useCallback(() => goTo(active + 1), [active, goTo]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "clip";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close, next, prev]);

  const resumeHref = asset(site.resumeUrl);

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => {
            setActive(0);
            setDirection(1);
            setOpen(true);
          }}
          className="btn-pill btn-pill--solid"
        >
          {aboutCopy.resumePreviewLabel}
          <Eye width={16} height={16} aria-hidden="true" />
        </button>

        <a
          href={resumeHref}
          download={site.resumeFilename}
          className="btn-pill"
        >
          {aboutCopy.resumeDownloadLabel}
          <Download width={16} height={16} aria-hidden="true" />
        </a>
      </div>

      {open && typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              <motion.div
                key="resume-backdrop"
                role="dialog"
                aria-modal="true"
                aria-label={`${aboutCopy.resumeModalTitle} — ${site.name}`}
                data-lenis-prevent
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: LUXURY_EASE }}
                onClick={close}
                className="fixed inset-0 z-[90] flex flex-col bg-black/92 backdrop-blur-md"
              >
                {/* Top bar */}
                <div
                  onClick={(event) => event.stopPropagation()}
                  className="flex items-center justify-between gap-4 border-b border-line bg-background/90 px-5 py-4 sm:px-8"
                >
                  <div className="min-w-0">
                    <p className="micro flex items-center gap-2.5">
                      <span className="text-white">
                        {aboutCopy.resumeModalTitle}
                      </span>
                      <span aria-hidden="true">{"//"}</span>
                      <span className="tabular-nums">
                        {aboutCopy.resumeSheetWord}{" "}
                        {String(active + 1).padStart(2, "0")} /{" "}
                        {String(total).padStart(2, "0")}
                      </span>
                    </p>
                    <p className="mt-1 truncate text-[13px] text-muted">
                      {site.name} — {site.role}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <a
                      href={resumeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-pill btn-pill--compact hidden sm:inline-flex"
                    >
                      {aboutCopy.resumeOpenLabel}
                      <ArrowUpRight width={14} height={14} aria-hidden="true" />
                    </a>
                    <a
                      href={resumeHref}
                      download={site.resumeFilename}
                      className="btn-pill btn-pill--compact btn-pill--solid hidden sm:inline-flex"
                    >
                      {aboutCopy.resumeDownloadLabel}
                      <Download width={14} height={14} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={close}
                      aria-label={aboutCopy.resumeCloseLabel}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                    >
                      <Xmark width={18} height={18} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Sheet stage */}
                <div
                  data-lenis-prevent
                  onClick={(event) => event.stopPropagation()}
                  className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8"
                  style={{ perspective: "1800px" }}
                >
                  <div className="relative mx-auto w-full max-w-[680px]">
                    {/* Stacked paper deck behind active sheet */}
                    {total > 1 ? (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 border border-line bg-surface/80 sm:translate-x-3.5 sm:translate-y-3.5"
                      />
                    ) : null}

                    <div className="relative overflow-hidden border border-line bg-white">
                      {shouldReduceMotion ? (
                        <div className="relative aspect-[2400/3106] w-full bg-white">
                          <Image
                            src={asset(pages[active])}
                            alt={`${site.name} resume — ${aboutCopy.resumeSheetWord} ${active + 1} of ${total}`}
                            fill
                            priority
                            sizes="(max-width: 768px) 95vw, 680px"
                            className="object-contain"
                          />
                        </div>
                      ) : (
                        <AnimatePresence
                          mode="wait"
                          custom={direction}
                          initial={false}
                        >
                          <motion.div
                            key={pages[active]}
                            custom={direction}
                            variants={sheetVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                              duration: 0.42,
                              ease: LUXURY_EASE,
                            }}
                            style={{ transformOrigin: "center center" }}
                            className="relative aspect-[2400/3106] w-full bg-white will-change-transform"
                          >
                            <Image
                              src={asset(pages[active])}
                              alt={`${site.name} resume — ${aboutCopy.resumeSheetWord} ${active + 1} of ${total}`}
                              fill
                              priority
                              sizes="(max-width: 768px) 95vw, 680px"
                              className="object-contain"
                            />
                          </motion.div>
                        </AnimatePresence>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bottom leaflet navigation */}
                <div
                  onClick={(event) => event.stopPropagation()}
                  className="flex flex-wrap items-center justify-between gap-4 border-t border-line bg-background/95 px-5 py-4 sm:px-8"
                >
                  <button
                    type="button"
                    onClick={prev}
                    disabled={active === 0}
                    className="link-arrow link-arrow--back disabled:cursor-not-allowed disabled:opacity-35"
                    aria-label={aboutCopy.resumePrevLabel}
                  >
                    <ArrowLeft width={16} height={16} aria-hidden="true" />
                    <span className="hidden sm:inline">
                      {aboutCopy.resumePrevLabel}
                    </span>
                    <span className="sm:hidden">Prev</span>
                  </button>

                  <div className="flex flex-col items-center gap-1.5">
                    <div
                      className="flex items-center gap-2"
                      role="tablist"
                      aria-label={aboutCopy.resumeModalTitle}
                    >
                      {pages.map((page, index) => (
                        <button
                          key={page}
                          type="button"
                          role="tab"
                          aria-selected={index === active}
                          aria-label={`${aboutCopy.resumeSheetWord} ${index + 1}`}
                          onClick={() => goTo(index)}
                          className={cn(
                            "micro flex h-8 min-w-8 items-center justify-center border px-2.5 transition-colors tabular-nums",
                            index === active
                              ? "border-white bg-white text-black"
                              : "border-line text-muted hover:border-white hover:text-white",
                          )}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </button>
                      ))}
                    </div>
                    <p className="micro hidden text-[10px] tracking-[0.04em] normal-case sm:block">
                      {aboutCopy.resumeHint}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={next}
                    disabled={active === total - 1}
                    className="link-arrow disabled:cursor-not-allowed disabled:opacity-35"
                    aria-label={aboutCopy.resumeNextLabel}
                  >
                    <span className="hidden sm:inline">
                      {aboutCopy.resumeNextLabel}
                    </span>
                    <span className="sm:hidden">Next</span>
                    <ArrowRight width={16} height={16} aria-hidden="true" />
                  </button>
                </div>

                {/* Mobile quick actions */}
                <div
                  onClick={(event) => event.stopPropagation()}
                  className="flex items-center justify-center gap-3 border-t border-line bg-background px-5 py-3 sm:hidden"
                >
                  <a
                    href={resumeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill btn-pill--compact"
                  >
                    {aboutCopy.resumeOpenLabel}
                    <ArrowUpRight width={14} height={14} aria-hidden="true" />
                  </a>
                  <a
                    href={resumeHref}
                    download={site.resumeFilename}
                    className="btn-pill btn-pill--compact btn-pill--solid"
                  >
                    {aboutCopy.resumeDownloadLabel}
                    <Download width={14} height={14} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
