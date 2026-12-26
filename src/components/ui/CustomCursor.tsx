"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

type CursorMode = "default" | "link" | "text" | "label";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(callback: () => void) {
  const mql = window.matchMedia(FINE_POINTER_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getFinePointerServerSnapshot() {
  return false;
}

/**
 * Monochrome dark-editorial custom cursor with spring-lagged outer ring,
 * magnetic hover expansion, and contextual pill labels (`data-cursor="..."`).
 * Only enabled on fine-pointer desktop devices without reduced motion.
 */
export default function CustomCursor() {
  const hasFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot,
  );
  const shouldReduceMotion = useHydratedReducedMotion();
  const enabled = hasFinePointer && !shouldReduceMotion;

  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 260, damping: 26, mass: 0.4 });
  const ringY = useSpring(rawY, { stiffness: 260, damping: 26, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const updateTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setMode("default");
        setLabel("");
        return;
      }

      const labeled = target.closest<HTMLElement>("[data-cursor]");
      if (labeled?.dataset.cursor) {
        setMode("label");
        setLabel(labeled.dataset.cursor);
        return;
      }

      if (
        target.closest(
          'input:not([type="button"]):not([type="submit"]), textarea, [contenteditable="true"]',
        )
      ) {
        setMode("text");
        setLabel("");
        return;
      }

      if (
        target.closest(
          'a, button, [role="button"], [role="tab"], [role="link"], label',
        )
      ) {
        setMode("link");
        setLabel("");
        return;
      }

      setMode("default");
      setLabel("");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);
      updateTarget(event.target);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      setPressed(true);
    };

    const onPointerUp = () => setPressed(false);
    const onPointerLeave = () => setVisible(false);
    const onPointerEnter = () => setVisible(true);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("mouseenter", onPointerEnter);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("mouseenter", onPointerEnter);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const ringSize =
    mode === "label" ? 78 : mode === "link" ? 54 : mode === "text" ? 18 : 34;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden"
    >
      {/* Trailing ring / label pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? (mode === "text" ? 0.35 : 1) : 0,
          scale: pressed ? 0.86 : 1,
          backgroundColor:
            mode === "label"
              ? "rgba(255, 255, 255, 1)"
              : mode === "link"
                ? "rgba(255, 255, 255, 0.12)"
                : "rgba(255, 255, 255, 0)",
          borderColor:
            mode === "label"
              ? "rgba(255, 255, 255, 1)"
              : mode === "link"
                ? "rgba(255, 255, 255, 0.9)"
                : "rgba(255, 255, 255, 0.55)",
        }}
        transition={{
          type: "spring",
          stiffness: 340,
          damping: 26,
          mass: 0.4,
        }}
        className={
          mode === "label"
            ? "fixed top-0 left-0 flex items-center justify-center rounded-full border will-change-transform"
            : "fixed top-0 left-0 flex items-center justify-center rounded-full border mix-blend-difference will-change-transform"
        }
      >
        <AnimatePresence>
          {mode === "label" && label ? (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.18 }}
              className="text-[10px] font-semibold tracking-[0.12em] text-black uppercase"
            >
              {label}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>

      {/* Crisp center dot */}
      <motion.div
        style={{
          x: rawX,
          y: rawY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && mode !== "label" && mode !== "text" ? 1 : 0,
          scale: pressed ? 1.6 : mode === "link" ? 0.5 : 1,
        }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-white mix-blend-difference will-change-transform"
      />
    </div>
  );
}
