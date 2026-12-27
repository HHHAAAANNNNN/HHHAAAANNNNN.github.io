"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";
import { ArrowUpRight, Download, Eye, Xmark } from "iconoir-react";
import Parallax from "@/components/ui/Parallax";
import Reveal from "@/components/ui/Reveal";
import ScrollShift from "@/components/ui/ScrollShift";
import ResumeLeaflet from "./ResumeLeaflet";
import { about } from "@/content/about";
import { aboutCopy } from "@/content/home";
import { resumeOptions, site } from "@/content/site";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";
import { scrollToElement } from "@/lib/smoothScroll";
import type { PdfPreview } from "@/lib/pdfPreview";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;
const SCROLL_CLOSE_THRESHOLD = 110;
const NAV_GAP = 12;

type AboutStageProps = {
  statementHtml: string;
  paragraphsHtml: readonly string[];
};

type PdfPreviewState =
  | { status: "idle" }
  | { status: "loading" }
  | ({ status: "ready" } & PdfPreview)
  | { status: "error" };

/**
 * Interactive About stage:
 * - Closed: editorial portrait (sticky) + full-scale "Who Am I" copy.
 * - Open: force-aligns the viewport cleanly to frame the Who Am I stage
 *   right beneath the sticky nav + opens the 3D double-sided CV leaflet viewer.
 * - Deliberately scrolling up or down closes the preview back into the portrait.
 */
