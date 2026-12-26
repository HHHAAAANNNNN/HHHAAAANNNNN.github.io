"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Xmark } from "iconoir-react";
import { aboutCopy } from "@/content/home";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";

const PAGE_ASPECT = 2400 / 3106;
const LEAF_EASE = [0.22, 0.06, 0.14, 1] as const;

type DragSession = {
  pointerId: number;
  startX: number;
  lastX: number;
  lastTime: number;
  velocityX: number;
  mode: "next" | "prev";
  sheetIndex: number;
  span: number;
  moved: boolean;
};

type ResumeLeafletProps = {
  pages: readonly string[];
  active: number;
  onChange: (nextIndex: number) => void;
  onClose: () => void;
  resumeHref: string;
  /** Page aspect ratio from the rendered PDF; legacy preview images use the default. */
  aspect?: number;
  status?: "loading" | "ready" | "error";
};

type SheetImageProps = {
  src: string;
  alt: string;
  className: string;
};

/**
 * PDF.js pages are already high-resolution data URLs (rendered when the
 * preview opens), so they use a plain lazy-decoded <img>. Legacy preview
 * paths keep going through next/image for optimized fallback delivery.
 */
function SheetImage({ src, alt, className }: SheetImageProps) {
  if (src.startsWith("data:")) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        draggable={false}
        decoding="async"
        className={`absolute inset-0 h-full w-full select-none object-contain ${className}`}
      />
    );
  }

  return (
    <Image
      src={asset(src)}
      alt={alt}
      fill
      priority
      draggable={false}
      sizes="(max-width: 1024px) 88vw, 44vw"
      className={`select-none object-contain ${className}`}
    />
  );
}

type LeafletSheetProps = {
  page: string;
  index: number;
  total: number;
  active: number;
  isDragging: boolean;
  dragSheetIndex: number | null;
  dragProgress: MotionValue<number>;
  shouldReduceMotion: boolean;
};

/**
 * Single double-sided physical paper sheet inside the 3D leaflet deck.
 * Hinges along its left spine directly beneath the scene's `perspective`
 * container so rotateY foreshortens cleanly in true 3D space.
 */
