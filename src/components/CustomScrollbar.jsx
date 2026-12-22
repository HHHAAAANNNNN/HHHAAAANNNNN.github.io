import { useEffect, useRef } from "react";
import { scrollToPosition } from "../lib/smoothScroll";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * Scrollbar kustom bertema editorial: track tipis + thumb lime yang memanjang
 * saat hover/drag. Menggantikan scrollbar bawaan (yang disembunyikan lewat CSS)
 * dan tersinkron dengan scroll native maupun smooth scroll Lenis.
 */
export default function CustomScrollbar() {
  const rootRef = useRef(null);
  const thumbRef = useRef(null);
  const metricsRef = useRef({ maxScroll: 0, maxThumbTop: 0, thumbHeight: 0 });
  const dragRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const thumb = thumbRef.current;
    if (!root || !thumb) return undefined;

    let frameId = 0;
    let disposed = false;

    const update = () => {
      frameId = 0;
      if (disposed) return;
      const doc = document.documentElement;
      const scrollHeight = Math.max(
        doc.scrollHeight,
        document.body.scrollHeight,
      );
      const viewportHeight = window.innerHeight;
      const maxScroll = Math.max(0, scrollHeight - viewportHeight);
      const trackHeight = root.clientHeight;

      if (maxScroll <= 1 || trackHeight <= 0) {
        root.classList.remove("is-scrollable");
        metricsRef.current = { maxScroll: 0, maxThumbTop: 0, thumbHeight: 0 };
        return;
      }

      const thumbHeight = Math.min(
        trackHeight,
        Math.max(44, (viewportHeight / scrollHeight) * trackHeight),
      );
      const maxThumbTop = Math.max(0, trackHeight - thumbHeight);
      const scrollY = clamp(window.scrollY || doc.scrollTop || 0, 0, maxScroll);
      const top = maxScroll > 0 ? (scrollY / maxScroll) * maxThumbTop : 0;

      metricsRef.current = { maxScroll, maxThumbTop, thumbHeight };
      thumb.style.height = `${thumbHeight.toFixed(2)}px`;
      thumb.style.transform = `translate(-50%, ${top.toFixed(2)}px)`;
      root.classList.add("is-scrollable");
    };

    const scheduleUpdate = () => {
      if (disposed || frameId) return;
      frameId = window.requestAnimationFrame(update);
    };

    const handleThumbPointerDown = (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (!metricsRef.current.maxScroll) return;

      event.preventDefault();
      event.stopPropagation();
      dragRef.current = {
        pointerId: event.pointerId,
        startY: event.clientY,
        startScroll: window.scrollY || document.documentElement.scrollTop || 0,
      };
      root.classList.add("is-dragging");
      thumb.setPointerCapture?.(event.pointerId);
    };

    const handleTrackPointerDown = (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (event.target === thumb || thumb.contains(event.target)) return;

      const { maxScroll, maxThumbTop, thumbHeight } = metricsRef.current;
      if (!maxScroll) return;

      event.preventDefault();
      const rect = root.getBoundingClientRect();
      const clickedY = event.clientY - rect.top - thumbHeight / 2;
      const ratio = clamp(clickedY, 0, maxThumbTop) / (maxThumbTop || 1);
      scrollToPosition(ratio * maxScroll, { duration: 0.55 });
    };

    const handlePointerMove = (event) => {
      const drag = dragRef.current;
      if (!drag || event.pointerId !== drag.pointerId) return;

      const { maxScroll, maxThumbTop } = metricsRef.current;
      if (!maxScroll || maxThumbTop <= 0) return;

      const deltaY = event.clientY - drag.startY;
      const nextScroll = drag.startScroll + (deltaY / maxThumbTop) * maxScroll;
      scrollToPosition(clamp(nextScroll, 0, maxScroll), { immediate: true });
    };

    const endDrag = (event) => {
      const drag = dragRef.current;
      if (!drag || event.pointerId !== drag.pointerId) return;

      dragRef.current = null;
      root.classList.remove("is-dragging");
      try {
        thumb.releasePointerCapture?.(event.pointerId);
      } catch {
        // Abaikan bila pointer capture sudah dilepas browser.
      }
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("load", scheduleUpdate);
    thumb.addEventListener("pointerdown", handleThumbPointerDown);
    root.addEventListener("pointerdown", handleTrackPointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    let resizeObserver;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(document.body);
      resizeObserver.observe(document.documentElement);
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleUpdate).catch(() => {});
    }

    update();
    const initialFrame = window.requestAnimationFrame(update);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("load", scheduleUpdate);
      thumb.removeEventListener("pointerdown", handleThumbPointerDown);
      root.removeEventListener("pointerdown", handleTrackPointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} className="custom-scrollbar" aria-hidden="true">
      <div className="custom-scrollbar__track">
        <div ref={thumbRef} className="custom-scrollbar__thumb" />
      </div>
    </div>
  );
}
