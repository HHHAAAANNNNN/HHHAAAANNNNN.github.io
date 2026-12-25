import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

type ScrollTargetOptions = {
  offset?: number;
  duration?: number;
  immediate?: boolean;
  onComplete?: () => void;
};

export function scrollToElement(
  element: HTMLElement,
  options: ScrollTargetOptions & { lock?: boolean } = {},
) {
  const {
    offset = 0,
    duration = 0.7,
    immediate = false,
    lock = false,
    onComplete,
  } = options;

  // Compute absolute target Y directly so Lenis never double-subtracts
  // CSS scroll-padding-top / scroll-margin-top on top of `offset`.
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  const top = Math.min(
    maxScroll,
    Math.max(0, element.getBoundingClientRect().top + window.scrollY + offset),
  );

  if (lenisInstance) {
    lenisInstance.scrollTo(top, {
      duration,
      immediate,
      lock,
      force: true,
      onComplete: onComplete ? () => onComplete() : undefined,
    });
    return top;
  }

  window.scrollTo({
    top,
    behavior: immediate ? "auto" : "smooth",
  });

  if (onComplete) {
    window.setTimeout(onComplete, immediate ? 40 : Math.round(duration * 1000));
  }

  return top;
}

export function scrollToTop(options: number | { duration?: number } = 1) {
  const duration =
    typeof options === "number" ? options : (options.duration ?? 1);
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration, force: true });
    return;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}