function LeafletSheet({
  page,
  index,
  total,
  active,
  isDragging,
  dragSheetIndex,
  dragProgress,
  shouldReduceMotion,
}: LeafletSheetProps) {
  const isTurned = index < active;
  const isActive = index === active;
  const depth = Math.max(0, index - active);

  const progress = useMotionValue(isTurned ? 1 : 0);
  const animRef = useRef<ReturnType<typeof animate> | null>(null);

  // Sync live pointer drag directly into this sheet's MotionValue (zero re-renders).
  useEffect(() => {
    if (!isDragging || dragSheetIndex !== index) return;

    animRef.current?.stop();
    progress.set(dragProgress.get());
    const unsubscribe = dragProgress.on("change", (value) => {
      progress.set(value);
    });

    return () => {
      unsubscribe();
    };
  }, [isDragging, dragSheetIndex, index, dragProgress, progress]);

  // Animate sheet turn when active index changes or after a drag releases.
  useEffect(() => {
    if (isDragging && dragSheetIndex === index) return;

    const target = isTurned ? 1 : 0;
    if (Math.abs(progress.get() - target) < 0.002) {
      progress.set(target);
      return;
    }

    animRef.current?.stop();
    animRef.current = animate(progress, target, {
      duration: shouldReduceMotion ? 0.16 : 0.78,
      ease: LEAF_EASE,
    });

    return () => {
      animRef.current?.stop();
    };
  }, [isTurned, isDragging, dragSheetIndex, index, progress, shouldReduceMotion]);

  // Physical 3D page-turn kinematics around the left spine.
  const rotateY = useTransform(
    progress,
    [0, 0.52, 1],
    shouldReduceMotion ? [0, 0, 0] : [0, -90, -158],
  );
  const rotateZ = useTransform(
    progress,
    [0, 0.45, 1],
    shouldReduceMotion ? [0, 0, 0] : [0, -1.8, -3],
  );
  const translateZ = useTransform(
    progress,
    [0, 0.45, 1],
    shouldReduceMotion
      ? [0, 0, 0]
      : [Math.max(0, 2 - depth * 1.5), 32, 4],
  );
  const opacity = useTransform(
    progress,
    shouldReduceMotion ? [0, 0.99] : [0, 0.62, 0.8, 0.99],
    shouldReduceMotion ? [1, 0] : [1, 1, 0.72, 0],
  );

  // Subtle stacked-deck fan for unread sheets sitting underneath.
  const stackX = isTurned ? 0 : depth * 5;
  const stackY = isTurned ? 0 : depth * 4;

  // Front face lighting: shadow deepens as sheet lifts away from the viewer.
  const frontShadowOpacity = useTransform(progress, [0, 0.25, 0.55], [0, 0.22, 0.6]);
  // Moving specular sheen sweeping across the arched paper curve.
  const sheenOpacity = useTransform(progress, [0, 0.18, 0.42, 0.56], [0, 0.34, 0.2, 0]);
  const sheenX = useTransform(progress, [0, 0.56], ["65%", "-25%"]);

  // Dynamic cast shadow thrown onto the sheet immediately underneath.
  const castShadowOpacity = useTransform(progress, [0, 0.15, 0.55, 0.92], [0, 0.42, 0.24, 0]);
  const castShadowScaleX = useTransform(progress, [0, 0.55, 1], [1, 0.42, 0.08]);

  // Ambient dim on sheets stacked deeper in the leaflet deck.
  const underDimOpacity = depth === 0 ? 0 : Math.min(0.32, depth * 0.16);

  // Keep stacking deterministic: top unread sheet above lower unread sheets.
  const sheetZ = (total - index) * 2;
  const shadowZ = sheetZ - 1;

  const sheetLabel = String(index + 1).padStart(2, "0");

  return (
    <>
      {/* Cast shadow peeling off the sheet below as this leaf turns */}
      {!shouldReduceMotion && index < total - 1 ? (
        <motion.div
          aria-hidden="true"
          style={{
            opacity: castShadowOpacity,
            scaleX: castShadowScaleX,
            transformOrigin: "left center",
            zIndex: shadowZ,
          }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent"
        />
      ) : null}

      {/* Double-sided hinged leaflet sheet */}
      <motion.div
        style={{
          rotateY,
          rotateZ,
          z: translateZ,
          x: stackX,
          y: stackY,
          opacity,
          transformOrigin: "left center",
          transformStyle: "preserve-3d",
          zIndex: sheetZ,
        }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        {/* Front printed face */}
        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
          className="absolute inset-0 overflow-hidden border border-black/15 bg-white shadow-[0_18px_42px_rgba(0,0,0,0.58)]"
        >
          <SheetImage
            src={page}
            alt={`${site.name} resume — ${aboutCopy.resumeSheetWord} ${index + 1} of ${total}`}
            className=""
          />

          {/* Spine binding crease */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/18 via-black/5 to-transparent"
          />

          {/* Right crisp paper edge highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-px bg-black/12"
          />

          {/* Subtle dim when buried under upper sheets */}
          {underDimOpacity > 0 ? (
            <div
              aria-hidden="true"
              style={{ opacity: underDimOpacity }}
              className="pointer-events-none absolute inset-0 bg-black transition-opacity duration-500"
            />
          ) : null}

          {/* Moving specular highlight across arched sheet */}
          {!shouldReduceMotion ? (
            <motion.div
              aria-hidden="true"
              style={{ opacity: sheenOpacity, x: sheenX }}
              className="pointer-events-none absolute inset-y-0 w-2/5 bg-gradient-to-r from-transparent via-white/75 to-transparent"
            />
          ) : null}

          {/* Dynamic turn darkening shadow */}
          {!shouldReduceMotion ? (
            <motion.div
              aria-hidden="true"
              style={{ opacity: frontShadowOpacity }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/60 via-black/22 to-transparent"
            />
          ) : null}

          {/* Subtle corner peel cue on the active leaf */}
          {isActive && index < total - 1 ? (
            <div
              aria-hidden="true"
              className="leaflet-corner-peel pointer-events-none absolute right-0 bottom-0 h-9 w-9 origin-bottom-right"
            >
              <div className="h-full w-full bg-[linear-gradient(135deg,transparent_48%,rgba(0,0,0,0.22)_50%,rgba(236,233,226,0.96)_54%,rgba(218,214,205,0.98)_100%)] shadow-[-3px_-3px_8px_rgba(0,0,0,0.18)]" />
            </div>
          ) : null}
        </div>

        {/* Back matte cotton paper face (visible past -90deg during the turn) */}
        <div
          aria-hidden="true"
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
          className="absolute inset-0 overflow-hidden border border-black/20 bg-[#ece9e2] shadow-[0_22px_48px_rgba(0,0,0,0.55)]"
        >
          {/* Faint reversed bleed-through of printed page */}
          <div className="absolute inset-0 -scale-x-100 opacity-[0.065] grayscale contrast-75">
            <SheetImage src={page} alt="" className="" />
          </div>

          {/* Paper surface directional shading */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/14 via-white/22 to-black/18" />

          {/* Reverse spine fold shadow (on the right side when flipped 180deg) */}
          <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black/24 via-black/8 to-transparent" />

          {/* Subtle reverse sheet watermark */}
          <div className="absolute inset-x-0 bottom-5 flex items-center justify-center px-6">
            <span className="font-sans text-[10px] font-medium tracking-[0.18em] text-black/35 uppercase">
              {aboutCopy.resumeSheetWord} {sheetLabel} — {site.shortName}
            </span>
          </div>
        </div>
      </motion.div>
    </>
  );
}

/**
 * Viewport-fitted 3D paper-leaflet resume viewer.
 * Supports true double-sided hinged page turns via drag/swipe, click left/right
 * edges, Prev/Next buttons, sheet tabs, and Left/Right arrow keys.
 */
export default function ResumeLeaflet({
  pages,
  active,
  onChange,
  onClose,
  resumeHref,
  aspect,
  status = "ready",
}: ResumeLeafletProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);

  const dragRef = useRef<DragSession | null>(null);
  const dragProgress = useMotionValue(0);
  const [dragState, setDragState] = useState<{
    active: boolean;
    sheetIndex: number | null;
  }>({ active: false, sheetIndex: null });
  const [hoverSide, setHoverSide] = useState<"prev" | "next" | null>(null);

  const total = pages.length;
  const pageAspect =
    aspect && Number.isFinite(aspect) && aspect > 0.2 && aspect < 2
      ? aspect
      : PAGE_ASPECT;

  const goTo = useCallback(
    (nextIndex: number) => {
      if (nextIndex === active || nextIndex < 0 || nextIndex >= total) return;
      onChange(nextIndex);
    },
    [active, total, onChange],
  );

  const prev = useCallback(() => goTo(active - 1), [active, goTo]);
  const next = useCallback(() => goTo(active + 1), [active, goTo]);

  // Measure the stage inner box so the 3D scene matches exact page aspect ratio
  // with room for stacked paper edges and lifted 3D corners.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const measure = () => {
      const style = window.getComputedStyle(el);
      const padX =
        parseFloat(style.paddingLeft || "0") +
        parseFloat(style.paddingRight || "0");
      const padY =
        parseFloat(style.paddingTop || "0") +
        parseFloat(style.paddingBottom || "0");

      const availW = Math.max(120, el.clientWidth - padX);
      const availH = Math.max(160, el.clientHeight - padY);

      // Reserve tiny margin for fanned stack edges and lifted 3D swing.
      const maxW = availW * 0.94;
      const maxH = availH * 0.96;

      let w = maxH * pageAspect;
      let h = maxH;
      if (w > maxW) {
        w = maxW;
        h = maxW / pageAspect;
      }

      setBox({ w: Math.round(w), h: Math.round(h) });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [pageAspect]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (total <= 1 || event.button !== 0) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const relX = event.clientX - rect.left;
    const isRightHalf = relX >= rect.width / 2;
    const span = Math.max(180, rect.width * 0.85);

    const canNext = active < total - 1;
    const canPrev = active > 0;

    if (!canNext && !canPrev) return;

    const mode: "next" | "prev" =
      isRightHalf && canNext
        ? "next"
        : !isRightHalf && canPrev
          ? "prev"
          : canNext
            ? "next"
            : "prev";

    const sheetIndex = mode === "next" ? active : active - 1;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: performance.now(),
      velocityX: 0,
      mode,
      sheetIndex,
      span,
      moved: false,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const updateHoverSide = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = event.clientX - rect.left;
    const isLeft = relX < rect.width / 2;
    if (isLeft && active > 0) {
      setHoverSide("prev");
    } else if (!isLeft && active < total - 1) {
      setHoverSide("next");
    } else {
      setHoverSide(null);
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const session = dragRef.current;
    if (!session || session.pointerId !== event.pointerId) {
      updateHoverSide(event);
      return;
    }

    const now = performance.now();
    const dt = Math.max(1, now - session.lastTime);
    session.velocityX = (event.clientX - session.lastX) / dt;
    session.lastX = event.clientX;
    session.lastTime = now;

    const dx = event.clientX - session.startX;

    if (!session.moved && Math.abs(dx) > 8) {
      session.moved = true;
      // Allow reversing direction from initial touch if user drags the other way.
      if (dx < 0 && active < total - 1) {
        session.mode = "next";
        session.sheetIndex = active;
        dragProgress.set(0);
      } else if (dx > 0 && active > 0) {
        session.mode = "prev";
        session.sheetIndex = active - 1;
        dragProgress.set(1);
      } else {
        session.moved = false;
        return;
      }

      setDragState({ active: true, sheetIndex: session.sheetIndex });
    }

    if (!session.moved) return;

    if (session.mode === "next") {
      const p = Math.min(1, Math.max(0, -dx / session.span));
      dragProgress.set(p);
    } else {
      const p = Math.min(1, Math.max(0, 1 - dx / session.span));
      dragProgress.set(p);
    }
  };

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const session = dragRef.current;
    if (!session || session.pointerId !== event.pointerId) return;

    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (!session.moved) {
      // Clean click/tap: flip left half back, right half forward.
      const rect = event.currentTarget.getBoundingClientRect();
      const relX = event.clientX - rect.left;
      if (relX < rect.width / 2) {
        prev();
      } else {
        next();
      }
      return;
    }

    const p = dragProgress.get();
    const shouldFlip =
      session.mode === "next"
        ? p > 0.22 || session.velocityX < -0.35
        : p < 0.78 || session.velocityX > 0.35;

    setDragState({ active: false, sheetIndex: null });

    if (shouldFlip) {
      if (session.mode === "next") {
        next();
      } else {
        prev();
      }
    }
  };

  const cursorLabel =
    total <= 1
      ? undefined
      : hoverSide === "prev"
        ? "PREV"
        : hoverSide === "next"
          ? "FLIP"
          : undefined;

  return (
    <div className="flex h-[74svh] max-h-[calc(100svh-104px)] min-h-[440px] flex-col border border-line bg-surface lg:h-[calc(100svh-104px)]">
      {/* Viewer top bar */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line bg-background/85 px-4 py-2.5">
        <p className="micro flex min-w-0 items-center gap-2">
          <span className="text-white">{aboutCopy.resumeModalTitle}</span>
          <span aria-hidden="true">{"//"}</span>
          <span className="tabular-nums">
            {total > 0 ? (
              <>
                {aboutCopy.resumeSheetWord}{" "}
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </>
            ) : status === "loading" ? (
              aboutCopy.resumeLoadingLabel
            ) : (
              "—"
            )}
          </span>
        </p>

        <div className="flex shrink-0 items-center gap-1.5">
          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={aboutCopy.resumeOpenLabel}
            className="micro inline-flex h-8 items-center gap-1 border border-line px-2.5 text-white transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            <span className="hidden sm:inline">{aboutCopy.resumeOpenLabel}</span>
            <ArrowUpRight width={13} height={13} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label={aboutCopy.resumeCloseLabel}
            className="flex h-8 w-8 items-center justify-center border border-line text-white transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            <Xmark width={15} height={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 3D hinged leaflet stage */}
      {total > 0 ? (
      <div
        ref={stageRef}
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#080808] p-5 sm:p-7"
      >
        {/* Subtle left spine vignette so flipped sheets tuck softly into the frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-30 w-10 bg-gradient-to-r from-[#080808] via-[#080808]/60 to-transparent"
        />

        {/* Exact aspect-ratio 3D scene container — sheets are DIRECT children */}
        <div
          style={{
            width: box ? `${box.w}px` : "auto",
            height: box ? `${box.h}px` : "100%",
            aspectRatio: box ? undefined : `${pageAspect}`,
            perspective: "1350px",
            perspectiveOrigin: "38% 50%",
            transformStyle: "preserve-3d",
          }}
          className="group/leaflet relative max-h-full max-w-full"
        >
          {/* Base desk shadow beneath the entire paper deck */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2.5 bg-black/75 blur-md"
          />

          {/* Subtle paper deck thickness beneath the bottom sheet */}
          {total > 1 ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-[9px] translate-y-[7px] border border-white/10 bg-[#171717]"
            />
          ) : null}

          {/* Hinged left-spine binding line */}
          <div
            aria-hidden="true"
            style={{
              zIndex: total * 2 + 2,
              transform: "translateZ(36px)",
            }}
            className="pointer-events-none absolute inset-y-0 -left-px w-[2px] bg-gradient-to-b from-white/5 via-white/25 to-white/5"
          />

          {/* Double-sided 3D paper sheets (DIRECT children of perspective box!) */}
          {pages.map((page, index) => (
            <LeafletSheet
              key={`${index}-${page.slice(-64)}`}
              page={page}
              index={index}
              total={total}
              active={active}
              isDragging={dragState.active}
              dragSheetIndex={dragState.sheetIndex}
              dragProgress={dragProgress}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}

          {/* Interactive drag-to-peel / click-edge overlay */}
          {total > 1 ? (
            <div
              role="region"
              aria-label={`${aboutCopy.resumeModalTitle} — ${aboutCopy.resumeHint}`}
              data-cursor={cursorLabel}
              style={{
                zIndex: total * 2 + 10,
                transform: "translateZ(48px)",
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerLeave={() => setHoverSide(null)}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              className="absolute inset-0 touch-pan-y select-none active:cursor-grabbing"
            >
              {/* Accessible left/right hover affordance hints (visual only; clicks handled by overlay) */}
              {active > 0 ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 flex w-1/4 items-center justify-start pl-3 opacity-0 transition-opacity duration-300 group-hover/leaflet:opacity-100"
                >
                  <span className="flex h-8 w-8 items-center justify-center border border-white/20 bg-black/75 text-white backdrop-blur-sm">
                    <ArrowLeft width={14} height={14} />
                  </span>
                </div>
              ) : null}
              {active < total - 1 ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 flex w-1/4 items-center justify-end pr-3 opacity-0 transition-opacity duration-300 group-hover/leaflet:opacity-100"
                >
                  <span className="flex h-8 w-8 items-center justify-center border border-white/20 bg-black/75 text-white backdrop-blur-sm">
                    <ArrowRight width={14} height={14} />
                  </span>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
      ) : (
        <div
          role="status"
          aria-live="polite"
          className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-4 bg-[#080808] p-8 text-center"
        >
          {status === "loading" ? (
            <>
              <span
                aria-hidden="true"
                className="h-6 w-6 rounded-full border-2 border-white/20 border-t-white motion-safe:animate-spin"
              />
              <p className="micro normal-case">{aboutCopy.resumeLoadingLabel}</p>
            </>
          ) : (
            <p className="body-copy max-w-[38ch]">
              {aboutCopy.resumeErrorLabel}
            </p>
          )}
        </div>
      )}

      {/* Leaflet navigation bar */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line bg-background/85 px-4 py-2.5">
        <button
          type="button"
          onClick={prev}
          disabled={total === 0 || active === 0}
          className="link-arrow link-arrow--back text-[11px] disabled:cursor-not-allowed disabled:opacity-35"
          aria-label={aboutCopy.resumePrevLabel}
        >
          <ArrowLeft width={14} height={14} aria-hidden="true" />
          <span>Prev</span>
        </button>

        <div
          className="flex items-center gap-1.5"
          role="tablist"
          aria-label={aboutCopy.resumeModalTitle}
        >
          {pages.map((page, index) => (
            <button
              key={`${index}-${page.slice(-64)}`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`${aboutCopy.resumeSheetWord} ${index + 1}`}
              onClick={() => goTo(index)}
              className={cn(
                "micro flex h-7 min-w-7 items-center justify-center border px-2 text-[11px] transition-colors tabular-nums",
                index === active
                  ? "border-white bg-white text-black"
                  : "border-line text-muted hover:border-white hover:text-white",
              )}
            >
              {String(index + 1).padStart(2, "0")}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          disabled={total === 0 || active === total - 1}
          className="link-arrow text-[11px] disabled:cursor-not-allowed disabled:opacity-35"
          aria-label={aboutCopy.resumeNextLabel}
        >
          <span>Next</span>
          <ArrowRight width={14} height={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
