"use client";

import { useEffect, useState } from "react";

/**
 * Hydration-safe prefers-reduced-motion flag.
 *
 * Always starts as `false` on the server and during hydration so components
 * that render different DOM for reduced motion never cause a hydration
 * mismatch. The real preference is applied right after mount.
 */
export function useHydratedReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);

    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}
