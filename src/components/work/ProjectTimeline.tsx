import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { workFeatureCopy } from "@/content/home";
import { asset } from "@/lib/asset";
import { renderRichTextBlock } from "@/lib/richtext";
import type { ProjectTimelineEntry } from "@/types";

export default function ProjectTimeline({
  entries,
}: {
  entries: ProjectTimelineEntry[];
}) {
  if (!entries.length) return null;

  return (
    <section
      aria-label={workFeatureCopy.timelineLabel}
      className="container-page mt-12 sm:mt-16"
    >
      <div className="mx-auto max-w-[880px] border-t border-line pt-6">
        <p className="micro">{workFeatureCopy.timelineLabel}</p>

        <ol className="mt-6 border-t border-line">
          {entries.map((entry, index) => {
            const descriptionHtml = renderRichTextBlock(entry.description);

            return (
              <Reveal key={`${entry.title}-${index}`}>
                <li className="grid gap-4 border-b border-line py-7 md:grid-cols-12 md:gap-6">
                  <div className="md:col-span-3">
                    <p className="micro text-white tabular-nums">
                      {entry.date || String(index + 1).padStart(2, "0")}
                    </p>
                  </div>

                  <div className="md:col-span-9">
                    {entry.title ? (
                      <h3 className="text-[22px] leading-[1.1] font-semibold tracking-[-0.02em] text-white">
                        {entry.title}
                      </h3>
                    ) : null}

                    {descriptionHtml ? (
                      <div
                        className="body-copy md-content mt-2 max-w-[62ch] text-[15px]"
                        dangerouslySetInnerHTML={{ __html: descriptionHtml }}
                      />
                    ) : null}

                    {entry.image ? (
                      <div className="relative mt-4 aspect-[960/540] overflow-hidden border border-line bg-surface">
                        <Image
                          src={asset(entry.image)}
                          alt={entry.title || "Project timeline image"}
                          fill
                          loading="lazy"
                          sizes="(max-width: 880px) 100vw, 660px"
                          className="object-cover"
                        />
                      </div>
                    ) : null}
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
