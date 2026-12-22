import { useEffect, useRef } from "react";

/**
 * Glow hijau yang mengikuti kursor dengan gerak halus (lerp).
 * Hanya aktif untuk pointer presisi (mouse) dan dimatikan saat reduced motion.
 */
export default function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return undefined;

    const finePointer = window.matchMedia?.("(pointer: fine)").matches ?? false;
    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    if (!finePointer || reducedMotion) return undefined;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let hasPosition = false;
    let isActive = false;
    let frameId = 0;

    const handlePointerMove = (event) => {
      if (event.pointerType === "touch") return;

      targetX = event.clientX;
      targetY = event.clientY;

      if (!hasPosition) {
        currentX = targetX;
        currentY = targetY;
        hasPosition = true;
      }

      if (!isActive) {
        isActive = true;
        glow.classList.add("is-active");
      }
    };

    const hideGlow = () => {
      if (!isActive) return;
      isActive = false;
      glow.classList.remove("is-active");
    };

    const handleVisibilityChange = () => {
      if (document.hidden) hideGlow();
    };

    const render = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      glow.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      frameId = window.requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("pointerleave", hideGlow);
    window.addEventListener("blur", hideGlow);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", hideGlow);
      window.removeEventListener("blur", hideGlow);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
