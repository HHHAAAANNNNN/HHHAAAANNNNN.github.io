import { useEffect, useRef } from "react";

const HOVER_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, label, [data-cursor="hover"]';
const DARK_SELECTOR =
  ".section--dark, .footer, .ticker, .about__quote-card, .btn--dark";

/**
 * Kursor kustom bertema editorial: titik lime dengan cincin tinta yang
 * mengikuti pointer dengan gerak halus. Bisa diaktifkan/dimatikan lewat
 * toggle di navbar (`enabled`), dan otomatis nonaktif pada layar sentuh
 * maupun saat pengguna memilih reduced motion.
 */
export default function CustomCursor({ enabled = true }) {
  const rootRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;

    const root = rootRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!root || !ring || !dot) return undefined;

    const finePointer = window.matchMedia?.("(pointer: fine)").matches ?? false;
    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    if (!finePointer || reducedMotion) return undefined;

    const docEl = document.documentElement;
    docEl.dataset.customCursor = "on";

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let dotX = targetX;
    let dotY = targetY;
    let hasPosition = false;
    let frameId = 0;

    const setElement = (node, x, y) => {
      node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
    };

    const updateTargetState = (target) => {
      if (!(target instanceof Element)) {
        root.classList.remove("is-hover", "is-dark");
        return;
      }

      root.classList.toggle("is-hover", Boolean(target.closest(HOVER_SELECTOR)));
      root.classList.toggle("is-dark", Boolean(target.closest(DARK_SELECTOR)));
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === "touch") return;

      targetX = event.clientX;
      targetY = event.clientY;

      if (!hasPosition) {
        ringX = targetX;
        ringY = targetY;
        dotX = targetX;
        dotY = targetY;
        hasPosition = true;
      }

      root.classList.add("is-visible");
      updateTargetState(event.target);
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === "touch") return;
      root.classList.add("is-down");
    };

    const handlePointerUp = () => {
      root.classList.remove("is-down");
    };

    const hideCursor = () => {
      root.classList.remove("is-visible", "is-down");
    };

    const handleVisibilityChange = () => {
      if (document.hidden) hideCursor();
    };

    const render = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      dotX += (targetX - dotX) * 0.55;
      dotY += (targetY - dotY) * 0.55;

      setElement(ring, ringX, ringY);
      setElement(dot, dotX, dotY);

      frameId = window.requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("pointerleave", hideCursor);
    window.addEventListener("blur", hideCursor);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointerleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      delete docEl.dataset.customCursor;
      root.classList.remove("is-visible", "is-hover", "is-dark", "is-down");
    };
  }, [enabled]);

  return (
    <div ref={rootRef} className="site-cursor" aria-hidden="true">
      <div ref={ringRef} className="site-cursor__ring" />
      <div ref={dotRef} className="site-cursor__dot" />
    </div>
  );
}
