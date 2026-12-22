import { cn } from "@/lib/cn";

type LogoMarkProps = {
  className?: string;
};

export default function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
      fill="currentColor"
    >
      <circle cx="7" cy="7" r="4" />
      <circle cx="21" cy="7" r="4" />
      <circle cx="7" cy="21" r="4" />
      <circle cx="21" cy="21" r="4" />
    </svg>
  );
}
