import { cn } from "@/lib/cn";
import { site } from "@/content/site";

type WordmarkProps = {
  className?: string;
  label?: string;
  outlined?: boolean;
};

/**
 * Wordmark FARHAN yang selalu memenuhi lebar kontainer (SVG text dengan
 * textLength) sehingga tidak pernah hardcode ukuran 370px.
 */
export default function Wordmark({
  className,
  label,
  outlined = false,
}: WordmarkProps) {
  return (
    <svg
      viewBox="0 0 1000 260"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
      className={cn("block h-auto w-full overflow-visible", className)}
    >
      <text
        x="500"
        y="232"
        textAnchor="middle"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        fontSize="270"
        fontWeight="600"
        letterSpacing="-10"
        fill={outlined ? "none" : "currentColor"}
        stroke={outlined ? "currentColor" : undefined}
        strokeWidth={outlined ? 1.2 : undefined}
        style={{ fontFamily: "var(--font-clash), Inter, sans-serif" }}
      >
        {site.shortName}
      </text>
    </svg>
  );
}
