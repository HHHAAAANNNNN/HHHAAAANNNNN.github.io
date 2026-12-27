import { Fragment, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type MarqueeProps<T> = {
  items: readonly T[];
  renderItem: (item: T, index: number) => ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
  ariaLabel?: string;
};

/**
 * Marquee horizontal infinite. Daftar diduplikasi untuk loop mulus; salinan
 * kedua diberi aria-hidden. Berhenti saat hover dan saat reduced motion.
 */
export default function Marquee<T>({
  items,
  renderItem,
  duration = 28,
  reverse = false,
  className,
  ariaLabel,
}: MarqueeProps<T>) {
  const style = { "--marquee-duration": `${duration}s` } as CSSProperties;

  return (
    <div
      className={cn("marquee", className)}
      style={style}
      role={ariaLabel ? "region" : undefined}
      aria-label={ariaLabel}
    >
      <div
        className={cn("marquee__track", reverse && "marquee__track--reverse")}
      >
        <div className="marquee__group">
          {items.map((item, index) => (
            <Fragment key={index}>{renderItem(item, index)}</Fragment>
          ))}
        </div>
        <div className="marquee__group" aria-hidden="true">
          {items.map((item, index) => (
            <Fragment key={index}>{renderItem(item, index)}</Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