export default function AboutStage({
  statementHtml,
  paragraphsHtml,
}: AboutStageProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [resumeIndex, setResumeIndex] = useState(0);
  const [pdfPreview, setPdfPreview] = useState<PdfPreviewState>({
    status: "idle",
  });
  const shouldReduceMotion = useHydratedReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const previewOpenRef = useRef(false);
  const openedScrollYRef = useRef<number | null>(null);
  const armedRef = useRef(false);
  const alignSeqRef = useRef(0);
  const armTimerRef = useRef<number | null>(null);
  const pdfRequestRef = useRef(0);
  const pdfInFlightRef = useRef(false);
  const pdfCacheRef = useRef(new Map<string, PdfPreview>());

  // `resumeUrl` stays the main CV; the optional picker adds variants. Legacy
  // preview images remain a fallback for the main CV only.
  const selectedResume =
    resumeOptions[Math.min(resumeIndex, Math.max(0, resumeOptions.length - 1))];
  const legacyPages = site.resumePages;
  const hasResume = Boolean(selectedResume?.url);
  const hasPreview = hasResume;
  const resumeHref = hasResume ? asset(selectedResume.url) : "";
  const resumeDownloadName = selectedResume?.filename || site.resumeFilename;
  const showResumePicker = resumeOptions.length > 1;

  const readyPdf = pdfPreview.status === "ready" ? pdfPreview : null;
  const usingLegacyFallback =
    pdfPreview.status === "error" &&
    selectedResume?.id === "primary" &&
    legacyPages.length > 0;
  const previewPages: readonly string[] = readyPdf
    ? readyPdf.pages
    : usingLegacyFallback
      ? legacyPages
      : [];
  const previewAspect = readyPdf ? readyPdf.aspect : undefined;
  const previewStatus: "loading" | "ready" | "error" =
    readyPdf || usingLegacyFallback
      ? "ready"
      : pdfPreview.status === "error"
        ? "error"
        : "loading";
  const total = previewPages.length;

  const startPdfPreview = useCallback(() => {
    if (!resumeHref) {
      setPdfPreview({ status: "error" });
      return;
    }

    const cached = pdfCacheRef.current.get(resumeHref);
    if (cached) {
      setPdfPreview({ status: "ready", ...cached });
      return;
    }
    if (pdfInFlightRef.current) {
      setPdfPreview({ status: "loading" });
      return;
    }

    const requestId = pdfRequestRef.current + 1;
    pdfRequestRef.current = requestId;
    pdfInFlightRef.current = true;
    setPdfPreview({ status: "loading" });

    // Lazy-load the renderer only after the visitor opens the CV preview.
    void import("@/lib/pdfPreview")
      .then(({ loadPdfPreview }) => loadPdfPreview(resumeHref))
      .then((preview) => {
        if (pdfRequestRef.current !== requestId) return;
        pdfCacheRef.current.set(resumeHref, preview);
        pdfInFlightRef.current = false;
        setPdfPreview({ status: "ready", ...preview });
      })
      .catch(() => {
        if (pdfRequestRef.current !== requestId) return;
        pdfInFlightRef.current = false;
        setPdfPreview({ status: "error" });
      });
  }, [resumeHref]);

  // Switching CV resets the rendered pages and refreshes the open preview.
  const selectResume = useCallback(
    (nextIndex: number) => {
      if (nextIndex === resumeIndex || !resumeOptions[nextIndex]) return;
      pdfRequestRef.current += 1;
      pdfInFlightRef.current = false;
      setResumeIndex(nextIndex);
      setActive(0);
      setPdfPreview({ status: "idle" });
      if (previewOpenRef.current) startPdfPreview();
    },
    [resumeIndex, startPdfPreview],
  );

  const clearArmTimer = useCallback(() => {
    if (armTimerRef.current !== null) {
      window.clearTimeout(armTimerRef.current);
      armTimerRef.current = null;
    }
  }, []);

  const closePreview = useCallback(() => {
    alignSeqRef.current += 1;
    clearArmTimer();
    previewOpenRef.current = false;
    armedRef.current = false;
    openedScrollYRef.current = null;
    setPreviewOpen(false);
  }, [clearArmTimer]);

  const scheduleArm = useCallback(
    (seq: number) => {
      clearArmTimer();
      armTimerRef.current = window.setTimeout(() => {
        if (seq !== alignSeqRef.current || !previewOpenRef.current) return;
        openedScrollYRef.current = window.scrollY;
        armedRef.current = true;
      }, 140);
    },
    [clearArmTimer],
  );

  const alignToWhoAmI = useCallback(
    (seq: number) => {
      const target = stageRef.current;
      if (!target || seq !== alignSeqRef.current || !previewOpenRef.current) {
        return;
      }

      const navHeight =
        document.querySelector("header")?.getBoundingClientRect().height ?? 72;
      const clearance = Math.round(navHeight + NAV_GAP);

      scrollToElement(target, {
        offset: -clearance,
        duration: 0.65,
        lock: true,
        immediate: Boolean(shouldReduceMotion),
        onComplete: () => {
          if (seq !== alignSeqRef.current || !previewOpenRef.current) return;

          // If layout above Who Am I shifted mid-scroll, apply one crisp correction.
          const drift = Math.abs(
            target.getBoundingClientRect().top - clearance,
          );
          if (drift > 10 && !shouldReduceMotion) {
            scrollToElement(target, {
              offset: -clearance,
              duration: 0.25,
              lock: true,
              onComplete: () => scheduleArm(seq),
            });
            return;
          }

          scheduleArm(seq);
        },
      });
    },
    [shouldReduceMotion, scheduleArm],
  );

  const openPreview = useCallback(() => {
    const seq = alignSeqRef.current + 1;
    alignSeqRef.current = seq;
    clearArmTimer();
    armedRef.current = false;
    openedScrollYRef.current = null;
    previewOpenRef.current = true;

    setActive(0);
    setPreviewOpen(true);
    startPdfPreview();

    // Wait a frame for React to commit the preview layout, then force-scroll.
    window.requestAnimationFrame(() => {
      alignToWhoAmI(seq);
    });
  }, [alignToWhoAmI, clearArmTimer, startPdfPreview]);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (nextIndex === active || nextIndex < 0 || nextIndex >= total) return;
      setActive(nextIndex);
    },
    [active, total],
  );

  const prev = useCallback(() => goTo(active - 1), [active, goTo]);
  const next = useCallback(() => goTo(active + 1), [active, goTo]);

  useEffect(() => {
    if (!previewOpen) return;

    const seq = alignSeqRef.current;

    // Fallback in case the browser tab was backgrounded during scroll animation.
    const fallbackArm = window.setTimeout(() => {
      if (
        seq === alignSeqRef.current &&
        previewOpenRef.current &&
        !armedRef.current
      ) {
        openedScrollYRef.current = window.scrollY;
        armedRef.current = true;
      }
    }, 1250);

    const onScroll = () => {
      if (!armedRef.current || openedScrollYRef.current === null) return;
      const delta = Math.abs(window.scrollY - openedScrollYRef.current);
      if (delta > SCROLL_CLOSE_THRESHOLD) {
        closePreview();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePreview();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(fallbackArm);
      clearArmTimer();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [previewOpen, closePreview, clearArmTimer, next, prev]);

  return (
    <div
      ref={stageRef}
      className={cn(
        "mt-10 grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:items-start",
        previewOpen
          ? "gap-6 lg:grid-cols-12 lg:gap-8"
          : "gap-10 lg:grid-cols-12 lg:gap-12",
      )}
    >
      {/* Left column: portrait <-> viewport-fitted 3D leaflet CV viewer */}
      <div
        className={cn(
          "lg:sticky lg:top-[84px] lg:self-start",
          previewOpen ? "lg:col-span-6" : "lg:col-span-5",
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {previewOpen && hasPreview ? (
            <motion.div
              key="cv-preview"
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.96, y: 14 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.95, y: -16 }
              }
              transition={{ duration: 0.36, ease: LUXURY_EASE }}
            >
              <ResumeLeaflet
                pages={previewPages}
                status={previewStatus}
                aspect={previewAspect}
                active={active}
                onChange={goTo}
                onClose={closePreview}
                resumeHref={resumeHref}
              />
            </motion.div>
          ) : (
            <motion.div
              key="about-portrait"
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.97, y: 10 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: -8 }
              }
              transition={{ duration: 0.22, ease: LUXURY_EASE }}
            >
              <Reveal variant="scale" duration={1.0}>
                <figure>
                  <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
                    {about.image ? (
                      <Parallax
                        className="h-full w-full"
                        offset={22}
                        scaleFrom={1.16}
                        scaleTo={1.12}
                      >
                        <Image
                          src={asset(about.image)}
                          alt={about.imageAlt || site.name}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover object-top grayscale transition-[filter,transform] duration-700 ease-out hover:scale-[1.02] hover:grayscale-0"
                        />
                      </Parallax>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center px-6 text-center">
                        <span className="micro text-muted normal-case">
                          {aboutCopy.portraitPlaceholder}
                        </span>
                      </div>
                    )}
                  </div>
                  <figcaption className="micro flex items-center justify-between gap-4 border-x border-b border-line px-4 py-3">
                    <span>{aboutCopy.figureCaptionLeft}</span>
                    <span>
                      {about.imageCaption || aboutCopy.figureCaptionRight}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right column: Who Am I copy smoothly adapts size beside preview */}
      <motion.div
        layout
        transition={{ duration: 0.5, ease: LUXURY_EASE }}
        className={cn(previewOpen ? "lg:col-span-6 lg:py-2" : "lg:col-span-7")}
      >
        <ScrollShift yFrom={previewOpen ? 0 : 20} yTo={previewOpen ? 0 : -20}>
          <Reveal variant="clip" duration={1.0}>
            <div
              className={cn(
                "md-content font-medium tracking-[-0.03em] text-balance text-white transition-[font-size,line-height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                previewOpen
                  ? "text-[clamp(24px,2.5vw,38px)] leading-[1.08]"
                  : "text-[clamp(34px,4.9vw,64px)] leading-[0.98]",
              )}
              dangerouslySetInnerHTML={{ __html: statementHtml }}
            />
          </Reveal>
        </ScrollShift>

        {paragraphsHtml.length ? (
          <div
            className={cn(
              "grid border-t border-line transition-[margin,padding,gap] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              previewOpen ? "mt-5 gap-3.5 pt-4" : "mt-8 gap-5 pt-6",
            )}
          >
            {paragraphsHtml.map((paragraph, index) => (
              <div
                key={`${index}-${paragraph.slice(0, 32)}`}
                className={cn(
                  "body-copy md-content transition-[font-size,line-height] duration-500",
                  previewOpen ? "text-[14.5px] leading-[1.58]" : "",
                )}
                dangerouslySetInnerHTML={{ __html: paragraph }}
              />
            ))}
          </div>
        ) : null}

        {about.facts.length ? (
          <dl
            className={cn(
              "grid grid-cols-1 border-t border-line transition-[margin,padding,gap] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:grid-cols-2",
              previewOpen
                ? "mt-6 gap-x-6 gap-y-3 pt-4"
                : "mt-10 gap-x-8 gap-y-5 pt-6",
            )}
          >
            {about.facts.map((fact, index) => (
              <div key={`${index}-${fact.label}`}>
                <dt className="micro">{fact.label}</dt>
                <dd
                  className={cn(
                    "mt-1 leading-snug text-white transition-[font-size] duration-500",
                    previewOpen ? "text-[14px]" : "text-[16px]",
                  )}
                >
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        {hasResume ? (
          <div
            className={cn(
              "flex flex-wrap items-center gap-3 transition-[margin] duration-500",
              previewOpen ? "mt-6" : "mt-10",
            )}
          >
            {previewOpen && hasPreview ? (
              <button
                type="button"
                onClick={closePreview}
                data-cursor="CLOSE"
                className="btn-pill btn-pill--solid btn-pill--compact"
              >
                {aboutCopy.resumeCloseLabel}
                <Xmark width={15} height={15} aria-hidden="true" />
              </button>
            ) : hasPreview ? (
              <button
                type="button"
                onClick={openPreview}
                data-cursor="READ"
                className="btn-pill btn-pill--solid"
              >
                {aboutCopy.resumePreviewLabel}
                <Eye width={16} height={16} aria-hidden="true" />
              </button>
            ) : null}

            <a
              href={resumeHref}
              download={resumeDownloadName}
              className={cn("btn-pill", previewOpen ? "btn-pill--compact" : "")}
            >
              {aboutCopy.resumeDownloadLabel}
              <Download
                width={previewOpen ? 14 : 16}
                height={previewOpen ? 14 : 16}
                aria-hidden="true"
              />
            </a>
          </div>
        ) : (
          <Link href={site.nav.contactHref} className="btn-pill mt-10">
            {aboutCopy.resumeRequestLabel}
            <ArrowUpRight width={16} height={16} aria-hidden="true" />
          </Link>
        )}

        {hasResume && showResumePicker ? (
          <div
            role="group"
            aria-label={aboutCopy.resumePickerLabel}
            className={cn(
              "flex flex-wrap items-center gap-2 transition-[margin] duration-500",
              previewOpen ? "mt-4" : "mt-6",
            )}
          >
            {resumeOptions.map((option, index) => (
              <button
                key={option.id}
                type="button"
                onClick={() => selectResume(index)}
                aria-pressed={index === resumeIndex}
                className={cn(
                  "micro h-8 border px-3 text-[11px] transition-colors",
                  index === resumeIndex
                    ? "border-white bg-white text-black"
                    : "border-line text-muted hover:border-white hover:text-white",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        ) : null}

        {previewOpen ? (
          <p className="micro mt-4 text-[11px] tracking-[0.04em] normal-case">
            {aboutCopy.resumeScrollCloseHint}
          </p>
        ) : null}
      </motion.div>
    </div>
  );
}
