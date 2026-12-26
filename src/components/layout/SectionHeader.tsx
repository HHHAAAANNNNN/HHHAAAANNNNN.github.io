import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  number: string;
  label: string;
  labelGitara?: string;
  tagline?: string;
  title: ReactNode;
  description?: string;
  descriptionHtml?: string;
  className?: string;
  id?: string;
};

export default function SectionHeader({
  number,
  label,
  labelGitara,
  tagline,
  title,
  description,
  descriptionHtml,
  className,
  id,
}: SectionHeaderProps) {
  return (
    <header id={id} className={cn("scroll-mt-28", className)}>
      <div className="flex items-center justify-between gap-6 pb-4 border-b border-line">
        <p className="section-label flex items-center gap-3">
          <span className="text-white">{number}</span>
          <span aria-hidden="true">{"//"}</span>
          <span data-gitara={labelGitara}>{label}</span>
        </p>
        {tagline ? (
          <p className="section-label text-right">{tagline}</p>
        ) : null}
      </div>
      <div
        className={cn(
          "mt-8 grid gap-6 md:gap-10",
          description || descriptionHtml ? "md:grid-cols-12 md:items-end" : "",
        )}
      >
        <h2
          className={cn(
            "h2-display text-balance",
            description || descriptionHtml ? "md:col-span-7" : "",
          )}
        >
          {title}
        </h2>
        {descriptionHtml ? (
          <div
            className="body-copy md-content text-balance md:col-span-5"
            dangerouslySetInnerHTML={{ __html: descriptionHtml }}
          />
        ) : description ? (
          <p className="body-copy text-balance md:col-span-5">{description}</p>
        ) : null}
      </div>
    </header>
  );
}
