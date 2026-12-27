import Image from "next/image";
import { recognitionCopy } from "@/content/home";
import { asset } from "@/lib/asset";
import { renderRichTextBlock } from "@/lib/richtext";
import type { Testimonial } from "@/types";

type TestimonialCardProps = {
  testimonial: Testimonial;
  projectTitle?: string;
};

export default function TestimonialCard({
  testimonial,
  projectTitle,
}: TestimonialCardProps) {
  const quoteHtml = renderRichTextBlock(testimonial.testimonial);
  const rating = Math.min(5, Math.max(0, testimonial.rating));
  const detail = [testimonial.role, testimonial.company]
    .filter(Boolean)
    .join(" · ");

  return (
    <figure className="flex h-full min-w-0 flex-col justify-between border border-line p-5 sm:p-6">
      <div className="min-w-0">
        {rating > 0 ? (
          <p
            className="micro text-white"
            aria-label={recognitionCopy.ratingAriaLabel.replace(
              "{rating}",
              String(rating),
            )}
          >
            <span aria-hidden="true">{"★".repeat(rating)}</span>
            <span aria-hidden="true" className="text-dim">
              {"★".repeat(5 - rating)}
            </span>
          </p>
        ) : null}

        {quoteHtml ? (
          <blockquote
            className="body-copy md-content mt-4 text-[16px] leading-[1.55]"
            dangerouslySetInnerHTML={{ __html: quoteHtml }}
          />
        ) : null}
      </div>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden border border-line bg-surface">
          {testimonial.avatar ? (
            <Image
              src={asset(testimonial.avatar)}
              alt={testimonial.name}
              fill
              loading="lazy"
              sizes="40px"
              className="object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="text-[13px] font-semibold text-white uppercase"
            >
              {testimonial.name.slice(0, 1)}
            </span>
          )}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[15px] leading-tight font-medium text-white">
            {testimonial.name}
          </span>
          {detail ? (
            <span className="micro mt-1 block normal-case">{detail}</span>
          ) : null}
          {projectTitle ? (
            <span className="micro mt-1 block normal-case text-dim">
              {recognitionCopy.projectLabel} / {projectTitle}
            </span>
          ) : null}
        </span>
      </figcaption>
    </figure>
  );
}
