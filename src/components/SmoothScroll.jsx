import { useEffect } from "react";
import Lenis from "lenis";
import { setLenis } from "../lib/smoothScroll";

/**
 * Smooth scroll berinertia untuk roda mouse + anchor link.
 * Menghormati prefers-reduced-motion (Lenis otomatis menonaktifkan smoothing)
 * dan tidak mengubah perilaku scroll sentuh native di perangkat mobile.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.4,
      syncTouch: false,
      overscroll: true,
      anchors: true,
    });

    setLenis(lenis);

    return () => {
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
